(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fh="170",Wm=0,bu=1,jm=2,ep=1,tp=2,fi=3,Ei=0,nn=1,Zt=2,Mi=0,er=1,sn=2,vu=3,xu=4,Xm=5,hs=100,qm=101,Ym=102,Km=103,$m=104,Jm=200,Zm=201,Qm=202,eg=203,Sl=204,Al=205,tg=206,ng=207,ig=208,sg=209,rg=210,ag=211,og=212,cg=213,lg=214,El=0,Tl=1,Rl=2,or=3,Cl=4,Pl=5,Ll=6,Il=7,np=0,hg=1,ug=2,qi=0,ip=1,sp=2,rp=3,ap=4,fg=5,op=6,Oh=7,_u="attached",dg="detached",cp=300,cr=301,lr=302,Dl=303,Nl=304,nc=306,gs=1e3,Vi=1001,Bo=1002,rn=1003,lp=1004,$r=1005,xn=1006,Eo=1007,xi=1008,Ti=1009,hp=1010,up=1011,ua=1012,kh=1013,bs=1014,zn=1015,Kn=1016,Bh=1017,zh=1018,hr=1020,fp=35902,dp=1021,pp=1022,Cn=1023,mp=1024,gp=1025,tr=1026,ur=1027,Gh=1028,Hh=1029,bp=1030,Vh=1031,Wh=1033,To=33776,Ro=33777,Co=33778,Po=33779,Ul=35840,Fl=35841,Ol=35842,kl=35843,Bl=36196,zl=37492,Gl=37496,Hl=37808,Vl=37809,Wl=37810,jl=37811,Xl=37812,ql=37813,Yl=37814,Kl=37815,$l=37816,Jl=37817,Zl=37818,Ql=37819,eh=37820,th=37821,Lo=36492,nh=36494,ih=36495,vp=36283,sh=36284,rh=36285,ah=36286,fa=2300,da=2301,gc=2302,yu=2400,Mu=2401,wu=2402,pg=2500,mg=0,xp=1,oh=2,gg=3200,bg=3201,_p=0,vg=1,Hi="",gt="srgb",an="srgb-linear",ic="linear",_t="srgb",ws=7680,Su=519,xg=512,_g=513,yg=514,yp=515,Mg=516,wg=517,Sg=518,Ag=519,ch=35044,Au="300 es",_i=2e3,zo=2001;class yr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Eu=1234567;const ea=Math.PI/180,fr=180/Math.PI;function Ln(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function jh(i,e){return(i%e+e)%e}function Eg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Tg(i,e,t){return i!==e?(t-i)/(e-i):0}function ta(i,e,t){return(1-t)*i+t*e}function Rg(i,e,t,n){return ta(i,e,1-Math.exp(-t*n))}function Cg(i,e=1){return e-Math.abs(jh(i,e*2)-e)}function Pg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ig(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dg(i,e){return i+Math.random()*(e-i)}function Ng(i){return i*(.5-Math.random())}function Ug(i){i!==void 0&&(Eu=i);let e=Eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fg(i){return i*ea}function Og(i){return i*fr}function kg(i){return(i&i-1)===0&&i!==0}function Bg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gg(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const bt={DEG2RAD:ea,RAD2DEG:fr,generateUUID:Ln,clamp:Bt,euclideanModulo:jh,mapLinear:Eg,inverseLerp:Tg,lerp:ta,damp:Rg,pingpong:Cg,smoothstep:Pg,smootherstep:Lg,randInt:Ig,randFloat:Dg,randFloatSpread:Ng,seededRandom:Ug,degToRad:Fg,radToDeg:Og,isPowerOfTwo:kg,ceilPowerOfTwo:Bg,floorPowerOfTwo:zg,setQuaternionFromProperEuler:Gg,normalize:yt,denormalize:Bn};class ie{constructor(e=0,t=0){ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class st{constructor(e,t,n,s,r,a,o,c,l){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],b=s[0],m=s[3],p=s[6],x=s[1],v=s[4],_=s[7],A=s[2],M=s[5],S=s[8];return r[0]=a*b+o*x+c*A,r[3]=a*m+o*v+c*M,r[6]=a*p+o*_+c*S,r[1]=l*b+h*x+u*A,r[4]=l*m+h*v+u*M,r[7]=l*p+h*_+u*S,r[2]=f*b+d*x+g*A,r[5]=f*m+d*v+g*M,r[8]=f*p+d*_+g*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(bc.makeScale(e,t)),this}rotate(e){return this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bc=new st;function Mp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hg(){const i=pa("canvas");return i.style.display="block",i}const Tu={};function Jr(i){i in Tu||(Tu[i]=!0,console.warn(i))}function Vg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Wg(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jg(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ut={enabled:!0,workingColorSpace:an,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(i.r=nr(i.r),i.g=nr(i.g),i.b=nr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?ic:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ru=[.64,.33,.3,.6,.15,.06],Cu=[.2126,.7152,.0722],Pu=[.3127,.329],Lu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut.define({[an]:{primaries:Ru,whitePoint:Pu,transfer:ic,toXYZ:Lu,fromXYZ:Iu,luminanceCoefficients:Cu,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:Ru,whitePoint:Pu,transfer:_t,toXYZ:Lu,fromXYZ:Iu,luminanceCoefficients:Cu,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}});let Ss;class Xg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ss===void 0&&(Ss=pa("canvas")),Ss.width=e.width,Ss.height=e.height;const n=Ss.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ss}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qg=0;class wp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vc(s[a].image)):r.push(vc(s[a]))}else r=vc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yg=0;class zt extends yr{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=Vi,s=Vi,r=xn,a=xi,o=Cn,c=Ti,l=zt.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=Ln(),this.name="",this.source=new wp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gs:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gs:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=cp;zt.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,n=0,s=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],b=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,_=(d+1)/2,A=(p+1)/2,M=(h+f)/4,S=(u+b)/4,T=(g+m)/4;return v>_&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=S/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=S/r,s=T/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-b)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kg extends yr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new zt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new wp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends Kg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Sp extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $g extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==f||l!==d||h!==g){let m=1-o;const p=c*f+l*d+h*g+u*b,x=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const A=Math.sqrt(v),M=Math.atan2(A,p*x);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A}const _=o*x;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+b*_,m===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-o*d,e[t+2]=l*g+h*d+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xc.copy(this).projectOnVector(e),this.sub(xc)}reflect(e){return this.sub(xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xc=new D,Du=new pn;class In{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ua.copy(n.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dr),Fa.subVectors(this.max,Dr),As.subVectors(e.a,Dr),Es.subVectors(e.b,Dr),Ts.subVectors(e.c,Dr),Ii.subVectors(Es,As),Di.subVectors(Ts,Es),Ji.subVectors(As,Ts);let t=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-Ji.z,Ji.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,Ji.z,0,-Ji.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-Ji.y,Ji.x,0];return!_c(t,As,Es,Ts,Fa)||(t=[1,0,0,0,1,0,0,0,1],!_c(t,As,Es,Ts,Fa))?!1:(Oa.crossVectors(Ii,Di),t=[Oa.x,Oa.y,Oa.z],_c(t,As,Es,Ts,Fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const si=[new D,new D,new D,new D,new D,new D,new D,new D],Nn=new D,Ua=new In,As=new D,Es=new D,Ts=new D,Ii=new D,Di=new D,Ji=new D,Dr=new D,Fa=new D,Oa=new D,Zi=new D;function _c(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);const o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Jg=new In,Nr=new D,yc=new D;class Qn{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Jg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);const t=Nr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(yc)),this.expandByPoint(Nr.copy(e.center).sub(yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ri=new D,Mc=new D,ka=new D,Ni=new D,wc=new D,Ba=new D,Sc=new D;class Ra{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Mc.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Mc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ka),o=Ni.dot(this.direction),c=-Ni.dot(ka),l=Ni.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mc).addScaledVector(ka,f),d}intersectSphere(e,t){ri.subVectors(e.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){wc.subVectors(t,e),Ba.subVectors(n,e),Sc.crossVectors(wc,Ba);let a=this.direction.dot(Sc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,e);const c=o*this.direction.dot(Ba.crossVectors(Ni,Ba));if(c<0)return null;const l=o*this.direction.dot(wc.cross(Ni));if(l<0||c+l>a)return null;const h=-o*Ni.dot(Sc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,g,b,m){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,g,b,m)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),a=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-b*l,t[9]=-o*c,t[2]=b-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f-b*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+b,t[1]=c*u,t[5]=b*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-b*u}else if(e.order==="XZY"){const f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zg,e,Qg)}lookAt(e,t,n){const s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ui.crossVectors(n,mn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ui.crossVectors(n,mn)),Ui.normalize(),za.crossVectors(mn,Ui),s[0]=Ui.x,s[4]=za.x,s[8]=mn.x,s[1]=Ui.y,s[5]=za.y,s[9]=mn.y,s[2]=Ui.z,s[6]=za.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],x=n[3],v=n[7],_=n[11],A=n[15],M=s[0],S=s[4],T=s[8],w=s[12],y=s[1],L=s[5],U=s[9],O=s[13],V=s[2],G=s[6],z=s[10],P=s[14],C=s[3],q=s[7],Q=s[11],J=s[15];return r[0]=a*M+o*y+c*V+l*C,r[4]=a*S+o*L+c*G+l*q,r[8]=a*T+o*U+c*z+l*Q,r[12]=a*w+o*O+c*P+l*J,r[1]=h*M+u*y+f*V+d*C,r[5]=h*S+u*L+f*G+d*q,r[9]=h*T+u*U+f*z+d*Q,r[13]=h*w+u*O+f*P+d*J,r[2]=g*M+b*y+m*V+p*C,r[6]=g*S+b*L+m*G+p*q,r[10]=g*T+b*U+m*z+p*Q,r[14]=g*w+b*O+m*P+p*J,r[3]=x*M+v*y+_*V+A*C,r[7]=x*S+v*L+_*G+A*q,r[11]=x*T+v*U+_*z+A*Q,r[15]=x*w+v*O+_*P+A*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+b*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+m*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],x=u*m*l-b*f*l+b*c*d-o*m*d-u*c*p+o*f*p,v=g*f*l-h*m*l-g*c*d+a*m*d+h*c*p-a*f*p,_=h*b*l-g*u*l+g*o*d-a*b*d-h*o*p+a*u*p,A=g*u*c-h*b*c-g*o*f+a*b*f+h*o*m-a*u*m,M=t*x+n*v+s*_+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return e[0]=x*S,e[1]=(b*f*r-u*m*r-b*s*d+n*m*d+u*s*p-n*f*p)*S,e[2]=(o*m*r-b*c*r+b*s*l-n*m*l-o*s*p+n*c*p)*S,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*S,e[4]=v*S,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*S,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*S,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*d+t*c*d)*S,e[8]=_*S,e[9]=(g*u*r-h*b*r-g*n*d+t*b*d+h*n*p-t*u*p)*S,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*p+t*o*p)*S,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*S,e[12]=A*S,e[13]=(h*b*s-g*u*s+g*n*f-t*b*f-h*n*m+t*u*m)*S,e[14]=(g*o*s-a*b*s-g*n*c+t*b*c+a*n*m-t*o*m)*S,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*S,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,b=a*h,m=a*u,p=o*u,x=c*l,v=c*h,_=c*u,A=n.x,M=n.y,S=n.z;return s[0]=(1-(b+p))*A,s[1]=(d+_)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+p))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(g+v)*S,s[9]=(m-x)*S,s[10]=(1-(f+b))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Rs.set(s[0],s[1],s[2]).length();const a=Rs.set(s[4],s[5],s[6]).length(),o=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Un.copy(this);const l=1/r,h=1/a,u=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=_i){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,g;if(o===_i)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===zo)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=_i){const c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*l,d=(n+s)*h;let g,b;if(o===_i)g=(a+r)*u,b=-2*u;else if(o===zo)g=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Rs=new D,Un=new Je,Zg=new D(0,0,0),Qg=new D(1,1,1),Ui=new D,za=new D,mn=new D,Nu=new Je,Uu=new pn;class Vn{constructor(e=0,t=0,n=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class Xh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let e0=0;const Fu=new D,Cs=new pn,ai=new Je,Ga=new D,Ur=new D,t0=new D,n0=new pn,Ou=new D(1,0,0),ku=new D(0,1,0),Bu=new D(0,0,1),zu={type:"added"},i0={type:"removed"},Ps={type:"childadded",child:null},Ac={type:"childremoved",child:null};class Rt extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new D,t=new Vn,n=new pn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new st}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(ku,e)}rotateZ(e){return this.rotateOnAxis(Bu,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(ku,e)}translateZ(e){return this.translateOnAxis(Bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ga.copy(e):Ga.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Ur,Ga,this.up):ai.lookAt(Ga,Ur,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(ai),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i0),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,t0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,n0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Rt.DEFAULT_UP=new D(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new D,oi=new D,Ec=new D,ci=new D,Ls=new D,Is=new D,Gu=new D,Tc=new D,Rc=new D,Cc=new D,Pc=new xt,Lc=new xt,Ic=new xt;class Rn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),oi.subVectors(n,t),Ec.subVectors(e,t);const a=Fn.dot(Fn),o=Fn.dot(oi),c=Fn.dot(Ec),l=oi.dot(oi),h=oi.dot(Ec),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(a,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Pc.setScalar(0),Lc.setScalar(0),Ic.setScalar(0),Pc.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,n),Ic.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pc,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),oi.subVectors(e,t),Fn.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Fn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ls.subVectors(s,n),Is.subVectors(r,n),Tc.subVectors(e,n);const c=Ls.dot(Tc),l=Is.dot(Tc);if(c<=0&&l<=0)return t.copy(n);Rc.subVectors(e,s);const h=Ls.dot(Rc),u=Is.dot(Rc);if(h>=0&&u<=h)return t.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ls,a);Cc.subVectors(e,r);const d=Ls.dot(Cc),g=Is.dot(Cc);if(g>=0&&d<=g)return t.copy(r);const b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Is,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Gu.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Gu,o);const p=1/(m+b+f);return a=b*p,o=f*p,t.copy(n).addScaledVector(Ls,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Dc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=jh(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Dc(a,r,e+1/3),this.g=Dc(a,r,e),this.b=Dc(a,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){const n=Ap[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return ut.fromWorkingColorSpace($t.copy(this),e),Math.round(Bt($t.r*255,0,255))*65536+Math.round(Bt($t.g*255,0,255))*256+Math.round(Bt($t.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace($t.copy(this),t);const n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=gt){ut.fromWorkingColorSpace($t.copy(this),e);const t=$t.r,n=$t.g,s=$t.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(Ha);const n=ta(Fi.h,Ha.h,t),s=ta(Fi.s,Ha.s,t),r=ta(Fi.l,Ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new Me;Me.NAMES=Ap;let s0=0;class Hn extends yr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Ln(),this.name="",this.blending=er,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=Al,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sl&&(n.blendSrc=this.blendSrc),this.blendDst!==Al&&(n.blendDst=this.blendDst),this.blendEquation!==hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _n extends Hn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=np,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new D,Va=new ie;class ot{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ch&&(e.usage=this.usage),e}}class Ep extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Tp extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class We extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}}let r0=0;const En=new Je,Nc=new Rt,Ds=new D,gn=new In,Fr=new In,Xt=new D;class Qe extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mp(e)?Tp:Ep)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(gn.min,Fr.min),gn.expandByPoint(Xt),Xt.addVectors(gn.max,Fr.max),gn.expandByPoint(Xt)):(gn.expandByPoint(Fr.min),gn.expandByPoint(Fr.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Xt.fromBufferAttribute(o,l),c&&(Ds.fromBufferAttribute(e,l),Xt.add(Ds)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new D,c[T]=new D;const l=new D,h=new D,u=new D,f=new ie,d=new ie,g=new ie,b=new D,m=new D;function p(T,w,y){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[T].add(b),o[w].add(b),o[y].add(b),c[T].add(m),c[w].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let T=0,w=x.length;T<w;++T){const y=x[T],L=y.start,U=y.count;for(let O=L,V=L+U;O<V;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const v=new D,_=new D,A=new D,M=new D;function S(T){A.fromBufferAttribute(s,T),M.copy(A);const w=o[T];v.copy(w),v.sub(A.multiplyScalar(A.dot(w))).normalize(),_.crossVectors(M,w);const L=_.dot(c[T])<0?-1:1;a.setXYZW(T,v.x,v.y,v.z,L)}for(let T=0,w=x.length;T<w;++T){const y=x[T],L=y.start,U=y.count;for(let O=L,V=L+U;O<V;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new ot(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qe,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hu=new Je,Qi=new Ra,Wa=new Qn,Vu=new D,ja=new D,Xa=new D,qa=new D,Uc=new D,Ya=new D,Wu=new D,Ka=new D;class $e extends Rt{constructor(e=new Qe,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ya.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Uc.fromBufferAttribute(u,e),a?Ya.addScaledVector(Uc,h):Ya.addScaledVector(Uc.sub(t),h))}t.add(Ya)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(Wa.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Wa,Vu)===null||Qi.origin.distanceToSquared(Vu)>(e.far-e.near)**2))&&(Hu.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){const m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,A=v;_<A;_+=3){const M=o.getX(_),S=o.getX(_+1),T=o.getX(_+2);s=$a(this,p,e,n,l,h,u,M,S,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const x=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);s=$a(this,a,e,n,l,h,u,x,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){const m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=x,A=v;_<A;_+=3){const M=_,S=_+1,T=_+2;s=$a(this,p,e,n,l,h,u,M,S,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const x=m,v=m+1,_=m+2;s=$a(this,a,e,n,l,h,u,x,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function a0(i,e,t,n,s,r,a,o){let c;if(e.side===nn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ei,o),c===null)return null;Ka.copy(o),Ka.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ka);return l<t.near||l>t.far?null:{distance:l,point:Ka.clone(),object:i}}function $a(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ja),i.getVertexPosition(c,Xa),i.getVertexPosition(l,qa);const h=a0(i,e,t,n,ja,Xa,qa,Wu);if(h){const u=new D;Rn.getBarycoord(Wu,ja,Xa,qa,u),s&&(h.uv=Rn.getInterpolatedAttribute(s,o,c,l,u,new ie)),r&&(h.uv1=Rn.getInterpolatedAttribute(r,o,c,l,u,new ie)),a&&(h.normal=Rn.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new D,materialIndex:0};Rn.getNormal(ja,Xa,qa,f.normal),h.face=f,h.barycoord=u}return h}class fn extends Qe{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function g(b,m,p,x,v,_,A,M,S,T,w){const y=_/S,L=A/T,U=_/2,O=A/2,V=M/2,G=S+1,z=T+1;let P=0,C=0;const q=new D;for(let Q=0;Q<z;Q++){const J=Q*L-O;for(let xe=0;xe<G;xe++){const ue=xe*y-U;q[b]=ue*x,q[m]=J*v,q[p]=V,l.push(q.x,q.y,q.z),q[b]=0,q[m]=0,q[p]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(xe/S),u.push(1-Q/T),P+=1}}for(let Q=0;Q<T;Q++)for(let J=0;J<S;J++){const xe=f+J+G*Q,ue=f+J+G*(Q+1),X=f+(J+1)+G*(Q+1),se=f+(J+1)+G*Q;c.push(xe,ue,se),c.push(ue,X,se),C+=6}o.addGroup(d,C,w),d+=C,f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function dr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){const e={};for(let t=0;t<i.length;t++){const n=dr(i[t]);for(const s in n)e[s]=n[s]}return e}function o0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const ma={clone:dr,merge:tn};var c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qt extends Hn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Cp extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new D,ju=new ie,Xu=new ie;class Jt extends Cp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Xu),t.subVectors(Xu,ju)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ea*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ns=-90,Us=1;class h0 extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jt(Ns,Us,e,t);s.layers=this.layers,this.add(s);const r=new Jt(Ns,Us,e,t);r.layers=this.layers,this.add(r);const a=new Jt(Ns,Us,e,t);a.layers=this.layers,this.add(a);const o=new Jt(Ns,Us,e,t);o.layers=this.layers,this.add(o);const c=new Jt(Ns,Us,e,t);c.layers=this.layers,this.add(c);const l=new Jt(Ns,Us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Pp extends zt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:cr,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class u0 extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Mi});r.uniforms.tEquirect.value=t;const a=new $e(s,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=xn),new h0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Fc=new D,f0=new D,d0=new st;class cs{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Fc.subVectors(n,t).cross(f0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Fc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||d0.getNormalMatrix(e),s=this.coplanarPoint(Fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new Qn,Ja=new D;class qh{constructor(e=new cs,t=new cs,n=new cs,s=new cs,r=new cs,a=new cs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_i){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],b=s[10],m=s[11],p=s[12],x=s[13],v=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,m-d,_-p).normalize(),n[1].setComponents(c+r,f+l,m+d,_+p).normalize(),n[2].setComponents(c+a,f+h,m+g,_+x).normalize(),n[3].setComponents(c-a,f-h,m-g,_-x).normalize(),n[4].setComponents(c-o,f-u,m-b,_-v).normalize(),t===_i)n[5].setComponents(c+o,f+u,m+b,_+v).normalize();else if(t===zo)n[5].setComponents(o,u,b,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ja.x=s.normal.x>0?e.max.x:e.min.x,Ja.y=s.normal.y>0?e.max.y:e.min.y,Ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Lp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function p0(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],b=u[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const b=u[d];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}class Ri extends Qe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){const x=p*f-a;for(let v=0;v<l;v++){const _=v*u-r;g.push(_,-x,0),b.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const v=x+l*p,_=x+l*(p+1),A=x+1+l*(p+1),M=x+1+l*p;d.push(v,_,M),d.push(_,A,M)}this.setIndex(d),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(b,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.width,e.height,e.widthSegments,e.heightSegments)}}var m0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g0=`#ifdef USE_ALPHAHASH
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
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nb=`#ifdef USE_GRADIENTMAP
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
}`,ib=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ab=`uniform bool receiveShadow;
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
#endif`,ob=`#ifdef USE_ENVMAP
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
#endif`,cb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fb=`PhysicalMaterial material;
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
#endif`,db=`struct PhysicalMaterial {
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
}`,pb=`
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
#endif`,mb=`#if defined( RE_IndirectDiffuse )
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
#endif`,gb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_b=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sb=`#if defined( USE_POINTS_UV )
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
#endif`,Ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`#ifdef USE_MORPHTARGETS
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
#endif`,Lb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ib=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Db=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ub=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ob=`#ifdef USE_NORMALMAP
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
#endif`,kb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$b=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qb=`float getShadowMask() {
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
}`,ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mv=`uniform sampler2D t2D;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`#include <common>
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
}`,yv=`#if DEPTH_PACKING == 3200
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
}`,Mv=`#define DISTANCE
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
}`,wv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`uniform float scale;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Pv=`#define LAMBERT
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
}`,Lv=`#define LAMBERT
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
}`,Iv=`#define MATCAP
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
}`,Dv=`#define MATCAP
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
}`,Nv=`#define NORMAL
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
}`,Uv=`#define NORMAL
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
}`,Fv=`#define PHONG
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
}`,Ov=`#define PHONG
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
}`,kv=`#define STANDARD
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
}`,Bv=`#define STANDARD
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
}`,zv=`#define TOON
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
}`,Gv=`#define TOON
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
}`,Hv=`uniform float size;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,jv=`uniform vec3 color;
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
}`,Xv=`uniform float rotation;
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
}`,qv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:m0,alphahash_pars_fragment:g0,alphamap_fragment:b0,alphamap_pars_fragment:v0,alphatest_fragment:x0,alphatest_pars_fragment:_0,aomap_fragment:y0,aomap_pars_fragment:M0,batching_pars_vertex:w0,batching_vertex:S0,begin_vertex:A0,beginnormal_vertex:E0,bsdfs:T0,iridescence_fragment:R0,bumpmap_pars_fragment:C0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:D0,color_fragment:N0,color_pars_fragment:U0,color_pars_vertex:F0,color_vertex:O0,common:k0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:z0,displacementmap_pars_vertex:G0,displacementmap_vertex:H0,emissivemap_fragment:V0,emissivemap_pars_fragment:W0,colorspace_fragment:j0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:K0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:ob,envmap_vertex:J0,fog_vertex:Z0,fog_pars_vertex:Q0,fog_fragment:eb,fog_pars_fragment:tb,gradientmap_pars_fragment:nb,lightmap_pars_fragment:ib,lights_lambert_fragment:sb,lights_lambert_pars_fragment:rb,lights_pars_begin:ab,lights_toon_fragment:cb,lights_toon_pars_fragment:lb,lights_phong_fragment:hb,lights_phong_pars_fragment:ub,lights_physical_fragment:fb,lights_physical_pars_fragment:db,lights_fragment_begin:pb,lights_fragment_maps:mb,lights_fragment_end:gb,logdepthbuf_fragment:bb,logdepthbuf_pars_fragment:vb,logdepthbuf_pars_vertex:xb,logdepthbuf_vertex:_b,map_fragment:yb,map_pars_fragment:Mb,map_particle_fragment:wb,map_particle_pars_fragment:Sb,metalnessmap_fragment:Ab,metalnessmap_pars_fragment:Eb,morphinstance_vertex:Tb,morphcolor_vertex:Rb,morphnormal_vertex:Cb,morphtarget_pars_vertex:Pb,morphtarget_vertex:Lb,normal_fragment_begin:Ib,normal_fragment_maps:Db,normal_pars_fragment:Nb,normal_pars_vertex:Ub,normal_vertex:Fb,normalmap_pars_fragment:Ob,clearcoat_normal_fragment_begin:kb,clearcoat_normal_fragment_maps:Bb,clearcoat_pars_fragment:zb,iridescence_pars_fragment:Gb,opaque_fragment:Hb,packing:Vb,premultiplied_alpha_fragment:Wb,project_vertex:jb,dithering_fragment:Xb,dithering_pars_fragment:qb,roughnessmap_fragment:Yb,roughnessmap_pars_fragment:Kb,shadowmap_pars_fragment:$b,shadowmap_pars_vertex:Jb,shadowmap_vertex:Zb,shadowmask_pars_fragment:Qb,skinbase_vertex:ev,skinning_pars_vertex:tv,skinning_vertex:nv,skinnormal_vertex:iv,specularmap_fragment:sv,specularmap_pars_fragment:rv,tonemapping_fragment:av,tonemapping_pars_fragment:ov,transmission_fragment:cv,transmission_pars_fragment:lv,uv_pars_fragment:hv,uv_pars_vertex:uv,uv_vertex:fv,worldpos_vertex:dv,background_vert:pv,background_frag:mv,backgroundCube_vert:gv,backgroundCube_frag:bv,cube_vert:vv,cube_frag:xv,depth_vert:_v,depth_frag:yv,distanceRGBA_vert:Mv,distanceRGBA_frag:wv,equirect_vert:Sv,equirect_frag:Av,linedashed_vert:Ev,linedashed_frag:Tv,meshbasic_vert:Rv,meshbasic_frag:Cv,meshlambert_vert:Pv,meshlambert_frag:Lv,meshmatcap_vert:Iv,meshmatcap_frag:Dv,meshnormal_vert:Nv,meshnormal_frag:Uv,meshphong_vert:Fv,meshphong_frag:Ov,meshphysical_vert:kv,meshphysical_frag:Bv,meshtoon_vert:zv,meshtoon_frag:Gv,points_vert:Hv,points_frag:Vv,shadow_vert:Wv,shadow_frag:jv,sprite_vert:Xv,sprite_frag:qv},Ne={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Yn={basic:{uniforms:tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Me(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:tn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:tn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Me(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:tn([Ne.points,Ne.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:tn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:tn([Ne.common,Ne.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:tn([Ne.sprite,Ne.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:tn([Ne.common,Ne.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:tn([Ne.lights,Ne.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Yn.physical={uniforms:tn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Za={r:0,b:0,g:0},ts=new Vn,Yv=new Je;function Kv(i,e,t,n,s,r,a){const o=new Me(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function b(x){let v=!1;const _=g(x);_===null?p(o,c):_&&_.isColor&&(p(_,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const _=g(v);_&&(_.isCubeTexture||_.mapping===nc)?(h===void 0&&(h=new $e(new fn(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:dr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ts.copy(v.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(ts)),h.material.toneMapped=ut.getTransfer(_.colorSpace)!==_t,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $e(new Ri(2,2),new qt({name:"BackgroundMaterial",uniforms:dr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(Za,Rp(i)),n.buffers.color.setClear(Za.r,Za.g,Za.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:b,addToRenderList:m}}function $v(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(y,L,U,O,V){let G=!1;const z=u(O,U,L);r!==z&&(r=z,l(r.object)),G=d(y,O,U,V),G&&g(y,O,U,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(y,L,U,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,L,U){const O=U.wireframe===!0;let V=n[y.id];V===void 0&&(V={},n[y.id]=V);let G=V[L.id];G===void 0&&(G={},V[L.id]=G);let z=G[O];return z===void 0&&(z=f(c()),G[O]=z),z}function f(y){const L=[],U=[],O=[];for(let V=0;V<t;V++)L[V]=0,U[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:O,object:y,attributes:{},index:null}}function d(y,L,U,O){const V=r.attributes,G=L.attributes;let z=0;const P=U.getAttributes();for(const C in P)if(P[C].location>=0){const Q=V[C];let J=G[C];if(J===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),Q===void 0||Q.attribute!==J||J&&Q.data!==J.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(y,L,U,O){const V={},G=L.attributes;let z=0;const P=U.getAttributes();for(const C in P)if(P[C].location>=0){let Q=G[C];Q===void 0&&(C==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),C==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));const J={};J.attribute=Q,Q&&Q.data&&(J.data=Q.data),V[C]=J,z++}r.attributes=V,r.attributesNum=z,r.index=O}function b(){const y=r.newAttributes;for(let L=0,U=y.length;L<U;L++)y[L]=0}function m(y){p(y,0)}function p(y,L){const U=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;U[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),V[y]!==L&&(i.vertexAttribDivisor(y,L),V[y]=L)}function x(){const y=r.newAttributes,L=r.enabledAttributes;for(let U=0,O=L.length;U<O;U++)L[U]!==y[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function v(y,L,U,O,V,G,z){z===!0?i.vertexAttribIPointer(y,L,U,V,G):i.vertexAttribPointer(y,L,U,O,V,G)}function _(y,L,U,O){b();const V=O.attributes,G=U.getAttributes(),z=L.defaultAttributeValues;for(const P in G){const C=G[P];if(C.location>=0){let q=V[P];if(q===void 0&&(P==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),P==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),q!==void 0){const Q=q.normalized,J=q.itemSize,xe=e.get(q);if(xe===void 0)continue;const ue=xe.buffer,X=xe.type,se=xe.bytesPerElement,$=X===i.INT||X===i.UNSIGNED_INT||q.gpuType===kh;if(q.isInterleavedBufferAttribute){const Z=q.data,me=Z.stride,be=q.offset;if(Z.isInstancedInterleavedBuffer){for(let _e=0;_e<C.locationSize;_e++)p(C.location+_e,Z.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _e=0;_e<C.locationSize;_e++)m(C.location+_e);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let _e=0;_e<C.locationSize;_e++)v(C.location+_e,J/C.locationSize,X,Q,me*se,(be+J/C.locationSize*_e)*se,$)}else{if(q.isInstancedBufferAttribute){for(let Z=0;Z<C.locationSize;Z++)p(C.location+Z,q.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Z=0;Z<C.locationSize;Z++)m(C.location+Z);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Z=0;Z<C.locationSize;Z++)v(C.location+Z,J/C.locationSize,X,Q,J*se,J/C.locationSize*Z*se,$)}}else if(z!==void 0){const Q=z[P];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(C.location,Q);break;case 3:i.vertexAttrib3fv(C.location,Q);break;case 4:i.vertexAttrib4fv(C.location,Q);break;default:i.vertexAttrib1fv(C.location,Q)}}}}x()}function A(){T();for(const y in n){const L=n[y];for(const U in L){const O=L[U];for(const V in O)h(O[V].object),delete O[V];delete L[U]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const U in L){const O=L[U];for(const V in O)h(O[V].object),delete O[V];delete L[U]}delete n[y.id]}function S(y){for(const L in n){const U=n[L];if(U[y.id]===void 0)continue;const O=U[y.id];for(const V in O)h(O[V].object),delete O[V];delete U[y.id]}}function T(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function Jv(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*f[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Zv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Cn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const T=S===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ti&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==zn&&!T)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:M}}function Qv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new cs,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const x=r?0:n,v=x*4;let _=p.clippingState||null;c.value=_,_=h(g,f,v,d);for(let A=0;A!==v;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const b=u!==null?u.length:0;let m=null;if(b!==0){if(m=c.value,g!==!0||m===null){const p=d+b*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==b;++v,_+=4)a.copy(u[v]).applyMatrix4(x,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function ex(i){let e=new WeakMap;function t(a,o){return o===Dl?a.mapping=cr:o===Nl&&(a.mapping=lr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Dl||o===Nl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new u0(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class sc extends Cp{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Zs=4,qu=[.125,.215,.35,.446,.526,.582],us=20,Oc=new sc,Yu=new Me;let kc=null,Bc=0,zc=0,Gc=!1;const ls=(1+Math.sqrt(5))/2,Fs=1/ls,Ku=[new D(-ls,Fs,0),new D(ls,Fs,0),new D(-Fs,0,ls),new D(Fs,0,ls),new D(0,ls,-Fs),new D(0,ls,Fs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class lh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){kc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kc,Bc,zc),this._renderer.xr.enabled=Gc,e.scissorTest=!1,Qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kc=this._renderer.getRenderTarget(),Bc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Kn,format:Cn,colorSpace:an,depthBuffer:!1},s=$u(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$u(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tx(r)),this._blurMaterial=nx(r,e,t)}return s}_compileMaterial(e){const t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Oc)}_sceneToCubeUV(e,t,n,s){const o=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Yu),h.toneMapping=qi,h.autoClear=!1;const d=new _n({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),g=new $e(new fn,d);let b=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,b=!0):(d.color.copy(Yu),b=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const v=this._cubeSize;Qa(s,x*v,p>2?v:0,v,v),h.setRenderTarget(s),b&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===cr||e.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ju());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;Qa(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Oc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ku[(s-r-1)%Ku.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new $e(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*us-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);const p=[];let x=0;for(let S=0;S<us;++S){const T=S/b,w=Math.exp(-T*T/2);p.push(w),S===0?x+=w:S<m&&(x+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const _=this._sizeLods[s],A=3*_*(s>v-Zs?s-v+Zs:0),M=4*(this._cubeSize-_);Qa(t,A,M,3*_,2*_),c.setRenderTarget(t),c.render(u,Oc)}}function tx(i){const e=[],t=[],n=[];let s=i;const r=i-Zs+1+qu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Zs?c=qu[a-i+Zs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,b=3,m=2,p=1,x=new Float32Array(b*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let M=0;M<d;M++){const S=M%3*2/3-1,T=M>2?0:-1,w=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];x.set(w,b*g*M),v.set(f,m*g*M);const y=[M,M,M,M,M,M];_.set(y,p*g*M)}const A=new Qe;A.setAttribute("position",new ot(x,b)),A.setAttribute("uv",new ot(v,m)),A.setAttribute("faceIndex",new ot(_,p)),e.push(A),s>Zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $u(i,e,t){const n=new Mn(i,e,t);return n.texture.mapping=nc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function nx(i,e,t){const n=new Float32Array(us),s=new D(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ju(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Zu(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Yh(){return`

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
	`}function ix(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Dl||c===Nl,h=c===cr||c===lr;if(l||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new lh(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new lh(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function sx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function rx(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const b=f.morphAttributes[g];for(let m=0,p=b.length;m<p;m++)e.remove(b[m])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const b=d[g];for(let m=0,p=b.length;m<p;m++)e.update(b[m],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let b=0;if(d!==null){const x=d.array;b=d.version;for(let v=0,_=x.length;v<_;v+=3){const A=x[v+0],M=x[v+1],S=x[v+2];f.push(A,M,M,S,S,A)}}else if(g!==void 0){const x=g.array;b=g.version;for(let v=0,_=x.length/3-1;v<_;v+=3){const A=v+0,M=v+1,S=v+2;f.push(A,M,M,S,S,A)}}else return;const m=new(Mp(f)?Tp:Ep)(f,1);m.version=b;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function ax(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,b){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,b,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*b[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ox(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,e,t){const n=new WeakMap,s=new xt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let w=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;d===!0&&(v=1),g===!0&&(v=2),b===!0&&(v=3);let _=o.attributes.position.count*v,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const M=new Float32Array(_*A*4*u),S=new Sp(M,_,A,u);S.type=zn,S.needsUpdate=!0;const T=v*4;for(let y=0;y<u;y++){const L=m[y],U=p[y],O=x[y],V=_*A*4*y;for(let G=0;G<L.count;G++){const z=G*T;d===!0&&(s.fromBufferAttribute(L,G),M[V+z+0]=s.x,M[V+z+1]=s.y,M[V+z+2]=s.z,M[V+z+3]=0),g===!0&&(s.fromBufferAttribute(U,G),M[V+z+4]=s.x,M[V+z+5]=s.y,M[V+z+6]=s.z,M[V+z+7]=0),b===!0&&(s.fromBufferAttribute(O,G),M[V+z+8]=s.x,M[V+z+9]=s.y,M[V+z+10]=s.z,M[V+z+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new ie(_,A)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function lx(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}class Ip extends zt{constructor(e,t,n,s,r,a,o,c,l,h=tr){if(h!==tr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===tr&&(n=bs),n===void 0&&h===ur&&(n=hr),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Dp=new zt,Qu=new Ip(1,1),Np=new Sp,Up=new $g,Fp=new Pp,ef=[],tf=[],nf=new Float32Array(16),sf=new Float32Array(9),rf=new Float32Array(4);function Mr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ef[s];if(r===void 0&&(r=new Float32Array(s),ef[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rc(i,e){let t=tf[e];t===void 0&&(t=new Int32Array(e),tf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ux(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function px(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;rf.set(n),i.uniformMatrix2fv(this.addr,!1,rf),Ht(t,n)}}function mx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;sf.set(n),i.uniformMatrix3fv(this.addr,!1,sf),Ht(t,n)}}function gx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;nf.set(n),i.uniformMatrix4fv(this.addr,!1,nf),Ht(t,n)}}function bx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function xx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function _x(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function yx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function wx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Ax(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qu.compareFunction=yp,r=Qu):r=Dp,t.setTexture2D(e||r,s)}function Ex(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Up,s)}function Tx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Fp,s)}function Rx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Np,s)}function Cx(i){switch(i){case 5126:return hx;case 35664:return ux;case 35665:return fx;case 35666:return dx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return bx;case 35667:case 35671:return vx;case 35668:case 35672:return xx;case 35669:case 35673:return _x;case 5125:return yx;case 36294:return Mx;case 36295:return wx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Rx}}function Px(i,e){i.uniform1fv(this.addr,e)}function Lx(i,e){const t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ix(i,e){const t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Dx(i,e){const t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Nx(i,e){const t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ux(i,e){const t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fx(i,e){const t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ox(i,e){i.uniform1iv(this.addr,e)}function kx(i,e){i.uniform2iv(this.addr,e)}function Bx(i,e){i.uniform3iv(this.addr,e)}function zx(i,e){i.uniform4iv(this.addr,e)}function Gx(i,e){i.uniform1uiv(this.addr,e)}function Hx(i,e){i.uniform2uiv(this.addr,e)}function Vx(i,e){i.uniform3uiv(this.addr,e)}function Wx(i,e){i.uniform4uiv(this.addr,e)}function jx(i,e,t){const n=this.cache,s=e.length,r=rc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Dp,r[a])}function Xx(i,e,t){const n=this.cache,s=e.length,r=rc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Up,r[a])}function qx(i,e,t){const n=this.cache,s=e.length,r=rc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Fp,r[a])}function Yx(i,e,t){const n=this.cache,s=e.length,r=rc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Np,r[a])}function Kx(i){switch(i){case 5126:return Px;case 35664:return Lx;case 35665:return Ix;case 35666:return Dx;case 35674:return Nx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return kx;case 35668:case 35672:return Bx;case 35669:case 35673:return zx;case 5125:return Gx;case 36294:return Hx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}class $x{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cx(t.type)}}class Jx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kx(t.type)}}class Zx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Hc=/(\w+)(\])?(\[|\.)?/g;function af(i,e){i.seq.push(e),i.map[e.id]=e}function Qx(i,e,t){const n=i.name,s=n.length;for(Hc.lastIndex=0;;){const r=Hc.exec(n),a=Hc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){af(t,l===void 0?new $x(o,i,e):new Jx(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Zx(o),af(t,u)),t=u}}}class Io{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Qx(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function of(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const e_=37297;let t_=0;function n_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const cf=new st;function i_(i){ut._getMatrix(cf,ut.workingColorSpace,i);const e=`mat3( ${cf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case ic:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+n_(i.getShaderSource(e),a)}else return s}function s_(i,e){const t=i_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function r_(i,e){let t;switch(e){case ip:t="Linear";break;case sp:t="Reinhard";break;case rp:t="Cineon";break;case ap:t="ACESFilmic";break;case op:t="AgX";break;case Oh:t="Neutral";break;case fg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const eo=new D;function a_(){ut.getLuminanceCoefficients(eo);const i=eo.x.toFixed(4),e=eo.y.toFixed(4),t=eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function c_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zr(i){return i!==""}function hf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(i){return i.replace(h_,f_)}const u_=new Map;function f_(i,e){let t=at[e];if(t===void 0){const n=u_.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hh(t)}const d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(i){return i.replace(d_,p_)}function p_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function df(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function m_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ep?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function g_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case cr:case lr:e="ENVMAP_TYPE_CUBE";break;case nc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function b_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function v_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case np:e="ENVMAP_BLENDING_MULTIPLY";break;case hg:e="ENVMAP_BLENDING_MIX";break;case ug:e="ENVMAP_BLENDING_ADD";break}return e}function x_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function __(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=m_(t),l=g_(t),h=b_(t),u=v_(t),f=x_(t),d=o_(t),g=c_(r),b=s.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Zr).join(`
`),p.length>0&&(p+=`
`)):(m=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),p=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?at.tonemapping_pars_fragment:"",t.toneMapping!==qi?r_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,s_("linearToOutputTexel",t.outputColorSpace),a_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),a=hh(a),a=hf(a,t),a=uf(a,t),o=hh(o),o=hf(o,t),o=uf(o,t),a=ff(a),o=ff(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=x+m+a,_=x+p+o,A=of(s,s.VERTEX_SHADER,v),M=of(s,s.FRAGMENT_SHADER,_);s.attachShader(b,A),s.attachShader(b,M),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function S(L){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(b).trim(),O=s.getShaderInfoLog(A).trim(),V=s.getShaderInfoLog(M).trim();let G=!0,z=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,A,M);else{const P=lf(s,A,"vertex"),C=lf(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+P+`
`+C)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||V==="")&&(z=!1);z&&(L.diagnostics={runnable:G,programLog:U,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(A),s.deleteShader(M),T=new Io(s,b),w=l_(s,b)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(b,e_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=M,this}let y_=0;class M_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new w_(e),t.set(e,n)),n}}class w_{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}}function S_(i,e,t,n,s,r,a){const o=new Xh,c=new M_,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,y,L,U,O){const V=U.fog,G=O.geometry,z=w.isMeshStandardMaterial?U.environment:null,P=(w.isMeshStandardMaterial?t:e).get(w.envMap||z),C=P&&P.mapping===nc?P.image.height:null,q=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,J=Q!==void 0?Q.length:0;let xe=0;G.morphAttributes.position!==void 0&&(xe=1),G.morphAttributes.normal!==void 0&&(xe=2),G.morphAttributes.color!==void 0&&(xe=3);let ue,X,se,$;if(q){const vt=Yn[q];ue=vt.vertexShader,X=vt.fragmentShader}else ue=w.vertexShader,X=w.fragmentShader,c.update(w),se=c.getVertexShaderID(w),$=c.getFragmentShaderID(w);const Z=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),be=O.isInstancedMesh===!0,_e=O.isBatchedMesh===!0,Pe=!!w.map,K=!!w.matcap,oe=!!P,N=!!w.aoMap,Ce=!!w.lightMap,fe=!!w.bumpMap,we=!!w.normalMap,ge=!!w.displacementMap,Oe=!!w.emissiveMap,Re=!!w.metalnessMap,I=!!w.roughnessMap,R=w.anisotropy>0,Y=w.clearcoat>0,ae=w.dispersion>0,pe=w.iridescence>0,ce=w.sheen>0,Be=w.transmission>0,Se=R&&!!w.anisotropyMap,te=Y&&!!w.clearcoatMap,Ue=Y&&!!w.clearcoatNormalMap,ee=Y&&!!w.clearcoatRoughnessMap,ye=pe&&!!w.iridescenceMap,Le=pe&&!!w.iridescenceThicknessMap,He=ce&&!!w.sheenColorMap,Ae=ce&&!!w.sheenRoughnessMap,it=!!w.specularMap,Ze=!!w.specularColorMap,dt=!!w.specularIntensityMap,W=Be&&!!w.transmissionMap,Ee=Be&&!!w.thicknessMap,ne=!!w.gradientMap,le=!!w.alphaMap,Te=w.alphaTest>0,Ie=!!w.alphaHash,et=!!w.extensions;let Ct=qi;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ct=i.toneMapping);const Vt={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:ue,fragmentShader:X,defines:w.defines,customVertexShaderID:se,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:_e,batchingColor:_e&&O._colorsTexture!==null,instancing:be,instancingColor:be&&O.instanceColor!==null,instancingMorph:be&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:an,alphaToCoverage:!!w.alphaToCoverage,map:Pe,matcap:K,envMap:oe,envMapMode:oe&&P.mapping,envMapCubeUVHeight:C,aoMap:N,lightMap:Ce,bumpMap:fe,normalMap:we,displacementMap:f&&ge,emissiveMap:Oe,normalMapObjectSpace:we&&w.normalMapType===vg,normalMapTangentSpace:we&&w.normalMapType===_p,metalnessMap:Re,roughnessMap:I,anisotropy:R,anisotropyMap:Se,clearcoat:Y,clearcoatMap:te,clearcoatNormalMap:Ue,clearcoatRoughnessMap:ee,dispersion:ae,iridescence:pe,iridescenceMap:ye,iridescenceThicknessMap:Le,sheen:ce,sheenColorMap:He,sheenRoughnessMap:Ae,specularMap:it,specularColorMap:Ze,specularIntensityMap:dt,transmission:Be,transmissionMap:W,thicknessMap:Ee,gradientMap:ne,opaque:w.transparent===!1&&w.blending===er&&w.alphaToCoverage===!1,alphaMap:le,alphaTest:Te,alphaHash:Ie,combine:w.combine,mapUv:Pe&&b(w.map.channel),aoMapUv:N&&b(w.aoMap.channel),lightMapUv:Ce&&b(w.lightMap.channel),bumpMapUv:fe&&b(w.bumpMap.channel),normalMapUv:we&&b(w.normalMap.channel),displacementMapUv:ge&&b(w.displacementMap.channel),emissiveMapUv:Oe&&b(w.emissiveMap.channel),metalnessMapUv:Re&&b(w.metalnessMap.channel),roughnessMapUv:I&&b(w.roughnessMap.channel),anisotropyMapUv:Se&&b(w.anisotropyMap.channel),clearcoatMapUv:te&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:He&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&b(w.sheenRoughnessMap.channel),specularMapUv:it&&b(w.specularMap.channel),specularColorMapUv:Ze&&b(w.specularColorMap.channel),specularIntensityMapUv:dt&&b(w.specularIntensityMap.channel),transmissionMapUv:W&&b(w.transmissionMap.channel),thicknessMapUv:Ee&&b(w.thicknessMap.channel),alphaMapUv:le&&b(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(we||R),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Pe||le),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:me,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:xe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Pe&&w.map.isVideoTexture===!0&&ut.getTransfer(w.map.colorSpace)===_t,decodeVideoTextureEmissive:Oe&&w.emissiveMap.isVideoTexture===!0&&ut.getTransfer(w.emissiveMap.colorSpace)===_t,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Zt,flipSided:w.side===nn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:et&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&w.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)y.push(L),y.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(x(y,w),v(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function x(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function v(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const y=g[w.type];let L;if(y){const U=Yn[y];L=ma.clone(U.uniforms)}else L=w.uniforms;return L}function A(w,y){let L;for(let U=0,O=h.length;U<O;U++){const V=h[U];if(V.cacheKey===y){L=V,++L.usedTimes;break}}return L===void 0&&(L=new __(i,y,w,r),h.push(L)),L}function M(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function S(w){c.remove(w)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:T}}function A_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function E_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function pf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,g,b,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:b,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=b,p.group=m),e++,p}function o(u,f,d,g,b,m){const p=a(u,f,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,b,m){const p=a(u,f,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||E_),n.length>1&&n.sort(f||pf),s.length>1&&s.sort(f||pf)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function T_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new mf,i.set(n,[a])):s>=r.length?(a=new mf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function R_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Me};break;case"SpotLight":t={position:new D,direction:new D,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function C_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let P_=0;function L_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function I_(i){const e=new R_,t=C_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new Je,a=new Je;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,x=0,v=0,_=0,A=0,M=0,S=0;l.sort(L_);for(let w=0,y=l.length;w<y;w++){const L=l[w],U=L.color,O=L.intensity,V=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*O,u+=U.g*O,f+=U.b*O;else if(L.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(L.sh.coefficients[z],O);S++}else if(L.isDirectionalLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const P=L.shadow,C=t.get(L);C.shadowIntensity=P.intensity,C.shadowBias=P.bias,C.shadowNormalBias=P.normalBias,C.shadowRadius=P.radius,C.shadowMapSize=P.mapSize,n.directionalShadow[d]=C,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=L.shadow.matrix,x++}n.directional[d]=z,d++}else if(L.isSpotLight){const z=e.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(U).multiplyScalar(O),z.distance=V,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[b]=z;const P=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,P.updateMatrices(L),L.castShadow&&M++),n.spotLightMatrix[b]=P.matrix,L.castShadow){const C=t.get(L);C.shadowIntensity=P.intensity,C.shadowBias=P.bias,C.shadowNormalBias=P.normalBias,C.shadowRadius=P.radius,C.shadowMapSize=P.mapSize,n.spotShadow[b]=C,n.spotShadowMap[b]=G,_++}b++}else if(L.isRectAreaLight){const z=e.get(L);z.color.copy(U).multiplyScalar(O),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=z,m++}else if(L.isPointLight){const z=e.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){const P=L.shadow,C=t.get(L);C.shadowIntensity=P.intensity,C.shadowBias=P.bias,C.shadowNormalBias=P.normalBias,C.shadowRadius=P.radius,C.shadowMapSize=P.mapSize,C.shadowCameraNear=P.camera.near,C.shadowCameraFar=P.camera.far,n.pointShadow[g]=C,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=z,g++}else if(L.isHemisphereLight){const z=e.get(L);z.skyColor.copy(L.color).multiplyScalar(O),z.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==b||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==x||T.numPointShadows!==v||T.numSpotShadows!==_||T.numSpotMaps!==A||T.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=S,T.directionalLength=d,T.pointLength=g,T.spotLength=b,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=x,T.numPointShadows=v,T.numSpotShadows=_,T.numSpotMaps=A,T.numLightProbes=S,n.version=P_++)}function c(l,h){let u=0,f=0,d=0,g=0,b=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const _=n.hemi[b];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:n}}function gf(i){const e=new I_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function D_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new gf(i),e.set(s,[o])):r>=a.length?(o=new gf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class N_ extends Hn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class U_ extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const F_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O_=`uniform sampler2D shadow_pass;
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
}`;function k_(i,e,t){let n=new qh;const s=new ie,r=new ie,a=new xt,o=new N_({depthPacking:bg}),c=new U_,l={},h=t.maxTextureSize,u={[Ei]:nn,[nn]:Ei,[Zt]:Zt},f=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:F_,fragmentShader:O_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Qe;g.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new $e(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ep;let p=this.type;this.render=function(M,S,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Mi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=p!==fi&&this.type===fi,V=p===fi&&this.type!==fi;for(let G=0,z=M.length;G<z;G++){const P=M[G],C=P.shadow;if(C===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);const q=C.getFrameExtents();if(s.multiply(q),r.copy(C.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,C.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,C.mapSize.y=r.y)),C.map===null||O===!0||V===!0){const J=this.type!==fi?{minFilter:rn,magFilter:rn}:{};C.map!==null&&C.map.dispose(),C.map=new Mn(s.x,s.y,J),C.map.texture.name=P.name+".shadowMap",C.camera.updateProjectionMatrix()}i.setRenderTarget(C.map),i.clear();const Q=C.getViewportCount();for(let J=0;J<Q;J++){const xe=C.getViewport(J);a.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),U.viewport(a),C.updateMatrices(P,J),n=C.getFrustum(),_(S,T,C.camera,P,this.type)}C.isPointLightShadow!==!0&&this.type===fi&&x(C,T),C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,L)};function x(M,S){const T=e.update(b);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,T,f,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,T,d,b,null)}function v(M,S,T,w){let y=null;const L=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)y=L;else if(y=T.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const U=y.uuid,O=S.uuid;let V=l[U];V===void 0&&(V={},l[U]=V);let G=V[O];G===void 0&&(G=y.clone(),V[O]=G,S.addEventListener("dispose",A)),y=G}if(y.visible=S.visible,y.wireframe=S.wireframe,w===fi?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:u[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=i.properties.get(y);U.light=T}return y}function _(M,S,T,w,y){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===fi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);const O=e.update(M),V=M.material;if(Array.isArray(V)){const G=O.groups;for(let z=0,P=G.length;z<P;z++){const C=G[z],q=V[C.materialIndex];if(q&&q.visible){const Q=v(M,q,w,y);M.onBeforeShadow(i,M,S,T,O,Q,C),i.renderBufferDirect(T,null,O,Q,M,C),M.onAfterShadow(i,M,S,T,O,Q,C)}}}else if(V.visible){const G=v(M,V,w,y);M.onBeforeShadow(i,M,S,T,O,G,null),i.renderBufferDirect(T,null,O,G,M,null),M.onAfterShadow(i,M,S,T,O,G,null)}}const U=M.children;for(let O=0,V=U.length;O<V;O++)_(U[O],S,T,w,y)}function A(M){M.target.removeEventListener("dispose",A);for(const T in l){const w=l[T],y=M.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const B_={[El]:Tl,[Rl]:Ll,[Cl]:Il,[or]:Pl,[Tl]:El,[Ll]:Rl,[Il]:Cl,[Pl]:or};function z_(i,e){function t(){let W=!1;const Ee=new xt;let ne=null;const le=new xt(0,0,0,0);return{setMask:function(Te){ne!==Te&&!W&&(i.colorMask(Te,Te,Te,Te),ne=Te)},setLocked:function(Te){W=Te},setClear:function(Te,Ie,et,Ct,Vt){Vt===!0&&(Te*=Ct,Ie*=Ct,et*=Ct),Ee.set(Te,Ie,et,Ct),le.equals(Ee)===!1&&(i.clearColor(Te,Ie,et,Ct),le.copy(Ee))},reset:function(){W=!1,ne=null,le.set(-1,0,0,0)}}}function n(){let W=!1,Ee=!1,ne=null,le=null,Te=null;return{setReversed:function(Ie){if(Ee!==Ie){const et=e.get("EXT_clip_control");Ee?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const Ct=Te;Te=null,this.setClear(Ct)}Ee=Ie},getReversed:function(){return Ee},setTest:function(Ie){Ie?Z(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(Ie){ne!==Ie&&!W&&(i.depthMask(Ie),ne=Ie)},setFunc:function(Ie){if(Ee&&(Ie=B_[Ie]),le!==Ie){switch(Ie){case El:i.depthFunc(i.NEVER);break;case Tl:i.depthFunc(i.ALWAYS);break;case Rl:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Cl:i.depthFunc(i.EQUAL);break;case Pl:i.depthFunc(i.GEQUAL);break;case Ll:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Ie}},setLocked:function(Ie){W=Ie},setClear:function(Ie){Te!==Ie&&(Ee&&(Ie=1-Ie),i.clearDepth(Ie),Te=Ie)},reset:function(){W=!1,ne=null,le=null,Te=null,Ee=!1}}}function s(){let W=!1,Ee=null,ne=null,le=null,Te=null,Ie=null,et=null,Ct=null,Vt=null;return{setTest:function(vt){W||(vt?Z(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(vt){Ee!==vt&&!W&&(i.stencilMask(vt),Ee=vt)},setFunc:function(vt,on,Dn){(ne!==vt||le!==on||Te!==Dn)&&(i.stencilFunc(vt,on,Dn),ne=vt,le=on,Te=Dn)},setOp:function(vt,on,Dn){(Ie!==vt||et!==on||Ct!==Dn)&&(i.stencilOp(vt,on,Dn),Ie=vt,et=on,Ct=Dn)},setLocked:function(vt){W=vt},setClear:function(vt){Vt!==vt&&(i.clearStencil(vt),Vt=vt)},reset:function(){W=!1,Ee=null,ne=null,le=null,Te=null,Ie=null,et=null,Ct=null,Vt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,x=null,v=null,_=null,A=null,M=null,S=new Me(0,0,0),T=0,w=!1,y=null,L=null,U=null,O=null,V=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,P=0;const C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(C)[1]),z=P>=1):C.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),z=P>=2);let q=null,Q={};const J=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),ue=new xt().fromArray(J),X=new xt().fromArray(xe);function se(W,Ee,ne,le){const Te=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(W,Ie),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<ne;et++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Ee+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ie}const $={};$[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(or),fe(!1),we(bu),Z(i.CULL_FACE),N(Mi);function Z(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function me(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function be(W,Ee){return u[W]!==Ee?(i.bindFramebuffer(W,Ee),u[W]=Ee,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ee),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function _e(W,Ee){let ne=d,le=!1;if(W){ne=f.get(Ee),ne===void 0&&(ne=[],f.set(Ee,ne));const Te=W.textures;if(ne.length!==Te.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,et=Te.length;Ie<et;Ie++)ne[Ie]=i.COLOR_ATTACHMENT0+Ie;ne.length=Te.length,le=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,le=!0);le&&i.drawBuffers(ne)}function Pe(W){return g!==W?(i.useProgram(W),g=W,!0):!1}const K={[hs]:i.FUNC_ADD,[qm]:i.FUNC_SUBTRACT,[Ym]:i.FUNC_REVERSE_SUBTRACT};K[Km]=i.MIN,K[$m]=i.MAX;const oe={[Jm]:i.ZERO,[Zm]:i.ONE,[Qm]:i.SRC_COLOR,[Sl]:i.SRC_ALPHA,[rg]:i.SRC_ALPHA_SATURATE,[ig]:i.DST_COLOR,[tg]:i.DST_ALPHA,[eg]:i.ONE_MINUS_SRC_COLOR,[Al]:i.ONE_MINUS_SRC_ALPHA,[sg]:i.ONE_MINUS_DST_COLOR,[ng]:i.ONE_MINUS_DST_ALPHA,[ag]:i.CONSTANT_COLOR,[og]:i.ONE_MINUS_CONSTANT_COLOR,[cg]:i.CONSTANT_ALPHA,[lg]:i.ONE_MINUS_CONSTANT_ALPHA};function N(W,Ee,ne,le,Te,Ie,et,Ct,Vt,vt){if(W===Mi){b===!0&&(me(i.BLEND),b=!1);return}if(b===!1&&(Z(i.BLEND),b=!0),W!==Xm){if(W!==m||vt!==w){if((p!==hs||_!==hs)&&(i.blendEquation(i.FUNC_ADD),p=hs,_=hs),vt)switch(W){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.ONE,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}x=null,v=null,A=null,M=null,S.set(0,0,0),T=0,m=W,w=vt}return}Te=Te||Ee,Ie=Ie||ne,et=et||le,(Ee!==p||Te!==_)&&(i.blendEquationSeparate(K[Ee],K[Te]),p=Ee,_=Te),(ne!==x||le!==v||Ie!==A||et!==M)&&(i.blendFuncSeparate(oe[ne],oe[le],oe[Ie],oe[et]),x=ne,v=le,A=Ie,M=et),(Ct.equals(S)===!1||Vt!==T)&&(i.blendColor(Ct.r,Ct.g,Ct.b,Vt),S.copy(Ct),T=Vt),m=W,w=!1}function Ce(W,Ee){W.side===Zt?me(i.CULL_FACE):Z(i.CULL_FACE);let ne=W.side===nn;Ee&&(ne=!ne),fe(ne),W.blending===er&&W.transparent===!1?N(Mi):N(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);const le=W.stencilWrite;o.setTest(le),le&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Oe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(W){y!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),y=W)}function we(W){W!==Wm?(Z(i.CULL_FACE),W!==L&&(W===bu?i.cullFace(i.BACK):W===jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),L=W}function ge(W){W!==U&&(z&&i.lineWidth(W),U=W)}function Oe(W,Ee,ne){W?(Z(i.POLYGON_OFFSET_FILL),(O!==Ee||V!==ne)&&(i.polygonOffset(Ee,ne),O=Ee,V=ne)):me(i.POLYGON_OFFSET_FILL)}function Re(W){W?Z(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function I(W){W===void 0&&(W=i.TEXTURE0+G-1),q!==W&&(i.activeTexture(W),q=W)}function R(W,Ee,ne){ne===void 0&&(q===null?ne=i.TEXTURE0+G-1:ne=q);let le=Q[ne];le===void 0&&(le={type:void 0,texture:void 0},Q[ne]=le),(le.type!==W||le.texture!==Ee)&&(q!==ne&&(i.activeTexture(ne),q=ne),i.bindTexture(W,Ee||$[W]),le.type=W,le.texture=Ee)}function Y(){const W=Q[q];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ce(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function te(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(W){ue.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ue.copy(W))}function Ae(W){X.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),X.copy(W))}function it(W,Ee){let ne=l.get(Ee);ne===void 0&&(ne=new WeakMap,l.set(Ee,ne));let le=ne.get(W);le===void 0&&(le=i.getUniformBlockIndex(Ee,W.name),ne.set(W,le))}function Ze(W,Ee){const le=l.get(Ee).get(W);c.get(Ee)!==le&&(i.uniformBlockBinding(Ee,le,W.__bindingPointIndex),c.set(Ee,le))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,Q={},u={},f=new WeakMap,d=[],g=null,b=!1,m=null,p=null,x=null,v=null,_=null,A=null,M=null,S=new Me(0,0,0),T=0,w=!1,y=null,L=null,U=null,O=null,V=null,ue.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:me,bindFramebuffer:be,drawBuffers:_e,useProgram:Pe,setBlending:N,setMaterial:Ce,setFlipSided:fe,setCullFace:we,setLineWidth:ge,setPolygonOffset:Oe,setScissorTest:Re,activeTexture:I,bindTexture:R,unbindTexture:Y,compressedTexImage2D:ae,compressedTexImage3D:pe,texImage2D:ye,texImage3D:Le,updateUBOMapping:it,uniformBlockBinding:Ze,texStorage2D:Ue,texStorage3D:ee,texSubImage2D:ce,texSubImage3D:Be,compressedTexSubImage2D:Se,compressedTexSubImage3D:te,scissor:He,viewport:Ae,reset:dt}}function bf(i,e,t,n){const s=G_(n);switch(t){case dp:return i*e;case mp:return i*e;case gp:return i*e*2;case Gh:return i*e/s.components*s.byteLength;case Hh:return i*e/s.components*s.byteLength;case bp:return i*e*2/s.components*s.byteLength;case Vh:return i*e*2/s.components*s.byteLength;case pp:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Wh:return i*e*4/s.components*s.byteLength;case To:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:case kl:return Math.max(i,16)*Math.max(e,8)/4;case Ul:case Ol:return Math.max(i,8)*Math.max(e,8)/2;case Bl:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Lo:case nh:case ih:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vp:case sh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rh:case ah:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G_(i){switch(i){case Ti:case hp:return{byteLength:1,components:1};case ua:case up:case Kn:return{byteLength:2,components:1};case Bh:case zh:return{byteLength:2,components:4};case bs:case kh:case zn:return{byteLength:4,components:1};case fp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function H_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,R){return d?new OffscreenCanvas(I,R):pa("canvas")}function b(I,R,Y){let ae=1;const pe=Re(I);if((pe.width>Y||pe.height>Y)&&(ae=Y/Math.max(pe.width,pe.height)),ae<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ce=Math.floor(ae*pe.width),Be=Math.floor(ae*pe.height);u===void 0&&(u=g(ce,Be));const Se=R?g(ce,Be):u;return Se.width=ce,Se.height=Be,Se.getContext("2d").drawImage(I,0,0,ce,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ce+"x"+Be+")."),Se}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,R,Y,ae,pe=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ce=R;if(R===i.RED&&(Y===i.FLOAT&&(ce=i.R32F),Y===i.HALF_FLOAT&&(ce=i.R16F),Y===i.UNSIGNED_BYTE&&(ce=i.R8)),R===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ce=i.R8UI),Y===i.UNSIGNED_SHORT&&(ce=i.R16UI),Y===i.UNSIGNED_INT&&(ce=i.R32UI),Y===i.BYTE&&(ce=i.R8I),Y===i.SHORT&&(ce=i.R16I),Y===i.INT&&(ce=i.R32I)),R===i.RG&&(Y===i.FLOAT&&(ce=i.RG32F),Y===i.HALF_FLOAT&&(ce=i.RG16F),Y===i.UNSIGNED_BYTE&&(ce=i.RG8)),R===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ce=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ce=i.RG16UI),Y===i.UNSIGNED_INT&&(ce=i.RG32UI),Y===i.BYTE&&(ce=i.RG8I),Y===i.SHORT&&(ce=i.RG16I),Y===i.INT&&(ce=i.RG32I)),R===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),Y===i.UNSIGNED_INT&&(ce=i.RGB32UI),Y===i.BYTE&&(ce=i.RGB8I),Y===i.SHORT&&(ce=i.RGB16I),Y===i.INT&&(ce=i.RGB32I)),R===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ce=i.RGBA32UI),Y===i.BYTE&&(ce=i.RGBA8I),Y===i.SHORT&&(ce=i.RGBA16I),Y===i.INT&&(ce=i.RGBA32I)),R===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),R===i.RGBA){const Be=pe?ic:ut.getTransfer(ae);Y===i.FLOAT&&(ce=i.RGBA32F),Y===i.HALF_FLOAT&&(ce=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ce=Be===_t?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function _(I,R){let Y;return I?R===null||R===bs||R===hr?Y=i.DEPTH24_STENCIL8:R===zn?Y=i.DEPTH32F_STENCIL8:R===ua&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===bs||R===hr?Y=i.DEPTH_COMPONENT24:R===zn?Y=i.DEPTH_COMPONENT32F:R===ua&&(Y=i.DEPTH_COMPONENT16),Y}function A(I,R){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==xn?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function M(I){const R=I.target;R.removeEventListener("dispose",M),T(R),R.isVideoTexture&&h.delete(R)}function S(I){const R=I.target;R.removeEventListener("dispose",S),y(R)}function T(I){const R=n.get(I);if(R.__webglInit===void 0)return;const Y=I.source,ae=f.get(Y);if(ae){const pe=ae[R.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&w(I),Object.keys(ae).length===0&&f.delete(Y)}n.remove(I)}function w(I){const R=n.get(I);i.deleteTexture(R.__webglTexture);const Y=I.source,ae=f.get(Y);delete ae[R.__cacheKey],a.memory.textures--}function y(I){const R=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(R.__webglFramebuffer[ae]))for(let pe=0;pe<R.__webglFramebuffer[ae].length;pe++)i.deleteFramebuffer(R.__webglFramebuffer[ae][pe]);else i.deleteFramebuffer(R.__webglFramebuffer[ae]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ae])}else{if(Array.isArray(R.__webglFramebuffer))for(let ae=0;ae<R.__webglFramebuffer.length;ae++)i.deleteFramebuffer(R.__webglFramebuffer[ae]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ae=0;ae<R.__webglColorRenderbuffer.length;ae++)R.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ae]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Y=I.textures;for(let ae=0,pe=Y.length;ae<pe;ae++){const ce=n.get(Y[ae]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(Y[ae])}n.remove(I)}let L=0;function U(){L=0}function O(){const I=L;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function V(I){const R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function G(I,R){const Y=n.get(I);if(I.isVideoTexture&&ge(I),I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){const ae=I.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,I,R);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+R)}function z(I,R){const Y=n.get(I);if(I.version>0&&Y.__version!==I.version){X(Y,I,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+R)}function P(I,R){const Y=n.get(I);if(I.version>0&&Y.__version!==I.version){X(Y,I,R);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+R)}function C(I,R){const Y=n.get(I);if(I.version>0&&Y.__version!==I.version){se(Y,I,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+R)}const q={[gs]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},Q={[rn]:i.NEAREST,[lp]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Eo]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},J={[xg]:i.NEVER,[Ag]:i.ALWAYS,[_g]:i.LESS,[yp]:i.LEQUAL,[yg]:i.EQUAL,[Sg]:i.GEQUAL,[Mg]:i.GREATER,[wg]:i.NOTEQUAL};function xe(I,R){if(R.type===zn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===xn||R.magFilter===Eo||R.magFilter===$r||R.magFilter===xi||R.minFilter===xn||R.minFilter===Eo||R.minFilter===$r||R.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,q[R.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,q[R.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,q[R.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Q[R.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Q[R.minFilter]),R.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,J[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===rn||R.minFilter!==$r&&R.minFilter!==xi||R.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ue(I,R){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",M));const ae=R.source;let pe=f.get(ae);pe===void 0&&(pe={},f.set(ae,pe));const ce=V(R);if(ce!==I.__cacheKey){pe[ce]===void 0&&(pe[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),pe[ce].usedTimes++;const Be=pe[I.__cacheKey];Be!==void 0&&(pe[I.__cacheKey].usedTimes--,Be.usedTimes===0&&w(R)),I.__cacheKey=ce,I.__webglTexture=pe[ce].texture}return Y}function X(I,R,Y){let ae=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ae=i.TEXTURE_3D);const pe=ue(I,R),ce=R.source;t.bindTexture(ae,I.__webglTexture,i.TEXTURE0+Y);const Be=n.get(ce);if(ce.version!==Be.__version||pe===!0){t.activeTexture(i.TEXTURE0+Y);const Se=ut.getPrimaries(ut.workingColorSpace),te=R.colorSpace===Hi?null:ut.getPrimaries(R.colorSpace),Ue=R.colorSpace===Hi||Se===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ee=b(R.image,!1,s.maxTextureSize);ee=Oe(R,ee);const ye=r.convert(R.format,R.colorSpace),Le=r.convert(R.type);let He=v(R.internalFormat,ye,Le,R.colorSpace,R.isVideoTexture);xe(ae,R);let Ae;const it=R.mipmaps,Ze=R.isVideoTexture!==!0,dt=Be.__version===void 0||pe===!0,W=ce.dataReady,Ee=A(R,ee);if(R.isDepthTexture)He=_(R.format===ur,R.type),dt&&(Ze?t.texStorage2D(i.TEXTURE_2D,1,He,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,He,ee.width,ee.height,0,ye,Le,null));else if(R.isDataTexture)if(it.length>0){Ze&&dt&&t.texStorage2D(i.TEXTURE_2D,Ee,He,it[0].width,it[0].height);for(let ne=0,le=it.length;ne<le;ne++)Ae=it[ne],Ze?W&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ae.width,Ae.height,ye,Le,Ae.data):t.texImage2D(i.TEXTURE_2D,ne,He,Ae.width,Ae.height,0,ye,Le,Ae.data);R.generateMipmaps=!1}else Ze?(dt&&t.texStorage2D(i.TEXTURE_2D,Ee,He,ee.width,ee.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,ye,Le,ee.data)):t.texImage2D(i.TEXTURE_2D,0,He,ee.width,ee.height,0,ye,Le,ee.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ze&&dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,He,it[0].width,it[0].height,ee.depth);for(let ne=0,le=it.length;ne<le;ne++)if(Ae=it[ne],R.format!==Cn)if(ye!==null)if(Ze){if(W)if(R.layerUpdates.size>0){const Te=bf(Ae.width,Ae.height,R.format,R.type);for(const Ie of R.layerUpdates){const et=Ae.data.subarray(Ie*Te/Ae.data.BYTES_PER_ELEMENT,(Ie+1)*Te/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ie,Ae.width,Ae.height,1,ye,et)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ae.width,Ae.height,ee.depth,ye,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,He,Ae.width,Ae.height,ee.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ae.width,Ae.height,ee.depth,ye,Le,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,He,Ae.width,Ae.height,ee.depth,0,ye,Le,Ae.data)}else{Ze&&dt&&t.texStorage2D(i.TEXTURE_2D,Ee,He,it[0].width,it[0].height);for(let ne=0,le=it.length;ne<le;ne++)Ae=it[ne],R.format!==Cn?ye!==null?Ze?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Ae.width,Ae.height,ye,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,He,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?W&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ae.width,Ae.height,ye,Le,Ae.data):t.texImage2D(i.TEXTURE_2D,ne,He,Ae.width,Ae.height,0,ye,Le,Ae.data)}else if(R.isDataArrayTexture)if(Ze){if(dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,He,ee.width,ee.height,ee.depth),W)if(R.layerUpdates.size>0){const ne=bf(ee.width,ee.height,R.format,R.type);for(const le of R.layerUpdates){const Te=ee.data.subarray(le*ne/ee.data.BYTES_PER_ELEMENT,(le+1)*ne/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,ee.width,ee.height,1,ye,Le,Te)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ye,Le,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,ee.width,ee.height,ee.depth,0,ye,Le,ee.data);else if(R.isData3DTexture)Ze?(dt&&t.texStorage3D(i.TEXTURE_3D,Ee,He,ee.width,ee.height,ee.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ye,Le,ee.data)):t.texImage3D(i.TEXTURE_3D,0,He,ee.width,ee.height,ee.depth,0,ye,Le,ee.data);else if(R.isFramebufferTexture){if(dt)if(Ze)t.texStorage2D(i.TEXTURE_2D,Ee,He,ee.width,ee.height);else{let ne=ee.width,le=ee.height;for(let Te=0;Te<Ee;Te++)t.texImage2D(i.TEXTURE_2D,Te,He,ne,le,0,ye,Le,null),ne>>=1,le>>=1}}else if(it.length>0){if(Ze&&dt){const ne=Re(it[0]);t.texStorage2D(i.TEXTURE_2D,Ee,He,ne.width,ne.height)}for(let ne=0,le=it.length;ne<le;ne++)Ae=it[ne],Ze?W&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ye,Le,Ae):t.texImage2D(i.TEXTURE_2D,ne,He,ye,Le,Ae);R.generateMipmaps=!1}else if(Ze){if(dt){const ne=Re(ee);t.texStorage2D(i.TEXTURE_2D,Ee,He,ne.width,ne.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Le,ee)}else t.texImage2D(i.TEXTURE_2D,0,He,ye,Le,ee);m(R)&&p(ae),Be.__version=ce.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function se(I,R,Y){if(R.image.length!==6)return;const ae=ue(I,R),pe=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);const ce=n.get(pe);if(pe.version!==ce.__version||ae===!0){t.activeTexture(i.TEXTURE0+Y);const Be=ut.getPrimaries(ut.workingColorSpace),Se=R.colorSpace===Hi?null:ut.getPrimaries(R.colorSpace),te=R.colorSpace===Hi||Be===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const Ue=R.isCompressedTexture||R.image[0].isCompressedTexture,ee=R.image[0]&&R.image[0].isDataTexture,ye=[];for(let le=0;le<6;le++)!Ue&&!ee?ye[le]=b(R.image[le],!0,s.maxCubemapSize):ye[le]=ee?R.image[le].image:R.image[le],ye[le]=Oe(R,ye[le]);const Le=ye[0],He=r.convert(R.format,R.colorSpace),Ae=r.convert(R.type),it=v(R.internalFormat,He,Ae,R.colorSpace),Ze=R.isVideoTexture!==!0,dt=ce.__version===void 0||ae===!0,W=pe.dataReady;let Ee=A(R,Le);xe(i.TEXTURE_CUBE_MAP,R);let ne;if(Ue){Ze&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,it,Le.width,Le.height);for(let le=0;le<6;le++){ne=ye[le].mipmaps;for(let Te=0;Te<ne.length;Te++){const Ie=ne[Te];R.format!==Cn?He!==null?Ze?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te,0,0,Ie.width,Ie.height,He,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te,it,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te,0,0,Ie.width,Ie.height,He,Ae,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te,it,Ie.width,Ie.height,0,He,Ae,Ie.data)}}}else{if(ne=R.mipmaps,Ze&&dt){ne.length>0&&Ee++;const le=Re(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,it,le.width,le.height)}for(let le=0;le<6;le++)if(ee){Ze?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ye[le].width,ye[le].height,He,Ae,ye[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,it,ye[le].width,ye[le].height,0,He,Ae,ye[le].data);for(let Te=0;Te<ne.length;Te++){const et=ne[Te].image[le].image;Ze?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te+1,0,0,et.width,et.height,He,Ae,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te+1,it,et.width,et.height,0,He,Ae,et.data)}}else{Ze?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,He,Ae,ye[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,it,He,Ae,ye[le]);for(let Te=0;Te<ne.length;Te++){const Ie=ne[Te];Ze?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te+1,0,0,He,Ae,Ie.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Te+1,it,He,Ae,Ie.image[le])}}}m(R)&&p(i.TEXTURE_CUBE_MAP),ce.__version=pe.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function $(I,R,Y,ae,pe,ce){const Be=r.convert(Y.format,Y.colorSpace),Se=r.convert(Y.type),te=v(Y.internalFormat,Be,Se,Y.colorSpace),Ue=n.get(R),ee=n.get(Y);if(ee.__renderTarget=R,!Ue.__hasExternalTextures){const ye=Math.max(1,R.width>>ce),Le=Math.max(1,R.height>>ce);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,ce,te,ye,Le,R.depth,0,Be,Se,null):t.texImage2D(pe,ce,te,ye,Le,0,Be,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),we(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,pe,ee.__webglTexture,0,fe(R)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,pe,ee.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(I,R,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),R.depthBuffer){const ae=R.depthTexture,pe=ae&&ae.isDepthTexture?ae.type:null,ce=_(R.stencilBuffer,pe),Be=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=fe(R);we(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ce,R.width,R.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ce,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ce,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,I)}else{const ae=R.textures;for(let pe=0;pe<ae.length;pe++){const ce=ae[pe],Be=r.convert(ce.format,ce.colorSpace),Se=r.convert(ce.type),te=v(ce.internalFormat,Be,Se,ce.colorSpace),Ue=fe(R);Y&&we(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,te,R.width,R.height):we(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,te,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,te,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ae=n.get(R.depthTexture);ae.__renderTarget=R,(!ae.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),G(R.depthTexture,0);const pe=ae.__webglTexture,ce=fe(R);if(R.depthTexture.format===tr)we(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(R.depthTexture.format===ur)we(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function be(I){const R=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){const ae=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ae){const pe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ae.removeEventListener("dispose",pe)};ae.addEventListener("dispose",pe),R.__depthDisposeCallback=pe}R.__boundDepthTexture=ae}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");me(R.__webglFramebuffer,I)}else if(Y){R.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ae]),R.__webglDepthbuffer[ae]===void 0)R.__webglDepthbuffer[ae]=i.createRenderbuffer(),Z(R.__webglDepthbuffer[ae],I,!1);else{const pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=R.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ce)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Z(R.__webglDepthbuffer,I,!1);else{const ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(I,R,Y){const ae=n.get(I);R!==void 0&&$(ae.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&be(I)}function Pe(I){const R=I.texture,Y=n.get(I),ae=n.get(R);I.addEventListener("dispose",S);const pe=I.textures,ce=I.isWebGLCubeRenderTarget===!0,Be=pe.length>1;if(Be||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=R.version,a.memory.textures++),ce){Y.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer[Se]=[];for(let te=0;te<R.mipmaps.length;te++)Y.__webglFramebuffer[Se][te]=i.createFramebuffer()}else Y.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Se=0;Se<R.mipmaps.length;Se++)Y.__webglFramebuffer[Se]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Be)for(let Se=0,te=pe.length;Se<te;Se++){const Ue=n.get(pe[Se]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&we(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Se=0;Se<pe.length;Se++){const te=pe[Se];Y.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Se]);const Ue=r.convert(te.format,te.colorSpace),ee=r.convert(te.type),ye=v(te.internalFormat,Ue,ee,te.colorSpace,I.isXRRenderTarget===!0),Le=fe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,ye,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),xe(i.TEXTURE_CUBE_MAP,R);for(let Se=0;Se<6;Se++)if(R.mipmaps&&R.mipmaps.length>0)for(let te=0;te<R.mipmaps.length;te++)$(Y.__webglFramebuffer[Se][te],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,te);else $(Y.__webglFramebuffer[Se],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);m(R)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let Se=0,te=pe.length;Se<te;Se++){const Ue=pe[Se],ee=n.get(Ue);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),xe(i.TEXTURE_2D,Ue),$(Y.__webglFramebuffer,I,Ue,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,0),m(Ue)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ae.__webglTexture),xe(Se,R),R.mipmaps&&R.mipmaps.length>0)for(let te=0;te<R.mipmaps.length;te++)$(Y.__webglFramebuffer[te],I,R,i.COLOR_ATTACHMENT0,Se,te);else $(Y.__webglFramebuffer,I,R,i.COLOR_ATTACHMENT0,Se,0);m(R)&&p(Se),t.unbindTexture()}I.depthBuffer&&be(I)}function K(I){const R=I.textures;for(let Y=0,ae=R.length;Y<ae;Y++){const pe=R[Y];if(m(pe)){const ce=x(I),Be=n.get(pe).__webglTexture;t.bindTexture(ce,Be),p(ce),t.unbindTexture()}}}const oe=[],N=[];function Ce(I){if(I.samples>0){if(we(I)===!1){const R=I.textures,Y=I.width,ae=I.height;let pe=i.COLOR_BUFFER_BIT;const ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(I),Se=R.length>1;if(Se)for(let te=0;te<R.length;te++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let te=0;te<R.length;te++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[te]);const Ue=n.get(R[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,pe,i.NEAREST),c===!0&&(oe.length=0,N.length=0,oe.push(i.COLOR_ATTACHMENT0+te),I.depthBuffer&&I.resolveDepthBuffer===!1&&(oe.push(ce),N.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let te=0;te<R.length;te++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,Be.__webglColorRenderbuffer[te]);const Ue=n.get(R[te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const R=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function fe(I){return Math.min(s.maxSamples,I.samples)}function we(I){const R=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ge(I){const R=a.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function Oe(I,R){const Y=I.colorSpace,ae=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==an&&Y!==Hi&&(ut.getTransfer(Y)===_t?(ae!==Cn||pe!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),R}function Re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=P,this.setTextureCube=C,this.rebindTextures=_e,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=$,this.useMultisampledRTT=we}function V_(i,e){function t(n,s=Hi){let r;const a=ut.getTransfer(s);if(n===Ti)return i.UNSIGNED_BYTE;if(n===Bh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hp)return i.BYTE;if(n===up)return i.SHORT;if(n===ua)return i.UNSIGNED_SHORT;if(n===kh)return i.INT;if(n===bs)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===dp)return i.ALPHA;if(n===pp)return i.RGB;if(n===Cn)return i.RGBA;if(n===mp)return i.LUMINANCE;if(n===gp)return i.LUMINANCE_ALPHA;if(n===tr)return i.DEPTH_COMPONENT;if(n===ur)return i.DEPTH_STENCIL;if(n===Gh)return i.RED;if(n===Hh)return i.RED_INTEGER;if(n===bp)return i.RG;if(n===Vh)return i.RG_INTEGER;if(n===Wh)return i.RGBA_INTEGER;if(n===To||n===Ro||n===Co||n===Po)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Fl||n===Ol||n===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bl||n===zl||n===Gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bl||n===zl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hl||n===Vl||n===Wl||n===jl||n===Xl||n===ql||n===Yl||n===Kl||n===$l||n===Jl||n===Zl||n===Ql||n===eh||n===th)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===eh)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===th)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===nh||n===ih)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vp||n===sh||n===rh||n===ah)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class W_ extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Et extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const j_={type:"move"};class Vc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,n),p=this._getHandJoint(l,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`;class Y_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new qt({vertexShader:X_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class K_ extends yr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const b=new Y_,m=t.getContextAttributes();let p=null,x=null;const v=[],_=[],A=new ie;let M=null;const S=new Jt;S.viewport=new xt;const T=new Jt;T.viewport=new xt;const w=[S,T],y=new W_;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let se=v[X];return se===void 0&&(se=new Vc,v[X]=se),se.getTargetRaySpace()},this.getControllerGrip=function(X){let se=v[X];return se===void 0&&(se=new Vc,v[X]=se),se.getGripSpace()},this.getHand=function(X){let se=v[X];return se===void 0&&(se=new Vc,v[X]=se),se.getHandSpace()};function O(X){const se=_.indexOf(X.inputSource);if(se===-1)return;const $=v[se];$!==void 0&&($.update(X.inputSource,X.frame,l||a),$.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",G);for(let X=0;X<v.length;X++){const se=_[X];se!==null&&(_[X]=null,v[X].disconnect(se))}L=null,U=null,b.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){const se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let se=null,$=null,Z=null;m.depth&&(Z=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=m.stencil?ur:tr,$=m.stencil?hr:bs);const me={colorFormat:t.RGBA8,depthFormat:Z,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Mn(f.textureWidth,f.textureHeight,{format:Cn,type:Ti,depthTexture:new Ip(f.textureWidth,f.textureHeight,$,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function G(X){for(let se=0;se<X.removed.length;se++){const $=X.removed[se],Z=_.indexOf($);Z>=0&&(_[Z]=null,v[Z].disconnect($))}for(let se=0;se<X.added.length;se++){const $=X.added[se];let Z=_.indexOf($);if(Z===-1){for(let be=0;be<v.length;be++)if(be>=_.length){_.push($),Z=be;break}else if(_[be]===null){_[be]=$,Z=be;break}if(Z===-1)break}const me=v[Z];me&&me.connect($)}}const z=new D,P=new D;function C(X,se,$){z.setFromMatrixPosition(se.matrixWorld),P.setFromMatrixPosition($.matrixWorld);const Z=z.distanceTo(P),me=se.projectionMatrix.elements,be=$.projectionMatrix.elements,_e=me[14]/(me[10]-1),Pe=me[14]/(me[10]+1),K=(me[9]+1)/me[5],oe=(me[9]-1)/me[5],N=(me[8]-1)/me[0],Ce=(be[8]+1)/be[0],fe=_e*N,we=_e*Ce,ge=Z/(-N+Ce),Oe=ge*-N;if(se.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Oe),X.translateZ(ge),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),me[10]===-1)X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Re=_e+ge,I=Pe+ge,R=fe-Oe,Y=we+(Z-Oe),ae=K*Pe/I*Re,pe=oe*Pe/I*Re;X.projectionMatrix.makePerspective(R,Y,ae,pe,Re,I),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function q(X,se){se===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(se.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let se=X.near,$=X.far;b.texture!==null&&(b.depthNear>0&&(se=b.depthNear),b.depthFar>0&&($=b.depthFar)),y.near=T.near=S.near=se,y.far=T.far=S.far=$,(L!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,U=y.far),S.layers.mask=X.layers.mask|2,T.layers.mask=X.layers.mask|4,y.layers.mask=S.layers.mask|T.layers.mask;const Z=X.parent,me=y.cameras;q(y,Z);for(let be=0;be<me.length;be++)q(me[be],Z);me.length===2?C(y,S,T):y.projectionMatrix.copy(S.projectionMatrix),Q(X,y,Z)};function Q(X,se,$){$===null?X.matrix.copy(se.matrixWorld):(X.matrix.copy($.matrixWorld),X.matrix.invert(),X.matrix.multiply(se.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=fr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(y)};let J=null;function xe(X,se){if(h=se.getViewerPose(l||a),g=se,h!==null){const $=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Z=!1;$.length!==y.cameras.length&&(y.cameras.length=0,Z=!0);for(let be=0;be<$.length;be++){const _e=$[be];let Pe=null;if(d!==null)Pe=d.getViewport(_e);else{const oe=u.getViewSubImage(f,_e);Pe=oe.viewport,be===0&&(e.setRenderTargetTextures(x,oe.colorTexture,f.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(x))}let K=w[be];K===void 0&&(K=new Jt,K.layers.enable(be),K.viewport=new xt,w[be]=K),K.matrix.fromArray(_e.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(_e.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),be===0&&(y.matrix.copy(K.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Z===!0&&y.cameras.push(K)}const me=s.enabledFeatures;if(me&&me.includes("depth-sensing")){const be=u.getDepthInformation($[0]);be&&be.isValid&&be.texture&&b.init(e,be,s.renderState)}}for(let $=0;$<v.length;$++){const Z=_[$],me=v[$];Z!==null&&me!==void 0&&me.update(Z,se,l||a)}J&&J(X,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}const ue=new Lp;ue.setAnimationLoop(xe),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}}const ns=new Vn,$_=new Je;function J_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Rp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),v=x.envMap,_=x.envMapRotation;v&&(m.envMap.value=v,ns.copy(_),ns.x*=-1,ns.y*=-1,ns.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),m.envMapRotation.value.setFromMatrix4($_.makeRotationFromEuler(ns)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z_(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){const _=v.program;n.uniformBlockBinding(x,_)}function l(x,v){let _=s[x.id];_===void 0&&(g(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",m));const A=v.program;n.updateUBOMapping(x,A);const M=e.render.frame;r[x.id]!==M&&(f(x),r[x.id]=M)}function h(x){const v=u();x.__bindingPointIndex=v;const _=i.createBuffer(),A=x.__size,M=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const v=s[x.id],_=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,S=_.length;M<S;M++){const T=Array.isArray(_[M])?_[M]:[_[M]];for(let w=0,y=T.length;w<y;w++){const L=T[w];if(d(L,M,w,A)===!0){const U=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let G=0;G<O.length;G++){const z=O[G],P=b(z);typeof z=="number"||typeof z=="boolean"?(L.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,U+V,L.__data)):z.isMatrix3?(L.__data[0]=z.elements[0],L.__data[1]=z.elements[1],L.__data[2]=z.elements[2],L.__data[3]=0,L.__data[4]=z.elements[3],L.__data[5]=z.elements[4],L.__data[6]=z.elements[5],L.__data[7]=0,L.__data[8]=z.elements[6],L.__data[9]=z.elements[7],L.__data[10]=z.elements[8],L.__data[11]=0):(z.toArray(L.__data,V),V+=P.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,v,_,A){const M=x.value,S=v+"_"+_;if(A[S]===void 0)return typeof M=="number"||typeof M=="boolean"?A[S]=M:A[S]=M.clone(),!0;{const T=A[S];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return A[S]=M,!0}else if(T.equals(M)===!1)return T.copy(M),!0}return!1}function g(x){const v=x.uniforms;let _=0;const A=16;for(let S=0,T=v.length;S<T;S++){const w=Array.isArray(v[S])?v[S]:[v[S]];for(let y=0,L=w.length;y<L;y++){const U=w[y],O=Array.isArray(U.value)?U.value:[U.value];for(let V=0,G=O.length;V<G;V++){const z=O[V],P=b(z),C=_%A,q=C%P.boundary,Q=C+q;_+=q,Q!==0&&A-Q<P.storage&&(_+=A-Q),U.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=P.storage}}}const M=_%A;return M>0&&(_+=A-M),x.__size=_,x.__cache={},this}function b(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Q_{constructor(e={}){const{canvas:t=Hg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),b=new Int32Array(4);let m=null,p=null;const x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gt,this.toneMapping=qi,this.toneMappingExposure=1;const _=this;let A=!1,M=0,S=0,T=null,w=-1,y=null;const L=new xt,U=new xt;let O=null;const V=new Me(0);let G=0,z=t.width,P=t.height,C=1,q=null,Q=null;const J=new xt(0,0,z,P),xe=new xt(0,0,z,P);let ue=!1;const X=new qh;let se=!1,$=!1;const Z=new Je,me=new Je,be=new D,_e=new xt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function oe(){return T===null?C:1}let N=n;function Ce(E,k){return t.getContext(E,k)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fh}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),N===null){const k="webgl2";if(N=Ce(k,E),N===null)throw Ce(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let fe,we,ge,Oe,Re,I,R,Y,ae,pe,ce,Be,Se,te,Ue,ee,ye,Le,He,Ae,it,Ze,dt,W;function Ee(){fe=new sx(N),fe.init(),Ze=new V_(N,fe),we=new Zv(N,fe,e,Ze),ge=new z_(N,fe),we.reverseDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),Oe=new ox(N),Re=new A_,I=new H_(N,fe,ge,Re,we,Ze,Oe),R=new ex(_),Y=new ix(_),ae=new p0(N),dt=new $v(N,ae),pe=new rx(N,ae,Oe,dt),ce=new lx(N,pe,ae,Oe),He=new cx(N,we,I),ee=new Qv(Re),Be=new S_(_,R,Y,fe,we,dt,ee),Se=new J_(_,Re),te=new T_,Ue=new D_(fe),Le=new Kv(_,R,Y,ge,ce,d,c),ye=new k_(_,ce,we),W=new Z_(N,Oe,we,ge),Ae=new Jv(N,fe,Oe),it=new ax(N,fe,Oe),Oe.programs=Be.programs,_.capabilities=we,_.extensions=fe,_.properties=Re,_.renderLists=te,_.shadowMap=ye,_.state=ge,_.info=Oe}Ee();const ne=new K_(_,N);this.xr=ne,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(E){E!==void 0&&(C=E,this.setSize(z,P,!1))},this.getSize=function(E){return E.set(z,P)},this.setSize=function(E,k,H=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,P=k,t.width=Math.floor(E*C),t.height=Math.floor(k*C),H===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(z*C,P*C).floor()},this.setDrawingBufferSize=function(E,k,H){z=E,P=k,C=H,t.width=Math.floor(E*H),t.height=Math.floor(k*H),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(J)},this.setViewport=function(E,k,H,j){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,k,H,j),ge.viewport(L.copy(J).multiplyScalar(C).round())},this.getScissor=function(E){return E.copy(xe)},this.setScissor=function(E,k,H,j){E.isVector4?xe.set(E.x,E.y,E.z,E.w):xe.set(E,k,H,j),ge.scissor(U.copy(xe).multiplyScalar(C).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){ge.setScissorTest(ue=E)},this.setOpaqueSort=function(E){q=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(E=!0,k=!0,H=!0){let j=0;if(E){let B=!1;if(T!==null){const re=T.texture.format;B=re===Wh||re===Vh||re===Hh}if(B){const re=T.texture.type,de=re===Ti||re===bs||re===ua||re===hr||re===Bh||re===zh,De=Le.getClearColor(),Fe=Le.getClearAlpha(),je=De.r,Xe=De.g,ke=De.b;de?(g[0]=je,g[1]=Xe,g[2]=ke,g[3]=Fe,N.clearBufferuiv(N.COLOR,0,g)):(b[0]=je,b[1]=Xe,b[2]=ke,b[3]=Fe,N.clearBufferiv(N.COLOR,0,b))}else j|=N.COLOR_BUFFER_BIT}k&&(j|=N.DEPTH_BUFFER_BIT),H&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),te.dispose(),Ue.dispose(),Re.dispose(),R.dispose(),Y.dispose(),ce.dispose(),dt.dispose(),W.dispose(),Be.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Pr),ne.removeEventListener("sessionend",Da),Wn.stop()};function le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const E=Oe.autoReset,k=ye.enabled,H=ye.autoUpdate,j=ye.needsUpdate,B=ye.type;Ee(),Oe.autoReset=E,ye.enabled=k,ye.autoUpdate=H,ye.needsUpdate=j,ye.type=B}function Ie(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function et(E){const k=E.target;k.removeEventListener("dispose",et),Ct(k)}function Ct(E){Vt(E),Re.remove(E)}function Vt(E){const k=Re.get(E).programs;k!==void 0&&(k.forEach(function(H){Be.releaseProgram(H)}),E.isShaderMaterial&&Be.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,H,j,B,re){k===null&&(k=Pe);const de=B.isMesh&&B.matrixWorld.determinant()<0,De=ze(E,k,H,j,B);ge.setMaterial(j,de);let Fe=H.index,je=1;if(j.wireframe===!0){if(Fe=pe.getWireframeAttribute(H),Fe===void 0)return;je=2}const Xe=H.drawRange,ke=H.attributes.position;let rt=Xe.start*je,ct=(Xe.start+Xe.count)*je;re!==null&&(rt=Math.max(rt,re.start*je),ct=Math.min(ct,(re.start+re.count)*je)),Fe!==null?(rt=Math.max(rt,0),ct=Math.min(ct,Fe.count)):ke!=null&&(rt=Math.max(rt,0),ct=Math.min(ct,ke.count));const ht=ct-rt;if(ht<0||ht===1/0)return;dt.setup(B,j,De,H,Fe);let Wt,pt=Ae;if(Fe!==null&&(Wt=ae.get(Fe),pt=it,pt.setIndex(Wt)),B.isMesh)j.wireframe===!0?(ge.setLineWidth(j.wireframeLinewidth*oe()),pt.setMode(N.LINES)):pt.setMode(N.TRIANGLES);else if(B.isLine){let Ve=j.linewidth;Ve===void 0&&(Ve=1),ge.setLineWidth(Ve*oe()),B.isLineSegments?pt.setMode(N.LINES):B.isLineLoop?pt.setMode(N.LINE_LOOP):pt.setMode(N.LINE_STRIP)}else B.isPoints?pt.setMode(N.POINTS):B.isSprite&&pt.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)pt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))pt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ve=B._multiDrawStarts,cn=B._multiDrawCounts,mt=B._multiDrawCount,Qt=Fe?ae.get(Fe).bytesPerElement:1,ii=Re.get(j).currentProgram.getUniforms();for(let jt=0;jt<mt;jt++)ii.setValue(N,"_gl_DrawID",jt),pt.render(Ve[jt]/Qt,cn[jt])}else if(B.isInstancedMesh)pt.renderInstances(rt,ht,B.count);else if(H.isInstancedBufferGeometry){const Ve=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,cn=Math.min(H.instanceCount,Ve);pt.renderInstances(rt,ht,cn)}else pt.render(rt,ht)};function vt(E,k,H){E.transparent===!0&&E.side===Zt&&E.forceSinglePass===!1?(E.side=nn,E.needsUpdate=!0,he(E,k,H),E.side=Ei,E.needsUpdate=!0,he(E,k,H),E.side=Zt):he(E,k,H)}this.compile=function(E,k,H=null){H===null&&(H=E),p=Ue.get(H),p.init(k),v.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),E!==H&&E.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const j=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const re=B.material;if(re)if(Array.isArray(re))for(let de=0;de<re.length;de++){const De=re[de];vt(De,H,B),j.add(De)}else vt(re,H,B),j.add(re)}),v.pop(),p=null,j},this.compileAsync=function(E,k,H=null){const j=this.compile(E,k,H);return new Promise(B=>{function re(){if(j.forEach(function(de){Re.get(de).currentProgram.isReady()&&j.delete(de)}),j.size===0){B(E);return}setTimeout(re,10)}fe.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let on=null;function Dn(E){on&&on(E)}function Pr(){Wn.stop()}function Da(){Wn.start()}const Wn=new Lp;Wn.setAnimationLoop(Dn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(E){on=E,ne.setAnimationLoop(E),E===null?Wn.stop():Wn.start()},ne.addEventListener("sessionstart",Pr),ne.addEventListener("sessionend",Da),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(k),k=ne.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,k,T),p=Ue.get(E,v.length),p.init(k),v.push(p),me.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(me),$=this.localClippingEnabled,se=ee.init(this.clippingPlanes,$),m=te.get(E,x.length),m.init(),x.push(m),ne.enabled===!0&&ne.isPresenting===!0){const re=_.xr.getDepthSensingMesh();re!==null&&Ms(re,k,-1/0,_.sortObjects)}Ms(E,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(q,Q),K=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,K&&Le.addToRenderList(m,E),this.info.render.frame++,se===!0&&ee.beginShadows();const H=p.state.shadowsArray;ye.render(H,E,k),se===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,B=m.transmissive;if(p.setupLights(),k.isArrayCamera){const re=k.cameras;if(B.length>0)for(let de=0,De=re.length;de<De;de++){const Fe=re[de];Lr(j,B,E,Fe)}K&&Le.render(E);for(let de=0,De=re.length;de<De;de++){const Fe=re[de];Na(m,E,Fe,Fe.viewport)}}else B.length>0&&Lr(j,B,E,k),K&&Le.render(E),Na(m,E,k);T!==null&&(I.updateMultisampleRenderTarget(T),I.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(_,E,k),dt.resetDefaultState(),w=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],se===!0&&ee.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ms(E,k,H,j){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)H=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){j&&_e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(me);const de=ce.update(E),De=E.material;De.visible&&m.push(E,de,De,H,_e.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){const de=ce.update(E),De=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),_e.copy(E.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),_e.copy(de.boundingSphere.center)),_e.applyMatrix4(E.matrixWorld).applyMatrix4(me)),Array.isArray(De)){const Fe=de.groups;for(let je=0,Xe=Fe.length;je<Xe;je++){const ke=Fe[je],rt=De[ke.materialIndex];rt&&rt.visible&&m.push(E,de,rt,H,_e.z,ke)}}else De.visible&&m.push(E,de,De,H,_e.z,null)}}const re=E.children;for(let de=0,De=re.length;de<De;de++)Ms(re[de],k,H,j)}function Na(E,k,H,j){const B=E.opaque,re=E.transmissive,de=E.transparent;p.setupLightsView(H),se===!0&&ee.setGlobalState(_.clippingPlanes,H),j&&ge.viewport(L.copy(j)),B.length>0&&$i(B,k,H),re.length>0&&$i(re,k,H),de.length>0&&$i(de,k,H),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Lr(E,k,H,j){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Mn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?Kn:Ti,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const re=p.state.transmissionRenderTarget[j.id],de=j.viewport||L;re.setSize(de.z,de.w);const De=_.getRenderTarget();_.setRenderTarget(re),_.getClearColor(V),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),K&&Le.render(H);const Fe=_.toneMapping;_.toneMapping=qi;const je=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),se===!0&&ee.setGlobalState(_.clippingPlanes,j),$i(E,H,j),I.updateMultisampleRenderTarget(re),I.updateRenderTargetMipmap(re),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ke=0,rt=k.length;ke<rt;ke++){const ct=k[ke],ht=ct.object,Wt=ct.geometry,pt=ct.material,Ve=ct.group;if(pt.side===Zt&&ht.layers.test(j.layers)){const cn=pt.side;pt.side=nn,pt.needsUpdate=!0,F(ht,H,j,Wt,pt,Ve),pt.side=cn,pt.needsUpdate=!0,Xe=!0}}Xe===!0&&(I.updateMultisampleRenderTarget(re),I.updateRenderTargetMipmap(re))}_.setRenderTarget(De),_.setClearColor(V,G),je!==void 0&&(j.viewport=je),_.toneMapping=Fe}function $i(E,k,H){const j=k.isScene===!0?k.overrideMaterial:null;for(let B=0,re=E.length;B<re;B++){const de=E[B],De=de.object,Fe=de.geometry,je=j===null?de.material:j,Xe=de.group;De.layers.test(H.layers)&&F(De,k,H,Fe,je,Xe)}}function F(E,k,H,j,B,re){E.onBeforeRender(_,k,H,j,B,re),E.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(_,k,H,j,E,re),B.transparent===!0&&B.side===Zt&&B.forceSinglePass===!1?(B.side=nn,B.needsUpdate=!0,_.renderBufferDirect(H,k,j,B,E,re),B.side=Ei,B.needsUpdate=!0,_.renderBufferDirect(H,k,j,B,E,re),B.side=Zt):_.renderBufferDirect(H,k,j,B,E,re),E.onAfterRender(_,k,H,j,B,re)}function he(E,k,H){k.isScene!==!0&&(k=Pe);const j=Re.get(E),B=p.state.lights,re=p.state.shadowsArray,de=B.state.version,De=Be.getParameters(E,B.state,re,k,H),Fe=Be.getProgramCacheKey(De);let je=j.programs;j.environment=E.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(E.isMeshStandardMaterial?Y:R).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,je===void 0&&(E.addEventListener("dispose",et),je=new Map,j.programs=je);let Xe=je.get(Fe);if(Xe!==void 0){if(j.currentProgram===Xe&&j.lightsStateVersion===de)return Ge(E,De),Xe}else De.uniforms=Be.getUniforms(E),E.onBeforeCompile(De,_),Xe=Be.acquireProgram(De,Fe),je.set(Fe,Xe),j.uniforms=De.uniforms;const ke=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=ee.uniform),Ge(E,De),j.needsLights=Ye(E),j.lightsStateVersion=de,j.needsLights&&(ke.ambientLightColor.value=B.state.ambient,ke.lightProbe.value=B.state.probe,ke.directionalLights.value=B.state.directional,ke.directionalLightShadows.value=B.state.directionalShadow,ke.spotLights.value=B.state.spot,ke.spotLightShadows.value=B.state.spotShadow,ke.rectAreaLights.value=B.state.rectArea,ke.ltc_1.value=B.state.rectAreaLTC1,ke.ltc_2.value=B.state.rectAreaLTC2,ke.pointLights.value=B.state.point,ke.pointLightShadows.value=B.state.pointShadow,ke.hemisphereLights.value=B.state.hemi,ke.directionalShadowMap.value=B.state.directionalShadowMap,ke.directionalShadowMatrix.value=B.state.directionalShadowMatrix,ke.spotShadowMap.value=B.state.spotShadowMap,ke.spotLightMatrix.value=B.state.spotLightMatrix,ke.spotLightMap.value=B.state.spotLightMap,ke.pointShadowMap.value=B.state.pointShadowMap,ke.pointShadowMatrix.value=B.state.pointShadowMatrix),j.currentProgram=Xe,j.uniformsList=null,Xe}function ve(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=Io.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Ge(E,k){const H=Re.get(E);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.batchingColor=k.batchingColor,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.instancingMorph=k.instancingMorph,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function ze(E,k,H,j,B){k.isScene!==!0&&(k=Pe),I.resetTextureUnits();const re=k.fog,de=j.isMeshStandardMaterial?k.environment:null,De=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:an,Fe=(j.isMeshStandardMaterial?Y:R).get(j.envMap||de),je=j.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Xe=!!H.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ke=!!H.morphAttributes.position,rt=!!H.morphAttributes.normal,ct=!!H.morphAttributes.color;let ht=qi;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ht=_.toneMapping);const Wt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pt=Wt!==void 0?Wt.length:0,Ve=Re.get(j),cn=p.state.lights;if(se===!0&&($===!0||E!==y)){const An=E===y&&j.id===w;ee.setState(j,E,An)}let mt=!1;j.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==cn.state.version||Ve.outputColorSpace!==De||B.isBatchedMesh&&Ve.batching===!1||!B.isBatchedMesh&&Ve.batching===!0||B.isBatchedMesh&&Ve.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ve.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ve.instancing===!1||!B.isInstancedMesh&&Ve.instancing===!0||B.isSkinnedMesh&&Ve.skinning===!1||!B.isSkinnedMesh&&Ve.skinning===!0||B.isInstancedMesh&&Ve.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ve.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ve.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ve.instancingMorph===!1&&B.morphTexture!==null||Ve.envMap!==Fe||j.fog===!0&&Ve.fog!==re||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ee.numPlanes||Ve.numIntersection!==ee.numIntersection)||Ve.vertexAlphas!==je||Ve.vertexTangents!==Xe||Ve.morphTargets!==ke||Ve.morphNormals!==rt||Ve.morphColors!==ct||Ve.toneMapping!==ht||Ve.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,Ve.__version=j.version);let Qt=Ve.currentProgram;mt===!0&&(Qt=he(j,k,B));let ii=!1,jt=!1,jn=!1;const St=Qt.getUniforms(),Xn=Ve.uniforms;if(ge.useProgram(Qt.program)&&(ii=!0,jt=!0,jn=!0),j.id!==w&&(w=j.id,jt=!0),ii||y!==E){ge.buffers.depth.getReversed()?(Z.copy(E.projectionMatrix),Wg(Z),jg(Z),St.setValue(N,"projectionMatrix",Z)):St.setValue(N,"projectionMatrix",E.projectionMatrix),St.setValue(N,"viewMatrix",E.matrixWorldInverse);const Pi=St.map.cameraPosition;Pi!==void 0&&Pi.setValue(N,be.setFromMatrixPosition(E.matrixWorld)),we.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&St.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,jt=!0,jn=!0)}if(B.isSkinnedMesh){St.setOptional(N,B,"bindMatrix"),St.setOptional(N,B,"bindMatrixInverse");const An=B.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),St.setValue(N,"boneTexture",An.boneTexture,I))}B.isBatchedMesh&&(St.setOptional(N,B,"batchingTexture"),St.setValue(N,"batchingTexture",B._matricesTexture,I),St.setOptional(N,B,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",B._indirectTexture,I),St.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",B._colorsTexture,I));const Ir=H.morphAttributes;if((Ir.position!==void 0||Ir.normal!==void 0||Ir.color!==void 0)&&He.update(B,H,Qt),(jt||Ve.receiveShadow!==B.receiveShadow)&&(Ve.receiveShadow=B.receiveShadow,St.setValue(N,"receiveShadow",B.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Xn.envMap.value=Fe,Xn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(Xn.envMapIntensity.value=k.environmentIntensity),jt&&(St.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&Ke(Xn,jn),re&&j.fog===!0&&Se.refreshFogUniforms(Xn,re),Se.refreshMaterialUniforms(Xn,j,C,P,p.state.transmissionRenderTarget[E.id]),Io.upload(N,ve(Ve),Xn,I)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Io.upload(N,ve(Ve),Xn,I),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&St.setValue(N,"center",B.center),St.setValue(N,"modelViewMatrix",B.modelViewMatrix),St.setValue(N,"normalMatrix",B.normalMatrix),St.setValue(N,"modelMatrix",B.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const An=j.uniformsGroups;for(let Pi=0,Li=An.length;Pi<Li;Pi++){const gu=An[Pi];W.update(gu,Qt),W.bind(gu,Qt)}}return Qt}function Ke(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Ye(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,k,H){Re.get(E.texture).__webglTexture=k,Re.get(E.depthTexture).__webglTexture=H;const j=Re.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=H===void 0,j.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){const H=Re.get(E);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,H=0){T=E,M=k,S=H;let j=!0,B=null,re=!1,de=!1;if(E){const Fe=Re.get(E);if(Fe.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(Fe.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Fe.__hasExternalTextures)I.rebindTextures(E,Re.get(E.texture).__webglTexture,Re.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ke=E.depthTexture;if(Fe.__boundDepthTexture!==ke){if(ke!==null&&Re.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}const je=E.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(de=!0);const Xe=Re.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[k])?B=Xe[k][H]:B=Xe[k],re=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?B=Re.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?B=Xe[H]:B=Xe,L.copy(E.viewport),U.copy(E.scissor),O=E.scissorTest}else L.copy(J).multiplyScalar(C).floor(),U.copy(xe).multiplyScalar(C).floor(),O=ue;if(ge.bindFramebuffer(N.FRAMEBUFFER,B)&&j&&ge.drawBuffers(E,B),ge.viewport(L),ge.scissor(U),ge.setScissorTest(O),re){const Fe=Re.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Fe.__webglTexture,H)}else if(de){const Fe=Re.get(E.texture),je=k||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.__webglTexture,H||0,je)}w=-1},this.readRenderTargetPixels=function(E,k,H,j,B,re,de){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(De=De[de]),De){ge.bindFramebuffer(N.FRAMEBUFFER,De);try{const Fe=E.texture,je=Fe.format,Xe=Fe.type;if(!we.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-j&&H>=0&&H<=E.height-B&&N.readPixels(k,H,j,B,Ze.convert(je),Ze.convert(Xe),re)}finally{const Fe=T!==null?Re.get(T).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,k,H,j,B,re,de){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Re.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&de!==void 0&&(De=De[de]),De){const Fe=E.texture,je=Fe.format,Xe=Fe.type;if(!we.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-j&&H>=0&&H<=E.height-B){ge.bindFramebuffer(N.FRAMEBUFFER,De);const ke=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ke),N.bufferData(N.PIXEL_PACK_BUFFER,re.byteLength,N.STREAM_READ),N.readPixels(k,H,j,B,Ze.convert(je),Ze.convert(Xe),0);const rt=T!==null?Re.get(T).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,rt);const ct=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Vg(N,ct,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ke),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,re),N.deleteBuffer(ke),N.deleteSync(ct),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,H=0){E.isTexture!==!0&&(Jr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);const j=Math.pow(2,-H),B=Math.floor(E.image.width*j),re=Math.floor(E.image.height*j),de=k!==null?k.x:0,De=k!==null?k.y:0;I.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,H,0,0,de,De,B,re),ge.unbindTexture()},this.copyTextureToTexture=function(E,k,H=null,j=null,B=0){E.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],k=arguments[2],B=arguments[3]||0,H=null);let re,de,De,Fe,je,Xe,ke,rt,ct;const ht=E.isCompressedTexture?E.mipmaps[B]:E.image;H!==null?(re=H.max.x-H.min.x,de=H.max.y-H.min.y,De=H.isBox3?H.max.z-H.min.z:1,Fe=H.min.x,je=H.min.y,Xe=H.isBox3?H.min.z:0):(re=ht.width,de=ht.height,De=ht.depth||1,Fe=0,je=0,Xe=0),j!==null?(ke=j.x,rt=j.y,ct=j.z):(ke=0,rt=0,ct=0);const Wt=Ze.convert(k.format),pt=Ze.convert(k.type);let Ve;k.isData3DTexture?(I.setTexture3D(k,0),Ve=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(I.setTexture2DArray(k,0),Ve=N.TEXTURE_2D_ARRAY):(I.setTexture2D(k,0),Ve=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const cn=N.getParameter(N.UNPACK_ROW_LENGTH),mt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Qt=N.getParameter(N.UNPACK_SKIP_PIXELS),ii=N.getParameter(N.UNPACK_SKIP_ROWS),jt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ht.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ht.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Fe),N.pixelStorei(N.UNPACK_SKIP_ROWS,je),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xe);const jn=E.isDataArrayTexture||E.isData3DTexture,St=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Xn=Re.get(E),Ir=Re.get(k),An=Re.get(Xn.__renderTarget),Pi=Re.get(Ir.__renderTarget);ge.bindFramebuffer(N.READ_FRAMEBUFFER,An.__webglFramebuffer),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Li=0;Li<De;Li++)jn&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(E).__webglTexture,B,Xe+Li),E.isDepthTexture?(St&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(k).__webglTexture,B,ct+Li),N.blitFramebuffer(Fe,je,re,de,ke,rt,re,de,N.DEPTH_BUFFER_BIT,N.NEAREST)):St?N.copyTexSubImage3D(Ve,B,ke,rt,ct+Li,Fe,je,re,de):N.copyTexSubImage2D(Ve,B,ke,rt,ct+Li,Fe,je,re,de);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else St?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Ve,B,ke,rt,ct,re,de,De,Wt,pt,ht.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Ve,B,ke,rt,ct,re,de,De,Wt,ht.data):N.texSubImage3D(Ve,B,ke,rt,ct,re,de,De,Wt,pt,ht):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,B,ke,rt,re,de,Wt,pt,ht.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,B,ke,rt,ht.width,ht.height,Wt,ht.data):N.texSubImage2D(N.TEXTURE_2D,B,ke,rt,re,de,Wt,pt,ht);N.pixelStorei(N.UNPACK_ROW_LENGTH,cn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qt),N.pixelStorei(N.UNPACK_SKIP_ROWS,ii),N.pixelStorei(N.UNPACK_SKIP_IMAGES,jt),B===0&&k.generateMipmaps&&N.generateMipmap(Ve),ge.unbindTexture()},this.copyTextureToTexture3D=function(E,k,H=null,j=null,B=0){return E.isTexture!==!0&&(Jr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,j=arguments[1]||null,E=arguments[2],k=arguments[3],B=arguments[4]||0),Jr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,H,j,B)},this.initRenderTarget=function(E){Re.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),ge.unbindTexture()},this.resetState=function(){M=0,S=0,T=null,ge.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}class Kh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=t}clone(){return new Kh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $h extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Op{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new D;class ga{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ga(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Go extends Hn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Os;const Or=new D,ks=new D,Bs=new D,zs=new ie,kr=new ie,kp=new Je,to=new D,Br=new D,no=new D,vf=new ie,Wc=new ie,xf=new ie;class uh extends Rt{constructor(e=new Go){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Qe;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Op(t,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new ga(n,3,0,!1)),Os.setAttribute("uv",new ga(n,2,3,!1))}this.geometry=Os,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),kp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Bs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;io(to.set(-.5,-.5,0),Bs,a,ks,s,r),io(Br.set(.5,-.5,0),Bs,a,ks,s,r),io(no.set(.5,.5,0),Bs,a,ks,s,r),vf.set(0,0),Wc.set(1,0),xf.set(1,1);let o=e.ray.intersectTriangle(to,Br,no,!1,Or);if(o===null&&(io(Br.set(-.5,.5,0),Bs,a,ks,s,r),Wc.set(0,1),o=e.ray.intersectTriangle(to,no,Br,!1,Or),o===null))return;const c=e.ray.origin.distanceTo(Or);c<e.near||c>e.far||t.push({distance:c,point:Or.clone(),uv:Rn.getInterpolation(Or,to,Br,no,vf,Wc,xf,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function io(i,e,t,n,s,r){zs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(kr.x=r*zs.x-s*zs.y,kr.y=s*zs.x+r*zs.y):kr.copy(zs),i.copy(e),i.x+=kr.x,i.y+=kr.y,i.applyMatrix4(kp)}const _f=new D,yf=new xt,Mf=new xt,ey=new D,wf=new Je,so=new D,jc=new Qn,Sf=new Je,Xc=new Ra;class ty extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_u,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,so),this.boundingBox.expandByPoint(so)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,so),this.boundingSphere.expandByPoint(so)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jc.copy(this.boundingSphere),jc.applyMatrix4(s),e.ray.intersectsSphere(jc)!==!1&&(Sf.copy(s).invert(),Xc.copy(e.ray).applyMatrix4(Sf),!(this.boundingBox!==null&&Xc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_u?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;yf.fromBufferAttribute(s.attributes.skinIndex,e),Mf.fromBufferAttribute(s.attributes.skinWeight,e),_f.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Mf.getComponent(r);if(a!==0){const o=yf.getComponent(r);wf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ey.copy(_f).applyMatrix4(wf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Bp extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zp extends zt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=rn,h=rn,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Af=new Je,ny=new Je;class Jh{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:ny;Af.multiplyMatrices(o,t[r]),Af.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Jh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new zp(t,e,e,Cn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Bp),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class ps extends ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gs=new Je,Ef=new Je,ro=[],Tf=new In,iy=new Je,zr=new $e,Gr=new Qn;class bi extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Tf.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(Tf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Gr.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),Ef.multiplyMatrices(n,Gs),zr.matrixWorld=Ef,zr.raycast(e,ro);for(let a=0,o=ro.length;a<o;a++){const c=ro[a];c.instanceId=r,c.object=this,t.push(c)}ro.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zp(new Float32Array(s*this.count),s,this.count,Gh,zn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Zh extends Hn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ho=new D,Vo=new D,Rf=new Je,Hr=new Ra,ao=new Qn,qc=new D,Cf=new D;class Qh extends Rt{constructor(e=new Qe,t=new Zh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ho.fromBufferAttribute(t,s-1),Vo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ho.distanceTo(Vo);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,e.ray.intersectsSphere(ao)===!1)return;Rf.copy(s).invert(),Hr.copy(e.ray).applyMatrix4(Rf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){const p=h.getX(b),x=h.getX(b+1),v=oo(this,e,Hr,c,p,x);v&&t.push(v)}if(this.isLineLoop){const b=h.getX(g-1),m=h.getX(d),p=oo(this,e,Hr,c,b,m);p&&t.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=l){const p=oo(this,e,Hr,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){const b=oo(this,e,Hr,c,g-1,d);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function oo(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Ho.fromBufferAttribute(a,s),Vo.fromBufferAttribute(a,r),t.distanceSqToSegment(Ho,Vo,qc,Cf)>n)return;qc.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(qc);if(!(c<e.near||c>e.far))return{distance:c,point:Cf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Pf=new D,Lf=new D;class Gp extends Qh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pf.fromBufferAttribute(t,s),Lf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pf.distanceTo(Lf);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sy extends Qh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class wn extends Hn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const If=new Je,fh=new Ra,co=new Qn,lo=new D;class Sn extends Rt{constructor(e=new Qe,t=new wn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;If.copy(s).invert(),fh.copy(e.ray).applyMatrix4(If);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,b=d;g<b;g++){const m=l.getX(g);lo.fromBufferAttribute(u,m),Df(lo,m,c,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,b=d;g<b;g++)lo.fromBufferAttribute(u,g),Df(lo,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Df(i,e,t,n,s,r,a){const o=fh.distanceSqToPoint(i);if(o<t){const c=new D;fh.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ci extends zt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ei{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ie:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,s=[],r=[],a=[],o=new D,c=new Je;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Bt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Bt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class eu extends ei{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ie){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ry extends eu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function tu(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const ho=new D,Yc=new tu,Kc=new tu,$c=new tu;class ay extends ei{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ho.subVectors(s[0],s[1]).add(s[0]),l=ho);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ho),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Yc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,b,m),Kc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,b,m),$c.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Yc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Kc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),$c.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Yc.calc(c),Kc.calc(c),$c.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Nf(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function oy(i,e){const t=1-i;return t*t*e}function cy(i,e){return 2*(1-i)*i*e}function ly(i,e){return i*i*e}function na(i,e,t,n){return oy(i,e)+cy(i,t)+ly(i,n)}function hy(i,e){const t=1-i;return t*t*t*e}function uy(i,e){const t=1-i;return 3*t*t*i*e}function fy(i,e){return 3*(1-i)*i*i*e}function dy(i,e){return i*i*i*e}function ia(i,e,t,n,s){return hy(i,e)+uy(i,t)+fy(i,n)+dy(i,s)}class Hp extends ei{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class py extends ei{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,s.x,r.x,a.x,o.x),ia(e,s.y,r.y,a.y,o.y),ia(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vp extends ei{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class my extends ei{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wp extends ei{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gy extends ei{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(na(e,s.x,r.x,a.x),na(e,s.y,r.y,a.y),na(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jp extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Nf(o,c.x,l.x,h.x,u.x),Nf(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ie().fromArray(s))}return this}}var dh=Object.freeze({__proto__:null,ArcCurve:ry,CatmullRomCurve3:ay,CubicBezierCurve:Hp,CubicBezierCurve3:py,EllipseCurve:eu,LineCurve:Vp,LineCurve3:my,QuadraticBezierCurve:Wp,QuadraticBezierCurve3:gy,SplineCurve:jp});class by extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new dh[s.type]().fromJSON(s))}return this}}class ph extends by{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Vp(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Wp(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Hp(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new jp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new eu(e,t,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Wo extends Qe{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Bt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,u=new D,f=new ie,d=new D,g=new D,b=new D;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,b.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),c.push(d.x,d.y,d.z),b.copy(g)}for(let x=0;x<=t;x++){const v=n+x*h*s,_=Math.sin(v),A=Math.cos(v);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*A,a.push(u.x,u.y,u.z),f.x=x/t,f.y=M/(e.length-1),o.push(f.x,f.y);const S=c[3*M+0]*_,T=c[3*M+1],w=c[3*M+0]*A;l.push(S,T,w)}}for(let x=0;x<t;x++)for(let v=0;v<e.length-1;v++){const _=v+x*e.length,A=_,M=_+e.length,S=_+e.length+1,T=_+1;r.push(A,M,T),r.push(S,T,M)}this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.points,e.segments,e.phiStart,e.phiLength)}}class ac extends Qe{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new D,h=new ie;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ac(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class dn extends Qe{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const b=[],m=n/2;let p=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function x(){const _=new D,A=new D;let M=0;const S=(t-e)/n;for(let T=0;T<=r;T++){const w=[],y=T/r,L=y*(t-e)+e;for(let U=0;U<=s;U++){const O=U/s,V=O*c+o,G=Math.sin(V),z=Math.cos(V);A.x=L*G,A.y=-y*n+m,A.z=L*z,u.push(A.x,A.y,A.z),_.set(G,S,z).normalize(),f.push(_.x,_.y,_.z),d.push(O,1-y),w.push(g++)}b.push(w)}for(let T=0;T<s;T++)for(let w=0;w<r;w++){const y=b[w][T],L=b[w+1][T],U=b[w+1][T+1],O=b[w][T+1];(e>0||w!==0)&&(h.push(y,L,O),M+=3),(t>0||w!==r-1)&&(h.push(L,U,O),M+=3)}l.addGroup(p,M,0),p+=M}function v(_){const A=g,M=new ie,S=new D;let T=0;const w=_===!0?e:t,y=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;const L=g;for(let U=0;U<=s;U++){const V=U/s*c+o,G=Math.cos(V),z=Math.sin(V);S.x=w*z,S.y=m*y,S.z=w*G,u.push(S.x,S.y,S.z),f.push(0,y,0),M.x=G*.5+.5,M.y=z*.5*y+.5,d.push(M.x,M.y),g++}for(let U=0;U<s;U++){const O=A+U,V=L+U;_===!0?h.push(V,V+1,O):h.push(V+1,V,O),T+=3}l.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oc extends dn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new oc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nu extends Qe{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const v=new D,_=new D,A=new D;for(let M=0;M<t.length;M+=3)d(t[M+0],v),d(t[M+1],_),d(t[M+2],A),c(v,_,A,x)}function c(x,v,_,A){const M=A+1,S=[];for(let T=0;T<=M;T++){S[T]=[];const w=x.clone().lerp(_,T/M),y=v.clone().lerp(_,T/M),L=M-T;for(let U=0;U<=L;U++)U===0&&T===M?S[T][U]=w:S[T][U]=w.clone().lerp(y,U/L)}for(let T=0;T<M;T++)for(let w=0;w<2*(M-T)-1;w++){const y=Math.floor(w/2);w%2===0?(f(S[T][y+1]),f(S[T+1][y]),f(S[T][y])):(f(S[T][y+1]),f(S[T+1][y+1]),f(S[T+1][y]))}}function l(x){const v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(x),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const x=new D;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];const _=m(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;a.push(_,1-A)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){const v=a[x+0],_=a[x+2],A=a[x+4],M=Math.max(v,_,A),S=Math.min(v,_,A);M>.9&&S<.1&&(v<.2&&(a[x+0]+=1),_<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,v){const _=x*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){const x=new D,v=new D,_=new D,A=new D,M=new ie,S=new ie,T=new ie;for(let w=0,y=0;w<r.length;w+=9,y+=6){x.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),M.set(a[y+0],a[y+1]),S.set(a[y+2],a[y+3]),T.set(a[y+4],a[y+5]),A.copy(x).add(v).add(_).divideScalar(3);const L=m(A);b(M,y+0,x,L),b(S,y+2,v,L),b(T,y+4,_,L)}}function b(x,v,_,A){A<0&&x.x===1&&(a[v]=x.x-1),_.x===0&&_.z===0&&(a[v]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.vertices,e.indices,e.radius,e.details)}}class Si extends ph{constructor(e){super(e),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new ph().fromJSON(s))}return this}}const vy={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Xp(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,d;if(n&&(r=wy(i,e,r,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return ba(r,a,t,o,c,d,0),a}};function Xp(i,e,t,n,s){let r,a;if(s===Ny(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Uf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Uf(r,i[r],i[r+1],a);return a&&cc(a,a.next)&&(xa(a),a=a.next),a}function vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(cc(t,t.next)||Lt(t.prev,t,t.next)===0)){if(xa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ry(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?_y(i,n,s,r):xy(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),xa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=yy(vs(i),e,t),ba(i,e,t,n,s,r,2)):a===2&&My(i,e,t,n,s,r):ba(vs(i),e,t,n,s,r,1);break}}}function xy(i){const e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Qs(s,o,r,c,a,l,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _y(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Lt(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,b=o>c?o>l?o:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=mh(d,g,e,t,n),x=mh(b,m,e,t,n);let v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=x;){if(v.x>=d&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Qs(o,h,c,u,l,f,v.x,v.y)&&Lt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=b&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Qs(o,h,c,u,l,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Qs(o,h,c,u,l,f,v.x,v.y)&&Lt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=x;){if(_.x>=d&&_.x<=b&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Qs(o,h,c,u,l,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function yy(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!cc(s,r)&&qp(s,n,n.next,r)&&va(s,r)&&va(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),xa(n),xa(n.next),n=i=r),n=n.next}while(n!==i);return vs(n)}function My(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ly(a,o)){let c=Yp(a,o);a=vs(a,a.next),c=vs(c,c.next),ba(a,e,t,n,s,r,0),ba(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function wy(i,e,t,n){const s=[];let r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Xp(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Py(l));for(s.sort(Sy),r=0;r<s.length;r++)t=Ay(s[r],t);return t}function Sy(i,e){return i.x-e.x}function Ay(i,e){const t=Ey(i,e);if(!t)return e;const n=Yp(t,i);return vs(n,n.next),vs(t,t.next)}function Ey(i,e){let t=e,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Qs(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),va(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Ty(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function Ty(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function Ry(i,e,t,n){let s=i;do s.z===0&&(s.z=mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cy(s)}function Cy(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Py(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qs(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ly(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Iy(i,e)&&(va(i,e)&&va(e,i)&&Dy(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||cc(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function cc(i,e){return i.x===e.x&&i.y===e.y}function qp(i,e,t,n){const s=fo(Lt(i,e,t)),r=fo(Lt(i,e,n)),a=fo(Lt(t,n,i)),o=fo(Lt(t,n,e));return!!(s!==r&&a!==o||s===0&&uo(i,t,e)||r===0&&uo(i,n,e)||a===0&&uo(t,i,n)||o===0&&uo(t,e,n))}function uo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fo(i){return i>0?1:i<0?-1:0}function Iy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function va(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function Dy(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Yp(i,e){const t=new gh(i.i,i.x,i.y),n=new gh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Uf(i,e,t,n){const s=new gh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ny(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Yi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Yi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Ff(e),Of(n,e);let a=e.length;t.forEach(Ff);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Of(n,t[c]);const o=vy.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Ff(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Of(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ca extends Qe{constructor(e=new Si([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Uy;let v,_=!1,A,M,S,T;p&&(v=p.getSpacedPoints(h),_=!0,f=!1,A=p.computeFrenetFrames(h,!1),M=new D,S=new D,T=new D),f||(m=0,d=0,g=0,b=0);const w=o.extractPoints(l);let y=w.shape;const L=w.holes;if(!Yi.isClockWise(y)){y=y.reverse();for(let K=0,oe=L.length;K<oe;K++){const N=L[K];Yi.isClockWise(N)&&(L[K]=N.reverse())}}const O=Yi.triangulateShape(y,L),V=y;for(let K=0,oe=L.length;K<oe;K++){const N=L[K];y=y.concat(N)}function G(K,oe,N){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(oe,N)}const z=y.length,P=O.length;function C(K,oe,N){let Ce,fe,we;const ge=K.x-oe.x,Oe=K.y-oe.y,Re=N.x-K.x,I=N.y-K.y,R=ge*ge+Oe*Oe,Y=ge*I-Oe*Re;if(Math.abs(Y)>Number.EPSILON){const ae=Math.sqrt(R),pe=Math.sqrt(Re*Re+I*I),ce=oe.x-Oe/ae,Be=oe.y+ge/ae,Se=N.x-I/pe,te=N.y+Re/pe,Ue=((Se-ce)*I-(te-Be)*Re)/(ge*I-Oe*Re);Ce=ce+ge*Ue-K.x,fe=Be+Oe*Ue-K.y;const ee=Ce*Ce+fe*fe;if(ee<=2)return new ie(Ce,fe);we=Math.sqrt(ee/2)}else{let ae=!1;ge>Number.EPSILON?Re>Number.EPSILON&&(ae=!0):ge<-Number.EPSILON?Re<-Number.EPSILON&&(ae=!0):Math.sign(Oe)===Math.sign(I)&&(ae=!0),ae?(Ce=-Oe,fe=ge,we=Math.sqrt(R)):(Ce=ge,fe=Oe,we=Math.sqrt(R/2))}return new ie(Ce/we,fe/we)}const q=[];for(let K=0,oe=V.length,N=oe-1,Ce=K+1;K<oe;K++,N++,Ce++)N===oe&&(N=0),Ce===oe&&(Ce=0),q[K]=C(V[K],V[N],V[Ce]);const Q=[];let J,xe=q.concat();for(let K=0,oe=L.length;K<oe;K++){const N=L[K];J=[];for(let Ce=0,fe=N.length,we=fe-1,ge=Ce+1;Ce<fe;Ce++,we++,ge++)we===fe&&(we=0),ge===fe&&(ge=0),J[Ce]=C(N[Ce],N[we],N[ge]);Q.push(J),xe=xe.concat(J)}for(let K=0;K<m;K++){const oe=K/m,N=d*Math.cos(oe*Math.PI/2),Ce=g*Math.sin(oe*Math.PI/2)+b;for(let fe=0,we=V.length;fe<we;fe++){const ge=G(V[fe],q[fe],Ce);Z(ge.x,ge.y,-N)}for(let fe=0,we=L.length;fe<we;fe++){const ge=L[fe];J=Q[fe];for(let Oe=0,Re=ge.length;Oe<Re;Oe++){const I=G(ge[Oe],J[Oe],Ce);Z(I.x,I.y,-N)}}}const ue=g+b;for(let K=0;K<z;K++){const oe=f?G(y[K],xe[K],ue):y[K];_?(S.copy(A.normals[0]).multiplyScalar(oe.x),M.copy(A.binormals[0]).multiplyScalar(oe.y),T.copy(v[0]).add(S).add(M),Z(T.x,T.y,T.z)):Z(oe.x,oe.y,0)}for(let K=1;K<=h;K++)for(let oe=0;oe<z;oe++){const N=f?G(y[oe],xe[oe],ue):y[oe];_?(S.copy(A.normals[K]).multiplyScalar(N.x),M.copy(A.binormals[K]).multiplyScalar(N.y),T.copy(v[K]).add(S).add(M),Z(T.x,T.y,T.z)):Z(N.x,N.y,u/h*K)}for(let K=m-1;K>=0;K--){const oe=K/m,N=d*Math.cos(oe*Math.PI/2),Ce=g*Math.sin(oe*Math.PI/2)+b;for(let fe=0,we=V.length;fe<we;fe++){const ge=G(V[fe],q[fe],Ce);Z(ge.x,ge.y,u+N)}for(let fe=0,we=L.length;fe<we;fe++){const ge=L[fe];J=Q[fe];for(let Oe=0,Re=ge.length;Oe<Re;Oe++){const I=G(ge[Oe],J[Oe],Ce);_?Z(I.x,I.y+v[h-1].y,v[h-1].x+N):Z(I.x,I.y,u+N)}}}X(),se();function X(){const K=s.length/3;if(f){let oe=0,N=z*oe;for(let Ce=0;Ce<P;Ce++){const fe=O[Ce];me(fe[2]+N,fe[1]+N,fe[0]+N)}oe=h+m*2,N=z*oe;for(let Ce=0;Ce<P;Ce++){const fe=O[Ce];me(fe[0]+N,fe[1]+N,fe[2]+N)}}else{for(let oe=0;oe<P;oe++){const N=O[oe];me(N[2],N[1],N[0])}for(let oe=0;oe<P;oe++){const N=O[oe];me(N[0]+z*h,N[1]+z*h,N[2]+z*h)}}n.addGroup(K,s.length/3-K,0)}function se(){const K=s.length/3;let oe=0;$(V,oe),oe+=V.length;for(let N=0,Ce=L.length;N<Ce;N++){const fe=L[N];$(fe,oe),oe+=fe.length}n.addGroup(K,s.length/3-K,1)}function $(K,oe){let N=K.length;for(;--N>=0;){const Ce=N;let fe=N-1;fe<0&&(fe=K.length-1);for(let we=0,ge=h+m*2;we<ge;we++){const Oe=z*we,Re=z*(we+1),I=oe+Ce+Oe,R=oe+fe+Oe,Y=oe+fe+Re,ae=oe+Ce+Re;be(I,R,Y,ae)}}}function Z(K,oe,N){c.push(K),c.push(oe),c.push(N)}function me(K,oe,N){_e(K),_e(oe),_e(N);const Ce=s.length/3,fe=x.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);Pe(fe[0]),Pe(fe[1]),Pe(fe[2])}function be(K,oe,N,Ce){_e(K),_e(oe),_e(Ce),_e(oe),_e(N),_e(Ce);const fe=s.length/3,we=x.generateSideWallUV(n,s,fe-6,fe-3,fe-2,fe-1);Pe(we[0]),Pe(we[1]),Pe(we[3]),Pe(we[1]),Pe(we[2]),Pe(we[3])}function _e(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function Pe(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Fy(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new dh[s.type]().fromJSON(s)),new Ca(n,e.options)}}const Uy={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ie(r,a),new ie(o,c),new ie(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ie(a,1-c),new ie(l,1-u),new ie(f,1-g),new ie(b,1-p)]:[new ie(o,1-c),new ie(h,1-u),new ie(d,1-g),new ie(m,1-p)]}};function Fy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class iu extends nu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new iu(e.radius,e.detail)}}class pr extends Qe{constructor(e=new Si([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(a,2));function l(h){const u=s.length/3,f=h.extractPoints(t);let d=f.shape;const g=f.holes;Yi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const x=g[m];Yi.isClockWise(x)===!0&&(g[m]=x.reverse())}const b=Yi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const x=g[m];d=d.concat(x)}for(let m=0,p=d.length;m<p;m++){const x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,p=b.length;m<p;m++){const x=b[m],v=x[0]+u,_=x[1]+u,A=x[2]+u;n.push(v,_,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Oy(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new pr(n,e.curveSegments)}}function Oy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class _a extends Qe{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new D,f=new D,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){const x=[],v=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const M=A/t;u.x=-e*Math.cos(s+M*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+M*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),m.push(M+_,1-v),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const v=h[p][x+1],_=h[p][x],A=h[p+1][x],M=h[p+1][x+1];(p!==0||a>0)&&d.push(v,_,M),(p!==n-1||c<Math.PI)&&d.push(_,A,M)}this.setIndex(d),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(b,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ky extends qt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class wt extends Hn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_p,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ti extends wt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function po(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function By(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zy(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function kf(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Kp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Pa{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Gy extends Pa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yu,endingEnd:yu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mu:r=e,o=2*t-n;break;case wu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mu:a=e,c=2*n-t;break;case wu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,x=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*b+.5*g,_=d*m-d*b;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+x*a[l+A]+v*a[c+A]+_*a[u+A];return r}}class Hy extends Pa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}}class Vy extends Pa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ni{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=po(t,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:po(e.times,Array),values:po(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hy(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gy(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fa:t=this.InterpolantFactoryMethodDiscrete;break;case da:t=this.InterpolantFactoryMethodLinear;break;case gc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&By(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{const u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const b=t[u+g];if(b!==t[f+g]||b!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=da;class wr extends ni{constructor(e,t,n){super(e,t,n)}}wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=fa;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;class $p extends ni{}$p.prototype.ValueTypeName="color";class mr extends ni{}mr.prototype.ValueTypeName="number";class Wy extends Pa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let h=l+o;l!==h;l+=4)pn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class gr extends ni{InterpolantFactoryMethodLinear(e){return new Wy(this.times,this.values,this.getValueSize(),e)}}gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;class Sr extends ni{constructor(e,t,n){super(e,t,n)}}Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=fa;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class br extends ni{}br.prototype.ValueTypeName="vector";class jy{constructor(e="",t=-1,n=[],s=pg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(qy(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ni.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=zy(c);c=kf(c,1,h),l=kf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new mr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,b){if(d.length!==0){const m=[],p=[];Kp(d,m,p,g),m.length!==0&&b.push(new u(f,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let b=0;b<f[g].morphTargets.length;b++)d[f[g].morphTargets[b]]=-1;for(const b in d){const m=[],p=[];for(let x=0;x!==f[g].morphTargets.length;++x){const v=f[g];m.push(v.time),p.push(v.morphTarget===b?1:0)}s.push(new mr(".morphTargetInfluence["+b+"]",m,p))}c=d.length*a}else{const d=".bones["+t[u].name+"]";n(br,d+".position",f,"pos",s),n(gr,d+".quaternion",f,"rot",s),n(br,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Xy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mr;case"vector":case"vector2":case"vector3":case"vector4":return br;case"color":return $p;case"quaternion":return gr;case"bool":case"boolean":return wr;case"string":return Sr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function qy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Xy(i.type);if(i.times===void 0){const t=[],n=[];Kp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Yy{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const Ky=new Yy;class Ar{constructor(e){this.manager=e!==void 0?e:Ky,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ar.DEFAULT_MATERIAL_NAME="__DEFAULT";const li={};class $y extends Error{constructor(e,t){super(e),this.response=t}}class Jp extends Ar{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Wi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(li[e]!==void 0){li[e].push({onLoad:t,onProgress:n,onError:s});return}li[e]=[],li[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=li[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let b=0;const m=new ReadableStream({start(p){x();function x(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{b+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let M=0,S=h.length;M<S;M++){const T=h[M];T.onProgress&&T.onProgress(A)}p.enqueue(_),x()}},v=>{p.error(v)})}}});return new Response(m)}else throw new $y(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Wi.add(e,l);const h=li[e];delete li[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=li[e];if(h===void 0)throw this.manager.itemError(e),l;delete li[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Jy extends Ar{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Wi.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=pa("img");function c(){h(),Wi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Zy extends Ar{constructor(e){super(e)}load(e,t,n,s){const r=new zt,a=new Jy(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class lc extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Qy extends lc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Jc=new Je,Bf=new D,zf=new D;class su{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qh,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bf),zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zf),t.updateMatrixWorld(),Jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class eM extends su{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class tM extends lc{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new eM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Gf=new Je,Vr=new D,Zc=new D;class nM extends su{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vr),Zc.copy(n.position),Zc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zc),n.updateMatrixWorld(),s.makeTranslation(-Vr.x,-Vr.y,-Vr.z),Gf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf)}}class iM extends lc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class sM extends su{constructor(){super(new sc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zp extends lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new sM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sa{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class rM extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class aM extends Ar{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Wi.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Wi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Wi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Wi.add(e,c),r.manager.itemStart(e)}}class oM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Hf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Hf(){return performance.now()}const ru="\\[\\]\\.:\\/",cM=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",lM="[^"+ru.replace("\\.","")+"]",hM=/((?:WC+[\/:])*)/.source.replace("WC",au),uM=/(WCOD+)?/.source.replace("WCOD",lM),fM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),dM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),pM=new RegExp("^"+hM+uM+fM+dM+"$"),mM=["material","materials","bones","map"];class gM{constructor(e,t,n){const s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Mt{constructor(e,t,n){this.path=t,this.parsedPath=n||Mt.parseTrackName(t),this.node=Mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Mt.Composite(e,t,n):new Mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cM,"")}static parseTrackName(e){const t=pM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);mM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mt.Composite=gM;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Vf=new Je;class bM{constructor(e,t,n=0,s=1/0){this.ray=new Ra(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(e,t=!0,n=[]){return bh(e,this,n,t),n.sort(Wf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bh(e[s],this,n,t);return n.sort(Wf),n}}function Wf(i,e){return i.distance-e.distance}function bh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)bh(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fh);function vM(i,e=45){if(i.length<3)return i;const t=[i[0]];for(let n=1;n<i.length-1;n++){const[s,r,a]=[i[n-1],i[n],i[n+1]],o=Math.hypot(r[0]-s[0],r[1]-s[1]),c=Math.hypot(a[0]-r[0],a[1]-r[1]);if(o<.5||c<.5){t.push(r);continue}const l=[(r[0]-s[0])/o,(r[1]-s[1])/o],h=[(a[0]-r[0])/c,(a[1]-r[1])/c],u=Math.acos(Math.max(-1,Math.min(1,l[0]*h[0]+l[1]*h[1])));if(u<4*Math.PI/180){t.push(r);continue}const f=Math.min(e*Math.tan(u/2),.45*o,.45*c),d=[r[0]-l[0]*f,r[1]-l[1]*f],g=[r[0]+h[0]*f,r[1]+h[1]*f],b=Math.max(3,Math.ceil(u/(6*Math.PI/180)));for(let m=0;m<=b;m++){const p=m/b,x=(1-p)**2,v=2*p*(1-p),_=p*p;t.push([x*d[0]+v*r[0]+_*g[0],x*d[1]+v*r[1]+_*g[1]])}}return t.push(i[i.length-1]),t}function $n(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Qe;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=jf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][f]);const g=jf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function jf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new ot(a,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const b=h.getComponent(f,g);o.setComponent(f+u,g,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Xf(i,e){if(e===mg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===oh||e===xp){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===oh)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const xM=`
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
`,ji={slabAngle:{value:0},night:{value:0},snow:{value:0},wet:{value:0}};function di(i,e,t={}){const n={grass:.95,concrete:.85,asphalt:.9,paint:.7,building:.8,rubber:.9}[i],s=new wt({color:e,roughness:n,metalness:0,...t});return s.onBeforeCompile=r=>{r.uniforms.slabAngle=ji.slabAngle,r.uniforms.night=ji.night,r.uniforms.snow=ji.snow,r.uniforms.wet=ji.wet,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vNw;`+(i==="paint"?`
attribute vec2 across; varying vec2 vAcross;`:"")).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vW = (modelMatrix * vec4(transformed,1.0)).xyz;
#ifdef USE_INSTANCING
vW = (modelMatrix * instanceMatrix * vec4(transformed,1.0)).xyz;
#endif
vNw = normalize(mat3(modelMatrix) * objectNormal);`+(i==="paint"?`
vAcross = across;`:"")),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vNw; uniform float slabAngle; uniform float night; uniform float snow; uniform float wet;${i==="paint"?" varying vec2 vAcross;":""}
${xM}`).replace("#include <color_fragment>",`#include <color_fragment>
${_M(i)}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${i==="building"?yM:""}`)},s.customProgramCacheKey=()=>i+(t.polygonOffset?"o":""),s}function _M(i){const e=`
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
          // The app's bayDoors (front wall only): up to six 4 m doors 4.5 m tall, 1.4 m apart, centred; red (D444: MSP's, from the owner's video), and a
          // row of windows across each (55–75% of the door's height), lit at night.
          if (vWall.z > 0.5) {
            float L = vWall.y, n = min(floor((L - 1.4)/5.4), 6.0), s = vWall.x - (L - n*5.4 + 1.4)*0.5;
            float door = aaPeriodic(s/5.4, 0.0, 4.0/5.4) * aaBand(s, 0.0, n*5.4 - 1.4) * aaBand(y, -1.0, 4.5);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.477, 0.025, 0.02), door);   // sRGB (0.72, 0.17, 0.15)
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
      }`}}const yM=`
  totalEmissiveRadiance += night * (max(bLit, 0.0) * vec3(1.0, 0.787, 0.479) * 0.45 + max(-bLit, 0.0) * vec3(0.71, 0.79, 1.0) * 0.3);`,MM=`
float bays(float s, float L, float bayM){ float bw = L / max(floor(L/bayM), 1.0), c = min(0.8/L, 0.2)*0.5*L/bw;
  return aaPeriodic(s/bw, c, 1.0 - c); }
float litShare(float s, float L, float bayM, float share, float row){ float bw = L / max(floor(L/bayM), 1.0);
  return mix(share, step(1.0 - share, h21(vec2(floor(s/bw) + 37.0*row, L*0.37 + vBaseY))), clamp(2.0 - 5.0*fwidth(s/bw), 0.0, 1.0)); }
`;function Qp(){const i=di("building",16777215,{vertexColors:!0}),e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e(t,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 bldA; attribute vec3 bldW; varying float vBaseY; varying float vTopY; varying float vKind; varying float vPlain; varying vec3 vWall;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBaseY = bldA.x; vTopY = bldA.y; vKind = bldA.z; vPlain = bldA.w; vWall = bldW;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vBaseY; varying float vTopY; varying float vKind; varying float vPlain; varying vec3 vWall; float bGlass, bLit, bMetal;`).replace("void main() {",MM+`
void main() {`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(roughnessFactor, 0.5, bMetal), 0.22, bGlass);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(mix(metalnessFactor, 0.35, bMetal), 0.0, bGlass);`)},i.customProgramCacheKey=()=>"building6",i}function Jn(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.8)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new Ci(i);return n.colorSpace=gt,n}const is=(i,e,t)=>Math.min(Math.max((i-e)/(t-e),0),1);function wM(i){const[e,t,n]=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).format(i).split("-").map(Number);return Math.round((Date.UTC(e,t-1,n)-Date.UTC(e,0,1))/864e5)}function SM(i){const e=wM(i),t=is(e,115,140)*(1-is(e,285,305)),n=is(e,265,285),s=is(e,110,135)*(1-is(e,278,319)),r=is(e,115,135)*(1-is(e,145,170));return{leaf:t,autumn:n,grass:s,fresh:r}}const jo=new URLSearchParams(location.search),qf=SM(jo.get("season")?new Date(`${jo.get("season")}T12:00:00-06:00`):new Date),AM=jo.get("snow")!=null?Number(jo.get("snow")):void 0;function EM(i){const e=i.paths;i.footpaths=e.filter(t=>!t.rgb).map(t=>({w:t.w,pts:t.pts})),i.paths=e.filter(t=>!!t.rgb)}function TM(i){const e=new Float32Array(i,0,2),t=e[0],n=e[1];return{r:new Float32Array(i,8,t),naz:n,dm:new Int16Array(i,8+4*t,t*n)}}function RM(i,e,t){const n=Math.hypot(e,t),s=i.r,r=s.length;let a=0,o=0;if(n>=s[r-1])a=r-2,o=1;else if(n>s[0]){let d=0,g=r-1;for(;g-d>1;){const b=d+g>>1;s[b]<=n?d=b:g=b}a=d,o=(n-s[d])/(s[d+1]-s[d])}const c=(Math.atan2(e,t)/(2*Math.PI)+1)%1*i.naz,l=Math.floor(c)%i.naz,h=(l+1)%i.naz,u=c-Math.floor(c),f=(d,g)=>i.dm[d*i.naz+g]/10;return(f(a,l)*(1-u)+f(a,h)*u)*(1-o)+(f(a+1,l)*(1-u)+f(a+1,h)*u)*o}const Qc=i=>i*i/(2*6371e3)*.87;function At(i,e,t){const n=i.ground,s=(e-n.x0)/n.cell,r=(t-n.y0)/n.cell,a=i.far?RM(i.far,e,t):0;if(s<0||r<0||s>=n.w-1||r>=n.h-1)return a;const o=Math.floor(s),c=Math.floor(r),l=s-o,h=r-c,u=(g,b)=>n.dm[b*n.w+g]/10,f=(u(o,c)*(1-l)+u(o+1,c)*l)*(1-h)+(u(o,c+1)*(1-l)+u(o+1,c+1)*l)*h,d=Math.min(s,r,n.w-1-s,n.h-1-r)/5;return d>=1?f:a+(f-a)*d*d*(3-2*d)}const Do=-.9,ss={apron:-.7,taxi:-.6,road:-.5,paint:-.4};function mo(i,e){if(i.renderOrder=e,e>Do)for(const t of[].concat(i.material??[]))t.depthTest=!1;return i}function CM(i){if(i.graded)return;i.graded=!0;const e=i.ground,t=e.dm.slice(),n=(h,u)=>t[u*e.w+h]/10,s=(h,u)=>{const f=Math.min(Math.max((h-e.x0)/e.cell,0),e.w-1.001),d=Math.min(Math.max((u-e.y0)/e.cell,0),e.h-1.001),g=Math.floor(f),b=Math.floor(d),m=f-g,p=d-b;return(n(g,b)*(1-m)+n(g+1,b)*m)*(1-p)+(n(g,b+1)*(1-m)+n(g+1,b+1)*m)*p},r=new Float64Array(e.w*e.h).fill(1/0),a=new Float64Array(e.w*e.h),o=new Float64Array(e.w*e.h),c=12,l=12;for(const h of[...i.roads,...i.routes]){const u=nm(h.pts,3),f=u.map(([v,_])=>s(v,_)),d=[0];for(let v=1;v<u.length;v++)d.push(d[v-1]+Math.hypot(u[v][0]-u[v-1][0],u[v][1]-u[v-1][1]));const g=f.map((v,_)=>{let A=0,M=0;for(let S=_;S>=0&&d[_]-d[S]<=l;S--)A+=f[S],M++;for(let S=_+1;S<u.length&&d[S]-d[_]<=l;S++)A+=f[S],M++;return A/M}),b=em(h)/2+e.cell,m=b+c,p=u.map(([v,_],A)=>{const M=u[Math.max(0,A-1)],S=u[Math.min(u.length-1,A+1)],T=Math.hypot(S[0]-M[0],S[1]-M[1])||1,w=-(S[1]-M[1])/T*(b+c/2),y=(S[0]-M[0])/T*(b+c/2),L=Math.max(0,Math.min(1,((s(v+w,_+y)+s(v-w,_-y))/2-g[A]-1.5)/1.5));return L*L*(3-2*L)}),x=p.map((v,_)=>{let A=0;for(let M=0;M<u.length;M++)Math.abs(d[M]-d[_])<=l&&(A=Math.max(A,p[M]));return A});for(let v=1;v<u.length;v++){const[_,A]=u[v-1],[M,S]=u[v],T=M-_,w=S-A,y=T*T+w*w||1,L=Math.max(0,Math.floor((Math.min(_,M)-m-e.x0)/e.cell)),U=Math.min(e.w-1,Math.ceil((Math.max(_,M)+m-e.x0)/e.cell)),O=Math.max(0,Math.floor((Math.min(A,S)-m-e.y0)/e.cell)),V=Math.min(e.h-1,Math.ceil((Math.max(A,S)+m-e.y0)/e.cell));for(let G=O;G<=V;G++)for(let z=L;z<=U;z++){const P=e.x0+z*e.cell,C=e.y0+G*e.cell,q=Math.max(0,Math.min(1,((P-_)*T+(C-A)*w)/y)),Q=Math.hypot(P-_-T*q,C-A-w*q),J=G*e.w+z;Q>=m||Q-b>=r[J]||(r[J]=Q-b,a[J]=g[v-1]+(g[v]-g[v-1])*q,o[J]=x[v-1]+(x[v]-x[v-1])*q)}}}for(let h=0;h<e.dm.length;h++)if(r[h]<c&&o[h]>0){const u=Math.max(0,r[h])/c,f=u*u*(3-2*u);e.dm[h]=t[h]-o[h]*Math.max(0,t[h]-(a[h]*(1-f)+t[h]/10*f)*10)}}const vh=(i,e,t,n=0)=>new D(e,At(i,e,t)+n,-t);function pi(i,e,t,n,s=0,r=6){const a=[],o=[],c=[],l=nm(e,r);for(let u=0;u<l.length;u++){const f=l[Math.max(0,u-1)],d=l[Math.min(l.length-1,u+1)];let g=d[0]-f[0],b=d[1]-f[1];const m=Math.hypot(g,b)||1;g/=m,b/=m;let p=1;if(u>0&&u<l.length-1){const M=l[u][0]-f[0],S=l[u][1]-f[1],T=d[0]-l[u][0],w=d[1]-l[u][1],y=Math.hypot(M,S)||1,L=Math.hypot(T,w)||1,U=Math.acos(Math.max(-1,Math.min(1,(M*T+S*w)/y/L)))/2;p=Math.min(2,1/Math.max(Math.cos(U),.5))}const[x,v]=l[u],_=-b*s,A=g*s;for(const M of[1,-1]){const S=vh(i,x+_-b*t/2*p*M,v+A+g*t/2*p*M,n);a.push(S.x,S.y,S.z),c.push(t/2*M,t)}if(u>0){const M=u*2;o.push(M-2,M-1,M,M-1,M+1,M)}}const h=new Qe;return h.setAttribute("position",new We(a,3)),h.setIndex(o),h.computeVertexNormals(),h.setAttribute("across",new We(c,2)),h}const em=i=>i.w??(i.oneway?3.5*Math.max(1,i.lanes):3.5*Math.max(2,i.lanes))+1;function PM(i){const n=Math.cos(3*Math.PI/180),s=Math.cos(6*Math.PI/180),r=64,a=[],o=new Map;for(const x of i.buildings){if(x.kind!=="terminal")continue;const v=x.ring,_=v.length;let A=0;for(let M=0;M<_;M++)A+=v[M][0]*v[(M+1)%_][1]-v[(M+1)%_][0]*v[M][1];o.set(x,{at:new Array(_).fill(0),to:new Array(_).fill(0),run:new Array(_).fill(0),foot:v.map(([M,S])=>At(i,M,S))});for(let M=0;M<_;M++){const S=A<0,T=S?v[(M+1)%_]:v[M],w=S?v[M]:v[(M+1)%_],y=Math.hypot(w[0]-T[0],w[1]-T[1]);y>.2&&a.push({b:x,i:M,a:T,c:w,u:[(w[0]-T[0])/y,(w[1]-T[1])/y],len:y,flip:S})}}const c=(x,v)=>x[0]*v[0]+x[1]*v[1],l=(x,v)=>[x[0]-v[0],x[1]-v[1]],h=x=>{const v=Math.max(1.5,.5),_=[];for(let A=Math.floor((Math.min(x.a[0],x.c[0])-v)/r);A<=Math.floor((Math.max(x.a[0],x.c[0])+v)/r);A++)for(let M=Math.floor((Math.min(x.a[1],x.c[1])-v)/r);M<=Math.floor((Math.max(x.a[1],x.c[1])+v)/r);M++)_.push(A+","+M);return _},u=new Map;a.forEach((x,v)=>{for(const _ of h(x)){const A=u.get(_);A?A.push(v):u.set(_,[v])}});const f=(x,v)=>{const _=[-x.u[1],x.u[0]];if(c(x.u,v.u)<=n||Math.abs(c(l(v.a,x.a),_))>=1.5||Math.abs(c(l(v.c,x.a),_))>=1.5)return null;const A=Math.max(c(l(v.a,x.a),x.u),0),M=Math.min(c(l(v.c,x.a),x.u),x.len);return M>A-.5?[x.a[0]+x.u[0]*(A+M)/2,x.a[1]+x.u[1]*(A+M)/2]:null},d=[],g=new Array(a.length).fill(-1),b=(x,v)=>{const _=d[g[x]];return _.from+c(l(v,_.at),_.u)},m=[],p=x=>{const v=[x];for(;v.length;){const _=v.pop();for(const A of h(a[_]))for(const M of u.get(A)??[]){if(g[M]>=0)continue;const S=f(a[_],a[M])??f(a[M],a[_]);S&&(c(a[M].u,d[g[_]].u)>s?(g[M]=g[_],v.push(M)):m.push([M,_,S]))}}};for(const x of a.map((v,_)=>_).sort((v,_)=>a[_].len-a[v].len))if(!(g[x]>=0))for(d.push({from:0,at:[0,0],u:a[x].u}),g[x]=d.length-1,p(x);m.length;){const[v,_,A]=m.shift();g[v]>=0||(d.push({from:b(_,A),at:A,u:a[v].u}),g[v]=d.length-1,p(v))}return a.forEach((x,v)=>{const _=o.get(x.b),A=b(v,x.a),M=b(v,x.c);_.at[x.i]=x.flip?M:A,_.to[x.i]=x.flip?A:M,_.run[x.i]=g[v]}),o}function LM(i,e,t,n,s=-1,r){let a=0;for(let A=0;A<i.length;A++){const[M,S]=i[A],[T,w]=i[(A+1)%i.length];a+=M*w-T*S}const o=a>0,c=[],l=[];for(let A=0;A<i.length;A++){const[M,S]=i[A],[T,w]=i[(A+1)%i.length],y=Math.hypot(T-M,w-S);if(y<.01)continue;const L=(w-S)/y*(o?1:-1),U=-(T-M)/y*(o?1:-1);if(n((M+T)/2+L*.3,(S+w)/2+U*.3,i[A],i[(A+1)%i.length]))continue;const O=[M,e,-S],V=[T,e,-w],G=[T,e+t,-w],z=[M,e+t,-S];o?c.push(...O,...V,...G,...O,...G,...z):c.push(...O,...G,...V,...O,...z,...G);const P=A===s?1:0;if(r){const C=(A+1)%i.length,q=[r.at[A],r.foot[A],r.run[A]],Q=[r.to[A],r.foot[C],r.run[A]];for(const J of o?[q,Q,Q,q,Q,q]:[q,Q,Q,q,q,Q])l.push(...J)}else for(const C of o?[0,y,y,0,y,0]:[0,y,y,0,0,y])l.push(C,y,P)}const h=new pr(new Si(i.map(([A,M])=>new ie(A,M)))).rotateX(-Math.PI/2).translate(0,e+t,0),u=(h.index?h.toNonIndexed():h).getAttribute("position");let f=0,d=0;for(let A=0;A<i.length;A++){const[M,S]=i[A],[T,w]=i[(A+1)%i.length],y=Math.hypot(T-M,w-S);y>d&&(d=y,f=A)}const[g,b]=i[f],[m,p]=i[(f+1)%i.length],x=Math.atan2(p-b,m-g),v=-Math.sin(x)*g+Math.cos(x)*b;for(let A=0;A<u.count;A++)c.push(u.getX(A),u.getY(A),u.getZ(A)),l.push(x,v,-1);const _=new Qe;return _.setAttribute("position",new We(c,3)),_.computeVertexNormals(),_.setAttribute("bldW",new We(l,3)),_}const IM=i=>i.rgb[0]>.8&&i.rgb[2]<.4,tm=23;function DM(i,e){const t=(i.index?i.toNonIndexed():i).getAttribute("position"),n=[],s=[];for(let a=0;a<t.count;a+=3)s.push([0,1,2].flatMap(o=>[t.getX(a+o),t.getY(a+o),t.getZ(a+o)]));for(;s.length;){const a=s.pop(),o=[a.slice(0,3),a.slice(3,6),a.slice(6,9)],c=[0,1,2].map(g=>Math.hypot(o[g][0]-o[(g+1)%3][0],o[g][2]-o[(g+1)%3][2])),l=c.indexOf(Math.max(...c));if(c[l]<=e){n.push(...a);continue}const h=o[l],u=o[(l+1)%3],f=o[(l+2)%3],d=[(h[0]+u[0])/2,(h[1]+u[1])/2,(h[2]+u[2])/2];s.push([...h,...d,...f],[...d,...u,...f])}const r=new Qe;return r.setAttribute("position",new We(n,3)),r}function NM(i,e){const t=[];for(const r of i.runways)t.push([r.pts[0][0],r.pts[0][1],r.pts[1][0],r.pts[1][1],r.w/2+e]);for(const r of i.paths)if(r.rgb[0]<.8)for(let a=1;a<r.pts.length;a++)t.push([r.pts[a-1][0],r.pts[a-1][1],r.pts[a][0],r.pts[a][1],r.w/2+e]);for(const r of i.paths)if(IM(r))for(let a=1;a<r.pts.length;a++)t.push([r.pts[a-1][0],r.pts[a-1][1],r.pts[a][0],r.pts[a][1],tm/2+e]);const n=i.areas.filter(r=>!(r.rgb[1]-r.rgb[0]>.03)).map(r=>r.ring),s=(r,a,o)=>{let c=!1;for(let l=0,h=o.length-1;l<o.length;h=l++)o[l][1]>a!=o[h][1]>a&&r<(o[h][0]-o[l][0])*(a-o[l][1])/(o[h][1]-o[l][1])+o[l][0]&&(c=!c);return c};return(r,a)=>{for(const[o,c,l,h,u]of t){const f=l-o,d=h-c,g=f*f+d*d||1,b=Math.max(0,Math.min(1,((r-o)*f+(a-c)*d)/g));if(Math.hypot(r-o-f*b,a-c-d*b)<u)return!0}return n.some(o=>s(r,a,o))}}function nm(i,e){const t=[i[0]];for(let n=1;n<i.length;n++){const[s,r]=i[n-1],[a,o]=i[n],c=Math.max(1,Math.ceil(Math.hypot(a-s,o-r)/e));for(let l=1;l<=c;l++)t.push([s+(a-s)*l/c,r+(o-r)*l/c])}return t}function Hs(i,e,t,n,s,r,a,o){const c=Math.hypot(t[0]-e[0],t[1]-e[1]),l=(t[0]-e[0])/c,h=(t[1]-e[1])/c,u=f=>[e[0]+l*f-h*s,e[1]+h*f+l*s];return pi(i,[u(n),u(n+r)],a,o)}const qn=i=>i.length?$n(i.map(e=>e.index?e.toNonIndexed():e)):new Qe;function UM(i){CM(i);const e=new Et,t=[],n=[],s=[],r=new Me(.53,.45,.3).lerp(new Me(.36,.42,.25),qf.grass);di("grass",r);const a=di("grass",r,{polygonOffset:!0,polygonOffsetFactor:6,polygonOffsetUnits:6}),o=di("concrete",new Me(.66,.66,.63),{roughness:.62}),c=di("asphalt",new Me(.2,.2,.21)),l=di("paint",new Me(.9,.7,.15),{polygonOffset:!0,polygonOffsetFactor:-2}),h=di("paint",new Me(.93,.93,.9),{polygonOffset:!0,polygonOffsetFactor:-2}),u=[...i.runways].sort((F,he)=>Math.hypot(he.pts[1][0]-he.pts[0][0],he.pts[1][1]-he.pts[0][1])-Math.hypot(F.pts[1][0]-F.pts[0][0],F.pts[1][1]-F.pts[0][1]))[0];u&&(ji.slabAngle.value=Math.atan2(u.pts[1][1]-u.pts[0][1],u.pts[1][0]-u.pts[0][0]));const f=i.ground,d=f.cell,g=f.x0+d,b=f.x0+(f.w-1)*f.cell-d,m=f.y0+d,p=f.y0+(f.h-1)*f.cell-d;let x;if(i.far){const F=i.far,he=[...F.r,4e4],ve=[],Ge=[],ze=[];he.forEach((Ye,E)=>{for(let k=0;k<F.naz;k++){const H=k/F.naz*2*Math.PI,j=Ye*Math.sin(H),B=Ye*Math.cos(H),re=j>g&&j<b&&B>m&&B<p;ze.push(re);const de=(E<F.r.length?F.dm[E*F.naz+k]/10:F.dm[(F.r.length-1)*F.naz+k]/10)-Qc(Ye)-(re?1:.05);ve.push(j,de,-B)}});for(let Ye=0;Ye+1<he.length;Ye++)for(let E=0;E<F.naz;E++){const k=Ye*F.naz+E,H=Ye*F.naz+(E+1)%F.naz,j=k+F.naz,B=H+F.naz;ze[k]&&ze[H]&&ze[j]||Ge.push(k,j,H),ze[H]&&ze[j]&&ze[B]||Ge.push(H,j,B)}const Ke=new Qe;Ke.setAttribute("position",new We(ve,3)),Ke.setIndex(Ge),Ke.computeVertexNormals(),x=new $e(Ke,a)}else{const F=new Si;F.absarc(0,0,4e4,0,Math.PI*2,!1),F.holes.push(new ph([new ie(g,m),new ie(g,p),new ie(b,p),new ie(b,m)])),x=new $e(new pr(F,64).rotateX(-Math.PI/2),a),x.position.y=-.3}x.receiveShadow=!0,e.add(mo(x,Do));const v=i.ground,_=new Ri((v.w-1)*v.cell,(v.h-1)*v.cell,v.w-1,v.h-1);_.rotateX(-Math.PI/2);const A=_.attributes.position,M=NM(i,v.cell);for(let F=0;F<A.count;F++){const he=A.getX(F)+v.x0+(v.w-1)*v.cell/2,ve=A.getZ(F)-v.y0-(v.h-1)*v.cell/2;A.setXYZ(F,he,At(i,he,-ve)-(M(he,-ve)?.6:.05),ve)}_.computeVertexNormals();const S=new $e(_,a);S.receiveShadow=!0,e.add(mo(S,Do));const T=[],w=[];for(const F of i.areas){const he=new pr(new Si(F.ring.map(([Ke,Ye])=>new ie(Ke,Ye)))).rotateX(-Math.PI/2),ve=DM(he,F.rgb[1]-F.rgb[0]>.03?16:8),Ge=ve.attributes.position,ze=F.rgb[1]-F.rgb[0]>.03;for(let Ke=0;Ke<Ge.count;Ke++)Ge.setY(Ke,At(i,Ge.getX(Ke),-Ge.getZ(Ke))+(ze?.01:.08));ve.computeVertexNormals(),(F.rgb[1]-F.rgb[0]>.03?w:T).push(ve)}const y=di("grass",r,{polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3});for(const[F,he]of[[T,o],[w,y]]){const ve=new $e(qn(F),he);if(ve.receiveShadow=!0,e.add(mo(ve,he===o?ss.apron:Do)),he===o){const Ge=ve.geometry.getAttribute("normal");for(let ze=0;ze<Ge.count;ze++)Ge.setXYZ(ze,0,1,0)}}const L=[],U=[],O=[],V=[];for(const F of i.paths){const he=F.rgb[0]>.8&&F.rgb[2]<.4,ve=F.rgb[0]>.9&&F.rgb[2]>.8,Ge=ve?F.pts:vM(F.pts);he?(U.push(pi(i,Ge,Math.max(.3,F.w),.12)),L.push(pi(i,Ge,tm,.055))):ve?O.push(pi(i,Ge,Math.max(.3,F.w),.12)):(L.push(pi(i,F.pts,F.w,.06)),L.push(pi(i,Ge,F.w,.06)))}const G=[];for(const F of[...i.roads,...i.routes])(F.traced?G:V).push(pi(i,F.pts,em(F),.3,0,3));for(const F of i.footpaths??[])F.pts.some(([he,ve])=>Math.hypot(he,ve)<250)&&V.push(pi(i,F.pts,F.w,.3,0,3));const z=[],P=[];for(const F of i.runways){const[he,ve]=F.pts,Ge=Math.hypot(ve[0]-he[0],ve[1]-he[1]),ze=F.w;z.push(pi(i,F.pts,ze,.1));for(const Ke of[[he,ve],[ve,he]]){const[Ye,E]=Ke;P.push(Hs(i,Ye,E,250,0,700,ze*.45,.11));for(let k=0;k<8;k++)for(const H of[1,-1])O.push(Hs(i,Ye,E,6,H*(3+k*3.4),45,1.8,.13));for(const k of[1,-1])O.push(Hs(i,Ye,E,400,k*9.5,50,9,.13));for(const k of[150,300,550,700])for(const H of[1,-1])for(let j=0;j<(k<400?3:2);j++)O.push(Hs(i,Ye,E,k,H*(6+j*2.6),22.5,1.8,.13))}for(const Ke of[1,-1])O.push(Hs(i,he,ve,0,Ke*(ze/2-1.5),Ge,.9,.13));for(let Ke=70;Ke<Ge-70;Ke+=60)O.push(Hs(i,he,ve,Ke,0,36,.9,.13))}const C=(F,he,ve)=>{const Ge=new $e(qn(F),he);return Ge.receiveShadow=!0,e.add(ve==null?Ge:mo(Ge,ve)),Ge},q=F=>{const he=F.geometry.getAttribute("normal");for(let ve=0;ve<he.count;ve++)he.setXYZ(ve,0,1,0);he.needsUpdate=!0};q(C(L,o,ss.taxi)),q(C(z,o,ss.taxi)),C(V,c,ss.road),G.length&&C(G,o,ss.road),C(U,l,ss.paint),C(O,h,ss.paint),C(P,di("rubber",new Me(.12,.12,.12),{transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));const Q={terminal:1,hangar:2,garage:3,office:4,firehouse:5,canopy:6},J={1:[.8,.81,.83],2:[.78,.79,.8],3:[.67,.67,.65],4:[.77,.75,.71],5:[.32,.32,.31],6:[.75,.76,.78]},xe=[[.78,.77,.74],[.7,.72,.74],[.82,.8,.75],[.64,.66,.68]],ue=[],X=[],se=i.buildings.map(F=>[Math.min(...F.ring.map(he=>he[0])),Math.max(...F.ring.map(he=>he[0])),Math.min(...F.ring.map(he=>he[1])),Math.max(...F.ring.map(he=>he[1]))]),$=(F,he,ve)=>i.buildings.some((Ge,ze)=>{if(Ge===ve||Ge.h<ve.h-.3)return!1;const[Ke,Ye,E,k]=se[ze];if(F<Ke||F>Ye||he<E||he>k)return!1;let H=!1;const j=Ge.ring;for(let B=0,re=j.length-1;B<j.length;re=B++)j[B][1]>he!=j[re][1]>he&&F<(j[re][0]-j[B][0])*(he-j[B][1])/(j[re][1]-j[B][1])+j[B][0]&&(H=!H);return H}),Z=i.buildings.flatMap((F,he)=>F.ring.map((ve,Ge)=>({a:ve,b:F.ring[(Ge+1)%F.ring.length],h:F.h,bi:he}))),me=new Map(i.buildings.map((F,he)=>[F,he])),be=(F,he,ve)=>{const Ge=me.get(ve),ze=Math.hypot(he[0]-F[0],he[1]-F[1]);if(ze<.5)return!1;const Ke=(he[0]-F[0])/ze,Ye=(he[1]-F[1])/ze,E=(F[0]+he[0])/2,k=(F[1]+he[1])/2;return Z.some(H=>{if(H.bi===Ge||H.h<ve.h||H.h===ve.h&&H.bi>Ge)return!1;const j=Math.hypot(H.b[0]-H.a[0],H.b[1]-H.a[1]);if(j<.5)return!1;const B=(H.b[0]-H.a[0])/j,re=(H.b[1]-H.a[1])/j;if(Math.abs(Ke*re-Ye*B)>.03)return!1;const de=(E-H.a[0])*B+(k-H.a[1])*re;return Math.abs(-(E-H.a[0])*re+(k-H.a[1])*B)<.3&&de>-.5&&de<j+.5})},_e=PM(i);i.buildings.forEach(F=>{const he=Q[F.kind??""]??0,ve=Math.min(...F.ring.map(([re,de])=>At(i,re,de))),[Ge,ze]=F.ring.reduce((re,de)=>[re[0]+de[0]/F.ring.length,re[1]+de[1]/F.ring.length],[0,0]),Ke=ir(Math.abs(Math.round(Ge*7+ze*13))+11),Ye=he?J[he]:xe[Math.floor(Ke()*xe.length)],E=1+(Ke()*2-1)*.04,k=new Me().setRGB(Ye[0]*E,Ye[1]*E,Ye[2]*E,gt);let H=-1;if(he===2||he===5){let re=0;for(let ct=0;ct<F.ring.length;ct++){const[ht,Wt]=F.ring[ct],[pt,Ve]=F.ring[(ct+1)%F.ring.length],cn=Math.hypot(pt-ht,Ve-Wt),mt=(ht+pt)/2,Qt=(Wt+Ve)/2,ii=Math.hypot(mt,Qt);if(cn<.2||ii===0)continue;let jt=(Ve-Wt)/cn,jn=-(pt-ht)/cn;(mt-Ge)*jt+(Qt-ze)*jn<0&&(jt=-jt,jn=-jn);const St=cn*Math.max(-(jt*mt+jn*Qt)/ii,0);St>re&&(re=St,H=ct)}const[de,De]=F.ring[H]??[0,0],[Fe,je]=F.ring[(H+1)%F.ring.length]??[0,0],Xe=Math.hypot(Fe-de,je-De);let ke=(je-De)/Xe,rt=-(Fe-de)/Xe;if(((de+Fe)/2-Ge)*ke+((De+je)/2-ze)*rt<0&&(ke=-ke,rt=-rt),he===2&&H>=0&&Xe>25)for(let ct=0;ct<=Math.floor(.8*Xe/12);ct++){const ht=.1+Math.min(ct*12,.8*Xe)/Xe;X.push(de+(Fe-de)*ht+ke*.5,ve+F.h*.72,-(De+(je-De)*ht+rt*.5))}}const j=new Si(F.ring.map(([re,de])=>new ie(re,de))),B=[];if(he===6){B.push(new Ca(j,{depth:.4,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,ve+F.h-.4,0));for(const[re,de]of F.ring)B.push(new fn(.3,F.h-.4,.3).translate(re,ve+(F.h-.4)/2,-de))}else B.push(LM(F.ring,ve,F.h,(re,de,De,Fe)=>$(re,de,F)||be(De,Fe,F),H,_e.get(F)));for(const re of B){const de=re.index?re.toNonIndexed():re,De=de.attributes.position.count,Fe=[],je=[];for(let Xe=0;Xe<De;Xe++)Fe.push(k.r,k.g,k.b),je.push(ve,ve+F.h,he,F.plain?1:0);de.setAttribute("color",new We(Fe,3)),de.setAttribute("bldA",new We(je,4)),de.getAttribute("bldW")||de.setAttribute("bldW",new We(new Array(De*3).fill(0),3)),de.deleteAttribute("uv"),ue.push(de)}});const Pe=new $e(qn(ue),Qp());Pe.castShadow=Pe.receiveShadow=!0,e.add(Pe),n.push(Pe);const K=[],oe=[];for(const F of i.bridges??[]){for(let H=1;H<F.pts.length;H++){const[j,B]=F.pts[H-1],[re,de]=F.pts[H],De=Math.hypot(re-j,de-B);if(De<.5)continue;const Fe=Math.atan2(de-B,re-j),je=(j+re)/2,Xe=(B+de)/2,ke=At(i,je,Xe);K.push(new fn(De,2.9,2.8).rotateY(Fe).translate(je,ke+3.6+1.45,-Xe)),oe.push(new fn(De*.96,.9,3).rotateY(Fe).translate(je,ke+3.6+1.7,-Xe))}const[he,ve]=F.pts[F.pts.length-1],[Ge,ze]=F.pts[Math.max(0,F.pts.length-2)],Ke=Math.hypot(he-Ge,ve-ze)||1,Ye=he-(he-Ge)/Ke*5,E=ve-(ve-ze)/Ke*5,k=At(i,Ye,E);K.push(new fn(.9,3.6,.9).translate(Ye,k+1.8,-E))}const N=new wt({color:new Me().setRGB(.62,.64,.66,gt),roughness:.55,metalness:.3}),Ce=new $e(qn(K),N);Ce.castShadow=Ce.receiveShadow=!0,e.add(Ce),n.push(Ce);const fe=new wt({color:new Me().setRGB(.3,.34,.4,gt),roughness:.08,metalness:0,emissive:new Me(1,.85,.6),emissiveIntensity:0});fe.userData.nightGlow=.35,e.add(new $e(qn(oe),fe)),s.push(fe);for(const F of i.barriers??[]){const he=new $e(FM(i,F.pts,F.h),new wt({color:10132896,metalness:.6,roughness:.5,alphaMap:OM(),transparent:!0,side:Zt,depthWrite:!1}));he.name="fence",e.add(he)}const we=qf,ge=1-we.leaf,Oe=[.72,.5,.25].map(F=>new wt({vertexColors:!0,roughness:.95,alphaHash:ge>.02,opacity:1-F*ge})),Re=new wt({vertexColors:!0,roughness:.95}),I=new wt({vertexColors:!0,roughness:.95}),R=[[.85,.62,.12],[.86,.42,.1],[.72,.2,.1],[.55,.38,.16],[.78,.7,.2]],Y=[.24,.2,.17],ae=600,pe=F=>Math.hypot(F.x,F.y)<90?0:Math.hypot(F.x,F.y)<ae?1:2,ce=F=>i.trees[F].conifer===!0,Be=[0,1,2].map(F=>{const he=F<2?2:0;return{wood:BM(he),crown:zM(he),spruce:GM(he)}}),Se=[0,1,2].map(F=>({wood:0,spruce:0,n:0})),te=F=>!!i.farTrees&&pe(F)===2;i.trees.forEach((F,he)=>{if(te(F))return;const ve=Se[pe(F)];ce(he)?ve.spruce++:ve.wood++});const Ue=[0,1,2].map(F=>({wood:new bi(Be[F].wood,Re,Math.max(1,Se[F].wood)),crown:new bi(Be[F].crown,Oe[F],Math.max(1,Se[F].wood)),spruce:new bi(Be[F].spruce,I,Math.max(1,Se[F].spruce)),iw:0,is:0})),ee=new Je,ye=new pn,Le=new Me,He=ir(7),Ae=new Me,it=new Me,Ze=new Me(...Y);i.trees.forEach((F,he)=>{if(te(F))return;const ve=At(i,F.x,F.y)-Qc(Math.hypot(F.x,F.y)),Ge=F.h/10,ze=Ue[pe(F)];ye.setFromAxisAngle(new D(0,1,0),He()*Math.PI*2);const Ke=He(),Ye=He(),E=He();if(ce(he)){ee.compose(new D(F.x,ve,-F.y),ye,new D(Ge*.9,Ge,Ge*.9)),Le.setRGB(.85+.25*Ke,.9+.2*Ye,.85+.2*Ke),ze.spruce.setMatrixAt(ze.is,ee),ze.spruce.setColorAt(ze.is++,Le);return}ee.compose(new D(F.x,ve,-F.y),ye,new D(Ge*(F.crownM/F.h)*1.6,Ge,Ge*(F.crownM/F.h)*1.6)),Ae.setRGB((.28+.06*Ke)*(1+.25*we.fresh),(.42+.08*Ye)*(1+.3*we.fresh),.17+.05*Ke);const k=R[Math.floor(E*R.length)];it.setRGB(k[0]*(.85+.3*Ke),k[1]*(.85+.3*Ye),k[2]),Le.copy(Ae).lerp(it,we.autumn*(.7+.3*Ye)).lerp(Ze,ge),ze.crown.setMatrixAt(ze.iw,ee),ze.crown.setColorAt(ze.iw,Le),Le.setRGB(.9+.2*Ke,.9+.2*Ke,.9+.2*Ke),ze.wood.setMatrixAt(ze.iw,ee),ze.wood.setColorAt(ze.iw++,Le)});const dt=new Et;if(Ue.forEach((F,he)=>{F.wood.count=F.crown.count=F.iw,F.spruce.count=F.is;for(const ve of[F.wood,F.crown,F.spruce])ve.receiveShadow=!0,ve.castShadow=he<2&&!(ve===F.crown&&ge>.5),ve.userData.minorCaster=ve.castShadow,(he===0?dt:e).add(ve),ve.castShadow&&n.push(ve)}),e.add(dt),i.farTrees?.length){const F=[go(11),go(23),go(37),go(53)],he=new Ri(1,1).translate(0,.5,0),ve=he.attributes.normal;for(let Ye=0;Ye<ve.count;Ye++)ve.setXYZ(Ye,0,.6,.8);const Ge=F.map(Ye=>new wt({map:Ye,vertexColors:!1,roughness:1,side:Zt,alphaTest:ge>.02?0:.5,alphaHash:ge>.02,transparent:!1,opacity:1-.25*ge})),ze=36,Ke=Array.from({length:ze},()=>[[],[],[],[]]);i.farTrees.forEach((Ye,E)=>{const k=Math.floor((Math.atan2(Ye[0],Ye[1])/(2*Math.PI)+1)%1*ze)%ze;Ke[k][E%4].push(Ye)}),Ke.forEach((Ye,E)=>Ye.forEach((k,H)=>{if(!k.length)return;const j=new bi(he,Ge[H],k.length),B=ir(31+H+4*E);k.forEach(([re,de,De,Fe],je)=>{const Xe=B(),ke=B(),rt=B(),ct=At(i,re,de)-Qc(Math.hypot(re,de));ye.setFromAxisAngle(new D(0,1,0),Math.atan2(-re,de)),ee.compose(new D(re,ct,-de),ye,new D(Fe*1.25,De,1)),Ae.setRGB((.28+.06*Xe)*(1+.25*we.fresh),(.42+.08*ke)*(1+.3*we.fresh),.17+.05*Xe);const ht=R[Math.floor(rt*R.length)];it.setRGB(ht[0]*(.85+.3*Xe),ht[1]*(.85+.3*ke),ht[2]),Le.copy(Ae).lerp(it,we.autumn*(.7+.3*ke)).lerp(Ze,ge).multiplyScalar(.9+.2*rt),j.setMatrixAt(je,ee),j.setColorAt(je,Le)}),j.computeBoundingSphere(),j.name="woods",e.add(j)}))}const W=qn([new dn(.09,.12,1,6).translate(0,.5,0)]),Ee=new bi(W,new wt({color:9079950,metalness:.7,roughness:.4}),i.lamps.length),ne=Jn(),le=[];i.lamps.forEach(([F,he,ve],Ge)=>{const ze=At(i,F,he);ee.compose(new D(F,ze,-he),new pn,new D(1,ve,1)),Ee.setMatrixAt(Ge,ee),le.push(F,ze+ve,-he)}),Ee.castShadow=!0,Ee.userData.minorCaster=!0,e.add(Ee);const Te=(F,he,ve,Ge=!1)=>{const ze=new Sn(new Qe().setAttribute("position",new We(F,3)),new wn({color:he,size:ve,map:ne,sizeAttenuation:Ge,transparent:!0,blending:sn,depthWrite:!1}));return t.push(ze),e.add(ze),ze};Te(le,16763274,7),Te(X,16770744,4);const Ie=new Me().setRGB(.95,.33,.15,gt),et=new wt({color:Ie,roughness:.85,side:Zt,emissive:Ie,emissiveIntensity:0}),Ct=new wt({color:new Me().setRGB(.86,.45,.3,gt),roughness:.6}),Vt=new wt({color:new Me().setRGB(.78,.78,.76,gt),roughness:.9}),vt=new dn(.45,.2,3.7,14,1,!0).translate(0,-1.85,0),on=[];for(const F of i.furniture??[]){if(F.kind!=="windsock")continue;const he=At(i,F.x,F.y),ve=Math.max(F.h??6,4),Ge=new $e(new fn(.8,.3,.8),Vt);Ge.position.set(F.x,he+.15,-F.y);const ze=new $e(new dn(.06,.06,ve,8),Ct);ze.position.set(F.x,he+ve/2,-F.y);const Ke=new Rt;Ke.position.set(F.x,he+ve-.25,-F.y);const Ye=new $e(vt,et);Ke.add(Ye);for(const E of[ze,Ye])E.castShadow=!0,E.userData.minorCaster=!0;e.add(Ge,ze,Ke),on.push({pivot:Ke,phase:F.x})}const Dn=new D(0,-1,0),Pr=new D,Da=(F,he,ve,Ge)=>{et.emissiveIntensity=.6*Ge;for(const ze of on){const Ke=Math.min(he/15,1),Ye=.15+1.35*Ke+Math.sin(ve*1.7+ze.phase)*.06*Ke,E=((F??0)+180)*Math.PI/180+(F==null?0:Math.sin(ve*1.1)*.07*Ke);Pr.set(Math.sin(E)*Math.sin(Ye),-Math.cos(Ye),-Math.cos(E)*Math.sin(Ye)),ze.pivot.quaternion.setFromUnitVectors(Dn,Pr)}},Wn={1:{c:3104255,size:4,up:.35,pts:[]},2:{c:1965934,size:3,up:.1,pts:[]},3:{c:16770752,size:8,up:24,pts:[]}},Ms=[];for(const F of i.fieldLights){const he=Wn[F[2]];if(!he)continue;const ve=At(i,F[0],F[1]);he.pts.push(F[0],ve+he.up,-F[1]),F[2]===3&&Ms.push(new ac(55,24).rotateX(-Math.PI/2).translate(F[0],ve+.2,-F[1]))}for(const F of Object.values(Wn))Te(F.pts,F.c,F.size);const Na=Jn(),Lr=new $e(qn(Ms.map(kM)),new _n({map:Na,color:16767392,transparent:!0,opacity:.1,blending:sn,depthWrite:!1}));t.push(Lr),e.add(Lr);const $i=[];for(const F of i.runways){const[he,ve]=F.pts,Ge=Math.hypot(ve[0]-he[0],ve[1]-he[1]),ze=(ve[0]-he[0])/Ge,Ke=(ve[1]-he[1])/Ge;for(let Ye=0;Ye<=Ge;Ye+=60)for(const E of[1,-1]){const k=he[0]+ze*Ye-Ke*E*(F.w/2+1),H=he[1]+Ke*Ye+ze*E*(F.w/2+1);$i.push(k,At(i,k,H)+.4,-H)}}return Te($i,16774364,4),{group:e,nightOnly:t,casters:n,nightGlass:s,nearTrees:dt,aimSocks:Da}}function FM(i,e,t){const n=[],s=[],r=1.6666666666666667;let a=0;for(let c=1;c<e.length;c++){const l=vh(i,...e[c-1]),h=vh(i,...e[c]),u=a+l.distanceTo(h);n.push(l.x,l.y,l.z,h.x,h.y,h.z,h.x,h.y+t,h.z,l.x,l.y,l.z,h.x,h.y+t,h.z,l.x,l.y+t,l.z),s.push(a*r,0,u*r,0,u*r,t*r,a*r,0,u*r,t*r,a*r,t*r),a=u}const o=new Qe;return o.setAttribute("position",new We(n,3)),o.setAttribute("uv",new We(s,2)),o.computeVertexNormals(),o}function OM(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,128,128),e.strokeStyle="#888",e.lineWidth=.8;for(let n=-128;n<=256;n+=16)e.beginPath(),e.moveTo(n,0),e.lineTo(n+128,128),e.stroke(),e.beginPath(),e.moveTo(n,128),e.lineTo(n+128,0),e.stroke();const t=new Ci(i);return t.wrapS=t.wrapT=gs,t.anisotropy=8,t}function kM(i){const e=i.attributes.position,t=[];let n=0,s=0;for(let r=0;r<e.count;r++)n+=e.getX(r),s+=e.getZ(r);n/=e.count,s/=e.count;for(let r=0;r<e.count;r++)t.push(.5+(e.getX(r)-n)/110,.5+(e.getZ(r)-s)/110);return i.setAttribute("uv",new We(t,2)),i}function ir(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function go(i){const n=document.createElement("canvas");n.width=64,n.height=96;const s=n.getContext("2d"),r=ir(i);s.fillStyle="#6a6a6a",s.fillRect(64/2-2.5,96*.5,5,96*.5),s.fillStyle="#ffffff";for(let o=0;o<26;o++){const c=r()*Math.PI*2,l=Math.sqrt(r()),h=64/2+Math.cos(c)*l*64*.3,u=96*.3+Math.sin(c)*l*96*.2,f=64*(.09+.09*r());s.beginPath(),s.arc(h,u,f,0,Math.PI*2),s.fill()}const a=new Ci(n);return a.colorSpace=gt,a.anisotropy=4,a}function BM(i=2){const e=ir(5),t=[],n=i>0?6:3,s=new dn(.16,.3,5.2,n+1).translate(0,2.6,0);t.push(s);const r=i>0?7:4;for(let a=0;a<r;a++){const o=a/r*Math.PI*2+e()*.5,c=.55+e()*.35,l=2.6+e()*1.6,h=3.4+e()*1.6,u=new dn(.04,.11,l,n).translate(0,l/2,0).rotateZ(-c).rotateY(o).translate(0,h,0);t.push(u)}i>0&&t.push(new dn(.04,.12,3,n).translate(0,6.6,0));for(const a of t)Xo(a,o=>{const c=bt.clamp(o/8,0,1);return[.3-.04*c,.25-.03*c,.2-.02*c]});return qn(t)}function zM(i=2){const e=ir(3),t=[],n=[[0,6.6,0,2.6],[1.3,5.9,.6,1.9],[-1.2,6,-.5,2],[.3,5.6,-1.4,1.8],[-.4,7.6,.6,1.8],[.8,5.3,1.3,1.6]];for(const[s,r,a,o]of n){const c=new iu(o,i),l=c.attributes.position;for(let h=0;h<l.count;h++){const u=1+(e()-.5)*.28;l.setXYZ(h,l.getX(h)*u+s,l.getY(h)*u+r,l.getZ(h)*u+a)}c.computeVertexNormals(),Xo(c,h=>{const f=.6+.4*bt.clamp((h-4.2)/4.5,0,1);return[f,f,f]}),t.push(c)}return qn(t)}function GM(i=2){const e=[],t=i>0?9:5,n=new dn(.12,.2,1.6,5).translate(0,.8,0);Xo(n,()=>[.28,.22,.17]),e.push(n);const s=i>0?[[1,2.3,4.2],[3,1.8,3.6],[5,1.35,3],[6.9,.9,2.6]]:[[1,2.2,9]];for(const[r,a,o]of s){const c=new oc(a,o,t,1).translate(0,r+o/2,0);Xo(c,l=>{const h=bt.clamp((l-r)/o,0,1);return[.1+.04*h,.2+.06*h,.12+.03*h]}),e.push(c)}return qn(e)}function Xo(i,e){const t=i.attributes.position,n=[];for(let s=0;s<t.count;s++)n.push(...e(t.getY(s)));i.setAttribute("color",new We(n,3)),i.deleteAttribute("uv")}const Vs=.6,Yf=.03,HM=.22,VM=.12,WM=.08,el=1.07,Kf=1.5,$f=.06,jM=[.75,.85,.9],XM=[.7,.72,.74],Jf=[.72,.7,.66],qM=[.93,.92,.88],Zf=.35,bo=(i,e=1)=>new Me().setRGB(i[0]*e,i[1]*e,i[2]*e,gt);function YM(i){const e=new Et,t=i.ring,n=t.length,s=i.floorM,r=[t[1][0]-t[0][0],t[1][1]-t[0][1]],a=Math.hypot(...r),o=[r[0]/a,r[1]/a],c=[-o[1],o[0]],l=P=>[(P[0]-t[0][0])*o[0]+(P[1]-t[0][1])*o[1],(P[0]-t[0][0])*c[0]+(P[1]-t[0][1])*c[1]],h=t.map(P=>l(P)[0]),u=t.map(P=>l(P)[1]),f=Math.floor(Math.min(...h)/Vs),d=Math.ceil(Math.max(...h)/Vs),g=Math.floor(Math.min(...u)/Vs),b=Math.ceil(Math.max(...u)/Vs),m=64,p=document.createElement("canvas");p.width=(d-f)*m,p.height=(b-g)*m;const x=p.getContext("2d"),v=(i.floor??Jf).map(P=>P*(1-VM)),_=P=>`rgb(${P.map(C=>Math.round(255*C)).join(",")})`;for(let P=f;P<d;P++)for(let C=g;C<b;C++){const q=((Math.imul(P,73856093)^Math.imul(C,19349663))&255)%5;x.fillStyle=_(q===0?v.map(Q=>Q+(1-Q)*Yf):q===1?v.map(Q=>Q*(1-Yf)):v),x.fillRect((P-f)*m,(b-1-C)*m,m,m)}x.strokeStyle=`rgba(0,0,0,${HM})`,x.lineWidth=1.4;for(let P=0;P<=d-f;P++)x.beginPath(),x.moveTo(P*m,0),x.lineTo(P*m,p.height),x.stroke();for(let P=0;P<=b-g;P++)x.beginPath(),x.moveTo(0,P*m),x.lineTo(p.width,P*m),x.stroke();const A=new Ci(p);A.colorSpace=gt,A.anisotropy=8;const M=new Si(t.map(([P,C])=>new ie(P,C))),S=new pr(M).rotateX(-Math.PI/2).translate(0,s,0),T=S.getAttribute("position"),w=[];for(let P=0;P<T.count;P++){const[C,q]=l([T.getX(P),-T.getZ(P)]);w.push((C/Vs-f)/(d-f),(q/Vs-g)/(b-g))}S.setAttribute("uv",new We(w,2));const y=new $e(S,new wt({map:A,roughness:.9}));y.receiveShadow=!0,e.add(y);const L=new Ca(M,{depth:Zf,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,s-Zf-.01,0),U=new $e(L,new wt({color:bo(i.floor??Jf,.8),roughness:.9}));U.castShadow=U.receiveShadow=!0,e.add(U);const O=t.map((P,C)=>[P,t[(C+1)%n]]),V=(P,C,q,Q,J,xe=0)=>{const ue=Math.hypot(C[0]-P[0],C[1]-P[1]),X=Math.atan2(C[1]-P[1],C[0]-P[0]),se=t.reduce((Pe,K)=>Pe+K[0],0)/n,$=t.reduce((Pe,K)=>Pe+K[1],0)/n,Z=(P[0]+C[0])/2,me=(P[1]+C[1])/2;let be=-(C[1]-P[1])/ue,_e=(C[0]-P[0])/ue;return(Z-se)*be+(me-$)*_e<0&&(be=-be,_e=-_e),new fn(ue,Q,q).rotateY(X).translate(Z+be*xe,J+Q/2,-(me+_e*xe))},G=new wt({color:bo(jM),transparent:!0,opacity:$f,roughness:.1,depthWrite:!1,side:Zt});if(i.parapetM>0){const P=new Set(i.open??O.map((Q,J)=>J)),C=O.filter((Q,J)=>P.has(J)).map(([Q,J])=>V(Q,J,.25,i.parapetM,s,.125)),q=new $e($n(C),new wt({color:bo(i.wall??qM,1-WM),roughness:.85}));q.castShadow=q.receiveShadow=!0,e.add(q)}else{const P=[],C=[];for(const[J,xe]of O){const ue=Math.hypot(xe[0]-J[0],xe[1]-J[1]);if(!(ue<.2)){C.push(V(J,xe,.02,el-.06,s,.03)),P.push(V(J,xe,.06,.05,s+el-.05,.03));for(let X=0;X*Kf<ue-.3;X++){const se=X*Kf/ue,$=[J[0]+(xe[0]-J[0])*se,J[1]+(xe[1]-J[1])*se];P.push(V($,[$[0]+(xe[0]-J[0])/ue*.05,$[1]+(xe[1]-J[1])/ue*.05],.05,el-.05,s,.03))}}}const q=new $e($n(P),new wt({color:bo(XM),roughness:.35,metalness:.6}));q.castShadow=!0,e.add(q);const Q=new $e($n(C),G);Q.renderOrder=3,e.add(Q)}return{group:e,update:P=>{G.opacity=$f*(1-.5*P)}}}const xh=[{id:"cargo-road",name:"Cargo Road",note:"MSP's own viewing area with downtown on the skyline",file:"/stage_web.json",far:"/far_ground_viewing.bin",farTrees:"/far_trees_viewing.json"},{id:"deck",name:"Blue Concourse",note:"Terminal 1 observation deck",file:"/stage_web_deck.json",far:"/far_ground_deck.bin",farTrees:"/far_trees_deck.json"}],KM=i=>{try{return localStorage.getItem(i)}catch{return null}};function $M(i){const e=i.get("spot")??KM("spot"),t=xh.find(n=>n.id===e)??xh[0];try{localStorage.setItem("spot",t.id)}catch{}return t}function JM(i){try{localStorage.setItem("spot",i)}catch{}const e=new URL(location.href);e.searchParams.set("spot",i),location.href=e.toString()}function im(i,e,t){const n=Math.PI/180,s=t.getTime()/864e5+24405875e-1-2451545,r=(357.529+.98560028*s)*n,o=(280.459+.98564736*s+1.915*Math.sin(r)+.02*Math.sin(2*r))*n,c=(23.439-36e-8*s)*n,l=Math.atan2(Math.cos(c)*Math.sin(o),Math.cos(o)),h=Math.asin(Math.sin(c)*Math.sin(o)),u=(18.697374558+24.06570982441908*s)%24,f=(u*15+e)*n,d=f-l,g=i*n,b=Math.asin(Math.sin(g)*Math.sin(h)+Math.cos(g)*Math.cos(h)*Math.cos(d)),m=Math.atan2(-Math.sin(d),Math.tan(h)*Math.cos(g)-Math.sin(g)*Math.cos(d));return{el:b/n,az:(m/n+360)%360}}const rs=[{el:-18,zenith:[.006,.008,.022],horizon:[.05,.045,.06],glow:[0,0,0],sunlight:[0,0,0],cloudLit:[.09,.06,.045],cloudShade:[.025,.022,.03]},{el:-10,zenith:[.012,.018,.05],horizon:[.07,.07,.11],glow:[.08,.05,.07],sunlight:[0,0,0],cloudLit:[.09,.07,.08],cloudShade:[.03,.03,.05]},{el:-5,zenith:[.04,.06,.16],horizon:[.28,.2,.3],glow:[.55,.25,.22],sunlight:[0,0,0],cloudLit:[.5,.22,.25],cloudShade:[.1,.08,.14]},{el:-1,zenith:[.1,.15,.35],horizon:[.75,.42,.3],glow:[1,.45,.2],sunlight:[.6,.25,.1],cloudLit:[1,.45,.3],cloudShade:[.25,.17,.24]},{el:3,zenith:[.14,.24,.5],horizon:[.9,.62,.42],glow:[1,.6,.3],sunlight:[1,.6,.32],cloudLit:[1,.72,.5],cloudShade:[.42,.38,.45]},{el:10,zenith:[.15,.3,.62],horizon:[.72,.74,.76],glow:[1,.85,.6],sunlight:[1,.86,.68],cloudLit:[1,.94,.85],cloudShade:[.55,.58,.64]},{el:30,zenith:[.13,.3,.68],horizon:[.62,.74,.86],glow:[1,.95,.85],sunlight:[1,.97,.92],cloudLit:[1,1,.98],cloudShade:[.62,.66,.72]}];function ZM(i){if(i<=rs[0].el)return rs[0];for(let e=1;e<rs.length;e++){const t=rs[e-1],n=rs[e];if(i<=n.el){const s=(i-t.el)/(n.el-t.el),r=(a,o)=>[a[0]+(o[0]-a[0])*s,a[1]+(o[1]-a[1])*s,a[2]+(o[2]-a[2])*s];return{el:i,zenith:r(t.zenith,n.zenith),horizon:r(t.horizon,n.horizon),glow:r(t.glow,n.glow),sunlight:r(t.sunlight,n.sunlight),cloudLit:r(t.cloudLit,n.cloudLit),cloudShade:r(t.cloudShade,n.cloudShade)}}}return rs[rs.length-1]}const QM=`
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
}`;function Qf(){return new qt({side:nn,depthWrite:!1,uniforms:{sunDir:{value:new D(0,1,0)},zenith:{value:new Me},horizon:{value:new Me},glow:{value:new Me},cloudLit:{value:new Me},cloudShade:{value:new Me},cityGlow:{value:new Me},time:{value:0},cover:{value:.42},starsA:{value:0},gloom:{value:0},flash:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:QM})}function e1(i,e,t,n){const s=Qf(),r=new $e(new _a(45e3,48,24),s);r.renderOrder=-2,i.add(r);const a=[],o=(()=>{let A=9;return()=>(A=A*16807%2147483647)/2147483647})();for(let A=0;A<2500;A++){const M=2*Math.PI*o(),S=.06+.94*o(),T=Math.sqrt(1-S*S);a.push(Math.cos(M)*T*3e4,S*3e4,Math.sin(M)*T*3e4)}const c=new Sn(new Qe().setAttribute("position",new We(a,3)),new wn({color:16777215,size:1.5,sizeAttenuation:!1,transparent:!0,depthWrite:!1,fog:!1}));c.renderOrder=-1,c.visible=!1,i.add(c);const l=new Qy(15659768,5595199,1);i.add(l);const h=new Zp(16777215,2);h.castShadow=!0,h.shadow.mapSize.set(4096,4096),Object.assign(h.shadow.camera,{left:-2600,right:2600,top:2600,bottom:-2600,near:10,far:8e3}),h.shadow.bias=-4e-4,h.shadow.normalBias=1.5,h.shadow.camera.layers.enable(1),i.add(h,h.target),i.fog=new Kh(12571622,4e-5);const u=new lh(e),f=new $h,d=Qf();f.add(new $e(new _a(100,48,24),d));let g=999,b=null;const m=new D(0,1,0),p=performance.now(),x={cover:.42,gloom:0,visM:2e4},v={cover:.42,gloom:0,visM:2e4};let _=0;return{sunLight:h,weather:x,update(A,M){for(const P of["cover","gloom","visM"])v[P]+=(x[P]-v[P])*.03;const S=im(t,n,A),T=Math.PI/180,w=ZM(S.el),y=new D(Math.sin(S.az*T)*Math.cos(S.el*T),Math.sin(S.el*T),-Math.cos(S.az*T)*Math.cos(S.el*T)),L=1-bt.smoothstep(S.el,-12,-4);for(const P of[s,d]){const C=P.uniforms;C.sunDir.value.copy(y),C.zenith.value.setRGB(...w.zenith),C.horizon.value.setRGB(...w.horizon),C.glow.value.setRGB(...w.glow),C.cloudLit.value.setRGB(...w.cloudLit),C.cloudShade.value.setRGB(...w.cloudShade),C.cityGlow.value.setRGB(.055*L,.035*L,.022*L),C.time.value=(performance.now()-p)/1e3,C.cover.value=v.cover,C.gloom.value=v.gloom,C.flash.value=x.flash??0}r.position.copy(M),c.position.copy(M);const U=bt.clamp((S.el+6)/16,0,1);y.angleTo(m)>.15*Math.PI/180&&m.copy(y);const O=5200/4096,V=P=>Math.round(P/O)*O,G=new D(V(M.x),V(M.y),V(M.z));if(h.position.copy(G).addScaledVector(m,4e3),h.target.position.copy(G),h.color.setRGB(...w.sunlight),h.intensity=2.6*bt.smoothstep(S.el,-1,4)*(1-.88*v.gloom)*(1-.25*Math.max(v.cover-.5,0)),l.color.setRGB(w.zenith[0]*.5+w.horizon[0]*.5,w.zenith[1]*.5+w.horizon[1]*.5,w.zenith[2]*.5+w.horizon[2]*.5).multiplyScalar(1.6),l.color.add(new Me(.11,.095,.08).multiplyScalar(L)),l.intensity=.9+.5*v.gloom*U+2.5*(x.flash??0),v.gloom>0){const P=(w.horizon[0]*.3+w.horizon[1]*.5+w.horizon[2]*.2)*1.6;l.color.lerp(new Me(P,P*1.02,P*1.06),v.gloom*.7)}const z=i.fog;if(z.color.setRGB(...w.horizon),v.gloom>0){const P=w.horizon[0]*.3+w.horizon[1]*.5+w.horizon[2]*.2;z.color.lerp(new Me(P,P*1.01,P*1.04),v.gloom)}return z.density=4e-5-2e-5*L+Math.max(0,2/Math.max(v.visM,300)-2/15e3),Math.abs(v.gloom-_)>.05&&(g=999),Math.abs(S.el-g)>.5&&(g=S.el,_=v.gloom,b?.dispose(),b=u.fromScene(f,.02),i.environment=b.texture,i.environmentIntensity=.5+.5*L),U}}}const ki=35,Bi=25;class t1{constructor(e,t=6e3,n=1e4){this.nRain=t,this.nSnow=n,this.drops=new Float32Array(t*3),this.flakes=new Float32Array(n*3),this.seed=new Float32Array(n);const s=()=>Math.random();for(let o=0;o<t;o++)this.drops.set([(s()-.5)*ki*2,s()*Bi,(s()-.5)*ki*2],o*3);for(let o=0;o<n;o++)this.flakes.set([(s()-.5)*ki*2,s()*Bi,(s()-.5)*ki*2],o*3),this.seed[o]=s()*100;const r=new Qe().setAttribute("position",new ot(new Float32Array(t*6),3));this.rain=new Gp(r,new Zh({color:10134704,transparent:!0,opacity:.5,depthWrite:!1}));const a=new Qe().setAttribute("position",new ot(new Float32Array(n*3),3));this.snow=new Sn(a,new wn({color:16777215,size:.2,map:Jn(),transparent:!0,opacity:.9,depthWrite:!1}));for(const o of[this.rain,this.snow])o.frustumCulled=!1,o.visible=!1,e.add(o)}rain;snow;drops;flakes;seed;kind;amount=0;want=0;flashAt=0;nextFlash=0;flash=0;set(e,t,n){this.kind=e,this.want=e?t?.35:n||e==="storm"?1:.65:0}update(e,t,n=270,s=8,r=0){this.amount+=(this.want-this.amount)*Math.min(e*.5,1);const a=this.kind==="snow",o=this.amount>.01;this.rain.visible=o&&!a,this.snow.visible=o&&a;const c=(n+180)*Math.PI/180,l=Math.min(s,30)*.514,h=Math.sin(c)*l,u=-Math.cos(c)*l,f=(b,m,p)=>b-Math.floor((b-(m-p))/(2*p))*2*p;if(this.rain.visible){const b=Math.floor(this.nRain*this.amount),m=this.rain.geometry.getAttribute("position"),p=m.array,x=-9,v=h*.5,_=u*.5,A=.13;for(let M=0;M<b;M++){const S=M*3;let T=this.drops[S]+v*e,w=this.drops[S+1]+x*e,y=this.drops[S+2]+_*e;w<t.y-6&&(w+=Bi),T=f(T,t.x,ki),y=f(y,t.z,ki),w>t.y+Bi-6&&(w-=Bi),this.drops[S]=T,this.drops[S+1]=w,this.drops[S+2]=y,p.set([T,w,y,T-v*A,w-x*A,y-_*A],M*6)}m.needsUpdate=!0,this.rain.geometry.setDrawRange(0,b*2),this.rain.material.opacity=(.35+.3*this.amount)*(1-.3*r)}if(this.snow.visible){const b=Math.floor(this.nSnow*this.amount),m=this.snow.geometry.getAttribute("position"),p=m.array,x=performance.now()/1e3;for(let _=0;_<b;_++){const A=_*3,M=this.seed[_];let S=this.flakes[A]+(h*.35+Math.sin(x*.9+M)*.4)*e,T=this.flakes[A+1]-(.9+.4*(M%1))*e,w=this.flakes[A+2]+(u*.35+Math.cos(x*.7+M*1.3)*.4)*e;T<t.y-6&&(T+=Bi),S=f(S,t.x,ki),w=f(w,t.z,ki),T>t.y+Bi-6&&(T-=Bi),this.flakes[A]=S,this.flakes[A+1]=T,this.flakes[A+2]=w,p[A]=S,p[A+1]=T,p[A+2]=w}m.needsUpdate=!0,this.snow.geometry.setDrawRange(0,b);const v=.5+.5*r;this.snow.material.color.setRGB(v,v,v*1.02)}const d=performance.now()/1e3;this.kind==="storm"&&this.amount>.5&&(this.nextFlash||(this.nextFlash=d+4+Math.random()*10),d>this.nextFlash&&(this.flashAt=d,this.nextFlash=d+8+Math.random()*22));const g=d-this.flashAt;this.flash=g<.35?g<.06?1:g<.12?.25:g<.2?.8:.8*(1-(g-.2)/.15):0}}const ed=2e4,n1=8,i1=3,s1=3,r1=1,Ws=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),tl=i=>i.charAt(0).toLowerCase()+i.slice(1),a1=[[/^Taking off from/,"Took off from",45e3],[/^Pushing back from/,"Pushed back from",18e4],[/^Slowing on/,"Landed on",6e4]];function o1(i,e){for(const[t,n,s]of a1)if(t.test(i)&&e>s)return i.replace(t,n);return i}class c1{constructor(e,t,n,s=()=>!1){this.follow=t,this.here=n,this.ghosts=s,this.el.className="field",this.el.innerHTML='<button class="head" aria-expanded="false"><b>On the field</b><span>MSP</span><i aria-hidden="true">▾</i></button>',this.el.appendChild(this.list),this.el.querySelector(".head").addEventListener("click",()=>{this.open=!this.open,this.el.classList.toggle("open",this.open),this.el.querySelector(".head").setAttribute("aria-expanded",String(this.open))}),this.list.addEventListener("click",r=>{const a=r.target.closest("[data-hex]");a&&!a.classList.contains("gone")&&this.follow(a.dataset.hex)}),e.appendChild(this.el),setInterval(()=>this.render(),1e3)}el=document.createElement("section");list=document.createElement("div");log=[];ahead=[];specials=[];notes=[];ghostBoard={};summonBoard={};open=!1;compact=!1;drawn="";set(e,t,n,s,r){this.log=e??[],this.specials=t??[],this.ahead=n??[],this.ghostBoard=s??{},this.summonBoard=r??{},this.render()}rows(){const e=Date.now()-ed;return this.log.filter(t=>t.t<=e&&!t.ghost&&!t.summon).sort((t,n)=>n.t-t.t)}refresh(){this.render()}note(e){this.notes.push(e),this.notes.length>10&&this.notes.shift(),this.render()}setCompact(e){e!==this.compact&&(this.compact=e,this.el.classList.toggle("compact",e),this.render())}render(){const e=Date.now()-ed,t=this.ghosts(),n=t?this.ghostBoard:{},s=this.summonBoard,r=[...this.ahead,...(n.ahead??[]).map(m=>({...m,ghost:!0})),...(s.ahead??[]).map(m=>({...m,summon:!0}))].filter(m=>m.t<=e&&(m.end==null||m.end>e)&&this.here(m.hex)).map(m=>({...m,left:m.eta!=null?(m.eta-e)/1e3:m.soon})).sort((m,p)=>m.left-p.left).slice(0,this.compact?r1:s1),a=new Set(r.map(m=>m.hex)),o=[...this.log,...this.notes,...(n.log??[]).map(m=>({...m,ghost:!0})),...(s.log??[]).map(m=>({...m,summon:!0}))].filter(m=>m.t<=e).sort((m,p)=>p.t-m.t).filter(m=>!a.has(m.hex)&&!!a.add(m.hex)).slice(0,this.compact?i1:n1).map(m=>({...m,text:o1(m.text,e-m.t)})),c=m=>{const p=Math.floor((e-m)/6e4);return p<1?"now":p<60?`${p} min`:`${Math.floor(p/60)} h`},l=m=>m<20?" now":m<50?" in under a minute":m<90?" in about a minute":` in about ${Math.round(m/60)} minutes`,h=m=>`${m.ghost?'<i class="gh">GHOST</i>':m.summon?'<i class="sm">SUMMONED</i>':""}<b>${Ws(m.flight??m.hex.toUpperCase())}</b>`,u=m=>m.ghost?" ghost":m.summon?" summon":"",f=r.map(m=>`<button class="row soon${u(m)}" data-hex="${m.hex}"><span class="what">${h(m)} ${Ws(tl(m.text))}${m.eta!=null?l(m.left):""}</span></button>`),d=o.map(m=>`<button class="row${u(m)}${this.here(m.hex)?"":" gone"}" data-hex="${m.hex}"><span class="what">${h(m)} ${Ws(tl(m.text))}</span><span class="when">${c(m.t)}</span></button>`),g=[...this.specials.map(m=>`<button class="row special${this.here(m.hex)?"":" gone"}" data-hex="${m.hex}"><span class="what"><b>${Ws(m.livery)}</b> ${Ws(m.flight??"")}${m.doing?` · ${Ws(tl(m.doing))}`:""}</span><span class="when">✦</span></button>`),...f.length?['<div class="sub">About to happen</div>',...f,...d.length?['<div class="sub">Just happened</div>']:[]]:[],...d],b=g.length?g.join(""):'<div class="quiet">Quiet for now. Landings, takeoffs and gate arrivals show up here.</div>';b!==this.drawn&&(this.list.innerHTML=b,this.drawn=b)}}const td=1300,l1="#1d2531",h1="#323b4a",u1="#3c4657",f1="#4d5870",d1="#56627a",p1="#3f4859";class m1{constructor(e){this.s=e,this.canvas.className="groundmap"}canvas=document.createElement("canvas");field;tile;build(){const e=this.s,t=(f,d)=>{const g=g1(d);f.moveTo(g[0][0],g[0][1]);for(let b=1;b<g.length;b++)f.lineTo(g[b][0],g[b][1]);f.closePath()},n=(f,d)=>{f.moveTo(d[0][0],d[0][1]);for(let g=1;g<d.length;g++)f.lineTo(d[g][0],d[g][1])},s=f=>{const d=new Map;for(const g of f){if(g.pts.length<2)continue;let b=d.get(g.w);b||d.set(g.w,b=new Path2D),n(b,g.pts)}return[...d]},r=new Path2D;for(const f of e.areas)f.rgb[1]-f.rgb[0]>.03||t(r,f.ring);const a=s(e.paths.filter(f=>f.rgb&&f.rgb[0]<.8)),o=s(e.runways.map(f=>({w:f.w,pts:f.pts}))),c=new Path2D;for(const f of e.runways)n(c,f.pts);const l=new Path2D,h=new Path2D;for(const f of e.buildings)t(f.kind==="terminal"?l:h,b1(f.ring,4));const u=[];for(const f of e.runways){const[d,g]=f.pts,[b,m]=f.ref.split("/"),p=Math.hypot(g[0]-d[0],g[1]-d[1]),x=(g[0]-d[0])/p,v=(g[1]-d[1])/p,_=(Math.atan2(x,v)*180/Math.PI+360)%360,A=T=>Math.abs(((parseInt(T)*10-_)%360+540)%360-180),[M,S]=m&&A(m)<A(b)?[m,b]:[b,m];for(const[T,w,y]of[[d,M,1],[g,S,-1]])w&&u.push({x:T[0]+x*90*y,y:T[1]+v*90*y,text:w})}return{aprons:r,taxi:a,runways:o,centrelines:c,terminals:l,buildings:h,names:u}}paintTile(e,t,n,s,r){const a=this.field??=this.build(),o=r??document.createElement("canvas"),c=2*n,l=2*s,h=n/td;o.width=Math.round(c*t),o.height=Math.round(l*t);const u=o.getContext("2d");u.setTransform(t,0,0,t,0,0),u.fillStyle=l1,u.fillRect(0,0,c,l),u.save(),u.setTransform(t*h,0,0,-t*h,t*(c/2-e[0]*h),t*(l/2+e[1]*h)),u.lineCap="round",u.lineJoin="round",u.fillStyle=h1,u.fill(a.aprons),u.strokeStyle=u1;for(const[f,d]of a.taxi)u.lineWidth=f,u.stroke(d);u.strokeStyle=f1;for(const[f,d]of a.runways)u.lineWidth=f,u.stroke(d);u.strokeStyle="rgba(255,255,255,0.55)",u.lineWidth=1.2,u.setLineDash([30,20]),u.stroke(a.centrelines),u.setLineDash([]),u.lineWidth=2.5,u.fillStyle=u.strokeStyle=p1,u.fill(a.buildings),u.stroke(a.buildings),u.fillStyle=u.strokeStyle=d1,u.fill(a.terminals),u.stroke(a.terminals),u.restore(),u.font="600 11.5px -apple-system, system-ui, sans-serif",u.fillStyle="rgba(255,255,255,0.8)",u.textAlign="center",u.textBaseline="middle";for(const f of a.names)u.fillText(f.text,c/2+(f.x-e[0])*h,l/2-(f.y-e[1])*h);return{canvas:o,cx:e[0],cy:e[1],dpr:t,w:n,h:s}}draw(e,t,n,s,r){const a=this.canvas,o=Math.min(devicePixelRatio,2),c=a.clientWidth||288,l=a.clientHeight||170;(a.width!==Math.round(c*o)||a.height!==Math.round(l*o))&&(a.width=Math.round(c*o),a.height=Math.round(l*o));const h=a.getContext("2d"),u=c/td,f=(x,v)=>[c/2+(x-e[0])*u,l/2-(v-e[1])*u];let d=this.tile;(!d||d.dpr!==o||d.w!==c||d.h!==l||Math.abs(e[0]-d.cx)*u>c/2||Math.abs(e[1]-d.cy)*u>l/2)&&(d=this.tile=this.paintTile(e,o,c,l,d?.canvas)),h.setTransform(1,0,0,1,0,0),h.drawImage(d.canvas,Math.round(((c-2*c)/2+(d.cx-e[0])*u)*o),Math.round(((l-2*l)/2+(e[1]-d.cy)*u)*o)),h.setTransform(o,0,0,o,0,0);const g=(x,v,_,A=[])=>{x.length<2||(h.beginPath(),x.forEach(([M,S],T)=>{const[w,y]=f(M,S);T?h.lineTo(w,y):h.moveTo(w,y)}),h.strokeStyle=v,h.lineWidth=_,h.setLineDash(A),h.lineCap="round",h.lineJoin="round",h.stroke(),h.setLineDash([]))},b=[],m=[e];for(let x=0;s&&x<s.length;x+=3)(s[x]<=n?b:m).push([s[x+1],s[x+2]]);b.push(e),g(b,"rgba(159,208,255,0.95)",3);const p=[];for(let x=0;r?.route&&x<r.route.length;x+=2)p.push([r.route[x],r.route[x+1]]);if(g([...m,...p],"rgba(159,208,255,0.75)",2.2,[5,5]),r?.target){const[x,v]=f(r.target.x,r.target.y),_=r.target.kind==="gate"?`Gate ${r.target.name}`:r.target.kind==="on"?`On ${r.target.name}`:`Likely ${r.target.name}`;h.font="600 11px -apple-system, system-ui, sans-serif";const A=h.measureText(_).width+12,M=r.target.kind==="either",S=!M&&Math.hypot(x-c/2,v-l/2)<40,T=M?c/2:Math.min(Math.max(x,A/2+4),c-A/2-4),w=M?16:Math.min(Math.max(S?l/2+26:v-14,10),l-10);!M&&r.target.kind!=="on"&&(h.beginPath(),h.arc(Math.min(Math.max(x,4),c-4),Math.min(Math.max(v,4),l-4),4,0,Math.PI*2),h.fillStyle="#9fd0ff",h.fill()),h.fillStyle="rgba(18,26,43,0.9)",h.beginPath(),h.roundRect(T-A/2,w-9,A,18,9),h.fill(),h.fillStyle="#dbe8f6",h.textAlign="center",h.textBaseline="middle",h.fillText(_,T,w)}h.save(),h.translate(c/2,l/2),h.rotate(t),h.fillStyle="#ffffff",h.strokeStyle="rgba(0,0,0,0.5)",h.lineWidth=1,h.scale(.9,.9),h.fill(nd),h.stroke(nd),h.restore()}}const nd=new Path2D("M0,-10 C1.2,-10 1.5,-8 1.5,-6 L1.5,-2 L9,2.5 L9,4.5 L1.5,2.5 L1.2,7 L4,9 L4,10.3 L0,9.3 L-4,10.3 L-4,9 L-1.2,7 L-1.5,2.5 L-9,4.5 L-9,2.5 L-1.5,-2 L-1.5,-6 C-1.5,-8 -1.2,-10 0,-10 Z");function g1(i){let e=0;for(let t=0;t<i.length;t++){const n=i[t],s=i[(t+1)%i.length];e+=n[0]*s[1]-s[0]*n[1]}return e<0?[...i].reverse():i}function b1(i,e){if(i.length<5)return i;const t=a=>{const o=a[0],c=a[a.length-1],l=Math.hypot(c[0]-o[0],c[1]-o[1])||1e-9;let h=0,u=0;for(let f=1;f<a.length-1;f++){const d=Math.abs((c[0]-o[0])*(o[1]-a[f][1])-(o[0]-a[f][0])*(c[1]-o[1]))/l;d>u&&(u=d,h=f)}return u>e?[...t(a.slice(0,h+1)).slice(0,-1),...t(a.slice(h))]:[o,c]};let n=0,s=0;i.forEach((a,o)=>{const c=Math.hypot(a[0]-i[0][0],a[1]-i[0][1]);c>s&&(s=c,n=o)});const r=[...t(i.slice(0,n+1)).slice(0,-1),...t([...i.slice(n),i[0]]).slice(0,-1)];return r.length>=3?r:i}const v1=.3048,x1=.514444;class _1{constructor(e,t,n){this.close=t,n&&(this.map=new m1(n)),this.el.className="card",this.el.hidden=!0,e.appendChild(this.el);let s=null,r=!1;this.el.addEventListener("pointerdown",a=>{!sd()||a.target.closest(".x")||(s=a.clientY,r=!1)}),this.el.addEventListener("pointermove",a=>{s!=null&&Math.abs(a.clientY-s)>8&&(r=!0)}),this.el.addEventListener("pointerup",a=>{if(s==null)return;const o=a.clientY-s;if(s=null,!r){this.half||this.setHalf(!0);return}o<-30?this.setHalf(!0):o>30&&(this.half?this.setHalf(!1):this.close())})}el=document.createElement("aside");hex=null;lastKm=0;trend=0;map;half=!1;setHalf(e){this.half=e,this.el.classList.toggle("half",e),e&&(this.el.scrollTop=0)}coverPx(){return!sd()||this.el.hidden?0:this.el.getBoundingClientRect().height}show(e){if(!e){this.el.hidden=!0,this.hex=null,document.body.classList.remove("sheet");return}if(e.hex===this.hex)return;if(this.hex=e.hex,this.trend=0,this.lastKm=0,this.setHalf(!1),document.body.classList.add("sheet"),this.ghost=!!e.ghost,this.el.classList.toggle("ghost",this.ghost),this.summon=e.summon,this.el.classList.toggle("summon",!!e.summon),e.ghost){this.showGhost(e.ghost,e.cr?.look?.drawing);return}if(e.summon){this.showSummon(e.summon,e.cr?.look?.drawing);return}const t={...e.cr?.look??{plain:!0},drawing:e.cr?.look?.drawing},n=(e.flight??"").trim()||e.r||e.hex.toUpperCase();this.el.innerHTML=`
      <i class="grab" aria-hidden="true"></i><button class="x" aria-label="Close">✕</button>
      ${t.drawing?`<div class="art"><img alt="" src="${t.drawing}"></div>`:""}
      <div class="body">
        <div class="who"><b>${Ut(n)}</b>${t.airline?`<span>${Ut(t.airline)}</span>`:""}</div>
        ${t.livery?`<div class="livery">${Ut(t.livery)}</div>`:""}
        ${e.staged?'<div class="livery">Staged, not a real flight</div>':""}
        <div class="route"></div>
        <div class="doing"></div>
        <div class="what">${[t.type,e.r].filter(Boolean).map(s=>Ut(String(s))).join(" · ")}</div>
        <div class="now"></div>
      </div>`,this.map&&(this.map.canvas.style.display="none",this.el.querySelector(".body").appendChild(this.map.canvas)),this.el.querySelector(".x").addEventListener("click",()=>this.close()),this.el.hidden=!1}ghost=!1;summon;showSummon(e,t){this.el.innerHTML=`
      <i class="grab" aria-hidden="true"></i><button class="x" aria-label="Close">✕</button>
      ${t?`<div class="art"><img alt="" src="${t}"></div>`:""}
      <div class="body">
        <div class="summonhead">SUMMONED</div>
        <div class="who"><b>${Ut(e.airline)}</b></div>
        ${e.scheme?`<div class="summonscheme">${Ut(e.scheme)}</div>`:""}
        <div class="what">${Ut(e.typeName)}</div>
        <div class="summonplan"></div>
        <div class="summonline">Summoned. Not a real flight. It's here for a few minutes, then it heads off.</div>
        <div class="now"></div>
      </div>`,this.el.querySelector(".x").addEventListener("click",()=>this.close()),this.el.hidden=!1}plan(e,t){const n=(e.slot-t)/1e3,s=Math.max(Math.round(n),0),r=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;return e.arriving?n>0?`Landing on ${e.runway} in ${r}`:`Landed on ${e.runway}`:n>0?`Taking off from ${e.runway} in ${r}`:`Took off from ${e.runway}, climbing out`}showGhost(e,t){const n=e.fromCity??e.from,s=e.toCity??e.to,r=e.trip?`${e.short} flew ${n}–${s} on ${e.typeName}s about ${e.year}. This one is a special flight that flies every night. Not a real plane.`:e.flight?`${e.flight} flew ${n}–${s} at this hour in ${e.year}. Ghost flights fly old airlines' real flights at night. Not a real plane.`:`${e.short} flew this route in ${e.year}. Ghost flights retrace old routes after midnight. Not a real plane.`;this.el.innerHTML=`
      <i class="grab" aria-hidden="true"></i><button class="x" aria-label="Close">✕</button>
      ${t?`<div class="art"><img alt="" src="${t}"></div>`:""}
      <div class="body">
        <div class="ghosthead">GHOST FLIGHT · ${e.year}</div>
        <div class="who"><b>${Ut(e.name)}</b>${e.flight?`<span>${Ut(e.flight)}</span>`:""}</div>
        <div class="route">${Ut(n)} <i>→</i> ${Ut(s)}</div>
        <div class="what">${[e.registration?`${e.registration} (${e.year})`:"",e.typeName].filter(Boolean).map(a=>Ut(a)).join(" · ")}</div>
        <div class="ghostline">${Ut(r)}</div>
        ${e.channel?`<a class="ghostlink" href="https://ghostflights.tv/" target="_blank" rel="noopener">On ghostflights.tv, channel ${e.channel}</a>`:""}
        <div class="now"></div>
      </div>`,this.el.querySelector(".x").addEventListener("click",()=>this.close()),this.el.hidden=!1}update(e,t,n,s,r){if(this.el.hidden)return;if(this.summon){const o=this.el.querySelector(".summonplan"),c=this.plan(this.summon,r);o&&o.textContent!==c&&(o.textContent=c)}else this.ghost||this.shared(e,r);const a=Math.hypot(e.shown.x-s.x,e.shown.y-s.y,e.shown.z-s.z)/1e3;this.numbers(e,t,n,a)}shared(e,t){const n=e.ac?.cr,s=n?.route,r=s?`${Ut(s.from.city??s.from.code??"")} <small>${Ut(s.from.code??"")}</small> <i>→</i> ${Ut(s.to.city??s.to.code??"")} <small>${Ut(s.to.code??"")}</small>`+(s.doubt?`<div class="doubt">unconfirmed · ${Ut(s.doubt)}</div>`:""):"",a=this.el.querySelector(".route");a.innerHTML!==r&&(a.innerHTML=r,a.classList.toggle("doubtful",!!s?.doubt));const o=(n?.story??[]).filter(d=>d.t<=t),c=o.at(-1),l=o.at(-2),h=c?Ut(c.text)+(l&&c.t-l.t<10*6e4&&y1(l.text,c.text)?` <small>· ${Ut(l.text.toLowerCase())} ${id(t-l.t)}</small>`:` <small>· ${id(t-c.t,!0)}</small>`):"",u=this.el.querySelector(".doing");u.innerHTML!==h&&(u.innerHTML=h);const f=e.ac?.cr;if(this.map){const d=e.ground&&!!f?.trail;this.map.canvas.style.display=d?"":"none",d&&this.map.draw([e.shown.x,-e.shown.z],e.heading,t,f.trail,f.taxi)}}numbers(e,t,n,s){this.lastKm&&(this.trend+=((s-this.lastKm)*1e3-this.trend)*.05),this.lastKm=s;const r=s/1.609,a=t/x1*1.15078,c=[e.ground||e.shown.y<3?a<3?"Stopped":"On the ground":`${(Math.round((e.shown.y+n)/v1/100)*100).toLocaleString("en-US")} ft`,a>=3?`${Math.round(a)} mph`:"",`${r<10?r.toFixed(1):Math.round(r)} mi`,Math.abs(this.trend)>.05?this.trend<0?"closer":"away":""].filter(Boolean),l=this.el.querySelector(".now");l&&(l.textContent=c.join(" · "))}}const y1=(i,e)=>/^(Landed|Took off|Left|At gate|Pushing back)/.test(i)&&!e.startsWith(i.split(" ")[0]),id=(i,e=!1)=>{const t=Math.round(i/6e4);return t<1?"just now":e?`for ${t} min`:`${t} min ago`},sd=()=>innerWidth<=600,Ut=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),nl=343,rd=1.7,js={idle:.06,aftBoost:.65,refM:260,zoom:1,whineFar:1400};function M1(i,e,t,n,s,r,a=0){if(n<=.01&&a<=.01)return null;const o=Math.max(Math.hypot(i.x,i.y,i.z),40);if(o>=15e3)return null;const c=(i.x*r.dir.x+i.y*r.dir.y+i.z*r.dir.z)/o,l=Math.acos(Math.min(Math.max(c,-1),1)),h=r.zoom>1.05?Math.min(Math.max(1-l/(r.half*1.3),0),1)**2:0,u=Math.max(o/(1+(r.zoom**.7-1)*h*js.zoom),40),f=r.zoom>1.05?1/Math.sqrt(r.zoom)+(1-1/Math.sqrt(r.zoom))*h:1,d=Math.hypot(e.x,e.y),g=d>20?Math.atan2(e.z,d):0,b=Math.sin(s)*Math.cos(g),m=Math.cos(s)*Math.cos(g),p=Math.sin(g),x=Math.acos(Math.min(Math.max(-(b*i.x+m*i.y+p*i.z)/o,-1),1))*180/Math.PI,v=Math.min(Math.max((x-60)/100,0),1),_=.5+.5*x/180+js.aftBoost*Math.exp(-(((x-140)/40)**2)),A=(js.idle+(1-js.idle)*n**1.5)*_,M=Math.min(js.refM/u,1.6)*A*f;if(M<.004)return null;const S=Math.min(700/u,1),T=180+2200*S**1.5*(.6+.4*n),w=-(i.x*e.x+i.y*e.y+i.z*e.z)/o,y=Math.min(Math.max(nl/(nl-w),.7),1.4),L=Math.hypot(i.x,i.y),U=Math.max(i.z,1),O=(Math.hypot(L,U+rd)-Math.hypot(L,U-rd))/nl,V=(Math.atan2(i.x,i.y)*180/Math.PI-t)*Math.PI/180,G=Math.exp(-u/js.whineFar)*(.3+.7*(1-v))*(.25+.75*n);return{gain:M,cutoffHz:T*y,pan:Math.sin(V),pitch:y,combSec:Math.max(O,2e-4),spool:n,aft:v,whine:G,roll:a}}class w1{ctx;node;master;on=!1;slots=[null,null,null,null,null,null,null];chimeBuf;chime(){if(this.hushed||!this.on||!this.ctx||!this.chimeBuf)return;const e=this.ctx.createBufferSource(),t=this.ctx.createGain();t.gain.value=.7,e.buffer=this.chimeBuf,e.connect(t).connect(this.master),e.start()}async toggle(){if(!this.ctx){this.ctx=new AudioContext,await this.ctx.audioWorklet.addModule("/sound-worklet.js"),this.node=new AudioWorkletNode(this.ctx,"skyarium-sound",{outputChannelCount:[2]}),this.master=this.ctx.createGain(),this.master.gain.value=0;const e=new DynamicsCompressorNode(this.ctx,{threshold:-10,knee:8,ratio:6,attack:.01,release:.3});this.node.connect(this.master).connect(e).connect(this.ctx.destination),fetch("/sounds/flightwall_chime.wav").then(t=>t.arrayBuffer()).then(t=>this.ctx.decodeAudioData(t)).then(t=>{this.chimeBuf=t}).catch(()=>{})}return this.on=!this.on,this.on&&await this.ctx.resume(),this.master.gain.setTargetAtTime(this.on?1:0,this.ctx.currentTime,.3),this.node.port.postMessage({breeze:.4}),this.on}tune(e){this.node?.port.postMessage({tune:e})}breeze(e){this.node?.port.postMessage({breeze:e})}hushed=!1;hush(e){this.hushed=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e||!this.on?0:1,this.ctx.currentTime,e?.01:.3)}update(e,t){if(!this.on||!this.node)return;const n=t.filter(h=>h.v.gain>.003).sort((h,u)=>u.v.gain-h.v.gain),s=n.slice(0,this.slots.length),r=n.slice(this.slots.length),a=r.reduce((h,u)=>h+u.v.gain*u.v.gain,0),o={level:Math.sqrt(a)*(e?.35:.7),spool:r.length?r.reduce((h,u)=>h+u.v.spool,0)/r.length:0},c=e?.35:.7;this.slots=this.slots.map(h=>h&&s.some(u=>u.hex===h)?h:null);for(const h of s)if(!this.slots.includes(h.hex)){const u=this.slots.indexOf(null);u>=0&&(this.slots[u]=h.hex)}const l=[e,...this.slots.map(h=>{const u=s.find(f=>f.hex===h);return u?{...u.v,gain:u.v.gain*c}:null})];this.node.port.postMessage({voices:l,field:o})}}const vo=["A","B","C","D","E","F","G","H","I","J","K","L"],ad=["Time (CT)","Flight","Aircraft","Movement","Rwy / Gate","Status"],il=48,od="Q4 Ops Review.xlsx",S1="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="2" fill="#5f6b5f"/><path d="M1 6h14M1 10h14M6 1v14M11 1v14" stroke="#fff" stroke-width="1"/></svg>'),A1=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"2-digit",minute:"2-digit",hour12:!1}),E1=[[/^pushing back/i,"Departure","Pushback"],[/^lin(ing|ed) up/i,"Departure","Line-up"],[/^(taking|took) off/i,"Departure","Airborne"],[/^land/i,"Arrival","Landed"],[/^at gate/i,"Arrival","At gate"]];function T1(i){const[,e,t]=E1.find(([s])=>s.test(i.text))??[null,"",i.text],n=i.text.match(/\b([A-Z]?\d+[LRC]?)$/)?.[1]??"";return[A1.format(new Date(i.t)),i.flight??"",i.type??"",e,n,t]}class R1{constructor(e,t){this.rows=e,this.hush=t,this.el.id="boss",this.el.hidden=!0,document.body.appendChild(this.el),addEventListener("keydown",n=>{if(n.target.closest?.("input, textarea"))return;if((n.key==="b"||n.key==="B")&&!n.metaKey&&!n.ctrlKey&&!n.altKey){n.preventDefault(),n.stopImmediatePropagation(),this.toggle();return}if(!this.on)return;n.stopImmediatePropagation();const s={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1],Enter:[1,0],Tab:[0,1]};s[n.key]&&(n.preventDefault(),this.select(this.sel[0]+s[n.key][0],this.sel[1]+s[n.key][1]))},!0),this.el.addEventListener("pointerdown",n=>{const s=n.target.closest("td[data-r]");s&&this.select(Number(s.dataset.r),Number(s.dataset.c)),n.stopPropagation()})}el=document.createElement("div");on=!1;title=document.title;icon=document.querySelector('link[rel="icon"]');iconHref=this.icon?.href??"";sel=[1,0];cells=[];get shown(){return this.on}toggle(e=!this.on){this.on=e,this.el.hidden=!e,document.title=e?od:this.title,this.icon&&(this.icon.href=e?S1:this.iconHref),this.hush(e),e&&this.draw()}draw(){const e=new Set,t=this.rows().filter(l=>!e.has(l.hex)&&!!e.add(l.hex)).slice(0,il-6).map(T1),n=l=>t.filter(h=>h[3]===l).length,s=t.length,r=s+1;this.cells=[ad,...t];const a=[["Departures",String(n("Departure")),`=COUNTIF(D2:D${r},"Departure")`],["Arrivals",String(n("Arrival")),`=COUNTIF(D2:D${r},"Arrival")`],["Total",String(s),`=COUNTA(B2:B${r})`]];this.formulas=new Map,this.cells.push([]);for(const[l,h,u]of a)this.formulas.set(`${this.cells.length},4`,u),this.cells.push(["","","",l,h]);const o=l=>l.replace(/[&<>"]/g,h=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[h]);let c="";for(let l=0;l<il;l++){c+=`<tr><th>${l+1}</th>`;for(let h=0;h<vo.length;h++){const u=this.cells[l]?.[h]??"",f=this.formulas.has(`${l},${h}`);c+=`<td data-r="${l}" data-c="${h}" class="${l===0&&h<ad.length?"h":""}${f?" n":""}">${o(u)}</td>`}c+="</tr>"}this.el.innerHTML=`
      <div class="bar"><span class="doc">${od}</span><span class="menu">File&nbsp;&nbsp; Edit&nbsp;&nbsp; View&nbsp;&nbsp; Insert&nbsp;&nbsp; Format&nbsp;&nbsp; Data&nbsp;&nbsp; Tools&nbsp;&nbsp; Window&nbsp;&nbsp; Help</span></div>
      <div class="tools"><span>Arial</span><span>10</span><b>B</b><i>I</i><u>U</u><span>$</span><span>%</span><span>.00</span><span>Σ</span></div>
      <div class="fx"><span class="ref"></span><span class="f">fx</span><span class="val"></span></div>
      <div class="grid"><table><thead><tr><th></th>${vo.map(l=>`<th>${l}</th>`).join("")}</tr></thead><tbody>${c}</tbody></table></div>
      <div class="tabs"><span class="on">Movements</span><span>Summary</span><span>Sheet3</span></div>`,this.select(this.sel[0],this.sel[1])}formulas=new Map;select(e,t){e=Math.max(0,Math.min(il-1,e)),t=Math.max(0,Math.min(vo.length-1,t)),this.sel=[e,t],this.el.querySelector("td.sel")?.classList.remove("sel");const n=this.el.querySelector(`td[data-r="${e}"][data-c="${t}"]`);n?.classList.add("sel"),n?.scrollIntoView({block:"nearest",inline:"nearest"}),this.el.querySelector(".ref").textContent=`${vo[t]}${e+1}`,this.el.querySelector(".val").textContent=this.formulas.get(`${e},${t}`)??this.cells[e]?.[t]??""}}const sm="https://skyarium-web.pirateradio.dev".replace(/\/$/,""),C1=(()=>{const i=location.hostname.split(".")[0],e=new URLSearchParams(location.search).get("airport");return/^[a-z]{3}$/.test(i)&&location.hostname.endsWith("skyarium.app")?i:e&&/^[a-z]{3}$/.test(e)?e:"msp"})(),_h=(i,e={})=>fetch(`${sm}/${C1}${i}`,{...e,headers:{...e.headers??{},"X-Skyarium":"1"}}),cd=i=>i.startsWith("/")?sm+i:i,P1=new D(0,0,1),L1=new pn(-Math.sqrt(.5),0,0,Math.sqrt(.5)),ld=new Vn,I1=new pn,hd=new pn,xo=new D;class qo{on=!1;yaw;pitch;lastYaw;lastPitch;static possible(){return"DeviceOrientationEvent"in window&&matchMedia("(hover: none)").matches}static secure(){return isSecureContext}onEvent=e=>{if(e.alpha==null||e.beta==null||e.gamma==null)return;const t=Math.PI/180,n=(screen.orientation?.angle??window.orientation??0)*t;ld.set(e.beta*t,e.alpha*t,-e.gamma*t,"YXZ"),hd.setFromEuler(ld).multiply(L1).multiply(I1.setFromAxisAngle(P1,-n)),xo.set(0,0,-1).applyQuaternion(hd),this.yaw=Math.atan2(xo.x,-xo.z),this.pitch=Math.asin(bt.clamp(xo.y,-1,1))};async start(){const e=DeviceOrientationEvent;try{if(e.requestPermission&&await e.requestPermission()!=="granted")return!1}catch{return!1}return addEventListener("deviceorientation",this.onEvent),this.on=!0,this.lastYaw=this.lastPitch=void 0,!0}stop(){removeEventListener("deviceorientation",this.onEvent),this.on=!1,this.yaw=this.pitch=void 0}step(){if(!this.on||this.yaw==null||this.pitch==null)return null;const e=this.lastYaw,t=this.lastPitch;return this.lastYaw=this.yaw,this.lastPitch=this.pitch,e==null||t==null?null:{dYaw:Math.abs(this.pitch)<1.35?(this.yaw-e+3*Math.PI)%(2*Math.PI)-Math.PI:0,dPitch:this.pitch-t}}}const D1={A20N:"A320neo",A21N:"A321neo",A319:"A319",A320:"A320",A321:"A321",A332:"A330-200",A333:"A330-300",A338:"A330-800",A339:"A330-900",A343:"A340-300",A346:"A340-600",A359:"A350-900",A35K:"A350-1000","A35K-freighter":"A350F",A388:"A380",AT46:"ATR 42-600",AT76:"ATR 72-600",B37M:"737 MAX 7",B38M:"737 MAX 8",B39M:"737 MAX 9",B3XM:"737 MAX 10",B712:"717",B722:"727-200F",B733:"737-300",B734:"737-400",B735:"737-500",B736:"737-600",B737:"737-700",B738:"737-800",B739:"737-900ER",B744:"747-400F","B744-passenger":"747-400",B748:"747-8F","B748-passenger":"747-8",B752:"757-200",B763:"767-300F","B763-passenger":"767-300ER",B778:"777-8",B779:"777-9",B77L:"777F",B77W:"777-300ER",B788:"787-8",B789:"787-9",B78X:"787-10",BCS1:"A220-100",BCS3:"A220-300",C17:"C-17A",C30J:"C-130J",CN35:"CN-235",CRJ2:"CRJ200",CRJ7:"CRJ700",CRJ9:"CRJ900",DH8D:"Dash 8-400",E135:"ERJ-135","E135-erj140":"ERJ-140",E145:"ERJ-145",E170:"E170",E190:"E190",E195:"E195",E275:"E175-E2",E290:"E190-E2",E295:"E195-E2",E45X:"ERJ-145XR",E75L:"E175",MD11:"MD-11F","MD11-passenger":"MD-11",MD82:"MD-80",MD90:"MD-90",A306:"A300-600F",A30B:"A300",B462:"BAe 146-200","B722-passenger":"727-200",B742:"747-200",B74S:"747SP",B753:"757-300",B772:"777-200",CVLT:"Convair 580",DC10:"DC-10",DC91:"DC-9-10",DC93:"DC-9-30",DC95:"DC-9-50",L101:"L-1011","L101-500":"L-1011-500"};class ud extends Ar{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new k1(t)}),this.register(function(t){return new B1(t)}),this.register(function(t){return new Y1(t)}),this.register(function(t){return new K1(t)}),this.register(function(t){return new $1(t)}),this.register(function(t){return new G1(t)}),this.register(function(t){return new H1(t)}),this.register(function(t){return new V1(t)}),this.register(function(t){return new W1(t)}),this.register(function(t){return new O1(t)}),this.register(function(t){return new j1(t)}),this.register(function(t){return new z1(t)}),this.register(function(t){return new q1(t)}),this.register(function(t){return new X1(t)}),this.register(function(t){return new U1(t)}),this.register(function(t){return new J1(t)}),this.register(function(t){return new Z1(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=sa.extractUrlBase(e);a=sa.resolveURL(l,this.path)}else a=sa.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Jp(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===rm){try{a[lt.KHR_BINARY_GLTF]=new Q1(e)}catch(u){s&&s(u);return}r=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new fw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:a[u]=new F1;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[u]=new ew(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[u]=new tw;break;case lt.KHR_MESH_QUANTIZATION:a[u]=new nw;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function N1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class U1{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Me(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],an);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Zp(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new iM(h),l.distance=u;break;case"spot":l=new tM(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class F1{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return _n}extendParams(e,t,n){const s=[];e.color=new Me(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],an),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(s)}}class O1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class k1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(o,o)}return Promise.all(r)}}class B1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class z1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class G1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],an)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,gt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class H1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class V1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(o[0],o[1],o[2],an),Promise.all(r)}}class W1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class j1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(o[0],o[1],o[2],an),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,gt)),Promise.all(r)}}class X1{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class q1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ti}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Y1{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class K1{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class $1{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class J1{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class Z1{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Tn.TRIANGLES&&l.mode!==Tn.TRIANGLE_STRIP&&l.mode!==Tn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const g of u){const b=new Je,m=new D,p=new pn,x=new D(1,1,1),v=new bi(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&x.fromBufferAttribute(c.SCALE,_),v.setMatrixAt(_,b.compose(m,p,x));for(const _ in c)if(_==="_COLOR_0"){const A=c[_];v.instanceColor=new ps(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Rt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const rm="glTF",Wr=12,fd={JSON:1313821514,BIN:5130562};class Q1{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Wr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Wr,r=new DataView(e,Wr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===fd.JSON){const l=new Uint8Array(e,Wr+a,o);this.content=n.decode(l)}else if(c===fd.BIN){const l=Wr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ew{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const u=yh[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=yh[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=sr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const g in d.attributes){const b=d.attributes[g],m=c[g];m!==void 0&&(b.normalized=m)}u(d)},o,l,an,f)})})}}class tw{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class nw{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}}class am extends Pa{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,b=g-l,m=-2*d+3*f,p=d-f,x=1-m,v=p-f+u;for(let _=0;_!==o;_++){const A=a[b+_+o],M=a[b+_+c]*h,S=a[g+_+o],T=a[g+_]*h;r[_]=x*A+v*M+m*S+p*T}return r}}const iw=new pn;class sw extends am{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return iw.fromArray(r).normalize().toArray(r),r}}const Tn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},sr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dd={9728:rn,9729:xn,9984:lp,9985:Eo,9986:$r,9987:xi},pd={33071:Vi,33648:Bo,10497:gs},sl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rw={CUBICSPLINE:void 0,LINEAR:da,STEP:fa},rl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),i.DefaultMaterial}function as(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ow(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function cw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lw(i){let e;const t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+al(t.attributes):e=i.indices+":"+al(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+al(i.targets[n]);return e}function al(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const uw=new Je;class fw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new N1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Zy(this.options.manager):this.textureLoader=new aM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Jp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return as(r,o,s),mi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(sa.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=sl[s.type],o=sr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new ot(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=sl[s.type],l=sr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let b,m;if(d&&d!==u){const p=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let v=t.cache.get(x);v||(b=new l(o,p*d,s.count*d/h),v=new Op(b,d/h),t.cache.add(x,v)),m=new ga(v,c,f%d/h,g)}else o===null?b=new l(s.count*c):b=new l(o,f,s.count*c),m=new ot(b,c,g);if(s.sparse!==void 0){const p=sl.SCALAR,x=sr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,A=new x(a[1],v,s.sparse.count*p),M=new l(a[2],_,s.sparse.count*c);o!==null&&(m=new ot(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,T=A.length;S<T;S++){const w=A[S];if(m.setX(w,M[S*c]),c>=2&&m.setY(w,M[S*c+1]),c>=3&&m.setZ(w,M[S*c+2]),c>=4&&m.setW(w,M[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=dd[f.magFilter]||xn,h.minFilter=dd[f.minFilter]||xi,h.wrapS=pd[f.wrapS]||gs,h.wrapT=pd[f.wrapT]||gs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==rn&&h.minFilter!==xn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(b){const m=new zt(b);m.needsUpdate=!0,f(m)}),t.load(sa.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),mi(u,a),u.userData.mimeType=a.mimeType||hw(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new wn,Hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Zh,Hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return wt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){const u=s[lt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],an),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,gt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);const h=r.alphaMode||rl.OPAQUE;if(h===rl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===rl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==_n&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==_n&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==_n){const u=r.emissiveFactor;o.emissive=new Me().setRGB(u[0],u[1],u[2],an)}return r.emissiveTexture!==void 0&&a!==_n&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,gt)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&as(s,u,r),u})}createUniqueName(e){const t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return md(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=lw(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=md(new Qe,l,t),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?aw(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const b=h[d],m=a[d];let p;const x=l[d];if(m.mode===Tn.TRIANGLES||m.mode===Tn.TRIANGLE_STRIP||m.mode===Tn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ty(b,x):new $e(b,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Tn.TRIANGLE_STRIP?p.geometry=Xf(p.geometry,xp):m.mode===Tn.TRIANGLE_FAN&&(p.geometry=Xf(p.geometry,oh));else if(m.mode===Tn.LINES)p=new Gp(b,x);else if(m.mode===Tn.LINE_STRIP)p=new Qh(b,x);else if(m.mode===Tn.LINE_LOOP)p=new sy(b,x);else if(m.mode===Tn.POINTS)p=new Sn(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&cw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),mi(p,r),m.extensions&&as(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&as(s,u[0],r),u[0];const f=new Et;r.extensions&&as(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(bt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new sc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const u=a[l];if(u){o.push(u);const f=new Je;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jh(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],g=s.samplers[d.sampler],b=d.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],b=u[3],m=u[4],p=[];for(let x=0,v=f.length;x<v;x++){const _=f[x],A=d[x],M=g[x],S=b[x],T=m[x];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const w=n._createAnimationTracks(_,A,M,S,T);if(w)for(let y=0;y<w.length;y++)p.push(w[y])}return new jy(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,uw)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Bp:l.length>1?h=new Et:l.length===1?h=l[0]:h=new Rt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),mi(h,r),r.extensions&&as(n,h,r),r.matrix!==void 0){const u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Et;n.name&&(r.name=s.createUniqueName(n.name)),mi(r,n),n.extensions&&as(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof Hn||f instanceof zt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];zi[r.path]===zi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(zi[r.path]){case zi.weights:l=mr;break;case zi.rotation:l=gr;break;case zi.position:case zi.scale:l=br;break;default:switch(n.itemSize){case 1:l=mr;break;case 2:case 3:default:l=br;break}break}const h=s.interpolation!==void 0?rw[s.interpolation]:da,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const g=new l(c[f]+"."+zi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Mh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof gr?sw:am;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function dw(i,e,t){const n=e.attributes,s=new In;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){const h=Mh(sr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new D,c=new D;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const b=Mh(sr[f.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Qn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function md(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=yh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ut.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),mi(i,e),dw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ow(i,e.targets,t):i})}var gd=function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var x=new Uint8Array(p.length),v=0;v<p.length;++v){var _=p.charCodeAt(v);x[v]=_>96?_-97:_>64?_-39:_+4}for(var A=0,v=0;v<p.length;++v)x[A++]=x[v]<60?n[x[v]]:(x[v]-60)*64+x[++v];return x.buffer.slice(0,A)}function c(p,x,v,_,A,M){var S=r.exports.sbrk,T=v+3&-4,w=S(T*_),y=S(A.length),L=new Uint8Array(r.exports.memory.buffer);L.set(A,y);var U=p(w,v,_,y,A.length);if(U==0&&M&&M(w,T,_),x.set(L.subarray(w,w+v*_)),S(w-S(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var x={object:new Worker(p),pending:0,requests:{}};return x.object.onmessage=function(v){var _=v.data;x.pending-=_.count,x.requests[_.id][_.action](_.value),delete x.requests[_.id]},x}function g(p){for(var x="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+m.toString(),v=new Blob([x],{type:"text/javascript"}),_=URL.createObjectURL(v),A=0;A<p;++A)u[A]=d(_);URL.revokeObjectURL(_)}function b(p,x,v,_,A){for(var M=u[0],S=1;S<u.length;++S)u[S].pending<M.pending&&(M=u[S]);return new Promise(function(T,w){var y=new Uint8Array(v),L=f++;M.pending+=p,M.requests[L]={resolve:T,reject:w},M.object.postMessage({id:L,count:p,size:x,source:y,mode:_,filter:A},[y.buffer])})}function m(p){a.then(function(){var x=p.data;try{var v=new Uint8Array(x.count*x.size);c(r.exports[x.mode],v,x.count,x.size,x.source,r.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:v},[v.buffer])}catch(_){self.postMessage({id:x.id,count:x.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,x,v,_,A){c(r.exports.meshopt_decodeVertexBuffer,p,x,v,_,r.exports[l[A]])},decodeIndexBuffer:function(p,x,v,_){c(r.exports.meshopt_decodeIndexBuffer,p,x,v,_)},decodeIndexSequence:function(p,x,v,_){c(r.exports.meshopt_decodeIndexSequence,p,x,v,_)},decodeGltfBuffer:function(p,x,v,_,A,M){c(r.exports[h[A]],p,x,v,_,r.exports[l[M]])},decodeGltfBufferAsync:function(p,x,v,_,A){return u.length>0?b(p,x,v,h[_],l[A]):a.then(function(){var M=new Uint8Array(p*x);return c(r.exports[h[_]],M,p,x,v,r.exports[l[A]]),M})}}}();const bd=new WeakMap,pw=i=>{let e=bd.get(i);return e||(e=i.buildings.map(t=>{const n=t.ring.map(r=>r[0]),s=t.ring.map(r=>r[1]);return{ring:t.ring,kind:t.kind,top:Math.min(...t.ring.map(([r,a])=>At(i,r,a)))+t.h,box:[Math.min(...n),Math.max(...n),Math.min(...s),Math.max(...s)]}}),bd.set(i,e),e)};function vd(i,e,t){const n=e.x,s=-e.z,r=t.x,a=-t.z,o=r-n,c=a-s,l=[Math.min(n,r),Math.max(n,r),Math.min(s,a),Math.max(s,a)];for(const h of pw(i))if(!(h.box[1]<l[0]||h.box[0]>l[1]||h.box[3]<l[2]||h.box[2]>l[3])&&!(Math.min(e.y,t.y)>=h.top))for(let u=0;u<h.ring.length;u++){const[f,d]=h.ring[u],[g,b]=h.ring[(u+1)%h.ring.length],m=g-f,p=b-d,x=o*p-c*m;if(Math.abs(x)<1e-9)continue;const v=((f-n)*p-(d-s)*m)/x,_=((f-n)*c-(d-s)*o)/x;if(!(v<=.01||v>=.99||_<0||_>1)&&e.y+v*(t.y-e.y)<h.top)return h}return null}const mw=i=>i.kind==="terminal"?"the terminal":i.kind==="hangar"?"a hangar":i.kind==="garage"?"a parking garage":"a building";let It,ya,wh;const om=new Mn(1,1),hc=[];function gw(i,e,t){It=i,ya=e,wh=t}function rr(i){if(!It||!ya||!wh)return Promise.resolve();const e=It.getRenderTarget();It.setRenderTarget(om);try{return It.compileAsync(i,wh,ya).catch(t=>console.warn("[settle] compile",t))}catch(t){return console.warn("[settle] compile",t),Promise.resolve()}finally{It.setRenderTarget(e)}}function cm(i){if(!It)return;const e=new Set;i.traverse(t=>{for(const n of[].concat(t.material??[]))for(const s of Object.values(n)){const r=s;if(!r?.isTexture||e.has(r))continue;e.add(r);const a=r.image;a&&(a.width??0)>0&&a.complete!==!1&&It.initTexture(r)}})}const bw=new _n,lm=new Jt;lm.layers.enableAll();function Ma(i){if(!It)return;const e=[];i.traverse(l=>{e.push([l,l.visible,l.frustumCulled]),l.frustumCulled=!1;const h=l;l.visible=!(h.isPoints||h.isLine||h.isSprite||h.isInstancedMesh)});const t=i,n=!t.isScene,s=n?new $h:t,r=i.parent,a=s.overrideMaterial;s.overrideMaterial=bw,n&&s.add(i);const o=It.getRenderTarget(),c=It.shadowMap.autoUpdate;It.shadowMap.autoUpdate=!1,It.setRenderTarget(om);try{It.render(s,lm)}finally{It.setRenderTarget(o),It.shadowMap.autoUpdate=c,s.overrideMaterial=a,n&&(s.remove(i),r?.add(i));for(const[l,h,u]of e)l.visible=h,l.frustumCulled=u}}async function vw(){if(!It||!ya||!It.shadowMap.enabled)return;const i=new Map,e=new Set,t=[],n=r=>{let a=i.get(r);return a||(a=r.clone(),a.onBeforeCompile=r.onBeforeCompile,a.customProgramCacheKey=r.customProgramCacheKey,i.set(r,a)),a};ya.traverse(r=>{const a=r;if(!(a.isMesh||r.isPoints||r.isLine||r.isSprite)||!a.material)return;const o=[].concat(a.material),c=a.geometry,l=o.map(u=>u.uuid).join()+r.type+!!r.instanceColor+(c?Object.keys(c.attributes).join()+Object.keys(c.morphAttributes).join():"");if(e.has(l))return;e.add(l);const h=r.clone(!1);h.material=Array.isArray(a.material)?a.material.map(n):n(a.material),t.push(h)});const s=[];for(let r=0;r<t.length&&(await hm("low programs",!0),!!It.shadowMap.enabled);r+=12){const a=new Et;a.add(...t.slice(r,r+12)),It.shadowMap.enabled=!1;try{s.push(rr(a))}finally{It.shadowMap.enabled=!0}}await Promise.all(s)}const ra=[];let aa=null,xd=0;function Yo(i,e,t={}){ra.push({name:i,run:e,...t})}const hm=(i,e=!1)=>new Promise(t=>Yo(i,t,{quiet:e})),xw=i=>"requestIdleCallback"in window?requestIdleCallback(i,{timeout:250}):setTimeout(i,0);function _w(){if(aa||!ra.length||performance.now()-xd<16)return;const i=ra.findIndex(t=>!t.when||t.when());if(i<0)return;const e=ra.splice(i,1)[0];aa=e,xw(async()=>{const t=performance.now();try{await e.run()}catch(n){console.warn("[settle]",e.name,n)}hc.push({at:Math.round(t),name:e.name,ms:Math.round(performance.now()-t)}),aa=null,xd=performance.now()})}const yw=()=>!!aa&&!aa.quiet||ra.some(i=>!i.quiet&&(!i.when||i.when())),Mw={city:"Still loading the city…",planes:"Still painting the planes…",device:"Adjusting for this device…"},oa=new Map;function _d(i,e){oa.set(i,e)}function um(i){oa.delete(i)}let fs=null,_o=0,Js=!1,fm=null;function ww(i){fm=i}function Sw(i){if(fs??=document.getElementById("settle"),!fs)return;const e=[...oa.values()].includes("device")?"device":oa.size?[...oa.values()][0]:yw()?"city":fm?.()??null;e?(_o||(_o=i),i-_o>1e3&&((!Js||e==="device")&&(fs.textContent=Mw[e]),Js||(fs.classList.add("show"),Js=!0))):(_o=0,Js&&(fs.classList.remove("show"),Js=!1))}const Aw=()=>Js&&fs?fs.textContent??"":"",Ew=15,Tw=1e3,dm=45e3,yd=25e3;function Rw(i){const e=Math.min(Math.max((i-yd)/(dm-yd),0),1);return 1-e*e*(3-2*e)}function Cw(i){return i.lat!=null&&i.lon!=null&&(i.seen_pos??0)<=Ew}function Pw(i,e,t,n){if(!(!i||e-i.t<=0||e-i.t>6e4||Math.hypot(t-i.x,n-i.y)<50))return(Math.atan2(t-i.x,n-i.y)*180/Math.PI+360)%360}const Lw=void 0;function Md(i){const e=new Qe;for(const t of["position","normal","uv"]){const n=i.getAttribute(t);if(!n)continue;const s=new Float32Array(n.count*n.itemSize);for(let r=0;r<n.count;r++)for(let a=0;a<n.itemSize;a++)s[r*n.itemSize+a]=n.getComponent(r,a);e.setAttribute(t,new ot(s,n.itemSize))}i.index&&e.setIndex(i.index.clone());for(const t of i.groups)e.addGroup(t.start,t.count,t.materialIndex);return e}function wd(i,e){i.updateMatrixWorld(!0);const t=new Je().copy(i.matrixWorld).invert(),n=new Map,s=new Map;i.traverse(r=>{const a=r;if(!a.isMesh)return;const o=new Je().multiplyMatrices(t,a.matrixWorld);if(Array.isArray(a.material)){const f=new $e(Md(a.geometry).applyMatrix4(o),a.material);f.castShadow=f.receiveShadow=!0,e.add(f);return}let c=Md(a.geometry).applyMatrix4(o);if(c.getAttribute("normal")||(c.index&&(c=c.toNonIndexed()),c.computeVertexNormals()),!c.index){const f=c.getAttribute("position").count,d=f>65535?new Uint32Array(f):new Uint16Array(f);for(let g=0;g<f;g++)d[g]=g;c.setIndex(new ot(d,1))}c.getAttribute("uv")||c.setAttribute("uv",new We(new Float32Array(c.getAttribute("position").count*2),2));for(const f of Object.keys(c.attributes))["position","normal","uv"].includes(f)||c.deleteAttribute(f);c.clearGroups();const l=a.material,h=[l.type,l.color?.getHexString(),l.map?.uuid,l.roughnessMap?.uuid,l.metalnessMap?.uuid,l.normalMap?.uuid,l.roughness?.toFixed(2),l.metalness?.toFixed(2),l.side,l.transparent,l.opacity,l.vertexColors,l.emissive?.getHexString(),l.clearcoat].join("|"),u=s.get(h)??(s.set(h,l),l);(n.get(u)??n.set(u,[]).get(u)).push(c)});for(const[r,a]of n){const o=a.length===1?a[0]:$n(a);if(!o)continue;const c=new $e(o,r);c.castShadow=c.receiveShadow=!0,e.add(c)}}let yo,Iw=0;const ol=new Map;function Dw(i,e){yo||(yo=new Worker(new URL("/assets/simplify.worker-CfInnyGY.js",import.meta.url),{type:"module"}),yo.onmessage=s=>{const r=s.data,a=ol.get(r.id);if(ol.delete(r.id),!a)return;if(r.error){console.warn("[cargo-road] simplify",r.error),a(null);return}const o=new Qe;o.setAttribute("position",new ot(r.pos,3)),o.setAttribute("normal",new ot(r.nrm,3)),o.setAttribute("uv",new ot(r.uv,2)),o.setIndex(new ot(r.index,1)),a(o)});const t=Iw++,n=s=>new Float32Array(i.getAttribute(s).array);return new Promise(s=>{ol.set(t,s);const r=n("position"),a=n("normal"),o=n("uv"),c=i.index?Uint32Array.from(i.index.array):void 0;yo.postMessage({id:t,pos:r,nrm:a,uv:o,index:c,share:e},[r.buffer,a.buffer,o.buffer,...c?[c.buffer]:[]])})}function pm(i){i.boundingSphere||i.computeBoundingSphere(),i.boundingBox||i.computeBoundingBox();for(const e of[...Object.values(i.attributes),i.index])e&&e.array&&(e.array=null);i.userData.freed=!0}const Nw=typeof screen<"u"&&Math.min(screen.width,screen.height)<=500;function Uw(i){const e=new Set;i.traverse(t=>{for(const n of[].concat(t.material??[]))for(const s of Object.values(n)){const r=s;if(!r?.isTexture||e.has(r))continue;e.add(r);const a=r.image;if(a?.width){if(Nw&&a.width>256){const o=document.createElement("canvas");o.width=Math.round(a.width/2),o.height=Math.round(a.height/2),o.getContext("2d").drawImage(a,0,0,o.width,o.height),a.close?.(),r.image=o}r.onUpdate=()=>{const o=r.image;o.close?o.close():o.getContext&&(o.width=o.height=1),r.onUpdate=()=>{}}}}})}function Fw(i){const e=new Set,t=new Set,n=new Set;for(const s of[i.obj,i.fades])s?.traverse(r=>{const a=r;if(a.isMesh){a.userData.gone=!0,e.add(a.geometry);for(const o of[].concat(a.material)){t.add(o);for(const c of Object.values(o))c?.isTexture&&n.add(c)}}});e.forEach(s=>s.dispose()),t.forEach(s=>s.dispose()),n.forEach(s=>s.dispose())}function Ow(i,e,t){const n=Math.atan(i/Math.max(e,1))*180/Math.PI*60;return n>=6&&t>=8||n>=12&&t>=3||n>=16&&t>=-1?2:n>=3&&t>=4||n>=6&&t>=1.5?1:0}const kw=["#8e8e93","#ff9f0a","#30d158"];function Bw(i){if(i==="C17")return 52;const e=(i??"").slice(0,3);return{A38:80,B74:65,B77:65,A35:65,A34:65,B78:60,A33:60,B76:48,A30:48,A31:48,B73:36,B38:36,B39:36,A32:36,A20:36,A21:36,B75:36,E19:30,E29:30,BCS:30,E17:26,E75:26,E70:26,CRJ:25,CR9:25,DH8:25,AT7:25}[e]??35}const hi={obj:new Et,bottom:0,crown:new D,taxiAt:new D,navs:[],length:0,span:0,contacts:[]},Sd=()=>hm("plane model",!0);async function Ad(i,e=async()=>{}){const t=new Et;t.add(i),t.updateMatrixWorld(!0),t.traverse(G=>{const z=G;z.isMesh&&(z.castShadow=z.receiveShadow=!0)});const n=[];t.traverse(G=>{G.name.startsWith("gear-")&&n.push(G)});const s=[];for(const G of n){const z=new In().setFromObject(G),P=z.getCenter(new D),C=new Et;C.name="pivot-"+G.name,C.position.set(P.x,z.max.y,P.z),t.add(C),C.updateMatrixWorld(!0),C.attach(G),s.push(C)}const r=new In().setFromObject(t).min.y;for(const G of s)G.removeFromParent();const a=new In().setFromObject(t),o=a.getSize(new D);for(const G of s)t.add(G);const c=a.getCenter(new D),l=o.x,h=Math.min(l*.044,3.2);let u=1/0,f=0,d=0,g=1/0,b=-1/0,m=-1/0;t.updateMatrixWorld(!0);const p=new D;t.traverse(G=>{const z=G,P=z.isMesh?z.geometry.getAttribute("position"):void 0;if(P)for(let C=0;C<P.count;C+=1)p.fromBufferAttribute(P,C).applyMatrix4(z.matrixWorld),Math.abs(p.z)>a.max.z-.6&&(u=Math.min(u,p.y),f+=p.x,d++),Math.abs(p.z)<.6&&p.y<c.y+o.y*.1&&p.x>b&&(b=p.x,g=p.y),Math.abs(p.z)<1&&Math.abs(p.x-c.x)<1&&p.y>m&&(m=p.y)}),await e();const x=d?f/d:c.x+o.x*.12,v=d?u+.15:c.y;isFinite(b)||(b=a.max.x,g=c.y);const _=[{at:new D(x,v,a.max.z-.3),color:16722474,kind:"steady"},{at:new D(x,v,a.min.z+.3),color:2817882,kind:"steady"},{at:new D(b+.1,g,0),color:16777215,kind:"steady"},{at:new D(c.x,a.min.y+o.y*.42,0),color:16724e3,kind:"beacon"},{at:new D(c.x-o.x*.05,a.min.y+.3,0),color:16724e3,kind:"beacon"},{at:new D(x,v,a.max.z-.2),color:16777215,kind:"strobe"},{at:new D(x,v,a.min.z+.2),color:16777215,kind:"strobe"}];for(const G of[h+.8,-(h+.8)])_.push({at:new D(a.min.x+l*.42,-h*.6,G),color:16777215,kind:"landing"});const A=s.find(G=>G.name.includes("nose")),M=A?A.position.x-.25:a.min.x+l*.12;let S=1/0;t.traverse(G=>{const z=G,P=z.isMesh?z.geometry.getAttribute("position"):void 0;if(P){for(let C=G;C;C=C.parent)if(C.name.startsWith("pivot")||C.name.startsWith("gear"))return;for(let C=0;C<P.count;C++)p.fromBufferAttribute(P,C).applyMatrix4(z.matrixWorld),Math.abs(p.x-M)<.6&&Math.abs(p.z)<1&&(S=Math.min(S,p.y))}});const T=new D(M,isFinite(S)?Math.max(r+.6,Math.min(r+2.2,S-.3)):r+2.2,0);_.push({at:T,color:16774617,kind:"taxi"});const w=s.map(G=>[G.position.x,r]);await e();const y=new Et;for(const G of s){G.removeFromParent();const z=new Et;z.name=G.name,z.position.copy(G.position),wd(G,z),y.add(z)}await e();const L=new Et;L.name="hi",wd(t,L),y.add(L);const U=new Et;U.name="lo",U.visible=!1;const O=new Et;O.name="shade";const V=new _n({colorWrite:!1});for(const G of L.children){G.castShadow=!1;const z=new $e(G.geometry,G.material);z.castShadow=!1,z.receiveShadow=!0,U.add(z);const P=new $e(G.geometry,V);P.castShadow=!0,P.receiveShadow=!1,P.layers.set(1),O.add(P),!Array.isArray(G.material)&&G.geometry.groups.length===0&&(G.geometry.index?.count??G.geometry.getAttribute("position").count)>=3e3&&Dw(G.geometry,.2).then(C=>{!C||G.userData.gone||(z.geometry=C,P.geometry=C,Yo("simplified body",()=>{Ma(new $e(C)),Ma(new $e(G.geometry)),pm(G.geometry)},{quiet:!0}))})}return y.add(U,O),{obj:y,bottom:r,crown:new D(c.x,isFinite(m)?m:c.y,0),taxiAt:T,navs:_,length:o.x,span:o.z,contacts:w}}const Xs=2e4;function zw(i,e){const t=i?.cr?.fade;if(!t)return 1;const n=Math.min(t[0]!=null?(e-t[0])/2e4:1,t[1]!=null?(t[1]-e)/2e4:1);return Math.min(Math.max(n,0),1)}const Gw=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),Hw=i=>i.cr?.look?.type??(i.t?D1[i.t]??i.t:""),ui=.3048,jr=.514444,Vw=28.5;class Ww{constructor(e,t,n){this.scene=e,this.stage=t,this.labels=n,this.leaders=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.leaders.classList.add("leaders"),n.appendChild(this.leaders)}fallback;protos=new Map;asked=new Set;glow=Jn();night=0;selected=null;showLabels=!0;leaders;live=new Map;extra;showGhosts=!1;ghostOffset=0;summonId;async load(e){const t=await new ud().setMeshoptDecoder(gd).loadAsync(e);t.scene.traverse(n=>{const s=n;if(s.isMesh)for(const r of[s.material].flat())r.map&&(r.map.anisotropy=8)}),this.fallback=await Ad(t.scene),this.dressed=this.dress(this.fallback),this.dressed.add(new uh(new Go({map:this.smoke,transparent:!0,depthWrite:!1,opacity:0})))}dressed;warmUp(){return this.fallback&&this.dressed?Promise.all([this.warm(this.fallback),rr(this.dressed)]):Promise.resolve()}protoFor(e){const t=this.protos.get(e.key);return t===void 0?hi:t??this.fallback??hi}renderer;loading=!0;buildStats(){const e=new Set([...this.live.values()].filter(t=>Math.hypot(t.shown.x,t.shown.z)<4e3).map(t=>t.key));return{wanted:e.size,done:[...e].filter(t=>this.protos.has(t)).length}}async warm(e){if(!this.renderer)return;const t=e.obj;Ma(t),cm(t);const n=new Et;t.traverse(s=>{const r=s;if(!r.isMesh||Array.isArray(r.material))return;const a=r.material.clone();a.transparent=!0,a.opacity=0;const o=new $e(r.geometry,a);o.castShadow=r.castShadow,o.receiveShadow=r.receiveShadow,n.add(o)}),e.fades=n,await Promise.all([rr(t),rr(n)])}loader=new ud().setMeshoptDecoder(gd);async fetchModel(e){try{const t=(await this.loader.loadAsync(e)).scene;return Uw(t),t}catch(t){return console.warn("[cargo-road] model",e,t),null}}used=new Map;swept=0;sweep(){const e=Date.now();for(const s of this.live.values())this.used.set(s.key,e);if(e-this.swept<1e4)return;this.swept=e;const t=Number(new URLSearchParams(location.search).get("evict")??120)*1e3,n=new Set([...this.live.values()].map(s=>s.proto));for(const[s,r]of this.protos)!r||r===hi||r===this.fallback||n.has(r)||e-(this.used.get(s)??0)<t||(this.protos.delete(s),this.asked.delete(s),this.used.delete(s),Fw(r),hc.push({at:Math.round(performance.now()),name:"model let go",ms:0}))}building=!1;tries=new Map;buildNext(){if(this.building)return;let e,t=1/0;for(const s of this.live.values()){if(this.protos.has(s.key)||this.asked.has(s.key))continue;const r=Math.hypot(s.shown.x,s.shown.z);r<t&&(t=r,e=s)}if(!e)return;const n=e.key;this.asked.add(n),this.building=!0,(typeof e.want=="string"?this.fetchModel(e.want):Lw.model(...e.want)).then(async s=>{const r=s?await Ad(s,this.loading?void 0:Sd):null;if(r)this.loading||await Sd(),await this.warm(r),this.protos.set(n,r),this.tries.delete(n);else if(typeof e.want=="string"){const a=(this.tries.get(n)??0)+1;this.tries.set(n,a),setTimeout(()=>this.asked.delete(n),Math.min(6e4,5e3*2**(a-1)))}else this.protos.set(n,null);setTimeout(()=>{this.building=!1},this.loading?0:150)})}dress(e){const t=e.obj.clone(!0);if(e!==hi){const n=[];t.traverse(s=>{const r=s;if(!r.isMesh||Array.isArray(r.material))return;const a=r.material.clone();a.transparent=!0,a.opacity=0,n.push([r,r.material,a]),r.material=a}),t.userData.fade={start:performance.now()/1e3,swaps:n}}return t.userData.phases=e.navs.map(()=>Math.random()),t.add(Xw(e.navs.filter(n=>n.kind==="landing").map(n=>n.at)),qw(this.glow,e.taxiAt,e.bottom)),t}en(e,t){const[n,s]=this.stage.origin;return[(t-s)*Math.cos(n*Math.PI/180)*111320,(e-n)*110540]}shadowRange={m:1500,agl:300};onFeed;summonUntil=Number(localStorage.getItem("summonUntil")??0);summonedLast=0;async poll(){const e=new URLSearchParams;this.showGhosts&&this.ghostOffset&&e.set("ghostOffset",String(this.ghostOffset));const t=this.summonId&&(Date.now()<this.summonUntil||this.summonedLast>0)?_h(`/summoned?summon=${encodeURIComponent(this.summonId)}`).then(f=>f.ok?f.json():{}).catch(()=>({})):Promise.resolve({}),n=await _h(e.size?`/feed?${e}`:"/feed");if(!n.ok)throw new Error(`feed ${n.status}`);const s={...await n.json(),...await t};this.summonedLast=s.summoned?.length??0;for(const f of[...s.ac??[],...s.ghosts??[],...s.summoned??[]]){const d=f.cr?.look;d?.model&&(d.model=cd(d.model)),d?.drawing&&(d.drawing=cd(d.drawing))}const[r,a]=s.origin?this.en(s.origin[0],s.origin[1]):[0,0];if(r||a)for(const f of s.ac??[]){const d=f.cr;d&&(d.trail&&(d.trail=d.trail.map((g,b)=>b%3===1?g+r:b%3===2?g+a:g)),d.taxi?.route&&(d.taxi.route=d.taxi.route.map((g,b)=>g+(b%2?a:r))),d.taxi?.target&&(d.taxi.target={...d.taxi.target,x:d.taxi.target.x+r,y:d.taxi.target.y+a}))}this.onFeed?.(s);const o=s.now??Date.now();let c=0;const l=this.showGhosts?(s.ghosts??[]).filter(f=>f.ghost):[],h=(s.summoned??[]).filter(f=>f.summon);this.dropGhosts(new Set([...l,...h].map(f=>f.hex)));for(const f of[...s.ac??[],...this.extra?.(o)??[],...l,...h]){if(!Cw(f)){const C=this.live.get(f.hex);C?.fixes.at(-1)?.ground&&(C.seen=Date.now());continue}const d=f.cr,[g,b]=d?this.en(d.lat,d.lon):this.en(f.lat,f.lon);if(Math.hypot(g,b)>25e3)continue;const m=f.nav_qnh,p=f.alt_geom!=null?f.alt_geom*ui+Vw:typeof f.alt_baro=="number"?f.alt_baro*ui-(m?(1013.25-m)*8.3:0):0,x=At(this.stage,g,b),v=this.live.get(f.hex)?.fixes.at(-1),_=o-(f.seen_pos??0)*1e3,A=f.alt_baro!=="ground"&&!!v?.ground&&p-this.stage.groundM-x<15&&(f.baro_rate??0)<300,M=d?d.ground||A:f.alt_baro==="ground"||A,S=M?x:Math.max(d?.h??p-this.stage.groundM,x),T=f.track??f.true_heading??(M?void 0:Pw(v,_,g,b))??(v?v.trk*180/Math.PI:0),w={t:_,x:g,y:b,z:S,v:(f.gs??0)*jr,trk:T*Math.PI/180,climb:M?0:d?.vs??(f.baro_rate??f.geom_rate??0)*ui/60,ground:M,...M&&f.true_heading!=null?{hdg:f.true_heading*Math.PI/180}:{}};let y=this.live.get(f.hex);const L=f.cr?.look;let U="",O;if(L?.model&&(U=L.key,O=L.model),y&&O&&U!==y.key&&(y.key=U,y.want=O),!y&&this.fallback){if(!O)continue;const C={key:U,want:O},q=this.protoFor(C),Q=this.dress(q);this.scene.add(Q);const J=document.createElement("div");J.className="tag",this.labels.appendChild(J),y={key:U,want:O,proto:q,hex:f.hex,name:"",label:"",labelHead:"",obj:Q,fixes:[],shown:new D(g,S,-b),heading:w.trk,pitch:0,ground:M,seen:Date.now(),tag:J},this.live.set(f.hex,y)}if(!y)continue;const V=this.protoFor(y);if(V!==y.proto&&!(V===hi&&y.proto!==hi)){const C=this.dress(V);C.position.copy(y.obj.position),C.rotation.copy(y.obj.rotation),this.scene.remove(y.obj),this.scene.add(C),y.obj=C,y.proto=V,y.casts=void 0}const G=y.fixes[y.fixes.length-1],z=f.true_heading!=null&&f.track!=null&&!M?qs(f.true_heading*Math.PI/180,f.track*Math.PI/180):null;y.crab=z!=null&&Math.abs(z)<=30*Math.PI/180?(y.crab??0)+(z-(y.crab??0))*.35:0;const P=!G||w.t-G.t>=Tw;if(G&&P&&G.ground!==w.ground&&(y.phase=w.ground?"arriving":"leaving"),!G&&M){const C=f.cr?.trail??[],q=[];for(let J=0;J+2<C.length;J+=3)C[J]<w.t-1e3&&C[J]>w.t-6e4&&q.push({t:C[J],x:C[J+1],y:C[J+2],z:At(this.stage,C[J+1],C[J+2]),v:0,trk:w.trk,climb:0,ground:!0});const Q=[...q,w];for(let J=0;J<q.length;J++){const xe=Q[J+1],ue=xe.x-q[J].x,X=xe.y-q[J].y;q[J].v=Math.hypot(ue,X)/Math.max((xe.t-q[J].t)/1e3,.5),q[J].trk=Math.atan2(ue,X)}y.fixes.push(...q)}P&&(y.fixes.push(w),y.curveChanged=!0,y.fixes.length>10&&y.fixes.splice(0,y.fixes.length-10)),G||y.shown.copy(this.at(y,Date.now()-Xs).pos),y.seen=Date.now(),y.ac=f,y.ghost=f.ghost,y.summon=f.summon,y.name=f.summon?f.summon.airline:(f.flight??f.r??f.hex).trim(),y.labelHead=f.ghost?`<i class="gh">GHOST</i> ${Xr(y.name)}<small>${f.ghost.year} · ${Xr(f.ghost.from)} → ${Xr(f.ghost.to)}`:f.summon?`<i class="sm">SUMMONED</i> ${Xr(f.summon.airline)}<small>${[f.summon.scheme,f.summon.typeName].filter(Boolean).map(C=>Xr(C)).join(" · ")}`:`${y.name}<small>${f.staged?"staged · ":""}${Hw(f)}`,y.tag.classList.toggle("ghost",!!f.ghost),y.tag.classList.toggle("summon",!!f.summon),!f.ghost&&!f.summon&&c++}const u=f=>{const d=f.fixes.at(-1);return Date.now()-f.seen>Xs+4e4||!f.ghost&&!f.summon&&!!d&&!d.ground&&o-d.t>dm};for(const[f,d]of this.live)u(d)&&(this.scene.remove(d.obj),d.pool&&this.scene.remove(d.pool),d.tag.remove(),this.live.delete(f));return this.sweep(),c}fadeOut(e,t){let n=e.obj.userData.out;if(t>=1){if(n){for(const[s,r,a]of n)s.material=r,a.dispose();e.obj.userData.out=void 0}return}if(!n){n=[];const s=r=>!!r&&r!==e.obj&&(r.name==="shade"||!!r.userData.beam||!!r.userData.pool||s(r.parent));e.obj.traverse(r=>{const a=r;if(!a.isMesh||Array.isArray(a.material)||s(a))return;const o=a.material.clone();o.transparent=!0,n.push([a,a.material,o]),a.material=o}),e.obj.userData.out=n}for(const[,s,r]of n)r.opacity=s.opacity*t}dropGhosts(e){for(const[t,n]of this.live)(n.ghost||n.summon)&&!e.has(t)&&(this.scene.remove(n.obj),n.pool&&this.scene.remove(n.pool),n.tag.remove(),this.live.delete(t))}setGhosts(e){this.showGhosts=e,e||this.dropGhosts(new Set([...this.live.values()].filter(t=>t.summon).map(t=>t.hex)))}at(e,t){const n=e.fixes,s=Math.max(0,n.findLastIndex(u=>u.t<=t)),r=n[s],a=n[s+1];if(a&&a.t-r.t>500&&a.t-r.t<9e4&&t>=r.t){const u=(a.t-r.t)/1e3,f=(t-r.t)/(a.t-r.t),d=f*f*f-2*f*f+f,g=-2*f*f*f+3*f*f,b=f*f*f-f*f;let m=[Math.sin(r.trk)*r.v,Math.cos(r.trk)*r.v],p=[Math.sin(a.trk)*a.v,Math.cos(a.trk)*a.v];if(r.ground&&a.ground&&r.v<40*jr&&a.v<40*jr){const U=Math.hypot(a.x-r.x,a.y-r.y),O=2*U/u,V=(G,z,P)=>{const C=z&&G.t-z.t<3e4?z:G,q=P&&P.t-G.t<3e4?P:G,Q=q.x-C.x,J=q.y-C.y,xe=Math.hypot(Q,J),ue=Math.min(G.v,O);return xe>.5&&ue>.3?[Q/xe*ue,J/xe*ue]:[0,0]};m=V(r,n[s-1],a),p=V(a,r,n[s+2])}const x=r.x+m[0]*d*u+(a.x-r.x)*g+p[0]*b*u,v=r.y+m[1]*d*u+(a.y-r.y)*g+p[1]*b*u,_=r.z+r.climb*d*u+(a.z-r.z)*g+a.climb*b*u,A=3*f*f-4*f+1,M=-6*f*f+6*f,S=3*f*f-2*f,T=m[0]*A*u+(a.x-r.x)*M+p[0]*S*u,w=m[1]*A*u+(a.y-r.y)*M+p[1]*S*u,y=Math.hypot(T,w)>.5?Math.atan2(T,w):r.trk+qs(a.trk,r.trk)*f,L=r.hdg!=null&&a.hdg!=null?r.hdg+qs(a.hdg,r.hdg)*f:void 0;return{pos:new D(x,_,-v),trk:y,climb:r.climb+(a.climb-r.climb)*f,ground:r.ground&&a.ground,v:r.v+(a.v-r.v)*f,hdg:L}}const o=t<r.t?r:n[n.length-1],c=o.ground?Math.max(0,Math.min((t-o.t)/1e3,300)):Math.max(-Xs,Math.min((t-o.t)/1e3,300));let l=o.v*c,h=o.v;if(o.ground&&o.v<40*jr)l=o.v*3*(1-Math.exp(-c/3)),h=o.v*Math.exp(-c/3);else if(o.ground){const u=Math.max(2,o.v/6),f=o.v/u,d=Math.min(c,f);l=o.v*d-u*d*d/2,h=o.v-u*d}return{pos:new D(o.x+Math.sin(o.trk)*l,o.z+o.climb*c,-(o.y+Math.cos(o.trk)*l)),trk:o.trk,climb:o.climb,ground:o.ground,v:h,hdg:o.hdg}}busyNear(e){for(const t of this.live.values()){if((t.fixes[t.fixes.length-1]?.v??0)<3)continue;const s=t.obj.position.distanceTo(e);if(s<300||!t.ground&&s<1500)return!0}return!1}pick(e,t,n,s,r){for(const d of this.tagRects)if(e>=d.r[0]-4&&e<=d.r[2]+4&&t>=d.r[1]-4&&t<=d.r[3]+4)return d.hex;const a=new bM;a.setFromCamera(new ie(e/s*2-1,1-t/r*2),n);const o=[...this.live.values()].map(d=>d.obj),c=d=>{for(;d;d=d.parent)if(!d.visible||d.userData.pool||d.userData.beam)return!1;return!0},l=[];for(const d of o)d.traverse(g=>{g.isMesh&&!g.geometry.userData.freed&&l.push(g)});const h=a.intersectObjects(l,!1).find(d=>d.object.isMesh&&!d.object.isSprite&&c(d.object));if(h)for(const d of this.live.values()){let g=h.object;for(;g&&g!==d.obj;)g=g.parent;if(g)return d.hex}let u=null;const f=new D;for(const d of this.live.values())for(const g of[2,25]){if(f.set(d.shown.x,d.shown.y+g,d.shown.z).project(n),f.z>1)continue;const b=Math.hypot((f.x+1)/2*s-e,(1-f.y)/2*r-t-(g===25?-12:0));b<40&&(!u||b<u.d)&&(u={hex:d.hex,d:b})}return u?.hex??null}groundHeading(e,t,n,s){const r=e.gh&&s>=e.gh.at&&s-e.gh.at<5?e.gh:void 0;if(!t.ground&&(!r||s-r.groundAt>8))return e.gh=void 0,null;const a=this.at(e,n-500).pos,o=(t.pos.x-a.x)/.5,c=-(t.pos.z-a.z)/.5,l=Math.hypot(o,c),h=e.ac?.cr?.nose,u=Math.atan2(o,c),f=r&&l<4&&Math.abs(qs(u,r.heading))>120*Math.PI/180,d=h!=null&&l<1?h*Math.PI/180:t.ground&&t.hdg!=null?t.hdg:l>1?f?u+Math.PI:u:h!=null?h*Math.PI/180:r?.heading??t.trk;let g=d,b=!1,m;if(r){const p=qs(d,r.heading),x=(30-22*bt.clamp((l-8)/32,0,1))*Math.PI/180*(s-r.at);if(!t.ground||r.turning)b=!t.ground||Math.abs(p)>.5*Math.PI/180;else if(Math.abs(p)>3*Math.PI/180){const v=p>0?1:-1;m=r.off?.side===v?r.off:{since:s,side:v},b=s-m.since>=.6,b&&(m=void 0)}g=b?r.heading+bt.clamp(p,-x,x):r.heading}return e.gh={heading:g,at:s,groundAt:t.ground?s:r?.groundAt??s,turning:b,off:m},g}lightN=0;lightPos=new Float32Array(3*600);lightCol=new Float32Array(3*600);lightSize=new Float32Array(600);lightGeo=(()=>{const e=new Qe;return e.setAttribute("position",new ot(this.lightPos,3)),e.setAttribute("color",new ot(this.lightCol,3)),e.setAttribute("psize",new ot(this.lightSize,1)),e})();lightsObj;light(e,t,n,s){if(this.lightN>=600)return;const r=this.lightN++,a=new Me(t);this.lightPos.set([e.x,e.y,e.z],r*3),this.lightCol.set([a.r*n,a.g*n,a.b*n],r*3),this.lightSize[r]=s}lightsDone(){if(!this.lightsObj){const e=new wn({size:1,vertexColors:!0,map:this.glow,transparent:!0,blending:sn,depthWrite:!1});e.onBeforeCompile=t=>{t.vertexShader=`attribute float psize;
`+t.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},this.lightsObj=new Sn(this.lightGeo,e),this.lightsObj.frustumCulled=!1,this.scene.add(this.lightsObj)}this.lightGeo.setDrawRange(0,this.lightN);for(const e of["position","color","psize"])this.lightGeo.getAttribute(e).needsUpdate=!0}orbN=0;orbPos=new Float32Array(3*300);orbSize=new Float32Array(300);orbCol=new Float32Array(3*300);orbGeo=(()=>{const e=new Qe;return e.setAttribute("position",new ot(this.orbPos,3)),e.setAttribute("psize",new ot(this.orbSize,1)),e.setAttribute("color",new ot(this.orbCol,3)),e})();orbObj;orbDay=Td(!1);orbNight=Td(!0);orb(e,t,n){if(this.orbN>=300)return;const s=this.orbN++,r=new Me(n);this.orbPos.set([e.x,e.y,e.z],s*3),this.orbSize[s]=t*Math.min(devicePixelRatio,2),this.orbCol.set([r.r,r.g,r.b],s*3)}orbsDone(){if(!this.orbObj){const e=new wn({size:1,map:this.orbDay,vertexColors:!0,sizeAttenuation:!1,transparent:!0,depthWrite:!1});e.onBeforeCompile=t=>{t.vertexShader=`attribute float psize;
`+t.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},this.orbObj=new Sn(this.orbGeo,e),this.orbObj.frustumCulled=!1,this.orbObj.renderOrder=3,this.scene.add(this.orbObj)}this.orbObj.material.map=this.night>.5?this.orbNight:this.orbDay,this.orbGeo.setDrawRange(0,this.orbN),this.orbGeo.getAttribute("position").needsUpdate=!0,this.orbGeo.getAttribute("psize").needsUpdate=!0,this.orbGeo.getAttribute("color").needsUpdate=!0}poolTex=Kw();puffs=[];smoke=Jn();puff(e,t){const n=performance.now()/1e3,s=new D(Math.cos(e.heading),0,Math.sin(e.heading)).multiplyScalar(e.proto.span*.35);for(const[r,a]of[[0,0],[1,.15],[-1,.15]]){const o=new uh(new Go({map:this.smoke,color:new Me(.88,.88,.88),transparent:!0,depthWrite:!1,opacity:0})),c=new D(e.shown.x,t+.8,e.shown.z).addScaledVector(s,r);o.position.copy(c),this.scene.add(o),this.puffs.push({sp:o,at:n,start:c,lag:a})}}puffFrame(e,t,n){this.puffs=this.puffs.filter(s=>{const r=(e-s.at-s.lag)/3.5;if(r>=1)return this.scene.remove(s.sp),s.sp.material.dispose(),!1;const a=Math.max(r,0),o=1.5+5.5*Math.sqrt(a),c=t.fov*Math.PI/180/n*s.sp.position.distanceTo(t.position);return s.sp.position.set(s.start.x,s.start.y+2.5*a,s.start.z),s.sp.scale.setScalar(Math.max(o,2.5*c)),s.sp.material.opacity=r<0?0:.55*(1-a)**1.5*(1-.65*this.night),!0})}blips(e=2){return[...this.live.values()].map(t=>({id:t.hex,name:t.ghost?"Ghost":t.summon?"Summoned":t.name,bearing:(Math.atan2(t.shown.x,-t.shown.z)*180/Math.PI+360)%360,track:t.heading*180/Math.PI,km:Math.hypot(t.shown.x,t.shown.z)/1e3,ground:t.ground,upM:t.shown.y+4-e,sel:t.hex===this.selected,vis:t.vis??0}))}frame(e,t,n){const s=performance.now()/1e3,r=new D,a=performance.timeOrigin+performance.now()-Xs;this.buildNext(),this.puffFrame(s,e,n),this.lightN=0,this.orbN=0;const o=[];for(const c of this.live.values()){if(!c.fixes.length)continue;const l=this.protoFor(c);if(l!==c.proto){const te=this.dress(l);this.scene.remove(c.obj),this.scene.add(te),c.obj=te,c.proto=l,c.casts=void 0}const h=this.at(c,a),u=At(this.stage,h.pos.x,-h.pos.z);(h.ground||h.pos.y<u)&&(h.pos.y=u);const f=h.pos.clone(),d=c.last!==void 0&&s-c.last<1;if(d||(c.off=void 0,c.armed=!1),d&&c.lastRaw&&c.lastT!==void 0&&c.curveChanged){const te=this.at(c,c.lastT),Ue=te.pos,ee=At(this.stage,Ue.x,-Ue.z);(te.ground||Ue.y<ee)&&(Ue.y=ee);const ye=c.lastRaw.clone().sub(Ue);if(ye.length()>.5){const He=(c.off?c.off.v.clone().multiplyScalar(Ed(c.off,s)):new D).add(ye),Ae=Math.max(h.v,5);c.off={v:He,at:s,secs:Math.min(60,Math.max(7,3*He.length()/Ae))}}}if(c.curveChanged=!1,c.lastRaw=f,c.lastT=a,c.last=s,c.off){const te=Ed(c.off,s);h.pos.addScaledVector(c.off.v,te),te<=0&&(c.off=void 0)}const g=At(this.stage,h.pos.x,-h.pos.z);if(h.pos.y=h.ground?g:Math.max(h.pos.y,g),h.ground&&!c.ground&&d&&c.shown.y-g>.05&&(c.settle={h:Math.min(c.shown.y-g,3),at:s},c.off&&(c.off.v.y=0)),c.settle){const te=1-(s-c.settle.at)/.6;te>0&&h.ground?h.pos.y=g+c.settle.h*te*te:c.settle=void 0}c.shown.copy(h.pos),c.heading=this.groundHeading(c,{...h,pos:f},a,s)??h.trk,c.ground=h.ground;const b=h.v,m=h.pos.y-u,p=h.climb*60/ui,x=b/jr,v=!h.ground&&x>60&&p<-50&&m>.3,_=h.ground||m<2.4&&p<300&&!v,A=te=>bt.clamp(te,0,1);let M=_?0:Math.atan2(h.climb,Math.max(b,30))+(2.5+2.5*A((250-x)/80)+3*A((p-300)/1200))*Math.PI/180;if(v&&m<12&&(M+=2*A((12-m)/10)*Math.PI/180),m<3&&x>80){const te=this.at(c,a+3500),Ue=te.pos.y-At(this.stage,te.pos.x,-te.pos.z);!te.ground&&Ue>1.5&&(M=Math.max(M,9*Math.PI/180))}!_&&p>300&&m<60&&x>80&&(M=Math.max(M,9*Math.PI/180));const S=Math.min(s-(c.pitchAt??s),.5);c.pitchAt=s;const T=(_&&M<c.pitch&&x>40?1.5:3)*Math.PI/180*S;c.pitch+=bt.clamp((M-c.pitch)*(1-Math.exp(-S/1.2)),-T,T),c.obj.position.set(c.shown.x,c.shown.y-c.proto.bottom,c.shown.z);const w=c.shown.y-u;c.proto.length&&(c.pool||(c.pool=new $e(Yw,new _n({map:this.poolTex,color:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),c.pool.renderOrder=1,this.scene.add(c.pool)),c.pool.position.set(c.shown.x,u+.15,c.shown.z),c.pool.rotation.set(-Math.PI/2,0,-c.heading),c.pool.scale.set(c.proto.span*.45,c.proto.length,1),c.pool.material.opacity=.5*(.5+.5*(1-this.night))*Math.max(0,1-w/40)*(c.alpha??1),c.pool.visible=w<40),w>3?c.armed=!0:c.armed&&w<=2.25&&(c.armed=!1,h.climb<=.5&&this.puff(c,u)),c.lastAgl=w;const y=c.fixes[c.fixes.length-1],L=c.ghost||c.summon?zw(c.ac,Date.now()-Xs):y.ground?1:Rw(Date.now()-y.t),U=c.alpha=L<(c.alpha??1)?L:Math.min(L,(c.alpha??1)+S),O=c.obj.userData.fade;if(O){const te=Math.min((s-O.start)/1,1),Ue=te>=1&&U>=1;for(const[ee,ye,Le]of O.swaps)Le.opacity=ye.opacity*te*te*(3-2*te)*U,Ue&&(ee.material=ye,Le.dispose());Ue&&(c.obj.userData.fade=void 0)}else this.fadeOut(c,U);const V=this.at(c,a-1e3).trk,G=qs(h.trk,V);let z=_?0:Math.atan(b*G/9.81);Math.abs(z)<3*Math.PI/180&&(z=0),z=bt.clamp(z,-35*Math.PI/180,35*Math.PI/180),c.roll=(c.roll??0)+(z-(c.roll??0))*(1-Math.exp(-S/1.5)),c.crabNow=(c.crabNow??0)+((_?0:c.crab??0)-(c.crabNow??0))*(1-Math.exp(-S/2)),c.seed??=[...c.hex].reduce((te,Ue)=>te*31+Ue.charCodeAt(0)&65535,0)/6553.6;const P=(te,Ue)=>Math.sin(s*2*Math.PI/te+c.seed*Ue),C=A((6e3-(h.pos.y+this.stage.groundM)/ui)/5e3),q=(_?0:(.25+.75*C)*(c.hex===this.selected?1.4:.8))*Math.PI/180,Q=q*(1.3*P(5.3,1.7)+.6*P(2.9,3.1)+.3*P(1.7,5.3)),J=q*(.35*P(6.1,2.3)+.2*P(3.7,4.1)),xe=q*(.4*P(7.3,2.9)+.2*P(4.3,1.3));if(c.obj.rotation.set(0,-(Math.PI/2+c.heading+c.crabNow+xe),0),c.obj.rotateZ(-(c.pitch+J)),c.obj.rotateX(-(c.roll+Q)),c.proto.contacts.length&&w<5){const te=-(c.pitch+J),Ue=Math.min(...c.proto.contacts.map(([ee,ye])=>ee*Math.sin(te)+ye*Math.cos(te)));c.obj.position.y+=Math.max(0,c.proto.bottom-Ue)*(1-w/5)}Gw&&this.checkGrounded(c,h,u,f,a);const ue=h.ground&&x<1.5,X=h.ground&&x>=35,se=new ie(e.position.x-c.shown.x,-(e.position.z-c.shown.z)),$=new ie(Math.sin(c.heading),Math.cos(c.heading)),Z=c.shown.distanceTo(e.position),me=se.length()>1?se.clone().normalize().dot($):0;let be=0;if((!h.ground||X)&&c.shown.y/ui<1e4&&b>(X?10:30)){const te=bt.clamp((me-.7)/.27,0,1),Ue=bt.clamp((25e3-Z)/21e3,0,1);be=Math.max(te*te*(.25+.75*Ue),X?.35:.2)}const _e=Math.cos(35*Math.PI/180),Pe=bt.clamp((me-_e)/(1-_e),0,1),K=h.ground&&!ue&&this.night>.05,oe=Math.max(c.shown.y,0)/ui,N=h.climb*60/ui,Ce=N>300||c.phase==="leaving"&&oe<3e3&&N>-300,fe=h.ground?1:bt.clamp(Ce?(350-oe)/250:(2200-oe)/400,0,1),we=e.fov*Math.PI/180/n*c.obj.position.distanceTo(e.position);for(const te of c.obj.children){if(te.name.startsWith("pivot-gear")){te.visible=fe>.02,te.scale.y=Math.max(fe,.02);continue}if(te.userData.beam){const Ue=te.material;Ue.uniforms.k.value=be*this.night*U,te.visible=be*this.night*U>.01;continue}if(te.userData.pool){te.material.opacity=.5*this.night*U,te.visible=K;continue}}const ge=c.shown.distanceTo(e.position)<this.shadowRange.m&&(c.lastAgl??0)<this.shadowRange.agl&&U>.6;if(ge!==c.casts){c.casts=ge;const te=c.obj.getObjectByName("shade");te&&(te.visible=ge);for(const Ue of c.obj.children)Ue.name.startsWith("pivot")&&Ue.traverse(ee=>{ee.isMesh&&(ee.castShadow=ge)})}c.obj.updateMatrixWorld();const Oe=c.asPlane===!1?[]:c.obj.userData.phases;c.asPlane!==!1&&c.proto.navs.forEach((te,Ue)=>{const ee=te.kind,ye=s+(Oe?.[Ue]??0);if(c.ghost&&(ee==="beacon"||ee==="strobe"))return;let Le=ee==="steady"?1:ee==="beacon"?!ue&&ye%1.1<.12?1:0:ee==="strobe"?(!h.ground||X)&&ye%1.3<.06?1:0:ee==="landing"?be:K?.9*(.35+.65*Pe):0;if(ee==="steady"&&this.night<.05&&(Le=0),Le<=.01)return;const He=ee==="steady"?this.night:ee==="landing"||ee==="taxi"?Math.min(1,Le*(.45+.55*this.night)):.35+.65*this.night,Ae=ee==="landing"?bt.clamp((me-.7)/.27,0,1):ee==="taxi"?Pe:0,it=ee==="steady"?1:ee==="landing"?1.6*(.35+.65*Ae):ee==="taxi"?1.3*(.4+.6*Ae):1.4,Ze=ee==="landing"?1+1.7*Le*Ae*(this.night>.5?1.5:1):ee==="taxi"?1+2*Pe:1;let dt=it*Ze*Math.max(1.2,5*we)*(.5+.5*this.night);(ee==="landing"||ee==="taxi")&&(dt=Math.min(dt,(8+26*Ae*Math.min(Le*1.4,1))*we));const W=c.obj.localToWorld(te.at.clone());let Ee=1,ne=0;if(ee==="landing"){const le=c.obj.worldToLocal(e.position.clone()),Te=Math.atan2(le.z,Math.max(-le.x,.001))*180/Math.PI;if(Math.sign(le.z)!==Math.sign(te.at.z)&&(ne=bt.clamp((Math.abs(Te)-1.5)/6,0,1)),ne>=1)return}if((ee==="landing"||ee==="taxi")&&Ae>0&&ne===0){const le=e.position.clone().sub(W),Te=le.length(),Ie=Math.min(c.proto.length*.7*Ae,Te*.5);W.addScaledVector(le.normalize(),Ie),Ee=(Te-Ie)/Te}this.light(W,te.color,He*(1-ne)*U,Ee*dt/Math.tan(e.fov*Math.PI/360))});const Re=c.obj.position.distanceTo(e.position),I=c.proto.span/Math.max(Re*2*Math.tan(e.fov*Math.PI/360),1)*n,R=c.ground&&Math.hypot(c.shown.x,c.shown.z)<3500,Y=c.hex===this.selected;c.asPlane=c.proto!==hi&&(Y||R||I>=(c.asPlane?7:9)),c.obj.visible=c.asPlane,c.pool&&(c.pool.visible=c.pool.visible&&c.asPlane);const ae=c.obj.getObjectByName("hi"),pe=c.obj.getObjectByName("lo");if(ae&&pe){const te=I>=(ae.visible?130:180);ae.visible=te,pe.visible=!te}if(!c.obj.userData.simple){let te=!0;for(const Ue of["lo","shade"]){const ee=c.obj.getObjectByName(Ue),ye=c.proto.obj.getObjectByName(Ue);!ee||!ye||(ee.children.forEach((Le,He)=>{const Ae=ye.children[He]?.geometry;Ae&&(Le.geometry=Ae)}),ye.children.some((Le,He)=>Le.geometry===ae?.children[He]?.geometry&&(Le.geometry.index?.count??Le.geometry.getAttribute("position").count)>=3e3&&!Array.isArray(Le.material))&&(te=!1))}te&&(c.obj.userData.simple=!0)}const ce=Math.atan2(c.shown.y-e.position.y,Math.hypot(c.shown.x-e.position.x,c.shown.z-e.position.z))*180/Math.PI;if(c.vis=Ow(Bw(c.ac?.t),Re,ce),!c.asPlane){const te=Math.max(Re/1e3,.1),Ue=Math.min(12,te>15?Math.max(7,22-Re/2500):16*Math.sqrt(15/te));U>.05&&this.orb(c.shown,Ue*U,kw[c.vis])}c.asPlane?r.copy(c.proto.crown).applyMatrix4(c.obj.matrixWorld):r.copy(c.shown),r.project(e);const Be=c.hex===this.selected,Se=r.z<1&&Math.abs(r.x)<1.2&&Math.abs(r.y)<1.2&&(Be||this.showLabels)&&c.proto!==hi;if(c.tag.style.display=Se&&U>.02?"":"none",c.tag.classList.toggle("sel",Be),c.tag.style.opacity=U<1?U.toFixed(2):"",Se){const te=c.ground||c.shown.y<3;if(!Be)c.hidden=void 0;else if(!c.hiddenAt||s-c.hiddenAt>.5||s<c.hiddenAt){c.hiddenAt=s;const ye=new D(c.shown.x,c.shown.y+2.5,c.shown.z),Le=ye.clone().setY(c.shown.y+Math.max(5,c.proto.length*.25)),He=vd(this.stage,e.position,ye);c.hidden=He&&vd(this.stage,e.position,Le)?mw(He):null}c.label=`${c.labelHead}${te?" · on the ground":` · ${(Math.round((c.shown.y+this.stage.groundM)/ui/100)*100).toLocaleString("en-US")} ft`}</small>${c.hidden?`<em class="hid">Behind ${c.hidden} from here</em>`:""}`,c.tag.dataset.l!==c.label&&(c.tag.innerHTML=c.label,c.tag.dataset.l=c.label,c.tagSize=void 0);const Ue=(r.x+1)/2*t,ee=(1-r.y)/2*n;o.push({p:c,x:Ue,y:ee-jw,ax:Ue,ay:ee,sel:Be,d:c.obj.position.distanceTo(e.position)})}}this.declutter(o),this.lightsDone(),this.orbsDone()}floaters=[];floating=new Set;checkGrounded(e,t,n,s,r){const a=e.obj.position.y+e.proto.bottom,o=a-n,c=e.fixes.findLast(f=>f.t<=r);if(!(e.ground||c?.ground&&t.v<30)||e.proto===hi||o<=2){o<1&&this.floating.delete(e.hex);return}if(this.floating.has(e.hex))return;this.floating.add(e.hex);const l=f=>Math.round(f*100)/100,h=Date.now(),u={hex:e.hex,name:e.name,at:new Date().toISOString(),up:l(o),floor:l(n),ground:t.ground,shown:e.shown.toArray().map(l),raw:s.toArray().map(l),off:e.off?{v:e.off.v.toArray().map(l),age:l(performance.now()/1e3-e.off.at),secs:l(e.off.secs)}:null,pitch:l(e.pitch*180/Math.PI),phase:e.phase,quiet:e.ac?.cr?.quiet,alt:e.ac?.alt_baro,fixes:e.fixes.map(f=>({ago:l((h-Xs-f.t)/1e3),x:l(f.x),y:l(f.y),z:l(f.z),climb:l(f.climb),ground:f.ground,v:l(f.v)}))};this.floaters.push(u),console.warn("[cargo-road] floating on the ground",JSON.stringify(u))}tagUnder(e,t){return this.tagRects.some(n=>e>=n.r[0]-4&&e<=n.r[2]+4&&t>=n.r[1]-4&&t<=n.r[3]+4)}tagRects=[];tagAt=performance.now();declutter(e){e.sort((a,o)=>Number(o.sel)-Number(a.sel)||a.d-o.d);const t=performance.now(),n=Math.min((t-this.tagAt)/1e3,.1);this.tagAt=t;const s=[],r=[];this.tagRects=[];for(const a of e){const[o,c]=a.p.tagSize??=[a.p.tag.offsetWidth,a.p.tag.offsetHeight],l=c+3,h=x=>[a.x-o/2-2,a.y-x*l-c-1,a.x+o/2+2,a.y-x*l+1],u=x=>{const v=h(x);return!s.some(_=>v[0]<_[2]&&v[2]>_[0]&&v[1]<_[3]&&v[3]>_[1])},f=a.p.tagLevel,g=(f!=null?[f,...[0,1,2,3,4,5].filter(x=>x!==f)]:[0,1,2,3,4,5]).find(u);if(g==null){if(a.p.tagMiss=(a.p.tagMiss??0)+1,!a.sel&&a.p.tagMiss>15){a.p.tag.style.display="none",a.p.tagLevel=void 0,a.p.tagLift=void 0;continue}if(!a.sel&&a.p.tagLevel==null){a.p.tag.style.display="none";continue}}else a.p.tagMiss=0,a.p.tagLevel=g;const b=a.p.tagLevel??0;s.push(h(b));const m=b*l;a.p.tagLift=a.p.tagLift==null?m:a.p.tagLift+(m-a.p.tagLift)*(1-Math.exp(-n/.1));const p=Math.max(a.y-a.p.tagLift,(a.p.tagSize?.[1]??0)+4);a.p.tag.style.transform=`translate3d(${a.x.toFixed(1)}px, ${p.toFixed(1)}px, 0) translate(-50%, -100%)`,this.tagRects.push({hex:a.p.hex,r:[a.x-o/2,p-c,a.x+o/2,p]}),a.ay-p>4&&r.push(`<line${a.p.hidden?' class="hid"':""} x1="${a.x.toFixed(1)}" y1="${p.toFixed(1)}" x2="${a.ax.toFixed(1)}" y2="${a.ay.toFixed(1)}"/>`)}this.leaders.innerHTML=r.join("")}}const jw=18,qs=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e)),Ed=(i,e)=>{const t=Math.min(Math.max((e-i.at)/i.secs,0),1);return 1-t*t*(3-2*t)};function Xw(i){const e=new Et;e.userData.beam=!0;const t=new qt({uniforms:{k:{value:0}},transparent:!0,depthWrite:!1,blending:sn,side:Zt,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float k; varying vec2 vUv; void main(){ float a = pow(clamp(vUv.y, 0.0, 1.0), 2.5) * 0.22 * clamp(k, 0.0, 1.0); gl_FragColor = vec4(vec3(1.0, 0.97, 0.9) * a, a); }"}),n=new oc(7,90,24,1,!0).rotateZ(-Math.PI/2).translate(-45,0,0);for(const r of i){const a=new $e(n,t);a.position.copy(r),a.rotation.z=-.05,e.add(a)}const s=new $e(new Qe,t);return s.userData.beam=!0,s.add(e),s}function qw(i,e,t){const n=new $e(new Ri(70,30).rotateX(-Math.PI/2),new _n({map:i,color:16774617,transparent:!0,depthWrite:!1,blending:sn,opacity:.5}));return n.position.set(e.x-35,t+.2,0),n.userData.pool=!0,n.renderOrder=2,n}const Yw=new Ri(1,1);function Kw(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d");for(const t of[1,.75,.5]){const n=e.createRadialGradient(32,32,0,32,32,32*t);n.addColorStop(0,"rgba(0,0,0,0.33)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new Ci(i)}function Td(i){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d");if(i){const s=t.createRadialGradient(32,32,0,32,32,31);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.3,"rgba(255,255,255,0.8)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,64,64)}else{const s=t.createRadialGradient(32,32,14,32,32,31);s.addColorStop(0,"rgba(255,255,255,0.4)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,64,64),t.beginPath(),t.arc(32,32,21,0,Math.PI*2),t.fillStyle="rgba(0,0,0,0.35)",t.fill(),t.beginPath(),t.arc(32,32,19,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.beginPath(),t.arc(32,32,15,0,Math.PI*2),t.fillStyle="rgb(22,26,36)",t.fill()}const n=new Ci(e);return n.colorSpace=gt,n}const Xr=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),qr=90,$w="rgba(41,43,48,0.92)";class Jw{constructor(e,t,n){this.turn=t,this.face=n,this.canvas.className="compass",e.appendChild(this.canvas),this.menu.className="pick",this.menu.hidden=!0,e.appendChild(this.menu),addEventListener("pointerdown",r=>{!this.menu.hidden&&!this.menu.contains(r.target)&&(this.menu.hidden=!0)},!0);const s=this.canvas;s.addEventListener("pointerdown",r=>{this.drag={x:r.clientX,moved:!1},s.setPointerCapture(r.pointerId)}),s.addEventListener("pointermove",r=>{if(!this.drag)return;const a=r.clientX-this.drag.x;Math.abs(a)>3&&(this.drag.moved=!0),this.drag.moved&&(this.turn(-a*(2*qr)/s.clientWidth),this.drag.x=r.clientX)}),s.addEventListener("pointerup",r=>{const a=this.drag;if(this.drag=null,!a||a.moved)return;const o=s.getBoundingClientRect(),c=r.clientX-o.left,l=r.clientY-o.top,h=this.placed.map(u=>({b:u.b,d:Math.hypot(u.x-c,u.y-l)})).filter(u=>u.d<22).sort((u,f)=>u.d-f.d);h.length===1||h.length>1&&h[1].d-h[0].d>10?this.face(h[0].b):h.length>1&&this.choose(h.map(u=>u.b),r.clientX-o.left)})}canvas=document.createElement("canvas");ctx=this.canvas.getContext("2d");blips=[];placed=[];drag=null;menu=document.createElement("div");choose(e,t){this.menu.replaceChildren(...e.slice(0,8).map(n=>{const s=document.createElement("button");return s.innerHTML=`<b>${n.name}</b><small>${n.ground?"on the ground":`${Math.round(n.upM/.3048/100)*100} ft`} · ${n.km.toFixed(1)} km</small>`,s.addEventListener("click",()=>{this.menu.hidden=!0,this.face(n)}),s})),this.menu.style.left=`${Math.min(Math.max(t-90,0),this.canvas.clientWidth-180)}px`,this.menu.hidden=!1}set(e){this.blips=e}draw(e,t){const n=this.canvas,s=Math.min(devicePixelRatio,2),r=n.clientWidth,a=n.clientHeight;n.width!==Math.round(r*s)&&(n.width=Math.round(r*s),n.height=Math.round(a*s));const o=this.ctx;o.setTransform(s,0,0,s,0,0),o.clearRect(0,0,r,a),o.fillStyle=$w,Zw(o,0,0,r,a,14),o.fill();const c=f=>r/2+cl(f-e)/qr*(r/2),l=r*Math.min(t/(2*qr),1);o.fillStyle="rgba(255,255,255,0.12)",o.fillRect(r/2-l/2,0,l,a),o.fillStyle="rgba(255,255,255,0.35)",o.fillRect(r/2-.5,0,1,a),o.fillStyle="rgba(255,255,255,0.25)",o.fillRect(10,a-9,r-20,1),o.textAlign="center",o.textBaseline="top";for(let f=0;f<360;f+=5){const d=cl(f-e);if(Math.abs(d)>qr)continue;const g=c(f),b=["N","NE","E","SE","S","SW","W","NW"][f/45]??"";b?(o.font=`${b.length===1?800:600} 10px ui-rounded, -apple-system, system-ui, sans-serif`,o.fillStyle=b==="N"?"rgba(255,70,70,0.95)":"rgba(235,235,245,0.6)",o.fillText(b,g,4)):(o.fillStyle="rgba(235,235,245,0.25)",o.fillRect(g-.5,4,1,f%15===0?6:3))}o.textBaseline="alphabetic",o.font="600 10px -apple-system, system-ui, sans-serif",o.fillStyle="rgba(235,235,245,0.7)",o.textAlign="right",o.fillText(`${Math.round((e+360)%360)}°`,r-10,a-13),this.placed=[];const h=[...this.blips].sort((f,d)=>f.km-d.km),u=[];for(const f of[...h].reverse()){const d=cl(f.bearing-e),g=Math.abs(d)>qr-4,b=g?d<0?16:r-16:c(f.bearing),m=f.ground?a-15:30-Math.min(8,8/Math.max(f.km,1)),p=f.ground?9:Math.max(10,18-f.km*.6),x=["#8e8e93","#ff9f0a","#30d158"][f.vis??0];if(o.save(),o.translate(b,m),o.rotate((f.track-e)*Math.PI/180),o.scale(p/20,p/20),o.fillStyle=x,o.globalAlpha=g?.6:1,o.fill(Qw),o.restore(),g){o.fillStyle=x,o.globalAlpha=.8,o.beginPath();const v=d<0?-1:1;o.moveTo(b+v*11,m),o.lineTo(b+v*6,m-4),o.lineTo(b+v*6,m+4),o.fill(),o.globalAlpha=1}f.sel&&(o.strokeStyle="rgba(214,226,240,0.9)",o.lineWidth=1.5,o.beginPath(),o.arc(b,m,p*.75+3,0,Math.PI*2),o.stroke()),this.placed.push({b:f,x:b,y:m})}o.textAlign="center",o.font="600 9px -apple-system, system-ui, sans-serif",o.fillStyle="#fff";for(const f of this.placed.slice().reverse()){if(u.length>=3)break;const d=o.measureText(f.b.name).width,g=f.x-d/2,b=f.x+d/2;if(u.some(p=>g<p.x1+6&&b>p.x0-6))continue;const m=f.b.ground?f.y-8:f.y+16;o.fillText(f.b.name,Math.min(Math.max(f.x,d/2+6),r-d/2-6),m),u.push({x0:g,x1:b})}}}const cl=i=>(i+540)%360-180;function Zw(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}const Qw=new Path2D("M0,-10 C1.2,-10 1.5,-8 1.5,-6 L1.5,-2 L9,2.5 L9,4.5 L1.5,2.5 L1.2,7 L4,9 L4,10.3 L0,9.3 L-4,10.3 L-4,9 L-1.2,7 L-1.5,2.5 L-9,4.5 L-9,2.5 L-1.5,-2 L-1.5,-6 C-1.5,-8 -1.2,-10 0,-10 Z"),ll=76,hl=.3048;function Rd(i,e,t){const n=document.createElement("canvas"),s=64+i.length*44;n.width=s,n.height=96;const r=n.getContext("2d");return r.fillStyle=e,r.fillRect(0,0,s,96),r.strokeStyle=t,r.lineWidth=4,r.strokeRect(6,6,s-12,84),r.fillStyle=t,r.font='700 64px "Helvetica Neue", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText(i,s/2,52),n}class eS{faces=[];rect=new Map;add(e,t){this.faces.some(n=>n.key===e)||this.faces.push({key:e,c:t()})}build(){let n=0,s=0,r=0;const a=[];for(const u of this.faces)n+u.c.width+8>1024&&(n=0,s+=r+8,r=0),a.push([n,s]),n+=u.c.width+8,r=Math.max(r,u.c.height);const o=2**Math.ceil(Math.log2(s+r+8)),c=document.createElement("canvas");c.width=1024,c.height=o;const l=c.getContext("2d");this.faces.forEach((u,f)=>{const[d,g]=a[f];l.drawImage(u.c,d,g),l.drawImage(u.c,0,0,1,u.c.height,d-8/2,g,8/2,u.c.height),l.drawImage(u.c,u.c.width-1,0,1,u.c.height,d+u.c.width,g,8/2,u.c.height),this.rect.set(u.key,[d/1024,1-(g+u.c.height)/o,(d+u.c.width)/1024,1-g/o])});const h=new Ci(c);return h.colorSpace=gt,h.anisotropy=8,h}}function tS(i,e,t){const s=At(e,i.at[0],i.at[1]),r=new Je().makeRotationY(-i.towards).setPosition(i.at[0],s,-i.at[1]),[a,o,c,l]=t,h=[0,Math.PI].map(f=>{const d=new Ri(i.widthM,1),g=d.getAttribute("uv");for(let b=0;b<g.count;b++)g.setXY(b,a+g.getX(b)*(c-a),o+g.getY(b)*(l-o));return d.translate(0,0,.127).rotateY(f).translate(0,.45+1/2,0).applyMatrix4(r).toNonIndexed()}),u=[new fn(i.widthM,1,.25).translate(0,.45+1/2,0)];for(const f of[-i.widthM/2+.3,i.widthM/2-.3])u.push(new dn(.05,.05,.45,6).translate(f,.22,0));return{faces:h,body:u.map(f=>(f.deleteAttribute("uv"),f.applyMatrix4(r).toNonIndexed()))}}function nS(i){const e=new Et,t=[],n=new eS,s=[];for(const h of i.runways){const[u,f]=h.pts,d=Math.hypot(f[0]-u[0],f[1]-u[1]),g=(f[0]-u[0])/d,b=(f[1]-u[1])/d,m=h.ref.replace("/","-");n.add("hold"+m,()=>Rd(m,"#c8102e","#ffffff"));const p=_=>(_[0]-u[0])*g+(_[1]-u[1])*b,x=_=>-(_[0]-u[0])*b+(_[1]-u[1])*g;for(const _ of i.paths){if(_.rgb[0]>.8)continue;const A=_.pts;if(A.some(S=>Math.abs(x(S))<h.w/2+5&&p(S)>-30&&p(S)<d+30))for(let S=1;S<A.length;S++){const T=Math.abs(x(A[S-1])),w=Math.abs(x(A[S]));if((T-ll)*(w-ll)>0)continue;const y=(ll-T)/(w-T||1),L=[A[S-1][0]+(A[S][0]-A[S-1][0])*y,A[S-1][1]+(A[S][1]-A[S-1][1])*y],U=p(L);if(U<-20||U>d+20)continue;let O=A[S][0]-A[S-1][0],V=A[S][1]-A[S-1][1];const G=Math.hypot(O,V)||1;O/=G,V/=G,w>T&&(O=-O,V=-V);const z=_.w/2+4,P=Math.atan2(-O,-V);for(const C of[1,-1])s.push({key:"hold"+m,widthM:2.4,at:[L[0]-V*z*C,L[1]+O*z*C],towards:P,red:!0})}}const v=Math.floor(d/(1e3*hl));for(let _=1;_<v;_++){const A=_*1e3*hl;for(const M of[1,-1]){const S=Math.round((d-A)/(1e3*hl));if(S<1)continue;n.add("dist"+S,()=>Rd(String(S),"#111111","#ffffff"));const T=(h.w/2+15)*M,w=[u[0]+g*A-b*T,u[1]+b*A+g*T];s.push({key:"dist"+S,widthM:1.2,at:w,towards:Math.atan2(-g,-b),red:!1})}}}const r=n.build(),a=[],o=[],c=[];for(const h of s){const u=tS(h,i,n.rect.get(h.key));(h.red?a:o).push(...u.faces),c.push(...u.body)}for(const[h,u]of[[a,.35],[o,.25]]){if(!h.length)continue;const f=new wt({map:r,roughness:.6,emissive:16777215,emissiveMap:r,emissiveIntensity:0});f.userData.nightGlow=u,t.push(f),e.add(new $e($n(h),f))}if(c.length){const h=new $e($n(c),new wt({color:2763306,roughness:.7}));h.castShadow=!0,h.userData.minorCaster=!0,e.add(h)}const l=[];for(const h of i.runways){const[u,f]=h.pts,d=Math.hypot(f[0]-u[0],f[1]-u[1]),g=(f[0]-u[0])/d,b=(f[1]-u[1])/d;for(let m=0;m<=d;m+=60)for(const p of[1,-1]){const x=u[0]+g*m-b*p*(h.w/2+1),v=u[1]+b*m+g*p*(h.w/2+1),_=At(i,x,v);l.push(new dn(.04,.05,.3,5).translate(x,_+.15,-v),new _a(.09,6,4).translate(x,_+.35,-v))}}return l.length&&e.add(new $e($n(l.map(h=>h.toNonIndexed())),new wt({color:14275784,roughness:.4,metalness:.2}))),{group:e,glowing:t}}const iS=305,sS=914,ul=30,rS=4,Cd=730,aS=2e3,Mo=30,oS=4.2,cS=300,lS=30,fl=330,Pd=.2,wo=new Me(1,.95,.85),dl=new Me(1,.12,.08),hS=new Me(.15,1,.35);function uS(i){const e=[],t=[],n=[],s=[],r=[0,0],a=(f,d,g,b,m=1,p=-1)=>{let x=1;if(b){const v=r[0]-f,_=r[1]-d,A=Math.hypot(v,_)||1,M=Math.abs((v*b[0]+_*b[1])/A);x=Pd+(1-Pd)*M**4}e.push(f,At(i,f,d)+.4,-d),t.push(g.r,g.g,g.b),n.push(x*m),s.push(p)};for(const f of i.runways){const[d,g]=f.pts,b=Math.hypot(g[0]-d[0],g[1]-d[1]),m=[(g[0]-d[0])/b,(g[1]-d[1])/b],p=(r[0]-d[0])*m[0]+(r[1]-d[1])*m[1];for(let x=ul/2;x<b;x+=ul){const v=p<x?b-x:x,_=v<iS||v<sS&&Math.round(x/ul)%2?dl:wo;a(d[0]+m[0]*x,d[1]+m[1]*x,_,m,.75)}for(const[x,v]of[[d,[-m[0],-m[1]]],[g,m]]){const _=(r[0]-x[0])*v[0]+(r[1]-x[1])*v[1]>0;for(let M=-f.w/2;M<=f.w/2+.1;M+=rS)a(x[0]-v[1]*M,x[1]+v[0]*M,_?hS:dl,v,.8);if(b<aS)continue;const A=Math.floor((Cd-fl)/Mo)+1;for(let M=Mo;M<=Cd;M+=Mo){const S=x[0]+v[0]*M,T=x[1]+v[1]*M,w=Math.abs(M-cS)<1,y=w?lS:oS,L=w?13:5;for(let U=0;U<L;U++){const O=-y/2+y*U/(L-1);a(S-v[1]*O,T+v[0]*O,wo,v,.8)}M>=fl&&a(S,T,wo,v,1.6,(A-1-Math.round((M-fl)/Mo))/A)}}}for(let f=0;f<n.length;f++)for(let d=0;d<3;d++)t[f*3+d]*=n[f];const o=new Qe;o.setAttribute("position",new We(e,3)),o.setAttribute("color",new We(t,3)),o.setAttribute("flash",new We(s,1));const c={night:{value:0},time:{value:0}},l=new wn({size:4,vertexColors:!0,map:Jn(),sizeAttenuation:!1,transparent:!0,blending:sn,depthWrite:!1});l.onBeforeCompile=f=>{Object.assign(f.uniforms,c),f.vertexShader=`attribute float flash;
uniform float time;
varying float vOn;
`+f.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vOn = 1.0;
  if (flash >= 0.0) { float r = fract(time / 0.5) / 0.75; vOn = (r >= flash && r < flash + 0.09) ? 1.0 : 0.0; gl_PointSize *= 1.8; }`),f.fragmentShader=`uniform float night;
varying float vOn;
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb *= 1.6 * night * vOn;`)};const h=new Sn(o,l);h.frustumCulled=!1;const u=new Et;return u.add(h),{group:u,set:(f,d)=>{c.night.value=f,c.time.value=d,u.visible=f>.02}}}const nt=(i,e,t,n={})=>({h:i,along:e,across:t,...n}),fS=[{name:"Foshay Tower",lat:44.97447,lon:-93.27154,groundM:255,lit:[20,125],axisDeg:121,boxy:!0,levels:[nt(0,15,12),nt(110,10.5,8),nt(125,7,5.5),nt(137,.4,.4)]},{name:"Wells Fargo Center",lat:44.97684,lon:-93.27088,groundM:255,lit:[196,230],light:"gold",beacon:!1,tone:.1,axisDeg:30,boxy:!0,levels:[nt(0,30,22),nt(170,30,22),nt(170.5,26,19),nt(195,26,19),nt(195.5,21,16),nt(215,20,15),nt(215.5,14,11),nt(230,12,9),nt(236,4,3)]},{name:"Capella Tower",lat:44.97589,lon:-93.26834,groundM:255,lit:[211,236],light:"cool",beacon:!1,profile:[[0,28],[208,27],...Array.from({length:11},(i,e)=>{const t=e/10;return[208.5+28.5*t,Math.max(27*Math.sqrt(1-t*t),.5)]})]},{name:"U.S. Bank Stadium",lat:44.97355,lon:-93.25745,groundM:250,beacon:!1,tone:-.2,axisDeg:300,boxy:!0,windows:!1,levels:[nt(0,127,120),nt(45,127,120),nt(83,15,25,{shift:110})]},{name:"Cathedral of Saint Paul",lat:44.9466,lon:-93.109,groundM:270,lit:[33,86],beacon:!1,windows:!1,levels:[nt(0,45,35,{square:!0}),nt(32,45,35,{square:!0}),nt(32.2,16,16),nt(48,15.5,15.5),nt(56,14.5,14.5),nt(64,12.5,12.5),nt(71,9.5,9.5),nt(75,5,5),nt(75.5,3.5,3.5),nt(86,2.5,2.5),nt(87,1,1),nt(93,.4,.4)]},{name:"Minnesota State Capitol",lat:44.9552,lon:-93.10222,groundM:255,lit:[27,62],beacon:!1,tone:.3,axisDeg:90,windows:!1,levels:[nt(0,66,34.5,{square:!0}),nt(25,66,34.5,{square:!0}),nt(25.2,15,15),nt(42,15,15),nt(48,13,13),nt(54,10,10),nt(59,5.5,5.5),nt(59.5,3,3),nt(66,2,2),nt(68,.4,.4)]},{name:"First National Bank Building",lat:44.94638,lon:-93.09111,groundM:225,lit:[107,125],light:"red",beacon:!1,axisDeg:55,boxy:!0,levels:[nt(0,28.5,16),nt(104,26,14),nt(104.5,12,3),nt(127,12,3)]}],dS=6371e3,pS=.13,Yr=i=>i*i/(2*dS)*(1-pS);function mm(i){i=i.index?i.toNonIndexed():i,i.computeVertexNormals();const e=i.getAttribute("normal");for(let t=0;t<e.count;t++){const n=e.getX(t),s=e.getY(t),r=e.getZ(t);Math.hypot(n,s,r)>.5||e.setXYZ(t,0,1,0)}return i}function Ys(i,e,t,n,s,r){i=mm(i);const a=i.getAttribute("position").count,o=new Float32Array(a*3),c=new Float32Array(a*4);for(let l=0;l<a;l++)o.set([r.r,r.g,r.b],l*3),c.set([e,t,n,s?1:0],l*4);i.setAttribute("color",new ot(o,3)),i.setAttribute("bldA",new ot(c,4));for(const l of Object.keys(i.attributes))["position","normal","color","bldA"].includes(l)||i.deleteAttribute(l);return i}function mS(i,e){const t=i.getAttribute("position").count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set([e.r,e.g,e.b],s*3);return new ot(n,3)}function Ld(i,e,t,n,s,r,a=1,o=-1/0,c=1/0){const l=e*Math.PI/180,h=Math.sin(l),u=Math.cos(l),f=Math.cos(l),d=-Math.sin(l),g=24,b=M=>{const S=M.square??t,T=[];for(let w=0;w<g;w++){const y=w/g*Math.PI*2;let L=Math.cos(y),U=Math.sin(y);if(S){const P=Math.max(Math.abs(L),Math.abs(U));L/=P,U/=P}const O=L*M.along*a+(M.shift??0),V=U*M.across*a,G=n+h*O+f*V,z=s+u*O+d*V;T.push(new D(G,r+Math.min(Math.max(M.h,o),c),-z))}return T},m=i.filter((M,S)=>!(M.h<o&&i[S+1]&&i[S+1].h<=o)&&!(M.h>c&&i[S-1]&&i[S-1].h>=c)),p=[],x=m.map(b);for(let M=1;M<x.length;M++)for(let S=0;S<g;S++){const T=x[M-1][S],w=x[M-1][(S+1)%g],y=x[M][S],L=x[M][(S+1)%g];p.push(...T.toArray(),...w.toArray(),...L.toArray(),...T.toArray(),...L.toArray(),...y.toArray())}const v=x[x.length-1],_=v.reduce((M,S)=>M.add(S),new D).multiplyScalar(1/g);for(let M=0;M<g;M++)p.push(..._.toArray(),...v[(M+1)%g].toArray(),...v[M].toArray());const A=new Qe;return A.setAttribute("position",new We(p,3)),A}async function gS(i){const e=await(await fetch("/horizon_msp.json")).json(),t=new Et,n=[],s=[],r=[],a=(e.origin[1]-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,o=(e.origin[0]-i.origin[0])*110540,c=e.groundM-i.groundM,l=($,Z=0)=>{const me=(Math.sin($*12.9898)*43758.5453%1+1)%1,be=.74+.1*me+Z*.3;return new Me().setRGB(be*.97,be*.99,be*1.03,gt)};for(const[$,Z,me,be,_e,Pe]of e.skyline){const K=$+a,oe=Z+o,N=Math.hypot(K,oe),Ce=At(i,K,oe)-Yr(N),fe=new fn(Math.max(be,8),me,Math.max(_e,8)).translate(0,me/2,0).rotateY(Math.PI/2-Pe*Math.PI/180).translate(K,Ce,-oe);s.push(Ys(fe,Ce,Ce+me,4,!1,l(K+oe))),me>90&&r.push(K,Ce+me+1,-oe)}const h={warm:16765594,cool:15266047,red:16726570,gold:16762458};for(const $ of fS){const[Z,me]=[($.lon-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,($.lat-i.origin[0])*110540],be=$.groundM-i.groundM-Yr(Math.hypot(Z,me)),_e=$.levels??$.profile.map(([K,oe])=>({h:K,along:oe,across:oe})),Pe=Math.max(..._e.map(K=>K.h));if(s.push(Ys(Ld(_e,$.axisDeg??0,!!$.boxy,Z,me,be),be,be+Pe,4,$.windows===!1,l(Z,$.tone))),$.lit){const K=new wt({color:1118481,emissive:h[$.light??"warm"],emissiveIntensity:0,roughness:.9,transparent:!0,opacity:.85});K.userData.nightGlow=$.light==="red"?1.6:.9,n.push(K);const oe=new $e(mm(Ld(_e,$.axisDeg??0,!!$.boxy,Z,me,be,1.02,$.lit[0],$.lit[1])),K);oe.userData.nightOnly=!0,t.add(oe)}$.beacon!==!1&&r.push(Z,be+Pe+1,-me)}const u=e.tower,f=$=>new Me().setRGB($[0]/255,$[1]/255,$[2]/255,gt),d=(u.ll[1]-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,g=(u.ll[0]-i.origin[0])*110540,b=u.groundM-i.groundM-Yr(Math.hypot(d,g)),m=[],p=[];for(const[$,Z,me,be,_e,Pe,K,oe]of u.boxes){const N=new fn(Z-$,Pe-_e,be-me).translate(d+($+Z)/2,b+(_e+Pe)/2,-(g+(me+be)/2));oe==="glass"?m.push(N.setAttribute("color",mS(N,f(K)))):s.push(Ys(N,b+_e,b+Pe,oe==="office"?4:0,oe!=="office",f(K)))}const x=($,Z,me)=>{const be=$.map(([_e,Pe])=>new ie(Pe/Math.cos(Math.PI/8),_e));return new Wo(be,8,Math.PI/8).translate(d+Z,b,-(g+me))},[v,_]=u.cab.at;p.push(x(u.cab.ring,v,_),x(u.cab.roof,v,_));const A=u.cab.roof[u.cab.roof.length-1];p.push(new ac(A[1]/Math.cos(Math.PI/8),8,Math.PI/8).rotateX(-Math.PI/2).translate(d+v,b+A[0],-(g+_)));for(const $ of p)s.push(Ys($,b+40,b+47,0,!0,f([62,70,82])));const M=new wt({color:f([30,40,56]),roughness:.15,metalness:0,emissive:12572927,emissiveIntensity:0,side:Zt});M.userData.nightGlow=.3,n.push(M),t.add(new $e(x(u.cab.glass,v,_),M));const S=new wt({vertexColors:!0,roughness:.25,metalness:0,emissive:16773336,emissiveIntensity:0});S.userData.nightGlow=.05,n.push(S),t.add(new $e($n(m.map($=>$.toNonIndexed())),S));const T=u.radome,w=[new ie(.01,T.foot),new ie(T.r,T.foot),new ie(T.r,T.foot+.8)];for(let $=1;$<=6;$++){const Z=$/6*Math.PI/2;w.push(new ie(Math.max(T.r*Math.cos(Z),.01),T.foot+.8+(T.top-T.foot-.8)*Math.sin(Z)))}s.push(Ys(new Wo(w,20).translate(d+T.at[0],b,-(g+T.at[1])),b+T.foot,b+T.top,0,!0,f([228,230,234])));for(const[$,Z]of u.masts)s.push(Ys(new dn(.06,.08,4.1,4).translate(d+$,b+46.4+2.05,-(g+Z)),b,b+50.5,0,!0,f([70,70,74])));for(const[$,Z,me]of u.reds)r.push(d+$,b+me,-(g+Z));const y=new $e($n(s),Qp());y.castShadow=!1,y.receiveShadow=!0,t.add(y);const L=new Sn(new Qe().setAttribute("position",new We(r,3)),new wn({color:16722458,size:4,map:Jn(),sizeAttenuation:!1,transparent:!0,blending:sn,depthWrite:!1}));L.userData.nightOnly=!0,t.add(L);const U=new DataView(await(await fetch("/horizon_lights.bin")).arrayBuffer()),O=Math.floor(U.byteLength/5),V=new Float32Array(O*3),G=new Float32Array(O*3);for(let $=0;$<O;$++){const Z=U.getInt16($*5,!0)*2+a,me=U.getInt16($*5+2,!0)*2+o,be=U.getUint8($*5+4),_e=be&1,Pe=be>>1;V.set([Z,At(i,Z,me)+4-Yr(Math.hypot(Z,me)),-me],$*3);const K=([.35,.65,.95][Pe]??.35)*.45,oe=_e?[1,.74,.42]:[1,.93,.8];G.set([oe[0]*K,oe[1]*K,oe[2]*K],$*3)}const z=new wn({size:3,vertexColors:!0,map:Jn(),sizeAttenuation:!1,transparent:!0,blending:sn,depthWrite:!1,opacity:0}),P=new Sn(new Qe().setAttribute("position",new ot(V,3)).setAttribute("color",new ot(G,3)),z);P.frustumCulled=!1,t.add(P);const C={WG:[[0,[1,.98,.92]],[.5,[.35,1,.55]]],SWG:[[0,[1,.98,.92]],[.07,[1,.98,.92]],[.5,[.35,1,.55]]],WY:[[0,[1,.98,.92]],[.5,[1,.82,.3]]],WGY:[[0,[1,.98,.92]],[1/3,[.35,1,.55]],[2/3,[1,.82,.3]]]},q=(e.beacons??[]).map(([$,Z,me,be])=>[$+a,Z+o,me+c,be]),Q=new Float32Array(q.length*3),J=new Float32Array(q.length*3);q.forEach(([$,Z,me],be)=>Q.set([$,Math.max(me,0)+15-Yr(Math.hypot($,Z)),-Z],be*3));const xe=new wn({size:9*Math.min(devicePixelRatio,2),vertexColors:!0,map:Jn(),sizeAttenuation:!1,transparent:!0,blending:sn,depthWrite:!1}),ue=new Qe().setAttribute("position",new ot(Q,3)).setAttribute("color",new ot(J,3)),X=new Sn(ue,xe);X.frustumCulled=!1,t.add(X);const se=q.map(($,Z)=>Z*.37%1);return{group:t,glowing:n,update($,Z,me){z.opacity=$,P.visible=$>.02,X.visible=$>.02,q.forEach(([be,_e,,Pe],K)=>{const oe=Math.atan2(me.x-be,-me.z-_e)/(2*Math.PI),N=(Z/5+se[K])%1;let Ce=0,fe=0,we=0;for(const[ge,Oe]of C[Pe]??C.WG){const Re=Math.abs(((N+ge-oe)%1+1.5)%1-.5),I=Math.exp(-((Re/.025)**2))*$;Ce+=Oe[0]*I,fe+=Oe[1]*I,we+=Oe[2]*I}J.set([Ce,fe,we],K*3)}),ue.getAttribute("color").needsUpdate=!0}}}const bS=[{speed:27,perKm:24,k:1},{speed:24,perKm:24,k:.85},{speed:14.8,perKm:26,k:.7}],pl=[.45,.32,.25,.22,.25,.4,.65,.9,1,.9,.85,.85,.9,.9,.9,.95,1,1,1,.95,.85,.75,.65,.55],vS=.85,xS=3.4,_S=650,yS=i=>{const e=Math.floor(i)%24,t=i-Math.floor(i);return pl[e]+(pl[(e+1)%24]-pl[e])*t},MS=`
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
  float show = step(s, L) * step(iP.w, busy * ${vS.toFixed(2)}) * on;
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
}`,wS=`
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
}`;async function SS(i,e){const t=await fetch("/roads_far.bin").then(T=>T.arrayBuffer()),n=[44.8837,-93.2195],[s,r]=i.origin,a=Math.cos(s*Math.PI/180)*111320,o=110540,c=(n[1]-r)*a,l=(n[0]-s)*o,h=new DataView(t),u=Math.floor(t.byteLength/12),f=[],d=[],g=[],b=[];let m=1;const p=()=>(m=m*16807%2147483647,m/2147483647),x=(T,w)=>-.3;for(let T=0;T<u;T++){const w=T*12,y=h.getInt16(w,!0)*2+c,L=h.getInt16(w+2,!0)*2+l,U=h.getInt16(w+4,!0)*2+c,O=h.getInt16(w+6,!0)*2+l,V=h.getUint8(w+8),G=h.getUint8(w+9+e)/255,z=V&3,P=V>>2&7;if(G<.03)continue;const C=(y+U)/2,q=(L+O)/2,Q=Math.hypot(C,q);if(Q<_S)continue;const J=Math.hypot(U-y,O-L);if(J<1)continue;m=(T*7919+13)%2147483647||1;const xe=bS[z],ue=Q<3e3?P:1,X=1e3/xe.perKm*(Q>1e4?2:1),se=Math.max(1,Math.ceil(J/X)),$=se*X;for(const Z of[1,-1])for(let me=0;me<ue;me++){const be=xe.speed*(.88+.22*p())*Z,_e=(me+.5)*xS;for(let Pe=0;Pe<se;Pe++)f.push(y,x(),-L),d.push(U,x(),-O),g.push(Pe*X+p()*.6*X,be,$,p()),b.push(_e,xe.k*G)}}const v=new rM;v.setAttribute("position",new We([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),v.setIndex([0,1,2,0,2,3]),v.setAttribute("iA",new ps(new Float32Array(f),3)),v.setAttribute("iB",new ps(new Float32Array(d),3)),v.setAttribute("iP",new ps(new Float32Array(g),4)),v.setAttribute("iQ",new ps(new Float32Array(b),2)),v.instanceCount=g.length/4;const _={time:{value:0},busy:{value:1},on:{value:0},density:{value:0},pxRatio:{value:1},viewport:{value:new ie(1,1)}},A=new qt({uniforms:_,vertexShader:MS,fragmentShader:wS,transparent:!0,depthWrite:!1,depthTest:!0,blending:sn}),M=new $e(v,A);M.frustumCulled=!1,M.visible=!1;const S=new ie;return{mesh:M,count:v.instanceCount,update(T,w,y,L){M.visible=T>.02,M.visible&&(_.time.value=Date.now()/1e3%3600,_.busy.value=yS(w),_.on.value=T,y.getDrawingBufferSize(S),_.viewport.value.set(S.x/2,S.y/2),_.pxRatio.value=y.getPixelRatio(),_.density.value=L?.density??0)}}}const ft=Math.PI/180,uc=i=>i.getTime()/864e5+24405875e-1-2451545;function gm(i,e,t){const n=uc(t)/36525,s=ft/3600,r=(2306.2181*n+.30188*n*n+.017998*n**3)*s,a=(2306.2181*n+1.09468*n*n+.018203*n**3)*s,o=(2004.3109*n-.42665*n*n-.041833*n**3)*s,c=i*ft+r,l=e*ft,h=Math.cos(l)*Math.sin(c),u=Math.cos(o)*Math.cos(l)*Math.cos(c)-Math.sin(o)*Math.sin(l),f=Math.sin(o)*Math.cos(l)*Math.cos(c)+Math.cos(o)*Math.sin(l);return[(Math.atan2(h,u)+a)/ft,Math.asin(f)/ft]}const bm=(i,e)=>new D(Math.cos(e*ft)*Math.cos(i*ft),Math.cos(e*ft)*Math.sin(i*ft),Math.sin(e*ft));function AS(i,e,t){const r=(((18.697374558+24.06570982441908*uc(i))%24+24)%24*15+t)*ft,a=e*ft,o=Math.sin(r),c=Math.cos(r),l=Math.sin(a),h=Math.cos(a);return new Je().set(-o,c,0,0,h*c,h*o,l,0,l*c,l*o,-h,0,0,0,0,1)}function ES(i){const e=(280.46+.9856474*i)%360,t=(357.528+.9856003*i)%360*ft;return e+1.915*Math.sin(t)+.02*Math.sin(2*t)}function TS(i,e,t){const n=uc(i),s=(U,O)=>(U+O*n)%360*ft,r=s(218.316,13.176396),a=s(134.963,13.064993),o=s(93.272,13.22935),c=s(297.85,12.190749),l=s(357.529,.98560028),h=Math.sin,u=Math.cos,f=r/ft+6.289*h(a)-1.274*h(a-2*c)+.658*h(2*c)-.186*h(l)-.059*h(2*a-2*c)-.057*h(a-2*c+l)+.053*h(a+2*c)+.046*h(2*c-l)+.041*h(a-l)-.035*h(c)-.031*h(a+l)-.015*h(2*o-2*c)+.011*h(a-4*c),d=5.128*h(o)+.281*h(a+o)+.278*h(a-o)+.173*h(2*c-o)+.055*h(2*c-a+o)+.046*h(2*c-a-o)+.033*h(2*c+o),g=385001-20905*u(a)-3699*u(2*c-a)-2956*u(2*c),b=f*ft,m=d*ft,p=(23.439-4e-7*n)*ft,x=Math.atan2(h(b)*u(p)-Math.tan(m)*h(p),u(b)),v=Math.asin(h(m)*u(p)+u(m)*h(p)*h(b)),_=((18.697374558+24.06570982441908*n)%24+24)%24,A=(_*15+t)*ft-x,M=e*ft,S=Math.asin(h(M)*h(v)+u(M)*u(v)*u(A)),T=Math.atan2(-h(A),u(M)*Math.tan(v)-h(M)*u(A)),w=S-Math.asin(6378/g)*u(S),y=(f-ES(n))%360,L=Math.acos(u(m)*u(y*ft));return{az:(T/ft+360)%360,el:w/ft,lit:(1-u(L))/2,waxing:(y+360)%360<180}}const RS=[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0,562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0],CS=[{name:"Mercury",el:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081],rgb:[.95,.9,.85],mag:i=>-.42+.038*i-273e-6*i*i+2e-6*i**3},{name:"Venus",el:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418],rgb:[1,.98,.9],mag:i=>-4.4+9e-4*i+239e-6*i*i-65e-8*i**3},{name:"Mars",el:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343],rgb:[1,.68,.48],mag:i=>-1.52+.016*i},{name:"Jupiter",el:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106],rgb:[1,.95,.86],mag:i=>-9.4+.005*i},{name:"Saturn",el:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794],rgb:[1,.92,.75],mag:()=>-8.88}];function Id(i,e){const t=i[0]+i[6]*e,n=i[1]+i[7]*e,s=(i[2]+i[8]*e)*ft,r=i[3]+i[9]*e,a=i[4]+i[10]*e,o=i[5]+i[11]*e,c=(a-o)*ft,l=(r-a)%360*ft;let h=l+n*Math.sin(l);for(let v=0;v<6;v++)h-=(h-n*Math.sin(h)-l)/(1-n*Math.cos(h));const u=t*(Math.cos(h)-n),f=t*Math.sqrt(1-n*n)*Math.sin(h),d=Math.cos(c),g=Math.sin(c),b=Math.cos(o*ft),m=Math.sin(o*ft),p=Math.cos(s),x=Math.sin(s);return new D((d*b-g*m*p)*u+(-g*b-d*m*p)*f,(d*m+g*b*p)*u+(-g*m+d*b*p)*f,g*x*u+d*x*f)}function PS(i){const e=uc(i)/36525,t=Id(RS,e),n=23.43928*ft;return CS.map(s=>{const r=Id(s.el,e),a=r.clone().sub(t),o=r.length(),c=a.length(),l=t.length(),h=Math.acos(Math.min(Math.max((o*o+c*c-l*l)/(2*o*c),-1),1))/ft,u=new D(a.x,a.y*Math.cos(n)-a.z*Math.sin(n),a.y*Math.sin(n)+a.z*Math.cos(n)),[f,d]=gm(Math.atan2(u.y,u.x)/ft,Math.asin(u.z/c)/ft,i);return{dir:bm(f,d),mag:s.mag(h)+5*Math.log10(o*c),rgb:s.rgb}})}const os=4e4;function Dd(){const i=document.createElement("canvas");i.width=i.height=32;const e=i.getContext("2d"),t=e.createRadialGradient(16,16,0,16,16,16);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,32,32);const n=new wn({size:1,vertexColors:!0,map:new Ci(i),sizeAttenuation:!1,transparent:!0,depthWrite:!1,fog:!1,blending:sn});return n.onBeforeCompile=s=>{s.vertexShader=`attribute float psize;
`+s.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},n}function Nd(i,e){return(.6+2.4*Math.min(Math.max((4-i)/5.5,0),1))*2.2*e}function Ud(i){return Math.min(Math.max(.25+.75*(4.5-i)/4.5,.25),1)}async function LS(i,e,t){const n=Math.min(devicePixelRatio,2),s=new Date,r=(await(await fetch("/stars.json")).json()).stars,a=[],o=[],c=[];for(const[A,M,S,T]of r){const[w,y]=gm(A,M,s),L=bm(w,y).multiplyScalar(os),U=Math.min(Math.max(((T??.6)-.6)/1,-1),1),O=Ud(S),V=U<0?[1+(.8-1)*-U,1+(.88-1)*-U,1]:[1,1+(.8-1)*U,1+(.6-1)*U];a.push(L.x,L.y,L.z),o.push(V[0]*O,V[1]*O,V[2]*O),c.push(Nd(S,n))}const l=new Qe().setAttribute("position",new We(a,3)).setAttribute("color",new We(o,3)).setAttribute("psize",new We(c,1)),h=new Et;h.matrixAutoUpdate=!1,i.add(h);const u=Dd(),f=new Sn(l,u);f.frustumCulled=!1,f.renderOrder=-1,h.add(f);const d=new Qe().setAttribute("position",new We(new Float32Array(15),3)).setAttribute("color",new We(new Float32Array(15),3)).setAttribute("psize",new We(new Float32Array(5),1)),g=new Sn(d,Dd());g.frustumCulled=!1,g.renderOrder=-1,h.add(g);const b=document.createElement("canvas");b.width=b.height=128;const m=new Ci(b);m.colorSpace=gt;const p=new uh(new Go({map:m,transparent:!0,depthWrite:!1,fog:!1}));p.renderOrder=-1,i.add(p);let x=-1,v=!1;const _=(A,M)=>{const S=b.getContext("2d"),T=60;S.clearRect(0,0,128,128),S.fillStyle="rgba(60,66,80,0.55)",S.beginPath(),S.arc(64,64,T,0,Math.PI*2),S.fill(),S.save(),S.translate(64,64),M||S.scale(-1,1),S.fillStyle="#f2efe6",S.beginPath(),S.arc(0,0,T,-Math.PI/2,Math.PI/2);const w=1-2*A;S.ellipse(0,0,Math.abs(w)*T,T,0,Math.PI/2,-Math.PI/2,w>0),S.fill(),S.restore(),m.needsUpdate=!0,x=A,v=M};return{update(A,M,S,T,w,y=1){h.matrix.copy(AS(A,e,t)).setPosition(M),h.matrixWorldNeedsUpdate=!0;const L=bt.clamp((-S-7)/6,0,1)*y;u.opacity=L,g.material.opacity=bt.clamp((-S-3)/6,0,1)*y,f.visible=L>.01;const U=PS(A),O=d.getAttribute("position"),V=d.getAttribute("color"),G=d.getAttribute("psize");U.forEach((J,xe)=>{const ue=J.dir.multiplyScalar(os);O.setXYZ(xe,ue.x,ue.y,ue.z);const X=Ud(J.mag);V.setXYZ(xe,J.rgb[0]*X,J.rgb[1]*X,J.rgb[2]*X),G.setX(xe,Nd(J.mag,n)*1.2)}),O.needsUpdate=V.needsUpdate=G.needsUpdate=!0;const z=TS(A,e,t),P=z.az*ft,C=z.el*ft;(Math.abs(z.lit-x)>.01||z.waxing!==v)&&_(z.lit,z.waxing),p.position.set(M.x+Math.sin(P)*Math.cos(C)*os,M.y+Math.sin(C)*os,M.z-Math.cos(P)*Math.cos(C)*os);const q=w/(2*Math.tan(T.fov*ft/2)*os),Q=2*os*Math.tan(.26*ft);p.scale.setScalar(Math.max(Q,12/q)),p.visible=z.el>-1&&y>.05,p.material.opacity=(.35+.65*bt.clamp((-S+2)/8,0,1))*Math.min(1,y*1.3)}}}const ln={sedan:{length:4.7,width:1.8,belt:.85,roof:1.42,cabin:[.22,.02,-.2,-.32],glass:!0},suv:{length:4.8,width:1.9,belt:1,roof:1.72,cabin:[.2,.06,-.4,-.44],glass:!0},pickup:{length:5.6,width:2,belt:1.05,roof:1.85,cabin:[.2,.07,-.08,-.1],glass:!0},van:{length:5.3,width:2,belt:1.05,roof:2.05,cabin:[.38,.22,-.46,-.48],glass:!0},boxTruck:{length:7,width:2.5,belt:3.4,roof:3.55,cabin:[.49,.48,-.48,-.49],glass:!1},semi:{length:16.2,width:2.6,belt:4,roof:4.15,cabin:[.49,.48,-.48,-.49],glass:!1},tug:{length:3.2,width:1.7,belt:.95,roof:1.9,cabin:[.12,.02,-.32,-.36],glass:!0},tractor:{length:6.2,width:2.5,belt:1.6,roof:3,cabin:[.42,.36,-.06,-.1],glass:!1},cart:{length:3.2,width:1.6,belt:1.7,roof:1.8,cabin:[.49,.48,-.48,-.49],glass:!1},cab:{length:2.6,width:2.4,belt:1.5,roof:3.05,cabin:[.44,.3,-.4,-.45],glass:!1}},Er=(i,e,t)=>new Me().setRGB(i,e,t,gt),Fd=[[.92,.92,.9],[.92,.92,.9],[.7,.71,.72],[.7,.71,.72],[.42,.43,.45],[.12,.12,.13],[.12,.12,.13],[.2,.28,.45],[.6,.12,.12]].map(([i,e,t])=>Er(i,e,t)),Od=Er(.93,.93,.92),IS=Er(.3,.31,.33),kd=Er(.72,.73,.74),DS=Er(.2,.24,.29),NS=Er(.1,.1,.11),US=[["sedan",.45],["suv",.32],["pickup",.14],["van",.09]],Bd=.32,ml=.34;function FS(i){const e=i.length,[t,n,s,r]=i.cabin.map(f=>f*e),a=new Si([new ie(-e/2,Bd),new ie(e/2,Bd),new ie(e/2,i.belt),new ie(-e/2,i.belt)]),o=new Si([new ie(r,i.belt),new ie(t,i.belt),new ie(n,i.roof),new ie(s,i.roof)]),c=(f,d)=>new Ca(f,{depth:d,bevelEnabled:!1}).translate(0,0,-d/2),l=c(a,i.width),h=c(o,i.width*(i.glass?.9:1)),u=[];for(const f of[-.3*e,.3*e])for(const d of[-1,1])u.push(new dn(ml,ml,.25,10).rotateX(Math.PI/2).translate(f,ml,d*(i.width/2-.12)));return i.glass?{body:l,glass:h,wheels:gl(u)}:{body:gl([l,h]),wheels:gl(u)}}function gl(i){const e=i.map(n=>n.index?n.toNonIndexed():n),t=new Qe;for(const n of["position","normal"]){const s=e.map(c=>c.getAttribute(n).array),r=s.reduce((c,l)=>c+l.length,0),a=new Float32Array(r);let o=0;for(const c of s)a.set(c,o),o+=c.length;t.setAttribute(n,new ot(a,3))}return t}function OS(i){const e=new Et,t=BS(7),n=()=>{let P=t();for(const[C,q]of US)if((P-=q)<=0)return C;return"sedan"},s=P=>P==="boxTruck"||P==="semi"||P==="cab"||P==="tractor"?Od:P==="tug"?IS:P==="cart"?kd:Fd[Math.floor(t()*Fd.length)],r=[],a=(P,C,q,Q,J,xe)=>{const ue=(X,se)=>xe.push({kind:X,x:C+Math.sin(Q)*se,y:q+Math.cos(Q)*se,heading:Q,color:s(X),moving:J});P==="semi"?(ue("semi",0),ue("tractor",ln.semi.length/2+ln.tractor.length/2-2.2)):P==="boxTruck"?(ue("boxTruck",0),ue("cab",ln.boxTruck.length/2+.6+ln.cab.length/2)):ue(P,0)};for(const P of i.vehicles??[]){const C=P.kind==="truck"?"boxTruck":P.kind==="car"?n():P.kind;a(C,P.x,P.y,P.headingDeg*Math.PI/180,!1,r)}const o=(i.fleets??[]).map(P=>{const C=[...P.pts];Math.hypot(C[0][0]-C.at(-1)[0],C[0][1]-C.at(-1)[1])>1&&C.push(C[0]);const q=[0];for(let se=1;se<C.length;se++)q.push(q[se-1]+Math.hypot(C[se][0]-C[se-1][0],C[se][1]-C[se-1][1]));const Q=q.at(-1),J=P.kind==="cars"?9:6.5,xe=Math.max(1,Math.round(Q/1e3*(P.perKm??3))),ue=Array.from({length:xe},()=>P.kind==="trucks"?"boxTruck":P.kind==="tugs"?"tug":n());return{pts:C,cum:q,total:Q,speed:J,n:xe,kinds:ue,colors:ue.map(s),kind:P.kind,keep:0}}),c=(P,C)=>o.some(q=>q.kind!=="cars"&&q.pts.some((Q,J)=>J>0&&kS(P,C,q.pts[J-1],Q)<6));for(let P=r.length-1;P>=0;P--)c(r[P].x,r[P].y)&&r.splice(P,1);const l=o.flatMap((P,C)=>P.kinds.map((q,Q)=>({l:P,li:C,j:Q,kind:q,d:P.total/P.n*Q,prio:C*100+Q,movedAt:0})));let h=[],u=0;const f=(P,C)=>{C=(C%P.total+P.total)%P.total;const q=Math.max(1,P.cum.findIndex(ue=>ue>=C)),Q=P.pts[q-1],J=P.pts[q],xe=(C-P.cum[q-1])/(P.cum[q]-P.cum[q-1]||1);return[Q[0]+(J[0]-Q[0])*xe,Q[1]+(J[1]-Q[1])*xe]},d=(P,C,q=P.keep)=>{const[Q,J]=f(P,C),xe=f(P,C+1.25),ue=f(P,C-1.25),X=Math.atan2(xe[0]-ue[0],xe[1]-ue[1]);return[Q+Math.cos(X)*q,J-Math.sin(X)*q,X]},g=new Map,b=(P,C=1)=>g.set(P,(g.get(P)??0)+C);for(const P of r)b(P.kind);for(const P of o)for(const C of P.kinds)b(C),C==="boxTruck"&&b("cab"),C==="tug"&&b("cart",2);const m=new wt({roughness:.55,metalness:.1}),p=new wt({color:DS,roughness:.15,metalness:0}),x=new wt({color:NS,roughness:.9}),v=new Map;for(const[P,C]of g){const q=FS(ln[P]),Q={body:new bi(q.body,m,C),glass:q.glass&&new bi(q.glass,p,C),wheels:new bi(q.wheels,x,C),used:0};for(const J of[Q.body,Q.glass,Q.wheels])J&&(J.castShadow=J.receiveShadow=!0,J.userData.minorCaster=!0,J.frustumCulled=!1,e.add(J));v.set(P,Q)}const _=new Je,A=new pn,M=new D(0,1,0),S=new D(1,1,1),T=P=>{const C=v.get(P.kind),q=C.used++;A.setFromAxisAngle(M,Math.PI/2-P.heading),_.compose(new D(P.x,At(i,P.x,P.y),-P.y),A,S),C.body.setMatrixAt(q,_),C.glass?.setMatrixAt(q,_),C.wheels.setMatrixAt(q,_),C.body.setColorAt(q,P.color)};for(const P of r)T(P);const w=new Map([...v].map(([P,C])=>[P,C.used])),y=new Float32Array(o.reduce((P,C)=>P+C.n,0)*4*3),L=new Float32Array(y.length),U=new Qe;U.setAttribute("position",new ot(y,3)),U.setAttribute("color",new ot(L,3));const O=new wn({size:5,vertexColors:!0,map:Jn(),sizeAttenuation:!1,transparent:!0,blending:sn,depthWrite:!1}),V=new Sn(U,O);V.frustumCulled=!1,e.add(V);const G=(P,C)=>{for(const[ue,X]of v)X.used=w.get(ue);let q=0;const Q=(ue,X,se,$)=>{y.set([ue,se,-X],q*3),L.set($.map(Z=>Z*C),q*3),q++},J=u?Math.min((P-u)/1e3,.2):0;u=P;const xe=[];for(const ue of r)xe.push({x:ue.x,y:ue.y,h:ue.heading,L:ln[ue.kind].length,W:ln[ue.kind].width,who:-1});for(const ue of l){const[X,se,$]=d(ue.l,ue.d),Z=ln[ue.kind],me=ue.kind==="tug"?2*3.9+1.6:0,be=ue.kind==="boxTruck"?.6+ln.cab.length:0,_e=(be-me)/2;xe.push({x:X+Math.sin($)*_e,y:se+Math.cos($)*_e,h:$,L:Z.length+be+me,W:Z.width,who:ue.prio})}h=xe;for(const ue of l){const[X,se,$]=d(ue.l,ue.d),Z=ln[ue.kind],me=Z.length/2+(ue.kind==="boxTruck"?.6+ln.cab.length:0),be=Math.sin($),_e=Math.cos($);let Pe=!1;for(const K of xe){if(K.who===ue.prio)continue;const oe=K.x-X,N=K.y-se,Ce=oe*be+N*_e,fe=Math.abs(-oe*_e+N*be),we=Math.max(K.L,K.W)/2;if(Ce<=0||Ce>me+6+we)continue;const ge=fe<(Z.width+K.W)/2+.6,Oe=!ge&&fe<we+Z.width/2+1&&Math.abs(Math.sin(K.h-$))>.5;if(ge&&(K.who<0||Math.cos(K.h-$)>.3||K.who<ue.prio)){Pe=!0;break}if(Oe&&K.who>=0&&K.who<ue.prio){Pe=!0;break}}Pe||(ue.d=(ue.d+ue.l.speed*J)%ue.l.total,ue.movedAt=P)}for(const ue of l){const X=ue.l,se=ue.j,$=ue.d,Z=ue.kind,[me,be,_e]=d(X,$),Pe=ln[Z];if(Z==="boxTruck"){T({kind:Z,x:me,y:be,heading:_e,color:X.colors[se]});const Oe=d(X,$+Pe.length/2+.6+ln.cab.length/2);T({kind:"cab",x:Oe[0],y:Oe[1],heading:Oe[2],color:Od})}else T({kind:Z,x:me,y:be,heading:_e,color:X.colors[se]});if(Z==="tug")for(let Oe=1;Oe<=2;Oe++){const Re=d(X,$-Oe*3.9-.4);T({kind:"cart",x:Re[0],y:Re[1],heading:Re[2],color:kd})}const K=Z==="boxTruck"?Pe.length/2+.6+ln.cab.length:Pe.length/2,oe=Pe.length/2,N=At(i,me,be)+.7,Ce=Math.sin(_e),fe=Math.cos(_e),we=Math.cos(_e)*Pe.width*.32,ge=-Math.sin(_e)*Pe.width*.32;for(const Oe of[1,-1])Q(me+Ce*K+we*Oe,be+fe*K+ge*Oe,N,[1,.97,.9]),Q(me-Ce*oe+we*Oe,be-fe*oe+ge*Oe,N,[1,.13,.08])}for(const[ue,X]of v){const se=w.get(ue),$=X.used-se;for(const Z of[X.body,X.glass,X.wheels])Z&&(Z.count=X.used,$>0&&(Z.instanceMatrix.clearUpdateRanges(),Z.instanceMatrix.addUpdateRange(se*16,$*16),Z.instanceMatrix.needsUpdate=!0));X.body.instanceColor&&$>0&&(X.body.instanceColor.clearUpdateRanges(),X.body.instanceColor.addUpdateRange(se*3,$*3),X.body.instanceColor.needsUpdate=!0)}U.attributes.position.needsUpdate=!0,U.attributes.color.needsUpdate=!0,V.visible=C>.02};return G(Date.now(),0),{group:e,update:G,check:{boxes:()=>h,moving:()=>l.length,stuck:()=>l.filter(P=>Date.now()-P.movedAt>3e4).length}}}function kS(i,e,t,n){const s=n[0]-t[0],r=n[1]-t[1],a=s*s+r*r||1,o=Math.min(Math.max(((i-t[0])*s+(e-t[1])*r)/a,0),1);return Math.hypot(i-t[0]-s*o,e-t[1]-r*o)}function BS(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const vm={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Tr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const zS=new sc(-1,1,1,-1,0,1);class GS extends Qe{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}}const HS=new GS;class ou{constructor(e){this._mesh=new $e(HS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class VS extends Tr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ma.clone(e.uniforms),this.material=new qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ou(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class zd extends Tr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class WS extends Tr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class jS{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new VS(vm),this.copyPass.material.blending=Mi,this.clock=new oM}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}zd!==void 0&&(a instanceof zd?n=!0:a instanceof WS&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class XS extends Tr{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Me}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const qS={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class vr extends Tr{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new Me(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(r,a,{type:Kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Mn(r,a,{type:Kn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Mn(r,a,{type:Kn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=qS;this.highPassUniforms=ma.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ie(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=vm;this.copyUniforms=ma.clone(h.uniforms),this.blendMaterial=new qt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:sn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Me,this.oldClearAlpha=1,this.basic=new _n,this.fsQuad=new ou(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=vr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=vr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}vr.BlurDirectionX=new ie(1,0);vr.BlurDirectionY=new ie(0,1);const YS={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class KS extends Tr{constructor(){super();const e=YS;this.uniforms=ma.clone(e.uniforms),this.material=new ky({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ou(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ip?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ap?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===op?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Pt=new Q_({antialias:!0,logarithmicDepthBuffer:!0});Pt.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer: fine)").matches?1.5:2));Pt.outputColorSpace=gt;Pt.toneMapping=Oh;Pt.toneMappingExposure=1.15;Pt.shadowMap.enabled=!0;Pt.shadowMap.type=tp;document.body.prepend(Pt.domElement);const kt=new $h,qe=new Jt(50,1,.5,9e4),Gd=document.getElementById("status");gw(Pt,kt,qe);const $S=document.getElementById("loadStep"),JS=document.getElementById("loadBar"),La=(i,e)=>{$S.textContent=i,JS.style.width=`${Math.round(e*100)}%`},Zn=$M(new URLSearchParams(location.search));document.getElementById("loadSpot").textContent=Zn.name;La("Laying out the field",.05);const Tt=await(await fetch(Zn.file)).json();Zn.far&&(Tt.far=TM(await(await fetch(Zn.far)).arrayBuffer()));Zn.farTrees&&new URLSearchParams(location.search).get("woods")!=="0"&&(Tt.farTrees=await(await fetch(Zn.farTrees)).json());EM(Tt);const ms=UM(Tt);kt.add(ms.group);const Sh=Tt.deck?YM(Tt.deck):null;Sh&&kt.add(Sh.group);const cu=Tt.deck?.floorM??0,xm=nS(Tt);kt.add(xm.group);const _m=uS(Tt);kt.add(_m.group);La("Building the skyline",.2);const ca=await gS(Tt);kt.add(ca.group);let ym=null;Yo("road lights",async()=>{const i=await SS(Tt,Zn.id==="deck"?1:0).catch(t=>(console.warn("road lights",t),null));if(!i)return;const e=new Et;e.add(i.mesh),Yo("road lights: added",async()=>{Ma(e),await rr(e),e.remove(i.mesh),ym=i,kt.add(i.mesh)})});const ZS=await LS(kt,Tt.spot.lat,Tt.spot.lon),lu=OS(Tt);kt.add(lu.group);window.__veh=lu.check;const vi=e1(kt,Pt,Tt.spot.lat,Tt.spot.lon),Ah=new t1(kt),Rr=new jS(Pt,new Mn(1,1,{type:Kn,samples:4}));Rr.addPass(new XS(kt,qe));const Xi=new vr(new ie(1,1),.6,.5,.85);Rr.addPass(Xi);{const i=Xi.setSize.bind(Xi);Xi.setSize=(e,t)=>i(Math.max(1,e/2),Math.max(1,t/2))}Rr.addPass(new KS);const QS=cu+2,Eh=cu+15;let Ko=cu+Number(new URLSearchParams(location.search).get("eye")??2);qe.position.set(0,Ko,0);const Yt=new URLSearchParams(location.search);let Ft=Number(Yt.get("yaw")??Tt.spot.faceDeg)*Math.PI/180,Ot=Number(Yt.get("pitch")??1)*Math.PI/180;Yt.get("fov")&&(qe.fov=Number(Yt.get("fov")));const wa=Yt.get("top");wa&&(qe.position.set(Number(Yt.get("x")??0),Number(wa),-Number(Yt.get("y")??0)),qe.up.set(0,0,-1));const eA=()=>wa?qe.lookAt(qe.position.x,0,qe.position.z):qe.lookAt(qe.position.clone().add(new D(Math.sin(Ft)*Math.cos(Ot),Math.sin(Ot),-Math.cos(Ft)*Math.cos(Ot))));let bn=null,yn=null,un=null,Dt=Yt.get("follow"),ar=Number(Yt.get("span")??70);const Th=document.getElementById("follow"),ys=i=>{Dt=i,ar=70,bn=yn=un=null};Th.addEventListener("click",()=>ys(null));const $o=document.createElement("div");$o.id="zoom";document.body.appendChild($o);let Mm=0,Jo=null;const xs=i=>{if(Dt){const e=ar*i;ar=bt.clamp(e,15,3e3),Jo=e<15?"in":e>3e3?"out":null}else{const e=qe.fov*i;qe.fov=bt.clamp(e,1.2,75),qe.updateProjectionMatrix(),Jo=e<1.2?"in":e>75?"out":null}Mm=performance.now()},tA=()=>{const i=performance.now()-Mm;if($o.classList.toggle("show",i<1500),i>1600)return;const e=Math.tan(25*Math.PI/180)/Math.tan(qe.fov*Math.PI/360);$o.textContent=`${e<10?e.toFixed(1):Math.round(e)}×`+(Jo==="in"?" · closest":Jo==="out"?" · widest":"")},gi=new Map;let No=0;const Ki=Pt.domElement;let kn=null;Ki.addEventListener("pointerdown",i=>{kn={x:i.clientX,y:i.clientY,moved:!1},gi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ki.setPointerCapture(i.pointerId),bn=yn=un=null});const wm=i=>{gi.delete(i.pointerId),No=0};Ki.addEventListener("pointerup",i=>{if(kn&&!kn.moved&&gi.size===1){const e=tt.pick(i.clientX,i.clientY,qe,innerWidth,innerHeight);ys(e&&e!==Dt?e:null)}kn=null,wm(i)});Ki.addEventListener("pointercancel",wm);Ki.addEventListener("pointermove",i=>{const e=gi.get(i.pointerId);if(!e){i.pointerType==="mouse"&&(Ki.style.cursor=tt.tagUnder(i.clientX,i.clientY)?"pointer":"");return}if(kn&&Math.hypot(i.clientX-kn.x,i.clientY-kn.y)>6&&(kn.moved=!0),gi.size>1&&kn&&(kn.moved=!0),gi.size===1&&kn?.moved){Dt=null;const t=qe.fov/innerHeight*Math.PI/180;Ft-=(i.clientX-e.x)*t,Ot=bt.clamp(Ot+(i.clientY-e.y)*t,-.3,1.4)}if(gi.set(i.pointerId,{x:i.clientX,y:i.clientY}),gi.size===2){const[t,n]=[...gi.values()],s=Math.hypot(t.x-n.x,t.y-n.y);No&&xs(No/s),No=s}});addEventListener("wheel",i=>{if(i.target.closest?.("#settings, .card, .pick"))return;i.preventDefault();const e=i.wheelDeltaY??0,t=i.deltaMode!==0||i.deltaX===0&&e!==0&&e%120===0;if(i.ctrlKey||t){xs(Math.exp(i.deltaY*(i.ctrlKey?.01:.001)));return}Dt=null,bn=yn=un=null;const n=qe.fov/innerHeight*Math.PI/180;Ft+=i.deltaX*n,Ot=bt.clamp(Ot-i.deltaY*n,-.3,1.4)},{passive:!1});let Rh=1;addEventListener("gesturestart",i=>{i.preventDefault(),Rh=1});addEventListener("gesturechange",i=>{i.preventDefault();const e=i.scale;xs(Rh/e),Rh=e});const Gn=new Map,nA=document.getElementById("controls");for(const i of nA.querySelectorAll("button[data-act]")){const e=i.dataset.act,t=s=>{s.preventDefault(),bn=yn=un=null,e!=="in"&&e!=="out"&&(Dt=null),Gn.set(e,performance.now()),e==="in"&&xs(1/1.5),e==="out"&&xs(1.5),e==="home"&&(bn=Tt.spot.faceDeg,yn=1,un=50)},n=()=>Gn.delete(e);i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointerleave",n)}const hu={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"},Sm=i=>fc&&(i==="ArrowUp"||i==="ArrowDown")?i==="ArrowUp"?"down":"up":hu[i];addEventListener("keydown",i=>{i.target.closest?.("input, #settings")||(i.key in hu&&(i.preventDefault(),Dt=null,bn=yn=un=null,i.repeat||Gn.set(Sm(i.key),performance.now())),i.key==="Escape"&&(Dt=null),(i.key==="+"||i.key==="=")&&xs(1/1.25),i.key==="-"&&xs(1.25))});const Am=document.getElementById("invertBtn");let fc=localStorage.getItem("invert")==="1";const Em=i=>{fc=i,Am.setAttribute("aria-checked",String(i)),localStorage.setItem("invert",i?"1":"0"),Gn.delete("up"),Gn.delete("down")};Am.addEventListener("click",()=>Em(!fc));Em(fc);addEventListener("keyup",i=>{i.key in hu&&Gn.delete(Sm(i.key))});addEventListener("blur",()=>Gn.clear());Yt.has("dev")&&document.body.classList.add("dev");const uu=document.getElementById("gear"),Sa=document.getElementById("settings"),Ia=i=>{Sa.hidden=!i,uu.setAttribute("aria-expanded",String(i))};uu.addEventListener("click",()=>Ia(Sa.hidden));document.getElementById("timePill").addEventListener("click",()=>Ia(Sa.hidden));addEventListener("pointerdown",i=>{!Sa.hidden&&!Sa.contains(i.target)&&!uu.contains(i.target)&&!i.target.closest("#timePill")&&Ia(!1)},!0);addEventListener("keydown",i=>{i.key==="Escape"&&Ia(!1)});const Zo=document.getElementById("spotPill"),xr=document.getElementById("spots");document.getElementById("spotLabel").textContent=Zn.name;for(const i of xh){const e=document.createElement("button");e.innerHTML=`<span></span><i>${i.id===Zn.id?"✓":""}</i><small></small>`,e.querySelector("span").textContent=i.name,e.querySelector("small").textContent=i.note,e.addEventListener("click",()=>{i.id===Zn.id?dc(!1):JM(i.id)}),xr.appendChild(e)}const dc=i=>{i&&(Ia(!1),xr.style.bottom=`${Math.round(innerHeight-Zo.getBoundingClientRect().top+8)}px`),xr.hidden=!i,Zo.setAttribute("aria-expanded",String(i))};Zo.addEventListener("click",()=>dc(xr.hidden));addEventListener("pointerdown",i=>{!xr.hidden&&!xr.contains(i.target)&&!Zo.contains(i.target)&&dc(!1)},!0);addEventListener("keydown",i=>{i.key==="Escape"&&dc(!1)});const Tm=[...document.querySelectorAll("#view button")],Rm=i=>{if(i!==Ko>=Eh){Ko=i?Eh:QS,yn=i?-3:1;for(const e of Tm)e.setAttribute("aria-pressed",String(e.dataset.eye==="up"===i));localStorage.setItem("view",i?"up":"ground")}};for(const i of Tm)i.addEventListener("click",()=>Rm(i.dataset.eye==="up"));localStorage.getItem("view")==="up"&&!Yt.has("eye")&&(Rm(!0),qe.position.y=Eh,Ot=-3*Math.PI/180,yn=null);let Uo;const iA={clear:{cover:.05,visM:16e3},cloudy:{cover:.7,ceilingFt:5e3,visM:16e3},overcast:{cover:1,ceilingFt:1500,visM:12e3},fog:{cover:1,ceilingFt:200,visM:400,fog:!0},rain:{cover:1,ceilingFt:1800,visM:5e3,falling:"rain"},snow:{cover:1,ceilingFt:2e3,visM:2400,falling:"snow"},storm:{cover:1,ceilingFt:2500,visM:3e3,falling:"storm",heavy:!0}},Cm=Yt.get("wx")?iA[Yt.get("wx")]:void 0,sA=Yt.get("wind")?(([i,e])=>({windFromDeg:i,windKt:e}))(Yt.get("wind").split(":").map(Number)):void 0;let pc=localStorage.getItem("weather")!=="clear";const Ch=()=>Cm??(pc?Uo:{cover:.25,visM:16e3}),Pm=[...document.querySelectorAll("#weather button")],Lm=i=>{pc=i,localStorage.setItem("weather",i?"live":"clear");for(const e of Pm)e.setAttribute("aria-pressed",String(e.dataset.wx==="live"===i));km()};for(const i of Pm)i.addEventListener("click",()=>Lm(i.dataset.wx==="live"));Lm(pc);const rA=(()=>{try{const i=localStorage.getItem("autoTier");return i==="medium"||i==="low"?i:"high"}catch{return"high"}})();let Ai=localStorage.getItem("quality")??"auto",vn=Ai==="auto"?rA:Ai,aA=0;const oA={high:"High",medium:"Medium",low:"Low"},Im=[...document.querySelectorAll("#quality button")],fu=()=>{const i=document.querySelector("#quality button[data-q=auto]");i&&(i.textContent=Ai==="auto"?`Auto · ${{high:"High",medium:"Med",low:"Low"}[vn]}`:"Auto")},cA=i=>{Ai=i,localStorage.setItem("quality",i);for(const e of Im)e.setAttribute("aria-pressed",String(e.dataset.q===i));i!=="auto"?tc(i):vn!=="high"&&tc("high"),fu()};fu();for(const i of Im)i.setAttribute("aria-pressed",String(i.dataset.q===Ai)),i.addEventListener("click",()=>cA(i.dataset.q));const Dm=document.getElementById("labelsBtn"),Nm=i=>{tt.showLabels=i,Dm.setAttribute("aria-checked",String(i)),localStorage.setItem("labels",i?"1":"0")};Dm.addEventListener("click",()=>Nm(!tt.showLabels));const lA=document.getElementById("home"),hA=document.getElementById("looking"),uA=document.getElementById("lookingAt");lA.addEventListener("click",()=>{Dt=null,bn=Tt.spot.faceDeg,yn=1,un=50});const Um=document.getElementById("hint"),Ph=()=>{Um.classList.add("gone"),localStorage.setItem("hinted","1")};localStorage.getItem("hinted")?Um.remove():(Ki.addEventListener("pointerdown",Ph,{once:!0}),addEventListener("wheel",Ph,{once:!0,passive:!0}));const fA=()=>{localStorage.getItem("hinted")||setTimeout(Ph,15e3)},Hd=new Jw(document.getElementById("top"),i=>{bn=null,Dt=null,Ft+=i*Math.PI/180},i=>ys(i.id===Dt?null:i.id)),_r=i=>{const[e,t]=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"numeric",hourCycle:"h23"}).format(i).split(":").map(Number);return e*60+t},Lh=document.getElementById("clock"),dA=document.getElementById("clockLabel"),Fm=document.getElementById("live"),pA=i=>{if(!i)return null;const e=/^(\d{1,2}):(\d{2})$/.exec(i);if(e)return(Number(e[1])*60+Number(e[2]))%1440;const t=Number(i);return Number.isFinite(t)?((_r(new Date)+t*60)%1440+1440)%1440:null};let Pn=pA(Yt.get("t"));const mA=()=>Pn==null?new Date:new Date(Date.now()+(Pn-_r(new Date))*6e4);Lh.addEventListener("input",()=>{Pn=Number(Lh.value)});Fm.addEventListener("click",()=>{Pn=null});const gA=document.getElementById("pillLabel"),bA=document.getElementById("timePill"),bl=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"2-digit"}),tt=new Ww(kt,Tt,document.getElementById("labels"));tt.renderer=Pt;Nm(localStorage.getItem("labels")!=="0");const Om=document.getElementById("ghostsBtn"),Ih=(i,e=!0)=>{tt.setGhosts(i),Om.setAttribute("aria-checked",String(i)),e&&localStorage.setItem("ghosts",i?"1":"0")};Om.addEventListener("click",()=>{Ih(!tt.showGhosts),Cr.refresh();try{mc()}catch{}});{const i=Yt.get("ghosttime"),e=i&&/^(\d{1,2}):(\d{2})$/.exec(i);let t=0;if(e){const s=new Date;t=(((Number(e[1])*60+Number(e[2])-_r(s))%1440+2160)%1440-720)*6e4-s.getSeconds()*1e3,Pn==null&&(Pn=(Number(e[1])*60+Number(e[2]))%1440)}else i&&Number.isFinite(Date.parse(i))&&(t=Date.parse(i)-Date.now(),Pn==null&&(Pn=_r(new Date(Date.parse(i)))));tt.ghostOffset=t;const n=Yt.get("ghosts");Ih(n==="1"||n==="0"||i?n!=="0":localStorage.getItem("ghosts")==="1",!1)}const du=document.getElementById("left"),vA=document.getElementById("top"),vl=new _1(du,()=>ys(null),Tt),Cr=new c1(du,i=>ys(i),i=>tt.live.has(i),()=>tt.showGhosts);window.field=Cr;tt.onFeed=i=>{const e=i;Cr.set(e.log,e.specials,e.ahead,e.ghostBoard,e.summonBoard),Uo=e.wx??Uo;const t=AM??Uo?.snowM??0;ji.snow.value=t<=.002?0:Math.min(.25+t/.08*.75,1),km()};function km(){const i=Ch();if(!i)return;const e=i.cover??.3,t=i.ceilingFt??99999,n=t<=3e3?1:t<=8e3?.8:.6;vi.weather.cover=Math.min(Math.max(e,.02),1),vi.weather.gloom=Math.max(bt.smoothstep(e,.7,1)*n,i.falling?.85:0,i.fog?.9:0),vi.weather.visM=i.visM??16e3,Ah.set(i.falling,i.light,i.heavy),ji.wet.value=i.falling==="rain"||i.falling==="storm"?1:0}function xA(i){if(!i)return"";const e=i.tempC!=null?`${Math.round(i.tempC*9/5+32)}°F`:"",t=i.falling==="storm"?"thunderstorms":i.falling?`${i.light?"light ":i.heavy?"heavy ":""}${i.falling}`:i.fog&&(i.visM??9999)<1e3?"fog":i.fog?"mist":(i.cover??0)<.1?"clear":(i.cover??0)<.3?"mostly clear":(i.cover??0)<.6?"partly cloudy":(i.cover??0)<.9?"mostly cloudy":"overcast";return[e,t].filter(Boolean).join(", ")}const _s=new w1,Fo=document.getElementById("soundBtn");let la=!1;Fo.addEventListener("click",async()=>{if(la){la=!1,Fo.setAttribute("aria-checked","false"),localStorage.setItem("sound","0");return}const i=await _s.toggle();Fo.setAttribute("aria-checked",String(i)),localStorage.setItem("sound",i?"1":"0")});if(localStorage.getItem("sound")==="1"){Fo.setAttribute("aria-checked","true"),la=!0;const i=async e=>{e.target.closest?.("#soundBtn")||(removeEventListener("pointerdown",i,!0),removeEventListener("keydown",i,!0),la&&!_s.on&&(la=!1,await _s.toggle()))};addEventListener("pointerdown",i,!0),addEventListener("keydown",i,!0)}const Aa=new qo,pu=document.getElementById("gyroBtn"),Vd=document.getElementById("gyroNote"),Bm=async i=>{if(i&&!qo.secure()){Vd.textContent="Needs the https address";return}const e=i?await Aa.start():(Aa.stop(),!1);i&&!e&&(Vd.textContent="Motion wasn’t allowed. Reload to be asked again."),pu.setAttribute("aria-checked",String(e)),localStorage.setItem("gyro",e?"1":"0")};pu.addEventListener("click",()=>Bm(!Aa.on));if(qo.possible()&&qo.secure()&&localStorage.getItem("gyro")==="1"){pu.setAttribute("aria-checked","true");const i=e=>{e.target.closest?.("#gyroBtn")||(removeEventListener("touchend",i,!0),Aa.on||Bm(!0))};addEventListener("touchend",i,!0)}Ki.addEventListener("touchstart",i=>{const e=i.touches[0]?.clientX??50;(e<24||e>innerWidth-24)&&i.preventDefault()},{passive:!1});const So=new Map,Gi=new Set;function _A(i,e){const t=i.ac;if(t?.cr?.quiet)return 0;const n=tt.at(i,e),s=tt.at(i,e+5e3),r=i.shown.y/.3048,a=s.v<n.v-2;if(!n.ground){if(Gi.has(i.hex)){if(r<4e3)return r<1500?1:.92;Gi.delete(i.hex)}return r<2e3&&n.climb<1.5?r<40?.12:.32:n.climb>1.5?r<1e4?.92:.8:n.climb<-1.5?.32:.55}if(Gi.has(i.hex)){if(a&&n.v>15)return Gi.delete(i.hex),.15;if(n.v<10&&s.v<10)Gi.delete(i.hex);else return 1}if(!s.ground&&n.v>10)return Gi.add(i.hex),1;const o=!tt.at(i,e-6e4).ground;return!o&&(s.v>18&&s.v>n.v+3||n.v>25&&!a)?(Gi.add(i.hex),1):n.v>38&&(a||o)?.68:n.v>15?.15:n.v>1.5||s.v>1.5?.2:t?.cr?.gate?0:.12}let Wd=0,jd=performance.now();const yA=()=>{const i=Date.now()-2e4,e=[];let t=null;const n=performance.now(),s=Math.min((n-jd)/1e3,1);jd=n;const r=qe.getWorldDirection(new D),a={dir:{x:r.x,y:-r.z,z:r.y},zoom:Math.max(50/qe.fov,1),half:qe.fov*Math.PI/360};for(const o of tt.live.values()){if(!o.fixes.length)continue;const c=_A(o,i),l=So.get(o.hex)??c,h=l+(c-l)*(1-Math.exp(-s/(c>l?1.6:2.8)));So.set(o.hex,h);const u=tt.at(o,i).pos,f=tt.at(o,i-500).pos,d={x:o.shown.x-qe.position.x,y:-(o.shown.z-qe.position.z),z:o.shown.y-qe.position.y},g=tt.at(o,i),b=g.ground?Math.min(Math.max((g.v-8)/70,0),1):0,m=M1(d,{x:(u.x-f.x)*2,y:-(u.z-f.z)*2,z:(u.y-f.y)*2},Ft*180/Math.PI,h,o.heading,a,b);m&&(o.hex===Dt?t=m:e.push({hex:o.hex,v:m}))}for(const o of So.keys())tt.live.has(o)||(So.delete(o),Gi.delete(o));_s.update(t,e)},yi=document.createElement("button");yi.id="alert";yi.hidden=!0;document.getElementById("top").appendChild(yi);let hn=null,Xd=0;const Dh=new Map;yi.addEventListener("click",()=>{hn&&ys(hn.hex),yi.hidden=!0,hn=null});const qd=i=>{const e=Date.now()-2e4,t=tt.at(i,e).pos,n=tt.at(i,e-1e3).pos,s=i.shown.x-qe.position.x,r=-(i.shown.z-qe.position.z),a=i.shown.y-qe.position.y,o=t.x-n.x,c=-(t.z-n.z),l=t.y-n.y,h=o*o+c*c;if(h<25)return null;const u=-(s*o+r*c)/h,f=s+o*u,d=r+c*u,g=a+l*Math.max(u,0);return{secs:u,groundM:Math.hypot(f,d),elevDeg:Math.atan2(g,Math.hypot(f,d))*180/Math.PI,x:s,y:r,z:a}},MA=(i,e,t)=>{const n=((Math.atan2(i,e)-Ft)*180/Math.PI+540)%360-180,s=Math.atan2(t,Math.hypot(i,e))*180/Math.PI-Ot*180/Math.PI,r=Math.abs(n)<=15?"ahead":Math.abs(n)>=150?"behind you":`${Math.round(Math.abs(n))}° ${n>0?"right":"left"}`;return Math.abs(s)>=10?`${r}, ${Math.round(Math.abs(s))}° ${s>0?"up":"down"}`:r},wA=()=>{const i=Date.now();if(!hn&&i-Xd>=2e4){let r=null;for(const a of tt.live.values()){if(a.ghost||a.summon||a.ground||!a.fixes.length||(a.shown.y+Tt.groundM)/.3048>12e3||i-(Dh.get(a.hex)??-1/0)<20*6e4)continue;const o=qd(a);!o||o.secs<15||o.secs>40||!(o.elevDeg>=40||o.groundM<=2500)||(!r||o.secs<r.secs)&&(r={p:a,secs:o.secs,overhead:o.elevDeg>=60})}r&&(Dh.set(r.p.hex,i),Xd=i,hn={hex:r.p.hex,name:r.p.name,overhead:r.overhead,until:i+r.secs*1e3+8e3},_s.chime(),Cr.note({t:Date.now()-2e4,hex:r.p.hex,flight:r.p.name,text:r.overhead?"Coming overhead":"Passing close"}))}const e=hn&&tt.live.get(hn.hex);if(!hn||!e||i>hn.until||Dt===hn.hex){yi.hidden=!0,hn=null;return}const t=qd(e);if(!t||t.secs>0&&(t.secs>45||!(t.elevDeg>=35||t.groundM<=3e3))){yi.hidden=!0,hn=null;return}const n=Math.max(Math.round(t.secs),0),s=n>0?`in ${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`:"now";yi.textContent=`${hn.name} · ${hn.overhead?"overhead":"passes close"} ${s} · ${MA(t.x,t.y,t.z)}`,yi.hidden=!1};setInterval(wA,250);window.alerts=Dh;window.follow=ys;La("Mixing the paint",.3);await Promise.all([tt.load("/models/delta.glb"),null]);window.planes=tt;window.scene=kt;window.renderer=Pt;window.camera=qe;const mc=async()=>{try{const i=await tt.poll();Gd.textContent=` ${i} airliners within 15 nm · ${oA[vn]} quality${Pt.getPixelRatio()<1?` at ${Math.round(Pt.getPixelRatio()*100)}%`:""}`}catch(i){Gd.textContent=` feed: ${i.message}`}},xl=document.getElementById("summonBtn"),_l=document.getElementById("toast"),Nh="summonId",SA=()=>{let i=null;try{i=localStorage.getItem(Nh)}catch{}if(!i||!/^[A-Za-z0-9-]{8,64}$/.test(i)){i=Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,"0")).join("");try{localStorage.setItem(Nh,i)}catch{}}return i};try{const i=localStorage.getItem(Nh);i&&(tt.summonId=i)}catch{}let Yd=0;const Kd=i=>{_l.textContent=i,_l.classList.add("show"),clearTimeout(Yd),Yd=window.setTimeout(()=>_l.classList.remove("show"),3500)};xl.addEventListener("click",async()=>{tt.summonId??=SA(),xl.disabled=!0;try{const i=await _h(`/summon?client=${encodeURIComponent(tt.summonId)}`,{method:"POST"}),e=i.ok?(await i.json()).planes?.length??0:0;e&&(tt.summonUntil=Date.now()+20*6e4,localStorage.setItem("summonUntil",String(tt.summonUntil))),Kd(e?`${e} summoned planes on the way`:i.status===429?"Summon needs a short rest. Try again in a few minutes.":"Summon isn’t working right now"),e&&await mc()}catch{Kd("Summon isn’t working right now")}finally{xl.disabled=!1}});La("Finding the planes",.4);await mc();setInterval(mc,5e3);const AA=performance.now(),EA=setInterval(async()=>{const{wanted:i,done:e}=tt.buildStats(),t=i?e/i:1;if(La(i?`Painting the planes · ${e} of ${i}`:"Ready",.45+.55*t),t>=1||performance.now()-AA>12e3){clearInterval(EA);const n=performance.now();await Promise.all([rr(kt),tt.warmUp()]),cm(kt),Ma(kt);for(const s of[ms.group,ca.group])s.traverse(r=>{const a=r;if(!a.isMesh||a.isInstancedMesh||a.isPoints||a.isLine||!a.geometry||a.geometry.userData.freed)return;const o=a.geometry.getAttribute("position");!o||o.count<2e3||pm(a.geometry)});hc.push({at:Math.round(n),name:"warm-up behind the cover",ms:Math.round(performance.now()-n)}),tt.loading=!1,ha=0,ec=0,ds.length=0,Ea=performance.now(),Ta=Ea,setTimeout(()=>{document.getElementById("loading").classList.add("done"),fA()},300)}},250);let $d=!1;ww(()=>{if($d||!Number.isFinite(Ta))return null;const{wanted:i,done:e}=tt.buildStats();return e>=i||performance.now()-Ta>3e4?($d=!0,null):"planes"});Object.assign(window,{__settleLog:hc,__settleNote:Aw});function mu(){Pt.setSize(innerWidth,innerHeight),Rr.setSize(innerWidth,innerHeight),qe.aspect=innerWidth/innerHeight,qe.updateProjectionMatrix()}const Qo=Math.min(devicePixelRatio,matchMedia("(pointer: fine)").matches?1.5:2);let On=Qo,ha=0,ec=0,Ea=performance.now(),yl=0,TA=null;const zm=()=>TA??=Pt.shadowMap.enabled?vw():Promise.resolve();let Jd=0;const tc=async i=>{const e=++Jd;i==="low"&&Pt.shadowMap.enabled&&Uh&&(_d("tier","device"),await Promise.race([zm(),new Promise(t=>setTimeout(t,4e3))]),e!==Jd)||(Gm(i),Uh?(_d("tier","device"),Qr=performance.now(),Oo=0):um("tier"))};let Qr=0,Oo=0;const RA=i=>{Qr&&(Oo=i<50?Oo+1:0,(Oo>=10&&performance.now()-Qr>300||performance.now()-Qr>8e3)&&(Qr=0,um("tier")))};let Uh=!1;const Gm=i=>{if(vn=i,fu(),Ai==="auto")try{localStorage.setItem("autoTier",i)}catch{}const e=vi.sunLight,t=i==="high"?4096:2048;e.shadow.mapSize.x!==t&&(e.shadow.mapSize.set(t,t),e.shadow.map?.dispose(),e.shadow.map=null);const n=i!=="low";Pt.shadowMap.enabled!==n&&(Pt.shadowMap.enabled=n,kt.traverse(s=>{const r=s.material;if(r)for(const a of Array.isArray(r)?r:[r])a.needsUpdate=!0})),kt.traverse(s=>{const r=s;!r.isMesh||r.userData.minorCaster===void 0||(r.castShadow=i==="high"&&r.userData.minorCaster)}),tt.shadowRange=i==="high"?{m:1500,agl:300}:{m:800,agl:5},ko=i==="low"?Math.min(.75,Qo):1};let ko=1;vn!=="high"&&Gm(vn);const ds=[];let Ao=0,Ks=0,Zd=!1,Ta=1/0,Ml=3e4;const CA=i=>{ha++,ec+=i,ds.push(i);const e=performance.now();if(e-Ea<4e3||ha<60)return;ds.sort((a,o)=>a-o);const t=ds[ds.length>>1];ha=0,ec=0,ds.length=0,Ea=e;let n=On;const s=e-Ta>45e3,r=t<17.5;Ao=t>22?Ao+1:0,Ks=r?Ks+1:0,t>22?(Ai==="auto"&&vn!=="low"&&On<=ko&&zm(),e-yl<1e4&&(Ml=Math.min(Ml*2,6e5)),n=Math.max(ko,On-.25),n===On&&Ai==="auto"&&vn!=="low"&&s&&Ao>=2&&(tc(vn==="high"?"medium":"low"),Ao=0,n=Math.max(ko,On-.25))):Ks>=2&&On<Qo&&e-yl>Ml?(n=Math.min(Qo,On+.25),yl=e,Ks=0):Ks>=2&&Ai==="auto"&&vn!=="high"&&!Zd&&(Zd=!0,Ks=0,tc(vn==="low"?"medium":"high")),n!==On&&(On=n,Pt.setPixelRatio(On),Rr.setPixelRatio(On),mu())};addEventListener("resize",mu);mu();const Hm=[];ms.group.traverse(i=>{i.name==="fence"&&Hm.push(i.material)});let wl=performance.now();const $s={hd:-1,fov:-1,t:0},PA=new R1(()=>Cr.rows(),i=>_s.hush(i));let Qd=0,Vm=performance.now(),Kr=!1;for(const i of["pointerdown","pointermove","wheel","keydown"])addEventListener(i,()=>{Vm=performance.now()},{passive:!0,capture:!0});Pt.setAnimationLoop(()=>{if(PA.shown){wl=performance.now();return}const i=performance.now(),e=i-Vm>1e4&&!Dt&&!tt.busyNear(qe.position)&&Ta<i;if(e!==Kr&&(Kr=e,window.__calm=Kr,ha=0,ec=0,ds.length=0,Ea=i),i-Qd<(Kr?1e3/30:1e3/60)-2)return;Qd=i;const t=i,n=Math.min((t-wl)/1e3,.25);wl=t,Kr||CA(n*1e3),Uh=!0,RA(n*1e3),_w(),Sw(t);const s=d=>1-Math.exp(-d*n),r=mA(),a=vi.update(r,qe.position);Pn==null&&(Lh.value=String(_r(r))),dA.textContent=bl.format(r),Fm.classList.toggle("on",Pn==null);{const d=pc||Cm?xA(Ch()):"";gA.textContent=(Pn==null?`Live · ${bl.format(r)}`:bl.format(r))+(d?` · ${d}`:"")}bA.classList.toggle("scrubbed",Pn!=null);const o=1-bt.smoothstep(a,.15,.6);Pt.shadowMap.autoUpdate=vi.sunLight.intensity>.08&&(vn==="high"||(aA++&1)===0);{const d=sA??Ch();Ah.update(n,qe.position,d?.windFromDeg,d?.windKt,o),ms.aimSocks(d?.windFromDeg,d?.windKt??0,performance.now()/1e3,o)}vi.weather.flash=Ah.flash;for(const d of ms.nightOnly)d.visible=o>.02;Sh?.update(o),_m.set(o,performance.now()/1e3);for(const d of ca.glowing)d.emissiveIntensity=d.userData.nightGlow*o;for(const d of ca.group.children)d.userData.nightOnly&&(d.visible=o>.02);ca.update(o,performance.now()/1e3,qe.position),ym?.update(o,_r(r)/60,Pt,kt.fog),ZS.update(r,qe.position,im(Tt.spot.lat,Tt.spot.lon,r).el,qe,innerHeight,1-Math.max(vi.weather.gloom,bt.smoothstep(vi.weather.cover,.5,.95)*.9)),lu.update(Date.now(),o),ji.night.value=o,tt.night=o;for(const d of xm.glowing)d.emissiveIntensity=d.userData.nightGlow*o;for(const d of ms.nightGlass)d.emissiveIntensity=d.userData.nightGlow*o;Xi.enabled=o>.05&&vn!=="low",Xi.strength=.35*o,Xi.threshold=.85,Xi.radius=.3;const c=n,l=qe.fov/50*.9;Gn.has("left")&&(Ft-=l*c),Gn.has("right")&&(Ft+=l*c),Gn.has("up")&&(Ot=Math.min(1.4,Ot+l*c)),Gn.has("down")&&(Ot=Math.max(-.3,Ot-l*c));const h=Aa.step();h&&!Dt&&bn==null&&!wa&&(Ft+=h.dYaw,Ot=bt.clamp(Ot+h.dPitch,-.3,1.4));const u=Dt?tt.live.get(Dt):void 0;if(Dt&&!u&&(Dt=null),u){const d=u.shown.x-qe.position.x,g=u.shown.z-qe.position.z,b=Math.max(Math.hypot(d,g),1),m=vl.coverPx(),p=m?Math.atan(m/2/(innerHeight/2)*Math.tan(qe.fov*Math.PI/360)):0,x=Math.atan2(d,-g),v=Math.atan2(u.shown.y+3-qe.position.y,b)-p,_=S=>2*b*Math.tan(S*Math.PI/360);ar=bt.clamp(ar,Math.max(15,_(1.2)),Math.min(3e3,_(75)));const A=bt.clamp(2*Math.atan(ar/2/b)*180/Math.PI,1.2,75),M=s(5);Ft+=Math.atan2(Math.sin(x-Ft),Math.cos(x-Ft))*M,Ot+=(v-Ot)*M,qe.fov+=(A-qe.fov)*M,qe.updateProjectionMatrix()}if(Th.style.display="none",tt.selected=u?Dt:null,vl.show(u?.ac??null),Cr.setCompact(!!u),du.style.top=innerWidth<=600?`${Math.round(vA.getBoundingClientRect().bottom+8)}px`:"",_s.on&&performance.now()-Wd>100&&(Wd=performance.now(),yA()),u&&vl.update(u,tt.at(u,Date.now()-2e4).v,Tt.groundM,qe.position,Date.now()-2e4),u&&(Th.textContent=`Following ${u.name}  ✕`),bn!=null){const d=bn*Math.PI/180,g=Math.atan2(Math.sin(d-Ft),Math.cos(d-Ft));Ft+=g*s(7),Math.abs(g)<5e-4&&un==null&&(bn=null)}if(yn!=null){const d=yn*Math.PI/180-Ot;Ot+=d*s(7),Math.abs(d)<5e-4&&un==null&&(yn=null)}un!=null&&(qe.fov+=(un-qe.fov)*s(6),qe.updateProjectionMatrix(),Math.abs(un-qe.fov)<.05&&(un=null,yn=null,bn=null));{const g=(Math.abs(Math.atan2(Math.sin(Ft-Tt.spot.faceDeg*Math.PI/180),Math.cos(Ft-Tt.spot.faceDeg*Math.PI/180)))>.6||qe.fov<30||Math.abs(Ot-Math.PI/180)>.35)&&!Dt&&un==null;if(hA.classList.toggle("show",g),g){const b=(Ft*180/Math.PI%360+360)%360;uA.textContent=`Looking ${["N","NE","E","SE","S","SW","W","NW"][Math.floor((b+22.5)/45)%8]} · ${Math.round(b)%360}°`}}tA(),wa||(qe.position.y+=(Ko-qe.position.y)*s(3)),ms.nearTrees.visible=qe.position.y<5,eA();const f=2*Math.atan(Math.tan(qe.fov*Math.PI/360)*qe.aspect)*180/Math.PI;{const d=(Ft*180/Math.PI%360+360)%360;(Math.abs(d-$s.hd)>.01||Math.abs(f-$s.fov)>.01||t-$s.t>100)&&($s.hd=d,$s.fov=f,$s.t=t,Hd.set(tt.blips(qe.position.y)),Hd.draw(d,f))}{const d=bt.smoothstep(qe.fov,15,45);for(const g of Hm)g.opacity=d}tt.frame(qe,innerWidth,innerHeight),Rr.render()});
