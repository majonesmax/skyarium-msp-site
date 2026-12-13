(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ih="170",Om=0,pu=1,km=2,Yf=1,Kf=2,mi=3,Ri=0,cn=1,gn=2,Si=0,nr=1,ln=2,mu=3,gu=4,Bm=5,fs=100,zm=101,Gm=102,Hm=103,Vm=104,Wm=200,jm=201,Xm=202,qm=203,_l=204,yl=205,Ym=206,Km=207,$m=208,Jm=209,Zm=210,Qm=211,eg=212,tg=213,ng=214,Ml=0,wl=1,Sl=2,cr=3,Al=4,El=5,Tl=6,Rl=7,$f=0,ig=1,sg=2,Ki=0,Jf=1,Zf=2,Qf=3,ep=4,rg=5,tp=6,Dh=7,bu="attached",ag="detached",np=300,lr=301,hr=302,Cl=303,Pl=304,Qo=306,bs=1e3,Wi=1001,No=1002,hn=1003,ip=1004,$r=1005,wn=1006,xo=1007,yi=1008,Ci=1009,sp=1010,rp=1011,ha=1012,Nh=1013,vs=1014,Xn=1015,ei=1016,Uh=1017,Fh=1018,ur=1020,ap=35902,op=1021,cp=1022,Nn=1023,lp=1024,hp=1025,ir=1026,dr=1027,Oh=1028,kh=1029,up=1030,Bh=1031,zh=1033,_o=33776,yo=33777,Mo=33778,wo=33779,Ll=35840,Il=35841,Dl=35842,Nl=35843,Ul=36196,Fl=37492,Ol=37496,kl=37808,Bl=37809,zl=37810,Gl=37811,Hl=37812,Vl=37813,Wl=37814,jl=37815,Xl=37816,ql=37817,Yl=37818,Kl=37819,$l=37820,Jl=37821,So=36492,Zl=36494,Ql=36495,dp=36283,eh=36284,th=36285,nh=36286,ua=2300,da=2301,fc=2302,vu=2400,xu=2401,_u=2402,og=2500,cg=0,fp=1,ih=2,lg=3200,hg=3201,pp=0,ug=1,Vi="",St="srgb",un="srgb-linear",ec="linear",At="srgb",Ss=7680,yu=519,dg=512,fg=513,pg=514,mp=515,mg=516,gg=517,bg=518,vg=519,sh=35044,Mu="300 es",Mi=2e3,Uo=2001;class wr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wu=1234567;const ea=Math.PI/180,fr=180/Math.PI;function Fn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function qt(i,e,t){return Math.max(e,Math.min(t,i))}function Gh(i,e){return(i%e+e)%e}function xg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function _g(i,e,t){return i!==e?(t-i)/(e-i):0}function ta(i,e,t){return(1-t)*i+t*e}function yg(i,e,t,n){return ta(i,e,1-Math.exp(-t*n))}function Mg(i,e=1){return e-Math.abs(Gh(i,e*2)-e)}function wg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ag(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Eg(i,e){return i+Math.random()*(e-i)}function Tg(i){return i*(.5-Math.random())}function Rg(i){i!==void 0&&(wu=i);let e=wu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cg(i){return i*ea}function Pg(i){return i*fr}function Lg(i){return(i&i-1)===0&&i!==0}function Ig(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ng(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const pt={DEG2RAD:ea,RAD2DEG:fr,generateUUID:Fn,clamp:qt,euclideanModulo:Gh,mapLinear:xg,inverseLerp:_g,lerp:ta,damp:yg,pingpong:Mg,smoothstep:wg,smootherstep:Sg,randInt:Ag,randFloat:Eg,randFloatSpread:Tg,seededRandom:Rg,degToRad:Cg,radToDeg:Pg,isPowerOfTwo:Lg,ceilPowerOfTwo:Ig,floorPowerOfTwo:Dg,setQuaternionFromProperEuler:Ng,normalize:Et,denormalize:jn};class ie{constructor(e=0,t=0){ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class it{constructor(e,t,n,s,r,a,o,c,l){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],_=s[1],v=s[4],b=s[7],A=s[2],M=s[5],S=s[8];return r[0]=a*x+o*_+c*A,r[3]=a*p+o*v+c*M,r[6]=a*m+o*b+c*S,r[1]=l*x+h*_+d*A,r[4]=l*p+h*v+d*M,r[7]=l*m+h*b+d*S,r[2]=u*x+f*_+g*A,r[5]=u*p+f*v+g*M,r[8]=u*m+f*b+g*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pc.makeScale(e,t)),this}rotate(e){return this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const pc=new it;function gp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ug(){const i=fa("canvas");return i.style.display="block",i}const Su={};function Jr(i){i in Su||(Su[i]=!0,console.warn(i))}function Fg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Og(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kg(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ct={enabled:!0,workingColorSpace:un,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===At&&(i.r=Ai(i.r),i.g=Ai(i.g),i.b=Ai(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===At&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vi?ec:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Au=[.64,.33,.3,.6,.15,.06],Eu=[.2126,.7152,.0722],Tu=[.3127,.329],Ru=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[un]:{primaries:Au,whitePoint:Tu,transfer:ec,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:Eu,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:Au,whitePoint:Tu,transfer:At,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:Eu,outputColorSpaceConfig:{drawingBufferColorSpace:St}}});let As;class Bg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{As===void 0&&(As=fa("canvas")),As.width=e.width,As.height=e.height;const n=As.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=As}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=fa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zg=0;class bp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mc(s[a].image)):r.push(mc(s[a]))}else r=mc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gg=0;class Yt extends wr{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Wi,s=Wi,r=wn,a=yi,o=Nn,c=Ci,l=Yt.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Fn(),this.name="",this.source=new bp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bs:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bs:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=np;Yt.DEFAULT_ANISOTROPY=1;class vt{constructor(e=0,t=0,n=0,s=1){vt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,b=(f+1)/2,A=(m+1)/2,M=(h+u)/4,S=(d+x)/4,E=(g+p)/4;return v>b&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=S/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=S/r,s=E/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hg extends wr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Yt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new bp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends Hg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class vp extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vg extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==u||l!==f||h!==g){let p=1-o;const m=c*u+l*f+h*g+d*x,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const A=Math.sqrt(v),M=Math.atan2(A,m*_);p=Math.sin(p*M)/A,o=Math.sin(o*M)/A}const b=o*_;if(c=c*p+u*b,l=l*p+f*b,h=h*p+g*b,d=d*p+x*b,p===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=A,l*=A,h*=A,d*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-o*f,e[t+2]=l*g+h*f+o*u-c*d,e[t+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const gc=new I,Pu=new bn;class On{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),Pa.subVectors(this.max,Nr),Es.subVectors(e.a,Nr),Ts.subVectors(e.b,Nr),Rs.subVectors(e.c,Nr),Ii.subVectors(Ts,Es),Di.subVectors(Rs,Ts),es.subVectors(Es,Rs);let t=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-es.z,es.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,es.z,0,-es.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-es.y,es.x,0];return!bc(t,Es,Ts,Rs,Pa)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,Es,Ts,Rs,Pa))?!1:(La.crossVectors(Ii,Di),t=[La.x,La.y,La.z],bc(t,Es,Ts,Rs,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ci=[new I,new I,new I,new I,new I,new I,new I,new I],zn=new I,Ca=new On,Es=new I,Ts=new I,Rs=new I,Ii=new I,Di=new I,es=new I,Nr=new I,Pa=new I,La=new I,ts=new I;function bc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);const o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=e.dot(ts),l=t.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Wg=new On,Ur=new I,vc=new I;class ii{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);const t=Ur.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(vc)),this.expandByPoint(Ur.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const li=new I,xc=new I,Ia=new I,Ni=new I,_c=new I,Da=new I,yc=new I;class Sa{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xc.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(xc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ia),o=Ni.dot(this.direction),c=-Ni.dot(Ia),l=Ni.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xc).addScaledVector(Ia,u),f}intersectSphere(e,t){li.subVectors(e.center,this.origin);const n=li.dot(this.direction),s=li.dot(li)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,s,r){_c.subVectors(t,e),Da.subVectors(n,e),yc.crossVectors(_c,Da);let a=this.direction.dot(yc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,e);const c=o*this.direction.dot(Da.crossVectors(Ni,Da));if(c<0)return null;const l=o*this.direction.dot(_c.cross(Ni));if(l<0||c+l>a)return null;const h=-o*Ni.dot(yc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,g,x,p){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,x,p)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,g,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,g=l*h,x=l*d;t[0]=u+x*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,g=l*h,x=l*d;t[0]=u-x*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,x=o*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){const u=a*c,f=a*l,g=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jg,e,Xg)}lookAt(e,t,n){const s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ui.crossVectors(n,xn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ui.crossVectors(n,xn)),Ui.normalize(),Na.crossVectors(xn,Ui),s[0]=Ui.x,s[4]=Na.x,s[8]=xn.x,s[1]=Ui.y,s[5]=Na.y,s[9]=xn.y,s[2]=Ui.z,s[6]=Na.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],v=n[7],b=n[11],A=n[15],M=s[0],S=s[4],E=s[8],w=s[12],y=s[1],P=s[5],F=s[9],O=s[13],U=s[2],G=s[6],k=s[10],C=s[14],D=s[3],W=s[7],Q=s[11],K=s[15];return r[0]=a*M+o*y+c*U+l*D,r[4]=a*S+o*P+c*G+l*W,r[8]=a*E+o*F+c*k+l*Q,r[12]=a*w+o*O+c*C+l*K,r[1]=h*M+d*y+u*U+f*D,r[5]=h*S+d*P+u*G+f*W,r[9]=h*E+d*F+u*k+f*Q,r[13]=h*w+d*O+u*C+f*K,r[2]=g*M+x*y+p*U+m*D,r[6]=g*S+x*P+p*G+m*W,r[10]=g*E+x*F+p*k+m*Q,r[14]=g*w+x*O+p*C+m*K,r[3]=_*M+v*y+b*U+A*D,r[7]=_*S+v*P+b*G+A*W,r[11]=_*E+v*F+b*k+A*Q,r[15]=_*w+v*O+b*C+A*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*c*d-s*l*d-r*o*u+n*l*u+s*o*f-n*c*f)+x*(+t*c*f-t*l*u+r*a*u-s*a*f+s*l*h-r*c*h)+p*(+t*l*d-t*o*f-r*a*d+n*a*f+r*o*h-n*l*h)+m*(-s*o*h-t*c*d+t*o*u+s*a*d-n*a*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],_=d*p*l-x*u*l+x*c*f-o*p*f-d*c*m+o*u*m,v=g*u*l-h*p*l-g*c*f+a*p*f+h*c*m-a*u*m,b=h*x*l-g*d*l+g*o*f-a*x*f-h*o*m+a*d*m,A=g*d*c-h*x*c-g*o*u+a*x*u+h*o*p-a*d*p,M=t*_+n*v+s*b+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return e[0]=_*S,e[1]=(x*u*r-d*p*r-x*s*f+n*p*f+d*s*m-n*u*m)*S,e[2]=(o*p*r-x*c*r+x*s*l-n*p*l-o*s*m+n*c*m)*S,e[3]=(d*c*r-o*u*r-d*s*l+n*u*l+o*s*f-n*c*f)*S,e[4]=v*S,e[5]=(h*p*r-g*u*r+g*s*f-t*p*f-h*s*m+t*u*m)*S,e[6]=(g*c*r-a*p*r-g*s*l+t*p*l+a*s*m-t*c*m)*S,e[7]=(a*u*r-h*c*r+h*s*l-t*u*l-a*s*f+t*c*f)*S,e[8]=b*S,e[9]=(g*d*r-h*x*r-g*n*f+t*x*f+h*n*m-t*d*m)*S,e[10]=(a*x*r-g*o*r+g*n*l-t*x*l-a*n*m+t*o*m)*S,e[11]=(h*o*r-a*d*r-h*n*l+t*d*l+a*n*f-t*o*f)*S,e[12]=A*S,e[13]=(h*x*s-g*d*s+g*n*u-t*x*u-h*n*p+t*d*p)*S,e[14]=(g*o*s-a*x*s-g*n*c+t*x*c+a*n*p-t*o*p)*S,e[15]=(a*d*s-h*o*s+h*n*c-t*d*c-a*n*u+t*o*u)*S,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,g=r*d,x=a*h,p=a*d,m=o*d,_=c*l,v=c*h,b=c*d,A=n.x,M=n.y,S=n.z;return s[0]=(1-(x+m))*A,s[1]=(f+b)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(f-b)*M,s[5]=(1-(u+m))*M,s[6]=(p+_)*M,s[7]=0,s[8]=(g+v)*S,s[9]=(p-_)*S,s[10]=(1-(u+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Cs.set(s[0],s[1],s[2]).length();const a=Cs.set(s[4],s[5],s[6]).length(),o=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);const l=1/r,h=1/a,d=1/o;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Mi){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s);let f,g;if(o===Mi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Uo)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Mi){const c=this.elements,l=1/(t-e),h=1/(n-s),d=1/(a-r),u=(t+e)*l,f=(n+s)*h;let g,x;if(o===Mi)g=(a+r)*d,x=-2*d;else if(o===Uo)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Cs=new I,Gn=new Xe,jg=new I(0,0,0),Xg=new I(1,1,1),Ui=new I,Na=new I,xn=new I,Lu=new Xe,Iu=new bn;class Kn{constructor(e=0,t=0,n=0,s=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class Hh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qg=0;const Du=new I,Ps=new bn,hi=new Xe,Ua=new I,Fr=new I,Yg=new I,Kg=new bn,Nu=new I(1,0,0),Uu=new I(0,1,0),Fu=new I(0,0,1),Ou={type:"added"},$g={type:"removed"},Ls={type:"childadded",child:null},Mc={type:"childremoved",child:null};class It extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new I,t=new Kn,n=new bn,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new it}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(Nu,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nu,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ua.copy(e):Ua.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Fr,Ua,this.up):hi.lookAt(Ua,Fr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(hi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($g),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,Yg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}It.DEFAULT_UP=new I(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new I,ui=new I,wc=new I,di=new I,Is=new I,Ds=new I,ku=new I,Sc=new I,Ac=new I,Ec=new I,Tc=new vt,Rc=new vt,Cc=new vt;class Dn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),ui.subVectors(n,t),wc.subVectors(e,t);const a=Hn.dot(Hn),o=Hn.dot(ui),c=Hn.dot(wc),l=ui.dot(ui),h=ui.dot(wc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(a,di.y),c.addScaledVector(o,di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Tc.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Tc.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Tc,r.x),a.addScaledVector(Rc,r.y),a.addScaledVector(Cc,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),ui.subVectors(e,t),Hn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Hn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Dn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Is.subVectors(s,n),Ds.subVectors(r,n),Sc.subVectors(e,n);const c=Is.dot(Sc),l=Ds.dot(Sc);if(c<=0&&l<=0)return t.copy(n);Ac.subVectors(e,s);const h=Is.dot(Ac),d=Ds.dot(Ac);if(h>=0&&d<=h)return t.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Is,a);Ec.subVectors(e,r);const f=Is.dot(Ec),g=Ds.dot(Ec);if(g>=0&&f<=g)return t.copy(r);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ds,o);const p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return ku.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(ku,o);const m=1/(p+x+u);return a=x*m,o=u*m,t.copy(n).addScaledVector(Is,a).addScaledVector(Ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function Pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Gh(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Pc(a,r,e+1/3),this.g=Pc(a,r,e),this.b=Pc(a,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const n=xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return ct.fromWorkingColorSpace(nn.copy(this),e),Math.round(qt(nn.r*255,0,255))*65536+Math.round(qt(nn.g*255,0,255))*256+Math.round(qt(nn.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(nn.copy(this),t);const n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=St){ct.fromWorkingColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,s=nn.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(Fa);const n=ta(Fi.h,Fa.h,t),s=ta(Fi.s,Fa.s,t),r=ta(Fi.l,Fa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new xe;xe.NAMES=xp;let Jg=0;class Yn extends wr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Fn(),this.name="",this.blending=nr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=yl,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_l&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Sn extends Yn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=$f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zt=new I,Oa=new ie;class rt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sh&&(e.usage=this.usage),e}}class _p extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yp extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ge extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Zg=0;const Ln=new Xe,Lc=new It,Ns=new I,_n=new On,Or=new On,Jt=new I;class Ze extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gp(e)?yp:_p)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ge(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(_n.min,Or.min),_n.expandByPoint(Jt),Jt.addVectors(_n.max,Or.max),_n.expandByPoint(Jt)):(_n.expandByPoint(Or.min),_n.expandByPoint(Or.max))}_n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Jt.fromBufferAttribute(o,l),c&&(Ns.fromBufferAttribute(e,l),Jt.add(Ns)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new I,c[E]=new I;const l=new I,h=new I,d=new I,u=new ie,f=new ie,g=new ie,x=new I,p=new I;function m(E,w,y){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,E),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[E].add(x),o[w].add(x),o[y].add(x),c[E].add(p),c[w].add(p),c[y].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,w=_.length;E<w;++E){const y=_[E],P=y.start,F=y.count;for(let O=P,U=P+F;O<U;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const v=new I,b=new I,A=new I,M=new I;function S(E){A.fromBufferAttribute(s,E),M.copy(A);const w=o[E];v.copy(w),v.sub(A.multiplyScalar(A.dot(w))).normalize(),b.crossVectors(M,w);const P=b.dot(c[E])<0?-1:1;a.setXYZW(E,v.x,v.y,v.z,P)}for(let E=0,w=_.length;E<w;++E){const y=_[E],P=y.start,F=y.count;for(let O=P,U=P+F;O<U;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let m=0;m<h;m++)u[g++]=l[f++]}return new rt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ze,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bu=new Xe,ns=new Sa,ka=new ii,zu=new I,Ba=new I,za=new I,Ga=new I,Ic=new I,Ha=new I,Gu=new I,Va=new I;class Ye extends It{constructor(e=new Ze,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(Ic.fromBufferAttribute(d,e),a?Ha.addScaledVector(Ic,h):Ha.addScaledVector(Ic.sub(t),h))}t.add(Ha)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),ns.copy(e.ray).recast(e.near),!(ka.containsPoint(ns.origin)===!1&&(ns.intersectSphere(ka,zu)===null||ns.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Bu.copy(r).invert(),ns.copy(e.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,A=v;b<A;b+=3){const M=o.getX(b),S=o.getX(b+1),E=o.getX(b+2);s=Wa(this,m,e,n,l,h,d,M,S,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const _=o.getX(p),v=o.getX(p+1),b=o.getX(p+2);s=Wa(this,a,e,n,l,h,d,_,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,A=v;b<A;b+=3){const M=b,S=b+1,E=b+2;s=Wa(this,m,e,n,l,h,d,M,S,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const _=p,v=p+1,b=p+2;s=Wa(this,a,e,n,l,h,d,_,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function Qg(i,e,t,n,s,r,a,o){let c;if(e.side===cn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ri,o),c===null)return null;Va.copy(o),Va.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Va);return l<t.near||l>t.far?null:{distance:l,point:Va.clone(),object:i}}function Wa(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ba),i.getVertexPosition(c,za),i.getVertexPosition(l,Ga);const h=Qg(i,e,t,n,Ba,za,Ga,Gu);if(h){const d=new I;Dn.getBarycoord(Gu,Ba,za,Ga,d),s&&(h.uv=Dn.getInterpolatedAttribute(s,o,c,l,d,new ie)),r&&(h.uv1=Dn.getInterpolatedAttribute(r,o,c,l,d,new ie)),a&&(h.normal=Dn.getInterpolatedAttribute(a,o,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new I,materialIndex:0};Dn.getNormal(Ba,za,Ga,u.normal),h.face=u,h.barycoord=d}return h}class An extends Ze{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(d,2));function g(x,p,m,_,v,b,A,M,S,E,w){const y=b/S,P=A/E,F=b/2,O=A/2,U=M/2,G=S+1,k=E+1;let C=0,D=0;const W=new I;for(let Q=0;Q<k;Q++){const K=Q*P-O;for(let ge=0;ge<G;ge++){const le=ge*y-F;W[x]=le*_,W[p]=K*v,W[m]=U,l.push(W.x,W.y,W.z),W[x]=0,W[p]=0,W[m]=M>0?1:-1,h.push(W.x,W.y,W.z),d.push(ge/S),d.push(1-Q/E),C+=1}}for(let Q=0;Q<E;Q++)for(let K=0;K<S;K++){const ge=u+K+G*Q,le=u+K+G*(Q+1),j=u+(K+1)+G*(Q+1),se=u+(K+1)+G*Q;c.push(ge,le,se),c.push(le,j,se),D+=6}o.addGroup(f,D,w),f+=D,u+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function pr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=pr(i[t]);for(const s in n)e[s]=n[s]}return e}function e0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const pa={clone:pr,merge:on};var t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zt extends Yn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class wp extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new I,Hu=new ie,Vu=new ie;class sn extends wp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Vu),t.subVectors(Vu,Hu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ea*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Us=-90,Fs=1;class i0 extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(Us,Fs,e,t);s.layers=this.layers,this.add(s);const r=new sn(Us,Fs,e,t);r.layers=this.layers,this.add(r);const a=new sn(Us,Fs,e,t);a.layers=this.layers,this.add(a);const o=new sn(Us,Fs,e,t);o.layers=this.layers,this.add(o);const c=new sn(Us,Fs,e,t);c.layers=this.layers,this.add(c);const l=new sn(Us,Fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sp extends Yt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:lr,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class s0 extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Si});r.uniforms.tEquirect.value=t;const a=new Ye(s,r),o=t.minFilter;return t.minFilter===yi&&(t.minFilter=wn),new i0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Dc=new I,r0=new I,a0=new it;class us{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Dc.subVectors(n,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Dc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||a0.getNormalMatrix(e),s=this.coplanarPoint(Dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const is=new ii,ja=new I;class Vh{constructor(e=new us,t=new us,n=new us,s=new us,r=new us,a=new us){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],p=s[11],m=s[12],_=s[13],v=s[14],b=s[15];if(n[0].setComponents(c-r,u-l,p-f,b-m).normalize(),n[1].setComponents(c+r,u+l,p+f,b+m).normalize(),n[2].setComponents(c+a,u+h,p+g,b+_).normalize(),n[3].setComponents(c-a,u-h,p-g,b-_).normalize(),n[4].setComponents(c-o,u-d,p-x,b-v).normalize(),t===Mi)n[5].setComponents(c+o,u+d,p+x,b+v).normalize();else if(t===Uo)n[5].setComponents(o,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ap(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function o0(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const x=d[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}class Zi extends Ze{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const _=m*u-a;for(let v=0;v<l;v++){const b=v*d-r;g.push(b,-_,0),x.push(0,0,1),p.push(v/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){const v=_+l*m,b=_+l*(m+1),A=_+1+l*(m+1),M=_+1+l*m;f.push(v,b,M),f.push(b,A,M)}this.setIndex(f),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.width,e.height,e.widthSegments,e.heightSegments)}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,f0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,I0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#endif`,eb=`#ifdef USE_ENVMAP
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
#endif`,tb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ib=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rb=`PhysicalMaterial material;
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
#endif`,ab=`struct PhysicalMaterial {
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
}`,ob=`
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
#endif`,cb=`#if defined( RE_IndirectDiffuse )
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
#endif`,lb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ub=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,db=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bb=`#if defined( USE_POINTS_UV )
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
#endif`,vb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_b=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wb=`#ifdef USE_MORPHTARGETS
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
#endif`,Sb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ab=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pb=`#ifdef USE_NORMALMAP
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
#endif`,Lb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ib=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Db=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ob=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xb=`float getShadowMask() {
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
}`,qb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yb=`#ifdef USE_SKINNING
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
#endif`,Kb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$b=`#ifdef USE_SKINNING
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
#endif`,Jb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cv=`uniform sampler2D t2D;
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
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
}`,_v=`uniform vec3 diffuse;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,wv=`#define LAMBERT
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
}`,Av=`#define MATCAP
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
}`,Ev=`#define MATCAP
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,Uv=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,kv=`uniform vec3 color;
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
}`,Bv=`uniform float rotation;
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
}`,zv=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:c0,alphahash_pars_fragment:l0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:d0,alphatest_pars_fragment:f0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:b0,begin_vertex:v0,beginnormal_vertex:x0,bsdfs:_0,iridescence_fragment:y0,bumpmap_pars_fragment:M0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:A0,clipping_planes_vertex:E0,color_fragment:T0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:P0,common:L0,cube_uv_reflection_fragment:I0,defaultnormal_vertex:D0,displacementmap_pars_vertex:N0,displacementmap_vertex:U0,emissivemap_fragment:F0,emissivemap_pars_fragment:O0,colorspace_fragment:k0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:G0,envmap_pars_fragment:H0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:eb,envmap_vertex:W0,fog_vertex:j0,fog_pars_vertex:X0,fog_fragment:q0,fog_pars_fragment:Y0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:$0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Z0,lights_pars_begin:Q0,lights_toon_fragment:tb,lights_toon_pars_fragment:nb,lights_phong_fragment:ib,lights_phong_pars_fragment:sb,lights_physical_fragment:rb,lights_physical_pars_fragment:ab,lights_fragment_begin:ob,lights_fragment_maps:cb,lights_fragment_end:lb,logdepthbuf_fragment:hb,logdepthbuf_pars_fragment:ub,logdepthbuf_pars_vertex:db,logdepthbuf_vertex:fb,map_fragment:pb,map_pars_fragment:mb,map_particle_fragment:gb,map_particle_pars_fragment:bb,metalnessmap_fragment:vb,metalnessmap_pars_fragment:xb,morphinstance_vertex:_b,morphcolor_vertex:yb,morphnormal_vertex:Mb,morphtarget_pars_vertex:wb,morphtarget_vertex:Sb,normal_fragment_begin:Ab,normal_fragment_maps:Eb,normal_pars_fragment:Tb,normal_pars_vertex:Rb,normal_vertex:Cb,normalmap_pars_fragment:Pb,clearcoat_normal_fragment_begin:Lb,clearcoat_normal_fragment_maps:Ib,clearcoat_pars_fragment:Db,iridescence_pars_fragment:Nb,opaque_fragment:Ub,packing:Fb,premultiplied_alpha_fragment:Ob,project_vertex:kb,dithering_fragment:Bb,dithering_pars_fragment:zb,roughnessmap_fragment:Gb,roughnessmap_pars_fragment:Hb,shadowmap_pars_fragment:Vb,shadowmap_pars_vertex:Wb,shadowmap_vertex:jb,shadowmask_pars_fragment:Xb,skinbase_vertex:qb,skinning_pars_vertex:Yb,skinning_vertex:Kb,skinnormal_vertex:$b,specularmap_fragment:Jb,specularmap_pars_fragment:Zb,tonemapping_fragment:Qb,tonemapping_pars_fragment:ev,transmission_fragment:tv,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:av,background_vert:ov,background_frag:cv,backgroundCube_vert:lv,backgroundCube_frag:hv,cube_vert:uv,cube_frag:dv,depth_vert:fv,depth_frag:pv,distanceRGBA_vert:mv,distanceRGBA_frag:gv,equirect_vert:bv,equirect_frag:vv,linedashed_vert:xv,linedashed_frag:_v,meshbasic_vert:yv,meshbasic_frag:Mv,meshlambert_vert:wv,meshlambert_frag:Sv,meshmatcap_vert:Av,meshmatcap_frag:Ev,meshnormal_vert:Tv,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Pv,meshphysical_vert:Lv,meshphysical_frag:Iv,meshtoon_vert:Dv,meshtoon_frag:Nv,points_vert:Uv,points_frag:Fv,shadow_vert:Ov,shadow_frag:kv,sprite_vert:Bv,sprite_frag:zv},Pe={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Qn={basic:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new xe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:on([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:on([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:on([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new xe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:on([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:on([Pe.points,Pe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:on([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:on([Pe.common,Pe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:on([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:on([Pe.sprite,Pe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:on([Pe.common,Pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:on([Pe.lights,Pe.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Qn.physical={uniforms:on([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Xa={r:0,b:0,g:0},ss=new Kn,Gv=new Xe;function Hv(i,e,t,n,s,r,a){const o=new xe(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1;const b=g(_);b===null?m(o,c):b&&b.isColor&&(m(b,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(_,v){const b=g(v);b&&(b.isCubeTexture||b.mapping===Qo)?(h===void 0&&(h=new Ye(new An(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:pr(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(v.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(ss)),h.material.toneMapped=ct.getTransfer(b.colorSpace)!==At,(d!==b||u!==b.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=b,u=b.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ye(new Zi(2,2),new Zt({name:"BackgroundMaterial",uniforms:pr(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ct.getTransfer(b.colorSpace)!==At,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,v){_.getRGB(Xa,Mp(i)),n.buffers.color.setClear(Xa.r,Xa.g,Xa.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),c=v,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(o,c)},render:x,addToRenderList:p}}function Vv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(y,P,F,O,U){let G=!1;const k=d(O,F,P);r!==k&&(r=k,l(r.object)),G=f(y,O,F,U),G&&g(y,O,F,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,b(y,P,F,O),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,P,F){const O=F.wireframe===!0;let U=n[y.id];U===void 0&&(U={},n[y.id]=U);let G=U[P.id];G===void 0&&(G={},U[P.id]=G);let k=G[O];return k===void 0&&(k=u(c()),G[O]=k),k}function u(y){const P=[],F=[],O=[];for(let U=0;U<t;U++)P[U]=0,F[U]=0,O[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,P,F,O){const U=r.attributes,G=P.attributes;let k=0;const C=F.getAttributes();for(const D in C)if(C[D].location>=0){const Q=U[D];let K=G[D];if(K===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),Q===void 0||Q.attribute!==K||K&&Q.data!==K.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function g(y,P,F,O){const U={},G=P.attributes;let k=0;const C=F.getAttributes();for(const D in C)if(C[D].location>=0){let Q=G[D];Q===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));const K={};K.attribute=Q,Q&&Q.data&&(K.data=Q.data),U[D]=K,k++}r.attributes=U,r.attributesNum=k,r.index=O}function x(){const y=r.newAttributes;for(let P=0,F=y.length;P<F;P++)y[P]=0}function p(y){m(y,0)}function m(y,P){const F=r.newAttributes,O=r.enabledAttributes,U=r.attributeDivisors;F[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),U[y]!==P&&(i.vertexAttribDivisor(y,P),U[y]=P)}function _(){const y=r.newAttributes,P=r.enabledAttributes;for(let F=0,O=P.length;F<O;F++)P[F]!==y[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function v(y,P,F,O,U,G,k){k===!0?i.vertexAttribIPointer(y,P,F,U,G):i.vertexAttribPointer(y,P,F,O,U,G)}function b(y,P,F,O){x();const U=O.attributes,G=F.getAttributes(),k=P.defaultAttributeValues;for(const C in G){const D=G[C];if(D.location>=0){let W=U[C];if(W===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(W=y.instanceColor)),W!==void 0){const Q=W.normalized,K=W.itemSize,ge=e.get(W);if(ge===void 0)continue;const le=ge.buffer,j=ge.type,se=ge.bytesPerElement,Y=j===i.INT||j===i.UNSIGNED_INT||W.gpuType===Nh;if(W.isInterleavedBufferAttribute){const J=W.data,de=J.stride,me=W.offset;if(J.isInstancedInterleavedBuffer){for(let ve=0;ve<D.locationSize;ve++)m(D.location+ve,J.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ve=0;ve<D.locationSize;ve++)p(D.location+ve);i.bindBuffer(i.ARRAY_BUFFER,le);for(let ve=0;ve<D.locationSize;ve++)v(D.location+ve,K/D.locationSize,j,Q,de*se,(me+K/D.locationSize*ve)*se,Y)}else{if(W.isInstancedBufferAttribute){for(let J=0;J<D.locationSize;J++)m(D.location+J,W.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let J=0;J<D.locationSize;J++)p(D.location+J);i.bindBuffer(i.ARRAY_BUFFER,le);for(let J=0;J<D.locationSize;J++)v(D.location+J,K/D.locationSize,j,Q,K*se,K/D.locationSize*J*se,Y)}}else if(k!==void 0){const Q=k[C];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(D.location,Q);break;case 3:i.vertexAttrib3fv(D.location,Q);break;case 4:i.vertexAttrib4fv(D.location,Q);break;default:i.vertexAttrib1fv(D.location,Q)}}}}_()}function A(){E();for(const y in n){const P=n[y];for(const F in P){const O=P[F];for(const U in O)h(O[U].object),delete O[U];delete P[F]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const F in P){const O=P[F];for(const U in O)h(O[U].object),delete O[U];delete P[F]}delete n[y.id]}function S(y){for(const P in n){const F=n[P];if(F[y.id]===void 0)continue;const O=F[y.id];for(const U in O)h(O[U].object),delete O[U];delete F[y.id]}}function E(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Wv(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];t.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function jv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Nn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const E=S===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ci&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Xn&&!E)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:A,maxSamples:M}}function Xv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new us,o=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const _=r?0:n,v=_*4;let b=m.clippingState||null;c.value=b,b=h(g,u,v,f);for(let A=0;A!==v;++A)b[A]=t[A];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){const x=d!==null?d.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,b=f;v!==x;++v,b+=4)a.copy(d[v]).applyMatrix4(_,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function qv(i){let e=new WeakMap;function t(a,o){return o===Cl?a.mapping=lr:o===Pl&&(a.mapping=hr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Cl||o===Pl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new s0(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class tc extends wp{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const er=4,Wu=[.125,.215,.35,.446,.526,.582],ps=20,Nc=new tc,ju=new xe;let Uc=null,Fc=0,Oc=0,kc=!1;const ds=(1+Math.sqrt(5))/2,Os=1/ds,Xu=[new I(-ds,Os,0),new I(ds,Os,0),new I(-Os,0,ds),new I(Os,0,ds),new I(0,ds,-Os),new I(0,ds,Os),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class rh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Uc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uc,Fc,Oc),this._renderer.xr.enabled=kc,e.scissorTest=!1,qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uc=this._renderer.getRenderTarget(),Fc=this._renderer.getActiveCubeFace(),Oc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:ei,format:Nn,colorSpace:un,depthBuffer:!1},s=qu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yv(r)),this._blurMaterial=Kv(r,e,t)}return s}_compileMaterial(e){const t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,Nc)}_sceneToCubeUV(e,t,n,s){const o=new sn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(ju),h.toneMapping=Ki,h.autoClear=!1;const f=new Sn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new Ye(new An,f);let x=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(ju),x=!0);for(let m=0;m<6;m++){const _=m%3;_===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):_===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));const v=this._cubeSize;qa(s,_*v,m>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===lr||e.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ye(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;qa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Nc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Xu[(s-r-1)%Xu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ye(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ps-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):ps;p>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ps}`);const m=[];let _=0;for(let S=0;S<ps;++S){const E=S/x,w=Math.exp(-E*E/2);m.push(w),S===0?_+=w:S<p&&(_+=2*w)}for(let S=0;S<m.length;S++)m[S]=m[S]/_;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;const b=this._sizeLods[s],A=3*b*(s>v-er?s-v+er:0),M=4*(this._cubeSize-b);qa(t,A,M,3*b,2*b),c.setRenderTarget(t),c.render(d,Nc)}}function Yv(i){const e=[],t=[],n=[];let s=i;const r=i-er+1+Wu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-er?c=Wu[a-i+er-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,p=2,m=1,_=new Float32Array(x*g*f),v=new Float32Array(p*g*f),b=new Float32Array(m*g*f);for(let M=0;M<f;M++){const S=M%3*2/3-1,E=M>2?0:-1,w=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];_.set(w,x*g*M),v.set(u,p*g*M);const y=[M,M,M,M,M,M];b.set(y,m*g*M)}const A=new Ze;A.setAttribute("position",new rt(_,x)),A.setAttribute("uv",new rt(v,p)),A.setAttribute("faceIndex",new rt(b,m)),e.push(A),s>er&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qu(i,e,t){const n=new Tn(i,e,t);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Kv(i,e,t){const n=new Float32Array(ps),s=new I(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Yu(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Ku(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function $v(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Cl||c===Pl,h=c===lr||c===hr;if(l||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new rh(i)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new rh(i)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Jv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zv(i,e,t,n){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const x=u.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const g in u)e.update(u[g],i.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const x=f[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function l(d){const u=[],f=d.index,g=d.attributes.position;let x=0;if(f!==null){const _=f.array;x=f.version;for(let v=0,b=_.length;v<b;v+=3){const A=_[v+0],M=_[v+1],S=_[v+2];u.push(A,M,M,S,S,A)}}else if(g!==void 0){const _=g.array;x=g.version;for(let v=0,b=_.length/3-1;v<b;v+=3){const A=v+0,M=v+1,S=v+2;u.push(A,M,M,S,S,A)}}else return;const p=new(gp(u)?yp:_p)(u,1);p.version=x;const m=r.get(d);m&&e.remove(m),r.set(d,p)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Qv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*a,g),t.update(f,n,g))}function h(u,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function d(u,f,g,x){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/a,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,g);let m=0;for(let _=0;_<g;_++)m+=f[_]*x[_];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ex(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function tx(i,e,t){const n=new WeakMap,s=new vt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let w=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let b=o.attributes.position.count*v,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const M=new Float32Array(b*A*4*d),S=new vp(M,b,A,d);S.type=Xn,S.needsUpdate=!0;const E=v*4;for(let y=0;y<d;y++){const P=p[y],F=m[y],O=_[y],U=b*A*4*y;for(let G=0;G<P.count;G++){const k=G*E;f===!0&&(s.fromBufferAttribute(P,G),M[U+k+0]=s.x,M[U+k+1]=s.y,M[U+k+2]=s.z,M[U+k+3]=0),g===!0&&(s.fromBufferAttribute(F,G),M[U+k+4]=s.x,M[U+k+5]=s.y,M[U+k+6]=s.z,M[U+k+7]=0),x===!0&&(s.fromBufferAttribute(O,G),M[U+k+8]=s.x,M[U+k+9]=s.y,M[U+k+10]=s.z,M[U+k+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new ie(b,A)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function nx(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}class Ep extends Yt{constructor(e,t,n,s,r,a,o,c,l,h=ir){if(h!==ir&&h!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ir&&(n=vs),n===void 0&&h===dr&&(n=ur),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:hn,this.minFilter=c!==void 0?c:hn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Tp=new Yt,$u=new Ep(1,1),Rp=new vp,Cp=new Vg,Pp=new Sp,Ju=[],Zu=[],Qu=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function Sr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ju[s];if(r===void 0&&(r=new Float32Array(s),Ju[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nc(i,e){let t=Zu[e];t===void 0&&(t=new Int32Array(e),Zu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ix(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function ox(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,n))return;td.set(n),i.uniformMatrix2fv(this.addr,!1,td),$t(t,n)}}function cx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),$t(t,n)}}function lx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Kt(t,n))return;Qu.set(n),i.uniformMatrix4fv(this.addr,!1,Qu),$t(t,n)}}function hx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ux(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function px(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function gx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function bx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function vx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($u.compareFunction=mp,r=$u):r=Tp,t.setTexture2D(e||r,s)}function xx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cp,s)}function _x(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Pp,s)}function yx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rp,s)}function Mx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return cx;case 35676:return lx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return yx}}function wx(i,e){i.uniform1fv(this.addr,e)}function Sx(i,e){const t=Sr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ax(i,e){const t=Sr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ex(i,e){const t=Sr(e,this.size,4);i.uniform4fv(this.addr,t)}function Tx(i,e){const t=Sr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Rx(i,e){const t=Sr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cx(i,e){const t=Sr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Px(i,e){i.uniform1iv(this.addr,e)}function Lx(i,e){i.uniform2iv(this.addr,e)}function Ix(i,e){i.uniform3iv(this.addr,e)}function Dx(i,e){i.uniform4iv(this.addr,e)}function Nx(i,e){i.uniform1uiv(this.addr,e)}function Ux(i,e){i.uniform2uiv(this.addr,e)}function Fx(i,e){i.uniform3uiv(this.addr,e)}function Ox(i,e){i.uniform4uiv(this.addr,e)}function kx(i,e,t){const n=this.cache,s=e.length,r=nc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Tp,r[a])}function Bx(i,e,t){const n=this.cache,s=e.length,r=nc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cp,r[a])}function zx(i,e,t){const n=this.cache,s=e.length,r=nc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Pp,r[a])}function Gx(i,e,t){const n=this.cache,s=e.length,r=nc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rp,r[a])}function Hx(i){switch(i){case 5126:return wx;case 35664:return Sx;case 35665:return Ax;case 35666:return Ex;case 35674:return Tx;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Ix;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Gx}}class Vx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}}class Wx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hx(t.type)}}class jx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Bc=/(\w+)(\])?(\[|\.)?/g;function nd(i,e){i.seq.push(e),i.map[e.id]=e}function Xx(i,e,t){const n=i.name,s=n.length;for(Bc.lastIndex=0;;){const r=Bc.exec(n),a=Bc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){nd(t,l===void 0?new Vx(o,i,e):new Wx(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new jx(o),nd(t,d)),t=d}}}class Ao{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Xx(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function id(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const qx=37297;let Yx=0;function Kx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const sd=new it;function $x(i){ct._getMatrix(sd,ct.workingColorSpace,i);const e=`mat3( ${sd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case ec:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Kx(i.getShaderSource(e),a)}else return s}function Jx(i,e){const t=$x(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zx(i,e){let t;switch(e){case Jf:t="Linear";break;case Zf:t="Reinhard";break;case Qf:t="Cineon";break;case ep:t="ACESFilmic";break;case tp:t="AgX";break;case Dh:t="Neutral";break;case rg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ya=new I;function Qx(){ct.getLuminanceCoefficients(Ya);const i=Ya.x.toFixed(4),e=Ya.y.toFixed(4),t=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function t_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function n_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zr(i){return i!==""}function ad(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(i_,r_)}const s_=new Map;function r_(i,e){let t=st[e];if(t===void 0){const n=s_.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ah(t)}const a_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(i){return i.replace(a_,o_)}function o_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function c_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function l_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case lr:case hr:e="ENVMAP_TYPE_CUBE";break;case Qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function h_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case hr:e="ENVMAP_MODE_REFRACTION";break}return e}function u_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $f:e="ENVMAP_BLENDING_MULTIPLY";break;case ig:e="ENVMAP_BLENDING_MIX";break;case sg:e="ENVMAP_BLENDING_ADD";break}return e}function d_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function f_(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=c_(t),l=l_(t),h=h_(t),d=u_(t),u=d_(t),f=e_(t),g=t_(r),x=s.createProgram();let p,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),m.length>0&&(m+=`
`)):(p=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),m=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?st.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Jx("linearToOutputTexel",t.outputColorSpace),Qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),a=ah(a),a=ad(a,t),a=od(a,t),o=ah(o),o=ad(o,t),o=od(o,t),a=cd(a),o=cd(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=_+p+a,b=_+m+o,A=id(s,s.VERTEX_SHADER,v),M=id(s,s.FRAGMENT_SHADER,b);s.attachShader(x,A),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(P){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(x).trim(),O=s.getShaderInfoLog(A).trim(),U=s.getShaderInfoLog(M).trim();let G=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,M);else{const C=rd(s,A,"vertex"),D=rd(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+C+`
`+D)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||U==="")&&(k=!1);k&&(P.diagnostics={runnable:G,programLog:F,vertexShader:{log:O,prefix:p},fragmentShader:{log:U,prefix:m}})}s.deleteShader(A),s.deleteShader(M),E=new Ao(s,x),w=n_(s,x)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,qx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=M,this}let p_=0;class m_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new g_(e),t.set(e,n)),n}}class g_{constructor(e){this.id=p_++,this.code=e,this.usedTimes=0}}function b_(i,e,t,n,s,r,a){const o=new Hh,c=new m_,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,y,P,F,O){const U=F.fog,G=O.geometry,k=w.isMeshStandardMaterial?F.environment:null,C=(w.isMeshStandardMaterial?t:e).get(w.envMap||k),D=C&&C.mapping===Qo?C.image.height:null,W=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,K=Q!==void 0?Q.length:0;let ge=0;G.morphAttributes.position!==void 0&&(ge=1),G.morphAttributes.normal!==void 0&&(ge=2),G.morphAttributes.color!==void 0&&(ge=3);let le,j,se,Y;if(W){const mt=Qn[W];le=mt.vertexShader,j=mt.fragmentShader}else le=w.vertexShader,j=w.fragmentShader,c.update(w),se=c.getVertexShaderID(w),Y=c.getFragmentShaderID(w);const J=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),me=O.isInstancedMesh===!0,ve=O.isBatchedMesh===!0,De=!!w.map,q=!!w.matcap,ae=!!C,N=!!w.aoMap,Ce=!!w.lightMap,he=!!w.bumpMap,ye=!!w.normalMap,pe=!!w.displacementMap,Le=!!w.emissiveMap,Ee=!!w.metalnessMap,L=!!w.roughnessMap,T=w.anisotropy>0,X=w.clearcoat>0,re=w.dispersion>0,fe=w.iridescence>0,oe=w.sheen>0,Fe=w.transmission>0,we=T&&!!w.anisotropyMap,ee=X&&!!w.clearcoatMap,Ne=X&&!!w.clearcoatNormalMap,te=X&&!!w.clearcoatRoughnessMap,_e=fe&&!!w.iridescenceMap,Ue=fe&&!!w.iridescenceThicknessMap,ze=oe&&!!w.sheenColorMap,Te=oe&&!!w.sheenRoughnessMap,at=!!w.specularMap,$e=!!w.specularColorMap,ut=!!w.specularIntensityMap,z=Fe&&!!w.transmissionMap,Se=Fe&&!!w.thicknessMap,ne=!!w.gradientMap,ce=!!w.alphaMap,Ae=w.alphaTest>0,Re=!!w.alphaHash,Je=!!w.extensions;let Dt=Ki;w.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Dt=i.toneMapping);const Xt={shaderID:W,shaderType:w.type,shaderName:w.name,vertexShader:le,fragmentShader:j,defines:w.defines,customVertexShaderID:se,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:ve,batchingColor:ve&&O._colorsTexture!==null,instancing:me,instancingColor:me&&O.instanceColor!==null,instancingMorph:me&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:un,alphaToCoverage:!!w.alphaToCoverage,map:De,matcap:q,envMap:ae,envMapMode:ae&&C.mapping,envMapCubeUVHeight:D,aoMap:N,lightMap:Ce,bumpMap:he,normalMap:ye,displacementMap:u&&pe,emissiveMap:Le,normalMapObjectSpace:ye&&w.normalMapType===ug,normalMapTangentSpace:ye&&w.normalMapType===pp,metalnessMap:Ee,roughnessMap:L,anisotropy:T,anisotropyMap:we,clearcoat:X,clearcoatMap:ee,clearcoatNormalMap:Ne,clearcoatRoughnessMap:te,dispersion:re,iridescence:fe,iridescenceMap:_e,iridescenceThicknessMap:Ue,sheen:oe,sheenColorMap:ze,sheenRoughnessMap:Te,specularMap:at,specularColorMap:$e,specularIntensityMap:ut,transmission:Fe,transmissionMap:z,thicknessMap:Se,gradientMap:ne,opaque:w.transparent===!1&&w.blending===nr&&w.alphaToCoverage===!1,alphaMap:ce,alphaTest:Ae,alphaHash:Re,combine:w.combine,mapUv:De&&x(w.map.channel),aoMapUv:N&&x(w.aoMap.channel),lightMapUv:Ce&&x(w.lightMap.channel),bumpMapUv:he&&x(w.bumpMap.channel),normalMapUv:ye&&x(w.normalMap.channel),displacementMapUv:pe&&x(w.displacementMap.channel),emissiveMapUv:Le&&x(w.emissiveMap.channel),metalnessMapUv:Ee&&x(w.metalnessMap.channel),roughnessMapUv:L&&x(w.roughnessMap.channel),anisotropyMapUv:we&&x(w.anisotropyMap.channel),clearcoatMapUv:ee&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(w.sheenRoughnessMap.channel),specularMapUv:at&&x(w.specularMap.channel),specularColorMapUv:$e&&x(w.specularColorMap.channel),specularIntensityMapUv:ut&&x(w.specularIntensityMap.channel),transmissionMapUv:z&&x(w.transmissionMap.channel),thicknessMapUv:Se&&x(w.thicknessMap.channel),alphaMapUv:ce&&x(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ye||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(De||ce),fog:!!U,useFog:w.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:de,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ge,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:De&&w.map.isVideoTexture===!0&&ct.getTransfer(w.map.colorSpace)===At,decodeVideoTextureEmissive:Le&&w.emissiveMap.isVideoTexture===!0&&ct.getTransfer(w.emissiveMap.colorSpace)===At,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===gn,flipSided:w.side===cn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Je&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&w.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt}function m(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(_(y,w),v(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function _(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function v(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function b(w){const y=g[w.type];let P;if(y){const F=Qn[y];P=pa.clone(F.uniforms)}else P=w.uniforms;return P}function A(w,y){let P;for(let F=0,O=h.length;F<O;F++){const U=h[F];if(U.cacheKey===y){P=U,++P.usedTimes;break}}return P===void 0&&(P=new f_(i,y,w,r),h.push(P)),P}function M(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function S(w){c.remove(w)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:b,acquireProgram:A,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:E}}function v_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function x_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function hd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ud(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,u,f,g,x,p){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:p},i[e]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=x,m.group=p),e++,m}function o(d,u,f,g,x,p){const m=a(d,u,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(d,u,f,g,x,p){const m=a(d,u,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(d,u){t.length>1&&t.sort(d||x_),n.length>1&&n.sort(u||hd),s.length>1&&s.sort(u||hd)}function h(){for(let d=e,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function __(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new ud,i.set(n,[a])):s>=r.length?(a=new ud,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function y_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new xe};break;case"SpotLight":t={position:new I,direction:new I,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function M_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let w_=0;function S_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A_(i){const e=new y_,t=M_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new Xe,a=new Xe;function o(l){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,_=0,v=0,b=0,A=0,M=0,S=0;l.sort(S_);for(let w=0,y=l.length;w<y;w++){const P=l[w],F=P.color,O=P.intensity,U=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*O,d+=F.g*O,u+=F.b*O;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],O);S++}else if(P.isDirectionalLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const C=P.shadow,D=t.get(P);D.shadowIntensity=C.intensity,D.shadowBias=C.bias,D.shadowNormalBias=C.normalBias,D.shadowRadius=C.radius,D.shadowMapSize=C.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=P.shadow.matrix,_++}n.directional[f]=k,f++}else if(P.isSpotLight){const k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(F).multiplyScalar(O),k.distance=U,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[x]=k;const C=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,C.updateMatrices(P),P.castShadow&&M++),n.spotLightMatrix[x]=C.matrix,P.castShadow){const D=t.get(P);D.shadowIntensity=C.intensity,D.shadowBias=C.bias,D.shadowNormalBias=C.normalBias,D.shadowRadius=C.radius,D.shadowMapSize=C.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=G,b++}x++}else if(P.isRectAreaLight){const k=e.get(P);k.color.copy(F).multiplyScalar(O),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=k,p++}else if(P.isPointLight){const k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const C=P.shadow,D=t.get(P);D.shadowIntensity=C.intensity,D.shadowBias=C.bias,D.shadowNormalBias=C.normalBias,D.shadowRadius=C.radius,D.shadowMapSize=C.mapSize,D.shadowCameraNear=C.camera.near,D.shadowCameraFar=C.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=k,g++}else if(P.isHemisphereLight){const k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(O),k.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[m]=k,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const E=n.hash;(E.directionalLength!==f||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==p||E.hemiLength!==m||E.numDirectionalShadows!==_||E.numPointShadows!==v||E.numSpotShadows!==b||E.numSpotMaps!==A||E.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=S,E.directionalLength=f,E.pointLength=g,E.spotLength=x,E.rectAreaLength=p,E.hemiLength=m,E.numDirectionalShadows=_,E.numPointShadows=v,E.numSpotShadows=b,E.numSpotMaps=A,E.numLightProbes=S,n.version=w_++)}function c(l,h){let d=0,u=0,f=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const v=l[m];if(v.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(v.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(v.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),u++}else if(v.isHemisphereLight){const b=n.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:n}}function dd(i){const e=new A_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function E_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new dd(i),e.set(s,[o])):r>=a.length?(o=new dd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class T_ extends Yn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class R_ extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const C_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`;function L_(i,e,t){let n=new Vh;const s=new ie,r=new ie,a=new vt,o=new T_({depthPacking:hg}),c=new R_,l={},h=t.maxTextureSize,d={[Ri]:cn,[cn]:Ri,[gn]:gn},u=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:C_,fragmentShader:P_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ze;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ye(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yf;let m=this.type;this.render=function(M,S,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Si),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=m!==mi&&this.type===mi,U=m===mi&&this.type!==mi;for(let G=0,k=M.length;G<k;G++){const C=M[G],D=C.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const W=D.getFrameExtents();if(s.multiply(W),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,D.mapSize.y=r.y)),D.map===null||O===!0||U===!0){const K=this.type!==mi?{minFilter:hn,magFilter:hn}:{};D.map!==null&&D.map.dispose(),D.map=new Tn(s.x,s.y,K),D.map.texture.name=C.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const Q=D.getViewportCount();for(let K=0;K<Q;K++){const ge=D.getViewport(K);a.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),F.viewport(a),D.updateMatrices(C,K),n=D.getFrustum(),b(S,E,D.camera,C,this.type)}D.isPointLightShadow!==!0&&this.type===mi&&_(D,E),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,y,P)};function _(M,S){const E=e.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Tn(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,E,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,E,f,x,null)}function v(M,S,E,w){let y=null;const P=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)y=P;else if(y=E.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const F=y.uuid,O=S.uuid;let U=l[F];U===void 0&&(U={},l[F]=U);let G=U[O];G===void 0&&(G=y.clone(),U[O]=G,S.addEventListener("dispose",A)),y=G}if(y.visible=S.visible,y.wireframe=S.wireframe,w===mi?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:d[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const F=i.properties.get(y);F.light=E}return y}function b(M,S,E,w,y){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===mi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);const O=e.update(M),U=M.material;if(Array.isArray(U)){const G=O.groups;for(let k=0,C=G.length;k<C;k++){const D=G[k],W=U[D.materialIndex];if(W&&W.visible){const Q=v(M,W,w,y);M.onBeforeShadow(i,M,S,E,O,Q,D),i.renderBufferDirect(E,null,O,Q,M,D),M.onAfterShadow(i,M,S,E,O,Q,D)}}}else if(U.visible){const G=v(M,U,w,y);M.onBeforeShadow(i,M,S,E,O,G,null),i.renderBufferDirect(E,null,O,G,M,null),M.onAfterShadow(i,M,S,E,O,G,null)}}const F=M.children;for(let O=0,U=F.length;O<U;O++)b(F[O],S,E,w,y)}function A(M){M.target.removeEventListener("dispose",A);for(const E in l){const w=l[E],y=M.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const I_={[Ml]:wl,[Sl]:Tl,[Al]:Rl,[cr]:El,[wl]:Ml,[Tl]:Sl,[Rl]:Al,[El]:cr};function D_(i,e){function t(){let z=!1;const Se=new vt;let ne=null;const ce=new vt(0,0,0,0);return{setMask:function(Ae){ne!==Ae&&!z&&(i.colorMask(Ae,Ae,Ae,Ae),ne=Ae)},setLocked:function(Ae){z=Ae},setClear:function(Ae,Re,Je,Dt,Xt){Xt===!0&&(Ae*=Dt,Re*=Dt,Je*=Dt),Se.set(Ae,Re,Je,Dt),ce.equals(Se)===!1&&(i.clearColor(Ae,Re,Je,Dt),ce.copy(Se))},reset:function(){z=!1,ne=null,ce.set(-1,0,0,0)}}}function n(){let z=!1,Se=!1,ne=null,ce=null,Ae=null;return{setReversed:function(Re){if(Se!==Re){const Je=e.get("EXT_clip_control");Se?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);const Dt=Ae;Ae=null,this.setClear(Dt)}Se=Re},getReversed:function(){return Se},setTest:function(Re){Re?J(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Re){ne!==Re&&!z&&(i.depthMask(Re),ne=Re)},setFunc:function(Re){if(Se&&(Re=I_[Re]),ce!==Re){switch(Re){case Ml:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Re}},setLocked:function(Re){z=Re},setClear:function(Re){Ae!==Re&&(Se&&(Re=1-Re),i.clearDepth(Re),Ae=Re)},reset:function(){z=!1,ne=null,ce=null,Ae=null,Se=!1}}}function s(){let z=!1,Se=null,ne=null,ce=null,Ae=null,Re=null,Je=null,Dt=null,Xt=null;return{setTest:function(mt){z||(mt?J(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(mt){Se!==mt&&!z&&(i.stencilMask(mt),Se=mt)},setFunc:function(mt,H,ue){(ne!==mt||ce!==H||Ae!==ue)&&(i.stencilFunc(mt,H,ue),ne=mt,ce=H,Ae=ue)},setOp:function(mt,H,ue){(Re!==mt||Je!==H||Dt!==ue)&&(i.stencilOp(mt,H,ue),Re=mt,Je=H,Dt=ue)},setLocked:function(mt){z=mt},setClear:function(mt){Xt!==mt&&(i.clearStencil(mt),Xt=mt)},reset:function(){z=!1,Se=null,ne=null,ce=null,Ae=null,Re=null,Je=null,Dt=null,Xt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,x=!1,p=null,m=null,_=null,v=null,b=null,A=null,M=null,S=new xe(0,0,0),E=0,w=!1,y=null,P=null,F=null,O=null,U=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,C=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(D)[1]),k=C>=1):D.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),k=C>=2);let W=null,Q={};const K=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),le=new vt().fromArray(K),j=new vt().fromArray(ge);function se(z,Se,ne,ce){const Ae=new Uint8Array(4),Re=i.createTexture();i.bindTexture(z,Re),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<ne;Je++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(Se+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Re}const Y={};Y[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(cr),he(!1),ye(pu),J(i.CULL_FACE),N(Si);function J(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function de(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function me(z,Se){return d[z]!==Se?(i.bindFramebuffer(z,Se),d[z]=Se,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Se),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function ve(z,Se){let ne=f,ce=!1;if(z){ne=u.get(Se),ne===void 0&&(ne=[],u.set(Se,ne));const Ae=z.textures;if(ne.length!==Ae.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Je=Ae.length;Re<Je;Re++)ne[Re]=i.COLOR_ATTACHMENT0+Re;ne.length=Ae.length,ce=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ne)}function De(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const q={[fs]:i.FUNC_ADD,[zm]:i.FUNC_SUBTRACT,[Gm]:i.FUNC_REVERSE_SUBTRACT};q[Hm]=i.MIN,q[Vm]=i.MAX;const ae={[Wm]:i.ZERO,[jm]:i.ONE,[Xm]:i.SRC_COLOR,[_l]:i.SRC_ALPHA,[Zm]:i.SRC_ALPHA_SATURATE,[$m]:i.DST_COLOR,[Ym]:i.DST_ALPHA,[qm]:i.ONE_MINUS_SRC_COLOR,[yl]:i.ONE_MINUS_SRC_ALPHA,[Jm]:i.ONE_MINUS_DST_COLOR,[Km]:i.ONE_MINUS_DST_ALPHA,[Qm]:i.CONSTANT_COLOR,[eg]:i.ONE_MINUS_CONSTANT_COLOR,[tg]:i.CONSTANT_ALPHA,[ng]:i.ONE_MINUS_CONSTANT_ALPHA};function N(z,Se,ne,ce,Ae,Re,Je,Dt,Xt,mt){if(z===Si){x===!0&&(de(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),z!==Bm){if(z!==p||mt!==w){if((m!==fs||b!==fs)&&(i.blendEquation(i.FUNC_ADD),m=fs,b=fs),mt)switch(z){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ln:i.blendFunc(i.ONE,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ln:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,v=null,A=null,M=null,S.set(0,0,0),E=0,p=z,w=mt}return}Ae=Ae||Se,Re=Re||ne,Je=Je||ce,(Se!==m||Ae!==b)&&(i.blendEquationSeparate(q[Se],q[Ae]),m=Se,b=Ae),(ne!==_||ce!==v||Re!==A||Je!==M)&&(i.blendFuncSeparate(ae[ne],ae[ce],ae[Re],ae[Je]),_=ne,v=ce,A=Re,M=Je),(Dt.equals(S)===!1||Xt!==E)&&(i.blendColor(Dt.r,Dt.g,Dt.b,Xt),S.copy(Dt),E=Xt),p=z,w=!1}function Ce(z,Se){z.side===gn?de(i.CULL_FACE):J(i.CULL_FACE);let ne=z.side===cn;Se&&(ne=!ne),he(ne),z.blending===nr&&z.transparent===!1?N(Si):N(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);const ce=z.stencilWrite;o.setTest(ce),ce&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Le(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function ye(z){z!==Om?(J(i.CULL_FACE),z!==P&&(z===pu?i.cullFace(i.BACK):z===km?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),P=z}function pe(z){z!==F&&(k&&i.lineWidth(z),F=z)}function Le(z,Se,ne){z?(J(i.POLYGON_OFFSET_FILL),(O!==Se||U!==ne)&&(i.polygonOffset(Se,ne),O=Se,U=ne)):de(i.POLYGON_OFFSET_FILL)}function Ee(z){z?J(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function L(z){z===void 0&&(z=i.TEXTURE0+G-1),W!==z&&(i.activeTexture(z),W=z)}function T(z,Se,ne){ne===void 0&&(W===null?ne=i.TEXTURE0+G-1:ne=W);let ce=Q[ne];ce===void 0&&(ce={type:void 0,texture:void 0},Q[ne]=ce),(ce.type!==z||ce.texture!==Se)&&(W!==ne&&(i.activeTexture(ne),W=ne),i.bindTexture(z,Se||Y[z]),ce.type=z,ce.texture=Se)}function X(){const z=Q[W];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ne(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(z){le.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),le.copy(z))}function Te(z){j.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function at(z,Se){let ne=l.get(Se);ne===void 0&&(ne=new WeakMap,l.set(Se,ne));let ce=ne.get(z);ce===void 0&&(ce=i.getUniformBlockIndex(Se,z.name),ne.set(z,ce))}function $e(z,Se){const ce=l.get(Se).get(z);c.get(Se)!==ce&&(i.uniformBlockBinding(Se,ce,z.__bindingPointIndex),c.set(Se,ce))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},W=null,Q={},d={},u=new WeakMap,f=[],g=null,x=!1,p=null,m=null,_=null,v=null,b=null,A=null,M=null,S=new xe(0,0,0),E=0,w=!1,y=null,P=null,F=null,O=null,U=null,le.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:de,bindFramebuffer:me,drawBuffers:ve,useProgram:De,setBlending:N,setMaterial:Ce,setFlipSided:he,setCullFace:ye,setLineWidth:pe,setPolygonOffset:Le,setScissorTest:Ee,activeTexture:L,bindTexture:T,unbindTexture:X,compressedTexImage2D:re,compressedTexImage3D:fe,texImage2D:_e,texImage3D:Ue,updateUBOMapping:at,uniformBlockBinding:$e,texStorage2D:Ne,texStorage3D:te,texSubImage2D:oe,texSubImage3D:Fe,compressedTexSubImage2D:we,compressedTexSubImage3D:ee,scissor:ze,viewport:Te,reset:ut}}function fd(i,e,t,n){const s=N_(n);switch(t){case op:return i*e;case lp:return i*e;case hp:return i*e*2;case Oh:return i*e/s.components*s.byteLength;case kh:return i*e/s.components*s.byteLength;case up:return i*e*2/s.components*s.byteLength;case Bh:return i*e*2/s.components*s.byteLength;case cp:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case zh:return i*e*4/s.components*s.byteLength;case _o:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:case Nl:return Math.max(i,16)*Math.max(e,8)/4;case Ll:case Dl:return Math.max(i,8)*Math.max(e,8)/2;case Ul:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case So:case Zl:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dp:case eh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case th:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N_(i){switch(i){case Ci:case sp:return{byteLength:1,components:1};case ha:case rp:case ei:return{byteLength:2,components:1};case Uh:case Fh:return{byteLength:2,components:4};case vs:case Nh:case Xn:return{byteLength:4,components:1};case ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function U_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return f?new OffscreenCanvas(L,T):fa("canvas")}function x(L,T,X){let re=1;const fe=Ee(L);if((fe.width>X||fe.height>X)&&(re=X/Math.max(fe.width,fe.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const oe=Math.floor(re*fe.width),Fe=Math.floor(re*fe.height);d===void 0&&(d=g(oe,Fe));const we=T?g(oe,Fe):d;return we.width=oe,we.height=Fe,we.getContext("2d").drawImage(L,0,0,oe,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+oe+"x"+Fe+")."),we}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){i.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,T,X,re,fe=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let oe=T;if(T===i.RED&&(X===i.FLOAT&&(oe=i.R32F),X===i.HALF_FLOAT&&(oe=i.R16F),X===i.UNSIGNED_BYTE&&(oe=i.R8)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.R8UI),X===i.UNSIGNED_SHORT&&(oe=i.R16UI),X===i.UNSIGNED_INT&&(oe=i.R32UI),X===i.BYTE&&(oe=i.R8I),X===i.SHORT&&(oe=i.R16I),X===i.INT&&(oe=i.R32I)),T===i.RG&&(X===i.FLOAT&&(oe=i.RG32F),X===i.HALF_FLOAT&&(oe=i.RG16F),X===i.UNSIGNED_BYTE&&(oe=i.RG8)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.RG8UI),X===i.UNSIGNED_SHORT&&(oe=i.RG16UI),X===i.UNSIGNED_INT&&(oe=i.RG32UI),X===i.BYTE&&(oe=i.RG8I),X===i.SHORT&&(oe=i.RG16I),X===i.INT&&(oe=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),X===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),X===i.UNSIGNED_INT&&(oe=i.RGB32UI),X===i.BYTE&&(oe=i.RGB8I),X===i.SHORT&&(oe=i.RGB16I),X===i.INT&&(oe=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),X===i.UNSIGNED_INT&&(oe=i.RGBA32UI),X===i.BYTE&&(oe=i.RGBA8I),X===i.SHORT&&(oe=i.RGBA16I),X===i.INT&&(oe=i.RGBA32I)),T===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),T===i.RGBA){const Fe=fe?ec:ct.getTransfer(re);X===i.FLOAT&&(oe=i.RGBA32F),X===i.HALF_FLOAT&&(oe=i.RGBA16F),X===i.UNSIGNED_BYTE&&(oe=Fe===At?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function b(L,T){let X;return L?T===null||T===vs||T===ur?X=i.DEPTH24_STENCIL8:T===Xn?X=i.DEPTH32F_STENCIL8:T===ha&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vs||T===ur?X=i.DEPTH_COMPONENT24:T===Xn?X=i.DEPTH_COMPONENT32F:T===ha&&(X=i.DEPTH_COMPONENT16),X}function A(L,T){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==hn&&L.minFilter!==wn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function M(L){const T=L.target;T.removeEventListener("dispose",M),E(T),T.isVideoTexture&&h.delete(T)}function S(L){const T=L.target;T.removeEventListener("dispose",S),y(T)}function E(L){const T=n.get(L);if(T.__webglInit===void 0)return;const X=L.source,re=u.get(X);if(re){const fe=re[T.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&w(L),Object.keys(re).length===0&&u.delete(X)}n.remove(L)}function w(L){const T=n.get(L);i.deleteTexture(T.__webglTexture);const X=L.source,re=u.get(X);delete re[T.__cacheKey],a.memory.textures--}function y(L){const T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let fe=0;fe<T.__webglFramebuffer[re].length;fe++)i.deleteFramebuffer(T.__webglFramebuffer[re][fe]);else i.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)i.deleteFramebuffer(T.__webglFramebuffer[re]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const X=L.textures;for(let re=0,fe=X.length;re<fe;re++){const oe=n.get(X[re]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(X[re])}n.remove(L)}let P=0;function F(){P=0}function O(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function U(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function G(L,T){const X=n.get(L);if(L.isVideoTexture&&pe(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const re=L.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(X,L,T);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function k(L,T){const X=n.get(L);if(L.version>0&&X.__version!==L.version){j(X,L,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function C(L,T){const X=n.get(L);if(L.version>0&&X.__version!==L.version){j(X,L,T);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function D(L,T){const X=n.get(L);if(L.version>0&&X.__version!==L.version){se(X,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}const W={[bs]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},Q={[hn]:i.NEAREST,[ip]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},K={[dg]:i.NEVER,[vg]:i.ALWAYS,[fg]:i.LESS,[mp]:i.LEQUAL,[pg]:i.EQUAL,[bg]:i.GEQUAL,[mg]:i.GREATER,[gg]:i.NOTEQUAL};function ge(L,T){if(T.type===Xn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===wn||T.magFilter===xo||T.magFilter===$r||T.magFilter===yi||T.minFilter===wn||T.minFilter===xo||T.minFilter===$r||T.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,W[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,W[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,W[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Q[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Q[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==$r&&T.minFilter!==yi||T.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function le(L,T){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",M));const re=T.source;let fe=u.get(re);fe===void 0&&(fe={},u.set(re,fe));const oe=U(T);if(oe!==L.__cacheKey){fe[oe]===void 0&&(fe[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),fe[oe].usedTimes++;const Fe=fe[L.__cacheKey];Fe!==void 0&&(fe[L.__cacheKey].usedTimes--,Fe.usedTimes===0&&w(T)),L.__cacheKey=oe,L.__webglTexture=fe[oe].texture}return X}function j(L,T,X){let re=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=i.TEXTURE_3D);const fe=le(L,T),oe=T.source;t.bindTexture(re,L.__webglTexture,i.TEXTURE0+X);const Fe=n.get(oe);if(oe.version!==Fe.__version||fe===!0){t.activeTexture(i.TEXTURE0+X);const we=ct.getPrimaries(ct.workingColorSpace),ee=T.colorSpace===Vi?null:ct.getPrimaries(T.colorSpace),Ne=T.colorSpace===Vi||we===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let te=x(T.image,!1,s.maxTextureSize);te=Le(T,te);const _e=r.convert(T.format,T.colorSpace),Ue=r.convert(T.type);let ze=v(T.internalFormat,_e,Ue,T.colorSpace,T.isVideoTexture);ge(re,T);let Te;const at=T.mipmaps,$e=T.isVideoTexture!==!0,ut=Fe.__version===void 0||fe===!0,z=oe.dataReady,Se=A(T,te);if(T.isDepthTexture)ze=b(T.format===dr,T.type),ut&&($e?t.texStorage2D(i.TEXTURE_2D,1,ze,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ze,te.width,te.height,0,_e,Ue,null));else if(T.isDataTexture)if(at.length>0){$e&&ut&&t.texStorage2D(i.TEXTURE_2D,Se,ze,at[0].width,at[0].height);for(let ne=0,ce=at.length;ne<ce;ne++)Te=at[ne],$e?z&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Te.width,Te.height,_e,Ue,Te.data):t.texImage2D(i.TEXTURE_2D,ne,ze,Te.width,Te.height,0,_e,Ue,Te.data);T.generateMipmaps=!1}else $e?(ut&&t.texStorage2D(i.TEXTURE_2D,Se,ze,te.width,te.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,_e,Ue,te.data)):t.texImage2D(i.TEXTURE_2D,0,ze,te.width,te.height,0,_e,Ue,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$e&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ze,at[0].width,at[0].height,te.depth);for(let ne=0,ce=at.length;ne<ce;ne++)if(Te=at[ne],T.format!==Nn)if(_e!==null)if($e){if(z)if(T.layerUpdates.size>0){const Ae=fd(Te.width,Te.height,T.format,T.type);for(const Re of T.layerUpdates){const Je=Te.data.subarray(Re*Ae/Te.data.BYTES_PER_ELEMENT,(Re+1)*Ae/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Re,Te.width,Te.height,1,_e,Je)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Te.width,Te.height,te.depth,_e,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,ze,Te.width,Te.height,te.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Te.width,Te.height,te.depth,_e,Ue,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,ze,Te.width,Te.height,te.depth,0,_e,Ue,Te.data)}else{$e&&ut&&t.texStorage2D(i.TEXTURE_2D,Se,ze,at[0].width,at[0].height);for(let ne=0,ce=at.length;ne<ce;ne++)Te=at[ne],T.format!==Nn?_e!==null?$e?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Te.width,Te.height,_e,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,ze,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?z&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Te.width,Te.height,_e,Ue,Te.data):t.texImage2D(i.TEXTURE_2D,ne,ze,Te.width,Te.height,0,_e,Ue,Te.data)}else if(T.isDataArrayTexture)if($e){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,ze,te.width,te.height,te.depth),z)if(T.layerUpdates.size>0){const ne=fd(te.width,te.height,T.format,T.type);for(const ce of T.layerUpdates){const Ae=te.data.subarray(ce*ne/te.data.BYTES_PER_ELEMENT,(ce+1)*ne/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,te.width,te.height,1,_e,Ue,Ae)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,_e,Ue,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,te.width,te.height,te.depth,0,_e,Ue,te.data);else if(T.isData3DTexture)$e?(ut&&t.texStorage3D(i.TEXTURE_3D,Se,ze,te.width,te.height,te.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,_e,Ue,te.data)):t.texImage3D(i.TEXTURE_3D,0,ze,te.width,te.height,te.depth,0,_e,Ue,te.data);else if(T.isFramebufferTexture){if(ut)if($e)t.texStorage2D(i.TEXTURE_2D,Se,ze,te.width,te.height);else{let ne=te.width,ce=te.height;for(let Ae=0;Ae<Se;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,ze,ne,ce,0,_e,Ue,null),ne>>=1,ce>>=1}}else if(at.length>0){if($e&&ut){const ne=Ee(at[0]);t.texStorage2D(i.TEXTURE_2D,Se,ze,ne.width,ne.height)}for(let ne=0,ce=at.length;ne<ce;ne++)Te=at[ne],$e?z&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,_e,Ue,Te):t.texImage2D(i.TEXTURE_2D,ne,ze,_e,Ue,Te);T.generateMipmaps=!1}else if($e){if(ut){const ne=Ee(te);t.texStorage2D(i.TEXTURE_2D,Se,ze,ne.width,ne.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ue,te)}else t.texImage2D(i.TEXTURE_2D,0,ze,_e,Ue,te);p(T)&&m(re),Fe.__version=oe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function se(L,T,X){if(T.image.length!==6)return;const re=le(L,T),fe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);const oe=n.get(fe);if(fe.version!==oe.__version||re===!0){t.activeTexture(i.TEXTURE0+X);const Fe=ct.getPrimaries(ct.workingColorSpace),we=T.colorSpace===Vi?null:ct.getPrimaries(T.colorSpace),ee=T.colorSpace===Vi||Fe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const Ne=T.isCompressedTexture||T.image[0].isCompressedTexture,te=T.image[0]&&T.image[0].isDataTexture,_e=[];for(let ce=0;ce<6;ce++)!Ne&&!te?_e[ce]=x(T.image[ce],!0,s.maxCubemapSize):_e[ce]=te?T.image[ce].image:T.image[ce],_e[ce]=Le(T,_e[ce]);const Ue=_e[0],ze=r.convert(T.format,T.colorSpace),Te=r.convert(T.type),at=v(T.internalFormat,ze,Te,T.colorSpace),$e=T.isVideoTexture!==!0,ut=oe.__version===void 0||re===!0,z=fe.dataReady;let Se=A(T,Ue);ge(i.TEXTURE_CUBE_MAP,T);let ne;if(Ne){$e&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,at,Ue.width,Ue.height);for(let ce=0;ce<6;ce++){ne=_e[ce].mipmaps;for(let Ae=0;Ae<ne.length;Ae++){const Re=ne[Ae];T.format!==Nn?ze!==null?$e?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,0,0,Re.width,Re.height,ze,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,at,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,0,0,Re.width,Re.height,ze,Te,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae,at,Re.width,Re.height,0,ze,Te,Re.data)}}}else{if(ne=T.mipmaps,$e&&ut){ne.length>0&&Se++;const ce=Ee(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,at,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(te){$e?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,_e[ce].width,_e[ce].height,ze,Te,_e[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,at,_e[ce].width,_e[ce].height,0,ze,Te,_e[ce].data);for(let Ae=0;Ae<ne.length;Ae++){const Je=ne[Ae].image[ce].image;$e?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,0,0,Je.width,Je.height,ze,Te,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,at,Je.width,Je.height,0,ze,Te,Je.data)}}else{$e?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,ze,Te,_e[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,at,ze,Te,_e[ce]);for(let Ae=0;Ae<ne.length;Ae++){const Re=ne[Ae];$e?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,0,0,ze,Te,Re.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ae+1,at,ze,Te,Re.image[ce])}}}p(T)&&m(i.TEXTURE_CUBE_MAP),oe.__version=fe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Y(L,T,X,re,fe,oe){const Fe=r.convert(X.format,X.colorSpace),we=r.convert(X.type),ee=v(X.internalFormat,Fe,we,X.colorSpace),Ne=n.get(T),te=n.get(X);if(te.__renderTarget=T,!Ne.__hasExternalTextures){const _e=Math.max(1,T.width>>oe),Ue=Math.max(1,T.height>>oe);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,oe,ee,_e,Ue,T.depth,0,Fe,we,null):t.texImage2D(fe,oe,ee,_e,Ue,0,Fe,we,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ye(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,fe,te.__webglTexture,0,he(T)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,fe,te.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(L,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){const re=T.depthTexture,fe=re&&re.isDepthTexture?re.type:null,oe=b(T.stencilBuffer,fe),Fe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=he(T);ye(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,oe,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,oe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,oe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,L)}else{const re=T.textures;for(let fe=0;fe<re.length;fe++){const oe=re[fe],Fe=r.convert(oe.format,oe.colorSpace),we=r.convert(oe.type),ee=v(oe.internalFormat,Fe,we,oe.colorSpace),Ne=he(T);X&&ye(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,ee,T.width,T.height):ye(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ne,ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ee,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function de(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=n.get(T.depthTexture);re.__renderTarget=T,(!re.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);const fe=re.__webglTexture,oe=he(T);if(T.depthTexture.format===ir)ye(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(T.depthTexture.format===dr)ye(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function me(L){const T=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const re=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){const fe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",fe)};re.addEventListener("dispose",fe),T.__depthDisposeCallback=fe}T.__boundDepthTexture=re}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");de(T.__webglFramebuffer,L)}else if(X){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=i.createRenderbuffer(),J(T.__webglDepthbuffer[re],L,!1);else{const fe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=T.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),J(T.__webglDepthbuffer,L,!1);else{const re=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(L,T,X){const re=n.get(L);T!==void 0&&Y(re.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&me(L)}function De(L){const T=L.texture,X=n.get(L),re=n.get(T);L.addEventListener("dispose",S);const fe=L.textures,oe=L.isWebGLCubeRenderTarget===!0,Fe=fe.length>1;if(Fe||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=T.version,a.memory.textures++),oe){X.__webglFramebuffer=[];for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[we]=[];for(let ee=0;ee<T.mipmaps.length;ee++)X.__webglFramebuffer[we][ee]=i.createFramebuffer()}else X.__webglFramebuffer[we]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let we=0;we<T.mipmaps.length;we++)X.__webglFramebuffer[we]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let we=0,ee=fe.length;we<ee;we++){const Ne=n.get(fe[we]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&ye(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let we=0;we<fe.length;we++){const ee=fe[we];X.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[we]);const Ne=r.convert(ee.format,ee.colorSpace),te=r.convert(ee.type),_e=v(ee.internalFormat,Ne,te,ee.colorSpace,L.isXRRenderTarget===!0),Ue=he(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,_e,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,X.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),J(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ge(i.TEXTURE_CUBE_MAP,T);for(let we=0;we<6;we++)if(T.mipmaps&&T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Y(X.__webglFramebuffer[we][ee],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,ee);else Y(X.__webglFramebuffer[we],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);p(T)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let we=0,ee=fe.length;we<ee;we++){const Ne=fe[we],te=n.get(Ne);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),ge(i.TEXTURE_2D,Ne),Y(X.__webglFramebuffer,L,Ne,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,0),p(Ne)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let we=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(we=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,re.__webglTexture),ge(we,T),T.mipmaps&&T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)Y(X.__webglFramebuffer[ee],L,T,i.COLOR_ATTACHMENT0,we,ee);else Y(X.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,we,0);p(T)&&m(we),t.unbindTexture()}L.depthBuffer&&me(L)}function q(L){const T=L.textures;for(let X=0,re=T.length;X<re;X++){const fe=T[X];if(p(fe)){const oe=_(L),Fe=n.get(fe).__webglTexture;t.bindTexture(oe,Fe),m(oe),t.unbindTexture()}}}const ae=[],N=[];function Ce(L){if(L.samples>0){if(ye(L)===!1){const T=L.textures,X=L.width,re=L.height;let fe=i.COLOR_BUFFER_BIT;const oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(L),we=T.length>1;if(we)for(let ee=0;ee<T.length;ee++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let ee=0;ee<T.length;ee++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),we){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[ee]);const Ne=n.get(T[ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,X,re,0,0,X,re,fe,i.NEAREST),c===!0&&(ae.length=0,N.length=0,ae.push(i.COLOR_ATTACHMENT0+ee),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ae.push(oe),N.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let ee=0;ee<T.length;ee++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[ee]);const Ne=n.get(T[ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function he(L){return Math.min(s.maxSamples,L.samples)}function ye(L){const T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(L){const T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Le(L,T){const X=L.colorSpace,re=L.format,fe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==un&&X!==Vi&&(ct.getTransfer(X)===At?(re!==Nn||fe!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function Ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=C,this.setTextureCube=D,this.rebindTextures=ve,this.setupRenderTarget=De,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=ye}function F_(i,e){function t(n,s=Vi){let r;const a=ct.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Uh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ap)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sp)return i.BYTE;if(n===rp)return i.SHORT;if(n===ha)return i.UNSIGNED_SHORT;if(n===Nh)return i.INT;if(n===vs)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===op)return i.ALPHA;if(n===cp)return i.RGB;if(n===Nn)return i.RGBA;if(n===lp)return i.LUMINANCE;if(n===hp)return i.LUMINANCE_ALPHA;if(n===ir)return i.DEPTH_COMPONENT;if(n===dr)return i.DEPTH_STENCIL;if(n===Oh)return i.RED;if(n===kh)return i.RED_INTEGER;if(n===up)return i.RG;if(n===Bh)return i.RG_INTEGER;if(n===zh)return i.RGBA_INTEGER;if(n===_o||n===yo||n===Mo||n===wo)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Il||n===Dl||n===Nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Fl)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kl||n===Bl||n===zl||n===Gl||n===Hl||n===Vl||n===Wl||n===jl||n===Xl||n===ql||n===Yl||n===Kl||n===$l||n===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===Zl||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dp||n===eh||n===th||n===nh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===So)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===th)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class O_ extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Rt extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k_={type:"move"};class zc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(k_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`;class G_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Yt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zt({vertexShader:B_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H_ extends wr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const x=new G_,p=t.getContextAttributes();let m=null,_=null;const v=[],b=[],A=new ie;let M=null;const S=new sn;S.viewport=new vt;const E=new sn;E.viewport=new vt;const w=[S,E],y=new O_;let P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let se=v[j];return se===void 0&&(se=new zc,v[j]=se),se.getTargetRaySpace()},this.getControllerGrip=function(j){let se=v[j];return se===void 0&&(se=new zc,v[j]=se),se.getGripSpace()},this.getHand=function(j){let se=v[j];return se===void 0&&(se=new zc,v[j]=se),se.getHandSpace()};function O(j){const se=b.indexOf(j.inputSource);if(se===-1)return;const Y=v[se];Y!==void 0&&(Y.update(j.inputSource,j.frame,l||a),Y.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let j=0;j<v.length;j++){const se=b[j];se!==null&&(b[j]=null,v[j].disconnect(se))}P=null,F=null,x.reset(),e.setRenderTarget(m),f=null,u=null,d=null,s=null,_=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){const se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Tn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let se=null,Y=null,J=null;p.depth&&(J=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=p.stencil?dr:ir,Y=p.stencil?ur:vs);const de={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(de),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Tn(u.textureWidth,u.textureHeight,{format:Nn,type:Ci,depthTexture:new Ep(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(j){for(let se=0;se<j.removed.length;se++){const Y=j.removed[se],J=b.indexOf(Y);J>=0&&(b[J]=null,v[J].disconnect(Y))}for(let se=0;se<j.added.length;se++){const Y=j.added[se];let J=b.indexOf(Y);if(J===-1){for(let me=0;me<v.length;me++)if(me>=b.length){b.push(Y),J=me;break}else if(b[me]===null){b[me]=Y,J=me;break}if(J===-1)break}const de=v[J];de&&de.connect(Y)}}const k=new I,C=new I;function D(j,se,Y){k.setFromMatrixPosition(se.matrixWorld),C.setFromMatrixPosition(Y.matrixWorld);const J=k.distanceTo(C),de=se.projectionMatrix.elements,me=Y.projectionMatrix.elements,ve=de[14]/(de[10]-1),De=de[14]/(de[10]+1),q=(de[9]+1)/de[5],ae=(de[9]-1)/de[5],N=(de[8]-1)/de[0],Ce=(me[8]+1)/me[0],he=ve*N,ye=ve*Ce,pe=J/(-N+Ce),Le=pe*-N;if(se.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Le),j.translateZ(pe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),de[10]===-1)j.projectionMatrix.copy(se.projectionMatrix),j.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Ee=ve+pe,L=De+pe,T=he-Le,X=ye+(J-Le),re=q*De/L*Ee,fe=ae*De/L*Ee;j.projectionMatrix.makePerspective(T,X,re,fe,Ee,L),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function W(j,se){se===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(se.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let se=j.near,Y=j.far;x.texture!==null&&(x.depthNear>0&&(se=x.depthNear),x.depthFar>0&&(Y=x.depthFar)),y.near=E.near=S.near=se,y.far=E.far=S.far=Y,(P!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,F=y.far),S.layers.mask=j.layers.mask|2,E.layers.mask=j.layers.mask|4,y.layers.mask=S.layers.mask|E.layers.mask;const J=j.parent,de=y.cameras;W(y,J);for(let me=0;me<de.length;me++)W(de[me],J);de.length===2?D(y,S,E):y.projectionMatrix.copy(S.projectionMatrix),Q(j,y,J)};function Q(j,se,Y){Y===null?j.matrix.copy(se.matrixWorld):(j.matrix.copy(Y.matrixWorld),j.matrix.invert(),j.matrix.multiply(se.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(se.projectionMatrix),j.projectionMatrixInverse.copy(se.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=fr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let K=null;function ge(j,se){if(h=se.getViewerPose(l||a),g=se,h!==null){const Y=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let J=!1;Y.length!==y.cameras.length&&(y.cameras.length=0,J=!0);for(let me=0;me<Y.length;me++){const ve=Y[me];let De=null;if(f!==null)De=f.getViewport(ve);else{const ae=d.getViewSubImage(u,ve);De=ae.viewport,me===0&&(e.setRenderTargetTextures(_,ae.colorTexture,u.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(_))}let q=w[me];q===void 0&&(q=new sn,q.layers.enable(me),q.viewport=new vt,w[me]=q),q.matrix.fromArray(ve.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(ve.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(De.x,De.y,De.width,De.height),me===0&&(y.matrix.copy(q.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),J===!0&&y.cameras.push(q)}const de=s.enabledFeatures;if(de&&de.includes("depth-sensing")){const me=d.getDepthInformation(Y[0]);me&&me.isValid&&me.texture&&x.init(e,me,s.renderState)}}for(let Y=0;Y<v.length;Y++){const J=b[Y],de=v[Y];J!==null&&de!==void 0&&de.update(J,se,l||a)}K&&K(j,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}const le=new Ap;le.setAnimationLoop(ge),this.setAnimationLoop=function(j){K=j},this.dispose=function(){}}}const rs=new Kn,V_=new Xe;function W_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Mp(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,_,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===cn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===cn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=e.get(m),v=_.envMap,b=_.envMapRotation;v&&(p.envMap.value=v,rs.copy(b),rs.x*=-1,rs.y*=-1,rs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),p.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(rs)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j_(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){const b=v.program;n.uniformBlockBinding(_,b)}function l(_,v){let b=s[_.id];b===void 0&&(g(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",p));const A=v.program;n.updateUBOMapping(_,A);const M=e.render.frame;r[_.id]!==M&&(u(_),r[_.id]=M)}function h(_){const v=d();_.__bindingPointIndex=v;const b=i.createBuffer(),A=_.__size,M=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,A,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){const v=s[_.id],b=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,S=b.length;M<S;M++){const E=Array.isArray(b[M])?b[M]:[b[M]];for(let w=0,y=E.length;w<y;w++){const P=E[w];if(f(P,M,w,A)===!0){const F=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let U=0;for(let G=0;G<O.length;G++){const k=O[G],C=x(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,F+U,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,U),U+=C.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,v,b,A){const M=_.value,S=v+"_"+b;if(A[S]===void 0)return typeof M=="number"||typeof M=="boolean"?A[S]=M:A[S]=M.clone(),!0;{const E=A[S];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[S]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function g(_){const v=_.uniforms;let b=0;const A=16;for(let S=0,E=v.length;S<E;S++){const w=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,P=w.length;y<P;y++){const F=w[y],O=Array.isArray(F.value)?F.value:[F.value];for(let U=0,G=O.length;U<G;U++){const k=O[U],C=x(k),D=b%A,W=D%C.boundary,Q=D+W;b+=W,Q!==0&&A-Q<C.storage&&(b+=A-Q),F.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=C.storage}}}const M=b%A;return M>0&&(b+=A-M),_.__size=b,_.__cache={},this}function x(_){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){const v=_.target;v.removeEventListener("dispose",p);const b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}class X_{constructor(e={}){const{canvas:t=Ug(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const _=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this.toneMapping=Ki,this.toneMappingExposure=1;const b=this;let A=!1,M=0,S=0,E=null,w=-1,y=null;const P=new vt,F=new vt;let O=null;const U=new xe(0);let G=0,k=t.width,C=t.height,D=1,W=null,Q=null;const K=new vt(0,0,k,C),ge=new vt(0,0,k,C);let le=!1;const j=new Vh;let se=!1,Y=!1;const J=new Xe,de=new Xe,me=new I,ve=new vt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let q=!1;function ae(){return E===null?D:1}let N=n;function Ce(R,B){return t.getContext(R,B)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ih}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",Re,!1),N===null){const B="webgl2";if(N=Ce(B,R),N===null)throw Ce(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let he,ye,pe,Le,Ee,L,T,X,re,fe,oe,Fe,we,ee,Ne,te,_e,Ue,ze,Te,at,$e,ut,z;function Se(){he=new Jv(N),he.init(),$e=new F_(N,he),ye=new jv(N,he,e,$e),pe=new D_(N,he),ye.reverseDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),Le=new ex(N),Ee=new v_,L=new U_(N,he,pe,Ee,ye,$e,Le),T=new qv(b),X=new $v(b),re=new o0(N),ut=new Vv(N,re),fe=new Zv(N,re,Le,ut),oe=new nx(N,fe,re,Le),ze=new tx(N,ye,L),te=new Xv(Ee),Fe=new b_(b,T,X,he,ye,ut,te),we=new W_(b,Ee),ee=new __,Ne=new E_(he),Ue=new Hv(b,T,X,pe,oe,f,c),_e=new L_(b,oe,ye),z=new j_(N,Le,ye,pe),Te=new Wv(N,he,Le),at=new Qv(N,he,Le),Le.programs=Fe.programs,b.capabilities=ye,b.extensions=he,b.properties=Ee,b.renderLists=ee,b.shadowMap=_e,b.state=pe,b.info=Le}Se();const ne=new H_(b,N);this.xr=ne,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=he.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=he.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(R){R!==void 0&&(D=R,this.setSize(k,C,!1))},this.getSize=function(R){return R.set(k,C)},this.setSize=function(R,B,$=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,C=B,t.width=Math.floor(R*D),t.height=Math.floor(B*D),$===!0&&(t.style.width=R+"px",t.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(k*D,C*D).floor()},this.setDrawingBufferSize=function(R,B,$){k=R,C=B,D=$,t.width=Math.floor(R*$),t.height=Math.floor(B*$),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(K)},this.setViewport=function(R,B,$,Z){R.isVector4?K.set(R.x,R.y,R.z,R.w):K.set(R,B,$,Z),pe.viewport(P.copy(K).multiplyScalar(D).round())},this.getScissor=function(R){return R.copy(ge)},this.setScissor=function(R,B,$,Z){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,B,$,Z),pe.scissor(F.copy(ge).multiplyScalar(D).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(R){pe.setScissorTest(le=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){Q=R},this.getClearColor=function(R){return R.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(R=!0,B=!0,$=!0){let Z=0;if(R){let V=!1;if(E!==null){const be=E.texture.format;V=be===zh||be===Bh||be===kh}if(V){const be=E.texture.type,Ie=be===Ci||be===vs||be===ha||be===ur||be===Uh||be===Fh,Oe=Ue.getClearColor(),ke=Ue.getClearAlpha(),qe=Oe.r,Ke=Oe.g,Be=Oe.b;Ie?(g[0]=qe,g[1]=Ke,g[2]=Be,g[3]=ke,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=qe,x[1]=Ke,x[2]=Be,x[3]=ke,N.clearBufferiv(N.COLOR,0,x))}else Z|=N.COLOR_BUFFER_BIT}B&&(Z|=N.DEPTH_BUFFER_BIT),$&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),ee.dispose(),Ne.dispose(),Ee.dispose(),T.dispose(),X.dispose(),oe.dispose(),ut.dispose(),z.dispose(),Fe.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Me),ne.removeEventListener("sessionend",We),je.stop()};function ce(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const R=Le.autoReset,B=_e.enabled,$=_e.autoUpdate,Z=_e.needsUpdate,V=_e.type;Se(),Le.autoReset=R,_e.enabled=B,_e.autoUpdate=$,_e.needsUpdate=Z,_e.type=V}function Re(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Je(R){const B=R.target;B.removeEventListener("dispose",Je),Dt(B)}function Dt(R){Xt(R),Ee.remove(R)}function Xt(R){const B=Ee.get(R).programs;B!==void 0&&(B.forEach(function($){Fe.releaseProgram($)}),R.isShaderMaterial&&Fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,$,Z,V,be){B===null&&(B=De);const Ie=V.isMesh&&V.matrixWorld.determinant()<0,Oe=ft(R,B,$,Z,V);pe.setMaterial(Z,Ie);let ke=$.index,qe=1;if(Z.wireframe===!0){if(ke=fe.getWireframeAttribute($),ke===void 0)return;qe=2}const Ke=$.drawRange,Be=$.attributes.position;let ht=Ke.start*qe,bt=(Ke.start+Ke.count)*qe;be!==null&&(ht=Math.max(ht,be.start*qe),bt=Math.min(bt,(be.start+be.count)*qe)),ke!==null?(ht=Math.max(ht,0),bt=Math.min(bt,ke.count)):Be!=null&&(ht=Math.max(ht,0),bt=Math.min(bt,Be.count));const yt=bt-ht;if(yt<0||yt===1/0)return;ut.setup(V,Z,Oe,$,ke);let en,Mt=Te;if(ke!==null&&(en=re.get(ke),Mt=at,Mt.setIndex(en)),V.isMesh)Z.wireframe===!0?(pe.setLineWidth(Z.wireframeLinewidth*ae()),Mt.setMode(N.LINES)):Mt.setMode(N.TRIANGLES);else if(V.isLine){let Ve=Z.linewidth;Ve===void 0&&(Ve=1),pe.setLineWidth(Ve*ae()),V.isLineSegments?Mt.setMode(N.LINES):V.isLineLoop?Mt.setMode(N.LINE_LOOP):Mt.setMode(N.LINE_STRIP)}else V.isPoints?Mt.setMode(N.POINTS):V.isSprite&&Mt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Mt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Mt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ve=V._multiDrawStarts,oi=V._multiDrawCounts,wt=V._multiDrawCount,Bn=ke?re.get(ke).bytesPerElement:1,ws=Ee.get(Z).currentProgram.getUniforms();for(let vn=0;vn<wt;vn++)ws.setValue(N,"_gl_DrawID",vn),Mt.render(Ve[vn]/Bn,oi[vn])}else if(V.isInstancedMesh)Mt.renderInstances(ht,yt,V.count);else if($.isInstancedBufferGeometry){const Ve=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,oi=Math.min($.instanceCount,Ve);Mt.renderInstances(ht,yt,oi)}else Mt.render(ht,yt)};function mt(R,B,$){R.transparent===!0&&R.side===gn&&R.forceSinglePass===!1?(R.side=cn,R.needsUpdate=!0,_t(R,B,$),R.side=Ri,R.needsUpdate=!0,_t(R,B,$),R.side=gn):_t(R,B,$)}this.compile=function(R,B,$=null){$===null&&($=R),m=Ne.get($),m.init(B),v.push(m),$.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),R!==$&&R.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const Z=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const be=V.material;if(be)if(Array.isArray(be))for(let Ie=0;Ie<be.length;Ie++){const Oe=be[Ie];mt(Oe,$,V),Z.add(Oe)}else mt(be,$,V),Z.add(be)}),v.pop(),m=null,Z},this.compileAsync=function(R,B,$=null){const Z=this.compile(R,B,$);return new Promise(V=>{function be(){if(Z.forEach(function(Ie){Ee.get(Ie).currentProgram.isReady()&&Z.delete(Ie)}),Z.size===0){V(R);return}setTimeout(be,10)}he.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let H=null;function ue(R){H&&H(R)}function Me(){je.stop()}function We(){je.start()}const je=new Ap;je.setAnimationLoop(ue),typeof self<"u"&&je.setContext(self),this.setAnimationLoop=function(R){H=R,ne.setAnimationLoop(R),R===null?je.stop():je.start()},ne.addEventListener("sessionstart",Me),ne.addEventListener("sessionend",We),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(B),B=ne.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,B,E),m=Ne.get(R,v.length),m.init(B),v.push(m),de.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(de),Y=this.localClippingEnabled,se=te.init(this.clippingPlanes,Y),p=ee.get(R,_.length),p.init(),_.push(p),ne.enabled===!0&&ne.isPresenting===!0){const be=b.xr.getDepthSensingMesh();be!==null&&tt(be,B,-1/0,b.sortObjects)}tt(R,B,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(W,Q),q=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,q&&Ue.addToRenderList(p,R),this.info.render.frame++,se===!0&&te.beginShadows();const $=m.state.shadowsArray;_e.render($,R,B),se===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,V=p.transmissive;if(m.setupLights(),B.isArrayCamera){const be=B.cameras;if(V.length>0)for(let Ie=0,Oe=be.length;Ie<Oe;Ie++){const ke=be[Ie];Nt(Z,V,R,ke)}q&&Ue.render(R);for(let Ie=0,Oe=be.length;Ie<Oe;Ie++){const ke=be[Ie];xt(p,R,ke,ke.viewport)}}else V.length>0&&Nt(Z,V,R,B),q&&Ue.render(R),xt(p,R,B);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(b,R,B),ut.resetDefaultState(),w=-1,y=null,v.pop(),v.length>0?(m=v[v.length-1],se===!0&&te.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function tt(R,B,$,Z){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){Z&&ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);const Ie=oe.update(R),Oe=R.material;Oe.visible&&p.push(R,Ie,Oe,$,ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){const Ie=oe.update(R),Oe=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ve.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ve.copy(Ie.boundingSphere.center)),ve.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(Oe)){const ke=Ie.groups;for(let qe=0,Ke=ke.length;qe<Ke;qe++){const Be=ke[qe],ht=Oe[Be.materialIndex];ht&&ht.visible&&p.push(R,Ie,ht,$,ve.z,Be)}}else Oe.visible&&p.push(R,Ie,Oe,$,ve.z,null)}}const be=R.children;for(let Ie=0,Oe=be.length;Ie<Oe;Ie++)tt(be[Ie],B,$,Z)}function xt(R,B,$,Z){const V=R.opaque,be=R.transmissive,Ie=R.transparent;m.setupLightsView($),se===!0&&te.setGlobalState(b.clippingPlanes,$),Z&&pe.viewport(P.copy(Z)),V.length>0&&gt(V,B,$),be.length>0&&gt(be,B,$),Ie.length>0&&gt(Ie,B,$),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Nt(R,B,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new Tn(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?ei:Ci,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const be=m.state.transmissionRenderTarget[Z.id],Ie=Z.viewport||P;be.setSize(Ie.z,Ie.w);const Oe=b.getRenderTarget();b.setRenderTarget(be),b.getClearColor(U),G=b.getClearAlpha(),G<1&&b.setClearColor(16777215,.5),b.clear(),q&&Ue.render($);const ke=b.toneMapping;b.toneMapping=Ki;const qe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),se===!0&&te.setGlobalState(b.clippingPlanes,Z),gt(R,$,Z),L.updateMultisampleRenderTarget(be),L.updateRenderTargetMipmap(be),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let Be=0,ht=B.length;Be<ht;Be++){const bt=B[Be],yt=bt.object,en=bt.geometry,Mt=bt.material,Ve=bt.group;if(Mt.side===gn&&yt.layers.test(Z.layers)){const oi=Mt.side;Mt.side=cn,Mt.needsUpdate=!0,nt(yt,$,Z,en,Mt,Ve),Mt.side=oi,Mt.needsUpdate=!0,Ke=!0}}Ke===!0&&(L.updateMultisampleRenderTarget(be),L.updateRenderTargetMipmap(be))}b.setRenderTarget(Oe),b.setClearColor(U,G),qe!==void 0&&(Z.viewport=qe),b.toneMapping=ke}function gt(R,B,$){const Z=B.isScene===!0?B.overrideMaterial:null;for(let V=0,be=R.length;V<be;V++){const Ie=R[V],Oe=Ie.object,ke=Ie.geometry,qe=Z===null?Ie.material:Z,Ke=Ie.group;Oe.layers.test($.layers)&&nt(Oe,B,$,ke,qe,Ke)}}function nt(R,B,$,Z,V,be){R.onBeforeRender(b,B,$,Z,V,be),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(b,B,$,Z,R,be),V.transparent===!0&&V.side===gn&&V.forceSinglePass===!1?(V.side=cn,V.needsUpdate=!0,b.renderBufferDirect($,B,Z,V,R,be),V.side=Ri,V.needsUpdate=!0,b.renderBufferDirect($,B,Z,V,R,be),V.side=gn):b.renderBufferDirect($,B,Z,V,R,be),R.onAfterRender(b,B,$,Z,V,be)}function _t(R,B,$){B.isScene!==!0&&(B=De);const Z=Ee.get(R),V=m.state.lights,be=m.state.shadowsArray,Ie=V.state.version,Oe=Fe.getParameters(R,V.state,be,B,$),ke=Fe.getProgramCacheKey(Oe);let qe=Z.programs;Z.environment=R.isMeshStandardMaterial?B.environment:null,Z.fog=B.fog,Z.envMap=(R.isMeshStandardMaterial?X:T).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,qe===void 0&&(R.addEventListener("dispose",Je),qe=new Map,Z.programs=qe);let Ke=qe.get(ke);if(Ke!==void 0){if(Z.currentProgram===Ke&&Z.lightsStateVersion===Ie)return dt(R,Oe),Ke}else Oe.uniforms=Fe.getUniforms(R),R.onBeforeCompile(Oe,b),Ke=Fe.acquireProgram(Oe,ke),qe.set(ke,Ke),Z.uniforms=Oe.uniforms;const Be=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Be.clippingPlanes=te.uniform),dt(R,Oe),Z.needsLights=dn(R),Z.lightsStateVersion=Ie,Z.needsLights&&(Be.ambientLightColor.value=V.state.ambient,Be.lightProbe.value=V.state.probe,Be.directionalLights.value=V.state.directional,Be.directionalLightShadows.value=V.state.directionalShadow,Be.spotLights.value=V.state.spot,Be.spotLightShadows.value=V.state.spotShadow,Be.rectAreaLights.value=V.state.rectArea,Be.ltc_1.value=V.state.rectAreaLTC1,Be.ltc_2.value=V.state.rectAreaLTC2,Be.pointLights.value=V.state.point,Be.pointLightShadows.value=V.state.pointShadow,Be.hemisphereLights.value=V.state.hemi,Be.directionalShadowMap.value=V.state.directionalShadowMap,Be.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Be.spotShadowMap.value=V.state.spotShadowMap,Be.spotLightMatrix.value=V.state.spotLightMatrix,Be.spotLightMap.value=V.state.spotLightMap,Be.pointShadowMap.value=V.state.pointShadowMap,Be.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Ke,Z.uniformsList=null,Ke}function Ft(R){if(R.uniformsList===null){const B=R.currentProgram.getUniforms();R.uniformsList=Ao.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function dt(R,B){const $=Ee.get(R);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function ft(R,B,$,Z,V){B.isScene!==!0&&(B=De),L.resetTextureUnits();const be=B.fog,Ie=Z.isMeshStandardMaterial?B.environment:null,Oe=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:un,ke=(Z.isMeshStandardMaterial?X:T).get(Z.envMap||Ie),qe=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ke=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Be=!!$.morphAttributes.position,ht=!!$.morphAttributes.normal,bt=!!$.morphAttributes.color;let yt=Ki;Z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(yt=b.toneMapping);const en=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Mt=en!==void 0?en.length:0,Ve=Ee.get(Z),oi=m.state.lights;if(se===!0&&(Y===!0||R!==y)){const Pn=R===y&&Z.id===w;te.setState(Z,R,Pn)}let wt=!1;Z.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==oi.state.version||Ve.outputColorSpace!==Oe||V.isBatchedMesh&&Ve.batching===!1||!V.isBatchedMesh&&Ve.batching===!0||V.isBatchedMesh&&Ve.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ve.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ve.instancing===!1||!V.isInstancedMesh&&Ve.instancing===!0||V.isSkinnedMesh&&Ve.skinning===!1||!V.isSkinnedMesh&&Ve.skinning===!0||V.isInstancedMesh&&Ve.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ve.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ve.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ve.instancingMorph===!1&&V.morphTexture!==null||Ve.envMap!==ke||Z.fog===!0&&Ve.fog!==be||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==te.numPlanes||Ve.numIntersection!==te.numIntersection)||Ve.vertexAlphas!==qe||Ve.vertexTangents!==Ke||Ve.morphTargets!==Be||Ve.morphNormals!==ht||Ve.morphColors!==bt||Ve.toneMapping!==yt||Ve.morphTargetsCount!==Mt)&&(wt=!0):(wt=!0,Ve.__version=Z.version);let Bn=Ve.currentProgram;wt===!0&&(Bn=_t(Z,B,V));let ws=!1,vn=!1,Ir=!1;const Ct=Bn.getUniforms(),$n=Ve.uniforms;if(pe.useProgram(Bn.program)&&(ws=!0,vn=!0,Ir=!0),Z.id!==w&&(w=Z.id,vn=!0),ws||y!==R){pe.buffers.depth.getReversed()?(J.copy(R.projectionMatrix),Og(J),kg(J),Ct.setValue(N,"projectionMatrix",J)):Ct.setValue(N,"projectionMatrix",R.projectionMatrix),Ct.setValue(N,"viewMatrix",R.matrixWorldInverse);const Pi=Ct.map.cameraPosition;Pi!==void 0&&Pi.setValue(N,me.setFromMatrixPosition(R.matrixWorld)),ye.logarithmicDepthBuffer&&Ct.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ct.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,vn=!0,Ir=!0)}if(V.isSkinnedMesh){Ct.setOptional(N,V,"bindMatrix"),Ct.setOptional(N,V,"bindMatrixInverse");const Pn=V.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Ct.setValue(N,"boneTexture",Pn.boneTexture,L))}V.isBatchedMesh&&(Ct.setOptional(N,V,"batchingTexture"),Ct.setValue(N,"batchingTexture",V._matricesTexture,L),Ct.setOptional(N,V,"batchingIdTexture"),Ct.setValue(N,"batchingIdTexture",V._indirectTexture,L),Ct.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Ct.setValue(N,"batchingColorTexture",V._colorsTexture,L));const Dr=$.morphAttributes;if((Dr.position!==void 0||Dr.normal!==void 0||Dr.color!==void 0)&&ze.update(V,$,Bn),(vn||Ve.receiveShadow!==V.receiveShadow)&&(Ve.receiveShadow=V.receiveShadow,Ct.setValue(N,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&($n.envMap.value=ke,$n.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&B.environment!==null&&($n.envMapIntensity.value=B.environmentIntensity),vn&&(Ct.setValue(N,"toneMappingExposure",b.toneMappingExposure),Ve.needsLights&&Qt($n,Ir),be&&Z.fog===!0&&we.refreshFogUniforms($n,be),we.refreshMaterialUniforms($n,Z,D,C,m.state.transmissionRenderTarget[R.id]),Ao.upload(N,Ft(Ve),$n,L)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ao.upload(N,Ft(Ve),$n,L),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ct.setValue(N,"center",V.center),Ct.setValue(N,"modelViewMatrix",V.modelViewMatrix),Ct.setValue(N,"normalMatrix",V.normalMatrix),Ct.setValue(N,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Pn=Z.uniformsGroups;for(let Pi=0,Li=Pn.length;Pi<Li;Pi++){const fu=Pn[Pi];z.update(fu,Bn),z.bind(fu,Bn)}}return Bn}function Qt(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function dn(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,B,$){Ee.get(R.texture).__webglTexture=B,Ee.get(R.depthTexture).__webglTexture=$;const Z=Ee.get(R);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=$===void 0,Z.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,B){const $=Ee.get(R);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,$=0){E=R,M=B,S=$;let Z=!0,V=null,be=!1,Ie=!1;if(R){const ke=Ee.get(R);if(ke.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1;else if(ke.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(ke.__hasExternalTextures)L.rebindTextures(R,Ee.get(R.texture).__webglTexture,Ee.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Be=R.depthTexture;if(ke.__boundDepthTexture!==Be){if(Be!==null&&Ee.has(Be)&&(R.width!==Be.image.width||R.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ie=!0);const Ke=Ee.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ke[B])?V=Ke[B][$]:V=Ke[B],be=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?V=Ee.get(R).__webglMultisampledFramebuffer:Array.isArray(Ke)?V=Ke[$]:V=Ke,P.copy(R.viewport),F.copy(R.scissor),O=R.scissorTest}else P.copy(K).multiplyScalar(D).floor(),F.copy(ge).multiplyScalar(D).floor(),O=le;if(pe.bindFramebuffer(N.FRAMEBUFFER,V)&&Z&&pe.drawBuffers(R,V),pe.viewport(P),pe.scissor(F),pe.setScissorTest(O),be){const ke=Ee.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,ke.__webglTexture,$)}else if(Ie){const ke=Ee.get(R.texture),qe=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.__webglTexture,$||0,qe)}w=-1},this.readRenderTargetPixels=function(R,B,$,Z,V,be,Ie){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){pe.bindFramebuffer(N.FRAMEBUFFER,Oe);try{const ke=R.texture,qe=ke.format,Ke=ke.type;if(!ye.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-Z&&$>=0&&$<=R.height-V&&N.readPixels(B,$,Z,V,$e.convert(qe),$e.convert(Ke),be)}finally{const ke=E!==null?Ee.get(E).__webglFramebuffer:null;pe.bindFramebuffer(N.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(R,B,$,Z,V,be,Ie){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ee.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ie!==void 0&&(Oe=Oe[Ie]),Oe){const ke=R.texture,qe=ke.format,Ke=ke.type;if(!ye.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=R.width-Z&&$>=0&&$<=R.height-V){pe.bindFramebuffer(N.FRAMEBUFFER,Oe);const Be=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Be),N.bufferData(N.PIXEL_PACK_BUFFER,be.byteLength,N.STREAM_READ),N.readPixels(B,$,Z,V,$e.convert(qe),$e.convert(Ke),0);const ht=E!==null?Ee.get(E).__webglFramebuffer:null;pe.bindFramebuffer(N.FRAMEBUFFER,ht);const bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Fg(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Be),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,be),N.deleteBuffer(Be),N.deleteSync(bt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,B=null,$=0){R.isTexture!==!0&&(Jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,R=arguments[1]);const Z=Math.pow(2,-$),V=Math.floor(R.image.width*Z),be=Math.floor(R.image.height*Z),Ie=B!==null?B.x:0,Oe=B!==null?B.y:0;L.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,Ie,Oe,V,be),pe.unbindTexture()},this.copyTextureToTexture=function(R,B,$=null,Z=null,V=0){R.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,R=arguments[1],B=arguments[2],V=arguments[3]||0,$=null);let be,Ie,Oe,ke,qe,Ke,Be,ht,bt;const yt=R.isCompressedTexture?R.mipmaps[V]:R.image;$!==null?(be=$.max.x-$.min.x,Ie=$.max.y-$.min.y,Oe=$.isBox3?$.max.z-$.min.z:1,ke=$.min.x,qe=$.min.y,Ke=$.isBox3?$.min.z:0):(be=yt.width,Ie=yt.height,Oe=yt.depth||1,ke=0,qe=0,Ke=0),Z!==null?(Be=Z.x,ht=Z.y,bt=Z.z):(Be=0,ht=0,bt=0);const en=$e.convert(B.format),Mt=$e.convert(B.type);let Ve;B.isData3DTexture?(L.setTexture3D(B,0),Ve=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(L.setTexture2DArray(B,0),Ve=N.TEXTURE_2D_ARRAY):(L.setTexture2D(B,0),Ve=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const oi=N.getParameter(N.UNPACK_ROW_LENGTH),wt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Bn=N.getParameter(N.UNPACK_SKIP_PIXELS),ws=N.getParameter(N.UNPACK_SKIP_ROWS),vn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,yt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,yt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ke),N.pixelStorei(N.UNPACK_SKIP_ROWS,qe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ke);const Ir=R.isDataArrayTexture||R.isData3DTexture,Ct=B.isDataArrayTexture||B.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const $n=Ee.get(R),Dr=Ee.get(B),Pn=Ee.get($n.__renderTarget),Pi=Ee.get(Dr.__renderTarget);pe.bindFramebuffer(N.READ_FRAMEBUFFER,Pn.__webglFramebuffer),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Li=0;Li<Oe;Li++)Ir&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(R).__webglTexture,V,Ke+Li),R.isDepthTexture?(Ct&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(B).__webglTexture,V,bt+Li),N.blitFramebuffer(ke,qe,be,Ie,Be,ht,be,Ie,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ct?N.copyTexSubImage3D(Ve,V,Be,ht,bt+Li,ke,qe,be,Ie):N.copyTexSubImage2D(Ve,V,Be,ht,bt+Li,ke,qe,be,Ie);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ct?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Ve,V,Be,ht,bt,be,Ie,Oe,en,Mt,yt.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Ve,V,Be,ht,bt,be,Ie,Oe,en,yt.data):N.texSubImage3D(Ve,V,Be,ht,bt,be,Ie,Oe,en,Mt,yt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,V,Be,ht,be,Ie,en,Mt,yt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,V,Be,ht,yt.width,yt.height,en,yt.data):N.texSubImage2D(N.TEXTURE_2D,V,Be,ht,be,Ie,en,Mt,yt);N.pixelStorei(N.UNPACK_ROW_LENGTH,oi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,wt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Bn),N.pixelStorei(N.UNPACK_SKIP_ROWS,ws),N.pixelStorei(N.UNPACK_SKIP_IMAGES,vn),V===0&&B.generateMipmaps&&N.generateMipmap(Ve),pe.unbindTexture()},this.copyTextureToTexture3D=function(R,B,$=null,Z=null,V=0){return R.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,Z=arguments[1]||null,R=arguments[2],B=arguments[3],V=arguments[4]||0),Jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,B,$,Z,V)},this.initRenderTarget=function(R){Ee.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),pe.unbindTexture()},this.resetState=function(){M=0,S=0,E=null,pe.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}class jh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new jh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xh extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Lp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new I;class ma{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),s=Et(s,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ma(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fo extends Yn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ks;const kr=new I,Bs=new I,zs=new I,Gs=new ie,Br=new ie,Ip=new Xe,Ka=new I,zr=new I,$a=new I,pd=new ie,Gc=new ie,md=new ie;class oh extends It{constructor(e=new Fo){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new Ze;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lp(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new ma(n,3,0,!1)),ks.setAttribute("uv",new ma(n,2,3,!1))}this.geometry=ks,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Ip.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ja(Ka.set(-.5,-.5,0),zs,a,Bs,s,r),Ja(zr.set(.5,-.5,0),zs,a,Bs,s,r),Ja($a.set(.5,.5,0),zs,a,Bs,s,r),pd.set(0,0),Gc.set(1,0),md.set(1,1);let o=e.ray.intersectTriangle(Ka,zr,$a,!1,kr);if(o===null&&(Ja(zr.set(-.5,.5,0),zs,a,Bs,s,r),Gc.set(0,1),o=e.ray.intersectTriangle(Ka,$a,zr,!1,kr),o===null))return;const c=e.ray.origin.distanceTo(kr);c<e.near||c>e.far||t.push({distance:c,point:kr.clone(),uv:Dn.getInterpolation(kr,Ka,zr,$a,pd,Gc,md,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ja(i,e,t,n,s,r){Gs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*Gs.x-s*Gs.y,Br.y=s*Gs.x+r*Gs.y):Br.copy(Gs),i.copy(e),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(Ip)}const gd=new I,bd=new vt,vd=new vt,q_=new I,xd=new Xe,Za=new I,Hc=new ii,_d=new Xe,Vc=new Sa;class Y_ extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bu,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new On),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hc.copy(this.boundingSphere),Hc.applyMatrix4(s),e.ray.intersectsSphere(Hc)!==!1&&(_d.copy(s).invert(),Vc.copy(e.ray).applyMatrix4(_d),!(this.boundingBox!==null&&Vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ag?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;bd.fromBufferAttribute(s.attributes.skinIndex,e),vd.fromBufferAttribute(s.attributes.skinWeight,e),gd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=vd.getComponent(r);if(a!==0){const o=bd.getComponent(r);xd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(q_.copy(gd).applyMatrix4(xd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Dp extends It{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Np extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=hn,h=hn,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const yd=new Xe,K_=new Xe;class qh{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:K_;yd.multiplyMatrices(o,t[r]),yd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new qh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Np(t,e,e,Nn,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Dp),this.bones.push(a),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class gs extends rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hs=new Xe,Md=new Xe,Qa=[],wd=new On,$_=new Xe,Gr=new Ye,Hr=new ii;class ji extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new On),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),wd.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(wd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Hr.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),e.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hs),Md.multiplyMatrices(n,Hs),Gr.matrixWorld=Md,Gr.raycast(e,Qa);for(let a=0,o=Qa.length;a<o;a++){const c=Qa[a];c.instanceId=r,c.object=this,t.push(c)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Np(new Float32Array(s*this.count),s,this.count,Oh,Xn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Yh extends Yn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Oo=new I,ko=new I,Sd=new Xe,Vr=new Sa,eo=new ii,Wc=new I,Ad=new I;class Kh extends It{constructor(e=new Ze,t=new Yh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Oo.fromBufferAttribute(t,s-1),ko.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Oo.distanceTo(ko);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;Sd.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(Sd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=l){const m=h.getX(x),_=h.getX(x+1),v=to(this,e,Vr,c,m,_);v&&t.push(v)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(f),m=to(this,e,Vr,c,x,p);m&&t.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=l){const m=to(this,e,Vr,c,x,x+1);m&&t.push(m)}if(this.isLineLoop){const x=to(this,e,Vr,c,g-1,f);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function to(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Oo.fromBufferAttribute(a,s),ko.fromBufferAttribute(a,r),t.distanceSqToSegment(Oo,ko,Wc,Ad)>n)return;Wc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Wc);if(!(c<e.near||c>e.far))return{distance:c,point:Ad.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Ed=new I,Td=new I;class Up extends Kh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ed.fromBufferAttribute(t,s),Td.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ed.distanceTo(Td);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class J_ extends Kh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Rn extends Yn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Rd=new Xe,ch=new Sa,no=new ii,io=new I;class Cn extends It{constructor(e=new Ze,t=new Rn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),no.copy(n.boundingSphere),no.applyMatrix4(s),no.radius+=r,e.ray.intersectsSphere(no)===!1)return;Rd.copy(s).invert(),ch.copy(e.ray).applyMatrix4(Rd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,x=f;g<x;g++){const p=l.getX(g);io.fromBufferAttribute(d,p),Cd(io,p,c,s,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,x=f;g<x;g++)io.fromBufferAttribute(d,g),Cd(io,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Cd(i,e,t,n,s,r,a){const o=ch.distanceSqToPoint(i);if(o<t){const c=new I;ch.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Qi extends Yt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ie:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new I,s=[],r=[],a=[],o=new I,c=new Xe;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(qt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class $h extends si{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ie){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Z_ extends $h{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Jh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const so=new I,jc=new Jh,Xc=new Jh,qc=new Jh;class Q_ extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(so.subVectors(s[0],s[1]).add(s[0]),l=so);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(so.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=so),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),jc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,x,p),Xc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,x,p),qc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Xc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),qc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(jc.calc(c),Xc.calc(c),qc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Pd(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function ey(i,e){const t=1-i;return t*t*e}function ty(i,e){return 2*(1-i)*i*e}function ny(i,e){return i*i*e}function na(i,e,t,n){return ey(i,e)+ty(i,t)+ny(i,n)}function iy(i,e){const t=1-i;return t*t*t*e}function sy(i,e){const t=1-i;return 3*t*t*i*e}function ry(i,e){return 3*(1-i)*i*i*e}function ay(i,e){return i*i*i*e}function ia(i,e,t,n,s){return iy(i,e)+sy(i,t)+ry(i,n)+ay(i,s)}class Fp extends si{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class oy extends si{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y),ia(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Op extends si{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cy extends si{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kp extends si{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ly extends si{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y),na(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bp extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Pd(o,c.x,l.x,h.x,d.x),Pd(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ie().fromArray(s))}return this}}var lh=Object.freeze({__proto__:null,ArcCurve:Z_,CatmullRomCurve3:Q_,CubicBezierCurve:Fp,CubicBezierCurve3:oy,EllipseCurve:$h,LineCurve:Op,LineCurve3:cy,QuadraticBezierCurve:kp,QuadraticBezierCurve3:ly,SplineCurve:Bp});class hy extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new lh[s.type]().fromJSON(s))}return this}}class hh extends hy{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Op(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new kp(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Fp(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Bp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new $h(e,t,n,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Bo extends Ze{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=qt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,d=new I,u=new ie,f=new I,g=new I,x=new I;let p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=t;_++){const v=n+_*h*s,b=Math.sin(v),A=Math.cos(v);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*b,d.y=e[M].y,d.z=e[M].x*A,a.push(d.x,d.y,d.z),u.x=_/t,u.y=M/(e.length-1),o.push(u.x,u.y);const S=c[3*M+0]*b,E=c[3*M+1],w=c[3*M+0]*A;l.push(S,E,w)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){const b=v+_*e.length,A=b,M=b+e.length,S=b+e.length+1,E=b+1;r.push(A,M,E),r.push(S,E,M)}this.setIndex(r),this.setAttribute("position",new Ge(a,3)),this.setAttribute("uv",new Ge(o,2)),this.setAttribute("normal",new Ge(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.points,e.segments,e.phiStart,e.phiLength)}}class ic extends Ze{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new I,h=new ie;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(o,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class kn extends Ze{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const x=[],p=n/2;let m=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ge(d,3)),this.setAttribute("normal",new Ge(u,3)),this.setAttribute("uv",new Ge(f,2));function _(){const b=new I,A=new I;let M=0;const S=(t-e)/n;for(let E=0;E<=r;E++){const w=[],y=E/r,P=y*(t-e)+e;for(let F=0;F<=s;F++){const O=F/s,U=O*c+o,G=Math.sin(U),k=Math.cos(U);A.x=P*G,A.y=-y*n+p,A.z=P*k,d.push(A.x,A.y,A.z),b.set(G,S,k).normalize(),u.push(b.x,b.y,b.z),f.push(O,1-y),w.push(g++)}x.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){const y=x[w][E],P=x[w+1][E],F=x[w+1][E+1],O=x[w][E+1];(e>0||w!==0)&&(h.push(y,P,O),M+=3),(t>0||w!==r-1)&&(h.push(P,F,O),M+=3)}l.addGroup(m,M,0),m+=M}function v(b){const A=g,M=new ie,S=new I;let E=0;const w=b===!0?e:t,y=b===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*y,0),u.push(0,y,0),f.push(.5,.5),g++;const P=g;for(let F=0;F<=s;F++){const U=F/s*c+o,G=Math.cos(U),k=Math.sin(U);S.x=w*k,S.y=p*y,S.z=w*G,d.push(S.x,S.y,S.z),u.push(0,y,0),M.x=G*.5+.5,M.y=k*.5*y+.5,f.push(M.x,M.y),g++}for(let F=0;F<s;F++){const O=A+F,U=P+F;b===!0?h.push(U,U+1,O):h.push(U+1,U,O),E+=3}l.addGroup(m,E,b===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sc extends kn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new sc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Zh extends Ze{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const v=new I,b=new I,A=new I;for(let M=0;M<t.length;M+=3)f(t[M+0],v),f(t[M+1],b),f(t[M+2],A),c(v,b,A,_)}function c(_,v,b,A){const M=A+1,S=[];for(let E=0;E<=M;E++){S[E]=[];const w=_.clone().lerp(b,E/M),y=v.clone().lerp(b,E/M),P=M-E;for(let F=0;F<=P;F++)F===0&&E===M?S[E][F]=w:S[E][F]=w.clone().lerp(y,F/P)}for(let E=0;E<M;E++)for(let w=0;w<2*(M-E)-1;w++){const y=Math.floor(w/2);w%2===0?(u(S[E][y+1]),u(S[E+1][y]),u(S[E][y])):(u(S[E][y+1]),u(S[E+1][y+1]),u(S[E+1][y]))}}function l(_){const v=new I;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(_),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){const _=new I;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];const b=p(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;a.push(b,1-A)}g(),d()}function d(){for(let _=0;_<a.length;_+=6){const v=a[_+0],b=a[_+2],A=a[_+4],M=Math.max(v,b,A),S=Math.min(v,b,A);M>.9&&S<.1&&(v<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,v){const b=_*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function g(){const _=new I,v=new I,b=new I,A=new I,M=new ie,S=new ie,E=new ie;for(let w=0,y=0;w<r.length;w+=9,y+=6){_.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),b.set(r[w+6],r[w+7],r[w+8]),M.set(a[y+0],a[y+1]),S.set(a[y+2],a[y+3]),E.set(a[y+4],a[y+5]),A.copy(_).add(v).add(b).divideScalar(3);const P=p(A);x(M,y+0,_,P),x(S,y+2,v,P),x(E,y+4,b,P)}}function x(_,v,b,A){A<0&&_.x===1&&(a[v]=_.x-1),b.x===0&&b.z===0&&(a[v]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zh(e.vertices,e.indices,e.radius,e.details)}}class Ei extends hh{constructor(e){super(e),this.uuid=Fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new hh().fromJSON(s))}return this}}const uy={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=zp(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,u,f;if(n&&(r=gy(i,e,r,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)d=i[g],u=i[g+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return ga(r,a,t,o,c,f,0),a}};function zp(i,e,t,n,s){let r,a;if(s===Ty(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Ld(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Ld(r,i[r],i[r+1],a);return a&&rc(a,a.next)&&(va(a),a=a.next),a}function xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rc(t,t.next)||kt(t.prev,t,t.next)===0)){if(va(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ga(i,e,t,n,s,r,a){if(!i)return;!a&&r&&yy(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?fy(i,n,s,r):dy(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),va(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=py(xs(i),e,t),ga(i,e,t,n,s,r,2)):a===2&&my(i,e,t,n,s,r):ga(xs(i),e,t,n,s,r,1);break}}}function dy(i){const e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&tr(s,o,r,c,a,l,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fy(i,e,t,n){const s=i.prev,r=i,a=i.next;if(kt(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,x=o>c?o>l?o:l:c>l?c:l,p=h>d?h>u?h:u:d>u?d:u,m=uh(f,g,e,t,n),_=uh(x,p,e,t,n);let v=i.prevZ,b=i.nextZ;for(;v&&v.z>=m&&b&&b.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&tr(o,h,c,d,l,u,v.x,v.y)&&kt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&tr(o,h,c,d,l,u,b.x,b.y)&&kt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&tr(o,h,c,d,l,u,v.x,v.y)&&kt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&tr(o,h,c,d,l,u,b.x,b.y)&&kt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function py(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!rc(s,r)&&Gp(s,n,n.next,r)&&ba(s,r)&&ba(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),va(n),va(n.next),n=i=r),n=n.next}while(n!==i);return xs(n)}function my(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sy(a,o)){let c=Hp(a,o);a=xs(a,a.next),c=xs(c,c.next),ga(a,e,t,n,s,r,0),ga(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function gy(i,e,t,n){const s=[];let r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=zp(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(wy(l));for(s.sort(by),r=0;r<s.length;r++)t=vy(s[r],t);return t}function by(i,e){return i.x-e.x}function vy(i,e){const t=xy(i,e);if(!t)return e;const n=Hp(t,i);return xs(n,n.next),xs(t,t.next)}function xy(i,e){let t=e,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>n&&(n=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,d;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&tr(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),ba(t,i)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&_y(s,t)))&&(s=t,h=d)),t=t.next;while(t!==o);return s}function _y(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function yy(i,e,t,n){let s=i;do s.z===0&&(s.z=uh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,My(s)}function My(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function uh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function wy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function tr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Sy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ay(i,e)&&(ba(i,e)&&ba(e,i)&&Ey(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||rc(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rc(i,e){return i.x===e.x&&i.y===e.y}function Gp(i,e,t,n){const s=ao(kt(i,e,t)),r=ao(kt(i,e,n)),a=ao(kt(t,n,i)),o=ao(kt(t,n,e));return!!(s!==r&&a!==o||s===0&&ro(i,t,e)||r===0&&ro(i,n,e)||a===0&&ro(t,i,n)||o===0&&ro(t,e,n))}function ro(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ao(i){return i>0?1:i<0?-1:0}function Ay(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ba(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function Ey(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Hp(i,e){const t=new dh(i.i,i.x,i.y),n=new dh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ld(i,e,t,n){const s=new dh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function dh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ty(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class $i{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return $i.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Id(e),Dd(n,e);let a=e.length;t.forEach(Id);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Dd(n,t[c]);const o=uy.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Id(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Aa extends Ze{constructor(e=new Ei([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new Ge(s,3)),this.setAttribute("uv",new Ge(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Ry;let v,b=!1,A,M,S,E;m&&(v=m.getSpacedPoints(h),b=!0,u=!1,A=m.computeFrenetFrames(h,!1),M=new I,S=new I,E=new I),u||(p=0,f=0,g=0,x=0);const w=o.extractPoints(l);let y=w.shape;const P=w.holes;if(!$i.isClockWise(y)){y=y.reverse();for(let q=0,ae=P.length;q<ae;q++){const N=P[q];$i.isClockWise(N)&&(P[q]=N.reverse())}}const O=$i.triangulateShape(y,P),U=y;for(let q=0,ae=P.length;q<ae;q++){const N=P[q];y=y.concat(N)}function G(q,ae,N){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(ae,N)}const k=y.length,C=O.length;function D(q,ae,N){let Ce,he,ye;const pe=q.x-ae.x,Le=q.y-ae.y,Ee=N.x-q.x,L=N.y-q.y,T=pe*pe+Le*Le,X=pe*L-Le*Ee;if(Math.abs(X)>Number.EPSILON){const re=Math.sqrt(T),fe=Math.sqrt(Ee*Ee+L*L),oe=ae.x-Le/re,Fe=ae.y+pe/re,we=N.x-L/fe,ee=N.y+Ee/fe,Ne=((we-oe)*L-(ee-Fe)*Ee)/(pe*L-Le*Ee);Ce=oe+pe*Ne-q.x,he=Fe+Le*Ne-q.y;const te=Ce*Ce+he*he;if(te<=2)return new ie(Ce,he);ye=Math.sqrt(te/2)}else{let re=!1;pe>Number.EPSILON?Ee>Number.EPSILON&&(re=!0):pe<-Number.EPSILON?Ee<-Number.EPSILON&&(re=!0):Math.sign(Le)===Math.sign(L)&&(re=!0),re?(Ce=-Le,he=pe,ye=Math.sqrt(T)):(Ce=pe,he=Le,ye=Math.sqrt(T/2))}return new ie(Ce/ye,he/ye)}const W=[];for(let q=0,ae=U.length,N=ae-1,Ce=q+1;q<ae;q++,N++,Ce++)N===ae&&(N=0),Ce===ae&&(Ce=0),W[q]=D(U[q],U[N],U[Ce]);const Q=[];let K,ge=W.concat();for(let q=0,ae=P.length;q<ae;q++){const N=P[q];K=[];for(let Ce=0,he=N.length,ye=he-1,pe=Ce+1;Ce<he;Ce++,ye++,pe++)ye===he&&(ye=0),pe===he&&(pe=0),K[Ce]=D(N[Ce],N[ye],N[pe]);Q.push(K),ge=ge.concat(K)}for(let q=0;q<p;q++){const ae=q/p,N=f*Math.cos(ae*Math.PI/2),Ce=g*Math.sin(ae*Math.PI/2)+x;for(let he=0,ye=U.length;he<ye;he++){const pe=G(U[he],W[he],Ce);J(pe.x,pe.y,-N)}for(let he=0,ye=P.length;he<ye;he++){const pe=P[he];K=Q[he];for(let Le=0,Ee=pe.length;Le<Ee;Le++){const L=G(pe[Le],K[Le],Ce);J(L.x,L.y,-N)}}}const le=g+x;for(let q=0;q<k;q++){const ae=u?G(y[q],ge[q],le):y[q];b?(S.copy(A.normals[0]).multiplyScalar(ae.x),M.copy(A.binormals[0]).multiplyScalar(ae.y),E.copy(v[0]).add(S).add(M),J(E.x,E.y,E.z)):J(ae.x,ae.y,0)}for(let q=1;q<=h;q++)for(let ae=0;ae<k;ae++){const N=u?G(y[ae],ge[ae],le):y[ae];b?(S.copy(A.normals[q]).multiplyScalar(N.x),M.copy(A.binormals[q]).multiplyScalar(N.y),E.copy(v[q]).add(S).add(M),J(E.x,E.y,E.z)):J(N.x,N.y,d/h*q)}for(let q=p-1;q>=0;q--){const ae=q/p,N=f*Math.cos(ae*Math.PI/2),Ce=g*Math.sin(ae*Math.PI/2)+x;for(let he=0,ye=U.length;he<ye;he++){const pe=G(U[he],W[he],Ce);J(pe.x,pe.y,d+N)}for(let he=0,ye=P.length;he<ye;he++){const pe=P[he];K=Q[he];for(let Le=0,Ee=pe.length;Le<Ee;Le++){const L=G(pe[Le],K[Le],Ce);b?J(L.x,L.y+v[h-1].y,v[h-1].x+N):J(L.x,L.y,d+N)}}}j(),se();function j(){const q=s.length/3;if(u){let ae=0,N=k*ae;for(let Ce=0;Ce<C;Ce++){const he=O[Ce];de(he[2]+N,he[1]+N,he[0]+N)}ae=h+p*2,N=k*ae;for(let Ce=0;Ce<C;Ce++){const he=O[Ce];de(he[0]+N,he[1]+N,he[2]+N)}}else{for(let ae=0;ae<C;ae++){const N=O[ae];de(N[2],N[1],N[0])}for(let ae=0;ae<C;ae++){const N=O[ae];de(N[0]+k*h,N[1]+k*h,N[2]+k*h)}}n.addGroup(q,s.length/3-q,0)}function se(){const q=s.length/3;let ae=0;Y(U,ae),ae+=U.length;for(let N=0,Ce=P.length;N<Ce;N++){const he=P[N];Y(he,ae),ae+=he.length}n.addGroup(q,s.length/3-q,1)}function Y(q,ae){let N=q.length;for(;--N>=0;){const Ce=N;let he=N-1;he<0&&(he=q.length-1);for(let ye=0,pe=h+p*2;ye<pe;ye++){const Le=k*ye,Ee=k*(ye+1),L=ae+Ce+Le,T=ae+he+Le,X=ae+he+Ee,re=ae+Ce+Ee;me(L,T,X,re)}}}function J(q,ae,N){c.push(q),c.push(ae),c.push(N)}function de(q,ae,N){ve(q),ve(ae),ve(N);const Ce=s.length/3,he=_.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);De(he[0]),De(he[1]),De(he[2])}function me(q,ae,N,Ce){ve(q),ve(ae),ve(Ce),ve(ae),ve(N),ve(Ce);const he=s.length/3,ye=_.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);De(ye[0]),De(ye[1]),De(ye[3]),De(ye[1]),De(ye[2]),De(ye[3])}function ve(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function De(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cy(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new lh[s.type]().fromJSON(s)),new Aa(n,e.options)}}const Ry={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ie(r,a),new ie(o,c),new ie(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ie(a,1-c),new ie(l,1-d),new ie(u,1-g),new ie(x,1-m)]:[new ie(o,1-c),new ie(h,1-d),new ie(f,1-g),new ie(p,1-m)]}};function Cy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Qh extends Zh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Qh(e.radius,e.detail)}}class mr extends Ze{constructor(e=new Ei([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ge(s,3)),this.setAttribute("normal",new Ge(r,3)),this.setAttribute("uv",new Ge(a,2));function l(h){const d=s.length/3,u=h.extractPoints(t);let f=u.shape;const g=u.holes;$i.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const _=g[p];$i.isClockWise(_)===!0&&(g[p]=_.reverse())}const x=$i.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const _=g[p];f=f.concat(_)}for(let p=0,m=f.length;p<m;p++){const _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,m=x.length;p<m;p++){const _=x[p],v=_[0]+d,b=_[1]+d,A=_[2]+d;n.push(v,b,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Py(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new mr(n,e.curveSegments)}}function Py(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class xa extends Ze{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new I,u=new I,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const _=[],v=m/n;let b=0;m===0&&a===0?b=.5/t:m===n&&c===Math.PI&&(b=-.5/t);for(let A=0;A<=t;A++){const M=A/t;d.x=-e*Math.cos(s+M*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(s+M*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(M+b,1-v),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){const v=h[m][_+1],b=h[m][_],A=h[m+1][_],M=h[m+1][_+1];(m!==0||a>0)&&f.push(v,b,M),(m!==n-1||c<Math.PI)&&f.push(b,A,M)}this.setIndex(f),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ly extends Zt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Pt extends Yn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pp,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ri extends Pt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function oo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Iy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dy(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Nd(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Vp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Ea{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ny extends Ea{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xu:r=e,o=2*t-n;break;case _u:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xu:a=e,c=2*n-t;break;case _u:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-f)*p+(1.5+f)*x+.5*g,b=f*p-f*x;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+_*a[l+A]+v*a[c+A]+b*a[d+A];return r}}class Uy extends Ea{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}}class Fy extends Ea{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ai{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oo(t,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oo(e.times,Array),values:oo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ny(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ua:t=this.InterpolantFactoryMethodDiscrete;break;case da:t=this.InterpolantFactoryMethodLinear;break;case fc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Iy(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{const d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){const x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=da;class Ar extends ai{constructor(e,t,n){super(e,t,n)}}Ar.prototype.ValueTypeName="bool";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=ua;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;class Wp extends ai{}Wp.prototype.ValueTypeName="color";class gr extends ai{}gr.prototype.ValueTypeName="number";class Oy extends Ea{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let h=l+o;l!==h;l+=4)bn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class br extends ai{InterpolantFactoryMethodLinear(e){return new Oy(this.times,this.values,this.getValueSize(),e)}}br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;class Er extends ai{constructor(e,t,n){super(e,t,n)}}Er.prototype.ValueTypeName="string";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=ua;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;class vr extends ai{}vr.prototype.ValueTypeName="vector";class ky{constructor(e="",t=-1,n=[],s=og){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Fn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(zy(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=Dy(c);c=Nd(c,1,h),l=Nd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new gr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const d=h[1];let u=s[d];u||(s[d]=u=[]),u.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,g,x){if(f.length!==0){const p=[],m=[];Vp(f,p,m,g),p.length!==0&&x.push(new d(u,p,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let x=0;x<u[g].morphTargets.length;x++)f[u[g].morphTargets[x]]=-1;for(const x in f){const p=[],m=[];for(let _=0;_!==u[g].morphTargets.length;++_){const v=u[g];p.push(v.time),m.push(v.morphTarget===x?1:0)}s.push(new gr(".morphTargetInfluence["+x+"]",p,m))}c=f.length*a}else{const f=".bones["+t[d].name+"]";n(vr,f+".position",u,"pos",s),n(br,f+".quaternion",u,"rot",s),n(vr,f+".scale",u,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function By(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gr;case"vector":case"vector2":case"vector3":case"vector4":return vr;case"color":return Wp;case"quaternion":return br;case"bool":case"boolean":return Ar;case"string":return Er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function zy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=By(i.type);if(i.times===void 0){const t=[],n=[];Vp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Xi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Gy{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Hy=new Gy;class Tr{constructor(e){this.manager=e!==void 0?e:Hy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";const fi={};class Vy extends Error{constructor(e,t){super(e),this.response=t}}class jp extends Tr{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Xi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:s});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=fi[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let x=0;const p=new ReadableStream({start(m){_();function _(){d.read().then(({done:v,value:b})=>{if(v)m.close();else{x+=b.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let M=0,S=h.length;M<S;M++){const E=h[M];E.onProgress&&E.onProgress(A)}m.enqueue(b),_()}},v=>{m.error(v)})}}});return new Response(p)}else throw new Vy(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Xi.add(e,l);const h=fi[e];delete fi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=fi[e];if(h===void 0)throw this.manager.itemError(e),l;delete fi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Wy extends Tr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Xi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=fa("img");function c(){h(),Xi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class jy extends Tr{constructor(e){super(e)}load(e,t,n,s){const r=new Yt,a=new Wy(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class ac extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Xy extends ac{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Yc=new Xe,Ud=new I,Fd=new I;class eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vh,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ud),Fd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fd),t.updateMatrixWorld(),Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class qy extends eu{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Yy extends ac{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new qy}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Od=new Xe,Wr=new I,Kc=new I;class Ky extends eu{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Wr),Kc.copy(n.position),Kc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Kc),n.updateMatrixWorld(),s.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Od.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Od)}}class $y extends ac{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ky}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Jy extends eu{constructor(){super(new tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xp extends ac{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new Jy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sa{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Zy extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Qy extends Tr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Xi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Xi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Xi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Xi.add(e,c),r.manager.itemStart(e)}}class eM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=kd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function kd(){return performance.now()}const tu="\\[\\]\\.:\\/",tM=new RegExp("["+tu+"]","g"),nu="[^"+tu+"]",nM="[^"+tu.replace("\\.","")+"]",iM=/((?:WC+[\/:])*)/.source.replace("WC",nu),sM=/(WCOD+)?/.source.replace("WCOD",nM),rM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),aM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),oM=new RegExp("^"+iM+sM+rM+aM+"$"),cM=["material","materials","bones","map"];class lM{constructor(e,t,n){const s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Tt{constructor(e,t,n){this.path=t,this.parsedPath=n||Tt.parseTrackName(t),this.node=Tt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Tt.Composite(e,t,n):new Tt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tM,"")}static parseTrackName(e){const t=oM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);cM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Tt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Tt.Composite=lM;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Bd=new Xe;class hM{constructor(e,t,n=0,s=1/0){this.ray=new Sa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Hh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bd),this}intersectObject(e,t=!0,n=[]){return fh(e,this,n,t),n.sort(zd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fh(e[s],this,n,t);return n.sort(zd),n}}function zd(i,e){return i.distance-e.distance}function fh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)fh(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);function uM(i,e=45){if(i.length<3)return i;const t=[i[0]];for(let n=1;n<i.length-1;n++){const[s,r,a]=[i[n-1],i[n],i[n+1]],o=Math.hypot(r[0]-s[0],r[1]-s[1]),c=Math.hypot(a[0]-r[0],a[1]-r[1]);if(o<.5||c<.5){t.push(r);continue}const l=[(r[0]-s[0])/o,(r[1]-s[1])/o],h=[(a[0]-r[0])/c,(a[1]-r[1])/c],d=Math.acos(Math.max(-1,Math.min(1,l[0]*h[0]+l[1]*h[1])));if(d<4*Math.PI/180){t.push(r);continue}const u=Math.min(e*Math.tan(d/2),.45*o,.45*c),f=[r[0]-l[0]*u,r[1]-l[1]*u],g=[r[0]+h[0]*u,r[1]+h[1]*u],x=Math.max(3,Math.ceil(d/(6*Math.PI/180)));for(let p=0;p<=x;p++){const m=p/x,_=(1-m)**2,v=2*m*(1-m),b=m*m;t.push([_*f[0]+v*r[0]+b*g[0],_*f[1]+v*r[1]+b*g[1]])}}return t.push(i[i.length-1]),t}function ti(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ze;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const d=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=Gd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);const g=Gd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Gd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new rt(a,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){const x=h.getComponent(u,g);o.setComponent(u+d,g,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Hd(i,e){if(e===cg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ih||e===fp){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===ih)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const dM=`
// Anti-aliased bands: 1 inside [a, b] of x, with edges about a pixel soft (fwidth); and the same for a repeating band
// [a, b] of each period of x (x in periods), fading to its share of the period where the periods get finer than pixels.
// How much of a pattern this fine (cycles a metre) to keep here: all where it's several pixels across, none where it's
// finer than a pixel (it'd sparkle as the view moves).
#define aaFine(freq) clamp(1.0 - 2.0*length(fwidth(vW.xz*(freq))), 0.0, 1.0)
float aaBand(float x, float a, float b){ float w = fwidth(x)*0.75 + 1e-4; return clamp((x - a)/w + 0.5, 0.0, 1.0) * clamp((b - x)/w + 0.5, 0.0, 1.0); }
float aaPeriodic(float x, float a, float b){ float w = fwidth(x)*0.75 + 1e-4, f = fract(x);
  float v = clamp((f - a)/w + 0.5, 0.0, 1.0) * clamp((b - f)/w + 0.5, 0.0, 1.0);
  return mix(v, b - a, clamp(fwidth(x)*5.0 - 1.0, 0.0, 1.0)); }   // evened out from 5 px a period, flat by 2.5 (finer waved: moiré)
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0.0, a=0.5; for(int k=0;k<5;k++){ s+=a*vnoise(p); p*=2.03; a*=0.5; } return s; }
`,qi={slabAngle:{value:0},night:{value:0},snow:{value:0},wet:{value:0}};function gi(i,e,t={}){const n={grass:.95,concrete:.85,asphalt:.9,paint:.7,building:.8,rubber:.9}[i],s=new Pt({color:e,roughness:n,metalness:0,...t});return s.onBeforeCompile=r=>{r.uniforms.slabAngle=qi.slabAngle,r.uniforms.night=qi.night,r.uniforms.snow=qi.snow,r.uniforms.wet=qi.wet,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vNw;`+(i==="paint"?`
attribute vec2 across; varying vec2 vAcross;`:"")).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vW = (modelMatrix * vec4(transformed,1.0)).xyz;
#ifdef USE_INSTANCING
vW = (modelMatrix * instanceMatrix * vec4(transformed,1.0)).xyz;
#endif
vNw = normalize(mat3(modelMatrix) * objectNormal);`+(i==="paint"?`
vAcross = across;`:"")),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vNw; uniform float slabAngle; uniform float night; uniform float snow; uniform float wet;${i==="paint"?" varying vec2 vAcross;":""}
${dM}`).replace("#include <color_fragment>",`#include <color_fragment>
${fM(i)}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${i==="building"?pM:""}`)},s.customProgramCacheKey=()=>i+(t.polygonOffset?"o":""),s}function fM(i){const e=`
    float ca = cos(slabAngle), sa = sin(slabAngle);
    vec2 g = vec2(ca*vW.x - sa*vW.z, sa*vW.x + ca*vW.z);`;switch(i){case"grass":return`
      // (A fine pattern's noise only where it shows: mix(0.5, x, 0.0) is 0.5 whatever x is, and these were most of the
      // ground's shading, painted layer over layer.)
      float fd = aaFine(0.6), n = fbm(vW.xz*0.05), d = fd > 0.0 ? mix(0.5, fbm(vW.xz*0.6), fd) : 0.5, s = vnoise(vW.xz*0.012);
      diffuseColor.rgb *= 0.86 + 0.2*n + 0.1*d;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*vec3(1.06,1.02,0.86), 0.6*smoothstep(0.5,0.85,s)); // drier patches
      // Snow on the ground (0..1, from its depth): patchy when thin (the grass showing through where it's drifted
      // off), whole when deep; a little blue in it, and the noise's unevenness.
      if (snow > 0.0) { float lie = smoothstep(1.0 - snow*1.25, 1.15 - snow*1.25, 0.35*n + 0.65*vnoise(vW.xz*0.08) - 0.1*d);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.89, 0.94)*(0.94 + 0.08*n), lie); }`;case"concrete":return`${e}
      // Joints and each slab's tone fade to their average where slabs get small on screen (they sparkled as static).
      vec2 cell = g/vec2(7.5, 6.0); vec2 f = abs(fract(cell)-0.5); float fw = length(fwidth(cell));
      float joint = (1.0 - smoothstep(0.0, 0.012 + fw, 0.5 - max(f.x*1.0, f.y*1.0))) * clamp(1.0 - fw*6.0, 0.0, 1.0);
      float slabTone = mix(h21(floor(cell))*0.08, 0.04, clamp(fw*4.0, 0.0, 1.0));
      float stain = fbm(vW.xz*0.08);
      diffuseColor.rgb *= (0.93 + slabTone) * (0.86 + 0.22*stain) * (1.0 - 0.35*joint);
      diffuseColor.rgb *= 1.0 - 0.3*wet;   // wet: darker`;case"asphalt":return`
      float fa = aaFine(3.0);
      diffuseColor.rgb *= 0.85 + 0.25*fbm(vW.xz*0.15) + 0.08*(fa > 0.0 ? mix(0.5, vnoise(vW.xz*3.0), fa) : 0.5);
      diffuseColor.rgb *= 1.0 - 0.35*wet;   // wet: darker`;case"rubber":return`
      diffuseColor.a *= smoothstep(0.25, 0.75, fbm(vW.xz*vec2(0.04,0.3)));`;case"paint":return`
      float fp = aaFine(0.7);
      diffuseColor.rgb *= 0.82 + 0.25*(fp > 0.0 ? mix(0.5, fbm(vW.xz*0.7), fp) : 0.5);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5), 0.25*smoothstep(0.55,0.8,fbm(vW.xz*0.25))); // worn
      // A line thinner than ~1.5 px across on screen (far, or seen edge-on) is drawn only as strong as the share of a
      // pixel it covers (antialiasing by coverage): full strength, it caught and missed pixels as the view turned (shimmer
      // while following a plane); now what flickers is faint.
      if (vAcross.y > 0.0) { float px = vAcross.y / max(fwidth(vAcross.x), 1e-4); diffuseColor.rgb = mix(vec3(0.66, 0.66, 0.63) * 0.9, diffuseColor.rgb, clamp(px / 1.5, 0.15, 1.0)); }`;case"building":return`
      // The app's building kinds (tailspot SkyCanvas+Buildings.swift, D363/D365/D419; sizes from HorizonTuning.Staged):
      // 0 other, 1 terminal, 2 hangar, 3 garage, 4 office, 5 firehouse, 6 canopy.
      int kind = int(vKind + 0.5);
      bool wall = abs(vNw.y) < 0.5;
      float y = vW.y - vBaseY, H = vTopY - vBaseY;
      vec2 t = normalize(vec2(-vNw.z, vNw.x)); float u = dot(vW.xz, t);
      bGlass = 0.0; bLit = 0.0; bMetal = 0.0;
      if (wall && kind != 6) {
        float fw = clamp(1.0 - 3.0*length(fwidth(vec2(u, vW.y)*0.25)), 0.0, 1.0);
        diffuseColor.rgb *= 0.99 + (fw > 0.0 ? fw*0.1*(fbm(vec2(u, vW.y)*0.25) - 0.5) : 0.0);
        // Every line is drawn with an edge about a pixel soft at any distance (fwidth), and a pattern finer than its pixels
        // fades to its average: hard steps broke into crawling dashes when the view moved (the "tearing" tracking a plane).
        float fascia = aaBand(y, H - 0.9, H - 0.15);
        if (kind == 1) {                                               // terminal: the app's glass on its grid (D430)
          // Rows at fixed heights over the ground (the wall's foot, vWall.y): a storey every 4.5 m above the apron's
          // level, glass 0.6 m over each floor to 0.9 m under the next, cut under the fascia, a row under 1 m left out;
          // in 9 m bays on the building's grid (vWall.x, stage.ts terminalGrid) with a 0.8 m column on each grid line,
          // 70% lit warm at night by bay, storey and run (vWall.z). Pieces of one building put theirs level and in line.
          float z = vW.y - vWall.y, k = floor(z/4.5), lo = k*4.5 + 0.6, hi = min(k*4.5 + 3.6, vTopY - vWall.y - 0.9);
          float g = step(1.0, k) * step(1.0, hi - lo) * aaBand(z, lo, hi) * aaPeriodic(vWall.x/9.0, 0.4/9.0, 1.0 - 0.4/9.0);
          bGlass = g; bLit = mix(0.7, step(0.3, h21(vec2(floor(vWall.x/9.0) + 37.0*k, vWall.z*0.37 + 1.0))), clamp(2.0 - 5.0*fwidth(vWall.x/9.0), 0.0, 1.0)) * g;
        } else if (kind == 3) {                                       // garage: the app's open decks (D363)
          // A level every 3.4 m: the dark open storey between a 1.1 m spandrel and the 0.35 m slab over it, only whole
          // storeys under the top 0.3 m; the wall's paint 55% toward black by day, lit cool white at night (LED lamps).
          float top = (floor((H + 0.05)/3.4) - 1.0)*3.4;   // the highest storey that fits
          float deck = aaPeriodic(y/3.4, 1.1/3.4, (3.4 - 0.35)/3.4) * aaBand(y, 0.0, top + 3.4 - 0.35);
          diffuseColor.rgb *= mix(1.0, 0.45, deck); bLit = -deck;
        } else if (kind == 2) {                                       // hangar: ribbed metal; on its front the door and high windows
          bMetal = 1.0;
          diffuseColor.rgb *= 0.92 + 0.08*aaPeriodic(u/0.9, 0.5, 1.0);
          // The app's hangarDoor (front wall only, 25 m+): a door over the middle 80% of the wall, 72% of its height, 22%
          // darker, its leaves' seams 8 m apart; a strip of high windows (78–90% up) in 9 m bays, lit at night.
          if (vWall.z > 0.5 && vWall.y > 25.0) {
            float s = vWall.x, L = vWall.y, s0 = 0.1*L, leaf = 0.8*L / max(floor(0.8*L/8.0), 1.0);
            float door = aaBand(s, s0, L - s0) * aaBand(y, -1.0, H*0.72);
            float seam = aaPeriodic((s - s0)/leaf + 0.01, 0.0, 0.02) * aaBand(s, s0 + 1.0, L - s0 - 1.0);
            diffuseColor.rgb *= mix(1.0, 0.78*(1.0 - 0.25*seam), door);
            float g = aaBand(y, H*0.78, H*0.9) * bays(s, L, 9.0); bGlass = g; bLit = litShare(s, L, 9.0, 0.7, 0.0) * g;
          }
        } else if (kind == 5) {                                       // firehouse: brick; on its front the bay doors
          diffuseColor.rgb *= 0.9 + 0.12*aaPeriodic(vW.y/0.3 + 0.5*step(0.5, fract(u/0.6)), 0.5, 1.0);
          // The app's bayDoors (front wall only): up to six 4 m doors 4.5 m tall, 1.4 m apart, centred; its pale grey, and a
          // row of windows across each (55–75% of the door's height), lit at night.
          if (vWall.z > 0.5) {
            float L = vWall.y, n = min(floor((L - 1.4)/5.4), 6.0), s = vWall.x - (L - n*5.4 + 1.4)*0.5;
            float door = aaPeriodic(s/5.4, 0.0, 4.0/5.4) * aaBand(s, 0.0, n*5.4 - 1.4) * aaBand(y, -1.0, 4.5);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.507, 0.507, 0.477), door);   // sRGB (0.74, 0.74, 0.72)
            float g = door * aaBand(y, 4.5*0.55, 4.5*0.75); bGlass = g; bLit = g;
          }
        } else if (kind == 4 && vWall.y > 0.0) {                      // a stage's office: the app's window rows
          // A row a floor (3.7 m), its windows 1.0–2.3 m up, in whole ~6 m bays per wall, 40% lit at night; as the app,
          // whether or not the map calls its walls plain.
          float g = aaPeriodic(y/3.7, 1.0/3.7, 2.3/3.7) * aaBand(y, 0.0, floor(H/3.7)*3.7) * bays(vWall.x, vWall.y, 6.0);
          bGlass = g; bLit = litShare(vWall.x, vWall.y, 6.0, 0.4, floor(y/3.7)) * g;
        } else if (vPlain < 0.5 && (kind == 4 || H >= 7.0)) {           // the skyline's offices and taller sheds: rows of windows
          float g = aaPeriodic((y - 0.6)/3.8, 0.35, 0.8) * aaPeriodic(u/2.6, 0.12, 0.88) * aaBand(y, 1.5, H - 1.2);
          // Which windows are lit: each one on or off up close, but where a window is finer than a pixel (downtown, 16 km
          // off) a faint even glow (as if a fifth were lit): per-window on/off there sparkled and waved as the view moved.
          bGlass = g; bLit = mix(0.2, step(0.75, h21(vec2(floor(u/2.6), floor((y-0.6)/3.8)) + vBaseY)), clamp(2.0 - 5.0*length(fwidth(vec2(u/2.6, y/3.8))), 0.0, 1.0)) * g;
        }
        diffuseColor.rgb *= mix(1.0, 0.82, fascia);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.15, 0.19), bGlass);   // the app's glass grey with a little sky
        diffuseColor.rgb *= mix(0.78, 1.0, smoothstep(0.0, 3.0, y));   // grime near the ground
      } else if (!wall) {
        // Gravel roofs, canopy sheets: the gravel's grain only where it's bigger than a pixel (seen edge-on from about
        // their height it sparkled as a line of dots along the roof's edge).
        float grain = clamp(1.0 - 3.0*length(fwidth(vW.xz*0.3)), 0.0, 1.0);
        diffuseColor.rgb *= (kind == 6 ? 0.95 : 0.62) * (1.0 + (grain > 0.0 ? grain*0.24*(fbm(vW.xz*0.3) - 0.5) : 0.0));
        // A stage's flat roof within 250 m (the app's roofFinish, D410): its membrane's seams every 3 m along its longest
        // edge (vWall: that edge's angle and where its line lies across, stage.ts prism), faint, gone where finer than a pixel.
        if (vWall.z < -0.5 && length(vW.xz - cameraPosition.xz) < 250.0) {
          vec2 across = vec2(-sin(vWall.x), cos(vWall.x)); float sm = dot(vec2(vW.x, -vW.z), across) - vWall.y;
          diffuseColor.rgb *= 1.0 - 0.12 * aaPeriodic(sm/3.0, 0.0, 0.03/3.0) * aaFine(1.0/3.0) * smoothstep(250.0, 200.0, length(vW.xz - cameraPosition.xz));
        }
        if (snow > 0.0 && vNw.y > 0.9) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.89, 0.94), smoothstep(0.0, 0.6, snow) * (0.85 + 0.15*fbm(vW.xz*0.2)));   // snow on the flat roofs
      }`}}const pM=`
  totalEmissiveRadiance += night * (max(bLit, 0.0) * vec3(1.0, 0.787, 0.479) * 0.45 + max(-bLit, 0.0) * vec3(0.71, 0.79, 1.0) * 0.3);`,mM=`
float bays(float s, float L, float bayM){ float bw = L / max(floor(L/bayM), 1.0), c = min(0.8/L, 0.2)*0.5*L/bw;
  return aaPeriodic(s/bw, c, 1.0 - c); }
float litShare(float s, float L, float bayM, float share, float row){ float bw = L / max(floor(L/bayM), 1.0);
  return mix(share, step(1.0 - share, h21(vec2(floor(s/bw) + 37.0*row, L*0.37 + vBaseY))), clamp(2.0 - 5.0*fwidth(s/bw), 0.0, 1.0)); }
`;function qp(){const i=gi("building",16777215,{vertexColors:!0}),e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e(t,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 bldA; attribute vec3 bldW; varying float vBaseY; varying float vTopY; varying float vKind; varying float vPlain; varying vec3 vWall;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBaseY = bldA.x; vTopY = bldA.y; vKind = bldA.z; vPlain = bldA.w; vWall = bldW;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vBaseY; varying float vTopY; varying float vKind; varying float vPlain; varying vec3 vWall; float bGlass, bLit, bMetal;`).replace("void main() {",mM+`
void main() {`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(roughnessFactor, 0.5, bMetal), 0.22, bGlass);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(mix(metalnessFactor, 0.35, bMetal), 0.0, bGlass);`)},i.customProgramCacheKey=()=>"building6",i}function ni(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.8)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new Qi(i);return n.colorSpace=St,n}const as=(i,e,t)=>Math.min(Math.max((i-e)/(t-e),0),1);function gM(i){const[e,t,n]=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).format(i).split("-").map(Number);return Math.round((Date.UTC(e,t-1,n)-Date.UTC(e,0,1))/864e5)}function bM(i){const e=gM(i),t=as(e,115,140)*(1-as(e,285,305)),n=as(e,265,285),s=as(e,110,135)*(1-as(e,278,319)),r=as(e,115,135)*(1-as(e,145,170));return{leaf:t,autumn:n,grass:s,fresh:r}}const zo=new URLSearchParams(location.search),Vd=bM(zo.get("season")?new Date(`${zo.get("season")}T12:00:00-06:00`):new Date),vM=zo.get("snow")!=null?Number(zo.get("snow")):void 0;function xM(i){const e=i.paths;i.footpaths=e.filter(t=>!t.rgb).map(t=>({w:t.w,pts:t.pts})),i.paths=e.filter(t=>!!t.rgb)}function Ot(i,e,t){const n=i.ground,s=(e-n.x0)/n.cell,r=(t-n.y0)/n.cell;if(s<0||r<0||s>=n.w-1||r>=n.h-1)return 0;const a=Math.floor(s),o=Math.floor(r),c=s-a,l=r-o,h=(f,g)=>n.dm[g*n.w+f]/10,d=(h(a,o)*(1-c)+h(a+1,o)*c)*(1-l)+(h(a,o+1)*(1-c)+h(a+1,o+1)*c)*l,u=Math.min(s,r,n.w-1-s,n.h-1-r)/5;return u>=1?d:d*u*u*(3-2*u)}const Eo=-.9,os={apron:-.7,taxi:-.6,road:-.5,paint:-.4};function co(i,e){if(i.renderOrder=e,e>Eo)for(const t of[].concat(i.material??[]))t.depthTest=!1;return i}function _M(i){if(i.graded)return;i.graded=!0;const e=i.ground,t=e.dm.slice(),n=(h,d)=>t[d*e.w+h]/10,s=(h,d)=>{const u=Math.min(Math.max((h-e.x0)/e.cell,0),e.w-1.001),f=Math.min(Math.max((d-e.y0)/e.cell,0),e.h-1.001),g=Math.floor(u),x=Math.floor(f),p=u-g,m=f-x;return(n(g,x)*(1-p)+n(g+1,x)*p)*(1-m)+(n(g,x+1)*(1-p)+n(g+1,x+1)*p)*m},r=new Float64Array(e.w*e.h).fill(1/0),a=new Float64Array(e.w*e.h),o=new Float64Array(e.w*e.h),c=12,l=12;for(const h of[...i.roads,...i.routes]){const d=$p(h.pts,3),u=d.map(([v,b])=>s(v,b)),f=[0];for(let v=1;v<d.length;v++)f.push(f[v-1]+Math.hypot(d[v][0]-d[v-1][0],d[v][1]-d[v-1][1]));const g=u.map((v,b)=>{let A=0,M=0;for(let S=b;S>=0&&f[b]-f[S]<=l;S--)A+=u[S],M++;for(let S=b+1;S<d.length&&f[S]-f[b]<=l;S++)A+=u[S],M++;return A/M}),x=Yp(h)/2+e.cell,p=x+c,m=d.map(([v,b],A)=>{const M=d[Math.max(0,A-1)],S=d[Math.min(d.length-1,A+1)],E=Math.hypot(S[0]-M[0],S[1]-M[1])||1,w=-(S[1]-M[1])/E*(x+c/2),y=(S[0]-M[0])/E*(x+c/2),P=Math.max(0,Math.min(1,((s(v+w,b+y)+s(v-w,b-y))/2-g[A]-1.5)/1.5));return P*P*(3-2*P)}),_=m.map((v,b)=>{let A=0;for(let M=0;M<d.length;M++)Math.abs(f[M]-f[b])<=l&&(A=Math.max(A,m[M]));return A});for(let v=1;v<d.length;v++){const[b,A]=d[v-1],[M,S]=d[v],E=M-b,w=S-A,y=E*E+w*w||1,P=Math.max(0,Math.floor((Math.min(b,M)-p-e.x0)/e.cell)),F=Math.min(e.w-1,Math.ceil((Math.max(b,M)+p-e.x0)/e.cell)),O=Math.max(0,Math.floor((Math.min(A,S)-p-e.y0)/e.cell)),U=Math.min(e.h-1,Math.ceil((Math.max(A,S)+p-e.y0)/e.cell));for(let G=O;G<=U;G++)for(let k=P;k<=F;k++){const C=e.x0+k*e.cell,D=e.y0+G*e.cell,W=Math.max(0,Math.min(1,((C-b)*E+(D-A)*w)/y)),Q=Math.hypot(C-b-E*W,D-A-w*W),K=G*e.w+k;Q>=p||Q-x>=r[K]||(r[K]=Q-x,a[K]=g[v-1]+(g[v]-g[v-1])*W,o[K]=_[v-1]+(_[v]-_[v-1])*W)}}}for(let h=0;h<e.dm.length;h++)if(r[h]<c&&o[h]>0){const d=Math.max(0,r[h])/c,u=d*d*(3-2*d);e.dm[h]=t[h]-o[h]*Math.max(0,t[h]-(a[h]*(1-u)+t[h]/10*u)*10)}}const ph=(i,e,t,n=0)=>new I(e,Ot(i,e,t)+n,-t);function bi(i,e,t,n,s=0,r=6){const a=[],o=[],c=[],l=$p(e,r);for(let d=0;d<l.length;d++){const u=l[Math.max(0,d-1)],f=l[Math.min(l.length-1,d+1)];let g=f[0]-u[0],x=f[1]-u[1];const p=Math.hypot(g,x)||1;g/=p,x/=p;let m=1;if(d>0&&d<l.length-1){const M=l[d][0]-u[0],S=l[d][1]-u[1],E=f[0]-l[d][0],w=f[1]-l[d][1],y=Math.hypot(M,S)||1,P=Math.hypot(E,w)||1,F=Math.acos(Math.max(-1,Math.min(1,(M*E+S*w)/y/P)))/2;m=Math.min(2,1/Math.max(Math.cos(F),.5))}const[_,v]=l[d],b=-x*s,A=g*s;for(const M of[1,-1]){const S=ph(i,_+b-x*t/2*m*M,v+A+g*t/2*m*M,n);a.push(S.x,S.y,S.z),c.push(t/2*M,t)}if(d>0){const M=d*2;o.push(M-2,M-1,M,M-1,M+1,M)}}const h=new Ze;return h.setAttribute("position",new Ge(a,3)),h.setIndex(o),h.computeVertexNormals(),h.setAttribute("across",new Ge(c,2)),h}const Yp=i=>i.w??(i.oneway?3.5*Math.max(1,i.lanes):3.5*Math.max(2,i.lanes))+1;function yM(i){const n=Math.cos(3*Math.PI/180),s=Math.cos(6*Math.PI/180),r=64,a=[],o=new Map;for(const _ of i.buildings){if(_.kind!=="terminal")continue;const v=_.ring,b=v.length;let A=0;for(let M=0;M<b;M++)A+=v[M][0]*v[(M+1)%b][1]-v[(M+1)%b][0]*v[M][1];o.set(_,{at:new Array(b).fill(0),to:new Array(b).fill(0),run:new Array(b).fill(0),foot:v.map(([M,S])=>Ot(i,M,S))});for(let M=0;M<b;M++){const S=A<0,E=S?v[(M+1)%b]:v[M],w=S?v[M]:v[(M+1)%b],y=Math.hypot(w[0]-E[0],w[1]-E[1]);y>.2&&a.push({b:_,i:M,a:E,c:w,u:[(w[0]-E[0])/y,(w[1]-E[1])/y],len:y,flip:S})}}const c=(_,v)=>_[0]*v[0]+_[1]*v[1],l=(_,v)=>[_[0]-v[0],_[1]-v[1]],h=_=>{const v=Math.max(1.5,.5),b=[];for(let A=Math.floor((Math.min(_.a[0],_.c[0])-v)/r);A<=Math.floor((Math.max(_.a[0],_.c[0])+v)/r);A++)for(let M=Math.floor((Math.min(_.a[1],_.c[1])-v)/r);M<=Math.floor((Math.max(_.a[1],_.c[1])+v)/r);M++)b.push(A+","+M);return b},d=new Map;a.forEach((_,v)=>{for(const b of h(_)){const A=d.get(b);A?A.push(v):d.set(b,[v])}});const u=(_,v)=>{const b=[-_.u[1],_.u[0]];if(c(_.u,v.u)<=n||Math.abs(c(l(v.a,_.a),b))>=1.5||Math.abs(c(l(v.c,_.a),b))>=1.5)return null;const A=Math.max(c(l(v.a,_.a),_.u),0),M=Math.min(c(l(v.c,_.a),_.u),_.len);return M>A-.5?[_.a[0]+_.u[0]*(A+M)/2,_.a[1]+_.u[1]*(A+M)/2]:null},f=[],g=new Array(a.length).fill(-1),x=(_,v)=>{const b=f[g[_]];return b.from+c(l(v,b.at),b.u)},p=[],m=_=>{const v=[_];for(;v.length;){const b=v.pop();for(const A of h(a[b]))for(const M of d.get(A)??[]){if(g[M]>=0)continue;const S=u(a[b],a[M])??u(a[M],a[b]);S&&(c(a[M].u,f[g[b]].u)>s?(g[M]=g[b],v.push(M)):p.push([M,b,S]))}}};for(const _ of a.map((v,b)=>b).sort((v,b)=>a[b].len-a[v].len))if(!(g[_]>=0))for(f.push({from:0,at:[0,0],u:a[_].u}),g[_]=f.length-1,m(_);p.length;){const[v,b,A]=p.shift();g[v]>=0||(f.push({from:x(b,A),at:A,u:a[v].u}),g[v]=f.length-1,m(v))}return a.forEach((_,v)=>{const b=o.get(_.b),A=x(v,_.a),M=x(v,_.c);b.at[_.i]=_.flip?M:A,b.to[_.i]=_.flip?A:M,b.run[_.i]=g[v]}),o}function MM(i,e,t,n,s=-1,r){let a=0;for(let A=0;A<i.length;A++){const[M,S]=i[A],[E,w]=i[(A+1)%i.length];a+=M*w-E*S}const o=a>0,c=[],l=[];for(let A=0;A<i.length;A++){const[M,S]=i[A],[E,w]=i[(A+1)%i.length],y=Math.hypot(E-M,w-S);if(y<.01)continue;const P=(w-S)/y*(o?1:-1),F=-(E-M)/y*(o?1:-1);if(n((M+E)/2+P*.3,(S+w)/2+F*.3,i[A],i[(A+1)%i.length]))continue;const O=[M,e,-S],U=[E,e,-w],G=[E,e+t,-w],k=[M,e+t,-S];o?c.push(...O,...U,...G,...O,...G,...k):c.push(...O,...G,...U,...O,...k,...G);const C=A===s?1:0;if(r){const D=(A+1)%i.length,W=[r.at[A],r.foot[A],r.run[A]],Q=[r.to[A],r.foot[D],r.run[A]];for(const K of o?[W,Q,Q,W,Q,W]:[W,Q,Q,W,W,Q])l.push(...K)}else for(const D of o?[0,y,y,0,y,0]:[0,y,y,0,0,y])l.push(D,y,C)}const h=new mr(new Ei(i.map(([A,M])=>new ie(A,M)))).rotateX(-Math.PI/2).translate(0,e+t,0),d=(h.index?h.toNonIndexed():h).getAttribute("position");let u=0,f=0;for(let A=0;A<i.length;A++){const[M,S]=i[A],[E,w]=i[(A+1)%i.length],y=Math.hypot(E-M,w-S);y>f&&(f=y,u=A)}const[g,x]=i[u],[p,m]=i[(u+1)%i.length],_=Math.atan2(m-x,p-g),v=-Math.sin(_)*g+Math.cos(_)*x;for(let A=0;A<d.count;A++)c.push(d.getX(A),d.getY(A),d.getZ(A)),l.push(_,v,-1);const b=new Ze;return b.setAttribute("position",new Ge(c,3)),b.computeVertexNormals(),b.setAttribute("bldW",new Ge(l,3)),b}const wM=i=>i.rgb[0]>.8&&i.rgb[2]<.4,Kp=23;function SM(i,e){const t=(i.index?i.toNonIndexed():i).getAttribute("position"),n=[],s=[];for(let a=0;a<t.count;a+=3)s.push([0,1,2].flatMap(o=>[t.getX(a+o),t.getY(a+o),t.getZ(a+o)]));for(;s.length;){const a=s.pop(),o=[a.slice(0,3),a.slice(3,6),a.slice(6,9)],c=[0,1,2].map(g=>Math.hypot(o[g][0]-o[(g+1)%3][0],o[g][2]-o[(g+1)%3][2])),l=c.indexOf(Math.max(...c));if(c[l]<=e){n.push(...a);continue}const h=o[l],d=o[(l+1)%3],u=o[(l+2)%3],f=[(h[0]+d[0])/2,(h[1]+d[1])/2,(h[2]+d[2])/2];s.push([...h,...f,...u],[...f,...d,...u])}const r=new Ze;return r.setAttribute("position",new Ge(n,3)),r}function AM(i,e){const t=[];for(const r of i.runways)t.push([r.pts[0][0],r.pts[0][1],r.pts[1][0],r.pts[1][1],r.w/2+e]);for(const r of i.paths)if(r.rgb[0]<.8)for(let a=1;a<r.pts.length;a++)t.push([r.pts[a-1][0],r.pts[a-1][1],r.pts[a][0],r.pts[a][1],r.w/2+e]);for(const r of i.paths)if(wM(r))for(let a=1;a<r.pts.length;a++)t.push([r.pts[a-1][0],r.pts[a-1][1],r.pts[a][0],r.pts[a][1],Kp/2+e]);const n=i.areas.filter(r=>!(r.rgb[1]-r.rgb[0]>.03)).map(r=>r.ring),s=(r,a,o)=>{let c=!1;for(let l=0,h=o.length-1;l<o.length;h=l++)o[l][1]>a!=o[h][1]>a&&r<(o[h][0]-o[l][0])*(a-o[l][1])/(o[h][1]-o[l][1])+o[l][0]&&(c=!c);return c};return(r,a)=>{for(const[o,c,l,h,d]of t){const u=l-o,f=h-c,g=u*u+f*f||1,x=Math.max(0,Math.min(1,((r-o)*u+(a-c)*f)/g));if(Math.hypot(r-o-u*x,a-c-f*x)<d)return!0}return n.some(o=>s(r,a,o))}}function $p(i,e){const t=[i[0]];for(let n=1;n<i.length;n++){const[s,r]=i[n-1],[a,o]=i[n],c=Math.max(1,Math.ceil(Math.hypot(a-s,o-r)/e));for(let l=1;l<=c;l++)t.push([s+(a-s)*l/c,r+(o-r)*l/c])}return t}function Vs(i,e,t,n,s,r,a,o){const c=Math.hypot(t[0]-e[0],t[1]-e[1]),l=(t[0]-e[0])/c,h=(t[1]-e[1])/c,d=u=>[e[0]+l*u-h*s,e[1]+h*u+l*s];return bi(i,[d(n),d(n+r)],a,o)}const Zn=i=>i.length?ti(i.map(e=>e.index?e.toNonIndexed():e)):new Ze;function EM(i){_M(i);const e=new Rt,t=[],n=[],s=[],r=new xe(.53,.45,.3).lerp(new xe(.36,.42,.25),Vd.grass);gi("grass",r);const a=gi("grass",r,{polygonOffset:!0,polygonOffsetFactor:6,polygonOffsetUnits:6}),o=gi("concrete",new xe(.66,.66,.63),{roughness:.62}),c=gi("asphalt",new xe(.2,.2,.21)),l=gi("paint",new xe(.9,.7,.15),{polygonOffset:!0,polygonOffsetFactor:-2}),h=gi("paint",new xe(.93,.93,.9),{polygonOffset:!0,polygonOffsetFactor:-2}),d=[...i.runways].sort((H,ue)=>Math.hypot(ue.pts[1][0]-ue.pts[0][0],ue.pts[1][1]-ue.pts[0][1])-Math.hypot(H.pts[1][0]-H.pts[0][0],H.pts[1][1]-H.pts[0][1]))[0];d&&(qi.slabAngle.value=Math.atan2(d.pts[1][1]-d.pts[0][1],d.pts[1][0]-d.pts[0][0]));const u=i.ground,f=u.cell,g=new Ei;g.absarc(0,0,4e4,0,Math.PI*2,!1);const x=u.x0+f,p=u.x0+(u.w-1)*u.cell-f,m=u.y0+f,_=u.y0+(u.h-1)*u.cell-f;g.holes.push(new hh([new ie(x,m),new ie(x,_),new ie(p,_),new ie(p,m)]));const v=new Ye(new mr(g,64).rotateX(-Math.PI/2),a);v.position.y=-.3,v.receiveShadow=!0,e.add(co(v,Eo));const b=i.ground,A=new Zi((b.w-1)*b.cell,(b.h-1)*b.cell,b.w-1,b.h-1);A.rotateX(-Math.PI/2);const M=A.attributes.position,S=AM(i,b.cell);for(let H=0;H<M.count;H++){const ue=M.getX(H)+b.x0+(b.w-1)*b.cell/2,Me=M.getZ(H)-b.y0-(b.h-1)*b.cell/2;M.setXYZ(H,ue,Ot(i,ue,-Me)-(S(ue,-Me)?.6:.05),Me)}A.computeVertexNormals();const E=new Ye(A,a);E.receiveShadow=!0,e.add(co(E,Eo));const w=[],y=[];for(const H of i.areas){const ue=new mr(new Ei(H.ring.map(([tt,xt])=>new ie(tt,xt)))).rotateX(-Math.PI/2),Me=SM(ue,H.rgb[1]-H.rgb[0]>.03?16:8),We=Me.attributes.position,je=H.rgb[1]-H.rgb[0]>.03;for(let tt=0;tt<We.count;tt++)We.setY(tt,Ot(i,We.getX(tt),-We.getZ(tt))+(je?.01:.08));Me.computeVertexNormals(),(H.rgb[1]-H.rgb[0]>.03?y:w).push(Me)}const P=gi("grass",r,{polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3});for(const[H,ue]of[[w,o],[y,P]]){const Me=new Ye(Zn(H),ue);if(Me.receiveShadow=!0,e.add(co(Me,ue===o?os.apron:Eo)),ue===o){const We=Me.geometry.getAttribute("normal");for(let je=0;je<We.count;je++)We.setXYZ(je,0,1,0)}}const F=[],O=[],U=[],G=[];for(const H of i.paths){const ue=H.rgb[0]>.8&&H.rgb[2]<.4,Me=H.rgb[0]>.9&&H.rgb[2]>.8,We=Me?H.pts:uM(H.pts);ue?(O.push(bi(i,We,Math.max(.3,H.w),.12)),F.push(bi(i,We,Kp,.055))):Me?U.push(bi(i,We,Math.max(.3,H.w),.12)):(F.push(bi(i,H.pts,H.w,.06)),F.push(bi(i,We,H.w,.06)))}const k=[];for(const H of[...i.roads,...i.routes])(H.traced?k:G).push(bi(i,H.pts,Yp(H),.3,0,3));for(const H of i.footpaths??[])H.pts.some(([ue,Me])=>Math.hypot(ue,Me)<250)&&G.push(bi(i,H.pts,H.w,.3,0,3));const C=[],D=[];for(const H of i.runways){const[ue,Me]=H.pts,We=Math.hypot(Me[0]-ue[0],Me[1]-ue[1]),je=H.w;C.push(bi(i,H.pts,je,.1));for(const tt of[[ue,Me],[Me,ue]]){const[xt,Nt]=tt;D.push(Vs(i,xt,Nt,250,0,700,je*.45,.11));for(let gt=0;gt<8;gt++)for(const nt of[1,-1])U.push(Vs(i,xt,Nt,6,nt*(3+gt*3.4),45,1.8,.13));for(const gt of[1,-1])U.push(Vs(i,xt,Nt,400,gt*9.5,50,9,.13));for(const gt of[150,300,550,700])for(const nt of[1,-1])for(let _t=0;_t<(gt<400?3:2);_t++)U.push(Vs(i,xt,Nt,gt,nt*(6+_t*2.6),22.5,1.8,.13))}for(const tt of[1,-1])U.push(Vs(i,ue,Me,0,tt*(je/2-1.5),We,.9,.13));for(let tt=70;tt<We-70;tt+=60)U.push(Vs(i,ue,Me,tt,0,36,.9,.13))}const W=(H,ue,Me)=>{const We=new Ye(Zn(H),ue);return We.receiveShadow=!0,e.add(Me==null?We:co(We,Me)),We},Q=H=>{const ue=H.geometry.getAttribute("normal");for(let Me=0;Me<ue.count;Me++)ue.setXYZ(Me,0,1,0);ue.needsUpdate=!0};Q(W(F,o,os.taxi)),Q(W(C,o,os.taxi)),W(G,c,os.road),k.length&&W(k,o,os.road),W(O,l,os.paint),W(U,h,os.paint),W(D,gi("rubber",new xe(.12,.12,.12),{transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));const K={terminal:1,hangar:2,garage:3,office:4,firehouse:5,canopy:6},ge={1:[.8,.81,.83],2:[.78,.79,.8],3:[.67,.67,.65],4:[.77,.75,.71],5:[.66,.32,.26],6:[.75,.76,.78]},le=[[.78,.77,.74],[.7,.72,.74],[.82,.8,.75],[.64,.66,.68]],j=[],se=[],Y=i.buildings.map(H=>[Math.min(...H.ring.map(ue=>ue[0])),Math.max(...H.ring.map(ue=>ue[0])),Math.min(...H.ring.map(ue=>ue[1])),Math.max(...H.ring.map(ue=>ue[1]))]),J=(H,ue,Me)=>i.buildings.some((We,je)=>{if(We===Me||We.h<Me.h-.3)return!1;const[tt,xt,Nt,gt]=Y[je];if(H<tt||H>xt||ue<Nt||ue>gt)return!1;let nt=!1;const _t=We.ring;for(let Ft=0,dt=_t.length-1;Ft<_t.length;dt=Ft++)_t[Ft][1]>ue!=_t[dt][1]>ue&&H<(_t[dt][0]-_t[Ft][0])*(ue-_t[Ft][1])/(_t[dt][1]-_t[Ft][1])+_t[Ft][0]&&(nt=!nt);return nt}),de=i.buildings.flatMap((H,ue)=>H.ring.map((Me,We)=>({a:Me,b:H.ring[(We+1)%H.ring.length],h:H.h,bi:ue}))),me=new Map(i.buildings.map((H,ue)=>[H,ue])),ve=(H,ue,Me)=>{const We=me.get(Me),je=Math.hypot(ue[0]-H[0],ue[1]-H[1]);if(je<.5)return!1;const tt=(ue[0]-H[0])/je,xt=(ue[1]-H[1])/je,Nt=(H[0]+ue[0])/2,gt=(H[1]+ue[1])/2;return de.some(nt=>{if(nt.bi===We||nt.h<Me.h||nt.h===Me.h&&nt.bi>We)return!1;const _t=Math.hypot(nt.b[0]-nt.a[0],nt.b[1]-nt.a[1]);if(_t<.5)return!1;const Ft=(nt.b[0]-nt.a[0])/_t,dt=(nt.b[1]-nt.a[1])/_t;if(Math.abs(tt*dt-xt*Ft)>.03)return!1;const ft=(Nt-nt.a[0])*Ft+(gt-nt.a[1])*dt;return Math.abs(-(Nt-nt.a[0])*dt+(gt-nt.a[1])*Ft)<.3&&ft>-.5&&ft<_t+.5})},De=yM(i);i.buildings.forEach(H=>{const ue=K[H.kind??""]??0,Me=Math.min(...H.ring.map(([dt,ft])=>Ot(i,dt,ft))),[We,je]=H.ring.reduce((dt,ft)=>[dt[0]+ft[0]/H.ring.length,dt[1]+ft[1]/H.ring.length],[0,0]),tt=Go(Math.abs(Math.round(We*7+je*13))+11),xt=ue?ge[ue]:le[Math.floor(tt()*le.length)],Nt=1+(tt()*2-1)*.04,gt=new xe().setRGB(xt[0]*Nt,xt[1]*Nt,xt[2]*Nt,St);let nt=-1;if(ue===2||ue===5){let dt=0;for(let V=0;V<H.ring.length;V++){const[be,Ie]=H.ring[V],[Oe,ke]=H.ring[(V+1)%H.ring.length],qe=Math.hypot(Oe-be,ke-Ie),Ke=(be+Oe)/2,Be=(Ie+ke)/2,ht=Math.hypot(Ke,Be);if(qe<.2||ht===0)continue;let bt=(ke-Ie)/qe,yt=-(Oe-be)/qe;(Ke-We)*bt+(Be-je)*yt<0&&(bt=-bt,yt=-yt);const en=qe*Math.max(-(bt*Ke+yt*Be)/ht,0);en>dt&&(dt=en,nt=V)}const[ft,Qt]=H.ring[nt]??[0,0],[dn,R]=H.ring[(nt+1)%H.ring.length]??[0,0],B=Math.hypot(dn-ft,R-Qt);let $=(R-Qt)/B,Z=-(dn-ft)/B;if(((ft+dn)/2-We)*$+((Qt+R)/2-je)*Z<0&&($=-$,Z=-Z),ue===2&&nt>=0&&B>25)for(let V=0;V<=Math.floor(.8*B/12);V++){const be=.1+Math.min(V*12,.8*B)/B;se.push(ft+(dn-ft)*be+$*.5,Me+H.h*.72,-(Qt+(R-Qt)*be+Z*.5))}}const _t=new Ei(H.ring.map(([dt,ft])=>new ie(dt,ft))),Ft=[];if(ue===6){Ft.push(new Aa(_t,{depth:.4,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,Me+H.h-.4,0));for(const[dt,ft]of H.ring)Ft.push(new An(.3,H.h-.4,.3).translate(dt,Me+(H.h-.4)/2,-ft))}else Ft.push(MM(H.ring,Me,H.h,(dt,ft,Qt,dn)=>J(dt,ft,H)||ve(Qt,dn,H),nt,De.get(H)));for(const dt of Ft){const ft=dt.index?dt.toNonIndexed():dt,Qt=ft.attributes.position.count,dn=[],R=[];for(let B=0;B<Qt;B++)dn.push(gt.r,gt.g,gt.b),R.push(Me,Me+H.h,ue,H.plain?1:0);ft.setAttribute("color",new Ge(dn,3)),ft.setAttribute("bldA",new Ge(R,4)),ft.getAttribute("bldW")||ft.setAttribute("bldW",new Ge(new Array(Qt*3).fill(0),3)),ft.deleteAttribute("uv"),j.push(ft)}});const q=new Ye(Zn(j),qp());q.castShadow=q.receiveShadow=!0,e.add(q),n.push(q);const ae=[],N=[];for(const H of i.bridges??[]){for(let nt=1;nt<H.pts.length;nt++){const[_t,Ft]=H.pts[nt-1],[dt,ft]=H.pts[nt],Qt=Math.hypot(dt-_t,ft-Ft);if(Qt<.5)continue;const dn=Math.atan2(ft-Ft,dt-_t),R=(_t+dt)/2,B=(Ft+ft)/2,$=Ot(i,R,B);ae.push(new An(Qt,2.9,2.8).rotateY(dn).translate(R,$+3.6+1.45,-B)),N.push(new An(Qt*.96,.9,3).rotateY(dn).translate(R,$+3.6+1.7,-B))}const[ue,Me]=H.pts[H.pts.length-1],[We,je]=H.pts[Math.max(0,H.pts.length-2)],tt=Math.hypot(ue-We,Me-je)||1,xt=ue-(ue-We)/tt*5,Nt=Me-(Me-je)/tt*5,gt=Ot(i,xt,Nt);ae.push(new An(.9,3.6,.9).translate(xt,gt+1.8,-Nt))}const Ce=new Pt({color:new xe().setRGB(.62,.64,.66,St),roughness:.55,metalness:.3}),he=new Ye(Zn(ae),Ce);he.castShadow=he.receiveShadow=!0,e.add(he),n.push(he);const ye=new Pt({color:new xe().setRGB(.3,.34,.4,St),roughness:.08,metalness:0,emissive:new xe(1,.85,.6),emissiveIntensity:0});ye.userData.nightGlow=.35,e.add(new Ye(Zn(N),ye)),s.push(ye);for(const H of i.barriers??[]){const ue=new Ye(TM(i,H.pts,H.h),new Pt({color:10132896,metalness:.6,roughness:.5,alphaMap:RM(),transparent:!0,side:gn,depthWrite:!1}));ue.name="fence",e.add(ue)}const pe=Vd,Le=1-pe.leaf,Ee=new Pt({vertexColors:!0,roughness:.95,alphaHash:Le>.02,opacity:1-.72*Le}),L=new Pt({vertexColors:!0,roughness:.95}),T=new Pt({vertexColors:!0,roughness:.95}),X=[[.85,.62,.12],[.86,.42,.1],[.72,.2,.1],[.55,.38,.16],[.78,.7,.2]],re=[.24,.2,.17],fe=600,oe=H=>Math.hypot(H.x,H.y)<90?0:Math.hypot(H.x,H.y)<fe?1:2,Fe=H=>(H*2654435761>>>0)%100<20,we=[0,1,2].map(H=>{const ue=H<2?2:0;return{wood:PM(ue),crown:LM(ue),spruce:IM(ue)}}),ee=[0,1,2].map(H=>({wood:0,spruce:0,n:0}));i.trees.forEach((H,ue)=>{const Me=ee[oe(H)];Fe(ue)?Me.spruce++:Me.wood++});const Ne=[0,1,2].map(H=>({wood:new ji(we[H].wood,L,Math.max(1,ee[H].wood)),crown:new ji(we[H].crown,Ee,Math.max(1,ee[H].wood)),spruce:new ji(we[H].spruce,T,Math.max(1,ee[H].spruce)),iw:0,is:0})),te=new Xe,_e=new bn,Ue=new xe,ze=Go(7),Te=new xe,at=new xe,$e=new xe(...re);i.trees.forEach((H,ue)=>{const Me=Ot(i,H.x,H.y),We=H.h/10,je=Ne[oe(H)];_e.setFromAxisAngle(new I(0,1,0),ze()*Math.PI*2);const tt=ze(),xt=ze(),Nt=ze();if(Fe(ue)){te.compose(new I(H.x,Me,-H.y),_e,new I(We*.9,We,We*.9)),Ue.setRGB(.85+.25*tt,.9+.2*xt,.85+.2*tt),je.spruce.setMatrixAt(je.is,te),je.spruce.setColorAt(je.is++,Ue);return}te.compose(new I(H.x,Me,-H.y),_e,new I(We*(H.crownM/H.h)*1.6,We,We*(H.crownM/H.h)*1.6)),Te.setRGB((.28+.06*tt)*(1+.25*pe.fresh),(.42+.08*xt)*(1+.3*pe.fresh),.17+.05*tt);const gt=X[Math.floor(Nt*X.length)];at.setRGB(gt[0]*(.85+.3*tt),gt[1]*(.85+.3*xt),gt[2]),Ue.copy(Te).lerp(at,pe.autumn*(.7+.3*xt)).lerp($e,Le),je.crown.setMatrixAt(je.iw,te),je.crown.setColorAt(je.iw,Ue),Ue.setRGB(.9+.2*tt,.9+.2*tt,.9+.2*tt),je.wood.setMatrixAt(je.iw,te),je.wood.setColorAt(je.iw++,Ue)});const ut=new Rt;Ne.forEach((H,ue)=>{H.wood.count=H.crown.count=H.iw,H.spruce.count=H.is;for(const Me of[H.wood,H.crown,H.spruce])Me.receiveShadow=!0,Me.castShadow=ue<2&&!(Me===H.crown&&Le>.5),Me.userData.minorCaster=Me.castShadow,(ue===0?ut:e).add(Me),Me.castShadow&&n.push(Me)}),e.add(ut);const z=Zn([new kn(.09,.12,1,6).translate(0,.5,0)]),Se=new ji(z,new Pt({color:9079950,metalness:.7,roughness:.4}),i.lamps.length),ne=ni(),ce=[];i.lamps.forEach(([H,ue,Me],We)=>{const je=Ot(i,H,ue);te.compose(new I(H,je,-ue),new bn,new I(1,Me,1)),Se.setMatrixAt(We,te),ce.push(H,je+Me,-ue)}),Se.castShadow=!0,Se.userData.minorCaster=!0,e.add(Se);const Ae=(H,ue,Me,We=!1)=>{const je=new Cn(new Ze().setAttribute("position",new Ge(H,3)),new Rn({color:ue,size:Me,map:ne,sizeAttenuation:We,transparent:!0,blending:ln,depthWrite:!1}));return t.push(je),e.add(je),je};Ae(ce,16763274,7),Ae(se,16770744,4);const Re={1:{c:3104255,size:4,up:.35,pts:[]},2:{c:1965934,size:3,up:.1,pts:[]},3:{c:16770752,size:8,up:24,pts:[]}},Je=[];for(const H of i.fieldLights){const ue=Re[H[2]];if(!ue)continue;const Me=Ot(i,H[0],H[1]);ue.pts.push(H[0],Me+ue.up,-H[1]),H[2]===3&&Je.push(new ic(55,24).rotateX(-Math.PI/2).translate(H[0],Me+.2,-H[1]))}for(const H of Object.values(Re))Ae(H.pts,H.c,H.size);const Dt=ni(),Xt=new Ye(Zn(Je.map(CM)),new Sn({map:Dt,color:16767392,transparent:!0,opacity:.1,blending:ln,depthWrite:!1}));t.push(Xt),e.add(Xt);const mt=[];for(const H of i.runways){const[ue,Me]=H.pts,We=Math.hypot(Me[0]-ue[0],Me[1]-ue[1]),je=(Me[0]-ue[0])/We,tt=(Me[1]-ue[1])/We;for(let xt=0;xt<=We;xt+=60)for(const Nt of[1,-1]){const gt=ue[0]+je*xt-tt*Nt*(H.w/2+1),nt=ue[1]+tt*xt+je*Nt*(H.w/2+1);mt.push(gt,Ot(i,gt,nt)+.4,-nt)}}return Ae(mt,16774364,4),{group:e,nightOnly:t,casters:n,nightGlass:s,nearTrees:ut}}function TM(i,e,t){const n=[],s=[],r=1.6666666666666667;let a=0;for(let c=1;c<e.length;c++){const l=ph(i,...e[c-1]),h=ph(i,...e[c]),d=a+l.distanceTo(h);n.push(l.x,l.y,l.z,h.x,h.y,h.z,h.x,h.y+t,h.z,l.x,l.y,l.z,h.x,h.y+t,h.z,l.x,l.y+t,l.z),s.push(a*r,0,d*r,0,d*r,t*r,a*r,0,d*r,t*r,a*r,t*r),a=d}const o=new Ze;return o.setAttribute("position",new Ge(n,3)),o.setAttribute("uv",new Ge(s,2)),o.computeVertexNormals(),o}function RM(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,128,128),e.strokeStyle="#888",e.lineWidth=.8;for(let n=-128;n<=256;n+=16)e.beginPath(),e.moveTo(n,0),e.lineTo(n+128,128),e.stroke(),e.beginPath(),e.moveTo(n,128),e.lineTo(n+128,0),e.stroke();const t=new Qi(i);return t.wrapS=t.wrapT=bs,t.anisotropy=8,t}function CM(i){const e=i.attributes.position,t=[];let n=0,s=0;for(let r=0;r<e.count;r++)n+=e.getX(r),s+=e.getZ(r);n/=e.count,s/=e.count;for(let r=0;r<e.count;r++)t.push(.5+(e.getX(r)-n)/110,.5+(e.getZ(r)-s)/110);return i.setAttribute("uv",new Ge(t,2)),i}function Go(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function PM(i=2){const e=Go(5),t=[],n=i>0?6:3,s=new kn(.16,.3,5.2,n+1).translate(0,2.6,0);t.push(s);const r=i>0?7:4;for(let a=0;a<r;a++){const o=a/r*Math.PI*2+e()*.5,c=.55+e()*.35,l=2.6+e()*1.6,h=3.4+e()*1.6,d=new kn(.04,.11,l,n).translate(0,l/2,0).rotateZ(-c).rotateY(o).translate(0,h,0);t.push(d)}i>0&&t.push(new kn(.04,.12,3,n).translate(0,6.6,0));for(const a of t)Ho(a,o=>{const c=pt.clamp(o/8,0,1);return[.3-.04*c,.25-.03*c,.2-.02*c]});return Zn(t)}function LM(i=2){const e=Go(3),t=[],n=[[0,6.6,0,2.6],[1.3,5.9,.6,1.9],[-1.2,6,-.5,2],[.3,5.6,-1.4,1.8],[-.4,7.6,.6,1.8],[.8,5.3,1.3,1.6]];for(const[s,r,a,o]of n){const c=new Qh(o,i),l=c.attributes.position;for(let h=0;h<l.count;h++){const d=1+(e()-.5)*.28;l.setXYZ(h,l.getX(h)*d+s,l.getY(h)*d+r,l.getZ(h)*d+a)}c.computeVertexNormals(),Ho(c,h=>{const u=.6+.4*pt.clamp((h-4.2)/4.5,0,1);return[u,u,u]}),t.push(c)}return Zn(t)}function IM(i=2){const e=[],t=i>0?9:5,n=new kn(.12,.2,1.6,5).translate(0,.8,0);Ho(n,()=>[.28,.22,.17]),e.push(n);const s=i>0?[[1,2.3,4.2],[3,1.8,3.6],[5,1.35,3],[6.9,.9,2.6]]:[[1,2.2,9]];for(const[r,a,o]of s){const c=new sc(a,o,t,1).translate(0,r+o/2,0);Ho(c,l=>{const h=pt.clamp((l-r)/o,0,1);return[.1+.04*h,.2+.06*h,.12+.03*h]}),e.push(c)}return Zn(e)}function Ho(i,e){const t=i.attributes.position,n=[];for(let s=0;s<t.count;s++)n.push(...e(t.getY(s)));i.setAttribute("color",new Ge(n,3)),i.deleteAttribute("uv")}const Ws=.6,Wd=.03,DM=.22,NM=.12,UM=.08,$c=1.07,jd=1.5,Xd=.06,FM=[.75,.85,.9],OM=[.7,.72,.74],qd=[.72,.7,.66],kM=[.93,.92,.88],Yd=.35,lo=(i,e=1)=>new xe().setRGB(i[0]*e,i[1]*e,i[2]*e,St);function BM(i){const e=new Rt,t=i.ring,n=t.length,s=i.floorM,r=[t[1][0]-t[0][0],t[1][1]-t[0][1]],a=Math.hypot(...r),o=[r[0]/a,r[1]/a],c=[-o[1],o[0]],l=C=>[(C[0]-t[0][0])*o[0]+(C[1]-t[0][1])*o[1],(C[0]-t[0][0])*c[0]+(C[1]-t[0][1])*c[1]],h=t.map(C=>l(C)[0]),d=t.map(C=>l(C)[1]),u=Math.floor(Math.min(...h)/Ws),f=Math.ceil(Math.max(...h)/Ws),g=Math.floor(Math.min(...d)/Ws),x=Math.ceil(Math.max(...d)/Ws),p=64,m=document.createElement("canvas");m.width=(f-u)*p,m.height=(x-g)*p;const _=m.getContext("2d"),v=(i.floor??qd).map(C=>C*(1-NM)),b=C=>`rgb(${C.map(D=>Math.round(255*D)).join(",")})`;for(let C=u;C<f;C++)for(let D=g;D<x;D++){const W=((Math.imul(C,73856093)^Math.imul(D,19349663))&255)%5;_.fillStyle=b(W===0?v.map(Q=>Q+(1-Q)*Wd):W===1?v.map(Q=>Q*(1-Wd)):v),_.fillRect((C-u)*p,(x-1-D)*p,p,p)}_.strokeStyle=`rgba(0,0,0,${DM})`,_.lineWidth=1.4;for(let C=0;C<=f-u;C++)_.beginPath(),_.moveTo(C*p,0),_.lineTo(C*p,m.height),_.stroke();for(let C=0;C<=x-g;C++)_.beginPath(),_.moveTo(0,C*p),_.lineTo(m.width,C*p),_.stroke();const A=new Qi(m);A.colorSpace=St,A.anisotropy=8;const M=new Ei(t.map(([C,D])=>new ie(C,D))),S=new mr(M).rotateX(-Math.PI/2).translate(0,s,0),E=S.getAttribute("position"),w=[];for(let C=0;C<E.count;C++){const[D,W]=l([E.getX(C),-E.getZ(C)]);w.push((D/Ws-u)/(f-u),(W/Ws-g)/(x-g))}S.setAttribute("uv",new Ge(w,2));const y=new Ye(S,new Pt({map:A,roughness:.9}));y.receiveShadow=!0,e.add(y);const P=new Aa(M,{depth:Yd,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,s-Yd-.01,0),F=new Ye(P,new Pt({color:lo(i.floor??qd,.8),roughness:.9}));F.castShadow=F.receiveShadow=!0,e.add(F);const O=t.map((C,D)=>[C,t[(D+1)%n]]),U=(C,D,W,Q,K,ge=0)=>{const le=Math.hypot(D[0]-C[0],D[1]-C[1]),j=Math.atan2(D[1]-C[1],D[0]-C[0]),se=t.reduce((De,q)=>De+q[0],0)/n,Y=t.reduce((De,q)=>De+q[1],0)/n,J=(C[0]+D[0])/2,de=(C[1]+D[1])/2;let me=-(D[1]-C[1])/le,ve=(D[0]-C[0])/le;return(J-se)*me+(de-Y)*ve<0&&(me=-me,ve=-ve),new An(le,Q,W).rotateY(j).translate(J+me*ge,K+Q/2,-(de+ve*ge))},G=new Pt({color:lo(FM),transparent:!0,opacity:Xd,roughness:.1,depthWrite:!1,side:gn});if(i.parapetM>0){const C=new Set(i.open??O.map((Q,K)=>K)),D=O.filter((Q,K)=>C.has(K)).map(([Q,K])=>U(Q,K,.25,i.parapetM,s,.125)),W=new Ye(ti(D),new Pt({color:lo(i.wall??kM,1-UM),roughness:.85}));W.castShadow=W.receiveShadow=!0,e.add(W)}else{const C=[],D=[];for(const[K,ge]of O){const le=Math.hypot(ge[0]-K[0],ge[1]-K[1]);if(!(le<.2)){D.push(U(K,ge,.02,$c-.06,s,.03)),C.push(U(K,ge,.06,.05,s+$c-.05,.03));for(let j=0;j*jd<le-.3;j++){const se=j*jd/le,Y=[K[0]+(ge[0]-K[0])*se,K[1]+(ge[1]-K[1])*se];C.push(U(Y,[Y[0]+(ge[0]-K[0])/le*.05,Y[1]+(ge[1]-K[1])/le*.05],.05,$c-.05,s,.03))}}}const W=new Ye(ti(C),new Pt({color:lo(OM),roughness:.35,metalness:.6}));W.castShadow=!0,e.add(W);const Q=new Ye(ti(D),G);Q.renderOrder=3,e.add(Q)}return{group:e,update:C=>{G.opacity=Xd*(1-.5*C)}}}const mh=[{id:"cargo-road",name:"Cargo Road",note:"MSP's own viewing area with downtown on the skyline",file:"/stage_web.json"},{id:"deck",name:"Blue Concourse",note:"Terminal 1 observation deck",file:"/stage_web_deck.json"}],zM=i=>{try{return localStorage.getItem(i)}catch{return null}};function GM(i){const e=i.get("spot")??zM("spot"),t=mh.find(n=>n.id===e)??mh[0];try{localStorage.setItem("spot",t.id)}catch{}return t}function HM(i){try{localStorage.setItem("spot",i)}catch{}const e=new URL(location.href);e.searchParams.set("spot",i),location.href=e.toString()}function Jp(i,e,t){const n=Math.PI/180,s=t.getTime()/864e5+24405875e-1-2451545,r=(357.529+.98560028*s)*n,o=(280.459+.98564736*s+1.915*Math.sin(r)+.02*Math.sin(2*r))*n,c=(23.439-36e-8*s)*n,l=Math.atan2(Math.cos(c)*Math.sin(o),Math.cos(o)),h=Math.asin(Math.sin(c)*Math.sin(o)),d=(18.697374558+24.06570982441908*s)%24,u=(d*15+e)*n,f=u-l,g=i*n,x=Math.asin(Math.sin(g)*Math.sin(h)+Math.cos(g)*Math.cos(h)*Math.cos(f)),p=Math.atan2(-Math.sin(f),Math.tan(h)*Math.cos(g)-Math.sin(g)*Math.cos(f));return{el:x/n,az:(p/n+360)%360}}const cs=[{el:-18,zenith:[.006,.008,.022],horizon:[.05,.045,.06],glow:[0,0,0],sunlight:[0,0,0],cloudLit:[.09,.06,.045],cloudShade:[.025,.022,.03]},{el:-10,zenith:[.012,.018,.05],horizon:[.07,.07,.11],glow:[.08,.05,.07],sunlight:[0,0,0],cloudLit:[.09,.07,.08],cloudShade:[.03,.03,.05]},{el:-5,zenith:[.04,.06,.16],horizon:[.28,.2,.3],glow:[.55,.25,.22],sunlight:[0,0,0],cloudLit:[.5,.22,.25],cloudShade:[.1,.08,.14]},{el:-1,zenith:[.1,.15,.35],horizon:[.75,.42,.3],glow:[1,.45,.2],sunlight:[.6,.25,.1],cloudLit:[1,.45,.3],cloudShade:[.25,.17,.24]},{el:3,zenith:[.14,.24,.5],horizon:[.9,.62,.42],glow:[1,.6,.3],sunlight:[1,.6,.32],cloudLit:[1,.72,.5],cloudShade:[.42,.38,.45]},{el:10,zenith:[.15,.3,.62],horizon:[.72,.74,.76],glow:[1,.85,.6],sunlight:[1,.86,.68],cloudLit:[1,.94,.85],cloudShade:[.55,.58,.64]},{el:30,zenith:[.13,.3,.68],horizon:[.62,.74,.86],glow:[1,.95,.85],sunlight:[1,.97,.92],cloudLit:[1,1,.98],cloudShade:[.62,.66,.72]}];function VM(i){if(i<=cs[0].el)return cs[0];for(let e=1;e<cs.length;e++){const t=cs[e-1],n=cs[e];if(i<=n.el){const s=(i-t.el)/(n.el-t.el),r=(a,o)=>[a[0]+(o[0]-a[0])*s,a[1]+(o[1]-a[1])*s,a[2]+(o[2]-a[2])*s];return{el:i,zenith:r(t.zenith,n.zenith),horizon:r(t.horizon,n.horizon),glow:r(t.glow,n.glow),sunlight:r(t.sunlight,n.sunlight),cloudLit:r(t.cloudLit,n.cloudLit),cloudShade:r(t.cloudShade,n.cloudShade)}}}return cs[cs.length-1]}const WM=`
uniform vec3 sunDir, zenith, horizon, glow, cloudLit, cloudShade, cityGlow; uniform float time, cover, starsA, gloom, flash;
varying vec3 vDir;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0.0, a=0.5; for(int k=0;k<6;k++){ s+=a*vn(p); p=p*2.02+vec2(1.7,9.2); a*=0.5; } return s; }
void main(){
  vec3 d = normalize(vDir);
  float up = max(d.y, 0.0);
  vec3 c = mix(horizon, zenith, pow(up, 0.45));
  // Warm glow toward the sun, strongest low down; a little on the far side too (the "belt").
  vec2 dh = normalize(d.xz + 1e-5), sh = normalize(sunDir.xz + 1e-5);
  float toward = 0.5 + 0.5*dot(dh, sh);
  // Overcast (gloom): the sky one flat grey of the horizon's brightness, no sun's glow or disc through it.
  vec3 grey = vec3(dot(horizon, vec3(0.3, 0.5, 0.2))) * vec3(0.97, 1.0, 1.04);
  c = mix(c, grey * mix(1.0, 0.85, up), gloom * 0.85);
  c = mix(c, glow, pow(toward, 3.0) * exp(-up*5.0) * 0.85 * (1.0 - gloom));
  c += glow * pow(max(dot(d, sunDir), 0.0), 64.0) * 0.6 * (1.0 - gloom);       // halo
  c += vec3(1.0,0.96,0.88) * 30.0 * smoothstep(0.9997, 0.99995, dot(d, sunDir)) * (1.0 - gloom * 0.98) * (1.0 - cover * 0.7); // disc
  c += cityGlow * exp(-up*9.0);                                                 // the city's glow low down
  // Clouds on a layer overhead, thinning toward the horizon.
  if (d.y > 0.01) {
    vec2 uv = d.xz / (d.y + 0.08) * 1.6 + vec2(time*0.004, time*0.0015);
    float n = fbm(uv);
    float dens = smoothstep(1.0 - cover, 1.0 - cover + 0.28, n) * smoothstep(0.01, 0.12, d.y);
    float lit = clamp(0.55 + 2.2*(n - fbm(uv + sunDir.xz*0.15)), 0.0, 1.0);   // brighter where the cloud thins toward the sun
    vec3 cc = mix(cloudShade, cloudLit, lit * (1.0 - 0.7 * gloom)) + cityGlow * 0.6;
    cc = mix(cc, grey * (0.8 + 0.25 * n), gloom * 0.7);                       // an overcast deck: grey, soft, unlit
    cc = mix(cc, glow, pow(toward,4.0)*0.35*exp(-up*3.0));
    c = mix(c, cc, dens*0.92);
  }
  c += vec3(0.75, 0.78, 0.9) * flash * (0.6 + 0.4 * up);                     // lightning in the cloud
  // Below the horizon: the haze colour (the ground covers it anyway).
  if (d.y < 0.0) c = horizon * 0.9;
  gl_FragColor = vec4(c, 1.0);
}`;function Kd(){return new Zt({side:cn,depthWrite:!1,uniforms:{sunDir:{value:new I(0,1,0)},zenith:{value:new xe},horizon:{value:new xe},glow:{value:new xe},cloudLit:{value:new xe},cloudShade:{value:new xe},cityGlow:{value:new xe},time:{value:0},cover:{value:.42},starsA:{value:0},gloom:{value:0},flash:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:WM})}function jM(i,e,t,n){const s=Kd(),r=new Ye(new xa(45e3,48,24),s);r.renderOrder=-2,i.add(r);const a=[],o=(()=>{let A=9;return()=>(A=A*16807%2147483647)/2147483647})();for(let A=0;A<2500;A++){const M=2*Math.PI*o(),S=.06+.94*o(),E=Math.sqrt(1-S*S);a.push(Math.cos(M)*E*3e4,S*3e4,Math.sin(M)*E*3e4)}const c=new Cn(new Ze().setAttribute("position",new Ge(a,3)),new Rn({color:16777215,size:1.5,sizeAttenuation:!1,transparent:!0,depthWrite:!1,fog:!1}));c.renderOrder=-1,c.visible=!1,i.add(c);const l=new Xy(15659768,5595199,1);i.add(l);const h=new Xp(16777215,2);h.castShadow=!0,h.shadow.mapSize.set(4096,4096),Object.assign(h.shadow.camera,{left:-2600,right:2600,top:2600,bottom:-2600,near:10,far:8e3}),h.shadow.bias=-4e-4,h.shadow.normalBias=1.5,h.shadow.camera.layers.enable(1),i.add(h,h.target),i.fog=new jh(12571622,4e-5);const d=new rh(e),u=new Xh,f=Kd();u.add(new Ye(new xa(100,48,24),f));let g=999,x=null;const p=new I(0,1,0),m=performance.now(),_={cover:.42,gloom:0,visM:2e4},v={cover:.42,gloom:0,visM:2e4};let b=0;return{sunLight:h,weather:_,update(A,M){for(const C of["cover","gloom","visM"])v[C]+=(_[C]-v[C])*.03;const S=Jp(t,n,A),E=Math.PI/180,w=VM(S.el),y=new I(Math.sin(S.az*E)*Math.cos(S.el*E),Math.sin(S.el*E),-Math.cos(S.az*E)*Math.cos(S.el*E)),P=1-pt.smoothstep(S.el,-12,-4);for(const C of[s,f]){const D=C.uniforms;D.sunDir.value.copy(y),D.zenith.value.setRGB(...w.zenith),D.horizon.value.setRGB(...w.horizon),D.glow.value.setRGB(...w.glow),D.cloudLit.value.setRGB(...w.cloudLit),D.cloudShade.value.setRGB(...w.cloudShade),D.cityGlow.value.setRGB(.055*P,.035*P,.022*P),D.time.value=(performance.now()-m)/1e3,D.cover.value=v.cover,D.gloom.value=v.gloom,D.flash.value=_.flash??0}r.position.copy(M),c.position.copy(M);const F=pt.clamp((S.el+6)/16,0,1);y.angleTo(p)>.15*Math.PI/180&&p.copy(y);const O=5200/4096,U=C=>Math.round(C/O)*O,G=new I(U(M.x),U(M.y),U(M.z));if(h.position.copy(G).addScaledVector(p,4e3),h.target.position.copy(G),h.color.setRGB(...w.sunlight),h.intensity=2.6*pt.smoothstep(S.el,-1,4)*(1-.88*v.gloom)*(1-.25*Math.max(v.cover-.5,0)),l.color.setRGB(w.zenith[0]*.5+w.horizon[0]*.5,w.zenith[1]*.5+w.horizon[1]*.5,w.zenith[2]*.5+w.horizon[2]*.5).multiplyScalar(1.6),l.color.add(new xe(.11,.095,.08).multiplyScalar(P)),l.intensity=.9+.5*v.gloom*F+2.5*(_.flash??0),v.gloom>0){const C=(w.horizon[0]*.3+w.horizon[1]*.5+w.horizon[2]*.2)*1.6;l.color.lerp(new xe(C,C*1.02,C*1.06),v.gloom*.7)}const k=i.fog;if(k.color.setRGB(...w.horizon),v.gloom>0){const C=w.horizon[0]*.3+w.horizon[1]*.5+w.horizon[2]*.2;k.color.lerp(new xe(C,C*1.01,C*1.04),v.gloom)}return k.density=4e-5-2e-5*P+Math.max(0,2/Math.max(v.visM,300)-2/15e3),Math.abs(v.gloom-b)>.05&&(g=999),Math.abs(S.el-g)>.5&&(g=S.el,b=v.gloom,x?.dispose(),x=d.fromScene(u,.02),i.environment=x.texture,i.environmentIntensity=.5+.5*P),F}}}const ki=35,Bi=25;class XM{constructor(e,t=6e3,n=1e4){this.nRain=t,this.nSnow=n,this.drops=new Float32Array(t*3),this.flakes=new Float32Array(n*3),this.seed=new Float32Array(n);const s=()=>Math.random();for(let o=0;o<t;o++)this.drops.set([(s()-.5)*ki*2,s()*Bi,(s()-.5)*ki*2],o*3);for(let o=0;o<n;o++)this.flakes.set([(s()-.5)*ki*2,s()*Bi,(s()-.5)*ki*2],o*3),this.seed[o]=s()*100;const r=new Ze().setAttribute("position",new rt(new Float32Array(t*6),3));this.rain=new Up(r,new Yh({color:10134704,transparent:!0,opacity:.5,depthWrite:!1}));const a=new Ze().setAttribute("position",new rt(new Float32Array(n*3),3));this.snow=new Cn(a,new Rn({color:16777215,size:.2,map:ni(),transparent:!0,opacity:.9,depthWrite:!1}));for(const o of[this.rain,this.snow])o.frustumCulled=!1,o.visible=!1,e.add(o)}rain;snow;drops;flakes;seed;kind;amount=0;want=0;flashAt=0;nextFlash=0;flash=0;set(e,t,n){this.kind=e,this.want=e?t?.35:n||e==="storm"?1:.65:0}update(e,t,n=270,s=8,r=0){this.amount+=(this.want-this.amount)*Math.min(e*.5,1);const a=this.kind==="snow",o=this.amount>.01;this.rain.visible=o&&!a,this.snow.visible=o&&a;const c=(n+180)*Math.PI/180,l=Math.min(s,30)*.514,h=Math.sin(c)*l,d=-Math.cos(c)*l,u=(x,p,m)=>x-Math.floor((x-(p-m))/(2*m))*2*m;if(this.rain.visible){const x=Math.floor(this.nRain*this.amount),p=this.rain.geometry.getAttribute("position"),m=p.array,_=-9,v=h*.5,b=d*.5,A=.13;for(let M=0;M<x;M++){const S=M*3;let E=this.drops[S]+v*e,w=this.drops[S+1]+_*e,y=this.drops[S+2]+b*e;w<t.y-6&&(w+=Bi),E=u(E,t.x,ki),y=u(y,t.z,ki),w>t.y+Bi-6&&(w-=Bi),this.drops[S]=E,this.drops[S+1]=w,this.drops[S+2]=y,m.set([E,w,y,E-v*A,w-_*A,y-b*A],M*6)}p.needsUpdate=!0,this.rain.geometry.setDrawRange(0,x*2),this.rain.material.opacity=(.35+.3*this.amount)*(1-.3*r)}if(this.snow.visible){const x=Math.floor(this.nSnow*this.amount),p=this.snow.geometry.getAttribute("position"),m=p.array,_=performance.now()/1e3;for(let b=0;b<x;b++){const A=b*3,M=this.seed[b];let S=this.flakes[A]+(h*.35+Math.sin(_*.9+M)*.4)*e,E=this.flakes[A+1]-(.9+.4*(M%1))*e,w=this.flakes[A+2]+(d*.35+Math.cos(_*.7+M*1.3)*.4)*e;E<t.y-6&&(E+=Bi),S=u(S,t.x,ki),w=u(w,t.z,ki),E>t.y+Bi-6&&(E-=Bi),this.flakes[A]=S,this.flakes[A+1]=E,this.flakes[A+2]=w,m[A]=S,m[A+1]=E,m[A+2]=w}p.needsUpdate=!0,this.snow.geometry.setDrawRange(0,x);const v=.5+.5*r;this.snow.material.color.setRGB(v,v,v*1.02)}const f=performance.now()/1e3;this.kind==="storm"&&this.amount>.5&&(this.nextFlash||(this.nextFlash=f+4+Math.random()*10),f>this.nextFlash&&(this.flashAt=f,this.nextFlash=f+8+Math.random()*22));const g=f-this.flashAt;this.flash=g<.35?g<.06?1:g<.12?.25:g<.2?.8:.8*(1-(g-.2)/.15):0}}const $d=2e4,qM=8,YM=3,KM=3,$M=1,js=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Jc=i=>i.charAt(0).toLowerCase()+i.slice(1),JM=[[/^Taking off from/,"Took off from",45e3],[/^Pushing back from/,"Pushed back from",18e4],[/^Slowing on/,"Landed on",6e4]];function ZM(i,e){for(const[t,n,s]of JM)if(t.test(i)&&e>s)return i.replace(t,n);return i}class QM{constructor(e,t,n,s=()=>!1){this.follow=t,this.here=n,this.ghosts=s,this.el.className="field",this.el.innerHTML='<button class="head" aria-expanded="false"><b>On the field</b><span>MSP</span><i aria-hidden="true">▾</i></button>',this.el.appendChild(this.list),this.el.querySelector(".head").addEventListener("click",()=>{this.open=!this.open,this.el.classList.toggle("open",this.open),this.el.querySelector(".head").setAttribute("aria-expanded",String(this.open))}),this.list.addEventListener("click",r=>{const a=r.target.closest("[data-hex]");a&&!a.classList.contains("gone")&&this.follow(a.dataset.hex)}),e.appendChild(this.el),setInterval(()=>this.render(),1e3)}el=document.createElement("section");list=document.createElement("div");log=[];ahead=[];specials=[];notes=[];ghostBoard={};summonBoard={};open=!1;compact=!1;drawn="";set(e,t,n,s,r){this.log=e??[],this.specials=t??[],this.ahead=n??[],this.ghostBoard=s??{},this.summonBoard=r??{},this.render()}rows(){const e=Date.now()-$d;return this.log.filter(t=>t.t<=e&&!t.ghost&&!t.summon).sort((t,n)=>n.t-t.t)}refresh(){this.render()}note(e){this.notes.push(e),this.notes.length>10&&this.notes.shift(),this.render()}setCompact(e){e!==this.compact&&(this.compact=e,this.el.classList.toggle("compact",e),this.render())}render(){const e=Date.now()-$d,t=this.ghosts(),n=t?this.ghostBoard:{},s=this.summonBoard,r=[...this.ahead,...(n.ahead??[]).map(p=>({...p,ghost:!0})),...(s.ahead??[]).map(p=>({...p,summon:!0}))].filter(p=>p.t<=e&&(p.end==null||p.end>e)&&this.here(p.hex)).map(p=>({...p,left:p.eta!=null?(p.eta-e)/1e3:p.soon})).sort((p,m)=>p.left-m.left).slice(0,this.compact?$M:KM),a=new Set(r.map(p=>p.hex)),o=[...this.log,...this.notes,...(n.log??[]).map(p=>({...p,ghost:!0})),...(s.log??[]).map(p=>({...p,summon:!0}))].filter(p=>p.t<=e).sort((p,m)=>m.t-p.t).filter(p=>!a.has(p.hex)&&!!a.add(p.hex)).slice(0,this.compact?YM:qM).map(p=>({...p,text:ZM(p.text,e-p.t)})),c=p=>{const m=Math.floor((e-p)/6e4);return m<1?"now":m<60?`${m} min`:`${Math.floor(m/60)} h`},l=p=>p<20?" now":p<50?" in under a minute":p<90?" in about a minute":` in about ${Math.round(p/60)} minutes`,h=p=>`${p.ghost?'<i class="gh">GHOST</i>':p.summon?'<i class="sm">SUMMONED</i>':""}<b>${js(p.flight??p.hex.toUpperCase())}</b>`,d=p=>p.ghost?" ghost":p.summon?" summon":"",u=r.map(p=>`<button class="row soon${d(p)}" data-hex="${p.hex}"><span class="what">${h(p)} ${js(Jc(p.text))}${p.eta!=null?l(p.left):""}</span></button>`),f=o.map(p=>`<button class="row${d(p)}${this.here(p.hex)?"":" gone"}" data-hex="${p.hex}"><span class="what">${h(p)} ${js(Jc(p.text))}</span><span class="when">${c(p.t)}</span></button>`),g=[...this.specials.map(p=>`<button class="row special${this.here(p.hex)?"":" gone"}" data-hex="${p.hex}"><span class="what"><b>${js(p.livery)}</b> ${js(p.flight??"")}${p.doing?` · ${js(Jc(p.doing))}`:""}</span><span class="when">✦</span></button>`),...u.length?['<div class="sub">About to happen</div>',...u,...f.length?['<div class="sub">Just happened</div>']:[]]:[],...f],x=g.length?g.join(""):'<div class="quiet">Quiet for now. Landings, takeoffs and gate arrivals show up here.</div>';x!==this.drawn&&(this.list.innerHTML=x,this.drawn=x)}}const Jn=2,Jd=1300;class e1{constructor(e){this.s=e,this.canvas.className="groundmap"}canvas=document.createElement("canvas");field;x0=0;y1=0;drawField(){const e=this.s,t=[...e.runways.flatMap(u=>u.pts),...e.areas.flatMap(u=>u.ring),...e.paths.flatMap(u=>u.pts)],n=t.map(u=>u[0]),s=t.map(u=>u[1]);this.x0=Math.min(...n)-400;const r=Math.max(...n)+400,a=Math.min(...s)-400;this.y1=Math.max(...s)+400;const o=document.createElement("canvas");o.width=Math.ceil((r-this.x0)/Jn),o.height=Math.ceil((this.y1-a)/Jn);const c=o.getContext("2d"),l=u=>[(u[0]-this.x0)/Jn,(this.y1-u[1])/Jn];c.fillStyle="#1d2531",c.fillRect(0,0,o.width,o.height);const h=(u,f)=>{c.beginPath(),u.forEach((g,x)=>{const[p,m]=l(g);x?c.lineTo(p,m):c.moveTo(p,m)}),c.closePath(),c.fillStyle=f,c.fill()},d=(u,f,g,x=[])=>{c.beginPath(),u.forEach((p,m)=>{const[_,v]=l(p);m?c.lineTo(_,v):c.moveTo(_,v)}),c.lineWidth=f/Jn,c.strokeStyle=g,c.setLineDash(x),c.lineCap="round",c.lineJoin="round",c.stroke(),c.setLineDash([])};for(const u of e.areas)u.rgb[1]-u.rgb[0]>.03||h(u.ring,"#323b4a");for(const u of e.paths)u.rgb[0]<.8&&d(u.pts,u.w,"#3c4657");for(const u of e.runways)d(u.pts,u.w,"#4d5870"),d(u.pts,1.2,"rgba(255,255,255,0.55)",[30/Jn,20/Jn]);for(const u of e.buildings)h(u.ring,u.kind==="terminal"?"#56627a":"#3f4859");c.font="600 26px -apple-system, system-ui, sans-serif",c.fillStyle="rgba(255,255,255,0.8)",c.textAlign="center",c.textBaseline="middle";for(const u of e.runways){const[f,g]=u.pts,[x,p]=u.ref.split("/"),m=Math.hypot(g[0]-f[0],g[1]-f[1]),_=(g[0]-f[0])/m,v=(g[1]-f[1])/m,b=(Math.atan2(_,v)*180/Math.PI+360)%360,A=E=>Math.abs(((parseInt(E)*10-b)%360+540)%360-180),[M,S]=p&&A(p)<A(x)?[p,x]:[x,p];for(const[E,w,y]of[[f,M,1],[g,S,-1]]){if(!w)continue;const[P,F]=l([E[0]+_*90*y,E[1]+v*90*y]);c.fillText(w,P,F)}}this.field=o}draw(e,t,n,s,r){this.field||this.drawField();const a=this.canvas,o=Math.min(devicePixelRatio,2),c=a.clientWidth||288,l=a.clientHeight||170;a.width!==Math.round(c*o)&&(a.width=Math.round(c*o),a.height=Math.round(l*o));const h=a.getContext("2d");h.setTransform(o,0,0,o,0,0);const d=c/Jd,u=(A,M)=>[c/2+(A-e[0])*d,l/2-(M-e[1])*d],f=(e[0]-this.x0)/Jn,g=(this.y1-e[1])/Jn,x=Jd/Jn,p=x*l/c;h.fillStyle="#1d2531",h.fillRect(0,0,c,l),h.drawImage(this.field,f-x/2,g-p/2,x,p,0,0,c,l);const m=(A,M,S,E=[])=>{A.length<2||(h.beginPath(),A.forEach(([w,y],P)=>{const[F,O]=u(w,y);P?h.lineTo(F,O):h.moveTo(F,O)}),h.strokeStyle=M,h.lineWidth=S,h.setLineDash(E),h.lineCap="round",h.lineJoin="round",h.stroke(),h.setLineDash([]))},_=[],v=[e];for(let A=0;s&&A+2<s.length+2&&A<s.length;A+=3)(s[A]<=n?_:v).push([s[A+1],s[A+2]]);_.push(e),m(_,"rgba(159,208,255,0.95)",3);const b=[];for(let A=0;r?.route&&A<r.route.length;A+=2)b.push([r.route[A],r.route[A+1]]);if(m([...v,...b],"rgba(159,208,255,0.75)",2.2,[5,5]),r?.target){const[A,M]=u(r.target.x,r.target.y),S=r.target.kind==="gate"?`Gate ${r.target.name}`:r.target.kind==="on"?`On ${r.target.name}`:`Likely ${r.target.name}`;h.font="600 11px -apple-system, system-ui, sans-serif";const E=h.measureText(S).width+12,w=r.target.kind==="either",y=!w&&Math.hypot(A-c/2,M-l/2)<40,P=w?c/2:Math.min(Math.max(A,E/2+4),c-E/2-4),F=w?16:Math.min(Math.max(y?l/2+26:M-14,10),l-10);!w&&r.target.kind!=="on"&&(h.beginPath(),h.arc(Math.min(Math.max(A,4),c-4),Math.min(Math.max(M,4),l-4),4,0,Math.PI*2),h.fillStyle="#9fd0ff",h.fill()),h.fillStyle="rgba(18,26,43,0.9)",h.beginPath(),h.roundRect(P-E/2,F-9,E,18,9),h.fill(),h.fillStyle="#dbe8f6",h.textAlign="center",h.textBaseline="middle",h.fillText(S,P,F)}h.save(),h.translate(c/2,l/2),h.rotate(t),h.fillStyle="#ffffff",h.strokeStyle="rgba(0,0,0,0.5)",h.lineWidth=1,h.scale(.9,.9),h.fill(Zd),h.stroke(Zd),h.restore()}}const Zd=new Path2D("M0,-10 C1.2,-10 1.5,-8 1.5,-6 L1.5,-2 L9,2.5 L9,4.5 L1.5,2.5 L1.2,7 L4,9 L4,10.3 L0,9.3 L-4,10.3 L-4,9 L-1.2,7 L-1.5,2.5 L-9,4.5 L-9,2.5 L-1.5,-2 L-1.5,-6 C-1.5,-8 -1.2,-10 0,-10 Z"),t1=.3048,n1=.514444;class i1{constructor(e,t,n){this.close=t,n&&(this.map=new e1(n)),this.el.className="card",this.el.hidden=!0,e.appendChild(this.el);let s=null,r=!1;this.el.addEventListener("pointerdown",a=>{!ef()||a.target.closest(".x")||(s=a.clientY,r=!1)}),this.el.addEventListener("pointermove",a=>{s!=null&&Math.abs(a.clientY-s)>8&&(r=!0)}),this.el.addEventListener("pointerup",a=>{if(s==null)return;const o=a.clientY-s;if(s=null,!r){this.half||this.setHalf(!0);return}o<-30?this.setHalf(!0):o>30&&(this.half?this.setHalf(!1):this.close())})}el=document.createElement("aside");hex=null;lastKm=0;trend=0;map;half=!1;setHalf(e){this.half=e,this.el.classList.toggle("half",e),e&&(this.el.scrollTop=0)}coverPx(){return!ef()||this.el.hidden?0:this.el.getBoundingClientRect().height}show(e){if(!e){this.el.hidden=!0,this.hex=null,document.body.classList.remove("sheet");return}if(e.hex===this.hex)return;if(this.hex=e.hex,this.trend=0,this.lastKm=0,this.setHalf(!1),document.body.classList.add("sheet"),this.ghost=!!e.ghost,this.el.classList.toggle("ghost",this.ghost),this.summon=e.summon,this.el.classList.toggle("summon",!!e.summon),e.ghost){this.showGhost(e.ghost,e.cr?.look?.drawing);return}if(e.summon){this.showSummon(e.summon,e.cr?.look?.drawing);return}const t={...e.cr?.look??{plain:!0},drawing:e.cr?.look?.drawing},n=(e.flight??"").trim()||e.r||e.hex.toUpperCase();this.el.innerHTML=`
      <i class="grab" aria-hidden="true"></i><button class="x" aria-label="Close">✕</button>
      ${t.drawing?`<div class="art"><img alt="" src="${t.drawing}"></div>`:""}
      <div class="body">
        <div class="who"><b>${Gt(n)}</b>${t.airline?`<span>${Gt(t.airline)}</span>`:""}</div>
        ${t.livery?`<div class="livery">${Gt(t.livery)}</div>`:""}
        ${e.staged?'<div class="livery">Staged, not a real flight</div>':""}
        <div class="route"></div>
        <div class="doing"></div>
        <div class="what">${[t.type,e.r].filter(Boolean).map(s=>Gt(String(s))).join(" · ")}</div>
        <div class="now"></div>
      </div>`,this.map&&(this.map.canvas.style.display="none",this.el.querySelector(".body").appendChild(this.map.canvas)),this.el.querySelector(".x").addEventListener("click",()=>this.close()),this.el.hidden=!1}ghost=!1;summon;showSummon(e,t){this.el.innerHTML=`
      <i class="grab" aria-hidden="true"></i><button class="x" aria-label="Close">✕</button>
      ${t?`<div class="art"><img alt="" src="${t}"></div>`:""}
      <div class="body">
        <div class="summonhead">SUMMONED</div>
        <div class="who"><b>${Gt(e.airline)}</b></div>
        ${e.scheme?`<div class="summonscheme">${Gt(e.scheme)}</div>`:""}
        <div class="what">${Gt(e.typeName)}</div>
        <div class="summonplan"></div>
        <div class="summonline">Summoned. Not a real flight. It's here for a few minutes, then it heads off.</div>
        <div class="now"></div>
      </div>`,this.el.querySelector(".x").addEventListener("click",()=>this.close()),this.el.hidden=!1}plan(e,t){const n=(e.slot-t)/1e3,s=Math.max(Math.round(n),0),r=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;return e.arriving?n>0?`Landing on ${e.runway} in ${r}`:`Landed on ${e.runway}`:n>0?`Taking off from ${e.runway} in ${r}`:`Took off from ${e.runway}, climbing out`}showGhost(e,t){const n=e.fromCity??e.from,s=e.toCity??e.to,r=e.trip?`${e.short} flew ${n}–${s} on ${e.typeName}s about ${e.year}. This one is a special flight that flies every night. Not a real plane.`:e.flight?`${e.flight} flew ${n}–${s} at this hour in ${e.year}. Ghost flights fly old airlines' real flights at night. Not a real plane.`:`${e.short} flew this route in ${e.year}. Ghost flights retrace old routes after midnight. Not a real plane.`;this.el.innerHTML=`
      <i class="grab" aria-hidden="true"></i><button class="x" aria-label="Close">✕</button>
      ${t?`<div class="art"><img alt="" src="${t}"></div>`:""}
      <div class="body">
        <div class="ghosthead">GHOST FLIGHT · ${e.year}</div>
        <div class="who"><b>${Gt(e.name)}</b>${e.flight?`<span>${Gt(e.flight)}</span>`:""}</div>
        <div class="route">${Gt(n)} <i>→</i> ${Gt(s)}</div>
        <div class="what">${[e.registration?`${e.registration} (${e.year})`:"",e.typeName].filter(Boolean).map(a=>Gt(a)).join(" · ")}</div>
        <div class="ghostline">${Gt(r)}</div>
        ${e.channel?`<a class="ghostlink" href="https://ghostflights.tv/" target="_blank" rel="noopener">On ghostflights.tv, channel ${e.channel}</a>`:""}
        <div class="now"></div>
      </div>`,this.el.querySelector(".x").addEventListener("click",()=>this.close()),this.el.hidden=!1}update(e,t,n,s,r){if(this.el.hidden)return;if(this.summon){const o=this.el.querySelector(".summonplan"),c=this.plan(this.summon,r);o&&o.textContent!==c&&(o.textContent=c)}else this.ghost||this.shared(e,r);const a=Math.hypot(e.shown.x-s.x,e.shown.y-s.y,e.shown.z-s.z)/1e3;this.numbers(e,t,n,a)}shared(e,t){const n=e.ac?.cr,s=n?.route,r=s?`${Gt(s.from.city??s.from.code??"")} <small>${Gt(s.from.code??"")}</small> <i>→</i> ${Gt(s.to.city??s.to.code??"")} <small>${Gt(s.to.code??"")}</small>`+(s.doubt?`<div class="doubt">unconfirmed · ${Gt(s.doubt)}</div>`:""):"",a=this.el.querySelector(".route");a.innerHTML!==r&&(a.innerHTML=r,a.classList.toggle("doubtful",!!s?.doubt));const o=(n?.story??[]).filter(f=>f.t<=t),c=o.at(-1),l=o.at(-2),h=c?Gt(c.text)+(l&&c.t-l.t<10*6e4&&s1(l.text,c.text)?` <small>· ${Gt(l.text.toLowerCase())} ${Qd(t-l.t)}</small>`:` <small>· ${Qd(t-c.t,!0)}</small>`):"",d=this.el.querySelector(".doing");d.innerHTML!==h&&(d.innerHTML=h);const u=e.ac?.cr;if(this.map){const f=e.ground&&!!u?.trail;this.map.canvas.style.display=f?"":"none",f&&this.map.draw([e.shown.x,-e.shown.z],e.heading,t,u.trail,u.taxi)}}numbers(e,t,n,s){this.lastKm&&(this.trend+=((s-this.lastKm)*1e3-this.trend)*.05),this.lastKm=s;const r=s/1.609,a=t/n1*1.15078,c=[e.ground||e.shown.y<3?a<3?"Stopped":"On the ground":`${(Math.round((e.shown.y+n)/t1/100)*100).toLocaleString("en-US")} ft`,a>=3?`${Math.round(a)} mph`:"",`${r<10?r.toFixed(1):Math.round(r)} mi`,Math.abs(this.trend)>.05?this.trend<0?"closer":"away":""].filter(Boolean),l=this.el.querySelector(".now");l&&(l.textContent=c.join(" · "))}}const s1=(i,e)=>/^(Landed|Took off|Left|At gate|Pushing back)/.test(i)&&!e.startsWith(i.split(" ")[0]),Qd=(i,e=!1)=>{const t=Math.round(i/6e4);return t<1?"just now":e?`for ${t} min`:`${t} min ago`},ef=()=>innerWidth<=600,Gt=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Zc=343,tf=1.7,Xs={idle:.06,aftBoost:.65,refM:260,zoom:1,whineFar:1400};function r1(i,e,t,n,s,r,a=0){if(n<=.01&&a<=.01)return null;const o=Math.max(Math.hypot(i.x,i.y,i.z),40);if(o>=15e3)return null;const c=(i.x*r.dir.x+i.y*r.dir.y+i.z*r.dir.z)/o,l=Math.acos(Math.min(Math.max(c,-1),1)),h=r.zoom>1.05?Math.min(Math.max(1-l/(r.half*1.3),0),1)**2:0,d=Math.max(o/(1+(r.zoom**.7-1)*h*Xs.zoom),40),u=r.zoom>1.05?1/Math.sqrt(r.zoom)+(1-1/Math.sqrt(r.zoom))*h:1,f=Math.hypot(e.x,e.y),g=f>20?Math.atan2(e.z,f):0,x=Math.sin(s)*Math.cos(g),p=Math.cos(s)*Math.cos(g),m=Math.sin(g),_=Math.acos(Math.min(Math.max(-(x*i.x+p*i.y+m*i.z)/o,-1),1))*180/Math.PI,v=Math.min(Math.max((_-60)/100,0),1),b=.5+.5*_/180+Xs.aftBoost*Math.exp(-(((_-140)/40)**2)),A=(Xs.idle+(1-Xs.idle)*n**1.5)*b,M=Math.min(Xs.refM/d,1.6)*A*u;if(M<.004)return null;const S=Math.min(700/d,1),E=180+2200*S**1.5*(.6+.4*n),w=-(i.x*e.x+i.y*e.y+i.z*e.z)/o,y=Math.min(Math.max(Zc/(Zc-w),.7),1.4),P=Math.hypot(i.x,i.y),F=Math.max(i.z,1),O=(Math.hypot(P,F+tf)-Math.hypot(P,F-tf))/Zc,U=(Math.atan2(i.x,i.y)*180/Math.PI-t)*Math.PI/180,G=Math.exp(-d/Xs.whineFar)*(.3+.7*(1-v))*(.25+.75*n);return{gain:M,cutoffHz:E*y,pan:Math.sin(U),pitch:y,combSec:Math.max(O,2e-4),spool:n,aft:v,whine:G,roll:a}}class a1{ctx;node;master;on=!1;slots=[null,null,null,null,null,null,null];chimeBuf;chime(){if(this.hushed||!this.on||!this.ctx||!this.chimeBuf)return;const e=this.ctx.createBufferSource(),t=this.ctx.createGain();t.gain.value=.7,e.buffer=this.chimeBuf,e.connect(t).connect(this.master),e.start()}async toggle(){if(!this.ctx){this.ctx=new AudioContext,await this.ctx.audioWorklet.addModule("/sound-worklet.js"),this.node=new AudioWorkletNode(this.ctx,"skyarium-sound",{outputChannelCount:[2]}),this.master=this.ctx.createGain(),this.master.gain.value=0;const e=new DynamicsCompressorNode(this.ctx,{threshold:-10,knee:8,ratio:6,attack:.01,release:.3});this.node.connect(this.master).connect(e).connect(this.ctx.destination),fetch("/sounds/flightwall_chime.wav").then(t=>t.arrayBuffer()).then(t=>this.ctx.decodeAudioData(t)).then(t=>{this.chimeBuf=t}).catch(()=>{})}return this.on=!this.on,this.on&&await this.ctx.resume(),this.master.gain.setTargetAtTime(this.on?1:0,this.ctx.currentTime,.3),this.node.port.postMessage({breeze:.4}),this.on}tune(e){this.node?.port.postMessage({tune:e})}breeze(e){this.node?.port.postMessage({breeze:e})}hushed=!1;hush(e){this.hushed=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e||!this.on?0:1,this.ctx.currentTime,e?.01:.3)}update(e,t){if(!this.on||!this.node)return;const n=t.filter(h=>h.v.gain>.003).sort((h,d)=>d.v.gain-h.v.gain),s=n.slice(0,this.slots.length),r=n.slice(this.slots.length),a=r.reduce((h,d)=>h+d.v.gain*d.v.gain,0),o={level:Math.sqrt(a)*(e?.35:.7),spool:r.length?r.reduce((h,d)=>h+d.v.spool,0)/r.length:0},c=e?.35:.7;this.slots=this.slots.map(h=>h&&s.some(d=>d.hex===h)?h:null);for(const h of s)if(!this.slots.includes(h.hex)){const d=this.slots.indexOf(null);d>=0&&(this.slots[d]=h.hex)}const l=[e,...this.slots.map(h=>{const d=s.find(u=>u.hex===h);return d?{...d.v,gain:d.v.gain*c}:null})];this.node.port.postMessage({voices:l,field:o})}}const ho=["A","B","C","D","E","F","G","H","I","J","K","L"],nf=["Time (CT)","Flight","Aircraft","Movement","Rwy / Gate","Status"],Qc=48,sf="Q4 Ops Review.xlsx",o1="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="2" fill="#5f6b5f"/><path d="M1 6h14M1 10h14M6 1v14M11 1v14" stroke="#fff" stroke-width="1"/></svg>'),c1=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"2-digit",minute:"2-digit",hour12:!1}),l1=[[/^pushing back/i,"Departure","Pushback"],[/^lin(ing|ed) up/i,"Departure","Line-up"],[/^(taking|took) off/i,"Departure","Airborne"],[/^land/i,"Arrival","Landed"],[/^at gate/i,"Arrival","At gate"]];function h1(i){const[,e,t]=l1.find(([s])=>s.test(i.text))??[null,"",i.text],n=i.text.match(/\b([A-Z]?\d+[LRC]?)$/)?.[1]??"";return[c1.format(new Date(i.t)),i.flight??"",i.type??"",e,n,t]}class u1{constructor(e,t){this.rows=e,this.hush=t,this.el.id="boss",this.el.hidden=!0,document.body.appendChild(this.el),addEventListener("keydown",n=>{if(n.target.closest?.("input, textarea"))return;if((n.key==="b"||n.key==="B")&&!n.metaKey&&!n.ctrlKey&&!n.altKey){n.preventDefault(),n.stopImmediatePropagation(),this.toggle();return}if(!this.on)return;n.stopImmediatePropagation();const s={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1],Enter:[1,0],Tab:[0,1]};s[n.key]&&(n.preventDefault(),this.select(this.sel[0]+s[n.key][0],this.sel[1]+s[n.key][1]))},!0),this.el.addEventListener("pointerdown",n=>{const s=n.target.closest("td[data-r]");s&&this.select(Number(s.dataset.r),Number(s.dataset.c)),n.stopPropagation()})}el=document.createElement("div");on=!1;title=document.title;icon=document.querySelector('link[rel="icon"]');iconHref=this.icon?.href??"";sel=[1,0];cells=[];get shown(){return this.on}toggle(e=!this.on){this.on=e,this.el.hidden=!e,document.title=e?sf:this.title,this.icon&&(this.icon.href=e?o1:this.iconHref),this.hush(e),e&&this.draw()}draw(){const e=new Set,t=this.rows().filter(l=>!e.has(l.hex)&&!!e.add(l.hex)).slice(0,Qc-6).map(h1),n=l=>t.filter(h=>h[3]===l).length,s=t.length,r=s+1;this.cells=[nf,...t];const a=[["Departures",String(n("Departure")),`=COUNTIF(D2:D${r},"Departure")`],["Arrivals",String(n("Arrival")),`=COUNTIF(D2:D${r},"Arrival")`],["Total",String(s),`=COUNTA(B2:B${r})`]];this.formulas=new Map,this.cells.push([]);for(const[l,h,d]of a)this.formulas.set(`${this.cells.length},4`,d),this.cells.push(["","","",l,h]);const o=l=>l.replace(/[&<>"]/g,h=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[h]);let c="";for(let l=0;l<Qc;l++){c+=`<tr><th>${l+1}</th>`;for(let h=0;h<ho.length;h++){const d=this.cells[l]?.[h]??"",u=this.formulas.has(`${l},${h}`);c+=`<td data-r="${l}" data-c="${h}" class="${l===0&&h<nf.length?"h":""}${u?" n":""}">${o(d)}</td>`}c+="</tr>"}this.el.innerHTML=`
      <div class="bar"><span class="doc">${sf}</span><span class="menu">File&nbsp;&nbsp; Edit&nbsp;&nbsp; View&nbsp;&nbsp; Insert&nbsp;&nbsp; Format&nbsp;&nbsp; Data&nbsp;&nbsp; Tools&nbsp;&nbsp; Window&nbsp;&nbsp; Help</span></div>
      <div class="tools"><span>Arial</span><span>10</span><b>B</b><i>I</i><u>U</u><span>$</span><span>%</span><span>.00</span><span>Σ</span></div>
      <div class="fx"><span class="ref"></span><span class="f">fx</span><span class="val"></span></div>
      <div class="grid"><table><thead><tr><th></th>${ho.map(l=>`<th>${l}</th>`).join("")}</tr></thead><tbody>${c}</tbody></table></div>
      <div class="tabs"><span class="on">Movements</span><span>Summary</span><span>Sheet3</span></div>`,this.select(this.sel[0],this.sel[1])}formulas=new Map;select(e,t){e=Math.max(0,Math.min(Qc-1,e)),t=Math.max(0,Math.min(ho.length-1,t)),this.sel=[e,t],this.el.querySelector("td.sel")?.classList.remove("sel");const n=this.el.querySelector(`td[data-r="${e}"][data-c="${t}"]`);n?.classList.add("sel"),n?.scrollIntoView({block:"nearest",inline:"nearest"}),this.el.querySelector(".ref").textContent=`${ho[t]}${e+1}`,this.el.querySelector(".val").textContent=this.formulas.get(`${e},${t}`)??this.cells[e]?.[t]??""}}const Zp="https://skyarium-web.pirateradio.dev".replace(/\/$/,""),d1=(()=>{const i=location.hostname.split(".")[0],e=new URLSearchParams(location.search).get("airport");return/^[a-z]{3}$/.test(i)&&location.hostname.endsWith("skyarium.app")?i:e&&/^[a-z]{3}$/.test(e)?e:"msp"})(),gh=(i,e={})=>fetch(`${Zp}/${d1}${i}`,{...e,headers:{...e.headers??{},"X-Skyarium":"1"}}),rf=i=>i.startsWith("/")?Zp+i:i,f1=new I(0,0,1),p1=new bn(-Math.sqrt(.5),0,0,Math.sqrt(.5)),af=new Kn,m1=new bn,of=new bn,uo=new I;class Vo{on=!1;yaw;pitch;lastYaw;lastPitch;static possible(){return"DeviceOrientationEvent"in window&&matchMedia("(hover: none)").matches}static secure(){return isSecureContext}onEvent=e=>{if(e.alpha==null||e.beta==null||e.gamma==null)return;const t=Math.PI/180,n=(screen.orientation?.angle??window.orientation??0)*t;af.set(e.beta*t,e.alpha*t,-e.gamma*t,"YXZ"),of.setFromEuler(af).multiply(p1).multiply(m1.setFromAxisAngle(f1,-n)),uo.set(0,0,-1).applyQuaternion(of),this.yaw=Math.atan2(uo.x,-uo.z),this.pitch=Math.asin(pt.clamp(uo.y,-1,1))};async start(){const e=DeviceOrientationEvent;try{if(e.requestPermission&&await e.requestPermission()!=="granted")return!1}catch{return!1}return addEventListener("deviceorientation",this.onEvent),this.on=!0,this.lastYaw=this.lastPitch=void 0,!0}stop(){removeEventListener("deviceorientation",this.onEvent),this.on=!1,this.yaw=this.pitch=void 0}step(){if(!this.on||this.yaw==null||this.pitch==null)return null;const e=this.lastYaw,t=this.lastPitch;return this.lastYaw=this.yaw,this.lastPitch=this.pitch,e==null||t==null?null:{dYaw:Math.abs(this.pitch)<1.35?(this.yaw-e+3*Math.PI)%(2*Math.PI)-Math.PI:0,dPitch:this.pitch-t}}}const g1={A20N:"A320neo",A21N:"A321neo",A319:"A319",A320:"A320",A321:"A321",A332:"A330-200",A333:"A330-300",A338:"A330-800",A339:"A330-900",A343:"A340-300",A346:"A340-600",A359:"A350-900",A35K:"A350-1000","A35K-freighter":"A350F",A388:"A380",AT46:"ATR 42-600",AT76:"ATR 72-600",B37M:"737 MAX 7",B38M:"737 MAX 8",B39M:"737 MAX 9",B3XM:"737 MAX 10",B712:"717",B722:"727-200F",B733:"737-300",B734:"737-400",B735:"737-500",B736:"737-600",B737:"737-700",B738:"737-800",B739:"737-900ER",B744:"747-400F","B744-passenger":"747-400",B748:"747-8F","B748-passenger":"747-8",B752:"757-200",B763:"767-300F","B763-passenger":"767-300ER",B778:"777-8",B779:"777-9",B77L:"777F",B77W:"777-300ER",B788:"787-8",B789:"787-9",B78X:"787-10",BCS1:"A220-100",BCS3:"A220-300",C17:"C-17A",C30J:"C-130J",CN35:"CN-235",CRJ2:"CRJ200",CRJ7:"CRJ700",CRJ9:"CRJ900",DH8D:"Dash 8-400",E135:"ERJ-135","E135-erj140":"ERJ-140",E145:"ERJ-145",E170:"E170",E190:"E190",E195:"E195",E275:"E175-E2",E290:"E190-E2",E295:"E195-E2",E45X:"ERJ-145XR",E75L:"E175",MD11:"MD-11F","MD11-passenger":"MD-11",MD82:"MD-80",MD90:"MD-90",A306:"A300-600F",A30B:"A300",B462:"BAe 146-200","B722-passenger":"727-200",B742:"747-200",B74S:"747SP",B753:"757-300",B772:"777-200",CVLT:"Convair 580",DC10:"DC-10",DC91:"DC-9-10",DC93:"DC-9-30",DC95:"DC-9-50",L101:"L-1011","L101-500":"L-1011-500"};class cf extends Tr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new y1(t)}),this.register(function(t){return new M1(t)}),this.register(function(t){return new L1(t)}),this.register(function(t){return new I1(t)}),this.register(function(t){return new D1(t)}),this.register(function(t){return new S1(t)}),this.register(function(t){return new A1(t)}),this.register(function(t){return new E1(t)}),this.register(function(t){return new T1(t)}),this.register(function(t){return new _1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new w1(t)}),this.register(function(t){return new P1(t)}),this.register(function(t){return new C1(t)}),this.register(function(t){return new v1(t)}),this.register(function(t){return new N1(t)}),this.register(function(t){return new U1(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=sa.extractUrlBase(e);a=sa.resolveURL(l,this.path)}else a=sa.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new jp(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Qp){try{a[ot.KHR_BINARY_GLTF]=new F1(e)}catch(d){s&&s(d);return}r=JSON.parse(a[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new K1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case ot.KHR_MATERIALS_UNLIT:a[d]=new x1;break;case ot.KHR_DRACO_MESH_COMPRESSION:a[d]=new O1(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:a[d]=new k1;break;case ot.KHR_MESH_QUANTIZATION:a[d]=new B1;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function b1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class v1{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new xe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],un);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xp(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $y(h),l.distance=d;break;case"spot":l=new Yy(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class x1{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Sn}extendParams(e,t,n){const s=[];e.color=new xe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],un),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(s)}}class _1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class y1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(o,o)}return Promise.all(r)}}class M1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class w1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class S1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],un)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,St)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class A1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class E1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(o[0],o[1],o[2],un),Promise.all(r)}}class T1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class R1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(o[0],o[1],o[2],un),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,St)),Promise.all(r)}}class C1{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class P1{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ri}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class L1{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class I1{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class D1{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class N1{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}}class U1{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==In.TRIANGLES&&l.mode!==In.TRIANGLE_STRIP&&l.mode!==In.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(const g of d){const x=new Xe,p=new I,m=new bn,_=new I(1,1,1),v=new ji(g.geometry,g.material,u);for(let b=0;b<u;b++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,b),c.SCALE&&_.fromBufferAttribute(c.SCALE,b),v.setMatrixAt(b,x.compose(p,m,_));for(const b in c)if(b==="_COLOR_0"){const A=c[b];v.instanceColor=new gs(A.array,A.itemSize,A.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);It.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Qp="glTF",jr=12,lf={JSON:1313821514,BIN:5130562};class F1{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,jr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-jr,r=new DataView(e,jr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===lf.JSON){const l=new Uint8Array(e,jr+a,o);this.content=n.decode(l)}else if(c===lf.BIN){const l=jr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class O1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const d=bh[h]||h.toLowerCase();o[d]=a[h]}for(const h in e.attributes){const d=bh[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[e.attributes[h]],f=rr[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(const g in f.attributes){const x=f.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}d(f)},o,l,un,u)})})}}class k1{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class B1{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class em extends Ea{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,g=e*l,x=g-l,p=-2*f+3*u,m=f-u,_=1-p,v=m-u+d;for(let b=0;b!==o;b++){const A=a[x+b+o],M=a[x+b+c]*h,S=a[g+b+o],E=a[g+b]*h;r[b]=_*A+v*M+p*S+m*E}return r}}const z1=new bn;class G1 extends em{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return z1.fromArray(r).normalize().toArray(r),r}}const In={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hf={9728:hn,9729:wn,9984:ip,9985:xo,9986:$r,9987:yi},uf={33071:Wi,33648:No,10497:bs},el={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},H1={CUBICSPLINE:void 0,LINEAR:da,STEP:ua},tl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function V1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),i.DefaultMaterial}function ls(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function W1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const d=e[l];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],d=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function j1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function X1(i){let e;const t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nl(t.attributes):e=i.indices+":"+nl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+nl(i.targets[n]);return e}function nl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function vh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function q1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Y1=new Xe;class K1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new b1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new jy(this.options.manager):this.textureLoader=new Qy(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ls(r,o,s),vi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(sa.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=el[s.type],o=rr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new rt(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=el[s.type],l=rr[s.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let x,p;if(f&&f!==d){const m=Math.floor(u/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let v=t.cache.get(_);v||(x=new l(o,m*f,s.count*f/h),v=new Lp(x,f/h),t.cache.add(_,v)),p=new ma(v,c,u%f/h,g)}else o===null?x=new l(s.count*c):x=new l(o,u,s.count*c),p=new rt(x,c,g);if(s.sparse!==void 0){const m=el.SCALAR,_=rr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,A=new _(a[1],v,s.sparse.count*m),M=new l(a[2],b,s.sparse.count*c);o!==null&&(p=new rt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,E=A.length;S<E;S++){const w=A[S];if(p.setX(w,M[S*c]),c>=2&&p.setY(w,M[S*c+1]),c>=3&&p.setZ(w,M[S*c+2]),c>=4&&p.setW(w,M[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return h.magFilter=hf[u.magFilter]||wn,h.minFilter=hf[u.minFilter]||yi,h.wrapS=uf[u.wrapS]||bs,h.wrapT=uf[u.wrapT]||bs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==hn&&h.minFilter!==wn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;const u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(x){const p=new Yt(x);p.needsUpdate=!0,u(p)}),t.load(sa.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),vi(d,a),d.userData.mimeType=a.mimeType||q1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Rn,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Yh,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Pt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[ot.KHR_MATERIALS_UNLIT]){const d=s[ot.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{const d=r.pbrMetallicRoughness||{};if(o.color=new xe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],un),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,St)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=gn);const h=r.alphaMode||tl.OPAQUE;if(h===tl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===tl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Sn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Sn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Sn){const d=r.emissiveFactor;o.emissive=new xe().setRGB(d[0],d[1],d[2],un)}return r.emissiveTexture!==void 0&&a!==Sn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,St)),Promise.all(l).then(function(){const d=new a(o);return r.name&&(d.name=r.name),vi(d,r),t.associations.set(d,{materials:e}),r.extensions&&ls(s,d,r),d})}createUniqueName(e){const t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return df(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=X1(l),d=s[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=df(new Ze,l,t),s[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?V1(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,g=h.length;f<g;f++){const x=h[f],p=a[f];let m;const _=l[f];if(p.mode===In.TRIANGLES||p.mode===In.TRIANGLE_STRIP||p.mode===In.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new Y_(x,_):new Ye(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===In.TRIANGLE_STRIP?m.geometry=Hd(m.geometry,fp):p.mode===In.TRIANGLE_FAN&&(m.geometry=Hd(m.geometry,ih));else if(p.mode===In.LINES)m=new Up(x,_);else if(p.mode===In.LINE_STRIP)m=new Kh(x,_);else if(p.mode===In.LINE_LOOP)m=new J_(x,_);else if(p.mode===In.POINTS)m=new Cn(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&j1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),vi(m,r),p.extensions&&ls(s,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&ls(s,d[0],r),d[0];const u=new Rt;r.extensions&&ls(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(pt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new tc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const d=a[l];if(d){o.push(d);const u=new Xe;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qh(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){const f=s.channels[d],g=s.samplers[f.sampler],x=f.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],g=d[2],x=d[3],p=d[4],m=[];for(let _=0,v=u.length;_<v;_++){const b=u[_],A=f[_],M=g[_],S=x[_],E=p[_];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const w=n._createAnimationTracks(b,A,M,S,E);if(w)for(let y=0;y<w.length;y++)m.push(w[y])}return new ky(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Y1)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Dp:l.length>1?h=new Rt:l.length===1?h=l[0]:h=new It,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),vi(h,r),r.extensions&&ls(n,h,r),r.matrix!==void 0){const d=new Xe;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Rt;n.name&&(r.name=s.createUniqueName(n.name)),vi(r,n),n.extensions&&ls(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++)r.add(c[h]);const l=h=>{const d=new Map;for(const[u,f]of s.associations)(u instanceof Yn||u instanceof Yt)&&d.set(u,f);return h.traverse(u=>{const f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];zi[r.path]===zi.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(zi[r.path]){case zi.weights:l=gr;break;case zi.rotation:l=br;break;case zi.position:case zi.scale:l=vr;break;default:switch(n.itemSize){case 1:l=gr;break;case 2:case 3:default:l=vr;break}break}const h=s.interpolation!==void 0?H1[s.interpolation]:da,d=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const g=new l(c[u]+"."+zi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=vh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof br?G1:em;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $1(i,e,t){const n=e.attributes,s=new On;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){const h=vh(rr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new I,c=new I;for(let l=0,h=r.length;l<h;l++){const d=r[l];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const x=vh(rr[u.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new ii;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function df(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=bh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ct.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ct.workingColorSpace}" not supported.`),vi(i,e),$1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?W1(i,e.targets,t):i})}var ff=function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var _=new Uint8Array(m.length),v=0;v<m.length;++v){var b=m.charCodeAt(v);_[v]=b>96?b-97:b>64?b-39:b+4}for(var A=0,v=0;v<m.length;++v)_[A++]=_[v]<60?n[_[v]]:(_[v]-60)*64+_[++v];return _.buffer.slice(0,A)}function c(m,_,v,b,A,M){var S=r.exports.sbrk,E=v+3&-4,w=S(E*b),y=S(A.length),P=new Uint8Array(r.exports.memory.buffer);P.set(A,y);var F=m(w,v,b,y,A.length);if(F==0&&M&&M(w,E,b),_.set(P.subarray(w,w+v*b)),S(w-S(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(v){var b=v.data;_.pending-=b.count,_.requests[b.id][b.action](b.value),delete _.requests[b.id]},_}function g(m){for(var _="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+p.toString(),v=new Blob([_],{type:"text/javascript"}),b=URL.createObjectURL(v),A=0;A<m;++A)d[A]=f(b);URL.revokeObjectURL(b)}function x(m,_,v,b,A){for(var M=d[0],S=1;S<d.length;++S)d[S].pending<M.pending&&(M=d[S]);return new Promise(function(E,w){var y=new Uint8Array(v),P=u++;M.pending+=m,M.requests[P]={resolve:E,reject:w},M.object.postMessage({id:P,count:m,size:_,source:y,mode:b,filter:A},[y.buffer])})}function p(m){a.then(function(){var _=m.data;try{var v=new Uint8Array(_.count*_.size);c(r.exports[_.mode],v,_.count,_.size,_.source,r.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(b){self.postMessage({id:_.id,count:_.count,action:"reject",value:b})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,_,v,b,A){c(r.exports.meshopt_decodeVertexBuffer,m,_,v,b,r.exports[l[A]])},decodeIndexBuffer:function(m,_,v,b){c(r.exports.meshopt_decodeIndexBuffer,m,_,v,b)},decodeIndexSequence:function(m,_,v,b){c(r.exports.meshopt_decodeIndexSequence,m,_,v,b)},decodeGltfBuffer:function(m,_,v,b,A,M){c(r.exports[h[A]],m,_,v,b,r.exports[l[M]])},decodeGltfBufferAsync:function(m,_,v,b,A){return d.length>0?x(m,_,v,h[b],l[A]):a.then(function(){var M=new Uint8Array(m*_);return c(r.exports[h[b]],M,m,_,v,r.exports[l[A]]),M})}}}();let Bt,_a,xh;const tm=new Tn(1,1),iu=[];function J1(i,e,t){Bt=i,_a=e,xh=t}function ar(i){if(!Bt||!_a||!xh)return Promise.resolve();const e=Bt.getRenderTarget();Bt.setRenderTarget(tm);try{return Bt.compileAsync(i,xh,_a).catch(t=>console.warn("[settle] compile",t))}catch(t){return console.warn("[settle] compile",t),Promise.resolve()}finally{Bt.setRenderTarget(e)}}function nm(i){if(!Bt)return;const e=new Set;i.traverse(t=>{for(const n of[].concat(t.material??[]))for(const s of Object.values(n)){const r=s;if(!r?.isTexture||e.has(r))continue;e.add(r);const a=r.image;a&&(a.width??0)>0&&a.complete!==!1&&Bt.initTexture(r)}})}const Z1=new Sn,im=new sn;im.layers.enableAll();function oc(i){if(!Bt)return;const e=[];i.traverse(l=>{e.push([l,l.visible,l.frustumCulled]),l.frustumCulled=!1;const h=l;l.visible=!(h.isPoints||h.isLine||h.isSprite||h.isInstancedMesh)});const t=i,n=!t.isScene,s=n?new Xh:t,r=i.parent,a=s.overrideMaterial;s.overrideMaterial=Z1,n&&s.add(i);const o=Bt.getRenderTarget(),c=Bt.shadowMap.autoUpdate;Bt.shadowMap.autoUpdate=!1,Bt.setRenderTarget(tm);try{Bt.render(s,im)}finally{Bt.setRenderTarget(o),Bt.shadowMap.autoUpdate=c,s.overrideMaterial=a,n&&(s.remove(i),r?.add(i));for(const[l,h,d]of e)l.visible=h,l.frustumCulled=d}}async function Q1(){if(!Bt||!_a||!Bt.shadowMap.enabled)return;const i=new Map,e=new Set,t=[],n=r=>{let a=i.get(r);return a||(a=r.clone(),a.onBeforeCompile=r.onBeforeCompile,a.customProgramCacheKey=r.customProgramCacheKey,i.set(r,a)),a};_a.traverse(r=>{const a=r;if(!(a.isMesh||r.isPoints||r.isLine||r.isSprite)||!a.material)return;const o=[].concat(a.material),c=a.geometry,l=o.map(d=>d.uuid).join()+r.type+!!r.instanceColor+(c?Object.keys(c.attributes).join()+Object.keys(c.morphAttributes).join():"");if(e.has(l))return;e.add(l);const h=r.clone(!1);h.material=Array.isArray(a.material)?a.material.map(n):n(a.material),t.push(h)});const s=[];for(let r=0;r<t.length&&(await sm("low programs",!0),!!Bt.shadowMap.enabled);r+=12){const a=new Rt;a.add(...t.slice(r,r+12)),Bt.shadowMap.enabled=!1;try{s.push(ar(a))}finally{Bt.shadowMap.enabled=!0}}await Promise.all(s)}const ra=[];let aa=null,pf=0;function Wo(i,e,t={}){ra.push({name:i,run:e,...t})}const sm=(i,e=!1)=>new Promise(t=>Wo(i,t,{quiet:e})),ew=i=>"requestIdleCallback"in window?requestIdleCallback(i,{timeout:250}):setTimeout(i,0);function tw(){if(aa||!ra.length||performance.now()-pf<16)return;const i=ra.findIndex(t=>!t.when||t.when());if(i<0)return;const e=ra.splice(i,1)[0];aa=e,ew(async()=>{const t=performance.now();try{await e.run()}catch(n){console.warn("[settle]",e.name,n)}iu.push({at:Math.round(t),name:e.name,ms:Math.round(performance.now()-t)}),aa=null,pf=performance.now()})}const nw=()=>!!aa&&!aa.quiet||ra.some(i=>!i.quiet&&(!i.when||i.when())),iw={city:"Still loading the city…",planes:"Still painting the planes…",device:"Adjusting for this device…"},oa=new Map;function mf(i,e){oa.set(i,e)}function rm(i){oa.delete(i)}let ms=null,fo=0,Zs=!1,am=null;function sw(i){am=i}function rw(i){if(ms??=document.getElementById("settle"),!ms)return;const e=[...oa.values()].includes("device")?"device":oa.size?[...oa.values()][0]:nw()?"city":am?.()??null;e?(fo||(fo=i),i-fo>1e3&&((!Zs||e==="device")&&(ms.textContent=iw[e]),Zs||(ms.classList.add("show"),Zs=!0))):(fo=0,Zs&&(ms.classList.remove("show"),Zs=!1))}const aw=()=>Zs&&ms?ms.textContent??"":"",ow=15,cw=1e3,om=45e3,gf=25e3;function lw(i){const e=Math.min(Math.max((i-gf)/(om-gf),0),1);return 1-e*e*(3-2*e)}function hw(i){return i.lat!=null&&i.lon!=null&&(i.seen_pos??0)<=ow}function uw(i,e,t,n){if(!(!i||e-i.t<=0||e-i.t>6e4||Math.hypot(t-i.x,n-i.y)<50))return(Math.atan2(t-i.x,n-i.y)*180/Math.PI+360)%360}const dw=void 0;function bf(i){const e=new Ze;for(const t of["position","normal","uv"]){const n=i.getAttribute(t);if(!n)continue;const s=new Float32Array(n.count*n.itemSize);for(let r=0;r<n.count;r++)for(let a=0;a<n.itemSize;a++)s[r*n.itemSize+a]=n.getComponent(r,a);e.setAttribute(t,new rt(s,n.itemSize))}i.index&&e.setIndex(i.index.clone());for(const t of i.groups)e.addGroup(t.start,t.count,t.materialIndex);return e}function vf(i,e){i.updateMatrixWorld(!0);const t=new Xe().copy(i.matrixWorld).invert(),n=new Map,s=new Map;i.traverse(r=>{const a=r;if(!a.isMesh)return;const o=new Xe().multiplyMatrices(t,a.matrixWorld);if(Array.isArray(a.material)){const u=new Ye(bf(a.geometry).applyMatrix4(o),a.material);u.castShadow=u.receiveShadow=!0,e.add(u);return}let c=bf(a.geometry).applyMatrix4(o);if(c.getAttribute("normal")||(c.index&&(c=c.toNonIndexed()),c.computeVertexNormals()),!c.index){const u=c.getAttribute("position").count,f=u>65535?new Uint32Array(u):new Uint16Array(u);for(let g=0;g<u;g++)f[g]=g;c.setIndex(new rt(f,1))}c.getAttribute("uv")||c.setAttribute("uv",new Ge(new Float32Array(c.getAttribute("position").count*2),2));for(const u of Object.keys(c.attributes))["position","normal","uv"].includes(u)||c.deleteAttribute(u);c.clearGroups();const l=a.material,h=[l.type,l.color?.getHexString(),l.map?.uuid,l.roughnessMap?.uuid,l.metalnessMap?.uuid,l.normalMap?.uuid,l.roughness?.toFixed(2),l.metalness?.toFixed(2),l.side,l.transparent,l.opacity,l.vertexColors,l.emissive?.getHexString(),l.clearcoat].join("|"),d=s.get(h)??(s.set(h,l),l);(n.get(d)??n.set(d,[]).get(d)).push(c)});for(const[r,a]of n){const o=a.length===1?a[0]:ti(a);if(!o)continue;const c=new Ye(o,r);c.castShadow=c.receiveShadow=!0,e.add(c)}}let po,fw=0;const il=new Map;function pw(i,e){po||(po=new Worker(new URL("/assets/simplify.worker-CfInnyGY.js",import.meta.url),{type:"module"}),po.onmessage=s=>{const r=s.data,a=il.get(r.id);if(il.delete(r.id),!a)return;if(r.error){console.warn("[cargo-road] simplify",r.error),a(null);return}const o=new Ze;o.setAttribute("position",new rt(r.pos,3)),o.setAttribute("normal",new rt(r.nrm,3)),o.setAttribute("uv",new rt(r.uv,2)),o.setIndex(new rt(r.index,1)),a(o)});const t=fw++,n=s=>new Float32Array(i.getAttribute(s).array);return new Promise(s=>{il.set(t,s);const r=n("position"),a=n("normal"),o=n("uv"),c=i.index?Uint32Array.from(i.index.array):void 0;po.postMessage({id:t,pos:r,nrm:a,uv:o,index:c,share:e},[r.buffer,a.buffer,o.buffer,...c?[c.buffer]:[]])})}function mw(i,e,t){const n=Math.atan(i/Math.max(e,1))*180/Math.PI*60;return n>=6&&t>=8||n>=12&&t>=3||n>=16&&t>=-1?2:n>=3&&t>=4||n>=6&&t>=1.5?1:0}const gw=["#8e8e93","#ff9f0a","#30d158"];function bw(i){if(i==="C17")return 52;const e=(i??"").slice(0,3);return{A38:80,B74:65,B77:65,A35:65,A34:65,B78:60,A33:60,B76:48,A30:48,A31:48,B73:36,B38:36,B39:36,A32:36,A20:36,A21:36,B75:36,E19:30,E29:30,BCS:30,E17:26,E75:26,E70:26,CRJ:25,CR9:25,DH8:25,AT7:25}[e]??35}const Gi={obj:new Rt,bottom:0,taxiAt:new I,navs:[],length:0,span:0,contacts:[]},xf=()=>sm("plane model",!0);async function _f(i,e=async()=>{}){const t=new Rt;t.add(i),t.updateMatrixWorld(!0),t.traverse(U=>{const G=U;G.isMesh&&(G.castShadow=G.receiveShadow=!0)});const n=[];t.traverse(U=>{U.name.startsWith("gear-")&&n.push(U)});const s=[];for(const U of n){const G=new On().setFromObject(U),k=G.getCenter(new I),C=new Rt;C.name="pivot-"+U.name,C.position.set(k.x,G.max.y,k.z),t.add(C),C.updateMatrixWorld(!0),C.attach(U),s.push(C)}const r=new On().setFromObject(t).min.y;for(const U of s)U.removeFromParent();const a=new On().setFromObject(t),o=a.getSize(new I);for(const U of s)t.add(U);const c=a.getCenter(new I),l=o.x,h=Math.min(l*.044,3.2);let d=1/0,u=0,f=0,g=1/0,x=a.max.x;t.updateMatrixWorld(!0);const p=new I;t.traverse(U=>{const G=U,k=G.isMesh?G.geometry.getAttribute("position"):void 0;if(k)for(let C=0;C<k.count;C+=1)p.fromBufferAttribute(k,C).applyMatrix4(G.matrixWorld),Math.abs(p.z)>a.max.z-.6&&(d=Math.min(d,p.y),u+=p.x,f++),p.x>a.max.x-1.5&&Math.abs(p.z)<.6&&p.y<c.y+o.y*.1&&p.y<g&&(g=p.y,x=Math.max(p.x,a.max.x-1.5))}),await e();const m=f?u/f:c.x+o.x*.12,_=f?d+.15:c.y;isFinite(g)||(g=c.y);const v=[{at:new I(m,_,a.max.z-.3),color:16722474,kind:"steady"},{at:new I(m,_,a.min.z+.3),color:2817882,kind:"steady"},{at:new I(x,g+.3,0),color:16777215,kind:"steady"},{at:new I(c.x,a.min.y+o.y*.42,0),color:16724e3,kind:"beacon"},{at:new I(c.x-o.x*.05,a.min.y+.3,0),color:16724e3,kind:"beacon"},{at:new I(m,_,a.max.z-.2),color:16777215,kind:"strobe"},{at:new I(m,_,a.min.z+.2),color:16777215,kind:"strobe"}];for(const U of[h+.8,-(h+.8)])v.push({at:new I(a.min.x+l*.42,-h*.6,U),color:16777215,kind:"landing"});const b=s.find(U=>U.name.includes("nose")),A=b?b.position.x-.25:a.min.x+l*.12;let M=1/0;t.traverse(U=>{const G=U,k=G.isMesh?G.geometry.getAttribute("position"):void 0;if(k){for(let C=U;C;C=C.parent)if(C.name.startsWith("pivot")||C.name.startsWith("gear"))return;for(let C=0;C<k.count;C++)p.fromBufferAttribute(k,C).applyMatrix4(G.matrixWorld),Math.abs(p.x-A)<.6&&Math.abs(p.z)<1&&(M=Math.min(M,p.y))}});const S=new I(A,isFinite(M)?Math.max(r+.6,Math.min(r+2.2,M-.3)):r+2.2,0);v.push({at:S,color:16774617,kind:"taxi"});const E=s.map(U=>[U.position.x,r]);await e();const w=new Rt;for(const U of s){U.removeFromParent();const G=new Rt;G.name=U.name,G.position.copy(U.position),vf(U,G),w.add(G)}await e();const y=new Rt;y.name="hi",vf(t,y),w.add(y);const P=new Rt;P.name="lo",P.visible=!1;const F=new Rt;F.name="shade";const O=new Sn({colorWrite:!1});for(const U of y.children){U.castShadow=!1;const G=new Ye(U.geometry,U.material);G.castShadow=!1,G.receiveShadow=!0,P.add(G);const k=new Ye(U.geometry,O);k.castShadow=!0,k.receiveShadow=!1,k.layers.set(1),F.add(k),!Array.isArray(U.material)&&U.geometry.groups.length===0&&(U.geometry.index?.count??U.geometry.getAttribute("position").count)>=3e3&&pw(U.geometry,.2).then(C=>{C&&(G.geometry=C,k.geometry=C,Wo("simplified body",()=>oc(new Ye(C)),{quiet:!0}))})}return w.add(P,F),{obj:w,bottom:r,taxiAt:S,navs:v,length:o.x,span:o.z,contacts:E}}const qs=2e4;function vw(i,e){const t=i?.cr?.fade;if(!t)return 1;const n=Math.min(t[0]!=null?(e-t[0])/2e4:1,t[1]!=null?(t[1]-e)/2e4:1);return Math.min(Math.max(n,0),1)}const xw=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),_w=i=>i.cr?.look?.type??(i.t?g1[i.t]??i.t:""),pi=.3048,Xr=.514444,yw=28.5;class Mw{constructor(e,t,n){this.scene=e,this.stage=t,this.labels=n,this.leaders=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.leaders.classList.add("leaders"),n.appendChild(this.leaders)}fallback;protos=new Map;asked=new Set;glow=ni();night=0;selected=null;showLabels=!0;leaders;live=new Map;extra;showGhosts=!1;ghostOffset=0;summonId;async load(e){const t=await new cf().setMeshoptDecoder(ff).loadAsync(e);t.scene.traverse(n=>{const s=n;if(s.isMesh)for(const r of[s.material].flat())r.map&&(r.map.anisotropy=8)}),this.fallback=await _f(t.scene),this.dressed=this.dress(this.fallback),this.dressed.add(new oh(new Fo({map:this.smoke,transparent:!0,depthWrite:!1,opacity:0})))}dressed;warmUp(){return this.fallback&&this.dressed?Promise.all([this.warm(this.fallback),ar(this.dressed)]):Promise.resolve()}protoFor(e){const t=this.protos.get(e.key);return t===void 0?Gi:t??this.fallback??Gi}renderer;loading=!0;buildStats(){const e=new Set([...this.live.values()].filter(t=>Math.hypot(t.shown.x,t.shown.z)<4e3).map(t=>t.key));return{wanted:e.size,done:[...e].filter(t=>this.protos.has(t)).length}}async warm(e){if(!this.renderer)return;const t=e.obj;oc(t),nm(t);const n=new Rt;t.traverse(s=>{const r=s;if(!r.isMesh||Array.isArray(r.material))return;const a=r.material.clone();a.transparent=!0,a.opacity=0;const o=new Ye(r.geometry,a);o.castShadow=r.castShadow,o.receiveShadow=r.receiveShadow,n.add(o)}),e.fades=n,await Promise.all([ar(t),ar(n)])}loader=new cf().setMeshoptDecoder(ff);async fetchModel(e){try{return(await this.loader.loadAsync(e)).scene}catch(t){return console.warn("[cargo-road] model",e,t),null}}building=!1;tries=new Map;buildNext(){if(this.building)return;let e,t=1/0;for(const s of this.live.values()){if(this.protos.has(s.key)||this.asked.has(s.key))continue;const r=Math.hypot(s.shown.x,s.shown.z);r<t&&(t=r,e=s)}if(!e)return;const n=e.key;this.asked.add(n),this.building=!0,(typeof e.want=="string"?this.fetchModel(e.want):dw.model(...e.want)).then(async s=>{const r=s?await _f(s,this.loading?void 0:xf):null;if(r)this.loading||await xf(),await this.warm(r),this.protos.set(n,r),this.tries.delete(n);else if(typeof e.want=="string"){const a=(this.tries.get(n)??0)+1;this.tries.set(n,a),setTimeout(()=>this.asked.delete(n),Math.min(6e4,5e3*2**(a-1)))}else this.protos.set(n,null);setTimeout(()=>{this.building=!1},this.loading?0:150)})}dress(e){const t=e.obj.clone(!0);if(e!==Gi){const n=[];t.traverse(s=>{const r=s;if(!r.isMesh||Array.isArray(r.material))return;const a=r.material.clone();a.transparent=!0,a.opacity=0,n.push([r,r.material,a]),r.material=a}),t.userData.fade={start:performance.now()/1e3,swaps:n}}return t.userData.phases=e.navs.map(()=>Math.random()),t.add(ww(e.navs.filter(n=>n.kind==="landing").map(n=>n.at)),Sw(this.glow,e.taxiAt,e.bottom)),t}en(e,t){const[n,s]=this.stage.origin;return[(t-s)*Math.cos(n*Math.PI/180)*111320,(e-n)*110540]}shadowRange={m:1500,agl:300};onFeed;summonUntil=Number(localStorage.getItem("summonUntil")??0);summonedLast=0;async poll(){const e=new URLSearchParams;this.showGhosts&&this.ghostOffset&&e.set("ghostOffset",String(this.ghostOffset));const t=this.summonId&&(Date.now()<this.summonUntil||this.summonedLast>0)?gh(`/summoned?summon=${encodeURIComponent(this.summonId)}`).then(u=>u.ok?u.json():{}).catch(()=>({})):Promise.resolve({}),n=await gh(e.size?`/feed?${e}`:"/feed");if(!n.ok)throw new Error(`feed ${n.status}`);const s={...await n.json(),...await t};this.summonedLast=s.summoned?.length??0;for(const u of[...s.ac??[],...s.ghosts??[],...s.summoned??[]]){const f=u.cr?.look;f?.model&&(f.model=rf(f.model)),f?.drawing&&(f.drawing=rf(f.drawing))}const[r,a]=s.origin?this.en(s.origin[0],s.origin[1]):[0,0];if(r||a)for(const u of s.ac??[]){const f=u.cr;f&&(f.trail&&(f.trail=f.trail.map((g,x)=>x%3===1?g+r:x%3===2?g+a:g)),f.taxi?.route&&(f.taxi.route=f.taxi.route.map((g,x)=>g+(x%2?a:r))),f.taxi?.target&&(f.taxi.target={...f.taxi.target,x:f.taxi.target.x+r,y:f.taxi.target.y+a}))}this.onFeed?.(s);const o=s.now??Date.now();let c=0;const l=this.showGhosts?(s.ghosts??[]).filter(u=>u.ghost):[],h=(s.summoned??[]).filter(u=>u.summon);this.dropGhosts(new Set([...l,...h].map(u=>u.hex)));for(const u of[...s.ac??[],...this.extra?.(o)??[],...l,...h]){if(!hw(u)){const D=this.live.get(u.hex);D?.fixes.at(-1)?.ground&&(D.seen=Date.now());continue}const f=u.cr,[g,x]=f?this.en(f.lat,f.lon):this.en(u.lat,u.lon);if(Math.hypot(g,x)>25e3)continue;const p=u.nav_qnh,m=u.alt_geom!=null?u.alt_geom*pi+yw:typeof u.alt_baro=="number"?u.alt_baro*pi-(p?(1013.25-p)*8.3:0):0,_=Ot(this.stage,g,x),v=this.live.get(u.hex)?.fixes.at(-1),b=o-(u.seen_pos??0)*1e3,A=u.alt_baro!=="ground"&&!!v?.ground&&m-this.stage.groundM-_<15&&(u.baro_rate??0)<300,M=f?f.ground||A:u.alt_baro==="ground"||A,S=M?_:Math.max(f?.h??m-this.stage.groundM,_),E=u.track??u.true_heading??(M?void 0:uw(v,b,g,x))??(v?v.trk*180/Math.PI:0),w={t:b,x:g,y:x,z:S,v:(u.gs??0)*Xr,trk:E*Math.PI/180,climb:M?0:f?.vs??(u.baro_rate??u.geom_rate??0)*pi/60,ground:M,...M&&u.true_heading!=null?{hdg:u.true_heading*Math.PI/180}:{}};let y=this.live.get(u.hex);const P=u.cr?.look;let F="",O;if(P?.model&&(F=P.key,O=P.model),y&&O&&F!==y.key&&(y.key=F,y.want=O),!y&&this.fallback){if(!O)continue;const D={key:F,want:O},W=this.protoFor(D),Q=this.dress(W);this.scene.add(Q);const K=document.createElement("div");K.className="tag",this.labels.appendChild(K),y={key:F,want:O,proto:W,hex:u.hex,name:"",label:"",labelHead:"",obj:Q,fixes:[],shown:new I(g,S,-x),heading:w.trk,pitch:0,ground:M,seen:Date.now(),tag:K},this.live.set(u.hex,y)}if(!y)continue;const U=this.protoFor(y);if(U!==y.proto&&!(U===Gi&&y.proto!==Gi)){const D=this.dress(U);D.position.copy(y.obj.position),D.rotation.copy(y.obj.rotation),this.scene.remove(y.obj),this.scene.add(D),y.obj=D,y.proto=U,y.casts=void 0}const G=y.fixes[y.fixes.length-1],k=u.true_heading!=null&&u.track!=null&&!M?Ys(u.true_heading*Math.PI/180,u.track*Math.PI/180):null;y.crab=k!=null&&Math.abs(k)<=30*Math.PI/180?(y.crab??0)+(k-(y.crab??0))*.35:0;const C=!G||w.t-G.t>=cw;if(G&&C&&G.ground!==w.ground&&(y.phase=w.ground?"arriving":"leaving"),!G&&M){const D=u.cr?.trail??[],W=[];for(let K=0;K+2<D.length;K+=3)D[K]<w.t-1e3&&D[K]>w.t-6e4&&W.push({t:D[K],x:D[K+1],y:D[K+2],z:Ot(this.stage,D[K+1],D[K+2]),v:0,trk:w.trk,climb:0,ground:!0});const Q=[...W,w];for(let K=0;K<W.length;K++){const ge=Q[K+1],le=ge.x-W[K].x,j=ge.y-W[K].y;W[K].v=Math.hypot(le,j)/Math.max((ge.t-W[K].t)/1e3,.5),W[K].trk=Math.atan2(le,j)}y.fixes.push(...W)}C&&(y.fixes.push(w),y.curveChanged=!0,y.fixes.length>10&&y.fixes.splice(0,y.fixes.length-10)),G||y.shown.copy(this.at(y,Date.now()-qs).pos),y.seen=Date.now(),y.ac=u,y.ghost=u.ghost,y.summon=u.summon,y.name=u.summon?u.summon.airline:(u.flight??u.r??u.hex).trim(),y.labelHead=u.ghost?`<i class="gh">GHOST</i> ${qr(y.name)}<small>${u.ghost.year} · ${qr(u.ghost.from)} → ${qr(u.ghost.to)}`:u.summon?`<i class="sm">SUMMONED</i> ${qr(u.summon.airline)}<small>${[u.summon.scheme,u.summon.typeName].filter(Boolean).map(D=>qr(D)).join(" · ")}`:`${y.name}<small>${u.staged?"staged · ":""}${_w(u)}`,y.tag.classList.toggle("ghost",!!u.ghost),y.tag.classList.toggle("summon",!!u.summon),!u.ghost&&!u.summon&&c++}const d=u=>{const f=u.fixes.at(-1);return Date.now()-u.seen>qs+4e4||!u.ghost&&!u.summon&&!!f&&!f.ground&&o-f.t>om};for(const[u,f]of this.live)d(f)&&(this.scene.remove(f.obj),f.pool&&this.scene.remove(f.pool),f.tag.remove(),this.live.delete(u));return c}fadeOut(e,t){let n=e.obj.userData.out;if(t>=1){if(n){for(const[s,r,a]of n)s.material=r,a.dispose();e.obj.userData.out=void 0}return}if(!n){n=[];const s=r=>!!r&&r!==e.obj&&(r.name==="shade"||!!r.userData.beam||!!r.userData.pool||s(r.parent));e.obj.traverse(r=>{const a=r;if(!a.isMesh||Array.isArray(a.material)||s(a))return;const o=a.material.clone();o.transparent=!0,n.push([a,a.material,o]),a.material=o}),e.obj.userData.out=n}for(const[,s,r]of n)r.opacity=s.opacity*t}dropGhosts(e){for(const[t,n]of this.live)(n.ghost||n.summon)&&!e.has(t)&&(this.scene.remove(n.obj),n.pool&&this.scene.remove(n.pool),n.tag.remove(),this.live.delete(t))}setGhosts(e){this.showGhosts=e,e||this.dropGhosts(new Set([...this.live.values()].filter(t=>t.summon).map(t=>t.hex)))}at(e,t){const n=e.fixes,s=Math.max(0,n.findLastIndex(d=>d.t<=t)),r=n[s],a=n[s+1];if(a&&a.t-r.t>500&&a.t-r.t<9e4&&t>=r.t){const d=(a.t-r.t)/1e3,u=(t-r.t)/(a.t-r.t),f=u*u*u-2*u*u+u,g=-2*u*u*u+3*u*u,x=u*u*u-u*u;let p=[Math.sin(r.trk)*r.v,Math.cos(r.trk)*r.v],m=[Math.sin(a.trk)*a.v,Math.cos(a.trk)*a.v];if(r.ground&&a.ground&&r.v<40*Xr&&a.v<40*Xr){const F=Math.hypot(a.x-r.x,a.y-r.y),O=2*F/d,U=(G,k,C)=>{const D=k&&G.t-k.t<3e4?k:G,W=C&&C.t-G.t<3e4?C:G,Q=W.x-D.x,K=W.y-D.y,ge=Math.hypot(Q,K),le=Math.min(G.v,O);return ge>.5&&le>.3?[Q/ge*le,K/ge*le]:[0,0]};p=U(r,n[s-1],a),m=U(a,r,n[s+2])}const _=r.x+p[0]*f*d+(a.x-r.x)*g+m[0]*x*d,v=r.y+p[1]*f*d+(a.y-r.y)*g+m[1]*x*d,b=r.z+r.climb*f*d+(a.z-r.z)*g+a.climb*x*d,A=3*u*u-4*u+1,M=-6*u*u+6*u,S=3*u*u-2*u,E=p[0]*A*d+(a.x-r.x)*M+m[0]*S*d,w=p[1]*A*d+(a.y-r.y)*M+m[1]*S*d,y=Math.hypot(E,w)>.5?Math.atan2(E,w):r.trk+Ys(a.trk,r.trk)*u,P=r.hdg!=null&&a.hdg!=null?r.hdg+Ys(a.hdg,r.hdg)*u:void 0;return{pos:new I(_,b,-v),trk:y,climb:r.climb+(a.climb-r.climb)*u,ground:r.ground&&a.ground,v:r.v+(a.v-r.v)*u,hdg:P}}const o=t<r.t?r:n[n.length-1],c=o.ground?Math.max(0,Math.min((t-o.t)/1e3,300)):Math.max(-qs,Math.min((t-o.t)/1e3,300));let l=o.v*c,h=o.v;if(o.ground&&o.v<40*Xr)l=o.v*3*(1-Math.exp(-c/3)),h=o.v*Math.exp(-c/3);else if(o.ground){const d=Math.max(2,o.v/6),u=o.v/d,f=Math.min(c,u);l=o.v*f-d*f*f/2,h=o.v-d*f}return{pos:new I(o.x+Math.sin(o.trk)*l,o.z+o.climb*c,-(o.y+Math.cos(o.trk)*l)),trk:o.trk,climb:o.climb,ground:o.ground,v:h,hdg:o.hdg}}pick(e,t,n,s,r){for(const u of this.tagRects)if(e>=u.r[0]-4&&e<=u.r[2]+4&&t>=u.r[1]-4&&t<=u.r[3]+4)return u.hex;const a=new hM;a.setFromCamera(new ie(e/s*2-1,1-t/r*2),n);const o=[...this.live.values()].map(u=>u.obj),c=u=>{for(;u;u=u.parent)if(!u.visible||u.userData.pool||u.userData.beam)return!1;return!0},l=a.intersectObjects(o,!0).find(u=>u.object.isMesh&&!u.object.isSprite&&c(u.object));if(l)for(const u of this.live.values()){let f=l.object;for(;f&&f!==u.obj;)f=f.parent;if(f)return u.hex}let h=null;const d=new I;for(const u of this.live.values())for(const f of[2,25]){if(d.set(u.shown.x,u.shown.y+f,u.shown.z).project(n),d.z>1)continue;const g=Math.hypot((d.x+1)/2*s-e,(1-d.y)/2*r-t-(f===25?-12:0));g<40&&(!h||g<h.d)&&(h={hex:u.hex,d:g})}return h?.hex??null}groundHeading(e,t,n,s){const r=e.gh&&s>=e.gh.at&&s-e.gh.at<5?e.gh:void 0;if(!t.ground&&(!r||s-r.groundAt>8))return e.gh=void 0,null;const a=this.at(e,n-500).pos,o=(t.pos.x-a.x)/.5,c=-(t.pos.z-a.z)/.5,l=Math.hypot(o,c),h=e.ac?.cr?.nose,d=Math.atan2(o,c),u=r&&l<4&&Math.abs(Ys(d,r.heading))>120*Math.PI/180,f=h!=null&&l<1?h*Math.PI/180:t.ground&&t.hdg!=null?t.hdg:l>1?u?d+Math.PI:d:h!=null?h*Math.PI/180:r?.heading??t.trk;let g=f,x=!1,p;if(r){const m=Ys(f,r.heading),_=(30-22*pt.clamp((l-8)/32,0,1))*Math.PI/180*(s-r.at);if(!t.ground||r.turning)x=!t.ground||Math.abs(m)>.5*Math.PI/180;else if(Math.abs(m)>3*Math.PI/180){const v=m>0?1:-1;p=r.off?.side===v?r.off:{since:s,side:v},x=s-p.since>=.6,x&&(p=void 0)}g=x?r.heading+pt.clamp(m,-_,_):r.heading}return e.gh={heading:g,at:s,groundAt:t.ground?s:r?.groundAt??s,turning:x,off:p},g}lightN=0;lightPos=new Float32Array(3*600);lightCol=new Float32Array(3*600);lightSize=new Float32Array(600);lightGeo=(()=>{const e=new Ze;return e.setAttribute("position",new rt(this.lightPos,3)),e.setAttribute("color",new rt(this.lightCol,3)),e.setAttribute("psize",new rt(this.lightSize,1)),e})();lightsObj;light(e,t,n,s){if(this.lightN>=600)return;const r=this.lightN++,a=new xe(t);this.lightPos.set([e.x,e.y,e.z],r*3),this.lightCol.set([a.r*n,a.g*n,a.b*n],r*3),this.lightSize[r]=s}lightsDone(){if(!this.lightsObj){const e=new Rn({size:1,vertexColors:!0,map:this.glow,transparent:!0,blending:ln,depthWrite:!1});e.onBeforeCompile=t=>{t.vertexShader=`attribute float psize;
`+t.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},this.lightsObj=new Cn(this.lightGeo,e),this.lightsObj.frustumCulled=!1,this.scene.add(this.lightsObj)}this.lightGeo.setDrawRange(0,this.lightN);for(const e of["position","color","psize"])this.lightGeo.getAttribute(e).needsUpdate=!0}orbN=0;orbPos=new Float32Array(3*300);orbSize=new Float32Array(300);orbCol=new Float32Array(3*300);orbGeo=(()=>{const e=new Ze;return e.setAttribute("position",new rt(this.orbPos,3)),e.setAttribute("psize",new rt(this.orbSize,1)),e.setAttribute("color",new rt(this.orbCol,3)),e})();orbObj;orbDay=Mf(!1);orbNight=Mf(!0);orb(e,t,n){if(this.orbN>=300)return;const s=this.orbN++,r=new xe(n);this.orbPos.set([e.x,e.y,e.z],s*3),this.orbSize[s]=t*Math.min(devicePixelRatio,2),this.orbCol.set([r.r,r.g,r.b],s*3)}orbsDone(){if(!this.orbObj){const e=new Rn({size:1,map:this.orbDay,vertexColors:!0,sizeAttenuation:!1,transparent:!0,depthWrite:!1});e.onBeforeCompile=t=>{t.vertexShader=`attribute float psize;
`+t.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},this.orbObj=new Cn(this.orbGeo,e),this.orbObj.frustumCulled=!1,this.orbObj.renderOrder=3,this.scene.add(this.orbObj)}this.orbObj.material.map=this.night>.5?this.orbNight:this.orbDay,this.orbGeo.setDrawRange(0,this.orbN),this.orbGeo.getAttribute("position").needsUpdate=!0,this.orbGeo.getAttribute("psize").needsUpdate=!0,this.orbGeo.getAttribute("color").needsUpdate=!0}poolTex=Ew();puffs=[];smoke=ni();puff(e,t){const n=performance.now()/1e3,s=new I(Math.cos(e.heading),0,Math.sin(e.heading)).multiplyScalar(e.proto.span*.35);for(const[r,a]of[[0,0],[1,.15],[-1,.15]]){const o=new oh(new Fo({map:this.smoke,color:new xe(.88,.88,.88),transparent:!0,depthWrite:!1,opacity:0})),c=new I(e.shown.x,t+.8,e.shown.z).addScaledVector(s,r);o.position.copy(c),this.scene.add(o),this.puffs.push({sp:o,at:n,start:c,lag:a})}}puffFrame(e,t,n){this.puffs=this.puffs.filter(s=>{const r=(e-s.at-s.lag)/3.5;if(r>=1)return this.scene.remove(s.sp),s.sp.material.dispose(),!1;const a=Math.max(r,0),o=1.5+5.5*Math.sqrt(a),c=t.fov*Math.PI/180/n*s.sp.position.distanceTo(t.position);return s.sp.position.set(s.start.x,s.start.y+2.5*a,s.start.z),s.sp.scale.setScalar(Math.max(o,2.5*c)),s.sp.material.opacity=r<0?0:.55*(1-a)**1.5*(1-.65*this.night),!0})}blips(e=2){return[...this.live.values()].map(t=>({id:t.hex,name:t.ghost?"Ghost":t.summon?"Summoned":t.name,bearing:(Math.atan2(t.shown.x,-t.shown.z)*180/Math.PI+360)%360,track:t.heading*180/Math.PI,km:Math.hypot(t.shown.x,t.shown.z)/1e3,ground:t.ground,upM:t.shown.y+4-e,sel:t.hex===this.selected,vis:t.vis??0}))}frame(e,t,n){const s=performance.now()/1e3,r=new I,a=performance.timeOrigin+performance.now()-qs;this.buildNext(),this.puffFrame(s,e,n),this.lightN=0,this.orbN=0;const o=[];for(const c of this.live.values()){if(!c.fixes.length)continue;const l=this.protoFor(c);if(l!==c.proto){const ee=this.dress(l);this.scene.remove(c.obj),this.scene.add(ee),c.obj=ee,c.proto=l,c.casts=void 0}const h=this.at(c,a),d=Ot(this.stage,h.pos.x,-h.pos.z);(h.ground||h.pos.y<d)&&(h.pos.y=d);const u=h.pos.clone(),f=c.last!==void 0&&s-c.last<1;if(f||(c.off=void 0,c.armed=!1),f&&c.lastRaw&&c.lastT!==void 0&&c.curveChanged){const ee=this.at(c,c.lastT),Ne=ee.pos,te=Ot(this.stage,Ne.x,-Ne.z);(ee.ground||Ne.y<te)&&(Ne.y=te);const _e=c.lastRaw.clone().sub(Ne);if(_e.length()>.5){const ze=(c.off?c.off.v.clone().multiplyScalar(yf(c.off,s)):new I).add(_e),Te=Math.max(h.v,5);c.off={v:ze,at:s,secs:Math.min(60,Math.max(7,3*ze.length()/Te))}}}if(c.curveChanged=!1,c.lastRaw=u,c.lastT=a,c.last=s,c.off){const ee=yf(c.off,s);h.pos.addScaledVector(c.off.v,ee),ee<=0&&(c.off=void 0)}const g=Ot(this.stage,h.pos.x,-h.pos.z);if(h.pos.y=h.ground?g:Math.max(h.pos.y,g),h.ground&&!c.ground&&f&&c.shown.y-g>.05&&(c.settle={h:Math.min(c.shown.y-g,3),at:s},c.off&&(c.off.v.y=0)),c.settle){const ee=1-(s-c.settle.at)/.6;ee>0&&h.ground?h.pos.y=g+c.settle.h*ee*ee:c.settle=void 0}c.shown.copy(h.pos),c.heading=this.groundHeading(c,{...h,pos:u},a,s)??h.trk,c.ground=h.ground;const x=h.v,p=h.pos.y-d,m=h.climb*60/pi,_=x/Xr,v=!h.ground&&_>60&&m<-50&&p>.3,b=h.ground||p<2.4&&m<300&&!v,A=ee=>pt.clamp(ee,0,1);let M=b?0:Math.atan2(h.climb,Math.max(x,30))+(2.5+2.5*A((250-_)/80)+3*A((m-300)/1200))*Math.PI/180;if(v&&p<12&&(M+=2*A((12-p)/10)*Math.PI/180),p<3&&_>80){const ee=this.at(c,a+3500),Ne=ee.pos.y-Ot(this.stage,ee.pos.x,-ee.pos.z);!ee.ground&&Ne>1.5&&(M=Math.max(M,9*Math.PI/180))}!b&&m>300&&p<60&&_>80&&(M=Math.max(M,9*Math.PI/180));const S=Math.min(s-(c.pitchAt??s),.5);c.pitchAt=s;const E=(b&&M<c.pitch&&_>40?1.5:3)*Math.PI/180*S;c.pitch+=pt.clamp((M-c.pitch)*(1-Math.exp(-S/1.2)),-E,E),c.obj.position.set(c.shown.x,c.shown.y-c.proto.bottom,c.shown.z);const w=c.shown.y-d;c.proto.length&&(c.pool||(c.pool=new Ye(Aw,new Sn({map:this.poolTex,color:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),c.pool.renderOrder=1,this.scene.add(c.pool)),c.pool.position.set(c.shown.x,d+.15,c.shown.z),c.pool.rotation.set(-Math.PI/2,0,-c.heading),c.pool.scale.set(c.proto.span*.45,c.proto.length,1),c.pool.material.opacity=.5*(.5+.5*(1-this.night))*Math.max(0,1-w/40)*(c.alpha??1),c.pool.visible=w<40),w>3?c.armed=!0:c.armed&&w<=2.25&&(c.armed=!1,h.climb<=.5&&this.puff(c,d)),c.lastAgl=w;const y=c.fixes[c.fixes.length-1],P=c.ghost||c.summon?vw(c.ac,Date.now()-qs):y.ground?1:lw(Date.now()-y.t),F=c.alpha=P<(c.alpha??1)?P:Math.min(P,(c.alpha??1)+S),O=c.obj.userData.fade;if(O){const ee=Math.min((s-O.start)/1,1),Ne=ee>=1&&F>=1;for(const[te,_e,Ue]of O.swaps)Ue.opacity=_e.opacity*ee*ee*(3-2*ee)*F,Ne&&(te.material=_e,Ue.dispose());Ne&&(c.obj.userData.fade=void 0)}else this.fadeOut(c,F);const U=this.at(c,a-1e3).trk,G=Ys(h.trk,U);let k=b?0:Math.atan(x*G/9.81);Math.abs(k)<3*Math.PI/180&&(k=0),k=pt.clamp(k,-35*Math.PI/180,35*Math.PI/180),c.roll=(c.roll??0)+(k-(c.roll??0))*(1-Math.exp(-S/1.5)),c.crabNow=(c.crabNow??0)+((b?0:c.crab??0)-(c.crabNow??0))*(1-Math.exp(-S/2)),c.seed??=[...c.hex].reduce((ee,Ne)=>ee*31+Ne.charCodeAt(0)&65535,0)/6553.6;const C=(ee,Ne)=>Math.sin(s*2*Math.PI/ee+c.seed*Ne),D=A((6e3-(h.pos.y+this.stage.groundM)/pi)/5e3),W=(b?0:(.25+.75*D)*(c.hex===this.selected?1.4:.8))*Math.PI/180,Q=W*(1.3*C(5.3,1.7)+.6*C(2.9,3.1)+.3*C(1.7,5.3)),K=W*(.35*C(6.1,2.3)+.2*C(3.7,4.1)),ge=W*(.4*C(7.3,2.9)+.2*C(4.3,1.3));if(c.obj.rotation.set(0,-(Math.PI/2+c.heading+c.crabNow+ge),0),c.obj.rotateZ(-(c.pitch+K)),c.obj.rotateX(-(c.roll+Q)),c.proto.contacts.length&&w<5){const ee=-(c.pitch+K),Ne=Math.min(...c.proto.contacts.map(([te,_e])=>te*Math.sin(ee)+_e*Math.cos(ee)));c.obj.position.y+=Math.max(0,c.proto.bottom-Ne)*(1-w/5)}xw&&this.checkGrounded(c,h,d,u,a);const le=h.ground&&_<1.5,j=h.ground&&_>=35,se=new ie(e.position.x-c.shown.x,-(e.position.z-c.shown.z)),Y=new ie(Math.sin(c.heading),Math.cos(c.heading)),J=c.shown.distanceTo(e.position),de=se.length()>1?se.clone().normalize().dot(Y):0;let me=0;if((!h.ground||j)&&c.shown.y/pi<1e4&&x>(j?10:30)){const ee=pt.clamp((de-.7)/.27,0,1),Ne=pt.clamp((25e3-J)/21e3,0,1);me=Math.max(ee*ee*(.25+.75*Ne),j?.35:.2)}const ve=Math.cos(35*Math.PI/180),De=pt.clamp((de-ve)/(1-ve),0,1),q=h.ground&&!le&&this.night>.05,ae=Math.max(c.shown.y,0)/pi,N=h.climb*60/pi,Ce=N>300||c.phase==="leaving"&&ae<3e3&&N>-300,he=h.ground?1:pt.clamp(Ce?(350-ae)/250:(2200-ae)/400,0,1),ye=e.fov*Math.PI/180/n*c.obj.position.distanceTo(e.position);for(const ee of c.obj.children){if(ee.name.startsWith("pivot-gear")){ee.visible=he>.02,ee.scale.y=Math.max(he,.02);continue}if(ee.userData.beam){const Ne=ee.material;Ne.uniforms.k.value=me*this.night*F,ee.visible=me*this.night*F>.01;continue}if(ee.userData.pool){ee.material.opacity=.5*this.night*F,ee.visible=q;continue}}const pe=c.shown.distanceTo(e.position)<this.shadowRange.m&&(c.lastAgl??0)<this.shadowRange.agl&&F>.6;if(pe!==c.casts){c.casts=pe;const ee=c.obj.getObjectByName("shade");ee&&(ee.visible=pe);for(const Ne of c.obj.children)Ne.name.startsWith("pivot")&&Ne.traverse(te=>{te.isMesh&&(te.castShadow=pe)})}c.obj.updateMatrixWorld();const Le=c.asPlane===!1?[]:c.obj.userData.phases;c.asPlane!==!1&&c.proto.navs.forEach((ee,Ne)=>{const te=ee.kind,_e=s+(Le?.[Ne]??0);if(c.ghost&&(te==="beacon"||te==="strobe"))return;let Ue=te==="steady"?1:te==="beacon"?!le&&_e%1.1<.12?1:0:te==="strobe"?(!h.ground||j)&&_e%1.3<.06?1:0:te==="landing"?me:q?.9*(.35+.65*De):0;if(te==="steady"&&this.night<.05&&(Ue=0),Ue<=.01)return;const ze=te==="steady"?this.night:te==="landing"||te==="taxi"?Math.min(1,Ue*(.45+.55*this.night)):.35+.65*this.night,Te=te==="landing"?pt.clamp((de-.7)/.27,0,1):te==="taxi"?De:0,at=te==="steady"?1:te==="landing"?1.6*(.35+.65*Te):te==="taxi"?1.3*(.4+.6*Te):1.4,$e=te==="landing"?1+1.7*Ue*Te*(this.night>.5?1.5:1):te==="taxi"?1+2*De:1;let ut=at*$e*Math.max(1.2,5*ye)*(.5+.5*this.night);(te==="landing"||te==="taxi")&&(ut=Math.min(ut,(8+26*Te*Math.min(Ue*1.4,1))*ye));const z=c.obj.localToWorld(ee.at.clone());let Se=1,ne=0;if(te==="landing"){const ce=c.obj.worldToLocal(e.position.clone()),Ae=Math.atan2(ce.z,Math.max(-ce.x,.001))*180/Math.PI;if(Math.sign(ce.z)!==Math.sign(ee.at.z)&&(ne=pt.clamp((Math.abs(Ae)-1.5)/6,0,1)),ne>=1)return}if((te==="landing"||te==="taxi")&&Te>0&&ne===0){const ce=e.position.clone().sub(z),Ae=ce.length(),Re=Math.min(c.proto.length*.7*Te,Ae*.5);z.addScaledVector(ce.normalize(),Re),Se=(Ae-Re)/Ae}this.light(z,ee.color,ze*(1-ne)*F,Se*ut/Math.tan(e.fov*Math.PI/360))});const Ee=c.obj.position.distanceTo(e.position),L=c.proto.span/Math.max(Ee*2*Math.tan(e.fov*Math.PI/360),1)*n,T=c.ground&&Math.hypot(c.shown.x,c.shown.z)<3500,X=c.hex===this.selected;c.asPlane=c.proto!==Gi&&(X||T||L>=(c.asPlane?7:9)),c.obj.visible=c.asPlane,c.pool&&(c.pool.visible=c.pool.visible&&c.asPlane);const re=c.obj.getObjectByName("hi"),fe=c.obj.getObjectByName("lo");if(re&&fe){const ee=L>=(re.visible?130:180);re.visible=ee,fe.visible=!ee}if(!c.obj.userData.simple){let ee=!0;for(const Ne of["lo","shade"]){const te=c.obj.getObjectByName(Ne),_e=c.proto.obj.getObjectByName(Ne);!te||!_e||(te.children.forEach((Ue,ze)=>{const Te=_e.children[ze]?.geometry;Te&&(Ue.geometry=Te)}),_e.children.some((Ue,ze)=>Ue.geometry===re?.children[ze]?.geometry&&(Ue.geometry.index?.count??Ue.geometry.getAttribute("position").count)>=3e3&&!Array.isArray(Ue.material))&&(ee=!1))}ee&&(c.obj.userData.simple=!0)}const oe=Math.atan2(c.shown.y-e.position.y,Math.hypot(c.shown.x-e.position.x,c.shown.z-e.position.z))*180/Math.PI;if(c.vis=mw(bw(c.ac?.t),Ee,oe),!c.asPlane){const ee=Math.max(Ee/1e3,.1),Ne=Math.min(12,ee>15?Math.max(7,22-Ee/2500):16*Math.sqrt(15/ee));F>.05&&this.orb(c.shown,Ne*F,gw[c.vis])}r.set(c.shown.x,c.shown.y+25,c.shown.z).project(e);const Fe=c.hex===this.selected,we=r.z<1&&Math.abs(r.x)<1.2&&Math.abs(r.y)<1.2&&(Fe||this.showLabels)&&c.proto!==Gi;if(c.tag.style.display=we&&F>.02?"":"none",c.tag.classList.toggle("sel",Fe),c.tag.style.opacity=F<1?F.toFixed(2):"",we){const ee=c.ground||c.shown.y<3;c.label=`${c.labelHead}${ee?" · on the ground":` · ${(Math.round((c.shown.y+this.stage.groundM)/pi/100)*100).toLocaleString("en-US")} ft`}</small>`,c.tag.dataset.l!==c.label&&(c.tag.innerHTML=c.label,c.tag.dataset.l=c.label,c.tagSize=void 0);const Ne=new I(c.shown.x,c.shown.y+2,c.shown.z).project(e);o.push({p:c,x:(r.x+1)/2*t,y:(1-r.y)/2*n,ax:(Ne.x+1)/2*t,ay:(1-Ne.y)/2*n,sel:Fe,d:c.obj.position.distanceTo(e.position)})}}this.declutter(o),this.lightsDone(),this.orbsDone()}floaters=[];floating=new Set;checkGrounded(e,t,n,s,r){const a=e.obj.position.y+e.proto.bottom,o=a-n,c=e.fixes.findLast(u=>u.t<=r);if(!(e.ground||c?.ground&&t.v<30)||e.proto===Gi||o<=2){o<1&&this.floating.delete(e.hex);return}if(this.floating.has(e.hex))return;this.floating.add(e.hex);const l=u=>Math.round(u*100)/100,h=Date.now(),d={hex:e.hex,name:e.name,at:new Date().toISOString(),up:l(o),floor:l(n),ground:t.ground,shown:e.shown.toArray().map(l),raw:s.toArray().map(l),off:e.off?{v:e.off.v.toArray().map(l),age:l(performance.now()/1e3-e.off.at),secs:l(e.off.secs)}:null,pitch:l(e.pitch*180/Math.PI),phase:e.phase,quiet:e.ac?.cr?.quiet,alt:e.ac?.alt_baro,fixes:e.fixes.map(u=>({ago:l((h-qs-u.t)/1e3),x:l(u.x),y:l(u.y),z:l(u.z),climb:l(u.climb),ground:u.ground,v:l(u.v)}))};this.floaters.push(d),console.warn("[cargo-road] floating on the ground",JSON.stringify(d))}tagUnder(e,t){return this.tagRects.some(n=>e>=n.r[0]-4&&e<=n.r[2]+4&&t>=n.r[1]-4&&t<=n.r[3]+4)}tagRects=[];tagAt=performance.now();declutter(e){e.sort((a,o)=>Number(o.sel)-Number(a.sel)||a.d-o.d);const t=performance.now(),n=Math.min((t-this.tagAt)/1e3,.1);this.tagAt=t;const s=[],r=[];this.tagRects=[];for(const a of e){const[o,c]=a.p.tagSize??=[a.p.tag.offsetWidth,a.p.tag.offsetHeight],l=c+3,h=_=>[a.x-o/2-2,a.y-_*l-c-1,a.x+o/2+2,a.y-_*l+1],d=_=>{const v=h(_);return!s.some(b=>v[0]<b[2]&&v[2]>b[0]&&v[1]<b[3]&&v[3]>b[1])},u=a.p.tagLevel,g=(u!=null?[u,...[0,1,2,3,4,5].filter(_=>_!==u)]:[0,1,2,3,4,5]).find(d);if(g==null){if(a.p.tagMiss=(a.p.tagMiss??0)+1,!a.sel&&a.p.tagMiss>15){a.p.tag.style.display="none",a.p.tagLevel=void 0,a.p.tagLift=void 0;continue}if(!a.sel&&a.p.tagLevel==null){a.p.tag.style.display="none";continue}}else a.p.tagMiss=0,a.p.tagLevel=g;const x=a.p.tagLevel??0;s.push(h(x));const p=x*l;a.p.tagLift=a.p.tagLift==null?p:a.p.tagLift+(p-a.p.tagLift)*(1-Math.exp(-n/.1));const m=a.y-a.p.tagLift;a.p.tag.style.transform=`translate3d(${a.x.toFixed(1)}px, ${m.toFixed(1)}px, 0) translate(-50%, -100%)`,this.tagRects.push({hex:a.p.hex,r:[a.x-o/2,m-c,a.x+o/2,m]}),m<a.y-8&&r.push(`<line x1="${a.x.toFixed(1)}" y1="${m.toFixed(1)}" x2="${a.ax.toFixed(1)}" y2="${a.ay.toFixed(1)}"/>`)}this.leaders.innerHTML=r.join("")}}const Ys=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e)),yf=(i,e)=>{const t=Math.min(Math.max((e-i.at)/i.secs,0),1);return 1-t*t*(3-2*t)};function ww(i){const e=new Rt;e.userData.beam=!0;const t=new Zt({uniforms:{k:{value:0}},transparent:!0,depthWrite:!1,blending:ln,side:gn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float k; varying vec2 vUv; void main(){ float a = pow(clamp(vUv.y, 0.0, 1.0), 2.5) * 0.22 * clamp(k, 0.0, 1.0); gl_FragColor = vec4(vec3(1.0, 0.97, 0.9) * a, a); }"}),n=new sc(7,90,24,1,!0).rotateZ(-Math.PI/2).translate(-45,0,0);for(const r of i){const a=new Ye(n,t);a.position.copy(r),a.rotation.z=-.05,e.add(a)}const s=new Ye(new Ze,t);return s.userData.beam=!0,s.add(e),s}function Sw(i,e,t){const n=new Ye(new Zi(70,30).rotateX(-Math.PI/2),new Sn({map:i,color:16774617,transparent:!0,depthWrite:!1,blending:ln,opacity:.5}));return n.position.set(e.x-35,t+.2,0),n.userData.pool=!0,n.renderOrder=2,n}const Aw=new Zi(1,1);function Ew(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d");for(const t of[1,.75,.5]){const n=e.createRadialGradient(32,32,0,32,32,32*t);n.addColorStop(0,"rgba(0,0,0,0.33)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new Qi(i)}function Mf(i){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d");if(i){const s=t.createRadialGradient(32,32,0,32,32,31);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.3,"rgba(255,255,255,0.8)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,64,64)}else{const s=t.createRadialGradient(32,32,14,32,32,31);s.addColorStop(0,"rgba(255,255,255,0.4)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,64,64),t.beginPath(),t.arc(32,32,21,0,Math.PI*2),t.fillStyle="rgba(0,0,0,0.35)",t.fill(),t.beginPath(),t.arc(32,32,19,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.beginPath(),t.arc(32,32,15,0,Math.PI*2),t.fillStyle="rgb(22,26,36)",t.fill()}const n=new Qi(e);return n.colorSpace=St,n}const qr=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Yr=90,Tw="rgba(41,43,48,0.92)";class Rw{constructor(e,t,n){this.turn=t,this.face=n,this.canvas.className="compass",e.appendChild(this.canvas),this.menu.className="pick",this.menu.hidden=!0,e.appendChild(this.menu),addEventListener("pointerdown",r=>{!this.menu.hidden&&!this.menu.contains(r.target)&&(this.menu.hidden=!0)},!0);const s=this.canvas;s.addEventListener("pointerdown",r=>{this.drag={x:r.clientX,moved:!1},s.setPointerCapture(r.pointerId)}),s.addEventListener("pointermove",r=>{if(!this.drag)return;const a=r.clientX-this.drag.x;Math.abs(a)>3&&(this.drag.moved=!0),this.drag.moved&&(this.turn(-a*(2*Yr)/s.clientWidth),this.drag.x=r.clientX)}),s.addEventListener("pointerup",r=>{const a=this.drag;if(this.drag=null,!a||a.moved)return;const o=s.getBoundingClientRect(),c=r.clientX-o.left,l=r.clientY-o.top,h=this.placed.map(d=>({b:d.b,d:Math.hypot(d.x-c,d.y-l)})).filter(d=>d.d<22).sort((d,u)=>d.d-u.d);h.length===1||h.length>1&&h[1].d-h[0].d>10?this.face(h[0].b):h.length>1&&this.choose(h.map(d=>d.b),r.clientX-o.left)})}canvas=document.createElement("canvas");ctx=this.canvas.getContext("2d");blips=[];placed=[];drag=null;menu=document.createElement("div");choose(e,t){this.menu.replaceChildren(...e.slice(0,8).map(n=>{const s=document.createElement("button");return s.innerHTML=`<b>${n.name}</b><small>${n.ground?"on the ground":`${Math.round(n.upM/.3048/100)*100} ft`} · ${n.km.toFixed(1)} km</small>`,s.addEventListener("click",()=>{this.menu.hidden=!0,this.face(n)}),s})),this.menu.style.left=`${Math.min(Math.max(t-90,0),this.canvas.clientWidth-180)}px`,this.menu.hidden=!1}set(e){this.blips=e}draw(e,t){const n=this.canvas,s=Math.min(devicePixelRatio,2),r=n.clientWidth,a=n.clientHeight;n.width!==Math.round(r*s)&&(n.width=Math.round(r*s),n.height=Math.round(a*s));const o=this.ctx;o.setTransform(s,0,0,s,0,0),o.clearRect(0,0,r,a),o.fillStyle=Tw,Cw(o,0,0,r,a,14),o.fill();const c=u=>r/2+sl(u-e)/Yr*(r/2),l=r*Math.min(t/(2*Yr),1);o.fillStyle="rgba(255,255,255,0.12)",o.fillRect(r/2-l/2,0,l,a),o.fillStyle="rgba(255,255,255,0.35)",o.fillRect(r/2-.5,0,1,a),o.fillStyle="rgba(255,255,255,0.25)",o.fillRect(10,a-9,r-20,1),o.textAlign="center",o.textBaseline="top";for(let u=0;u<360;u+=5){const f=sl(u-e);if(Math.abs(f)>Yr)continue;const g=c(u),x=["N","NE","E","SE","S","SW","W","NW"][u/45]??"";x?(o.font=`${x.length===1?800:600} 10px ui-rounded, -apple-system, system-ui, sans-serif`,o.fillStyle=x==="N"?"rgba(255,70,70,0.95)":"rgba(235,235,245,0.6)",o.fillText(x,g,4)):(o.fillStyle="rgba(235,235,245,0.25)",o.fillRect(g-.5,4,1,u%15===0?6:3))}o.textBaseline="alphabetic",o.font="600 10px -apple-system, system-ui, sans-serif",o.fillStyle="rgba(235,235,245,0.7)",o.textAlign="right",o.fillText(`${Math.round((e+360)%360)}°`,r-10,a-13),this.placed=[];const h=[...this.blips].sort((u,f)=>u.km-f.km),d=[];for(const u of[...h].reverse()){const f=sl(u.bearing-e),g=Math.abs(f)>Yr-4,x=g?f<0?16:r-16:c(u.bearing),p=u.ground?a-15:30-Math.min(8,8/Math.max(u.km,1)),m=u.ground?9:Math.max(10,18-u.km*.6),_=["#8e8e93","#ff9f0a","#30d158"][u.vis??0];if(o.save(),o.translate(x,p),o.rotate((u.track-e)*Math.PI/180),o.scale(m/20,m/20),o.fillStyle=_,o.globalAlpha=g?.6:1,o.fill(Pw),o.restore(),g){o.fillStyle=_,o.globalAlpha=.8,o.beginPath();const v=f<0?-1:1;o.moveTo(x+v*11,p),o.lineTo(x+v*6,p-4),o.lineTo(x+v*6,p+4),o.fill(),o.globalAlpha=1}u.sel&&(o.strokeStyle="rgba(214,226,240,0.9)",o.lineWidth=1.5,o.beginPath(),o.arc(x,p,m*.75+3,0,Math.PI*2),o.stroke()),this.placed.push({b:u,x,y:p})}o.textAlign="center",o.font="600 9px -apple-system, system-ui, sans-serif",o.fillStyle="#fff";for(const u of this.placed.slice().reverse()){if(d.length>=3)break;const f=o.measureText(u.b.name).width,g=u.x-f/2,x=u.x+f/2;if(d.some(m=>g<m.x1+6&&x>m.x0-6))continue;const p=u.b.ground?u.y-8:u.y+16;o.fillText(u.b.name,Math.min(Math.max(u.x,f/2+6),r-f/2-6),p),d.push({x0:g,x1:x})}}}const sl=i=>(i+540)%360-180;function Cw(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}const Pw=new Path2D("M0,-10 C1.2,-10 1.5,-8 1.5,-6 L1.5,-2 L9,2.5 L9,4.5 L1.5,2.5 L1.2,7 L4,9 L4,10.3 L0,9.3 L-4,10.3 L-4,9 L-1.2,7 L-1.5,2.5 L-9,4.5 L-9,2.5 L-1.5,-2 L-1.5,-6 C-1.5,-8 -1.2,-10 0,-10 Z"),rl=76,al=.3048;function wf(i,e,t){const n=document.createElement("canvas"),s=64+i.length*44;n.width=s,n.height=96;const r=n.getContext("2d");return r.fillStyle=e,r.fillRect(0,0,s,96),r.strokeStyle=t,r.lineWidth=4,r.strokeRect(6,6,s-12,84),r.fillStyle=t,r.font='700 64px "Helvetica Neue", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,s/2,52),n}class Lw{faces=[];rect=new Map;add(e,t){this.faces.some(n=>n.key===e)||this.faces.push({key:e,c:t()})}build(){let n=0,s=0,r=0;const a=[];for(const d of this.faces)n+d.c.width+8>1024&&(n=0,s+=r+8,r=0),a.push([n,s]),n+=d.c.width+8,r=Math.max(r,d.c.height);const o=2**Math.ceil(Math.log2(s+r+8)),c=document.createElement("canvas");c.width=1024,c.height=o;const l=c.getContext("2d");this.faces.forEach((d,u)=>{const[f,g]=a[u];l.drawImage(d.c,f,g),l.drawImage(d.c,0,0,1,d.c.height,f-8/2,g,8/2,d.c.height),l.drawImage(d.c,d.c.width-1,0,1,d.c.height,f+d.c.width,g,8/2,d.c.height),this.rect.set(d.key,[f/1024,1-(g+d.c.height)/o,(f+d.c.width)/1024,1-g/o])});const h=new Qi(c);return h.colorSpace=St,h.anisotropy=8,h}}function Iw(i,e,t){const s=Ot(e,i.at[0],i.at[1]),r=new Xe().makeRotationY(-i.towards).setPosition(i.at[0],s,-i.at[1]),[a,o,c,l]=t,h=[0,Math.PI].map(u=>{const f=new Zi(i.widthM,1),g=f.getAttribute("uv");for(let x=0;x<g.count;x++)g.setXY(x,a+g.getX(x)*(c-a),o+g.getY(x)*(l-o));return f.translate(0,0,.127).rotateY(u).translate(0,.45+1/2,0).applyMatrix4(r).toNonIndexed()}),d=[new An(i.widthM,1,.25).translate(0,.45+1/2,0)];for(const u of[-i.widthM/2+.3,i.widthM/2-.3])d.push(new kn(.05,.05,.45,6).translate(u,.22,0));return{faces:h,body:d.map(u=>(u.deleteAttribute("uv"),u.applyMatrix4(r).toNonIndexed()))}}function Dw(i){const e=new Rt,t=[],n=new Lw,s=[];for(const h of i.runways){const[d,u]=h.pts,f=Math.hypot(u[0]-d[0],u[1]-d[1]),g=(u[0]-d[0])/f,x=(u[1]-d[1])/f,p=h.ref.replace("/","-");n.add("hold"+p,()=>wf(p,"#c8102e","#ffffff"));const m=b=>(b[0]-d[0])*g+(b[1]-d[1])*x,_=b=>-(b[0]-d[0])*x+(b[1]-d[1])*g;for(const b of i.paths){if(b.rgb[0]>.8)continue;const A=b.pts;if(A.some(S=>Math.abs(_(S))<h.w/2+5&&m(S)>-30&&m(S)<f+30))for(let S=1;S<A.length;S++){const E=Math.abs(_(A[S-1])),w=Math.abs(_(A[S]));if((E-rl)*(w-rl)>0)continue;const y=(rl-E)/(w-E||1),P=[A[S-1][0]+(A[S][0]-A[S-1][0])*y,A[S-1][1]+(A[S][1]-A[S-1][1])*y],F=m(P);if(F<-20||F>f+20)continue;let O=A[S][0]-A[S-1][0],U=A[S][1]-A[S-1][1];const G=Math.hypot(O,U)||1;O/=G,U/=G,w>E&&(O=-O,U=-U);const k=b.w/2+4,C=Math.atan2(-O,-U);for(const D of[1,-1])s.push({key:"hold"+p,widthM:2.4,at:[P[0]-U*k*D,P[1]+O*k*D],towards:C,red:!0})}}const v=Math.floor(f/(1e3*al));for(let b=1;b<v;b++){const A=b*1e3*al;for(const M of[1,-1]){const S=Math.round((f-A)/(1e3*al));if(S<1)continue;n.add("dist"+S,()=>wf(String(S),"#111111","#ffffff"));const E=(h.w/2+15)*M,w=[d[0]+g*A-x*E,d[1]+x*A+g*E];s.push({key:"dist"+S,widthM:1.2,at:w,towards:Math.atan2(-g,-x),red:!1})}}}const r=n.build(),a=[],o=[],c=[];for(const h of s){const d=Iw(h,i,n.rect.get(h.key));(h.red?a:o).push(...d.faces),c.push(...d.body)}for(const[h,d]of[[a,.35],[o,.25]]){if(!h.length)continue;const u=new Pt({map:r,roughness:.6,emissive:16777215,emissiveMap:r,emissiveIntensity:0});u.userData.nightGlow=d,t.push(u),e.add(new Ye(ti(h),u))}if(c.length){const h=new Ye(ti(c),new Pt({color:2763306,roughness:.7}));h.castShadow=!0,h.userData.minorCaster=!0,e.add(h)}const l=[];for(const h of i.runways){const[d,u]=h.pts,f=Math.hypot(u[0]-d[0],u[1]-d[1]),g=(u[0]-d[0])/f,x=(u[1]-d[1])/f;for(let p=0;p<=f;p+=60)for(const m of[1,-1]){const _=d[0]+g*p-x*m*(h.w/2+1),v=d[1]+x*p+g*m*(h.w/2+1),b=Ot(i,_,v);l.push(new kn(.04,.05,.3,5).translate(_,b+.15,-v),new xa(.09,6,4).translate(_,b+.35,-v))}}return l.length&&e.add(new Ye(ti(l.map(h=>h.toNonIndexed())),new Pt({color:14275784,roughness:.4,metalness:.2}))),{group:e,glowing:t}}const Nw=305,Uw=914,ol=30,Fw=4,Sf=730,Ow=2e3,mo=30,kw=4.2,Bw=300,zw=30,cl=330,Af=.2,go=new xe(1,.95,.85),ll=new xe(1,.12,.08),Gw=new xe(.15,1,.35);function Hw(i){const e=[],t=[],n=[],s=[],r=[0,0],a=(u,f,g,x,p=1,m=-1)=>{let _=1;if(x){const v=r[0]-u,b=r[1]-f,A=Math.hypot(v,b)||1,M=Math.abs((v*x[0]+b*x[1])/A);_=Af+(1-Af)*M**4}e.push(u,Ot(i,u,f)+.4,-f),t.push(g.r,g.g,g.b),n.push(_*p),s.push(m)};for(const u of i.runways){const[f,g]=u.pts,x=Math.hypot(g[0]-f[0],g[1]-f[1]),p=[(g[0]-f[0])/x,(g[1]-f[1])/x],m=(r[0]-f[0])*p[0]+(r[1]-f[1])*p[1];for(let _=ol/2;_<x;_+=ol){const v=m<_?x-_:_,b=v<Nw||v<Uw&&Math.round(_/ol)%2?ll:go;a(f[0]+p[0]*_,f[1]+p[1]*_,b,p,.75)}for(const[_,v]of[[f,[-p[0],-p[1]]],[g,p]]){const b=(r[0]-_[0])*v[0]+(r[1]-_[1])*v[1]>0;for(let M=-u.w/2;M<=u.w/2+.1;M+=Fw)a(_[0]-v[1]*M,_[1]+v[0]*M,b?Gw:ll,v,.8);if(x<Ow)continue;const A=Math.floor((Sf-cl)/mo)+1;for(let M=mo;M<=Sf;M+=mo){const S=_[0]+v[0]*M,E=_[1]+v[1]*M,w=Math.abs(M-Bw)<1,y=w?zw:kw,P=w?13:5;for(let F=0;F<P;F++){const O=-y/2+y*F/(P-1);a(S-v[1]*O,E+v[0]*O,go,v,.8)}M>=cl&&a(S,E,go,v,1.6,(A-1-Math.round((M-cl)/mo))/A)}}}for(let u=0;u<n.length;u++)for(let f=0;f<3;f++)t[u*3+f]*=n[u];const o=new Ze;o.setAttribute("position",new Ge(e,3)),o.setAttribute("color",new Ge(t,3)),o.setAttribute("flash",new Ge(s,1));const c={night:{value:0},time:{value:0}},l=new Rn({size:4,vertexColors:!0,map:ni(),sizeAttenuation:!1,transparent:!0,blending:ln,depthWrite:!1});l.onBeforeCompile=u=>{Object.assign(u.uniforms,c),u.vertexShader=`attribute float flash;
uniform float time;
varying float vOn;
`+u.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vOn = 1.0;
  if (flash >= 0.0) { float r = fract(time / 0.5) / 0.75; vOn = (r >= flash && r < flash + 0.09) ? 1.0 : 0.0; gl_PointSize *= 1.8; }`),u.fragmentShader=`uniform float night;
varying float vOn;
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb *= 1.6 * night * vOn;`)};const h=new Cn(o,l);h.frustumCulled=!1;const d=new Rt;return d.add(h),{group:d,set:(u,f)=>{c.night.value=u,c.time.value=f,d.visible=u>.02}}}const Qe=(i,e,t,n={})=>({h:i,along:e,across:t,...n}),Vw=[{name:"Foshay Tower",lat:44.97447,lon:-93.27154,groundM:255,lit:[20,125],axisDeg:121,boxy:!0,levels:[Qe(0,15,12),Qe(110,10.5,8),Qe(125,7,5.5),Qe(137,.4,.4)]},{name:"Wells Fargo Center",lat:44.97684,lon:-93.27088,groundM:255,lit:[196,230],light:"gold",beacon:!1,tone:.1,axisDeg:30,boxy:!0,levels:[Qe(0,30,22),Qe(170,30,22),Qe(170.5,26,19),Qe(195,26,19),Qe(195.5,21,16),Qe(215,20,15),Qe(215.5,14,11),Qe(230,12,9),Qe(236,4,3)]},{name:"Capella Tower",lat:44.97589,lon:-93.26834,groundM:255,lit:[211,236],light:"cool",beacon:!1,profile:[[0,28],[208,27],...Array.from({length:11},(i,e)=>{const t=e/10;return[208.5+28.5*t,Math.max(27*Math.sqrt(1-t*t),.5)]})]},{name:"U.S. Bank Stadium",lat:44.97355,lon:-93.25745,groundM:250,beacon:!1,tone:-.2,axisDeg:300,boxy:!0,windows:!1,levels:[Qe(0,127,120),Qe(45,127,120),Qe(83,15,25,{shift:110})]},{name:"Cathedral of Saint Paul",lat:44.9466,lon:-93.109,groundM:270,lit:[33,86],beacon:!1,windows:!1,levels:[Qe(0,45,35,{square:!0}),Qe(32,45,35,{square:!0}),Qe(32.2,16,16),Qe(48,15.5,15.5),Qe(56,14.5,14.5),Qe(64,12.5,12.5),Qe(71,9.5,9.5),Qe(75,5,5),Qe(75.5,3.5,3.5),Qe(86,2.5,2.5),Qe(87,1,1),Qe(93,.4,.4)]},{name:"Minnesota State Capitol",lat:44.9552,lon:-93.10222,groundM:255,lit:[27,62],beacon:!1,tone:.3,axisDeg:90,windows:!1,levels:[Qe(0,66,34.5,{square:!0}),Qe(25,66,34.5,{square:!0}),Qe(25.2,15,15),Qe(42,15,15),Qe(48,13,13),Qe(54,10,10),Qe(59,5.5,5.5),Qe(59.5,3,3),Qe(66,2,2),Qe(68,.4,.4)]},{name:"First National Bank Building",lat:44.94638,lon:-93.09111,groundM:225,lit:[107,125],light:"red",beacon:!1,axisDeg:55,boxy:!0,levels:[Qe(0,28.5,16),Qe(104,26,14),Qe(104.5,12,3),Qe(127,12,3)]}],Ww=6371e3,jw=.13,Kr=i=>i*i/(2*Ww)*(1-jw);function cm(i){i=i.index?i.toNonIndexed():i,i.computeVertexNormals();const e=i.getAttribute("normal");for(let t=0;t<e.count;t++){const n=e.getX(t),s=e.getY(t),r=e.getZ(t);Math.hypot(n,s,r)>.5||e.setXYZ(t,0,1,0)}return i}function Ks(i,e,t,n,s,r){i=cm(i);const a=i.getAttribute("position").count,o=new Float32Array(a*3),c=new Float32Array(a*4);for(let l=0;l<a;l++)o.set([r.r,r.g,r.b],l*3),c.set([e,t,n,s?1:0],l*4);i.setAttribute("color",new rt(o,3)),i.setAttribute("bldA",new rt(c,4));for(const l of Object.keys(i.attributes))["position","normal","color","bldA"].includes(l)||i.deleteAttribute(l);return i}function Xw(i,e){const t=i.getAttribute("position").count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set([e.r,e.g,e.b],s*3);return new rt(n,3)}function Ef(i,e,t,n,s,r,a=1,o=-1/0,c=1/0){const l=e*Math.PI/180,h=Math.sin(l),d=Math.cos(l),u=Math.cos(l),f=-Math.sin(l),g=24,x=M=>{const S=M.square??t,E=[];for(let w=0;w<g;w++){const y=w/g*Math.PI*2;let P=Math.cos(y),F=Math.sin(y);if(S){const C=Math.max(Math.abs(P),Math.abs(F));P/=C,F/=C}const O=P*M.along*a+(M.shift??0),U=F*M.across*a,G=n+h*O+u*U,k=s+d*O+f*U;E.push(new I(G,r+Math.min(Math.max(M.h,o),c),-k))}return E},p=i.filter((M,S)=>!(M.h<o&&i[S+1]&&i[S+1].h<=o)&&!(M.h>c&&i[S-1]&&i[S-1].h>=c)),m=[],_=p.map(x);for(let M=1;M<_.length;M++)for(let S=0;S<g;S++){const E=_[M-1][S],w=_[M-1][(S+1)%g],y=_[M][S],P=_[M][(S+1)%g];m.push(...E.toArray(),...w.toArray(),...P.toArray(),...E.toArray(),...P.toArray(),...y.toArray())}const v=_[_.length-1],b=v.reduce((M,S)=>M.add(S),new I).multiplyScalar(1/g);for(let M=0;M<g;M++)m.push(...b.toArray(),...v[(M+1)%g].toArray(),...v[M].toArray());const A=new Ze;return A.setAttribute("position",new Ge(m,3)),A}async function qw(i){const e=await(await fetch("/horizon_msp.json")).json(),t=new Rt,n=[],s=[],r=[],a=(e.origin[1]-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,o=(e.origin[0]-i.origin[0])*110540,c=e.groundM-i.groundM,l=(Y,J=0)=>{const de=(Math.sin(Y*12.9898)*43758.5453%1+1)%1,me=.74+.1*de+J*.3;return new xe().setRGB(me*.97,me*.99,me*1.03,St)};for(const[Y,J,de,me,ve,De]of e.skyline){const q=Y+a,ae=J+o,N=Math.hypot(q,ae),Ce=-Kr(N),he=new An(Math.max(me,8),de,Math.max(ve,8)).translate(0,de/2,0).rotateY(Math.PI/2-De*Math.PI/180).translate(q,Ce,-ae);s.push(Ks(he,Ce,Ce+de,4,!1,l(q+ae))),de>90&&r.push(q,Ce+de+1,-ae)}const h={warm:16765594,cool:15266047,red:16726570,gold:16762458};for(const Y of Vw){const[J,de]=[(Y.lon-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,(Y.lat-i.origin[0])*110540],me=Y.groundM-i.groundM-Kr(Math.hypot(J,de)),ve=Y.levels??Y.profile.map(([q,ae])=>({h:q,along:ae,across:ae})),De=Math.max(...ve.map(q=>q.h));if(s.push(Ks(Ef(ve,Y.axisDeg??0,!!Y.boxy,J,de,me),me,me+De,4,Y.windows===!1,l(J,Y.tone))),Y.lit){const q=new Pt({color:1118481,emissive:h[Y.light??"warm"],emissiveIntensity:0,roughness:.9,transparent:!0,opacity:.85});q.userData.nightGlow=Y.light==="red"?1.6:.9,n.push(q);const ae=new Ye(cm(Ef(ve,Y.axisDeg??0,!!Y.boxy,J,de,me,1.02,Y.lit[0],Y.lit[1])),q);ae.userData.nightOnly=!0,t.add(ae)}Y.beacon!==!1&&r.push(J,me+De+1,-de)}const d=e.tower,u=Y=>new xe().setRGB(Y[0]/255,Y[1]/255,Y[2]/255,St),f=(d.ll[1]-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,g=(d.ll[0]-i.origin[0])*110540,x=d.groundM-i.groundM-Kr(Math.hypot(f,g)),p=[],m=[];for(const[Y,J,de,me,ve,De,q,ae]of d.boxes){const N=new An(J-Y,De-ve,me-de).translate(f+(Y+J)/2,x+(ve+De)/2,-(g+(de+me)/2));ae==="glass"?p.push(N.setAttribute("color",Xw(N,u(q)))):s.push(Ks(N,x+ve,x+De,ae==="office"?4:0,ae!=="office",u(q)))}const _=(Y,J,de)=>{const me=Y.map(([ve,De])=>new ie(De/Math.cos(Math.PI/8),ve));return new Bo(me,8,Math.PI/8).translate(f+J,x,-(g+de))},[v,b]=d.cab.at;m.push(_(d.cab.ring,v,b),_(d.cab.roof,v,b));const A=d.cab.roof[d.cab.roof.length-1];m.push(new ic(A[1]/Math.cos(Math.PI/8),8,Math.PI/8).rotateX(-Math.PI/2).translate(f+v,x+A[0],-(g+b)));for(const Y of m)s.push(Ks(Y,x+40,x+47,0,!0,u([62,70,82])));const M=new Pt({color:u([30,40,56]),roughness:.15,metalness:0,emissive:12572927,emissiveIntensity:0,side:gn});M.userData.nightGlow=.3,n.push(M),t.add(new Ye(_(d.cab.glass,v,b),M));const S=new Pt({vertexColors:!0,roughness:.25,metalness:0,emissive:16773336,emissiveIntensity:0});S.userData.nightGlow=.05,n.push(S),t.add(new Ye(ti(p.map(Y=>Y.toNonIndexed())),S));const E=d.radome,w=[new ie(.01,E.foot),new ie(E.r,E.foot),new ie(E.r,E.foot+.8)];for(let Y=1;Y<=6;Y++){const J=Y/6*Math.PI/2;w.push(new ie(Math.max(E.r*Math.cos(J),.01),E.foot+.8+(E.top-E.foot-.8)*Math.sin(J)))}s.push(Ks(new Bo(w,20).translate(f+E.at[0],x,-(g+E.at[1])),x+E.foot,x+E.top,0,!0,u([228,230,234])));for(const[Y,J]of d.masts)s.push(Ks(new kn(.06,.08,4.1,4).translate(f+Y,x+46.4+2.05,-(g+J)),x,x+50.5,0,!0,u([70,70,74])));for(const[Y,J,de]of d.reds)r.push(f+Y,x+de,-(g+J));const y=new Ye(ti(s),qp());y.castShadow=!1,y.receiveShadow=!0,t.add(y);const P=new Cn(new Ze().setAttribute("position",new Ge(r,3)),new Rn({color:16722458,size:4,map:ni(),sizeAttenuation:!1,transparent:!0,blending:ln,depthWrite:!1}));P.userData.nightOnly=!0,t.add(P);const F=new DataView(await(await fetch("/horizon_lights.bin")).arrayBuffer()),O=Math.floor(F.byteLength/5),U=new Float32Array(O*3),G=new Float32Array(O*3);for(let Y=0;Y<O;Y++){const J=F.getInt16(Y*5,!0)*2+a,de=F.getInt16(Y*5+2,!0)*2+o,me=F.getUint8(Y*5+4),ve=me&1,De=me>>1;U.set([J,Ot(i,J,de)+4-Kr(Math.hypot(J,de)),-de],Y*3);const q=([.35,.65,.95][De]??.35)*.45,ae=ve?[1,.74,.42]:[1,.93,.8];G.set([ae[0]*q,ae[1]*q,ae[2]*q],Y*3)}const k=new Rn({size:3,vertexColors:!0,map:ni(),sizeAttenuation:!1,transparent:!0,blending:ln,depthWrite:!1,opacity:0}),C=new Cn(new Ze().setAttribute("position",new rt(U,3)).setAttribute("color",new rt(G,3)),k);C.frustumCulled=!1,t.add(C);const D={WG:[[0,[1,.98,.92]],[.5,[.35,1,.55]]],SWG:[[0,[1,.98,.92]],[.07,[1,.98,.92]],[.5,[.35,1,.55]]],WY:[[0,[1,.98,.92]],[.5,[1,.82,.3]]],WGY:[[0,[1,.98,.92]],[1/3,[.35,1,.55]],[2/3,[1,.82,.3]]]},W=(e.beacons??[]).map(([Y,J,de,me])=>[Y+a,J+o,de+c,me]),Q=new Float32Array(W.length*3),K=new Float32Array(W.length*3);W.forEach(([Y,J,de],me)=>Q.set([Y,Math.max(de,0)+15-Kr(Math.hypot(Y,J)),-J],me*3));const ge=new Rn({size:9*Math.min(devicePixelRatio,2),vertexColors:!0,map:ni(),sizeAttenuation:!1,transparent:!0,blending:ln,depthWrite:!1}),le=new Ze().setAttribute("position",new rt(Q,3)).setAttribute("color",new rt(K,3)),j=new Cn(le,ge);j.frustumCulled=!1,t.add(j);const se=W.map((Y,J)=>J*.37%1);return{group:t,glowing:n,update(Y,J,de){k.opacity=Y,C.visible=Y>.02,j.visible=Y>.02,W.forEach(([me,ve,,De],q)=>{const ae=Math.atan2(de.x-me,-de.z-ve)/(2*Math.PI),N=(J/5+se[q])%1;let Ce=0,he=0,ye=0;for(const[pe,Le]of D[De]??D.WG){const Ee=Math.abs(((N+pe-ae)%1+1.5)%1-.5),L=Math.exp(-((Ee/.025)**2))*Y;Ce+=Le[0]*L,he+=Le[1]*L,ye+=Le[2]*L}K.set([Ce,he,ye],q*3)}),le.getAttribute("color").needsUpdate=!0}}}const Yw=[{speed:27,perKm:24,k:1},{speed:24,perKm:24,k:.85},{speed:14.8,perKm:26,k:.7}],hl=[.45,.32,.25,.22,.25,.4,.65,.9,1,.9,.85,.85,.9,.9,.9,.95,1,1,1,.95,.85,.75,.65,.55],Kw=.85,$w=3.4,Jw=650,Zw=i=>{const e=Math.floor(i)%24,t=i-Math.floor(i);return hl[e]+(hl[(e+1)%24]-hl[e])*t},Qw=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec3 iA, iB; attribute vec4 iP; attribute vec2 iQ;
uniform float time, busy, on, density, pxRatio; uniform vec2 viewport;
varying vec2 vUv; varying vec3 vC; varying float vA, vG; varying vec2 vHalf; varying float vR;
void main(){
  // iP: start (m), speed (m/s, its sign the way it goes), the slots' loop (m), the car's draw (0–1).
  // iQ: how far right of the way it goes (m), how bright (class, seen).
  vec3 ab = iB - iA; float L = length(ab.xz); vec3 u = ab / max(L, 1e-3);
  float s = mod(iP.x + abs(iP.y) * time, iP.z);
  float way = sign(iP.y);
  vec3 dir = u * way, right = normalize(vec3(-dir.z, 0.0, dir.x));
  vec3 p = (way > 0.0 ? iA + u * s : iB - u * s) + right * iQ.x;
  // Hidden: past its piece's end (the loop's last slot), or a slot empty at this hour.
  float show = step(s, L) * step(iP.w, busy * ${Kw.toFixed(2)}) * on;
  // Which of its ends faces you: headlights or tail lights, both dimmer side-on (HorizonTuning.Traffic sideOn/fullOn).
  vec3 toYou = cameraPosition - p; float d = length(toYou);
  float facing = dot(dir.xz, toYou.xz / max(length(toYou.xz), 1e-3));
  float head = smoothstep(-0.6, 0.4, facing), tail = smoothstep(-0.6, 0.4, -facing);
  vC = vec3(1.0, 0.97, 0.9) * head + vec3(1.0, 0.13, 0.08) * tail * 0.9;
  vec3 lamp = p + dir * (facing > 0.0 ? 2.2 : -2.2) + vec3(0.0, 0.7, 0.0);
  // Its two lamps 1.4 m apart, on screen; the quad spans both and a lamp's glow.
  vec4 c0 = projectionMatrix * viewMatrix * vec4(lamp - right * 0.7, 1.0), c1 = projectionMatrix * viewMatrix * vec4(lamp + right * 0.7, 1.0);
  vec4 cm = projectionMatrix * viewMatrix * vec4(lamp, 1.0);
  vec2 half_ = (c1.xy / c1.w - c0.xy / c0.w) * 0.5 * viewport;   // pixels from the middle to a lamp
  if (c0.w < 0.5 || c1.w < 0.5) show = 0.0;
  // A lamp's core 0.12 m, never under 0.55 px or over 2.6 (HorizonTuning.Traffic lampM, minCorePx, maxCorePx).
  float focal = projectionMatrix[1][1] * viewport.y;
  float rCore = clamp(0.12 * focal / d, 0.55 * pxRatio, 2.6 * pxRatio);
  float r = rCore * 3.0 + pxRatio;
  // Fainter with distance and into the haze: past a few km the cars of every road there land on the same few rows of
  // pixels along the horizon, and at full strength they summed to a solid white line (the app's far roads are a
  // faint glow, RoadGlow glowAlpha 0.16, fading farFade 0.55 to its reach).
  float fogK = exp(-pow(density * d, 2.0));
  vA = show * iQ.y * clamp(2500.0 / d, 0.08, 1.0) * fogK;
  vG = 1.0 - smoothstep(1500.0, 6000.0, d);   // the glow round a lamp only near: far, it only widened the line
  vec2 axis = length(half_) > 1e-3 ? normalize(half_) : vec2(1.0, 0.0);
  vec2 corner = position.xy;   // -1..1
  vec2 off = axis * corner.x * (length(half_) + r) + vec2(-axis.y, axis.x) * corner.y * r;
  vUv = off; vHalf = half_; vR = rCore;
  gl_Position = cm + vec4(off / viewport * cm.w, 0.0, 0.0);
  if (vA < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);   // nothing to draw: off the screen
  #include <logdepthbuf_vertex>
}`,eS=`
#include <common>
#include <logdepthbuf_pars_fragment>
varying vec2 vUv; varying vec3 vC; varying float vA, vG; varying vec2 vHalf; varying float vR;
void main(){
  #include <logdepthbuf_fragment>
  float d0 = length(vUv - vHalf), d1 = length(vUv + vHalf), d = min(d0, d1);
  float core = exp(-pow(d / vR, 2.0)), glow = 0.22 * vG * exp(-pow(d / (vR * 2.4 + 1.5), 2.0));
  float k = (core + glow) * vA;
  if (k < 0.003) discard;
  gl_FragColor = vec4(vC * k, 1.0);
}`;async function tS(i,e){const t=await fetch("/roads_far.bin").then(E=>E.arrayBuffer()),n=[44.8837,-93.2195],[s,r]=i.origin,a=Math.cos(s*Math.PI/180)*111320,o=110540,c=(n[1]-r)*a,l=(n[0]-s)*o,h=new DataView(t),d=Math.floor(t.byteLength/12),u=[],f=[],g=[],x=[];let p=1;const m=()=>(p=p*16807%2147483647,p/2147483647),_=(E,w)=>-.3;for(let E=0;E<d;E++){const w=E*12,y=h.getInt16(w,!0)*2+c,P=h.getInt16(w+2,!0)*2+l,F=h.getInt16(w+4,!0)*2+c,O=h.getInt16(w+6,!0)*2+l,U=h.getUint8(w+8),G=h.getUint8(w+9+e)/255,k=U&3,C=U>>2&7;if(G<.03)continue;const D=(y+F)/2,W=(P+O)/2,Q=Math.hypot(D,W);if(Q<Jw)continue;const K=Math.hypot(F-y,O-P);if(K<1)continue;p=(E*7919+13)%2147483647||1;const ge=Yw[k],le=Q<3e3?C:1,j=1e3/ge.perKm*(Q>1e4?2:1),se=Math.max(1,Math.ceil(K/j)),Y=se*j;for(const J of[1,-1])for(let de=0;de<le;de++){const me=ge.speed*(.88+.22*m())*J,ve=(de+.5)*$w;for(let De=0;De<se;De++)u.push(y,_(),-P),f.push(F,_(),-O),g.push(De*j+m()*.6*j,me,Y,m()),x.push(ve,ge.k*G)}}const v=new Zy;v.setAttribute("position",new Ge([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),v.setIndex([0,1,2,0,2,3]),v.setAttribute("iA",new gs(new Float32Array(u),3)),v.setAttribute("iB",new gs(new Float32Array(f),3)),v.setAttribute("iP",new gs(new Float32Array(g),4)),v.setAttribute("iQ",new gs(new Float32Array(x),2)),v.instanceCount=g.length/4;const b={time:{value:0},busy:{value:1},on:{value:0},density:{value:0},pxRatio:{value:1},viewport:{value:new ie(1,1)}},A=new Zt({uniforms:b,vertexShader:Qw,fragmentShader:eS,transparent:!0,depthWrite:!1,depthTest:!0,blending:ln}),M=new Ye(v,A);M.frustumCulled=!1,M.visible=!1;const S=new ie;return{mesh:M,count:v.instanceCount,update(E,w,y,P){M.visible=E>.02,M.visible&&(b.time.value=Date.now()/1e3%3600,b.busy.value=Zw(w),b.on.value=E,y.getDrawingBufferSize(S),b.viewport.value.set(S.x/2,S.y/2),b.pxRatio.value=y.getPixelRatio(),b.density.value=P?.density??0)}}}const lt=Math.PI/180,cc=i=>i.getTime()/864e5+24405875e-1-2451545;function lm(i,e,t){const n=cc(t)/36525,s=lt/3600,r=(2306.2181*n+.30188*n*n+.017998*n**3)*s,a=(2306.2181*n+1.09468*n*n+.018203*n**3)*s,o=(2004.3109*n-.42665*n*n-.041833*n**3)*s,c=i*lt+r,l=e*lt,h=Math.cos(l)*Math.sin(c),d=Math.cos(o)*Math.cos(l)*Math.cos(c)-Math.sin(o)*Math.sin(l),u=Math.sin(o)*Math.cos(l)*Math.cos(c)+Math.cos(o)*Math.sin(l);return[(Math.atan2(h,d)+a)/lt,Math.asin(u)/lt]}const hm=(i,e)=>new I(Math.cos(e*lt)*Math.cos(i*lt),Math.cos(e*lt)*Math.sin(i*lt),Math.sin(e*lt));function nS(i,e,t){const r=(((18.697374558+24.06570982441908*cc(i))%24+24)%24*15+t)*lt,a=e*lt,o=Math.sin(r),c=Math.cos(r),l=Math.sin(a),h=Math.cos(a);return new Xe().set(-o,c,0,0,h*c,h*o,l,0,l*c,l*o,-h,0,0,0,0,1)}function iS(i){const e=(280.46+.9856474*i)%360,t=(357.528+.9856003*i)%360*lt;return e+1.915*Math.sin(t)+.02*Math.sin(2*t)}function sS(i,e,t){const n=cc(i),s=(F,O)=>(F+O*n)%360*lt,r=s(218.316,13.176396),a=s(134.963,13.064993),o=s(93.272,13.22935),c=s(297.85,12.190749),l=s(357.529,.98560028),h=Math.sin,d=Math.cos,u=r/lt+6.289*h(a)-1.274*h(a-2*c)+.658*h(2*c)-.186*h(l)-.059*h(2*a-2*c)-.057*h(a-2*c+l)+.053*h(a+2*c)+.046*h(2*c-l)+.041*h(a-l)-.035*h(c)-.031*h(a+l)-.015*h(2*o-2*c)+.011*h(a-4*c),f=5.128*h(o)+.281*h(a+o)+.278*h(a-o)+.173*h(2*c-o)+.055*h(2*c-a+o)+.046*h(2*c-a-o)+.033*h(2*c+o),g=385001-20905*d(a)-3699*d(2*c-a)-2956*d(2*c),x=u*lt,p=f*lt,m=(23.439-4e-7*n)*lt,_=Math.atan2(h(x)*d(m)-Math.tan(p)*h(m),d(x)),v=Math.asin(h(p)*d(m)+d(p)*h(m)*h(x)),b=((18.697374558+24.06570982441908*n)%24+24)%24,A=(b*15+t)*lt-_,M=e*lt,S=Math.asin(h(M)*h(v)+d(M)*d(v)*d(A)),E=Math.atan2(-h(A),d(M)*Math.tan(v)-h(M)*d(A)),w=S-Math.asin(6378/g)*d(S),y=(u-iS(n))%360,P=Math.acos(d(p)*d(y*lt));return{az:(E/lt+360)%360,el:w/lt,lit:(1-d(P))/2,waxing:(y+360)%360<180}}const rS=[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0,562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0],aS=[{name:"Mercury",el:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081],rgb:[.95,.9,.85],mag:i=>-.42+.038*i-273e-6*i*i+2e-6*i**3},{name:"Venus",el:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418],rgb:[1,.98,.9],mag:i=>-4.4+9e-4*i+239e-6*i*i-65e-8*i**3},{name:"Mars",el:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343],rgb:[1,.68,.48],mag:i=>-1.52+.016*i},{name:"Jupiter",el:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106],rgb:[1,.95,.86],mag:i=>-9.4+.005*i},{name:"Saturn",el:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794],rgb:[1,.92,.75],mag:()=>-8.88}];function Tf(i,e){const t=i[0]+i[6]*e,n=i[1]+i[7]*e,s=(i[2]+i[8]*e)*lt,r=i[3]+i[9]*e,a=i[4]+i[10]*e,o=i[5]+i[11]*e,c=(a-o)*lt,l=(r-a)%360*lt;let h=l+n*Math.sin(l);for(let v=0;v<6;v++)h-=(h-n*Math.sin(h)-l)/(1-n*Math.cos(h));const d=t*(Math.cos(h)-n),u=t*Math.sqrt(1-n*n)*Math.sin(h),f=Math.cos(c),g=Math.sin(c),x=Math.cos(o*lt),p=Math.sin(o*lt),m=Math.cos(s),_=Math.sin(s);return new I((f*x-g*p*m)*d+(-g*x-f*p*m)*u,(f*p+g*x*m)*d+(-g*p+f*x*m)*u,g*_*d+f*_*u)}function oS(i){const e=cc(i)/36525,t=Tf(rS,e),n=23.43928*lt;return aS.map(s=>{const r=Tf(s.el,e),a=r.clone().sub(t),o=r.length(),c=a.length(),l=t.length(),h=Math.acos(Math.min(Math.max((o*o+c*c-l*l)/(2*o*c),-1),1))/lt,d=new I(a.x,a.y*Math.cos(n)-a.z*Math.sin(n),a.y*Math.sin(n)+a.z*Math.cos(n)),[u,f]=lm(Math.atan2(d.y,d.x)/lt,Math.asin(d.z/c)/lt,i);return{dir:hm(u,f),mag:s.mag(h)+5*Math.log10(o*c),rgb:s.rgb}})}const hs=4e4;function Rf(){const i=document.createElement("canvas");i.width=i.height=32;const e=i.getContext("2d"),t=e.createRadialGradient(16,16,0,16,16,16);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,32,32);const n=new Rn({size:1,vertexColors:!0,map:new Qi(i),sizeAttenuation:!1,transparent:!0,depthWrite:!1,fog:!1,blending:ln});return n.onBeforeCompile=s=>{s.vertexShader=`attribute float psize;
`+s.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},n}function Cf(i,e){return(.6+2.4*Math.min(Math.max((4-i)/5.5,0),1))*2.2*e}function Pf(i){return Math.min(Math.max(.25+.75*(4.5-i)/4.5,.25),1)}async function cS(i,e,t){const n=Math.min(devicePixelRatio,2),s=new Date,r=(await(await fetch("/stars.json")).json()).stars,a=[],o=[],c=[];for(const[A,M,S,E]of r){const[w,y]=lm(A,M,s),P=hm(w,y).multiplyScalar(hs),F=Math.min(Math.max(((E??.6)-.6)/1,-1),1),O=Pf(S),U=F<0?[1+(.8-1)*-F,1+(.88-1)*-F,1]:[1,1+(.8-1)*F,1+(.6-1)*F];a.push(P.x,P.y,P.z),o.push(U[0]*O,U[1]*O,U[2]*O),c.push(Cf(S,n))}const l=new Ze().setAttribute("position",new Ge(a,3)).setAttribute("color",new Ge(o,3)).setAttribute("psize",new Ge(c,1)),h=new Rt;h.matrixAutoUpdate=!1,i.add(h);const d=Rf(),u=new Cn(l,d);u.frustumCulled=!1,u.renderOrder=-1,h.add(u);const f=new Ze().setAttribute("position",new Ge(new Float32Array(15),3)).setAttribute("color",new Ge(new Float32Array(15),3)).setAttribute("psize",new Ge(new Float32Array(5),1)),g=new Cn(f,Rf());g.frustumCulled=!1,g.renderOrder=-1,h.add(g);const x=document.createElement("canvas");x.width=x.height=128;const p=new Qi(x);p.colorSpace=St;const m=new oh(new Fo({map:p,transparent:!0,depthWrite:!1,fog:!1}));m.renderOrder=-1,i.add(m);let _=-1,v=!1;const b=(A,M)=>{const S=x.getContext("2d"),E=60;S.clearRect(0,0,128,128),S.fillStyle="rgba(60,66,80,0.55)",S.beginPath(),S.arc(64,64,E,0,Math.PI*2),S.fill(),S.save(),S.translate(64,64),M||S.scale(-1,1),S.fillStyle="#f2efe6",S.beginPath(),S.arc(0,0,E,-Math.PI/2,Math.PI/2);const w=1-2*A;S.ellipse(0,0,Math.abs(w)*E,E,0,Math.PI/2,-Math.PI/2,w>0),S.fill(),S.restore(),p.needsUpdate=!0,_=A,v=M};return{update(A,M,S,E,w,y=1){h.matrix.copy(nS(A,e,t)).setPosition(M),h.matrixWorldNeedsUpdate=!0;const P=pt.clamp((-S-7)/6,0,1)*y;d.opacity=P,g.material.opacity=pt.clamp((-S-3)/6,0,1)*y,u.visible=P>.01;const F=oS(A),O=f.getAttribute("position"),U=f.getAttribute("color"),G=f.getAttribute("psize");F.forEach((K,ge)=>{const le=K.dir.multiplyScalar(hs);O.setXYZ(ge,le.x,le.y,le.z);const j=Pf(K.mag);U.setXYZ(ge,K.rgb[0]*j,K.rgb[1]*j,K.rgb[2]*j),G.setX(ge,Cf(K.mag,n)*1.2)}),O.needsUpdate=U.needsUpdate=G.needsUpdate=!0;const k=sS(A,e,t),C=k.az*lt,D=k.el*lt;(Math.abs(k.lit-_)>.01||k.waxing!==v)&&b(k.lit,k.waxing),m.position.set(M.x+Math.sin(C)*Math.cos(D)*hs,M.y+Math.sin(D)*hs,M.z-Math.cos(C)*Math.cos(D)*hs);const W=w/(2*Math.tan(E.fov*lt/2)*hs),Q=2*hs*Math.tan(.26*lt);m.scale.setScalar(Math.max(Q,12/W)),m.visible=k.el>-1&&y>.05,m.material.opacity=(.35+.65*pt.clamp((-S+2)/8,0,1))*Math.min(1,y*1.3)}}}const fn={sedan:{length:4.7,width:1.8,belt:.85,roof:1.42,cabin:[.22,.02,-.2,-.32],glass:!0},suv:{length:4.8,width:1.9,belt:1,roof:1.72,cabin:[.2,.06,-.4,-.44],glass:!0},pickup:{length:5.6,width:2,belt:1.05,roof:1.85,cabin:[.2,.07,-.08,-.1],glass:!0},van:{length:5.3,width:2,belt:1.05,roof:2.05,cabin:[.38,.22,-.46,-.48],glass:!0},boxTruck:{length:7,width:2.5,belt:3.4,roof:3.55,cabin:[.49,.48,-.48,-.49],glass:!1},semi:{length:16.2,width:2.6,belt:4,roof:4.15,cabin:[.49,.48,-.48,-.49],glass:!1},tug:{length:3.2,width:1.7,belt:.95,roof:1.9,cabin:[.12,.02,-.32,-.36],glass:!0},tractor:{length:6.2,width:2.5,belt:1.6,roof:3,cabin:[.42,.36,-.06,-.1],glass:!1},cart:{length:3.2,width:1.6,belt:1.7,roof:1.8,cabin:[.49,.48,-.48,-.49],glass:!1},cab:{length:2.6,width:2.4,belt:1.5,roof:3.05,cabin:[.44,.3,-.4,-.45],glass:!1}},Rr=(i,e,t)=>new xe().setRGB(i,e,t,St),Lf=[[.92,.92,.9],[.92,.92,.9],[.7,.71,.72],[.7,.71,.72],[.42,.43,.45],[.12,.12,.13],[.12,.12,.13],[.2,.28,.45],[.6,.12,.12]].map(([i,e,t])=>Rr(i,e,t)),If=Rr(.93,.93,.92),lS=Rr(.3,.31,.33),Df=Rr(.72,.73,.74),hS=Rr(.2,.24,.29),uS=Rr(.1,.1,.11),dS=[["sedan",.45],["suv",.32],["pickup",.14],["van",.09]],Nf=.32,ul=.34;function fS(i){const e=i.length,[t,n,s,r]=i.cabin.map(u=>u*e),a=new Ei([new ie(-e/2,Nf),new ie(e/2,Nf),new ie(e/2,i.belt),new ie(-e/2,i.belt)]),o=new Ei([new ie(r,i.belt),new ie(t,i.belt),new ie(n,i.roof),new ie(s,i.roof)]),c=(u,f)=>new Aa(u,{depth:f,bevelEnabled:!1}).translate(0,0,-f/2),l=c(a,i.width),h=c(o,i.width*(i.glass?.9:1)),d=[];for(const u of[-.3*e,.3*e])for(const f of[-1,1])d.push(new kn(ul,ul,.25,10).rotateX(Math.PI/2).translate(u,ul,f*(i.width/2-.12)));return i.glass?{body:l,glass:h,wheels:dl(d)}:{body:dl([l,h]),wheels:dl(d)}}function dl(i){const e=i.map(n=>n.index?n.toNonIndexed():n),t=new Ze;for(const n of["position","normal"]){const s=e.map(c=>c.getAttribute(n).array),r=s.reduce((c,l)=>c+l.length,0),a=new Float32Array(r);let o=0;for(const c of s)a.set(c,o),o+=c.length;t.setAttribute(n,new rt(a,3))}return t}function pS(i){const e=new Rt,t=gS(7),n=()=>{let C=t();for(const[D,W]of dS)if((C-=W)<=0)return D;return"sedan"},s=C=>C==="boxTruck"||C==="semi"||C==="cab"||C==="tractor"?If:C==="tug"?lS:C==="cart"?Df:Lf[Math.floor(t()*Lf.length)],r=[],a=(C,D,W,Q,K,ge)=>{const le=(j,se)=>ge.push({kind:j,x:D+Math.sin(Q)*se,y:W+Math.cos(Q)*se,heading:Q,color:s(j),moving:K});C==="semi"?(le("semi",0),le("tractor",fn.semi.length/2+fn.tractor.length/2-2.2)):C==="boxTruck"?(le("boxTruck",0),le("cab",fn.boxTruck.length/2+.6+fn.cab.length/2)):le(C,0)};for(const C of i.vehicles??[]){const D=C.kind==="truck"?"boxTruck":C.kind==="car"?n():C.kind;a(D,C.x,C.y,C.headingDeg*Math.PI/180,!1,r)}const o=(i.fleets??[]).map(C=>{const D=[...C.pts];Math.hypot(D[0][0]-D.at(-1)[0],D[0][1]-D.at(-1)[1])>1&&D.push(D[0]);const W=[0];for(let se=1;se<D.length;se++)W.push(W[se-1]+Math.hypot(D[se][0]-D[se-1][0],D[se][1]-D[se-1][1]));const Q=W.at(-1),K=C.kind==="cars"?9:6.5,ge=Math.max(1,Math.round(Q/1e3*(C.perKm??3))),le=Array.from({length:ge},()=>C.kind==="trucks"?"boxTruck":C.kind==="tugs"?"tug":n());return{pts:D,cum:W,total:Q,speed:K,n:ge,kinds:le,colors:le.map(s),kind:C.kind,keep:0}}),c=(C,D)=>o.some(W=>W.kind!=="cars"&&W.pts.some((Q,K)=>K>0&&mS(C,D,W.pts[K-1],Q)<6));for(let C=r.length-1;C>=0;C--)c(r[C].x,r[C].y)&&r.splice(C,1);const l=o.flatMap((C,D)=>C.kinds.map((W,Q)=>({l:C,li:D,j:Q,kind:W,d:C.total/C.n*Q,prio:D*100+Q,movedAt:0})));let h=[],d=0;const u=(C,D)=>{D=(D%C.total+C.total)%C.total;const W=Math.max(1,C.cum.findIndex(le=>le>=D)),Q=C.pts[W-1],K=C.pts[W],ge=(D-C.cum[W-1])/(C.cum[W]-C.cum[W-1]||1);return[Q[0]+(K[0]-Q[0])*ge,Q[1]+(K[1]-Q[1])*ge]},f=(C,D,W=C.keep)=>{const[Q,K]=u(C,D),ge=u(C,D+1.25),le=u(C,D-1.25),j=Math.atan2(ge[0]-le[0],ge[1]-le[1]);return[Q+Math.cos(j)*W,K-Math.sin(j)*W,j]},g=new Map,x=(C,D=1)=>g.set(C,(g.get(C)??0)+D);for(const C of r)x(C.kind);for(const C of o)for(const D of C.kinds)x(D),D==="boxTruck"&&x("cab"),D==="tug"&&x("cart",2);const p=new Pt({roughness:.55,metalness:.1}),m=new Pt({color:hS,roughness:.15,metalness:0}),_=new Pt({color:uS,roughness:.9}),v=new Map;for(const[C,D]of g){const W=fS(fn[C]),Q={body:new ji(W.body,p,D),glass:W.glass&&new ji(W.glass,m,D),wheels:new ji(W.wheels,_,D),used:0};for(const K of[Q.body,Q.glass,Q.wheels])K&&(K.castShadow=K.receiveShadow=!0,K.userData.minorCaster=!0,K.frustumCulled=!1,e.add(K));v.set(C,Q)}const b=new Xe,A=new bn,M=new I(0,1,0),S=new I(1,1,1),E=C=>{const D=v.get(C.kind),W=D.used++;A.setFromAxisAngle(M,Math.PI/2-C.heading),b.compose(new I(C.x,Ot(i,C.x,C.y),-C.y),A,S),D.body.setMatrixAt(W,b),D.glass?.setMatrixAt(W,b),D.wheels.setMatrixAt(W,b),D.body.setColorAt(W,C.color)};for(const C of r)E(C);const w=new Map([...v].map(([C,D])=>[C,D.used])),y=new Float32Array(o.reduce((C,D)=>C+D.n,0)*4*3),P=new Float32Array(y.length),F=new Ze;F.setAttribute("position",new rt(y,3)),F.setAttribute("color",new rt(P,3));const O=new Rn({size:5,vertexColors:!0,map:ni(),sizeAttenuation:!1,transparent:!0,blending:ln,depthWrite:!1}),U=new Cn(F,O);U.frustumCulled=!1,e.add(U);const G=(C,D)=>{for(const[le,j]of v)j.used=w.get(le);let W=0;const Q=(le,j,se,Y)=>{y.set([le,se,-j],W*3),P.set(Y.map(J=>J*D),W*3),W++},K=d?Math.min((C-d)/1e3,.2):0;d=C;const ge=[];for(const le of r)ge.push({x:le.x,y:le.y,h:le.heading,L:fn[le.kind].length,W:fn[le.kind].width,who:-1});for(const le of l){const[j,se,Y]=f(le.l,le.d),J=fn[le.kind],de=le.kind==="tug"?2*3.9+1.6:0,me=le.kind==="boxTruck"?.6+fn.cab.length:0,ve=(me-de)/2;ge.push({x:j+Math.sin(Y)*ve,y:se+Math.cos(Y)*ve,h:Y,L:J.length+me+de,W:J.width,who:le.prio})}h=ge;for(const le of l){const[j,se,Y]=f(le.l,le.d),J=fn[le.kind],de=J.length/2+(le.kind==="boxTruck"?.6+fn.cab.length:0),me=Math.sin(Y),ve=Math.cos(Y);let De=!1;for(const q of ge){if(q.who===le.prio)continue;const ae=q.x-j,N=q.y-se,Ce=ae*me+N*ve,he=Math.abs(-ae*ve+N*me),ye=Math.max(q.L,q.W)/2;if(Ce<=0||Ce>de+6+ye)continue;const pe=he<(J.width+q.W)/2+.6,Le=!pe&&he<ye+J.width/2+1&&Math.abs(Math.sin(q.h-Y))>.5;if(pe&&(q.who<0||Math.cos(q.h-Y)>.3||q.who<le.prio)){De=!0;break}if(Le&&q.who>=0&&q.who<le.prio){De=!0;break}}De||(le.d=(le.d+le.l.speed*K)%le.l.total,le.movedAt=C)}for(const le of l){const j=le.l,se=le.j,Y=le.d,J=le.kind,[de,me,ve]=f(j,Y),De=fn[J];if(J==="boxTruck"){E({kind:J,x:de,y:me,heading:ve,color:j.colors[se]});const Le=f(j,Y+De.length/2+.6+fn.cab.length/2);E({kind:"cab",x:Le[0],y:Le[1],heading:Le[2],color:If})}else E({kind:J,x:de,y:me,heading:ve,color:j.colors[se]});if(J==="tug")for(let Le=1;Le<=2;Le++){const Ee=f(j,Y-Le*3.9-.4);E({kind:"cart",x:Ee[0],y:Ee[1],heading:Ee[2],color:Df})}const q=J==="boxTruck"?De.length/2+.6+fn.cab.length:De.length/2,ae=De.length/2,N=Ot(i,de,me)+.7,Ce=Math.sin(ve),he=Math.cos(ve),ye=Math.cos(ve)*De.width*.32,pe=-Math.sin(ve)*De.width*.32;for(const Le of[1,-1])Q(de+Ce*q+ye*Le,me+he*q+pe*Le,N,[1,.97,.9]),Q(de-Ce*ae+ye*Le,me-he*ae+pe*Le,N,[1,.13,.08])}for(const[le,j]of v){const se=w.get(le),Y=j.used-se;for(const J of[j.body,j.glass,j.wheels])J&&(J.count=j.used,Y>0&&(J.instanceMatrix.clearUpdateRanges(),J.instanceMatrix.addUpdateRange(se*16,Y*16),J.instanceMatrix.needsUpdate=!0));j.body.instanceColor&&Y>0&&(j.body.instanceColor.clearUpdateRanges(),j.body.instanceColor.addUpdateRange(se*3,Y*3),j.body.instanceColor.needsUpdate=!0)}F.attributes.position.needsUpdate=!0,F.attributes.color.needsUpdate=!0,U.visible=D>.02};return G(Date.now(),0),{group:e,update:G,check:{boxes:()=>h,moving:()=>l.length,stuck:()=>l.filter(C=>Date.now()-C.movedAt>3e4).length}}}function mS(i,e,t,n){const s=n[0]-t[0],r=n[1]-t[1],a=s*s+r*r||1,o=Math.min(Math.max(((i-t[0])*s+(e-t[1])*r)/a,0),1);return Math.hypot(i-t[0]-s*o,e-t[1]-r*o)}function gS(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const um={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Cr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const bS=new tc(-1,1,1,-1,0,1);class vS extends Ze{constructor(){super(),this.setAttribute("position",new Ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ge([0,2,0,0,2,0],2))}}const xS=new vS;class su{constructor(e){this._mesh=new Ye(xS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,bS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class _S extends Cr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pa.clone(e.uniforms),this.material=new Zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new su(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Uf extends Cr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class yS extends Cr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class MS{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new Tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ei}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _S(um),this.copyPass.material.blending=Si,this.clock=new eM}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Uf!==void 0&&(a instanceof Uf?n=!0:a instanceof yS&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class wS extends Cr{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new xe}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const SS={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class xr extends Cr{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new xe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Tn(r,a,{type:ei}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Tn(r,a,{type:ei});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Tn(r,a,{type:ei});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=SS;this.highPassUniforms=pa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ie(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=um;this.copyUniforms=pa.clone(h.uniforms),this.blendMaterial=new Zt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ln,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new xe,this.oldClearAlpha=1,this.basic=new Sn,this.fsQuad=new su(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=xr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=xr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Zt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}xr.BlurDirectionX=new ie(1,0);xr.BlurDirectionY=new ie(0,1);const AS={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ES extends Cr{constructor(){super();const e=AS;this.uniforms=pa.clone(e.uniforms),this.material=new Ly({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new su(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Qf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ep?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Dh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ut=new X_({antialias:!0,logarithmicDepthBuffer:!0});Ut.setPixelRatio(Math.min(devicePixelRatio,2));Ut.outputColorSpace=St;Ut.toneMapping=Dh;Ut.toneMappingExposure=1.15;Ut.shadowMap.enabled=!0;Ut.shadowMap.type=Kf;document.body.prepend(Ut.domElement);const jt=new Xh,He=new sn(50,1,.5,9e4),Ff=document.getElementById("status");J1(Ut,jt,He);const TS=document.getElementById("loadStep"),RS=document.getElementById("loadBar"),Ta=(i,e)=>{TS.textContent=i,RS.style.width=`${Math.round(e*100)}%`},_r=GM(new URLSearchParams(location.search));document.getElementById("loadSpot").textContent=_r.name;Ta("Laying out the field",.05);const Lt=await(await fetch(_r.file)).json();xM(Lt);const ca=EM(Lt);jt.add(ca.group);const _h=Lt.deck?BM(Lt.deck):null;_h&&jt.add(_h.group);const ru=Lt.deck?.floorM??0,dm=Dw(Lt);jt.add(dm.group);const fm=Hw(Lt);jt.add(fm.group);Ta("Building the skyline",.2);const To=await qw(Lt);jt.add(To.group);let pm=null;Wo("road lights",async()=>{const i=await tS(Lt,_r.id==="deck"?1:0).catch(t=>(console.warn("road lights",t),null));if(!i)return;const e=new Rt;e.add(i.mesh),Wo("road lights: added",async()=>{oc(e),await ar(e),e.remove(i.mesh),pm=i,jt.add(i.mesh)})});const CS=await cS(jt,Lt.spot.lat,Lt.spot.lon),au=pS(Lt);jt.add(au.group);window.__veh=au.check;const _i=jM(jt,Ut,Lt.spot.lat,Lt.spot.lon),yh=new XM(jt),Pr=new MS(Ut,new Tn(1,1,{type:ei,samples:4}));Pr.addPass(new wS(jt,He));const Yi=new xr(new ie(1,1),.6,.5,.85);Pr.addPass(Yi);{const i=Yi.setSize.bind(Yi);Yi.setSize=(e,t)=>i(Math.max(1,e/2),Math.max(1,t/2))}Pr.addPass(new ES);const PS=ru+2,Mh=ru+15;let jo=ru+Number(new URLSearchParams(location.search).get("eye")??2);He.position.set(0,jo,0);const rn=new URLSearchParams(location.search);let Ht=Number(rn.get("yaw")??Lt.spot.faceDeg)*Math.PI/180,Vt=Number(rn.get("pitch")??1)*Math.PI/180;rn.get("fov")&&(He.fov=Number(rn.get("fov")));const ya=rn.get("top");ya&&(He.position.set(Number(rn.get("x")??0),Number(ya),-Number(rn.get("y")??0)),He.up.set(0,0,-1));const LS=()=>ya?He.lookAt(He.position.x,0,He.position.z):He.lookAt(He.position.clone().add(new I(Math.sin(Ht)*Math.cos(Vt),Math.sin(Vt),-Math.cos(Ht)*Math.cos(Vt))));let yn=null,En=null,mn=null,Wt=rn.get("follow"),or=Number(rn.get("span")??70);const wh=document.getElementById("follow"),Ms=i=>{Wt=i,or=70,yn=En=mn=null};wh.addEventListener("click",()=>Ms(null));const Xo=document.createElement("div");Xo.id="zoom";document.body.appendChild(Xo);let mm=0,qo=null;const _s=i=>{if(Wt){const e=or*i;or=pt.clamp(e,15,3e3),qo=e<15?"in":e>3e3?"out":null}else{const e=He.fov*i;He.fov=pt.clamp(e,1.2,75),He.updateProjectionMatrix(),qo=e<1.2?"in":e>75?"out":null}mm=performance.now()},IS=()=>{const i=performance.now()-mm;if(Xo.classList.toggle("show",i<1500),i>1600)return;const e=Math.tan(25*Math.PI/180)/Math.tan(He.fov*Math.PI/360);Xo.textContent=`${e<10?e.toFixed(1):Math.round(e)}×`+(qo==="in"?" · closest":qo==="out"?" · widest":"")},xi=new Map;let Ro=0;const Ji=Ut.domElement;let Wn=null;Ji.addEventListener("pointerdown",i=>{Wn={x:i.clientX,y:i.clientY,moved:!1},xi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ji.setPointerCapture(i.pointerId),yn=En=mn=null});const gm=i=>{xi.delete(i.pointerId),Ro=0};Ji.addEventListener("pointerup",i=>{if(Wn&&!Wn.moved&&xi.size===1){const e=et.pick(i.clientX,i.clientY,He,innerWidth,innerHeight);Ms(e&&e!==Wt?e:null)}Wn=null,gm(i)});Ji.addEventListener("pointercancel",gm);Ji.addEventListener("pointermove",i=>{const e=xi.get(i.pointerId);if(!e){i.pointerType==="mouse"&&(Ji.style.cursor=et.tagUnder(i.clientX,i.clientY)?"pointer":"");return}if(Wn&&Math.hypot(i.clientX-Wn.x,i.clientY-Wn.y)>6&&(Wn.moved=!0),xi.size>1&&Wn&&(Wn.moved=!0),xi.size===1&&Wn?.moved){Wt=null;const t=He.fov/innerHeight*Math.PI/180;Ht-=(i.clientX-e.x)*t,Vt=pt.clamp(Vt+(i.clientY-e.y)*t,-.3,1.4)}if(xi.set(i.pointerId,{x:i.clientX,y:i.clientY}),xi.size===2){const[t,n]=[...xi.values()],s=Math.hypot(t.x-n.x,t.y-n.y);Ro&&_s(Ro/s),Ro=s}});addEventListener("wheel",i=>{if(i.target.closest?.("#settings, .card, .pick"))return;i.preventDefault();const e=i.wheelDeltaY??0,t=i.deltaMode!==0||i.deltaX===0&&e!==0&&e%120===0;if(i.ctrlKey||t){_s(Math.exp(i.deltaY*(i.ctrlKey?.01:.001)));return}Wt=null,yn=En=mn=null;const n=He.fov/innerHeight*Math.PI/180;Ht+=i.deltaX*n,Vt=pt.clamp(Vt-i.deltaY*n,-.3,1.4)},{passive:!1});let Sh=1;addEventListener("gesturestart",i=>{i.preventDefault(),Sh=1});addEventListener("gesturechange",i=>{i.preventDefault();const e=i.scale;_s(Sh/e),Sh=e});const qn=new Map,DS=document.getElementById("controls");for(const i of DS.querySelectorAll("button[data-act]")){const e=i.dataset.act,t=s=>{s.preventDefault(),yn=En=mn=null,e!=="in"&&e!=="out"&&(Wt=null),qn.set(e,performance.now()),e==="in"&&_s(1/1.5),e==="out"&&_s(1.5),e==="home"&&(yn=Lt.spot.faceDeg,En=1,mn=50)},n=()=>qn.delete(e);i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointerleave",n)}const ou={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"},bm=i=>lc&&(i==="ArrowUp"||i==="ArrowDown")?i==="ArrowUp"?"down":"up":ou[i];addEventListener("keydown",i=>{i.target.closest?.("input, #settings")||(i.key in ou&&(i.preventDefault(),Wt=null,yn=En=mn=null,i.repeat||qn.set(bm(i.key),performance.now())),i.key==="Escape"&&(Wt=null),(i.key==="+"||i.key==="=")&&_s(1/1.25),i.key==="-"&&_s(1.25))});const vm=document.getElementById("invertBtn");let lc=localStorage.getItem("invert")==="1";const xm=i=>{lc=i,vm.setAttribute("aria-checked",String(i)),localStorage.setItem("invert",i?"1":"0"),qn.delete("up"),qn.delete("down")};vm.addEventListener("click",()=>xm(!lc));xm(lc);addEventListener("keyup",i=>{i.key in ou&&qn.delete(bm(i.key))});addEventListener("blur",()=>qn.clear());rn.has("dev")&&document.body.classList.add("dev");const cu=document.getElementById("gear"),Ma=document.getElementById("settings"),Ra=i=>{Ma.hidden=!i,cu.setAttribute("aria-expanded",String(i))};cu.addEventListener("click",()=>Ra(Ma.hidden));document.getElementById("timePill").addEventListener("click",()=>Ra(Ma.hidden));addEventListener("pointerdown",i=>{!Ma.hidden&&!Ma.contains(i.target)&&!cu.contains(i.target)&&!i.target.closest("#timePill")&&Ra(!1)},!0);addEventListener("keydown",i=>{i.key==="Escape"&&Ra(!1)});const Yo=document.getElementById("spotPill"),yr=document.getElementById("spots");document.getElementById("spotLabel").textContent=_r.name;for(const i of mh){const e=document.createElement("button");e.innerHTML=`<span></span><i>${i.id===_r.id?"✓":""}</i><small></small>`,e.querySelector("span").textContent=i.name,e.querySelector("small").textContent=i.note,e.addEventListener("click",()=>{i.id===_r.id?hc(!1):HM(i.id)}),yr.appendChild(e)}const hc=i=>{i&&(Ra(!1),yr.style.bottom=`${Math.round(innerHeight-Yo.getBoundingClientRect().top+8)}px`),yr.hidden=!i,Yo.setAttribute("aria-expanded",String(i))};Yo.addEventListener("click",()=>hc(yr.hidden));addEventListener("pointerdown",i=>{!yr.hidden&&!yr.contains(i.target)&&!Yo.contains(i.target)&&hc(!1)},!0);addEventListener("keydown",i=>{i.key==="Escape"&&hc(!1)});const _m=[...document.querySelectorAll("#view button")],ym=i=>{if(i!==jo>=Mh){jo=i?Mh:PS,En=i?-3:1;for(const e of _m)e.setAttribute("aria-pressed",String(e.dataset.eye==="up"===i));localStorage.setItem("view",i?"up":"ground")}};for(const i of _m)i.addEventListener("click",()=>ym(i.dataset.eye==="up"));localStorage.getItem("view")==="up"&&!rn.has("eye")&&(ym(!0),He.position.y=Mh,Vt=-3*Math.PI/180,En=null);let Co;const NS={clear:{cover:.05,visM:16e3},cloudy:{cover:.7,ceilingFt:5e3,visM:16e3},overcast:{cover:1,ceilingFt:1500,visM:12e3},fog:{cover:1,ceilingFt:200,visM:400,fog:!0},rain:{cover:1,ceilingFt:1800,visM:5e3,falling:"rain"},snow:{cover:1,ceilingFt:2e3,visM:2400,falling:"snow"},storm:{cover:1,ceilingFt:2500,visM:3e3,falling:"storm",heavy:!0}},Mm=rn.get("wx")?NS[rn.get("wx")]:void 0;let uc=localStorage.getItem("weather")!=="clear";const wm=()=>Mm??(uc?Co:{cover:.25,visM:16e3}),Sm=[...document.querySelectorAll("#weather button")],Am=i=>{uc=i,localStorage.setItem("weather",i?"live":"clear");for(const e of Sm)e.setAttribute("aria-pressed",String(e.dataset.wx==="live"===i));Im()};for(const i of Sm)i.addEventListener("click",()=>Am(i.dataset.wx==="live"));Am(uc);const US=(()=>{try{const i=localStorage.getItem("autoTier");return i==="medium"||i==="low"?i:"high"}catch{return"high"}})();let Ti=localStorage.getItem("quality")??"auto",Mn=Ti==="auto"?US:Ti,FS=0;const OS={high:"High",medium:"Medium",low:"Low"},Em=[...document.querySelectorAll("#quality button")],lu=()=>{const i=document.querySelector("#quality button[data-q=auto]");i&&(i.textContent=Ti==="auto"?`Auto · ${{high:"High",medium:"Med",low:"Low"}[Mn]}`:"Auto")},kS=i=>{Ti=i,localStorage.setItem("quality",i);for(const e of Em)e.setAttribute("aria-pressed",String(e.dataset.q===i));i!=="auto"?Jo(i):Mn!=="high"&&Jo("high"),lu()};lu();for(const i of Em)i.setAttribute("aria-pressed",String(i.dataset.q===Ti)),i.addEventListener("click",()=>kS(i.dataset.q));const Tm=document.getElementById("labelsBtn"),Rm=i=>{et.showLabels=i,Tm.setAttribute("aria-checked",String(i)),localStorage.setItem("labels",i?"1":"0")};Tm.addEventListener("click",()=>Rm(!et.showLabels));const BS=document.getElementById("home"),zS=document.getElementById("looking"),GS=document.getElementById("lookingAt");BS.addEventListener("click",()=>{Wt=null,yn=Lt.spot.faceDeg,En=1,mn=50});const Cm=document.getElementById("hint"),Ah=()=>{Cm.classList.add("gone"),localStorage.setItem("hinted","1")};localStorage.getItem("hinted")?Cm.remove():(Ji.addEventListener("pointerdown",Ah,{once:!0}),addEventListener("wheel",Ah,{once:!0,passive:!0}));const HS=()=>{localStorage.getItem("hinted")||setTimeout(Ah,15e3)},Of=new Rw(document.getElementById("top"),i=>{yn=null,Wt=null,Ht+=i*Math.PI/180},i=>Ms(i.id===Wt?null:i.id)),Mr=i=>{const[e,t]=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"numeric",hourCycle:"h23"}).format(i).split(":").map(Number);return e*60+t},Eh=document.getElementById("clock"),VS=document.getElementById("clockLabel"),Pm=document.getElementById("live"),WS=i=>{if(!i)return null;const e=/^(\d{1,2}):(\d{2})$/.exec(i);if(e)return(Number(e[1])*60+Number(e[2]))%1440;const t=Number(i);return Number.isFinite(t)?((Mr(new Date)+t*60)%1440+1440)%1440:null};let Un=WS(rn.get("t"));const jS=()=>Un==null?new Date:new Date(Date.now()+(Un-Mr(new Date))*6e4);Eh.addEventListener("input",()=>{Un=Number(Eh.value)});Pm.addEventListener("click",()=>{Un=null});const XS=document.getElementById("pillLabel"),qS=document.getElementById("timePill"),fl=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"2-digit"}),et=new Mw(jt,Lt,document.getElementById("labels"));et.renderer=Ut;Rm(localStorage.getItem("labels")!=="0");const Lm=document.getElementById("ghostsBtn"),Th=(i,e=!0)=>{et.setGhosts(i),Lm.setAttribute("aria-checked",String(i)),e&&localStorage.setItem("ghosts",i?"1":"0")};Lm.addEventListener("click",()=>{Th(!et.showGhosts),Lr.refresh();try{dc()}catch{}});{const i=rn.get("ghosttime"),e=i&&/^(\d{1,2}):(\d{2})$/.exec(i);let t=0;if(e){const s=new Date;t=(((Number(e[1])*60+Number(e[2])-Mr(s))%1440+2160)%1440-720)*6e4-s.getSeconds()*1e3,Un==null&&(Un=(Number(e[1])*60+Number(e[2]))%1440)}else i&&Number.isFinite(Date.parse(i))&&(t=Date.parse(i)-Date.now(),Un==null&&(Un=Mr(new Date(Date.parse(i)))));et.ghostOffset=t;const n=rn.get("ghosts");Th(n==="1"||n==="0"||i?n!=="0":localStorage.getItem("ghosts")==="1",!1)}const hu=document.getElementById("left"),YS=document.getElementById("top"),pl=new i1(hu,()=>Ms(null),Lt),Lr=new QM(hu,i=>Ms(i),i=>et.live.has(i),()=>et.showGhosts);window.field=Lr;et.onFeed=i=>{const e=i;Lr.set(e.log,e.specials,e.ahead,e.ghostBoard,e.summonBoard),Co=e.wx??Co;const t=vM??Co?.snowM??0;qi.snow.value=t<=.002?0:Math.min(.25+t/.08*.75,1),Im()};function Im(){const i=wm();if(!i)return;const e=i.cover??.3,t=i.ceilingFt??99999,n=t<=3e3?1:t<=8e3?.8:.6;_i.weather.cover=Math.min(Math.max(e,.02),1),_i.weather.gloom=Math.max(pt.smoothstep(e,.7,1)*n,i.falling?.85:0,i.fog?.9:0),_i.weather.visM=i.visM??16e3,yh.set(i.falling,i.light,i.heavy),qi.wet.value=i.falling==="rain"||i.falling==="storm"?1:0}function KS(i){if(!i)return"";const e=i.tempC!=null?`${Math.round(i.tempC*9/5+32)}°F`:"",t=i.falling==="storm"?"thunderstorms":i.falling?`${i.light?"light ":i.heavy?"heavy ":""}${i.falling}`:i.fog&&(i.visM??9999)<1e3?"fog":i.fog?"mist":(i.cover??0)<.1?"clear":(i.cover??0)<.3?"mostly clear":(i.cover??0)<.6?"partly cloudy":(i.cover??0)<.9?"mostly cloudy":"overcast";return[e,t].filter(Boolean).join(", ")}const ys=new a1,Po=document.getElementById("soundBtn");let la=!1;Po.addEventListener("click",async()=>{if(la){la=!1,Po.setAttribute("aria-checked","false"),localStorage.setItem("sound","0");return}const i=await ys.toggle();Po.setAttribute("aria-checked",String(i)),localStorage.setItem("sound",i?"1":"0")});if(localStorage.getItem("sound")==="1"){Po.setAttribute("aria-checked","true"),la=!0;const i=async e=>{e.target.closest?.("#soundBtn")||(removeEventListener("pointerdown",i,!0),removeEventListener("keydown",i,!0),la&&!ys.on&&(la=!1,await ys.toggle()))};addEventListener("pointerdown",i,!0),addEventListener("keydown",i,!0)}const wa=new Vo,uu=document.getElementById("gyroBtn"),kf=document.getElementById("gyroNote"),Dm=async i=>{if(i&&!Vo.secure()){kf.textContent="Needs the https address";return}const e=i?await wa.start():(wa.stop(),!1);i&&!e&&(kf.textContent="Motion wasn’t allowed. Reload to be asked again."),uu.setAttribute("aria-checked",String(e)),localStorage.setItem("gyro",e?"1":"0")};uu.addEventListener("click",()=>Dm(!wa.on));if(Vo.possible()&&Vo.secure()&&localStorage.getItem("gyro")==="1"){uu.setAttribute("aria-checked","true");const i=e=>{e.target.closest?.("#gyroBtn")||(removeEventListener("touchend",i,!0),wa.on||Dm(!0))};addEventListener("touchend",i,!0)}Ji.addEventListener("touchstart",i=>{const e=i.touches[0]?.clientX??50;(e<24||e>innerWidth-24)&&i.preventDefault()},{passive:!1});const bo=new Map,Hi=new Set;function $S(i,e){const t=i.ac;if(t?.cr?.quiet)return 0;const n=et.at(i,e),s=et.at(i,e+5e3),r=i.shown.y/.3048,a=s.v<n.v-2;if(!n.ground){if(Hi.has(i.hex)){if(r<4e3)return r<1500?1:.92;Hi.delete(i.hex)}return r<2e3&&n.climb<1.5?r<40?.12:.32:n.climb>1.5?r<1e4?.92:.8:n.climb<-1.5?.32:.55}if(Hi.has(i.hex)){if(a&&n.v>15)return Hi.delete(i.hex),.15;if(n.v<10&&s.v<10)Hi.delete(i.hex);else return 1}if(!s.ground&&n.v>10)return Hi.add(i.hex),1;const o=!et.at(i,e-6e4).ground;return!o&&(s.v>18&&s.v>n.v+3||n.v>25&&!a)?(Hi.add(i.hex),1):n.v>38&&(a||o)?.68:n.v>15?.15:n.v>1.5||s.v>1.5?.2:t?.cr?.gate?0:.12}let Bf=0,zf=performance.now();const JS=()=>{const i=Date.now()-2e4,e=[];let t=null;const n=performance.now(),s=Math.min((n-zf)/1e3,1);zf=n;const r=He.getWorldDirection(new I),a={dir:{x:r.x,y:-r.z,z:r.y},zoom:Math.max(50/He.fov,1),half:He.fov*Math.PI/360};for(const o of et.live.values()){if(!o.fixes.length)continue;const c=$S(o,i),l=bo.get(o.hex)??c,h=l+(c-l)*(1-Math.exp(-s/(c>l?1.6:2.8)));bo.set(o.hex,h);const d=et.at(o,i).pos,u=et.at(o,i-500).pos,f={x:o.shown.x-He.position.x,y:-(o.shown.z-He.position.z),z:o.shown.y-He.position.y},g=et.at(o,i),x=g.ground?Math.min(Math.max((g.v-8)/70,0),1):0,p=r1(f,{x:(d.x-u.x)*2,y:-(d.z-u.z)*2,z:(d.y-u.y)*2},Ht*180/Math.PI,h,o.heading,a,x);p&&(o.hex===Wt?t=p:e.push({hex:o.hex,v:p}))}for(const o of bo.keys())et.live.has(o)||(bo.delete(o),Hi.delete(o));ys.update(t,e)},wi=document.createElement("button");wi.id="alert";wi.hidden=!0;document.getElementById("top").appendChild(wi);let pn=null,Gf=0;const Rh=new Map;wi.addEventListener("click",()=>{pn&&Ms(pn.hex),wi.hidden=!0,pn=null});const Hf=i=>{const e=Date.now()-2e4,t=et.at(i,e).pos,n=et.at(i,e-1e3).pos,s=i.shown.x-He.position.x,r=-(i.shown.z-He.position.z),a=i.shown.y-He.position.y,o=t.x-n.x,c=-(t.z-n.z),l=t.y-n.y,h=o*o+c*c;if(h<25)return null;const d=-(s*o+r*c)/h,u=s+o*d,f=r+c*d,g=a+l*Math.max(d,0);return{secs:d,groundM:Math.hypot(u,f),elevDeg:Math.atan2(g,Math.hypot(u,f))*180/Math.PI,x:s,y:r,z:a}},ZS=(i,e,t)=>{const n=((Math.atan2(i,e)-Ht)*180/Math.PI+540)%360-180,s=Math.atan2(t,Math.hypot(i,e))*180/Math.PI-Vt*180/Math.PI,r=Math.abs(n)<=15?"ahead":Math.abs(n)>=150?"behind you":`${Math.round(Math.abs(n))}° ${n>0?"right":"left"}`;return Math.abs(s)>=10?`${r}, ${Math.round(Math.abs(s))}° ${s>0?"up":"down"}`:r},QS=()=>{const i=Date.now();if(!pn&&i-Gf>=2e4){let r=null;for(const a of et.live.values()){if(a.ghost||a.summon||a.ground||!a.fixes.length||(a.shown.y+Lt.groundM)/.3048>12e3||i-(Rh.get(a.hex)??-1/0)<20*6e4)continue;const o=Hf(a);!o||o.secs<15||o.secs>40||!(o.elevDeg>=40||o.groundM<=2500)||(!r||o.secs<r.secs)&&(r={p:a,secs:o.secs,overhead:o.elevDeg>=60})}r&&(Rh.set(r.p.hex,i),Gf=i,pn={hex:r.p.hex,name:r.p.name,overhead:r.overhead,until:i+r.secs*1e3+8e3},ys.chime(),Lr.note({t:Date.now()-2e4,hex:r.p.hex,flight:r.p.name,text:r.overhead?"Coming overhead":"Passing close"}))}const e=pn&&et.live.get(pn.hex);if(!pn||!e||i>pn.until||Wt===pn.hex){wi.hidden=!0,pn=null;return}const t=Hf(e);if(!t||t.secs>0&&(t.secs>45||!(t.elevDeg>=35||t.groundM<=3e3))){wi.hidden=!0,pn=null;return}const n=Math.max(Math.round(t.secs),0),s=n>0?`in ${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`:"now";wi.textContent=`${pn.name} · ${pn.overhead?"overhead":"passes close"} ${s} · ${ZS(t.x,t.y,t.z)}`,wi.hidden=!1};setInterval(QS,250);window.alerts=Rh;window.follow=Ms;Ta("Mixing the paint",.3);await Promise.all([et.load("/models/delta.glb"),null]);window.planes=et;window.scene=jt;window.renderer=Ut;window.camera=He;const dc=async()=>{try{const i=await et.poll();Ff.textContent=` ${i} airliners within 15 nm · ${OS[Mn]} quality${Ut.getPixelRatio()<1?` at ${Math.round(Ut.getPixelRatio()*100)}%`:""}`}catch(i){Ff.textContent=` feed: ${i.message}`}},ml=document.getElementById("summonBtn"),gl=document.getElementById("toast"),Ch="summonId",eA=()=>{let i=null;try{i=localStorage.getItem(Ch)}catch{}if(!i||!/^[A-Za-z0-9-]{8,64}$/.test(i)){i=Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,"0")).join("");try{localStorage.setItem(Ch,i)}catch{}}return i};try{const i=localStorage.getItem(Ch);i&&(et.summonId=i)}catch{}let Vf=0;const Wf=i=>{gl.textContent=i,gl.classList.add("show"),clearTimeout(Vf),Vf=window.setTimeout(()=>gl.classList.remove("show"),3500)};ml.addEventListener("click",async()=>{et.summonId??=eA(),ml.disabled=!0;try{const i=await gh(`/summon?client=${encodeURIComponent(et.summonId)}`,{method:"POST"}),e=i.ok?(await i.json()).planes?.length??0:0;e&&(et.summonUntil=Date.now()+20*6e4,localStorage.setItem("summonUntil",String(et.summonUntil))),Wf(e?`${e} summoned planes on the way`:i.status===429?"Summon needs a short rest. Try again in a few minutes.":"Summon isn’t working right now"),e&&await dc()}catch{Wf("Summon isn’t working right now")}finally{ml.disabled=!1}});Ta("Finding the planes",.4);await dc();setInterval(dc,5e3);const tA=performance.now(),nA=setInterval(async()=>{const{wanted:i,done:e}=et.buildStats(),t=i?e/i:1;if(Ta(i?`Painting the planes · ${e} of ${i}`:"Ready",.45+.55*t),t>=1||performance.now()-tA>12e3){clearInterval(nA);const n=performance.now();await Promise.all([ar(jt),et.warmUp()]),nm(jt),oc(jt),iu.push({at:Math.round(n),name:"warm-up behind the cover",ms:Math.round(performance.now()-n)}),et.loading=!1,Lo=0,Ph=0,Qs.length=0,$o=performance.now(),Zo=$o,setTimeout(()=>{document.getElementById("loading").classList.add("done"),HS()},300)}},250);let jf=!1;sw(()=>{if(jf||!Number.isFinite(Zo))return null;const{wanted:i,done:e}=et.buildStats();return e>=i||performance.now()-Zo>3e4?(jf=!0,null):"planes"});Object.assign(window,{__settleLog:iu,__settleNote:aw});function du(){Ut.setSize(innerWidth,innerHeight),Pr.setSize(innerWidth,innerHeight),He.aspect=innerWidth/innerHeight,He.updateProjectionMatrix()}const Ko=Math.min(devicePixelRatio,2);let Vn=Ko,Lo=0,Ph=0,$o=performance.now(),bl=0,iA=null;const Nm=()=>iA??=Ut.shadowMap.enabled?Q1():Promise.resolve();let Xf=0;const Jo=async i=>{const e=++Xf;i==="low"&&Ut.shadowMap.enabled&&Lh&&(mf("tier","device"),await Promise.race([Nm(),new Promise(t=>setTimeout(t,4e3))]),e!==Xf)||(Um(i),Lh?(mf("tier","device"),Qr=performance.now(),Io=0):rm("tier"))};let Qr=0,Io=0;const sA=i=>{Qr&&(Io=i<50?Io+1:0,(Io>=10&&performance.now()-Qr>300||performance.now()-Qr>8e3)&&(Qr=0,rm("tier")))};let Lh=!1;const Um=i=>{if(Mn=i,lu(),Ti==="auto")try{localStorage.setItem("autoTier",i)}catch{}const e=_i.sunLight,t=i==="high"?4096:2048;e.shadow.mapSize.x!==t&&(e.shadow.mapSize.set(t,t),e.shadow.map?.dispose(),e.shadow.map=null);const n=i!=="low";Ut.shadowMap.enabled!==n&&(Ut.shadowMap.enabled=n,jt.traverse(s=>{const r=s.material;if(r)for(const a of Array.isArray(r)?r:[r])a.needsUpdate=!0})),jt.traverse(s=>{const r=s;!r.isMesh||r.userData.minorCaster===void 0||(r.castShadow=i==="high"&&r.userData.minorCaster)}),et.shadowRange=i==="high"?{m:1500,agl:300}:{m:800,agl:5},Do=i==="low"?Math.min(.75,Ko):1};let Do=1;Mn!=="high"&&Um(Mn);const Qs=[];let vo=0,$s=0,qf=!1,Zo=1/0,vl=3e4;const rA=i=>{Lo++,Ph+=i,Qs.push(i);const e=performance.now();if(e-$o<4e3||Lo<60)return;Qs.sort((a,o)=>a-o);const t=Qs[Qs.length>>1];Lo=0,Ph=0,Qs.length=0,$o=e;let n=Vn;const s=e-Zo>45e3,r=t<17.5;vo=t>22?vo+1:0,$s=r?$s+1:0,t>22?(Ti==="auto"&&Mn!=="low"&&Vn<=Do&&Nm(),e-bl<1e4&&(vl=Math.min(vl*2,6e5)),n=Math.max(Do,Vn-.25),n===Vn&&Ti==="auto"&&Mn!=="low"&&s&&vo>=2&&(Jo(Mn==="high"?"medium":"low"),vo=0,n=Math.max(Do,Vn-.25))):$s>=2&&Vn<Ko&&e-bl>vl?(n=Math.min(Ko,Vn+.25),bl=e,$s=0):$s>=2&&Ti==="auto"&&Mn!=="high"&&!qf&&(qf=!0,$s=0,Jo(Mn==="low"?"medium":"high")),n!==Vn&&(Vn=n,Ut.setPixelRatio(Vn),Pr.setPixelRatio(Vn),du())};addEventListener("resize",du);du();const Fm=[];ca.group.traverse(i=>{i.name==="fence"&&Fm.push(i.material)});let xl=performance.now();const Js={hd:-1,fov:-1,t:0},aA=new u1(()=>Lr.rows(),i=>ys.hush(i));Ut.setAnimationLoop(()=>{if(aA.shown){xl=performance.now();return}const i=performance.now(),e=Math.min((i-xl)/1e3,.25);xl=i,rA(e*1e3),Lh=!0,sA(e*1e3),tw(),rw(i);const t=d=>1-Math.exp(-d*e),n=jS(),s=_i.update(n,He.position);Un==null&&(Eh.value=String(Mr(n))),VS.textContent=fl.format(n),Pm.classList.toggle("on",Un==null);{const d=uc||Mm?KS(wm()):"";XS.textContent=(Un==null?`Live · ${fl.format(n)}`:fl.format(n))+(d?` · ${d}`:"")}qS.classList.toggle("scrubbed",Un!=null);const r=1-pt.smoothstep(s,.15,.6);Ut.shadowMap.autoUpdate=_i.sunLight.intensity>.08&&(Mn==="high"||(FS++&1)===0),yh.update(e,He.position,void 0,void 0,r),_i.weather.flash=yh.flash;for(const d of ca.nightOnly)d.visible=r>.02;_h?.update(r),fm.set(r,performance.now()/1e3);for(const d of To.glowing)d.emissiveIntensity=d.userData.nightGlow*r;for(const d of To.group.children)d.userData.nightOnly&&(d.visible=r>.02);To.update(r,performance.now()/1e3,He.position),pm?.update(r,Mr(n)/60,Ut,jt.fog),CS.update(n,He.position,Jp(Lt.spot.lat,Lt.spot.lon,n).el,He,innerHeight,1-Math.max(_i.weather.gloom,pt.smoothstep(_i.weather.cover,.5,.95)*.9)),au.update(Date.now(),r),qi.night.value=r,et.night=r;for(const d of dm.glowing)d.emissiveIntensity=d.userData.nightGlow*r;for(const d of ca.nightGlass)d.emissiveIntensity=d.userData.nightGlow*r;Yi.enabled=r>.05&&Mn!=="low",Yi.strength=.35*r,Yi.threshold=.85,Yi.radius=.3;const a=e,o=He.fov/50*.9;qn.has("left")&&(Ht-=o*a),qn.has("right")&&(Ht+=o*a),qn.has("up")&&(Vt=Math.min(1.4,Vt+o*a)),qn.has("down")&&(Vt=Math.max(-.3,Vt-o*a));const c=wa.step();c&&!Wt&&yn==null&&!ya&&(Ht+=c.dYaw,Vt=pt.clamp(Vt+c.dPitch,-.3,1.4));const l=Wt?et.live.get(Wt):void 0;if(Wt&&!l&&(Wt=null),l){const d=l.shown.x-He.position.x,u=l.shown.z-He.position.z,f=Math.max(Math.hypot(d,u),1),g=pl.coverPx(),x=g?Math.atan(g/2/(innerHeight/2)*Math.tan(He.fov*Math.PI/360)):0,p=Math.atan2(d,-u),m=Math.atan2(l.shown.y+3-He.position.y,f)-x,_=A=>2*f*Math.tan(A*Math.PI/360);or=pt.clamp(or,Math.max(15,_(1.2)),Math.min(3e3,_(75)));const v=pt.clamp(2*Math.atan(or/2/f)*180/Math.PI,1.2,75),b=t(5);Ht+=Math.atan2(Math.sin(p-Ht),Math.cos(p-Ht))*b,Vt+=(m-Vt)*b,He.fov+=(v-He.fov)*b,He.updateProjectionMatrix()}if(wh.style.display="none",et.selected=l?Wt:null,pl.show(l?.ac??null),Lr.setCompact(!!l),hu.style.top=innerWidth<=600?`${Math.round(YS.getBoundingClientRect().bottom+8)}px`:"",ys.on&&performance.now()-Bf>100&&(Bf=performance.now(),JS()),l&&pl.update(l,et.at(l,Date.now()-2e4).v,Lt.groundM,He.position,Date.now()-2e4),l&&(wh.textContent=`Following ${l.name}  ✕`),yn!=null){const d=yn*Math.PI/180,u=Math.atan2(Math.sin(d-Ht),Math.cos(d-Ht));Ht+=u*t(7),Math.abs(u)<5e-4&&mn==null&&(yn=null)}if(En!=null){const d=En*Math.PI/180-Vt;Vt+=d*t(7),Math.abs(d)<5e-4&&mn==null&&(En=null)}mn!=null&&(He.fov+=(mn-He.fov)*t(6),He.updateProjectionMatrix(),Math.abs(mn-He.fov)<.05&&(mn=null,En=null,yn=null));{const u=(Math.abs(Math.atan2(Math.sin(Ht-Lt.spot.faceDeg*Math.PI/180),Math.cos(Ht-Lt.spot.faceDeg*Math.PI/180)))>.6||He.fov<30||Math.abs(Vt-Math.PI/180)>.35)&&!Wt&&mn==null;if(zS.classList.toggle("show",u),u){const f=(Ht*180/Math.PI%360+360)%360;GS.textContent=`Looking ${["N","NE","E","SE","S","SW","W","NW"][Math.floor((f+22.5)/45)%8]} · ${Math.round(f)%360}°`}}IS(),ya||(He.position.y+=(jo-He.position.y)*t(3)),ca.nearTrees.visible=He.position.y<5,LS();const h=2*Math.atan(Math.tan(He.fov*Math.PI/360)*He.aspect)*180/Math.PI;{const d=(Ht*180/Math.PI%360+360)%360;(Math.abs(d-Js.hd)>.01||Math.abs(h-Js.fov)>.01||i-Js.t>100)&&(Js.hd=d,Js.fov=h,Js.t=i,Of.set(et.blips(He.position.y)),Of.draw(d,h))}{const d=pt.smoothstep(He.fov,15,45);for(const u of Fm)u.opacity=d}et.frame(He,innerWidth,innerHeight),Pr.render()});
