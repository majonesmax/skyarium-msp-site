(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qh="170",rg=0,Ru=1,ag=2,dp=1,pp=2,bi=3,Ci=0,Zt=1,nn=2,Ei=0,ar=1,hn=2,Cu=3,Pu=4,og=5,bs=100,cg=101,lg=102,hg=103,ug=104,fg=200,dg=201,pg=202,mg=203,Il=204,Dl=205,gg=206,bg=207,vg=208,xg=209,_g=210,yg=211,Mg=212,wg=213,Sg=214,Nl=0,Ul=1,Fl=2,dr=3,Ol=4,kl=5,Bl=6,zl=7,mp=0,Ag=1,Eg=2,Zi=0,gp=1,bp=2,vp=3,xp=4,Tg=5,_p=6,Yh=7,Lu="attached",Rg="detached",yp=300,pr=301,mr=302,Gl=303,Hl=304,pc=306,ws=1e3,Yi=1001,$o=1002,un=1003,Mp=1004,na=1005,yn=1006,Fo=1007,wi=1008,Pi=1009,wp=1010,Sp=1011,va=1012,Kh=1013,Ss=1014,Gn=1015,Qn=1016,$h=1017,Jh=1018,gr=1020,Ap=35902,Ep=1021,Tp=1022,Pn=1023,Rp=1024,Cp=1025,or=1026,br=1027,Zh=1028,Qh=1029,Pp=1030,eu=1031,tu=1033,Oo=33776,ko=33777,Bo=33778,zo=33779,Vl=35840,Wl=35841,jl=35842,Xl=35843,ql=36196,Yl=37492,Kl=37496,$l=37808,Jl=37809,Zl=37810,Ql=37811,eh=37812,th=37813,nh=37814,ih=37815,sh=37816,rh=37817,ah=37818,oh=37819,ch=37820,lh=37821,Go=36492,hh=36494,uh=36495,Lp=36283,fh=36284,dh=36285,ph=36286,xa=2300,_a=2301,Rc=2302,Iu=2400,Du=2401,Nu=2402,Cg=2500,Pg=0,Ip=1,mh=2,Lg=3200,Ig=3201,Dp=0,Dg=1,Xi="",pt="srgb",fn="srgb-linear",mc="linear",yt="srgb",Ls=7680,Uu=519,Ng=512,Ug=513,Fg=514,Np=515,Og=516,kg=517,Bg=518,zg=519,gh=35044,Fu="300 es",Si=2e3,Jo=2001;class Tr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ou=1234567;const aa=Math.PI/180,vr=180/Math.PI;function In(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function nu(i,e){return(i%e+e)%e}function Gg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hg(i,e,t){return i!==e?(t-i)/(e-i):0}function oa(i,e,t){return(1-t)*i+t*e}function Vg(i,e,t,n){return oa(i,e,1-Math.exp(-t*n))}function Wg(i,e=1){return e-Math.abs(nu(i,e*2)-e)}function jg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yg(i,e){return i+Math.random()*(e-i)}function Kg(i){return i*(.5-Math.random())}function $g(i){i!==void 0&&(Ou=i);let e=Ou+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jg(i){return i*aa}function Zg(i){return i*vr}function Qg(i){return(i&i-1)===0&&i!==0}function e0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function t0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function n0(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+n)/2),c=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*c,l*f,l*u,o*h);break;case"YZY":i.set(l*u,o*c,l*f,o*h);break;case"ZXZ":i.set(l*f,l*u,o*c,o*h);break;case"XZX":i.set(o*c,l*g,l*d,o*h);break;case"YXY":i.set(l*d,o*c,l*g,o*h);break;case"ZYZ":i.set(l*g,l*d,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const vt={DEG2RAD:aa,RAD2DEG:vr,generateUUID:In,clamp:Gt,euclideanModulo:nu,mapLinear:Gg,inverseLerp:Hg,lerp:oa,damp:Vg,pingpong:Wg,smoothstep:jg,smootherstep:Xg,randInt:qg,randFloat:Yg,randFloatSpread:Kg,seededRandom:$g,degToRad:Jg,radToDeg:Zg,isPowerOfTwo:Qg,ceilPowerOfTwo:e0,floorPowerOfTwo:t0,setQuaternionFromProperEuler:n0,normalize:Mt,denormalize:zn};class se{constructor(e=0,t=0){se.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class at{constructor(e,t,n,s,r,a,o,l,h){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){const c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],f=n[7],u=n[2],d=n[5],g=n[8],b=s[0],m=s[3],p=s[6],v=s[1],x=s[4],_=s[7],S=s[2],M=s[5],A=s[8];return r[0]=a*b+o*v+l*S,r[3]=a*m+o*x+l*M,r[6]=a*p+o*_+l*A,r[1]=h*b+c*v+f*S,r[4]=h*m+c*x+f*M,r[7]=h*p+c*_+f*A,r[2]=u*b+d*v+g*S,r[5]=u*m+d*x+g*M,r[8]=u*p+d*_+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],f=c*a-o*h,u=o*l-c*r,d=h*r-a*l,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=f*b,e[1]=(s*h-c*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(c*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*l-h*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Cc.makeScale(e,t)),this}rotate(e){return this.premultiply(Cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Cc=new at;function Up(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){const i=ya("canvas");return i.style.display="block",i}const ku={};function ia(i){i in ku||(ku[i]=!0,console.warn(i))}function s0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function r0(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function a0(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ft={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(i.r=Ti(i.r),i.g=Ti(i.g),i.b=Ti(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?mc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Bu=[.64,.33,.3,.6,.15,.06],zu=[.2126,.7152,.0722],Gu=[.3127,.329],Hu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft.define({[fn]:{primaries:Bu,whitePoint:Gu,transfer:mc,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:zu,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:Bu,whitePoint:Gu,transfer:yt,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:zu,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}});let Is;class o0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Is===void 0&&(Is=ya("canvas")),Is.width=e.width,Is.height=e.height;const n=Is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ya("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let c0=0;class Fp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pc(s[a].image)):r.push(Pc(s[a]))}else r=Pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?o0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let l0=0;class Ht extends Tr{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=Yi,s=Yi,r=yn,a=wi,o=Pn,l=Pi,h=Ht.DEFAULT_ANISOTROPY,c=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=In(),this.name="",this.source=new Fp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ws:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ws:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=yp;Ht.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+b)<.1&&Math.abs(g+m)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(h+1)/2,_=(d+1)/2,S=(p+1)/2,M=(c+u)/4,A=(f+b)/4,E=(g+m)/4;return x>_&&x>S?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=A/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=A/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(f-b)*(f-b)+(u-c)*(u-c));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-b)/v,this.z=(u-c)/v,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class h0 extends Tr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ht(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Fp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wn extends h0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Op extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class u0 extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],f=n[s+3];const u=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(f!==b||l!==u||h!==d||c!==g){let m=1-o;const p=l*u+h*d+c*g+f*b,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const S=Math.sqrt(x),M=Math.atan2(S,p*v);m=Math.sin(m*M)/S,o=Math.sin(o*M)/S}const _=o*v;if(l=l*m+u*_,h=h*m+d*_,c=c*m+g*_,f=f*m+b*_,m===1-o){const S=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=S,h*=S,c*=S,f*=S}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+c*f+l*d-h*u,e[t+1]=l*g+c*u+h*f-o*d,e[t+2]=h*g+c*d+o*u-l*f,e[t+3]=c*g-o*f-l*u-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*c*f+h*d*g,this._y=h*d*f-u*c*g,this._z=h*c*g+u*d*f,this._w=h*c*f-u*d*g;break;case"YXZ":this._x=u*c*f+h*d*g,this._y=h*d*f-u*c*g,this._z=h*c*g-u*d*f,this._w=h*c*f+u*d*g;break;case"ZXY":this._x=u*c*f-h*d*g,this._y=h*d*f+u*c*g,this._z=h*c*g+u*d*f,this._w=h*c*f-u*d*g;break;case"ZYX":this._x=u*c*f-h*d*g,this._y=h*d*f+u*c*g,this._z=h*c*g-u*d*f,this._w=h*c*f+u*d*g;break;case"YZX":this._x=u*c*f+h*d*g,this._y=h*d*f+u*c*g,this._z=h*c*g-u*d*f,this._w=h*c*f-u*d*g;break;case"XZY":this._x=u*c*f-h*d*g,this._y=h*d*f-u*c*g,this._z=h*c*g+u*d*f,this._w=h*c*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],f=t[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),f=Math.sin((1-t)*c)/h,u=Math.sin(t*c)/h;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),c=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*h+a*f-o*c,this.y=n+l*c+o*h-r*f,this.z=s+l*f+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lc=new L,Wu=new gn;class Dn{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),Ga.subVectors(this.max,Or),Ds.subVectors(e.a,Or),Ns.subVectors(e.b,Or),Us.subVectors(e.c,Or),Di.subVectors(Ns,Ds),Ni.subVectors(Us,Ns),is.subVectors(Ds,Us);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-is.z,is.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,is.z,0,-is.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-is.y,is.x,0];return!Ic(t,Ds,Ns,Us,Ga)||(t=[1,0,0,0,1,0,0,0,1],!Ic(t,Ds,Ns,Us,Ga))?!1:(Ha.crossVectors(Di,Ni),t=[Ha.x,Ha.y,Ha.z],Ic(t,Ds,Ns,Us,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const li=[new L,new L,new L,new L,new L,new L,new L,new L],Un=new L,za=new Dn,Ds=new L,Ns=new L,Us=new L,Di=new L,Ni=new L,is=new L,Or=new L,Ga=new L,Ha=new L,ss=new L;function Ic(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ss.fromArray(i,r);const o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=e.dot(ss),h=t.dot(ss),c=n.dot(ss);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const f0=new Dn,kr=new L,Dc=new L;class si{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):f0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);const t=kr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(Dc)),this.expandByPoint(kr.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hi=new L,Nc=new L,Va=new L,Ui=new L,Uc=new L,Wa=new L,Fc=new L;class Na{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nc.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),Ui.copy(this.origin).sub(Nc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Va),o=Ui.dot(this.direction),l=-Ui.dot(Va),h=Ui.lengthSq(),c=Math.abs(1-a*a);let f,u,d,g;if(c>0)if(f=a*l-o,u=a*o-l,g=r*c,f>=0)if(u>=-g)if(u<=g){const b=1/c;f*=b,u*=b,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+h}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Nc).addScaledVector(Va,u),d}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(n=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,a=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,a=(e.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){Uc.subVectors(t,e),Wa.subVectors(n,e),Fc.crossVectors(Uc,Wa);let a=this.direction.dot(Fc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ui.subVectors(this.origin,e);const l=o*this.direction.dot(Wa.crossVectors(Ui,Wa));if(l<0)return null;const h=o*this.direction.dot(Uc.cross(Ui));if(h<0||l+h>a)return null;const c=-o*Ui.dot(Fc);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,t,n,s,r,a,o,l,h,c,f,u,d,g,b,m){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,c,f,u,d,g,b,m)}set(e,t,n,s,r,a,o,l,h,c,f,u,d,g,b,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=a*c,d=a*f,g=o*c,b=o*f;t[0]=l*c,t[4]=-l*f,t[8]=h,t[1]=d+g*h,t[5]=u-b*h,t[9]=-o*l,t[2]=b-u*h,t[6]=g+d*h,t[10]=a*l}else if(e.order==="YXZ"){const u=l*c,d=l*f,g=h*c,b=h*f;t[0]=u+b*o,t[4]=g*o-d,t[8]=a*h,t[1]=a*f,t[5]=a*c,t[9]=-o,t[2]=d*o-g,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*c,d=l*f,g=h*c,b=h*f;t[0]=u-b*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*c,t[9]=b-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*c,d=a*f,g=o*c,b=o*f;t[0]=l*c,t[4]=g*h-d,t[8]=u*h+b,t[1]=l*f,t[5]=b*h+u,t[9]=d*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,d=a*h,g=o*l,b=o*h;t[0]=l*c,t[4]=b-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=d*f+g,t[10]=u-b*f}else if(e.order==="XZY"){const u=a*l,d=a*h,g=o*l,b=o*h;t[0]=l*c,t[4]=-f,t[8]=h*c,t[1]=u*f+b,t[5]=a*c,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*c,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d0,e,p0)}lookAt(e,t,n){const s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Fi.crossVectors(n,bn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Fi.crossVectors(n,bn)),Fi.normalize(),ja.crossVectors(bn,Fi),s[0]=Fi.x,s[4]=ja.x,s[8]=bn.x,s[1]=Fi.y,s[5]=ja.y,s[9]=bn.y,s[2]=Fi.z,s[6]=ja.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],f=n[5],u=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],v=n[3],x=n[7],_=n[11],S=n[15],M=s[0],A=s[4],E=s[8],w=s[12],y=s[1],C=s[5],F=s[9],U=s[13],B=s[2],k=s[6],I=s[10],G=s[14],N=s[3],Q=s[7],re=s[11],ee=s[15];return r[0]=a*M+o*y+l*B+h*N,r[4]=a*A+o*C+l*k+h*Q,r[8]=a*E+o*F+l*I+h*re,r[12]=a*w+o*U+l*G+h*ee,r[1]=c*M+f*y+u*B+d*N,r[5]=c*A+f*C+u*k+d*Q,r[9]=c*E+f*F+u*I+d*re,r[13]=c*w+f*U+u*G+d*ee,r[2]=g*M+b*y+m*B+p*N,r[6]=g*A+b*C+m*k+p*Q,r[10]=g*E+b*F+m*I+p*re,r[14]=g*w+b*U+m*G+p*ee,r[3]=v*M+x*y+_*B+S*N,r[7]=v*A+x*C+_*k+S*Q,r[11]=v*E+x*F+_*I+S*re,r[15]=v*w+x*U+_*G+S*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],f=e[6],u=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15];return g*(+r*l*f-s*h*f-r*o*u+n*h*u+s*o*d-n*l*d)+b*(+t*l*d-t*h*u+r*a*u-s*a*d+s*h*c-r*l*c)+m*(+t*h*f-t*o*d-r*a*f+n*a*d+r*o*c-n*h*c)+p*(-s*o*c-t*l*f+t*o*u+s*a*f-n*a*u+n*l*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],f=e[9],u=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],v=f*m*h-b*u*h+b*l*d-o*m*d-f*l*p+o*u*p,x=g*u*h-c*m*h-g*l*d+a*m*d+c*l*p-a*u*p,_=c*b*h-g*f*h+g*o*d-a*b*d-c*o*p+a*f*p,S=g*f*l-c*b*l-g*o*u+a*b*u+c*o*m-a*f*m,M=t*v+n*x+s*_+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/M;return e[0]=v*A,e[1]=(b*u*r-f*m*r-b*s*d+n*m*d+f*s*p-n*u*p)*A,e[2]=(o*m*r-b*l*r+b*s*h-n*m*h-o*s*p+n*l*p)*A,e[3]=(f*l*r-o*u*r-f*s*h+n*u*h+o*s*d-n*l*d)*A,e[4]=x*A,e[5]=(c*m*r-g*u*r+g*s*d-t*m*d-c*s*p+t*u*p)*A,e[6]=(g*l*r-a*m*r-g*s*h+t*m*h+a*s*p-t*l*p)*A,e[7]=(a*u*r-c*l*r+c*s*h-t*u*h-a*s*d+t*l*d)*A,e[8]=_*A,e[9]=(g*f*r-c*b*r-g*n*d+t*b*d+c*n*p-t*f*p)*A,e[10]=(a*b*r-g*o*r+g*n*h-t*b*h-a*n*p+t*o*p)*A,e[11]=(c*o*r-a*f*r-c*n*h+t*f*h+a*n*d-t*o*d)*A,e[12]=S*A,e[13]=(c*b*s-g*f*s+g*n*u-t*b*u-c*n*m+t*f*m)*A,e[14]=(g*o*s-a*b*s-g*n*l+t*b*l+a*n*m-t*o*m)*A,e[15]=(a*f*s-c*o*s+c*n*l-t*f*l-a*n*u+t*o*u)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,f=o+o,u=r*h,d=r*c,g=r*f,b=a*c,m=a*f,p=o*f,v=l*h,x=l*c,_=l*f,S=n.x,M=n.y,A=n.z;return s[0]=(1-(b+p))*S,s[1]=(d+_)*S,s[2]=(g-x)*S,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(u+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(g+x)*A,s[9]=(m-v)*A,s[10]=(1-(u+b))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Fs.set(s[0],s[1],s[2]).length();const a=Fs.set(s[4],s[5],s[6]).length(),o=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fn.copy(this);const h=1/r,c=1/a,f=1/o;return Fn.elements[0]*=h,Fn.elements[1]*=h,Fn.elements[2]*=h,Fn.elements[4]*=c,Fn.elements[5]*=c,Fn.elements[6]*=c,Fn.elements[8]*=f,Fn.elements[9]*=f,Fn.elements[10]*=f,t.setFromRotationMatrix(Fn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Si){const l=this.elements,h=2*r/(t-e),c=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let d,g;if(o===Si)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Jo)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Si){const l=this.elements,h=1/(t-e),c=1/(n-s),f=1/(a-r),u=(t+e)*h,d=(n+s)*c;let g,b;if(o===Si)g=(a+r)*f,b=-2*f;else if(o===Jo)g=r*f,b=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=b,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Fs=new L,Fn=new Je,d0=new L(0,0,0),p0=new L(1,1,1),Fi=new L,ja=new L,bn=new L,ju=new Je,Xu=new gn;class Wn{constructor(e=0,t=0,n=0,s=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ju,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class iu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let m0=0;const qu=new L,Os=new gn,ui=new Je,Xa=new L,Br=new L,g0=new L,b0=new gn,Yu=new L(1,0,0),Ku=new L(0,1,0),$u=new L(0,0,1),Ju={type:"added"},v0={type:"removed"},ks={type:"childadded",child:null},Oc={type:"childremoved",child:null};class Ct extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new L,t=new Wn,n=new gn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new at}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new iu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(Yu,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis($u,e)}translateOnAxis(e,t){return qu.copy(e).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yu,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis($u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Br,Xa,this.up):ui.lookAt(Xa,Br,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(ui),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ju),ks.child=e,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v0),Oc.child=e,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ju),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,g0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,b0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const f=l[h];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Ct.DEFAULT_UP=new L(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const On=new L,fi=new L,kc=new L,di=new L,Bs=new L,zs=new L,Zu=new L,Bc=new L,zc=new L,Gc=new L,Hc=new _t,Vc=new _t,Wc=new _t;class Cn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),fi.subVectors(n,t),kc.subVectors(e,t);const a=On.dot(On),o=On.dot(fi),l=On.dot(kc),h=fi.dot(fi),c=fi.dot(kc),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(h*l-o*c)*u,g=(a*c-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Hc.setScalar(0),Vc.setScalar(0),Wc.setScalar(0),Hc.fromBufferAttribute(e,t),Vc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hc,r.x),a.addScaledVector(Vc,r.y),a.addScaledVector(Wc,r.z),a}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),fi.subVectors(e,t),On.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),On.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Bs.subVectors(s,n),zs.subVectors(r,n),Bc.subVectors(e,n);const l=Bs.dot(Bc),h=zs.dot(Bc);if(l<=0&&h<=0)return t.copy(n);zc.subVectors(e,s);const c=Bs.dot(zc),f=zs.dot(zc);if(c>=0&&f<=c)return t.copy(s);const u=l*f-c*h;if(u<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(n).addScaledVector(Bs,a);Gc.subVectors(e,r);const d=Bs.dot(Gc),g=zs.dot(Gc);if(g>=0&&d<=g)return t.copy(r);const b=d*h-l*g;if(b<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(n).addScaledVector(zs,o);const m=c*g-d*f;if(m<=0&&f-c>=0&&d-g>=0)return Zu.subVectors(r,s),o=(f-c)/(f-c+(d-g)),t.copy(s).addScaledVector(Zu,o);const p=1/(m+b+u);return a=b*p,o=u*p,t.copy(n).addScaledVector(Bs,a).addScaledVector(zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},qa={h:0,s:0,l:0};function jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ae{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=nu(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jc(a,r,e+1/3),this.g=jc(a,r,e),this.b=jc(a,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){const n=kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return ft.fromWorkingColorSpace(en.copy(this),e),Math.round(Gt(en.r*255,0,255))*65536+Math.round(Gt(en.g*255,0,255))*256+Math.round(Gt(en.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(en.copy(this),t);const n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const f=a-o;switch(h=c<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=pt){ft.fromWorkingColorSpace(en.copy(this),e);const t=en.r,n=en.g,s=en.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(qa);const n=oa(Oi.h,qa.h,t),s=oa(Oi.s,qa.s,t),r=oa(Oi.l,qa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Ae;Ae.NAMES=kp;let x0=0;class Vn extends Tr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=In(),this.name="",this.blending=ar,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Dl,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Il&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class sn extends Vn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new L,Ya=new se;class nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gh&&(e.usage=this.usage),e}}class Bp extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class zp extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class He extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let _0=0;const Tn=new Je,Xc=new Ct,Gs=new L,vn=new Dn,zr=new Dn,Yt=new L;class Qe extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Up(e)?zp:Bp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return Xc.lookAt(e),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(vn.min,zr.min),vn.expandByPoint(Yt),Yt.addVectors(vn.max,zr.max),vn.expandByPoint(Yt)):(vn.expandByPoint(zr.min),vn.expandByPoint(zr.max))}vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Yt.fromBufferAttribute(o,h),l&&(Gs.fromBufferAttribute(e,h),Yt.add(Gs)),s=Math.max(s,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new L,l[E]=new L;const h=new L,c=new L,f=new L,u=new se,d=new se,g=new se,b=new L,m=new L;function p(E,w,y){h.fromBufferAttribute(n,E),c.fromBufferAttribute(n,w),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),c.sub(h),f.sub(h),d.sub(u),g.sub(u);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(b.copy(c).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(C),m.copy(f).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(C),o[E].add(b),o[w].add(b),o[y].add(b),l[E].add(m),l[w].add(m),l[y].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,w=v.length;E<w;++E){const y=v[E],C=y.start,F=y.count;for(let U=C,B=C+F;U<B;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new L,_=new L,S=new L,M=new L;function A(E){S.fromBufferAttribute(s,E),M.copy(S);const w=o[E];x.copy(w),x.sub(S.multiplyScalar(S.dot(w))).normalize(),_.crossVectors(M,w);const C=_.dot(l[E])<0?-1:1;a.setXYZW(E,x.x,x.y,x.z,C)}for(let E=0,w=v.length;E<w;++E){const y=v[E],C=y.start,F=y.count;for(let U=C,B=C+F;U<B;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,h=new L,c=new L,f=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){const g=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){const h=o.array,c=o.itemSize,f=o.normalized,u=new h.constructor(l.length*c);let d=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*c;for(let p=0;p<c;p++)u[g++]=h[d++]}return new nt(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=e(l,n);t.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,f=h.length;c<f;c++){const u=h[c],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const h=n[l];e.data.attributes[l]=h.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){const d=h[f];c.push(d.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(t))}const r=e.morphAttributes;for(const h in r){const c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,c=a.length;h<c;h++){const f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qu=new Je,rs=new Na,Ka=new si,ef=new L,$a=new L,Ja=new L,Za=new L,qc=new L,Qa=new L,tf=new L,eo=new L;class Ke extends Ct{constructor(e=new Qe,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Qa.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],f=r[l];c!==0&&(qc.fromBufferAttribute(f,e),a?Qa.addScaledVector(qc,c):Qa.addScaledVector(qc.sub(t),c))}t.add(Qa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(Ka.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Ka,ef)===null||rs.origin.distanceToSquared(ef)>(e.far-e.near)**2))&&(Qu.copy(r).invert(),rs.copy(e.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){const m=u[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,S=x;_<S;_+=3){const M=o.getX(_),A=o.getX(_+1),E=o.getX(_+2);s=to(this,p,e,n,h,c,f,M,A,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const v=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);s=to(this,a,e,n,h,c,f,v,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){const m=u[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,S=x;_<S;_+=3){const M=_,A=_+1,E=_+2;s=to(this,p,e,n,h,c,f,M,A,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){const v=m,x=m+1,_=m+2;s=to(this,a,e,n,h,c,f,v,x,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function y0(i,e,t,n,s,r,a,o){let l;if(e.side===Zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ci,o),l===null)return null;eo.copy(o),eo.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(eo);return h<t.near||h>t.far?null:{distance:h,point:eo.clone(),object:i}}function to(i,e,t,n,s,r,a,o,l,h){i.getVertexPosition(o,$a),i.getVertexPosition(l,Ja),i.getVertexPosition(h,Za);const c=y0(i,e,t,n,$a,Ja,Za,tf);if(c){const f=new L;Cn.getBarycoord(tf,$a,Ja,Za,f),s&&(c.uv=Cn.getInterpolatedAttribute(s,o,l,h,f,new se)),r&&(c.uv1=Cn.getInterpolatedAttribute(r,o,l,h,f,new se)),a&&(c.normal=Cn.getInterpolatedAttribute(a,o,l,h,f,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const u={a:o,b:l,c:h,normal:new L,materialIndex:0};Cn.getNormal($a,Ja,Za,u.normal),c.face=u,c.barycoord=f}return c}class ln extends Qe{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(h,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(f,2));function g(b,m,p,v,x,_,S,M,A,E,w){const y=_/A,C=S/E,F=_/2,U=S/2,B=M/2,k=A+1,I=E+1;let G=0,N=0;const Q=new L;for(let re=0;re<I;re++){const ee=re*C-U;for(let V=0;V<k;V++){const Z=V*y-F;Q[b]=Z*v,Q[m]=ee*x,Q[p]=B,h.push(Q.x,Q.y,Q.z),Q[b]=0,Q[m]=0,Q[p]=M>0?1:-1,c.push(Q.x,Q.y,Q.z),f.push(V/A),f.push(1-re/E),G+=1}}for(let re=0;re<E;re++)for(let ee=0;ee<A;ee++){const V=u+ee+k*re,Z=u+ee+k*(re+1),X=u+(ee+1)+k*(re+1),ie=u+(ee+1)+k*re;l.push(V,Z,ie),l.push(Z,X,ie),N+=6}o.addGroup(d,N,w),d+=N,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function cn(i){const e={};for(let t=0;t<i.length;t++){const n=xr(i[t]);for(const s in n)e[s]=n[s]}return e}function M0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Ma={clone:xr,merge:cn};var w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kt extends Vn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=S0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=M0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Hp extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new L,nf=new se,sf=new se;class tn extends Hp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,nf,sf),t.subVectors(sf,nf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(aa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Hs=-90,Vs=1;class A0 extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(Hs,Vs,e,t);s.layers=this.layers,this.add(s);const r=new tn(Hs,Vs,e,t);r.layers=this.layers,this.add(r);const a=new tn(Hs,Vs,e,t);a.layers=this.layers,this.add(a);const o=new tn(Hs,Vs,e,t);o.layers=this.layers,this.add(o);const l=new tn(Hs,Vs,e,t);l.layers=this.layers,this.add(l);const h=new tn(Hs,Vs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const h of t)this.remove(h);if(e===Si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,c),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Vp extends Ht{constructor(e,t,n,s,r,a,o,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:pr,super(e,t,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class E0 extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Ei});r.uniforms.tEquirect.value=t;const a=new Ke(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=yn),new A0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Yc=new L,T0=new L,R0=new at;class ms{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Yc.subVectors(n,t).cross(T0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||R0.getNormalMatrix(e),s=this.coplanarPoint(Yc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const as=new si,no=new L;class su{constructor(e=new ms,t=new ms,n=new ms,s=new ms,r=new ms,a=new ms){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Si){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],f=s[6],u=s[7],d=s[8],g=s[9],b=s[10],m=s[11],p=s[12],v=s[13],x=s[14],_=s[15];if(n[0].setComponents(l-r,u-h,m-d,_-p).normalize(),n[1].setComponents(l+r,u+h,m+d,_+p).normalize(),n[2].setComponents(l+a,u+c,m+g,_+v).normalize(),n[3].setComponents(l-a,u-c,m-g,_-v).normalize(),n[4].setComponents(l-o,u-f,m-b,_-x).normalize(),t===Si)n[5].setComponents(l+o,u+f,m+b,_+x).normalize();else if(t===Jo)n[5].setComponents(o,f,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(no.x=s.normal.x>0?e.max.x:e.min.x,no.y=s.normal.y>0?e.max.y:e.min.y,no.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function C0(i){const e=new WeakMap;function t(o,l){const h=o.array,c=o.usage,f=h.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,h,c),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,h){const c=l.array,f=l.updateRanges;if(i.bindBuffer(h,o),f.length===0)i.bufferSubData(h,0,c);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){const g=f[u],b=f[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,f[u]=b)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){const b=f[d];i.bufferSubData(h,b.start*c.BYTES_PER_ELEMENT,c,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}class ii extends Qe{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,f=e/o,u=t/l,d=[],g=[],b=[],m=[];for(let p=0;p<c;p++){const v=p*u-a;for(let x=0;x<h;x++){const _=x*f-r;g.push(_,-v,0),b.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const x=v+h*p,_=v+h*(p+1),S=v+1+h*(p+1),M=v+1+h*p;d.push(x,_,M),d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.widthSegments,e.heightSegments)}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U0=`#ifdef USE_ALPHATEST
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,eb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tb=`vec3 transformedNormal = objectNormal;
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
#endif`,nb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ib=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ab="gl_FragColor = linearToOutputTexel( gl_FragColor );",ob=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cb=`#ifdef USE_ENVMAP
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
#endif`,lb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hb=`#ifdef USE_ENVMAP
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
#endif`,ub=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fb=`#ifdef USE_ENVMAP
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
#endif`,db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bb=`#ifdef USE_GRADIENTMAP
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
}`,vb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_b=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yb=`uniform bool receiveShadow;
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
#endif`,Mb=`#ifdef USE_ENVMAP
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
#endif`,wb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ab=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tb=`PhysicalMaterial material;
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
#endif`,Rb=`struct PhysicalMaterial {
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
}`,Cb=`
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
#endif`,Pb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ib=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Db=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ub=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ob=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bb=`#if defined( USE_POINTS_UV )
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
#endif`,zb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jb=`#ifdef USE_MORPHTARGETS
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
#endif`,Xb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zb=`#ifdef USE_NORMALMAP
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
#endif`,Qb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pv=`float getShadowMask() {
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
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pv=`uniform sampler2D t2D;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`#include <common>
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
}`,Fv=`#if DEPTH_PACKING == 3200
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
}`,Ov=`#define DISTANCE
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
}`,kv=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gv=`uniform float scale;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Wv=`uniform vec3 diffuse;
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
}`,jv=`#define LAMBERT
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define MATCAP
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
}`,Yv=`#define MATCAP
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
}`,Kv=`#define NORMAL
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
}`,$v=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,Zv=`#define PHONG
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
}`,Qv=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:P0,alphahash_pars_fragment:L0,alphamap_fragment:I0,alphamap_pars_fragment:D0,alphatest_fragment:N0,alphatest_pars_fragment:U0,aomap_fragment:F0,aomap_pars_fragment:O0,batching_pars_vertex:k0,batching_vertex:B0,begin_vertex:z0,beginnormal_vertex:G0,bsdfs:H0,iridescence_fragment:V0,bumpmap_pars_fragment:W0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:Y0,color_fragment:K0,color_pars_fragment:$0,color_pars_vertex:J0,color_vertex:Z0,common:Q0,cube_uv_reflection_fragment:eb,defaultnormal_vertex:tb,displacementmap_pars_vertex:nb,displacementmap_vertex:ib,emissivemap_fragment:sb,emissivemap_pars_fragment:rb,colorspace_fragment:ab,colorspace_pars_fragment:ob,envmap_fragment:cb,envmap_common_pars_fragment:lb,envmap_pars_fragment:hb,envmap_pars_vertex:ub,envmap_physical_pars_fragment:Mb,envmap_vertex:fb,fog_vertex:db,fog_pars_vertex:pb,fog_fragment:mb,fog_pars_fragment:gb,gradientmap_pars_fragment:bb,lightmap_pars_fragment:vb,lights_lambert_fragment:xb,lights_lambert_pars_fragment:_b,lights_pars_begin:yb,lights_toon_fragment:wb,lights_toon_pars_fragment:Sb,lights_phong_fragment:Ab,lights_phong_pars_fragment:Eb,lights_physical_fragment:Tb,lights_physical_pars_fragment:Rb,lights_fragment_begin:Cb,lights_fragment_maps:Pb,lights_fragment_end:Lb,logdepthbuf_fragment:Ib,logdepthbuf_pars_fragment:Db,logdepthbuf_pars_vertex:Nb,logdepthbuf_vertex:Ub,map_fragment:Fb,map_pars_fragment:Ob,map_particle_fragment:kb,map_particle_pars_fragment:Bb,metalnessmap_fragment:zb,metalnessmap_pars_fragment:Gb,morphinstance_vertex:Hb,morphcolor_vertex:Vb,morphnormal_vertex:Wb,morphtarget_pars_vertex:jb,morphtarget_vertex:Xb,normal_fragment_begin:qb,normal_fragment_maps:Yb,normal_pars_fragment:Kb,normal_pars_vertex:$b,normal_vertex:Jb,normalmap_pars_fragment:Zb,clearcoat_normal_fragment_begin:Qb,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:tv,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:sv,premultiplied_alpha_fragment:rv,project_vertex:av,dithering_fragment:ov,dithering_pars_fragment:cv,roughnessmap_fragment:lv,roughnessmap_pars_fragment:hv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:fv,shadowmap_vertex:dv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:bv,skinnormal_vertex:vv,specularmap_fragment:xv,specularmap_pars_fragment:_v,tonemapping_fragment:yv,tonemapping_pars_fragment:Mv,transmission_fragment:wv,transmission_pars_fragment:Sv,uv_pars_fragment:Av,uv_pars_vertex:Ev,uv_vertex:Tv,worldpos_vertex:Rv,background_vert:Cv,background_frag:Pv,backgroundCube_vert:Lv,backgroundCube_frag:Iv,cube_vert:Dv,cube_frag:Nv,depth_vert:Uv,depth_frag:Fv,distanceRGBA_vert:Ov,distanceRGBA_frag:kv,equirect_vert:Bv,equirect_frag:zv,linedashed_vert:Gv,linedashed_frag:Hv,meshbasic_vert:Vv,meshbasic_frag:Wv,meshlambert_vert:jv,meshlambert_frag:Xv,meshmatcap_vert:qv,meshmatcap_frag:Yv,meshnormal_vert:Kv,meshnormal_frag:$v,meshphong_vert:Jv,meshphong_frag:Zv,meshphysical_vert:Qv,meshphysical_frag:ex,meshtoon_vert:tx,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ax,sprite_vert:ox,sprite_frag:cx},Ie={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Jn={basic:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:cn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:cn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:cn([Ie.points,Ie.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:cn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:cn([Ie.common,Ie.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:cn([Ie.sprite,Ie.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:cn([Ie.common,Ie.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:cn([Ie.lights,Ie.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Jn.physical={uniforms:cn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const io={r:0,b:0,g:0},os=new Wn,lx=new Je;function hx(i,e,t,n,s,r,a){const o=new Ae(0);let l=r===!0?0:1,h,c,f=null,u=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function b(v){let x=!1;const _=g(v);_===null?p(o,l):_&&_.isColor&&(p(_,1),x=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===pc)?(c===void 0&&(c=new Ke(new ln(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:xr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),os.copy(x.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(os)),c.material.toneMapped=ft.getTransfer(_.colorSpace)!==yt,(f!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Ke(new ii(2,2),new Kt({name:"BackgroundMaterial",uniforms:xr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=ft.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function p(v,x){v.getRGB(io,Gp(i)),n.buffers.color.setClear(io.r,io.g,io.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:b,addToRenderList:m}}function ux(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(y,C,F,U,B){let k=!1;const I=f(U,F,C);r!==I&&(r=I,h(r.object)),k=d(y,U,F,B),k&&g(y,U,F,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(y,C,F,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function c(y){return i.deleteVertexArray(y)}function f(y,C,F){const U=F.wireframe===!0;let B=n[y.id];B===void 0&&(B={},n[y.id]=B);let k=B[C.id];k===void 0&&(k={},B[C.id]=k);let I=k[U];return I===void 0&&(I=u(l()),k[U]=I),I}function u(y){const C=[],F=[],U=[];for(let B=0;B<t;B++)C[B]=0,F[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:U,object:y,attributes:{},index:null}}function d(y,C,F,U){const B=r.attributes,k=C.attributes;let I=0;const G=F.getAttributes();for(const N in G)if(G[N].location>=0){const re=B[N];let ee=k[N];if(ee===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),re===void 0||re.attribute!==ee||ee&&re.data!==ee.data)return!0;I++}return r.attributesNum!==I||r.index!==U}function g(y,C,F,U){const B={},k=C.attributes;let I=0;const G=F.getAttributes();for(const N in G)if(G[N].location>=0){let re=k[N];re===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(re=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(re=y.instanceColor));const ee={};ee.attribute=re,re&&re.data&&(ee.data=re.data),B[N]=ee,I++}r.attributes=B,r.attributesNum=I,r.index=U}function b(){const y=r.newAttributes;for(let C=0,F=y.length;C<F;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){const F=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;F[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),B[y]!==C&&(i.vertexAttribDivisor(y,C),B[y]=C)}function v(){const y=r.newAttributes,C=r.enabledAttributes;for(let F=0,U=C.length;F<U;F++)C[F]!==y[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function x(y,C,F,U,B,k,I){I===!0?i.vertexAttribIPointer(y,C,F,B,k):i.vertexAttribPointer(y,C,F,U,B,k)}function _(y,C,F,U){b();const B=U.attributes,k=F.getAttributes(),I=C.defaultAttributeValues;for(const G in k){const N=k[G];if(N.location>=0){let Q=B[G];if(Q===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){const re=Q.normalized,ee=Q.itemSize,V=e.get(Q);if(V===void 0)continue;const Z=V.buffer,X=V.type,ie=V.bytesPerElement,Y=X===i.INT||X===i.UNSIGNED_INT||Q.gpuType===Kh;if(Q.isInterleavedBufferAttribute){const J=Q.data,te=J.stride,ae=Q.offset;if(J.isInstancedInterleavedBuffer){for(let be=0;be<N.locationSize;be++)p(N.location+be,J.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let be=0;be<N.locationSize;be++)m(N.location+be);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let be=0;be<N.locationSize;be++)x(N.location+be,ee/N.locationSize,X,re,te*ie,(ae+ee/N.locationSize*be)*ie,Y)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)p(N.location+J,Q.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<N.locationSize;J++)m(N.location+J);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let J=0;J<N.locationSize;J++)x(N.location+J,ee/N.locationSize,X,re,ee*ie,ee/N.locationSize*J*ie,Y)}}else if(I!==void 0){const re=I[G];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(N.location,re);break;case 3:i.vertexAttrib3fv(N.location,re);break;case 4:i.vertexAttrib4fv(N.location,re);break;default:i.vertexAttrib1fv(N.location,re)}}}}v()}function S(){E();for(const y in n){const C=n[y];for(const F in C){const U=C[F];for(const B in U)c(U[B].object),delete U[B];delete C[F]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const F in C){const U=C[F];for(const B in U)c(U[B].object),delete U[B];delete C[F]}delete n[y.id]}function A(y){for(const C in n){const F=n[C];if(F[y.id]===void 0)continue;const U=F[y.id];for(const B in U)c(U[B].object),delete U[B];delete F[y.id]}}function E(){w(),a=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function fx(i,e,t){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),t.update(c,n,1)}function a(h,c,f){f!==0&&(i.drawArraysInstanced(n,h,c,f),t.update(c,n,f))}function o(h,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,f);let d=0;for(let g=0;g<f;g++)d+=c[g];t.update(d,n,1)}function l(h,c,f,u){if(f===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)a(h[g],c[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,c,0,u,0,f);let g=0;for(let b=0;b<f;b++)g+=c[b]*u[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const E=A===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Pi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Gn&&!E)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:S,maxSamples:M}}function px(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ms,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=c(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{const v=r?0:n,x=v*4;let _=p.clippingState||null;l.value=_,_=c(g,u,x,d);for(let S=0;S!==x;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(f,u,d,g){const b=f!==null?f.length:0;let m=null;if(b!==0){if(m=l.value,g!==!0||m===null){const p=d+b*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=d;x!==b;++x,_+=4)a.copy(f[x]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}function mx(i){let e=new WeakMap;function t(a,o){return o===Gl?a.mapping=pr:o===Hl&&(a.mapping=mr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Gl||o===Hl)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new E0(l.height);return h.fromEquirectangularTexture(i,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class gc extends Hp{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const sr=4,rf=[.125,.215,.35,.446,.526,.582],vs=20,Kc=new gc,af=new Ae;let $c=null,Jc=0,Zc=0,Qc=!1;const gs=(1+Math.sqrt(5))/2,Ws=1/gs,of=[new L(-gs,Ws,0),new L(gs,Ws,0),new L(-Ws,0,gs),new L(Ws,0,gs),new L(0,gs,-Ws),new L(0,gs,Ws),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class bh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){$c=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($c,Jc,Zc),this._renderer.xr.enabled=Qc,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===pr||e.mapping===mr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$c=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Qc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Qn,format:Pn,colorSpace:fn,depthBuffer:!1},s=cf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gx(r)),this._blurMaterial=bx(r,e,t)}return s}_compileMaterial(e){const t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,Kc)}_sceneToCubeUV(e,t,n,s){const o=new tn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,u=c.toneMapping;c.getClearColor(af),c.toneMapping=Zi,c.autoClear=!1;const d=new sn({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new Ke(new ln,d);let b=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,b=!0):(d.color.copy(af),b=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));const x=this._cubeSize;so(s,v*x,p>2?x:0,x,x),c.setRenderTarget(s),b&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=u,c.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===pr||e.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;so(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Kc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=of[(s-r-1)%of.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,f=new Ke(this._lodPlanes[s],h),u=h.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vs-1),b=r/g,m=isFinite(r)?1+Math.floor(c*b):vs;m>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);const p=[];let v=0;for(let A=0;A<vs;++A){const E=A/b,w=Math.exp(-E*E/2);p.push(w),A===0?v+=w:A<m&&(v+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const _=this._sizeLods[s],S=3*_*(s>x-sr?s-x+sr:0),M=4*(this._cubeSize-_);so(t,S,M,3*_,2*_),l.setRenderTarget(t),l.render(f,Kc)}}function gx(i){const e=[],t=[],n=[];let s=i;const r=i-sr+1+rf.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-sr?l=rf[a-i+sr-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,f=1+h,u=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,g=6,b=3,m=2,p=1,v=new Float32Array(b*g*d),x=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let M=0;M<d;M++){const A=M%3*2/3-1,E=M>2?0:-1,w=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];v.set(w,b*g*M),x.set(u,m*g*M);const y=[M,M,M,M,M,M];_.set(y,p*g*M)}const S=new Qe;S.setAttribute("position",new nt(v,b)),S.setAttribute("uv",new nt(x,m)),S.setAttribute("faceIndex",new nt(_,p)),e.push(S),s>sr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cf(i,e,t){const n=new wn(i,e,t);return n.texture.mapping=pc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function bx(i,e,t){const n=new Float32Array(vs),s=new L(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function lf(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ru(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function hf(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ru(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function ru(){return`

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
	`}function vx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===Gl||l===Hl,c=l===pr||l===mr;if(h||c){let f=e.get(o);const u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new bh(i)),f=h?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const d=o.image;return h&&d&&d.height>0||c&&d&&s(d)?(t===null&&(t=new bh(i)),f=h?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function xx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ia("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _x(i,e,t,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const b=u.morphAttributes[g];for(let m=0,p=b.length;m<p;m++)e.remove(b[m])}u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const g in u)e.update(u[g],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const b=d[g];for(let m=0,p=b.length;m<p;m++)e.update(b[m],i.ARRAY_BUFFER)}}function h(f){const u=[],d=f.index,g=f.attributes.position;let b=0;if(d!==null){const v=d.array;b=d.version;for(let x=0,_=v.length;x<_;x+=3){const S=v[x+0],M=v[x+1],A=v[x+2];u.push(S,M,M,A,A,S)}}else if(g!==void 0){const v=g.array;b=g.version;for(let x=0,_=v.length/3-1;x<_;x+=3){const S=x+0,M=x+1,A=x+2;u.push(S,M,M,A,A,S)}}else return;const m=new(Up(u)?zp:Bp)(u,1);m.version=b;const p=r.get(f);p&&e.remove(p),r.set(f,m)}function c(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:c}}function yx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function h(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*a,g),t.update(d,n,g))}function c(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function f(u,d,g,b){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)h(u[p]/a,d[p],b[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,b,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*b[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function Mx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wx(i,e,t){const n=new WeakMap,s=new _t;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let _=o.attributes.position.count*x,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const M=new Float32Array(_*S*4*f),A=new Op(M,_,S,f);A.type=Gn,A.needsUpdate=!0;const E=x*4;for(let y=0;y<f;y++){const C=m[y],F=p[y],U=v[y],B=_*S*4*y;for(let k=0;k<C.count;k++){const I=k*E;d===!0&&(s.fromBufferAttribute(C,k),M[B+I+0]=s.x,M[B+I+1]=s.y,M[B+I+2]=s.z,M[B+I+3]=0),g===!0&&(s.fromBufferAttribute(F,k),M[B+I+4]=s.x,M[B+I+5]=s.y,M[B+I+6]=s.z,M[B+I+7]=0),b===!0&&(s.fromBufferAttribute(U,k),M[B+I+8]=s.x,M[B+I+9]=s.y,M[B+I+10]=s.z,M[B+I+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new se(_,S)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<h.length;b++)d+=h[b];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Sx(i,e,t,n){let s=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,f=e.get(l,c);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function a(){s=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}class jp extends Ht{constructor(e,t,n,s,r,a,o,l,h,c=or){if(c!==or&&c!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===or&&(n=Ss),n===void 0&&c===br&&(n=gr),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Xp=new Ht,uf=new jp(1,1),qp=new Op,Yp=new u0,Kp=new Vp,ff=[],df=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function Rr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bc(i,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ax(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Rx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Cx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;gf.set(n),i.uniformMatrix2fv(this.addr,!1,gf),Wt(t,n)}}function Px(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;mf.set(n),i.uniformMatrix3fv(this.addr,!1,mf),Wt(t,n)}}function Lx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;pf.set(n),i.uniformMatrix4fv(this.addr,!1,pf),Wt(t,n)}}function Ix(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Ux(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Fx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ox(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function kx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Bx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function zx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(uf.compareFunction=Np,r=uf):r=Xp,t.setTexture2D(e||r,s)}function Gx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yp,s)}function Hx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Kp,s)}function Vx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qp,s)}function Wx(i){switch(i){case 5126:return Ax;case 35664:return Ex;case 35665:return Tx;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Ix;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return kx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Vx}}function jx(i,e){i.uniform1fv(this.addr,e)}function Xx(i,e){const t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function qx(i,e){const t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function Yx(i,e){const t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function Kx(i,e){const t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $x(i,e){const t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jx(i,e){const t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zx(i,e){i.uniform1iv(this.addr,e)}function Qx(i,e){i.uniform2iv(this.addr,e)}function e_(i,e){i.uniform3iv(this.addr,e)}function t_(i,e){i.uniform4iv(this.addr,e)}function n_(i,e){i.uniform1uiv(this.addr,e)}function i_(i,e){i.uniform2uiv(this.addr,e)}function s_(i,e){i.uniform3uiv(this.addr,e)}function r_(i,e){i.uniform4uiv(this.addr,e)}function a_(i,e,t){const n=this.cache,s=e.length,r=bc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Xp,r[a])}function o_(i,e,t){const n=this.cache,s=e.length,r=bc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yp,r[a])}function c_(i,e,t){const n=this.cache,s=e.length,r=bc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Kp,r[a])}function l_(i,e,t){const n=this.cache,s=e.length,r=bc(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qp,r[a])}function h_(i){switch(i){case 5126:return jx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Kx;case 35675:return $x;case 35676:return Jx;case 5124:case 35670:return Zx;case 35667:case 35671:return Qx;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return a_;case 35679:case 36299:case 36307:return o_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}class u_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}}class f_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h_(t.type)}}class d_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const el=/(\w+)(\])?(\[|\.)?/g;function bf(i,e){i.seq.push(e),i.map[e.id]=e}function p_(i,e,t){const n=i.name,s=n.length;for(el.lastIndex=0;;){const r=el.exec(n),a=el.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){bf(t,h===void 0?new u_(o,i,e):new f_(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new d_(o),bf(t,f)),t=f}}}class Ho{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);p_(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function vf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const m_=37297;let g_=0;function b_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const xf=new at;function v_(i){ft._getMatrix(xf,ft.workingColorSpace,i);const e=`mat3( ${xf.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case mc:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _f(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+b_(i.getShaderSource(e),a)}else return s}function x_(i,e){const t=v_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function __(i,e){let t;switch(e){case gp:t="Linear";break;case bp:t="Reinhard";break;case vp:t="Cineon";break;case xp:t="ACESFilmic";break;case _p:t="AgX";break;case Yh:t="Neutral";break;case Tg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ro=new L;function y_(){ft.getLuminanceCoefficients(ro);const i=ro.x.toFixed(4),e=ro.y.toFixed(4),t=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function w_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function S_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function sa(i){return i!==""}function yf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(A_,T_)}const E_=new Map;function T_(i,e){let t=ct[e];if(t===void 0){const n=E_.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vh(t)}const R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(i){return i.replace(R_,C_)}function C_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function P_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function L_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:e="ENVMAP_TYPE_CUBE";break;case pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function I_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:e="ENVMAP_MODE_REFRACTION";break}return e}function D_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mp:e="ENVMAP_BLENDING_MULTIPLY";break;case Ag:e="ENVMAP_BLENDING_MIX";break;case Eg:e="ENVMAP_BLENDING_ADD";break}return e}function N_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function U_(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=P_(t),h=L_(t),c=I_(t),f=D_(t),u=N_(t),d=M_(t),g=w_(r),b=s.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(m=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Zi?__("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,x_("linearToOutputTexel",t.outputColorSpace),y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),a=vh(a),a=yf(a,t),a=Mf(a,t),o=vh(o),o=yf(o,t),o=Mf(o,t),a=wf(a),o=wf(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=v+m+a,_=v+p+o,S=vf(s,s.VERTEX_SHADER,x),M=vf(s,s.FRAGMENT_SHADER,_);s.attachShader(b,S),s.attachShader(b,M),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function A(C){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(b).trim(),U=s.getShaderInfoLog(S).trim(),B=s.getShaderInfoLog(M).trim();let k=!0,I=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,S,M);else{const G=_f(s,S,"vertex"),N=_f(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+G+`
`+N)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||B==="")&&(I=!1);I&&(C.diagnostics={runnable:k,programLog:F,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:p}})}s.deleteShader(S),s.deleteShader(M),E=new Ho(s,b),w=S_(s,b)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(b,m_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=g_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=S,this.fragmentShader=M,this}let F_=0;class O_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new k_(e),t.set(e,n)),n}}class k_{constructor(e){this.id=F_++,this.code=e,this.usedTimes=0}}function B_(i,e,t,n,s,r,a){const o=new iu,l=new O_,h=new Set,c=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return h.add(w),w===0?"uv":`uv${w}`}function m(w,y,C,F,U){const B=F.fog,k=U.geometry,I=w.isMeshStandardMaterial?F.environment:null,G=(w.isMeshStandardMaterial?t:e).get(w.envMap||I),N=G&&G.mapping===pc?G.image.height:null,Q=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const re=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ee=re!==void 0?re.length:0;let V=0;k.morphAttributes.position!==void 0&&(V=1),k.morphAttributes.normal!==void 0&&(V=2),k.morphAttributes.color!==void 0&&(V=3);let Z,X,ie,Y;if(Q){const mt=Jn[Q];Z=mt.vertexShader,X=mt.fragmentShader}else Z=w.vertexShader,X=w.fragmentShader,l.update(w),ie=l.getVertexShaderID(w),Y=l.getFragmentShaderID(w);const J=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),ae=U.isInstancedMesh===!0,be=U.isBatchedMesh===!0,Se=!!w.map,$=!!w.matcap,oe=!!G,D=!!w.aoMap,Re=!!w.lightMap,pe=!!w.bumpMap,xe=!!w.normalMap,_e=!!w.displacementMap,Ge=!!w.emissiveMap,we=!!w.metalnessMap,P=!!w.roughnessMap,T=w.anisotropy>0,K=w.clearcoat>0,ce=w.dispersion>0,me=w.iridescence>0,le=w.sheen>0,ke=w.transmission>0,Te=T&&!!w.anisotropyMap,Pe=K&&!!w.clearcoatMap,rt=K&&!!w.clearcoatNormalMap,ve=K&&!!w.clearcoatRoughnessMap,De=me&&!!w.iridescenceMap,Ve=me&&!!w.iridescenceThicknessMap,Ze=le&&!!w.sheenColorMap,Ne=le&&!!w.sheenRoughnessMap,it=!!w.specularMap,he=!!w.specularColorMap,Ue=!!w.specularIntensityMap,O=ke&&!!w.transmissionMap,ye=ke&&!!w.thicknessMap,ne=!!w.gradientMap,fe=!!w.alphaMap,Ee=w.alphaTest>0,Le=!!w.alphaHash,et=!!w.extensions;let St=Zi;w.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(St=i.toneMapping);const It={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:Z,fragmentShader:X,defines:w.defines,customVertexShaderID:ie,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:be,batchingColor:be&&U._colorsTexture!==null,instancing:ae,instancingColor:ae&&U.instanceColor!==null,instancingMorph:ae&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:fn,alphaToCoverage:!!w.alphaToCoverage,map:Se,matcap:$,envMap:oe,envMapMode:oe&&G.mapping,envMapCubeUVHeight:N,aoMap:D,lightMap:Re,bumpMap:pe,normalMap:xe,displacementMap:u&&_e,emissiveMap:Ge,normalMapObjectSpace:xe&&w.normalMapType===Dg,normalMapTangentSpace:xe&&w.normalMapType===Dp,metalnessMap:we,roughnessMap:P,anisotropy:T,anisotropyMap:Te,clearcoat:K,clearcoatMap:Pe,clearcoatNormalMap:rt,clearcoatRoughnessMap:ve,dispersion:ce,iridescence:me,iridescenceMap:De,iridescenceThicknessMap:Ve,sheen:le,sheenColorMap:Ze,sheenRoughnessMap:Ne,specularMap:it,specularColorMap:he,specularIntensityMap:Ue,transmission:ke,transmissionMap:O,thicknessMap:ye,gradientMap:ne,opaque:w.transparent===!1&&w.blending===ar&&w.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ee,alphaHash:Le,combine:w.combine,mapUv:Se&&b(w.map.channel),aoMapUv:D&&b(w.aoMap.channel),lightMapUv:Re&&b(w.lightMap.channel),bumpMapUv:pe&&b(w.bumpMap.channel),normalMapUv:xe&&b(w.normalMap.channel),displacementMapUv:_e&&b(w.displacementMap.channel),emissiveMapUv:Ge&&b(w.emissiveMap.channel),metalnessMapUv:we&&b(w.metalnessMap.channel),roughnessMapUv:P&&b(w.roughnessMap.channel),anisotropyMapUv:Te&&b(w.anisotropyMap.channel),clearcoatMapUv:Pe&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:rt&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&b(w.sheenRoughnessMap.channel),specularMapUv:it&&b(w.specularMap.channel),specularColorMapUv:he&&b(w.specularColorMap.channel),specularIntensityMapUv:Ue&&b(w.specularIntensityMap.channel),transmissionMapUv:O&&b(w.transmissionMap.channel),thicknessMapUv:ye&&b(w.thicknessMap.channel),alphaMapUv:fe&&b(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(xe||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Se||fe),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:te,skinning:U.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:V,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:Se&&w.map.isVideoTexture===!0&&ft.getTransfer(w.map.colorSpace)===yt,decodeVideoTextureEmissive:Ge&&w.emissiveMap.isVideoTexture===!0&&ft.getTransfer(w.emissiveMap.colorSpace)===yt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nn,flipSided:w.side===Zt,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:et&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&w.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return It.vertexUv1s=h.has(1),It.vertexUv2s=h.has(2),It.vertexUv3s=h.has(3),h.clear(),It}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)y.push(C),y.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(v(y,w),x(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function v(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function x(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const y=g[w.type];let C;if(y){const F=Jn[y];C=Ma.clone(F.uniforms)}else C=w.uniforms;return C}function S(w,y){let C;for(let F=0,U=c.length;F<U;F++){const B=c[F];if(B.cacheKey===y){C=B,++C.usedTimes;break}}return C===void 0&&(C=new U_(i,y,w,r),c.push(C)),C}function M(w){if(--w.usedTimes===0){const y=c.indexOf(w);c[y]=c[c.length-1],c.pop(),w.destroy()}}function A(w){l.remove(w)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:E}}function z_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function G_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Af(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ef(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,u,d,g,b,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:b,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=b,p.group=m),e++,p}function o(f,u,d,g,b,m){const p=a(f,u,d,g,b,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,u,d,g,b,m){const p=a(f,u,d,g,b,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function h(f,u){t.length>1&&t.sort(f||G_),n.length>1&&n.sort(u||Af),s.length>1&&s.sort(u||Af)}function c(){for(let f=e,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function H_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ef,i.set(n,[a])):s>=r.length?(a=new Ef,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function V_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ae};break;case"SpotLight":t={position:new L,direction:new L,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function W_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let j_=0;function X_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q_(i){const e=new V_,t=W_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);const s=new L,r=new Je,a=new Je;function o(h){let c=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,v=0,x=0,_=0,S=0,M=0,A=0;h.sort(X_);for(let w=0,y=h.length;w<y;w++){const C=h[w],F=C.color,U=C.intensity,B=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=F.r*U,f+=F.g*U,u+=F.b*U;else if(C.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(C.sh.coefficients[I],U);A++}else if(C.isDirectionalLight){const I=e.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,N=t.get(C);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=I,d++}else if(C.isSpotLight){const I=e.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(F).multiplyScalar(U),I.distance=B,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,n.spot[b]=I;const G=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,G.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[b]=G.matrix,C.castShadow){const N=t.get(C);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.spotShadow[b]=N,n.spotShadowMap[b]=k,_++}b++}else if(C.isRectAreaLight){const I=e.get(C);I.color.copy(F).multiplyScalar(U),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=I,m++}else if(C.isPointLight){const I=e.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),I.distance=C.distance,I.decay=C.decay,C.castShadow){const G=C.shadow,N=t.get(C);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,N.shadowCameraNear=G.camera.near,N.shadowCameraFar=G.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=I,g++}else if(C.isHemisphereLight){const I=e.get(C);I.skyColor.copy(C.color).multiplyScalar(U),I.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=I,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=u;const E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==b||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==v||E.numPointShadows!==x||E.numSpotShadows!==_||E.numSpotMaps!==S||E.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+S-M,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,E.directionalLength=d,E.pointLength=g,E.spotLength=b,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=v,E.numPointShadows=x,E.numSpotShadows=_,E.numSpotMaps=S,E.numLightProbes=A,n.version=j_++)}function l(h,c){let f=0,u=0,d=0,g=0,b=0;const m=c.matrixWorldInverse;for(let p=0,v=h.length;p<v;p++){const x=h[p];if(x.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const _=n.hemi[b];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),b++}}}return{setup:o,setupView:l,state:n}}function Tf(i){const e=new q_(i),t=[],n=[];function s(c){h.camera=c,t.length=0,n.length=0}function r(c){t.push(c)}function a(c){n.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Y_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Tf(i),e.set(s,[o])):r>=a.length?(o=new Tf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class K_ extends Vn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $_ extends Vn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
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
}`;function Q_(i,e,t){let n=new su;const s=new se,r=new se,a=new _t,o=new K_({depthPacking:Ig}),l=new $_,h={},c=t.maxTextureSize,f={[Ci]:Zt,[Zt]:Ci,[nn]:nn},u=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:J_,fragmentShader:Z_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new Qe;g.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Ke(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dp;let p=this.type;this.render=function(M,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ei),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=p!==bi&&this.type===bi,B=p===bi&&this.type!==bi;for(let k=0,I=M.length;k<I;k++){const G=M[k],N=G.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const Q=N.getFrameExtents();if(s.multiply(Q),r.copy(N.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Q.x),s.x=r.x*Q.x,N.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Q.y),s.y=r.y*Q.y,N.mapSize.y=r.y)),N.map===null||U===!0||B===!0){const ee=this.type!==bi?{minFilter:un,magFilter:un}:{};N.map!==null&&N.map.dispose(),N.map=new wn(s.x,s.y,ee),N.map.texture.name=G.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const re=N.getViewportCount();for(let ee=0;ee<re;ee++){const V=N.getViewport(ee);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),F.viewport(a),N.updateMatrices(G,ee),n=N.getFrustum(),_(A,E,N.camera,G,this.type)}N.isPointLightShadow!==!0&&this.type===bi&&v(N,E),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,C)};function v(M,A){const E=e.update(b);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new wn(s.x,s.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,E,u,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,E,d,b,null)}function x(M,A,E,w){let y=null;const C=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)y=C;else if(y=E.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const F=y.uuid,U=A.uuid;let B=h[F];B===void 0&&(B={},h[F]=B);let k=B[U];k===void 0&&(k=y.clone(),B[U]=k,A.addEventListener("dispose",S)),y=k}if(y.visible=A.visible,y.wireframe=A.wireframe,w===bi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:f[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const F=i.properties.get(y);F.light=E}return y}function _(M,A,E,w,y){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===bi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);const U=e.update(M),B=M.material;if(Array.isArray(B)){const k=U.groups;for(let I=0,G=k.length;I<G;I++){const N=k[I],Q=B[N.materialIndex];if(Q&&Q.visible){const re=x(M,Q,w,y);M.onBeforeShadow(i,M,A,E,U,re,N),i.renderBufferDirect(E,null,U,re,M,N),M.onAfterShadow(i,M,A,E,U,re,N)}}}else if(B.visible){const k=x(M,B,w,y);M.onBeforeShadow(i,M,A,E,U,k,null),i.renderBufferDirect(E,null,U,k,M,null),M.onAfterShadow(i,M,A,E,U,k,null)}}const F=M.children;for(let U=0,B=F.length;U<B;U++)_(F[U],A,E,w,y)}function S(M){M.target.removeEventListener("dispose",S);for(const E in h){const w=h[E],y=M.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const ey={[Nl]:Ul,[Fl]:Bl,[Ol]:zl,[dr]:kl,[Ul]:Nl,[Bl]:Fl,[zl]:Ol,[kl]:dr};function ty(i,e){function t(){let O=!1;const ye=new _t;let ne=null;const fe=new _t(0,0,0,0);return{setMask:function(Ee){ne!==Ee&&!O&&(i.colorMask(Ee,Ee,Ee,Ee),ne=Ee)},setLocked:function(Ee){O=Ee},setClear:function(Ee,Le,et,St,It){It===!0&&(Ee*=St,Le*=St,et*=St),ye.set(Ee,Le,et,St),fe.equals(ye)===!1&&(i.clearColor(Ee,Le,et,St),fe.copy(ye))},reset:function(){O=!1,ne=null,fe.set(-1,0,0,0)}}}function n(){let O=!1,ye=!1,ne=null,fe=null,Ee=null;return{setReversed:function(Le){if(ye!==Le){const et=e.get("EXT_clip_control");ye?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const St=Ee;Ee=null,this.setClear(St)}ye=Le},getReversed:function(){return ye},setTest:function(Le){Le?J(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(Le){ne!==Le&&!O&&(i.depthMask(Le),ne=Le)},setFunc:function(Le){if(ye&&(Le=ey[Le]),fe!==Le){switch(Le){case Nl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Le}},setLocked:function(Le){O=Le},setClear:function(Le){Ee!==Le&&(ye&&(Le=1-Le),i.clearDepth(Le),Ee=Le)},reset:function(){O=!1,ne=null,fe=null,Ee=null,ye=!1}}}function s(){let O=!1,ye=null,ne=null,fe=null,Ee=null,Le=null,et=null,St=null,It=null;return{setTest:function(mt){O||(mt?J(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(mt){ye!==mt&&!O&&(i.stencilMask(mt),ye=mt)},setFunc:function(mt,zt,jt){(ne!==mt||fe!==zt||Ee!==jt)&&(i.stencilFunc(mt,zt,jt),ne=mt,fe=zt,Ee=jt)},setOp:function(mt,zt,jt){(Le!==mt||et!==zt||St!==jt)&&(i.stencilOp(mt,zt,jt),Le=mt,et=zt,St=jt)},setLocked:function(mt){O=mt},setClear:function(mt){It!==mt&&(i.clearStencil(mt),It=mt)},reset:function(){O=!1,ye=null,ne=null,fe=null,Ee=null,Le=null,et=null,St=null,It=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,h=new WeakMap;let c={},f={},u=new WeakMap,d=[],g=null,b=!1,m=null,p=null,v=null,x=null,_=null,S=null,M=null,A=new Ae(0,0,0),E=0,w=!1,y=null,C=null,F=null,U=null,B=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,G=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),I=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),I=G>=2);let Q=null,re={};const ee=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),Z=new _t().fromArray(ee),X=new _t().fromArray(V);function ie(O,ye,ne,fe){const Ee=new Uint8Array(4),Le=i.createTexture();i.bindTexture(O,Le),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<ne;et++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ye+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Le}const Y={};Y[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(dr),pe(!1),xe(Ru),J(i.CULL_FACE),D(Ei);function J(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function te(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function ae(O,ye){return f[O]!==ye?(i.bindFramebuffer(O,ye),f[O]=ye,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ye),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function be(O,ye){let ne=d,fe=!1;if(O){ne=u.get(ye),ne===void 0&&(ne=[],u.set(ye,ne));const Ee=O.textures;if(ne.length!==Ee.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,et=Ee.length;Le<et;Le++)ne[Le]=i.COLOR_ATTACHMENT0+Le;ne.length=Ee.length,fe=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ne)}function Se(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const $={[bs]:i.FUNC_ADD,[cg]:i.FUNC_SUBTRACT,[lg]:i.FUNC_REVERSE_SUBTRACT};$[hg]=i.MIN,$[ug]=i.MAX;const oe={[fg]:i.ZERO,[dg]:i.ONE,[pg]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[_g]:i.SRC_ALPHA_SATURATE,[vg]:i.DST_COLOR,[gg]:i.DST_ALPHA,[mg]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[xg]:i.ONE_MINUS_DST_COLOR,[bg]:i.ONE_MINUS_DST_ALPHA,[yg]:i.CONSTANT_COLOR,[Mg]:i.ONE_MINUS_CONSTANT_COLOR,[wg]:i.CONSTANT_ALPHA,[Sg]:i.ONE_MINUS_CONSTANT_ALPHA};function D(O,ye,ne,fe,Ee,Le,et,St,It,mt){if(O===Ei){b===!0&&(te(i.BLEND),b=!1);return}if(b===!1&&(J(i.BLEND),b=!0),O!==og){if(O!==m||mt!==w){if((p!==bs||_!==bs)&&(i.blendEquation(i.FUNC_ADD),p=bs,_=bs),mt)switch(O){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,x=null,S=null,M=null,A.set(0,0,0),E=0,m=O,w=mt}return}Ee=Ee||ye,Le=Le||ne,et=et||fe,(ye!==p||Ee!==_)&&(i.blendEquationSeparate($[ye],$[Ee]),p=ye,_=Ee),(ne!==v||fe!==x||Le!==S||et!==M)&&(i.blendFuncSeparate(oe[ne],oe[fe],oe[Le],oe[et]),v=ne,x=fe,S=Le,M=et),(St.equals(A)===!1||It!==E)&&(i.blendColor(St.r,St.g,St.b,It),A.copy(St),E=It),m=O,w=!1}function Re(O,ye){O.side===nn?te(i.CULL_FACE):J(i.CULL_FACE);let ne=O.side===Zt;ye&&(ne=!ne),pe(ne),O.blending===ar&&O.transparent===!1?D(Ei):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const fe=O.stencilWrite;o.setTest(fe),fe&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ge(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(O){y!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),y=O)}function xe(O){O!==rg?(J(i.CULL_FACE),O!==C&&(O===Ru?i.cullFace(i.BACK):O===ag?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),C=O}function _e(O){O!==F&&(I&&i.lineWidth(O),F=O)}function Ge(O,ye,ne){O?(J(i.POLYGON_OFFSET_FILL),(U!==ye||B!==ne)&&(i.polygonOffset(ye,ne),U=ye,B=ne)):te(i.POLYGON_OFFSET_FILL)}function we(O){O?J(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+k-1),Q!==O&&(i.activeTexture(O),Q=O)}function T(O,ye,ne){ne===void 0&&(Q===null?ne=i.TEXTURE0+k-1:ne=Q);let fe=re[ne];fe===void 0&&(fe={type:void 0,texture:void 0},re[ne]=fe),(fe.type!==O||fe.texture!==ye)&&(Q!==ne&&(i.activeTexture(ne),Q=ne),i.bindTexture(O,ye||Y[O]),fe.type=O,fe.texture=ye)}function K(){const O=re[Q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ze(O){Z.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function Ne(O){X.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),X.copy(O))}function it(O,ye){let ne=h.get(ye);ne===void 0&&(ne=new WeakMap,h.set(ye,ne));let fe=ne.get(O);fe===void 0&&(fe=i.getUniformBlockIndex(ye,O.name),ne.set(O,fe))}function he(O,ye){const fe=h.get(ye).get(O);l.get(ye)!==fe&&(i.uniformBlockBinding(ye,fe,O.__bindingPointIndex),l.set(ye,fe))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Q=null,re={},f={},u=new WeakMap,d=[],g=null,b=!1,m=null,p=null,v=null,x=null,_=null,S=null,M=null,A=new Ae(0,0,0),E=0,w=!1,y=null,C=null,F=null,U=null,B=null,Z.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:te,bindFramebuffer:ae,drawBuffers:be,useProgram:Se,setBlending:D,setMaterial:Re,setFlipSided:pe,setCullFace:xe,setLineWidth:_e,setPolygonOffset:Ge,setScissorTest:we,activeTexture:P,bindTexture:T,unbindTexture:K,compressedTexImage2D:ce,compressedTexImage3D:me,texImage2D:De,texImage3D:Ve,updateUBOMapping:it,uniformBlockBinding:he,texStorage2D:rt,texStorage3D:ve,texSubImage2D:le,texSubImage3D:ke,compressedTexSubImage2D:Te,compressedTexSubImage3D:Pe,scissor:Ze,viewport:Ne,reset:Ue}}function Rf(i,e,t,n){const s=ny(n);switch(t){case Ep:return i*e;case Rp:return i*e;case Cp:return i*e*2;case Zh:return i*e/s.components*s.byteLength;case Qh:return i*e/s.components*s.byteLength;case Pp:return i*e*2/s.components*s.byteLength;case eu:return i*e*2/s.components*s.byteLength;case Tp:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case tu:return i*e*4/s.components*s.byteLength;case Oo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:case Xl:return Math.max(i,16)*Math.max(e,8)/4;case Vl:case jl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Go:case hh:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lp:case fh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dh:case ph:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ny(i){switch(i){case Pi:case wp:return{byteLength:1,components:1};case va:case Sp:case Qn:return{byteLength:2,components:1};case $h:case Jh:return{byteLength:2,components:4};case Ss:case Kh:case Gn:return{byteLength:4,components:1};case Ap:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function iy(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new se,c=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):ya("canvas")}function b(P,T,K){let ce=1;const me=we(P);if((me.width>K||me.height>K)&&(ce=K/Math.max(me.width,me.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const le=Math.floor(ce*me.width),ke=Math.floor(ce*me.height);f===void 0&&(f=g(le,ke));const Te=T?g(le,ke):f;return Te.width=le,Te.height=ke,Te.getContext("2d").drawImage(P,0,0,le,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+le+"x"+ke+")."),Te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,T,K,ce,me=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let le=T;if(T===i.RED&&(K===i.FLOAT&&(le=i.R32F),K===i.HALF_FLOAT&&(le=i.R16F),K===i.UNSIGNED_BYTE&&(le=i.R8)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.R8UI),K===i.UNSIGNED_SHORT&&(le=i.R16UI),K===i.UNSIGNED_INT&&(le=i.R32UI),K===i.BYTE&&(le=i.R8I),K===i.SHORT&&(le=i.R16I),K===i.INT&&(le=i.R32I)),T===i.RG&&(K===i.FLOAT&&(le=i.RG32F),K===i.HALF_FLOAT&&(le=i.RG16F),K===i.UNSIGNED_BYTE&&(le=i.RG8)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.RG8UI),K===i.UNSIGNED_SHORT&&(le=i.RG16UI),K===i.UNSIGNED_INT&&(le=i.RG32UI),K===i.BYTE&&(le=i.RG8I),K===i.SHORT&&(le=i.RG16I),K===i.INT&&(le=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.RGB8UI),K===i.UNSIGNED_SHORT&&(le=i.RGB16UI),K===i.UNSIGNED_INT&&(le=i.RGB32UI),K===i.BYTE&&(le=i.RGB8I),K===i.SHORT&&(le=i.RGB16I),K===i.INT&&(le=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),K===i.UNSIGNED_INT&&(le=i.RGBA32UI),K===i.BYTE&&(le=i.RGBA8I),K===i.SHORT&&(le=i.RGBA16I),K===i.INT&&(le=i.RGBA32I)),T===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),T===i.RGBA){const ke=me?mc:ft.getTransfer(ce);K===i.FLOAT&&(le=i.RGBA32F),K===i.HALF_FLOAT&&(le=i.RGBA16F),K===i.UNSIGNED_BYTE&&(le=ke===yt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(P,T){let K;return P?T===null||T===Ss||T===gr?K=i.DEPTH24_STENCIL8:T===Gn?K=i.DEPTH32F_STENCIL8:T===va&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ss||T===gr?K=i.DEPTH_COMPONENT24:T===Gn?K=i.DEPTH_COMPONENT32F:T===va&&(K=i.DEPTH_COMPONENT16),K}function S(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==un&&P.minFilter!==yn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function M(P){const T=P.target;T.removeEventListener("dispose",M),E(T),T.isVideoTexture&&c.delete(T)}function A(P){const T=P.target;T.removeEventListener("dispose",A),y(T)}function E(P){const T=n.get(P);if(T.__webglInit===void 0)return;const K=P.source,ce=u.get(K);if(ce){const me=ce[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&w(P),Object.keys(ce).length===0&&u.delete(K)}n.remove(P)}function w(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const K=P.source,ce=u.get(K);delete ce[T.__cacheKey],a.memory.textures--}function y(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let me=0;me<T.__webglFramebuffer[ce].length;me++)i.deleteFramebuffer(T.__webglFramebuffer[ce][me]);else i.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)i.deleteFramebuffer(T.__webglFramebuffer[ce]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const K=P.textures;for(let ce=0,me=K.length;ce<me;ce++){const le=n.get(K[ce]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(K[ce])}n.remove(P)}let C=0;function F(){C=0}function U(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function B(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function k(P,T){const K=n.get(P);if(P.isVideoTexture&&_e(P),P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){const ce=P.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(K,P,T);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function I(P,T){const K=n.get(P);if(P.version>0&&K.__version!==P.version){X(K,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function G(P,T){const K=n.get(P);if(P.version>0&&K.__version!==P.version){X(K,P,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function N(P,T){const K=n.get(P);if(P.version>0&&K.__version!==P.version){ie(K,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}const Q={[ws]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[$o]:i.MIRRORED_REPEAT},re={[un]:i.NEAREST,[Mp]:i.NEAREST_MIPMAP_NEAREST,[na]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Fo]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},ee={[Ng]:i.NEVER,[zg]:i.ALWAYS,[Ug]:i.LESS,[Np]:i.LEQUAL,[Fg]:i.EQUAL,[Bg]:i.GEQUAL,[Og]:i.GREATER,[kg]:i.NOTEQUAL};function V(P,T){if(T.type===Gn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===yn||T.magFilter===Fo||T.magFilter===na||T.magFilter===wi||T.minFilter===yn||T.minFilter===Fo||T.minFilter===na||T.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Q[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Q[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Q[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,re[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,re[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===un||T.minFilter!==na&&T.minFilter!==wi||T.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Z(P,T){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",M));const ce=T.source;let me=u.get(ce);me===void 0&&(me={},u.set(ce,me));const le=B(T);if(le!==P.__cacheKey){me[le]===void 0&&(me[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),me[le].usedTimes++;const ke=me[P.__cacheKey];ke!==void 0&&(me[P.__cacheKey].usedTimes--,ke.usedTimes===0&&w(T)),P.__cacheKey=le,P.__webglTexture=me[le].texture}return K}function X(P,T,K){let ce=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=i.TEXTURE_3D);const me=Z(P,T),le=T.source;t.bindTexture(ce,P.__webglTexture,i.TEXTURE0+K);const ke=n.get(le);if(le.version!==ke.__version||me===!0){t.activeTexture(i.TEXTURE0+K);const Te=ft.getPrimaries(ft.workingColorSpace),Pe=T.colorSpace===Xi?null:ft.getPrimaries(T.colorSpace),rt=T.colorSpace===Xi||Te===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ve=b(T.image,!1,s.maxTextureSize);ve=Ge(T,ve);const De=r.convert(T.format,T.colorSpace),Ve=r.convert(T.type);let Ze=x(T.internalFormat,De,Ve,T.colorSpace,T.isVideoTexture);V(ce,T);let Ne;const it=T.mipmaps,he=T.isVideoTexture!==!0,Ue=ke.__version===void 0||me===!0,O=le.dataReady,ye=S(T,ve);if(T.isDepthTexture)Ze=_(T.format===br,T.type),Ue&&(he?t.texStorage2D(i.TEXTURE_2D,1,Ze,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Ze,ve.width,ve.height,0,De,Ve,null));else if(T.isDataTexture)if(it.length>0){he&&Ue&&t.texStorage2D(i.TEXTURE_2D,ye,Ze,it[0].width,it[0].height);for(let ne=0,fe=it.length;ne<fe;ne++)Ne=it[ne],he?O&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ne.width,Ne.height,De,Ve,Ne.data):t.texImage2D(i.TEXTURE_2D,ne,Ze,Ne.width,Ne.height,0,De,Ve,Ne.data);T.generateMipmaps=!1}else he?(Ue&&t.texStorage2D(i.TEXTURE_2D,ye,Ze,ve.width,ve.height),O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve.width,ve.height,De,Ve,ve.data)):t.texImage2D(i.TEXTURE_2D,0,Ze,ve.width,ve.height,0,De,Ve,ve.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ze,it[0].width,it[0].height,ve.depth);for(let ne=0,fe=it.length;ne<fe;ne++)if(Ne=it[ne],T.format!==Pn)if(De!==null)if(he){if(O)if(T.layerUpdates.size>0){const Ee=Rf(Ne.width,Ne.height,T.format,T.type);for(const Le of T.layerUpdates){const et=Ne.data.subarray(Le*Ee/Ne.data.BYTES_PER_ELEMENT,(Le+1)*Ee/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Le,Ne.width,Ne.height,1,De,et)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ne.width,Ne.height,ve.depth,De,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ze,Ne.width,Ne.height,ve.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Ne.width,Ne.height,ve.depth,De,Ve,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ze,Ne.width,Ne.height,ve.depth,0,De,Ve,Ne.data)}else{he&&Ue&&t.texStorage2D(i.TEXTURE_2D,ye,Ze,it[0].width,it[0].height);for(let ne=0,fe=it.length;ne<fe;ne++)Ne=it[ne],T.format!==Pn?De!==null?he?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Ne.width,Ne.height,De,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ze,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?O&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Ne.width,Ne.height,De,Ve,Ne.data):t.texImage2D(i.TEXTURE_2D,ne,Ze,Ne.width,Ne.height,0,De,Ve,Ne.data)}else if(T.isDataArrayTexture)if(he){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ze,ve.width,ve.height,ve.depth),O)if(T.layerUpdates.size>0){const ne=Rf(ve.width,ve.height,T.format,T.type);for(const fe of T.layerUpdates){const Ee=ve.data.subarray(fe*ne/ve.data.BYTES_PER_ELEMENT,(fe+1)*ne/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,ve.width,ve.height,1,De,Ve,Ee)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,De,Ve,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ze,ve.width,ve.height,ve.depth,0,De,Ve,ve.data);else if(T.isData3DTexture)he?(Ue&&t.texStorage3D(i.TEXTURE_3D,ye,Ze,ve.width,ve.height,ve.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,De,Ve,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Ze,ve.width,ve.height,ve.depth,0,De,Ve,ve.data);else if(T.isFramebufferTexture){if(Ue)if(he)t.texStorage2D(i.TEXTURE_2D,ye,Ze,ve.width,ve.height);else{let ne=ve.width,fe=ve.height;for(let Ee=0;Ee<ye;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Ze,ne,fe,0,De,Ve,null),ne>>=1,fe>>=1}}else if(it.length>0){if(he&&Ue){const ne=we(it[0]);t.texStorage2D(i.TEXTURE_2D,ye,Ze,ne.width,ne.height)}for(let ne=0,fe=it.length;ne<fe;ne++)Ne=it[ne],he?O&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,De,Ve,Ne):t.texImage2D(i.TEXTURE_2D,ne,Ze,De,Ve,Ne);T.generateMipmaps=!1}else if(he){if(Ue){const ne=we(ve);t.texStorage2D(i.TEXTURE_2D,ye,Ze,ne.width,ne.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,De,Ve,ve)}else t.texImage2D(i.TEXTURE_2D,0,Ze,De,Ve,ve);m(T)&&p(ce),ke.__version=le.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ie(P,T,K){if(T.image.length!==6)return;const ce=Z(P,T),me=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);const le=n.get(me);if(me.version!==le.__version||ce===!0){t.activeTexture(i.TEXTURE0+K);const ke=ft.getPrimaries(ft.workingColorSpace),Te=T.colorSpace===Xi?null:ft.getPrimaries(T.colorSpace),Pe=T.colorSpace===Xi||ke===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const rt=T.isCompressedTexture||T.image[0].isCompressedTexture,ve=T.image[0]&&T.image[0].isDataTexture,De=[];for(let fe=0;fe<6;fe++)!rt&&!ve?De[fe]=b(T.image[fe],!0,s.maxCubemapSize):De[fe]=ve?T.image[fe].image:T.image[fe],De[fe]=Ge(T,De[fe]);const Ve=De[0],Ze=r.convert(T.format,T.colorSpace),Ne=r.convert(T.type),it=x(T.internalFormat,Ze,Ne,T.colorSpace),he=T.isVideoTexture!==!0,Ue=le.__version===void 0||ce===!0,O=me.dataReady;let ye=S(T,Ve);V(i.TEXTURE_CUBE_MAP,T);let ne;if(rt){he&&Ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,it,Ve.width,Ve.height);for(let fe=0;fe<6;fe++){ne=De[fe].mipmaps;for(let Ee=0;Ee<ne.length;Ee++){const Le=ne[Ee];T.format!==Pn?Ze!==null?he?O&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee,0,0,Le.width,Le.height,Ze,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee,it,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee,0,0,Le.width,Le.height,Ze,Ne,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee,it,Le.width,Le.height,0,Ze,Ne,Le.data)}}}else{if(ne=T.mipmaps,he&&Ue){ne.length>0&&ye++;const fe=we(De[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,it,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ve){he?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,De[fe].width,De[fe].height,Ze,Ne,De[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,it,De[fe].width,De[fe].height,0,Ze,Ne,De[fe].data);for(let Ee=0;Ee<ne.length;Ee++){const et=ne[Ee].image[fe].image;he?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee+1,0,0,et.width,et.height,Ze,Ne,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee+1,it,et.width,et.height,0,Ze,Ne,et.data)}}else{he?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Ze,Ne,De[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,it,Ze,Ne,De[fe]);for(let Ee=0;Ee<ne.length;Ee++){const Le=ne[Ee];he?O&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee+1,0,0,Ze,Ne,Le.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ee+1,it,Ze,Ne,Le.image[fe])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),le.__version=me.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Y(P,T,K,ce,me,le){const ke=r.convert(K.format,K.colorSpace),Te=r.convert(K.type),Pe=x(K.internalFormat,ke,Te,K.colorSpace),rt=n.get(T),ve=n.get(K);if(ve.__renderTarget=T,!rt.__hasExternalTextures){const De=Math.max(1,T.width>>le),Ve=Math.max(1,T.height>>le);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,le,Pe,De,Ve,T.depth,0,ke,Te,null):t.texImage2D(me,le,Pe,De,Ve,0,ke,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),xe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,me,ve.__webglTexture,0,pe(T)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,me,ve.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(P,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const ce=T.depthTexture,me=ce&&ce.isDepthTexture?ce.type:null,le=_(T.stencilBuffer,me),ke=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=pe(T);xe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,le,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,le,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,le,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ke,i.RENDERBUFFER,P)}else{const ce=T.textures;for(let me=0;me<ce.length;me++){const le=ce[me],ke=r.convert(le.format,le.colorSpace),Te=r.convert(le.type),Pe=x(le.internalFormat,ke,Te,le.colorSpace),rt=pe(T);K&&xe(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Pe,T.width,T.height):xe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,Pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ce=n.get(T.depthTexture);ce.__renderTarget=T,(!ce.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),k(T.depthTexture,0);const me=ce.__webglTexture,le=pe(T);if(T.depthTexture.format===or)xe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(T.depthTexture.format===br)xe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function ae(P){const T=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ce=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){const me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",me)};ce.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=ce}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");te(T.__webglFramebuffer,P)}else if(K){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=i.createRenderbuffer(),J(T.__webglDepthbuffer[ce],P,!1);else{const me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),J(T.__webglDepthbuffer,P,!1);else{const ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(P,T,K){const ce=n.get(P);T!==void 0&&Y(ce.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ae(P)}function Se(P){const T=P.texture,K=n.get(P),ce=n.get(T);P.addEventListener("dispose",A);const me=P.textures,le=P.isWebGLCubeRenderTarget===!0,ke=me.length>1;if(ke||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=T.version,a.memory.textures++),le){K.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[Te]=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)K.__webglFramebuffer[Te][Pe]=i.createFramebuffer()}else K.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let Te=0;Te<T.mipmaps.length;Te++)K.__webglFramebuffer[Te]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(ke)for(let Te=0,Pe=me.length;Te<Pe;Te++){const rt=n.get(me[Te]);rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&xe(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Te=0;Te<me.length;Te++){const Pe=me[Te];K.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Te]);const rt=r.convert(Pe.format,Pe.colorSpace),ve=r.convert(Pe.type),De=x(Pe.internalFormat,rt,ve,Pe.colorSpace,P.isXRRenderTarget===!0),Ve=pe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,De,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,K.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),J(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),V(i.TEXTURE_CUBE_MAP,T);for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)Y(K.__webglFramebuffer[Te][Pe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Pe);else Y(K.__webglFramebuffer[Te],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let Te=0,Pe=me.length;Te<Pe;Te++){const rt=me[Te],ve=n.get(rt);t.bindTexture(i.TEXTURE_2D,ve.__webglTexture),V(i.TEXTURE_2D,rt),Y(K.__webglFramebuffer,P,rt,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),m(rt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ce.__webglTexture),V(Te,T),T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)Y(K.__webglFramebuffer[Pe],P,T,i.COLOR_ATTACHMENT0,Te,Pe);else Y(K.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Te,0);m(T)&&p(Te),t.unbindTexture()}P.depthBuffer&&ae(P)}function $(P){const T=P.textures;for(let K=0,ce=T.length;K<ce;K++){const me=T[K];if(m(me)){const le=v(P),ke=n.get(me).__webglTexture;t.bindTexture(le,ke),p(le),t.unbindTexture()}}}const oe=[],D=[];function Re(P){if(P.samples>0){if(xe(P)===!1){const T=P.textures,K=P.width,ce=P.height;let me=i.COLOR_BUFFER_BIT;const le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ke=n.get(P),Te=T.length>1;if(Te)for(let Pe=0;Pe<T.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Pe]);const rt=n.get(T[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,K,ce,0,0,K,ce,me,i.NEAREST),l===!0&&(oe.length=0,D.length=0,oe.push(i.COLOR_ATTACHMENT0+Pe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(oe.push(le),D.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let Pe=0;Pe<T.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,ke.__webglColorRenderbuffer[Pe]);const rt=n.get(T[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ke.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,rt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function pe(P){return Math.min(s.maxSamples,P.samples)}function xe(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function _e(P){const T=a.render.frame;c.get(P)!==T&&(c.set(P,T),P.update())}function Ge(P,T){const K=P.colorSpace,ce=P.format,me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==fn&&K!==Xi&&(ft.getTransfer(K)===yt?(ce!==Pn||me!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}function we(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=F,this.setTexture2D=k,this.setTexture2DArray=I,this.setTexture3D=G,this.setTextureCube=N,this.rebindTextures=be,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=xe}function sy(i,e){function t(n,s=Xi){let r;const a=ft.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===$h)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ap)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wp)return i.BYTE;if(n===Sp)return i.SHORT;if(n===va)return i.UNSIGNED_SHORT;if(n===Kh)return i.INT;if(n===Ss)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Ep)return i.ALPHA;if(n===Tp)return i.RGB;if(n===Pn)return i.RGBA;if(n===Rp)return i.LUMINANCE;if(n===Cp)return i.LUMINANCE_ALPHA;if(n===or)return i.DEPTH_COMPONENT;if(n===br)return i.DEPTH_STENCIL;if(n===Zh)return i.RED;if(n===Qh)return i.RED_INTEGER;if(n===Pp)return i.RG;if(n===eu)return i.RG_INTEGER;if(n===tu)return i.RGBA_INTEGER;if(n===Oo||n===ko||n===Bo||n===zo)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Wl||n===jl||n===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Yl)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$l||n===Jl||n===Zl||n===Ql||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===ch||n===lh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$l)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===th)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ih)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ch)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===hh||n===uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lp||n===fh||n===dh||n===ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class ry extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Tt extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ay={type:"move"};class tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,n),p=this._getHandJoint(h,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,g=.005;h.inputState.pinching&&u>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cy=`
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

}`;class ly{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Ht,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Kt({vertexShader:oy,fragmentShader:cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hy extends Tr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,g=null;const b=new ly,m=t.getContextAttributes();let p=null,v=null;const x=[],_=[],S=new se;let M=null;const A=new tn;A.viewport=new _t;const E=new tn;E.viewport=new _t;const w=[A,E],y=new ry;let C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ie=x[X];return ie===void 0&&(ie=new tl,x[X]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(X){let ie=x[X];return ie===void 0&&(ie=new tl,x[X]=ie),ie.getGripSpace()},this.getHand=function(X){let ie=x[X];return ie===void 0&&(ie=new tl,x[X]=ie),ie.getHandSpace()};function U(X){const ie=_.indexOf(X.inputSource);if(ie===-1)return;const Y=x[ie];Y!==void 0&&(Y.update(X.inputSource,X.frame,h||a),Y.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",k);for(let X=0;X<x.length;X++){const ie=_[X];ie!==null&&(_[X]=null,x[X].disconnect(ie))}C=null,F=null,b.reset(),e.setRenderTarget(p),d=null,u=null,f=null,s=null,v=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(S),s.renderState.layers===void 0){const ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new wn(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,Y=null,J=null;m.depth&&(J=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?br:or,Y=m.stencil?gr:Ss);const te={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new wn(u.textureWidth,u.textureHeight,{format:Pn,type:Pi,depthTexture:new jp(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function k(X){for(let ie=0;ie<X.removed.length;ie++){const Y=X.removed[ie],J=_.indexOf(Y);J>=0&&(_[J]=null,x[J].disconnect(Y))}for(let ie=0;ie<X.added.length;ie++){const Y=X.added[ie];let J=_.indexOf(Y);if(J===-1){for(let ae=0;ae<x.length;ae++)if(ae>=_.length){_.push(Y),J=ae;break}else if(_[ae]===null){_[ae]=Y,J=ae;break}if(J===-1)break}const te=x[J];te&&te.connect(Y)}}const I=new L,G=new L;function N(X,ie,Y){I.setFromMatrixPosition(ie.matrixWorld),G.setFromMatrixPosition(Y.matrixWorld);const J=I.distanceTo(G),te=ie.projectionMatrix.elements,ae=Y.projectionMatrix.elements,be=te[14]/(te[10]-1),Se=te[14]/(te[10]+1),$=(te[9]+1)/te[5],oe=(te[9]-1)/te[5],D=(te[8]-1)/te[0],Re=(ae[8]+1)/ae[0],pe=be*D,xe=be*Re,_e=J/(-D+Re),Ge=_e*-D;if(ie.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ge),X.translateZ(_e),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),te[10]===-1)X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const we=be+_e,P=Se+_e,T=pe-Ge,K=xe+(J-Ge),ce=$*Se/P*we,me=oe*Se/P*we;X.projectionMatrix.makePerspective(T,K,ce,me,we,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Q(X,ie){ie===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ie.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ie=X.near,Y=X.far;b.texture!==null&&(b.depthNear>0&&(ie=b.depthNear),b.depthFar>0&&(Y=b.depthFar)),y.near=E.near=A.near=ie,y.far=E.far=A.far=Y,(C!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,F=y.far),A.layers.mask=X.layers.mask|2,E.layers.mask=X.layers.mask|4,y.layers.mask=A.layers.mask|E.layers.mask;const J=X.parent,te=y.cameras;Q(y,J);for(let ae=0;ae<te.length;ae++)Q(te[ae],J);te.length===2?N(y,A,E):y.projectionMatrix.copy(A.projectionMatrix),re(X,y,J)};function re(X,ie,Y){Y===null?X.matrix.copy(ie.matrixWorld):(X.matrix.copy(Y.matrixWorld),X.matrix.invert(),X.matrix.multiply(ie.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=vr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(y)};let ee=null;function V(X,ie){if(c=ie.getViewerPose(h||a),g=ie,c!==null){const Y=c.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let J=!1;Y.length!==y.cameras.length&&(y.cameras.length=0,J=!0);for(let ae=0;ae<Y.length;ae++){const be=Y[ae];let Se=null;if(d!==null)Se=d.getViewport(be);else{const oe=f.getViewSubImage(u,be);Se=oe.viewport,ae===0&&(e.setRenderTargetTextures(v,oe.colorTexture,u.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(v))}let $=w[ae];$===void 0&&($=new tn,$.layers.enable(ae),$.viewport=new _t,w[ae]=$),$.matrix.fromArray(be.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(be.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Se.x,Se.y,Se.width,Se.height),ae===0&&(y.matrix.copy($.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),J===!0&&y.cameras.push($)}const te=s.enabledFeatures;if(te&&te.includes("depth-sensing")){const ae=f.getDepthInformation(Y[0]);ae&&ae.isValid&&ae.texture&&b.init(e,ae,s.renderState)}}for(let Y=0;Y<x.length;Y++){const J=_[Y],te=x[Y];J!==null&&te!==void 0&&te.update(J,ie,h||a)}ee&&ee(X,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Z=new Wp;Z.setAnimationLoop(V),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}}const cs=new Wn,uy=new Je;function fy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gp(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,x):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),x=v.envMap,_=v.envMapRotation;x&&(m.envMap.value=x,cs.copy(_),cs.x*=-1,cs.y*=-1,cs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(cs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dy(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const _=x.program;n.uniformBlockBinding(v,_)}function h(v,x){let _=s[v.id];_===void 0&&(g(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",m));const S=x.program;n.updateUBOMapping(v,S);const M=e.render.frame;r[v.id]!==M&&(u(v),r[v.id]=M)}function c(v){const x=f();v.__bindingPointIndex=x;const _=i.createBuffer(),S=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const x=s[v.id],_=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,A=_.length;M<A;M++){const E=Array.isArray(_[M])?_[M]:[_[M]];for(let w=0,y=E.length;w<y;w++){const C=E[w];if(d(C,M,w,S)===!0){const F=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let k=0;k<U.length;k++){const I=U[k],G=b(I);typeof I=="number"||typeof I=="boolean"?(C.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,F+B,C.__data)):I.isMatrix3?(C.__data[0]=I.elements[0],C.__data[1]=I.elements[1],C.__data[2]=I.elements[2],C.__data[3]=0,C.__data[4]=I.elements[3],C.__data[5]=I.elements[4],C.__data[6]=I.elements[5],C.__data[7]=0,C.__data[8]=I.elements[6],C.__data[9]=I.elements[7],C.__data[10]=I.elements[8],C.__data[11]=0):(I.toArray(C.__data,B),B+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,_,S){const M=v.value,A=x+"_"+_;if(S[A]===void 0)return typeof M=="number"||typeof M=="boolean"?S[A]=M:S[A]=M.clone(),!0;{const E=S[A];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return S[A]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function g(v){const x=v.uniforms;let _=0;const S=16;for(let A=0,E=x.length;A<E;A++){const w=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,C=w.length;y<C;y++){const F=w[y],U=Array.isArray(F.value)?F.value:[F.value];for(let B=0,k=U.length;B<k;B++){const I=U[B],G=b(I),N=_%S,Q=N%G.boundary,re=N+Q;_+=Q,re!==0&&S-re<G.storage&&(_+=S-re),F.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=G.storage}}}const M=_%S;return M>0&&(_+=S-M),v.__size=_,v.__cache={},this}function b(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}class py{constructor(e={}){const{canvas:t=i0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),b=new Int32Array(4);let m=null,p=null;const v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pt,this.toneMapping=Zi,this.toneMappingExposure=1;const _=this;let S=!1,M=0,A=0,E=null,w=-1,y=null;const C=new _t,F=new _t;let U=null;const B=new Ae(0);let k=0,I=t.width,G=t.height,N=1,Q=null,re=null;const ee=new _t(0,0,I,G),V=new _t(0,0,I,G);let Z=!1;const X=new su;let ie=!1,Y=!1;const J=new Je,te=new Je,ae=new L,be=new _t,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function oe(){return E===null?N:1}let D=n;function Re(R,H){return t.getContext(R,H)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qh}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Le,!1),D===null){const H="webgl2";if(D=Re(H,R),D===null)throw Re(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let pe,xe,_e,Ge,we,P,T,K,ce,me,le,ke,Te,Pe,rt,ve,De,Ve,Ze,Ne,it,he,Ue,O;function ye(){pe=new xx(D),pe.init(),he=new sy(D,pe),xe=new dx(D,pe,e,he),_e=new ty(D,pe),xe.reverseDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),Ge=new Mx(D),we=new z_,P=new iy(D,pe,_e,we,xe,he,Ge),T=new mx(_),K=new vx(_),ce=new C0(D),Ue=new ux(D,ce),me=new _x(D,ce,Ge,Ue),le=new Sx(D,me,ce,Ge),Ze=new wx(D,xe,P),ve=new px(we),ke=new B_(_,T,K,pe,xe,Ue,ve),Te=new fy(_,we),Pe=new H_,rt=new Y_(pe),Ve=new hx(_,T,K,_e,le,d,l),De=new Q_(_,le,xe),O=new dy(D,Ge,xe,_e),Ne=new fx(D,pe,Ge),it=new yx(D,pe,Ge),Ge.programs=ke.programs,_.capabilities=xe,_.extensions=pe,_.properties=we,_.renderLists=Pe,_.shadowMap=De,_.state=_e,_.info=Ge}ye();const ne=new hy(_,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=pe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=pe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(I,G,!1))},this.getSize=function(R){return R.set(I,G)},this.setSize=function(R,H,j=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=R,G=H,t.width=Math.floor(R*N),t.height=Math.floor(H*N),j===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(I*N,G*N).floor()},this.setDrawingBufferSize=function(R,H,j){I=R,G=H,N=j,t.width=Math.floor(R*j),t.height=Math.floor(H*j),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ee)},this.setViewport=function(R,H,j,q){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,H,j,q),_e.viewport(C.copy(ee).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(V)},this.setScissor=function(R,H,j,q){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,H,j,q),_e.scissor(F.copy(V).multiplyScalar(N).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(R){_e.setScissorTest(Z=R)},this.setOpaqueSort=function(R){Q=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(R=!0,H=!0,j=!0){let q=0;if(R){let W=!1;if(E!==null){const ue=E.texture.format;W=ue===tu||ue===eu||ue===Qh}if(W){const ue=E.texture.type,ge=ue===Pi||ue===Ss||ue===va||ue===gr||ue===$h||ue===Jh,Ce=Ve.getClearColor(),Fe=Ve.getClearAlpha(),je=Ce.r,Xe=Ce.g,Oe=Ce.b;ge?(g[0]=je,g[1]=Xe,g[2]=Oe,g[3]=Fe,D.clearBufferuiv(D.COLOR,0,g)):(b[0]=je,b[1]=Xe,b[2]=Oe,b[3]=Fe,D.clearBufferiv(D.COLOR,0,b))}else q|=D.COLOR_BUFFER_BIT}H&&(q|=D.DEPTH_BUFFER_BIT),j&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Pe.dispose(),rt.dispose(),we.dispose(),T.dispose(),K.dispose(),le.dispose(),Ue.dispose(),O.dispose(),ke.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Nn),ne.removeEventListener("sessionend",ts),qn.stop()};function fe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const R=Ge.autoReset,H=De.enabled,j=De.autoUpdate,q=De.needsUpdate,W=De.type;ye(),Ge.autoReset=R,De.enabled=H,De.autoUpdate=j,De.needsUpdate=q,De.type=W}function Le(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){const H=R.target;H.removeEventListener("dispose",et),St(H)}function St(R){It(R),we.remove(R)}function It(R){const H=we.get(R).programs;H!==void 0&&(H.forEach(function(j){ke.releaseProgram(j)}),R.isShaderMaterial&&ke.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,j,q,W,ue){H===null&&(H=Se);const ge=W.isMesh&&W.matrixWorld.determinant()<0,Ce=Be(R,H,j,q,W);_e.setMaterial(q,ge);let Fe=j.index,je=1;if(q.wireframe===!0){if(Fe=me.getWireframeAttribute(j),Fe===void 0)return;je=2}const Xe=j.drawRange,Oe=j.attributes.position;let ot=Xe.start*je,lt=(Xe.start+Xe.count)*je;ue!==null&&(ot=Math.max(ot,ue.start*je),lt=Math.min(lt,(ue.start+ue.count)*je)),Fe!==null?(ot=Math.max(ot,0),lt=Math.min(lt,Fe.count)):Oe!=null&&(ot=Math.max(ot,0),lt=Math.min(lt,Oe.count));const ut=lt-ot;if(ut<0||ut===1/0)return;Ue.setup(W,q,Ce,j,Fe);let Xt,gt=Ne;if(Fe!==null&&(Xt=ce.get(Fe),gt=it,gt.setIndex(Xt)),W.isMesh)q.wireframe===!0?(_e.setLineWidth(q.wireframeLinewidth*oe()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(W.isLine){let We=q.linewidth;We===void 0&&(We=1),_e.setLineWidth(We*oe()),W.isLineSegments?gt.setMode(D.LINES):W.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else W.isPoints?gt.setMode(D.POINTS):W.isSprite&&gt.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)gt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))gt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const We=W._multiDrawStarts,dn=W._multiDrawCounts,bt=W._multiDrawCount,an=Fe?ce.get(Fe).bytesPerElement:1,ci=we.get(q).currentProgram.getUniforms();for(let qt=0;qt<bt;qt++)ci.setValue(D,"_gl_DrawID",qt),gt.render(We[qt]/an,dn[qt])}else if(W.isInstancedMesh)gt.renderInstances(ot,ut,W.count);else if(j.isInstancedBufferGeometry){const We=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,dn=Math.min(j.instanceCount,We);gt.renderInstances(ot,ut,dn)}else gt.render(ot,ut)};function mt(R,H,j){R.transparent===!0&&R.side===nn&&R.forceSinglePass===!1?(R.side=Zt,R.needsUpdate=!0,de(R,H,j),R.side=Ci,R.needsUpdate=!0,de(R,H,j),R.side=nn):de(R,H,j)}this.compile=function(R,H,j=null){j===null&&(j=R),p=rt.get(j),p.init(H),x.push(p),j.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),R!==j&&R.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const q=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ue=W.material;if(ue)if(Array.isArray(ue))for(let ge=0;ge<ue.length;ge++){const Ce=ue[ge];mt(Ce,j,W),q.add(Ce)}else mt(ue,j,W),q.add(ue)}),x.pop(),p=null,q},this.compileAsync=function(R,H,j=null){const q=this.compile(R,H,j);return new Promise(W=>{function ue(){if(q.forEach(function(ge){we.get(ge).currentProgram.isReady()&&q.delete(ge)}),q.size===0){W(R);return}setTimeout(ue,10)}pe.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let zt=null;function jt(R){zt&&zt(R)}function Nn(){qn.stop()}function ts(){qn.start()}const qn=new Wp;qn.setAnimationLoop(jt),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(R){zt=R,ne.setAnimationLoop(R),R===null?qn.stop():qn.start()},ne.addEventListener("sessionstart",Nn),ne.addEventListener("sessionend",ts),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(H),H=ne.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,H,E),p=rt.get(R,x.length),p.init(H),x.push(p),te.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),X.setFromProjectionMatrix(te),Y=this.localClippingEnabled,ie=ve.init(this.clippingPlanes,Y),m=Pe.get(R,v.length),m.init(),v.push(m),ne.enabled===!0&&ne.isPresenting===!0){const ue=_.xr.getDepthSensingMesh();ue!==null&&Ps(ue,H,-1/0,_.sortObjects)}Ps(R,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Q,re),$=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,$&&Ve.addToRenderList(m,R),this.info.render.frame++,ie===!0&&ve.beginShadows();const j=p.state.shadowsArray;De.render(j,R,H),ie===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,W=m.transmissive;if(p.setupLights(),H.isArrayCamera){const ue=H.cameras;if(W.length>0)for(let ge=0,Ce=ue.length;ge<Ce;ge++){const Fe=ue[ge];Ur(q,W,R,Fe)}$&&Ve.render(R);for(let ge=0,Ce=ue.length;ge<Ce;ge++){const Fe=ue[ge];Ba(m,R,Fe,Fe.viewport)}}else W.length>0&&Ur(q,W,R,H),$&&Ve.render(R),Ba(m,R,H);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,H),Ue.resetDefaultState(),w=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],ie===!0&&ve.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ps(R,H,j,q){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){q&&be.setFromMatrixPosition(R.matrixWorld).applyMatrix4(te);const ge=le.update(R),Ce=R.material;Ce.visible&&m.push(R,ge,Ce,j,be.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){const ge=le.update(R),Ce=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),be.copy(R.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),be.copy(ge.boundingSphere.center)),be.applyMatrix4(R.matrixWorld).applyMatrix4(te)),Array.isArray(Ce)){const Fe=ge.groups;for(let je=0,Xe=Fe.length;je<Xe;je++){const Oe=Fe[je],ot=Ce[Oe.materialIndex];ot&&ot.visible&&m.push(R,ge,ot,j,be.z,Oe)}}else Ce.visible&&m.push(R,ge,Ce,j,be.z,null)}}const ue=R.children;for(let ge=0,Ce=ue.length;ge<Ce;ge++)Ps(ue[ge],H,j,q)}function Ba(R,H,j,q){const W=R.opaque,ue=R.transmissive,ge=R.transparent;p.setupLightsView(j),ie===!0&&ve.setGlobalState(_.clippingPlanes,j),q&&_e.viewport(C.copy(q)),W.length>0&&ns(W,H,j),ue.length>0&&ns(ue,H,j),ge.length>0&&ns(ge,H,j),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Ur(R,H,j,q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new wn(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?Qn:Pi,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const ue=p.state.transmissionRenderTarget[q.id],ge=q.viewport||C;ue.setSize(ge.z,ge.w);const Ce=_.getRenderTarget();_.setRenderTarget(ue),_.getClearColor(B),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),$&&Ve.render(j);const Fe=_.toneMapping;_.toneMapping=Zi;const je=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ie===!0&&ve.setGlobalState(_.clippingPlanes,q),ns(R,j,q),P.updateMultisampleRenderTarget(ue),P.updateRenderTargetMipmap(ue),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Oe=0,ot=H.length;Oe<ot;Oe++){const lt=H[Oe],ut=lt.object,Xt=lt.geometry,gt=lt.material,We=lt.group;if(gt.side===nn&&ut.layers.test(q.layers)){const dn=gt.side;gt.side=Zt,gt.needsUpdate=!0,z(ut,j,q,Xt,gt,We),gt.side=dn,gt.needsUpdate=!0,Xe=!0}}Xe===!0&&(P.updateMultisampleRenderTarget(ue),P.updateRenderTargetMipmap(ue))}_.setRenderTarget(Ce),_.setClearColor(B,k),je!==void 0&&(q.viewport=je),_.toneMapping=Fe}function ns(R,H,j){const q=H.isScene===!0?H.overrideMaterial:null;for(let W=0,ue=R.length;W<ue;W++){const ge=R[W],Ce=ge.object,Fe=ge.geometry,je=q===null?ge.material:q,Xe=ge.group;Ce.layers.test(j.layers)&&z(Ce,H,j,Fe,je,Xe)}}function z(R,H,j,q,W,ue){R.onBeforeRender(_,H,j,q,W,ue),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(_,H,j,q,R,ue),W.transparent===!0&&W.side===nn&&W.forceSinglePass===!1?(W.side=Zt,W.needsUpdate=!0,_.renderBufferDirect(j,H,q,W,R,ue),W.side=Ci,W.needsUpdate=!0,_.renderBufferDirect(j,H,q,W,R,ue),W.side=nn):_.renderBufferDirect(j,H,q,W,R,ue),R.onAfterRender(_,H,j,q,W,ue)}function de(R,H,j){H.isScene!==!0&&(H=Se);const q=we.get(R),W=p.state.lights,ue=p.state.shadowsArray,ge=W.state.version,Ce=ke.getParameters(R,W.state,ue,H,j),Fe=ke.getProgramCacheKey(Ce);let je=q.programs;q.environment=R.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(R.isMeshStandardMaterial?K:T).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",et),je=new Map,q.programs=je);let Xe=je.get(Fe);if(Xe!==void 0){if(q.currentProgram===Xe&&q.lightsStateVersion===ge)return ze(R,Ce),Xe}else Ce.uniforms=ke.getUniforms(R),R.onBeforeCompile(Ce,_),Xe=ke.acquireProgram(Ce,Fe),je.set(Fe,Xe),q.uniforms=Ce.uniforms;const Oe=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=ve.uniform),ze(R,Ce),q.needsLights=Ye(R),q.lightsStateVersion=ge,q.needsLights&&(Oe.ambientLightColor.value=W.state.ambient,Oe.lightProbe.value=W.state.probe,Oe.directionalLights.value=W.state.directional,Oe.directionalLightShadows.value=W.state.directionalShadow,Oe.spotLights.value=W.state.spot,Oe.spotLightShadows.value=W.state.spotShadow,Oe.rectAreaLights.value=W.state.rectArea,Oe.ltc_1.value=W.state.rectAreaLTC1,Oe.ltc_2.value=W.state.rectAreaLTC2,Oe.pointLights.value=W.state.point,Oe.pointLightShadows.value=W.state.pointShadow,Oe.hemisphereLights.value=W.state.hemi,Oe.directionalShadowMap.value=W.state.directionalShadowMap,Oe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Oe.spotShadowMap.value=W.state.spotShadowMap,Oe.spotLightMatrix.value=W.state.spotLightMatrix,Oe.spotLightMap.value=W.state.spotLightMap,Oe.pointShadowMap.value=W.state.pointShadowMap,Oe.pointShadowMatrix.value=W.state.pointShadowMatrix),q.currentProgram=Xe,q.uniformsList=null,Xe}function Me(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=Ho.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function ze(R,H){const j=we.get(R);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Be(R,H,j,q,W){H.isScene!==!0&&(H=Se),P.resetTextureUnits();const ue=H.fog,ge=q.isMeshStandardMaterial?H.environment:null,Ce=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:fn,Fe=(q.isMeshStandardMaterial?K:T).get(q.envMap||ge),je=q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Xe=!!j.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Oe=!!j.morphAttributes.position,ot=!!j.morphAttributes.normal,lt=!!j.morphAttributes.color;let ut=Zi;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ut=_.toneMapping);const Xt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,gt=Xt!==void 0?Xt.length:0,We=we.get(q),dn=p.state.lights;if(ie===!0&&(Y===!0||R!==y)){const En=R===y&&q.id===w;ve.setState(q,R,En)}let bt=!1;q.version===We.__version?(We.needsLights&&We.lightsStateVersion!==dn.state.version||We.outputColorSpace!==Ce||W.isBatchedMesh&&We.batching===!1||!W.isBatchedMesh&&We.batching===!0||W.isBatchedMesh&&We.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&We.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&We.instancing===!1||!W.isInstancedMesh&&We.instancing===!0||W.isSkinnedMesh&&We.skinning===!1||!W.isSkinnedMesh&&We.skinning===!0||W.isInstancedMesh&&We.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&We.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&We.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&We.instancingMorph===!1&&W.morphTexture!==null||We.envMap!==Fe||q.fog===!0&&We.fog!==ue||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ve.numPlanes||We.numIntersection!==ve.numIntersection)||We.vertexAlphas!==je||We.vertexTangents!==Xe||We.morphTargets!==Oe||We.morphNormals!==ot||We.morphColors!==lt||We.toneMapping!==ut||We.morphTargetsCount!==gt)&&(bt=!0):(bt=!0,We.__version=q.version);let an=We.currentProgram;bt===!0&&(an=de(q,H,W));let ci=!1,qt=!1,Yn=!1;const At=an.getUniforms(),Kn=We.uniforms;if(_e.useProgram(an.program)&&(ci=!0,qt=!0,Yn=!0),q.id!==w&&(w=q.id,qt=!0),ci||y!==R){_e.buffers.depth.getReversed()?(J.copy(R.projectionMatrix),r0(J),a0(J),At.setValue(D,"projectionMatrix",J)):At.setValue(D,"projectionMatrix",R.projectionMatrix),At.setValue(D,"viewMatrix",R.matrixWorldInverse);const Li=At.map.cameraPosition;Li!==void 0&&Li.setValue(D,ae.setFromMatrixPosition(R.matrixWorld)),xe.logarithmicDepthBuffer&&At.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&At.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,qt=!0,Yn=!0)}if(W.isSkinnedMesh){At.setOptional(D,W,"bindMatrix"),At.setOptional(D,W,"bindMatrixInverse");const En=W.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),At.setValue(D,"boneTexture",En.boneTexture,P))}W.isBatchedMesh&&(At.setOptional(D,W,"batchingTexture"),At.setValue(D,"batchingTexture",W._matricesTexture,P),At.setOptional(D,W,"batchingIdTexture"),At.setValue(D,"batchingIdTexture",W._indirectTexture,P),At.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&At.setValue(D,"batchingColorTexture",W._colorsTexture,P));const Fr=j.morphAttributes;if((Fr.position!==void 0||Fr.normal!==void 0||Fr.color!==void 0)&&Ze.update(W,j,an),(qt||We.receiveShadow!==W.receiveShadow)&&(We.receiveShadow=W.receiveShadow,At.setValue(D,"receiveShadow",W.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Kn.envMap.value=Fe,Kn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(Kn.envMapIntensity.value=H.environmentIntensity),qt&&(At.setValue(D,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&$e(Kn,Yn),ue&&q.fog===!0&&Te.refreshFogUniforms(Kn,ue),Te.refreshMaterialUniforms(Kn,q,N,G,p.state.transmissionRenderTarget[R.id]),Ho.upload(D,Me(We),Kn,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ho.upload(D,Me(We),Kn,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&At.setValue(D,"center",W.center),At.setValue(D,"modelViewMatrix",W.modelViewMatrix),At.setValue(D,"normalMatrix",W.normalMatrix),At.setValue(D,"modelMatrix",W.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const En=q.uniformsGroups;for(let Li=0,Ii=En.length;Li<Ii;Li++){const Tu=En[Li];O.update(Tu,an),O.bind(Tu,an)}}return an}function $e(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Ye(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,H,j){we.get(R.texture).__webglTexture=H,we.get(R.depthTexture).__webglTexture=j;const q=we.get(R);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=j===void 0,q.__autoAllocateDepthBuffer||pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){const j=we.get(R);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,j=0){E=R,M=H,A=j;let q=!0,W=null,ue=!1,ge=!1;if(R){const Fe=we.get(R);if(Fe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Fe.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Fe.__hasExternalTextures)P.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Oe=R.depthTexture;if(Fe.__boundDepthTexture!==Oe){if(Oe!==null&&we.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const je=R.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(ge=!0);const Xe=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[H])?W=Xe[H][j]:W=Xe[H],ue=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?W=we.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?W=Xe[j]:W=Xe,C.copy(R.viewport),F.copy(R.scissor),U=R.scissorTest}else C.copy(ee).multiplyScalar(N).floor(),F.copy(V).multiplyScalar(N).floor(),U=Z;if(_e.bindFramebuffer(D.FRAMEBUFFER,W)&&q&&_e.drawBuffers(R,W),_e.viewport(C),_e.scissor(F),_e.setScissorTest(U),ue){const Fe=we.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Fe.__webglTexture,j)}else if(ge){const Fe=we.get(R.texture),je=H||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Fe.__webglTexture,j||0,je)}w=-1},this.readRenderTargetPixels=function(R,H,j,q,W,ue,ge){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(Ce=Ce[ge]),Ce){_e.bindFramebuffer(D.FRAMEBUFFER,Ce);try{const Fe=R.texture,je=Fe.format,Xe=Fe.type;if(!xe.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-q&&j>=0&&j<=R.height-W&&D.readPixels(H,j,q,W,he.convert(je),he.convert(Xe),ue)}finally{const Fe=E!==null?we.get(E).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,H,j,q,W,ue,ge){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ge!==void 0&&(Ce=Ce[ge]),Ce){const Fe=R.texture,je=Fe.format,Xe=Fe.type;if(!xe.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-q&&j>=0&&j<=R.height-W){_e.bindFramebuffer(D.FRAMEBUFFER,Ce);const Oe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Oe),D.bufferData(D.PIXEL_PACK_BUFFER,ue.byteLength,D.STREAM_READ),D.readPixels(H,j,q,W,he.convert(je),he.convert(Xe),0);const ot=E!==null?we.get(E).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,ot);const lt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await s0(D,lt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Oe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ue),D.deleteBuffer(Oe),D.deleteSync(lt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,j=0){R.isTexture!==!0&&(ia("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);const q=Math.pow(2,-j),W=Math.floor(R.image.width*q),ue=Math.floor(R.image.height*q),ge=H!==null?H.x:0,Ce=H!==null?H.y:0;P.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,ge,Ce,W,ue),_e.unbindTexture()},this.copyTextureToTexture=function(R,H,j=null,q=null,W=0){R.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1],H=arguments[2],W=arguments[3]||0,j=null);let ue,ge,Ce,Fe,je,Xe,Oe,ot,lt;const ut=R.isCompressedTexture?R.mipmaps[W]:R.image;j!==null?(ue=j.max.x-j.min.x,ge=j.max.y-j.min.y,Ce=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,je=j.min.y,Xe=j.isBox3?j.min.z:0):(ue=ut.width,ge=ut.height,Ce=ut.depth||1,Fe=0,je=0,Xe=0),q!==null?(Oe=q.x,ot=q.y,lt=q.z):(Oe=0,ot=0,lt=0);const Xt=he.convert(H.format),gt=he.convert(H.type);let We;H.isData3DTexture?(P.setTexture3D(H,0),We=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),We=D.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),We=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);const dn=D.getParameter(D.UNPACK_ROW_LENGTH),bt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),an=D.getParameter(D.UNPACK_SKIP_PIXELS),ci=D.getParameter(D.UNPACK_SKIP_ROWS),qt=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ut.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ut.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Fe),D.pixelStorei(D.UNPACK_SKIP_ROWS,je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Xe);const Yn=R.isDataArrayTexture||R.isData3DTexture,At=H.isDataArrayTexture||H.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Kn=we.get(R),Fr=we.get(H),En=we.get(Kn.__renderTarget),Li=we.get(Fr.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,En.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Ii=0;Ii<Ce;Ii++)Yn&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(R).__webglTexture,W,Xe+Ii),R.isDepthTexture?(At&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(H).__webglTexture,W,lt+Ii),D.blitFramebuffer(Fe,je,ue,ge,Oe,ot,ue,ge,D.DEPTH_BUFFER_BIT,D.NEAREST)):At?D.copyTexSubImage3D(We,W,Oe,ot,lt+Ii,Fe,je,ue,ge):D.copyTexSubImage2D(We,W,Oe,ot,lt+Ii,Fe,je,ue,ge);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else At?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(We,W,Oe,ot,lt,ue,ge,Ce,Xt,gt,ut.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(We,W,Oe,ot,lt,ue,ge,Ce,Xt,ut.data):D.texSubImage3D(We,W,Oe,ot,lt,ue,ge,Ce,Xt,gt,ut):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,W,Oe,ot,ue,ge,Xt,gt,ut.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,W,Oe,ot,ut.width,ut.height,Xt,ut.data):D.texSubImage2D(D.TEXTURE_2D,W,Oe,ot,ue,ge,Xt,gt,ut);D.pixelStorei(D.UNPACK_ROW_LENGTH,dn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,bt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,an),D.pixelStorei(D.UNPACK_SKIP_ROWS,ci),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qt),W===0&&H.generateMipmaps&&D.generateMipmap(We),_e.unbindTexture()},this.copyTextureToTexture3D=function(R,H,j=null,q=null,W=0){return R.isTexture!==!0&&(ia("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,q=arguments[1]||null,R=arguments[2],H=arguments[3],W=arguments[4]||0),ia('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,j,q,W)},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),_e.unbindTexture()},this.resetState=function(){M=0,A=0,E=null,_e.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}class au{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new au(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ou extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class $p{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new L;class wa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new wa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zo extends Vn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let js;const Gr=new L,Xs=new L,qs=new L,Ys=new se,Hr=new se,Jp=new Je,ao=new L,Vr=new L,oo=new L,Cf=new se,nl=new se,Pf=new se;class xh extends Ct{constructor(e=new Zo){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new Qe;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $p(t,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new wa(n,3,0,!1)),js.setAttribute("uv",new wa(n,2,3,!1))}this.geometry=js,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),Jp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-qs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;co(ao.set(-.5,-.5,0),qs,a,Xs,s,r),co(Vr.set(.5,-.5,0),qs,a,Xs,s,r),co(oo.set(.5,.5,0),qs,a,Xs,s,r),Cf.set(0,0),nl.set(1,0),Pf.set(1,1);let o=e.ray.intersectTriangle(ao,Vr,oo,!1,Gr);if(o===null&&(co(Vr.set(-.5,.5,0),qs,a,Xs,s,r),nl.set(0,1),o=e.ray.intersectTriangle(ao,oo,Vr,!1,Gr),o===null))return;const l=e.ray.origin.distanceTo(Gr);l<e.near||l>e.far||t.push({distance:l,point:Gr.clone(),uv:Cn.getInterpolation(Gr,ao,Vr,oo,Cf,nl,Pf,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function co(i,e,t,n,s,r){Ys.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Hr.x=r*Ys.x-s*Ys.y,Hr.y=s*Ys.x+r*Ys.y):Hr.copy(Ys),i.copy(e),i.x+=Hr.x,i.y+=Hr.y,i.applyMatrix4(Jp)}const Lf=new L,If=new _t,Df=new _t,my=new L,Nf=new Je,lo=new L,il=new si,Uf=new Je,sl=new Na;class gy extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lu,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(s),e.ray.intersectsSphere(il)!==!1&&(Uf.copy(s).invert(),sl.copy(e.ray).applyMatrix4(Uf),!(this.boundingBox!==null&&sl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;If.fromBufferAttribute(s.attributes.skinIndex,e),Df.fromBufferAttribute(s.attributes.skinWeight,e),Lf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Df.getComponent(r);if(a!==0){const o=If.getComponent(r);Nf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(my.copy(Lf).applyMatrix4(Nf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Zp extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Qp extends Ht{constructor(e=null,t=1,n=1,s,r,a,o,l,h=un,c=un,f,u){super(null,a,o,l,h,c,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ff=new Je,by=new Je;class cu{constructor(e=[],t=[]){this.uuid=In(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:by;Ff.multiplyMatrices(o,t[r]),Ff.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new cu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Qp(t,e,e,Pn,Gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Zp),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class ys extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ks=new Je,Of=new Je,ho=[],kf=new Dn,vy=new Je,Wr=new Ke,jr=new si;class Zn extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),kf.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(kf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),jr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),Of.multiplyMatrices(n,Ks),Wr.matrixWorld=Of,Wr.raycast(e,ho);for(let a=0,o=ho.length;a<o;a++){const l=ho[a];l.instanceId=r,l.object=this,t.push(l)}ho.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qp(new Float32Array(s*this.count),s,this.count,Zh,Gn));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<n.length;h++)a+=n[h];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class lu extends Vn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qo=new L,ec=new L,Bf=new Je,Xr=new Na,uo=new si,rl=new L,zf=new L;class hu extends Ct{constructor(e=new Qe,t=new lu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Qo.fromBufferAttribute(t,s-1),ec.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Qo.distanceTo(ec);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;Bf.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(Bf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=h){const p=c.getX(b),v=c.getX(b+1),x=fo(this,e,Xr,l,p,v);x&&t.push(x)}if(this.isLineLoop){const b=c.getX(g-1),m=c.getX(d),p=fo(this,e,Xr,l,b,m);p&&t.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=h){const p=fo(this,e,Xr,l,b,b+1);p&&t.push(p)}if(this.isLineLoop){const b=fo(this,e,Xr,l,g-1,d);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fo(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Qo.fromBufferAttribute(a,s),ec.fromBufferAttribute(a,r),t.distanceSqToSegment(Qo,ec,rl,zf)>n)return;rl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(rl);if(!(l<e.near||l>e.far))return{distance:l,point:zf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Gf=new L,Hf=new L;class em extends hu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gf.fromBufferAttribute(t,s),Hf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gf.distanceTo(Hf);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xy extends hu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Sn extends Vn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vf=new Je,_h=new Na,po=new si,mo=new L;class An extends Ct{constructor(e=new Qe,t=new Sn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(s),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;Vf.copy(s).invert(),_h.copy(e.ray).applyMatrix4(Vf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=u,b=d;g<b;g++){const m=h.getX(g);mo.fromBufferAttribute(f,m),Wf(mo,m,l,s,e,t,this)}}else{const u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let g=u,b=d;g<b;g++)mo.fromBufferAttribute(f,g),Wf(mo,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wf(i,e,t,n,s,r,a){const o=_h.distanceSqToPoint(i);if(o<t){const l=new L;_h.closestPointToPoint(i,l),l.applyMatrix4(n);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ri extends Ht{constructor(e,t,n,s,r,a,o,l,h){super(e,t,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const c=n[s],u=n[s+1]-c,d=(a-c)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new se:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,s=[],r=[],a=[],o=new L,l=new Je;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Gt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Gt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class uu extends ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new se){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*c-d*f+this.aX,h=u*f+d*c+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class _y extends uu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,f){let u=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+f)+(l-o)/f;u*=c,d*=c,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const go=new L,al=new fu,ol=new fu,cl=new fu;class yy extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(go.subVectors(s[0],s[1]).add(s[0]),h=go);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(go.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=go),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(c),d);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),al.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,g,b,m),ol.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,g,b,m),cl.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,g,b,m)}else this.curveType==="catmullrom"&&(al.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),ol.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),cl.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return n.set(al.calc(l),ol.calc(l),cl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function jf(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function My(i,e){const t=1-i;return t*t*e}function wy(i,e){return 2*(1-i)*i*e}function Sy(i,e){return i*i*e}function ca(i,e,t,n){return My(i,e)+wy(i,t)+Sy(i,n)}function Ay(i,e){const t=1-i;return t*t*t*e}function Ey(i,e){const t=1-i;return 3*t*t*i*e}function Ty(i,e){return 3*(1-i)*i*i*e}function Ry(i,e){return i*i*i*e}function la(i,e,t,n,s){return Ay(i,e)+Ey(i,t)+Ty(i,n)+Ry(i,s)}class tm extends ai{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(la(e,s.x,r.x,a.x,o.x),la(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cy extends ai{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(la(e,s.x,r.x,a.x,o.x),la(e,s.y,r.y,a.y,o.y),la(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nm extends ai{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Py extends ai{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class im extends ai{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ca(e,s.x,r.x,a.x),ca(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ly extends ai{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ca(e,s.x,r.x,a.x),ca(e,s.y,r.y,a.y),ca(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sm extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(jf(o,l.x,h.x,c.x,f.x),jf(o,l.y,h.y,c.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new se().fromArray(s))}return this}}var yh=Object.freeze({__proto__:null,ArcCurve:_y,CatmullRomCurve3:yy,CubicBezierCurve:tm,CubicBezierCurve3:Cy,EllipseCurve:uu,LineCurve:nm,LineCurve3:Py,QuadraticBezierCurve:im,QuadraticBezierCurve3:Ly,SplineCurve:sm});class Iy extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new yh[s.type]().fromJSON(s))}return this}}class Mh extends Iy{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new nm(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new im(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new tm(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new sm(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const h=new uu(e,t,n,s,r,a,o,l);if(this.curves.length>0){const f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class tc extends Qe{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Gt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],h=[],c=1/t,f=new L,u=new se,d=new L,g=new L,b=new L;let m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,b.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),l.push(d.x,d.y,d.z),b.copy(g)}for(let v=0;v<=t;v++){const x=n+v*c*s,_=Math.sin(x),S=Math.cos(x);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*_,f.y=e[M].y,f.z=e[M].x*S,a.push(f.x,f.y,f.z),u.x=v/t,u.y=M/(e.length-1),o.push(u.x,u.y);const A=l[3*M+0]*_,E=l[3*M+1],w=l[3*M+0]*S;h.push(A,E,w)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){const _=x+v*e.length,S=_,M=_+e.length,A=_+e.length+1,E=_+1;r.push(S,M,E),r.push(A,E,M)}this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("uv",new He(o,2)),this.setAttribute("normal",new He(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tc(e.points,e.segments,e.phiStart,e.phiLength)}}class vc extends Qe{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],h=new L,c=new se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const d=n+f/t*s;h.x=e*Math.cos(d),h.y=e*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[u]/e+1)/2,c.y=(a[u+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(o,3)),this.setAttribute("uv",new He(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class rn extends Qe{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],f=[],u=[],d=[];let g=0;const b=[],m=n/2;let p=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new He(f,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(d,2));function v(){const _=new L,S=new L;let M=0;const A=(t-e)/n;for(let E=0;E<=r;E++){const w=[],y=E/r,C=y*(t-e)+e;for(let F=0;F<=s;F++){const U=F/s,B=U*l+o,k=Math.sin(B),I=Math.cos(B);S.x=C*k,S.y=-y*n+m,S.z=C*I,f.push(S.x,S.y,S.z),_.set(k,A,I).normalize(),u.push(_.x,_.y,_.z),d.push(U,1-y),w.push(g++)}b.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){const y=b[w][E],C=b[w+1][E],F=b[w+1][E+1],U=b[w][E+1];(e>0||w!==0)&&(c.push(y,C,U),M+=3),(t>0||w!==r-1)&&(c.push(C,F,U),M+=3)}h.addGroup(p,M,0),p+=M}function x(_){const S=g,M=new se,A=new L;let E=0;const w=_===!0?e:t,y=_===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*y,0),u.push(0,y,0),d.push(.5,.5),g++;const C=g;for(let F=0;F<=s;F++){const B=F/s*l+o,k=Math.cos(B),I=Math.sin(B);A.x=w*I,A.y=m*y,A.z=w*k,f.push(A.x,A.y,A.z),u.push(0,y,0),M.x=k*.5+.5,M.y=I*.5*y+.5,d.push(M.x,M.y),g++}for(let F=0;F<s;F++){const U=S+F,B=C+F;_===!0?c.push(B,B+1,U):c.push(B+1,B,U),E+=3}h.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xc extends rn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new xc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class du extends Qe{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const x=new L,_=new L,S=new L;for(let M=0;M<t.length;M+=3)d(t[M+0],x),d(t[M+1],_),d(t[M+2],S),l(x,_,S,v)}function l(v,x,_,S){const M=S+1,A=[];for(let E=0;E<=M;E++){A[E]=[];const w=v.clone().lerp(_,E/M),y=x.clone().lerp(_,E/M),C=M-E;for(let F=0;F<=C;F++)F===0&&E===M?A[E][F]=w:A[E][F]=w.clone().lerp(y,F/C)}for(let E=0;E<M;E++)for(let w=0;w<2*(M-E)-1;w++){const y=Math.floor(w/2);w%2===0?(u(A[E][y+1]),u(A[E+1][y]),u(A[E][y])):(u(A[E][y+1]),u(A[E+1][y+1]),u(A[E+1][y]))}}function h(v){const x=new L;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(v),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function c(){const v=new L;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const _=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;a.push(_,1-S)}g(),f()}function f(){for(let v=0;v<a.length;v+=6){const x=a[v+0],_=a[v+2],S=a[v+4],M=Math.max(x,_,S),A=Math.min(x,_,S);M>.9&&A<.1&&(x<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,x){const _=v*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){const v=new L,x=new L,_=new L,S=new L,M=new se,A=new se,E=new se;for(let w=0,y=0;w<r.length;w+=9,y+=6){v.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),M.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),E.set(a[y+4],a[y+5]),S.copy(v).add(x).add(_).divideScalar(3);const C=m(S);b(M,y+0,v,C),b(A,y+2,x,C),b(E,y+4,_,C)}}function b(v,x,_,S){S<0&&v.x===1&&(a[x]=v.x-1),_.x===0&&_.z===0&&(a[x]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new du(e.vertices,e.indices,e.radius,e.details)}}class ei extends Mh{constructor(e){super(e),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Mh().fromJSON(s))}return this}}const Dy={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=rm(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,h,c,f,u,d;if(n&&(r=ky(i,e,r,t)),i.length>80*t){o=h=i[0],l=c=i[1];for(let g=t;g<s;g+=t)f=i[g],u=i[g+1],f<o&&(o=f),u<l&&(l=u),f>h&&(h=f),u>c&&(c=u);d=Math.max(h-o,c-l),d=d!==0?32767/d:0}return Sa(r,a,t,o,l,d,0),a}};function rm(i,e,t,n,s){let r,a;if(s===Ky(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Xf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Xf(r,i[r],i[r+1],a);return a&&_c(a,a.next)&&(Ea(a),a=a.next),a}function As(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(_c(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Ea(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Sa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Vy(i,n,s,r);let o=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?Uy(i,n,s,r):Ny(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(h.i/t|0),Ea(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Fy(As(i),e,t),Sa(i,e,t,n,s,r,2)):a===2&&Oy(i,e,t,n,s,r):Sa(As(i),e,t,n,s,r,1);break}}}function Ny(i){const e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,h=n.y,c=s<r?s<a?s:a:r<a?r:a,f=o<l?o<h?o:h:l<h?l:h,u=s>r?s>a?s:a:r>a?r:a,d=o>l?o>h?o:h:l>h?l:h;let g=n.next;for(;g!==e;){if(g.x>=c&&g.x<=u&&g.y>=f&&g.y<=d&&rr(s,o,r,l,a,h,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Uy(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Lt(s,r,a)>=0)return!1;const o=s.x,l=r.x,h=a.x,c=s.y,f=r.y,u=a.y,d=o<l?o<h?o:h:l<h?l:h,g=c<f?c<u?c:u:f<u?f:u,b=o>l?o>h?o:h:l>h?l:h,m=c>f?c>u?c:u:f>u?f:u,p=wh(d,g,e,t,n),v=wh(b,m,e,t,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=p&&_&&_.z<=v;){if(x.x>=d&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&rr(o,c,l,f,h,u,x.x,x.y)&&Lt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=b&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&rr(o,c,l,f,h,u,_.x,_.y)&&Lt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&rr(o,c,l,f,h,u,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=b&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&rr(o,c,l,f,h,u,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Fy(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!_c(s,r)&&am(s,n,n.next,r)&&Aa(s,r)&&Aa(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ea(n),Ea(n.next),n=i=r),n=n.next}while(n!==i);return As(n)}function Oy(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xy(a,o)){let l=om(a,o);a=As(a,a.next),l=As(l,l.next),Sa(a,e,t,n,s,r,0),Sa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ky(i,e,t,n){const s=[];let r,a,o,l,h;for(r=0,a=e.length;r<a;r++)o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,h=rm(i,o,l,n,!1),h===h.next&&(h.steiner=!0),s.push(jy(h));for(s.sort(By),r=0;r<s.length;r++)t=zy(s[r],t);return t}function By(i,e){return i.x-e.x}function zy(i,e){const t=Gy(i,e);if(!t)return e;const n=om(t,i);return As(n,n.next),As(t,t.next)}function Gy(i,e){let t=e,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>n&&(n=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,h=s.y;let c=1/0,f;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&rr(a<h?r:n,a,l,h,a<h?n:r,a,t.x,t.y)&&(f=Math.abs(a-t.y)/(r-t.x),Aa(t,i)&&(f<c||f===c&&(t.x>s.x||t.x===s.x&&Hy(s,t)))&&(s=t,c=f)),t=t.next;while(t!==o);return s}function Hy(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function Vy(i,e,t,n){let s=i;do s.z===0&&(s.z=wh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wy(s)}function Wy(i){let e,t,n,s,r,a,o,l,h=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<h&&(o++,n=n.nextZ,!!n);e++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,h*=2}while(a>1);return i}function wh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Xy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!qy(i,e)&&(Aa(i,e)&&Aa(e,i)&&Yy(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||_c(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function _c(i,e){return i.x===e.x&&i.y===e.y}function am(i,e,t,n){const s=vo(Lt(i,e,t)),r=vo(Lt(i,e,n)),a=vo(Lt(t,n,i)),o=vo(Lt(t,n,e));return!!(s!==r&&a!==o||s===0&&bo(i,t,e)||r===0&&bo(i,n,e)||a===0&&bo(t,i,n)||o===0&&bo(t,e,n))}function bo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vo(i){return i>0?1:i<0?-1:0}function qy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&am(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Aa(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function Yy(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function om(i,e){const t=new Sh(i.i,i.x,i.y),n=new Sh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xf(i,e,t,n){const s=new Sh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ky(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Qi{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Qi.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];qf(e),Yf(n,e);let a=e.length;t.forEach(qf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Yf(n,t[l]);const o=Dy.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function qf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ua extends Qe{constructor(e=new ei([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const h=e[o];a(h)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function a(o){const l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:$y;let x,_=!1,S,M,A,E;p&&(x=p.getSpacedPoints(c),_=!0,u=!1,S=p.computeFrenetFrames(c,!1),M=new L,A=new L,E=new L),u||(m=0,d=0,g=0,b=0);const w=o.extractPoints(h);let y=w.shape;const C=w.holes;if(!Qi.isClockWise(y)){y=y.reverse();for(let $=0,oe=C.length;$<oe;$++){const D=C[$];Qi.isClockWise(D)&&(C[$]=D.reverse())}}const U=Qi.triangulateShape(y,C),B=y;for(let $=0,oe=C.length;$<oe;$++){const D=C[$];y=y.concat(D)}function k($,oe,D){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(oe,D)}const I=y.length,G=U.length;function N($,oe,D){let Re,pe,xe;const _e=$.x-oe.x,Ge=$.y-oe.y,we=D.x-$.x,P=D.y-$.y,T=_e*_e+Ge*Ge,K=_e*P-Ge*we;if(Math.abs(K)>Number.EPSILON){const ce=Math.sqrt(T),me=Math.sqrt(we*we+P*P),le=oe.x-Ge/ce,ke=oe.y+_e/ce,Te=D.x-P/me,Pe=D.y+we/me,rt=((Te-le)*P-(Pe-ke)*we)/(_e*P-Ge*we);Re=le+_e*rt-$.x,pe=ke+Ge*rt-$.y;const ve=Re*Re+pe*pe;if(ve<=2)return new se(Re,pe);xe=Math.sqrt(ve/2)}else{let ce=!1;_e>Number.EPSILON?we>Number.EPSILON&&(ce=!0):_e<-Number.EPSILON?we<-Number.EPSILON&&(ce=!0):Math.sign(Ge)===Math.sign(P)&&(ce=!0),ce?(Re=-Ge,pe=_e,xe=Math.sqrt(T)):(Re=_e,pe=Ge,xe=Math.sqrt(T/2))}return new se(Re/xe,pe/xe)}const Q=[];for(let $=0,oe=B.length,D=oe-1,Re=$+1;$<oe;$++,D++,Re++)D===oe&&(D=0),Re===oe&&(Re=0),Q[$]=N(B[$],B[D],B[Re]);const re=[];let ee,V=Q.concat();for(let $=0,oe=C.length;$<oe;$++){const D=C[$];ee=[];for(let Re=0,pe=D.length,xe=pe-1,_e=Re+1;Re<pe;Re++,xe++,_e++)xe===pe&&(xe=0),_e===pe&&(_e=0),ee[Re]=N(D[Re],D[xe],D[_e]);re.push(ee),V=V.concat(ee)}for(let $=0;$<m;$++){const oe=$/m,D=d*Math.cos(oe*Math.PI/2),Re=g*Math.sin(oe*Math.PI/2)+b;for(let pe=0,xe=B.length;pe<xe;pe++){const _e=k(B[pe],Q[pe],Re);J(_e.x,_e.y,-D)}for(let pe=0,xe=C.length;pe<xe;pe++){const _e=C[pe];ee=re[pe];for(let Ge=0,we=_e.length;Ge<we;Ge++){const P=k(_e[Ge],ee[Ge],Re);J(P.x,P.y,-D)}}}const Z=g+b;for(let $=0;$<I;$++){const oe=u?k(y[$],V[$],Z):y[$];_?(A.copy(S.normals[0]).multiplyScalar(oe.x),M.copy(S.binormals[0]).multiplyScalar(oe.y),E.copy(x[0]).add(A).add(M),J(E.x,E.y,E.z)):J(oe.x,oe.y,0)}for(let $=1;$<=c;$++)for(let oe=0;oe<I;oe++){const D=u?k(y[oe],V[oe],Z):y[oe];_?(A.copy(S.normals[$]).multiplyScalar(D.x),M.copy(S.binormals[$]).multiplyScalar(D.y),E.copy(x[$]).add(A).add(M),J(E.x,E.y,E.z)):J(D.x,D.y,f/c*$)}for(let $=m-1;$>=0;$--){const oe=$/m,D=d*Math.cos(oe*Math.PI/2),Re=g*Math.sin(oe*Math.PI/2)+b;for(let pe=0,xe=B.length;pe<xe;pe++){const _e=k(B[pe],Q[pe],Re);J(_e.x,_e.y,f+D)}for(let pe=0,xe=C.length;pe<xe;pe++){const _e=C[pe];ee=re[pe];for(let Ge=0,we=_e.length;Ge<we;Ge++){const P=k(_e[Ge],ee[Ge],Re);_?J(P.x,P.y+x[c-1].y,x[c-1].x+D):J(P.x,P.y,f+D)}}}X(),ie();function X(){const $=s.length/3;if(u){let oe=0,D=I*oe;for(let Re=0;Re<G;Re++){const pe=U[Re];te(pe[2]+D,pe[1]+D,pe[0]+D)}oe=c+m*2,D=I*oe;for(let Re=0;Re<G;Re++){const pe=U[Re];te(pe[0]+D,pe[1]+D,pe[2]+D)}}else{for(let oe=0;oe<G;oe++){const D=U[oe];te(D[2],D[1],D[0])}for(let oe=0;oe<G;oe++){const D=U[oe];te(D[0]+I*c,D[1]+I*c,D[2]+I*c)}}n.addGroup($,s.length/3-$,0)}function ie(){const $=s.length/3;let oe=0;Y(B,oe),oe+=B.length;for(let D=0,Re=C.length;D<Re;D++){const pe=C[D];Y(pe,oe),oe+=pe.length}n.addGroup($,s.length/3-$,1)}function Y($,oe){let D=$.length;for(;--D>=0;){const Re=D;let pe=D-1;pe<0&&(pe=$.length-1);for(let xe=0,_e=c+m*2;xe<_e;xe++){const Ge=I*xe,we=I*(xe+1),P=oe+Re+Ge,T=oe+pe+Ge,K=oe+pe+we,ce=oe+Re+we;ae(P,T,K,ce)}}}function J($,oe,D){l.push($),l.push(oe),l.push(D)}function te($,oe,D){be($),be(oe),be(D);const Re=s.length/3,pe=v.generateTopUV(n,s,Re-3,Re-2,Re-1);Se(pe[0]),Se(pe[1]),Se(pe[2])}function ae($,oe,D,Re){be($),be(oe),be(Re),be(oe),be(D),be(Re);const pe=s.length/3,xe=v.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);Se(xe[0]),Se(xe[1]),Se(xe[3]),Se(xe[1]),Se(xe[2]),Se(xe[3])}function be($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Se($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jy(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yh[s.type]().fromJSON(s)),new Ua(n,e.options)}}const $y={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],h=e[s*3],c=e[s*3+1];return[new se(r,a),new se(o,l),new se(h,c)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[n*3],c=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],b=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new se(a,1-l),new se(h,1-f),new se(u,1-g),new se(b,1-p)]:[new se(o,1-l),new se(c,1-f),new se(d,1-g),new se(m,1-p)]}};function Jy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class pu extends du{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pu(e.radius,e.detail)}}class _r extends Qe{constructor(e=new ei([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(a,2));function h(c){const f=s.length/3,u=c.extractPoints(t);let d=u.shape;const g=u.holes;Qi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const v=g[m];Qi.isClockWise(v)===!0&&(g[m]=v.reverse())}const b=Qi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){const v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,p=b.length;m<p;m++){const v=b[m],x=v[0]+f,_=v[1]+f,S=v[2]+f;n.push(x,_,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Zy(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new _r(n,e.curveSegments)}}function Zy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class qi extends Qe{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],f=new L,u=new L,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){const v=[],x=p/n;let _=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const M=S/t;f.x=-e*Math.cos(s+M*r)*Math.sin(a+x*o),f.y=e*Math.cos(a+x*o),f.z=e*Math.sin(s+M*r)*Math.sin(a+x*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(M+_,1-x),v.push(h++)}c.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const x=c[p][v+1],_=c[p][v],S=c[p+1][v],M=c[p+1][v+1];(p!==0||a>0)&&d.push(x,_,M),(p!==n-1||l<Math.PI)&&d.push(_,S,M)}this.setIndex(d),this.setAttribute("position",new He(g,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qy extends Kt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class xt extends Vn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dp,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xn extends xt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function xo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function eM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tM(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Kf(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function cm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Fa{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class nM extends Fa{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Du:r=e,o=2*t-n;break;case Nu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Du:a=e,l=2*n-t;break;case Nu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const h=(n-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-u*m+2*u*b-u*g,v=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,x=(-1-d)*m+(1.5+d)*b+.5*g,_=d*m-d*b;for(let S=0;S!==o;++S)r[S]=p*a[c+S]+v*a[h+S]+x*a[l+S]+_*a[f+S];return r}}class iM extends Fa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(n-t)/(s-t),f=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*f+a[l+u]*c;return r}}class sM extends Fa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class oi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xo(t,this.TimeBufferType),this.values=xo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xo(e.times,Array),values:xo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new iM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nM(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xa:t=this.InterpolantFactoryMethodDiscrete;break;case _a:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&eM(s))for(let o=0,l=s.length;o!==l;++o){const h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{const f=o*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){const b=t[f+g];if(b!==t[u+g]||b!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=_a;class Cr extends oi{constructor(e,t,n){super(e,t,n)}}Cr.prototype.ValueTypeName="bool";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=xa;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;class lm extends oi{}lm.prototype.ValueTypeName="color";class yr extends oi{}yr.prototype.ValueTypeName="number";class rM extends Fa{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let h=e*o;for(let c=h+o;h!==c;h+=4)gn.slerpFlat(r,0,a,h-o,a,h,l);return r}}class Mr extends oi{InterpolantFactoryMethodLinear(e){return new rM(this.times,this.values,this.getValueSize(),e)}}Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;class Pr extends oi{constructor(e,t,n){super(e,t,n)}}Pr.prototype.ValueTypeName="string";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=xa;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;class wr extends oi{}wr.prototype.ValueTypeName="vector";class aM{constructor(e="",t=-1,n=[],s=Cg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=In(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(cM(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(oi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],h=[];l.push((o+r-1)%r,o,(o+1)%r),h.push(0,1,0);const c=tM(l);l=Kf(l,1,c),h=Kf(h,1,c),!s&&l[0]===0&&(l.push(r),h.push(h[0])),a.push(new yr(".morphTargetInfluences["+t[o].name+"]",l,h).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const h=e[o],c=h.name.match(r);if(c&&c.length>1){const f=c[1];let u=s[f];u||(s[f]=u=[]),u.push(h)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,u,d,g,b){if(d.length!==0){const m=[],p=[];cm(d,m,p,g),m.length!==0&&b.push(new f(u,m,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const h=e.hierarchy||[];for(let f=0;f<h.length;f++){const u=h[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const d={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let b=0;b<u[g].morphTargets.length;b++)d[u[g].morphTargets[b]]=-1;for(const b in d){const m=[],p=[];for(let v=0;v!==u[g].morphTargets.length;++v){const x=u[g];m.push(x.time),p.push(x.morphTarget===b?1:0)}s.push(new yr(".morphTargetInfluence["+b+"]",m,p))}l=d.length*a}else{const d=".bones["+t[f].name+"]";n(wr,d+".position",u,"pos",s),n(Mr,d+".quaternion",u,"rot",s),n(wr,d+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function oM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yr;case"vector":case"vector2":case"vector3":case"vector4":return wr;case"color":return lm;case"quaternion":return Mr;case"bool":case"boolean":return Cr;case"string":return Pr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function cM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=oM(i.type);if(i.times===void 0){const t=[],n=[];cm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class lM{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){const f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){const d=h[f],g=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null}}}const hM=new lM;class Lr{constructor(e){this.manager=e!==void 0?e:hM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";const pi={};class uM extends Error{constructor(e,t){super(e),this.response=t}}class hm extends Lr{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ki.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(pi[e]!==void 0){pi[e].push({onLoad:t,onProgress:n,onError:s});return}pi[e]=[],pi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const c=pi[e],f=h.body.getReader(),u=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),d=u?parseInt(u):0,g=d!==0;let b=0;const m=new ReadableStream({start(p){v();function v(){f.read().then(({done:x,value:_})=>{if(x)p.close();else{b+=_.byteLength;const S=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let M=0,A=c.length;M<A;M++){const E=c[M];E.onProgress&&E.onProgress(S)}p.enqueue(_),v()}},x=>{p.error(x)})}}});return new Response(m)}else throw new uM(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o===void 0)return h.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return h.arrayBuffer().then(g=>d.decode(g))}}}).then(h=>{Ki.add(e,h);const c=pi[e];delete pi[e];for(let f=0,u=c.length;f<u;f++){const d=c[f];d.onLoad&&d.onLoad(h)}}).catch(h=>{const c=pi[e];if(c===void 0)throw this.manager.itemError(e),h;delete pi[e];for(let f=0,u=c.length;f<u;f++){const d=c[f];d.onError&&d.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class fM extends Lr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ki.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=ya("img");function l(){c(),Ki.add(e,this),t&&t(this),r.manager.itemEnd(e)}function h(f){c(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class dM extends Lr{constructor(e){super(e)}load(e,t,n,s){const r=new Ht,a=new fM(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class yc extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class pM extends yc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ll=new Je,$f=new L,Jf=new L;class mu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new su,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;$f.setFromMatrixPosition(e.matrixWorld),t.position.copy($f),Jf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jf),t.updateMatrixWorld(),ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ll)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class mM extends mu{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=vr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class gM extends yc{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new mM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Zf=new Je,qr=new L,hl=new L;class bM extends mu{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(qr),hl.copy(n.position),hl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hl),n.updateMatrixWorld(),s.makeTranslation(-qr.x,-qr.y,-qr.z),Zf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zf)}}class vM extends yc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class xM extends mu{constructor(){super(new gc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class um extends yc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new xM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ha{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class _M extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class yM extends Lr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ki.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(h=>{t&&t(h),r.manager.itemEnd(e)}).catch(h=>{s&&s(h)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){return Ki.add(e,h),t&&t(h),r.manager.itemEnd(e),h}).catch(function(h){s&&s(h),Ki.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ki.add(e,l),r.manager.itemStart(e)}}class MM{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Qf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Qf(){return performance.now()}const gu="\\[\\]\\.:\\/",wM=new RegExp("["+gu+"]","g"),bu="[^"+gu+"]",SM="[^"+gu.replace("\\.","")+"]",AM=/((?:WC+[\/:])*)/.source.replace("WC",bu),EM=/(WCOD+)?/.source.replace("WCOD",SM),TM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),RM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),CM=new RegExp("^"+AM+EM+TM+RM+"$"),PM=["material","materials","bones","map"];class LM{constructor(e,t,n){const s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class wt{constructor(e,t,n){this.path=t,this.parsedPath=n||wt.parseTrackName(t),this.node=wt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new wt.Composite(e,t,n):new wt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wM,"")}static parseTrackName(e){const t=CM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);PM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=wt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const a=e[s];if(a===void 0){const h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}wt.Composite=LM;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const ed=new Je;class IM{constructor(e,t,n=0,s=1/0){this.ray=new Na(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new iu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ed),this}intersectObject(e,t=!0,n=[]){return Ah(e,this,n,t),n.sort(td),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ah(e[s],this,n,t);return n.sort(td),n}}function td(i,e){return i.distance-e.distance}function Ah(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Ah(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qh);function DM(i,e=45){if(i.length<3)return i;const t=[i[0]];for(let n=1;n<i.length-1;n++){const[s,r,a]=[i[n-1],i[n],i[n+1]],o=Math.hypot(r[0]-s[0],r[1]-s[1]),l=Math.hypot(a[0]-r[0],a[1]-r[1]);if(o<.5||l<.5){t.push(r);continue}const h=[(r[0]-s[0])/o,(r[1]-s[1])/o],c=[(a[0]-r[0])/l,(a[1]-r[1])/l],f=Math.acos(Math.max(-1,Math.min(1,h[0]*c[0]+h[1]*c[1])));if(f<4*Math.PI/180){t.push(r);continue}const u=Math.min(e*Math.tan(f/2),.45*o,.45*l),d=[r[0]-h[0]*u,r[1]-h[1]*u],g=[r[0]+c[0]*u,r[1]+c[1]*u],b=Math.max(3,Math.ceil(f/(6*Math.PI/180)));for(let m=0;m<=b;m++){const p=m/b,v=(1-p)**2,x=2*p*(1-p),_=p*p;t.push([v*d[0]+x*r[0]+_*g[0],v*d[1]+x*r[1]+_*g[1]])}}return t.push(i[i.length-1]),t}function ti(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Qe;let h=0;for(let c=0;c<i.length;++c){const f=i[c];let u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(t){let c=0;const f=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+c);c+=i[u].attributes.position.count}l.setIndex(f)}for(const c in r){const f=nd(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in a){const f=a[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){const d=[];for(let b=0;b<a[c].length;++b)d.push(a[c][b][u]);const g=nd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function nd(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){const c=i[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}const a=new e(r),o=new nt(a,t,n);let l=0;for(let h=0;h<i.length;++h){const c=i[h];if(c.isInterleavedBufferAttribute){const f=l/t;for(let u=0,d=c.count;u<d;u++)for(let g=0;g<t;g++){const b=c.getComponent(u,g);o.setComponent(u+f,g,b)}}else a.set(c.array,l);l+=c.count*t}return s!==void 0&&(o.gpuType=s),o}function id(i,e){if(e===Pg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===mh||e===Ip){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===mh)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const NM=`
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
`,$i={slabAngle:{value:0},night:{value:0},snow:{value:0},wet:{value:0}};function vi(i,e,t={}){const n={grass:.95,concrete:.85,asphalt:.9,paint:.7,building:.8,rubber:.9}[i],s=new xt({color:e,roughness:n,metalness:0,...t});return s.onBeforeCompile=r=>{r.uniforms.slabAngle=$i.slabAngle,r.uniforms.night=$i.night,r.uniforms.snow=$i.snow,r.uniforms.wet=$i.wet,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vNw;`+(i==="paint"?`
attribute vec2 across; varying vec2 vAcross;`:"")).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vW = (modelMatrix * vec4(transformed,1.0)).xyz;
#ifdef USE_INSTANCING
vW = (modelMatrix * instanceMatrix * vec4(transformed,1.0)).xyz;
#endif
vNw = normalize(mat3(modelMatrix) * objectNormal);`+(i==="paint"?`
vAcross = across;`:"")),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
#define PLOWED 0.9
varying vec3 vW; varying vec3 vNw; uniform float slabAngle; uniform float night; uniform float snow; uniform float wet;${i==="paint"?" varying vec2 vAcross;":""}
${NM}`).replace("#include <color_fragment>",`#include <color_fragment>
${UM(i)}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${i==="building"?FM:""}`)},s.customProgramCacheKey=()=>i+(t.polygonOffset?"o":""),s}function UM(i){const e=`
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
      // Wet, or plowed with snow about: damp with melt and de-icer, darker against the white beside it (the owner,
      // 2026-12-14: the runways were lost in the snow).
      diffuseColor.rgb *= 1.0 - 0.3*max(wet, PLOWED*smoothstep(0.0, 0.5, snow));`;case"asphalt":return`
      float fa = aaFine(3.0);
      diffuseColor.rgb *= 0.85 + 0.25*fbm(vW.xz*0.15) + 0.08*(fa > 0.0 ? mix(0.5, vnoise(vW.xz*3.0), fa) : 0.5);
      diffuseColor.rgb *= 1.0 - 0.35*max(wet, PLOWED*smoothstep(0.0, 0.5, snow));   // wet, or plowed: darker`;case"rubber":return`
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
      }`}}const FM=`
  totalEmissiveRadiance += night * (max(bLit, 0.0) * vec3(1.0, 0.787, 0.479) * 0.45 + max(-bLit, 0.0) * vec3(0.71, 0.79, 1.0) * 0.3);`,OM=`
float bays(float s, float L, float bayM){ float bw = L / max(floor(L/bayM), 1.0), c = min(0.8/L, 0.2)*0.5*L/bw;
  return aaPeriodic(s/bw, c, 1.0 - c); }
float litShare(float s, float L, float bayM, float share, float row){ float bw = L / max(floor(L/bayM), 1.0);
  return mix(share, step(1.0 - share, h21(vec2(floor(s/bw) + 37.0*row, L*0.37 + vBaseY))), clamp(2.0 - 5.0*fwidth(s/bw), 0.0, 1.0)); }
`;function fm(){const i=vi("building",16777215,{vertexColors:!0}),e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e(t,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 bldA; attribute vec3 bldW; varying float vBaseY; varying float vTopY; varying float vKind; varying float vPlain; varying vec3 vWall;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBaseY = bldA.x; vTopY = bldA.y; vKind = bldA.z; vPlain = bldA.w; vWall = bldW;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vBaseY; varying float vTopY; varying float vKind; varying float vPlain; varying vec3 vWall; float bGlass, bLit, bMetal;`).replace("void main() {",OM+`
void main() {`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(roughnessFactor, 0.5, bMetal), 0.22, bGlass);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(mix(metalnessFactor, 0.35, bMetal), 0.0, bGlass);`)},i.customProgramCacheKey=()=>"building6",i}function ni(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.8)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new ri(i);return n.colorSpace=pt,n}const ls=(i,e,t)=>Math.min(Math.max((i-e)/(t-e),0),1);function kM(i){const[e,t,n]=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).format(i).split("-").map(Number);return Math.round((Date.UTC(e,t-1,n)-Date.UTC(e,0,1))/864e5)}function BM(i){const e=kM(i),t=ls(e,115,140)*(1-ls(e,285,305)),n=ls(e,265,285),s=ls(e,110,135)*(1-ls(e,278,319)),r=ls(e,115,135)*(1-ls(e,145,170));return{leaf:t,autumn:n,grass:s,fresh:r}}const nc=new URLSearchParams(location.search),sd=BM(nc.get("season")?new Date(`${nc.get("season")}T12:00:00-06:00`):new Date),zM=nc.get("snow")!=null?Number(nc.get("snow")):void 0;function GM(i){const e=i.paths;i.footpaths=e.filter(t=>!t.rgb).map(t=>({w:t.w,pts:t.pts})),i.paths=e.filter(t=>!!t.rgb)}function HM(i){const e=new Float32Array(i,0,2),t=e[0],n=e[1];return{r:new Float32Array(i,8,t),naz:n,dm:new Int16Array(i,8+4*t,t*n)}}function VM(i,e,t){const n=Math.hypot(e,t),s=i.r,r=s.length;let a=0,o=0;if(n>=s[r-1])a=r-2,o=1;else if(n>s[0]){let d=0,g=r-1;for(;g-d>1;){const b=d+g>>1;s[b]<=n?d=b:g=b}a=d,o=(n-s[d])/(s[d+1]-s[d])}const l=(Math.atan2(e,t)/(2*Math.PI)+1)%1*i.naz,h=Math.floor(l)%i.naz,c=(h+1)%i.naz,f=l-Math.floor(l),u=(d,g)=>i.dm[d*i.naz+g]/10;return(u(a,h)*(1-f)+u(a,c)*f)*(1-o)+(u(a+1,h)*(1-f)+u(a+1,c)*f)*o}const Vo=i=>i*i/(2*6371e3)*.87;function Et(i,e,t){const n=i.ground,s=(e-n.x0)/n.cell,r=(t-n.y0)/n.cell,a=i.far?VM(i.far,e,t):0;if(s<0||r<0||s>=n.w-1||r>=n.h-1)return a;const o=Math.floor(s),l=Math.floor(r),h=s-o,c=r-l,f=(g,b)=>n.dm[b*n.w+g]/10,u=(f(o,l)*(1-h)+f(o+1,l)*h)*(1-c)+(f(o,l+1)*(1-h)+f(o+1,l+1)*h)*c,d=Math.min(s,r,n.w-1-s,n.h-1-r)/5;return d>=1?u:a+(u-a)*d*d*(3-2*d)}const Wo=-.9,hs={apron:-.7,taxi:-.6,road:-.5,paint:-.4};function _o(i,e){if(i.renderOrder=e,e>Wo)for(const t of[].concat(i.material??[]))t.depthTest=!1;return i}function WM(i){if(i.graded)return;i.graded=!0;const e=i.ground,t=e.dm.slice(),n=(c,f)=>t[f*e.w+c]/10,s=(c,f)=>{const u=Math.min(Math.max((c-e.x0)/e.cell,0),e.w-1.001),d=Math.min(Math.max((f-e.y0)/e.cell,0),e.h-1.001),g=Math.floor(u),b=Math.floor(d),m=u-g,p=d-b;return(n(g,b)*(1-m)+n(g+1,b)*m)*(1-p)+(n(g,b+1)*(1-m)+n(g+1,b+1)*m)*p},r=new Float64Array(e.w*e.h).fill(1/0),a=new Float64Array(e.w*e.h),o=new Float64Array(e.w*e.h),l=12,h=12;for(const c of[...i.roads,...i.routes]){const f=mm(c.pts,3),u=f.map(([x,_])=>s(x,_)),d=[0];for(let x=1;x<f.length;x++)d.push(d[x-1]+Math.hypot(f[x][0]-f[x-1][0],f[x][1]-f[x-1][1]));const g=u.map((x,_)=>{let S=0,M=0;for(let A=_;A>=0&&d[_]-d[A]<=h;A--)S+=u[A],M++;for(let A=_+1;A<f.length&&d[A]-d[_]<=h;A++)S+=u[A],M++;return S/M}),b=dm(c)/2+e.cell,m=b+l,p=f.map(([x,_],S)=>{const M=f[Math.max(0,S-1)],A=f[Math.min(f.length-1,S+1)],E=Math.hypot(A[0]-M[0],A[1]-M[1])||1,w=-(A[1]-M[1])/E*(b+l/2),y=(A[0]-M[0])/E*(b+l/2),C=Math.max(0,Math.min(1,((s(x+w,_+y)+s(x-w,_-y))/2-g[S]-1.5)/1.5));return C*C*(3-2*C)}),v=p.map((x,_)=>{let S=0;for(let M=0;M<f.length;M++)Math.abs(d[M]-d[_])<=h&&(S=Math.max(S,p[M]));return S});for(let x=1;x<f.length;x++){const[_,S]=f[x-1],[M,A]=f[x],E=M-_,w=A-S,y=E*E+w*w||1,C=Math.max(0,Math.floor((Math.min(_,M)-m-e.x0)/e.cell)),F=Math.min(e.w-1,Math.ceil((Math.max(_,M)+m-e.x0)/e.cell)),U=Math.max(0,Math.floor((Math.min(S,A)-m-e.y0)/e.cell)),B=Math.min(e.h-1,Math.ceil((Math.max(S,A)+m-e.y0)/e.cell));for(let k=U;k<=B;k++)for(let I=C;I<=F;I++){const G=e.x0+I*e.cell,N=e.y0+k*e.cell,Q=Math.max(0,Math.min(1,((G-_)*E+(N-S)*w)/y)),re=Math.hypot(G-_-E*Q,N-S-w*Q),ee=k*e.w+I;re>=m||re-b>=r[ee]||(r[ee]=re-b,a[ee]=g[x-1]+(g[x]-g[x-1])*Q,o[ee]=v[x-1]+(v[x]-v[x-1])*Q)}}}for(let c=0;c<e.dm.length;c++)if(r[c]<l&&o[c]>0){const f=Math.max(0,r[c])/l,u=f*f*(3-2*f);e.dm[c]=t[c]-o[c]*Math.max(0,t[c]-(a[c]*(1-u)+t[c]/10*u)*10)}}const Eh=(i,e,t,n=0)=>new L(e,Et(i,e,t)+n,-t);function xi(i,e,t,n,s=0,r=6){const a=[],o=[],l=[],h=mm(e,r);for(let f=0;f<h.length;f++){const u=h[Math.max(0,f-1)],d=h[Math.min(h.length-1,f+1)];let g=d[0]-u[0],b=d[1]-u[1];const m=Math.hypot(g,b)||1;g/=m,b/=m;let p=1;if(f>0&&f<h.length-1){const M=h[f][0]-u[0],A=h[f][1]-u[1],E=d[0]-h[f][0],w=d[1]-h[f][1],y=Math.hypot(M,A)||1,C=Math.hypot(E,w)||1,F=Math.acos(Math.max(-1,Math.min(1,(M*E+A*w)/y/C)))/2;p=Math.min(2,1/Math.max(Math.cos(F),.5))}const[v,x]=h[f],_=-b*s,S=g*s;for(const M of[1,-1]){const A=Eh(i,v+_-b*t/2*p*M,x+S+g*t/2*p*M,n);a.push(A.x,A.y,A.z),l.push(t/2*M,t)}if(f>0){const M=f*2;o.push(M-2,M-1,M,M-1,M+1,M)}}const c=new Qe;return c.setAttribute("position",new He(a,3)),c.setIndex(o),c.computeVertexNormals(),c.setAttribute("across",new He(l,2)),c}const dm=i=>i.w??(i.oneway?3.5*Math.max(1,i.lanes):3.5*Math.max(2,i.lanes))+1;function jM(i){const n=Math.cos(3*Math.PI/180),s=Math.cos(6*Math.PI/180),r=64,a=[],o=new Map;for(const v of i.buildings){if(v.kind!=="terminal")continue;const x=v.ring,_=x.length;let S=0;for(let M=0;M<_;M++)S+=x[M][0]*x[(M+1)%_][1]-x[(M+1)%_][0]*x[M][1];o.set(v,{at:new Array(_).fill(0),to:new Array(_).fill(0),run:new Array(_).fill(0),foot:x.map(([M,A])=>Et(i,M,A))});for(let M=0;M<_;M++){const A=S<0,E=A?x[(M+1)%_]:x[M],w=A?x[M]:x[(M+1)%_],y=Math.hypot(w[0]-E[0],w[1]-E[1]);y>.2&&a.push({b:v,i:M,a:E,c:w,u:[(w[0]-E[0])/y,(w[1]-E[1])/y],len:y,flip:A})}}const l=(v,x)=>v[0]*x[0]+v[1]*x[1],h=(v,x)=>[v[0]-x[0],v[1]-x[1]],c=v=>{const x=Math.max(1.5,.5),_=[];for(let S=Math.floor((Math.min(v.a[0],v.c[0])-x)/r);S<=Math.floor((Math.max(v.a[0],v.c[0])+x)/r);S++)for(let M=Math.floor((Math.min(v.a[1],v.c[1])-x)/r);M<=Math.floor((Math.max(v.a[1],v.c[1])+x)/r);M++)_.push(S+","+M);return _},f=new Map;a.forEach((v,x)=>{for(const _ of c(v)){const S=f.get(_);S?S.push(x):f.set(_,[x])}});const u=(v,x)=>{const _=[-v.u[1],v.u[0]];if(l(v.u,x.u)<=n||Math.abs(l(h(x.a,v.a),_))>=1.5||Math.abs(l(h(x.c,v.a),_))>=1.5)return null;const S=Math.max(l(h(x.a,v.a),v.u),0),M=Math.min(l(h(x.c,v.a),v.u),v.len);return M>S-.5?[v.a[0]+v.u[0]*(S+M)/2,v.a[1]+v.u[1]*(S+M)/2]:null},d=[],g=new Array(a.length).fill(-1),b=(v,x)=>{const _=d[g[v]];return _.from+l(h(x,_.at),_.u)},m=[],p=v=>{const x=[v];for(;x.length;){const _=x.pop();for(const S of c(a[_]))for(const M of f.get(S)??[]){if(g[M]>=0)continue;const A=u(a[_],a[M])??u(a[M],a[_]);A&&(l(a[M].u,d[g[_]].u)>s?(g[M]=g[_],x.push(M)):m.push([M,_,A]))}}};for(const v of a.map((x,_)=>_).sort((x,_)=>a[_].len-a[x].len))if(!(g[v]>=0))for(d.push({from:0,at:[0,0],u:a[v].u}),g[v]=d.length-1,p(v);m.length;){const[x,_,S]=m.shift();g[x]>=0||(d.push({from:b(_,S),at:S,u:a[x].u}),g[x]=d.length-1,p(x))}return a.forEach((v,x)=>{const _=o.get(v.b),S=b(x,v.a),M=b(x,v.c);_.at[v.i]=v.flip?M:S,_.to[v.i]=v.flip?S:M,_.run[v.i]=g[x]}),o}function XM(i,e,t,n,s=-1,r){let a=0;for(let S=0;S<i.length;S++){const[M,A]=i[S],[E,w]=i[(S+1)%i.length];a+=M*w-E*A}const o=a>0,l=[],h=[];for(let S=0;S<i.length;S++){const[M,A]=i[S],[E,w]=i[(S+1)%i.length],y=Math.hypot(E-M,w-A);if(y<.01)continue;const C=(w-A)/y*(o?1:-1),F=-(E-M)/y*(o?1:-1);if(n((M+E)/2+C*.3,(A+w)/2+F*.3,i[S],i[(S+1)%i.length]))continue;const U=[M,e,-A],B=[E,e,-w],k=[E,e+t,-w],I=[M,e+t,-A];o?l.push(...U,...B,...k,...U,...k,...I):l.push(...U,...k,...B,...U,...I,...k);const G=S===s?1:0;if(r){const N=(S+1)%i.length,Q=[r.at[S],r.foot[S],r.run[S]],re=[r.to[S],r.foot[N],r.run[S]];for(const ee of o?[Q,re,re,Q,re,Q]:[Q,re,re,Q,Q,re])h.push(...ee)}else for(const N of o?[0,y,y,0,y,0]:[0,y,y,0,0,y])h.push(N,y,G)}const c=new _r(new ei(i.map(([S,M])=>new se(S,M)))).rotateX(-Math.PI/2).translate(0,e+t,0),f=(c.index?c.toNonIndexed():c).getAttribute("position");let u=0,d=0;for(let S=0;S<i.length;S++){const[M,A]=i[S],[E,w]=i[(S+1)%i.length],y=Math.hypot(E-M,w-A);y>d&&(d=y,u=S)}const[g,b]=i[u],[m,p]=i[(u+1)%i.length],v=Math.atan2(p-b,m-g),x=-Math.sin(v)*g+Math.cos(v)*b;for(let S=0;S<f.count;S++)l.push(f.getX(S),f.getY(S),f.getZ(S)),h.push(v,x,-1);const _=new Qe;return _.setAttribute("position",new He(l,3)),_.computeVertexNormals(),_.setAttribute("bldW",new He(h,3)),_}const qM=i=>i.rgb[0]>.8&&i.rgb[2]<.4,pm=23;function YM(i,e){const t=(i.index?i.toNonIndexed():i).getAttribute("position"),n=[],s=[];for(let a=0;a<t.count;a+=3)s.push([0,1,2].flatMap(o=>[t.getX(a+o),t.getY(a+o),t.getZ(a+o)]));for(;s.length;){const a=s.pop(),o=[a.slice(0,3),a.slice(3,6),a.slice(6,9)],l=[0,1,2].map(g=>Math.hypot(o[g][0]-o[(g+1)%3][0],o[g][2]-o[(g+1)%3][2])),h=l.indexOf(Math.max(...l));if(l[h]<=e){n.push(...a);continue}const c=o[h],f=o[(h+1)%3],u=o[(h+2)%3],d=[(c[0]+f[0])/2,(c[1]+f[1])/2,(c[2]+f[2])/2];s.push([...c,...d,...u],[...d,...f,...u])}const r=new Qe;return r.setAttribute("position",new He(n,3)),r}function KM(i,e){const t=[];for(const r of i.runways)t.push([r.pts[0][0],r.pts[0][1],r.pts[1][0],r.pts[1][1],r.w/2+e]);for(const r of i.paths)if(r.rgb[0]<.8)for(let a=1;a<r.pts.length;a++)t.push([r.pts[a-1][0],r.pts[a-1][1],r.pts[a][0],r.pts[a][1],r.w/2+e]);for(const r of i.paths)if(qM(r))for(let a=1;a<r.pts.length;a++)t.push([r.pts[a-1][0],r.pts[a-1][1],r.pts[a][0],r.pts[a][1],pm/2+e]);const n=i.areas.filter(r=>!(r.rgb[1]-r.rgb[0]>.03)).map(r=>r.ring),s=(r,a,o)=>{let l=!1;for(let h=0,c=o.length-1;h<o.length;c=h++)o[h][1]>a!=o[c][1]>a&&r<(o[c][0]-o[h][0])*(a-o[h][1])/(o[c][1]-o[h][1])+o[h][0]&&(l=!l);return l};return(r,a)=>{for(const[o,l,h,c,f]of t){const u=h-o,d=c-l,g=u*u+d*d||1,b=Math.max(0,Math.min(1,((r-o)*u+(a-l)*d)/g));if(Math.hypot(r-o-u*b,a-l-d*b)<f)return!0}return n.some(o=>s(r,a,o))}}function mm(i,e){const t=[i[0]];for(let n=1;n<i.length;n++){const[s,r]=i[n-1],[a,o]=i[n],l=Math.max(1,Math.ceil(Math.hypot(a-s,o-r)/e));for(let h=1;h<=l;h++)t.push([s+(a-s)*h/l,r+(o-r)*h/l])}return t}function $s(i,e,t,n,s,r,a,o){const l=Math.hypot(t[0]-e[0],t[1]-e[1]),h=(t[0]-e[0])/l,c=(t[1]-e[1])/l,f=u=>[e[0]+h*u-c*s,e[1]+c*u+h*s];return xi(i,[f(n),f(n+r)],a,o)}const $n=i=>i.length?ti(i.map(e=>e.index?e.toNonIndexed():e)):new Qe;function $M(i){WM(i);const e=new Tt,t=[],n=[],s=[],r=new Ae(.53,.45,.3).lerp(new Ae(.36,.42,.25),sd.grass);vi("grass",r);const a=vi("grass",r,{polygonOffset:!0,polygonOffsetFactor:6,polygonOffsetUnits:6}),o=vi("concrete",new Ae(.66,.66,.63),{roughness:.62}),l=vi("asphalt",new Ae(.2,.2,.21)),h=vi("paint",new Ae(.9,.7,.15),{polygonOffset:!0,polygonOffsetFactor:-2}),c=vi("paint",new Ae(.93,.93,.9),{polygonOffset:!0,polygonOffsetFactor:-2}),f=[...i.runways].sort((z,de)=>Math.hypot(de.pts[1][0]-de.pts[0][0],de.pts[1][1]-de.pts[0][1])-Math.hypot(z.pts[1][0]-z.pts[0][0],z.pts[1][1]-z.pts[0][1]))[0];f&&($i.slabAngle.value=Math.atan2(f.pts[1][1]-f.pts[0][1],f.pts[1][0]-f.pts[0][0]));const u=i.ground,d=u.cell,g=u.x0+d,b=u.x0+(u.w-1)*u.cell-d,m=u.y0+d,p=u.y0+(u.h-1)*u.cell-d;let v;if(i.far){const z=i.far,de=[...z.r,4e4],Me=[],ze=[],Be=[];de.forEach((Ye,R)=>{for(let H=0;H<z.naz;H++){const j=H/z.naz*2*Math.PI,q=Ye*Math.sin(j),W=Ye*Math.cos(j),ue=q>g&&q<b&&W>m&&W<p;Be.push(ue);const ge=(R<z.r.length?z.dm[R*z.naz+H]/10:z.dm[(z.r.length-1)*z.naz+H]/10)-Vo(Ye)-(ue?1:.05);Me.push(q,ge,-W)}});for(let Ye=0;Ye+1<de.length;Ye++)for(let R=0;R<z.naz;R++){const H=Ye*z.naz+R,j=Ye*z.naz+(R+1)%z.naz,q=H+z.naz,W=j+z.naz;Be[H]&&Be[j]&&Be[q]||ze.push(H,j,q),Be[j]&&Be[q]&&Be[W]||ze.push(j,W,q)}const $e=new Qe;$e.setAttribute("position",new He(Me,3)),$e.setIndex(ze),$e.computeVertexNormals(),v=new Ke($e,a)}else{const z=new ei;z.absarc(0,0,4e4,0,Math.PI*2,!1),z.holes.push(new Mh([new se(g,m),new se(g,p),new se(b,p),new se(b,m)])),v=new Ke(new _r(z,64).rotateX(-Math.PI/2),a),v.position.y=-.3}v.receiveShadow=!0,e.add(_o(v,Wo));const x=i.ground,_=new ii((x.w-1)*x.cell,(x.h-1)*x.cell,x.w-1,x.h-1);_.rotateX(-Math.PI/2);const S=_.attributes.position,M=KM(i,x.cell);for(let z=0;z<S.count;z++){const de=S.getX(z)+x.x0+(x.w-1)*x.cell/2,Me=S.getZ(z)-x.y0-(x.h-1)*x.cell/2;S.setXYZ(z,de,Et(i,de,-Me)-(M(de,-Me)?.6:.05),Me)}_.computeVertexNormals();const A=new Ke(_,a);A.receiveShadow=!0,e.add(_o(A,Wo));const E=[],w=[];for(const z of i.areas){const de=new _r(new ei(z.ring.map(([$e,Ye])=>new se($e,Ye)))).rotateX(-Math.PI/2),Me=YM(de,z.rgb[1]-z.rgb[0]>.03?16:8),ze=Me.attributes.position,Be=z.rgb[1]-z.rgb[0]>.03;for(let $e=0;$e<ze.count;$e++)ze.setY($e,Et(i,ze.getX($e),-ze.getZ($e))+(Be?.01:.08));Me.computeVertexNormals(),(z.rgb[1]-z.rgb[0]>.03?w:E).push(Me)}const y=vi("grass",r,{polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3});for(const[z,de]of[[E,o],[w,y]]){const Me=new Ke($n(z),de);if(Me.receiveShadow=!0,e.add(_o(Me,de===o?hs.apron:Wo)),de===o){const ze=Me.geometry.getAttribute("normal");for(let Be=0;Be<ze.count;Be++)ze.setXYZ(Be,0,1,0)}}const C=[],F=[],U=[],B=[];for(const z of i.paths){const de=z.rgb[0]>.8&&z.rgb[2]<.4,Me=z.rgb[0]>.9&&z.rgb[2]>.8,ze=Me?z.pts:DM(z.pts);de?(F.push(xi(i,ze,Math.max(.3,z.w),.12)),C.push(xi(i,ze,pm,.055))):Me?U.push(xi(i,ze,Math.max(.3,z.w),.12)):(C.push(xi(i,z.pts,z.w,.06)),C.push(xi(i,ze,z.w,.06)))}const k=[];for(const z of[...i.roads,...i.routes])(z.traced?k:B).push(xi(i,z.pts,dm(z),.3,0,3));for(const z of i.footpaths??[])z.pts.some(([de,Me])=>Math.hypot(de,Me)<250)&&B.push(xi(i,z.pts,z.w,.3,0,3));const I=[],G=[];for(const z of i.runways){const[de,Me]=z.pts,ze=Math.hypot(Me[0]-de[0],Me[1]-de[1]),Be=z.w;I.push(xi(i,z.pts,Be,.1));for(const $e of[[de,Me],[Me,de]]){const[Ye,R]=$e;G.push($s(i,Ye,R,250,0,700,Be*.45,.11));for(let H=0;H<8;H++)for(const j of[1,-1])U.push($s(i,Ye,R,6,j*(3+H*3.4),45,1.8,.13));for(const H of[1,-1])U.push($s(i,Ye,R,400,H*9.5,50,9,.13));for(const H of[150,300,550,700])for(const j of[1,-1])for(let q=0;q<(H<400?3:2);q++)U.push($s(i,Ye,R,H,j*(6+q*2.6),22.5,1.8,.13))}for(const $e of[1,-1])U.push($s(i,de,Me,0,$e*(Be/2-1.5),ze,.9,.13));for(let $e=70;$e<ze-70;$e+=60)U.push($s(i,de,Me,$e,0,36,.9,.13))}const N=(z,de,Me)=>{const ze=new Ke($n(z),de);return ze.receiveShadow=!0,e.add(Me==null?ze:_o(ze,Me)),ze},Q=z=>{const de=z.geometry.getAttribute("normal");for(let Me=0;Me<de.count;Me++)de.setXYZ(Me,0,1,0);de.needsUpdate=!0};Q(N(C,o,hs.taxi)),Q(N(I,o,hs.taxi)),N(B,l,hs.road),k.length&&N(k,o,hs.road),N(F,h,hs.paint),N(U,c,hs.paint),N(G,vi("rubber",new Ae(.12,.12,.12),{transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));const re={terminal:1,hangar:2,garage:3,office:4,firehouse:5,canopy:6},ee={1:[.8,.81,.83],2:[.78,.79,.8],3:[.67,.67,.65],4:[.77,.75,.71],5:[.32,.32,.31],6:[.75,.76,.78]},V=[[.78,.77,.74],[.7,.72,.74],[.82,.8,.75],[.64,.66,.68]],Z=[],X=[],ie=i.buildings.map(z=>[Math.min(...z.ring.map(de=>de[0])),Math.max(...z.ring.map(de=>de[0])),Math.min(...z.ring.map(de=>de[1])),Math.max(...z.ring.map(de=>de[1]))]),Y=(z,de,Me)=>i.buildings.some((ze,Be)=>{if(ze===Me||ze.h<Me.h-.3)return!1;const[$e,Ye,R,H]=ie[Be];if(z<$e||z>Ye||de<R||de>H)return!1;let j=!1;const q=ze.ring;for(let W=0,ue=q.length-1;W<q.length;ue=W++)q[W][1]>de!=q[ue][1]>de&&z<(q[ue][0]-q[W][0])*(de-q[W][1])/(q[ue][1]-q[W][1])+q[W][0]&&(j=!j);return j}),J=i.buildings.flatMap((z,de)=>z.ring.map((Me,ze)=>({a:Me,b:z.ring[(ze+1)%z.ring.length],h:z.h,bi:de}))),te=new Map(i.buildings.map((z,de)=>[z,de])),ae=(z,de,Me)=>{const ze=te.get(Me),Be=Math.hypot(de[0]-z[0],de[1]-z[1]);if(Be<.5)return!1;const $e=(de[0]-z[0])/Be,Ye=(de[1]-z[1])/Be,R=(z[0]+de[0])/2,H=(z[1]+de[1])/2;return J.some(j=>{if(j.bi===ze||j.h<Me.h||j.h===Me.h&&j.bi>ze)return!1;const q=Math.hypot(j.b[0]-j.a[0],j.b[1]-j.a[1]);if(q<.5)return!1;const W=(j.b[0]-j.a[0])/q,ue=(j.b[1]-j.a[1])/q;if(Math.abs($e*ue-Ye*W)>.03)return!1;const ge=(R-j.a[0])*W+(H-j.a[1])*ue;return Math.abs(-(R-j.a[0])*ue+(H-j.a[1])*W)<.3&&ge>-.5&&ge<q+.5})},be=jM(i);i.buildings.forEach(z=>{const de=re[z.kind??""]??0,Me=Math.min(...z.ring.map(([ue,ge])=>Et(i,ue,ge))),[ze,Be]=z.ring.reduce((ue,ge)=>[ue[0]+ge[0]/z.ring.length,ue[1]+ge[1]/z.ring.length],[0,0]),$e=lr(Math.abs(Math.round(ze*7+Be*13))+11),Ye=de?ee[de]:V[Math.floor($e()*V.length)],R=1+($e()*2-1)*.04,H=new Ae().setRGB(Ye[0]*R,Ye[1]*R,Ye[2]*R,pt);let j=-1;if(de===2||de===5){let ue=0;for(let lt=0;lt<z.ring.length;lt++){const[ut,Xt]=z.ring[lt],[gt,We]=z.ring[(lt+1)%z.ring.length],dn=Math.hypot(gt-ut,We-Xt),bt=(ut+gt)/2,an=(Xt+We)/2,ci=Math.hypot(bt,an);if(dn<.2||ci===0)continue;let qt=(We-Xt)/dn,Yn=-(gt-ut)/dn;(bt-ze)*qt+(an-Be)*Yn<0&&(qt=-qt,Yn=-Yn);const At=dn*Math.max(-(qt*bt+Yn*an)/ci,0);At>ue&&(ue=At,j=lt)}const[ge,Ce]=z.ring[j]??[0,0],[Fe,je]=z.ring[(j+1)%z.ring.length]??[0,0],Xe=Math.hypot(Fe-ge,je-Ce);let Oe=(je-Ce)/Xe,ot=-(Fe-ge)/Xe;if(((ge+Fe)/2-ze)*Oe+((Ce+je)/2-Be)*ot<0&&(Oe=-Oe,ot=-ot),de===2&&j>=0&&Xe>25)for(let lt=0;lt<=Math.floor(.8*Xe/12);lt++){const ut=.1+Math.min(lt*12,.8*Xe)/Xe;X.push(ge+(Fe-ge)*ut+Oe*.5,Me+z.h*.72,-(Ce+(je-Ce)*ut+ot*.5))}}const q=new ei(z.ring.map(([ue,ge])=>new se(ue,ge))),W=[];if(de===6){W.push(new Ua(q,{depth:.4,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,Me+z.h-.4,0));for(const[ue,ge]of z.ring)W.push(new ln(.3,z.h-.4,.3).translate(ue,Me+(z.h-.4)/2,-ge))}else W.push(XM(z.ring,Me,z.h,(ue,ge,Ce,Fe)=>Y(ue,ge,z)||ae(Ce,Fe,z),j,be.get(z)));for(const ue of W){const ge=ue.index?ue.toNonIndexed():ue,Ce=ge.attributes.position.count,Fe=[],je=[];for(let Xe=0;Xe<Ce;Xe++)Fe.push(H.r,H.g,H.b),je.push(Me,Me+z.h,de,z.plain?1:0);ge.setAttribute("color",new He(Fe,3)),ge.setAttribute("bldA",new He(je,4)),ge.getAttribute("bldW")||ge.setAttribute("bldW",new He(new Array(Ce*3).fill(0),3)),ge.deleteAttribute("uv"),Z.push(ge)}});const Se=new Ke($n(Z),fm());Se.castShadow=Se.receiveShadow=!0,e.add(Se),n.push(Se);const $=[],oe=[];for(const z of i.bridges??[]){for(let j=1;j<z.pts.length;j++){const[q,W]=z.pts[j-1],[ue,ge]=z.pts[j],Ce=Math.hypot(ue-q,ge-W);if(Ce<.5)continue;const Fe=Math.atan2(ge-W,ue-q),je=(q+ue)/2,Xe=(W+ge)/2,Oe=Et(i,je,Xe);$.push(new ln(Ce,2.9,2.8).rotateY(Fe).translate(je,Oe+3.6+1.45,-Xe)),oe.push(new ln(Ce*.96,.9,3).rotateY(Fe).translate(je,Oe+3.6+1.7,-Xe))}const[de,Me]=z.pts[z.pts.length-1],[ze,Be]=z.pts[Math.max(0,z.pts.length-2)],$e=Math.hypot(de-ze,Me-Be)||1,Ye=de-(de-ze)/$e*5,R=Me-(Me-Be)/$e*5,H=Et(i,Ye,R);$.push(new ln(.9,3.6,.9).translate(Ye,H+1.8,-R))}const D=new xt({color:new Ae().setRGB(.62,.64,.66,pt),roughness:.55,metalness:.3}),Re=new Ke($n($),D);Re.castShadow=Re.receiveShadow=!0,e.add(Re),n.push(Re);const pe=new xt({color:new Ae().setRGB(.3,.34,.4,pt),roughness:.08,metalness:0,emissive:new Ae(1,.85,.6),emissiveIntensity:0});pe.userData.nightGlow=.35,e.add(new Ke($n(oe),pe)),s.push(pe);for(const z of i.barriers??[]){const de=new Ke(JM(i,z.pts,z.h),new xt({color:10132896,metalness:.6,roughness:.5,alphaMap:ZM(),transparent:!0,side:nn,depthWrite:!1}));de.name="fence",e.add(de)}const xe=sd,_e=1-xe.leaf,Ge=[.72,.5,.25].map(z=>new xt({vertexColors:!0,roughness:.95,alphaHash:_e>.02,opacity:1-z*_e})),we=new xt({vertexColors:!0,roughness:.95}),P=new xt({vertexColors:!0,roughness:.95}),T=[[.85,.62,.12],[.86,.42,.1],[.72,.2,.1],[.55,.38,.16],[.78,.7,.2]],K=[.24,.2,.17],ce=600,me=z=>Math.hypot(z.x,z.y)<90?0:Math.hypot(z.x,z.y)<ce?1:2,le=z=>i.trees[z].conifer===!0,ke=[0,1,2].map(z=>{const de=z<2?2:0;return{wood:e1(de),crown:t1(de),spruce:n1(de)}}),Te=[0,1,2].map(z=>({wood:0,spruce:0,n:0})),Pe=z=>!!i.farTrees&&me(z)===2;i.trees.forEach((z,de)=>{if(Pe(z))return;const Me=Te[me(z)];le(de)?Me.spruce++:Me.wood++});const rt=[0,1,2].map(z=>({wood:new Zn(ke[z].wood,we,Math.max(1,Te[z].wood)),crown:new Zn(ke[z].crown,Ge[z],Math.max(1,Te[z].wood)),spruce:new Zn(ke[z].spruce,P,Math.max(1,Te[z].spruce)),iw:0,is:0})),ve=new Je,De=new gn,Ve=new Ae,Ze=lr(7),Ne=new Ae,it=new Ae,he=new Ae(...K);i.trees.forEach((z,de)=>{if(Pe(z))return;const Me=Et(i,z.x,z.y)-Vo(Math.hypot(z.x,z.y)),ze=z.h/10,Be=rt[me(z)];De.setFromAxisAngle(new L(0,1,0),Ze()*Math.PI*2);const $e=Ze(),Ye=Ze(),R=Ze();if(le(de)){ve.compose(new L(z.x,Me,-z.y),De,new L(ze*.9,ze,ze*.9)),Ve.setRGB(.85+.25*$e,.9+.2*Ye,.85+.2*$e),Be.spruce.setMatrixAt(Be.is,ve),Be.spruce.setColorAt(Be.is++,Ve);return}ve.compose(new L(z.x,Me,-z.y),De,new L(ze*(z.crownM/z.h)*1.6,ze,ze*(z.crownM/z.h)*1.6)),Ne.setRGB((.28+.06*$e)*(1+.25*xe.fresh),(.42+.08*Ye)*(1+.3*xe.fresh),.17+.05*$e);const H=T[Math.floor(R*T.length)];it.setRGB(H[0]*(.85+.3*$e),H[1]*(.85+.3*Ye),H[2]),Ve.copy(Ne).lerp(it,xe.autumn*(.7+.3*Ye)).lerp(he,_e),Be.crown.setMatrixAt(Be.iw,ve),Be.crown.setColorAt(Be.iw,Ve),Ve.setRGB(.9+.2*$e,.9+.2*$e,.9+.2*$e),Be.wood.setMatrixAt(Be.iw,ve),Be.wood.setColorAt(Be.iw++,Ve)});const Ue=new Tt;if(rt.forEach((z,de)=>{z.wood.count=z.crown.count=z.iw,z.spruce.count=z.is;for(const Me of[z.wood,z.crown,z.spruce])Me.receiveShadow=!0,Me.castShadow=de<2&&!(Me===z.crown&&_e>.5),Me.userData.minorCaster=Me.castShadow,(de===0?Ue:e).add(Me),Me.castShadow&&n.push(Me)}),e.add(Ue),i.farTrees?.length){const z=[yo(11),yo(23),yo(37),yo(53)],de=new ii(1,1).translate(0,.5,0),Me=de.attributes.normal;for(let Ye=0;Ye<Me.count;Ye++)Me.setXYZ(Ye,0,.6,.8);const ze=z.map(Ye=>new xt({map:Ye,vertexColors:!1,roughness:1,side:nn,alphaTest:_e>.02?0:.5,alphaHash:_e>.02,transparent:!1,opacity:1-.25*_e})),Be=36,$e=Array.from({length:Be},()=>[[],[],[],[]]);i.farTrees.forEach((Ye,R)=>{const H=Math.floor((Math.atan2(Ye[0],Ye[1])/(2*Math.PI)+1)%1*Be)%Be;$e[H][R%4].push(Ye)}),$e.forEach((Ye,R)=>Ye.forEach((H,j)=>{if(!H.length)return;const q=new Zn(de,ze[j],H.length),W=lr(31+j+4*R);H.forEach(([ue,ge,Ce,Fe],je)=>{const Xe=W(),Oe=W(),ot=W(),lt=Et(i,ue,ge)-Vo(Math.hypot(ue,ge));De.setFromAxisAngle(new L(0,1,0),Math.atan2(-ue,ge)),ve.compose(new L(ue,lt,-ge),De,new L(Fe*1.25,Ce,1)),Ne.setRGB((.28+.06*Xe)*(1+.25*xe.fresh),(.42+.08*Oe)*(1+.3*xe.fresh),.17+.05*Xe);const ut=T[Math.floor(ot*T.length)];it.setRGB(ut[0]*(.85+.3*Xe),ut[1]*(.85+.3*Oe),ut[2]),Ve.copy(Ne).lerp(it,xe.autumn*(.7+.3*Oe)).lerp(he,_e).multiplyScalar(.9+.2*ot),q.setMatrixAt(je,ve),q.setColorAt(je,Ve)}),q.computeBoundingSphere(),q.name="woods",e.add(q)}))}const O=$n([new rn(.09,.12,1,6).translate(0,.5,0)]),ye=new Zn(O,new xt({color:9079950,metalness:.7,roughness:.4}),i.lamps.length),ne=ni(),fe=[];i.lamps.forEach(([z,de,Me],ze)=>{const Be=Et(i,z,de);ve.compose(new L(z,Be,-de),new gn,new L(1,Me,1)),ye.setMatrixAt(ze,ve),fe.push(z,Be+Me,-de)}),ye.castShadow=!0,ye.userData.minorCaster=!0,e.add(ye);const Ee=(z,de,Me,ze=!1)=>{const Be=new An(new Qe().setAttribute("position",new He(z,3)),new Sn({color:de,size:Me,map:ne,sizeAttenuation:ze,transparent:!0,blending:hn,depthWrite:!1}));return t.push(Be),e.add(Be),Be};Ee(fe,16763274,7),Ee(X,16770744,4);const Le=new Ae().setRGB(.95,.33,.15,pt),et=new xt({color:Le,roughness:.85,side:nn,emissive:Le,emissiveIntensity:0}),St=new xt({color:new Ae().setRGB(.86,.45,.3,pt),roughness:.6}),It=new xt({color:new Ae().setRGB(.78,.78,.76,pt),roughness:.9}),mt=new rn(.45,.2,3.7,14,1,!0).translate(0,-1.85,0),zt=[];for(const z of i.furniture??[]){if(z.kind!=="windsock")continue;const de=Et(i,z.x,z.y),Me=Math.max(z.h??6,4),ze=new Ke(new ln(.8,.3,.8),It);ze.position.set(z.x,de+.15,-z.y);const Be=new Ke(new rn(.06,.06,Me,8),St);Be.position.set(z.x,de+Me/2,-z.y);const $e=new Ct;$e.position.set(z.x,de+Me-.25,-z.y);const Ye=new Ke(mt,et);$e.add(Ye);for(const R of[Be,Ye])R.castShadow=!0,R.userData.minorCaster=!0;e.add(ze,Be,$e),zt.push({pivot:$e,phase:z.x})}const jt=new L(0,-1,0),Nn=new L,ts=(z,de,Me,ze)=>{et.emissiveIntensity=.6*ze;for(const Be of zt){const $e=Math.sqrt(Math.min(de/15,1)),Ye=.15+1.35*$e+Math.sin(Me*1.7+Be.phase)*.06*$e,R=((z??0)+180)*Math.PI/180+(z==null?0:Math.sin(Me*1.1)*.07*$e);Nn.set(Math.sin(R)*Math.sin(Ye),-Math.cos(Ye),-Math.cos(R)*Math.sin(Ye)),Be.pivot.quaternion.setFromUnitVectors(jt,Nn)}},qn={1:{c:3104255,size:4,up:.35,pts:[]},2:{c:1965934,size:3,up:.1,pts:[]},3:{c:16770752,size:8,up:24,pts:[]}},Ps=[];for(const z of i.fieldLights){const de=qn[z[2]];if(!de)continue;const Me=Et(i,z[0],z[1]);de.pts.push(z[0],Me+de.up,-z[1]),z[2]===3&&Ps.push(new vc(55,24).rotateX(-Math.PI/2).translate(z[0],Me+.2,-z[1]))}for(const z of Object.values(qn))Ee(z.pts,z.c,z.size);const Ba=ni(),Ur=new Ke($n(Ps.map(QM)),new sn({map:Ba,color:16767392,transparent:!0,opacity:.1,blending:hn,depthWrite:!1}));t.push(Ur),e.add(Ur);const ns=[];for(const z of i.runways){const[de,Me]=z.pts,ze=Math.hypot(Me[0]-de[0],Me[1]-de[1]),Be=(Me[0]-de[0])/ze,$e=(Me[1]-de[1])/ze;for(let Ye=0;Ye<=ze;Ye+=60)for(const R of[1,-1]){const H=de[0]+Be*Ye-$e*R*(z.w/2+1),j=de[1]+$e*Ye+Be*R*(z.w/2+1);ns.push(H,Et(i,H,j)+.4,-j)}}return Ee(ns,16774364,4),{group:e,nightOnly:t,casters:n,nightGlass:s,nearTrees:Ue,aimSocks:ts}}function JM(i,e,t){const n=[],s=[],r=1.6666666666666667;let a=0;for(let l=1;l<e.length;l++){const h=Eh(i,...e[l-1]),c=Eh(i,...e[l]),f=a+h.distanceTo(c);n.push(h.x,h.y,h.z,c.x,c.y,c.z,c.x,c.y+t,c.z,h.x,h.y,h.z,c.x,c.y+t,c.z,h.x,h.y+t,h.z),s.push(a*r,0,f*r,0,f*r,t*r,a*r,0,f*r,t*r,a*r,t*r),a=f}const o=new Qe;return o.setAttribute("position",new He(n,3)),o.setAttribute("uv",new He(s,2)),o.computeVertexNormals(),o}function ZM(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,128,128),e.strokeStyle="#888",e.lineWidth=.8;for(let n=-128;n<=256;n+=16)e.beginPath(),e.moveTo(n,0),e.lineTo(n+128,128),e.stroke(),e.beginPath(),e.moveTo(n,128),e.lineTo(n+128,0),e.stroke();const t=new ri(i);return t.wrapS=t.wrapT=ws,t.anisotropy=8,t}function QM(i){const e=i.attributes.position,t=[];let n=0,s=0;for(let r=0;r<e.count;r++)n+=e.getX(r),s+=e.getZ(r);n/=e.count,s/=e.count;for(let r=0;r<e.count;r++)t.push(.5+(e.getX(r)-n)/110,.5+(e.getZ(r)-s)/110);return i.setAttribute("uv",new He(t,2)),i}function lr(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function yo(i){const n=document.createElement("canvas");n.width=64,n.height=96;const s=n.getContext("2d"),r=lr(i);s.fillStyle="#6a6a6a",s.fillRect(64/2-2.5,96*.5,5,96*.5),s.fillStyle="#ffffff";for(let o=0;o<26;o++){const l=r()*Math.PI*2,h=Math.sqrt(r()),c=64/2+Math.cos(l)*h*64*.3,f=96*.3+Math.sin(l)*h*96*.2,u=64*(.09+.09*r());s.beginPath(),s.arc(c,f,u,0,Math.PI*2),s.fill()}const a=new ri(n);return a.colorSpace=pt,a.anisotropy=4,a}function e1(i=2){const e=lr(5),t=[],n=i>0?6:3,s=new rn(.16,.3,5.2,n+1).translate(0,2.6,0);t.push(s);const r=i>0?7:4;for(let a=0;a<r;a++){const o=a/r*Math.PI*2+e()*.5,l=.55+e()*.35,h=2.6+e()*1.6,c=3.4+e()*1.6,f=new rn(.04,.11,h,n).translate(0,h/2,0).rotateZ(-l).rotateY(o).translate(0,c,0);t.push(f)}i>0&&t.push(new rn(.04,.12,3,n).translate(0,6.6,0));for(const a of t)ic(a,o=>{const l=vt.clamp(o/8,0,1);return[.3-.04*l,.25-.03*l,.2-.02*l]});return $n(t)}function t1(i=2){const e=lr(3),t=[],n=[[0,6.6,0,2.6],[1.3,5.9,.6,1.9],[-1.2,6,-.5,2],[.3,5.6,-1.4,1.8],[-.4,7.6,.6,1.8],[.8,5.3,1.3,1.6]];for(const[s,r,a,o]of n){const l=new pu(o,i),h=l.attributes.position;for(let c=0;c<h.count;c++){const f=1+(e()-.5)*.28;h.setXYZ(c,h.getX(c)*f+s,h.getY(c)*f+r,h.getZ(c)*f+a)}l.computeVertexNormals(),ic(l,c=>{const u=.6+.4*vt.clamp((c-4.2)/4.5,0,1);return[u,u,u]}),t.push(l)}return $n(t)}function n1(i=2){const e=[],t=i>0?9:5,n=new rn(.12,.2,1.6,5).translate(0,.8,0);ic(n,()=>[.28,.22,.17]),e.push(n);const s=i>0?[[1,2.3,4.2],[3,1.8,3.6],[5,1.35,3],[6.9,.9,2.6]]:[[1,2.2,9]];for(const[r,a,o]of s){const l=new xc(a,o,t,1).translate(0,r+o/2,0);ic(l,h=>{const c=vt.clamp((h-r)/o,0,1);return[.1+.04*c,.2+.06*c,.12+.03*c]}),e.push(l)}return $n(e)}function ic(i,e){const t=i.attributes.position,n=[];for(let s=0;s<t.count;s++)n.push(...e(t.getY(s)));i.setAttribute("color",new He(n,3)),i.deleteAttribute("uv")}const Js=.6,rd=.03,i1=.22,s1=.12,r1=.08,ul=1.07,ad=1.5,od=.06,a1=[.75,.85,.9],o1=[.7,.72,.74],cd=[.72,.7,.66],c1=[.93,.92,.88],ld=.35,Mo=(i,e=1)=>new Ae().setRGB(i[0]*e,i[1]*e,i[2]*e,pt);function l1(i){const e=new Tt,t=i.ring,n=t.length,s=i.floorM,r=[t[1][0]-t[0][0],t[1][1]-t[0][1]],a=Math.hypot(...r),o=[r[0]/a,r[1]/a],l=[-o[1],o[0]],h=G=>[(G[0]-t[0][0])*o[0]+(G[1]-t[0][1])*o[1],(G[0]-t[0][0])*l[0]+(G[1]-t[0][1])*l[1]],c=t.map(G=>h(G)[0]),f=t.map(G=>h(G)[1]),u=Math.floor(Math.min(...c)/Js),d=Math.ceil(Math.max(...c)/Js),g=Math.floor(Math.min(...f)/Js),b=Math.ceil(Math.max(...f)/Js),m=64,p=document.createElement("canvas");p.width=(d-u)*m,p.height=(b-g)*m;const v=p.getContext("2d"),x=(i.floor??cd).map(G=>G*(1-s1)),_=G=>`rgb(${G.map(N=>Math.round(255*N)).join(",")})`;for(let G=u;G<d;G++)for(let N=g;N<b;N++){const Q=((Math.imul(G,73856093)^Math.imul(N,19349663))&255)%5;v.fillStyle=_(Q===0?x.map(re=>re+(1-re)*rd):Q===1?x.map(re=>re*(1-rd)):x),v.fillRect((G-u)*m,(b-1-N)*m,m,m)}v.strokeStyle=`rgba(0,0,0,${i1})`,v.lineWidth=1.4;for(let G=0;G<=d-u;G++)v.beginPath(),v.moveTo(G*m,0),v.lineTo(G*m,p.height),v.stroke();for(let G=0;G<=b-g;G++)v.beginPath(),v.moveTo(0,G*m),v.lineTo(p.width,G*m),v.stroke();const S=new ri(p);S.colorSpace=pt,S.anisotropy=8;const M=new ei(t.map(([G,N])=>new se(G,N))),A=new _r(M).rotateX(-Math.PI/2).translate(0,s,0),E=A.getAttribute("position"),w=[];for(let G=0;G<E.count;G++){const[N,Q]=h([E.getX(G),-E.getZ(G)]);w.push((N/Js-u)/(d-u),(Q/Js-g)/(b-g))}A.setAttribute("uv",new He(w,2));const y=new Ke(A,new xt({map:S,roughness:.9}));y.receiveShadow=!0,e.add(y);const C=new Ua(M,{depth:ld,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,s-ld-.01,0),F=new Ke(C,new xt({color:Mo(i.floor??cd,.8),roughness:.9}));F.castShadow=F.receiveShadow=!0,e.add(F);const U=t.map((G,N)=>[G,t[(N+1)%n]]),B=(G,N,Q,re,ee,V=0)=>{const Z=Math.hypot(N[0]-G[0],N[1]-G[1]),X=Math.atan2(N[1]-G[1],N[0]-G[0]),ie=t.reduce((Se,$)=>Se+$[0],0)/n,Y=t.reduce((Se,$)=>Se+$[1],0)/n,J=(G[0]+N[0])/2,te=(G[1]+N[1])/2;let ae=-(N[1]-G[1])/Z,be=(N[0]-G[0])/Z;return(J-ie)*ae+(te-Y)*be<0&&(ae=-ae,be=-be),new ln(Z,re,Q).rotateY(X).translate(J+ae*V,ee+re/2,-(te+be*V))},k=new xt({color:Mo(a1),transparent:!0,opacity:od,roughness:.1,depthWrite:!1,side:nn});if(i.parapetM>0){const G=new Set(i.open??U.map((re,ee)=>ee)),N=U.filter((re,ee)=>G.has(ee)).map(([re,ee])=>B(re,ee,.25,i.parapetM,s,.125)),Q=new Ke(ti(N),new xt({color:Mo(i.wall??c1,1-r1),roughness:.85}));Q.castShadow=Q.receiveShadow=!0,e.add(Q)}else{const G=[],N=[];for(const[ee,V]of U){const Z=Math.hypot(V[0]-ee[0],V[1]-ee[1]);if(!(Z<.2)){N.push(B(ee,V,.02,ul-.06,s,.03)),G.push(B(ee,V,.06,.05,s+ul-.05,.03));for(let X=0;X*ad<Z-.3;X++){const ie=X*ad/Z,Y=[ee[0]+(V[0]-ee[0])*ie,ee[1]+(V[1]-ee[1])*ie];G.push(B(Y,[Y[0]+(V[0]-ee[0])/Z*.05,Y[1]+(V[1]-ee[1])/Z*.05],.05,ul-.05,s,.03))}}}const Q=new Ke(ti(G),new xt({color:Mo(o1),roughness:.35,metalness:.6}));Q.castShadow=!0,e.add(Q);const re=new Ke(ti(N),k);re.renderOrder=3,e.add(re)}return{group:e,update:G=>{k.opacity=od*(1-.5*G)}}}const Th=[{id:"cargo-road",name:"Cargo Road",note:"MSP's own viewing area with downtown on the skyline",file:"/stage_web.json",far:"/far_ground_viewing.bin",farTrees:"/far_trees_viewing.bin"},{id:"deck",name:"Blue Concourse",note:"Terminal 1 observation deck",file:"/stage_web_deck.json",far:"/far_ground_deck.bin",farTrees:"/far_trees_deck.bin"}],h1=i=>{try{return localStorage.getItem(i)}catch{return null}};function u1(i){const e=i.get("spot")??h1("spot"),t=Th.find(n=>n.id===e)??Th[0];try{localStorage.setItem("spot",t.id)}catch{}return t}function f1(i){try{localStorage.setItem("spot",i)}catch{}const e=new URL(location.href);e.searchParams.set("spot",i),location.href=e.toString()}function d1(i){const e=new Uint8Array(i),t=e.length/6,n=new Array(t),s=(r,a)=>{const o=r|a<<8;return o>32767?o-65536:o};for(let r=0;r<t;r++)n[r]=[s(e[r],e[t+r]),s(e[2*t+r],e[3*t+r]),e[4*t+r]*.2,e[5*t+r]*.1];return n}function gm(i,e,t){const n=Math.PI/180,s=t.getTime()/864e5+24405875e-1-2451545,r=(357.529+.98560028*s)*n,o=(280.459+.98564736*s+1.915*Math.sin(r)+.02*Math.sin(2*r))*n,l=(23.439-36e-8*s)*n,h=Math.atan2(Math.cos(l)*Math.sin(o),Math.cos(o)),c=Math.asin(Math.sin(l)*Math.sin(o)),f=(18.697374558+24.06570982441908*s)%24,u=(f*15+e)*n,d=u-h,g=i*n,b=Math.asin(Math.sin(g)*Math.sin(c)+Math.cos(g)*Math.cos(c)*Math.cos(d)),m=Math.atan2(-Math.sin(d),Math.tan(c)*Math.cos(g)-Math.sin(g)*Math.cos(d));return{el:b/n,az:(m/n+360)%360}}const us=[{el:-18,zenith:[.006,.008,.022],horizon:[.05,.045,.06],glow:[0,0,0],sunlight:[0,0,0],cloudLit:[.09,.06,.045],cloudShade:[.025,.022,.03]},{el:-10,zenith:[.012,.018,.05],horizon:[.07,.07,.11],glow:[.08,.05,.07],sunlight:[0,0,0],cloudLit:[.09,.07,.08],cloudShade:[.03,.03,.05]},{el:-5,zenith:[.04,.06,.16],horizon:[.28,.2,.3],glow:[.55,.25,.22],sunlight:[0,0,0],cloudLit:[.5,.22,.25],cloudShade:[.1,.08,.14]},{el:-1,zenith:[.1,.15,.35],horizon:[.75,.42,.3],glow:[1,.45,.2],sunlight:[.6,.25,.1],cloudLit:[1,.45,.3],cloudShade:[.25,.17,.24]},{el:3,zenith:[.14,.24,.5],horizon:[.9,.62,.42],glow:[1,.6,.3],sunlight:[1,.6,.32],cloudLit:[1,.72,.5],cloudShade:[.42,.38,.45]},{el:10,zenith:[.15,.3,.62],horizon:[.72,.74,.76],glow:[1,.85,.6],sunlight:[1,.86,.68],cloudLit:[1,.94,.85],cloudShade:[.55,.58,.64]},{el:30,zenith:[.13,.3,.68],horizon:[.62,.74,.86],glow:[1,.95,.85],sunlight:[1,.97,.92],cloudLit:[1,1,.98],cloudShade:[.62,.66,.72]}];function p1(i){if(i<=us[0].el)return us[0];for(let e=1;e<us.length;e++){const t=us[e-1],n=us[e];if(i<=n.el){const s=(i-t.el)/(n.el-t.el),r=(a,o)=>[a[0]+(o[0]-a[0])*s,a[1]+(o[1]-a[1])*s,a[2]+(o[2]-a[2])*s];return{el:i,zenith:r(t.zenith,n.zenith),horizon:r(t.horizon,n.horizon),glow:r(t.glow,n.glow),sunlight:r(t.sunlight,n.sunlight),cloudLit:r(t.cloudLit,n.cloudLit),cloudShade:r(t.cloudShade,n.cloudShade)}}}return us[us.length-1]}const m1=`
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
}`;function hd(){return new Kt({side:Zt,depthWrite:!1,uniforms:{sunDir:{value:new L(0,1,0)},zenith:{value:new Ae},horizon:{value:new Ae},glow:{value:new Ae},cloudLit:{value:new Ae},cloudShade:{value:new Ae},cityGlow:{value:new Ae},time:{value:0},cover:{value:.42},starsA:{value:0},gloom:{value:0},flash:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:m1})}function g1(i,e,t,n){const s=hd(),r=new Ke(new qi(45e3,48,24),s);r.renderOrder=-2,i.add(r);const a=[],o=(()=>{let y=9;return()=>(y=y*16807%2147483647)/2147483647})();for(let y=0;y<2500;y++){const C=2*Math.PI*o(),F=.06+.94*o(),U=Math.sqrt(1-F*F);a.push(Math.cos(C)*U*3e4,F*3e4,Math.sin(C)*U*3e4)}const l=new An(new Qe().setAttribute("position",new He(a,3)),new Sn({color:16777215,size:1.5,sizeAttenuation:!1,transparent:!0,depthWrite:!1,fog:!1}));l.renderOrder=-1,l.visible=!1,i.add(l);const h=new pM(15659768,5595199,1);i.add(h);const c=new um(16777215,2);c.castShadow=!0,c.shadow.mapSize.set(4096,4096),Object.assign(c.shadow.camera,{left:-2600,right:2600,top:2600,bottom:-2600,near:10,far:8e3}),c.shadow.bias=-4e-4,c.shadow.normalBias=1.5,c.shadow.camera.layers.enable(1),i.add(c,c.target),i.fog=new au(12571622,4e-5);const f=new bh(e),u=new ou,d=hd();u.add(new Ke(new qi(100,48,24),d));const g=new URLSearchParams(location.search).get("gloss")!=="0",b=new sn({side:Zt,fog:!1}),m=new sn({fog:!1}),p=new sn({side:Zt,fog:!1}),v=new Tt;if(g){u.add(new Ke(new qi(99,48,12,0,Math.PI*2,Math.PI/2+Math.PI/180,Math.PI/2),b)),u.add(new Ke(new qi(98,48,2,0,Math.PI*2,Math.PI/2-4*Math.PI/180,5*Math.PI/180),p));const y=(()=>{let C=17;return()=>(C=C*16807%2147483647)/2147483647})();for(let C=0;C<26;C++){const F=y()*Math.PI*2,U=(2+y()*4)*Math.PI/180,B=96,k=new Ke(new qi(.9+y()*.6,8,6),m);k.position.set(Math.cos(F)*Math.cos(U)*B,Math.sin(U)*B,Math.sin(F)*Math.cos(U)*B),v.add(k)}u.add(v)}let x=999,_=null;const S=new L(0,1,0),M=performance.now(),A={cover:.42,gloom:0,visM:2e4},E={cover:.42,gloom:0,visM:2e4};let w=0;return{sunLight:c,weather:A,update(y,C){for(const V of["cover","gloom","visM"])E[V]+=(A[V]-E[V])*.03;const F=gm(t,n,y),U=Math.PI/180,B=p1(F.el),k=new L(Math.sin(F.az*U)*Math.cos(F.el*U),Math.sin(F.el*U),-Math.cos(F.az*U)*Math.cos(F.el*U)),I=1-vt.smoothstep(F.el,-12,-4);for(const V of[s,d]){const Z=V.uniforms;Z.sunDir.value.copy(k),Z.zenith.value.setRGB(...B.zenith),Z.horizon.value.setRGB(...B.horizon),Z.glow.value.setRGB(...B.glow),Z.cloudLit.value.setRGB(...B.cloudLit),Z.cloudShade.value.setRGB(...B.cloudShade),Z.cityGlow.value.setRGB(.055*I,.035*I,.022*I),Z.time.value=(performance.now()-M)/1e3,Z.cover.value=E.cover,Z.gloom.value=E.gloom,Z.flash.value=A.flash??0}r.position.copy(C),l.position.copy(C);const G=vt.clamp((F.el+6)/16,0,1);k.angleTo(S)>.15*Math.PI/180&&S.copy(k);const N=5200/4096,Q=V=>Math.round(V/N)*N,re=new L(Q(C.x),Q(C.y),Q(C.z));if(c.position.copy(re).addScaledVector(S,4e3),c.target.position.copy(re),c.color.setRGB(...B.sunlight),c.intensity=2.6*vt.smoothstep(F.el,-1,4)*(1-.88*E.gloom)*(1-.25*Math.max(E.cover-.5,0)),h.color.setRGB(B.zenith[0]*.5+B.horizon[0]*.5,B.zenith[1]*.5+B.horizon[1]*.5,B.zenith[2]*.5+B.horizon[2]*.5).multiplyScalar(1.6),h.color.add(new Ae(.11,.095,.08).multiplyScalar(I*(g?.5:1))),h.intensity=.9+.5*E.gloom*G+2.5*(A.flash??0),E.gloom>0){const V=(B.horizon[0]*.3+B.horizon[1]*.5+B.horizon[2]*.2)*1.6;h.color.lerp(new Ae(V,V*1.02,V*1.06),E.gloom*.7)}const ee=i.fog;if(ee.color.setRGB(...B.horizon),E.gloom>0){const V=B.horizon[0]*.3+B.horizon[1]*.5+B.horizon[2]*.2;ee.color.lerp(new Ae(V,V*1.01,V*1.04),E.gloom)}return ee.density=4e-5-2e-5*I+Math.max(0,2/Math.max(E.visM,300)-2/15e3),Math.abs(E.gloom-w)>.05&&(x=999),Math.abs(F.el-x)>.5&&(x=F.el,w=E.gloom,g&&(b.color.setRGB(B.horizon[0]*.22+.01,B.horizon[1]*.21+.01,B.horizon[2]*.2+.01),p.color.setRGB(.32*I,.28*I,.24*I),m.color.setRGB(9*I,8*I,6.5*I),v.visible=I>.05),_?.dispose(),_=f.fromScene(u,.02),i.environment=_.texture,i.environmentIntensity=.5+.5*I),G}}}const Bi=35,zi=25;class b1{constructor(e,t=6e3,n=1e4){this.nRain=t,this.nSnow=n,this.drops=new Float32Array(t*3),this.flakes=new Float32Array(n*3),this.seed=new Float32Array(n);const s=()=>Math.random();for(let o=0;o<t;o++)this.drops.set([(s()-.5)*Bi*2,s()*zi,(s()-.5)*Bi*2],o*3);for(let o=0;o<n;o++)this.flakes.set([(s()-.5)*Bi*2,s()*zi,(s()-.5)*Bi*2],o*3),this.seed[o]=s()*100;const r=new Qe().setAttribute("position",new nt(new Float32Array(t*6),3));this.rain=new em(r,new lu({color:10134704,transparent:!0,opacity:.5,depthWrite:!1}));const a=new Qe().setAttribute("position",new nt(new Float32Array(n*3),3));this.snow=new An(a,new Sn({color:16777215,size:.2,map:ni(),transparent:!0,opacity:.9,depthWrite:!1}));for(const o of[this.rain,this.snow])o.frustumCulled=!1,o.visible=!1,e.add(o)}rain;snow;drops;flakes;seed;kind;amount=0;want=0;flashAt=0;nextFlash=0;flash=0;set(e,t,n){this.kind=e,this.want=e?t?.35:n||e==="storm"?1:.65:0}update(e,t,n=270,s=8,r=0){this.amount+=(this.want-this.amount)*Math.min(e*.5,1);const a=this.kind==="snow",o=this.amount>.01;this.rain.visible=o&&!a,this.snow.visible=o&&a;const l=(n+180)*Math.PI/180,h=Math.min(s,30)*.514,c=Math.sin(l)*h,f=-Math.cos(l)*h,u=(b,m,p)=>b-Math.floor((b-(m-p))/(2*p))*2*p;if(this.rain.visible){const b=Math.floor(this.nRain*this.amount),m=this.rain.geometry.getAttribute("position"),p=m.array,v=-9,x=c*.5,_=f*.5,S=.13;for(let M=0;M<b;M++){const A=M*3;let E=this.drops[A]+x*e,w=this.drops[A+1]+v*e,y=this.drops[A+2]+_*e;w<t.y-6&&(w+=zi),E=u(E,t.x,Bi),y=u(y,t.z,Bi),w>t.y+zi-6&&(w-=zi),this.drops[A]=E,this.drops[A+1]=w,this.drops[A+2]=y,p.set([E,w,y,E-x*S,w-v*S,y-_*S],M*6)}m.needsUpdate=!0,this.rain.geometry.setDrawRange(0,b*2),this.rain.material.opacity=(.35+.3*this.amount)*(1-.3*r)}if(this.snow.visible){const b=Math.floor(this.nSnow*this.amount),m=this.snow.geometry.getAttribute("position"),p=m.array,v=performance.now()/1e3;for(let _=0;_<b;_++){const S=_*3,M=this.seed[_];let A=this.flakes[S]+(c*.35+Math.sin(v*.9+M)*.4)*e,E=this.flakes[S+1]-(.9+.4*(M%1))*e,w=this.flakes[S+2]+(f*.35+Math.cos(v*.7+M*1.3)*.4)*e;E<t.y-6&&(E+=zi),A=u(A,t.x,Bi),w=u(w,t.z,Bi),E>t.y+zi-6&&(E-=zi),this.flakes[S]=A,this.flakes[S+1]=E,this.flakes[S+2]=w,p[S]=A,p[S+1]=E,p[S+2]=w}m.needsUpdate=!0,this.snow.geometry.setDrawRange(0,b);const x=.5+.5*r;this.snow.material.color.setRGB(x,x,x*1.02)}const d=performance.now()/1e3;this.kind==="storm"&&this.amount>.5&&(this.nextFlash||(this.nextFlash=d+4+Math.random()*10),d>this.nextFlash&&(this.flashAt=d,this.nextFlash=d+8+Math.random()*22));const g=d-this.flashAt;this.flash=g<.35?g<.06?1:g<.12?.25:g<.2?.8:.8*(1-(g-.2)/.15):0}}const ud=2e4,v1=8,x1=3,_1=3,y1=1,fs=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),fl=i=>i.charAt(0).toLowerCase()+i.slice(1),M1=[[/^Taking off from/,"Took off from",45e3],[/^Pushing back from/,"Pushed back from",18e4],[/^Slowing on/,"Landed on",6e4]];function w1(i,e){for(const[t,n,s]of M1)if(t.test(i)&&e>s)return i.replace(t,n);return i}class S1{constructor(e,t,n,s=()=>!1){this.follow=t,this.here=n,this.ghosts=s,this.el.className="field",this.el.innerHTML='<button class="head" aria-expanded="false"><b>On the field</b><span>MSP</span><i aria-hidden="true">▾</i></button>',this.el.appendChild(this.list),this.el.querySelector(".head").addEventListener("click",()=>{this.open=!this.open,this.el.classList.toggle("open",this.open),this.el.querySelector(".head").setAttribute("aria-expanded",String(this.open))}),this.list.addEventListener("click",r=>{const a=r.target.closest("[data-hex]");a&&!a.classList.contains("gone")&&this.follow(a.dataset.hex)}),e.appendChild(this.el),setInterval(()=>this.render(),1e3)}el=document.createElement("section");list=document.createElement("div");log=[];ahead=[];specials=[];notes=[];ghostBoard={};summonBoard={};open=!1;compact=!1;drawn="";status=null;set(e,t,n,s,r){this.log=e??[],this.specials=t??[],this.ahead=n??[],this.ghostBoard=s??{},this.summonBoard=r??{},this.render()}setStatus(e){e?.text===this.status?.text&&e?.trouble===this.status?.trouble||(this.status=e,this.render())}rows(){const e=Date.now()-ud;return this.log.filter(t=>t.t<=e&&!t.ghost&&!t.summon).sort((t,n)=>n.t-t.t)}refresh(){this.render()}note(e){this.notes.push(e),this.notes.length>10&&this.notes.shift(),this.render()}setCompact(e){e!==this.compact&&(this.compact=e,this.el.classList.toggle("compact",e),this.render())}render(){const e=Date.now()-ud,t=this.ghosts(),n=t?this.ghostBoard:{},s=this.summonBoard,r=[...this.ahead,...(n.ahead??[]).map(m=>({...m,ghost:!0})),...(s.ahead??[]).map(m=>({...m,summon:!0}))].filter(m=>m.t<=e&&(m.end==null||m.end>e)&&this.here(m.hex)).map(m=>({...m,left:m.eta!=null?(m.eta-e)/1e3:m.soon})).sort((m,p)=>m.left-p.left).slice(0,this.compact?y1:_1),a=new Set(r.map(m=>m.hex)),o=[...this.log,...this.notes,...(n.log??[]).map(m=>({...m,ghost:!0})),...(s.log??[]).map(m=>({...m,summon:!0}))].filter(m=>m.t<=e).sort((m,p)=>p.t-m.t).filter(m=>!a.has(m.hex)&&!!a.add(m.hex)).slice(0,this.compact?x1:v1).map(m=>({...m,text:w1(m.text,e-m.t)})),l=m=>{const p=Math.floor((e-m)/6e4);return p<1?"now":p<60?`${p} min`:`${Math.floor(p/60)} h`},h=m=>m<20?" now":m<50?" in under a minute":m<90?" in about a minute":` in about ${Math.round(m/60)} minutes`,c=m=>`${m.ghost?'<i class="gh">GHOST</i>':m.summon?'<i class="sm">SUMMONED</i>':""}<b>${fs(m.flight??m.hex.toUpperCase())}</b>`,f=m=>m.ghost?" ghost":m.summon?" summon":"",u=r.map(m=>`<button class="row soon${f(m)}" data-hex="${m.hex}"><span class="what">${c(m)} ${fs(fl(m.text))}${m.eta!=null?h(m.left):""}</span></button>`),d=o.map(m=>`<button class="row${f(m)}${this.here(m.hex)?"":" gone"}" data-hex="${m.hex}"><span class="what">${c(m)} ${fs(fl(m.text))}</span><span class="when">${l(m.t)}</span></button>`),g=[...this.status&&!this.compact?[`<div class="status${this.status.trouble?" trouble":""}">${fs(this.status.text)}</div>`]:[],...this.specials.map(m=>`<button class="row special${this.here(m.hex)?"":" gone"}" data-hex="${m.hex}"><span class="what"><b>${fs(m.livery)}</b> ${fs(m.flight??"")}${m.doing?` · ${fs(fl(m.doing))}`:""}</span><span class="when">✦</span></button>`),...u.length?['<div class="sub">About to happen</div>',...u,...d.length?['<div class="sub">Just happened</div>']:[]]:[],...d],b=g.length?g.join(""):'<div class="quiet">Quiet for now. Landings, takeoffs and gate arrivals show up here.</div>';b!==this.drawn&&(this.list.innerHTML=b,this.drawn=b)}}const fd=1300,A1="#1d2531",E1="#323b4a",T1="#3c4657",R1="#4d5870",C1="#56627a",P1="#3f4859";class L1{constructor(e){this.s=e,this.canvas.className="groundmap"}canvas=document.createElement("canvas");field;tile;build(){const e=this.s,t=(u,d)=>{const g=I1(d);u.moveTo(g[0][0],g[0][1]);for(let b=1;b<g.length;b++)u.lineTo(g[b][0],g[b][1]);u.closePath()},n=(u,d)=>{u.moveTo(d[0][0],d[0][1]);for(let g=1;g<d.length;g++)u.lineTo(d[g][0],d[g][1])},s=u=>{const d=new Map;for(const g of u){if(g.pts.length<2)continue;let b=d.get(g.w);b||d.set(g.w,b=new Path2D),n(b,g.pts)}return[...d]},r=new Path2D;for(const u of e.areas)u.rgb[1]-u.rgb[0]>.03||t(r,u.ring);const a=s(e.paths.filter(u=>u.rgb&&u.rgb[0]<.8)),o=s(e.runways.map(u=>({w:u.w,pts:u.pts}))),l=new Path2D;for(const u of e.runways)n(l,u.pts);const h=new Path2D,c=new Path2D;for(const u of e.buildings)t(u.kind==="terminal"?h:c,D1(u.ring,4));const f=[];for(const u of e.runways){const[d,g]=u.pts,[b,m]=u.ref.split("/"),p=Math.hypot(g[0]-d[0],g[1]-d[1]),v=(g[0]-d[0])/p,x=(g[1]-d[1])/p,_=(Math.atan2(v,x)*180/Math.PI+360)%360,S=E=>Math.abs(((parseInt(E)*10-_)%360+540)%360-180),[M,A]=m&&S(m)<S(b)?[m,b]:[b,m];for(const[E,w,y]of[[d,M,1],[g,A,-1]])w&&f.push({x:E[0]+v*90*y,y:E[1]+x*90*y,text:w})}return{aprons:r,taxi:a,runways:o,centrelines:l,terminals:h,buildings:c,names:f}}paintTile(e,t,n,s,r){const a=this.field??=this.build(),o=r??document.createElement("canvas"),l=2*n,h=2*s,c=n/fd;o.width=Math.round(l*t),o.height=Math.round(h*t);const f=o.getContext("2d");f.setTransform(t,0,0,t,0,0),f.fillStyle=A1,f.fillRect(0,0,l,h),f.save(),f.setTransform(t*c,0,0,-t*c,t*(l/2-e[0]*c),t*(h/2+e[1]*c)),f.lineCap="round",f.lineJoin="round",f.fillStyle=E1,f.fill(a.aprons),f.strokeStyle=T1;for(const[u,d]of a.taxi)f.lineWidth=u,f.stroke(d);f.strokeStyle=R1;for(const[u,d]of a.runways)f.lineWidth=u,f.stroke(d);f.strokeStyle="rgba(255,255,255,0.55)",f.lineWidth=1.2,f.setLineDash([30,20]),f.stroke(a.centrelines),f.setLineDash([]),f.lineWidth=2.5,f.fillStyle=f.strokeStyle=P1,f.fill(a.buildings),f.stroke(a.buildings),f.fillStyle=f.strokeStyle=C1,f.fill(a.terminals),f.stroke(a.terminals),f.restore(),f.font="600 11.5px -apple-system, system-ui, sans-serif",f.fillStyle="rgba(255,255,255,0.8)",f.textAlign="center",f.textBaseline="middle";for(const u of a.names)f.fillText(u.text,l/2+(u.x-e[0])*c,h/2-(u.y-e[1])*c);return{canvas:o,cx:e[0],cy:e[1],dpr:t,w:n,h:s}}draw(e,t,n,s,r){const a=this.canvas,o=Math.min(devicePixelRatio,2),l=a.clientWidth||288,h=a.clientHeight||170;(a.width!==Math.round(l*o)||a.height!==Math.round(h*o))&&(a.width=Math.round(l*o),a.height=Math.round(h*o));const c=a.getContext("2d"),f=l/fd,u=(v,x)=>[l/2+(v-e[0])*f,h/2-(x-e[1])*f];let d=this.tile;(!d||d.dpr!==o||d.w!==l||d.h!==h||Math.abs(e[0]-d.cx)*f>l/2||Math.abs(e[1]-d.cy)*f>h/2)&&(d=this.tile=this.paintTile(e,o,l,h,d?.canvas)),c.setTransform(1,0,0,1,0,0),c.drawImage(d.canvas,Math.round(((l-2*l)/2+(d.cx-e[0])*f)*o),Math.round(((h-2*h)/2+(e[1]-d.cy)*f)*o)),c.setTransform(o,0,0,o,0,0);const g=(v,x,_,S=[])=>{v.length<2||(c.beginPath(),v.forEach(([M,A],E)=>{const[w,y]=u(M,A);E?c.lineTo(w,y):c.moveTo(w,y)}),c.strokeStyle=x,c.lineWidth=_,c.setLineDash(S),c.lineCap="round",c.lineJoin="round",c.stroke(),c.setLineDash([]))},b=[],m=[e];for(let v=0;s&&v<s.length;v+=3)(s[v]<=n?b:m).push([s[v+1],s[v+2]]);b.push(e),g(b,"rgba(159,208,255,0.95)",3);const p=[];for(let v=0;r?.route&&v<r.route.length;v+=2)p.push([r.route[v],r.route[v+1]]);if(g([...m,...p],"rgba(159,208,255,0.75)",2.2,[5,5]),r?.target){const[v,x]=u(r.target.x,r.target.y),_=r.target.kind==="gate"?`Gate ${r.target.name}`:r.target.kind==="on"?`On ${r.target.name}`:`Likely ${r.target.name}`;c.font="600 11px -apple-system, system-ui, sans-serif";const S=c.measureText(_).width+12,M=r.target.kind==="either",A=!M&&Math.hypot(v-l/2,x-h/2)<40,E=M?l/2:Math.min(Math.max(v,S/2+4),l-S/2-4),w=M?16:Math.min(Math.max(A?h/2+26:x-14,10),h-10);!M&&r.target.kind!=="on"&&(c.beginPath(),c.arc(Math.min(Math.max(v,4),l-4),Math.min(Math.max(x,4),h-4),4,0,Math.PI*2),c.fillStyle="#9fd0ff",c.fill()),c.fillStyle="rgba(18,26,43,0.9)",c.beginPath(),c.roundRect(E-S/2,w-9,S,18,9),c.fill(),c.fillStyle="#dbe8f6",c.textAlign="center",c.textBaseline="middle",c.fillText(_,E,w)}c.save(),c.translate(l/2,h/2),c.rotate(t),c.fillStyle="#ffffff",c.strokeStyle="rgba(0,0,0,0.5)",c.lineWidth=1,c.scale(.9,.9),c.fill(dd),c.stroke(dd),c.restore()}}const dd=new Path2D("M0,-10 C1.2,-10 1.5,-8 1.5,-6 L1.5,-2 L9,2.5 L9,4.5 L1.5,2.5 L1.2,7 L4,9 L4,10.3 L0,9.3 L-4,10.3 L-4,9 L-1.2,7 L-1.5,2.5 L-9,4.5 L-9,2.5 L-1.5,-2 L-1.5,-6 C-1.5,-8 -1.2,-10 0,-10 Z");function I1(i){let e=0;for(let t=0;t<i.length;t++){const n=i[t],s=i[(t+1)%i.length];e+=n[0]*s[1]-s[0]*n[1]}return e<0?[...i].reverse():i}function D1(i,e){if(i.length<5)return i;const t=a=>{const o=a[0],l=a[a.length-1],h=Math.hypot(l[0]-o[0],l[1]-o[1])||1e-9;let c=0,f=0;for(let u=1;u<a.length-1;u++){const d=Math.abs((l[0]-o[0])*(o[1]-a[u][1])-(o[0]-a[u][0])*(l[1]-o[1]))/h;d>f&&(f=d,c=u)}return f>e?[...t(a.slice(0,c+1)).slice(0,-1),...t(a.slice(c))]:[o,l]};let n=0,s=0;i.forEach((a,o)=>{const l=Math.hypot(a[0]-i[0][0],a[1]-i[0][1]);l>s&&(s=l,n=o)});const r=[...t(i.slice(0,n+1)).slice(0,-1),...t([...i.slice(n),i[0]]).slice(0,-1)];return r.length>=3?r:i}const N1=.3048,U1=.514444;class F1{constructor(e,t,n){this.close=t,n&&(this.map=new L1(n)),this.el.className="card",this.el.hidden=!0,e.appendChild(this.el);let s=null,r=!1;this.el.addEventListener("pointerdown",a=>{!md()||a.target.closest(".x")||(s=a.clientY,r=!1)}),this.el.addEventListener("pointermove",a=>{s!=null&&Math.abs(a.clientY-s)>8&&(r=!0)}),this.el.addEventListener("pointerup",a=>{if(s==null)return;const o=a.clientY-s;if(s=null,!r){this.half||this.setHalf(!0);return}o<-30?this.setHalf(!0):o>30&&(this.half?this.setHalf(!1):this.close())})}el=document.createElement("aside");hex=null;lastKm=0;trend=0;map;half=!1;setHalf(e){this.half=e,this.el.classList.toggle("half",e),e&&(this.el.scrollTop=0)}coverPx(){return!md()||this.el.hidden?0:this.el.getBoundingClientRect().height}show(e){if(!e){this.el.hidden=!0,this.hex=null,document.body.classList.remove("sheet");return}if(e.hex===this.hex)return;if(this.hex=e.hex,this.trend=0,this.lastKm=0,this.setHalf(!1),document.body.classList.add("sheet"),this.ghost=!!e.ghost,this.el.classList.toggle("ghost",this.ghost),this.summon=e.summon,this.el.classList.toggle("summon",!!e.summon),e.ghost){this.showGhost(e.ghost,e.cr?.look?.drawing);return}if(e.summon){this.showSummon(e.summon,e.cr?.look?.drawing);return}const t={...e.cr?.look??{plain:!0},drawing:e.cr?.look?.drawing},n=(e.flight??"").trim()||e.r||e.hex.toUpperCase();this.el.innerHTML=`
      <i class="grab" aria-hidden="true"></i><button class="x" aria-label="Close">✕</button>
      ${t.drawing?`<div class="art"><img alt="" src="${t.drawing}"></div>`:""}
      <div class="body">
        <div class="who"><b>${Ft(n)}</b>${t.airline?`<span>${Ft(t.airline)}</span>`:""}</div>
        ${t.livery?`<div class="livery">${Ft(t.livery)}</div>`:""}
        ${e.staged?'<div class="livery">Staged, not a real flight</div>':""}
        <div class="route"></div>
        <div class="doing"></div>
        <div class="what">${[t.type,e.r].filter(Boolean).map(s=>Ft(String(s))).join(" · ")}</div>
        <div class="now"></div>
      </div>`,this.map&&(this.map.canvas.style.display="none",this.el.querySelector(".body").appendChild(this.map.canvas)),this.el.querySelector(".x").addEventListener("click",()=>this.close()),this.el.hidden=!1}ghost=!1;summon;showSummon(e,t){this.el.innerHTML=`
      <i class="grab" aria-hidden="true"></i><button class="x" aria-label="Close">✕</button>
      ${t?`<div class="art"><img alt="" src="${t}"></div>`:""}
      <div class="body">
        <div class="summonhead">SUMMONED</div>
        <div class="who"><b>${Ft(e.airline)}</b></div>
        ${e.scheme?`<div class="summonscheme">${Ft(e.scheme)}</div>`:""}
        <div class="what">${Ft(e.typeName)}</div>
        <div class="summonplan"></div>
        <div class="summonline">Summoned. Not a real flight. It's here for a few minutes, then it heads off.</div>
        <div class="now"></div>
      </div>`,this.el.querySelector(".x").addEventListener("click",()=>this.close()),this.el.hidden=!1}plan(e,t){const n=(e.slot-t)/1e3,s=Math.max(Math.round(n),0),r=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;return e.arriving?n>0?`Landing on ${e.runway} in ${r}`:`Landed on ${e.runway}`:n>0?`Taking off from ${e.runway} in ${r}`:`Took off from ${e.runway}, climbing out`}showGhost(e,t){const n=e.fromCity??e.from,s=e.toCity??e.to,r=e.trip?`${e.short} flew ${n}–${s} on ${e.typeName}s about ${e.year}. This one is a special flight that flies every night. Not a real plane.`:e.flight?`${e.flight} flew ${n}–${s} at this hour in ${e.year}. Ghost flights fly old airlines' real flights at night. Not a real plane.`:`${e.short} flew this route in ${e.year}. Ghost flights retrace old routes after midnight. Not a real plane.`;this.el.innerHTML=`
      <i class="grab" aria-hidden="true"></i><button class="x" aria-label="Close">✕</button>
      ${t?`<div class="art"><img alt="" src="${t}"></div>`:""}
      <div class="body">
        <div class="ghosthead">GHOST FLIGHT · ${e.year}</div>
        <div class="who"><b>${Ft(e.name)}</b>${e.flight?`<span>${Ft(e.flight)}</span>`:""}</div>
        <div class="route">${Ft(n)} <i>→</i> ${Ft(s)}</div>
        <div class="what">${[e.registration?`${e.registration} (${e.year})`:"",e.typeName].filter(Boolean).map(a=>Ft(a)).join(" · ")}</div>
        <div class="ghostline">${Ft(r)}</div>
        ${e.channel?`<a class="ghostlink" href="https://ghostflights.tv/" target="_blank" rel="noopener">On ghostflights.tv, channel ${e.channel}</a>`:""}
        <div class="now"></div>
      </div>`,this.el.querySelector(".x").addEventListener("click",()=>this.close()),this.el.hidden=!1}update(e,t,n,s,r){if(this.el.hidden)return;if(this.summon){const o=this.el.querySelector(".summonplan"),l=this.plan(this.summon,r);o&&o.textContent!==l&&(o.textContent=l)}else this.ghost||this.shared(e,r);const a=Math.hypot(e.shown.x-s.x,e.shown.y-s.y,e.shown.z-s.z)/1e3;this.numbers(e,t,n,a)}shared(e,t){const n=e.ac?.cr,s=n?.route,r=s?`${Ft(s.from.city??s.from.code??"")} <small>${Ft(s.from.code??"")}</small> <i>→</i> ${Ft(s.to.city??s.to.code??"")} <small>${Ft(s.to.code??"")}</small>`+(s.doubt?`<div class="doubt">unconfirmed · ${Ft(s.doubt)}</div>`:""):"",a=this.el.querySelector(".route");a.innerHTML!==r&&(a.innerHTML=r,a.classList.toggle("doubtful",!!s?.doubt));const o=(n?.story??[]).filter(d=>d.t<=t),l=o.at(-1),h=o.at(-2),c=l?Ft(l.text)+(h&&l.t-h.t<10*6e4&&O1(h.text,l.text)?` <small>· ${Ft(h.text.toLowerCase())} ${pd(t-h.t)}</small>`:` <small>· ${pd(t-l.t,!0)}</small>`):"",f=this.el.querySelector(".doing");f.innerHTML!==c&&(f.innerHTML=c);const u=e.ac?.cr;if(this.map){const d=e.ground&&!!u?.trail;this.map.canvas.style.display=d?"":"none",d&&this.map.draw([e.shown.x,-e.shown.z],e.heading,t,u.trail,u.taxi)}}numbers(e,t,n,s){this.lastKm&&(this.trend+=((s-this.lastKm)*1e3-this.trend)*.05),this.lastKm=s;const r=s/1.609,a=t/U1*1.15078,l=[e.ground||e.shown.y<3?a<3?"Stopped":"On the ground":`${(Math.round((e.shown.y+n)/N1/100)*100).toLocaleString("en-US")} ft`,a>=3?`${Math.round(a)} mph`:"",`${r<10?r.toFixed(1):Math.round(r)} mi`,Math.abs(this.trend)>.05?this.trend<0?"closer":"away":""].filter(Boolean),h=this.el.querySelector(".now");h&&(h.textContent=l.join(" · "))}}const O1=(i,e)=>/^(Landed|Took off|Left|At gate|Pushing back)/.test(i)&&!e.startsWith(i.split(" ")[0]),pd=(i,e=!1)=>{const t=Math.round(i/6e4);return t<1?"just now":e?`for ${t} min`:`${t} min ago`},md=()=>innerWidth<=600,Ft=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),dl=343,gd=1.7,Zs={idle:.06,aftBoost:.65,refM:260,zoom:1,whineFar:1400};function k1(i,e,t,n,s,r,a=0){if(n<=.01&&a<=.01)return null;const o=Math.max(Math.hypot(i.x,i.y,i.z),40);if(o>=15e3)return null;const l=(i.x*r.dir.x+i.y*r.dir.y+i.z*r.dir.z)/o,h=Math.acos(Math.min(Math.max(l,-1),1)),c=r.zoom>1.05?Math.min(Math.max(1-h/(r.half*1.3),0),1)**2:0,f=Math.max(o/(1+(r.zoom**.7-1)*c*Zs.zoom),40),u=r.zoom>1.05?1/Math.sqrt(r.zoom)+(1-1/Math.sqrt(r.zoom))*c:1,d=Math.hypot(e.x,e.y),g=d>20?Math.atan2(e.z,d):0,b=Math.sin(s)*Math.cos(g),m=Math.cos(s)*Math.cos(g),p=Math.sin(g),v=Math.acos(Math.min(Math.max(-(b*i.x+m*i.y+p*i.z)/o,-1),1))*180/Math.PI,x=Math.min(Math.max((v-60)/100,0),1),_=.5+.5*v/180+Zs.aftBoost*Math.exp(-(((v-140)/40)**2)),S=(Zs.idle+(1-Zs.idle)*n**1.5)*_,M=Math.min(Zs.refM/f,1.6)*S*u;if(M<.004)return null;const A=Math.min(700/f,1),E=180+2200*A**1.5*(.6+.4*n),w=-(i.x*e.x+i.y*e.y+i.z*e.z)/o,y=Math.min(Math.max(dl/(dl-w),.7),1.4),C=Math.hypot(i.x,i.y),F=Math.max(i.z,1),U=(Math.hypot(C,F+gd)-Math.hypot(C,F-gd))/dl,B=(Math.atan2(i.x,i.y)*180/Math.PI-t)*Math.PI/180,k=Math.exp(-f/Zs.whineFar)*(.3+.7*(1-x))*(.25+.75*n);return{gain:M,cutoffHz:E*y,pan:Math.sin(B),pitch:y,combSec:Math.max(U,2e-4),spool:n,aft:x,whine:k,roll:a}}class B1{ctx;node;master;on=!1;slots=[null,null,null,null,null,null,null];chimeBuf;chime(){if(this.hushed||!this.on||!this.ctx||!this.chimeBuf)return;const e=this.ctx.createBufferSource(),t=this.ctx.createGain();t.gain.value=.7,e.buffer=this.chimeBuf,e.connect(t).connect(this.master),e.start()}async toggle(){if(!this.ctx){this.ctx=new AudioContext,await this.ctx.audioWorklet.addModule("/sound-worklet.js"),this.node=new AudioWorkletNode(this.ctx,"skyarium-sound",{outputChannelCount:[2]}),this.master=this.ctx.createGain(),this.master.gain.value=0;const e=new DynamicsCompressorNode(this.ctx,{threshold:-10,knee:8,ratio:6,attack:.01,release:.3});this.node.connect(this.master).connect(e).connect(this.ctx.destination),fetch("/sounds/flightwall_chime.wav").then(t=>t.arrayBuffer()).then(t=>this.ctx.decodeAudioData(t)).then(t=>{this.chimeBuf=t}).catch(()=>{})}return this.on=!this.on,this.on&&await this.ctx.resume(),this.master.gain.setTargetAtTime(this.on?1:0,this.ctx.currentTime,.3),this.node.port.postMessage({breeze:.4}),this.on}tune(e){this.node?.port.postMessage({tune:e})}breeze(e){this.node?.port.postMessage({breeze:e})}hushed=!1;hush(e){this.hushed=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e||!this.on?0:1,this.ctx.currentTime,e?.01:.3)}update(e,t){if(!this.on||!this.node)return;const n=t.filter(c=>c.v.gain>.003).sort((c,f)=>f.v.gain-c.v.gain),s=n.slice(0,this.slots.length),r=n.slice(this.slots.length),a=r.reduce((c,f)=>c+f.v.gain*f.v.gain,0),o={level:Math.sqrt(a)*(e?.35:.7),spool:r.length?r.reduce((c,f)=>c+f.v.spool,0)/r.length:0},l=e?.35:.7;this.slots=this.slots.map(c=>c&&s.some(f=>f.hex===c)?c:null);for(const c of s)if(!this.slots.includes(c.hex)){const f=this.slots.indexOf(null);f>=0&&(this.slots[f]=c.hex)}const h=[e,...this.slots.map(c=>{const f=s.find(u=>u.hex===c);return f?{...f.v,gain:f.v.gain*l}:null})];this.node.port.postMessage({voices:h,field:o})}}const wo=["A","B","C","D","E","F","G","H","I","J","K","L"],bd=["Time (CT)","Flight","Aircraft","Movement","Rwy / Gate","Status"],pl=48,vd="Q4 Ops Review.xlsx",z1="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="2" fill="#5f6b5f"/><path d="M1 6h14M1 10h14M6 1v14M11 1v14" stroke="#fff" stroke-width="1"/></svg>'),G1=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"2-digit",minute:"2-digit",hour12:!1}),H1=[[/^pushing back/i,"Departure","Pushback"],[/^lin(ing|ed) up/i,"Departure","Line-up"],[/^(taking|took) off/i,"Departure","Airborne"],[/^land/i,"Arrival","Landed"],[/^at gate/i,"Arrival","At gate"]];function V1(i){const[,e,t]=H1.find(([s])=>s.test(i.text))??[null,"",i.text],n=i.text.match(/\b([A-Z]?\d+[LRC]?)$/)?.[1]??"";return[G1.format(new Date(i.t)),i.flight??"",i.type??"",e,n,t]}class W1{constructor(e,t){this.rows=e,this.hush=t,this.el.id="boss",this.el.hidden=!0,document.body.appendChild(this.el),addEventListener("keydown",n=>{if(n.target.closest?.("input, textarea"))return;if((n.key==="b"||n.key==="B")&&!n.metaKey&&!n.ctrlKey&&!n.altKey){n.preventDefault(),n.stopImmediatePropagation(),this.toggle();return}if(!this.on)return;n.stopImmediatePropagation();const s={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1],Enter:[1,0],Tab:[0,1]};s[n.key]&&(n.preventDefault(),this.select(this.sel[0]+s[n.key][0],this.sel[1]+s[n.key][1]))},!0),this.el.addEventListener("pointerdown",n=>{const s=n.target.closest("td[data-r]");s&&this.select(Number(s.dataset.r),Number(s.dataset.c)),n.stopPropagation()})}el=document.createElement("div");on=!1;title=document.title;icon=document.querySelector('link[rel="icon"]');iconHref=this.icon?.href??"";sel=[1,0];cells=[];get shown(){return this.on}toggle(e=!this.on){this.on=e,this.el.hidden=!e,document.title=e?vd:this.title,this.icon&&(this.icon.href=e?z1:this.iconHref),this.hush(e),e&&this.draw()}draw(){const e=new Set,t=this.rows().filter(h=>!e.has(h.hex)&&!!e.add(h.hex)).slice(0,pl-6).map(V1),n=h=>t.filter(c=>c[3]===h).length,s=t.length,r=s+1;this.cells=[bd,...t];const a=[["Departures",String(n("Departure")),`=COUNTIF(D2:D${r},"Departure")`],["Arrivals",String(n("Arrival")),`=COUNTIF(D2:D${r},"Arrival")`],["Total",String(s),`=COUNTA(B2:B${r})`]];this.formulas=new Map,this.cells.push([]);for(const[h,c,f]of a)this.formulas.set(`${this.cells.length},4`,f),this.cells.push(["","","",h,c]);const o=h=>h.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);let l="";for(let h=0;h<pl;h++){l+=`<tr><th>${h+1}</th>`;for(let c=0;c<wo.length;c++){const f=this.cells[h]?.[c]??"",u=this.formulas.has(`${h},${c}`);l+=`<td data-r="${h}" data-c="${c}" class="${h===0&&c<bd.length?"h":""}${u?" n":""}">${o(f)}</td>`}l+="</tr>"}this.el.innerHTML=`
      <div class="bar"><span class="doc">${vd}</span><span class="menu">File&nbsp;&nbsp; Edit&nbsp;&nbsp; View&nbsp;&nbsp; Insert&nbsp;&nbsp; Format&nbsp;&nbsp; Data&nbsp;&nbsp; Tools&nbsp;&nbsp; Window&nbsp;&nbsp; Help</span></div>
      <div class="tools"><span>Arial</span><span>10</span><b>B</b><i>I</i><u>U</u><span>$</span><span>%</span><span>.00</span><span>Σ</span></div>
      <div class="fx"><span class="ref"></span><span class="f">fx</span><span class="val"></span></div>
      <div class="grid"><table><thead><tr><th></th>${wo.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${l}</tbody></table></div>
      <div class="tabs"><span class="on">Movements</span><span>Summary</span><span>Sheet3</span></div>`,this.select(this.sel[0],this.sel[1])}formulas=new Map;select(e,t){e=Math.max(0,Math.min(pl-1,e)),t=Math.max(0,Math.min(wo.length-1,t)),this.sel=[e,t],this.el.querySelector("td.sel")?.classList.remove("sel");const n=this.el.querySelector(`td[data-r="${e}"][data-c="${t}"]`);n?.classList.add("sel"),n?.scrollIntoView({block:"nearest",inline:"nearest"}),this.el.querySelector(".ref").textContent=`${wo[t]}${e+1}`,this.el.querySelector(".val").textContent=this.formulas.get(`${e},${t}`)??this.cells[e]?.[t]??""}}const bm="https://skyarium-web.pirateradio.dev".replace(/\/$/,""),j1=(()=>{const i=location.hostname.split(".")[0],e=new URLSearchParams(location.search).get("airport");return/^[a-z]{3}$/.test(i)&&location.hostname.endsWith("skyarium.app")?i:e&&/^[a-z]{3}$/.test(e)?e:"msp"})(),Rh=(i,e={})=>fetch(`${bm}/${j1}${i}`,{...e,headers:{...e.headers??{},"X-Skyarium":"1"}}),xd=i=>i.startsWith("/")?bm+i:i,X1=new L(0,0,1),q1=new gn(-Math.sqrt(.5),0,0,Math.sqrt(.5)),_d=new Wn,Y1=new gn,yd=new gn,So=new L;class sc{on=!1;yaw;pitch;lastYaw;lastPitch;static possible(){return"DeviceOrientationEvent"in window&&matchMedia("(hover: none)").matches}static secure(){return isSecureContext}onEvent=e=>{if(e.alpha==null||e.beta==null||e.gamma==null)return;const t=Math.PI/180,n=(screen.orientation?.angle??window.orientation??0)*t;_d.set(e.beta*t,e.alpha*t,-e.gamma*t,"YXZ"),yd.setFromEuler(_d).multiply(q1).multiply(Y1.setFromAxisAngle(X1,-n)),So.set(0,0,-1).applyQuaternion(yd),this.yaw=Math.atan2(So.x,-So.z),this.pitch=Math.asin(vt.clamp(So.y,-1,1))};async start(){const e=DeviceOrientationEvent;try{if(e.requestPermission&&await e.requestPermission()!=="granted")return!1}catch{return!1}return addEventListener("deviceorientation",this.onEvent),this.on=!0,this.lastYaw=this.lastPitch=void 0,!0}stop(){removeEventListener("deviceorientation",this.onEvent),this.on=!1,this.yaw=this.pitch=void 0}step(){if(!this.on||this.yaw==null||this.pitch==null)return null;const e=this.lastYaw,t=this.lastPitch;return this.lastYaw=this.yaw,this.lastPitch=this.pitch,e==null||t==null?null:{dYaw:Math.abs(this.pitch)<1.35?(this.yaw-e+3*Math.PI)%(2*Math.PI)-Math.PI:0,dPitch:this.pitch-t}}}const ji=3.2,Md=8e3,K1=2500,$1=6e3;function J1(i,e){if(!i?.length)return null;const t=h=>h.text.startsWith("Pushing back")||h.text.startsWith("At gate")||h.text==="At the gate";let n=-1;for(let h=i.length-1;h>=0;h--)if(i[h].text.startsWith("Pushing back")){n=h;break}if(n<0)return null;for(;n>0&&i[n-1].text.startsWith("Pushing back");)n--;let s=n+1;for(;s<i.length&&t(i[s]);)s++;const r=i[n].t,a=i[s]?.t;if(e<r-Md)return null;const o=Math.min(Math.max((e-(r-Md))/K1,0),1);if(a==null||e<a)return{alpha:o,off:0};const l=(e-a)/$1;return l>=1?null:{alpha:o*Math.min(1,(1-l)/.5),off:l}}function Z1(){const i=[],e=(l,h,c,f,u,d)=>{const g=new ln(l,h,c).translate(f,u,0).toNonIndexed(),b=g.getAttribute("position").count,m=new Float32Array(b*3);for(let p=0;p<b;p++)m.set(d,p*3);g.setAttribute("color",new nt(m,3)),g.deleteAttribute("uv"),i.push(g)},n=-ji-3.1;e(6.2,1,2.6,n,.85,[.78,.78,.74]),e(.25,.45,2.7,-ji-.1,.6,[.08,.08,.08]),e(1.7,1,2.2,-ji-6.2+1.1,1.85,[.7,.7,.66]),e(1.75,.55,2.25,-ji-6.2+1.1,1.95,[.12,.14,.17]),e(ji,.14,.14,-ji/2,.45,[.85,.6,.1]);for(const l of[n+6.2*.32,n-6.2*.32])for(const h of[1.2,-1.2]){const c=new rn(.5,.5,.45,10).rotateX(Math.PI/2).translate(l,.5,h).toNonIndexed(),f=c.getAttribute("position").count,u=new Float32Array(f*3).fill(.06);c.setAttribute("color",new nt(u,3)),c.deleteAttribute("uv"),i.push(c)}const s=[],r=[],a=[];for(const l of i)s.push(...l.getAttribute("position").array),r.push(...l.getAttribute("normal").array),a.push(...l.getAttribute("color").array),l.dispose();const o=new Qe;return o.setAttribute("position",new He(s,3)),o.setAttribute("normal",new He(r,3)),o.setAttribute("color",new He(a,3)),o}const Q1=[new L(-ji-6.2+1.1,2.45,.7),new L(-ji-6.2+1.1,2.45,-.7)];class ew{constructor(e){this.scene=e}geo=Z1();pool=[];used=0;unhooked=new Map;begin(){this.used=0}place(e,t,n){let s;if(n.off>0){let o=this.unhooked.get(e);o||(o=t.clone(),this.unhooked.set(e,o));const l=n.off*n.off*(3-2*n.off);s=o.clone().multiply(new Je().makeTranslation(-6*l,0,9*l)).multiply(new Je().makeRotationY(.9*l))}else this.unhooked.delete(e),s=t;let r=this.pool[this.used];r||(r=new Ke(this.geo,new xt({vertexColors:!0,roughness:.7,transparent:!0})),r.matrixAutoUpdate=!1,r.castShadow=!0,r.receiveShadow=!0,r.name="tug",this.scene.add(r),this.pool.push(r)),this.used++,r.matrix.copy(s),r.matrixWorldNeedsUpdate=!0,r.visible=!0;const a=r.material;return a.opacity=n.alpha,a.depthWrite=n.alpha>.99,a.transparent=n.alpha<.99,s}end(e){for(let t=this.used;t<this.pool.length;t++)this.pool[t].visible=!1;for(const t of this.unhooked.keys())e.has(t)||this.unhooked.delete(t)}}const tw={A20N:"A320neo",A21N:"A321neo",A319:"A319",A320:"A320",A321:"A321",A332:"A330-200",A333:"A330-300",A338:"A330-800",A339:"A330-900",A343:"A340-300",A346:"A340-600",A359:"A350-900",A35K:"A350-1000","A35K-freighter":"A350F",A388:"A380",AT46:"ATR 42-600",AT76:"ATR 72-600",B37M:"737 MAX 7",B38M:"737 MAX 8",B39M:"737 MAX 9",B3XM:"737 MAX 10",B712:"717",B722:"727-200F",B733:"737-300",B734:"737-400",B735:"737-500",B736:"737-600",B737:"737-700",B738:"737-800",B739:"737-900ER",B744:"747-400F","B744-passenger":"747-400",B748:"747-8F","B748-passenger":"747-8",B752:"757-200",B763:"767-300F","B763-passenger":"767-300ER",B778:"777-8",B779:"777-9",B77L:"777F",B77W:"777-300ER",B788:"787-8",B789:"787-9",B78X:"787-10",BCS1:"A220-100",BCS3:"A220-300",C17:"C-17A",C30J:"C-130J",CN35:"CN-235",CRJ2:"CRJ200",CRJ7:"CRJ700",CRJ9:"CRJ900",DH8D:"Dash 8-400",E135:"ERJ-135","E135-erj140":"ERJ-140",E145:"ERJ-145",E170:"E170",E190:"E190",E195:"E195",E275:"E175-E2",E290:"E190-E2",E295:"E195-E2",E45X:"ERJ-145XR",E75L:"E175",MD11:"MD-11F","MD11-passenger":"MD-11",MD82:"MD-80",MD90:"MD-90",A306:"A300-600F",A30B:"A300",B462:"BAe 146-200","B722-passenger":"727-200",B742:"747-200",B74S:"747SP",B753:"757-300",B772:"777-200",CVLT:"Convair 580",DC10:"DC-10",DC91:"DC-9-10",DC93:"DC-9-30",DC95:"DC-9-50",L101:"L-1011","L101-500":"L-1011-500"};class wd extends Lr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new aw(t)}),this.register(function(t){return new ow(t)}),this.register(function(t){return new gw(t)}),this.register(function(t){return new bw(t)}),this.register(function(t){return new vw(t)}),this.register(function(t){return new lw(t)}),this.register(function(t){return new hw(t)}),this.register(function(t){return new uw(t)}),this.register(function(t){return new fw(t)}),this.register(function(t){return new rw(t)}),this.register(function(t){return new dw(t)}),this.register(function(t){return new cw(t)}),this.register(function(t){return new mw(t)}),this.register(function(t){return new pw(t)}),this.register(function(t){return new iw(t)}),this.register(function(t){return new xw(t)}),this.register(function(t){return new _w(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const h=ha.extractUrlBase(e);a=ha.resolveURL(h,this.path)}else a=ha.extractUrlBase(e);this.manager.itemStart(e);const o=function(h){s?s(h):console.error(h),r.manager.itemError(e),r.manager.itemEnd(e)},l=new hm(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(h){try{r.parse(h,a,function(c){t(c),r.manager.itemEnd(e)},o)}catch(c){o(c)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===vm){try{a[ht.KHR_BINARY_GLTF]=new yw(e)}catch(f){s&&s(f);return}r=JSON.parse(a[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new Nw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const f=this.pluginCallbacks[c](h);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let c=0;c<r.extensionsUsed.length;++c){const f=r.extensionsUsed[c],u=r.extensionsRequired||[];switch(f){case ht.KHR_MATERIALS_UNLIT:a[f]=new sw;break;case ht.KHR_DRACO_MESH_COMPRESSION:a[f]=new Mw(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:a[f]=new ww;break;case ht.KHR_MESH_QUANTIZATION:a[f]=new Sw;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}h.setExtensions(a),h.setPlugins(o),h.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function nw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class iw{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let h;const c=new Ae(16777215);l.color!==void 0&&c.setRGB(l.color[0],l.color[1],l.color[2],fn);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":h=new um(c),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new vM(c),h.distance=f;break;case"spot":h=new gM(c),h.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,h.angle=l.spot.outerConeAngle,h.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return h.position.set(0,0,0),h.decay=2,_i(h,l),l.intensity!==void 0&&(h.intensity=l.intensity),h.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(h),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class sw{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return sn}extendParams(e,t,n){const s=[];e.color=new Ae(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(s)}}class rw{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class aw{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(o,o)}return Promise.all(r)}}class ow{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class cw{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class lw{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],fn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,pt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class hw{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class uw{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(o[0],o[1],o[2],fn),Promise.all(r)}}class fw{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class dw{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(o[0],o[1],o[2],fn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,pt)),Promise.all(r)}}class pw{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class mw{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class gw{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class bw{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const h=n.options.manager.getHandler(o.uri);h!==null&&(l=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class vw{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const h=n.options.manager.getHandler(o.uri);h!==null&&(l=h)}return this.detectSupport().then(function(h){if(h)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class xw{constructor(e){this.name=ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,h=s.byteLength||0,c=s.count,f=s.byteStride,u=new Uint8Array(o,l,h);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(c,f,u,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(c*f);return a.decodeGltfBuffer(new Uint8Array(d),c,f,u,s.mode,s.filter),d})})}else return null}}class _w{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const h of s.primitives)if(h.mode!==Rn.TRIANGLES&&h.mode!==Rn.TRIANGLE_STRIP&&h.mode!==Rn.TRIANGLE_FAN&&h.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const h in a)o.push(this.parser.getDependency("accessor",a[h]).then(c=>(l[h]=c,l[h])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(h=>{const c=h.pop(),f=c.isGroup?c.children:[c],u=h[0].count,d=[];for(const g of f){const b=new Je,m=new L,p=new gn,v=new L(1,1,1),x=new Zn(g.geometry,g.material,u);for(let _=0;_<u;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),x.setMatrixAt(_,b.compose(m,p,v));for(const _ in l)if(_==="_COLOR_0"){const S=l[_];x.instanceColor=new ys(S.array,S.itemSize,S.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);Ct.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return c.isGroup?(c.clear(),c.add(...d),c):d[0]}))}}const vm="glTF",Yr=12,Sd={JSON:1313821514,BIN:5130562};class yw{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Yr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Yr,r=new DataView(e,Yr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Sd.JSON){const h=new Uint8Array(e,Yr+a,o);this.content=n.decode(h)}else if(l===Sd.BIN){const h=Yr+a;this.body=e.slice(h,h+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Mw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},h={};for(const c in a){const f=Ch[c]||c.toLowerCase();o[f]=a[c]}for(const c in e.attributes){const f=Ch[c]||c.toLowerCase();if(a[c]!==void 0){const u=n.accessors[e.attributes[c]],d=hr[u.componentType];h[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(c){return new Promise(function(f,u){s.decodeDracoFile(c,function(d){for(const g in d.attributes){const b=d.attributes[g],m=l[g];m!==void 0&&(b.normalized=m)}f(d)},o,h,fn,u)})})}}class ww{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Sw{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}}class xm extends Fa{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,h=o*3,c=s-t,f=(n-t)/c,u=f*f,d=u*f,g=e*h,b=g-h,m=-2*d+3*u,p=d-u,v=1-m,x=p-u+f;for(let _=0;_!==o;_++){const S=a[b+_+o],M=a[b+_+l]*c,A=a[g+_+o],E=a[g+_]*c;r[_]=v*S+x*M+m*A+p*E}return r}}const Aw=new gn;class Ew extends xm{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Aw.fromArray(r).normalize().toArray(r),r}}const Rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ad={9728:un,9729:yn,9984:Mp,9985:Fo,9986:na,9987:wi},Ed={33071:Yi,33648:$o,10497:ws},ml={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ch={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tw={CUBICSPLINE:void 0,LINEAR:_a,STEP:xa},gl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Rw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),i.DefaultMaterial}function ds(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _i(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Cw(i,e,t){let n=!1,s=!1,r=!1;for(let h=0,c=e.length;h<c;h++){const f=e[h];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let h=0,c=e.length;h<c;h++){const f=e[h];if(n){const u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(u)}if(s){const u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(u)}if(r){const u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(h){const c=h[0],f=h[1],u=h[2];return n&&(i.morphAttributes.position=c),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Pw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Lw(i){let e;const t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bl(t.attributes):e=i.indices+":"+bl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+bl(i.targets[n]);return e}function bl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ph(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Iw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Dw=new Je;class Nw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new nw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new dM(this.options.manager):this.textureLoader=new yM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ds(r,o,s),_i(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[h,c]of a.children.entries())r(c,o.children[h])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(ha.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=ml[s.type],o=hr[s.componentType],l=s.normalized===!0,h=new o(s.count*a);return Promise.resolve(new nt(h,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=ml[s.type],h=hr[s.componentType],c=h.BYTES_PER_ELEMENT,f=c*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let b,m;if(d&&d!==f){const p=Math.floor(u/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let x=t.cache.get(v);x||(b=new h(o,p*d,s.count*d/c),x=new $p(b,d/c),t.cache.add(v,x)),m=new wa(x,l,u%d/c,g)}else o===null?b=new h(s.count*l):b=new h(o,u,s.count*l),m=new nt(b,l,g);if(s.sparse!==void 0){const p=ml.SCALAR,v=hr[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,S=new v(a[1],x,s.sparse.count*p),M=new h(a[2],_,s.sparse.count*l);o!==null&&(m=new nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,E=S.length;A<E;A++){const w=S[A];if(m.setX(w,M[A*l]),l>=2&&m.setY(w,M[A*l+1]),l>=3&&m.setZ(w,M[A*l+2]),l>=4&&m.setW(w,M[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const h=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=a.name||o.name||"",c.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(c.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return c.magFilter=Ad[u.magFilter]||yn,c.minFilter=Ad[u.minFilter]||wi,c.wrapS=Ed[u.wrapS]||ws,c.wrapT=Ed[u.wrapT]||ws,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==un&&c.minFilter!==yn,s.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[l]=h,h}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",h=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){h=!0;const u=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const c=Promise.resolve(l).then(function(f){return new Promise(function(u,d){let g=u;t.isImageBitmapLoader===!0&&(g=function(b){const m=new Ht(b);m.needsUpdate=!0,u(m)}),t.load(ha.resolveURL(f,r.path),g,void 0,d)})}).then(function(f){return h===!0&&o.revokeObjectURL(l),_i(f,a),f.userData.mimeType=a.mimeType||Iw(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=c,c}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Sn,Vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new lu,Vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return xt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},h=[];if(l[ht.KHR_MATERIALS_UNLIT]){const f=s[ht.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),h.push(f.extendParams(o,r,t))}else{const f=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){const u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],fn),o.opacity=u[3]}f.baseColorTexture!==void 0&&h.push(t.assignTexture(o,"map",f.baseColorTexture,pt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),h.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=nn);const c=r.alphaMode||gl.OPAQUE;if(c===gl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,c===gl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==sn&&(h.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==sn&&(h.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==sn){const f=r.emissiveFactor;o.emissive=new Ae().setRGB(f[0],f[1],f[2],fn)}return r.emissiveTexture!==void 0&&a!==sn&&h.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,pt)),Promise.all(h).then(function(){const f=new a(o);return r.name&&(f.name=r.name),_i(f,r),t.associations.set(f,{materials:e}),r.extensions&&ds(s,f,r),f})}createUniqueName(e){const t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Td(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const h=e[o],c=Lw(h),f=s[c];if(f)a.push(f.promise);else{let u;h.extensions&&h.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?u=r(h):u=Td(new Qe,h,t),s[c]={primitive:h,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,h=a.length;l<h;l++){const c=a[l].material===void 0?Rw(this.cache):this.getDependency("material",a[l].material);o.push(c)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const h=l.slice(0,l.length-1),c=l[l.length-1],f=[];for(let d=0,g=c.length;d<g;d++){const b=c[d],m=a[d];let p;const v=h[d];if(m.mode===Rn.TRIANGLES||m.mode===Rn.TRIANGLE_STRIP||m.mode===Rn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new gy(b,v):new Ke(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Rn.TRIANGLE_STRIP?p.geometry=id(p.geometry,Ip):m.mode===Rn.TRIANGLE_FAN&&(p.geometry=id(p.geometry,mh));else if(m.mode===Rn.LINES)p=new em(b,v);else if(m.mode===Rn.LINE_STRIP)p=new hu(b,v);else if(m.mode===Rn.LINE_LOOP)p=new xy(b,v);else if(m.mode===Rn.POINTS)p=new An(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Pw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),_i(p,r),m.extensions&&ds(s,p,m),t.assignFinalMaterial(p),f.push(p)}for(let d=0,g=f.length;d<g;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&ds(s,f[0],r),f[0];const u=new Tt;r.extensions&&ds(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,g=f.length;d<g;d++)u.add(f[d]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new tn(vt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new gc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_i(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let h=0,c=a.length;h<c;h++){const f=a[h];if(f){o.push(f);const u=new Je;r!==null&&u.fromArray(r.array,h*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new cu(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],h=[],c=[];for(let f=0,u=s.channels.length;f<u;f++){const d=s.channels[f],g=s.samplers[d.sampler],b=d.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),h.push(g),c.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(h),Promise.all(c)]).then(function(f){const u=f[0],d=f[1],g=f[2],b=f[3],m=f[4],p=[];for(let v=0,x=u.length;v<x;v++){const _=u[v],S=d[v],M=g[v],A=b[v],E=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const w=n._createAnimationTracks(_,S,M,A,E);if(w)for(let y=0;y<w.length;y++)p.push(w[y])}return new aM(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,h=s.weights.length;l<h;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let h=0,c=o.length;h<c;h++)a.push(n.getDependency("node",o[h]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(h){const c=h[0],f=h[1],u=h[2];u!==null&&c.traverse(function(d){d.isSkinnedMesh&&d.bind(u,Dw)});for(let d=0,g=f.length;d<g;d++)c.add(f[d]);return c})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(h){return s._getNodeRef(s.cameraCache,r.camera,h)})),s._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){o.push(h)}),this.nodeCache[e]=Promise.all(o).then(function(h){let c;if(r.isBone===!0?c=new Zp:h.length>1?c=new Tt:h.length===1?c=h[0]:c=new Ct,c!==h[0])for(let f=0,u=h.length;f<u;f++)c.add(h[f]);if(r.name&&(c.userData.name=r.name,c.name=a),_i(c,r),r.extensions&&ds(n,c,r),r.matrix!==void 0){const f=new Je;f.fromArray(r.matrix),c.applyMatrix4(f)}else r.translation!==void 0&&c.position.fromArray(r.translation),r.rotation!==void 0&&c.quaternion.fromArray(r.rotation),r.scale!==void 0&&c.scale.fromArray(r.scale);return s.associations.has(c)||s.associations.set(c,{}),s.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Tt;n.name&&(r.name=s.createUniqueName(n.name)),_i(r,n),n.extensions&&ds(t,r,n);const a=n.nodes||[],o=[];for(let l=0,h=a.length;l<h;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let c=0,f=l.length;c<f;c++)r.add(l[c]);const h=c=>{const f=new Map;for(const[u,d]of s.associations)(u instanceof Vn||u instanceof Ht)&&f.set(u,d);return c.traverse(u=>{const d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=h(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];Gi[r.path]===Gi.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let h;switch(Gi[r.path]){case Gi.weights:h=yr;break;case Gi.rotation:h=Mr;break;case Gi.position:case Gi.scale:h=wr;break;default:switch(n.itemSize){case 1:h=yr;break;case 2:case 3:default:h=wr;break}break}const c=s.interpolation!==void 0?Tw[s.interpolation]:_a,f=this._getArrayFromAccessor(n);for(let u=0,d=l.length;u<d;u++){const g=new h(l[u]+"."+Gi[r.path],t.array,f,c);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ph(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Mr?Ew:xm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Uw(i,e,t){const n=e.attributes,s=new Dn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,h=o.max;if(l!==void 0&&h!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(h[0],h[1],h[2])),o.normalized){const c=Ph(hr[o.componentType]);s.min.multiplyScalar(c),s.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new L,l=new L;for(let h=0,c=r.length;h<c;h++){const f=r[h];if(f.POSITION!==void 0){const u=t.json.accessors[f.POSITION],d=u.min,g=u.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),u.normalized){const b=Ph(hr[u.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new si;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Td(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Ch[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ft.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),_i(i,e),Uw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Cw(i,e.targets,t):i})}var Rd=function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),x=0;x<p.length;++x){var _=p.charCodeAt(x);v[x]=_>96?_-97:_>64?_-39:_+4}for(var S=0,x=0;x<p.length;++x)v[S++]=v[x]<60?n[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,S)}function l(p,v,x,_,S,M){var A=r.exports.sbrk,E=x+3&-4,w=A(E*_),y=A(S.length),C=new Uint8Array(r.exports.memory.buffer);C.set(S,y);var F=p(w,x,_,y,S.length);if(F==0&&M&&M(w,E,_),v.set(C.subarray(w,w+x*_)),A(w-A(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},c={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(x){var _=x.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function g(p){for(var v="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+l.toString()+m.toString(),x=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(x),S=0;S<p;++S)f[S]=d(_);URL.revokeObjectURL(_)}function b(p,v,x,_,S){for(var M=f[0],A=1;A<f.length;++A)f[A].pending<M.pending&&(M=f[A]);return new Promise(function(E,w){var y=new Uint8Array(x),C=u++;M.pending+=p,M.requests[C]={resolve:E,reject:w},M.object.postMessage({id:C,count:p,size:v,source:y,mode:_,filter:S},[y.buffer])})}function m(p){a.then(function(){var v=p.data;try{var x=new Uint8Array(v.count*v.size);l(r.exports[v.mode],x,v.count,v.size,v.source,r.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,x,_,S){l(r.exports.meshopt_decodeVertexBuffer,p,v,x,_,r.exports[h[S]])},decodeIndexBuffer:function(p,v,x,_){l(r.exports.meshopt_decodeIndexBuffer,p,v,x,_)},decodeIndexSequence:function(p,v,x,_){l(r.exports.meshopt_decodeIndexSequence,p,v,x,_)},decodeGltfBuffer:function(p,v,x,_,S,M){l(r.exports[c[S]],p,v,x,_,r.exports[h[M]])},decodeGltfBufferAsync:function(p,v,x,_,S){return f.length>0?b(p,v,x,c[_],h[S]):a.then(function(){var M=new Uint8Array(p*v);return l(r.exports[c[_]],M,p,v,x,r.exports[h[S]]),M})}}}();const Cd=new WeakMap,Fw=i=>{let e=Cd.get(i);return e||(e=i.buildings.map(t=>{const n=t.ring.map(r=>r[0]),s=t.ring.map(r=>r[1]);return{ring:t.ring,kind:t.kind,top:Math.min(...t.ring.map(([r,a])=>Et(i,r,a)))+t.h,box:[Math.min(...n),Math.max(...n),Math.min(...s),Math.max(...s)]}}),Cd.set(i,e),e)};function Pd(i,e,t){const n=e.x,s=-e.z,r=t.x,a=-t.z,o=r-n,l=a-s,h=[Math.min(n,r),Math.max(n,r),Math.min(s,a),Math.max(s,a)];for(const c of Fw(i))if(!(c.box[1]<h[0]||c.box[0]>h[1]||c.box[3]<h[2]||c.box[2]>h[3])&&!(Math.min(e.y,t.y)>=c.top))for(let f=0;f<c.ring.length;f++){const[u,d]=c.ring[f],[g,b]=c.ring[(f+1)%c.ring.length],m=g-u,p=b-d,v=o*p-l*m;if(Math.abs(v)<1e-9)continue;const x=((u-n)*p-(d-s)*m)/v,_=((u-n)*l-(d-s)*o)/v;if(!(x<=.01||x>=.99||_<0||_>1)&&e.y+x*(t.y-e.y)<c.top)return c}return null}const Ow=i=>i.kind==="terminal"?"the terminal":i.kind==="hangar"?"a hangar":i.kind==="garage"?"a parking garage":"a building";let Dt,Ta,Lh;const _m=new wn(1,1),Mc=[];function kw(i,e,t){Dt=i,Ta=e,Lh=t}function ur(i){if(!Dt||!Ta||!Lh)return Promise.resolve();const e=Dt.getRenderTarget();Dt.setRenderTarget(_m);try{return Bw(Dt,i,Lh,Ta)}catch(t){return console.warn("[settle] compile",t),Promise.resolve()}finally{Dt.setRenderTarget(e)}}function Bw(i,e,t,n){const s=i.compile(e,t,n),r=performance.now(),a=i.extensions.get("KHR_parallel_shader_compile")!==null;return new Promise(o=>{const l=()=>{for(const h of s){const c=i.properties.get(h).currentProgram;try{(!c||c.isReady())&&s.delete(h)}catch{s.delete(h)}}!s.size||performance.now()-r>1e4?o():setTimeout(l,10)};a?l():setTimeout(l,10)})}function ym(i){if(!Dt)return;const e=new Set;i.traverse(t=>{for(const n of[].concat(t.material??[]))for(const s of Object.values(n)){const r=s;if(!r?.isTexture||e.has(r))continue;e.add(r);const a=r.image;a&&(a.width??0)>0&&a.complete!==!1&&Dt.initTexture(r)}})}const zw=new sn,Mm=new tn;Mm.layers.enableAll();function Ra(i){if(!Dt)return;const e=[];i.traverse(h=>{e.push([h,h.visible,h.frustumCulled]),h.frustumCulled=!1;const c=h;h.visible=!(c.isPoints||c.isLine||c.isSprite||c.isInstancedMesh)});const t=i,n=!t.isScene,s=n?new ou:t,r=i.parent,a=s.overrideMaterial;s.overrideMaterial=zw,n&&s.add(i);const o=Dt.getRenderTarget(),l=Dt.shadowMap.autoUpdate;Dt.shadowMap.autoUpdate=!1,Dt.setRenderTarget(_m);try{Dt.render(s,Mm)}finally{Dt.setRenderTarget(o),Dt.shadowMap.autoUpdate=l,s.overrideMaterial=a,n&&(s.remove(i),r?.add(i));for(const[h,c,f]of e)h.visible=c,h.frustumCulled=f}}async function Gw(){if(!Dt||!Ta||!Dt.shadowMap.enabled)return;const i=new Map,e=new Set,t=[],n=r=>{let a=i.get(r);return a||(a=r.clone(),a.onBeforeCompile=r.onBeforeCompile,a.customProgramCacheKey=r.customProgramCacheKey,i.set(r,a)),a};Ta.traverse(r=>{const a=r;if(!(a.isMesh||r.isPoints||r.isLine||r.isSprite)||!a.material)return;const o=[].concat(a.material),l=a.geometry,h=o.map(f=>f.uuid).join()+r.type+!!r.instanceColor+(l?Object.keys(l.attributes).join()+Object.keys(l.morphAttributes).join():"");if(e.has(h))return;e.add(h);const c=r.clone(!1);c.material=Array.isArray(a.material)?a.material.map(n):n(a.material),t.push(c)});const s=[];for(let r=0;r<t.length&&(await wm("low programs",!0),!!Dt.shadowMap.enabled);r+=12){const a=new Tt;a.add(...t.slice(r,r+12)),Dt.shadowMap.enabled=!1;try{s.push(ur(a))}finally{Dt.shadowMap.enabled=!0}}await Promise.all(s)}const ua=[];let fa=null,Ld=0;function rc(i,e,t={}){ua.push({name:i,run:e,...t})}const wm=(i,e=!1)=>new Promise(t=>rc(i,t,{quiet:e})),Hw=i=>"requestIdleCallback"in window?requestIdleCallback(i,{timeout:250}):setTimeout(i,0);function Vw(){if(fa||!ua.length||performance.now()-Ld<16)return;const i=ua.findIndex(t=>!t.when||t.when());if(i<0)return;const e=ua.splice(i,1)[0];fa=e,Hw(async()=>{const t=performance.now();try{await e.run()}catch(n){console.warn("[settle]",e.name,n)}Mc.push({at:Math.round(t),name:e.name,ms:Math.round(performance.now()-t)}),fa=null,Ld=performance.now()})}const Ww=()=>!!fa&&!fa.quiet||ua.some(i=>!i.quiet&&(!i.when||i.when())),jw={city:"Still loading the city…",planes:"Still painting the planes…",device:"Adjusting for this device…"},da=new Map;function Id(i,e){da.set(i,e)}function Sm(i){da.delete(i)}let xs=null,Ao=0,ir=!1,Am=null;function Xw(i){Am=i}function qw(i){if(xs??=document.getElementById("settle"),!xs)return;const e=[...da.values()].includes("device")?"device":da.size?[...da.values()][0]:Ww()?"city":Am?.()??null;e?(Ao||(Ao=i),i-Ao>1e3&&((!ir||e==="device")&&(xs.textContent=jw[e]),ir||(xs.classList.add("show"),ir=!0))):(Ao=0,ir&&(xs.classList.remove("show"),ir=!1))}const Yw=()=>ir&&xs?xs.textContent??"":"",Kw=15,$w=1e3,Em=45e3,Dd=25e3;function Jw(i){const e=Math.min(Math.max((i-Dd)/(Em-Dd),0),1);return 1-e*e*(3-2*e)}function Zw(i){return i.lat!=null&&i.lon!=null&&(i.seen_pos??0)<=Kw}function Qw(i,e,t,n){if(!(!i||e-i.t<=0||e-i.t>6e4||Math.hypot(t-i.x,n-i.y)<50))return(Math.atan2(t-i.x,n-i.y)*180/Math.PI+360)%360}const eS=void 0;function Nd(i){const e=new Qe;for(const t of["position","normal","uv"]){const n=i.getAttribute(t);if(!n)continue;const s=new Float32Array(n.count*n.itemSize);for(let r=0;r<n.count;r++)for(let a=0;a<n.itemSize;a++)s[r*n.itemSize+a]=n.getComponent(r,a);e.setAttribute(t,new nt(s,n.itemSize))}i.index&&e.setIndex(i.index.clone());for(const t of i.groups)e.addGroup(t.start,t.count,t.materialIndex);return e}function Ud(i,e){i.updateMatrixWorld(!0);const t=new Je().copy(i.matrixWorld).invert(),n=new Map,s=new Map;i.traverse(r=>{const a=r;if(!a.isMesh)return;const o=new Je().multiplyMatrices(t,a.matrixWorld);if(Array.isArray(a.material)){const u=new Ke(Nd(a.geometry).applyMatrix4(o),a.material);u.castShadow=u.receiveShadow=!0,e.add(u);return}let l=Nd(a.geometry).applyMatrix4(o);if(l.getAttribute("normal")||(l.index&&(l=l.toNonIndexed()),l.computeVertexNormals()),!l.index){const u=l.getAttribute("position").count,d=u>65535?new Uint32Array(u):new Uint16Array(u);for(let g=0;g<u;g++)d[g]=g;l.setIndex(new nt(d,1))}l.getAttribute("uv")||l.setAttribute("uv",new He(new Float32Array(l.getAttribute("position").count*2),2));for(const u of Object.keys(l.attributes))["position","normal","uv"].includes(u)||l.deleteAttribute(u);l.clearGroups();const h=a.material,c=[h.type,h.color?.getHexString(),h.map?.uuid,h.roughnessMap?.uuid,h.metalnessMap?.uuid,h.normalMap?.uuid,h.roughness?.toFixed(2),h.metalness?.toFixed(2),h.side,h.transparent,h.opacity,h.vertexColors,h.emissive?.getHexString(),h.clearcoat].join("|"),f=s.get(c)??(s.set(c,h),h);(n.get(f)??n.set(f,[]).get(f)).push(l)});for(const[r,a]of n){const o=a.length===1?a[0]:ti(a);if(!o)continue;const l=new Ke(o,r);l.castShadow=l.receiveShadow=!0,e.add(l)}}let Eo,tS=0;const vl=new Map;function nS(i,e){Eo||(Eo=new Worker(new URL("/assets/simplify.worker-CfInnyGY.js",import.meta.url),{type:"module"}),Eo.onmessage=s=>{const r=s.data,a=vl.get(r.id);if(vl.delete(r.id),!a)return;if(r.error){console.warn("[cargo-road] simplify",r.error),a(null);return}const o=new Qe;o.setAttribute("position",new nt(r.pos,3)),o.setAttribute("normal",new nt(r.nrm,3)),o.setAttribute("uv",new nt(r.uv,2)),o.setIndex(new nt(r.index,1)),a(o)});const t=tS++,n=s=>new Float32Array(i.getAttribute(s).array);return new Promise(s=>{vl.set(t,s);const r=n("position"),a=n("normal"),o=n("uv"),l=i.index?Uint32Array.from(i.index.array):void 0;Eo.postMessage({id:t,pos:r,nrm:a,uv:o,index:l,share:e},[r.buffer,a.buffer,o.buffer,...l?[l.buffer]:[]])})}function Tm(i){i.boundingSphere||i.computeBoundingSphere(),i.boundingBox||i.computeBoundingBox();for(const e of[...Object.values(i.attributes),i.index])e&&e.array&&(e.array=null);i.userData.freed=!0}const iS=typeof screen<"u"&&Math.min(screen.width,screen.height)<=500;function sS(i){const e=new Set;i.traverse(t=>{for(const n of[].concat(t.material??[]))for(const s of Object.values(n)){const r=s;if(!r?.isTexture||e.has(r))continue;e.add(r);const a=r.image;if(a?.width){if(iS&&a.width>256){const o=document.createElement("canvas");o.width=Math.round(a.width/2),o.height=Math.round(a.height/2),o.getContext("2d").drawImage(a,0,0,o.width,o.height),a.close?.(),r.image=o}r.onUpdate=()=>{const o=r.image;o.close?o.close():o.getContext&&(o.width=o.height=1),r.onUpdate=()=>{}}}}})}function rS(i){const e=new Set,t=new Set,n=new Set;for(const s of[i.obj,i.fades])s?.traverse(r=>{const a=r;if(a.isMesh){a.userData.gone=!0,e.add(a.geometry);for(const o of[].concat(a.material)){t.add(o);for(const l of Object.values(o))l?.isTexture&&n.add(l)}}});e.forEach(s=>s.dispose()),t.forEach(s=>s.dispose()),n.forEach(s=>s.dispose())}function aS(i,e,t){const n=Math.atan(i/Math.max(e,1))*180/Math.PI*60;return n>=6&&t>=8||n>=12&&t>=3||n>=16&&t>=-1?2:n>=3&&t>=4||n>=6&&t>=1.5?1:0}const oS=["#8e8e93","#ff9f0a","#30d158"];function cS(i){if(i==="C17")return 52;const e=(i??"").slice(0,3);return{A38:80,B74:65,B77:65,A35:65,A34:65,B78:60,A33:60,B76:48,A30:48,A31:48,B73:36,B38:36,B39:36,A32:36,A20:36,A21:36,B75:36,E19:30,E29:30,BCS:30,E17:26,E75:26,E70:26,CRJ:25,CR9:25,DH8:25,AT7:25}[e]??35}const mi={obj:new Tt,bottom:0,crown:new L,taxiAt:new L,navs:[],length:0,span:0,contacts:[]},Fd=()=>wm("plane model",!0),lS=new URLSearchParams(location.search).get("gloss")!=="0";function hS(i){const e=new Map;i.traverse(t=>{const n=t;if(!n.isMesh||Array.isArray(n.material))return;const s=n.material;if(!s.isMeshStandardMaterial||!s.map)return;let r=e.get(s);if(!r){const a=new Xn;xt.prototype.copy.call(a,s),a.defines={STANDARD:"",PHYSICAL:""},a.clearcoat=1,a.clearcoatRoughness=.08,e.set(s,r=a)}n.material=r})}async function Od(i,e=async()=>{}){const t=new Tt;t.add(i),t.updateMatrixWorld(!0),t.traverse(k=>{const I=k;I.isMesh&&(I.castShadow=I.receiveShadow=!0)}),lS&&hS(t);const n=[];t.traverse(k=>{k.name.startsWith("gear-")&&n.push(k)});const s=[];for(const k of n){const I=new Dn().setFromObject(k),G=I.getCenter(new L),N=new Tt;N.name="pivot-"+k.name,N.position.set(G.x,I.max.y,G.z),t.add(N),N.updateMatrixWorld(!0),N.attach(k),s.push(N)}const r=new Dn().setFromObject(t).min.y;for(const k of s)k.removeFromParent();const a=new Dn().setFromObject(t),o=a.getSize(new L);for(const k of s)t.add(k);const l=a.getCenter(new L),h=o.x,c=Math.min(h*.044,3.2);let f=1/0,u=0,d=0,g=1/0,b=-1/0,m=-1/0;t.updateMatrixWorld(!0);const p=new L;t.traverse(k=>{const I=k,G=I.isMesh?I.geometry.getAttribute("position"):void 0;if(G)for(let N=0;N<G.count;N+=1)p.fromBufferAttribute(G,N).applyMatrix4(I.matrixWorld),Math.abs(p.z)>a.max.z-.6&&(f=Math.min(f,p.y),u+=p.x,d++),Math.abs(p.z)<.6&&p.y<l.y+o.y*.1&&p.x>b&&(b=p.x,g=p.y),Math.abs(p.z)<1&&Math.abs(p.x-l.x)<1&&p.y>m&&(m=p.y)}),await e();const v=d?u/d:l.x+o.x*.12,x=d?f+.15:l.y;isFinite(b)||(b=a.max.x,g=l.y);const _=[{at:new L(v,x,a.max.z-.3),color:16722474,kind:"steady"},{at:new L(v,x,a.min.z+.3),color:2817882,kind:"steady"},{at:new L(b+.1,g,0),color:16777215,kind:"steady"},{at:new L(l.x,a.min.y+o.y*.42,0),color:16724e3,kind:"beacon"},{at:new L(l.x-o.x*.05,a.min.y+.3,0),color:16724e3,kind:"beacon"},{at:new L(v,x,a.max.z-.2),color:16777215,kind:"strobe"},{at:new L(v,x,a.min.z+.2),color:16777215,kind:"strobe"}];for(const k of[c+.8,-(c+.8)])_.push({at:new L(a.min.x+h*.42,-c*.6,k),color:16777215,kind:"landing"});const S=s.find(k=>k.name.includes("nose")),M=S?S.position.x-.25:a.min.x+h*.12;let A=1/0;t.traverse(k=>{const I=k,G=I.isMesh?I.geometry.getAttribute("position"):void 0;if(G){for(let N=k;N;N=N.parent)if(N.name.startsWith("pivot")||N.name.startsWith("gear"))return;for(let N=0;N<G.count;N++)p.fromBufferAttribute(G,N).applyMatrix4(I.matrixWorld),Math.abs(p.x-M)<.6&&Math.abs(p.z)<1&&(A=Math.min(A,p.y))}});const E=new L(M,isFinite(A)?Math.max(r+.6,Math.min(r+2.2,A-.3)):r+2.2,0);_.push({at:E,color:16774617,kind:"taxi"});const w=s.map(k=>[k.position.x,r]);await e();const y=new Tt;for(const k of s){k.removeFromParent();const I=new Tt;I.name=k.name,I.position.copy(k.position),Ud(k,I),y.add(I)}await e();const C=new Tt;C.name="hi",Ud(t,C),y.add(C);const F=new Tt;F.name="lo",F.visible=!1;const U=new Tt;U.name="shade";const B=new sn({colorWrite:!1});for(const k of C.children){k.castShadow=!1;const I=new Ke(k.geometry,k.material);I.castShadow=!1,I.receiveShadow=!0,F.add(I);const G=new Ke(k.geometry,B);G.castShadow=!0,G.receiveShadow=!1,G.layers.set(1),U.add(G),!Array.isArray(k.material)&&k.geometry.groups.length===0&&(k.geometry.index?.count??k.geometry.getAttribute("position").count)>=3e3&&nS(k.geometry,.2).then(N=>{!N||k.userData.gone||(I.geometry=N,G.geometry=N,rc("simplified body",()=>{Ra(new Ke(N)),Ra(new Ke(k.geometry)),Tm(k.geometry)},{quiet:!0}))})}return y.add(F,U),{obj:y,bottom:r,crown:new L(l.x,isFinite(m)?m:l.y,0),taxiAt:E,navs:_,length:o.x,span:o.z,contacts:w,noseGearX:S?.position.x??a.min.x+h*.1}}const Vi=2e4;function uS(i,e){const t=i?.cr,n=Date.now()-Vi;if(t?.push&&n>=t.push[0]&&n<t.push[1])return"pushing back";const s=t?.story?.filter(r=>r.t<=n).at(-1)?.text;if(s){const r=s.replace(/, likely to .*$/,"").replace(/, still far from .*$/,"").replace(/ \(.*\)$/,"");if(r.length<=28)return r[0].toLowerCase()+r.slice(1)}return e<2?"stopped":e>40?"rolling":"taxiing"}function fS(i,e){const t=i?.cr?.fade;if(!t)return 1;const n=Math.min(t[0]!=null?(e-t[0])/2e4:1,t[1]!=null?(t[1]-e)/2e4:1);return Math.min(Math.max(n,0),1)}const dS=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),pS=i=>i.cr?.look?.type??(i.t?tw[i.t]??i.t:""),gi=.3048,Kr=.514444,mS=28.5;class gS{constructor(e,t,n){this.scene=e,this.stage=t,this.labels=n,this.tugs=new ew(e),this.leaders=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.leaders.classList.add("leaders"),n.appendChild(this.leaders)}fallback;protos=new Map;asked=new Set;glow=ni();night=0;selected=null;showLabels=!0;leaders;live=new Map;extra;showGhosts=!1;ghostOffset=0;summonId;tugs;async load(e){const t=await new wd().setMeshoptDecoder(Rd).loadAsync(e);t.scene.traverse(n=>{const s=n;if(s.isMesh)for(const r of[s.material].flat())r.map&&(r.map.anisotropy=8)}),this.fallback=await Od(t.scene),this.dressed=this.dress(this.fallback),this.dressed.add(new xh(new Zo({map:this.smoke,transparent:!0,depthWrite:!1,opacity:0})))}dressed;warmUp(){return this.fallback&&this.dressed?Promise.all([this.warm(this.fallback),ur(this.dressed)]):Promise.resolve()}protoFor(e){const t=this.protos.get(e.key);return t===void 0?mi:t??this.fallback??mi}renderer;loading=!0;buildStats(){const e=new Set([...this.live.values()].filter(t=>Math.hypot(t.shown.x,t.shown.z)<4e3).map(t=>t.key));return{wanted:e.size,done:[...e].filter(t=>this.protos.has(t)).length}}async warm(e){if(!this.renderer)return;const t=e.obj;Ra(t),ym(t);const n=new Tt;t.traverse(s=>{const r=s;if(!r.isMesh||Array.isArray(r.material))return;const a=r.material.clone();a.transparent=!0,a.opacity=0;const o=new Ke(r.geometry,a);o.castShadow=r.castShadow,o.receiveShadow=r.receiveShadow,n.add(o)}),e.fades=n,await Promise.all([ur(t),ur(n)])}loader=new wd().setMeshoptDecoder(Rd);async fetchModel(e){try{const t=(await this.loader.loadAsync(e)).scene;return sS(t),t}catch(t){return console.warn("[cargo-road] model",e,t),null}}used=new Map;swept=0;sweep(){const e=Date.now();for(const s of this.live.values())this.used.set(s.key,e);if(e-this.swept<1e4)return;this.swept=e;const t=Number(new URLSearchParams(location.search).get("evict")??120)*1e3,n=new Set([...this.live.values()].map(s=>s.proto));for(const[s,r]of this.protos)!r||r===mi||r===this.fallback||n.has(r)||e-(this.used.get(s)??0)<t||(this.protos.delete(s),this.asked.delete(s),this.used.delete(s),rS(r),Mc.push({at:Math.round(performance.now()),name:"model let go",ms:0}))}building=!1;tries=new Map;buildNext(){if(this.building)return;let e,t=1/0;for(const s of this.live.values()){if(this.protos.has(s.key)||this.asked.has(s.key))continue;const r=Math.hypot(s.shown.x,s.shown.z);r<t&&(t=r,e=s)}if(!e)return;const n=e.key;this.asked.add(n),this.building=!0,(typeof e.want=="string"?this.fetchModel(e.want):eS.model(...e.want)).then(async s=>{const r=s?await Od(s,this.loading?void 0:Fd):null;if(r)this.loading||await Fd(),await this.warm(r),this.protos.set(n,r),this.tries.delete(n);else if(typeof e.want=="string"){const a=(this.tries.get(n)??0)+1;this.tries.set(n,a),setTimeout(()=>this.asked.delete(n),Math.min(6e4,5e3*2**(a-1)))}else this.protos.set(n,null);setTimeout(()=>{this.building=!1},this.loading?0:150)})}dress(e){const t=e.obj.clone(!0);if(e!==mi){const n=[];t.traverse(s=>{const r=s;if(!r.isMesh||Array.isArray(r.material))return;const a=r.material.clone();a.transparent=!0,a.opacity=0,n.push([r,r.material,a]),r.material=a}),t.userData.fade={start:performance.now()/1e3,swaps:n}}return t.userData.phases=e.navs.map(()=>Math.random()),t.add(vS(e.navs.filter(n=>n.kind==="landing").map(n=>n.at)),xS(this.glow,e.taxiAt,e.bottom)),t}en(e,t){const[n,s]=this.stage.origin;return[(t-s)*Math.cos(n*Math.PI/180)*111320,(e-n)*110540]}shadowRange={m:1500,agl:300};onFeed;summonUntil=Number(localStorage.getItem("summonUntil")??0);summonedLast=0;async poll(){const e=new URLSearchParams;this.showGhosts&&this.ghostOffset&&e.set("ghostOffset",String(this.ghostOffset));const t=this.summonId&&(Date.now()<this.summonUntil||this.summonedLast>0)?Rh(`/summoned?summon=${encodeURIComponent(this.summonId)}`).then(u=>u.ok?u.json():{}).catch(()=>({})):Promise.resolve({}),n=await Rh(e.size?`/feed?${e}`:"/feed");if(!n.ok)throw new Error(`feed ${n.status}`);const s={...await n.json(),...await t};this.summonedLast=s.summoned?.length??0;for(const u of[...s.ac??[],...s.ghosts??[],...s.summoned??[]]){const d=u.cr?.look;d?.model&&(d.model=xd(d.model)),d?.drawing&&(d.drawing=xd(d.drawing))}const[r,a]=s.origin?this.en(s.origin[0],s.origin[1]):[0,0];if(r||a)for(const u of s.ac??[]){const d=u.cr;d&&(d.trail&&(d.trail=d.trail.map((g,b)=>b%3===1?g+r:b%3===2?g+a:g)),d.taxi?.route&&(d.taxi.route=d.taxi.route.map((g,b)=>g+(b%2?a:r))),d.taxi?.target&&(d.taxi.target={...d.taxi.target,x:d.taxi.target.x+r,y:d.taxi.target.y+a}))}this.onFeed?.(s);const o=s.now??Date.now();let l=0;const h=this.showGhosts?(s.ghosts??[]).filter(u=>u.ghost):[],c=(s.summoned??[]).filter(u=>u.summon);this.dropGhosts(new Set([...h,...c].map(u=>u.hex)));for(const u of[...s.ac??[],...this.extra?.(o)??[],...h,...c]){if(!Zw(u)){const N=this.live.get(u.hex);N?.fixes.at(-1)?.ground&&(N.seen=Date.now());continue}const d=u.cr,[g,b]=d?this.en(d.lat,d.lon):this.en(u.lat,u.lon);if(Math.hypot(g,b)>25e3)continue;const m=u.nav_qnh,p=u.alt_geom!=null?u.alt_geom*gi+mS:typeof u.alt_baro=="number"?u.alt_baro*gi-(m?(1013.25-m)*8.3:0):0,v=Et(this.stage,g,b),x=this.live.get(u.hex)?.fixes.at(-1),_=o-(u.seen_pos??0)*1e3,S=u.alt_baro!=="ground"&&!!x?.ground&&p-this.stage.groundM-v<15&&(u.baro_rate??0)<300,M=d?d.ground||S:u.alt_baro==="ground"||S,A=M?v:Math.max(d?.h??p-this.stage.groundM,v),E=u.track??u.true_heading??(M?void 0:Qw(x,_,g,b))??(x?x.trk*180/Math.PI:0),w={t:_,x:g,y:b,z:A,v:(u.gs??0)*Kr,trk:E*Math.PI/180,climb:M?0:d?.vs??(u.baro_rate??u.geom_rate??0)*gi/60,ground:M,...M&&u.true_heading!=null?{hdg:u.true_heading*Math.PI/180}:{}};let y=this.live.get(u.hex);const C=u.cr?.look;let F="",U;if(C?.model&&(F=C.key,U=C.model),y&&U&&F!==y.key&&(y.key=F,y.want=U),!y&&this.fallback){if(!U)continue;const N={key:F,want:U},Q=this.protoFor(N),re=this.dress(Q);this.scene.add(re);const ee=document.createElement("div");ee.className="tag",this.labels.appendChild(ee),y={key:F,want:U,proto:Q,hex:u.hex,name:"",label:"",labelHead:"",obj:re,fixes:[],shown:new L(g,A,-b),heading:w.trk,pitch:0,ground:M,seen:Date.now(),tag:ee},this.live.set(u.hex,y)}if(!y)continue;const B=this.protoFor(y);if(B!==y.proto&&!(B===mi&&y.proto!==mi)){const N=this.dress(B);N.position.copy(y.obj.position),N.rotation.copy(y.obj.rotation),this.scene.remove(y.obj),this.scene.add(N),y.obj=N,y.proto=B,y.casts=void 0}const k=y.fixes[y.fixes.length-1],I=u.true_heading!=null&&u.track!=null&&!M?Hi(u.true_heading*Math.PI/180,u.track*Math.PI/180):null;y.crab=I!=null&&Math.abs(I)<=30*Math.PI/180?(y.crab??0)+(I-(y.crab??0))*.35:0;const G=!k||w.t-k.t>=$w;if(k&&G&&k.ground!==w.ground&&(y.phase=w.ground?"arriving":"leaving"),!k&&M){const N=u.cr?.trail??[],Q=[];for(let ee=0;ee+2<N.length;ee+=3)N[ee]<w.t-1e3&&N[ee]>w.t-6e4&&Q.push({t:N[ee],x:N[ee+1],y:N[ee+2],z:Et(this.stage,N[ee+1],N[ee+2]),v:0,trk:w.trk,climb:0,ground:!0});const re=[...Q,w];for(let ee=0;ee<Q.length;ee++){const V=re[ee+1],Z=V.x-Q[ee].x,X=V.y-Q[ee].y;Q[ee].v=Math.hypot(Z,X)/Math.max((V.t-Q[ee].t)/1e3,.5),Q[ee].trk=Math.atan2(Z,X)}y.fixes.push(...Q)}G&&(y.fixes.push(w),y.curveChanged=!0,y.fixes.length>10&&y.fixes.splice(0,y.fixes.length-10)),k||y.shown.copy(this.at(y,Date.now()-Vi).pos),y.seen=Date.now(),y.ac=u,y.ghost=u.ghost,y.summon=u.summon,y.name=u.summon?u.summon.airline:(u.flight??u.r??u.hex).trim(),y.labelHead=u.ghost?`<i class="gh">GHOST</i> ${$r(y.name)}<small>${u.ghost.year} · ${$r(u.ghost.from)} → ${$r(u.ghost.to)}`:u.summon?`<i class="sm">SUMMONED</i> ${$r(u.summon.airline)}<small>${[u.summon.scheme,u.summon.typeName].filter(Boolean).map(N=>$r(N)).join(" · ")}`:`${y.name}<small>${u.staged?"staged · ":""}${pS(u)}`,y.tag.classList.toggle("ghost",!!u.ghost),y.tag.classList.toggle("summon",!!u.summon),!u.ghost&&!u.summon&&l++}const f=u=>{const d=u.fixes.at(-1);return Date.now()-u.seen>Vi+4e4||!u.ghost&&!u.summon&&!!d&&!d.ground&&o-d.t>Em};for(const[u,d]of this.live)f(d)&&(this.scene.remove(d.obj),d.pool&&this.scene.remove(d.pool),d.tag.remove(),this.live.delete(u));return this.sweep(),l}fadeOut(e,t){let n=e.obj.userData.out;if(t>=1){if(n){for(const[s,r,a]of n)s.material=r,a.dispose();e.obj.userData.out=void 0}return}if(!n){n=[];const s=r=>!!r&&r!==e.obj&&(r.name==="shade"||!!r.userData.beam||!!r.userData.pool||s(r.parent));e.obj.traverse(r=>{const a=r;if(!a.isMesh||Array.isArray(a.material)||s(a))return;const o=a.material.clone();o.transparent=!0,n.push([a,a.material,o]),a.material=o}),e.obj.userData.out=n}for(const[,s,r]of n)r.opacity=s.opacity*t}dropGhosts(e){for(const[t,n]of this.live)(n.ghost||n.summon)&&!e.has(t)&&(this.scene.remove(n.obj),n.pool&&this.scene.remove(n.pool),n.tag.remove(),this.live.delete(t))}setGhosts(e){this.showGhosts=e,e||this.dropGhosts(new Set([...this.live.values()].filter(t=>t.summon).map(t=>t.hex)))}at(e,t){const n=e.fixes,s=Math.max(0,n.findLastIndex(f=>f.t<=t)),r=n[s],a=n[s+1];if(a&&a.t-r.t>500&&a.t-r.t<9e4&&t>=r.t){const f=(a.t-r.t)/1e3,u=(t-r.t)/(a.t-r.t),d=u*u*u-2*u*u+u,g=-2*u*u*u+3*u*u,b=u*u*u-u*u;let m=[Math.sin(r.trk)*r.v,Math.cos(r.trk)*r.v],p=[Math.sin(a.trk)*a.v,Math.cos(a.trk)*a.v];if(r.ground&&a.ground&&r.v<40*Kr&&a.v<40*Kr){const F=Math.hypot(a.x-r.x,a.y-r.y),U=2*F/f,B=(k,I,G)=>{const N=I&&k.t-I.t<3e4?I:k,Q=G&&G.t-k.t<3e4?G:k,re=Q.x-N.x,ee=Q.y-N.y,V=Math.hypot(re,ee),Z=Math.min(k.v,U);return V>.5&&Z>.3?[re/V*Z,ee/V*Z]:[0,0]};m=B(r,n[s-1],a),p=B(a,r,n[s+2])}const v=r.x+m[0]*d*f+(a.x-r.x)*g+p[0]*b*f,x=r.y+m[1]*d*f+(a.y-r.y)*g+p[1]*b*f,_=r.z+r.climb*d*f+(a.z-r.z)*g+a.climb*b*f,S=3*u*u-4*u+1,M=-6*u*u+6*u,A=3*u*u-2*u,E=m[0]*S*f+(a.x-r.x)*M+p[0]*A*f,w=m[1]*S*f+(a.y-r.y)*M+p[1]*A*f,y=Math.hypot(E,w)>.5?Math.atan2(E,w):r.trk+Hi(a.trk,r.trk)*u,C=r.hdg!=null&&a.hdg!=null?r.hdg+Hi(a.hdg,r.hdg)*u:void 0;return{pos:new L(v,_,-x),trk:y,climb:r.climb+(a.climb-r.climb)*u,ground:r.ground&&a.ground,v:r.v+(a.v-r.v)*u,hdg:C}}const o=t<r.t?r:n[n.length-1],l=o.ground?Math.max(0,Math.min((t-o.t)/1e3,300)):Math.max(-Vi,Math.min((t-o.t)/1e3,300));let h=o.v*l,c=o.v;if(o.ground&&o.v<40*Kr)h=o.v*3*(1-Math.exp(-l/3)),c=o.v*Math.exp(-l/3);else if(o.ground){const f=Math.max(2,o.v/6),u=o.v/f,d=Math.min(l,u);h=o.v*d-f*d*d/2,c=o.v-f*d}return{pos:new L(o.x+Math.sin(o.trk)*h,o.z+o.climb*l,-(o.y+Math.cos(o.trk)*h)),trk:o.trk,climb:o.climb,ground:o.ground,v:c,hdg:o.hdg}}busyNear(e){for(const t of this.live.values()){if((t.fixes[t.fixes.length-1]?.v??0)<3)continue;const s=t.obj.position.distanceTo(e);if(s<300||!t.ground&&s<1500)return!0}return!1}pick(e,t,n,s,r){for(const d of this.tagRects)if(e>=d.r[0]-4&&e<=d.r[2]+4&&t>=d.r[1]-4&&t<=d.r[3]+4)return d.hex;const a=new IM;a.setFromCamera(new se(e/s*2-1,1-t/r*2),n);const o=[...this.live.values()].map(d=>d.obj),l=d=>{for(;d;d=d.parent)if(!d.visible||d.userData.pool||d.userData.beam)return!1;return!0},h=[];for(const d of o)d.traverse(g=>{g.isMesh&&!g.geometry.userData.freed&&h.push(g)});const c=a.intersectObjects(h,!1).find(d=>d.object.isMesh&&!d.object.isSprite&&l(d.object));if(c)for(const d of this.live.values()){let g=c.object;for(;g&&g!==d.obj;)g=g.parent;if(g)return d.hex}let f=null;const u=new L;for(const d of this.live.values())for(const g of[2,25]){if(u.set(d.shown.x,d.shown.y+g,d.shown.z).project(n),u.z>1)continue;const b=Math.hypot((u.x+1)/2*s-e,(1-u.y)/2*r-t-(g===25?-12:0));b<40&&(!f||b<f.d)&&(f={hex:d.hex,d:b})}return f?.hex??null}groundHeading(e,t,n,s){const r=e.gh&&s>=e.gh.at&&s-e.gh.at<5?e.gh:void 0;if(!t.ground&&(!r||s-r.groundAt>8))return e.gh=void 0,e.steer=void 0,e.steerOff=void 0,null;const a=this.at(e,n-500).pos,o=(t.pos.x-a.x)/.5,l=-(t.pos.z-a.z)/.5,h=Math.hypot(o,l),c=e.ac?.cr?.nose,f=Math.atan2(o,l),u=r&&h<4&&Math.abs(Hi(f,r.heading))>120*Math.PI/180,d=this.wheelbase(e),g=Math.min(Math.max(s-(e.steer?.at??s),0),1);if(t.ground&&d&&c==null){const x=t.pos.x,_=-t.pos.z,S=e.ac?.cr?.story?.at(-1)?.text.startsWith("Pushing back"),M=r?.heading??t.hdg??(S?t.trk+Math.PI:t.trk);let A,E,w=0,y=0,C;h>3&&Math.abs(Hi(f,M))>120*Math.PI/180?e.wrongSince??=s:e.wrongSince=void 0;const F=e.wrongSince!==void 0&&s-e.wrongSince>2.5;if(F&&(e.wrongSince=void 0),!e.steer||s-e.steer.at>2||F)C=F?f:M,A=x-d.base*Math.sin(C),E=_-d.base*Math.cos(C);else{const B=x-e.steer.nx,k=_-e.steer.ny;if(h<3&&Math.hypot(B,k)>.02&&B*Math.sin(M)+k*Math.cos(M)<0){const I=8*Math.PI/180*g;C=M+vt.clamp(Hi(Math.atan2(B,k)+Math.PI,M),-I,I);const G=Math.sin(C),N=Math.cos(C),Q=B*G+k*N;A=e.steer.mx+G*Q,E=e.steer.my+N*Q,e.back={dist:(e.back?.dist??0)-Q,last:s,on:e.back?.on,fwd:0};const re=x-d.base*G-A,ee=_-d.base*N-E,V=Math.hypot(re,ee),Z=V>.5*g?.5*g/V:1;A+=re*Z,E+=ee*Z,w=A+d.base*G-x,y=E+d.base*N-_}else{if(e.back){const Z=Math.hypot(B,k);e.back.fwd+=Z,e.back.on||(e.back.dist=Math.max(0,e.back.dist-Z))}const I=Math.hypot(e.steer.sx,e.steer.sy),G=I>.5*g?1-.5*g/I:0;w=e.steer.sx*G,y=e.steer.sy*G;const N=x+w,Q=_+y,re=N-e.steer.mx,ee=Q-e.steer.my,V=Math.hypot(re,ee);A=V>.01?N-d.base*re/V:e.steer.mx,E=V>.01?Q-d.base*ee/V:e.steer.my,C=Math.atan2(N-A,Q-E)}}const U=e.steer?Math.min(1,e.steer.w+g/15):0;return e.steer={mx:A,my:E,nx:x,ny:_,sx:w,sy:y,w:U,at:s},e.steerOff=d.nose*U,e.gh={heading:C,at:s,groundAt:s,turning:!1},C}if(e.steer){const x=e.steer.w-g/(t.ground?15:3),_=Math.hypot(e.steer.sx,e.steer.sy),S=_>.5*g?1-.5*g/_:0;(x>0||_>.05)&&d?(e.steer={...e.steer,w:Math.max(x,0),sx:e.steer.sx*S,sy:e.steer.sy*S,at:s},e.steerOff=d.nose*Math.max(x,0)):(e.steer=void 0,e.steerOff=void 0)}const b=c!=null&&h<1?c*Math.PI/180:t.ground&&t.hdg!=null?t.hdg:h>1?u?f+Math.PI:f:c!=null?c*Math.PI/180:r?.heading??t.trk;let m=b,p=!1,v;if(r){const x=Hi(b,r.heading),_=(30-22*vt.clamp((h-8)/32,0,1))*Math.PI/180*(s-r.at);if(!t.ground||r.turning)p=!t.ground||Math.abs(x)>.5*Math.PI/180;else if(Math.abs(x)>3*Math.PI/180){const S=x>0?1:-1;v=r.off?.side===S?r.off:{since:s,side:S},p=s-v.since>=.6,p&&(v=void 0)}m=p?r.heading+vt.clamp(x,-_,_):r.heading}return e.gh={heading:m,at:s,groundAt:t.ground?s:r?.groundAt??s,turning:p,off:v},m}wheelbase(e){const t=e.proto.contacts.map(([r])=>r);if(!t.length)return null;const n=e.proto.noseGearX??Math.min(...t),s=Math.max(...t)-n;return s>3?{base:s,nose:n}:null}lightN=0;lightPos=new Float32Array(3*600);lightCol=new Float32Array(3*600);lightSize=new Float32Array(600);lightGeo=(()=>{const e=new Qe;return e.setAttribute("position",new nt(this.lightPos,3)),e.setAttribute("color",new nt(this.lightCol,3)),e.setAttribute("psize",new nt(this.lightSize,1)),e})();lightsObj;light(e,t,n,s){if(this.lightN>=600)return;const r=this.lightN++,a=new Ae(t);this.lightPos.set([e.x,e.y,e.z],r*3),this.lightCol.set([a.r*n,a.g*n,a.b*n],r*3),this.lightSize[r]=s}lightsDone(){if(!this.lightsObj){const e=new Sn({size:1,vertexColors:!0,map:this.glow,transparent:!0,blending:hn,depthWrite:!1});e.onBeforeCompile=t=>{t.vertexShader=`attribute float psize;
`+t.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},this.lightsObj=new An(this.lightGeo,e),this.lightsObj.frustumCulled=!1,this.scene.add(this.lightsObj)}this.lightGeo.setDrawRange(0,this.lightN);for(const e of["position","color","psize"])this.lightGeo.getAttribute(e).needsUpdate=!0}orbN=0;orbPos=new Float32Array(3*300);orbSize=new Float32Array(300);orbCol=new Float32Array(3*300);orbGeo=(()=>{const e=new Qe;return e.setAttribute("position",new nt(this.orbPos,3)),e.setAttribute("psize",new nt(this.orbSize,1)),e.setAttribute("color",new nt(this.orbCol,3)),e})();orbObj;orbDay=kd(!1);orbNight=kd(!0);orb(e,t,n){if(this.orbN>=300)return;const s=this.orbN++,r=new Ae(n);this.orbPos.set([e.x,e.y,e.z],s*3),this.orbSize[s]=t*Math.min(devicePixelRatio,2),this.orbCol.set([r.r,r.g,r.b],s*3)}orbsDone(){if(!this.orbObj){const e=new Sn({size:1,map:this.orbDay,vertexColors:!0,sizeAttenuation:!1,transparent:!0,depthWrite:!1});e.onBeforeCompile=t=>{t.vertexShader=`attribute float psize;
`+t.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},this.orbObj=new An(this.orbGeo,e),this.orbObj.frustumCulled=!1,this.orbObj.renderOrder=3,this.scene.add(this.orbObj)}this.orbObj.material.map=this.night>.5?this.orbNight:this.orbDay,this.orbGeo.setDrawRange(0,this.orbN),this.orbGeo.getAttribute("position").needsUpdate=!0,this.orbGeo.getAttribute("psize").needsUpdate=!0,this.orbGeo.getAttribute("color").needsUpdate=!0}poolTex=yS();puffs=[];smoke=ni();puff(e,t){const n=performance.now()/1e3,s=new L(Math.cos(e.heading),0,Math.sin(e.heading)).multiplyScalar(e.proto.span*.35);for(const[r,a]of[[0,0],[1,.15],[-1,.15]]){const o=new xh(new Zo({map:this.smoke,color:new Ae(.88,.88,.88),transparent:!0,depthWrite:!1,opacity:0})),l=new L(e.shown.x,t+.8,e.shown.z).addScaledVector(s,r);o.position.copy(l),this.scene.add(o),this.puffs.push({sp:o,at:n,start:l,lag:a})}}puffFrame(e,t,n){this.puffs=this.puffs.filter(s=>{const r=(e-s.at-s.lag)/3.5;if(r>=1)return this.scene.remove(s.sp),s.sp.material.dispose(),!1;const a=Math.max(r,0),o=1.5+5.5*Math.sqrt(a),l=t.fov*Math.PI/180/n*s.sp.position.distanceTo(t.position);return s.sp.position.set(s.start.x,s.start.y+2.5*a,s.start.z),s.sp.scale.setScalar(Math.max(o,2.5*l)),s.sp.material.opacity=r<0?0:.55*(1-a)**1.5*(1-.65*this.night),!0})}blips(e=2){return[...this.live.values()].map(t=>({id:t.hex,name:t.ghost?"Ghost":t.summon?"Summoned":t.name,bearing:(Math.atan2(t.shown.x,-t.shown.z)*180/Math.PI+360)%360,track:t.heading*180/Math.PI,km:Math.hypot(t.shown.x,t.shown.z)/1e3,ground:t.ground,upM:t.shown.y+4-e,sel:t.hex===this.selected,vis:t.vis??0}))}frame(e,t,n){const s=performance.now()/1e3,r=new L,a=performance.timeOrigin+performance.now()-Vi;this.buildNext(),this.puffFrame(s,e,n),this.lightN=0,this.orbN=0,this.tugs.begin();const o=new Set,l=Date.now()-Vi,h=[];for(const c of this.live.values()){if(!c.fixes.length)continue;const f=this.protoFor(c);if(f!==c.proto){const he=this.dress(f);this.scene.remove(c.obj),this.scene.add(he),c.obj=he,c.proto=f,c.casts=void 0}const u=this.at(c,a),d=Et(this.stage,u.pos.x,-u.pos.z);(u.ground||u.pos.y<d)&&(u.pos.y=d);const g=u.pos.clone(),b=c.last!==void 0&&s-c.last<1;if(b||(c.off=void 0,c.armed=!1),b&&c.lastRaw&&c.lastT!==void 0&&c.curveChanged){const he=this.at(c,c.lastT),Ue=he.pos,O=Et(this.stage,Ue.x,-Ue.z);(he.ground||Ue.y<O)&&(Ue.y=O);const ye=c.lastRaw.clone().sub(Ue);if(ye.length()>.5){const fe=(c.off?c.off.v.clone().multiplyScalar(To(c.off,s)):new L).add(ye),Ee=Math.max(u.v,5);c.off={v:fe,at:s,secs:Math.min(60,Math.max(7,3*fe.length()/Ee))}}}const m=c.lastRaw,p=c.last;if(c.curveChanged=!1,c.lastRaw=g,c.lastT=a,c.last=s,c.off&&u.ground&&b&&m&&p!==void 0){const he=new L(Math.sin(c.heading),0,-Math.cos(c.heading)),Ue=c.off.v.dot(he),O=g.clone().sub(m).dot(he);Ue>0&&O>0&&O+(To(c.off,s)-To(c.off,p))*Ue<0&&(c.off.at+=s-p)}if(c.off){const he=To(c.off,s);u.pos.addScaledVector(c.off.v,he),he<=0&&(c.off=void 0)}const v=Et(this.stage,u.pos.x,-u.pos.z);if(u.pos.y=u.ground?v:Math.max(u.pos.y,v),u.ground&&!c.ground&&b&&c.shown.y-v>.05&&(c.settle={h:Math.min(c.shown.y-v,3),at:s},c.off&&(c.off.v.y=0)),c.settle){const he=1-(s-c.settle.at)/.6;he>0&&u.ground?u.pos.y=v+c.settle.h*he*he:c.settle=void 0}if(c.shown.copy(u.pos),c.heading=this.groundHeading(c,{...u,pos:g},a,s)??u.trk,c.ground=u.ground,c.steerOff||c.steer){const he=c.steerOff??0;c.shown.x+=Math.sin(c.heading)*he+(c.steer?.sx??0),c.shown.z-=Math.cos(c.heading)*he+(c.steer?.sy??0)}const x=u.v,_=u.pos.y-d,S=u.climb*60/gi,M=x/Kr;c.kt=M;const A=!u.ground&&M>60&&S<-50&&_>.3,E=u.ground||_<2.4&&S<300&&!A,w=he=>vt.clamp(he,0,1);let y=E?0:Math.atan2(u.climb,Math.max(x,30))+(2.5+2.5*w((250-M)/80)+3*w((S-300)/1200))*Math.PI/180;if(A&&_<12&&(y+=2*w((12-_)/10)*Math.PI/180),_<3&&M>80){const he=this.at(c,a+3500),Ue=he.pos.y-Et(this.stage,he.pos.x,-he.pos.z);!he.ground&&Ue>1.5&&(y=Math.max(y,9*Math.PI/180))}!E&&S>300&&_<60&&M>80&&(y=Math.max(y,9*Math.PI/180));const C=Math.min(s-(c.pitchAt??s),.5);c.pitchAt=s;const F=(E&&y<c.pitch&&M>40?1.5:3)*Math.PI/180*C;c.pitch+=vt.clamp((y-c.pitch)*(1-Math.exp(-C/1.2)),-F,F),c.obj.position.set(c.shown.x,c.shown.y-c.proto.bottom,c.shown.z);const U=c.shown.y-d;c.proto.length&&(c.pool||(c.pool=new Ke(_S,new sn({map:this.poolTex,color:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),c.pool.renderOrder=1,this.scene.add(c.pool)),c.pool.position.set(c.shown.x,d+.15,c.shown.z),c.pool.rotation.set(-Math.PI/2,0,-c.heading),c.pool.scale.set(c.proto.span*.45,c.proto.length,1),c.pool.material.opacity=.5*(.5+.5*(1-this.night))*Math.max(0,1-U/40)*(c.alpha??1),c.pool.visible=U<40),U>3?c.armed=!0:c.armed&&U<=.15&&!c.settle&&(c.armed=!1,u.climb<=.5&&this.puff(c,d)),c.lastAgl=U;const B=c.fixes[c.fixes.length-1],k=c.ghost||c.summon?fS(c.ac,Date.now()-Vi):B.ground?1:Jw(Date.now()-B.t),I=c.alpha=k<(c.alpha??1)?k:Math.min(k,(c.alpha??1)+C),G=c.obj.userData.fade;if(G){const he=Math.min((s-G.start)/1,1),Ue=he>=1&&I>=1;for(const[O,ye,ne]of G.swaps)ne.opacity=ye.opacity*he*he*(3-2*he)*I,Ue&&(O.material=ye,ne.dispose());Ue&&(c.obj.userData.fade=void 0)}else this.fadeOut(c,I);const N=this.at(c,a-1e3).trk,Q=Hi(u.trk,N);let re=E?0:Math.atan(x*Q/9.81);Math.abs(re)<3*Math.PI/180&&(re=0),re=vt.clamp(re,-35*Math.PI/180,35*Math.PI/180),c.roll=(c.roll??0)+(re-(c.roll??0))*(1-Math.exp(-C/1.5)),c.crabNow=(c.crabNow??0)+((E?0:c.crab??0)-(c.crabNow??0))*(1-Math.exp(-C/2)),c.seed??=[...c.hex].reduce((he,Ue)=>he*31+Ue.charCodeAt(0)&65535,0)/6553.6;const ee=(he,Ue)=>Math.sin(s*2*Math.PI/he+c.seed*Ue),V=w((6e3-(u.pos.y+this.stage.groundM)/gi)/5e3),Z=(E?0:(.25+.75*V)*(c.hex===this.selected?1.4:.8))*Math.PI/180,X=Z*(1.3*ee(5.3,1.7)+.6*ee(2.9,3.1)+.3*ee(1.7,5.3)),ie=Z*(.35*ee(6.1,2.3)+.2*ee(3.7,4.1)),Y=Z*(.4*ee(7.3,2.9)+.2*ee(4.3,1.3));if(c.obj.rotation.set(0,-(Math.PI/2+c.heading+c.crabNow+Y),0),c.obj.rotateZ(-(c.pitch+ie)),c.obj.rotateX(-(c.roll+X)),c.proto.contacts.length&&U<5){const he=-(c.pitch+ie),Ue=Math.min(...c.proto.contacts.map(([O,ye])=>O*Math.sin(he)+ye*Math.cos(he)));c.obj.position.y+=Math.max(0,c.proto.bottom-Ue)*(1-U/5)}dS&&this.checkGrounded(c,u,d,g,a);const J=c.ac?.cr,te=J?.push?[{t:J.push[0],text:"Pushing back"},{t:J.push[1],text:"Stopped"}]:J?.story;let ae=u.ground&&c.proto.length?J1(te,l):null;const be=c.back;if(be&&(!u.ground||be.fwd>3||s-be.last>20)&&(be.on&&be.on>0?be.on=-s:be.on||(c.back=void 0)),!ae&&u.ground&&c.proto.length&&c.back){const he=c.back;if(!he.on&&he.dist>4&&(he.on=s),he.on&&he.on>0)ae={alpha:Math.min(1,(s-he.on)/2.5),off:0};else if(he.on&&he.on<0){const Ue=(s+he.on)/6;Ue<1?ae={alpha:Math.min(1,(1-Ue)/.5),off:Ue}:c.back=void 0}}if(ae){c.obj.updateMatrixWorld();const he=c.obj.matrixWorld.clone().multiply(new Je().makeTranslation(c.proto.noseGearX??0,c.proto.bottom,0)),Ue=this.tugs.place(c.hex,he,{alpha:ae.alpha*I,off:ae.off});if(o.add(c.hex),this.night>.05)for(const[O,ye]of Q1.entries())Math.sin(s*2*Math.PI*.9+O*Math.PI)>0&&this.light(ye.clone().applyMatrix4(Ue),16753178,ae.alpha*I*Math.min(1,this.night*2),.6/Math.tan(e.fov*Math.PI/360))}const Se=u.ground&&M<1.5,$=u.ground&&M>=35,oe=new se(e.position.x-c.shown.x,-(e.position.z-c.shown.z)),D=new se(Math.sin(c.heading),Math.cos(c.heading)),Re=c.shown.distanceTo(e.position),pe=oe.length()>1?oe.clone().normalize().dot(D):0;let xe=0;if((!u.ground||$)&&c.shown.y/gi<1e4&&x>($?10:30)){const he=vt.clamp((pe-.7)/.27,0,1),Ue=vt.clamp((25e3-Re)/21e3,0,1);xe=Math.max(he*he*(.25+.75*Ue),$?.35:.2)}const _e=Math.cos(35*Math.PI/180),Ge=vt.clamp((pe-_e)/(1-_e),0,1),we=u.ground&&!Se&&this.night>.05,P=Math.max(c.shown.y,0)/gi,T=u.climb*60/gi,K=T>300||c.phase==="leaving"&&P<3e3&&T>-300,ce=u.ground?1:vt.clamp(K?(350-P)/250:(2200-P)/400,0,1),me=e.fov*Math.PI/180/n*c.obj.position.distanceTo(e.position);for(const he of c.obj.children){if(he.name.startsWith("pivot-gear")){he.visible=ce>.02,he.scale.y=Math.max(ce,.02);continue}if(he.userData.beam){const Ue=he.material;Ue.uniforms.k.value=xe*this.night*I,he.visible=xe*this.night*I>.01;continue}if(he.userData.pool){he.material.opacity=.5*this.night*I,he.visible=we;continue}}const le=c.shown.distanceTo(e.position)<this.shadowRange.m&&(c.lastAgl??0)<this.shadowRange.agl&&I>.6;if(le!==c.casts){c.casts=le;const he=c.obj.getObjectByName("shade");he&&(he.visible=le);for(const Ue of c.obj.children)Ue.name.startsWith("pivot")&&Ue.traverse(O=>{O.isMesh&&(O.castShadow=le)})}c.obj.updateMatrixWorld();const ke=c.asPlane===!1?[]:c.obj.userData.phases;c.asPlane!==!1&&c.proto.navs.forEach((he,Ue)=>{const O=he.kind,ye=s+(ke?.[Ue]??0);if(c.ghost&&(O==="beacon"||O==="strobe"))return;let ne=O==="steady"?1:O==="beacon"?!Se&&ye%1.1<.12?1:0:O==="strobe"?(!u.ground||$)&&ye%1.3<.06?1:0:O==="landing"?xe:we?.9*(.35+.65*Ge):0;if(O==="steady"&&this.night<.05&&(ne=0),ne<=.01)return;const fe=O==="steady"?this.night:O==="landing"||O==="taxi"?Math.min(1,ne*(.45+.55*this.night)):.35+.65*this.night,Ee=O==="landing"?vt.clamp((pe-.7)/.27,0,1):O==="taxi"?Ge:0,Le=O==="steady"?1:O==="landing"?1.6*(.35+.65*Ee):O==="taxi"?1.3*(.4+.6*Ee):1.4,et=O==="landing"?1+1.7*ne*Ee*(this.night>.5?1.5:1):O==="taxi"?1+2*Ge:1;let St=Le*et*Math.max(1.2,5*me)*(.5+.5*this.night);(O==="landing"||O==="taxi")&&(St=Math.min(St,(8+26*Ee*Math.min(ne*1.4,1))*me));const It=c.obj.localToWorld(he.at.clone());let mt=1,zt=0;if(O==="landing"){const jt=c.obj.worldToLocal(e.position.clone()),Nn=Math.atan2(jt.z,Math.max(-jt.x,.001))*180/Math.PI;if(Math.sign(jt.z)!==Math.sign(he.at.z)&&(zt=vt.clamp((Math.abs(Nn)-1.5)/6,0,1)),zt>=1)return}if((O==="landing"||O==="taxi")&&Ee>0&&zt===0){const jt=e.position.clone().sub(It),Nn=jt.length(),ts=Math.min(c.proto.length*.7*Ee,Nn*.5);It.addScaledVector(jt.normalize(),ts),mt=(Nn-ts)/Nn}this.light(It,he.color,fe*(1-zt)*I,mt*St/Math.tan(e.fov*Math.PI/360))});const Te=c.obj.position.distanceTo(e.position),Pe=c.proto.span/Math.max(Te*2*Math.tan(e.fov*Math.PI/360),1)*n,rt=c.ground&&Math.hypot(c.shown.x,c.shown.z)<3500,ve=c.hex===this.selected;c.asPlane=c.proto!==mi&&(ve||rt||Pe>=(c.asPlane?7:9)),c.obj.visible=c.asPlane,c.pool&&(c.pool.visible=c.pool.visible&&c.asPlane);const De=c.obj.getObjectByName("hi"),Ve=c.obj.getObjectByName("lo");if(De&&Ve){const he=Pe>=(De.visible?130:180);De.visible=he,Ve.visible=!he}if(!c.obj.userData.simple){let he=!0;for(const Ue of["lo","shade"]){const O=c.obj.getObjectByName(Ue),ye=c.proto.obj.getObjectByName(Ue);!O||!ye||(O.children.forEach((ne,fe)=>{const Ee=ye.children[fe]?.geometry;Ee&&(ne.geometry=Ee)}),ye.children.some((ne,fe)=>ne.geometry===De?.children[fe]?.geometry&&(ne.geometry.index?.count??ne.geometry.getAttribute("position").count)>=3e3&&!Array.isArray(ne.material))&&(he=!1))}he&&(c.obj.userData.simple=!0)}const Ze=Math.atan2(c.shown.y-e.position.y,Math.hypot(c.shown.x-e.position.x,c.shown.z-e.position.z))*180/Math.PI;if(c.vis=aS(cS(c.ac?.t),Te,Ze),!c.asPlane){const he=Math.max(Te/1e3,.1),Ue=Math.min(12,he>15?Math.max(7,22-Te/2500):16*Math.sqrt(15/he));I>.05&&this.orb(c.shown,Ue*I,oS[c.vis])}c.asPlane?r.copy(c.proto.crown).applyMatrix4(c.obj.matrixWorld):r.copy(c.shown),r.project(e);const Ne=c.hex===this.selected,it=r.z<1&&Math.abs(r.x)<1.2&&Math.abs(r.y)<1.2&&(Ne||this.showLabels)&&c.proto!==mi;if(c.tag.style.display=it&&I>.02?"":"none",c.tag.classList.toggle("sel",Ne),c.tag.style.opacity=I<1?I.toFixed(2):"",it){const he=c.ground||c.shown.y<3;if(!Ne)c.hidden=void 0;else if(!c.hiddenAt||s-c.hiddenAt>.5||s<c.hiddenAt){c.hiddenAt=s;const ye=new L(c.shown.x,c.shown.y+2.5,c.shown.z),ne=ye.clone().setY(c.shown.y+Math.max(5,c.proto.length*.25)),fe=Pd(this.stage,e.position,ye);c.hidden=fe&&Pd(this.stage,e.position,ne)?Ow(fe):null}c.label=`${c.labelHead}${he?` · ${uS(c.ac,c.kt??0)}`:` · ${(Math.round((c.shown.y+this.stage.groundM)/gi/100)*100).toLocaleString("en-US")} ft`}</small>${c.hidden?`<em class="hid">Behind ${c.hidden} from here</em>`:""}`,c.tag.dataset.l!==c.label&&(c.tag.innerHTML=c.label,c.tag.dataset.l=c.label,c.tagSize=void 0);const Ue=(r.x+1)/2*t,O=(1-r.y)/2*n;h.push({p:c,x:Ue,y:O-bS,ax:Ue,ay:O,sel:Ne,d:c.obj.position.distanceTo(e.position)})}}this.declutter(h),this.tugs.end(o),this.lightsDone(),this.orbsDone()}floaters=[];floating=new Set;checkGrounded(e,t,n,s,r){const a=e.obj.position.y+e.proto.bottom,o=a-n,l=e.fixes.findLast(u=>u.t<=r);if(!(e.ground||l?.ground&&t.v<30)||e.proto===mi||o<=2){o<1&&this.floating.delete(e.hex);return}if(this.floating.has(e.hex))return;this.floating.add(e.hex);const h=u=>Math.round(u*100)/100,c=Date.now(),f={hex:e.hex,name:e.name,at:new Date().toISOString(),up:h(o),floor:h(n),ground:t.ground,shown:e.shown.toArray().map(h),raw:s.toArray().map(h),off:e.off?{v:e.off.v.toArray().map(h),age:h(performance.now()/1e3-e.off.at),secs:h(e.off.secs)}:null,pitch:h(e.pitch*180/Math.PI),phase:e.phase,quiet:e.ac?.cr?.quiet,alt:e.ac?.alt_baro,fixes:e.fixes.map(u=>({ago:h((c-Vi-u.t)/1e3),x:h(u.x),y:h(u.y),z:h(u.z),climb:h(u.climb),ground:u.ground,v:h(u.v)}))};this.floaters.push(f),console.warn("[cargo-road] floating on the ground",JSON.stringify(f))}tagUnder(e,t){return this.tagRects.some(n=>e>=n.r[0]-4&&e<=n.r[2]+4&&t>=n.r[1]-4&&t<=n.r[3]+4)}tagRects=[];tagAt=performance.now();declutter(e){e.sort((a,o)=>Number(o.sel)-Number(a.sel)||a.d-o.d);const t=performance.now(),n=Math.min((t-this.tagAt)/1e3,.1);this.tagAt=t;const s=[],r=[];this.tagRects=[];for(const a of e){const[o,l]=a.p.tagSize??=[a.p.tag.offsetWidth,a.p.tag.offsetHeight],h=l+3,c=v=>[a.x-o/2-2,a.y-v*h-l-1,a.x+o/2+2,a.y-v*h+1],f=v=>{const x=c(v);return!s.some(_=>x[0]<_[2]&&x[2]>_[0]&&x[1]<_[3]&&x[3]>_[1])},u=a.p.tagLevel,g=(u!=null?[u,...[0,1,2,3,4,5].filter(v=>v!==u)]:[0,1,2,3,4,5]).find(f);if(g==null){if(a.p.tagMiss=(a.p.tagMiss??0)+1,!a.sel&&a.p.tagMiss>15){a.p.tag.style.display="none",a.p.tagLevel=void 0,a.p.tagLift=void 0;continue}if(!a.sel&&a.p.tagLevel==null){a.p.tag.style.display="none";continue}}else a.p.tagMiss=0,a.p.tagLevel=g;const b=a.p.tagLevel??0;s.push(c(b));const m=b*h;a.p.tagLift=a.p.tagLift==null?m:a.p.tagLift+(m-a.p.tagLift)*(1-Math.exp(-n/.1));const p=Math.max(a.y-a.p.tagLift,(a.p.tagSize?.[1]??0)+4);a.p.tag.style.transform=`translate3d(${a.x.toFixed(1)}px, ${p.toFixed(1)}px, 0) translate(-50%, -100%)`,this.tagRects.push({hex:a.p.hex,r:[a.x-o/2,p-l,a.x+o/2,p]}),a.ay-p>4&&r.push(`<line${a.p.hidden?' class="hid"':""} x1="${a.x.toFixed(1)}" y1="${p.toFixed(1)}" x2="${a.ax.toFixed(1)}" y2="${a.ay.toFixed(1)}"/>`)}this.leaders.innerHTML=r.join("")}}const bS=18,Hi=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e)),To=(i,e)=>{const t=Math.min(Math.max((e-i.at)/i.secs,0),1);return 1-t*t*(3-2*t)};function vS(i){const e=new Tt;e.userData.beam=!0;const t=new Kt({uniforms:{k:{value:0}},transparent:!0,depthWrite:!1,blending:hn,side:nn,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float k; varying vec2 vUv; void main(){ float a = pow(clamp(vUv.y, 0.0, 1.0), 2.5) * 0.22 * clamp(k, 0.0, 1.0); gl_FragColor = vec4(vec3(1.0, 0.97, 0.9) * a, a); }"}),n=new xc(7,90,24,1,!0).rotateZ(-Math.PI/2).translate(-45,0,0);for(const r of i){const a=new Ke(n,t);a.position.copy(r),a.rotation.z=-.05,e.add(a)}const s=new Ke(new Qe,t);return s.userData.beam=!0,s.add(e),s}function xS(i,e,t){const n=new Ke(new ii(70,30).rotateX(-Math.PI/2),new sn({map:i,color:16774617,transparent:!0,depthWrite:!1,blending:hn,opacity:.5}));return n.position.set(e.x-35,t+.2,0),n.userData.pool=!0,n.renderOrder=2,n}const _S=new ii(1,1);function yS(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d");for(const t of[1,.75,.5]){const n=e.createRadialGradient(32,32,0,32,32,32*t);n.addColorStop(0,"rgba(0,0,0,0.33)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new ri(i)}function kd(i){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d");if(i){const s=t.createRadialGradient(32,32,0,32,32,31);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.3,"rgba(255,255,255,0.8)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,64,64)}else{const s=t.createRadialGradient(32,32,14,32,32,31);s.addColorStop(0,"rgba(255,255,255,0.4)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,64,64),t.beginPath(),t.arc(32,32,21,0,Math.PI*2),t.fillStyle="rgba(0,0,0,0.35)",t.fill(),t.beginPath(),t.arc(32,32,19,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.beginPath(),t.arc(32,32,15,0,Math.PI*2),t.fillStyle="rgb(22,26,36)",t.fill()}const n=new ri(e);return n.colorSpace=pt,n}const $r=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Jr=90,MS="rgba(41,43,48,0.92)";class wS{constructor(e,t,n){this.turn=t,this.face=n,this.canvas.className="compass",e.appendChild(this.canvas),this.menu.className="pick",this.menu.hidden=!0,e.appendChild(this.menu),addEventListener("pointerdown",r=>{!this.menu.hidden&&!this.menu.contains(r.target)&&(this.menu.hidden=!0)},!0);const s=this.canvas;s.addEventListener("pointerdown",r=>{this.drag={x:r.clientX,moved:!1},s.setPointerCapture(r.pointerId)}),s.addEventListener("pointermove",r=>{if(!this.drag)return;const a=r.clientX-this.drag.x;Math.abs(a)>3&&(this.drag.moved=!0),this.drag.moved&&(this.turn(-a*(2*Jr)/s.clientWidth),this.drag.x=r.clientX)}),s.addEventListener("pointerup",r=>{const a=this.drag;if(this.drag=null,!a||a.moved)return;const o=s.getBoundingClientRect(),l=r.clientX-o.left,h=r.clientY-o.top,c=this.placed.map(f=>({b:f.b,d:Math.hypot(f.x-l,f.y-h)})).filter(f=>f.d<22).sort((f,u)=>f.d-u.d);c.length===1||c.length>1&&c[1].d-c[0].d>10?this.face(c[0].b):c.length>1&&this.choose(c.map(f=>f.b),r.clientX-o.left)})}canvas=document.createElement("canvas");ctx=this.canvas.getContext("2d");blips=[];placed=[];drag=null;menu=document.createElement("div");choose(e,t){this.menu.replaceChildren(...e.slice(0,8).map(n=>{const s=document.createElement("button");return s.innerHTML=`<b>${n.name}</b><small>${n.ground?"on the ground":`${Math.round(n.upM/.3048/100)*100} ft`} · ${n.km.toFixed(1)} km</small>`,s.addEventListener("click",()=>{this.menu.hidden=!0,this.face(n)}),s})),this.menu.style.left=`${Math.min(Math.max(t-90,0),this.canvas.clientWidth-180)}px`,this.menu.hidden=!1}set(e){this.blips=e}draw(e,t){const n=this.canvas,s=Math.min(devicePixelRatio,2),r=n.clientWidth,a=n.clientHeight;n.width!==Math.round(r*s)&&(n.width=Math.round(r*s),n.height=Math.round(a*s));const o=this.ctx;o.setTransform(s,0,0,s,0,0),o.clearRect(0,0,r,a),o.fillStyle=MS,SS(o,0,0,r,a,14),o.fill();const l=u=>r/2+xl(u-e)/Jr*(r/2),h=r*Math.min(t/(2*Jr),1);o.fillStyle="rgba(255,255,255,0.12)",o.fillRect(r/2-h/2,0,h,a),o.fillStyle="rgba(255,255,255,0.35)",o.fillRect(r/2-.5,0,1,a),o.fillStyle="rgba(255,255,255,0.25)",o.fillRect(10,a-9,r-20,1),o.textAlign="center",o.textBaseline="top";for(let u=0;u<360;u+=5){const d=xl(u-e);if(Math.abs(d)>Jr)continue;const g=l(u),b=["N","NE","E","SE","S","SW","W","NW"][u/45]??"";b?(o.font=`${b.length===1?800:600} 10px ui-rounded, -apple-system, system-ui, sans-serif`,o.fillStyle=b==="N"?"rgba(255,70,70,0.95)":"rgba(235,235,245,0.6)",o.fillText(b,g,4)):(o.fillStyle="rgba(235,235,245,0.25)",o.fillRect(g-.5,4,1,u%15===0?6:3))}o.textBaseline="alphabetic",o.font="600 10px -apple-system, system-ui, sans-serif",o.fillStyle="rgba(235,235,245,0.7)",o.textAlign="right",o.fillText(`${Math.round((e+360)%360)}°`,r-10,a-13),this.placed=[];const c=[...this.blips].sort((u,d)=>u.km-d.km),f=[];for(const u of[...c].reverse()){const d=xl(u.bearing-e),g=Math.abs(d)>Jr-4,b=g?d<0?16:r-16:l(u.bearing),m=u.ground?a-15:30-Math.min(8,8/Math.max(u.km,1)),p=u.ground?9:Math.max(10,18-u.km*.6),v=["#8e8e93","#ff9f0a","#30d158"][u.vis??0];if(o.save(),o.translate(b,m),o.rotate((u.track-e)*Math.PI/180),o.scale(p/20,p/20),o.fillStyle=v,o.globalAlpha=g?.6:1,o.fill(AS),o.restore(),g){o.fillStyle=v,o.globalAlpha=.8,o.beginPath();const x=d<0?-1:1;o.moveTo(b+x*11,m),o.lineTo(b+x*6,m-4),o.lineTo(b+x*6,m+4),o.fill(),o.globalAlpha=1}u.sel&&(o.strokeStyle="rgba(214,226,240,0.9)",o.lineWidth=1.5,o.beginPath(),o.arc(b,m,p*.75+3,0,Math.PI*2),o.stroke()),this.placed.push({b:u,x:b,y:m})}o.textAlign="center",o.font="600 9px -apple-system, system-ui, sans-serif",o.fillStyle="#fff";for(const u of this.placed.slice().reverse()){if(f.length>=3)break;const d=o.measureText(u.b.name).width,g=u.x-d/2,b=u.x+d/2;if(f.some(p=>g<p.x1+6&&b>p.x0-6))continue;const m=u.b.ground?u.y-8:u.y+16;o.fillText(u.b.name,Math.min(Math.max(u.x,d/2+6),r-d/2-6),m),f.push({x0:g,x1:b})}}}const xl=i=>(i+540)%360-180;function SS(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}const AS=new Path2D("M0,-10 C1.2,-10 1.5,-8 1.5,-6 L1.5,-2 L9,2.5 L9,4.5 L1.5,2.5 L1.2,7 L4,9 L4,10.3 L0,9.3 L-4,10.3 L-4,9 L-1.2,7 L-1.5,2.5 L-9,4.5 L-9,2.5 L-1.5,-2 L-1.5,-6 C-1.5,-8 -1.2,-10 0,-10 Z"),Ro=76,_l=.3048,ES=.9,TS="#c8102e",Co="#f6c400",Zr="#111111",Bd="#ffffff",RS={hold:{bg:TS,fg:Bd,border:Zr},location:{bg:Zr,fg:Co,border:Co},direction:{bg:Co,fg:Zr,border:null},distance:{bg:Zr,fg:Bd,border:null},boundary:{bg:Co,fg:Zr,border:null}};function CS(i,e,t,n){i.save(),i.translate(e,t),i.rotate(n*Math.PI/180),i.beginPath(),i.moveTo(0,-30),i.lineTo(20,-6),i.lineTo(7,-6),i.lineTo(7,30),i.lineTo(-7,30),i.lineTo(-7,-6),i.lineTo(-20,-6),i.closePath(),i.fill(),i.restore()}function PS(i,e){const t=RS[i],n='700 64px "Helvetica Neue", Arial, sans-serif',s=document.createElement("canvas").getContext("2d");s.font=n;const r=s.measureText(e.text).width,a=e.arrow===void 0?0:76,o=document.createElement("canvas"),l=Math.ceil(56+r+a);o.width=l,o.height=96;const h=o.getContext("2d");if(h.fillStyle=t.bg,h.fillRect(0,0,l,96),i==="boundary"){h.fillStyle=t.fg;for(const f of[20,36])h.fillRect(10,f,l-20,7);for(const f of[54,70])for(let u=10;u<l-10;u+=34)h.fillRect(u,f,Math.min(20,l-10-u),7);return o}t.border&&(h.strokeStyle=t.border,h.lineWidth=5,h.strokeRect(i==="hold"?2.5:8,i==="hold"?2.5:8,l-(i==="hold"?5:16),i==="hold"?91:80)),h.fillStyle=t.fg,h.font=n,h.textAlign="center",h.textBaseline="middle";const c=28+(e.arrow!==void 0&&e.arrowFirst?a:0);return h.fillText(e.text,c+r/2,52),e.arrow!==void 0&&CS(h,e.arrowFirst?28+a/2-6:28+r+a/2+6,48,e.arrow),o}class LS{faces=[];rect=new Map;aspect=new Map;add(e,t){const n=`${e}|${t.text}|${t.arrow??""}|${t.arrowFirst?1:0}`;if(!this.aspect.has(n)){const s=PS(e,t);this.faces.push({key:n,c:s}),this.aspect.set(n,s.width/s.height)}return n}build(){let n=0,s=0,r=0;const a=[];for(const f of this.faces)n+f.c.width+8>2048&&(n=0,s+=r+8,r=0),a.push([n,s]),n+=f.c.width+8,r=Math.max(r,f.c.height);const o=2**Math.ceil(Math.log2(s+r+8)),l=document.createElement("canvas");l.width=2048,l.height=o;const h=l.getContext("2d");this.faces.forEach((f,u)=>{const[d,g]=a[u];h.drawImage(f.c,d,g),h.drawImage(f.c,0,0,1,f.c.height,d-8/2,g,8/2,f.c.height),h.drawImage(f.c,f.c.width-1,0,1,f.c.height,d+f.c.width,g,8/2,f.c.height),this.rect.set(f.key,[d/2048,1-(g+f.c.height)/o,(d+f.c.width)/2048,1-g/o])});const c=new ri(l);return c.colorSpace=pt,c.anisotropy=8,c}}function IS(i,e,t){const n=ES,s=Et(e,i.at[0],i.at[1]),r=new Je().makeRotationY(-i.heading).setPosition(i.at[0],s,-i.at[1]),a=i.panels.map(c=>t.aspect.get(c)*n),o=a.reduce((c,f)=>c+f,0),l=[];for(const c of i.oneSided&&!i.backs?[!1]:[!1,!0]){let f=-o/2;i.panels.forEach((u,d)=>{const g=c&&i.backs?i.backs[d]:u,b=a[d];if(!g){f+=b;return}const[m,p,v,x]=t.rect.get(g),_=new ii(b,n),S=_.getAttribute("uv");for(let M=0;M<S.count;M++)S.setXY(M,m+S.getX(M)*(v-m),p+S.getY(M)*(x-p));_.translate(f+b/2,.45+n/2,.127),f+=b,c&&_.rotateY(Math.PI),l.push(_.applyMatrix4(r).toNonIndexed())})}const h=[new ln(o,n,.25).translate(0,.45+n/2,0)];for(const c of[-o/2+.3,o/2-.3])h.push(new rn(.05,.05,.45,6).translate(c,.22,0));return{faces:l,body:h.map(c=>(c.deleteAttribute("uv"),c.applyMatrix4(r).toNonIndexed()))}}const Rm=i=>Math.atan2(Math.sin(i),Math.cos(i)),jo=(i,e)=>Math.atan2(e[0]-i[0],e[1]-i[1]);function Po(i,e,t){const n=t[0]-e[0],s=t[1]-e[1],r=n*n+s*s||1,a=Math.max(0,Math.min(1,((i[0]-e[0])*n+(i[1]-e[1])*s)/r));return Math.hypot(i[0]-e[0]-n*a,i[1]-e[1]-s*a)}function DS(i,e){let t=!1;for(let n=0,s=e.length-1;n<e.length;s=n++){const[r,a]=e[n],[o,l]=e[s];a>i[1]!=l>i[1]&&i[0]<(o-r)*(i[1]-a)/(l-a)+r&&(t=!t)}return t}function Lo(i,e,t){const n=(jo(e,t)*180/Math.PI+360)%360,s=i.split("/"),r=a=>{const o=parseInt(a,10)*10%360;return Math.abs(Rm((o-n)*Math.PI/180))};return s.reduce((a,o)=>r(o)<r(a)?o:a).replace(/^0/,"")}function NS(i){const e=new Tt,t=[],n=new LS,s=[],r=i.taxiways??[],a=i.areas.filter(b=>!(b.rgb[1]-b.rgb[0]>.03)).map(b=>b.ring),o=(b,m)=>{let p=null,v=20;for(const x of r)for(let _=1;_<x.pts.length;_++){const S=Po(b,x.pts[_-1],x.pts[_]);S<v&&Math.abs(Math.cos(jo(x.pts[_-1],x.pts[_])-m))>.6&&(v=S,p=x.ref)}return p},l=b=>!i.runways.some(m=>Po(b,m.pts[0],m.pts[1])<m.w/2+40)&&!r.some(m=>m.pts.some((p,v)=>v>0&&Po(b,m.pts[v-1],p)<17))&&!a.some(m=>DS(b,m));for(const b of i.runways){const[m,p]=b.pts,v=Math.hypot(p[0]-m[0],p[1]-m[1]),x=(p[0]-m[0])/v,_=(p[1]-m[1])/v,S=E=>(E[0]-m[0])*x+(E[1]-m[1])*_,M=E=>-(E[0]-m[0])*_+(E[1]-m[1])*x;for(const E of i.paths){if(E.rgb[0]>.8)continue;const w=E.pts;if(w.some(C=>Math.abs(M(C))<b.w/2+5&&S(C)>-30&&S(C)<v+30))for(let C=1;C<w.length;C++){const F=Math.abs(M(w[C-1])),U=Math.abs(M(w[C]));if((F-Ro)*(U-Ro)>0)continue;const B=(Ro-F)/(U-F||1),k=[w[C-1][0]+(w[C][0]-w[C-1][0])*B,w[C-1][1]+(w[C][1]-w[C-1][1])*B],I=S(k);if(I<-20||I>v+20)continue;let G=w[C][0]-w[C-1][0],N=w[C][1]-w[C-1][1];const Q=Math.hypot(G,N)||1;G/=Q,N/=Q,U>F&&(G=-G,N=-N);const re=Math.atan2(G,N),ee=N,V=-G,Z=(m[0]-k[0])*ee+(m[1]-k[1])*V<(p[0]-k[0])*ee+(p[1]-k[1])*V,[X,ie]=Z?[Lo(b.ref,m,p),Lo(b.ref,p,m)]:[Lo(b.ref,p,m),Lo(b.ref,m,p)],Y=n.add("hold",{text:`${X}-${ie}`}),J=o(k,re),te=J?n.add("location",{text:J}):null,ae=E.w/2+4,be=n.add("boundary",{text:"    "});s.push({panels:te?[te,Y]:[Y],backs:te?[null,be]:[be],at:[k[0]-ee*ae,k[1]-V*ae],heading:re})}}const A=Math.floor(v/(1e3*_l));for(let E=1;E<A;E++){const w=E*1e3*_l;for(const y of[1,-1]){const C=Math.round((v-w)/(1e3*_l));if(C<1)continue;const F=n.add("distance",{text:String(C)}),U=(b.w/2+15)*y,B=[m[0]+x*w-_*U,m[1]+_*w+x*U];s.push({panels:[F],at:B,heading:Math.atan2(x,_)})}}}const h=new Map;r.forEach((b,m)=>b.pts.forEach((p,v)=>{const x=p.join();(h.get(x)??h.set(x,[]).get(x)).push({t:m,i:v})}));for(const[,b]of h){if(new Set(b.map(v=>r[v.t].ref)).size<2)continue;const m=r[b[0].t].pts[b[0].i];if(i.runways.some(v=>Po(m,v.pts[0],v.pts[1])<Ro+30))continue;const p=b.flatMap(({t:v,i:x})=>[x-1,x+1].filter(_=>_>=0&&_<r[v].pts.length).map(_=>({t:v,j:_,ref:r[v].ref,dir:jo(m,r[v].pts[_])})));for(const v of p){const x=r[v.t],_=v.j<b.find(I=>I.t===v.t).i?-1:1;let S=v.j,M=m,A=0,E=null;for(;S>=0&&S<x.pts.length;){const I=x.pts[S],G=Math.hypot(I[0]-M[0],I[1]-M[1]);if(!E&&A+G>=35){const N=(35-A)/G;E=[M[0]+(I[0]-M[0])*N,M[1]+(I[1]-M[1])*N]}if(A+=G,M=I,A>=60||(h.get(I.join())?.length??0)>1)break;S+=_}if(!E||A<60)continue;const w=jo(E,m),y=p.filter(I=>I!==v&&I.ref!==x.ref).map(I=>({ref:I.ref,rel:Rm(I.dir-w)})).filter(I=>Math.abs(I.rel)<150*Math.PI/180&&Math.abs(I.rel)>20*Math.PI/180).sort((I,G)=>I.rel-G.rel);if(!y.length)continue;const C=I=>Math.round(I*180/Math.PI/45)*45,F=I=>n.add("direction",{text:I.ref,arrow:C(I.rel),arrowFirst:I.rel<0}),U=[...y.filter(I=>I.rel<0).map(F),n.add("location",{text:x.ref}),...y.filter(I=>I.rel>0).map(F)],B=20,k=[E[0]-Math.cos(w)*B,E[1]+Math.sin(w)*B];l(k)&&s.push({panels:U,at:k,heading:w,oneSided:!0})}}const c=n.build(),f=[],u=[],d=[];for(const b of s){const m=IS(b,i,n);d.push(...m.body),(b.panels.every(v=>v.startsWith("location")||v.startsWith("distance"))&&!b.backs?u:f).push(...m.faces)}for(const[b,m]of[[f,.35],[u,.25]]){if(!b.length)continue;const p=new xt({map:c,roughness:.6,emissive:16777215,emissiveMap:c,emissiveIntensity:0});p.userData.nightGlow=m,t.push(p),e.add(new Ke(ti(b),p))}if(d.length){const b=new Ke(ti(d),new xt({color:2763306,roughness:.7}));b.castShadow=!0,b.userData.minorCaster=!0,e.add(b)}const g=[];for(const b of i.runways){const[m,p]=b.pts,v=Math.hypot(p[0]-m[0],p[1]-m[1]),x=(p[0]-m[0])/v,_=(p[1]-m[1])/v;for(let S=0;S<=v;S+=60)for(const M of[1,-1]){const A=m[0]+x*S-_*M*(b.w/2+1),E=m[1]+_*S+x*M*(b.w/2+1),w=Et(i,A,E);g.push(new rn(.04,.05,.3,5).translate(A,w+.15,-E),new qi(.09,6,4).translate(A,w+.35,-E))}}return g.length&&e.add(new Ke(ti(g.map(b=>b.toNonIndexed())),new xt({color:14275784,roughness:.4,metalness:.2}))),{group:e,glowing:t}}const US=305,FS=914,yl=30,OS=4,zd=730,kS=2e3,Io=30,BS=4.2,zS=300,GS=30,Ml=330,Gd=.2,Do=new Ae(1,.95,.85),wl=new Ae(1,.12,.08),HS=new Ae(.15,1,.35);function VS(i){const e=[],t=[],n=[],s=[],r=[0,0],a=(u,d,g,b,m=1,p=-1)=>{let v=1;if(b){const x=r[0]-u,_=r[1]-d,S=Math.hypot(x,_)||1,M=Math.abs((x*b[0]+_*b[1])/S);v=Gd+(1-Gd)*M**4}e.push(u,Et(i,u,d)+.4,-d),t.push(g.r,g.g,g.b),n.push(v*m),s.push(p)};for(const u of i.runways){const[d,g]=u.pts,b=Math.hypot(g[0]-d[0],g[1]-d[1]),m=[(g[0]-d[0])/b,(g[1]-d[1])/b],p=(r[0]-d[0])*m[0]+(r[1]-d[1])*m[1];for(let v=yl/2;v<b;v+=yl){const x=p<v?b-v:v,_=x<US||x<FS&&Math.round(v/yl)%2?wl:Do;a(d[0]+m[0]*v,d[1]+m[1]*v,_,m,.75)}for(const[v,x]of[[d,[-m[0],-m[1]]],[g,m]]){const _=(r[0]-v[0])*x[0]+(r[1]-v[1])*x[1]>0;for(let M=-u.w/2;M<=u.w/2+.1;M+=OS)a(v[0]-x[1]*M,v[1]+x[0]*M,_?HS:wl,x,.8);if(b<kS)continue;const S=Math.floor((zd-Ml)/Io)+1;for(let M=Io;M<=zd;M+=Io){const A=v[0]+x[0]*M,E=v[1]+x[1]*M,w=Math.abs(M-zS)<1,y=w?GS:BS,C=w?13:5;for(let F=0;F<C;F++){const U=-y/2+y*F/(C-1);a(A-x[1]*U,E+x[0]*U,Do,x,.8)}M>=Ml&&a(A,E,Do,x,1.6,(S-1-Math.round((M-Ml)/Io))/S)}}}for(let u=0;u<n.length;u++)for(let d=0;d<3;d++)t[u*3+d]*=n[u];const o=new Qe;o.setAttribute("position",new He(e,3)),o.setAttribute("color",new He(t,3)),o.setAttribute("flash",new He(s,1));const l={night:{value:0},time:{value:0}},h=new Sn({size:4,vertexColors:!0,map:ni(),sizeAttenuation:!1,transparent:!0,blending:hn,depthWrite:!1});h.onBeforeCompile=u=>{Object.assign(u.uniforms,l),u.vertexShader=`attribute float flash;
uniform float time;
varying float vOn;
`+u.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vOn = 1.0;
  if (flash >= 0.0) { float r = fract(time / 0.5) / 0.75; vOn = (r >= flash && r < flash + 0.09) ? 1.0 : 0.0; gl_PointSize *= 1.8; }`),u.fragmentShader=`uniform float night;
varying float vOn;
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb *= 1.6 * night * vOn;`)};const c=new An(o,h);c.frustumCulled=!1;const f=new Tt;return f.add(c),{group:f,set:(u,d)=>{l.night.value=u,l.time.value=d,f.visible=u>.02}}}const st=(i,e,t,n={})=>({h:i,along:e,across:t,...n}),WS=[{name:"Foshay Tower",lat:44.97447,lon:-93.27154,groundM:255,lit:[20,125],axisDeg:121,boxy:!0,levels:[st(0,15,12),st(110,10.5,8),st(125,7,5.5),st(137,.4,.4)]},{name:"Wells Fargo Center",lat:44.97684,lon:-93.27088,groundM:255,lit:[196,230],light:"gold",beacon:!1,tone:.1,axisDeg:30,boxy:!0,levels:[st(0,30,22),st(170,30,22),st(170.5,26,19),st(195,26,19),st(195.5,21,16),st(215,20,15),st(215.5,14,11),st(230,12,9),st(236,4,3)]},{name:"Capella Tower",lat:44.97589,lon:-93.26834,groundM:255,lit:[211,236],light:"cool",beacon:!1,profile:[[0,28],[208,27],...Array.from({length:11},(i,e)=>{const t=e/10;return[208.5+28.5*t,Math.max(27*Math.sqrt(1-t*t),.5)]})]},{name:"U.S. Bank Stadium",lat:44.97355,lon:-93.25745,groundM:250,beacon:!1,tone:-.2,axisDeg:300,boxy:!0,windows:!1,levels:[st(0,127,120),st(45,127,120),st(83,15,25,{shift:110})]},{name:"Cathedral of Saint Paul",lat:44.9466,lon:-93.109,groundM:270,lit:[33,86],beacon:!1,windows:!1,levels:[st(0,45,35,{square:!0}),st(32,45,35,{square:!0}),st(32.2,16,16),st(48,15.5,15.5),st(56,14.5,14.5),st(64,12.5,12.5),st(71,9.5,9.5),st(75,5,5),st(75.5,3.5,3.5),st(86,2.5,2.5),st(87,1,1),st(93,.4,.4)]},{name:"Minnesota State Capitol",lat:44.9552,lon:-93.10222,groundM:255,lit:[27,62],beacon:!1,tone:.3,axisDeg:90,windows:!1,levels:[st(0,66,34.5,{square:!0}),st(25,66,34.5,{square:!0}),st(25.2,15,15),st(42,15,15),st(48,13,13),st(54,10,10),st(59,5.5,5.5),st(59.5,3,3),st(66,2,2),st(68,.4,.4)]},{name:"First National Bank Building",lat:44.94638,lon:-93.09111,groundM:225,lit:[107,125],light:"red",beacon:!1,axisDeg:55,boxy:!0,levels:[st(0,28.5,16),st(104,26,14),st(104.5,12,3),st(127,12,3)]}],jS=6371e3,XS=.13,Qr=i=>i*i/(2*jS)*(1-XS);function Cm(i){i=i.index?i.toNonIndexed():i,i.computeVertexNormals();const e=i.getAttribute("normal");for(let t=0;t<e.count;t++){const n=e.getX(t),s=e.getY(t),r=e.getZ(t);Math.hypot(n,s,r)>.5||e.setXYZ(t,0,1,0)}return i}function Qs(i,e,t,n,s,r){i=Cm(i);const a=i.getAttribute("position").count,o=new Float32Array(a*3),l=new Float32Array(a*4);for(let h=0;h<a;h++)o.set([r.r,r.g,r.b],h*3),l.set([e,t,n,s?1:0],h*4);i.setAttribute("color",new nt(o,3)),i.setAttribute("bldA",new nt(l,4));for(const h of Object.keys(i.attributes))["position","normal","color","bldA"].includes(h)||i.deleteAttribute(h);return i}function qS(i,e){const t=i.getAttribute("position").count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set([e.r,e.g,e.b],s*3);return new nt(n,3)}function Hd(i,e,t,n,s,r,a=1,o=-1/0,l=1/0){const h=e*Math.PI/180,c=Math.sin(h),f=Math.cos(h),u=Math.cos(h),d=-Math.sin(h),g=24,b=M=>{const A=M.square??t,E=[];for(let w=0;w<g;w++){const y=w/g*Math.PI*2;let C=Math.cos(y),F=Math.sin(y);if(A){const G=Math.max(Math.abs(C),Math.abs(F));C/=G,F/=G}const U=C*M.along*a+(M.shift??0),B=F*M.across*a,k=n+c*U+u*B,I=s+f*U+d*B;E.push(new L(k,r+Math.min(Math.max(M.h,o),l),-I))}return E},m=i.filter((M,A)=>!(M.h<o&&i[A+1]&&i[A+1].h<=o)&&!(M.h>l&&i[A-1]&&i[A-1].h>=l)),p=[],v=m.map(b);for(let M=1;M<v.length;M++)for(let A=0;A<g;A++){const E=v[M-1][A],w=v[M-1][(A+1)%g],y=v[M][A],C=v[M][(A+1)%g];p.push(...E.toArray(),...w.toArray(),...C.toArray(),...E.toArray(),...C.toArray(),...y.toArray())}const x=v[v.length-1],_=x.reduce((M,A)=>M.add(A),new L).multiplyScalar(1/g);for(let M=0;M<g;M++)p.push(..._.toArray(),...x[(M+1)%g].toArray(),...x[M].toArray());const S=new Qe;return S.setAttribute("position",new He(p,3)),S}async function YS(i){const e=await(await fetch("/horizon_msp.json")).json(),t=new Tt,n=[],s=[],r=[],a=(e.origin[1]-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,o=(e.origin[0]-i.origin[0])*110540,l=e.groundM-i.groundM,h=(Y,J=0)=>{const te=(Math.sin(Y*12.9898)*43758.5453%1+1)%1,ae=.74+.1*te+J*.3;return new Ae().setRGB(ae*.97,ae*.99,ae*1.03,pt)};for(const[Y,J,te,ae,be,Se]of e.skyline){const $=Y+a,oe=J+o,D=Math.hypot($,oe),Re=Et(i,$,oe)-Qr(D),pe=new ln(Math.max(ae,8),te,Math.max(be,8)).translate(0,te/2,0).rotateY(Math.PI/2-Se*Math.PI/180).translate($,Re,-oe);s.push(Qs(pe,Re,Re+te,4,!1,h($+oe))),te>90&&r.push($,Re+te+1,-oe)}const c={warm:16765594,cool:15266047,red:16726570,gold:16762458};for(const Y of WS){const[J,te]=[(Y.lon-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,(Y.lat-i.origin[0])*110540],ae=Y.groundM-i.groundM-Qr(Math.hypot(J,te)),be=Y.levels??Y.profile.map(([$,oe])=>({h:$,along:oe,across:oe})),Se=Math.max(...be.map($=>$.h));if(s.push(Qs(Hd(be,Y.axisDeg??0,!!Y.boxy,J,te,ae),ae,ae+Se,4,Y.windows===!1,h(J,Y.tone))),Y.lit){const $=new xt({color:1118481,emissive:c[Y.light??"warm"],emissiveIntensity:0,roughness:.9,transparent:!0,opacity:.85});$.userData.nightGlow=Y.light==="red"?1.6:.9,n.push($);const oe=new Ke(Cm(Hd(be,Y.axisDeg??0,!!Y.boxy,J,te,ae,1.02,Y.lit[0],Y.lit[1])),$);oe.userData.nightOnly=!0,t.add(oe)}Y.beacon!==!1&&r.push(J,ae+Se+1,-te)}const f=e.tower,u=Y=>new Ae().setRGB(Y[0]/255,Y[1]/255,Y[2]/255,pt),d=(f.ll[1]-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,g=(f.ll[0]-i.origin[0])*110540,b=f.groundM-i.groundM-Qr(Math.hypot(d,g)),m=[],p=[];for(const[Y,J,te,ae,be,Se,$,oe]of f.boxes){const D=new ln(J-Y,Se-be,ae-te).translate(d+(Y+J)/2,b+(be+Se)/2,-(g+(te+ae)/2));oe==="glass"?m.push(D.setAttribute("color",qS(D,u($)))):s.push(Qs(D,b+be,b+Se,oe==="office"?4:0,oe!=="office",u($)))}const v=(Y,J,te)=>{const ae=Y.map(([be,Se])=>new se(Se/Math.cos(Math.PI/8),be));return new tc(ae,8,Math.PI/8).translate(d+J,b,-(g+te))},[x,_]=f.cab.at;p.push(v(f.cab.ring,x,_),v(f.cab.roof,x,_));const S=f.cab.roof[f.cab.roof.length-1];p.push(new vc(S[1]/Math.cos(Math.PI/8),8,Math.PI/8).rotateX(-Math.PI/2).translate(d+x,b+S[0],-(g+_)));for(const Y of p)s.push(Qs(Y,b+40,b+47,0,!0,u([62,70,82])));const M=new xt({color:u([30,40,56]),roughness:.15,metalness:0,emissive:12572927,emissiveIntensity:0,side:nn});M.userData.nightGlow=.3,n.push(M),t.add(new Ke(v(f.cab.glass,x,_),M));const A=new xt({vertexColors:!0,roughness:.25,metalness:0,emissive:16773336,emissiveIntensity:0});A.userData.nightGlow=.05,n.push(A),t.add(new Ke(ti(m.map(Y=>Y.toNonIndexed())),A));const E=f.radome,w=[new se(.01,E.foot),new se(E.r,E.foot),new se(E.r,E.foot+.8)];for(let Y=1;Y<=6;Y++){const J=Y/6*Math.PI/2;w.push(new se(Math.max(E.r*Math.cos(J),.01),E.foot+.8+(E.top-E.foot-.8)*Math.sin(J)))}s.push(Qs(new tc(w,20).translate(d+E.at[0],b,-(g+E.at[1])),b+E.foot,b+E.top,0,!0,u([228,230,234])));for(const[Y,J]of f.masts)s.push(Qs(new rn(.06,.08,4.1,4).translate(d+Y,b+46.4+2.05,-(g+J)),b,b+50.5,0,!0,u([70,70,74])));for(const[Y,J,te]of f.reds)r.push(d+Y,b+te,-(g+J));const y=new Ke(ti(s),fm());y.castShadow=!1,y.receiveShadow=!0,t.add(y);const C=new An(new Qe().setAttribute("position",new He(r,3)),new Sn({color:16722458,size:4,map:ni(),sizeAttenuation:!1,transparent:!0,blending:hn,depthWrite:!1}));C.userData.nightOnly=!0,t.add(C);const F=new DataView(await(await fetch("/horizon_lights.bin")).arrayBuffer()),U=Math.floor(F.byteLength/5),B=new Float32Array(U*3),k=new Float32Array(U*3);for(let Y=0;Y<U;Y++){const J=F.getInt16(Y*5,!0)*2+a,te=F.getInt16(Y*5+2,!0)*2+o,ae=F.getUint8(Y*5+4),be=ae&1,Se=ae>>1;B.set([J,Et(i,J,te)+4-Qr(Math.hypot(J,te)),-te],Y*3);const $=([.35,.65,.95][Se]??.35)*.45,oe=be?[1,.74,.42]:[1,.93,.8];k.set([oe[0]*$,oe[1]*$,oe[2]*$],Y*3)}const I=new Sn({size:3,vertexColors:!0,map:ni(),sizeAttenuation:!1,transparent:!0,blending:hn,depthWrite:!1,opacity:0}),G=new An(new Qe().setAttribute("position",new nt(B,3)).setAttribute("color",new nt(k,3)),I);G.frustumCulled=!1,t.add(G);const N={WG:[[0,[1,.98,.92]],[.5,[.35,1,.55]]],SWG:[[0,[1,.98,.92]],[.07,[1,.98,.92]],[.5,[.35,1,.55]]],WY:[[0,[1,.98,.92]],[.5,[1,.82,.3]]],WGY:[[0,[1,.98,.92]],[1/3,[.35,1,.55]],[2/3,[1,.82,.3]]]},Q=(e.beacons??[]).map(([Y,J,te,ae])=>[Y+a,J+o,te+l,ae]),re=new Float32Array(Q.length*3),ee=new Float32Array(Q.length*3);Q.forEach(([Y,J,te],ae)=>re.set([Y,Math.max(te,0)+15-Qr(Math.hypot(Y,J)),-J],ae*3));const V=new Sn({size:9*Math.min(devicePixelRatio,2),vertexColors:!0,map:ni(),sizeAttenuation:!1,transparent:!0,blending:hn,depthWrite:!1}),Z=new Qe().setAttribute("position",new nt(re,3)).setAttribute("color",new nt(ee,3)),X=new An(Z,V);X.frustumCulled=!1,t.add(X);const ie=Q.map((Y,J)=>J*.37%1);return{group:t,glowing:n,update(Y,J,te){I.opacity=Y,G.visible=Y>.02,X.visible=Y>.02,Q.forEach(([ae,be,,Se],$)=>{const oe=Math.atan2(te.x-ae,-te.z-be)/(2*Math.PI),D=(J/5+ie[$])%1;let Re=0,pe=0,xe=0;for(const[_e,Ge]of N[Se]??N.WG){const we=Math.abs(((D+_e-oe)%1+1.5)%1-.5),P=Math.exp(-((we/.025)**2))*Y;Re+=Ge[0]*P,pe+=Ge[1]*P,xe+=Ge[2]*P}ee.set([Re,pe,xe],$*3)}),Z.getAttribute("color").needsUpdate=!0}}}const KS=[{speed:27,perKm:24,k:1},{speed:24,perKm:24,k:.85},{speed:14.8,perKm:26,k:.7}],Sl=[.45,.32,.25,.22,.25,.4,.65,.9,1,.9,.85,.85,.9,.9,.9,.95,1,1,1,.95,.85,.75,.65,.55],$S=.85,JS=3.4,ZS=650,QS=i=>{const e=Math.floor(i)%24,t=i-Math.floor(i);return Sl[e]+(Sl[(e+1)%24]-Sl[e])*t},eA=`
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
  float show = step(s, L) * step(iP.w, busy * ${$S.toFixed(2)}) * on;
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
}`,tA=`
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
}`;async function nA(i,e){const t=await fetch("/roads_far.bin").then(E=>E.arrayBuffer()),n=[44.8837,-93.2195],[s,r]=i.origin,a=Math.cos(s*Math.PI/180)*111320,o=110540,l=(n[1]-r)*a,h=(n[0]-s)*o,c=new DataView(t),f=Math.floor(t.byteLength/12),u=[],d=[],g=[],b=[];let m=1;const p=()=>(m=m*16807%2147483647,m/2147483647),v=(E,w)=>Et(i,E,w)-Vo(Math.hypot(E,w))+.3;for(let E=0;E<f;E++){const w=E*12,y=c.getInt16(w,!0)*2+l,C=c.getInt16(w+2,!0)*2+h,F=c.getInt16(w+4,!0)*2+l,U=c.getInt16(w+6,!0)*2+h,B=c.getUint8(w+8),k=c.getUint8(w+9+e)/255,I=B&3,G=B>>2&7;if(k<.03)continue;const N=(y+F)/2,Q=(C+U)/2,re=Math.hypot(N,Q);if(re<ZS)continue;const ee=Math.hypot(F-y,U-C);if(ee<1)continue;m=(E*7919+13)%2147483647||1;const V=KS[I],Z=re<3e3?G:1,X=1e3/V.perKm*(re>1e4?2:1),ie=Math.max(1,Math.ceil(ee/X)),Y=ie*X;for(const J of[1,-1])for(let te=0;te<Z;te++){const ae=V.speed*(.88+.22*p())*J,be=(te+.5)*JS;for(let Se=0;Se<ie;Se++)u.push(y,v(y,C),-C),d.push(F,v(F,U),-U),g.push(Se*X+p()*.6*X,ae,Y,p()),b.push(be,V.k*k)}}const x=new _M;x.setAttribute("position",new He([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),x.setIndex([0,1,2,0,2,3]),x.setAttribute("iA",new ys(new Float32Array(u),3)),x.setAttribute("iB",new ys(new Float32Array(d),3)),x.setAttribute("iP",new ys(new Float32Array(g),4)),x.setAttribute("iQ",new ys(new Float32Array(b),2)),x.instanceCount=g.length/4;const _={time:{value:0},busy:{value:1},on:{value:0},density:{value:0},pxRatio:{value:1},viewport:{value:new se(1,1)}},S=new Kt({uniforms:_,vertexShader:eA,fragmentShader:tA,transparent:!0,depthWrite:!1,depthTest:!0,blending:hn}),M=new Ke(x,S);M.frustumCulled=!1,M.visible=!1;const A=new se;return{mesh:M,count:x.instanceCount,update(E,w,y,C){M.visible=E>.02,M.visible&&(_.time.value=Date.now()/1e3%3600,_.busy.value=QS(w),_.on.value=E,y.getDrawingBufferSize(A),_.viewport.value.set(A.x/2,A.y/2),_.pxRatio.value=y.getPixelRatio(),_.density.value=C?.density??0)}}}const dt=Math.PI/180,wc=i=>i.getTime()/864e5+24405875e-1-2451545;function Pm(i,e,t){const n=wc(t)/36525,s=dt/3600,r=(2306.2181*n+.30188*n*n+.017998*n**3)*s,a=(2306.2181*n+1.09468*n*n+.018203*n**3)*s,o=(2004.3109*n-.42665*n*n-.041833*n**3)*s,l=i*dt+r,h=e*dt,c=Math.cos(h)*Math.sin(l),f=Math.cos(o)*Math.cos(h)*Math.cos(l)-Math.sin(o)*Math.sin(h),u=Math.sin(o)*Math.cos(h)*Math.cos(l)+Math.cos(o)*Math.sin(h);return[(Math.atan2(c,f)+a)/dt,Math.asin(u)/dt]}const Lm=(i,e)=>new L(Math.cos(e*dt)*Math.cos(i*dt),Math.cos(e*dt)*Math.sin(i*dt),Math.sin(e*dt));function iA(i,e,t){const r=(((18.697374558+24.06570982441908*wc(i))%24+24)%24*15+t)*dt,a=e*dt,o=Math.sin(r),l=Math.cos(r),h=Math.sin(a),c=Math.cos(a);return new Je().set(-o,l,0,0,c*l,c*o,h,0,h*l,h*o,-c,0,0,0,0,1)}function sA(i){const e=(280.46+.9856474*i)%360,t=(357.528+.9856003*i)%360*dt;return e+1.915*Math.sin(t)+.02*Math.sin(2*t)}function rA(i,e,t){const n=wc(i),s=(F,U)=>(F+U*n)%360*dt,r=s(218.316,13.176396),a=s(134.963,13.064993),o=s(93.272,13.22935),l=s(297.85,12.190749),h=s(357.529,.98560028),c=Math.sin,f=Math.cos,u=r/dt+6.289*c(a)-1.274*c(a-2*l)+.658*c(2*l)-.186*c(h)-.059*c(2*a-2*l)-.057*c(a-2*l+h)+.053*c(a+2*l)+.046*c(2*l-h)+.041*c(a-h)-.035*c(l)-.031*c(a+h)-.015*c(2*o-2*l)+.011*c(a-4*l),d=5.128*c(o)+.281*c(a+o)+.278*c(a-o)+.173*c(2*l-o)+.055*c(2*l-a+o)+.046*c(2*l-a-o)+.033*c(2*l+o),g=385001-20905*f(a)-3699*f(2*l-a)-2956*f(2*l),b=u*dt,m=d*dt,p=(23.439-4e-7*n)*dt,v=Math.atan2(c(b)*f(p)-Math.tan(m)*c(p),f(b)),x=Math.asin(c(m)*f(p)+f(m)*c(p)*c(b)),_=((18.697374558+24.06570982441908*n)%24+24)%24,S=(_*15+t)*dt-v,M=e*dt,A=Math.asin(c(M)*c(x)+f(M)*f(x)*f(S)),E=Math.atan2(-c(S),f(M)*Math.tan(x)-c(M)*f(S)),w=A-Math.asin(6378/g)*f(A),y=(u-sA(n))%360,C=Math.acos(f(m)*f(y*dt));return{az:(E/dt+360)%360,el:w/dt,lit:(1-f(C))/2,waxing:(y+360)%360<180}}const aA=[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0,562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0],oA=[{name:"Mercury",el:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081],rgb:[.95,.9,.85],mag:i=>-.42+.038*i-273e-6*i*i+2e-6*i**3},{name:"Venus",el:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418],rgb:[1,.98,.9],mag:i=>-4.4+9e-4*i+239e-6*i*i-65e-8*i**3},{name:"Mars",el:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343],rgb:[1,.68,.48],mag:i=>-1.52+.016*i},{name:"Jupiter",el:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106],rgb:[1,.95,.86],mag:i=>-9.4+.005*i},{name:"Saturn",el:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794],rgb:[1,.92,.75],mag:()=>-8.88}];function Vd(i,e){const t=i[0]+i[6]*e,n=i[1]+i[7]*e,s=(i[2]+i[8]*e)*dt,r=i[3]+i[9]*e,a=i[4]+i[10]*e,o=i[5]+i[11]*e,l=(a-o)*dt,h=(r-a)%360*dt;let c=h+n*Math.sin(h);for(let x=0;x<6;x++)c-=(c-n*Math.sin(c)-h)/(1-n*Math.cos(c));const f=t*(Math.cos(c)-n),u=t*Math.sqrt(1-n*n)*Math.sin(c),d=Math.cos(l),g=Math.sin(l),b=Math.cos(o*dt),m=Math.sin(o*dt),p=Math.cos(s),v=Math.sin(s);return new L((d*b-g*m*p)*f+(-g*b-d*m*p)*u,(d*m+g*b*p)*f+(-g*m+d*b*p)*u,g*v*f+d*v*u)}function cA(i){const e=wc(i)/36525,t=Vd(aA,e),n=23.43928*dt;return oA.map(s=>{const r=Vd(s.el,e),a=r.clone().sub(t),o=r.length(),l=a.length(),h=t.length(),c=Math.acos(Math.min(Math.max((o*o+l*l-h*h)/(2*o*l),-1),1))/dt,f=new L(a.x,a.y*Math.cos(n)-a.z*Math.sin(n),a.y*Math.sin(n)+a.z*Math.cos(n)),[u,d]=Pm(Math.atan2(f.y,f.x)/dt,Math.asin(f.z/l)/dt,i);return{dir:Lm(u,d),mag:s.mag(c)+5*Math.log10(o*l),rgb:s.rgb}})}const ps=4e4;function Wd(){const i=document.createElement("canvas");i.width=i.height=32;const e=i.getContext("2d"),t=e.createRadialGradient(16,16,0,16,16,16);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,32,32);const n=new Sn({size:1,vertexColors:!0,map:new ri(i),sizeAttenuation:!1,transparent:!0,depthWrite:!1,fog:!1,blending:hn});return n.onBeforeCompile=s=>{s.vertexShader=`attribute float psize;
`+s.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},n}function jd(i,e){return(.6+2.4*Math.min(Math.max((4-i)/5.5,0),1))*2.2*e}function Xd(i){return Math.min(Math.max(.25+.75*(4.5-i)/4.5,.25),1)}async function lA(i,e,t){const n=Math.min(devicePixelRatio,2),s=new Date,r=(await(await fetch("/stars.json")).json()).stars,a=[],o=[],l=[];for(const[S,M,A,E]of r){const[w,y]=Pm(S,M,s),C=Lm(w,y).multiplyScalar(ps),F=Math.min(Math.max(((E??.6)-.6)/1,-1),1),U=Xd(A),B=F<0?[1+(.8-1)*-F,1+(.88-1)*-F,1]:[1,1+(.8-1)*F,1+(.6-1)*F];a.push(C.x,C.y,C.z),o.push(B[0]*U,B[1]*U,B[2]*U),l.push(jd(A,n))}const h=new Qe().setAttribute("position",new He(a,3)).setAttribute("color",new He(o,3)).setAttribute("psize",new He(l,1)),c=new Tt;c.matrixAutoUpdate=!1,i.add(c);const f=Wd(),u=new An(h,f);u.frustumCulled=!1,u.renderOrder=-1,c.add(u);const d=new Qe().setAttribute("position",new He(new Float32Array(15),3)).setAttribute("color",new He(new Float32Array(15),3)).setAttribute("psize",new He(new Float32Array(5),1)),g=new An(d,Wd());g.frustumCulled=!1,g.renderOrder=-1,c.add(g);const b=document.createElement("canvas");b.width=b.height=128;const m=new ri(b);m.colorSpace=pt;const p=new xh(new Zo({map:m,transparent:!0,depthWrite:!1,fog:!1}));p.renderOrder=-1,i.add(p);let v=-1,x=!1;const _=(S,M)=>{const A=b.getContext("2d"),E=60;A.clearRect(0,0,128,128),A.fillStyle="rgba(60,66,80,0.55)",A.beginPath(),A.arc(64,64,E,0,Math.PI*2),A.fill(),A.save(),A.translate(64,64),M||A.scale(-1,1),A.fillStyle="#f2efe6",A.beginPath(),A.arc(0,0,E,-Math.PI/2,Math.PI/2);const w=1-2*S;A.ellipse(0,0,Math.abs(w)*E,E,0,Math.PI/2,-Math.PI/2,w>0),A.fill(),A.restore(),m.needsUpdate=!0,v=S,x=M};return{update(S,M,A,E,w,y=1){c.matrix.copy(iA(S,e,t)).setPosition(M),c.matrixWorldNeedsUpdate=!0;const C=vt.clamp((-A-7)/6,0,1)*y;f.opacity=C,g.material.opacity=vt.clamp((-A-3)/6,0,1)*y,u.visible=C>.01;const F=cA(S),U=d.getAttribute("position"),B=d.getAttribute("color"),k=d.getAttribute("psize");F.forEach((ee,V)=>{const Z=ee.dir.multiplyScalar(ps);U.setXYZ(V,Z.x,Z.y,Z.z);const X=Xd(ee.mag);B.setXYZ(V,ee.rgb[0]*X,ee.rgb[1]*X,ee.rgb[2]*X),k.setX(V,jd(ee.mag,n)*1.2)}),U.needsUpdate=B.needsUpdate=k.needsUpdate=!0;const I=rA(S,e,t),G=I.az*dt,N=I.el*dt;(Math.abs(I.lit-v)>.01||I.waxing!==x)&&_(I.lit,I.waxing),p.position.set(M.x+Math.sin(G)*Math.cos(N)*ps,M.y+Math.sin(N)*ps,M.z-Math.cos(G)*Math.cos(N)*ps);const Q=w/(2*Math.tan(E.fov*dt/2)*ps),re=2*ps*Math.tan(.26*dt);p.scale.setScalar(Math.max(re,12/Q)),p.visible=I.el>-1&&y>.05,p.material.opacity=(.35+.65*vt.clamp((-A+2)/8,0,1))*Math.min(1,y*1.3)}}}const Jt={sedan:{length:4.7,width:1.8,belt:.85,roof:1.42,cabin:[.22,.02,-.2,-.32],glass:!0},suv:{length:4.8,width:1.9,belt:1,roof:1.72,cabin:[.2,.06,-.4,-.44],glass:!0},pickup:{length:5.6,width:2,belt:1.05,roof:1.85,cabin:[.2,.07,-.08,-.1],glass:!0},van:{length:5.3,width:2,belt:1.05,roof:2.05,cabin:[.38,.22,-.46,-.48],glass:!0},boxTruck:{length:7,width:2.5,belt:3.4,roof:3.55,cabin:[.49,.48,-.48,-.49],glass:!1},semi:{length:16.2,width:2.6,belt:4,roof:4.15,cabin:[.49,.48,-.48,-.49],glass:!1},tug:{length:3.2,width:1.7,belt:.95,roof:1.9,cabin:[.12,.02,-.32,-.36],glass:!0},tractor:{length:6.2,width:2.5,belt:1.6,roof:3,cabin:[.42,.36,-.06,-.1],glass:!1,windows:[1.95,2.7]},cart:{length:3.2,width:1.6,belt:1.7,roof:1.8,cabin:[.49,.48,-.48,-.49],glass:!1},cab:{length:2.6,width:2.4,belt:1.5,roof:3.05,cabin:[.44,.3,-.4,-.45],glass:!1,windows:[1.85,2.7]}},Ir=(i,e,t)=>new Ae().setRGB(i,e,t,pt),qd=[[.92,.92,.9],[.92,.92,.9],[.7,.71,.72],[.7,.71,.72],[.42,.43,.45],[.12,.12,.13],[.12,.12,.13],[.2,.28,.45],[.6,.12,.12]].map(([i,e,t])=>Ir(i,e,t)),Yd=Ir(.93,.93,.92),hA=Ir(.3,.31,.33),Kd=Ir(.72,.73,.74),uA=Ir(.2,.24,.29),fA=Ir(.1,.1,.11),dA=[["sedan",.45],["suv",.32],["pickup",.14],["van",.09]],ac=.32,er=.34;function pA(i){const e=i.length,[t,n,s,r]=i.cabin.map(u=>u*e),a=new ei([new se(-e/2,ac),new se(e/2,ac),new se(e/2,i.belt),new se(-e/2,i.belt)]),o=new ei([new se(r,i.belt),new se(t,i.belt),new se(n,i.roof),new se(s,i.roof)]),l=(u,d)=>new Ua(u,{depth:d,bevelEnabled:!1}).translate(0,0,-d/2),h=l(a,i.width),c=l(o,i.width*(i.glass?.9:1)),f=[];if(i.windows){const[u,d]=i.windows,g=v=>t+(n-t)*(v-i.belt)/(i.roof-i.belt),b=v=>{const x=r+(s-r)*(v-i.belt)/(i.roof-i.belt);return x+(g(v)-x)*.45},m=new ei([new se(b(u),u),new se(g(u)+.02,u),new se(g(d)+.02,d),new se(b(d),d)]),p=l(m,i.width+.04);for(const v of[-.3*e,.3*e])for(const x of[-1,1])f.push(new rn(er,er,.25,10).rotateX(Math.PI/2).translate(v,er,x*(i.width/2-.12)));return{body:ea([h,c]),glass:p,wheels:ea(f)}}for(const u of[-.3*e,.3*e])for(const d of[-1,1])f.push(new rn(er,er,.25,10).rotateX(Math.PI/2).translate(u,er,d*(i.width/2-.12)));return i.glass?{body:h,glass:c,wheels:ea(f)}:{body:ea([h,c]),wheels:ea(f)}}const $d={FDX:()=>{const i=document.createElement("canvas");i.width=1024,i.height=320;const e=i.getContext("2d"),t='bold 230px Futura, "Avenir Next", Montserrat, "Helvetica Neue", Arial, sans-serif';e.font=t;const n=e.measureText("Fed").width,s=e.measureText("Ex").width,r=-6,a=(1024-(n+s+r))/2;e.textBaseline="alphabetic",e.fillStyle="#4D148C",e.fillText("Fed",a,215),e.fillStyle="#FF6600",e.fillText("Ex",a+n+r,215),e.font='500 62px Futura, "Avenir Next", Montserrat, "Helvetica Neue", Arial, sans-serif',e.fillStyle="#8E8E93";const o=e.measureText("Express").width;return e.fillText("Express",a+n+r+s-o,290),i}};function mA(i){const e=i.length*.62,t=e*320/1024,n=ac+(i.belt-ac)*.52,s=-.06*i.length,r=[1,-1].map(o=>{const l=new ii(e,t);return o<0&&l.rotateY(Math.PI),l.translate(s,n,o*(i.width/2+.02))}),a=new Qe;for(const o of["position","normal","uv"]){const l=r.map(c=>c.toNonIndexed().getAttribute(o).array),h=new Float32Array(l[0].length*2);h.set(l[0]),h.set(l[1],l[0].length),a.setAttribute(o,new nt(h,o==="uv"?2:3))}return a}function ea(i){const e=i.map(n=>n.index?n.toNonIndexed():n),t=new Qe;for(const n of["position","normal"]){const s=e.map(l=>l.getAttribute(n).array),r=s.reduce((l,h)=>l+h.length,0),a=new Float32Array(r);let o=0;for(const l of s)a.set(l,o),o+=l.length;t.setAttribute(n,new nt(a,3))}return t}function gA(i){const e=new Tt,t=vA(7),n=()=>{let V=t();for(const[Z,X]of dA)if((V-=X)<=0)return Z;return"sedan"},s=V=>V==="boxTruck"||V==="semi"||V==="cab"||V==="tractor"?Yd:V==="tug"?hA:V==="cart"?Kd:qd[Math.floor(t()*qd.length)],r=[],a=(V,Z,X,ie,Y,J,te)=>{const ae=(be,Se)=>J.push({kind:be,x:Z+Math.sin(ie)*Se,y:X+Math.cos(ie)*Se,heading:ie,color:s(be),moving:Y,brand:te});V==="semi"?(ae("semi",0),ae("tractor",Jt.semi.length/2+Jt.tractor.length/2-2.2)):V==="boxTruck"?(ae("boxTruck",0),ae("cab",Jt.boxTruck.length/2+.6+Jt.cab.length/2)):ae(V,0)};for(const V of i.vehicles??[]){const Z=V.kind==="truck"?"boxTruck":V.kind==="car"?n():V.kind;a(Z,V.x,V.y,V.headingDeg*Math.PI/180,!1,r,V.brand)}const o=(i.fleets??[]).map(V=>{const Z=[...V.pts];Math.hypot(Z[0][0]-Z.at(-1)[0],Z[0][1]-Z.at(-1)[1])>1&&Z.push(Z[0]);const X=[0];for(let be=1;be<Z.length;be++)X.push(X[be-1]+Math.hypot(Z[be][0]-Z[be-1][0],Z[be][1]-Z[be-1][1]));const ie=X.at(-1),Y=V.kind==="cars"?9:6.5,J=Math.max(1,Math.round(ie/1e3*(V.perKm??3))),te=Array.from({length:J},()=>V.kind==="trucks"?"boxTruck":V.kind==="tugs"?"tug":n());return{pts:Z,cum:X,total:ie,speed:Y,n:J,kinds:te,colors:te.map(s),kind:V.kind,keep:0,brand:V.brand}}),l=V=>{const Z=Jt[V.kind],X=Math.sin(V.heading),ie=Math.cos(V.heading),Y=[];for(let J=-Z.length/2;J<=Z.length/2+.01;J+=Math.min(2,Z.length))for(const te of[-Z.width/2,0,Z.width/2])Y.push([V.x+X*J+ie*te,V.y+ie*J-X*te]);return Y},h=V=>o.some(Z=>Z.kind!=="cars"&&l(V).some(([X,ie])=>Z.pts.some((Y,J)=>J>0&&bA(X,ie,Z.pts[J-1],Y)<Jt.boxTruck.width/2+1))),c=new Set;r.forEach((V,Z)=>{h(V)&&(c.add(Z),(V.kind==="semi"||V.kind==="boxTruck")&&c.add(Z+1),(V.kind==="tractor"||V.kind==="cab")&&c.add(Z-1))});for(const V of[...c].sort((Z,X)=>X-Z))V>=0&&V<r.length&&r.splice(V,1);const f=o.flatMap((V,Z)=>V.kinds.map((X,ie)=>({l:V,li:Z,j:ie,kind:X,d:V.total/V.n*ie,prio:Z*100+ie,movedAt:0})));let u=[],d=0;const g=(V,Z)=>{Z=(Z%V.total+V.total)%V.total;const X=Math.max(1,V.cum.findIndex(te=>te>=Z)),ie=V.pts[X-1],Y=V.pts[X],J=(Z-V.cum[X-1])/(V.cum[X]-V.cum[X-1]||1);return[ie[0]+(Y[0]-ie[0])*J,ie[1]+(Y[1]-ie[1])*J]},b=(V,Z,X=V.keep)=>{const[ie,Y]=g(V,Z),J=g(V,Z+1.25),te=g(V,Z-1.25),ae=Math.atan2(J[0]-te[0],J[1]-te[1]);return[ie+Math.cos(ae)*X,Y-Math.sin(ae)*X,ae]},m=new Map,p=(V,Z=1)=>m.set(V,(m.get(V)??0)+Z);for(const V of r)p(V.kind);for(const V of o)for(const Z of V.kinds)p(Z),Z==="boxTruck"&&p("cab"),Z==="tug"&&p("cart",2);const v=new xt({roughness:.55,metalness:.1}),x=new xt({color:uA,roughness:.15,metalness:0}),_=new xt({color:fA,roughness:.9}),S=new Map;for(const[V,Z]of m){const X=pA(Jt[V]),ie={body:new Zn(X.body,v,Z),glass:X.glass&&new Zn(X.glass,x,Z),wheels:new Zn(X.wheels,_,Z),used:0};for(const Y of[ie.body,ie.glass,ie.wheels])Y&&(Y.castShadow=Y.receiveShadow=!0,Y.userData.minorCaster=!0,Y.frustumCulled=!1,e.add(Y));S.set(V,ie)}const M=new Map,A=new Set([...(i.vehicles??[]).map(V=>V.brand),...(i.fleets??[]).map(V=>V.brand)].filter(V=>!!V&&!!$d[V]));for(const V of A){const Z=new ri($d[V]());Z.colorSpace=pt,Z.anisotropy=8;const X=new xt({map:Z,transparent:!0,alphaTest:.35,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2});for(const ie of["boxTruck","semi"]){const Y=m.get(ie)??0;if(!Y)continue;const J=new Zn(mA(Jt[ie]),X,Y);J.frustumCulled=!1,J.userData.minorCaster=!0,J.count=0,e.add(J),M.set(`${V}|${ie}`,{mesh:J,used:0})}}const E=new Je,w=new gn,y=new L(0,1,0),C=new L(1,1,1),F=V=>{const Z=S.get(V.kind),X=Z.used++;w.setFromAxisAngle(y,Math.PI/2-V.heading),E.compose(new L(V.x,Et(i,V.x,V.y),-V.y),w,C),Z.body.setMatrixAt(X,E),Z.glass?.setMatrixAt(X,E),Z.wheels.setMatrixAt(X,E),Z.body.setColorAt(X,V.color);const ie=V.brand&&M.get(`${V.brand}|${V.kind}`);ie&&(ie.mesh.setMatrixAt(ie.used++,E),ie.mesh.count=ie.used)};for(const V of r)F(V);const U=new Map([...S].map(([V,Z])=>[V,Z.used])),B=new Map([...M].map(([V,Z])=>[V,Z.used])),k=new Float32Array(o.reduce((V,Z)=>V+Z.n,0)*4*3),I=new Float32Array(k.length),G=new Qe;G.setAttribute("position",new nt(k,3)),G.setAttribute("color",new nt(I,3));const N=new Sn({size:5,vertexColors:!0,map:ni(),sizeAttenuation:!1,transparent:!0,blending:hn,depthWrite:!1}),Q=new An(G,N);Q.frustumCulled=!1,e.add(Q);const re=(V,Z)=>{for(const[te,ae]of S)ae.used=U.get(te);for(const[te,ae]of M)ae.used=B.get(te);let X=0;const ie=(te,ae,be,Se)=>{k.set([te,be,-ae],X*3),I.set(Se.map($=>$*Z),X*3),X++},Y=d?Math.min((V-d)/1e3,.2):0;d=V;const J=[];for(const te of r)J.push({x:te.x,y:te.y,h:te.heading,L:Jt[te.kind].length,W:Jt[te.kind].width,who:-1});for(const te of f){const[ae,be,Se]=b(te.l,te.d),$=Jt[te.kind],oe=te.kind==="tug"?2*3.9+1.6:0,D=te.kind==="boxTruck"?.6+Jt.cab.length:0,Re=(D-oe)/2;J.push({x:ae+Math.sin(Se)*Re,y:be+Math.cos(Se)*Re,h:Se,L:$.length+D+oe,W:$.width,who:te.prio})}u=J;for(const te of f){const[ae,be,Se]=b(te.l,te.d),$=Jt[te.kind],oe=$.length/2+(te.kind==="boxTruck"?.6+Jt.cab.length:0),D=Math.sin(Se),Re=Math.cos(Se);let pe=!1;for(const xe of J){if(xe.who===te.prio)continue;const _e=xe.x-ae,Ge=xe.y-be,we=_e*D+Ge*Re,P=Math.abs(-_e*Re+Ge*D),T=Math.max(xe.L,xe.W)/2;if(we<=0||we>oe+6+T)continue;const K=P<($.width+xe.W)/2+.6,ce=!K&&P<T+$.width/2+1&&Math.abs(Math.sin(xe.h-Se))>.5;if(K&&(xe.who<0||Math.cos(xe.h-Se)>.3||xe.who<te.prio)){pe=!0;break}if(ce&&xe.who>=0&&xe.who<te.prio){pe=!0;break}}pe||(te.d=(te.d+te.l.speed*Y)%te.l.total,te.movedAt=V)}for(const te of f){const ae=te.l,be=te.j,Se=te.d,$=te.kind,[oe,D,Re]=b(ae,Se),pe=Jt[$];let xe=[oe,D,Re,pe.length/2];if($==="boxTruck"){F({kind:$,x:oe,y:D,heading:Re,color:ae.colors[be],brand:ae.brand});const we=b(ae,Se+pe.length/2+.6+Jt.cab.length/2);F({kind:"cab",x:we[0],y:we[1],heading:we[2],color:Yd}),xe=[we[0],we[1],we[2],Jt.cab.length/2]}else F({kind:$,x:oe,y:D,heading:Re,color:ae.colors[be]});if($==="tug")for(let we=1;we<=2;we++){const P=b(ae,Se-we*3.9-.4);F({kind:"cart",x:P[0],y:P[1],heading:P[2],color:Kd})}const _e=Et(i,oe,D)+.7,Ge=(we,P,T,K,ce)=>{const me=Math.sin(T),le=Math.cos(T),ke=Math.cos(T)*pe.width*.32,Te=-Math.sin(T)*pe.width*.32;for(const Pe of[1,-1])ie(we+me*K+ke*Pe,P+le*K+Te*Pe,_e,ce)};Ge(xe[0],xe[1],xe[2],xe[3],[1,.97,.9]),Ge(oe,D,Re,-pe.length/2,[1,.13,.08])}for(const[te,ae]of S){const be=U.get(te),Se=ae.used-be;for(const $ of[ae.body,ae.glass,ae.wheels])$&&($.count=ae.used,Se>0&&($.instanceMatrix.clearUpdateRanges(),$.instanceMatrix.addUpdateRange(be*16,Se*16),$.instanceMatrix.needsUpdate=!0));ae.body.instanceColor&&Se>0&&(ae.body.instanceColor.clearUpdateRanges(),ae.body.instanceColor.addUpdateRange(be*3,Se*3),ae.body.instanceColor.needsUpdate=!0)}for(const[te,ae]of M)ae.mesh.count=ae.used,ae.used>B.get(te)&&(ae.mesh.instanceMatrix.needsUpdate=!0);G.attributes.position.needsUpdate=!0,G.attributes.color.needsUpdate=!0,Q.visible=Z>.02};return re(Date.now(),0),{group:e,update:re,check:{boxes:()=>u,moving:()=>f.length,stuck:()=>f.filter(V=>Date.now()-V.movedAt>3e4).length}}}function bA(i,e,t,n){const s=n[0]-t[0],r=n[1]-t[1],a=s*s+r*r||1,o=Math.min(Math.max(((i-t[0])*s+(e-t[1])*r)/a,0),1);return Math.hypot(i-t[0]-s*o,e-t[1]-r*o)}function vA(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Im={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Dr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const xA=new gc(-1,1,1,-1,0,1);class _A extends Qe{constructor(){super(),this.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new He([0,2,0,0,2,0],2))}}const yA=new _A;class vu{constructor(e){this._mesh=new Ke(yA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class MA extends Dr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ma.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new vu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Jd extends Dr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class wA extends Dr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class SA{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new MA(Im),this.copyPass.material.blending=Ei,this.clock=new MM}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jd!==void 0&&(a instanceof Jd?n=!0:a instanceof wA&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class AA extends Dr{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ae}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const EA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Sr extends Dr{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new Ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,a,{type:Qn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new wn(r,a,{type:Qn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new wn(r,a,{type:Qn});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=EA;this.highPassUniforms=Ma.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=Im;this.copyUniforms=Ma.clone(c.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:hn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ae,this.oldClearAlpha=1,this.basic=new sn,this.fsQuad=new vu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Sr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Sr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Sr.BlurDirectionX=new se(1,0);Sr.BlurDirectionY=new se(0,1);const TA={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class RA extends Dr{constructor(){super();const e=TA;this.uniforms=Ma.clone(e.uniforms),this.material=new Qy({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new vu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xp?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_p?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Yh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Pt=new py({antialias:!0,logarithmicDepthBuffer:!0});Pt.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer: fine)").matches?1.5:2));Pt.outputColorSpace=pt;Pt.toneMapping=Yh;Pt.toneMappingExposure=1.15;Pt.shadowMap.enabled=!0;Pt.shadowMap.type=pp;document.body.prepend(Pt.domElement);const Bt=new ou,qe=new tn(50,1,.5,9e4),Zd=document.getElementById("status");kw(Pt,Bt,qe);const CA=document.getElementById("loadStep"),PA=document.getElementById("loadBar");![...new URLSearchParams(location.search).keys()].some(i=>i!=="spot"&&i!=="airport")&&!(()=>{try{return sessionStorage.getItem("entered")}catch{return null}})()&&document.getElementById("loading").classList.add("splash");const Oa=(i,e)=>{CA.textContent=i,PA.style.width=`${Math.round(e*100)}%`},jn=u1(new URLSearchParams(location.search));document.getElementById("loading").dataset.spot=jn.id;document.getElementById("loadSpot").textContent=jn.name;Oa("Laying out the field",.05);const Rt=await(await fetch(jn.file)).json();jn.far&&(Rt.far=HM(await(await fetch(jn.far)).arrayBuffer()));jn.farTrees&&new URLSearchParams(location.search).get("woods")!=="0"&&(Rt.farTrees=d1(await(await fetch(jn.farTrees)).arrayBuffer()));GM(Rt);const Ms=$M(Rt);Bt.add(Ms.group);const Ih=Rt.deck?l1(Rt.deck):null;Ih&&Bt.add(Ih.group);const xu=Rt.deck?.floorM??0,Dm=NS(Rt);Bt.add(Dm.group);const Nm=VS(Rt);Bt.add(Nm.group);Oa("Building the skyline",.2);const pa=await YS(Rt);Bt.add(pa.group);let Um=null;rc("road lights",async()=>{const i=await nA(Rt,jn.id==="deck"?1:0).catch(t=>(console.warn("road lights",t),null));if(!i)return;const e=new Tt;e.add(i.mesh),rc("road lights: added",async()=>{Ra(e),await ur(e),e.remove(i.mesh),Um=i,Bt.add(i.mesh)})});const LA=await lA(Bt,Rt.spot.lat,Rt.spot.lon),_u=gA(Rt);Bt.add(_u.group);window.__veh=_u.check;const Mi=g1(Bt,Pt,Rt.spot.lat,Rt.spot.lon),Dh=new b1(Bt),Nr=new SA(Pt,new wn(1,1,{type:Qn,samples:4}));Nr.addPass(new AA(Bt,qe));const Ji=new Sr(new se(1,1),.6,.5,.85);Nr.addPass(Ji);{const i=Ji.setSize.bind(Ji);Ji.setSize=(e,t)=>i(Math.max(1,e/2),Math.max(1,t/2))}Nr.addPass(new RA);const IA=xu+2,Nh=xu+15;let oc=xu+Number(new URLSearchParams(location.search).get("eye")??2);qe.position.set(0,oc,0);const $t=new URLSearchParams(location.search);let Ot=Number($t.get("yaw")??Rt.spot.faceDeg)*Math.PI/180,kt=Number($t.get("pitch")??1)*Math.PI/180;$t.get("fov")&&(qe.fov=Number($t.get("fov")));const Ca=$t.get("top");Ca&&(qe.position.set(Number($t.get("x")??0),Number(Ca),-Number($t.get("y")??0)),qe.up.set(0,0,-1));const DA=()=>Ca?qe.lookAt(qe.position.x,0,qe.position.z):qe.lookAt(qe.position.clone().add(new L(Math.sin(Ot)*Math.cos(kt),Math.sin(kt),-Math.cos(Ot)*Math.cos(kt))));let xn=null,Mn=null,mn=null,Nt=$t.get("follow"),fr=Number($t.get("span")??70);const Uh=document.getElementById("follow"),Rs=i=>{Nt=i,fr=70,xn=Mn=mn=null};Uh.addEventListener("click",()=>Rs(null));const cc=document.createElement("div");cc.id="zoom";document.body.appendChild(cc);let Fm=0,lc=null;const Es=i=>{if(Nt){const e=fr*i;fr=vt.clamp(e,15,3e3),lc=e<15?"in":e>3e3?"out":null}else{const e=qe.fov*i;qe.fov=vt.clamp(e,1.2,75),qe.updateProjectionMatrix(),lc=e<1.2?"in":e>75?"out":null}Fm=performance.now()},NA=()=>{const i=performance.now()-Fm;if(cc.classList.toggle("show",i<1500),i>1600)return;const e=Math.tan(25*Math.PI/180)/Math.tan(qe.fov*Math.PI/360);cc.textContent=`${e<10?e.toFixed(1):Math.round(e)}×`+(lc==="in"?" · closest":lc==="out"?" · widest":"")},yi=new Map;let Xo=0;const es=Pt.domElement;let Bn=null;es.addEventListener("pointerdown",i=>{Bn={x:i.clientX,y:i.clientY,moved:!1},yi.set(i.pointerId,{x:i.clientX,y:i.clientY}),es.setPointerCapture(i.pointerId),xn=Mn=mn=null});const Om=i=>{yi.delete(i.pointerId),Xo=0};es.addEventListener("pointerup",i=>{if(Bn&&!Bn.moved&&yi.size===1){const e=tt.pick(i.clientX,i.clientY,qe,innerWidth,innerHeight);Rs(e&&e!==Nt?e:null)}Bn=null,Om(i)});es.addEventListener("pointercancel",Om);es.addEventListener("pointermove",i=>{const e=yi.get(i.pointerId);if(!e){i.pointerType==="mouse"&&(es.style.cursor=tt.tagUnder(i.clientX,i.clientY)?"pointer":"");return}if(Bn&&Math.hypot(i.clientX-Bn.x,i.clientY-Bn.y)>6&&(Bn.moved=!0),yi.size>1&&Bn&&(Bn.moved=!0),yi.size===1&&Bn?.moved){Nt=null;const t=qe.fov/innerHeight*Math.PI/180;Ot-=(i.clientX-e.x)*t,kt=vt.clamp(kt+(i.clientY-e.y)*t,-.3,1.4)}if(yi.set(i.pointerId,{x:i.clientX,y:i.clientY}),yi.size===2){const[t,n]=[...yi.values()],s=Math.hypot(t.x-n.x,t.y-n.y);Xo&&Es(Xo/s),Xo=s}});addEventListener("wheel",i=>{if(i.target.closest?.("#settings, .card, .pick"))return;i.preventDefault();const e=i.wheelDeltaY??0,t=i.deltaMode!==0||i.deltaX===0&&e!==0&&e%120===0;if(i.ctrlKey||t){Es(Math.exp(i.deltaY*(i.ctrlKey?.01:.001)));return}Nt=null,xn=Mn=mn=null;const n=qe.fov/innerHeight*Math.PI/180;Ot+=i.deltaX*n,kt=vt.clamp(kt-i.deltaY*n,-.3,1.4)},{passive:!1});let Fh=1;addEventListener("gesturestart",i=>{i.preventDefault(),Fh=1});addEventListener("gesturechange",i=>{i.preventDefault();const e=i.scale;Es(Fh/e),Fh=e});const Hn=new Map,UA=document.getElementById("controls");for(const i of UA.querySelectorAll("button[data-act]")){const e=i.dataset.act,t=s=>{s.preventDefault(),xn=Mn=mn=null,e!=="in"&&e!=="out"&&(Nt=null),Hn.set(e,performance.now()),e==="in"&&Es(1/1.5),e==="out"&&Es(1.5),e==="home"&&(xn=Rt.spot.faceDeg,Mn=1,mn=50)},n=()=>Hn.delete(e);i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointerleave",n)}const yu={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"},km=i=>Sc&&(i==="ArrowUp"||i==="ArrowDown")?i==="ArrowUp"?"down":"up":yu[i];addEventListener("keydown",i=>{i.target.closest?.("input, #settings")||(i.key in yu&&(i.preventDefault(),Nt=null,xn=Mn=mn=null,i.repeat||Hn.set(km(i.key),performance.now())),i.key==="Escape"&&(Nt=null),(i.key==="+"||i.key==="=")&&Es(1/1.25),i.key==="-"&&Es(1.25))});const Bm=document.getElementById("invertBtn");let Sc=localStorage.getItem("invert")==="1";const zm=i=>{Sc=i,Bm.setAttribute("aria-checked",String(i)),localStorage.setItem("invert",i?"1":"0"),Hn.delete("up"),Hn.delete("down")};Bm.addEventListener("click",()=>zm(!Sc));zm(Sc);addEventListener("keyup",i=>{i.key in yu&&Hn.delete(km(i.key))});addEventListener("blur",()=>Hn.clear());$t.has("dev")&&document.body.classList.add("dev");const Mu=document.getElementById("gear"),Pa=document.getElementById("settings"),ka=i=>{Pa.hidden=!i,Mu.setAttribute("aria-expanded",String(i))};Mu.addEventListener("click",()=>ka(Pa.hidden));document.getElementById("timePill").addEventListener("click",()=>ka(Pa.hidden));addEventListener("pointerdown",i=>{!Pa.hidden&&!Pa.contains(i.target)&&!Mu.contains(i.target)&&!i.target.closest("#timePill")&&ka(!1)},!0);addEventListener("keydown",i=>{i.key==="Escape"&&ka(!1)});const hc=document.getElementById("spotPill"),Ar=document.getElementById("spots");document.getElementById("spotLabel").textContent=jn.name;for(const i of Th){const e=document.createElement("button");e.innerHTML=`<span></span><i>${i.id===jn.id?"✓":""}</i><small></small>`,e.querySelector("span").textContent=i.name,e.querySelector("small").textContent=i.note,e.addEventListener("click",()=>{i.id===jn.id?Ac(!1):f1(i.id)}),Ar.appendChild(e)}const Ac=i=>{i&&(ka(!1),Ar.style.bottom=`${Math.round(innerHeight-hc.getBoundingClientRect().top+8)}px`),Ar.hidden=!i,hc.setAttribute("aria-expanded",String(i))};hc.addEventListener("click",()=>Ac(Ar.hidden));addEventListener("pointerdown",i=>{!Ar.hidden&&!Ar.contains(i.target)&&!hc.contains(i.target)&&Ac(!1)},!0);addEventListener("keydown",i=>{i.key==="Escape"&&Ac(!1)});const Gm=[...document.querySelectorAll("#view button")],Hm=i=>{if(i!==oc>=Nh){oc=i?Nh:IA,Mn=i?-3:1;for(const e of Gm)e.setAttribute("aria-pressed",String(e.dataset.eye==="up"===i));localStorage.setItem("view",i?"up":"ground")}};for(const i of Gm)i.addEventListener("click",()=>Hm(i.dataset.eye==="up"));localStorage.getItem("view")==="up"&&!$t.has("eye")&&(Hm(!0),qe.position.y=Nh,kt=-3*Math.PI/180,Mn=null);let ma;const FA={clear:{cover:.05,visM:16e3},cloudy:{cover:.7,ceilingFt:5e3,visM:16e3},overcast:{cover:1,ceilingFt:1500,visM:12e3},fog:{cover:1,ceilingFt:200,visM:400,fog:!0},rain:{cover:1,ceilingFt:1800,visM:5e3,falling:"rain"},snow:{cover:1,ceilingFt:2e3,visM:2400,falling:"snow"},storm:{cover:1,ceilingFt:2500,visM:3e3,falling:"storm",heavy:!0}},Oh=$t.get("wx")?FA[$t.get("wx")]:void 0,Qd=$t.get("wind")?(([i,e])=>({windFromDeg:i,windKt:e}))($t.get("wind").split(":").map(Number)):void 0;let Ec=localStorage.getItem("weather")!=="clear";const kh=()=>Oh??(Ec?ma:{cover:.25,visM:16e3}),Vm=[...document.querySelectorAll("#weather button")],Wm=i=>{Ec=i,localStorage.setItem("weather",i?"live":"clear");for(const e of Vm)e.setAttribute("aria-pressed",String(e.dataset.wx==="live"===i));Jm()};for(const i of Vm)i.addEventListener("click",()=>Wm(i.dataset.wx==="live"));Wm(Ec);const OA=(()=>{try{const i=localStorage.getItem("autoTier");return i==="medium"||i==="low"?i:"high"}catch{return"high"}})();let Ri=localStorage.getItem("quality")??"auto",_n=Ri==="auto"?OA:Ri,kA=0;const BA={high:"High",medium:"Medium",low:"Low"},jm=[...document.querySelectorAll("#quality button")],wu=()=>{const i=document.querySelector("#quality button[data-q=auto]");i&&(i.textContent=Ri==="auto"?`Auto · ${{high:"High",medium:"Med",low:"Low"}[_n]}`:"Auto")},zA=i=>{Ri=i,localStorage.setItem("quality",i);for(const e of jm)e.setAttribute("aria-pressed",String(e.dataset.q===i));i!=="auto"?dc(i):_n!=="high"&&dc("high"),wu()};wu();for(const i of jm)i.setAttribute("aria-pressed",String(i.dataset.q===Ri)),i.addEventListener("click",()=>zA(i.dataset.q));const Xm=document.getElementById("labelsBtn"),qm=i=>{tt.showLabels=i,Xm.setAttribute("aria-checked",String(i)),localStorage.setItem("labels",i?"1":"0")};Xm.addEventListener("click",()=>qm(!tt.showLabels));const GA=document.getElementById("home"),HA=document.getElementById("looking"),VA=document.getElementById("lookingAt");GA.addEventListener("click",()=>{Nt=null,xn=Rt.spot.faceDeg,Mn=1,mn=50});const Ym=document.getElementById("hint"),Bh=()=>{Ym.classList.add("gone"),localStorage.setItem("hinted","1")};localStorage.getItem("hinted")?Ym.remove():(es.addEventListener("pointerdown",Bh,{once:!0}),addEventListener("wheel",Bh,{once:!0,passive:!0}));const ep=()=>{localStorage.getItem("hinted")||setTimeout(Bh,15e3)},tp=new wS(document.getElementById("top"),i=>{xn=null,Nt=null,Ot+=i*Math.PI/180},i=>Rs(i.id===Nt?null:i.id)),Er=i=>{const[e,t]=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"numeric",hourCycle:"h23"}).format(i).split(":").map(Number);return e*60+t},zh=document.getElementById("clock"),WA=document.getElementById("clockLabel"),Km=document.getElementById("live"),jA=i=>{if(!i)return null;const e=/^(\d{1,2}):(\d{2})$/.exec(i);if(e)return(Number(e[1])*60+Number(e[2]))%1440;const t=Number(i);return Number.isFinite(t)?((Er(new Date)+t*60)%1440+1440)%1440:null};let Ln=jA($t.get("t"));const XA=()=>Ln==null?new Date:new Date(Date.now()+(Ln-Er(new Date))*6e4);zh.addEventListener("input",()=>{Ln=Number(zh.value)});Km.addEventListener("click",()=>{Ln=null});const qA=document.getElementById("pillLabel"),YA=document.getElementById("timePill"),Al=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"2-digit"}),tt=new gS(Bt,Rt,document.getElementById("labels"));tt.renderer=Pt;qm(localStorage.getItem("labels")!=="0");const $m=document.getElementById("ghostsBtn"),Gh=(i,e=!0)=>{tt.setGhosts(i),$m.setAttribute("aria-checked",String(i)),e&&localStorage.setItem("ghosts",i?"1":"0")};$m.addEventListener("click",()=>{Gh(!tt.showGhosts),Cs.refresh();try{Tc()}catch{}});{const i=$t.get("ghosttime"),e=i&&/^(\d{1,2}):(\d{2})$/.exec(i);let t=0;if(e){const s=new Date;t=(((Number(e[1])*60+Number(e[2])-Er(s))%1440+2160)%1440-720)*6e4-s.getSeconds()*1e3,Ln==null&&(Ln=(Number(e[1])*60+Number(e[2]))%1440)}else i&&Number.isFinite(Date.parse(i))&&(t=Date.parse(i)-Date.now(),Ln==null&&(Ln=Er(new Date(Date.parse(i)))));tt.ghostOffset=t;const n=$t.get("ghosts");Gh(n==="1"||n==="0"||i?n!=="0":localStorage.getItem("ghosts")==="1",!1)}const Su=document.getElementById("left"),KA=document.getElementById("top"),El=new F1(Su,()=>Rs(null),Rt),Cs=new S1(Su,i=>Rs(i),i=>tt.live.has(i),()=>tt.showGhosts);window.field=Cs;tt.onFeed=i=>{const e=i;Cs.set(e.log,e.specials,e.ahead,e.ghostBoard,e.summonBoard),ma=e.wx??ma,Vh=e.seen,Qm=e.pollAgeS,eg=e.ahead?.length??0;const t=zM??ma?.snowM??0;$i.snow.value=t<.002?0:Math.min(.25+.45*(t/.0254)**.7,1),Jm()};function Jm(){const i=kh();if(!i)return;const e=i.cover??.3,t=i.ceilingFt??99999,n=t<=3e3?1:t<=8e3?.8:.6;Mi.weather.cover=Math.min(Math.max(e,.02),1),Mi.weather.gloom=Math.max(vt.smoothstep(e,.7,1)*n,i.falling?.85:0,i.fog?.9:0),Mi.weather.visM=i.visM??16e3,Dh.set(i.falling,i.light,i.heavy),$i.wet.value=i.falling==="rain"||i.falling==="storm"?1:0}function $A(i){if(!i)return"";const e=i.tempC!=null?`${Math.round(i.tempC*9/5+32)}°F`:"",t=i.falling==="storm"?"thunderstorms":i.falling?`${i.light?"light ":i.heavy?"heavy ":""}${i.falling}`:i.fog&&(i.visM??9999)<1e3?"fog":i.fog?"mist":(i.cover??0)<.1?"clear":(i.cover??0)<.3?"mostly clear":(i.cover??0)<.6?"partly cloudy":(i.cover??0)<.9?"mostly cloudy":"overcast";return[e,t].filter(Boolean).join(", ")}const Ts=new B1,qo=document.getElementById("soundBtn");let ga=!1;qo.addEventListener("click",async()=>{if(ga){ga=!1,qo.setAttribute("aria-checked","false"),localStorage.setItem("sound","0");return}const i=await Ts.toggle();qo.setAttribute("aria-checked",String(i)),localStorage.setItem("sound",i?"1":"0")});if(localStorage.getItem("sound")==="1"){qo.setAttribute("aria-checked","true"),ga=!0;const i=async e=>{e.target.closest?.("#soundBtn")||(removeEventListener("pointerdown",i,!0),removeEventListener("keydown",i,!0),ga&&!Ts.on&&(ga=!1,await Ts.toggle()))};addEventListener("pointerdown",i,!0),addEventListener("keydown",i,!0)}const La=new sc,Au=document.getElementById("gyroBtn"),np=document.getElementById("gyroNote"),Zm=async i=>{if(i&&!sc.secure()){np.textContent="Needs the https address";return}const e=i?await La.start():(La.stop(),!1);i&&!e&&(np.textContent="Motion wasn’t allowed. Reload to be asked again."),Au.setAttribute("aria-checked",String(e)),localStorage.setItem("gyro",e?"1":"0")};Au.addEventListener("click",()=>Zm(!La.on));if(sc.possible()&&sc.secure()&&localStorage.getItem("gyro")==="1"){Au.setAttribute("aria-checked","true");const i=e=>{e.target.closest?.("#gyroBtn")||(removeEventListener("touchend",i,!0),La.on||Zm(!0))};addEventListener("touchend",i,!0)}es.addEventListener("touchstart",i=>{const e=i.touches[0]?.clientX??50;(e<24||e>innerWidth-24)&&i.preventDefault()},{passive:!1});const No=new Map,Wi=new Set;function JA(i,e){const t=i.ac;if(t?.cr?.quiet)return 0;const n=tt.at(i,e),s=tt.at(i,e+5e3),r=i.shown.y/.3048,a=s.v<n.v-2;if(!n.ground){if(Wi.has(i.hex)){if(r<4e3)return r<1500?1:.92;Wi.delete(i.hex)}return r<2e3&&n.climb<1.5?r<40?.12:.32:n.climb>1.5?r<1e4?.92:.8:n.climb<-1.5?.32:.55}if(Wi.has(i.hex)){if(a&&n.v>15)return Wi.delete(i.hex),.15;if(n.v<10&&s.v<10)Wi.delete(i.hex);else return 1}if(!s.ground&&n.v>10)return Wi.add(i.hex),1;const o=!tt.at(i,e-6e4).ground;return!o&&(s.v>18&&s.v>n.v+3||n.v>25&&!a)?(Wi.add(i.hex),1):n.v>38&&(a||o)?.68:n.v>15?.15:n.v>1.5||s.v>1.5?.2:t?.cr?.gate?0:.12}let ip=0,sp=performance.now();const ZA=()=>{const i=Date.now()-2e4,e=[];let t=null;const n=performance.now(),s=Math.min((n-sp)/1e3,1);sp=n;const r=qe.getWorldDirection(new L),a={dir:{x:r.x,y:-r.z,z:r.y},zoom:Math.max(50/qe.fov,1),half:qe.fov*Math.PI/360};for(const o of tt.live.values()){if(!o.fixes.length)continue;const l=JA(o,i),h=No.get(o.hex)??l,c=h+(l-h)*(1-Math.exp(-s/(l>h?1.6:2.8)));No.set(o.hex,c);const f=tt.at(o,i).pos,u=tt.at(o,i-500).pos,d={x:o.shown.x-qe.position.x,y:-(o.shown.z-qe.position.z),z:o.shown.y-qe.position.y},g=tt.at(o,i),b=g.ground?Math.min(Math.max((g.v-8)/70,0),1):0,m=k1(d,{x:(f.x-u.x)*2,y:-(f.z-u.z)*2,z:(f.y-u.y)*2},Ot*180/Math.PI,c,o.heading,a,b);m&&(o.hex===Nt?t=m:e.push({hex:o.hex,v:m}))}for(const o of No.keys())tt.live.has(o)||(No.delete(o),Wi.delete(o));Ts.update(t,e)},Ai=document.createElement("button");Ai.id="alert";Ai.hidden=!0;document.getElementById("top").appendChild(Ai);let pn=null,rp=0;const Hh=new Map;Ai.addEventListener("click",()=>{pn&&Rs(pn.hex),Ai.hidden=!0,pn=null});const ap=i=>{const e=Date.now()-2e4,t=tt.at(i,e).pos,n=tt.at(i,e-1e3).pos,s=i.shown.x-qe.position.x,r=-(i.shown.z-qe.position.z),a=i.shown.y-qe.position.y,o=t.x-n.x,l=-(t.z-n.z),h=t.y-n.y,c=o*o+l*l;if(c<25)return null;const f=-(s*o+r*l)/c,u=s+o*f,d=r+l*f,g=a+h*Math.max(f,0);return{secs:f,groundM:Math.hypot(u,d),elevDeg:Math.atan2(g,Math.hypot(u,d))*180/Math.PI,x:s,y:r,z:a}},QA=(i,e,t)=>{const n=((Math.atan2(i,e)-Ot)*180/Math.PI+540)%360-180,s=Math.atan2(t,Math.hypot(i,e))*180/Math.PI-kt*180/Math.PI,r=Math.abs(n)<=15?"ahead":Math.abs(n)>=150?"behind you":`${Math.round(Math.abs(n))}° ${n>0?"right":"left"}`;return Math.abs(s)>=10?`${r}, ${Math.round(Math.abs(s))}° ${s>0?"up":"down"}`:r},eE=()=>{const i=Date.now();if(!pn&&i-rp>=2e4){let r=null;for(const a of tt.live.values()){if(a.ghost||a.summon||a.ground||!a.fixes.length||(a.shown.y+Rt.groundM)/.3048>12e3||i-(Hh.get(a.hex)??-1/0)<20*6e4)continue;const o=ap(a);!o||o.secs<15||o.secs>40||!(o.elevDeg>=40||o.groundM<=2500)||(!r||o.secs<r.secs)&&(r={p:a,secs:o.secs,overhead:o.elevDeg>=60})}r&&(Hh.set(r.p.hex,i),rp=i,pn={hex:r.p.hex,name:r.p.name,overhead:r.overhead,until:i+r.secs*1e3+8e3},Ts.chime(),Cs.note({t:Date.now()-2e4,hex:r.p.hex,flight:r.p.name,text:r.overhead?"Coming overhead":"Passing close"}))}const e=pn&&tt.live.get(pn.hex);if(!pn||!e||i>pn.until||Nt===pn.hex){Ai.hidden=!0,pn=null;return}const t=ap(e);if(!t||t.secs>0&&(t.secs>45||!(t.elevDeg>=35||t.groundM<=3e3))){Ai.hidden=!0,pn=null;return}const n=Math.max(Math.round(t.secs),0),s=n>0?`in ${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`:"now";Ai.textContent=`${pn.name} · ${pn.overhead?"overhead":"passes close"} ${s} · ${QA(t.x,t.y,t.z)}`,Ai.hidden=!1};setInterval(eE,250);window.alerts=Hh;window.follow=Rs;Oa("Mixing the paint",.3);await Promise.all([tt.load("/models/delta.glb"),null]);window.planes=tt;window.scene=Bt;window.renderer=Pt;window.camera=qe;const Tc=async()=>{try{const i=await tt.poll();Zd.textContent=` ${i} airliners within 15 nm · ${BA[_n]} quality${Pt.getPixelRatio()<1?` at ${Math.round(Pt.getPixelRatio()*100)}%`:""}`,Wh=0}catch(i){Zd.textContent=` feed: ${i.message}`,Wh++}Cs.setStatus(tE())};let Vh,Qm,eg=0,Wh=0;const tE=()=>{if(Wh>=2||(Qm??0)>60)return{trouble:!0,text:"The live feed isn’t coming through right now. Planes may be missing or out of date."};if(!Vh||eg||[...tt.live.values()].some(o=>!o.ghost&&!o.summon&&!o.ground&&Math.hypot(o.shown.x,o.shown.z)<15*1852))return null;const{shown:e,ground:t,hidden:n}=Vh,s=(o,l,h)=>`${o} ${o===1?l:h}`,r=e?`The feed is live and sees ${s(e,"airliner","airliners")} near the field${t?`, ${t===e?e===1?"on the ground":"all on the ground":`${t} on the ground`}`:""}.`:"The feed is live but sees no airliners near the field.",a=n?` It also sees ${s(n,"small plane or private jet","small planes and private jets")}, which this view leaves out.`:"";return{trouble:!1,text:`A quiet spell. Nothing is landing or taking off right now. ${r}${a}`}},Tl=document.getElementById("summonBtn"),Rl=document.getElementById("toast"),jh="summonId",nE=()=>{let i=null;try{i=localStorage.getItem(jh)}catch{}if(!i||!/^[A-Za-z0-9-]{8,64}$/.test(i)){i=Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,"0")).join("");try{localStorage.setItem(jh,i)}catch{}}return i};try{const i=localStorage.getItem(jh);i&&(tt.summonId=i)}catch{}let op=0;const cp=i=>{Rl.textContent=i,Rl.classList.add("show"),clearTimeout(op),op=window.setTimeout(()=>Rl.classList.remove("show"),3500)};Tl.addEventListener("click",async()=>{tt.summonId??=nE(),Tl.disabled=!0;try{const i=await Rh(`/summon?client=${encodeURIComponent(tt.summonId)}`,{method:"POST"}),e=i.ok?(await i.json()).planes?.length??0:0;e&&(tt.summonUntil=Date.now()+20*6e4,localStorage.setItem("summonUntil",String(tt.summonUntil))),cp(e?`${e} summoned planes on the way`:i.status===429?"Summon needs a short rest. Try again in a few minutes.":"Summon isn’t working right now"),e&&await Tc()}catch{cp("Summon isn’t working right now")}finally{Tl.disabled=!1}});Oa("Finding the planes",.4);await Tc();setInterval(Tc,5e3);const iE=performance.now(),sE=setInterval(async()=>{const{wanted:i,done:e}=tt.buildStats(),t=i?e/i:1;if(Oa(i?`Painting the planes · ${e} of ${i}`:"Ready",.45+.55*t),t>=1||performance.now()-iE>12e3){clearInterval(sE);const n=performance.now();await Promise.all([ur(Bt),tt.warmUp()]),ym(Bt),Ra(Bt);for(const s of[Ms.group,pa.group])s.traverse(r=>{const a=r;if(!a.isMesh||a.isInstancedMesh||a.isPoints||a.isLine||!a.geometry||a.geometry.userData.freed)return;const o=a.geometry.getAttribute("position");!o||o.count<2e3||Tm(a.geometry)});Mc.push({at:Math.round(n),name:"warm-up behind the cover",ms:Math.round(performance.now()-n)}),tt.loading=!1,ba=0,fc=0,_s.length=0,Ia=performance.now(),Da=Ia,setTimeout(()=>{const s=document.getElementById("loading");if(!s.classList.contains("splash")){s.classList.add("done"),ep();return}const r=document.getElementById("enter"),a=()=>{removeEventListener("keydown",o),s.classList.add("done");try{sessionStorage.setItem("entered","1")}catch{}ep()},o=l=>{l.key==="Enter"&&a()};s.classList.add("ready"),r.addEventListener("click",a,{once:!0}),addEventListener("keydown",o),r.focus()},300)}},250);let lp=!1;Xw(()=>{if(lp||!Number.isFinite(Da))return null;const{wanted:i,done:e}=tt.buildStats();return e>=i||performance.now()-Da>3e4?(lp=!0,null):"planes"});Object.assign(window,{__settleLog:Mc,__settleNote:Yw});function Eu(){Pt.setSize(innerWidth,innerHeight),Nr.setSize(innerWidth,innerHeight),qe.aspect=innerWidth/innerHeight,qe.updateProjectionMatrix()}const uc=Math.min(devicePixelRatio,matchMedia("(pointer: fine)").matches?1.5:2);let kn=uc,ba=0,fc=0,Ia=performance.now(),Cl=0,rE=null;const tg=()=>rE??=Pt.shadowMap.enabled?Gw():Promise.resolve();let hp=0;const dc=async i=>{const e=++hp;i==="low"&&Pt.shadowMap.enabled&&Xh&&(Id("tier","device"),await Promise.race([tg(),new Promise(t=>setTimeout(t,4e3))]),e!==hp)||(ng(i),Xh?(Id("tier","device"),ra=performance.now(),Yo=0):Sm("tier"))};let ra=0,Yo=0;const aE=i=>{ra&&(Yo=i<50?Yo+1:0,(Yo>=10&&performance.now()-ra>300||performance.now()-ra>8e3)&&(ra=0,Sm("tier")))};let Xh=!1;const ng=i=>{if(_n=i,wu(),Ri==="auto")try{localStorage.setItem("autoTier",i)}catch{}const e=Mi.sunLight,t=i==="high"?4096:2048;e.shadow.mapSize.x!==t&&(e.shadow.mapSize.set(t,t),e.shadow.map?.dispose(),e.shadow.map=null);const n=i!=="low";Pt.shadowMap.enabled!==n&&(Pt.shadowMap.enabled=n,Bt.traverse(s=>{const r=s.material;if(r)for(const a of Array.isArray(r)?r:[r])a.needsUpdate=!0})),Bt.traverse(s=>{const r=s;!r.isMesh||r.userData.minorCaster===void 0||(r.castShadow=i==="high"&&r.userData.minorCaster)}),tt.shadowRange=i==="high"?{m:1500,agl:300}:{m:800,agl:5},Ko=i==="low"?Math.min(.75,uc):1};let Ko=1;_n!=="high"&&ng(_n);const _s=[];let Uo=0,tr=0,up=!1,Da=1/0,Pl=3e4;const oE=i=>{ba++,fc+=i,_s.push(i);const e=performance.now();if(e-Ia<4e3||ba<60)return;_s.sort((a,o)=>a-o);const t=_s[_s.length>>1];ba=0,fc=0,_s.length=0,Ia=e;let n=kn;const s=e-Da>45e3,r=t<17.5;Uo=t>22?Uo+1:0,tr=r?tr+1:0,t>22?(Ri==="auto"&&_n!=="low"&&kn<=Ko&&tg(),e-Cl<1e4&&(Pl=Math.min(Pl*2,6e5)),n=Math.max(Ko,kn-.25),n===kn&&Ri==="auto"&&_n!=="low"&&s&&Uo>=2&&(dc(_n==="high"?"medium":"low"),Uo=0,n=Math.max(Ko,kn-.25))):tr>=2&&kn<uc&&e-Cl>Pl?(n=Math.min(uc,kn+.25),Cl=e,tr=0):tr>=2&&Ri==="auto"&&_n!=="high"&&!up&&(up=!0,tr=0,dc(_n==="low"?"medium":"high")),n!==kn&&(kn=n,Pt.setPixelRatio(kn),Nr.setPixelRatio(kn),Eu())};addEventListener("resize",Eu);Eu();const ig=[];Ms.group.traverse(i=>{i.name==="fence"&&ig.push(i.material)});let Ll=performance.now();const nr={hd:-1,fov:-1,t:0},cE=new W1(()=>Cs.rows(),i=>Ts.hush(i));let fp=0,sg=performance.now(),ta=!1;for(const i of["pointerdown","pointermove","wheel","keydown"])addEventListener(i,()=>{sg=performance.now()},{passive:!0,capture:!0});Pt.setAnimationLoop(()=>{if(cE.shown){Ll=performance.now();return}const i=performance.now(),e=i-sg>1e4&&!Nt&&!tt.busyNear(qe.position)&&Da<i;if(e!==ta&&(ta=e,window.__calm=ta,ba=0,fc=0,_s.length=0,Ia=i),i-fp<(ta?1e3/30:1e3/60)-2)return;fp=i;const t=i,n=Math.min((t-Ll)/1e3,.25);Ll=t,ta||oE(n*1e3),Xh=!0,aE(n*1e3),Vw(),qw(t);const s=d=>1-Math.exp(-d*n),r=XA(),a=Mi.update(r,qe.position);Ln==null&&(zh.value=String(Er(r))),WA.textContent=Al.format(r),Km.classList.toggle("on",Ln==null);{const d=Ec||Oh?$A(kh()):"";qA.textContent=(Ln==null?`Live · ${Al.format(r)}`:Al.format(r))+(d?` · ${d}`:"")}YA.classList.toggle("scrubbed",Ln!=null);const o=1-vt.smoothstep(a,.15,.6);Pt.shadowMap.autoUpdate=Mi.sunLight.intensity>.08&&(_n==="high"||(kA++&1)===0);{const d=Qd??kh();Dh.update(n,qe.position,d?.windFromDeg,d?.windKt,o);const g=Qd??Oh??ma;Ms.aimSocks(g?.windFromDeg,g?.windKt??0,performance.now()/1e3,o)}Mi.weather.flash=Dh.flash;for(const d of Ms.nightOnly)d.visible=o>.02;Ih?.update(o),Nm.set(o,performance.now()/1e3);for(const d of pa.glowing)d.emissiveIntensity=d.userData.nightGlow*o;for(const d of pa.group.children)d.userData.nightOnly&&(d.visible=o>.02);pa.update(o,performance.now()/1e3,qe.position),Um?.update(o,Er(r)/60,Pt,Bt.fog),LA.update(r,qe.position,gm(Rt.spot.lat,Rt.spot.lon,r).el,qe,innerHeight,1-Math.max(Mi.weather.gloom,vt.smoothstep(Mi.weather.cover,.5,.95)*.9)),_u.update(Date.now(),o),$i.night.value=o,tt.night=o;for(const d of Dm.glowing)d.emissiveIntensity=d.userData.nightGlow*o;for(const d of Ms.nightGlass)d.emissiveIntensity=d.userData.nightGlow*o;Ji.enabled=o>.05&&_n!=="low",Ji.strength=.35*o,Ji.threshold=.85,Ji.radius=.3;const l=n,h=qe.fov/50*.9;Hn.has("left")&&(Ot-=h*l),Hn.has("right")&&(Ot+=h*l),Hn.has("up")&&(kt=Math.min(1.4,kt+h*l)),Hn.has("down")&&(kt=Math.max(-.3,kt-h*l));const c=La.step();c&&!Nt&&xn==null&&!Ca&&(Ot+=c.dYaw,kt=vt.clamp(kt+c.dPitch,-.3,1.4));const f=Nt?tt.live.get(Nt):void 0;if(Nt&&!f&&(Nt=null),f){const d=f.shown.x-qe.position.x,g=f.shown.z-qe.position.z,b=Math.max(Math.hypot(d,g),1),m=El.coverPx(),p=m?Math.atan(m/2/(innerHeight/2)*Math.tan(qe.fov*Math.PI/360)):0,v=Math.atan2(d,-g),x=Math.atan2(f.shown.y+3-qe.position.y,b)-p,_=A=>2*b*Math.tan(A*Math.PI/360);fr=vt.clamp(fr,Math.max(15,_(1.2)),Math.min(3e3,_(75)));const S=vt.clamp(2*Math.atan(fr/2/b)*180/Math.PI,1.2,75),M=s(5);Ot+=Math.atan2(Math.sin(v-Ot),Math.cos(v-Ot))*M,kt+=(x-kt)*M,qe.fov+=(S-qe.fov)*M,qe.updateProjectionMatrix()}if(Uh.style.display="none",tt.selected=f?Nt:null,El.show(f?.ac??null),Cs.setCompact(!!f),Su.style.top=innerWidth<=600?`${Math.round(KA.getBoundingClientRect().bottom+8)}px`:"",Ts.on&&performance.now()-ip>100&&(ip=performance.now(),ZA()),f&&El.update(f,tt.at(f,Date.now()-2e4).v,Rt.groundM,qe.position,Date.now()-2e4),f&&(Uh.textContent=`Following ${f.name}  ✕`),xn!=null){const d=xn*Math.PI/180,g=Math.atan2(Math.sin(d-Ot),Math.cos(d-Ot));Ot+=g*s(7),Math.abs(g)<5e-4&&mn==null&&(xn=null)}if(Mn!=null){const d=Mn*Math.PI/180-kt;kt+=d*s(7),Math.abs(d)<5e-4&&mn==null&&(Mn=null)}mn!=null&&(qe.fov+=(mn-qe.fov)*s(6),qe.updateProjectionMatrix(),Math.abs(mn-qe.fov)<.05&&(mn=null,Mn=null,xn=null));{const g=(Math.abs(Math.atan2(Math.sin(Ot-Rt.spot.faceDeg*Math.PI/180),Math.cos(Ot-Rt.spot.faceDeg*Math.PI/180)))>.6||qe.fov<30||Math.abs(kt-Math.PI/180)>.35)&&!Nt&&mn==null;if(HA.classList.toggle("show",g),g){const b=(Ot*180/Math.PI%360+360)%360;VA.textContent=`Looking ${["N","NE","E","SE","S","SW","W","NW"][Math.floor((b+22.5)/45)%8]} · ${Math.round(b)%360}°`}}NA(),Ca||(qe.position.y+=(oc-qe.position.y)*s(3)),Ms.nearTrees.visible=qe.position.y<5,DA();const u=2*Math.atan(Math.tan(qe.fov*Math.PI/360)*qe.aspect)*180/Math.PI;{const d=(Ot*180/Math.PI%360+360)%360;(Math.abs(d-nr.hd)>.01||Math.abs(u-nr.fov)>.01||t-nr.t>100)&&(nr.hd=d,nr.fov=u,nr.t=t,tp.set(tt.blips(qe.position.y)),tp.draw(d,u))}{const d=vt.smoothstep(qe.fov,15,45);for(const g of ig)g.opacity=d}tt.frame(qe,innerWidth,innerHeight),Nr.render()});
