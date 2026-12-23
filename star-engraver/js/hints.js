(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.f9(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.e(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.ce(b)
return new t(c,this)}:function(){if(t===null)t=A.ce(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.ce(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
dE(a,b){if(a<0||a>4294967295)throw A.b(A.ah(a,0,4294967295,"length",null))
return J.dF(new Array(a),b)},
cu(a,b){if(a<0)throw A.b(A.aV("Length must be a non-negative integer: "+a))
return A.e(new Array(a),b.h("l<0>"))},
dF(a,b){var t=A.e(a,b.h("l<0>"))
t.$flags=1
return t},
dG(a,b){var t=u.U
return J.dm(t.a(a),t.a(b))},
a7(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.au.prototype
return J.b6.prototype}if(typeof a=="string")return J.X.prototype
if(a==null)return J.av.prototype
if(typeof a=="boolean")return J.b5.prototype
if(Array.isArray(a))return J.l.prototype
if(typeof a=="function")return J.aw.prototype
if(typeof a=="object"){if(a instanceof A.i){return a}else{return J.af.prototype}}if(!(a instanceof A.i))return J.R.prototype
return a},
bm(a){if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(!(a instanceof A.i))return J.R.prototype
return a},
cg(a){if(typeof a=="string")return J.X.prototype
if(a==null)return a
if(Array.isArray(a))return J.l.prototype
if(!(a instanceof A.i))return J.R.prototype
return a},
eZ(a){if(typeof a=="number")return J.ad.prototype
if(typeof a=="string")return J.X.prototype
if(a==null)return a
if(!(a instanceof A.i))return J.R.prototype
return a},
c0(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.a7(a).M(a,b)},
cm(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string")if(b>>>0===b&&b<a.length)return a[b]
return J.cg(a).u(a,b)},
dl(a,b){return J.bm(a).P(a,b)},
dm(a,b){return J.eZ(a).af(a,b)},
dn(a,b){return J.bm(a).D(a,b)},
bo(a){return J.a7(a).gt(a)},
dp(a){return J.cg(a).gp(a)},
dq(a){return J.bm(a).gB(a)},
aU(a){return J.bm(a).gq(a)},
ao(a){return J.cg(a).gk(a)},
dr(a){return J.a7(a).gE(a)},
ap(a){return J.a7(a).i(a)},
b3:function b3(){},
b5:function b5(){},
av:function av(){},
af:function af(){},
N:function N(){},
bB:function bB(){},
R:function R(){},
aw:function aw(){},
l:function l(a){this.$ti=a},
b4:function b4(){},
bt:function bt(a){this.$ti=a},
U:function U(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ad:function ad(){},
au:function au(){},
b6:function b6(){},
X:function X(){}},A={c3:function c3(){},
du(a,b,c){if(u.Q.b(a))return new A.aL(a,b.h("@<0>").C(c).h("aL<1,2>"))
return new A.V(a,b.h("@<0>").C(c).h("V<1,2>"))},
dI(a){return new A.ag("Field '"+a+"' has not been initialized.")},
dH(a){return new A.ag("Field '"+a+"' has already been initialized.")},
ci(a){var t,s
for(t=$.w.length,s=0;s<t;++s)if(a===$.w[s])return!0
return!1},
c1(){return new A.ai("No element")},
dC(){return new A.ai("Too many elements")},
S:function S(){},
aq:function aq(a,b){this.a=a
this.$ti=b},
V:function V(a,b){this.a=a
this.$ti=b},
aL:function aL(a,b){this.a=a
this.$ti=b},
aK:function aK(){},
E:function E(a,b){this.a=a
this.$ti=b},
ag:function ag(a){this.a=a},
f:function f(){},
D:function D(){},
Z:function Z(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
aC:function aC(a,b,c){this.a=a
this.b=b
this.$ti=c},
aS:function aS(){},
dA(){throw A.b(A.c7("Cannot modify constant Set"))},
d7(a){var t=A.d6(a)
if(t!=null)return t
return"minified:"+a},
m(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.ap(a)
return t},
ba(a){var t,s=$.cB
if(s==null)s=$.cB=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
bb(a){var t,s,r,q
if(a instanceof A.i)return A.v(A.bn(a),null)
t=J.a7(a)
if(t===B.p||t===B.q||u.o.b(a)){s=B.n(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.v(A.bn(a),null)},
dL(a){var t,s,r
if(typeof a=="number"||A.cd(a))return J.ap(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.L)return a.i(0)
t=$.dk()
for(s=0;s<1;++s){r=t[s].aT(a)
if(r!=null)return r}return"Instance of '"+A.bb(a)+"'"},
q(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.b.ad(t,10)|55296)>>>0,t&1023|56320)}throw A.b(A.ah(a,0,1114111,null,null))},
a(a,b){if(a==null)J.ao(a)
throw A.b(A.cf(a,b))},
cf(a,b){var t,s="index"
if(!A.cY(b))return new A.K(!0,b,s,null)
t=J.ao(a)
if(b<0||b>=t)return A.ct(b,t,a,s)
return new A.aF(null,null,!0,b,s,"Value not in range")},
eS(a){return new A.K(!0,a,null,null)},
b(a){return A.o(a,new Error())},
o(a,b){var t
if(a==null)a=new A.aI()
b.dartException=a
t=A.fa
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
fa(){return J.ap(this.dartException)},
c_(a,b){throw A.o(a,b==null?new Error():b)},
ck(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.c_(A.el(a,b,c),t)},
el(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.aJ("'"+t+"': Cannot "+p+" "+m+l+o)},
x(a){throw A.b(A.W(a))},
H(a){var t,s,r,q,p,o
a=A.f8(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.e([],u.s)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.bD(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
bE(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
cE(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
c4(a,b){var t=b==null,s=t?null:b.method
return new A.b7(a,s,t?null:b.receiver)},
d8(a){if(a==null)return new A.bA(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.a9(a,a.dartException)
return A.eR(a)},
a9(a,b){if(u.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
eR(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.ad(s,16)&8191)===10)switch(r){case 438:return A.a9(a,A.c4(A.m(t)+" (Error "+r+")",null))
case 445:case 5007:A.m(t)
return A.a9(a,new A.aE())}}if(a instanceof TypeError){q=$.da()
p=$.db()
o=$.dc()
n=$.dd()
m=$.dg()
l=$.dh()
k=$.df()
$.de()
j=$.dj()
i=$.di()
h=q.v(t)
if(h!=null)return A.a9(a,A.c4(A.ak(t),h))
else{h=p.v(t)
if(h!=null){h.method="call"
return A.a9(a,A.c4(A.ak(t),h))}else if(o.v(t)!=null||n.v(t)!=null||m.v(t)!=null||l.v(t)!=null||k.v(t)!=null||n.v(t)!=null||j.v(t)!=null||i.v(t)!=null){A.ak(t)
return A.a9(a,new A.aE())}}return A.a9(a,new A.bf(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.aH()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.a9(a,new A.K(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.aH()
return a},
f6(a){if(a==null)return J.bo(a)
if(typeof a=="object")return A.ba(a)
return J.bo(a)},
eX(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.n(0,a[t],a[s])}return b},
eY(a,b){var t,s=a.length
for(t=0;t<s;++t)b.j(0,a[t])
return b},
ew(a,b,c,d,e,f){u.Z.a(a)
switch(A.a5(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.b(new A.bG("Unsupported number of arguments for wrapped closure"))},
eT(a,b){var t=a.$identity
if(!!t)return t
t=A.eU(a,b)
a.$identity=t
return t},
eU(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.ew)},
dz(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.bd().constructor.prototype):Object.create(new A.aa(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.cr(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.dv(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.cr(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
dv(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.b("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.ds)}throw A.b("Error in functionType of tearoff")},
dw(a,b,c,d){var t=A.cq
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
cr(a,b,c,d){if(c)return A.dy(a,b,d)
return A.dw(b.length,d,a,b)},
dx(a,b,c,d){var t=A.cq,s=A.dt
switch(b?-1:a){case 0:throw A.b(new A.bc("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
dy(a,b,c){var t,s
if($.co==null)$.co=A.cn("interceptor")
if($.cp==null)$.cp=A.cn("receiver")
t=b.length
s=A.dx(t,c,a,b)
return s},
ce(a){return A.dz(a)},
ds(a,b){return A.bQ(v.typeUniverse,A.bn(a.a),b)},
cq(a){return a.a},
dt(a){return a.b},
cn(a){var t,s,r,q=new A.aa("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.b(A.aV("Field name "+a+" not found."))},
d4(a){return v.getIsolateTag(a)},
eW(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
f8(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
aM:function aM(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
ar:function ar(){},
as:function as(a,b,c){this.a=a
this.b=b
this.$ti=c},
aG:function aG(){},
bD:function bD(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
aE:function aE(){},
b7:function b7(a,b,c){this.a=a
this.b=b
this.c=c},
bf:function bf(a){this.a=a},
bA:function bA(a){this.a=a},
L:function L(){},
aY:function aY(){},
be:function be(){},
bd:function bd(){},
aa:function aa(a,b){this.a=a
this.b=b},
bc:function bc(a){this.a=a},
ax:function ax(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bx:function bx(a,b){this.a=a
this.b=b
this.c=null},
Y:function Y(a,b){this.a=a
this.$ti=b},
az:function az(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
c6(a,b){var t=b.c
return t==null?b.c=A.aQ(a,"cs",[b.x]):t},
cC(a){var t=a.w
if(t===6||t===7)return A.cC(a.x)
return t===11||t===12},
dO(a){return a.as},
bZ(a){return A.cb(v.typeUniverse,a,!1)},
a6(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.a6(a0,t,a2,a3)
if(s===t)return a1
return A.cM(a0,s,!0)
case 7:t=a1.x
s=A.a6(a0,t,a2,a3)
if(s===t)return a1
return A.cL(a0,s,!0)
case 8:r=a1.y
q=A.al(a0,r,a2,a3)
if(q===r)return a1
return A.aQ(a0,a1.x,q)
case 9:p=a1.x
o=A.a6(a0,p,a2,a3)
n=a1.y
m=A.al(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.c9(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.al(a0,k,a2,a3)
if(j===k)return a1
return A.cN(a0,l,j)
case 11:i=a1.x
h=A.a6(a0,i,a2,a3)
g=a1.y
f=A.eN(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.cK(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.al(a0,e,a2,a3)
p=a1.x
o=A.a6(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.ca(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.b(A.aX("Attempted to substitute unexpected RTI kind "+a))}},
al(a,b,c,d){var t,s,r,q,p=b.length,o=A.bR(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.a6(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
eO(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.bR(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.a6(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
eN(a,b,c,d){var t,s=b.a,r=A.al(a,s,c,d),q=b.b,p=A.al(a,q,c,d),o=b.c,n=A.eO(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.bh()
t.a=r
t.b=p
t.c=n
return t},
e(a,b){a[v.arrayRti]=b
return a},
d2(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.f0(t)
return a.$S()}return null},
f2(a,b){var t
if(A.cC(b))if(a instanceof A.L){t=A.d2(a)
if(t!=null)return t}return A.bn(a)},
bn(a){if(a instanceof A.i)return A.h(a)
if(Array.isArray(a))return A.t(a)
return A.cc(J.a7(a))},
t(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
h(a){var t=a.$ti
return t!=null?t:A.cc(a)},
cc(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.eu(a,t)},
eu(a,b){var t=a instanceof A.L?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.e8(v.typeUniverse,t.name)
b.$ccache=s
return s},
f0(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.cb(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
f_(a){return A.am(A.h(a))},
eM(a){var t=a instanceof A.L?A.d2(a):null
if(t!=null)return t
if(u.R.b(a))return J.dr(a).a
if(Array.isArray(a))return A.t(a)
return A.bn(a)},
am(a){var t=a.r
return t==null?a.r=new A.bP(a):t},
et(a){var t=this
t.b=A.eL(t)
return t.b(a)},
eL(a){var t,s,r,q,p
if(a===u.K)return A.eC
if(A.a8(a))return A.eG
t=a.w
if(t===6)return A.eq
if(t===1)return A.d_
if(t===7)return A.ex
s=A.eK(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.a8)){a.f="$i"+r
if(r==="p")return A.eA
if(a===u.m)return A.ez
return A.eF}}else if(t===10){q=A.eW(a.x,a.y)
p=q==null?A.d_:q
return p==null?A.cS(p):p}return A.eo},
eK(a){if(a.w===8){if(a===u.S)return A.cY
if(a===u.i||a===u.H)return A.eB
if(a===u.N)return A.eE
if(a===u.y)return A.cd}return null},
es(a){var t=this,s=A.en
if(A.a8(t))s=A.ei
else if(t===u.K)s=A.cS
else if(A.an(t)){s=A.ep
if(t===u.w)s=A.ee
else if(t===u.v)s=A.eh
else if(t===u.u)s=A.eb
else if(t===u.n)s=A.cR
else if(t===u.I)s=A.ed
else if(t===u.z)s=A.eg}else if(t===u.S)s=A.a5
else if(t===u.N)s=A.ak
else if(t===u.y)s=A.ea
else if(t===u.H)s=A.bS
else if(t===u.i)s=A.ec
else if(t===u.m)s=A.ef
t.a=s
return t.a(a)},
eo(a){var t=this
if(a==null)return A.an(t)
return A.f3(v.typeUniverse,A.f2(a,t),t)},
eq(a){if(a==null)return!0
return this.x.b(a)},
eF(a){var t,s=this
if(a==null)return A.an(s)
t=s.f
if(a instanceof A.i)return!!a[t]
return!!J.a7(a)[t]},
eA(a){var t,s=this
if(a==null)return A.an(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.i)return!!a[t]
return!!J.a7(a)[t]},
ez(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.i)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
cZ(a){if(typeof a=="object"){if(a instanceof A.i)return u.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
en(a){var t=this
if(a==null){if(A.an(t))return a}else if(t.b(a))return a
throw A.o(A.cU(a,t),new Error())},
ep(a){var t=this
if(a==null||t.b(a))return a
throw A.o(A.cU(a,t),new Error())},
cU(a,b){return new A.aO("TypeError: "+A.cF(a,A.v(b,null)))},
cF(a,b){return A.b1(a)+": type '"+A.v(A.eM(a),null)+"' is not a subtype of type '"+b+"'"},
A(a,b){return new A.aO("TypeError: "+A.cF(a,b))},
ex(a){var t=this
return t.x.b(a)||A.c6(v.typeUniverse,t).b(a)},
eC(a){return a!=null},
cS(a){if(a!=null)return a
throw A.o(A.A(a,"Object"),new Error())},
eG(a){return!0},
ei(a){return a},
d_(a){return!1},
cd(a){return!0===a||!1===a},
ea(a){if(!0===a)return!0
if(!1===a)return!1
throw A.o(A.A(a,"bool"),new Error())},
eb(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.o(A.A(a,"bool?"),new Error())},
ec(a){if(typeof a=="number")return a
throw A.o(A.A(a,"double"),new Error())},
ed(a){if(typeof a=="number")return a
if(a==null)return a
throw A.o(A.A(a,"double?"),new Error())},
cY(a){return typeof a=="number"&&Math.floor(a)===a},
a5(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.o(A.A(a,"int"),new Error())},
ee(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.o(A.A(a,"int?"),new Error())},
eB(a){return typeof a=="number"},
bS(a){if(typeof a=="number")return a
throw A.o(A.A(a,"num"),new Error())},
cR(a){if(typeof a=="number")return a
if(a==null)return a
throw A.o(A.A(a,"num?"),new Error())},
eE(a){return typeof a=="string"},
ak(a){if(typeof a=="string")return a
throw A.o(A.A(a,"String"),new Error())},
eh(a){if(typeof a=="string")return a
if(a==null)return a
throw A.o(A.A(a,"String?"),new Error())},
ef(a){if(A.cZ(a))return a
throw A.o(A.A(a,"JSObject"),new Error())},
eg(a){if(a==null)return a
if(A.cZ(a))return a
throw A.o(A.A(a,"JSObject?"),new Error())},
d1(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.v(a[r],b)
return t},
eJ(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.d1(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.v(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
cW(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.e([],u.s)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.j(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.a(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.v(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.v(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.v(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.v(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.v(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
v(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.v(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.v(a.x,b)+">"
if(m===8){q=A.eQ(a.x)
p=a.y
return p.length>0?q+("<"+A.d1(p,b)+">"):q}if(m===10)return A.eJ(a,b)
if(m===11)return A.cW(a,b,null)
if(m===12)return A.cW(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.a(b,o)
return b[o]}return"?"},
eQ(a){var t=A.d6(a)
if(t!=null)return t
return"minified:"+a},
e9(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
e8(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.cb(a,b,!1)
else if(typeof n=="number"){t=n
s=A.aR(a,5,"#")
r=A.bR(t)
for(q=0;q<t;++q)r[q]=s
p=A.aQ(a,b,r)
o[b]=p
return p}else return n},
e6(a,b){return A.cP(a.tR,b)},
e5(a,b){return A.cP(a.eT,b)},
cb(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.cO(a,null,b,!1)
s.set(b,t)
return t},
bQ(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.cO(a,b,c,!0)
r.set(c,s)
return s},
e7(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.c9(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
cO(a,b,c,d){return A.dZ(A.dT(a,b,c,d))},
T(a,b){b.a=A.es
b.b=A.et
return b},
aR(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.B(null,null)
t.w=b
t.as=c
s=A.T(a,t)
a.eC.set(c,s)
return s},
cM(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.e3(a,b,s,c)
a.eC.set(s,t)
return t},
e3(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.a8(b))if(!(b===u.P||b===u.T))if(t!==6)s=t===7&&A.an(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.B(null,null)
r.w=6
r.x=b
r.as=c
return A.T(a,r)},
cL(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.e1(a,b,s,c)
a.eC.set(s,t)
return t},
e1(a,b,c,d){var t,s
if(d){t=b.w
if(A.a8(b)||b===u.K)return b
else if(t===1)return A.aQ(a,"cs",[b])
else if(b===u.P||b===u.T)return u.W}s=new A.B(null,null)
s.w=7
s.x=b
s.as=c
return A.T(a,s)},
e4(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.B(null,null)
t.w=13
t.x=b
t.as=r
s=A.T(a,t)
a.eC.set(r,s)
return s},
aP(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
e0(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
aQ(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.aP(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.B(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.T(a,s)
a.eC.set(q,r)
return r},
c9(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.aP(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.B(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.T(a,p)
a.eC.set(r,o)
return o},
cN(a,b,c){var t,s,r="+"+(b+"("+A.aP(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.B(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.T(a,t)
a.eC.set(r,s)
return s},
cK(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.aP(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.aP(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.e0(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.B(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.T(a,q)
a.eC.set(s,p)
return p},
ca(a,b,c,d){var t,s=b.as+("<"+A.aP(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.e2(a,b,c,s,d)
a.eC.set(s,t)
return t},
e2(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.bR(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.a6(a,b,s,0)
n=A.al(a,c,s,0)
return A.ca(a,o,n,c!==n)}}m=new A.B(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.T(a,m)},
dT(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
dZ(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.dV(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.cH(a,s,m,l,!1)
else if(r===46)s=A.cH(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.a2(a.u,a.e,l.pop()))
break
case 94:l.push(A.e4(a.u,l.pop()))
break
case 35:l.push(A.aR(a.u,5,"#"))
break
case 64:l.push(A.aR(a.u,2,"@"))
break
case 126:l.push(A.aR(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.dX(a,l)
break
case 38:A.dW(a,l)
break
case 63:q=a.u
l.push(A.cM(q,A.a2(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.cL(q,A.a2(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.dU(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.cI(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.e_(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.a2(a.u,a.e,n)},
dV(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
cH(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.e9(t,p.x)[q]
if(o==null)A.c_('No "'+q+'" in "'+A.dO(p)+'"')
d.push(A.bQ(t,p,o))}else d.push(q)
return n},
dX(a,b){var t,s=a.u,r=A.cG(a,b),q=b.pop()
if(typeof q=="string")b.push(A.aQ(s,q,r))
else{t=A.a2(s,a.e,q)
switch(t.w){case 11:b.push(A.ca(s,t,r,a.n))
break
default:b.push(A.c9(s,t,r))
break}}},
dU(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.cG(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.a2(q,a.e,p)
r=new A.bh()
r.a=t
r.b=o
r.c=n
b.push(A.cK(q,s,r))
return
case-4:b.push(A.cN(q,b.pop(),t))
return
default:throw A.b(A.aX("Unexpected state under `()`: "+A.m(p)))}},
dW(a,b){var t=b.pop()
if(0===t){b.push(A.aR(a.u,1,"0&"))
return}if(1===t){b.push(A.aR(a.u,4,"1&"))
return}throw A.b(A.aX("Unexpected extended operation "+A.m(t)))},
cG(a,b){var t=b.splice(a.p)
A.cI(a.u,a.e,t)
a.p=b.pop()
return t},
a2(a,b,c){if(typeof c=="string")return A.aQ(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.dY(a,b,c)}else return c},
cI(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.a2(a,b,c[t])},
e_(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.a2(a,b,c[t])},
dY(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.b(A.aX("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.b(A.aX("Bad index "+c+" for "+b.i(0)))},
f3(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.n(a,b,null,c,null)
s.set(c,t)}return t},
n(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.a8(d))return!0
t=b.w
if(t===4)return!0
if(A.a8(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.n(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.T){if(r===7)return A.n(a,b,c,d.x,e)
return d===q||d===u.T||r===6}if(d===u.K){if(t===7)return A.n(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.n(a,b.x,c,d,e))return!1
return A.n(a,A.c6(a,b),c,d,e)}if(t===6)return A.n(a,q,c,d,e)&&A.n(a,b.x,c,d,e)
if(r===7){if(A.n(a,b,c,d.x,e))return!0
return A.n(a,b,c,A.c6(a,d),e)}if(r===6)return A.n(a,b,c,q,e)||A.n(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.J)return!0
if(r===12){if(b===u.M)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.n(a,k,c,j,e)||!A.n(a,j,e,k,c))return!1}return A.cX(a,b.x,c,d.x,e)}if(r===11){if(b===u.M)return!0
if(q)return!1
return A.cX(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.ey(a,b,c,d,e)}if(p&&r===10)return A.eD(a,b,c,d,e)
return!1},
cX(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.n(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.n(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.n(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.n(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.n(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
ey(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.bQ(a,b,s[p])
return A.cQ(a,q,null,c,d.y,e)}return A.cQ(a,b.y,null,c,d.y,e)},
cQ(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.n(a,b[t],d,e[t],f))return!1
return!0},
eD(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.n(a,s[t],c,r[t],e))return!1
return!0},
an(a){var t=a.w,s=!0
if(!(a===u.P||a===u.T))if(!A.a8(a))if(t!==6)s=t===7&&A.an(a.x)
return s},
a8(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
cP(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
bR(a){return a>0?new Array(a):v.typeUniverse.sEA},
B:function B(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
bh:function bh(){this.c=this.b=this.a=null},
bP:function bP(a){this.a=a},
bg:function bg(){},
aO:function aO(a){this.a=a},
cJ(a,b,c){return 0},
a4:function a4(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
a3:function a3(a,b){this.a=a
this.$ti=b},
dJ(a,b,c){return b.h("@<0>").C(c).h("cw<1,2>").a(A.eX(a,new A.ax(b.h("@<0>").C(c).h("ax<1,2>"))))},
cy(a){return new A.I(a.h("I<0>"))},
aA(a){return new A.I(a.h("I<0>"))},
by(a,b){return b.h("cx<0>").a(A.eY(a,new A.I(b.h("I<0>"))))},
c8(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
bK(a,b,c){var t=new A.a1(a,b,c.h("a1<0>"))
t.c=a.e
return t},
c5(a,b){var t,s,r=A.cy(b)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.x)(a),++s)r.j(0,b.a(a[s]))
return r},
dK(a,b){var t=A.cy(b)
t.a3(0,a)
return t},
cA(a){var t,s
if(A.ci(a))return"{...}"
t=new A.aj("")
try{s={}
B.a.j($.w,a)
t.a+="{"
s.a=!0
a.L(0,new A.bz(s,t))
t.a+="}"}finally{if(0>=$.w.length)return A.a($.w,-1)
$.w.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
I:function I(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
bk:function bk(a){this.a=a
this.c=this.b=null},
a1:function a1(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
C:function C(){},
r:function r(){},
bz:function bz(a,b){this.a=a
this.b=b},
P:function P(){},
aN:function aN(){},
eI(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.d8(s)
r=String(t)
throw A.b(new A.bp(r))}r=A.bU(q)
return r},
bU(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.bi(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.bU(a[t])
return a},
cv(a,b,c){return new A.ay(a,b)},
ek(a){return a.aZ()},
dR(a,b){return new A.bH(a,[],A.eV())},
dS(a,b,c){var t,s=new A.aj(""),r=A.dR(s,b)
r.S(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
bi:function bi(a,b){this.a=a
this.b=b
this.c=null},
bj:function bj(a){this.a=a},
aZ:function aZ(){},
b0:function b0(){},
ay:function ay(a,b){this.a=a
this.b=b},
b8:function b8(a,b){this.a=a
this.b=b},
bu:function bu(){},
bw:function bw(a){this.b=a},
bv:function bv(a){this.a=a},
bI:function bI(){},
bJ:function bJ(a,b){this.a=a
this.b=b},
bH:function bH(a,b,c){this.c=a
this.a=b
this.b=c},
aB(a,b,c,d){var t,s=c?J.cu(a,d):J.dE(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
O(a,b){var t,s
if(Array.isArray(a))return A.e(a.slice(0),b.h("l<0>"))
t=A.e([],b.h("l<0>"))
for(s=J.aU(a);s.l();)B.a.j(t,s.gm())
return t},
cz(a,b,c){var t,s=J.cu(a,c)
for(t=0;t<a;++t)B.a.n(s,t,b.$1(t))
return s},
cD(a,b,c){var t=J.aU(b)
if(!t.l())return a
if(c.length===0){do a+=A.m(t.gm())
while(t.l())}else{a+=A.m(t.gm())
while(t.l())a=a+c+A.m(t.gm())}return a},
b1(a){if(typeof a=="number"||A.cd(a)||a==null)return J.ap(a)
if(typeof a=="string")return JSON.stringify(a)
return A.dL(a)},
aX(a){return new A.aW(a)},
aV(a){return new A.K(!1,null,null,a)},
ah(a,b,c,d,e){return new A.aF(b,c,!0,a,d,"Invalid value")},
dN(a,b,c){if(a>c)throw A.b(A.ah(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.b(A.ah(b,a,c,"end",null))
return b}return c},
dM(a,b){if(a<0)throw A.b(A.ah(a,0,null,b,null))
return a},
ct(a,b,c,d){return new A.b2(b,!0,a,d,"Index out of range")},
c7(a){return new A.aJ(a)},
dP(a){return new A.ai(a)},
W(a){return new A.b_(a)},
dD(a,b,c){var t,s
if(A.ci(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.e([],u.s)
B.a.j($.w,a)
try{A.eH(a,t)}finally{if(0>=$.w.length)return A.a($.w,-1)
$.w.pop()}s=A.cD(b,u.V.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
c2(a,b,c){var t,s
if(A.ci(a))return b+"..."+c
t=new A.aj(b)
B.a.j($.w,a)
try{s=t
s.a=A.cD(s.a,a,", ")}finally{if(0>=$.w.length)return A.a($.w,-1)
$.w.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
eH(a,b){var t,s,r,q,p,o,n,m=a.gq(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.l())return
t=A.m(m.gm())
B.a.j(b,t)
l+=t.length+2;++k}if(!m.l()){if(k<=5)return
if(0>=b.length)return A.a(b,-1)
s=b.pop()
if(0>=b.length)return A.a(b,-1)
r=b.pop()}else{q=m.gm();++k
if(!m.l()){if(k<=4){B.a.j(b,A.m(q))
return}s=A.m(q)
if(0>=b.length)return A.a(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gm();++k
for(;m.l();q=p,p=o){o=m.gm();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2;--k}B.a.j(b,"...")
return}}r=A.m(q)
s=A.m(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.a(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.j(b,n)
B.a.j(b,r)
B.a.j(b,s)},
bF:function bF(){},
j:function j(){},
aW:function aW(a){this.a=a},
aI:function aI(){},
K:function K(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aF:function aF(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
b2:function b2(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
aJ:function aJ(a){this.a=a},
ai:function ai(a){this.a=a},
b_:function b_(a){this.a=a},
aH:function aH(){},
bG:function bG(a){this.a=a},
bp:function bp(a){this.a=a},
c:function c(){},
aD:function aD(){},
i:function i(){},
aj:function aj(a){this.a=a},
f1(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=a.b,f=g*g
for(t=A.bK(b,b.r,A.h(b).c),s=t.$ti.c;t.l();){r=t.d
if(r==null)r=s.a(r)
if(r>>>0!==r||r>=c.length)return A.a(c,r)
if(c[r]===B.f){t=u.S
return new A.F("A star goes where the circled cross is.","Engrave it over the cross.",A.by([r],t),B.c,null,B.c,A.by([r],t))}}t=u.S
s=A.aA(t)
for(q=0;q<f;++q){if(!(q<c.length))return A.a(c,q)
if(c[q]===B.k)s.j(0,q)}if(s.a>=g)return null
for(r=A.bK(s,s.r,s.$ti.c),p=r.$ti.c;r.l();){o=r.d
if(o==null)o=p.a(o)
n=A.aA(t)
for(m=A.d5(a,o),l=m.$ti,m=new A.a4(m.a(),l.h("a4<1>")),l=l.c;m.l();){k=m.b
if(k==null)k=l.a(k)
if(k>>>0!==k||k>=c.length)return A.a(c,k)
if(c[k]===B.j)n.j(0,k)}m=n.a
if(m!==0){j=m===1
r=B.b.G(o,g)
p=B.b.A(o,g)
m=j?"the circled cell":"the circled cells"
if(s.a>1)i=""
else i=j?" It's in the same row, column or region, or it's touching (corners included).":" They're in the same row, column or region, or they're touching (corners included)."
s=j?"Ink a cross there.":"Ink crosses there."
return new A.F("The star in row "+(r+1)+", column "+(p+1)+" rules out "+m+"."+i,s,n,A.by([o],t),null,n,B.c)}}t=A.aA(t)
for(q=0;q<f;++q){if(!(q<c.length))return A.a(c,q)
if(c[q]===B.f)t.j(0,q)}h=A.f5(a,t,s)
if(h==null)return B.o
return A.em(a,h,s.a)},
d5(a,b){return new A.a3(A.f7(a,b),u.p)},
f7(a,b){return function(){var t=a,s=b
var r=0,q=2,p=[],o,n,m,l,k,j,i,h,g,f,e
return function $async$d5(c,d,a0){if(d===1){p.push(a0)
r=q}for(;;)switch(r){case 0:g=t.b
f=B.b.G(s,g)
e=B.b.A(s,g)
o=g*g,n=t.c,m=0
case 3:if(!(m<o)){r=5
break}if(m===s){r=4
break}l=B.b.G(m,g)
k=B.b.A(m,g)
j=!0
if(l!==f)if(k!==e){i=n.length
if(!(m<i)){A.a(n,m)
r=1
break}h=n[m]
if(!(s>=0&&s<i)){A.a(n,s)
r=1
break}if(h!==n[s])j=Math.abs(l-f)<=1&&Math.abs(k-e)<=1}r=j?6:7
break
case 6:r=8
return c.b=m,1
case 8:case 7:case 4:++m
r=3
break
case 5:case 1:return 0
case 2:return c.c=p.at(-1),3}}}},
em(a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f="the shaded region",e="Ink a cross there.",d="Ink crosses there.",c=a1.b,b=new A.bV(a1),a=a2.c,a0=A.c5(a,A.t(a).c)
switch(a2.a.a){case 0:a=a2.d
t=B.a.gF(a)
s=t>=2*c?f:A.aT(c,t)
if(A.bY(a1,t).gk(0)===1)r="The shaded region is a single cell."
else{switch(B.b.A(a3,3)){case 0:q=A.bT(s)+" has one open cell left."
break
case 1:q="Only one cell in "+s+" is still open."
break
default:q=A.bT(s)+" is down to its last open cell."
break}r=q}q=a2.b
q.toString
return new A.F(r,"Its star goes there.",A.by([q],u.S),b.$1(a),q,B.c,B.c)
case 1:case 3:case 4:a=a2.d
p=a.length
o=A.d0(c,a,!0)
q=a2.e
n=B.a.gI(q)>=2*c
m=p===1
if(m){l=n?"a single region":A.aT(c,B.a.gF(q))
k=n?"that region's star has":A.aT(c,B.a.gF(q))+"'s star has"}else{l=n?""+p+" regions":A.d0(c,q,!1)
k="the stars of those "+A.cV(c,B.a.gI(q))+" have"}j=a0.a===1?"is":"are"
q=A.bT(o)
m=m?"has":"have"
i=A.bT(a0.a===1?"the circled cell":"the circled cells")
h=a0.a===1?e:d
return new A.F(q+" only "+m+" room in "+l+", so "+k+" to go in "+o+". "+i+" "+j+" ruled out.",h,a0,b.$1(a),g,a0,B.c)
case 2:a=a2.d
t=B.a.gF(a)
s=t>=2*c?f:A.aT(c,t)
q=a0.a===1?e:d
return new A.F("A star in the circled cell would leave "+s+" no room for its own.",q,a0,b.$1(a),g,a0,B.c)
case 5:a=a2.d
t=a.length===0?g:B.a.gF(a)
a=t==null
if(a)s="some row, column or region"
else s=t>=2*c?f:A.aT(c,t)
q=a0.a===1?e:d
if(a)a=B.c
else{a=A.bY(a1,t)
a=A.dK(a,a.$ti.h("c.E"))}return new A.F("Picture a star in the circled cell. A few steps later, "+s+" has no room for its own.",q,a0,a,g,a0,B.c)}},
cV(a,b){var t
if(b<a)t="rows"
else t=b<2*a?"columns":"regions"
return t},
aT(a,b){var t
if(b<a)t="row "+(b+1)
else t=b<2*a?"column "+(b-a+1):"this region"
return t},
d0(a,b,c){var t,s,r,q,p,o,n,m,l
if(B.a.gI(b)>=2*a){t=c?"shaded ":""
s=b.length
return s===1?"the "+t+"region":"the "+s+" "+t+"regions"}if(b.length===1)return A.aT(a,B.a.gF(b))
s=A.e([],u.t)
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.x)(b),++q)s.push(B.b.A(b[q],a)+1)
B.a.am(s)
r=B.a.gR(s)
p=B.a.gI(s)
o=s.length
n=o-1
m=r-p===n
if(o>=3&&m)l=""+B.a.gI(s)+" to "+B.a.gR(s)
else if(o===2){if(0>=o)return A.a(s,0)
r=s[0]
if(1>=o)return A.a(s,1)
s=""+r+" and "+s[1]
l=s}else{s=B.a.aR(B.a.ao(s,0,n),", ")+" and "+B.a.gR(s)
l=s}return A.cV(a,B.a.gI(b))+" "+l},
bT(a){if(0>=a.length)return A.a(a,0)
return a[0].toUpperCase()+B.d.ap(a,1)},
bY(a,b){return new A.a3(A.eP(a,b),u.p)},
eP(a,b){return function(){var t=a,s=b
var r=0,q=2,p=[],o,n,m,l,k,j,i,h,g,f
return function $async$bY(c,d,e){if(d===1){p.push(e)
r=q}for(;;)switch(r){case 0:f=t.b
o=f*f,n=t.c,m=2*f,l=s-m,m=s<m,k=s<f,j=s-f,i=0
case 3:if(!(i<o)){r=5
break}if(k)h=B.b.G(i,f)===s
else if(m){g=B.b.A(i,f)===j
h=g}else{if(!(i<n.length)){A.a(n,i)
r=1
break}g=n[i]===l
h=g}r=h?6:7
break
case 6:r=8
return c.b=i,1
case 8:case 7:case 4:++i
r=3
break
case 5:case 1:return 0
case 2:return c.c=p.at(-1),3}}}},
F:function F(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
bV:function bV(a){this.a=a},
ab:function ab(a,b){this.a=a
this.b=b},
bC:function bC(a,b){this.b=a
this.c=b},
dB(a){var t=new A.bq(a,a.b)
t.ar(a)
return t},
bq:function bq(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=$},
br:function br(a,b){this.a=a
this.b=b},
bs:function bs(a,b){this.a=a
this.b=b},
f5(a,b,c){var t=A.dB(a),s=A.e([],u.O),r=t.b,q=r*r,p=u.y,o=A.aB(q,!0,!1,p),n=new A.bl(t,o,A.aB(q,!1,!1,p),A.aB(3*r,!1,!1,p),s,0)
for(t=A.bK(b,b.r,A.h(b).c),q=t.$ti.c;t.l();){p=t.d
B.a.n(o,p==null?q.a(p):p,!1)}for(t=A.bK(c,c.r,A.h(c).c),q=t.$ti.c;t.l();){p=t.d
n.a2(p==null?q.a(p):p)}if(n.f>=a.b||n.W()!=null)return null
return n.a9()||n.O(1,1,B.m)||n.aJ()||n.O(2,2,B.x)||n.O(r,3,B.y)||n.aG()?B.a.gR(s):null},
cT(a){var t
for(t=0;a!==0;){a=(a&a-1)>>>0;++t}return t},
at:function at(a,b){this.a=a
this.b=b},
Q:function Q(a,b){this.a=a
this.b=b},
a_:function a_(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bl:function bl(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bL:function bL(a){this.a=a},
bO:function bO(a,b){this.a=a
this.b=b},
bN:function bN(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
bM:function bM(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
f4(){if(typeof A.ch()=="function")A.c_(A.aV("Attempting to rewrap a JS function."))
var t=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.ej,A.ch())
t[$.cl()]=A.ch()
return v.G.starEngraverHint=t},
er(a){var t,s,r,q,p,o,n=u.a.a(B.i.aL(A.ak(a),null)),m=new A.bW(n),l=B.h.ai(A.bS(n.u(0,"size"))),k=m.$1("regions"),j=m.$1("solution")
j=A.c5(j,A.t(j).c)
t=A.e([],u.x)
for(s=m.$1("marks"),r=s.length,q=0;q<s.length;s.length===r||(0,A.x)(s),++q){p=s[q]
if(!(p>=0&&p<3))return A.a(B.l,p)
t.push(B.l[p])}o=A.f1(new A.bC(l,k),j,t)
if(o==null)l=null
else{l=o.b
k=o.a
l=l.length===0?k:k+" "+l
k=o.c
k=A.O(k,A.h(k).c)
j=o.d
j=A.O(j,A.h(j).c)
t=o.e
s=o.f
s=A.O(s,A.h(s).c)
r=o.r
r=A.O(r,A.h(r).c)
l=A.dJ(["text",l,"targets",k,"area",j,"star",t,"markX",s,"clearX",r],u.N,u.X)}return B.i.aN(l,null)},
bW:function bW(a){this.a=a},
bX:function bX(){},
d6(a){return v.mangledGlobalNames[a]},
f9(a){throw A.o(new A.ag("Field '"+a+"' has been assigned during initialization."),new Error())},
y(){throw A.o(A.dI(""),new Error())},
cj(){throw A.o(A.dH(""),new Error())},
ej(a,b,c){u.Z.a(a)
if(A.a5(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.c3.prototype={}
J.b3.prototype={
M(a,b){return a===b},
gt(a){return A.ba(a)},
i(a){return"Instance of '"+A.bb(a)+"'"},
gE(a){return A.am(A.cc(this))}}
J.b5.prototype={
i(a){return String(a)},
gt(a){return a?519018:218159},
gE(a){return A.am(u.y)},
$iG:1,
$iJ:1}
J.av.prototype={
M(a,b){return null==b},
i(a){return"null"},
gt(a){return 0},
$iG:1}
J.af.prototype={$iae:1}
J.N.prototype={
gt(a){return 0},
i(a){return String(a)}}
J.bB.prototype={}
J.R.prototype={}
J.aw.prototype={
i(a){var t=a[$.d9()]
if(t==null)t=a[$.cl()]
if(t==null)return this.aq(a)
return"JavaScript function for "+J.ap(t)},
$iac:1}
J.l.prototype={
P(a,b){return new A.E(a,A.t(a).h("@<1>").C(b).h("E<1,2>"))},
j(a,b){A.t(a).c.a(b)
a.$flags&1&&A.ck(a,29)
a.push(b)},
aR(a,b){var t,s=A.aB(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.n(s,t,A.m(a[t]))
return s.join(b)},
D(a,b){if(!(b>=0&&b<a.length))return A.a(a,b)
return a[b]},
ao(a,b,c){var t=a.length
if(b>t)throw A.b(A.ah(b,0,t,"start",null))
if(c==null)c=t
else if(c<b||c>t)throw A.b(A.ah(c,b,t,"end",null))
if(b===c)return A.e([],A.t(a))
return A.e(a.slice(b,c),A.t(a))},
gI(a){if(a.length>0)return a[0]
throw A.b(A.c1())},
gR(a){var t=a.length
if(t>0)return a[t-1]
throw A.b(A.c1())},
gF(a){var t=a.length
if(t===1){if(0>=t)return A.a(a,0)
return a[0]}if(t===0)throw A.b(A.c1())
throw A.b(A.dC())},
aK(a,b){var t,s
A.t(a).h("J(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.b(A.W(a))}return!1},
aP(a,b){var t,s
A.t(a).h("J(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.b(A.W(a))}return!0},
an(a,b){var t,s,r,q,p,o=A.t(a)
o.h("d(1,1)?").a(b)
a.$flags&2&&A.ck(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.ev()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.aX()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.eT(b,2))
if(q>0)this.aD(a,q)},
am(a){return this.an(a,null)},
aD(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
a4(a,b){var t
for(t=0;t<a.length;++t)if(J.c0(a[t],b))return!0
return!1},
gp(a){return a.length===0},
gB(a){return a.length!==0},
i(a){return A.c2(a,"[","]")},
gq(a){return new J.U(a,a.length,A.t(a).h("U<1>"))},
gt(a){return A.ba(a)},
gk(a){return a.length},
u(a,b){if(!(b>=0&&b<a.length))throw A.b(A.cf(a,b))
return a[b]},
n(a,b,c){A.t(a).c.a(c)
a.$flags&2&&A.ck(a)
if(!(b>=0&&b<a.length))throw A.b(A.cf(a,b))
a[b]=c},
$if:1,
$ic:1,
$ip:1}
J.b4.prototype={
aT(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.bb(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.bt.prototype={}
J.U.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.x(r)
throw A.b(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iz:1}
J.ad.prototype={
af(a,b){var t
A.bS(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.ga6(b)
if(this.ga6(a)===t)return 0
if(this.ga6(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
ga6(a){return a===0?1/a<0:a<0},
ai(a){var t
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){t=a<0?Math.ceil(a):Math.floor(a)
return t+0}throw A.b(A.c7(""+a+".toInt()"))},
i(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gt(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
A(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
if(b<0)return t-b
else return t+b},
G(a,b){if((a|0)===a)if(b>=1||b<-1)return a/b|0
return this.aI(a,b)},
aI(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.b(A.c7("Result of truncating division is "+A.m(t)+": "+A.m(a)+" ~/ "+b))},
al(a,b){if(b<0)throw A.b(A.eS(b))
return b>31?0:a<<b>>>0},
ac(a,b){return b>31?0:a<<b>>>0},
ad(a,b){var t
if(a>0)t=this.aH(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
aH(a,b){return b>31?0:a>>>b},
gE(a){return A.am(u.H)},
$iM:1,
$iu:1}
J.au.prototype={
gE(a){return A.am(u.S)},
$iG:1,
$id:1}
J.b6.prototype={
gE(a){return A.am(u.i)},
$iG:1}
J.X.prototype={
K(a,b,c){return a.substring(b,A.dN(b,c,a.length))},
ap(a,b){return this.K(a,b,null)},
af(a,b){var t
A.ak(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
i(a){return a},
gt(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gE(a){return A.am(u.N)},
gk(a){return a.length},
$iG:1,
$iM:1,
$ik:1}
A.S.prototype={
gq(a){return new A.aq(J.aU(this.gH()),A.h(this).h("aq<1,2>"))},
gk(a){return J.ao(this.gH())},
gp(a){return J.dp(this.gH())},
gB(a){return J.dq(this.gH())},
i(a){return J.ap(this.gH())}}
A.aq.prototype={
l(){return this.a.l()},
gm(){return this.$ti.y[1].a(this.a.gm())},
$iz:1}
A.V.prototype={
gH(){return this.a}}
A.aL.prototype={$if:1}
A.aK.prototype={
u(a,b){return this.$ti.y[1].a(J.cm(this.a,b))},
$if:1,
$ip:1}
A.E.prototype={
P(a,b){return new A.E(this.a,this.$ti.h("@<1>").C(b).h("E<1,2>"))},
gH(){return this.a}}
A.ag.prototype={
i(a){return"LateInitializationError: "+this.a}}
A.f.prototype={}
A.D.prototype={
gq(a){var t=this
return new A.Z(t,t.gk(t),A.h(t).h("Z<D.E>"))},
gp(a){return this.gk(this)===0}}
A.Z.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t,s=this,r=s.a,q=r.gk(r)
if(s.b!==q)throw A.b(A.W(r))
t=s.c
if(t>=q){s.d=null
return!1}s.d=r.D(0,t);++s.c
return!0},
$iz:1}
A.aC.prototype={
gk(a){return J.ao(this.a)},
D(a,b){return this.b.$1(J.dn(this.a,b))}}
A.aS.prototype={}
A.aM.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iz:1}
A.ar.prototype={
j(a,b){A.h(this).c.a(b)
A.dA()}}
A.as.prototype={
gk(a){return this.b},
gp(a){return this.b===0},
gB(a){return this.b!==0},
gq(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.aM(t,t.length,s.$ti.h("aM<1>"))}}
A.aG.prototype={}
A.bD.prototype={
v(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.aE.prototype={
i(a){return"Null check operator used on a null value"}}
A.b7.prototype={
i(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.bf.prototype={
i(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.bA.prototype={
i(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.L.prototype={
i(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.d7(s==null?"unknown":s)+"'"},
$iac:1,
gaW(){return this},
$C:"$1",
$R:1,
$D:null}
A.aY.prototype={$C:"$2",$R:2}
A.be.prototype={}
A.bd.prototype={
i(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.d7(t)+"'"}}
A.aa.prototype={
M(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.aa))return!1
return this.$_target===b.$_target&&this.a===b.a},
gt(a){return(A.f6(this.a)^A.ba(this.$_target))>>>0},
i(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.bb(this.a)+"'")}}
A.bc.prototype={
i(a){return"RuntimeError: "+this.a}}
A.ax.prototype={
gk(a){return this.a},
gp(a){return this.a===0},
gJ(){return new A.Y(this,A.h(this).h("Y<1>"))},
u(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.aQ(b)},
aQ(a){var t,s,r=this.d
if(r==null)return null
t=this.az(r,a)
s=this.ah(t,a)
if(s<0)return null
return t[s].b},
n(a,b,c){var t,s,r,q,p,o,n=this,m=A.h(n)
m.c.a(b)
m.y[1].a(c)
if(typeof b=="string"){t=n.b
n.a7(t==null?n.b=n.a0():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=n.c
n.a7(s==null?n.c=n.a0():s,b,c)}else{r=n.d
if(r==null)r=n.d=n.a0()
q=n.ag(b)
p=r[q]
if(p==null)r[q]=[n.a1(b,c)]
else{o=n.ah(p,b)
if(o>=0)p[o].b=c
else p.push(n.a1(b,c))}}},
L(a,b){var t,s,r=this
A.h(r).h("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.b(A.W(r))
t=t.c}},
a7(a,b,c){var t,s=A.h(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.a1(b,c)
else t.b=c},
a1(a,b){var t=this,s=A.h(t),r=new A.bx(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else t.f=t.f.c=r;++t.a
t.r=t.r+1&1073741823
return r},
ag(a){return J.bo(a)&1073741823},
az(a,b){return a[this.ag(b)]},
ah(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.c0(a[s].a,b))return s
return-1},
i(a){return A.cA(this)},
a0(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$icw:1}
A.bx.prototype={}
A.Y.prototype={
gk(a){return this.a.a},
gp(a){return this.a.a===0},
gq(a){var t=this.a
return new A.az(t,t.r,t.e,this.$ti.h("az<1>"))}}
A.az.prototype={
gm(){return this.d},
l(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.b(A.W(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iz:1}
A.B.prototype={
h(a){return A.bQ(v.typeUniverse,this,a)},
C(a){return A.e7(v.typeUniverse,this,a)}}
A.bh.prototype={}
A.bP.prototype={
i(a){return A.v(this.a,null)}}
A.bg.prototype={
i(a){return this.a}}
A.aO.prototype={}
A.a4.prototype={
gm(){var t=this.b
return t==null?this.$ti.c.a(t):t},
aE(a,b){var t,s,r
a=A.a5(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
l(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.l()){p.b=t.gm()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.aE(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.cJ
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.cJ
throw o
return!1}if(0>=q.length)return A.a(q,-1)
p.a=q.pop()
n=1
continue}throw A.b(A.dP("sync*"))}return!1},
aY(a){var t,s,r=this
if(a instanceof A.a3){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.j(s,r.a)
r.a=t
return 2}else{r.d=J.aU(a)
return 2}},
$iz:1}
A.a3.prototype={
gq(a){return new A.a4(this.a(),this.$ti.h("a4<1>"))}}
A.I.prototype={
gq(a){var t=this,s=new A.a1(t,t.r,A.h(t).h("a1<1>"))
s.c=t.e
return s},
gk(a){return this.a},
gp(a){return this.a===0},
gB(a){return this.a!==0},
a4(a,b){var t
if((b&1073741823)===b){t=this.c
if(t==null)return!1
return u.g.a(t[b])!=null}else return this.av(b)},
av(a){var t=this.d
if(t==null)return!1
return this.a_(t[this.V(a)],a)>=0},
j(a,b){var t,s,r=this
A.h(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.a8(t==null?r.b=A.c8():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.a8(s==null?r.c=A.c8():s,b)}else return r.au(b)},
au(a){var t,s,r,q=this
A.h(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.c8()
s=q.V(a)
r=t[s]
if(r==null)t[s]=[q.U(a)]
else{if(q.a_(r,a)>=0)return!1
r.push(q.U(a))}return!0},
aS(a,b){if((b&1073741823)===b)return this.aC(this.c,b)
else return this.aB(b)},
aB(a){var t,s,r,q,p=this,o=p.d
if(o==null)return!1
t=p.V(a)
s=o[t]
r=p.a_(s,a)
if(r<0)return!1
q=s.splice(r,1)[0]
if(0===s.length)delete o[t]
p.ae(q)
return!0},
a8(a,b){A.h(this).c.a(b)
if(u.g.a(a[b])!=null)return!1
a[b]=this.U(b)
return!0},
aC(a,b){var t
if(a==null)return!1
t=u.g.a(a[b])
if(t==null)return!1
this.ae(t)
delete a[b]
return!0},
aa(){this.r=this.r+1&1073741823},
U(a){var t,s=this,r=new A.bk(A.h(s).c.a(a))
if(s.e==null)s.e=s.f=r
else{t=s.f
t.toString
r.c=t
s.f=t.b=r}++s.a
s.aa()
return r},
ae(a){var t=this,s=a.c,r=a.b
if(s==null)t.e=r
else s.b=r
if(r==null)t.f=s
else r.c=s;--t.a
t.aa()},
V(a){return J.bo(a)&1073741823},
a_(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.c0(a[s].a,b))return s
return-1},
$icx:1}
A.bk.prototype={}
A.a1.prototype={
gm(){var t=this.d
return t==null?this.$ti.c.a(t):t},
l(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.b(A.W(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.h("1?").a(s.a)
t.c=s.b
return!0}},
$iz:1}
A.C.prototype={
gq(a){return new A.Z(this,this.gk(0),this.$ti.h("Z<C.E>"))},
D(a,b){return this.$ti.y[1].a(J.cm(this.a,b))},
gp(a){return J.ao(this.a)===0},
gB(a){return J.ao(this.a)!==0},
P(a,b){return new A.E(this,this.$ti.h("@<C.E>").C(b).h("E<1,2>"))},
i(a){return A.c2(this,"[","]")}}
A.r.prototype={
L(a,b){var t,s,r,q=A.h(this)
q.h("~(r.K,r.V)").a(b)
for(t=this.gJ(),t=t.gq(t),q=q.h("r.V");t.l();){s=t.gm()
r=this.u(0,s)
b.$2(s,r==null?q.a(r):r)}},
gk(a){var t=this.gJ()
return t.gk(t)},
gp(a){var t=this.gJ()
return t.gp(t)},
i(a){return A.cA(this)},
$ib9:1}
A.bz.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.m(a)
s.a=(s.a+=t)+": "
t=A.m(b)
s.a+=t},
$S:1}
A.P.prototype={
gp(a){return this.gk(this)===0},
gB(a){return this.gk(this)!==0},
a3(a,b){var t
for(t=J.aU(A.h(this).h("c<1>").a(b));t.l();)this.j(0,t.gm())},
i(a){return A.c2(this,"{","}")},
$if:1,
$ic:1,
$ia0:1}
A.aN.prototype={}
A.bi.prototype={
u(a,b){var t,s=this.b
if(s==null)return this.c.u(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.aA(b):t}},
gk(a){return this.b==null?this.c.a:this.N().length},
gp(a){return this.gk(0)===0},
gJ(){if(this.b==null){var t=this.c
return new A.Y(t,A.h(t).h("Y<1>"))}return new A.bj(this)},
L(a,b){var t,s,r,q,p=this
u.A.a(b)
if(p.b==null)return p.c.L(0,b)
t=p.N()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.bU(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.b(A.W(p))}},
N(){var t=u._.a(this.c)
if(t==null)t=this.c=A.e(Object.keys(this.a),u.s)
return t},
aA(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.bU(this.a[a])
return this.b[a]=t}}
A.bj.prototype={
gk(a){return this.a.gk(0)},
D(a,b){var t=this.a
if(t.b==null)t=t.gJ().D(0,b)
else{t=t.N()
if(!(b>=0&&b<t.length))return A.a(t,b)
t=t[b]}return t},
gq(a){var t=this.a
if(t.b==null){t=t.gJ()
t=t.gq(t)}else{t=t.N()
t=new J.U(t,t.length,A.t(t).h("U<1>"))}return t}}
A.aZ.prototype={}
A.b0.prototype={}
A.ay.prototype={
i(a){var t=A.b1(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.b8.prototype={
i(a){return"Cyclic error in JSON stringify"}}
A.bu.prototype={
aL(a,b){var t=A.eI(a,this.gaM().a)
return t},
aN(a,b){var t=A.dS(a,this.gaO().b,null)
return t},
gaO(){return B.t},
gaM(){return B.r}}
A.bw.prototype={}
A.bv.prototype={}
A.bI.prototype={
ak(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.d.K(a,s,r)
s=r+1
p=A.q(92)
t.a+=p
p=A.q(117)
t.a+=p
p=A.q(100)
t.a+=p
p=q>>>8&15
p=A.q(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.q(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.q(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.d.K(a,s,r)
s=r+1
p=A.q(92)
t.a+=p
switch(q){case 8:p=A.q(98)
t.a+=p
break
case 9:p=A.q(116)
t.a+=p
break
case 10:p=A.q(110)
t.a+=p
break
case 12:p=A.q(102)
t.a+=p
break
case 13:p=A.q(114)
t.a+=p
break
default:p=A.q(117)
t.a+=p
p=A.q(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.q(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.q(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.d.K(a,s,r)
s=r+1
p=A.q(92)
t.a+=p
p=A.q(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.d.K(a,s,n)},
T(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.b(new A.b8(a,null))}B.a.j(t,a)},
S(a){var t,s,r,q,p=this
if(p.aj(a))return
p.T(a)
try{t=p.b.$1(a)
if(!p.aj(t)){r=A.cv(a,null,p.gab())
throw A.b(r)}r=p.a
if(0>=r.length)return A.a(r,-1)
r.pop()}catch(q){s=A.d8(q)
r=A.cv(a,s,p.gab())
throw A.b(r)}},
aj(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.h.i(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.ak(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.T(a)
r.aU(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return!0}else if(a instanceof A.r){r.T(a)
s=r.aV(a)
t=r.a
if(0>=t.length)return A.a(t,-1)
t.pop()
return s}else return!1},
aU(a){var t,s,r=this.c
r.a+="["
t=J.bm(a)
if(t.gB(a)){this.S(t.u(a,0))
for(s=1;s<t.gk(a);++s){r.a+=","
this.S(t.u(a,s))}}r.a+="]"},
aV(a){var t,s,r,q,p,o,n=this,m={}
if(a.gp(a)){n.c.a+="{}"
return!0}t=a.gk(a)*2
s=A.aB(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.L(0,new A.bJ(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.ak(A.ak(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.a(s,o)
n.S(s[o])}q.a+="}"
return!0}}
A.bJ.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.n(t,s.a++,a)
B.a.n(t,s.a++,b)},
$S:1}
A.bH.prototype={
gab(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.bF.prototype={
i(a){return this.X()}}
A.j.prototype={}
A.aW.prototype={
i(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.b1(t)
return"Assertion failed"}}
A.aI.prototype={}
A.K.prototype={
gZ(){return"Invalid argument"+(!this.a?"(s)":"")},
gY(){return""},
i(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+q,o=t.gZ()+r+p
if(!t.a)return o
return o+t.gY()+": "+A.b1(t.ga5())},
ga5(){return this.b}}
A.aF.prototype={
ga5(){return A.cR(this.b)},
gZ(){return"RangeError"},
gY(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.m(r):""
else if(r==null)t=": Not greater than or equal to "+A.m(s)
else if(r>s)t=": Not in inclusive range "+A.m(s)+".."+A.m(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.m(s)
return t}}
A.b2.prototype={
ga5(){return A.a5(this.b)},
gZ(){return"RangeError"},
gY(){if(A.a5(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gk(a){return this.f}}
A.aJ.prototype={
i(a){return"Unsupported operation: "+this.a}}
A.ai.prototype={
i(a){return"Bad state: "+this.a}}
A.b_.prototype={
i(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.b1(t)+"."}}
A.aH.prototype={
i(a){return"Stack Overflow"},
$ij:1}
A.bG.prototype={
i(a){return"Exception: "+this.a}}
A.bp.prototype={
i(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.c.prototype={
P(a,b){return A.du(this,A.h(this).h("c.E"),b)},
gk(a){var t,s=this.gq(this)
for(t=0;s.l();)++t
return t},
gp(a){return!this.gq(this).l()},
gB(a){return!this.gp(this)},
D(a,b){var t,s
A.dM(b,"index")
t=this.gq(this)
for(s=b;t.l();){if(s===0)return t.gm();--s}throw A.b(A.ct(b,b-s,this,"index"))},
i(a){return A.dD(this,"(",")")}}
A.aD.prototype={
gt(a){return A.i.prototype.gt.call(this,0)},
i(a){return"null"}}
A.i.prototype={$ii:1,
M(a,b){return this===b},
gt(a){return A.ba(this)},
i(a){return"Instance of '"+A.bb(this)+"'"},
gE(a){return A.f_(this)},
toString(){return this.i(this)}}
A.aj.prototype={
gk(a){return this.a.length},
i(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$idQ:1}
A.F.prototype={}
A.bV.prototype={
$1(a){var t,s,r,q
u.Y.a(a)
t=A.aA(u.S)
for(s=a.length,r=this.a,q=0;q<a.length;a.length===s||(0,A.x)(a),++q)t.a3(0,A.bY(r,a[q]))
return t},
$S:3}
A.ab.prototype={
X(){return"CellMark."+this.b}}
A.bC.prototype={}
A.bq.prototype={
ar(a){var t,s,r,q,p,o,n=this,m=n.b,l=n.a.c,k=A.c5(l,A.t(l).c).a
if(k!==m){l=""+m
throw A.b(A.aV("A "+l+"\xd7"+l+" puzzle needs "+l+" regions, got "+k))}t=3*m
if(t<0)A.c_(A.aV("Length must be a non-negative integer: "+t))
s=A.e(new Array(t),u.q)
for(l=u.t,r=0;r<t;++r)s[r]=A.e([],l)
l=u.f
l.a(s)
n.c!==$&&A.cj()
n.c=s
q=m*m
p=u.L
o=l.a(A.cz(q,new A.br(n,m),p))
n.d!==$&&A.cj()
n.d=o
p=l.a(A.cz(q,new A.bs(n,m),p))
n.e!==$&&A.cj()
n.e=p}}
A.br.prototype={
$1(a){var t,s=this.b,r=B.b.G(a,s),q=B.b.A(a,s),p=this.a,o=p.a.c
if(!(a<o.length))return A.a(o,a)
t=o[a]
p=p.c
p===$&&A.y()
if(!(r>=0&&r<p.length))return A.a(p,r)
B.a.j(p[r],a)
o=s+q
if(!(o>=0&&o<p.length))return A.a(p,o)
B.a.j(p[o],a)
s=2*s+t
if(!(s>=0&&s<p.length))return A.a(p,s)
B.a.j(p[s],a)
return A.e([r,o,s],u.t)},
$S:2}
A.bs.prototype={
$1(a){var t,s,r,q,p,o,n,m,l=this.b,k=B.b.G(a,l),j=B.b.A(a,l),i=A.aA(u.S),h=this.a,g=h.d
g===$&&A.y()
if(!(a<g.length))return A.a(g,a)
g=g[a]
t=g.length
s=0
for(;s<g.length;g.length===t||(0,A.x)(g),++s){r=g[s]
q=h.c
q===$&&A.y()
if(!(r>=0&&r<q.length))return A.a(q,r)
i.a3(0,q[r])}for(p=-1;p<=1;++p)for(o=k+p,h=o<l,g=o*l,n=-1;n<=1;++n){m=j+n
if(o>=0&&h&&m>=0&&m<l)i.j(0,g+m)}i.aS(0,a)
l=A.O(i,i.$ti.c)
l.$flags=1
return l},
$S:2}
A.at.prototype={
X(){return"Difficulty."+this.b}}
A.Q.prototype={
X(){return"Technique."+this.b}}
A.a_.prototype={}
A.bl.prototype={
aG(){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this
for(t=f.a,s=t.b,s*=s,r=f.d,q=u.y,p=f.c,o=u.O,n=f.b,m=0;m<s;++m){if(!(m<n.length))return A.a(n,m)
if(!n[m])continue
l=A.e([],o)
k=A.O(n,q)
j=A.O(p,q)
i=A.O(r,q)
h=new A.bl(t,k,j,i,l,f.f)
h.a2(m)
if(h.aw(6)){B.a.n(n,m,!1)
g=h.W()
t=u.t
s=A.e([m],t)
t=A.e([],t)
if(g!=null)t.push(g)
B.a.j(f.e,new A.a_(B.z,null,s,t,B.e))
return!0}}return!1},
aw(a){var t,s,r=this
for(t=r.a.b,s=0;s<=a;++s){if(r.W()!=null)return!0
if(r.f===t)return!1
if(!(r.a9()||r.O(1,1,B.m)))return!1}return!1},
W(){var t,s=this.a,r=this.d,q=0
for(;;){t=s.c
t===$&&A.y()
if(!(q<t.length))break
if(!(q<r.length))return A.a(r,q)
if(!r[q]&&!B.a.aK(t[q],new A.bL(this)))return q;++q}return null},
a2(a){var t,s,r,q,p,o=this
B.a.n(o.c,a,!0)
t=o.b
B.a.n(t,a,!1);++o.f
s=o.a
r=s.e
r===$&&A.y()
if(!(a>=0&&a<r.length))return A.a(r,a)
r=r[a]
q=r.length
p=0
for(;p<r.length;r.length===q||(0,A.x)(r),++p)B.a.n(t,r[p],!1)
t=s.d
t===$&&A.y()
if(!(a<t.length))return A.a(t,a)
t=t[a]
s=t.length
r=o.d
p=0
for(;p<t.length;t.length===s||(0,A.x)(t),++p)B.a.n(r,t[p],!0)},
a9(){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a.c
g===$&&A.y()
t=g.length
s=h.b
r=s.length
q=h.d
p=q.length
o=0
for(;o<t;++o){if(!(o<p))return A.a(q,o)
if(q[o])continue
for(n=g[o],m=n.length,l=null,k=0,j=0;j<m;++j){i=n[j]
if(!(i<r))return A.a(s,i)
if(s[i]){++k
if(k>1){l=i
break}l=i}}if(k===1){l.toString
h.a2(l)
B.a.j(h.e,new A.a_(B.v,l,B.e,A.e([o],u.t),B.e))
return!0}}return!1},
aJ(){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.a,g=h.b
g*=g
t=A.aB(g,!1,!1,u.y)
for(s=i.d,r=i.b,q=0;q<g;++q){if(!(q<r.length))return A.a(r,q)
if(!r[q])continue
p=h.e
p===$&&A.y()
if(!(q<p.length))return A.a(p,q)
o=p[q]
n=o.length
m=0
for(;m<o.length;o.length===n||(0,A.x)(o),++m)B.a.n(t,o[m],!0)
B.a.n(t,q,!0)
l=null
k=0
for(;;){o=h.c
o===$&&A.y()
n=o.length
if(!(k<n&&l==null))break
A:{if(!(k<s.length))return A.a(s,k)
if(!s[k]){j=h.d
j===$&&A.y()
if(!(q<j.length))return A.a(j,q)
j=B.a.a4(j[q],k)}else j=!0
if(j)break A
if(!(k<n))return A.a(o,k)
if(B.a.aP(o[k],new A.bO(i,t)))l=k}++k}if(!(q<p.length))return A.a(p,q)
p=p[q]
o=p.length
m=0
for(;m<p.length;p.length===o||(0,A.x)(p),++m)B.a.n(t,p[m],!1)
B.a.n(t,q,!1)
if(l!=null){B.a.n(r,q,!1)
h=u.t
B.a.j(i.e,new A.a_(B.w,null,A.e([q],h),A.e([l],h),B.e))
return!0}}return!1},
O(a3,a4,a5){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2=this
for(t=a2.a,s=t.b,r=a2.b,q=a2.d,p=u.t,o=0;o<3;++o)for(n=o*s,m=0;m<3;++m){if(o===m)continue
l=A.e([],p)
k=A.e([],p)
for(j=m*s,i=0;i<s;++i){h=n+i
if(!(h>=0&&h<q.length))return A.a(q,h)
if(q[h])continue
g=t.c
g===$&&A.y()
if(!(h<g.length))return A.a(g,h)
h=g[h]
g=h.length
f=r.length
e=t.d
d=0
c=0
for(;c<g;++c){b=h[c]
if(!(b<f))return A.a(r,b)
if(r[b]){e===$&&A.y()
if(!(b<e.length))return A.a(e,b)
a=e[b]
if(!(m<a.length))return A.a(a,m)
d=(d|B.b.al(1,a[m]-j))>>>0}}B.a.j(l,i)
B.a.j(k,d)}a0=l.length
a1=a4
for(;;){if(!(a1<=a3&&a1<a0))break
if(a2.aF(o,m,l,k,a1,a5))return!0;++a1}}return!1},
aF(a,b,c,d,e,f){var t,s,r=u.L
r.a(c)
r.a(d)
t=c.length
s=A.e([],u.t)
return new A.bM(e,s,new A.bN(this,s,c,b,a,f),t,d).$2(0,0)}}
A.bL.prototype={
$1(a){var t
A.a5(a)
t=this.a.b
if(!(a>=0&&a<t.length))return A.a(t,a)
return t[a]},
$S:0}
A.bO.prototype={
$1(a){var t
A.a5(a)
t=this.a.b
if(!(a>=0&&a<t.length))return A.a(t,a)
if(t[a]){t=this.b
if(!(a<t.length))return A.a(t,a)
t=t[a]}else t=!0
return t},
$S:0}
A.bN.prototype={
$1(a0){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this,a=A.aA(u.S)
for(t=b.b,s=t.length,r=b.c,q=0;q<t.length;t.length===s||(0,A.x)(t),++q){p=t[q]
if(!(p<r.length))return A.a(r,p)
a.j(0,r[p])}s=u.t
o=A.e([],s)
for(n=b.a,m=n.a,l=m.b,k=b.d*l,j=n.b,i=b.e,h=i*l,g=0;g<l;++g){if((a0&B.b.ac(1,g))>>>0===0)continue
f=m.c
f===$&&A.y()
e=k+g
if(!(e>=0&&e<f.length))return A.a(f,e)
e=f[e]
f=e.length
q=0
for(;q<e.length;e.length===f||(0,A.x)(e),++q){d=e[q]
if(!(d<j.length))return A.a(j,d)
if(j[d]){c=m.d
c===$&&A.y()
if(!(d<c.length))return A.a(c,d)
c=c[d]
if(!(i<c.length))return A.a(c,i)
c=!a.a4(0,c[i]-h)}else c=!1
if(c)B.a.j(o,d)}}a=o.length
if(a===0)return!1
for(q=0;q<o.length;o.length===a||(0,A.x)(o),++q)B.a.n(j,o[q],!1)
a=A.e([],s)
for(m=t.length,q=0;q<t.length;t.length===m||(0,A.x)(t),++q){p=t[q]
if(!(p<r.length))return A.a(r,p)
a.push(h+r[p])}t=A.e([],s)
for(g=0;g<l;++g)if((a0&B.b.ac(1,g))>>>0!==0)t.push(k+g)
B.a.j(n.e,new A.a_(b.f,null,o,a,t))
return!0},
$S:0}
A.bM.prototype={
$2(a,b){var t,s,r,q,p,o=this,n=o.a
if(A.cT(b)>n)return!1
t=o.b
if(t.length===n)return A.cT(b)===n&&o.c.$1(b)
for(s=o.d,r=o.e,q=a;q<=s-(n-t.length);q=p){B.a.j(t,q)
p=q+1
if(!(q<r.length))return A.a(r,q)
if(o.$2(p,(b|r[q])>>>0))return!0
if(0>=t.length)return A.a(t,-1)
t.pop()}return!1},
$S:4}
A.bW.prototype={
$1(a){var t=J.dl(u.j.a(this.a.u(0,a)),u.H),s=t.$ti,r=s.h("aC<C.E,d>")
t=A.O(new A.aC(t,s.h("d(C.E)").a(new A.bX()),r),r.h("D.E"))
return t},
$S:5}
A.bX.prototype={
$1(a){return B.h.ai(A.bS(a))},
$S:6};(function aliases(){var t=J.N.prototype
t.aq=t.i})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_1
t(J,"ev","dG",7)
s(A,"eV","ek",8)
s(A,"ch","er",9)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.i,null)
r(A.i,[A.c3,J.b3,A.aG,J.U,A.c,A.aq,A.j,A.Z,A.aM,A.P,A.bD,A.bA,A.L,A.r,A.bx,A.az,A.B,A.bh,A.bP,A.a4,A.bk,A.a1,A.C,A.aZ,A.b0,A.bI,A.bF,A.aH,A.bG,A.bp,A.aD,A.aj,A.F,A.bC,A.bq,A.a_,A.bl])
r(J.b3,[J.b5,J.av,J.af,J.ad,J.X])
r(J.af,[J.N,J.l])
r(J.N,[J.bB,J.R,J.aw])
s(J.b4,A.aG)
s(J.bt,J.l)
r(J.ad,[J.au,J.b6])
r(A.c,[A.S,A.f,A.a3])
r(A.S,[A.V,A.aS])
s(A.aL,A.V)
s(A.aK,A.aS)
s(A.E,A.aK)
r(A.j,[A.ag,A.aI,A.b7,A.bf,A.bc,A.bg,A.ay,A.aW,A.K,A.aJ,A.ai,A.b_])
r(A.f,[A.D,A.Y])
r(A.D,[A.aC,A.bj])
r(A.P,[A.ar,A.aN])
s(A.as,A.ar)
s(A.aE,A.aI)
r(A.L,[A.aY,A.be,A.bV,A.br,A.bs,A.bL,A.bO,A.bN,A.bW,A.bX])
r(A.be,[A.bd,A.aa])
r(A.r,[A.ax,A.bi])
s(A.aO,A.bg)
s(A.I,A.aN)
r(A.aY,[A.bz,A.bJ,A.bM])
s(A.b8,A.ay)
s(A.bu,A.aZ)
r(A.b0,[A.bw,A.bv])
s(A.bH,A.bI)
r(A.K,[A.aF,A.b2])
r(A.bF,[A.ab,A.at,A.Q])
t(A.aS,A.C)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{d:"int",d3:"double",u:"num",k:"String",J:"bool",aD:"Null",p:"List",i:"Object",b9:"Map",ae:"JSObject"},mangledNames:{},types:["J(d)","~(i?,i?)","p<d>(d)","a0<d>(c<d>)","J(d,d)","p<d>(k)","d(u)","d(@,@)","@(@)","k(k)"],arrayRti:Symbol("$ti")}
A.e6(v.typeUniverse,JSON.parse('{"aw":"N","bB":"N","R":"N","b5":{"J":[],"G":[]},"av":{"G":[]},"af":{"ae":[]},"N":{"ae":[]},"l":{"p":["1"],"f":["1"],"ae":[],"c":["1"]},"b4":{"aG":[]},"bt":{"l":["1"],"p":["1"],"f":["1"],"ae":[],"c":["1"]},"U":{"z":["1"]},"ad":{"u":[],"M":["u"]},"au":{"d":[],"u":[],"M":["u"],"G":[]},"b6":{"u":[],"M":["u"],"G":[]},"X":{"k":[],"M":["k"],"G":[]},"S":{"c":["2"]},"aq":{"z":["2"]},"V":{"S":["1","2"],"c":["2"],"c.E":"2"},"aL":{"V":["1","2"],"S":["1","2"],"f":["2"],"c":["2"],"c.E":"2"},"aK":{"C":["2"],"p":["2"],"S":["1","2"],"f":["2"],"c":["2"]},"E":{"aK":["1","2"],"C":["2"],"p":["2"],"S":["1","2"],"f":["2"],"c":["2"],"c.E":"2","C.E":"2"},"ag":{"j":[]},"f":{"c":["1"]},"D":{"f":["1"],"c":["1"]},"Z":{"z":["1"]},"aC":{"D":["2"],"f":["2"],"c":["2"],"c.E":"2","D.E":"2"},"aM":{"z":["1"]},"ar":{"P":["1"],"a0":["1"],"f":["1"],"c":["1"]},"as":{"ar":["1"],"P":["1"],"a0":["1"],"f":["1"],"c":["1"]},"aE":{"j":[]},"b7":{"j":[]},"bf":{"j":[]},"L":{"ac":[]},"aY":{"ac":[]},"be":{"ac":[]},"bd":{"ac":[]},"aa":{"ac":[]},"bc":{"j":[]},"ax":{"r":["1","2"],"cw":["1","2"],"b9":["1","2"],"r.K":"1","r.V":"2"},"Y":{"f":["1"],"c":["1"],"c.E":"1"},"az":{"z":["1"]},"bg":{"j":[]},"aO":{"j":[]},"a4":{"z":["1"]},"a3":{"c":["1"],"c.E":"1"},"I":{"P":["1"],"cx":["1"],"a0":["1"],"f":["1"],"c":["1"]},"a1":{"z":["1"]},"r":{"b9":["1","2"]},"P":{"a0":["1"],"f":["1"],"c":["1"]},"aN":{"P":["1"],"a0":["1"],"f":["1"],"c":["1"]},"bi":{"r":["k","@"],"b9":["k","@"],"r.K":"k","r.V":"@"},"bj":{"D":["k"],"f":["k"],"c":["k"],"c.E":"k","D.E":"k"},"ay":{"j":[]},"b8":{"j":[]},"d":{"u":[],"M":["u"]},"p":{"f":["1"],"c":["1"]},"u":{"M":["u"]},"a0":{"f":["1"],"c":["1"]},"k":{"M":["k"]},"aW":{"j":[]},"aI":{"j":[]},"K":{"j":[]},"aF":{"j":[]},"b2":{"j":[]},"aJ":{"j":[]},"ai":{"j":[]},"b_":{"j":[]},"aH":{"j":[]},"aj":{"dQ":[]}}'))
A.e5(v.typeUniverse,JSON.parse('{"aS":2,"aN":1,"aZ":2,"b0":2}'))
var u=(function rtii(){var t=A.bZ
return{U:t("M<@>"),Q:t("f<@>"),C:t("j"),Z:t("ac"),V:t("c<@>"),Y:t("c<d>"),x:t("l<ab>"),q:t("l<p<d>>"),O:t("l<a_>"),s:t("l<k>"),b:t("l<@>"),t:t("l<d>"),T:t("av"),m:t("ae"),M:t("aw"),f:t("p<p<d>>"),j:t("p<@>"),L:t("p<d>"),a:t("b9<k,@>"),P:t("aD"),K:t("i"),J:t("fd"),N:t("k"),R:t("G"),o:t("R"),p:t("a3<d>"),y:t("J"),i:t("d3"),S:t("d"),W:t("cs<aD>?"),z:t("ae?"),_:t("p<@>?"),X:t("i?"),v:t("k?"),g:t("bk?"),u:t("J?"),I:t("d3?"),w:t("d?"),n:t("u?"),H:t("u"),A:t("~(k,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.p=J.b3.prototype
B.a=J.l.prototype
B.b=J.au.prototype
B.h=J.ad.prototype
B.d=J.X.prototype
B.q=J.af.prototype
B.n=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.i=new A.bu()
B.j=new A.ab(0,"empty")
B.f=new A.ab(1,"x")
B.k=new A.ab(2,"star")
B.u={}
B.c=new A.as(B.u,0,A.bZ("as<d>"))
B.o=new A.F("Nothing obvious yet. Look for a row, column or region that's almost out of room.","",B.c,B.c,null,B.c,B.c)
B.r=new A.bv(null)
B.t=new A.bw(null)
B.l=t([B.j,B.f,B.k],u.x)
B.e=t([],u.t)
B.A=new A.at(0,"easy")
B.v=new A.Q(0,"lastCell")
B.m=new A.Q(1,"confinement")
B.B=new A.at(1,"medium")
B.w=new A.Q(2,"wouldEmptyUnit")
B.x=new A.Q(3,"pairConfinement")
B.C=new A.at(2,"hard")
B.y=new A.Q(4,"setConfinement")
B.z=new A.Q(5,"shortChain")})();(function staticFields(){$.w=A.e([],A.bZ("l<i>"))
$.cB=null
$.cp=null
$.co=null})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"fc","d9",()=>A.d4("_$dart_dartClosure"))
t($,"fb","cl",()=>A.d4("_$dart_dartClosure_dartJSInterop"))
t($,"fo","dk",()=>A.e([new J.b4()],A.bZ("l<aG>")))
t($,"fe","da",()=>A.H(A.bE({
toString:function(){return"$receiver$"}})))
t($,"ff","db",()=>A.H(A.bE({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"fg","dc",()=>A.H(A.bE(null)))
t($,"fh","dd",()=>A.H(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"fk","dg",()=>A.H(A.bE(void 0)))
t($,"fl","dh",()=>A.H(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"fj","df",()=>A.H(A.cE(null)))
t($,"fi","de",()=>A.H(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"fn","dj",()=>A.H(A.cE(void 0)))
t($,"fm","di",()=>A.H(function(){try{(void 0).$method$}catch(s){return s.message}}()))})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}}()
hunkHelpers.setOrUpdateInterceptorsByTag({})
hunkHelpers.setOrUpdateLeafTags({})})()
Function.prototype.$0=function(){return this()}
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$1$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.f4
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()