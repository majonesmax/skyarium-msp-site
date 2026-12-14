(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jh="170",ig=0,Eu=1,sg=2,up=1,fp=2,gi=3,Ri=0,$t=1,en=2,Ai=0,ir=1,an=2,Tu=3,Ru=4,rg=5,fs=100,ag=101,og=102,cg=103,lg=104,hg=200,ug=201,fg=202,dg=203,Pl=204,Ll=205,pg=206,mg=207,gg=208,bg=209,vg=210,xg=211,_g=212,yg=213,Mg=214,Il=0,Dl=1,Nl=2,hr=3,Ul=4,Fl=5,Ol=6,kl=7,dp=0,wg=1,Sg=2,Yi=0,pp=1,mp=2,gp=3,bp=4,Ag=5,vp=6,Xh=7,Cu="attached",Eg="detached",xp=300,ur=301,fr=302,Bl=303,zl=304,fc=306,vs=1e3,Wi=1001,Yo=1002,on=1003,_p=1004,ea=1005,_n=1006,No=1007,Mi=1008,Ci=1009,yp=1010,Mp=1011,ga=1012,qh=1013,xs=1014,zn=1015,Zn=1016,Yh=1017,Kh=1018,dr=1020,wp=35902,Sp=1021,Ap=1022,Cn=1023,Ep=1024,Tp=1025,sr=1026,pr=1027,$h=1028,Jh=1029,Rp=1030,Zh=1031,Qh=1033,Uo=33776,Fo=33777,Oo=33778,ko=33779,Gl=35840,Hl=35841,Vl=35842,Wl=35843,jl=36196,Xl=37492,ql=37496,Yl=37808,Kl=37809,$l=37810,Jl=37811,Zl=37812,Ql=37813,eh=37814,th=37815,nh=37816,ih=37817,sh=37818,rh=37819,ah=37820,oh=37821,Bo=36492,ch=36494,lh=36495,Cp=36283,hh=36284,uh=36285,fh=36286,ba=2300,va=2301,Ec=2302,Pu=2400,Lu=2401,Iu=2402,Tg=2500,Rg=0,Pp=1,dh=2,Cg=3200,Pg=3201,Lp=0,Lg=1,Hi="",dt="srgb",ln="srgb-linear",dc="linear",yt="srgb",Es=7680,Du=519,Ig=512,Dg=513,Ng=514,Ip=515,Ug=516,Fg=517,Og=518,kg=519,ph=35044,Nu="300 es",wi=2e3,Ko=2001;class Sr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uu=1234567;const sa=Math.PI/180,mr=180/Math.PI;function Ln(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function eu(i,e){return(i%e+e)%e}function Bg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zg(i,e,t){return i!==e?(t-i)/(e-i):0}function ra(i,e,t){return(1-t)*i+t*e}function Gg(i,e,t,n){return ra(i,e,1-Math.exp(-t*n))}function Hg(i,e=1){return e-Math.abs(eu(i,e*2)-e)}function Vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function jg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xg(i,e){return i+Math.random()*(e-i)}function qg(i){return i*(.5-Math.random())}function Yg(i){i!==void 0&&(Uu=i);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kg(i){return i*sa}function $g(i){return i*mr}function Jg(i){return(i&i-1)===0&&i!==0}function Zg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function e0(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const bt={DEG2RAD:sa,RAD2DEG:mr,generateUUID:Ln,clamp:Bt,euclideanModulo:eu,mapLinear:Bg,inverseLerp:zg,lerp:ra,damp:Gg,pingpong:Hg,smoothstep:Vg,smootherstep:Wg,randInt:jg,randFloat:Xg,randFloatSpread:qg,seededRandom:Yg,degToRad:Kg,radToDeg:$g,isPowerOfTwo:Jg,ceilPowerOfTwo:Zg,floorPowerOfTwo:Qg,setQuaternionFromProperEuler:e0,normalize:Mt,denormalize:Bn};class re{constructor(e=0,t=0){re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class st{constructor(e,t,n,s,r,a,o,c,l){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],b=s[0],p=s[3],m=s[6],v=s[1],x=s[4],_=s[7],A=s[2],M=s[5],S=s[8];return r[0]=a*b+o*v+c*A,r[3]=a*p+o*x+c*M,r[6]=a*m+o*_+c*S,r[1]=l*b+h*v+u*A,r[4]=l*p+h*x+u*M,r[7]=l*m+h*_+u*S,r[2]=f*b+d*v+g*A,r[5]=f*p+d*x+g*M,r[8]=f*m+d*_+g*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/g;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Tc.makeScale(e,t)),this}rotate(e){return this.premultiply(Tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Tc=new st;function Dp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function t0(){const i=xa("canvas");return i.style.display="block",i}const Fu={};function ta(i){i in Fu||(Fu[i]=!0,console.warn(i))}function n0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function i0(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function s0(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ut={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?dc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ou=[.64,.33,.3,.6,.15,.06],ku=[.2126,.7152,.0722],Bu=[.3127,.329],zu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ut.define({[ln]:{primaries:Ou,whitePoint:Bu,transfer:dc,toXYZ:zu,fromXYZ:Gu,luminanceCoefficients:ku,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:Ou,whitePoint:Bu,transfer:yt,toXYZ:zu,fromXYZ:Gu,luminanceCoefficients:ku,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}});let Ts;class r0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ts===void 0&&(Ts=xa("canvas")),Ts.width=e.width,Ts.height=e.height;const n=Ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let a0=0;class Np{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rc(s[a].image)):r.push(Rc(s[a]))}else r=Rc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?r0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let o0=0;class zt extends Sr{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=Wi,s=Wi,r=_n,a=Mi,o=Cn,c=Ci,l=zt.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Ln(),this.name="",this.source=new Np(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=xp;zt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],b=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,_=(d+1)/2,A=(m+1)/2,M=(h+f)/4,S=(u+b)/4,E=(g+p)/4;return x>_&&x>A?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=M/n,r=S/n):_>A?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=S/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-b)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class c0 extends Sr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new zt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Np(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mn extends c0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Up extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class l0 extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=b;return}if(u!==b||c!==f||l!==d||h!==g){let p=1-o;const m=c*f+l*d+h*g+u*b,v=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const A=Math.sqrt(x),M=Math.atan2(A,m*v);p=Math.sin(p*M)/A,o=Math.sin(o*M)/A}const _=o*v;if(c=c*p+f*_,l=l*p+d*_,h=h*p+g*_,u=u*p+b*_,p===1-o){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-o*d,e[t+2]=l*g+h*d+o*f-c*u,e[t+3]=h*g-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cc.copy(this).projectOnVector(e),this.sub(Cc)}reflect(e){return this.sub(Cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cc=new L,Hu=new mn;class In{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),za.subVectors(this.max,Ur),Rs.subVectors(e.a,Ur),Cs.subVectors(e.b,Ur),Ps.subVectors(e.c,Ur),Ii.subVectors(Cs,Rs),Di.subVectors(Ps,Cs),Zi.subVectors(Rs,Ps);let t=[0,-Ii.z,Ii.y,0,-Di.z,Di.y,0,-Zi.z,Zi.y,Ii.z,0,-Ii.x,Di.z,0,-Di.x,Zi.z,0,-Zi.x,-Ii.y,Ii.x,0,-Di.y,Di.x,0,-Zi.y,Zi.x,0];return!Pc(t,Rs,Cs,Ps,za)||(t=[1,0,0,0,1,0,0,0,1],!Pc(t,Rs,Cs,Ps,za))?!1:(Ga.crossVectors(Ii,Di),t=[Ga.x,Ga.y,Ga.z],Pc(t,Rs,Cs,Ps,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ci=[new L,new L,new L,new L,new L,new L,new L,new L],Nn=new L,Ba=new In,Rs=new L,Cs=new L,Ps=new L,Ii=new L,Di=new L,Zi=new L,Ur=new L,za=new L,Ga=new L,Qi=new L;function Pc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);const o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const h0=new In,Fr=new L,Lc=new L;class ii{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):h0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);const t=Fr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(Lc)),this.expandByPoint(Fr.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const li=new L,Ic=new L,Ha=new L,Ni=new L,Dc=new L,Va=new L,Nc=new L;class Ia{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ic.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Ic);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ha),o=Ni.dot(this.direction),c=-Ni.dot(Ha),l=Ni.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ic).addScaledVector(Ha,f),d}intersectSphere(e,t){li.subVectors(e.center,this.origin);const n=li.dot(this.direction),s=li.dot(li)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,s,r){Dc.subVectors(t,e),Va.subVectors(n,e),Nc.crossVectors(Dc,Va);let a=this.direction.dot(Nc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,e);const c=o*this.direction.dot(Va.crossVectors(Ni,Va));if(c<0)return null;const l=o*this.direction.dot(Dc.cross(Ni));if(l<0||c+l>a)return null;const h=-o*Ni.dot(Nc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,t,n,s,r,a,o,c,l,h,u,f,d,g,b,p){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,f,d,g,b,p)}set(e,t,n,s,r,a,o,c,l,h,u,f,d,g,b,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),r=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-b*l,t[9]=-o*c,t[2]=b-f*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,b=l*u;t[0]=f-b*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*h,d=a*u,g=o*h,b=o*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+b,t[1]=c*u,t[5]=b*l+f,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=b-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-b*u}else if(e.order==="XZY"){const f=a*c,d=a*l,g=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u0,e,f0)}lookAt(e,t,n){const s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ui.crossVectors(n,gn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ui.crossVectors(n,gn)),Ui.normalize(),Wa.crossVectors(gn,Ui),s[0]=Ui.x,s[4]=Wa.x,s[8]=gn.x,s[1]=Ui.y,s[5]=Wa.y,s[9]=gn.y,s[2]=Ui.z,s[6]=Wa.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],b=n[6],p=n[10],m=n[14],v=n[3],x=n[7],_=n[11],A=n[15],M=s[0],S=s[4],E=s[8],w=s[12],y=s[1],C=s[5],D=s[9],F=s[13],G=s[2],B=s[6],N=s[10],z=s[14],U=s[3],ee=s[7],he=s[11],ne=s[15];return r[0]=a*M+o*y+c*G+l*U,r[4]=a*S+o*C+c*B+l*ee,r[8]=a*E+o*D+c*N+l*he,r[12]=a*w+o*F+c*z+l*ne,r[1]=h*M+u*y+f*G+d*U,r[5]=h*S+u*C+f*B+d*ee,r[9]=h*E+u*D+f*N+d*he,r[13]=h*w+u*F+f*z+d*ne,r[2]=g*M+b*y+p*G+m*U,r[6]=g*S+b*C+p*B+m*ee,r[10]=g*E+b*D+p*N+m*he,r[14]=g*w+b*F+p*z+m*ne,r[3]=v*M+x*y+_*G+A*U,r[7]=v*S+x*C+_*B+A*ee,r[11]=v*E+x*D+_*N+A*he,r[15]=v*w+x*F+_*z+A*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],b=e[7],p=e[11],m=e[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+b*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+p*(+t*l*u-t*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+m*(-s*o*h-t*c*u+t*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],b=e[13],p=e[14],m=e[15],v=u*p*l-b*f*l+b*c*d-o*p*d-u*c*m+o*f*m,x=g*f*l-h*p*l-g*c*d+a*p*d+h*c*m-a*f*m,_=h*b*l-g*u*l+g*o*d-a*b*d-h*o*m+a*u*m,A=g*u*c-h*b*c-g*o*f+a*b*f+h*o*p-a*u*p,M=t*v+n*x+s*_+r*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/M;return e[0]=v*S,e[1]=(b*f*r-u*p*r-b*s*d+n*p*d+u*s*m-n*f*m)*S,e[2]=(o*p*r-b*c*r+b*s*l-n*p*l-o*s*m+n*c*m)*S,e[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*S,e[4]=x*S,e[5]=(h*p*r-g*f*r+g*s*d-t*p*d-h*s*m+t*f*m)*S,e[6]=(g*c*r-a*p*r-g*s*l+t*p*l+a*s*m-t*c*m)*S,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*d+t*c*d)*S,e[8]=_*S,e[9]=(g*u*r-h*b*r-g*n*d+t*b*d+h*n*m-t*u*m)*S,e[10]=(a*b*r-g*o*r+g*n*l-t*b*l-a*n*m+t*o*m)*S,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*d-t*o*d)*S,e[12]=A*S,e[13]=(h*b*s-g*u*s+g*n*f-t*b*f-h*n*p+t*u*p)*S,e[14]=(g*o*s-a*b*s-g*n*c+t*b*c+a*n*p-t*o*p)*S,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*f+t*o*f)*S,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,b=a*h,p=a*u,m=o*u,v=c*l,x=c*h,_=c*u,A=n.x,M=n.y,S=n.z;return s[0]=(1-(b+m))*A,s[1]=(d+_)*A,s[2]=(g-x)*A,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+m))*M,s[6]=(p+v)*M,s[7]=0,s[8]=(g+x)*S,s[9]=(p-v)*S,s[10]=(1-(f+b))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ls.set(s[0],s[1],s[2]).length();const a=Ls.set(s[4],s[5],s[6]).length(),o=Ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Un.copy(this);const l=1/r,h=1/a,u=1/o;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=wi){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,g;if(o===wi)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ko)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=wi){const c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*l,d=(n+s)*h;let g,b;if(o===wi)g=(a+r)*u,b=-2*u;else if(o===Ko)g=r*u,b=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ls=new L,Un=new Je,u0=new L(0,0,0),f0=new L(1,1,1),Ui=new L,Wa=new L,gn=new L,Vu=new Je,Wu=new mn;class Vn{constructor(e=0,t=0,n=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class tu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let d0=0;const ju=new L,Is=new mn,hi=new Je,ja=new L,Or=new L,p0=new L,m0=new mn,Xu=new L(1,0,0),qu=new L(0,1,0),Yu=new L(0,0,1),Ku={type:"added"},g0={type:"removed"},Ds={type:"childadded",child:null},Uc={type:"childremoved",child:null};class Rt extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new L,t=new Vn,n=new mn,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new st}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Xu,e)}rotateY(e){return this.rotateOnAxis(qu,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return ju.copy(e).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xu,e)}translateY(e){return this.translateOnAxis(qu,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ja.copy(e):ja.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Or,ja,this.up):hi.lookAt(ja,Or,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(hi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g0),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,p0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,m0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Rt.DEFAULT_UP=new L(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new L,ui=new L,Fc=new L,fi=new L,Ns=new L,Us=new L,$u=new L,Oc=new L,kc=new L,Bc=new L,zc=new _t,Gc=new _t,Hc=new _t;class Rn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),ui.subVectors(n,t),Fc.subVectors(e,t);const a=Fn.dot(Fn),o=Fn.dot(ui),c=Fn.dot(Fc),l=ui.dot(ui),h=ui.dot(Fc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(a,fi.y),c.addScaledVector(o,fi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return zc.setScalar(0),Gc.setScalar(0),Hc.setScalar(0),zc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Hc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zc,r.x),a.addScaledVector(Gc,r.y),a.addScaledVector(Hc,r.z),a}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),ui.subVectors(e,t),Fn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Fn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ns.subVectors(s,n),Us.subVectors(r,n),Oc.subVectors(e,n);const c=Ns.dot(Oc),l=Us.dot(Oc);if(c<=0&&l<=0)return t.copy(n);kc.subVectors(e,s);const h=Ns.dot(kc),u=Us.dot(kc);if(h>=0&&u<=h)return t.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Ns,a);Bc.subVectors(e,r);const d=Ns.dot(Bc),g=Us.dot(Bc);if(g>=0&&d<=g)return t.copy(r);const b=d*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Us,o);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return $u.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector($u,o);const m=1/(p+b+f);return a=b*m,o=f*m,t.copy(n).addScaledVector(Ns,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function Vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ae{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=eu(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vc(a,r,e+1/3),this.g=Vc(a,r,e),this.b=Vc(a,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){const n=Fp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return ut.fromWorkingColorSpace(Zt.copy(this),e),Math.round(Bt(Zt.r*255,0,255))*65536+Math.round(Bt(Zt.g*255,0,255))*256+Math.round(Bt(Zt.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(Zt.copy(this),t);const n=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=dt){ut.fromWorkingColorSpace(Zt.copy(this),e);const t=Zt.r,n=Zt.g,s=Zt.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(Xa);const n=ra(Fi.h,Xa.h,t),s=ra(Fi.s,Xa.s,t),r=ra(Fi.l,Xa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Zt=new Ae;Ae.NAMES=Fp;let b0=0;class Hn extends Sr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=Ln(),this.name="",this.blending=ir,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Ll,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ll&&(n.blendDst=this.blendDst),this.blendEquation!==fs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends Hn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=dp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new L,qa=new re;class rt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ph&&(e.usage=this.usage),e}}class Op extends rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class kp extends rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class We extends rt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let v0=0;const En=new Je,Wc=new Rt,Fs=new L,bn=new In,kr=new In,Xt=new L;class Ze extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dp(e)?kp:Op)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Wc.lookAt(e),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(bn.min,kr.min),bn.expandByPoint(Xt),Xt.addVectors(bn.max,kr.max),bn.expandByPoint(Xt)):(bn.expandByPoint(kr.min),bn.expandByPoint(kr.max))}bn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Xt.fromBufferAttribute(o,l),c&&(Fs.fromBufferAttribute(e,l),Xt.add(Fs)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<n.count;E++)o[E]=new L,c[E]=new L;const l=new L,h=new L,u=new L,f=new re,d=new re,g=new re,b=new L,p=new L;function m(E,w,y){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[E].add(b),o[w].add(b),o[y].add(b),c[E].add(p),c[w].add(p),c[y].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,w=v.length;E<w;++E){const y=v[E],C=y.start,D=y.count;for(let F=C,G=C+D;F<G;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new L,_=new L,A=new L,M=new L;function S(E){A.fromBufferAttribute(s,E),M.copy(A);const w=o[E];x.copy(w),x.sub(A.multiplyScalar(A.dot(w))).normalize(),_.crossVectors(M,w);const C=_.dot(c[E])<0?-1:1;a.setXYZW(E,x.x,x.y,x.z,C)}for(let E=0,w=v.length;E<w;++E){const y=v[E],C=y.start,D=y.count;for(let F=C,G=C+D;F<G;F+=3)S(e.getX(F+0)),S(e.getX(F+1)),S(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),b=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let b=0,p=c.length;b<p;b++){o.isInterleavedBufferAttribute?d=c[b]*o.data.stride+o.offset:d=c[b]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new rt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ze,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ju=new Je,es=new Ia,Ya=new ii,Zu=new L,Ka=new L,$a=new L,Ja=new L,jc=new L,Za=new L,Qu=new L,Qa=new L;class $e extends Rt{constructor(e=new Ze,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Za.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(jc.fromBufferAttribute(u,e),a?Za.addScaledVector(jc,h):Za.addScaledVector(jc.sub(t),h))}t.add(Za)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Ya.containsPoint(es.origin)===!1&&(es.intersectSphere(Ya,Zu)===null||es.origin.distanceToSquared(Zu)>(e.far-e.near)**2))&&(Ju.copy(r).invert(),es.copy(e.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){const p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,A=x;_<A;_+=3){const M=o.getX(_),S=o.getX(_+1),E=o.getX(_+2);s=eo(this,m,e,n,l,h,u,M,S,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let p=g,m=b;p<m;p+=3){const v=o.getX(p),x=o.getX(p+1),_=o.getX(p+2);s=eo(this,a,e,n,l,h,u,v,x,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){const p=f[g],m=a[p.materialIndex],v=Math.max(p.start,d.start),x=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,A=x;_<A;_+=3){const M=_,S=_+1,E=_+2;s=eo(this,m,e,n,l,h,u,M,S,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),b=Math.min(c.count,d.start+d.count);for(let p=g,m=b;p<m;p+=3){const v=p,x=p+1,_=p+2;s=eo(this,a,e,n,l,h,u,v,x,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function x0(i,e,t,n,s,r,a,o){let c;if(e.side===$t?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ri,o),c===null)return null;Qa.copy(o),Qa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Qa);return l<t.near||l>t.far?null:{distance:l,point:Qa.clone(),object:i}}function eo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ka),i.getVertexPosition(c,$a),i.getVertexPosition(l,Ja);const h=x0(i,e,t,n,Ka,$a,Ja,Qu);if(h){const u=new L;Rn.getBarycoord(Qu,Ka,$a,Ja,u),s&&(h.uv=Rn.getInterpolatedAttribute(s,o,c,l,u,new re)),r&&(h.uv1=Rn.getInterpolatedAttribute(r,o,c,l,u,new re)),a&&(h.normal=Rn.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new L,materialIndex:0};Rn.getNormal(Ka,$a,Ja,f.normal),h.face=f,h.barycoord=u}return h}class pn extends Ze{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function g(b,p,m,v,x,_,A,M,S,E,w){const y=_/S,C=A/E,D=_/2,F=A/2,G=M/2,B=S+1,N=E+1;let z=0,U=0;const ee=new L;for(let he=0;he<N;he++){const ne=he*C-F;for(let H=0;H<B;H++){const Q=H*y-D;ee[b]=Q*v,ee[p]=ne*x,ee[m]=G,l.push(ee.x,ee.y,ee.z),ee[b]=0,ee[p]=0,ee[m]=M>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(H/S),u.push(1-he/E),z+=1}}for(let he=0;he<E;he++)for(let ne=0;ne<S;ne++){const H=f+ne+B*he,Q=f+ne+B*(he+1),j=f+(ne+1)+B*(he+1),te=f+(ne+1)+B*he;c.push(H,Q,te),c.push(Q,j,te),U+=6}o.addGroup(d,U,w),d+=U,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){const e={};for(let t=0;t<i.length;t++){const n=gr(i[t]);for(const s in n)e[s]=n[s]}return e}function _0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const _a={clone:gr,merge:rn};var y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qt extends Hn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=_0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class zp extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new L,ef=new re,tf=new re;class Qt extends zp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,ef,tf),t.subVectors(tf,ef)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(sa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Os=-90,ks=1;class w0 extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qt(Os,ks,e,t);s.layers=this.layers,this.add(s);const r=new Qt(Os,ks,e,t);r.layers=this.layers,this.add(r);const a=new Qt(Os,ks,e,t);a.layers=this.layers,this.add(a);const o=new Qt(Os,ks,e,t);o.layers=this.layers,this.add(o);const c=new Qt(Os,ks,e,t);c.layers=this.layers,this.add(c);const l=new Qt(Os,ks,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Gp extends zt{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ur,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class S0 extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gp(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Ai});r.uniforms.tEquirect.value=t;const a=new $e(s,r),o=t.minFilter;return t.minFilter===Mi&&(t.minFilter=_n),new w0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Xc=new L,A0=new L,E0=new st;class hs{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Xc.subVectors(n,t).cross(A0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Xc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||E0.getNormalMatrix(e),s=this.coplanarPoint(Xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new ii,to=new L;class nu{constructor(e=new hs,t=new hs,n=new hs,s=new hs,r=new hs,a=new hs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],b=s[10],p=s[11],m=s[12],v=s[13],x=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,p-d,_-m).normalize(),n[1].setComponents(c+r,f+l,p+d,_+m).normalize(),n[2].setComponents(c+a,f+h,p+g,_+v).normalize(),n[3].setComponents(c-a,f-h,p-g,_-v).normalize(),n[4].setComponents(c-o,f-u,p-b,_-x).normalize(),t===wi)n[5].setComponents(c+o,f+u,p+b,_+x).normalize();else if(t===Ko)n[5].setComponents(o,u,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(to.x=s.normal.x>0?e.max.x:e.min.x,to.y=s.normal.y>0?e.max.y:e.min.y,to.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function T0(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],b=u[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const b=u[d];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}class ni extends Ze{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],g=[],b=[],p=[];for(let m=0;m<h;m++){const v=m*f-a;for(let x=0;x<l;x++){const _=x*u-r;g.push(_,-v,0),b.push(0,0,1),p.push(x/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){const x=v+l*m,_=v+l*(m+1),A=v+1+l*(m+1),M=v+1+l*m;d.push(x,_,M),d.push(_,A,M)}this.setIndex(d),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(b,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.width,e.height,e.widthSegments,e.heightSegments)}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,C0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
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
#endif`,F0=`#ifdef USE_BATCHING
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
#endif`,O0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G0=`#ifdef USE_IRIDESCENCE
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
#endif`,H0=`#ifdef USE_BUMPMAP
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,J0=`#define PI 3.141592653589793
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
} // validated`,Z0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,eb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ib=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sb="gl_FragColor = linearToOutputTexel( gl_FragColor );",rb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ab=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cb=`#ifdef USE_ENVMAP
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
#endif`,lb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hb=`#ifdef USE_ENVMAP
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
#endif`,ub=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,db=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mb=`#ifdef USE_GRADIENTMAP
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
}`,gb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xb=`uniform bool receiveShadow;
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
#endif`,_b=`#ifdef USE_ENVMAP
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
#endif`,yb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ab=`PhysicalMaterial material;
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
#endif`,Eb=`struct PhysicalMaterial {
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
}`,Tb=`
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
#endif`,Rb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ib=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Db=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ub=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ob=`#if defined( USE_POINTS_UV )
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
#endif`,kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vb=`#ifdef USE_MORPHTARGETS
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
#endif`,Wb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$b=`#ifdef USE_NORMALMAP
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
#endif`,Jb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,av=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fv=`float getShadowMask() {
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
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,bv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rv=`uniform sampler2D t2D;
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`#include <common>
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
}`,Nv=`#if DEPTH_PACKING == 3200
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
}`,Uv=`#define DISTANCE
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
}`,Fv=`#define DISTANCE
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`uniform float scale;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Vv=`#define LAMBERT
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
}`,Wv=`#define LAMBERT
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
}`,jv=`#define MATCAP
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
}`,Xv=`#define MATCAP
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
}`,qv=`#define NORMAL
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
}`,Yv=`#define NORMAL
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
}`,Kv=`#define PHONG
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
}`,$v=`#define PHONG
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
}`,Jv=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,ex=`#define TOON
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
}`,tx=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:R0,alphahash_pars_fragment:C0,alphamap_fragment:P0,alphamap_pars_fragment:L0,alphatest_fragment:I0,alphatest_pars_fragment:D0,aomap_fragment:N0,aomap_pars_fragment:U0,batching_pars_vertex:F0,batching_vertex:O0,begin_vertex:k0,beginnormal_vertex:B0,bsdfs:z0,iridescence_fragment:G0,bumpmap_pars_fragment:H0,clipping_planes_fragment:V0,clipping_planes_pars_fragment:W0,clipping_planes_pars_vertex:j0,clipping_planes_vertex:X0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:K0,color_vertex:$0,common:J0,cube_uv_reflection_fragment:Z0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:eb,displacementmap_vertex:tb,emissivemap_fragment:nb,emissivemap_pars_fragment:ib,colorspace_fragment:sb,colorspace_pars_fragment:rb,envmap_fragment:ab,envmap_common_pars_fragment:ob,envmap_pars_fragment:cb,envmap_pars_vertex:lb,envmap_physical_pars_fragment:_b,envmap_vertex:hb,fog_vertex:ub,fog_pars_vertex:fb,fog_fragment:db,fog_pars_fragment:pb,gradientmap_pars_fragment:mb,lightmap_pars_fragment:gb,lights_lambert_fragment:bb,lights_lambert_pars_fragment:vb,lights_pars_begin:xb,lights_toon_fragment:yb,lights_toon_pars_fragment:Mb,lights_phong_fragment:wb,lights_phong_pars_fragment:Sb,lights_physical_fragment:Ab,lights_physical_pars_fragment:Eb,lights_fragment_begin:Tb,lights_fragment_maps:Rb,lights_fragment_end:Cb,logdepthbuf_fragment:Pb,logdepthbuf_pars_fragment:Lb,logdepthbuf_pars_vertex:Ib,logdepthbuf_vertex:Db,map_fragment:Nb,map_pars_fragment:Ub,map_particle_fragment:Fb,map_particle_pars_fragment:Ob,metalnessmap_fragment:kb,metalnessmap_pars_fragment:Bb,morphinstance_vertex:zb,morphcolor_vertex:Gb,morphnormal_vertex:Hb,morphtarget_pars_vertex:Vb,morphtarget_vertex:Wb,normal_fragment_begin:jb,normal_fragment_maps:Xb,normal_pars_fragment:qb,normal_pars_vertex:Yb,normal_vertex:Kb,normalmap_pars_fragment:$b,clearcoat_normal_fragment_begin:Jb,clearcoat_normal_fragment_maps:Zb,clearcoat_pars_fragment:Qb,iridescence_pars_fragment:ev,opaque_fragment:tv,packing:nv,premultiplied_alpha_fragment:iv,project_vertex:sv,dithering_fragment:rv,dithering_pars_fragment:av,roughnessmap_fragment:ov,roughnessmap_pars_fragment:cv,shadowmap_pars_fragment:lv,shadowmap_pars_vertex:hv,shadowmap_vertex:uv,shadowmask_pars_fragment:fv,skinbase_vertex:dv,skinning_pars_vertex:pv,skinning_vertex:mv,skinnormal_vertex:gv,specularmap_fragment:bv,specularmap_pars_fragment:vv,tonemapping_fragment:xv,tonemapping_pars_fragment:_v,transmission_fragment:yv,transmission_pars_fragment:Mv,uv_pars_fragment:wv,uv_pars_vertex:Sv,uv_vertex:Av,worldpos_vertex:Ev,background_vert:Tv,background_frag:Rv,backgroundCube_vert:Cv,backgroundCube_frag:Pv,cube_vert:Lv,cube_frag:Iv,depth_vert:Dv,depth_frag:Nv,distanceRGBA_vert:Uv,distanceRGBA_frag:Fv,equirect_vert:Ov,equirect_frag:kv,linedashed_vert:Bv,linedashed_frag:zv,meshbasic_vert:Gv,meshbasic_frag:Hv,meshlambert_vert:Vv,meshlambert_frag:Wv,meshmatcap_vert:jv,meshmatcap_frag:Xv,meshnormal_vert:qv,meshnormal_frag:Yv,meshphong_vert:Kv,meshphong_frag:$v,meshphysical_vert:Jv,meshphysical_frag:Zv,meshtoon_vert:Qv,meshtoon_frag:ex,points_vert:tx,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ax},Ne={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},$n={basic:{uniforms:rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:rn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:rn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:rn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:rn([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:rn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:rn([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:rn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:rn([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:rn([Ne.common,Ne.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:rn([Ne.lights,Ne.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};$n.physical={uniforms:rn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const no={r:0,b:0,g:0},ns=new Vn,ox=new Je;function cx(i,e,t,n,s,r,a){const o=new Ae(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function b(v){let x=!1;const _=g(v);_===null?m(o,c):_&&_.isColor&&(m(_,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,x){const _=g(x);_&&(_.isCubeTexture||_.mapping===fc)?(h===void 0&&(h=new $e(new pn(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:gr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ns.copy(x.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(ns)),h.material.toneMapped=ut.getTransfer(_.colorSpace)!==yt,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $e(new ni(2,2),new qt({name:"BackgroundMaterial",uniforms:gr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==yt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,x){v.getRGB(no,Bp(i)),n.buffers.color.setClear(no.r,no.g,no.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),c=x,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(o,c)},render:b,addToRenderList:p}}function lx(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(y,C,D,F,G){let B=!1;const N=u(F,D,C);r!==N&&(r=N,l(r.object)),B=d(y,F,D,G),B&&g(y,F,D,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,_(y,C,D,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,C,D){const F=D.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let B=G[C.id];B===void 0&&(B={},G[C.id]=B);let N=B[F];return N===void 0&&(N=f(c()),B[F]=N),N}function f(y){const C=[],D=[],F=[];for(let G=0;G<t;G++)C[G]=0,D[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,C,D,F){const G=r.attributes,B=C.attributes;let N=0;const z=D.getAttributes();for(const U in z)if(z[U].location>=0){const he=G[U];let ne=B[U];if(ne===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),he===void 0||he.attribute!==ne||ne&&he.data!==ne.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function g(y,C,D,F){const G={},B=C.attributes;let N=0;const z=D.getAttributes();for(const U in z)if(z[U].location>=0){let he=B[U];he===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));const ne={};ne.attribute=he,he&&he.data&&(ne.data=he.data),G[U]=ne,N++}r.attributes=G,r.attributesNum=N,r.index=F}function b(){const y=r.newAttributes;for(let C=0,D=y.length;C<D;C++)y[C]=0}function p(y){m(y,0)}function m(y,C){const D=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;D[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),G[y]!==C&&(i.vertexAttribDivisor(y,C),G[y]=C)}function v(){const y=r.newAttributes,C=r.enabledAttributes;for(let D=0,F=C.length;D<F;D++)C[D]!==y[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function x(y,C,D,F,G,B,N){N===!0?i.vertexAttribIPointer(y,C,D,G,B):i.vertexAttribPointer(y,C,D,F,G,B)}function _(y,C,D,F){b();const G=F.attributes,B=D.getAttributes(),N=C.defaultAttributeValues;for(const z in B){const U=B[z];if(U.location>=0){let ee=G[z];if(ee===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),ee!==void 0){const he=ee.normalized,ne=ee.itemSize,H=e.get(ee);if(H===void 0)continue;const Q=H.buffer,j=H.type,te=H.bytesPerElement,Y=j===i.INT||j===i.UNSIGNED_INT||ee.gpuType===qh;if(ee.isInterleavedBufferAttribute){const J=ee.data,Z=J.stride,oe=ee.offset;if(J.isInstancedInterleavedBuffer){for(let ve=0;ve<U.locationSize;ve++)m(U.location+ve,J.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ve=0;ve<U.locationSize;ve++)p(U.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ve=0;ve<U.locationSize;ve++)x(U.location+ve,ne/U.locationSize,j,he,Z*te,(oe+ne/U.locationSize*ve)*te,Y)}else{if(ee.isInstancedBufferAttribute){for(let J=0;J<U.locationSize;J++)m(U.location+J,ee.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let J=0;J<U.locationSize;J++)p(U.location+J);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let J=0;J<U.locationSize;J++)x(U.location+J,ne/U.locationSize,j,he,ne*te,ne/U.locationSize*J*te,Y)}}else if(N!==void 0){const he=N[z];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(U.location,he);break;case 3:i.vertexAttrib3fv(U.location,he);break;case 4:i.vertexAttrib4fv(U.location,he);break;default:i.vertexAttrib1fv(U.location,he)}}}}v()}function A(){E();for(const y in n){const C=n[y];for(const D in C){const F=C[D];for(const G in F)h(F[G].object),delete F[G];delete C[D]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const D in C){const F=C[D];for(const G in F)h(F[G].object),delete F[G];delete C[D]}delete n[y.id]}function S(y){for(const C in n){const D=n[C];if(D[y.id]===void 0)continue;const F=D[y.id];for(const G in F)h(F[G].object),delete F[G];delete D[y.id]}}function E(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:p,disableUnusedAttributes:v}}function hx(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let b=0;b<u;b++)g+=h[b]*f[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ux(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Cn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){const E=S===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ci&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==zn&&!E)}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:A,maxSamples:M}}function fx(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new hs,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,b=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const v=r?0:n,x=v*4;let _=m.clippingState||null;c.value=_,_=h(g,f,x,d);for(let A=0;A!==x;++A)_[A]=t[A];m.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const b=u!==null?u.length:0;let p=null;if(b!==0){if(p=c.value,g!==!0||p===null){const m=d+b*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,_=d;x!==b;++x,_+=4)a.copy(u[x]).applyMatrix4(v,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}function dx(i){let e=new WeakMap;function t(a,o){return o===Bl?a.mapping=ur:o===zl&&(a.mapping=fr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Bl||o===zl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new S0(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class pc extends zp{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const tr=4,nf=[.125,.215,.35,.446,.526,.582],ds=20,qc=new pc,sf=new Ae;let Yc=null,Kc=0,$c=0,Jc=!1;const us=(1+Math.sqrt(5))/2,Bs=1/us,rf=[new L(-us,Bs,0),new L(us,Bs,0),new L(-Bs,0,us),new L(Bs,0,us),new L(0,us,-Bs),new L(0,us,Bs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class mh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Yc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yc,Kc,$c),this._renderer.xr.enabled=Jc,e.scissorTest=!1,io(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ur||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Zn,format:Cn,colorSpace:ln,depthBuffer:!1},s=af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=px(r)),this._blurMaterial=mx(r,e,t)}return s}_compileMaterial(e){const t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,n,s){const o=new Qt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(sf),h.toneMapping=Yi,h.autoClear=!1;const d=new tn({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),g=new $e(new pn,d);let b=!1;const p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,b=!0):(d.color.copy(sf),b=!0);for(let m=0;m<6;m++){const v=m%3;v===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):v===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));const x=this._cubeSize;io(s,v*x,m>2?x:0,x,x),h.setRenderTarget(s),b&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ur||e.mapping===fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;io(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,qc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rf[(s-r-1)%rf.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new $e(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ds-1),b=r/g,p=isFinite(r)?1+Math.floor(h*b):ds;p>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ds}`);const m=[];let v=0;for(let S=0;S<ds;++S){const E=S/b,w=Math.exp(-E*E/2);m.push(w),S===0?v+=w:S<p&&(v+=2*w)}for(let S=0;S<m.length;S++)m[S]=m[S]/v;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;const _=this._sizeLods[s],A=3*_*(s>x-tr?s-x+tr:0),M=4*(this._cubeSize-_);io(t,A,M,3*_,2*_),c.setRenderTarget(t),c.render(u,qc)}}function px(i){const e=[],t=[],n=[];let s=i;const r=i-tr+1+nf.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-tr?c=nf[a-i+tr-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,b=3,p=2,m=1,v=new Float32Array(b*g*d),x=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let M=0;M<d;M++){const S=M%3*2/3-1,E=M>2?0:-1,w=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];v.set(w,b*g*M),x.set(f,p*g*M);const y=[M,M,M,M,M,M];_.set(y,m*g*M)}const A=new Ze;A.setAttribute("position",new rt(v,b)),A.setAttribute("uv",new rt(x,p)),A.setAttribute("faceIndex",new rt(_,m)),e.push(A),s>tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function af(i,e,t){const n=new Mn(i,e,t);return n.texture.mapping=fc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function io(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mx(i,e,t){const n=new Float32Array(ds),s=new L(0,1,0);return new qt({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:iu(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function of(){return new qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:iu(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function cf(){return new qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function iu(){return`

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
	`}function gx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Bl||c===zl,h=c===ur||c===fr;if(l||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new mh(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new mh(i)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function bx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vx(i,e,t,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const b=f.morphAttributes[g];for(let p=0,m=b.length;p<m;p++)e.remove(b[p])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)e.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const b=d[g];for(let p=0,m=b.length;p<m;p++)e.update(b[p],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let b=0;if(d!==null){const v=d.array;b=d.version;for(let x=0,_=v.length;x<_;x+=3){const A=v[x+0],M=v[x+1],S=v[x+2];f.push(A,M,M,S,S,A)}}else if(g!==void 0){const v=g.array;b=g.version;for(let x=0,_=v.length/3-1;x<_;x+=3){const A=x+0,M=x+1,S=x+2;f.push(A,M,M,S,S,A)}}else return;const p=new(Dp(f)?kp:Op)(f,1);p.version=b;const m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function xx(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}function u(f,d,g,b){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/a,d[m],b[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,b,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v]*b[v];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _x(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yx(i,e,t){const n=new WeakMap,s=new _t;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let w=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let _=o.attributes.position.count*x,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const M=new Float32Array(_*A*4*u),S=new Up(M,_,A,u);S.type=zn,S.needsUpdate=!0;const E=x*4;for(let y=0;y<u;y++){const C=p[y],D=m[y],F=v[y],G=_*A*4*y;for(let B=0;B<C.count;B++){const N=B*E;d===!0&&(s.fromBufferAttribute(C,B),M[G+N+0]=s.x,M[G+N+1]=s.y,M[G+N+2]=s.z,M[G+N+3]=0),g===!0&&(s.fromBufferAttribute(D,B),M[G+N+4]=s.x,M[G+N+5]=s.y,M[G+N+6]=s.z,M[G+N+7]=0),b===!0&&(s.fromBufferAttribute(F,B),M[G+N+8]=s.x,M[G+N+9]=s.y,M[G+N+10]=s.z,M[G+N+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:S,size:new re(_,A)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<l.length;b++)d+=l[b];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mx(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}class Vp extends zt{constructor(e,t,n,s,r,a,o,c,l,h=sr){if(h!==sr&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===sr&&(n=xs),n===void 0&&h===pr&&(n=dr),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Wp=new zt,lf=new Vp(1,1),jp=new Up,Xp=new l0,qp=new Gp,hf=[],uf=[],ff=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function Ar(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=hf[s];if(r===void 0&&(r=new Float32Array(s),hf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mc(i,e){let t=uf[e];t===void 0&&(t=new Int32Array(e),uf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function Ax(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function Ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function Tx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;pf.set(n),i.uniformMatrix2fv(this.addr,!1,pf),Ht(t,n)}}function Rx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;df.set(n),i.uniformMatrix3fv(this.addr,!1,df),Ht(t,n)}}function Cx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;ff.set(n),i.uniformMatrix4fv(this.addr,!1,ff),Ht(t,n)}}function Px(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function Ix(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Nx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ux(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Ox(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function kx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lf.compareFunction=Ip,r=lf):r=Wp,t.setTexture2D(e||r,s)}function Bx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xp,s)}function zx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qp,s)}function Gx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||jp,s)}function Hx(i){switch(i){case 5126:return wx;case 35664:return Sx;case 35665:return Ax;case 35666:return Ex;case 35674:return Tx;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Ix;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Vx(i,e){i.uniform1fv(this.addr,e)}function Wx(i,e){const t=Ar(e,this.size,2);i.uniform2fv(this.addr,t)}function jx(i,e){const t=Ar(e,this.size,3);i.uniform3fv(this.addr,t)}function Xx(i,e){const t=Ar(e,this.size,4);i.uniform4fv(this.addr,t)}function qx(i,e){const t=Ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yx(i,e){const t=Ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kx(i,e){const t=Ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $x(i,e){i.uniform1iv(this.addr,e)}function Jx(i,e){i.uniform2iv(this.addr,e)}function Zx(i,e){i.uniform3iv(this.addr,e)}function Qx(i,e){i.uniform4iv(this.addr,e)}function e_(i,e){i.uniform1uiv(this.addr,e)}function t_(i,e){i.uniform2uiv(this.addr,e)}function n_(i,e){i.uniform3uiv(this.addr,e)}function i_(i,e){i.uniform4uiv(this.addr,e)}function s_(i,e,t){const n=this.cache,s=e.length,r=mc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Wp,r[a])}function r_(i,e,t){const n=this.cache,s=e.length,r=mc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xp,r[a])}function a_(i,e,t){const n=this.cache,s=e.length,r=mc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||qp,r[a])}function o_(i,e,t){const n=this.cache,s=e.length,r=mc(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||jp,r[a])}function c_(i){switch(i){case 5126:return Vx;case 35664:return Wx;case 35665:return jx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Kx;case 5124:case 35670:return $x;case 35667:case 35671:return Jx;case 35668:case 35672:return Zx;case 35669:case 35673:return Qx;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}class l_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hx(t.type)}}class h_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c_(t.type)}}class u_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Zc=/(\w+)(\])?(\[|\.)?/g;function mf(i,e){i.seq.push(e),i.map[e.id]=e}function f_(i,e,t){const n=i.name,s=n.length;for(Zc.lastIndex=0;;){const r=Zc.exec(n),a=Zc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){mf(t,l===void 0?new l_(o,i,e):new h_(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new u_(o),mf(t,u)),t=u}}}class zo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);f_(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function gf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const d_=37297;let p_=0;function m_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const bf=new st;function g_(i){ut._getMatrix(bf,ut.workingColorSpace,i);const e=`mat3( ${bf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case dc:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+m_(i.getShaderSource(e),a)}else return s}function b_(i,e){const t=g_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function v_(i,e){let t;switch(e){case pp:t="Linear";break;case mp:t="Reinhard";break;case gp:t="Cineon";break;case bp:t="ACESFilmic";break;case vp:t="AgX";break;case Xh:t="Neutral";break;case Ag:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const so=new L;function x_(){ut.getLuminanceCoefficients(so);const i=so.x.toFixed(4),e=so.y.toFixed(4),t=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function y_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function na(i){return i!==""}function xf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _f(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const w_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(w_,A_)}const S_=new Map;function A_(i,e){let t=ot[e];if(t===void 0){const n=S_.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gh(t)}const E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(i){return i.replace(E_,T_)}function T_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function R_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===up?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function C_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ur:case fr:e="ENVMAP_TYPE_CUBE";break;case fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fr:e="ENVMAP_MODE_REFRACTION";break}return e}function L_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dp:e="ENVMAP_BLENDING_MULTIPLY";break;case wg:e="ENVMAP_BLENDING_MIX";break;case Sg:e="ENVMAP_BLENDING_ADD";break}return e}function I_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function D_(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=R_(t),l=C_(t),h=P_(t),u=L_(t),f=I_(t),d=__(t),g=y_(r),b=s.createProgram();let p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(na).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(na).join(`
`),m.length>0&&(m+=`
`)):(p=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),m=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?ot.tonemapping_pars_fragment:"",t.toneMapping!==Yi?v_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,b_("linearToOutputTexel",t.outputColorSpace),x_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),a=gh(a),a=xf(a,t),a=_f(a,t),o=gh(o),o=xf(o,t),o=_f(o,t),a=yf(a),o=yf(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=v+p+a,_=v+m+o,A=gf(s,s.VERTEX_SHADER,x),M=gf(s,s.FRAGMENT_SHADER,_);s.attachShader(b,A),s.attachShader(b,M),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function S(C){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(b).trim(),F=s.getShaderInfoLog(A).trim(),G=s.getShaderInfoLog(M).trim();let B=!0,N=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,A,M);else{const z=vf(s,A,"vertex"),U=vf(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+z+`
`+U)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(F===""||G==="")&&(N=!1);N&&(C.diagnostics={runnable:B,programLog:D,vertexShader:{log:F,prefix:p},fragmentShader:{log:G,prefix:m}})}s.deleteShader(A),s.deleteShader(M),E=new zo(s,b),w=M_(s,b)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(b,d_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=M,this}let N_=0;class U_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new F_(e),t.set(e,n)),n}}class F_{constructor(e){this.id=N_++,this.code=e,this.usedTimes=0}}function O_(i,e,t,n,s,r,a){const o=new tu,c=new U_,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,y,C,D,F){const G=D.fog,B=F.geometry,N=w.isMeshStandardMaterial?D.environment:null,z=(w.isMeshStandardMaterial?t:e).get(w.envMap||N),U=z&&z.mapping===fc?z.image.height:null,ee=g[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const he=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ne=he!==void 0?he.length:0;let H=0;B.morphAttributes.position!==void 0&&(H=1),B.morphAttributes.normal!==void 0&&(H=2),B.morphAttributes.color!==void 0&&(H=3);let Q,j,te,Y;if(ee){const vt=$n[ee];Q=vt.vertexShader,j=vt.fragmentShader}else Q=w.vertexShader,j=w.fragmentShader,c.update(w),te=c.getVertexShaderID(w),Y=c.getFragmentShaderID(w);const J=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),oe=F.isInstancedMesh===!0,ve=F.isBatchedMesh===!0,we=!!w.map,$=!!w.matcap,le=!!z,I=!!w.aoMap,Ee=!!w.lightMap,me=!!w.bumpMap,_e=!!w.normalMap,xe=!!w.displacementMap,Ge=!!w.emissiveMap,Me=!!w.metalnessMap,P=!!w.roughnessMap,T=w.anisotropy>0,K=w.clearcoat>0,ce=w.dispersion>0,ge=w.iridescence>0,fe=w.sheen>0,Oe=w.transmission>0,Te=T&&!!w.anisotropyMap,se=K&&!!w.clearcoatMap,Ue=K&&!!w.clearcoatNormalMap,ie=K&&!!w.clearcoatRoughnessMap,Se=ge&&!!w.iridescenceMap,Le=ge&&!!w.iridescenceThicknessMap,He=fe&&!!w.sheenColorMap,Re=fe&&!!w.sheenRoughnessMap,it=!!w.specularMap,Qe=!!w.specularColorMap,pt=!!w.specularIntensityMap,X=Oe&&!!w.transmissionMap,Ce=Oe&&!!w.thicknessMap,ae=!!w.gradientMap,de=!!w.alphaMap,Pe=w.alphaTest>0,Ie=!!w.alphaHash,et=!!w.extensions;let Ct=Yi;w.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ct=i.toneMapping);const Vt={shaderID:ee,shaderType:w.type,shaderName:w.name,vertexShader:Q,fragmentShader:j,defines:w.defines,customVertexShaderID:te,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ve,batchingColor:ve&&F._colorsTexture!==null,instancing:oe,instancingColor:oe&&F.instanceColor!==null,instancingMorph:oe&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ln,alphaToCoverage:!!w.alphaToCoverage,map:we,matcap:$,envMap:le,envMapMode:le&&z.mapping,envMapCubeUVHeight:U,aoMap:I,lightMap:Ee,bumpMap:me,normalMap:_e,displacementMap:f&&xe,emissiveMap:Ge,normalMapObjectSpace:_e&&w.normalMapType===Lg,normalMapTangentSpace:_e&&w.normalMapType===Lp,metalnessMap:Me,roughnessMap:P,anisotropy:T,anisotropyMap:Te,clearcoat:K,clearcoatMap:se,clearcoatNormalMap:Ue,clearcoatRoughnessMap:ie,dispersion:ce,iridescence:ge,iridescenceMap:Se,iridescenceThicknessMap:Le,sheen:fe,sheenColorMap:He,sheenRoughnessMap:Re,specularMap:it,specularColorMap:Qe,specularIntensityMap:pt,transmission:Oe,transmissionMap:X,thicknessMap:Ce,gradientMap:ae,opaque:w.transparent===!1&&w.blending===ir&&w.alphaToCoverage===!1,alphaMap:de,alphaTest:Pe,alphaHash:Ie,combine:w.combine,mapUv:we&&b(w.map.channel),aoMapUv:I&&b(w.aoMap.channel),lightMapUv:Ee&&b(w.lightMap.channel),bumpMapUv:me&&b(w.bumpMap.channel),normalMapUv:_e&&b(w.normalMap.channel),displacementMapUv:xe&&b(w.displacementMap.channel),emissiveMapUv:Ge&&b(w.emissiveMap.channel),metalnessMapUv:Me&&b(w.metalnessMap.channel),roughnessMapUv:P&&b(w.roughnessMap.channel),anisotropyMapUv:Te&&b(w.anisotropyMap.channel),clearcoatMapUv:se&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:He&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:Re&&b(w.sheenRoughnessMap.channel),specularMapUv:it&&b(w.specularMap.channel),specularColorMapUv:Qe&&b(w.specularColorMap.channel),specularIntensityMapUv:pt&&b(w.specularIntensityMap.channel),transmissionMapUv:X&&b(w.transmissionMap.channel),thicknessMapUv:Ce&&b(w.thicknessMap.channel),alphaMapUv:de&&b(w.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_e||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(we||de),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Z,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:H,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:we&&w.map.isVideoTexture===!0&&ut.getTransfer(w.map.colorSpace)===yt,decodeVideoTextureEmissive:Ge&&w.emissiveMap.isVideoTexture===!0&&ut.getTransfer(w.emissiveMap.colorSpace)===yt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===en,flipSided:w.side===$t,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:et&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&w.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function m(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)y.push(C),y.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(v(y,w),x(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function v(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function x(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const y=g[w.type];let C;if(y){const D=$n[y];C=_a.clone(D.uniforms)}else C=w.uniforms;return C}function A(w,y){let C;for(let D=0,F=h.length;D<F;D++){const G=h[D];if(G.cacheKey===y){C=G,++C.usedTimes;break}}return C===void 0&&(C=new D_(i,y,w,r),h.push(C)),C}function M(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function S(w){c.remove(w)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:M,releaseShaderCache:S,programs:h,dispose:E}}function k_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function B_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,d,g,b,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:b,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=b,m.group=p),e++,m}function o(u,f,d,g,b,p){const m=a(u,f,d,g,b,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(u,f,d,g,b,p){const m=a(u,f,d,g,b,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,f){t.length>1&&t.sort(u||B_),n.length>1&&n.sort(f||wf),s.length>1&&s.sort(f||wf)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function z_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Sf,i.set(n,[a])):s>=r.length?(a=new Sf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function G_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ae};break;case"SpotLight":t={position:new L,direction:new L,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function H_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let V_=0;function W_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j_(i){const e=new G_,t=H_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new Je,a=new Je;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,b=0,p=0,m=0,v=0,x=0,_=0,A=0,M=0,S=0;l.sort(W_);for(let w=0,y=l.length;w<y;w++){const C=l[w],D=C.color,F=C.intensity,G=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*F,u+=D.g*F,f+=D.b*F;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],F);S++}else if(C.isDirectionalLight){const N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,U=t.get(C);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=N,d++}else if(C.isSpotLight){const N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(D).multiplyScalar(F),N.distance=G,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[b]=N;const z=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,z.updateMatrices(C),C.castShadow&&M++),n.spotLightMatrix[b]=z.matrix,C.castShadow){const U=t.get(C);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,n.spotShadow[b]=U,n.spotShadowMap[b]=B,_++}b++}else if(C.isRectAreaLight){const N=e.get(C);N.color.copy(D).multiplyScalar(F),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=N,p++}else if(C.isPointLight){const N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){const z=C.shadow,U=t.get(C);U.shadowIntensity=z.intensity,U.shadowBias=z.bias,U.shadowNormalBias=z.normalBias,U.shadowRadius=z.radius,U.shadowMapSize=z.mapSize,U.shadowCameraNear=z.camera.near,U.shadowCameraFar=z.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=N,g++}else if(C.isHemisphereLight){const N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(F),N.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[m]=N,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==b||E.rectAreaLength!==p||E.hemiLength!==m||E.numDirectionalShadows!==v||E.numPointShadows!==x||E.numSpotShadows!==_||E.numSpotMaps!==A||E.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=S,E.directionalLength=d,E.pointLength=g,E.spotLength=b,E.rectAreaLength=p,E.hemiLength=m,E.numDirectionalShadows=v,E.numPointShadows=x,E.numSpotShadows=_,E.numSpotMaps=A,E.numLightProbes=S,n.version=V_++)}function c(l,h){let u=0,f=0,d=0,g=0,b=0;const p=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){const x=l[m];if(x.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(x.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(x.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){const _=n.hemi[b];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),b++}}}return{setup:o,setupView:c,state:n}}function Af(i){const e=new j_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function X_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Af(i),e.set(s,[o])):r>=a.length?(o=new Af(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class q_ extends Hn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Y_ extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`;function J_(i,e,t){let n=new nu;const s=new re,r=new re,a=new _t,o=new q_({depthPacking:Pg}),c=new Y_,l={},h=t.maxTextureSize,u={[Ri]:$t,[$t]:Ri,[en]:en},f=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:K_,fragmentShader:$_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ze;g.setAttribute("position",new rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new $e(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=up;let m=this.type;this.render=function(M,S,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ai),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=m!==gi&&this.type===gi,G=m===gi&&this.type!==gi;for(let B=0,N=M.length;B<N;B++){const z=M[B],U=z.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const ee=U.getFrameExtents();if(s.multiply(ee),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,U.mapSize.y=r.y)),U.map===null||F===!0||G===!0){const ne=this.type!==gi?{minFilter:on,magFilter:on}:{};U.map!==null&&U.map.dispose(),U.map=new Mn(s.x,s.y,ne),U.map.texture.name=z.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const he=U.getViewportCount();for(let ne=0;ne<he;ne++){const H=U.getViewport(ne);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),D.viewport(a),U.updateMatrices(z,ne),n=U.getFrustum(),_(S,E,U.camera,z,this.type)}U.isPointLightShadow!==!0&&this.type===gi&&v(U,E),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(w,y,C)};function v(M,S){const E=e.update(b);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Mn(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(S,null,E,f,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(S,null,E,d,b,null)}function x(M,S,E,w){let y=null;const C=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)y=C;else if(y=E.isPointLight===!0?c:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const D=y.uuid,F=S.uuid;let G=l[D];G===void 0&&(G={},l[D]=G);let B=G[F];B===void 0&&(B=y.clone(),G[F]=B,S.addEventListener("dispose",A)),y=B}if(y.visible=S.visible,y.wireframe=S.wireframe,w===gi?y.side=S.shadowSide!==null?S.shadowSide:S.side:y.side=S.shadowSide!==null?S.shadowSide:u[S.side],y.alphaMap=S.alphaMap,y.alphaTest=S.alphaTest,y.map=S.map,y.clipShadows=S.clipShadows,y.clippingPlanes=S.clippingPlanes,y.clipIntersection=S.clipIntersection,y.displacementMap=S.displacementMap,y.displacementScale=S.displacementScale,y.displacementBias=S.displacementBias,y.wireframeLinewidth=S.wireframeLinewidth,y.linewidth=S.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const D=i.properties.get(y);D.light=E}return y}function _(M,S,E,w,y){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===gi)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);const F=e.update(M),G=M.material;if(Array.isArray(G)){const B=F.groups;for(let N=0,z=B.length;N<z;N++){const U=B[N],ee=G[U.materialIndex];if(ee&&ee.visible){const he=x(M,ee,w,y);M.onBeforeShadow(i,M,S,E,F,he,U),i.renderBufferDirect(E,null,F,he,M,U),M.onAfterShadow(i,M,S,E,F,he,U)}}}else if(G.visible){const B=x(M,G,w,y);M.onBeforeShadow(i,M,S,E,F,B,null),i.renderBufferDirect(E,null,F,B,M,null),M.onAfterShadow(i,M,S,E,F,B,null)}}const D=M.children;for(let F=0,G=D.length;F<G;F++)_(D[F],S,E,w,y)}function A(M){M.target.removeEventListener("dispose",A);for(const E in l){const w=l[E],y=M.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const Z_={[Il]:Dl,[Nl]:Ol,[Ul]:kl,[hr]:Fl,[Dl]:Il,[Ol]:Nl,[kl]:Ul,[Fl]:hr};function Q_(i,e){function t(){let X=!1;const Ce=new _t;let ae=null;const de=new _t(0,0,0,0);return{setMask:function(Pe){ae!==Pe&&!X&&(i.colorMask(Pe,Pe,Pe,Pe),ae=Pe)},setLocked:function(Pe){X=Pe},setClear:function(Pe,Ie,et,Ct,Vt){Vt===!0&&(Pe*=Ct,Ie*=Ct,et*=Ct),Ce.set(Pe,Ie,et,Ct),de.equals(Ce)===!1&&(i.clearColor(Pe,Ie,et,Ct),de.copy(Ce))},reset:function(){X=!1,ae=null,de.set(-1,0,0,0)}}}function n(){let X=!1,Ce=!1,ae=null,de=null,Pe=null;return{setReversed:function(Ie){if(Ce!==Ie){const et=e.get("EXT_clip_control");Ce?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const Ct=Pe;Pe=null,this.setClear(Ct)}Ce=Ie},getReversed:function(){return Ce},setTest:function(Ie){Ie?J(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Ie){ae!==Ie&&!X&&(i.depthMask(Ie),ae=Ie)},setFunc:function(Ie){if(Ce&&(Ie=Z_[Ie]),de!==Ie){switch(Ie){case Il:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case Fl:i.depthFunc(i.GEQUAL);break;case Ol:i.depthFunc(i.GREATER);break;case kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Ie}},setLocked:function(Ie){X=Ie},setClear:function(Ie){Pe!==Ie&&(Ce&&(Ie=1-Ie),i.clearDepth(Ie),Pe=Ie)},reset:function(){X=!1,ae=null,de=null,Pe=null,Ce=!1}}}function s(){let X=!1,Ce=null,ae=null,de=null,Pe=null,Ie=null,et=null,Ct=null,Vt=null;return{setTest:function(vt){X||(vt?J(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(vt){Ce!==vt&&!X&&(i.stencilMask(vt),Ce=vt)},setFunc:function(vt,hn,Dn){(ae!==vt||de!==hn||Pe!==Dn)&&(i.stencilFunc(vt,hn,Dn),ae=vt,de=hn,Pe=Dn)},setOp:function(vt,hn,Dn){(Ie!==vt||et!==hn||Ct!==Dn)&&(i.stencilOp(vt,hn,Dn),Ie=vt,et=hn,Ct=Dn)},setLocked:function(vt){X=vt},setClear:function(vt){Vt!==vt&&(i.clearStencil(vt),Vt=vt)},reset:function(){X=!1,Ce=null,ae=null,de=null,Pe=null,Ie=null,et=null,Ct=null,Vt=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,b=!1,p=null,m=null,v=null,x=null,_=null,A=null,M=null,S=new Ae(0,0,0),E=0,w=!1,y=null,C=null,D=null,F=null,G=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,z=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=z>=2);let ee=null,he={};const ne=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),Q=new _t().fromArray(ne),j=new _t().fromArray(H);function te(X,Ce,ae,de){const Pe=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(X,Ie),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<ae;et++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Ce+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ie}const Y={};Y[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(hr),me(!1),_e(Eu),J(i.CULL_FACE),I(Ai);function J(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function Z(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function oe(X,Ce){return u[X]!==Ce?(i.bindFramebuffer(X,Ce),u[X]=Ce,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ce),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function ve(X,Ce){let ae=d,de=!1;if(X){ae=f.get(Ce),ae===void 0&&(ae=[],f.set(Ce,ae));const Pe=X.textures;if(ae.length!==Pe.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,et=Pe.length;Ie<et;Ie++)ae[Ie]=i.COLOR_ATTACHMENT0+Ie;ae.length=Pe.length,de=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,de=!0);de&&i.drawBuffers(ae)}function we(X){return g!==X?(i.useProgram(X),g=X,!0):!1}const $={[fs]:i.FUNC_ADD,[ag]:i.FUNC_SUBTRACT,[og]:i.FUNC_REVERSE_SUBTRACT};$[cg]=i.MIN,$[lg]=i.MAX;const le={[hg]:i.ZERO,[ug]:i.ONE,[fg]:i.SRC_COLOR,[Pl]:i.SRC_ALPHA,[vg]:i.SRC_ALPHA_SATURATE,[gg]:i.DST_COLOR,[pg]:i.DST_ALPHA,[dg]:i.ONE_MINUS_SRC_COLOR,[Ll]:i.ONE_MINUS_SRC_ALPHA,[bg]:i.ONE_MINUS_DST_COLOR,[mg]:i.ONE_MINUS_DST_ALPHA,[xg]:i.CONSTANT_COLOR,[_g]:i.ONE_MINUS_CONSTANT_COLOR,[yg]:i.CONSTANT_ALPHA,[Mg]:i.ONE_MINUS_CONSTANT_ALPHA};function I(X,Ce,ae,de,Pe,Ie,et,Ct,Vt,vt){if(X===Ai){b===!0&&(Z(i.BLEND),b=!1);return}if(b===!1&&(J(i.BLEND),b=!0),X!==rg){if(X!==p||vt!==w){if((m!==fs||_!==fs)&&(i.blendEquation(i.FUNC_ADD),m=fs,_=fs),vt)switch(X){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,x=null,A=null,M=null,S.set(0,0,0),E=0,p=X,w=vt}return}Pe=Pe||Ce,Ie=Ie||ae,et=et||de,(Ce!==m||Pe!==_)&&(i.blendEquationSeparate($[Ce],$[Pe]),m=Ce,_=Pe),(ae!==v||de!==x||Ie!==A||et!==M)&&(i.blendFuncSeparate(le[ae],le[de],le[Ie],le[et]),v=ae,x=de,A=Ie,M=et),(Ct.equals(S)===!1||Vt!==E)&&(i.blendColor(Ct.r,Ct.g,Ct.b,Vt),S.copy(Ct),E=Vt),p=X,w=!1}function Ee(X,Ce){X.side===en?Z(i.CULL_FACE):J(i.CULL_FACE);let ae=X.side===$t;Ce&&(ae=!ae),me(ae),X.blending===ir&&X.transparent===!1?I(Ai):I(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);const de=X.stencilWrite;o.setTest(de),de&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ge(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(X){y!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),y=X)}function _e(X){X!==ig?(J(i.CULL_FACE),X!==C&&(X===Eu?i.cullFace(i.BACK):X===sg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),C=X}function xe(X){X!==D&&(N&&i.lineWidth(X),D=X)}function Ge(X,Ce,ae){X?(J(i.POLYGON_OFFSET_FILL),(F!==Ce||G!==ae)&&(i.polygonOffset(Ce,ae),F=Ce,G=ae)):Z(i.POLYGON_OFFSET_FILL)}function Me(X){X?J(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function P(X){X===void 0&&(X=i.TEXTURE0+B-1),ee!==X&&(i.activeTexture(X),ee=X)}function T(X,Ce,ae){ae===void 0&&(ee===null?ae=i.TEXTURE0+B-1:ae=ee);let de=he[ae];de===void 0&&(de={type:void 0,texture:void 0},he[ae]=de),(de.type!==X||de.texture!==Ce)&&(ee!==ae&&(i.activeTexture(ae),ee=ae),i.bindTexture(X,Ce||Y[X]),de.type=X,de.texture=Ce)}function K(){const X=he[ee];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function fe(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ue(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Se(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Le(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function He(X){Q.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),Q.copy(X))}function Re(X){j.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),j.copy(X))}function it(X,Ce){let ae=l.get(Ce);ae===void 0&&(ae=new WeakMap,l.set(Ce,ae));let de=ae.get(X);de===void 0&&(de=i.getUniformBlockIndex(Ce,X.name),ae.set(X,de))}function Qe(X,Ce){const de=l.get(Ce).get(X);c.get(Ce)!==de&&(i.uniformBlockBinding(Ce,de,X.__bindingPointIndex),c.set(Ce,de))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ee=null,he={},u={},f=new WeakMap,d=[],g=null,b=!1,p=null,m=null,v=null,x=null,_=null,A=null,M=null,S=new Ae(0,0,0),E=0,w=!1,y=null,C=null,D=null,F=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:Z,bindFramebuffer:oe,drawBuffers:ve,useProgram:we,setBlending:I,setMaterial:Ee,setFlipSided:me,setCullFace:_e,setLineWidth:xe,setPolygonOffset:Ge,setScissorTest:Me,activeTexture:P,bindTexture:T,unbindTexture:K,compressedTexImage2D:ce,compressedTexImage3D:ge,texImage2D:Se,texImage3D:Le,updateUBOMapping:it,uniformBlockBinding:Qe,texStorage2D:Ue,texStorage3D:ie,texSubImage2D:fe,texSubImage3D:Oe,compressedTexSubImage2D:Te,compressedTexSubImage3D:se,scissor:He,viewport:Re,reset:pt}}function Ef(i,e,t,n){const s=ey(n);switch(t){case Sp:return i*e;case Ep:return i*e;case Tp:return i*e*2;case $h:return i*e/s.components*s.byteLength;case Jh:return i*e/s.components*s.byteLength;case Rp:return i*e*2/s.components*s.byteLength;case Zh:return i*e*2/s.components*s.byteLength;case Ap:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Qh:return i*e*4/s.components*s.byteLength;case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:case Wl:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case Vl:return Math.max(i,8)*Math.max(e,8)/2;case jl:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bo:case ch:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cp:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uh:case fh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ey(i){switch(i){case Ci:case yp:return{byteLength:1,components:1};case ga:case Mp:case Zn:return{byteLength:2,components:1};case Yh:case Kh:return{byteLength:2,components:4};case xs:case qh:case zn:return{byteLength:4,components:1};case wp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ty(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):xa("canvas")}function b(P,T,K){let ce=1;const ge=Me(P);if((ge.width>K||ge.height>K)&&(ce=K/Math.max(ge.width,ge.height)),ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const fe=Math.floor(ce*ge.width),Oe=Math.floor(ce*ge.height);u===void 0&&(u=g(fe,Oe));const Te=T?g(fe,Oe):u;return Te.width=fe,Te.height=Oe,Te.getContext("2d").drawImage(P,0,0,fe,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+fe+"x"+Oe+")."),Te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,T,K,ce,ge=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let fe=T;if(T===i.RED&&(K===i.FLOAT&&(fe=i.R32F),K===i.HALF_FLOAT&&(fe=i.R16F),K===i.UNSIGNED_BYTE&&(fe=i.R8)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.R8UI),K===i.UNSIGNED_SHORT&&(fe=i.R16UI),K===i.UNSIGNED_INT&&(fe=i.R32UI),K===i.BYTE&&(fe=i.R8I),K===i.SHORT&&(fe=i.R16I),K===i.INT&&(fe=i.R32I)),T===i.RG&&(K===i.FLOAT&&(fe=i.RG32F),K===i.HALF_FLOAT&&(fe=i.RG16F),K===i.UNSIGNED_BYTE&&(fe=i.RG8)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RG8UI),K===i.UNSIGNED_SHORT&&(fe=i.RG16UI),K===i.UNSIGNED_INT&&(fe=i.RG32UI),K===i.BYTE&&(fe=i.RG8I),K===i.SHORT&&(fe=i.RG16I),K===i.INT&&(fe=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RGB8UI),K===i.UNSIGNED_SHORT&&(fe=i.RGB16UI),K===i.UNSIGNED_INT&&(fe=i.RGB32UI),K===i.BYTE&&(fe=i.RGB8I),K===i.SHORT&&(fe=i.RGB16I),K===i.INT&&(fe=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(fe=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(fe=i.RGBA16UI),K===i.UNSIGNED_INT&&(fe=i.RGBA32UI),K===i.BYTE&&(fe=i.RGBA8I),K===i.SHORT&&(fe=i.RGBA16I),K===i.INT&&(fe=i.RGBA32I)),T===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(fe=i.RGB9_E5),T===i.RGBA){const Oe=ge?dc:ut.getTransfer(ce);K===i.FLOAT&&(fe=i.RGBA32F),K===i.HALF_FLOAT&&(fe=i.RGBA16F),K===i.UNSIGNED_BYTE&&(fe=Oe===yt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function _(P,T){let K;return P?T===null||T===xs||T===dr?K=i.DEPTH24_STENCIL8:T===zn?K=i.DEPTH32F_STENCIL8:T===ga&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===xs||T===dr?K=i.DEPTH_COMPONENT24:T===zn?K=i.DEPTH_COMPONENT32F:T===ga&&(K=i.DEPTH_COMPONENT16),K}function A(P,T){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==on&&P.minFilter!==_n?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function M(P){const T=P.target;T.removeEventListener("dispose",M),E(T),T.isVideoTexture&&h.delete(T)}function S(P){const T=P.target;T.removeEventListener("dispose",S),y(T)}function E(P){const T=n.get(P);if(T.__webglInit===void 0)return;const K=P.source,ce=f.get(K);if(ce){const ge=ce[T.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&w(P),Object.keys(ce).length===0&&f.delete(K)}n.remove(P)}function w(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const K=P.source,ce=f.get(K);delete ce[T.__cacheKey],a.memory.textures--}function y(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let ge=0;ge<T.__webglFramebuffer[ce].length;ge++)i.deleteFramebuffer(T.__webglFramebuffer[ce][ge]);else i.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)i.deleteFramebuffer(T.__webglFramebuffer[ce]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const K=P.textures;for(let ce=0,ge=K.length;ce<ge;ce++){const fe=n.get(K[ce]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(K[ce])}n.remove(P)}let C=0;function D(){C=0}function F(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function G(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function B(P,T){const K=n.get(P);if(P.isVideoTexture&&xe(P),P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){const ce=P.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(K,P,T);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function N(P,T){const K=n.get(P);if(P.version>0&&K.__version!==P.version){j(K,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function z(P,T){const K=n.get(P);if(P.version>0&&K.__version!==P.version){j(K,P,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function U(P,T){const K=n.get(P);if(P.version>0&&K.__version!==P.version){te(K,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}const ee={[vs]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[Yo]:i.MIRRORED_REPEAT},he={[on]:i.NEAREST,[_p]:i.NEAREST_MIPMAP_NEAREST,[ea]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[No]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},ne={[Ig]:i.NEVER,[kg]:i.ALWAYS,[Dg]:i.LESS,[Ip]:i.LEQUAL,[Ng]:i.EQUAL,[Og]:i.GEQUAL,[Ug]:i.GREATER,[Fg]:i.NOTEQUAL};function H(P,T){if(T.type===zn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===_n||T.magFilter===No||T.magFilter===ea||T.magFilter===Mi||T.minFilter===_n||T.minFilter===No||T.minFilter===ea||T.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ee[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ee[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ee[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,he[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,he[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==ea&&T.minFilter!==Mi||T.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Q(P,T){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",M));const ce=T.source;let ge=f.get(ce);ge===void 0&&(ge={},f.set(ce,ge));const fe=G(T);if(fe!==P.__cacheKey){ge[fe]===void 0&&(ge[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ge[fe].usedTimes++;const Oe=ge[P.__cacheKey];Oe!==void 0&&(ge[P.__cacheKey].usedTimes--,Oe.usedTimes===0&&w(T)),P.__cacheKey=fe,P.__webglTexture=ge[fe].texture}return K}function j(P,T,K){let ce=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=i.TEXTURE_3D);const ge=Q(P,T),fe=T.source;t.bindTexture(ce,P.__webglTexture,i.TEXTURE0+K);const Oe=n.get(fe);if(fe.version!==Oe.__version||ge===!0){t.activeTexture(i.TEXTURE0+K);const Te=ut.getPrimaries(ut.workingColorSpace),se=T.colorSpace===Hi?null:ut.getPrimaries(T.colorSpace),Ue=T.colorSpace===Hi||Te===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ie=b(T.image,!1,s.maxTextureSize);ie=Ge(T,ie);const Se=r.convert(T.format,T.colorSpace),Le=r.convert(T.type);let He=x(T.internalFormat,Se,Le,T.colorSpace,T.isVideoTexture);H(ce,T);let Re;const it=T.mipmaps,Qe=T.isVideoTexture!==!0,pt=Oe.__version===void 0||ge===!0,X=fe.dataReady,Ce=A(T,ie);if(T.isDepthTexture)He=_(T.format===pr,T.type),pt&&(Qe?t.texStorage2D(i.TEXTURE_2D,1,He,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,He,ie.width,ie.height,0,Se,Le,null));else if(T.isDataTexture)if(it.length>0){Qe&&pt&&t.texStorage2D(i.TEXTURE_2D,Ce,He,it[0].width,it[0].height);for(let ae=0,de=it.length;ae<de;ae++)Re=it[ae],Qe?X&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Re.width,Re.height,Se,Le,Re.data):t.texImage2D(i.TEXTURE_2D,ae,He,Re.width,Re.height,0,Se,Le,Re.data);T.generateMipmaps=!1}else Qe?(pt&&t.texStorage2D(i.TEXTURE_2D,Ce,He,ie.width,ie.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,Se,Le,ie.data)):t.texImage2D(i.TEXTURE_2D,0,He,ie.width,ie.height,0,Se,Le,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Qe&&pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,He,it[0].width,it[0].height,ie.depth);for(let ae=0,de=it.length;ae<de;ae++)if(Re=it[ae],T.format!==Cn)if(Se!==null)if(Qe){if(X)if(T.layerUpdates.size>0){const Pe=Ef(Re.width,Re.height,T.format,T.type);for(const Ie of T.layerUpdates){const et=Re.data.subarray(Ie*Pe/Re.data.BYTES_PER_ELEMENT,(Ie+1)*Pe/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ie,Re.width,Re.height,1,Se,et)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Re.width,Re.height,ie.depth,Se,Re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,He,Re.width,Re.height,ie.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Re.width,Re.height,ie.depth,Se,Le,Re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,He,Re.width,Re.height,ie.depth,0,Se,Le,Re.data)}else{Qe&&pt&&t.texStorage2D(i.TEXTURE_2D,Ce,He,it[0].width,it[0].height);for(let ae=0,de=it.length;ae<de;ae++)Re=it[ae],T.format!==Cn?Se!==null?Qe?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Re.width,Re.height,Se,Re.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,He,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?X&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Re.width,Re.height,Se,Le,Re.data):t.texImage2D(i.TEXTURE_2D,ae,He,Re.width,Re.height,0,Se,Le,Re.data)}else if(T.isDataArrayTexture)if(Qe){if(pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,He,ie.width,ie.height,ie.depth),X)if(T.layerUpdates.size>0){const ae=Ef(ie.width,ie.height,T.format,T.type);for(const de of T.layerUpdates){const Pe=ie.data.subarray(de*ae/ie.data.BYTES_PER_ELEMENT,(de+1)*ae/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ie.width,ie.height,1,Se,Le,Pe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Se,Le,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,ie.width,ie.height,ie.depth,0,Se,Le,ie.data);else if(T.isData3DTexture)Qe?(pt&&t.texStorage3D(i.TEXTURE_3D,Ce,He,ie.width,ie.height,ie.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Se,Le,ie.data)):t.texImage3D(i.TEXTURE_3D,0,He,ie.width,ie.height,ie.depth,0,Se,Le,ie.data);else if(T.isFramebufferTexture){if(pt)if(Qe)t.texStorage2D(i.TEXTURE_2D,Ce,He,ie.width,ie.height);else{let ae=ie.width,de=ie.height;for(let Pe=0;Pe<Ce;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,He,ae,de,0,Se,Le,null),ae>>=1,de>>=1}}else if(it.length>0){if(Qe&&pt){const ae=Me(it[0]);t.texStorage2D(i.TEXTURE_2D,Ce,He,ae.width,ae.height)}for(let ae=0,de=it.length;ae<de;ae++)Re=it[ae],Qe?X&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Se,Le,Re):t.texImage2D(i.TEXTURE_2D,ae,He,Se,Le,Re);T.generateMipmaps=!1}else if(Qe){if(pt){const ae=Me(ie);t.texStorage2D(i.TEXTURE_2D,Ce,He,ae.width,ae.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Le,ie)}else t.texImage2D(i.TEXTURE_2D,0,He,Se,Le,ie);p(T)&&m(ce),Oe.__version=fe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function te(P,T,K){if(T.image.length!==6)return;const ce=Q(P,T),ge=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);const fe=n.get(ge);if(ge.version!==fe.__version||ce===!0){t.activeTexture(i.TEXTURE0+K);const Oe=ut.getPrimaries(ut.workingColorSpace),Te=T.colorSpace===Hi?null:ut.getPrimaries(T.colorSpace),se=T.colorSpace===Hi||Oe===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const Ue=T.isCompressedTexture||T.image[0].isCompressedTexture,ie=T.image[0]&&T.image[0].isDataTexture,Se=[];for(let de=0;de<6;de++)!Ue&&!ie?Se[de]=b(T.image[de],!0,s.maxCubemapSize):Se[de]=ie?T.image[de].image:T.image[de],Se[de]=Ge(T,Se[de]);const Le=Se[0],He=r.convert(T.format,T.colorSpace),Re=r.convert(T.type),it=x(T.internalFormat,He,Re,T.colorSpace),Qe=T.isVideoTexture!==!0,pt=fe.__version===void 0||ce===!0,X=ge.dataReady;let Ce=A(T,Le);H(i.TEXTURE_CUBE_MAP,T);let ae;if(Ue){Qe&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,it,Le.width,Le.height);for(let de=0;de<6;de++){ae=Se[de].mipmaps;for(let Pe=0;Pe<ae.length;Pe++){const Ie=ae[Pe];T.format!==Cn?He!==null?Qe?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,0,0,Ie.width,Ie.height,He,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,it,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,0,0,Ie.width,Ie.height,He,Re,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe,it,Ie.width,Ie.height,0,He,Re,Ie.data)}}}else{if(ae=T.mipmaps,Qe&&pt){ae.length>0&&Ce++;const de=Me(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,it,de.width,de.height)}for(let de=0;de<6;de++)if(ie){Qe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Se[de].width,Se[de].height,He,Re,Se[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,it,Se[de].width,Se[de].height,0,He,Re,Se[de].data);for(let Pe=0;Pe<ae.length;Pe++){const et=ae[Pe].image[de].image;Qe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,0,0,et.width,et.height,He,Re,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,it,et.width,et.height,0,He,Re,et.data)}}else{Qe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,He,Re,Se[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,it,He,Re,Se[de]);for(let Pe=0;Pe<ae.length;Pe++){const Ie=ae[Pe];Qe?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,0,0,He,Re,Ie.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe+1,it,He,Re,Ie.image[de])}}}p(T)&&m(i.TEXTURE_CUBE_MAP),fe.__version=ge.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Y(P,T,K,ce,ge,fe){const Oe=r.convert(K.format,K.colorSpace),Te=r.convert(K.type),se=x(K.internalFormat,Oe,Te,K.colorSpace),Ue=n.get(T),ie=n.get(K);if(ie.__renderTarget=T,!Ue.__hasExternalTextures){const Se=Math.max(1,T.width>>fe),Le=Math.max(1,T.height>>fe);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,fe,se,Se,Le,T.depth,0,Oe,Te,null):t.texImage2D(ge,fe,se,Se,Le,0,Oe,Te,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ge,ie.__webglTexture,0,me(T)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ge,ie.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(P,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const ce=T.depthTexture,ge=ce&&ce.isDepthTexture?ce.type:null,fe=_(T.stencilBuffer,ge),Oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=me(T);_e(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,fe,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,fe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,fe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,P)}else{const ce=T.textures;for(let ge=0;ge<ce.length;ge++){const fe=ce[ge],Oe=r.convert(fe.format,fe.colorSpace),Te=r.convert(fe.type),se=x(fe.internalFormat,Oe,Te,fe.colorSpace),Ue=me(T);K&&_e(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,se,T.width,T.height):_e(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue,se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ce=n.get(T.depthTexture);ce.__renderTarget=T,(!ce.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const ge=ce.__webglTexture,fe=me(T);if(T.depthTexture.format===sr)_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(T.depthTexture.format===pr)_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function oe(P){const T=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const ce=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){const ge=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",ge)};ce.addEventListener("dispose",ge),T.__depthDisposeCallback=ge}T.__boundDepthTexture=ce}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Z(T.__webglFramebuffer,P)}else if(K){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=i.createRenderbuffer(),J(T.__webglDepthbuffer[ce],P,!1);else{const ge=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),J(T.__webglDepthbuffer,P,!1);else{const ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(P,T,K){const ce=n.get(P);T!==void 0&&Y(ce.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&oe(P)}function we(P){const T=P.texture,K=n.get(P),ce=n.get(T);P.addEventListener("dispose",S);const ge=P.textures,fe=P.isWebGLCubeRenderTarget===!0,Oe=ge.length>1;if(Oe||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=T.version,a.memory.textures++),fe){K.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[Te]=[];for(let se=0;se<T.mipmaps.length;se++)K.__webglFramebuffer[Te][se]=i.createFramebuffer()}else K.__webglFramebuffer[Te]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let Te=0;Te<T.mipmaps.length;Te++)K.__webglFramebuffer[Te]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let Te=0,se=ge.length;Te<se;Te++){const Ue=n.get(ge[Te]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&_e(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Te=0;Te<ge.length;Te++){const se=ge[Te];K.__webglColorRenderbuffer[Te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Te]);const Ue=r.convert(se.format,se.colorSpace),ie=r.convert(se.type),Se=x(se.internalFormat,Ue,ie,se.colorSpace,P.isXRRenderTarget===!0),Le=me(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Se,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,K.__webglColorRenderbuffer[Te])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),J(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),H(i.TEXTURE_CUBE_MAP,T);for(let Te=0;Te<6;Te++)if(T.mipmaps&&T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Y(K.__webglFramebuffer[Te][se],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,se);else Y(K.__webglFramebuffer[Te],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);p(T)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Te=0,se=ge.length;Te<se;Te++){const Ue=ge[Te],ie=n.get(Ue);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),H(i.TEXTURE_2D,Ue),Y(K.__webglFramebuffer,P,Ue,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,0),p(Ue)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Te=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,ce.__webglTexture),H(Te,T),T.mipmaps&&T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Y(K.__webglFramebuffer[se],P,T,i.COLOR_ATTACHMENT0,Te,se);else Y(K.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,Te,0);p(T)&&m(Te),t.unbindTexture()}P.depthBuffer&&oe(P)}function $(P){const T=P.textures;for(let K=0,ce=T.length;K<ce;K++){const ge=T[K];if(p(ge)){const fe=v(P),Oe=n.get(ge).__webglTexture;t.bindTexture(fe,Oe),m(fe),t.unbindTexture()}}}const le=[],I=[];function Ee(P){if(P.samples>0){if(_e(P)===!1){const T=P.textures,K=P.width,ce=P.height;let ge=i.COLOR_BUFFER_BIT;const fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(P),Te=T.length>1;if(Te)for(let se=0;se<T.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let se=0;se<T.length;se++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),Te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[se]);const Ue=n.get(T[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,K,ce,0,0,K,ce,ge,i.NEAREST),c===!0&&(le.length=0,I.length=0,le.push(i.COLOR_ATTACHMENT0+se),P.depthBuffer&&P.resolveDepthBuffer===!1&&(le.push(fe),I.push(fe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Te)for(let se=0;se<T.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[se]);const Ue=n.get(T[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function me(P){return Math.min(s.maxSamples,P.samples)}function _e(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xe(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Ge(P,T){const K=P.colorSpace,ce=P.format,ge=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==ln&&K!==Hi&&(ut.getTransfer(K)===yt?(ce!==Cn||ge!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}function Me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=z,this.setTextureCube=U,this.rebindTextures=ve,this.setupRenderTarget=we,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=_e}function ny(i,e){function t(n,s=Hi){let r;const a=ut.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Yh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wp)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yp)return i.BYTE;if(n===Mp)return i.SHORT;if(n===ga)return i.UNSIGNED_SHORT;if(n===qh)return i.INT;if(n===xs)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===Sp)return i.ALPHA;if(n===Ap)return i.RGB;if(n===Cn)return i.RGBA;if(n===Ep)return i.LUMINANCE;if(n===Tp)return i.LUMINANCE_ALPHA;if(n===sr)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===$h)return i.RED;if(n===Jh)return i.RED_INTEGER;if(n===Rp)return i.RG;if(n===Zh)return i.RG_INTEGER;if(n===Qh)return i.RGBA_INTEGER;if(n===Uo||n===Fo||n===Oo||n===ko)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Hl||n===Vl||n===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Xl)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yl||n===Kl||n===$l||n===Jl||n===Zl||n===Ql||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===th)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ah)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===ch||n===lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cp||n===hh||n===uh||n===fh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class iy extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Et extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sy={type:"move"};class Qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const p=t.getJointPose(b,n),m=this._getHandJoint(l,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sy)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ay=`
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

}`;class oy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new qt({vertexShader:ry,fragmentShader:ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cy extends Sr{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const b=new oy,p=t.getContextAttributes();let m=null,v=null;const x=[],_=[],A=new re;let M=null;const S=new Qt;S.viewport=new _t;const E=new Qt;E.viewport=new _t;const w=[S,E],y=new iy;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=x[j];return te===void 0&&(te=new Qc,x[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=x[j];return te===void 0&&(te=new Qc,x[j]=te),te.getGripSpace()},this.getHand=function(j){let te=x[j];return te===void 0&&(te=new Qc,x[j]=te),te.getHandSpace()};function F(j){const te=_.indexOf(j.inputSource);if(te===-1)return;const Y=x[te];Y!==void 0&&(Y.update(j.inputSource,j.frame,l||a),Y.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",B);for(let j=0;j<x.length;j++){const te=_[j];te!==null&&(_[j]=null,x[j].disconnect(te))}C=null,D=null,b.reset(),e.setRenderTarget(m),d=null,f=null,u=null,s=null,v=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",G),s.addEventListener("inputsourceschange",B),p.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){const te={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let te=null,Y=null,J=null;p.depth&&(J=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=p.stencil?pr:sr,Y=p.stencil?dr:xs);const Z={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Z),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Mn(f.textureWidth,f.textureHeight,{format:Cn,type:Ci,depthTexture:new Vp(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function B(j){for(let te=0;te<j.removed.length;te++){const Y=j.removed[te],J=_.indexOf(Y);J>=0&&(_[J]=null,x[J].disconnect(Y))}for(let te=0;te<j.added.length;te++){const Y=j.added[te];let J=_.indexOf(Y);if(J===-1){for(let oe=0;oe<x.length;oe++)if(oe>=_.length){_.push(Y),J=oe;break}else if(_[oe]===null){_[oe]=Y,J=oe;break}if(J===-1)break}const Z=x[J];Z&&Z.connect(Y)}}const N=new L,z=new L;function U(j,te,Y){N.setFromMatrixPosition(te.matrixWorld),z.setFromMatrixPosition(Y.matrixWorld);const J=N.distanceTo(z),Z=te.projectionMatrix.elements,oe=Y.projectionMatrix.elements,ve=Z[14]/(Z[10]-1),we=Z[14]/(Z[10]+1),$=(Z[9]+1)/Z[5],le=(Z[9]-1)/Z[5],I=(Z[8]-1)/Z[0],Ee=(oe[8]+1)/oe[0],me=ve*I,_e=ve*Ee,xe=J/(-I+Ee),Ge=xe*-I;if(te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ge),j.translateZ(xe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Z[10]===-1)j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Me=ve+xe,P=we+xe,T=me-Ge,K=_e+(J-Ge),ce=$*we/P*Me,ge=le*we/P*Me;j.projectionMatrix.makePerspective(T,K,ce,ge,Me,P),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ee(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let te=j.near,Y=j.far;b.texture!==null&&(b.depthNear>0&&(te=b.depthNear),b.depthFar>0&&(Y=b.depthFar)),y.near=E.near=S.near=te,y.far=E.far=S.far=Y,(C!==y.near||D!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,D=y.far),S.layers.mask=j.layers.mask|2,E.layers.mask=j.layers.mask|4,y.layers.mask=S.layers.mask|E.layers.mask;const J=j.parent,Z=y.cameras;ee(y,J);for(let oe=0;oe<Z.length;oe++)ee(Z[oe],J);Z.length===2?U(y,S,E):y.projectionMatrix.copy(S.projectionMatrix),he(j,y,J)};function he(j,te,Y){Y===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(Y.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=mr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(y)};let ne=null;function H(j,te){if(h=te.getViewerPose(l||a),g=te,h!==null){const Y=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let J=!1;Y.length!==y.cameras.length&&(y.cameras.length=0,J=!0);for(let oe=0;oe<Y.length;oe++){const ve=Y[oe];let we=null;if(d!==null)we=d.getViewport(ve);else{const le=u.getViewSubImage(f,ve);we=le.viewport,oe===0&&(e.setRenderTargetTextures(v,le.colorTexture,f.ignoreDepthValues?void 0:le.depthStencilTexture),e.setRenderTarget(v))}let $=w[oe];$===void 0&&($=new Qt,$.layers.enable(oe),$.viewport=new _t,w[oe]=$),$.matrix.fromArray(ve.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(ve.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(we.x,we.y,we.width,we.height),oe===0&&(y.matrix.copy($.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),J===!0&&y.cameras.push($)}const Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")){const oe=u.getDepthInformation(Y[0]);oe&&oe.isValid&&oe.texture&&b.init(e,oe,s.renderState)}}for(let Y=0;Y<x.length;Y++){const J=_[Y],Z=x[Y];J!==null&&Z!==void 0&&Z.update(J,te,l||a)}ne&&ne(j,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}const Q=new Hp;Q.setAnimationLoop(H),this.setAnimationLoop=function(j){ne=j},this.dispose=function(){}}}const is=new Vn,ly=new Je;function hy(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Bp(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,x,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,v,x):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$t&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$t&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=e.get(m),x=v.envMap,_=v.envMapRotation;x&&(p.envMap.value=x,is.copy(_),is.x*=-1,is.y*=-1,is.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),p.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(is)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=x*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){const v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uy(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){const _=x.program;n.uniformBlockBinding(v,_)}function l(v,x){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",p));const A=x.program;n.updateUBOMapping(v,A);const M=e.render.frame;r[v.id]!==M&&(f(v),r[v.id]=M)}function h(v){const x=u();v.__bindingPointIndex=x;const _=i.createBuffer(),A=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,A,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=s[v.id],_=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let M=0,S=_.length;M<S;M++){const E=Array.isArray(_[M])?_[M]:[_[M]];for(let w=0,y=E.length;w<y;w++){const C=E[w];if(d(C,M,w,A)===!0){const D=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let G=0;for(let B=0;B<F.length;B++){const N=F[B],z=b(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,D+G,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,G),G+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,x,_,A){const M=v.value,S=x+"_"+_;if(A[S]===void 0)return typeof M=="number"||typeof M=="boolean"?A[S]=M:A[S]=M.clone(),!0;{const E=A[S];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return A[S]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function g(v){const x=v.uniforms;let _=0;const A=16;for(let S=0,E=x.length;S<E;S++){const w=Array.isArray(x[S])?x[S]:[x[S]];for(let y=0,C=w.length;y<C;y++){const D=w[y],F=Array.isArray(D.value)?D.value:[D.value];for(let G=0,B=F.length;G<B;G++){const N=F[G],z=b(N),U=_%A,ee=U%z.boundary,he=U+ee;_+=ee,he!==0&&A-he<z.storage&&(_+=A-he),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=z.storage}}}const M=_%A;return M>0&&(_+=A-M),v.__size=_,v.__cache={},this}function b(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){const x=v.target;x.removeEventListener("dispose",p);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}class fy{constructor(e={}){const{canvas:t=t0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),b=new Int32Array(4);let p=null,m=null;const v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this.toneMapping=Yi,this.toneMappingExposure=1;const _=this;let A=!1,M=0,S=0,E=null,w=-1,y=null;const C=new _t,D=new _t;let F=null;const G=new Ae(0);let B=0,N=t.width,z=t.height,U=1,ee=null,he=null;const ne=new _t(0,0,N,z),H=new _t(0,0,N,z);let Q=!1;const j=new nu;let te=!1,Y=!1;const J=new Je,Z=new Je,oe=new L,ve=new _t,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function le(){return E===null?U:1}let I=n;function Ee(R,k){return t.getContext(R,k)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jh}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),I===null){const k="webgl2";if(I=Ee(k,R),I===null)throw Ee(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let me,_e,xe,Ge,Me,P,T,K,ce,ge,fe,Oe,Te,se,Ue,ie,Se,Le,He,Re,it,Qe,pt,X;function Ce(){me=new bx(I),me.init(),Qe=new ny(I,me),_e=new ux(I,me,e,Qe),xe=new Q_(I,me),_e.reverseDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),Ge=new _x(I),Me=new k_,P=new ty(I,me,xe,Me,_e,Qe,Ge),T=new dx(_),K=new gx(_),ce=new T0(I),pt=new lx(I,ce),ge=new vx(I,ce,Ge,pt),fe=new Mx(I,ge,ce,Ge),He=new yx(I,_e,P),ie=new fx(Me),Oe=new O_(_,T,K,me,_e,pt,ie),Te=new hy(_,Me),se=new z_,Ue=new X_(me),Le=new cx(_,T,K,xe,fe,d,c),Se=new J_(_,fe,_e),X=new uy(I,Ge,_e,xe),Re=new hx(I,me,Ge),it=new xx(I,me,Ge),Ge.programs=Oe.programs,_.capabilities=_e,_.extensions=me,_.properties=Me,_.renderLists=se,_.shadowMap=Se,_.state=xe,_.info=Ge}Ce();const ae=new cy(_,I);this.xr=ae,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=me.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=me.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(N,z,!1))},this.getSize=function(R){return R.set(N,z)},this.setSize=function(R,k,W=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,z=k,t.width=Math.floor(R*U),t.height=Math.floor(k*U),W===!0&&(t.style.width=R+"px",t.style.height=k+"px"),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(N*U,z*U).floor()},this.setDrawingBufferSize=function(R,k,W){N=R,z=k,U=W,t.width=Math.floor(R*W),t.height=Math.floor(k*W),this.setViewport(0,0,R,k)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ne)},this.setViewport=function(R,k,W,q){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,k,W,q),xe.viewport(C.copy(ne).multiplyScalar(U).round())},this.getScissor=function(R){return R.copy(H)},this.setScissor=function(R,k,W,q){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,k,W,q),xe.scissor(D.copy(H).multiplyScalar(U).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(R){xe.setScissorTest(Q=R)},this.setOpaqueSort=function(R){ee=R},this.setTransparentSort=function(R){he=R},this.getClearColor=function(R){return R.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(R=!0,k=!0,W=!0){let q=0;if(R){let V=!1;if(E!==null){const ue=E.texture.format;V=ue===Qh||ue===Zh||ue===Jh}if(V){const ue=E.texture.type,be=ue===Ci||ue===xs||ue===ga||ue===dr||ue===Yh||ue===Kh,De=Le.getClearColor(),Fe=Le.getClearAlpha(),je=De.r,Xe=De.g,ke=De.b;be?(g[0]=je,g[1]=Xe,g[2]=ke,g[3]=Fe,I.clearBufferuiv(I.COLOR,0,g)):(b[0]=je,b[1]=Xe,b[2]=ke,b[3]=Fe,I.clearBufferiv(I.COLOR,0,b))}else q|=I.COLOR_BUFFER_BIT}k&&(q|=I.DEPTH_BUFFER_BIT),W&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),se.dispose(),Ue.dispose(),Me.dispose(),T.dispose(),K.dispose(),fe.dispose(),pt.dispose(),X.dispose(),Oe.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ir),ae.removeEventListener("sessionend",Oa),Xn.stop()};function de(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const R=Ge.autoReset,k=Se.enabled,W=Se.autoUpdate,q=Se.needsUpdate,V=Se.type;Ce(),Ge.autoReset=R,Se.enabled=k,Se.autoUpdate=W,Se.needsUpdate=q,Se.type=V}function Ie(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){const k=R.target;k.removeEventListener("dispose",et),Ct(k)}function Ct(R){Vt(R),Me.remove(R)}function Vt(R){const k=Me.get(R).programs;k!==void 0&&(k.forEach(function(W){Oe.releaseProgram(W)}),R.isShaderMaterial&&Oe.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,W,q,V,ue){k===null&&(k=we);const be=V.isMesh&&V.matrixWorld.determinant()<0,De=Be(R,k,W,q,V);xe.setMaterial(q,be);let Fe=W.index,je=1;if(q.wireframe===!0){if(Fe=ge.getWireframeAttribute(W),Fe===void 0)return;je=2}const Xe=W.drawRange,ke=W.attributes.position;let at=Xe.start*je,ct=(Xe.start+Xe.count)*je;ue!==null&&(at=Math.max(at,ue.start*je),ct=Math.min(ct,(ue.start+ue.count)*je)),Fe!==null?(at=Math.max(at,0),ct=Math.min(ct,Fe.count)):ke!=null&&(at=Math.max(at,0),ct=Math.min(ct,ke.count));const ht=ct-at;if(ht<0||ht===1/0)return;pt.setup(V,q,De,W,Fe);let Wt,mt=Re;if(Fe!==null&&(Wt=ce.get(Fe),mt=it,mt.setIndex(Wt)),V.isMesh)q.wireframe===!0?(xe.setLineWidth(q.wireframeLinewidth*le()),mt.setMode(I.LINES)):mt.setMode(I.TRIANGLES);else if(V.isLine){let Ve=q.linewidth;Ve===void 0&&(Ve=1),xe.setLineWidth(Ve*le()),V.isLineSegments?mt.setMode(I.LINES):V.isLineLoop?mt.setMode(I.LINE_LOOP):mt.setMode(I.LINE_STRIP)}else V.isPoints?mt.setMode(I.POINTS):V.isSprite&&mt.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)mt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))mt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ve=V._multiDrawStarts,un=V._multiDrawCounts,gt=V._multiDrawCount,nn=Fe?ce.get(Fe).bytesPerElement:1,oi=Me.get(q).currentProgram.getUniforms();for(let jt=0;jt<gt;jt++)oi.setValue(I,"_gl_DrawID",jt),mt.render(Ve[jt]/nn,un[jt])}else if(V.isInstancedMesh)mt.renderInstances(at,ht,V.count);else if(W.isInstancedBufferGeometry){const Ve=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,un=Math.min(W.instanceCount,Ve);mt.renderInstances(at,ht,un)}else mt.render(at,ht)};function vt(R,k,W){R.transparent===!0&&R.side===en&&R.forceSinglePass===!1?(R.side=$t,R.needsUpdate=!0,pe(R,k,W),R.side=Ri,R.needsUpdate=!0,pe(R,k,W),R.side=en):pe(R,k,W)}this.compile=function(R,k,W=null){W===null&&(W=R),m=Ue.get(W),m.init(k),x.push(m),W.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),R!==W&&R.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const q=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ue=V.material;if(ue)if(Array.isArray(ue))for(let be=0;be<ue.length;be++){const De=ue[be];vt(De,W,V),q.add(De)}else vt(ue,W,V),q.add(ue)}),x.pop(),m=null,q},this.compileAsync=function(R,k,W=null){const q=this.compile(R,k,W);return new Promise(V=>{function ue(){if(q.forEach(function(be){Me.get(be).currentProgram.isReady()&&q.delete(be)}),q.size===0){V(R);return}setTimeout(ue,10)}me.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let hn=null;function Dn(R){hn&&hn(R)}function Ir(){Xn.stop()}function Oa(){Xn.start()}const Xn=new Hp;Xn.setAnimationLoop(Dn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(R){hn=R,ae.setAnimationLoop(R),R===null?Xn.stop():Xn.start()},ae.addEventListener("sessionstart",Ir),ae.addEventListener("sessionend",Oa),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(k),k=ae.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,k,E),m=Ue.get(R,x.length),m.init(k),x.push(m),Z.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),j.setFromProjectionMatrix(Z),Y=this.localClippingEnabled,te=ie.init(this.clippingPlanes,Y),p=se.get(R,v.length),p.init(),v.push(p),ae.enabled===!0&&ae.isPresenting===!0){const ue=_.xr.getDepthSensingMesh();ue!==null&&As(ue,k,-1/0,_.sortObjects)}As(R,k,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(ee,he),$=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,$&&Le.addToRenderList(p,R),this.info.render.frame++,te===!0&&ie.beginShadows();const W=m.state.shadowsArray;Se.render(W,R,k),te===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,V=p.transmissive;if(m.setupLights(),k.isArrayCamera){const ue=k.cameras;if(V.length>0)for(let be=0,De=ue.length;be<De;be++){const Fe=ue[be];Dr(q,V,R,Fe)}$&&Le.render(R);for(let be=0,De=ue.length;be<De;be++){const Fe=ue[be];ka(p,R,Fe,Fe.viewport)}}else V.length>0&&Dr(q,V,R,k),$&&Le.render(R),ka(p,R,k);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,k),pt.resetDefaultState(),w=-1,y=null,x.pop(),x.length>0?(m=x[x.length-1],te===!0&&ie.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function As(R,k,W,q){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){q&&ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Z);const be=fe.update(R),De=R.material;De.visible&&p.push(R,be,De,W,ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){const be=fe.update(R),De=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ve.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ve.copy(be.boundingSphere.center)),ve.applyMatrix4(R.matrixWorld).applyMatrix4(Z)),Array.isArray(De)){const Fe=be.groups;for(let je=0,Xe=Fe.length;je<Xe;je++){const ke=Fe[je],at=De[ke.materialIndex];at&&at.visible&&p.push(R,be,at,W,ve.z,ke)}}else De.visible&&p.push(R,be,De,W,ve.z,null)}}const ue=R.children;for(let be=0,De=ue.length;be<De;be++)As(ue[be],k,W,q)}function ka(R,k,W,q){const V=R.opaque,ue=R.transmissive,be=R.transparent;m.setupLightsView(W),te===!0&&ie.setGlobalState(_.clippingPlanes,W),q&&xe.viewport(C.copy(q)),V.length>0&&Ji(V,k,W),ue.length>0&&Ji(ue,k,W),be.length>0&&Ji(be,k,W),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Dr(R,k,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Mn(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?Zn:Ci,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const ue=m.state.transmissionRenderTarget[q.id],be=q.viewport||C;ue.setSize(be.z,be.w);const De=_.getRenderTarget();_.setRenderTarget(ue),_.getClearColor(G),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),$&&Le.render(W);const Fe=_.toneMapping;_.toneMapping=Yi;const je=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),te===!0&&ie.setGlobalState(_.clippingPlanes,q),Ji(R,W,q),P.updateMultisampleRenderTarget(ue),P.updateRenderTargetMipmap(ue),me.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ke=0,at=k.length;ke<at;ke++){const ct=k[ke],ht=ct.object,Wt=ct.geometry,mt=ct.material,Ve=ct.group;if(mt.side===en&&ht.layers.test(q.layers)){const un=mt.side;mt.side=$t,mt.needsUpdate=!0,O(ht,W,q,Wt,mt,Ve),mt.side=un,mt.needsUpdate=!0,Xe=!0}}Xe===!0&&(P.updateMultisampleRenderTarget(ue),P.updateRenderTargetMipmap(ue))}_.setRenderTarget(De),_.setClearColor(G,B),je!==void 0&&(q.viewport=je),_.toneMapping=Fe}function Ji(R,k,W){const q=k.isScene===!0?k.overrideMaterial:null;for(let V=0,ue=R.length;V<ue;V++){const be=R[V],De=be.object,Fe=be.geometry,je=q===null?be.material:q,Xe=be.group;De.layers.test(W.layers)&&O(De,k,W,Fe,je,Xe)}}function O(R,k,W,q,V,ue){R.onBeforeRender(_,k,W,q,V,ue),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(_,k,W,q,R,ue),V.transparent===!0&&V.side===en&&V.forceSinglePass===!1?(V.side=$t,V.needsUpdate=!0,_.renderBufferDirect(W,k,q,V,R,ue),V.side=Ri,V.needsUpdate=!0,_.renderBufferDirect(W,k,q,V,R,ue),V.side=en):_.renderBufferDirect(W,k,q,V,R,ue),R.onAfterRender(_,k,W,q,V,ue)}function pe(R,k,W){k.isScene!==!0&&(k=we);const q=Me.get(R),V=m.state.lights,ue=m.state.shadowsArray,be=V.state.version,De=Oe.getParameters(R,V.state,ue,k,W),Fe=Oe.getProgramCacheKey(De);let je=q.programs;q.environment=R.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(R.isMeshStandardMaterial?K:T).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",et),je=new Map,q.programs=je);let Xe=je.get(Fe);if(Xe!==void 0){if(q.currentProgram===Xe&&q.lightsStateVersion===be)return ze(R,De),Xe}else De.uniforms=Oe.getUniforms(R),R.onBeforeCompile(De,_),Xe=Oe.acquireProgram(De,Fe),je.set(Fe,Xe),q.uniforms=De.uniforms;const ke=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ke.clippingPlanes=ie.uniform),ze(R,De),q.needsLights=Ye(R),q.lightsStateVersion=be,q.needsLights&&(ke.ambientLightColor.value=V.state.ambient,ke.lightProbe.value=V.state.probe,ke.directionalLights.value=V.state.directional,ke.directionalLightShadows.value=V.state.directionalShadow,ke.spotLights.value=V.state.spot,ke.spotLightShadows.value=V.state.spotShadow,ke.rectAreaLights.value=V.state.rectArea,ke.ltc_1.value=V.state.rectAreaLTC1,ke.ltc_2.value=V.state.rectAreaLTC2,ke.pointLights.value=V.state.point,ke.pointLightShadows.value=V.state.pointShadow,ke.hemisphereLights.value=V.state.hemi,ke.directionalShadowMap.value=V.state.directionalShadowMap,ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ke.spotShadowMap.value=V.state.spotShadowMap,ke.spotLightMatrix.value=V.state.spotLightMatrix,ke.spotLightMap.value=V.state.spotLightMap,ke.pointShadowMap.value=V.state.pointShadowMap,ke.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Xe,q.uniformsList=null,Xe}function ye(R){if(R.uniformsList===null){const k=R.currentProgram.getUniforms();R.uniformsList=zo.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function ze(R,k){const W=Me.get(R);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function Be(R,k,W,q,V){k.isScene!==!0&&(k=we),P.resetTextureUnits();const ue=k.fog,be=q.isMeshStandardMaterial?k.environment:null,De=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ln,Fe=(q.isMeshStandardMaterial?K:T).get(q.envMap||be),je=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xe=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ke=!!W.morphAttributes.position,at=!!W.morphAttributes.normal,ct=!!W.morphAttributes.color;let ht=Yi;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ht=_.toneMapping);const Wt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mt=Wt!==void 0?Wt.length:0,Ve=Me.get(q),un=m.state.lights;if(te===!0&&(Y===!0||R!==y)){const An=R===y&&q.id===w;ie.setState(q,R,An)}let gt=!1;q.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==un.state.version||Ve.outputColorSpace!==De||V.isBatchedMesh&&Ve.batching===!1||!V.isBatchedMesh&&Ve.batching===!0||V.isBatchedMesh&&Ve.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ve.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ve.instancing===!1||!V.isInstancedMesh&&Ve.instancing===!0||V.isSkinnedMesh&&Ve.skinning===!1||!V.isSkinnedMesh&&Ve.skinning===!0||V.isInstancedMesh&&Ve.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ve.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ve.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ve.instancingMorph===!1&&V.morphTexture!==null||Ve.envMap!==Fe||q.fog===!0&&Ve.fog!==ue||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ie.numPlanes||Ve.numIntersection!==ie.numIntersection)||Ve.vertexAlphas!==je||Ve.vertexTangents!==Xe||Ve.morphTargets!==ke||Ve.morphNormals!==at||Ve.morphColors!==ct||Ve.toneMapping!==ht||Ve.morphTargetsCount!==mt)&&(gt=!0):(gt=!0,Ve.__version=q.version);let nn=Ve.currentProgram;gt===!0&&(nn=pe(q,k,V));let oi=!1,jt=!1,qn=!1;const St=nn.getUniforms(),Yn=Ve.uniforms;if(xe.useProgram(nn.program)&&(oi=!0,jt=!0,qn=!0),q.id!==w&&(w=q.id,jt=!0),oi||y!==R){xe.buffers.depth.getReversed()?(J.copy(R.projectionMatrix),i0(J),s0(J),St.setValue(I,"projectionMatrix",J)):St.setValue(I,"projectionMatrix",R.projectionMatrix),St.setValue(I,"viewMatrix",R.matrixWorldInverse);const Pi=St.map.cameraPosition;Pi!==void 0&&Pi.setValue(I,oe.setFromMatrixPosition(R.matrixWorld)),_e.logarithmicDepthBuffer&&St.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&St.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,jt=!0,qn=!0)}if(V.isSkinnedMesh){St.setOptional(I,V,"bindMatrix"),St.setOptional(I,V,"bindMatrixInverse");const An=V.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),St.setValue(I,"boneTexture",An.boneTexture,P))}V.isBatchedMesh&&(St.setOptional(I,V,"batchingTexture"),St.setValue(I,"batchingTexture",V._matricesTexture,P),St.setOptional(I,V,"batchingIdTexture"),St.setValue(I,"batchingIdTexture",V._indirectTexture,P),St.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&St.setValue(I,"batchingColorTexture",V._colorsTexture,P));const Nr=W.morphAttributes;if((Nr.position!==void 0||Nr.normal!==void 0||Nr.color!==void 0)&&He.update(V,W,nn),(jt||Ve.receiveShadow!==V.receiveShadow)&&(Ve.receiveShadow=V.receiveShadow,St.setValue(I,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Yn.envMap.value=Fe,Yn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(Yn.envMapIntensity.value=k.environmentIntensity),jt&&(St.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ve.needsLights&&Ke(Yn,qn),ue&&q.fog===!0&&Te.refreshFogUniforms(Yn,ue),Te.refreshMaterialUniforms(Yn,q,U,z,m.state.transmissionRenderTarget[R.id]),zo.upload(I,ye(Ve),Yn,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(zo.upload(I,ye(Ve),Yn,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&St.setValue(I,"center",V.center),St.setValue(I,"modelViewMatrix",V.modelViewMatrix),St.setValue(I,"normalMatrix",V.normalMatrix),St.setValue(I,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const An=q.uniformsGroups;for(let Pi=0,Li=An.length;Pi<Li;Pi++){const Au=An[Pi];X.update(Au,nn),X.bind(Au,nn)}}return nn}function Ke(R,k){R.ambientLightColor.needsUpdate=k,R.lightProbe.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function Ye(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,k,W){Me.get(R.texture).__webglTexture=k,Me.get(R.depthTexture).__webglTexture=W;const q=Me.get(R);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,k){const W=Me.get(R);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,W=0){E=R,M=k,S=W;let q=!0,V=null,ue=!1,be=!1;if(R){const Fe=Me.get(R);if(Fe.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(Fe.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Fe.__hasExternalTextures)P.rebindTextures(R,Me.get(R.texture).__webglTexture,Me.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ke=R.depthTexture;if(Fe.__boundDepthTexture!==ke){if(ke!==null&&Me.has(ke)&&(R.width!==ke.image.width||R.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const je=R.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(be=!0);const Xe=Me.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[k])?V=Xe[k][W]:V=Xe[k],ue=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?V=Me.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?V=Xe[W]:V=Xe,C.copy(R.viewport),D.copy(R.scissor),F=R.scissorTest}else C.copy(ne).multiplyScalar(U).floor(),D.copy(H).multiplyScalar(U).floor(),F=Q;if(xe.bindFramebuffer(I.FRAMEBUFFER,V)&&q&&xe.drawBuffers(R,V),xe.viewport(C),xe.scissor(D),xe.setScissorTest(F),ue){const Fe=Me.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Fe.__webglTexture,W)}else if(be){const Fe=Me.get(R.texture),je=k||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.__webglTexture,W||0,je)}w=-1},this.readRenderTargetPixels=function(R,k,W,q,V,ue,be){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Me.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(De=De[be]),De){xe.bindFramebuffer(I.FRAMEBUFFER,De);try{const Fe=R.texture,je=Fe.format,Xe=Fe.type;if(!_e.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-q&&W>=0&&W<=R.height-V&&I.readPixels(k,W,q,V,Qe.convert(je),Qe.convert(Xe),ue)}finally{const Fe=E!==null?Me.get(E).__webglFramebuffer:null;xe.bindFramebuffer(I.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,k,W,q,V,ue,be){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Me.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&be!==void 0&&(De=De[be]),De){const Fe=R.texture,je=Fe.format,Xe=Fe.type;if(!_e.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=R.width-q&&W>=0&&W<=R.height-V){xe.bindFramebuffer(I.FRAMEBUFFER,De);const ke=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ke),I.bufferData(I.PIXEL_PACK_BUFFER,ue.byteLength,I.STREAM_READ),I.readPixels(k,W,q,V,Qe.convert(je),Qe.convert(Xe),0);const at=E!==null?Me.get(E).__webglFramebuffer:null;xe.bindFramebuffer(I.FRAMEBUFFER,at);const ct=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await n0(I,ct,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ke),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ue),I.deleteBuffer(ke),I.deleteSync(ct),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,k=null,W=0){R.isTexture!==!0&&(ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,R=arguments[1]);const q=Math.pow(2,-W),V=Math.floor(R.image.width*q),ue=Math.floor(R.image.height*q),be=k!==null?k.x:0,De=k!==null?k.y:0;P.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,be,De,V,ue),xe.unbindTexture()},this.copyTextureToTexture=function(R,k,W=null,q=null,V=0){R.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1],k=arguments[2],V=arguments[3]||0,W=null);let ue,be,De,Fe,je,Xe,ke,at,ct;const ht=R.isCompressedTexture?R.mipmaps[V]:R.image;W!==null?(ue=W.max.x-W.min.x,be=W.max.y-W.min.y,De=W.isBox3?W.max.z-W.min.z:1,Fe=W.min.x,je=W.min.y,Xe=W.isBox3?W.min.z:0):(ue=ht.width,be=ht.height,De=ht.depth||1,Fe=0,je=0,Xe=0),q!==null?(ke=q.x,at=q.y,ct=q.z):(ke=0,at=0,ct=0);const Wt=Qe.convert(k.format),mt=Qe.convert(k.type);let Ve;k.isData3DTexture?(P.setTexture3D(k,0),Ve=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(P.setTexture2DArray(k,0),Ve=I.TEXTURE_2D_ARRAY):(P.setTexture2D(k,0),Ve=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const un=I.getParameter(I.UNPACK_ROW_LENGTH),gt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),nn=I.getParameter(I.UNPACK_SKIP_PIXELS),oi=I.getParameter(I.UNPACK_SKIP_ROWS),jt=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ht.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ht.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Fe),I.pixelStorei(I.UNPACK_SKIP_ROWS,je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xe);const qn=R.isDataArrayTexture||R.isData3DTexture,St=k.isDataArrayTexture||k.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Yn=Me.get(R),Nr=Me.get(k),An=Me.get(Yn.__renderTarget),Pi=Me.get(Nr.__renderTarget);xe.bindFramebuffer(I.READ_FRAMEBUFFER,An.__webglFramebuffer),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,Pi.__webglFramebuffer);for(let Li=0;Li<De;Li++)qn&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Me.get(R).__webglTexture,V,Xe+Li),R.isDepthTexture?(St&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Me.get(k).__webglTexture,V,ct+Li),I.blitFramebuffer(Fe,je,ue,be,ke,at,ue,be,I.DEPTH_BUFFER_BIT,I.NEAREST)):St?I.copyTexSubImage3D(Ve,V,ke,at,ct+Li,Fe,je,ue,be):I.copyTexSubImage2D(Ve,V,ke,at,ct+Li,Fe,je,ue,be);xe.bindFramebuffer(I.READ_FRAMEBUFFER,null),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else St?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(Ve,V,ke,at,ct,ue,be,De,Wt,mt,ht.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(Ve,V,ke,at,ct,ue,be,De,Wt,ht.data):I.texSubImage3D(Ve,V,ke,at,ct,ue,be,De,Wt,mt,ht):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,V,ke,at,ue,be,Wt,mt,ht.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,V,ke,at,ht.width,ht.height,Wt,ht.data):I.texSubImage2D(I.TEXTURE_2D,V,ke,at,ue,be,Wt,mt,ht);I.pixelStorei(I.UNPACK_ROW_LENGTH,un),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,nn),I.pixelStorei(I.UNPACK_SKIP_ROWS,oi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,jt),V===0&&k.generateMipmaps&&I.generateMipmap(Ve),xe.unbindTexture()},this.copyTextureToTexture3D=function(R,k,W=null,q=null,V=0){return R.isTexture!==!0&&(ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,R=arguments[2],k=arguments[3],V=arguments[4]||0),ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,k,W,q,V)},this.initRenderTarget=function(R){Me.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){M=0,S=0,E=null,xe.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}class su{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ae(e),this.density=t}clone(){return new su(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ru extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Yp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ph,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const sn=new L;class ya{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ya(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $o extends Hn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let zs;const Br=new L,Gs=new L,Hs=new L,Vs=new re,zr=new re,Kp=new Je,ro=new L,Gr=new L,ao=new L,Tf=new re,el=new re,Rf=new re;class bh extends Rt{constructor(e=new $o){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new Ze;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yp(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new ya(n,3,0,!1)),zs.setAttribute("uv",new ya(n,2,3,!1))}this.geometry=zs,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Kp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Hs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;oo(ro.set(-.5,-.5,0),Hs,a,Gs,s,r),oo(Gr.set(.5,-.5,0),Hs,a,Gs,s,r),oo(ao.set(.5,.5,0),Hs,a,Gs,s,r),Tf.set(0,0),el.set(1,0),Rf.set(1,1);let o=e.ray.intersectTriangle(ro,Gr,ao,!1,Br);if(o===null&&(oo(Gr.set(-.5,.5,0),Hs,a,Gs,s,r),el.set(0,1),o=e.ray.intersectTriangle(ro,ao,Gr,!1,Br),o===null))return;const c=e.ray.origin.distanceTo(Br);c<e.near||c>e.far||t.push({distance:c,point:Br.clone(),uv:Rn.getInterpolation(Br,ro,Gr,ao,Tf,el,Rf,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function oo(i,e,t,n,s,r){Vs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(zr.x=r*Vs.x-s*Vs.y,zr.y=s*Vs.x+r*Vs.y):zr.copy(Vs),i.copy(e),i.x+=zr.x,i.y+=zr.y,i.applyMatrix4(Kp)}const Cf=new L,Pf=new _t,Lf=new _t,dy=new L,If=new Je,co=new L,tl=new ii,Df=new Je,nl=new Ia;class py extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cu,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,co),this.boundingBox.expandByPoint(co)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,co),this.boundingSphere.expandByPoint(co)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(s),e.ray.intersectsSphere(tl)!==!1&&(Df.copy(s).invert(),nl.copy(e.ray).applyMatrix4(Df),!(this.boundingBox!==null&&nl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Eg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Pf.fromBufferAttribute(s.attributes.skinIndex,e),Lf.fromBufferAttribute(s.attributes.skinWeight,e),Cf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Lf.getComponent(r);if(a!==0){const o=Pf.getComponent(r);If.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(dy.copy(Cf).applyMatrix4(If),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class $p extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Jp extends zt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=on,h=on,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nf=new Je,my=new Je;class au{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:my;Nf.multiplyMatrices(o,t[r]),Nf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new au(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Jp(t,e,e,Cn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new $p),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class gs extends rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ws=new Je,Uf=new Je,lo=[],Ff=new In,gy=new Je,Hr=new $e,Vr=new ii;class Jn extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Ff.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Ff)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Vr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),Uf.multiplyMatrices(n,Ws),Hr.matrixWorld=Uf,Hr.raycast(e,lo);for(let a=0,o=lo.length;a<o;a++){const c=lo[a];c.instanceId=r,c.object=this,t.push(c)}lo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jp(new Float32Array(s*this.count),s,this.count,$h,zn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ou extends Hn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Jo=new L,Zo=new L,Of=new Je,Wr=new Ia,ho=new ii,il=new L,kf=new L;class cu extends Rt{constructor(e=new Ze,t=new ou){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Jo.fromBufferAttribute(t,s-1),Zo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Jo.distanceTo(Zo);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,e.ray.intersectsSphere(ho)===!1)return;Of.copy(s).invert(),Wr.copy(e.ray).applyMatrix4(Of);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=d,p=g-1;b<p;b+=l){const m=h.getX(b),v=h.getX(b+1),x=uo(this,e,Wr,c,m,v);x&&t.push(x)}if(this.isLineLoop){const b=h.getX(g-1),p=h.getX(d),m=uo(this,e,Wr,c,b,p);m&&t.push(m)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,p=g-1;b<p;b+=l){const m=uo(this,e,Wr,c,b,b+1);m&&t.push(m)}if(this.isLineLoop){const b=uo(this,e,Wr,c,g-1,d);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function uo(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(Jo.fromBufferAttribute(a,s),Zo.fromBufferAttribute(a,r),t.distanceSqToSegment(Jo,Zo,il,kf)>n)return;il.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(il);if(!(c<e.near||c>e.far))return{distance:c,point:kf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Bf=new L,zf=new L;class Zp extends cu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bf.fromBufferAttribute(t,s),zf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bf.distanceTo(zf);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class by extends cu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class wn extends Hn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Gf=new Je,vh=new Ia,fo=new ii,po=new L;class Sn extends Rt{constructor(e=new Ze,t=new wn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(s),fo.radius+=r,e.ray.intersectsSphere(fo)===!1)return;Gf.copy(s).invert(),vh.copy(e.ray).applyMatrix4(Gf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,b=d;g<b;g++){const p=l.getX(g);po.fromBufferAttribute(u,p),Hf(po,p,c,s,e,t,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,b=d;g<b;g++)po.fromBufferAttribute(u,g),Hf(po,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Hf(i,e,t,n,s,r,a){const o=vh.distanceSqToPoint(i);if(o<t){const c=new L;vh.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class si extends zt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new re:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,s=[],r=[],a=[],o=new L,c=new Je;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Bt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Bt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class lu extends ri{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new re){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class vy extends lu{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function hu(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const mo=new L,sl=new hu,rl=new hu,al=new hu;class xy extends ri{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(mo.subVectors(s[0],s[1]).add(s[0]),l=mo);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),g<1e-4&&(g=b),p<1e-4&&(p=b),sl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,b,p),rl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,b,p),al.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,b,p)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),rl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),al.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(sl.calc(c),rl.calc(c),al.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Vf(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function _y(i,e){const t=1-i;return t*t*e}function yy(i,e){return 2*(1-i)*i*e}function My(i,e){return i*i*e}function aa(i,e,t,n){return _y(i,e)+yy(i,t)+My(i,n)}function wy(i,e){const t=1-i;return t*t*t*e}function Sy(i,e){const t=1-i;return 3*t*t*i*e}function Ay(i,e){return 3*(1-i)*i*i*e}function Ey(i,e){return i*i*i*e}function oa(i,e,t,n,s){return wy(i,e)+Sy(i,t)+Ay(i,n)+Ey(i,s)}class Qp extends ri{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,s.x,r.x,a.x,o.x),oa(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ty extends ri{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,s.x,r.x,a.x,o.x),oa(e,s.y,r.y,a.y,o.y),oa(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class em extends ri{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ry extends ri{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tm extends ri{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(e,s.x,r.x,a.x),aa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cy extends ri{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(aa(e,s.x,r.x,a.x),aa(e,s.y,r.y,a.y),aa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nm extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Vf(o,c.x,l.x,h.x,u.x),Vf(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new re().fromArray(s))}return this}}var xh=Object.freeze({__proto__:null,ArcCurve:vy,CatmullRomCurve3:xy,CubicBezierCurve:Qp,CubicBezierCurve3:Ty,EllipseCurve:lu,LineCurve:em,LineCurve3:Ry,QuadraticBezierCurve:tm,QuadraticBezierCurve3:Cy,SplineCurve:nm});class Py extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new xh[s.type]().fromJSON(s))}return this}}class _h extends Py{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new em(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new tm(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Qp(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new nm(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new lu(e,t,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Qo extends Ze{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Bt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,u=new L,f=new re,d=new L,g=new L,b=new L;let p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,b.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(b.x,b.y,b.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=b.x,d.y+=b.y,d.z+=b.z,d.normalize(),c.push(d.x,d.y,d.z),b.copy(g)}for(let v=0;v<=t;v++){const x=n+v*h*s,_=Math.sin(x),A=Math.cos(x);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*_,u.y=e[M].y,u.z=e[M].x*A,a.push(u.x,u.y,u.z),f.x=v/t,f.y=M/(e.length-1),o.push(f.x,f.y);const S=c[3*M+0]*_,E=c[3*M+1],w=c[3*M+0]*A;l.push(S,E,w)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){const _=x+v*e.length,A=_,M=_+e.length,S=_+e.length+1,E=_+1;r.push(A,M,E),r.push(S,E,M)}this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qo(e.points,e.segments,e.phiStart,e.phiLength)}}class gc extends Ze{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new L,h=new re;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class cn extends Ze{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const b=[],p=n/2;let m=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function v(){const _=new L,A=new L;let M=0;const S=(t-e)/n;for(let E=0;E<=r;E++){const w=[],y=E/r,C=y*(t-e)+e;for(let D=0;D<=s;D++){const F=D/s,G=F*c+o,B=Math.sin(G),N=Math.cos(G);A.x=C*B,A.y=-y*n+p,A.z=C*N,u.push(A.x,A.y,A.z),_.set(B,S,N).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-y),w.push(g++)}b.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){const y=b[w][E],C=b[w+1][E],D=b[w+1][E+1],F=b[w][E+1];(e>0||w!==0)&&(h.push(y,C,F),M+=3),(t>0||w!==r-1)&&(h.push(C,D,F),M+=3)}l.addGroup(m,M,0),m+=M}function x(_){const A=g,M=new re,S=new L;let E=0;const w=_===!0?e:t,y=_===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;const C=g;for(let D=0;D<=s;D++){const G=D/s*c+o,B=Math.cos(G),N=Math.sin(G);S.x=w*N,S.y=p*y,S.z=w*B,u.push(S.x,S.y,S.z),f.push(0,y,0),M.x=B*.5+.5,M.y=N*.5*y+.5,d.push(M.x,M.y),g++}for(let D=0;D<s;D++){const F=A+D,G=C+D;_===!0?h.push(G,G+1,F):h.push(G+1,G,F),E+=3}l.addGroup(m,E,_===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bc extends cn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new bc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class uu extends Ze{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const x=new L,_=new L,A=new L;for(let M=0;M<t.length;M+=3)d(t[M+0],x),d(t[M+1],_),d(t[M+2],A),c(x,_,A,v)}function c(v,x,_,A){const M=A+1,S=[];for(let E=0;E<=M;E++){S[E]=[];const w=v.clone().lerp(_,E/M),y=x.clone().lerp(_,E/M),C=M-E;for(let D=0;D<=C;D++)D===0&&E===M?S[E][D]=w:S[E][D]=w.clone().lerp(y,D/C)}for(let E=0;E<M;E++)for(let w=0;w<2*(M-E)-1;w++){const y=Math.floor(w/2);w%2===0?(f(S[E][y+1]),f(S[E+1][y]),f(S[E][y])):(f(S[E][y+1]),f(S[E+1][y+1]),f(S[E+1][y]))}}function l(v){const x=new L;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(v),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const v=new L;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const _=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(_,1-A)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const x=a[v+0],_=a[v+2],A=a[v+4],M=Math.max(x,_,A),S=Math.min(x,_,A);M>.9&&S<.1&&(x<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,x){const _=v*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){const v=new L,x=new L,_=new L,A=new L,M=new re,S=new re,E=new re;for(let w=0,y=0;w<r.length;w+=9,y+=6){v.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),M.set(a[y+0],a[y+1]),S.set(a[y+2],a[y+3]),E.set(a[y+4],a[y+5]),A.copy(v).add(x).add(_).divideScalar(3);const C=p(A);b(M,y+0,v,C),b(S,y+2,x,C),b(E,y+4,_,C)}}function b(v,x,_,A){A<0&&v.x===1&&(a[x]=v.x-1),_.x===0&&_.z===0&&(a[x]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uu(e.vertices,e.indices,e.radius,e.details)}}class Qn extends _h{constructor(e){super(e),this.uuid=Ln(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new _h().fromJSON(s))}return this}}const Ly={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=im(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,d;if(n&&(r=Fy(i,e,r,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let g=t;g<s;g+=t)u=i[g],f=i[g+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return Ma(r,a,t,o,c,d,0),a}};function im(i,e,t,n,s){let r,a;if(s===qy(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Wf(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Wf(r,i[r],i[r+1],a);return a&&vc(a,a.next)&&(Sa(a),a=a.next),a}function _s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vc(t,t.next)||Lt(t.prev,t,t.next)===0)){if(Sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ma(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Gy(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Dy(i,n,s,r):Iy(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Sa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Ny(_s(i),e,t),Ma(i,e,t,n,s,r,2)):a===2&&Uy(i,e,t,n,s,r):Ma(_s(i),e,t,n,s,r,1);break}}}function Iy(i){const e=i.prev,t=i,n=i.next;if(Lt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&nr(s,o,r,c,a,l,g.x,g.y)&&Lt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dy(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Lt(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,b=o>c?o>l?o:l:c>l?c:l,p=h>u?h>f?h:f:u>f?u:f,m=yh(d,g,e,t,n),v=yh(b,p,e,t,n);let x=i.prevZ,_=i.nextZ;for(;x&&x.z>=m&&_&&_.z<=v;){if(x.x>=d&&x.x<=b&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&nr(o,h,c,u,l,f,x.x,x.y)&&Lt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=d&&_.x<=b&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&nr(o,h,c,u,l,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=b&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&nr(o,h,c,u,l,f,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=b&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&nr(o,h,c,u,l,f,_.x,_.y)&&Lt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ny(i,e,t){let n=i;do{const s=n.prev,r=n.next.next;!vc(s,r)&&sm(s,n,n.next,r)&&wa(s,r)&&wa(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Sa(n),Sa(n.next),n=i=r),n=n.next}while(n!==i);return _s(n)}function Uy(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wy(a,o)){let c=rm(a,o);a=_s(a,a.next),c=_s(c,c.next),Ma(a,e,t,n,s,r,0),Ma(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fy(i,e,t,n){const s=[];let r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=im(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Vy(l));for(s.sort(Oy),r=0;r<s.length;r++)t=ky(s[r],t);return t}function Oy(i,e){return i.x-e.x}function ky(i,e){const t=By(i,e);if(!t)return e;const n=rm(t,i);return _s(n,n.next),_s(t,t.next)}function By(i,e){let t=e,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&nr(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),wa(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&zy(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function zy(i,e){return Lt(i.prev,i,e.prev)<0&&Lt(e.next,i,i.next)<0}function Gy(i,e,t,n){let s=i;do s.z===0&&(s.z=yh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hy(s)}function Hy(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function yh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Vy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function nr(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Wy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!jy(i,e)&&(wa(i,e)&&wa(e,i)&&Xy(i,e)&&(Lt(i.prev,i,e.prev)||Lt(i,e.prev,e))||vc(i,e)&&Lt(i.prev,i,i.next)>0&&Lt(e.prev,e,e.next)>0)}function Lt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vc(i,e){return i.x===e.x&&i.y===e.y}function sm(i,e,t,n){const s=bo(Lt(i,e,t)),r=bo(Lt(i,e,n)),a=bo(Lt(t,n,i)),o=bo(Lt(t,n,e));return!!(s!==r&&a!==o||s===0&&go(i,t,e)||r===0&&go(i,n,e)||a===0&&go(t,i,n)||o===0&&go(t,e,n))}function go(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function bo(i){return i>0?1:i<0?-1:0}function jy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wa(i,e){return Lt(i.prev,i,i.next)<0?Lt(i,e,i.next)>=0&&Lt(i,i.prev,e)>=0:Lt(i,e,i.prev)<0||Lt(i,i.next,e)<0}function Xy(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function rm(i,e){const t=new Mh(i.i,i.x,i.y),n=new Mh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wf(i,e,t,n){const s=new Mh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qy(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Ki{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ki.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];jf(e),Xf(n,e);let a=e.length;t.forEach(jf);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Xf(n,t[c]);const o=Ly.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function jf(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Da extends Ze{constructor(e=new Qn([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Yy;let x,_=!1,A,M,S,E;m&&(x=m.getSpacedPoints(h),_=!0,f=!1,A=m.computeFrenetFrames(h,!1),M=new L,S=new L,E=new L),f||(p=0,d=0,g=0,b=0);const w=o.extractPoints(l);let y=w.shape;const C=w.holes;if(!Ki.isClockWise(y)){y=y.reverse();for(let $=0,le=C.length;$<le;$++){const I=C[$];Ki.isClockWise(I)&&(C[$]=I.reverse())}}const F=Ki.triangulateShape(y,C),G=y;for(let $=0,le=C.length;$<le;$++){const I=C[$];y=y.concat(I)}function B($,le,I){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(le,I)}const N=y.length,z=F.length;function U($,le,I){let Ee,me,_e;const xe=$.x-le.x,Ge=$.y-le.y,Me=I.x-$.x,P=I.y-$.y,T=xe*xe+Ge*Ge,K=xe*P-Ge*Me;if(Math.abs(K)>Number.EPSILON){const ce=Math.sqrt(T),ge=Math.sqrt(Me*Me+P*P),fe=le.x-Ge/ce,Oe=le.y+xe/ce,Te=I.x-P/ge,se=I.y+Me/ge,Ue=((Te-fe)*P-(se-Oe)*Me)/(xe*P-Ge*Me);Ee=fe+xe*Ue-$.x,me=Oe+Ge*Ue-$.y;const ie=Ee*Ee+me*me;if(ie<=2)return new re(Ee,me);_e=Math.sqrt(ie/2)}else{let ce=!1;xe>Number.EPSILON?Me>Number.EPSILON&&(ce=!0):xe<-Number.EPSILON?Me<-Number.EPSILON&&(ce=!0):Math.sign(Ge)===Math.sign(P)&&(ce=!0),ce?(Ee=-Ge,me=xe,_e=Math.sqrt(T)):(Ee=xe,me=Ge,_e=Math.sqrt(T/2))}return new re(Ee/_e,me/_e)}const ee=[];for(let $=0,le=G.length,I=le-1,Ee=$+1;$<le;$++,I++,Ee++)I===le&&(I=0),Ee===le&&(Ee=0),ee[$]=U(G[$],G[I],G[Ee]);const he=[];let ne,H=ee.concat();for(let $=0,le=C.length;$<le;$++){const I=C[$];ne=[];for(let Ee=0,me=I.length,_e=me-1,xe=Ee+1;Ee<me;Ee++,_e++,xe++)_e===me&&(_e=0),xe===me&&(xe=0),ne[Ee]=U(I[Ee],I[_e],I[xe]);he.push(ne),H=H.concat(ne)}for(let $=0;$<p;$++){const le=$/p,I=d*Math.cos(le*Math.PI/2),Ee=g*Math.sin(le*Math.PI/2)+b;for(let me=0,_e=G.length;me<_e;me++){const xe=B(G[me],ee[me],Ee);J(xe.x,xe.y,-I)}for(let me=0,_e=C.length;me<_e;me++){const xe=C[me];ne=he[me];for(let Ge=0,Me=xe.length;Ge<Me;Ge++){const P=B(xe[Ge],ne[Ge],Ee);J(P.x,P.y,-I)}}}const Q=g+b;for(let $=0;$<N;$++){const le=f?B(y[$],H[$],Q):y[$];_?(S.copy(A.normals[0]).multiplyScalar(le.x),M.copy(A.binormals[0]).multiplyScalar(le.y),E.copy(x[0]).add(S).add(M),J(E.x,E.y,E.z)):J(le.x,le.y,0)}for(let $=1;$<=h;$++)for(let le=0;le<N;le++){const I=f?B(y[le],H[le],Q):y[le];_?(S.copy(A.normals[$]).multiplyScalar(I.x),M.copy(A.binormals[$]).multiplyScalar(I.y),E.copy(x[$]).add(S).add(M),J(E.x,E.y,E.z)):J(I.x,I.y,u/h*$)}for(let $=p-1;$>=0;$--){const le=$/p,I=d*Math.cos(le*Math.PI/2),Ee=g*Math.sin(le*Math.PI/2)+b;for(let me=0,_e=G.length;me<_e;me++){const xe=B(G[me],ee[me],Ee);J(xe.x,xe.y,u+I)}for(let me=0,_e=C.length;me<_e;me++){const xe=C[me];ne=he[me];for(let Ge=0,Me=xe.length;Ge<Me;Ge++){const P=B(xe[Ge],ne[Ge],Ee);_?J(P.x,P.y+x[h-1].y,x[h-1].x+I):J(P.x,P.y,u+I)}}}j(),te();function j(){const $=s.length/3;if(f){let le=0,I=N*le;for(let Ee=0;Ee<z;Ee++){const me=F[Ee];Z(me[2]+I,me[1]+I,me[0]+I)}le=h+p*2,I=N*le;for(let Ee=0;Ee<z;Ee++){const me=F[Ee];Z(me[0]+I,me[1]+I,me[2]+I)}}else{for(let le=0;le<z;le++){const I=F[le];Z(I[2],I[1],I[0])}for(let le=0;le<z;le++){const I=F[le];Z(I[0]+N*h,I[1]+N*h,I[2]+N*h)}}n.addGroup($,s.length/3-$,0)}function te(){const $=s.length/3;let le=0;Y(G,le),le+=G.length;for(let I=0,Ee=C.length;I<Ee;I++){const me=C[I];Y(me,le),le+=me.length}n.addGroup($,s.length/3-$,1)}function Y($,le){let I=$.length;for(;--I>=0;){const Ee=I;let me=I-1;me<0&&(me=$.length-1);for(let _e=0,xe=h+p*2;_e<xe;_e++){const Ge=N*_e,Me=N*(_e+1),P=le+Ee+Ge,T=le+me+Ge,K=le+me+Me,ce=le+Ee+Me;oe(P,T,K,ce)}}}function J($,le,I){c.push($),c.push(le),c.push(I)}function Z($,le,I){ve($),ve(le),ve(I);const Ee=s.length/3,me=v.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);we(me[0]),we(me[1]),we(me[2])}function oe($,le,I,Ee){ve($),ve(le),ve(Ee),ve(le),ve(I),ve(Ee);const me=s.length/3,_e=v.generateSideWallUV(n,s,me-6,me-3,me-2,me-1);we(_e[0]),we(_e[1]),we(_e[3]),we(_e[1]),we(_e[2]),we(_e[3])}function ve($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function we($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ky(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new xh[s.type]().fromJSON(s)),new Da(n,e.options)}}const Yy={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new re(r,a),new re(o,c),new re(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],b=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new re(a,1-c),new re(l,1-u),new re(f,1-g),new re(b,1-m)]:[new re(o,1-c),new re(h,1-u),new re(d,1-g),new re(p,1-m)]}};function Ky(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class fu extends uu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new fu(e.radius,e.detail)}}class br extends Ze{constructor(e=new Qn([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(a,2));function l(h){const u=s.length/3,f=h.extractPoints(t);let d=f.shape;const g=f.holes;Ki.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const v=g[p];Ki.isClockWise(v)===!0&&(g[p]=v.reverse())}const b=Ki.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const v=g[p];d=d.concat(v)}for(let p=0,m=d.length;p<m;p++){const v=d[p];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let p=0,m=b.length;p<m;p++){const v=b[p],x=v[0]+u,_=v[1]+u,A=v[2]+u;n.push(x,_,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return $y(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new br(n,e.curveSegments)}}function $y(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Vi extends Ze{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new L,f=new L,d=[],g=[],b=[],p=[];for(let m=0;m<=n;m++){const v=[],x=m/n;let _=0;m===0&&a===0?_=.5/t:m===n&&c===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const M=A/t;u.x=-e*Math.cos(s+M*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+M*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),p.push(M+_,1-x),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const x=h[m][v+1],_=h[m][v],A=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&d.push(x,_,M),(m!==n-1||c<Math.PI)&&d.push(_,A,M)}this.setIndex(d),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(b,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Jy extends qt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class xt extends Hn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lp,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jn extends xt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function vo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qy(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function qf(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function am(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class Na{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class eM extends Na{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lu:r=e,o=2*t-n;break;case Iu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lu:a=e,c=2*n-t;break;case Iu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),b=g*g,p=b*g,m=-f*p+2*f*b-f*g,v=(1+f)*p+(-1.5-2*f)*b+(-.5+f)*g+1,x=(-1-d)*p+(1.5+d)*b+.5*g,_=d*p-d*b;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+v*a[l+A]+x*a[c+A]+_*a[u+A];return r}}class tM extends Na{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}}class nM extends Na{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ai{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vo(t,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vo(e.times,Array),values:vo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eM(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ba:t=this.InterpolantFactoryMethodDiscrete;break;case va:t=this.InterpolantFactoryMethodLinear;break;case Ec:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Zy(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{const u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const b=t[u+g];if(b!==t[f+g]||b!==t[d+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=va;class Er extends ai{constructor(e,t,n){super(e,t,n)}}Er.prototype.ValueTypeName="bool";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=ba;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;class om extends ai{}om.prototype.ValueTypeName="color";class vr extends ai{}vr.prototype.ValueTypeName="number";class iM extends Na{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let h=l+o;l!==h;l+=4)mn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class xr extends ai{InterpolantFactoryMethodLinear(e){return new iM(this.times,this.values,this.getValueSize(),e)}}xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;class Tr extends ai{constructor(e,t,n){super(e,t,n)}}Tr.prototype.ValueTypeName="string";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=ba;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;class _r extends ai{}_r.prototype.ValueTypeName="vector";class sM{constructor(e="",t=-1,n=[],s=Tg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(aM(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=Qy(c);c=qf(c,1,h),l=qf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new vr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,b){if(d.length!==0){const p=[],m=[];am(d,p,m,g),p.length!==0&&b.push(new u(f,p,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let b=0;b<f[g].morphTargets.length;b++)d[f[g].morphTargets[b]]=-1;for(const b in d){const p=[],m=[];for(let v=0;v!==f[g].morphTargets.length;++v){const x=f[g];p.push(x.time),m.push(x.morphTarget===b?1:0)}s.push(new vr(".morphTargetInfluence["+b+"]",p,m))}c=d.length*a}else{const d=".bones["+t[u].name+"]";n(_r,d+".position",f,"pos",s),n(xr,d+".quaternion",f,"rot",s),n(_r,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function rM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vr;case"vector":case"vector2":case"vector3":case"vector4":return _r;case"color":return om;case"quaternion":return xr;case"bool":case"boolean":return Er;case"string":return Tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function aM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=rM(i.type);if(i.times===void 0){const t=[],n=[];am(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ji={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class oM{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}}const cM=new oM;class Rr{constructor(e){this.manager=e!==void 0?e:cM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Rr.DEFAULT_MATERIAL_NAME="__DEFAULT";const di={};class lM extends Error{constructor(e,t){super(e),this.response=t}}class cm extends Rr{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ji.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(di[e]!==void 0){di[e].push({onLoad:t,onProgress:n,onError:s});return}di[e]=[],di[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=di[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let b=0;const p=new ReadableStream({start(m){v();function v(){u.read().then(({done:x,value:_})=>{if(x)m.close();else{b+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let M=0,S=h.length;M<S;M++){const E=h[M];E.onProgress&&E.onProgress(A)}m.enqueue(_),v()}},x=>{m.error(x)})}}});return new Response(p)}else throw new lM(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{ji.add(e,l);const h=di[e];delete di[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=di[e];if(h===void 0)throw this.manager.itemError(e),l;delete di[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class hM extends Rr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ji.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=xa("img");function c(){h(),ji.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class uM extends Rr{constructor(e){super(e)}load(e,t,n,s){const r=new zt,a=new hM(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class xc extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class fM extends xc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ol=new Je,Yf=new L,Kf=new L;class du{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nu,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yf),Kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kf),t.updateMatrixWorld(),ol.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ol),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ol)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class dM extends du{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=mr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class pM extends xc{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new dM}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const $f=new Je,jr=new L,cl=new L;class mM extends du{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(jr),cl.copy(n.position),cl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(cl),n.updateMatrixWorld(),s.makeTranslation(-jr.x,-jr.y,-jr.z),$f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($f)}}class gM extends xc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class bM extends du{constructor(){super(new pc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lm extends xc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new bM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ca{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class vM extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class xM extends Rr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ji.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ji.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ji.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ji.add(e,c),r.manager.itemStart(e)}}class _M{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Jf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Jf(){return performance.now()}const pu="\\[\\]\\.:\\/",yM=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",MM="[^"+pu.replace("\\.","")+"]",wM=/((?:WC+[\/:])*)/.source.replace("WC",mu),SM=/(WCOD+)?/.source.replace("WCOD",MM),AM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),EM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),TM=new RegExp("^"+wM+SM+AM+EM+"$"),RM=["material","materials","bones","map"];class CM{constructor(e,t,n){const s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class wt{constructor(e,t,n){this.path=t,this.parsedPath=n||wt.parseTrackName(t),this.node=wt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new wt.Composite(e,t,n):new wt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yM,"")}static parseTrackName(e){const t=TM.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);RM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=wt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}wt.Composite=CM;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Zf=new Je;class PM{constructor(e,t,n=0,s=1/0){this.ray=new Ia(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new tu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zf),this}intersectObject(e,t=!0,n=[]){return wh(e,this,n,t),n.sort(Qf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)wh(e[s],this,n,t);return n.sort(Qf),n}}function Qf(i,e){return i.distance-e.distance}function wh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)wh(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jh);function LM(i,e=45){if(i.length<3)return i;const t=[i[0]];for(let n=1;n<i.length-1;n++){const[s,r,a]=[i[n-1],i[n],i[n+1]],o=Math.hypot(r[0]-s[0],r[1]-s[1]),c=Math.hypot(a[0]-r[0],a[1]-r[1]);if(o<.5||c<.5){t.push(r);continue}const l=[(r[0]-s[0])/o,(r[1]-s[1])/o],h=[(a[0]-r[0])/c,(a[1]-r[1])/c],u=Math.acos(Math.max(-1,Math.min(1,l[0]*h[0]+l[1]*h[1])));if(u<4*Math.PI/180){t.push(r);continue}const f=Math.min(e*Math.tan(u/2),.45*o,.45*c),d=[r[0]-l[0]*f,r[1]-l[1]*f],g=[r[0]+h[0]*f,r[1]+h[1]*f],b=Math.max(3,Math.ceil(u/(6*Math.PI/180)));for(let p=0;p<=b;p++){const m=p/b,v=(1-m)**2,x=2*m*(1-m),_=m*m;t.push([v*d[0]+x*r[0]+_*g[0],v*d[1]+x*r[1]+_*g[1]])}}return t.push(i[i.length-1]),t}function ei(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ze;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=ed(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][f]);const g=ed(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ed(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new rt(a,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const b=h.getComponent(f,g);o.setComponent(f+u,g,b)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function td(i,e){if(e===Rg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===dh||e===Pp){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===dh)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const IM=`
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
`,Xi={slabAngle:{value:0},night:{value:0},snow:{value:0},wet:{value:0}};function bi(i,e,t={}){const n={grass:.95,concrete:.85,asphalt:.9,paint:.7,building:.8,rubber:.9}[i],s=new xt({color:e,roughness:n,metalness:0,...t});return s.onBeforeCompile=r=>{r.uniforms.slabAngle=Xi.slabAngle,r.uniforms.night=Xi.night,r.uniforms.snow=Xi.snow,r.uniforms.wet=Xi.wet,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
${IM}`).replace("#include <color_fragment>",`#include <color_fragment>
${DM(i)}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${i==="building"?NM:""}`)},s.customProgramCacheKey=()=>i+(t.polygonOffset?"o":""),s}function DM(i){const e=`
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
      }`}}const NM=`
  totalEmissiveRadiance += night * (max(bLit, 0.0) * vec3(1.0, 0.787, 0.479) * 0.45 + max(-bLit, 0.0) * vec3(0.71, 0.79, 1.0) * 0.3);`,UM=`
float bays(float s, float L, float bayM){ float bw = L / max(floor(L/bayM), 1.0), c = min(0.8/L, 0.2)*0.5*L/bw;
  return aaPeriodic(s/bw, c, 1.0 - c); }
float litShare(float s, float L, float bayM, float share, float row){ float bw = L / max(floor(L/bayM), 1.0);
  return mix(share, step(1.0 - share, h21(vec2(floor(s/bw) + 37.0*row, L*0.37 + vBaseY))), clamp(2.0 - 5.0*fwidth(s/bw), 0.0, 1.0)); }
`;function hm(){const i=bi("building",16777215,{vertexColors:!0}),e=i.onBeforeCompile;return i.onBeforeCompile=(t,n)=>{e(t,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 bldA; attribute vec3 bldW; varying float vBaseY; varying float vTopY; varying float vKind; varying float vPlain; varying vec3 vWall;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBaseY = bldA.x; vTopY = bldA.y; vKind = bldA.z; vPlain = bldA.w; vWall = bldW;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vBaseY; varying float vTopY; varying float vKind; varying float vPlain; varying vec3 vWall; float bGlass, bLit, bMetal;`).replace("void main() {",UM+`
void main() {`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(roughnessFactor, 0.5, bMetal), 0.22, bGlass);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = mix(mix(metalnessFactor, 0.35, bMetal), 0.0, bGlass);`)},i.customProgramCacheKey=()=>"building6",i}function ti(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.8)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new si(i);return n.colorSpace=dt,n}const ss=(i,e,t)=>Math.min(Math.max((i-e)/(t-e),0),1);function FM(i){const[e,t,n]=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit"}).format(i).split("-").map(Number);return Math.round((Date.UTC(e,t-1,n)-Date.UTC(e,0,1))/864e5)}function OM(i){const e=FM(i),t=ss(e,115,140)*(1-ss(e,285,305)),n=ss(e,265,285),s=ss(e,110,135)*(1-ss(e,278,319)),r=ss(e,115,135)*(1-ss(e,145,170));return{leaf:t,autumn:n,grass:s,fresh:r}}const ec=new URLSearchParams(location.search),nd=OM(ec.get("season")?new Date(`${ec.get("season")}T12:00:00-06:00`):new Date),kM=ec.get("snow")!=null?Number(ec.get("snow")):void 0;function BM(i){const e=i.paths;i.footpaths=e.filter(t=>!t.rgb).map(t=>({w:t.w,pts:t.pts})),i.paths=e.filter(t=>!!t.rgb)}function zM(i){const e=new Float32Array(i,0,2),t=e[0],n=e[1];return{r:new Float32Array(i,8,t),naz:n,dm:new Int16Array(i,8+4*t,t*n)}}function GM(i,e,t){const n=Math.hypot(e,t),s=i.r,r=s.length;let a=0,o=0;if(n>=s[r-1])a=r-2,o=1;else if(n>s[0]){let d=0,g=r-1;for(;g-d>1;){const b=d+g>>1;s[b]<=n?d=b:g=b}a=d,o=(n-s[d])/(s[d+1]-s[d])}const c=(Math.atan2(e,t)/(2*Math.PI)+1)%1*i.naz,l=Math.floor(c)%i.naz,h=(l+1)%i.naz,u=c-Math.floor(c),f=(d,g)=>i.dm[d*i.naz+g]/10;return(f(a,l)*(1-u)+f(a,h)*u)*(1-o)+(f(a+1,l)*(1-u)+f(a+1,h)*u)*o}const Go=i=>i*i/(2*6371e3)*.87;function At(i,e,t){const n=i.ground,s=(e-n.x0)/n.cell,r=(t-n.y0)/n.cell,a=i.far?GM(i.far,e,t):0;if(s<0||r<0||s>=n.w-1||r>=n.h-1)return a;const o=Math.floor(s),c=Math.floor(r),l=s-o,h=r-c,u=(g,b)=>n.dm[b*n.w+g]/10,f=(u(o,c)*(1-l)+u(o+1,c)*l)*(1-h)+(u(o,c+1)*(1-l)+u(o+1,c+1)*l)*h,d=Math.min(s,r,n.w-1-s,n.h-1-r)/5;return d>=1?f:a+(f-a)*d*d*(3-2*d)}const Ho=-.9,rs={apron:-.7,taxi:-.6,road:-.5,paint:-.4};function xo(i,e){if(i.renderOrder=e,e>Ho)for(const t of[].concat(i.material??[]))t.depthTest=!1;return i}function HM(i){if(i.graded)return;i.graded=!0;const e=i.ground,t=e.dm.slice(),n=(h,u)=>t[u*e.w+h]/10,s=(h,u)=>{const f=Math.min(Math.max((h-e.x0)/e.cell,0),e.w-1.001),d=Math.min(Math.max((u-e.y0)/e.cell,0),e.h-1.001),g=Math.floor(f),b=Math.floor(d),p=f-g,m=d-b;return(n(g,b)*(1-p)+n(g+1,b)*p)*(1-m)+(n(g,b+1)*(1-p)+n(g+1,b+1)*p)*m},r=new Float64Array(e.w*e.h).fill(1/0),a=new Float64Array(e.w*e.h),o=new Float64Array(e.w*e.h),c=12,l=12;for(const h of[...i.roads,...i.routes]){const u=dm(h.pts,3),f=u.map(([x,_])=>s(x,_)),d=[0];for(let x=1;x<u.length;x++)d.push(d[x-1]+Math.hypot(u[x][0]-u[x-1][0],u[x][1]-u[x-1][1]));const g=f.map((x,_)=>{let A=0,M=0;for(let S=_;S>=0&&d[_]-d[S]<=l;S--)A+=f[S],M++;for(let S=_+1;S<u.length&&d[S]-d[_]<=l;S++)A+=f[S],M++;return A/M}),b=um(h)/2+e.cell,p=b+c,m=u.map(([x,_],A)=>{const M=u[Math.max(0,A-1)],S=u[Math.min(u.length-1,A+1)],E=Math.hypot(S[0]-M[0],S[1]-M[1])||1,w=-(S[1]-M[1])/E*(b+c/2),y=(S[0]-M[0])/E*(b+c/2),C=Math.max(0,Math.min(1,((s(x+w,_+y)+s(x-w,_-y))/2-g[A]-1.5)/1.5));return C*C*(3-2*C)}),v=m.map((x,_)=>{let A=0;for(let M=0;M<u.length;M++)Math.abs(d[M]-d[_])<=l&&(A=Math.max(A,m[M]));return A});for(let x=1;x<u.length;x++){const[_,A]=u[x-1],[M,S]=u[x],E=M-_,w=S-A,y=E*E+w*w||1,C=Math.max(0,Math.floor((Math.min(_,M)-p-e.x0)/e.cell)),D=Math.min(e.w-1,Math.ceil((Math.max(_,M)+p-e.x0)/e.cell)),F=Math.max(0,Math.floor((Math.min(A,S)-p-e.y0)/e.cell)),G=Math.min(e.h-1,Math.ceil((Math.max(A,S)+p-e.y0)/e.cell));for(let B=F;B<=G;B++)for(let N=C;N<=D;N++){const z=e.x0+N*e.cell,U=e.y0+B*e.cell,ee=Math.max(0,Math.min(1,((z-_)*E+(U-A)*w)/y)),he=Math.hypot(z-_-E*ee,U-A-w*ee),ne=B*e.w+N;he>=p||he-b>=r[ne]||(r[ne]=he-b,a[ne]=g[x-1]+(g[x]-g[x-1])*ee,o[ne]=v[x-1]+(v[x]-v[x-1])*ee)}}}for(let h=0;h<e.dm.length;h++)if(r[h]<c&&o[h]>0){const u=Math.max(0,r[h])/c,f=u*u*(3-2*u);e.dm[h]=t[h]-o[h]*Math.max(0,t[h]-(a[h]*(1-f)+t[h]/10*f)*10)}}const Sh=(i,e,t,n=0)=>new L(e,At(i,e,t)+n,-t);function vi(i,e,t,n,s=0,r=6){const a=[],o=[],c=[],l=dm(e,r);for(let u=0;u<l.length;u++){const f=l[Math.max(0,u-1)],d=l[Math.min(l.length-1,u+1)];let g=d[0]-f[0],b=d[1]-f[1];const p=Math.hypot(g,b)||1;g/=p,b/=p;let m=1;if(u>0&&u<l.length-1){const M=l[u][0]-f[0],S=l[u][1]-f[1],E=d[0]-l[u][0],w=d[1]-l[u][1],y=Math.hypot(M,S)||1,C=Math.hypot(E,w)||1,D=Math.acos(Math.max(-1,Math.min(1,(M*E+S*w)/y/C)))/2;m=Math.min(2,1/Math.max(Math.cos(D),.5))}const[v,x]=l[u],_=-b*s,A=g*s;for(const M of[1,-1]){const S=Sh(i,v+_-b*t/2*m*M,x+A+g*t/2*m*M,n);a.push(S.x,S.y,S.z),c.push(t/2*M,t)}if(u>0){const M=u*2;o.push(M-2,M-1,M,M-1,M+1,M)}}const h=new Ze;return h.setAttribute("position",new We(a,3)),h.setIndex(o),h.computeVertexNormals(),h.setAttribute("across",new We(c,2)),h}const um=i=>i.w??(i.oneway?3.5*Math.max(1,i.lanes):3.5*Math.max(2,i.lanes))+1;function VM(i){const n=Math.cos(3*Math.PI/180),s=Math.cos(6*Math.PI/180),r=64,a=[],o=new Map;for(const v of i.buildings){if(v.kind!=="terminal")continue;const x=v.ring,_=x.length;let A=0;for(let M=0;M<_;M++)A+=x[M][0]*x[(M+1)%_][1]-x[(M+1)%_][0]*x[M][1];o.set(v,{at:new Array(_).fill(0),to:new Array(_).fill(0),run:new Array(_).fill(0),foot:x.map(([M,S])=>At(i,M,S))});for(let M=0;M<_;M++){const S=A<0,E=S?x[(M+1)%_]:x[M],w=S?x[M]:x[(M+1)%_],y=Math.hypot(w[0]-E[0],w[1]-E[1]);y>.2&&a.push({b:v,i:M,a:E,c:w,u:[(w[0]-E[0])/y,(w[1]-E[1])/y],len:y,flip:S})}}const c=(v,x)=>v[0]*x[0]+v[1]*x[1],l=(v,x)=>[v[0]-x[0],v[1]-x[1]],h=v=>{const x=Math.max(1.5,.5),_=[];for(let A=Math.floor((Math.min(v.a[0],v.c[0])-x)/r);A<=Math.floor((Math.max(v.a[0],v.c[0])+x)/r);A++)for(let M=Math.floor((Math.min(v.a[1],v.c[1])-x)/r);M<=Math.floor((Math.max(v.a[1],v.c[1])+x)/r);M++)_.push(A+","+M);return _},u=new Map;a.forEach((v,x)=>{for(const _ of h(v)){const A=u.get(_);A?A.push(x):u.set(_,[x])}});const f=(v,x)=>{const _=[-v.u[1],v.u[0]];if(c(v.u,x.u)<=n||Math.abs(c(l(x.a,v.a),_))>=1.5||Math.abs(c(l(x.c,v.a),_))>=1.5)return null;const A=Math.max(c(l(x.a,v.a),v.u),0),M=Math.min(c(l(x.c,v.a),v.u),v.len);return M>A-.5?[v.a[0]+v.u[0]*(A+M)/2,v.a[1]+v.u[1]*(A+M)/2]:null},d=[],g=new Array(a.length).fill(-1),b=(v,x)=>{const _=d[g[v]];return _.from+c(l(x,_.at),_.u)},p=[],m=v=>{const x=[v];for(;x.length;){const _=x.pop();for(const A of h(a[_]))for(const M of u.get(A)??[]){if(g[M]>=0)continue;const S=f(a[_],a[M])??f(a[M],a[_]);S&&(c(a[M].u,d[g[_]].u)>s?(g[M]=g[_],x.push(M)):p.push([M,_,S]))}}};for(const v of a.map((x,_)=>_).sort((x,_)=>a[_].len-a[x].len))if(!(g[v]>=0))for(d.push({from:0,at:[0,0],u:a[v].u}),g[v]=d.length-1,m(v);p.length;){const[x,_,A]=p.shift();g[x]>=0||(d.push({from:b(_,A),at:A,u:a[x].u}),g[x]=d.length-1,m(x))}return a.forEach((v,x)=>{const _=o.get(v.b),A=b(x,v.a),M=b(x,v.c);_.at[v.i]=v.flip?M:A,_.to[v.i]=v.flip?A:M,_.run[v.i]=g[x]}),o}function WM(i,e,t,n,s=-1,r){let a=0;for(let A=0;A<i.length;A++){const[M,S]=i[A],[E,w]=i[(A+1)%i.length];a+=M*w-E*S}const o=a>0,c=[],l=[];for(let A=0;A<i.length;A++){const[M,S]=i[A],[E,w]=i[(A+1)%i.length],y=Math.hypot(E-M,w-S);if(y<.01)continue;const C=(w-S)/y*(o?1:-1),D=-(E-M)/y*(o?1:-1);if(n((M+E)/2+C*.3,(S+w)/2+D*.3,i[A],i[(A+1)%i.length]))continue;const F=[M,e,-S],G=[E,e,-w],B=[E,e+t,-w],N=[M,e+t,-S];o?c.push(...F,...G,...B,...F,...B,...N):c.push(...F,...B,...G,...F,...N,...B);const z=A===s?1:0;if(r){const U=(A+1)%i.length,ee=[r.at[A],r.foot[A],r.run[A]],he=[r.to[A],r.foot[U],r.run[A]];for(const ne of o?[ee,he,he,ee,he,ee]:[ee,he,he,ee,ee,he])l.push(...ne)}else for(const U of o?[0,y,y,0,y,0]:[0,y,y,0,0,y])l.push(U,y,z)}const h=new br(new Qn(i.map(([A,M])=>new re(A,M)))).rotateX(-Math.PI/2).translate(0,e+t,0),u=(h.index?h.toNonIndexed():h).getAttribute("position");let f=0,d=0;for(let A=0;A<i.length;A++){const[M,S]=i[A],[E,w]=i[(A+1)%i.length],y=Math.hypot(E-M,w-S);y>d&&(d=y,f=A)}const[g,b]=i[f],[p,m]=i[(f+1)%i.length],v=Math.atan2(m-b,p-g),x=-Math.sin(v)*g+Math.cos(v)*b;for(let A=0;A<u.count;A++)c.push(u.getX(A),u.getY(A),u.getZ(A)),l.push(v,x,-1);const _=new Ze;return _.setAttribute("position",new We(c,3)),_.computeVertexNormals(),_.setAttribute("bldW",new We(l,3)),_}const jM=i=>i.rgb[0]>.8&&i.rgb[2]<.4,fm=23;function XM(i,e){const t=(i.index?i.toNonIndexed():i).getAttribute("position"),n=[],s=[];for(let a=0;a<t.count;a+=3)s.push([0,1,2].flatMap(o=>[t.getX(a+o),t.getY(a+o),t.getZ(a+o)]));for(;s.length;){const a=s.pop(),o=[a.slice(0,3),a.slice(3,6),a.slice(6,9)],c=[0,1,2].map(g=>Math.hypot(o[g][0]-o[(g+1)%3][0],o[g][2]-o[(g+1)%3][2])),l=c.indexOf(Math.max(...c));if(c[l]<=e){n.push(...a);continue}const h=o[l],u=o[(l+1)%3],f=o[(l+2)%3],d=[(h[0]+u[0])/2,(h[1]+u[1])/2,(h[2]+u[2])/2];s.push([...h,...d,...f],[...d,...u,...f])}const r=new Ze;return r.setAttribute("position",new We(n,3)),r}function qM(i,e){const t=[];for(const r of i.runways)t.push([r.pts[0][0],r.pts[0][1],r.pts[1][0],r.pts[1][1],r.w/2+e]);for(const r of i.paths)if(r.rgb[0]<.8)for(let a=1;a<r.pts.length;a++)t.push([r.pts[a-1][0],r.pts[a-1][1],r.pts[a][0],r.pts[a][1],r.w/2+e]);for(const r of i.paths)if(jM(r))for(let a=1;a<r.pts.length;a++)t.push([r.pts[a-1][0],r.pts[a-1][1],r.pts[a][0],r.pts[a][1],fm/2+e]);const n=i.areas.filter(r=>!(r.rgb[1]-r.rgb[0]>.03)).map(r=>r.ring),s=(r,a,o)=>{let c=!1;for(let l=0,h=o.length-1;l<o.length;h=l++)o[l][1]>a!=o[h][1]>a&&r<(o[h][0]-o[l][0])*(a-o[l][1])/(o[h][1]-o[l][1])+o[l][0]&&(c=!c);return c};return(r,a)=>{for(const[o,c,l,h,u]of t){const f=l-o,d=h-c,g=f*f+d*d||1,b=Math.max(0,Math.min(1,((r-o)*f+(a-c)*d)/g));if(Math.hypot(r-o-f*b,a-c-d*b)<u)return!0}return n.some(o=>s(r,a,o))}}function dm(i,e){const t=[i[0]];for(let n=1;n<i.length;n++){const[s,r]=i[n-1],[a,o]=i[n],c=Math.max(1,Math.ceil(Math.hypot(a-s,o-r)/e));for(let l=1;l<=c;l++)t.push([s+(a-s)*l/c,r+(o-r)*l/c])}return t}function js(i,e,t,n,s,r,a,o){const c=Math.hypot(t[0]-e[0],t[1]-e[1]),l=(t[0]-e[0])/c,h=(t[1]-e[1])/c,u=f=>[e[0]+l*f-h*s,e[1]+h*f+l*s];return vi(i,[u(n),u(n+r)],a,o)}const Kn=i=>i.length?ei(i.map(e=>e.index?e.toNonIndexed():e)):new Ze;function YM(i){HM(i);const e=new Et,t=[],n=[],s=[],r=new Ae(.53,.45,.3).lerp(new Ae(.36,.42,.25),nd.grass);bi("grass",r);const a=bi("grass",r,{polygonOffset:!0,polygonOffsetFactor:6,polygonOffsetUnits:6}),o=bi("concrete",new Ae(.66,.66,.63),{roughness:.62}),c=bi("asphalt",new Ae(.2,.2,.21)),l=bi("paint",new Ae(.9,.7,.15),{polygonOffset:!0,polygonOffsetFactor:-2}),h=bi("paint",new Ae(.93,.93,.9),{polygonOffset:!0,polygonOffsetFactor:-2}),u=[...i.runways].sort((O,pe)=>Math.hypot(pe.pts[1][0]-pe.pts[0][0],pe.pts[1][1]-pe.pts[0][1])-Math.hypot(O.pts[1][0]-O.pts[0][0],O.pts[1][1]-O.pts[0][1]))[0];u&&(Xi.slabAngle.value=Math.atan2(u.pts[1][1]-u.pts[0][1],u.pts[1][0]-u.pts[0][0]));const f=i.ground,d=f.cell,g=f.x0+d,b=f.x0+(f.w-1)*f.cell-d,p=f.y0+d,m=f.y0+(f.h-1)*f.cell-d;let v;if(i.far){const O=i.far,pe=[...O.r,4e4],ye=[],ze=[],Be=[];pe.forEach((Ye,R)=>{for(let k=0;k<O.naz;k++){const W=k/O.naz*2*Math.PI,q=Ye*Math.sin(W),V=Ye*Math.cos(W),ue=q>g&&q<b&&V>p&&V<m;Be.push(ue);const be=(R<O.r.length?O.dm[R*O.naz+k]/10:O.dm[(O.r.length-1)*O.naz+k]/10)-Go(Ye)-(ue?1:.05);ye.push(q,be,-V)}});for(let Ye=0;Ye+1<pe.length;Ye++)for(let R=0;R<O.naz;R++){const k=Ye*O.naz+R,W=Ye*O.naz+(R+1)%O.naz,q=k+O.naz,V=W+O.naz;Be[k]&&Be[W]&&Be[q]||ze.push(k,W,q),Be[W]&&Be[q]&&Be[V]||ze.push(W,V,q)}const Ke=new Ze;Ke.setAttribute("position",new We(ye,3)),Ke.setIndex(ze),Ke.computeVertexNormals(),v=new $e(Ke,a)}else{const O=new Qn;O.absarc(0,0,4e4,0,Math.PI*2,!1),O.holes.push(new _h([new re(g,p),new re(g,m),new re(b,m),new re(b,p)])),v=new $e(new br(O,64).rotateX(-Math.PI/2),a),v.position.y=-.3}v.receiveShadow=!0,e.add(xo(v,Ho));const x=i.ground,_=new ni((x.w-1)*x.cell,(x.h-1)*x.cell,x.w-1,x.h-1);_.rotateX(-Math.PI/2);const A=_.attributes.position,M=qM(i,x.cell);for(let O=0;O<A.count;O++){const pe=A.getX(O)+x.x0+(x.w-1)*x.cell/2,ye=A.getZ(O)-x.y0-(x.h-1)*x.cell/2;A.setXYZ(O,pe,At(i,pe,-ye)-(M(pe,-ye)?.6:.05),ye)}_.computeVertexNormals();const S=new $e(_,a);S.receiveShadow=!0,e.add(xo(S,Ho));const E=[],w=[];for(const O of i.areas){const pe=new br(new Qn(O.ring.map(([Ke,Ye])=>new re(Ke,Ye)))).rotateX(-Math.PI/2),ye=XM(pe,O.rgb[1]-O.rgb[0]>.03?16:8),ze=ye.attributes.position,Be=O.rgb[1]-O.rgb[0]>.03;for(let Ke=0;Ke<ze.count;Ke++)ze.setY(Ke,At(i,ze.getX(Ke),-ze.getZ(Ke))+(Be?.01:.08));ye.computeVertexNormals(),(O.rgb[1]-O.rgb[0]>.03?w:E).push(ye)}const y=bi("grass",r,{polygonOffset:!0,polygonOffsetFactor:3,polygonOffsetUnits:3});for(const[O,pe]of[[E,o],[w,y]]){const ye=new $e(Kn(O),pe);if(ye.receiveShadow=!0,e.add(xo(ye,pe===o?rs.apron:Ho)),pe===o){const ze=ye.geometry.getAttribute("normal");for(let Be=0;Be<ze.count;Be++)ze.setXYZ(Be,0,1,0)}}const C=[],D=[],F=[],G=[];for(const O of i.paths){const pe=O.rgb[0]>.8&&O.rgb[2]<.4,ye=O.rgb[0]>.9&&O.rgb[2]>.8,ze=ye?O.pts:LM(O.pts);pe?(D.push(vi(i,ze,Math.max(.3,O.w),.12)),C.push(vi(i,ze,fm,.055))):ye?F.push(vi(i,ze,Math.max(.3,O.w),.12)):(C.push(vi(i,O.pts,O.w,.06)),C.push(vi(i,ze,O.w,.06)))}const B=[];for(const O of[...i.roads,...i.routes])(O.traced?B:G).push(vi(i,O.pts,um(O),.3,0,3));for(const O of i.footpaths??[])O.pts.some(([pe,ye])=>Math.hypot(pe,ye)<250)&&G.push(vi(i,O.pts,O.w,.3,0,3));const N=[],z=[];for(const O of i.runways){const[pe,ye]=O.pts,ze=Math.hypot(ye[0]-pe[0],ye[1]-pe[1]),Be=O.w;N.push(vi(i,O.pts,Be,.1));for(const Ke of[[pe,ye],[ye,pe]]){const[Ye,R]=Ke;z.push(js(i,Ye,R,250,0,700,Be*.45,.11));for(let k=0;k<8;k++)for(const W of[1,-1])F.push(js(i,Ye,R,6,W*(3+k*3.4),45,1.8,.13));for(const k of[1,-1])F.push(js(i,Ye,R,400,k*9.5,50,9,.13));for(const k of[150,300,550,700])for(const W of[1,-1])for(let q=0;q<(k<400?3:2);q++)F.push(js(i,Ye,R,k,W*(6+q*2.6),22.5,1.8,.13))}for(const Ke of[1,-1])F.push(js(i,pe,ye,0,Ke*(Be/2-1.5),ze,.9,.13));for(let Ke=70;Ke<ze-70;Ke+=60)F.push(js(i,pe,ye,Ke,0,36,.9,.13))}const U=(O,pe,ye)=>{const ze=new $e(Kn(O),pe);return ze.receiveShadow=!0,e.add(ye==null?ze:xo(ze,ye)),ze},ee=O=>{const pe=O.geometry.getAttribute("normal");for(let ye=0;ye<pe.count;ye++)pe.setXYZ(ye,0,1,0);pe.needsUpdate=!0};ee(U(C,o,rs.taxi)),ee(U(N,o,rs.taxi)),U(G,c,rs.road),B.length&&U(B,o,rs.road),U(D,l,rs.paint),U(F,h,rs.paint),U(z,bi("rubber",new Ae(.12,.12,.12),{transparent:!0,opacity:.7,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));const he={terminal:1,hangar:2,garage:3,office:4,firehouse:5,canopy:6},ne={1:[.8,.81,.83],2:[.78,.79,.8],3:[.67,.67,.65],4:[.77,.75,.71],5:[.32,.32,.31],6:[.75,.76,.78]},H=[[.78,.77,.74],[.7,.72,.74],[.82,.8,.75],[.64,.66,.68]],Q=[],j=[],te=i.buildings.map(O=>[Math.min(...O.ring.map(pe=>pe[0])),Math.max(...O.ring.map(pe=>pe[0])),Math.min(...O.ring.map(pe=>pe[1])),Math.max(...O.ring.map(pe=>pe[1]))]),Y=(O,pe,ye)=>i.buildings.some((ze,Be)=>{if(ze===ye||ze.h<ye.h-.3)return!1;const[Ke,Ye,R,k]=te[Be];if(O<Ke||O>Ye||pe<R||pe>k)return!1;let W=!1;const q=ze.ring;for(let V=0,ue=q.length-1;V<q.length;ue=V++)q[V][1]>pe!=q[ue][1]>pe&&O<(q[ue][0]-q[V][0])*(pe-q[V][1])/(q[ue][1]-q[V][1])+q[V][0]&&(W=!W);return W}),J=i.buildings.flatMap((O,pe)=>O.ring.map((ye,ze)=>({a:ye,b:O.ring[(ze+1)%O.ring.length],h:O.h,bi:pe}))),Z=new Map(i.buildings.map((O,pe)=>[O,pe])),oe=(O,pe,ye)=>{const ze=Z.get(ye),Be=Math.hypot(pe[0]-O[0],pe[1]-O[1]);if(Be<.5)return!1;const Ke=(pe[0]-O[0])/Be,Ye=(pe[1]-O[1])/Be,R=(O[0]+pe[0])/2,k=(O[1]+pe[1])/2;return J.some(W=>{if(W.bi===ze||W.h<ye.h||W.h===ye.h&&W.bi>ze)return!1;const q=Math.hypot(W.b[0]-W.a[0],W.b[1]-W.a[1]);if(q<.5)return!1;const V=(W.b[0]-W.a[0])/q,ue=(W.b[1]-W.a[1])/q;if(Math.abs(Ke*ue-Ye*V)>.03)return!1;const be=(R-W.a[0])*V+(k-W.a[1])*ue;return Math.abs(-(R-W.a[0])*ue+(k-W.a[1])*V)<.3&&be>-.5&&be<q+.5})},ve=VM(i);i.buildings.forEach(O=>{const pe=he[O.kind??""]??0,ye=Math.min(...O.ring.map(([ue,be])=>At(i,ue,be))),[ze,Be]=O.ring.reduce((ue,be)=>[ue[0]+be[0]/O.ring.length,ue[1]+be[1]/O.ring.length],[0,0]),Ke=ar(Math.abs(Math.round(ze*7+Be*13))+11),Ye=pe?ne[pe]:H[Math.floor(Ke()*H.length)],R=1+(Ke()*2-1)*.04,k=new Ae().setRGB(Ye[0]*R,Ye[1]*R,Ye[2]*R,dt);let W=-1;if(pe===2||pe===5){let ue=0;for(let ct=0;ct<O.ring.length;ct++){const[ht,Wt]=O.ring[ct],[mt,Ve]=O.ring[(ct+1)%O.ring.length],un=Math.hypot(mt-ht,Ve-Wt),gt=(ht+mt)/2,nn=(Wt+Ve)/2,oi=Math.hypot(gt,nn);if(un<.2||oi===0)continue;let jt=(Ve-Wt)/un,qn=-(mt-ht)/un;(gt-ze)*jt+(nn-Be)*qn<0&&(jt=-jt,qn=-qn);const St=un*Math.max(-(jt*gt+qn*nn)/oi,0);St>ue&&(ue=St,W=ct)}const[be,De]=O.ring[W]??[0,0],[Fe,je]=O.ring[(W+1)%O.ring.length]??[0,0],Xe=Math.hypot(Fe-be,je-De);let ke=(je-De)/Xe,at=-(Fe-be)/Xe;if(((be+Fe)/2-ze)*ke+((De+je)/2-Be)*at<0&&(ke=-ke,at=-at),pe===2&&W>=0&&Xe>25)for(let ct=0;ct<=Math.floor(.8*Xe/12);ct++){const ht=.1+Math.min(ct*12,.8*Xe)/Xe;j.push(be+(Fe-be)*ht+ke*.5,ye+O.h*.72,-(De+(je-De)*ht+at*.5))}}const q=new Qn(O.ring.map(([ue,be])=>new re(ue,be))),V=[];if(pe===6){V.push(new Da(q,{depth:.4,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,ye+O.h-.4,0));for(const[ue,be]of O.ring)V.push(new pn(.3,O.h-.4,.3).translate(ue,ye+(O.h-.4)/2,-be))}else V.push(WM(O.ring,ye,O.h,(ue,be,De,Fe)=>Y(ue,be,O)||oe(De,Fe,O),W,ve.get(O)));for(const ue of V){const be=ue.index?ue.toNonIndexed():ue,De=be.attributes.position.count,Fe=[],je=[];for(let Xe=0;Xe<De;Xe++)Fe.push(k.r,k.g,k.b),je.push(ye,ye+O.h,pe,O.plain?1:0);be.setAttribute("color",new We(Fe,3)),be.setAttribute("bldA",new We(je,4)),be.getAttribute("bldW")||be.setAttribute("bldW",new We(new Array(De*3).fill(0),3)),be.deleteAttribute("uv"),Q.push(be)}});const we=new $e(Kn(Q),hm());we.castShadow=we.receiveShadow=!0,e.add(we),n.push(we);const $=[],le=[];for(const O of i.bridges??[]){for(let W=1;W<O.pts.length;W++){const[q,V]=O.pts[W-1],[ue,be]=O.pts[W],De=Math.hypot(ue-q,be-V);if(De<.5)continue;const Fe=Math.atan2(be-V,ue-q),je=(q+ue)/2,Xe=(V+be)/2,ke=At(i,je,Xe);$.push(new pn(De,2.9,2.8).rotateY(Fe).translate(je,ke+3.6+1.45,-Xe)),le.push(new pn(De*.96,.9,3).rotateY(Fe).translate(je,ke+3.6+1.7,-Xe))}const[pe,ye]=O.pts[O.pts.length-1],[ze,Be]=O.pts[Math.max(0,O.pts.length-2)],Ke=Math.hypot(pe-ze,ye-Be)||1,Ye=pe-(pe-ze)/Ke*5,R=ye-(ye-Be)/Ke*5,k=At(i,Ye,R);$.push(new pn(.9,3.6,.9).translate(Ye,k+1.8,-R))}const I=new xt({color:new Ae().setRGB(.62,.64,.66,dt),roughness:.55,metalness:.3}),Ee=new $e(Kn($),I);Ee.castShadow=Ee.receiveShadow=!0,e.add(Ee),n.push(Ee);const me=new xt({color:new Ae().setRGB(.3,.34,.4,dt),roughness:.08,metalness:0,emissive:new Ae(1,.85,.6),emissiveIntensity:0});me.userData.nightGlow=.35,e.add(new $e(Kn(le),me)),s.push(me);for(const O of i.barriers??[]){const pe=new $e(KM(i,O.pts,O.h),new xt({color:10132896,metalness:.6,roughness:.5,alphaMap:$M(),transparent:!0,side:en,depthWrite:!1}));pe.name="fence",e.add(pe)}const _e=nd,xe=1-_e.leaf,Ge=[.72,.5,.25].map(O=>new xt({vertexColors:!0,roughness:.95,alphaHash:xe>.02,opacity:1-O*xe})),Me=new xt({vertexColors:!0,roughness:.95}),P=new xt({vertexColors:!0,roughness:.95}),T=[[.85,.62,.12],[.86,.42,.1],[.72,.2,.1],[.55,.38,.16],[.78,.7,.2]],K=[.24,.2,.17],ce=600,ge=O=>Math.hypot(O.x,O.y)<90?0:Math.hypot(O.x,O.y)<ce?1:2,fe=O=>i.trees[O].conifer===!0,Oe=[0,1,2].map(O=>{const pe=O<2?2:0;return{wood:ZM(pe),crown:QM(pe),spruce:e1(pe)}}),Te=[0,1,2].map(O=>({wood:0,spruce:0,n:0})),se=O=>!!i.farTrees&&ge(O)===2;i.trees.forEach((O,pe)=>{if(se(O))return;const ye=Te[ge(O)];fe(pe)?ye.spruce++:ye.wood++});const Ue=[0,1,2].map(O=>({wood:new Jn(Oe[O].wood,Me,Math.max(1,Te[O].wood)),crown:new Jn(Oe[O].crown,Ge[O],Math.max(1,Te[O].wood)),spruce:new Jn(Oe[O].spruce,P,Math.max(1,Te[O].spruce)),iw:0,is:0})),ie=new Je,Se=new mn,Le=new Ae,He=ar(7),Re=new Ae,it=new Ae,Qe=new Ae(...K);i.trees.forEach((O,pe)=>{if(se(O))return;const ye=At(i,O.x,O.y)-Go(Math.hypot(O.x,O.y)),ze=O.h/10,Be=Ue[ge(O)];Se.setFromAxisAngle(new L(0,1,0),He()*Math.PI*2);const Ke=He(),Ye=He(),R=He();if(fe(pe)){ie.compose(new L(O.x,ye,-O.y),Se,new L(ze*.9,ze,ze*.9)),Le.setRGB(.85+.25*Ke,.9+.2*Ye,.85+.2*Ke),Be.spruce.setMatrixAt(Be.is,ie),Be.spruce.setColorAt(Be.is++,Le);return}ie.compose(new L(O.x,ye,-O.y),Se,new L(ze*(O.crownM/O.h)*1.6,ze,ze*(O.crownM/O.h)*1.6)),Re.setRGB((.28+.06*Ke)*(1+.25*_e.fresh),(.42+.08*Ye)*(1+.3*_e.fresh),.17+.05*Ke);const k=T[Math.floor(R*T.length)];it.setRGB(k[0]*(.85+.3*Ke),k[1]*(.85+.3*Ye),k[2]),Le.copy(Re).lerp(it,_e.autumn*(.7+.3*Ye)).lerp(Qe,xe),Be.crown.setMatrixAt(Be.iw,ie),Be.crown.setColorAt(Be.iw,Le),Le.setRGB(.9+.2*Ke,.9+.2*Ke,.9+.2*Ke),Be.wood.setMatrixAt(Be.iw,ie),Be.wood.setColorAt(Be.iw++,Le)});const pt=new Et;if(Ue.forEach((O,pe)=>{O.wood.count=O.crown.count=O.iw,O.spruce.count=O.is;for(const ye of[O.wood,O.crown,O.spruce])ye.receiveShadow=!0,ye.castShadow=pe<2&&!(ye===O.crown&&xe>.5),ye.userData.minorCaster=ye.castShadow,(pe===0?pt:e).add(ye),ye.castShadow&&n.push(ye)}),e.add(pt),i.farTrees?.length){const O=[_o(11),_o(23),_o(37),_o(53)],pe=new ni(1,1).translate(0,.5,0),ye=pe.attributes.normal;for(let Ye=0;Ye<ye.count;Ye++)ye.setXYZ(Ye,0,.6,.8);const ze=O.map(Ye=>new xt({map:Ye,vertexColors:!1,roughness:1,side:en,alphaTest:xe>.02?0:.5,alphaHash:xe>.02,transparent:!1,opacity:1-.25*xe})),Be=36,Ke=Array.from({length:Be},()=>[[],[],[],[]]);i.farTrees.forEach((Ye,R)=>{const k=Math.floor((Math.atan2(Ye[0],Ye[1])/(2*Math.PI)+1)%1*Be)%Be;Ke[k][R%4].push(Ye)}),Ke.forEach((Ye,R)=>Ye.forEach((k,W)=>{if(!k.length)return;const q=new Jn(pe,ze[W],k.length),V=ar(31+W+4*R);k.forEach(([ue,be,De,Fe],je)=>{const Xe=V(),ke=V(),at=V(),ct=At(i,ue,be)-Go(Math.hypot(ue,be));Se.setFromAxisAngle(new L(0,1,0),Math.atan2(-ue,be)),ie.compose(new L(ue,ct,-be),Se,new L(Fe*1.25,De,1)),Re.setRGB((.28+.06*Xe)*(1+.25*_e.fresh),(.42+.08*ke)*(1+.3*_e.fresh),.17+.05*Xe);const ht=T[Math.floor(at*T.length)];it.setRGB(ht[0]*(.85+.3*Xe),ht[1]*(.85+.3*ke),ht[2]),Le.copy(Re).lerp(it,_e.autumn*(.7+.3*ke)).lerp(Qe,xe).multiplyScalar(.9+.2*at),q.setMatrixAt(je,ie),q.setColorAt(je,Le)}),q.computeBoundingSphere(),q.name="woods",e.add(q)}))}const X=Kn([new cn(.09,.12,1,6).translate(0,.5,0)]),Ce=new Jn(X,new xt({color:9079950,metalness:.7,roughness:.4}),i.lamps.length),ae=ti(),de=[];i.lamps.forEach(([O,pe,ye],ze)=>{const Be=At(i,O,pe);ie.compose(new L(O,Be,-pe),new mn,new L(1,ye,1)),Ce.setMatrixAt(ze,ie),de.push(O,Be+ye,-pe)}),Ce.castShadow=!0,Ce.userData.minorCaster=!0,e.add(Ce);const Pe=(O,pe,ye,ze=!1)=>{const Be=new Sn(new Ze().setAttribute("position",new We(O,3)),new wn({color:pe,size:ye,map:ae,sizeAttenuation:ze,transparent:!0,blending:an,depthWrite:!1}));return t.push(Be),e.add(Be),Be};Pe(de,16763274,7),Pe(j,16770744,4);const Ie=new Ae().setRGB(.95,.33,.15,dt),et=new xt({color:Ie,roughness:.85,side:en,emissive:Ie,emissiveIntensity:0}),Ct=new xt({color:new Ae().setRGB(.86,.45,.3,dt),roughness:.6}),Vt=new xt({color:new Ae().setRGB(.78,.78,.76,dt),roughness:.9}),vt=new cn(.45,.2,3.7,14,1,!0).translate(0,-1.85,0),hn=[];for(const O of i.furniture??[]){if(O.kind!=="windsock")continue;const pe=At(i,O.x,O.y),ye=Math.max(O.h??6,4),ze=new $e(new pn(.8,.3,.8),Vt);ze.position.set(O.x,pe+.15,-O.y);const Be=new $e(new cn(.06,.06,ye,8),Ct);Be.position.set(O.x,pe+ye/2,-O.y);const Ke=new Rt;Ke.position.set(O.x,pe+ye-.25,-O.y);const Ye=new $e(vt,et);Ke.add(Ye);for(const R of[Be,Ye])R.castShadow=!0,R.userData.minorCaster=!0;e.add(ze,Be,Ke),hn.push({pivot:Ke,phase:O.x})}const Dn=new L(0,-1,0),Ir=new L,Oa=(O,pe,ye,ze)=>{et.emissiveIntensity=.6*ze;for(const Be of hn){const Ke=Math.sqrt(Math.min(pe/15,1)),Ye=.15+1.35*Ke+Math.sin(ye*1.7+Be.phase)*.06*Ke,R=((O??0)+180)*Math.PI/180+(O==null?0:Math.sin(ye*1.1)*.07*Ke);Ir.set(Math.sin(R)*Math.sin(Ye),-Math.cos(Ye),-Math.cos(R)*Math.sin(Ye)),Be.pivot.quaternion.setFromUnitVectors(Dn,Ir)}},Xn={1:{c:3104255,size:4,up:.35,pts:[]},2:{c:1965934,size:3,up:.1,pts:[]},3:{c:16770752,size:8,up:24,pts:[]}},As=[];for(const O of i.fieldLights){const pe=Xn[O[2]];if(!pe)continue;const ye=At(i,O[0],O[1]);pe.pts.push(O[0],ye+pe.up,-O[1]),O[2]===3&&As.push(new gc(55,24).rotateX(-Math.PI/2).translate(O[0],ye+.2,-O[1]))}for(const O of Object.values(Xn))Pe(O.pts,O.c,O.size);const ka=ti(),Dr=new $e(Kn(As.map(JM)),new tn({map:ka,color:16767392,transparent:!0,opacity:.1,blending:an,depthWrite:!1}));t.push(Dr),e.add(Dr);const Ji=[];for(const O of i.runways){const[pe,ye]=O.pts,ze=Math.hypot(ye[0]-pe[0],ye[1]-pe[1]),Be=(ye[0]-pe[0])/ze,Ke=(ye[1]-pe[1])/ze;for(let Ye=0;Ye<=ze;Ye+=60)for(const R of[1,-1]){const k=pe[0]+Be*Ye-Ke*R*(O.w/2+1),W=pe[1]+Ke*Ye+Be*R*(O.w/2+1);Ji.push(k,At(i,k,W)+.4,-W)}}return Pe(Ji,16774364,4),{group:e,nightOnly:t,casters:n,nightGlass:s,nearTrees:pt,aimSocks:Oa}}function KM(i,e,t){const n=[],s=[],r=1.6666666666666667;let a=0;for(let c=1;c<e.length;c++){const l=Sh(i,...e[c-1]),h=Sh(i,...e[c]),u=a+l.distanceTo(h);n.push(l.x,l.y,l.z,h.x,h.y,h.z,h.x,h.y+t,h.z,l.x,l.y,l.z,h.x,h.y+t,h.z,l.x,l.y+t,l.z),s.push(a*r,0,u*r,0,u*r,t*r,a*r,0,u*r,t*r,a*r,t*r),a=u}const o=new Ze;return o.setAttribute("position",new We(n,3)),o.setAttribute("uv",new We(s,2)),o.computeVertexNormals(),o}function $M(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,128,128),e.strokeStyle="#888",e.lineWidth=.8;for(let n=-128;n<=256;n+=16)e.beginPath(),e.moveTo(n,0),e.lineTo(n+128,128),e.stroke(),e.beginPath(),e.moveTo(n,128),e.lineTo(n+128,0),e.stroke();const t=new si(i);return t.wrapS=t.wrapT=vs,t.anisotropy=8,t}function JM(i){const e=i.attributes.position,t=[];let n=0,s=0;for(let r=0;r<e.count;r++)n+=e.getX(r),s+=e.getZ(r);n/=e.count,s/=e.count;for(let r=0;r<e.count;r++)t.push(.5+(e.getX(r)-n)/110,.5+(e.getZ(r)-s)/110);return i.setAttribute("uv",new We(t,2)),i}function ar(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function _o(i){const n=document.createElement("canvas");n.width=64,n.height=96;const s=n.getContext("2d"),r=ar(i);s.fillStyle="#6a6a6a",s.fillRect(64/2-2.5,96*.5,5,96*.5),s.fillStyle="#ffffff";for(let o=0;o<26;o++){const c=r()*Math.PI*2,l=Math.sqrt(r()),h=64/2+Math.cos(c)*l*64*.3,u=96*.3+Math.sin(c)*l*96*.2,f=64*(.09+.09*r());s.beginPath(),s.arc(h,u,f,0,Math.PI*2),s.fill()}const a=new si(n);return a.colorSpace=dt,a.anisotropy=4,a}function ZM(i=2){const e=ar(5),t=[],n=i>0?6:3,s=new cn(.16,.3,5.2,n+1).translate(0,2.6,0);t.push(s);const r=i>0?7:4;for(let a=0;a<r;a++){const o=a/r*Math.PI*2+e()*.5,c=.55+e()*.35,l=2.6+e()*1.6,h=3.4+e()*1.6,u=new cn(.04,.11,l,n).translate(0,l/2,0).rotateZ(-c).rotateY(o).translate(0,h,0);t.push(u)}i>0&&t.push(new cn(.04,.12,3,n).translate(0,6.6,0));for(const a of t)tc(a,o=>{const c=bt.clamp(o/8,0,1);return[.3-.04*c,.25-.03*c,.2-.02*c]});return Kn(t)}function QM(i=2){const e=ar(3),t=[],n=[[0,6.6,0,2.6],[1.3,5.9,.6,1.9],[-1.2,6,-.5,2],[.3,5.6,-1.4,1.8],[-.4,7.6,.6,1.8],[.8,5.3,1.3,1.6]];for(const[s,r,a,o]of n){const c=new fu(o,i),l=c.attributes.position;for(let h=0;h<l.count;h++){const u=1+(e()-.5)*.28;l.setXYZ(h,l.getX(h)*u+s,l.getY(h)*u+r,l.getZ(h)*u+a)}c.computeVertexNormals(),tc(c,h=>{const f=.6+.4*bt.clamp((h-4.2)/4.5,0,1);return[f,f,f]}),t.push(c)}return Kn(t)}function e1(i=2){const e=[],t=i>0?9:5,n=new cn(.12,.2,1.6,5).translate(0,.8,0);tc(n,()=>[.28,.22,.17]),e.push(n);const s=i>0?[[1,2.3,4.2],[3,1.8,3.6],[5,1.35,3],[6.9,.9,2.6]]:[[1,2.2,9]];for(const[r,a,o]of s){const c=new bc(a,o,t,1).translate(0,r+o/2,0);tc(c,l=>{const h=bt.clamp((l-r)/o,0,1);return[.1+.04*h,.2+.06*h,.12+.03*h]}),e.push(c)}return Kn(e)}function tc(i,e){const t=i.attributes.position,n=[];for(let s=0;s<t.count;s++)n.push(...e(t.getY(s)));i.setAttribute("color",new We(n,3)),i.deleteAttribute("uv")}const Xs=.6,id=.03,t1=.22,n1=.12,i1=.08,ll=1.07,sd=1.5,rd=.06,s1=[.75,.85,.9],r1=[.7,.72,.74],ad=[.72,.7,.66],a1=[.93,.92,.88],od=.35,yo=(i,e=1)=>new Ae().setRGB(i[0]*e,i[1]*e,i[2]*e,dt);function o1(i){const e=new Et,t=i.ring,n=t.length,s=i.floorM,r=[t[1][0]-t[0][0],t[1][1]-t[0][1]],a=Math.hypot(...r),o=[r[0]/a,r[1]/a],c=[-o[1],o[0]],l=z=>[(z[0]-t[0][0])*o[0]+(z[1]-t[0][1])*o[1],(z[0]-t[0][0])*c[0]+(z[1]-t[0][1])*c[1]],h=t.map(z=>l(z)[0]),u=t.map(z=>l(z)[1]),f=Math.floor(Math.min(...h)/Xs),d=Math.ceil(Math.max(...h)/Xs),g=Math.floor(Math.min(...u)/Xs),b=Math.ceil(Math.max(...u)/Xs),p=64,m=document.createElement("canvas");m.width=(d-f)*p,m.height=(b-g)*p;const v=m.getContext("2d"),x=(i.floor??ad).map(z=>z*(1-n1)),_=z=>`rgb(${z.map(U=>Math.round(255*U)).join(",")})`;for(let z=f;z<d;z++)for(let U=g;U<b;U++){const ee=((Math.imul(z,73856093)^Math.imul(U,19349663))&255)%5;v.fillStyle=_(ee===0?x.map(he=>he+(1-he)*id):ee===1?x.map(he=>he*(1-id)):x),v.fillRect((z-f)*p,(b-1-U)*p,p,p)}v.strokeStyle=`rgba(0,0,0,${t1})`,v.lineWidth=1.4;for(let z=0;z<=d-f;z++)v.beginPath(),v.moveTo(z*p,0),v.lineTo(z*p,m.height),v.stroke();for(let z=0;z<=b-g;z++)v.beginPath(),v.moveTo(0,z*p),v.lineTo(m.width,z*p),v.stroke();const A=new si(m);A.colorSpace=dt,A.anisotropy=8;const M=new Qn(t.map(([z,U])=>new re(z,U))),S=new br(M).rotateX(-Math.PI/2).translate(0,s,0),E=S.getAttribute("position"),w=[];for(let z=0;z<E.count;z++){const[U,ee]=l([E.getX(z),-E.getZ(z)]);w.push((U/Xs-f)/(d-f),(ee/Xs-g)/(b-g))}S.setAttribute("uv",new We(w,2));const y=new $e(S,new xt({map:A,roughness:.9}));y.receiveShadow=!0,e.add(y);const C=new Da(M,{depth:od,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,s-od-.01,0),D=new $e(C,new xt({color:yo(i.floor??ad,.8),roughness:.9}));D.castShadow=D.receiveShadow=!0,e.add(D);const F=t.map((z,U)=>[z,t[(U+1)%n]]),G=(z,U,ee,he,ne,H=0)=>{const Q=Math.hypot(U[0]-z[0],U[1]-z[1]),j=Math.atan2(U[1]-z[1],U[0]-z[0]),te=t.reduce((we,$)=>we+$[0],0)/n,Y=t.reduce((we,$)=>we+$[1],0)/n,J=(z[0]+U[0])/2,Z=(z[1]+U[1])/2;let oe=-(U[1]-z[1])/Q,ve=(U[0]-z[0])/Q;return(J-te)*oe+(Z-Y)*ve<0&&(oe=-oe,ve=-ve),new pn(Q,he,ee).rotateY(j).translate(J+oe*H,ne+he/2,-(Z+ve*H))},B=new xt({color:yo(s1),transparent:!0,opacity:rd,roughness:.1,depthWrite:!1,side:en});if(i.parapetM>0){const z=new Set(i.open??F.map((he,ne)=>ne)),U=F.filter((he,ne)=>z.has(ne)).map(([he,ne])=>G(he,ne,.25,i.parapetM,s,.125)),ee=new $e(ei(U),new xt({color:yo(i.wall??a1,1-i1),roughness:.85}));ee.castShadow=ee.receiveShadow=!0,e.add(ee)}else{const z=[],U=[];for(const[ne,H]of F){const Q=Math.hypot(H[0]-ne[0],H[1]-ne[1]);if(!(Q<.2)){U.push(G(ne,H,.02,ll-.06,s,.03)),z.push(G(ne,H,.06,.05,s+ll-.05,.03));for(let j=0;j*sd<Q-.3;j++){const te=j*sd/Q,Y=[ne[0]+(H[0]-ne[0])*te,ne[1]+(H[1]-ne[1])*te];z.push(G(Y,[Y[0]+(H[0]-ne[0])/Q*.05,Y[1]+(H[1]-ne[1])/Q*.05],.05,ll-.05,s,.03))}}}const ee=new $e(ei(z),new xt({color:yo(r1),roughness:.35,metalness:.6}));ee.castShadow=!0,e.add(ee);const he=new $e(ei(U),B);he.renderOrder=3,e.add(he)}return{group:e,update:z=>{B.opacity=rd*(1-.5*z)}}}const Ah=[{id:"cargo-road",name:"Cargo Road",note:"MSP's own viewing area with downtown on the skyline",file:"/stage_web.json",far:"/far_ground_viewing.bin",farTrees:"/far_trees_viewing.bin"},{id:"deck",name:"Blue Concourse",note:"Terminal 1 observation deck",file:"/stage_web_deck.json",far:"/far_ground_deck.bin",farTrees:"/far_trees_deck.bin"}],c1=i=>{try{return localStorage.getItem(i)}catch{return null}};function l1(i){const e=i.get("spot")??c1("spot"),t=Ah.find(n=>n.id===e)??Ah[0];try{localStorage.setItem("spot",t.id)}catch{}return t}function h1(i){try{localStorage.setItem("spot",i)}catch{}const e=new URL(location.href);e.searchParams.set("spot",i),location.href=e.toString()}function u1(i){const e=new Uint8Array(i),t=e.length/6,n=new Array(t),s=(r,a)=>{const o=r|a<<8;return o>32767?o-65536:o};for(let r=0;r<t;r++)n[r]=[s(e[r],e[t+r]),s(e[2*t+r],e[3*t+r]),e[4*t+r]*.2,e[5*t+r]*.1];return n}function pm(i,e,t){const n=Math.PI/180,s=t.getTime()/864e5+24405875e-1-2451545,r=(357.529+.98560028*s)*n,o=(280.459+.98564736*s+1.915*Math.sin(r)+.02*Math.sin(2*r))*n,c=(23.439-36e-8*s)*n,l=Math.atan2(Math.cos(c)*Math.sin(o),Math.cos(o)),h=Math.asin(Math.sin(c)*Math.sin(o)),u=(18.697374558+24.06570982441908*s)%24,f=(u*15+e)*n,d=f-l,g=i*n,b=Math.asin(Math.sin(g)*Math.sin(h)+Math.cos(g)*Math.cos(h)*Math.cos(d)),p=Math.atan2(-Math.sin(d),Math.tan(h)*Math.cos(g)-Math.sin(g)*Math.cos(d));return{el:b/n,az:(p/n+360)%360}}const as=[{el:-18,zenith:[.006,.008,.022],horizon:[.05,.045,.06],glow:[0,0,0],sunlight:[0,0,0],cloudLit:[.09,.06,.045],cloudShade:[.025,.022,.03]},{el:-10,zenith:[.012,.018,.05],horizon:[.07,.07,.11],glow:[.08,.05,.07],sunlight:[0,0,0],cloudLit:[.09,.07,.08],cloudShade:[.03,.03,.05]},{el:-5,zenith:[.04,.06,.16],horizon:[.28,.2,.3],glow:[.55,.25,.22],sunlight:[0,0,0],cloudLit:[.5,.22,.25],cloudShade:[.1,.08,.14]},{el:-1,zenith:[.1,.15,.35],horizon:[.75,.42,.3],glow:[1,.45,.2],sunlight:[.6,.25,.1],cloudLit:[1,.45,.3],cloudShade:[.25,.17,.24]},{el:3,zenith:[.14,.24,.5],horizon:[.9,.62,.42],glow:[1,.6,.3],sunlight:[1,.6,.32],cloudLit:[1,.72,.5],cloudShade:[.42,.38,.45]},{el:10,zenith:[.15,.3,.62],horizon:[.72,.74,.76],glow:[1,.85,.6],sunlight:[1,.86,.68],cloudLit:[1,.94,.85],cloudShade:[.55,.58,.64]},{el:30,zenith:[.13,.3,.68],horizon:[.62,.74,.86],glow:[1,.95,.85],sunlight:[1,.97,.92],cloudLit:[1,1,.98],cloudShade:[.62,.66,.72]}];function f1(i){if(i<=as[0].el)return as[0];for(let e=1;e<as.length;e++){const t=as[e-1],n=as[e];if(i<=n.el){const s=(i-t.el)/(n.el-t.el),r=(a,o)=>[a[0]+(o[0]-a[0])*s,a[1]+(o[1]-a[1])*s,a[2]+(o[2]-a[2])*s];return{el:i,zenith:r(t.zenith,n.zenith),horizon:r(t.horizon,n.horizon),glow:r(t.glow,n.glow),sunlight:r(t.sunlight,n.sunlight),cloudLit:r(t.cloudLit,n.cloudLit),cloudShade:r(t.cloudShade,n.cloudShade)}}}return as[as.length-1]}const d1=`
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
}`;function cd(){return new qt({side:$t,depthWrite:!1,uniforms:{sunDir:{value:new L(0,1,0)},zenith:{value:new Ae},horizon:{value:new Ae},glow:{value:new Ae},cloudLit:{value:new Ae},cloudShade:{value:new Ae},cityGlow:{value:new Ae},time:{value:0},cover:{value:.42},starsA:{value:0},gloom:{value:0},flash:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:d1})}function p1(i,e,t,n){const s=cd(),r=new $e(new Vi(45e3,48,24),s);r.renderOrder=-2,i.add(r);const a=[],o=(()=>{let y=9;return()=>(y=y*16807%2147483647)/2147483647})();for(let y=0;y<2500;y++){const C=2*Math.PI*o(),D=.06+.94*o(),F=Math.sqrt(1-D*D);a.push(Math.cos(C)*F*3e4,D*3e4,Math.sin(C)*F*3e4)}const c=new Sn(new Ze().setAttribute("position",new We(a,3)),new wn({color:16777215,size:1.5,sizeAttenuation:!1,transparent:!0,depthWrite:!1,fog:!1}));c.renderOrder=-1,c.visible=!1,i.add(c);const l=new fM(15659768,5595199,1);i.add(l);const h=new lm(16777215,2);h.castShadow=!0,h.shadow.mapSize.set(4096,4096),Object.assign(h.shadow.camera,{left:-2600,right:2600,top:2600,bottom:-2600,near:10,far:8e3}),h.shadow.bias=-4e-4,h.shadow.normalBias=1.5,h.shadow.camera.layers.enable(1),i.add(h,h.target),i.fog=new su(12571622,4e-5);const u=new mh(e),f=new ru,d=cd();f.add(new $e(new Vi(100,48,24),d));const g=new URLSearchParams(location.search).get("gloss")!=="0",b=new tn({side:$t,fog:!1}),p=new tn({fog:!1}),m=new tn({side:$t,fog:!1}),v=new Et;if(g){f.add(new $e(new Vi(99,48,12,0,Math.PI*2,Math.PI/2+Math.PI/180,Math.PI/2),b)),f.add(new $e(new Vi(98,48,2,0,Math.PI*2,Math.PI/2-4*Math.PI/180,5*Math.PI/180),m));const y=(()=>{let C=17;return()=>(C=C*16807%2147483647)/2147483647})();for(let C=0;C<26;C++){const D=y()*Math.PI*2,F=(2+y()*4)*Math.PI/180,G=96,B=new $e(new Vi(.9+y()*.6,8,6),p);B.position.set(Math.cos(D)*Math.cos(F)*G,Math.sin(F)*G,Math.sin(D)*Math.cos(F)*G),v.add(B)}f.add(v)}let x=999,_=null;const A=new L(0,1,0),M=performance.now(),S={cover:.42,gloom:0,visM:2e4},E={cover:.42,gloom:0,visM:2e4};let w=0;return{sunLight:h,weather:S,update(y,C){for(const H of["cover","gloom","visM"])E[H]+=(S[H]-E[H])*.03;const D=pm(t,n,y),F=Math.PI/180,G=f1(D.el),B=new L(Math.sin(D.az*F)*Math.cos(D.el*F),Math.sin(D.el*F),-Math.cos(D.az*F)*Math.cos(D.el*F)),N=1-bt.smoothstep(D.el,-12,-4);for(const H of[s,d]){const Q=H.uniforms;Q.sunDir.value.copy(B),Q.zenith.value.setRGB(...G.zenith),Q.horizon.value.setRGB(...G.horizon),Q.glow.value.setRGB(...G.glow),Q.cloudLit.value.setRGB(...G.cloudLit),Q.cloudShade.value.setRGB(...G.cloudShade),Q.cityGlow.value.setRGB(.055*N,.035*N,.022*N),Q.time.value=(performance.now()-M)/1e3,Q.cover.value=E.cover,Q.gloom.value=E.gloom,Q.flash.value=S.flash??0}r.position.copy(C),c.position.copy(C);const z=bt.clamp((D.el+6)/16,0,1);B.angleTo(A)>.15*Math.PI/180&&A.copy(B);const U=5200/4096,ee=H=>Math.round(H/U)*U,he=new L(ee(C.x),ee(C.y),ee(C.z));if(h.position.copy(he).addScaledVector(A,4e3),h.target.position.copy(he),h.color.setRGB(...G.sunlight),h.intensity=2.6*bt.smoothstep(D.el,-1,4)*(1-.88*E.gloom)*(1-.25*Math.max(E.cover-.5,0)),l.color.setRGB(G.zenith[0]*.5+G.horizon[0]*.5,G.zenith[1]*.5+G.horizon[1]*.5,G.zenith[2]*.5+G.horizon[2]*.5).multiplyScalar(1.6),l.color.add(new Ae(.11,.095,.08).multiplyScalar(N*(g?.5:1))),l.intensity=.9+.5*E.gloom*z+2.5*(S.flash??0),E.gloom>0){const H=(G.horizon[0]*.3+G.horizon[1]*.5+G.horizon[2]*.2)*1.6;l.color.lerp(new Ae(H,H*1.02,H*1.06),E.gloom*.7)}const ne=i.fog;if(ne.color.setRGB(...G.horizon),E.gloom>0){const H=G.horizon[0]*.3+G.horizon[1]*.5+G.horizon[2]*.2;ne.color.lerp(new Ae(H,H*1.01,H*1.04),E.gloom)}return ne.density=4e-5-2e-5*N+Math.max(0,2/Math.max(E.visM,300)-2/15e3),Math.abs(E.gloom-w)>.05&&(x=999),Math.abs(D.el-x)>.5&&(x=D.el,w=E.gloom,g&&(b.color.setRGB(G.horizon[0]*.22+.01,G.horizon[1]*.21+.01,G.horizon[2]*.2+.01),m.color.setRGB(.32*N,.28*N,.24*N),p.color.setRGB(9*N,8*N,6.5*N),v.visible=N>.05),_?.dispose(),_=u.fromScene(f,.02),i.environment=_.texture,i.environmentIntensity=.5+.5*N),z}}}const ki=35,Bi=25;class m1{constructor(e,t=6e3,n=1e4){this.nRain=t,this.nSnow=n,this.drops=new Float32Array(t*3),this.flakes=new Float32Array(n*3),this.seed=new Float32Array(n);const s=()=>Math.random();for(let o=0;o<t;o++)this.drops.set([(s()-.5)*ki*2,s()*Bi,(s()-.5)*ki*2],o*3);for(let o=0;o<n;o++)this.flakes.set([(s()-.5)*ki*2,s()*Bi,(s()-.5)*ki*2],o*3),this.seed[o]=s()*100;const r=new Ze().setAttribute("position",new rt(new Float32Array(t*6),3));this.rain=new Zp(r,new ou({color:10134704,transparent:!0,opacity:.5,depthWrite:!1}));const a=new Ze().setAttribute("position",new rt(new Float32Array(n*3),3));this.snow=new Sn(a,new wn({color:16777215,size:.2,map:ti(),transparent:!0,opacity:.9,depthWrite:!1}));for(const o of[this.rain,this.snow])o.frustumCulled=!1,o.visible=!1,e.add(o)}rain;snow;drops;flakes;seed;kind;amount=0;want=0;flashAt=0;nextFlash=0;flash=0;set(e,t,n){this.kind=e,this.want=e?t?.35:n||e==="storm"?1:.65:0}update(e,t,n=270,s=8,r=0){this.amount+=(this.want-this.amount)*Math.min(e*.5,1);const a=this.kind==="snow",o=this.amount>.01;this.rain.visible=o&&!a,this.snow.visible=o&&a;const c=(n+180)*Math.PI/180,l=Math.min(s,30)*.514,h=Math.sin(c)*l,u=-Math.cos(c)*l,f=(b,p,m)=>b-Math.floor((b-(p-m))/(2*m))*2*m;if(this.rain.visible){const b=Math.floor(this.nRain*this.amount),p=this.rain.geometry.getAttribute("position"),m=p.array,v=-9,x=h*.5,_=u*.5,A=.13;for(let M=0;M<b;M++){const S=M*3;let E=this.drops[S]+x*e,w=this.drops[S+1]+v*e,y=this.drops[S+2]+_*e;w<t.y-6&&(w+=Bi),E=f(E,t.x,ki),y=f(y,t.z,ki),w>t.y+Bi-6&&(w-=Bi),this.drops[S]=E,this.drops[S+1]=w,this.drops[S+2]=y,m.set([E,w,y,E-x*A,w-v*A,y-_*A],M*6)}p.needsUpdate=!0,this.rain.geometry.setDrawRange(0,b*2),this.rain.material.opacity=(.35+.3*this.amount)*(1-.3*r)}if(this.snow.visible){const b=Math.floor(this.nSnow*this.amount),p=this.snow.geometry.getAttribute("position"),m=p.array,v=performance.now()/1e3;for(let _=0;_<b;_++){const A=_*3,M=this.seed[_];let S=this.flakes[A]+(h*.35+Math.sin(v*.9+M)*.4)*e,E=this.flakes[A+1]-(.9+.4*(M%1))*e,w=this.flakes[A+2]+(u*.35+Math.cos(v*.7+M*1.3)*.4)*e;E<t.y-6&&(E+=Bi),S=f(S,t.x,ki),w=f(w,t.z,ki),E>t.y+Bi-6&&(E-=Bi),this.flakes[A]=S,this.flakes[A+1]=E,this.flakes[A+2]=w,m[A]=S,m[A+1]=E,m[A+2]=w}p.needsUpdate=!0,this.snow.geometry.setDrawRange(0,b);const x=.5+.5*r;this.snow.material.color.setRGB(x,x,x*1.02)}const d=performance.now()/1e3;this.kind==="storm"&&this.amount>.5&&(this.nextFlash||(this.nextFlash=d+4+Math.random()*10),d>this.nextFlash&&(this.flashAt=d,this.nextFlash=d+8+Math.random()*22));const g=d-this.flashAt;this.flash=g<.35?g<.06?1:g<.12?.25:g<.2?.8:.8*(1-(g-.2)/.15):0}}const ld=2e4,g1=8,b1=3,v1=3,x1=1,os=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),hl=i=>i.charAt(0).toLowerCase()+i.slice(1),_1=[[/^Taking off from/,"Took off from",45e3],[/^Pushing back from/,"Pushed back from",18e4],[/^Slowing on/,"Landed on",6e4]];function y1(i,e){for(const[t,n,s]of _1)if(t.test(i)&&e>s)return i.replace(t,n);return i}class M1{constructor(e,t,n,s=()=>!1){this.follow=t,this.here=n,this.ghosts=s,this.el.className="field",this.el.innerHTML='<button class="head" aria-expanded="false"><b>On the field</b><span>MSP</span><i aria-hidden="true">▾</i></button>',this.el.appendChild(this.list),this.el.querySelector(".head").addEventListener("click",()=>{this.open=!this.open,this.el.classList.toggle("open",this.open),this.el.querySelector(".head").setAttribute("aria-expanded",String(this.open))}),this.list.addEventListener("click",r=>{const a=r.target.closest("[data-hex]");a&&!a.classList.contains("gone")&&this.follow(a.dataset.hex)}),e.appendChild(this.el),setInterval(()=>this.render(),1e3)}el=document.createElement("section");list=document.createElement("div");log=[];ahead=[];specials=[];notes=[];ghostBoard={};summonBoard={};open=!1;compact=!1;drawn="";status=null;set(e,t,n,s,r){this.log=e??[],this.specials=t??[],this.ahead=n??[],this.ghostBoard=s??{},this.summonBoard=r??{},this.render()}setStatus(e){e?.text===this.status?.text&&e?.trouble===this.status?.trouble||(this.status=e,this.render())}rows(){const e=Date.now()-ld;return this.log.filter(t=>t.t<=e&&!t.ghost&&!t.summon).sort((t,n)=>n.t-t.t)}refresh(){this.render()}note(e){this.notes.push(e),this.notes.length>10&&this.notes.shift(),this.render()}setCompact(e){e!==this.compact&&(this.compact=e,this.el.classList.toggle("compact",e),this.render())}render(){const e=Date.now()-ld,t=this.ghosts(),n=t?this.ghostBoard:{},s=this.summonBoard,r=[...this.ahead,...(n.ahead??[]).map(p=>({...p,ghost:!0})),...(s.ahead??[]).map(p=>({...p,summon:!0}))].filter(p=>p.t<=e&&(p.end==null||p.end>e)&&this.here(p.hex)).map(p=>({...p,left:p.eta!=null?(p.eta-e)/1e3:p.soon})).sort((p,m)=>p.left-m.left).slice(0,this.compact?x1:v1),a=new Set(r.map(p=>p.hex)),o=[...this.log,...this.notes,...(n.log??[]).map(p=>({...p,ghost:!0})),...(s.log??[]).map(p=>({...p,summon:!0}))].filter(p=>p.t<=e).sort((p,m)=>m.t-p.t).filter(p=>!a.has(p.hex)&&!!a.add(p.hex)).slice(0,this.compact?b1:g1).map(p=>({...p,text:y1(p.text,e-p.t)})),c=p=>{const m=Math.floor((e-p)/6e4);return m<1?"now":m<60?`${m} min`:`${Math.floor(m/60)} h`},l=p=>p<20?" now":p<50?" in under a minute":p<90?" in about a minute":` in about ${Math.round(p/60)} minutes`,h=p=>`${p.ghost?'<i class="gh">GHOST</i>':p.summon?'<i class="sm">SUMMONED</i>':""}<b>${os(p.flight??p.hex.toUpperCase())}</b>`,u=p=>p.ghost?" ghost":p.summon?" summon":"",f=r.map(p=>`<button class="row soon${u(p)}" data-hex="${p.hex}"><span class="what">${h(p)} ${os(hl(p.text))}${p.eta!=null?l(p.left):""}</span></button>`),d=o.map(p=>`<button class="row${u(p)}${this.here(p.hex)?"":" gone"}" data-hex="${p.hex}"><span class="what">${h(p)} ${os(hl(p.text))}</span><span class="when">${c(p.t)}</span></button>`),g=[...this.status&&!this.compact?[`<div class="status${this.status.trouble?" trouble":""}">${os(this.status.text)}</div>`]:[],...this.specials.map(p=>`<button class="row special${this.here(p.hex)?"":" gone"}" data-hex="${p.hex}"><span class="what"><b>${os(p.livery)}</b> ${os(p.flight??"")}${p.doing?` · ${os(hl(p.doing))}`:""}</span><span class="when">✦</span></button>`),...f.length?['<div class="sub">About to happen</div>',...f,...d.length?['<div class="sub">Just happened</div>']:[]]:[],...d],b=g.length?g.join(""):'<div class="quiet">Quiet for now. Landings, takeoffs and gate arrivals show up here.</div>';b!==this.drawn&&(this.list.innerHTML=b,this.drawn=b)}}const hd=1300,w1="#1d2531",S1="#323b4a",A1="#3c4657",E1="#4d5870",T1="#56627a",R1="#3f4859";class C1{constructor(e){this.s=e,this.canvas.className="groundmap"}canvas=document.createElement("canvas");field;tile;build(){const e=this.s,t=(f,d)=>{const g=P1(d);f.moveTo(g[0][0],g[0][1]);for(let b=1;b<g.length;b++)f.lineTo(g[b][0],g[b][1]);f.closePath()},n=(f,d)=>{f.moveTo(d[0][0],d[0][1]);for(let g=1;g<d.length;g++)f.lineTo(d[g][0],d[g][1])},s=f=>{const d=new Map;for(const g of f){if(g.pts.length<2)continue;let b=d.get(g.w);b||d.set(g.w,b=new Path2D),n(b,g.pts)}return[...d]},r=new Path2D;for(const f of e.areas)f.rgb[1]-f.rgb[0]>.03||t(r,f.ring);const a=s(e.paths.filter(f=>f.rgb&&f.rgb[0]<.8)),o=s(e.runways.map(f=>({w:f.w,pts:f.pts}))),c=new Path2D;for(const f of e.runways)n(c,f.pts);const l=new Path2D,h=new Path2D;for(const f of e.buildings)t(f.kind==="terminal"?l:h,L1(f.ring,4));const u=[];for(const f of e.runways){const[d,g]=f.pts,[b,p]=f.ref.split("/"),m=Math.hypot(g[0]-d[0],g[1]-d[1]),v=(g[0]-d[0])/m,x=(g[1]-d[1])/m,_=(Math.atan2(v,x)*180/Math.PI+360)%360,A=E=>Math.abs(((parseInt(E)*10-_)%360+540)%360-180),[M,S]=p&&A(p)<A(b)?[p,b]:[b,p];for(const[E,w,y]of[[d,M,1],[g,S,-1]])w&&u.push({x:E[0]+v*90*y,y:E[1]+x*90*y,text:w})}return{aprons:r,taxi:a,runways:o,centrelines:c,terminals:l,buildings:h,names:u}}paintTile(e,t,n,s,r){const a=this.field??=this.build(),o=r??document.createElement("canvas"),c=2*n,l=2*s,h=n/hd;o.width=Math.round(c*t),o.height=Math.round(l*t);const u=o.getContext("2d");u.setTransform(t,0,0,t,0,0),u.fillStyle=w1,u.fillRect(0,0,c,l),u.save(),u.setTransform(t*h,0,0,-t*h,t*(c/2-e[0]*h),t*(l/2+e[1]*h)),u.lineCap="round",u.lineJoin="round",u.fillStyle=S1,u.fill(a.aprons),u.strokeStyle=A1;for(const[f,d]of a.taxi)u.lineWidth=f,u.stroke(d);u.strokeStyle=E1;for(const[f,d]of a.runways)u.lineWidth=f,u.stroke(d);u.strokeStyle="rgba(255,255,255,0.55)",u.lineWidth=1.2,u.setLineDash([30,20]),u.stroke(a.centrelines),u.setLineDash([]),u.lineWidth=2.5,u.fillStyle=u.strokeStyle=R1,u.fill(a.buildings),u.stroke(a.buildings),u.fillStyle=u.strokeStyle=T1,u.fill(a.terminals),u.stroke(a.terminals),u.restore(),u.font="600 11.5px -apple-system, system-ui, sans-serif",u.fillStyle="rgba(255,255,255,0.8)",u.textAlign="center",u.textBaseline="middle";for(const f of a.names)u.fillText(f.text,c/2+(f.x-e[0])*h,l/2-(f.y-e[1])*h);return{canvas:o,cx:e[0],cy:e[1],dpr:t,w:n,h:s}}draw(e,t,n,s,r){const a=this.canvas,o=Math.min(devicePixelRatio,2),c=a.clientWidth||288,l=a.clientHeight||170;(a.width!==Math.round(c*o)||a.height!==Math.round(l*o))&&(a.width=Math.round(c*o),a.height=Math.round(l*o));const h=a.getContext("2d"),u=c/hd,f=(v,x)=>[c/2+(v-e[0])*u,l/2-(x-e[1])*u];let d=this.tile;(!d||d.dpr!==o||d.w!==c||d.h!==l||Math.abs(e[0]-d.cx)*u>c/2||Math.abs(e[1]-d.cy)*u>l/2)&&(d=this.tile=this.paintTile(e,o,c,l,d?.canvas)),h.setTransform(1,0,0,1,0,0),h.drawImage(d.canvas,Math.round(((c-2*c)/2+(d.cx-e[0])*u)*o),Math.round(((l-2*l)/2+(e[1]-d.cy)*u)*o)),h.setTransform(o,0,0,o,0,0);const g=(v,x,_,A=[])=>{v.length<2||(h.beginPath(),v.forEach(([M,S],E)=>{const[w,y]=f(M,S);E?h.lineTo(w,y):h.moveTo(w,y)}),h.strokeStyle=x,h.lineWidth=_,h.setLineDash(A),h.lineCap="round",h.lineJoin="round",h.stroke(),h.setLineDash([]))},b=[],p=[e];for(let v=0;s&&v<s.length;v+=3)(s[v]<=n?b:p).push([s[v+1],s[v+2]]);b.push(e),g(b,"rgba(159,208,255,0.95)",3);const m=[];for(let v=0;r?.route&&v<r.route.length;v+=2)m.push([r.route[v],r.route[v+1]]);if(g([...p,...m],"rgba(159,208,255,0.75)",2.2,[5,5]),r?.target){const[v,x]=f(r.target.x,r.target.y),_=r.target.kind==="gate"?`Gate ${r.target.name}`:r.target.kind==="on"?`On ${r.target.name}`:`Likely ${r.target.name}`;h.font="600 11px -apple-system, system-ui, sans-serif";const A=h.measureText(_).width+12,M=r.target.kind==="either",S=!M&&Math.hypot(v-c/2,x-l/2)<40,E=M?c/2:Math.min(Math.max(v,A/2+4),c-A/2-4),w=M?16:Math.min(Math.max(S?l/2+26:x-14,10),l-10);!M&&r.target.kind!=="on"&&(h.beginPath(),h.arc(Math.min(Math.max(v,4),c-4),Math.min(Math.max(x,4),l-4),4,0,Math.PI*2),h.fillStyle="#9fd0ff",h.fill()),h.fillStyle="rgba(18,26,43,0.9)",h.beginPath(),h.roundRect(E-A/2,w-9,A,18,9),h.fill(),h.fillStyle="#dbe8f6",h.textAlign="center",h.textBaseline="middle",h.fillText(_,E,w)}h.save(),h.translate(c/2,l/2),h.rotate(t),h.fillStyle="#ffffff",h.strokeStyle="rgba(0,0,0,0.5)",h.lineWidth=1,h.scale(.9,.9),h.fill(ud),h.stroke(ud),h.restore()}}const ud=new Path2D("M0,-10 C1.2,-10 1.5,-8 1.5,-6 L1.5,-2 L9,2.5 L9,4.5 L1.5,2.5 L1.2,7 L4,9 L4,10.3 L0,9.3 L-4,10.3 L-4,9 L-1.2,7 L-1.5,2.5 L-9,4.5 L-9,2.5 L-1.5,-2 L-1.5,-6 C-1.5,-8 -1.2,-10 0,-10 Z");function P1(i){let e=0;for(let t=0;t<i.length;t++){const n=i[t],s=i[(t+1)%i.length];e+=n[0]*s[1]-s[0]*n[1]}return e<0?[...i].reverse():i}function L1(i,e){if(i.length<5)return i;const t=a=>{const o=a[0],c=a[a.length-1],l=Math.hypot(c[0]-o[0],c[1]-o[1])||1e-9;let h=0,u=0;for(let f=1;f<a.length-1;f++){const d=Math.abs((c[0]-o[0])*(o[1]-a[f][1])-(o[0]-a[f][0])*(c[1]-o[1]))/l;d>u&&(u=d,h=f)}return u>e?[...t(a.slice(0,h+1)).slice(0,-1),...t(a.slice(h))]:[o,c]};let n=0,s=0;i.forEach((a,o)=>{const c=Math.hypot(a[0]-i[0][0],a[1]-i[0][1]);c>s&&(s=c,n=o)});const r=[...t(i.slice(0,n+1)).slice(0,-1),...t([...i.slice(n),i[0]]).slice(0,-1)];return r.length>=3?r:i}const I1=.3048,D1=.514444;class N1{constructor(e,t,n){this.close=t,n&&(this.map=new C1(n)),this.el.className="card",this.el.hidden=!0,e.appendChild(this.el);let s=null,r=!1;this.el.addEventListener("pointerdown",a=>{!dd()||a.target.closest(".x")||(s=a.clientY,r=!1)}),this.el.addEventListener("pointermove",a=>{s!=null&&Math.abs(a.clientY-s)>8&&(r=!0)}),this.el.addEventListener("pointerup",a=>{if(s==null)return;const o=a.clientY-s;if(s=null,!r){this.half||this.setHalf(!0);return}o<-30?this.setHalf(!0):o>30&&(this.half?this.setHalf(!1):this.close())})}el=document.createElement("aside");hex=null;lastKm=0;trend=0;map;half=!1;setHalf(e){this.half=e,this.el.classList.toggle("half",e),e&&(this.el.scrollTop=0)}coverPx(){return!dd()||this.el.hidden?0:this.el.getBoundingClientRect().height}show(e){if(!e){this.el.hidden=!0,this.hex=null,document.body.classList.remove("sheet");return}if(e.hex===this.hex)return;if(this.hex=e.hex,this.trend=0,this.lastKm=0,this.setHalf(!1),document.body.classList.add("sheet"),this.ghost=!!e.ghost,this.el.classList.toggle("ghost",this.ghost),this.summon=e.summon,this.el.classList.toggle("summon",!!e.summon),e.ghost){this.showGhost(e.ghost,e.cr?.look?.drawing);return}if(e.summon){this.showSummon(e.summon,e.cr?.look?.drawing);return}const t={...e.cr?.look??{plain:!0},drawing:e.cr?.look?.drawing},n=(e.flight??"").trim()||e.r||e.hex.toUpperCase();this.el.innerHTML=`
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
      </div>`,this.el.querySelector(".x").addEventListener("click",()=>this.close()),this.el.hidden=!1}update(e,t,n,s,r){if(this.el.hidden)return;if(this.summon){const o=this.el.querySelector(".summonplan"),c=this.plan(this.summon,r);o&&o.textContent!==c&&(o.textContent=c)}else this.ghost||this.shared(e,r);const a=Math.hypot(e.shown.x-s.x,e.shown.y-s.y,e.shown.z-s.z)/1e3;this.numbers(e,t,n,a)}shared(e,t){const n=e.ac?.cr,s=n?.route,r=s?`${Ut(s.from.city??s.from.code??"")} <small>${Ut(s.from.code??"")}</small> <i>→</i> ${Ut(s.to.city??s.to.code??"")} <small>${Ut(s.to.code??"")}</small>`+(s.doubt?`<div class="doubt">unconfirmed · ${Ut(s.doubt)}</div>`:""):"",a=this.el.querySelector(".route");a.innerHTML!==r&&(a.innerHTML=r,a.classList.toggle("doubtful",!!s?.doubt));const o=(n?.story??[]).filter(d=>d.t<=t),c=o.at(-1),l=o.at(-2),h=c?Ut(c.text)+(l&&c.t-l.t<10*6e4&&U1(l.text,c.text)?` <small>· ${Ut(l.text.toLowerCase())} ${fd(t-l.t)}</small>`:` <small>· ${fd(t-c.t,!0)}</small>`):"",u=this.el.querySelector(".doing");u.innerHTML!==h&&(u.innerHTML=h);const f=e.ac?.cr;if(this.map){const d=e.ground&&!!f?.trail;this.map.canvas.style.display=d?"":"none",d&&this.map.draw([e.shown.x,-e.shown.z],e.heading,t,f.trail,f.taxi)}}numbers(e,t,n,s){this.lastKm&&(this.trend+=((s-this.lastKm)*1e3-this.trend)*.05),this.lastKm=s;const r=s/1.609,a=t/D1*1.15078,c=[e.ground||e.shown.y<3?a<3?"Stopped":"On the ground":`${(Math.round((e.shown.y+n)/I1/100)*100).toLocaleString("en-US")} ft`,a>=3?`${Math.round(a)} mph`:"",`${r<10?r.toFixed(1):Math.round(r)} mi`,Math.abs(this.trend)>.05?this.trend<0?"closer":"away":""].filter(Boolean),l=this.el.querySelector(".now");l&&(l.textContent=c.join(" · "))}}const U1=(i,e)=>/^(Landed|Took off|Left|At gate|Pushing back)/.test(i)&&!e.startsWith(i.split(" ")[0]),fd=(i,e=!1)=>{const t=Math.round(i/6e4);return t<1?"just now":e?`for ${t} min`:`${t} min ago`},dd=()=>innerWidth<=600,Ut=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ul=343,pd=1.7,qs={idle:.06,aftBoost:.65,refM:260,zoom:1,whineFar:1400};function F1(i,e,t,n,s,r,a=0){if(n<=.01&&a<=.01)return null;const o=Math.max(Math.hypot(i.x,i.y,i.z),40);if(o>=15e3)return null;const c=(i.x*r.dir.x+i.y*r.dir.y+i.z*r.dir.z)/o,l=Math.acos(Math.min(Math.max(c,-1),1)),h=r.zoom>1.05?Math.min(Math.max(1-l/(r.half*1.3),0),1)**2:0,u=Math.max(o/(1+(r.zoom**.7-1)*h*qs.zoom),40),f=r.zoom>1.05?1/Math.sqrt(r.zoom)+(1-1/Math.sqrt(r.zoom))*h:1,d=Math.hypot(e.x,e.y),g=d>20?Math.atan2(e.z,d):0,b=Math.sin(s)*Math.cos(g),p=Math.cos(s)*Math.cos(g),m=Math.sin(g),v=Math.acos(Math.min(Math.max(-(b*i.x+p*i.y+m*i.z)/o,-1),1))*180/Math.PI,x=Math.min(Math.max((v-60)/100,0),1),_=.5+.5*v/180+qs.aftBoost*Math.exp(-(((v-140)/40)**2)),A=(qs.idle+(1-qs.idle)*n**1.5)*_,M=Math.min(qs.refM/u,1.6)*A*f;if(M<.004)return null;const S=Math.min(700/u,1),E=180+2200*S**1.5*(.6+.4*n),w=-(i.x*e.x+i.y*e.y+i.z*e.z)/o,y=Math.min(Math.max(ul/(ul-w),.7),1.4),C=Math.hypot(i.x,i.y),D=Math.max(i.z,1),F=(Math.hypot(C,D+pd)-Math.hypot(C,D-pd))/ul,G=(Math.atan2(i.x,i.y)*180/Math.PI-t)*Math.PI/180,B=Math.exp(-u/qs.whineFar)*(.3+.7*(1-x))*(.25+.75*n);return{gain:M,cutoffHz:E*y,pan:Math.sin(G),pitch:y,combSec:Math.max(F,2e-4),spool:n,aft:x,whine:B,roll:a}}class O1{ctx;node;master;on=!1;slots=[null,null,null,null,null,null,null];chimeBuf;chime(){if(this.hushed||!this.on||!this.ctx||!this.chimeBuf)return;const e=this.ctx.createBufferSource(),t=this.ctx.createGain();t.gain.value=.7,e.buffer=this.chimeBuf,e.connect(t).connect(this.master),e.start()}async toggle(){if(!this.ctx){this.ctx=new AudioContext,await this.ctx.audioWorklet.addModule("/sound-worklet.js"),this.node=new AudioWorkletNode(this.ctx,"skyarium-sound",{outputChannelCount:[2]}),this.master=this.ctx.createGain(),this.master.gain.value=0;const e=new DynamicsCompressorNode(this.ctx,{threshold:-10,knee:8,ratio:6,attack:.01,release:.3});this.node.connect(this.master).connect(e).connect(this.ctx.destination),fetch("/sounds/flightwall_chime.wav").then(t=>t.arrayBuffer()).then(t=>this.ctx.decodeAudioData(t)).then(t=>{this.chimeBuf=t}).catch(()=>{})}return this.on=!this.on,this.on&&await this.ctx.resume(),this.master.gain.setTargetAtTime(this.on?1:0,this.ctx.currentTime,.3),this.node.port.postMessage({breeze:.4}),this.on}tune(e){this.node?.port.postMessage({tune:e})}breeze(e){this.node?.port.postMessage({breeze:e})}hushed=!1;hush(e){this.hushed=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e||!this.on?0:1,this.ctx.currentTime,e?.01:.3)}update(e,t){if(!this.on||!this.node)return;const n=t.filter(h=>h.v.gain>.003).sort((h,u)=>u.v.gain-h.v.gain),s=n.slice(0,this.slots.length),r=n.slice(this.slots.length),a=r.reduce((h,u)=>h+u.v.gain*u.v.gain,0),o={level:Math.sqrt(a)*(e?.35:.7),spool:r.length?r.reduce((h,u)=>h+u.v.spool,0)/r.length:0},c=e?.35:.7;this.slots=this.slots.map(h=>h&&s.some(u=>u.hex===h)?h:null);for(const h of s)if(!this.slots.includes(h.hex)){const u=this.slots.indexOf(null);u>=0&&(this.slots[u]=h.hex)}const l=[e,...this.slots.map(h=>{const u=s.find(f=>f.hex===h);return u?{...u.v,gain:u.v.gain*c}:null})];this.node.port.postMessage({voices:l,field:o})}}const Mo=["A","B","C","D","E","F","G","H","I","J","K","L"],md=["Time (CT)","Flight","Aircraft","Movement","Rwy / Gate","Status"],fl=48,gd="Q4 Ops Review.xlsx",k1="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="2" fill="#5f6b5f"/><path d="M1 6h14M1 10h14M6 1v14M11 1v14" stroke="#fff" stroke-width="1"/></svg>'),B1=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"2-digit",minute:"2-digit",hour12:!1}),z1=[[/^pushing back/i,"Departure","Pushback"],[/^lin(ing|ed) up/i,"Departure","Line-up"],[/^(taking|took) off/i,"Departure","Airborne"],[/^land/i,"Arrival","Landed"],[/^at gate/i,"Arrival","At gate"]];function G1(i){const[,e,t]=z1.find(([s])=>s.test(i.text))??[null,"",i.text],n=i.text.match(/\b([A-Z]?\d+[LRC]?)$/)?.[1]??"";return[B1.format(new Date(i.t)),i.flight??"",i.type??"",e,n,t]}class H1{constructor(e,t){this.rows=e,this.hush=t,this.el.id="boss",this.el.hidden=!0,document.body.appendChild(this.el),addEventListener("keydown",n=>{if(n.target.closest?.("input, textarea"))return;if((n.key==="b"||n.key==="B")&&!n.metaKey&&!n.ctrlKey&&!n.altKey){n.preventDefault(),n.stopImmediatePropagation(),this.toggle();return}if(!this.on)return;n.stopImmediatePropagation();const s={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1],Enter:[1,0],Tab:[0,1]};s[n.key]&&(n.preventDefault(),this.select(this.sel[0]+s[n.key][0],this.sel[1]+s[n.key][1]))},!0),this.el.addEventListener("pointerdown",n=>{const s=n.target.closest("td[data-r]");s&&this.select(Number(s.dataset.r),Number(s.dataset.c)),n.stopPropagation()})}el=document.createElement("div");on=!1;title=document.title;icon=document.querySelector('link[rel="icon"]');iconHref=this.icon?.href??"";sel=[1,0];cells=[];get shown(){return this.on}toggle(e=!this.on){this.on=e,this.el.hidden=!e,document.title=e?gd:this.title,this.icon&&(this.icon.href=e?k1:this.iconHref),this.hush(e),e&&this.draw()}draw(){const e=new Set,t=this.rows().filter(l=>!e.has(l.hex)&&!!e.add(l.hex)).slice(0,fl-6).map(G1),n=l=>t.filter(h=>h[3]===l).length,s=t.length,r=s+1;this.cells=[md,...t];const a=[["Departures",String(n("Departure")),`=COUNTIF(D2:D${r},"Departure")`],["Arrivals",String(n("Arrival")),`=COUNTIF(D2:D${r},"Arrival")`],["Total",String(s),`=COUNTA(B2:B${r})`]];this.formulas=new Map,this.cells.push([]);for(const[l,h,u]of a)this.formulas.set(`${this.cells.length},4`,u),this.cells.push(["","","",l,h]);const o=l=>l.replace(/[&<>"]/g,h=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[h]);let c="";for(let l=0;l<fl;l++){c+=`<tr><th>${l+1}</th>`;for(let h=0;h<Mo.length;h++){const u=this.cells[l]?.[h]??"",f=this.formulas.has(`${l},${h}`);c+=`<td data-r="${l}" data-c="${h}" class="${l===0&&h<md.length?"h":""}${f?" n":""}">${o(u)}</td>`}c+="</tr>"}this.el.innerHTML=`
      <div class="bar"><span class="doc">${gd}</span><span class="menu">File&nbsp;&nbsp; Edit&nbsp;&nbsp; View&nbsp;&nbsp; Insert&nbsp;&nbsp; Format&nbsp;&nbsp; Data&nbsp;&nbsp; Tools&nbsp;&nbsp; Window&nbsp;&nbsp; Help</span></div>
      <div class="tools"><span>Arial</span><span>10</span><b>B</b><i>I</i><u>U</u><span>$</span><span>%</span><span>.00</span><span>Σ</span></div>
      <div class="fx"><span class="ref"></span><span class="f">fx</span><span class="val"></span></div>
      <div class="grid"><table><thead><tr><th></th>${Mo.map(l=>`<th>${l}</th>`).join("")}</tr></thead><tbody>${c}</tbody></table></div>
      <div class="tabs"><span class="on">Movements</span><span>Summary</span><span>Sheet3</span></div>`,this.select(this.sel[0],this.sel[1])}formulas=new Map;select(e,t){e=Math.max(0,Math.min(fl-1,e)),t=Math.max(0,Math.min(Mo.length-1,t)),this.sel=[e,t],this.el.querySelector("td.sel")?.classList.remove("sel");const n=this.el.querySelector(`td[data-r="${e}"][data-c="${t}"]`);n?.classList.add("sel"),n?.scrollIntoView({block:"nearest",inline:"nearest"}),this.el.querySelector(".ref").textContent=`${Mo[t]}${e+1}`,this.el.querySelector(".val").textContent=this.formulas.get(`${e},${t}`)??this.cells[e]?.[t]??""}}const mm="https://skyarium-web.pirateradio.dev".replace(/\/$/,""),V1=(()=>{const i=location.hostname.split(".")[0],e=new URLSearchParams(location.search).get("airport");return/^[a-z]{3}$/.test(i)&&location.hostname.endsWith("skyarium.app")?i:e&&/^[a-z]{3}$/.test(e)?e:"msp"})(),Eh=(i,e={})=>fetch(`${mm}/${V1}${i}`,{...e,headers:{...e.headers??{},"X-Skyarium":"1"}}),bd=i=>i.startsWith("/")?mm+i:i,W1=new L(0,0,1),j1=new mn(-Math.sqrt(.5),0,0,Math.sqrt(.5)),vd=new Vn,X1=new mn,xd=new mn,wo=new L;class nc{on=!1;yaw;pitch;lastYaw;lastPitch;static possible(){return"DeviceOrientationEvent"in window&&matchMedia("(hover: none)").matches}static secure(){return isSecureContext}onEvent=e=>{if(e.alpha==null||e.beta==null||e.gamma==null)return;const t=Math.PI/180,n=(screen.orientation?.angle??window.orientation??0)*t;vd.set(e.beta*t,e.alpha*t,-e.gamma*t,"YXZ"),xd.setFromEuler(vd).multiply(j1).multiply(X1.setFromAxisAngle(W1,-n)),wo.set(0,0,-1).applyQuaternion(xd),this.yaw=Math.atan2(wo.x,-wo.z),this.pitch=Math.asin(bt.clamp(wo.y,-1,1))};async start(){const e=DeviceOrientationEvent;try{if(e.requestPermission&&await e.requestPermission()!=="granted")return!1}catch{return!1}return addEventListener("deviceorientation",this.onEvent),this.on=!0,this.lastYaw=this.lastPitch=void 0,!0}stop(){removeEventListener("deviceorientation",this.onEvent),this.on=!1,this.yaw=this.pitch=void 0}step(){if(!this.on||this.yaw==null||this.pitch==null)return null;const e=this.lastYaw,t=this.lastPitch;return this.lastYaw=this.yaw,this.lastPitch=this.pitch,e==null||t==null?null:{dYaw:Math.abs(this.pitch)<1.35?(this.yaw-e+3*Math.PI)%(2*Math.PI)-Math.PI:0,dPitch:this.pitch-t}}}const q1={A20N:"A320neo",A21N:"A321neo",A319:"A319",A320:"A320",A321:"A321",A332:"A330-200",A333:"A330-300",A338:"A330-800",A339:"A330-900",A343:"A340-300",A346:"A340-600",A359:"A350-900",A35K:"A350-1000","A35K-freighter":"A350F",A388:"A380",AT46:"ATR 42-600",AT76:"ATR 72-600",B37M:"737 MAX 7",B38M:"737 MAX 8",B39M:"737 MAX 9",B3XM:"737 MAX 10",B712:"717",B722:"727-200F",B733:"737-300",B734:"737-400",B735:"737-500",B736:"737-600",B737:"737-700",B738:"737-800",B739:"737-900ER",B744:"747-400F","B744-passenger":"747-400",B748:"747-8F","B748-passenger":"747-8",B752:"757-200",B763:"767-300F","B763-passenger":"767-300ER",B778:"777-8",B779:"777-9",B77L:"777F",B77W:"777-300ER",B788:"787-8",B789:"787-9",B78X:"787-10",BCS1:"A220-100",BCS3:"A220-300",C17:"C-17A",C30J:"C-130J",CN35:"CN-235",CRJ2:"CRJ200",CRJ7:"CRJ700",CRJ9:"CRJ900",DH8D:"Dash 8-400",E135:"ERJ-135","E135-erj140":"ERJ-140",E145:"ERJ-145",E170:"E170",E190:"E190",E195:"E195",E275:"E175-E2",E290:"E190-E2",E295:"E195-E2",E45X:"ERJ-145XR",E75L:"E175",MD11:"MD-11F","MD11-passenger":"MD-11",MD82:"MD-80",MD90:"MD-90",A306:"A300-600F",A30B:"A300",B462:"BAe 146-200","B722-passenger":"727-200",B742:"747-200",B74S:"747SP",B753:"757-300",B772:"777-200",CVLT:"Convair 580",DC10:"DC-10",DC91:"DC-9-10",DC93:"DC-9-30",DC95:"DC-9-50",L101:"L-1011","L101-500":"L-1011-500"};class _d extends Rr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Z1(t)}),this.register(function(t){return new Q1(t)}),this.register(function(t){return new cw(t)}),this.register(function(t){return new lw(t)}),this.register(function(t){return new hw(t)}),this.register(function(t){return new tw(t)}),this.register(function(t){return new nw(t)}),this.register(function(t){return new iw(t)}),this.register(function(t){return new sw(t)}),this.register(function(t){return new J1(t)}),this.register(function(t){return new rw(t)}),this.register(function(t){return new ew(t)}),this.register(function(t){return new ow(t)}),this.register(function(t){return new aw(t)}),this.register(function(t){return new K1(t)}),this.register(function(t){return new uw(t)}),this.register(function(t){return new fw(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=ca.extractUrlBase(e);a=ca.resolveURL(l,this.path)}else a=ca.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new cm(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===gm){try{a[lt.KHR_BINARY_GLTF]=new dw(e)}catch(u){s&&s(u);return}r=JSON.parse(a[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Ew(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:a[u]=new $1;break;case lt.KHR_DRACO_MESH_COMPRESSION:a[u]=new pw(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:a[u]=new mw;break;case lt.KHR_MESH_QUANTIZATION:a[u]=new gw;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Y1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class K1{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ln);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new lm(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new gM(h),l.distance=u;break;case"spot":l=new pM(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,xi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class $1{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){const s=[];e.color=new Ae(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ln),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(s)}}class J1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Z1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(o,o)}return Promise.all(r)}}class Q1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class ew{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class tw{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],ln)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,dt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class nw{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class iw{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(o[0],o[1],o[2],ln),Promise.all(r)}}class sw{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class rw{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(o[0],o[1],o[2],ln),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,dt)),Promise.all(r)}}class aw{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class ow{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class cw{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class lw{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class hw{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class uw{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class fw{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Tn.TRIANGLES&&l.mode!==Tn.TRIANGLE_STRIP&&l.mode!==Tn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const g of u){const b=new Je,p=new L,m=new mn,v=new L(1,1,1),x=new Jn(g.geometry,g.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,b.compose(p,m,v));for(const _ in c)if(_==="_COLOR_0"){const A=c[_];x.instanceColor=new gs(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Rt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const gm="glTF",Xr=12,yd={JSON:1313821514,BIN:5130562};class dw{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Xr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Xr,r=new DataView(e,Xr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===yd.JSON){const l=new Uint8Array(e,Xr+a,o);this.content=n.decode(l)}else if(c===yd.BIN){const l=Xr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class pw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const u=Th[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=Th[h]||h.toLowerCase();if(a[h]!==void 0){const f=n.accessors[e.attributes[h]],d=or[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const g in d.attributes){const b=d.attributes[g],p=c[g];p!==void 0&&(b.normalized=p)}u(d)},o,l,ln,f)})})}}class mw{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class gw{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}}class bm extends Na{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,b=g-l,p=-2*d+3*f,m=d-f,v=1-p,x=m-f+u;for(let _=0;_!==o;_++){const A=a[b+_+o],M=a[b+_+c]*h,S=a[g+_+o],E=a[g+_]*h;r[_]=v*A+x*M+p*S+m*E}return r}}const bw=new mn;class vw extends bm{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return bw.fromArray(r).normalize().toArray(r),r}}const Tn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Md={9728:on,9729:_n,9984:_p,9985:No,9986:ea,9987:Mi},wd={33071:Wi,33648:Yo,10497:vs},dl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Th={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},xw={CUBICSPLINE:void 0,LINEAR:va,STEP:ba},pl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _w(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),i.DefaultMaterial}function cs(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yw(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Mw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ww(i){let e;const t=i.extensions&&i.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ml(t.attributes):e=i.indices+":"+ml(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ml(i.targets[n]);return e}function ml(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Rh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Sw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Aw=new Je;class Ew{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Y1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new uM(this.options.manager):this.textureLoader=new xM(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return cs(r,o,s),xi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(ca.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=dl[s.type],o=or[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new rt(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=dl[s.type],l=or[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let b,p;if(d&&d!==u){const m=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let x=t.cache.get(v);x||(b=new l(o,m*d,s.count*d/h),x=new Yp(b,d/h),t.cache.add(v,x)),p=new ya(x,c,f%d/h,g)}else o===null?b=new l(s.count*c):b=new l(o,f,s.count*c),p=new rt(b,c,g);if(s.sparse!==void 0){const m=dl.SCALAR,v=or[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,A=new v(a[1],x,s.sparse.count*m),M=new l(a[2],_,s.sparse.count*c);o!==null&&(p=new rt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let S=0,E=A.length;S<E;S++){const w=A[S];if(p.setX(w,M[S*c]),c>=2&&p.setY(w,M[S*c+1]),c>=3&&p.setZ(w,M[S*c+2]),c>=4&&p.setW(w,M[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return h.magFilter=Md[f.magFilter]||_n,h.minFilter=Md[f.minFilter]||Mi,h.wrapS=wd[f.wrapS]||vs,h.wrapT=wd[f.wrapT]||vs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==on&&h.minFilter!==_n,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(b){const p=new zt(b);p.needsUpdate=!0,f(p)}),t.load(ca.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),xi(u,a),u.userData.mimeType=a.mimeType||Sw(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new wn,Hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new ou,Hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return xt}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){const u=s[lt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],ln),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,dt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=en);const h=r.alphaMode||pl.OPAQUE;if(h===pl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===pl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==tn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==tn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==tn){const u=r.emissiveFactor;o.emissive=new Ae().setRGB(u[0],u[1],u[2],ln)}return r.emissiveTexture!==void 0&&a!==tn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,dt)),Promise.all(l).then(function(){const u=new a(o);return r.name&&(u.name=r.name),xi(u,r),t.associations.set(u,{materials:e}),r.extensions&&cs(s,u,r),u})}createUniqueName(e){const t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Sd(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=ww(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Sd(new Ze,l,t),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?_w(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){const b=h[d],p=a[d];let m;const v=l[d];if(p.mode===Tn.TRIANGLES||p.mode===Tn.TRIANGLE_STRIP||p.mode===Tn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new py(b,v):new $e(b,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Tn.TRIANGLE_STRIP?m.geometry=td(m.geometry,Pp):p.mode===Tn.TRIANGLE_FAN&&(m.geometry=td(m.geometry,dh));else if(p.mode===Tn.LINES)m=new Zp(b,v);else if(p.mode===Tn.LINE_STRIP)m=new cu(b,v);else if(p.mode===Tn.LINE_LOOP)m=new by(b,v);else if(p.mode===Tn.POINTS)m=new Sn(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Mw(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),xi(m,r),p.extensions&&cs(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&cs(s,u[0],r),u[0];const f=new Et;r.extensions&&cs(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(bt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new pc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const u=a[l];if(u){o.push(u);const f=new Je;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new au(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],g=s.samplers[d.sampler],b=d.target,p=b.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],g=u[2],b=u[3],p=u[4],m=[];for(let v=0,x=f.length;v<x;v++){const _=f[v],A=d[v],M=g[v],S=b[v],E=p[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const w=n._createAnimationTracks(_,A,M,S,E);if(w)for(let y=0;y<w.length;y++)m.push(w[y])}return new sM(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Aw)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new $p:l.length>1?h=new Et:l.length===1?h=l[0]:h=new Rt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),xi(h,r),r.extensions&&cs(n,h,r),r.matrix!==void 0){const u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Et;n.name&&(r.name=s.createUniqueName(n.name)),xi(r,n),n.extensions&&cs(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof Hn||f instanceof zt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];zi[r.path]===zi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(zi[r.path]){case zi.weights:l=vr;break;case zi.rotation:l=xr;break;case zi.position:case zi.scale:l=_r;break;default:switch(n.itemSize){case 1:l=vr;break;case 2:case 3:default:l=_r;break}break}const h=s.interpolation!==void 0?xw[s.interpolation]:va,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const g=new l(c[f]+"."+zi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Rh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof xr?vw:bm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Tw(i,e,t){const n=e.attributes,s=new In;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){const h=Rh(or[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new L,c=new L;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){const b=Rh(or[f.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new ii;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Sd(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=Th[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ut.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),xi(i,e),Tw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?yw(i,e.targets,t):i})}var Ad=function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?e:i,r,a=WebAssembly.instantiate(o(s),{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var v=new Uint8Array(m.length),x=0;x<m.length;++x){var _=m.charCodeAt(x);v[x]=_>96?_-97:_>64?_-39:_+4}for(var A=0,x=0;x<m.length;++x)v[A++]=v[x]<60?n[v[x]]:(v[x]-60)*64+v[++x];return v.buffer.slice(0,A)}function c(m,v,x,_,A,M){var S=r.exports.sbrk,E=x+3&-4,w=S(E*_),y=S(A.length),C=new Uint8Array(r.exports.memory.buffer);C.set(A,y);var D=m(w,x,_,y,A.length);if(D==0&&M&&M(w,E,_),v.set(C.subarray(w,w+x*_)),S(w-S(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(m){var v={object:new Worker(m),pending:0,requests:{}};return v.object.onmessage=function(x){var _=x.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function g(m){for(var v="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(s))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+p.toString(),x=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(x),A=0;A<m;++A)u[A]=d(_);URL.revokeObjectURL(_)}function b(m,v,x,_,A){for(var M=u[0],S=1;S<u.length;++S)u[S].pending<M.pending&&(M=u[S]);return new Promise(function(E,w){var y=new Uint8Array(x),C=f++;M.pending+=m,M.requests[C]={resolve:E,reject:w},M.object.postMessage({id:C,count:m,size:v,source:y,mode:_,filter:A},[y.buffer])})}function p(m){a.then(function(){var v=m.data;try{var x=new Uint8Array(v.count*v.size);c(r.exports[v.mode],x,v.count,v.size,v.source,r.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(m){g(m)},decodeVertexBuffer:function(m,v,x,_,A){c(r.exports.meshopt_decodeVertexBuffer,m,v,x,_,r.exports[l[A]])},decodeIndexBuffer:function(m,v,x,_){c(r.exports.meshopt_decodeIndexBuffer,m,v,x,_)},decodeIndexSequence:function(m,v,x,_){c(r.exports.meshopt_decodeIndexSequence,m,v,x,_)},decodeGltfBuffer:function(m,v,x,_,A,M){c(r.exports[h[A]],m,v,x,_,r.exports[l[M]])},decodeGltfBufferAsync:function(m,v,x,_,A){return u.length>0?b(m,v,x,h[_],l[A]):a.then(function(){var M=new Uint8Array(m*v);return c(r.exports[h[_]],M,m,v,x,r.exports[l[A]]),M})}}}();const Ed=new WeakMap,Rw=i=>{let e=Ed.get(i);return e||(e=i.buildings.map(t=>{const n=t.ring.map(r=>r[0]),s=t.ring.map(r=>r[1]);return{ring:t.ring,kind:t.kind,top:Math.min(...t.ring.map(([r,a])=>At(i,r,a)))+t.h,box:[Math.min(...n),Math.max(...n),Math.min(...s),Math.max(...s)]}}),Ed.set(i,e),e)};function Td(i,e,t){const n=e.x,s=-e.z,r=t.x,a=-t.z,o=r-n,c=a-s,l=[Math.min(n,r),Math.max(n,r),Math.min(s,a),Math.max(s,a)];for(const h of Rw(i))if(!(h.box[1]<l[0]||h.box[0]>l[1]||h.box[3]<l[2]||h.box[2]>l[3])&&!(Math.min(e.y,t.y)>=h.top))for(let u=0;u<h.ring.length;u++){const[f,d]=h.ring[u],[g,b]=h.ring[(u+1)%h.ring.length],p=g-f,m=b-d,v=o*m-c*p;if(Math.abs(v)<1e-9)continue;const x=((f-n)*m-(d-s)*p)/v,_=((f-n)*c-(d-s)*o)/v;if(!(x<=.01||x>=.99||_<0||_>1)&&e.y+x*(t.y-e.y)<h.top)return h}return null}const Cw=i=>i.kind==="terminal"?"the terminal":i.kind==="hangar"?"a hangar":i.kind==="garage"?"a parking garage":"a building";let It,Aa,Ch;const vm=new Mn(1,1),_c=[];function Pw(i,e,t){It=i,Aa=e,Ch=t}function cr(i){if(!It||!Aa||!Ch)return Promise.resolve();const e=It.getRenderTarget();It.setRenderTarget(vm);try{return Lw(It,i,Ch,Aa)}catch(t){return console.warn("[settle] compile",t),Promise.resolve()}finally{It.setRenderTarget(e)}}function Lw(i,e,t,n){const s=i.compile(e,t,n),r=performance.now(),a=i.extensions.get("KHR_parallel_shader_compile")!==null;return new Promise(o=>{const c=()=>{for(const l of s){const h=i.properties.get(l).currentProgram;try{(!h||h.isReady())&&s.delete(l)}catch{s.delete(l)}}!s.size||performance.now()-r>1e4?o():setTimeout(c,10)};a?c():setTimeout(c,10)})}function xm(i){if(!It)return;const e=new Set;i.traverse(t=>{for(const n of[].concat(t.material??[]))for(const s of Object.values(n)){const r=s;if(!r?.isTexture||e.has(r))continue;e.add(r);const a=r.image;a&&(a.width??0)>0&&a.complete!==!1&&It.initTexture(r)}})}const Iw=new tn,_m=new Qt;_m.layers.enableAll();function Ea(i){if(!It)return;const e=[];i.traverse(l=>{e.push([l,l.visible,l.frustumCulled]),l.frustumCulled=!1;const h=l;l.visible=!(h.isPoints||h.isLine||h.isSprite||h.isInstancedMesh)});const t=i,n=!t.isScene,s=n?new ru:t,r=i.parent,a=s.overrideMaterial;s.overrideMaterial=Iw,n&&s.add(i);const o=It.getRenderTarget(),c=It.shadowMap.autoUpdate;It.shadowMap.autoUpdate=!1,It.setRenderTarget(vm);try{It.render(s,_m)}finally{It.setRenderTarget(o),It.shadowMap.autoUpdate=c,s.overrideMaterial=a,n&&(s.remove(i),r?.add(i));for(const[l,h,u]of e)l.visible=h,l.frustumCulled=u}}async function Dw(){if(!It||!Aa||!It.shadowMap.enabled)return;const i=new Map,e=new Set,t=[],n=r=>{let a=i.get(r);return a||(a=r.clone(),a.onBeforeCompile=r.onBeforeCompile,a.customProgramCacheKey=r.customProgramCacheKey,i.set(r,a)),a};Aa.traverse(r=>{const a=r;if(!(a.isMesh||r.isPoints||r.isLine||r.isSprite)||!a.material)return;const o=[].concat(a.material),c=a.geometry,l=o.map(u=>u.uuid).join()+r.type+!!r.instanceColor+(c?Object.keys(c.attributes).join()+Object.keys(c.morphAttributes).join():"");if(e.has(l))return;e.add(l);const h=r.clone(!1);h.material=Array.isArray(a.material)?a.material.map(n):n(a.material),t.push(h)});const s=[];for(let r=0;r<t.length&&(await ym("low programs",!0),!!It.shadowMap.enabled);r+=12){const a=new Et;a.add(...t.slice(r,r+12)),It.shadowMap.enabled=!1;try{s.push(cr(a))}finally{It.shadowMap.enabled=!0}}await Promise.all(s)}const la=[];let ha=null,Rd=0;function ic(i,e,t={}){la.push({name:i,run:e,...t})}const ym=(i,e=!1)=>new Promise(t=>ic(i,t,{quiet:e})),Nw=i=>"requestIdleCallback"in window?requestIdleCallback(i,{timeout:250}):setTimeout(i,0);function Uw(){if(ha||!la.length||performance.now()-Rd<16)return;const i=la.findIndex(t=>!t.when||t.when());if(i<0)return;const e=la.splice(i,1)[0];ha=e,Nw(async()=>{const t=performance.now();try{await e.run()}catch(n){console.warn("[settle]",e.name,n)}_c.push({at:Math.round(t),name:e.name,ms:Math.round(performance.now()-t)}),ha=null,Rd=performance.now()})}const Fw=()=>!!ha&&!ha.quiet||la.some(i=>!i.quiet&&(!i.when||i.when())),Ow={city:"Still loading the city…",planes:"Still painting the planes…",device:"Adjusting for this device…"},ua=new Map;function Cd(i,e){ua.set(i,e)}function Mm(i){ua.delete(i)}let ps=null,So=0,er=!1,wm=null;function kw(i){wm=i}function Bw(i){if(ps??=document.getElementById("settle"),!ps)return;const e=[...ua.values()].includes("device")?"device":ua.size?[...ua.values()][0]:Fw()?"city":wm?.()??null;e?(So||(So=i),i-So>1e3&&((!er||e==="device")&&(ps.textContent=Ow[e]),er||(ps.classList.add("show"),er=!0))):(So=0,er&&(ps.classList.remove("show"),er=!1))}const zw=()=>er&&ps?ps.textContent??"":"",Gw=15,Hw=1e3,Sm=45e3,Pd=25e3;function Vw(i){const e=Math.min(Math.max((i-Pd)/(Sm-Pd),0),1);return 1-e*e*(3-2*e)}function Ww(i){return i.lat!=null&&i.lon!=null&&(i.seen_pos??0)<=Gw}function jw(i,e,t,n){if(!(!i||e-i.t<=0||e-i.t>6e4||Math.hypot(t-i.x,n-i.y)<50))return(Math.atan2(t-i.x,n-i.y)*180/Math.PI+360)%360}const Xw=void 0;function Ld(i){const e=new Ze;for(const t of["position","normal","uv"]){const n=i.getAttribute(t);if(!n)continue;const s=new Float32Array(n.count*n.itemSize);for(let r=0;r<n.count;r++)for(let a=0;a<n.itemSize;a++)s[r*n.itemSize+a]=n.getComponent(r,a);e.setAttribute(t,new rt(s,n.itemSize))}i.index&&e.setIndex(i.index.clone());for(const t of i.groups)e.addGroup(t.start,t.count,t.materialIndex);return e}function Id(i,e){i.updateMatrixWorld(!0);const t=new Je().copy(i.matrixWorld).invert(),n=new Map,s=new Map;i.traverse(r=>{const a=r;if(!a.isMesh)return;const o=new Je().multiplyMatrices(t,a.matrixWorld);if(Array.isArray(a.material)){const f=new $e(Ld(a.geometry).applyMatrix4(o),a.material);f.castShadow=f.receiveShadow=!0,e.add(f);return}let c=Ld(a.geometry).applyMatrix4(o);if(c.getAttribute("normal")||(c.index&&(c=c.toNonIndexed()),c.computeVertexNormals()),!c.index){const f=c.getAttribute("position").count,d=f>65535?new Uint32Array(f):new Uint16Array(f);for(let g=0;g<f;g++)d[g]=g;c.setIndex(new rt(d,1))}c.getAttribute("uv")||c.setAttribute("uv",new We(new Float32Array(c.getAttribute("position").count*2),2));for(const f of Object.keys(c.attributes))["position","normal","uv"].includes(f)||c.deleteAttribute(f);c.clearGroups();const l=a.material,h=[l.type,l.color?.getHexString(),l.map?.uuid,l.roughnessMap?.uuid,l.metalnessMap?.uuid,l.normalMap?.uuid,l.roughness?.toFixed(2),l.metalness?.toFixed(2),l.side,l.transparent,l.opacity,l.vertexColors,l.emissive?.getHexString(),l.clearcoat].join("|"),u=s.get(h)??(s.set(h,l),l);(n.get(u)??n.set(u,[]).get(u)).push(c)});for(const[r,a]of n){const o=a.length===1?a[0]:ei(a);if(!o)continue;const c=new $e(o,r);c.castShadow=c.receiveShadow=!0,e.add(c)}}let Ao,qw=0;const gl=new Map;function Yw(i,e){Ao||(Ao=new Worker(new URL("/assets/simplify.worker-CfInnyGY.js",import.meta.url),{type:"module"}),Ao.onmessage=s=>{const r=s.data,a=gl.get(r.id);if(gl.delete(r.id),!a)return;if(r.error){console.warn("[cargo-road] simplify",r.error),a(null);return}const o=new Ze;o.setAttribute("position",new rt(r.pos,3)),o.setAttribute("normal",new rt(r.nrm,3)),o.setAttribute("uv",new rt(r.uv,2)),o.setIndex(new rt(r.index,1)),a(o)});const t=qw++,n=s=>new Float32Array(i.getAttribute(s).array);return new Promise(s=>{gl.set(t,s);const r=n("position"),a=n("normal"),o=n("uv"),c=i.index?Uint32Array.from(i.index.array):void 0;Ao.postMessage({id:t,pos:r,nrm:a,uv:o,index:c,share:e},[r.buffer,a.buffer,o.buffer,...c?[c.buffer]:[]])})}function Am(i){i.boundingSphere||i.computeBoundingSphere(),i.boundingBox||i.computeBoundingBox();for(const e of[...Object.values(i.attributes),i.index])e&&e.array&&(e.array=null);i.userData.freed=!0}const Kw=typeof screen<"u"&&Math.min(screen.width,screen.height)<=500;function $w(i){const e=new Set;i.traverse(t=>{for(const n of[].concat(t.material??[]))for(const s of Object.values(n)){const r=s;if(!r?.isTexture||e.has(r))continue;e.add(r);const a=r.image;if(a?.width){if(Kw&&a.width>256){const o=document.createElement("canvas");o.width=Math.round(a.width/2),o.height=Math.round(a.height/2),o.getContext("2d").drawImage(a,0,0,o.width,o.height),a.close?.(),r.image=o}r.onUpdate=()=>{const o=r.image;o.close?o.close():o.getContext&&(o.width=o.height=1),r.onUpdate=()=>{}}}}})}function Jw(i){const e=new Set,t=new Set,n=new Set;for(const s of[i.obj,i.fades])s?.traverse(r=>{const a=r;if(a.isMesh){a.userData.gone=!0,e.add(a.geometry);for(const o of[].concat(a.material)){t.add(o);for(const c of Object.values(o))c?.isTexture&&n.add(c)}}});e.forEach(s=>s.dispose()),t.forEach(s=>s.dispose()),n.forEach(s=>s.dispose())}function Zw(i,e,t){const n=Math.atan(i/Math.max(e,1))*180/Math.PI*60;return n>=6&&t>=8||n>=12&&t>=3||n>=16&&t>=-1?2:n>=3&&t>=4||n>=6&&t>=1.5?1:0}const Qw=["#8e8e93","#ff9f0a","#30d158"];function eS(i){if(i==="C17")return 52;const e=(i??"").slice(0,3);return{A38:80,B74:65,B77:65,A35:65,A34:65,B78:60,A33:60,B76:48,A30:48,A31:48,B73:36,B38:36,B39:36,A32:36,A20:36,A21:36,B75:36,E19:30,E29:30,BCS:30,E17:26,E75:26,E70:26,CRJ:25,CR9:25,DH8:25,AT7:25}[e]??35}const pi={obj:new Et,bottom:0,crown:new L,taxiAt:new L,navs:[],length:0,span:0,contacts:[]},Dd=()=>ym("plane model",!0),tS=new URLSearchParams(location.search).get("gloss")!=="0";function nS(i){const e=new Map;i.traverse(t=>{const n=t;if(!n.isMesh||Array.isArray(n.material))return;const s=n.material;if(!s.isMeshStandardMaterial||!s.map)return;let r=e.get(s);if(!r){const a=new jn;xt.prototype.copy.call(a,s),a.defines={STANDARD:"",PHYSICAL:""},a.clearcoat=1,a.clearcoatRoughness=.08,e.set(s,r=a)}n.material=r})}async function Nd(i,e=async()=>{}){const t=new Et;t.add(i),t.updateMatrixWorld(!0),t.traverse(B=>{const N=B;N.isMesh&&(N.castShadow=N.receiveShadow=!0)}),tS&&nS(t);const n=[];t.traverse(B=>{B.name.startsWith("gear-")&&n.push(B)});const s=[];for(const B of n){const N=new In().setFromObject(B),z=N.getCenter(new L),U=new Et;U.name="pivot-"+B.name,U.position.set(z.x,N.max.y,z.z),t.add(U),U.updateMatrixWorld(!0),U.attach(B),s.push(U)}const r=new In().setFromObject(t).min.y;for(const B of s)B.removeFromParent();const a=new In().setFromObject(t),o=a.getSize(new L);for(const B of s)t.add(B);const c=a.getCenter(new L),l=o.x,h=Math.min(l*.044,3.2);let u=1/0,f=0,d=0,g=1/0,b=-1/0,p=-1/0;t.updateMatrixWorld(!0);const m=new L;t.traverse(B=>{const N=B,z=N.isMesh?N.geometry.getAttribute("position"):void 0;if(z)for(let U=0;U<z.count;U+=1)m.fromBufferAttribute(z,U).applyMatrix4(N.matrixWorld),Math.abs(m.z)>a.max.z-.6&&(u=Math.min(u,m.y),f+=m.x,d++),Math.abs(m.z)<.6&&m.y<c.y+o.y*.1&&m.x>b&&(b=m.x,g=m.y),Math.abs(m.z)<1&&Math.abs(m.x-c.x)<1&&m.y>p&&(p=m.y)}),await e();const v=d?f/d:c.x+o.x*.12,x=d?u+.15:c.y;isFinite(b)||(b=a.max.x,g=c.y);const _=[{at:new L(v,x,a.max.z-.3),color:16722474,kind:"steady"},{at:new L(v,x,a.min.z+.3),color:2817882,kind:"steady"},{at:new L(b+.1,g,0),color:16777215,kind:"steady"},{at:new L(c.x,a.min.y+o.y*.42,0),color:16724e3,kind:"beacon"},{at:new L(c.x-o.x*.05,a.min.y+.3,0),color:16724e3,kind:"beacon"},{at:new L(v,x,a.max.z-.2),color:16777215,kind:"strobe"},{at:new L(v,x,a.min.z+.2),color:16777215,kind:"strobe"}];for(const B of[h+.8,-(h+.8)])_.push({at:new L(a.min.x+l*.42,-h*.6,B),color:16777215,kind:"landing"});const A=s.find(B=>B.name.includes("nose")),M=A?A.position.x-.25:a.min.x+l*.12;let S=1/0;t.traverse(B=>{const N=B,z=N.isMesh?N.geometry.getAttribute("position"):void 0;if(z){for(let U=B;U;U=U.parent)if(U.name.startsWith("pivot")||U.name.startsWith("gear"))return;for(let U=0;U<z.count;U++)m.fromBufferAttribute(z,U).applyMatrix4(N.matrixWorld),Math.abs(m.x-M)<.6&&Math.abs(m.z)<1&&(S=Math.min(S,m.y))}});const E=new L(M,isFinite(S)?Math.max(r+.6,Math.min(r+2.2,S-.3)):r+2.2,0);_.push({at:E,color:16774617,kind:"taxi"});const w=s.map(B=>[B.position.x,r]);await e();const y=new Et;for(const B of s){B.removeFromParent();const N=new Et;N.name=B.name,N.position.copy(B.position),Id(B,N),y.add(N)}await e();const C=new Et;C.name="hi",Id(t,C),y.add(C);const D=new Et;D.name="lo",D.visible=!1;const F=new Et;F.name="shade";const G=new tn({colorWrite:!1});for(const B of C.children){B.castShadow=!1;const N=new $e(B.geometry,B.material);N.castShadow=!1,N.receiveShadow=!0,D.add(N);const z=new $e(B.geometry,G);z.castShadow=!0,z.receiveShadow=!1,z.layers.set(1),F.add(z),!Array.isArray(B.material)&&B.geometry.groups.length===0&&(B.geometry.index?.count??B.geometry.getAttribute("position").count)>=3e3&&Yw(B.geometry,.2).then(U=>{!U||B.userData.gone||(N.geometry=U,z.geometry=U,ic("simplified body",()=>{Ea(new $e(U)),Ea(new $e(B.geometry)),Am(B.geometry)},{quiet:!0}))})}return y.add(D,F),{obj:y,bottom:r,crown:new L(c.x,isFinite(p)?p:c.y,0),taxiAt:E,navs:_,length:o.x,span:o.z,contacts:w}}const Ys=2e4;function iS(i,e){const t=i?.cr?.fade;if(!t)return 1;const n=Math.min(t[0]!=null?(e-t[0])/2e4:1,t[1]!=null?(t[1]-e)/2e4:1);return Math.min(Math.max(n,0),1)}const sS=typeof location<"u"&&new URLSearchParams(location.search).has("dev"),rS=i=>i.cr?.look?.type??(i.t?q1[i.t]??i.t:""),mi=.3048,qr=.514444,aS=28.5;class oS{constructor(e,t,n){this.scene=e,this.stage=t,this.labels=n,this.leaders=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.leaders.classList.add("leaders"),n.appendChild(this.leaders)}fallback;protos=new Map;asked=new Set;glow=ti();night=0;selected=null;showLabels=!0;leaders;live=new Map;extra;showGhosts=!1;ghostOffset=0;summonId;async load(e){const t=await new _d().setMeshoptDecoder(Ad).loadAsync(e);t.scene.traverse(n=>{const s=n;if(s.isMesh)for(const r of[s.material].flat())r.map&&(r.map.anisotropy=8)}),this.fallback=await Nd(t.scene),this.dressed=this.dress(this.fallback),this.dressed.add(new bh(new $o({map:this.smoke,transparent:!0,depthWrite:!1,opacity:0})))}dressed;warmUp(){return this.fallback&&this.dressed?Promise.all([this.warm(this.fallback),cr(this.dressed)]):Promise.resolve()}protoFor(e){const t=this.protos.get(e.key);return t===void 0?pi:t??this.fallback??pi}renderer;loading=!0;buildStats(){const e=new Set([...this.live.values()].filter(t=>Math.hypot(t.shown.x,t.shown.z)<4e3).map(t=>t.key));return{wanted:e.size,done:[...e].filter(t=>this.protos.has(t)).length}}async warm(e){if(!this.renderer)return;const t=e.obj;Ea(t),xm(t);const n=new Et;t.traverse(s=>{const r=s;if(!r.isMesh||Array.isArray(r.material))return;const a=r.material.clone();a.transparent=!0,a.opacity=0;const o=new $e(r.geometry,a);o.castShadow=r.castShadow,o.receiveShadow=r.receiveShadow,n.add(o)}),e.fades=n,await Promise.all([cr(t),cr(n)])}loader=new _d().setMeshoptDecoder(Ad);async fetchModel(e){try{const t=(await this.loader.loadAsync(e)).scene;return $w(t),t}catch(t){return console.warn("[cargo-road] model",e,t),null}}used=new Map;swept=0;sweep(){const e=Date.now();for(const s of this.live.values())this.used.set(s.key,e);if(e-this.swept<1e4)return;this.swept=e;const t=Number(new URLSearchParams(location.search).get("evict")??120)*1e3,n=new Set([...this.live.values()].map(s=>s.proto));for(const[s,r]of this.protos)!r||r===pi||r===this.fallback||n.has(r)||e-(this.used.get(s)??0)<t||(this.protos.delete(s),this.asked.delete(s),this.used.delete(s),Jw(r),_c.push({at:Math.round(performance.now()),name:"model let go",ms:0}))}building=!1;tries=new Map;buildNext(){if(this.building)return;let e,t=1/0;for(const s of this.live.values()){if(this.protos.has(s.key)||this.asked.has(s.key))continue;const r=Math.hypot(s.shown.x,s.shown.z);r<t&&(t=r,e=s)}if(!e)return;const n=e.key;this.asked.add(n),this.building=!0,(typeof e.want=="string"?this.fetchModel(e.want):Xw.model(...e.want)).then(async s=>{const r=s?await Nd(s,this.loading?void 0:Dd):null;if(r)this.loading||await Dd(),await this.warm(r),this.protos.set(n,r),this.tries.delete(n);else if(typeof e.want=="string"){const a=(this.tries.get(n)??0)+1;this.tries.set(n,a),setTimeout(()=>this.asked.delete(n),Math.min(6e4,5e3*2**(a-1)))}else this.protos.set(n,null);setTimeout(()=>{this.building=!1},this.loading?0:150)})}dress(e){const t=e.obj.clone(!0);if(e!==pi){const n=[];t.traverse(s=>{const r=s;if(!r.isMesh||Array.isArray(r.material))return;const a=r.material.clone();a.transparent=!0,a.opacity=0,n.push([r,r.material,a]),r.material=a}),t.userData.fade={start:performance.now()/1e3,swaps:n}}return t.userData.phases=e.navs.map(()=>Math.random()),t.add(lS(e.navs.filter(n=>n.kind==="landing").map(n=>n.at)),hS(this.glow,e.taxiAt,e.bottom)),t}en(e,t){const[n,s]=this.stage.origin;return[(t-s)*Math.cos(n*Math.PI/180)*111320,(e-n)*110540]}shadowRange={m:1500,agl:300};onFeed;summonUntil=Number(localStorage.getItem("summonUntil")??0);summonedLast=0;async poll(){const e=new URLSearchParams;this.showGhosts&&this.ghostOffset&&e.set("ghostOffset",String(this.ghostOffset));const t=this.summonId&&(Date.now()<this.summonUntil||this.summonedLast>0)?Eh(`/summoned?summon=${encodeURIComponent(this.summonId)}`).then(f=>f.ok?f.json():{}).catch(()=>({})):Promise.resolve({}),n=await Eh(e.size?`/feed?${e}`:"/feed");if(!n.ok)throw new Error(`feed ${n.status}`);const s={...await n.json(),...await t};this.summonedLast=s.summoned?.length??0;for(const f of[...s.ac??[],...s.ghosts??[],...s.summoned??[]]){const d=f.cr?.look;d?.model&&(d.model=bd(d.model)),d?.drawing&&(d.drawing=bd(d.drawing))}const[r,a]=s.origin?this.en(s.origin[0],s.origin[1]):[0,0];if(r||a)for(const f of s.ac??[]){const d=f.cr;d&&(d.trail&&(d.trail=d.trail.map((g,b)=>b%3===1?g+r:b%3===2?g+a:g)),d.taxi?.route&&(d.taxi.route=d.taxi.route.map((g,b)=>g+(b%2?a:r))),d.taxi?.target&&(d.taxi.target={...d.taxi.target,x:d.taxi.target.x+r,y:d.taxi.target.y+a}))}this.onFeed?.(s);const o=s.now??Date.now();let c=0;const l=this.showGhosts?(s.ghosts??[]).filter(f=>f.ghost):[],h=(s.summoned??[]).filter(f=>f.summon);this.dropGhosts(new Set([...l,...h].map(f=>f.hex)));for(const f of[...s.ac??[],...this.extra?.(o)??[],...l,...h]){if(!Ww(f)){const U=this.live.get(f.hex);U?.fixes.at(-1)?.ground&&(U.seen=Date.now());continue}const d=f.cr,[g,b]=d?this.en(d.lat,d.lon):this.en(f.lat,f.lon);if(Math.hypot(g,b)>25e3)continue;const p=f.nav_qnh,m=f.alt_geom!=null?f.alt_geom*mi+aS:typeof f.alt_baro=="number"?f.alt_baro*mi-(p?(1013.25-p)*8.3:0):0,v=At(this.stage,g,b),x=this.live.get(f.hex)?.fixes.at(-1),_=o-(f.seen_pos??0)*1e3,A=f.alt_baro!=="ground"&&!!x?.ground&&m-this.stage.groundM-v<15&&(f.baro_rate??0)<300,M=d?d.ground||A:f.alt_baro==="ground"||A,S=M?v:Math.max(d?.h??m-this.stage.groundM,v),E=f.track??f.true_heading??(M?void 0:jw(x,_,g,b))??(x?x.trk*180/Math.PI:0),w={t:_,x:g,y:b,z:S,v:(f.gs??0)*qr,trk:E*Math.PI/180,climb:M?0:d?.vs??(f.baro_rate??f.geom_rate??0)*mi/60,ground:M,...M&&f.true_heading!=null?{hdg:f.true_heading*Math.PI/180}:{}};let y=this.live.get(f.hex);const C=f.cr?.look;let D="",F;if(C?.model&&(D=C.key,F=C.model),y&&F&&D!==y.key&&(y.key=D,y.want=F),!y&&this.fallback){if(!F)continue;const U={key:D,want:F},ee=this.protoFor(U),he=this.dress(ee);this.scene.add(he);const ne=document.createElement("div");ne.className="tag",this.labels.appendChild(ne),y={key:D,want:F,proto:ee,hex:f.hex,name:"",label:"",labelHead:"",obj:he,fixes:[],shown:new L(g,S,-b),heading:w.trk,pitch:0,ground:M,seen:Date.now(),tag:ne},this.live.set(f.hex,y)}if(!y)continue;const G=this.protoFor(y);if(G!==y.proto&&!(G===pi&&y.proto!==pi)){const U=this.dress(G);U.position.copy(y.obj.position),U.rotation.copy(y.obj.rotation),this.scene.remove(y.obj),this.scene.add(U),y.obj=U,y.proto=G,y.casts=void 0}const B=y.fixes[y.fixes.length-1],N=f.true_heading!=null&&f.track!=null&&!M?Ks(f.true_heading*Math.PI/180,f.track*Math.PI/180):null;y.crab=N!=null&&Math.abs(N)<=30*Math.PI/180?(y.crab??0)+(N-(y.crab??0))*.35:0;const z=!B||w.t-B.t>=Hw;if(B&&z&&B.ground!==w.ground&&(y.phase=w.ground?"arriving":"leaving"),!B&&M){const U=f.cr?.trail??[],ee=[];for(let ne=0;ne+2<U.length;ne+=3)U[ne]<w.t-1e3&&U[ne]>w.t-6e4&&ee.push({t:U[ne],x:U[ne+1],y:U[ne+2],z:At(this.stage,U[ne+1],U[ne+2]),v:0,trk:w.trk,climb:0,ground:!0});const he=[...ee,w];for(let ne=0;ne<ee.length;ne++){const H=he[ne+1],Q=H.x-ee[ne].x,j=H.y-ee[ne].y;ee[ne].v=Math.hypot(Q,j)/Math.max((H.t-ee[ne].t)/1e3,.5),ee[ne].trk=Math.atan2(Q,j)}y.fixes.push(...ee)}z&&(y.fixes.push(w),y.curveChanged=!0,y.fixes.length>10&&y.fixes.splice(0,y.fixes.length-10)),B||y.shown.copy(this.at(y,Date.now()-Ys).pos),y.seen=Date.now(),y.ac=f,y.ghost=f.ghost,y.summon=f.summon,y.name=f.summon?f.summon.airline:(f.flight??f.r??f.hex).trim(),y.labelHead=f.ghost?`<i class="gh">GHOST</i> ${Yr(y.name)}<small>${f.ghost.year} · ${Yr(f.ghost.from)} → ${Yr(f.ghost.to)}`:f.summon?`<i class="sm">SUMMONED</i> ${Yr(f.summon.airline)}<small>${[f.summon.scheme,f.summon.typeName].filter(Boolean).map(U=>Yr(U)).join(" · ")}`:`${y.name}<small>${f.staged?"staged · ":""}${rS(f)}`,y.tag.classList.toggle("ghost",!!f.ghost),y.tag.classList.toggle("summon",!!f.summon),!f.ghost&&!f.summon&&c++}const u=f=>{const d=f.fixes.at(-1);return Date.now()-f.seen>Ys+4e4||!f.ghost&&!f.summon&&!!d&&!d.ground&&o-d.t>Sm};for(const[f,d]of this.live)u(d)&&(this.scene.remove(d.obj),d.pool&&this.scene.remove(d.pool),d.tag.remove(),this.live.delete(f));return this.sweep(),c}fadeOut(e,t){let n=e.obj.userData.out;if(t>=1){if(n){for(const[s,r,a]of n)s.material=r,a.dispose();e.obj.userData.out=void 0}return}if(!n){n=[];const s=r=>!!r&&r!==e.obj&&(r.name==="shade"||!!r.userData.beam||!!r.userData.pool||s(r.parent));e.obj.traverse(r=>{const a=r;if(!a.isMesh||Array.isArray(a.material)||s(a))return;const o=a.material.clone();o.transparent=!0,n.push([a,a.material,o]),a.material=o}),e.obj.userData.out=n}for(const[,s,r]of n)r.opacity=s.opacity*t}dropGhosts(e){for(const[t,n]of this.live)(n.ghost||n.summon)&&!e.has(t)&&(this.scene.remove(n.obj),n.pool&&this.scene.remove(n.pool),n.tag.remove(),this.live.delete(t))}setGhosts(e){this.showGhosts=e,e||this.dropGhosts(new Set([...this.live.values()].filter(t=>t.summon).map(t=>t.hex)))}at(e,t){const n=e.fixes,s=Math.max(0,n.findLastIndex(u=>u.t<=t)),r=n[s],a=n[s+1];if(a&&a.t-r.t>500&&a.t-r.t<9e4&&t>=r.t){const u=(a.t-r.t)/1e3,f=(t-r.t)/(a.t-r.t),d=f*f*f-2*f*f+f,g=-2*f*f*f+3*f*f,b=f*f*f-f*f;let p=[Math.sin(r.trk)*r.v,Math.cos(r.trk)*r.v],m=[Math.sin(a.trk)*a.v,Math.cos(a.trk)*a.v];if(r.ground&&a.ground&&r.v<40*qr&&a.v<40*qr){const D=Math.hypot(a.x-r.x,a.y-r.y),F=2*D/u,G=(B,N,z)=>{const U=N&&B.t-N.t<3e4?N:B,ee=z&&z.t-B.t<3e4?z:B,he=ee.x-U.x,ne=ee.y-U.y,H=Math.hypot(he,ne),Q=Math.min(B.v,F);return H>.5&&Q>.3?[he/H*Q,ne/H*Q]:[0,0]};p=G(r,n[s-1],a),m=G(a,r,n[s+2])}const v=r.x+p[0]*d*u+(a.x-r.x)*g+m[0]*b*u,x=r.y+p[1]*d*u+(a.y-r.y)*g+m[1]*b*u,_=r.z+r.climb*d*u+(a.z-r.z)*g+a.climb*b*u,A=3*f*f-4*f+1,M=-6*f*f+6*f,S=3*f*f-2*f,E=p[0]*A*u+(a.x-r.x)*M+m[0]*S*u,w=p[1]*A*u+(a.y-r.y)*M+m[1]*S*u,y=Math.hypot(E,w)>.5?Math.atan2(E,w):r.trk+Ks(a.trk,r.trk)*f,C=r.hdg!=null&&a.hdg!=null?r.hdg+Ks(a.hdg,r.hdg)*f:void 0;return{pos:new L(v,_,-x),trk:y,climb:r.climb+(a.climb-r.climb)*f,ground:r.ground&&a.ground,v:r.v+(a.v-r.v)*f,hdg:C}}const o=t<r.t?r:n[n.length-1],c=o.ground?Math.max(0,Math.min((t-o.t)/1e3,300)):Math.max(-Ys,Math.min((t-o.t)/1e3,300));let l=o.v*c,h=o.v;if(o.ground&&o.v<40*qr)l=o.v*3*(1-Math.exp(-c/3)),h=o.v*Math.exp(-c/3);else if(o.ground){const u=Math.max(2,o.v/6),f=o.v/u,d=Math.min(c,f);l=o.v*d-u*d*d/2,h=o.v-u*d}return{pos:new L(o.x+Math.sin(o.trk)*l,o.z+o.climb*c,-(o.y+Math.cos(o.trk)*l)),trk:o.trk,climb:o.climb,ground:o.ground,v:h,hdg:o.hdg}}busyNear(e){for(const t of this.live.values()){if((t.fixes[t.fixes.length-1]?.v??0)<3)continue;const s=t.obj.position.distanceTo(e);if(s<300||!t.ground&&s<1500)return!0}return!1}pick(e,t,n,s,r){for(const d of this.tagRects)if(e>=d.r[0]-4&&e<=d.r[2]+4&&t>=d.r[1]-4&&t<=d.r[3]+4)return d.hex;const a=new PM;a.setFromCamera(new re(e/s*2-1,1-t/r*2),n);const o=[...this.live.values()].map(d=>d.obj),c=d=>{for(;d;d=d.parent)if(!d.visible||d.userData.pool||d.userData.beam)return!1;return!0},l=[];for(const d of o)d.traverse(g=>{g.isMesh&&!g.geometry.userData.freed&&l.push(g)});const h=a.intersectObjects(l,!1).find(d=>d.object.isMesh&&!d.object.isSprite&&c(d.object));if(h)for(const d of this.live.values()){let g=h.object;for(;g&&g!==d.obj;)g=g.parent;if(g)return d.hex}let u=null;const f=new L;for(const d of this.live.values())for(const g of[2,25]){if(f.set(d.shown.x,d.shown.y+g,d.shown.z).project(n),f.z>1)continue;const b=Math.hypot((f.x+1)/2*s-e,(1-f.y)/2*r-t-(g===25?-12:0));b<40&&(!u||b<u.d)&&(u={hex:d.hex,d:b})}return u?.hex??null}groundHeading(e,t,n,s){const r=e.gh&&s>=e.gh.at&&s-e.gh.at<5?e.gh:void 0;if(!t.ground&&(!r||s-r.groundAt>8))return e.gh=void 0,null;const a=this.at(e,n-500).pos,o=(t.pos.x-a.x)/.5,c=-(t.pos.z-a.z)/.5,l=Math.hypot(o,c),h=e.ac?.cr?.nose,u=Math.atan2(o,c),f=r&&l<4&&Math.abs(Ks(u,r.heading))>120*Math.PI/180,d=h!=null&&l<1?h*Math.PI/180:t.ground&&t.hdg!=null?t.hdg:l>1?f?u+Math.PI:u:h!=null?h*Math.PI/180:r?.heading??t.trk;let g=d,b=!1,p;if(r){const m=Ks(d,r.heading),v=(30-22*bt.clamp((l-8)/32,0,1))*Math.PI/180*(s-r.at);if(!t.ground||r.turning)b=!t.ground||Math.abs(m)>.5*Math.PI/180;else if(Math.abs(m)>3*Math.PI/180){const x=m>0?1:-1;p=r.off?.side===x?r.off:{since:s,side:x},b=s-p.since>=.6,b&&(p=void 0)}g=b?r.heading+bt.clamp(m,-v,v):r.heading}return e.gh={heading:g,at:s,groundAt:t.ground?s:r?.groundAt??s,turning:b,off:p},g}lightN=0;lightPos=new Float32Array(3*600);lightCol=new Float32Array(3*600);lightSize=new Float32Array(600);lightGeo=(()=>{const e=new Ze;return e.setAttribute("position",new rt(this.lightPos,3)),e.setAttribute("color",new rt(this.lightCol,3)),e.setAttribute("psize",new rt(this.lightSize,1)),e})();lightsObj;light(e,t,n,s){if(this.lightN>=600)return;const r=this.lightN++,a=new Ae(t);this.lightPos.set([e.x,e.y,e.z],r*3),this.lightCol.set([a.r*n,a.g*n,a.b*n],r*3),this.lightSize[r]=s}lightsDone(){if(!this.lightsObj){const e=new wn({size:1,vertexColors:!0,map:this.glow,transparent:!0,blending:an,depthWrite:!1});e.onBeforeCompile=t=>{t.vertexShader=`attribute float psize;
`+t.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},this.lightsObj=new Sn(this.lightGeo,e),this.lightsObj.frustumCulled=!1,this.scene.add(this.lightsObj)}this.lightGeo.setDrawRange(0,this.lightN);for(const e of["position","color","psize"])this.lightGeo.getAttribute(e).needsUpdate=!0}orbN=0;orbPos=new Float32Array(3*300);orbSize=new Float32Array(300);orbCol=new Float32Array(3*300);orbGeo=(()=>{const e=new Ze;return e.setAttribute("position",new rt(this.orbPos,3)),e.setAttribute("psize",new rt(this.orbSize,1)),e.setAttribute("color",new rt(this.orbCol,3)),e})();orbObj;orbDay=Fd(!1);orbNight=Fd(!0);orb(e,t,n){if(this.orbN>=300)return;const s=this.orbN++,r=new Ae(n);this.orbPos.set([e.x,e.y,e.z],s*3),this.orbSize[s]=t*Math.min(devicePixelRatio,2),this.orbCol.set([r.r,r.g,r.b],s*3)}orbsDone(){if(!this.orbObj){const e=new wn({size:1,map:this.orbDay,vertexColors:!0,sizeAttenuation:!1,transparent:!0,depthWrite:!1});e.onBeforeCompile=t=>{t.vertexShader=`attribute float psize;
`+t.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},this.orbObj=new Sn(this.orbGeo,e),this.orbObj.frustumCulled=!1,this.orbObj.renderOrder=3,this.scene.add(this.orbObj)}this.orbObj.material.map=this.night>.5?this.orbNight:this.orbDay,this.orbGeo.setDrawRange(0,this.orbN),this.orbGeo.getAttribute("position").needsUpdate=!0,this.orbGeo.getAttribute("psize").needsUpdate=!0,this.orbGeo.getAttribute("color").needsUpdate=!0}poolTex=fS();puffs=[];smoke=ti();puff(e,t){const n=performance.now()/1e3,s=new L(Math.cos(e.heading),0,Math.sin(e.heading)).multiplyScalar(e.proto.span*.35);for(const[r,a]of[[0,0],[1,.15],[-1,.15]]){const o=new bh(new $o({map:this.smoke,color:new Ae(.88,.88,.88),transparent:!0,depthWrite:!1,opacity:0})),c=new L(e.shown.x,t+.8,e.shown.z).addScaledVector(s,r);o.position.copy(c),this.scene.add(o),this.puffs.push({sp:o,at:n,start:c,lag:a})}}puffFrame(e,t,n){this.puffs=this.puffs.filter(s=>{const r=(e-s.at-s.lag)/3.5;if(r>=1)return this.scene.remove(s.sp),s.sp.material.dispose(),!1;const a=Math.max(r,0),o=1.5+5.5*Math.sqrt(a),c=t.fov*Math.PI/180/n*s.sp.position.distanceTo(t.position);return s.sp.position.set(s.start.x,s.start.y+2.5*a,s.start.z),s.sp.scale.setScalar(Math.max(o,2.5*c)),s.sp.material.opacity=r<0?0:.55*(1-a)**1.5*(1-.65*this.night),!0})}blips(e=2){return[...this.live.values()].map(t=>({id:t.hex,name:t.ghost?"Ghost":t.summon?"Summoned":t.name,bearing:(Math.atan2(t.shown.x,-t.shown.z)*180/Math.PI+360)%360,track:t.heading*180/Math.PI,km:Math.hypot(t.shown.x,t.shown.z)/1e3,ground:t.ground,upM:t.shown.y+4-e,sel:t.hex===this.selected,vis:t.vis??0}))}frame(e,t,n){const s=performance.now()/1e3,r=new L,a=performance.timeOrigin+performance.now()-Ys;this.buildNext(),this.puffFrame(s,e,n),this.lightN=0,this.orbN=0;const o=[];for(const c of this.live.values()){if(!c.fixes.length)continue;const l=this.protoFor(c);if(l!==c.proto){const se=this.dress(l);this.scene.remove(c.obj),this.scene.add(se),c.obj=se,c.proto=l,c.casts=void 0}const h=this.at(c,a),u=At(this.stage,h.pos.x,-h.pos.z);(h.ground||h.pos.y<u)&&(h.pos.y=u);const f=h.pos.clone(),d=c.last!==void 0&&s-c.last<1;if(d||(c.off=void 0,c.armed=!1),d&&c.lastRaw&&c.lastT!==void 0&&c.curveChanged){const se=this.at(c,c.lastT),Ue=se.pos,ie=At(this.stage,Ue.x,-Ue.z);(se.ground||Ue.y<ie)&&(Ue.y=ie);const Se=c.lastRaw.clone().sub(Ue);if(Se.length()>.5){const He=(c.off?c.off.v.clone().multiplyScalar(Ud(c.off,s)):new L).add(Se),Re=Math.max(h.v,5);c.off={v:He,at:s,secs:Math.min(60,Math.max(7,3*He.length()/Re))}}}if(c.curveChanged=!1,c.lastRaw=f,c.lastT=a,c.last=s,c.off){const se=Ud(c.off,s);h.pos.addScaledVector(c.off.v,se),se<=0&&(c.off=void 0)}const g=At(this.stage,h.pos.x,-h.pos.z);if(h.pos.y=h.ground?g:Math.max(h.pos.y,g),h.ground&&!c.ground&&d&&c.shown.y-g>.05&&(c.settle={h:Math.min(c.shown.y-g,3),at:s},c.off&&(c.off.v.y=0)),c.settle){const se=1-(s-c.settle.at)/.6;se>0&&h.ground?h.pos.y=g+c.settle.h*se*se:c.settle=void 0}c.shown.copy(h.pos),c.heading=this.groundHeading(c,{...h,pos:f},a,s)??h.trk,c.ground=h.ground;const b=h.v,p=h.pos.y-u,m=h.climb*60/mi,v=b/qr,x=!h.ground&&v>60&&m<-50&&p>.3,_=h.ground||p<2.4&&m<300&&!x,A=se=>bt.clamp(se,0,1);let M=_?0:Math.atan2(h.climb,Math.max(b,30))+(2.5+2.5*A((250-v)/80)+3*A((m-300)/1200))*Math.PI/180;if(x&&p<12&&(M+=2*A((12-p)/10)*Math.PI/180),p<3&&v>80){const se=this.at(c,a+3500),Ue=se.pos.y-At(this.stage,se.pos.x,-se.pos.z);!se.ground&&Ue>1.5&&(M=Math.max(M,9*Math.PI/180))}!_&&m>300&&p<60&&v>80&&(M=Math.max(M,9*Math.PI/180));const S=Math.min(s-(c.pitchAt??s),.5);c.pitchAt=s;const E=(_&&M<c.pitch&&v>40?1.5:3)*Math.PI/180*S;c.pitch+=bt.clamp((M-c.pitch)*(1-Math.exp(-S/1.2)),-E,E),c.obj.position.set(c.shown.x,c.shown.y-c.proto.bottom,c.shown.z);const w=c.shown.y-u;c.proto.length&&(c.pool||(c.pool=new $e(uS,new tn({map:this.poolTex,color:0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),c.pool.renderOrder=1,this.scene.add(c.pool)),c.pool.position.set(c.shown.x,u+.15,c.shown.z),c.pool.rotation.set(-Math.PI/2,0,-c.heading),c.pool.scale.set(c.proto.span*.45,c.proto.length,1),c.pool.material.opacity=.5*(.5+.5*(1-this.night))*Math.max(0,1-w/40)*(c.alpha??1),c.pool.visible=w<40),w>3?c.armed=!0:c.armed&&w<=2.25&&(c.armed=!1,h.climb<=.5&&this.puff(c,u)),c.lastAgl=w;const y=c.fixes[c.fixes.length-1],C=c.ghost||c.summon?iS(c.ac,Date.now()-Ys):y.ground?1:Vw(Date.now()-y.t),D=c.alpha=C<(c.alpha??1)?C:Math.min(C,(c.alpha??1)+S),F=c.obj.userData.fade;if(F){const se=Math.min((s-F.start)/1,1),Ue=se>=1&&D>=1;for(const[ie,Se,Le]of F.swaps)Le.opacity=Se.opacity*se*se*(3-2*se)*D,Ue&&(ie.material=Se,Le.dispose());Ue&&(c.obj.userData.fade=void 0)}else this.fadeOut(c,D);const G=this.at(c,a-1e3).trk,B=Ks(h.trk,G);let N=_?0:Math.atan(b*B/9.81);Math.abs(N)<3*Math.PI/180&&(N=0),N=bt.clamp(N,-35*Math.PI/180,35*Math.PI/180),c.roll=(c.roll??0)+(N-(c.roll??0))*(1-Math.exp(-S/1.5)),c.crabNow=(c.crabNow??0)+((_?0:c.crab??0)-(c.crabNow??0))*(1-Math.exp(-S/2)),c.seed??=[...c.hex].reduce((se,Ue)=>se*31+Ue.charCodeAt(0)&65535,0)/6553.6;const z=(se,Ue)=>Math.sin(s*2*Math.PI/se+c.seed*Ue),U=A((6e3-(h.pos.y+this.stage.groundM)/mi)/5e3),ee=(_?0:(.25+.75*U)*(c.hex===this.selected?1.4:.8))*Math.PI/180,he=ee*(1.3*z(5.3,1.7)+.6*z(2.9,3.1)+.3*z(1.7,5.3)),ne=ee*(.35*z(6.1,2.3)+.2*z(3.7,4.1)),H=ee*(.4*z(7.3,2.9)+.2*z(4.3,1.3));if(c.obj.rotation.set(0,-(Math.PI/2+c.heading+c.crabNow+H),0),c.obj.rotateZ(-(c.pitch+ne)),c.obj.rotateX(-(c.roll+he)),c.proto.contacts.length&&w<5){const se=-(c.pitch+ne),Ue=Math.min(...c.proto.contacts.map(([ie,Se])=>ie*Math.sin(se)+Se*Math.cos(se)));c.obj.position.y+=Math.max(0,c.proto.bottom-Ue)*(1-w/5)}sS&&this.checkGrounded(c,h,u,f,a);const Q=h.ground&&v<1.5,j=h.ground&&v>=35,te=new re(e.position.x-c.shown.x,-(e.position.z-c.shown.z)),Y=new re(Math.sin(c.heading),Math.cos(c.heading)),J=c.shown.distanceTo(e.position),Z=te.length()>1?te.clone().normalize().dot(Y):0;let oe=0;if((!h.ground||j)&&c.shown.y/mi<1e4&&b>(j?10:30)){const se=bt.clamp((Z-.7)/.27,0,1),Ue=bt.clamp((25e3-J)/21e3,0,1);oe=Math.max(se*se*(.25+.75*Ue),j?.35:.2)}const ve=Math.cos(35*Math.PI/180),we=bt.clamp((Z-ve)/(1-ve),0,1),$=h.ground&&!Q&&this.night>.05,le=Math.max(c.shown.y,0)/mi,I=h.climb*60/mi,Ee=I>300||c.phase==="leaving"&&le<3e3&&I>-300,me=h.ground?1:bt.clamp(Ee?(350-le)/250:(2200-le)/400,0,1),_e=e.fov*Math.PI/180/n*c.obj.position.distanceTo(e.position);for(const se of c.obj.children){if(se.name.startsWith("pivot-gear")){se.visible=me>.02,se.scale.y=Math.max(me,.02);continue}if(se.userData.beam){const Ue=se.material;Ue.uniforms.k.value=oe*this.night*D,se.visible=oe*this.night*D>.01;continue}if(se.userData.pool){se.material.opacity=.5*this.night*D,se.visible=$;continue}}const xe=c.shown.distanceTo(e.position)<this.shadowRange.m&&(c.lastAgl??0)<this.shadowRange.agl&&D>.6;if(xe!==c.casts){c.casts=xe;const se=c.obj.getObjectByName("shade");se&&(se.visible=xe);for(const Ue of c.obj.children)Ue.name.startsWith("pivot")&&Ue.traverse(ie=>{ie.isMesh&&(ie.castShadow=xe)})}c.obj.updateMatrixWorld();const Ge=c.asPlane===!1?[]:c.obj.userData.phases;c.asPlane!==!1&&c.proto.navs.forEach((se,Ue)=>{const ie=se.kind,Se=s+(Ge?.[Ue]??0);if(c.ghost&&(ie==="beacon"||ie==="strobe"))return;let Le=ie==="steady"?1:ie==="beacon"?!Q&&Se%1.1<.12?1:0:ie==="strobe"?(!h.ground||j)&&Se%1.3<.06?1:0:ie==="landing"?oe:$?.9*(.35+.65*we):0;if(ie==="steady"&&this.night<.05&&(Le=0),Le<=.01)return;const He=ie==="steady"?this.night:ie==="landing"||ie==="taxi"?Math.min(1,Le*(.45+.55*this.night)):.35+.65*this.night,Re=ie==="landing"?bt.clamp((Z-.7)/.27,0,1):ie==="taxi"?we:0,it=ie==="steady"?1:ie==="landing"?1.6*(.35+.65*Re):ie==="taxi"?1.3*(.4+.6*Re):1.4,Qe=ie==="landing"?1+1.7*Le*Re*(this.night>.5?1.5:1):ie==="taxi"?1+2*we:1;let pt=it*Qe*Math.max(1.2,5*_e)*(.5+.5*this.night);(ie==="landing"||ie==="taxi")&&(pt=Math.min(pt,(8+26*Re*Math.min(Le*1.4,1))*_e));const X=c.obj.localToWorld(se.at.clone());let Ce=1,ae=0;if(ie==="landing"){const de=c.obj.worldToLocal(e.position.clone()),Pe=Math.atan2(de.z,Math.max(-de.x,.001))*180/Math.PI;if(Math.sign(de.z)!==Math.sign(se.at.z)&&(ae=bt.clamp((Math.abs(Pe)-1.5)/6,0,1)),ae>=1)return}if((ie==="landing"||ie==="taxi")&&Re>0&&ae===0){const de=e.position.clone().sub(X),Pe=de.length(),Ie=Math.min(c.proto.length*.7*Re,Pe*.5);X.addScaledVector(de.normalize(),Ie),Ce=(Pe-Ie)/Pe}this.light(X,se.color,He*(1-ae)*D,Ce*pt/Math.tan(e.fov*Math.PI/360))});const Me=c.obj.position.distanceTo(e.position),P=c.proto.span/Math.max(Me*2*Math.tan(e.fov*Math.PI/360),1)*n,T=c.ground&&Math.hypot(c.shown.x,c.shown.z)<3500,K=c.hex===this.selected;c.asPlane=c.proto!==pi&&(K||T||P>=(c.asPlane?7:9)),c.obj.visible=c.asPlane,c.pool&&(c.pool.visible=c.pool.visible&&c.asPlane);const ce=c.obj.getObjectByName("hi"),ge=c.obj.getObjectByName("lo");if(ce&&ge){const se=P>=(ce.visible?130:180);ce.visible=se,ge.visible=!se}if(!c.obj.userData.simple){let se=!0;for(const Ue of["lo","shade"]){const ie=c.obj.getObjectByName(Ue),Se=c.proto.obj.getObjectByName(Ue);!ie||!Se||(ie.children.forEach((Le,He)=>{const Re=Se.children[He]?.geometry;Re&&(Le.geometry=Re)}),Se.children.some((Le,He)=>Le.geometry===ce?.children[He]?.geometry&&(Le.geometry.index?.count??Le.geometry.getAttribute("position").count)>=3e3&&!Array.isArray(Le.material))&&(se=!1))}se&&(c.obj.userData.simple=!0)}const fe=Math.atan2(c.shown.y-e.position.y,Math.hypot(c.shown.x-e.position.x,c.shown.z-e.position.z))*180/Math.PI;if(c.vis=Zw(eS(c.ac?.t),Me,fe),!c.asPlane){const se=Math.max(Me/1e3,.1),Ue=Math.min(12,se>15?Math.max(7,22-Me/2500):16*Math.sqrt(15/se));D>.05&&this.orb(c.shown,Ue*D,Qw[c.vis])}c.asPlane?r.copy(c.proto.crown).applyMatrix4(c.obj.matrixWorld):r.copy(c.shown),r.project(e);const Oe=c.hex===this.selected,Te=r.z<1&&Math.abs(r.x)<1.2&&Math.abs(r.y)<1.2&&(Oe||this.showLabels)&&c.proto!==pi;if(c.tag.style.display=Te&&D>.02?"":"none",c.tag.classList.toggle("sel",Oe),c.tag.style.opacity=D<1?D.toFixed(2):"",Te){const se=c.ground||c.shown.y<3;if(!Oe)c.hidden=void 0;else if(!c.hiddenAt||s-c.hiddenAt>.5||s<c.hiddenAt){c.hiddenAt=s;const Se=new L(c.shown.x,c.shown.y+2.5,c.shown.z),Le=Se.clone().setY(c.shown.y+Math.max(5,c.proto.length*.25)),He=Td(this.stage,e.position,Se);c.hidden=He&&Td(this.stage,e.position,Le)?Cw(He):null}c.label=`${c.labelHead}${se?" · on the ground":` · ${(Math.round((c.shown.y+this.stage.groundM)/mi/100)*100).toLocaleString("en-US")} ft`}</small>${c.hidden?`<em class="hid">Behind ${c.hidden} from here</em>`:""}`,c.tag.dataset.l!==c.label&&(c.tag.innerHTML=c.label,c.tag.dataset.l=c.label,c.tagSize=void 0);const Ue=(r.x+1)/2*t,ie=(1-r.y)/2*n;o.push({p:c,x:Ue,y:ie-cS,ax:Ue,ay:ie,sel:Oe,d:c.obj.position.distanceTo(e.position)})}}this.declutter(o),this.lightsDone(),this.orbsDone()}floaters=[];floating=new Set;checkGrounded(e,t,n,s,r){const a=e.obj.position.y+e.proto.bottom,o=a-n,c=e.fixes.findLast(f=>f.t<=r);if(!(e.ground||c?.ground&&t.v<30)||e.proto===pi||o<=2){o<1&&this.floating.delete(e.hex);return}if(this.floating.has(e.hex))return;this.floating.add(e.hex);const l=f=>Math.round(f*100)/100,h=Date.now(),u={hex:e.hex,name:e.name,at:new Date().toISOString(),up:l(o),floor:l(n),ground:t.ground,shown:e.shown.toArray().map(l),raw:s.toArray().map(l),off:e.off?{v:e.off.v.toArray().map(l),age:l(performance.now()/1e3-e.off.at),secs:l(e.off.secs)}:null,pitch:l(e.pitch*180/Math.PI),phase:e.phase,quiet:e.ac?.cr?.quiet,alt:e.ac?.alt_baro,fixes:e.fixes.map(f=>({ago:l((h-Ys-f.t)/1e3),x:l(f.x),y:l(f.y),z:l(f.z),climb:l(f.climb),ground:f.ground,v:l(f.v)}))};this.floaters.push(u),console.warn("[cargo-road] floating on the ground",JSON.stringify(u))}tagUnder(e,t){return this.tagRects.some(n=>e>=n.r[0]-4&&e<=n.r[2]+4&&t>=n.r[1]-4&&t<=n.r[3]+4)}tagRects=[];tagAt=performance.now();declutter(e){e.sort((a,o)=>Number(o.sel)-Number(a.sel)||a.d-o.d);const t=performance.now(),n=Math.min((t-this.tagAt)/1e3,.1);this.tagAt=t;const s=[],r=[];this.tagRects=[];for(const a of e){const[o,c]=a.p.tagSize??=[a.p.tag.offsetWidth,a.p.tag.offsetHeight],l=c+3,h=v=>[a.x-o/2-2,a.y-v*l-c-1,a.x+o/2+2,a.y-v*l+1],u=v=>{const x=h(v);return!s.some(_=>x[0]<_[2]&&x[2]>_[0]&&x[1]<_[3]&&x[3]>_[1])},f=a.p.tagLevel,g=(f!=null?[f,...[0,1,2,3,4,5].filter(v=>v!==f)]:[0,1,2,3,4,5]).find(u);if(g==null){if(a.p.tagMiss=(a.p.tagMiss??0)+1,!a.sel&&a.p.tagMiss>15){a.p.tag.style.display="none",a.p.tagLevel=void 0,a.p.tagLift=void 0;continue}if(!a.sel&&a.p.tagLevel==null){a.p.tag.style.display="none";continue}}else a.p.tagMiss=0,a.p.tagLevel=g;const b=a.p.tagLevel??0;s.push(h(b));const p=b*l;a.p.tagLift=a.p.tagLift==null?p:a.p.tagLift+(p-a.p.tagLift)*(1-Math.exp(-n/.1));const m=Math.max(a.y-a.p.tagLift,(a.p.tagSize?.[1]??0)+4);a.p.tag.style.transform=`translate3d(${a.x.toFixed(1)}px, ${m.toFixed(1)}px, 0) translate(-50%, -100%)`,this.tagRects.push({hex:a.p.hex,r:[a.x-o/2,m-c,a.x+o/2,m]}),a.ay-m>4&&r.push(`<line${a.p.hidden?' class="hid"':""} x1="${a.x.toFixed(1)}" y1="${m.toFixed(1)}" x2="${a.ax.toFixed(1)}" y2="${a.ay.toFixed(1)}"/>`)}this.leaders.innerHTML=r.join("")}}const cS=18,Ks=(i,e)=>Math.atan2(Math.sin(i-e),Math.cos(i-e)),Ud=(i,e)=>{const t=Math.min(Math.max((e-i.at)/i.secs,0),1);return 1-t*t*(3-2*t)};function lS(i){const e=new Et;e.userData.beam=!0;const t=new qt({uniforms:{k:{value:0}},transparent:!0,depthWrite:!1,blending:an,side:en,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float k; varying vec2 vUv; void main(){ float a = pow(clamp(vUv.y, 0.0, 1.0), 2.5) * 0.22 * clamp(k, 0.0, 1.0); gl_FragColor = vec4(vec3(1.0, 0.97, 0.9) * a, a); }"}),n=new bc(7,90,24,1,!0).rotateZ(-Math.PI/2).translate(-45,0,0);for(const r of i){const a=new $e(n,t);a.position.copy(r),a.rotation.z=-.05,e.add(a)}const s=new $e(new Ze,t);return s.userData.beam=!0,s.add(e),s}function hS(i,e,t){const n=new $e(new ni(70,30).rotateX(-Math.PI/2),new tn({map:i,color:16774617,transparent:!0,depthWrite:!1,blending:an,opacity:.5}));return n.position.set(e.x-35,t+.2,0),n.userData.pool=!0,n.renderOrder=2,n}const uS=new ni(1,1);function fS(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d");for(const t of[1,.75,.5]){const n=e.createRadialGradient(32,32,0,32,32,32*t);n.addColorStop(0,"rgba(0,0,0,0.33)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)}return new si(i)}function Fd(i){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d");if(i){const s=t.createRadialGradient(32,32,0,32,32,31);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.3,"rgba(255,255,255,0.8)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,64,64)}else{const s=t.createRadialGradient(32,32,14,32,32,31);s.addColorStop(0,"rgba(255,255,255,0.4)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,64,64),t.beginPath(),t.arc(32,32,21,0,Math.PI*2),t.fillStyle="rgba(0,0,0,0.35)",t.fill(),t.beginPath(),t.arc(32,32,19,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.beginPath(),t.arc(32,32,15,0,Math.PI*2),t.fillStyle="rgb(22,26,36)",t.fill()}const n=new si(e);return n.colorSpace=dt,n}const Yr=i=>i.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Kr=90,dS="rgba(41,43,48,0.92)";class pS{constructor(e,t,n){this.turn=t,this.face=n,this.canvas.className="compass",e.appendChild(this.canvas),this.menu.className="pick",this.menu.hidden=!0,e.appendChild(this.menu),addEventListener("pointerdown",r=>{!this.menu.hidden&&!this.menu.contains(r.target)&&(this.menu.hidden=!0)},!0);const s=this.canvas;s.addEventListener("pointerdown",r=>{this.drag={x:r.clientX,moved:!1},s.setPointerCapture(r.pointerId)}),s.addEventListener("pointermove",r=>{if(!this.drag)return;const a=r.clientX-this.drag.x;Math.abs(a)>3&&(this.drag.moved=!0),this.drag.moved&&(this.turn(-a*(2*Kr)/s.clientWidth),this.drag.x=r.clientX)}),s.addEventListener("pointerup",r=>{const a=this.drag;if(this.drag=null,!a||a.moved)return;const o=s.getBoundingClientRect(),c=r.clientX-o.left,l=r.clientY-o.top,h=this.placed.map(u=>({b:u.b,d:Math.hypot(u.x-c,u.y-l)})).filter(u=>u.d<22).sort((u,f)=>u.d-f.d);h.length===1||h.length>1&&h[1].d-h[0].d>10?this.face(h[0].b):h.length>1&&this.choose(h.map(u=>u.b),r.clientX-o.left)})}canvas=document.createElement("canvas");ctx=this.canvas.getContext("2d");blips=[];placed=[];drag=null;menu=document.createElement("div");choose(e,t){this.menu.replaceChildren(...e.slice(0,8).map(n=>{const s=document.createElement("button");return s.innerHTML=`<b>${n.name}</b><small>${n.ground?"on the ground":`${Math.round(n.upM/.3048/100)*100} ft`} · ${n.km.toFixed(1)} km</small>`,s.addEventListener("click",()=>{this.menu.hidden=!0,this.face(n)}),s})),this.menu.style.left=`${Math.min(Math.max(t-90,0),this.canvas.clientWidth-180)}px`,this.menu.hidden=!1}set(e){this.blips=e}draw(e,t){const n=this.canvas,s=Math.min(devicePixelRatio,2),r=n.clientWidth,a=n.clientHeight;n.width!==Math.round(r*s)&&(n.width=Math.round(r*s),n.height=Math.round(a*s));const o=this.ctx;o.setTransform(s,0,0,s,0,0),o.clearRect(0,0,r,a),o.fillStyle=dS,mS(o,0,0,r,a,14),o.fill();const c=f=>r/2+bl(f-e)/Kr*(r/2),l=r*Math.min(t/(2*Kr),1);o.fillStyle="rgba(255,255,255,0.12)",o.fillRect(r/2-l/2,0,l,a),o.fillStyle="rgba(255,255,255,0.35)",o.fillRect(r/2-.5,0,1,a),o.fillStyle="rgba(255,255,255,0.25)",o.fillRect(10,a-9,r-20,1),o.textAlign="center",o.textBaseline="top";for(let f=0;f<360;f+=5){const d=bl(f-e);if(Math.abs(d)>Kr)continue;const g=c(f),b=["N","NE","E","SE","S","SW","W","NW"][f/45]??"";b?(o.font=`${b.length===1?800:600} 10px ui-rounded, -apple-system, system-ui, sans-serif`,o.fillStyle=b==="N"?"rgba(255,70,70,0.95)":"rgba(235,235,245,0.6)",o.fillText(b,g,4)):(o.fillStyle="rgba(235,235,245,0.25)",o.fillRect(g-.5,4,1,f%15===0?6:3))}o.textBaseline="alphabetic",o.font="600 10px -apple-system, system-ui, sans-serif",o.fillStyle="rgba(235,235,245,0.7)",o.textAlign="right",o.fillText(`${Math.round((e+360)%360)}°`,r-10,a-13),this.placed=[];const h=[...this.blips].sort((f,d)=>f.km-d.km),u=[];for(const f of[...h].reverse()){const d=bl(f.bearing-e),g=Math.abs(d)>Kr-4,b=g?d<0?16:r-16:c(f.bearing),p=f.ground?a-15:30-Math.min(8,8/Math.max(f.km,1)),m=f.ground?9:Math.max(10,18-f.km*.6),v=["#8e8e93","#ff9f0a","#30d158"][f.vis??0];if(o.save(),o.translate(b,p),o.rotate((f.track-e)*Math.PI/180),o.scale(m/20,m/20),o.fillStyle=v,o.globalAlpha=g?.6:1,o.fill(gS),o.restore(),g){o.fillStyle=v,o.globalAlpha=.8,o.beginPath();const x=d<0?-1:1;o.moveTo(b+x*11,p),o.lineTo(b+x*6,p-4),o.lineTo(b+x*6,p+4),o.fill(),o.globalAlpha=1}f.sel&&(o.strokeStyle="rgba(214,226,240,0.9)",o.lineWidth=1.5,o.beginPath(),o.arc(b,p,m*.75+3,0,Math.PI*2),o.stroke()),this.placed.push({b:f,x:b,y:p})}o.textAlign="center",o.font="600 9px -apple-system, system-ui, sans-serif",o.fillStyle="#fff";for(const f of this.placed.slice().reverse()){if(u.length>=3)break;const d=o.measureText(f.b.name).width,g=f.x-d/2,b=f.x+d/2;if(u.some(m=>g<m.x1+6&&b>m.x0-6))continue;const p=f.b.ground?f.y-8:f.y+16;o.fillText(f.b.name,Math.min(Math.max(f.x,d/2+6),r-d/2-6),p),u.push({x0:g,x1:b})}}}const bl=i=>(i+540)%360-180;function mS(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}const gS=new Path2D("M0,-10 C1.2,-10 1.5,-8 1.5,-6 L1.5,-2 L9,2.5 L9,4.5 L1.5,2.5 L1.2,7 L4,9 L4,10.3 L0,9.3 L-4,10.3 L-4,9 L-1.2,7 L-1.5,2.5 L-9,4.5 L-9,2.5 L-1.5,-2 L-1.5,-6 C-1.5,-8 -1.2,-10 0,-10 Z"),Eo=76,vl=.3048,bS=.9,vS="#c8102e",To="#f6c400",$r="#111111",Od="#ffffff",xS={hold:{bg:vS,fg:Od,border:$r},location:{bg:$r,fg:To,border:To},direction:{bg:To,fg:$r,border:null},distance:{bg:$r,fg:Od,border:null},boundary:{bg:To,fg:$r,border:null}};function _S(i,e,t,n){i.save(),i.translate(e,t),i.rotate(n*Math.PI/180),i.beginPath(),i.moveTo(0,-30),i.lineTo(20,-6),i.lineTo(7,-6),i.lineTo(7,30),i.lineTo(-7,30),i.lineTo(-7,-6),i.lineTo(-20,-6),i.closePath(),i.fill(),i.restore()}function yS(i,e){const t=xS[i],n='700 64px "Helvetica Neue", Arial, sans-serif',s=document.createElement("canvas").getContext("2d");s.font=n;const r=s.measureText(e.text).width,a=e.arrow===void 0?0:76,o=document.createElement("canvas"),c=Math.ceil(56+r+a);o.width=c,o.height=96;const l=o.getContext("2d");if(l.fillStyle=t.bg,l.fillRect(0,0,c,96),i==="boundary"){l.fillStyle=t.fg;for(const u of[20,36])l.fillRect(10,u,c-20,7);for(const u of[54,70])for(let f=10;f<c-10;f+=34)l.fillRect(f,u,Math.min(20,c-10-f),7);return o}t.border&&(l.strokeStyle=t.border,l.lineWidth=5,l.strokeRect(i==="hold"?2.5:8,i==="hold"?2.5:8,c-(i==="hold"?5:16),i==="hold"?91:80)),l.fillStyle=t.fg,l.font=n,l.textAlign="center",l.textBaseline="middle";const h=28+(e.arrow!==void 0&&e.arrowFirst?a:0);return l.fillText(e.text,h+r/2,52),e.arrow!==void 0&&_S(l,e.arrowFirst?28+a/2-6:28+r+a/2+6,48,e.arrow),o}class MS{faces=[];rect=new Map;aspect=new Map;add(e,t){const n=`${e}|${t.text}|${t.arrow??""}|${t.arrowFirst?1:0}`;if(!this.aspect.has(n)){const s=yS(e,t);this.faces.push({key:n,c:s}),this.aspect.set(n,s.width/s.height)}return n}build(){let n=0,s=0,r=0;const a=[];for(const u of this.faces)n+u.c.width+8>2048&&(n=0,s+=r+8,r=0),a.push([n,s]),n+=u.c.width+8,r=Math.max(r,u.c.height);const o=2**Math.ceil(Math.log2(s+r+8)),c=document.createElement("canvas");c.width=2048,c.height=o;const l=c.getContext("2d");this.faces.forEach((u,f)=>{const[d,g]=a[f];l.drawImage(u.c,d,g),l.drawImage(u.c,0,0,1,u.c.height,d-8/2,g,8/2,u.c.height),l.drawImage(u.c,u.c.width-1,0,1,u.c.height,d+u.c.width,g,8/2,u.c.height),this.rect.set(u.key,[d/2048,1-(g+u.c.height)/o,(d+u.c.width)/2048,1-g/o])});const h=new si(c);return h.colorSpace=dt,h.anisotropy=8,h}}function wS(i,e,t){const n=bS,s=At(e,i.at[0],i.at[1]),r=new Je().makeRotationY(-i.heading).setPosition(i.at[0],s,-i.at[1]),a=i.panels.map(h=>t.aspect.get(h)*n),o=a.reduce((h,u)=>h+u,0),c=[];for(const h of i.oneSided&&!i.backs?[!1]:[!1,!0]){let u=-o/2;i.panels.forEach((f,d)=>{const g=h&&i.backs?i.backs[d]:f,b=a[d];if(!g){u+=b;return}const[p,m,v,x]=t.rect.get(g),_=new ni(b,n),A=_.getAttribute("uv");for(let M=0;M<A.count;M++)A.setXY(M,p+A.getX(M)*(v-p),m+A.getY(M)*(x-m));_.translate(u+b/2,.45+n/2,.127),u+=b,h&&_.rotateY(Math.PI),c.push(_.applyMatrix4(r).toNonIndexed())})}const l=[new pn(o,n,.25).translate(0,.45+n/2,0)];for(const h of[-o/2+.3,o/2-.3])l.push(new cn(.05,.05,.45,6).translate(h,.22,0));return{faces:c,body:l.map(h=>(h.deleteAttribute("uv"),h.applyMatrix4(r).toNonIndexed()))}}const Em=i=>Math.atan2(Math.sin(i),Math.cos(i)),Vo=(i,e)=>Math.atan2(e[0]-i[0],e[1]-i[1]);function Ro(i,e,t){const n=t[0]-e[0],s=t[1]-e[1],r=n*n+s*s||1,a=Math.max(0,Math.min(1,((i[0]-e[0])*n+(i[1]-e[1])*s)/r));return Math.hypot(i[0]-e[0]-n*a,i[1]-e[1]-s*a)}function SS(i,e){let t=!1;for(let n=0,s=e.length-1;n<e.length;s=n++){const[r,a]=e[n],[o,c]=e[s];a>i[1]!=c>i[1]&&i[0]<(o-r)*(i[1]-a)/(c-a)+r&&(t=!t)}return t}function Co(i,e,t){const n=(Vo(e,t)*180/Math.PI+360)%360,s=i.split("/"),r=a=>{const o=parseInt(a,10)*10%360;return Math.abs(Em((o-n)*Math.PI/180))};return s.reduce((a,o)=>r(o)<r(a)?o:a).replace(/^0/,"")}function AS(i){const e=new Et,t=[],n=new MS,s=[],r=i.taxiways??[],a=i.areas.filter(b=>!(b.rgb[1]-b.rgb[0]>.03)).map(b=>b.ring),o=(b,p)=>{let m=null,v=20;for(const x of r)for(let _=1;_<x.pts.length;_++){const A=Ro(b,x.pts[_-1],x.pts[_]);A<v&&Math.abs(Math.cos(Vo(x.pts[_-1],x.pts[_])-p))>.6&&(v=A,m=x.ref)}return m},c=b=>!i.runways.some(p=>Ro(b,p.pts[0],p.pts[1])<p.w/2+40)&&!r.some(p=>p.pts.some((m,v)=>v>0&&Ro(b,p.pts[v-1],m)<17))&&!a.some(p=>SS(b,p));for(const b of i.runways){const[p,m]=b.pts,v=Math.hypot(m[0]-p[0],m[1]-p[1]),x=(m[0]-p[0])/v,_=(m[1]-p[1])/v,A=E=>(E[0]-p[0])*x+(E[1]-p[1])*_,M=E=>-(E[0]-p[0])*_+(E[1]-p[1])*x;for(const E of i.paths){if(E.rgb[0]>.8)continue;const w=E.pts;if(w.some(C=>Math.abs(M(C))<b.w/2+5&&A(C)>-30&&A(C)<v+30))for(let C=1;C<w.length;C++){const D=Math.abs(M(w[C-1])),F=Math.abs(M(w[C]));if((D-Eo)*(F-Eo)>0)continue;const G=(Eo-D)/(F-D||1),B=[w[C-1][0]+(w[C][0]-w[C-1][0])*G,w[C-1][1]+(w[C][1]-w[C-1][1])*G],N=A(B);if(N<-20||N>v+20)continue;let z=w[C][0]-w[C-1][0],U=w[C][1]-w[C-1][1];const ee=Math.hypot(z,U)||1;z/=ee,U/=ee,F>D&&(z=-z,U=-U);const he=Math.atan2(z,U),ne=U,H=-z,Q=(p[0]-B[0])*ne+(p[1]-B[1])*H<(m[0]-B[0])*ne+(m[1]-B[1])*H,[j,te]=Q?[Co(b.ref,p,m),Co(b.ref,m,p)]:[Co(b.ref,m,p),Co(b.ref,p,m)],Y=n.add("hold",{text:`${j}-${te}`}),J=o(B,he),Z=J?n.add("location",{text:J}):null,oe=E.w/2+4,ve=n.add("boundary",{text:"    "});s.push({panels:Z?[Z,Y]:[Y],backs:Z?[null,ve]:[ve],at:[B[0]-ne*oe,B[1]-H*oe],heading:he})}}const S=Math.floor(v/(1e3*vl));for(let E=1;E<S;E++){const w=E*1e3*vl;for(const y of[1,-1]){const C=Math.round((v-w)/(1e3*vl));if(C<1)continue;const D=n.add("distance",{text:String(C)}),F=(b.w/2+15)*y,G=[p[0]+x*w-_*F,p[1]+_*w+x*F];s.push({panels:[D],at:G,heading:Math.atan2(x,_)})}}}const l=new Map;r.forEach((b,p)=>b.pts.forEach((m,v)=>{const x=m.join();(l.get(x)??l.set(x,[]).get(x)).push({t:p,i:v})}));for(const[,b]of l){if(new Set(b.map(v=>r[v.t].ref)).size<2)continue;const p=r[b[0].t].pts[b[0].i];if(i.runways.some(v=>Ro(p,v.pts[0],v.pts[1])<Eo+30))continue;const m=b.flatMap(({t:v,i:x})=>[x-1,x+1].filter(_=>_>=0&&_<r[v].pts.length).map(_=>({t:v,j:_,ref:r[v].ref,dir:Vo(p,r[v].pts[_])})));for(const v of m){const x=r[v.t],_=v.j<b.find(N=>N.t===v.t).i?-1:1;let A=v.j,M=p,S=0,E=null;for(;A>=0&&A<x.pts.length;){const N=x.pts[A],z=Math.hypot(N[0]-M[0],N[1]-M[1]);if(!E&&S+z>=35){const U=(35-S)/z;E=[M[0]+(N[0]-M[0])*U,M[1]+(N[1]-M[1])*U]}if(S+=z,M=N,S>=60||(l.get(N.join())?.length??0)>1)break;A+=_}if(!E||S<60)continue;const w=Vo(E,p),y=m.filter(N=>N!==v&&N.ref!==x.ref).map(N=>({ref:N.ref,rel:Em(N.dir-w)})).filter(N=>Math.abs(N.rel)<150*Math.PI/180&&Math.abs(N.rel)>20*Math.PI/180).sort((N,z)=>N.rel-z.rel);if(!y.length)continue;const C=N=>Math.round(N*180/Math.PI/45)*45,D=N=>n.add("direction",{text:N.ref,arrow:C(N.rel),arrowFirst:N.rel<0}),F=[...y.filter(N=>N.rel<0).map(D),n.add("location",{text:x.ref}),...y.filter(N=>N.rel>0).map(D)],G=20,B=[E[0]-Math.cos(w)*G,E[1]+Math.sin(w)*G];c(B)&&s.push({panels:F,at:B,heading:w,oneSided:!0})}}const h=n.build(),u=[],f=[],d=[];for(const b of s){const p=wS(b,i,n);d.push(...p.body),(b.panels.every(v=>v.startsWith("location")||v.startsWith("distance"))&&!b.backs?f:u).push(...p.faces)}for(const[b,p]of[[u,.35],[f,.25]]){if(!b.length)continue;const m=new xt({map:h,roughness:.6,emissive:16777215,emissiveMap:h,emissiveIntensity:0});m.userData.nightGlow=p,t.push(m),e.add(new $e(ei(b),m))}if(d.length){const b=new $e(ei(d),new xt({color:2763306,roughness:.7}));b.castShadow=!0,b.userData.minorCaster=!0,e.add(b)}const g=[];for(const b of i.runways){const[p,m]=b.pts,v=Math.hypot(m[0]-p[0],m[1]-p[1]),x=(m[0]-p[0])/v,_=(m[1]-p[1])/v;for(let A=0;A<=v;A+=60)for(const M of[1,-1]){const S=p[0]+x*A-_*M*(b.w/2+1),E=p[1]+_*A+x*M*(b.w/2+1),w=At(i,S,E);g.push(new cn(.04,.05,.3,5).translate(S,w+.15,-E),new Vi(.09,6,4).translate(S,w+.35,-E))}}return g.length&&e.add(new $e(ei(g.map(b=>b.toNonIndexed())),new xt({color:14275784,roughness:.4,metalness:.2}))),{group:e,glowing:t}}const ES=305,TS=914,xl=30,RS=4,kd=730,CS=2e3,Po=30,PS=4.2,LS=300,IS=30,_l=330,Bd=.2,Lo=new Ae(1,.95,.85),yl=new Ae(1,.12,.08),DS=new Ae(.15,1,.35);function NS(i){const e=[],t=[],n=[],s=[],r=[0,0],a=(f,d,g,b,p=1,m=-1)=>{let v=1;if(b){const x=r[0]-f,_=r[1]-d,A=Math.hypot(x,_)||1,M=Math.abs((x*b[0]+_*b[1])/A);v=Bd+(1-Bd)*M**4}e.push(f,At(i,f,d)+.4,-d),t.push(g.r,g.g,g.b),n.push(v*p),s.push(m)};for(const f of i.runways){const[d,g]=f.pts,b=Math.hypot(g[0]-d[0],g[1]-d[1]),p=[(g[0]-d[0])/b,(g[1]-d[1])/b],m=(r[0]-d[0])*p[0]+(r[1]-d[1])*p[1];for(let v=xl/2;v<b;v+=xl){const x=m<v?b-v:v,_=x<ES||x<TS&&Math.round(v/xl)%2?yl:Lo;a(d[0]+p[0]*v,d[1]+p[1]*v,_,p,.75)}for(const[v,x]of[[d,[-p[0],-p[1]]],[g,p]]){const _=(r[0]-v[0])*x[0]+(r[1]-v[1])*x[1]>0;for(let M=-f.w/2;M<=f.w/2+.1;M+=RS)a(v[0]-x[1]*M,v[1]+x[0]*M,_?DS:yl,x,.8);if(b<CS)continue;const A=Math.floor((kd-_l)/Po)+1;for(let M=Po;M<=kd;M+=Po){const S=v[0]+x[0]*M,E=v[1]+x[1]*M,w=Math.abs(M-LS)<1,y=w?IS:PS,C=w?13:5;for(let D=0;D<C;D++){const F=-y/2+y*D/(C-1);a(S-x[1]*F,E+x[0]*F,Lo,x,.8)}M>=_l&&a(S,E,Lo,x,1.6,(A-1-Math.round((M-_l)/Po))/A)}}}for(let f=0;f<n.length;f++)for(let d=0;d<3;d++)t[f*3+d]*=n[f];const o=new Ze;o.setAttribute("position",new We(e,3)),o.setAttribute("color",new We(t,3)),o.setAttribute("flash",new We(s,1));const c={night:{value:0},time:{value:0}},l=new wn({size:4,vertexColors:!0,map:ti(),sizeAttenuation:!1,transparent:!0,blending:an,depthWrite:!1});l.onBeforeCompile=f=>{Object.assign(f.uniforms,c),f.vertexShader=`attribute float flash;
uniform float time;
varying float vOn;
`+f.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
  vOn = 1.0;
  if (flash >= 0.0) { float r = fract(time / 0.5) / 0.75; vOn = (r >= flash && r < flash + 0.09) ? 1.0 : 0.0; gl_PointSize *= 1.8; }`),f.fragmentShader=`uniform float night;
varying float vOn;
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb *= 1.6 * night * vOn;`)};const h=new Sn(o,l);h.frustumCulled=!1;const u=new Et;return u.add(h),{group:u,set:(f,d)=>{c.night.value=f,c.time.value=d,u.visible=f>.02}}}const nt=(i,e,t,n={})=>({h:i,along:e,across:t,...n}),US=[{name:"Foshay Tower",lat:44.97447,lon:-93.27154,groundM:255,lit:[20,125],axisDeg:121,boxy:!0,levels:[nt(0,15,12),nt(110,10.5,8),nt(125,7,5.5),nt(137,.4,.4)]},{name:"Wells Fargo Center",lat:44.97684,lon:-93.27088,groundM:255,lit:[196,230],light:"gold",beacon:!1,tone:.1,axisDeg:30,boxy:!0,levels:[nt(0,30,22),nt(170,30,22),nt(170.5,26,19),nt(195,26,19),nt(195.5,21,16),nt(215,20,15),nt(215.5,14,11),nt(230,12,9),nt(236,4,3)]},{name:"Capella Tower",lat:44.97589,lon:-93.26834,groundM:255,lit:[211,236],light:"cool",beacon:!1,profile:[[0,28],[208,27],...Array.from({length:11},(i,e)=>{const t=e/10;return[208.5+28.5*t,Math.max(27*Math.sqrt(1-t*t),.5)]})]},{name:"U.S. Bank Stadium",lat:44.97355,lon:-93.25745,groundM:250,beacon:!1,tone:-.2,axisDeg:300,boxy:!0,windows:!1,levels:[nt(0,127,120),nt(45,127,120),nt(83,15,25,{shift:110})]},{name:"Cathedral of Saint Paul",lat:44.9466,lon:-93.109,groundM:270,lit:[33,86],beacon:!1,windows:!1,levels:[nt(0,45,35,{square:!0}),nt(32,45,35,{square:!0}),nt(32.2,16,16),nt(48,15.5,15.5),nt(56,14.5,14.5),nt(64,12.5,12.5),nt(71,9.5,9.5),nt(75,5,5),nt(75.5,3.5,3.5),nt(86,2.5,2.5),nt(87,1,1),nt(93,.4,.4)]},{name:"Minnesota State Capitol",lat:44.9552,lon:-93.10222,groundM:255,lit:[27,62],beacon:!1,tone:.3,axisDeg:90,windows:!1,levels:[nt(0,66,34.5,{square:!0}),nt(25,66,34.5,{square:!0}),nt(25.2,15,15),nt(42,15,15),nt(48,13,13),nt(54,10,10),nt(59,5.5,5.5),nt(59.5,3,3),nt(66,2,2),nt(68,.4,.4)]},{name:"First National Bank Building",lat:44.94638,lon:-93.09111,groundM:225,lit:[107,125],light:"red",beacon:!1,axisDeg:55,boxy:!0,levels:[nt(0,28.5,16),nt(104,26,14),nt(104.5,12,3),nt(127,12,3)]}],FS=6371e3,OS=.13,Jr=i=>i*i/(2*FS)*(1-OS);function Tm(i){i=i.index?i.toNonIndexed():i,i.computeVertexNormals();const e=i.getAttribute("normal");for(let t=0;t<e.count;t++){const n=e.getX(t),s=e.getY(t),r=e.getZ(t);Math.hypot(n,s,r)>.5||e.setXYZ(t,0,1,0)}return i}function $s(i,e,t,n,s,r){i=Tm(i);const a=i.getAttribute("position").count,o=new Float32Array(a*3),c=new Float32Array(a*4);for(let l=0;l<a;l++)o.set([r.r,r.g,r.b],l*3),c.set([e,t,n,s?1:0],l*4);i.setAttribute("color",new rt(o,3)),i.setAttribute("bldA",new rt(c,4));for(const l of Object.keys(i.attributes))["position","normal","color","bldA"].includes(l)||i.deleteAttribute(l);return i}function kS(i,e){const t=i.getAttribute("position").count,n=new Float32Array(t*3);for(let s=0;s<t;s++)n.set([e.r,e.g,e.b],s*3);return new rt(n,3)}function zd(i,e,t,n,s,r,a=1,o=-1/0,c=1/0){const l=e*Math.PI/180,h=Math.sin(l),u=Math.cos(l),f=Math.cos(l),d=-Math.sin(l),g=24,b=M=>{const S=M.square??t,E=[];for(let w=0;w<g;w++){const y=w/g*Math.PI*2;let C=Math.cos(y),D=Math.sin(y);if(S){const z=Math.max(Math.abs(C),Math.abs(D));C/=z,D/=z}const F=C*M.along*a+(M.shift??0),G=D*M.across*a,B=n+h*F+f*G,N=s+u*F+d*G;E.push(new L(B,r+Math.min(Math.max(M.h,o),c),-N))}return E},p=i.filter((M,S)=>!(M.h<o&&i[S+1]&&i[S+1].h<=o)&&!(M.h>c&&i[S-1]&&i[S-1].h>=c)),m=[],v=p.map(b);for(let M=1;M<v.length;M++)for(let S=0;S<g;S++){const E=v[M-1][S],w=v[M-1][(S+1)%g],y=v[M][S],C=v[M][(S+1)%g];m.push(...E.toArray(),...w.toArray(),...C.toArray(),...E.toArray(),...C.toArray(),...y.toArray())}const x=v[v.length-1],_=x.reduce((M,S)=>M.add(S),new L).multiplyScalar(1/g);for(let M=0;M<g;M++)m.push(..._.toArray(),...x[(M+1)%g].toArray(),...x[M].toArray());const A=new Ze;return A.setAttribute("position",new We(m,3)),A}async function BS(i){const e=await(await fetch("/horizon_msp.json")).json(),t=new Et,n=[],s=[],r=[],a=(e.origin[1]-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,o=(e.origin[0]-i.origin[0])*110540,c=e.groundM-i.groundM,l=(Y,J=0)=>{const Z=(Math.sin(Y*12.9898)*43758.5453%1+1)%1,oe=.74+.1*Z+J*.3;return new Ae().setRGB(oe*.97,oe*.99,oe*1.03,dt)};for(const[Y,J,Z,oe,ve,we]of e.skyline){const $=Y+a,le=J+o,I=Math.hypot($,le),Ee=At(i,$,le)-Jr(I),me=new pn(Math.max(oe,8),Z,Math.max(ve,8)).translate(0,Z/2,0).rotateY(Math.PI/2-we*Math.PI/180).translate($,Ee,-le);s.push($s(me,Ee,Ee+Z,4,!1,l($+le))),Z>90&&r.push($,Ee+Z+1,-le)}const h={warm:16765594,cool:15266047,red:16726570,gold:16762458};for(const Y of US){const[J,Z]=[(Y.lon-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,(Y.lat-i.origin[0])*110540],oe=Y.groundM-i.groundM-Jr(Math.hypot(J,Z)),ve=Y.levels??Y.profile.map(([$,le])=>({h:$,along:le,across:le})),we=Math.max(...ve.map($=>$.h));if(s.push($s(zd(ve,Y.axisDeg??0,!!Y.boxy,J,Z,oe),oe,oe+we,4,Y.windows===!1,l(J,Y.tone))),Y.lit){const $=new xt({color:1118481,emissive:h[Y.light??"warm"],emissiveIntensity:0,roughness:.9,transparent:!0,opacity:.85});$.userData.nightGlow=Y.light==="red"?1.6:.9,n.push($);const le=new $e(Tm(zd(ve,Y.axisDeg??0,!!Y.boxy,J,Z,oe,1.02,Y.lit[0],Y.lit[1])),$);le.userData.nightOnly=!0,t.add(le)}Y.beacon!==!1&&r.push(J,oe+we+1,-Z)}const u=e.tower,f=Y=>new Ae().setRGB(Y[0]/255,Y[1]/255,Y[2]/255,dt),d=(u.ll[1]-i.origin[1])*Math.cos(i.origin[0]*Math.PI/180)*111320,g=(u.ll[0]-i.origin[0])*110540,b=u.groundM-i.groundM-Jr(Math.hypot(d,g)),p=[],m=[];for(const[Y,J,Z,oe,ve,we,$,le]of u.boxes){const I=new pn(J-Y,we-ve,oe-Z).translate(d+(Y+J)/2,b+(ve+we)/2,-(g+(Z+oe)/2));le==="glass"?p.push(I.setAttribute("color",kS(I,f($)))):s.push($s(I,b+ve,b+we,le==="office"?4:0,le!=="office",f($)))}const v=(Y,J,Z)=>{const oe=Y.map(([ve,we])=>new re(we/Math.cos(Math.PI/8),ve));return new Qo(oe,8,Math.PI/8).translate(d+J,b,-(g+Z))},[x,_]=u.cab.at;m.push(v(u.cab.ring,x,_),v(u.cab.roof,x,_));const A=u.cab.roof[u.cab.roof.length-1];m.push(new gc(A[1]/Math.cos(Math.PI/8),8,Math.PI/8).rotateX(-Math.PI/2).translate(d+x,b+A[0],-(g+_)));for(const Y of m)s.push($s(Y,b+40,b+47,0,!0,f([62,70,82])));const M=new xt({color:f([30,40,56]),roughness:.15,metalness:0,emissive:12572927,emissiveIntensity:0,side:en});M.userData.nightGlow=.3,n.push(M),t.add(new $e(v(u.cab.glass,x,_),M));const S=new xt({vertexColors:!0,roughness:.25,metalness:0,emissive:16773336,emissiveIntensity:0});S.userData.nightGlow=.05,n.push(S),t.add(new $e(ei(p.map(Y=>Y.toNonIndexed())),S));const E=u.radome,w=[new re(.01,E.foot),new re(E.r,E.foot),new re(E.r,E.foot+.8)];for(let Y=1;Y<=6;Y++){const J=Y/6*Math.PI/2;w.push(new re(Math.max(E.r*Math.cos(J),.01),E.foot+.8+(E.top-E.foot-.8)*Math.sin(J)))}s.push($s(new Qo(w,20).translate(d+E.at[0],b,-(g+E.at[1])),b+E.foot,b+E.top,0,!0,f([228,230,234])));for(const[Y,J]of u.masts)s.push($s(new cn(.06,.08,4.1,4).translate(d+Y,b+46.4+2.05,-(g+J)),b,b+50.5,0,!0,f([70,70,74])));for(const[Y,J,Z]of u.reds)r.push(d+Y,b+Z,-(g+J));const y=new $e(ei(s),hm());y.castShadow=!1,y.receiveShadow=!0,t.add(y);const C=new Sn(new Ze().setAttribute("position",new We(r,3)),new wn({color:16722458,size:4,map:ti(),sizeAttenuation:!1,transparent:!0,blending:an,depthWrite:!1}));C.userData.nightOnly=!0,t.add(C);const D=new DataView(await(await fetch("/horizon_lights.bin")).arrayBuffer()),F=Math.floor(D.byteLength/5),G=new Float32Array(F*3),B=new Float32Array(F*3);for(let Y=0;Y<F;Y++){const J=D.getInt16(Y*5,!0)*2+a,Z=D.getInt16(Y*5+2,!0)*2+o,oe=D.getUint8(Y*5+4),ve=oe&1,we=oe>>1;G.set([J,At(i,J,Z)+4-Jr(Math.hypot(J,Z)),-Z],Y*3);const $=([.35,.65,.95][we]??.35)*.45,le=ve?[1,.74,.42]:[1,.93,.8];B.set([le[0]*$,le[1]*$,le[2]*$],Y*3)}const N=new wn({size:3,vertexColors:!0,map:ti(),sizeAttenuation:!1,transparent:!0,blending:an,depthWrite:!1,opacity:0}),z=new Sn(new Ze().setAttribute("position",new rt(G,3)).setAttribute("color",new rt(B,3)),N);z.frustumCulled=!1,t.add(z);const U={WG:[[0,[1,.98,.92]],[.5,[.35,1,.55]]],SWG:[[0,[1,.98,.92]],[.07,[1,.98,.92]],[.5,[.35,1,.55]]],WY:[[0,[1,.98,.92]],[.5,[1,.82,.3]]],WGY:[[0,[1,.98,.92]],[1/3,[.35,1,.55]],[2/3,[1,.82,.3]]]},ee=(e.beacons??[]).map(([Y,J,Z,oe])=>[Y+a,J+o,Z+c,oe]),he=new Float32Array(ee.length*3),ne=new Float32Array(ee.length*3);ee.forEach(([Y,J,Z],oe)=>he.set([Y,Math.max(Z,0)+15-Jr(Math.hypot(Y,J)),-J],oe*3));const H=new wn({size:9*Math.min(devicePixelRatio,2),vertexColors:!0,map:ti(),sizeAttenuation:!1,transparent:!0,blending:an,depthWrite:!1}),Q=new Ze().setAttribute("position",new rt(he,3)).setAttribute("color",new rt(ne,3)),j=new Sn(Q,H);j.frustumCulled=!1,t.add(j);const te=ee.map((Y,J)=>J*.37%1);return{group:t,glowing:n,update(Y,J,Z){N.opacity=Y,z.visible=Y>.02,j.visible=Y>.02,ee.forEach(([oe,ve,,we],$)=>{const le=Math.atan2(Z.x-oe,-Z.z-ve)/(2*Math.PI),I=(J/5+te[$])%1;let Ee=0,me=0,_e=0;for(const[xe,Ge]of U[we]??U.WG){const Me=Math.abs(((I+xe-le)%1+1.5)%1-.5),P=Math.exp(-((Me/.025)**2))*Y;Ee+=Ge[0]*P,me+=Ge[1]*P,_e+=Ge[2]*P}ne.set([Ee,me,_e],$*3)}),Q.getAttribute("color").needsUpdate=!0}}}const zS=[{speed:27,perKm:24,k:1},{speed:24,perKm:24,k:.85},{speed:14.8,perKm:26,k:.7}],Ml=[.45,.32,.25,.22,.25,.4,.65,.9,1,.9,.85,.85,.9,.9,.9,.95,1,1,1,.95,.85,.75,.65,.55],GS=.85,HS=3.4,VS=650,WS=i=>{const e=Math.floor(i)%24,t=i-Math.floor(i);return Ml[e]+(Ml[(e+1)%24]-Ml[e])*t},jS=`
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
  float show = step(s, L) * step(iP.w, busy * ${GS.toFixed(2)}) * on;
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
}`,XS=`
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
}`;async function qS(i,e){const t=await fetch("/roads_far.bin").then(E=>E.arrayBuffer()),n=[44.8837,-93.2195],[s,r]=i.origin,a=Math.cos(s*Math.PI/180)*111320,o=110540,c=(n[1]-r)*a,l=(n[0]-s)*o,h=new DataView(t),u=Math.floor(t.byteLength/12),f=[],d=[],g=[],b=[];let p=1;const m=()=>(p=p*16807%2147483647,p/2147483647),v=(E,w)=>At(i,E,w)-Go(Math.hypot(E,w))+.3;for(let E=0;E<u;E++){const w=E*12,y=h.getInt16(w,!0)*2+c,C=h.getInt16(w+2,!0)*2+l,D=h.getInt16(w+4,!0)*2+c,F=h.getInt16(w+6,!0)*2+l,G=h.getUint8(w+8),B=h.getUint8(w+9+e)/255,N=G&3,z=G>>2&7;if(B<.03)continue;const U=(y+D)/2,ee=(C+F)/2,he=Math.hypot(U,ee);if(he<VS)continue;const ne=Math.hypot(D-y,F-C);if(ne<1)continue;p=(E*7919+13)%2147483647||1;const H=zS[N],Q=he<3e3?z:1,j=1e3/H.perKm*(he>1e4?2:1),te=Math.max(1,Math.ceil(ne/j)),Y=te*j;for(const J of[1,-1])for(let Z=0;Z<Q;Z++){const oe=H.speed*(.88+.22*m())*J,ve=(Z+.5)*HS;for(let we=0;we<te;we++)f.push(y,v(y,C),-C),d.push(D,v(D,F),-F),g.push(we*j+m()*.6*j,oe,Y,m()),b.push(ve,H.k*B)}}const x=new vM;x.setAttribute("position",new We([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),x.setIndex([0,1,2,0,2,3]),x.setAttribute("iA",new gs(new Float32Array(f),3)),x.setAttribute("iB",new gs(new Float32Array(d),3)),x.setAttribute("iP",new gs(new Float32Array(g),4)),x.setAttribute("iQ",new gs(new Float32Array(b),2)),x.instanceCount=g.length/4;const _={time:{value:0},busy:{value:1},on:{value:0},density:{value:0},pxRatio:{value:1},viewport:{value:new re(1,1)}},A=new qt({uniforms:_,vertexShader:jS,fragmentShader:XS,transparent:!0,depthWrite:!1,depthTest:!0,blending:an}),M=new $e(x,A);M.frustumCulled=!1,M.visible=!1;const S=new re;return{mesh:M,count:x.instanceCount,update(E,w,y,C){M.visible=E>.02,M.visible&&(_.time.value=Date.now()/1e3%3600,_.busy.value=WS(w),_.on.value=E,y.getDrawingBufferSize(S),_.viewport.value.set(S.x/2,S.y/2),_.pxRatio.value=y.getPixelRatio(),_.density.value=C?.density??0)}}}const ft=Math.PI/180,yc=i=>i.getTime()/864e5+24405875e-1-2451545;function Rm(i,e,t){const n=yc(t)/36525,s=ft/3600,r=(2306.2181*n+.30188*n*n+.017998*n**3)*s,a=(2306.2181*n+1.09468*n*n+.018203*n**3)*s,o=(2004.3109*n-.42665*n*n-.041833*n**3)*s,c=i*ft+r,l=e*ft,h=Math.cos(l)*Math.sin(c),u=Math.cos(o)*Math.cos(l)*Math.cos(c)-Math.sin(o)*Math.sin(l),f=Math.sin(o)*Math.cos(l)*Math.cos(c)+Math.cos(o)*Math.sin(l);return[(Math.atan2(h,u)+a)/ft,Math.asin(f)/ft]}const Cm=(i,e)=>new L(Math.cos(e*ft)*Math.cos(i*ft),Math.cos(e*ft)*Math.sin(i*ft),Math.sin(e*ft));function YS(i,e,t){const r=(((18.697374558+24.06570982441908*yc(i))%24+24)%24*15+t)*ft,a=e*ft,o=Math.sin(r),c=Math.cos(r),l=Math.sin(a),h=Math.cos(a);return new Je().set(-o,c,0,0,h*c,h*o,l,0,l*c,l*o,-h,0,0,0,0,1)}function KS(i){const e=(280.46+.9856474*i)%360,t=(357.528+.9856003*i)%360*ft;return e+1.915*Math.sin(t)+.02*Math.sin(2*t)}function $S(i,e,t){const n=yc(i),s=(D,F)=>(D+F*n)%360*ft,r=s(218.316,13.176396),a=s(134.963,13.064993),o=s(93.272,13.22935),c=s(297.85,12.190749),l=s(357.529,.98560028),h=Math.sin,u=Math.cos,f=r/ft+6.289*h(a)-1.274*h(a-2*c)+.658*h(2*c)-.186*h(l)-.059*h(2*a-2*c)-.057*h(a-2*c+l)+.053*h(a+2*c)+.046*h(2*c-l)+.041*h(a-l)-.035*h(c)-.031*h(a+l)-.015*h(2*o-2*c)+.011*h(a-4*c),d=5.128*h(o)+.281*h(a+o)+.278*h(a-o)+.173*h(2*c-o)+.055*h(2*c-a+o)+.046*h(2*c-a-o)+.033*h(2*c+o),g=385001-20905*u(a)-3699*u(2*c-a)-2956*u(2*c),b=f*ft,p=d*ft,m=(23.439-4e-7*n)*ft,v=Math.atan2(h(b)*u(m)-Math.tan(p)*h(m),u(b)),x=Math.asin(h(p)*u(m)+u(p)*h(m)*h(b)),_=((18.697374558+24.06570982441908*n)%24+24)%24,A=(_*15+t)*ft-v,M=e*ft,S=Math.asin(h(M)*h(x)+u(M)*u(x)*u(A)),E=Math.atan2(-h(A),u(M)*Math.tan(x)-h(M)*u(A)),w=S-Math.asin(6378/g)*u(S),y=(f-KS(n))%360,C=Math.acos(u(p)*u(y*ft));return{az:(E/ft+360)%360,el:w/ft,lit:(1-u(C))/2,waxing:(y+360)%360<180}}const JS=[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0,562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0],ZS=[{name:"Mercury",el:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081],rgb:[.95,.9,.85],mag:i=>-.42+.038*i-273e-6*i*i+2e-6*i**3},{name:"Venus",el:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418],rgb:[1,.98,.9],mag:i=>-4.4+9e-4*i+239e-6*i*i-65e-8*i**3},{name:"Mars",el:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343],rgb:[1,.68,.48],mag:i=>-1.52+.016*i},{name:"Jupiter",el:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106],rgb:[1,.95,.86],mag:i=>-9.4+.005*i},{name:"Saturn",el:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794],rgb:[1,.92,.75],mag:()=>-8.88}];function Gd(i,e){const t=i[0]+i[6]*e,n=i[1]+i[7]*e,s=(i[2]+i[8]*e)*ft,r=i[3]+i[9]*e,a=i[4]+i[10]*e,o=i[5]+i[11]*e,c=(a-o)*ft,l=(r-a)%360*ft;let h=l+n*Math.sin(l);for(let x=0;x<6;x++)h-=(h-n*Math.sin(h)-l)/(1-n*Math.cos(h));const u=t*(Math.cos(h)-n),f=t*Math.sqrt(1-n*n)*Math.sin(h),d=Math.cos(c),g=Math.sin(c),b=Math.cos(o*ft),p=Math.sin(o*ft),m=Math.cos(s),v=Math.sin(s);return new L((d*b-g*p*m)*u+(-g*b-d*p*m)*f,(d*p+g*b*m)*u+(-g*p+d*b*m)*f,g*v*u+d*v*f)}function QS(i){const e=yc(i)/36525,t=Gd(JS,e),n=23.43928*ft;return ZS.map(s=>{const r=Gd(s.el,e),a=r.clone().sub(t),o=r.length(),c=a.length(),l=t.length(),h=Math.acos(Math.min(Math.max((o*o+c*c-l*l)/(2*o*c),-1),1))/ft,u=new L(a.x,a.y*Math.cos(n)-a.z*Math.sin(n),a.y*Math.sin(n)+a.z*Math.cos(n)),[f,d]=Rm(Math.atan2(u.y,u.x)/ft,Math.asin(u.z/c)/ft,i);return{dir:Cm(f,d),mag:s.mag(h)+5*Math.log10(o*c),rgb:s.rgb}})}const ls=4e4;function Hd(){const i=document.createElement("canvas");i.width=i.height=32;const e=i.getContext("2d"),t=e.createRadialGradient(16,16,0,16,16,16);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,0.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,32,32);const n=new wn({size:1,vertexColors:!0,map:new si(i),sizeAttenuation:!1,transparent:!0,depthWrite:!1,fog:!1,blending:an});return n.onBeforeCompile=s=>{s.vertexShader=`attribute float psize;
`+s.vertexShader.replace("gl_PointSize = size;","gl_PointSize = size * psize;")},n}function Vd(i,e){return(.6+2.4*Math.min(Math.max((4-i)/5.5,0),1))*2.2*e}function Wd(i){return Math.min(Math.max(.25+.75*(4.5-i)/4.5,.25),1)}async function eA(i,e,t){const n=Math.min(devicePixelRatio,2),s=new Date,r=(await(await fetch("/stars.json")).json()).stars,a=[],o=[],c=[];for(const[A,M,S,E]of r){const[w,y]=Rm(A,M,s),C=Cm(w,y).multiplyScalar(ls),D=Math.min(Math.max(((E??.6)-.6)/1,-1),1),F=Wd(S),G=D<0?[1+(.8-1)*-D,1+(.88-1)*-D,1]:[1,1+(.8-1)*D,1+(.6-1)*D];a.push(C.x,C.y,C.z),o.push(G[0]*F,G[1]*F,G[2]*F),c.push(Vd(S,n))}const l=new Ze().setAttribute("position",new We(a,3)).setAttribute("color",new We(o,3)).setAttribute("psize",new We(c,1)),h=new Et;h.matrixAutoUpdate=!1,i.add(h);const u=Hd(),f=new Sn(l,u);f.frustumCulled=!1,f.renderOrder=-1,h.add(f);const d=new Ze().setAttribute("position",new We(new Float32Array(15),3)).setAttribute("color",new We(new Float32Array(15),3)).setAttribute("psize",new We(new Float32Array(5),1)),g=new Sn(d,Hd());g.frustumCulled=!1,g.renderOrder=-1,h.add(g);const b=document.createElement("canvas");b.width=b.height=128;const p=new si(b);p.colorSpace=dt;const m=new bh(new $o({map:p,transparent:!0,depthWrite:!1,fog:!1}));m.renderOrder=-1,i.add(m);let v=-1,x=!1;const _=(A,M)=>{const S=b.getContext("2d"),E=60;S.clearRect(0,0,128,128),S.fillStyle="rgba(60,66,80,0.55)",S.beginPath(),S.arc(64,64,E,0,Math.PI*2),S.fill(),S.save(),S.translate(64,64),M||S.scale(-1,1),S.fillStyle="#f2efe6",S.beginPath(),S.arc(0,0,E,-Math.PI/2,Math.PI/2);const w=1-2*A;S.ellipse(0,0,Math.abs(w)*E,E,0,Math.PI/2,-Math.PI/2,w>0),S.fill(),S.restore(),p.needsUpdate=!0,v=A,x=M};return{update(A,M,S,E,w,y=1){h.matrix.copy(YS(A,e,t)).setPosition(M),h.matrixWorldNeedsUpdate=!0;const C=bt.clamp((-S-7)/6,0,1)*y;u.opacity=C,g.material.opacity=bt.clamp((-S-3)/6,0,1)*y,f.visible=C>.01;const D=QS(A),F=d.getAttribute("position"),G=d.getAttribute("color"),B=d.getAttribute("psize");D.forEach((ne,H)=>{const Q=ne.dir.multiplyScalar(ls);F.setXYZ(H,Q.x,Q.y,Q.z);const j=Wd(ne.mag);G.setXYZ(H,ne.rgb[0]*j,ne.rgb[1]*j,ne.rgb[2]*j),B.setX(H,Vd(ne.mag,n)*1.2)}),F.needsUpdate=G.needsUpdate=B.needsUpdate=!0;const N=$S(A,e,t),z=N.az*ft,U=N.el*ft;(Math.abs(N.lit-v)>.01||N.waxing!==x)&&_(N.lit,N.waxing),m.position.set(M.x+Math.sin(z)*Math.cos(U)*ls,M.y+Math.sin(U)*ls,M.z-Math.cos(z)*Math.cos(U)*ls);const ee=w/(2*Math.tan(E.fov*ft/2)*ls),he=2*ls*Math.tan(.26*ft);m.scale.setScalar(Math.max(he,12/ee)),m.visible=N.el>-1&&y>.05,m.material.opacity=(.35+.65*bt.clamp((-S+2)/8,0,1))*Math.min(1,y*1.3)}}}const Kt={sedan:{length:4.7,width:1.8,belt:.85,roof:1.42,cabin:[.22,.02,-.2,-.32],glass:!0},suv:{length:4.8,width:1.9,belt:1,roof:1.72,cabin:[.2,.06,-.4,-.44],glass:!0},pickup:{length:5.6,width:2,belt:1.05,roof:1.85,cabin:[.2,.07,-.08,-.1],glass:!0},van:{length:5.3,width:2,belt:1.05,roof:2.05,cabin:[.38,.22,-.46,-.48],glass:!0},boxTruck:{length:7,width:2.5,belt:3.4,roof:3.55,cabin:[.49,.48,-.48,-.49],glass:!1},semi:{length:16.2,width:2.6,belt:4,roof:4.15,cabin:[.49,.48,-.48,-.49],glass:!1},tug:{length:3.2,width:1.7,belt:.95,roof:1.9,cabin:[.12,.02,-.32,-.36],glass:!0},tractor:{length:6.2,width:2.5,belt:1.6,roof:3,cabin:[.42,.36,-.06,-.1],glass:!1,windows:[1.95,2.7]},cart:{length:3.2,width:1.6,belt:1.7,roof:1.8,cabin:[.49,.48,-.48,-.49],glass:!1},cab:{length:2.6,width:2.4,belt:1.5,roof:3.05,cabin:[.44,.3,-.4,-.45],glass:!1,windows:[1.85,2.7]}},Cr=(i,e,t)=>new Ae().setRGB(i,e,t,dt),jd=[[.92,.92,.9],[.92,.92,.9],[.7,.71,.72],[.7,.71,.72],[.42,.43,.45],[.12,.12,.13],[.12,.12,.13],[.2,.28,.45],[.6,.12,.12]].map(([i,e,t])=>Cr(i,e,t)),Xd=Cr(.93,.93,.92),tA=Cr(.3,.31,.33),qd=Cr(.72,.73,.74),nA=Cr(.2,.24,.29),iA=Cr(.1,.1,.11),sA=[["sedan",.45],["suv",.32],["pickup",.14],["van",.09]],sc=.32,Js=.34;function rA(i){const e=i.length,[t,n,s,r]=i.cabin.map(f=>f*e),a=new Qn([new re(-e/2,sc),new re(e/2,sc),new re(e/2,i.belt),new re(-e/2,i.belt)]),o=new Qn([new re(r,i.belt),new re(t,i.belt),new re(n,i.roof),new re(s,i.roof)]),c=(f,d)=>new Da(f,{depth:d,bevelEnabled:!1}).translate(0,0,-d/2),l=c(a,i.width),h=c(o,i.width*(i.glass?.9:1)),u=[];if(i.windows){const[f,d]=i.windows,g=v=>t+(n-t)*(v-i.belt)/(i.roof-i.belt),b=v=>{const x=r+(s-r)*(v-i.belt)/(i.roof-i.belt);return x+(g(v)-x)*.45},p=new Qn([new re(b(f),f),new re(g(f)+.02,f),new re(g(d)+.02,d),new re(b(d),d)]),m=c(p,i.width+.04);for(const v of[-.3*e,.3*e])for(const x of[-1,1])u.push(new cn(Js,Js,.25,10).rotateX(Math.PI/2).translate(v,Js,x*(i.width/2-.12)));return{body:Zr([l,h]),glass:m,wheels:Zr(u)}}for(const f of[-.3*e,.3*e])for(const d of[-1,1])u.push(new cn(Js,Js,.25,10).rotateX(Math.PI/2).translate(f,Js,d*(i.width/2-.12)));return i.glass?{body:l,glass:h,wheels:Zr(u)}:{body:Zr([l,h]),wheels:Zr(u)}}const Yd={FDX:()=>{const i=document.createElement("canvas");i.width=1024,i.height=320;const e=i.getContext("2d"),t='bold 230px Futura, "Avenir Next", Montserrat, "Helvetica Neue", Arial, sans-serif';e.font=t;const n=e.measureText("Fed").width,s=e.measureText("Ex").width,r=-6,a=(1024-(n+s+r))/2;e.textBaseline="alphabetic",e.fillStyle="#4D148C",e.fillText("Fed",a,215),e.fillStyle="#FF6600",e.fillText("Ex",a+n+r,215),e.font='500 62px Futura, "Avenir Next", Montserrat, "Helvetica Neue", Arial, sans-serif',e.fillStyle="#8E8E93";const o=e.measureText("Express").width;return e.fillText("Express",a+n+r+s-o,290),i}};function aA(i){const e=i.length*.62,t=e*320/1024,n=sc+(i.belt-sc)*.52,s=-.06*i.length,r=[1,-1].map(o=>{const c=new ni(e,t);return o<0&&c.rotateY(Math.PI),c.translate(s,n,o*(i.width/2+.02))}),a=new Ze;for(const o of["position","normal","uv"]){const c=r.map(h=>h.toNonIndexed().getAttribute(o).array),l=new Float32Array(c[0].length*2);l.set(c[0]),l.set(c[1],c[0].length),a.setAttribute(o,new rt(l,o==="uv"?2:3))}return a}function Zr(i){const e=i.map(n=>n.index?n.toNonIndexed():n),t=new Ze;for(const n of["position","normal"]){const s=e.map(c=>c.getAttribute(n).array),r=s.reduce((c,l)=>c+l.length,0),a=new Float32Array(r);let o=0;for(const c of s)a.set(c,o),o+=c.length;t.setAttribute(n,new rt(a,3))}return t}function oA(i){const e=new Et,t=lA(7),n=()=>{let H=t();for(const[Q,j]of sA)if((H-=j)<=0)return Q;return"sedan"},s=H=>H==="boxTruck"||H==="semi"||H==="cab"||H==="tractor"?Xd:H==="tug"?tA:H==="cart"?qd:jd[Math.floor(t()*jd.length)],r=[],a=(H,Q,j,te,Y,J,Z)=>{const oe=(ve,we)=>J.push({kind:ve,x:Q+Math.sin(te)*we,y:j+Math.cos(te)*we,heading:te,color:s(ve),moving:Y,brand:Z});H==="semi"?(oe("semi",0),oe("tractor",Kt.semi.length/2+Kt.tractor.length/2-2.2)):H==="boxTruck"?(oe("boxTruck",0),oe("cab",Kt.boxTruck.length/2+.6+Kt.cab.length/2)):oe(H,0)};for(const H of i.vehicles??[]){const Q=H.kind==="truck"?"boxTruck":H.kind==="car"?n():H.kind;a(Q,H.x,H.y,H.headingDeg*Math.PI/180,!1,r,H.brand)}const o=(i.fleets??[]).map(H=>{const Q=[...H.pts];Math.hypot(Q[0][0]-Q.at(-1)[0],Q[0][1]-Q.at(-1)[1])>1&&Q.push(Q[0]);const j=[0];for(let ve=1;ve<Q.length;ve++)j.push(j[ve-1]+Math.hypot(Q[ve][0]-Q[ve-1][0],Q[ve][1]-Q[ve-1][1]));const te=j.at(-1),Y=H.kind==="cars"?9:6.5,J=Math.max(1,Math.round(te/1e3*(H.perKm??3))),Z=Array.from({length:J},()=>H.kind==="trucks"?"boxTruck":H.kind==="tugs"?"tug":n());return{pts:Q,cum:j,total:te,speed:Y,n:J,kinds:Z,colors:Z.map(s),kind:H.kind,keep:0,brand:H.brand}}),c=H=>{const Q=Kt[H.kind],j=Math.sin(H.heading),te=Math.cos(H.heading),Y=[];for(let J=-Q.length/2;J<=Q.length/2+.01;J+=Math.min(2,Q.length))for(const Z of[-Q.width/2,0,Q.width/2])Y.push([H.x+j*J+te*Z,H.y+te*J-j*Z]);return Y},l=H=>o.some(Q=>Q.kind!=="cars"&&c(H).some(([j,te])=>Q.pts.some((Y,J)=>J>0&&cA(j,te,Q.pts[J-1],Y)<Kt.boxTruck.width/2+1))),h=new Set;r.forEach((H,Q)=>{l(H)&&(h.add(Q),(H.kind==="semi"||H.kind==="boxTruck")&&h.add(Q+1),(H.kind==="tractor"||H.kind==="cab")&&h.add(Q-1))});for(const H of[...h].sort((Q,j)=>j-Q))H>=0&&H<r.length&&r.splice(H,1);const u=o.flatMap((H,Q)=>H.kinds.map((j,te)=>({l:H,li:Q,j:te,kind:j,d:H.total/H.n*te,prio:Q*100+te,movedAt:0})));let f=[],d=0;const g=(H,Q)=>{Q=(Q%H.total+H.total)%H.total;const j=Math.max(1,H.cum.findIndex(Z=>Z>=Q)),te=H.pts[j-1],Y=H.pts[j],J=(Q-H.cum[j-1])/(H.cum[j]-H.cum[j-1]||1);return[te[0]+(Y[0]-te[0])*J,te[1]+(Y[1]-te[1])*J]},b=(H,Q,j=H.keep)=>{const[te,Y]=g(H,Q),J=g(H,Q+1.25),Z=g(H,Q-1.25),oe=Math.atan2(J[0]-Z[0],J[1]-Z[1]);return[te+Math.cos(oe)*j,Y-Math.sin(oe)*j,oe]},p=new Map,m=(H,Q=1)=>p.set(H,(p.get(H)??0)+Q);for(const H of r)m(H.kind);for(const H of o)for(const Q of H.kinds)m(Q),Q==="boxTruck"&&m("cab"),Q==="tug"&&m("cart",2);const v=new xt({roughness:.55,metalness:.1}),x=new xt({color:nA,roughness:.15,metalness:0}),_=new xt({color:iA,roughness:.9}),A=new Map;for(const[H,Q]of p){const j=rA(Kt[H]),te={body:new Jn(j.body,v,Q),glass:j.glass&&new Jn(j.glass,x,Q),wheels:new Jn(j.wheels,_,Q),used:0};for(const Y of[te.body,te.glass,te.wheels])Y&&(Y.castShadow=Y.receiveShadow=!0,Y.userData.minorCaster=!0,Y.frustumCulled=!1,e.add(Y));A.set(H,te)}const M=new Map,S=new Set([...(i.vehicles??[]).map(H=>H.brand),...(i.fleets??[]).map(H=>H.brand)].filter(H=>!!H&&!!Yd[H]));for(const H of S){const Q=new si(Yd[H]());Q.colorSpace=dt,Q.anisotropy=8;const j=new xt({map:Q,transparent:!0,alphaTest:.35,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2});for(const te of["boxTruck","semi"]){const Y=p.get(te)??0;if(!Y)continue;const J=new Jn(aA(Kt[te]),j,Y);J.frustumCulled=!1,J.userData.minorCaster=!0,J.count=0,e.add(J),M.set(`${H}|${te}`,{mesh:J,used:0})}}const E=new Je,w=new mn,y=new L(0,1,0),C=new L(1,1,1),D=H=>{const Q=A.get(H.kind),j=Q.used++;w.setFromAxisAngle(y,Math.PI/2-H.heading),E.compose(new L(H.x,At(i,H.x,H.y),-H.y),w,C),Q.body.setMatrixAt(j,E),Q.glass?.setMatrixAt(j,E),Q.wheels.setMatrixAt(j,E),Q.body.setColorAt(j,H.color);const te=H.brand&&M.get(`${H.brand}|${H.kind}`);te&&(te.mesh.setMatrixAt(te.used++,E),te.mesh.count=te.used)};for(const H of r)D(H);const F=new Map([...A].map(([H,Q])=>[H,Q.used])),G=new Map([...M].map(([H,Q])=>[H,Q.used])),B=new Float32Array(o.reduce((H,Q)=>H+Q.n,0)*4*3),N=new Float32Array(B.length),z=new Ze;z.setAttribute("position",new rt(B,3)),z.setAttribute("color",new rt(N,3));const U=new wn({size:5,vertexColors:!0,map:ti(),sizeAttenuation:!1,transparent:!0,blending:an,depthWrite:!1}),ee=new Sn(z,U);ee.frustumCulled=!1,e.add(ee);const he=(H,Q)=>{for(const[Z,oe]of A)oe.used=F.get(Z);for(const[Z,oe]of M)oe.used=G.get(Z);let j=0;const te=(Z,oe,ve,we)=>{B.set([Z,ve,-oe],j*3),N.set(we.map($=>$*Q),j*3),j++},Y=d?Math.min((H-d)/1e3,.2):0;d=H;const J=[];for(const Z of r)J.push({x:Z.x,y:Z.y,h:Z.heading,L:Kt[Z.kind].length,W:Kt[Z.kind].width,who:-1});for(const Z of u){const[oe,ve,we]=b(Z.l,Z.d),$=Kt[Z.kind],le=Z.kind==="tug"?2*3.9+1.6:0,I=Z.kind==="boxTruck"?.6+Kt.cab.length:0,Ee=(I-le)/2;J.push({x:oe+Math.sin(we)*Ee,y:ve+Math.cos(we)*Ee,h:we,L:$.length+I+le,W:$.width,who:Z.prio})}f=J;for(const Z of u){const[oe,ve,we]=b(Z.l,Z.d),$=Kt[Z.kind],le=$.length/2+(Z.kind==="boxTruck"?.6+Kt.cab.length:0),I=Math.sin(we),Ee=Math.cos(we);let me=!1;for(const _e of J){if(_e.who===Z.prio)continue;const xe=_e.x-oe,Ge=_e.y-ve,Me=xe*I+Ge*Ee,P=Math.abs(-xe*Ee+Ge*I),T=Math.max(_e.L,_e.W)/2;if(Me<=0||Me>le+6+T)continue;const K=P<($.width+_e.W)/2+.6,ce=!K&&P<T+$.width/2+1&&Math.abs(Math.sin(_e.h-we))>.5;if(K&&(_e.who<0||Math.cos(_e.h-we)>.3||_e.who<Z.prio)){me=!0;break}if(ce&&_e.who>=0&&_e.who<Z.prio){me=!0;break}}me||(Z.d=(Z.d+Z.l.speed*Y)%Z.l.total,Z.movedAt=H)}for(const Z of u){const oe=Z.l,ve=Z.j,we=Z.d,$=Z.kind,[le,I,Ee]=b(oe,we),me=Kt[$];let _e=[le,I,Ee,me.length/2];if($==="boxTruck"){D({kind:$,x:le,y:I,heading:Ee,color:oe.colors[ve],brand:oe.brand});const Me=b(oe,we+me.length/2+.6+Kt.cab.length/2);D({kind:"cab",x:Me[0],y:Me[1],heading:Me[2],color:Xd}),_e=[Me[0],Me[1],Me[2],Kt.cab.length/2]}else D({kind:$,x:le,y:I,heading:Ee,color:oe.colors[ve]});if($==="tug")for(let Me=1;Me<=2;Me++){const P=b(oe,we-Me*3.9-.4);D({kind:"cart",x:P[0],y:P[1],heading:P[2],color:qd})}const xe=At(i,le,I)+.7,Ge=(Me,P,T,K,ce)=>{const ge=Math.sin(T),fe=Math.cos(T),Oe=Math.cos(T)*me.width*.32,Te=-Math.sin(T)*me.width*.32;for(const se of[1,-1])te(Me+ge*K+Oe*se,P+fe*K+Te*se,xe,ce)};Ge(_e[0],_e[1],_e[2],_e[3],[1,.97,.9]),Ge(le,I,Ee,-me.length/2,[1,.13,.08])}for(const[Z,oe]of A){const ve=F.get(Z),we=oe.used-ve;for(const $ of[oe.body,oe.glass,oe.wheels])$&&($.count=oe.used,we>0&&($.instanceMatrix.clearUpdateRanges(),$.instanceMatrix.addUpdateRange(ve*16,we*16),$.instanceMatrix.needsUpdate=!0));oe.body.instanceColor&&we>0&&(oe.body.instanceColor.clearUpdateRanges(),oe.body.instanceColor.addUpdateRange(ve*3,we*3),oe.body.instanceColor.needsUpdate=!0)}for(const[Z,oe]of M)oe.mesh.count=oe.used,oe.used>G.get(Z)&&(oe.mesh.instanceMatrix.needsUpdate=!0);z.attributes.position.needsUpdate=!0,z.attributes.color.needsUpdate=!0,ee.visible=Q>.02};return he(Date.now(),0),{group:e,update:he,check:{boxes:()=>f,moving:()=>u.length,stuck:()=>u.filter(H=>Date.now()-H.movedAt>3e4).length}}}function cA(i,e,t,n){const s=n[0]-t[0],r=n[1]-t[1],a=s*s+r*r||1,o=Math.min(Math.max(((i-t[0])*s+(e-t[1])*r)/a,0),1);return Math.hypot(i-t[0]-s*o,e-t[1]-r*o)}function lA(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Pm={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Pr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const hA=new pc(-1,1,1,-1,0,1);class uA extends Ze{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}}const fA=new uA;class gu{constructor(e){this._mesh=new $e(fA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class dA extends Pr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_a.clone(e.uniforms),this.material=new qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new gu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Kd extends Pr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class pA extends Pr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class mA{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new re);this._width=n.width,this._height=n.height,t=new Mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dA(Pm),this.copyPass.material.blending=Ai,this.clock=new _M}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Kd!==void 0&&(a instanceof Kd?n=!0:a instanceof pA&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class gA extends Pr{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ae}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const bA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class yr extends Pr{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new Ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Mn(r,a,{type:Zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Mn(r,a,{type:Zn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Mn(r,a,{type:Zn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=bA;this.highPassUniforms=_a.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new re(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Pm;this.copyUniforms=_a.clone(h.uniforms),this.blendMaterial=new qt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:an,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ae,this.oldClearAlpha=1,this.basic=new tn,this.fsQuad=new gu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new re(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=yr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=yr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}}yr.BlurDirectionX=new re(1,0);yr.BlurDirectionY=new re(0,1);const vA={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class xA extends Pr{constructor(){super();const e=vA;this.uniforms=_a.clone(e.uniforms),this.material=new Jy({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new gu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===mp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bp?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Pt=new fy({antialias:!0,logarithmicDepthBuffer:!0});Pt.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer: fine)").matches?1.5:2));Pt.outputColorSpace=dt;Pt.toneMapping=Xh;Pt.toneMappingExposure=1.15;Pt.shadowMap.enabled=!0;Pt.shadowMap.type=fp;document.body.prepend(Pt.domElement);const kt=new ru,qe=new Qt(50,1,.5,9e4),$d=document.getElementById("status");Pw(Pt,kt,qe);const _A=document.getElementById("loadStep"),yA=document.getElementById("loadBar");![...new URLSearchParams(location.search).keys()].some(i=>i!=="spot"&&i!=="airport")&&!(()=>{try{return sessionStorage.getItem("entered")}catch{return null}})()&&document.getElementById("loading").classList.add("splash");const Ua=(i,e)=>{_A.textContent=i,yA.style.width=`${Math.round(e*100)}%`},Wn=l1(new URLSearchParams(location.search));document.getElementById("loading").dataset.spot=Wn.id;document.getElementById("loadSpot").textContent=Wn.name;Ua("Laying out the field",.05);const Tt=await(await fetch(Wn.file)).json();Wn.far&&(Tt.far=zM(await(await fetch(Wn.far)).arrayBuffer()));Wn.farTrees&&new URLSearchParams(location.search).get("woods")!=="0"&&(Tt.farTrees=u1(await(await fetch(Wn.farTrees)).arrayBuffer()));BM(Tt);const bs=YM(Tt);kt.add(bs.group);const Ph=Tt.deck?o1(Tt.deck):null;Ph&&kt.add(Ph.group);const bu=Tt.deck?.floorM??0,Lm=AS(Tt);kt.add(Lm.group);const Im=NS(Tt);kt.add(Im.group);Ua("Building the skyline",.2);const fa=await BS(Tt);kt.add(fa.group);let Dm=null;ic("road lights",async()=>{const i=await qS(Tt,Wn.id==="deck"?1:0).catch(t=>(console.warn("road lights",t),null));if(!i)return;const e=new Et;e.add(i.mesh),ic("road lights: added",async()=>{Ea(e),await cr(e),e.remove(i.mesh),Dm=i,kt.add(i.mesh)})});const MA=await eA(kt,Tt.spot.lat,Tt.spot.lon),vu=oA(Tt);kt.add(vu.group);window.__veh=vu.check;const yi=p1(kt,Pt,Tt.spot.lat,Tt.spot.lon),Lh=new m1(kt),Lr=new mA(Pt,new Mn(1,1,{type:Zn,samples:4}));Lr.addPass(new gA(kt,qe));const qi=new yr(new re(1,1),.6,.5,.85);Lr.addPass(qi);{const i=qi.setSize.bind(qi);qi.setSize=(e,t)=>i(Math.max(1,e/2),Math.max(1,t/2))}Lr.addPass(new xA);const wA=bu+2,Ih=bu+15;let rc=bu+Number(new URLSearchParams(location.search).get("eye")??2);qe.position.set(0,rc,0);const Yt=new URLSearchParams(location.search);let Ft=Number(Yt.get("yaw")??Tt.spot.faceDeg)*Math.PI/180,Ot=Number(Yt.get("pitch")??1)*Math.PI/180;Yt.get("fov")&&(qe.fov=Number(Yt.get("fov")));const Ta=Yt.get("top");Ta&&(qe.position.set(Number(Yt.get("x")??0),Number(Ta),-Number(Yt.get("y")??0)),qe.up.set(0,0,-1));const SA=()=>Ta?qe.lookAt(qe.position.x,0,qe.position.z):qe.lookAt(qe.position.clone().add(new L(Math.sin(Ft)*Math.cos(Ot),Math.sin(Ot),-Math.cos(Ft)*Math.cos(Ot))));let vn=null,yn=null,dn=null,Dt=Yt.get("follow"),lr=Number(Yt.get("span")??70);const Dh=document.getElementById("follow"),ws=i=>{Dt=i,lr=70,vn=yn=dn=null};Dh.addEventListener("click",()=>ws(null));const ac=document.createElement("div");ac.id="zoom";document.body.appendChild(ac);let Nm=0,oc=null;const ys=i=>{if(Dt){const e=lr*i;lr=bt.clamp(e,15,3e3),oc=e<15?"in":e>3e3?"out":null}else{const e=qe.fov*i;qe.fov=bt.clamp(e,1.2,75),qe.updateProjectionMatrix(),oc=e<1.2?"in":e>75?"out":null}Nm=performance.now()},AA=()=>{const i=performance.now()-Nm;if(ac.classList.toggle("show",i<1500),i>1600)return;const e=Math.tan(25*Math.PI/180)/Math.tan(qe.fov*Math.PI/360);ac.textContent=`${e<10?e.toFixed(1):Math.round(e)}×`+(oc==="in"?" · closest":oc==="out"?" · widest":"")},_i=new Map;let Wo=0;const $i=Pt.domElement;let kn=null;$i.addEventListener("pointerdown",i=>{kn={x:i.clientX,y:i.clientY,moved:!1},_i.set(i.pointerId,{x:i.clientX,y:i.clientY}),$i.setPointerCapture(i.pointerId),vn=yn=dn=null});const Um=i=>{_i.delete(i.pointerId),Wo=0};$i.addEventListener("pointerup",i=>{if(kn&&!kn.moved&&_i.size===1){const e=tt.pick(i.clientX,i.clientY,qe,innerWidth,innerHeight);ws(e&&e!==Dt?e:null)}kn=null,Um(i)});$i.addEventListener("pointercancel",Um);$i.addEventListener("pointermove",i=>{const e=_i.get(i.pointerId);if(!e){i.pointerType==="mouse"&&($i.style.cursor=tt.tagUnder(i.clientX,i.clientY)?"pointer":"");return}if(kn&&Math.hypot(i.clientX-kn.x,i.clientY-kn.y)>6&&(kn.moved=!0),_i.size>1&&kn&&(kn.moved=!0),_i.size===1&&kn?.moved){Dt=null;const t=qe.fov/innerHeight*Math.PI/180;Ft-=(i.clientX-e.x)*t,Ot=bt.clamp(Ot+(i.clientY-e.y)*t,-.3,1.4)}if(_i.set(i.pointerId,{x:i.clientX,y:i.clientY}),_i.size===2){const[t,n]=[..._i.values()],s=Math.hypot(t.x-n.x,t.y-n.y);Wo&&ys(Wo/s),Wo=s}});addEventListener("wheel",i=>{if(i.target.closest?.("#settings, .card, .pick"))return;i.preventDefault();const e=i.wheelDeltaY??0,t=i.deltaMode!==0||i.deltaX===0&&e!==0&&e%120===0;if(i.ctrlKey||t){ys(Math.exp(i.deltaY*(i.ctrlKey?.01:.001)));return}Dt=null,vn=yn=dn=null;const n=qe.fov/innerHeight*Math.PI/180;Ft+=i.deltaX*n,Ot=bt.clamp(Ot-i.deltaY*n,-.3,1.4)},{passive:!1});let Nh=1;addEventListener("gesturestart",i=>{i.preventDefault(),Nh=1});addEventListener("gesturechange",i=>{i.preventDefault();const e=i.scale;ys(Nh/e),Nh=e});const Gn=new Map,EA=document.getElementById("controls");for(const i of EA.querySelectorAll("button[data-act]")){const e=i.dataset.act,t=s=>{s.preventDefault(),vn=yn=dn=null,e!=="in"&&e!=="out"&&(Dt=null),Gn.set(e,performance.now()),e==="in"&&ys(1/1.5),e==="out"&&ys(1.5),e==="home"&&(vn=Tt.spot.faceDeg,yn=1,dn=50)},n=()=>Gn.delete(e);i.addEventListener("pointerdown",t),i.addEventListener("pointerup",n),i.addEventListener("pointerleave",n)}const xu={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down"},Fm=i=>Mc&&(i==="ArrowUp"||i==="ArrowDown")?i==="ArrowUp"?"down":"up":xu[i];addEventListener("keydown",i=>{i.target.closest?.("input, #settings")||(i.key in xu&&(i.preventDefault(),Dt=null,vn=yn=dn=null,i.repeat||Gn.set(Fm(i.key),performance.now())),i.key==="Escape"&&(Dt=null),(i.key==="+"||i.key==="=")&&ys(1/1.25),i.key==="-"&&ys(1.25))});const Om=document.getElementById("invertBtn");let Mc=localStorage.getItem("invert")==="1";const km=i=>{Mc=i,Om.setAttribute("aria-checked",String(i)),localStorage.setItem("invert",i?"1":"0"),Gn.delete("up"),Gn.delete("down")};Om.addEventListener("click",()=>km(!Mc));km(Mc);addEventListener("keyup",i=>{i.key in xu&&Gn.delete(Fm(i.key))});addEventListener("blur",()=>Gn.clear());Yt.has("dev")&&document.body.classList.add("dev");const _u=document.getElementById("gear"),Ra=document.getElementById("settings"),Fa=i=>{Ra.hidden=!i,_u.setAttribute("aria-expanded",String(i))};_u.addEventListener("click",()=>Fa(Ra.hidden));document.getElementById("timePill").addEventListener("click",()=>Fa(Ra.hidden));addEventListener("pointerdown",i=>{!Ra.hidden&&!Ra.contains(i.target)&&!_u.contains(i.target)&&!i.target.closest("#timePill")&&Fa(!1)},!0);addEventListener("keydown",i=>{i.key==="Escape"&&Fa(!1)});const cc=document.getElementById("spotPill"),Mr=document.getElementById("spots");document.getElementById("spotLabel").textContent=Wn.name;for(const i of Ah){const e=document.createElement("button");e.innerHTML=`<span></span><i>${i.id===Wn.id?"✓":""}</i><small></small>`,e.querySelector("span").textContent=i.name,e.querySelector("small").textContent=i.note,e.addEventListener("click",()=>{i.id===Wn.id?wc(!1):h1(i.id)}),Mr.appendChild(e)}const wc=i=>{i&&(Fa(!1),Mr.style.bottom=`${Math.round(innerHeight-cc.getBoundingClientRect().top+8)}px`),Mr.hidden=!i,cc.setAttribute("aria-expanded",String(i))};cc.addEventListener("click",()=>wc(Mr.hidden));addEventListener("pointerdown",i=>{!Mr.hidden&&!Mr.contains(i.target)&&!cc.contains(i.target)&&wc(!1)},!0);addEventListener("keydown",i=>{i.key==="Escape"&&wc(!1)});const Bm=[...document.querySelectorAll("#view button")],zm=i=>{if(i!==rc>=Ih){rc=i?Ih:wA,yn=i?-3:1;for(const e of Bm)e.setAttribute("aria-pressed",String(e.dataset.eye==="up"===i));localStorage.setItem("view",i?"up":"ground")}};for(const i of Bm)i.addEventListener("click",()=>zm(i.dataset.eye==="up"));localStorage.getItem("view")==="up"&&!Yt.has("eye")&&(zm(!0),qe.position.y=Ih,Ot=-3*Math.PI/180,yn=null);let da;const TA={clear:{cover:.05,visM:16e3},cloudy:{cover:.7,ceilingFt:5e3,visM:16e3},overcast:{cover:1,ceilingFt:1500,visM:12e3},fog:{cover:1,ceilingFt:200,visM:400,fog:!0},rain:{cover:1,ceilingFt:1800,visM:5e3,falling:"rain"},snow:{cover:1,ceilingFt:2e3,visM:2400,falling:"snow"},storm:{cover:1,ceilingFt:2500,visM:3e3,falling:"storm",heavy:!0}},Uh=Yt.get("wx")?TA[Yt.get("wx")]:void 0,Jd=Yt.get("wind")?(([i,e])=>({windFromDeg:i,windKt:e}))(Yt.get("wind").split(":").map(Number)):void 0;let Sc=localStorage.getItem("weather")!=="clear";const Fh=()=>Uh??(Sc?da:{cover:.25,visM:16e3}),Gm=[...document.querySelectorAll("#weather button")],Hm=i=>{Sc=i,localStorage.setItem("weather",i?"live":"clear");for(const e of Gm)e.setAttribute("aria-pressed",String(e.dataset.wx==="live"===i));Km()};for(const i of Gm)i.addEventListener("click",()=>Hm(i.dataset.wx==="live"));Hm(Sc);const RA=(()=>{try{const i=localStorage.getItem("autoTier");return i==="medium"||i==="low"?i:"high"}catch{return"high"}})();let Ti=localStorage.getItem("quality")??"auto",xn=Ti==="auto"?RA:Ti,CA=0;const PA={high:"High",medium:"Medium",low:"Low"},Vm=[...document.querySelectorAll("#quality button")],yu=()=>{const i=document.querySelector("#quality button[data-q=auto]");i&&(i.textContent=Ti==="auto"?`Auto · ${{high:"High",medium:"Med",low:"Low"}[xn]}`:"Auto")},LA=i=>{Ti=i,localStorage.setItem("quality",i);for(const e of Vm)e.setAttribute("aria-pressed",String(e.dataset.q===i));i!=="auto"?uc(i):xn!=="high"&&uc("high"),yu()};yu();for(const i of Vm)i.setAttribute("aria-pressed",String(i.dataset.q===Ti)),i.addEventListener("click",()=>LA(i.dataset.q));const Wm=document.getElementById("labelsBtn"),jm=i=>{tt.showLabels=i,Wm.setAttribute("aria-checked",String(i)),localStorage.setItem("labels",i?"1":"0")};Wm.addEventListener("click",()=>jm(!tt.showLabels));const IA=document.getElementById("home"),DA=document.getElementById("looking"),NA=document.getElementById("lookingAt");IA.addEventListener("click",()=>{Dt=null,vn=Tt.spot.faceDeg,yn=1,dn=50});const Xm=document.getElementById("hint"),Oh=()=>{Xm.classList.add("gone"),localStorage.setItem("hinted","1")};localStorage.getItem("hinted")?Xm.remove():($i.addEventListener("pointerdown",Oh,{once:!0}),addEventListener("wheel",Oh,{once:!0,passive:!0}));const Zd=()=>{localStorage.getItem("hinted")||setTimeout(Oh,15e3)},Qd=new pS(document.getElementById("top"),i=>{vn=null,Dt=null,Ft+=i*Math.PI/180},i=>ws(i.id===Dt?null:i.id)),wr=i=>{const[e,t]=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"numeric",hourCycle:"h23"}).format(i).split(":").map(Number);return e*60+t},kh=document.getElementById("clock"),UA=document.getElementById("clockLabel"),qm=document.getElementById("live"),FA=i=>{if(!i)return null;const e=/^(\d{1,2}):(\d{2})$/.exec(i);if(e)return(Number(e[1])*60+Number(e[2]))%1440;const t=Number(i);return Number.isFinite(t)?((wr(new Date)+t*60)%1440+1440)%1440:null};let Pn=FA(Yt.get("t"));const OA=()=>Pn==null?new Date:new Date(Date.now()+(Pn-wr(new Date))*6e4);kh.addEventListener("input",()=>{Pn=Number(kh.value)});qm.addEventListener("click",()=>{Pn=null});const kA=document.getElementById("pillLabel"),BA=document.getElementById("timePill"),wl=new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",hour:"numeric",minute:"2-digit"}),tt=new oS(kt,Tt,document.getElementById("labels"));tt.renderer=Pt;jm(localStorage.getItem("labels")!=="0");const Ym=document.getElementById("ghostsBtn"),Bh=(i,e=!0)=>{tt.setGhosts(i),Ym.setAttribute("aria-checked",String(i)),e&&localStorage.setItem("ghosts",i?"1":"0")};Ym.addEventListener("click",()=>{Bh(!tt.showGhosts),Ss.refresh();try{Ac()}catch{}});{const i=Yt.get("ghosttime"),e=i&&/^(\d{1,2}):(\d{2})$/.exec(i);let t=0;if(e){const s=new Date;t=(((Number(e[1])*60+Number(e[2])-wr(s))%1440+2160)%1440-720)*6e4-s.getSeconds()*1e3,Pn==null&&(Pn=(Number(e[1])*60+Number(e[2]))%1440)}else i&&Number.isFinite(Date.parse(i))&&(t=Date.parse(i)-Date.now(),Pn==null&&(Pn=wr(new Date(Date.parse(i)))));tt.ghostOffset=t;const n=Yt.get("ghosts");Bh(n==="1"||n==="0"||i?n!=="0":localStorage.getItem("ghosts")==="1",!1)}const Mu=document.getElementById("left"),zA=document.getElementById("top"),Sl=new N1(Mu,()=>ws(null),Tt),Ss=new M1(Mu,i=>ws(i),i=>tt.live.has(i),()=>tt.showGhosts);window.field=Ss;tt.onFeed=i=>{const e=i;Ss.set(e.log,e.specials,e.ahead,e.ghostBoard,e.summonBoard),da=e.wx??da,Gh=e.seen,Jm=e.pollAgeS,Zm=e.ahead?.length??0;const t=kM??da?.snowM??0;Xi.snow.value=t<.002?0:Math.min(.25+.45*(t/.0254)**.7,1),Km()};function Km(){const i=Fh();if(!i)return;const e=i.cover??.3,t=i.ceilingFt??99999,n=t<=3e3?1:t<=8e3?.8:.6;yi.weather.cover=Math.min(Math.max(e,.02),1),yi.weather.gloom=Math.max(bt.smoothstep(e,.7,1)*n,i.falling?.85:0,i.fog?.9:0),yi.weather.visM=i.visM??16e3,Lh.set(i.falling,i.light,i.heavy),Xi.wet.value=i.falling==="rain"||i.falling==="storm"?1:0}function GA(i){if(!i)return"";const e=i.tempC!=null?`${Math.round(i.tempC*9/5+32)}°F`:"",t=i.falling==="storm"?"thunderstorms":i.falling?`${i.light?"light ":i.heavy?"heavy ":""}${i.falling}`:i.fog&&(i.visM??9999)<1e3?"fog":i.fog?"mist":(i.cover??0)<.1?"clear":(i.cover??0)<.3?"mostly clear":(i.cover??0)<.6?"partly cloudy":(i.cover??0)<.9?"mostly cloudy":"overcast";return[e,t].filter(Boolean).join(", ")}const Ms=new O1,jo=document.getElementById("soundBtn");let pa=!1;jo.addEventListener("click",async()=>{if(pa){pa=!1,jo.setAttribute("aria-checked","false"),localStorage.setItem("sound","0");return}const i=await Ms.toggle();jo.setAttribute("aria-checked",String(i)),localStorage.setItem("sound",i?"1":"0")});if(localStorage.getItem("sound")==="1"){jo.setAttribute("aria-checked","true"),pa=!0;const i=async e=>{e.target.closest?.("#soundBtn")||(removeEventListener("pointerdown",i,!0),removeEventListener("keydown",i,!0),pa&&!Ms.on&&(pa=!1,await Ms.toggle()))};addEventListener("pointerdown",i,!0),addEventListener("keydown",i,!0)}const Ca=new nc,wu=document.getElementById("gyroBtn"),ep=document.getElementById("gyroNote"),$m=async i=>{if(i&&!nc.secure()){ep.textContent="Needs the https address";return}const e=i?await Ca.start():(Ca.stop(),!1);i&&!e&&(ep.textContent="Motion wasn’t allowed. Reload to be asked again."),wu.setAttribute("aria-checked",String(e)),localStorage.setItem("gyro",e?"1":"0")};wu.addEventListener("click",()=>$m(!Ca.on));if(nc.possible()&&nc.secure()&&localStorage.getItem("gyro")==="1"){wu.setAttribute("aria-checked","true");const i=e=>{e.target.closest?.("#gyroBtn")||(removeEventListener("touchend",i,!0),Ca.on||$m(!0))};addEventListener("touchend",i,!0)}$i.addEventListener("touchstart",i=>{const e=i.touches[0]?.clientX??50;(e<24||e>innerWidth-24)&&i.preventDefault()},{passive:!1});const Io=new Map,Gi=new Set;function HA(i,e){const t=i.ac;if(t?.cr?.quiet)return 0;const n=tt.at(i,e),s=tt.at(i,e+5e3),r=i.shown.y/.3048,a=s.v<n.v-2;if(!n.ground){if(Gi.has(i.hex)){if(r<4e3)return r<1500?1:.92;Gi.delete(i.hex)}return r<2e3&&n.climb<1.5?r<40?.12:.32:n.climb>1.5?r<1e4?.92:.8:n.climb<-1.5?.32:.55}if(Gi.has(i.hex)){if(a&&n.v>15)return Gi.delete(i.hex),.15;if(n.v<10&&s.v<10)Gi.delete(i.hex);else return 1}if(!s.ground&&n.v>10)return Gi.add(i.hex),1;const o=!tt.at(i,e-6e4).ground;return!o&&(s.v>18&&s.v>n.v+3||n.v>25&&!a)?(Gi.add(i.hex),1):n.v>38&&(a||o)?.68:n.v>15?.15:n.v>1.5||s.v>1.5?.2:t?.cr?.gate?0:.12}let tp=0,np=performance.now();const VA=()=>{const i=Date.now()-2e4,e=[];let t=null;const n=performance.now(),s=Math.min((n-np)/1e3,1);np=n;const r=qe.getWorldDirection(new L),a={dir:{x:r.x,y:-r.z,z:r.y},zoom:Math.max(50/qe.fov,1),half:qe.fov*Math.PI/360};for(const o of tt.live.values()){if(!o.fixes.length)continue;const c=HA(o,i),l=Io.get(o.hex)??c,h=l+(c-l)*(1-Math.exp(-s/(c>l?1.6:2.8)));Io.set(o.hex,h);const u=tt.at(o,i).pos,f=tt.at(o,i-500).pos,d={x:o.shown.x-qe.position.x,y:-(o.shown.z-qe.position.z),z:o.shown.y-qe.position.y},g=tt.at(o,i),b=g.ground?Math.min(Math.max((g.v-8)/70,0),1):0,p=F1(d,{x:(u.x-f.x)*2,y:-(u.z-f.z)*2,z:(u.y-f.y)*2},Ft*180/Math.PI,h,o.heading,a,b);p&&(o.hex===Dt?t=p:e.push({hex:o.hex,v:p}))}for(const o of Io.keys())tt.live.has(o)||(Io.delete(o),Gi.delete(o));Ms.update(t,e)},Si=document.createElement("button");Si.id="alert";Si.hidden=!0;document.getElementById("top").appendChild(Si);let fn=null,ip=0;const zh=new Map;Si.addEventListener("click",()=>{fn&&ws(fn.hex),Si.hidden=!0,fn=null});const sp=i=>{const e=Date.now()-2e4,t=tt.at(i,e).pos,n=tt.at(i,e-1e3).pos,s=i.shown.x-qe.position.x,r=-(i.shown.z-qe.position.z),a=i.shown.y-qe.position.y,o=t.x-n.x,c=-(t.z-n.z),l=t.y-n.y,h=o*o+c*c;if(h<25)return null;const u=-(s*o+r*c)/h,f=s+o*u,d=r+c*u,g=a+l*Math.max(u,0);return{secs:u,groundM:Math.hypot(f,d),elevDeg:Math.atan2(g,Math.hypot(f,d))*180/Math.PI,x:s,y:r,z:a}},WA=(i,e,t)=>{const n=((Math.atan2(i,e)-Ft)*180/Math.PI+540)%360-180,s=Math.atan2(t,Math.hypot(i,e))*180/Math.PI-Ot*180/Math.PI,r=Math.abs(n)<=15?"ahead":Math.abs(n)>=150?"behind you":`${Math.round(Math.abs(n))}° ${n>0?"right":"left"}`;return Math.abs(s)>=10?`${r}, ${Math.round(Math.abs(s))}° ${s>0?"up":"down"}`:r},jA=()=>{const i=Date.now();if(!fn&&i-ip>=2e4){let r=null;for(const a of tt.live.values()){if(a.ghost||a.summon||a.ground||!a.fixes.length||(a.shown.y+Tt.groundM)/.3048>12e3||i-(zh.get(a.hex)??-1/0)<20*6e4)continue;const o=sp(a);!o||o.secs<15||o.secs>40||!(o.elevDeg>=40||o.groundM<=2500)||(!r||o.secs<r.secs)&&(r={p:a,secs:o.secs,overhead:o.elevDeg>=60})}r&&(zh.set(r.p.hex,i),ip=i,fn={hex:r.p.hex,name:r.p.name,overhead:r.overhead,until:i+r.secs*1e3+8e3},Ms.chime(),Ss.note({t:Date.now()-2e4,hex:r.p.hex,flight:r.p.name,text:r.overhead?"Coming overhead":"Passing close"}))}const e=fn&&tt.live.get(fn.hex);if(!fn||!e||i>fn.until||Dt===fn.hex){Si.hidden=!0,fn=null;return}const t=sp(e);if(!t||t.secs>0&&(t.secs>45||!(t.elevDeg>=35||t.groundM<=3e3))){Si.hidden=!0,fn=null;return}const n=Math.max(Math.round(t.secs),0),s=n>0?`in ${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`:"now";Si.textContent=`${fn.name} · ${fn.overhead?"overhead":"passes close"} ${s} · ${WA(t.x,t.y,t.z)}`,Si.hidden=!1};setInterval(jA,250);window.alerts=zh;window.follow=ws;Ua("Mixing the paint",.3);await Promise.all([tt.load("/models/delta.glb"),null]);window.planes=tt;window.scene=kt;window.renderer=Pt;window.camera=qe;const Ac=async()=>{try{const i=await tt.poll();$d.textContent=` ${i} airliners within 15 nm · ${PA[xn]} quality${Pt.getPixelRatio()<1?` at ${Math.round(Pt.getPixelRatio()*100)}%`:""}`,Hh=0}catch(i){$d.textContent=` feed: ${i.message}`,Hh++}Ss.setStatus(XA())};let Gh,Jm,Zm=0,Hh=0;const XA=()=>{if(Hh>=2||(Jm??0)>60)return{trouble:!0,text:"The live feed isn’t coming through right now. Planes may be missing or out of date."};if(!Gh||Zm||[...tt.live.values()].some(o=>!o.ghost&&!o.summon&&!o.ground&&Math.hypot(o.shown.x,o.shown.z)<15*1852))return null;const{shown:e,ground:t,hidden:n}=Gh,s=(o,c,l)=>`${o} ${o===1?c:l}`,r=e?`The feed is live and sees ${s(e,"airliner","airliners")} near the field${t?`, ${t===e?e===1?"on the ground":"all on the ground":`${t} on the ground`}`:""}.`:"The feed is live but sees no airliners near the field.",a=n?` It also sees ${s(n,"small plane or private jet","small planes and private jets")}, which this view leaves out.`:"";return{trouble:!1,text:`A quiet spell. Nothing is landing or taking off right now. ${r}${a}`}},Al=document.getElementById("summonBtn"),El=document.getElementById("toast"),Vh="summonId",qA=()=>{let i=null;try{i=localStorage.getItem(Vh)}catch{}if(!i||!/^[A-Za-z0-9-]{8,64}$/.test(i)){i=Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,"0")).join("");try{localStorage.setItem(Vh,i)}catch{}}return i};try{const i=localStorage.getItem(Vh);i&&(tt.summonId=i)}catch{}let rp=0;const ap=i=>{El.textContent=i,El.classList.add("show"),clearTimeout(rp),rp=window.setTimeout(()=>El.classList.remove("show"),3500)};Al.addEventListener("click",async()=>{tt.summonId??=qA(),Al.disabled=!0;try{const i=await Eh(`/summon?client=${encodeURIComponent(tt.summonId)}`,{method:"POST"}),e=i.ok?(await i.json()).planes?.length??0:0;e&&(tt.summonUntil=Date.now()+20*6e4,localStorage.setItem("summonUntil",String(tt.summonUntil))),ap(e?`${e} summoned planes on the way`:i.status===429?"Summon needs a short rest. Try again in a few minutes.":"Summon isn’t working right now"),e&&await Ac()}catch{ap("Summon isn’t working right now")}finally{Al.disabled=!1}});Ua("Finding the planes",.4);await Ac();setInterval(Ac,5e3);const YA=performance.now(),KA=setInterval(async()=>{const{wanted:i,done:e}=tt.buildStats(),t=i?e/i:1;if(Ua(i?`Painting the planes · ${e} of ${i}`:"Ready",.45+.55*t),t>=1||performance.now()-YA>12e3){clearInterval(KA);const n=performance.now();await Promise.all([cr(kt),tt.warmUp()]),xm(kt),Ea(kt);for(const s of[bs.group,fa.group])s.traverse(r=>{const a=r;if(!a.isMesh||a.isInstancedMesh||a.isPoints||a.isLine||!a.geometry||a.geometry.userData.freed)return;const o=a.geometry.getAttribute("position");!o||o.count<2e3||Am(a.geometry)});_c.push({at:Math.round(n),name:"warm-up behind the cover",ms:Math.round(performance.now()-n)}),tt.loading=!1,ma=0,hc=0,ms.length=0,Pa=performance.now(),La=Pa,setTimeout(()=>{const s=document.getElementById("loading");if(!s.classList.contains("splash")){s.classList.add("done"),Zd();return}const r=document.getElementById("enter"),a=()=>{removeEventListener("keydown",o),s.classList.add("done");try{sessionStorage.setItem("entered","1")}catch{}Zd()},o=c=>{c.key==="Enter"&&a()};s.classList.add("ready"),r.addEventListener("click",a,{once:!0}),addEventListener("keydown",o),r.focus()},300)}},250);let op=!1;kw(()=>{if(op||!Number.isFinite(La))return null;const{wanted:i,done:e}=tt.buildStats();return e>=i||performance.now()-La>3e4?(op=!0,null):"planes"});Object.assign(window,{__settleLog:_c,__settleNote:zw});function Su(){Pt.setSize(innerWidth,innerHeight),Lr.setSize(innerWidth,innerHeight),qe.aspect=innerWidth/innerHeight,qe.updateProjectionMatrix()}const lc=Math.min(devicePixelRatio,matchMedia("(pointer: fine)").matches?1.5:2);let On=lc,ma=0,hc=0,Pa=performance.now(),Tl=0,$A=null;const Qm=()=>$A??=Pt.shadowMap.enabled?Dw():Promise.resolve();let cp=0;const uc=async i=>{const e=++cp;i==="low"&&Pt.shadowMap.enabled&&Wh&&(Cd("tier","device"),await Promise.race([Qm(),new Promise(t=>setTimeout(t,4e3))]),e!==cp)||(eg(i),Wh?(Cd("tier","device"),ia=performance.now(),Xo=0):Mm("tier"))};let ia=0,Xo=0;const JA=i=>{ia&&(Xo=i<50?Xo+1:0,(Xo>=10&&performance.now()-ia>300||performance.now()-ia>8e3)&&(ia=0,Mm("tier")))};let Wh=!1;const eg=i=>{if(xn=i,yu(),Ti==="auto")try{localStorage.setItem("autoTier",i)}catch{}const e=yi.sunLight,t=i==="high"?4096:2048;e.shadow.mapSize.x!==t&&(e.shadow.mapSize.set(t,t),e.shadow.map?.dispose(),e.shadow.map=null);const n=i!=="low";Pt.shadowMap.enabled!==n&&(Pt.shadowMap.enabled=n,kt.traverse(s=>{const r=s.material;if(r)for(const a of Array.isArray(r)?r:[r])a.needsUpdate=!0})),kt.traverse(s=>{const r=s;!r.isMesh||r.userData.minorCaster===void 0||(r.castShadow=i==="high"&&r.userData.minorCaster)}),tt.shadowRange=i==="high"?{m:1500,agl:300}:{m:800,agl:5},qo=i==="low"?Math.min(.75,lc):1};let qo=1;xn!=="high"&&eg(xn);const ms=[];let Do=0,Zs=0,lp=!1,La=1/0,Rl=3e4;const ZA=i=>{ma++,hc+=i,ms.push(i);const e=performance.now();if(e-Pa<4e3||ma<60)return;ms.sort((a,o)=>a-o);const t=ms[ms.length>>1];ma=0,hc=0,ms.length=0,Pa=e;let n=On;const s=e-La>45e3,r=t<17.5;Do=t>22?Do+1:0,Zs=r?Zs+1:0,t>22?(Ti==="auto"&&xn!=="low"&&On<=qo&&Qm(),e-Tl<1e4&&(Rl=Math.min(Rl*2,6e5)),n=Math.max(qo,On-.25),n===On&&Ti==="auto"&&xn!=="low"&&s&&Do>=2&&(uc(xn==="high"?"medium":"low"),Do=0,n=Math.max(qo,On-.25))):Zs>=2&&On<lc&&e-Tl>Rl?(n=Math.min(lc,On+.25),Tl=e,Zs=0):Zs>=2&&Ti==="auto"&&xn!=="high"&&!lp&&(lp=!0,Zs=0,uc(xn==="low"?"medium":"high")),n!==On&&(On=n,Pt.setPixelRatio(On),Lr.setPixelRatio(On),Su())};addEventListener("resize",Su);Su();const tg=[];bs.group.traverse(i=>{i.name==="fence"&&tg.push(i.material)});let Cl=performance.now();const Qs={hd:-1,fov:-1,t:0},QA=new H1(()=>Ss.rows(),i=>Ms.hush(i));let hp=0,ng=performance.now(),Qr=!1;for(const i of["pointerdown","pointermove","wheel","keydown"])addEventListener(i,()=>{ng=performance.now()},{passive:!0,capture:!0});Pt.setAnimationLoop(()=>{if(QA.shown){Cl=performance.now();return}const i=performance.now(),e=i-ng>1e4&&!Dt&&!tt.busyNear(qe.position)&&La<i;if(e!==Qr&&(Qr=e,window.__calm=Qr,ma=0,hc=0,ms.length=0,Pa=i),i-hp<(Qr?1e3/30:1e3/60)-2)return;hp=i;const t=i,n=Math.min((t-Cl)/1e3,.25);Cl=t,Qr||ZA(n*1e3),Wh=!0,JA(n*1e3),Uw(),Bw(t);const s=d=>1-Math.exp(-d*n),r=OA(),a=yi.update(r,qe.position);Pn==null&&(kh.value=String(wr(r))),UA.textContent=wl.format(r),qm.classList.toggle("on",Pn==null);{const d=Sc||Uh?GA(Fh()):"";kA.textContent=(Pn==null?`Live · ${wl.format(r)}`:wl.format(r))+(d?` · ${d}`:"")}BA.classList.toggle("scrubbed",Pn!=null);const o=1-bt.smoothstep(a,.15,.6);Pt.shadowMap.autoUpdate=yi.sunLight.intensity>.08&&(xn==="high"||(CA++&1)===0);{const d=Jd??Fh();Lh.update(n,qe.position,d?.windFromDeg,d?.windKt,o);const g=Jd??Uh??da;bs.aimSocks(g?.windFromDeg,g?.windKt??0,performance.now()/1e3,o)}yi.weather.flash=Lh.flash;for(const d of bs.nightOnly)d.visible=o>.02;Ph?.update(o),Im.set(o,performance.now()/1e3);for(const d of fa.glowing)d.emissiveIntensity=d.userData.nightGlow*o;for(const d of fa.group.children)d.userData.nightOnly&&(d.visible=o>.02);fa.update(o,performance.now()/1e3,qe.position),Dm?.update(o,wr(r)/60,Pt,kt.fog),MA.update(r,qe.position,pm(Tt.spot.lat,Tt.spot.lon,r).el,qe,innerHeight,1-Math.max(yi.weather.gloom,bt.smoothstep(yi.weather.cover,.5,.95)*.9)),vu.update(Date.now(),o),Xi.night.value=o,tt.night=o;for(const d of Lm.glowing)d.emissiveIntensity=d.userData.nightGlow*o;for(const d of bs.nightGlass)d.emissiveIntensity=d.userData.nightGlow*o;qi.enabled=o>.05&&xn!=="low",qi.strength=.35*o,qi.threshold=.85,qi.radius=.3;const c=n,l=qe.fov/50*.9;Gn.has("left")&&(Ft-=l*c),Gn.has("right")&&(Ft+=l*c),Gn.has("up")&&(Ot=Math.min(1.4,Ot+l*c)),Gn.has("down")&&(Ot=Math.max(-.3,Ot-l*c));const h=Ca.step();h&&!Dt&&vn==null&&!Ta&&(Ft+=h.dYaw,Ot=bt.clamp(Ot+h.dPitch,-.3,1.4));const u=Dt?tt.live.get(Dt):void 0;if(Dt&&!u&&(Dt=null),u){const d=u.shown.x-qe.position.x,g=u.shown.z-qe.position.z,b=Math.max(Math.hypot(d,g),1),p=Sl.coverPx(),m=p?Math.atan(p/2/(innerHeight/2)*Math.tan(qe.fov*Math.PI/360)):0,v=Math.atan2(d,-g),x=Math.atan2(u.shown.y+3-qe.position.y,b)-m,_=S=>2*b*Math.tan(S*Math.PI/360);lr=bt.clamp(lr,Math.max(15,_(1.2)),Math.min(3e3,_(75)));const A=bt.clamp(2*Math.atan(lr/2/b)*180/Math.PI,1.2,75),M=s(5);Ft+=Math.atan2(Math.sin(v-Ft),Math.cos(v-Ft))*M,Ot+=(x-Ot)*M,qe.fov+=(A-qe.fov)*M,qe.updateProjectionMatrix()}if(Dh.style.display="none",tt.selected=u?Dt:null,Sl.show(u?.ac??null),Ss.setCompact(!!u),Mu.style.top=innerWidth<=600?`${Math.round(zA.getBoundingClientRect().bottom+8)}px`:"",Ms.on&&performance.now()-tp>100&&(tp=performance.now(),VA()),u&&Sl.update(u,tt.at(u,Date.now()-2e4).v,Tt.groundM,qe.position,Date.now()-2e4),u&&(Dh.textContent=`Following ${u.name}  ✕`),vn!=null){const d=vn*Math.PI/180,g=Math.atan2(Math.sin(d-Ft),Math.cos(d-Ft));Ft+=g*s(7),Math.abs(g)<5e-4&&dn==null&&(vn=null)}if(yn!=null){const d=yn*Math.PI/180-Ot;Ot+=d*s(7),Math.abs(d)<5e-4&&dn==null&&(yn=null)}dn!=null&&(qe.fov+=(dn-qe.fov)*s(6),qe.updateProjectionMatrix(),Math.abs(dn-qe.fov)<.05&&(dn=null,yn=null,vn=null));{const g=(Math.abs(Math.atan2(Math.sin(Ft-Tt.spot.faceDeg*Math.PI/180),Math.cos(Ft-Tt.spot.faceDeg*Math.PI/180)))>.6||qe.fov<30||Math.abs(Ot-Math.PI/180)>.35)&&!Dt&&dn==null;if(DA.classList.toggle("show",g),g){const b=(Ft*180/Math.PI%360+360)%360;NA.textContent=`Looking ${["N","NE","E","SE","S","SW","W","NW"][Math.floor((b+22.5)/45)%8]} · ${Math.round(b)%360}°`}}AA(),Ta||(qe.position.y+=(rc-qe.position.y)*s(3)),bs.nearTrees.visible=qe.position.y<5,SA();const f=2*Math.atan(Math.tan(qe.fov*Math.PI/360)*qe.aspect)*180/Math.PI;{const d=(Ft*180/Math.PI%360+360)%360;(Math.abs(d-Qs.hd)>.01||Math.abs(f-Qs.fov)>.01||t-Qs.t>100)&&(Qs.hd=d,Qs.fov=f,Qs.t=t,Qd.set(tt.blips(qe.position.y)),Qd.draw(d,f))}{const d=bt.smoothstep(qe.fov,15,45);for(const g of tg)g.opacity=d}tt.frame(qe,innerWidth,innerHeight),Lr.render()});
