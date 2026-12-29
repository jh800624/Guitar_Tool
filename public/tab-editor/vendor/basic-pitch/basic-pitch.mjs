var yE=Object.create;var ml=Object.defineProperty;var bE=Object.getOwnPropertyDescriptor;var CE=Object.getOwnPropertyNames;var TE=Object.getPrototypeOf,wE=Object.prototype.hasOwnProperty;var SE=(r,t,e)=>()=>{if(e)throw e[0];try{return r&&(t=r(r=0)),t}catch(o){throw e=[o],o}};var mr=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Ft=(r,t)=>{for(var e in t)ml(r,e,{get:t[e],enumerable:!0})},mx=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of CE(t))!wE.call(r,n)&&n!==e&&ml(r,n,{get:()=>t[n],enumerable:!(o=bE(t,n))||o.enumerable});return r};var od=(r,t,e)=>(e=r!=null?yE(TE(r)):{},mx(t||!r||!r.__esModule?ml(e,"default",{value:r,enumerable:!0}):e,r)),IE=r=>mx(ml({},"__esModule",{value:!0}),r);var Ax=mr((z4,Dx)=>{Dx.exports=Wt;var Ye=null;try{Ye=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function Wt(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}Wt.prototype.__isLong__;Object.defineProperty(Wt.prototype,"__isLong__",{value:!0});function Ae(r){return(r&&r.__isLong__)===!0}Wt.isLong=Ae;var wx={},Sx={};function Mn(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=Sx[r],o)?o:(e=Ut(r,(r|0)<0?-1:0,!0),n&&(Sx[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=wx[r],o)?o:(e=Ut(r,r<0?-1:0,!1),n&&(wx[r]=e),e))}Wt.fromInt=Mn;function Ze(r,t){if(isNaN(r))return t?Bn:Qe;if(t){if(r<0)return Bn;if(r>=kx)return Rx}else{if(r<=-Nx)return De;if(r+1>=Nx)return $x}return r<0?Ze(-r,t).neg():Ut(r%ei|0,r/ei|0,t)}Wt.fromNumber=Ze;function Ut(r,t,e){return new Wt(r,t,e)}Wt.fromBits=Ut;var El=Math.pow;function bd(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return Qe;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return bd(r.substring(1),t,e).neg();for(var n=Ze(El(e,8)),s=Qe,a=0;a<r.length;a+=8){var i=Math.min(8,r.length-a),p=parseInt(r.substring(a,a+i),e);if(i<8){var l=Ze(El(e,i));s=s.mul(l).add(Ze(p))}else s=s.mul(n),s=s.add(Ze(p))}return s.unsigned=t,s}Wt.fromString=bd;function fr(r,t){return typeof r=="number"?Ze(r,t):typeof r=="string"?bd(r,t):Ut(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}Wt.fromValue=fr;var Ix=65536,qE=1<<24,ei=Ix*Ix,kx=ei*ei,Nx=kx/2,vx=Mn(qE),Qe=Mn(0);Wt.ZERO=Qe;var Bn=Mn(0,!0);Wt.UZERO=Bn;var ti=Mn(1);Wt.ONE=ti;var Ex=Mn(1,!0);Wt.UONE=Ex;var yd=Mn(-1);Wt.NEG_ONE=yd;var $x=Ut(-1,2147483647,!1);Wt.MAX_VALUE=$x;var Rx=Ut(-1,-1,!0);Wt.MAX_UNSIGNED_VALUE=Rx;var De=Ut(0,-2147483648,!1);Wt.MIN_VALUE=De;var J=Wt.prototype;J.toInt=function(){return this.unsigned?this.low>>>0:this.low};J.toNumber=function(){return this.unsigned?(this.high>>>0)*ei+(this.low>>>0):this.high*ei+(this.low>>>0)};J.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(De)){var e=Ze(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=Ze(El(t,6),this.unsigned),a=this,i="";;){var p=a.div(s),l=a.sub(p.mul(s)).toInt()>>>0,c=l.toString(t);if(a=p,a.isZero())return c+i;for(;c.length<6;)c="0"+c;i=""+c+i}};J.getHighBits=function(){return this.high};J.getHighBitsUnsigned=function(){return this.high>>>0};J.getLowBits=function(){return this.low};J.getLowBitsUnsigned=function(){return this.low>>>0};J.getNumBitsAbs=function(){if(this.isNegative())return this.eq(De)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};J.isZero=function(){return this.high===0&&this.low===0};J.eqz=J.isZero;J.isNegative=function(){return!this.unsigned&&this.high<0};J.isPositive=function(){return this.unsigned||this.high>=0};J.isOdd=function(){return(this.low&1)===1};J.isEven=function(){return(this.low&1)===0};J.equals=function(t){return Ae(t)||(t=fr(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};J.eq=J.equals;J.notEquals=function(t){return!this.eq(t)};J.neq=J.notEquals;J.ne=J.notEquals;J.lessThan=function(t){return this.comp(t)<0};J.lt=J.lessThan;J.lessThanOrEqual=function(t){return this.comp(t)<=0};J.lte=J.lessThanOrEqual;J.le=J.lessThanOrEqual;J.greaterThan=function(t){return this.comp(t)>0};J.gt=J.greaterThan;J.greaterThanOrEqual=function(t){return this.comp(t)>=0};J.gte=J.greaterThanOrEqual;J.ge=J.greaterThanOrEqual;J.compare=function(t){if(Ae(t)||(t=fr(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};J.comp=J.compare;J.negate=function(){return!this.unsigned&&this.eq(De)?De:this.not().add(ti)};J.neg=J.negate;J.add=function(t){Ae(t)||(t=fr(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,a=t.high>>>16,i=t.high&65535,p=t.low>>>16,l=t.low&65535,c=0,u=0,m=0,f=0;return f+=s+l,m+=f>>>16,f&=65535,m+=n+p,u+=m>>>16,m&=65535,u+=o+i,c+=u>>>16,u&=65535,c+=e+a,c&=65535,Ut(m<<16|f,c<<16|u,this.unsigned)};J.subtract=function(t){return Ae(t)||(t=fr(t)),this.add(t.neg())};J.sub=J.subtract;J.multiply=function(t){if(this.isZero())return Qe;if(Ae(t)||(t=fr(t)),Ye){var e=Ye.mul(this.low,this.high,t.low,t.high);return Ut(e,Ye.get_high(),this.unsigned)}if(t.isZero())return Qe;if(this.eq(De))return t.isOdd()?De:Qe;if(t.eq(De))return this.isOdd()?De:Qe;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(vx)&&t.lt(vx))return Ze(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,a=this.low&65535,i=t.high>>>16,p=t.high&65535,l=t.low>>>16,c=t.low&65535,u=0,m=0,f=0,d=0;return d+=a*c,f+=d>>>16,d&=65535,f+=s*c,m+=f>>>16,f&=65535,f+=a*l,m+=f>>>16,f&=65535,m+=n*c,u+=m>>>16,m&=65535,m+=s*l,u+=m>>>16,m&=65535,m+=a*p,u+=m>>>16,m&=65535,u+=o*c+n*l+s*p+a*i,u&=65535,Ut(f<<16|d,u<<16|m,this.unsigned)};J.mul=J.multiply;J.divide=function(t){if(Ae(t)||(t=fr(t)),t.isZero())throw Error("division by zero");if(Ye){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?Ye.div_u:Ye.div_s)(this.low,this.high,t.low,t.high);return Ut(e,Ye.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Bn:Qe;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return Bn;if(t.gt(this.shru(1)))return Ex;s=Bn}else{if(this.eq(De)){if(t.eq(ti)||t.eq(yd))return De;if(t.eq(De))return ti;var a=this.shr(1);return o=a.div(t).shl(1),o.eq(Qe)?t.isNegative()?ti:yd:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(De))return this.unsigned?Bn:Qe;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=Qe}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var i=Math.ceil(Math.log(o)/Math.LN2),p=i<=48?1:El(2,i-48),l=Ze(o),c=l.mul(t);c.isNegative()||c.gt(n);)o-=p,l=Ze(o,this.unsigned),c=l.mul(t);l.isZero()&&(l=ti),s=s.add(l),n=n.sub(c)}return s};J.div=J.divide;J.modulo=function(t){if(Ae(t)||(t=fr(t)),Ye){var e=(this.unsigned?Ye.rem_u:Ye.rem_s)(this.low,this.high,t.low,t.high);return Ut(e,Ye.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};J.mod=J.modulo;J.rem=J.modulo;J.not=function(){return Ut(~this.low,~this.high,this.unsigned)};J.and=function(t){return Ae(t)||(t=fr(t)),Ut(this.low&t.low,this.high&t.high,this.unsigned)};J.or=function(t){return Ae(t)||(t=fr(t)),Ut(this.low|t.low,this.high|t.high,this.unsigned)};J.xor=function(t){return Ae(t)||(t=fr(t)),Ut(this.low^t.low,this.high^t.high,this.unsigned)};J.shiftLeft=function(t){return Ae(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Ut(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):Ut(0,this.low<<t-32,this.unsigned)};J.shl=J.shiftLeft;J.shiftRight=function(t){return Ae(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Ut(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):Ut(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};J.shr=J.shiftRight;J.shiftRightUnsigned=function(t){if(Ae(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return Ut(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?Ut(e,0,this.unsigned):Ut(e>>>t-32,0,this.unsigned)};J.shru=J.shiftRightUnsigned;J.shr_u=J.shiftRightUnsigned;J.toSigned=function(){return this.unsigned?Ut(this.low,this.high,!1):this};J.toUnsigned=function(){return this.unsigned?this:Ut(this.low,this.high,!0)};J.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};J.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};J.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};Wt.fromBytes=function(t,e,o){return o?Wt.fromBytesLE(t,e):Wt.fromBytesBE(t,e)};Wt.fromBytesLE=function(t,e){return new Wt(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};Wt.fromBytesBE=function(t,e){return new Wt(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var k$={};var fy=SE(()=>{});var dy=mr(()=>{});var Cb=mr((bb,eh)=>{(function(r,t,e){function o(i){var p=this,l=a();p.next=function(){var c=2091639*p.s0+p.c*23283064365386963e-26;return p.s0=p.s1,p.s1=p.s2,p.s2=c-(p.c=c|0)},p.c=1,p.s0=l(" "),p.s1=l(" "),p.s2=l(" "),p.s0-=l(i),p.s0<0&&(p.s0+=1),p.s1-=l(i),p.s1<0&&(p.s1+=1),p.s2-=l(i),p.s2<0&&(p.s2+=1),l=null}function n(i,p){return p.c=i.c,p.s0=i.s0,p.s1=i.s1,p.s2=i.s2,p}function s(i,p){var l=new o(i),c=p&&p.state,u=l.next;return u.int32=function(){return l.next()*4294967296|0},u.double=function(){return u()+(u()*2097152|0)*11102230246251565e-32},u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}function a(){var i=4022871197,p=function(l){l=String(l);for(var c=0;c<l.length;c++){i+=l.charCodeAt(c);var u=.02519603282416938*i;i=u>>>0,u-=i,u*=i,i=u>>>0,u-=i,i+=u*4294967296}return(i>>>0)*23283064365386963e-26};return p}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(bb,typeof eh=="object"&&eh,typeof define=="function"&&define)});var wb=mr((Tb,rh)=>{(function(r,t,e){function o(a){var i=this,p="";i.x=0,i.y=0,i.z=0,i.w=0,i.next=function(){var c=i.x^i.x<<11;return i.x=i.y,i.y=i.z,i.z=i.w,i.w^=i.w>>>19^c^c>>>8},a===(a|0)?i.x=a:p+=a;for(var l=0;l<p.length+64;l++)i.x^=p.charCodeAt(l)|0,i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i}function s(a,i){var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(typeof l=="object"&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(Tb,typeof rh=="object"&&rh,typeof define=="function"&&define)});var Ib=mr((Sb,oh)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var c=i.x^i.x>>>2;return i.x=i.y,i.y=i.z,i.z=i.w,i.w=i.v,(i.d=i.d+362437|0)+(i.v=i.v^i.v<<4^(c^c<<1))|0},i.x=0,i.y=0,i.z=0,i.w=0,i.v=0,a===(a|0)?i.x=a:p+=a;for(var l=0;l<p.length+64;l++)i.x^=p.charCodeAt(l)|0,l==p.length&&(i.d=i.x<<10^i.x>>>4),i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i.v=a.v,i.d=a.d,i}function s(a,i){var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(typeof l=="object"&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(Sb,typeof oh=="object"&&oh,typeof define=="function"&&define)});var vb=mr((Nb,nh)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var l=i.x,c=i.i,u,m,f;return u=l[c],u^=u>>>7,m=u^u<<24,u=l[c+1&7],m^=u^u>>>10,u=l[c+3&7],m^=u^u>>>3,u=l[c+4&7],m^=u^u<<7,u=l[c+7&7],u=u^u<<13,m^=u^u<<9,l[c]=m,i.i=c+1&7,m};function p(l,c){var u,m,f=[];if(c===(c|0))m=f[0]=c;else for(c=""+c,u=0;u<c.length;++u)f[u&7]=f[u&7]<<15^c.charCodeAt(u)+f[u+1&7]<<13;for(;f.length<8;)f.push(0);for(u=0;u<8&&f[u]===0;++u);for(u==8?m=f[7]=-1:m=f[u],l.x=f,l.i=0,u=256;u>0;--u)l.next()}p(i,a)}function n(a,i){return i.x=a.x.slice(),i.i=a.i,i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(l.x&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(Nb,typeof nh=="object"&&nh,typeof define=="function"&&define)});var Eb=mr((kb,sh)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var l=i.w,c=i.X,u=i.i,m,f;return i.w=l=l+1640531527|0,f=c[u+34&127],m=c[u=u+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=c[u]=f^m,i.i=u,f+(l^l>>>16)|0};function p(l,c){var u,m,f,d,g,h=[],x=128;for(c===(c|0)?(m=c,c=null):(c=c+"\0",m=0,x=Math.max(x,c.length)),f=0,d=-32;d<x;++d)c&&(m^=c.charCodeAt((d+32)%c.length)),d===0&&(g=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(g=g+1640531527|0,u=h[d&127]^=m+g,f=u==0?f+1:0);for(f>=128&&(h[(c&&c.length||0)&127]=-1),f=127,d=512;d>0;--d)m=h[f+34&127],u=h[f=f+1&127],m^=m<<13,u^=u<<17,m^=m>>>15,u^=u>>>12,h[f]=m^u;l.w=g,l.X=h,l.i=f}p(i,a)}function n(a,i){return i.i=a.i,i.w=a.w,i.X=a.X.slice(),i}function s(a,i){a==null&&(a=+new Date);var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(l.X&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(kb,typeof sh=="object"&&sh,typeof define=="function"&&define)});var Rb=mr(($b,ah)=>{(function(r,t,e){function o(a){var i=this,p="";i.next=function(){var c=i.b,u=i.c,m=i.d,f=i.a;return c=c<<25^c>>>7^u,u=u-m|0,m=m<<24^m>>>8^f,f=f-c|0,i.b=c=c<<20^c>>>12^u,i.c=u=u-m|0,i.d=m<<16^u>>>16^f,i.a=f-c|0},i.a=0,i.b=0,i.c=-1640531527,i.d=1367130551,a===Math.floor(a)?(i.a=a/4294967296|0,i.b=a|0):p+=a;for(var l=0;l<p.length+20;l++)i.b^=p.charCodeAt(l)|0,i.next()}function n(a,i){return i.a=a.a,i.b=a.b,i.c=a.c,i.d=a.d,i}function s(a,i){var p=new o(a),l=i&&i.state,c=function(){return(p.next()>>>0)/4294967296};return c.double=function(){do var u=p.next()>>>11,m=(p.next()>>>0)/4294967296,f=(u+m)/(1<<21);while(f===0);return f},c.int32=p.next,c.quick=c,l&&(typeof l=="object"&&n(l,p),c.state=function(){return n(p,{})}),c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})($b,typeof ah=="object"&&ah,typeof define=="function"&&define)});var Db=mr(()=>{});var Fb=mr((Ab,qc)=>{(function(r,t,e){var o=256,n=6,s=52,a="random",i=e.pow(o,n),p=e.pow(2,s),l=p*2,c=o-1,u;function m(w,S,v){var $=[];S=S==!0?{entropy:!0}:S||{};var D=h(g(S.entropy?[w,b(t)]:w??x(),3),$),A=new f($),F=function(){for(var O=A.g(n),L=i,B=0;O<p;)O=(O+B)*o,L*=o,B=A.g(1);for(;O>=l;)O/=2,L/=2,B>>>=1;return(O+B)/L};return F.int32=function(){return A.g(4)|0},F.quick=function(){return A.g(4)/4294967296},F.double=F,h(b(A.S),t),(S.pass||v||function(O,L,B,M){return M&&(M.S&&d(M,A),O.state=function(){return d(A,{})}),B?(e[a]=O,L):O})(F,D,"global"in S?S.global:this==e,S.state)}function f(w){var S,v=w.length,$=this,D=0,A=$.i=$.j=0,F=$.S=[];for(v||(w=[v++]);D<o;)F[D]=D++;for(D=0;D<o;D++)F[D]=F[A=c&A+w[D%v]+(S=F[D])],F[A]=S;($.g=function(O){for(var L,B=0,M=$.i,G=$.j,V=$.S;O--;)L=V[M=c&M+1],B=B*o+V[c&(V[M]=V[G=c&G+L])+(V[G]=L)];return $.i=M,$.j=G,B})(o)}function d(w,S){return S.i=w.i,S.j=w.j,S.S=w.S.slice(),S}function g(w,S){var v=[],$=typeof w,D;if(S&&$=="object")for(D in w)try{v.push(g(w[D],S-1))}catch{}return v.length?v:$=="string"?w:w+"\0"}function h(w,S){for(var v=w+"",$,D=0;D<v.length;)S[c&D]=c&($^=S[c&D]*19)+v.charCodeAt(D++);return b(S)}function x(){try{var w;return u&&(w=u.randomBytes)?w=w(o):(w=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(w)),b(w)}catch{var S=r.navigator,v=S&&S.plugins;return[+new Date,r,v,r.screen,b(t)]}}function b(w){return String.fromCharCode.apply(0,w)}if(h(e.random(),t),typeof qc=="object"&&qc.exports){qc.exports=m;try{u=Db()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+a]=m})(typeof self<"u"?self:Ab,[],Math)});var ih=mr((Ntt,_b)=>{var LD=Cb(),BD=wb(),MD=Ib(),VD=vb(),GD=Eb(),zD=Rb(),Jn=Fb();Jn.alea=LD;Jn.xor128=BD;Jn.xorwow=MD;Jn.xorshift7=VD;Jn.xor4096=GD;Jn.tychei=zD;_b.exports=Jn});var Go=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},Hr=class{refCount(t){return Ge("refCount")}incRef(t){return Ge("incRef")}timerAvailable(){return!0}time(t){return Ge("time")}read(t){return Ge("read")}readSync(t){return Ge("readSync")}readToGPU(t,e){return Ge("readToGPU")}numDataIds(){return Ge("numDataIds")}disposeData(t,e){return Ge("disposeData")}write(t,e,o){return Ge("write")}move(t,e,o,n,s){return Ge("move")}memory(){return Ge("memory")}floatPrecision(){return Ge("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Ge("dispose")}};function Ge(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function fx(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,fl(r,t,e)}function NE(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,fl(r,e,o),fl(t,e,o)}function bs(r,t,e){return Math.max(r,Math.min(t,e))}function vE(r){return r%2===0?r:r+1}function fl(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function kE(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function EE(r,t){let e=Math.random();return t*e+(1-e)*r}function $E(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function E(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function Xt(r,t,e=""){E(je(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function ze(r){E(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function mo(r,t=[],e=!1){if(t==null&&(t=[]),Array.isArray(r)||Re(r)&&!e)for(let o=0;o<r.length;++o)mo(r[o],t,e);else t.push(r);return t}function Ct(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function RE(r){return r.length===0}function je(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function Kr(r){return r%1===0}function DE(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function AE(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function FE(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return fx(t),t}function Wo(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function _E(r,t=n=>0,e,o=setTimeout){return new Promise((n,s)=>{let a=0,i=()=>{if(r()){n();return}a++;let p=t(a);if(e!=null&&a>=e){s();return}o(i,p)};i()})}function OE(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function fo(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),E(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),E(r.every(o=>Kr(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function nd(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:fo(t,r).sort(),a=0;for(let i=0;i<r.length;++i){if(s!=null){if(s[a]===i&&r[i]!==1)throw new Error(`Can't squeeze axis ${i} since its dim '${r[i]}' is not 1`);(s[a]==null||s[a]>i)&&r[i]===1&&(e.push(r[i]),o.push(i)),s[a]<=i&&a++}r[i]!==1&&(e.push(r[i]),o.push(i))}return{newShape:e,keptDims:o}}function sd(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else throw new Error(`Unknown data type ${r}`);return e}function ad(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function id(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function pd(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function PE(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function Re(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}function dl(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function ld(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function Cs(r){return typeof r=="string"||r instanceof String}function dx(r){return typeof r=="boolean"}function hx(r){return typeof r=="number"}function Ts(r){return Array.isArray(r)?Ts(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":hx(r)?"float32":Cs(r)?"string":dx(r)?"bool":"float32"}function hl(r){return!!(r&&r.constructor&&r.call&&r.apply)}function ws(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function Sr(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function gx(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let a=0;a<s;a++)n[a]=e[r+a]}else{let s=t[0],a=t.slice(1),i=a.reduce((p,l)=>p*l)*(o?2:1);for(let p=0;p<s;p++)n[p]=gx(r+p*i,a,e,o)}return n}function zo(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return gx(0,r,t,e)}function up(r,t){let e=Ss(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function Ss(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function LE(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return zo(r,new Float32Array(e));if(t==="int32")return zo(r,new Int32Array(e));if(t==="bool")return zo(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function mp(r){r.forEach(t=>{E(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function BE(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function ME(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function fp(r){return r&&r.then&&typeof r.then=="function"}var xx="tfjsflags",dp=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=GE,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(fp(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);xx in t&&t[xx].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=WE(n,s)})}};function GE(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(zE(t,o[0],o[1]),o.join("="))),t}function zE(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function WE(r,t){if(t=t.toLowerCase(),t==="true"||t==="false")return t==="true";if(`${+t}`===t)return+t;throw new Error(`Could not parse value flag value ${t} for flag ${r}.`)}function _(){return cd}var cd=null;function yx(r){cd=r}var ud;function md(){if(ud==null){let r;if(typeof window<"u")r=window;else if(typeof globalThis<"u")r=globalThis;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");ud=r}return ud}function UE(){let r=md();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function hp(r,t){let e=UE();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var Uo="Acos",Ho="Acosh";var Is="AddN";var Ns="ArgMax",vs="ArgMin",Ko="Asin",qo="Asinh",Xo="Atan",jo="Atanh",Yo="Atan2",ks="AvgPool",gl="AvgPoolGrad",Es="AvgPool3D",xl="AvgPool3DGrad",$s="BatchMatMul",Rs="BatchToSpaceND",Ds="Bincount";var As="BroadcastArgs",ho="Cast",Zo="Ceil",Qo="ClipByValue",Fs="Complex",_s="ComplexAbs",Os="Concat",Ps="Conv2D",Ls="Conv2DBackpropFilter",Bs="Conv2DBackpropInput",Ms="Conv3D",yl="Conv3DBackpropFilterV2",Vs="Conv3DBackpropInputV2";var Jo="Cosh",Gs="Cumprod",zs="Cumsum",Ws="CropAndResize",Us="DenseBincount",Hs="DepthToSpace",Ks="DepthwiseConv2dNative",qs="DepthwiseConv2dNativeBackpropFilter",Xs="DepthwiseConv2dNativeBackpropInput",js="Diag",Ys="Dilation2D",fd="Dilation2DBackpropInput",dd="Dilation2DBackpropFilter",tn="RealDiv",Zs="Einsum";var bl="EluGrad";var en="Equal";var Qs="ExpandDims",rn="Expm1";var Js="Fill",ta="FlipLeftRight",on="Floor",nn="FloorDiv",ea="FusedBatchNorm",ra="GatherV2",oa="GatherNd",sn="Greater",an="GreaterEqual",go="Identity",na="IFFT",sa="Imag",pn="IsFinite",ln="IsInf",cn="IsNan",aa="LeakyRelu",un="Less",mn="LessEqual",ia="LinSpace";var fn="Log1p",dn="LogicalAnd",hn="LogicalNot",gn="LogicalOr";var Cl="LRNGrad";var xn="Maximum",pa="MaxPool",Tl="MaxPoolGrad",la="MaxPool3D",wl="MaxPool3DGrad",ca="MaxPoolWithArgmax",ua="Mean";var yn="Minimum",ma="MirrorPad";var fa="Multinomial",bn="Multiply";var Cn="NotEqual",da="NonMaxSuppressionV3",ha="NonMaxSuppressionV4",ga="NonMaxSuppressionV5",xa="OnesLike",ya="OneHot",ba="Pack",Ca="PadV2";var Ta="Prelu",wa="Prod",Sa="RaggedGather",Ia="RaggedTensorToTensor",Na="Range",va="Real",Tn="Reciprocal",wn="Relu",ka="Reshape",Ea="ResizeNearestNeighbor",Sl="ResizeNearestNeighborGrad",$a="ResizeBilinear",Il="ResizeBilinearGrad",Sn="Relu6",Ra="Reverse",In="Round",Nn="Rsqrt",Da="ScatterNd",Aa="SearchSorted",Fa="Select",vn="Selu",_a="Slice";var kn="Sinh",En="Sign",$n="Sigmoid",Rn="Softplus",Dn="Sqrt";var Oa="SpaceToBatchND",Pa="SplitV",La="Softmax",Ba="SparseFillEmptyRows",Ma="SparseReshape",Va="SparseSegmentMean",Ga="SparseSegmentSum",za="SparseToDense",An="SquaredDifference",Nl="Square",Wa="StridedSlice",Ua="StringNGrams",Ha="StringSplit",Ka="StringToHashBucketFast";var Fn="Tanh",xo="Tile",qa="TopK",Xa="Transform",yo="Transpose",ja="Unique",Ya="Unpack",Za="UnsortedSegmentSum";var Qa="ZerosLike",_n="Step",bx="FromPixels",Ja="RotateWithOffset",On="_FusedMatMul",Pn="FusedConv2D",Ln="FusedDepthwiseConv2D";function qr(...r){_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(...r)}function HE(...r){_().getBool("IS_TEST")||_().getBool("PROD")||console.log(...r)}var vl=hp("kernelRegistry",()=>new Map),KE=hp("gradRegistry",()=>new Map);function hd(r,t){let e=Tx(r,t);return vl.get(e)}function gd(r){return KE.get(r)}function xd(r){let t=vl.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,a]=n,[i]=s.split("_");i===r&&e.push(a)}return e}function kl(r){let{kernelName:t,backendName:e}=r,o=Tx(t,e);vl.has(o)&&qr(`The kernel '${t}' for backend '${e}' is already registered`),vl.set(o,r)}function Tx(r,t){return`${t}_${r}`}var y={};Ft(y,{arraysEqual:()=>je,assert:()=>E,assertNonNegativeIntegerDimensions:()=>mp,assertNonNull:()=>ze,assertShapesMatch:()=>Xt,bytesFromStringArray:()=>ld,bytesPerElement:()=>dl,checkConversionForErrors:()=>id,clamp:()=>bs,computeStrides:()=>Sr,createScalarValue:()=>JE,createShuffledIndices:()=>FE,decodeString:()=>ni,distSquared:()=>$E,encodeString:()=>oi,fetch:()=>e$,fingerPrint64:()=>QE,flatten:()=>mo,getArrayFromDType:()=>ad,getTypedArrayFromDType:()=>sd,hasEncodingLoss:()=>PE,hexToLong:()=>gp,indexToLoc:()=>ME,inferDtype:()=>Ts,inferFromImplicitShape:()=>OE,isBoolean:()=>dx,isFunction:()=>hl,isInt:()=>Kr,isNumber:()=>hx,isPromise:()=>fp,isScalarShape:()=>RE,isString:()=>Cs,isTypedArray:()=>Re,isValidDtype:()=>pd,locToIndex:()=>BE,makeOnesTypedArray:()=>up,makeZerosNestedTypedArray:()=>LE,makeZerosTypedArray:()=>Ss,nearestDivisor:()=>ws,nearestLargerEven:()=>vE,now:()=>zn,parseAxisParam:()=>fo,randUniform:()=>EE,repeatedTry:()=>_E,rightPad:()=>Wo,shuffle:()=>fx,shuffleCombo:()=>NE,sizeFromShape:()=>Ct,sizeToSquarishShape:()=>AE,squeezeShape:()=>nd,sum:()=>kE,swap:()=>fl,tanh:()=>DE,toNestedArray:()=>zo,toTypedArray:()=>ri});var Td=od(Ax());var Gn=Td.default||Td;function gp(r){return Gn.fromString(r,!0,16)}var _x=gp("c3a5c85c97cb3127"),Vn=gp("b492b66fbe98f273"),Ce=gp("9ae16a3b2f90404f");function Cd(r){return r.xor(r.shru(47))}function Ox(r,t,e){let o=r.slice(t,t+e);return Gn.fromBytes(Array.from(o),!0,!0)}function Bt(r,t){return Ox(r,t,8)}function Fx(r,t){return Ox(r,t,4)}function ae(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function bo(r,t,e=gp("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function XE(r,t,e,o,n,s){n=n.add(r),s=ae(s.add(n).add(o),21);let a=n;return n=n.add(t),n=n.add(e),s=s.add(ae(n,44)),[n.add(o),s.add(a)]}function $l(r,t,e,o){return XE(Bt(r,t),Bt(r,t+8),Bt(r,t+16),Bt(r,t+24),e,o)}function jE(r,t=r.length){if(t>=8){let e=Ce.add(t*2),o=Bt(r,0).add(Ce),n=Bt(r,t-8),s=ae(n,37).mul(e).add(o),a=ae(o,25).add(n).mul(e);return bo(s,a,e)}if(t>=4){let e=Ce.add(t*2),o=Fx(r,0);return bo(o.shl(3).add(t),Fx(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),a=t+(n<<2);return Cd(Ce.mul(s).xor(_x.mul(a))).mul(Ce)}return Ce}function YE(r,t=r.length){let e=Ce.add(t*2),o=Bt(r,0).mul(Vn),n=Bt(r,8),s=Bt(r,t-8).mul(e),a=Bt(r,t-16).mul(Ce);return bo(ae(o.add(n),43).add(ae(s,30)).add(a),o.add(ae(n.add(Ce),18)).add(s),e)}function ZE(r,t=r.length){let e=Ce.add(t*2),o=Bt(r,0).mul(Ce),n=Bt(r,8),s=Bt(r,t-8).mul(e),a=Bt(r,t-16).mul(Ce),i=ae(o.add(n),43).add(ae(s,30)).add(a),p=bo(i,o.add(ae(n.add(Ce),18)).add(s),e),l=Bt(r,16).mul(e),c=Bt(r,24),u=i.add(Bt(r,t-32)).mul(e),m=p.add(Bt(r,t-24)).mul(e);return bo(ae(l.add(c),43).add(ae(u,30)).add(m),l.add(ae(c.add(o),18)).add(u),e)}function QE(r,t=r.length){let e=Gn.fromNumber(81,!0);if(t<=32)return t<=16?jE(r,t):YE(r,t);if(t<=64)return ZE(r,t);let o=e,n=e.mul(Vn).add(113),s=Cd(n.mul(Ce).add(113)).mul(Ce),a=[Gn.UZERO,Gn.UZERO],i=[Gn.UZERO,Gn.UZERO];o=o.mul(Ce).add(Bt(r,0));let p=0,l=(t-1>>6)*64,c=l+(t-1&63)-63;do o=ae(o.add(n).add(a[0]).add(Bt(r,p+8)),37).mul(Vn),n=ae(n.add(a[1]).add(Bt(r,p+48)),42).mul(Vn),o=o.xor(i[1]),n=n.add(a[0]).add(Bt(r,p+40)),s=ae(s.add(i[0]),33).mul(Vn),a=$l(r,p,a[1].mul(Vn),o.add(i[0])),i=$l(r,p+32,s.add(i[1]),n.add(Bt(r,p+16))),[s,o]=[o,s],p+=64;while(p!==l);let u=Vn.add(s.and(255).shl(1));return p=c,i[0]=i[0].add(t-1&63),a[0]=a[0].add(i[0]),i[0]=i[0].add(a[0]),o=ae(o.add(n).add(a[0]).add(Bt(r,p+8)),37).mul(u),n=ae(n.add(a[1]).add(Bt(r,p+48)),42).mul(u),o=o.xor(i[1].mul(9)),n=n.add(a[0].mul(9).add(Bt(r,p+40))),s=ae(s.add(i[0]),33).mul(u),a=$l(r,p,a[1].mul(u),o.add(i[0])),i=$l(r,p+32,s.add(i[1]),n.add(Bt(r,p+16))),[s,o]=[o,s],bo(bo(a[0],i[0],u).add(Cd(n).mul(_x)).add(s),bo(a[1],i[1],u).add(o),u)}function JE(r,t){return t==="string"?oi(r):ri([r],t)}function t$(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function ri(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=mo(r)),_().getBool("DEBUG")&&id(r,t),t$(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function zn(){return _().platform.now()}function e$(r,t){return _().platform.fetch(r,t)}function oi(r,t="utf-8"){return t=t||"utf-8",_().platform.encode(r,t)}function ni(r,t="utf-8"){return t=t||"utf-8",_().platform.decode(r,t)}var Rl=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new wd)}profileKernel(t,e,o){let n,s=()=>{n=o()},a,i=zn();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let l of n)l.dataSync();a=Promise.resolve({kernelMs:zn()-i})}if(_().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let l=0;l<n.length;l++){let c=n[l];c.data().then(u=>{r$(u,c.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:a.then(l=>l.kernelMs),extraInfo:a.then(l=>l.getExtraProfileInfo!=null?l.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:a}=t;o.forEach(i=>{Promise.all([i.data(),n,a]).then(p=>{this.logger.logKernelProfile(e,i,p[0],p[1],s,p[2])})})}};function r$(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var wd=class{logKernelProfile(t,e,o,n,s,a){let i=typeof n=="number"?Wo(`${n}ms`,9):n.error,p=Wo(t,25),l=e.rank,c=e.size,u=Wo(e.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let g=d.shape||e.shape,h=g.length;m+=`${f}: ${h}D ${h>0?g:""} `}}console.log(`%c${p}	%c${i}	%c${l}D ${u}	%c${c}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function Px(r,t,e){let o={},n={};for(let p=0;p<t.length;p++)o[t[p].id]=!0;for(let p=0;p<r.length;p++){let l=r[p],c=l.inputs;for(let u in c){let m=c[u],f=!1;for(let d=0;d<t.length;d++)if(o[m.id]){l.outputs.forEach(g=>o[g.id]=!0),f=!0,n[l.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let a={};for(let p=r.length-1;p>=0;p--){let l=r[p],c=l.inputs;for(let u=0;u<l.outputs.length;u++)if(s[l.outputs[u].id]){for(let m in c)s[c[m].id]=!0,a[l.id]=!0;break}}let i=[];for(let p=0;p<r.length;p++){let l=r[p];if(n[l.id]&&a[l.id]){let c={};for(let m in l.inputs){let f=l.inputs[m];o[f.id]&&(c[m]=f)}let u=Object.assign({},l);u.inputs=c,u.outputs=l.outputs,i.push(u)}}return i}function Lx(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],a=[];if(s.outputs.forEach(p=>{let l=r[p.id];l!=null?a.push(l):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let i=s.gradient(a);for(let p in s.inputs){if(!(p in i))throw new Error(`Cannot backprop through input ${p}. Available gradients found: ${Object.keys(i)}.`);let l=e(()=>i[p]());if(l.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${p} must have 'float32' dtype, but has '${l.dtype}'`);let c=s.inputs[p];if(!je(l.shape,c.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${p}' has shape '${l.shape}', which does not match the shape of the input '${c.shape}'`);if(r[c.id]==null)r[c.id]=l;else{let u=r[c.id];r[c.id]=o(u,l),u.dispose()}}}}var Bx=20,xp=3,Sd=7;function Mx(r,t,e,o){let n=Sr(t),s=o$(r,t,e,n),a=t.length,i=Dl(r,t,e,n,s),p=["Tensor"];return o&&(p.push(`  dtype: ${e}`),p.push(`  rank: ${a}`),p.push(`  shape: [${t}]`),p.push("  values:")),p.push(i.map(l=>"    "+l).join(`
`)),p.join(`
`)}function o$(r,t,e,o){let n=Ct(t),s=o[o.length-1],a=new Array(s).fill(0),i=t.length,p=e==="complex64"?bp(r):r;if(i>1)for(let l=0;l<n/s;l++){let c=l*s;for(let u=0;u<s;u++)a[u]=Math.max(a[u],yp(p[c+u],0,e).length)}return a}function yp(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(Sd))} + ${parseFloat(r[1].toFixed(Sd))}j`:Cs(r)?o=`'${r}'`:e==="bool"?o=Vx(r):o=parseFloat(r.toFixed(Sd)).toString(),Wo(o,t)}function Vx(r){return r===0?"false":"true"}function Dl(r,t,e,o,n,s=!0){let a=e==="complex64"?2:1,i=t[0],p=t.length;if(p===0){if(e==="complex64"){let g=bp(r);return[yp(g[0],0,e)]}return e==="bool"?[Vx(r[0])]:[r[0].toString()]}if(p===1){if(i>Bx){let h=xp*a,x=Array.from(r.slice(0,h)),b=Array.from(r.slice((i-xp)*a,i*a));return e==="complex64"&&(x=bp(x),b=bp(b)),["["+x.map((w,S)=>yp(w,n[S],e)).join(", ")+", ..., "+b.map((w,S)=>yp(w,n[i-xp+S],e)).join(", ")+"]"]}return["["+(e==="complex64"?bp(r):Array.from(r)).map((h,x)=>yp(h,n[x],e)).join(", ")+"]"]}let l=t.slice(1),c=o.slice(1),u=o[0]*a,m=[];if(i>Bx){for(let g=0;g<xp;g++){let h=g*u,x=h+u;m.push(...Dl(r.slice(h,x),l,e,c,n,!1))}m.push("...");for(let g=i-xp;g<i;g++){let h=g*u,x=h+u;m.push(...Dl(r.slice(h,x),l,e,c,n,g===i-1))}}else for(let g=0;g<i;g++){let h=g*u,x=h+u;m.push(...Dl(r.slice(h,x),l,e,c,n,g===i-1))}let f=p===2?",":"";m[0]="["+m[0]+f;for(let g=1;g<m.length-1;g++)m[g]=" "+m[g]+f;let d=`,
`;for(let g=2;g<p;g++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function bp(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var Et=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=Ct(t),o!=null){let n=o.length;E(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||ad(e,this.size),this.strides=Sr(t)}set(t,...e){e.length===0&&(e=[0]),E(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return dr().makeTensor(this.values,this.shape,this.dtype)}},dr=null,si=null,n$=null;function Gx(r){dr=r}function zx(r){si=r}function Wx(r){n$=r}var Dt=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=Ct(t),this.strides=Sr(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return si.buffer(this.shape,this.dtype,t)}bufferSync(){return si.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return zo(this.shape,t,this.dtype==="complex64")}arraySync(){return zo(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=dr().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>ni(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),dr().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=dr().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>ni(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await dr().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(dr().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return si.print(this,t)}clone(){return this.throwIfDisposed(),si.clone(this)}toString(t=!1){let e=this.dataSync();return Mx(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),si.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),dr().makeVariable(this,t,e,o)}};Object.defineProperty(Dt,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function R(){return hp("Tensor",()=>Dt)}R();var Co=class extends Dt{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!je(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);dr().disposeTensor(this),this.dataId=t.dataId,dr().incRef(this,null)}dispose(){dr().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(Co,Symbol.hasInstance,{value:r=>r instanceof Dt&&r.assign!=null&&r.assign instanceof Function});var Id;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Id||(Id={}));var Nd;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(Nd||(Nd={}));var vd;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(vd||(vd={}));var kd;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(kd||(kd={}));var Ed;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(Ed||(Ed={}));var s$={float32:kd,int32:Nd,bool:vd,complex64:Ed};function Zt(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return s$[r][t]}function Wn(r){return Zt(r,"int32")}function dt(r,t){if(r.dtype===t.dtype)return[r,t];let e=Zt(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function Ux(r,t){E(r.dtype===t.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${t.dtype}) input must match`)}function Al(r){let t=[];return Hx(r,t,new Set),t}function Hx(r,t,e){if(r==null)return;if(r instanceof Dt){t.push(r);return}if(!a$(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),Hx(s,t,e))}}function a$(r){return Array.isArray(r)||typeof r=="object"}function $d(r){return r.kernelName!=null}var Fl=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},Cp=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new Fl}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(qr(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new Rl(this.backendInstance),!0}setupRegisteredKernels(){xd(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){xd(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof Hr)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(a=>n<this.pendingBackendInitId?!1:(this.registry[t]=a,this.pendingBackendInit=null,!0)).catch(a=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,qr(`Initialization of backend ${t} failed`),qr(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return qr(`Initialization of backend ${t} failed`),qr(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),a=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=k.runKernel(go,{x:t}),o={x:t},n=a=>({x:()=>{let i="float32",p={x:a},l={dtype:i};return k.runKernel(ho,p,l)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(hd(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(p=>{s+=p.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],i=n-e-s-a;if(i>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${i} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let i;this.backendName==null&&this.backend;let p,l=$d(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if($d(t)){let{kernelName:d,inputs:g,attrs:h}=t;this.backendName==null&&this.backend;let x=hd(d,this.backendName);E(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),i=()=>{let b=this.backend.numDataIds();p=x.kernelFunc({inputs:g,attrs:h,backend:this.backend});let w=Array.isArray(p)?p:[p];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,b,w);let S=w.map(v=>v.rank!=null?v:this.makeTensorFromTensorInfo(v));if(n){let v=this.getTensorsForGradient(d,g,S);o=this.saveTensorsForBackwardMode(v)}return S}}else{let{forwardFunc:d}=t,g=h=>{n&&(o=h.map(x=>this.keep(this.clone(x))))};i=()=>{let h=this.backend.numDataIds();p=this.tidy(()=>d(this.backend,g));let x=Array.isArray(p)?p:[p];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(l,h,x),x}}let{inputs:c,attrs:u}=t,m=$d(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=i():(f=this.profiler.profileKernel(l,c,()=>i()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),n&&this.addTapeNode(l,c,e,m,o,u),this.state.profiling&&this.state.activeProfile.kernels.push({name:l,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(c).map(d=>c[d]!=null?c[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(p)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=gd(t);if(n!=null){let s=n.inputsToSave||[],a=n.outputsToSave||[],i;n.saveAllInputs?(E(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),i=Object.keys(e).map(l=>e[l])):i=s.map(l=>e[l]);let p=o.filter((l,c)=>a[c]);return i.concat(p)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&Cs(t[0])&&(s=t.map(p=>oi(p)));let a=n.write(s,e,o),i=new Dt(e,o,a,this.nextTensorId());if(this.trackTensor(i,n),o==="string"){let p=this.state.tensorInfo.get(a),l=ld(s);this.state.numBytes+=l-p.bytes,p.bytes=l}return i}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,a=new Dt(n,s,o,this.nextTensorId());return this.trackTensor(a,e),a}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new Co(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*dl(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof Co||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*dl(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,a){let i={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},p=gd(t);p!=null&&(n=p.gradFunc),n!=null&&(i.gradient=l=>(l=l.map((c,u)=>{if(c==null){let m=o[u],f=Ss(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return c}),n(l.length>1?l:l[0],s,a))),this.state.activeTape.push(i)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=Al(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!o.has(a.id)&&a.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(E(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));E(s instanceof Dt,()=>"The result y returned by f() must be a tensor.");let a=Px(this.state.activeTape,e,s);if(!n&&a.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let i={};i[s.id]=o??i$(s.shape),Lx(i,a,l=>this.tidy(l),p$);let p=e.map(l=>i[l.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(l=>{for(let c of l.saved)c.dispose()}),this.state.activeTape=null),{value:s,grads:p}})}customGrad(t){return E(hl(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{E(e.every(i=>i instanceof Dt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((i,p)=>{n[p]=i});let s=(i,p)=>(o=t(...e,p),E(o.value instanceof Dt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),E(hl(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),a=(i,p)=>{let l=o.gradFunc(i,p),c=Array.isArray(l)?l:[l];E(c.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),E(c.every(m=>m instanceof Dt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let u={};return c.forEach((m,f)=>{u[f]=()=>m}),u};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=zn(),o=await this.backend.time(t);return o.wallMs=zn()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new Fl;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};Cp.nextTensorId=0;Cp.nextVariableId=0;function i$(r){let t=up(Ct(r),"float32");return k.makeTensor(t,r,"float32")}function Rd(){let r=md();if(r._tfengine==null){let t=new dp(r);r._tfengine=new Cp(t)}return yx(r._tfengine.ENV),Gx(()=>r._tfengine),r._tfengine}var k=Rd();function p$(r,t){let e={a:r,b:t};return k.runKernel("Add",e)}var To={};Ft(To,{isBrowser:()=>Ad,isMobile:()=>u$,mockIsMobile:()=>c$});function l$(){return typeof navigator<"u"&&navigator!=null}var Dd;function c$(r){Dd=r}function u$(r){if(Dd!==void 0)return Dd;if(r||l$()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function Ad(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var Fe=_();Fe.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});Fe.registerFlag("IS_BROWSER",()=>Ad());Fe.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");Fe.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));Fe.registerFlag("PROD",()=>!1);Fe.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Fe.getBool("DEBUG"));Fe.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);Fe.registerFlag("IS_TEST",()=>!1);Fe.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>!0);Fe.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);Fe.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);Fe.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);Fe.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function Ie(r,t){let e=r;if(Re(r))return t==="string"?[]:[r.length];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||Re(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&_().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&qx(r,o,[]),o}function qx(r,t,e){if(e=e||[],!Array.isArray(r)&&!Re(r)){E(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}E(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),E(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)qx(r[n],o,e.concat(n))}function Kx(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function T(r,t,e,o="numeric"){if(r instanceof Dt)return Kx(o,r.dtype,t,e),r;let n=Ts(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),Kx(o,n,t,e),r==null||!Re(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let p=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${p}'`)}let s=Ie(r,n);!Re(r)&&!Array.isArray(r)&&(r=[r]);let i=n!=="string"?ri(r,n):mo(r,[],!0);return k.makeTensor(i,s,n)}function Hn(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>T(s,`${t}[${a}]`,e,o))}var Fd="__op";function I(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+Fd;let n=(...s)=>{k.startScope(e);try{let a=o(...s);return fp(a)&&console.error("Cannot return a Promise inside of tidy."),k.endScope(a),a}catch(a){throw k.endScope(null),a}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}function m$(r,t){let e=T(r,"real","complex"),o=T(t,"imag","complex");Xt(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return k.runKernel(Fs,n)}var Ne=I({complex_:m$});function Te(r,t,e,o){if(o==null&&(o=Ts(r)),o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(!Re(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){mp(t);let n=Ct(t),s=Ct(e);E(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let a=0;a<e.length;++a){let i=e[a],p=a===e.length-1?i!==Ct(t.slice(a)):!0;E(e[a]===t[a]||!p,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!Re(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?ri(r,o):mo(r,[],!0),k.makeTensor(r,t,o)}function ce(r,t,e){let o=Ie(r,e);return Te(r,t,o,e)}var Tp={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var _l=4;async function jx(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<n.length;++a){let i=n[a],p=Array.isArray(r)?r[a].tensor:r[i];if(p.dtype!=="float32"&&p.dtype!=="int32"&&p.dtype!=="bool"&&p.dtype!=="string"&&p.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${i}': ${p.dtype}`);let l={name:i,shape:p.shape,dtype:p.dtype};if(p.dtype==="string"){let c=new Promise(async u=>{let m=await p.bytes(),f=m.reduce((h,x)=>h+x.length,0)+_l*m.length,d=new Uint8Array(f),g=0;for(let h=0;h<m.length;h++){let x=m[h],b=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(b,g),g+=_l,d.set(x,g),g+=x.length}u(d)});o.push(c)}else o.push(p.data());t!=null&&(l.group=t),e.push(l)}let s=await Promise.all(o);return{data:f$(s),specs:e}}function Ol(r,t){let e={},o,n=0;for(let s of t){let a=s.name,i=s.dtype,p=s.shape,l=Ct(p),c;if("quantization"in s){let u=s.quantization;if(u.dtype==="uint8"||u.dtype==="uint16"){if(!("min"in u&&"scale"in u))throw new Error(`Weight ${s.name} with quantization ${u.dtype} doesn't have corresponding metadata min and scale.`)}else if(u.dtype==="float16"){if(i!=="float32")throw new Error(`Weight ${s.name} is quantized with ${u.dtype} which only supports weights of type float32 not ${i}.`)}else throw new Error(`Weight ${s.name} has unknown quantization dtype ${u.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let m=Tp[u.dtype],f=r.slice(n,n+l*m),d=u.dtype==="uint8"?new Uint8Array(f):new Uint16Array(f);if(i==="float32")if(u.dtype==="uint8"||u.dtype==="uint16"){c=new Float32Array(d.length);for(let g=0;g<d.length;g++){let h=d[g];c[g]=h*u.scale+u.min}}else if(u.dtype==="float16")o===void 0&&(o=x$()),c=o(d);else throw new Error(`Unsupported quantization type ${u.dtype} for weight type float32.`);else if(i==="int32"){if(u.dtype!=="uint8"&&u.dtype!=="uint16")throw new Error(`Unsupported quantization type ${u.dtype} for weight type int32.`);c=new Int32Array(d.length);for(let g=0;g<d.length;g++){let h=d[g];c[g]=Math.round(h*u.scale+u.min)}}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=l*m}else if(i==="string"){let u=Ct(s.shape);c=[];for(let m=0;m<u;m++){let f=new Uint32Array(r.slice(n,n+_l))[0];n+=_l;let d=new Uint8Array(r.slice(n,n+f));c.push(d),n+=f}}else{let u=Tp[i],m=r.slice(n,n+l*u);if(i==="float32")c=new Float32Array(m);else if(i==="int32")c=new Int32Array(m);else if(i==="bool")c=new Uint8Array(m);else if(i==="complex64"){c=new Float32Array(m);let f=new Float32Array(c.length/2),d=new Float32Array(c.length/2);for(let x=0;x<f.length;x++)f[x]=c[x*2],d[x]=c[x*2+1];let g=ce(f,p,"float32"),h=ce(d,p,"float32");e[a]=Ne(g,h),g.dispose(),h.dispose()}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=l*u}i!=="complex64"&&(e[a]=ce(c,p,i))}return e}function f$(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}var _d=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function Xx(r){return _d?Buffer.byteLength(r):new Blob([r]).size}function Yx(r){if(_d)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function Zx(r){if(_d){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function ai(r){if(r.length===1)return r[0];let t=0;r.forEach(n=>{t+=n.byteLength});let e=new Uint8Array(t),o=0;return r.forEach(n=>{e.set(new Uint8Array(n),o),o+=n.byteLength}),e.buffer}function Od(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function Pl(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function Pd(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),o}async function ii(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),Pd(r,e,o)}function Ir(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:Xx(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:Xx(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:r.weightData.byteLength}}function Ll(r){let t=[];for(let e of r)t.push(...e.weights);return t}function d$(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function h$(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function g$(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function x$(){let r=d$(),t=h$(),e=g$();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let a=0;a<o.length;a++){let i=o[a],p=r[e[i>>10]+(i&1023)]+t[i>>10];s[a]=p}return new Float32Array(n)}}var ne=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let i=a(t,o);i!==null&&n.push(i)}),n}},Qx=r=>ne.registerSaveRouter(r),Jx=r=>ne.registerLoadRouter(r),ty=r=>ne.getSaveHandlers(r),ey=(r,t)=>ne.getLoadHandlers(r,t);var Ld="tensorflowjs",Bd=1,Kn="models_store",wo="model_info_store";function ry(){if(!_().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function Md(r){let t=r.result;t.createObjectStore(Kn,{keyPath:"modelPath"}),t.createObjectStore(wo,{keyPath:"modelPath"})}var Nr=class{constructor(t){if(this.indexedDB=ry(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open(Ld,Bd);s.onupgradeneeded=()=>Md(s),s.onsuccess=()=>{let a=s.result;if(e==null){let i=a.transaction(Kn,"readonly"),l=i.objectStore(Kn).get(this.modelPath);l.onsuccess=()=>{if(l.result==null)return a.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(l.result.modelArtifacts)},l.onerror=c=>(a.close(),n(l.error)),i.oncomplete=()=>a.close()}else{let i=Ir(e),p=a.transaction(wo,"readwrite"),l=p.objectStore(wo),c=l.put({modelPath:this.modelPath,modelArtifactsInfo:i}),u;c.onsuccess=()=>{u=a.transaction(Kn,"readwrite");let f=u.objectStore(Kn).put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:i});f.onsuccess=()=>o({modelArtifactsInfo:i}),f.onerror=d=>{l=p.objectStore(wo);let g=l.delete(this.modelPath);g.onsuccess=()=>(a.close(),n(f.error)),g.onerror=h=>(a.close(),n(f.error))}},c.onerror=m=>(a.close(),n(c.error)),p.oncomplete=()=>{u==null?a.close():u.oncomplete=()=>a.close()}}},s.onerror=a=>n(s.error)})}};Nr.URL_SCHEME="indexeddb://";var oy=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Nr.URL_SCHEME)?y$(r.slice(Nr.URL_SCHEME.length)):null;ne.registerSaveRouter(oy);ne.registerLoadRouter(oy);function y$(r){return new Nr(r)}function b$(r){return r.startsWith(Nr.URL_SCHEME)?r.slice(Nr.URL_SCHEME.length):r}var Bl=class{constructor(){this.indexedDB=ry()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open(Ld,Bd);o.onupgradeneeded=()=>Md(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(wo,"readonly"),i=s.objectStore(wo).getAll();i.onsuccess=()=>{let p={};for(let l of i.result)p[l.modelPath]=l.modelArtifactsInfo;t(p)},i.onerror=p=>(n.close(),e(i.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=b$(t),new Promise((e,o)=>{let n=this.indexedDB.open(Ld,Bd);n.onupgradeneeded=()=>Md(n),n.onsuccess=()=>{let s=n.result,a=s.transaction(wo,"readwrite"),i=a.objectStore(wo),p=i.get(t),l;p.onsuccess=()=>{if(p.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let c=i.delete(t),u=()=>{l=s.transaction(Kn,"readwrite");let f=l.objectStore(Kn).delete(t);f.onsuccess=()=>e(p.result.modelArtifactsInfo),f.onerror=d=>o(p.error)};c.onsuccess=u,c.onerror=m=>(u(),s.close(),o(p.error))}},p.onerror=c=>(s.close(),o(p.error)),a.oncomplete=()=>{l==null?s.close():l.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var Xr="/",pi="tensorflowjs_models",ny="info",C$="model_topology",T$="weight_specs",w$="weight_data",S$="model_metadata";function sy(r){return{info:[pi,r,ny].join(Xr),topology:[pi,r,C$].join(Xr),weightSpecs:[pi,r,T$].join(Xr),weightData:[pi,r,w$].join(Xr),modelMetadata:[pi,r,S$].join(Xr)}}function ay(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function I$(r){let t=r.split(Xr);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(Xr)}function N$(r){return r.startsWith(vr.URL_SCHEME)?r.slice(vr.URL_SCHEME.length):r}var vr=class{constructor(t){if(!_().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=sy(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=Ir(t);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,Yx(t.weightData));let s={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(s)),{modelArtifactsInfo:n}}catch{throw ay(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let i=JSON.parse(s);e.format=i.format,e.generatedBy=i.generatedBy,e.convertedBy=i.convertedBy,i.signature!=null&&(e.signature=i.signature),i.userDefinedMetadata!=null&&(e.userDefinedMetadata=i.userDefinedMetadata),i.modelInitializer!=null&&(e.modelInitializer=i.modelInitializer),i.trainingConfig!=null&&(e.trainingConfig=i.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=Zx(a),e}};vr.URL_SCHEME="localstorage://";var iy=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(vr.URL_SCHEME)?v$(r.slice(vr.URL_SCHEME.length)):null;ne.registerSaveRouter(iy);ne.registerLoadRouter(iy);function v$(r){return new vr(r)}var Ml=class{constructor(){E(_().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),E(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=pi+Xr,o=Xr+ny;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let a=I$(s);t[a]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=N$(t);let e=sy(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return ay(e),o}};var li="://",hr=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){E(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(li)&&(t=t.slice(0,t.indexOf(li))),E(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();E(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}};function Vl(r){if(r.indexOf(li)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${hr.getSchemes().join(",")}`);return{scheme:r.split(li)[0],path:r.split(li)[1]}}async function py(r,t,e=!1){E(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=ne.getLoadHandlers(r);E(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),E(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=ne.getSaveHandlers(t);E(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),E(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let a=s[0],i=Vl(r).scheme,p=Vl(r).path,l=i===Vl(r).scheme,c=await n.load();e&&l&&await hr.getManager(i).removeModel(p);let u=await a.save(c);return e&&!l&&await hr.getManager(i).removeModel(p),u.modelArtifactsInfo}async function ly(){let r=hr.getSchemes(),t={};for(let e of r){let o=await hr.getManager(e).listModels();for(let n in o){let s=e+li+n;t[s]=o[n]}}return t}async function cy(r){let t=Vl(r);return hr.getManager(t.scheme).removeModel(t.path)}async function uy(r,t){return py(r,t,!1)}async function my(r,t){return py(r,t,!0)}var Vd=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(!window||!_().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}};if(_().get("IS_BROWSER")){_().setPlatform("browser",new Vd);try{hr.registerManager(vr.URL_SCHEME,new Ml)}catch{}try{hr.registerManager(Nr.URL_SCHEME,new Bl)}catch{}}var E$={importFetch:()=>(fy(),IE(k$))},Gd;var zd=class{constructor(){this.util=dy(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return _().global.fetch!=null?_().global.fetch(t,e):(Gd==null&&(Gd=E$.importFetch()),Gd(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}};_().get("IS_NODE")&&!_().get("IS_BROWSER")&&_().setPlatform("node",new zd);function et(r,t="float32",e){return t=t||"float32",mp(r),new Et(r,t,e)}function $$(r,t){let e=T(r,"x","cast");if(!pd(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return k.runKernel(ho,o,n)}var xt=I({cast_:$$});function R$(r){let e={x:T(r,"x","clone","string_or_numeric")};return k.runKernel(go,e)}var _e=I({clone_:R$});function Gl(r,t=!1){console.log(r.toString(t))}Rd();var D$={buffer:et,cast:xt,clone:_e,print:Gl};zx(D$);var Ip={};Ft(Ip,{browserFiles:()=>gy,browserHTTPRequest:()=>by,concatenateArrayBuffers:()=>ai,copyModel:()=>uy,decodeWeights:()=>Ol,encodeWeights:()=>jx,fromMemory:()=>Cy,fromMemorySync:()=>Xd,getLoadHandlers:()=>ey,getModelArtifactsForJSON:()=>ii,getModelArtifactsForJSONSync:()=>Pd,getModelArtifactsInfoForJSON:()=>Ir,getSaveHandlers:()=>ty,getWeightSpecs:()=>Ll,http:()=>Wl,isHTTPScheme:()=>zl,listModels:()=>ly,loadWeights:()=>xy,moveModel:()=>my,registerLoadRouter:()=>Jx,registerSaveRouter:()=>Qx,removeModel:()=>cy,weightsLoaderFactory:()=>Kd,withSaveHandler:()=>Ty,withSaveHandlerSync:()=>wy});var A$="model",F$=".json",_$=".weights.bin";function hy(r){return new Promise(t=>setTimeout(t)).then(r)}var ci=class r{constructor(t){if(!_().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=A$),this.modelJsonFileName=t+F$,this.weightDataFileName=t+_$}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=window.URL.createObjectURL(new Blob([t.weightData],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],n=Pl(t,o),s=window.URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=s,await hy(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let i=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;i.download=this.weightDataFileName,i.href=e,await hy(()=>i.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:Ir(t)}}}};ci.URL_SCHEME="downloads://";var Wd=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),a=s.modelTopology;if(a==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:a});return}let p=ii(s,l=>this.loadWeights(l));t(p)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let a of t)e.push(...a.weights),o.push(...a.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(a=>this.loadWeightsFile(a,n[a]));return Promise.all(s).then(a=>[e,ai(a)])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=a=>{let i=a.target.result;o(i)},s.onerror=a=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>Od(s.name)),n={};for(let s of t)s.paths.forEach(a=>{let i=Od(a);if(e.indexOf(i)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${i}'`);if(e.push(i),o.indexOf(i)===-1)throw new Error(`Weight file with basename '${i}' is not provided.`);n[a]=this.weightsFiles[o.indexOf(i)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},O$=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(ci.URL_SCHEME)?P$(r.slice(ci.URL_SCHEME.length)):null;ne.registerSaveRouter(O$);function P$(r="model"){return new ci(r)}function gy(r){return new Wd(r)}function Ud(r,t,e,o){a(r),e=e??0,o=o??1,i(e,o);let n=0,s=p=>(p.then(l=>{let c=e+ ++n/r.length*(o-e);return t(c),l}),p);function a(p){E(p!=null&&Array.isArray(p)&&p.length>0,()=>"promises must be a none empty array")}function i(p,l){E(p>=0&&p<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${p}`),E(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${l}`),E(l>=p,()=>`startFraction must be no more than endFraction, but got startFraction ${p} and endFraction ${l}`)}return Promise.all(r.map(s))}async function Hd(r,t){t==null&&(t={});let e=t.fetchFunc==null?_().platform.fetch:t.fetchFunc,o=r.map(u=>e(u,t.requestInit,{isBinary:!0})),i=(t.onProgress==null?await Promise.all(o):await Ud(o,t.onProgress,0,.5)).map(u=>u.arrayBuffer());return t.onProgress==null?await Promise.all(i):await Ud(i,t.onProgress,.5,1)}async function xy(r,t="",e,o){return Kd(a=>Hd(a,{requestInit:o}))(r,t,e)}function Kd(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},a=o!=null?o.map(()=>!1):[],i=[];if(t.forEach((f,d)=>{let g=0;f.weights.forEach(h=>{let x="quantization"in h?h.quantization.dtype:h.dtype,b=Tp[x]*Ct(h.shape),w=()=>{n[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:h,groupOffset:g,sizeBytes:b})};o!=null?o.forEach((S,v)=>{S===h.name&&(w(),a[v]=!0)}):w(),i.push(h.name),g+=b})}),!a.every(f=>f)){let f=o.filter((d,g)=>!a[g]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${i.join(", ")}.`)}let p=n.reduce((f,d,g)=>(d&&f.push(g),f),[]),l=[];p.forEach(f=>{t[f].paths.forEach(d=>{let g=e+(e.endsWith("/")?"":"/")+d;l.push(g)})});let c=await r(l),u={},m=0;return p.forEach(f=>{let d=t[f].paths.length,g=0;for(let S=0;S<d;S++)g+=c[m+S].byteLength;let h=new ArrayBuffer(g),x=new Uint8Array(h),b=0;for(let S=0;S<d;S++){let v=new Uint8Array(c[m+S]);x.set(v,b),b+=v.byteLength}s[f].forEach(S=>{let v=h.slice(S.groupOffset,S.groupOffset+S.sizeBytes),$=Ol(v,[S.manifestEntry]);for(let D in $)u[D]=$[D]}),m+=d}),u}}var L$="application/octet-stream",B$="application/json",wp=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.onProgress=e.onProgress,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(E(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=_().platform.fetch,E(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&E(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{}}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=Pl(t,o);e.body.append("model.json",new Blob([JSON.stringify(n)],{type:B$}),"model.json"),t.weightData!=null&&e.body.append("model.weights.bin",new Blob([t.weightData],{type:L$}),"model.weights.bin");let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:Ir(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async load(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return ii(e,s=>this.loadWeights(s))}async loadWeights(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=M$(e),s=this.weightPathPrefix||o,a=Ll(t),i=[],p=[];for(let c of t)for(let u of c.paths)this.weightUrlConverter!=null?p.push(this.weightUrlConverter(u)):i.push(s+u+n);this.weightUrlConverter&&i.push(...await Promise.all(p));let l=await Hd(i,{requestInit:this.requestInit,fetchFunc:this.fetch,onProgress:this.onProgress});return[a,ai(l)]}};wp.URL_SCHEME_REGEX=/^https?:\/\//;function M$(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function zl(r){return r.match(wp.URL_SCHEME_REGEX)!=null}var yy=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>zl(o)):e=zl(r),e)return Wl(r,t)}return null};ne.registerSaveRouter(yy);ne.registerLoadRouter(yy);function Wl(r,t){return new wp(r,t)}function by(r,t){return Wl(r,t)}var Sp=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},Ul=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},qd=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function Cy(r,t,e,o){let n=arguments;return new qd(Xd(...n))}function Xd(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new Sp(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Sp({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Sp({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function Ty(r){return new Ul(r)}function wy(r){return new Ul(r)}function V$(r,t,e=!1,o=!1){let n=T(r,"a","matMul"),s=T(t,"b","matMul");[n,s]=dt(n,s);let a={a:n,b:s},i={transposeA:e,transposeB:o};return k.runKernel($s,a,i)}var wt=I({matMul_:V$});function G$(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let a={indices:T(r,"indices","oneHot","int32")},i={dtype:n,depth:t,onValue:e,offValue:o};return k.runKernel(ya,a,i)}var Hl=I({oneHot_:G$});function z$(r){_().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}Wx(z$);function kr(){return k}function te(r,t){return k.tidy(r,t)}function Sy(r){Al(r).forEach(e=>e.dispose())}function gr(r){return k.keep(r)}function Kl(r,t,e=1){return k.registerBackend(r,t,e)}function W$(r){let e={input:T(r,"input","imag")};return k.runKernel(sa,e)}var So=I({imag_:W$});function U$(r){let e={x:T(r,"x","neg")};return k.runKernel("Neg",e)}var ue=I({neg_:U$});function H$(r){let e={input:T(r,"input","real")};return k.runKernel(va,e)}var jr=I({real_:H$});function K$(r,t,e){let o=T(r,"x","transpose");if(t==null&&(t=o.shape.map((a,i)=>i).reverse()),E(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(a=>{E(a>=0&&a<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?te(()=>{let a=jr(o),i=So(o);return a=k.runKernel(yo,{x:a},s),i=k.runKernel(yo,{x:i},s),e&&(i=ue(i)),Ne(a,i)}):k.runKernel(yo,n,s)}var ui=I({transpose_:K$});var Er={};Ft(Er,{assertAndGetBroadcastShape:()=>Nt,getBroadcastDims:()=>Iy,getReductionAxes:()=>Xl});function Iy(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,a=r[s]||1;(t[t.length-1-n]||1)>1&&a===1&&o.unshift(s)}return o}function Xl(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,a=t[s];(n==null||n===1&&a>1)&&e.unshift(s)}return e}function Nt(r,t){let e=[],o=Math.max(r.length,t.length);for(let n=0;n<o;n++){let s=r[r.length-n-1];s==null&&(s=1);let a=t[t.length-n-1];if(a==null&&(a=1),s===1)e.unshift(a);else if(a===1)e.unshift(s);else if(s!==a){let i=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(i)}else e.unshift(s)}return e}function Ny(r,t,e){if(ze(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=Ie(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Te(r,t,o,e)}function q$(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(Ct(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],a=1;for(let u=0;u<n.length-1;++u)a*=n[u];let i=r.shape,p=n.slice();p.pop();let l=1;for(let u=s;u<e;++u)l*=i[u],p.push(i[u]);let c=[...Sr(r.shape).map(u=>u/l),1].slice(0,s);return[p,a,l,c]}function vy(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let a=0;a<n;++a)if(e.shape[a]!==t.shape[a])throw new Error(s+` updates.shape[${a}] (${e.shape[a]}) != indices.shape[${a}] (${t.shape[a]}).`);for(let a=0;a<e.rank-n;++a)if(e.shape[a+n]!==r[a+o])throw new Error(s+` updates.shape[${a+n}] (${e.shape[a+n]}) != shape[${a+n}] (${r[a+n]})`)}function jd(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}vy(e,t,r)}function X$(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,a=1;for(let u=n;u<s;++u)a*=e[u];let i=n<1?1:n,p=Ct(t.shape)/i,l=[...Sr(e.slice(0,n)),1],c=Ct(e);return{sliceRank:n,numUpdates:p,sliceSize:a,strides:l,outputSize:c}}var se={};Ft(se,{assertParamsValid:()=>Z$,computeFlatOffset:()=>r2,computeOutShape:()=>J$,getNormalizedAxes:()=>t2,isSliceContinous:()=>e2,maskToAxes:()=>Q$,parseSliceParams:()=>o2,sliceInfo:()=>n2,startForAxis:()=>_y,startIndicesWithElidedDims:()=>Dy,stopForAxis:()=>Oy,stopIndicesWithElidedDims:()=>Ay,stridesForAxis:()=>Fy,stridesWithElidedDims:()=>Ey});var Yd=-2,Y$=-1;function Z$(r,t,e){let o=r.shape.length;E(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),E(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)E(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function Q$(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function J$(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function Ey(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function $y(r,t,e){return e<=r?e:e-(t-1)}function Ry(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function t2(r,t,e,o,n,s,a,i,p){let l=r.length,c=new Array(l),u=new Array(l),m=new Array(l);if(t.length&&e>0){let f=t[0],d=e+1;c=Dy(a,f,d,o,r),u=Ay(i,f,d,n,r),m=Ey(s,f,d,r)}else for(let f=0;f<l;f++)c[f]=_y(a,o,s,r,f,p),u[f]=Oy(i,n,s,r,f,p),m[f]=Fy(s,f,p);return{begin:c,end:u,strides:m}}function Dy(r,t,e,o,n){let s=[...n],a=Ry(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=0;else{let p=$y(t,e,i),l=o[p];r&1<<p&&(l=0),s[i]=l}return s}function Ay(r,t,e,o,n){let s=[...n],a=Ry(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=Number.MAX_SAFE_INTEGER;else{let p=$y(t,e,i),l=o[p];r&1<<p&&(l=Number.MAX_SAFE_INTEGER),s[i]=l}for(let i=0;i<s.length;i++){let p=n[i];s[i]<0&&(s[i]+=p),s[i]=bs(0,s[i],n[i])}return s}function Fy(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function _y(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),a=bs(0,a,p-1),a}function Oy(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let p=o[n];return a<0&&(a+=p),i>0?a=bs(0,a,p):a=bs(-1,a,p-1),a}function e2(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function r2(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function o2(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(a=>{E(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((a,i)=>a>=0?a:(E(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${i}.`),r.shape[i]-o[i])),[o,s]}function n2(r,t,e,o,n,s,a,i,p){let l;if(o==null?(l=new Array(t.length),l.fill(1)):l=o,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let c=!1,u={dims:l.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:l.slice(),beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};for(let w=0;w<u.dims;w++)c&&(1<<w&i)!==0&&u.numAddAxisAfterEllipsis++,1<<w&a&&(c=!0);c||(u.ellipsisMask|=1<<u.dims,u.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};s2(u,m);let f=!0,d=!0,g=!0,h=[],x=[];for(let w=0;w<r.length;++w){if(m.strides[w]===0)throw Error(`strides[${w}] must be non-zero`);let S=!!(m.shrinkAxisMask&1<<w),v=r[w];if(v===-1){h.push(S?1:-1);continue}let $=[m.beginMask&1<<w,m.endMask&1<<w],D=[m.strides[w]>0?0:-1,m.strides[w]>0?v:v-1];if(S&&m.strides[w]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&m.strides[w]===1;let A=!!(m.beginMask&1<<w&&m.endMask&1<<w);if(m.beginValid&&m.endValid){if(S){let B=m.begin[w]<0?v+m.begin[w]:m.begin[w];if(m.begin[w]=B,m.end[w]=m.begin[w]+1,B<0||B>=v)throw Error(`slice index ${m.begin[w]} of dimension ${w} out of bounds.`)}else m.begin[w]=ky(m.begin[w],0,m.strides[w],v,$,D),m.end[w]=ky(m.end[w],1,m.strides[w],v,$,D);let L=m.strides[w]===1&&m.begin[w]===0&&m.end[w]===v;f=f&&L,d=d&&(w===0&&m.strides[w]===1||L)}else f=f&&m.strides[w]===1&&A,d=d&&(w===0&&m.strides[w]===1||A);let F,O=!1;if(m.beginValid&&m.endValid?(F=m.end[w]-m.begin[w],O=!0):S?(F=1,O=!0):A&&v>=0&&(m.strides[w]<0?F=-v:F=v,O=!0),O){let L;F===0||F<0!=m.strides[w]<0?L=0:L=Math.trunc(F/m.strides[w])+(F%m.strides[w]!==0?1:0),h.push(L)}else h.push(-1)}for(let w=0;w<m.finalShapeGatherIndices.length;++w){let S=m.finalShapeGatherIndices[w];S>=0?x.push(h[S]):S===Yd&&x.push(1)}return{finalShapeSparse:x.filter((w,S)=>m.finalShapeGatherIndices[S]!==Yd),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:g,begin:m.begin,end:m.end,strides:m.strides}}function s2(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(Yd),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push(Y$),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function ky(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let a=r<0?o+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}function a2(r,t){let e=T(r,"a","add"),o=T(t,"b","add");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel("Add",n)}var $t=I({add_:a2});function i2(r,t){let e=T(r,"a","floorDiv"),o=T(t,"b","floorDiv");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel(nn,n)}var mi=I({floorDiv_:i2});function p2(r,t){let e=T(r,"a","div"),o=T(t,"b","div");if([e,o]=dt(e,o),e.dtype==="int32"&&o.dtype==="int32")return mi(e,o);let n={a:e,b:o},s={};return k.runKernel(tn,n,s)}var Mt=I({div_:p2});function l2(r,t){let e=T(r,"a","mul"),o=T(t,"b","mul");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel(bn,n)}var st=I({mul_:l2});function c2(r){let t=T(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return k.runKernel(_s,e)}else{let e={x:t};return k.runKernel("Abs",e)}}var ie=I({abs_:c2});function u2(r){let e={x:T(r,"x","acos")};return k.runKernel(Uo,e)}var jl=I({acos_:u2});function m2(r){let e={x:T(r,"x","acosh")};return k.runKernel(Ho,e)}var Yl=I({acosh_:m2});function f2(r){E(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),E(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let t=r.map((n,s)=>T(n,`tensors${s}`,"addN")),e=t[0];t.forEach(n=>{if(n.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(n=>{if(!je(n.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let o=t;return k.runKernel(Is,o)}var Py=I({addN_:f2});function d2(r,t=null,e=!1){let n={x:T(r,"x","all","bool")},s={axis:t,keepDims:e};return k.runKernel("All",n,s)}var Ql=I({all_:d2});function h2(r,t=null,e=!1){let n={x:T(r,"x","any","bool")},s={axis:t,keepDims:e};return k.runKernel("Any",n,s)}var tc=I({any_:h2});function g2(r,t=0){let o={x:T(r,"x","argMax")},n={axis:t};return k.runKernel(Ns,o,n)}var ec=I({argMax_:g2});function x2(r,t=0){let o={x:T(r,"x","argMin")},n={axis:t};return k.runKernel(vs,o,n)}var rc=I({argMin_:x2});function y2(r){let e={x:T(r,"x","asin")};return k.runKernel(Ko,e)}var oc=I({asin_:y2});function b2(r){let e={x:T(r,"x","asinh")};return k.runKernel(qo,e)}var nc=I({asinh_:b2});function C2(r){let e={x:T(r,"x","atan")};return k.runKernel(Xo,e)}var sc=I({atan_:C2});function T2(r,t){let e=T(r,"a","atan2"),o=T(t,"b","atan2");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel(Yo,n)}var ac=I({atan2_:T2});function w2(r){let e={x:T(r,"x","atanh")};return k.runKernel(jo,e)}var ic=I({atanh_:w2});function S2(r,t,e,o,n="NHWC",s){let a=r[3],i=[...t,a],p=By(n);return jn(r,i,e,s,o,null,null,p)}function Qd(r,t,e,o,n,s,a="channelsLast"){let[i,p]=pc(t),l;if(a==="channelsLast")l=[i,p,r[3],r[3]];else if(a==="channelsFirst")l=[i,p,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return jn(r,l,e,o,n,s,!1,a)}function I2(r,t,e,o,n,s,a="NDHWC"){let[i,p,l]=Zd(t),c,u;if(a==="NDHWC")u="channelsLast",c=[i,p,l,r[4],r[4]];else if(a==="NCDHW")u="channelsFirst",c=[i,p,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return Ly(r,c,e,o,n,!1,u,s)}function jn(r,t,e,o,n,s,a=!1,i="channelsLast"){let[p,l,c,u]=[-1,-1,-1,-1];if(i==="channelsLast")[p,l,c,u]=r;else if(i==="channelsFirst")[p,u,l,c]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,f,,d]=t,[g,h]=pc(e),[x,b]=pc(o),w=fi(m,x),S=fi(f,b),{padInfo:v,outHeight:$,outWidth:D}=k2(n,l,c,g,h,w,S,s,i),A=a?d*u:d,F;return i==="channelsFirst"?F=[p,A,$,D]:i==="channelsLast"&&(F=[p,$,D,A]),{batchSize:p,dataFormat:i,inHeight:l,inWidth:c,inChannels:u,outHeight:$,outWidth:D,outChannels:A,padInfo:v,strideHeight:g,strideWidth:h,filterHeight:m,filterWidth:f,effectiveFilterHeight:w,effectiveFilterWidth:S,dilationHeight:x,dilationWidth:b,inShape:r,outShape:F,filterShape:t}}function Ly(r,t,e,o,n,s=!1,a="channelsLast",i){let[p,l,c,u,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[p,l,c,u,m]=r;else if(a==="channelsFirst")[p,m,l,c,u]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,d,g,,h]=t,[x,b,w]=Zd(e),[S,v,$]=Zd(o),D=fi(f,S),A=fi(d,v),F=fi(g,$),{padInfo:O,outDepth:L,outHeight:B,outWidth:M}=E2(n,l,c,u,x,b,w,D,A,F,i),G=s?h*m:h,V;return a==="channelsFirst"?V=[p,G,L,B,M]:a==="channelsLast"&&(V=[p,L,B,M,G]),{batchSize:p,dataFormat:a,inDepth:l,inHeight:c,inWidth:u,inChannels:m,outDepth:L,outHeight:B,outWidth:M,outChannels:G,padInfo:O,strideDepth:x,strideHeight:b,strideWidth:w,filterDepth:f,filterHeight:d,filterWidth:g,effectiveFilterDepth:D,effectiveFilterHeight:A,effectiveFilterWidth:F,dilationDepth:S,dilationHeight:v,dilationWidth:$,inShape:r,outShape:V,filterShape:t}}function N2(r,t,e,o,n){o==null&&(o=Jd(r,t,e));let s=r[0],a=r[1],i=qn((s-t+2*o)/e+1,n),p=qn((a-t+2*o)/e+1,n);return[i,p]}function v2(r,t,e,o,n,s){n==null&&(n=Jd(r,t,o));let a=r[0],i=r[1],p=r[2],l=qn((a-t+2*n)/o+1,s),c=qn((i-t+2*n)/o+1,s),u=qn((p-t+2*n)/o+1,s);return[l,c,u,e]}function Jd(r,t,e,o=1){let n=fi(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function pc(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function Zd(r){return typeof r=="number"?[r,r,r]:r}function fi(r,t){return t<=1?r:r+(r-1)*(t-1)}function k2(r,t,e,o,n,s,a,i,p){let l,c,u;if(typeof r=="number"){l={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=N2([t,e],s,o,r,i);c=f[0],u=f[1]}else if(r==="same"){c=Math.ceil(t/o),u=Math.ceil(e/n);let m=Math.max(0,(c-1)*o+s-t),f=Math.max(0,(u-1)*n+a-e),d=Math.floor(m/2),g=m-d,h=Math.floor(f/2),x=f-h;l={top:d,bottom:g,left:h,right:x,type:"SAME"}}else if(r==="valid")l={top:0,bottom:0,left:0,right:0,type:"VALID"},c=Math.ceil((t-s+1)/o),u=Math.ceil((e-a+1)/n);else if(typeof r=="object"){let m=p==="channelsLast"?r[1][0]:r[2][0],f=p==="channelsLast"?r[1][1]:r[2][1],d=p==="channelsLast"?r[2][0]:r[3][0],g=p==="channelsLast"?r[2][1]:r[3][1];l={top:m,bottom:f,left:d,right:g,type:m===0&&f===0&&d===0&&g===0?"VALID":"EXPLICIT"},c=qn((t-s+m+f)/o+1,i),u=qn((e-a+d+g)/n+1,i)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:l,outHeight:c,outWidth:u}}function E2(r,t,e,o,n,s,a,i,p,l,c){let u,m,f,d;if(typeof r=="number"){u={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let h=v2([t,e,o,1],i,1,n,r,c);m=h[0],f=h[1],d=h[2]}else if(r==="same"){m=Math.ceil(t/n),f=Math.ceil(e/s),d=Math.ceil(o/a);let g=(m-1)*n+i-t,h=(f-1)*s+p-e,x=(d-1)*a+l-o,b=Math.floor(g/2),w=g-b,S=Math.floor(h/2),v=h-S,$=Math.floor(x/2),D=x-$;u={top:S,bottom:v,left:$,right:D,front:b,back:w,type:"SAME"}}else if(r==="valid")u={top:0,bottom:0,left:0,right:0,front:0,back:0,type:"VALID"},m=Math.ceil((t-i+1)/n),f=Math.ceil((e-p+1)/s),d=Math.ceil((o-l+1)/a);else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:u,outDepth:m,outHeight:f,outWidth:d}}function qn(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function Xn(r){let[t,e,o]=pc(r);return t===1&&e===1&&o===1}function xe(r,t){return Xn(r)||Xn(t)}function By(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function Qt(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")E(Kr(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{E(Kr(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}function $2(r,t){let o={x:T(r,"x","reshape","string_or_numeric")},n={shape:t};return k.runKernel(ka,o,n)}var P=I({reshape_:$2});function R2(r,t,e,o,n){let s=T(r,"x","avgPool","float32"),a=1;E(xe(e,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`);let i=s,p=!1;s.rank===3&&(p=!0,i=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${i.rank}.`),Qt("avgPool",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n},u=k.runKernel(ks,l,c);return u=xt(u,s.dtype),p?P(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var di=I({avgPool_:R2});function D2(r,t,e,o,n,s="NDHWC"){let a=T(r,"x","avgPool3d","float32"),i=a,p=!1;a.rank===4&&(p=!0,i=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),Qt("avgPool3d",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},u=k.runKernel(Es,l,c);return u=xt(u,i.dtype),p?P(u,[u.shape[1],u.shape[2],u.shape[3],u.shape[4]]):u}var My=I({avgPool3d_:D2});function A2(r,t=0){E(r.length>=1,()=>"Pass at least one tensor to concat");let e=Hn(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return _e(e[0]);let o=e,n={axis:t};return k.runKernel(Os,o,n)}var _t=I({concat_:A2});function F2(r){let e={x:T(r,"x","sigmoid","float32")};return k.runKernel($n,e)}var Je=I({sigmoid_:F2});function _2(r,t,e){let o=T(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return k.runKernel(_a,n,s)}var ht=I({slice_:_2});function O2(r){let e={x:T(r,"x","tanh","float32")};return k.runKernel(Fn,e)}var Yn=I({tanh_:O2});function P2(r,t,e,o,n,s){let a=T(r,"forgetBias","basicLSTMCell"),i=T(t,"lstmKernel","basicLSTMCell"),p=T(e,"lstmBias","basicLSTMCell"),l=T(o,"data","basicLSTMCell"),c=T(n,"c","basicLSTMCell"),u=T(s,"h","basicLSTMCell"),m=_t([l,u],1),f=wt(m,i),d=$t(f,p),g=d.shape[0],h=d.shape[1]/4,x=[g,h],b=ht(d,[0,0],x),w=ht(d,[0,h],x),S=ht(d,[0,h*2],x),v=ht(d,[0,h*3],x),$=$t(st(Je(b),Yn(w)),st(c,Je($t(a,S)))),D=st(Yn($),Je(v));return[$,D]}var Vy=I({basicLSTMCell_:P2});function L2(r,t,e){let o=T(r,"x","batchToSpaceND"),n=t.reduce((i,p)=>i*p);E(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),E(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),E(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},a={blockShape:t,crops:e};return k.runKernel(Rs,s,a)}var hi=I({batchToSpaceND_:L2});function Gy(r){let t;return r.rank===0||r.rank===1?t=P(r,[1,1,1,r.size]):r.rank===2?t=P(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}function B2(r,t,e,o,n,s){s==null&&(s=.001);let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),l;n!=null&&(l=T(n,"scale","batchNorm"));let c;o!=null&&(c=T(o,"offset","batchNorm")),E(i.rank===p.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),E(c==null||i.rank===c.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),E(l==null||i.rank===l.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:Gy(a),scale:l,offset:c,mean:i,variance:p},f={varianceEpsilon:s},d=k.runKernel(ea,m,f);return P(d,a.shape)}var Rr=I({batchNorm_:B2});function M2(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),l;n!=null&&(l=T(n,"scale","batchNorm"));let c;return o!=null&&(c=T(o,"offset","batchNorm")),E(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),E(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${i.rank}.`),E(p.rank===2||p.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${p.rank}.`),l!=null&&E(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${l.rank}.`),c!=null&&E(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${c.rank}.`),Rr(a,i,p,c,l,s)}var zy=I({batchNorm2d_:M2});function V2(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),l;n!=null&&(l=T(n,"scale","batchNorm"));let c;return o!=null&&(c=T(o,"offset","batchNorm")),E(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),E(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${i.rank}.`),E(p.rank===3||p.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${p.rank}.`),l!=null&&E(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${l.rank}.`),c!=null&&E(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${c.rank}.`),Rr(a,i,p,c,l,s)}var Wy=I({batchNorm3d_:V2});function G2(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),p=T(e,"variance","batchNorm"),l;n!=null&&(l=T(n,"scale","batchNorm"));let c;return o!=null&&(c=T(o,"offset","batchNorm")),E(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),E(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${i.rank}.`),E(p.rank===4||p.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${p.rank}.`),l!=null&&E(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${l.rank}.`),c!=null&&E(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${c.rank}.`),Rr(a,i,p,c,l,s)}var Uy=I({batchNorm4d_:G2});function z2(r,t,e){let o=T(r,"x","bincount"),n=T(t,"weights","bincount");E(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},a={size:e};return k.runKernel(Ds,s,a)}var lc=I({bincount_:z2});function W2(r,t){let e=T(r,"s0","broadcastArgs","int32"),o=T(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(o.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${o.rank}`);let n={s0:e,s1:o};return k.runKernel(As,n)}var Hy=I({broadcastArgs_:W2});function U2(r,t){let e=T(r,"broadcastTo","x"),o=e.shape;if(t.some(l=>!(l>0)||l%1!==0))throw new Error(`broadcastTo(): Invalid broadcast shape [${t}].`);if(t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let l=e.shape.slice();for(;l.length<t.length;)l.unshift(1);e=P(e,l)}let n=e.shape,s=Array.from(t);for(let l=t.length-1;l>=0;l--)if(n[l]===t[l])s[l]=1;else if(e.shape[l]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((l,c)=>l>1?c:-1).filter(l=>l>=0).length===0)return _e(e);let i={x:e},p={reps:s};return k.runKernel(xo,i,p)}var Dr=I({broadcastTo_:U2});function H2(r){let e={x:T(r,"x","ceil","float32")};return k.runKernel(Zo,e)}var cc=I({ceil_:H2});function Io(r,t,e){let o={shape:r,value:t,dtype:e};return k.runKernel(Js,{},o)}function K2(r,t,e){let o=T(r,"x","clipByValue");if(E(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return Io(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return k.runKernel(Qo,n,s)}var uc=I({clipByValue_:K2});function q2(r){return _t(r,0)}var mc=I({concat1d_:q2});function X2(r,t){return _t(r,t)}var Ky=I({concat2d_:X2});function j2(r,t){return _t(r,t)}var qy=I({concat3d_:j2});function Y2(r,t){return _t(r,t)}var Xy=I({concat4d_:Y2});function Z2(r,t,e,o,n="NHWC",s=[1,1],a){let i=T(r,"x","conv2d","float32"),p=T(t,"filter","conv2d","float32"),l=i,c=!1;i.rank===3&&(c=!0,l=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(l.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${l.rank}.`),E(p.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${p.rank}.`),Qt("conv2d",o,a);let u=n==="NHWC"?l.shape[3]:l.shape[1];E(u===p.shape[2],()=>`Error in conv2d: depth of input (${u}) must match input depth for filter ${p.shape[2]}.`),E(xe(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let m={x:l,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(Ps,m,f);return c?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Ar=I({conv2d_:Z2});function Q2(r,t,e,o,n="NWC",s=1,a){let i=T(r,"x","conv1d"),p=T(t,"filter","conv1d"),l=i,c=!1;i.rank===2&&(c=!0,l=P(i,[1,i.shape[0],i.shape[1]])),E(l.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${l.rank}.`),E(p.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${p.rank}.`),Qt("conv1d",o,a),E(l.shape[2]===p.shape[1],()=>`Error in conv1d: depth of input (${l.shape[2]}) must match input depth for filter ${p.shape[1]}.`),E(xe(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),E(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let u=P(p,[1,p.shape[0],p.shape[1],p.shape[2]]),m=P(l,[l.shape[0],1,l.shape[1],l.shape[2]]),h=Ar(m,u,[1,e],o,"NHWC",[1,s],a);return c?P(h,[h.shape[2],h.shape[3]]):P(h,[h.shape[0],h.shape[2],h.shape[3]])}var fc=I({conv1d_:Q2});function J2(r,t,e,o,n,s="NHWC",a){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let i=r,p=t,l=!1;t.rank===3&&(l=!0,p=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]),i=[1,r[0],r[1],r[2]]),E(i.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${i.length}.`),E(p.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${p.rank}`),E(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let c=s==="NHWC"?i[3]:i[1],u=s==="NHWC"?p.shape[3]:p.shape[1];E(c===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${c}) must match input depth for filter ${e.shape[2]}.`),E(u===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${u}) must match output depth for filter ${e.shape[3]}.`),Qt("conv2dDerInput",n,a);let m={dy:p,filter:e},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,inputShape:i},d=k.runKernel(Bs,m,f);return l?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var dc=I({conv2DBackpropInput_:J2});function tR(r,t,e,o,n,s){let a=T(r,"x","conv2dTranspose"),i=T(t,"filter","conv2dTranspose");return dc(e,a,i,o,n,"NHWC",s)}var hc=I({conv2dTranspose_:tR});function eR(r,t,e,o,n="NDHWC",s=[1,1,1]){let a=T(r,"x","conv3d"),i=T(t,"filter","conv3d"),p=a,l=!1;a.rank===4&&(l=!0,p=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(p.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${p.rank}.`),E(i.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${i.rank}.`),E(p.shape[4]===i.shape[3],()=>`Error in conv3d: depth of input (${p.shape[4]}) must match input depth for filter ${i.shape[3]}.`),E(xe(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),E(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`);let c={x:p,filter:i},u={strides:e,pad:o,dataFormat:n,dilations:s},m=k.runKernel(Ms,c,u);return l?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var jy=I({conv3d_:eR});function rR(r,t,e,o,n){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,a=t,i=!1;t.rank===4&&(i=!0,a=P(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let p=s[4],l=a.shape[4];E(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),E(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),E(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),E(p===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${p}) must match input depth for filter ${e.shape[3]}.`),E(l===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${l}) must match output depth for filter ${e.shape[4]}.`);let c={dy:a,filter:e},u={pad:n,strides:o,inputShape:s},m=k.runKernel(Vs,c,u);return i?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Yy=I({conv3DBackpropInput_:rR});function oR(r,t,e,o,n){let s=T(r,"x","conv3dTranspose"),a=T(t,"filter","conv3dTranspose");return Yy(e,s,a,o,n)}var Zy=I({conv3dTranspose_:oR});function nR(r){let e={x:T(r,"x","cos","float32")};return k.runKernel("Cos",e)}var gc=I({cos_:nR});function sR(r){let e={x:T(r,"x","cosh","float32")};return k.runKernel(Jo,e)}var xc=I({cosh_:sR});function aR(r,t=0,e=!1,o=!1){let s={x:T(r,"x","cumprod")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(Gs,s,a)}var yc=I({cumprod_:aR});function iR(r,t=0,e=!1,o=!1){let s={x:T(r,"x","cumsum")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(zs,s,a)}var bc=I({cumsum_:iR});function pR(r,t,e,o=!1){let n=T(r,"x","denseBincount"),s=T(t,"weights","denseBincount");E(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),E(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let a={x:n,weights:s},i={size:e,binaryOutput:o};return k.runKernel(Us,a,i)}var Qy=I({denseBincount_:pR});function lR(r,t,e="NHWC"){let o=T(r,"x","depthToSpace","float32"),n=e==="NHWC"?o.shape[1]:o.shape[2],s=e==="NHWC"?o.shape[2]:o.shape[3],a=e==="NHWC"?o.shape[3]:o.shape[1];E(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),E(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${o.shape}`),E(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${o.shape}`),E(a%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${a} for depthToSpace with input shape ${o.shape}`);let i={x:o},p={blockSize:t,dataFormat:e};return k.runKernel(Hs,i,p)}var Cc=I({depthToSpace_:lR});function cR(r,t,e,o,n="NHWC",s=[1,1],a){let i=T(r,"x","depthwiseConv2d","float32"),p=T(t,"filter","depthwiseConv2d","float32"),l=i,c=!1;i.rank===3&&(c=!0,l=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(l.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${l.rank}.`),E(p.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${p.rank}.`);let u=n==="NHWC"?l.shape[3]:l.shape[1];E(u===p.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${u}) must match the inChannels dimension in filter ${p.shape[2]}.`),Qt("depthwiseConv2d",o,a);let m={x:l,filter:p},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(Ks,m,f);return c?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var No=I({depthwiseConv2d_:cR});function uR(r){let e={x:T(r,"x","diag")};return k.runKernel(js,e)}var Jy=I({diag_:uR});function mR(r,t,e,o,n=[1,1],s="NHWC"){let a=T(r,"x","dilation2d"),i=T(t,"filter","dilation2d");E(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),E(i.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${i.rank}.`),E(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let p=a,l=!1;a.rank===3&&(p=P(a,[1,a.shape[0],a.shape[1],a.shape[2]]),l=!0);let c={x:p,filter:i},u={strides:e,pad:o,dilations:n},m=k.runKernel(Ys,c,u);return l?P(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var Tc=I({dilation2d_:mR});function fR(r,t){let e=T(r,"a","equal","string_or_numeric"),o=T(t,"b","equal","string_or_numeric");[e,o]=dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(en,n)}var gi=I({equal_:fR});function dR(r,t,e){let o=T(t,"a","where"),n=T(e,"b","where"),s=T(r,"condition","where","bool"),a=Nt(Nt(s.shape,o.shape),n.shape),i=Dr(s,a),p=Dr(o,a),l=Dr(n,a),c={condition:i,t:p,e:l};return k.runKernel(Fa,c)}var We=I({where_:dR});function hR(r){let e={x:T(r,"x","zerosLike")};return k.runKernel(Qa,e)}var vo=I({zerosLike_:hR});function gR(r,t){let e=T(r,"a","div"),o=T(t,"b","div");[e,o]=dt(e,o);let n=Mt(e,o),s=vo(n),a=gi(o,s);return We(a,s,n)}var wc=I({divNoNan_:gR});function xR(r,t){let e=T(r,"t1","dot"),o=T(t,"t2","dot");E((e.rank===1||e.rank===2)&&(o.rank===1||o.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${o.rank}.`);let n=e.rank===1?e.size:e.shape[1],s=o.rank===1?o.size:o.shape[0];if(E(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),e.rank===1&&o.rank===1){let a=P(e,[1,-1]),i=P(o,[-1,1]),p=wt(a,i);return P(p,[])}else if(e.rank===1&&o.rank===2){let a=P(e,[1,-1]),i=P(o,[o.shape[0],o.shape[1]]),p=wt(a,i);return P(p,[p.size])}else if(e.rank===2&&o.rank===1){let a=P(o,[-1,1]),i=wt(e,a);return P(i,[i.size])}else{let a=P(o,[o.shape[0],o.shape[1]]);return wt(e,a)}}var Sc=I({dot_:xR});function yR(r,...t){let e=t.map((n,s)=>T(n,`tensors${s}`,"einsum")),o={equation:r};return k.runKernel(Zs,e,o)}var tb=I({einsum_:yR});function bR(r){let e={x:T(r,"x","elu","float32")};return k.runKernel("Elu",e)}var xi=I({elu_:bR});function CR(r){let t=T(r,"x","erf");E(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=xt(t,"float32"));let e={x:t};return k.runKernel("Erf",e)}var Ic=I({erf_:CR});function th(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function eb(r,t,e){let o=r.length+t.length,n=[],s=0,a=0;for(let i=0;i<o;i++)e.indexOf(i)===-1?n.push(r[s++]):n.push(t[a++]);return n}function TR(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function Yr(r,t){let e=t.map(o=>1);return eb(r,e,t)}function wR(r,t,e){E(th(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function SR(r,t){if(th(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function IR(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function NR(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}function kR(r,t=null,e=!1){let n={x:T(r,"x","max")},s={reductionIndices:t,keepDims:e};return k.runKernel("Max",n,s)}var tr=I({max_:kR});function ER(r,t=null,e=!1){let n={x:T(r,"x","min")},s={axis:t,keepDims:e};return k.runKernel("Min",n,s)}var Zn=I({min_:ER});function $R(r,t){let e=T(r,"base","pow"),o=T(t,"exp","pow");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel("Pow",n)}var ko=I({pow_:$R});function mt(r,t){if((Re(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&Re(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Te(r,[],[],t)}function RR(r){let e={x:T(r,"x","sqrt","float32")};return k.runKernel(Dn,e)}var Qn=I({sqrt_:RR});function DR(r){let t=T(r,"x","square"),e={};return k.runKernel("Square",{x:t},e)}var Fr=I({square_:DR});function AR(r,t=null,e=!1){let o=T(r,"x","sum");o.dtype==="bool"&&(o=xt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel("Sum",n,s)}var St=I({sum_:AR});function FR(r,t="euclidean",e=null,o=!1){r=T(r,"x","norm");let n=rb(r,t,e),s=n.shape;if(o){let a=fo(e,r.shape);s=Yr(n.shape,a)}return P(n,s)}function rb(r,t,e=null){if(r.rank===0)return ie(r);if(r.rank!==1&&e===null)return rb(P(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return St(ie(r),e);if(t===1/0)return tr(ie(r),e);if(t===-1/0)return Zn(ie(r),e);if(t==="euclidean"||t===2)return Qn(St(ko(ie(r),mt(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return tr(St(ie(r),e[0]),e[1]-1);if(t===1/0)return tr(St(ie(r),e[1]),e[0]);if(t===-1/0)return Zn(St(ie(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return Qn(St(Fr(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var Zr=I({norm_:FR});function _R(r,t=null,e=!1){return Zr(r,"euclidean",t,e)}var Ec=I({euclideanNorm_:_R});function OR(r){let e={x:T(r,"x","exp")};return k.runKernel("Exp",e)}var Oe=I({exp_:OR});function PR(r,t=0){let e=T(r,"x","expandDims","string_or_numeric");E(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return k.runKernel(Qs,o,n)}var Ue=I({expandDims_:PR});function LR(r){let e={x:T(r,"x","expm1")};return k.runKernel(rn,e)}var $c=I({expm1_:LR});function BR(r,t){let e=T(r,"x","tile","string_or_numeric");E(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return k.runKernel(xo,o,n)}var _r=I({tile_:BR});function MR(r,t,e,o="float32"){t==null&&(t=r);let n=et([r,t],o),s=r<=t?r:t;for(let i=0;i<s;++i)n.set(1,i,i);let a=P(n.toTensor(),[r,t]);if(e==null)return a;if(e.length===1)return _r(Ue(a,0),[e[0],1,1]);if(e.length===2)return _r(Ue(Ue(a,0),0),[e[0],e[1],1,1]);if(e.length===3)return _r(Ue(Ue(Ue(a,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var Rc=I({eye_:MR});function VR(r){let e={x:T(r,"x","floor","float32")};return k.runKernel(on,e)}var yi=I({floor_:VR});function GR(r,t,e=0,o=0){let n=T(r,"x","gather"),s=T(t,"indices","gather","int32"),a={x:n,indices:s},i={axis:e,batchDims:o};return k.runKernel(ra,a,i)}var bi=I({gather_:GR});function zR(r,t){let e=T(r,"a","greater","string_or_numeric"),o=T(t,"b","greater","string_or_numeric");[e,o]=dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(sn,n)}var Qr=I({greater_:zR});function WR(r,t){let e=T(r,"a","greaterEqual","string_or_numeric"),o=T(t,"b","greaterEqual","string_or_numeric");[e,o]=dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(an,n)}var Ci=I({greaterEqual_:WR});function UR(r){let e={x:T(r,"x","isFinite")};return k.runKernel(pn,e)}var Dc=I({isFinite_:UR});function HR(r){let e={x:T(r,"x","isInf")};return k.runKernel(ln,e)}var Ac=I({isInf_:HR});function KR(r){let e={x:T(r,"x","isNaN")};return k.runKernel(cn,e)}var Fc=I({isNaN_:KR});function qR(r,t=.2){let o={x:T(r,"x","leakyRelu")},n={alpha:t};return k.runKernel(aa,o,n)}var Ti=I({leakyRelu_:qR});function XR(r,t){let e=T(r,"a","less","string_or_numeric"),o=T(t,"b","less","string_or_numeric");[e,o]=dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(un,n)}var _c=I({less_:XR});function jR(r,t){let e=T(r,"a","lessEqual","string_or_numeric"),o=T(t,"b","lessEqual","string_or_numeric");[e,o]=dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(mn,n)}var Eo=I({lessEqual_:jR});function ob(r,t,e){if(e<=0)throw new Error("The number of values should be positive.");let o={start:r,stop:t,num:e};return k.runKernel(ia,{},o)}function YR(r,t=5,e=1,o=1,n=.5){let s=T(r,"x","localResponseNormalization");E(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),E(Kr(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let a=s,i=!1;s.rank===3&&(i=!0,a=P(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let p={x:a},l={depthRadius:t,bias:e,alpha:o,beta:n},c=k.runKernel("LRN",p,l);return i?P(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var Pc=I({localResponseNormalization_:YR});function ZR(r){let e={x:T(r,"x","log","float32")};return k.runKernel("Log",e)}var xr=I({log_:ZR});function QR(r){let e={x:T(r,"x","log1p")};return k.runKernel(fn,e)}var wi=I({log1p_:QR});function ve(r){return k.customGrad(r)}function JR(r){let e={x:T(r,"x","softplus")};return k.runKernel(Rn,e)}var Si=I({softplus_:JR});function tD(r){let t=T(r,"x","logSigmoid");return ve(o=>({value:ue(Si(ue(o))),gradFunc:a=>st(a,Je(ue(o)))}))(t)}var Lc=I({logSigmoid_:tD});function eD(r,t){let e=T(r,"a","sub"),o=T(t,"b","sub");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel("Sub",n)}var ut=I({sub_:eD});function rD(r,t=-1){let e=T(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return ve((n,s)=>{let i=tr(n,t,!0),p=ut(n,i),l=ut(xt(p,"float32"),xr(St(Oe(p),t,!0)));return s([l]),{value:l,gradFunc:(u,m)=>{let[f]=m,d=!0,g=Oe(f);return ut(u,st(St(u,t,d),g))}}})(e)}var Bc=I({logSoftmax_:rD});function oD(r,t=null,e=!1){let o=T(r,"x","logSumExp"),n=fo(t,o.shape),s=tr(o,n,!0),a=ut(o,s),i=Oe(a),p=St(i,n),l=xr(p),c=$t(P(s,l.shape),l);if(e){let u=Yr(c.shape,n);return P(c,u)}return c}var Ii=I({logSumExp_:oD});function nD(r,t){let e=T(r,"a","logicalAnd","bool"),o=T(t,"b","logicalAnd","bool");Nt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(dn,n)}var Jr=I({logicalAnd_:nD});function sD(r){let e={x:T(r,"x","logicalNot","bool")};return k.runKernel(hn,e)}var Ni=I({logicalNot_:sD});function aD(r,t){let e=T(r,"a","logicalOr","bool"),o=T(t,"b","logicalOr","bool");Nt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(gn,n)}var vi=I({logicalOr_:aD});function iD(r,t){let e=T(r,"a","logicalXor","bool"),o=T(t,"b","logicalXor","bool");return Nt(e.shape,o.shape),Jr(vi(r,t),Ni(Jr(r,t)))}var Mc=I({logicalXor_:iD});var Vc=2147483648;function pD(r,t,e="left"){let o=T(r,"sortedSequence","searchSorted"),n=T(t,"values","searchSorted"),s=o.shape[o.shape.length-1],a=n.shape[n.shape.length-1],i=P(o,[-1,s]),p=P(n,[-1,a]);if(i.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(i.shape[0]!==p.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(Ct(p.shape)>=Vc)throw new Error(`values tensor size must less than ${Vc}`);if(i.shape[1]>=Vc)throw new Error(`trailing dim_size must less than ${Vc} for int32 output type, was ${i.shape[1]}`);let l={sortedSequence:i,values:p},c={side:e};return k.runKernel(Aa,l,c)}var Fp=I({searchSorted_:pD});function nb(r,t){return Fp(r,t,"left")}function lD(r,t,e,o,n){let s=T(r,"x","maxPool"),a=1,i=s,p=!1;s.rank===3&&(p=!0,i=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${i.rank}.`),E(xe(e,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`),Qt("maxPool",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n},u=k.runKernel(pa,l,c);return p?P(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var ki=I({maxPool_:lD});function cD(r,t=[1,1,1],e,o,n,s="NDHWC"){let a=T(r,"x","maxPool3d"),i=a,p=!1;a.rank===4&&(p=!0,i=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),Qt("maxPool3d",o,n);let l={x:i},c={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},u=k.runKernel(la,l,c);return p?P(u,[u.shape[1],u.shape[2],u.shape[3],u.shape[4]]):u}var sb=I({maxPool3d_:cD});function uD(r,t,e,o,n=!1){let a={x:T(r,"x","maxPoolWithArgmax")},i={filterSize:t,strides:e,pad:o,includeBatchInIndex:n},p=k.runKernel(ca,a,i);return{result:p[0],indexes:p[1]}}var ab=I({maxPoolWithArgmax_:uD});function mD(r,t){let e=T(r,"a","maximum"),o=T(t,"b","maximum");[e,o]=dt(e,o),e.dtype==="bool"&&(e=xt(e,"int32"),o=xt(o,"int32")),Nt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(xn,n)}var Gc=I({maximum_:mD});function fD(r,t=null,e=!1){let n={x:T(r,"x","mean")},s={axis:t,keepDims:e};return k.runKernel(ua,n,s)}var to=I({mean_:fD});function Pe(r,t="float32"){if(t==="complex64"){let o=Pe(r,"float32"),n=Pe(r,"float32");return Ne(o,n)}let e=Ss(Ct(r),t);return k.makeTensor(e,r,t)}function Or(r,t="float32"){if(t==="complex64"){let o=Or(r,"float32"),n=Pe(r,"float32");return Ne(o,n)}let e=up(Ct(r),t);return k.makeTensor(e,r,t)}function ib(r,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(r===void 0)return[];let o=T(r,"x","meshgrid",r instanceof Dt?r.dtype:"float32");if(t===void 0)return[o];let n=T(t,"y","meshgrid",t instanceof Dt?t.dtype:"float32"),s=Ct(o.shape),a=Ct(n.shape);return e==="xy"?(o=P(o,[1,-1]),n=P(n,[-1,1]),[wt(Or([a,1],o.dtype),o),wt(n,Or([1,s],n.dtype))]):(o=P(o,[-1,1]),n=P(n,[1,-1]),[wt(o,Or([1,a],o.dtype)),wt(Or([s,1],n.dtype),n)])}function dD(r,t){let e=T(r,"a","minimum"),o=T(t,"b","minimum");[e,o]=dt(e,o),e.dtype==="bool"&&(e=xt(e,"int32"),o=xt(o,"int32")),Nt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(yn,n)}var Ei=I({minimum_:dD});function hD(r,t,e){E(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let o=T(r,"x","mirrorPad");if(o.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");E(t.length===o.rank,()=>`Padding doesn't match input. Must be ${o.rank}. Got ${t.length}.`);let n=e==="reflect"?1:0;for(let i=0;i<o.rank;i++)E(t[i].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),E(t[i][0]>=0&&t[i][0]<=o.shape[i]-n&&t[i][1]>=0&&t[i][1]<=o.shape[i]-n,()=>`Padding in dimension ${i} cannot be greater than or equal to ${o.shape[i]-n} or less than 0 for input of shape ${o.shape}`);let s={paddings:t,mode:e},a={x:o};return k.runKernel(ma,a,s)}var zc=I({mirrorPad_:hD});function gD(r,t){let e=T(r,"a","mod"),o=T(t,"b","mod");[e,o]=dt(e,o);let n={a:e,b:o};return k.runKernel("Mod",n)}var Wc=I({mod_:gD});function xD(r,t=null,e=!1){r=T(r,"x","moments");let o=fo(t,r.shape),n=to(r,o,e),s=n.shape;e||(s=Yr(n.shape,o));let a=Fr(ut(xt(r,"float32"),P(n,s))),i=to(a,o,e);return{mean:n,variance:i}}var pb=I({moments_:xD});function yD(r,t,e,o){let n=T(t,"data","multiRNNCell"),s=Hn(e,"c","multiRNNCell"),a=Hn(o,"h","multiRNNCell"),i=n,p=[];for(let u=0;u<r.length;u++){let m=r[u](i,s[u],a[u]);p.push(m[0]),p.push(m[1]),i=m[1]}let l=[],c=[];for(let u=0;u<p.length;u+=2)l.push(p[u]),c.push(p[u+1]);return[l,c]}var lb=I({multiRNNCell_:yD});function bD(r,t,e,o=!1){let n=T(r,"logits","multinomial"),s=n.size,a=n.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);e=e||Math.random();let p={logits:a===1?P(n,[1,-1]):n},l={numSamples:t,seed:e,normalized:o},c=k.runKernel(fa,p,l);return a===1?P(c,[c.size]):c}var cb=I({multinomial_:bD});function CD(r,t){let e=T(r,"a","notEqual","string_or_numeric"),o=T(t,"b","notEqual","string_or_numeric");[e,o]=dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Cn,n)}var $i=I({notEqual_:CD});function TD(r){let e={x:T(r,"x","onesLike")};return k.runKernel(xa,e)}var Uc=I({onesLike_:TD});function wD(r,t){let e=T(r,"v1","outerProduct"),o=T(t,"v2","outerProduct");E(e.rank===1&&o.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${o.rank}.`);let n=P(e,[-1,1]),s=P(o,[1,-1]);return wt(n,s)}var ub=I({outerProduct_:wD});function SD(r,t,e=0){let o=T(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return k.runKernel(Ca,s,n)}var er=I({pad_:SD});function ID(r,t,e=0){return E(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),er(r,[t],e)}var mb=I({pad1d_:ID});function ND(r,t,e=0){return E(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),er(r,t,e)}var fb=I({pad2d_:ND});function vD(r,t,e=0){return E(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),er(r,t,e)}var db=I({pad3d_:vD});function kD(r,t,e=0){return E(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),er(r,t,e)}var hb=I({pad4d_:kD});function ED(r,t,e){let o=T(r,"x","spaceToBatchND");E(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),E(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),E(o.shape.reduce((a,i,p)=>p>0&&p<=t.length?a&&(i+e[p-1][0]+e[p-1][1])%t[p-1]===0:a,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return k.runKernel(Oa,n,s)}var Ri=I({spaceToBatchND_:ED});function $D(r,t,e,o,n,s,a){n==null&&(n=[1,1]),s==null&&(s=1),o===0&&(o="valid");let i=T(r,"x","maxPool"),p=i,l=!1;i.rank===3&&(l=!0,p=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(xe(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let c=Qd(p.shape,t,s,n,o),u=[c.dilationHeight,c.dilationWidth],m;o==="same"?m=DD([c.filterHeight,c.filterWidth],u):m=[[0,0],[0,0]];let f=u[0]===1&&u[1]===1,[d,g]=RD([c.inHeight,c.inWidth],u,m),h=f?o:"valid",x=f?p:Ri(p,u,d),w=(e==="avg"?()=>di(x,t,s,h,a):()=>ki(x,t,s,h,a))(),S=f?w:hi(w,u,g);return l?P(S,[S.shape[1],S.shape[2],S.shape[3]]):S}function RD(r,t,e){let o=e.map(c=>c[0]),n=e.map(c=>c[1]),s=r.concat(o,n),a=t.map((c,u)=>(c-s[u]%c)%c),i=n.map((c,u)=>c+a[u]),p=t.map((c,u)=>[o[u],i[u]]),l=t.map((c,u)=>[0,a[u]]);return[p,l]}function DD(r,t){let o=r.map((a,i)=>a+(a-1)*(t[i]-1)).map(a=>a-1),n=o.map(a=>Math.floor(a/2)),s=o.map((a,i)=>a-n[i]);return o.map((a,i)=>[n[i],s[i]])}var Hc=I({pool_:$D});function AD(r,t){let e=T(r,"x","prelu"),o=T(t,"alpha","prelu"),n={x:e,alpha:o};return k.runKernel(Ta,n)}var Di=I({prelu_:AD});function FD(r,t=null,e=!1){let o=T(r,"x","prod");o.dtype==="bool"&&(o=xt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel(wa,n,s)}var Kc=I({prod_:FD});function _D(r,t,e,o){let n=r.map((c,u)=>T(c,`tensors${u}`,"raggedGather","int32")),s=T(t,"paramsDenseValues","raggedGather"),a=T(e,"indices","raggedGather","int32"),i={paramsNestedSplits:n,paramsDenseValues:s,indices:a},p={outputRaggedRank:o},l=k.runKernel(Sa,i,p);return{outputNestedSplits:l.slice(0,l.length-1),outputDenseValues:l[l.length-1]}}var gb=I({raggedGather_:_D});function OD(r,t,e,o,n){let s=T(r,"shape","raggedTensorToTensor","int32"),a=T(t,"values","raggedTensorToTensor"),i=T(e,"defaultValue","raggedTensorToTensor",a.dtype),p=o.map((u,m)=>T(u,`tensors${m}`,"raggedTensorToTensor","int32")),l={shape:s,values:a,defaultValue:i,rowPartitionTensors:p},c={rowPartitionTypes:n};return k.runKernel(Ia,l,c)}var xb=I({raggedTensorToTensor_:OD});function PD(r,t,e){let o=Ct(r),n=null;if(e==null||e==="float32")n=new Float32Array(o);else if(e==="int32")n=new Int32Array(o);else if(e==="bool")n=new Uint8Array(o);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<o;s++)n[s]=t();return k.makeTensor(n,r,e)}var yb=I({rand_:PD});var Yc=od(ih());var ts=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=Yc.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,a;do n=2*this.random()-1,s=2*this.random()-1,a=n*n+s*s;while(a>=1||a===0);let i=Math.sqrt(-2*Math.log(a)/a);t=this.mean+this.stdDev*n*i,e=this.mean+this.stdDev*s*i,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}},Xc=class{constructor(t,e,o,n){this.alpha=t,this.beta=1/e,this.dtype=o;let s=n||Math.random();this.randu=Yc.alea(s.toString()),this.randn=new ts(0,1,o,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,o,n,s,a;for(;;){do n=this.randn.nextValue(),a=1+this.c*n;while(a<=0);if(a*=a*a,t=n*n,e=1-.331*t*t,o=.5*t+this.d*(1-a+Math.log(a)),s=this.randu(),s<e||Math.log(s)<o)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}},jc=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=Yc.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function WD(r,t,e=1,o="float32",n){if(e==null&&(e=1),o==null&&(o="float32"),o!=="float32"&&o!=="int32")throw new Error(`Unsupported data type ${o}`);let s=new Xc(t,e,o,n),a=et(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var Ob=I({randomGamma_:WD});function UD(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new ts(t,e,o,!1,n),a=et(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var Zc=I({randomNormal_:UD});function HD(r,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return Zc(r,0,1,t,e)}var Pb=I({randomStandardNormal_:HD});function KD(r,t=0,e=1,o="float32",n){let s=et(r,o),a=new jc(t,e,null,n);for(let i=0;i<s.values.length;i++)s.values[i]=a.nextValue();return s.toTensor()}var Qc=I({randomUniform_:KD});function $o(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return k.runKernel(Na,{},n)}function qD(r){let e={x:T(r,"x","reciprocal")};return k.runKernel(Tn,e)}var Jc=I({reciprocal_:qD});function XD(r){let e={x:T(r,"x","relu")};return k.runKernel(wn,e)}var Pr=I({relu_:XD});function jD(r){let e={x:T(r,"x","relu6")};return k.runKernel(Sn,e)}var Ai=I({relu6_:jD});function YD(r,t){let o={x:T(r,"x","reverse")},n={dims:t};return k.runKernel(Ra,o,n)}var ke=I({reverse_:YD});function ZD(r){let t=T(r,"x","reverse");return E(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),ke(t,0)}var Lb=I({reverse1d_:ZD});function QD(r,t){let e=T(r,"x","reverse");return E(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),ke(e,t)}var Bb=I({reverse2d_:QD});function JD(r,t){let e=T(r,"x","reverse");return E(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),ke(e,t)}var Mb=I({reverse3d_:JD});function tA(r,t){let e=T(r,"x","reverse");return E(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),ke(e,t)}var Vb=I({reverse4d_:tA});function eA(r){let e={x:T(r,"x","round")};return k.runKernel(In,e)}var Fi=I({round_:eA});function rA(r){let e={x:T(r,"x","rsqrt","float32")};return k.runKernel(Nn,e)}var tu=I({rsqrt_:rA});function oA(r){let e={x:T(r,"x","selu")};return k.runKernel(vn,e)}var eu=I({selu_:oA});function nA(r,t,e,o,n,s=[1,1],a="NHWC"){let i=T(r,"x","separableConv2d"),p=T(t,"depthwiseFilter","separableConv2d"),l=T(e,"pointwiseFilter","separableConv2d"),c=i,u=!1;if(i.rank===3&&(u=!0,c=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");E(c.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${c.rank}.`),E(p.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${p.rank}.`),E(l.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${p.rank}.`),E(l.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${l.shape[0]}.`),E(l.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${l.shape[1]}.`);let m=p.shape[2],f=p.shape[3];E(l.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${l.shape[2]}.`);let d=No(c,p,o,n,a,s),h=Ar(d,l,1,"valid",a);return u?P(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var ru=I({separableConv2d_:nA});async function sA(r,t){let e=T(r,"x","setdiff1d"),o=T(t,"y","setdiff1d");E(e.dtype===o.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${o.dtype}).`),E(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),E(o.rank===1,()=>`y should be 1D tensor, but got y (${o.shape}).`);let n=await e.data(),s=await o.data(),a=new Set(s),i=0;for(let c=0;c<n.length;c++)a.has(n[c])||i++;let p=new Et([i],e.dtype),l=new Et([i],"int32");for(let c=0,u=0;c<n.length;c++)a.has(n[c])||(p.values[u]=n[c],l.values[u]=c,u++);return[p.toTensor(),l.toTensor()]}var Gb=sA;function aA(r){let e={x:T(r,"x","sign")};return k.runKernel(En,e)}var ou=I({sign_:aA});function iA(r){let e={x:T(r,"x","sin","float32")};return k.runKernel("Sin",e)}var nu=I({sin_:iA});function pA(r){let e={x:T(r,"x","sinh")};return k.runKernel(kn,e)}var su=I({sinh_:pA});function lA(r,t,e){let o=T(r,"x","slice1d");return E(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),ht(o,[t],[e])}var zb=I({slice1d_:lA});function cA(r,t,e){let o=T(r,"x","slice2d");return E(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),ht(o,t,e)}var Wb=I({slice2d_:cA});function uA(r,t,e){let o=T(r,"x","slice3d");return E(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),ht(o,t,e)}var Ub=I({slice3d_:uA});function mA(r,t,e){let o=T(r,"x","slice4d");return E(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),ht(o,t,e)}var Hb=I({slice4d_:mA});function fA(r,t=-1){let e=T(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return k.runKernel(La,o,n)}var au=I({softmax_:fA});function dA(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel("FFT",t)}var Ro=I({fft_:dA});function hA(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel(na,t)}var eo=I({ifft_:hA});function gA(r){let t=r.shape[r.shape.length-1],e=r.size/t,o;if(t<=2){let n=P(r,[e,t]);o=eo(n)}else{let n=[e,2*(t-1)],s=P(jr(r),[e,t]),a=P(So(r),[e,t]),i=ke(ht(s,[0,1],[e,t-2]),1),p=st(ke(ht(a,[0,1],[e,t-2]),1),mt(-1)),l=_t([s,i],1),c=_t([a,p],1),u=P(Ne(l,c),[n[0],n[1]]);o=eo(u)}if(o=jr(o),r.rank===3&&r.shape[0]!==0){let n=o,s=r.shape[0];o=P(o,[s,o.shape[0]/s,o.shape[1]]),n.dispose()}return o}var _i=I({irfft_:gA});function xA(r,t,e=0){let n={x:T(r,"x","split")},s={numOrSizeSplits:t,axis:e};return k.runKernel(Pa,n,s)}var yr=I({split_:xA});function yA(r,t){E(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let e=r.shape[r.shape.length-1],o=r.size/e,n;if(t!=null&&t<e){let d=r.shape.map(h=>0),g=r.shape.map(h=>h);g[r.shape.length-1]=t,n=ht(r,d,g),e=t}else if(t!=null&&t>e){let d=r.shape.map(g=>g);d[r.shape.length-1]=t-e,n=_t([r,Pe(d)],r.shape.length-1),e=t}else n=r;let s=vo(n),a=P(Ne(n,s),[o,e]),i=Ro(a),p=Math.floor(e/2)+1,l=jr(i),c=So(i),u=yr(l,[p,e-p],l.shape.length-1),m=yr(c,[p,e-p],c.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=p,P(Ne(u[0],m[0]),f)}var Do=I({rfft_:yA});function bA(r,t){let e=T(r,"a","squaredDifference"),o=T(t,"b","squaredDifference");[e,o]=dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o},s={};return k.runKernel(An,n,s)}var Oi=I({squaredDifference_:bA});function CA(r,t){let e=T(r,"x","squeeze","string_or_numeric");return P(e,nd(e.shape,t).newShape)}var Ao=I({squeeze_:CA});function TA(r,t=0){let e=Hn(r,"tensors","stack","string_or_numeric");E(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&E(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return k.runKernel(ba,o,n)}var me=I({stack_:TA});function wA(r,t=0){let o={x:T(r,"x","step")},n={alpha:t};return k.runKernel(_n,o,n)}var Pi=I({step_:wA});function SA(r,t,e,o,n=0,s=0,a=0,i=0,p=0){let c={x:T(r,"x","stridedSlice","string_or_numeric")},u={begin:t,end:e,strides:o,beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:p};return k.runKernel(Wa,c,u)}var pu=I({stridedSlice_:SA});function IA(r){let e={x:T(r,"x","tan","float32")};return k.runKernel("Tan",e)}var lu=I({tan_:IA});function ye(r,t){ze(r);let e=Ie(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Te(r,null,e,t)}function Fo(r,t,e){if(ze(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=Ie(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Te(r,t,o,e)}function Kb(r,t,e){if(ze(r),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let o=Ie(r,e);if(o.length!==4&&o.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Te(r,t,o,e)}function qb(r,t,e){if(ze(r),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let o=Ie(r,e);if(o.length!==5&&o.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Te(r,t,o,e)}function Xb(r,t,e){if(ze(r),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let o=Ie(r,e);if(o.length!==6&&o.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||o,Te(r,t,o,e)}function NA(r,t=1,e=!0){let o=T(r,"x","topk");if(o.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=o.shape[o.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:o},a={k:t,sorted:e},[i,p]=k.runKernel(qa,s,a);return{values:i,indices:p}}var cu=I({topk_:NA});function vA(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new ts(t,e,o,!0,n),a=et(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var jb=I({truncatedNormal_:vA});function kA(r,t=0){let e=T(r,"x","unique","string_or_numeric");E(e.rank>0,()=>"The input tensor must be at least 1D");let o={x:e},n={axis:t},[s,a]=k.runKernel(ja,o,n);return{values:s,indices:a}}var uu=I({unique_:kA});function EA(r,t,e){let o=T(r,"x","unsortedSegmentSum"),n=T(t,"segmentIds","unsortedSegmentSum","int32");E(Kr(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},a={numSegments:e};return k.runKernel(Za,s,a)}var mu=I({unsortedSegmentSum_:EA});function $A(r,t=0){let e=T(r,"x","unstack","string_or_numeric");E(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return k.runKernel(Ya,o,n)}var Ee=I({unstack_:$A});function Yb(r,t){return Fp(r,t,"right")}function Zb(r,t=!0,e,o){return k.makeVariable(r,t,e,o)}function fu(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=et(r,"int32"),n=et([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let a=o.indexToLoc(e[s]),i=s*r.length;n.values.set(a,i)}return n.toTensor()}async function RA(r){let t=T(r,"condition","whereAsync","bool"),e=await t.data(),o=fu(t.shape,e);return r!==t&&t.dispose(),o}var du=RA;async function DA(r,t,e){let o=T(r,"tensor","boolMask"),n=T(t,"mask","boolMask","bool"),s=e??0,a=n.rank,i=o.shape;E(a>0,()=>"mask cannot be scalar"),Xt(i.slice(s,s+a),n.shape,"mask's shape must match the first K dimensions of tensor's shape,");let p=1;for(let g=s;g<s+a;g++)p*=i[g];let l=i.slice(0,s).concat([p],i.slice(s+a)),c=P(o,l),u=P(n,[-1]),m=await du(u),f=Ao(m,[1]),d=bi(c,f,s);return r!==o&&o.dispose(),t!==n&&n.dispose(),f.dispose(),c.dispose(),u.dispose(),m.dispose(),d}var AA=DA;function FA(r,t,e,o,n=!0){let s=T(r,"v","movingAverage"),a=T(t,"x","movingAverage"),i=T(e,"decay","movingAverage");Ux(s,a),E(je(s.shape,a.shape),()=>"Shape mismatch in v and x");let p=mt(1),l=ut(p,i),c=st(ut(a,s),l);if(n){E(o!=null,()=>"When using zeroDebias: true, step is required.");let u=T(o,"step","movingAverage");c=Mt(c,ut(p,ko(i,u)))}return $t(s,c)}var _A=I({movingAverage_:FA});function OA(r,t,e){let o=T(r,"indices","scatterND","int32"),n=T(t,"updates","scatterND");jd(n,o,e);let s={indices:o,updates:n},a={shape:e};return k.runKernel(Da,s,a)}var PA=I({scatterND_:OA});function Qb(r,t,e,o){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let n=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);let a=t.size;if(!(t.rank===0||t.rank===1&&a===n))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${n}]`);if(t.dtype!==o.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function BA(r,t,e,o=0){let n=T(r,"sparseIndices","sparseToDense","int32"),s=T(t,"sparseValues","sparseToDense","string_or_numeric"),a=T(o,"defaultValue","sparseToDense",s.dtype);Qb(n,s,e,a);let i={sparseIndices:n,sparseValues:s,defaultValue:a},p={outputShape:e};return k.runKernel(za,i,p)}var MA=I({sparseToDense_:BA});function VA(r,t){let e=T(t,"indices","gatherND","int32"),n={params:T(r,"x","gatherND","string_or_numeric"),indices:e};return k.runKernel(oa,n)}var GA=I({gatherND_:VA});function Jb(r,t){if(t==null)return r.shape.slice();if(je(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}function zA(r,t,e,o){let n=T(r,"x","dropout");if(E(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),E(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof Dt?n.clone():n;let s=Jb(n,e),a=1-t,i=Mt(yi($t(Qc(s,0,1,"float32",o),a)),a);return st(n,i)}var WA=I({dropout_:zA});function ph(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function Lp(r,t,e){let o=1-r%2,n=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+o-1);n[s]=t-e*Math.cos(a)}return ye(n,"float32")}async function UA(r,t,e=1){let o=T(r,"predictions","inTopK"),n=T(t,"targets","inTopK");E(o.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${o.rank}`),E(o.rank-1===n.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${o.rank} and targets rank ${n.rank}`),Xt(o.shape.slice(0,o.shape.length-1),n.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=o.shape[o.shape.length-1];E(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);let a=await o.data(),i=await n.data(),[p,l]=[a.length/s,s],c=sd("bool",p);for(let u=0;u<p;u++){let m=u*l,f=a.subarray(m,m+l),d=[];for(let g=0;g<f.length;g++)d.push({value:f[g],index:g});d.sort((g,h)=>h.value-g.value),c[u]=0;for(let g=0;g<e;g++)if(d[g].index===i[u]){c[u]=1;break}}return r!==o&&o.dispose(),t!==n&&n.dispose(),ce(c,n.shape,"bool")}var HA=UA;var lh={};Ft(lh,{conv2d:()=>e0,depthwiseConv2d:()=>n0,matMul:()=>s0});function KA(r,t,e,o,n,s="NHWC",a){let i=r;r.rank===3&&(i=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=P(t,[1,t.shape[0],t.shape[1],t.shape[2]])),E(i.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${i.shape}.`),E(p.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${p.shape}.`),E(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let l=s==="NHWC"?i.shape[3]:i.shape[1],c=s==="NHWC"?p.shape[3]:p.shape[1];E(l===e[2],()=>`Error in conv2dDerFilter: depth of input ${l}) must match input depth in filter (${e[2]}.`),E(c===e[3],()=>`Error in conv2dDerFilter: depth of dy (${c}) must match output depth for filter (${e[3]}).`),Qt("conv2dDerFilter",n,a);let u={x:i,dy:p},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,filterShape:e};return k.runKernel(Ls,u,m)}var t0=I({conv2DBackpropFilter_:KA});function es(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return st(r,Pi(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function rs(r,t){let e=t,o=Xl(r.shape,t.shape);return o.length>0&&(e=St(e,o)),P(e,r.shape)}function os(r,t,e,o){if(t==="linear")return r;if(t==="relu")return Pr(r);if(t==="elu")return xi(r);if(t==="relu6")return Ai(r);if(t==="prelu")return Di(r,e);if(t==="leakyrelu")return Ti(r,o);if(t==="sigmoid")return Je(r);throw new Error(`Unknown fused activation ${t}.`)}var ns=(r,t)=>!(r>0)||t==="linear";function qA({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:l,leakyreluAlpha:c}){if(p=p||"linear",ns(k.state.gradientDepth,p)===!1){E(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let $=Ar(r,t,e,o,n,s,a);return i!=null&&($=$t($,i)),os($,p,l,c)}let u=T(r,"x","conv2d","float32"),m=T(t,"filter","conv2d","float32"),f=u,d=!1;u.rank===3&&(d=!0,f=P(u,[1,u.shape[0],u.shape[1],u.shape[2]])),E(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),Qt("fused conv2d",o,a);let g=n==="NHWC"?f.shape[3]:f.shape[1];E(m.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${m.shape[2]}.`),E(xe(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let h=jn(f.shape,m.shape,e,s,o,a),x;i!=null&&(x=T(i,"bias","fused conv2d"),[x]=dt(x,u),n==="NHWC"?Nt(h.outShape,x.shape):(E(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),E(x.shape.length===0||x.shape[0]===h.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${h.outChannels})`)));let b;if(l!=null){let $=l.shape;if(E($.length<=1||$.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${$.length}.`),$.length===1)E($[0]===1||$[0]===h.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the number of output channels (${h.outChannels}).`);else if($.length===3)try{Nt($,h.outShape)}catch{let A=`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the output shape of the conv2d (${h.outShape}).`;throw Error(A)}b=T(l,"prelu weights","fused conv2d")}let w=($,D)=>{E(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[A,F,O,L]=D,B=es($,O,p);E(Xn(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let M=dc(F.shape,B,A,e,o),G=t0(F,B,A.shape,e,o),V=[M,G];if(L!=null){let U=rs(L,B);V.push(U)}return V},S={x:f,filter:m,bias:x,preluActivationWeights:b},v={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:c};return i==null?ve((D,A,F)=>{let O=k.runKernel(Pn,S,v);return F([A,D,O]),d&&(O=P(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:w}})(f,m):ve((D,A,F,O)=>{let L=k.runKernel(Pn,S,v);return O([A,D,L,F]),d&&(L=P(L,[L.shape[1],L.shape[2],L.shape[3]])),{value:L,gradFunc:w}})(f,m,x)}var e0=I({fusedConv2d_:qA});function XA(r,t,e,o,n,s=[1,1],a){let i=r;r.rank===3&&(i=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let p=t;p.rank===3&&(p=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={x:i,dy:p},c={strides:o,pad:n,dimRoundingMode:a,dilations:s,filterShape:e};return k.runKernel(qs,l,c)}var r0=I({depthwiseConv2dNativeBackpropFilter_:XA});function jA(r,t,e,o,n,s=[1,1],a){let i=t,p=!1;t.rank===3&&(p=!0,i=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let l={dy:i,filter:e},c={strides:o,pad:n,dimRoundingMode:a,dilations:s,inputShape:r},u=k.runKernel(Xs,l,c);return p?P(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var o0=I({depthwiseConv2dNativeBackpropInput_:jA});function YA({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:p="linear",preluActivationWeights:l,leakyreluAlpha:c}){if(ns(k.state.gradientDepth,p)===!1){let v=No(r,t,e,o,n,s,a);return i!=null&&(v=$t(v,i)),os(v,p,l,c)}let u=T(r,"x","depthwiseConv2d","float32"),m=T(t,"filter","depthwiseConv2d","float32"),f=u,d=!1;u.rank===3&&(d=!0,f=P(u,[1,u.shape[0],u.shape[1],u.shape[2]])),E(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),E(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),E(xe(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),Qt("fused depthwiseConv2d",o,a);let g=jn(f.shape,m.shape,e,s,o,a,!0),h;i!=null&&(h=T(i,"bias","fused conv2d"),[h]=dt(h,u),Nt(g.outShape,h.shape));let x;l!=null&&(x=T(l,"prelu weights","fused depthwiseConv2d"));let b=(v,$)=>{E(Xn(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[D,A,F,O]=$,L=es(v,F,p),B=o0(A.shape,L,D,e,o,s,a),M=r0(A,L,D.shape,e,o,s,a);if(O!=null){let G=rs(h,L);return[B,M,G]}return[B,M]},w={x:f,filter:m,bias:h,preluActivationWeights:x},S={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:p,leakyreluAlpha:c};return i==null?ve(($,D,A)=>{let F=k.runKernel(Ln,w,S);return A([D,$,F]),d&&(F=P(F,[F.shape[1],F.shape[2],F.shape[3]])),{value:F,gradFunc:b}})(f,m):ve(($,D,A,F)=>{let O=k.runKernel(Ln,w,S);return F([D,$,O,A]),d&&(O=P(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:b}})(f,m,h)}var n0=I({fusedDepthwiseConv2d_:YA});function ZA({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:i=.2}){if(ns(k.state.gradientDepth,s)===!1){let L=wt(r,t,e,o);return n!=null&&(L=$t(L,n)),os(L,s,a,i)}let p=T(r,"a","fused matMul"),l=T(t,"b","fused matMul");[p,l]=dt(p,l);let c=e?p.shape[p.rank-2]:p.shape[p.rank-1],u=o?l.shape[l.rank-1]:l.shape[l.rank-2],m=e?p.shape[p.rank-1]:p.shape[p.rank-2],f=o?l.shape[l.rank-2]:l.shape[l.rank-1],d=p.shape.slice(0,-2),g=l.shape.slice(0,-2),h=Ct(d),x=Ct(g);E(c===u,()=>`Error in fused matMul: inner shapes (${c}) and (${u}) of Tensors with shapes ${p.shape} and ${l.shape} and transposeA=${e} and transposeB=${o} must match.`);let w=Nt(p.shape.slice(0,-2),l.shape.slice(0,-2)).concat([m,f]),S=e?P(p,[h,c,m]):P(p,[h,m,c]),v=o?P(l,[x,f,u]):P(l,[x,u,f]),$;n!=null&&($=T(n,"bias","fused matMul"),[$]=dt($,p),Nt(w,$.shape));let D;a!=null&&(D=T(a,"prelu weights","fused matMul"));let A=(L,B)=>{let[M,G,V,U]=B,H=es(P(L,V.shape),V,s),z,K;if(!e&&!o?(z=wt(H,G,!1,!0),K=wt(M,H,!0,!1)):!e&&o?(z=wt(H,G,!1,!1),K=wt(H,M,!0,!1)):e&&!o?(z=wt(G,H,!1,!0),K=wt(M,H,!1,!1)):(z=wt(G,H,!0,!0),K=wt(H,M,!0,!0)),n!=null){let X=rs(U,H);return[z,K,X]}else return[z,K]},F={a:S,b:v,bias:$,preluActivationWeights:D},O={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:i};return n==null?ve((B,M,G)=>{let V=k.runKernel(On,F,O);return G([B,M,V]),{value:P(V,w),gradFunc:A}})(S,v):ve((B,M,G,V)=>{let U=k.runKernel(On,F,O);return V([B,M,U,G]),{value:P(U,w),gradFunc:A}})(S,v,$)}var s0=I({fusedMatMul_:ZA});function QA(r){return Lp(r,.54,.46)}var a0=I({hammingWindow_:QA});function JA(r){return Lp(r,.5,.5)}var hu=I({hannWindow_:JA});function tF(r,t,e,o=!1,n=0){let s=0,a=[];for(;s+t<=r.size;)a.push(ht(r,s,t)),s+=e;if(o)for(;s<r.size;){let i=s+t-r.size,p=_t([ht(r,s,t-i),Io([i],n)]);a.push(p),s+=e}return a.length===0?Fo([],[0,t]):P(_t(a),[a.length,t])}var gu=I({frame_:tF});function eF(r,t,e,o,n=hu){o==null&&(o=ph(t));let s=gu(r,t,e),a=st(s,n(t));return Do(a,o)}var i0=I({stft_:eF});function rF(r,t,e,o,n="bilinear",s=0){let a=T(r,"image","cropAndResize"),i=T(t,"boxes","cropAndResize","float32"),p=T(e,"boxInd","cropAndResize","int32"),l=i.shape[0];E(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&i.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${l},4] but had shape ${i.shape}.`),E(p.rank===1&&p.shape[0]===l,()=>`Error in cropAndResize: boxInd must be have size [${l}] but had shape ${i.shape}.`),E(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),E(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),E(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let c={image:a,boxes:i,boxInd:p},u={method:n,extrapolationValue:s,cropSize:o};return k.runKernel(Ws,c,u)}var p0=I({cropAndResize_:rF});function oF(r){let t=T(r,"image","flipLeftRight","float32");E(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return k.runKernel(ta,e,{})}var l0=I({flipLeftRight_:oF});function nF(r){let t=T(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];E(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),E(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,_r(t,n)}var c0=I({grayscaleToRGB_:nF});function sF(r,t,e=0,o=.5){let n=T(r,"image","rotateWithOffset","float32");E(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},a={radians:t,fillValue:e,center:o};return k.runKernel(Ja,s,a)}var u0=I({rotateWithOffset_:sF});function rr(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return e=Math.min(e,a),E(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),E(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),E(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),E(t.rank===1,()=>"scores must be a 1D tensor"),E(t.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${t.shape[0]}`),E(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function aF(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=T(r,"boxes","nonMaxSuppression","float32"),a=T(t,"scores","nonMaxSuppression","float32"),i=rr(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return k.runKernel(da,{boxes:s,scores:a},p)}var m0=I({nonMaxSuppression_:aF});function f0(r,t,e){let o=iF(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function iF(r,t,e){return lF(r,t,e||pF)}function pF(r,t){return r>t?1:r<t?-1:0}function lF(r,t,e){let o=0,n=r.length,s=0,a=!1;for(;o<n;){s=o+(n-o>>>1);let i=e(t,r[s]);i>0?o=s+1:(n=s,a=!i)}return a?o:-o-1}function xu(r,t,e,o,n){return ch(r,t,e,o,n,0)}function yu(r,t,e,o,n,s){return ch(r,t,e,o,n,0,!1,s,!0)}function bu(r,t,e,o,n,s){return ch(r,t,e,o,n,s,!0)}function ch(r,t,e,o,n,s,a=!1,i=!1,p=!1){let l=[];for(let h=0;h<t.length;h++)t[h]>n&&l.push({score:t[h],boxIndex:h,suppressBeginIndex:0});l.sort(d0);let c=s>0?-.5/s:0,u=[],m=[];for(;u.length<e&&l.length>0;){let h=l.pop(),{score:x,boxIndex:b,suppressBeginIndex:w}=h;if(x<n)break;let S=!1;for(let v=u.length-1;v>=w;--v){let $=cF(r,b,u[v]);if($>=o){S=!0;break}if(h.score=h.score*uF(o,c,$),h.score<=n)break}h.suppressBeginIndex=u.length,S||(h.score===x?(u.push(b),m.push(h.score)):h.score>n&&f0(l,h,d0))}let f=u.length,d=e-f;i&&d>0&&(u.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let g={selectedIndices:u};return a&&(g.selectedScores=m),p&&(g.validOutputs=f),g}function cF(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),a=Math.min(o[1],o[3]),i=Math.max(o[0],o[2]),p=Math.max(o[1],o[3]),l=Math.min(n[0],n[2]),c=Math.min(n[1],n[3]),u=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(i-s)*(p-a),d=(u-l)*(m-c);if(f<=0||d<=0)return 0;let g=Math.max(s,l),h=Math.max(a,c),x=Math.min(i,u),b=Math.min(p,m),w=Math.max(x-g,0)*Math.max(b-h,0);return w/(f+d-w)}function uF(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function d0(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}async function mF(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=T(r,"boxes","nonMaxSuppressionAsync"),a=T(t,"scores","nonMaxSuppressionAsync"),i=rr(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let p=await Promise.all([s.data(),a.data()]),l=p[0],c=p[1],{selectedIndices:u}=xu(l,c,e,o,n);return s!==r&&s.dispose(),a!==t&&a.dispose(),ye(u,"int32")}var h0=mF;function fF(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=T(r,"boxes","nonMaxSuppression"),i=T(t,"scores","nonMaxSuppression"),p=rr(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let l={boxes:a,scores:i},c={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},u=k.runKernel(ga,l,c);return{selectedIndices:u[0],selectedScores:u[1]}}var g0=I({nonMaxSuppressionWithScore_:fF});async function dF(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=T(r,"boxes","nonMaxSuppressionAsync"),i=T(t,"scores","nonMaxSuppressionAsync"),p=rr(a,i,e,o,n,s);e=p.maxOutputSize,o=p.iouThreshold,n=p.scoreThreshold,s=p.softNmsSigma;let l=await Promise.all([a.data(),i.data()]),c=l[0],u=l[1],{selectedIndices:m,selectedScores:f}=bu(c,u,e,o,n,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:ye(m,"int32"),selectedScores:ye(f)}}var x0=dF;function hF(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=T(r,"boxes","nonMaxSuppression"),i=T(t,"scores","nonMaxSuppression"),p=rr(a,i,e,o,n,null),l=p.maxOutputSize,c=p.iouThreshold,u=p.scoreThreshold,m={boxes:a,scores:i},f={maxOutputSize:l,iouThreshold:c,scoreThreshold:u,padToMaxOutputSize:s},d=k.runKernel(ha,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var y0=I({nonMaxSuppressionPadded_:hF});async function gF(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=T(r,"boxes","nonMaxSuppressionAsync"),i=T(t,"scores","nonMaxSuppressionAsync"),p=rr(a,i,e,o,n,null),l=p.maxOutputSize,c=p.iouThreshold,u=p.scoreThreshold,[m,f]=await Promise.all([a.data(),i.data()]),{selectedIndices:d,validOutputs:g}=yu(m,f,l,c,u,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:ye(d,"int32"),validOutputs:mt(g,"int32")}}var b0=gF;function xF(r,t,e=!1,o=!1){let n=T(r,"images","resizeBilinear");E(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),E(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},l=k.runKernel($a,i,p);return a?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Cu=I({resizeBilinear_:xF});function yF(r,t,e=!1,o=!1){let n=T(r,"images","resizeNearestNeighbor");E(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),E(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),E(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},p={alignCorners:e,halfPixelCenters:o,size:t},l=k.runKernel(Ea,i,p);return a?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var Tu=I({resizeNearestNeighbor_:yF});function bF(r,t="binary",e=!1,o=.5){let n=T(r,"image","threshold"),s=.2989,a=.587,i=.114,p=n.shape[0]*n.shape[1],l=st(ye([o]),255),c,u,m,f;if(E(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),E(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),E(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),E(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[c,u,m]=yr(n,[1,1,1],-1);let h=st(c,s),x=st(u,a),b=st(m,i);f=$t($t(h,x),b)}else f=r;if(t==="otsu"){let h=lc(xt(Fi(f),"int32"),ce([]),256);l=CF(h,p)}let d=e?Eo(f,l):Qr(f,l);return xt(st(d,255),"int32")}function CF(r,t){let e=ye([-1]),o=ye([0]),n=ye([0]),s,a,i,p,l,c;for(let u=0;u<r.size-1;u++){s=ht(r,0,u+1),a=ht(r,u+1),l=Mt(St(s),t),c=Mt(St(a),t);let m=St(st(s,$o(0,s.size)));i=Mt(m,St(s));let f=Io(a.shape,s.size),d=$t($o(0,a.size),f),g=st(a,d);p=Mt(St(g),St(a));let h=ut(i,p),x=ut(i,p),b=st(l,c);n=st(st(b,h),x);let w=Qr(n,o);o=We(w,n,o),e=We(w,ye([u]),e)}return e}var C0=I({threshold_:bF});function TF(r,t,e="nearest",o="constant",n=0,s){let a=T(r,"image","transform","float32"),i=T(t,"transforms","transform","float32");E(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&(i.shape[0]===a.shape[0]||i.shape[0]===1)&&i.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),E(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let p={image:a,transforms:i},l={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return k.runKernel(Xa,p,l)}var T0=I({transform_:TF});function wF(r,t,e){E(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),E(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`);let o=T(r,"a","bandPart");E(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,a]=o.shape.slice(-2);if(!(t<=s))throw new Error(`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`);if(!(e<=a))throw new Error(`bandPart(): numUpper (${e}) must not be greater than the number of columns (${a}).`);t<0&&(t=s),e<0&&(e=a);let i=P($o(0,s,1,"int32"),[-1,1]),p=$o(0,a,1,"int32"),l=ut(i,p),c=Jr(Eo(l,mt(+t,"int32")),Ci(l,mt(-e,"int32"))),u=Pe([s,a],o.dtype);return P(me(Ee(P(o,[-1,s,a])).map(m=>We(c,m,u))),n)}var w0=I({bandPart_:wF});function SF(r){let t;if(Array.isArray(r)){t=!1,E(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)E(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=yr(r,r.shape[0],0).map(n=>Ao(n,[0]));E(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(k.tidy(()=>{let s=o[n];if(n>0)for(let a=0;a<n;++a){let i=st(St(st(e[a],s)),e[a]);s=ut(s,i)}return Mt(s,Zr(s,"euclidean"))}));return t?me(e,0):e}var S0=I({gramSchmidt_:SF});function IF(r,t=!1){if(E(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return I0(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((p,l)=>p*l),o=Ee(P(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(p=>{let[l,c]=I0(p,t);n.push(l),s.push(c)});let a=P(me(n,0),r.shape),i=P(me(s,0),r.shape);return[a,i]}}function I0(r,t=!1){return k.tidy(()=>{E(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=Rc(e),s=_e(r),a=Fo([[1]],[1,1]),i=_e(a),p=e>=o?o:e;for(let l=0;l<p;++l){let c=s,u=i,m=n;[i,s,n]=k.tidy(()=>{let f=ht(s,[l,l],[e-l,1]),d=Zr(f),g=ht(s,[l,l],[1,1]),h=We(Qr(g,0),Fo([[-1]]),Fo([[1]])),x=ut(g,st(h,d)),b=Mt(f,x);b.shape[0]===1?i=_e(a):i=_t([a,ht(b,[1,0],[b.shape[0]-1,b.shape[1]])],0);let w=ue(Mt(wt(h,x),d)),S=ht(s,[l,0],[e-l,o]),v=st(w,i),$=ui(i);if(l===0)s=ut(S,wt(v,wt($,S)));else{let F=ut(S,wt(v,wt($,S)));s=_t([ht(s,[0,0],[l,o]),F],0)}let D=ui(v),A=ht(n,[0,l],[e,n.shape[1]-l]);if(l===0)n=ut(A,wt(wt(A,i),D));else{let F=ut(A,wt(wt(A,i),D));n=_t([ht(n,[0,0],[e,l]),F],1)}return[i,s,n]}),Sy([c,u,m])}return!t&&e>o&&(n=ht(n,[0,0],[e,o]),s=ht(s,[0,0],[o,o])),[n,s]})}var N0=I({qr_:IF});var jt;(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(jt||(jt={}));function NF(r,t,e=jt.SUM_BY_NONZERO_WEIGHTS){let o=T(r,"losses","computeWeightedLoss"),n=null;t!=null&&(n=T(t,"weights","computeWeightedLoss"));let s=n==null?o:st(o,n);if(e===jt.NONE)return s;if(e===jt.SUM)return St(s);if(e===jt.MEAN){if(n==null)return to(s);{let a=o.size/n.size,i=Mt(St(s),St(n));return a>1?Mt(i,mt(a)):i}}if(e===jt.SUM_BY_NONZERO_WEIGHTS){if(n==null)return Mt(St(s),mt(o.size));{let a=st(n,Or(o.shape)),i=xt(St($i(a,mt(0))),"float32");return Mt(St(s),i)}}throw Error(`Unknown reduction: ${e}`)}var fe=I({computeWeightedLoss_:NF});function vF(r,t,e,o=jt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","absoluteDifference"),s=T(t,"predictions","absoluteDifference"),a=null;e!=null&&(a=T(e,"weights","absoluteDifference")),Xt(n.shape,s.shape,"Error in absoluteDifference: ");let i=ie(ut(n,s));return fe(i,a,o)}var v0=I({absoluteDifference_:vF});function kF(r,t,e,o,n=jt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","cosineDistance"),a=T(t,"predictions","cosineDistance"),i=null;o!=null&&(i=T(o,"weights","cosineDistance")),Xt(s.shape,a.shape,"Error in cosineDistance: ");let p=mt(1),l=ut(p,St(st(s,a),e,!0));return fe(l,i,n)}var k0=I({cosineDistance_:kF});function EF(r,t,e,o=jt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","hingeLoss"),s=T(t,"predictions","hingeLoss"),a=null;e!=null&&(a=T(e,"weights","hingeLoss")),Xt(n.shape,s.shape,"Error in hingeLoss: ");let i=mt(1);n=ut(st(mt(2),n),i);let p=Pr(ut(i,st(n,s)));return fe(p,a,o)}var E0=I({hingeLoss_:EF});function $F(r,t,e,o=1,n=jt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","huberLoss"),a=T(t,"predictions","huberLoss"),i=null;e!=null&&(i=T(e,"weights","huberLoss")),Xt(s.shape,a.shape,"Error in huberLoss: ");let p=mt(o),l=ie(ut(a,s)),c=Ei(l,p),u=ut(l,c),m=$t(st(mt(.5),Fr(c)),st(p,u));return fe(m,i,n)}var $0=I({huberLoss_:$F});function RF(r,t,e,o=1e-7,n=jt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","logLoss"),a=T(t,"predictions","logLoss"),i=null;e!=null&&(i=T(e,"weights","logLoss")),Xt(s.shape,a.shape,"Error in logLoss: ");let p=mt(1),l=mt(o),c=ue(st(s,xr($t(a,l)))),u=st(ut(p,s),xr($t(ut(p,a),l))),m=ut(c,u);return fe(m,i,n)}var R0=I({logLoss_:RF});function DF(r,t,e,o=jt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","meanSquaredError"),s=T(t,"predictions","meanSquaredError"),a=null;e!=null&&(a=T(e,"weights","meanSquaredError")),Xt(n.shape,s.shape,"Error in meanSquaredError: ");let i=Oi(n,s);return fe(i,a,o)}var D0=I({meanSquaredError_:DF});function AF(r,t){let e=T(r,"labels","sigmoidCrossEntropyWithLogits"),o=T(t,"logits","sigmoidCrossEntropyWithLogits");Xt(e.shape,o.shape,"Error in sigmoidCrossEntropyWithLogits: ");let n=Pr(o),s=st(o,e),a=wi(Oe(ue(ie(o))));return $t(ut(n,s),a)}function FF(r,t,e,o=0,n=jt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"multiClassLabels","sigmoidCrossEntropy"),a=T(t,"logits","sigmoidCrossEntropy"),i=null;if(e!=null&&(i=T(e,"weights","sigmoidCrossEntropy")),Xt(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),o>0){let l=mt(o),c=mt(1),u=mt(.5);s=$t(st(s,ut(c,l)),st(u,l))}let p=AF(s,a);return fe(p,i,n)}var A0=I({sigmoidCrossEntropy_:FF});function _F(r,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return ve((n,s,a)=>{let p=Ii(s,[e],!0),l=ut(xt(s,"float32"),p);a([n,l]);let c=ue(st(l,n));return{value:St(c,[e]),gradFunc:(f,d)=>{let[g,h]=d,x=Yr(f.shape,[e]);return[st(P(f,x),ut(xt(g,"float32"),Oe(h))),st(P(f,x),ut(Oe(h),xt(g,"float32")))]}}})(r,t)}function OF(r,t,e,o=0,n=jt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"onehotLabels","softmaxCrossEntropy"),a=T(t,"logits","softmaxCrossEntropy"),i=null;if(e!=null&&(i=T(e,"weights","softmaxCrossEntropy")),Xt(s.shape,a.shape,"Error in softmaxCrossEntropy: "),o>0){let l=mt(o),c=mt(1),u=mt(s.shape[1]);s=$t(st(s,ut(c,l)),Mt(l,u))}let p=_F(s,a);return fe(p,i,n)}var F0=I({softmaxCrossEntropy_:OF});function PF(r,t,e,o){let n=T(r,"indices","sparseFillEmptyRows","int32"),s=T(t,"values","sparseFillEmptyRows"),a=T(e,"denseShape","sparseFillEmptyRows","int32"),i=T(o,"defaultValue","sparseFillEmptyRows",s.dtype);if(n.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${n.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(i.rank!==0)throw new Error(`Default value should be a scalar but received shape ${i.shape}`);let p={indices:n,values:s,denseShape:a,defaultValue:i},l=k.runKernel(Ba,p);return{outputIndices:l[0],outputValues:l[1],emptyRowIndicator:l[2],reverseIndexMap:l[3]}}var _0=I({sparseFillEmptyRows_:PF});function LF(r,t,e){let o=T(r,"inputIndices","sparseReshape","int32"),n=T(t,"inputShape","sparseReshape","int32"),s=T(e,"newShape","sparseReshape","int32");if(o.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${o.shape}`);if(n.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${n.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:o,inputShape:n,newShape:s},i=k.runKernel(Ma,a);return{outputIndices:i[0],outputShape:i[1]}}var O0=I({sparseReshape_:LF});function BF(r,t,e){let o=T(r,"data","sparseSegmentMean"),n=T(t,"indices","sparseSegmentMean","int32"),s=T(e,"segmentIds","sparseSegmentMean","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(Va,a)}var P0=I({sparseSegmentMean_:BF});function MF(r,t,e){let o=T(r,"data","sparseSegmentSum"),n=T(t,"indices","sparseSegmentSum","int32"),s=T(e,"segmentIds","sparseSegmentSum","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(Ga,a)}var L0=I({sparseSegmentSum_:MF});function VF(r,t,e,o,n,s,a,i){let p=T(r,"data","stringNGrams","string");if(p.dtype!=="string")throw new Error("Data must be of datatype string");if(p.shape.length!==1)throw new Error(`Data must be a vector, saw: ${p.shape}`);let l=T(t,"dataSplits","stringNGrams");if(l.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let c={separator:e,nGramWidths:o,leftPad:n,rightPad:s,padWidth:a,preserveShortSequences:i},u={data:p,dataSplits:l},m=k.runKernel(Ua,u,c);return{nGrams:m[0],nGramsSplits:m[1]}}var B0=I({stringNGrams_:VF});function GF(r,t,e=!0){let o=T(r,"input","stringSplit","string"),n=T(t,"delimiter","stringSplit","string");if(o.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${o.shape}`);if(n.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${n.shape}`);let s={skipEmpty:e},a={input:o,delimiter:n},i=k.runKernel(Ha,a,s);return{indices:i[0],values:i[1],shape:i[2]}}var M0=I({stringSplit_:GF});function zF(r,t){let e=T(r,"input","stringToHashBucketFast","string"),o={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");let n={input:e};return k.runKernel(Ka,n,o)}var V0=I({stringToHashBucketFast_:zF});var WF={fft:Ro,ifft:eo,rfft:Do,irfft:_i},uh={hammingWindow:a0,hannWindow:hu,frame:gu,stft:i0},UF={flipLeftRight:l0,grayscaleToRGB:c0,resizeNearestNeighbor:Tu,resizeBilinear:Cu,rotateWithOffset:u0,cropAndResize:p0,nonMaxSuppression:m0,nonMaxSuppressionAsync:h0,nonMaxSuppressionWithScore:g0,nonMaxSuppressionWithScoreAsync:x0,nonMaxSuppressionPadded:y0,nonMaxSuppressionPaddedAsync:b0,threshold:C0,transform:T0},HF={bandPart:w0,gramSchmidt:S0,qr:N0},KF={absoluteDifference:v0,computeWeightedLoss:fe,cosineDistance:k0,hingeLoss:E0,huberLoss:$0,logLoss:R0,meanSquaredError:D0,sigmoidCrossEntropy:A0,softmaxCrossEntropy:F0},qF={sparseFillEmptyRows:_0,sparseReshape:O0,sparseSegmentMean:P0,sparseSegmentSum:L0},XF={stringNGrams:B0,stringSplit:M0,stringToHashBucketFast:V0};var jF=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function mh(){return new Promise(r=>jF(()=>r()))}var N={};Ft(N,{ERF_A1:()=>m_,ERF_A2:()=>f_,ERF_A3:()=>d_,ERF_A4:()=>h_,ERF_A5:()=>g_,ERF_P:()=>u_,PARALLELIZE_THRESHOLD:()=>wu,RowPartitionType:()=>Lr,SELU_SCALE:()=>c_,SELU_SCALEALPHA:()=>l_,applyActivation:()=>os,assertAndGetBroadcastShape:()=>Nt,assertAxesAreInnerMostDims:()=>wR,assertParamsConsistent:()=>YF,assignToTypedArray:()=>w_,axesAreInnerMostDims:()=>th,calculateShapes:()=>X$,checkEinsumDimSizes:()=>E_,checkPadOnDimRoundingMode:()=>Qt,combineLocations:()=>eb,combineRaggedTensorToTensorShapes:()=>QF,complexWithEvenIndex:()=>b_,complexWithOddIndex:()=>C_,computeConv2DInfo:()=>jn,computeConv3DInfo:()=>Ly,computeDefaultPad:()=>Jd,computeDilation2DInfo:()=>S2,computeOptimalWindowSize:()=>r_,computeOutAndReduceShapes:()=>TR,computeOutShape:()=>ZF,computePool2DInfo:()=>Qd,computePool3DInfo:()=>I2,convertConv2DDataFormat:()=>By,decodeEinsumEquation:()=>v_,eitherStridesOrDilationsAreOne:()=>xe,expandShapeToKeepDim:()=>Yr,exponent:()=>I_,exponents:()=>S_,fromStringArrayToUint8:()=>j_,fromUint8ToStringArray:()=>X_,getAxesPermutation:()=>SR,getBroadcastDims:()=>Iy,getComplexWithIndex:()=>T_,getEinsumComputePath:()=>$_,getEinsumPermutation:()=>k_,getFusedBiasGradient:()=>rs,getFusedDyActivation:()=>es,getImageCenter:()=>o_,getInnerMostAxes:()=>NR,getPermuted:()=>s_,getRaggedRank:()=>t_,getReductionAxes:()=>Xl,getReshaped:()=>n_,getReshapedPermuted:()=>a_,getRowPartitionTypesHelper:()=>JF,getSliceBeginCoords:()=>i_,getSliceSize:()=>p_,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>F_,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>__,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>O_,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>B_,getSparseReshapeInputOutputMismatchErrorMessage:()=>V_,getSparseReshapeInputOutputMultipleErrorMessage:()=>M_,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>P_,getSparseReshapeNegativeOutputDimErrorMessage:()=>L_,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>U_,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>G_,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>z_,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>W_,getUndoAxesPermutation:()=>IR,isIdentityPermutation:()=>R_,log:()=>HE,mergeRealAndImagArrays:()=>x_,prepareAndValidate:()=>q$,prepareSplitSize:()=>A_,segment_util:()=>dh,shouldFuse:()=>ns,slice_util:()=>se,splitRealAndImagArrays:()=>y_,tupleValuesAreOne:()=>Xn,upcastType:()=>Zt,validateDefaultValueShape:()=>e_,validateInput:()=>jd,validateUpdateShape:()=>vy,warn:()=>qr});function YF(r,t){let e=r[0].length;r.forEach((n,s)=>{E(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),E(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let a=0;a<e;a++)E(a===t||n[a]===o[a],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function ZF(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var Lr;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(Lr||(Lr={}));function QF(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],a=o[o.length-e.length+n],i=o[a];if(s>=0)if(i>=0){if(i!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${i}`)}else o[a]=s}return o}function JF(r){let t={FIRST_DIM_SIZE:Lr.FIRST_DIM_SIZE,VALUE_ROWIDS:Lr.VALUE_ROWIDS,ROW_LENGTHS:Lr.ROW_LENGTHS,ROW_SPLITS:Lr.ROW_SPLITS,ROW_LIMITS:Lr.ROW_LIMITS,ROW_STARTS:Lr.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function t_(r){return r.length===0?0:r[0]===Lr.FIRST_DIM_SIZE?r.length-1:r.length}function e_(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],a=t[n+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${a}`)}}var wu=30;function r_(r){return r<=wu?r:ws(r,Math.floor(Math.sqrt(r)))}function o_(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}function n_(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let a=0;a<s;++a)n=n.concat([r[a+1]/t[a],t[a]]);n=n.concat(r.slice(s+1))}return n}function s_(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let a=1;a<r;++a)a>=t*2+1||a%2===1?s.push(a):n.push(a);o.push(...n),o.push(0),o.push(...s)}return o}function a_(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function i_(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function p_(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var l_=1.7580993408473768,c_=1.0507009873554805;var u_=.3275911,m_=.254829592,f_=-.284496736,d_=1.421413741,h_=-1.453152027,g_=1.061405429;function x_(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function y_(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function b_(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function C_(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function T_(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function w_(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function S_(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function I_(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var fh="->",N_=/->/g,G0=",",z0="...";function v_(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(N_,"").length)/fh.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${fh}").`);let[o,n]=r.split(fh);E(o.indexOf(z0)===-1,()=>`The ellipsis notation ("${z0}") is not supported yet.`);let s=o.split(G0),a=s.length;if(t!==a)throw new Error(`Expected ${a} input tensors, received ${t}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let i=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);i.indexOf(f)===-1&&i.push(f)}for(let m=0;m<o.length;++m){let f=o[m];i.indexOf(f)===-1&&f!==G0&&i.push(f)}let p=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);p[m]=[];for(let f=0;f<s[m].length;++f)p[m].push(i.indexOf(s[m][f]))}let l=i.length,c=n.length,u=[];for(let m=c;m<l;++m)u.push(m);return{allDims:i,summedDims:u,idDims:p}}function k_(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function E_(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let a=0;a<t[n].length;++a)o[t[n][a]]===void 0?o[t[n][a]]=s[a]:E(o[t[n][a]]===s[a],()=>`Expected dimension ${o[t[n][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function $_(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let a=0;a<n;++a)o.push([]);let s=[];for(let a=0;a<e.length;++a){let i=e[a],p=D_(t,i);for(let l of p)s.indexOf(l)===-1&&(o[a].push(l),s.push(l))}return{path:e,steps:o}}function R_(r){return r.every((t,e)=>t===e)}function D_(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}function A_(r,t,e=0){let o=[];if(typeof t=="number")E(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((a,i)=>(i===-1&&(a+=1),a),0);E(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let a=t.reduce((i,p)=>p>0?i+p:i);t[s]=r.shape[e]-a}E(r.shape[e]===t.reduce((a,i)=>a+i),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}function F_(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function __(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function O_(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}function P_(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function L_(r,t){return`size ${r} must be non-negative, not ${t}`}function B_(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function M_(r,t){let e=Ct(r),o=Ct(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function V_(r,t){let e=Ct(r),o=Ct(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}function G_(){return"segment ids must be >= 0"}function z_(){return"segment ids are not increasing"}function W_(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function U_(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var dh={};Ft(dh,{collectGatherOpShapeInfo:()=>q_,computeOutShape:()=>K_,segOpComputeOptimalWindowSize:()=>H_});function H_(r,t){let e=!1,o;for(r<=wu?(o=r,e=!0):o=ws(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=ws(r,o+1);return o}function K_(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function q_(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let u=0;u<o;++u)if(r.shape[u]!==t.shape[u])throw new Error(`x.shape[${u}]: ${r.shape[u]} should be equal to indices.shape[${u}]: ${t.shape[u]}.`);let a=r.shape[e],i=[],p=1,l=1,c=1;for(let u=0;u<o;++u)i.push(r.shape[u]),p*=r.shape[u];for(let u=o;u<e;u++)i.push(r.shape[u]),l*=r.shape[u];for(let u=o;u<n;u++)i.push(t.shape[u]);for(let u=e+1;u<s;u++)i.push(r.shape[u]),c*=r.shape[u];return{batchSize:p,sliceSize:c,outerSize:l,dimSize:a,outputShape:i}}function X_(r){try{return r.map(t=>ni(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function j_(r){return r.map(t=>oi(t))}var de={};Ft(de,{nonMaxSuppressionV3Impl:()=>xu,nonMaxSuppressionV4Impl:()=>yu,nonMaxSuppressionV5Impl:()=>bu,whereImpl:()=>fu});function W(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}var Y_=de.whereImpl,Bp=class r extends Hr{constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new Go(this,kr())}nextDataId(){return r.nextDataId++}write(t,e,o){this.firstUse&&(this.firstUse=!1,_().get("IS_NODE")&&N.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return N.mergeRealAndImagArrays(n,s)}return this.data.get(t).values}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return et(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return et(t.shape,t.dtype,e)}makeOutput(t,e,o){return kr().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=y.now();return t(),{kernelMs:y.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){W([t],"where");let e=this.readSync(t.dataId);return Y_(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};Bp.nextDataId=0;var zh={};Ft(zh,{addImpl:()=>xh,bincountImpl:()=>Mi,bincountReduceImpl:()=>Su,castImpl:()=>gh,ceilImpl:()=>yh,concatImpl:()=>Iu,equalImpl:()=>bh,expImpl:()=>Th,expm1Impl:()=>Sh,floorImpl:()=>Ih,gatherNdImpl:()=>Nu,gatherV2Impl:()=>vu,greaterEqualImpl:()=>vh,greaterImpl:()=>Nh,lessEqualImpl:()=>Eh,lessImpl:()=>kh,linSpaceImpl:()=>ku,logImpl:()=>$h,maxImpl:()=>Eu,maximumImpl:()=>Rh,minimumImpl:()=>Dh,multiplyImpl:()=>Mp,negImpl:()=>Ah,notEqualImpl:()=>Fh,prodImpl:()=>_h,raggedGatherImpl:()=>$u,raggedTensorToTensorImpl:()=>Ru,rangeImpl:()=>Du,rsqrtImpl:()=>Ph,scatterImpl:()=>ro,sigmoidImpl:()=>xC,simpleAbsImpl:()=>hh,sliceImpl:()=>Bh,sparseFillEmptyRowsImpl:()=>Au,sparseReshapeImpl:()=>Fu,sparseSegmentReductionImpl:()=>Gi,sqrtImpl:()=>CC,squaredDifferenceImpl:()=>Mh,stridedSliceImpl:()=>_u,stringNGramsImpl:()=>Ou,stringSplitImpl:()=>Pu,stringToHashBucketFastImpl:()=>Lu,subImpl:()=>Gh,tileImpl:()=>Bu,topKImpl:()=>Mu,transposeImpl:()=>Vi,uniqueImpl:()=>Vu});function hh(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var Z_=r=>{let{x:t}=r.inputs,e=r.backend;W(t,"abs");let o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=hh(n),e.makeOutput(o,t.shape,t.dtype)},U0={kernelName:"Abs",backendName:"cpu",kernelFunc:Z_};function bt(r){return(t,e,o,n,s)=>{let a=N.assertAndGetBroadcastShape(t,e),i=a.length,p=y.computeStrides(a),l=y.sizeFromShape(a),c=y.getTypedArrayFromDType(s,l),u=t.length,m=e.length,f=y.computeStrides(t),d=y.computeStrides(e),g=N.getBroadcastDims(t,a),h=N.getBroadcastDims(e,a);if(g.length+h.length===0)for(let x=0;x<c.length;++x)c[x]=r(o[x%o.length],n[x%n.length]);else for(let x=0;x<c.length;++x){let b=y.indexToLoc(x,i,p),w=b.slice(-u);g.forEach(D=>w[D]=0);let S=y.locToIndex(w,u,f),v=b.slice(-m);h.forEach(D=>v[D]=0);let $=y.locToIndex(v,m,d);c[x]=r(o[S],n[$])}return[c,a]}}function re(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=e.makeTensorInfo(o.shape,"complex64"),p=e.data.get(i.dataId);return p.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",a)},i}var H0={kernelName:Fs,backendName:"cpu",kernelFunc:re};function Li(r,t,e="float32"){if(e==="complex64"){let n=Li(r,t,"float32"),s=Li(r,t,"float32");return re({inputs:{real:n,imag:s},backend:r})}let o=y.makeZerosTypedArray(y.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}function he(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var K0={kernelName:go,backendName:"cpu",kernelFunc:he};function or(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var q0={kernelName:va,backendName:"cpu",kernelFunc:or};function gh(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=y.toTypedArray([0],e),[s,a]=bt((i,p)=>i!==p?1:0)(t,[],r,n,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function nr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return he({inputs:{x:n},backend:e});let c=Li(e,n.shape,n.dtype),u=nr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),m=re({inputs:{real:u,imag:c},backend:e});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),m}if(n.dtype==="complex64"){let c=or({inputs:{input:n},backend:e}),u=nr({inputs:{x:c},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(c),u}if(!y.hasEncodingLoss(n.dtype,s)){let c=he({inputs:{x:n},backend:e});return{dataId:c.dataId,shape:c.shape,dtype:s}}let a=e.data.get(n.dataId).values,[i,p,l]=gh(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,l)}var X0={kernelName:ho,backendName:"cpu",kernelFunc:nr};function It(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;W([a,i],r);let l=p.data.get(a.dataId).values,c=p.data.get(i.dataId).values,u=a.dtype==="string"?N.fromUint8ToStringArray(l):l,m=a.dtype==="string"?N.fromUint8ToStringArray(c):c,f=o||a.dtype,[d,g]=t(a.shape,i.shape,u,m,f);return p.makeTensorInfo(g,f,d)}:({inputs:n,backend:s})=>{let{a,b:i}=n,p=s;if(a.dtype==="complex64"||i.dtype==="complex64"){let l=nr({inputs:{x:a},backend:p,attrs:{dtype:"complex64"}}),c=p.data.get(l.dataId),u=c.complexTensorInfos.real,m=c.complexTensorInfos.imag,f=p.data.get(u.dataId).values,d=p.data.get(m.dataId).values,g=nr({inputs:{x:i},backend:p,attrs:{dtype:"complex64"}}),h=p.data.get(g.dataId),x=h.complexTensorInfos.real,b=h.complexTensorInfos.imag,w=p.data.get(x.dataId).values,S=p.data.get(b.dataId).values,[v,$,D]=e(a.shape,i.shape,f,d,w,S),A=p.makeTensorInfo(D,"float32",v),F=p.makeTensorInfo(D,"float32",$),O=re({inputs:{real:A,imag:F},backend:p});return p.disposeIntermediateTensorInfo(l),p.disposeIntermediateTensorInfo(g),p.disposeIntermediateTensorInfo(A),p.disposeIntermediateTensorInfo(F),O}else{let l=p.data.get(a.dataId).values,c=p.data.get(i.dataId).values,u=o||a.dtype,[m,f]=t(a.shape,i.shape,l,c,u);return p.makeTensorInfo(f,u,m)}}}function Bi(r){return(t,e,o,n,s,a)=>{let i=N.assertAndGetBroadcastShape(t,e),p=y.sizeFromShape(i),l=i.length,c=y.computeStrides(i),u=y.getTypedArrayFromDType("float32",p),m=y.getTypedArrayFromDType("float32",p),f=N.getBroadcastDims(t,i),d=N.getBroadcastDims(e,i),g=N.mergeRealAndImagArrays(o,n),h=N.mergeRealAndImagArrays(s,a),x=t.length,b=y.computeStrides(t),w=e.length,S=y.computeStrides(e);if(f.length+d.length===0)for(let v=0;v<u.length;v++){let $=v%g.length,D=v%h.length,A=r(g[$*2],g[$*2+1],h[D*2],h[D*2+1]);u[v]=A.real,m[v]=A.imag}else for(let v=0;v<u.length;v++){let $=y.indexToLoc(v,l,c),D=$.slice(-x);f.forEach(B=>D[B]=0);let A=y.locToIndex(D,x,b),F=$.slice(-w);d.forEach(B=>F[B]=0);let O=y.locToIndex(F,w,S),L=r(g[A*2],g[A*2+1],h[O*2],h[O*2+1]);u[v]=L.real,m[v]=L.imag}return[u,m,i]}}var xh=bt(((r,t)=>r+t)),Q_=Bi(((r,t,e,o)=>({real:r+e,imag:t+o}))),Br=It("Add",xh,Q_),j0={kernelName:"Add",backendName:"cpu",kernelFunc:Br};function Mi(r,t,e,o,n){let s=y.sizeFromShape(o),a=y.makeZerosTypedArray(n,e);for(let i=0;i<r.length;i++){let p=r[i];if(p<0)throw new Error("Input x must be non-negative!");p>=n||(s>0?a[p]+=t[i]:a[p]+=1)}return a}function Su(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],a=et([n,e],t.dtype);for(let i=0;i<n;i++)for(let p=0;p<s;p++){let l=r.get(i,p);if(l<0)throw new Error("Input x must be non-negative!");l>=e||(o?a.set(1,i,l):t.size>0?a.set(a.get(i,l)+t.get(i,p),i,l):a.set(a.get(i,l)+1,i,l))}return a}function we(r){return(t,e,o)=>{let n=y.getTypedArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}function pt(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(W(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,p=i.data.get(a.dataId).values,l=y.sizeFromShape(a.shape),c=e||a.dtype,u=y.getArrayFromDType(c,l);for(let m=0;m<l;++m)u[m]=t(p[m],n);return i.makeTensorInfo(a.shape,c,u)}}function sr(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(W(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,p=i.data.get(a.dataId).values,l=e||a.dtype,c=t(p,l,n);return i.makeTensorInfo(a.shape,l,c)}}var yh=we(r=>Math.ceil(r)),J_=sr(Zo,yh),Y0={kernelName:Zo,backendName:"cpu",kernelFunc:J_};function Iu(r,t,e,o){let n=y.getArrayFromDType(e,y.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(a=>{let i=y.sizeFromShape(a.shape);n.set(a.vals,s),s+=i})}else{let s=0;r.forEach(a=>{let i=e==="string"?N.fromUint8ToStringArray(a.vals):a.vals,p=0;for(let l=0;l<a.shape[0];++l){let c=l*t[1]+s;for(let u=0;u<a.shape[1];++u)n[c+u]=i[p++]}s+=a.shape[1]})}return n}var bh=bt((r,t)=>r===t?1:0),Ch=It(en,bh,null,"bool"),Z0={kernelName:en,backendName:"cpu",kernelFunc:Ch};var Th=we(r=>Math.exp(r)),wh=sr("Exp",Th,"float32"),Q0={kernelName:"Exp",backendName:"cpu",kernelFunc:wh};var Sh=we(r=>Math.expm1(r)),tO=sr(rn,Sh),J0={kernelName:rn,backendName:"cpu",kernelFunc:tO};var Ih=we(r=>Math.floor(r)),eO=sr(on,Ih),tC={kernelName:on,backendName:"cpu",kernelFunc:eO};function Nu(r,t,e,o,n,s,a,i,p){let l=et([o,s],e);for(let c=0;c<o;c++){let u=[],m=0;for(let f=0;f<n;f++){let d=r[c*n+f];m+=d*a[f],u.push(d)}if(m<0||m>=p/s)throw new Error(`Invalid indices: ${u} does not index into ${i}`);for(let f=0;f<s;f++)l.values[c*s+f]=t.get(...t.indexToLoc(m*s+f))}return l}function vu(r,t,e){let o=et(e,r.dtype);for(let n=0;n<o.size;++n){let a=o.indexToLoc(n).slice(),i=a[0],p=a[2],l=t.locToIndex([i,p]);a[2]=t.values[l];let c=r.locToIndex(a);0<=c&&c<r.values.length&&(o.values[n]=r.values[c])}return o}var Nh=bt((r,t)=>r>t?1:0),rO=It(sn,Nh,null,"bool"),eC={kernelName:sn,backendName:"cpu",kernelFunc:rO};var vh=bt((r,t)=>r>=t?1:0),oO=It(an,vh,null,"bool"),rC={kernelName:an,backendName:"cpu",kernelFunc:oO};var kh=bt((r,t)=>r<t?1:0),nO=It(un,kh,null,"bool"),oC={kernelName:un,backendName:"cpu",kernelFunc:nO};var Eh=bt((r,t)=>r<=t?1:0),sO=It(mn,Eh,null,"bool"),nC={kernelName:mn,backendName:"cpu",kernelFunc:sO};function ku(r,t,e){let o=(t-r)/(e-1),n=y.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var $h=we(r=>Math.log(r)),aO=sr("Log",$h),sC={kernelName:"Log",backendName:"cpu",kernelFunc:aO};function Eu(r,t,e,o){let n=y.getTypedArrayFromDType(o,y.sizeFromShape(e));for(let s=0;s<n.length;++s){let a=s*t,i=r[a];for(let p=0;p<t;++p){let l=r[a+p];(Number.isNaN(l)||l>i)&&(i=l)}n[s]=i}return n}var Rh=bt(((r,t)=>Math.max(r,t))),iO=It(xn,Rh),aC={kernelName:xn,backendName:"cpu",kernelFunc:iO};var Dh=bt(((r,t)=>Math.min(r,t))),pO=It(yn,Dh),iC={kernelName:yn,backendName:"cpu",kernelFunc:pO};var Mp=bt(((r,t)=>r*t)),lO=Bi(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),ss=It(bn,Mp,lO),pC={kernelName:bn,backendName:"cpu",kernelFunc:ss};function Ah(r,t,e){let o=y.createScalarValue(-1,e);return Mp([],t,o,r,e)}function cO(r){let{inputs:t,backend:e}=r,{x:o}=t;W(o,"neg");let n=e.data.get(o.dataId).values,[s,a]=Ah(n,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,s)}var lC={kernelName:"Neg",backendName:"cpu",kernelFunc:cO};var Fh=bt(((r,t)=>r!==t?1:0)),uO=It(Cn,Fh,null,"bool"),cC={kernelName:Cn,backendName:"cpu",kernelFunc:uO};function Vi(r,t,e,o,n){let s=t.length,a=y.sizeFromShape(t),i=y.computeStrides(t),p=y.computeStrides(n),l=y.getTypedArrayFromDType(e,y.sizeFromShape(n));for(let c=0;c<a;++c){let u=y.indexToLoc(c,s,i),m=new Array(u.length);for(let d=0;d<m.length;d++)m[d]=u[o[d]];let f=y.locToIndex(m,s,p);l[f]=r[c]}return l}function Vt(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;W(n,"transpose");let a=n.shape.length,i=new Array(a);for(let u=0;u<i.length;u++)i[u]=n.shape[s[u]];let p=o.data.get(n.dataId).values,l=Vi(p,n.shape,n.dtype,s,i);return{dataId:o.write(l,i,n.dtype),shape:i,dtype:n.dtype}}var uC={kernelName:yo,backendName:"cpu",kernelFunc:Vt};function _h(r,t,e,o){let[n,s]=N.computeOutAndReduceShapes(r,o),a=Zt(t,"int32"),i=y.makeZerosTypedArray(y.sizeFromShape(n),a),p=y.sizeFromShape(s);for(let l=0;l<i.length;++l){let c=l*p,u=1;for(let m=0;m<p;++m)u*=e[c+m];i[l]=u}return{outVals:i,outShape:n,outDtype:a}}function mO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;W(n,"prod");let i=n.shape.length,p=y.parseAxisParam(s,n.shape),l=N.getAxesPermutation(p,i),c=p,u=n,m=[];l!=null&&(u=Vt({inputs:{x:n},backend:e,attrs:{perm:l}}),m.push(u),c=N.getInnerMostAxes(c.length,i));let f=e.data.get(u.dataId).values,{outVals:d,outShape:g,outDtype:h}=_h(u.shape,u.dtype,f,c),x=g;return a&&(x=N.expandShapeToKeepDim(g,p)),m.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.makeTensorInfo(x,h,d)}var mC={kernelName:wa,backendName:"cpu",kernelFunc:mO};function fO(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=y.indexToLoc(n,t.length,y.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function dO(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function hO(r,t,e,o){let n=[],s=0,a=t.length-1+e.length,i=new Array(a).fill(null).map(()=>[0]);dO(e,o);let p=1;for(let l=0;l<t.length-1;++l){p*=t[l];let c=t[l+1];for(let u=1;u<p+1;++u)i[l].push(u*c)}for(let l=0;l<r.length;++l){let c=r[l],u=r[l]+1;for(let m=0;m<e.length;++m){let f=e[m],d=m+t.length-1;if(d>=0){let g=i[d],h=g[g.length-1]-f[c];for(let x=c;x<u;++x)i[d].push(f[x+1]+h)}c=f[c],u=f[u]}u!==c&&(n.push([c,u]),s+=u-c)}return{outSplits:i,valueSlices:n,numValues:s}}function gO(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=y.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,a)=>n[a]=s)}return t}function fC(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function xO(r,t,e,o,n,s){let a=fC(t,2)[1],i=fC(s,2)[1],p=0;for(let l of e)for(let c=l[0];c<l[1];++c){for(let u=0;u<o;++u)n[p*i+u]=r[c*a+u];++p}}function yO(r,t,e,o,n){let s=t.slice();s[0]=n;let a=y.getArrayFromDType(e,y.sizeFromShape(s)),i=r.length,p=i===0?0:i/t[0];return xO(r,t,o,p,a,s),[a,s]}function $u(r,t,e,o,n,s,a,i){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let p=t[0][0]-1;if(fO(s,a,p),o.length===0)throw new Error("params.rank must be nonzero");let l=o[0],{outSplits:c,valueSlices:u,numValues:m}=hO(s,a,r,l),f=gO(c),d=yO(e,o,n,u,m);return[f,d[0],d[1]]}var ar=N.RowPartitionType,Oh=class r{constructor(t,e,o,n,s,a,i,p,l,c){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=i,this.rowPartitionValues=p,this.rowPartitionValuesShapes=l,this.rowPartitionTypes=N.getRowPartitionTypesHelper(c),this.raggedRank=N.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===ar.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===ar.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case ar.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case ar.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${ar[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let a=1;a<e;++a){let i=t[a];i!==n&&(n=i,s=Math.max(a-o,s),o=a)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return hC(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;N.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=N.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);a[0]<0&&(a[0]=t);for(let i=1;i<=this.raggedRank;++i)a[i]<0&&(a[i]=this.getMaxWidth(i));return a}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],a=0;for(let i=0;i<n;++i,a+=e)s.push(a);for(let i=n;i<t;++i)s.push(-1);return y.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,a=[];for(let i=0;i<s-1;++i){let p=t[i+1]-t[i],l=Math.min(n,p),c=e[i];c===-1&&(l=0);for(let u=0;u<l;++u)a.push(c),c+=o;for(let u=0;u<p-l;++u)a.push(-1)}if(s>0&&a.length!==t[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,a=[];if(s===0)return[];let i=0,p=t[0];if(p>=e.length)throw new Error(`Got currentValueRowId=${p}, which is not less than ${e.length}`);let l=e[p];a.push(l);for(let c=1;c<s;++c){let u=t[c];if(u===p)l>=0&&(++i,i<n?l+=o:l=-1);else{if(i=0,p=u,u>=e.length)throw new Error(`Got nextValueRowId=${u} which is not less than ${e.length}`);l=e[u]}a.push(l)}if(a.length!==t.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),a=this.getRowPartitionTypeByDimension(t);switch(a){case ar.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case ar.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${ar[a]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case ar.FIRST_DIM_SIZE:return t[0];case ar.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case ar.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${ar[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let p=n.length-2;p>=0;--p)n[p]=n[p+1]*o[p+1];let s=hC(o,!1),a=y.getArrayFromDType(this.valuesDType,y.sizeFromShape(s));if(n[0]*o[0]>0){let p=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let l=1;l<=this.raggedRank;++l)p=this.calculateOutputIndex(l-1,p,n[l],o[l]);this.setOutput(this.raggedRank,p,a,s)}return[s,a]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,a=o,i=n.slice();i=i.slice(t+1);let p=y.sizeFromShape(i),l=e.length,c=this.defaultValue;if(c.length!==p&&c.length!==1){let d=this.defaultValueShape;te(()=>{let g=P(c,d);c=Dr(g,i).dataSync()})}let u=0,m=0,f=0;for(let d=0;d<=l;++d){let g=d<l?e[d]:-1;if(g===f){++f;continue}if(m<f){let h=s.subarray(u*p),x=a.subarray(m*p),b=(f-m)*p;dC(x,h,b)}if(d>=l){let h=o.length;g=Math.floor(h/p)}if(g>f)if(this.defaultValue.length===1)a.subarray(f*p,g*p).fill(this.defaultValue[0]),f=g;else for(;g>f;){let h=a.slice(f*p);dC(h,c,p),++f}g<0?(u=d+1,m=f):(u=d,m=f,f=m+1)}}};function dC(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function hC(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function Ru(r,t,e,o,n,s,a,i,p,l){return new Oh(r,t,e,o,n,s,a,i,p,l).compute()}function Du(r,t,e,o){let n=r===t,s=r<t&&e<0,a=t<r&&e>1;if(n||s||a)return y.makeZerosTypedArray(0,o);let i=Math.abs(Math.ceil((t-r)/e)),p=y.makeZerosTypedArray(i,o);t<r&&e===1&&(e=-1),p[0]=r;for(let l=1;l<p.length;l++)p[l]=p[l-1]+e;return p}var Ph=we(r=>1/Math.sqrt(r)),bO=sr(Nn,Ph),gC={kernelName:Nn,backendName:"cpu",kernelFunc:bO};function ro(r,t,e,o,n,s,a,i,p,l){let c=[o/n,n],u=r.values,m=t.values;if(o===0)return et(e,t.dtype);let f=et(c,t.dtype);typeof p=="string"||typeof p=="number"?f.values.fill(p):typeof p=="boolean"&&f.values.fill(+p);for(let d=0;d<s;d++){let g=[],h=0;for(let x=0;x<a;x++){let b=u[d*a+x];g.push(b),h+=b*i[x]}if(h<0||h>=o/n)throw new Error(`Invalid indices: ${g} does not index into ${e}`);for(let x=0;x<n;x++)l?f.values[h*n+x]+=m[d*n+x]:f.values[h*n+x]=t.rank===0?m[0]:m[d*n+x]}return f}var xC=we(r=>1/(1+Math.exp(-r))),Lh=pt($n,r=>1/(1+Math.exp(-r))),yC={kernelName:$n,backendName:"cpu",kernelFunc:Lh};function Bh(r,t,e,o,n){let s=se.isSliceContinous(o,t,e),a=y.sizeFromShape(e),i=y.computeStrides(o);if(s){let u=se.computeFlatOffset(t,i);return n==="string"?r.slice(u,u+a):r.subarray(u,u+a)}let p=n==="string"?N.fromUint8ToStringArray(r):r,l=et(o,n,p),c=et(e,n);for(let u=0;u<c.size;++u){let m=c.indexToLoc(u),f=m.map((d,g)=>d+t[g]);c.set(l.get(...f),...m)}return n==="string"?N.fromStringArrayToUint8(c.values):c.values}function ir(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o;W(n,"slice");let[i,p]=se.parseSliceParams(n,s,a);se.assertParamsValid(n,i,p);let l=e.data.get(n.dataId).values,c=Bh(l,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,c)}var bC={kernelName:_a,backendName:"cpu",kernelFunc:ir};function Au(r,t,e,o,n,s,a){let i=t[0],p=s[0],l=new Array(p),c=new Array(i),u=t[1];if(p===0){if(i!==0)throw new Error(N.getSparseFillEmptyRowsIndicesDenseShapeMismatch(i));let h=y.getArrayFromDType(e,0),x=y.getArrayFromDType(n,0);return[h,[0,u],x,l,c]}let m=!0,f=0,d=new Array(p).fill(0);for(let h=0;h<i;++h){let x=r[h*u];if(x<0)throw new Error(N.getSparseFillEmptyRowsNegativeIndexErrorMessage(h,x));if(x>=p)throw new Error(N.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(h,x,p));++d[x],m=m&&x>=f,f=x}let g=!0;for(let h=0;h<p;++h){let x=d[h]===0;l[h]=x,g=g&&!x,d[h]=Math.max(d[h],1),h>0&&(d[h]+=d[h-1])}if(g&&m){let h=r,x=o;for(let b=0;b<i;++b)c[b]=b;return[h,[i,u],x,l,c]}else{let h=d[p-1],x=y.getArrayFromDType(e,h*u),b=y.getArrayFromDType(n,h),w=new Array(p).fill(0);for(let S=0;S<i;++S){let v=r[S*u],$=w[v],D=(v===0?0:d[v-1])+$;w[v]++;for(let A=0;A<u;++A)x[D*u+A]=r[S*u+A];b[D]=o[S],c[S]=D}for(let S=0;S<p;++S)if(w[S]===0){let $=S===0?0:d[S-1];x[$*u+0]=S;for(let D=1;D<u;++D)x[$*u+D]=0;b[$]=a}return[x,[h,u],b,l,c]}}function Fu(r,t,e,o,n){let s=y.sizeFromShape(o),a=t[0],i=n.length,p=[],l=1,c=-1;for(let h=0;h<i;++h){let x=n[h];if(x===-1){if(c!==-1)throw new Error(N.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(c,h));c=h,p.push(1)}else{if(x<0)throw new Error(N.getSparseReshapeNegativeOutputDimErrorMessage(h,x));l*=x,p.push(x)}}if(c!==-1){if(l<=0)throw new Error(N.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let h=Math.trunc(s/l);if(l*h!==s)throw new Error(N.getSparseReshapeInputOutputMultipleErrorMessage(o,p));p[c]=h}if(y.sizeFromShape(p)!==s)throw new Error(N.getSparseReshapeInputOutputMismatchErrorMessage(o,p));let m=o.length,f=[];if(m>0){f[m-1]=1;for(let h=m-2;h>=0;--h)f[h]=f[h+1]*o[h+1]}let d=[];if(i>0){d[i-1]=1;for(let h=i-2;h>=0;--h)d[h]=d[h+1]*p[h+1]}let g=y.getArrayFromDType(e,a*i);for(let h=0;h<a;++h){let x=0;for(let b=0;b<m;++b)x+=r[h*m+b]*f[b];for(let b=0;b<i;++b)g[h*i+b]=Math.trunc(x/d[b]),x%=d[b]}return[g,[a,i],p]}function Gi(r,t,e,o,n,s=!1,a=0){let i=o.length,p=[t[0],r.length/t[0]],l=p[1],u=i>0?n[i-1]+1:0;if(u<0)throw new Error(N.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=u;let f=m.reduce((w,S)=>w*S,1),d=y.getArrayFromDType(e,f);if(i===0)return u>0&&d.fill(a),[d,m];if(u<=0)throw new Error(N.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let g=0,h=1,x=0,b=n[g];for(;;){let w=0;if(h<i){if(w=n[h],b===w){++h;continue}if(b>=w)throw new Error(N.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(b<0||b>=u)throw new Error(N.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(b,u));b>x&&d.fill(a,x*l,b*l);for(let S=g;S<h;++S){let v=o[S];if(v<0||v>=p[0])throw new Error(N.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(S,o[S],p[0]));for(let $=0;$<l;$++)d[b*l+$]+=r[v*l+$]}if(s)for(let S=0;S<l;S++)d[b*l+S]/=h-g;if(g=h,++h,x=b+1,b=w,h>i)break}return x<u&&d.fill(a,x*l,u*l),[d,m]}var CC=we(r=>Math.sqrt(r)),CO=pt(Dn,r=>Math.sqrt(r)),TC={kernelName:Dn,backendName:"cpu",kernelFunc:CO};var Mh=bt(((r,t)=>{let e=r-t;return e*e})),TO=It(An,Mh),wC={kernelName:An,backendName:"cpu",kernelFunc:TO};function _u(r,t,e,o){let n=et(r,t.dtype);for(let s=0;s<n.size;s++){let a=n.indexToLoc(s),i=new Array(a.length);for(let p=0;p<i.length;p++)i[p]=a[p]*e[p]+o[p];n.set(t.get(...i),...a)}return n}var Vh=class{constructor(t,e,o,n,s,a){this.separator=y.encodeString(t),this.nGramWidths=e,this.leftPad=y.encodeString(o),this.rightPad=y.encodeString(n),this.padWidth=s,this.preserveShort=a}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,a){for(let i=0;i<s;++i){let p=this.getPadWidth(a),l=Math.max(0,p-i),c=Math.max(0,p-(s-(i+1))),u=a-(l+c),m=e+(l>0?0:i-p),f=0;f+=l*this.leftPad.length;for(let b=0;b<u;++b)f+=t[m+b].length;f+=c*this.rightPad.length;let d=l+c+u-1;f+=d*this.separator.length,o[n+i]=new Uint8Array(f);let g=o[n+i],h=0,x=b=>b.forEach(w=>g[h++]=w);for(let b=0;b<l;++b)x(this.leftPad),x(this.separator);for(let b=0;b<u-1;++b)x(t[m+b]),x(this.separator);if(u>0){x(t[m+u-1]);for(let b=0;b<c;++b)x(this.separator),x(this.rightPad)}else{for(let b=0;b<c-1;++b)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let p=e[0];if(p!==0)throw new Error(`First split value must be 0, got ${p}`);for(let l=1;l<n;++l){let c=e[l]>=p;if(c=c&&e[l]<=o,!c)throw new Error(`Invalid split value ${e[l]}, must be in [${p}, ${o}]`);p=e[l]}if(p!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${p}`)}let s=n-1,a=y.getArrayFromDType("int32",n);if(o===0||n===0){let p=new Array(o);for(let l=0;l<=s;++l)a[l]=0;return[p,a]}a[0]=0;for(let p=1;p<=s;++p){let l=e[p]-e[p-1],c=0;this.nGramWidths.forEach(u=>{c+=this.getNumNGrams(l,u)}),this.preserveShort&&l>0&&c===0&&(c=1),a[p]=a[p-1]+c}let i=new Array(a[s]);for(let p=0;p<s;++p){let l=e[p],c=a[p];if(this.nGramWidths.forEach(u=>{let m=e[p+1]-e[p],f=this.getNumNGrams(m,u);this.createNGrams(t,l,i,c,f,u),c+=f}),this.preserveShort&&c===a[p]){let u=e[p+1]-e[p];if(u===0)continue;let m=u+2*this.padWidth;this.createNGrams(t,l,i,c,1,m)}}return[i,a]}};function Ou(r,t,e,o,n,s,a,i){return new Vh(e,o,n,s,a,i).compute(r,t)}function wO(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],a=r.indexOf(s);for(;a!==-1;){let i=r.subarray(0,a);(!e||i.length!==0)&&o.push(i),r=r.subarray(a+1),a=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let a=r.subarray(n,s);(!e||a.length!==0)&&o.push(a),n=s+1}}function Pu(r,t,e){let o=r.length,n=[],s=0,a=0,i=new Array(o);for(let m=0;m<o;++m){let f=n.length;wO(r[m],t,e,n);let d=n.length-f;i[m]=d,s+=d,a=Math.max(a,d)}let p=y.getArrayFromDType("int32",s*2),l=new Array(s),c=[o,a],u=0;for(let m=0;m<o;++m)for(let f=0;f<i[m];++f)p[u*2]=m,p[u*2+1]=f,l[u]=n[u],++u;return[p,l,c]}function Lu(r,t){let e=y.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=y.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}var Gh=bt(((r,t)=>r-t)),SO=Bi(((r,t,e,o)=>({real:r-e,imag:t-o}))),Vp=It("Sub",Gh,SO),SC={kernelName:"Sub",backendName:"cpu",kernelFunc:Vp};function Bu(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=et(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),a=new Array(r.rank);for(let p=0;p<a.length;p++)a[p]=s[p]%r.shape[p];let i=r.locToIndex(a);o.values[n]=r.values[i]}return o}var Gp=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function IC(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let i=o-e+1,p=t-e+1,l=Math.log(i),c=.5*Math.exp(2*l/3),u=.5*Math.sqrt(l*c*(i-c)/i)*Math.sign(p-i/2),m=Math.max(e,Math.floor(t-p*c/i+u)),f=Math.min(o,Math.floor(t+(i-p)*c/i+u));IC(r,t,m,f)}let n=r[t],s=e,a=o;for(y.swap(r,e,t),Gp(r[o],n)>0&&y.swap(r,e,o);s<a;){for(y.swap(r,s,a),s++,a--;Gp(r[s],n)<0;)s=s+1;for(;Gp(r[a],n)>0;)a=a-1}Gp(r[e],n)===0?y.swap(r,e,a):(a=a+1,y.swap(r,a,o)),a<=t&&(e=a+1),t<=a&&(o=a-1)}}function Mu(r,t,e,o,n){let s=t[t.length-1],[a,i]=[r.length/s,s],p=y.getTypedArrayFromDType(e,a*o),l=y.getTypedArrayFromDType("int32",a*o);for(let u=0;u<a;u++){let m=u*i,f=r.subarray(m,m+i),d=new Array(f.length);f.forEach((b,w)=>d[w]={value:b,index:w}),o<d.length&&(IC(d,o),d=d.slice(0,o)),n&&d.sort(Gp);let g=u*o,h=p.subarray(g,g+o),x=l.subarray(g,g+o);for(let b=0;b<o;b++)h[b]=d[b].value,x[b]=d[b].index}let c=t.slice();return c[c.length-1]=o,[et(c,e,p),et(c,"int32",l)]}function Vu(r,t,e,o){let n=y.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<n;d++)s[0]*=e[d];s[1]=e[n];for(let d=n+1;d<e.length;d++)s[2]*=e[d];let a={},i=new Int32Array(e[n]),p=new Et(s,o,r),l=[],c=s[0]===1&&s[2]===1;for(let d=0;d<e[n];d++){let g;if(c)g=r[d].toString();else{let h=[];for(let x=0;x<s[0];x++)for(let b=0;b<s[2];b++)h.push(p.get(x,d,b));g=h.join(",")}if(a[g]!==void 0)i[d]=a[g];else{let h=Object.keys(a).length;a[g]=h,i[d]=h,l.push(d)}}let u=s.slice();u[1]=Object.keys(a).length;let m=new Et(u,o);l.forEach((d,g)=>{for(let h=0;h<s[0];h++)for(let x=0;x<s[2];x++)m.set(p.get(h,d,x),h,g,x)});let f=e.slice();return f[n]=u[1],{outputValues:m.values,outputShape:f,indices:i}}Kl("cpu",()=>new Bp,1);var Wh=pt("Elu",r=>r>=0?r:Math.exp(r)-1),NC={kernelName:"Elu",backendName:"cpu",kernelFunc:Wh};function Uh(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;W([n],"leakyRelu");let a=y.sizeFromShape(n.shape),i=e.data.get(n.dataId).values,p=y.getTypedArrayFromDType("float32",a);for(let l=0;l<i.length;l++)p[l]=i[l]<0?s*i[l]:i[l];return e.makeTensorInfo(n.shape,"float32",p)}var vC={kernelName:aa,backendName:"cpu",kernelFunc:Uh};var IO=bt((r,t)=>r<0?t*r:r);function Hh(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;W([o,n],"prelu");let s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,[i,p]=IO(o.shape,n.shape,s,a,"float32");return e.makeTensorInfo(p,"float32",i)}var kC={kernelName:Ta,backendName:"cpu",kernelFunc:Hh};var Kh=pt(wn,r=>Math.max(0,r)),EC={kernelName:wn,backendName:"cpu",kernelFunc:Kh};var qh=pt(Sn,r=>Math.min(Math.max(0,r),6)),$C={kernelName:Sn,backendName:"cpu",kernelFunc:qh};function as(r,t,e,o,n){if(e==="linear")return he({inputs:{x:t},backend:r});if(e==="relu")return Kh({inputs:{x:t},backend:r});if(e==="elu")return Wh({inputs:{x:t},backend:r});if(e==="relu6")return qh({inputs:{x:t},backend:r});if(e==="prelu")return Hh({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return Uh({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return Lh({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}function gt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=y.sizeFromShape(n.shape),i=y.inferFromImplicitShape(s,a),p=y.sizeFromShape(i);y.assert(a===p,()=>`The new shape (${i}) has ${p} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let l=e.data.get(n.dataId);if(l.complexTensorInfos!=null){let c=l.complexTensorInfos.real,u=l.complexTensorInfos.imag;c.shape=i,u.shape=i}return{dataId:n.dataId,shape:i,dtype:n.dtype}}var RC={kernelName:ka,backendName:"cpu",kernelFunc:gt};function Xh(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;W([n,s],"matMul");let p=n.shape.length,l=s.shape.length,c=a?n.shape[p-2]:n.shape[p-1],u=i?s.shape[l-1]:s.shape[l-2],m=a?n.shape[p-1]:n.shape[p-2],f=i?s.shape[l-2]:s.shape[l-1],d=n.shape.slice(0,-2),g=s.shape.slice(0,-2),h=y.sizeFromShape(d),x=y.sizeFromShape(g),w=Er.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);y.assert(c===u,()=>`Error in matMul: inner shapes (${c}) and (${u}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${a} and transposeB=${i} must match.`);let S=a?[h,c,m]:[h,m,c],v=i?[x,f,u]:[x,u,f],$=gt({inputs:{x:n},backend:e,attrs:{shape:S}}),D=gt({inputs:{x:s},backend:e,attrs:{shape:v}}),A=a?$.shape[1]:$.shape[2],F=a?$.shape[2]:$.shape[1],O=i?D.shape[1]:D.shape[2],L=Math.max(h,x),B=e.data.get($.dataId).values,M=e.data.get(D.dataId).values,G=y.computeStrides($.shape),V=y.computeStrides(D.shape),[U,H,z]=a?[G[0],1,G[1]]:[G[0],G[1],1],[K,X,j]=i?[1,V[1],V[0]]:[V[1],1,V[0]],Q=F*O,Y=et([L,F,O],$.dtype),tt=Y.values,Z=e.blockSize;for(let rt=0;rt<L;rt++)for(let at=0;at<F;at+=Z)for(let lt=0;lt<O;lt+=Z)for(let ct=0;ct<A;ct+=Z){let yt=Math.min(at+Z,F),Tt=Math.min(lt+Z,O),At=Math.min(ct+Z,A);for(let Lt=at;Lt<yt;Lt++)for(let zt=lt;zt<Tt;zt++){let Ht=0;for(let Ot=ct;Ot<At;Ot++){let Yt=Math.min(rt,h-1)*U,Jt=Math.min(rt,x-1)*j,Wr=B[Yt+Lt*H+Ot*z],le=M[Ot*K+zt*X+Jt];Ht+=Wr*le}tt[rt*Q+(Lt*O+zt)]+=Ht}}return e.disposeIntermediateTensorInfo($),e.disposeIntermediateTensorInfo(D),e.makeTensorInfo(w,Y.dtype,Y.values)}var DC={kernelName:$s,backendName:"cpu",kernelFunc:Xh};function NO(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:l,activation:c,leakyreluAlpha:u}=o,m,f,d,g=[];m=Xh({inputs:{a:n,b:s},attrs:{transposeA:p,transposeB:l},backend:e}),a&&(f=Br({inputs:{a:m,b:a},backend:e}),g.push(m),m=f),c&&(d=as(e,m,c,i,u),g.push(m),m=d);for(let x of g)e.disposeIntermediateTensorInfo(x);return m}var AC={kernelName:On,backendName:"cpu",kernelFunc:NO};var vO=pt(Uo,r=>Math.acos(r)),FC={kernelName:Uo,backendName:"cpu",kernelFunc:vO};var kO=pt(Ho,r=>Math.acosh(r)),_C={kernelName:Ho,backendName:"cpu",kernelFunc:kO};function EO(r){let{inputs:t,backend:e}=r,o=t;W(t,"addN");let n=o.map(i=>e.data.get(i.dataId).values),s=et(o[0].shape,o[0].dtype),a=s.values;for(let i=0;i<o.length;i++){let p=n[i];for(let l=0;l<a.length;l++)a[l]+=p[l]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var OC={kernelName:Is,backendName:"cpu",kernelFunc:EO};function $O(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;W(n,"all");let i=y.parseAxisParam(s,n.shape),p=i,l=N.getAxesPermutation(p,n.shape.length),c=n;l!=null&&(c=Vt({inputs:{x:n},backend:e,attrs:{perm:l}}),p=N.getInnerMostAxes(p.length,n.shape.length)),N.assertAxesAreInnerMostDims("all",p,c.shape.length);let[u,m]=N.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(u),c.dtype),g=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=g[b];for(let S=0;S<f;++S){let v=g[b+S];w=w&&v}d[x]=w}l!=null&&e.disposeIntermediateTensorInfo(c);let h=e.makeTensorInfo(u,c.dtype,d);if(a){let x=N.expandShapeToKeepDim(u,i),b=gt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var PC={kernelName:"All",backendName:"cpu",kernelFunc:$O};function RO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;W(n,"any");let i=y.parseAxisParam(s,n.shape),p=i,l=N.getAxesPermutation(p,n.shape.length),c=n;l!=null&&(c=Vt({inputs:{x:n},backend:e,attrs:{perm:l}}),p=N.getInnerMostAxes(p.length,n.shape.length)),N.assertAxesAreInnerMostDims("any",p,c.shape.length);let[u,m]=N.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(u),c.dtype),g=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=g[b];for(let S=0;S<f;++S){let v=g[b+S];w=w||v}d[x]=w}l!=null&&e.disposeIntermediateTensorInfo(c);let h=e.makeTensorInfo(u,c.dtype,d);if(a){let x=N.expandShapeToKeepDim(u,i),b=gt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var LC={kernelName:"Any",backendName:"cpu",kernelFunc:RO};function DO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;W(n,"argMax");let a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=Vt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=N.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],N.assertAxesAreInnerMostDims("argMax",a,p.shape.length);let[c,u]=N.computeOutAndReduceShapes(p.shape,a),m=y.sizeFromShape(c),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(u),g=e.data.get(p.dataId).values;for(let h=0;h<f.length;++h){let x=h*d,b=g[x],w=0;for(let S=0;S<d;++S){let v=g[x+S];v>b&&(b=v,w=S)}f[h]=w}return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.makeTensorInfo(c,"int32",f)}var BC={kernelName:Ns,backendName:"cpu",kernelFunc:DO};function AO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;W(n,"argMin");let a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=Vt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=N.getInnerMostAxes(a.length,p.shape.length)),a=[a[0]],N.assertAxesAreInnerMostDims("argMin",a,p.shape.length);let[c,u]=N.computeOutAndReduceShapes(p.shape,a),m=y.sizeFromShape(c),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(u),g=e.data.get(p.dataId).values;for(let h=0;h<f.length;++h){let x=h*d,b=g[x],w=0;for(let S=0;S<d;++S){let v=g[x+S];v<b&&(b=v,w=S)}f[h]=w}return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.makeTensorInfo(c,"int32",f)}var MC={kernelName:vs,backendName:"cpu",kernelFunc:AO};var FO=pt(Ko,r=>Math.asin(r)),VC={kernelName:Ko,backendName:"cpu",kernelFunc:FO};var _O=pt(qo,r=>Math.asinh(r)),GC={kernelName:qo,backendName:"cpu",kernelFunc:_O};var OO=pt(Xo,r=>Math.atan(r)),zC={kernelName:Xo,backendName:"cpu",kernelFunc:OO};var PO=bt((r,t)=>Math.atan2(r,t)),LO=It(Yo,PO),WC={kernelName:Yo,backendName:"cpu",kernelFunc:LO};var BO=pt(jo,r=>Math.atanh(r)),UC={kernelName:jo,backendName:"cpu",kernelFunc:BO};function zi(r,t,e,o,n,s){let a=n.strideHeight,i=n.strideWidth,p=n.dilationHeight,l=n.dilationWidth,c=n.effectiveFilterHeight,u=n.effectiveFilterWidth,m=n.padInfo.top,f=n.padInfo.left,d=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,g=et(n.outShape,e),h=g.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],b=n.outShape[2]*n.outShape[3],w=n.outShape[3];for(let S=0;S<n.batchSize;++S){let v=S*x,$=S*o[0];for(let D=0;D<n.inChannels;++D)for(let A=0;A<n.outHeight;++A){let F=A*a-m,O=Math.max(0,F),L=Math.min(n.inHeight,c+F),B=v+A*b;for(let M=0;M<n.outWidth;++M){let G=M*i-f,V=Math.max(0,G),U=Math.min(n.inWidth,u+G),H=d,z=0,K=0;for(let j=O;j<L;j+=p){let Q=$+j*o[1];for(let Y=V;Y<U;Y+=l){let tt=Q+Y*o[2],Z=r[tt+D];s==="max"&&Z>H?H=Z:s==="avg"&&(z+=Z,K++)}if(isNaN(H))break}let X=B+M*w+D;h[X]=s==="avg"?z/K:H}}}return g}function Gu(r,t,e,o,n=!1,s=!1){let a=et(o.outShape,"int32"),i=o.strideHeight,p=o.strideWidth,l=o.dilationHeight,c=o.dilationWidth,u=o.effectiveFilterHeight,m=o.effectiveFilterWidth,f=o.padInfo.top,d=o.padInfo.left,g=et(t,e,r);for(let h=0;h<o.batchSize;++h)for(let x=0;x<o.inChannels;++x)for(let b=0;b<o.outHeight;++b){let w=b*i-f,S=w;for(;S<0;)S+=l;let v=Math.min(o.inHeight,u+w);for(let $=0;$<o.outWidth;++$){let D=$*p-d,A=D;for(;A<0;)A+=c;let F=Math.min(o.inWidth,m+D),O=Number.NEGATIVE_INFINITY,L=-1;for(let B=S;B<v;B+=l){let M=B-w;for(let G=A;G<F;G+=c){let V=G-D,U=g.get(h,B,G,x);U>O&&(O=U,n?L=s?((h*o.inHeight+B)*o.inWidth+G)*o.inChannels+x:(B*o.inWidth+G)*o.inChannels+x:L=M*m+V)}}a.set(L,h,b,$,x)}}return a}function zu(r,t,e,o,n,s){let a=n.strideDepth,i=n.strideHeight,p=n.strideWidth,l=n.dilationDepth,c=n.dilationHeight,u=n.dilationWidth,m=n.effectiveFilterDepth,f=n.effectiveFilterHeight,d=n.effectiveFilterWidth,g=n.padInfo.front,h=n.padInfo.top,x=n.padInfo.left,b=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,w=et(n.outShape,e),S=w.values,v=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],$=n.outShape[2]*n.outShape[3]*n.outShape[4],D=n.outShape[3]*n.outShape[4],A=n.outShape[4];for(let F=0;F<n.batchSize;++F){let O=F*v,L=F*o[0];for(let B=0;B<n.inChannels;++B)for(let M=0;M<n.outDepth;++M){let G=M*a-g,V=G;for(;V<0;)V+=l;let U=Math.min(n.inDepth,m+G),H=O+M*$;for(let z=0;z<n.outHeight;++z){let K=z*i-h,X=K;for(;X<0;)X+=c;let j=Math.min(n.inHeight,f+K),Q=H+z*D;for(let Y=0;Y<n.outWidth;++Y){let tt=Y*p-x,Z=tt;for(;Z<0;)Z+=u;let rt=Math.min(n.inWidth,d+tt),at=Q+Y*A,lt=b,ct=0,yt=0;for(let At=V;At<U;At+=l){let Lt=L+At*o[1];for(let zt=X;zt<j;zt+=c){let Ht=Lt+zt*o[2];for(let Ot=Z;Ot<rt;Ot+=u){let Yt=Ht+Ot*o[3],Jt=r[Yt+B];if(s==="max"&&Jt>lt?lt=Jt:s==="avg"&&(ct+=Jt,yt++),isNaN(lt))break}if(isNaN(lt))break}if(isNaN(lt))break}let Tt=at+B;S[Tt]=s==="avg"?ct/yt:lt}}}}return w}function HC(r,t){let e=et(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,a=t.dilationDepth,i=t.dilationHeight,p=t.dilationWidth,l=t.effectiveFilterDepth,c=t.effectiveFilterHeight,u=t.effectiveFilterWidth,m=t.padInfo.front,f=t.padInfo.top,d=t.padInfo.left;for(let g=0;g<t.batchSize;++g)for(let h=0;h<t.inChannels;++h)for(let x=0;x<t.outDepth;++x){let b=x*o-m,w=b;for(;w<0;)w+=a;let S=Math.min(t.inDepth,l+b);for(let v=0;v<t.outHeight;++v){let $=v*n-f,D=$;for(;D<0;)D+=i;let A=Math.min(t.inHeight,c+$);for(let F=0;F<t.outWidth;++F){let O=F*s-d,L=O;for(;L<0;)L+=p;let B=Math.min(t.inWidth,u+O),M=Number.NEGATIVE_INFINITY,G=-1;for(let V=w;V<S;V+=a){let U=V-b;for(let H=D;H<A;H+=i){let z=H-$;for(let K=L;K<B;K+=p){let X=K-O,j=r.get(g,V,H,K,h);j>=M&&(M=j,G=U*c*u+z*c+X)}}}e.set(G,g,x,v,F,h)}}}return e}function MO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;W(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=N.computePool2DInfo(n.shape,s,a,l,i,p),u;if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))u=he({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=zi(m,n.shape,n.dtype,f,c,"avg");u=e.makeTensorInfo(c.outShape,n.dtype,d.values)}return u}var KC={kernelName:ks,backendName:"cpu",kernelFunc:MO};function VO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:l}=o;W(n,"avgPool3d");let c=N.computePool3DInfo(n.shape,s,a,1,i,p,l),u=e.data.get(n.dataId).values,m=zu(u,n.shape,n.dtype,y.computeStrides(n.shape),c,"avg");return e.makeTensorInfo(m.shape,"float32",m.values)}var qC={kernelName:Es,backendName:"cpu",kernelFunc:VO};function GO(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:l}=o;W([n,s],"avgPool3DGrad");let c=N.computePool3DInfo(s.shape,a,i,1,p,l),u=c.strideDepth,m=c.strideHeight,f=c.strideWidth,d=c.filterDepth,g=c.filterHeight,h=c.filterWidth,x=c.dilationDepth,b=c.dilationHeight,w=c.dilationWidth,S=c.effectiveFilterDepth,v=c.effectiveFilterHeight,$=c.effectiveFilterWidth,D=S-1-c.padInfo.front,A=$-1-c.padInfo.left,F=v-1-c.padInfo.top,O=et(s.shape,"float32"),L=1/(d*g*h),B=e.bufferSync(n);for(let M=0;M<c.batchSize;++M)for(let G=0;G<c.inChannels;++G)for(let V=0;V<c.inDepth;++V)for(let U=0;U<c.inHeight;++U)for(let H=0;H<c.inWidth;++H){let z=V-D,K=U-F,X=H-A,j=0;for(let Q=0;Q<S;Q+=x){let Y=(z+Q)/u;if(!(Y<0||Y>=c.outDepth||Math.floor(Y)!==Y))for(let tt=0;tt<v;tt+=b){let Z=(K+tt)/m;if(!(Z<0||Z>=c.outHeight||Math.floor(Z)!==Z))for(let rt=0;rt<$;rt+=w){let at=(X+rt)/f;if(at<0||at>=c.outWidth||Math.floor(at)!==at)continue;let lt=B.get(M,Y,Z,at,G);j+=lt}}}O.set(j*L,M,V,U,H,G)}return e.makeTensorInfo(O.shape,O.dtype,O.values)}var XC={kernelName:xl,backendName:"cpu",kernelFunc:GO};function zO(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;W([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:l}=o,c=N.computePool2DInfo(a.shape,i,p,1,l),u=c.strideHeight,m=c.strideWidth,f=c.filterHeight,d=c.filterWidth,g=c.dilationHeight,h=c.dilationWidth,x=c.effectiveFilterHeight,b=c.effectiveFilterWidth,w=b-1-c.padInfo.left,S=x-1-c.padInfo.top,v=et(a.shape,"float32"),$=1/(f*d),D=e.data.get(n.dataId).values,A=et(n.shape,"float32",D);for(let F=0;F<c.batchSize;++F)for(let O=0;O<c.inChannels;++O)for(let L=0;L<c.inHeight;++L)for(let B=0;B<c.inWidth;++B){let M=L-S,G=B-w,V=0;for(let U=0;U<x;U+=g){let H=(M+U)/u;if(!(H<0||H>=c.outHeight||Math.floor(H)!==H))for(let z=0;z<b;z+=h){let K=(G+z)/m;if(K<0||K>=c.outWidth||Math.floor(K)!==K)continue;let X=A.get(F,H,K,O);V+=X}}v.set(V*$,F,L,B,O)}return e.makeTensorInfo(v.shape,v.dtype,v.values)}var jC={kernelName:gl,backendName:"cpu",kernelFunc:zO};function WO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:a,mean:i,variance:p}=t;y.assert(i.shape.length===p.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||i.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(s==null||i.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),W([n,i,p,s,a],"batchNorm");let{varianceEpsilon:l}=o;l==null&&(l=.001);let c=e.data.get(n.dataId).values,u=e.data.get(i.dataId).values,m=e.data.get(p.dataId).values,f=s?e.data.get(s.dataId).values:new Float32Array([1]),d=a?e.data.get(a.dataId).values:new Float32Array([0]),g=new Float32Array(c.length),h=d.length,x=f.length,b=m.length,w=u.length,S=0,v=0,$=0,D=0;for(let A=0;A<c.length;++A)g[A]=d[S++]+(c[A]-u[v++])*f[$++]/Math.sqrt(m[D++]+l),S>=h&&(S=0),v>=w&&(v=0),$>=x&&($=0),D>=b&&(D=0);return e.makeTensorInfo(n.shape,n.dtype,g)}var YC={kernelName:ea,backendName:"cpu",kernelFunc:WO};function UO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;W([n],"batchToSpaceND");let i=s.reduce((x,b)=>x*b),p=N.getReshaped(n.shape,s,i),l=N.getPermuted(p.length,s.length),c=N.getReshapedPermuted(n.shape,s,i),u=N.getSliceBeginCoords(a,s.length),m=N.getSliceSize(c,a,s.length),f=gt({inputs:{x:n},backend:e,attrs:{shape:p}}),d=Vt({inputs:{x:f},backend:e,attrs:{perm:l}}),g=gt({inputs:{x:d},backend:e,attrs:{shape:c}}),h=ir({inputs:{x:g},backend:e,attrs:{begin:u,size:m}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),h}var ZC={kernelName:Rs,backendName:"cpu",kernelFunc:UO};function HO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,l=Mi(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}var QC={kernelName:Ds,backendName:"cpu",kernelFunc:HO};function KO(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=N.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var JC={kernelName:As,backendName:"cpu",kernelFunc:KO};var qO=pt(Qo,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),tT={kernelName:Qo,backendName:"cpu",kernelFunc:qO};var XO=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,a=n.complexTensorInfos.imag,i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values;for(let l=0;l<i.length;l++){let c=i[l],u=p[l];o[l]=Math.hypot(c,u)}return e.makeOutput(o,t.shape,"float32")},eT={kernelName:_s,backendName:"cpu",kernelFunc:XO};function Mr(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var rT={kernelName:sa,backendName:"cpu",kernelFunc:Mr};function _o(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(g=>g.shape);N.assertParamsConsistent(a,s);let i=N.computeOutShape(t.map(g=>g.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(g=>y.sizeFromShape(g.shape)>0);if(p.length===1)return he({inputs:{x:p[0]},backend:e});if(p[0].dtype==="complex64"){let g=p.map(S=>or({inputs:{input:S},backend:e})),h=p.map(S=>Mr({inputs:{input:S},backend:e})),x=_o({inputs:g,backend:e,attrs:{axis:s}}),b=_o({inputs:h,backend:e,attrs:{axis:s}}),w=re({inputs:{real:x,imag:b},backend:e});return g.forEach(S=>e.disposeIntermediateTensorInfo(S)),h.forEach(S=>e.disposeIntermediateTensorInfo(S)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),w}let l=p.map(g=>{let x=[-1,y.sizeFromShape(g.shape.slice(s))];return gt({inputs:{x:g},backend:e,attrs:{shape:x}})}),c=l.map(g=>({vals:e.data.get(g.dataId).values,shape:g.shape}));i=N.computeOutShape(l.map(g=>g.shape),1);let u=l[0].shape[0]===1,m=Iu(c,i,t[0].dtype,u),f=N.computeOutShape(p.map(g=>g.shape),s),d=e.makeTensorInfo(f,t[0].dtype,m);return l.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}var oT={kernelName:Os,backendName:"cpu",kernelFunc:_o};function jh(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:l,dimRoundingMode:c}=o;W([n,s],"conv2d");let u=N.convertConv2DDataFormat(p),m=N.computeConv2DInfo(n.shape,s.shape,a,l,i,c,!1,u),f=m.filterHeight,d=m.filterWidth,g=m.dilationHeight,h=m.dilationWidth,x=m.padInfo.left,b=m.padInfo.top,w=m.dataFormat==="channelsLast",S=new Et(m.outShape,n.dtype),v=y.computeStrides(n.shape),$=y.computeStrides(s.shape),D=v[0],A=w?v[1]:v[2],F=w?v[2]:1,O=w?1:v[1],L=S.strides[0],B=w?S.strides[1]:S.strides[2],M=w?S.strides[2]:1,G=w?1:S.strides[1],V=e.data.get(n.dataId).values,U=e.data.get(s.dataId).values,H=S.values;for(let z=0;z<m.batchSize;++z){let K=z*D,X=z*L;for(let j=0;j<m.outHeight;++j){let Q=X+j*B,Y=j*m.strideHeight-b;for(let tt=0;tt<f;++tt){let Z=Y+tt*g;if(Z<0||Z>=m.inHeight)continue;let rt=tt*$[0],at=K+Z*A;for(let lt=0;lt<m.outWidth;++lt){let ct=Q+lt*M,yt=lt*m.strideWidth-x;for(let Tt=0;Tt<d;++Tt){let At=yt+Tt*h;if(At<0||At>=m.inWidth)continue;let Lt=rt+Tt*$[1],zt=at+At*F,Ht=Lt;for(let Ot=0;Ot<m.inChannels;++Ot){let Yt=V[zt+Ot*O];for(let Jt=0;Jt<m.outChannels;++Jt)H[ct+Jt*G]+=Yt*U[Ht+Jt];Ht+=m.outChannels}}}}}}return e.makeTensorInfo(S.shape,S.dtype,H)}var nT={kernelName:Ps,backendName:"cpu",kernelFunc:jh};function jO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:l,filterShape:c}=o;W([n,s],"conv2dBackpropFilter");let u=N.convertConv2DDataFormat(p),m=N.computeConv2DInfo(n.shape,c,a,1,i,l,!1,u),{strideHeight:f,strideWidth:d,filterHeight:g,filterWidth:h}=m,x=m.dataFormat==="channelsLast",b=new Et(m.filterShape,"float32"),w=m.padInfo.left,S=m.padInfo.top,v=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,D=new Et(n.shape,n.dtype,v),A=new Et(s.shape,s.dtype,$);for(let F=0;F<g;++F){let O=Math.max(0,Math.ceil((S-F)/f)),L=Math.min(m.outHeight,(m.inHeight+S-F)/f);for(let B=0;B<h;++B){let M=Math.max(0,Math.ceil((w-B)/d)),G=Math.min(m.outWidth,(m.inWidth+w-B)/d);for(let V=0;V<m.inChannels;++V)for(let U=0;U<m.outChannels;++U){let H=0;for(let z=0;z<m.batchSize;++z)for(let K=O;K<L;++K){let X=F+K*f-S;for(let j=M;j<G;++j){let Q=B+j*d-w;x?H+=D.get(z,X,Q,V)*A.get(z,K,j,U):H+=D.get(z,V,X,Q)*A.get(z,U,K,j)}}b.set(H,F,B,V,U)}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var sT={kernelName:Ls,backendName:"cpu",kernelFunc:jO};function YO(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:l,dimRoundingMode:c}=o;W([n,s],"conv2dBackpropInput");let u=y.computeStrides(s.shape),m=y.computeStrides(n.shape),f=N.convertConv2DDataFormat(l),d=N.computeConv2DInfo(a,s.shape,i,1,p,c,!1,f),g=new Et(d.inShape,"float32"),h=g.values,x=e.data.get(n.dataId).values,b=e.data.get(s.dataId).values,[w,S,v]=u,{batchSize:$,filterHeight:D,filterWidth:A,inChannels:F,inHeight:O,inWidth:L,outChannels:B,outHeight:M,outWidth:G,strideHeight:V,strideWidth:U}=d;f=d.dataFormat;let H=D-1-d.padInfo.top,z=A-1-d.padInfo.left,K=f==="channelsLast",X=g.strides[0],j=K?g.strides[1]:g.strides[2],Q=K?g.strides[2]:1,Y=K?1:g.strides[1],tt=m[0],Z=K?m[1]:m[2],rt=K?m[2]:1,at=K?1:m[1];for(let lt=0;lt<$;++lt)for(let ct=0;ct<F;++ct)for(let yt=0;yt<O;++yt){let Tt=yt-H,At=Math.max(0,Math.ceil(Tt/V)),Lt=Math.min(M,(D+Tt)/V);for(let zt=0;zt<L;++zt){let Ht=zt-z,Ot=Math.max(0,Math.ceil(Ht/U)),Yt=Math.min(G,(A+Ht)/U),Jt=0;for(let le=At;le<Lt;++le){let po=le*V-Tt;for(let Ve=Ot;Ve<Yt;++Ve){let Vo=Ve*U-Ht,ur=tt*lt+Z*le+rt*Ve,Ur=w*(D-1-po)+S*(A-1-Vo)+v*ct;for(let lo=0;lo<B;++lo){let co=x[ur+at*lo],uo=b[Ur+lo];Jt+=co*uo}}}let Wr=X*lt+j*yt+Q*zt+Y*ct;h[Wr]=Jt}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var aT={kernelName:Bs,backendName:"cpu",kernelFunc:YO};function ZO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o;W([n,s],"conv3d");let l=N.computeConv3DInfo(n.shape,s.shape,a,p,i),{filterDepth:c,filterHeight:u,filterWidth:m,dilationDepth:f,dilationHeight:d,dilationWidth:g,padInfo:h}=l,x=h.front,b=h.left,w=h.top,S=new Et(l.outShape,n.dtype),v=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,D=S.values,A=y.computeStrides(n.shape),F=y.computeStrides(s.shape);for(let O=0;O<l.batchSize;++O){let L=O*A[0],B=O*S.strides[0];for(let M=0;M<l.outDepth;++M){let G=B+M*S.strides[1],V=M*l.strideDepth-x;for(let U=0;U<c;++U){let H=V+U*f;if(H<0||H>=l.inDepth)continue;let z=U*F[0],K=L+H*A[1];for(let X=0;X<l.outHeight;++X){let j=G+X*S.strides[2],Q=X*l.strideHeight-w;for(let Y=0;Y<u;++Y){let tt=Q+Y*d;if(tt<0||tt>=l.inHeight)continue;let Z=z+Y*F[1],rt=K+tt*A[2];for(let at=0;at<l.outWidth;++at){let lt=j+at*l.outChannels,ct=at*l.strideWidth-b;for(let yt=0;yt<m;++yt){let Tt=ct+yt*g;if(Tt<0||Tt>=l.inWidth)continue;let At=Z+yt*F[2],Lt=rt+Tt*l.inChannels,zt=At;for(let Ht=0;Ht<l.inChannels;++Ht){let Ot=v[Lt+Ht];for(let Yt=0;Yt<l.outChannels;++Yt)D[lt+Yt]+=Ot*$[zt+Yt];zt+=l.outChannels}}}}}}}}return e.makeTensorInfo(S.shape,S.dtype,S.values)}var iT={kernelName:Ms,backendName:"cpu",kernelFunc:ZO};function QO(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o;W([n,s],"conv3dBackpropFilterV2");let l=y.computeStrides(n.shape),c=y.computeStrides(s.shape),u=N.computeConv3DInfo(n.shape,p,a,1,i),m=u.strideDepth,f=u.strideHeight,d=u.strideWidth,g=u.filterDepth,h=u.filterHeight,x=u.filterWidth,b=new Et(u.filterShape,"float32"),w=b.values,[S,v,$,D]=b.strides,A=e.data.get(s.dataId).values,[F,O,L,B]=c,M=e.data.get(n.dataId).values,[G,V,U,H]=l,z=u.padInfo.front,K=u.padInfo.left,X=u.padInfo.top;for(let j=0;j<g;++j){let Q=Math.max(0,Math.ceil((z-j)/m)),Y=Math.min(u.outDepth,(u.inDepth+z-j)/m),tt=j*S;for(let Z=0;Z<h;++Z){let rt=Math.max(0,Math.ceil((X-Z)/f)),at=Math.min(u.outHeight,(u.inHeight+X-Z)/f),lt=Z*v+tt;for(let ct=0;ct<x;++ct){let yt=Math.max(0,Math.ceil((K-ct)/d)),Tt=Math.min(u.outWidth,(u.inWidth+K-ct)/d),At=ct*$+lt;for(let Lt=0;Lt<u.inChannels;++Lt){let zt=Lt*D+At;for(let Ht=0;Ht<u.outChannels;++Ht){let Ot=0;for(let Yt=0;Yt<u.batchSize;++Yt){let Jt=Yt*G,Wr=Yt*F;for(let le=Q;le<Y;++le){let Ve=(j+le*m-z)*V+Jt,Vo=le*O+Wr;for(let ur=rt;ur<at;++ur){let lo=(Z+ur*f-X)*U+Ve,co=ur*L+Vo;for(let uo=yt;uo<Tt;++uo){let ed=(ct+uo*d-K)*H+lo,rd=uo*B+co;Ot+=M[ed+Lt]*A[rd+Ht]}}}}w[zt+Ht]=Ot}}}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var pT={kernelName:yl,backendName:"cpu",kernelFunc:QO};function JO(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o;W([n],"conv3dBackpropInputV2");let l=y.computeStrides(n.shape),c=y.computeStrides(s.shape),u=N.computeConv3DInfo(p,s.shape,i,1,a),m=new Et(u.inShape,"float32"),f=m.values,[d,g,h,x]=m.strides,b=e.data.get(n.dataId).values,[w,S,v,$]=l,D=e.data.get(s.dataId).values,[A,F,O,L]=c,{batchSize:B,filterDepth:M,filterHeight:G,filterWidth:V,inChannels:U,inDepth:H,inHeight:z,inWidth:K,outChannels:X,outDepth:j,outHeight:Q,outWidth:Y,strideDepth:tt,strideHeight:Z,strideWidth:rt}=u,at=M-1-u.padInfo.front,lt=G-1-u.padInfo.top,ct=V-1-u.padInfo.left;for(let yt=0;yt<B;++yt)for(let Tt=0;Tt<U;++Tt)for(let At=0;At<H;++At){let Lt=At-at,zt=Math.max(0,Math.ceil(Lt/tt)),Ht=Math.min(j,(M+Lt)/tt);for(let Ot=0;Ot<z;++Ot){let Yt=Ot-lt,Jt=Math.max(0,Math.ceil(Yt/Z)),Wr=Math.min(Q,(G+Yt)/Z);for(let le=0;le<K;++le){let po=le-ct,Ve=Math.max(0,Math.ceil(po/rt)),Vo=Math.min(Y,(V+po)/rt),ur=0;for(let Ur=zt;Ur<Ht;++Ur){let lo=Ur*tt-Lt;for(let co=Jt;co<Wr;++co){let uo=co*Z-Yt;for(let cp=Ve;cp<Vo;++cp){let ed=cp*rt-po,rd=w*yt+S*Ur+v*co+$*cp,hE=A*(M-1-lo)+F*(G-1-uo)+O*(V-1-ed)+L*Tt;for(let ul=0;ul<X;++ul){let gE=b[rd+ul],xE=D[hE+ul];ur+=gE*xE}}}}f[d*yt+g*At+h*Ot+x*le+Tt]=ur}}}return e.makeTensorInfo(m.shape,m.dtype,m.values)}var lT={kernelName:Vs,backendName:"cpu",kernelFunc:JO};var tP=pt("Cos",r=>Math.cos(r)),cT={kernelName:"Cos",backendName:"cpu",kernelFunc:tP};var eP=pt(Jo,r=>Math.cosh(r)),uT={kernelName:Jo,backendName:"cpu",kernelFunc:eP};function rP(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:l}=o,[c,u,m,f]=n.shape,d=s.shape[0],[g,h]=i,x=et([d,g,h,f],"float32"),b=e.data.get(s.dataId).values,w=e.data.get(a.dataId).values,S=e.data.get(n.dataId).values,v=y.computeStrides(n.shape),$=y.computeStrides(x.shape);for(let D=0;D<d;D++){let A=D*4,F=b[A],O=b[A+1],L=b[A+2],B=b[A+3],M=w[D];if(M>=c)continue;let G=g>1?(L-F)*(u-1)/(g-1):0,V=h>1?(B-O)*(m-1)/(h-1):0;for(let U=0;U<g;U++){let H=g>1?F*(u-1)+U*G:.5*(F+L)*(u-1);if(H<0||H>u-1){for(let z=0;z<h;z++)for(let K=0;K<f;K++){let X=K+z*$[2]+U*$[1]+D*$[0];x.values[X]=l}continue}if(p==="bilinear"){let z=Math.floor(H),K=Math.ceil(H),X=H-z;for(let j=0;j<h;j++){let Q=h>1?O*(m-1)+j*V:.5*(O+B)*(m-1);if(Q<0||Q>m-1){for(let rt=0;rt<f;rt++){let at=rt+j*$[2]+U*$[1]+D*$[0];x.values[at]=l}continue}let Y=Math.floor(Q),tt=Math.ceil(Q),Z=Q-Y;for(let rt=0;rt<f;rt++){let at=rt+Y*v[2]+z*v[1]+M*v[0],lt=S[at];at=rt+tt*v[2]+z*v[1]+M*v[0];let ct=S[at];at=rt+Y*v[2]+K*v[1]+M*v[0];let yt=S[at];at=rt+tt*v[2]+K*v[1]+M*v[0];let Tt=S[at],At=lt+(ct-lt)*Z,Lt=yt+(Tt-yt)*Z;at=rt+j*$[2]+U*$[1]+D*$[0],x.values[at]=At+(Lt-At)*X}}}else for(let z=0;z<h;++z){let K=h>1?O*(m-1)+z*V:.5*(O+B)*(m-1);if(K<0||K>m-1){for(let Q=0;Q<f;Q++){let Y=Q+z*$[2]+U*$[1]+D*$[0];x.values[Y]=l}continue}let X=Math.round(K),j=Math.round(H);for(let Q=0;Q<f;Q++){let Y=Q+X*v[2]+j*v[1]+M*v[0],tt=Q+z*$[2]+U*$[1]+D*$[0];x.values[tt]=S[Y]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var mT={kernelName:Ws,backendName:"cpu",kernelFunc:rP};function oP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;W(n,"cumprod");let p=N.getAxesPermutation([s],n.shape.length),l=n;p!=null&&(l=Vt({inputs:{x:n},backend:e,attrs:{perm:p}}));let c=N.getInnerMostAxes(1,n.shape.length)[0];if(c!==l.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${c}`);let u=Zt(l.dtype,"int32"),m=y.makeOnesTypedArray(y.sizeFromShape(l.shape),u),f=e.data.get(l.dataId).values,d=l.shape[l.shape.length-1],g=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let w=g(x,b);if(b===0)m[w]=a?1:f[w];else{let S=g(x,b-1);m[w]=a?f[S]*m[S]:f[w]*m[S]}}let h=e.makeTensorInfo(l.shape,u,m);if(p!=null){let x=N.getUndoAxesPermutation(p),b=Vt({inputs:{x:h},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(l),b}return h}var fT={kernelName:Gs,backendName:"cpu",kernelFunc:oP};function nP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;W(n,"cumsum");let p=N.getAxesPermutation([s],n.shape.length),l=n;p!=null&&(l=Vt({inputs:{x:n},backend:e,attrs:{perm:p}}));let c=N.getInnerMostAxes(1,n.shape.length)[0];if(c!==l.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${l.shape.length-1} but got axis=${c}`);let u=Zt(l.dtype,"int32"),m=y.makeZerosTypedArray(y.sizeFromShape(l.shape),u),f=e.data.get(l.dataId).values,d=l.shape[l.shape.length-1],g=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let w=g(x,b);if(b===0)m[w]=a?0:f[w];else{let S=g(x,b-1);m[w]=a?f[S]+m[S]:f[w]+m[S]}}let h=e.makeTensorInfo(l.shape,u,m);if(p!=null){let x=N.getUndoAxesPermutation(p),b=Vt({inputs:{x:h},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(l),b}return h}var dT={kernelName:zs,backendName:"cpu",kernelFunc:nP};function sP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=Mi(p,l,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}else if(n.shape.length===2){let p=e.bufferSync(n),l=e.bufferSync(s),c=Su(p,l,a,i);return e.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var hT={kernelName:Us,backendName:"cpu",kernelFunc:sP};function aP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o;y.assert(a==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${a}`);let i=n.shape[0],p=n.shape[1],l=n.shape[2],c=n.shape[3],u=p*s,m=l*s,f=c/(s*s),d=e.data.get(n.dataId).values,g=new Float32Array(i*u*m*f),h=0;for(let x=0;x<i;++x)for(let b=0;b<u;++b){let w=Math.floor(b/s),S=b%s;for(let v=0;v<m;++v){let $=Math.floor(v/s),D=v%s,A=(S*s+D)*f;for(let F=0;F<f;++F){let L=F+A+c*($+l*(w+p*x));g[h++]=d[L]}}}return e.makeTensorInfo([i,u,m,f],n.dtype,g)}var gT={kernelName:Hs,backendName:"cpu",kernelFunc:aP};function Yh(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:l}=o;W([n,s],"depthwiseConv2DNative");let c=y.computeStrides(n.shape),u=y.computeStrides(s.shape),m=p;m==null&&(m=[1,1]),y.assert(N.eitherStridesOrDilationsAreOne(a,m),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${m}'`);let f=N.computeConv2DInfo(n.shape,s.shape,a,m,i,l,!0),{filterHeight:d,filterWidth:g,dilationHeight:h,dilationWidth:x,padInfo:b}=f,w=b.left,S=b.top,v=f.outChannels/f.inChannels,$=new Et(f.outShape,n.dtype),D=e.data.get(n.dataId).values,A=e.data.get(s.dataId).values,F=$.values;for(let O=0;O<f.batchSize;++O){let L=O*c[0],B=O*$.strides[0];for(let M=0;M<f.outHeight;++M){let G=B+M*$.strides[1],V=M*f.strideHeight-S;for(let U=0;U<d;++U){let H=V+U*h;if(H<0||H>=f.inHeight)continue;let z=U*u[0],K=L+H*c[1];for(let X=0;X<f.outWidth;++X){let j=G+X*$.strides[2],Q=X*f.strideWidth-w;for(let Y=0;Y<g;++Y){let tt=Q+Y*x;if(tt<0||tt>=f.inWidth)continue;let Z=z+Y*u[1],rt=K+tt*f.inChannels,at=j,lt=Z;for(let ct=0;ct<f.inChannels;++ct){let yt=D[rt+ct];for(let Tt=0;Tt<v;++Tt)F[at+Tt]+=yt*A[lt+Tt];at+=v,lt+=v}}}}}}return e.makeTensorInfo($.shape,$.dtype,$.values)}var xT={kernelName:Ks,backendName:"cpu",kernelFunc:Yh};function iP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,filterShape:c}=o;W([n,s],"depthwiseConv2dNativeBackpropFilter");let u=N.computeConv2DInfo(n.shape,c,a,i,p,l,!0),{strideHeight:m,strideWidth:f,filterHeight:d,filterWidth:g}=u,h=new Et(u.filterShape,"float32"),x=u.padInfo.left,b=u.padInfo.top,w=u.outChannels/u.inChannels,S=e.data.get(n.dataId).values,v=new Et(n.shape,n.dtype,S),$=e.data.get(s.dataId).values,D=new Et(s.shape,s.dtype,$);for(let A=0;A<d;++A){let F=Math.max(0,Math.ceil((b-A)/m)),O=Math.min(u.outHeight,(u.inHeight+b-A)/m);for(let L=0;L<g;++L){let B=Math.max(0,Math.ceil((x-L)/f)),M=Math.min(u.outWidth,(u.inWidth+x-L)/f);for(let G=0;G<u.outChannels;++G){let V=Math.trunc(G/w),U=G%w,H=0;for(let z=0;z<u.batchSize;++z)for(let K=F;K<O;++K){let X=A+K*m-b;for(let j=B;j<M;++j){let Q=L+j*f-x;H+=v.get(z,X,Q,V)*D.get(z,K,j,G)}}h.set(H,A,L,V,U)}}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var yT={kernelName:qs,backendName:"cpu",kernelFunc:iP};function pP(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,inputShape:c}=o;W([n,s],"depthwiseConv2DNativeBackpropInput");let u=y.computeStrides(n.shape),m=y.computeStrides(s.shape),f=N.computeConv2DInfo(c,s.shape,a,i,p,l,!0),d=new Et(f.inShape,"float32"),g=d.values,[h,x,b]=d.strides,w=e.data.get(n.dataId).values,[S,v,$]=u,D=e.data.get(s.dataId).values,[A,F,O]=m,{batchSize:L,filterHeight:B,filterWidth:M,inChannels:G,inHeight:V,inWidth:U,outChannels:H,outHeight:z,outWidth:K,strideHeight:X,strideWidth:j}=f,Q=B-1-f.padInfo.top,Y=M-1-f.padInfo.left,tt=H/G;for(let Z=0;Z<L;++Z)for(let rt=0;rt<G;++rt)for(let at=0;at<V;++at){let lt=at-Q,ct=Math.max(0,Math.ceil(lt/X)),yt=Math.min(z,(B+lt)/X);for(let Tt=0;Tt<U;++Tt){let At=Tt-Y,Lt=Math.max(0,Math.ceil(At/j)),zt=Math.min(K,(M+At)/j),Ht=0;for(let Ot=ct;Ot<yt;++Ot){let Yt=Ot*X-lt;for(let Jt=Lt;Jt<zt;++Jt){let Wr=Jt*j-At,le=S*Z+v*Ot+$*Jt,po=A*(B-1-Yt)+F*(M-1-Wr)+O*rt;for(let Ve=0;Ve<tt;++Ve){let Vo=rt*tt+Ve,ur=w[le+Vo],Ur=D[po+Ve];Ht+=ur*Ur}}}g[h*Z+x*at+b*Tt+rt]=Ht}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var bT={kernelName:Xs,backendName:"cpu",kernelFunc:pP};function lP(r){let{inputs:t,backend:e}=r,{x:o}=t,n=y.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,a=et([n,n],o.dtype),i=a.values;for(let l=0;l<s.length;l++)i[l*n+l]=s[l];let p=[...o.shape,...o.shape];return e.makeTensorInfo(p,a.dtype,a.values)}var CT={kernelName:js,backendName:"cpu",kernelFunc:lP};var TT={kernelName:Ys,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:a,dilations:i}=e,p=t,l=p.data.get(o.dataId).values,c=o.shape.length,u=p.data.get(n.dataId).values,m=n.shape.length,{batchSize:f,inHeight:d,inWidth:g,inChannels:h,outHeight:x,outWidth:b,padInfo:w,strideHeight:S,strideWidth:v,filterHeight:$,filterWidth:D,dilationHeight:A,dilationWidth:F,outShape:O}=N.computeDilation2DInfo(o.shape,n.shape,s,a,"NHWC",i),L=y.sizeFromShape(O),B=O.length,M=y.getArrayFromDType(o.dtype,L);for(let V=0;V<f;++V)for(let U=0;U<x;++U){let H=U*S-w.top;for(let z=0;z<b;++z){let K=z*v-w.left;for(let X=0;X<h;++X){let j=Number.MIN_SAFE_INTEGER;for(let Y=0;Y<$;++Y){let tt=H+Y*A;if(tt>=0&&tt<d)for(let Z=0;Z<D;++Z){let rt=K+Z*F;if(rt>=0&&rt<g){let at=y.locToIndex([V,tt,rt,X],c,y.computeStrides(o.shape)),lt=y.locToIndex([Y,Z,X],m,y.computeStrides(n.shape)),ct=l[at]+u[lt];ct>j&&(j=ct)}}}let Q=y.locToIndex([V,U,z,X],B,y.computeStrides(O));M[Q]=j}}}return{dataId:p.write(y.toTypedArray(M,o.dtype),O,o.dtype),shape:O,dtype:o.dtype}}};var wT={kernelName:dd,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,l=t,c=y.toNestedArray(o.shape,l.data.get(o.dataId).values),u=y.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:g,outHeight:h,outWidth:x,padInfo:b,strideHeight:w,strideWidth:S,filterHeight:v,filterWidth:$,dilationHeight:D,dilationWidth:A,outShape:F}=N.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);y.assert(s.rank===F.length,()=>`Error in ${dd}, dy must have the same rank as output ${F.length}, but got ${s.rank}`);let O=y.toNestedArray(F,l.data.get(s.dataId).values),L=y.makeZerosNestedTypedArray(n.shape,n.dtype);for(let M=0;M<m;++M)for(let G=0;G<h;++G){let V=G*w-b.top;for(let U=0;U<x;++U){let H=U*S-b.left;for(let z=0;z<g;++z){let K=Number.MIN_SAFE_INTEGER,X=0,j=0;for(let Q=0;Q<v;++Q){let Y=V+Q*D;if(Y>=0&&Y<f)for(let tt=0;tt<$;++tt){let Z=H+tt*A;if(Z>=0&&Z<d){let rt=c[M][Y][Z][z]+u[Q][tt][z];rt>K&&(K=rt,X=Q,j=tt)}}}L[X][j][z]+=O[M][G][U][z]}}}return{dataId:l.write(y.toTypedArray(L,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var ST={kernelName:fd,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:p}=e,l=t,c=y.toNestedArray(o.shape,l.data.get(o.dataId).values),u=y.toNestedArray(n.shape,l.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:g,outHeight:h,outWidth:x,padInfo:b,strideHeight:w,strideWidth:S,filterHeight:v,filterWidth:$,dilationHeight:D,dilationWidth:A,outShape:F}=N.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",p);y.assert(s.rank===F.length,()=>`Error in ${fd}, dy must have the same rank as output ${F.length}, but got ${s.rank}`);let O=y.toNestedArray(F,l.data.get(s.dataId).values),L=y.makeZerosNestedTypedArray(o.shape,o.dtype);for(let M=0;M<m;++M)for(let G=0;G<h;++G){let V=G*w-b.top;for(let U=0;U<x;++U){let H=U*S-b.left;for(let z=0;z<g;++z){let K=Number.MIN_SAFE_INTEGER,X=V<0?0:V,j=H<0?0:H;for(let Q=0;Q<v;++Q){let Y=V+Q*D;if(Y>=0&&Y<f)for(let tt=0;tt<$;++tt){let Z=H+tt*A;if(Z>=0&&Z<d){let rt=c[M][Y][Z][z]+u[Q][tt][z];rt>K&&(K=rt,X=Y,j=Z)}}}L[M][X][j][z]+=O[M][G][U][z]}}}return{dataId:l.write(y.toTypedArray(L,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function oo(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;W(n,"sum");let i;n.dtype==="bool"?i=nr({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):i=he({inputs:{x:n},backend:e});let p=i.shape.length,l=y.parseAxisParam(s,i.shape),c=N.getAxesPermutation(l,p),u=l,m=i;c!=null&&(m=Vt({inputs:{x:i},backend:e,attrs:{perm:c}}),u=N.getInnerMostAxes(u.length,p)),N.assertAxesAreInnerMostDims("sum",u,m.shape.length);let[f,d]=N.computeOutAndReduceShapes(m.shape,u),g=N.upcastType(m.dtype,"int32"),h=Li(e,f,g),x=y.sizeFromShape(d),b=e.data.get(h.dataId).values,w=e.data.get(m.dataId).values;for(let S=0;S<b.length;++S){let v=S*x,$=0;for(let D=0;D<x;++D)$+=w[v+D];b[S]=$}if(a){let S=N.expandShapeToKeepDim(h.shape,l),v=h;h=gt({inputs:{x:h},backend:e,attrs:{shape:S}}),e.disposeIntermediateTensorInfo(v)}return e.disposeIntermediateTensorInfo(i),c!=null&&e.disposeIntermediateTensorInfo(m),h}var IT={kernelName:"Sum",backendName:"cpu",kernelFunc:oo};function cP(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=N.decodeEinsumEquation(n,s.length);N.checkEinsumDimSizes(a.length,p,s);let{path:l,steps:c}=N.getEinsumComputePath(i,p),u=c.length,m=null,f=a.length,d=[];for(let g=0;g<u;++g){for(let h of c[g]){let{permutationIndices:x,expandDims:b}=N.getEinsumPermutation(f,p[h]),w;N.isIdentityPermutation(x)?w=s[h]:(w=Vt({inputs:{x:s[h]},backend:e,attrs:{perm:x}}),d.push(w));let S=w.shape.slice();for(let v=0;v<b.length;++v)S.splice(b[v],0,1);y.arraysEqual(w.shape,S)||(w=gt({inputs:{x:w},backend:e,attrs:{shape:S}}),d.push(w)),m===null?m=w:(m=ss({inputs:{a:w,b:m},backend:e}),d.push(m))}g<u-1&&(l[g]>=0&&(m=oo({inputs:{x:m},backend:e,attrs:{axis:l[g]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var NT={kernelName:Zs,backendName:"cpu",kernelFunc:cP};function uP(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;W([o,n],"eluGrad");let s=new Float32Array(y.sizeFromShape(n.shape)),a=e.data.get(n.dataId).values,i=e.data.get(o.dataId).values;for(let p=0;p<a.length;++p){let l=a[p];l>=1?s[p]=i[p]:s[p]=i[p]*(l+1)}return e.makeTensorInfo(n.shape,"float32",s)}var vT={kernelName:bl,backendName:"cpu",kernelFunc:uP};var mP=N.ERF_P,fP=N.ERF_A1,dP=N.ERF_A2,hP=N.ERF_A3,gP=N.ERF_A4,xP=N.ERF_A5,yP=pt("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+mP*e);return t*(1-((((xP*o+gP)*o+hP)*o+dP)*o+fP)*o*Math.exp(-e*e))}),kT={kernelName:"Erf",backendName:"cpu",kernelFunc:yP};function Wi(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,a=n.shape.length,i=n.shape.slice(),p=s;return s<0&&(y.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+s+1),i.splice(p,0,1),gt({inputs:{x:n},backend:e,attrs:{shape:i}})}var ET={kernelName:Qs,backendName:"cpu",kernelFunc:Wi};var bP=bt((r,t)=>r/t),zp=It(tn,bP),Wp={kernelName:tn,backendName:"cpu",kernelFunc:zp};function Wu(r,t,e){let o=r.shape,n=o[0],s=o[1],a=e.data.get(r.dataId),i=a.complexTensorInfos.real,p=a.complexTensorInfos.imag,l=[n,s],c=y.sizeFromShape(l),u=y.getTypedArrayFromDType("float32",c),m=y.getTypedArrayFromDType("float32",c);for(let h=0;h<n;h++){let x=ir({inputs:{x:i},backend:e,attrs:{begin:[h,0],size:[1,s]}}),b=ir({inputs:{x:p},backend:e,attrs:{begin:[h,0],size:[1,s]}}),w=re({inputs:{real:x,imag:b},backend:e}),{real:S,imag:v}=CP(w,t,e),$=N.mergeRealAndImagArrays(S,v);for(let D=0;D<s;D++){let A=N.getComplexWithIndex($,D);u[h*s+D]=A.real,m[h*s+D]=A.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),e.disposeIntermediateTensorInfo(w)}let f=e.makeTensorInfo(l,"float32",u),d=e.makeTensorInfo(l,"float32",m),g=re({inputs:{real:f,imag:d},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),g}function CP(r,t,e){let o=y.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,a=e.data.get(n.complexTensorInfos.imag.dataId).values;if(TP(o)){let i=Zh(s,a,o,t,e),p=[r.shape[0],r.shape[1]];if(t){let l=e.makeTensorInfo(p,"float32",i.real),c=e.makeTensorInfo(p,"float32",i.imag),u=e.makeTensorInfo([],"float32",y.createScalarValue(o,"float32")),m=he({inputs:{x:u},backend:e}),f=Wp.kernelFunc({inputs:{a:l,b:u},backend:e}),d=Wp.kernelFunc({inputs:{a:c,b:m},backend:e}),g=e.data.get(f.dataId).values,h=e.data.get(d.dataId).values;return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),{real:g,imag:h}}return i}else{let i=N.mergeRealAndImagArrays(s,a),p=wP(i,o,t);return N.splitRealAndImagArrays(p)}}function TP(r){return(r&r-1)===0}function Zh(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=N.mergeRealAndImagArrays(r,t),a=e/2,i=N.complexWithEvenIndex(s),p=i.real,l=i.imag,c=[p.length],u=n.makeTensorInfo(c,"float32",p),m=n.makeTensorInfo(c,"float32",l),f=re({inputs:{real:u,imag:m},backend:n}),d=N.complexWithOddIndex(s),g=d.real,h=d.imag,x=[g.length],b=n.makeTensorInfo(x,"float32",g),w=n.makeTensorInfo(x,"float32",h),S=re({inputs:{real:b,imag:w},backend:n}),v=Zh(p,l,a,o,n),$=v.real,D=v.imag,A=[$.length],F=n.makeTensorInfo(A,"float32",$),O=n.makeTensorInfo(A,"float32",D),L=re({inputs:{real:F,imag:O},backend:n}),B=Zh(g,h,a,o,n),M=B.real,G=B.imag,V=[M.length],U=n.makeTensorInfo(V,"float32",M),H=n.makeTensorInfo(V,"float32",G),z=re({inputs:{real:U,imag:H},backend:n}),K=N.exponents(e,o),X=[K.real.length],j=n.makeTensorInfo(X,"float32",K.real),Q=n.makeTensorInfo(X,"float32",K.imag),Y=re({inputs:{real:j,imag:Q},backend:n}),tt=ss({inputs:{a:Y,b:z},backend:n}),Z=Br({inputs:{a:L,b:tt},backend:n}),rt=Vp({inputs:{a:L,b:tt},backend:n}),at=or({inputs:{input:Z},backend:n}),lt=or({inputs:{input:rt},backend:n}),ct=Mr({inputs:{input:Z},backend:n}),yt=Mr({inputs:{input:rt},backend:n}),Tt=_o({inputs:[at,lt],backend:n,attrs:{axis:0}}),At=_o({inputs:[ct,yt],backend:n,attrs:{axis:0}}),Lt=n.data.get(Tt.dataId).values,zt=n.data.get(At.dataId).values;return n.disposeIntermediateTensorInfo(u),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(b),n.disposeIntermediateTensorInfo(w),n.disposeIntermediateTensorInfo(S),n.disposeIntermediateTensorInfo(F),n.disposeIntermediateTensorInfo(O),n.disposeIntermediateTensorInfo(L),n.disposeIntermediateTensorInfo(U),n.disposeIntermediateTensorInfo(H),n.disposeIntermediateTensorInfo(z),n.disposeIntermediateTensorInfo(j),n.disposeIntermediateTensorInfo(Q),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(tt),n.disposeIntermediateTensorInfo(Z),n.disposeIntermediateTensorInfo(rt),n.disposeIntermediateTensorInfo(at),n.disposeIntermediateTensorInfo(ct),n.disposeIntermediateTensorInfo(lt),n.disposeIntermediateTensorInfo(yt),n.disposeIntermediateTensorInfo(Tt),n.disposeIntermediateTensorInfo(At),{real:Lt,imag:zt}}function wP(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,a=0;for(let i=0;i<t;i++){let p=N.exponent(n*i,t,e),l=N.getComplexWithIndex(r,i);s+=l.real*p.real-l.imag*p.imag,a+=l.real*p.imag+l.imag*p.real}e&&(s/=t,a/=t),N.assignToTypedArray(o,s,a,n)}return o}function SP(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=gt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=Wu(i,!1,e),l=gt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),l}var $T={kernelName:"FFT",backendName:"cpu",kernelFunc:SP};function Up(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,a=s||y.inferDtype(n),i=y.getArrayFromDType(a,y.sizeFromShape(o));return IP(i,n,a),t.makeTensorInfo(o,a,i)}var RT={kernelName:Js,backendName:"cpu",kernelFunc:Up};function IP(r,t,e){r.fill(t)}var DT={kernelName:ta,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[a,i,p,l]=o.shape,c=n.data.get(o.dataId).values;for(let m=0;m<a;m++){let f=m*p*i*l;for(let d=0;d<i;d++){let g=d*(p*l);for(let h=0;h<p;h++){let x=h*l;for(let b=0;b<l;b++){let w=Math.round(p-h-1),S=f+g+x+b,v=c[S];if(w>=0&&w<p){let $=w*l,D=f+g+$+b;v=c[D]}s[S]=v}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var NP=bt((r,t)=>Math.floor(r/t)),vP=It(nn,NP,null,"int32"),AT={kernelName:nn,backendName:"cpu",kernelFunc:vP};function kP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=jh({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m}});if(a){let h=g;if(c==="NCHW"&&a.shape.length===1&&a.shape[0]!==1){let x=gt({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});g=Br({inputs:{a:g,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else g=Br({inputs:{a:g,b:a},backend:e});e.disposeIntermediateTensorInfo(h)}if(f){let h=g;if(c==="NCHW"&&f==="prelu"&&i.shape.length===1&&i.shape[0]!==1){let x=gt({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});g=as(e,g,f,x,d),e.disposeIntermediateTensorInfo(x)}else g=as(e,g,f,i,d);e.disposeIntermediateTensorInfo(h)}return g}var FT={kernelName:Pn,backendName:"cpu",kernelFunc:kP};function EP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=Yh({inputs:{x:n,filter:s},backend:e,attrs:{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m}});if(a){let h=g;g=Br({inputs:{a:g,b:a},backend:e}),e.disposeIntermediateTensorInfo(h)}if(f){let h=g;g=as(e,g,f,i,d),e.disposeIntermediateTensorInfo(h)}return g}var _T={kernelName:Ln,backendName:"cpu",kernelFunc:EP};function $P(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=y.sizeFromShape(o.shape),a=n.shape,i=a[a.length-1],[p,l,c,u]=N.prepareAndValidate(o,n);if(l===0)return e.makeTensorInfo(p,o.dtype,[]);let m=e.data.get(n.dataId).values,f=e.bufferSync(o),d=Nu(m,f,o.dtype,l,i,c,u,o.shape,s);return e.makeTensorInfo(p,o.dtype,d.values)}var OT={kernelName:oa,backendName:"cpu",kernelFunc:$P};function RP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o;W([n,s],"gatherV2");let p=y.parseAxisParam(a,n.shape)[0],l=e.data.get(s.dataId).values,c=n.shape[p];for(let S=0;S<l.length;++S){let v=l[S];y.assert(v<=c-1&&v>=0,()=>`GatherV2: the index value ${v} is not in [0, ${c-1}]`)}let u=i;i==null&&(u=0);let m=y.sizeFromShape(s.shape),f=N.segment_util.collectGatherOpShapeInfo(n,s,p,u),d=gt({inputs:{x:n},backend:e,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),g=gt({inputs:{x:s},backend:e,attrs:{shape:[f.batchSize,m/f.batchSize]}}),h=[f.batchSize,f.outerSize,m/f.batchSize,f.sliceSize],x=e.bufferSync(g),b=e.bufferSync(d),w=vu(b,x,h);return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),e.makeTensorInfo(f.outputShape,w.dtype,w.values)}var PT={kernelName:ra,backendName:"cpu",kernelFunc:RP};function DP(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=gt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),p=Wu(i,!0,e),l=gt({inputs:{x:p},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(p),l}var LT={kernelName:na,backendName:"cpu",kernelFunc:DP};var AP=pt(pn,r=>Number.isFinite(r)?1:0,"bool"),BT={kernelName:pn,backendName:"cpu",kernelFunc:AP};var FP=pt(ln,r=>Math.abs(r)===1/0?1:0,"bool"),MT={kernelName:ln,backendName:"cpu",kernelFunc:FP};var _P=pt(cn,r=>Number.isNaN(r)?1:0,"bool"),VT={kernelName:cn,backendName:"cpu",kernelFunc:_P};function OP(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=ku(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var GT={kernelName:ia,backendName:"cpu",kernelFunc:OP};var PP=pt(fn,r=>Math.log1p(r)),zT={kernelName:fn,backendName:"cpu",kernelFunc:PP};var LP=bt((r,t)=>r&&t),BP=It(dn,LP,null,"bool"),WT={kernelName:dn,backendName:"cpu",kernelFunc:BP};var MP=pt(hn,r=>r?0:1,"bool"),UT={kernelName:hn,backendName:"cpu",kernelFunc:MP};var VP=bt((r,t)=>r||t),GP=It(gn,VP,null,"bool"),HT={kernelName:gn,backendName:"cpu",kernelFunc:GP};function zP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o;W(n,"LRN");let l=n.shape[3],c=l-1,u=e.data.get(n.dataId).values,m=y.sizeFromShape(n.shape),f=new Float32Array(m);function d(g){let h=g%l,x=g-h+Math.max(0,h-s),b=g-h+Math.min(h+s,c),w=0;for(;x<=b;x++){let S=u[x];w+=S*S}return w}for(let g=0;g<m;g++){let h=d(g),x=u[g]*Math.pow(a+i*h,-p);f[g]=x}return e.makeTensorInfo(n.shape,n.dtype,f)}var KT={kernelName:"LRN",backendName:"cpu",kernelFunc:zP};function WP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:l,beta:c}=o;W(a,"LRNGrad");let u=y.sizeFromShape(a.shape),m=a.shape[3],f=e.data.get(a.dataId).values,d=e.data.get(n.dataId).values,g=e.data.get(s.dataId).values,h=new Float32Array(u),x=u;for(let b=0;b<x;b++){let w=b%m,S=b-w+Math.max(0,w-i),v=b-w+Math.min(m,w+i+1),$=0;for(let D=S;D<v;D++)$+=Math.pow(d[D],2);$=l*$+p;for(let D=S;D<v;D++){let A=-2*l*c*d[D]*g[b]/$;b===D&&(A+=Math.pow($,-c)),A*=f[b],h[D]+=A}}return e.makeTensorInfo(a.shape,n.dtype,h)}var qT={kernelName:Cl,backendName:"cpu",kernelFunc:WP};function Qh(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=e,p=n.shape,l=p.length,c=y.parseAxisParam(s,p),u=c,m=N.getAxesPermutation(u,l),f=i.data.get(n.dataId).values;if(m!=null){let S=new Array(l);for(let v=0;v<S.length;v++)S[v]=p[m[v]];f=Vi(f,p,n.dtype,m,S),u=N.getInnerMostAxes(u.length,l),p=S}W(n,"max"),N.assertAxesAreInnerMostDims("max",u,l);let[d,g]=N.computeOutAndReduceShapes(p,u),h=y.sizeFromShape(g),x=Eu(f,h,d,n.dtype),b=i.write(x,d,n.dtype),w=d;return a&&(w=N.expandShapeToKeepDim(d,c)),{dataId:b,shape:w,dtype:n.dtype}}var XT={kernelName:"Max",backendName:"cpu",kernelFunc:Qh};function UP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;W(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=N.computePool2DInfo(n.shape,s,a,l,i,p),u;if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))u=he({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=zi(m,n.shape,n.dtype,f,c,"max");u=e.makeTensorInfo(c.outShape,n.dtype,d.values)}return u}var jT={kernelName:pa,backendName:"cpu",kernelFunc:UP};function HP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:l}=o;W(n,"maxPool3d");let c=N.computePool3DInfo(n.shape,s,a,1,i,p,l),u=e.data.get(n.dataId).values,m=zu(u,n.shape,n.dtype,y.computeStrides(n.shape),c,"max");return e.makeTensorInfo(m.shape,"float32",m.values)}var YT={kernelName:la,backendName:"cpu",kernelFunc:HP};function KP(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:p,dimRoundingMode:l}=o;W([n,s],"maxPool3DGrad");let c=N.computePool3DInfo(s.shape,a,i,1,p,l),u=e.bufferSync(s),m=HC(u,c),f=c.strideDepth,d=c.strideHeight,g=c.strideWidth,h=c.dilationDepth,x=c.dilationHeight,b=c.dilationWidth,w=c.effectiveFilterDepth,S=c.effectiveFilterHeight,v=c.effectiveFilterWidth,$=w-1-c.padInfo.front,D=v-1-c.padInfo.left,A=S-1-c.padInfo.top,F=et(s.shape,"float32"),O=e.bufferSync(n);for(let L=0;L<c.batchSize;++L)for(let B=0;B<c.inChannels;++B)for(let M=0;M<c.inDepth;++M)for(let G=0;G<c.inHeight;++G)for(let V=0;V<c.inWidth;++V){let U=M-$,H=G-A,z=V-D,K=0;for(let X=0;X<w;X+=h){let j=(U+X)/f;if(!(j<0||j>=c.outDepth||Math.floor(j)!==j))for(let Q=0;Q<S;Q+=x){let Y=(H+Q)/d;if(!(Y<0||Y>=c.outHeight||Math.floor(Y)!==Y))for(let tt=0;tt<v;tt+=b){let Z=(z+tt)/g;if(Z<0||Z>=c.outWidth||Math.floor(Z)!==Z)continue;let rt=w*S*v-1-m.get(L,j,Y,Z,B),at=X*S*v+Q*v+tt,lt=rt===at?1:0;if(lt===0)continue;let ct=O.get(L,j,Y,Z,B);K+=ct*lt}}}F.set(K,L,M,G,V,B)}return e.makeTensorInfo(F.shape,F.dtype,F.values)}var ZT={kernelName:wl,backendName:"cpu",kernelFunc:KP};function qP(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;W([s,a],"maxPoolGrad");let{filterSize:p,strides:l,pad:c,dimRoundingMode:u}=o,m=N.computePool2DInfo(i.shape,p,l,1,c,u),f=e.data.get(i.dataId).values,d=et(m.outShape,i.dtype,Gu(f,i.shape,i.dtype,m).values),g=m.strideHeight,h=m.strideWidth,x=m.dilationHeight,b=m.dilationWidth,w=m.effectiveFilterHeight,S=m.effectiveFilterWidth,v=S-1-m.padInfo.left,$=w-1-m.padInfo.top,D=et(i.shape,"float32"),A=e.data.get(n.dataId).values,F=et(n.shape,"float32",A);for(let O=0;O<m.batchSize;++O)for(let L=0;L<m.inChannels;++L)for(let B=0;B<m.inHeight;++B)for(let M=0;M<m.inWidth;++M){let G=B-$,V=M-v,U=0;for(let H=0;H<w;H+=x){let z=(G+H)/g;if(!(z<0||z>=m.outHeight||Math.floor(z)!==z))for(let K=0;K<S;K+=b){let X=(V+K)/h;if(X<0||X>=m.outWidth||Math.floor(X)!==X)continue;let j=w*S-1-d.get(O,z,X,L),Q=H*S+K,Y=j===Q?1:0;if(Y===0)continue;let tt=F.get(O,z,X,L);U+=tt*Y}}D.set(U,O,B,M,L)}return e.makeTensorInfo(D.shape,D.dtype,D.values)}var QT={kernelName:Tl,backendName:"cpu",kernelFunc:qP};function JT(r,t,e,o,n){let s=y.computeStrides(t),a=zi(r,t,e,s,n,"max"),i=Gu(r,t,e,n,!0,o);return[a.values,i.values]}var tw={kernelName:ca,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;W(o,"MaxPoolWithArgmax");let l=p.data.get(o.dataId).values,c=N.computePool2DInfo(o.shape,n,s,[1,1],a),[u,m]=JT(l,o.shape,o.dtype,i,c),f=p.write(u,c.outShape,o.dtype),d=p.write(m,c.outShape,o.dtype);return[{dataId:f,shape:c.outShape,dtype:o.dtype},{dataId:d,shape:c.outShape,dtype:"int32"}]}};function XP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=y.parseAxisParam(s,n.shape),l=N.computeOutAndReduceShapes(n.shape,i)[1],c=y.sizeFromShape(l),u=[],m=e.makeTensorInfo([],"float32",new Float32Array([c]));u.push(m);let f=nr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});u.push(f);let d=zp({inputs:{a:f,b:m},backend:e});u.push(d);let g=oo({inputs:{x:d},backend:e,attrs:{axis:s,keepDims:a}});return u.forEach(h=>e.disposeIntermediateTensorInfo(h)),g}var ew={kernelName:ua,backendName:"cpu",kernelFunc:XP};function jP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;W(n,"min");let i=y.parseAxisParam(s,n.shape),p=i,l=N.getAxesPermutation(p,n.shape.length),c=n;l!=null&&(c=Vt({inputs:{x:n},backend:e,attrs:{perm:l}}),p=N.getInnerMostAxes(p.length,n.shape.length)),N.assertAxesAreInnerMostDims("min",p,c.shape.length);let[u,m]=N.computeOutAndReduceShapes(c.shape,p),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(u),c.dtype),g=e.data.get(c.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,w=g[b];for(let S=0;S<f;++S){let v=g[b+S];(Number.isNaN(v)||v<w)&&(w=v)}d[x]=w}l!=null&&e.disposeIntermediateTensorInfo(c);let h=e.makeTensorInfo(u,c.dtype,d);if(a){let x=N.expandShapeToKeepDim(u,i),b=gt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var rw={kernelName:"Min",backendName:"cpu",kernelFunc:jP};function YP(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:a}=o;W(n,"mirrorPad");let i=s.map((w,S)=>w[0]+n.shape[S]+w[1]),p=s.map(w=>w[0]),l=s.map((w,S)=>w[0]+n.shape[S]),c=a==="reflect"?0:1,u=e.data.get(n.dataId).values,m=n.shape.length,f=y.computeStrides(n.shape),d=y.sizeFromShape(i),g=i.length,h=y.computeStrides(i),x=y.getTypedArrayFromDType(n.dtype,d);for(let w=0;w<d;w++){let S=y.indexToLoc(w,g,h);for(let $=0;$<g;$++)S[$]<p[$]?S[$]=p[$]*2-S[$]-c:S[$]>=l[$]&&(S[$]=(l[$]-1)*2-S[$]+c);S=S.map(($,D)=>$-p[D]);let v=y.locToIndex(S,m,f);x[w]=u[v]}return{dataId:e.write(x,i,n.dtype),shape:i,dtype:n.dtype}}var ow={kernelName:ma,backendName:"cpu",kernelFunc:YP};var ZP=bt(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),QP=It("Mod",ZP),nw={kernelName:"Mod",backendName:"cpu",kernelFunc:QP};var aw=od(ih());function Jh(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=n.shape.length,i=s;if(i===-1&&(i=a-1),i!==a-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${a} and dim was ${i}`);let p=y.parseAxisParam([i],n.shape),l=Qh({inputs:{x:n},backend:e,attrs:{reductionIndices:p,keepDims:!1}}),c=N.expandShapeToKeepDim(l.shape,p),u=gt({inputs:{x:l},backend:e,attrs:{shape:c}}),m=Vp({inputs:{a:n,b:u},backend:e}),f=wh({inputs:{x:m},backend:e}),d=oo({inputs:{x:f},backend:e,attrs:{axis:p,keepDims:!1}}),g=gt({inputs:{x:d},backend:e,attrs:{shape:c}}),h=zp({inputs:{a:f,b:g},backend:e});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),h}var sw={kernelName:La,backendName:"cpu",kernelFunc:Jh};function JP(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o;W(n,"multinomial");let p=i?n:Jh({inputs:{logits:n},backend:e,attrs:{dim:-1}}),l=p.shape[0],c=p.shape[1],u=e.data.get(p.dataId).values,m=[l,s],f=y.makeZerosTypedArray(y.sizeFromShape(m),"int32");for(let d=0;d<l;++d){let g=d*c,h=new Float32Array(c-1);h[0]=u[g];for(let w=1;w<h.length;++w)h[w]=h[w-1]+u[g+w];let x=aw.alea(a.toString()),b=d*s;for(let w=0;w<s;++w){let S=x();f[b+w]=h.length;for(let v=0;v<h.length;v++)if(S<h[v]){f[b+w]=v;break}}}return i||e.disposeIntermediateTensorInfo(p),e.makeTensorInfo(m,"int32",f)}var iw={kernelName:fa,backendName:"cpu",kernelFunc:JP};var tL=de.nonMaxSuppressionV3Impl;function eL(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o;W(n,"NonMaxSuppression");let l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,{selectedIndices:u}=tL(l,c,a,i,p);return e.makeTensorInfo([u.length],"int32",new Int32Array(u))}var pw={kernelName:da,backendName:"cpu",kernelFunc:eL};var rL=de.nonMaxSuppressionV4Impl;function oL(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:l}=o;W(n,"NonMaxSuppressionPadded");let c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,{selectedIndices:m,validOutputs:f}=rL(c,u,a,i,p,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var lw={kernelName:ha,backendName:"cpu",kernelFunc:oL};var nL=de.nonMaxSuppressionV5Impl;function sL(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:l}=o;W(n,"NonMaxSuppressionWithScore");let c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,m=a,f=i,d=p,g=l,{selectedIndices:h,selectedScores:x}=nL(c,u,m,f,d,g);return[e.makeTensorInfo([h.length],"int32",new Int32Array(h)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var cw={kernelName:ga,backendName:"cpu",kernelFunc:sL};function aL(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o;W(n,"oneHot");let l=y.sizeFromShape(n.shape),c=new Float32Array(l*a);c.fill(p);let u=e.data.get(n.dataId).values;for(let m=0;m<l;++m)u[m]>=0&&u[m]<a&&(c[m*a+u[m]]=i);return e.makeTensorInfo([...n.shape,a],s,c)}var uw={kernelName:ya,backendName:"cpu",kernelFunc:aL};function Hp(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=or({inputs:{input:o},backend:e}),s=Hp({inputs:{x:n},backend:e}),a=Mr({inputs:{input:o},backend:e}),i=Hp({inputs:{x:a},backend:e}),p=re({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return Up({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var mw={kernelName:Qa,backendName:"cpu",kernelFunc:Hp};function fw(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=or({inputs:{input:o},backend:e}),s=fw({inputs:{x:n},backend:e}),a=Mr({inputs:{input:o},backend:e}),i=Hp({inputs:{x:a},backend:e}),p=re({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return Up({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var dw={kernelName:xa,backendName:"cpu",kernelFunc:fw};function tg(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Wi({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{y.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let u=Wi({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(u),u}),l=_o({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),l}var hw={kernelName:ba,backendName:"cpu",kernelFunc:tg};function iL(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;W(n,"pad");let i=s.map((b,w)=>b[0]+n.shape[w]+b[1]),p=s.map(b=>b[0]),l=e.data.get(n.dataId).values,c=y.sizeFromShape(n.shape),u=n.shape.length,m=y.computeStrides(n.shape),f=y.sizeFromShape(i),d=i.length,g=y.computeStrides(i),h=y.getTypedArrayFromDType(n.dtype,f);a!==0&&h.fill(a);for(let b=0;b<c;b++){let S=y.indexToLoc(b,u,m).map(($,D)=>$+p[D]),v=y.locToIndex(S,d,g);h[v]=l[b]}return{dataId:e.write(h,i,n.dtype),shape:i,dtype:n.dtype}}var Uu={kernelName:Ca,backendName:"cpu",kernelFunc:iL};var pL=bt((r,t)=>Math.pow(r,t)),lL=It("Pow",pL),gw={kernelName:"Pow",backendName:"cpu",kernelFunc:lL};function cL(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(x=>e.data.get(x.dataId).values),l=n.map(x=>x.shape),c=e.data.get(s.dataId).values,u=e.data.get(a.dataId).values,[m,f,d]=$u(p,l,c,s.shape,s.dtype,u,a.shape,i),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),h=e.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var xw={kernelName:Sa,backendName:"cpu",kernelFunc:cL};function uL(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=e.data.get(a.dataId).values,m=i.map(h=>e.data.get(h.dataId).values),f=i.map(h=>h.shape),[d,g]=Ru(l,n.shape,c,s.shape,s.dtype,u,a.shape,m,f,p);return e.makeTensorInfo(d,s.dtype,g)}var yw={kernelName:Ia,backendName:"cpu",kernelFunc:uL};function mL(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:a}=e,i=Du(o,n,a,s);return t.makeTensorInfo([i.length],s,i)}var bw={kernelName:Na,backendName:"cpu",kernelFunc:mL};var fL=pt(Tn,r=>1/r),Cw={kernelName:Tn,backendName:"cpu",kernelFunc:fL};function dL(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;W(n,"resizeBilinear");let p=y.computeStrides(n.shape),[l,c]=i,[u,m,f,d]=n.shape,g=e.data.get(n.dataId).values,h=new Float32Array(y.sizeFromShape([u,l,c,d])),x=[s&&l>1?m-1:m,s&&c>1?f-1:f],b=[s&&l>1?l-1:l,s&&c>1?c-1:c],w=0,S=x[0]/b[0],v=x[1]/b[1];for(let $=0;$<u;$++)for(let D=0;D<l;D++){let A;a?A=S*(D+.5)-.5:A=S*D;let F=Math.max(0,Math.floor(A)),O=A-F,L=Math.min(m-1,Math.ceil(A)),B=$*p[0]+F*p[1],M=$*p[0]+L*p[1];for(let G=0;G<c;G++){let V;a?V=v*(G+.5)-.5:V=v*G;let U=Math.max(0,Math.floor(V)),H=V-U,z=Math.min(f-1,Math.ceil(V)),K=B+U*p[2],X=M+U*p[2],j=B+z*p[2],Q=M+z*p[2];for(let Y=0;Y<d;Y++){let tt=g[K+Y],Z=g[X+Y],rt=g[j+Y],at=g[Q+Y],lt=tt+(rt-tt)*H,ct=Z+(at-Z)*H,yt=lt+(ct-lt)*O;h[w++]=yt}}}return e.makeTensorInfo([u,l,c,d],"float32",h)}var Tw={kernelName:$a,backendName:"cpu",kernelFunc:dL};function hL(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;W([s,n],"resizeBilinearGrad");let i=y.computeStrides(n.shape),[p,l,c,u]=n.shape,[,m,f]=s.shape,d=new Float32Array(p*l*c*u),g=[a&&m>1?l-1:l,a&&f>1?c-1:c],h=[a&&m>1?m-1:m,a&&f>1?f-1:f],x=g[0]/h[0],b=g[1]/h[1],w=e.data.get(s.dataId).values,S=0;for(let v=0;v<p;v++){let $=v*i[0];for(let D=0;D<m;D++){let A=D*x,F=Math.floor(A),O=Math.min(Math.ceil(A),l-1),L=$+F*i[1],B=$+O*i[1],M=A-F,G=1-M;for(let V=0;V<f;V++){let U=V*b,H=Math.floor(U),z=Math.min(Math.ceil(U),c-1),K=U-H,X=1-K,j=L+H*i[2],Q=L+z*i[2],Y=B+H*i[2],tt=B+z*i[2],Z=G*X,rt=G*K,at=M*X,lt=M*K;for(let ct=0;ct<u;ct++){let yt=w[S++];d[j+ct]+=yt*Z,d[Q+ct]+=yt*rt,d[Y+ct]+=yt*at,d[tt+ct]+=yt*lt}}}}return e.makeTensorInfo([p,c,l,u],"float32",d)}var ww={kernelName:Il,backendName:"cpu",kernelFunc:hL};function gL(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;W(n,"resizeNearestNeighbor");let p=y.computeStrides(n.shape),[l,c]=i,[u,m,f,d]=n.shape,g=e.data.get(n.dataId).values,h=new Float32Array(u*l*c*d),x=[s&&l>1?m-1:m,s&&c>1?f-1:f],b=[s&&l>1?l-1:l,s&&c>1?c-1:c],w=x[0]/b[0],S=x[1]/b[1],v=0;for(let $=0;$<u;$++){let D=$*p[0];for(let A=0;A<l;A++){let F=a?w*(A+.5):w*A,O=Math.min(m-1,s?Math.round(F):Math.floor(F));a&&(O=Math.max(0,O));let L=D+O*p[1];for(let B=0;B<c;B++){let M=a?S*(B+.5):S*B,G=Math.min(f-1,s?Math.round(M):Math.floor(M));a&&(G=Math.max(0,G));let V=L+G*p[2];for(let U=0;U<d;U++){let H=g[V+U];h[v++]=H}}}}return e.makeTensorInfo([u,l,c,d],n.dtype,h)}var Sw={kernelName:Ea,backendName:"cpu",kernelFunc:gL};function xL(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;W([s,n],"resizeNearestNeighborGrad");let i=y.computeStrides(n.shape),p=y.computeStrides(s.shape),[l,c,u,m]=n.shape,[,f,d]=s.shape,g=new Float32Array(l*c*u*m),h=e.data.get(s.dataId).values,x=[a&&f>1?c-1:c,a&&d>1?u-1:u],b=[a&&f>1?f-1:f,a&&d>1?d-1:d],w=x[0]/b[0],S=x[1]/b[1],v=1/w,$=1/S,D=Math.ceil(v)*2+2,A=Math.ceil($)*2+2;for(let F=0;F<l;F++){let O=F*i[0];for(let L=0;L<c;L++){let B=O+L*i[1],M=Math.floor(L*v),G=Math.floor(M-D/2);for(let V=0;V<u;V++){let U=B+V*i[2],H=Math.floor(V*$),z=Math.floor(H-A/2);for(let K=0;K<m;K++){let X=0;for(let j=0;j<D;j++){let Q=j+G;if(Q<0||Q>=f)continue;let Y=O+Q*p[1],tt=Q*w,Z=Math.min(c-1,a?Math.round(tt):Math.floor(tt));if(L===Z)for(let rt=0;rt<A;rt++){let at=rt+z;if(at<0||at>=d)continue;let lt=Y+at*p[2],ct=at*S,yt=Math.min(u-1,a?Math.round(ct):Math.floor(ct));V===yt&&(X+=h[lt+K])}}g[U+K]=X}}}}return e.makeTensorInfo(n.shape,n.dtype,g)}var Iw={kernelName:Sl,backendName:"cpu",kernelFunc:xL};function yL(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;W(n,"reverse");let a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return he({inputs:{x:n},backend:e});let p=new Et(n.shape,n.dtype),l=e.bufferSync(n);for(let c=0;c<p.size;c++){let u=p.indexToLoc(c),m=u.slice();i.forEach(f=>m[f]=n.shape[f]-1-m[f]),p.set(l.get(...m),...u)}return e.makeTensorInfo(p.shape,p.dtype,p.values)}var Nw={kernelName:Ra,backendName:"cpu",kernelFunc:yL};var vw={kernelName:Ja,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[l,c,u,m]=o.shape,[f,d]=N.getImageCenter(a,c,u),g=255,h=Math.sin(n),x=Math.cos(n),b=i.data.get(o.dataId).values;for(let S=0;S<l;S++){let v=S*u*c*m;for(let $=0;$<c;$++){let D=$*(u*m);for(let A=0;A<u;A++){let F=A*m;for(let O=0;O<m;O++){let L=[l,$,A,O],B=L[2],M=L[1],G=(B-f)*x-(M-d)*h,V=(B-f)*h+(M-d)*x;G=Math.round(G+f),V=Math.round(V+d);let U=s;if(typeof s!="number"&&(O===3?U=g:U=s[O]),G>=0&&G<u&&V>=0&&V<c){let z=V*(u*m),K=G*m,X=v+z+K+O;U=b[X]}let H=v+D+F+O;p[H]=U}}}}return{dataId:i.write(p,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var bL=pt(In,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),kw={kernelName:In,backendName:"cpu",kernelFunc:bL};function CL(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:l,strides:c,outputSize:u}=N.calculateShapes(s,n,a),m=!0,f=e.bufferSync(n),d=e.bufferSync(s),g=ro(f,d,a,u,l,p,i,c,0,m);return e.makeTensorInfo(a,g.dtype,g.values)}var Ew={kernelName:Da,backendName:"cpu",kernelFunc:CL};function TL(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function wL(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function $w(r,t,e,o,n,s){let a=y.getArrayFromDType("int32",e*n);for(let i=0;i<e;++i){let p=r.slice(i*o,(i+1)*o),l=i*n;for(let c=0;c<n;++c)a[l+c]=s==="left"?TL(p,t[c+l]):wL(p,t[c+l])}return a}function SL(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,l=$w(i,p,n.shape[0],n.shape[1],s.shape[1],a);return e.makeTensorInfo(s.shape,"int32",l)}var Rw={kernelName:Aa,backendName:"cpu",kernelFunc:SL};function IL(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;W([o,n,s],"select");let a=o.shape.length,i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=Zt(n.dtype,s.dtype),u=y.makeZerosTypedArray(y.sizeFromShape(n.shape),c),m=0,f=a===0||a>1||n.shape.length===1?1:y.sizeFromShape(n.shape.slice(1));for(let d=0;d<i.length;d++)for(let g=0;g<f;g++)i[d]===1?u[m++]=p[d]:u[m++]=l[d];return e.makeTensorInfo(n.shape,c,u)}var Dw={kernelName:Fa,backendName:"cpu",kernelFunc:IL};var NL=N.SELU_SCALEALPHA,vL=N.SELU_SCALE,kL=pt(vn,r=>r>=0?vL*r:NL*(Math.exp(r)-1)),Aw={kernelName:vn,backendName:"cpu",kernelFunc:kL};var EL=pt(En,r=>r<0?-1:r>0?1:0),Fw={kernelName:En,backendName:"cpu",kernelFunc:EL};var $L=pt("Sin",r=>Math.sin(r)),_w={kernelName:"Sin",backendName:"cpu",kernelFunc:$L};var RL=pt(kn,r=>Math.sinh(r)),Ow={kernelName:kn,backendName:"cpu",kernelFunc:RL};var DL=11920928955078125e-23,Pw=Math.log(DL)+2,AL=pt(Rn,r=>{let t=r>-Pw,e=r<Pw,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),Lw={kernelName:Rn,backendName:"cpu",kernelFunc:AL};function FL(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;W([n],"spaceToBatchND");let i=y.sizeFromShape(s),p=[[0,0]];p.push(...a);for(let $=1+s.length;$<n.shape.length;++$)p.push([0,0]);let l=Uu.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),c=N.getReshaped(l.shape,s,i,!1),u=N.getPermuted(c.length,s.length,!1),m=N.getReshapedPermuted(l.shape,s,i,!1),g=gt({inputs:{x:l},backend:e,attrs:{shape:c}}),b=Vt({inputs:{x:g},backend:e,attrs:{perm:u}}),v=gt({inputs:{x:b},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(b),v}var Bw={kernelName:Oa,backendName:"cpu",kernelFunc:FL};function _L(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.data.get(o.dataId).values,p=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=e.data.get(a.dataId).values[0],[u,m,f,d,g]=Au(i,o.shape,o.dtype,p,n.dtype,l,c);return[e.makeTensorInfo(m,o.dtype,u),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var Mw={kernelName:Ba,backendName:"cpu",kernelFunc:_L};function OL(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.data.get(n.dataId).values),i=e.data.get(o.dataId).values,p=Array.from(e.data.get(s.dataId).values),[l,c,u]=Fu(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(c,o.dtype,l),e.makeTensorInfo([u.length],s.dtype,new Int32Array(u))]}var Vw={kernelName:Ma,backendName:"cpu",kernelFunc:OL};function PL(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[l,c]=Gi(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(c,o.dtype,l)}var Gw={kernelName:Va,backendName:"cpu",kernelFunc:PL};function LL(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,[l,c]=Gi(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(c,o.dtype,l)}var zw={kernelName:Ga,backendName:"cpu",kernelFunc:LL};function BL(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:l,sliceSize:c,strides:u,outputSize:m}=N.calculateShapes(s,n,i),f=!1,d=e.bufferSync(n),g;switch(s.dtype){case"bool":{let h=e.bufferSync(s),x=!!e.data.get(a.dataId).values[0];g=ro(d,h,i,m,c,l,p,u,x,f);break}case"float32":{let h=e.bufferSync(s),x=e.data.get(a.dataId).values[0];g=ro(d,h,i,m,c,l,p,u,x,f);break}case"int32":{let h=e.bufferSync(s),x=e.data.get(a.dataId).values[0];g=ro(d,h,i,m,c,l,p,u,x,f);break}case"string":{let h=e.bufferSync(s),x=y.decodeString(e.data.get(a.dataId).values[0]);g=ro(d,h,i,m,c,l,p,u,x,f);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(i,g.dtype,g.values)}var Ww={kernelName:za,backendName:"cpu",kernelFunc:BL};function ML(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],p=N.prepareSplitSize(n,s,i),l=new Array(n.shape.length).fill(0),c=n.shape.slice();return p.map(u=>{let m=[...c];m[i]=u;let f=ir({inputs:{x:n},backend:e,attrs:{begin:l,size:m}});return l[i]+=u,f})}var Uw={kernelName:Pa,backendName:"cpu",kernelFunc:ML};var Hw={kernelName:Nl,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;W(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let i=0;i<n.length;++i){let p=n[i];s[i]=p*p}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};var VL=pt(_n,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),Kw={kernelName:_n,backendName:"cpu",kernelFunc:VL};function GL(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:l,ellipsisMask:c,newAxisMask:u,shrinkAxisMask:m}=o;W(n,"stridedSlice");let{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:b,end:w,strides:S}=se.sliceInfo(n.shape,s,a,i,p,l,c,u,m),v;if(g)v=gt({inputs:{x:n},backend:e,attrs:{shape:d}});else if(h||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let $=se.computeOutShape(b,w,S),D=ir({inputs:{x:n},backend:e,attrs:{begin:b,size:$}});v=gt({inputs:{x:D},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(D)}else{let $=e.bufferSync(n),D=_u(f,$,S,b);v=e.makeTensorInfo(d,D.dtype,D.values)}return v}var qw={kernelName:Wa,backendName:"cpu",kernelFunc:GL};function zL(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:l}=o,{data:c,dataSplits:u}=t,m=e.data.get(c.dataId).values,f=e.data.get(u.dataId).values,[d,g]=Ou(m,f,n,s,a,i,p,l);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(u.shape,"int32",g)]}var Xw={kernelName:Ua,backendName:"cpu",kernelFunc:zL};function WL(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values[0],[l,c,u]=Pu(i,p,n),m=c.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",c),e.makeTensorInfo([2],"int32",new Int32Array(u))]}var jw={kernelName:Ha,backendName:"cpu",kernelFunc:WL};function UL(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.data.get(s.dataId).values,i=Lu(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var Yw={kernelName:Ka,backendName:"cpu",kernelFunc:UL};var HL=pt("Tan",r=>Math.tan(r)),Zw={kernelName:"Tan",backendName:"cpu",kernelFunc:HL};var KL=pt(Fn,r=>Math.tanh(r)),Qw={kernelName:Fn,backendName:"cpu",kernelFunc:KL};function qL(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;W(n,"tile");let a=Bu(e.bufferSync(n),s);return e.makeTensorInfo(a.shape,a.dtype,a.values)}var Jw={kernelName:xo,backendName:"cpu",kernelFunc:qL};function XL(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o;W(n,"topk");let i=e.data.get(n.dataId).values,[p,l]=Mu(i,n.shape,n.dtype,s,a);return[e.makeTensorInfo(p.shape,p.dtype,p.values),e.makeTensorInfo(l.shape,l.dtype,l.values)]}var tS={kernelName:qa,backendName:"cpu",kernelFunc:XL};function jL(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:l}=e,[c,u,m,f]=n.shape,[d,g]=l??[u,m],h=[c,d,g,f],x=y.computeStrides(n.shape),b=x[0],w=x[1],S=x[2],v=y.computeStrides(h),$=v[0],D=v[1],A=v[2],F=y.getTypedArrayFromDType(n.dtype,y.sizeFromShape(h));F.fill(p);let O=o.data.get(n.dataId).values,L=o.data.get(s.dataId).values;for(let M=0;M<c;++M){let G=s.shape[0]===1?L:L.subarray(M*8,M*8+8);for(let V=0;V<d;++V)for(let U=0;U<g;++U)for(let H=0;H<f;++H){let z,K=G[6]*U+G[7]*V+1;if(K===0)continue;let X=(G[0]*U+G[1]*V+G[2])/K,j=(G[3]*U+G[4]*V+G[5])/K,Q=eS(X,m,i),Y=eS(j,u,i);switch(a){case"nearest":z=t3(O,u,m,b,w,S,M,Y,Q,H,p);break;case"bilinear":z=e3(O,u,m,b,w,S,M,Y,Q,H,p);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${a}`)}let tt=M*$+V*D+U*A+H;F[tt]=z}return o.makeTensorInfo(h,n.dtype,F)}return{dataId:o.write(F,h,n.dtype),shape:n.shape,dtype:n.dtype}}var rS={kernelName:Xa,backendName:"cpu",kernelFunc:jL};function eS(r,t,e){switch(e){case"reflect":return YL(r,t);case"wrap":return ZL(r,t);case"nearest":return JL(r,t);default:return QL(r,t)}}function YL(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return y.clamp(0,e,t-1)}function ZL(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return y.clamp(0,e,t-1)}function QL(r,t){return r}function JL(r,t){return y.clamp(0,r,t-1)}function Kp(r,t,e,o,n,s,a,i,p,l,c){let u=a*o+i*n+p*s+l;return 0<=i&&i<t&&0<=p&&p<e?r[u]:c}function t3(r,t,e,o,n,s,a,i,p,l,c){let u=Math.round(i),m=Math.round(p);return Kp(r,t,e,o,n,s,a,u,m,l,c)}function e3(r,t,e,o,n,s,a,i,p,l,c){let u=Math.floor(i),m=Math.floor(p),f=u+1,d=m+1,g=(d-p)*Kp(r,t,e,o,n,s,a,u,m,l,c)+(p-m)*Kp(r,t,e,o,n,s,a,u,d,l,c),h=(d-p)*Kp(r,t,e,o,n,s,a,f,m,l,c)+(p-m)*Kp(r,t,e,o,n,s,a,f,d,l,c);return(f-i)*g+(i-u)*h}function r3(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;W(s,"unique");let a=o.data.get(s.dataId).values,{outputValues:i,outputShape:p,indices:l}=Vu(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([l.length],"int32",l)]}var oS={kernelName:ja,backendName:"cpu",kernelFunc:r3};function o3(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n.shape.length,i=n.shape[s],p=new Array(a-1),l=0;for(let f=0;f<a;f++)f!==s&&(p[l++]=n.shape[f]);let c=new Array(a).fill(0),u=n.shape.slice();u[s]=1;let m=new Array(i);for(let f=0;f<m.length;f++){c[s]=f;let d=ir({inputs:{x:n},backend:e,attrs:{begin:c,size:u}});m[f]=gt({inputs:{x:d},backend:e,attrs:{shape:p}}),e.disposeIntermediateTensorInfo(d)}return m}var nS={kernelName:Ya,backendName:"cpu",kernelFunc:o3};function n3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o;W(n,"unsortedSegmentSum");let i=n.shape.length,p=s.shape.length,l=[],c=[],u=i-p,m=s;for(let d=0;d<u;++d){let g=Wi({inputs:{input:m},backend:e,attrs:{dim:d+1}});m=g,c.push(g)}for(let d=0;d<a;++d){let g=y.createScalarValue(d,"int32"),h=e.makeTensorInfo([],"int32",g),x=Ch({inputs:{a:h,b:m},backend:e}),b=nr({inputs:{x},backend:e,attrs:{dtype:"float32"}}),w=ss({inputs:{a:b,b:n},backend:e}),S=oo({inputs:{x:w},backend:e,attrs:{axis:0,keepDims:!1}});l.push(S),c.push(h),c.push(x),c.push(b),c.push(w),c.push(S)}let f=tg({inputs:l,backend:e,attrs:{axis:0}});return c.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var sS={kernelName:Za,backendName:"cpu",kernelFunc:n3};var s3=[AC,U0,FC,_C,j0,OC,PC,LC,BC,MC,VC,GC,zC,WC,UC,KC,qC,XC,jC,DC,YC,ZC,QC,JC,X0,Y0,tT,H0,eT,oT,nT,sT,aT,iT,pT,lT,cT,uT,mT,fT,dT,hT,gT,xT,yT,bT,CT,TT,wT,ST,NT,NC,vT,Z0,kT,Q0,ET,J0,$T,RT,DT,tC,AT,FT,_T,OT,PT,eC,rC,K0,LT,rT,BT,MT,VT,vC,oC,nC,GT,sC,zT,WT,UT,HT,KT,qT,XT,aC,jT,YT,ZT,QT,tw,ew,rw,iC,ow,nw,iw,pC,lC,pw,lw,cw,cC,uw,dw,hw,Uu,gw,kC,mC,xw,yw,bw,q0,Wp,Cw,EC,$C,RC,Tw,ww,Sw,Iw,Nw,vw,kw,gC,Ew,Rw,Dw,Aw,yC,Fw,_w,Ow,bC,sw,Lw,Bw,Mw,Vw,Gw,zw,Ww,Uw,TC,Hw,wC,Kw,qw,Xw,jw,Yw,SC,IT,Zw,Qw,Jw,tS,rS,uC,oS,nS,sS,mw];for(let r of s3)kl(r);var is={},Hu={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function aS(r,t){is[r]=t}function Le(r,t){if(!(r in is)||t!=null){let o=i3(r,t);if(o!==null)is[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=is[r];return e==null||e.isContextLost()?(delete is[r],Le(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),is[r])}function a3(r){if(typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function i3(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??a3(r);return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete is[r]},!1),_().getBool("SOFTWARE_WEBGL_ENABLED")&&(Hu.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",Hu)||e.getContext("experimental-webgl",Hu):e.getContext("webgl2",Hu)}var Oo;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Oo||(Oo={}));var ge;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(ge||(ge={}));var pe;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(pe||(pe={}));function ps(r,t){return[t,r]}function iS(r,t){return r*t}function qp(r){let t=y.sizeFromShape(r),e=Math.ceil(t/4);return y.sizeToSquarishShape(e)}function Vr(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function pS(r,t){let[e,o]=Vr(r,t);return e*o*4}function Xp(r,t){let e=r,o,n,s,a,i,p,l,c,u,m;return _().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,a=e.RGBA32F,i=e.RED,l=4,c=1,u=e.HALF_FLOAT,m=e.FLOAT,p=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,a=e.RGBA,i=r.RGBA,l=4,c=4,u=t!=null?t.HALF_FLOAT_OES:null,m=r.FLOAT,p=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:i,downloadTextureFormat:p,downloadUnpackNumChannels:l,defaultNumChannels:c,textureTypeHalfFloat:u,textureTypeFloat:m}}function nt(r,t){let e=t();return _().getBool("DEBUG")&&p3(r),e}function p3(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+u3(r,t))}var l3=596e-10,c3=65504;function lS(r){return!!(_().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||l3<Math.abs(r)&&Math.abs(r)<c3)}function u3(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function jp(r,t){return no(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function cS(r,t){let e=no(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(nt(r,()=>r.shaderSource(e,t)),nt(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function uS(r,t){let e=no(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(nt(r,()=>r.shaderSource(e,t)),nt(r,()=>r.compileShader(e)),_().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw sg(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var m3=/ERROR: [0-9]+:([0-9]+):/g;function sg(r,t){let e=m3.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,a=n.map((u,m)=>y.rightPad((m+1).toString(),s)+u),i=0;for(let u=0;u<a.length;u++)i=Math.max(a[u].length,i);let p=a.slice(0,o-1),l=a.slice(o-1,o),c=a.slice(o);console.log(p.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${y.rightPad(l[0],i)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(c.join(`
`))}function mS(r){return no(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function fS(r,t){if(nt(r,()=>r.linkProgram(t)),!_().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function qu(r,t){if(nt(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function dS(r,t){let e=no(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return nt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),nt(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function hS(r,t){let e=no(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return nt(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),nt(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function gS(r){return no(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function xS(r,t){let e=_().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function yS(r){return no(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function ag(r,t,e,o,n,s,a){let i=r.getAttribLocation(t,e);return i===-1?!1:(nt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),nt(r,()=>r.vertexAttribPointer(i,n,r.FLOAT,!1,s,a)),nt(r,()=>r.enableVertexAttribArray(i)),!0)}function f3(r,t,e){h3(r,e),nt(r,()=>r.activeTexture(r.TEXTURE0+e)),nt(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function bS(r,t,e){return no(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function CS(r,t,e){return r.getUniformLocation(t,e)}function TS(r,t,e,o){nt(r,()=>f3(r,t,o)),nt(r,()=>r.uniform1i(e,o))}function Xu(r,t,e){nt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),nt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function ig(r,t){nt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),nt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function Yp(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+d3(r,t))}function d3(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function no(r,t,e){let o=nt(r,()=>t());if(o==null)throw new Error(e);return o}function h3(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function Po(r,t=2){return y.sizeFromShape(r.slice(0,r.length-t))}function Lo(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function ju(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[Po(r),...Lo(r)]),t}function wS(r,t=!1){let e=_().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=_().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&_().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((i,p)=>p>=r.length-2?y.nearestLargerEven(r[p]):r[p]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=y.squeezeShape(r).newShape);let n=y.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||a)if(t){let i=Po(r),p=2,l=2;r.length&&([p,l]=Lo(r)),n=i*(p/2)*(l/2),s=y.sizeToSquarishShape(n).map(c=>c*2)}else s=y.sizeToSquarishShape(n);return s}function Ku(r){return r%2===0}function ls(r,t){if(r=r.slice(-2),t=t.slice(-2),y.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r.slice(-1)[0],o=t.slice(-1)[0];if(e===o||Ku(e)&&Ku(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&Ku(r[0])&&Ku(t[0])}var rg,og;function SS(r){if(rg==null){let t=Le(r);rg=t.getParameter(t.MAX_TEXTURE_SIZE)}return rg}function IS(r){if(og==null){let t=Le(r);og=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,og)}function NS(r){if(r===0)return 0;let t,e=Le(r);return He(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:He(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function He(r,t){return r.getExtension(t)!=null}function pg(r){try{if(Le(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function vS(r){if(r===0)return!1;let t=Le(r);if(r===1){if(!He(t,"OES_texture_float"))return!1}else if(!He(t,"EXT_color_buffer_float"))return!1;return ng(t)}function kS(r){if(r===0)return!1;let t=Le(r);if(r===1){if(!He(t,"OES_texture_float")||!He(t,"WEBGL_color_buffer_float"))return!1}else{if(He(t,"EXT_color_buffer_float"))return ng(t);let o="EXT_color_buffer_half_float";if(He(t,o)){let n=t.getExtension(o);return g3(t,n)}return!1}return ng(t)}function ng(r){let t=Xp(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),a}function g3(r,t){let e=Xp(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(a),i}function ES(r){return r!==2?!1:Le(r).fenceSync!=null}function Gr(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var it=_();it.registerFlag("HAS_WEBGL",()=>it.getNumber("WEBGL_VERSION")>0);it.registerFlag("WEBGL_VERSION",()=>pg(2)?2:pg(1)?1:0);it.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);it.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>it.get("WEBGL_VERSION")===2);it.registerFlag("WEBGL_CPU_FORWARD",()=>!0);it.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);it.registerFlag("WEBGL_PACK",()=>it.getBool("HAS_WEBGL"));it.registerFlag("WEBGL_PACK_NORMALIZATION",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_CLIP",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_PACK_REDUCE",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_LAZILY_UNPACK",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_CONV_IM2COL",()=>it.getBool("WEBGL_PACK"));it.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>SS(it.getNumber("WEBGL_VERSION")));it.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>IS(it.getNumber("WEBGL_VERSION")));it.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=it.getNumber("WEBGL_VERSION");return r===0?0:NS(r)});it.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>it.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!To.isMobile());it.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>vS(it.getNumber("WEBGL_VERSION")));it.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>it.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:it.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));it.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>kS(it.getNumber("WEBGL_VERSION")));it.registerFlag("WEBGL_FENCE_API_ENABLED",()=>ES(it.getNumber("WEBGL_VERSION")));it.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>it.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);it.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});it.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>To.isMobile()?1:-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});it.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);it.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);it.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);it.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);it.registerFlag("WEBGL_EXP_CONV",()=>!1);it.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>it.getBool("IS_TEST"));it.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);it.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);it.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);function Gt(){let r,t,e,o,n,s,a,i,p,l;return _().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",a="out vec4 outputColor;",i=_().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",p="",l=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",o="varying",n="texture2D",s="gl_FragColor",a="",i=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,p=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,l=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:a,defineSpecialNaN:i,defineSpecialInf:p,defineRound:l}}function br(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / ${n}`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${a}; ${i};`}).join("")}function cs(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${i};`}).join("")}function x3(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function $S(r,t,e="index"){let o=r.map((s,a)=>a),n=x3(o,t);return n.map((s,a)=>{let i=`int ${r[a]} = ${e} / ${n[a]}`,p=a===n.length-1?`int ${r[a+1]} = ${e} - ${r[a]} * ${n[a]}`:`index -= ${r[a]} * ${n[a]}`;return`${i}; ${p};`}).join("")}function Ui(r){let t=y.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function Hi(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var Zu=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:RS}=N;function DS(r,t,e){let o=[];if(r.forEach(f=>{let d=y.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?o.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${f.name};`),o.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:g}=Qu(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(g.length){case 1:o.push(`uniform int ${f.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{o.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(f=>y3(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),a=t.texShape,i=Gt(),p=T3(i),l,c,u=I3(i);return t.isPacked?(l=b3(t.logicalShape,a,e.enableShapeUniforms),c=S3(i)):(l=C3(t.logicalShape,a,e.enableShapeUniforms),c=w3(i)),e.packedInputs&&(u+=E3),[u,p,c,n,l,s,e.userCode].join(`
`)}function qi(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return V3(r,t);case 1:return z3(r,t);case 2:return U3(r,t);case 3:return K3(r,t);case 4:return X3(r,t);case 5:return j3(r);case 6:return Y3(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function AS(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return M3(r);case 1:return G3(r,t);case 2:return W3(r,t);case 3:return H3(r,t);default:return q3(r,t)}}function y3(r,t,e=!1,o){let n="";e?n+=AS(r,o):n+=qi(r,o);let s=r.shapeInfo.logicalShape,a=t.logicalShape;return s.length<=a.length&&(e?n+=Z3(r,t):n+=Q3(r,t)),n}function b3(r,t,e){switch(r.length){case 0:return FS();case 1:return $3(r,t,e);case 2:return L3(r,t,e);case 3:return D3(r,t,e);default:return F3(r,t,e)}}function C3(r,t,e){switch(r.length){case 0:return FS();case 1:return R3(r,t,e);case 2:return B3(r,t,e);case 3:return A3(r,t,e);case 4:return _3(r,t,e);case 5:return O3(r,t);case 6:return P3(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function T3(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function w3(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function S3(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function I3(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${N3}
    ${v3}
    ${k3}
  `}var N3=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,v3=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,k3=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,E3=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function FS(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function $3(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function R3(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function D3(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function A3(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${cs(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=br(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function F3(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),a=s,i="",p="b, r, c";for(let l=2;l<r.length-1;l++)a*=r[r.length-l-1],i=`
      int b${l} = index / ${a};
      index -= b${l} * ${a};
    `+i,p=`b${l}, `+p;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${i}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${p});
    }
  `}function _3(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${cs(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=br(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function O3(r,t){let e=br(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function P3(r,t){let e=br(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function L3(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(y.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function B3(r,t,e){return y.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function us(r){return`offset${r}`}function M3(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=Gt();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function V3(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=us(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${a});
      return sampleTexture(${e}, uv);
    }
  `;let[i,p]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${i}, ${p}, ${a});
      return sampleTexture(${e}, uv);
    }
  `}function G3(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=Gt();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let a=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function z3(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${Xi(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],a=n[1];if(a===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=us(e);return a===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${i});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${i});
      return sampleTexture(${e}, uv);
    }
  `}function W3(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=s[0],i=s[1],p=Gt();if(s!=null&&y.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${p.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${i}.0, ${a}.0);

        return ${p.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `;let l=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],c=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${c}, ${l[0]}, ${l[1]}, row, col);
      return ${p.texture2D}(${o}, uv);
    }
  `}function U3(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&y.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:a,keptDims:i}=y.squeezeShape(e),p=a;if(p.length<e.length){let m=ji(r,p),f=["row","col"];return`
      ${qi(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${Yi(f,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${Xi(r)}
      }
    `;let l=s[0],c=s[1],u=us(o);return c===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${u}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${u}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${l}.0);
      return sampleTexture(${o}, uv);
    }
  `:l===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${u}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${u}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${c}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${u};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${u};
    vec2 uv = uvFromFlat(${l}, ${c}, index);
    return sampleTexture(${o}, uv);
  }
`}function H3(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],d=ji(r,m),g=["b","row","col"];return`
        ${AS(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${Yi(g,f)});
        }
      `}let i=Gt();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `;let p=a[0],l=a[1],c=Math.ceil(e[2]/2),u=c*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${p}, ${l}, ${u}, ${c}, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `}function K3(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],a=e[2],{newShape:i,keptDims:p}=y.squeezeShape(e),l=i;if(l.length<e.length){let g=ji(r,l),h=["row","col","depth"];return`
        ${qi(g,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${Yi(h,p)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${Xi(r)}
      }
    `;let c=r.shapeInfo.texShape,u=c[0],m=c[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${u}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(m===a&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${u}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=us(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${d};
        vec2 uv = uvFromFlat(${u}, ${m}, index);
        return sampleTexture(${o}, uv);
      }
  `}function q3(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=Gt();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,i=r.shapeInfo.texShape,p=[Math.ceil(i[0]/2),Math.ceil(i[1]/2)],l=p[0],c=p[1],u=Math.ceil(s[a-1]/2),m=u*Math.ceil(s[a-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${u} + (col / 2)`;for(let g=2;g<a-1;g++)f=`int b${g}, `+f,m*=s[a-g-1],d=`b${g} * ${m} + `+d;return`
    vec4 ${o}(${f}) {
      int index = ${d};
      int texR = index / ${c};
      int texC = index - texR * ${c};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${c}, ${l});
      return ${n.texture2D}(${e}, uv);
    }
  `}function X3(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],a=e[2]*s,i=e[1]*a,{newShape:p,keptDims:l}=y.squeezeShape(e);if(p.length<e.length){let b=ji(r,p),w=["row","col","depth","depth2"];return`
      ${qi(b,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${Yi(w,l)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${i}, ${a}, ${s}, 1)));
        ${Xi(r)}
      }
    `;let c=r.shapeInfo.flatOffset,u=r.shapeInfo.texShape,m=u[0],f=u[1],d=`int stride2 = ${o}Shape[3];`,g=`int stride1 = ${o}Shape[2] * stride2;`,h=`int stride0 = ${o}Shape[1] * stride1;`;if(f===i&&c==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${g}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(f===s&&c==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=us(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${g}
      ${h}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${x});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function j3(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,a=t[2]*s,i=t[1]*a,{newShape:p,keptDims:l}=y.squeezeShape(t);if(p.length<t.length){let g=ji(r,p),h=["row","col","depth","depth2","depth3"];return`
      ${qi(g)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${Yi(h,l)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${i}, ${a}, ${s}, ${n})) +
          depth3;
        ${Xi(r)}
      }
    `;let c=r.shapeInfo.flatOffset,u=r.shapeInfo.texShape,m=u[0],f=u[1];if(f===i&&c==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===n&&c==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=us(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Y3(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=y.squeezeShape(t);if(n.length<t.length){let h=ji(r,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${qi(h)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${Yi(x,s)});
      }
    `}let a=t[5],i=t[4]*a,p=t[3]*i,l=t[2]*p,c=t[1]*l;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${c}, ${l}, ${p}, ${i})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${Xi(r)}
      }
    `;let u=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===c&&u==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${l}, ${p}, ${i}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===a&&u==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let g=us(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${c} + col * ${l} + depth * ${p} +
          depth2 * ${i} + depth3 * ${a} + depth4 + ${g};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Xi(r){let t=r.name,e=y.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function Z3(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=t.logicalShape.length,i=RS(r.shapeInfo.logicalShape,t.logicalShape),p=ft(a),l=a-s,c,u=["x","y","z","w","u","v"];s===0?c="":a<2&&i.length>=1?c="coords = 0;":c=i.map(b=>`coords.${u[b+l]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((b,w)=>`coords.${u[w+l]}`).join(", ");let f="return outputValue;",g=y.sizeFromShape(r.shapeInfo.logicalShape)===1,x=y.sizeFromShape(t.logicalShape)===1;if(s===1&&!g&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(g&&!x)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(i.length){let b=s-2,w=s-1;i.indexOf(b)>-1&&i.indexOf(w)>-1?f="return vec4(outputValue.x);":i.indexOf(b)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":i.indexOf(w)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${p} coords = getOutputCoords();
      ${c}
      vec4 outputValue = get${o}(${m});
      ${f}
    }
  `}function Q3(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,a=r.shapeInfo.texShape,i=r.shapeInfo.logicalShape.length,p=t.logicalShape.length;if(!r.shapeInfo.isUniform&&i===p&&r.shapeInfo.flatOffset==null&&y.arraysEqual(a,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let l=ft(p),c=RS(r.shapeInfo.logicalShape,t.logicalShape),u=p-i,m,f=["x","y","z","w","u","v"];i===0?m="":p<2&&c.length>=1?m="coords = 0;":m=c.map(g=>`coords.${f[g+u]} = 0;`).join(`
`);let d="";return p<2&&i>0?d="coords":d=r.shapeInfo.logicalShape.map((g,h)=>`coords.${f[h+u]}`).join(", "),`
    float ${n}() {
      ${l} coords = getOutputCoords();
      ${m}
      return get${o}(${d});
    }
  `}function ft(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function Qu(r,t,e){let{newShape:o,keptDims:n}=y.squeezeShape(t),s=t.length,a=r&&s===3&&t[0]===1,i=a?t.slice(1):o,p=!r&&s>1&&!y.arraysEqual(t,e)&&o.length<s||a;return{useSqueezeShape:p,uniformShape:p?i:t,keptDims:n}}function ji(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function Yi(r,t){return t.map(e=>r[e]).join(", ")}function OS(r,t,e,o){let n=e.map((c,u)=>{let m={logicalShape:c.shape,texShape:c.isUniform?null:c.texData.texShape,isUniform:c.isUniform,isPacked:c.isUniform?!1:c.texData.isPacked,flatOffset:null};return c.texData!=null&&c.texData.slice!=null&&c.texData.slice.flatOffset>0&&(m.flatOffset=c.texData.slice.flatOffset),{name:t.variableNames[u],shapeInfo:m}}),s=n.map(c=>c.shapeInfo),a={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},i=DS(n,a,t),p=uS(r.gl,i),l=r.createProgram(p);return _().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:p,source:i,webGLProgram:l,inShapeInfos:s,outShapeInfo:a,uniformLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,inShapesLocations:null,inTexShapesLocations:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:Object.assign({program:t,fragmentShader:p,source:i,webGLProgram:l,inShapeInfos:s,outShapeInfo:a},lg(r,t,l))}function lg(r,t,e){let o={},n={},s={},a=[],i,p,l,c=null,u=null;u=r.getUniformLocation(e,"NAN",!1),_().getNumber("WEBGL_VERSION")===1&&(c=r.getUniformLocation(e,"INFINITY",!1));let m=!1;for(let f=0;f<t.variableNames.length;f++){let d=t.variableNames[f];o[d]=r.getUniformLocation(e,d,m),o[`offset${d}`]=r.getUniformLocation(e,`offset${d}`,m),t.enableShapeUniforms&&(n[`${d}Shape`]=r.getUniformLocation(e,`${d}Shape`,m),s[`${d}TexShape`]=r.getUniformLocation(e,`${d}TexShape`,m))}return t.enableShapeUniforms&&(i=r.getUniformLocation(e,"outShape",m),l=r.getUniformLocation(e,"outShapeStrides",m),p=r.getUniformLocation(e,"outTexShape",m)),t.customUniforms&&t.customUniforms.forEach((f,d)=>{a[d]=r.getUniformLocation(e,f.name,m)}),{uniformLocations:o,customUniformLocations:a,infLoc:c,nanLoc:u,inShapesLocations:n,inTexShapesLocations:s,outShapeLocation:i,outShapeStridesLocation:l,outTexShapeLocation:p}}function _S(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],a=s.shape;if(!y.arraysEqual(n,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${a} must match`);if(e.isUniform&&s.isUniform)return;let i=e.texShape,p=s.isUniform?null:s.texData.texShape;if(!y.arraysEqual(i,p))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${i} and ${p} must match`)})}function PS(r,t,e,o,n){t.program.enableShapeUniforms||(_S(t.inShapeInfos,e),_S([t.outShapeInfo],[o]));let s=o.texData.texture,a=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(t.webGLProgram),_().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN),e.forEach((p,l)=>{let c=t.program.variableNames[l],u=t.uniformLocations[c],m=t.uniformLocations[`offset${c}`],f=t.inShapesLocations[`${c}Shape`],d=t.inTexShapesLocations[`${c}TexShape`];if(f){let{uniformShape:g}=Qu(t.program.packedInputs,p.shape,p.texData.texShape);switch(g.length){case 1:r.gl.uniform1iv(f,new Int32Array(g));break;case 2:r.gl.uniform2iv(f,new Int32Array(g));break;case 3:r.gl.uniform3iv(f,new Int32Array(g));break;case 4:r.gl.uniform4iv(f,new Int32Array(g));break;default:break}}if(d&&r.gl.uniform2i(d,p.texData.texShape[0],p.texData.texShape[1]),u!=null){if(p.isUniform){if(y.sizeFromShape(p.shape)<2)r.gl.uniform1f(u,p.uniformValues[0]);else{let g=p.uniformValues;g instanceof Float32Array||(g=new Float32Array(g)),r.gl.uniform1fv(u,g)}return}p.texData.slice!=null&&m!=null&&r.gl.uniform1i(m,p.texData.slice.flatOffset),r.setInputMatrixTexture(p.texData.texture.texture,u,l)}});let i=t.outShapeLocation;if(i)switch(o.shape.length){case 1:r.gl.uniform1iv(i,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(i,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(i,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(i,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let p=y.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(p));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(p));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(p));break;default:break}}t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n&&t.program.customUniforms.forEach((p,l)=>{let c=t.customUniformLocations[l],u=n[l];if(p.type==="float")r.gl.uniform1fv(c,u);else if(p.type==="vec2")r.gl.uniform2fv(c,u);else if(p.type==="vec3")r.gl.uniform3fv(c,u);else if(p.type==="vec4")r.gl.uniform4fv(c,u);else if(p.type==="int")r.gl.uniform1iv(c,u);else if(p.type==="ivec2")r.gl.uniform2iv(c,u);else if(p.type==="ivec3")r.gl.uniform3iv(c,u);else if(p.type==="ivec4")r.gl.uniform4iv(c,u);else throw Error(`uniform type ${p.type} is not supported yet.`)}),r.executeProgram()}function LS(r,t,e){let o="";t.concat(e).forEach(a=>{let i=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let p=a.texData.texShape,{useSqueezeShape:l,uniformShape:c,keptDims:u}=Qu(r.packedInputs,a.shape,p),m="",f="",d="";if(c.length===1&&r.packedInputs){let v=[Math.ceil(p[0]/2),Math.ceil(p[1]/2)];m=`${v[0]>1}_${v[1]>1}`}else if(c.length===2&&!r.packedInputs)f=`${c[0]>1}_${c[1]>1}`;else if(c.length>2&&!r.packedInputs){let v=y.computeStrides(c);d=`${v[0]===p[1]}_${v[v.length-1]===p[1]}`}let g=a.shape.length,h=c.length===2&&y.arraysEqual(a.shape,p),x=y.sizeFromShape(a.shape)===1,b=N.getBroadcastDims(a.shape,e.shape),w=!r.packedInputs&&g===e.shape.length&&y.arraysEqual(p,e.texData.texShape),S=r.packedInputs||c.length>2?"":`${p[0]>1}_${p[1]>1}`;o+=`${g}_${w}_${l?u:""}_${c.length}_${x}_${b}_${h}_${m}_${f}_${d}_${S}_${i}`}else{let p=a.isUniform?"uniform":a.texData.texShape;o+=`${a.shape}_${p}_${i}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${_().getNumber("WEBGL_VERSION")}`,s}function Rt(r){return _().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var Ju=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Oo.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=Gt();this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?cs(["r","c","d"],t):br(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var tm=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Oo.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=Gt();this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?cs(["r","c","d"],t):br(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var em=class{constructor(t){this.variableNames=["A"],this.outTexUsage=ge.DOWNLOAD;let e=Gt();this.outputShape=t,this.userCode=`
      ${Zu}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var rm=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=ge.DOWNLOAD;let e=Gt();this.outputShape=t,this.userCode=`
      ${Zu}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var om=class{constructor(t,e=!1){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=Gt();this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length);let n="result";e&&(n="floor(result * 255. + 0.5)"),this.userCode=`
      ${this.enableShapeUniforms?Hi():Ui(t)}

      void main() {
        ivec3 coords = getOutputCoords();

        int flatIndex = getFlatIndex(coords);
        int offset = imod(flatIndex, 4);

        flatIndex = idiv(flatIndex, 4, 1.);

        int r = flatIndex / texShape[1];
        int c = imod(flatIndex, texShape[1]);
        vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
        vec4 values = ${o.texture2D}(A, uv);

        float result;

        if(offset == 0) {
          result = values[0];
        } else if(offset == 1) {
          result = values[1];
        } else if(offset == 2) {
          result = values[2];
        } else {
          result = values[3];
        }

        ${o.output} = vec4(${n}, 0., 0., 0.);
      }
    `}};var nm=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=Gt();this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let i=0;i<=1;i++){let p=a*2+i;n+=`
          localCoords = coords;
          if(localCoords[2] + ${i} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${i};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${p}] = values[0];
            } else if (offset == 1) {
              result[${p}] = values[1];
            } else if (offset == 2) {
              result[${p}] = values[2];
            } else {
              result[${p}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?Hi():Ui(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};function BS(r){let t=Gt(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return cS(r,e)}function MS(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return dS(r,t)}function VS(r){let t=new Uint16Array([0,1,2,2,1,3]);return hS(r,t)}function Zp(r,t,e,o,n,s){xS(t,e);let a=gS(r),i=r.TEXTURE_2D;return nt(r,()=>r.bindTexture(i,a)),nt(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),nt(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),nt(r,()=>r.texParameteri(i,r.TEXTURE_MIN_FILTER,r.NEAREST)),nt(r,()=>r.texParameteri(i,r.TEXTURE_MAG_FILTER,r.NEAREST)),_().getNumber("WEBGL_VERSION")===1?nt(r,()=>r.texImage2D(i,0,o,t,e,0,n,s,null)):nt(r,()=>r.texStorage2D(i,1,o,t,e)),nt(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[e,t]}}function cg(r){return r.internalFormatFloat}function GS(r,t,e,o){let[n,s]=ps(t,e);return Zp(r,n,s,cg(o),o.textureFormatFloat,r.FLOAT)}function ug(r){return r.internalFormatHalfFloat}function zS(r,t,e,o){let[n,s]=ps(t,e);return Zp(r,n,s,ug(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function mg(r){return r.downloadTextureFormat}function WS(r,t,e,o){let[n,s]=ps(t,e);return Zp(r,n,s,mg(o),r.RGBA,r.UNSIGNED_BYTE)}function fg(r){return r.internalFormatPackedFloat}function US(r,t,e,o){let[n,s]=Vr(t,e);return Zp(r,n,s,fg(o),r.RGBA,r.FLOAT)}function dg(r){return r.internalFormatPackedHalfFloat}function HS(r,t,e,o){let[n,s]=Vr(t,e);return Zp(r,n,s,dg(o),r.RGBA,o.textureTypeHalfFloat)}function KS(r,t,e){return nt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),ag(r,t,"clipSpacePos",e,3,20,0)&&ag(r,t,"uv",e,2,20,12)}function qS(r,t,e,o,n,s){nt(r,()=>r.bindTexture(r.TEXTURE_2D,t));let a,i,p;n instanceof Uint8Array?(a=new Uint8Array(e*o*4),i=r.UNSIGNED_BYTE,p=r.RGBA):(a=new Float32Array(e*o*4),i=r.FLOAT,p=s.internalFormatPackedFloat),a.set(n),_().getNumber("WEBGL_VERSION")===2?nt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,i,a)):nt(r,()=>r.texImage2D(r.TEXTURE_2D,0,p,e,o,0,r.RGBA,i,a)),nt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function XS(r,t,e){nt(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?_().getNumber("WEBGL_VERSION")===2?nt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):nt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):_().getNumber("WEBGL_VERSION")===2?nt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):nt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),nt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function jS(r,t,e,o){let n=r.createBuffer();nt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let i=4*4*t*e;return nt(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,i,r.STREAM_READ)),nt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),nt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function YS(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function ZS(r,t,e,o){let[n,s]=ps(t,e),a=4,i=new Uint8Array(iS(t*e,a));return nt(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,i)),new Float32Array(i.buffer)}function QS(r,t,e,o,n,s,a,i){let p=r,l=new Float32Array(pS(s,a));return p.bindBuffer(p.PIXEL_PACK_BUFFER,t),p.getBufferSubData(p.PIXEL_PACK_BUFFER,0,l),p.bindBuffer(p.PIXEL_PACK_BUFFER,null),l}function JS(r,t,e){let o=new Float32Array(t*e*4);return nt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var Zi=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.vertexAttrsAreBound=!1,this.itemsToPoll=[];let e=_().getNumber("WEBGL_VERSION");t!=null?(this.gl=t,aS(e,t)):this.gl=Le(e);let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),_().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=jp(this.gl,s),He(this.gl,a))this.textureHalfFloatExtension=jp(this.gl,a);else if(_().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),He(this.gl,n))this.colorBufferHalfFloatExtension=jp(this.gl,n);else if(_().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",He(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(He(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=MS(this.gl),this.indexBuffer=VS(this.gl),this.framebuffer=yS(this.gl),this.textureConfig=Xp(this.gl,this.textureHalfFloatExtension)}get debug(){return _().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;nt(t,()=>t.finish()),nt(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),nt(t,()=>t.deleteFramebuffer(this.framebuffer)),nt(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),nt(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),nt(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),GS(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),zS(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),WS(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),XS(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),qS(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),HS(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),US(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(ig(this.gl,this.framebuffer),this.outputTexture=null),nt(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>ZS(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,a){return QS(this.gl,t,e,o,n,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return YS(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=jS(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(_().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let a=n.clientWaitSync(s,0,0);return a===n.ALREADY_SIGNALED||a===n.CONDITION_SATISFIED},e=s}else _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>JS(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=BS(e));let o=mS(e);return nt(e,()=>e.attachShader(o,this.vertexShader)),nt(e,()=>e.attachShader(o,t)),fS(e,o),this.debug&&qu(e,o),this.vertexAttrsAreBound||(this.setProgram(o),this.vertexAttrsAreBound=KS(e,this.program,this.vertexBuffer)),o}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&nt(this.gl,()=>this.gl.deleteProgram(t))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&qu(this.gl,this.program),nt(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?bS(this.gl,t,e):CS(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),nt(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),TS(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=Vr(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&qu(this.gl,this.program),Yp(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;this.debug&&this.debugValidate(),nt(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),nt(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=jp(this.gl,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await y.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=rB(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in _().platform&&(o=_().platform.setTimeoutCustom.bind(_().platform)),y.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),Xu(this.gl,t,this.framebuffer),this.debug&&Yp(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Xu(this.gl,this.outputTexture,this.framebuffer),this.debug&&Yp(this.gl)):ig(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;Xu(n,t,this.framebuffer),this.debug&&Yp(n),this.outputTexture=t,nt(n,()=>n.viewport(0,0,e,o)),nt(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),nt(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function rB(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var{addImpl:tI,bincountImpl:sm,bincountReduceImpl:eI,castImpl:rI,ceilImpl:oI,concatImpl:nI,equalImpl:sI,expImpl:aI,expm1Impl:iI,floorImpl:pI,gatherNdImpl:lI,gatherV2Impl:cI,greaterImpl:uI,greaterEqualImpl:mI,lessImpl:fI,lessEqualImpl:dI,linSpaceImpl:hI,logImpl:gI,maxImpl:xI,maximumImpl:yI,minimumImpl:bI,multiplyImpl:CI,negImpl:TI,notEqualImpl:wI,prodImpl:SI,raggedGatherImpl:II,raggedTensorToTensorImpl:NI,rangeImpl:vI,rsqrtImpl:kI,scatterImpl:EI,sigmoidImpl:$I,simpleAbsImpl:am,sliceImpl:RI,sparseFillEmptyRowsImpl:DI,sparseReshapeImpl:AI,sparseSegmentReductionImpl:im,sqrtImpl:FI,stridedSliceImpl:_I,stringNGramsImpl:OI,stringSplitImpl:PI,stringToHashBucketFastImpl:LI,subImpl:BI,tileImpl:MI,topKImpl:VI,transposeImpl:ms,uniqueImpl:GI}=zh;function hg(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function Kt(r,t){return t===1?[r]:hg(r,t)}function zI(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var pm=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=Rt(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=Kt("rc",this.rank),o=ft(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),a=this.getOutput(e);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${t[t.length-1-a]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let o=this.rank-2;o<this.rank;o++)e+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var Qi=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${oB(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?Hi():Ui(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function oB(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?$S(["r","c","d"],"inputShape"):br(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var lm=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.logEnabled=!1,this.usedTextures={}}acquireTexture(t,e,o){let n=UI(e,o),s=HI(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=WI(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let p=this.freeTextures[s].shift();return this.usedTextures[s].push(p),p}let i;return n===pe.PACKED_2X2_FLOAT32?i=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===pe.PACKED_2X2_FLOAT16?i=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===pe.UNPACKED_FLOAT32?i=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===pe.UNPACKED_FLOAT16?i=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===pe.PACKED_4X1_UNSIGNED_BYTE&&(i=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(i),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),i}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=UI(o,n),a=HI(e,s,n);a in this.freeTextures||(this.freeTextures[a]=[]);let i=WI(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),p=_().get("WEBGL_DELETE_TEXTURE_THRESHOLD");p!==-1&&this._numBytesAllocated>p?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=i):(this.freeTextures[a].push(t),this.numFreeTextures++,this._numBytesFree+=i),this.numUsedTextures--;let l=this.usedTextures[a],c=l.indexOf(t);if(c<0)throw new Error("Cannot release a texture that was never provided by this texture manager");l.splice(c,1),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function nB(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function WI(r,t,e,o,n){let s=sB(t,o),a;if(n){let[p,l]=Vr(r[0],r[1]);a=p*l}else{let[p,l]=ps(r[0],r[1]);a=p*l}let i=nB(e,s);return a*i}function sB(r,t){switch(r){case pe.PACKED_2X2_FLOAT32:return fg(t);case pe.PACKED_2X2_FLOAT16:return dg(t);case pe.UNPACKED_FLOAT32:return cg(t);case pe.UNPACKED_FLOAT16:return ug(t);case pe.PACKED_4X1_UNSIGNED_BYTE:return mg(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function aB(r){return _().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?pe.PACKED_2X2_FLOAT32:pe.UNPACKED_FLOAT32:r?pe.PACKED_2X2_FLOAT16:pe.UNPACKED_FLOAT16}function UI(r,t){if(r===ge.UPLOAD)return pe.PACKED_2X2_FLOAT32;if(r===ge.RENDER||r==null)return aB(t);if(r===ge.DOWNLOAD||r===ge.PIXELS)return pe.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function HI(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var be=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},ee="if (isnan(x)) return x;",KI="return x;",gg="return abs(x);";var qI="return (x >= 0.0) ? x : (exp(x) - 1.0);",XI=ee+`
  return (x < 0.0) ? 0.0 : x;
`,jI=ee+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,fs="return x;",YI="return 1.0 / (1.0 + exp(-1.0 * x));";var QI="return x;",JI=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,tN=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,eN=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,rN="return 1.0 / (1.0 + exp(-1.0 * x));",Ke=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var cm=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length);let e=t.length,o=Kt("rc",e),n=ft(e),s=zI(e,o),a=o.slice(-2),i=e<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${i}));
      }
    `}};var pB=de.whereImpl,lB=1e-7,cB=1e-4,um={};function uB(r){return r in um||(um[r]={}),um[r]}var mB=_().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),fB=600;function dB(){return _().global.screen==null?1024:_().global.screen.height*_().global.screen.width*window.devicePixelRatio*fB/1024/1024}var Qp=class r extends Hr{constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!_().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof Zi)e=t;else{let o=Le(_().getNumber("WEBGL_VERSION"),t);e=new Zi(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=Le(_().getNumber("WEBGL_VERSION"));e=new Zi(o),this.binaryCache=uB(_().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new lm(this.gpgpu),this.numMBBeforeWarning=dB(),this.texData=new Go(this,kr())}nextDataId(){return r.nextDataId++}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}write(t,e,o){if((_().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||_().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:ge.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(_().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:ge.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:a,shape:i,isPacked:p}=e;if(a!=null){let m;p?m=new Ke(i,fs):m=new be(i,fs);let f=this.runWebGLProgram(m,[{dataId:t,shape:i,dtype:n}],n),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let l=this.activeTimers!=null,c;l&&(c=y.now());let u;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);u=N.mergeRealAndImagArrays(m,f)}else u=this.getValuesFromTexture(t);return l&&(this.downloadWaitMs+=y.now()-c),this.convertAndCacheOnCPU(t,u)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(g=>d.push(g))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:a,complexTensorInfos:i,isPacked:p}=e;if(s!=null){let d;p?d=new Ke(n,fs):d=new be(n,fs);let g=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:a}],a),h=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),h}if(o!=null)return this.convertAndCacheOnCPU(t);if(_().getBool("DEBUG")&&!_().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&_().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let l=null,c;if(a!=="complex64"&&_().get("WEBGL_BUFFER_SUPPORTED")){c=this.decode(t);let d=this.texData.get(c.dataId);l=this.gpgpu.createBufferFromTexture(d.texture.texture,...qp(n))}this.pendingRead.set(t,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let u;if(a==="complex64"){let d=await Promise.all([this.read(i.real.dataId),this.read(i.imag.dataId)]),g=d[0],h=d[1];u=N.mergeRealAndImagArrays(g,h)}else if(l==null)u=this.getValuesFromTexture(t);else{let d=y.sizeFromShape(n);u=this.gpgpu.downloadFloat32MatrixFromBuffer(l,d)}if(c!=null&&this.disposeIntermediateTensorInfo(c),l!=null){let d=this.gpgpu.gl;nt(d,()=>d.deleteBuffer(l))}let m=this.convertAndCacheOnCPU(t,u),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(d=>d(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&kr().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:a,dtype:i,isPacked:p,texture:l}=o;if(i==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;p?f=new Ke(s,fs):f=new be(s,fs);let d=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:i}],i),g=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),g}if(l==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let c=this.decode(t,e.customTexShape),u=kr().makeTensorFromTensorInfo(c),m=this.texData.get(c.dataId);return Object.assign({tensorRef:u},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return et(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return et(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!lS(o))throw _().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=y.sizeFromShape(e);if(_().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...qp(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let a=_().getBool("WEBGL_PACK")&&n===!0,i=a?ju(e):e,p=a?new rm(i):new em(i),l=this.runWebGLProgram(p,[{shape:i,dtype:o,dataId:t}],"float32"),c=this.texData.get(l.dataId),u=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(c.texture.texture,c.texShape[0],c.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(l),u}timerAvailable(){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=y.flatten(this.activeTimers.map(p=>p.query)).filter(p=>p!=null),a=y.flatten(this.activeTimers.map(p=>p.name)).filter(p=>p!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let i={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let p=await Promise.all(s);i.kernelMs=y.sum(p),i.getExtraProfileInfo=()=>p.map((l,c)=>({name:a[c],ms:l})).map(l=>`${l.name}: ${l.ms}`).join(", ")}else i.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,i})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:y.now(),endMs:null}}endTimer(t){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=y.now(),t)}async getQueryTime(t){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:a,slice:i}=this.texData.get(t),p=i&&i.origDataId||t,l=this.dataRefCount.get(p);l>1?this.dataRefCount.set(p,l-1):(this.dataRefCount.delete(p),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,a)));let c=this.texData.get(t);c.texture=null,c.texShape=null,c.isPacked=!1,c.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=mB){return _().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&y.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){N.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return pB(t.shape,e)}packedUnaryOp(t,e,o){let n=new Ke(t.shape,e),s=this.compileAndRun(n,[t],o);return kr().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=am(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(_().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,gg,t.dtype);let e=new be(t.shape,gg),o=this.compileAndRun(e,[t]);return kr().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return kr().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new cm(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new pm(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[Po(t.shape),...Lo(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[Po(e),...Lo(e)],a=new Qi(s,o),i=!0,p=[o],l=this.runWebGLProgram(a,[n],t.dtype,p,i);return{dataId:l.dataId,shape:e,dtype:l.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:a}=o;if(e!=null){let m=y.sizeFromShape(s),f=e[0]*e[1]*4;y.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let i=ju(s),p;n?p=new tm(i):p=new Ju(i);let l=!0,c=[e??qp(i)],u=this.runWebGLProgram(p,[{shape:i,dtype:a,dataId:t}],a,c,l,e);return{dtype:a,shape:s,dataId:u.dataId}}runWebGLProgram(t,e,o,n,s=!1,a){let i=this.makeTensorInfo(t.outputShape,o),p=this.texData.get(i.dataId);if(t.packedOutput&&(p.isPacked=!0),t.outPackingScheme===Oo.DENSE){let x=a??qp(t.outputShape);p.texShape=x.map(b=>b*2)}if(t.outTexUsage!=null&&(p.usage=t.outTexUsage),y.sizeFromShape(i.shape)===0)return p.values=y.getTypedArrayFromDType(i.dtype,0),i;let l=[],c=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let b=this.texData.get(x.dataId);if(b.texture==null){if(!t.packedInputs&&y.sizeFromShape(x.shape)<=_().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:b.values};t.packedInputs&&(b.isPacked=!0,b.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!b.isPacked!=!!t.packedInputs)x=b.isPacked?this.unpackTensor(x):this.packTensor(x),l.push(x),b=this.texData.get(x.dataId);else if(b.isPacked&&!ls(b.shape,x.shape)){let w=x,S=x.shape;x.shape=b.shape,x=this.packedReshape(x,S),l.push(x),b=this.texData.get(x.dataId),w.shape=S}return{shape:x.shape,texData:b,isUniform:!1}});this.uploadToGPU(i.dataId);let u={shape:i.shape,texData:p,isUniform:!1},m=LS(t,c,u),f=this.getAndSaveBinary(m,()=>OS(this.gpgpu,t,c,u)),d=this.activeTimers!=null,g;d&&(g=this.startTimer()),_().get("ENGINE_COMPILE_ONLY")||PS(this.gpgpu,f,c,u,n),l.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(g=this.endTimer(g),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(g)}));let h=_().get("WEBGL_FLUSH_THRESHOLD");if(h>0){let x=y.now();x-this.lastGlFlushTime>h&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!_().getBool("WEBGL_LAZILY_UNPACK")&&p.isPacked&&s===!1){let x=this.unpackTensor(i);return this.disposeIntermediateTensorInfo(i),x}return i}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(_().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=te(()=>{if(!_().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=_().getBool("DEBUG");_().set("DEBUG",!1);let e=this.abs(mt(1e-8)).dataSync()[0];if(_().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?lB:cB}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:a,usage:i,isPacked:p}=e;if(a!=null)return;let l=this.activeTimers!=null,c;l&&(c=y.now());let u=e.texShape;if(u==null&&(u=wS(o,p),e.texShape=u),s!=null){let m=ju(o),f,d=u[1],g=u[0],h=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(p||!h)&&([d,g]=Vr(u[0],u[1])),p?f=new nm(m,h):f=new om(m,h);let x=h?[g,d]:u,b=this.makeTensorInfo(x,n),w=this.texData.get(b.dataId);h?w.usage=ge.PIXELS:w.usage=ge.UPLOAD,w.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(b.dataId),d,g,s);let S=[[g,d]],$=this.runWebGLProgram(f,[b],n,S,!0),D=this.texData.get($.dataId);e.texShape=D.texShape,e.isPacked=D.isPacked,e.usage=D.usage,_().get("ENGINE_COMPILE_ONLY")?this.disposeData($.dataId):(e.texture=D.texture,e.values=null,this.texData.delete($.dataId)),this.disposeIntermediateTensorInfo(b),l&&(this.uploadWaitMs+=y.now()-c)}else{let m=this.acquireTexture(u,i,n,p);e.texture=m}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return this.releaseGPUData(t),e!=null&&(o.values=hB(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*y.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await mh(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(sg(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let[,t]of Object.entries(this.binaryCache)){let{uniformLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,inShapesLocations:a,inTexShapesLocations:i,outShapeLocation:p,outShapeStridesLocation:l,outTexShapeLocation:c}=lg(this.gpgpu,t.program,t.webGLProgram);t.uniformLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.inShapesLocations=a,t.inTexShapesLocations=i,t.outShapeLocation=p,t.outShapeStridesLocation=l,t.outTexShapeLocation=c}}};Qp.nextDataId=0;function hB(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}To.isBrowser()&&Kl("webgl",()=>new Qp,2);var Ji=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var qe=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=N.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=Rt(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var zr=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var pr=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=N.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=Rt(s);let a="";if(n)if(s===0||y.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${ft(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let p=Kt("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${p[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${p[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};function qt(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var oN={kernelName:go,backendName:"webgl",kernelFunc:qt};function $e(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),a=e.texData.get(s.dataId),i=qt({inputs:{x:o},backend:e}),p=qt({inputs:{x:n},backend:e});return a.complexTensorInfos={real:i,imag:p},s}var nN={kernelName:Fs,backendName:"webgl",kernelFunc:$e};var xg="return (a < 0.) ? b * a : a;",yg=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function gB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,a=e.makeTensorInfo([],"float32",y.createScalarValue(s,"float32")),i=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new pr(yg,n.shape,a.shape):new qe(xg,n.shape,a.shape),p=e.runWebGLProgram(i,[n,a],"float32");return e.disposeIntermediateTensorInfo(a),p}var sN={kernelName:aa,backendName:"webgl",kernelFunc:gB};var bg="return (a < 0.) ? b * a : a;",Cg=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function xB(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new pr(Cg,o.shape,n.shape):new qe(bg,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var aN={kernelName:Ta,backendName:"webgl",kernelFunc:xB};var lr="if (isnan(x)) return x;";function ot({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:a}=n,i=s,p=o||a.dtype;if(i.shouldExecuteOnCPU([a])&&e!=null){let u=i.texData.get(a.dataId),m=e(u.values,p);return i.makeTensorInfo(a.shape,p,m)}let l=_().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,c;return l?c=new Ke(a.shape,t):c=new be(a.shape,r),i.runWebGLProgram(c,[a],p)}}function vt({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:a,backend:i})=>{let{a:p,b:l}=a,c=i;if(o&&p.dtype==="complex64"){let d=c.texData.get(p.dataId),g=c.texData.get(l.dataId),[h,x]=[[d.complexTensorInfos.real,g.complexTensorInfos.real],[d.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(w=>{let[S,v]=w,$={dataId:S.dataId,dtype:S.dtype,shape:p.shape},D={dataId:v.dataId,dtype:v.dtype,shape:l.shape},A=new qe(r,p.shape,l.shape);return c.runWebGLProgram(A,[$,D],Zt(S.dtype,v.dtype))}),b=$e({inputs:{real:h,imag:x},backend:c});return c.disposeIntermediateTensorInfo(h),c.disposeIntermediateTensorInfo(x),b}let u=s||Zt(p.dtype,l.dtype);if((p.dtype==="string"||l.dtype==="string"||c.shouldExecuteOnCPU([p,l]))&&n!=null){let d=c.texData.get(p.dataId).values,g=c.texData.get(l.dataId).values,h=p.dtype==="string"?N.fromUint8ToStringArray(d):d,x=p.dtype==="string"?N.fromUint8ToStringArray(g):g,[b,w]=n(p.shape,l.shape,h,x,u),S=c.makeTensorInfo(w,u),v=c.texData.get(S.dataId);return v.values=b,S}let m=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new pr(t,p.shape,l.shape,e):f=new qe(r,p.shape,l.shape),c.runWebGLProgram(f,[p,l],u)}}function so(r,t=!1){if(r==="linear")return t?QI:KI;if(r==="relu")return t?tN:XI;if(r==="elu")return t?JI:qI;if(r==="relu6")return t?eN:jI;if(r==="prelu")return t?Cg:bg;if(r==="leakyrelu")return t?yg:xg;if(r==="sigmoid")return t?rN:YI;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var tp=class{constructor(t,e,o,n=!1,s=!1,a=!1,i=null,p=!1,l=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=Rt(this.outputShape.length);let c=n?t[1]:t[2],u=Math.ceil(c/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],h="",x="";i&&(p?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${i}
        }`:l?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${i}
        }`:h=`vec4 activation(vec4 x) {
          ${i}
        }`,x="result = activation(result);");let b=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),p&&this.variableNames.push("preluActivationWeights"),l&&this.variableNames.push("leakyreluAlpha");let w="rc.x",S="rc.x";t[0]<e[0]?w=`int(min(float(rc.x), ${t[0]-1}.))`:e[0]<t[0]&&(S=`int(min(float(rc.x), ${e[0]-1}.))`),this.userCode=`
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${u}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        for (int i = 0; i < ${u}; i++) {
          int batchA = ${w};
          int batchB = ${S};
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${g[0]});
          result += (${d[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${b}

        ${x}

        setOutput(result);
      }
    `}};var Tg={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},Jp=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=N.assertAndGetBroadcastShape(e,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var iN="return a * b;";function tl(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=N.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),l=new Jp(Tg.REAL,o.shape,n.shape),c=new Jp(Tg.IMAG,o.shape,n.shape),u=[{dataId:i.complexTensorInfos.real.dataId,dtype:i.complexTensorInfos.real.dtype,shape:o.shape},{dataId:i.complexTensorInfos.imag.dataId,dtype:i.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:p.complexTensorInfos.real.dataId,dtype:p.complexTensorInfos.real.dtype,shape:n.shape},{dataId:p.complexTensorInfos.imag.dataId,dtype:p.complexTensorInfos.imag.dtype,shape:n.shape}],m=e.runWebGLProgram(l,u,"float32"),f=e.runWebGLProgram(c,u,"float32"),d=$e({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}if(e.shouldExecuteOnCPU([o,n])){let i=e.texData.get(o.dataId),p=e.texData.get(n.dataId),[l,c]=CI(o.shape,n.shape,i.values,p.values,s),u=e.makeTensorInfo(c,s),m=e.texData.get(u.dataId);return m.values=l,u}let a;return _().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new pr(iN,o.shape,n.shape):a=new qe(iN,o.shape,n.shape),e.runWebGLProgram(a,[o,n],s)}var pN={kernelName:bn,backendName:"webgl",kernelFunc:tl};function lN(r,t,e){let o=[Po(r.shape),...Lo(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[Po(t),...Lo(t)],a=new Qi(s,o),i=!0,p=[o],l=e.runWebGLProgram(a,[n],r.dtype,p,i);return{dataId:l.dataId,shape:t,dtype:l.dtype}}function q(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=e,i=y.sizeFromShape(n.shape),p=y.inferFromImplicitShape(s,i),l=y.sizeFromShape(p);y.assert(i===l,()=>`The new shape (${p}) has ${l} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`);let c=a.texData.get(n.dataId);return c.isPacked&&!ls(n.shape,p)&&!(c.texture!==null&&ls(c.shape,p))?lN(n,p,a):(a.incRef(n.dataId),{dataId:n.dataId,shape:p,dtype:n.dtype})}var cN={kernelName:ka,backendName:"webgl",kernelFunc:q};var el=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i=Math.floor(o/4)*4,p=o%4,l="sumValue += dot(values, ones);";if(e!=null){let u=1/e;l=`sumValue += dot(values * ${y.isInt(u)?u.toPrecision(2):u}, ones);`}let c="";s%o>0&&(c=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${c}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${i}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${l}
        }

        int inIdx = inOffset + ${i};
        if (${p===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${l}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${l}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${l}
        }
        setOutput(sumValue);
      }
    `}};var mm=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i="0.0",p="";e==="prod"?i="1.0":e==="min"?(i="1.0 / 1e-20",p="min"):e==="max"&&(i="-1.0 / 1e-20",p="max");let l=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?l="sumValue":e==="prod"?l="prodValue":e==="all"?l="allValue":e==="any"&&(l="anyValue");let c=Math.floor(o/4)*4,u=o%4,m=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${p}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${p}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";e==="all"?(i="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(i="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${i};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${i});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${u===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${u===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${u===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${l});
      }
    `}};function bB(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=N.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function Be(r,t,e,o){let n=bB(r.shape),s=r;for(let a=0;a<n.length;a++){let{inSize:i,windowSize:p,outSize:l}=n[a],c,u;e==="mean"?c=a===0?new el({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:l},i):new el({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:l}):c=new mm({windowSize:p,inSize:i,batchSize:r.shape[0],outSize:l},e),u=s,s=o.runWebGLProgram(c,[s],t),u.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(u)}return s}var fm=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[e[a]];this.outputShape=o,this.rank=o.length;let n=ft(this.rank),s=CB(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function CB(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var dm=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let c=0;c<o.length;c++)o[c]=t[e[c]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=ft(this.rank),s=hg("rc",this.rank),a=new Array(this.rank);for(let c=0;c<e.length;c++)a[e[c]]=s[c];let i=`vec2(${a.slice(-2).join()})`,p=`++${s[this.rank-1]} < ${o[this.rank-1]}`,l=`getChannel(getA(${a.join()}), ${i})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${l};
      if(${p}) {
        result[1] = ${l};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${l};
        if(${p}) {
          result[3] = ${l};
        }
      }
      setOutput(result);
    }
    `}};function Bo(r,t,e){let o=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new dm(r.shape,t):new fm(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}function uN(r,t,e,o){let n=t,s=r.shape.length,a=y.parseAxisParam(n,r.shape),i=a,p=N.getAxesPermutation(i,s),l=p!=null,c=r;l&&(c=Bo(r,p,o),i=N.getInnerMostAxes(i.length,s)),N.assertAxesAreInnerMostDims("sum",i,s);let[u,m]=N.computeOutAndReduceShapes(c.shape,i),f=u;e&&(f=N.expandShapeToKeepDim(u,a));let d=y.sizeFromShape(m),h=y.sizeFromShape(r.shape)/d,x=q({inputs:{x:c},attrs:{shape:[h,d]},backend:o}),b=Wn(r.dtype),w=Be(x,b,"sum",o),S=q({inputs:{x:w},attrs:{shape:f},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(w),l&&o.disposeIntermediateTensorInfo(c),S}function ds(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;return uN(n,s,a,e)}var mN={kernelName:"Sum",backendName:"webgl",kernelFunc:ds};function Pt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,a=e,i=n.shape.length,p=new Array(i);for(let c=0;c<p.length;c++)p[c]=n.shape[s[c]];let l;if(a.shouldExecuteOnCPU([n])){let u=a.texData.get(n.dataId).values,m=ms(u,n.shape,n.dtype,s,p);l=a.makeTensorInfo(p,n.dtype);let f=a.texData.get(l.dataId);f.values=m}else l=Bo(n,s,a);return l}var fN={kernelName:yo,backendName:"webgl",kernelFunc:Pt};var wg=1e3;function hs({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:i=0,activation:p=null}){let l=r.shape.length,c=t.shape.length,u=e?r.shape[l-2]:r.shape[l-1],m=o?t.shape[c-1]:t.shape[c-2],f=e?r.shape[l-1]:r.shape[l-2],d=o?t.shape[c-2]:t.shape[c-1],g=r.shape.slice(0,-2),h=t.shape.slice(0,-2),x=y.sizeFromShape(g),b=y.sizeFromShape(h),S=Er.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,d]);y.assert(u===m,()=>`Error in matMul: inner shapes (${u}) and (${m}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let v=e?[x,u,f]:[x,f,u],$=o?[b,d,m]:[b,m,d],D=q({inputs:{x:r},backend:n,attrs:{shape:v}}),A=q({inputs:{x:t},backend:n,attrs:{shape:$}}),F=[D,A],O=Math.max(x,b),L=e?D.shape[1]:D.shape[2],B=s!=null,M=a!=null,G=p==="leakyrelu",V=p!=null?so(p,!0):null,U=B||M||G||V!=null,H;if((f===1||d===1)&&L>wg&&U===!1){let K=D,X=A;e&&(K=Pt({inputs:{x:D},backend:n,attrs:{perm:[0,2,1]}}),F.push(K)),o&&(X=Pt({inputs:{x:A},backend:n,attrs:{perm:[0,2,1]}}),F.push(X));let j=d!==1,Q=d===1,Y=K;j&&(Y=q({inputs:{x:K},backend:n,attrs:{shape:[O,L,1]}}),F.push(Y));let tt=d===1?2:1,Z=X;Q&&(Z=q({inputs:{x:X},backend:n,attrs:{shape:[O,1,L]}}),F.push(Z));let rt=tl({inputs:{a:Y,b:Z},backend:n});H=ds({inputs:{x:rt},backend:n,attrs:{axis:tt,keepDims:!0}}),F.push(rt)}else{let K=Zt(r.dtype,t.dtype),X=new tp(v,$,[O,f,d],e,o,B,V,M,G),j=[D,A];if(s!=null&&j.push(s),M&&j.push(a),G){let Q=n.makeTensorInfo([],"float32",y.createScalarValue(i,"float32"));j.push(Q),F.push(Q)}H=n.runWebGLProgram(X,j,K)}let z=q({inputs:{x:H},backend:n,attrs:{shape:S}});F.push(H);for(let K of F)n.disposeIntermediateTensorInfo(K);return z}function TB(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:p,transposeB:l,activation:c,leakyreluAlpha:u}=o;return hs({a:n,b:s,transposeA:p,transposeB:l,backend:e,bias:a,preluActivationWeights:i,leakyreluAlpha:u,activation:c})}var dN={kernelName:On,backendName:"webgl",kernelFunc:TB};var hN="return abs(x);";function wB(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),a=am(s.values);return e.makeTensorInfo(o.shape,o.dtype,a)}let n;return _().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Ke(o.shape,hN):n=new be(o.shape,hN),e.runWebGLProgram(n,[o],o.dtype)}var gN={kernelName:"Abs",backendName:"webgl",kernelFunc:wB};var SB=ee+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,IB=ot({opSnippet:SB}),xN={kernelName:Uo,backendName:"webgl",kernelFunc:IB};var NB=ee+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,vB=ot({opSnippet:NB}),yN={kernelName:Ho,backendName:"webgl",kernelFunc:vB};var bN="return a + b;",kB=vt({opSnippet:bN,packedOpSnippet:bN,supportsComplex:!0,cpuKernelImpl:tI}),CN={kernelName:"Add",backendName:"webgl",kernelFunc:kB};var hm=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var gm=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function xm(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return qt({inputs:{x:o[0]},backend:e});if(o.length>_().get("WEBGL_MAX_TEXTURES_IN_SHADER")){let p=Math.floor(o.length/2),l=xm({inputs:o.slice(0,p),backend:e}),c=xm({inputs:o.slice(p),backend:e});return xm({inputs:[l,c],backend:e})}let n=o.map(p=>p.dtype).reduce((p,l)=>Zt(p,l)),s=o.map(p=>p.shape),i=_().getBool("WEBGL_PACK")?new gm(o[0].shape,s):new hm(o[0].shape,s);return e.runWebGLProgram(i,o,n)}var TN={kernelName:Is,backendName:"webgl",kernelFunc:xm};function EB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),l=p,c=N.getAxesPermutation(l,i),u=n;c!=null&&(u=Pt({inputs:{x:n},backend:e,attrs:{perm:c}}),l=N.getInnerMostAxes(l.length,i)),N.assertAxesAreInnerMostDims("all",l,i);let[m,f]=N.computeOutAndReduceShapes(u.shape,l),d=y.sizeFromShape(f),g=q({inputs:{x:u},backend:e,attrs:{shape:[-1,d]}}),h=Be(g,g.dtype,"all",e),x;if(a){let b=N.expandShapeToKeepDim(m,p);x=q({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=q({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),c!=null&&e.disposeIntermediateTensorInfo(u),x}var wN={kernelName:"All",backendName:"webgl",kernelFunc:EB};function $B(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),l=p,c=N.getAxesPermutation(l,i),u=n;c!=null&&(u=Pt({inputs:{x:n},backend:e,attrs:{perm:c}}),l=N.getInnerMostAxes(l.length,i)),N.assertAxesAreInnerMostDims("any",l,i);let[m,f]=N.computeOutAndReduceShapes(u.shape,l),d=y.sizeFromShape(f),g=q({inputs:{x:u},backend:e,attrs:{shape:[-1,d]}}),h=Be(g,g.dtype,"any",e),x;if(a){let b=N.expandShapeToKeepDim(m,p);x=q({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=q({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),c!=null&&e.disposeIntermediateTensorInfo(u),x}var SN={kernelName:"Any",backendName:"webgl",kernelFunc:$B};var ym=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:a}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let i=e==="max"?">":"<",p=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${p};
          float candidate = getA(batch, inIdx);
          if (candidate ${i} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var bm=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,y.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],a=Math.ceil(s/e);this.outputShape=t.slice(0,-1),a>1&&this.outputShape.push(a),n||this.variableNames.push("bestIndicesA");let i=this.outputShape,p=i.length,l=ft(p),c=Kt("coords",p),u,m;if(a===1){m=p+1;let A=ft(m);u=`
        ${A} sourceLocR = ${A}(${c.join()}, 0);
        ++${c[p-1]};
        ${A} sourceLocG = ${A}(${c.join()}, 0);
        ++${c[p-2]};
        ${A} sourceLocA = ${A}(${c.join()}, 0);
        --${c[p-1]};
        ${A} sourceLocB = ${A}(${c.join()}, 0);
        --${c[p-2]};`}else m=p,u=`
        ${l} sourceLocR = coords;
        ++${c[p-1]};
        ${l} sourceLocG = coords;
        ++${c[p-2]};
        ${l} sourceLocA = coords;
        --${c[p-1]};
        ${l} sourceLocB = coords;
        --${c[p-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],g=f.map(A=>"int "+A),h=Kt("sourceLocR",m-1).concat("inIdx.r"),x=Kt("sourceLocG",m-1).concat("inIdx.g"),b=Kt("sourceLocB",m-1).concat("inIdx.b"),w=Kt("sourceLocA",m-1).concat("inIdx.a"),S=o==="max"?"greaterThan":"lessThan",v=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${h.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${b.join()}),
                             getBestIndicesAChannel(${w.join()})));`,$=`vec4(
            getAChannel(${h.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${b.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${w.join()}) : 0.)`,D=n?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${D}
      void main() {
        ${l} coords = getOutputCoords();
        bool hasNextCol = ${c[p-1]} < ${i[p-1]-1};
        bool hasNextRow = ${c[p-2]} < ${i[p-2]-1};
        ${u}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${$};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${v}
          vec4 candidate = ${$};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${S}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function IN(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let a=N.computeOptimalWindowSize(s),i={windowSize:a,inSize:s,batchSize:n,outSize:Math.ceil(s/a)},p=new ym(i,e,o==null),l=[t];o!=null&&l.push(o);let c=r.runWebGLProgram(p,l,"int32");if(c.shape[1]===1)return c;let u=IN(r,t,e,c);return r.disposeIntermediateTensorInfo(c),u}function NN(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],a=N.computeOptimalWindowSize(s),i=new bm(n,a,e,o==null),p=o==null?[t]:[t,o],l=r.runWebGLProgram(i,p,"int32");if(l.shape.length===t.shape.length){let c=NN(r,t,e,l);return r.disposeIntermediateTensorInfo(l),c}return l}function Cm(r,t,e,o){let n=[e];if(N.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!_().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],a=r.texData.get(t.dataId),i=a!==null&&a.isPacked,p=t;i&&(p=r.unpackTensor(t),s.push(p));let[l,c]=N.computeOutAndReduceShapes(p.shape,n),u=y.sizeFromShape(c),m=q({inputs:{x:p},backend:r,attrs:{shape:[-1,u]}});s.push(m);let f=IN(r,m,o);s.push(f);let d=q({inputs:{x:f},backend:r,attrs:{shape:l}});return s.forEach(g=>r.disposeIntermediateTensorInfo(g)),d}return NN(r,t,o)}function RB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=Pt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=N.getInnerMostAxes(a.length,p.shape.length)),N.assertAxesAreInnerMostDims("argMax",[a[0]],p.shape.length);let c=Cm(e,p,a[0],"max");return l.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var vN={kernelName:Ns,backendName:"webgl",kernelFunc:RB};function DB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=N.getAxesPermutation(a,n.shape.length),p=n,l=[];i!=null&&(p=Pt({inputs:{x:n},backend:e,attrs:{perm:i}}),l.push(p),a=N.getInnerMostAxes(a.length,p.shape.length)),N.assertAxesAreInnerMostDims("argMin",[a[0]],p.shape.length);let c=Cm(e,p,a[0],"min");return l.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var kN={kernelName:vs,backendName:"webgl",kernelFunc:DB};var AB=ee+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,FB=ot({opSnippet:AB}),EN={kernelName:Ko,backendName:"webgl",kernelFunc:FB};var _B=ee+"return log(x + sqrt(x * x + 1.0));",OB=ot({opSnippet:_B}),$N={kernelName:qo,backendName:"webgl",kernelFunc:OB};var PB=ee+`
  return atan(x);
`,LB=ot({opSnippet:PB}),RN={kernelName:Xo,backendName:"webgl",kernelFunc:LB};var BB=Ji+`
  return atan(a, b);
`,MB=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+zr+`
  return result;
`,VB=vt({opSnippet:BB,packedOpSnippet:MB}),DN={kernelName:Yo,backendName:"webgl",kernelFunc:VB};var GB=ee+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,zB=ot({opSnippet:GB}),AN={kernelName:jo,backendName:"webgl",kernelFunc:zB};var Cr=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideHeight,p=t.strideWidth,l=t.dilationHeight,c=t.dilationWidth,u=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let g=e==="avg",h=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,b="0.0";if(g||(b="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${i}, ${p});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${u};
              wR += ${l}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${c}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?h:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let w="max",S=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(S="avgValue / count");let v=Math.floor(a/4)*4,$=a%4,D=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${w}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${i}, ${p});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${b};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${b});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${u};
            wR += ${l}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${v}; wC += 4) {
            int xC = xCCorner + wC * ${c};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              getValue(batch, xR, xC + 3 * ${c}, d)
            );

            ${D}
          }

          int xC = xCCorner + ${v};
          if (${$===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${D}
          } else if (${$===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              initializationValue,
              initializationValue
            );

            ${D}
          } else if (${$===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${c}, d),
              getValue(batch, xR, xC + 2 * ${c}, d),
              initializationValue
            );

            ${D}
          }
        }
        setOutput(${S});
      }
    `}},Mo=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideDepth,p=t.strideHeight,l=t.strideWidth,c=t.dilationDepth,u=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,d=t.effectiveFilterHeight,g=t.effectiveFilterWidth,h=t.padInfo.front,x=t.padInfo.top,b=t.padInfo.left;this.outputShape=t.outShape;let w=e==="avg",S="0.0";if(w||(S="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${i}, ${p}, ${l});
        const ivec3 pads = ivec3(${h}, ${x}, ${b});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${c}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${u}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let v="max",$=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&($="avgValue / count");let D=Math.floor(a/4)*4,A=a%4,F=`
      if (${w}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${v}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${i}, ${p}, ${l});
      const ivec3 pads = ivec3(${h}, ${x}, ${b});
      const float initializationValue = ${S};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${S});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${c}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${u}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${D}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${F}
            }

            int xC = xCCorner + ${D};
            if (${A===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${A===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${A===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${F}
            }
          }
          setOutput(${$});
        }
      }
    `}};function WB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Gr(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=N.computePool2DInfo(n.shape,s,a,l,i,p);if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))return qt({inputs:{x:n},backend:e});let u=new Cr(c,"avg",!1);return e.runWebGLProgram(u,[n],"float32")}var FN={kernelName:ks,backendName:"webgl",kernelFunc:WB};function UB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:p,dataFormat:l}=o,c=[1,1,1],u=N.computePool3DInfo(n.shape,s,a,c,i,p,l),m=new Mo(u,"avg",!1);return e.runWebGLProgram(m,[n],"float32")}var _N={kernelName:Es,backendName:"webgl",kernelFunc:UB};var Tm=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterHeight,l=t.effectiveFilterWidth,c=p-1-t.padInfo.top,u=l-1-t.padInfo.left,m=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${c}, ${u});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${p};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${l};
            wC+= ${i}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},wm=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,l=t.dilationHeight,c=t.dilationWidth,u=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,d=u-1-t.padInfo.front,g=m-1-t.padInfo.top,h=f-1-t.padInfo.left,x=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${g}, ${h});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${u};
            wD += ${p}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${l}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${c}) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function HB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:l,dimRoundingMode:c}=o,u=[1,1,1],m=N.computePool3DInfo(a.shape,i,p,u,l,c),f=new wm(m);return e.runWebGLProgram(f,[n],a.dtype)}var ON={kernelName:xl,backendName:"webgl",kernelFunc:HB};function KB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;Gr([n,s],"avgPoolGrad");let{filterSize:i,strides:p,pad:l}=o,c=N.computePool2DInfo(a.shape,i,p,1,l),u=new Tm(c);return e.runWebGLProgram(u,[n],a.dtype)}var PN={kernelName:gl,backendName:"webgl",kernelFunc:KB};function qB(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;return hs({a:n,b:s,transposeA:a,transposeB:i,backend:e})}var LN={kernelName:$s,backendName:"webgl",kernelFunc:qB};var Sm=class{constructor(t,e,o,n,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],N.assertAndGetBroadcastShape(t,e),N.assertAndGetBroadcastShape(t,o);let i="0.0";n!=null&&(N.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="1.0";s!=null&&(N.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${i};
        float scale = ${p};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var Im=class{constructor(t,e,o,n,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],N.assertAndGetBroadcastShape(t,e),N.assertAndGetBroadcastShape(t,o);let i="vec4(0.0)";n!=null&&(N.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let p="vec4(1.0)";s!=null&&(N.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),p="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${i};
        vec4 scale = ${p};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var XB=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:a,scale:i}=r;y.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:p}=e;p==null&&(p=.001);let l=[o,n,s],c=null;a!=null&&(c=a.shape,l.push(a));let u=null;i!=null&&(u=i.shape,l.push(i));let m=_().getBool("WEBGL_PACK_NORMALIZATION")?new Im(o.shape,n.shape,s.shape,c,u,p):new Sm(o.shape,n.shape,s.shape,c,u,p);return t.runWebGLProgram(m,l,l[0].dtype)},BN={kernelName:ea,backendName:"webgl",kernelFunc:XB};var Nm=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=ft(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=jB(this.rank),n,s=t.map((a,i)=>`sourceLoc.${Sg[i]} = start[${i}] + coords.${Sg[i]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},Sg=["x","y","z","w","u","v"];function jB(r){if(r===1)return"sourceLoc";if(r<=6)return Sg.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var vm=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=ft(this.rank),o=Kt("coords",this.rank),n=Kt("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,a=`getChannel(getSource(${n.join()}), ${s})`,i=`
      result.x = ${a};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${a};
        --${n[this.rank-1]};
      }
    `,p=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${a};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${a};
        }
      }
    `,l=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((c,u)=>`start[${u}]`).join()});`:t.map((c,u)=>`${n[u]} = ${o[u]} + start[${u}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${l}
        vec4 result = vec4(0.);
        ${i}
        ${p}
        setOutput(result);
      }
    `}};function YB(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),a=o.texData.get(s.dataId);Object.assign(a,n),a.refCount=1,a.shape=e,a.dtype=r.dtype;let i=se.computeFlatOffset(t,y.computeStrides(r.shape));n.slice&&(i+=n.slice.flatOffset),a.slice={flatOffset:i,origDataId:n.slice&&n.slice.origDataId||r.dataId};let p=o.dataRefCount.get(a.slice.origDataId)||1;return o.dataRefCount.set(a.slice.origDataId,p+1),s}function Tr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o,[i,p]=se.parseSliceParams(n,s,a);if(se.assertParamsValid(n,i,p),y.sizeFromShape(p)===0)return e.makeTensorInfo(p,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let u=e.texData.get(n.dataId),m=RI(u.values,i,p,n.shape,n.dtype);return e.makeTensorInfo(p,n.dtype,m)}let{isPacked:l}=e.texData.get(n.dataId),c=se.isSliceContinous(n.shape,i,p);if(l||!c){let u=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new vm(p):new Nm(p),m=[i];return e.runWebGLProgram(u,[n],n.dtype,m)}return e.uploadToGPU(n.dataId),YB(n,i,p,e)}var MN={kernelName:_a,backendName:"webgl",kernelFunc:Tr};var ZB=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;y.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((b,w)=>b*w),p=N.getReshaped(n.shape,s,i),l=N.getPermuted(p.length,s.length),c=N.getReshapedPermuted(n.shape,s,i),u=N.getSliceBeginCoords(a,s.length),m=N.getSliceSize(c,a,s.length),f=[],d=q({inputs:{x:n},backend:e,attrs:{shape:p}}),g=Pt({inputs:{x:d},backend:e,attrs:{perm:l}}),h=q({inputs:{x:g},backend:e,attrs:{shape:c}}),x=Tr({inputs:{x:h},backend:e,attrs:{begin:u,size:m}});return f.push(d),f.push(g),f.push(h),f.forEach(b=>e.disposeIntermediateTensorInfo(b)),x},VN={kernelName:Rs,backendName:"webgl",kernelFunc:ZB};function QB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.readSync(n.dataId),p=e.readSync(s.dataId),l=sm(i,p,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}var GN={kernelName:Ds,backendName:"webgl",kernelFunc:QB};function JB(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),a=e.readSync(n.dataId),i=N.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var zN={kernelName:As,backendName:"webgl",kernelFunc:JB};var tM="return float(a != b);",Ig=vt({opSnippet:tM,cpuKernelImpl:wI,dtype:"bool"}),WN={kernelName:Cn,backendName:"webgl",kernelFunc:Ig};function ao(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return qt({inputs:{x:n.complexTensorInfos.real},backend:e})}var UN={kernelName:va,backendName:"webgl",kernelFunc:ao};var eM="return float(int(x));";function HN(r,t){let e=new be(r.shape,eM),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function Ng(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return qt({inputs:{x:n},backend:e});let a=Pe(n.shape),i=Ng({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),p=$e({inputs:{real:i,imag:a},backend:e});return a.dispose(),e.disposeIntermediateTensorInfo(i),p}if(n.dtype==="complex64"){let a=ao({inputs:{input:n},backend:e}),i=Ng({inputs:{x:a},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(a),i}if(!y.hasEncodingLoss(n.dtype,s)){let a=qt({inputs:{x:n},backend:e});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let a=e.texData.get(n.dataId).values,[i,p,l]=rI(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,p,l)}if(s==="int32")return HN(n,e);if(s==="bool"){let a=e.makeTensorInfo([],"bool",y.getTypedArrayFromDType("bool",1)),p=Ig({inputs:{a:n,b:a},backend:e});return e.disposeIntermediateTensorInfo(a),p}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var KN={kernelName:ho,backendName:"webgl",kernelFunc:Ng};var qN="return ceil(x);",rM=ot({opSnippet:qN,packedOpSnippet:qN,cpuKernelImpl:oI}),XN={kernelName:Zo,backendName:"webgl",kernelFunc:rM};var km=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var Em=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function oM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:a}=o,i;_().getBool("WEBGL_PACK_CLIP")?i=new Em(n.shape):i=new km(n.shape);let p=[[s],[a]];return e.runWebGLProgram(i,[n],n.dtype,p)}var jN={kernelName:Qo,backendName:"webgl",kernelFunc:oM};var $m=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function YN(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function nM(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new $m(o.shape),a=[YN(o,n.complexTensorInfos.real),YN(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,a,a[0].dtype)}var ZN={kernelName:_s,backendName:"webgl",kernelFunc:nM};var Rm=class{constructor(t){this.outputShape=[],this.outputShape=N.computeOutShape(t,1),this.variableNames=t.map((a,i)=>`T${i}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let a=1;a<e.length;a++)e[a]=e[a-1]+t[a][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<e.length;a++){let i=e[a-1];o.push(`else if (yC < ${e[a]}) setOutput(getT${a}(yR, yC-${i}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var Am=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=N.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=ft(n),a=Kt("coords",n),i=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((g,h)=>`T${h}`);let p=new Array(t.length-1);p[0]=t[0][e];for(let g=1;g<p.length;g++)p[g]=p[g-1]+t[g][e];let l=i[e],c=i.slice(-2),u=i.join(),m=`if (${l} < ${p[0]}) {
        return getChannel(
            getT0(${u}), vec2(${c.join()}));
        }`;for(let g=1;g<p.length;g++){let h=p[g-1];m+=`
        if (${l} < ${p[g]}  && ${l} >= ${p[g-1]}) {
          return getChannel(
            getT${g}(${Dm(i,l,h)}),
            vec2(${Dm(c,l,h)}));
        }`}let f=p.length,d=p[p.length-1];m+=`
        return getChannel(
          getT${f}(${Dm(i,l,d)}),
          vec2(${Dm(c,l,d)}));`,this.userCode=`
      float getValue(${i.map(g=>"int "+g)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[n-1]} = ${a[n-1]} + 1;
        if (${a[n-1]} < ${o[n-1]}) {
          result.g = getValue(${a});
        }

        ${a[n-2]} = ${a[n-2]} + 1;
        if (${a[n-2]} < ${o[n-2]}) {
          result.a = getValue(${a});
        }

        ${a[n-1]} = ${a[n-1]} - 1;
        if (${a[n-2]} < ${o[n-2]} &&
            ${a[n-1]} < ${o[n-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function Dm(r,t,e){let o=r.indexOf(t);return r.map((s,a)=>a===o?`${s} - ${e}`:s).join()}function gs(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return qt({inputs:{x:n.complexTensorInfos.imag},backend:e})}var QN={kernelName:sa,backendName:"webgl",kernelFunc:gs};function ep(r,t,e){let o=r[0].dtype;if(o==="complex64"){let u=r.map(h=>ao({inputs:{input:h},backend:e})),m=r.map(h=>gs({inputs:{input:h},backend:e})),f=ep(u,t,e),d=ep(m,t,e),g=$e({inputs:{real:f,imag:d},backend:e});return u.forEach(h=>e.disposeIntermediateTensorInfo(h)),m.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),g}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let u=r.map(b=>{let S=[-1,y.sizeFromShape(b.shape.slice(t))];return q({inputs:{x:b},backend:e,attrs:{shape:S}})}),m=u.map(b=>({vals:e.readSync(b.dataId),shape:b.shape})),f=N.computeOutShape(u.map(b=>b.shape),1),d=u[0].shape[0]===1,g=nI(m,f,o,d),h=N.computeOutShape(r.map(b=>b.shape),t),x=e.makeTensorInfo(h,o,g);return u.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}let s=_().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(r.length>s){let u=[];for(let f=0;f<r.length;f+=s){let d=r.slice(f,f+s);u.push(ep(d,t,e))}let m=ep(u,t,e);for(let f of u)e.disposeIntermediateTensorInfo(f);return m}if(_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&r[0].shape.length>1){let u=new Am(r.map(m=>m.shape),t);return e.runWebGLProgram(u,r,o)}let{tensors2D:a,outShape:i}=sM(r,t,e),p=new Rm(a.map(u=>u.shape)),l=e.runWebGLProgram(p,a,o);a.forEach(u=>e.disposeIntermediateTensorInfo(u));let c=q({inputs:{x:l},attrs:{shape:i},backend:e});return e.disposeIntermediateTensorInfo(l),c}function sM(r,t,e){let o=N.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>q({inputs:{x:s},attrs:{shape:[-1,y.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}function vg(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(l=>l.shape);N.assertParamsConsistent(a,s);let i=N.computeOutShape(t.map(l=>l.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let p=t.filter(l=>y.sizeFromShape(l.shape)>0);return p.length===1?qt({inputs:{x:p[0]},backend:e}):ep(p,s,e)}var JN={kernelName:Os,backendName:"webgl",kernelFunc:vg};var rp=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let a=t.padInfo.top,i=t.padInfo.left,p=t.strideHeight,l=t.strideWidth,c=t.dilationHeight,u=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4,h=t.dataFormat==="channelsLast",x=h?1:2,b=h?2:3,w=h?3:1,S="",v="";o&&(n?S=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?S=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:S=`
          float activation(float x) {
            ${o}
          }
        `,v="result = activation(result);");let $=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${S}

      const ivec2 strides = ivec2(${p}, ${l});
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${w}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${b}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${c};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${u};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${h}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${g===1}) {

              if (${h}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${h}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${h}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${$}
        ${v}
        setOutput(result);
      }
    `}},Fm=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=t.dilationDepth,l=t.dilationHeight,c=t.dilationWidth,u=t.filterDepth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${i});
      const ivec3 pads = ivec3(${e}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${u}; wF++) {
          int xF = xFCorner + wF * ${p};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${l};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${c};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var op=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Rt(this.outputShape.length);let a=t.padInfo.left,i=t.strideWidth,p=t.dilationWidth,l=t.filterHeight,c=t.filterWidth,u=c,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let h=0;h<c;h++)m+=`
           vec4 xTexelC${h*2};
           int xTexelC${h*2}Ready;
           vec4 xTexelC${h*2+1};
           int xTexelC${h*2+1}Ready;
           vec4 xC${h};`;m+=`
     for (int r = 0; r < ${l}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let h=0;h<c;h++)m+=`
           xTexelC${h*2} = vec4(0.0);
           xTexelC${h*2}Ready = 0;
           xTexelC${h*2+1} = vec4(0.0);
           xTexelC${h*2+1}Ready = 0;
           xC${h} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let h=0;h<(u+1)/2;h++){let x=h*2;if(m+=`
           xC = xCCorner + ${x*p};
           `,i===1){if(x<c&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,p===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<c)){let b=a%2===0?y.nearestLargerEven(p):p;p%2===0&&a%2===1||p%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${b};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,p>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):b===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${b};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<c&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<c&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<c&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<c&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<c&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";o&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:f=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${g}
         ${d}
         setOutput(result);
       }
     `}};var _m=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=Rt(this.outputShape.length);let{dataFormat:o}=e,n=Gt(),s=o==="channelsLast",a=s?1:2,i=s?2:3,p=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,l="";for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)l+=`
          blockIndex = rc.z + ${u};
          pos = rc.y + ${c};

          ${p}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${i}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${c*2+u}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${c*2+u}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${l}

        ${n.output} = result;
      }
    `}};function Om(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function Pm({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let p=r.shape,l=o.texData.get(r.dataId),c=e.inChannels,u=p[0]*p[1]*p[2],m=e.outChannels,f=e.dataFormat==="channelsLast",d=!1,g=!1,h,x=[];if(s!=null){let S=Om(s.shape,f);S!=null&&(s=q({inputs:{x:s},backend:o,attrs:{shape:S}}),x.push(s))}if(n!=null){let S=Om(n.shape,f);S!=null&&(n=q({inputs:{x:n},backend:o,attrs:{shape:S}}),x.push(n))}if(!((u===1||m===1)&&c>wg)&&l.isPacked&&f&&l.texture!=null&&p[2]%2!==0&&y.arraysEqual(l.shape.slice(-3),p.slice(-3))){let S=p[0]*p[1]*(p[2]+1),v={dataId:r.dataId,shape:[1,S,e.inChannels],dtype:r.dtype},$=l.shape;l.shape=l.shape.slice(),l.shape[l.shape.length-2]++,y.assert(ls(l.shape,v.shape),()=>`packed reshape ${l.shape} to ${v.shape} isn't free`);let D=q({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(D);let A=hs({a:v,b:D,backend:o,transposeA:d,transposeB:g,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a}),F=o.texData.get(A.dataId);y.assert(F.isPacked,()=>"batchMatMul result is expected to be packed"),l.shape=$,F.shape=e.outShape,h=qt({inputs:{x:A},backend:o}),h.shape=e.outShape,x.push(A)}else{let S=e.outHeight*e.outWidth,v=q({inputs:{x:r},backend:o,attrs:{shape:f?[e.batchSize,S,e.inChannels]:[e.batchSize,e.inChannels,S]}}),$=q({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),D=hs({a:f?v:$,b:f?$:v,transposeA:!f,transposeB:g,backend:o,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a});h=q({inputs:{x:D},backend:o,attrs:{shape:e.outShape}}),x.push(v),x.push($),x.push(D)}for(let S of x)o.disposeIntermediateTensorInfo(S);return h}function Lm({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let{filterWidth:p,filterHeight:l,inChannels:c,outWidth:u,outHeight:m,dataFormat:f}=e,d=f==="channelsLast",g=p*l*c,h=m*u,x=[e.batchSize,g,h],b=!0,w=!1,S=[];if(s!=null){let z=Om(s.shape,d);z!=null&&(s=q({inputs:{x:s},backend:o,attrs:{shape:z}}),S.push(s))}if(n!=null){let z=Om(n.shape,d);z!=null&&(n=q({inputs:{x:n},backend:o,attrs:{shape:z}}),S.push(n))}let v=q({inputs:{x:t},backend:o,attrs:{shape:[1,g,y.sizeFromShape(t.shape)/g]}});S.push(v);let $=new _m(x,e),D=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],A=o.runWebGLProgram($,[r],"float32",D),F=q({inputs:{x:A},backend:o,attrs:{shape:x}});S.push(A),S.push(F);let O=n!=null,L=s!=null,B=i==="leakyrelu",M=i?so(i,!0):null,G=new tp(d?F.shape:v.shape,d?v.shape:F.shape,d?[e.batchSize,h,e.outChannels]:[e.batchSize,e.outChannels,h],b,w,O,M,L,B),V=d?[F,v]:[v,F];if(n&&V.push(n),L&&V.push(s),B){let z=o.makeTensorInfo([],"float32",y.createScalarValue(a,"float32"));V.push(z),S.push(z)}let U=o.runWebGLProgram(G,V,"float32"),H=q({inputs:{x:U},backend:o,attrs:{shape:e.outShape}});S.push(U);for(let z of S)o.disposeIntermediateTensorInfo(z);return H}function aM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:p,dilations:l,dimRoundingMode:c}=o,u=N.convertConv2DDataFormat(p),m=N.computeConv2DInfo(n.shape,s.shape,a,l,i,c,!1,u),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=Pm({x:n,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&u==="channelsLast"&&_().getBool("WEBGL_EXP_CONV")){let g=new op(m),h=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(g,[n,s],"float32",h)}else if(_().getBool("WEBGL_CONV_IM2COL"))f=Lm({x:n,filter:s,convInfo:m,backend:e});else{let g=new rp(m);f=e.runWebGLProgram(g,[n,s],"float32")}let d=q({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),d}var t1={kernelName:Ps,backendName:"webgl",kernelFunc:aM};var Bm=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              if (${a}) {
                float dyValue = getDy(b, yR, yC, d2);
                float xValue = getX(b, xR, xC, d1);
                dotProd += (xValue * dyValue);
              } else {
                float dyValue = getDy(b, d2, yR, yC);
                float xValue = getX(b, d1, xR, xC);
                dotProd += (xValue * dyValue);
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},Mm=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dataFormat==="channelsLast",i=e-1-t.padInfo.top,p=o-1-t.padInfo.left,l=a?1:2,c=a?2:3,u=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${u}];

        ivec2 dyCorner = ivec2(coords[${l}], coords[${c}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},Vm=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,a=t.padInfo.top,i=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${a};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${i};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Gm=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,p=e-1-t.padInfo.front,l=o-1-t.padInfo.top,c=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${l}, ${c});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function iM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:p,dimRoundingMode:l,filterShape:c}=o,u=N.convertConv2DDataFormat(p),m=N.computeConv2DInfo(n.shape,c,a,1,i,l,!1,u),f=new Bm(m);return e.runWebGLProgram(f,[n,s],"float32")}var e1={kernelName:Ls,backendName:"webgl",kernelFunc:iM};function pM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:p,dataFormat:l,dimRoundingMode:c}=o,u=N.convertConv2DDataFormat(l),m=N.computeConv2DInfo(a,s.shape,i,1,p,c,!1,u),f=new Mm(m);return e.runWebGLProgram(f,[n,s],"float32")}var r1={kernelName:Bs,backendName:"webgl",kernelFunc:pM};function lM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,l=N.computeConv3DInfo(n.shape,s.shape,a,p,i),c=new Fm(l);return e.runWebGLProgram(c,[n,s],"float32")}var o1={kernelName:Ms,backendName:"webgl",kernelFunc:lM};function cM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:p}=o,l=N.computeConv3DInfo(n.shape,p,a,1,i),c=new Vm(l);return e.runWebGLProgram(c,[n,s],"float32")}var n1={kernelName:yl,backendName:"webgl",kernelFunc:cM};function uM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:p}=o,l=N.computeConv3DInfo(p,s.shape,i,1,a),c=new Gm(l);return e.runWebGLProgram(c,[n,s],"float32")}var s1={kernelName:Vs,backendName:"webgl",kernelFunc:uM};var mM=lr+`
  return cos(x);
`,fM=ot({opSnippet:mM}),a1={kernelName:"Cos",backendName:"webgl",kernelFunc:fM};var dM=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,hM=ot({opSnippet:dM}),i1={kernelName:Jo,backendName:"webgl",kernelFunc:hM};var zm=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,i,p,l]=t,[c]=e,[u,m]=o;this.outputShape=[c,u,m,l];let f=n==="bilinear"?1:0,[d,g]=[`${i-1}.0`,`${p-1}.0`],[h,x,b]=u>1?[`${(i-1)/(u-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[w,S,v]=m>1?[`${(p-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${h});
      const float width_ratio = float(${w});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${S};

        float in_y = ${b};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${v};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var gM=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:p,extrapolationValue:l}=o,c=new zm(n.shape,s.shape,i,p,l);return e.runWebGLProgram(c,[n,s,a],"float32")},p1={kernelName:Ws,backendName:"webgl",kernelFunc:gM};var xs;(function(r){r.Prod="*",r.Sum="+"})(xs||(xs={}));var rl=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===xs.Prod?"1.0":"0.0",i=o?a:`getX(${l1(s,"coords",this.op)})`,p=this.outputShape[this.outputShape.length-1],l="",c="";o?(l=n?`end != ${p-1}`:"end != 0",c=n?"end + 1":"end - 1"):(l=n?`end + pow2 < ${p}`:"end >= pow2",c=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${ft(s)} coords = getOutputCoords();
        int end = ${c1(s,"coords",this.op)};
        float val = ${i};
        int pow2 = int(pow(2.0, index));
        if (${l}) {
          int idx = ${c};
          ${c1(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${l1(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function l1(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function c1(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function Wm(r,t,e,o,n,s){let a=t.shape.length,i=N.getAxesPermutation([o],a),p=t;i!=null&&(p=Pt({inputs:{x:t},backend:e,attrs:{perm:i}}));let l=N.getInnerMostAxes(1,a)[0];if(l!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let c=p.shape[l],u=qt({inputs:{x:p},backend:e});for(let m=0;m<=Math.ceil(Math.log2(c))-1;m++){let f=new rl(r,p.shape,!1,s),d=[[m]],g=u;u=e.runWebGLProgram(f,[u],u.dtype,d),e.disposeIntermediateTensorInfo(g)}if(n){let m=new rl(r,p.shape,n,s),f=u;u=e.runWebGLProgram(m,[u],u.dtype),e.disposeIntermediateTensorInfo(f)}if(i!=null){let m=N.getUndoAxesPermutation(i),f=Pt({inputs:{x:u},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),f}return u}function xM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Wm(xs.Prod,n,e,s,a,i)}var u1={kernelName:Gs,backendName:"webgl",kernelFunc:xM};function yM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return Wm(xs.Sum,n,e,s,a,i)}var m1={kernelName:zs,backendName:"webgl",kernelFunc:yM};function bM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let p=e.readSync(n.dataId),l=e.readSync(s.dataId),c=sm(p,l,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,c)}else if(n.shape.length===2){let p=e.bufferSync(n),l=e.bufferSync(s),c=eI(p,l,a,i);return e.makeTensorInfo(c.shape,s.dtype,c.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var f1={kernelName:Us,backendName:"webgl",kernelFunc:bM};var Um=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function CM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o,i=n.shape[0],p=a==="NHWC"?n.shape[1]:n.shape[2],l=a==="NHWC"?n.shape[2]:n.shape[3],c=a==="NHWC"?n.shape[3]:n.shape[1],u=p*s,m=l*s,f=c/(s*s),d=a==="NHWC"?[i,u,m,f]:[i,f,u,m],g=new Um(d,s,a);return e.runWebGLProgram(g,[n],n.dtype)}var d1={kernelName:Hs,backendName:"webgl",kernelFunc:CM};var np=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Rt(this.outputShape.length);let a=t.filterHeight,i=t.filterWidth,p=t.outChannels/t.inChannels,l="",c="";o&&(n?l=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?l=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:l=`
          float activation(float x) {
            ${o}
          }
        `,c="result = activation(result);");let u=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${l}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${p};
        int q = d2 - d1 * ${p};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${i}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${u}
        ${c}
        setOutput(result);
      }
    `}};var sp=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Rt(this.outputShape.length);let a=t.outChannels/t.inChannels,i=t.padInfo.left,p=t.strideWidth,l=t.dilationWidth,c=t.filterHeight,u=t.filterWidth,m=u,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<u;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${c}; r++) {
      `;for(let x=0;x<u;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let b=x*2;if(f+=`
          xC = xCCorner + ${b*l};
          `,p===1){if(b<u&&(i%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }
              `,l===1&&b>0?f+=`
                xC${b} = vec4(xTexelC${b-2}.zw, xTexelC${b}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${b} = vec4(previous.zw, xTexelC${b}.xy);
                  } else {
                    xC${b} = vec4(0.0, 0.0, xTexelC${b}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xC${b} = xTexelC${b};
                `,b+1<u)){let w=i%2===0?y.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${w};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                    xTexelC${b+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${b+1}.zw = vec2(0.0);
                    }
                    xTexelC${b+1}Ready = 1;
                  }
                  `,l>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${b+1} = vec4(previous.zw, xTexelC${b+1}.xy);
                    } else {
                     xC${b+1} = vec4(0.0, 0.0, xTexelC${b+1}.xy);
                    }
                    `:f+=`
                    xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.xy);
                    `):w===1?f+=`
                    xC${b+1} = xTexelC${b};
                    `:f+=`
                    xCOffset = xC + ${w};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                      xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${b+1}.zw = vec2(0.0);
                      }
                      xTexelC${b+1}Ready = 1;
                    }

                    xC${b+1} = xTexelC${b+1};
                    `}}else b<u&&(i%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.0);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
              `,b+1<u&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${b+1} = vec4(xTexelC${b+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(
                  xTexelC${b}.xy, xTexelC${b+1}.xy);
              `,b+1<u&&(f+=`
                  xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
                `)));b<u&&(f+=`
            wTexel = getW(r, ${b}, d1, q);
            dotProd += xC${b} * vec4(wTexel.xz, wTexel.xz);
          `,b+1<u&&(f+=`
              wTexel = getW(r, ${b+1}, d1, q);
              dotProd += xC${b+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",g="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,g="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${h}
        ${g}
        setOutput(result);
      }
    `}};function TM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p,dimRoundingMode:l}=o,c=p;c==null&&(c=[1,1]),y.assert(N.eitherStridesOrDilationsAreOne(a,c),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${c}'`);let u=N.computeConv2DInfo(n.shape,s.shape,a,c,i,l,!0),m;_().getBool("WEBGL_PACK_DEPTHWISECONV")&&u.strideWidth<=2&&u.outChannels/u.inChannels===1?m=new sp(u):m=new np(u);let f=[[u.padInfo.top,u.padInfo.left],[u.strideHeight,u.strideWidth],[u.dilationHeight,u.dilationWidth],[u.inHeight,u.inWidth]];return e.runWebGLProgram(m,[n,s],"float32",f)}var h1={kernelName:Ks,backendName:"webgl",kernelFunc:TM};var Hm=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Km=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=e-1-t.padInfo.top,i=o-1-t.padInfo.left,p=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${p}; dm++) {
              int d2 = d1 * ${p} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function wM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,filterShape:c}=o,u=N.computeConv2DInfo(n.shape,c,a,i,p,l,!0),m=new Hm(u);return e.runWebGLProgram(m,[n,s],"float32")}var g1={kernelName:qs,backendName:"webgl",kernelFunc:wM};function SM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:p,dimRoundingMode:l,inputShape:c}=o,u=N.computeConv2DInfo(c,s.shape,a,i,p,l,!0),m=new Km(u);return e.runWebGLProgram(m,[n,s],"float32")}var x1={kernelName:Xs,backendName:"webgl",kernelFunc:SM};var qm=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function IM(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=y.sizeFromShape(o.shape),a=q({inputs:{x:o},backend:e,attrs:{shape:[s]}}),i=new qm(s),p=e.runWebGLProgram(i,[a],a.dtype),l=q({inputs:{x:p},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(p),l}var y1={kernelName:js,backendName:"webgl",kernelFunc:IM};var Xm=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:a,filterHeight:i,filterWidth:p,dilationHeight:l,dilationWidth:c}=t,{top:u,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${u}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${i}; h++) {
          int hIn = hBeg + h * ${l};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${p}; w++) {
              int wIn = wBeg + w * ${c};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function NM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:p}=o,l=N.computeDilation2DInfo(n.shape,s.shape,a,i,"NHWC",p),c,u=new Xm(l);c=e.runWebGLProgram(u,[n,s],"float32");let m=q({inputs:{x:c},backend:e,attrs:{shape:l.outShape}});return e.disposeIntermediateTensorInfo(c),m}var b1={kernelName:Ys,backendName:"webgl",kernelFunc:NM};function vM(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:p}=N.decodeEinsumEquation(n,s.length);N.checkEinsumDimSizes(a.length,p,s);let{path:l,steps:c}=N.getEinsumComputePath(i,p),u=c.length,m=null,f=a.length,d=[];for(let g=0;g<u;++g){for(let h of c[g]){let{permutationIndices:x,expandDims:b}=N.getEinsumPermutation(f,p[h]),w;N.isIdentityPermutation(x)?w=s[h]:(w=Pt({inputs:{x:s[h]},backend:e,attrs:{perm:x}}),d.push(w));let S=w.shape.slice();for(let v=0;v<b.length;++v)S.splice(b[v],0,1);y.arraysEqual(w.shape,S)||(w=q({inputs:{x:w},backend:e,attrs:{shape:S}}),d.push(w)),m===null?m=w:(m=tl({inputs:{a:w,b:m},backend:e}),d.push(m))}g<u-1&&(l[g]>=0&&(m=ds({inputs:{x:m},backend:e,attrs:{axis:l[g]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var C1={kernelName:Zs,backendName:"webgl",kernelFunc:vM};var kM="return (x >= 0.0) ? x : (exp(x) - 1.0);",EM=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,$M=ot({opSnippet:kM,packedOpSnippet:EM}),T1={kernelName:"Elu",backendName:"webgl",kernelFunc:$M};var RM="return (b >= 1.0) ? a : a * (b + 1.0);",DM=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,AM=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new pr(DM,o.shape,n.shape):new qe(RM,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},w1={kernelName:bl,backendName:"webgl",kernelFunc:AM};var FM=`
  return vec4(equal(a, b));
`,_M="return float(a == b);",OM=vt({opSnippet:_M,packedOpSnippet:FM,dtype:"bool",cpuKernelImpl:sI}),S1={kernelName:en,backendName:"webgl",kernelFunc:OM};var PM=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${N.ERF_P};
  float a1 = ${N.ERF_A1};
  float a2 = ${N.ERF_A2};
  float a3 = ${N.ERF_A3};
  float a4 = ${N.ERF_A4};
  float a5 = ${N.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,LM=ot({opSnippet:PM}),I1={kernelName:"Erf",backendName:"webgl",kernelFunc:LM};var BM=lr+`
  return exp(x);
`,MM=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,kg=ot({opSnippet:BM,packedOpSnippet:MM,cpuKernelImpl:aI,dtype:"float32"}),N1={kernelName:"Exp",backendName:"webgl",kernelFunc:kg};function jm(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,a=s.shape.length,i=s.shape.slice(),p=n;return n<0&&(y.assert(-(a+1)<=n,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),p=a+n+1),i.splice(p,0,1),q({inputs:{x:s},backend:o,attrs:{shape:i}})}var v1={kernelName:Qs,backendName:"webgl",kernelFunc:jm};var k1="return exp(x) - 1.0;",VM=ot({opSnippet:k1,packedOpSnippet:k1,cpuKernelImpl:iI}),E1={kernelName:rn,backendName:"webgl",kernelFunc:VM};var ol=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=o?`${n}.0`:"1.0",i;if(t==="real")i="return real * expR - imag * expI;";else if(t==="imag")i="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${i}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function Ym(r,t,e){let o=e.texData.get(r.dataId),n=y.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=n/s,i=q({inputs:{x:r},backend:e,attrs:{shape:[a,s]}}),p=i.shape,l=new ol("real",p,t),c=new ol("imag",p,t),u=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:p},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:p}],m=e.runWebGLProgram(l,u,"float32"),f=e.runWebGLProgram(c,u,"float32"),d=$e({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let g=q({inputs:{x:d},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(d),g}function GM(r){let{inputs:t,backend:e}=r,{input:o}=t;return Ym(o,!1,e)}var $1={kernelName:"FFT",backendName:"webgl",kernelFunc:GM};var Zm=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function io(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||y.inferDtype(n),s==="string"){let a=y.getArrayFromDType(s,y.sizeFromShape(o));return a.fill(n),t.makeTensorInfo(o,s,a)}else{let a=new Zm(o,n),i=[[n]];return t.runWebGLProgram(a,[],s,i)}}var R1={kernelName:Js,backendName:"webgl",kernelFunc:io};var Qm=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var D1={kernelName:ta,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new Qm(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}};var A1="return floor(x);",zM=ot({opSnippet:A1,packedOpSnippet:A1,cpuKernelImpl:pI}),F1={kernelName:on,backendName:"webgl",kernelFunc:zM};var WM=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,UM=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,HM=vt({opSnippet:WM,packedOpSnippet:UM,dtype:"int32"}),_1={kernelName:nn,backendName:"webgl",kernelFunc:HM};var Jm=class{constructor(t){this.variableNames=["A"];let e=Gt(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var tf=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=Gt(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var O1={kernelName:bx,backendName:"webgl",kernelFunc:KM},ap,Eg=_().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function KM(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,a=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,i=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[p,l]=a?[n.videoWidth,n.videoHeight]:[n.width,n.height],c=[l,p],u=[l,p,s];if(i||a){let g=_().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(ap==null||g!==Eg)&&(Eg=g,ap=document.createElement("canvas").getContext("2d",{willReadFrequently:Eg})),ap.canvas.width=p,ap.canvas.height=l,ap.drawImage(n,0,0,p,l),n=ap.canvas}let m=e.makeTensorInfo(c,"int32");e.texData.get(m.dataId).usage=ge.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),n);let f=_().getBool("WEBGL_PACK")?new tf(u):new Jm(u),d=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),d}function qM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dataFormat:c,dilations:u,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=N.convertConv2DDataFormat(c),h=N.computeConv2DInfo(n.shape,s.shape,p,u,l,m,!1,g),x,b=[],w=a!=null,S=i!=null,v=f==="leakyrelu",$=()=>{let A=[n,s],F=(O,L)=>{if(L==="NCHW"&&O.shape.length===1&&O.shape[0]!==1){let B=q({inputs:{x:O},backend:e,attrs:{shape:[O.shape[0],1,1]}});return b.push(B),B}return O};if(w&&A.push(F(a,c)),S&&A.push(F(i,c)),v){let O=e.makeTensorInfo([],"float32",y.createScalarValue(d,"float32"));A.push(O),b.push(O)}return A};if(h.filterHeight===1&&h.filterWidth===1&&h.dilationHeight===1&&h.dilationWidth===1&&h.strideHeight===1&&h.strideWidth===1&&(h.padInfo.type==="SAME"||h.padInfo.type==="VALID"))x=Pm({x:n,filter:s,convInfo:h,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else if(h.strideWidth<=2&&g==="channelsLast"&&_().getBool("WEBGL_EXP_CONV")){let A=f?so(f,!0):null,F=new op(h,w,A,S,v),O=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],L=$();x=e.runWebGLProgram(F,L,"float32",O)}else if(_().getBool("WEBGL_CONV_IM2COL"))x=Lm({x:n,filter:s,convInfo:h,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else{let A=f?so(f,!1):null,F=new rp(h,w,A,S,v),O=$();x=e.runWebGLProgram(F,O,"float32")}let D=q({inputs:{x},backend:e,attrs:{shape:h.outShape}});return b.push(x),b.forEach(A=>e.disposeIntermediateTensorInfo(A)),D}var P1={kernelName:Pn,backendName:"webgl",kernelFunc:qM};function XM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:p,pad:l,dilations:c,dimRoundingMode:u,activation:m,leakyreluAlpha:f}=o,d=[],g=c;g==null&&(g=[1,1]),y.assert(N.eitherStridesOrDilationsAreOne(p,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${p} and dilations '${g}'`);let h=N.computeConv2DInfo(n.shape,s.shape,p,g,l,u,!0),x=_().getBool("WEBGL_PACK_DEPTHWISECONV")&&h.strideWidth<=2&&h.outChannels/h.inChannels===1,b=m?so(m,x):null,w=[n,s],S=a!=null,v=i!=null,$=m==="leakyrelu";if(S&&w.push(a),v&&w.push(i),$){let O=e.makeTensorInfo([],"float32",y.createScalarValue(f,"float32"));w.push(O),d.push(O)}let D;x?D=new sp(h,S,b,v,$):D=new np(h,S,b,v,$);let A=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],F=e.runWebGLProgram(D,w,"float32",A);return d.forEach(O=>e.disposeIntermediateTensorInfo(O)),F}var L1={kernelName:Ln,backendName:"webgl",kernelFunc:XM};var ef=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=ft(o.length),a=`
    int index;`;for(let i=0;i<this.sliceDim;i++)a+=`
          index = round(getIndices(coords[0], ${i}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[i]};
          flattenIndex += index * ${this.strides[i]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function jM(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,a=s[s.length-1],i=y.sizeFromShape(o.shape),[p,l,c,u]=N.prepareAndValidate(o,n),m=q({inputs:{x:n},backend:e,attrs:{shape:[l,a]}}),f=q({inputs:{x:o},backend:e,attrs:{shape:[y.sizeFromShape(o.shape)/c,c]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=e.readSync(n.dataId),b=e.bufferSync(o),w=lI(x,b,o.dtype,l,a,c,u,o.shape,i);return e.makeTensorInfo(p,o.dtype,w.values)}let d=new ef(a,u,[l,c],o.shape),g=e.runWebGLProgram(d,[f,m],f.dtype),h=q({inputs:{x:g},backend:e,attrs:{shape:p}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(g),h}var B1={kernelName:oa,backendName:"webgl",kernelFunc:jM};var rf=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=ft(this.rank),n=YM(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function YM(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}function $g(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o,p=y.parseAxisParam(a,n.shape)[0];if(_().get("DEBUG")){let b=e.readSync(s.dataId),w=n.shape[p];for(let S=0;S<b.length;++S){let v=b[S];y.assert(v<=w-1&&v>=0,()=>`GatherV2: the index value ${v} is not in [0, ${w-1}]`)}}let l=N.segment_util.collectGatherOpShapeInfo(n,s,p,i),c=y.sizeFromShape(s.shape),u=[],m=q({inputs:{x:n},backend:e,attrs:{shape:[l.batchSize,l.outerSize,l.dimSize,l.sliceSize]}}),f=q({inputs:{x:s},backend:e,attrs:{shape:[l.batchSize,c/l.batchSize]}});u.push(m),u.push(f);let d=[l.batchSize,l.outerSize,c/l.batchSize,l.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let b=e.bufferSync(f),w=e.bufferSync(m),S=cI(w,b,d);return u.forEach(v=>e.disposeIntermediateTensorInfo(v)),e.makeTensorInfo(l.outputShape,S.dtype,S.values)}let g=new rf(m.shape,d),h=e.runWebGLProgram(g,[m,f],m.dtype);u.push(h);let x=q({inputs:{x:h},backend:e,attrs:{shape:l.outputShape}});return u.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}var M1={kernelName:ra,backendName:"webgl",kernelFunc:$g};var ZM="return float(a > b);",QM=`
  return vec4(greaterThan(a, b));
`,JM=vt({opSnippet:ZM,packedOpSnippet:QM,cpuKernelImpl:uI,dtype:"bool"}),V1={kernelName:sn,backendName:"webgl",kernelFunc:JM};var tV="return float(a >= b);",eV=`
  return vec4(greaterThanEqual(a, b));
`,rV=vt({opSnippet:tV,packedOpSnippet:eV,dtype:"bool",cpuKernelImpl:mI}),G1={kernelName:an,backendName:"webgl",kernelFunc:rV};function oV(r){let{inputs:t,backend:e}=r,{input:o}=t;return Ym(o,!0,e)}var z1={kernelName:na,backendName:"webgl",kernelFunc:oV};var nV="return float(!isnan(x) && !isinf(x));",sV=ot({opSnippet:nV,dtype:"bool"}),W1={kernelName:pn,backendName:"webgl",kernelFunc:sV};var aV="return float(isinf(x));",iV=ot({opSnippet:aV,dtype:"bool"}),U1={kernelName:ln,backendName:"webgl",kernelFunc:iV};var pV="return float(isnan(x));",lV=ot({opSnippet:pV,dtype:"bool"}),H1={kernelName:cn,backendName:"webgl",kernelFunc:lV};var cV="return float(a < b);",uV=`
  return vec4(lessThan(a, b));
`,mV=vt({opSnippet:cV,packedOpSnippet:uV,cpuKernelImpl:fI,dtype:"bool"}),K1={kernelName:un,backendName:"webgl",kernelFunc:mV};var fV="return float(a <= b);",dV=`
  return vec4(lessThanEqual(a, b));
`,hV=vt({opSnippet:fV,packedOpSnippet:dV,cpuKernelImpl:dI,dtype:"bool"}),q1={kernelName:mn,backendName:"webgl",kernelFunc:hV};function gV(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=hI(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var X1={kernelName:ia,backendName:"webgl",kernelFunc:gV};var xV=lr+`
  return x < 0.0 ? 0./0. : log(x);
`,yV=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,bV=ot({opSnippet:xV,packedOpSnippet:yV,cpuKernelImpl:gI}),j1={kernelName:"Log",backendName:"webgl",kernelFunc:bV};var CV=lr+`
  return log(1.0 + x);
`,TV=ot({opSnippet:CV}),Y1={kernelName:fn,backendName:"webgl",kernelFunc:TV};var wV="return float(a >= 1.0 && b >= 1.0);",SV=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,IV=vt({opSnippet:wV,packedOpSnippet:SV,dtype:"bool"}),Z1={kernelName:dn,backendName:"webgl",kernelFunc:IV};var NV="return float(!(x >= 1.0));",vV=ot({opSnippet:NV}),Q1={kernelName:hn,backendName:"webgl",kernelFunc:vV};var kV="return float(a >= 1.0 || b >= 1.0);",EV=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,$V=vt({opSnippet:kV,packedOpSnippet:EV,dtype:"bool"}),J1={kernelName:gn,backendName:"webgl",kernelFunc:$V};var of=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let a=e,i=t[3]-1;this.outputShape=t;let p,l=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${l})`:s===1?p=`1.0/(${l})`:p=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${i}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${p};
        setOutput(val);
      }
    `}};var nf=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=e,i=t[3]-1;this.outputShape=t;let p,l=`float(${o}) + float(${n}) * sum`;s===.5?p=`inversesqrt(${l})`:s===1?p=`1.0/(${l})`:p=`exp(log(${l}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${i}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${p};
        setOutput(result);
      }
    `}};var RV=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:p}=o,l=_().getBool("WEBGL_PACK_NORMALIZATION")?new nf(n.shape,s,a,i,p):new of(n.shape,s,a,i,p);return e.runWebGLProgram(l,[n],n.dtype)},tv={kernelName:"LRN",backendName:"webgl",kernelFunc:RV};var sf=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b ,r ,c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var DV=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:p,alpha:l,beta:c}=o,u=new sf(n.shape,i,p,l,c);return e.runWebGLProgram(u,[n,s,a],n.dtype)},ev={kernelName:Cl,backendName:"webgl",kernelFunc:DV};function rv(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=q({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=Be(i,r.dtype,"max",o),l=q({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),l}function Rg(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),l=p,c=N.getAxesPermutation(l,i),u=c!=null,m=e.shouldExecuteOnCPU([n]),f=n;if(u){if(m){let w=e.texData.get(f.dataId).values,S=new Array(i);for(let D=0;D<S.length;D++)S[D]=n.shape[c[D]];let v=ms(w,n.shape,n.dtype,c,S);f=e.makeTensorInfo(S,n.dtype);let $=e.texData.get(f.dataId);$.values=v}else f=Bo(n,c,e);l=N.getInnerMostAxes(l.length,i)}N.assertAxesAreInnerMostDims("max",l,i);let[d,g]=N.computeOutAndReduceShapes(f.shape,l),h=d;a&&(h=N.expandShapeToKeepDim(d,p));let x;if(m){let w=e.texData.get(f.dataId).values,S=xI(w,y.sizeFromShape(g),h,n.dtype);x=e.makeTensorInfo(h,n.dtype);let v=e.texData.get(x.dataId);v.values=S}else x=rv(f,g,h,e);return u&&e.disposeIntermediateTensorInfo(f),x}var ov={kernelName:"Max",backendName:"webgl",kernelFunc:Rg};var AV=Ji+`
  return max(a, b);
`,FV=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+zr+`
  return result;
`,_V=vt({opSnippet:AV,packedOpSnippet:FV,cpuKernelImpl:yI}),nv={kernelName:xn,backendName:"webgl",kernelFunc:_V};function OV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Gr(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:p}=o,l=1;y.assert(N.eitherStridesOrDilationsAreOne(a,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let c=N.computePool2DInfo(n.shape,s,a,l,i,p);if(c.filterWidth===1&&c.filterHeight===1&&y.arraysEqual(c.inShape,c.outShape))return qt({inputs:{x:n},backend:e});let u=new Cr(c,"max",!1);return e.runWebGLProgram(u,[n],n.dtype)}var sv={kernelName:pa,backendName:"webgl",kernelFunc:OV};function PV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dataFormat:p,dimRoundingMode:l}=o,c=[1,1,1],u=N.computePool3DInfo(n.shape,s,a,c,i,l,p),m=new Mo(u,"max",!1);return e.runWebGLProgram(m,[n],n.dtype)}var av={kernelName:la,backendName:"webgl",kernelFunc:PV};var af=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,a=t.effectiveFilterWidth,i=s-1-t.padInfo.top,p=a-1-t.padInfo.left,l=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${p});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${l} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},pf=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,a=t.dilationHeight,i=t.dilationWidth,p=t.effectiveFilterDepth,l=t.effectiveFilterHeight,c=t.effectiveFilterWidth,u=p-1-t.padInfo.front,m=l-1-t.padInfo.top,f=c-1-t.padInfo.left,d=p*l*c-1;this.userCode=`
      const ivec3 pads = ivec3(${u}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${l};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${c};
                wC += ${i}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${l} * ${c} +
                  wR * ${c} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function LV(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:p,pad:l,dimRoundingMode:c}=o,u=[1,1,1],m=N.computePool3DInfo(a.shape,i,p,u,l,c),f=new Mo(m,"max",!0),d=e.runWebGLProgram(f,[a],a.dtype),g=new pf(m),h=e.runWebGLProgram(g,[n,d],a.dtype);return e.disposeIntermediateTensorInfo(d),h}var iv={kernelName:wl,backendName:"webgl",kernelFunc:LV};function BV(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;Gr([s,a],"maxPoolGrad");let{filterSize:p,strides:l,pad:c,dimRoundingMode:u}=o,m=N.computePool2DInfo(i.shape,p,l,1,c,u),f=!0,d=new Cr(m,"max",f),g=e.runWebGLProgram(d,[i],i.dtype),h=new af(m),x=e.runWebGLProgram(h,[n,g],i.dtype);return e.disposeIntermediateTensorInfo(g),x}var pv={kernelName:Tl,backendName:"webgl",kernelFunc:BV};function lv(r,t,e,o){let n=new Cr(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new Cr(e,"max",!0,!0,t);let a=o.runWebGLProgram(n,[r],"float32");return[s,a]}var cv={kernelName:ca,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,p=e;y.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let l=[1,1];y.assert(N.eitherStridesOrDilationsAreOne(s,l),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${l}'`);let c=N.computePool2DInfo(o.shape,n,s,l,a),[u,m]=lv(o,i,c,p);return[u,m]}};function uv(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=q({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),p=Be(i,"float32","mean",o),l=q({inputs:{x:p},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(p),l}var mv={kernelName:ua,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,a=e,i=o.shape.length,p=y.parseAxisParam(s,o.shape),l=p,c=N.getAxesPermutation(l,i),u=c!=null,m=a.shouldExecuteOnCPU([o]),f=[],d=o;if(u){if(m){let S=a.texData.get(d.dataId).values,v=new Array(i);for(let A=0;A<v.length;A++)v[A]=o.shape[c[A]];let $=ms(S,o.shape,o.dtype,c,v);d=a.makeTensorInfo(v,o.dtype);let D=a.texData.get(d.dataId);D.values=$}else d=Bo(o,c,a);f.push(d),l=N.getInnerMostAxes(l.length,i)}N.assertAxesAreInnerMostDims("sum",l,i);let[g,h]=N.computeOutAndReduceShapes(d.shape,l),x=g;n&&(x=N.expandShapeToKeepDim(g,p));let b=uv(d,h,x,a);for(let w of f)a.disposeIntermediateTensorInfo(w);return b}};function MV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=y.parseAxisParam(s,n.shape),l=p,c=N.getAxesPermutation(l,i),u=n;c!=null&&(u=Pt({inputs:{x:n},backend:e,attrs:{perm:c}}),l=N.getInnerMostAxes(l.length,n.shape.length)),N.assertAxesAreInnerMostDims("min",l,i);let[m,f]=N.computeOutAndReduceShapes(u.shape,l),d=y.sizeFromShape(f),g=q({inputs:{x:u},backend:e,attrs:{shape:[-1,d]}}),h=Be(g,g.dtype,"min",e),x;if(a){let b=N.expandShapeToKeepDim(m,p);x=q({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=q({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),c!=null&&e.disposeIntermediateTensorInfo(u),x}var fv={kernelName:"Min",backendName:"webgl",kernelFunc:MV};var VV=Ji+`
  return min(a, b);
`,GV=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+zr+`
  return result;
`,zV=vt({opSnippet:VV,packedOpSnippet:GV,cpuKernelImpl:bI}),dv={kernelName:yn,backendName:"webgl",kernelFunc:zV};var lf=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((c,u)=>c[0]+t[u]+c[1]);let n=t.length,s=ft(n),a=e.map(c=>c[0]).join(","),i=e.map((c,u)=>c[0]+t[u]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),l=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${l};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${l};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${l};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${l};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${p}));
      }
    `}};var cf=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,g)=>d[0]+t[g]+d[1]);let n=t.length,s=ft(n),a=e.map(d=>d[0]).join(","),i=e.map((d,g)=>d[0]+t[g]).join(","),p=Kt("rc",n),l=Kt("source",n),c=`${p[n-1]} < ${this.outputShape[n-1]}`,u=n===1?"source":`vec2(${l.slice(-2).join()})`,m=o==="reflect"?0:1,f="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${l.join()}), ${u});
        ${p[n-1]} += 1;
        if(${c}) {
          ${d}
          result[1] = getChannel(getX(${l.join()}), ${u});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${l.join()}), ${u});
        ${p[n-1]} += 1;
        if(${c}) {
          ${d}
          result[1] = getChannel(getX(${l.join()}), ${u});
        }
        rc = outputLoc;
        ${p[n-2]} += 1;
        if(${p[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${l.join()}), ${u});
          ${p[n-1]} += 1;
          if(${c}) {
            ${d}
            result[3] = getChannel(getX(${l.join()}), ${u});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var WV=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,a=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new cf(o.shape,n,s):new lf(o.shape,n,s);return t.runWebGLProgram(a,[o],o.dtype)},hv={kernelName:ma,backendName:"webgl",kernelFunc:WV};var UV=`if (b == 0.0) return NAN;
  return mod(a, b);`,HV=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+zr+`
  return result;
`,KV=vt({opSnippet:UV,packedOpSnippet:HV}),gv={kernelName:"Mod",backendName:"webgl",kernelFunc:KV};var uf=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};var qV=`
if (a == b) {
  return 1.0;
};
return a / b;`,XV=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,Dg=vt({opSnippet:qV,packedOpSnippet:XV,checkOutOfBounds:!0}),xv={kernelName:tn,backendName:"webgl",kernelFunc:Dg};var yv="return a - b;",Ag=vt({opSnippet:yv,packedOpSnippet:yv,supportsComplex:!0,cpuKernelImpl:BI}),bv={kernelName:"Sub",backendName:"webgl",kernelFunc:Ag};function Fg(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=y.parseAxisParam([s],n.shape),i=Rg({inputs:{x:n},backend:e,attrs:{reductionIndices:a,keepDims:!1}}),p=N.expandShapeToKeepDim(i.shape,a),l=q({inputs:{x:i},backend:e,attrs:{shape:p}}),c=Ag({inputs:{a:n,b:l},backend:e}),u=kg({inputs:{x:c},backend:e}),m=ds({inputs:{x:u},backend:e,attrs:{axis:a,keepDims:!1}}),f=q({inputs:{x:m},backend:e,attrs:{shape:p}}),d=Dg({inputs:{a:u,b:f},backend:e});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}var Cv={kernelName:La,backendName:"webgl",kernelFunc:Fg};function jV(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o,p=i?n:Fg({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),l=p.shape[0],c=p.shape[1],u=new uf(l,c,s),m=[[a]],f=e.runWebGLProgram(u,[p],"int32",m);return i||e.disposeIntermediateTensorInfo(p),f}var Tv={kernelName:fa,backendName:"webgl",kernelFunc:jV};var YV=ee+`
  return -x;
`,ZV=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function QV(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[a,i]=TI(s.values,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,a)}let n;return _().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Ke(o.shape,ZV):n=new be(o.shape,YV),e.runWebGLProgram(n,[o],o.dtype)}var wv={kernelName:"Neg",backendName:"webgl",kernelFunc:QV};var JV=de.nonMaxSuppressionV3Impl;function tG(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p}=o,l=e.readSync(n.dataId),c=e.readSync(s.dataId),{selectedIndices:u}=JV(l,c,a,i,p);return e.makeTensorInfo([u.length],"int32",new Int32Array(u))}var Sv={kernelName:da,backendName:"webgl",kernelFunc:tG};var eG=de.nonMaxSuppressionV4Impl;function rG(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,padToMaxOutputSize:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=eG(c,u,a,i,p,l);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var Iv={kernelName:ha,backendName:"webgl",kernelFunc:rG};var oG=de.nonMaxSuppressionV5Impl;function nG(r){N.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:p,softNmsSigma:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),m=a,f=i,d=p,g=l,{selectedIndices:h,selectedScores:x}=oG(c,u,m,f,d,g);return[e.makeTensorInfo([h.length],"int32",new Int32Array(h)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var Nv={kernelName:ga,backendName:"webgl",kernelFunc:nG};var mf=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var sG=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:p}=o,l=y.sizeFromShape(n.shape),c=new mf(l,a,i,p),u=q({inputs:{x:n},backend:e,attrs:{shape:[l]}}),m=e.runWebGLProgram(c,[u],s);e.disposeIntermediateTensorInfo(u);let f=[...n.shape,a],d=q({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),d},vv={kernelName:ya,backendName:"webgl",kernelFunc:sG};function nl(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=ao({inputs:{input:o},backend:e}),s=nl({inputs:{x:n},backend:e}),a=gs({inputs:{input:o},backend:e}),i=nl({inputs:{x:a},backend:e}),p=$e({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return io({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var kv={kernelName:Qa,backendName:"webgl",kernelFunc:nl};function Ev(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=ao({inputs:{input:o},backend:e}),s=Ev({inputs:{x:n},backend:e}),a=gs({inputs:{input:o},backend:e}),i=nl({inputs:{x:a},backend:e}),p=$e({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),p}else return io({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var $v={kernelName:xa,backendName:"webgl",kernelFunc:Ev};function aG(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return jm({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(c=>{y.assertShapesMatch(s,c.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===c.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],p=t.map(c=>{let u=jm({inputs:{input:c},backend:e,attrs:{dim:n}});return i.push(u),u}),l=vg({inputs:p,backend:e,attrs:{axis:n}});return i.forEach(c=>e.disposeIntermediateTensorInfo(c)),l}var Rv={kernelName:ba,backendName:"webgl",kernelFunc:aG};var ff=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((l,c)=>l[0]+t[c]+l[1]);let n=t.length,s=ft(n),a=e.map(l=>l[0]).join(","),i=e.map((l,c)=>l[0]+t[c]).join(","),p=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${p}));
        }
      }
    `}};var df=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((g,h)=>g[0]+t[h]+g[1]);let n=t.length,s=ft(n),a=e.map(g=>g[0]).join(","),i=e.map((g,h)=>g[0]+t[h]).join(","),p=Kt("rc",n),l=Kt("source",n),c=`${p[n-1]} < ${this.outputShape[n-1]}`,u=n===1?"source":`vec2(${l.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${p[n-1]} += 1;
       if(${c}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${p[n-2]} += 1;
       if(${p[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${p[n-1]} += 1;
         if(${c}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let g=0,h=n===1?2:4;g<h;g++)d+=`
        ${m[g]}
        if (${f}) {
          result[${g}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${g}] = getChannel(getX(${l.join()}), ${u});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var _g=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;if(y.sizeFromShape(n.shape)===0){let l=s.map((c,u)=>c[0]+n.shape[u]+c[1]);return io({backend:e,attrs:{shape:l,value:a,dtype:n.dtype}})}let i=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new df(n.shape,s,a):new ff(n.shape,s,a),p=[[a]];return e.runWebGLProgram(i,[n],n.dtype,p)},Dv={kernelName:Ca,backendName:"webgl",kernelFunc:_g};var iG=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,pG=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+zr+`
  return result;
`,lG=vt({opSnippet:iG,packedOpSnippet:pG}),Av={kernelName:"Pow",backendName:"webgl",kernelFunc:lG};function cG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,p=[],l=y.parseAxisParam(s,n.shape),c=l,u=N.getAxesPermutation(c,i),m=n;u!=null&&(m=Pt({inputs:{x:n},backend:e,attrs:{perm:u}}),c=N.getInnerMostAxes(c.length,i),p.push(m)),N.assertAxesAreInnerMostDims("prod",c,i);let f;if(e.shouldExecuteOnCPU([m])){let d=e.texData.get(m.dataId).values,{outVals:g,outShape:h,outDtype:x}=SI(m.shape,m.dtype,d,c);f=e.makeTensorInfo(h,x,g)}else{let[d,g]=N.computeOutAndReduceShapes(m.shape,c),h=y.sizeFromShape(g),x=q({inputs:{x:m},backend:e,attrs:{shape:[-1,h]}}),b=Wn(n.dtype),w=Be(x,b,"prod",e);f=q({inputs:{x:w},backend:e,attrs:{shape:d}}),p.push(x),p.push(w)}if(a){p.push(f);let d=N.expandShapeToKeepDim(f.shape,l);f=q({inputs:{x:f},backend:e,attrs:{shape:d}})}return p.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var Fv={kernelName:wa,backendName:"webgl",kernelFunc:cG};function uG(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,p=n.map(x=>e.readSync(x.dataId)),l=n.map(x=>x.shape),c=e.readSync(s.dataId),u=e.readSync(a.dataId),[m,f,d]=II(p,l,c,s.shape,s.dtype,u,a.shape,i),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),h=e.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var _v={kernelName:Sa,backendName:"webgl",kernelFunc:uG};function mG(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:p}=o,l=e.readSync(n.dataId),c=e.readSync(s.dataId),u=e.readSync(a.dataId),m=i.map(h=>e.readSync(h.dataId)),f=i.map(h=>h.shape),[d,g]=NI(l,n.shape,c,s.shape,s.dtype,u,a.shape,m,f,p);return e.makeTensorInfo(d,s.dtype,g)}var Ov={kernelName:Ia,backendName:"webgl",kernelFunc:mG};var Og=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:a}=e,i=vI(o,n,s,a);return t.makeTensorInfo([i.length],a,i)},Pv={kernelName:Na,backendName:"webgl",kernelFunc:Og};var fG="return 1.0 / x;",dG=ot({opSnippet:fG}),Lv={kernelName:Tn,backendName:"webgl",kernelFunc:dG};var hG=ee+`
  return (x < 0.0) ? 0.0 : x;
`,gG=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,xG=ot({opSnippet:hG,packedOpSnippet:gG}),Bv={kernelName:wn,backendName:"webgl",kernelFunc:xG};var yG=ee+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,bG=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,CG=ot({opSnippet:yG,packedOpSnippet:bG}),Mv={kernelName:Sn,backendName:"webgl",kernelFunc:CG};var hf=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/u[0]},
          ${c[1]/u[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var gf=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/u[0]},
          ${c[1]/u[1]},
          ${c[1]/u[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function TG(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,l]=i,c=_().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new gf(n.shape,p,l,s,a):new hf(n.shape,p,l,s,a);return e.runWebGLProgram(c,[n],"float32")}var Vv={kernelName:$a,backendName:"webgl",kernelFunc:TG};var xf=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],l=[o&&a>1?a-1:a,o&&i>1?i-1:i],c=p[0]/l[0],u=p[1]/l[1],m=1/c,f=1/u,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${u});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function wG(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new xf(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var Gv={kernelName:Il,backendName:"webgl",kernelFunc:wG};var yf=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${c[0]/u[0]},
          ${c[1]/u[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${p}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var bf=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,p,l]=t;this.outputShape=[a,e,o,l];let c=[n&&e>1?i-1:i,n&&o>1?p-1:p],u=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${c[0]/u[0]},
          ${c[1]/u[1]},
          ${c[1]/u[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${p}.0,
                                     ${p}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${l-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function SG(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[p,l]=i,c=_().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new bf(n.shape,p,l,s,a):new yf(n.shape,p,l,s,a);return e.runWebGLProgram(c,[n],n.dtype)}var zv={kernelName:Ea,backendName:"webgl",kernelFunc:SG};var Cf=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,p=[o&&a>1?n-1:n,o&&i>1?s-1:s],l=[o&&a>1?a-1:a,o&&i>1?i-1:i],c=p[0]/l[0],u=p[1]/l[1],m=1/c,f=1/u,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${c});
        const float widthScale = float(${u});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float sourceFracRow =
              float(${p[0]}) *
                (float(dyR) / float(${l[0]}));

            float sourceFracCol =
                float(${p[1]}) *
                  (float(dyC) / float(${l[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function IG(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new Cf(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var Wv={kernelName:Sl,backendName:"webgl",kernelFunc:IG};var Tf=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=i=>e.indexOf(i)!==-1&&t[i]!==1?`${t[i]} - coords[${i}] - 1`:`coords[${i}]`,s=t.map((i,p)=>n(p)).join(","),a=ft(o);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var wf=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=Kt("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,a=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,i=ft(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${i} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${p(n.slice())};
          if(${s}){
            result.g = ${l(n.slice())};
          }
          if(${a}) {
            result.b = ${c(n.slice())};
            if(${s}) {
              result.a = ${u(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function p(d){return m(d)}function l(d){return d[o-1]="("+d[o-1]+" + 1)",m(d)}function c(d){return d[o-2]="("+d[o-2]+" + 1)",m(d)}function u(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",m(d)}function m(d){let g=t.map((b,w)=>f(w,d)),h=g.join(","),x=g.slice(-2).join(",");return`getChannel(getX(${h}), vec2(${x}))`}function f(d,g){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${g[d]} - 1`:`${g[d]}`}}};function NG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return qt({inputs:{x:n},backend:e});let p=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new wf(n.shape,i):new Tf(n.shape,i);return e.runWebGLProgram(p,[n],n.dtype)}var Uv={kernelName:Ra,backendName:"webgl",kernelFunc:NG};var Sf=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var Hv={kernelName:Ja,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,p=new Sf(o.shape,s),[l,c]=N.getImageCenter(a,o.shape[1],o.shape[2]),u=[[l,c,Math.sin(n),Math.cos(n)]];return i.runWebGLProgram(p,[o],o.dtype,u)}};var vG=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,kG=ot({opSnippet:vG}),Kv={kernelName:In,backendName:"webgl",kernelFunc:kG};var EG="return inversesqrt(x);",$G=ot({opSnippet:EG,cpuKernelImpl:kI}),qv={kernelName:Nn,backendName:"webgl",kernelFunc:$G};var ip=class{constructor(t,e,o,n,s,a,i=!0){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let p=ft(s.length),l=ft(a.length),c="";o===1?c="i":o===2&&(c="i, j");let u=`getIndices(${c})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let f=`getUpdates(${m})`,d=e>1?"strides[j]":"strides";this.userCode=`
        ${p} strides = ${p}(${s});

        void main() {
          ${l} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${u});
              flattenedIndex += index * ${d};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${f};
              found = true;
            }
          }
          setOutput(mix(getDefaultValue(), sum, float(found)));
        }
      `}};function RG(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:p,sliceSize:l,strides:c,outputSize:u}=N.calculateShapes(s,n,a),m=[u/l,l];if(u===0)return e.makeTensorInfo(a,n.dtype);let f=q({inputs:{x:n},backend:e,attrs:{shape:[p,i]}}),d=q({inputs:{x:s},backend:e,attrs:{shape:[p,l]}}),g=e.makeTensorInfo([],"float32",new Float32Array([0])),h=new ip(p,i,f.shape.length,d.shape.length,c,m),x=e.runWebGLProgram(h,[d,f,g],d.dtype),b=q({inputs:{x},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(g),b}var Xv={kernelName:Da,backendName:"webgl",kernelFunc:RG};var If=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,i=_().getNumber("WEBGL_VERSION")===2?s:a,p=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${i}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${p} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function DG(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=new If(n.shape[0],n.shape[1],s.shape[1],a),p=[[n.shape[1]]];return e.runWebGLProgram(i,[n,s],"int32",p)}var jv={kernelName:Aa,backendName:"webgl",kernelFunc:DG};var Nf=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let i=["resRC.x","resRC.y","resRC.z","resRC.w"],p=[],l=[];for(let c=0;c<e.length;c++)l.push(`${i[c]}`),c<t&&p.push(`${i[c]}`);n=p.join(),s=l.join()}let a=ft(o);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function AG(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,a=new Nf(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(a,[o,n,s],Zt(n.dtype,s.dtype))}var Yv={kernelName:Fa,backendName:"webgl",kernelFunc:AG};var FG=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${N.SELU_SCALEALPHA};
  float scale = ${N.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,_G=ot({opSnippet:FG}),Zv={kernelName:vn,backendName:"webgl",kernelFunc:_G};var OG=lr+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,PG=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,LG=ot({opSnippet:OG,packedOpSnippet:PG,cpuKernelImpl:$I}),Qv={kernelName:$n,backendName:"webgl",kernelFunc:LG};var BG=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,MG=ot({opSnippet:BG}),Jv={kernelName:En,backendName:"webgl",kernelFunc:MG};var VG=lr+`
  return sin(x);
`,GG=ot({opSnippet:VG}),tk={kernelName:"Sin",backendName:"webgl",kernelFunc:GG};var zG=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,WG=ot({opSnippet:zG}),ek={kernelName:kn,backendName:"webgl",kernelFunc:WG};var UG=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,HG=ot({opSnippet:UG}),rk={kernelName:Rn,backendName:"webgl",kernelFunc:HG};var KG=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;y.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((x,b)=>x*b),p=[[0,0]];p.push(...a);for(let x=1+s.length;x<n.shape.length;++x)p.push([0,0]);let l=[],c=_g({inputs:{x:n},backend:e,attrs:{paddings:p,constantValue:0}}),u=N.getReshaped(c.shape,s,i,!1),m=N.getPermuted(u.length,s.length,!1),f=N.getReshapedPermuted(c.shape,s,i,!1),d=q({inputs:{x:c},backend:e,attrs:{shape:u}}),g=Pt({inputs:{x:d},backend:e,attrs:{perm:m}}),h=q({inputs:{x:g},backend:e,attrs:{shape:f}});return l.push(c),l.push(d),l.push(g),l.forEach(x=>e.disposeIntermediateTensorInfo(x)),h},ok={kernelName:Oa,backendName:"webgl",kernelFunc:KG};function qG(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.readSync(o.dataId),p=e.readSync(n.dataId),l=e.readSync(s.dataId),c=e.readSync(a.dataId)[0],[u,m,f,d,g]=DI(i,o.shape,o.dtype,p,n.dtype,l,c);return[e.makeTensorInfo(m,o.dtype,u),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var nk={kernelName:Ba,backendName:"webgl",kernelFunc:qG};function XG(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.readSync(n.dataId)),i=e.readSync(o.dataId),p=Array.from(e.readSync(s.dataId)),[l,c,u]=AI(i,o.shape,o.dtype,a,p);return[e.makeTensorInfo(c,o.dtype,l),e.makeTensorInfo([u.length],s.dtype,new Int32Array(u))]}var sk={kernelName:Ma,backendName:"webgl",kernelFunc:XG};function jG(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[l,c]=im(a,o.shape,o.dtype,i,p,!0);return e.makeTensorInfo(c,o.dtype,l)}var ak={kernelName:Va,backendName:"webgl",kernelFunc:jG};function YG(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),p=e.readSync(s.dataId),[l,c]=im(a,o.shape,o.dtype,i,p);return e.makeTensorInfo(c,o.dtype,l)}var ik={kernelName:Ga,backendName:"webgl",kernelFunc:YG};function ZG(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:p,numUpdates:l,sliceSize:c,strides:u,outputSize:m}=N.calculateShapes(s,n,i),f=!1;if(s.dtype==="string"){let x=e.bufferSync(n),b=e.bufferSync(s),w=y.decodeString(e.readSync(a.dataId)[0]),S=EI(x,b,i,m,c,l,p,u,w,f);return e.makeTensorInfo(i,S.dtype,S.values)}let d=new ip(l,p,n.shape.length,s.shape.length,u,[m,1],f),g=e.runWebGLProgram(d,[s,n,a],s.dtype),h=q({inputs:{x:g},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(g),h}var pk={kernelName:za,backendName:"webgl",kernelFunc:ZG};function QG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],p=N.prepareSplitSize(n,s,i),l=n.shape.length,c=new Array(l).fill(0),u=n.shape.slice();return p.map(m=>{let f=[...u];f[i]=m;let d=Tr({inputs:{x:n},backend:e,attrs:{begin:c,size:f}});return c[i]+=m,d})}var lk={kernelName:Pa,backendName:"webgl",kernelFunc:QG};var ck="return sqrt(x);",JG=ot({opSnippet:ck,packedOpSnippet:ck,cpuKernelImpl:FI}),uk={kernelName:Dn,backendName:"webgl",kernelFunc:JG};var tz="return x * x;",ez=ot({opSnippet:tz}),mk={kernelName:Nl,backendName:"webgl",kernelFunc:ez};var fk="return (a - b) * (a - b);",rz=vt({opSnippet:fk,packedOpSnippet:fk}),dk={kernelName:An,backendName:"webgl",kernelFunc:rz};function oz({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=ee+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new be(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var hk={kernelName:_n,backendName:"webgl",kernelFunc:oz};var vf=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=ft(o.length),a=ft(o.length),i="";if(n===1)i="coords * strides + begin";else{let p=0;i=o.map((l,c)=>(p++,o.length===1?`coords * strides[${c}] + begin[${c}]`:`coords[${p-1}] * strides[${c}] + begin[${c}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${i}));
      }
    `}};function nz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:p,endMask:l,ellipsisMask:c,newAxisMask:u,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:b,end:w,strides:S}=se.sliceInfo(n.shape,s,a,i,p,l,c,u,m),v;if(g)v=q({inputs:{x:n},backend:e,attrs:{shape:d}});else if(h||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let D=se.computeOutShape(b,w,S),A=Tr({inputs:{x:n},backend:e,attrs:{begin:b,size:D}});v=q({inputs:{x:A},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(A)}else if(e.shouldExecuteOnCPU([n])){let A=e.readSync(n.dataId),F=et(n.shape,n.dtype,A),O=_I(f,F,S,b);v=e.makeTensorInfo(d,n.dtype,O.values)}else{let A=new vf(b,S,f);v=e.runWebGLProgram(A,[n],n.dtype)}let $=q({inputs:{x:v},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo(v),$}var gk={kernelName:Wa,backendName:"webgl",kernelFunc:nz};function sz(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:p,preserveShortSequences:l}=o,{data:c,dataSplits:u}=t,m=e.readSync(c.dataId),f=e.readSync(u.dataId),[d,g]=OI(m,f,n,s,a,i,p,l);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(u.shape,"int32",g)]}var xk={kernelName:Ua,backendName:"webgl",kernelFunc:sz};function az(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.readSync(s.dataId),p=e.readSync(a.dataId)[0],[l,c,u]=PI(i,p,n),m=c.length;return[e.makeTensorInfo([m,2],"int32",l),e.makeTensorInfo([m],"string",c),e.makeTensorInfo([2],"int32",new Int32Array(u))]}var yk={kernelName:Ha,backendName:"webgl",kernelFunc:az};function iz(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.readSync(s.dataId),i=LI(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var bk={kernelName:Ka,backendName:"webgl",kernelFunc:iz};var pz="return tan(x);",lz=ot({opSnippet:pz}),Ck={kernelName:"Tan",backendName:"webgl",kernelFunc:lz};var cz=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,uz=ot({opSnippet:cz}),Tk={kernelName:Fn,backendName:"webgl",kernelFunc:uz};var kf=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[a]*e[a];this.outputShape=o,this.rank=o.length;let n=ft(this.rank),s=mz(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function mz(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}function Pg(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let p=e.readSync(n.dataId),l=n.dtype==="string"?p.map(m=>y.decodeString(m)):p,c=et(n.shape,n.dtype,l),u=MI(c,s);return e.makeTensorInfo(u.shape,u.dtype,u.values)}let a=new kf(n.shape,s);return e.runWebGLProgram(a,[n],n.dtype)}var wk={kernelName:xo,backendName:"webgl",kernelFunc:Pg};var Ef=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},$f=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function ys(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function Sk(r){let t=1;for(;t<r;)t*=2;return t}function fz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o,i=_().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),p=_().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),l=n.shape,c=l[l.length-1];if(e.shouldExecuteOnCPU([n])||c<i||s>p){let O=e.readSync(n.dataId),[L,B]=VI(O,l,n.dtype,s,a);return[e.makeTensorInfo(L.shape,L.dtype,L.values),e.makeTensorInfo(B.shape,B.dtype,B.values)]}if(s===0)return l[l.length-1]=0,[e.makeTensorInfo(l,n.dtype,[]),e.makeTensorInfo(l,"int32",[])];if(c===1)return[n,io({attrs:{shape:l,dtype:"int32",value:0},backend:e})];let u=e.texData.get(n.dataId),m=u!==null&&u.isPacked,f=m?e.unpackTensor(n):n,g=y.sizeFromShape(l)/c,h=q({inputs:{x:f},attrs:{shape:[g,c]},backend:e});m&&ys(e,f);let x=Sk(s),b=Sk(c),w=null,S=()=>w===null?[h,h]:[h,w],v=(O,L,B)=>{let M=S(),G=new Ef(B),U=[[c],[w===null?1:0],[Number.NEGATIVE_INFINITY],[O],[L]],H=w;w=e.runWebGLProgram(G,M,"int32",U),ys(e,H)};for(let O=1;O<x;O*=2){let L=O*2;for(let B=O;B>=1;B/=2)v(L,B,[g,b])}for(let O=b;O>x;O/=2){let L=S(),B=new $f([g,O/2]),G=[[c],[w===null?1:0],[x]],V=w;w=e.runWebGLProgram(B,L,"int32",G),ys(e,V);let U=x/2,H=U*2;for(let z=U;z>=1;z/=2)v(H,z,w.shape)}let $=w;w=Tr({inputs:{x:w},backend:e,attrs:{begin:0,size:[g,s]}}),ys(e,$);let D=$g({inputs:{x:h,indices:w},backend:e,attrs:{axis:1,batchDims:1}});ys(e,h);let A=l.slice(0,-1);A.push(s),$=w,w=q({inputs:{x:w},attrs:{shape:A},backend:e}),ys(e,$);let F=D;return D=q({inputs:{x:D},attrs:{shape:A},backend:e}),ys(e,F),[D,w]}var Ik={kernelName:qa,backendName:"webgl",kernelFunc:fz};var Rf=class{constructor(t,e,o,n,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let i=o==="nearest"?1:2,p;switch(n){case"constant":p=1;break;case"reflect":p=2;break;case"wrap":p=3;break;case"nearest":p=4;break;default:p=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${p} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${p} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${i} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function dz(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:p,outputShape:l}=o,[c,u,m,f]=n.shape,[d,g]=l??[u,m],h=[c,d,g,f],x=new Rf(u,m,a,i,p,h);return e.runWebGLProgram(x,[n,s],"float32")}var Nk={kernelName:Xa,backendName:"webgl",kernelFunc:dz};function hz(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;Gr(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=o.readSync(s.dataId),{outputValues:i,outputShape:p,indices:l}=GI(a,n,s.shape,s.dtype);return[o.makeTensorInfo(p,s.dtype,i),o.makeTensorInfo([l.length],"int32",l)]}var vk={kernelName:ja,backendName:"webgl",kernelFunc:hz};function gz(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n,i=a.shape.length,p=n.shape[s],l=new Array(i-1),c=0;for(let g=0;g<i;g++)g!==s&&(l[c++]=a.shape[g]);let u=[],m=new Array(i).fill(0),f=a.shape.slice();f[s]=1;let d=new Array(p);for(let g=0;g<d.length;g++){m[s]=g;let h=Tr({inputs:{x:a},backend:e,attrs:{begin:m,size:f}}),x=q({inputs:{x:h},backend:e,attrs:{shape:l}});d[g]=x,u.push(h)}return u.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}var kk={kernelName:Ya,backendName:"webgl",kernelFunc:gz};var Df=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,a=t.numSegments,i=a*Math.ceil(s/o);this.outputShape=[n,i];let p="0.0",l="sumValue",c=Math.floor(o/4)*4,u=o%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%o>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${p};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${c}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${c};
        if (${u===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${u===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${u===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${l});
      }
    `}};function xz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o,i=n.shape.length,p=[],l=0,c=N.getAxesPermutation([l],i),u=n;c!=null&&(u=Pt({inputs:{x:n},backend:e,attrs:{perm:c}}),p.push(u),l=N.getInnerMostAxes(1,i)[0]);let m=N.segment_util.computeOutShape(u.shape,l,a),f=y.sizeFromShape([u.shape[l]]),d=q({inputs:{x:u},backend:e,attrs:{shape:[-1,f]}});p.push(d);let g=Wn(n.dtype),h=(S,v,$,D,A)=>{let F=S.shape[0],O=S.shape[1],L=N.segment_util.segOpComputeOptimalWindowSize(O,A),B={windowSize:L,inSize:O,batchSize:F,numSegments:A},M=new Df(B,v),G=e.compileAndRun(M,[S,$],D);if(p.push(G),G.shape[1]===A)return G;let V=Og({backend:e,attrs:{start:0,stop:A,step:1,dtype:"float32"}}),U=Pg({inputs:{x:V},backend:e,attrs:{reps:[O/L]}});return p.push(V),p.push(U),h(G,v,U,D,A)},x=h(d,"unsortedSegmentSum",s,g,a),b=q({inputs:{x},backend:e,attrs:{shape:m}}),w=b;if(c!=null){p.push(b);let S=N.getUndoAxesPermutation(c);w=Pt({inputs:{x:w},backend:e,attrs:{perm:S}})}return p.forEach(S=>e.disposeIntermediateTensorInfo(S)),w}var Ek={kernelName:Za,backendName:"webgl",kernelFunc:xz};var yz=[dN,gN,xN,yN,CN,TN,wN,SN,vN,kN,EN,$N,RN,DN,AN,FN,_N,ON,PN,LN,BN,VN,GN,zN,KN,XN,jN,nN,ZN,JN,t1,e1,r1,o1,n1,s1,a1,i1,p1,u1,m1,f1,d1,h1,g1,x1,y1,b1,C1,T1,w1,S1,I1,N1,v1,E1,$1,R1,D1,F1,_1,O1,P1,L1,B1,M1,V1,G1,oN,z1,QN,W1,U1,H1,sN,K1,q1,X1,j1,Y1,Z1,Q1,J1,tv,ev,ov,nv,sv,av,iv,pv,cv,mv,fv,dv,hv,gv,Tv,pN,wv,Sv,Iv,Nv,WN,vv,$v,Rv,Dv,Av,aN,Fv,_v,Ov,Pv,UN,xv,Lv,Bv,Mv,cN,Vv,Gv,zv,Wv,Uv,Hv,Kv,qv,Xv,jv,Yv,Zv,Qv,Jv,tk,ek,MN,Cv,rk,ok,nk,sk,ak,ik,pk,lk,uk,mk,dk,hk,gk,xk,yk,bk,bv,mN,Ck,Tk,wk,Ik,Nk,fN,vk,kk,Ek,kv];for(let r of yz)kl(r);R().prototype.abs=function(){return this.throwIfDisposed(),ie(this)};R().prototype.acos=function(){return this.throwIfDisposed(),jl(this)};R().prototype.acosh=function(){return this.throwIfDisposed(),Yl(this)};R().prototype.add=function(r){return this.throwIfDisposed(),$t(this,r)};R().prototype.all=function(r,t){return this.throwIfDisposed(),Ql(this,r,t)};R().prototype.any=function(r,t){return this.throwIfDisposed(),tc(this,r,t)};R().prototype.argMax=function(r){return this.throwIfDisposed(),ec(this,r)};R().prototype.argMin=function(r){return this.throwIfDisposed(),rc(this,r)};R().prototype.asScalar=function(){return this.throwIfDisposed(),E(this.size===1,()=>"The array must have only 1 element."),P(this,[])};R().prototype.asType=function(r){return this.throwIfDisposed(),xt(this,r)};R().prototype.as1D=function(){return this.throwIfDisposed(),P(this,[this.size])};R().prototype.as2D=function(r,t){return this.throwIfDisposed(),P(this,[r,t])};R().prototype.as3D=function(r,t,e){return this.throwIfDisposed(),P(this,[r,t,e])};R().prototype.as4D=function(r,t,e,o){return this.throwIfDisposed(),P(this,[r,t,e,o])};R().prototype.as5D=function(r,t,e,o,n){return this.throwIfDisposed(),P(this,[r,t,e,o,n])};R().prototype.asin=function(){return this.throwIfDisposed(),oc(this)};R().prototype.asinh=function(){return this.throwIfDisposed(),nc(this)};R().prototype.atan=function(){return this.throwIfDisposed(),sc(this)};R().prototype.atan2=function(r){return this.throwIfDisposed(),ac(this,r)};R().prototype.atanh=function(){return this.throwIfDisposed(),ic(this)};R().prototype.avgPool=function(r,t,e,o){return this.throwIfDisposed(),di(this,r,t,e,o)};R().prototype.batchToSpaceND=function(r,t){return this.throwIfDisposed(),hi(this,r,t)};R().prototype.batchNorm=function(r,t,e,o,n){return this.throwIfDisposed(),Rr(this,r,t,e,o,n)};R().prototype.broadcastTo=function(r){return this.throwIfDisposed(),Dr(this,r)};R().prototype.cast=function(r){return this.throwIfDisposed(),xt(this,r)};R().prototype.ceil=function(){return this.throwIfDisposed(),cc(this)};R().prototype.clipByValue=function(r,t){return this.throwIfDisposed(),uc(this,r,t)};R().prototype.concat=function(r,t){return this.throwIfDisposed(),r instanceof Dt&&(r=[r]),_t([this,...r],t)};R().prototype.conv1d=function(r,t,e,o,n,s){return this.throwIfDisposed(),fc(this,r,t,e,o,n,s)};R().prototype.conv2dTranspose=function(r,t,e,o,n){return this.throwIfDisposed(),hc(this,r,t,e,o,n)};R().prototype.conv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),Ar(this,r,t,e,o,n,s)};R().prototype.cos=function(){return this.throwIfDisposed(),gc(this)};R().prototype.cosh=function(){return this.throwIfDisposed(),xc(this)};R().prototype.cumprod=function(r,t,e){return this.throwIfDisposed(),yc(this,r,t,e)};R().prototype.cumsum=function(r,t,e){return this.throwIfDisposed(),bc(this,r,t,e)};R().prototype.depthToSpace=function(r,t){return this.throwIfDisposed(),Cc(this,r,t)};R().prototype.depthwiseConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),No(this,r,t,e,o,n,s)};R().prototype.dilation2d=function(r,t,e,o,n){return this.throwIfDisposed(),Tc(this,r,t,e,o,n)};R().prototype.divNoNan=function(r){return this.throwIfDisposed(),wc(this,r)};R().prototype.div=function(r){return this.throwIfDisposed(),Mt(this,r)};R().prototype.dot=function(r){return this.throwIfDisposed(),Sc(this,r)};R().prototype.elu=function(){return this.throwIfDisposed(),xi(this)};R().prototype.equal=function(r){return this.throwIfDisposed(),gi(this,r)};R().prototype.erf=function(){return this.throwIfDisposed(),Ic(this)};R().prototype.euclideanNorm=function(r,t){return this.throwIfDisposed(),Ec(this,r,t)};R().prototype.exp=function(){return this.throwIfDisposed(),Oe(this)};R().prototype.expandDims=function(r){return this.throwIfDisposed(),Ue(this,r)};R().prototype.expm1=function(){return this.throwIfDisposed(),$c(this)};R().prototype.fft=function(){return this.throwIfDisposed(),Ro(this)};R().prototype.flatten=function(){return this.throwIfDisposed(),P(this,[this.size])};R().prototype.floor=function(){return this.throwIfDisposed(),yi(this)};R().prototype.floorDiv=function(r){return this.throwIfDisposed(),mi(this,r)};R().prototype.gather=function(r,t){return this.throwIfDisposed(),bi(this,r,t)};R().prototype.greaterEqual=function(r){return this.throwIfDisposed(),Ci(this,r)};R().prototype.greater=function(r){return this.throwIfDisposed(),Qr(this,r)};R().prototype.ifft=function(){return this.throwIfDisposed(),eo(this)};R().prototype.irfft=function(){return this.throwIfDisposed(),_i(this)};R().prototype.isFinite=function(){return this.throwIfDisposed(),Dc(this)};R().prototype.isInf=function(){return this.throwIfDisposed(),Ac(this)};R().prototype.isNaN=function(){return this.throwIfDisposed(),Fc(this)};R().prototype.leakyRelu=function(r){return this.throwIfDisposed(),Ti(this,r)};R().prototype.lessEqual=function(r){return this.throwIfDisposed(),Eo(this,r)};R().prototype.less=function(r){return this.throwIfDisposed(),_c(this,r)};R().prototype.localResponseNormalization=function(r,t,e,o){return this.throwIfDisposed(),Pc(this,r,t,e,o)};R().prototype.logSigmoid=function(){return this.throwIfDisposed(),Lc(this)};R().prototype.logSoftmax=function(r){return this.throwIfDisposed(),Bc(this,r)};R().prototype.logSumExp=function(r,t){return this.throwIfDisposed(),Ii(this,r,t)};R().prototype.log=function(){return this.throwIfDisposed(),xr(this)};R().prototype.log1p=function(){return this.throwIfDisposed(),wi(this)};R().prototype.logicalAnd=function(r){return this.throwIfDisposed(),Jr(this,r)};R().prototype.logicalNot=function(){return this.throwIfDisposed(),Ni(this)};R().prototype.logicalOr=function(r){return this.throwIfDisposed(),vi(this,r)};R().prototype.logicalXor=function(r){return this.throwIfDisposed(),Mc(this,r)};R().prototype.matMul=function(r,t,e){return this.throwIfDisposed(),wt(this,r,t,e)};R().prototype.maxPool=function(r,t,e,o){return this.throwIfDisposed(),ki(this,r,t,e,o)};R().prototype.max=function(r,t){return this.throwIfDisposed(),tr(this,r,t)};R().prototype.maximum=function(r){return this.throwIfDisposed(),Gc(this,r)};R().prototype.mean=function(r,t){return this.throwIfDisposed(),to(this,r,t)};R().prototype.min=function(r,t){return this.throwIfDisposed(),Zn(this,r,t)};R().prototype.minimum=function(r){return this.throwIfDisposed(),Ei(this,r)};R().prototype.mirrorPad=function(r,t){return this.throwIfDisposed(),zc(this,r,t)};R().prototype.mod=function(r){return this.throwIfDisposed(),Wc(this,r)};R().prototype.mul=function(r){return this.throwIfDisposed(),st(this,r)};R().prototype.neg=function(){return this.throwIfDisposed(),ue(this)};R().prototype.norm=function(r,t,e){return this.throwIfDisposed(),Zr(this,r,t,e)};R().prototype.notEqual=function(r){return this.throwIfDisposed(),$i(this,r)};R().prototype.oneHot=function(r,t=1,e=0){return this.throwIfDisposed(),Hl(this,r,t,e)};R().prototype.onesLike=function(){return this.throwIfDisposed(),Uc(this)};R().prototype.pad=function(r,t){return this.throwIfDisposed(),er(this,r,t)};R().prototype.pool=function(r,t,e,o,n,s){return this.throwIfDisposed(),Hc(this,r,t,e,o,n,s)};R().prototype.pow=function(r){return this.throwIfDisposed(),ko(this,r)};R().prototype.prelu=function(r){return this.throwIfDisposed(),Di(this,r)};R().prototype.prod=function(r,t){return this.throwIfDisposed(),Kc(this,r,t)};R().prototype.reciprocal=function(){return this.throwIfDisposed(),Jc(this)};R().prototype.relu=function(){return this.throwIfDisposed(),Pr(this)};R().prototype.relu6=function(){return this.throwIfDisposed(),Ai(this)};R().prototype.reshapeAs=function(r){return this.throwIfDisposed(),P(this,r.shape)};R().prototype.reshape=function(r){return this.throwIfDisposed(),P(this,r)};R().prototype.resizeBilinear=function(r,t,e){return this.throwIfDisposed(),Cu(this,r,t,e)};R().prototype.resizeNearestNeighbor=function(r,t,e){return this.throwIfDisposed(),Tu(this,r,t,e)};R().prototype.reverse=function(r){return this.throwIfDisposed(),ke(this,r)};R().prototype.rfft=function(){return this.throwIfDisposed(),Do(this)};R().prototype.round=function(){return this.throwIfDisposed(),Fi(this)};R().prototype.rsqrt=function(){return this.throwIfDisposed(),tu(this)};R().prototype.selu=function(){return this.throwIfDisposed(),eu(this)};R().prototype.separableConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),ru(this,r,t,e,o,n,s)};R().prototype.sigmoid=function(){return this.throwIfDisposed(),Je(this)};R().prototype.sign=function(){return this.throwIfDisposed(),ou(this)};R().prototype.sin=function(){return this.throwIfDisposed(),nu(this)};R().prototype.sinh=function(){return this.throwIfDisposed(),su(this)};R().prototype.slice=function(r,t){return this.throwIfDisposed(),ht(this,r,t)};R().prototype.softmax=function(r){return this.throwIfDisposed(),au(this,r)};R().prototype.softplus=function(){return this.throwIfDisposed(),Si(this)};R().prototype.spaceToBatchND=function(r,t){return this.throwIfDisposed(),Ri(this,r,t)};R().prototype.split=function(r,t){return this.throwIfDisposed(),yr(this,r,t)};R().prototype.sqrt=function(){return this.throwIfDisposed(),Qn(this)};R().prototype.square=function(){return this.throwIfDisposed(),Fr(this)};R().prototype.squaredDifference=function(r){return this.throwIfDisposed(),Oi(this,r)};R().prototype.squeeze=function(r){return this.throwIfDisposed(),Ao(this,r)};R().prototype.stack=function(r,t){this.throwIfDisposed();let e=r instanceof Dt?[this,r]:[this,...r];return me(e,t)};R().prototype.step=function(r){return this.throwIfDisposed(),Pi(this,r)};R().prototype.stridedSlice=function(r,t,e,o,n,s,a,i){return this.throwIfDisposed(),pu(this,r,t,e,o,n,s,a,i)};R().prototype.sub=function(r){return this.throwIfDisposed(),ut(this,r)};R().prototype.sum=function(r,t){return this.throwIfDisposed(),St(this,r,t)};R().prototype.tan=function(){return this.throwIfDisposed(),lu(this)};R().prototype.tanh=function(){return this.throwIfDisposed(),Yn(this)};R().prototype.tile=function(r){return this.throwIfDisposed(),_r(this,r)};R().prototype.toBool=function(){return this.throwIfDisposed(),xt(this,"bool")};R().prototype.toFloat=function(){return this.throwIfDisposed(),xt(this,"float32")};R().prototype.toInt=function(){return this.throwIfDisposed(),xt(this,"int32")};R().prototype.topk=function(r,t){return this.throwIfDisposed(),cu(this,r,t)};R().prototype.transpose=function(r){return this.throwIfDisposed(),ui(this,r)};R().prototype.unique=function(r){return this.throwIfDisposed(),uu(this,r)};R().prototype.unsortedSegmentSum=function(r,t){return this.throwIfDisposed(),mu(this,r,t)};R().prototype.unstack=function(r){return this.throwIfDisposed(),Ee(this,r)};R().prototype.where=function(r,t){return this.throwIfDisposed(),We(r,this,t)};R().prototype.zerosLike=function(){return this.throwIfDisposed(),vo(this)};var bz=_();bz.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var Xe;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(Xe||(Xe={}));var $k;(function(r){let t;(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(t=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})($k||($k={}));var Tz={};function Af(r){return Tz[r]}function C(r,t,e,o,n){let s=t.inputParams[r];if(s&&s.inputIndexStart!==void 0){let i=s.inputIndexStart,p=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?i+1:s.inputIndexEnd;if(s.type==="tensor")return oe(t.inputNames[s.inputIndexStart],e,o,n);if(s.type==="tensors")return t.inputNames.slice(i,p).map(m=>oe(m,e,o,n));let l=oe(t.inputNames.slice(i)[0],e,o,n),c=l.dataSync();return s.type==="number"?c[0]:y.toNestedArray(l.shape,c)}let a=t.attrParams[r];return a&&a.value}function oe(r,t,e,o){let[n,s]=Se(r);if(o!=null){let i=o.getHashTableHandleByName(n);if(i!=null)return i}let a=e.currentContextIds.find(i=>!!t[Ff(n,i)]);return a!==void 0?t[Ff(n,a)][s]:void 0}function Rk(r,t,e){return t[Ff(r,e.currentContextId)]}function cr(r,t){let[e,o,n]=Se(r);return[Ff(e,t&&t.currentContextId),o,n]}function Ff(r,t){return t?`${r}-${t}`:r}function Se(r){let t=r.split(":");if(t.length===1)return[r,0,void 0];let e=t[0],o=t.length===3?t[1]:void 0,n=Number(t[t.length-1]);return[e,n,o]}function sl(r,t,e){let o=C("pad",r,t,e);if(o==="explicit"){o=C("explicitPaddings",r,t,e);let n=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)n[s][0]=o[s*2],n[s][1]=o[s*2+1];return n}return o}function wr(r){return r.kept?r:_e(r)}var Lg={};Ft(Lg,{json:()=>wz});var wz=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Bg={};Ft(Bg,{json:()=>Sz});var Sz=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Prod",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axes",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Mg={};Ft(Mg,{json:()=>Iz});var Iz=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var Vg={};Ft(Vg,{json:()=>Nz});var Nz=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var Gg={};Ft(Gg,{json:()=>vz});var vz=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var zg={};Ft(zg,{json:()=>kz});var kz=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Wg={};Ft(Wg,{json:()=>Ez});var Ez=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var Ug={};Ft(Ug,{json:()=>$z});var $z=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var Hg={};Ft(Hg,{json:()=>Rz});var Rz=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]}];var Kg={};Ft(Kg,{json:()=>Dz});var Dz=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var qg={};Ft(qg,{json:()=>Az});var Az=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Xg={};Ft(Xg,{json:()=>Fz});var Fz=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]}];var jg={};Ft(jg,{json:()=>_z});var _z=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"SparseToDense",category:"normalization",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!0,notSupported:!0}]}];var Yg={};Ft(Yg,{json:()=>Oz});var Oz=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var Zg={};Ft(Zg,{json:()=>Pz});var Pz=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]}];var Qg={};Ft(Qg,{json:()=>Lz});var Lz=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var Jg={};Ft(Jg,{json:()=>Bz});var Bz=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var tx={};Ft(tx,{json:()=>Mz});var Mz=[{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var ex={};Ft(ex,{json:()=>Vz});var Vz=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var al=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let t=[Lg,Bg,Mg,Vg,Gg,zg,Wg,Ug,Hg,Kg,qg,Xg,jg,Yg,Zg,Qg,Jg,tx,ex],e=[].concat(...t.map(o=>o.json));this.opMappers=e.reduce((o,n)=>(o[n.tfOpName]=n,o),{})}transformGraph(t,e={}){let o=t.node,n=[],s=[],a=[],i=o.reduce((g,h)=>(g[h.name]=this.mapNode(h),h.op.startsWith("Placeholder")?n.push(g[h.name]):h.op==="Const"?s.push(g[h.name]):(h.input==null||h.input.length===0)&&a.push(g[h.name]),g),{}),p=[],l=[],c={},u={};e!=null&&(c=this.mapSignatureEntries(e.inputs),u=this.mapSignatureEntries(e.outputs));let m=Object.keys(i);m.forEach(g=>{let h=i[g];h.inputNames.forEach((x,b)=>{let[w,,S]=cr(x),v=i[w];if(v.outputs!=null){let $=v.outputs.indexOf(S);if($!==-1){let D=`${w}:${$}`;h.inputNames[b]=D}}h.inputs.push(v),v.children.push(h)})}),Object.keys(u).length===0?m.forEach(g=>{let h=i[g];h.children.length===0&&l.push(h)}):Object.keys(u).forEach(g=>{let[h]=cr(g),x=i[h];x!=null&&(x.signatureKey=u[g],l.push(x))}),Object.keys(c).length>0?Object.keys(c).forEach(g=>{let[h]=cr(g),x=i[h];x&&(x.signatureKey=c[g],p.push(x))}):p=n;let f={};t.library!=null&&t.library.function!=null&&(f=t.library.function.reduce((g,h)=>(g[h.signature.name]=this.mapFunction(h),g),{}));let d={nodes:i,inputs:p,outputs:l,weights:s,placeholders:n,signature:e,functions:f};return a.length>0&&(d.initNodes=a),d}mapSignatureEntries(t){return Object.keys(t||{}).reduce((e,o)=>(e[t[o].name]=o,e),{})}mapNode(t){let e=Af(t.op)||this.opMappers[t.op]||{};t.attr==null&&(t.attr={});let o={name:t.name,op:t.op,category:e.category,inputNames:(t.input||[]).map(n=>n.startsWith("^")?n.slice(1):n),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:t.attr,outputs:e.outputs};return e.inputs!=null&&(o.inputParams=e.inputs.reduce((n,s)=>(n[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},n),{})),e.attrs!=null&&(o.attrParams=e.attrs.reduce((n,s)=>{let a=s.type,i;switch(s.type){case"string":i=_f(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=_f(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":i=Gf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Gf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":i=Pf(t.attr,s.tfName,s.defaultValue||0),i===void 0&&s.tfDeprecatedName&&(i=Pf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":i=Vf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Vf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":i=Of(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Of(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":i=Wf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Wf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":i=Mf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Mf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":i=zf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=zf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":i=Lf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Lf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":i=Bf(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Bf(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":i=Dk(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Dk(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${t.op}`)}return n[s.name]={value:i,type:a},n},{})),o}mapFunction(t){let e=t.nodeDef,o=[],n=[],s={};e!=null&&(s=e.reduce((u,m)=>(u[m.name]=this.mapNode(m),m.op==="Const"&&n.push(u[m.name]),u),{}));let a=[],i=[];t.signature.inputArg.forEach(u=>{let[m]=cr(u.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:rx(u.type),type:"dtype"}},children:[]};f.signatureKey=u.name,a.push(f),s[m]=f}),Object.keys(s).forEach(u=>{let m=s[u];m.inputNames.forEach((f,d)=>{let[g,,h]=cr(f),x=s[g];if(x.outputs!=null){let b=x.outputs.indexOf(h);if(b!==-1){let w=`${g}:${b}`;m.inputNames[d]=w}}m.inputs.push(x),x.children.push(m)})});let l=t.ret;t.signature.outputArg.forEach(u=>{let[m,f]=cr(l[u.name]),d=s[m];d!=null&&(d.defaultOutput=f,i.push(d))});let c=this.mapArgsToSignature(t);return{nodes:s,inputs:a,outputs:i,weights:n,placeholders:o,signature:c}}mapArgsToSignature(t){return{methodName:t.signature.name,inputs:t.signature.inputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o),e),{}),outputs:t.signature.outputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o,t.ret),e),{})}}mapArgToTensorInfo(t,e){let o=t.name;return e!=null&&(o=e[o]),{name:o,dtype:t.type}}};function Gz(r){let t=_().global;if(typeof t.atob<"u")return t.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function Ak(r,t){let e=Array.isArray(r)?String.fromCharCode.apply(null,r):Gz(r);return t?e:e.toLowerCase()}function _f(r,t,e,o=!1){let n=r[t];return n!=null?Ak(n.s,o):e}function Of(r,t,e){let o=r[t];return o?o.b:e}function Pf(r,t,e){let o=r[t]||{},n=o.i!=null?o.i:o.f!=null?o.f:e;return typeof n=="number"?n:parseInt(n,10)}function rx(r){switch(typeof r=="string"&&(r=Xe[r]),r){case Xe.DT_FLOAT:case Xe.DT_HALF:return"float32";case Xe.DT_INT32:case Xe.DT_INT64:case Xe.DT_INT8:case Xe.DT_UINT8:return"int32";case Xe.DT_BOOL:return"bool";case Xe.DT_DOUBLE:return"float32";case Xe.DT_STRING:return"string";default:return null}}function Dk(r,t,e){let o=r[t];return o&&o.func?o.func.name:e}function Lf(r,t,e){let o=r[t];return o&&o.type?rx(o.type):e}function Bf(r,t,e){let o=r[t];return o&&o.list&&o.list.type?o.list.type.map(n=>rx(n)):e}function Fk(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(t=>typeof t.size=="number"?t.size:parseInt(t.size,10)):[]}function Mf(r,t,e){let o=r[t];return o&&o.shape?Fk(o.shape):e}function Vf(r,t,e){let o=r[t];return o?((o.list.f&&o.list.f.length?o.list.f:o.list.i)||[]).map(n=>typeof n=="number"?n:parseInt(n,10)):e}function Gf(r,t,e,o=!1){let n=r[t];return n&&n.list&&n.list.s?n.list.s.map(s=>Ak(s,o)):e}function zf(r,t,e){let o=r[t];return o&&o.list&&o.list.shape?o.list.shape.map(n=>Fk(n)):e}function Wf(r,t,e){let o=r[t];return o&&o.list&&o.list.b?o.list.b:e}var Uf=class{constructor(t,e,o){this.node=t,this.tensorMap=e,this.context=o,this.inputs=[],this.attrs={},this.inputs=t.inputNames.map(n=>this.getInput(n)),t.rawAttrs!=null&&(this.attrs=Object.keys(t.rawAttrs).reduce((n,s)=>(n[s]=this.getAttr(s),n),{}))}getInput(t){return oe(t,this.tensorMap,this.context)}getAttr(t,e){let o=this.node.rawAttrs[t];if(o.tensor!=null)return oe(t,this.tensorMap,this.context);if(o.i!=null||o.f!=null)return Pf(this.node.rawAttrs,t,e);if(o.s!=null)return _f(this.node.rawAttrs,t,e);if(o.b!=null)return Of(this.node.rawAttrs,t,e);if(o.shape!=null)return Mf(this.node.rawAttrs,t,e);if(o.type!=null)return Lf(this.node.rawAttrs,t,e);if(o.list!=null){if(o.list.i!=null||o.list.f!=null)return Vf(this.node.rawAttrs,t,e);if(o.list.s!=null)return Gf(this.node.rawAttrs,t,e);if(o.list.shape!=null)return zf(this.node.rawAttrs,t,e);if(o.list.b!=null)return Wf(this.node.rawAttrs,t,e);if(o.list.type!=null)return Bf(this.node.rawAttrs,t,e)}return e}};var kt={};Ft(kt,{OP_SCOPE_SUFFIX:()=>Fd,abs:()=>ie,acos:()=>jl,acosh:()=>Yl,add:()=>$t,addN:()=>Py,all:()=>Ql,any:()=>tc,argMax:()=>ec,argMin:()=>rc,asin:()=>oc,asinh:()=>nc,atan:()=>sc,atan2:()=>ac,atanh:()=>ic,avgPool:()=>di,avgPool3d:()=>My,basicLSTMCell:()=>Vy,batchNorm:()=>Rr,batchNorm2d:()=>zy,batchNorm3d:()=>Wy,batchNorm4d:()=>Uy,batchToSpaceND:()=>hi,bincount:()=>lc,booleanMaskAsync:()=>AA,broadcastArgs:()=>Hy,broadcastTo:()=>Dr,buffer:()=>et,cast:()=>xt,ceil:()=>cc,clipByValue:()=>uc,clone:()=>_e,complex:()=>Ne,concat:()=>_t,concat1d:()=>mc,concat2d:()=>Ky,concat3d:()=>qy,concat4d:()=>Xy,conv1d:()=>fc,conv2d:()=>Ar,conv2dTranspose:()=>hc,conv3d:()=>jy,conv3dTranspose:()=>Zy,cos:()=>gc,cosh:()=>xc,cosineWindow:()=>Lp,cumprod:()=>yc,cumsum:()=>bc,denseBincount:()=>Qy,depthToSpace:()=>Cc,depthwiseConv2d:()=>No,diag:()=>Jy,dilation2d:()=>Tc,div:()=>Mt,divNoNan:()=>wc,dot:()=>Sc,dropout:()=>WA,einsum:()=>tb,elu:()=>xi,enclosingPowerOfTwo:()=>ph,equal:()=>gi,erf:()=>Ic,euclideanNorm:()=>Ec,exp:()=>Oe,expandDims:()=>Ue,expm1:()=>$c,eye:()=>Rc,fft:()=>Ro,fill:()=>Io,floor:()=>yi,floorDiv:()=>mi,fused:()=>lh,gather:()=>bi,gatherND:()=>GA,greater:()=>Qr,greaterEqual:()=>Ci,ifft:()=>eo,imag:()=>So,image:()=>UF,inTopKAsync:()=>HA,irfft:()=>_i,isFinite:()=>Dc,isInf:()=>Ac,isNaN:()=>Fc,leakyRelu:()=>Ti,less:()=>_c,lessEqual:()=>Eo,linalg:()=>HF,linspace:()=>ob,localResponseNormalization:()=>Pc,log:()=>xr,log1p:()=>wi,logSigmoid:()=>Lc,logSoftmax:()=>Bc,logSumExp:()=>Ii,logicalAnd:()=>Jr,logicalNot:()=>Ni,logicalOr:()=>vi,logicalXor:()=>Mc,losses:()=>KF,lowerBound:()=>nb,matMul:()=>wt,max:()=>tr,maxPool:()=>ki,maxPool3d:()=>sb,maxPoolWithArgmax:()=>ab,maximum:()=>Gc,mean:()=>to,meshgrid:()=>ib,min:()=>Zn,minimum:()=>Ei,mirrorPad:()=>zc,mod:()=>Wc,moments:()=>pb,movingAverage:()=>_A,mul:()=>st,multiRNNCell:()=>lb,multinomial:()=>cb,neg:()=>ue,norm:()=>Zr,notEqual:()=>$i,oneHot:()=>Hl,ones:()=>Or,onesLike:()=>Uc,op:()=>I,outerProduct:()=>ub,pad:()=>er,pad1d:()=>mb,pad2d:()=>fb,pad3d:()=>db,pad4d:()=>hb,pool:()=>Hc,pow:()=>ko,prelu:()=>Di,print:()=>Gl,prod:()=>Kc,raggedGather:()=>gb,raggedTensorToTensor:()=>xb,rand:()=>yb,randomGamma:()=>Ob,randomNormal:()=>Zc,randomStandardNormal:()=>Pb,randomUniform:()=>Qc,range:()=>$o,real:()=>jr,reciprocal:()=>Jc,relu:()=>Pr,relu6:()=>Ai,reshape:()=>P,reverse:()=>ke,reverse1d:()=>Lb,reverse2d:()=>Bb,reverse3d:()=>Mb,reverse4d:()=>Vb,rfft:()=>Do,round:()=>Fi,rsqrt:()=>tu,scalar:()=>mt,scatterND:()=>PA,searchSorted:()=>Fp,selu:()=>eu,separableConv2d:()=>ru,setdiff1dAsync:()=>Gb,sigmoid:()=>Je,sign:()=>ou,signal:()=>uh,sin:()=>nu,sinh:()=>su,slice:()=>ht,slice1d:()=>zb,slice2d:()=>Wb,slice3d:()=>Ub,slice4d:()=>Hb,softmax:()=>au,softplus:()=>Si,spaceToBatchND:()=>Ri,sparse:()=>qF,sparseToDense:()=>MA,spectral:()=>WF,split:()=>yr,sqrt:()=>Qn,square:()=>Fr,squaredDifference:()=>Oi,squeeze:()=>Ao,stack:()=>me,step:()=>Pi,stridedSlice:()=>pu,string:()=>XF,sub:()=>ut,sum:()=>St,tan:()=>lu,tanh:()=>Yn,tensor:()=>ce,tensor1d:()=>ye,tensor2d:()=>Fo,tensor3d:()=>Ny,tensor4d:()=>Kb,tensor5d:()=>qb,tensor6d:()=>Xb,tile:()=>_r,topk:()=>cu,transpose:()=>ui,truncatedNormal:()=>jb,unique:()=>uu,unsortedSegmentSum:()=>mu,unstack:()=>Ee,upperBound:()=>Yb,variable:()=>Zb,where:()=>We,whereAsync:()=>du,zeros:()=>Pe,zerosLike:()=>vo});var _k=(r,t,e,o=kt)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[o.add(C("a",r,t,e),C("b",r,t,e))];case"AddN":return[o.addN(C("tensors",r,t,e))];case"FloorMod":case"Mod":return[o.mod(C("a",r,t,e),C("b",r,t,e))];case"Mul":return[o.mul(C("a",r,t,e),C("b",r,t,e))];case"RealDiv":case"Div":return[o.div(C("a",r,t,e),C("b",r,t,e))];case"DivNoNan":return[o.divNoNan(C("a",r,t,e),C("b",r,t,e))];case"FloorDiv":return[o.floorDiv(C("a",r,t,e),C("b",r,t,e))];case"Sub":return[o.sub(C("a",r,t,e),C("b",r,t,e))];case"Minimum":return[o.minimum(C("a",r,t,e),C("b",r,t,e))];case"Maximum":return[o.maximum(C("a",r,t,e),C("b",r,t,e))];case"Pow":return[o.pow(C("a",r,t,e),C("b",r,t,e))];case"SquaredDifference":return[o.squaredDifference(C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Ok=(r,t,e,o=kt)=>{switch(r.op){case"Abs":case"ComplexAbs":return[o.abs(C("x",r,t,e))];case"Acos":return[o.acos(C("x",r,t,e))];case"Acosh":return[o.acosh(C("x",r,t,e))];case"Asin":return[o.asin(C("x",r,t,e))];case"Asinh":return[o.asinh(C("x",r,t,e))];case"Atan":return[o.atan(C("x",r,t,e))];case"Atan2":return[o.atan2(C("x",r,t,e),C("y",r,t,e))];case"Atanh":return[o.atanh(C("x",r,t,e))];case"Ceil":return[o.ceil(C("x",r,t,e))];case"Complex":return[o.complex(C("real",r,t,e),C("imag",r,t,e))];case"Cos":return[o.cos(C("x",r,t,e))];case"Cosh":return[o.cosh(C("x",r,t,e))];case"Elu":return[o.elu(C("x",r,t,e))];case"Erf":return[o.erf(C("x",r,t,e))];case"Exp":return[o.exp(C("x",r,t,e))];case"Expm1":return[o.expm1(C("x",r,t,e))];case"Floor":return[o.floor(C("x",r,t,e))];case"Log":return[o.log(C("x",r,t,e))];case"Log1p":return[o.log1p(C("x",r,t,e))];case"Imag":return[o.imag(C("x",r,t,e))];case"Neg":return[o.neg(C("x",r,t,e))];case"Reciprocal":return[o.reciprocal(C("x",r,t,e))];case"Real":return[o.real(C("x",r,t,e))];case"Relu":return[o.relu(C("x",r,t,e))];case"Round":return[o.round(C("x",r,t,e))];case"Selu":return[o.selu(C("x",r,t,e))];case"Sigmoid":return[o.sigmoid(C("x",r,t,e))];case"Sin":return[o.sin(C("x",r,t,e))];case"Sign":return[o.sign(C("x",r,t,e))];case"Sinh":return[o.sinh(C("x",r,t,e))];case"Softplus":return[o.softplus(C("x",r,t,e))];case"Sqrt":return[o.sqrt(C("x",r,t,e))];case"Square":return[o.square(C("x",r,t,e))];case"Tanh":return[o.tanh(C("x",r,t,e))];case"Tan":return[o.tan(C("x",r,t,e))];case"ClipByValue":return[o.clipByValue(C("x",r,t,e),C("clipValueMin",r,t,e),C("clipValueMax",r,t,e))];case"Relu6":return[o.relu6(C("x",r,t,e))];case"Rsqrt":return[o.rsqrt(oe(r.inputNames[0],t,e))];case"Prod":return[o.prod(C("x",r,t,e),C("axes",r,t,e))];case"LeakyRelu":return[o.leakyRelu(C("x",r,t,e),C("alpha",r,t,e))];case"Prelu":return[o.prelu(C("x",r,t,e),C("alpha",r,t,e))];case"IsNan":return[o.isNaN(oe(r.inputNames[0],t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function Me(r,t,e=""){if(!(typeof r=="number"||typeof t=="number")){y.assert(r.length===t.length,()=>e+` Shapes ${r} and ${t} must match`);for(let o=0;o<r.length;o++){let n=r[o],s=t[o];y.assert(n<0||s<0||n===s,()=>e+` Shapes ${r} and ${t} must match`)}}}function Pk(r){return!(typeof r=="number"||r.some(t=>t<0))}function pp(r,t,e){let o=Hf(r,e),n=!Pk(o);if(n&&t.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${o}`);if(n&&t.forEach(s=>{o=Hf(s.shape,o)}),!Pk(o))throw new Error(`Non-fully-defined elementShape: ${o}`);return o}function Hf(r,t){if(typeof r=="number")return t;if(typeof t=="number")return r;if(r.length!==t.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${t}`);let e=[];for(let o=0;o<r.length;++o){let n=r[o],s=t[o];if(n>=0&&s>=0&&n!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${t}`);e[o]=n>=0?n:s}return e}var Kf=class{constructor(t,e,o,n,s,a,i){this.name=t,this.dtype=e,this.maxSize=o,this.elementShape=n,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=i,this.tensors=[],this.closed_=!1,this.idTensor=mt(0),gr(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.tensor.id))&&e.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||t>=this.size())throw new Error(`Tried to read from index ${t}, but array size is: ${this.size()}`);let e=this.tensors[t];if(e.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${t} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(e.cleared=!0),e.read=!0,e.tensor}readMany(t){return t.map(e=>this.read(e))}write(t,e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||!this.dynamicSize&&t>=this.maxSize)throw new Error(`Tried to write to index ${t}, but array is not resizeable and size is: ${this.maxSize}`);let o=this.tensors[t]||{};if(e.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t},
          because the value dtype is ${e.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=e.shape),Me(this.elementShape,e.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${t}.`),o.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been read.`);if(o.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been written.`);o.tensor=e,gr(e),o.written=!0,this.tensors[t]=o}writeMany(t,e){if(t.length!==e.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${t.length} is not the same as tensors size: ${e.length}.`);t.forEach((o,n)=>this.write(o,e[n]))}gather(t,e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${e}`);if(t)t=t.slice(0,this.size());else{t=[];for(let n=0;n<this.size();n++)t.push(n)}if(t.length===0)return ce([],[0].concat(this.elementShape));let o=this.readMany(t);return Me(this.elementShape,o[0].shape,"TensorArray shape mismatch: "),me(o,0)}concat(t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${t}`);if(this.size()===0)return ce([],[0].concat(this.elementShape));let e=[];for(let n=0;n<this.size();n++)e.push(n);let o=this.readMany(e);return Me(this.elementShape,o[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${o[0].shape})`),_t(o,0)}scatter(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);if(t.length!==e.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);let o=Math.max(...t);if(!this.dynamicSize&&o>=this.maxSize)throw new Error(`Max index must be < array size (${o}  vs. ${this.maxSize})`);this.writeMany(t,Ee(e,0))}split(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);let o=0,n=t.map(p=>(o+=p,o));if(o!==e.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${e.shape}`);if(!this.dynamicSize&&t.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${t.length}), and the TensorArray is not marked as dynamically resizeable`);let s=o===0?0:e.size/o,a=[];te(()=>{e=P(e,[1,o,s]);for(let p=0;p<t.length;++p){let c=[0,p===0?0:n[p-1],0],u=[1,t[p],s];a[p]=P(ht(e,c,u),this.elementShape)}return a});let i=[];for(let p=0;p<t.length;p++)i[p]=p;this.writeMany(i,a)}};var lp=class r{constructor(t,e,o,n=-1){this.tensors=t,this.elementShape=e,this.elementDtype=o,t?.forEach(s=>{if(o!==s.dtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${s.dtype}`);Me(e,s.shape,"TensorList shape mismatch: "),gr(s)}),this.idTensor=mt(0),this.maxNumElements=n,gr(this.idTensor)}get id(){return this.idTensor.id}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.id))&&e.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(t,e,o=-1){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(o!==-1&&this.tensors.length!==o)throw new Error(`Operation expected a list with ${o} elements but got a list with ${this.tensors.length} elements.`);Me(t,this.elementShape,"TensorList shape mismatch: ");let n=pp(this.elementShape,this.tensors,t);return te(()=>{let s=this.tensors.map(a=>P(a,n));return me(s,0)})}popBack(t,e){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let o=pp(this.elementShape,this.tensors,t),n=this.tensors.pop();return n.kept=!1,Me(n.shape,t,"TensorList shape mismatch: "),P(n,o)}pushBack(t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(Me(t.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");gr(t),this.tensors.push(t)}resize(t){if(t<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw new Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);let e=new r([],this.elementShape,this.elementDtype,this.maxNumElements);e.tensors.length=t;for(let o=0;o<Math.min(this.tensors.length,t);++o)e.tensors[o]=this.tensors[o];return e}getItem(t,e,o){if(o!==this.elementDtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${this.elementDtype}`);if(t<0||t>this.tensors.length)throw new Error(`Trying to access element ${t} in a list with ${this.tensors.length} elements.`);if(this.tensors[t]==null)throw new Error(`element at index ${t} is null.`);Me(this.tensors[t].shape,e,"TensorList shape mismatch: ");let n=pp(this.elementShape,this.tensors,e);return P(this.tensors[t],n)}setItem(t,e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(t<0||this.maxNumElements!==-1&&t>=this.maxNumElements)throw new Error(`Trying to set element ${t} in a list with max ${this.maxNumElements} elements.`);Me(this.elementShape,e.shape,"TensorList shape mismatch: "),gr(e),this.tensors[t]!=null&&(this.tensors[t].kept=!1),this.tensors[t]=e}gather(t,e,o){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);Me(this.elementShape,o,"TensorList shape mismatch: "),t=t.slice(0,this.size());let n=pp(this.elementShape,this.tensors,o);return t.length===0?ce([],[0].concat(n)):te(()=>{let s=t.map(a=>P(this.tensors[a],n));return me(s,0)})}concat(t,e){if(t&&t!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${t}`);Me(this.elementShape,e,"TensorList shape mismatch: ");let o=pp(this.elementShape,this.tensors,e);return this.size()===0?ce([],[0].concat(o)):te(()=>{let n=this.tensors.map(s=>P(s,o));return _t(n,0)})}};function Lk(r,t,e){let o=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==e)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${e}`);let n=r.shape.slice(1);Me(n,t,"TensorList shape mismatch: ");let s=Ee(r);return new lp(s,t,o)}function Bk(r,t,e,o){return new lp([],r,t,o)}function Mk(r,t,e,o){if(t.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${r.shape[0]}`);let n=Math.max(...t);if(o!=null&&o!==-1&&n>=o)throw new Error(`Max index must be < array size (${n}  vs. ${o})`);let s=new lp([],e,r.dtype,o),a=Ee(r,0);return t.forEach((i,p)=>{s.setItem(i,a[p])}),s}function Vk(r,t,e){let o=0,n=t.map(c=>(o+=c,o));if(o!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=Hf(s,e),i=o===0?0:r.size/o,p=te(()=>{let c=[];r=P(r,[1,o,i]);for(let u=0;u<t.length;++u){let f=[0,u===0?0:n[u-1],0],d=[1,t[u],i];c[u]=P(ht(r,f,d),a)}return r.dispose(),c}),l=new lp([],e,r.dtype,t.length);for(let c=0;c<p.length;c++)l.setItem(c,p[c]);return l}var Gk=async(r,t,e)=>{switch(r.op){case"If":case"StatelessIf":{let o=C("thenBranch",r,t,e),n=C("elseBranch",r,t,e),s=C("cond",r,t,e),a=C("args",r,t,e);return(await s.data())[0]?e.functionMap[o].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap):e.functionMap[n].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap)}case"While":case"StatelessWhile":{let o=C("body",r,t,e),n=C("cond",r,t,e),s=C("args",r,t,e),a=await e.functionMap[n].executeFunctionAsync(s,e.tensorArrayMap,e.tensorListMap),i=s.map(c=>c.id),p=await a[0].data();a.forEach(c=>{!c.kept&&i.indexOf(c.id)===-1&&c.dispose()});let l=s;for(;p[0];){let c=l;l=await e.functionMap[o].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);let u=l.map(f=>f.id);c.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&u.indexOf(f.id)===-1&&f.dispose()});let m=await e.functionMap[n].executeFunctionAsync(l,e.tensorArrayMap,e.tensorListMap);p=await m[0].data(),m.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&u.indexOf(f.id)===-1&&f.dispose()})}return l}case"LoopCond":{let o=C("pred",r,t,e);return[wr(o)]}case"Switch":{let o=C("pred",r,t,e),n=C("data",r,t,e);return n.kept||(n=wr(n)),(await o.data())[0]?[void 0,n]:[n,void 0]}case"Merge":{let o=r.inputNames.find(n=>oe(n,t,e)!==void 0);if(o){let n=oe(o,t,e);return[wr(n)]}return}case"Enter":{let o=C("frameName",r,t,e),n=C("tensor",r,t,e);return e.enterFrame(o),[wr(n)]}case"Exit":{let o=C("tensor",r,t,e);return e.exitFrame(),[wr(o)]}case"NextIteration":{let o=C("tensor",r,t,e);return e.nextIteration(),[wr(o)]}case"TensorArrayV3":{let o=C("size",r,t,e),n=C("dtype",r,t,e),s=C("elementShape",r,t,e),a=C("dynamicSize",r,t,e),i=C("clearAfterRead",r,t,e),p=C("identicalElementShapes",r,t,e),l=C("name",r,t,e),c=new Kf(l,n,o,s,p,a,i);return e.addTensorArray(c),[c.idTensor,mt(1)]}case"TensorArrayWriteV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.write(n,s),[a.idTensor]}case"TensorArrayReadV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e);return[e.getTensorArray(o.id).read(n)]}case"TensorArrayGatherV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("dtype",r,t,e);return[e.getTensorArray(o.id).gather(n,s)]}case"TensorArrayScatterV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.scatter(n,s),[a.idTensor]}case"TensorArrayConcatV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id),s=C("dtype",r,t,e);return[n.concat(s)]}case"TensorArraySplitV3":{let o=C("tensorArrayId",r,t,e),n=C("tensor",r,t,e),s=C("lengths",r,t,e),a=e.getTensorArray(o.id);return a.split(s,n),[a.idTensor]}case"TensorArraySizeV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return[mt(n.size(),"int32")]}case"TensorArrayCloseV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return n.clearAndClose(),[n.idTensor]}case"TensorListSetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorList(o.id);return a.setItem(n,s),[a.idTensor]}case"TensorListGetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).getItem(n,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let o=C("indices",r,t,e),n=C("tensor",r,t,e),s=C("elementShape",r,t,e),a=C("numElements",r,t,e),i=Mk(n,o,s,a);return e.addTensorList(i),[i.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let o=C("elementShape",r,t,e),n=C("elementDType",r,t,e),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=C(s,r,t,e),i=r.op==="TensorListReserve"?-1:a,p=Bk(o,n,a,i);return e.addTensorList(p),[p.idTensor]}case"TensorListGather":{let o=C("tensorListId",r,t,e),n=C("indices",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).gather(n,a,s)]}case"TensorListStack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=C("numElements",r,t,e);return[e.getTensorList(o.id).stack(n,s,a)]}case"TensorListFromTensor":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=Lk(o,n,s);return e.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id),s=C("dtype",r,t,e),a=C("elementShape",r,t,e);return[n.concat(s,a)]}case"TensorListPushBack":{let o=C("tensorListId",r,t,e),n=C("tensor",r,t,e),s=e.getTensorList(o.id);return s.pushBack(n),[s.idTensor]}case"TensorListPopBack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e);return[e.getTensorList(o.id).popBack(n,s)]}case"TensorListSplit":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("lengths",r,t,e),a=Vk(o,s,n);return e.addTensorList(a),[a.idTensor]}case"TensorListLength":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id);return[mt(n.size(),"int32")]}case"TensorListResize":{let o=C("tensorListId",r,t,e),n=C("size",r,t,e),a=e.getTensorList(o.id).resize(n);return e.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};function zk(r,t,e){let[o,n]=C("fusedOps",r,t,e),s=o==="biasadd",a=!s,i=n==="prelu",p=o==="fusedbatchnorm",l=C("numArgs",r,t,e);if(s){if(i&&l!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&s&&l!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(p)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let c=C("strides",r,t,e),u=sl(r,t,e),m=C("dataFormat",r,t,e).toUpperCase(),f=C("dilations",r,t,e),[d,g]=C("args",r,t,e);a&&(g=d,d=void 0);let h=C("leakyreluAlpha",r,t,e);return{stride:c,pad:u,dataFormat:m,dilations:f,biasArg:d,preluArg:g,activationFunc:n,leakyreluAlpha:h}}var Wk=(r,t,e,o=kt)=>{switch(r.op){case"Conv1D":{let n=C("stride",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilation",r,t,e);return[o.conv1d(C("x",r,t,e),C("filter",r,t,e),n,s,a,i)]}case"Conv2D":{let n=C("strides",r,t,e),s=sl(r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv2d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,a,[i[1],i[2]])]}case"_FusedConv2D":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:l,activationFunc:c,leakyreluAlpha:u}=zk(r,t,e);return[o.fused.conv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:c,preluActivationWeights:l,leakyreluAlpha:u})]}case"FusedDepthwiseConv2dNative":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:p,preluArg:l,activationFunc:c,leakyreluAlpha:u}=zk(r,t,e);return[o.fused.depthwiseConv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:p,activation:c,preluActivationWeights:l,leakyreluAlpha:u})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let n=C("outputShape",r,t,e),s=C("strides",r,t,e),a=sl(r,t,e);return[o.conv2dTranspose(C("x",r,t,e),C("filter",r,t,e),n,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let n=C("strides",r,t,e),s=sl(r,t,e),a=C("dilations",r,t,e),i=C("dataFormat",r,t,e).toUpperCase();return[o.depthwiseConv2d(C("input",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,i,[a[1],a[2]])]}case"Conv3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv3d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2],n[3]],s,a,[i[1],i[2],i[3]])]}case"AvgPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPoolWithArgmax":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e),i=C("includeBatchInIndex",r,t,e),{result:p,indexes:l}=o.maxPoolWithArgmax(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s,i);return[p,l]}case"AvgPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"MaxPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"Dilation2D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dilations",r,t,e),i=n[1],p=n[2],l=a[1],c=a[2];return[o.dilation2d(C("x",r,t,e),C("filter",r,t,e),[i,p],s,[l,c],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Uk=(r,t,e,o=kt)=>{switch(r.op){case"Fill":{let n=C("shape",r,t,e),s=C("dtype",r,t,e),a=C("value",r,t,e);return[o.fill(n,a,s)]}case"LinSpace":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("num",r,t,e);return[o.linspace(n,s,a)]}case"Multinomial":{let n=C("logits",r,t,e),s=C("numSamples",r,t,e),a=C("seed",r,t,e);return[o.multinomial(n,s,a)]}case"OneHot":{let n=C("indices",r,t,e),s=C("depth",r,t,e),a=C("onValue",r,t,e),i=C("offValue",r,t,e),p=C("dtype",r,t,e);return[o.oneHot(n,s,a,i,p)]}case"Ones":return[o.ones(C("shape",r,t,e),C("dtype",r,t,e))];case"OnesLike":return[o.onesLike(C("x",r,t,e))];case"RandomStandardNormal":return[o.randomStandardNormal(C("shape",r,t,e),C("dtype",r,t,e),C("seed",r,t,e))];case"RandomUniform":return[o.randomUniform(C("shape",r,t,e),C("minval",r,t,e),C("maxval",r,t,e),C("dtype",r,t,e))];case"Range":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("step",r,t,e);return[o.range(n,s,a,C("dtype",r,t,e))]}case"TruncatedNormal":{let n=C("shape",r,t,e),s=C("mean",r,t,e),a=C("stdDev",r,t,e),i=C("seed",r,t,e);return[o.truncatedNormal(n,s,a,C("dtype",r,t,e),i)]}case"Zeros":return[o.zeros(C("shape",r,t,e),C("dtype",r,t,e))];case"ZerosLike":return[o.zerosLike(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function ox(r,t,e){let o=C("boxes",r,t,e),n=C("scores",r,t,e),s=C("maxOutputSize",r,t,e),a=C("iouThreshold",r,t,e),i=C("scoreThreshold",r,t,e),p=C("softNmsSigma",r,t,e);return{boxes:o,scores:n,maxOutputSize:s,iouThreshold:a,scoreThreshold:i,softNmsSigma:p}}var Hk=async(r,t,e,o,n=kt)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:l,softNmsSigma:c}=ox(r,t,e),u=await n.image.nonMaxSuppressionWithScoreAsync(s,a,i,p,l,c);return[u.selectedIndices,u.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:l}=ox(r,t,e),c=C("padToMaxOutputSize",r,t,e),u=await n.image.nonMaxSuppressionPaddedAsync(s,a,i,p,l,c);return[u.selectedIndices,u.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:p,scoreThreshold:l}=ox(r,t,e);return[await n.image.nonMaxSuppressionAsync(s,a,i,p,l)]}case"Where":{let s=n.cast(C("condition",r,t,e),"bool"),a=[await n.whereAsync(s)];return s.dispose(),a}case"ListDiff":return n.setdiff1dAsync(C("x",r,t,e),C("y",r,t,e));default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Kk=(r,t,e,o=kt)=>{switch(r.op){case"LowerBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.lowerBound(n,s)]}case"TopKV2":{let n=C("x",r,t,e),s=C("k",r,t,e),a=C("sorted",r,t,e),i=o.topk(n,s,a);return[i.values,i.indices]}case"UpperBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.upperBound(n,s)]}case"Unique":{let n=C("x",r,t,e),s=o.unique(n);return[s.values,s.indices]}case"UniqueV2":{let n=C("x",r,t,e),s=C("axis",r,t,e),a=o.unique(n,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var qk=(r,t,e,o=kt)=>{switch(r.op){case"Const":return t[r.name];case"PlaceholderWithDefault":let n=C("default",r,t,e);return[oe(r.name,t,e)||n];case"Placeholder":return[oe(r.name,t,e)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let c=C("x",r,t,e);return[wr(c)]}case"IdentityN":return C("x",r,t,e).map(c=>wr(c));case"Snapshot":let s=C("x",r,t,e);return[wr(s)];case"Shape":return[o.tensor1d(C("x",r,t,e).shape,"int32")];case"ShapeN":return C("x",r,t,e).map(c=>o.tensor1d(c.shape));case"Size":return[o.scalar(C("x",r,t,e).size,"int32")];case"Rank":return[o.scalar(C("x",r,t,e).rank,"int32")];case"NoOp":return[o.scalar(1)];case"Print":let a=C("x",r,t,e),i=C("data",r,t,e),p=C("message",r,t,e),l=C("summarize",r,t,e);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(p);for(let c=0;c<i.length;c++)console.log(Array.prototype.slice.call(i[c].dataSync()).slice(0,l));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var qf=class{constructor(t,e){this.keyDType=t,this.valueDType=e,this.handle=mt(0),this.tensorMap=new Map,gr(this.handle)}get id(){return this.handle.id}clearAndClose(){this.tensorMap.forEach(t=>t.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return mt(this.size(),"int32")}async import(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return this.tensorMap.forEach(n=>n.dispose()),this.tensorMap.clear(),te(()=>{let n=Ee(e),s=o.length,a=n.length;y.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let i=0;i<s;i++){let p=o[i],l=n[i];gr(l),this.tensorMap.set(p,l)}return this.handle})}async find(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return te(()=>{let n=[];for(let s=0;s<o.length;s++){let a=o[s],i=this.findWithDefault(a,e);n.push(i)}return me(n)})}findWithDefault(t,e){let o=this.tensorMap.get(t);return o??e}checkKeyAndValueTensor(t,e){if(t.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${t.dtype}`);if(e.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${e.dtype}`)}};var Xk=async(r,t,e,o)=>{switch(r.op){case"HashTable":case"HashTableV2":{let n=C("keyDType",r,t,e),s=C("valueDType",r,t,e),a=new qf(n,s);return o.addHashTable(r.name,a),[a.handle]}case"LookupTableImport":case"LookupTableImportV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("values",r,t,e);return[await o.getHashTableById(n.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("defaultValue",r,t,e);return[await o.getHashTableById(n.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let n=C("tableHandle",r,t,e,o);return[o.getHashTableById(n.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var jk=(r,t,e,o=kt)=>{switch(r.op){case"ResizeBilinear":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeBilinear(n,[s[0],s[1]],a,i)]}case"ResizeNearestNeighbor":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeNearestNeighbor(n,[s[0],s[1]],a,i)]}case"CropAndResize":{let n=C("image",r,t,e),s=C("boxes",r,t,e),a=C("boxInd",r,t,e),i=C("cropSize",r,t,e),p=C("method",r,t,e),l=C("extrapolationValue",r,t,e);return[o.image.cropAndResize(n,s,a,i,p,l)]}case"ImageProjectiveTransformV3":{let n=C("images",r,t,e),s=C("transforms",r,t,e),a=C("outputShape",r,t,e),i=C("fillValue",r,t,e),p=C("interpolation",r,t,e),l=C("fillMode",r,t,e);return[o.image.transform(n,s,p.toLowerCase(),l.toLowerCase(),i,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Yk=(r,t,e,o=kt)=>{switch(r.op){case"Equal":return[o.equal(C("a",r,t,e),C("b",r,t,e))];case"NotEqual":return[o.notEqual(C("a",r,t,e),C("b",r,t,e))];case"Greater":return[o.greater(C("a",r,t,e),C("b",r,t,e))];case"GreaterEqual":return[o.greaterEqual(C("a",r,t,e),C("b",r,t,e))];case"Less":return[o.less(C("a",r,t,e),C("b",r,t,e))];case"LessEqual":return[o.lessEqual(C("a",r,t,e),C("b",r,t,e))];case"LogicalAnd":return[o.logicalAnd(C("a",r,t,e),C("b",r,t,e))];case"LogicalNot":return[o.logicalNot(C("a",r,t,e))];case"LogicalOr":return[o.logicalOr(C("a",r,t,e),C("b",r,t,e))];case"Select":case"SelectV2":return[o.where(C("condition",r,t,e),C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Zk=(r,t,e,o=kt)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[o.matMul(C("a",r,t,e),C("b",r,t,e),C("transposeA",r,t,e),C("transposeB",r,t,e))];case"Einsum":return[o.einsum(C("equation",r,t,e),...C("tensors",r,t,e))];case"Transpose":return[o.transpose(C("x",r,t,e),C("perm",r,t,e))];case"_FusedMatMul":let[n,s]=C("fusedOps",r,t,e),a=n==="biasadd",i=s==="prelu",p=C("numArgs",r,t,e),l=C("leakyreluAlpha",r,t,e);if(a){if(i&&p!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&p!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[c,u]=C("args",r,t,e);return[o.fused.matMul({a:C("a",r,t,e),b:C("b",r,t,e),transposeA:C("transposeA",r,t,e),transposeB:C("transposeB",r,t,e),bias:c,activation:s,preluActivationWeights:u,leakyreluAlpha:l})];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Qk=(r,t,e,o=kt)=>{switch(r.op){case"EuclideanNorm":return[o.euclideanNorm(C("x",r,t,e),C("axis",r,t,e),C("keepDims",r,t,e))];case"FusedBatchNorm":case"FusedBatchNormV2":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"FusedBatchNormV3":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"LRN":return[o.localResponseNormalization(C("x",r,t,e),C("radius",r,t,e),C("bias",r,t,e),C("alpha",r,t,e),C("beta",r,t,e))];case"Softmax":return[o.softmax(C("x",r,t,e))];case"LogSoftmax":return[o.logSoftmax(C("x",r,t,e))];case"SparseToDense":return[o.sparseToDense(C("sparseIndices",r,t,e),C("outputShape",r,t,e),C("sparseValues",r,t,e),C("defaultValue",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Jk=(r,t,e,o=kt)=>{switch(r.op){case"Max":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.max(C("x",r,t,e),i,p)]}case"Mean":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.mean(C("x",r,t,e),i,p)]}case"Min":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.min(C("x",r,t,e),i,p)]}case"Sum":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.sum(C("x",r,t,e),i,p)]}case"All":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.all(C("x",r,t,e),i,p)]}case"Any":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.any(C("x",r,t,e),i,p)]}case"ArgMax":{let i=C("axis",r,t,e);return[o.argMax(C("x",r,t,e),i)]}case"ArgMin":{let i=C("axis",r,t,e);return[o.argMin(C("x",r,t,e),i)]}case"Prod":{let i=C("axis",r,t,e),p=C("keepDims",r,t,e);return[o.prod(C("x",r,t,e),i,p)]}case"Cumprod":{let i=C("axis",r,t,e),p=C("exclusive",r,t,e),l=C("reverse",r,t,e);return[o.cumprod(C("x",r,t,e),i,p,l)]}case"Cumsum":{let i=C("axis",r,t,e),p=C("exclusive",r,t,e),l=C("reverse",r,t,e);return[o.cumsum(C("x",r,t,e),i,p,l)]}case"Bincount":let n=C("x",r,t,e),s=C("weights",r,t,e),a=C("size",r,t,e);return[o.bincount(n,s,a)];case"DenseBincount":{let i=C("x",r,t,e),p=C("weights",r,t,e),l=C("size",r,t,e),c=C("binaryOutput",r,t,e);return[o.denseBincount(i,p,l,c)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var tE=(r,t,e,o=kt)=>{switch(r.op){case"ConcatV2":case"Concat":{let n=C("n",r,t,e),s=C("axis",r,t,e),a=C("tensors",r,t,e);return a=a.slice(0,n),[o.concat(a,s)]}case"Gather":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gather(n,o.cast(s,"int32"),0)]}case"GatherV2":{let n=C("axis",r,t,e),s=C("batchDims",r,t,e),a=C("x",r,t,e),i=C("indices",r,t,e);return[o.gather(a,o.cast(i,"int32"),n,s)]}case"Reverse":{let n=C("dims",r,t,e),s=[];for(let i=0;i<n.length;i++)n[i]&&s.push(i);let a=C("x",r,t,e);return[o.reverse(a,s)]}case"ReverseV2":{let n=C("axis",r,t,e),s=C("x",r,t,e);return[o.reverse(s,n)]}case"Slice":{let n=C("begin",r,t,e),s=C("size",r,t,e);return[o.slice(C("x",r,t,e),n,s)]}case"StridedSlice":{let n=C("begin",r,t,e),s=C("end",r,t,e),a=C("strides",r,t,e),i=C("beginMask",r,t,e),p=C("endMask",r,t,e),l=C("ellipsisMask",r,t,e),c=C("newAxisMask",r,t,e),u=C("shrinkAxisMask",r,t,e),m=C("x",r,t,e);return[o.stridedSlice(m,n,s,a,i,p,l,c,u)]}case"Pack":return te(()=>{let n=C("axis",r,t,e),s=C("tensors",r,t,e),a=s[0].shape,i=o.squeeze(s[0]).shape,p=s.map(l=>{let c=y.arraysEqual(l.shape,a);if(!c&&!y.arraysEqual(o.squeeze(l).shape,i))throw new Error("the input tensors shape does not match");return c?l:o.reshape(l,a)});return[o.stack(p,n)]});case"Unpack":{let n=C("axis",r,t,e),s=C("tensor",r,t,e);return o.unstack(s,n)}case"Tile":{let n=C("reps",r,t,e);return[o.tile(C("x",r,t,e),n)]}case"Split":case"SplitV":{let n=C("axis",r,t,e),s=C("numOrSizeSplits",r,t,e),a=C("x",r,t,e);return o.split(a,s,n)}case"ScatterNd":{let n=C("indices",r,t,e),s=C("values",r,t,e),a=C("shape",r,t,e);return[o.scatterND(n,s,a)]}case"GatherNd":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gatherND(n,s)]}case"SparseToDense":{let n=C("sparseIndices",r,t,e),s=C("outputShape",r,t,e),a=C("sparseValues",r,t,e),i=C("defaultValue",r,t,e);return[o.sparseToDense(n,a,s,a.dtype===i.dtype?i:o.cast(i,a.dtype))]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var eE=(r,t,e,o=kt)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:n,outputValues:s,emptyRowIndicator:a,reverseIndexMap:i}=o.sparse.sparseFillEmptyRows(C("indices",r,t,e),C("values",r,t,e),C("denseShape",r,t,e),C("defaultValue",r,t,e));return[n,s,a,i]}case"SparseReshape":{let{outputIndices:n,outputShape:s}=o.sparse.sparseReshape(C("inputIndices",r,t,e),C("inputShape",r,t,e),C("newShape",r,t,e));return[n,s]}case"SparseSegmentMean":return[o.sparse.sparseSegmentMean(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];case"SparseSegmentSum":return[o.sparse.sparseSegmentSum(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var rE=(r,t,e,o=kt)=>{switch(r.op){case"FFT":return[o.fft(C("x",r,t,e))];case"IFFT":return[o.ifft(C("x",r,t,e))];case"RFFT":return[o.rfft(C("x",r,t,e))];case"IRFFT":return[o.irfft(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var oE=(r,t,e,o=kt)=>{switch(r.op){case"StringNGrams":{let{nGrams:n,nGramsSplits:s}=o.string.stringNGrams(C("data",r,t,e),C("dataSplits",r,t,e),C("separator",r,t,e),C("nGramWidths",r,t,e),C("leftPad",r,t,e),C("rightPad",r,t,e),C("padWidth",r,t,e),C("preserveShortSequences",r,t,e));return[n,s]}case"StringSplit":{let{indices:n,values:s,shape:a}=o.string.stringSplit(C("input",r,t,e),C("delimiter",r,t,e),C("skipEmpty",r,t,e));return[n,s,a]}case"StringToHashBucketFast":return[o.string.stringToHashBucketFast(C("input",r,t,e),C("numBuckets",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var nE=(r,t,e,o=kt)=>{switch(r.op){case"Cast":return[o.cast(C("x",r,t,e),C("dtype",r,t,e))];case"ExpandDims":{let n=C("axis",r,t,e);return[o.expandDims(C("x",r,t,e),n)]}case"Squeeze":{let n=C("axis",r,t,e);return[o.squeeze(C("x",r,t,e),n)]}case"Reshape":return[o.reshape(C("x",r,t,e),C("shape",r,t,e))];case"MirrorPad":return[o.mirrorPad(C("x",r,t,e),C("padding",r,t,e),C("mode",r,t,e))];case"PadV2":case"Pad":return[o.pad(C("x",r,t,e),C("padding",r,t,e),C("constantValue",r,t,e))];case"SpaceToBatchND":{let n=C("blockShape",r,t,e),s=C("paddings",r,t,e);return[o.spaceToBatchND(C("x",r,t,e),n,s)]}case"BatchToSpaceND":{let n=C("blockShape",r,t,e),s=C("crops",r,t,e);return[o.batchToSpaceND(C("x",r,t,e),n,s)]}case"DepthToSpace":{let n=C("blockSize",r,t,e),s=C("dataFormat",r,t,e).toUpperCase();return[o.depthToSpace(C("x",r,t,e),n,s)]}case"BroadcastTo":return[o.broadcastTo(C("x",r,t,e),C("shape",r,t,e))];case"BroadcastArgs":return[o.broadcastArgs(C("s0",r,t,e),C("s1",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function nx(r,t,e,o,n=te){let s=((a,i,p)=>{switch(a.category){case"arithmetic":return n(()=>_k(a,i,p));case"basic_math":return n(()=>Ok(a,i,p));case"control":return Gk(a,i,p);case"convolution":return n(()=>Wk(a,i,p));case"creation":return n(()=>Uk(a,i,p));case"dynamic":return Hk(a,i,p);case"evaluation":return n(()=>Kk(a,i,p));case"image":return n(()=>jk(a,i,p));case"graph":return n(()=>qk(a,i,p));case"logical":return n(()=>Yk(a,i,p));case"matrices":return n(()=>Zk(a,i,p));case"normalization":return n(()=>Qk(a,i,p));case"reduction":return n(()=>Jk(a,i,p));case"slice_join":return n(()=>tE(a,i,p));case"sparse":return n(()=>eE(a,i,p));case"spectral":return n(()=>rE(a,i,p));case"string":return n(()=>oE(a,i,p));case"transformation":return n(()=>nE(a,i,p));case"hash_table":return Xk(a,i,p,o);case"custom":let l=Af(a.op);if(l&&l.customExecutor)return l.customExecutor(new Uf(a,i,p));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,t,e);return y.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var il=class{constructor(t={},e={},o={},n={}){this.weightMap=t,this.tensorArrayMap=e,this.tensorListMap=o,this.functionMap=n,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(t,e){return{id:t,frameName:e,iterationId:0}}set currentContext(t){this.contexts!==t&&(this.contexts=t,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let t=[];for(let e=0;e<this.contexts.length-1;e++){let o=this.contexts.slice(0,this.contexts.length-e);t.push(this.contextIdforContexts(o))}t.push(""),this._currentContextIds=t}contextIdforContexts(t){return t?t.map(e=>e.id===0&&e.iterationId===0?"":`${e.frameName}-${e.iterationId}`).join("/"):""}enterFrame(t){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,t)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let t=Object.assign({},this.contexts[this.contexts.length-1]);t.iterationId+=1,t.id=this.lastId,this.contexts.splice(-1,1,t),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(t){return this.weightMap[t]}addTensorArray(t){this.tensorArrayMap[t.id]=t}getTensorArray(t){return this.tensorArrayMap[t]}addTensorList(t){this.tensorListMap[t.id]=t}getTensorList(t){return this.tensorListMap[t]}dispose(t){for(let e in this.tensorArrayMap)this.tensorArrayMap[e].clearAndClose(t);for(let e in this.tensorListMap)this.tensorListMap[e].clearAndClose(t)}};function sx(r,t,e,o){let n=new Set,s=[],a=null,i=null,p=new Set,l=Object.keys(r).map(m=>Se(m)[0]),c=[];o!=null&&(c=o.map(m=>Se(m.name)[0]));let u=[...t];for(;u.length>0;){let m=u.pop();if((ax(m)||c4(m)||u4(m))&&a==null&&(a=m,i=a.children.map(f=>f.name).filter(f=>n.has(f))),n.add(m.name),e[m.name]==null&&l.indexOf(m.name)===-1&&c.indexOf(m.name)===-1){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{p.has(f.name)||(p.add(f.name),u.push(f))})}}return{inputs:r,outputs:t,usedNodes:n,missingInputs:s,dynamicNode:a,syncInputs:i}}function sE(r,t,e){let{usedNodes:o,inputs:n}=e,s=[],a=Object.keys(n).map(c=>Se(c)[0]).map(c=>r.nodes[c]),i=r.initNodes;a.forEach(c=>{o.has(c.name)&&s.push(c)}),r.weights.forEach(c=>{o.has(c.name)&&s.push(c)}),i?.forEach(c=>{o.has(c.name)&&s.push(c)});let p=new Set,l=[];for(;s.length>0;){let c=s.pop();p.add(c.name),t[c.name]||l.push(c),c.children.forEach(u=>{!p.has(u.name)&&o.has(u.name)&&u.inputs.every(m=>p.has(m.name))&&s.push(u)})}return l}var i4=["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"],p4=["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"],l4=["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"];function ax(r){return i4.indexOf(r.op)>=0}function c4(r){return p4.indexOf(r.op)>=0}function u4(r){return l4.indexOf(r.op)>=0}var pl=class r{constructor(t,e){this.graph=t,this.parent=e,this.compiledMap=new Map,this._weightMap={},this.SEPERATOR=",",this._functions={},this._functionExecutorMap={},this.intermediateTensors={},this.keepTensorForDebug=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(o=>{this._functionExecutorMap[o]=new r(t.functions[o],this)})}get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(t){let e=Object.keys(t).map(o=>t[o].map(n=>n.id));this._weightIds=[].concat(...e),this._weightMap=t}set resourceManager(t){this._resourceManager=t}get inputs(){return this._inputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(t=>t.signatureKey||t.name)}get outputNodes(){return this._outputs.map(t=>{let e=t.signatureKey||t.name;return t.defaultOutput?`${e}:${t.defaultOutput}`:e})}get functions(){return Object.keys(this._functions).reduce((t,e)=>(t[e]=this._functions[e].signature,t),{})}getCompilationKey(t,e){let o=t.map(s=>s.name).sort(),n=e.map(s=>s.name).sort();return o.join(this.SEPERATOR)+"--"+n.join(this.SEPERATOR)}compile(t,e){let o=sx(t,e,this.weightMap,this._initNodes),{missingInputs:n,dynamicNode:s,syncInputs:a}=o;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(n.length>0){let i=e.map(l=>l.name),p=Object.keys(t);throw new Error(`Cannot compute the outputs [${i}] from the provided inputs [${p}]. Missing the following inputs: [${n}]`)}return sE(this.graph,this.weightMap,o)}execute(t,e){t=this.mapInputs(t);let o=Object.keys(t).sort();this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e);let n=o.map(u=>this.graph.nodes[Se(u)[0]]),s=e.map(u=>Se(u)[0]),a=s.map(u=>this.graph.nodes[u]);this.resetIntermediateTensors(),a.length===0&&(a=this._outputs);let i=this.getCompilationKey(n,a),p=this.compiledMap.get(i);p==null&&(p=this.compile(t,a),this.compiledMap.set(i,p));let l={},c={};return te(()=>{let u=new il(this.weightMap,l,c,this.functionExecutorMap),m=Object.assign({},this.weightMap);Object.keys(t).forEach(g=>{let[h,x]=Se(g),b=[];b[x]=t[g],m[h]=b});let f=this.getFrozenTensorIds(m),d={};for(let g=0;g<p.length;g++){let h=p[g];if(!m[h.name]){let x=nx(h,m,u,this._resourceManager);if(y.isPromise(x))throw new Error(`The execution of the op '${h.op}' returned a promise. Please use model.executeAsync() instead.`);m[h.name]=x,this.checkTensorForDisposal(h.name,h,m,u,f,s,d)}}return this.parent==null&&u.dispose(f),e.map(g=>oe(g,m,u))})}getFrozenTensorIds(t){let e=[].concat.apply([],Object.keys(t).map(o=>t[o]).map(o=>o.map(n=>n.id)));return new Set(e)}checkTensorForDisposal(t,e,o,n,s,a,i){e.category==="control"||a.indexOf(t)!==-1||(o[t].forEach(p=>{p!=null&&(i[p.id]=(i[p.id]||0)+e.children.length)}),e.inputs.forEach(p=>{if(p.category!=="control"){let l=Rk(p.name,o,n);l?.forEach(c=>{if(c&&!c.kept&&!s.has(c.id)){let u=i[c.id];if(u===1){if(!this.keepTensorForDebug)c.dispose();else{let[m,f]=cr(e.name,n);this.intermediateTensors[m]?this.intermediateTensors[m][f]=c:(this.intermediateTensors[m]=[],this.intermediateTensors[m][f]=c)}delete i[c.id]}else u!=null&&i[c.id]--}})}}))}async executeAsync(t,e){return this._executeAsync(t,e)}disposeIntermediateTensors(){this.intermediateTensors&&(Object.keys(this.intermediateTensors).forEach(t=>this.intermediateTensors[t].forEach(e=>e.dispose())),this.disposeTensorsMap())}disposeTensorsMap(){this.tensorsMap&&Object.keys(this.tensorsMap).forEach(t=>{this.tensorsMap[t].forEach(o=>{o&&!o.kept&&!o.isDisposed&&!this.keepIds.has(o.id)&&o.dispose()})})}getIntermediateTensors(){return this.tensorsMap}resetIntermediateTensors(){for(let t in this.intermediateTensors)this.intermediateTensors[t].forEach(e=>e.dispose()),delete this.intermediateTensors[t]}async _executeAsync(t,e,o=!1,n={},s={}){o||(t=this.mapInputs(t),this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e));try{this.keepTensorForDebug=_().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(c){console.warn(c.message)}this.resetIntermediateTensors();let a=new il(this.weightMap,n,s,this.functionExecutorMap);this.tensorsMap=await this.executeWithControlFlow(t,a,e,o);let i=e.map(c=>oe(c,this.tensorsMap,a)),p=i.map(c=>c.id),l=Object.keys(t).map(c=>t[c].id);return this.keepIds=new Set([...p,...l,...this.weightIds]),this.keepTensorForDebug||this.disposeTensorsMap(),this.parent==null&&a.dispose(this.keepIds),i}async executeFunctionAsync(t,e,o){let n=t.reduce((s,a,i)=>(s[this.inputs[i].name]=a,s),{});return this._executeAsync(n,this.outputNodes,!0,e,o)}async executeWithControlFlow(t,e,o,n){let s=Object.keys(t),a=s.map(w=>this.graph.nodes[Se(w)[0]]),i=o.map(w=>Se(w)[0]),p=i.map(w=>this.graph.nodes[w]);p.length===0&&(p=this._outputs);let{usedNodes:l,missingInputs:c,dynamicNode:u,syncInputs:m}=sx(t,p,this.weightMap,this._initNodes),f=[...a,...this.graph.weights,...this._initNodes||[]].map(w=>({node:w,contexts:e.currentContext})),d=Object.assign({},this.weightMap);Object.keys(t).forEach(w=>{let[S,v]=Se(w),$=[];$[v]=t[w],d[S]=$});let g={},h=this.getFrozenTensorIds(d),x={};for(;f.length>0;){let w=this.processStack(a,f,e,d,x,h,i,g,l);await Promise.all(w)}u==null&&!n&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let b=p.filter(w=>!ax(w)&&!oe(w.name,d,e)).map(w=>w.name);if(b.length>0){let w="";throw u!=null&&(w=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${m}]`),new Error(`Cannot compute the outputs [${b}] from the provided inputs [${s}]. Consider providing the following inputs: [${c}]. ${w}`)}return d}processStack(t,e,o,n,s,a,i,p,l){let c=[];for(;e.length>0;){let u=e.pop();o.currentContext=u.contexts;let m="";if(u.node.op==="Enter"&&C("isConstant",u.node,n,o)&&([m]=cr(u.node.name,o)),n[u.node.name]==null){let f=nx(u.node,n,o,this._resourceManager);m||([m]=cr(u.node.name,o));let d=o.currentContext;y.isPromise(f)?c.push(f.then(g=>(n[m]=g,o.currentContext=d,this.checkTensorForDisposal(m,u.node,n,o,a,i,p),this.processChildNodes(u.node,e,o,n,s,l),g))):(n[m]=f,this.checkTensorForDisposal(m,u.node,n,o,a,i,p),this.processChildNodes(u.node,e,o,n,s,l))}else this.processChildNodes(u.node,e,o,n,s,l)}return c}processChildNodes(t,e,o,n,s,a){t.children.forEach(i=>{let[p]=cr(i.name,o);s[p]||!a.has(i.name)||(i.op==="Merge"?i.inputNames.some(l=>!!oe(l,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})):i.inputNames.every(l=>!!oe(l,n,o))&&(s[p]=!0,e.push({contexts:o.currentContext,node:i})))})}dispose(){Object.keys(this.weightMap).forEach(t=>this.weightMap[t].forEach(e=>e.dispose()))}checkInputShapeAndType(t){Object.keys(t).forEach(e=>{let o=t[e],[n]=Se(e),s=this.graph.nodes[n];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,i=a.length===o.shape.length&&o.shape.every((p,l)=>a[l]===-1||a[l]===p);y.assert(i,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${o.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&y.assert(o.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${o.dtype}`)})}mapInputs(t){let e={};for(let o in t)if(this._signature!=null&&this._signature.inputs!=null&&this._signature.inputs[o]!=null){let n=this._signature.inputs[o];e[n.name]=t[o]}else e[o]=t[o];return e}checkInputs(t){let e=Object.keys(t).filter(o=>{let[n]=Se(o);return this.graph.nodes[n]==null});if(e.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${e}] that are not part of graph`)}mapOutputs(t){return t.map(e=>this._signature!=null&&this._signature.outputs!=null&&this._signature.outputs[e]!=null?this._signature.outputs[e].name:e,{})}checkOutputs(t){t.forEach(e=>{let[o]=Se(e);if(!this.graph.nodes[o])throw new Error(`The output '${e}' is not found in the graph`)})}};var Xf=class{constructor(t={},e={}){this.hashTableNameToHandle=t,this.hashTableMap=e}addHashTable(t,e){this.hashTableNameToHandle[t]=e.handle,this.hashTableMap[e.id]=e}getHashTableHandleByName(t){return this.hashTableNameToHandle[t]}getHashTableById(t){return this.hashTableMap[t]}dispose(){for(let t in this.hashTableMap)this.hashTableMap[t].clearAndClose(),delete this.hashTableMap[t];for(let t in this.hashTableNameToHandle)this.hashTableNameToHandle[t].dispose(),delete this.hashTableNameToHandle[t]}};var m4="?tfjs-format=file",f4="model.json",jf=class{constructor(t,e={},o=Ip){this.modelUrl=t,this.loadOptions=e,this.version="n/a",this.io=o,e==null&&(this.loadOptions={}),this.resourceManager=new Xf}get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}findIOHandler(){let t=this.modelUrl;if(t.load!=null)this.handler=t;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(t,this.loadOptions);else{let e=this.io.getLoadHandlers(t,this.loadOptions);if(e.length===0)e.push(this.io.browserHTTPRequest(t,this.loadOptions));else if(e.length>1)throw new Error(`Found more than one (${e.length}) load handlers for URL '${[t]}'`);this.handler=e[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let t=this.handler.load();return y.isPromise(t)?t.then(e=>this.loadSync(e)):this.loadSync(t)}loadSync(t){this.artifacts=t;let e=this.artifacts.modelTopology,o=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(o=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}this.signature=o,this.version=`${e.versions.producer}.${e.versions.minConsumer}`;let n=this.io.decodeWeights(this.artifacts.weightData,this.artifacts.weightSpecs);if(this.executor=new pl(al.Instance.transformGraph(e,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(n),this.executor.resourceManager=this.resourceManager,t.modelInitializer!=null&&t.modelInitializer.node!=null){let s=al.Instance.transformGraph(t.modelInitializer);this.initializer=new pl(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializer.executeAsync({},[])}return!0}async save(t,e){if(typeof t=="string"){let o=this.io.getSaveHandlers(t);if(o.length===0)throw new Error(`Cannot find any save handlers for URL '${t}'`);if(o.length>1)throw new Error(`Found more than one (${o.length}) save handlers for URL '${t}'`);t=o[0]}if(t.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return t.save(this.artifacts)}predict(t,e){let o=this.execute(t,this.outputNodes);if(this.structuredOutputKeys){let n=o instanceof Dt?[o]:o,s={};return n.forEach((a,i)=>s[this.structuredOutputKeys[i]]=a),s}return o}normalizeInputs(t){if(!(t instanceof Dt)&&!Array.isArray(t))return t;if(t=Array.isArray(t)?t:[t],t.length!==this.inputNodes.length)throw new Error(`Input tensor count mismatch,the graph model has ${this.inputNodes.length} placeholders, while there are ${t.length} input tensors.`);return this.inputNodes.reduce((e,o,n)=>(e[o]=t[n],e),{})}normalizeOutputs(t){return t=t||this.outputNodes,Array.isArray(t)?t:[t]}execute(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=this.executor.execute(t,e);return o.length>1?o:o[0]}async executeAsync(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=await this.executor.executeAsync(t,e);return o.length>1?o:o[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(t){return Object.keys(t).reduce((e,o)=>(e[o]=[t[o]],e),{})}dispose(){this.executor.dispose(),this.initializer&&this.initializer.dispose(),this.resourceManager.dispose()}};async function Yf(r,t={},e=Ip){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");t==null&&(t={}),t.fromTFHub&&typeof r=="string"&&(r=d4(r));let o=new jf(r,t,e);return await o.load(),o}function d4(r){return r.endsWith("/")||(r=r+"/"),`${r}${f4}${m4}`}var ix={contours:"Identity",onsets:"Identity_2",frames:"Identity_1"},aE=1,ll=22050,px=256,g4=Math.floor(ll/px),x4=2,pE=ll*x4-px,lE=30,iE=Math.floor(lE/2),Zf=lE*px,y4=pE-Zf,Qf=class{constructor(t){if(Zf%2!==0)throw new Error(`OVERLAP_LENGTH_FRAMES is not divisible by 2! Is ${Zf}`);this.model=typeof t=="string"?Yf(t):t}adjustNoteStart(t,e){return t.map(o=>({startTimeSeconds:o.startTimeSeconds+e,durationSeconds:o.durationSeconds,pitch_midi:o.pitchMidi,amplitude:o.amplitude,pitchBends:o.pitchBends}))}async evaluateSingleFrame(t,e){let o=await this.model,n=ht(t,e,1),s=o.execute(n,[ix.frames,ix.onsets,ix.contours]);return[s[0],s[1],s[2]]}async prepareData(t){let e=mc([Pe([Math.floor(Zf/2)],"float32"),ce(t)]);return[Ue(uh.frame(e,pE,y4,!0,0),-1),t.length]}unwrapOutput(t){let e=t;e=t.slice([0,iE,0],[-1,t.shape[1]-2*iE,-1]);let o=e.shape;return e.reshape([o[0]*o[1],o[2]])}async evaluateModel(t,e,o){let n;if(t instanceof Float32Array)n=t;else{if(t.sampleRate!==ll)throw new Error(`Input audio buffer is not at correct sample rate! Is ${t.sampleRate}. Should be ${ll}`);if(t.numberOfChannels!==aE)throw new Error(`Input audio buffer is not mono! Number of channels is ${t.numberOfChannels}. Should be ${aE}`);n=t.getChannelData(0)}let[s,a]=await this.prepareData(n),i=Math.floor(a*(g4/ll)),p=0;for(let l=0;l<s.shape[0];++l){o(l/s.shape[0]);let[c,u,m]=await this.evaluateSingleFrame(s,l),f=this.unwrapOutput(c),d=this.unwrapOutput(u),g=this.unwrapOutput(m),h=f.shape[0];if(!(p>=i)){if(h+p>=i){let x=i-p;f=f.slice([0,0],[x,-1]),d=d.slice([0,0],[x,-1]),g=g.slice([0,0],[x,-1])}p+=h,e(await f.array(),await d.array(),await g.array())}}o(1)}};var Jf=21,td=22050,uE=2,cl=256,b4=Math.floor(td/cl),mE=b4*uE,C4=td*uE-cl,T4=cl/td*(mE-C4/cl)+.0018,lx=87,w4=3;var S4=88,Lte=S4*w4,cE=r=>12*(Math.log2(r)-Math.log2(440))+69;var cx=r=>r*cl/td-T4*Math.floor(r/mE);function I4(r){return r.length===0?null:r.reduce((t,e,o)=>r[t]>e?t:o,-1)}function N4(r,t){let e=[],o=[];for(let n=0;n<r.length;n++)for(let s=0;s<r[n].length;s++)r[n][s]>t&&(e.push(n),o.push(s));return[e,o]}function v4(r){let[t,e,o]=r.reduce((a,i)=>{let[p,l,c]=i.reduce((u,m)=>[u[0]+m,u[1]+m*m,u[2]+1],[0,0,0]);return[a[0]+p,a[1]+l,a[2]+c]},[0,0,0]),n=t/o,s=Math.sqrt(1/(o-1)*(e-t*t/o));return[n,s]}function ux(r){return r.reduce((t,e)=>Math.max(t,...e),0)}function k4(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.min(t[o][n],r[e][o][n]);return t}function E4(r,t=1){let e=[];for(let o=0;o<r[0].length;++o)for(let n=0;n<r.length;++n){let s=!0;for(let a=Math.max(0,n-t);s&&a<=Math.min(r.length-1,n+t);++a)a!==n&&(s=s&&r[n][o]>r[a][o]);s&&e.push([n,o])}return e}function $4(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.max(t[o][n],r[e][o][n]);return t}function R4(r){return r!==null}function D4(r,t,e,o){if(e){let n=cE(e)-Jf;for(let s=0;s<r.length;s++)r[s].fill(0,n);for(let s=0;s<t.length;s++)t[s].fill(0,n)}if(o){let n=cE(o)-Jf;for(let s=0;s<r.length;s++)r[s].fill(0,0,n);for(let s=0;s<t.length;s++)t[s].fill(0,0,n)}}function A4(r,t,e=2){let o=Array.from(Array(e).keys()).map(i=>i+1).map(i=>{let p=Array(i).fill(Array(t[0].length).fill(0)).concat(t),l=p.slice(i),c=p.slice(0,-i);if(l.length!==c.length)throw new Error(`nPlus length !== minusN length: ${l.length} !== ${c.length}`);return l.map((u,m)=>u.map((f,d)=>f-c[m][d]))}),n=k4(o);n=n.map(i=>i.map(p=>Math.max(p,0))),n=n.map((i,p)=>p<e?i.fill(0):i);let s=ux(r),a=ux(n);return n=n.map(i=>i.map(p=>s*p/a)),$4([r,n])}function fE(r,t,e=.5,o=.3,n=5,s=!0,a=null,i=null,p=!0,l=11){let c=o;if(c===null){let[b,w]=v4(r);c=b+w}let u=r.length;D4(t,r,a,i);let m=t;s&&(m=A4(t,r));let f=m.map(b=>b.map(()=>0));E4(m).forEach(([b,w])=>{f[b][w]=m[b][w]});let[d,g]=N4(f,e);d.reverse(),g.reverse();let h=r.map(b=>b.slice()),x=d.map((b,w)=>{let S=g[w];if(b>=u-1)return null;let v=b+1,$=0;for(;v<u-1&&$<l;)h[v][S]<c?$+=1:$=0,v+=1;if(v-=$,v-b<=n)return null;for(let A=b;A<v;++A)h[A][S]=0,S<lx&&(h[A][S+1]=0),S>0&&(h[A][S-1]=0);let D=r.slice(b,v).reduce((A,F)=>A+F[S],0)/(v-b);return{startFrame:b,durationFrames:v-b,pitchMidi:S+Jf,amplitude:D}}).filter(R4);if(p===!0)for(;ux(h)>c;){let[b,w]=h.reduce((F,O,L)=>{let B=I4(O);return O[B]>h[F[0]][F[1]]?[L,B]:F},[0,0]);h[b][w]=0;let S=b+1,v=0;for(;S<u-1&&v<l;)h[S][w]<c?v+=1:v=0,h[S][w]=0,w<lx&&(h[S][w+1]=0),w>0&&(h[S][w-1]=0),S+=1;let $=S-1-v;for(S=b-1,v=0;S>0&&v<l;)h[S][w]<c?v+=1:v=0,h[S][w]=0,w<lx&&(h[S][w+1]=0),w>0&&(h[S][w-1]=0),S-=1;let D=S+1+v;if(D<0)throw new Error(`iStart is not positive! value: ${D}`);if($>=u)throw new Error(`iEnd is past end of times. (iEnd, times.length): (${$}, ${u})`);let A=r.slice(D,$).reduce((F,O)=>F+O[w],0)/($-D);$-D<=n||x.push({startFrame:D,durationFrames:$-D,pitchMidi:w+Jf,amplitude:A})}return x}var dE=r=>r.map(t=>({pitchMidi:t.pitchMidi,amplitude:t.amplitude,pitchBends:t.pitchBends,startTimeSeconds:cx(t.startFrame),durationSeconds:cx(t.startFrame+t.durationFrames)-cx(t.startFrame)}));export{Qf as BasicPitch,dE as noteFramesToTime,fE as outputToNotesPoly};
