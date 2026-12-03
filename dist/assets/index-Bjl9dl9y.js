(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zo="170",os={ROTATE:0,DOLLY:1,PAN:2},ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_h=0,Pl=1,xh=2,_c=1,xc=2,qn=3,Ln=0,Qt=1,Mn=2,_i=0,ls=1,Cl=2,Ol=3,Ll=4,yh=5,Oi=100,bh=101,Mh=102,Sh=103,Eh=104,Th=200,Ah=201,wh=202,Ih=203,to=204,no=205,Rh=206,Ph=207,Ch=208,Oh=209,Lh=210,Dh=211,Nh=212,Uh=213,Fh=214,io=0,so=1,ro=2,us=3,ao=4,oo=5,lo=6,co=7,yc=0,zh=1,Bh=2,xi=0,kh=1,Hh=2,Vh=3,bc=4,Gh=5,Wh=6,Xh=7,Dl="attached",Yh="detached",Mc=300,fs=301,ps=302,ho=303,uo=304,ra=306,ms=1e3,vi=1001,ea=1002,Yt=1003,Sc=1004,Ys=1005,sn=1006,Wr=1007,Zn=1008,Jn=1009,Ec=1010,Tc=1011,tr=1012,$o=1013,Ni=1014,Tn=1015,rr=1016,Qo=1017,Jo=1018,vs=1020,Ac=35902,wc=1021,Ic=1022,un=1023,Rc=1024,Pc=1025,ds=1026,gs=1027,el=1028,tl=1029,Cc=1030,nl=1031,il=1033,Xr=33776,Yr=33777,qr=33778,Kr=33779,fo=35840,po=35841,mo=35842,vo=35843,go=36196,_o=37492,xo=37496,yo=37808,bo=37809,Mo=37810,So=37811,Eo=37812,To=37813,Ao=37814,wo=37815,Io=37816,Ro=37817,Po=37818,Co=37819,Oo=37820,Lo=37821,jr=36492,Do=36494,No=36495,Oc=36283,Uo=36284,Fo=36285,zo=36286,nr=2300,ir=2301,ua=2302,Nl=2400,Ul=2401,Fl=2402,qh=2500,Kh=0,Lc=1,Bo=2,jh=3200,Zh=3201,Dc=0,$h=1,pi="",Lt="srgb",Kt="srgb-linear",aa="linear",st="srgb",Hi=7680,zl=519,Qh=512,Jh=513,eu=514,Nc=515,tu=516,nu=517,iu=518,su=519,ko=35044,Bl="300 es",$n=2e3,ta=2001;class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let kl=1234567;const Qs=Math.PI/180,_s=180/Math.PI;function An(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[s&255]+Ft[s>>8&255]+Ft[s>>16&255]+Ft[s>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function Dt(s,e,t){return Math.max(e,Math.min(t,s))}function sl(s,e){return(s%e+e)%e}function ru(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function au(s,e,t){return s!==e?(t-s)/(e-s):0}function Js(s,e,t){return(1-t)*s+t*e}function ou(s,e,t,n){return Js(s,e,1-Math.exp(-t*n))}function lu(s,e=1){return e-Math.abs(sl(s,e*2)-e)}function du(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function cu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function hu(s,e){return s+Math.floor(Math.random()*(e-s+1))}function uu(s,e){return s+Math.random()*(e-s)}function fu(s){return s*(.5-Math.random())}function pu(s){s!==void 0&&(kl=s);let e=kl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mu(s){return s*Qs}function vu(s){return s*_s}function gu(s){return(s&s-1)===0&&s!==0}function _u(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function xu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function yu(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),d=r((e+n)/2),c=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),v=a((n-e)/2);switch(i){case"XYX":s.set(o*c,l*h,l*u,o*d);break;case"YZY":s.set(l*u,o*c,l*h,o*d);break;case"ZXZ":s.set(l*h,l*u,o*c,o*d);break;case"XZX":s.set(o*c,l*v,l*f,o*d);break;case"YXY":s.set(l*f,o*c,l*v,o*d);break;case"ZYZ":s.set(l*v,l*f,o*c,o*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function nt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const He={DEG2RAD:Qs,RAD2DEG:_s,generateUUID:An,clamp:Dt,euclideanModulo:sl,mapLinear:ru,inverseLerp:au,lerp:Js,damp:ou,pingpong:lu,smoothstep:du,smootherstep:cu,randInt:hu,randFloat:uu,randFloatSpread:fu,seededRandom:pu,degToRad:mu,radToDeg:vu,isPowerOfTwo:gu,ceilPowerOfTwo:_u,floorPowerOfTwo:xu,setQuaternionFromProperEuler:yu,normalize:nt,denormalize:Sn};class Me{constructor(e=0,t=0){Me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(e,t,n,i,r,a,o,l,d){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,d)}set(e,t,n,i,r,a,o,l,d){const c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],d=n[1],c=n[4],h=n[7],u=n[2],f=n[5],v=n[8],g=i[0],m=i[3],p=i[6],x=i[1],b=i[4],_=i[7],P=i[2],R=i[5],E=i[8];return r[0]=a*g+o*x+l*P,r[3]=a*m+o*b+l*R,r[6]=a*p+o*_+l*E,r[1]=d*g+c*x+h*P,r[4]=d*m+c*b+h*R,r[7]=d*p+c*_+h*E,r[2]=u*g+f*x+v*P,r[5]=u*m+f*b+v*R,r[8]=u*p+f*_+v*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],d=e[7],c=e[8];return t*a*c-t*o*d-n*r*c+n*o*l+i*r*d-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],d=e[7],c=e[8],h=c*a-o*d,u=o*l-c*r,f=d*r-a*l,v=t*h+n*u+i*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return e[0]=h*g,e[1]=(i*d-c*n)*g,e[2]=(o*n-i*a)*g,e[3]=u*g,e[4]=(c*t-i*l)*g,e[5]=(i*r-o*t)*g,e[6]=f*g,e[7]=(n*l-d*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),d=Math.sin(r);return this.set(n*l,n*d,-n*(l*a+d*o)+a+e,-i*d,i*l,-i*(-d*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(fa.makeScale(e,t)),this}rotate(e){return this.premultiply(fa.makeRotation(-e)),this}translate(e,t){return this.premultiply(fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new Ue;function Uc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bu(){const s=sr("canvas");return s.style.display="block",s}const Hl={};function qs(s){s in Hl||(Hl[s]=!0,console.warn(s))}function Mu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Su(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Eu(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ge={enabled:!0,workingColorSpace:Kt,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===st&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===st&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?aa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function cs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Vl=[.64,.33,.3,.6,.15,.06],Gl=[.2126,.7152,.0722],Wl=[.3127,.329],Xl=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yl=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ge.define({[Kt]:{primaries:Vl,whitePoint:Wl,transfer:aa,toXYZ:Xl,fromXYZ:Yl,luminanceCoefficients:Gl,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:Vl,whitePoint:Wl,transfer:st,toXYZ:Xl,fromXYZ:Yl,luminanceCoefficients:Gl,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}});let Vi;class Tu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vi===void 0&&(Vi=sr("canvas")),Vi.width=e.width,Vi.height=e.height;const n=Vi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Au=0;class Fc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(pa(i[a].image)):r.push(pa(i[a]))}else r=pa(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function pa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Tu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wu=0;class Ct extends Fi{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=vi,i=vi,r=sn,a=Zn,o=un,l=Jn,d=Ct.DEFAULT_ANISOTROPY,c=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=An(),this.name="",this.source=new Fc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Mc;Ct.DEFAULT_ANISOTROPY=1;class Ze{constructor(e=0,t=0,n=0,i=1){Ze.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,d=l[0],c=l[4],h=l[8],u=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(h-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+g)<.1&&Math.abs(v+m)<.1&&Math.abs(d+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(d+1)/2,_=(f+1)/2,P=(p+1)/2,R=(c+u)/4,E=(h+g)/4,w=(v+m)/4;return b>_&&b>P?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=R/n,r=E/n):_>P?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=R/i,r=w/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=E/r,i=w/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-v)*(m-v)+(h-g)*(h-g)+(u-c)*(u-c));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(h-g)/x,this.z=(u-c)/x,this.w=Math.acos((d+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iu extends Fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ze(0,0,e,t),this.scissorTest=!1,this.viewport=new Ze(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ct(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Fc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends Iu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class zc extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ru extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Be{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],d=n[i+1],c=n[i+2],h=n[i+3];const u=r[a+0],f=r[a+1],v=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=d,e[t+2]=c,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=v,e[t+3]=g;return}if(h!==g||l!==u||d!==f||c!==v){let m=1-o;const p=l*u+d*f+c*v+h*g,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const P=Math.sqrt(b),R=Math.atan2(P,p*x);m=Math.sin(m*R)/P,o=Math.sin(o*R)/P}const _=o*x;if(l=l*m+u*_,d=d*m+f*_,c=c*m+v*_,h=h*m+g*_,m===1-o){const P=1/Math.sqrt(l*l+d*d+c*c+h*h);l*=P,d*=P,c*=P,h*=P}}e[t]=l,e[t+1]=d,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],d=n[i+2],c=n[i+3],h=r[a],u=r[a+1],f=r[a+2],v=r[a+3];return e[t]=o*v+c*h+l*f-d*u,e[t+1]=l*v+c*u+d*h-o*f,e[t+2]=d*v+c*f+o*u-l*h,e[t+3]=c*v-o*h-l*u-d*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,d=o(n/2),c=o(i/2),h=o(r/2),u=l(n/2),f=l(i/2),v=l(r/2);switch(a){case"XYZ":this._x=u*c*h+d*f*v,this._y=d*f*h-u*c*v,this._z=d*c*v+u*f*h,this._w=d*c*h-u*f*v;break;case"YXZ":this._x=u*c*h+d*f*v,this._y=d*f*h-u*c*v,this._z=d*c*v-u*f*h,this._w=d*c*h+u*f*v;break;case"ZXY":this._x=u*c*h-d*f*v,this._y=d*f*h+u*c*v,this._z=d*c*v+u*f*h,this._w=d*c*h-u*f*v;break;case"ZYX":this._x=u*c*h-d*f*v,this._y=d*f*h+u*c*v,this._z=d*c*v-u*f*h,this._w=d*c*h+u*f*v;break;case"YZX":this._x=u*c*h+d*f*v,this._y=d*f*h+u*c*v,this._z=d*c*v-u*f*h,this._w=d*c*h-u*f*v;break;case"XZY":this._x=u*c*h-d*f*v,this._y=d*f*h-u*c*v,this._z=d*c*v+u*f*h,this._w=d*c*h+u*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],d=t[2],c=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-d)*f,this._z=(a-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(c-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+d)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-d)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+d)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Dt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,d=t._z,c=t._w;return this._x=n*c+a*o+i*d-r*l,this._y=i*c+a*l+r*o-n*d,this._z=r*c+a*d+n*l-i*o,this._w=a*c-n*o-i*l-r*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const d=Math.sqrt(l),c=Math.atan2(d,o),h=Math.sin((1-t)*c)/d,u=Math.sin(t*c)/d;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(e=0,t=0,n=0){A.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,d=2*(a*i-o*n),c=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*d+a*h-o*c,this.y=n+l*c+o*d-r*h,this.z=i+l*h+r*c-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ma=new A,ql=new Be;class pn{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),cr.subVectors(this.max,Ls),Gi.subVectors(e.a,Ls),Wi.subVectors(e.b,Ls),Xi.subVectors(e.c,Ls),ii.subVectors(Wi,Gi),si.subVectors(Xi,Wi),Mi.subVectors(Gi,Xi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Mi.z,Mi.y,ii.z,0,-ii.x,si.z,0,-si.x,Mi.z,0,-Mi.x,-ii.y,ii.x,0,-si.y,si.x,0,-Mi.y,Mi.x,0];return!va(t,Gi,Wi,Xi,cr)||(t=[1,0,0,0,1,0,0,0,1],!va(t,Gi,Wi,Xi,cr))?!1:(hr.crossVectors(ii,si),t=[hr.x,hr.y,hr.z],va(t,Gi,Wi,Xi,cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Bn=[new A,new A,new A,new A,new A,new A,new A,new A],xn=new A,dr=new pn,Gi=new A,Wi=new A,Xi=new A,ii=new A,si=new A,Mi=new A,Ls=new A,cr=new A,hr=new A,Si=new A;function va(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Si.fromArray(s,r);const o=i.x*Math.abs(Si.x)+i.y*Math.abs(Si.y)+i.z*Math.abs(Si.z),l=e.dot(Si),d=t.dot(Si),c=n.dot(Si);if(Math.max(-Math.max(l,d,c),Math.min(l,d,c))>o)return!1}return!0}const Pu=new pn,Ds=new A,ga=new A;class Dn{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Pu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);const t=Ds.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ds,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(ga)),this.expandByPoint(Ds.copy(e.center).sub(ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const kn=new A,_a=new A,ur=new A,ri=new A,xa=new A,fr=new A,ya=new A;class Ts{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){_a.copy(e).add(t).multiplyScalar(.5),ur.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(_a);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ur),o=ri.dot(this.direction),l=-ri.dot(ur),d=ri.lengthSq(),c=Math.abs(1-a*a);let h,u,f,v;if(c>0)if(h=a*l-o,u=a*o-l,v=r*c,h>=0)if(u>=-v)if(u<=v){const g=1/c;h*=g,u*=g,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+d}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+d;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+d;else u<=-v?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+d):u<=v?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+d):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+d);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(_a).addScaledVector(ur,u),f}intersectSphere(e,t){kn.subVectors(e.center,this.origin);const n=kn.dot(this.direction),i=kn.dot(kn)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const d=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return d>=0?(n=(e.min.x-u.x)*d,i=(e.max.x-u.x)*d):(n=(e.max.x-u.x)*d,i=(e.min.x-u.x)*d),c>=0?(r=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,i,r){xa.subVectors(t,e),fr.subVectors(n,e),ya.crossVectors(xa,fr);let a=this.direction.dot(ya),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,e);const l=o*this.direction.dot(fr.crossVectors(ri,fr));if(l<0)return null;const d=o*this.direction.dot(xa.cross(ri));if(d<0||l+d>a)return null;const c=-o*ri.dot(ya);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ie{constructor(e,t,n,i,r,a,o,l,d,c,h,u,f,v,g,m){Ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,d,c,h,u,f,v,g,m)}set(e,t,n,i,r,a,o,l,d,c,h,u,f,v,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=d,p[6]=c,p[10]=h,p[14]=u,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ie().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Yi.setFromMatrixColumn(e,0).length(),r=1/Yi.setFromMatrixColumn(e,1).length(),a=1/Yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),d=Math.sin(i),c=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=a*c,f=a*h,v=o*c,g=o*h;t[0]=l*c,t[4]=-l*h,t[8]=d,t[1]=f+v*d,t[5]=u-g*d,t[9]=-o*l,t[2]=g-u*d,t[6]=v+f*d,t[10]=a*l}else if(e.order==="YXZ"){const u=l*c,f=l*h,v=d*c,g=d*h;t[0]=u+g*o,t[4]=v*o-f,t[8]=a*d,t[1]=a*h,t[5]=a*c,t[9]=-o,t[2]=f*o-v,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*c,f=l*h,v=d*c,g=d*h;t[0]=u-g*o,t[4]=-a*h,t[8]=v+f*o,t[1]=f+v*o,t[5]=a*c,t[9]=g-u*o,t[2]=-a*d,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*c,f=a*h,v=o*c,g=o*h;t[0]=l*c,t[4]=v*d-f,t[8]=u*d+g,t[1]=l*h,t[5]=g*d+u,t[9]=f*d-v,t[2]=-d,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*d,v=o*l,g=o*d;t[0]=l*c,t[4]=g-u*h,t[8]=v*h+f,t[1]=h,t[5]=a*c,t[9]=-o*c,t[2]=-d*c,t[6]=f*h+v,t[10]=u-g*h}else if(e.order==="XZY"){const u=a*l,f=a*d,v=o*l,g=o*d;t[0]=l*c,t[4]=-h,t[8]=d*c,t[1]=u*h+g,t[5]=a*c,t[9]=f*h-v,t[2]=v*h-f,t[6]=o*c,t[10]=g*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cu,e,Ou)}lookAt(e,t,n){const i=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),ai.crossVectors(n,en),ai.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ai.crossVectors(n,en)),ai.normalize(),pr.crossVectors(en,ai),i[0]=ai.x,i[4]=pr.x,i[8]=en.x,i[1]=ai.y,i[5]=pr.y,i[9]=en.y,i[2]=ai.z,i[6]=pr.z,i[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],d=n[12],c=n[1],h=n[5],u=n[9],f=n[13],v=n[2],g=n[6],m=n[10],p=n[14],x=n[3],b=n[7],_=n[11],P=n[15],R=i[0],E=i[4],w=i[8],S=i[12],y=i[1],C=i[5],z=i[9],F=i[13],G=i[2],W=i[6],X=i[10],K=i[14],H=i[3],Q=i[7],de=i[11],pe=i[15];return r[0]=a*R+o*y+l*G+d*H,r[4]=a*E+o*C+l*W+d*Q,r[8]=a*w+o*z+l*X+d*de,r[12]=a*S+o*F+l*K+d*pe,r[1]=c*R+h*y+u*G+f*H,r[5]=c*E+h*C+u*W+f*Q,r[9]=c*w+h*z+u*X+f*de,r[13]=c*S+h*F+u*K+f*pe,r[2]=v*R+g*y+m*G+p*H,r[6]=v*E+g*C+m*W+p*Q,r[10]=v*w+g*z+m*X+p*de,r[14]=v*S+g*F+m*K+p*pe,r[3]=x*R+b*y+_*G+P*H,r[7]=x*E+b*C+_*W+P*Q,r[11]=x*w+b*z+_*X+P*de,r[15]=x*S+b*F+_*K+P*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],d=e[13],c=e[2],h=e[6],u=e[10],f=e[14],v=e[3],g=e[7],m=e[11],p=e[15];return v*(+r*l*h-i*d*h-r*o*u+n*d*u+i*o*f-n*l*f)+g*(+t*l*f-t*d*u+r*a*u-i*a*f+i*d*c-r*l*c)+m*(+t*d*h-t*o*f-r*a*h+n*a*f+r*o*c-n*d*c)+p*(-i*o*c-t*l*h+t*o*u+i*a*h-n*a*u+n*l*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],d=e[7],c=e[8],h=e[9],u=e[10],f=e[11],v=e[12],g=e[13],m=e[14],p=e[15],x=h*m*d-g*u*d+g*l*f-o*m*f-h*l*p+o*u*p,b=v*u*d-c*m*d-v*l*f+a*m*f+c*l*p-a*u*p,_=c*g*d-v*h*d+v*o*f-a*g*f-c*o*p+a*h*p,P=v*h*l-c*g*l-v*o*u+a*g*u+c*o*m-a*h*m,R=t*x+n*b+i*_+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/R;return e[0]=x*E,e[1]=(g*u*r-h*m*r-g*i*f+n*m*f+h*i*p-n*u*p)*E,e[2]=(o*m*r-g*l*r+g*i*d-n*m*d-o*i*p+n*l*p)*E,e[3]=(h*l*r-o*u*r-h*i*d+n*u*d+o*i*f-n*l*f)*E,e[4]=b*E,e[5]=(c*m*r-v*u*r+v*i*f-t*m*f-c*i*p+t*u*p)*E,e[6]=(v*l*r-a*m*r-v*i*d+t*m*d+a*i*p-t*l*p)*E,e[7]=(a*u*r-c*l*r+c*i*d-t*u*d-a*i*f+t*l*f)*E,e[8]=_*E,e[9]=(v*h*r-c*g*r-v*n*f+t*g*f+c*n*p-t*h*p)*E,e[10]=(a*g*r-v*o*r+v*n*d-t*g*d-a*n*p+t*o*p)*E,e[11]=(c*o*r-a*h*r-c*n*d+t*h*d+a*n*f-t*o*f)*E,e[12]=P*E,e[13]=(c*g*i-v*h*i+v*n*u-t*g*u-c*n*m+t*h*m)*E,e[14]=(v*o*i-a*g*i-v*n*l+t*g*l+a*n*m-t*o*m)*E,e[15]=(a*h*i-c*o*i+c*n*l-t*h*l-a*n*u+t*o*u)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,d=r*a,c=r*o;return this.set(d*a+n,d*o-i*l,d*l+i*o,0,d*o+i*l,c*o+n,c*l-i*a,0,d*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,d=r+r,c=a+a,h=o+o,u=r*d,f=r*c,v=r*h,g=a*c,m=a*h,p=o*h,x=l*d,b=l*c,_=l*h,P=n.x,R=n.y,E=n.z;return i[0]=(1-(g+p))*P,i[1]=(f+_)*P,i[2]=(v-b)*P,i[3]=0,i[4]=(f-_)*R,i[5]=(1-(u+p))*R,i[6]=(m+x)*R,i[7]=0,i[8]=(v+b)*E,i[9]=(m-x)*E,i[10]=(1-(u+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Yi.set(i[0],i[1],i[2]).length();const a=Yi.set(i[4],i[5],i[6]).length(),o=Yi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],yn.copy(this);const d=1/r,c=1/a,h=1/o;return yn.elements[0]*=d,yn.elements[1]*=d,yn.elements[2]*=d,yn.elements[4]*=c,yn.elements[5]*=c,yn.elements[6]*=c,yn.elements[8]*=h,yn.elements[9]*=h,yn.elements[10]*=h,t.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=$n){const l=this.elements,d=2*r/(t-e),c=2*r/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i);let f,v;if(o===$n)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ta)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=$n){const l=this.elements,d=1/(t-e),c=1/(n-i),h=1/(a-r),u=(t+e)*d,f=(n+i)*c;let v,g;if(o===$n)v=(a+r)*h,g=-2*h;else if(o===ta)v=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*d,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Yi=new A,yn=new Ie,Cu=new A(0,0,0),Ou=new A(1,1,1),ai=new A,pr=new A,en=new A,Kl=new Ie,jl=new Be;class Nt{constructor(e=0,t=0,n=0,i=Nt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],d=i[5],c=i[9],h=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,d),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,d),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jl.setFromEuler(this),this.setFromQuaternion(jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nt.DEFAULT_ORDER="XYZ";class rl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Lu=0;const Zl=new A,qi=new Be,Hn=new Ie,mr=new A,Ns=new A,Du=new A,Nu=new Be,$l=new A(1,0,0),Ql=new A(0,1,0),Jl=new A(0,0,1),ed={type:"added"},Uu={type:"removed"},Ki={type:"childadded",child:null},ba={type:"childremoved",child:null};class ot extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ot.DEFAULT_UP.clone();const e=new A,t=new Nt,n=new Be,i=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Ue}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis($l,e)}rotateY(e){return this.rotateOnAxis(Ql,e)}rotateZ(e){return this.rotateOnAxis(Jl,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($l,e)}translateY(e){return this.translateOnAxis(Ql,e)}translateZ(e){return this.translateOnAxis(Jl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mr.copy(e):mr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ns,mr,this.up):Hn.lookAt(mr,Ns,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),qi.setFromRotationMatrix(Hn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uu),ba.child=e,this.dispatchEvent(ba),ba.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,Du),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Nu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let d=0,c=l.length;d<c;d++){const h=l[d];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,d=this.material.length;l<d;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),d=a(e.textures),c=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),d.length>0&&(n.textures=d),c.length>0&&(n.images=c),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=i,n;function a(o){const l=[];for(const d in o){const c=o[d];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ot.DEFAULT_UP=new A(0,1,0);ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new A,Vn=new A,Ma=new A,Gn=new A,ji=new A,Zi=new A,td=new A,Sa=new A,Ea=new A,Ta=new A,Aa=new Ze,wa=new Ze,Ia=new Ze;class En{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){bn.subVectors(i,t),Vn.subVectors(n,t),Ma.subVectors(e,t);const a=bn.dot(bn),o=bn.dot(Vn),l=bn.dot(Ma),d=Vn.dot(Vn),c=Vn.dot(Ma),h=a*d-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(d*l-o*c)*u,v=(a*c-o*l)*u;return r.set(1-f-v,v,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Aa.setScalar(0),wa.setScalar(0),Ia.setScalar(0),Aa.fromBufferAttribute(e,t),wa.fromBufferAttribute(e,n),Ia.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(Ia,r.z),a}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),Vn.subVectors(e,t),bn.cross(Vn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),bn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return En.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;ji.subVectors(i,n),Zi.subVectors(r,n),Sa.subVectors(e,n);const l=ji.dot(Sa),d=Zi.dot(Sa);if(l<=0&&d<=0)return t.copy(n);Ea.subVectors(e,i);const c=ji.dot(Ea),h=Zi.dot(Ea);if(c>=0&&h<=c)return t.copy(i);const u=l*h-c*d;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(n).addScaledVector(ji,a);Ta.subVectors(e,r);const f=ji.dot(Ta),v=Zi.dot(Ta);if(v>=0&&f<=v)return t.copy(r);const g=f*d-l*v;if(g<=0&&d>=0&&v<=0)return o=d/(d-v),t.copy(n).addScaledVector(Zi,o);const m=c*v-f*h;if(m<=0&&h-c>=0&&f-v>=0)return td.subVectors(r,i),o=(h-c)/(h-c+(f-v)),t.copy(i).addScaledVector(td,o);const p=1/(m+g+u);return a=g*p,o=u*p,t.copy(n).addScaledVector(ji,a).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Ra(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Se{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ge.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ge.workingColorSpace){if(e=sl(e,1),t=Dt(t,0,1),n=Dt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ra(a,r,e+1/3),this.g=Ra(a,r,e),this.b=Ra(a,r,e-1/3)}return Ge.toWorkingColorSpace(this,i),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=Bc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Ge.fromWorkingColorSpace(zt.copy(this),e),Math.round(Dt(zt.r*255,0,255))*65536+Math.round(Dt(zt.g*255,0,255))*256+Math.round(Dt(zt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.fromWorkingColorSpace(zt.copy(this),t);const n=zt.r,i=zt.g,r=zt.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,d;const c=(o+a)/2;if(o===a)l=0,d=0;else{const h=a-o;switch(d=c<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=d,e.l=c,e}getRGB(e,t=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Lt){Ge.fromWorkingColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,i=zt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(vr);const n=Js(oi.h,vr.h,t),i=Js(oi.s,vr.s,t),r=Js(oi.l,vr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Se;Se.NAMES=Bc;let Fu=0;class On extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=An(),this.name="",this.blending=ls,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=no,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==to&&(n.blendSrc=this.blendSrc),this.blendDst!==no&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class rn extends On{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new A,gr=new Me;class qt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ko,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ko&&(e.usage=this.usage),e}}class kc extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hc extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Je extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let zu=0;const ln=new Ie,Pa=new ot,$i=new A,tn=new pn,Us=new pn,Rt=new A;class bt extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uc(e)?Hc:kc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Pa.lookAt(e),Pa.updateMatrix(),this.applyMatrix4(Pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(tn.min,Us.min),tn.expandByPoint(Rt),Rt.addVectors(tn.max,Us.max),tn.expandByPoint(Rt)):(tn.expandByPoint(Us.min),tn.expandByPoint(Us.max))}tn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let d=0,c=o.count;d<c;d++)Rt.fromBufferAttribute(o,d),l&&($i.fromBufferAttribute(e,d),Rt.add($i)),i=Math.max(i,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<n.count;w++)o[w]=new A,l[w]=new A;const d=new A,c=new A,h=new A,u=new Me,f=new Me,v=new Me,g=new A,m=new A;function p(w,S,y){d.fromBufferAttribute(n,w),c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),u.fromBufferAttribute(r,w),f.fromBufferAttribute(r,S),v.fromBufferAttribute(r,y),c.sub(d),h.sub(d),f.sub(u),v.sub(u);const C=1/(f.x*v.y-v.x*f.y);isFinite(C)&&(g.copy(c).multiplyScalar(v.y).addScaledVector(h,-f.y).multiplyScalar(C),m.copy(h).multiplyScalar(f.x).addScaledVector(c,-v.x).multiplyScalar(C),o[w].add(g),o[S].add(g),o[y].add(g),l[w].add(m),l[S].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let w=0,S=x.length;w<S;++w){const y=x[w],C=y.start,z=y.count;for(let F=C,G=C+z;F<G;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const b=new A,_=new A,P=new A,R=new A;function E(w){P.fromBufferAttribute(i,w),R.copy(P);const S=o[w];b.copy(S),b.sub(P.multiplyScalar(P.dot(S))).normalize(),_.crossVectors(R,S);const C=_.dot(l[w])<0?-1:1;a.setXYZW(w,b.x,b.y,b.z,C)}for(let w=0,S=x.length;w<S;++w){const y=x[w],C=y.start,z=y.count;for(let F=C,G=C+z;F<G;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new A,r=new A,a=new A,o=new A,l=new A,d=new A,c=new A,h=new A;if(e)for(let u=0,f=e.count;u<f;u+=3){const v=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),c.subVectors(a,r),h.subVectors(i,r),c.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),d.fromBufferAttribute(n,m),o.add(c),l.add(c),d.add(c),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,d.x,d.y,d.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,r),h.subVectors(i,r),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){const d=o.array,c=o.itemSize,h=o.normalized,u=new d.constructor(l.length*c);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*c;for(let p=0;p<c;p++)u[v++]=d[f++]}return new qt(u,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],d=e(l,n);t.setAttribute(o,d)}const r=this.morphAttributes;for(const o in r){const l=[],d=r[o];for(let c=0,h=d.length;c<h;c++){const u=d[c],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const d=a[o];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const d in l)l[d]!==void 0&&(e[d]=l[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const d=n[l];e.data.attributes[l]=d.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const d=this.morphAttributes[l],c=[];for(let h=0,u=d.length;h<u;h++){const f=d[h];c.push(f.toJSON(e.data))}c.length>0&&(i[l]=c,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const d in i){const c=i[d];this.setAttribute(d,c.clone(t))}const r=e.morphAttributes;for(const d in r){const c=[],h=r[d];for(let u=0,f=h.length;u<f;u++)c.push(h[u].clone(t));this.morphAttributes[d]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let d=0,c=a.length;d<c;d++){const h=a[d];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nd=new Ie,Ei=new Ts,_r=new Dn,id=new A,xr=new A,yr=new A,br=new A,Ca=new A,Mr=new A,sd=new A,Sr=new A;class ne extends ot{constructor(e=new bt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Mr.set(0,0,0);for(let l=0,d=r.length;l<d;l++){const c=o[l],h=r[l];c!==0&&(Ca.fromBufferAttribute(h,e),a?Mr.addScaledVector(Ca,c):Mr.addScaledVector(Ca.sub(t),c))}t.add(Mr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),Ei.copy(e.ray).recast(e.near),!(_r.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(_r,id)===null||Ei.origin.distanceToSquared(id)>(e.far-e.near)**2))&&(nd.copy(r).invert(),Ei.copy(e.ray).applyMatrix4(nd),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ei)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,d=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=u.length;v<g;v++){const m=u[v],p=a[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,P=b;_<P;_+=3){const R=o.getX(_),E=o.getX(_+1),w=o.getX(_+2);i=Er(this,p,e,n,d,c,h,R,E,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const v=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);i=Er(this,a,e,n,d,c,h,x,b,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=u.length;v<g;v++){const m=u[v],p=a[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,P=b;_<P;_+=3){const R=_,E=_+1,w=_+2;i=Er(this,p,e,n,d,c,h,R,E,w),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=m,b=m+1,_=m+2;i=Er(this,a,e,n,d,c,h,x,b,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Bu(s,e,t,n,i,r,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Ln,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(s.matrixWorld);const d=t.ray.origin.distanceTo(Sr);return d<t.near||d>t.far?null:{distance:d,point:Sr.clone(),object:s}}function Er(s,e,t,n,i,r,a,o,l,d){s.getVertexPosition(o,xr),s.getVertexPosition(l,yr),s.getVertexPosition(d,br);const c=Bu(s,e,t,n,xr,yr,br,sd);if(c){const h=new A;En.getBarycoord(sd,xr,yr,br,h),i&&(c.uv=En.getInterpolatedAttribute(i,o,l,d,h,new Me)),r&&(c.uv1=En.getInterpolatedAttribute(r,o,l,d,h,new Me)),a&&(c.normal=En.getInterpolatedAttribute(a,o,l,d,h,new A),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const u={a:o,b:l,c:d,normal:new A,materialIndex:0};En.getNormal(xr,yr,br,u.normal),c.face=u,c.barycoord=h}return c}class ft extends bt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],d=[],c=[],h=[];let u=0,f=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,i,a,2),v("x","z","y",1,-1,e,n,-t,i,a,3),v("x","y","z",1,-1,e,t,n,i,r,4),v("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(h,2));function v(g,m,p,x,b,_,P,R,E,w,S){const y=_/E,C=P/w,z=_/2,F=P/2,G=R/2,W=E+1,X=w+1;let K=0,H=0;const Q=new A;for(let de=0;de<X;de++){const pe=de*C-F;for(let Oe=0;Oe<W;Oe++){const et=Oe*y-z;Q[g]=et*x,Q[m]=pe*b,Q[p]=G,d.push(Q.x,Q.y,Q.z),Q[g]=0,Q[m]=0,Q[p]=R>0?1:-1,c.push(Q.x,Q.y,Q.z),h.push(Oe/E),h.push(1-de/w),K+=1}}for(let de=0;de<w;de++)for(let pe=0;pe<E;pe++){const Oe=u+pe+W*de,et=u+pe+W*(de+1),Y=u+(pe+1)+W*(de+1),te=u+(pe+1)+W*de;l.push(Oe,et,te),l.push(et,Y,te),H+=6}o.addGroup(f,H,S),f+=H,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ft(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(s){const e={};for(let t=0;t<s.length;t++){const n=xs(s[t]);for(const i in n)e[i]=n[i]}return e}function ku(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Vc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}const Hu={clone:xs,merge:Gt};var Vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yi extends On{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vu,this.fragmentShader=Gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=ku(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Gc extends ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=$n}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new A,rd=new Me,ad=new Me;class Xt extends Gc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,rd,ad),t.subVectors(ad,rd)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,d=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/d,i*=a.width/l,n*=a.height/d}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Qi=-90,Ji=1;class Wu extends ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xt(Qi,Ji,e,t);i.layers=this.layers,this.add(i);const r=new Xt(Qi,Ji,e,t);r.layers=this.layers,this.add(r);const a=new Xt(Qi,Ji,e,t);a.layers=this.layers,this.add(a);const o=new Xt(Qi,Ji,e,t);o.layers=this.layers,this.add(o);const l=new Xt(Qi,Ji,e,t);l.layers=this.layers,this.add(l);const d=new Xt(Qi,Ji,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const d of t)this.remove(d);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,d,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,d),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(h,u,f),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Wc extends Ct{constructor(e,t,n,i,r,a,o,l,d,c){e=e!==void 0?e:[],t=t!==void 0?t:fs,super(e,t,n,i,r,a,o,l,d,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xu extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Wc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ft(5,5,5),r=new yi({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:_i});r.uniforms.tEquirect.value=t;const a=new ne(i,r),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=sn),new Wu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const Oa=new A,Yu=new A,qu=new Ue;class fi{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Oa.subVectors(n,t).cross(Yu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Oa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qu.getNormalMatrix(e),i=this.coplanarPoint(Oa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new Dn,Tr=new A;class al{constructor(e=new fi,t=new fi,n=new fi,i=new fi,r=new fi,a=new fi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],d=i[4],c=i[5],h=i[6],u=i[7],f=i[8],v=i[9],g=i[10],m=i[11],p=i[12],x=i[13],b=i[14],_=i[15];if(n[0].setComponents(l-r,u-d,m-f,_-p).normalize(),n[1].setComponents(l+r,u+d,m+f,_+p).normalize(),n[2].setComponents(l+a,u+c,m+v,_+x).normalize(),n[3].setComponents(l-a,u-c,m-v,_-x).normalize(),n[4].setComponents(l-o,u-h,m-g,_-b).normalize(),t===$n)n[5].setComponents(l+o,u+h,m+g,_+b).normalize();else if(t===ta)n[5].setComponents(o,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Tr.x=i.normal.x>0?e.max.x:e.min.x,Tr.y=i.normal.y>0?e.max.y:e.min.y,Tr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xc(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ku(s){const e=new WeakMap;function t(o,l){const d=o.array,c=o.usage,h=d.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,d,c),o.onUploadCallback();let f;if(d instanceof Float32Array)f=s.FLOAT;else if(d instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=s.SHORT;else if(d instanceof Uint32Array)f=s.UNSIGNED_INT;else if(d instanceof Int32Array)f=s.INT;else if(d instanceof Int8Array)f=s.BYTE;else if(d instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,d){const c=l.array,h=l.updateRanges;if(s.bindBuffer(d,o),h.length===0)s.bufferSubData(d,0,c);else{h.sort((f,v)=>f.start-v.start);let u=0;for(let f=1;f<h.length;f++){const v=h[u],g=h[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,h[u]=g)}h.length=u+1;for(let f=0,v=h.length;f<v;f++){const g=h[f];s.bufferSubData(d,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const d=e.get(o);if(d===void 0)e.set(o,t(o,l));else if(d.version<o.version){if(d.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,o,l),d.version=o.version}}return{get:i,remove:r,update:a}}class zi extends bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),d=o+1,c=l+1,h=e/o,u=t/l,f=[],v=[],g=[],m=[];for(let p=0;p<c;p++){const x=p*u-a;for(let b=0;b<d;b++){const _=b*h-r;v.push(_,-x,0),g.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const b=x+d*p,_=x+d*(p+1),P=x+1+d*(p+1),R=x+1+d*p;f.push(b,_,R),f.push(_,P,R)}this.setIndex(f),this.setAttribute("position",new Je(v,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.width,e.height,e.widthSegments,e.heightSegments)}}var ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zu=`#ifdef USE_ALPHAHASH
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
#endif`,$u=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sf=`#ifdef USE_BATCHING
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
#endif`,rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,df=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Af="gl_FragColor = linearToOutputTexel( gl_FragColor );",wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ff=`#ifdef USE_GRADIENTMAP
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
}`,zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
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
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qf=`PhysicalMaterial material;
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
#endif`,Kf=`struct PhysicalMaterial {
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
}`,jf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rp=`#if defined( USE_POINTS_UV )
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
#endif`,ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,i0=`#define DISTANCE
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
}`,s0=`#define DISTANCE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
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
}`,l0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define LAMBERT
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
}`,f0=`#define MATCAP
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
}`,p0=`#define MATCAP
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
}`,m0=`#define NORMAL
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
}`,v0=`#define NORMAL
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
}`,g0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,x0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,b0=`#define TOON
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
}`,M0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,A0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,I0=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:ju,alphahash_pars_fragment:Zu,alphamap_fragment:$u,alphamap_pars_fragment:Qu,alphatest_fragment:Ju,alphatest_pars_fragment:ef,aomap_fragment:tf,aomap_pars_fragment:nf,batching_pars_vertex:sf,batching_vertex:rf,begin_vertex:af,beginnormal_vertex:of,bsdfs:lf,iridescence_fragment:df,bumpmap_pars_fragment:cf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:ff,clipping_planes_vertex:pf,color_fragment:mf,color_pars_fragment:vf,color_pars_vertex:gf,color_vertex:_f,common:xf,cube_uv_reflection_fragment:yf,defaultnormal_vertex:bf,displacementmap_pars_vertex:Mf,displacementmap_vertex:Sf,emissivemap_fragment:Ef,emissivemap_pars_fragment:Tf,colorspace_fragment:Af,colorspace_pars_fragment:wf,envmap_fragment:If,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Pf,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:Vf,envmap_vertex:Of,fog_vertex:Lf,fog_pars_vertex:Df,fog_fragment:Nf,fog_pars_fragment:Uf,gradientmap_pars_fragment:Ff,lightmap_pars_fragment:zf,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:kf,lights_pars_begin:Hf,lights_toon_fragment:Gf,lights_toon_pars_fragment:Wf,lights_phong_fragment:Xf,lights_phong_pars_fragment:Yf,lights_physical_fragment:qf,lights_physical_pars_fragment:Kf,lights_fragment_begin:jf,lights_fragment_maps:Zf,lights_fragment_end:$f,logdepthbuf_fragment:Qf,logdepthbuf_pars_fragment:Jf,logdepthbuf_pars_vertex:ep,logdepthbuf_vertex:tp,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:rp,metalnessmap_fragment:ap,metalnessmap_pars_fragment:op,morphinstance_vertex:lp,morphcolor_vertex:dp,morphnormal_vertex:cp,morphtarget_pars_vertex:hp,morphtarget_vertex:up,normal_fragment_begin:fp,normal_fragment_maps:pp,normal_pars_fragment:mp,normal_pars_vertex:vp,normal_vertex:gp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:yp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:Ep,premultiplied_alpha_fragment:Tp,project_vertex:Ap,dithering_fragment:wp,dithering_pars_fragment:Ip,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Pp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Op,shadowmap_vertex:Lp,shadowmask_pars_fragment:Dp,skinbase_vertex:Np,skinning_pars_vertex:Up,skinning_vertex:Fp,skinnormal_vertex:zp,specularmap_fragment:Bp,specularmap_pars_fragment:kp,tonemapping_fragment:Hp,tonemapping_pars_fragment:Vp,transmission_fragment:Gp,transmission_pars_fragment:Wp,uv_pars_fragment:Xp,uv_pars_vertex:Yp,uv_vertex:qp,worldpos_vertex:Kp,background_vert:jp,background_frag:Zp,backgroundCube_vert:$p,backgroundCube_frag:Qp,cube_vert:Jp,cube_frag:e0,depth_vert:t0,depth_frag:n0,distanceRGBA_vert:i0,distanceRGBA_frag:s0,equirect_vert:r0,equirect_frag:a0,linedashed_vert:o0,linedashed_frag:l0,meshbasic_vert:d0,meshbasic_frag:c0,meshlambert_vert:h0,meshlambert_frag:u0,meshmatcap_vert:f0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:v0,meshphong_vert:g0,meshphong_frag:_0,meshphysical_vert:x0,meshphysical_frag:y0,meshtoon_vert:b0,meshtoon_frag:M0,points_vert:S0,points_frag:E0,shadow_vert:T0,shadow_frag:A0,sprite_vert:w0,sprite_frag:I0},ie={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},Pn={basic:{uniforms:Gt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Gt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Se(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Gt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Gt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Gt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Se(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Gt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Gt([ie.points,ie.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Gt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Gt([ie.common,ie.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Gt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Gt([ie.sprite,ie.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Gt([ie.common,ie.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Gt([ie.lights,ie.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Pn.physical={uniforms:Gt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Ar={r:0,b:0,g:0},Ai=new Nt,R0=new Ie;function P0(s,e,t,n,i,r,a){const o=new Se(0);let l=r===!0?0:1,d,c,h=null,u=0,f=null;function v(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?t:e).get(b)),b}function g(x){let b=!1;const _=v(x);_===null?p(o,l):_&&_.isColor&&(p(_,1),b=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,b){const _=v(b);_&&(_.isCubeTexture||_.mapping===ra)?(c===void 0&&(c=new ne(new ft(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:xs(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Ai.copy(b.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R0.makeRotationFromEuler(Ai)),c.material.toneMapped=Ge.getTransfer(_.colorSpace)!==st,(h!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(d===void 0&&(d=new ne(new zi(2,2),new yi({name:"BackgroundMaterial",uniforms:xs(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(d)),d.material.uniforms.t2D.value=_,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.toneMapped=Ge.getTransfer(_.colorSpace)!==st,_.matrixAutoUpdate===!0&&_.updateMatrix(),d.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||f!==s.toneMapping)&&(d.material.needsUpdate=!0,h=_,u=_.version,f=s.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null))}function p(x,b){x.getRGB(Ar,Vc(s)),n.buffers.color.setClear(Ar.r,Ar.g,Ar.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:g,addToRenderList:m}}function C0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(y,C,z,F,G){let W=!1;const X=h(F,z,C);r!==X&&(r=X,d(r.object)),W=f(y,F,z,G),W&&v(y,F,z,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(y,C,z,F),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function d(y){return s.bindVertexArray(y)}function c(y){return s.deleteVertexArray(y)}function h(y,C,z){const F=z.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let W=G[C.id];W===void 0&&(W={},G[C.id]=W);let X=W[F];return X===void 0&&(X=u(l()),W[F]=X),X}function u(y){const C=[],z=[],F=[];for(let G=0;G<t;G++)C[G]=0,z[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,C,z,F){const G=r.attributes,W=C.attributes;let X=0;const K=z.getAttributes();for(const H in K)if(K[H].location>=0){const de=G[H];let pe=W[H];if(pe===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor)),de===void 0||de.attribute!==pe||pe&&de.data!==pe.data)return!0;X++}return r.attributesNum!==X||r.index!==F}function v(y,C,z,F){const G={},W=C.attributes;let X=0;const K=z.getAttributes();for(const H in K)if(K[H].location>=0){let de=W[H];de===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(de=y.instanceColor));const pe={};pe.attribute=de,de&&de.data&&(pe.data=de.data),G[H]=pe,X++}r.attributes=G,r.attributesNum=X,r.index=F}function g(){const y=r.newAttributes;for(let C=0,z=y.length;C<z;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){const z=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;z[y]=1,F[y]===0&&(s.enableVertexAttribArray(y),F[y]=1),G[y]!==C&&(s.vertexAttribDivisor(y,C),G[y]=C)}function x(){const y=r.newAttributes,C=r.enabledAttributes;for(let z=0,F=C.length;z<F;z++)C[z]!==y[z]&&(s.disableVertexAttribArray(z),C[z]=0)}function b(y,C,z,F,G,W,X){X===!0?s.vertexAttribIPointer(y,C,z,G,W):s.vertexAttribPointer(y,C,z,F,G,W)}function _(y,C,z,F){g();const G=F.attributes,W=z.getAttributes(),X=C.defaultAttributeValues;for(const K in W){const H=W[K];if(H.location>=0){let Q=G[K];if(Q===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){const de=Q.normalized,pe=Q.itemSize,Oe=e.get(Q);if(Oe===void 0)continue;const et=Oe.buffer,Y=Oe.type,te=Oe.bytesPerElement,_e=Y===s.INT||Y===s.UNSIGNED_INT||Q.gpuType===$o;if(Q.isInterleavedBufferAttribute){const re=Q.data,we=re.stride,Le=Q.offset;if(re.isInstancedInterleavedBuffer){for(let ke=0;ke<H.locationSize;ke++)p(H.location+ke,re.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ke=0;ke<H.locationSize;ke++)m(H.location+ke);s.bindBuffer(s.ARRAY_BUFFER,et);for(let ke=0;ke<H.locationSize;ke++)b(H.location+ke,pe/H.locationSize,Y,de,we*te,(Le+pe/H.locationSize*ke)*te,_e)}else{if(Q.isInstancedBufferAttribute){for(let re=0;re<H.locationSize;re++)p(H.location+re,Q.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let re=0;re<H.locationSize;re++)m(H.location+re);s.bindBuffer(s.ARRAY_BUFFER,et);for(let re=0;re<H.locationSize;re++)b(H.location+re,pe/H.locationSize,Y,de,pe*te,pe/H.locationSize*re*te,_e)}}else if(X!==void 0){const de=X[K];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(H.location,de);break;case 3:s.vertexAttrib3fv(H.location,de);break;case 4:s.vertexAttrib4fv(H.location,de);break;default:s.vertexAttrib1fv(H.location,de)}}}}x()}function P(){w();for(const y in n){const C=n[y];for(const z in C){const F=C[z];for(const G in F)c(F[G].object),delete F[G];delete C[z]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const z in C){const F=C[z];for(const G in F)c(F[G].object),delete F[G];delete C[z]}delete n[y.id]}function E(y){for(const C in n){const z=n[C];if(z[y.id]===void 0)continue;const F=z[y.id];for(const G in F)c(F[G].object),delete F[G];delete z[y.id]}}function w(){S(),a=!0,r!==i&&(r=i,d(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function O0(s,e,t){let n;function i(d){n=d}function r(d,c){s.drawArrays(n,d,c),t.update(c,n,1)}function a(d,c,h){h!==0&&(s.drawArraysInstanced(n,d,c,h),t.update(c,n,h))}function o(d,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,c,0,h);let f=0;for(let v=0;v<h;v++)f+=c[v];t.update(f,n,1)}function l(d,c,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<d.length;v++)a(d[v],c[v],u[v]);else{f.multiDrawArraysInstancedWEBGL(n,d,0,c,0,u,0,h);let v=0;for(let g=0;g<h;g++)v+=c[g]*u[g];t.update(v,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function L0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==un&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const w=E===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Jn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Tn&&!w)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const c=l(d);c!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",c,"instead."),d=c);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=v>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:P,maxSamples:R}}function D0(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new fi,o=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,f){const v=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||v===null||v.length===0||r&&!m)r?c(null):d();else{const x=r?0:n,b=x*4;let _=p.clippingState||null;l.value=_,_=c(v,u,b,f);for(let P=0;P!==b;++P)_[P]=t[P];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function d(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(h,u,f,v){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,_=f;b!==g;++b,_+=4)a.copy(h[b]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function N0(s){let e=new WeakMap;function t(a,o){return o===ho?a.mapping=fs:o===uo&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ho||o===uo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const d=new Xu(l.height);return d.fromEquirectangularTexture(s,a),e.set(a,d),a.addEventListener("dispose",i),t(d.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class ol extends Gc{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,a=r+d*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const rs=4,od=[.125,.215,.35,.446,.526,.582],Li=20,La=new ol,ld=new Se;let Da=null,Na=0,Ua=0,Fa=!1;const Pi=(1+Math.sqrt(5))/2,es=1/Pi,dd=[new A(-Pi,es,0),new A(Pi,es,0),new A(-es,0,Pi),new A(es,0,Pi),new A(0,Pi,-es),new A(0,Pi,es),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class cd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Da=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Da,Na,Ua),this._renderer.xr.enabled=Fa,e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Da=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:rr,format:un,colorSpace:Kt,depthBuffer:!1},i=hd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U0(r)),this._blurMaterial=F0(r,e,t)}return i}_compileMaterial(e){const t=new ne(this._lodPlanes[0],e);this._renderer.compile(t,La)}_sceneToCubeUV(e,t,n,i){const o=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(ld),c.toneMapping=xi,c.autoClear=!1;const f=new rn({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),v=new ne(new ft,f);let g=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(ld),g=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(d[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,d[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,d[p]));const b=this._cubeSize;wr(i,x*b,p>2?b:0,b,b),c.setRenderTarget(i),g&&c.render(v,o),c.render(e,o)}v.geometry.dispose(),v.material.dispose(),c.toneMapping=u,c.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===fs||e.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ud());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;wr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,La)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=dd[(i-r-1)%dd.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,h=new ne(this._lodPlanes[i],d),u=d.uniforms,f=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Li-1),g=r/v,m=isFinite(r)?1+Math.floor(c*g):Li;m>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);const p=[];let x=0;for(let E=0;E<Li;++E){const w=E/g,S=Math.exp(-w*w/2);p.push(S),E===0?x+=S:E<m&&(x+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=v,u.mipInt.value=b-n;const _=this._sizeLods[i],P=3*_*(i>b-rs?i-b+rs:0),R=4*(this._cubeSize-_);wr(t,P,R,3*_,2*_),l.setRenderTarget(t),l.render(h,La)}}function U0(s){const e=[],t=[],n=[];let i=s;const r=s-rs+1+od.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-rs?l=od[a-s+rs-1]:a===0&&(l=0),n.push(l);const d=1/(o-2),c=-d,h=1+d,u=[c,c,h,c,h,h,c,c,h,h,c,h],f=6,v=6,g=3,m=2,p=1,x=new Float32Array(g*v*f),b=new Float32Array(m*v*f),_=new Float32Array(p*v*f);for(let R=0;R<f;R++){const E=R%3*2/3-1,w=R>2?0:-1,S=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];x.set(S,g*v*R),b.set(u,m*v*R);const y=[R,R,R,R,R,R];_.set(y,p*v*R)}const P=new bt;P.setAttribute("position",new qt(x,g)),P.setAttribute("uv",new qt(b,m)),P.setAttribute("faceIndex",new qt(_,p)),e.push(P),i>rs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function hd(s,e,t){const n=new Ui(s,e,t);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function F0(s,e,t){const n=new Float32Array(Li),i=new A(0,1,0);return new yi({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ll(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function ud(){return new yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ll(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function fd(){return new yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function ll(){return`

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
	`}function z0(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,d=l===ho||l===uo,c=l===fs||l===ps;if(d||c){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new cd(s)),h=d?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return d&&f&&f.height>0||c&&f&&i(f)?(t===null&&(t=new cd(s)),h=d?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let l=0;const d=6;for(let c=0;c<d;c++)o[c]!==void 0&&l++;return l===d}function r(o){const l=o.target;l.removeEventListener("dispose",r);const d=e.get(l);d!==void 0&&(e.delete(l),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function B0(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function k0(s,e,t,n){const i={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const v in u.attributes)e.remove(u.attributes[v]);for(const v in u.morphAttributes){const g=u.morphAttributes[v];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}u.removeEventListener("dispose",a),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const v in u)e.update(u[v],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const v in f){const g=f[v];for(let m=0,p=g.length;m<p;m++)e.update(g[m],s.ARRAY_BUFFER)}}function d(h){const u=[],f=h.index,v=h.attributes.position;let g=0;if(f!==null){const x=f.array;g=f.version;for(let b=0,_=x.length;b<_;b+=3){const P=x[b+0],R=x[b+1],E=x[b+2];u.push(P,R,R,E,E,P)}}else if(v!==void 0){const x=v.array;g=v.version;for(let b=0,_=x.length/3-1;b<_;b+=3){const P=b+0,R=b+1,E=b+2;u.push(P,R,R,E,E,P)}}else return;const m=new(Uc(u)?Hc:kc)(u,1);m.version=g;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function c(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&d(h)}else d(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:c}}function H0(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function d(u,f,v){v!==0&&(s.drawElementsInstanced(n,f,r,u*a,v),t.update(f,n,v))}function c(u,f,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];t.update(m,n,1)}function h(u,f,v,g){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)d(u[p]/a,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,g,0,v);let p=0;for(let x=0;x<v;x++)p+=f[x]*g[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=d,this.renderMultiDraw=c,this.renderMultiDrawInstances=h}function V0(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function G0(s,e,t){const n=new WeakMap,i=new Ze;function r(a,o,l){const d=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let y=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let _=0;v===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let P=o.attributes.position.count*_,R=1;P>e.maxTextureSize&&(R=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const E=new Float32Array(P*R*4*h),w=new zc(E,P,R,h);w.type=Tn,w.needsUpdate=!0;const S=_*4;for(let C=0;C<h;C++){const z=p[C],F=x[C],G=b[C],W=P*R*4*C;for(let X=0;X<z.count;X++){const K=X*S;v===!0&&(i.fromBufferAttribute(z,X),E[W+K+0]=i.x,E[W+K+1]=i.y,E[W+K+2]=i.z,E[W+K+3]=0),g===!0&&(i.fromBufferAttribute(F,X),E[W+K+4]=i.x,E[W+K+5]=i.y,E[W+K+6]=i.z,E[W+K+7]=0),m===!0&&(i.fromBufferAttribute(G,X),E[W+K+8]=i.x,E[W+K+9]=i.y,E[W+K+10]=i.z,E[W+K+11]=G.itemSize===4?i.w:1)}}u={count:h,texture:w,size:new Me(P,R)},n.set(o,u),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let v=0;for(let m=0;m<d.length;m++)v+=d[m];const g=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",d)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function W0(s,e,t,n){let i=new WeakMap;function r(l){const d=n.render.frame,c=l.geometry,h=e.get(l,c);if(i.get(h)!==d&&(e.update(h),i.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==d&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,d))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==d&&(u.update(),i.set(u,d))}return h}function a(){i=new WeakMap}function o(l){const d=l.target;d.removeEventListener("dispose",o),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:r,dispose:a}}class Yc extends Ct{constructor(e,t,n,i,r,a,o,l,d,c=ds){if(c!==ds&&c!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ds&&(n=Ni),n===void 0&&c===gs&&(n=vs),super(null,i,r,a,o,l,c,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Yt,this.minFilter=l!==void 0?l:Yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const qc=new Ct,pd=new Yc(1,1),Kc=new zc,jc=new Ru,Zc=new Wc,md=[],vd=[],gd=new Float32Array(16),_d=new Float32Array(9),xd=new Float32Array(4);function As(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=md[i];if(r===void 0&&(r=new Float32Array(i),md[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function wt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function It(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function oa(s,e){let t=vd[e];t===void 0&&(t=new Int32Array(e),vd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function X0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Y0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2fv(this.addr,e),It(t,e)}}function q0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;s.uniform3fv(this.addr,e),It(t,e)}}function K0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4fv(this.addr,e),It(t,e)}}function j0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(wt(t,n))return;xd.set(n),s.uniformMatrix2fv(this.addr,!1,xd),It(t,n)}}function Z0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(wt(t,n))return;_d.set(n),s.uniformMatrix3fv(this.addr,!1,_d),It(t,n)}}function $0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(wt(t,n))return;gd.set(n),s.uniformMatrix4fv(this.addr,!1,gd),It(t,n)}}function Q0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function J0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2iv(this.addr,e),It(t,e)}}function em(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;s.uniform3iv(this.addr,e),It(t,e)}}function tm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4iv(this.addr,e),It(t,e)}}function nm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function im(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;s.uniform2uiv(this.addr,e),It(t,e)}}function sm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;s.uniform3uiv(this.addr,e),It(t,e)}}function rm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;s.uniform4uiv(this.addr,e),It(t,e)}}function am(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(pd.compareFunction=Nc,r=pd):r=qc,t.setTexture2D(e||r,i)}function om(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||jc,i)}function lm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Zc,i)}function dm(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Kc,i)}function cm(s){switch(s){case 5126:return X0;case 35664:return Y0;case 35665:return q0;case 35666:return K0;case 35674:return j0;case 35675:return Z0;case 35676:return $0;case 5124:case 35670:return Q0;case 35667:case 35671:return J0;case 35668:case 35672:return em;case 35669:case 35673:return tm;case 5125:return nm;case 36294:return im;case 36295:return sm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return lm;case 36289:case 36303:case 36311:case 36292:return dm}}function hm(s,e){s.uniform1fv(this.addr,e)}function um(s,e){const t=As(e,this.size,2);s.uniform2fv(this.addr,t)}function fm(s,e){const t=As(e,this.size,3);s.uniform3fv(this.addr,t)}function pm(s,e){const t=As(e,this.size,4);s.uniform4fv(this.addr,t)}function mm(s,e){const t=As(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function vm(s,e){const t=As(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gm(s,e){const t=As(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function _m(s,e){s.uniform1iv(this.addr,e)}function xm(s,e){s.uniform2iv(this.addr,e)}function ym(s,e){s.uniform3iv(this.addr,e)}function bm(s,e){s.uniform4iv(this.addr,e)}function Mm(s,e){s.uniform1uiv(this.addr,e)}function Sm(s,e){s.uniform2uiv(this.addr,e)}function Em(s,e){s.uniform3uiv(this.addr,e)}function Tm(s,e){s.uniform4uiv(this.addr,e)}function Am(s,e,t){const n=this.cache,i=e.length,r=oa(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||qc,r[a])}function wm(s,e,t){const n=this.cache,i=e.length,r=oa(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||jc,r[a])}function Im(s,e,t){const n=this.cache,i=e.length,r=oa(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Zc,r[a])}function Rm(s,e,t){const n=this.cache,i=e.length,r=oa(t,i);wt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Kc,r[a])}function Pm(s){switch(s){case 5126:return hm;case 35664:return um;case 35665:return fm;case 35666:return pm;case 35674:return mm;case 35675:return vm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return xm;case 35668:case 35672:return ym;case 35669:case 35673:return bm;case 5125:return Mm;case 36294:return Sm;case 36295:return Em;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Rm}}class Cm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cm(t.type)}}class Om{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pm(t.type)}}class Lm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const za=/(\w+)(\])?(\[|\.)?/g;function yd(s,e){s.seq.push(e),s.map[e.id]=e}function Dm(s,e,t){const n=s.name,i=n.length;for(za.lastIndex=0;;){const r=za.exec(n),a=za.lastIndex;let o=r[1];const l=r[2]==="]",d=r[3];if(l&&(o=o|0),d===void 0||d==="["&&a+2===i){yd(t,d===void 0?new Cm(o,s,e):new Om(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new Lm(o),yd(t,h)),t=h}}}class Zr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Dm(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function bd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Nm=37297;let Um=0;function Fm(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Md=new Ue;function zm(s){Ge._getMatrix(Md,Ge.workingColorSpace,s);const e=`mat3( ${Md.elements.map(t=>t.toFixed(4))} )`;switch(Ge.getTransfer(s)){case aa:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Sd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Fm(s.getShaderSource(e),a)}else return i}function Bm(s,e){const t=zm(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function km(s,e){let t;switch(e){case kh:t="Linear";break;case Hh:t="Reinhard";break;case Vh:t="Cineon";break;case bc:t="ACESFilmic";break;case Wh:t="AgX";break;case Xh:t="Neutral";break;case Gh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ir=new A;function Hm(){Ge.getLuminanceCoefficients(Ir);const s=Ir.x.toFixed(4),e=Ir.y.toFixed(4),t=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function Gm(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wm(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Ks(s){return s!==""}function Ed(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Td(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Xm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(s){return s.replace(Xm,qm)}const Ym=new Map;function qm(s,e){let t=ze[e];if(t===void 0){const n=Ym.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ho(t)}const Km=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(s){return s.replace(Km,jm)}function jm(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function wd(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Zm(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===_c?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===xc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function $m(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case ps:e="ENVMAP_TYPE_CUBE";break;case ra:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qm(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ps:e="ENVMAP_MODE_REFRACTION";break}return e}function Jm(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yc:e="ENVMAP_BLENDING_MULTIPLY";break;case zh:e="ENVMAP_BLENDING_MIX";break;case Bh:e="ENVMAP_BLENDING_ADD";break}return e}function ev(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tv(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Zm(t),d=$m(t),c=Qm(t),h=Jm(t),u=ev(t),f=Vm(t),v=Gm(r),g=i.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ks).join(`
`),p.length>0&&(p+=`
`)):(m=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),p=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?ze.tonemapping_pars_fragment:"",t.toneMapping!==xi?km("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Bm("linearToOutputTexel",t.outputColorSpace),Hm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),a=Ho(a),a=Ed(a,t),a=Td(a,t),o=Ho(o),o=Ed(o,t),o=Td(o,t),a=Ad(a),o=Ad(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=x+m+a,_=x+p+o,P=bd(i,i.VERTEX_SHADER,b),R=bd(i,i.FRAGMENT_SHADER,_);i.attachShader(g,P),i.attachShader(g,R),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(C){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(g).trim(),F=i.getShaderInfoLog(P).trim(),G=i.getShaderInfoLog(R).trim();let W=!0,X=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,P,R);else{const K=Sd(i,P,"vertex"),H=Sd(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+K+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||G==="")&&(X=!1);X&&(C.diagnostics={runnable:W,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(P),i.deleteShader(R),w=new Zr(i,g),S=Wm(i,g)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,Nm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Um++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=R,this}let nv=0;class iv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new sv(e),t.set(e,n)),n}}class sv{constructor(e){this.id=nv++,this.code=e,this.usedTimes=0}}function rv(s,e,t,n,i,r,a){const o=new rl,l=new iv,d=new Set,c=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return d.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,z,F){const G=z.fog,W=F.geometry,X=S.isMeshStandardMaterial?z.environment:null,K=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),H=K&&K.mapping===ra?K.image.height:null,Q=v[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const de=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pe=de!==void 0?de.length:0;let Oe=0;W.morphAttributes.position!==void 0&&(Oe=1),W.morphAttributes.normal!==void 0&&(Oe=2),W.morphAttributes.color!==void 0&&(Oe=3);let et,Y,te,_e;if(Q){const tt=Pn[Q];et=tt.vertexShader,Y=tt.fragmentShader}else et=S.vertexShader,Y=S.fragmentShader,l.update(S),te=l.getVertexShaderID(S),_e=l.getFragmentShaderID(S);const re=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),Le=F.isInstancedMesh===!0,ke=F.isBatchedMesh===!0,vt=!!S.map,qe=!!S.matcap,yt=!!K,N=!!S.aoMap,an=!!S.lightMap,We=!!S.bumpMap,Xe=!!S.normalMap,Te=!!S.displacementMap,ct=!!S.emissiveMap,Ee=!!S.metalnessMap,I=!!S.roughnessMap,M=S.anisotropy>0,U=S.clearcoat>0,j=S.dispersion>0,$=S.iridescence>0,q=S.sheen>0,ye=S.transmission>0,ae=M&&!!S.anisotropyMap,he=U&&!!S.clearcoatMap,Ke=U&&!!S.clearcoatNormalMap,J=U&&!!S.clearcoatRoughnessMap,ue=$&&!!S.iridescenceMap,Ae=$&&!!S.iridescenceThicknessMap,Re=q&&!!S.sheenColorMap,fe=q&&!!S.sheenRoughnessMap,Ye=!!S.specularMap,Fe=!!S.specularColorMap,lt=!!S.specularIntensityMap,O=ye&&!!S.transmissionMap,se=ye&&!!S.thicknessMap,V=!!S.gradientMap,Z=!!S.alphaMap,ce=S.alphaTest>0,oe=!!S.alphaHash,De=!!S.extensions;let _t=xi;S.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(_t=s.toneMapping);const Ut={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:Y,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:_e,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ke,batchingColor:ke&&F._colorsTexture!==null,instancing:Le,instancingColor:Le&&F.instanceColor!==null,instancingMorph:Le&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Kt,alphaToCoverage:!!S.alphaToCoverage,map:vt,matcap:qe,envMap:yt,envMapMode:yt&&K.mapping,envMapCubeUVHeight:H,aoMap:N,lightMap:an,bumpMap:We,normalMap:Xe,displacementMap:u&&Te,emissiveMap:ct,normalMapObjectSpace:Xe&&S.normalMapType===$h,normalMapTangentSpace:Xe&&S.normalMapType===Dc,metalnessMap:Ee,roughnessMap:I,anisotropy:M,anisotropyMap:ae,clearcoat:U,clearcoatMap:he,clearcoatNormalMap:Ke,clearcoatRoughnessMap:J,dispersion:j,iridescence:$,iridescenceMap:ue,iridescenceThicknessMap:Ae,sheen:q,sheenColorMap:Re,sheenRoughnessMap:fe,specularMap:Ye,specularColorMap:Fe,specularIntensityMap:lt,transmission:ye,transmissionMap:O,thicknessMap:se,gradientMap:V,opaque:S.transparent===!1&&S.blending===ls&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:ce,alphaHash:oe,combine:S.combine,mapUv:vt&&g(S.map.channel),aoMapUv:N&&g(S.aoMap.channel),lightMapUv:an&&g(S.lightMap.channel),bumpMapUv:We&&g(S.bumpMap.channel),normalMapUv:Xe&&g(S.normalMap.channel),displacementMapUv:Te&&g(S.displacementMap.channel),emissiveMapUv:ct&&g(S.emissiveMap.channel),metalnessMapUv:Ee&&g(S.metalnessMap.channel),roughnessMapUv:I&&g(S.roughnessMap.channel),anisotropyMapUv:ae&&g(S.anisotropyMap.channel),clearcoatMapUv:he&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:fe&&g(S.sheenRoughnessMap.channel),specularMapUv:Ye&&g(S.specularMap.channel),specularColorMapUv:Fe&&g(S.specularColorMap.channel),specularIntensityMapUv:lt&&g(S.specularIntensityMap.channel),transmissionMapUv:O&&g(S.transmissionMap.channel),thicknessMapUv:se&&g(S.thicknessMap.channel),alphaMapUv:Z&&g(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Xe||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(vt||Z),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:we,skinning:F.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Oe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,decodeVideoTexture:vt&&S.map.isVideoTexture===!0&&Ge.getTransfer(S.map.colorSpace)===st,decodeVideoTextureEmissive:ct&&S.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(S.emissiveMap.colorSpace)===st,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Mn,flipSided:S.side===Qt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:De&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&S.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ut.vertexUv1s=d.has(1),Ut.vertexUv2s=d.has(2),Ut.vertexUv3s=d.has(3),d.clear(),Ut}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(x(y,S),b(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const y=v[S.type];let C;if(y){const z=Pn[y];C=Hu.clone(z.uniforms)}else C=S.uniforms;return C}function P(S,y){let C;for(let z=0,F=c.length;z<F;z++){const G=c[z];if(G.cacheKey===y){C=G,++C.usedTimes;break}}return C===void 0&&(C=new tv(s,y,S,r),c.push(C)),C}function R(S){if(--S.usedTimes===0){const y=c.indexOf(S);c[y]=c[c.length-1],c.pop(),S.destroy()}}function E(S){l.remove(S)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:R,releaseShaderCache:E,programs:c,dispose:w}}function av(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function ov(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Id(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Rd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(h,u,f,v,g,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function o(h,u,f,v,g,m){const p=a(h,u,f,v,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(h,u,f,v,g,m){const p=a(h,u,f,v,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function d(h,u){t.length>1&&t.sort(h||ov),n.length>1&&n.sort(u||Id),i.length>1&&i.sort(u||Id)}function c(){for(let h=e,u=s.length;h<u;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:c,sort:d}}function lv(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Rd,s.set(n,[a])):i>=r.length?(a=new Rd,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function dv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Se};break;case"SpotLight":t={position:new A,direction:new A,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new A,halfWidth:new A,halfHeight:new A};break}return s[e.id]=t,t}}}function cv(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let hv=0;function uv(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function fv(s){const e=new dv,t=cv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new A);const i=new A,r=new Ie,a=new Ie;function o(d){let c=0,h=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,x=0,b=0,_=0,P=0,R=0,E=0;d.sort(uv);for(let S=0,y=d.length;S<y;S++){const C=d[S],z=C.color,F=C.intensity,G=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=z.r*F,h+=z.g*F,u+=z.b*F;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],F);E++}else if(C.isDirectionalLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const K=C.shadow,H=t.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=X,f++}else if(C.isSpotLight){const X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(z).multiplyScalar(F),X.distance=G,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[g]=X;const K=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,K.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[g]=K.matrix,C.castShadow){const H=t.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=W,_++}g++}else if(C.isRectAreaLight){const X=e.get(C);X.color.copy(z).multiplyScalar(F),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=X,m++}else if(C.isPointLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const K=C.shadow,H=t.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[v]=H,n.pointShadowMap[v]=W,n.pointShadowMatrix[v]=C.shadow.matrix,b++}n.point[v]=X,v++}else if(C.isHemisphereLight){const X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(F),X.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=X,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=h,n.ambient[2]=u;const w=n.hash;(w.directionalLength!==f||w.pointLength!==v||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==x||w.numPointShadows!==b||w.numSpotShadows!==_||w.numSpotMaps!==P||w.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=_+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,w.directionalLength=f,w.pointLength=v,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=x,w.numPointShadows=b,w.numSpotShadows=_,w.numSpotMaps=P,w.numLightProbes=E,n.version=hv++)}function l(d,c){let h=0,u=0,f=0,v=0,g=0;const m=c.matrixWorldInverse;for(let p=0,x=d.length;p<x;p++){const b=d[p];if(b.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),h++}else if(b.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const _=n.rectArea[v];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const _=n.hemi[g];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Pd(s){const e=new fv(s),t=[],n=[];function i(c){d.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}const d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:d,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function pv(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Pd(s),e.set(i,[o])):r>=a.length?(o=new Pd(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class mv extends On{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vv extends On{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
}`;function xv(s,e,t){let n=new al;const i=new Me,r=new Me,a=new Ze,o=new mv({depthPacking:Zh}),l=new vv,d={},c=t.maxTextureSize,h={[Ln]:Qt,[Qt]:Ln,[Mn]:Mn},u=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:gv,fragmentShader:_v}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const v=new bt;v.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ne(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_c;let p=this.type;this.render=function(R,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),z=s.state;z.setBlending(_i),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const F=p!==qn&&this.type===qn,G=p===qn&&this.type!==qn;for(let W=0,X=R.length;W<X;W++){const K=R[W],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const Q=H.getFrameExtents();if(i.multiply(Q),r.copy(H.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/Q.x),i.x=r.x*Q.x,H.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/Q.y),i.y=r.y*Q.y,H.mapSize.y=r.y)),H.map===null||F===!0||G===!0){const pe=this.type!==qn?{minFilter:Yt,magFilter:Yt}:{};H.map!==null&&H.map.dispose(),H.map=new Ui(i.x,i.y,pe),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const de=H.getViewportCount();for(let pe=0;pe<de;pe++){const Oe=H.getViewport(pe);a.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),z.viewport(a),H.updateMatrices(K,pe),n=H.getFrustum(),_(E,w,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===qn&&x(H,w),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,C)};function x(R,E){const w=e.update(g);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ui(i.x,i.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(E,null,w,u,g,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(E,null,w,f,g,null)}function b(R,E,w,S){let y=null;const C=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(C!==void 0)y=C;else if(y=w.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const z=y.uuid,F=E.uuid;let G=d[z];G===void 0&&(G={},d[z]=G);let W=G[F];W===void 0&&(W=y.clone(),G[F]=W,E.addEventListener("dispose",P)),y=W}if(y.visible=E.visible,y.wireframe=E.wireframe,S===qn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:h[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,w.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const z=s.properties.get(y);z.light=w}return y}function _(R,E,w,S,y){if(R.visible===!1)return;if(R.layers.test(E.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===qn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);const F=e.update(R),G=R.material;if(Array.isArray(G)){const W=F.groups;for(let X=0,K=W.length;X<K;X++){const H=W[X],Q=G[H.materialIndex];if(Q&&Q.visible){const de=b(R,Q,S,y);R.onBeforeShadow(s,R,E,w,F,de,H),s.renderBufferDirect(w,null,F,de,R,H),R.onAfterShadow(s,R,E,w,F,de,H)}}}else if(G.visible){const W=b(R,G,S,y);R.onBeforeShadow(s,R,E,w,F,W,null),s.renderBufferDirect(w,null,F,W,R,null),R.onAfterShadow(s,R,E,w,F,W,null)}}const z=R.children;for(let F=0,G=z.length;F<G;F++)_(z[F],E,w,S,y)}function P(R){R.target.removeEventListener("dispose",P);for(const w in d){const S=d[w],y=R.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const yv={[io]:so,[ro]:lo,[ao]:co,[us]:oo,[so]:io,[lo]:ro,[co]:ao,[oo]:us};function bv(s,e){function t(){let O=!1;const se=new Ze;let V=null;const Z=new Ze(0,0,0,0);return{setMask:function(ce){V!==ce&&!O&&(s.colorMask(ce,ce,ce,ce),V=ce)},setLocked:function(ce){O=ce},setClear:function(ce,oe,De,_t,Ut){Ut===!0&&(ce*=_t,oe*=_t,De*=_t),se.set(ce,oe,De,_t),Z.equals(se)===!1&&(s.clearColor(ce,oe,De,_t),Z.copy(se))},reset:function(){O=!1,V=null,Z.set(-1,0,0,0)}}}function n(){let O=!1,se=!1,V=null,Z=null,ce=null;return{setReversed:function(oe){if(se!==oe){const De=e.get("EXT_clip_control");se?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);const _t=ce;ce=null,this.setClear(_t)}se=oe},getReversed:function(){return se},setTest:function(oe){oe?re(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(oe){V!==oe&&!O&&(s.depthMask(oe),V=oe)},setFunc:function(oe){if(se&&(oe=yv[oe]),Z!==oe){switch(oe){case io:s.depthFunc(s.NEVER);break;case so:s.depthFunc(s.ALWAYS);break;case ro:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case ao:s.depthFunc(s.EQUAL);break;case oo:s.depthFunc(s.GEQUAL);break;case lo:s.depthFunc(s.GREATER);break;case co:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=oe}},setLocked:function(oe){O=oe},setClear:function(oe){ce!==oe&&(se&&(oe=1-oe),s.clearDepth(oe),ce=oe)},reset:function(){O=!1,V=null,Z=null,ce=null,se=!1}}}function i(){let O=!1,se=null,V=null,Z=null,ce=null,oe=null,De=null,_t=null,Ut=null;return{setTest:function(tt){O||(tt?re(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(tt){se!==tt&&!O&&(s.stencilMask(tt),se=tt)},setFunc:function(tt,gn,Fn){(V!==tt||Z!==gn||ce!==Fn)&&(s.stencilFunc(tt,gn,Fn),V=tt,Z=gn,ce=Fn)},setOp:function(tt,gn,Fn){(oe!==tt||De!==gn||_t!==Fn)&&(s.stencilOp(tt,gn,Fn),oe=tt,De=gn,_t=Fn)},setLocked:function(tt){O=tt},setClear:function(tt){Ut!==tt&&(s.clearStencil(tt),Ut=tt)},reset:function(){O=!1,se=null,V=null,Z=null,ce=null,oe=null,De=null,_t=null,Ut=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,d=new WeakMap;let c={},h={},u=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,b=null,_=null,P=null,R=null,E=new Se(0,0,0),w=0,S=!1,y=null,C=null,z=null,F=null,G=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=K>=2);let Q=null,de={};const pe=s.getParameter(s.SCISSOR_BOX),Oe=s.getParameter(s.VIEWPORT),et=new Ze().fromArray(pe),Y=new Ze().fromArray(Oe);function te(O,se,V,Z){const ce=new Uint8Array(4),oe=s.createTexture();s.bindTexture(O,oe),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let De=0;De<V;De++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(se,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,ce):s.texImage2D(se+De,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ce);return oe}const _e={};_e[s.TEXTURE_2D]=te(s.TEXTURE_2D,s.TEXTURE_2D,1),_e[s.TEXTURE_CUBE_MAP]=te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[s.TEXTURE_2D_ARRAY]=te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_e[s.TEXTURE_3D]=te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(s.DEPTH_TEST),a.setFunc(us),We(!1),Xe(Pl),re(s.CULL_FACE),N(_i);function re(O){c[O]!==!0&&(s.enable(O),c[O]=!0)}function we(O){c[O]!==!1&&(s.disable(O),c[O]=!1)}function Le(O,se){return h[O]!==se?(s.bindFramebuffer(O,se),h[O]=se,O===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=se),O===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=se),!0):!1}function ke(O,se){let V=f,Z=!1;if(O){V=u.get(se),V===void 0&&(V=[],u.set(se,V));const ce=O.textures;if(V.length!==ce.length||V[0]!==s.COLOR_ATTACHMENT0){for(let oe=0,De=ce.length;oe<De;oe++)V[oe]=s.COLOR_ATTACHMENT0+oe;V.length=ce.length,Z=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,Z=!0);Z&&s.drawBuffers(V)}function vt(O){return v!==O?(s.useProgram(O),v=O,!0):!1}const qe={[Oi]:s.FUNC_ADD,[bh]:s.FUNC_SUBTRACT,[Mh]:s.FUNC_REVERSE_SUBTRACT};qe[Sh]=s.MIN,qe[Eh]=s.MAX;const yt={[Th]:s.ZERO,[Ah]:s.ONE,[wh]:s.SRC_COLOR,[to]:s.SRC_ALPHA,[Lh]:s.SRC_ALPHA_SATURATE,[Ch]:s.DST_COLOR,[Rh]:s.DST_ALPHA,[Ih]:s.ONE_MINUS_SRC_COLOR,[no]:s.ONE_MINUS_SRC_ALPHA,[Oh]:s.ONE_MINUS_DST_COLOR,[Ph]:s.ONE_MINUS_DST_ALPHA,[Dh]:s.CONSTANT_COLOR,[Nh]:s.ONE_MINUS_CONSTANT_COLOR,[Uh]:s.CONSTANT_ALPHA,[Fh]:s.ONE_MINUS_CONSTANT_ALPHA};function N(O,se,V,Z,ce,oe,De,_t,Ut,tt){if(O===_i){g===!0&&(we(s.BLEND),g=!1);return}if(g===!1&&(re(s.BLEND),g=!0),O!==yh){if(O!==m||tt!==S){if((p!==Oi||_!==Oi)&&(s.blendEquation(s.FUNC_ADD),p=Oi,_=Oi),tt)switch(O){case ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cl:s.blendFunc(s.ONE,s.ONE);break;case Ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ll:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,b=null,P=null,R=null,E.set(0,0,0),w=0,m=O,S=tt}return}ce=ce||se,oe=oe||V,De=De||Z,(se!==p||ce!==_)&&(s.blendEquationSeparate(qe[se],qe[ce]),p=se,_=ce),(V!==x||Z!==b||oe!==P||De!==R)&&(s.blendFuncSeparate(yt[V],yt[Z],yt[oe],yt[De]),x=V,b=Z,P=oe,R=De),(_t.equals(E)===!1||Ut!==w)&&(s.blendColor(_t.r,_t.g,_t.b,Ut),E.copy(_t),w=Ut),m=O,S=!1}function an(O,se){O.side===Mn?we(s.CULL_FACE):re(s.CULL_FACE);let V=O.side===Qt;se&&(V=!V),We(V),O.blending===ls&&O.transparent===!1?N(_i):N(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Z=O.stencilWrite;o.setTest(Z),Z&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ct(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function We(O){y!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),y=O)}function Xe(O){O!==_h?(re(s.CULL_FACE),O!==C&&(O===Pl?s.cullFace(s.BACK):O===xh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),C=O}function Te(O){O!==z&&(X&&s.lineWidth(O),z=O)}function ct(O,se,V){O?(re(s.POLYGON_OFFSET_FILL),(F!==se||G!==V)&&(s.polygonOffset(se,V),F=se,G=V)):we(s.POLYGON_OFFSET_FILL)}function Ee(O){O?re(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function I(O){O===void 0&&(O=s.TEXTURE0+W-1),Q!==O&&(s.activeTexture(O),Q=O)}function M(O,se,V){V===void 0&&(Q===null?V=s.TEXTURE0+W-1:V=Q);let Z=de[V];Z===void 0&&(Z={type:void 0,texture:void 0},de[V]=Z),(Z.type!==O||Z.texture!==se)&&(Q!==V&&(s.activeTexture(V),Q=V),s.bindTexture(O,se||_e[O]),Z.type=O,Z.texture=se)}function U(){const O=de[Q];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ke(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(O){et.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),et.copy(O))}function fe(O){Y.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function Ye(O,se){let V=d.get(se);V===void 0&&(V=new WeakMap,d.set(se,V));let Z=V.get(O);Z===void 0&&(Z=s.getUniformBlockIndex(se,O.name),V.set(O,Z))}function Fe(O,se){const Z=d.get(se).get(O);l.get(se)!==Z&&(s.uniformBlockBinding(se,Z,O.__bindingPointIndex),l.set(se,Z))}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},Q=null,de={},h={},u=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,b=null,_=null,P=null,R=null,E=new Se(0,0,0),w=0,S=!1,y=null,C=null,z=null,F=null,G=null,et.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:we,bindFramebuffer:Le,drawBuffers:ke,useProgram:vt,setBlending:N,setMaterial:an,setFlipSided:We,setCullFace:Xe,setLineWidth:Te,setPolygonOffset:ct,setScissorTest:Ee,activeTexture:I,bindTexture:M,unbindTexture:U,compressedTexImage2D:j,compressedTexImage3D:$,texImage2D:ue,texImage3D:Ae,updateUBOMapping:Ye,uniformBlockBinding:Fe,texStorage2D:Ke,texStorage3D:J,texSubImage2D:q,texSubImage3D:ye,compressedTexSubImage2D:ae,compressedTexSubImage3D:he,scissor:Re,viewport:fe,reset:lt}}function Cd(s,e,t,n){const i=Mv(n);switch(t){case wc:return s*e;case Rc:return s*e;case Pc:return s*e*2;case el:return s*e/i.components*i.byteLength;case tl:return s*e/i.components*i.byteLength;case Cc:return s*e*2/i.components*i.byteLength;case nl:return s*e*2/i.components*i.byteLength;case Ic:return s*e*3/i.components*i.byteLength;case un:return s*e*4/i.components*i.byteLength;case il:return s*e*4/i.components*i.byteLength;case Xr:case Yr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case qr:case Kr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case po:case vo:return Math.max(s,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(s,8)*Math.max(e,8)/2;case go:case _o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case To:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case wo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Po:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case jr:case Do:case No:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Oc:case Uo:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Fo:case zo:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mv(s){switch(s){case Jn:case Ec:return{byteLength:1,components:1};case tr:case Tc:case rr:return{byteLength:2,components:1};case Qo:case Jo:return{byteLength:2,components:4};case Ni:case $o:case Tn:return{byteLength:4,components:1};case Ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Sv(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Me,c=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,M){return f?new OffscreenCanvas(I,M):sr("canvas")}function g(I,M,U){let j=1;const $=Ee(I);if(($.width>U||$.height>U)&&(j=U/Math.max($.width,$.height)),j<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const q=Math.floor(j*$.width),ye=Math.floor(j*$.height);h===void 0&&(h=v(q,ye));const ae=M?v(q,ye):h;return ae.width=q,ae.height=ye,ae.getContext("2d").drawImage(I,0,0,q,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+q+"x"+ye+")."),ae}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(I,M,U,j,$=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q=M;if(M===s.RED&&(U===s.FLOAT&&(q=s.R32F),U===s.HALF_FLOAT&&(q=s.R16F),U===s.UNSIGNED_BYTE&&(q=s.R8)),M===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(q=s.R8UI),U===s.UNSIGNED_SHORT&&(q=s.R16UI),U===s.UNSIGNED_INT&&(q=s.R32UI),U===s.BYTE&&(q=s.R8I),U===s.SHORT&&(q=s.R16I),U===s.INT&&(q=s.R32I)),M===s.RG&&(U===s.FLOAT&&(q=s.RG32F),U===s.HALF_FLOAT&&(q=s.RG16F),U===s.UNSIGNED_BYTE&&(q=s.RG8)),M===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(q=s.RG8UI),U===s.UNSIGNED_SHORT&&(q=s.RG16UI),U===s.UNSIGNED_INT&&(q=s.RG32UI),U===s.BYTE&&(q=s.RG8I),U===s.SHORT&&(q=s.RG16I),U===s.INT&&(q=s.RG32I)),M===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(q=s.RGB8UI),U===s.UNSIGNED_SHORT&&(q=s.RGB16UI),U===s.UNSIGNED_INT&&(q=s.RGB32UI),U===s.BYTE&&(q=s.RGB8I),U===s.SHORT&&(q=s.RGB16I),U===s.INT&&(q=s.RGB32I)),M===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),U===s.UNSIGNED_INT&&(q=s.RGBA32UI),U===s.BYTE&&(q=s.RGBA8I),U===s.SHORT&&(q=s.RGBA16I),U===s.INT&&(q=s.RGBA32I)),M===s.RGB&&U===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),M===s.RGBA){const ye=$?aa:Ge.getTransfer(j);U===s.FLOAT&&(q=s.RGBA32F),U===s.HALF_FLOAT&&(q=s.RGBA16F),U===s.UNSIGNED_BYTE&&(q=ye===st?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(I,M){let U;return I?M===null||M===Ni||M===vs?U=s.DEPTH24_STENCIL8:M===Tn?U=s.DEPTH32F_STENCIL8:M===tr&&(U=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ni||M===vs?U=s.DEPTH_COMPONENT24:M===Tn?U=s.DEPTH_COMPONENT32F:M===tr&&(U=s.DEPTH_COMPONENT16),U}function P(I,M){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yt&&I.minFilter!==sn?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function R(I){const M=I.target;M.removeEventListener("dispose",R),w(M),M.isVideoTexture&&c.delete(M)}function E(I){const M=I.target;M.removeEventListener("dispose",E),y(M)}function w(I){const M=n.get(I);if(M.__webglInit===void 0)return;const U=I.source,j=u.get(U);if(j){const $=j[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(I),Object.keys(j).length===0&&u.delete(U)}n.remove(I)}function S(I){const M=n.get(I);s.deleteTexture(M.__webglTexture);const U=I.source,j=u.get(U);delete j[M.__cacheKey],a.memory.textures--}function y(I){const M=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let $=0;$<M.__webglFramebuffer[j].length;$++)s.deleteFramebuffer(M.__webglFramebuffer[j][$]);else s.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)s.deleteFramebuffer(M.__webglFramebuffer[j]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const U=I.textures;for(let j=0,$=U.length;j<$;j++){const q=n.get(U[j]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(U[j])}n.remove(I)}let C=0;function z(){C=0}function F(){const I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function G(I){const M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function W(I,M){const U=n.get(I);if(I.isVideoTexture&&Te(I),I.isRenderTargetTexture===!1&&I.version>0&&U.__version!==I.version){const j=I.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(U,I,M);return}}t.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+M)}function X(I,M){const U=n.get(I);if(I.version>0&&U.__version!==I.version){Y(U,I,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+M)}function K(I,M){const U=n.get(I);if(I.version>0&&U.__version!==I.version){Y(U,I,M);return}t.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+M)}function H(I,M){const U=n.get(I);if(I.version>0&&U.__version!==I.version){te(U,I,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+M)}const Q={[ms]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[ea]:s.MIRRORED_REPEAT},de={[Yt]:s.NEAREST,[Sc]:s.NEAREST_MIPMAP_NEAREST,[Ys]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[Wr]:s.LINEAR_MIPMAP_NEAREST,[Zn]:s.LINEAR_MIPMAP_LINEAR},pe={[Qh]:s.NEVER,[su]:s.ALWAYS,[Jh]:s.LESS,[Nc]:s.LEQUAL,[eu]:s.EQUAL,[iu]:s.GEQUAL,[tu]:s.GREATER,[nu]:s.NOTEQUAL};function Oe(I,M){if(M.type===Tn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===sn||M.magFilter===Wr||M.magFilter===Ys||M.magFilter===Zn||M.minFilter===sn||M.minFilter===Wr||M.minFilter===Ys||M.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Q[M.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Q[M.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Q[M.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,de[M.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,de[M.minFilter]),M.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,pe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Yt||M.minFilter!==Ys&&M.minFilter!==Zn||M.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function et(I,M){let U=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",R));const j=M.source;let $=u.get(j);$===void 0&&($={},u.set(j,$));const q=G(M);if(q!==I.__cacheKey){$[q]===void 0&&($[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,U=!0),$[q].usedTimes++;const ye=$[I.__cacheKey];ye!==void 0&&($[I.__cacheKey].usedTimes--,ye.usedTimes===0&&S(M)),I.__cacheKey=q,I.__webglTexture=$[q].texture}return U}function Y(I,M,U){let j=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=s.TEXTURE_3D);const $=et(I,M),q=M.source;t.bindTexture(j,I.__webglTexture,s.TEXTURE0+U);const ye=n.get(q);if(q.version!==ye.__version||$===!0){t.activeTexture(s.TEXTURE0+U);const ae=Ge.getPrimaries(Ge.workingColorSpace),he=M.colorSpace===pi?null:Ge.getPrimaries(M.colorSpace),Ke=M.colorSpace===pi||ae===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let J=g(M.image,!1,i.maxTextureSize);J=ct(M,J);const ue=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type);let Re=b(M.internalFormat,ue,Ae,M.colorSpace,M.isVideoTexture);Oe(j,M);let fe;const Ye=M.mipmaps,Fe=M.isVideoTexture!==!0,lt=ye.__version===void 0||$===!0,O=q.dataReady,se=P(M,J);if(M.isDepthTexture)Re=_(M.format===gs,M.type),lt&&(Fe?t.texStorage2D(s.TEXTURE_2D,1,Re,J.width,J.height):t.texImage2D(s.TEXTURE_2D,0,Re,J.width,J.height,0,ue,Ae,null));else if(M.isDataTexture)if(Ye.length>0){Fe&&lt&&t.texStorage2D(s.TEXTURE_2D,se,Re,Ye[0].width,Ye[0].height);for(let V=0,Z=Ye.length;V<Z;V++)fe=Ye[V],Fe?O&&t.texSubImage2D(s.TEXTURE_2D,V,0,0,fe.width,fe.height,ue,Ae,fe.data):t.texImage2D(s.TEXTURE_2D,V,Re,fe.width,fe.height,0,ue,Ae,fe.data);M.generateMipmaps=!1}else Fe?(lt&&t.texStorage2D(s.TEXTURE_2D,se,Re,J.width,J.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,J.width,J.height,ue,Ae,J.data)):t.texImage2D(s.TEXTURE_2D,0,Re,J.width,J.height,0,ue,Ae,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Fe&&lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,se,Re,Ye[0].width,Ye[0].height,J.depth);for(let V=0,Z=Ye.length;V<Z;V++)if(fe=Ye[V],M.format!==un)if(ue!==null)if(Fe){if(O)if(M.layerUpdates.size>0){const ce=Cd(fe.width,fe.height,M.format,M.type);for(const oe of M.layerUpdates){const De=fe.data.subarray(oe*ce/fe.data.BYTES_PER_ELEMENT,(oe+1)*ce/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,oe,fe.width,fe.height,1,ue,De)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,fe.width,fe.height,J.depth,ue,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,Re,fe.width,fe.height,J.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,fe.width,fe.height,J.depth,ue,Ae,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,V,Re,fe.width,fe.height,J.depth,0,ue,Ae,fe.data)}else{Fe&&lt&&t.texStorage2D(s.TEXTURE_2D,se,Re,Ye[0].width,Ye[0].height);for(let V=0,Z=Ye.length;V<Z;V++)fe=Ye[V],M.format!==un?ue!==null?Fe?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,fe.width,fe.height,ue,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,V,Re,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?O&&t.texSubImage2D(s.TEXTURE_2D,V,0,0,fe.width,fe.height,ue,Ae,fe.data):t.texImage2D(s.TEXTURE_2D,V,Re,fe.width,fe.height,0,ue,Ae,fe.data)}else if(M.isDataArrayTexture)if(Fe){if(lt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,se,Re,J.width,J.height,J.depth),O)if(M.layerUpdates.size>0){const V=Cd(J.width,J.height,M.format,M.type);for(const Z of M.layerUpdates){const ce=J.data.subarray(Z*V/J.data.BYTES_PER_ELEMENT,(Z+1)*V/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,J.width,J.height,1,ue,Ae,ce)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,Ae,J.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Re,J.width,J.height,J.depth,0,ue,Ae,J.data);else if(M.isData3DTexture)Fe?(lt&&t.texStorage3D(s.TEXTURE_3D,se,Re,J.width,J.height,J.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,Ae,J.data)):t.texImage3D(s.TEXTURE_3D,0,Re,J.width,J.height,J.depth,0,ue,Ae,J.data);else if(M.isFramebufferTexture){if(lt)if(Fe)t.texStorage2D(s.TEXTURE_2D,se,Re,J.width,J.height);else{let V=J.width,Z=J.height;for(let ce=0;ce<se;ce++)t.texImage2D(s.TEXTURE_2D,ce,Re,V,Z,0,ue,Ae,null),V>>=1,Z>>=1}}else if(Ye.length>0){if(Fe&&lt){const V=Ee(Ye[0]);t.texStorage2D(s.TEXTURE_2D,se,Re,V.width,V.height)}for(let V=0,Z=Ye.length;V<Z;V++)fe=Ye[V],Fe?O&&t.texSubImage2D(s.TEXTURE_2D,V,0,0,ue,Ae,fe):t.texImage2D(s.TEXTURE_2D,V,Re,ue,Ae,fe);M.generateMipmaps=!1}else if(Fe){if(lt){const V=Ee(J);t.texStorage2D(s.TEXTURE_2D,se,Re,V.width,V.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ue,Ae,J)}else t.texImage2D(s.TEXTURE_2D,0,Re,ue,Ae,J);m(M)&&p(j),ye.__version=q.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function te(I,M,U){if(M.image.length!==6)return;const j=et(I,M),$=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+U);const q=n.get($);if($.version!==q.__version||j===!0){t.activeTexture(s.TEXTURE0+U);const ye=Ge.getPrimaries(Ge.workingColorSpace),ae=M.colorSpace===pi?null:Ge.getPrimaries(M.colorSpace),he=M.colorSpace===pi||ye===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Ke=M.isCompressedTexture||M.image[0].isCompressedTexture,J=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let Z=0;Z<6;Z++)!Ke&&!J?ue[Z]=g(M.image[Z],!0,i.maxCubemapSize):ue[Z]=J?M.image[Z].image:M.image[Z],ue[Z]=ct(M,ue[Z]);const Ae=ue[0],Re=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),Ye=b(M.internalFormat,Re,fe,M.colorSpace),Fe=M.isVideoTexture!==!0,lt=q.__version===void 0||j===!0,O=$.dataReady;let se=P(M,Ae);Oe(s.TEXTURE_CUBE_MAP,M);let V;if(Ke){Fe&&lt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,se,Ye,Ae.width,Ae.height);for(let Z=0;Z<6;Z++){V=ue[Z].mipmaps;for(let ce=0;ce<V.length;ce++){const oe=V[ce];M.format!==un?Re!==null?Fe?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,0,0,oe.width,oe.height,Re,oe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,Ye,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,0,0,oe.width,oe.height,Re,fe,oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,Ye,oe.width,oe.height,0,Re,fe,oe.data)}}}else{if(V=M.mipmaps,Fe&&lt){V.length>0&&se++;const Z=Ee(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,se,Ye,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(J){Fe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ue[Z].width,ue[Z].height,Re,fe,ue[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ye,ue[Z].width,ue[Z].height,0,Re,fe,ue[Z].data);for(let ce=0;ce<V.length;ce++){const De=V[ce].image[Z].image;Fe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,0,0,De.width,De.height,Re,fe,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,Ye,De.width,De.height,0,Re,fe,De.data)}}else{Fe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Re,fe,ue[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ye,Re,fe,ue[Z]);for(let ce=0;ce<V.length;ce++){const oe=V[ce];Fe?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,0,0,Re,fe,oe.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,Ye,Re,fe,oe.image[Z])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),q.__version=$.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function _e(I,M,U,j,$,q){const ye=r.convert(U.format,U.colorSpace),ae=r.convert(U.type),he=b(U.internalFormat,ye,ae,U.colorSpace),Ke=n.get(M),J=n.get(U);if(J.__renderTarget=M,!Ke.__hasExternalTextures){const ue=Math.max(1,M.width>>q),Ae=Math.max(1,M.height>>q);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,q,he,ue,Ae,M.depth,0,ye,ae,null):t.texImage2D($,q,he,ue,Ae,0,ye,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Xe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,$,J.__webglTexture,0,We(M)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,$,J.__webglTexture,q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(I,M,U){if(s.bindRenderbuffer(s.RENDERBUFFER,I),M.depthBuffer){const j=M.depthTexture,$=j&&j.isDepthTexture?j.type:null,q=_(M.stencilBuffer,$),ye=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=We(M);Xe(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,q,M.width,M.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,q,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,I)}else{const j=M.textures;for(let $=0;$<j.length;$++){const q=j[$],ye=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),he=b(q.internalFormat,ye,ae,q.colorSpace),Ke=We(M);U&&Xe(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,he,M.width,M.height):Xe(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke,he,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,he,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(I,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);const $=j.__webglTexture,q=We(M);if(M.depthTexture.format===ds)Xe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(M.depthTexture.format===gs)Xe(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Le(I){const M=n.get(I),U=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){const j=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",$)};j.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=j}if(I.depthTexture&&!M.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");we(M.__webglFramebuffer,I)}else if(U){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=s.createRenderbuffer(),re(M.__webglDepthbuffer[j],I,!1);else{const $=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,q)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),re(M.__webglDepthbuffer,I,!1);else{const j=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,$)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(I,M,U){const j=n.get(I);M!==void 0&&_e(j.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&Le(I)}function vt(I){const M=I.texture,U=n.get(I),j=n.get(M);I.addEventListener("dispose",E);const $=I.textures,q=I.isWebGLCubeRenderTarget===!0,ye=$.length>1;if(ye||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=M.version,a.memory.textures++),q){U.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer[ae]=[];for(let he=0;he<M.mipmaps.length;he++)U.__webglFramebuffer[ae][he]=s.createFramebuffer()}else U.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){U.__webglFramebuffer=[];for(let ae=0;ae<M.mipmaps.length;ae++)U.__webglFramebuffer[ae]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(ye)for(let ae=0,he=$.length;ae<he;ae++){const Ke=n.get($[ae]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&Xe(I)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ae=0;ae<$.length;ae++){const he=$[ae];U.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[ae]);const Ke=r.convert(he.format,he.colorSpace),J=r.convert(he.type),ue=b(he.internalFormat,Ke,J,he.colorSpace,I.isXRRenderTarget===!0),Ae=We(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,ue,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,U.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),re(U.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Oe(s.TEXTURE_CUBE_MAP,M);for(let ae=0;ae<6;ae++)if(M.mipmaps&&M.mipmaps.length>0)for(let he=0;he<M.mipmaps.length;he++)_e(U.__webglFramebuffer[ae][he],I,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,he);else _e(U.__webglFramebuffer[ae],I,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(M)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ae=0,he=$.length;ae<he;ae++){const Ke=$[ae],J=n.get(Ke);t.bindTexture(s.TEXTURE_2D,J.__webglTexture),Oe(s.TEXTURE_2D,Ke),_e(U.__webglFramebuffer,I,Ke,s.COLOR_ATTACHMENT0+ae,s.TEXTURE_2D,0),m(Ke)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,j.__webglTexture),Oe(ae,M),M.mipmaps&&M.mipmaps.length>0)for(let he=0;he<M.mipmaps.length;he++)_e(U.__webglFramebuffer[he],I,M,s.COLOR_ATTACHMENT0,ae,he);else _e(U.__webglFramebuffer,I,M,s.COLOR_ATTACHMENT0,ae,0);m(M)&&p(ae),t.unbindTexture()}I.depthBuffer&&Le(I)}function qe(I){const M=I.textures;for(let U=0,j=M.length;U<j;U++){const $=M[U];if(m($)){const q=x(I),ye=n.get($).__webglTexture;t.bindTexture(q,ye),p(q),t.unbindTexture()}}}const yt=[],N=[];function an(I){if(I.samples>0){if(Xe(I)===!1){const M=I.textures,U=I.width,j=I.height;let $=s.COLOR_BUFFER_BIT;const q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(I),ae=M.length>1;if(ae)for(let he=0;he<M.length;he++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let he=0;he<M.length;he++){if(I.resolveDepthBuffer&&(I.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[he]);const Ke=n.get(M[he]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ke,0)}s.blitFramebuffer(0,0,U,j,0,0,U,j,$,s.NEAREST),l===!0&&(yt.length=0,N.length=0,yt.push(s.COLOR_ATTACHMENT0+he),I.depthBuffer&&I.resolveDepthBuffer===!1&&(yt.push(q),N.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let he=0;he<M.length;he++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,ye.__webglColorRenderbuffer[he]);const Ke=n.get(M[he]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.TEXTURE_2D,Ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const M=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function We(I){return Math.min(i.maxSamples,I.samples)}function Xe(I){const M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Te(I){const M=a.render.frame;c.get(I)!==M&&(c.set(I,M),I.update())}function ct(I,M){const U=I.colorSpace,j=I.format,$=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||U!==Kt&&U!==pi&&(Ge.getTransfer(U)===st?(j!==un||$!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),M}function Ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(d.width=I.displayWidth,d.height=I.displayHeight):(d.width=I.width,d.height=I.height),d}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=ke,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Xe}function Ev(s,e){function t(n,i=pi){let r;const a=Ge.getTransfer(i);if(n===Jn)return s.UNSIGNED_BYTE;if(n===Qo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return s.BYTE;if(n===Tc)return s.SHORT;if(n===tr)return s.UNSIGNED_SHORT;if(n===$o)return s.INT;if(n===Ni)return s.UNSIGNED_INT;if(n===Tn)return s.FLOAT;if(n===rr)return s.HALF_FLOAT;if(n===wc)return s.ALPHA;if(n===Ic)return s.RGB;if(n===un)return s.RGBA;if(n===Rc)return s.LUMINANCE;if(n===Pc)return s.LUMINANCE_ALPHA;if(n===ds)return s.DEPTH_COMPONENT;if(n===gs)return s.DEPTH_STENCIL;if(n===el)return s.RED;if(n===tl)return s.RED_INTEGER;if(n===Cc)return s.RG;if(n===nl)return s.RG_INTEGER;if(n===il)return s.RGBA_INTEGER;if(n===Xr||n===Yr||n===qr||n===Kr)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===vo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===_o||n===xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===_o)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yo||n===bo||n===Mo||n===So||n===Eo||n===To||n===Ao||n===wo||n===Io||n===Ro||n===Po||n===Co||n===Oo||n===Lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Eo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===To)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jr||n===Do||n===No)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jr)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===Uo||n===Fo||n===zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class Tv extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class fn extends ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Av={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(d,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],u=c.position.distanceTo(h.position),f=.02,v=.005;d.inputState.pinching&&u>f+v?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&u<=f-v&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Av)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`;class Rv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ct,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new yi({vertexShader:wv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pv extends Fi{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,d=null,c=null,h=null,u=null,f=null,v=null;const g=new Rv,m=t.getContextAttributes();let p=null,x=null;const b=[],_=[],P=new Me;let R=null;const E=new Xt;E.viewport=new Ze;const w=new Xt;w.viewport=new Ze;const S=[E,w],y=new Tv;let C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=b[Y];return te===void 0&&(te=new Ba,b[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=b[Y];return te===void 0&&(te=new Ba,b[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=b[Y];return te===void 0&&(te=new Ba,b[Y]=te),te.getHandSpace()};function F(Y){const te=_.indexOf(Y.inputSource);if(te===-1)return;const _e=b[te];_e!==void 0&&(_e.update(Y.inputSource,Y.frame,d||a),_e.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",W);for(let Y=0;Y<b.length;Y++){const te=_[Y];te!==null&&(_[Y]=null,b[Y].disconnect(te))}C=null,z=null,g.reset(),e.setRenderTarget(p),f=null,u=null,h=null,i=null,x=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(Y){d=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",G),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(P),i.renderState.layers===void 0){const te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ui(f.framebufferWidth,f.framebufferHeight,{format:un,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,_e=null,re=null;m.depth&&(re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?gs:ds,_e=m.stencil?vs:Ni);const we={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};h=new XRWebGLBinding(i,t),u=h.createProjectionLayer(we),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Ui(u.textureWidth,u.textureHeight,{format:un,type:Jn,depthTexture:new Yc(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),d=null,a=await i.requestReferenceSpace(o),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Y){for(let te=0;te<Y.removed.length;te++){const _e=Y.removed[te],re=_.indexOf(_e);re>=0&&(_[re]=null,b[re].disconnect(_e))}for(let te=0;te<Y.added.length;te++){const _e=Y.added[te];let re=_.indexOf(_e);if(re===-1){for(let Le=0;Le<b.length;Le++)if(Le>=_.length){_.push(_e),re=Le;break}else if(_[Le]===null){_[Le]=_e,re=Le;break}if(re===-1)break}const we=b[re];we&&we.connect(_e)}}const X=new A,K=new A;function H(Y,te,_e){X.setFromMatrixPosition(te.matrixWorld),K.setFromMatrixPosition(_e.matrixWorld);const re=X.distanceTo(K),we=te.projectionMatrix.elements,Le=_e.projectionMatrix.elements,ke=we[14]/(we[10]-1),vt=we[14]/(we[10]+1),qe=(we[9]+1)/we[5],yt=(we[9]-1)/we[5],N=(we[8]-1)/we[0],an=(Le[8]+1)/Le[0],We=ke*N,Xe=ke*an,Te=re/(-N+an),ct=Te*-N;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ct),Y.translateZ(Te),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),we[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Ee=ke+Te,I=vt+Te,M=We-ct,U=Xe+(re-ct),j=qe*vt/I*Ee,$=yt*vt/I*Ee;Y.projectionMatrix.makePerspective(M,U,j,$,Ee,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let te=Y.near,_e=Y.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),y.near=w.near=E.near=te,y.far=w.far=E.far=_e,(C!==y.near||z!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,z=y.far),E.layers.mask=Y.layers.mask|2,w.layers.mask=Y.layers.mask|4,y.layers.mask=E.layers.mask|w.layers.mask;const re=Y.parent,we=y.cameras;Q(y,re);for(let Le=0;Le<we.length;Le++)Q(we[Le],re);we.length===2?H(y,E,w):y.projectionMatrix.copy(E.projectionMatrix),de(Y,y,re)};function de(Y,te,_e){_e===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(_e.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=_s*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let pe=null;function Oe(Y,te){if(c=te.getViewerPose(d||a),v=te,c!==null){const _e=c.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let re=!1;_e.length!==y.cameras.length&&(y.cameras.length=0,re=!0);for(let Le=0;Le<_e.length;Le++){const ke=_e[Le];let vt=null;if(f!==null)vt=f.getViewport(ke);else{const yt=h.getViewSubImage(u,ke);vt=yt.viewport,Le===0&&(e.setRenderTargetTextures(x,yt.colorTexture,u.ignoreDepthValues?void 0:yt.depthStencilTexture),e.setRenderTarget(x))}let qe=S[Le];qe===void 0&&(qe=new Xt,qe.layers.enable(Le),qe.viewport=new Ze,S[Le]=qe),qe.matrix.fromArray(ke.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(ke.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(vt.x,vt.y,vt.width,vt.height),Le===0&&(y.matrix.copy(qe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),re===!0&&y.cameras.push(qe)}const we=i.enabledFeatures;if(we&&we.includes("depth-sensing")){const Le=h.getDepthInformation(_e[0]);Le&&Le.isValid&&Le.texture&&g.init(e,Le,i.renderState)}}for(let _e=0;_e<b.length;_e++){const re=_[_e],we=b[_e];re!==null&&we!==void 0&&we.update(re,te,d||a)}pe&&pe(Y,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),v=null}const et=new Xc;et.setAnimationLoop(Oe),this.setAnimationLoop=function(Y){pe=Y},this.dispose=function(){}}}const wi=new Nt,Cv=new Ie;function Ov(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Vc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,b):p.isSpriteMaterial?d(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),b=x.envMap,_=x.envMapRotation;b&&(m.envMap.value=b,wi.copy(_),wi.x*=-1,wi.y*=-1,wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(wi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Lv(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){const _=b.program;n.uniformBlockBinding(x,_)}function d(x,b){let _=i[x.id];_===void 0&&(v(x),_=c(x),i[x.id]=_,x.addEventListener("dispose",m));const P=b.program;n.updateUBOMapping(x,P);const R=e.render.frame;r[x.id]!==R&&(u(x),r[x.id]=R)}function c(x){const b=h();x.__bindingPointIndex=b;const _=s.createBuffer(),P=x.__size,R=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,P,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,_),_}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const b=i[x.id],_=x.uniforms,P=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let R=0,E=_.length;R<E;R++){const w=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,y=w.length;S<y;S++){const C=w[S];if(f(C,R,S,P)===!0){const z=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let G=0;for(let W=0;W<F.length;W++){const X=F[W],K=g(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,z+G,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,b,_,P){const R=x.value,E=b+"_"+_;if(P[E]===void 0)return typeof R=="number"||typeof R=="boolean"?P[E]=R:P[E]=R.clone(),!0;{const w=P[E];if(typeof R=="number"||typeof R=="boolean"){if(w!==R)return P[E]=R,!0}else if(w.equals(R)===!1)return w.copy(R),!0}return!1}function v(x){const b=x.uniforms;let _=0;const P=16;for(let E=0,w=b.length;E<w;E++){const S=Array.isArray(b[E])?b[E]:[b[E]];for(let y=0,C=S.length;y<C;y++){const z=S[y],F=Array.isArray(z.value)?z.value:[z.value];for(let G=0,W=F.length;G<W;G++){const X=F[G],K=g(X),H=_%P,Q=H%K.boundary,de=H+Q;_+=Q,de!==0&&P-de<K.storage&&(_+=P-de),z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=K.storage}}}const R=_%P;return R>0&&(_+=P-R),x.__size=_,x.__cache={},this}function g(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){const b=x.target;b.removeEventListener("dispose",m);const _=a.indexOf(b.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:l,update:d,dispose:p}}class Dv{constructor(e={}){const{canvas:t=bu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=xi,this.toneMappingExposure=1;const _=this;let P=!1,R=0,E=0,w=null,S=-1,y=null;const C=new Ze,z=new Ze;let F=null;const G=new Se(0);let W=0,X=t.width,K=t.height,H=1,Q=null,de=null;const pe=new Ze(0,0,X,K),Oe=new Ze(0,0,X,K);let et=!1;const Y=new al;let te=!1,_e=!1;const re=new Ie,we=new Ie,Le=new A,ke=new Ze,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function yt(){return w===null?H:1}let N=n;function an(T,L){return t.getContext(T,L)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zo}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",oe,!1),N===null){const L="webgl2";if(N=an(L,T),N===null)throw an(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let We,Xe,Te,ct,Ee,I,M,U,j,$,q,ye,ae,he,Ke,J,ue,Ae,Re,fe,Ye,Fe,lt,O;function se(){We=new B0(N),We.init(),Fe=new Ev(N,We),Xe=new L0(N,We,e,Fe),Te=new bv(N,We),Xe.reverseDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),ct=new V0(N),Ee=new av,I=new Sv(N,We,Te,Ee,Xe,Fe,ct),M=new N0(_),U=new z0(_),j=new Ku(N),lt=new C0(N,j),$=new k0(N,j,ct,lt),q=new W0(N,$,j,ct),Re=new G0(N,Xe,I),J=new D0(Ee),ye=new rv(_,M,U,We,Xe,lt,J),ae=new Ov(_,Ee),he=new lv,Ke=new pv(We),Ae=new P0(_,M,U,Te,q,f,l),ue=new xv(_,q,Xe),O=new Lv(N,ct,Xe,Te),fe=new O0(N,We,ct),Ye=new H0(N,We,ct),ct.programs=ye.programs,_.capabilities=Xe,_.extensions=We,_.properties=Ee,_.renderLists=he,_.shadowMap=ue,_.state=Te,_.info=ct}se();const V=new Pv(_,N);this.xr=V,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=We.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=We.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(X,K,!1))},this.getSize=function(T){return T.set(X,K)},this.setSize=function(T,L,B=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,K=L,t.width=Math.floor(T*H),t.height=Math.floor(L*H),B===!0&&(t.style.width=T+"px",t.style.height=L+"px"),this.setViewport(0,0,T,L)},this.getDrawingBufferSize=function(T){return T.set(X*H,K*H).floor()},this.setDrawingBufferSize=function(T,L,B){X=T,K=L,H=B,t.width=Math.floor(T*B),t.height=Math.floor(L*B),this.setViewport(0,0,T,L)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(pe)},this.setViewport=function(T,L,B,k){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,L,B,k),Te.viewport(C.copy(pe).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Oe)},this.setScissor=function(T,L,B,k){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,L,B,k),Te.scissor(z.copy(Oe).multiplyScalar(H).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(T){Te.setScissorTest(et=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){de=T},this.getClearColor=function(T){return T.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(T=!0,L=!0,B=!0){let k=0;if(T){let D=!1;if(w!==null){const ee=w.texture.format;D=ee===il||ee===nl||ee===tl}if(D){const ee=w.texture.type,le=ee===Jn||ee===Ni||ee===tr||ee===vs||ee===Qo||ee===Jo,me=Ae.getClearColor(),ve=Ae.getClearAlpha(),Pe=me.r,Ne=me.g,ge=me.b;le?(v[0]=Pe,v[1]=Ne,v[2]=ge,v[3]=ve,N.clearBufferuiv(N.COLOR,0,v)):(g[0]=Pe,g[1]=Ne,g[2]=ge,g[3]=ve,N.clearBufferiv(N.COLOR,0,g))}else k|=N.COLOR_BUFFER_BIT}L&&(k|=N.DEPTH_BUFFER_BIT),B&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),he.dispose(),Ke.dispose(),Ee.dispose(),M.dispose(),U.dispose(),q.dispose(),lt.dispose(),O.dispose(),ye.dispose(),V.dispose(),V.removeEventListener("sessionstart",Ml),V.removeEventListener("sessionend",Sl),bi.stop()};function Z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const T=ct.autoReset,L=ue.enabled,B=ue.autoUpdate,k=ue.needsUpdate,D=ue.type;se(),ct.autoReset=T,ue.enabled=L,ue.autoUpdate=B,ue.needsUpdate=k,ue.type=D}function oe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function De(T){const L=T.target;L.removeEventListener("dispose",De),_t(L)}function _t(T){Ut(T),Ee.remove(T)}function Ut(T){const L=Ee.get(T).programs;L!==void 0&&(L.forEach(function(B){ye.releaseProgram(B)}),T.isShaderMaterial&&ye.releaseShaderCache(T))}this.renderBufferDirect=function(T,L,B,k,D,ee){L===null&&(L=vt);const le=D.isMesh&&D.matrixWorld.determinant()<0,me=mh(T,L,B,k,D);Te.setMaterial(k,le);let ve=B.index,Pe=1;if(k.wireframe===!0){if(ve=$.getWireframeAttribute(B),ve===void 0)return;Pe=2}const Ne=B.drawRange,ge=B.attributes.position;let je=Ne.start*Pe,dt=(Ne.start+Ne.count)*Pe;ee!==null&&(je=Math.max(je,ee.start*Pe),dt=Math.min(dt,(ee.start+ee.count)*Pe)),ve!==null?(je=Math.max(je,0),dt=Math.min(dt,ve.count)):ge!=null&&(je=Math.max(je,0),dt=Math.min(dt,ge.count));const ht=dt-je;if(ht<0||ht===1/0)return;lt.setup(D,k,me,B,ve);let jt,$e=fe;if(ve!==null&&(jt=j.get(ve),$e=Ye,$e.setIndex(jt)),D.isMesh)k.wireframe===!0?(Te.setLineWidth(k.wireframeLinewidth*yt()),$e.setMode(N.LINES)):$e.setMode(N.TRIANGLES);else if(D.isLine){let be=k.linewidth;be===void 0&&(be=1),Te.setLineWidth(be*yt()),D.isLineSegments?$e.setMode(N.LINES):D.isLineLoop?$e.setMode(N.LINE_LOOP):$e.setMode(N.LINE_STRIP)}else D.isPoints?$e.setMode(N.POINTS):D.isSprite&&$e.setMode(N.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)$e.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))$e.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const be=D._multiDrawStarts,zn=D._multiDrawCounts,Qe=D._multiDrawCount,_n=ve?j.get(ve).bytesPerElement:1,ki=Ee.get(k).currentProgram.getUniforms();for(let Jt=0;Jt<Qe;Jt++)ki.setValue(N,"_gl_DrawID",Jt),$e.render(be[Jt]/_n,zn[Jt])}else if(D.isInstancedMesh)$e.renderInstances(je,ht,D.count);else if(B.isInstancedBufferGeometry){const be=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,zn=Math.min(B.instanceCount,be);$e.renderInstances(je,ht,zn)}else $e.render(je,ht)};function tt(T,L,B){T.transparent===!0&&T.side===Mn&&T.forceSinglePass===!1?(T.side=Qt,T.needsUpdate=!0,lr(T,L,B),T.side=Ln,T.needsUpdate=!0,lr(T,L,B),T.side=Mn):lr(T,L,B)}this.compile=function(T,L,B=null){B===null&&(B=T),p=Ke.get(B),p.init(L),b.push(p),B.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),T!==B&&T.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(p.pushLight(D),D.castShadow&&p.pushShadow(D))}),p.setupLights();const k=new Set;return T.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const ee=D.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){const me=ee[le];tt(me,B,D),k.add(me)}else tt(ee,B,D),k.add(ee)}),b.pop(),p=null,k},this.compileAsync=function(T,L,B=null){const k=this.compile(T,L,B);return new Promise(D=>{function ee(){if(k.forEach(function(le){Ee.get(le).currentProgram.isReady()&&k.delete(le)}),k.size===0){D(T);return}setTimeout(ee,10)}We.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let gn=null;function Fn(T){gn&&gn(T)}function Ml(){bi.stop()}function Sl(){bi.start()}const bi=new Xc;bi.setAnimationLoop(Fn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(T){gn=T,V.setAnimationLoop(T),T===null?bi.stop():bi.start()},V.addEventListener("sessionstart",Ml),V.addEventListener("sessionend",Sl),this.render=function(T,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(L),L=V.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,L,w),p=Ke.get(T,b.length),p.init(L),b.push(p),we.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Y.setFromProjectionMatrix(we),_e=this.localClippingEnabled,te=J.init(this.clippingPlanes,_e),m=he.get(T,x.length),m.init(),x.push(m),V.enabled===!0&&V.isPresenting===!0){const ee=_.xr.getDepthSensingMesh();ee!==null&&ha(ee,L,-1/0,_.sortObjects)}ha(T,L,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Q,de),qe=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,qe&&Ae.addToRenderList(m,T),this.info.render.frame++,te===!0&&J.beginShadows();const B=p.state.shadowsArray;ue.render(B,T,L),te===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=m.opaque,D=m.transmissive;if(p.setupLights(),L.isArrayCamera){const ee=L.cameras;if(D.length>0)for(let le=0,me=ee.length;le<me;le++){const ve=ee[le];Tl(k,D,T,ve)}qe&&Ae.render(T);for(let le=0,me=ee.length;le<me;le++){const ve=ee[le];El(m,T,ve,ve.viewport)}}else D.length>0&&Tl(k,D,T,L),qe&&Ae.render(T),El(m,T,L);w!==null&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(_,T,L),lt.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],te===!0&&J.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function ha(T,L,B,k){if(T.visible===!1)return;if(T.layers.test(L.layers)){if(T.isGroup)B=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(L);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){k&&ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(we);const le=q.update(T),me=T.material;me.visible&&m.push(T,le,me,B,ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){const le=q.update(T),me=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ke.copy(T.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),ke.copy(le.boundingSphere.center)),ke.applyMatrix4(T.matrixWorld).applyMatrix4(we)),Array.isArray(me)){const ve=le.groups;for(let Pe=0,Ne=ve.length;Pe<Ne;Pe++){const ge=ve[Pe],je=me[ge.materialIndex];je&&je.visible&&m.push(T,le,je,B,ke.z,ge)}}else me.visible&&m.push(T,le,me,B,ke.z,null)}}const ee=T.children;for(let le=0,me=ee.length;le<me;le++)ha(ee[le],L,B,k)}function El(T,L,B,k){const D=T.opaque,ee=T.transmissive,le=T.transparent;p.setupLightsView(B),te===!0&&J.setGlobalState(_.clippingPlanes,B),k&&Te.viewport(C.copy(k)),D.length>0&&or(D,L,B),ee.length>0&&or(ee,L,B),le.length>0&&or(le,L,B),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Tl(T,L,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new Ui(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?rr:Jn,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));const ee=p.state.transmissionRenderTarget[k.id],le=k.viewport||C;ee.setSize(le.z,le.w);const me=_.getRenderTarget();_.setRenderTarget(ee),_.getClearColor(G),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),qe&&Ae.render(B);const ve=_.toneMapping;_.toneMapping=xi;const Pe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),te===!0&&J.setGlobalState(_.clippingPlanes,k),or(T,B,k),I.updateMultisampleRenderTarget(ee),I.updateRenderTargetMipmap(ee),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ge=0,je=L.length;ge<je;ge++){const dt=L[ge],ht=dt.object,jt=dt.geometry,$e=dt.material,be=dt.group;if($e.side===Mn&&ht.layers.test(k.layers)){const zn=$e.side;$e.side=Qt,$e.needsUpdate=!0,Al(ht,B,k,jt,$e,be),$e.side=zn,$e.needsUpdate=!0,Ne=!0}}Ne===!0&&(I.updateMultisampleRenderTarget(ee),I.updateRenderTargetMipmap(ee))}_.setRenderTarget(me),_.setClearColor(G,W),Pe!==void 0&&(k.viewport=Pe),_.toneMapping=ve}function or(T,L,B){const k=L.isScene===!0?L.overrideMaterial:null;for(let D=0,ee=T.length;D<ee;D++){const le=T[D],me=le.object,ve=le.geometry,Pe=k===null?le.material:k,Ne=le.group;me.layers.test(B.layers)&&Al(me,L,B,ve,Pe,Ne)}}function Al(T,L,B,k,D,ee){T.onBeforeRender(_,L,B,k,D,ee),T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),D.onBeforeRender(_,L,B,k,T,ee),D.transparent===!0&&D.side===Mn&&D.forceSinglePass===!1?(D.side=Qt,D.needsUpdate=!0,_.renderBufferDirect(B,L,k,D,T,ee),D.side=Ln,D.needsUpdate=!0,_.renderBufferDirect(B,L,k,D,T,ee),D.side=Mn):_.renderBufferDirect(B,L,k,D,T,ee),T.onAfterRender(_,L,B,k,D,ee)}function lr(T,L,B){L.isScene!==!0&&(L=vt);const k=Ee.get(T),D=p.state.lights,ee=p.state.shadowsArray,le=D.state.version,me=ye.getParameters(T,D.state,ee,L,B),ve=ye.getProgramCacheKey(me);let Pe=k.programs;k.environment=T.isMeshStandardMaterial?L.environment:null,k.fog=L.fog,k.envMap=(T.isMeshStandardMaterial?U:M).get(T.envMap||k.environment),k.envMapRotation=k.environment!==null&&T.envMap===null?L.environmentRotation:T.envMapRotation,Pe===void 0&&(T.addEventListener("dispose",De),Pe=new Map,k.programs=Pe);let Ne=Pe.get(ve);if(Ne!==void 0){if(k.currentProgram===Ne&&k.lightsStateVersion===le)return Il(T,me),Ne}else me.uniforms=ye.getUniforms(T),T.onBeforeCompile(me,_),Ne=ye.acquireProgram(me,ve),Pe.set(ve,Ne),k.uniforms=me.uniforms;const ge=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ge.clippingPlanes=J.uniform),Il(T,me),k.needsLights=gh(T),k.lightsStateVersion=le,k.needsLights&&(ge.ambientLightColor.value=D.state.ambient,ge.lightProbe.value=D.state.probe,ge.directionalLights.value=D.state.directional,ge.directionalLightShadows.value=D.state.directionalShadow,ge.spotLights.value=D.state.spot,ge.spotLightShadows.value=D.state.spotShadow,ge.rectAreaLights.value=D.state.rectArea,ge.ltc_1.value=D.state.rectAreaLTC1,ge.ltc_2.value=D.state.rectAreaLTC2,ge.pointLights.value=D.state.point,ge.pointLightShadows.value=D.state.pointShadow,ge.hemisphereLights.value=D.state.hemi,ge.directionalShadowMap.value=D.state.directionalShadowMap,ge.directionalShadowMatrix.value=D.state.directionalShadowMatrix,ge.spotShadowMap.value=D.state.spotShadowMap,ge.spotLightMatrix.value=D.state.spotLightMatrix,ge.spotLightMap.value=D.state.spotLightMap,ge.pointShadowMap.value=D.state.pointShadowMap,ge.pointShadowMatrix.value=D.state.pointShadowMatrix),k.currentProgram=Ne,k.uniformsList=null,Ne}function wl(T){if(T.uniformsList===null){const L=T.currentProgram.getUniforms();T.uniformsList=Zr.seqWithValue(L.seq,T.uniforms)}return T.uniformsList}function Il(T,L){const B=Ee.get(T);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.batchingColor=L.batchingColor,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function mh(T,L,B,k,D){L.isScene!==!0&&(L=vt),I.resetTextureUnits();const ee=L.fog,le=k.isMeshStandardMaterial?L.environment:null,me=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Kt,ve=(k.isMeshStandardMaterial?U:M).get(k.envMap||le),Pe=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ne=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),ge=!!B.morphAttributes.position,je=!!B.morphAttributes.normal,dt=!!B.morphAttributes.color;let ht=xi;k.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ht=_.toneMapping);const jt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,$e=jt!==void 0?jt.length:0,be=Ee.get(k),zn=p.state.lights;if(te===!0&&(_e===!0||T!==y)){const on=T===y&&k.id===S;J.setState(k,T,on)}let Qe=!1;k.version===be.__version?(be.needsLights&&be.lightsStateVersion!==zn.state.version||be.outputColorSpace!==me||D.isBatchedMesh&&be.batching===!1||!D.isBatchedMesh&&be.batching===!0||D.isBatchedMesh&&be.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&be.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&be.instancing===!1||!D.isInstancedMesh&&be.instancing===!0||D.isSkinnedMesh&&be.skinning===!1||!D.isSkinnedMesh&&be.skinning===!0||D.isInstancedMesh&&be.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&be.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&be.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&be.instancingMorph===!1&&D.morphTexture!==null||be.envMap!==ve||k.fog===!0&&be.fog!==ee||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==J.numPlanes||be.numIntersection!==J.numIntersection)||be.vertexAlphas!==Pe||be.vertexTangents!==Ne||be.morphTargets!==ge||be.morphNormals!==je||be.morphColors!==dt||be.toneMapping!==ht||be.morphTargetsCount!==$e)&&(Qe=!0):(Qe=!0,be.__version=k.version);let _n=be.currentProgram;Qe===!0&&(_n=lr(k,L,D));let ki=!1,Jt=!1,Cs=!1;const ut=_n.getUniforms(),In=be.uniforms;if(Te.useProgram(_n.program)&&(ki=!0,Jt=!0,Cs=!0),k.id!==S&&(S=k.id,Jt=!0),ki||y!==T){Te.buffers.depth.getReversed()?(re.copy(T.projectionMatrix),Su(re),Eu(re),ut.setValue(N,"projectionMatrix",re)):ut.setValue(N,"projectionMatrix",T.projectionMatrix),ut.setValue(N,"viewMatrix",T.matrixWorldInverse);const ti=ut.map.cameraPosition;ti!==void 0&&ti.setValue(N,Le.setFromMatrixPosition(T.matrixWorld)),Xe.logarithmicDepthBuffer&&ut.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ut.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Jt=!0,Cs=!0)}if(D.isSkinnedMesh){ut.setOptional(N,D,"bindMatrix"),ut.setOptional(N,D,"bindMatrixInverse");const on=D.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),ut.setValue(N,"boneTexture",on.boneTexture,I))}D.isBatchedMesh&&(ut.setOptional(N,D,"batchingTexture"),ut.setValue(N,"batchingTexture",D._matricesTexture,I),ut.setOptional(N,D,"batchingIdTexture"),ut.setValue(N,"batchingIdTexture",D._indirectTexture,I),ut.setOptional(N,D,"batchingColorTexture"),D._colorsTexture!==null&&ut.setValue(N,"batchingColorTexture",D._colorsTexture,I));const Os=B.morphAttributes;if((Os.position!==void 0||Os.normal!==void 0||Os.color!==void 0)&&Re.update(D,B,_n),(Jt||be.receiveShadow!==D.receiveShadow)&&(be.receiveShadow=D.receiveShadow,ut.setValue(N,"receiveShadow",D.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(In.envMap.value=ve,In.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&L.environment!==null&&(In.envMapIntensity.value=L.environmentIntensity),Jt&&(ut.setValue(N,"toneMappingExposure",_.toneMappingExposure),be.needsLights&&vh(In,Cs),ee&&k.fog===!0&&ae.refreshFogUniforms(In,ee),ae.refreshMaterialUniforms(In,k,H,K,p.state.transmissionRenderTarget[T.id]),Zr.upload(N,wl(be),In,I)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Zr.upload(N,wl(be),In,I),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ut.setValue(N,"center",D.center),ut.setValue(N,"modelViewMatrix",D.modelViewMatrix),ut.setValue(N,"normalMatrix",D.normalMatrix),ut.setValue(N,"modelMatrix",D.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const on=k.uniformsGroups;for(let ti=0,ni=on.length;ti<ni;ti++){const Rl=on[ti];O.update(Rl,_n),O.bind(Rl,_n)}}return _n}function vh(T,L){T.ambientLightColor.needsUpdate=L,T.lightProbe.needsUpdate=L,T.directionalLights.needsUpdate=L,T.directionalLightShadows.needsUpdate=L,T.pointLights.needsUpdate=L,T.pointLightShadows.needsUpdate=L,T.spotLights.needsUpdate=L,T.spotLightShadows.needsUpdate=L,T.rectAreaLights.needsUpdate=L,T.hemisphereLights.needsUpdate=L}function gh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,L,B){Ee.get(T.texture).__webglTexture=L,Ee.get(T.depthTexture).__webglTexture=B;const k=Ee.get(T);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=B===void 0,k.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,L){const B=Ee.get(T);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(T,L=0,B=0){w=T,R=L,E=B;let k=!0,D=null,ee=!1,le=!1;if(T){const ve=Ee.get(T);if(ve.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(N.FRAMEBUFFER,null),k=!1;else if(ve.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(ve.__hasExternalTextures)I.rebindTextures(T,Ee.get(T.texture).__webglTexture,Ee.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ge=T.depthTexture;if(ve.__boundDepthTexture!==ge){if(ge!==null&&Ee.has(ge)&&(T.width!==ge.image.width||T.height!==ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}const Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(le=!0);const Ne=Ee.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ne[L])?D=Ne[L][B]:D=Ne[L],ee=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?D=Ee.get(T).__webglMultisampledFramebuffer:Array.isArray(Ne)?D=Ne[B]:D=Ne,C.copy(T.viewport),z.copy(T.scissor),F=T.scissorTest}else C.copy(pe).multiplyScalar(H).floor(),z.copy(Oe).multiplyScalar(H).floor(),F=et;if(Te.bindFramebuffer(N.FRAMEBUFFER,D)&&k&&Te.drawBuffers(T,D),Te.viewport(C),Te.scissor(z),Te.setScissorTest(F),ee){const ve=Ee.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,ve.__webglTexture,B)}else if(le){const ve=Ee.get(T.texture),Pe=L||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.__webglTexture,B||0,Pe)}S=-1},this.readRenderTargetPixels=function(T,L,B,k,D,ee,le){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&le!==void 0&&(me=me[le]),me){Te.bindFramebuffer(N.FRAMEBUFFER,me);try{const ve=T.texture,Pe=ve.format,Ne=ve.type;if(!Xe.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=T.width-k&&B>=0&&B<=T.height-D&&N.readPixels(L,B,k,D,Fe.convert(Pe),Fe.convert(Ne),ee)}finally{const ve=w!==null?Ee.get(w).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(T,L,B,k,D,ee,le){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ee.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&le!==void 0&&(me=me[le]),me){const ve=T.texture,Pe=ve.format,Ne=ve.type;if(!Xe.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=T.width-k&&B>=0&&B<=T.height-D){Te.bindFramebuffer(N.FRAMEBUFFER,me);const ge=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ge),N.bufferData(N.PIXEL_PACK_BUFFER,ee.byteLength,N.STREAM_READ),N.readPixels(L,B,k,D,Fe.convert(Pe),Fe.convert(Ne),0);const je=w!==null?Ee.get(w).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,je);const dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Mu(N,dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ge),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ee),N.deleteBuffer(ge),N.deleteSync(dt),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,L=null,B=0){T.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,T=arguments[1]);const k=Math.pow(2,-B),D=Math.floor(T.image.width*k),ee=Math.floor(T.image.height*k),le=L!==null?L.x:0,me=L!==null?L.y:0;I.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,B,0,0,le,me,D,ee),Te.unbindTexture()},this.copyTextureToTexture=function(T,L,B=null,k=null,D=0){T.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,T=arguments[1],L=arguments[2],D=arguments[3]||0,B=null);let ee,le,me,ve,Pe,Ne,ge,je,dt;const ht=T.isCompressedTexture?T.mipmaps[D]:T.image;B!==null?(ee=B.max.x-B.min.x,le=B.max.y-B.min.y,me=B.isBox3?B.max.z-B.min.z:1,ve=B.min.x,Pe=B.min.y,Ne=B.isBox3?B.min.z:0):(ee=ht.width,le=ht.height,me=ht.depth||1,ve=0,Pe=0,Ne=0),k!==null?(ge=k.x,je=k.y,dt=k.z):(ge=0,je=0,dt=0);const jt=Fe.convert(L.format),$e=Fe.convert(L.type);let be;L.isData3DTexture?(I.setTexture3D(L,0),be=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(I.setTexture2DArray(L,0),be=N.TEXTURE_2D_ARRAY):(I.setTexture2D(L,0),be=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);const zn=N.getParameter(N.UNPACK_ROW_LENGTH),Qe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),_n=N.getParameter(N.UNPACK_SKIP_PIXELS),ki=N.getParameter(N.UNPACK_SKIP_ROWS),Jt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ht.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ht.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ne);const Cs=T.isDataArrayTexture||T.isData3DTexture,ut=L.isDataArrayTexture||L.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const In=Ee.get(T),Os=Ee.get(L),on=Ee.get(In.__renderTarget),ti=Ee.get(Os.__renderTarget);Te.bindFramebuffer(N.READ_FRAMEBUFFER,on.__webglFramebuffer),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ni=0;ni<me;ni++)Cs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(T).__webglTexture,D,Ne+ni),T.isDepthTexture?(ut&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(L).__webglTexture,D,dt+ni),N.blitFramebuffer(ve,Pe,ee,le,ge,je,ee,le,N.DEPTH_BUFFER_BIT,N.NEAREST)):ut?N.copyTexSubImage3D(be,D,ge,je,dt+ni,ve,Pe,ee,le):N.copyTexSubImage2D(be,D,ge,je,dt+ni,ve,Pe,ee,le);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ut?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(be,D,ge,je,dt,ee,le,me,jt,$e,ht.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(be,D,ge,je,dt,ee,le,me,jt,ht.data):N.texSubImage3D(be,D,ge,je,dt,ee,le,me,jt,$e,ht):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,D,ge,je,ee,le,jt,$e,ht.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,D,ge,je,ht.width,ht.height,jt,ht.data):N.texSubImage2D(N.TEXTURE_2D,D,ge,je,ee,le,jt,$e,ht);N.pixelStorei(N.UNPACK_ROW_LENGTH,zn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Qe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_n),N.pixelStorei(N.UNPACK_SKIP_ROWS,ki),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Jt),D===0&&L.generateMipmaps&&N.generateMipmap(be),Te.unbindTexture()},this.copyTextureToTexture3D=function(T,L,B=null,k=null,D=0){return T.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,k=arguments[1]||null,T=arguments[2],L=arguments[3],D=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,L,B,k,D)},this.initRenderTarget=function(T){Ee.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),Te.unbindTexture()},this.resetState=function(){R=0,E=0,w=null,Te.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}}class dl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Se(e),this.near=t,this.far=n}clone(){return new dl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Nv extends ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nt,this.environmentIntensity=1,this.environmentRotation=new Nt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Uv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ko,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ht=new A;class cl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),n=nt(n,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new cl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Od=new A,Ld=new Ze,Dd=new Ze,Fv=new A,Nd=new Ie,Rr=new A,ka=new Dn,Ud=new Ie,Ha=new Ts;class zv extends ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dl,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rr),this.boundingBox.expandByPoint(Rr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rr),this.boundingSphere.expandByPoint(Rr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(i),e.ray.intersectsSphere(ka)!==!1&&(Ud.copy(i).invert(),Ha.copy(e.ray).applyMatrix4(Ud),!(this.boundingBox!==null&&Ha.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ha)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ze,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Dl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Ld.fromBufferAttribute(i.attributes.skinIndex,e),Dd.fromBufferAttribute(i.attributes.skinWeight,e),Od.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Dd.getComponent(r);if(a!==0){const o=Ld.getComponent(r);Nd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Fv.copy(Od).applyMatrix4(Nd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class $c extends ot{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Qc extends Ct{constructor(e=null,t=1,n=1,i,r,a,o,l,d=Yt,c=Yt,h,u){super(null,a,o,l,d,c,i,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fd=new Ie,Bv=new Ie;class hl{constructor(e=[],t=[]){this.uuid=An(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ie;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Bv;Fd.multiplyMatrices(o,t[r]),Fd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new hl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Qc(t,e,e,un,Tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new $c),this.bones.push(a),this.boneInverses.push(new Ie().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Vo extends qt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ts=new Ie,zd=new Ie,Pr=[],Bd=new pn,kv=new Ie,Fs=new ne,zs=new Dn;class Hv extends ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),Bd.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(Bd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ts),zs.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ts),zd.multiplyMatrices(n,ts),Fs.matrixWorld=zd,Fs.raycast(e,Pr);for(let a=0,o=Pr.length;a<o;a++){const l=Pr[a];l.instanceId=r,l.object=this,t.push(l)}Pr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qc(new Float32Array(i*this.count),i,this.count,el,Tn));const r=this.morphTexture.source.data.data;let a=0;for(let d=0;d<n.length;d++)a+=n[d];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Bi extends On{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const na=new A,ia=new A,kd=new Ie,Bs=new Ts,Cr=new Dn,Va=new A,Hd=new A;class nn extends ot{constructor(e=new bt,t=new Bi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)na.fromBufferAttribute(t,i-1),ia.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=na.distanceTo(ia);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=r,e.ray.intersectsSphere(Cr)===!1)return;kd.copy(i).invert(),Bs.copy(e.ray).applyMatrix4(kd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,d=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),v=Math.min(c.count,a.start+a.count);for(let g=f,m=v-1;g<m;g+=d){const p=c.getX(g),x=c.getX(g+1),b=Or(this,e,Bs,l,p,x);b&&t.push(b)}if(this.isLineLoop){const g=c.getX(v-1),m=c.getX(f),p=Or(this,e,Bs,l,g,m);p&&t.push(p)}}else{const f=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let g=f,m=v-1;g<m;g+=d){const p=Or(this,e,Bs,l,g,g+1);p&&t.push(p)}if(this.isLineLoop){const g=Or(this,e,Bs,l,v-1,f);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Or(s,e,t,n,i,r){const a=s.geometry.attributes.position;if(na.fromBufferAttribute(a,i),ia.fromBufferAttribute(a,r),t.distanceSqToSegment(na,ia,Va,Hd)>n)return;Va.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Va);if(!(l<e.near||l>e.far))return{distance:l,point:Hd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Vd=new A,Gd=new A;class ul extends nn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Vd.fromBufferAttribute(t,i),Gd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vd.distanceTo(Gd);e.setAttribute("lineDistance",new Je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vv extends nn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Jc extends On{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Wd=new Ie,Go=new Ts,Lr=new Dn,Dr=new A;class Gv extends ot{constructor(e=new bt,t=new Jc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(i),Lr.radius+=r,e.ray.intersectsSphere(Lr)===!1)return;Wd.copy(i).invert(),Go.copy(e.ray).applyMatrix4(Wd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,d=n.index,h=n.attributes.position;if(d!==null){const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let v=u,g=f;v<g;v++){const m=d.getX(v);Dr.fromBufferAttribute(h,m),Xd(Dr,m,l,i,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let v=u,g=f;v<g;v++)Dr.fromBufferAttribute(h,v),Xd(Dr,v,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xd(s,e,t,n,i,r,a){const o=Go.distanceSqToPoint(s);if(o<t){const l=new A;Go.closestPointToPoint(s,l),l.applyMatrix4(n);const d=i.ray.origin.distanceTo(l);if(d<i.near||d>i.far)return;r.push({distance:d,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ot extends bt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const d=this;i=Math.floor(i),r=Math.floor(r);const c=[],h=[],u=[],f=[];let v=0;const g=[],m=n/2;let p=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2));function x(){const _=new A,P=new A;let R=0;const E=(t-e)/n;for(let w=0;w<=r;w++){const S=[],y=w/r,C=y*(t-e)+e;for(let z=0;z<=i;z++){const F=z/i,G=F*l+o,W=Math.sin(G),X=Math.cos(G);P.x=C*W,P.y=-y*n+m,P.z=C*X,h.push(P.x,P.y,P.z),_.set(W,E,X).normalize(),u.push(_.x,_.y,_.z),f.push(F,1-y),S.push(v++)}g.push(S)}for(let w=0;w<i;w++)for(let S=0;S<r;S++){const y=g[S][w],C=g[S+1][w],z=g[S+1][w+1],F=g[S][w+1];(e>0||S!==0)&&(c.push(y,C,F),R+=3),(t>0||S!==r-1)&&(c.push(C,z,F),R+=3)}d.addGroup(p,R,0),p+=R}function b(_){const P=v,R=new Me,E=new A;let w=0;const S=_===!0?e:t,y=_===!0?1:-1;for(let z=1;z<=i;z++)h.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),v++;const C=v;for(let z=0;z<=i;z++){const G=z/i*l+o,W=Math.cos(G),X=Math.sin(G);E.x=S*X,E.y=m*y,E.z=S*W,h.push(E.x,E.y,E.z),u.push(0,y,0),R.x=W*.5+.5,R.y=X*.5*y+.5,f.push(R.x,R.y),v++}for(let z=0;z<i;z++){const F=P+z,G=C+z;_===!0?c.push(G,G+1,F):c.push(G+1,G,F),w+=3}d.addGroup(p,w,_===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fl extends bt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),d(n),c(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const b=new A,_=new A,P=new A;for(let R=0;R<t.length;R+=3)f(t[R+0],b),f(t[R+1],_),f(t[R+2],P),l(b,_,P,x)}function l(x,b,_,P){const R=P+1,E=[];for(let w=0;w<=R;w++){E[w]=[];const S=x.clone().lerp(_,w/R),y=b.clone().lerp(_,w/R),C=R-w;for(let z=0;z<=C;z++)z===0&&w===R?E[w][z]=S:E[w][z]=S.clone().lerp(y,z/C)}for(let w=0;w<R;w++)for(let S=0;S<2*(R-w)-1;S++){const y=Math.floor(S/2);S%2===0?(u(E[w][y+1]),u(E[w+1][y]),u(E[w][y])):(u(E[w][y+1]),u(E[w+1][y+1]),u(E[w+1][y]))}}function d(x){const b=new A;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(x),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function c(){const x=new A;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const _=m(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;a.push(_,1-P)}v(),h()}function h(){for(let x=0;x<a.length;x+=6){const b=a[x+0],_=a[x+2],P=a[x+4],R=Math.max(b,_,P),E=Math.min(b,_,P);R>.9&&E<.1&&(b<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,b){const _=x*3;b.x=e[_+0],b.y=e[_+1],b.z=e[_+2]}function v(){const x=new A,b=new A,_=new A,P=new A,R=new Me,E=new Me,w=new Me;for(let S=0,y=0;S<r.length;S+=9,y+=6){x.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),R.set(a[y+0],a[y+1]),E.set(a[y+2],a[y+3]),w.set(a[y+4],a[y+5]),P.copy(x).add(b).add(_).divideScalar(3);const C=m(P);g(R,y+0,x,C),g(E,y+2,b,C),g(w,y+4,_,C)}}function g(x,b,_,P){P<0&&x.x===1&&(a[b]=x.x-1),_.x===0&&_.z===0&&(a[b]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fl(e.vertices,e.indices,e.radius,e.details)}}class Di extends fl{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Di(e.radius,e.detail)}}class pl extends bt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],d=[],c=[];let h=e;const u=(t-e)/i,f=new A,v=new Me;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),d.push(0,0,1),v.x=(f.x/t+1)/2,v.y=(f.y/t+1)/2,c.push(v.x,v.y)}h+=u}for(let g=0;g<i;g++){const m=g*(n+1);for(let p=0;p<n;p++){const x=p+m,b=x,_=x+n+1,P=x+n+2,R=x+1;o.push(b,_,R),o.push(_,P,R)}}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ys extends bt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let d=0;const c=[],h=new A,u=new A,f=[],v=[],g=[],m=[];for(let p=0;p<=n;p++){const x=[],b=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let P=0;P<=t;P++){const R=P/t;h.x=-e*Math.cos(i+R*r)*Math.sin(a+b*o),h.y=e*Math.cos(a+b*o),h.z=e*Math.sin(i+R*r)*Math.sin(a+b*o),v.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),m.push(R+_,1-b),x.push(d++)}c.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const b=c[p][x+1],_=c[p][x],P=c[p+1][x],R=c[p+1][x+1];(p!==0||a>0)&&f.push(b,_,R),(p!==n-1||l<Math.PI)&&f.push(_,P,R)}this.setIndex(f),this.setAttribute("position",new Je(v,3)),this.setAttribute("normal",new Je(g,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mi extends bt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],d=[],c=new A,h=new A,u=new A;for(let f=0;f<=n;f++)for(let v=0;v<=i;v++){const g=v/i*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(g),h.y=(e+t*Math.cos(m))*Math.sin(g),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),c.x=e*Math.cos(g),c.y=e*Math.sin(g),u.subVectors(h,c).normalize(),l.push(u.x,u.y,u.z),d.push(v/i),d.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=i;v++){const g=(i+1)*f+v-1,m=(i+1)*(f-1)+v-1,p=(i+1)*(f-1)+v,x=(i+1)*f+v;a.push(g,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class jn extends On{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nn extends jn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Wv extends Bi{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}function Nr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Xv(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Yv(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Yd(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function eh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class ar{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class qv extends ar{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ul:r=e,o=2*t-n;break;case Fl:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ul:a=e,l=2*n-t;break;case Fl:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const d=(n-t)*.5,c=this.valueSize;this._weightPrev=d/(t-o),this._weightNext=d/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,d=l-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,v=(n-t)/(i-t),g=v*v,m=g*v,p=-u*m+2*u*g-u*v,x=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*v+1,b=(-1-f)*m+(1.5+f)*g+.5*v,_=f*m-f*g;for(let P=0;P!==o;++P)r[P]=p*a[c+P]+x*a[d+P]+b*a[l+P]+_*a[h+P];return r}}class Kv extends ar{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,d=l-o,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==o;++u)r[u]=a[d+u]*h+a[l+u]*c;return r}}class jv extends ar{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Un{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case nr:t=this.InterpolantFactoryMethodDiscrete;break;case ir:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return ir;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Xv(i))for(let o=0,l=i.length;o!==l;++o){const d=i[o];if(isNaN(d)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,d),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ua,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const d=e[o],c=e[o+1];if(d!==c&&(o!==1||d!==e[0]))if(i)l=!0;else{const h=o*n,u=h-n,f=h+n;for(let v=0;v!==n;++v){const g=t[h+v];if(g!==t[u+v]||g!==t[f+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,d=0;d!==n;++d)t[l+d]=t[o+d];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=ir;class ws extends Un{constructor(e,t,n){super(e,t,n)}}ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=nr;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;class th extends Un{}th.prototype.ValueTypeName="color";class bs extends Un{}bs.prototype.ValueTypeName="number";class Zv extends ar{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let d=e*o;for(let c=d+o;d!==c;d+=4)Be.slerpFlat(r,0,a,d-o,a,d,l);return r}}class Ms extends Un{InterpolantFactoryMethodLinear(e){return new Zv(this.times,this.values,this.getValueSize(),e)}}Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;class Is extends Un{constructor(e,t,n){super(e,t,n)}}Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=nr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class Ss extends Un{}Ss.prototype.ValueTypeName="vector";class $v{constructor(e="",t=-1,n=[],i=qh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=An(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Jv(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Un.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],d=[];l.push((o+r-1)%r,o,(o+1)%r),d.push(0,1,0);const c=Yv(l);l=Yd(l,1,c),d=Yd(d,1,c),!i&&l[0]===0&&(l.push(r),d.push(d[0])),a.push(new bs(".morphTargetInfluences["+t[o].name+"]",l,d).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const d=e[o],c=d.name.match(r);if(c&&c.length>1){const h=c[1];let u=i[h];u||(i[h]=u=[]),u.push(d)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,v,g){if(f.length!==0){const m=[],p=[];eh(f,m,p,v),m.length!==0&&g.push(new h(u,m,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const d=e.hierarchy||[];for(let h=0;h<d.length;h++){const u=d[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let v;for(v=0;v<u.length;v++)if(u[v].morphTargets)for(let g=0;g<u[v].morphTargets.length;g++)f[u[v].morphTargets[g]]=-1;for(const g in f){const m=[],p=[];for(let x=0;x!==u[v].morphTargets.length;++x){const b=u[v];m.push(b.time),p.push(b.morphTarget===g?1:0)}i.push(new bs(".morphTargetInfluence["+g+"]",m,p))}l=f.length*a}else{const f=".bones["+t[h].name+"]";n(Ss,f+".position",u,"pos",i),n(Ms,f+".quaternion",u,"rot",i),n(Ss,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Qv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bs;case"vector":case"vector2":case"vector3":case"vector4":return Ss;case"color":return th;case"quaternion":return Ms;case"bool":case"boolean":return ws;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Jv(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Qv(s.type);if(s.times===void 0){const t=[],n=[];eh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const gi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class eg{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,h){return d.push(c,h),this},this.removeHandler=function(c){const h=d.indexOf(c);return h!==-1&&d.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=d.length;h<u;h+=2){const f=d[h],v=d[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return v}return null}}}const tg=new eg;class Rs{constructor(e){this.manager=e!==void 0?e:tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wn={};class ng extends Error{constructor(e,t){super(e),this.response=t}}class nh extends Rs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=gi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Wn[e]!==void 0){Wn[e].push({onLoad:t,onProgress:n,onError:i});return}Wn[e]=[],Wn[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;const c=Wn[e],h=d.body.getReader(),u=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),f=u?parseInt(u):0,v=f!==0;let g=0;const m=new ReadableStream({start(p){x();function x(){h.read().then(({done:b,value:_})=>{if(b)p.close();else{g+=_.byteLength;const P=new ProgressEvent("progress",{lengthComputable:v,loaded:g,total:f});for(let R=0,E=c.length;R<E;R++){const w=c[R];w.onProgress&&w.onProgress(P)}p.enqueue(_),x()}},b=>{p.error(b)})}}});return new Response(m)}else throw new ng(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(l){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return d.json();default:if(o===void 0)return d.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return d.arrayBuffer().then(v=>f.decode(v))}}}).then(d=>{gi.add(e,d);const c=Wn[e];delete Wn[e];for(let h=0,u=c.length;h<u;h++){const f=c[h];f.onLoad&&f.onLoad(d)}}).catch(d=>{const c=Wn[e];if(c===void 0)throw this.manager.itemError(e),d;delete Wn[e];for(let h=0,u=c.length;h<u;h++){const f=c[h];f.onError&&f.onError(d)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class ig extends Rs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=gi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=sr("img");function l(){c(),gi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function d(h){c(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",d,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class sg extends Rs{constructor(e){super(e)}load(e,t,n,i){const r=new Ct,a=new ig(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class la extends ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class rg extends la{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ga=new Ie,qd=new A,Kd=new A;class ml{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(qd),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),Ga.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class ag extends ml{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=_s*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class og extends la{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ag}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const jd=new Ie,ks=new A,Wa=new A;class lg extends ml{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ks.setFromMatrixPosition(e.matrixWorld),n.position.copy(ks),Wa.copy(n.position),Wa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Wa),n.updateMatrixWorld(),i.makeTranslation(-ks.x,-ks.y,-ks.z),jd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jd)}}class dg extends la{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new lg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class cg extends ml{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vl extends la{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ot.DEFAULT_UP),this.updateMatrix(),this.target=new ot,this.shadow=new cg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class er{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class hg extends Rs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=gi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(d=>{t&&t(d),r.manager.itemEnd(e)}).catch(d=>{i&&i(d)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(d){return d.blob()}).then(function(d){return createImageBitmap(d,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(d){return gi.add(e,d),t&&t(d),r.manager.itemEnd(e),d}).catch(function(d){i&&i(d),gi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(e,l),r.manager.itemStart(e)}}const gl="\\[\\]\\.:\\/",ug=new RegExp("["+gl+"]","g"),_l="[^"+gl+"]",fg="[^"+gl.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",_l),mg=/(WCOD+)?/.source.replace("WCOD",fg),vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_l),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_l),_g=new RegExp("^"+pg+mg+vg+gg+"$"),xg=["material","materials","bones","map"];class yg{constructor(e,t,n){const i=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class it{constructor(e,t,n){this.path=t,this.parsedPath=n||it.parseTrackName(t),this.node=it.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new it.Composite(e,t,n):new it(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(e){const t=_g.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);xg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=it.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===d){d=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}const a=e[i];if(a===void 0){const d=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+d+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}it.Composite=yg;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Zd=new Ie;class ih{constructor(e,t,n=0,i=1/0){this.ray=new Ts(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new rl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zd),this}intersectObject(e,t=!0,n=[]){return Wo(e,this,n,t),n.sort($d),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Wo(e[i],this,n,t);return n.sort($d),n}}function $d(s,e){return s.distance-e.distance}function Wo(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Wo(r[a],e,t,!0)}}class Xo{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const di=new A,Ur=new Ie,Xa=new Ie;class bg extends ul{constructor(e){const t=sh(e),n=new bt,i=[],r=[],a=new Se(0,0,1),o=new Se(0,1,0);for(let d=0;d<t.length;d++){const c=t[d];c.parent&&c.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(a.r,a.g,a.b),r.push(o.r,o.g,o.b))}n.setAttribute("position",new Je(i,3)),n.setAttribute("color",new Je(r,3));const l=new Bi({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){const t=this.bones,n=this.geometry,i=n.getAttribute("position");Xa.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){const o=t[r];o.parent&&o.parent.isBone&&(Ur.multiplyMatrices(Xa,o.matrixWorld),di.setFromMatrixPosition(Ur),i.setXYZ(a,di.x,di.y,di.z),Ur.multiplyMatrices(Xa,o.parent.matrixWorld),di.setFromMatrixPosition(Ur),i.setXYZ(a+1,di.x,di.y,di.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}}function sh(s){const e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push.apply(e,sh(s.children[t]));return e}class Mg extends ul{constructor(e=10,t=10,n=4473924,i=8947848){n=new Se(n),i=new Se(i);const r=t/2,a=e/t,o=e/2,l=[],d=[];for(let u=0,f=0,v=-o;u<=t;u++,v+=a){l.push(-o,0,v,o,0,v),l.push(v,0,-o,v,0,o);const g=u===r?n:i;g.toArray(d,f),f+=3,g.toArray(d,f),f+=3,g.toArray(d,f),f+=3,g.toArray(d,f),f+=3}const c=new bt;c.setAttribute("position",new Je(l,3)),c.setAttribute("color",new Je(d,3));const h=new Bi({vertexColors:!0,toneMapped:!1});super(c,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class rh extends Fi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zo);const Qd={type:"change"},xl={type:"start"},ah={type:"end"},Fr=new Ts,Jd=new fi,Sg=Math.cos(70*He.DEG2RAD),Et=new A,Zt=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ya=1e-6;class Eg extends rh{constructor(e,t=null){super(e,t),this.state=rt.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:os.ROTATE,MIDDLE:os.DOLLY,RIGHT:os.PAN},this.touches={ONE:ss.ROTATE,TWO:ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Be,this._lastTargetPosition=new A,this._quat=new Be().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xo,this._sphericalDelta=new Xo,this._scale=1,this._panOffset=new A,this._rotateStart=new Me,this._rotateEnd=new Me,this._rotateDelta=new Me,this._panStart=new Me,this._panEnd=new Me,this._panDelta=new Me,this._dollyStart=new Me,this._dollyEnd=new Me,this._dollyDelta=new Me,this._dollyDirection=new A,this._mouse=new Me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ag.bind(this),this._onPointerDown=Tg.bind(this),this._onPointerUp=wg.bind(this),this._onContextMenu=Dg.bind(this),this._onMouseWheel=Pg.bind(this),this._onKeyDown=Cg.bind(this),this._onTouchStart=Og.bind(this),this._onTouchMove=Lg.bind(this),this._onMouseDown=Ig.bind(this),this._onMouseMove=Rg.bind(this),this._interceptControlDown=Ng.bind(this),this._interceptControlUp=Ug.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qd),this.update(),this.state=rt.NONE}update(e=null){const t=this.object.position;Et.copy(t).sub(this.target),Et.applyQuaternion(this._quat),this._spherical.setFromVector3(Et),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Zt:n>Math.PI&&(n-=Zt),i<-Math.PI?i+=Zt:i>Math.PI&&(i-=Zt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Et.setFromSpherical(this._spherical),Et.applyQuaternion(this._quatInverse),t.copy(this.target).add(Et),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Et.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new A(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const d=new A(this._mouse.x,this._mouse.y,0);d.unproject(this.object),this.object.position.sub(d).add(o),this.object.updateMatrixWorld(),a=Et.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Fr.origin.copy(this.object.position),Fr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fr.direction))<Sg?this.object.lookAt(this.target):(Jd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fr.intersectPlane(Jd,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ya||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ya||this._lastTargetPosition.distanceToSquared(this.target)>Ya?(this.dispatchEvent(Qd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zt/60*this.autoRotateSpeed*e:Zt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Et.setFromMatrixColumn(t,0),Et.multiplyScalar(-e),this._panOffset.add(Et)}_panUp(e,t){this.screenSpacePanning===!0?Et.setFromMatrixColumn(t,1):(Et.setFromMatrixColumn(t,0),Et.crossVectors(this.object.up,Et)),Et.multiplyScalar(e),this._panOffset.add(Et)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Et.copy(i).sub(this.target);let r=Et.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Zt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Zt*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Zt*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Zt*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Tg(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Ag(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function wg(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ah),this.state=rt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ig(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case os.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=rt.DOLLY;break;case os.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=rt.ROTATE}break;case os.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(xl)}function Rg(s){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Pg(s){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(s.preventDefault(),this.dispatchEvent(xl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(ah))}function Cg(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Og(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case ss.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=rt.TOUCH_ROTATE;break;case ss.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=rt.TOUCH_DOLLY_PAN;break;case ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(xl)}function Lg(s){switch(this._trackPointer(s),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=rt.NONE}}function Dg(s){this.enabled!==!1&&s.preventDefault()}function Ng(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ug(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ii=new ih,Bt=new A,ci=new A,mt=new Be,ec={X:new A(1,0,0),Y:new A(0,1,0),Z:new A(0,0,1)},qa={type:"change"},tc={type:"mouseDown",mode:null},nc={type:"mouseUp",mode:null},ic={type:"objectChange"};class Fg extends rh{constructor(e,t=null){super(void 0,t);const n=new Gg(this);this._root=n;const i=new Wg;this._gizmo=i,n.add(i);const r=new Xg;this._plane=r,n.add(r);const a=this;function o(b,_){let P=_;Object.defineProperty(a,b,{get:function(){return P!==void 0?P:_},set:function(R){P!==R&&(P=R,r[b]=R,i[b]=R,a.dispatchEvent({type:b+"-changed",value:R}),a.dispatchEvent(qa))}}),a[b]=_,r[b]=_,i[b]=_}o("camera",e),o("object",void 0),o("enabled",!0),o("axis",null),o("mode","translate"),o("translationSnap",null),o("rotationSnap",null),o("scaleSnap",null),o("space","world"),o("size",1),o("dragging",!1),o("showX",!0),o("showY",!0),o("showZ",!0),o("minX",-1/0),o("maxX",1/0),o("minY",-1/0),o("maxY",1/0),o("minZ",-1/0),o("maxZ",1/0);const l=new A,d=new A,c=new Be,h=new Be,u=new A,f=new Be,v=new A,g=new A,m=new A,p=0,x=new A;o("worldPosition",l),o("worldPositionStart",d),o("worldQuaternion",c),o("worldQuaternionStart",h),o("cameraPosition",u),o("cameraQuaternion",f),o("pointStart",v),o("pointEnd",g),o("rotationAxis",m),o("rotationAngle",p),o("eye",x),this._offset=new A,this._startNorm=new A,this._endNorm=new A,this._cameraScale=new A,this._parentPosition=new A,this._parentQuaternion=new Be,this._parentQuaternionInv=new Be,this._parentScale=new A,this._worldScaleStart=new A,this._worldQuaternionInv=new Be,this._worldScale=new A,this._positionStart=new A,this._quaternionStart=new Be,this._scaleStart=new A,this._getPointer=zg.bind(this),this._onPointerDown=kg.bind(this),this._onPointerHover=Bg.bind(this),this._onPointerMove=Hg.bind(this),this._onPointerUp=Vg.bind(this),t!==null&&this.connect()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="auto"}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&Ii.setFromCamera(e,this.camera);const t=Ka(this._gizmo.picker[this.mode],Ii);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&Ii.setFromCamera(e,this.camera);const t=Ka(this._plane,Ii,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,tc.mode=this.mode,this.dispatchEvent(tc)}}pointerMove(e){const t=this.axis,n=this.mode,i=this.object;let r=this.space;if(n==="scale"?r="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(r="world"),i===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&Ii.setFromCamera(e,this.camera);const a=Ka(this._plane,Ii,!0);if(a){if(this.pointEnd.copy(a.point).sub(this.worldPositionStart),n==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),r==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),r==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),i.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(r==="local"&&(i.position.applyQuaternion(mt.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(i.position.x=Math.round(i.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(i.position.y=Math.round(i.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(i.position.z=Math.round(i.position.z/this.translationSnap)*this.translationSnap),i.position.applyQuaternion(this._quaternionStart)),r==="world"&&(i.parent&&i.position.add(Bt.setFromMatrixPosition(i.parent.matrixWorld)),t.search("X")!==-1&&(i.position.x=Math.round(i.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(i.position.y=Math.round(i.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(i.position.z=Math.round(i.position.z/this.translationSnap)*this.translationSnap),i.parent&&i.position.sub(Bt.setFromMatrixPosition(i.parent.matrixWorld)))),i.position.x=Math.max(this.minX,Math.min(this.maxX,i.position.x)),i.position.y=Math.max(this.minY,Math.min(this.maxY,i.position.y)),i.position.z=Math.max(this.minZ,Math.min(this.maxZ,i.position.z));else if(n==="scale"){if(t.search("XYZ")!==-1){let o=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(o*=-1),ci.set(o,o,o)}else Bt.copy(this.pointStart),ci.copy(this.pointEnd),Bt.applyQuaternion(this._worldQuaternionInv),ci.applyQuaternion(this._worldQuaternionInv),ci.divide(Bt),t.search("X")===-1&&(ci.x=1),t.search("Y")===-1&&(ci.y=1),t.search("Z")===-1&&(ci.z=1);i.scale.copy(this._scaleStart).multiply(ci),this.scaleSnap&&(t.search("X")!==-1&&(i.scale.x=Math.round(i.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(i.scale.y=Math.round(i.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(i.scale.z=Math.round(i.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(n==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const o=20/this.worldPosition.distanceTo(Bt.setFromMatrixPosition(this.camera.matrixWorld));let l=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(Bt.copy(this.rotationAxis).cross(this.eye))*o):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(ec[t]),Bt.copy(ec[t]),r==="local"&&Bt.applyQuaternion(this.worldQuaternion),Bt.cross(this.eye),Bt.length()===0?l=!0:this.rotationAngle=this._offset.dot(Bt.normalize())*o),(t==="E"||l)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),r==="local"&&t!=="E"&&t!=="XYZE"?(i.quaternion.copy(this._quaternionStart),i.quaternion.multiply(mt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),i.quaternion.copy(mt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),i.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(qa),this.dispatchEvent(ic)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(nc.mode=this.mode,this.dispatchEvent(nc)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(qa),this.dispatchEvent(ic),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Ii}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}}function zg(s){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:s.button};{const e=this.domElement.getBoundingClientRect();return{x:(s.clientX-e.left)/e.width*2-1,y:-(s.clientY-e.top)/e.height*2+1,button:s.button}}}function Bg(s){if(this.enabled)switch(s.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(s));break}}function kg(s){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(s)),this.pointerDown(this._getPointer(s)))}function Hg(s){this.enabled&&this.pointerMove(this._getPointer(s))}function Vg(s){this.enabled&&(this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(s)))}function Ka(s,e,t){const n=e.intersectObject(s,!0);for(let i=0;i<n.length;i++)if(n[i].object.visible||t)return n[i];return!1}const zr=new Nt,at=new A(0,1,0),sc=new A(0,0,0),rc=new Ie,Br=new Be,$r=new Be,Rn=new A,ac=new Ie,js=new A(1,0,0),Ci=new A(0,1,0),Zs=new A(0,0,1),kr=new A,Hs=new A,Vs=new A;class Gg extends ot{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){const t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),super.updateMatrixWorld(e)}dispose(){this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}}class Wg extends ot{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const e=new rn({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new Bi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),n=e.clone();n.opacity=.15;const i=t.clone();i.opacity=.5;const r=e.clone();r.color.setHex(16711680);const a=e.clone();a.color.setHex(65280);const o=e.clone();o.color.setHex(255);const l=e.clone();l.color.setHex(16711680),l.opacity=.5;const d=e.clone();d.color.setHex(65280),d.opacity=.5;const c=e.clone();c.color.setHex(255),c.opacity=.5;const h=e.clone();h.opacity=.25;const u=e.clone();u.color.setHex(16776960),u.opacity=.25,e.clone().color.setHex(16776960);const v=e.clone();v.color.setHex(7895160);const g=new Ot(0,.04,.1,12);g.translate(0,.05,0);const m=new ft(.08,.08,.08);m.translate(0,.04,0);const p=new bt;p.setAttribute("position",new Je([0,0,0,1,0,0],3));const x=new Ot(.0075,.0075,.5,3);x.translate(0,.25,0);function b(W,X){const K=new mi(W,.0075,3,64,X*Math.PI*2);return K.rotateY(Math.PI/2),K.rotateX(Math.PI/2),K}function _(){const W=new bt;return W.setAttribute("position",new Je([0,0,0,1,1,1],3)),W}const P={X:[[new ne(g,r),[.5,0,0],[0,0,-Math.PI/2]],[new ne(g,r),[-.5,0,0],[0,0,Math.PI/2]],[new ne(x,r),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new ne(g,a),[0,.5,0]],[new ne(g,a),[0,-.5,0],[Math.PI,0,0]],[new ne(x,a)]],Z:[[new ne(g,o),[0,0,.5],[Math.PI/2,0,0]],[new ne(g,o),[0,0,-.5],[-Math.PI/2,0,0]],[new ne(x,o),null,[Math.PI/2,0,0]]],XYZ:[[new ne(new Di(.1,0),h.clone()),[0,0,0]]],XY:[[new ne(new ft(.15,.15,.01),c.clone()),[.15,.15,0]]],YZ:[[new ne(new ft(.15,.15,.01),l.clone()),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ne(new ft(.15,.15,.01),d.clone()),[.15,0,.15],[-Math.PI/2,0,0]]]},R={X:[[new ne(new Ot(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new ne(new Ot(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ne(new Ot(.2,0,.6,4),n),[0,.3,0]],[new ne(new Ot(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ne(new Ot(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new ne(new Ot(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new ne(new Di(.2,0),n)]],XY:[[new ne(new ft(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new ne(new ft(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ne(new ft(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]]},E={START:[[new ne(new Di(.01,2),i),null,null,null,"helper"]],END:[[new ne(new Di(.01,2),i),null,null,null,"helper"]],DELTA:[[new nn(_(),i),null,null,null,"helper"]],X:[[new nn(p,i.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new nn(p,i.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new nn(p,i.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},w={XYZE:[[new ne(b(.5,1),v),null,[0,Math.PI/2,0]]],X:[[new ne(b(.5,.5),r)]],Y:[[new ne(b(.5,.5),a),null,[0,0,-Math.PI/2]]],Z:[[new ne(b(.5,.5),o),null,[0,Math.PI/2,0]]],E:[[new ne(b(.75,1),u),null,[0,Math.PI/2,0]]]},S={AXIS:[[new nn(p,i.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]]},y={XYZE:[[new ne(new ys(.25,10,8),n)]],X:[[new ne(new mi(.5,.1,4,24),n),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new ne(new mi(.5,.1,4,24),n),[0,0,0],[Math.PI/2,0,0]]],Z:[[new ne(new mi(.5,.1,4,24),n),[0,0,0],[0,0,-Math.PI/2]]],E:[[new ne(new mi(.75,.1,2,24),n)]]},C={X:[[new ne(m,r),[.5,0,0],[0,0,-Math.PI/2]],[new ne(x,r),[0,0,0],[0,0,-Math.PI/2]],[new ne(m,r),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new ne(m,a),[0,.5,0]],[new ne(x,a)],[new ne(m,a),[0,-.5,0],[0,0,Math.PI]]],Z:[[new ne(m,o),[0,0,.5],[Math.PI/2,0,0]],[new ne(x,o),[0,0,0],[Math.PI/2,0,0]],[new ne(m,o),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new ne(new ft(.15,.15,.01),c),[.15,.15,0]]],YZ:[[new ne(new ft(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ne(new ft(.15,.15,.01),d),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ne(new ft(.1,.1,.1),h.clone())]]},z={X:[[new ne(new Ot(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new ne(new Ot(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ne(new Ot(.2,0,.6,4),n),[0,.3,0]],[new ne(new Ot(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ne(new Ot(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new ne(new Ot(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new ne(new ft(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new ne(new ft(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ne(new ft(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ne(new ft(.2,.2,.2),n),[0,0,0]]]},F={X:[[new nn(p,i.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new nn(p,i.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new nn(p,i.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function G(W){const X=new ot;for(const K in W)for(let H=W[K].length;H--;){const Q=W[K][H][0].clone(),de=W[K][H][1],pe=W[K][H][2],Oe=W[K][H][3],et=W[K][H][4];Q.name=K,Q.tag=et,de&&Q.position.set(de[0],de[1],de[2]),pe&&Q.rotation.set(pe[0],pe[1],pe[2]),Oe&&Q.scale.set(Oe[0],Oe[1],Oe[2]),Q.updateMatrix();const Y=Q.geometry.clone();Y.applyMatrix4(Q.matrix),Q.geometry=Y,Q.renderOrder=1/0,Q.position.set(0,0,0),Q.rotation.set(0,0,0),Q.scale.set(1,1,1),X.add(Q)}return X}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=G(P)),this.add(this.gizmo.rotate=G(w)),this.add(this.gizmo.scale=G(C)),this.add(this.picker.translate=G(R)),this.add(this.picker.rotate=G(y)),this.add(this.picker.scale=G(z)),this.add(this.helper.translate=G(E)),this.add(this.helper.rotate=G(S)),this.add(this.helper.scale=G(F)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){const n=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:$r;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let i=[];i=i.concat(this.picker[this.mode].children),i=i.concat(this.gizmo[this.mode].children),i=i.concat(this.helper[this.mode].children);for(let r=0;r<i.length;r++){const a=i[r];a.visible=!0,a.rotation.set(0,0,0),a.position.copy(this.worldPosition);let o;if(this.camera.isOrthographicCamera?o=(this.camera.top-this.camera.bottom)/this.camera.zoom:o=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),a.scale.set(1,1,1).multiplyScalar(o*this.size/4),a.tag==="helper"){a.visible=!1,a.name==="AXIS"?(a.visible=!!this.axis,this.axis==="X"&&(mt.setFromEuler(zr.set(0,0,0)),a.quaternion.copy(n).multiply(mt),Math.abs(at.copy(js).applyQuaternion(n).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Y"&&(mt.setFromEuler(zr.set(0,0,Math.PI/2)),a.quaternion.copy(n).multiply(mt),Math.abs(at.copy(Ci).applyQuaternion(n).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Z"&&(mt.setFromEuler(zr.set(0,Math.PI/2,0)),a.quaternion.copy(n).multiply(mt),Math.abs(at.copy(Zs).applyQuaternion(n).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="XYZE"&&(mt.setFromEuler(zr.set(0,Math.PI/2,0)),at.copy(this.rotationAxis),a.quaternion.setFromRotationMatrix(rc.lookAt(sc,at,Ci)),a.quaternion.multiply(mt),a.visible=this.dragging),this.axis==="E"&&(a.visible=!1)):a.name==="START"?(a.position.copy(this.worldPositionStart),a.visible=this.dragging):a.name==="END"?(a.position.copy(this.worldPosition),a.visible=this.dragging):a.name==="DELTA"?(a.position.copy(this.worldPositionStart),a.quaternion.copy(this.worldQuaternionStart),Bt.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),Bt.applyQuaternion(this.worldQuaternionStart.clone().invert()),a.scale.copy(Bt),a.visible=this.dragging):(a.quaternion.copy(n),this.dragging?a.position.copy(this.worldPositionStart):a.position.copy(this.worldPosition),this.axis&&(a.visible=this.axis.search(a.name)!==-1));continue}a.quaternion.copy(n),this.mode==="translate"||this.mode==="scale"?(a.name==="X"&&Math.abs(at.copy(js).applyQuaternion(n).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Y"&&Math.abs(at.copy(Ci).applyQuaternion(n).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Z"&&Math.abs(at.copy(Zs).applyQuaternion(n).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XY"&&Math.abs(at.copy(Zs).applyQuaternion(n).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="YZ"&&Math.abs(at.copy(js).applyQuaternion(n).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XZ"&&Math.abs(at.copy(Ci).applyQuaternion(n).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1)):this.mode==="rotate"&&(Br.copy(n),at.copy(this.eye).applyQuaternion(mt.copy(n).invert()),a.name.search("E")!==-1&&a.quaternion.setFromRotationMatrix(rc.lookAt(this.eye,sc,Ci)),a.name==="X"&&(mt.setFromAxisAngle(js,Math.atan2(-at.y,at.z)),mt.multiplyQuaternions(Br,mt),a.quaternion.copy(mt)),a.name==="Y"&&(mt.setFromAxisAngle(Ci,Math.atan2(at.x,at.z)),mt.multiplyQuaternions(Br,mt),a.quaternion.copy(mt)),a.name==="Z"&&(mt.setFromAxisAngle(Zs,Math.atan2(at.y,at.x)),mt.multiplyQuaternions(Br,mt),a.quaternion.copy(mt))),a.visible=a.visible&&(a.name.indexOf("X")===-1||this.showX),a.visible=a.visible&&(a.name.indexOf("Y")===-1||this.showY),a.visible=a.visible&&(a.name.indexOf("Z")===-1||this.showZ),a.visible=a.visible&&(a.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),a.material._color=a.material._color||a.material.color.clone(),a.material._opacity=a.material._opacity||a.material.opacity,a.material.color.copy(a.material._color),a.material.opacity=a.material._opacity,this.enabled&&this.axis&&(a.name===this.axis||this.axis.split("").some(function(l){return a.name===l}))&&(a.material.color.setHex(16776960),a.material.opacity=1)}super.updateMatrixWorld(e)}}class Xg extends ne{constructor(){super(new zi(1e5,1e5,2,2),new rn({visible:!1,wireframe:!0,side:Mn,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),kr.copy(js).applyQuaternion(t==="local"?this.worldQuaternion:$r),Hs.copy(Ci).applyQuaternion(t==="local"?this.worldQuaternion:$r),Vs.copy(Zs).applyQuaternion(t==="local"?this.worldQuaternion:$r),at.copy(Hs),this.mode){case"translate":case"scale":switch(this.axis){case"X":at.copy(this.eye).cross(kr),Rn.copy(kr).cross(at);break;case"Y":at.copy(this.eye).cross(Hs),Rn.copy(Hs).cross(at);break;case"Z":at.copy(this.eye).cross(Vs),Rn.copy(Vs).cross(at);break;case"XY":Rn.copy(Vs);break;case"YZ":Rn.copy(kr);break;case"XZ":at.copy(Vs),Rn.copy(Hs);break;case"XYZ":case"E":Rn.set(0,0,0);break}break;case"rotate":default:Rn.set(0,0,0)}Rn.length()===0?this.quaternion.copy(this.cameraQuaternion):(ac.lookAt(Bt.set(0,0,0),Rn,at),this.quaternion.setFromRotationMatrix(ac)),super.updateMatrixWorld(e)}}function oc(s,e){if(e===Kh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Bo||e===Lc){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Bo)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Yg extends Rs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new $g(t)}),this.register(function(t){return new Qg(t)}),this.register(function(t){return new o_(t)}),this.register(function(t){return new l_(t)}),this.register(function(t){return new d_(t)}),this.register(function(t){return new e_(t)}),this.register(function(t){return new t_(t)}),this.register(function(t){return new n_(t)}),this.register(function(t){return new i_(t)}),this.register(function(t){return new Zg(t)}),this.register(function(t){return new s_(t)}),this.register(function(t){return new Jg(t)}),this.register(function(t){return new a_(t)}),this.register(function(t){return new r_(t)}),this.register(function(t){return new Kg(t)}),this.register(function(t){return new c_(t)}),this.register(function(t){return new h_(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const d=er.extractUrlBase(e);a=er.resolveURL(d,this.path)}else a=er.extractUrlBase(e);this.manager.itemStart(e);const o=function(d){i?i(d):console.error(d),r.manager.itemError(e),r.manager.itemEnd(e)},l=new nh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(d){try{r.parse(d,a,function(c){t(c),r.manager.itemEnd(e)},o)}catch(c){o(c)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===oh){try{a[Ve.KHR_BINARY_GLTF]=new u_(e)}catch(h){i&&i(h);return}r=JSON.parse(a[Ve.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new T_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const h=this.pluginCallbacks[c](d);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let c=0;c<r.extensionsUsed.length;++c){const h=r.extensionsUsed[c],u=r.extensionsRequired||[];switch(h){case Ve.KHR_MATERIALS_UNLIT:a[h]=new jg;break;case Ve.KHR_DRACO_MESH_COMPRESSION:a[h]=new f_(r,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:a[h]=new p_;break;case Ve.KHR_MESH_QUANTIZATION:a[h]=new m_;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}d.setExtensions(a),d.setPlugins(o),d.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function qg(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Kg{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let d;const c=new Se(16777215);l.color!==void 0&&c.setRGB(l.color[0],l.color[1],l.color[2],Kt);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":d=new vl(c),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new dg(c),d.distance=h;break;case"spot":d=new og(c),d.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,d.angle=l.spot.outerConeAngle,d.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return d.position.set(0,0,0),d.decay=2,Kn(d,l),l.intensity!==void 0&&(d.intensity=l.intensity),d.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(d),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class jg{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return rn}extendParams(e,t,n){const i=[];e.color=new Se(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Kt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(i)}}class Zg{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class $g{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(o,o)}return Promise.all(r)}}class Qg{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Jg{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class e_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Se(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Kt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Lt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class t_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class n_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Se().setRGB(o[0],o[1],o[2],Kt),Promise.all(r)}}class i_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class s_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Se().setRGB(o[0],o[1],o[2],Kt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Lt)),Promise.all(r)}}class r_{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class a_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Nn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class o_{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class l_{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const d=n.options.manager.getHandler(o.uri);d!==null&&(l=d)}return this.detectSupport().then(function(d){if(d)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class d_{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const d=n.options.manager.getHandler(o.uri);d!==null&&(l=d)}return this.detectSupport().then(function(d){if(d)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class c_{constructor(e){this.name=Ve.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,d=i.byteLength||0,c=i.count,h=i.byteStride,u=new Uint8Array(o,l,d);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(c,h,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(c*h);return a.decodeGltfBuffer(new Uint8Array(f),c,h,u,i.mode,i.filter),f})})}else return null}}class h_{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const d of i.primitives)if(d.mode!==cn.TRIANGLES&&d.mode!==cn.TRIANGLE_STRIP&&d.mode!==cn.TRIANGLE_FAN&&d.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const d in a)o.push(this.parser.getDependency("accessor",a[d]).then(c=>(l[d]=c,l[d])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(d=>{const c=d.pop(),h=c.isGroup?c.children:[c],u=d[0].count,f=[];for(const v of h){const g=new Ie,m=new A,p=new Be,x=new A(1,1,1),b=new Hv(v.geometry,v.material,u);for(let _=0;_<u;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&x.fromBufferAttribute(l.SCALE,_),b.setMatrixAt(_,g.compose(m,p,x));for(const _ in l)if(_==="_COLOR_0"){const P=l[_];b.instanceColor=new Vo(P.array,P.itemSize,P.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&v.geometry.setAttribute(_,l[_]);ot.prototype.copy.call(b,v),this.parser.assignFinalMaterial(b),f.push(b)}return c.isGroup?(c.clear(),c.add(...f),c):f[0]}))}}const oh="glTF",Gs=12,lc={JSON:1313821514,BIN:5130562};class u_{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Gs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==oh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Gs,r=new DataView(e,Gs);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===lc.JSON){const d=new Uint8Array(e,Gs+a,o);this.content=n.decode(d)}else if(l===lc.BIN){const d=Gs+a;this.body=e.slice(d,d+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class f_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},d={};for(const c in a){const h=Yo[c]||c.toLowerCase();o[h]=a[c]}for(const c in e.attributes){const h=Yo[c]||c.toLowerCase();if(a[c]!==void 0){const u=n.accessors[e.attributes[c]],f=hs[u.componentType];d[h]=f.name,l[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(c){return new Promise(function(h,u){i.decodeDracoFile(c,function(f){for(const v in f.attributes){const g=f.attributes[v],m=l[v];m!==void 0&&(g.normalized=m)}h(f)},o,d,Kt,u)})})}}class p_{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class m_{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}}class lh extends ar{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,d=o*3,c=i-t,h=(n-t)/c,u=h*h,f=u*h,v=e*d,g=v-d,m=-2*f+3*u,p=f-u,x=1-m,b=p-u+h;for(let _=0;_!==o;_++){const P=a[g+_+o],R=a[g+_+l]*c,E=a[v+_+o],w=a[v+_]*c;r[_]=x*P+b*R+m*E+p*w}return r}}const v_=new Be;class g_ extends lh{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return v_.fromArray(r).normalize().toArray(r),r}}const cn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},hs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dc={9728:Yt,9729:sn,9984:Sc,9985:Wr,9986:Ys,9987:Zn},cc={33071:vi,33648:ea,10497:ms},ja={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yo={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},__={CUBICSPLINE:void 0,LINEAR:ir,STEP:nr},Za={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function x_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new jn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ln})),s.DefaultMaterial}function Ri(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Kn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function y_(s,e,t){let n=!1,i=!1,r=!1;for(let d=0,c=e.length;d<c;d++){const h=e[d];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let d=0,c=e.length;d<c;d++){const h=e[d];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(u)}if(i){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(u)}if(r){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(d){const c=d[0],h=d[1],u=d[2];return n&&(s.morphAttributes.position=c),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function b_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function M_(s){let e;const t=s.extensions&&s.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$a(t.attributes):e=s.indices+":"+$a(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+$a(s.targets[n]);return e}function $a(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function qo(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function S_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const E_=new Ie;class T_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new sg(this.options.manager):this.textureLoader=new hg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Ri(r,o,i),Kn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[d,c]of a.children.entries())r(c,o.children[d])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(er.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=ja[i.type],o=hs[i.componentType],l=i.normalized===!0,d=new o(i.count*a);return Promise.resolve(new qt(d,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=ja[i.type],d=hs[i.componentType],c=d.BYTES_PER_ELEMENT,h=c*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,v=i.normalized===!0;let g,m;if(f&&f!==h){const p=Math.floor(u/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=t.cache.get(x);b||(g=new d(o,p*f,i.count*f/c),b=new Uv(g,f/c),t.cache.add(x,b)),m=new cl(b,l,u%f/c,v)}else o===null?g=new d(i.count*l):g=new d(o,u,i.count*l),m=new qt(g,l,v);if(i.sparse!==void 0){const p=ja.SCALAR,x=hs[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,P=new x(a[1],b,i.sparse.count*p),R=new d(a[2],_,i.sparse.count*l);o!==null&&(m=new qt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,w=P.length;E<w;E++){const S=P[E];if(m.setX(S,R[E*l]),l>=2&&m.setY(S,R[E*l+1]),l>=3&&m.setZ(S,R[E*l+2]),l>=4&&m.setW(S,R[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=v}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const d=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=a.name||o.name||"",c.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(c.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return c.magFilter=dc[u.magFilter]||sn,c.minFilter=dc[u.minFilter]||Zn,c.wrapS=cc[u.wrapS]||ms,c.wrapT=cc[u.wrapT]||ms,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==Yt&&c.minFilter!==sn,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[l]=d,d}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",d=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){d=!0;const u=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const c=Promise.resolve(l).then(function(h){return new Promise(function(u,f){let v=u;t.isImageBitmapLoader===!0&&(v=function(g){const m=new Ct(g);m.needsUpdate=!0,u(m)}),t.load(er.resolveURL(h,r.path),v,void 0,f)})}).then(function(h){return d===!0&&o.revokeObjectURL(l),Kn(h,a),h.userData.mimeType=a.mimeType||S_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=c,c}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ve.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Jc,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Bi,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return jn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},d=[];if(l[Ve.KHR_MATERIALS_UNLIT]){const h=i[Ve.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),d.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Se(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Kt),o.opacity=u[3]}h.baseColorTexture!==void 0&&d.push(t.assignTexture(o,"map",h.baseColorTexture,Lt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(d.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),d.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),d.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Mn);const c=r.alphaMode||Za.OPAQUE;if(c===Za.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,c===Za.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==rn&&(d.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==rn&&(d.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==rn){const h=r.emissiveFactor;o.emissive=new Se().setRGB(h[0],h[1],h[2],Kt)}return r.emissiveTexture!==void 0&&a!==rn&&d.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(d).then(function(){const h=new a(o);return r.name&&(h.name=r.name),Kn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ri(i,h,r),h})}createUniqueName(e){const t=it.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return hc(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const d=e[o],c=M_(d),h=i[c];if(h)a.push(h.promise);else{let u;d.extensions&&d.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?u=r(d):u=hc(new bt,d,t),i[c]={primitive:d,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,d=a.length;l<d;l++){const c=a[l].material===void 0?x_(this.cache):this.getDependency("material",a[l].material);o.push(c)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const d=l.slice(0,l.length-1),c=l[l.length-1],h=[];for(let f=0,v=c.length;f<v;f++){const g=c[f],m=a[f];let p;const x=d[f];if(m.mode===cn.TRIANGLES||m.mode===cn.TRIANGLE_STRIP||m.mode===cn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new zv(g,x):new ne(g,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===cn.TRIANGLE_STRIP?p.geometry=oc(p.geometry,Lc):m.mode===cn.TRIANGLE_FAN&&(p.geometry=oc(p.geometry,Bo));else if(m.mode===cn.LINES)p=new ul(g,x);else if(m.mode===cn.LINE_STRIP)p=new nn(g,x);else if(m.mode===cn.LINE_LOOP)p=new Vv(g,x);else if(m.mode===cn.POINTS)p=new Gv(g,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&b_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Kn(p,r),m.extensions&&Ri(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,v=h.length;f<v;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ri(i,h[0],r),h[0];const u=new fn;r.extensions&&Ri(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,v=h.length;f<v;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(He.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ol(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Kn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let d=0,c=a.length;d<c;d++){const h=a[d];if(h){o.push(h);const u=new Ie;r!==null&&u.fromArray(r.array,d*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[d])}return new hl(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],d=[],c=[];for(let h=0,u=i.channels.length;h<u;h++){const f=i.channels[h],v=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[v.input]:v.input,x=i.parameters!==void 0?i.parameters[v.output]:v.output;g.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),d.push(v),c.push(g))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(d),Promise.all(c)]).then(function(h){const u=h[0],f=h[1],v=h[2],g=h[3],m=h[4],p=[];for(let x=0,b=u.length;x<b;x++){const _=u[x],P=f[x],R=v[x],E=g[x],w=m[x];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const S=n._createAnimationTracks(_,P,R,E,w);if(S)for(let y=0;y<S.length;y++)p.push(S[y])}return new $v(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,d=i.weights.length;l<d;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let d=0,c=o.length;d<c;d++)a.push(n.getDependency("node",o[d]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(d){const c=d[0],h=d[1],u=d[2];u!==null&&c.traverse(function(f){f.isSkinnedMesh&&f.bind(u,E_)});for(let f=0,v=h.length;f<v;f++)c.add(h[f]);return c})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(d){return i._getNodeRef(i.cameraCache,r.camera,d)})),i._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(e)}).forEach(function(d){o.push(d)}),this.nodeCache[e]=Promise.all(o).then(function(d){let c;if(r.isBone===!0?c=new $c:d.length>1?c=new fn:d.length===1?c=d[0]:c=new ot,c!==d[0])for(let h=0,u=d.length;h<u;h++)c.add(d[h]);if(r.name&&(c.userData.name=r.name,c.name=a),Kn(c,r),r.extensions&&Ri(n,c,r),r.matrix!==void 0){const h=new Ie;h.fromArray(r.matrix),c.applyMatrix4(h)}else r.translation!==void 0&&c.position.fromArray(r.translation),r.rotation!==void 0&&c.quaternion.fromArray(r.rotation),r.scale!==void 0&&c.scale.fromArray(r.scale);return i.associations.has(c)||i.associations.set(c,{}),i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new fn;n.name&&(r.name=i.createUniqueName(n.name)),Kn(r,n),n.extensions&&Ri(t,r,n);const a=n.nodes||[],o=[];for(let l=0,d=a.length;l<d;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let c=0,h=l.length;c<h;c++)r.add(l[c]);const d=c=>{const h=new Map;for(const[u,f]of i.associations)(u instanceof On||u instanceof Ct)&&h.set(u,f);return c.traverse(u=>{const f=i.associations.get(u);f!=null&&h.set(u,f)}),h};return i.associations=d(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];hi[r.path]===hi.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let d;switch(hi[r.path]){case hi.weights:d=bs;break;case hi.rotation:d=Ms;break;case hi.position:case hi.scale:d=Ss;break;default:switch(n.itemSize){case 1:d=bs;break;case 2:case 3:default:d=Ss;break}break}const c=i.interpolation!==void 0?__[i.interpolation]:ir,h=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){const v=new d(l[u]+"."+hi[r.path],t.array,h,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),a.push(v)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=qo(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Ms?g_:lh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function A_(s,e,t){const n=e.attributes,i=new pn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,d=o.max;if(l!==void 0&&d!==void 0){if(i.set(new A(l[0],l[1],l[2]),new A(d[0],d[1],d[2])),o.normalized){const c=qo(hs[o.componentType]);i.min.multiplyScalar(c),i.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new A,l=new A;for(let d=0,c=r.length;d<c;d++){const h=r[d];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,v=u.max;if(f!==void 0&&v!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(v[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(v[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(v[2]))),u.normalized){const g=qo(hs[u.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Dn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function hc(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=Yo[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Ge.workingColorSpace!==Kt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ge.workingColorSpace}" not supported.`),Kn(s,e),A_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?y_(s,e.targets,t):s})}class w_{constructor(e){this.scene=e,this.loader=new Yg,this.modelRoot=null,this.skeletonHelper=null,this.bones={},this.allBones=[],this.restTransforms=new Map,this.restWorldPositions={},this.restWorldQuaternions={},this.floorY=0,this.batRoot=null,this.batPivot=null,this.batSide="right",this.batDefaultTransform={px:.01,py:.132,pz:.055,rx:5,ry:-88,rz:67},this.batTransform={...this.batDefaultTransform}}async loadFromUrl(e){const t=await this.loader.loadAsync(e);return this._setupModel(t)}async loadFromFile(e){const t=URL.createObjectURL(e);try{const n=await this.loader.loadAsync(t);return this._setupModel(n)}finally{URL.revokeObjectURL(t)}}_setupModel(e){this.modelRoot&&this.scene.remove(this.modelRoot),this.skeletonHelper&&(this.scene.remove(this.skeletonHelper),this.skeletonHelper=null);const t=e.scene;t.updateMatrixWorld(!0),t.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0,u.material&&(u.material.side=Ln))});const n=new pn().setFromObject(t),i=new A;n.getSize(i);const o=1.75/Math.max(i.y,.001),l=new fn;l.name="CharacterWrapper",t.scale.multiplyScalar(o),l.add(t),l.updateMatrixWorld(!0);const d=new pn().setFromObject(l),c=new A;d.getCenter(c),t.position.x-=c.x,t.position.z-=c.z,t.position.y-=d.min.y,this.scene.add(l),this.modelRoot=l,l.updateMatrixWorld(!0),this.allBones=[];const h=new Set;l.traverse(u=>{u.isBone&&!h.has(u)&&(h.add(u),this.allBones.push(u))}),this.restTransforms.clear();for(const u of this.allBones)this.restTransforms.set(u.uuid,{position:u.position.clone(),quaternion:u.quaternion.clone()});this.bones=this._detectHumanoidBones(this.allBones),this.restWorldPositions={},this.restWorldQuaternions={};for(const[u,f]of Object.entries(this.bones))f&&(this.restWorldPositions[u]=f.getWorldPosition(new A),this.restWorldQuaternions[u]=f.getWorldQuaternion(new Be));return this.skeletonHelper=new bg(l),this.skeletonHelper.visible=!1,this.skeletonHelper.material.linewidth=2,this.scene.add(this.skeletonHelper),{boneCount:this.allBones.length,detected:Object.keys(this.bones).filter(u=>!!this.bones[u])}}_detectHumanoidBones(e){const t=n=>{for(const i of n){const r=typeof i=="string"?new RegExp(`^${i}$`,"i"):i,a=e.find(o=>r.test(o.name));if(a)return a}return null};return{hips:t([/^Root(_\d+)?$/i,/mixamorig:?Hips(_\d+)?$/i,/hips/i,/pelvis/i]),spine:t([/^spine(_\d+)?$/i,/mixamorig:?Spine(_\d+)?$/i,/spine0?1/i]),chest:t([/^spine\.001(_\d+)?$/i,/mixamorig:?Spine2(_\d+)?$/i,/mixamorig:?Spine1(_\d+)?$/i,/chest/i,/spine0?2/i,/upper.?chest/i]),neck:t([/upper.?neck/i,/mixamorig:?Neck(_\d+)?$/i,/neck/i]),head:t([/^Head(_\d+)?$/i,/mixamorig:?Head(_\d+)?$/i,/\bhead\b/i]),thighL:t([/^thigh\.L/i,/mixamorig:?LeftUpLeg(_\d+)?$/i,/left.?up.?leg/i,/thigh_l/i]),shinL:t([/^shin\.L/i,/mixamorig:?LeftLeg(_\d+)?$/i,/left.?leg(_\d+)?$/i,/calf_l/i,/shin_l/i]),footL:t([/^foot\.L/i,/mixamorig:?LeftFoot(_\d+)?$/i,/left.?foot/i,/foot_l/i]),toeL:t([/^toe\.L/i,/mixamorig:?LeftToeBase(_\d+)?$/i,/left.?toe/i,/toe_l/i]),thighR:t([/^thigh\.R/i,/mixamorig:?RightUpLeg(_\d+)?$/i,/right.?up.?leg/i,/thigh_r/i]),shinR:t([/^shin\.R/i,/mixamorig:?RightLeg(_\d+)?$/i,/right.?leg(_\d+)?$/i,/calf_r/i,/shin_r/i]),footR:t([/^foot\.R/i,/mixamorig:?RightFoot(_\d+)?$/i,/right.?foot/i,/foot_r/i]),toeR:t([/^toe\.R/i,/mixamorig:?RightToeBase(_\d+)?$/i,/right.?toe/i,/toe_r/i]),upperArmL:t([/^upper_arm\.L/i,/mixamorig:?LeftArm(_\d+)?$/i,/left.?arm(_\d+)?$/i,/upperarm_l/i]),forearmL:t([/^forearm\.L/i,/mixamorig:?LeftForeArm(_\d+)?$/i,/left.?fore.?arm/i,/lowerarm_l/i]),handL:t([/^hand\.L/i,/mixamorig:?LeftHand(_\d+)?$/i,/left.?hand(_\d+)?$/i,/hand_l/i]),upperArmR:t([/^upper_arm\.R/i,/mixamorig:?RightArm(_\d+)?$/i,/right.?arm(_\d+)?$/i,/upperarm_r/i]),forearmR:t([/^forearm\.R/i,/mixamorig:?RightForeArm(_\d+)?$/i,/right.?fore.?arm/i,/lowerarm_r/i]),handR:t([/^hand\.R/i,/mixamorig:?RightHand(_\d+)?$/i,/right.?hand(_\d+)?$/i,/hand_r/i])}}resetAllBonesToRest(){for(const e of this.allBones){const t=this.restTransforms.get(e.uuid);t&&(e.position.copy(t.position),e.quaternion.copy(t.quaternion))}this.modelRoot&&this.modelRoot.updateMatrixWorld(!0)}setSkeletonVisible(e){this.skeletonHelper&&(this.skeletonHelper.visible=e)}async loadAndAttachBat(e="/table_tennis_bat.glb",t="right"){const i=(await this.loader.loadAsync(e)).scene;i.traverse(f=>{f.isMesh&&(f.castShadow=!0,f.receiveShadow=!0)}),i.updateMatrixWorld(!0);const r=new pn().setFromObject(i),a=new A;r.getSize(a);const d=.26/Math.max(a.x,a.y,a.z,.001),c=new A;r.getCenter(c);const h=new A(c.x,c.y,r.min.z+a.z*.78),u=new fn;u.name="TableTennisBatNormalized",i.scale.setScalar(d),i.position.copy(h).multiplyScalar(-d),u.add(i),this.batRoot=u,this.batPivot=new fn,this.batPivot.name="TableTennisBatPivot",this.batPivot.add(this.batRoot),this.attachBatToHand(t)}attachBatToHand(e="right"){if(this.batSide=e,!this.batPivot)return;if(this.batPivot.parent&&this.batPivot.parent.remove(this.batPivot),e==="none"){this.batPivot.visible=!1;return}const t=e==="left"?this.bones.handL:this.bones.handR;if(!t)return;t.updateMatrixWorld(!0);const n=t.getWorldScale(new A);this.batPivot.scale.set(1/Math.max(n.x,1e-4),1/Math.max(n.y,1e-4),1/Math.max(n.z,1e-4)),this.applyBatTransform(),this.batPivot.visible=!0,t.add(this.batPivot)}applyBatTransform(){if(!this.batPivot||this.batSide==="none")return;const e=this.batSide==="left"?-1:1,t=this.batTransform;this.batPivot.position.set(t.px*e*this.batPivot.scale.x,t.py*this.batPivot.scale.y,t.pz*this.batPivot.scale.z),this.batPivot.rotation.set(He.degToRad(t.rx),He.degToRad(t.ry*e),He.degToRad(t.rz*e))}setBatTransform(e){Object.assign(this.batTransform,e),this.applyBatTransform()}resetBatTransform(){return this.batTransform={...this.batDefaultTransform},this.applyBatTransform(),this.batTransform}applyBatGripPose(){if(this.batSide==="none")return;const e=this.batSide==="left"?"LeftHand":"RightHand",t=this.batSide==="left"?-1:1,n=(i,r,a=0,o=0)=>{const l=this.allBones.find(c=>c.name.includes(e+i));if(!l)return;const d=new Be().setFromEuler(new Nt(He.degToRad(r),He.degToRad(a*t),He.degToRad(o*t),"XYZ"));l.quaternion.multiply(d)};for(const i of["Middle","Ring","Pinky"])n(`${i}1`,72),n(`${i}2`,88),n(`${i}3`,68);n("Index1",14,0,-10),n("Index2",12),n("Index3",8),n("Thumb1",18,22,-18),n("Thumb2",12,10,-10),n("Thumb3",10)}}const uc=new A,Qa=new A,I_=new A,Xn=new Be,Hr=new Be,R_=new Be,ui=new Nt;class P_{constructor(e){this.rig=e,this.footPinning=!0,this.smartBodyFollow=!0,this.targets={},this.restTargets={},this.floorFootY=0}initFromRig(){const e=this.rig.bones,t=this.rig.restWorldPositions;this.targets={},this.restTargets={};const n=(i,r,a,o,l="main")=>{const d=o?o.clone():new A;this.targets[i]={id:i,label:r,color:a,group:l,position:d.clone(),rotation:new Nt(0,0,0,"XYZ")},this.restTargets[i]={position:d.clone(),rotation:new Nt(0,0,0,"XYZ")}};if(e.hips&&n("hips","Bacino","#f5a623",t.hips),e.head){const i=t.head.clone().add(new A(0,.05,.45));n("head","Testa","#a78bfa",i)}e.footL&&(this.floorFootY=Math.min(t.footL.y,t.footR?t.footR.y:t.footL.y),n("footL","Piede SX","#4cc38a",t.footL)),e.footR&&n("footR","Piede DX","#38bdf8",t.footR),e.handL&&n("handL","Mano SX","#4cc38a",t.handL),e.handR&&n("handR","Mano DX","#38bdf8",t.handR),e.shinL&&n("poleKneeL","Ginocchio SX","#2d8a5e",t.shinL.clone().add(new A(0,0,.45)),"pole"),e.shinR&&n("poleKneeR","Ginocchio DX","#257aa3",t.shinR.clone().add(new A(0,0,.45)),"pole")}resetAllTargets(){for(const e of Object.keys(this.targets)){const t=this.restTargets[e];t&&(this.targets[e].position.copy(t.position),this.targets[e].rotation.copy(t.rotation))}this.solve()}resetTarget(e){const t=this.targets[e],n=this.restTargets[e];t&&n&&(t.position.copy(n.position),t.rotation.copy(n.rotation),this.solve())}solve(){const e=this.rig.bones;if(!e.hips)return;this.footPinning&&(this.targets.footL&&(this.targets.footL.position.y=Math.max(this.targets.footL.position.y,this.floorFootY)),this.targets.footR&&(this.targets.footR.position.y=Math.max(this.targets.footR.position.y,this.floorFootY))),this.rig.resetAllBonesToRest();const t=this.targets.hips,n=this.restTargets.hips,i=new A;if(t&&n&&i.copy(t.position).sub(n.position),this.smartBodyFollow){const r=this._computeSmartReachOffset();if(i.add(r.hipsShift),e.spine&&e.chest){const a=new Nt(r.torsoPitch,r.torsoYaw,r.torsoRoll,"XYZ");Xn.setFromEuler(a);const o=new Be().slerpQuaternions(new Be,Xn,.45),l=new Be().slerpQuaternions(new Be,Xn,.55);this._applyWorldRotationOffset(e.spine,o),e.spine.updateMatrixWorld(!0),this._applyWorldRotationOffset(e.chest,l),e.chest.updateMatrixWorld(!0)}}if(e.hips.parent&&i.lengthSq()>1e-7){const r=e.hips.parent.getWorldQuaternion(Xn).invert(),a=e.hips.parent.getWorldScale(Qa),o=i.clone().applyQuaternion(r).divide(a);e.hips.position.add(o)}if(t&&(Xn.setFromEuler(t.rotation),this._applyWorldRotationOffset(e.hips,Xn)),e.hips.updateMatrixWorld(!0),e.head&&this.targets.head&&this._solveHeadLookAt(e.neck,e.head,this.targets.head),e.thighL&&e.shinL&&e.footL&&this.targets.footL&&this.targets.poleKneeL&&(this._solveTwoBoneIK(e.thighL,e.shinL,e.footL,this.targets.footL.position,this.targets.poleKneeL.position),this._solveSmartFootOrientation(e.footL,e.thighL,e.shinL,"footL")),e.thighR&&e.shinR&&e.footR&&this.targets.footR&&this.targets.poleKneeR&&(this._solveTwoBoneIK(e.thighR,e.shinR,e.footR,this.targets.footR.position,this.targets.poleKneeR.position),this._solveSmartFootOrientation(e.footR,e.thighR,e.shinR,"footR")),e.upperArmL&&e.forearmL&&e.handL&&this.targets.handL){const r=this._computeAutoElbowPole(e.upperArmL,this.targets.handL.position,1);this._solveTwoBoneIK(e.upperArmL,e.forearmL,e.handL,this.targets.handL.position,r),this._setBoneWorldOrientationFromRest(e.handL,"handL",this.targets.handL.rotation)}if(e.upperArmR&&e.forearmR&&e.handR&&this.targets.handR){const r=this._computeAutoElbowPole(e.upperArmR,this.targets.handR.position,-1);this._solveTwoBoneIK(e.upperArmR,e.forearmR,e.handR,this.targets.handR.position,r),this._setBoneWorldOrientationFromRest(e.handR,"handR",this.targets.handR.rotation)}this.rig.applyBatGripPose()}_computeAutoElbowPole(e,t,n){return e.getWorldPosition(new A).clone().lerp(t,.5).add(new A(n*.22,-.15,-.45))}_computeSmartReachOffset(){let e=0,t=0,n=0;const i=new A,r=(c,h,u)=>{const f=this.targets[c],v=this.restTargets[c],g=this.rig.restWorldPositions[h];if(!f||!v||!g)return;const m=f.position.clone().sub(v.position);e+=He.clamp(m.z*.45*u,-.45,.45),m.y<-.15&&(t+=He.clamp(-m.y*.35,0,.35));const p=f.position.distanceTo(g);if(p>.65){const x=(p-.65)*.28,b=f.position.clone().sub(g).normalize();i.addScaledVector(b,Math.min(x,.14))}};r("handL","upperArmL",-1),r("handR","upperArmR",1);const a=this.targets.footL,o=this.targets.footR,l=this.restTargets.footL,d=this.restTargets.footR;if(a&&o&&l&&d){const c=.5*(a.position.x-l.position.x+(o.position.x-d.position.x)),h=.5*(a.position.z-l.position.z+(o.position.z-d.position.z));i.x+=c*.45,i.z+=h*.45}return{torsoYaw:e,torsoPitch:t,torsoRoll:n,hipsShift:i}}_solveHeadLookAt(e,t,n){const i=t.getWorldPosition(uc),r=Qa.copy(n.position).sub(i);if(r.lengthSq()<1e-5)return;r.normalize();const a=I_.set(0,0,1),o=Xn.setFromUnitVectors(a,r);if(ui.setFromQuaternion(o,"YXZ"),ui.y=He.clamp(ui.y,-1.1,1.1),ui.x=He.clamp(ui.x,-.75,.75),ui.z=He.clamp(ui.z,-.4,.4),o.setFromEuler(ui),Hr.setFromEuler(n.rotation),o.multiply(Hr),e){const d=new Be().slerpQuaternions(new Be,o,.35);this._applyWorldRotationOffset(e,d),e.updateMatrixWorld(!0)}const l=new Be().slerpQuaternions(new Be,o,.65);this._applyWorldRotationOffset(t,l),t.updateMatrixWorld(!0)}_solveTwoBoneIK(e,t,n,i,r){e.updateMatrixWorld(!0);const a=e.getWorldPosition(new A),o=t.getWorldPosition(new A),l=n.getWorldPosition(new A),d=a.distanceTo(o),c=o.distanceTo(l);if(d<1e-5||c<1e-5)return;const h=i.clone().sub(a),u=(d+c)*.999,f=Math.max(Math.abs(d-c)*1.01,.01),v=He.clamp(h.length(),f,u),g=h.lengthSq()>1e-8?h.normalize():new A(0,-1,0),m=He.clamp((d*d+v*v-c*c)/(2*d*v),-1,1),p=Math.acos(m),x=r.clone().sub(a),b=x.sub(g.clone().multiplyScalar(x.dot(g)));b.lengthSq()<1e-6&&(b.set(0,0,1),b.sub(g.clone().multiplyScalar(b.dot(g))),b.lengthSq()<1e-6&&b.set(1,0,0)),b.normalize();const _=a.clone().addScaledVector(g,d*Math.cos(p)).addScaledVector(b,d*Math.sin(p)),P=o.clone().sub(a).normalize(),R=_.clone().sub(a).normalize(),E=new Be().setFromUnitVectors(P,R);this._applyWorldRotationOffset(e,E),e.updateMatrixWorld(!0);const w=t.getWorldPosition(new A),y=n.getWorldPosition(new A).clone().sub(w).normalize(),C=i.clone().sub(w).normalize(),z=new Be().setFromUnitVectors(y,C);this._applyWorldRotationOffset(t,z),t.updateMatrixWorld(!0)}_applyWorldRotationOffset(e,t){if(!e.parent){e.quaternion.premultiply(t);return}const n=e.parent.getWorldQuaternion(R_).invert(),i=e.getWorldQuaternion(new Be),r=t.clone().multiply(i);e.quaternion.copy(n.multiply(r))}_setBoneWorldOrientationFromRest(e,t,n){const i=this.rig.restWorldQuaternions[t];if(!i||!e.parent)return;const a=Xn.setFromEuler(n).multiply(i),o=e.parent.getWorldQuaternion(Hr).invert();e.quaternion.copy(o.multiply(a)),e.updateMatrixWorld(!0)}_solveSmartFootOrientation(e,t,n,i){const r=this.rig.restWorldQuaternions[i],a=this.targets[i];if(!r||!e.parent||!a)return;const o=t.getWorldPosition(uc),l=n.getWorldPosition(Qa),d=l.x-o.x,c=l.z-o.z;let h=0;d*d+c*c>1e-4&&(h=Math.atan2(d,c),h=He.clamp(h,-.75,.75));const u=new Be().setFromAxisAngle(new A(0,1,0),h),v=Xn.setFromEuler(a.rotation).multiply(u).multiply(r),g=e.parent.getWorldQuaternion(Hr).invert();e.quaternion.copy(g.multiply(v)),e.updateMatrixWorld(!0)}capturePose(){const e={};for(const[t,n]of Object.entries(this.targets))e[t]={px:n.position.x,py:n.position.y,pz:n.position.z,rx:n.rotation.x,ry:n.rotation.y,rz:n.rotation.z};return e}applyPose(e){for(const[t,n]of Object.entries(e)){const i=this.targets[t];!i||!n||(n.px!==void 0&&(i.position.x=n.px),n.py!==void 0&&(i.position.y=n.py),n.pz!==void 0&&(i.position.z=n.pz),n.rx!==void 0&&(i.rotation.x=n.rx),n.ry!==void 0&&(i.rotation.y=n.ry),n.rz!==void 0&&(i.rotation.z=n.rz))}this.solve()}}class C_{constructor(e,t){this.scene=e,this.ik=t,this.group=new fn,this.group.name="IKGizmosGroup",this.scene.add(this.group),this.handleMeshes={},this.poleLines=[],this.selectedId=null;const n=new bt,i=new Bi({color:6333946,transparent:!0,opacity:.75});this.motionPathLine=new nn(n,i),this.motionPathLine.visible=!0,this.scene.add(this.motionPathLine)}rebuild(){for(;this.group.children.length>0;){const t=this.group.children[0];this.group.remove(t)}this.handleMeshes={},this.poleLines=[];for(const[t,n]of Object.entries(this.ik.targets)){const i=n.group==="pole";let r;t==="hips"?(r=new mi(.16,.016,10,28),r.rotateX(Math.PI/2)):t==="chest"?r=new Di(.065,0):t.startsWith("foot")?r=new ft(.11,.04,.18):i?r=new ys(.032,12,12):r=new ys(.048,16,16);const a=new rn({color:new Se(n.color),transparent:!0,opacity:i?.55:.85,depthTest:!1}),o=new ne(r,a);o.renderOrder=999,o.userData={ikId:t,baseColor:n.color,isPole:i},o.position.copy(n.position),o.rotation.copy(n.rotation),this.group.add(o),this.handleMeshes[t]=o}const e=[["poleKneeL","shinL"],["poleKneeR","shinR"],["poleElbowL","forearmL"],["poleElbowR","forearmR"]];for(const[t,n]of e)if(this.handleMeshes[t]&&this.ik.rig.bones[n]){const i=new bt().setFromPoints([new A,new A]),r=new Wv({color:8950440,dashSize:.03,gapSize:.02,transparent:!0,opacity:.5,depthTest:!1}),a=new nn(i,r);a.renderOrder=998,this.group.add(a),this.poleLines.push({line:a,poleId:t,boneKey:n})}}select(e){this.selectedId=e;for(const[t,n]of Object.entries(this.handleMeshes)){const i=t===e;n.scale.setScalar(i?1.25:1),n.material.color.set(i?"#ffffff":n.userData.baseColor),n.material.opacity=i?1:n.userData.isPole?.55:.82}}syncFromSolver(){for(const[e,t]of Object.entries(this.handleMeshes)){const n=this.ik.targets[e];n&&(t.position.copy(n.position),t.rotation.copy(n.rotation))}for(const e of this.poleLines){const t=this.ik.targets[e.poleId],n=this.ik.rig.bones[e.boneKey];if(!t||!n)continue;const i=n.getWorldPosition(new A),r=e.line.geometry.attributes.position;r.setXYZ(0,t.position.x,t.position.y,t.position.z),r.setXYZ(1,i.x,i.y,i.z),r.needsUpdate=!0,e.line.computeLineDistances()}}updateMotionPath(e,t=!0){if(!t||!e||e.length<2){this.motionPathLine.visible=!1;return}this.motionPathLine.geometry.setFromPoints(e),this.motionPathLine.visible=!0}getPickableMeshes(){return Object.values(this.handleMeshes)}}const Ws=["px","py","pz","rx","ry","rz"];function O_(s,e,t){const n=e.frame-s.frame;if(n<=0)return s.value;const i=s.frame,r=s.value,a=e.frame,o=e.value;let l=i+(s.handleOut?s.handleOut.df:n*.35),d=r+(s.handleOut?s.handleOut.dv:0),c=a+(e.handleIn?e.handleIn.df:-n*.35),h=o+(e.handleIn?e.handleIn.dv:0);l=Math.min(Math.max(l,i),a),c=Math.max(Math.min(c,a),i);let u=0,f=1,v=(t-i)/n;for(let m=0;m<16;m++){const p=1-v,x=p*p*p*i+3*p*p*v*l+3*p*v*v*c+v*v*v*a;if(Math.abs(x-t)<1e-4)break;x<t?u=v:f=v,v=.5*(u+f)}const g=1-v;return g*g*g*r+3*g*g*v*d+3*g*v*v*h+v*v*v*o}class L_{constructor(){this.fps=30,this.totalFrames=90,this.currentFrame=0,this.isPlaying=!1,this.loop=!0,this.autoKey=!1,this.tracks={}}clear(){this.tracks={}}_ensureChannel(e,t){return this.tracks[e]||(this.tracks[e]={}),this.tracks[e][t]||(this.tracks[e][t]=[]),this.tracks[e][t]}setTargetKeyframe(e,t,n=this.currentFrame,i="bezier"){const r=Math.round(n),a={px:t.position.x,py:t.position.y,pz:t.position.z,rx:t.rotation.x,ry:t.rotation.y,rz:t.rotation.z};for(const o of Ws)this.setChannelKeyframe(e,o,r,a[o],i)}setFullPoseKeyframe(e,t=this.currentFrame,n="bezier"){for(const[i,r]of Object.entries(e))this.setTargetKeyframe(i,r,t,n)}setChannelKeyframe(e,t,n,i,r="bezier"){const a=this._ensureChannel(e,t),o=a.find(l=>l.frame===n);if(o)o.value=i,r&&(o.interp=r);else{const l={frame:n,value:i,interp:r,handleIn:{df:-6,dv:0},handleOut:{df:6,dv:0}};a.push(l),a.sort((d,c)=>d.frame-c.frame)}this._recomputeAutoHandles(a)}_recomputeAutoHandles(e){for(let t=0;t<e.length;t++){const n=e[t];if(n.customHandles)continue;const i=e[t-1],r=e[t+1];if(n.interp==="easeIn"){const a=r?(r.frame-n.frame)*.45:6;n.handleOut={df:a,dv:0},n.handleIn={df:i?-(n.frame-i.frame)*.15:-4,dv:0}}else if(n.interp==="easeOut"){const a=i?(n.frame-i.frame)*.45:6;n.handleIn={df:-a,dv:0},n.handleOut={df:r?(r.frame-n.frame)*.15:4,dv:0}}else{const a=i?(n.frame-i.frame)*.35:6,o=r?(r.frame-n.frame)*.35:6;n.handleIn={df:-a,dv:0},n.handleOut={df:o,dv:0}}}}deleteTargetKeyframe(e,t){const n=Math.round(t),i=this.tracks[e];if(i)for(const r of Ws)i[r]&&(i[r]=i[r].filter(a=>a.frame!==n))}deleteFullPoseKeyframe(e){const t=Math.round(e);for(const n of Object.keys(this.tracks))this.deleteTargetKeyframe(n,t)}moveTargetKeyframe(e,t,n){const i=Math.round(t),r=Math.max(0,Math.min(this.totalFrames,Math.round(n)));if(i===r)return i;const a=this.tracks[e];if(!a)return i;for(const o of Ws){const l=a[o];if(!l)continue;const d=l.filter(h=>h.frame!==r||h.frame===i),c=d.find(h=>h.frame===i);c&&(c.frame=r),d.sort((h,u)=>h.frame-u.frame),a[o]=d,this._recomputeAutoHandles(a[o])}return r}getTrackKeyframeFrames(e){const t=this.tracks[e];if(!t)return[];const n=new Set;for(const i of Ws)if(t[i])for(const r of t[i])n.add(r.frame);return Array.from(n).sort((i,r)=>i-r)}getAllKeyframeFrames(){const e=new Set;for(const t of Object.keys(this.tracks))for(const n of this.getTrackKeyframeFrames(t))e.add(n);return Array.from(e).sort((t,n)=>t-n)}evaluateChannel(e,t,n){const i=this.tracks[e];if(!i||!i[t]||i[t].length===0)return null;const r=i[t];if(n<=r[0].frame)return r[0].value;if(n>=r[r.length-1].frame)return r[r.length-1].value;for(let a=0;a<r.length-1;a++){const o=r[a],l=r[a+1];if(n>=o.frame&&n<=l.frame){if(o.interp==="step")return o.value;if(o.interp==="linear"){const d=(n-o.frame)/(l.frame-o.frame);return o.value+(l.value-o.value)*d}return O_(o,l,n)}}return r[r.length-1].value}evaluatePose(e=this.currentFrame){const t={};for(const n of Object.keys(this.tracks)){const i={};let r=!1;for(const a of Ws){const o=this.evaluateChannel(n,a,e);o!==null&&(i[a]=o,r=!0)}r&&(t[n]=i)}return t}sampleMotionPath(e,t=60){const n=this.getTrackKeyframeFrames(e);if(n.length<2)return[];const i=n[0],r=n[n.length-1],a=[];for(let o=0;o<=t;o++){const l=i+(r-i)*o/t,d=this.evaluateChannel(e,"px",l),c=this.evaluateChannel(e,"py",l),h=this.evaluateChannel(e,"pz",l);d!==null&&c!==null&&h!==null&&a.push(new A(d,c,h))}return a}toJSON(){return{fps:this.fps,totalFrames:this.totalFrames,tracks:this.tracks}}fromJSON(e){!e||!e.tracks||(this.fps=e.fps||30,this.totalFrames=e.totalFrames||90,this.tracks=e.tracks)}}const D_=30,N_=34,U_=JSON.parse('{"hips":{"px":[{"frame":0,"value":-0.001872,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.04,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.08,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":-0.001872,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":-0.001872,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":-0.001872,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":-0.001872,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.677254,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.69,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.65,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.702254,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.742254,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.632254,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.677254,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":-0.028365,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.04,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.12,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":-0.028365,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":-0.028365,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":-0.028365,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":-0.028365,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0.369888,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.42,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.5,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.369888,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.369888,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.369888,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.369888,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.15,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":-0.08,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"head":{"px":[{"frame":0,"value":-0.062912,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":-0.062912,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.04,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":-0.062912,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":-0.062912,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":-0.062912,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":-0.062912,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":1.220587,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":1.220587,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":1.18,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":1.220587,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":1.220587,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":1.220587,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":1.220587,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":0.597739,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.597739,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.72,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.597739,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.597739,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.597739,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.597739,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"footL":{"px":[{"frame":0,"value":0.16882,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.16882,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.16882,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.16882,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.16882,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.16882,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.16882,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.067857,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.067857,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.067857,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.067857,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.112857,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.067857,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.067857,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":0.038724,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.038724,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.038724,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.038724,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.038724,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.038724,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.038724,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0.255147,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.255147,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.255147,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.255147,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.255147,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.255147,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.255147,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"footR":{"px":[{"frame":0,"value":-0.450478,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":-0.36,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":-0.28,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":2.0999999999999996,"dv":0}},{"frame":15,"value":-0.365239,"interp":"bezier","handleIn":{"df":-2.0999999999999996,"dv":0},"handleOut":{"df":2.4499999999999997,"dv":0}},{"frame":22,"value":-0.450478,"interp":"easeOut","handleIn":{"df":-3.15,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":-0.450478,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":-0.450478,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":-0.450478,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.06672,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.14,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.07,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":2.0999999999999996,"dv":0}},{"frame":15,"value":0.21,"interp":"bezier","handleIn":{"df":-2.0999999999999996,"dv":0},"handleOut":{"df":2.4499999999999997,"dv":0}},{"frame":22,"value":0.06672,"interp":"easeOut","handleIn":{"df":-3.15,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.11172,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.06672,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.06672,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":-0.09666,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.14,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.34,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":2.0999999999999996,"dv":0}},{"frame":15,"value":0.12167000000000001,"interp":"bezier","handleIn":{"df":-2.0999999999999996,"dv":0},"handleOut":{"df":2.4499999999999997,"dv":0}},{"frame":22,"value":-0.09666,"interp":"easeOut","handleIn":{"df":-3.15,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":-0.09666,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":-0.09666,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":-0.09666,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":-0.009755,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":-0.01,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":-0.01,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":2.0999999999999996,"dv":0}},{"frame":15,"value":-0.0098775,"interp":"bezier","handleIn":{"df":-2.0999999999999996,"dv":0},"handleOut":{"df":2.4499999999999997,"dv":0}},{"frame":22,"value":-0.009755,"interp":"easeOut","handleIn":{"df":-3.15,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":-0.009755,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":-0.009755,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":-0.009755,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":-0.25,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":-0.45,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":2.0999999999999996,"dv":0}},{"frame":15,"value":-0.225,"interp":"bezier","handleIn":{"df":-2.0999999999999996,"dv":0},"handleOut":{"df":2.4499999999999997,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-3.15,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":2.0999999999999996,"dv":0}},{"frame":15,"value":0,"interp":"bezier","handleIn":{"df":-2.0999999999999996,"dv":0},"handleOut":{"df":2.4499999999999997,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-3.15,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"handL":{"px":[{"frame":0,"value":0.251387,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.34,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.4,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.251387,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.251387,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.251387,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.251387,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.80412,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.82,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.8,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.80412,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.84412,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.7741199999999999,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.80412,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":-0.016458,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.06,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.12,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":-0.016458,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":-0.016458,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":-0.016458,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":-0.016458,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":-0.4,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0.408902,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.45,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.3,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.408902,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.408902,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.408902,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.408902,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"handR":{"px":[{"frame":0,"value":-0.504796,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.01720102614866255,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.12,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":-0.504796,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":-0.504796,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":-0.504796,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":-0.504796,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.756381,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.8706324294992732,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.74,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.756381,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.796381,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.7263809999999999,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.756381,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":0.394926,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.2702243895952974,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.62,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.394926,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.394926,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.394926,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.394926,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":-0.994999,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":-1.6885323379062693,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":-0.6604721126302352,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":-0.994999,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":-0.994999,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":-0.994999,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":-0.994999,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0.020933,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.3959133888015802,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.9193995052185578,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.020933,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.020933,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.020933,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.020933,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.5596481295149456,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":-1.2329074287460968,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"poleKneeL":{"px":[{"frame":0,"value":0.32011,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.32011,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.32011,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.32011,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.32011,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.32011,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.32011,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.474629,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.474629,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.474629,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.474629,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.474629,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.474629,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.474629,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":0.348878,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.348878,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.348878,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.348878,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.348878,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.408878,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.348878,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"poleKneeR":{"px":[{"frame":0,"value":-0.325568,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":-0.25,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":-0.18,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":-0.325568,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":-0.325568,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":-0.325568,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":-0.325568,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.548968,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.52,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.48,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.548968,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.548968,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.548968,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.548968,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":0.494418,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0.55,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.62,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0.494418,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0.494418,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0.5544180000000001,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0.494418,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":4,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":9,"value":0.0008726319359238331,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":22,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":25,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":29,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":34,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]}}'),F_={fps:D_,totalFrames:N_,tracks:U_},z_=30,B_=33,k_=JSON.parse('{"hips":{"px":[{"frame":0,"value":-0.001872,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.04,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-0.04,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":-0.001872,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":-0.001872,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":-0.001872,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":-0.001872,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.677254,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.6,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.76,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.702254,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.742254,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.632254,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.677254,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":-0.028365,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":-0.04,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.02,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":-0.028365,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":-0.028365,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":-0.028365,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":-0.028365,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0.369888,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.52,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.32,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.369888,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.369888,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.369888,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.369888,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.24,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-0.18,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":-0.1,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.08,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"head":{"px":[{"frame":0,"value":-0.062912,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":-0.062912,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-0.062912,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":-0.062912,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":-0.062912,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":-0.062912,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":-0.062912,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":1.220587,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":1.220587,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":1.220587,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":1.220587,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":1.220587,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":1.220587,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":1.220587,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":0.597739,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.597739,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.597739,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.597739,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.597739,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.597739,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.597739,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"footL":{"px":[{"frame":0,"value":0.16882,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.16882,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.16882,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.16882,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.16882,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.16882,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.16882,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.067857,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.067857,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.067857,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.067857,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.112857,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.067857,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.067857,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":0.038724,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.038724,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.038724,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.038724,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.038724,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.038724,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.038724,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0.255147,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.255147,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.255147,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.255147,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.255147,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.255147,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.255147,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"footR":{"px":[{"frame":0,"value":-0.450478,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":-0.450478,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-0.450478,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":-0.450478,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":-0.450478,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":-0.450478,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":-0.450478,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.06672027217523824,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.06672027217523824,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.06672027217523824,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.06672,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.11172,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.06672,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.06672,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":-0.09666,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":-0.09666,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-0.09666,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":-0.09666,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":-0.09666,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":-0.09666,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":-0.09666,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":-0.009755,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":-0.009755,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-0.009755,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":-0.009755,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":-0.009755,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":-0.009755,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":-0.009755,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"handL":{"px":[{"frame":0,"value":0.251387,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.35,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.28,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.251387,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.251387,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.251387,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.251387,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.80412,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.78,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.86,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.80412,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.84412,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.7741199999999999,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.80412,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":-0.016458,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.05,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-0.05,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":-0.016458,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":-0.016458,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":-0.016458,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":-0.016458,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0.408902,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.5,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.35,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.408902,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.408902,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.408902,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.408902,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"handR":{"px":[{"frame":0,"value":-0.504796,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.12,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-0.38711347008081565,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":-0.504796,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":-0.504796,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":-0.504796,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":-0.504796,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.756381,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.68,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":1.2451511400866389,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.756381,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.796381,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.7263809999999999,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.756381,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":0.394926,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.26,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.5364770968727941,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.394926,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.394926,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.394926,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.394926,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":-0.9329488755542719,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":-0.22215548088645917,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-0.7524072855985319,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":-0.994999,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":-0.994999,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":-0.994999,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":-0.994999,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0.5972110659095866,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":1.500347874160276,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-1.0552385666164572,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.020933,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.020933,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.020933,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.020933,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":-0.05556511326780169,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.13161268066329992,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-0.0415493885885945,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"poleKneeL":{"px":[{"frame":0,"value":0.32011,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.34,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.32011,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.32011,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.32011,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.32011,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.32011,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.474629,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.45,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.474629,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.474629,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.474629,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.474629,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.474629,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":0.348878,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.45,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.348878,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.348878,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.348878,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.408878,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.348878,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]},"poleKneeR":{"px":[{"frame":0,"value":-0.325568,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":-0.3,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":-0.325568,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":-0.325568,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":-0.325568,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":-0.325568,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":-0.325568,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"py":[{"frame":0,"value":0.548968,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.5,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.548968,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.548968,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.548968,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.548968,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.548968,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"pz":[{"frame":0,"value":0.494418,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0.56,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0.494418,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0.494418,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0.494418,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0.5544180000000001,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0.494418,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rx":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"ry":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}],"rz":[{"frame":0,"value":0,"interp":"bezier","handleIn":{"df":-6,"dv":0},"handleOut":{"df":1.0499999999999998,"dv":0}},{"frame":3,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":8,"value":0,"interp":"bezier","handleIn":{"df":-1.75,"dv":0},"handleOut":{"df":4.55,"dv":0}},{"frame":21,"value":0,"interp":"easeOut","handleIn":{"df":-5.8500000000000005,"dv":0},"handleOut":{"df":0.44999999999999996,"dv":0}},{"frame":24,"value":0,"interp":"bezier","handleIn":{"df":-1.0499999999999998,"dv":0},"handleOut":{"df":1.4,"dv":0}},{"frame":28,"value":0,"interp":"bezier","handleIn":{"df":-1.4,"dv":0},"handleOut":{"df":1.75,"dv":0}},{"frame":33,"value":0,"interp":"easeOut","handleIn":{"df":-2.25,"dv":0},"handleOut":{"df":4,"dv":0}}]}}'),H_={fps:z_,totalFrames:B_,tracks:k_},Wt={hips:[-.001872,.677254,-.028365,.369888,0,0],head:[-.062912,1.220587,.597739,0,0,0],footL:[.16882,.067857,.038724,.255147,0,0],footR:[-.450478,.06672,-.09666,-.009755,0,0],handL:[.251387,.80412,-.016458,0,.408902,0],handR:[-.504796,.756381,.394926,-.994999,.020933,0],poleKneeL:[.32011,.474629,.348878,0,0,0],poleKneeR:[-.325568,.548968,.494418,0,0,0]},sa=["px","py","pz","rx","ry","rz"];function dh(s,e,t="bezier"){return{frame:s,value:e,interp:t,handleIn:{df:-2.5,dv:0},handleOut:{df:2.5,dv:0}}}function V_(){const s={};for(const e of Object.keys(Wt)){s[e]={};for(const t of sa)s[e][t]=[]}return s}function gt(s,e,t,n="bezier"){for(const[i,r]of Object.entries(t))s[i]&&sa.forEach((a,o)=>{s[i][a].push(dh(e,r[o],n))})}function ns(s,e,t=!1){const n=e+6,i=e+13,r=e+16,a=e+20,o=e+25;if(t){const h=s.footR,u=sa.map(v=>h[v][h[v].length-1].value),f=[.5*(u[0]+Wt.footR[0]),.21,.5*(u[2]+Wt.footR[2]),.5*(u[3]+Wt.footR[3]),.5*(u[4]+Wt.footR[4]),.5*(u[5]+Wt.footR[5])];sa.forEach((v,g)=>{s.footR[v].push(dh(n,f[g]))})}const l=structuredClone(Wt);l.hips[1]+=.025,gt(s,i,l,"easeOut");const d=structuredClone(Wt);d.hips[1]+=.065,d.footL[1]+=.045,d.footR[1]+=.045,d.handL[1]+=.04,d.handR[1]+=.04,gt(s,r,d,"bezier");const c=structuredClone(Wt);return c.hips[1]-=.045,c.poleKneeL[2]+=.06,c.poleKneeR[2]+=.06,c.handL[1]-=.03,c.handR[1]-=.03,gt(s,a,c,"bezier"),gt(s,o,Wt,"easeOut"),o}function Qr(s){const e=V_(),t={head:[.45745,1.56,1.02301,0,0,0],footL:[.16882,.06786,.03872,0,0,0],footR:[-.5472,.11536,-.1277,.06759,-.55554,.13547],handL:[.21534,.99529,.23245,-1.61382,.02304,-.00312],poleKneeL:[.12335,.47468,.51534,0,0,0],poleKneeR:[-.90122,.61472,.09146,0,0,0],hips:[-.00504,.73808,-.08417,.49433,-.32614,.17099],handR:[-.59441,.90595,.28175,-1.73611,.78622,-.50773]};return s==="anim_top"?(gt(e,0,t),gt(e,2,{...t,hips:[-.00504,.73808,-.08417,.67418,-.76707,.50636],handR:[-.81296,.95251,.19166,-.8076,.26771,-2.04024]}),gt(e,8,{...t,hips:[-.00504,.73808,-.08417,.47469,.18303,-.09326],handR:[-.13746,1.20865,.45227,-1.91508,.21219,.58854]}),{fps:30,totalFrames:ns(e,8,!1),tracks:e}):s==="anim_taglio"?(gt(e,0,t),gt(e,4,{...t,hips:[-.03,.75,-.09,.42,-.56,.25],handL:[.21534,1.04,.23245,-1.61382,.02304,-.00312],handR:[-.66,1.34,.08,-1.05,.52,-.95]}),gt(e,10,{...t,hips:[.02,.68,-.03,.56,.08,.04],handL:[.24,.96,.18,-1.61382,.02304,-.00312],handR:[-.14,.78,.54,-.82,.35,-.35]}),{fps:30,totalFrames:ns(e,10,!1),tracks:e}):s==="anim_apertura"?(gt(e,0,t),gt(e,3,{...t,hips:[-.09,.635,-.12,.66,-.88,.46],handL:[.24,.88,.26,-1.61382,.02304,-.00312],handR:[-.78,.66,.14,-.95,.35,-1.65]}),gt(e,9,{...t,hips:[.04,.79,-.02,.41,.28,-.14],handL:[.16,1.06,.16,-1.61382,.02304,-.00312],handR:[-.1,1.44,.46,-2.05,.18,.72]}),{fps:30,totalFrames:ns(e,9,!1),tracks:e}):s==="anim_push"?(gt(e,0,t),gt(e,4,{head:[.3,1.42,1.02,0,0,0],footL:t.footL,footR:[-.36,.22,.2,.18,-.15,0],poleKneeL:[.32,.51,.6,0,0,0],poleKneeR:[-.48,.56,.28,0,0,0],handL:[.42,.94,.28,-1.44,.01,0],hips:[.11,.77,-.04,.44,-.16,.08],handR:[-.28,1.02,.32,-.9,-.25,.15]}),gt(e,10,{head:[.13616,1.26034,1.01375,0,0,0],footL:t.footL,footR:[-.18512,.12916,.53736,.05,-.25,0],poleKneeL:[.52911,.54118,.68186,0,0,0],poleKneeR:[-.09494,.47402,.43109,0,0,0],handL:[.63944,.86254,.327,-1.26911,0,0],hips:[.22317,.80138,-.00322,.39144,0,0],handR:[.07357,.74842,.63956,0,-1.19407,.7609]}),{fps:30,totalFrames:ns(e,10,!0),tracks:e}):s==="anim_push_bh"?structuredClone(F_):s==="anim_top_bh"?structuredClone(H_):s==="anim_smash_jump"?(gt(e,0,Wt),gt(e,4,{...t,hips:[-.08,.56,-.12,.62,-.95,.42],poleKneeL:[.2,.44,.58,0,0,0],poleKneeR:[-.85,.52,.25,0,0,0],handL:[.28,.92,.32,-1.4,.1,0],handR:[-.82,1.28,-.16,-.95,.45,-1.75]}),gt(e,9,{...t,head:[.12,1.56,.85,0,0,0],hips:[.02,.94,.08,.38,.36,-.18],footL:[.18,.28,.05,.35,0,0],footR:[-.46,.32,-.04,.25,-.4,0],poleKneeL:[.28,.68,.48,0,0,0],poleKneeR:[-.62,.72,.28,0,0,0],handL:[.36,1.05,.02,-.8,.3,0],handR:[-.06,1.12,.64,-2.15,.15,.75]}),gt(e,13,{...Wt,hips:[0,.59,.02,.46,.12,0],poleKneeL:[.32,.44,.48,0,0,0],poleKneeR:[-.34,.48,.56,0,0,0],handR:[-.28,.82,.48,-1.45,.1,.25]}),{fps:30,totalFrames:ns(e,13,!1),tracks:e}):s==="anim_block_bh"?(gt(e,0,Wt),gt(e,3,{...Wt,hips:[0,.66,0,.42,.08,0],handR:[.04,.94,.42,-1.35,.15,.25]}),gt(e,7,{...Wt,hips:[0,.67,.02,.44,-.05,0],handR:[-.04,.96,.56,-1.55,.05,.05]}),{fps:30,totalFrames:ns(e,7,!1),tracks:e}):null}class G_{constructor(e,t,n){this.timeline=e,this.ik=t,this.cb=n,this.rulerCanvas=document.getElementById("ds-ruler-canvas"),this.keysCanvas=document.getElementById("ds-keys-canvas"),this.tracksList=document.getElementById("ds-tracks-list"),this.selectedTargetId=null,this.selectedKey=null,this.draggingScrub=!1,this.draggingKey=null,this.trackOrder=[],this.rowHeight=24,this._bindEvents()}setSelectedTarget(e){this.selectedTargetId=e,this.rebuildTrackList(),this.render()}rebuildTrackList(){this.trackOrder=Object.keys(this.ik.targets),this.tracksList.innerHTML="";for(const t of this.trackOrder){const n=this.ik.targets[t],i=document.createElement("div");i.className=`ds-track-row${t===this.selectedTargetId?" active":""}`,i.innerHTML=`<span class="handle-dot" style="background:${n.color}"></span><span>${n.label}</span>`,i.addEventListener("click",()=>{this.cb.onSelectTarget(t)}),this.tracksList.appendChild(i)}const e=Math.max(this.trackOrder.length*this.rowHeight,120);this.keysCanvas.style.height=`${e}px`,this.render()}_frameToX(e,t){const i=Math.max(t-24,10);return 12+e/Math.max(this.timeline.totalFrames,1)*i}_xToFrame(e,t){const i=Math.max(t-24,10),r=(e-12)/i*this.timeline.totalFrames;return Math.max(0,Math.min(this.timeline.totalFrames,Math.round(r)))}_bindEvents(){const e=t=>{const n=this.rulerCanvas.getBoundingClientRect(),i=this._xToFrame(t.clientX-n.left,n.width);this.cb.onFrameChange(i)};this.rulerCanvas.addEventListener("pointerdown",t=>{this.draggingScrub=!0,this.rulerCanvas.setPointerCapture(t.pointerId),e(t)}),this.rulerCanvas.addEventListener("pointermove",t=>{this.draggingScrub&&e(t)}),this.rulerCanvas.addEventListener("pointerup",t=>{this.draggingScrub=!1;try{this.rulerCanvas.releasePointerCapture(t.pointerId)}catch{}}),this.keysCanvas.addEventListener("pointerdown",t=>{const n=this.keysCanvas.getBoundingClientRect(),i=t.clientX-n.left,r=t.clientY-n.top,a=Math.floor(r/this.rowHeight),o=this.trackOrder[a];if(o){const d=this.timeline.getTrackKeyframeFrames(o);let c=null;for(const h of d){const u=this._frameToX(h,n.width);if(Math.abs(u-i)<=7){c=h;break}}if(c!==null){this.selectedKey={targetId:o,frame:c},this.draggingKey={targetId:o,origFrame:c,currentFrame:c},this.keysCanvas.setPointerCapture(t.pointerId),this.cb.onSelectTarget(o),this.cb.onFrameChange(c),this.render();return}}this.selectedKey=null,this.draggingScrub=!0,this.keysCanvas.setPointerCapture(t.pointerId);const l=this._xToFrame(i,n.width);this.cb.onFrameChange(l)}),this.keysCanvas.addEventListener("pointermove",t=>{const n=this.keysCanvas.getBoundingClientRect(),i=t.clientX-n.left;if(this.draggingKey){const r=this._xToFrame(i,n.width);if(r!==this.draggingKey.currentFrame){const a=this.timeline.moveTargetKeyframe(this.draggingKey.targetId,this.draggingKey.currentFrame,r);this.draggingKey.currentFrame=a,this.selectedKey={targetId:this.draggingKey.targetId,frame:a},this.cb.onFrameChange(a),this.cb.onKeyframeEdited()}}else if(this.draggingScrub){const r=this._xToFrame(i,n.width);this.cb.onFrameChange(r)}}),this.keysCanvas.addEventListener("pointerup",t=>{this.draggingKey=null,this.draggingScrub=!1;try{this.keysCanvas.releasePointerCapture(t.pointerId)}catch{}}),window.addEventListener("resize",()=>this.render())}render(){this._renderRuler(),this._renderKeys()}_syncCanvasSize(e){const t=e.getBoundingClientRect(),n=window.devicePixelRatio||1,i=Math.max(1,Math.floor(t.width*n)),r=Math.max(1,Math.floor(t.height*n));(e.width!==i||e.height!==r)&&(e.width=i,e.height=r);const a=e.getContext("2d");return a.setTransform(n,0,0,n,0,0),{ctx:a,width:t.width,height:t.height}}_renderRuler(){const{ctx:e,width:t,height:n}=this._syncCanvasSize(this.rulerCanvas);e.clearRect(0,0,t,n);const i=this.timeline.totalFrames,r=i<=60?5:i<=150?10:20;e.strokeStyle="rgba(255,255,255,0.12)",e.fillStyle="#9098ab",e.font="10px JetBrains Mono, monospace",e.textAlign="center";for(let o=0;o<=i;o+=r){const l=this._frameToX(o,t);e.beginPath(),e.moveTo(l,n-8),e.lineTo(l,n),e.stroke(),e.fillText(String(o),l,11)}const a=this._frameToX(this.timeline.currentFrame,t);e.fillStyle="#4c8bf5",e.beginPath(),e.moveTo(a-6,0),e.lineTo(a+6,0),e.lineTo(a+6,12),e.lineTo(a,20),e.lineTo(a-6,12),e.closePath(),e.fill()}_renderKeys(){const{ctx:e,width:t,height:n}=this._syncCanvasSize(this.keysCanvas);e.clearRect(0,0,t,n);const i=this.timeline.totalFrames,r=i<=60?5:i<=150?10:20;e.strokeStyle="rgba(255,255,255,0.05)",e.lineWidth=1;for(let o=0;o<=i;o+=r){const l=this._frameToX(o,t);e.beginPath(),e.moveTo(l,0),e.lineTo(l,n),e.stroke()}this.trackOrder.forEach((o,l)=>{const d=l*this.rowHeight,c=d+this.rowHeight/2;o===this.selectedTargetId&&(e.fillStyle="rgba(76, 139, 245, 0.08)",e.fillRect(0,d,t,this.rowHeight)),e.strokeStyle="rgba(255,255,255,0.04)",e.beginPath(),e.moveTo(0,d+this.rowHeight),e.lineTo(t,d+this.rowHeight),e.stroke();const h=this.timeline.getTrackKeyframeFrames(o);for(const u of h){const f=this._frameToX(u,t),v=this.selectedKey&&this.selectedKey.targetId===o&&this.selectedKey.frame===u;e.save(),e.translate(f,c),e.rotate(Math.PI/4),e.fillStyle=v?"#ffffff":"#f5a623",e.strokeStyle="#14161a",e.lineWidth=1.5;const g=v?5:4;e.fillRect(-g,-g,g*2,g*2),e.strokeRect(-g,-g,g*2,g*2),e.restore()}});const a=this._frameToX(this.timeline.currentFrame,t);e.strokeStyle="#4c8bf5",e.lineWidth=1.5,e.beginPath(),e.moveTo(a,0),e.lineTo(a,n),e.stroke()}}const Vr=[{key:"px",label:"X",color:"#ef5350"},{key:"py",label:"Y",color:"#66bb6a"},{key:"pz",label:"Z",color:"#42a5f5"}];class W_{constructor(e,t,n){this.timeline=e,this.ik=t,this.cb=n,this.canvas=document.getElementById("graph-canvas"),this.targetLabel=document.getElementById("graph-target-label"),this.selectedTargetId=null,this.visibleChannels={px:!0,py:!0,pz:!0},this.minVal=-1,this.maxVal=2,this.selectedNode=null,this.drag=null,this._bindEvents()}setSelectedTarget(e){this.selectedTargetId=e,this.selectedNode=null;const t=this.ik.targets[e];this.targetLabel.textContent=t?`(${t.label})`:"(Seleziona un controller)",this.fitView(),this.render()}fitView(){if(!this.selectedTargetId)return;const e=this.timeline.tracks[this.selectedTargetId];let t=1/0,n=-1/0;if(e)for(const r of Vr){if(!this.visibleChannels[r.key])continue;const a=e[r.key];if(a)for(const o of a)t=Math.min(t,o.value),n=Math.max(n,o.value)}if(!Number.isFinite(t)||!Number.isFinite(n)){const r=this.ik.targets[this.selectedTargetId];r?(t=Math.min(r.position.x,r.position.y,r.position.z)-.5,n=Math.max(r.position.x,r.position.y,r.position.z)+.5):(t=-1,n=2)}const i=Math.max(n-t,.4);this.minVal=t-i*.25,this.maxVal=n+i*.25}applyEasingPreset(e){if(!this.selectedTargetId)return;const t=this.timeline.tracks[this.selectedTargetId];if(t){if(this.selectedNode){const n=t[this.selectedNode.channel],i=n&&n[this.selectedNode.index];i&&(i.interp=e,i.customHandles=!1,this.timeline._recomputeAutoHandles(n))}else for(const n of Vr){if(!this.visibleChannels[n.key])continue;const i=t[n.key];if(i){for(const r of i)r.interp=e,r.customHandles=!1;this.timeline._recomputeAutoHandles(i)}}this._syncEaseButtons(e),this.cb.onCurveEdited(),this.render()}}_syncEaseButtons(e){document.querySelectorAll(".ease-btn").forEach(t=>{t.classList.toggle("active",t.dataset.ease===e)})}_frameToX(e,t){const i=Math.max(t-52,10);return 26+e/Math.max(this.timeline.totalFrames,1)*i}_xToFrame(e,t){const i=Math.max(t-52,10);return Math.max(0,Math.min(this.timeline.totalFrames,Math.round((e-26)/i*this.timeline.totalFrames)))}_valToY(e,t){const i=Math.max(t-36,10),r=(e-this.minVal)/Math.max(this.maxVal-this.minVal,1e-4);return t-18-r*i}_yToVal(e,t){const i=Math.max(t-36,10),r=(t-18-e)/i;return this.minVal+r*(this.maxVal-this.minVal)}_bindEvents(){document.getElementById("chk-ch-x").addEventListener("change",e=>{this.visibleChannels.px=e.target.checked,this.render()}),document.getElementById("chk-ch-y").addEventListener("change",e=>{this.visibleChannels.py=e.target.checked,this.render()}),document.getElementById("chk-ch-z").addEventListener("change",e=>{this.visibleChannels.pz=e.target.checked,this.render()}),document.getElementById("btn-graph-fit").addEventListener("click",()=>{this.fitView(),this.render()}),document.querySelectorAll(".ease-btn").forEach(e=>{e.addEventListener("click",()=>this.applyEasingPreset(e.dataset.ease))}),this.canvas.addEventListener("pointerdown",e=>{var a,o,l,d;const t=this.canvas.getBoundingClientRect(),n=e.clientX-t.left,i=e.clientY-t.top;if(!this.selectedTargetId)return;const r=this.timeline.tracks[this.selectedTargetId];if(r){if(this.selectedNode){const c=r[this.selectedNode.channel],h=c&&c[this.selectedNode.index];if(h&&h.interp!=="linear"&&h.interp!=="step"){const u=this._frameToX(h.frame+(((a=h.handleIn)==null?void 0:a.df)??-6),t.width),f=this._valToY(h.value+(((o=h.handleIn)==null?void 0:o.dv)??0),t.height);if(Math.hypot(n-u,i-f)<=8){this.drag={type:"handleIn",...this.selectedNode},this.canvas.setPointerCapture(e.pointerId);return}const v=this._frameToX(h.frame+(((l=h.handleOut)==null?void 0:l.df)??6),t.width),g=this._valToY(h.value+(((d=h.handleOut)==null?void 0:d.dv)??0),t.height);if(Math.hypot(n-v,i-g)<=8){this.drag={type:"handleOut",...this.selectedNode},this.canvas.setPointerCapture(e.pointerId);return}}}for(const c of Vr){if(!this.visibleChannels[c.key])continue;const h=r[c.key];if(h)for(let u=0;u<h.length;u++){const f=h[u],v=this._frameToX(f.frame,t.width),g=this._valToY(f.value,t.height);if(Math.hypot(n-v,i-g)<=8){this.selectedNode={channel:c.key,index:u},this._syncEaseButtons(f.interp||"bezier"),this.drag={type:"key",channel:c.key,index:u},this.canvas.setPointerCapture(e.pointerId),this.cb.onFrameChange(f.frame),this.render();return}}}this.selectedNode=null,this.drag={type:"scrub"},this.canvas.setPointerCapture(e.pointerId),this.cb.onFrameChange(this._xToFrame(n,t.width)),this.render()}}),this.canvas.addEventListener("pointermove",e=>{if(!this.drag)return;const t=this.canvas.getBoundingClientRect(),n=e.clientX-t.left,i=e.clientY-t.top;if(this.drag.type==="scrub"){this.cb.onFrameChange(this._xToFrame(n,t.width));return}const r=this.timeline.tracks[this.selectedTargetId],a=r&&r[this.drag.channel],o=a&&a[this.drag.index];if(o){if(this.drag.type==="key"){o.value=this._yToVal(i,t.height);const l=this._xToFrame(n,t.width),d=this.drag.index>0?a[this.drag.index-1].frame+1:0,c=this.drag.index<a.length-1?a[this.drag.index+1].frame-1:this.timeline.totalFrames;o.frame=Math.max(d,Math.min(c,l)),this.timeline._recomputeAutoHandles(a),this.cb.onFrameChange(o.frame),this.cb.onCurveEdited()}else if(this.drag.type==="handleIn"){const l=this._xToFrame(n,t.width),d=this._yToVal(i,t.height);o.customHandles=!0,o.interp="bezier",o.handleIn={df:Math.min(-.5,l-o.frame),dv:d-o.value},this.cb.onCurveEdited()}else if(this.drag.type==="handleOut"){const l=this._xToFrame(n,t.width),d=this._yToVal(i,t.height);o.customHandles=!0,o.interp="bezier",o.handleOut={df:Math.max(.5,l-o.frame),dv:d-o.value},this.cb.onCurveEdited()}this.render()}}),this.canvas.addEventListener("pointerup",e=>{this.drag=null;try{this.canvas.releasePointerCapture(e.pointerId)}catch{}}),this.canvas.addEventListener("wheel",e=>{e.preventDefault();const t=.5*(this.minVal+this.maxVal),n=.5*(this.maxVal-this.minVal),i=e.deltaY>0?1.12:.89,r=Math.max(.05,Math.min(20,n*i));this.minVal=t-r,this.maxVal=t+r,this.render()},{passive:!1}),window.addEventListener("resize",()=>this.render())}render(){var f,v,g,m;const e=this.canvas.getBoundingClientRect();if(e.width<=0||e.height<=0)return;const t=window.devicePixelRatio||1,n=Math.floor(e.width*t),i=Math.floor(e.height*t);(this.canvas.width!==n||this.canvas.height!==i)&&(this.canvas.width=n,this.canvas.height=i);const r=this.canvas.getContext("2d");r.setTransform(t,0,0,t,0,0);const a=e.width,o=e.height;r.clearRect(0,0,a,o),r.font="10px JetBrains Mono, monospace",r.fillStyle="#6f778a";const l=4;for(let p=0;p<=l;p++){const x=this.minVal+(this.maxVal-this.minVal)*p/l,b=this._valToY(x,o);r.strokeStyle=Math.abs(x)<.01?"rgba(255,255,255,0.2)":"rgba(255,255,255,0.05)",r.beginPath(),r.moveTo(26,b),r.lineTo(a-10,b),r.stroke(),r.fillText(x.toFixed(1),2,b+3)}const d=this.timeline.totalFrames,c=d<=60?10:15;for(let p=0;p<=d;p+=c){const x=this._frameToX(p,a);r.strokeStyle="rgba(255,255,255,0.05)",r.beginPath(),r.moveTo(x,0),r.lineTo(x,o),r.stroke()}const h=this._frameToX(this.timeline.currentFrame,a);if(r.strokeStyle="rgba(76, 139, 245, 0.8)",r.lineWidth=1.5,r.beginPath(),r.moveTo(h,0),r.lineTo(h,o),r.stroke(),!this.selectedTargetId)return;const u=this.timeline.tracks[this.selectedTargetId];if(!u){r.fillStyle="#6f778a",r.font="12px Inter, sans-serif",r.fillText('Premi I o "+ Keyframe" per creare curve di animazione',44,o/2);return}for(const p of Vr){if(!this.visibleChannels[p.key])continue;const x=u[p.key];if(!x||x.length===0)continue;r.strokeStyle=p.color,r.lineWidth=2,r.beginPath();const b=x[0].frame,_=x[x.length-1].frame;if(x.length===1){const P=this._valToY(x[0].value,o);r.moveTo(this._frameToX(0,a),P),r.lineTo(this._frameToX(d,a),P)}else{const P=this._valToY(x[0].value,o);r.moveTo(this._frameToX(0,a),P),r.lineTo(this._frameToX(b,a),P);const R=Math.max(60,(_-b)*2);for(let w=0;w<=R;w++){const S=b+(_-b)*w/R,y=this.timeline.evaluateChannel(this.selectedTargetId,p.key,S);r.lineTo(this._frameToX(S,a),this._valToY(y,o))}const E=this._valToY(x[x.length-1].value,o);r.lineTo(this._frameToX(d,a),E)}r.stroke();for(let P=0;P<x.length;P++){const R=x[P],E=this._frameToX(R.frame,a),w=this._valToY(R.value,o),S=this.selectedNode&&this.selectedNode.channel===p.key&&this.selectedNode.index===P;if(S&&R.interp!=="linear"&&R.interp!=="step"){const y=this._frameToX(R.frame+(((f=R.handleIn)==null?void 0:f.df)??-6),a),C=this._valToY(R.value+(((v=R.handleIn)==null?void 0:v.dv)??0),o),z=this._frameToX(R.frame+(((g=R.handleOut)==null?void 0:g.df)??6),a),F=this._valToY(R.value+(((m=R.handleOut)==null?void 0:m.dv)??0),o);r.strokeStyle="rgba(255,255,255,0.6)",r.lineWidth=1.2,r.beginPath(),r.moveTo(y,C),r.lineTo(E,w),r.lineTo(z,F),r.stroke();for(const[G,W]of[[y,C],[z,F]])r.fillStyle="#ffd166",r.beginPath(),r.arc(G,W,4,0,Math.PI*2),r.fill()}r.fillStyle=S?"#ffffff":p.color,r.strokeStyle="#14161a",r.lineWidth=1.5,r.beginPath(),r.arc(E,w,S?5.5:4,0,Math.PI*2),r.fill(),r.stroke()}}}}class X_{constructor(e=null){this.onGamepadChange=e,this.keysDown=new Set,this.keysJustPressed=new Set,this.gamepadIndex=null,this.prevButtons=[],this.deadzone=.18,this._onKeyDown=t=>{this.keysDown.has(t.code)||this.keysJustPressed.add(t.code),this.keysDown.add(t.code)},this._onKeyUp=t=>{this.keysDown.delete(t.code)},this._onGamepadConnected=t=>{this.gamepadIndex=t.gamepad.index,this.prevButtons=[],this.onGamepadChange&&this.onGamepadChange(!0,t.gamepad.id)},this._onGamepadDisconnected=t=>{this.gamepadIndex===t.gamepad.index&&(this.gamepadIndex=null,this.prevButtons=[],this.onGamepadChange&&this.onGamepadChange(!1,""))},window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),window.addEventListener("gamepadconnected",this._onGamepadConnected),window.addEventListener("gamepaddisconnected",this._onGamepadDisconnected)}dispose(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("gamepadconnected",this._onGamepadConnected),window.removeEventListener("gamepaddisconnected",this._onGamepadDisconnected)}_getActiveGamepad(){const e=navigator.getGamepads?navigator.getGamepads():[];if(this.gamepadIndex!==null&&e[this.gamepadIndex])return e[this.gamepadIndex];for(const t of e)if(t&&t.connected)return this.gamepadIndex=t.index,this.onGamepadChange&&this.onGamepadChange(!0,t.id),t;return null}_applyDeadzone(e){return Math.abs(e)<this.deadzone?0:Math.sign(e)*(Math.abs(e)-this.deadzone)/(1-this.deadzone)}poll(){var c,h,u,f;let e=0,t=0;(this.keysDown.has("KeyA")||this.keysDown.has("ArrowLeft"))&&(e-=1),(this.keysDown.has("KeyD")||this.keysDown.has("ArrowRight"))&&(e+=1),(this.keysDown.has("KeyW")||this.keysDown.has("ArrowUp"))&&(t+=1),(this.keysDown.has("KeyS")||this.keysDown.has("ArrowDown"))&&(t-=1);let n=-1;for(let v=1;v<=7;v++)if(this.keysJustPressed.has(`Digit${v}`)||this.keysJustPressed.has(`Numpad${v}`)){n=v-1;break}let i=this.keysJustPressed.has("Space")||this.keysJustPressed.has("Enter");const r=this.keysJustPressed.has("Escape");this.keysJustPressed.clear();let a=0,o=0;const l=this._getActiveGamepad();if(l){const v=this._applyDeadzone(l.axes[0]||0),g=this._applyDeadzone(l.axes[1]||0);a=this._applyDeadzone(l.axes[2]||0),o=this._applyDeadzone(l.axes[3]||0);const m=(c=l.buttons[14])!=null&&c.pressed?1:0,p=(h=l.buttons[15])!=null&&h.pressed?1:0,x=(u=l.buttons[12])!=null&&u.pressed?1:0,b=(f=l.buttons[13])!=null&&f.pressed?1:0;e+=v+(p-m),t+=-g+(x-b);const _=E=>{const w=l.buttons[E];return w?w.pressed||w.value>.45:!1},P=E=>_(E)&&!this.prevButtons[E],R=[[0,0],[2,1],[1,2],[3,3],[5,4],[7,5],[4,6]];for(const[E,w]of R)if(P(E)){n=w;break}(P(0)||P(7))&&(i=!0),this.prevButtons=l.buttons.map((E,w)=>_(w))}const d=Math.hypot(e,t);return d>1&&(e/=d,t/=d),{moveX:e,moveZ:t,lookX:a,lookY:o,strokeIndex:n,confirmPressed:i,exitPressed:r}}}const fc=[{key:"1",gp:"A/✕",id:"anim_top",label:"Top Dritto",hitFrame:6,speed:5.2,arcY:1.5,spin:"top"},{key:"2",gp:"X/□",id:"anim_top_bh",label:"Top Rovescio",hitFrame:6,speed:5,arcY:1.55,spin:"top"},{key:"3",gp:"B/○",id:"anim_push",label:"Push Dritto",hitFrame:7,speed:3.1,arcY:1.9,spin:"back"},{key:"4",gp:"Y/△",id:"anim_push_bh",label:"Push Rovescio",hitFrame:7,speed:3.1,arcY:1.9,spin:"back"},{key:"5",gp:"R1",id:"anim_apertura",label:"Apertura Taglio",hitFrame:6,speed:4.8,arcY:2.1,spin:"top"},{key:"6",gp:"R2",id:"anim_smash_jump",label:"Smash Salto",hitFrame:8,speed:7.4,arcY:.7,spin:"smash"},{key:"7",gp:"L1",id:"anim_block_bh",label:"Block Rovescio",hitFrame:5,speed:4,arcY:1.4,spin:"flat"}],Ja=[{key:"1",gp:"A/✕",animId:"anim_push",label:"Corto Tagliato",vz:2.65,vyInit:-1.45,bounceVy:2.25,spin:"back"},{key:"2",gp:"X/□",animId:"anim_top_bh",label:"Lungo Liscio",vz:3.95,vyInit:-1.9,bounceVy:2.15,spin:"flat"},{key:"3",gp:"B/○",animId:"anim_push_bh",label:"Corto Liscio",vz:2.75,vyInit:-1.5,bounceVy:2.2,spin:"flat"},{key:"4",gp:"Y/△",animId:"anim_taglio",label:"Lungo Tagliato",vz:3.65,vyInit:-1.7,bounceVy:2.35,spin:"back"},{key:"5",gp:"R1",animId:"anim_top",label:"Pendolo (Top)",vz:3.55,vyInit:-1.8,bounceVy:2.45,spin:"top"},{key:"6",gp:"R2",animId:"anim_smash_jump",label:"Veloce / Ace",vz:4.45,vyInit:-2.2,bounceVy:2.1,spin:"top"},{key:"7",gp:"L1",animId:"anim_block_bh",label:"Servizio Alto",vz:2.9,vyInit:-1.2,bounceVy:2.95,spin:"flat"}],pt=.76,is=.65,dn=3.39,Vt=(is+dn)*.5,$t=.7625,Yn=.022,Xs=-9.8,Gr={minX:-1.05,maxX:1.05,minZ:-.45,maxZ:.35};class Y_{constructor(e,t,n,i,r,a){this.scene=e,this.camera=t,this.orbit=n,this.ik=i,this.timeline=r,this.cb=a,this.active=!1,this.group=new fn,this.group.name="MiniGameGroup",this.group.visible=!1,this.scene.add(this.group),this.state="SERVE_PLAYER",this.playerScore=0,this.aiScore=0,this.firstServer="player",this.stateTimer=0,this.serveMeterPhase=0,this.serveMeterPos=.5,this.playerPos={x:0,z:0},this.playerVel={x:0,z:0},this.shufflePhase=0,this.idlePose=null,this.ballPos=new A(0,1.2,2.9),this.ballVel=new A(0,0,0),this.ballPhase="waiting",this.ballType="normal",this.playerHasBounced=!1,this.opponentHasBounced=!1,this.playingStroke=null,this.strokeAnim=null,this.strokeFrame=0,this.hitChecked=!1,this.gamepadConnected=!1,this._buildTableAndBall(),this._buildHUD(),this.input=new X_(o=>{this.gamepadConnected=o,this._onGamepadChange(o)})}dispose(){this.input.dispose()}_buildTableAndBall(){const e=dn-is,t=$t*2,n=new ft(t,.04,e),i=new jn({color:"#1b4d89",roughness:.45,metalness:.05}),r=new ne(n,i);r.position.set(0,pt-.02,Vt),r.receiveShadow=!0,r.castShadow=!0,this.group.add(r);const a=new rn({color:"#ffffff"}),o=(v,g,m,p)=>{const x=new ne(new zi(v,g),a);x.rotation.x=-Math.PI/2,x.position.set(m,pt+.001,p),this.group.add(x)};o(t,.02,0,is+.01),o(t,.02,0,dn-.01),o(.02,e,-$t+.01,Vt),o(.02,e,$t-.01,Vt),o(.008,e,0,Vt);const l=new ft(.05,pt-.04,.05),d=new jn({color:"#1e222b",roughness:.7});for(const v of[-$t+.12,$t-.12])for(const g of[is+.25,dn-.25]){const m=new ne(l,d);m.position.set(v,(pt-.04)/2,g),m.castShadow=!0,this.group.add(m)}const c=new ne(new ft(t+.16,.1525,.01),new jn({color:"#e2e8f0",transparent:!0,opacity:.55,roughness:.8}));c.position.set(0,pt+.1525/2,Vt),this.group.add(c);const h=new ne(new ft(t+.16,.015,.014),new rn({color:"#ffffff"}));h.position.set(0,pt+.1525,Vt),this.group.add(h),this.ballMesh=new ne(new ys(Yn,18,18),new jn({color:"#ff9f1c",emissive:"#ff6b00",emissiveIntensity:.25,roughness:.3})),this.ballMesh.castShadow=!0,this.group.add(this.ballMesh);const u=new Ot(.085,.085,.014,24);u.rotateX(Math.PI/2),this.oppPaddle=new ne(u,new jn({color:"#ef4444",roughness:.4})),this.oppPaddle.position.set(0,pt+.28,dn+.25),this.group.add(this.oppPaddle);const f=new pl(.32,.36,32);f.rotateX(-Math.PI/2),this.footRing=new ne(f,new rn({color:"#4c8bf5",transparent:!0,opacity:.35})),this.footRing.position.set(0,.004,.05),this.group.add(this.footRing)}_buildHUD(){this.hud=document.createElement("div"),this.hud.id="minigame-hud",this.hud.className="hidden",this.hud.innerHTML=`
      <div class="mg-topbar">
        <div class="mg-scoreboard">
          <div class="mg-team" id="mg-team-player">
            <span class="mg-serve-icon" id="mg-serve-player">🏓</span>
            <span>GIOCATORE</span>
            <strong class="mg-pts" id="mg-score-player">0</strong>
          </div>
          <span class="mg-vs">-</span>
          <div class="mg-team" id="mg-team-ai">
            <strong class="mg-pts" id="mg-score-ai">0</strong>
            <span>AVVERSARIO</span>
            <span class="mg-serve-icon" id="mg-serve-ai">🏓</span>
          </div>
          <div class="mg-serve-meta" id="mg-serve-meta">Servizi: ●●</div>
        </div>

        <div id="mg-ball-type" class="mg-pill">Pronto</div>

        <div class="mg-right-actions">
          <span id="mg-gp-badge" class="mg-gp-badge hidden">🎮 Gamepad</span>
          <button id="mg-exit-btn" class="btn btn-danger btn-sm">✕ Esci</button>
        </div>
      </div>

      <div id="mg-feedback" class="mg-feedback"></div>

      <div id="mg-set-modal" class="mg-modal hidden">
        <div class="mg-modal-card">
          <h2 id="mg-modal-title">SET TERMINATO</h2>
          <p id="mg-modal-score">11 - 7</p>
          <button id="mg-play-again" class="btn btn-primary">🔄 Gioca ancora</button>
        </div>
      </div>

      <div class="mg-bottom-wrap">
        <div id="mg-serve-meter-wrap" class="mg-serve-meter hidden">
          <span class="mg-meter-label">🎯 Precisione Battuta</span>
          <div class="mg-meter-track">
            <div class="mg-meter-sweet"></div>
            <div class="mg-meter-cursor" id="mg-meter-cursor"></div>
          </div>
        </div>
        <div class="mg-move-hint">Muoviti: <kbd>A/D/W/S</kbd> · Visuale: Stick DX · Scelta colpo/battuta: <kbd>1-7</kbd></div>
        <div id="mg-controls" class="mg-controls"></div>
      </div>
    `,document.getElementById("viewport-container").appendChild(this.hud),this.hud.querySelector("#mg-exit-btn").addEventListener("click",()=>this.stop()),this.hud.querySelector("#mg-play-again").addEventListener("click",()=>this.resetMatch()),this._renderActionBar("rally")}_renderActionBar(e){const t=document.getElementById("mg-controls");if(!t)return;const n=e==="serve"?Ja:fc;t.innerHTML=n.map((r,a)=>`<button class="mg-stroke-btn ${e==="serve"?"is-serve":""}" data-idx="${a}">
            <kbd class="kb-badge">${r.key}</kbd>
            <kbd class="gp-badge ${this.gamepadConnected?"":"hidden"}">${r.gp}</kbd>
            <span>${r.label}</span>
          </button>`).join(""),t.querySelectorAll(".mg-stroke-btn").forEach(r=>{r.addEventListener("click",()=>{const a=parseInt(r.dataset.idx,10);this._handleActionIndex(a)})});const i=document.getElementById("mg-serve-meter-wrap");i&&i.classList.toggle("hidden",e!=="serve")}_onGamepadChange(e){const t=document.getElementById("mg-gp-badge");t&&t.classList.toggle("hidden",!e),this.hud.querySelectorAll(".gp-badge").forEach(n=>n.classList.toggle("hidden",!e))}start(){this.active=!0,this.group.visible=!0,this.hud.classList.remove("hidden"),this._savedCamPos=this.camera.position.clone(),this._savedOrbitTarget=this.orbit.target.clone(),this.camera.position.set(-2.35,2.55,-2.65),this.orbit.target.set(0,.85,1.65);const e=Qr("anim_top");e&&(this.timeline.fromJSON(e),this.idlePose=this.timeline.evaluatePose(e.totalFrames)),this.resetMatch()}stop(){this.active&&(this.active=!1,this.group.visible=!1,this.hud.classList.add("hidden"),this.ik.rig.modelRoot&&(this.ik.rig.modelRoot.position.set(0,0,0),this.ik.rig.modelRoot.rotation.set(0,0,0)),this._savedCamPos&&this.camera.position.copy(this._savedCamPos),this._savedOrbitTarget&&this.orbit.target.copy(this._savedOrbitTarget),this.cb.onExit())}resetMatch(){this.playerScore=0,this.aiScore=0,this.firstServer="player",this.playerPos={x:0,z:0},this.playerVel={x:0,z:0},this.playingStroke=null,document.getElementById("mg-set-modal").classList.add("hidden"),this._applyPoseWithOffset(this.idlePose,0,0,0),this._prepareNextServe()}_getCurrentServerInfo(){const e=this.playerScore+this.aiScore;if(this.playerScore>=10&&this.aiScore>=10)return{server:e%2===0?this.firstServer:this.firstServer==="player"?"ai":"player",remaining:1,isDeuce:!0};const i=Math.floor(e/2)%2===0?this.firstServer:this.firstServer==="player"?"ai":"player",r=2-e%2;return{server:i,remaining:r,isDeuce:!1}}_prepareNextServe(){const{server:e,remaining:t,isDeuce:n}=this._getCurrentServerInfo();this._updateScoreboard(e,t,n),this.playingStroke=null,this.hitChecked=!1,this.playerHasBounced=!1,this.opponentHasBounced=!1,this.ballMesh.visible=!0;const i=document.getElementById("mg-ball-type");e==="player"?(this.state="SERVE_PLAYER",this.ballPhase="waiting",this.serveMeterPhase=0,this._renderActionBar("serve"),i.textContent="🏓 Tocca a te battere! Centra il cursore e scegli il servizio",i.style.color="#fde047",this.ballPos.set(this.playerPos.x-.15,pt+.25,this.playerPos.z+.45),this.ballMesh.position.copy(this.ballPos)):(this.state="SERVE_AI",this.stateTimer=1.4,this.ballPhase="waiting",this._renderActionBar("rally"),i.textContent="🤖 Servizio Avversario...",i.style.color="#93c5fd",this.ballPos.set(0,pt+.25,dn-.1),this.ballMesh.position.copy(this.ballPos))}_handleActionIndex(e){if(this.active){if(this.state==="SERVE_PLAYER"){const t=Ja[e]||Ja[0];this._executePlayerServe(t)}else if(this.state==="RALLY"){const t=fc[e];t&&this.triggerStroke(t,e)}}}_executePlayerServe(e){const t=Math.abs(this.serveMeterPos-.5);let n=1,i=.2,r=`SERVIZIO: ${e.label}`,a="#86efac";t<=.12?(n=1.06,i=.08,r="SERVIZIO PERFETTO! 🎯",a="#fde047"):t>=.28&&(n=.85,i=.95,r="SERVIZIO IMPRECISO ⚠️",a="#f5a623"),this._showFeedback(r,a),this._renderActionBar("rally");const o=Qr(e.animId);o&&(this.playingStroke={hitFrame:6,spin:e.spin,id:e.animId},this.strokeAnim=o,this.strokeFrame=0,this.timeline.fromJSON(o)),this.hitChecked=!0,this.state="RALLY",this.ballPhase="serveBouncePlayer",this.playerHasBounced=!1,this.opponentHasBounced=!1;const l=He.clamp(this.playerPos.z+.65,is+.08,Vt-.65);this.ballPos.set(this.playerPos.x-.12,pt+.26,l);const d=(Math.random()-.5)*(.55+i),c=e.vz*n,h=(dn-.55-l)/c,u=(d-this.ballPos.x)/Math.max(h,.35);this.pendingServeBounceVy=e.bounceVy,this.ballVel.set(u,e.vyInit,c);const f=document.getElementById("mg-ball-type");f.textContent=`🏓 Servizio: ${e.label}`,f.style.color=a}triggerStroke(e,t=-1){const n=Qr(e.id);n&&(this.playingStroke=e,this.strokeAnim=n,this.strokeFrame=0,this.hitChecked=!1,this.timeline.fromJSON(n),this.hud.querySelectorAll(".mg-stroke-btn").forEach((i,r)=>{i.classList.toggle("active",r===t)}))}_computeBallisticVelocity(e,t,n,i){const r=Math.max(i,.2);return new A((t.x-e.x)/r,(t.y-e.y-.5*n*r*r)/r,(t.z-e.z)/r)}_pickIncomingType(){const e=["normal","backspin","lob","short"];this.ballType=e[Math.floor(Math.random()*e.length)];const t=document.getElementById("mg-ball-type"),n={normal:{text:"⚪ Palla Liscia (Top / Block)",color:"#93c5fd"},backspin:{text:"🟣 Palla Tagliata (Apertura / Push)",color:"#c4b5fd"},lob:{text:"🟡 Palla Alta! (Smash con Salto!)",color:"#fde047"},short:{text:"🟢 Palla Corta (Push / Passo Avanti!)",color:"#86efac"}};t.textContent=n[this.ballType].text,t.style.color=n[this.ballType].color}_serveFromAI(){this._pickIncomingType();const e=(Math.random()-.5)*.45,t=dn-.12;this.ballPos.set(e,pt+.28,t),this.oppPaddle.position.set(e,pt+.28,dn+.15);const n=new A(e*.85,pt+Yn,2.78);this.ballVel.copy(this._computeBallisticVelocity(this.ballPos,n,Xs,.24));const i=this.ballType==="short"?1.55+Math.random()*.22:.92+Math.random()*.45,r=(Math.random()-.5)*.95;this.pendingAITarget=new A(r,pt+Yn,i),this.state="RALLY",this.ballPhase="serveBounceAI",this.playerHasBounced=!1,this.opponentHasBounced=!1}_aiReturnBall(){this._pickIncomingType();const e=He.clamp(this.ballPos.x,-$t,$t),t=Math.max(this.ballPos.y,pt+.2),n=dn+.05;this.ballPos.set(e,t,n),this.oppPaddle.position.set(e,t,n+.12);const i=this.playerPos.x>=0?-1:1,r=He.clamp(i*(.18+Math.random()*.38)+(Math.random()-.5)*.18,-$t+.16,$t-.16),a=this.ballType==="short"?1.48+Math.random()*.25:.88+Math.random()*.48;let o=Xs;this.ballType==="backspin"&&(o*=.82);let l=.72;this.ballType==="lob"?l=1.05:this.ballType==="short"?l=.82:this.ballType==="normal"&&(l=.64);const d=new A(r,pt+Yn,a);this.ballVel.copy(this._computeBallisticVelocity(this.ballPos,d,o,l)),this.ballPhase="toPlayer",this.playerHasBounced=!1,this.opponentHasBounced=!1}_checkHit(){if(!this.playingStroke||this.hitChecked||this.ballPhase!=="toPlayer")return;const e=Math.abs(this.ballPos.z-(this.playerPos.z+.45)),t=e<=.78,n=this.ballPos.y>=pt-.12&&this.ballPos.y<=1.7;if(t&&n&&this.playerHasBounced){this.hitChecked=!0;const i=this.playingStroke,r=Math.hypot(this.ballPos.x-this.playerPos.x,e*.65);let a=1,o="COLPO!",l="#4cc38a";r<.48?(a=1.08,o="SWEET SPOT! ⚡",l="#fde047"):r>=.88&&(a=.72,o="SBILANCIATO! ⚠️",l="#f5a623"),this.ballType==="lob"&&i.id==="anim_smash_jump"&&r<.75?(o="SMASH PERFETTO! 💥",l="#fde047"):this.ballType==="backspin"&&(i.id==="anim_apertura"||i.id.includes("push"))&&r<.75&&(o="OTTIMA LETTURA! ✨",l="#a78bfa"),this._showFeedback(o,l);let d=2.65+Math.random()*.52;i.spin==="back"?d=2.25+Math.random()*.35:i.spin==="smash"&&(d=2.75+Math.random()*.42);const c=$t-.16;let h=(Math.random()-.5)*(c*1.4);r>=.88&&(h+=Math.sign(h||1)*.35,d+=.35);let u=Xs;i.spin==="top"?u*=1.25:i.spin==="smash"&&(u*=1.35);let f=.58;i.spin==="smash"?f=.34/a:i.spin==="top"?f=.5/a:i.spin==="back"&&(f=.72/a);const v=new A(h,pt+Yn,d);this.ballVel.copy(this._computeBallisticVelocity(this.ballPos,v,u,f)),this.ballPhase="toOpponent",this.opponentHasBounced=!1}}_awardPoint(e,t){if(this.state==="POINT_SCORED"||this.state==="SET_OVER")return;e==="player"?(this.playerScore+=1,this._showFeedback(`PUNTO GIOCATORE! (${t})`,"#4cc38a")):(this.aiScore+=1,this._showFeedback(`PUNTO AVVERSARIO (${t})`,"#e05a5a"));const{server:n,remaining:i,isDeuce:r}=this._getCurrentServerInfo();if(this._updateScoreboard(n,i,r),(this.playerScore>=11||this.aiScore>=11)&&Math.abs(this.playerScore-this.aiScore)>=2){this.state="SET_OVER";const o=document.getElementById("mg-set-modal"),l=document.getElementById("mg-modal-title"),d=document.getElementById("mg-modal-score");l.textContent=this.playerScore>this.aiScore?"🏆 HAI VINTO IL SET!":"😔 SET AVVERSARIO",d.textContent=`${this.playerScore} - ${this.aiScore}`,o.classList.remove("hidden")}else this.state="POINT_SCORED",this.stateTimer=1.35}_applyPoseWithOffset(e,t,n,i){if(!e)return;const r={};for(const[o,l]of Object.entries(e))r[o]={...l,px:l.px+this.playerPos.x,pz:l.pz+this.playerPos.z};const a=Math.abs(this.playerVel.x);if(a>.15&&!this.playingStroke){const o=Math.min(1,(a-.15)/1.2),l=Math.sin(this.shufflePhase),d=.5+.5*Math.cos(this.shufflePhase),c=Math.sign(this.playerVel.x),h=Math.max(0,l)*.08*o,u=Math.max(0,-l)*.08*o,f=.14*d*c*o,v=-.05*(1-d)*c*o;r.footL&&r.footR&&(c>0?(r.footL.px+=f,r.footR.px+=v):(r.footR.px+=f,r.footL.px+=v),r.footL.py+=h,r.footR.py+=u),r.poleKneeL&&(r.poleKneeL.px+=(.09*d+.04)*o),r.poleKneeR&&(r.poleKneeR.px-=(.09*d+.04)*o),r.hips&&(r.hips.py-=.035*o,r.hips.rz+=i,r.hips.rx+=n)}this.ik.rig.modelRoot&&(this.ik.rig.modelRoot.position.set(0,t,0),this.ik.rig.modelRoot.rotation.set(0,0,0)),this.ik.applyPose(r)}update(e){var c,h,u;if(!this.active)return;const t=this.input.poll();if(t.exitPressed){this.stop();return}if(Math.abs(t.lookX)>0||Math.abs(t.lookY)>0){const f=this.camera.position.clone().sub(this.orbit.target),v=new Xo().setFromVector3(f);v.theta-=t.lookX*e*2.2,v.phi=He.clamp(v.phi+t.lookY*e*1.6,.25,Math.PI*.48),f.setFromSpherical(v),this.camera.position.copy(this.orbit.target).add(f)}if(this.state==="SET_OVER"){t.confirmPressed&&this.resetMatch();return}if(this.state==="SERVE_PLAYER"||this.state==="SERVE_AI"||this.state==="RALLY"){const f=new A;this.camera.getWorldDirection(f),f.y=0,f.lengthSq()<1e-5&&f.set(0,0,1),f.normalize();const v=new A().crossVectors(f,new A(0,1,0)).normalize(),g=v.x*t.moveX+f.x*t.moveZ,m=v.z*t.moveX+f.z*t.moveZ,p=g*2.4,x=m*1.6;this.playerVel.x=He.lerp(this.playerVel.x,p,Math.min(1,e*14)),this.playerVel.z=He.lerp(this.playerVel.z,x,Math.min(1,e*14)),this.playerPos.x=He.clamp(this.playerPos.x+this.playerVel.x*e,Gr.minX,Gr.maxX),this.playerPos.z=He.clamp(this.playerPos.z+this.playerVel.z*e,Gr.minZ,Gr.maxZ),this.footRing.position.set(this.playerPos.x,.004,this.playerPos.z+.05)}const n=Math.hypot(this.playerVel.x,this.playerVel.z);n>.08&&(this.shufflePhase+=e*16);const i=n>.08?Math.abs(Math.sin(this.shufflePhase))*.024:0,r=-this.playerVel.x*.038,a=this.playerVel.z*.03;if(this.state==="SERVE_PLAYER"){this.serveMeterPhase+=e*3.6,this.serveMeterPos=.5+.5*Math.sin(this.serveMeterPhase);const f=document.getElementById("mg-meter-cursor");f&&(f.style.left=`${this.serveMeterPos*100}%`)}if(t.strokeIndex>=0?this._handleActionIndex(t.strokeIndex):this.state==="SERVE_PLAYER"&&t.confirmPressed&&this._handleActionIndex(0),this.playingStroke&&this.strokeAnim)if(this.strokeFrame+=e*this.strokeAnim.fps,!this.hitChecked&&this.strokeFrame>=this.playingStroke.hitFrame-2&&this.strokeFrame<=this.playingStroke.hitFrame+4&&this._checkHit(),this.strokeFrame>=this.strokeAnim.totalFrames){const f=this.timeline.evaluatePose(this.strokeAnim.totalFrames);this._applyPoseWithOffset(f,i,a,r),this.playingStroke=null,this.hud.querySelectorAll(".mg-stroke-btn").forEach(v=>v.classList.remove("active"))}else{const f=this.timeline.evaluatePose(this.strokeFrame);this._applyPoseWithOffset(f,i,a,r)}else this.idlePose&&this._applyPoseWithOffset(this.idlePose,i,a,r);if(this.state==="SERVE_PLAYER"){this.ballPos.set(this.playerPos.x-.15,pt+.25,this.playerPos.z+.45),this.ballMesh.position.copy(this.ballPos);return}if(this.state==="SERVE_AI"){this.stateTimer-=e,this.stateTimer<=0&&this._serveFromAI();return}if(this.state==="POINT_SCORED"){this.stateTimer-=e,this.stateTimer<=0&&this._prepareNextServe();return}if(this.state!=="RALLY")return;let o=Xs;this.ballPhase==="toPlayer"&&this.ballType==="backspin"&&(o*=.82),this.ballPhase==="toOpponent"&&((c=this.playingStroke)==null?void 0:c.spin)==="top"&&(o*=1.25),this.ballPhase==="toOpponent"&&((h=this.playingStroke)==null?void 0:h.spin)==="smash"&&(o*=1.35),this.ballVel.y+=o*e;const l=this.ballPos.z;if(this.ballPos.addScaledVector(this.ballVel,e),(l<Vt&&this.ballPos.z>=Vt||l>Vt&&this.ballPos.z<=Vt)&&Math.abs(this.ballPos.x)<=$t+.08&&this.ballPos.y<=pt+.1525+Yn){this.ballPhase==="toOpponent"||this.ballPhase==="serveBouncePlayer"?this._awardPoint("ai","Rete!"):this._awardPoint("player","Rete Avversario!");return}if(Math.abs(this.ballPos.x)<=$t&&this.ballPos.z>=is&&this.ballPos.z<=dn&&this.ballPos.y<=pt+Yn&&this.ballVel.y<0)if(this.ballPos.y=pt+Yn,this.ballVel.y=-this.ballVel.y*.82,this.ballPhase==="serveBouncePlayer"&&this.ballPos.z<Vt)this.ballVel.y=this.pendingServeBounceVy||2.3,this.ballPhase="toOpponent";else if(this.ballPhase==="serveBounceAI"&&this.ballPos.z>Vt){let f=Xs;this.ballType==="backspin"&&(f*=.82);const v=this.ballType==="lob"?1:this.ballType==="short"?.78:.68,g=this.pendingAITarget||new A(0,pt+Yn,1.15);this.ballVel.copy(this._computeBallisticVelocity(this.ballPos,g,f,v)),this.ballPhase="toPlayer"}else this.ballPhase==="toPlayer"&&this.ballPos.z<Vt?this.playerHasBounced=!0:this.ballPhase==="toOpponent"&&this.ballPos.z>Vt&&(this.opponentHasBounced=!0);this.ballPhase==="toOpponent"&&(this.oppPaddle.position.x=He.lerp(this.oppPaddle.position.x,He.clamp(this.ballPos.x,-$t,$t),Math.min(1,e*10)),this.oppPaddle.position.y=He.lerp(this.oppPaddle.position.y,Math.max(this.ballPos.y,pt+.16),Math.min(1,e*10))),this.ballPhase==="toPlayer"&&(this.ballPos.z<-.55||this.ballPos.y<.05)?this._awardPoint(this.playerHasBounced?"ai":"player",this.playerHasBounced?"Mancata!":"Palla fuori!"):this.ballPhase==="toOpponent"&&(this.ballPos.z>dn+.12||this.ballPos.y<.05)?this.opponentHasBounced?((u=this.playingStroke)==null?void 0:u.id)==="anim_smash_jump"&&Math.random()<.25?this._awardPoint("player","Smash Vincente!"):this._aiReturnBall():this._awardPoint("ai","Palla fuori!"):this.ballPhase==="serveBouncePlayer"&&this.ballPos.y<.05?this._awardPoint("ai","Servizio sbagliato!"):this.ballPhase==="serveBounceAI"&&this.ballPos.y<.05&&this._awardPoint("player","Servizio sbagliato Avversario!"),this.ballMesh.position.copy(this.ballPos)}_updateScoreboard(e,t,n){document.getElementById("mg-score-player").textContent=String(this.playerScore),document.getElementById("mg-score-ai").textContent=String(this.aiScore),document.getElementById("mg-serve-player").style.visibility=e==="player"?"visible":"hidden",document.getElementById("mg-serve-ai").style.visibility=e==="ai"?"visible":"hidden";const i="●".repeat(t);document.getElementById("mg-serve-meta").textContent=n?`VANTAGGI · Servizio: ${i}`:`Servizi: ${i}`}_showFeedback(e,t){const n=document.getElementById("mg-feedback");n.textContent=e,n.style.color=t,n.classList.remove("pop"),n.offsetWidth,n.classList.add("pop")}}const q_=document.getElementById("three-canvas"),pc=document.getElementById("viewport-container"),mn=new Dv({canvas:q_,antialias:!0});mn.setPixelRatio(Math.min(window.devicePixelRatio,2));mn.shadowMap.enabled=!0;mn.shadowMap.type=xc;mn.toneMapping=bc;mn.toneMappingExposure=1.1;const vn=new Nv;vn.background=new Se("#181b22");vn.fog=new dl("#181b22",8,22);const ei=new Xt(45,1,.05,50);ei.position.set(1.8,1.45,2.6);const Ps=new Eg(ei,mn.domElement);Ps.enableDamping=!0;Ps.dampingFactor=.08;Ps.target.set(0,.9,0);const K_=new rg(14412542,2764605,.9);vn.add(K_);const wn=new vl(16777215,2.1);wn.position.set(3,5,4);wn.castShadow=!0;wn.shadow.mapSize.set(2048,2048);wn.shadow.camera.near=.5;wn.shadow.camera.far=15;const da=2.5;wn.shadow.camera.left=-da;wn.shadow.camera.right=da;wn.shadow.camera.top=da;wn.shadow.camera.bottom=-da;wn.shadow.bias=-5e-4;vn.add(wn);const ch=new vl(6333946,.9);ch.position.set(-3,3,-3);vn.add(ch);const j_=new zi(30,30),Z_=new jn({color:"#1b1f27",roughness:.85,metalness:.1}),yl=new ne(j_,Z_);yl.rotation.x=-Math.PI/2;yl.receiveShadow=!0;vn.add(yl);const hh=new Mg(12,24,3883604,2501430);hh.position.y=.001;vn.add(hh);const Tt=new w_(vn),Ce=new P_(Tt),St=new C_(vn,Ce),xe=new L_;let xt=null,uh=!0,Ko=new A;const kt=new Fg(ei,mn.domElement);kt.setSize(.75);vn.add(kt.getHelper?kt.getHelper():kt);const Pt=new G_(xe,Ce,{onFrameChange:s=>Cn(s),onSelectTarget:s=>ca(s),onKeyframeEdited:()=>{Cn(xe.currentFrame),hn(),At.render()}}),At=new W_(xe,Ce,{onFrameChange:s=>Cn(s),onCurveEdited:()=>{bl(xe.currentFrame),hn(),Pt.render()}});kt.addEventListener("dragging-changed",s=>{Ps.enabled=!s.value,s.value&&Ce.targets.hips&&Ko.copy(Ce.targets.hips.position),!s.value&&xe.autoKey&&xt&&(xe.setTargetKeyframe(xt,Ce.targets[xt],xe.currentFrame),Pt.render(),At.fitView(),At.render(),hn())});kt.addEventListener("objectChange",()=>{if(!xt)return;const s=St.handleMeshes[xt],e=Ce.targets[xt];if(!(!s||!e)){if(xt==="hips"&&!Ce.footPinning){const t=s.position.clone().sub(Ko);for(const n of["footL","footR","poleKneeL","poleKneeR"])Ce.targets[n]&&Ce.targets[n].position.add(t);Ko.copy(s.position)}e.position.copy(s.position),e.rotation.copy(s.rotation),Ce.solve(),St.syncFromSolver(),Es()}});const mc=new ih,eo=new Me;let jo={x:0,y:0};mn.domElement.addEventListener("pointerdown",s=>{jo={x:s.clientX,y:s.clientY}});mn.domElement.addEventListener("pointerup",s=>{if(Math.hypot(s.clientX-jo.x,s.clientY-jo.y)>5||kt.dragging)return;const t=mn.domElement.getBoundingClientRect();eo.x=(s.clientX-t.left)/t.width*2-1,eo.y=-((s.clientY-t.top)/t.height)*2+1,mc.setFromCamera(eo,ei);const n=mc.intersectObjects(St.getPickableMeshes(),!1);if(n.length>0){const i=n[0].object.userData.ikId;i&&ca(i)}});function ca(s){xt=s,St.select(s);const e=St.handleMeshes[s];e?kt.attach(e):kt.detach(),document.querySelectorAll(".handle-pill").forEach(n=>{n.classList.toggle("active",n.dataset.id===s)});const t=Ce.targets[s];document.getElementById("selected-name").textContent=t?t.label:"Nessuno",Es(),Pt.setSelectedTarget(s),At.setSelectedTarget(s),hn()}function Es(){const s=xt?Ce.targets[xt]:null,e=["px","py","pz","rx","ry","rz"];if(!s){e.forEach(t=>document.getElementById(`inp-${t}`).value="");return}document.getElementById("inp-px").value=s.position.x.toFixed(3),document.getElementById("inp-py").value=s.position.y.toFixed(3),document.getElementById("inp-pz").value=s.position.z.toFixed(3),document.getElementById("inp-rx").value=He.radToDeg(s.rotation.x).toFixed(1),document.getElementById("inp-ry").value=He.radToDeg(s.rotation.y).toFixed(1),document.getElementById("inp-rz").value=He.radToDeg(s.rotation.z).toFixed(1)}function $_(){const s=[["px",(e,t)=>e.position.x=t],["py",(e,t)=>e.position.y=t],["pz",(e,t)=>e.position.z=t],["rx",(e,t)=>e.rotation.x=He.degToRad(t)],["ry",(e,t)=>e.rotation.y=He.degToRad(t)],["rz",(e,t)=>e.rotation.z=He.degToRad(t)]];for(const[e,t]of s)document.getElementById(`inp-${e}`).addEventListener("change",n=>{if(!xt||!Ce.targets[xt])return;const i=parseFloat(n.target.value);Number.isFinite(i)&&(t(Ce.targets[xt],i),Ce.solve(),St.syncFromSolver(),xe.autoKey&&(xe.setTargetKeyframe(xt,Ce.targets[xt],xe.currentFrame),Pt.render(),At.render()))})}function Q_(){const s=document.getElementById("handle-list");s.innerHTML="";for(const[e,t]of Object.entries(Ce.targets)){const n=document.createElement("button");n.className="handle-pill",n.dataset.id=e,n.innerHTML=`<span class="handle-dot" style="background:${t.color}"></span><span>${t.label}</span>`,n.addEventListener("click",()=>ca(e)),s.appendChild(n)}}function Cn(s){xe.currentFrame=Math.max(0,Math.min(xe.totalFrames,s)),document.getElementById("inp-frame").value=Math.round(xe.currentFrame),bl(xe.currentFrame),Pt.render(),At.render()}function bl(s){const e=xe.evaluatePose(s);Object.keys(e).length>0&&(Ce.applyPose(e),St.syncFromSolver(),Es())}function hn(){if(!uh||!xt){St.updateMotionPath([],!1);return}const s=xe.sampleMotionPath(xt,70);St.updateMotionPath(s,s.length>=2)}function $s(){xe.isPlaying=!xe.isPlaying;const s=document.getElementById("btn-play");s.textContent=xe.isPlaying?"⏸":"▶",s.classList.toggle("playing",xe.isPlaying)}function Jr(s){if(!s)return;const e=Qr(s);if(e){xe.fromJSON(e),document.getElementById("inp-total-frames").value=xe.totalFrames,document.getElementById("sel-fps").value=String(xe.fps),Cn(0),hn(),At.fitView(),At.render(),Pt.render();return}Ce.resetAllTargets();const t=Ce.restTargets,n=(i,r,a,o,l=0,d=0,c=0)=>{!Ce.targets[i]||!t[i]||(Ce.targets[i].position.set(t[i].position.x+r,t[i].position.y+a,t[i].position.z+o),Ce.targets[i].rotation.set(l,d,c))};if(s==="idle")n("handL",.04,-.04,.08),n("handR",-.04,-.04,.08);else if(s==="ready")n("footL",.14,.05,.05),n("footR",-.14,.05,-.05),n("poleKneeL",.12,-.05,.15),n("poleKneeR",-.12,-.05,.15),n("handL",.05,.06,.28),n("handR",-.06,.08,.3),n("head",0,-.08,.2);else if(s==="forehand")n("footL",.16,0,.12),n("footR",-.16,0,-.12),n("handR",.22,.24,.44),n("handL",.12,.05,.2);else if(s==="squat")n("footL",.1,.18,0),n("footR",-.1,.18,0),n("poleKneeL",.15,-.08,.25),n("poleKneeR",-.15,-.08,.25),n("handL",.02,-.1,.35),n("handR",-.02,-.1,.35);else if(s==="demo_anim"){xe.clear(),xe.totalFrames=90,document.getElementById("inp-total-frames").value=90,Jr("ready"),xe.setFullPoseKeyframe(Ce.targets,0,"bezier"),Ce.resetAllTargets(),n("footL",.15,0,.08),n("footR",-.16,0,-.1),n("handR",-.28,-.02,-.14),n("handL",.08,.08,.28),Ce.solve(),xe.setFullPoseKeyframe(Ce.targets,25,"bezier"),Jr("forehand"),xe.setFullPoseKeyframe(Ce.targets,48,"bezier"),Jr("ready"),xe.setFullPoseKeyframe(Ce.targets,90,"bezier"),Cn(0),hn(),At.fitView(),At.render(),Pt.render();return}Ce.solve(),St.syncFromSolver(),Es()}function J_(){$_(),document.getElementById("btn-reset-pose").addEventListener("click",()=>{Ce.resetAllTargets(),St.syncFromSolver(),Es()}),document.getElementById("btn-reset-handle").addEventListener("click",()=>{xt&&(Ce.resetTarget(xt),St.syncFromSolver(),Es())});const s=document.getElementById("btn-mode-translate"),e=document.getElementById("btn-mode-rotate"),t=E=>{kt.setMode(E),s.classList.toggle("active",E==="translate"),e.classList.toggle("active",E==="rotate")};s.addEventListener("click",()=>t("translate")),e.addEventListener("click",()=>t("rotate"));const n=document.getElementById("btn-space-toggle");n.addEventListener("click",()=>{const E=kt.space==="world"?"local":"world";kt.setSpace(E),n.textContent=E==="world"?"🌐 Globale":"📍 Locale"});const i=(E,w)=>{const S=document.getElementById(E),y=S.closest(".toggle-chip");S.addEventListener("change",()=>{y&&y.classList.toggle("active",S.checked),w(S.checked)})};i("chk-foot-pin",E=>{Ce.footPinning=E}),i("chk-body-follow",E=>{Ce.smartBodyFollow=E,Ce.solve(),St.syncFromSolver()}),i("chk-skeleton",E=>{Tt.setSkeletonVisible(E)}),i("chk-motion-path",E=>{uh=E,hn()}),i("chk-loop",E=>{xe.loop=E}),i("chk-autokey",E=>{xe.autoKey=E}),document.getElementById("btn-play").addEventListener("click",$s),document.getElementById("btn-stop").addEventListener("click",()=>{xe.isPlaying&&$s(),Cn(0)}),document.getElementById("btn-prev-key").addEventListener("click",()=>{const w=[...xe.getAllKeyframeFrames()].reverse().find(S=>S<xe.currentFrame);w!==void 0&&Cn(w)}),document.getElementById("btn-next-key").addEventListener("click",()=>{const w=xe.getAllKeyframeFrames().find(S=>S>xe.currentFrame);w!==void 0&&Cn(w)}),document.getElementById("inp-frame").addEventListener("change",E=>{Cn(parseInt(E.target.value,10)||0)}),document.getElementById("inp-total-frames").addEventListener("change",E=>{xe.totalFrames=Math.max(10,parseInt(E.target.value,10)||90),Pt.render(),At.render()}),document.getElementById("sel-fps").addEventListener("change",E=>{xe.fps=parseInt(E.target.value,10)||30});const r=()=>{xe.setFullPoseKeyframe(Ce.targets,xe.currentFrame),Pt.render(),At.fitView(),At.render(),hn()};document.getElementById("btn-add-key").addEventListener("click",r);const a=()=>{Pt.selectedKey?(xe.deleteTargetKeyframe(Pt.selectedKey.targetId,Pt.selectedKey.frame),Pt.selectedKey=null):xt&&xe.deleteTargetKeyframe(xt,xe.currentFrame),Pt.render(),At.render(),hn()};document.getElementById("btn-del-key").addEventListener("click",a),document.querySelectorAll(".tab-btn").forEach(E=>{E.addEventListener("click",()=>{document.querySelectorAll(".tab-btn").forEach(S=>S.classList.remove("active")),E.classList.add("active");const w=document.getElementById("animation-views");w.className=`view-${E.dataset.view}`,Pt.render(),At.render()})});const o=document.getElementById("bottom-dock"),l=document.getElementById("dock-resizer");let d=!1;l.addEventListener("pointerdown",E=>{d=!0,l.setPointerCapture(E.pointerId)}),l.addEventListener("pointermove",E=>{if(!d)return;const w=window.innerHeight-E.clientY;o.style.height=`${Math.max(150,Math.min(window.innerHeight*.65,w))}px`,as()}),l.addEventListener("pointerup",()=>{d=!1}),document.getElementById("preset-select").addEventListener("change",E=>{Jr(E.target.value),E.target.value=""});const c=["px","py","pz","rx","ry","rz"],h=()=>{for(const E of c){const w=Tt.batTransform[E];document.getElementById(`bat-${E}-rng`).value=w,document.getElementById(`bat-${E}-num`).value=w}};h();for(const E of c){const w=document.getElementById(`bat-${E}-rng`),S=document.getElementById(`bat-${E}-num`);w.addEventListener("input",()=>{const y=parseFloat(w.value);S.value=y,Tt.setBatTransform({[E]:y})}),S.addEventListener("input",()=>{const y=parseFloat(S.value);Number.isFinite(y)&&(w.value=y,Tt.setBatTransform({[E]:y}))})}document.getElementById("btn-reset-bat").addEventListener("click",()=>{Tt.resetBatTransform(),h()}),document.getElementById("btn-copy-bat").addEventListener("click",()=>{var S;const E=JSON.stringify(Tt.batTransform);(S=navigator.clipboard)==null||S.writeText(E);const w=document.getElementById("btn-copy-bat");w.textContent="✓",setTimeout(()=>w.textContent="📋",900)});const u=document.getElementById("bat-view-rng"),f=document.getElementById("bat-view-num");let v=null,g=null;const m=()=>{if(!Tt.batPivot||!Tt.batPivot.parent)return;v=Tt.batPivot.quaternion.clone();const E=ei.getWorldDirection(new A).negate(),w=Tt.batPivot.parent.getWorldQuaternion(new Be).invert();g=E.applyQuaternion(w).normalize()};u.addEventListener("pointerdown",m),u.addEventListener("input",()=>{if((!v||!g)&&m(),!v||!g)return;const E=parseFloat(u.value)||0;f.value=E;const S=new Be().setFromAxisAngle(g,He.degToRad(E)).multiply(v),y=new Nt().setFromQuaternion(S,"XYZ"),C=Tt.batSide==="left"?-1:1;Tt.setBatTransform({rx:Math.round(He.radToDeg(y.x)),ry:Math.round(He.radToDeg(y.y)*C),rz:Math.round(He.radToDeg(y.z)*C)}),h()});const p=()=>{v=null,g=null,u.value=0,f.value=0};u.addEventListener("pointerup",p),u.addEventListener("change",p),document.getElementById("bat-select").addEventListener("change",E=>{Tt.attachBatToHand(E.target.value),Ce.solve()}),document.getElementById("file-input").addEventListener("change",async E=>{const w=E.target.files[0];w&&await vc(w)});const x=document.getElementById("drop-overlay");window.addEventListener("dragover",E=>{E.preventDefault(),x.classList.remove("hidden")}),window.addEventListener("dragleave",E=>{E.relatedTarget===null&&x.classList.add("hidden")}),window.addEventListener("drop",async E=>{E.preventDefault(),x.classList.add("hidden");const w=E.dataTransfer.files[0];w&&/\.(glb|gltf)$/i.test(w.name)&&await vc(w)}),document.getElementById("btn-export-json").addEventListener("click",()=>{const E=new Blob([JSON.stringify(xe.toJSON(),null,2)],{type:"application/json"}),w=document.createElement("a");w.href=URL.createObjectURL(E),w.download="kinetic_animation.json",w.click()}),document.getElementById("json-input").addEventListener("change",async E=>{const w=E.target.files[0];if(!w)return;const S=await w.text();xe.fromJSON(JSON.parse(S)),document.getElementById("inp-total-frames").value=xe.totalFrames,document.getElementById("sel-fps").value=String(xe.fps),Cn(0),At.fitView(),At.render(),hn()});let b=!1;const _=kt.getHelper?kt.getHelper():kt,P=()=>{b=!b,document.body.classList.toggle("zen-mode",b),document.getElementById("btn-exit-zen").classList.toggle("hidden",!b),St.group.visible=!b,_.visible=!b,b?St.motionPathLine.visible=!1:hn(),as()};document.getElementById("btn-zen-mode").addEventListener("click",P),document.getElementById("btn-exit-zen").addEventListener("click",P);const R=new Y_(vn,ei,Ps,Ce,xe,{onExit:()=>{document.body.classList.remove("minigame-mode"),St.group.visible=!b,_.visible=!b,b||hn(),as()}});window.__miniGame=R,document.getElementById("btn-minigame").addEventListener("click",()=>{xe.isPlaying&&$s(),document.body.classList.add("minigame-mode"),St.group.visible=!1,_.visible=!1,St.motionPathLine.visible=!1,R.start(),as()}),window.addEventListener("keydown",E=>{var w;(w=window.__miniGame)!=null&&w.active||E.target.tagName==="INPUT"||E.target.tagName==="SELECT"||(E.code==="Space"?(E.preventDefault(),$s()):E.key==="h"||E.key==="H"?P():E.key==="g"||E.key==="G"?t("translate"):E.key==="r"||E.key==="R"?t("rotate"):E.key==="i"||E.key==="I"?r():E.key==="Delete"||E.key==="Backspace"?a():E.key==="Escape"&&(kt.detach(),xt=null,St.select(null)))})}async function fh(s,e){const t=document.getElementById("status-badge");t.textContent=`Caricamento ${e}...`,t.style.color="#f5a623";try{const n=await s();Ce.initFromRig(),Ce.solve(),St.rebuild(),Q_(),Pt.rebuildTrackList();const i=Ce.targets.handR?"handR":Object.keys(Ce.targets)[0];i&&ca(i);const r=document.getElementById("bat-select").value;Tt.batPivot?Tt.attachBatToHand(r):Tt.loadAndAttachBat("/table_tennis_bat.glb",r).catch(a=>console.warn("Bat non caricata:",a)),t.textContent=`✓ ${e} (${n.boneCount} ossa · ${n.detected.length} IK mappate)`,t.style.color="#4cc38a"}catch(n){console.error(n),t.textContent=`Errore caricamento: ${n.message}`,t.style.color="#e05a5a"}}async function vc(s){xe.clear(),await fh(()=>Tt.loadFromFile(s),s.name)}function as(){const s=pc.clientWidth,e=pc.clientHeight;ei.aspect=s/Math.max(e,1),ei.updateProjectionMatrix(),mn.setSize(s,e),Pt.render(),At.render()}window.addEventListener("resize",as);let gc=performance.now();function ph(s){var t;requestAnimationFrame(ph);const e=Math.min((s-gc)/1e3,.1);if(gc=s,(t=window.__miniGame)!=null&&t.active)window.__miniGame.update(e);else if(xe.isPlaying){let n=xe.currentFrame+e*xe.fps;n>xe.totalFrames&&(xe.loop?n=0:(n=xe.totalFrames,$s())),xe.currentFrame=n,document.getElementById("inp-frame").value=Math.round(n),bl(n),Pt.render(),At.render()}Ps.update(),mn.render(vn,ei)}J_();as();fh(()=>Tt.loadFromUrl("/rigged_character.glb"),"rigged_character.glb");requestAnimationFrame(ph);
