import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url); globalThis.__ASSETS__ = {"/index.html": "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<title>قيم بيس</title>\n<link href=\"https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">\n</head>\n<body><div id=\"root\"></div><link rel=\"stylesheet\" href=\"/app.css\"><script src=\"/app.js\"></script></body>\n</html>\n", "/app.js": "(()=>{var am=Object.create,Ho=Object.defineProperty,sm=Object.getOwnPropertyDescriptor,im=Object.getOwnPropertyNames,om=Object.getPrototypeOf,cm=Object.prototype.hasOwnProperty,Xn=(i,f)=>()=>{try{return f||i((f={exports:{}}).exports,f),f.exports}catch(y){throw f=0,y}},um=(i,f,y,b)=>{if(f&&typeof f==\"object\"||typeof f==\"function\")for(let u of im(f))!cm.call(i,u)&&u!==y&&Ho(i,u,{get:()=>f[u],enumerable:!(b=sm(f,u))||b.enumerable});return i},Fn=(i,f,y)=>(y=i!=null?am(om(i)):{},um(f||!i||!i.__esModule?Ho(y,\"default\",{value:i,enumerable:!0}):y,i)),dm=Xn(i=>{\"use strict\";function f(B,D){var $=B.length;B.push(D);e:for(;0<$;){var fe=$-1>>>1,we=B[fe];if(0<u(we,D))B[fe]=D,B[$]=we,$=fe;else break e}}function y(B){return B.length===0?null:B[0]}function b(B){if(B.length===0)return null;var D=B[0],$=B.pop();if($!==D){B[0]=$;e:for(var fe=0,we=B.length,hn=we>>>1;fe<hn;){var g=2*(fe+1)-1,M=B[g],A=g+1,H=B[A];if(0>u(M,$))A<we&&0>u(H,M)?(B[fe]=H,B[A]=$,fe=A):(B[fe]=M,B[g]=$,fe=g);else if(A<we&&0>u(H,$))B[fe]=H,B[A]=$,fe=A;else break e}}return D}function u(B,D){var $=B.sortIndex-D.sortIndex;return $!==0?$:B.id-D.id}i.unstable_now=void 0,typeof performance==\"object\"&&typeof performance.now==\"function\"?(C=performance,i.unstable_now=function(){return C.now()}):(m=Date,w=m.now(),i.unstable_now=function(){return m.now()-w});var C,m,w,k=[],E=[],x=1,F=null,L=3,W=!1,G=!1,J=!1,ce=!1,ge=typeof setTimeout==\"function\"?setTimeout:null,le=typeof clearTimeout==\"function\"?clearTimeout:null,ze=typeof setImmediate<\"u\"?setImmediate:null;function K(B){for(var D=y(E);D!==null;){if(D.callback===null)b(E);else if(D.startTime<=B)b(E),D.sortIndex=D.expirationTime,f(k,D);else break;D=y(E)}}function V(B){if(J=!1,K(B),!G)if(y(k)!==null)G=!0,xe||(xe=!0,Qe());else{var D=y(E);D!==null&&Ve(V,D.startTime-B)}}var xe=!1,Oe=-1,ae=5,ne=-1;function I(){return ce?!0:!(i.unstable_now()-ne<ae)}function X(){if(ce=!1,xe){var B=i.unstable_now();ne=B;var D=!0;try{e:{G=!1,J&&(J=!1,le(Oe),Oe=-1),W=!0;var $=L;try{n:{for(K(B),F=y(k);F!==null&&!(F.expirationTime>B&&I());){var fe=F.callback;if(typeof fe==\"function\"){F.callback=null,L=F.priorityLevel;var we=fe(F.expirationTime<=B);if(B=i.unstable_now(),typeof we==\"function\"){F.callback=we,K(B),D=!0;break n}F===y(k)&&b(k),K(B)}else b(k);F=y(k)}if(F!==null)D=!0;else{var hn=y(E);hn!==null&&Ve(V,hn.startTime-B),D=!1}}break e}finally{F=null,L=$,W=!1}D=void 0}}finally{D?Qe():xe=!1}}}var Qe;typeof ze==\"function\"?Qe=function(){ze(X)}:typeof MessageChannel<\"u\"?(Ae=new MessageChannel,nn=Ae.port2,Ae.port1.onmessage=X,Qe=function(){nn.postMessage(null)}):Qe=function(){ge(X,0)};var Ae,nn;function Ve(B,D){Oe=ge(function(){B(i.unstable_now())},D)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(B){B.callback=null},i.unstable_forceFrameRate=function(B){0>B||125<B?console.error(\"forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported\"):ae=0<B?Math.floor(1e3/B):5},i.unstable_getCurrentPriorityLevel=function(){return L},i.unstable_next=function(B){switch(L){case 1:case 2:case 3:var D=3;break;default:D=L}var $=L;L=D;try{return B()}finally{L=$}},i.unstable_requestPaint=function(){ce=!0},i.unstable_runWithPriority=function(B,D){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var $=L;L=B;try{return D()}finally{L=$}},i.unstable_scheduleCallback=function(B,D,$){var fe=i.unstable_now();switch(typeof $==\"object\"&&$!==null?($=$.delay,$=typeof $==\"number\"&&0<$?fe+$:fe):$=fe,B){case 1:var we=-1;break;case 2:we=250;break;case 5:we=1073741823;break;case 4:we=1e4;break;default:we=5e3}return we=$+we,B={id:x++,callback:D,priorityLevel:B,startTime:$,expirationTime:we,sortIndex:-1},$>fe?(B.sortIndex=$,f(E,B),y(k)===null&&B===y(E)&&(J?(le(Oe),Oe=-1):J=!0,Ve(V,$-fe))):(B.sortIndex=we,f(k,B),G||W||(G=!0,xe||(xe=!0,Qe()))),B},i.unstable_shouldYield=I,i.unstable_wrapCallback=function(B){var D=L;return function(){var $=L;L=D;try{return B.apply(this,arguments)}finally{L=$}}}}),fm=Xn((i,f)=>{\"use strict\";f.exports=dm()}),mm=Xn(i=>{\"use strict\";var f=Symbol.for(\"react.transitional.element\"),y=Symbol.for(\"react.portal\"),b=Symbol.for(\"react.fragment\"),u=Symbol.for(\"react.strict_mode\"),C=Symbol.for(\"react.profiler\"),m=Symbol.for(\"react.consumer\"),w=Symbol.for(\"react.context\"),k=Symbol.for(\"react.forward_ref\"),E=Symbol.for(\"react.suspense\"),x=Symbol.for(\"react.memo\"),F=Symbol.for(\"react.lazy\"),L=Symbol.for(\"react.activity\"),W=Symbol.iterator;function G(g){return g===null||typeof g!=\"object\"?null:(g=W&&g[W]||g[\"@@iterator\"],typeof g==\"function\"?g:null)}var J={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ce=Object.assign,ge={};function le(g,M,A){this.props=g,this.context=M,this.refs=ge,this.updater=A||J}le.prototype.isReactComponent={},le.prototype.setState=function(g,M){if(typeof g!=\"object\"&&typeof g!=\"function\"&&g!=null)throw Error(\"takes an object of state variables to update or a function which returns an object of state variables.\");this.updater.enqueueSetState(this,g,M,\"setState\")},le.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,\"forceUpdate\")};function ze(){}ze.prototype=le.prototype;function K(g,M,A){this.props=g,this.context=M,this.refs=ge,this.updater=A||J}var V=K.prototype=new ze;V.constructor=K,ce(V,le.prototype),V.isPureReactComponent=!0;var xe=Array.isArray;function Oe(){}var ae={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function I(g,M,A){var H=A.ref;return{$$typeof:f,type:g,key:M,ref:H!==void 0?H:null,props:A}}function X(g,M){return I(g.type,M,g.props)}function Qe(g){return typeof g==\"object\"&&g!==null&&g.$$typeof===f}function Ae(g){var M={\"=\":\"=0\",\":\":\"=2\"};return\"$\"+g.replace(/[=:]/g,function(A){return M[A]})}var nn=/\\/+/g;function Ve(g,M){return typeof g==\"object\"&&g!==null&&g.key!=null?Ae(\"\"+g.key):M.toString(36)}function B(g){switch(g.status){case\"fulfilled\":return g.value;case\"rejected\":throw g.reason;default:switch(typeof g.status==\"string\"?g.then(Oe,Oe):(g.status=\"pending\",g.then(function(M){g.status===\"pending\"&&(g.status=\"fulfilled\",g.value=M)},function(M){g.status===\"pending\"&&(g.status=\"rejected\",g.reason=M)})),g.status){case\"fulfilled\":return g.value;case\"rejected\":throw g.reason}}throw g}function D(g,M,A,H,ie){var ue=typeof g;(ue===\"undefined\"||ue===\"boolean\")&&(g=null);var re=!1;if(g===null)re=!0;else switch(ue){case\"bigint\":case\"string\":case\"number\":re=!0;break;case\"object\":switch(g.$$typeof){case f:case y:re=!0;break;case F:return re=g._init,D(re(g._payload),M,A,H,ie)}}if(re)return ie=ie(g),re=H===\"\"?\".\"+Ve(g,0):H,xe(ie)?(A=\"\",re!=null&&(A=re.replace(nn,\"$&/\")+\"/\"),D(ie,M,A,\"\",function(z){return z})):ie!=null&&(Qe(ie)&&(ie=X(ie,A+(ie.key==null||g&&g.key===ie.key?\"\":(\"\"+ie.key).replace(nn,\"$&/\")+\"/\")+re)),M.push(ie)),1;re=0;var te=H===\"\"?\".\":H+\":\";if(xe(g))for(var Pe=0;Pe<g.length;Pe++)H=g[Pe],ue=te+Ve(H,Pe),re+=D(H,M,A,ue,ie);else if(Pe=G(g),typeof Pe==\"function\")for(g=Pe.call(g),Pe=0;!(H=g.next()).done;)H=H.value,ue=te+Ve(H,Pe++),re+=D(H,M,A,ue,ie);else if(ue===\"object\"){if(typeof g.then==\"function\")return D(B(g),M,A,H,ie);throw M=String(g),Error(\"Objects are not valid as a React child (found: \"+(M===\"[object Object]\"?\"object with keys {\"+Object.keys(g).join(\", \")+\"}\":M)+\"). If you meant to render a collection of children, use an array instead.\")}return re}function $(g,M,A){if(g==null)return g;var H=[],ie=0;return D(g,H,\"\",\"\",function(ue){return M.call(A,ue,ie++)}),H}function fe(g){if(g._status===-1){var M=g._result;M=M(),M.then(function(A){(g._status===0||g._status===-1)&&(g._status=1,g._result=A)},function(A){(g._status===0||g._status===-1)&&(g._status=2,g._result=A)}),g._status===-1&&(g._status=0,g._result=M)}if(g._status===1)return g._result.default;throw g._result}var we=typeof reportError==\"function\"?reportError:function(g){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var M=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof g==\"object\"&&g!==null&&typeof g.message==\"string\"?String(g.message):String(g),error:g});if(!window.dispatchEvent(M))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",g);return}console.error(g)},hn={map:$,forEach:function(g,M,A){$(g,function(){M.apply(this,arguments)},A)},count:function(g){var M=0;return $(g,function(){M++}),M},toArray:function(g){return $(g,function(M){return M})||[]},only:function(g){if(!Qe(g))throw Error(\"React.Children.only expected to receive a single React element child.\");return g}};i.Activity=L,i.Children=hn,i.Component=le,i.Fragment=b,i.Profiler=C,i.PureComponent=K,i.StrictMode=u,i.Suspense=E,i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ae,i.__COMPILER_RUNTIME={__proto__:null,c:function(g){return ae.H.useMemoCache(g)}},i.cache=function(g){return function(){return g.apply(null,arguments)}},i.cacheSignal=function(){return null},i.cloneElement=function(g,M,A){if(g==null)throw Error(\"The argument must be a React element, but you passed \"+g+\".\");var H=ce({},g.props),ie=g.key;if(M!=null)for(ue in M.key!==void 0&&(ie=\"\"+M.key),M)!ne.call(M,ue)||ue===\"key\"||ue===\"__self\"||ue===\"__source\"||ue===\"ref\"&&M.ref===void 0||(H[ue]=M[ue]);var ue=arguments.length-2;if(ue===1)H.children=A;else if(1<ue){for(var re=Array(ue),te=0;te<ue;te++)re[te]=arguments[te+2];H.children=re}return I(g.type,ie,H)},i.createContext=function(g){return g={$$typeof:w,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null},g.Provider=g,g.Consumer={$$typeof:m,_context:g},g},i.createElement=function(g,M,A){var H,ie={},ue=null;if(M!=null)for(H in M.key!==void 0&&(ue=\"\"+M.key),M)ne.call(M,H)&&H!==\"key\"&&H!==\"__self\"&&H!==\"__source\"&&(ie[H]=M[H]);var re=arguments.length-2;if(re===1)ie.children=A;else if(1<re){for(var te=Array(re),Pe=0;Pe<re;Pe++)te[Pe]=arguments[Pe+2];ie.children=te}if(g&&g.defaultProps)for(H in re=g.defaultProps,re)ie[H]===void 0&&(ie[H]=re[H]);return I(g,ue,ie)},i.createRef=function(){return{current:null}},i.forwardRef=function(g){return{$$typeof:k,render:g}},i.isValidElement=Qe,i.lazy=function(g){return{$$typeof:F,_payload:{_status:-1,_result:g},_init:fe}},i.memo=function(g,M){return{$$typeof:x,type:g,compare:M===void 0?null:M}},i.startTransition=function(g){var M=ae.T,A={};ae.T=A;try{var H=g(),ie=ae.S;ie!==null&&ie(A,H),typeof H==\"object\"&&H!==null&&typeof H.then==\"function\"&&H.then(Oe,we)}catch(ue){we(ue)}finally{M!==null&&A.types!==null&&(M.types=A.types),ae.T=M}},i.unstable_useCacheRefresh=function(){return ae.H.useCacheRefresh()},i.use=function(g){return ae.H.use(g)},i.useActionState=function(g,M,A){return ae.H.useActionState(g,M,A)},i.useCallback=function(g,M){return ae.H.useCallback(g,M)},i.useContext=function(g){return ae.H.useContext(g)},i.useDebugValue=function(){},i.useDeferredValue=function(g,M){return ae.H.useDeferredValue(g,M)},i.useEffect=function(g,M){return ae.H.useEffect(g,M)},i.useEffectEvent=function(g){return ae.H.useEffectEvent(g)},i.useId=function(){return ae.H.useId()},i.useImperativeHandle=function(g,M,A){return ae.H.useImperativeHandle(g,M,A)},i.useInsertionEffect=function(g,M){return ae.H.useInsertionEffect(g,M)},i.useLayoutEffect=function(g,M){return ae.H.useLayoutEffect(g,M)},i.useMemo=function(g,M){return ae.H.useMemo(g,M)},i.useOptimistic=function(g,M){return ae.H.useOptimistic(g,M)},i.useReducer=function(g,M,A){return ae.H.useReducer(g,M,A)},i.useRef=function(g){return ae.H.useRef(g)},i.useState=function(g){return ae.H.useState(g)},i.useSyncExternalStore=function(g,M,A){return ae.H.useSyncExternalStore(g,M,A)},i.useTransition=function(){return ae.H.useTransition()},i.version=\"19.2.8\"}),pt=Xn((i,f)=>{\"use strict\";f.exports=mm()}),pm=Xn(i=>{\"use strict\";var f=pt();function y(E){var x=\"https://react.dev/errors/\"+E;if(1<arguments.length){x+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var F=2;F<arguments.length;F++)x+=\"&args[]=\"+encodeURIComponent(arguments[F])}return\"Minified React error #\"+E+\"; visit \"+x+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function b(){}var u={d:{f:b,r:function(){throw Error(y(522))},D:b,C:b,L:b,m:b,X:b,S:b,M:b},p:0,findDOMNode:null},C=Symbol.for(\"react.portal\");function m(E,x,F){var L=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:C,key:L==null?null:\"\"+L,children:E,containerInfo:x,implementation:F}}var w=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function k(E,x){if(E===\"font\")return\"\";if(typeof x==\"string\")return x===\"use-credentials\"?x:\"\"}i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,i.createPortal=function(E,x){var F=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!x||x.nodeType!==1&&x.nodeType!==9&&x.nodeType!==11)throw Error(y(299));return m(E,x,null,F)},i.flushSync=function(E){var x=w.T,F=u.p;try{if(w.T=null,u.p=2,E)return E()}finally{w.T=x,u.p=F,u.d.f()}},i.preconnect=function(E,x){typeof E==\"string\"&&(x?(x=x.crossOrigin,x=typeof x==\"string\"?x===\"use-credentials\"?x:\"\":void 0):x=null,u.d.C(E,x))},i.prefetchDNS=function(E){typeof E==\"string\"&&u.d.D(E)},i.preinit=function(E,x){if(typeof E==\"string\"&&x&&typeof x.as==\"string\"){var F=x.as,L=k(F,x.crossOrigin),W=typeof x.integrity==\"string\"?x.integrity:void 0,G=typeof x.fetchPriority==\"string\"?x.fetchPriority:void 0;F===\"style\"?u.d.S(E,typeof x.precedence==\"string\"?x.precedence:void 0,{crossOrigin:L,integrity:W,fetchPriority:G}):F===\"script\"&&u.d.X(E,{crossOrigin:L,integrity:W,fetchPriority:G,nonce:typeof x.nonce==\"string\"?x.nonce:void 0})}},i.preinitModule=function(E,x){if(typeof E==\"string\")if(typeof x==\"object\"&&x!==null){if(x.as==null||x.as===\"script\"){var F=k(x.as,x.crossOrigin);u.d.M(E,{crossOrigin:F,integrity:typeof x.integrity==\"string\"?x.integrity:void 0,nonce:typeof x.nonce==\"string\"?x.nonce:void 0})}}else x==null&&u.d.M(E)},i.preload=function(E,x){if(typeof E==\"string\"&&typeof x==\"object\"&&x!==null&&typeof x.as==\"string\"){var F=x.as,L=k(F,x.crossOrigin);u.d.L(E,F,{crossOrigin:L,integrity:typeof x.integrity==\"string\"?x.integrity:void 0,nonce:typeof x.nonce==\"string\"?x.nonce:void 0,type:typeof x.type==\"string\"?x.type:void 0,fetchPriority:typeof x.fetchPriority==\"string\"?x.fetchPriority:void 0,referrerPolicy:typeof x.referrerPolicy==\"string\"?x.referrerPolicy:void 0,imageSrcSet:typeof x.imageSrcSet==\"string\"?x.imageSrcSet:void 0,imageSizes:typeof x.imageSizes==\"string\"?x.imageSizes:void 0,media:typeof x.media==\"string\"?x.media:void 0})}},i.preloadModule=function(E,x){if(typeof E==\"string\")if(x){var F=k(x.as,x.crossOrigin);u.d.m(E,{as:typeof x.as==\"string\"&&x.as!==\"script\"?x.as:void 0,crossOrigin:F,integrity:typeof x.integrity==\"string\"?x.integrity:void 0})}else u.d.m(E)},i.requestFormReset=function(E){u.d.r(E)},i.unstable_batchedUpdates=function(E,x){return E(x)},i.useFormState=function(E,x,F){return w.H.useFormState(E,x,F)},i.useFormStatus=function(){return w.H.useHostTransitionStatus()},i.version=\"19.2.8\"}),hm=Xn((i,f)=>{\"use strict\";function y(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y)}catch(b){console.error(b)}}y(),f.exports=pm()}),gm=Xn(i=>{\"use strict\";var f=fm(),y=pt(),b=hm();function u(e){var n=\"https://react.dev/errors/\"+e;if(1<arguments.length){n+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)n+=\"&args[]=\"+encodeURIComponent(arguments[r])}return\"Minified React error #\"+e+\"; visit \"+n+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function C(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){var n=e,r=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(r=n.return),e=n.return;while(e)}return n.tag===3?r:null}function w(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function k(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function E(e){if(m(e)!==e)throw Error(u(188))}function x(e){var n=e.alternate;if(!n){if(n=m(e),n===null)throw Error(u(188));return n!==e?null:e}for(var r=e,t=n;;){var l=r.return;if(l===null)break;var a=l.alternate;if(a===null){if(t=l.return,t!==null){r=t;continue}break}if(l.child===a.child){for(a=l.child;a;){if(a===r)return E(l),e;if(a===t)return E(l),n;a=a.sibling}throw Error(u(188))}if(r.return!==t.return)r=l,t=a;else{for(var s=!1,o=l.child;o;){if(o===r){s=!0,r=l,t=a;break}if(o===t){s=!0,t=l,r=a;break}o=o.sibling}if(!s){for(o=a.child;o;){if(o===r){s=!0,r=a,t=l;break}if(o===t){s=!0,t=a,r=l;break}o=o.sibling}if(!s)throw Error(u(189))}}if(r.alternate!==t)throw Error(u(190))}if(r.tag!==3)throw Error(u(188));return r.stateNode.current===r?e:n}function F(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=F(e),n!==null)return n;e=e.sibling}return null}var L=Object.assign,W=Symbol.for(\"react.element\"),G=Symbol.for(\"react.transitional.element\"),J=Symbol.for(\"react.portal\"),ce=Symbol.for(\"react.fragment\"),ge=Symbol.for(\"react.strict_mode\"),le=Symbol.for(\"react.profiler\"),ze=Symbol.for(\"react.consumer\"),K=Symbol.for(\"react.context\"),V=Symbol.for(\"react.forward_ref\"),xe=Symbol.for(\"react.suspense\"),Oe=Symbol.for(\"react.suspense_list\"),ae=Symbol.for(\"react.memo\"),ne=Symbol.for(\"react.lazy\"),I=Symbol.for(\"react.activity\"),X=Symbol.for(\"react.memo_cache_sentinel\"),Qe=Symbol.iterator;function Ae(e){return e===null||typeof e!=\"object\"?null:(e=Qe&&e[Qe]||e[\"@@iterator\"],typeof e==\"function\"?e:null)}var nn=Symbol.for(\"react.client.reference\");function Ve(e){if(e==null)return null;if(typeof e==\"function\")return e.$$typeof===nn?null:e.displayName||e.name||null;if(typeof e==\"string\")return e;switch(e){case ce:return\"Fragment\";case le:return\"Profiler\";case ge:return\"StrictMode\";case xe:return\"Suspense\";case Oe:return\"SuspenseList\";case I:return\"Activity\"}if(typeof e==\"object\")switch(e.$$typeof){case J:return\"Portal\";case K:return e.displayName||\"Context\";case ze:return(e._context.displayName||\"Context\")+\".Consumer\";case V:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||\"\",e=e!==\"\"?\"ForwardRef(\"+e+\")\":\"ForwardRef\"),e;case ae:return n=e.displayName||null,n!==null?n:Ve(e.type)||\"Memo\";case ne:n=e._payload,e=e._init;try{return Ve(e(n))}catch{}}return null}var B=Array.isArray,D=y.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$=b.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,fe={pending:!1,data:null,method:null,action:null},we=[],hn=-1;function g(e){return{current:e}}function M(e){0>hn||(e.current=we[hn],we[hn]=null,hn--)}function A(e,n){hn++,we[hn]=e.current,e.current=n}var H=g(null),ie=g(null),ue=g(null),re=g(null);function te(e,n){switch(A(ue,n),A(ie,e),A(H,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?zf(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=zf(n),e=Pf(n,e);else switch(e){case\"svg\":e=1;break;case\"math\":e=2;break;default:e=0}}M(H),A(H,e)}function Pe(){M(H),M(ie),M(ue)}function z(e){e.memoizedState!==null&&A(re,e);var n=H.current,r=Pf(n,e.type);n!==r&&(A(ie,e),A(H,r))}function U(e){ie.current===e&&(M(H),M(ie)),re.current===e&&(M(re),ql._currentValue=fe)}var ee,ke;function qe(e){if(ee===void 0)try{throw Error()}catch(r){var n=r.stack.trim().match(/\\n( *(at )?)/);ee=n&&n[1]||\"\",ke=-1<r.stack.indexOf(`\n    at`)?\" (<anonymous>)\":-1<r.stack.indexOf(\"@\")?\"@unknown:0:0\":\"\"}return`\n`+ee+e+ke}var Ce=!1;function gn(e,n){if(!e||Ce)return\"\";Ce=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var t={DetermineComponentFrameRoot:function(){try{if(n){var O=function(){throw Error()};if(Object.defineProperty(O.prototype,\"props\",{set:function(){throw Error()}}),typeof Reflect==\"object\"&&Reflect.construct){try{Reflect.construct(O,[])}catch(P){var N=P}Reflect.construct(e,[],O)}else{try{O.call()}catch(P){N=P}e.call(O.prototype)}}else{try{throw Error()}catch(P){N=P}(O=e())&&typeof O.catch==\"function\"&&O.catch(function(){})}}catch(P){if(P&&N&&typeof P.stack==\"string\")return[P.stack,N.stack]}return[null,null]}};t.DetermineComponentFrameRoot.displayName=\"DetermineComponentFrameRoot\";var l=Object.getOwnPropertyDescriptor(t.DetermineComponentFrameRoot,\"name\");l&&l.configurable&&Object.defineProperty(t.DetermineComponentFrameRoot,\"name\",{value:\"DetermineComponentFrameRoot\"});var a=t.DetermineComponentFrameRoot(),s=a[0],o=a[1];if(s&&o){var p=s.split(`\n`),j=o.split(`\n`);for(l=t=0;t<p.length&&!p[t].includes(\"DetermineComponentFrameRoot\");)t++;for(;l<j.length&&!j[l].includes(\"DetermineComponentFrameRoot\");)l++;if(t===p.length||l===j.length)for(t=p.length-1,l=j.length-1;1<=t&&0<=l&&p[t]!==j[l];)l--;for(;1<=t&&0<=l;t--,l--)if(p[t]!==j[l]){if(t!==1||l!==1)do if(t--,l--,0>l||p[t]!==j[l]){var _=`\n`+p[t].replace(\" at new \",\" at \");return e.displayName&&_.includes(\"<anonymous>\")&&(_=_.replace(\"<anonymous>\",e.displayName)),_}while(1<=t&&0<=l);break}}}finally{Ce=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:\"\")?qe(r):\"\"}function Jl(e,n){switch(e.tag){case 26:case 27:case 5:return qe(e.type);case 16:return qe(\"Lazy\");case 13:return e.child!==n&&n!==null?qe(\"Suspense Fallback\"):qe(\"Suspense\");case 19:return qe(\"SuspenseList\");case 0:case 15:return gn(e.type,!1);case 11:return gn(e.type.render,!1);case 1:return gn(e.type,!0);case 31:return qe(\"Activity\");default:return\"\"}}function kr(e){try{var n=\"\",r=null;do n+=Jl(e,r),r=e,e=e.return;while(e);return n}catch(t){return`\nError generating stack: `+t.message+`\n`+t.stack}}var al=Object.prototype.hasOwnProperty,Ps=f.unstable_scheduleCallback,Ls=f.unstable_cancelCallback,wp=f.unstable_shouldYield,Sp=f.unstable_requestPaint,Nn=f.unstable_now,jp=f.unstable_getCurrentPriorityLevel,lc=f.unstable_ImmediatePriority,ac=f.unstable_UserBlockingPriority,Zl=f.unstable_NormalPriority,Np=f.unstable_LowPriority,sc=f.unstable_IdlePriority,Cp=f.log,Ep=f.unstable_setDisableYieldValue,sl=null,Cn=null;function wr(e){if(typeof Cp==\"function\"&&Ep(e),Cn&&typeof Cn.setStrictMode==\"function\")try{Cn.setStrictMode(sl,e)}catch{}}var En=Math.clz32?Math.clz32:Lp,zp=Math.log,Pp=Math.LN2;function Lp(e){return e>>>=0,e===0?32:31-(zp(e)/Pp|0)|0}var ea=256,na=262144,ra=4194304;function Gr(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ta(e,n,r){var t=e.pendingLanes;if(t===0)return 0;var l=0,a=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var o=t&134217727;return o!==0?(t=o&~a,t!==0?l=Gr(t):(s&=o,s!==0?l=Gr(s):r||(r=o&~e,r!==0&&(l=Gr(r))))):(o=t&~a,o!==0?l=Gr(o):s!==0?l=Gr(s):r||(r=t&~e,r!==0&&(l=Gr(r)))),l===0?0:n!==0&&n!==l&&(n&a)===0&&(a=l&-l,r=n&-n,a>=r||a===32&&(r&4194048)!==0)?n:l}function il(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function _p(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ic(){var e=ra;return ra<<=1,(ra&62914560)===0&&(ra=4194304),e}function _s(e){for(var n=[],r=0;31>r;r++)n.push(e);return n}function ol(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Tp(e,n,r,t,l,a){var s=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var o=e.entanglements,p=e.expirationTimes,j=e.hiddenUpdates;for(r=s&~r;0<r;){var _=31-En(r),O=1<<_;o[_]=0,p[_]=-1;var N=j[_];if(N!==null)for(j[_]=null,_=0;_<N.length;_++){var P=N[_];P!==null&&(P.lane&=-536870913)}r&=~O}t!==0&&oc(e,t,0),a!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=a&~(s&~n))}function oc(e,n,r){e.pendingLanes|=n,e.suspendedLanes&=~n;var t=31-En(n);e.entangledLanes|=n,e.entanglements[t]=e.entanglements[t]|1073741824|r&261930}function cc(e,n){var r=e.entangledLanes|=n;for(e=e.entanglements;r;){var t=31-En(r),l=1<<t;l&n|e[t]&n&&(e[t]|=n),r&=~l}}function uc(e,n){var r=n&-n;return r=(r&42)!==0?1:Ts(r),(r&(e.suspendedLanes|n))!==0?0:r}function Ts(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Os(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function dc(){var e=$.p;return e!==0?e:(e=window.event,e===void 0?32:Jf(e.type))}function fc(e,n){var r=$.p;try{return $.p=e,n()}finally{$.p=r}}var Sr=Math.random().toString(36).slice(2),sn=\"__reactFiber$\"+Sr,yn=\"__reactProps$\"+Sr,yt=\"__reactContainer$\"+Sr,Ms=\"__reactEvents$\"+Sr,Op=\"__reactListeners$\"+Sr,Mp=\"__reactHandles$\"+Sr,mc=\"__reactResources$\"+Sr,cl=\"__reactMarker$\"+Sr;function Fs(e){delete e[sn],delete e[yn],delete e[Ms],delete e[Op],delete e[Mp]}function vt(e){var n=e[sn];if(n)return n;for(var r=e.parentNode;r;){if(n=r[yt]||r[sn]){if(r=n.alternate,n.child!==null||r!==null&&r.child!==null)for(e=Rf(e);e!==null;){if(r=e[sn])return r;e=Rf(e)}return n}e=r,r=e.parentNode}return null}function xt(e){if(e=e[sn]||e[yt]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ul(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(u(33))}function kt(e){var n=e[mc];return n||(n=e[mc]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ln(e){e[cl]=!0}var pc=new Set,hc={};function Xr(e,n){wt(e,n),wt(e+\"Capture\",n)}function wt(e,n){for(hc[e]=n,e=0;e<n.length;e++)pc.add(n[e])}var Fp=RegExp(\"^[:A-Z_a-z\\xC0-\\xD6\\xD8-\\xF6\\xF8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\xC0-\\xD6\\xD8-\\xF6\\xF8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\\\-.0-9\\xB7\\u0300-\\u036F\\u203F-\\u2040]*$\"),gc={},bc={};function Rp(e){return al.call(bc,e)?!0:al.call(gc,e)?!1:Fp.test(e)?bc[e]=!0:(gc[e]=!0,!1)}function la(e,n,r){if(Rp(n))if(r===null)e.removeAttribute(n);else{switch(typeof r){case\"undefined\":case\"function\":case\"symbol\":e.removeAttribute(n);return;case\"boolean\":var t=n.toLowerCase().slice(0,5);if(t!==\"data-\"&&t!==\"aria-\"){e.removeAttribute(n);return}}e.setAttribute(n,\"\"+r)}}function aa(e,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":e.removeAttribute(n);return}e.setAttribute(n,\"\"+r)}}function tr(e,n,r,t){if(t===null)e.removeAttribute(r);else{switch(typeof t){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":e.removeAttribute(r);return}e.setAttributeNS(n,r,\"\"+t)}}function An(e){switch(typeof e){case\"bigint\":case\"boolean\":case\"number\":case\"string\":case\"undefined\":return e;case\"object\":return e;default:return\"\"}}function yc(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()===\"input\"&&(n===\"checkbox\"||n===\"radio\")}function Dp(e,n,r){var t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof t<\"u\"&&typeof t.get==\"function\"&&typeof t.set==\"function\"){var l=t.get,a=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(s){r=\"\"+s,a.call(this,s)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(s){r=\"\"+s},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Rs(e){if(!e._valueTracker){var n=yc(e)?\"checked\":\"value\";e._valueTracker=Dp(e,n,\"\"+e[n])}}function vc(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var r=n.getValue(),t=\"\";return e&&(t=yc(e)?e.checked?\"true\":\"false\":e.value),e=t,e!==r?(n.setValue(e),!0):!1}function sa(e){if(e=e||(typeof document<\"u\"?document:void 0),typeof e>\"u\")return null;try{return e.activeElement||e.body}catch{return e.body}}var Ap=/[\\n\"\\\\]/g;function Qn(e){return e.replace(Ap,function(n){return\"\\\\\"+n.charCodeAt(0).toString(16)+\" \"})}function Ds(e,n,r,t,l,a,s,o){e.name=\"\",s!=null&&typeof s!=\"function\"&&typeof s!=\"symbol\"&&typeof s!=\"boolean\"?e.type=s:e.removeAttribute(\"type\"),n!=null?s===\"number\"?(n===0&&e.value===\"\"||e.value!=n)&&(e.value=\"\"+An(n)):e.value!==\"\"+An(n)&&(e.value=\"\"+An(n)):s!==\"submit\"&&s!==\"reset\"||e.removeAttribute(\"value\"),n!=null?As(e,s,An(n)):r!=null?As(e,s,An(r)):t!=null&&e.removeAttribute(\"value\"),l==null&&a!=null&&(e.defaultChecked=!!a),l!=null&&(e.checked=l&&typeof l!=\"function\"&&typeof l!=\"symbol\"),o!=null&&typeof o!=\"function\"&&typeof o!=\"symbol\"&&typeof o!=\"boolean\"?e.name=\"\"+An(o):e.removeAttribute(\"name\")}function xc(e,n,r,t,l,a,s,o){if(a!=null&&typeof a!=\"function\"&&typeof a!=\"symbol\"&&typeof a!=\"boolean\"&&(e.type=a),n!=null||r!=null){if(!(a!==\"submit\"&&a!==\"reset\"||n!=null)){Rs(e);return}r=r!=null?\"\"+An(r):\"\",n=n!=null?\"\"+An(n):r,o||n===e.value||(e.value=n),e.defaultValue=n}t=t??l,t=typeof t!=\"function\"&&typeof t!=\"symbol\"&&!!t,e.checked=o?e.checked:!!t,e.defaultChecked=!!t,s!=null&&typeof s!=\"function\"&&typeof s!=\"symbol\"&&typeof s!=\"boolean\"&&(e.name=s),Rs(e)}function As(e,n,r){n===\"number\"&&sa(e.ownerDocument)===e||e.defaultValue===\"\"+r||(e.defaultValue=\"\"+r)}function St(e,n,r,t){if(e=e.options,n){n={};for(var l=0;l<r.length;l++)n[\"$\"+r[l]]=!0;for(r=0;r<e.length;r++)l=n.hasOwnProperty(\"$\"+e[r].value),e[r].selected!==l&&(e[r].selected=l),l&&t&&(e[r].defaultSelected=!0)}else{for(r=\"\"+An(r),n=null,l=0;l<e.length;l++){if(e[l].value===r){e[l].selected=!0,t&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function kc(e,n,r){if(n!=null&&(n=\"\"+An(n),n!==e.value&&(e.value=n),r==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=r!=null?\"\"+An(r):\"\"}function wc(e,n,r,t){if(n==null){if(t!=null){if(r!=null)throw Error(u(92));if(B(t)){if(1<t.length)throw Error(u(93));t=t[0]}r=t}r==null&&(r=\"\"),n=r}r=An(n),e.defaultValue=r,t=e.textContent,t===r&&t!==\"\"&&t!==null&&(e.value=t),Rs(e)}function jt(e,n){if(n){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=n;return}}e.textContent=n}var Ip=new Set(\"animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp\".split(\" \"));function Sc(e,n,r){var t=n.indexOf(\"--\")===0;r==null||typeof r==\"boolean\"||r===\"\"?t?e.setProperty(n,\"\"):n===\"float\"?e.cssFloat=\"\":e[n]=\"\":t?e.setProperty(n,r):typeof r!=\"number\"||r===0||Ip.has(n)?n===\"float\"?e.cssFloat=r:e[n]=(\"\"+r).trim():e[n]=r+\"px\"}function jc(e,n,r){if(n!=null&&typeof n!=\"object\")throw Error(u(62));if(e=e.style,r!=null){for(var t in r)!r.hasOwnProperty(t)||n!=null&&n.hasOwnProperty(t)||(t.indexOf(\"--\")===0?e.setProperty(t,\"\"):t===\"float\"?e.cssFloat=\"\":e[t]=\"\");for(var l in n)t=n[l],n.hasOwnProperty(l)&&r[l]!==t&&Sc(e,l,t)}else for(var a in n)n.hasOwnProperty(a)&&Sc(e,a,n[a])}function Is(e){if(e.indexOf(\"-\")===-1)return!1;switch(e){case\"annotation-xml\":case\"color-profile\":case\"font-face\":case\"font-face-src\":case\"font-face-uri\":case\"font-face-format\":case\"font-face-name\":case\"missing-glyph\":return!1;default:return!0}}var $p=new Map([[\"acceptCharset\",\"accept-charset\"],[\"htmlFor\",\"for\"],[\"httpEquiv\",\"http-equiv\"],[\"crossOrigin\",\"crossorigin\"],[\"accentHeight\",\"accent-height\"],[\"alignmentBaseline\",\"alignment-baseline\"],[\"arabicForm\",\"arabic-form\"],[\"baselineShift\",\"baseline-shift\"],[\"capHeight\",\"cap-height\"],[\"clipPath\",\"clip-path\"],[\"clipRule\",\"clip-rule\"],[\"colorInterpolation\",\"color-interpolation\"],[\"colorInterpolationFilters\",\"color-interpolation-filters\"],[\"colorProfile\",\"color-profile\"],[\"colorRendering\",\"color-rendering\"],[\"dominantBaseline\",\"dominant-baseline\"],[\"enableBackground\",\"enable-background\"],[\"fillOpacity\",\"fill-opacity\"],[\"fillRule\",\"fill-rule\"],[\"floodColor\",\"flood-color\"],[\"floodOpacity\",\"flood-opacity\"],[\"fontFamily\",\"font-family\"],[\"fontSize\",\"font-size\"],[\"fontSizeAdjust\",\"font-size-adjust\"],[\"fontStretch\",\"font-stretch\"],[\"fontStyle\",\"font-style\"],[\"fontVariant\",\"font-variant\"],[\"fontWeight\",\"font-weight\"],[\"glyphName\",\"glyph-name\"],[\"glyphOrientationHorizontal\",\"glyph-orientation-horizontal\"],[\"glyphOrientationVertical\",\"glyph-orientation-vertical\"],[\"horizAdvX\",\"horiz-adv-x\"],[\"horizOriginX\",\"horiz-origin-x\"],[\"imageRendering\",\"image-rendering\"],[\"letterSpacing\",\"letter-spacing\"],[\"lightingColor\",\"lighting-color\"],[\"markerEnd\",\"marker-end\"],[\"markerMid\",\"marker-mid\"],[\"markerStart\",\"marker-start\"],[\"overlinePosition\",\"overline-position\"],[\"overlineThickness\",\"overline-thickness\"],[\"paintOrder\",\"paint-order\"],[\"panose-1\",\"panose-1\"],[\"pointerEvents\",\"pointer-events\"],[\"renderingIntent\",\"rendering-intent\"],[\"shapeRendering\",\"shape-rendering\"],[\"stopColor\",\"stop-color\"],[\"stopOpacity\",\"stop-opacity\"],[\"strikethroughPosition\",\"strikethrough-position\"],[\"strikethroughThickness\",\"strikethrough-thickness\"],[\"strokeDasharray\",\"stroke-dasharray\"],[\"strokeDashoffset\",\"stroke-dashoffset\"],[\"strokeLinecap\",\"stroke-linecap\"],[\"strokeLinejoin\",\"stroke-linejoin\"],[\"strokeMiterlimit\",\"stroke-miterlimit\"],[\"strokeOpacity\",\"stroke-opacity\"],[\"strokeWidth\",\"stroke-width\"],[\"textAnchor\",\"text-anchor\"],[\"textDecoration\",\"text-decoration\"],[\"textRendering\",\"text-rendering\"],[\"transformOrigin\",\"transform-origin\"],[\"underlinePosition\",\"underline-position\"],[\"underlineThickness\",\"underline-thickness\"],[\"unicodeBidi\",\"unicode-bidi\"],[\"unicodeRange\",\"unicode-range\"],[\"unitsPerEm\",\"units-per-em\"],[\"vAlphabetic\",\"v-alphabetic\"],[\"vHanging\",\"v-hanging\"],[\"vIdeographic\",\"v-ideographic\"],[\"vMathematical\",\"v-mathematical\"],[\"vectorEffect\",\"vector-effect\"],[\"vertAdvY\",\"vert-adv-y\"],[\"vertOriginX\",\"vert-origin-x\"],[\"vertOriginY\",\"vert-origin-y\"],[\"wordSpacing\",\"word-spacing\"],[\"writingMode\",\"writing-mode\"],[\"xmlnsXlink\",\"xmlns:xlink\"],[\"xHeight\",\"x-height\"]]),Bp=/^[\u0000-\u001f ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;function ia(e){return Bp.test(\"\"+e)?\"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')\":e}function lr(){}var $s=null;function Bs(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Nt=null,Ct=null;function Nc(e){var n=xt(e);if(n&&(e=n.stateNode)){var r=e[yn]||null;e:switch(e=n.stateNode,n.type){case\"input\":if(Ds(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),n=r.name,r.type===\"radio\"&&n!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name=\"'+Qn(\"\"+n)+'\"][type=\"radio\"]'),n=0;n<r.length;n++){var t=r[n];if(t!==e&&t.form===e.form){var l=t[yn]||null;if(!l)throw Error(u(90));Ds(t,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<r.length;n++)t=r[n],t.form===e.form&&vc(t)}break e;case\"textarea\":kc(e,r.value,r.defaultValue);break e;case\"select\":n=r.value,n!=null&&St(e,!!r.multiple,n,!1)}}}var Hs=!1;function Cc(e,n,r){if(Hs)return e(n,r);Hs=!0;try{var t=e(n);return t}finally{if(Hs=!1,(Nt!==null||Ct!==null)&&(Ya(),Nt&&(n=Nt,e=Ct,Ct=Nt=null,Nc(n),e)))for(n=0;n<e.length;n++)Nc(e[n])}}function dl(e,n){var r=e.stateNode;if(r===null)return null;var t=r[yn]||null;if(t===null)return null;r=t[n];e:switch(n){case\"onClick\":case\"onClickCapture\":case\"onDoubleClick\":case\"onDoubleClickCapture\":case\"onMouseDown\":case\"onMouseDownCapture\":case\"onMouseMove\":case\"onMouseMoveCapture\":case\"onMouseUp\":case\"onMouseUpCapture\":case\"onMouseEnter\":(t=!t.disabled)||(e=e.type,t=!(e===\"button\"||e===\"input\"||e===\"select\"||e===\"textarea\")),e=!t;break e;default:e=!1}if(e)return null;if(r&&typeof r!=\"function\")throw Error(u(231,n,typeof r));return r}var ar=!(typeof window>\"u\"||typeof window.document>\"u\"||typeof window.document.createElement>\"u\"),Vs=!1;if(ar)try{Et={},Object.defineProperty(Et,\"passive\",{get:function(){Vs=!0}}),window.addEventListener(\"test\",Et,Et),window.removeEventListener(\"test\",Et,Et)}catch{Vs=!1}var Et,jr=null,Us=null,oa=null;function Ec(){if(oa)return oa;var e,n=Us,r=n.length,t,l=\"value\"in jr?jr.value:jr.textContent,a=l.length;for(e=0;e<r&&n[e]===l[e];e++);var s=r-e;for(t=1;t<=s&&n[r-t]===l[a-t];t++);return oa=l.slice(e,1<t?1-t:void 0)}function ca(e){var n=e.keyCode;return\"charCode\"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ua(){return!0}function zc(){return!1}function vn(e){function n(r,t,l,a,s){this._reactName=r,this._targetInst=l,this.type=t,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(r=e[o],this[o]=r?r(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?ua:zc,this.isPropagationStopped=zc,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!=\"unknown\"&&(r.returnValue=!1),this.isDefaultPrevented=ua)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!=\"unknown\"&&(r.cancelBubble=!0),this.isPropagationStopped=ua)},persist:function(){},isPersistent:ua}),n}var Jr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},da=vn(Jr),fl=L({},Jr,{view:0,detail:0}),Hp=vn(fl),Ws,Qs,ml,fa=L({},fl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ks,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return\"movementX\"in e?e.movementX:(e!==ml&&(ml&&e.type===\"mousemove\"?(Ws=e.screenX-ml.screenX,Qs=e.screenY-ml.screenY):Qs=Ws=0,ml=e),Ws)},movementY:function(e){return\"movementY\"in e?e.movementY:Qs}}),Pc=vn(fa),Vp=L({},fa,{dataTransfer:0}),Up=vn(Vp),Wp=L({},fl,{relatedTarget:0}),qs=vn(Wp),Qp=L({},Jr,{animationName:0,elapsedTime:0,pseudoElement:0}),qp=vn(Qp),Kp=L({},Jr,{clipboardData:function(e){return\"clipboardData\"in e?e.clipboardData:window.clipboardData}}),Yp=vn(Kp),Gp=L({},Jr,{data:0}),Lc=vn(Gp),Xp={Esc:\"Escape\",Spacebar:\" \",Left:\"ArrowLeft\",Up:\"ArrowUp\",Right:\"ArrowRight\",Down:\"ArrowDown\",Del:\"Delete\",Win:\"OS\",Menu:\"ContextMenu\",Apps:\"ContextMenu\",Scroll:\"ScrollLock\",MozPrintableKey:\"Unidentified\"},Jp={8:\"Backspace\",9:\"Tab\",12:\"Clear\",13:\"Enter\",16:\"Shift\",17:\"Control\",18:\"Alt\",19:\"Pause\",20:\"CapsLock\",27:\"Escape\",32:\" \",33:\"PageUp\",34:\"PageDown\",35:\"End\",36:\"Home\",37:\"ArrowLeft\",38:\"ArrowUp\",39:\"ArrowRight\",40:\"ArrowDown\",45:\"Insert\",46:\"Delete\",112:\"F1\",113:\"F2\",114:\"F3\",115:\"F4\",116:\"F5\",117:\"F6\",118:\"F7\",119:\"F8\",120:\"F9\",121:\"F10\",122:\"F11\",123:\"F12\",144:\"NumLock\",145:\"ScrollLock\",224:\"Meta\"},Zp={Alt:\"altKey\",Control:\"ctrlKey\",Meta:\"metaKey\",Shift:\"shiftKey\"};function e0(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Zp[e])?!!n[e]:!1}function Ks(){return e0}var n0=L({},fl,{key:function(e){if(e.key){var n=Xp[e.key]||e.key;if(n!==\"Unidentified\")return n}return e.type===\"keypress\"?(e=ca(e),e===13?\"Enter\":String.fromCharCode(e)):e.type===\"keydown\"||e.type===\"keyup\"?Jp[e.keyCode]||\"Unidentified\":\"\"},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ks,charCode:function(e){return e.type===\"keypress\"?ca(e):0},keyCode:function(e){return e.type===\"keydown\"||e.type===\"keyup\"?e.keyCode:0},which:function(e){return e.type===\"keypress\"?ca(e):e.type===\"keydown\"||e.type===\"keyup\"?e.keyCode:0}}),r0=vn(n0),t0=L({},fa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_c=vn(t0),l0=L({},fl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ks}),a0=vn(l0),s0=L({},Jr,{propertyName:0,elapsedTime:0,pseudoElement:0}),i0=vn(s0),o0=L({},fa,{deltaX:function(e){return\"deltaX\"in e?e.deltaX:\"wheelDeltaX\"in e?-e.wheelDeltaX:0},deltaY:function(e){return\"deltaY\"in e?e.deltaY:\"wheelDeltaY\"in e?-e.wheelDeltaY:\"wheelDelta\"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),c0=vn(o0),u0=L({},Jr,{newState:0,oldState:0}),d0=vn(u0),f0=[9,13,27,32],Ys=ar&&\"CompositionEvent\"in window,pl=null;ar&&\"documentMode\"in document&&(pl=document.documentMode);var m0=ar&&\"TextEvent\"in window&&!pl,Tc=ar&&(!Ys||pl&&8<pl&&11>=pl),Oc=\" \",Mc=!1;function Fc(e,n){switch(e){case\"keyup\":return f0.indexOf(n.keyCode)!==-1;case\"keydown\":return n.keyCode!==229;case\"keypress\":case\"mousedown\":case\"focusout\":return!0;default:return!1}}function Rc(e){return e=e.detail,typeof e==\"object\"&&\"data\"in e?e.data:null}var zt=!1;function p0(e,n){switch(e){case\"compositionend\":return Rc(n);case\"keypress\":return n.which!==32?null:(Mc=!0,Oc);case\"textInput\":return e=n.data,e===Oc&&Mc?null:e;default:return null}}function h0(e,n){if(zt)return e===\"compositionend\"||!Ys&&Fc(e,n)?(e=Ec(),oa=Us=jr=null,zt=!1,e):null;switch(e){case\"paste\":return null;case\"keypress\":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case\"compositionend\":return Tc&&n.locale!==\"ko\"?null:n.data;default:return null}}var g0={color:!0,date:!0,datetime:!0,\"datetime-local\":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n===\"input\"?!!g0[e.type]:n===\"textarea\"}function Ac(e,n,r,t){Nt?Ct?Ct.push(t):Ct=[t]:Nt=t,n=ls(n,\"onChange\"),0<n.length&&(r=new da(\"onChange\",\"change\",null,r,t),e.push({event:r,listeners:n}))}var hl=null,gl=null;function b0(e){wf(e,0)}function ma(e){var n=ul(e);if(vc(n))return e}function Ic(e,n){if(e===\"change\")return n}var $c=!1;ar&&(ar?(pa=\"oninput\"in document,pa||(Xs=document.createElement(\"div\"),Xs.setAttribute(\"oninput\",\"return;\"),pa=typeof Xs.oninput==\"function\"),Gs=pa):Gs=!1,$c=Gs&&(!document.documentMode||9<document.documentMode));var Gs,pa,Xs;function Bc(){hl&&(hl.detachEvent(\"onpropertychange\",Hc),gl=hl=null)}function Hc(e){if(e.propertyName===\"value\"&&ma(gl)){var n=[];Ac(n,gl,e,Bs(e)),Cc(b0,n)}}function y0(e,n,r){e===\"focusin\"?(Bc(),hl=n,gl=r,hl.attachEvent(\"onpropertychange\",Hc)):e===\"focusout\"&&Bc()}function v0(e){if(e===\"selectionchange\"||e===\"keyup\"||e===\"keydown\")return ma(gl)}function x0(e,n){if(e===\"click\")return ma(n)}function k0(e,n){if(e===\"input\"||e===\"change\")return ma(n)}function w0(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var zn=typeof Object.is==\"function\"?Object.is:w0;function bl(e,n){if(zn(e,n))return!0;if(typeof e!=\"object\"||e===null||typeof n!=\"object\"||n===null)return!1;var r=Object.keys(e),t=Object.keys(n);if(r.length!==t.length)return!1;for(t=0;t<r.length;t++){var l=r[t];if(!al.call(n,l)||!zn(e[l],n[l]))return!1}return!0}function Vc(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Uc(e,n){var r=Vc(e);e=0;for(var t;r;){if(r.nodeType===3){if(t=e+r.textContent.length,e<=n&&t>=n)return{node:r,offset:n-e};e=t}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Vc(r)}}function Wc(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Wc(e,n.parentNode):\"contains\"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Qc(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=sa(e.document);n instanceof e.HTMLIFrameElement;){try{var r=typeof n.contentWindow.location.href==\"string\"}catch{r=!1}if(r)e=n.contentWindow;else break;n=sa(e.document)}return n}function Js(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n===\"input\"&&(e.type===\"text\"||e.type===\"search\"||e.type===\"tel\"||e.type===\"url\"||e.type===\"password\")||n===\"textarea\"||e.contentEditable===\"true\")}var S0=ar&&\"documentMode\"in document&&11>=document.documentMode,Pt=null,Zs=null,yl=null,ei=!1;function qc(e,n,r){var t=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;ei||Pt==null||Pt!==sa(t)||(t=Pt,\"selectionStart\"in t&&Js(t)?t={start:t.selectionStart,end:t.selectionEnd}:(t=(t.ownerDocument&&t.ownerDocument.defaultView||window).getSelection(),t={anchorNode:t.anchorNode,anchorOffset:t.anchorOffset,focusNode:t.focusNode,focusOffset:t.focusOffset}),yl&&bl(yl,t)||(yl=t,t=ls(Zs,\"onSelect\"),0<t.length&&(n=new da(\"onSelect\",\"select\",null,n,r),e.push({event:n,listeners:t}),n.target=Pt)))}function Zr(e,n){var r={};return r[e.toLowerCase()]=n.toLowerCase(),r[\"Webkit\"+e]=\"webkit\"+n,r[\"Moz\"+e]=\"moz\"+n,r}var Lt={animationend:Zr(\"Animation\",\"AnimationEnd\"),animationiteration:Zr(\"Animation\",\"AnimationIteration\"),animationstart:Zr(\"Animation\",\"AnimationStart\"),transitionrun:Zr(\"Transition\",\"TransitionRun\"),transitionstart:Zr(\"Transition\",\"TransitionStart\"),transitioncancel:Zr(\"Transition\",\"TransitionCancel\"),transitionend:Zr(\"Transition\",\"TransitionEnd\")},ni={},Kc={};ar&&(Kc=document.createElement(\"div\").style,\"AnimationEvent\"in window||(delete Lt.animationend.animation,delete Lt.animationiteration.animation,delete Lt.animationstart.animation),\"TransitionEvent\"in window||delete Lt.transitionend.transition);function et(e){if(ni[e])return ni[e];if(!Lt[e])return e;var n=Lt[e],r;for(r in n)if(n.hasOwnProperty(r)&&r in Kc)return ni[e]=n[r];return e}var Yc=et(\"animationend\"),Gc=et(\"animationiteration\"),Xc=et(\"animationstart\"),j0=et(\"transitionrun\"),N0=et(\"transitionstart\"),C0=et(\"transitioncancel\"),Jc=et(\"transitionend\"),Zc=new Map,ri=\"abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel\".split(\" \");ri.push(\"scrollEnd\");function qn(e,n){Zc.set(e,n),Xr(n,[e])}var ha=typeof reportError==\"function\"?reportError:function(e){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var n=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof e==\"object\"&&e!==null&&typeof e.message==\"string\"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",e);return}console.error(e)},In=[],_t=0,ti=0;function ga(){for(var e=_t,n=ti=_t=0;n<e;){var r=In[n];In[n++]=null;var t=In[n];In[n++]=null;var l=In[n];In[n++]=null;var a=In[n];if(In[n++]=null,t!==null&&l!==null){var s=t.pending;s===null?l.next=l:(l.next=s.next,s.next=l),t.pending=l}a!==0&&eu(r,l,a)}}function ba(e,n,r,t){In[_t++]=e,In[_t++]=n,In[_t++]=r,In[_t++]=t,ti|=t,e.lanes|=t,e=e.alternate,e!==null&&(e.lanes|=t)}function li(e,n,r,t){return ba(e,n,r,t),ya(e)}function nt(e,n){return ba(e,null,null,n),ya(e)}function eu(e,n,r){e.lanes|=r;var t=e.alternate;t!==null&&(t.lanes|=r);for(var l=!1,a=e.return;a!==null;)a.childLanes|=r,t=a.alternate,t!==null&&(t.childLanes|=r),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(l=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,l&&n!==null&&(l=31-En(r),e=a.hiddenUpdates,t=e[l],t===null?e[l]=[n]:t.push(n),n.lane=r|536870912),a):null}function ya(e){if(50<$l)throw $l=0,po=null,Error(u(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Tt={};function E0(e,n,r,t){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=t,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pn(e,n,r,t){return new E0(e,n,r,t)}function ai(e){return e=e.prototype,!(!e||!e.isReactComponent)}function sr(e,n){var r=e.alternate;return r===null?(r=Pn(e.tag,n,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=n,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&65011712,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,n=e.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function nu(e,n){e.flags&=65011714;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,n=r.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function va(e,n,r,t,l,a){var s=0;if(t=e,typeof e==\"function\")ai(e)&&(s=1);else if(typeof e==\"string\")s=Lh(e,r,H.current)?26:e===\"html\"||e===\"head\"||e===\"body\"?27:5;else e:switch(e){case I:return e=Pn(31,r,n,l),e.elementType=I,e.lanes=a,e;case ce:return rt(r.children,l,a,n);case ge:s=8,l|=24;break;case le:return e=Pn(12,r,n,l|2),e.elementType=le,e.lanes=a,e;case xe:return e=Pn(13,r,n,l),e.elementType=xe,e.lanes=a,e;case Oe:return e=Pn(19,r,n,l),e.elementType=Oe,e.lanes=a,e;default:if(typeof e==\"object\"&&e!==null)switch(e.$$typeof){case K:s=10;break e;case ze:s=9;break e;case V:s=11;break e;case ae:s=14;break e;case ne:s=16,t=null;break e}s=29,r=Error(u(130,e===null?\"null\":typeof e,\"\")),t=null}return n=Pn(s,r,n,l),n.elementType=e,n.type=t,n.lanes=a,n}function rt(e,n,r,t){return e=Pn(7,e,t,n),e.lanes=r,e}function si(e,n,r){return e=Pn(6,e,null,n),e.lanes=r,e}function ru(e){var n=Pn(18,null,null,0);return n.stateNode=e,n}function ii(e,n,r){return n=Pn(4,e.children!==null?e.children:[],e.key,n),n.lanes=r,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var tu=new WeakMap;function $n(e,n){if(typeof e==\"object\"&&e!==null){var r=tu.get(e);return r!==void 0?r:(n={value:e,source:n,stack:kr(n)},tu.set(e,n),n)}return{value:e,source:n,stack:kr(n)}}var Ot=[],Mt=0,xa=null,vl=0,Bn=[],Hn=0,Nr=null,Zn=1,er=\"\";function ir(e,n){Ot[Mt++]=vl,Ot[Mt++]=xa,xa=e,vl=n}function lu(e,n,r){Bn[Hn++]=Zn,Bn[Hn++]=er,Bn[Hn++]=Nr,Nr=e;var t=Zn;e=er;var l=32-En(t)-1;t&=~(1<<l),r+=1;var a=32-En(n)+l;if(30<a){var s=l-l%5;a=(t&(1<<s)-1).toString(32),t>>=s,l-=s,Zn=1<<32-En(n)+l|r<<l|t,er=a+e}else Zn=1<<a|r<<l|t,er=e}function oi(e){e.return!==null&&(ir(e,1),lu(e,1,0))}function ci(e){for(;e===xa;)xa=Ot[--Mt],Ot[Mt]=null,vl=Ot[--Mt],Ot[Mt]=null;for(;e===Nr;)Nr=Bn[--Hn],Bn[Hn]=null,er=Bn[--Hn],Bn[Hn]=null,Zn=Bn[--Hn],Bn[Hn]=null}function au(e,n){Bn[Hn++]=Zn,Bn[Hn++]=er,Bn[Hn++]=Nr,Zn=n.id,er=n.overflow,Nr=e}var on=null,Ie=null,ve=!1,Cr=null,Vn=!1,ui=Error(u(519));function Er(e){var n=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?\"text\":\"HTML\",\"\"));throw xl($n(n,e)),ui}function su(e){var n=e.stateNode,r=e.type,t=e.memoizedProps;switch(n[sn]=e,n[yn]=t,r){case\"dialog\":he(\"cancel\",n),he(\"close\",n);break;case\"iframe\":case\"object\":case\"embed\":he(\"load\",n);break;case\"video\":case\"audio\":for(r=0;r<Hl.length;r++)he(Hl[r],n);break;case\"source\":he(\"error\",n);break;case\"img\":case\"image\":case\"link\":he(\"error\",n),he(\"load\",n);break;case\"details\":he(\"toggle\",n);break;case\"input\":he(\"invalid\",n),xc(n,t.value,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name,!0);break;case\"select\":he(\"invalid\",n);break;case\"textarea\":he(\"invalid\",n),wc(n,t.value,t.defaultValue,t.children)}r=t.children,typeof r!=\"string\"&&typeof r!=\"number\"&&typeof r!=\"bigint\"||n.textContent===\"\"+r||t.suppressHydrationWarning===!0||Cf(n.textContent,r)?(t.popover!=null&&(he(\"beforetoggle\",n),he(\"toggle\",n)),t.onScroll!=null&&he(\"scroll\",n),t.onScrollEnd!=null&&he(\"scrollend\",n),t.onClick!=null&&(n.onclick=lr),n=!0):n=!1,n||Er(e,!0)}function iu(e){for(on=e.return;on;)switch(on.tag){case 5:case 31:case 13:Vn=!1;return;case 27:case 3:Vn=!0;return;default:on=on.return}}function Ft(e){if(e!==on)return!1;if(!ve)return iu(e),ve=!0,!1;var n=e.tag,r;if((r=n!==3&&n!==27)&&((r=n===5)&&(r=e.type,r=!(r!==\"form\"&&r!==\"button\")||Eo(e.type,e.memoizedProps)),r=!r),r&&Ie&&Er(e),iu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Ie=Ff(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Ie=Ff(e)}else n===27?(n=Ie,Br(e.type)?(e=To,To=null,Ie=e):Ie=n):Ie=on?Un(e.stateNode.nextSibling):null;return!0}function tt(){Ie=on=null,ve=!1}function di(){var e=Cr;return e!==null&&(Sn===null?Sn=e:Sn.push.apply(Sn,e),Cr=null),e}function xl(e){Cr===null?Cr=[e]:Cr.push(e)}var fi=g(null),lt=null,or=null;function zr(e,n,r){A(fi,n._currentValue),n._currentValue=r}function cr(e){e._currentValue=fi.current,M(fi)}function mi(e,n,r){for(;e!==null;){var t=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,t!==null&&(t.childLanes|=n)):t!==null&&(t.childLanes&n)!==n&&(t.childLanes|=n),e===r)break;e=e.return}}function pi(e,n,r,t){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var a=l.dependencies;if(a!==null){var s=l.child;a=a.firstContext;e:for(;a!==null;){var o=a;a=l;for(var p=0;p<n.length;p++)if(o.context===n[p]){a.lanes|=r,o=a.alternate,o!==null&&(o.lanes|=r),mi(a.return,r,e),t||(s=null);break e}a=o.next}}else if(l.tag===18){if(s=l.return,s===null)throw Error(u(341));s.lanes|=r,a=s.alternate,a!==null&&(a.lanes|=r),mi(s,r,e),s=null}else s=l.child;if(s!==null)s.return=l;else for(s=l;s!==null;){if(s===e){s=null;break}if(l=s.sibling,l!==null){l.return=s.return,s=l;break}s=s.return}l=s}}function Rt(e,n,r,t){e=null;for(var l=n,a=!1;l!==null;){if(!a){if((l.flags&524288)!==0)a=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var s=l.alternate;if(s===null)throw Error(u(387));if(s=s.memoizedProps,s!==null){var o=l.type;zn(l.pendingProps.value,s.value)||(e!==null?e.push(o):e=[o])}}else if(l===re.current){if(s=l.alternate,s===null)throw Error(u(387));s.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(ql):e=[ql])}l=l.return}e!==null&&pi(n,e,r,t),n.flags|=262144}function ka(e){for(e=e.firstContext;e!==null;){if(!zn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function at(e){lt=e,or=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function cn(e){return ou(lt,e)}function wa(e,n){return lt===null&&at(e),ou(e,n)}function ou(e,n){var r=n._currentValue;if(n={context:n,memoizedValue:r,next:null},or===null){if(e===null)throw Error(u(308));or=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else or=or.next=n;return r}var z0=typeof AbortController<\"u\"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(r,t){e.push(t)}};this.abort=function(){n.aborted=!0,e.forEach(function(r){return r()})}},P0=f.unstable_scheduleCallback,L0=f.unstable_NormalPriority,Xe={$$typeof:K,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hi(){return{controller:new z0,data:new Map,refCount:0}}function kl(e){e.refCount--,e.refCount===0&&P0(L0,function(){e.controller.abort()})}var wl=null,gi=0,Dt=0,At=null;function _0(e,n){if(wl===null){var r=wl=[];gi=0,Dt=xo(),At={status:\"pending\",value:void 0,then:function(t){r.push(t)}}}return gi++,n.then(cu,cu),n}function cu(){if(--gi===0&&wl!==null){At!==null&&(At.status=\"fulfilled\");var e=wl;wl=null,Dt=0,At=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function T0(e,n){var r=[],t={status:\"pending\",value:null,reason:null,then:function(l){r.push(l)}};return e.then(function(){t.status=\"fulfilled\",t.value=n;for(var l=0;l<r.length;l++)(0,r[l])(n)},function(l){for(t.status=\"rejected\",t.reason=l,l=0;l<r.length;l++)(0,r[l])(void 0)}),t}var uu=D.S;D.S=function(e,n){qd=Nn(),typeof n==\"object\"&&n!==null&&typeof n.then==\"function\"&&_0(e,n),uu!==null&&uu(e,n)};var st=g(null);function bi(){var e=st.current;return e!==null?e:De.pooledCache}function Sa(e,n){n===null?A(st,st.current):A(st,n.pool)}function du(){var e=bi();return e===null?null:{parent:Xe._currentValue,pool:e}}var It=Error(u(460)),yi=Error(u(474)),ja=Error(u(542)),Na={then:function(){}};function fu(e){return e=e.status,e===\"fulfilled\"||e===\"rejected\"}function mu(e,n,r){switch(r=e[r],r===void 0?e.push(n):r!==n&&(n.then(lr,lr),n=r),n.status){case\"fulfilled\":return n.value;case\"rejected\":throw e=n.reason,hu(e),e;default:if(typeof n.status==\"string\")n.then(lr,lr);else{if(e=De,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=n,e.status=\"pending\",e.then(function(t){if(n.status===\"pending\"){var l=n;l.status=\"fulfilled\",l.value=t}},function(t){if(n.status===\"pending\"){var l=n;l.status=\"rejected\",l.reason=t}})}switch(n.status){case\"fulfilled\":return n.value;case\"rejected\":throw e=n.reason,hu(e),e}throw ot=n,It}}function it(e){try{var n=e._init;return n(e._payload)}catch(r){throw r!==null&&typeof r==\"object\"&&typeof r.then==\"function\"?(ot=r,It):r}}var ot=null;function pu(){if(ot===null)throw Error(u(459));var e=ot;return ot=null,e}function hu(e){if(e===It||e===ja)throw Error(u(483))}var $t=null,Sl=0;function Ca(e){var n=Sl;return Sl+=1,$t===null&&($t=[]),mu($t,e,n)}function jl(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Ea(e,n){throw n.$$typeof===W?Error(u(525)):(e=Object.prototype.toString.call(n),Error(u(31,e===\"[object Object]\"?\"object with keys {\"+Object.keys(n).join(\", \")+\"}\":e)))}function gu(e){function n(v,h){if(e){var S=v.deletions;S===null?(v.deletions=[h],v.flags|=16):S.push(h)}}function r(v,h){if(!e)return null;for(;h!==null;)n(v,h),h=h.sibling;return null}function t(v){for(var h=new Map;v!==null;)v.key!==null?h.set(v.key,v):h.set(v.index,v),v=v.sibling;return h}function l(v,h){return v=sr(v,h),v.index=0,v.sibling=null,v}function a(v,h,S){return v.index=S,e?(S=v.alternate,S!==null?(S=S.index,S<h?(v.flags|=67108866,h):S):(v.flags|=67108866,h)):(v.flags|=1048576,h)}function s(v){return e&&v.alternate===null&&(v.flags|=67108866),v}function o(v,h,S,T){return h===null||h.tag!==6?(h=si(S,v.mode,T),h.return=v,h):(h=l(h,S),h.return=v,h)}function p(v,h,S,T){var Y=S.type;return Y===ce?_(v,h,S.props.children,T,S.key):h!==null&&(h.elementType===Y||typeof Y==\"object\"&&Y!==null&&Y.$$typeof===ne&&it(Y)===h.type)?(h=l(h,S.props),jl(h,S),h.return=v,h):(h=va(S.type,S.key,S.props,null,v.mode,T),jl(h,S),h.return=v,h)}function j(v,h,S,T){return h===null||h.tag!==4||h.stateNode.containerInfo!==S.containerInfo||h.stateNode.implementation!==S.implementation?(h=ii(S,v.mode,T),h.return=v,h):(h=l(h,S.children||[]),h.return=v,h)}function _(v,h,S,T,Y){return h===null||h.tag!==7?(h=rt(S,v.mode,T,Y),h.return=v,h):(h=l(h,S),h.return=v,h)}function O(v,h,S){if(typeof h==\"string\"&&h!==\"\"||typeof h==\"number\"||typeof h==\"bigint\")return h=si(\"\"+h,v.mode,S),h.return=v,h;if(typeof h==\"object\"&&h!==null){switch(h.$$typeof){case G:return S=va(h.type,h.key,h.props,null,v.mode,S),jl(S,h),S.return=v,S;case J:return h=ii(h,v.mode,S),h.return=v,h;case ne:return h=it(h),O(v,h,S)}if(B(h)||Ae(h))return h=rt(h,v.mode,S,null),h.return=v,h;if(typeof h.then==\"function\")return O(v,Ca(h),S);if(h.$$typeof===K)return O(v,wa(v,h),S);Ea(v,h)}return null}function N(v,h,S,T){var Y=h!==null?h.key:null;if(typeof S==\"string\"&&S!==\"\"||typeof S==\"number\"||typeof S==\"bigint\")return Y!==null?null:o(v,h,\"\"+S,T);if(typeof S==\"object\"&&S!==null){switch(S.$$typeof){case G:return S.key===Y?p(v,h,S,T):null;case J:return S.key===Y?j(v,h,S,T):null;case ne:return S=it(S),N(v,h,S,T)}if(B(S)||Ae(S))return Y!==null?null:_(v,h,S,T,null);if(typeof S.then==\"function\")return N(v,h,Ca(S),T);if(S.$$typeof===K)return N(v,h,wa(v,S),T);Ea(v,S)}return null}function P(v,h,S,T,Y){if(typeof T==\"string\"&&T!==\"\"||typeof T==\"number\"||typeof T==\"bigint\")return v=v.get(S)||null,o(h,v,\"\"+T,Y);if(typeof T==\"object\"&&T!==null){switch(T.$$typeof){case G:return v=v.get(T.key===null?S:T.key)||null,p(h,v,T,Y);case J:return v=v.get(T.key===null?S:T.key)||null,j(h,v,T,Y);case ne:return T=it(T),P(v,h,S,T,Y)}if(B(T)||Ae(T))return v=v.get(S)||null,_(h,v,T,Y,null);if(typeof T.then==\"function\")return P(v,h,S,Ca(T),Y);if(T.$$typeof===K)return P(v,h,S,wa(h,T),Y);Ea(h,T)}return null}function Q(v,h,S,T){for(var Y=null,Se=null,q=h,oe=h=0,ye=null;q!==null&&oe<S.length;oe++){q.index>oe?(ye=q,q=null):ye=q.sibling;var je=N(v,q,S[oe],T);if(je===null){q===null&&(q=ye);break}e&&q&&je.alternate===null&&n(v,q),h=a(je,h,oe),Se===null?Y=je:Se.sibling=je,Se=je,q=ye}if(oe===S.length)return r(v,q),ve&&ir(v,oe),Y;if(q===null){for(;oe<S.length;oe++)q=O(v,S[oe],T),q!==null&&(h=a(q,h,oe),Se===null?Y=q:Se.sibling=q,Se=q);return ve&&ir(v,oe),Y}for(q=t(q);oe<S.length;oe++)ye=P(q,v,oe,S[oe],T),ye!==null&&(e&&ye.alternate!==null&&q.delete(ye.key===null?oe:ye.key),h=a(ye,h,oe),Se===null?Y=ye:Se.sibling=ye,Se=ye);return e&&q.forEach(function(Qr){return n(v,Qr)}),ve&&ir(v,oe),Y}function Z(v,h,S,T){if(S==null)throw Error(u(151));for(var Y=null,Se=null,q=h,oe=h=0,ye=null,je=S.next();q!==null&&!je.done;oe++,je=S.next()){q.index>oe?(ye=q,q=null):ye=q.sibling;var Qr=N(v,q,je.value,T);if(Qr===null){q===null&&(q=ye);break}e&&q&&Qr.alternate===null&&n(v,q),h=a(Qr,h,oe),Se===null?Y=Qr:Se.sibling=Qr,Se=Qr,q=ye}if(je.done)return r(v,q),ve&&ir(v,oe),Y;if(q===null){for(;!je.done;oe++,je=S.next())je=O(v,je.value,T),je!==null&&(h=a(je,h,oe),Se===null?Y=je:Se.sibling=je,Se=je);return ve&&ir(v,oe),Y}for(q=t(q);!je.done;oe++,je=S.next())je=P(q,v,oe,je.value,T),je!==null&&(e&&je.alternate!==null&&q.delete(je.key===null?oe:je.key),h=a(je,h,oe),Se===null?Y=je:Se.sibling=je,Se=je);return e&&q.forEach(function(Bh){return n(v,Bh)}),ve&&ir(v,oe),Y}function Re(v,h,S,T){if(typeof S==\"object\"&&S!==null&&S.type===ce&&S.key===null&&(S=S.props.children),typeof S==\"object\"&&S!==null){switch(S.$$typeof){case G:e:{for(var Y=S.key;h!==null;){if(h.key===Y){if(Y=S.type,Y===ce){if(h.tag===7){r(v,h.sibling),T=l(h,S.props.children),T.return=v,v=T;break e}}else if(h.elementType===Y||typeof Y==\"object\"&&Y!==null&&Y.$$typeof===ne&&it(Y)===h.type){r(v,h.sibling),T=l(h,S.props),jl(T,S),T.return=v,v=T;break e}r(v,h);break}else n(v,h);h=h.sibling}S.type===ce?(T=rt(S.props.children,v.mode,T,S.key),T.return=v,v=T):(T=va(S.type,S.key,S.props,null,v.mode,T),jl(T,S),T.return=v,v=T)}return s(v);case J:e:{for(Y=S.key;h!==null;){if(h.key===Y)if(h.tag===4&&h.stateNode.containerInfo===S.containerInfo&&h.stateNode.implementation===S.implementation){r(v,h.sibling),T=l(h,S.children||[]),T.return=v,v=T;break e}else{r(v,h);break}else n(v,h);h=h.sibling}T=ii(S,v.mode,T),T.return=v,v=T}return s(v);case ne:return S=it(S),Re(v,h,S,T)}if(B(S))return Q(v,h,S,T);if(Ae(S)){if(Y=Ae(S),typeof Y!=\"function\")throw Error(u(150));return S=Y.call(S),Z(v,h,S,T)}if(typeof S.then==\"function\")return Re(v,h,Ca(S),T);if(S.$$typeof===K)return Re(v,h,wa(v,S),T);Ea(v,S)}return typeof S==\"string\"&&S!==\"\"||typeof S==\"number\"||typeof S==\"bigint\"?(S=\"\"+S,h!==null&&h.tag===6?(r(v,h.sibling),T=l(h,S),T.return=v,v=T):(r(v,h),T=si(S,v.mode,T),T.return=v,v=T),s(v)):r(v,h)}return function(v,h,S,T){try{Sl=0;var Y=Re(v,h,S,T);return $t=null,Y}catch(q){if(q===It||q===ja)throw q;var Se=Pn(29,q,null,v.mode);return Se.lanes=T,Se.return=v,Se}}}var ct=gu(!0),bu=gu(!1),Pr=!1;function vi(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function xi(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Lr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function _r(e,n,r){var t=e.updateQueue;if(t===null)return null;if(t=t.shared,(Ne&2)!==0){var l=t.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),t.pending=n,n=ya(e),eu(e,null,r),n}return ba(e,t,n,r),ya(e)}function Nl(e,n,r){if(n=n.updateQueue,n!==null&&(n=n.shared,(r&4194048)!==0)){var t=n.lanes;t&=e.pendingLanes,r|=t,n.lanes=r,cc(e,r)}}function ki(e,n){var r=e.updateQueue,t=e.alternate;if(t!==null&&(t=t.updateQueue,r===t)){var l=null,a=null;if(r=r.firstBaseUpdate,r!==null){do{var s={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};a===null?l=a=s:a=a.next=s,r=r.next}while(r!==null);a===null?l=a=n:a=a.next=n}else l=a=n;r={baseState:t.baseState,firstBaseUpdate:l,lastBaseUpdate:a,shared:t.shared,callbacks:t.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=n:e.next=n,r.lastBaseUpdate=n}var wi=!1;function Cl(){if(wi){var e=At;if(e!==null)throw e}}function El(e,n,r,t){wi=!1;var l=e.updateQueue;Pr=!1;var a=l.firstBaseUpdate,s=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var p=o,j=p.next;p.next=null,s===null?a=j:s.next=j,s=p;var _=e.alternate;_!==null&&(_=_.updateQueue,o=_.lastBaseUpdate,o!==s&&(o===null?_.firstBaseUpdate=j:o.next=j,_.lastBaseUpdate=p))}if(a!==null){var O=l.baseState;s=0,_=j=p=null,o=a;do{var N=o.lane&-536870913,P=N!==o.lane;if(P?(be&N)===N:(t&N)===N){N!==0&&N===Dt&&(wi=!0),_!==null&&(_=_.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var Q=e,Z=o;N=n;var Re=r;switch(Z.tag){case 1:if(Q=Z.payload,typeof Q==\"function\"){O=Q.call(Re,O,N);break e}O=Q;break e;case 3:Q.flags=Q.flags&-65537|128;case 0:if(Q=Z.payload,N=typeof Q==\"function\"?Q.call(Re,O,N):Q,N==null)break e;O=L({},O,N);break e;case 2:Pr=!0}}N=o.callback,N!==null&&(e.flags|=64,P&&(e.flags|=8192),P=l.callbacks,P===null?l.callbacks=[N]:P.push(N))}else P={lane:N,tag:o.tag,payload:o.payload,callback:o.callback,next:null},_===null?(j=_=P,p=O):_=_.next=P,s|=N;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;P=o,o=P.next,P.next=null,l.lastBaseUpdate=P,l.shared.pending=null}}while(!0);_===null&&(p=O),l.baseState=p,l.firstBaseUpdate=j,l.lastBaseUpdate=_,a===null&&(l.shared.lanes=0),Rr|=s,e.lanes=s,e.memoizedState=O}}function yu(e,n){if(typeof e!=\"function\")throw Error(u(191,e));e.call(n)}function vu(e,n){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)yu(r[e],n)}var Bt=g(null),za=g(0);function xu(e,n){e=yr,A(za,e),A(Bt,n),yr=e|n.baseLanes}function Si(){A(za,yr),A(Bt,Bt.current)}function ji(){yr=za.current,M(Bt),M(za)}var Ln=g(null),Kn=null;function Tr(e){var n=e.alternate;A(Ke,Ke.current&1),A(Ln,e),Kn===null&&(n===null||Bt.current!==null||n.memoizedState!==null)&&(Kn=e)}function Ni(e){A(Ke,Ke.current),A(Ln,e),Kn===null&&(Kn=e)}function ku(e){e.tag===22?(A(Ke,Ke.current),A(Ln,e),Kn===null&&(Kn=e)):Or(e)}function Or(){A(Ke,Ke.current),A(Ln,Ln.current)}function _n(e){M(Ln),Kn===e&&(Kn=null),M(Ke)}var Ke=g(0);function Pa(e){for(var n=e;n!==null;){if(n.tag===13){var r=n.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||Lo(r)||_o(r)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder===\"forwards\"||n.memoizedProps.revealOrder===\"backwards\"||n.memoizedProps.revealOrder===\"unstable_legacy-backwards\"||n.memoizedProps.revealOrder===\"together\")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ur=0,se=null,Me=null,Je=null,La=!1,Ht=!1,ut=!1,_a=0,zl=0,Vt=null,O0=0;function Ue(){throw Error(u(321))}function Ci(e,n){if(n===null)return!1;for(var r=0;r<n.length&&r<e.length;r++)if(!zn(e[r],n[r]))return!1;return!0}function Ei(e,n,r,t,l,a){return ur=a,se=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,D.H=e===null||e.memoizedState===null?ld:Hi,ut=!1,a=r(t,l),ut=!1,Ht&&(a=Su(n,r,t,l)),wu(e),a}function wu(e){D.H=_l;var n=Me!==null&&Me.next!==null;if(ur=0,Je=Me=se=null,La=!1,zl=0,Vt=null,n)throw Error(u(300));e===null||Ze||(e=e.dependencies,e!==null&&ka(e)&&(Ze=!0))}function Su(e,n,r,t){se=e;var l=0;do{if(Ht&&(Vt=null),zl=0,Ht=!1,25<=l)throw Error(u(301));if(l+=1,Je=Me=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}D.H=ad,a=n(r,t)}while(Ht);return a}function M0(){var e=D.H,n=e.useState()[0];return n=typeof n.then==\"function\"?Pl(n):n,e=e.useState()[0],(Me!==null?Me.memoizedState:null)!==e&&(se.flags|=1024),n}function zi(){var e=_a!==0;return _a=0,e}function Pi(e,n,r){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~r}function Li(e){if(La){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}La=!1}ur=0,Je=Me=se=null,Ht=!1,zl=_a=0,Vt=null}function bn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Je===null?se.memoizedState=Je=e:Je=Je.next=e,Je}function Ye(){if(Me===null){var e=se.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var n=Je===null?se.memoizedState:Je.next;if(n!==null)Je=n,Me=e;else{if(e===null)throw se.alternate===null?Error(u(467)):Error(u(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},Je===null?se.memoizedState=Je=e:Je=Je.next=e}return Je}function Ta(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Pl(e){var n=zl;return zl+=1,Vt===null&&(Vt=[]),e=mu(Vt,e,n),n=se,(Je===null?n.memoizedState:Je.next)===null&&(n=n.alternate,D.H=n===null||n.memoizedState===null?ld:Hi),e}function Oa(e){if(e!==null&&typeof e==\"object\"){if(typeof e.then==\"function\")return Pl(e);if(e.$$typeof===K)return cn(e)}throw Error(u(438,String(e)))}function _i(e){var n=null,r=se.updateQueue;if(r!==null&&(n=r.memoCache),n==null){var t=se.alternate;t!==null&&(t=t.updateQueue,t!==null&&(t=t.memoCache,t!=null&&(n={data:t.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),r===null&&(r=Ta(),se.updateQueue=r),r.memoCache=n,r=n.data[n.index],r===void 0)for(r=n.data[n.index]=Array(e),t=0;t<e;t++)r[t]=X;return n.index++,r}function dr(e,n){return typeof n==\"function\"?n(e):n}function Ma(e){var n=Ye();return Ti(n,Me,e)}function Ti(e,n,r){var t=e.queue;if(t===null)throw Error(u(311));t.lastRenderedReducer=r;var l=e.baseQueue,a=t.pending;if(a!==null){if(l!==null){var s=l.next;l.next=a.next,a.next=s}n.baseQueue=l=a,t.pending=null}if(a=e.baseState,l===null)e.memoizedState=a;else{n=l.next;var o=s=null,p=null,j=n,_=!1;do{var O=j.lane&-536870913;if(O!==j.lane?(be&O)===O:(ur&O)===O){var N=j.revertLane;if(N===0)p!==null&&(p=p.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),O===Dt&&(_=!0);else if((ur&N)===N){j=j.next,N===Dt&&(_=!0);continue}else O={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},p===null?(o=p=O,s=a):p=p.next=O,se.lanes|=N,Rr|=N;O=j.action,ut&&r(a,O),a=j.hasEagerState?j.eagerState:r(a,O)}else N={lane:O,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},p===null?(o=p=N,s=a):p=p.next=N,se.lanes|=O,Rr|=O;j=j.next}while(j!==null&&j!==n);if(p===null?s=a:p.next=o,!zn(a,e.memoizedState)&&(Ze=!0,_&&(r=At,r!==null)))throw r;e.memoizedState=a,e.baseState=s,e.baseQueue=p,t.lastRenderedState=a}return l===null&&(t.lanes=0),[e.memoizedState,t.dispatch]}function Oi(e){var n=Ye(),r=n.queue;if(r===null)throw Error(u(311));r.lastRenderedReducer=e;var t=r.dispatch,l=r.pending,a=n.memoizedState;if(l!==null){r.pending=null;var s=l=l.next;do a=e(a,s.action),s=s.next;while(s!==l);zn(a,n.memoizedState)||(Ze=!0),n.memoizedState=a,n.baseQueue===null&&(n.baseState=a),r.lastRenderedState=a}return[a,t]}function ju(e,n,r){var t=se,l=Ye(),a=ve;if(a){if(r===void 0)throw Error(u(407));r=r()}else r=n();var s=!zn((Me||l).memoizedState,r);if(s&&(l.memoizedState=r,Ze=!0),l=l.queue,Ri(Eu.bind(null,t,l,e),[e]),l.getSnapshot!==n||s||Je!==null&&Je.memoizedState.tag&1){if(t.flags|=2048,Ut(9,{destroy:void 0},Cu.bind(null,t,l,r,n),null),De===null)throw Error(u(349));a||(ur&127)!==0||Nu(t,n,r)}return r}function Nu(e,n,r){e.flags|=16384,e={getSnapshot:n,value:r},n=se.updateQueue,n===null?(n=Ta(),se.updateQueue=n,n.stores=[e]):(r=n.stores,r===null?n.stores=[e]:r.push(e))}function Cu(e,n,r,t){n.value=r,n.getSnapshot=t,zu(n)&&Pu(e)}function Eu(e,n,r){return r(function(){zu(n)&&Pu(e)})}function zu(e){var n=e.getSnapshot;e=e.value;try{var r=n();return!zn(e,r)}catch{return!0}}function Pu(e){var n=nt(e,2);n!==null&&jn(n,e,2)}function Mi(e){var n=bn();if(typeof e==\"function\"){var r=e;if(e=r(),ut){wr(!0);try{r()}finally{wr(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dr,lastRenderedState:e},n}function Lu(e,n,r,t){return e.baseState=r,Ti(e,Me,typeof t==\"function\"?t:dr)}function F0(e,n,r,t,l){if(Da(e))throw Error(u(485));if(e=n.action,e!==null){var a={payload:l,action:e,next:null,isTransition:!0,status:\"pending\",value:null,reason:null,listeners:[],then:function(s){a.listeners.push(s)}};D.T!==null?r(!0):a.isTransition=!1,t(a),r=n.pending,r===null?(a.next=n.pending=a,_u(n,a)):(a.next=r.next,n.pending=r.next=a)}}function _u(e,n){var r=n.action,t=n.payload,l=e.state;if(n.isTransition){var a=D.T,s={};D.T=s;try{var o=r(l,t),p=D.S;p!==null&&p(s,o),Tu(e,n,o)}catch(j){Fi(e,n,j)}finally{a!==null&&s.types!==null&&(a.types=s.types),D.T=a}}else try{a=r(l,t),Tu(e,n,a)}catch(j){Fi(e,n,j)}}function Tu(e,n,r){r!==null&&typeof r==\"object\"&&typeof r.then==\"function\"?r.then(function(t){Ou(e,n,t)},function(t){return Fi(e,n,t)}):Ou(e,n,r)}function Ou(e,n,r){n.status=\"fulfilled\",n.value=r,Mu(n),e.state=r,n=e.pending,n!==null&&(r=n.next,r===n?e.pending=null:(r=r.next,n.next=r,_u(e,r)))}function Fi(e,n,r){var t=e.pending;if(e.pending=null,t!==null){t=t.next;do n.status=\"rejected\",n.reason=r,Mu(n),n=n.next;while(n!==t)}e.action=null}function Mu(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Fu(e,n){return n}function Ru(e,n){if(ve){var r=De.formState;if(r!==null){e:{var t=se;if(ve){if(Ie){n:{for(var l=Ie,a=Vn;l.nodeType!==8;){if(!a){l=null;break n}if(l=Un(l.nextSibling),l===null){l=null;break n}}a=l.data,l=a===\"F!\"||a===\"F\"?l:null}if(l){Ie=Un(l.nextSibling),t=l.data===\"F!\";break e}}Er(t)}t=!1}t&&(n=r[0])}}return r=bn(),r.memoizedState=r.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fu,lastRenderedState:n},r.queue=t,r=nd.bind(null,se,t),t.dispatch=r,t=Mi(!1),a=Bi.bind(null,se,!1,t.queue),t=bn(),l={state:n,dispatch:null,action:e,pending:null},t.queue=l,r=F0.bind(null,se,l,a,r),l.dispatch=r,t.memoizedState=e,[n,r,!1]}function Du(e){var n=Ye();return Au(n,Me,e)}function Au(e,n,r){if(n=Ti(e,n,Fu)[0],e=Ma(dr)[0],typeof n==\"object\"&&n!==null&&typeof n.then==\"function\")try{var t=Pl(n)}catch(s){throw s===It?ja:s}else t=n;n=Ye();var l=n.queue,a=l.dispatch;return r!==n.memoizedState&&(se.flags|=2048,Ut(9,{destroy:void 0},R0.bind(null,l,r),null)),[t,a,e]}function R0(e,n){e.action=n}function Iu(e){var n=Ye(),r=Me;if(r!==null)return Au(n,r,e);Ye(),n=n.memoizedState,r=Ye();var t=r.queue.dispatch;return r.memoizedState=e,[n,t,!1]}function Ut(e,n,r,t){return e={tag:e,create:r,deps:t,inst:n,next:null},n=se.updateQueue,n===null&&(n=Ta(),se.updateQueue=n),r=n.lastEffect,r===null?n.lastEffect=e.next=e:(t=r.next,r.next=e,e.next=t,n.lastEffect=e),e}function $u(){return Ye().memoizedState}function Fa(e,n,r,t){var l=bn();se.flags|=e,l.memoizedState=Ut(1|n,{destroy:void 0},r,t===void 0?null:t)}function Ra(e,n,r,t){var l=Ye();t=t===void 0?null:t;var a=l.memoizedState.inst;Me!==null&&t!==null&&Ci(t,Me.memoizedState.deps)?l.memoizedState=Ut(n,a,r,t):(se.flags|=e,l.memoizedState=Ut(1|n,a,r,t))}function Bu(e,n){Fa(8390656,8,e,n)}function Ri(e,n){Ra(2048,8,e,n)}function D0(e){se.flags|=4;var n=se.updateQueue;if(n===null)n=Ta(),se.updateQueue=n,n.events=[e];else{var r=n.events;r===null?n.events=[e]:r.push(e)}}function Hu(e){var n=Ye().memoizedState;return D0({ref:n,nextImpl:e}),function(){if((Ne&2)!==0)throw Error(u(440));return n.impl.apply(void 0,arguments)}}function Vu(e,n){return Ra(4,2,e,n)}function Uu(e,n){return Ra(4,4,e,n)}function Wu(e,n){if(typeof n==\"function\"){e=e();var r=n(e);return function(){typeof r==\"function\"?r():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Qu(e,n,r){r=r!=null?r.concat([e]):null,Ra(4,4,Wu.bind(null,n,e),r)}function Di(){}function qu(e,n){var r=Ye();n=n===void 0?null:n;var t=r.memoizedState;return n!==null&&Ci(n,t[1])?t[0]:(r.memoizedState=[e,n],e)}function Ku(e,n){var r=Ye();n=n===void 0?null:n;var t=r.memoizedState;if(n!==null&&Ci(n,t[1]))return t[0];if(t=e(),ut){wr(!0);try{e()}finally{wr(!1)}}return r.memoizedState=[t,n],t}function Ai(e,n,r){return r===void 0||(ur&1073741824)!==0&&(be&261930)===0?e.memoizedState=n:(e.memoizedState=r,e=Yd(),se.lanes|=e,Rr|=e,r)}function Yu(e,n,r,t){return zn(r,n)?r:Bt.current!==null?(e=Ai(e,r,t),zn(e,n)||(Ze=!0),e):(ur&42)===0||(ur&1073741824)!==0&&(be&261930)===0?(Ze=!0,e.memoizedState=r):(e=Yd(),se.lanes|=e,Rr|=e,n)}function Gu(e,n,r,t,l){var a=$.p;$.p=a!==0&&8>a?a:8;var s=D.T,o={};D.T=o,Bi(e,!1,n,r);try{var p=l(),j=D.S;if(j!==null&&j(o,p),p!==null&&typeof p==\"object\"&&typeof p.then==\"function\"){var _=T0(p,t);Ll(e,n,_,Mn(e))}else Ll(e,n,t,Mn(e))}catch(O){Ll(e,n,{then:function(){},status:\"rejected\",reason:O},Mn())}finally{$.p=a,s!==null&&o.types!==null&&(s.types=o.types),D.T=s}}function A0(){}function Ii(e,n,r,t){if(e.tag!==5)throw Error(u(476));var l=Xu(e).queue;Gu(e,l,n,fe,r===null?A0:function(){return Ju(e),r(t)})}function Xu(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:fe,baseState:fe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:dr,lastRenderedState:fe},next:null};var r={};return n.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:dr,lastRenderedState:r},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Ju(e){var n=Xu(e);n.next===null&&(n=e.alternate.memoizedState),Ll(e,n.next.queue,{},Mn())}function $i(){return cn(ql)}function Zu(){return Ye().memoizedState}function ed(){return Ye().memoizedState}function I0(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var r=Mn();e=Lr(r);var t=_r(n,e,r);t!==null&&(jn(t,n,r),Nl(t,n,r)),n={cache:hi()},e.payload=n;return}n=n.return}}function $0(e,n,r){var t=Mn();r={lane:t,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Da(e)?rd(n,r):(r=li(e,n,r,t),r!==null&&(jn(r,e,t),td(r,n,t)))}function nd(e,n,r){var t=Mn();Ll(e,n,r,t)}function Ll(e,n,r,t){var l={lane:t,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(Da(e))rd(n,l);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=n.lastRenderedReducer,a!==null))try{var s=n.lastRenderedState,o=a(s,r);if(l.hasEagerState=!0,l.eagerState=o,zn(o,s))return ba(e,n,l,0),De===null&&ga(),!1}catch{}if(r=li(e,n,l,t),r!==null)return jn(r,e,t),td(r,n,t),!0}return!1}function Bi(e,n,r,t){if(t={lane:2,revertLane:xo(),gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Da(e)){if(n)throw Error(u(479))}else n=li(e,r,t,2),n!==null&&jn(n,e,2)}function Da(e){var n=e.alternate;return e===se||n!==null&&n===se}function rd(e,n){Ht=La=!0;var r=e.pending;r===null?n.next=n:(n.next=r.next,r.next=n),e.pending=n}function td(e,n,r){if((r&4194048)!==0){var t=n.lanes;t&=e.pendingLanes,r|=t,n.lanes=r,cc(e,r)}}var _l={readContext:cn,use:Oa,useCallback:Ue,useContext:Ue,useEffect:Ue,useImperativeHandle:Ue,useLayoutEffect:Ue,useInsertionEffect:Ue,useMemo:Ue,useReducer:Ue,useRef:Ue,useState:Ue,useDebugValue:Ue,useDeferredValue:Ue,useTransition:Ue,useSyncExternalStore:Ue,useId:Ue,useHostTransitionStatus:Ue,useFormState:Ue,useActionState:Ue,useOptimistic:Ue,useMemoCache:Ue,useCacheRefresh:Ue};_l.useEffectEvent=Ue;var ld={readContext:cn,use:Oa,useCallback:function(e,n){return bn().memoizedState=[e,n===void 0?null:n],e},useContext:cn,useEffect:Bu,useImperativeHandle:function(e,n,r){r=r!=null?r.concat([e]):null,Fa(4194308,4,Wu.bind(null,n,e),r)},useLayoutEffect:function(e,n){return Fa(4194308,4,e,n)},useInsertionEffect:function(e,n){Fa(4,2,e,n)},useMemo:function(e,n){var r=bn();n=n===void 0?null:n;var t=e();if(ut){wr(!0);try{e()}finally{wr(!1)}}return r.memoizedState=[t,n],t},useReducer:function(e,n,r){var t=bn();if(r!==void 0){var l=r(n);if(ut){wr(!0);try{r(n)}finally{wr(!1)}}}else l=n;return t.memoizedState=t.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},t.queue=e,e=e.dispatch=$0.bind(null,se,e),[t.memoizedState,e]},useRef:function(e){var n=bn();return e={current:e},n.memoizedState=e},useState:function(e){e=Mi(e);var n=e.queue,r=nd.bind(null,se,n);return n.dispatch=r,[e.memoizedState,r]},useDebugValue:Di,useDeferredValue:function(e,n){var r=bn();return Ai(r,e,n)},useTransition:function(){var e=Mi(!1);return e=Gu.bind(null,se,e.queue,!0,!1),bn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,r){var t=se,l=bn();if(ve){if(r===void 0)throw Error(u(407));r=r()}else{if(r=n(),De===null)throw Error(u(349));(be&127)!==0||Nu(t,n,r)}l.memoizedState=r;var a={value:r,getSnapshot:n};return l.queue=a,Bu(Eu.bind(null,t,a,e),[e]),t.flags|=2048,Ut(9,{destroy:void 0},Cu.bind(null,t,a,r,n),null),r},useId:function(){var e=bn(),n=De.identifierPrefix;if(ve){var r=er,t=Zn;r=(t&~(1<<32-En(t)-1)).toString(32)+r,n=\"_\"+n+\"R_\"+r,r=_a++,0<r&&(n+=\"H\"+r.toString(32)),n+=\"_\"}else r=O0++,n=\"_\"+n+\"r_\"+r.toString(32)+\"_\";return e.memoizedState=n},useHostTransitionStatus:$i,useFormState:Ru,useActionState:Ru,useOptimistic:function(e){var n=bn();n.memoizedState=n.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=r,n=Bi.bind(null,se,!0,r),r.dispatch=n,[e,n]},useMemoCache:_i,useCacheRefresh:function(){return bn().memoizedState=I0.bind(null,se)},useEffectEvent:function(e){var n=bn(),r={impl:e};return n.memoizedState=r,function(){if((Ne&2)!==0)throw Error(u(440));return r.impl.apply(void 0,arguments)}}},Hi={readContext:cn,use:Oa,useCallback:qu,useContext:cn,useEffect:Ri,useImperativeHandle:Qu,useInsertionEffect:Vu,useLayoutEffect:Uu,useMemo:Ku,useReducer:Ma,useRef:$u,useState:function(){return Ma(dr)},useDebugValue:Di,useDeferredValue:function(e,n){var r=Ye();return Yu(r,Me.memoizedState,e,n)},useTransition:function(){var e=Ma(dr)[0],n=Ye().memoizedState;return[typeof e==\"boolean\"?e:Pl(e),n]},useSyncExternalStore:ju,useId:Zu,useHostTransitionStatus:$i,useFormState:Du,useActionState:Du,useOptimistic:function(e,n){var r=Ye();return Lu(r,Me,e,n)},useMemoCache:_i,useCacheRefresh:ed};Hi.useEffectEvent=Hu;var ad={readContext:cn,use:Oa,useCallback:qu,useContext:cn,useEffect:Ri,useImperativeHandle:Qu,useInsertionEffect:Vu,useLayoutEffect:Uu,useMemo:Ku,useReducer:Oi,useRef:$u,useState:function(){return Oi(dr)},useDebugValue:Di,useDeferredValue:function(e,n){var r=Ye();return Me===null?Ai(r,e,n):Yu(r,Me.memoizedState,e,n)},useTransition:function(){var e=Oi(dr)[0],n=Ye().memoizedState;return[typeof e==\"boolean\"?e:Pl(e),n]},useSyncExternalStore:ju,useId:Zu,useHostTransitionStatus:$i,useFormState:Iu,useActionState:Iu,useOptimistic:function(e,n){var r=Ye();return Me!==null?Lu(r,Me,e,n):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:_i,useCacheRefresh:ed};ad.useEffectEvent=Hu;function Vi(e,n,r,t){n=e.memoizedState,r=r(t,n),r=r==null?n:L({},n,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Ui={enqueueSetState:function(e,n,r){e=e._reactInternals;var t=Mn(),l=Lr(t);l.payload=n,r!=null&&(l.callback=r),n=_r(e,l,t),n!==null&&(jn(n,e,t),Nl(n,e,t))},enqueueReplaceState:function(e,n,r){e=e._reactInternals;var t=Mn(),l=Lr(t);l.tag=1,l.payload=n,r!=null&&(l.callback=r),n=_r(e,l,t),n!==null&&(jn(n,e,t),Nl(n,e,t))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var r=Mn(),t=Lr(r);t.tag=2,n!=null&&(t.callback=n),n=_r(e,t,r),n!==null&&(jn(n,e,r),Nl(n,e,r))}};function sd(e,n,r,t,l,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate==\"function\"?e.shouldComponentUpdate(t,a,s):n.prototype&&n.prototype.isPureReactComponent?!bl(r,t)||!bl(l,a):!0}function id(e,n,r,t){e=n.state,typeof n.componentWillReceiveProps==\"function\"&&n.componentWillReceiveProps(r,t),typeof n.UNSAFE_componentWillReceiveProps==\"function\"&&n.UNSAFE_componentWillReceiveProps(r,t),n.state!==e&&Ui.enqueueReplaceState(n,n.state,null)}function dt(e,n){var r=n;if(\"ref\"in n){r={};for(var t in n)t!==\"ref\"&&(r[t]=n[t])}if(e=e.defaultProps){r===n&&(r=L({},r));for(var l in e)r[l]===void 0&&(r[l]=e[l])}return r}function od(e){ha(e)}function cd(e){console.error(e)}function ud(e){ha(e)}function Aa(e,n){try{var r=e.onUncaughtError;r(n.value,{componentStack:n.stack})}catch(t){setTimeout(function(){throw t})}}function dd(e,n,r){try{var t=e.onCaughtError;t(r.value,{componentStack:r.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Wi(e,n,r){return r=Lr(r),r.tag=3,r.payload={element:null},r.callback=function(){Aa(e,n)},r}function fd(e){return e=Lr(e),e.tag=3,e}function md(e,n,r,t){var l=r.type.getDerivedStateFromError;if(typeof l==\"function\"){var a=t.value;e.payload=function(){return l(a)},e.callback=function(){dd(n,r,t)}}var s=r.stateNode;s!==null&&typeof s.componentDidCatch==\"function\"&&(e.callback=function(){dd(n,r,t),typeof l!=\"function\"&&(Dr===null?Dr=new Set([this]):Dr.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:\"\"})})}function B0(e,n,r,t,l){if(r.flags|=32768,t!==null&&typeof t==\"object\"&&typeof t.then==\"function\"){if(n=r.alternate,n!==null&&Rt(n,r,l,!0),r=Ln.current,r!==null){switch(r.tag){case 31:case 13:return Kn===null?Ga():r.alternate===null&&We===0&&(We=3),r.flags&=-257,r.flags|=65536,r.lanes=l,t===Na?r.flags|=16384:(n=r.updateQueue,n===null?r.updateQueue=new Set([t]):n.add(t),bo(e,t,l)),!1;case 22:return r.flags|=65536,t===Na?r.flags|=16384:(n=r.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([t])},r.updateQueue=n):(r=n.retryQueue,r===null?n.retryQueue=new Set([t]):r.add(t)),bo(e,t,l)),!1}throw Error(u(435,r.tag))}return bo(e,t,l),Ga(),!1}if(ve)return n=Ln.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,t!==ui&&(e=Error(u(422),{cause:t}),xl($n(e,r)))):(t!==ui&&(n=Error(u(423),{cause:t}),xl($n(n,r))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,t=$n(t,r),l=Wi(e.stateNode,t,l),ki(e,l),We!==4&&(We=2)),!1;var a=Error(u(520),{cause:t});if(a=$n(a,r),Il===null?Il=[a]:Il.push(a),We!==4&&(We=2),n===null)return!0;t=$n(t,r),r=n;do{switch(r.tag){case 3:return r.flags|=65536,e=l&-l,r.lanes|=e,e=Wi(r.stateNode,t,e),ki(r,e),!1;case 1:if(n=r.type,a=r.stateNode,(r.flags&128)===0&&(typeof n.getDerivedStateFromError==\"function\"||a!==null&&typeof a.componentDidCatch==\"function\"&&(Dr===null||!Dr.has(a))))return r.flags|=65536,l&=-l,r.lanes|=l,l=fd(l),md(l,e,r,t),ki(r,l),!1}r=r.return}while(r!==null);return!1}var Qi=Error(u(461)),Ze=!1;function un(e,n,r,t){n.child=e===null?bu(n,null,r,t):ct(n,e.child,r,t)}function pd(e,n,r,t,l){r=r.render;var a=n.ref;if(\"ref\"in t){var s={};for(var o in t)o!==\"ref\"&&(s[o]=t[o])}else s=t;return at(n),t=Ei(e,n,r,s,a,l),o=zi(),e!==null&&!Ze?(Pi(e,n,l),fr(e,n,l)):(ve&&o&&oi(n),n.flags|=1,un(e,n,t,l),n.child)}function hd(e,n,r,t,l){if(e===null){var a=r.type;return typeof a==\"function\"&&!ai(a)&&a.defaultProps===void 0&&r.compare===null?(n.tag=15,n.type=a,gd(e,n,a,t,l)):(e=va(r.type,null,t,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(a=e.child,!eo(e,l)){var s=a.memoizedProps;if(r=r.compare,r=r!==null?r:bl,r(s,t)&&e.ref===n.ref)return fr(e,n,l)}return n.flags|=1,e=sr(a,t),e.ref=n.ref,e.return=n,n.child=e}function gd(e,n,r,t,l){if(e!==null){var a=e.memoizedProps;if(bl(a,t)&&e.ref===n.ref)if(Ze=!1,n.pendingProps=t=a,eo(e,l))(e.flags&131072)!==0&&(Ze=!0);else return n.lanes=e.lanes,fr(e,n,l)}return qi(e,n,r,t,l)}function bd(e,n,r,t){var l=t.children,a=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.mode===\"hidden\"){if((n.flags&128)!==0){if(a=a!==null?a.baseLanes|r:r,e!==null){for(t=n.child=e.child,l=0;t!==null;)l=l|t.lanes|t.childLanes,t=t.sibling;t=l&~a}else t=0,n.child=null;return yd(e,n,a,r,t)}if((r&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sa(n,a!==null?a.cachePool:null),a!==null?xu(n,a):Si(),ku(n);else return t=n.lanes=536870912,yd(e,n,a!==null?a.baseLanes|r:r,r,t)}else a!==null?(Sa(n,a.cachePool),xu(n,a),Or(n),n.memoizedState=null):(e!==null&&Sa(n,null),Si(),Or(n));return un(e,n,l,r),n.child}function Tl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function yd(e,n,r,t,l){var a=bi();return a=a===null?null:{parent:Xe._currentValue,pool:a},n.memoizedState={baseLanes:r,cachePool:a},e!==null&&Sa(n,null),Si(),ku(n),e!==null&&Rt(e,n,t,!0),n.childLanes=l,null}function Ia(e,n){return n=Ba({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function vd(e,n,r){return ct(n,e.child,null,r),e=Ia(n,n.pendingProps),e.flags|=2,_n(n),n.memoizedState=null,e}function H0(e,n,r){var t=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(ve){if(t.mode===\"hidden\")return e=Ia(n,t),n.lanes=536870912,Tl(null,e);if(Ni(n),(e=Ie)?(e=Mf(e,Vn),e=e!==null&&e.data===\"&\"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Nr!==null?{id:Zn,overflow:er}:null,retryLane:536870912,hydrationErrors:null},r=ru(e),r.return=n,n.child=r,on=n,Ie=null)):e=null,e===null)throw Er(n);return n.lanes=536870912,null}return Ia(n,t)}var a=e.memoizedState;if(a!==null){var s=a.dehydrated;if(Ni(n),l)if(n.flags&256)n.flags&=-257,n=vd(e,n,r);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(u(558));else if(Ze||Rt(e,n,r,!1),l=(r&e.childLanes)!==0,Ze||l){if(t=De,t!==null&&(s=uc(t,r),s!==0&&s!==a.retryLane))throw a.retryLane=s,nt(e,s),jn(t,e,s),Qi;Ga(),n=vd(e,n,r)}else e=a.treeContext,Ie=Un(s.nextSibling),on=n,ve=!0,Cr=null,Vn=!1,e!==null&&au(n,e),n=Ia(n,t),n.flags|=4096;return n}return e=sr(e.child,{mode:t.mode,children:t.children}),e.ref=n.ref,n.child=e,e.return=n,e}function $a(e,n){var r=n.ref;if(r===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof r!=\"function\"&&typeof r!=\"object\")throw Error(u(284));(e===null||e.ref!==r)&&(n.flags|=4194816)}}function qi(e,n,r,t,l){return at(n),r=Ei(e,n,r,t,void 0,l),t=zi(),e!==null&&!Ze?(Pi(e,n,l),fr(e,n,l)):(ve&&t&&oi(n),n.flags|=1,un(e,n,r,l),n.child)}function xd(e,n,r,t,l,a){return at(n),n.updateQueue=null,r=Su(n,t,r,l),wu(e),t=zi(),e!==null&&!Ze?(Pi(e,n,a),fr(e,n,a)):(ve&&t&&oi(n),n.flags|=1,un(e,n,r,a),n.child)}function kd(e,n,r,t,l){if(at(n),n.stateNode===null){var a=Tt,s=r.contextType;typeof s==\"object\"&&s!==null&&(a=cn(s)),a=new r(t,a),n.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ui,n.stateNode=a,a._reactInternals=n,a=n.stateNode,a.props=t,a.state=n.memoizedState,a.refs={},vi(n),s=r.contextType,a.context=typeof s==\"object\"&&s!==null?cn(s):Tt,a.state=n.memoizedState,s=r.getDerivedStateFromProps,typeof s==\"function\"&&(Vi(n,r,s,t),a.state=n.memoizedState),typeof r.getDerivedStateFromProps==\"function\"||typeof a.getSnapshotBeforeUpdate==\"function\"||typeof a.UNSAFE_componentWillMount!=\"function\"&&typeof a.componentWillMount!=\"function\"||(s=a.state,typeof a.componentWillMount==\"function\"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==\"function\"&&a.UNSAFE_componentWillMount(),s!==a.state&&Ui.enqueueReplaceState(a,a.state,null),El(n,t,a,l),Cl(),a.state=n.memoizedState),typeof a.componentDidMount==\"function\"&&(n.flags|=4194308),t=!0}else if(e===null){a=n.stateNode;var o=n.memoizedProps,p=dt(r,o);a.props=p;var j=a.context,_=r.contextType;s=Tt,typeof _==\"object\"&&_!==null&&(s=cn(_));var O=r.getDerivedStateFromProps;_=typeof O==\"function\"||typeof a.getSnapshotBeforeUpdate==\"function\",o=n.pendingProps!==o,_||typeof a.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof a.componentWillReceiveProps!=\"function\"||(o||j!==s)&&id(n,a,t,s),Pr=!1;var N=n.memoizedState;a.state=N,El(n,t,a,l),Cl(),j=n.memoizedState,o||N!==j||Pr?(typeof O==\"function\"&&(Vi(n,r,O,t),j=n.memoizedState),(p=Pr||sd(n,r,p,t,N,j,s))?(_||typeof a.UNSAFE_componentWillMount!=\"function\"&&typeof a.componentWillMount!=\"function\"||(typeof a.componentWillMount==\"function\"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==\"function\"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==\"function\"&&(n.flags|=4194308)):(typeof a.componentDidMount==\"function\"&&(n.flags|=4194308),n.memoizedProps=t,n.memoizedState=j),a.props=t,a.state=j,a.context=s,t=p):(typeof a.componentDidMount==\"function\"&&(n.flags|=4194308),t=!1)}else{a=n.stateNode,xi(e,n),s=n.memoizedProps,_=dt(r,s),a.props=_,O=n.pendingProps,N=a.context,j=r.contextType,p=Tt,typeof j==\"object\"&&j!==null&&(p=cn(j)),o=r.getDerivedStateFromProps,(j=typeof o==\"function\"||typeof a.getSnapshotBeforeUpdate==\"function\")||typeof a.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof a.componentWillReceiveProps!=\"function\"||(s!==O||N!==p)&&id(n,a,t,p),Pr=!1,N=n.memoizedState,a.state=N,El(n,t,a,l),Cl();var P=n.memoizedState;s!==O||N!==P||Pr||e!==null&&e.dependencies!==null&&ka(e.dependencies)?(typeof o==\"function\"&&(Vi(n,r,o,t),P=n.memoizedState),(_=Pr||sd(n,r,_,t,N,P,p)||e!==null&&e.dependencies!==null&&ka(e.dependencies))?(j||typeof a.UNSAFE_componentWillUpdate!=\"function\"&&typeof a.componentWillUpdate!=\"function\"||(typeof a.componentWillUpdate==\"function\"&&a.componentWillUpdate(t,P,p),typeof a.UNSAFE_componentWillUpdate==\"function\"&&a.UNSAFE_componentWillUpdate(t,P,p)),typeof a.componentDidUpdate==\"function\"&&(n.flags|=4),typeof a.getSnapshotBeforeUpdate==\"function\"&&(n.flags|=1024)):(typeof a.componentDidUpdate!=\"function\"||s===e.memoizedProps&&N===e.memoizedState||(n.flags|=4),typeof a.getSnapshotBeforeUpdate!=\"function\"||s===e.memoizedProps&&N===e.memoizedState||(n.flags|=1024),n.memoizedProps=t,n.memoizedState=P),a.props=t,a.state=P,a.context=p,t=_):(typeof a.componentDidUpdate!=\"function\"||s===e.memoizedProps&&N===e.memoizedState||(n.flags|=4),typeof a.getSnapshotBeforeUpdate!=\"function\"||s===e.memoizedProps&&N===e.memoizedState||(n.flags|=1024),t=!1)}return a=t,$a(e,n),t=(n.flags&128)!==0,a||t?(a=n.stateNode,r=t&&typeof r.getDerivedStateFromError!=\"function\"?null:a.render(),n.flags|=1,e!==null&&t?(n.child=ct(n,e.child,null,l),n.child=ct(n,null,r,l)):un(e,n,r,l),n.memoizedState=a.state,e=n.child):e=fr(e,n,l),e}function wd(e,n,r,t){return tt(),n.flags|=256,un(e,n,r,t),n.child}var Ki={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yi(e){return{baseLanes:e,cachePool:du()}}function Gi(e,n,r){return e=e!==null?e.childLanes&~r:0,n&&(e|=On),e}function Sd(e,n,r){var t=n.pendingProps,l=!1,a=(n.flags&128)!==0,s;if((s=a)||(s=e!==null&&e.memoizedState===null?!1:(Ke.current&2)!==0),s&&(l=!0,n.flags&=-129),s=(n.flags&32)!==0,n.flags&=-33,e===null){if(ve){if(l?Tr(n):Or(n),(e=Ie)?(e=Mf(e,Vn),e=e!==null&&e.data!==\"&\"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Nr!==null?{id:Zn,overflow:er}:null,retryLane:536870912,hydrationErrors:null},r=ru(e),r.return=n,n.child=r,on=n,Ie=null)):e=null,e===null)throw Er(n);return _o(e)?n.lanes=32:n.lanes=536870912,null}var o=t.children;return t=t.fallback,l?(Or(n),l=n.mode,o=Ba({mode:\"hidden\",children:o},l),t=rt(t,l,r,null),o.return=n,t.return=n,o.sibling=t,n.child=o,t=n.child,t.memoizedState=Yi(r),t.childLanes=Gi(e,s,r),n.memoizedState=Ki,Tl(null,t)):(Tr(n),Xi(n,o))}var p=e.memoizedState;if(p!==null&&(o=p.dehydrated,o!==null)){if(a)n.flags&256?(Tr(n),n.flags&=-257,n=Ji(e,n,r)):n.memoizedState!==null?(Or(n),n.child=e.child,n.flags|=128,n=null):(Or(n),o=t.fallback,l=n.mode,t=Ba({mode:\"visible\",children:t.children},l),o=rt(o,l,r,null),o.flags|=2,t.return=n,o.return=n,t.sibling=o,n.child=t,ct(n,e.child,null,r),t=n.child,t.memoizedState=Yi(r),t.childLanes=Gi(e,s,r),n.memoizedState=Ki,n=Tl(null,t));else if(Tr(n),_o(o)){if(s=o.nextSibling&&o.nextSibling.dataset,s)var j=s.dgst;s=j,t=Error(u(419)),t.stack=\"\",t.digest=s,xl({value:t,source:null,stack:null}),n=Ji(e,n,r)}else if(Ze||Rt(e,n,r,!1),s=(r&e.childLanes)!==0,Ze||s){if(s=De,s!==null&&(t=uc(s,r),t!==0&&t!==p.retryLane))throw p.retryLane=t,nt(e,t),jn(s,e,t),Qi;Lo(o)||Ga(),n=Ji(e,n,r)}else Lo(o)?(n.flags|=192,n.child=e.child,n=null):(e=p.treeContext,Ie=Un(o.nextSibling),on=n,ve=!0,Cr=null,Vn=!1,e!==null&&au(n,e),n=Xi(n,t.children),n.flags|=4096);return n}return l?(Or(n),o=t.fallback,l=n.mode,p=e.child,j=p.sibling,t=sr(p,{mode:\"hidden\",children:t.children}),t.subtreeFlags=p.subtreeFlags&65011712,j!==null?o=sr(j,o):(o=rt(o,l,r,null),o.flags|=2),o.return=n,t.return=n,t.sibling=o,n.child=t,Tl(null,t),t=n.child,o=e.child.memoizedState,o===null?o=Yi(r):(l=o.cachePool,l!==null?(p=Xe._currentValue,l=l.parent!==p?{parent:p,pool:p}:l):l=du(),o={baseLanes:o.baseLanes|r,cachePool:l}),t.memoizedState=o,t.childLanes=Gi(e,s,r),n.memoizedState=Ki,Tl(e.child,t)):(Tr(n),r=e.child,e=r.sibling,r=sr(r,{mode:\"visible\",children:t.children}),r.return=n,r.sibling=null,e!==null&&(s=n.deletions,s===null?(n.deletions=[e],n.flags|=16):s.push(e)),n.child=r,n.memoizedState=null,r)}function Xi(e,n){return n=Ba({mode:\"visible\",children:n},e.mode),n.return=e,e.child=n}function Ba(e,n){return e=Pn(22,e,null,n),e.lanes=0,e}function Ji(e,n,r){return ct(n,e.child,null,r),e=Xi(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function jd(e,n,r){e.lanes|=n;var t=e.alternate;t!==null&&(t.lanes|=n),mi(e.return,n,r)}function Zi(e,n,r,t,l,a){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:t,tail:r,tailMode:l,treeForkCount:a}:(s.isBackwards=n,s.rendering=null,s.renderingStartTime=0,s.last=t,s.tail=r,s.tailMode=l,s.treeForkCount=a)}function Nd(e,n,r){var t=n.pendingProps,l=t.revealOrder,a=t.tail;t=t.children;var s=Ke.current,o=(s&2)!==0;if(o?(s=s&1|2,n.flags|=128):s&=1,A(Ke,s),un(e,n,t,r),t=ve?vl:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&jd(e,r,n);else if(e.tag===19)jd(e,r,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case\"forwards\":for(r=n.child,l=null;r!==null;)e=r.alternate,e!==null&&Pa(e)===null&&(l=r),r=r.sibling;r=l,r===null?(l=n.child,n.child=null):(l=r.sibling,r.sibling=null),Zi(n,!1,l,r,a,t);break;case\"backwards\":case\"unstable_legacy-backwards\":for(r=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&Pa(e)===null){n.child=l;break}e=l.sibling,l.sibling=r,r=l,l=e}Zi(n,!0,r,null,a,t);break;case\"together\":Zi(n,!1,null,null,void 0,t);break;default:n.memoizedState=null}return n.child}function fr(e,n,r){if(e!==null&&(n.dependencies=e.dependencies),Rr|=n.lanes,(r&n.childLanes)===0)if(e!==null){if(Rt(e,n,r,!1),(r&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(u(153));if(n.child!==null){for(e=n.child,r=sr(e,e.pendingProps),n.child=r,r.return=n;e.sibling!==null;)e=e.sibling,r=r.sibling=sr(e,e.pendingProps),r.return=n;r.sibling=null}return n.child}function eo(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&ka(e)))}function V0(e,n,r){switch(n.tag){case 3:te(n,n.stateNode.containerInfo),zr(n,Xe,e.memoizedState.cache),tt();break;case 27:case 5:z(n);break;case 4:te(n,n.stateNode.containerInfo);break;case 10:zr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Ni(n),null;break;case 13:var t=n.memoizedState;if(t!==null)return t.dehydrated!==null?(Tr(n),n.flags|=128,null):(r&n.child.childLanes)!==0?Sd(e,n,r):(Tr(n),e=fr(e,n,r),e!==null?e.sibling:null);Tr(n);break;case 19:var l=(e.flags&128)!==0;if(t=(r&n.childLanes)!==0,t||(Rt(e,n,r,!1),t=(r&n.childLanes)!==0),l){if(t)return Nd(e,n,r);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),A(Ke,Ke.current),t)break;return null;case 22:return n.lanes=0,bd(e,n,r,n.pendingProps);case 24:zr(n,Xe,e.memoizedState.cache)}return fr(e,n,r)}function Cd(e,n,r){if(e!==null)if(e.memoizedProps!==n.pendingProps)Ze=!0;else{if(!eo(e,r)&&(n.flags&128)===0)return Ze=!1,V0(e,n,r);Ze=(e.flags&131072)!==0}else Ze=!1,ve&&(n.flags&1048576)!==0&&lu(n,vl,n.index);switch(n.lanes=0,n.tag){case 16:e:{var t=n.pendingProps;if(e=it(n.elementType),n.type=e,typeof e==\"function\")ai(e)?(t=dt(e,t),n.tag=1,n=kd(null,n,e,t,r)):(n.tag=0,n=qi(null,n,e,t,r));else{if(e!=null){var l=e.$$typeof;if(l===V){n.tag=11,n=pd(null,n,e,t,r);break e}else if(l===ae){n.tag=14,n=hd(null,n,e,t,r);break e}}throw n=Ve(e)||e,Error(u(306,n,\"\"))}}return n;case 0:return qi(e,n,n.type,n.pendingProps,r);case 1:return t=n.type,l=dt(t,n.pendingProps),kd(e,n,t,l,r);case 3:e:{if(te(n,n.stateNode.containerInfo),e===null)throw Error(u(387));t=n.pendingProps;var a=n.memoizedState;l=a.element,xi(e,n),El(n,t,null,r);var s=n.memoizedState;if(t=s.cache,zr(n,Xe,t),t!==a.cache&&pi(n,[Xe],r,!0),Cl(),t=s.element,a.isDehydrated)if(a={element:t,isDehydrated:!1,cache:s.cache},n.updateQueue.baseState=a,n.memoizedState=a,n.flags&256){n=wd(e,n,t,r);break e}else if(t!==l){l=$n(Error(u(424)),n),xl(l),n=wd(e,n,t,r);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName===\"HTML\"?e.ownerDocument.body:e,Ie=Un(e.firstChild),on=n,ve=!0,Cr=null,Vn=!0,r=bu(n,null,t,r),n.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(tt(),t===l){n=fr(e,n,r);break e}un(e,n,t,r)}n=n.child}return n;case 26:return $a(e,n),e===null?(r=$f(n.type,null,n.pendingProps,null))?n.memoizedState=r:ve||(r=n.type,e=n.pendingProps,t=as(ue.current).createElement(r),t[sn]=n,t[yn]=e,dn(t,r,e),ln(t),n.stateNode=t):n.memoizedState=$f(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return z(n),e===null&&ve&&(t=n.stateNode=Df(n.type,n.pendingProps,ue.current),on=n,Vn=!0,l=Ie,Br(n.type)?(To=l,Ie=Un(t.firstChild)):Ie=l),un(e,n,n.pendingProps.children,r),$a(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&ve&&((l=t=Ie)&&(t=bh(t,n.type,n.pendingProps,Vn),t!==null?(n.stateNode=t,on=n,Ie=Un(t.firstChild),Vn=!1,l=!0):l=!1),l||Er(n)),z(n),l=n.type,a=n.pendingProps,s=e!==null?e.memoizedProps:null,t=a.children,Eo(l,a)?t=null:s!==null&&Eo(l,s)&&(n.flags|=32),n.memoizedState!==null&&(l=Ei(e,n,M0,null,null,r),ql._currentValue=l),$a(e,n),un(e,n,t,r),n.child;case 6:return e===null&&ve&&((e=r=Ie)&&(r=yh(r,n.pendingProps,Vn),r!==null?(n.stateNode=r,on=n,Ie=null,e=!0):e=!1),e||Er(n)),null;case 13:return Sd(e,n,r);case 4:return te(n,n.stateNode.containerInfo),t=n.pendingProps,e===null?n.child=ct(n,null,t,r):un(e,n,t,r),n.child;case 11:return pd(e,n,n.type,n.pendingProps,r);case 7:return un(e,n,n.pendingProps,r),n.child;case 8:return un(e,n,n.pendingProps.children,r),n.child;case 12:return un(e,n,n.pendingProps.children,r),n.child;case 10:return t=n.pendingProps,zr(n,n.type,t.value),un(e,n,t.children,r),n.child;case 9:return l=n.type._context,t=n.pendingProps.children,at(n),l=cn(l),t=t(l),n.flags|=1,un(e,n,t,r),n.child;case 14:return hd(e,n,n.type,n.pendingProps,r);case 15:return gd(e,n,n.type,n.pendingProps,r);case 19:return Nd(e,n,r);case 31:return H0(e,n,r);case 22:return bd(e,n,r,n.pendingProps);case 24:return at(n),t=cn(Xe),e===null?(l=bi(),l===null&&(l=De,a=hi(),l.pooledCache=a,a.refCount++,a!==null&&(l.pooledCacheLanes|=r),l=a),n.memoizedState={parent:t,cache:l},vi(n),zr(n,Xe,l)):((e.lanes&r)!==0&&(xi(e,n),El(n,null,null,r),Cl()),l=e.memoizedState,a=n.memoizedState,l.parent!==t?(l={parent:t,cache:t},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),zr(n,Xe,t)):(t=a.cache,zr(n,Xe,t),t!==l.cache&&pi(n,[Xe],r,!0))),un(e,n,n.pendingProps.children,r),n.child;case 29:throw n.pendingProps}throw Error(u(156,n.tag))}function mr(e){e.flags|=4}function no(e,n,r,t,l){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(Zd())e.flags|=8192;else throw ot=Na,yi}else e.flags&=-16777217}function Ed(e,n){if(n.type!==\"stylesheet\"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(n))if(Zd())e.flags|=8192;else throw ot=Na,yi}function Ha(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?ic():536870912,e.lanes|=n,Kt|=n)}function Ol(e,n){if(!ve)switch(e.tailMode){case\"hidden\":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e.tail=null:r.sibling=null;break;case\"collapsed\":r=e.tail;for(var t=null;r!==null;)r.alternate!==null&&(t=r),r=r.sibling;t===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:t.sibling=null}}function $e(e){var n=e.alternate!==null&&e.alternate.child===e.child,r=0,t=0;if(n)for(var l=e.child;l!==null;)r|=l.lanes|l.childLanes,t|=l.subtreeFlags&65011712,t|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)r|=l.lanes|l.childLanes,t|=l.subtreeFlags,t|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=t,e.childLanes=r,n}function U0(e,n,r){var t=n.pendingProps;switch(ci(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return r=n.stateNode,t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),cr(Xe),Pe(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Ft(n)?mr(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,di())),$e(n),null;case 26:var l=n.type,a=n.memoizedState;return e===null?(mr(n),a!==null?($e(n),Ed(n,a)):($e(n),no(n,l,null,t,r))):a?a!==e.memoizedState?(mr(n),$e(n),Ed(n,a)):($e(n),n.flags&=-16777217):(e=e.memoizedProps,e!==t&&mr(n),$e(n),no(n,l,e,t,r)),null;case 27:if(U(n),r=ue.current,l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==t&&mr(n);else{if(!t){if(n.stateNode===null)throw Error(u(166));return $e(n),null}e=H.current,Ft(n)?su(n,e):(e=Df(l,t,r),n.stateNode=e,mr(n))}return $e(n),null;case 5:if(U(n),l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==t&&mr(n);else{if(!t){if(n.stateNode===null)throw Error(u(166));return $e(n),null}if(a=H.current,Ft(n))su(n,a);else{var s=as(ue.current);switch(a){case 1:a=s.createElementNS(\"http://www.w3.org/2000/svg\",l);break;case 2:a=s.createElementNS(\"http://www.w3.org/1998/Math/MathML\",l);break;default:switch(l){case\"svg\":a=s.createElementNS(\"http://www.w3.org/2000/svg\",l);break;case\"math\":a=s.createElementNS(\"http://www.w3.org/1998/Math/MathML\",l);break;case\"script\":a=s.createElement(\"div\"),a.innerHTML=\"<script><\\/script>\",a=a.removeChild(a.firstChild);break;case\"select\":a=typeof t.is==\"string\"?s.createElement(\"select\",{is:t.is}):s.createElement(\"select\"),t.multiple?a.multiple=!0:t.size&&(a.size=t.size);break;default:a=typeof t.is==\"string\"?s.createElement(l,{is:t.is}):s.createElement(l)}}a[sn]=n,a[yn]=t;e:for(s=n.child;s!==null;){if(s.tag===5||s.tag===6)a.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break e;for(;s.sibling===null;){if(s.return===null||s.return===n)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}n.stateNode=a;e:switch(dn(a,l,t),l){case\"button\":case\"input\":case\"select\":case\"textarea\":t=!!t.autoFocus;break e;case\"img\":t=!0;break e;default:t=!1}t&&mr(n)}}return $e(n),no(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,r),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==t&&mr(n);else{if(typeof t!=\"string\"&&n.stateNode===null)throw Error(u(166));if(e=ue.current,Ft(n)){if(e=n.stateNode,r=n.memoizedProps,t=null,l=on,l!==null)switch(l.tag){case 27:case 5:t=l.memoizedProps}e[sn]=n,e=!!(e.nodeValue===r||t!==null&&t.suppressHydrationWarning===!0||Cf(e.nodeValue,r)),e||Er(n,!0)}else e=as(e).createTextNode(t),e[sn]=n,n.stateNode=e}return $e(n),null;case 31:if(r=n.memoizedState,e===null||e.memoizedState!==null){if(t=Ft(n),r!==null){if(e===null){if(!t)throw Error(u(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[sn]=n}else tt(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),e=!1}else r=di(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e)return n.flags&256?(_n(n),n):(_n(n),null);if((n.flags&128)!==0)throw Error(u(558))}return $e(n),null;case 13:if(t=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Ft(n),t!==null&&t.dehydrated!==null){if(e===null){if(!l)throw Error(u(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(u(317));l[sn]=n}else tt(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),l=!1}else l=di(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(_n(n),n):(_n(n),null)}return _n(n),(n.flags&128)!==0?(n.lanes=r,n):(r=t!==null,e=e!==null&&e.memoizedState!==null,r&&(t=n.child,l=null,t.alternate!==null&&t.alternate.memoizedState!==null&&t.alternate.memoizedState.cachePool!==null&&(l=t.alternate.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==l&&(t.flags|=2048)),r!==e&&r&&(n.child.flags|=8192),Ha(n,n.updateQueue),$e(n),null);case 4:return Pe(),e===null&&wo(n.stateNode.containerInfo),$e(n),null;case 10:return cr(n.type),$e(n),null;case 19:if(M(Ke),t=n.memoizedState,t===null)return $e(n),null;if(l=(n.flags&128)!==0,a=t.rendering,a===null)if(l)Ol(t,!1);else{if(We!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(a=Pa(e),a!==null){for(n.flags|=128,Ol(t,!1),e=a.updateQueue,n.updateQueue=e,Ha(n,e),n.subtreeFlags=0,e=r,r=n.child;r!==null;)nu(r,e),r=r.sibling;return A(Ke,Ke.current&1|2),ve&&ir(n,t.treeForkCount),n.child}e=e.sibling}t.tail!==null&&Nn()>qa&&(n.flags|=128,l=!0,Ol(t,!1),n.lanes=4194304)}else{if(!l)if(e=Pa(a),e!==null){if(n.flags|=128,l=!0,e=e.updateQueue,n.updateQueue=e,Ha(n,e),Ol(t,!0),t.tail===null&&t.tailMode===\"hidden\"&&!a.alternate&&!ve)return $e(n),null}else 2*Nn()-t.renderingStartTime>qa&&r!==536870912&&(n.flags|=128,l=!0,Ol(t,!1),n.lanes=4194304);t.isBackwards?(a.sibling=n.child,n.child=a):(e=t.last,e!==null?e.sibling=a:n.child=a,t.last=a)}return t.tail!==null?(e=t.tail,t.rendering=e,t.tail=e.sibling,t.renderingStartTime=Nn(),e.sibling=null,r=Ke.current,A(Ke,l?r&1|2:r&1),ve&&ir(n,t.treeForkCount),e):($e(n),null);case 22:case 23:return _n(n),ji(),t=n.memoizedState!==null,e!==null?e.memoizedState!==null!==t&&(n.flags|=8192):t&&(n.flags|=8192),t?(r&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),r=n.updateQueue,r!==null&&Ha(n,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==r&&(n.flags|=2048),e!==null&&M(st),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),cr(Xe),$e(n),null;case 25:return null;case 30:return null}throw Error(u(156,n.tag))}function W0(e,n){switch(ci(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return cr(Xe),Pe(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return U(n),null;case 31:if(n.memoizedState!==null){if(_n(n),n.alternate===null)throw Error(u(340));tt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(_n(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(u(340));tt()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return M(Ke),null;case 4:return Pe(),null;case 10:return cr(n.type),null;case 22:case 23:return _n(n),ji(),e!==null&&M(st),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return cr(Xe),null;case 25:return null;default:return null}}function zd(e,n){switch(ci(n),n.tag){case 3:cr(Xe),Pe();break;case 26:case 27:case 5:U(n);break;case 4:Pe();break;case 31:n.memoizedState!==null&&_n(n);break;case 13:_n(n);break;case 19:M(Ke);break;case 10:cr(n.type);break;case 22:case 23:_n(n),ji(),e!==null&&M(st);break;case 24:cr(Xe)}}function Ml(e,n){try{var r=n.updateQueue,t=r!==null?r.lastEffect:null;if(t!==null){var l=t.next;r=l;do{if((r.tag&e)===e){t=void 0;var a=r.create,s=r.inst;t=a(),s.destroy=t}r=r.next}while(r!==l)}}catch(o){_e(n,n.return,o)}}function Mr(e,n,r){try{var t=n.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var a=l.next;t=a;do{if((t.tag&e)===e){var s=t.inst,o=s.destroy;if(o!==void 0){s.destroy=void 0,l=n;var p=r,j=o;try{j()}catch(_){_e(l,p,_)}}}t=t.next}while(t!==a)}}catch(_){_e(n,n.return,_)}}function Pd(e){var n=e.updateQueue;if(n!==null){var r=e.stateNode;try{vu(n,r)}catch(t){_e(e,e.return,t)}}}function Ld(e,n,r){r.props=dt(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(t){_e(e,n,t)}}function Fl(e,n){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var t=e.stateNode;break;case 30:t=e.stateNode;break;default:t=e.stateNode}typeof r==\"function\"?e.refCleanup=r(t):r.current=t}}catch(l){_e(e,n,l)}}function nr(e,n){var r=e.ref,t=e.refCleanup;if(r!==null)if(typeof t==\"function\")try{t()}catch(l){_e(e,n,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r==\"function\")try{r(null)}catch(l){_e(e,n,l)}else r.current=null}function _d(e){var n=e.type,r=e.memoizedProps,t=e.stateNode;try{e:switch(n){case\"button\":case\"input\":case\"select\":case\"textarea\":r.autoFocus&&t.focus();break e;case\"img\":r.src?t.src=r.src:r.srcSet&&(t.srcset=r.srcSet)}}catch(l){_e(e,e.return,l)}}function ro(e,n,r){try{var t=e.stateNode;dh(t,e.type,r,n),t[yn]=n}catch(l){_e(e,e.return,l)}}function Td(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Br(e.type)||e.tag===4}function to(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Td(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Br(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function lo(e,n,r){var t=e.tag;if(t===5||t===6)e=e.stateNode,n?(r.nodeType===9?r.body:r.nodeName===\"HTML\"?r.ownerDocument.body:r).insertBefore(e,n):(n=r.nodeType===9?r.body:r.nodeName===\"HTML\"?r.ownerDocument.body:r,n.appendChild(e),r=r._reactRootContainer,r!=null||n.onclick!==null||(n.onclick=lr));else if(t!==4&&(t===27&&Br(e.type)&&(r=e.stateNode,n=null),e=e.child,e!==null))for(lo(e,n,r),e=e.sibling;e!==null;)lo(e,n,r),e=e.sibling}function Va(e,n,r){var t=e.tag;if(t===5||t===6)e=e.stateNode,n?r.insertBefore(e,n):r.appendChild(e);else if(t!==4&&(t===27&&Br(e.type)&&(r=e.stateNode),e=e.child,e!==null))for(Va(e,n,r),e=e.sibling;e!==null;)Va(e,n,r),e=e.sibling}function Od(e){var n=e.stateNode,r=e.memoizedProps;try{for(var t=e.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);dn(n,t,r),n[sn]=e,n[yn]=r}catch(a){_e(e,e.return,a)}}var pr=!1,en=!1,ao=!1,Md=typeof WeakSet==\"function\"?WeakSet:Set,an=null;function Q0(e,n){if(e=e.containerInfo,No=fs,e=Qc(e),Js(e)){if(\"selectionStart\"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var t=r.getSelection&&r.getSelection();if(t&&t.rangeCount!==0){r=t.anchorNode;var l=t.anchorOffset,a=t.focusNode;t=t.focusOffset;try{r.nodeType,a.nodeType}catch{r=null;break e}var s=0,o=-1,p=-1,j=0,_=0,O=e,N=null;n:for(;;){for(var P;O!==r||l!==0&&O.nodeType!==3||(o=s+l),O!==a||t!==0&&O.nodeType!==3||(p=s+t),O.nodeType===3&&(s+=O.nodeValue.length),(P=O.firstChild)!==null;)N=O,O=P;for(;;){if(O===e)break n;if(N===r&&++j===l&&(o=s),N===a&&++_===t&&(p=s),(P=O.nextSibling)!==null)break;O=N,N=O.parentNode}O=P}r=o===-1||p===-1?null:{start:o,end:p}}else r=null}r=r||{start:0,end:0}}else r=null;for(Co={focusedElem:e,selectionRange:r},fs=!1,an=n;an!==null;)if(n=an,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,an=e;else for(;an!==null;){switch(n=an,a=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(r=0;r<e.length;r++)l=e[r],l.ref.impl=l.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&a!==null){e=void 0,r=n,l=a.memoizedProps,a=a.memoizedState,t=r.stateNode;try{var Q=dt(r.type,l);e=t.getSnapshotBeforeUpdate(Q,a),t.__reactInternalSnapshotBeforeUpdate=e}catch(Z){_e(r,r.return,Z)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,r=e.nodeType,r===9)Po(e);else if(r===1)switch(e.nodeName){case\"HEAD\":case\"HTML\":case\"BODY\":Po(e);break;default:e.textContent=\"\"}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(u(163))}if(e=n.sibling,e!==null){e.return=n.return,an=e;break}an=n.return}}function Fd(e,n,r){var t=r.flags;switch(r.tag){case 0:case 11:case 15:gr(e,r),t&4&&Ml(5,r);break;case 1:if(gr(e,r),t&4)if(e=r.stateNode,n===null)try{e.componentDidMount()}catch(s){_e(r,r.return,s)}else{var l=dt(r.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(l,n,e.__reactInternalSnapshotBeforeUpdate)}catch(s){_e(r,r.return,s)}}t&64&&Pd(r),t&512&&Fl(r,r.return);break;case 3:if(gr(e,r),t&64&&(e=r.updateQueue,e!==null)){if(n=null,r.child!==null)switch(r.child.tag){case 27:case 5:n=r.child.stateNode;break;case 1:n=r.child.stateNode}try{vu(e,n)}catch(s){_e(r,r.return,s)}}break;case 27:n===null&&t&4&&Od(r);case 26:case 5:gr(e,r),n===null&&t&4&&_d(r),t&512&&Fl(r,r.return);break;case 12:gr(e,r);break;case 31:gr(e,r),t&4&&Ad(e,r);break;case 13:gr(e,r),t&4&&Id(e,r),t&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=nh.bind(null,r),vh(e,r))));break;case 22:if(t=r.memoizedState!==null||pr,!t){n=n!==null&&n.memoizedState!==null||en,l=pr;var a=en;pr=t,(en=n)&&!a?br(e,r,(r.subtreeFlags&8772)!==0):gr(e,r),pr=l,en=a}break;case 30:break;default:gr(e,r)}}function Rd(e){var n=e.alternate;n!==null&&(e.alternate=null,Rd(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Fs(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Be=null,xn=!1;function hr(e,n,r){for(r=r.child;r!==null;)Dd(e,n,r),r=r.sibling}function Dd(e,n,r){if(Cn&&typeof Cn.onCommitFiberUnmount==\"function\")try{Cn.onCommitFiberUnmount(sl,r)}catch{}switch(r.tag){case 26:en||nr(r,n),hr(e,n,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:en||nr(r,n);var t=Be,l=xn;Br(r.type)&&(Be=r.stateNode,xn=!1),hr(e,n,r),Ul(r.stateNode),Be=t,xn=l;break;case 5:en||nr(r,n);case 6:if(t=Be,l=xn,Be=null,hr(e,n,r),Be=t,xn=l,Be!==null)if(xn)try{(Be.nodeType===9?Be.body:Be.nodeName===\"HTML\"?Be.ownerDocument.body:Be).removeChild(r.stateNode)}catch(a){_e(r,n,a)}else try{Be.removeChild(r.stateNode)}catch(a){_e(r,n,a)}break;case 18:Be!==null&&(xn?(e=Be,Tf(e.nodeType===9?e.body:e.nodeName===\"HTML\"?e.ownerDocument.body:e,r.stateNode),rl(e)):Tf(Be,r.stateNode));break;case 4:t=Be,l=xn,Be=r.stateNode.containerInfo,xn=!0,hr(e,n,r),Be=t,xn=l;break;case 0:case 11:case 14:case 15:Mr(2,r,n),en||Mr(4,r,n),hr(e,n,r);break;case 1:en||(nr(r,n),t=r.stateNode,typeof t.componentWillUnmount==\"function\"&&Ld(r,n,t)),hr(e,n,r);break;case 21:hr(e,n,r);break;case 22:en=(t=en)||r.memoizedState!==null,hr(e,n,r),en=t;break;default:hr(e,n,r)}}function Ad(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{rl(e)}catch(r){_e(n,n.return,r)}}}function Id(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{rl(e)}catch(r){_e(n,n.return,r)}}function q0(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Md),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Md),n;default:throw Error(u(435,e.tag))}}function Ua(e,n){var r=q0(e);n.forEach(function(t){if(!r.has(t)){r.add(t);var l=rh.bind(null,e,t);t.then(l,l)}})}function kn(e,n){var r=n.deletions;if(r!==null)for(var t=0;t<r.length;t++){var l=r[t],a=e,s=n,o=s;e:for(;o!==null;){switch(o.tag){case 27:if(Br(o.type)){Be=o.stateNode,xn=!1;break e}break;case 5:Be=o.stateNode,xn=!1;break e;case 3:case 4:Be=o.stateNode.containerInfo,xn=!0;break e}o=o.return}if(Be===null)throw Error(u(160));Dd(a,s,l),Be=null,xn=!1,a=l.alternate,a!==null&&(a.return=null),l.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)$d(n,e),n=n.sibling}var Yn=null;function $d(e,n){var r=e.alternate,t=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:kn(n,e),wn(e),t&4&&(Mr(3,e,e.return),Ml(3,e),Mr(5,e,e.return));break;case 1:kn(n,e),wn(e),t&512&&(en||r===null||nr(r,r.return)),t&64&&pr&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?t:r.concat(t))));break;case 26:var l=Yn;if(kn(n,e),wn(e),t&512&&(en||r===null||nr(r,r.return)),t&4){var a=r!==null?r.memoizedState:null;if(t=e.memoizedState,r===null)if(t===null)if(e.stateNode===null){e:{t=e.type,r=e.memoizedProps,l=l.ownerDocument||l;n:switch(t){case\"title\":a=l.getElementsByTagName(\"title\")[0],(!a||a[cl]||a[sn]||a.namespaceURI===\"http://www.w3.org/2000/svg\"||a.hasAttribute(\"itemprop\"))&&(a=l.createElement(t),l.head.insertBefore(a,l.querySelector(\"head > title\"))),dn(a,t,r),a[sn]=e,ln(a),t=a;break e;case\"link\":var s=Vf(\"link\",\"href\",l).get(t+(r.href||\"\"));if(s){for(var o=0;o<s.length;o++)if(a=s[o],a.getAttribute(\"href\")===(r.href==null||r.href===\"\"?null:r.href)&&a.getAttribute(\"rel\")===(r.rel==null?null:r.rel)&&a.getAttribute(\"title\")===(r.title==null?null:r.title)&&a.getAttribute(\"crossorigin\")===(r.crossOrigin==null?null:r.crossOrigin)){s.splice(o,1);break n}}a=l.createElement(t),dn(a,t,r),l.head.appendChild(a);break;case\"meta\":if(s=Vf(\"meta\",\"content\",l).get(t+(r.content||\"\"))){for(o=0;o<s.length;o++)if(a=s[o],a.getAttribute(\"content\")===(r.content==null?null:\"\"+r.content)&&a.getAttribute(\"name\")===(r.name==null?null:r.name)&&a.getAttribute(\"property\")===(r.property==null?null:r.property)&&a.getAttribute(\"http-equiv\")===(r.httpEquiv==null?null:r.httpEquiv)&&a.getAttribute(\"charset\")===(r.charSet==null?null:r.charSet)){s.splice(o,1);break n}}a=l.createElement(t),dn(a,t,r),l.head.appendChild(a);break;default:throw Error(u(468,t))}a[sn]=e,ln(a),t=a}e.stateNode=t}else Uf(l,e.type,e.stateNode);else e.stateNode=Hf(l,t,e.memoizedProps);else a!==t?(a===null?r.stateNode!==null&&(r=r.stateNode,r.parentNode.removeChild(r)):a.count--,t===null?Uf(l,e.type,e.stateNode):Hf(l,t,e.memoizedProps)):t===null&&e.stateNode!==null&&ro(e,e.memoizedProps,r.memoizedProps)}break;case 27:kn(n,e),wn(e),t&512&&(en||r===null||nr(r,r.return)),r!==null&&t&4&&ro(e,e.memoizedProps,r.memoizedProps);break;case 5:if(kn(n,e),wn(e),t&512&&(en||r===null||nr(r,r.return)),e.flags&32){l=e.stateNode;try{jt(l,\"\")}catch(Q){_e(e,e.return,Q)}}t&4&&e.stateNode!=null&&(l=e.memoizedProps,ro(e,l,r!==null?r.memoizedProps:l)),t&1024&&(ao=!0);break;case 6:if(kn(n,e),wn(e),t&4){if(e.stateNode===null)throw Error(u(162));t=e.memoizedProps,r=e.stateNode;try{r.nodeValue=t}catch(Q){_e(e,e.return,Q)}}break;case 3:if(os=null,l=Yn,Yn=ss(n.containerInfo),kn(n,e),Yn=l,wn(e),t&4&&r!==null&&r.memoizedState.isDehydrated)try{rl(n.containerInfo)}catch(Q){_e(e,e.return,Q)}ao&&(ao=!1,Bd(e));break;case 4:t=Yn,Yn=ss(e.stateNode.containerInfo),kn(n,e),wn(e),Yn=t;break;case 12:kn(n,e),wn(e);break;case 31:kn(n,e),wn(e),t&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ua(e,t)));break;case 13:kn(n,e),wn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Qa=Nn()),t&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ua(e,t)));break;case 22:l=e.memoizedState!==null;var p=r!==null&&r.memoizedState!==null,j=pr,_=en;if(pr=j||l,en=_||p,kn(n,e),en=_,pr=j,wn(e),t&8192)e:for(n=e.stateNode,n._visibility=l?n._visibility&-2:n._visibility|1,l&&(r===null||p||pr||en||ft(e)),r=null,n=e;;){if(n.tag===5||n.tag===26){if(r===null){p=r=n;try{if(a=p.stateNode,l)s=a.style,typeof s.setProperty==\"function\"?s.setProperty(\"display\",\"none\",\"important\"):s.display=\"none\";else{o=p.stateNode;var O=p.memoizedProps.style,N=O!=null&&O.hasOwnProperty(\"display\")?O.display:null;o.style.display=N==null||typeof N==\"boolean\"?\"\":(\"\"+N).trim()}}catch(Q){_e(p,p.return,Q)}}}else if(n.tag===6){if(r===null){p=n;try{p.stateNode.nodeValue=l?\"\":p.memoizedProps}catch(Q){_e(p,p.return,Q)}}}else if(n.tag===18){if(r===null){p=n;try{var P=p.stateNode;l?Of(P,!0):Of(p.stateNode,!1)}catch(Q){_e(p,p.return,Q)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;r===n&&(r=null),n=n.return}r===n&&(r=null),n.sibling.return=n.return,n=n.sibling}t&4&&(t=e.updateQueue,t!==null&&(r=t.retryQueue,r!==null&&(t.retryQueue=null,Ua(e,r))));break;case 19:kn(n,e),wn(e),t&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ua(e,t)));break;case 30:break;case 21:break;default:kn(n,e),wn(e)}}function wn(e){var n=e.flags;if(n&2){try{for(var r,t=e.return;t!==null;){if(Td(t)){r=t;break}t=t.return}if(r==null)throw Error(u(160));switch(r.tag){case 27:var l=r.stateNode,a=to(e);Va(e,a,l);break;case 5:var s=r.stateNode;r.flags&32&&(jt(s,\"\"),r.flags&=-33);var o=to(e);Va(e,o,s);break;case 3:case 4:var p=r.stateNode.containerInfo,j=to(e);lo(e,j,p);break;default:throw Error(u(161))}}catch(_){_e(e,e.return,_)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Bd(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Bd(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function gr(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Fd(e,n.alternate,n),n=n.sibling}function ft(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Mr(4,n,n.return),ft(n);break;case 1:nr(n,n.return);var r=n.stateNode;typeof r.componentWillUnmount==\"function\"&&Ld(n,n.return,r),ft(n);break;case 27:Ul(n.stateNode);case 26:case 5:nr(n,n.return),ft(n);break;case 22:n.memoizedState===null&&ft(n);break;case 30:ft(n);break;default:ft(n)}e=e.sibling}}function br(e,n,r){for(r=r&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var t=n.alternate,l=e,a=n,s=a.flags;switch(a.tag){case 0:case 11:case 15:br(l,a,r),Ml(4,a);break;case 1:if(br(l,a,r),t=a,l=t.stateNode,typeof l.componentDidMount==\"function\")try{l.componentDidMount()}catch(j){_e(t,t.return,j)}if(t=a,l=t.updateQueue,l!==null){var o=t.stateNode;try{var p=l.shared.hiddenCallbacks;if(p!==null)for(l.shared.hiddenCallbacks=null,l=0;l<p.length;l++)yu(p[l],o)}catch(j){_e(t,t.return,j)}}r&&s&64&&Pd(a),Fl(a,a.return);break;case 27:Od(a);case 26:case 5:br(l,a,r),r&&t===null&&s&4&&_d(a),Fl(a,a.return);break;case 12:br(l,a,r);break;case 31:br(l,a,r),r&&s&4&&Ad(l,a);break;case 13:br(l,a,r),r&&s&4&&Id(l,a);break;case 22:a.memoizedState===null&&br(l,a,r),Fl(a,a.return);break;case 30:break;default:br(l,a,r)}n=n.sibling}}function so(e,n){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&kl(r))}function io(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&kl(e))}function Gn(e,n,r,t){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Hd(e,n,r,t),n=n.sibling}function Hd(e,n,r,t){var l=n.flags;switch(n.tag){case 0:case 11:case 15:Gn(e,n,r,t),l&2048&&Ml(9,n);break;case 1:Gn(e,n,r,t);break;case 3:Gn(e,n,r,t),l&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&kl(e)));break;case 12:if(l&2048){Gn(e,n,r,t),e=n.stateNode;try{var a=n.memoizedProps,s=a.id,o=a.onPostCommit;typeof o==\"function\"&&o(s,n.alternate===null?\"mount\":\"update\",e.passiveEffectDuration,-0)}catch(p){_e(n,n.return,p)}}else Gn(e,n,r,t);break;case 31:Gn(e,n,r,t);break;case 13:Gn(e,n,r,t);break;case 23:break;case 22:a=n.stateNode,s=n.alternate,n.memoizedState!==null?a._visibility&2?Gn(e,n,r,t):Rl(e,n):a._visibility&2?Gn(e,n,r,t):(a._visibility|=2,Wt(e,n,r,t,(n.subtreeFlags&10256)!==0||!1)),l&2048&&so(s,n);break;case 24:Gn(e,n,r,t),l&2048&&io(n.alternate,n);break;default:Gn(e,n,r,t)}}function Wt(e,n,r,t,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var a=e,s=n,o=r,p=t,j=s.flags;switch(s.tag){case 0:case 11:case 15:Wt(a,s,o,p,l),Ml(8,s);break;case 23:break;case 22:var _=s.stateNode;s.memoizedState!==null?_._visibility&2?Wt(a,s,o,p,l):Rl(a,s):(_._visibility|=2,Wt(a,s,o,p,l)),l&&j&2048&&so(s.alternate,s);break;case 24:Wt(a,s,o,p,l),l&&j&2048&&io(s.alternate,s);break;default:Wt(a,s,o,p,l)}n=n.sibling}}function Rl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var r=e,t=n,l=t.flags;switch(t.tag){case 22:Rl(r,t),l&2048&&so(t.alternate,t);break;case 24:Rl(r,t),l&2048&&io(t.alternate,t);break;default:Rl(r,t)}n=n.sibling}}var Dl=8192;function Qt(e,n,r){if(e.subtreeFlags&Dl)for(e=e.child;e!==null;)Vd(e,n,r),e=e.sibling}function Vd(e,n,r){switch(e.tag){case 26:Qt(e,n,r),e.flags&Dl&&e.memoizedState!==null&&_h(r,Yn,e.memoizedState,e.memoizedProps);break;case 5:Qt(e,n,r);break;case 3:case 4:var t=Yn;Yn=ss(e.stateNode.containerInfo),Qt(e,n,r),Yn=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=Dl,Dl=16777216,Qt(e,n,r),Dl=t):Qt(e,n,r));break;default:Qt(e,n,r)}}function Ud(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Al(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var t=n[r];an=t,Qd(t,e)}Ud(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Wd(e),e=e.sibling}function Wd(e){switch(e.tag){case 0:case 11:case 15:Al(e),e.flags&2048&&Mr(9,e,e.return);break;case 3:Al(e);break;case 12:Al(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Wa(e)):Al(e);break;default:Al(e)}}function Wa(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var r=0;r<n.length;r++){var t=n[r];an=t,Qd(t,e)}Ud(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Mr(8,n,n.return),Wa(n);break;case 22:r=n.stateNode,r._visibility&2&&(r._visibility&=-3,Wa(n));break;default:Wa(n)}e=e.sibling}}function Qd(e,n){for(;an!==null;){var r=an;switch(r.tag){case 0:case 11:case 15:Mr(8,r,n);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var t=r.memoizedState.cachePool.pool;t!=null&&t.refCount++}break;case 24:kl(r.memoizedState.cache)}if(t=r.child,t!==null)t.return=r,an=t;else e:for(r=e;an!==null;){t=an;var l=t.sibling,a=t.return;if(Rd(t),t===r){an=null;break e}if(l!==null){l.return=a,an=l;break e}an=a}}}var K0={getCacheForType:function(e){var n=cn(Xe),r=n.data.get(e);return r===void 0&&(r=e(),n.data.set(e,r)),r},cacheSignal:function(){return cn(Xe).controller.signal}},Y0=typeof WeakMap==\"function\"?WeakMap:Map,Ne=0,De=null,pe=null,be=0,Le=0,Tn=null,Fr=!1,qt=!1,oo=!1,yr=0,We=0,Rr=0,mt=0,co=0,On=0,Kt=0,Il=null,Sn=null,uo=!1,Qa=0,qd=0,qa=1/0,Ka=null,Dr=null,rn=0,Ar=null,Yt=null,vr=0,fo=0,mo=null,Kd=null,$l=0,po=null;function Mn(){return(Ne&2)!==0&&be!==0?be&-be:D.T!==null?xo():dc()}function Yd(){if(On===0)if((be&536870912)===0||ve){var e=na;na<<=1,(na&3932160)===0&&(na=262144),On=e}else On=536870912;return e=Ln.current,e!==null&&(e.flags|=32),On}function jn(e,n,r){(e===De&&(Le===2||Le===9)||e.cancelPendingCommit!==null)&&(Gt(e,0),Ir(e,be,On,!1)),ol(e,r),((Ne&2)===0||e!==De)&&(e===De&&((Ne&2)===0&&(mt|=r),We===4&&Ir(e,be,On,!1)),rr(e))}function Gd(e,n,r){if((Ne&6)!==0)throw Error(u(327));var t=!r&&(n&127)===0&&(n&e.expiredLanes)===0||il(e,n),l=t?J0(e,n):go(e,n,!0),a=t;do{if(l===0){qt&&!t&&Ir(e,n,0,!1);break}else{if(r=e.current.alternate,a&&!G0(r)){l=go(e,n,!1),a=!1;continue}if(l===2){if(a=n,e.errorRecoveryDisabledLanes&a)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){n=s;e:{var o=e;l=Il;var p=o.current.memoizedState.isDehydrated;if(p&&(Gt(o,s).flags|=256),s=go(o,s,!1),s!==2){if(oo&&!p){o.errorRecoveryDisabledLanes|=a,mt|=a,l=4;break e}a=Sn,Sn=l,a!==null&&(Sn===null?Sn=a:Sn.push.apply(Sn,a))}l=s}if(a=!1,l!==2)continue}}if(l===1){Gt(e,0),Ir(e,n,0,!0);break}e:{switch(t=e,a=l,a){case 0:case 1:throw Error(u(345));case 4:if((n&4194048)!==n)break;case 6:Ir(t,n,On,!Fr);break e;case 2:Sn=null;break;case 3:case 5:break;default:throw Error(u(329))}if((n&62914560)===n&&(l=Qa+300-Nn(),10<l)){if(Ir(t,n,On,!Fr),ta(t,0,!0)!==0)break e;vr=n,t.timeoutHandle=Lf(Xd.bind(null,t,r,Sn,Ka,uo,n,On,mt,Kt,Fr,a,\"Throttled\",-0,0),l);break e}Xd(t,r,Sn,Ka,uo,n,On,mt,Kt,Fr,a,null,-0,0)}}break}while(!0);rr(e)}function Xd(e,n,r,t,l,a,s,o,p,j,_,O,N,P){if(e.timeoutHandle=-1,O=n.subtreeFlags,O&8192||(O&16785408)===16785408){O={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:lr},Vd(n,a,O);var Q=(a&62914560)===a?Qa-Nn():(a&4194048)===a?qd-Nn():0;if(Q=Th(O,Q),Q!==null){vr=a,e.cancelPendingCommit=Q(af.bind(null,e,n,a,r,t,l,s,o,p,_,O,null,N,P)),Ir(e,a,s,!j);return}}af(e,n,a,r,t,l,s,o,p)}function G0(e){for(var n=e;;){var r=n.tag;if((r===0||r===11||r===15)&&n.flags&16384&&(r=n.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var t=0;t<r.length;t++){var l=r[t],a=l.getSnapshot;l=l.value;try{if(!zn(a(),l))return!1}catch{return!1}}if(r=n.child,n.subtreeFlags&16384&&r!==null)r.return=n,n=r;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ir(e,n,r,t){n&=~co,n&=~mt,e.suspendedLanes|=n,e.pingedLanes&=~n,t&&(e.warmLanes|=n),t=e.expirationTimes;for(var l=n;0<l;){var a=31-En(l),s=1<<a;t[a]=-1,l&=~s}r!==0&&oc(e,r,n)}function Ya(){return(Ne&6)===0?(Bl(0,!1),!1):!0}function ho(){if(pe!==null){if(Le===0)var e=pe.return;else e=pe,or=lt=null,Li(e),$t=null,Sl=0,e=pe;for(;e!==null;)zd(e.alternate,e),e=e.return;pe=null}}function Gt(e,n){var r=e.timeoutHandle;r!==-1&&(e.timeoutHandle=-1,ph(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),vr=0,ho(),De=e,pe=r=sr(e.current,null),be=n,Le=0,Tn=null,Fr=!1,qt=il(e,n),oo=!1,Kt=On=co=mt=Rr=We=0,Sn=Il=null,uo=!1,(n&8)!==0&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var l=31-En(t),a=1<<l;n|=e[l],t&=~a}return yr=n,ga(),r}function Jd(e,n){se=null,D.H=_l,n===It||n===ja?(n=pu(),Le=3):n===yi?(n=pu(),Le=4):Le=n===Qi?8:n!==null&&typeof n==\"object\"&&typeof n.then==\"function\"?6:1,Tn=n,pe===null&&(We=1,Aa(e,$n(n,e.current)))}function Zd(){var e=Ln.current;return e===null?!0:(be&4194048)===be?Kn===null:(be&62914560)===be||(be&536870912)!==0?e===Kn:!1}function ef(){var e=D.H;return D.H=_l,e===null?_l:e}function nf(){var e=D.A;return D.A=K0,e}function Ga(){We=4,Fr||(be&4194048)!==be&&Ln.current!==null||(qt=!0),(Rr&134217727)===0&&(mt&134217727)===0||De===null||Ir(De,be,On,!1)}function go(e,n,r){var t=Ne;Ne|=2;var l=ef(),a=nf();(De!==e||be!==n)&&(Ka=null,Gt(e,n)),n=!1;var s=We;e:do try{if(Le!==0&&pe!==null){var o=pe,p=Tn;switch(Le){case 8:ho(),s=6;break e;case 3:case 2:case 9:case 6:Ln.current===null&&(n=!0);var j=Le;if(Le=0,Tn=null,Xt(e,o,p,j),r&&qt){s=0;break e}break;default:j=Le,Le=0,Tn=null,Xt(e,o,p,j)}}X0(),s=We;break}catch(_){Jd(e,_)}while(!0);return n&&e.shellSuspendCounter++,or=lt=null,Ne=t,D.H=l,D.A=a,pe===null&&(De=null,be=0,ga()),s}function X0(){for(;pe!==null;)rf(pe)}function J0(e,n){var r=Ne;Ne|=2;var t=ef(),l=nf();De!==e||be!==n?(Ka=null,qa=Nn()+500,Gt(e,n)):qt=il(e,n);e:do try{if(Le!==0&&pe!==null){n=pe;var a=Tn;n:switch(Le){case 1:Le=0,Tn=null,Xt(e,n,a,1);break;case 2:case 9:if(fu(a)){Le=0,Tn=null,tf(n);break}n=function(){Le!==2&&Le!==9||De!==e||(Le=7),rr(e)},a.then(n,n);break e;case 3:Le=7;break e;case 4:Le=5;break e;case 7:fu(a)?(Le=0,Tn=null,tf(n)):(Le=0,Tn=null,Xt(e,n,a,7));break;case 5:var s=null;switch(pe.tag){case 26:s=pe.memoizedState;case 5:case 27:var o=pe;if(s?Wf(s):o.stateNode.complete){Le=0,Tn=null;var p=o.sibling;if(p!==null)pe=p;else{var j=o.return;j!==null?(pe=j,Xa(j)):pe=null}break n}}Le=0,Tn=null,Xt(e,n,a,5);break;case 6:Le=0,Tn=null,Xt(e,n,a,6);break;case 8:ho(),We=6;break e;default:throw Error(u(462))}}Z0();break}catch(_){Jd(e,_)}while(!0);return or=lt=null,D.H=t,D.A=l,Ne=r,pe!==null?0:(De=null,be=0,ga(),We)}function Z0(){for(;pe!==null&&!wp();)rf(pe)}function rf(e){var n=Cd(e.alternate,e,yr);e.memoizedProps=e.pendingProps,n===null?Xa(e):pe=n}function tf(e){var n=e,r=n.alternate;switch(n.tag){case 15:case 0:n=xd(r,n,n.pendingProps,n.type,void 0,be);break;case 11:n=xd(r,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:Li(n);default:zd(r,n),n=pe=nu(n,yr),n=Cd(r,n,yr)}e.memoizedProps=e.pendingProps,n===null?Xa(e):pe=n}function Xt(e,n,r,t){or=lt=null,Li(n),$t=null,Sl=0;var l=n.return;try{if(B0(e,l,n,r,be)){We=1,Aa(e,$n(r,e.current)),pe=null;return}}catch(a){if(l!==null)throw pe=l,a;We=1,Aa(e,$n(r,e.current)),pe=null;return}n.flags&32768?(ve||t===1?e=!0:qt||(be&536870912)!==0?e=!1:(Fr=e=!0,(t===2||t===9||t===3||t===6)&&(t=Ln.current,t!==null&&t.tag===13&&(t.flags|=16384))),lf(n,e)):Xa(n)}function Xa(e){var n=e;do{if((n.flags&32768)!==0){lf(n,Fr);return}e=n.return;var r=U0(n.alternate,n,yr);if(r!==null){pe=r;return}if(n=n.sibling,n!==null){pe=n;return}pe=n=e}while(n!==null);We===0&&(We=5)}function lf(e,n){do{var r=W0(e.alternate,e);if(r!==null){r.flags&=32767,pe=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!n&&(e=e.sibling,e!==null)){pe=e;return}pe=e=r}while(e!==null);We=6,pe=null}function af(e,n,r,t,l,a,s,o,p){e.cancelPendingCommit=null;do Ja();while(rn!==0);if((Ne&6)!==0)throw Error(u(327));if(n!==null){if(n===e.current)throw Error(u(177));if(a=n.lanes|n.childLanes,a|=ti,Tp(e,r,a,s,o,p),e===De&&(pe=De=null,be=0),Yt=n,Ar=e,vr=r,fo=a,mo=l,Kd=t,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,th(Zl,function(){return df(),null})):(e.callbackNode=null,e.callbackPriority=0),t=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||t){t=D.T,D.T=null,l=$.p,$.p=2,s=Ne,Ne|=4;try{Q0(e,n,r)}finally{Ne=s,$.p=l,D.T=t}}rn=1,sf(),of(),cf()}}function sf(){if(rn===1){rn=0;var e=Ar,n=Yt,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=D.T,D.T=null;var t=$.p;$.p=2;var l=Ne;Ne|=4;try{$d(n,e);var a=Co,s=Qc(e.containerInfo),o=a.focusedElem,p=a.selectionRange;if(s!==o&&o&&o.ownerDocument&&Wc(o.ownerDocument.documentElement,o)){if(p!==null&&Js(o)){var j=p.start,_=p.end;if(_===void 0&&(_=j),\"selectionStart\"in o)o.selectionStart=j,o.selectionEnd=Math.min(_,o.value.length);else{var O=o.ownerDocument||document,N=O&&O.defaultView||window;if(N.getSelection){var P=N.getSelection(),Q=o.textContent.length,Z=Math.min(p.start,Q),Re=p.end===void 0?Z:Math.min(p.end,Q);!P.extend&&Z>Re&&(s=Re,Re=Z,Z=s);var v=Uc(o,Z),h=Uc(o,Re);if(v&&h&&(P.rangeCount!==1||P.anchorNode!==v.node||P.anchorOffset!==v.offset||P.focusNode!==h.node||P.focusOffset!==h.offset)){var S=O.createRange();S.setStart(v.node,v.offset),P.removeAllRanges(),Z>Re?(P.addRange(S),P.extend(h.node,h.offset)):(S.setEnd(h.node,h.offset),P.addRange(S))}}}}for(O=[],P=o;P=P.parentNode;)P.nodeType===1&&O.push({element:P,left:P.scrollLeft,top:P.scrollTop});for(typeof o.focus==\"function\"&&o.focus(),o=0;o<O.length;o++){var T=O[o];T.element.scrollLeft=T.left,T.element.scrollTop=T.top}}fs=!!No,Co=No=null}finally{Ne=l,$.p=t,D.T=r}}e.current=n,rn=2}}function of(){if(rn===2){rn=0;var e=Ar,n=Yt,r=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||r){r=D.T,D.T=null;var t=$.p;$.p=2;var l=Ne;Ne|=4;try{Fd(e,n.alternate,n)}finally{Ne=l,$.p=t,D.T=r}}rn=3}}function cf(){if(rn===4||rn===3){rn=0,Sp();var e=Ar,n=Yt,r=vr,t=Kd;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?rn=5:(rn=0,Yt=Ar=null,uf(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(Dr=null),Os(r),n=n.stateNode,Cn&&typeof Cn.onCommitFiberRoot==\"function\")try{Cn.onCommitFiberRoot(sl,n,void 0,(n.current.flags&128)===128)}catch{}if(t!==null){n=D.T,l=$.p,$.p=2,D.T=null;try{for(var a=e.onRecoverableError,s=0;s<t.length;s++){var o=t[s];a(o.value,{componentStack:o.stack})}}finally{D.T=n,$.p=l}}(vr&3)!==0&&Ja(),rr(e),l=e.pendingLanes,(r&261930)!==0&&(l&42)!==0?e===po?$l++:($l=0,po=e):$l=0,Bl(0,!1)}}function uf(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,kl(n)))}function Ja(){return sf(),of(),cf(),df()}function df(){if(rn!==5)return!1;var e=Ar,n=fo;fo=0;var r=Os(vr),t=D.T,l=$.p;try{$.p=32>r?32:r,D.T=null,r=mo,mo=null;var a=Ar,s=vr;if(rn=0,Yt=Ar=null,vr=0,(Ne&6)!==0)throw Error(u(331));var o=Ne;if(Ne|=4,Wd(a.current),Hd(a,a.current,s,r),Ne=o,Bl(0,!1),Cn&&typeof Cn.onPostCommitFiberRoot==\"function\")try{Cn.onPostCommitFiberRoot(sl,a)}catch{}return!0}finally{$.p=l,D.T=t,uf(e,n)}}function ff(e,n,r){n=$n(r,n),n=Wi(e.stateNode,n,2),e=_r(e,n,2),e!==null&&(ol(e,2),rr(e))}function _e(e,n,r){if(e.tag===3)ff(e,e,r);else for(;n!==null;){if(n.tag===3){ff(n,e,r);break}else if(n.tag===1){var t=n.stateNode;if(typeof n.type.getDerivedStateFromError==\"function\"||typeof t.componentDidCatch==\"function\"&&(Dr===null||!Dr.has(t))){e=$n(r,e),r=fd(2),t=_r(n,r,2),t!==null&&(md(r,t,n,e),ol(t,2),rr(t));break}}n=n.return}}function bo(e,n,r){var t=e.pingCache;if(t===null){t=e.pingCache=new Y0;var l=new Set;t.set(n,l)}else l=t.get(n),l===void 0&&(l=new Set,t.set(n,l));l.has(r)||(oo=!0,l.add(r),e=eh.bind(null,e,n,r),n.then(e,e))}function eh(e,n,r){var t=e.pingCache;t!==null&&t.delete(n),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,De===e&&(be&r)===r&&(We===4||We===3&&(be&62914560)===be&&300>Nn()-Qa?(Ne&2)===0&&Gt(e,0):co|=r,Kt===be&&(Kt=0)),rr(e)}function mf(e,n){n===0&&(n=ic()),e=nt(e,n),e!==null&&(ol(e,n),rr(e))}function nh(e){var n=e.memoizedState,r=0;n!==null&&(r=n.retryLane),mf(e,r)}function rh(e,n){var r=0;switch(e.tag){case 31:case 13:var t=e.stateNode,l=e.memoizedState;l!==null&&(r=l.retryLane);break;case 19:t=e.stateNode;break;case 22:t=e.stateNode._retryCache;break;default:throw Error(u(314))}t!==null&&t.delete(n),mf(e,r)}function th(e,n){return Ps(e,n)}var Za=null,Jt=null,yo=!1,es=!1,vo=!1,$r=0;function rr(e){e!==Jt&&e.next===null&&(Jt===null?Za=Jt=e:Jt=Jt.next=e),es=!0,yo||(yo=!0,ah())}function Bl(e,n){if(!vo&&es){vo=!0;do for(var r=!1,t=Za;t!==null;){if(!n)if(e!==0){var l=t.pendingLanes;if(l===0)var a=0;else{var s=t.suspendedLanes,o=t.pingedLanes;a=(1<<31-En(42|e)+1)-1,a&=l&~(s&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(r=!0,bf(t,a))}else a=be,a=ta(t,t===De?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),(a&3)===0||il(t,a)||(r=!0,bf(t,a));t=t.next}while(r);vo=!1}}function lh(){pf()}function pf(){es=yo=!1;var e=0;$r!==0&&mh()&&(e=$r);for(var n=Nn(),r=null,t=Za;t!==null;){var l=t.next,a=hf(t,n);a===0?(t.next=null,r===null?Za=l:r.next=l,l===null&&(Jt=r)):(r=t,(e!==0||(a&3)!==0)&&(es=!0)),t=l}rn!==0&&rn!==5||Bl(e,!1),$r!==0&&($r=0)}function hf(e,n){for(var r=e.suspendedLanes,t=e.pingedLanes,l=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var s=31-En(a),o=1<<s,p=l[s];p===-1?((o&r)===0||(o&t)!==0)&&(l[s]=_p(o,n)):p<=n&&(e.expiredLanes|=o),a&=~o}if(n=De,r=be,r=ta(e,e===n?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),t=e.callbackNode,r===0||e===n&&(Le===2||Le===9)||e.cancelPendingCommit!==null)return t!==null&&t!==null&&Ls(t),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||il(e,r)){if(n=r&-r,n===e.callbackPriority)return n;switch(t!==null&&Ls(t),Os(r)){case 2:case 8:r=ac;break;case 32:r=Zl;break;case 268435456:r=sc;break;default:r=Zl}return t=gf.bind(null,e),r=Ps(r,t),e.callbackPriority=n,e.callbackNode=r,n}return t!==null&&t!==null&&Ls(t),e.callbackPriority=2,e.callbackNode=null,2}function gf(e,n){if(rn!==0&&rn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(Ja()&&e.callbackNode!==r)return null;var t=be;return t=ta(e,e===De?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),t===0?null:(Gd(e,t,n),hf(e,Nn()),e.callbackNode!=null&&e.callbackNode===r?gf.bind(null,e):null)}function bf(e,n){if(Ja())return null;Gd(e,n,!0)}function ah(){hh(function(){(Ne&6)!==0?Ps(lc,lh):pf()})}function xo(){if($r===0){var e=Dt;e===0&&(e=ea,ea<<=1,(ea&261888)===0&&(ea=256)),$r=e}return $r}function yf(e){return e==null||typeof e==\"symbol\"||typeof e==\"boolean\"?null:typeof e==\"function\"?e:ia(\"\"+e)}function vf(e,n){var r=n.ownerDocument.createElement(\"input\");return r.name=n.name,r.value=n.value,e.id&&r.setAttribute(\"form\",e.id),n.parentNode.insertBefore(r,n),e=new FormData(e),r.parentNode.removeChild(r),e}function sh(e,n,r,t,l){if(n===\"submit\"&&r&&r.stateNode===l){var a=yf((l[yn]||null).action),s=t.submitter;s&&(n=(n=s[yn]||null)?yf(n.formAction):s.getAttribute(\"formAction\"),n!==null&&(a=n,s=null));var o=new da(\"action\",\"action\",null,t,l);e.push({event:o,listeners:[{instance:null,listener:function(){if(t.defaultPrevented){if($r!==0){var p=s?vf(l,s):new FormData(l);Ii(r,{pending:!0,data:p,method:l.method,action:a},null,p)}}else typeof a==\"function\"&&(o.preventDefault(),p=s?vf(l,s):new FormData(l),Ii(r,{pending:!0,data:p,method:l.method,action:a},a,p))},currentTarget:l}]})}}for(rs=0;rs<ri.length;rs++)ns=ri[rs],xf=ns.toLowerCase(),kf=ns[0].toUpperCase()+ns.slice(1),qn(xf,\"on\"+kf);var ns,xf,kf,rs;qn(Yc,\"onAnimationEnd\"),qn(Gc,\"onAnimationIteration\"),qn(Xc,\"onAnimationStart\"),qn(\"dblclick\",\"onDoubleClick\"),qn(\"focusin\",\"onFocus\"),qn(\"focusout\",\"onBlur\"),qn(j0,\"onTransitionRun\"),qn(N0,\"onTransitionStart\"),qn(C0,\"onTransitionCancel\"),qn(Jc,\"onTransitionEnd\"),wt(\"onMouseEnter\",[\"mouseout\",\"mouseover\"]),wt(\"onMouseLeave\",[\"mouseout\",\"mouseover\"]),wt(\"onPointerEnter\",[\"pointerout\",\"pointerover\"]),wt(\"onPointerLeave\",[\"pointerout\",\"pointerover\"]),Xr(\"onChange\",\"change click focusin focusout input keydown keyup selectionchange\".split(\" \")),Xr(\"onSelect\",\"focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange\".split(\" \")),Xr(\"onBeforeInput\",[\"compositionend\",\"keypress\",\"textInput\",\"paste\"]),Xr(\"onCompositionEnd\",\"compositionend focusout keydown keypress keyup mousedown\".split(\" \")),Xr(\"onCompositionStart\",\"compositionstart focusout keydown keypress keyup mousedown\".split(\" \")),Xr(\"onCompositionUpdate\",\"compositionupdate focusout keydown keypress keyup mousedown\".split(\" \"));var Hl=\"abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting\".split(\" \"),ih=new Set(\"beforetoggle cancel close invalid load scroll scrollend toggle\".split(\" \").concat(Hl));function wf(e,n){n=(n&4)!==0;for(var r=0;r<e.length;r++){var t=e[r],l=t.event;t=t.listeners;e:{var a=void 0;if(n)for(var s=t.length-1;0<=s;s--){var o=t[s],p=o.instance,j=o.currentTarget;if(o=o.listener,p!==a&&l.isPropagationStopped())break e;a=o,l.currentTarget=j;try{a(l)}catch(_){ha(_)}l.currentTarget=null,a=p}else for(s=0;s<t.length;s++){if(o=t[s],p=o.instance,j=o.currentTarget,o=o.listener,p!==a&&l.isPropagationStopped())break e;a=o,l.currentTarget=j;try{a(l)}catch(_){ha(_)}l.currentTarget=null,a=p}}}}function he(e,n){var r=n[Ms];r===void 0&&(r=n[Ms]=new Set);var t=e+\"__bubble\";r.has(t)||(Sf(n,e,2,!1),r.add(t))}function ko(e,n,r){var t=0;n&&(t|=4),Sf(r,e,t,n)}var ts=\"_reactListening\"+Math.random().toString(36).slice(2);function wo(e){if(!e[ts]){e[ts]=!0,pc.forEach(function(r){r!==\"selectionchange\"&&(ih.has(r)||ko(r,!1,e),ko(r,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[ts]||(n[ts]=!0,ko(\"selectionchange\",!1,n))}}function Sf(e,n,r,t){switch(Jf(n)){case 2:var l=Fh;break;case 8:l=Rh;break;default:l=Do}r=l.bind(null,n,r,e),l=void 0,!Vs||n!==\"touchstart\"&&n!==\"touchmove\"&&n!==\"wheel\"||(l=!0),t?l!==void 0?e.addEventListener(n,r,{capture:!0,passive:l}):e.addEventListener(n,r,!0):l!==void 0?e.addEventListener(n,r,{passive:l}):e.addEventListener(n,r,!1)}function So(e,n,r,t,l){var a=t;if((n&1)===0&&(n&2)===0&&t!==null)e:for(;;){if(t===null)return;var s=t.tag;if(s===3||s===4){var o=t.stateNode.containerInfo;if(o===l)break;if(s===4)for(s=t.return;s!==null;){var p=s.tag;if((p===3||p===4)&&s.stateNode.containerInfo===l)return;s=s.return}for(;o!==null;){if(s=vt(o),s===null)return;if(p=s.tag,p===5||p===6||p===26||p===27){t=a=s;continue e}o=o.parentNode}}t=t.return}Cc(function(){var j=a,_=Bs(r),O=[];e:{var N=Zc.get(e);if(N!==void 0){var P=da,Q=e;switch(e){case\"keypress\":if(ca(r)===0)break e;case\"keydown\":case\"keyup\":P=r0;break;case\"focusin\":Q=\"focus\",P=qs;break;case\"focusout\":Q=\"blur\",P=qs;break;case\"beforeblur\":case\"afterblur\":P=qs;break;case\"click\":if(r.button===2)break e;case\"auxclick\":case\"dblclick\":case\"mousedown\":case\"mousemove\":case\"mouseup\":case\"mouseout\":case\"mouseover\":case\"contextmenu\":P=Pc;break;case\"drag\":case\"dragend\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"dragstart\":case\"drop\":P=Up;break;case\"touchcancel\":case\"touchend\":case\"touchmove\":case\"touchstart\":P=a0;break;case Yc:case Gc:case Xc:P=qp;break;case Jc:P=i0;break;case\"scroll\":case\"scrollend\":P=Hp;break;case\"wheel\":P=c0;break;case\"copy\":case\"cut\":case\"paste\":P=Yp;break;case\"gotpointercapture\":case\"lostpointercapture\":case\"pointercancel\":case\"pointerdown\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"pointerup\":P=_c;break;case\"toggle\":case\"beforetoggle\":P=d0}var Z=(n&4)!==0,Re=!Z&&(e===\"scroll\"||e===\"scrollend\"),v=Z?N!==null?N+\"Capture\":null:N;Z=[];for(var h=j,S;h!==null;){var T=h;if(S=T.stateNode,T=T.tag,T!==5&&T!==26&&T!==27||S===null||v===null||(T=dl(h,v),T!=null&&Z.push(Vl(h,T,S))),Re)break;h=h.return}0<Z.length&&(N=new P(N,Q,null,r,_),O.push({event:N,listeners:Z}))}}if((n&7)===0){e:{if(N=e===\"mouseover\"||e===\"pointerover\",P=e===\"mouseout\"||e===\"pointerout\",N&&r!==$s&&(Q=r.relatedTarget||r.fromElement)&&(vt(Q)||Q[yt]))break e;if((P||N)&&(N=_.window===_?_:(N=_.ownerDocument)?N.defaultView||N.parentWindow:window,P?(Q=r.relatedTarget||r.toElement,P=j,Q=Q?vt(Q):null,Q!==null&&(Re=m(Q),Z=Q.tag,Q!==Re||Z!==5&&Z!==27&&Z!==6)&&(Q=null)):(P=null,Q=j),P!==Q)){if(Z=Pc,T=\"onMouseLeave\",v=\"onMouseEnter\",h=\"mouse\",(e===\"pointerout\"||e===\"pointerover\")&&(Z=_c,T=\"onPointerLeave\",v=\"onPointerEnter\",h=\"pointer\"),Re=P==null?N:ul(P),S=Q==null?N:ul(Q),N=new Z(T,h+\"leave\",P,r,_),N.target=Re,N.relatedTarget=S,T=null,vt(_)===j&&(Z=new Z(v,h+\"enter\",Q,r,_),Z.target=S,Z.relatedTarget=Re,T=Z),Re=T,P&&Q)n:{for(Z=oh,v=P,h=Q,S=0,T=v;T;T=Z(T))S++;T=0;for(var Y=h;Y;Y=Z(Y))T++;for(;0<S-T;)v=Z(v),S--;for(;0<T-S;)h=Z(h),T--;for(;S--;){if(v===h||h!==null&&v===h.alternate){Z=v;break n}v=Z(v),h=Z(h)}Z=null}else Z=null;P!==null&&jf(O,N,P,Z,!1),Q!==null&&Re!==null&&jf(O,Re,Q,Z,!0)}}e:{if(N=j?ul(j):window,P=N.nodeName&&N.nodeName.toLowerCase(),P===\"select\"||P===\"input\"&&N.type===\"file\")var Se=Ic;else if(Dc(N))if($c)Se=k0;else{Se=v0;var q=y0}else P=N.nodeName,!P||P.toLowerCase()!==\"input\"||N.type!==\"checkbox\"&&N.type!==\"radio\"?j&&Is(j.elementType)&&(Se=Ic):Se=x0;if(Se&&(Se=Se(e,j))){Ac(O,Se,r,_);break e}q&&q(e,N,j),e===\"focusout\"&&j&&N.type===\"number\"&&j.memoizedProps.value!=null&&As(N,\"number\",N.value)}switch(q=j?ul(j):window,e){case\"focusin\":(Dc(q)||q.contentEditable===\"true\")&&(Pt=q,Zs=j,yl=null);break;case\"focusout\":yl=Zs=Pt=null;break;case\"mousedown\":ei=!0;break;case\"contextmenu\":case\"mouseup\":case\"dragend\":ei=!1,qc(O,r,_);break;case\"selectionchange\":if(S0)break;case\"keydown\":case\"keyup\":qc(O,r,_)}var oe;if(Ys)e:{switch(e){case\"compositionstart\":var ye=\"onCompositionStart\";break e;case\"compositionend\":ye=\"onCompositionEnd\";break e;case\"compositionupdate\":ye=\"onCompositionUpdate\";break e}ye=void 0}else zt?Fc(e,r)&&(ye=\"onCompositionEnd\"):e===\"keydown\"&&r.keyCode===229&&(ye=\"onCompositionStart\");ye&&(Tc&&r.locale!==\"ko\"&&(zt||ye!==\"onCompositionStart\"?ye===\"onCompositionEnd\"&&zt&&(oe=Ec()):(jr=_,Us=\"value\"in jr?jr.value:jr.textContent,zt=!0)),q=ls(j,ye),0<q.length&&(ye=new Lc(ye,e,null,r,_),O.push({event:ye,listeners:q}),oe?ye.data=oe:(oe=Rc(r),oe!==null&&(ye.data=oe)))),(oe=m0?p0(e,r):h0(e,r))&&(ye=ls(j,\"onBeforeInput\"),0<ye.length&&(q=new Lc(\"onBeforeInput\",\"beforeinput\",null,r,_),O.push({event:q,listeners:ye}),q.data=oe)),sh(O,e,j,r,_)}wf(O,n)})}function Vl(e,n,r){return{instance:e,listener:n,currentTarget:r}}function ls(e,n){for(var r=n+\"Capture\",t=[];e!==null;){var l=e,a=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||a===null||(l=dl(e,r),l!=null&&t.unshift(Vl(e,l,a)),l=dl(e,n),l!=null&&t.push(Vl(e,l,a))),e.tag===3)return t;e=e.return}return[]}function oh(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function jf(e,n,r,t,l){for(var a=n._reactName,s=[];r!==null&&r!==t;){var o=r,p=o.alternate,j=o.stateNode;if(o=o.tag,p!==null&&p===t)break;o!==5&&o!==26&&o!==27||j===null||(p=j,l?(j=dl(r,a),j!=null&&s.unshift(Vl(r,j,p))):l||(j=dl(r,a),j!=null&&s.push(Vl(r,j,p)))),r=r.return}s.length!==0&&e.push({event:n,listeners:s})}var ch=/\\r\\n?/g,uh=/\u0000|�/g;function Nf(e){return(typeof e==\"string\"?e:\"\"+e).replace(ch,`\n`).replace(uh,\"\")}function Cf(e,n){return n=Nf(n),Nf(e)===n}function Fe(e,n,r,t,l,a){switch(r){case\"children\":typeof t==\"string\"?n===\"body\"||n===\"textarea\"&&t===\"\"||jt(e,t):(typeof t==\"number\"||typeof t==\"bigint\")&&n!==\"body\"&&jt(e,\"\"+t);break;case\"className\":aa(e,\"class\",t);break;case\"tabIndex\":aa(e,\"tabindex\",t);break;case\"dir\":case\"role\":case\"viewBox\":case\"width\":case\"height\":aa(e,r,t);break;case\"style\":jc(e,t,a);break;case\"data\":if(n!==\"object\"){aa(e,\"data\",t);break}case\"src\":case\"href\":if(t===\"\"&&(n!==\"a\"||r!==\"href\")){e.removeAttribute(r);break}if(t==null||typeof t==\"function\"||typeof t==\"symbol\"||typeof t==\"boolean\"){e.removeAttribute(r);break}t=ia(\"\"+t),e.setAttribute(r,t);break;case\"action\":case\"formAction\":if(typeof t==\"function\"){e.setAttribute(r,\"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')\");break}else typeof a==\"function\"&&(r===\"formAction\"?(n!==\"input\"&&Fe(e,n,\"name\",l.name,l,null),Fe(e,n,\"formEncType\",l.formEncType,l,null),Fe(e,n,\"formMethod\",l.formMethod,l,null),Fe(e,n,\"formTarget\",l.formTarget,l,null)):(Fe(e,n,\"encType\",l.encType,l,null),Fe(e,n,\"method\",l.method,l,null),Fe(e,n,\"target\",l.target,l,null)));if(t==null||typeof t==\"symbol\"||typeof t==\"boolean\"){e.removeAttribute(r);break}t=ia(\"\"+t),e.setAttribute(r,t);break;case\"onClick\":t!=null&&(e.onclick=lr);break;case\"onScroll\":t!=null&&he(\"scroll\",e);break;case\"onScrollEnd\":t!=null&&he(\"scrollend\",e);break;case\"dangerouslySetInnerHTML\":if(t!=null){if(typeof t!=\"object\"||!(\"__html\"in t))throw Error(u(61));if(r=t.__html,r!=null){if(l.children!=null)throw Error(u(60));e.innerHTML=r}}break;case\"multiple\":e.multiple=t&&typeof t!=\"function\"&&typeof t!=\"symbol\";break;case\"muted\":e.muted=t&&typeof t!=\"function\"&&typeof t!=\"symbol\";break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"defaultValue\":case\"defaultChecked\":case\"innerHTML\":case\"ref\":break;case\"autoFocus\":break;case\"xlinkHref\":if(t==null||typeof t==\"function\"||typeof t==\"boolean\"||typeof t==\"symbol\"){e.removeAttribute(\"xlink:href\");break}r=ia(\"\"+t),e.setAttributeNS(\"http://www.w3.org/1999/xlink\",\"xlink:href\",r);break;case\"contentEditable\":case\"spellCheck\":case\"draggable\":case\"value\":case\"autoReverse\":case\"externalResourcesRequired\":case\"focusable\":case\"preserveAlpha\":t!=null&&typeof t!=\"function\"&&typeof t!=\"symbol\"?e.setAttribute(r,\"\"+t):e.removeAttribute(r);break;case\"inert\":case\"allowFullScreen\":case\"async\":case\"autoPlay\":case\"controls\":case\"default\":case\"defer\":case\"disabled\":case\"disablePictureInPicture\":case\"disableRemotePlayback\":case\"formNoValidate\":case\"hidden\":case\"loop\":case\"noModule\":case\"noValidate\":case\"open\":case\"playsInline\":case\"readOnly\":case\"required\":case\"reversed\":case\"scoped\":case\"seamless\":case\"itemScope\":t&&typeof t!=\"function\"&&typeof t!=\"symbol\"?e.setAttribute(r,\"\"):e.removeAttribute(r);break;case\"capture\":case\"download\":t===!0?e.setAttribute(r,\"\"):t!==!1&&t!=null&&typeof t!=\"function\"&&typeof t!=\"symbol\"?e.setAttribute(r,t):e.removeAttribute(r);break;case\"cols\":case\"rows\":case\"size\":case\"span\":t!=null&&typeof t!=\"function\"&&typeof t!=\"symbol\"&&!isNaN(t)&&1<=t?e.setAttribute(r,t):e.removeAttribute(r);break;case\"rowSpan\":case\"start\":t==null||typeof t==\"function\"||typeof t==\"symbol\"||isNaN(t)?e.removeAttribute(r):e.setAttribute(r,t);break;case\"popover\":he(\"beforetoggle\",e),he(\"toggle\",e),la(e,\"popover\",t);break;case\"xlinkActuate\":tr(e,\"http://www.w3.org/1999/xlink\",\"xlink:actuate\",t);break;case\"xlinkArcrole\":tr(e,\"http://www.w3.org/1999/xlink\",\"xlink:arcrole\",t);break;case\"xlinkRole\":tr(e,\"http://www.w3.org/1999/xlink\",\"xlink:role\",t);break;case\"xlinkShow\":tr(e,\"http://www.w3.org/1999/xlink\",\"xlink:show\",t);break;case\"xlinkTitle\":tr(e,\"http://www.w3.org/1999/xlink\",\"xlink:title\",t);break;case\"xlinkType\":tr(e,\"http://www.w3.org/1999/xlink\",\"xlink:type\",t);break;case\"xmlBase\":tr(e,\"http://www.w3.org/XML/1998/namespace\",\"xml:base\",t);break;case\"xmlLang\":tr(e,\"http://www.w3.org/XML/1998/namespace\",\"xml:lang\",t);break;case\"xmlSpace\":tr(e,\"http://www.w3.org/XML/1998/namespace\",\"xml:space\",t);break;case\"is\":la(e,\"is\",t);break;case\"innerText\":case\"textContent\":break;default:(!(2<r.length)||r[0]!==\"o\"&&r[0]!==\"O\"||r[1]!==\"n\"&&r[1]!==\"N\")&&(r=$p.get(r)||r,la(e,r,t))}}function jo(e,n,r,t,l,a){switch(r){case\"style\":jc(e,t,a);break;case\"dangerouslySetInnerHTML\":if(t!=null){if(typeof t!=\"object\"||!(\"__html\"in t))throw Error(u(61));if(r=t.__html,r!=null){if(l.children!=null)throw Error(u(60));e.innerHTML=r}}break;case\"children\":typeof t==\"string\"?jt(e,t):(typeof t==\"number\"||typeof t==\"bigint\")&&jt(e,\"\"+t);break;case\"onScroll\":t!=null&&he(\"scroll\",e);break;case\"onScrollEnd\":t!=null&&he(\"scrollend\",e);break;case\"onClick\":t!=null&&(e.onclick=lr);break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"innerHTML\":case\"ref\":break;case\"innerText\":case\"textContent\":break;default:if(!hc.hasOwnProperty(r))e:{if(r[0]===\"o\"&&r[1]===\"n\"&&(l=r.endsWith(\"Capture\"),n=r.slice(2,l?r.length-7:void 0),a=e[yn]||null,a=a!=null?a[r]:null,typeof a==\"function\"&&e.removeEventListener(n,a,l),typeof t==\"function\")){typeof a!=\"function\"&&a!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(n,t,l);break e}r in e?e[r]=t:t===!0?e.setAttribute(r,\"\"):la(e,r,t)}}}function dn(e,n,r){switch(n){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"img\":he(\"error\",e),he(\"load\",e);var t=!1,l=!1,a;for(a in r)if(r.hasOwnProperty(a)){var s=r[a];if(s!=null)switch(a){case\"src\":t=!0;break;case\"srcSet\":l=!0;break;case\"children\":case\"dangerouslySetInnerHTML\":throw Error(u(137,n));default:Fe(e,n,a,s,r,null)}}l&&Fe(e,n,\"srcSet\",r.srcSet,r,null),t&&Fe(e,n,\"src\",r.src,r,null);return;case\"input\":he(\"invalid\",e);var o=a=s=l=null,p=null,j=null;for(t in r)if(r.hasOwnProperty(t)){var _=r[t];if(_!=null)switch(t){case\"name\":l=_;break;case\"type\":s=_;break;case\"checked\":p=_;break;case\"defaultChecked\":j=_;break;case\"value\":a=_;break;case\"defaultValue\":o=_;break;case\"children\":case\"dangerouslySetInnerHTML\":if(_!=null)throw Error(u(137,n));break;default:Fe(e,n,t,_,r,null)}}xc(e,a,o,p,j,s,l,!1);return;case\"select\":he(\"invalid\",e),t=s=a=null;for(l in r)if(r.hasOwnProperty(l)&&(o=r[l],o!=null))switch(l){case\"value\":a=o;break;case\"defaultValue\":s=o;break;case\"multiple\":t=o;default:Fe(e,n,l,o,r,null)}n=a,r=s,e.multiple=!!t,n!=null?St(e,!!t,n,!1):r!=null&&St(e,!!t,r,!0);return;case\"textarea\":he(\"invalid\",e),a=l=t=null;for(s in r)if(r.hasOwnProperty(s)&&(o=r[s],o!=null))switch(s){case\"value\":t=o;break;case\"defaultValue\":l=o;break;case\"children\":a=o;break;case\"dangerouslySetInnerHTML\":if(o!=null)throw Error(u(91));break;default:Fe(e,n,s,o,r,null)}wc(e,t,l,a);return;case\"option\":for(p in r)r.hasOwnProperty(p)&&(t=r[p],t!=null)&&(p===\"selected\"?e.selected=t&&typeof t!=\"function\"&&typeof t!=\"symbol\":Fe(e,n,p,t,r,null));return;case\"dialog\":he(\"beforetoggle\",e),he(\"toggle\",e),he(\"cancel\",e),he(\"close\",e);break;case\"iframe\":case\"object\":he(\"load\",e);break;case\"video\":case\"audio\":for(t=0;t<Hl.length;t++)he(Hl[t],e);break;case\"image\":he(\"error\",e),he(\"load\",e);break;case\"details\":he(\"toggle\",e);break;case\"embed\":case\"source\":case\"link\":he(\"error\",e),he(\"load\",e);case\"area\":case\"base\":case\"br\":case\"col\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"track\":case\"wbr\":case\"menuitem\":for(j in r)if(r.hasOwnProperty(j)&&(t=r[j],t!=null))switch(j){case\"children\":case\"dangerouslySetInnerHTML\":throw Error(u(137,n));default:Fe(e,n,j,t,r,null)}return;default:if(Is(n)){for(_ in r)r.hasOwnProperty(_)&&(t=r[_],t!==void 0&&jo(e,n,_,t,r,void 0));return}}for(o in r)r.hasOwnProperty(o)&&(t=r[o],t!=null&&Fe(e,n,o,t,r,null))}function dh(e,n,r,t){switch(n){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"input\":var l=null,a=null,s=null,o=null,p=null,j=null,_=null;for(P in r){var O=r[P];if(r.hasOwnProperty(P)&&O!=null)switch(P){case\"checked\":break;case\"value\":break;case\"defaultValue\":p=O;default:t.hasOwnProperty(P)||Fe(e,n,P,null,t,O)}}for(var N in t){var P=t[N];if(O=r[N],t.hasOwnProperty(N)&&(P!=null||O!=null))switch(N){case\"type\":a=P;break;case\"name\":l=P;break;case\"checked\":j=P;break;case\"defaultChecked\":_=P;break;case\"value\":s=P;break;case\"defaultValue\":o=P;break;case\"children\":case\"dangerouslySetInnerHTML\":if(P!=null)throw Error(u(137,n));break;default:P!==O&&Fe(e,n,N,P,t,O)}}Ds(e,s,o,p,j,_,a,l);return;case\"select\":P=s=o=N=null;for(a in r)if(p=r[a],r.hasOwnProperty(a)&&p!=null)switch(a){case\"value\":break;case\"multiple\":P=p;default:t.hasOwnProperty(a)||Fe(e,n,a,null,t,p)}for(l in t)if(a=t[l],p=r[l],t.hasOwnProperty(l)&&(a!=null||p!=null))switch(l){case\"value\":N=a;break;case\"defaultValue\":o=a;break;case\"multiple\":s=a;default:a!==p&&Fe(e,n,l,a,t,p)}n=o,r=s,t=P,N!=null?St(e,!!r,N,!1):!!t!=!!r&&(n!=null?St(e,!!r,n,!0):St(e,!!r,r?[]:\"\",!1));return;case\"textarea\":P=N=null;for(o in r)if(l=r[o],r.hasOwnProperty(o)&&l!=null&&!t.hasOwnProperty(o))switch(o){case\"value\":break;case\"children\":break;default:Fe(e,n,o,null,t,l)}for(s in t)if(l=t[s],a=r[s],t.hasOwnProperty(s)&&(l!=null||a!=null))switch(s){case\"value\":N=l;break;case\"defaultValue\":P=l;break;case\"children\":break;case\"dangerouslySetInnerHTML\":if(l!=null)throw Error(u(91));break;default:l!==a&&Fe(e,n,s,l,t,a)}kc(e,N,P);return;case\"option\":for(var Q in r)N=r[Q],r.hasOwnProperty(Q)&&N!=null&&!t.hasOwnProperty(Q)&&(Q===\"selected\"?e.selected=!1:Fe(e,n,Q,null,t,N));for(p in t)N=t[p],P=r[p],t.hasOwnProperty(p)&&N!==P&&(N!=null||P!=null)&&(p===\"selected\"?e.selected=N&&typeof N!=\"function\"&&typeof N!=\"symbol\":Fe(e,n,p,N,t,P));return;case\"img\":case\"link\":case\"area\":case\"base\":case\"br\":case\"col\":case\"embed\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"source\":case\"track\":case\"wbr\":case\"menuitem\":for(var Z in r)N=r[Z],r.hasOwnProperty(Z)&&N!=null&&!t.hasOwnProperty(Z)&&Fe(e,n,Z,null,t,N);for(j in t)if(N=t[j],P=r[j],t.hasOwnProperty(j)&&N!==P&&(N!=null||P!=null))switch(j){case\"children\":case\"dangerouslySetInnerHTML\":if(N!=null)throw Error(u(137,n));break;default:Fe(e,n,j,N,t,P)}return;default:if(Is(n)){for(var Re in r)N=r[Re],r.hasOwnProperty(Re)&&N!==void 0&&!t.hasOwnProperty(Re)&&jo(e,n,Re,void 0,t,N);for(_ in t)N=t[_],P=r[_],!t.hasOwnProperty(_)||N===P||N===void 0&&P===void 0||jo(e,n,_,N,t,P);return}}for(var v in r)N=r[v],r.hasOwnProperty(v)&&N!=null&&!t.hasOwnProperty(v)&&Fe(e,n,v,null,t,N);for(O in t)N=t[O],P=r[O],!t.hasOwnProperty(O)||N===P||N==null&&P==null||Fe(e,n,O,N,t,P)}function Ef(e){switch(e){case\"css\":case\"script\":case\"font\":case\"img\":case\"image\":case\"input\":case\"link\":return!0;default:return!1}}function fh(){if(typeof performance.getEntriesByType==\"function\"){for(var e=0,n=0,r=performance.getEntriesByType(\"resource\"),t=0;t<r.length;t++){var l=r[t],a=l.transferSize,s=l.initiatorType,o=l.duration;if(a&&o&&Ef(s)){for(s=0,o=l.responseEnd,t+=1;t<r.length;t++){var p=r[t],j=p.startTime;if(j>o)break;var _=p.transferSize,O=p.initiatorType;_&&Ef(O)&&(p=p.responseEnd,s+=_*(p<o?1:(o-j)/(p-j)))}if(--t,n+=8*(a+s)/(l.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==\"number\")?e:5}var No=null,Co=null;function as(e){return e.nodeType===9?e:e.ownerDocument}function zf(e){switch(e){case\"http://www.w3.org/2000/svg\":return 1;case\"http://www.w3.org/1998/Math/MathML\":return 2;default:return 0}}function Pf(e,n){if(e===0)switch(n){case\"svg\":return 1;case\"math\":return 2;default:return 0}return e===1&&n===\"foreignObject\"?0:e}function Eo(e,n){return e===\"textarea\"||e===\"noscript\"||typeof n.children==\"string\"||typeof n.children==\"number\"||typeof n.children==\"bigint\"||typeof n.dangerouslySetInnerHTML==\"object\"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var zo=null;function mh(){var e=window.event;return e&&e.type===\"popstate\"?e===zo?!1:(zo=e,!0):(zo=null,!1)}var Lf=typeof setTimeout==\"function\"?setTimeout:void 0,ph=typeof clearTimeout==\"function\"?clearTimeout:void 0,_f=typeof Promise==\"function\"?Promise:void 0,hh=typeof queueMicrotask==\"function\"?queueMicrotask:typeof _f<\"u\"?function(e){return _f.resolve(null).then(e).catch(gh)}:Lf;function gh(e){setTimeout(function(){throw e})}function Br(e){return e===\"head\"}function Tf(e,n){var r=n,t=0;do{var l=r.nextSibling;if(e.removeChild(r),l&&l.nodeType===8)if(r=l.data,r===\"/$\"||r===\"/&\"){if(t===0){e.removeChild(l),rl(n);return}t--}else if(r===\"$\"||r===\"$?\"||r===\"$~\"||r===\"$!\"||r===\"&\")t++;else if(r===\"html\")Ul(e.ownerDocument.documentElement);else if(r===\"head\"){r=e.ownerDocument.head,Ul(r);for(var a=r.firstChild;a;){var s=a.nextSibling,o=a.nodeName;a[cl]||o===\"SCRIPT\"||o===\"STYLE\"||o===\"LINK\"&&a.rel.toLowerCase()===\"stylesheet\"||r.removeChild(a),a=s}}else r===\"body\"&&Ul(e.ownerDocument.body);r=l}while(r);rl(n)}function Of(e,n){var r=e;e=0;do{var t=r.nextSibling;if(r.nodeType===1?n?(r._stashedDisplay=r.style.display,r.style.display=\"none\"):(r.style.display=r._stashedDisplay||\"\",r.getAttribute(\"style\")===\"\"&&r.removeAttribute(\"style\")):r.nodeType===3&&(n?(r._stashedText=r.nodeValue,r.nodeValue=\"\"):r.nodeValue=r._stashedText||\"\"),t&&t.nodeType===8)if(r=t.data,r===\"/$\"){if(e===0)break;e--}else r!==\"$\"&&r!==\"$?\"&&r!==\"$~\"&&r!==\"$!\"||e++;r=t}while(r)}function Po(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var r=n;switch(n=n.nextSibling,r.nodeName){case\"HTML\":case\"HEAD\":case\"BODY\":Po(r),Fs(r);continue;case\"SCRIPT\":case\"STYLE\":continue;case\"LINK\":if(r.rel.toLowerCase()===\"stylesheet\")continue}e.removeChild(r)}}function bh(e,n,r,t){for(;e.nodeType===1;){var l=r;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!t&&(e.nodeName!==\"INPUT\"||e.type!==\"hidden\"))break}else if(t){if(!e[cl])switch(n){case\"meta\":if(!e.hasAttribute(\"itemprop\"))break;return e;case\"link\":if(a=e.getAttribute(\"rel\"),a===\"stylesheet\"&&e.hasAttribute(\"data-precedence\")||a!==l.rel||e.getAttribute(\"href\")!==(l.href==null||l.href===\"\"?null:l.href)||e.getAttribute(\"crossorigin\")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute(\"title\")!==(l.title==null?null:l.title))break;return e;case\"style\":if(e.hasAttribute(\"data-precedence\"))break;return e;case\"script\":if(a=e.getAttribute(\"src\"),(a!==(l.src==null?null:l.src)||e.getAttribute(\"type\")!==(l.type==null?null:l.type)||e.getAttribute(\"crossorigin\")!==(l.crossOrigin==null?null:l.crossOrigin))&&a&&e.hasAttribute(\"async\")&&!e.hasAttribute(\"itemprop\"))break;return e;default:return e}}else if(n===\"input\"&&e.type===\"hidden\"){var a=l.name==null?null:\"\"+l.name;if(l.type===\"hidden\"&&e.getAttribute(\"name\")===a)return e}else return e;if(e=Un(e.nextSibling),e===null)break}return null}function yh(e,n,r){if(n===\"\")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==\"INPUT\"||e.type!==\"hidden\")&&!r||(e=Un(e.nextSibling),e===null))return null;return e}function Mf(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==\"INPUT\"||e.type!==\"hidden\")&&!n||(e=Un(e.nextSibling),e===null))return null;return e}function Lo(e){return e.data===\"$?\"||e.data===\"$~\"}function _o(e){return e.data===\"$!\"||e.data===\"$?\"&&e.ownerDocument.readyState!==\"loading\"}function vh(e,n){var r=e.ownerDocument;if(e.data===\"$~\")e._reactRetry=n;else if(e.data!==\"$?\"||r.readyState!==\"loading\")n();else{var t=function(){n(),r.removeEventListener(\"DOMContentLoaded\",t)};r.addEventListener(\"DOMContentLoaded\",t),e._reactRetry=t}}function Un(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n===\"$\"||n===\"$!\"||n===\"$?\"||n===\"$~\"||n===\"&\"||n===\"F!\"||n===\"F\")break;if(n===\"/$\"||n===\"/&\")return null}}return e}var To=null;function Ff(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r===\"/$\"||r===\"/&\"){if(n===0)return Un(e.nextSibling);n--}else r!==\"$\"&&r!==\"$!\"&&r!==\"$?\"&&r!==\"$~\"&&r!==\"&\"||n++}e=e.nextSibling}return null}function Rf(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var r=e.data;if(r===\"$\"||r===\"$!\"||r===\"$?\"||r===\"$~\"||r===\"&\"){if(n===0)return e;n--}else r!==\"/$\"&&r!==\"/&\"||n++}e=e.previousSibling}return null}function Df(e,n,r){switch(n=as(r),e){case\"html\":if(e=n.documentElement,!e)throw Error(u(452));return e;case\"head\":if(e=n.head,!e)throw Error(u(453));return e;case\"body\":if(e=n.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function Ul(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Fs(e)}var Wn=new Map,Af=new Set;function ss(e){return typeof e.getRootNode==\"function\"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var xr=$.d;$.d={f:xh,r:kh,D:wh,C:Sh,L:jh,m:Nh,X:Eh,S:Ch,M:zh};function xh(){var e=xr.f(),n=Ya();return e||n}function kh(e){var n=xt(e);n!==null&&n.tag===5&&n.type===\"form\"?Ju(n):xr.r(e)}var Zt=typeof document>\"u\"?null:document;function If(e,n,r){var t=Zt;if(t&&typeof n==\"string\"&&n){var l=Qn(n);l='link[rel=\"'+e+'\"][href=\"'+l+'\"]',typeof r==\"string\"&&(l+='[crossorigin=\"'+r+'\"]'),Af.has(l)||(Af.add(l),e={rel:e,crossOrigin:r,href:n},t.querySelector(l)===null&&(n=t.createElement(\"link\"),dn(n,\"link\",e),ln(n),t.head.appendChild(n)))}}function wh(e){xr.D(e),If(\"dns-prefetch\",e,null)}function Sh(e,n){xr.C(e,n),If(\"preconnect\",e,n)}function jh(e,n,r){xr.L(e,n,r);var t=Zt;if(t&&e&&n){var l='link[rel=\"preload\"][as=\"'+Qn(n)+'\"]';n===\"image\"&&r&&r.imageSrcSet?(l+='[imagesrcset=\"'+Qn(r.imageSrcSet)+'\"]',typeof r.imageSizes==\"string\"&&(l+='[imagesizes=\"'+Qn(r.imageSizes)+'\"]')):l+='[href=\"'+Qn(e)+'\"]';var a=l;switch(n){case\"style\":a=el(e);break;case\"script\":a=nl(e)}Wn.has(a)||(e=L({rel:\"preload\",href:n===\"image\"&&r&&r.imageSrcSet?void 0:e,as:n},r),Wn.set(a,e),t.querySelector(l)!==null||n===\"style\"&&t.querySelector(Wl(a))||n===\"script\"&&t.querySelector(Ql(a))||(n=t.createElement(\"link\"),dn(n,\"link\",e),ln(n),t.head.appendChild(n)))}}function Nh(e,n){xr.m(e,n);var r=Zt;if(r&&e){var t=n&&typeof n.as==\"string\"?n.as:\"script\",l='link[rel=\"modulepreload\"][as=\"'+Qn(t)+'\"][href=\"'+Qn(e)+'\"]',a=l;switch(t){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":a=nl(e)}if(!Wn.has(a)&&(e=L({rel:\"modulepreload\",href:e},n),Wn.set(a,e),r.querySelector(l)===null)){switch(t){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":if(r.querySelector(Ql(a)))return}t=r.createElement(\"link\"),dn(t,\"link\",e),ln(t),r.head.appendChild(t)}}}function Ch(e,n,r){xr.S(e,n,r);var t=Zt;if(t&&e){var l=kt(t).hoistableStyles,a=el(e);n=n||\"default\";var s=l.get(a);if(!s){var o={loading:0,preload:null};if(s=t.querySelector(Wl(a)))o.loading=5;else{e=L({rel:\"stylesheet\",href:e,\"data-precedence\":n},r),(r=Wn.get(a))&&Oo(e,r);var p=s=t.createElement(\"link\");ln(p),dn(p,\"link\",e),p._p=new Promise(function(j,_){p.onload=j,p.onerror=_}),p.addEventListener(\"load\",function(){o.loading|=1}),p.addEventListener(\"error\",function(){o.loading|=2}),o.loading|=4,is(s,n,t)}s={type:\"stylesheet\",instance:s,count:1,state:o},l.set(a,s)}}}function Eh(e,n){xr.X(e,n);var r=Zt;if(r&&e){var t=kt(r).hoistableScripts,l=nl(e),a=t.get(l);a||(a=r.querySelector(Ql(l)),a||(e=L({src:e,async:!0},n),(n=Wn.get(l))&&Mo(e,n),a=r.createElement(\"script\"),ln(a),dn(a,\"link\",e),r.head.appendChild(a)),a={type:\"script\",instance:a,count:1,state:null},t.set(l,a))}}function zh(e,n){xr.M(e,n);var r=Zt;if(r&&e){var t=kt(r).hoistableScripts,l=nl(e),a=t.get(l);a||(a=r.querySelector(Ql(l)),a||(e=L({src:e,async:!0,type:\"module\"},n),(n=Wn.get(l))&&Mo(e,n),a=r.createElement(\"script\"),ln(a),dn(a,\"link\",e),r.head.appendChild(a)),a={type:\"script\",instance:a,count:1,state:null},t.set(l,a))}}function $f(e,n,r,t){var l=(l=ue.current)?ss(l):null;if(!l)throw Error(u(446));switch(e){case\"meta\":case\"title\":return null;case\"style\":return typeof r.precedence==\"string\"&&typeof r.href==\"string\"?(n=el(r.href),r=kt(l).hoistableStyles,t=r.get(n),t||(t={type:\"style\",instance:null,count:0,state:null},r.set(n,t)),t):{type:\"void\",instance:null,count:0,state:null};case\"link\":if(r.rel===\"stylesheet\"&&typeof r.href==\"string\"&&typeof r.precedence==\"string\"){e=el(r.href);var a=kt(l).hoistableStyles,s=a.get(e);if(s||(l=l.ownerDocument||l,s={type:\"stylesheet\",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,s),(a=l.querySelector(Wl(e)))&&!a._p&&(s.instance=a,s.state.loading=5),Wn.has(e)||(r={rel:\"preload\",as:\"style\",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},Wn.set(e,r),a||Ph(l,e,r,s.state))),n&&t===null)throw Error(u(528,\"\"));return s}if(n&&t!==null)throw Error(u(529,\"\"));return null;case\"script\":return n=r.async,r=r.src,typeof r==\"string\"&&n&&typeof n!=\"function\"&&typeof n!=\"symbol\"?(n=nl(r),r=kt(l).hoistableScripts,t=r.get(n),t||(t={type:\"script\",instance:null,count:0,state:null},r.set(n,t)),t):{type:\"void\",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function el(e){return'href=\"'+Qn(e)+'\"'}function Wl(e){return'link[rel=\"stylesheet\"]['+e+\"]\"}function Bf(e){return L({},e,{\"data-precedence\":e.precedence,precedence:null})}function Ph(e,n,r,t){e.querySelector('link[rel=\"preload\"][as=\"style\"]['+n+\"]\")?t.loading=1:(n=e.createElement(\"link\"),t.preload=n,n.addEventListener(\"load\",function(){return t.loading|=1}),n.addEventListener(\"error\",function(){return t.loading|=2}),dn(n,\"link\",r),ln(n),e.head.appendChild(n))}function nl(e){return'[src=\"'+Qn(e)+'\"]'}function Ql(e){return\"script[async]\"+e}function Hf(e,n,r){if(n.count++,n.instance===null)switch(n.type){case\"style\":var t=e.querySelector('style[data-href~=\"'+Qn(r.href)+'\"]');if(t)return n.instance=t,ln(t),t;var l=L({},r,{\"data-href\":r.href,\"data-precedence\":r.precedence,href:null,precedence:null});return t=(e.ownerDocument||e).createElement(\"style\"),ln(t),dn(t,\"style\",l),is(t,r.precedence,e),n.instance=t;case\"stylesheet\":l=el(r.href);var a=e.querySelector(Wl(l));if(a)return n.state.loading|=4,n.instance=a,ln(a),a;t=Bf(r),(l=Wn.get(l))&&Oo(t,l),a=(e.ownerDocument||e).createElement(\"link\"),ln(a);var s=a;return s._p=new Promise(function(o,p){s.onload=o,s.onerror=p}),dn(a,\"link\",t),n.state.loading|=4,is(a,r.precedence,e),n.instance=a;case\"script\":return a=nl(r.src),(l=e.querySelector(Ql(a)))?(n.instance=l,ln(l),l):(t=r,(l=Wn.get(a))&&(t=L({},r),Mo(t,l)),e=e.ownerDocument||e,l=e.createElement(\"script\"),ln(l),dn(l,\"link\",t),e.head.appendChild(l),n.instance=l);case\"void\":return null;default:throw Error(u(443,n.type))}else n.type===\"stylesheet\"&&(n.state.loading&4)===0&&(t=n.instance,n.state.loading|=4,is(t,r.precedence,e));return n.instance}function is(e,n,r){for(var t=r.querySelectorAll('link[rel=\"stylesheet\"][data-precedence],style[data-precedence]'),l=t.length?t[t.length-1]:null,a=l,s=0;s<t.length;s++){var o=t[s];if(o.dataset.precedence===n)a=o;else if(a!==l)break}a?a.parentNode.insertBefore(e,a.nextSibling):(n=r.nodeType===9?r.head:r,n.insertBefore(e,n.firstChild))}function Oo(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Mo(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var os=null;function Vf(e,n,r){if(os===null){var t=new Map,l=os=new Map;l.set(r,t)}else l=os,t=l.get(r),t||(t=new Map,l.set(r,t));if(t.has(e))return t;for(t.set(e,null),r=r.getElementsByTagName(e),l=0;l<r.length;l++){var a=r[l];if(!(a[cl]||a[sn]||e===\"link\"&&a.getAttribute(\"rel\")===\"stylesheet\")&&a.namespaceURI!==\"http://www.w3.org/2000/svg\"){var s=a.getAttribute(n)||\"\";s=e+s;var o=t.get(s);o?o.push(a):t.set(s,[a])}}return t}function Uf(e,n,r){e=e.ownerDocument||e,e.head.insertBefore(r,n===\"title\"?e.querySelector(\"head > title\"):null)}function Lh(e,n,r){if(r===1||n.itemProp!=null)return!1;switch(e){case\"meta\":case\"title\":return!0;case\"style\":if(typeof n.precedence!=\"string\"||typeof n.href!=\"string\"||n.href===\"\")break;return!0;case\"link\":if(typeof n.rel!=\"string\"||typeof n.href!=\"string\"||n.href===\"\"||n.onLoad||n.onError)break;return n.rel===\"stylesheet\"?(e=n.disabled,typeof n.precedence==\"string\"&&e==null):!0;case\"script\":if(n.async&&typeof n.async!=\"function\"&&typeof n.async!=\"symbol\"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src==\"string\")return!0}return!1}function Wf(e){return!(e.type===\"stylesheet\"&&(e.state.loading&3)===0)}function _h(e,n,r,t){if(r.type===\"stylesheet\"&&(typeof t.media!=\"string\"||matchMedia(t.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var l=el(t.href),a=n.querySelector(Wl(l));if(a){n=a._p,n!==null&&typeof n==\"object\"&&typeof n.then==\"function\"&&(e.count++,e=cs.bind(e),n.then(e,e)),r.state.loading|=4,r.instance=a,ln(a);return}a=n.ownerDocument||n,t=Bf(t),(l=Wn.get(l))&&Oo(t,l),a=a.createElement(\"link\"),ln(a);var s=a;s._p=new Promise(function(o,p){s.onload=o,s.onerror=p}),dn(a,\"link\",t),r.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(r,n),(n=r.state.preload)&&(r.state.loading&3)===0&&(e.count++,r=cs.bind(e),n.addEventListener(\"load\",r),n.addEventListener(\"error\",r))}}var Fo=0;function Th(e,n){return e.stylesheets&&e.count===0&&ds(e,e.stylesheets),0<e.count||0<e.imgCount?function(r){var t=setTimeout(function(){if(e.stylesheets&&ds(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+n);0<e.imgBytes&&Fo===0&&(Fo=62500*fh());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ds(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>Fo?50:800)+n);return e.unsuspend=r,function(){e.unsuspend=null,clearTimeout(t),clearTimeout(l)}}:null}function cs(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ds(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var us=null;function ds(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,us=new Map,n.forEach(Oh,e),us=null,cs.call(e))}function Oh(e,n){if(!(n.state.loading&4)){var r=us.get(e);if(r)var t=r.get(null);else{r=new Map,us.set(e,r);for(var l=e.querySelectorAll(\"link[data-precedence],style[data-precedence]\"),a=0;a<l.length;a++){var s=l[a];(s.nodeName===\"LINK\"||s.getAttribute(\"media\")!==\"not all\")&&(r.set(s.dataset.precedence,s),t=s)}t&&r.set(null,t)}l=n.instance,s=l.getAttribute(\"data-precedence\"),a=r.get(s)||t,a===t&&r.set(null,l),r.set(s,l),this.count++,t=cs.bind(this),l.addEventListener(\"load\",t),l.addEventListener(\"error\",t),a?a.parentNode.insertBefore(l,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),n.state.loading|=4}}var ql={$$typeof:K,Provider:null,Consumer:null,_currentValue:fe,_currentValue2:fe,_threadCount:0};function Mh(e,n,r,t,l,a,s,o,p){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_s(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_s(0),this.hiddenUpdates=_s(null),this.identifierPrefix=t,this.onUncaughtError=l,this.onCaughtError=a,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=p,this.incompleteTransitions=new Map}function Qf(e,n,r,t,l,a,s,o,p,j,_,O){return e=new Mh(e,n,r,s,p,j,_,O,o),n=1,a===!0&&(n|=24),a=Pn(3,null,null,n),e.current=a,a.stateNode=e,n=hi(),n.refCount++,e.pooledCache=n,n.refCount++,a.memoizedState={element:t,isDehydrated:r,cache:n},vi(a),e}function qf(e){return e?(e=Tt,e):Tt}function Kf(e,n,r,t,l,a){l=qf(l),t.context===null?t.context=l:t.pendingContext=l,t=Lr(n),t.payload={element:r},a=a===void 0?null:a,a!==null&&(t.callback=a),r=_r(e,t,n),r!==null&&(jn(r,e,n),Nl(r,e,n))}function Yf(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<n?r:n}}function Ro(e,n){Yf(e,n),(e=e.alternate)&&Yf(e,n)}function Gf(e){if(e.tag===13||e.tag===31){var n=nt(e,67108864);n!==null&&jn(n,e,67108864),Ro(e,67108864)}}function Xf(e){if(e.tag===13||e.tag===31){var n=Mn();n=Ts(n);var r=nt(e,n);r!==null&&jn(r,e,n),Ro(e,n)}}var fs=!0;function Fh(e,n,r,t){var l=D.T;D.T=null;var a=$.p;try{$.p=2,Do(e,n,r,t)}finally{$.p=a,D.T=l}}function Rh(e,n,r,t){var l=D.T;D.T=null;var a=$.p;try{$.p=8,Do(e,n,r,t)}finally{$.p=a,D.T=l}}function Do(e,n,r,t){if(fs){var l=Ao(t);if(l===null)So(e,n,t,ms,r),Zf(e,t);else if(Ah(l,e,n,r,t))t.stopPropagation();else if(Zf(e,t),n&4&&-1<Dh.indexOf(e)){for(;l!==null;){var a=xt(l);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var s=Gr(a.pendingLanes);if(s!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;s;){var p=1<<31-En(s);o.entanglements[1]|=p,s&=~p}rr(a),(Ne&6)===0&&(qa=Nn()+500,Bl(0,!1))}}break;case 31:case 13:o=nt(a,2),o!==null&&jn(o,a,2),Ya(),Ro(a,2)}if(a=Ao(t),a===null&&So(e,n,t,ms,r),a===l)break;l=a}l!==null&&t.stopPropagation()}else So(e,n,t,null,r)}}function Ao(e){return e=Bs(e),Io(e)}var ms=null;function Io(e){if(ms=null,e=vt(e),e!==null){var n=m(e);if(n===null)e=null;else{var r=n.tag;if(r===13){if(e=w(n),e!==null)return e;e=null}else if(r===31){if(e=k(n),e!==null)return e;e=null}else if(r===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return ms=e,null}function Jf(e){switch(e){case\"beforetoggle\":case\"cancel\":case\"click\":case\"close\":case\"contextmenu\":case\"copy\":case\"cut\":case\"auxclick\":case\"dblclick\":case\"dragend\":case\"dragstart\":case\"drop\":case\"focusin\":case\"focusout\":case\"input\":case\"invalid\":case\"keydown\":case\"keypress\":case\"keyup\":case\"mousedown\":case\"mouseup\":case\"paste\":case\"pause\":case\"play\":case\"pointercancel\":case\"pointerdown\":case\"pointerup\":case\"ratechange\":case\"reset\":case\"resize\":case\"seeked\":case\"submit\":case\"toggle\":case\"touchcancel\":case\"touchend\":case\"touchstart\":case\"volumechange\":case\"change\":case\"selectionchange\":case\"textInput\":case\"compositionstart\":case\"compositionend\":case\"compositionupdate\":case\"beforeblur\":case\"afterblur\":case\"beforeinput\":case\"blur\":case\"fullscreenchange\":case\"focus\":case\"hashchange\":case\"popstate\":case\"select\":case\"selectstart\":return 2;case\"drag\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"mousemove\":case\"mouseout\":case\"mouseover\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"scroll\":case\"touchmove\":case\"wheel\":case\"mouseenter\":case\"mouseleave\":case\"pointerenter\":case\"pointerleave\":return 8;case\"message\":switch(jp()){case lc:return 2;case ac:return 8;case Zl:case Np:return 32;case sc:return 268435456;default:return 32}default:return 32}}var $o=!1,Hr=null,Vr=null,Ur=null,Kl=new Map,Yl=new Map,Wr=[],Dh=\"mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset\".split(\" \");function Zf(e,n){switch(e){case\"focusin\":case\"focusout\":Hr=null;break;case\"dragenter\":case\"dragleave\":Vr=null;break;case\"mouseover\":case\"mouseout\":Ur=null;break;case\"pointerover\":case\"pointerout\":Kl.delete(n.pointerId);break;case\"gotpointercapture\":case\"lostpointercapture\":Yl.delete(n.pointerId)}}function Gl(e,n,r,t,l,a){return e===null||e.nativeEvent!==a?(e={blockedOn:n,domEventName:r,eventSystemFlags:t,nativeEvent:a,targetContainers:[l]},n!==null&&(n=xt(n),n!==null&&Gf(n)),e):(e.eventSystemFlags|=t,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function Ah(e,n,r,t,l){switch(n){case\"focusin\":return Hr=Gl(Hr,e,n,r,t,l),!0;case\"dragenter\":return Vr=Gl(Vr,e,n,r,t,l),!0;case\"mouseover\":return Ur=Gl(Ur,e,n,r,t,l),!0;case\"pointerover\":var a=l.pointerId;return Kl.set(a,Gl(Kl.get(a)||null,e,n,r,t,l)),!0;case\"gotpointercapture\":return a=l.pointerId,Yl.set(a,Gl(Yl.get(a)||null,e,n,r,t,l)),!0}return!1}function em(e){var n=vt(e.target);if(n!==null){var r=m(n);if(r!==null){if(n=r.tag,n===13){if(n=w(r),n!==null){e.blockedOn=n,fc(e.priority,function(){Xf(r)});return}}else if(n===31){if(n=k(r),n!==null){e.blockedOn=n,fc(e.priority,function(){Xf(r)});return}}else if(n===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ps(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var r=Ao(e.nativeEvent);if(r===null){r=e.nativeEvent;var t=new r.constructor(r.type,r);$s=t,r.target.dispatchEvent(t),$s=null}else return n=xt(r),n!==null&&Gf(n),e.blockedOn=r,!1;n.shift()}return!0}function nm(e,n,r){ps(e)&&r.delete(n)}function Ih(){$o=!1,Hr!==null&&ps(Hr)&&(Hr=null),Vr!==null&&ps(Vr)&&(Vr=null),Ur!==null&&ps(Ur)&&(Ur=null),Kl.forEach(nm),Yl.forEach(nm)}function hs(e,n){e.blockedOn===n&&(e.blockedOn=null,$o||($o=!0,f.unstable_scheduleCallback(f.unstable_NormalPriority,Ih)))}var gs=null;function rm(e){gs!==e&&(gs=e,f.unstable_scheduleCallback(f.unstable_NormalPriority,function(){gs===e&&(gs=null);for(var n=0;n<e.length;n+=3){var r=e[n],t=e[n+1],l=e[n+2];if(typeof t!=\"function\"){if(Io(t||r)===null)continue;break}var a=xt(r);a!==null&&(e.splice(n,3),n-=3,Ii(a,{pending:!0,data:l,method:r.method,action:t},t,l))}}))}function rl(e){function n(p){return hs(p,e)}Hr!==null&&hs(Hr,e),Vr!==null&&hs(Vr,e),Ur!==null&&hs(Ur,e),Kl.forEach(n),Yl.forEach(n);for(var r=0;r<Wr.length;r++){var t=Wr[r];t.blockedOn===e&&(t.blockedOn=null)}for(;0<Wr.length&&(r=Wr[0],r.blockedOn===null);)em(r),r.blockedOn===null&&Wr.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(t=0;t<r.length;t+=3){var l=r[t],a=r[t+1],s=l[yn]||null;if(typeof a==\"function\")s||rm(r);else if(s){var o=null;if(a&&a.hasAttribute(\"formAction\")){if(l=a,s=a[yn]||null)o=s.formAction;else if(Io(l)!==null)continue}else o=s.action;typeof o==\"function\"?r[t+1]=o:(r.splice(t,3),t-=3),rm(r)}}}function tm(){function e(a){a.canIntercept&&a.info===\"react-transition\"&&a.intercept({handler:function(){return new Promise(function(s){return l=s})},focusReset:\"manual\",scroll:\"manual\"})}function n(){l!==null&&(l(),l=null),t||setTimeout(r,20)}function r(){if(!t&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:\"react-transition\",history:\"replace\"})}}if(typeof navigation==\"object\"){var t=!1,l=null;return navigation.addEventListener(\"navigate\",e),navigation.addEventListener(\"navigatesuccess\",n),navigation.addEventListener(\"navigateerror\",n),setTimeout(r,100),function(){t=!0,navigation.removeEventListener(\"navigate\",e),navigation.removeEventListener(\"navigatesuccess\",n),navigation.removeEventListener(\"navigateerror\",n),l!==null&&(l(),l=null)}}}function Bo(e){this._internalRoot=e}bs.prototype.render=Bo.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(u(409));var r=n.current,t=Mn();Kf(r,t,e,n,null,null)},bs.prototype.unmount=Bo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Kf(e.current,2,null,e,null,null),Ya(),n[yt]=null}};function bs(e){this._internalRoot=e}bs.prototype.unstable_scheduleHydration=function(e){if(e){var n=dc();e={blockedOn:null,target:e,priority:n};for(var r=0;r<Wr.length&&n!==0&&n<Wr[r].priority;r++);Wr.splice(r,0,e),r===0&&em(e)}};var lm=y.version;if(lm!==\"19.2.8\")throw Error(u(527,lm,\"19.2.8\"));$.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render==\"function\"?Error(u(188)):(e=Object.keys(e).join(\",\"),Error(u(268,e)));return e=x(n),e=e!==null?F(e):null,e=e===null?null:e.stateNode,e};var $h={bundleType:0,version:\"19.2.8\",rendererPackageName:\"react-dom\",currentDispatcherRef:D,reconcilerVersion:\"19.2.8\"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<\"u\"&&(Xl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Xl.isDisabled&&Xl.supportsFiber))try{sl=Xl.inject($h),Cn=Xl}catch{}var Xl;i.createRoot=function(e,n){if(!C(e))throw Error(u(299));var r=!1,t=\"\",l=od,a=cd,s=ud;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(t=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(a=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),n=Qf(e,1,!1,null,null,r,t,null,l,a,s,tm),e[yt]=n.current,wo(e),new Bo(n)},i.hydrateRoot=function(e,n,r){if(!C(e))throw Error(u(299));var t=!1,l=\"\",a=od,s=cd,o=ud,p=null;return r!=null&&(r.unstable_strictMode===!0&&(t=!0),r.identifierPrefix!==void 0&&(l=r.identifierPrefix),r.onUncaughtError!==void 0&&(a=r.onUncaughtError),r.onCaughtError!==void 0&&(s=r.onCaughtError),r.onRecoverableError!==void 0&&(o=r.onRecoverableError),r.formState!==void 0&&(p=r.formState)),n=Qf(e,1,!0,n,r??null,t,l,p,a,s,o,tm),n.context=qf(null),r=n.current,t=Mn(),t=Ts(t),l=Lr(t),l.callback=null,_r(r,l,t),r=t,n.current.lanes=r,ol(n,r),rr(n),e[yt]=n.current,wo(e),new bs(n)},i.version=\"19.2.8\"}),bm=Xn((i,f)=>{\"use strict\";function y(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(y)}catch(b){console.error(b)}}y(),f.exports=gm()}),ym=Xn(i=>{\"use strict\";var f=Symbol.for(\"react.transitional.element\"),y=Symbol.for(\"react.fragment\");function b(u,C,m){var w=null;if(m!==void 0&&(w=\"\"+m),C.key!==void 0&&(w=\"\"+C.key),\"key\"in C){m={};for(var k in C)k!==\"key\"&&(m[k]=C[k])}else m=C;return C=m.ref,{$$typeof:f,type:u,key:w,ref:C!==void 0?C:null,props:m}}i.Fragment=y,i.jsx=b,i.jsxs=b}),qr=Xn((i,f)=>{\"use strict\";f.exports=ym()}),vm=Fn(bm(),1),ys=Fn(pt(),1),Kr={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,f){try{localStorage.setItem(i,f)}catch{}}},vs=()=>{let i=Kr.get(\"gp.id\");i||(i=crypto.randomUUID(),Kr.set(\"gp.id\",i));let f=Kr.get(\"gp.secret\");return f||(f=crypto.randomUUID()+crypto.randomUUID(),Kr.set(\"gp.secret\",f)),{id:i,secret:f,name:Kr.get(\"gp.name\")||\"\"}},xm=i=>Kr.set(\"gp.id\",i),xs=i=>Kr.set(\"gp.name\",i);function Vo(i,f,y){let b=location.protocol===\"https:\"?\"wss\":\"ws\",u=new WebSocket(`${b}://${location.host}/ws`),C=new Promise(m=>{u.onopen=()=>u.send(JSON.stringify({t:\"hello\",id:i.id,name:i.name,secret:i.secret})),u.onmessage=w=>{let k=JSON.parse(w.data);k.t===\"hello-ok\"?m(k):f(k)}});return u.onclose=()=>y&&y(),{ready:C,send:m=>u.readyState===1&&u.send(JSON.stringify(m)),close:()=>u.close()}}var km=()=>{for(let i of[\"gp.id\",\"gp.secret\",\"gp.name\"])try{localStorage.removeItem(i)}catch{}};async function Ge(i,f,y){let b=await fetch(i,{method:y?\"POST\":\"GET\",headers:{\"content-type\":\"application/json\",\"x-id\":f.id,\"x-secret\":f.secret,\"x-name\":encodeURIComponent(f.name||\"\")},body:y?JSON.stringify(y):void 0});if(!b.ok)throw new Error(String(b.status));return b.json()}var Rn=Fn(pt(),1),de=Fn(qr(),1),wm=[\"https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js\",\"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js\"],Sm=i=>new Promise((f,y)=>{if(document.querySelector(`script[src=\"${i}\"]`))return f();let b=document.createElement(\"script\");b.src=i,b.onload=f,b.onerror=()=>y(new Error(\"sdk\")),document.head.appendChild(b)}),jm={\"auth/popup-closed-by-user\":\"\\u0623\\u063A\\u0644\\u0642\\u062A \\u0646\\u0627\\u0641\\u0630\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0642\\u0628\\u0644 \\u0627\\u0644\\u0625\\u0643\\u0645\\u0627\\u0644.\",\"auth/invalid-phone-number\":\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D. \\u0627\\u0643\\u062A\\u0628\\u0647 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\\u060C \\u0645\\u062B\\u0644 +9665xxxxxxxx.\",\"auth/invalid-verification-code\":\"\\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D.\",\"auth/code-expired\":\"\\u0627\\u0646\\u062A\\u0647\\u062A \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0627\\u0644\\u0631\\u0645\\u0632. \\u0627\\u0637\\u0644\\u0628 \\u0631\\u0645\\u0632\\u064B\\u0627 \\u062C\\u062F\\u064A\\u062F\\u064B\\u0627.\",\"auth/too-many-requests\":\"\\u0645\\u062D\\u0627\\u0648\\u0644\\u0627\\u062A \\u0643\\u062B\\u064A\\u0631\\u0629. \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627 \\u062B\\u0645 \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\",\"auth/account-exists-with-different-credential\":\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628 \\u0645\\u0633\\u062C\\u0644 \\u0628\\u0637\\u0631\\u064A\\u0642\\u0629 \\u062F\\u062E\\u0648\\u0644 \\u0623\\u062E\\u0631\\u0649. \\u0627\\u0633\\u062A\\u062E\\u062F\\u0645 \\u0627\\u0644\\u0637\\u0631\\u064A\\u0642\\u0629 \\u0627\\u0644\\u0623\\u0648\\u0644\\u0649.\"};function Nm({onDone:i}){let[f,y]=(0,Rn.useState)(void 0),[b,u]=(0,Rn.useState)(null),[C,m]=(0,Rn.useState)(\"pick\"),[w,k]=(0,Rn.useState)(\"+966\"),[E,x]=(0,Rn.useState)(\"\"),[F,L]=(0,Rn.useState)(\"\"),[W,G]=(0,Rn.useState)(\"\"),[J,ce]=(0,Rn.useState)(!1),ge=(0,Rn.useRef)(null),le=(0,Rn.useRef)(null),ze=(0,Rn.useRef)(null);(0,Rn.useEffect)(()=>{fetch(\"/api/config\").then(ne=>ne.json()).then(async ne=>{if(y(ne.firebase),!!ne.firebase)try{for(let X of wm)await Sm(X);let I=window.firebase;I.apps.length||I.initializeApp(ne.firebase),I.auth().languageCode=\"ar\",u(I)}catch{G(\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u062D\\u0645\\u064A\\u0644 \\u062E\\u062F\\u0645\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644 \\u0648\\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}}).catch(()=>y(null))},[]);let K=async(ne,I)=>{let X=vs(),Qe=await fetch(\"/api/login\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify({idToken:ne,secret:X.secret,name:I})});if(!Qe.ok)throw new Error(\"login\");let Ae=await Qe.json();if(Ae.needName){le.current=ne,m(\"name\");return}xm(Ae.id),xs(Ae.name),i({...X,id:Ae.id,name:Ae.name})},V=async ne=>{G(\"\"),ce(!0);try{await ne()}catch(I){G(jm[I.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}finally{ce(!1)}},xe=ne=>V(async()=>{let I=await b.auth().signInWithPopup(ne());await K(await I.user.getIdToken())}),Oe=()=>V(async()=>{ze.current||(ze.current=new b.auth.RecaptchaVerifier(\"recaptcha\",{size:\"invisible\"})),ge.current=await b.auth().signInWithPhoneNumber(w.trim(),ze.current),m(\"code\")}),ae=()=>V(async()=>{let ne=await ge.current.confirm(E.trim());await K(await ne.user.getIdToken())});return f===void 0?(0,de.jsx)(\"main\",{className:\"app\",children:(0,de.jsx)(\"div\",{className:\"skeleton\"})}):f===null?(0,de.jsxs)(\"main\",{className:\"app\",children:[(0,de.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,de.jsxs)(\"form\",{className:\"card\",style:{display:\"grid\",gap:12},onSubmit:ne=>{ne.preventDefault();let I=F.trim();I&&(xs(I),i({...vs(),name:I}))},children:[(0,de.jsx)(\"p\",{className:\"muted\",children:\"\\u0648\\u0636\\u0639 \\u0627\\u0644\\u062A\\u0637\\u0648\\u064A\\u0631: \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0627\\u0644\\u062D\\u0642\\u064A\\u0642\\u064A \\u063A\\u064A\\u0631 \\u0645\\u0641\\u0639\\u0651\\u0644 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062E\\u0627\\u062F\\u0645.\"}),(0,de.jsx)(\"label\",{htmlFor:\"n\",children:\"\\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643\"}),(0,de.jsx)(\"input\",{id:\"n\",value:F,maxLength:20,onChange:ne=>L(ne.target.value),autoFocus:!0}),(0,de.jsx)(\"button\",{className:\"btn primary\",disabled:!F.trim(),children:\"\\u0627\\u0628\\u062F\\u0623\"})]})]}):(0,de.jsxs)(\"main\",{className:\"app\",children:[(0,de.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,de.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12},children:[C===\"pick\"&&(0,de.jsxs)(de.Fragment,{children:[(0,de.jsx)(\"h2\",{children:\"\\u0633\\u062C\\u0651\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644\"}),(0,de.jsx)(\"button\",{className:\"btn\",disabled:!b||J,onClick:()=>xe(()=>new b.auth.GoogleAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0642\\u0648\\u0642\\u0644\"}),(0,de.jsx)(\"button\",{className:\"btn\",disabled:!b||J,onClick:()=>xe(()=>new b.auth.OAuthProvider(\"apple.com\")),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0623\\u0628\\u0644\"}),(0,de.jsx)(\"button\",{className:\"btn\",disabled:!b||J,onClick:()=>xe(()=>new b.auth.FacebookAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0641\\u064A\\u0633\\u0628\\u0648\\u0643\"}),(0,de.jsx)(\"button\",{className:\"btn primary\",disabled:!b||J,onClick:()=>m(\"phone\"),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644\"})]}),C===\"phone\"&&(0,de.jsxs)(de.Fragment,{children:[(0,de.jsx)(\"label\",{htmlFor:\"ph\",children:\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\"}),(0,de.jsx)(\"input\",{id:\"ph\",type:\"tel\",inputMode:\"tel\",dir:\"ltr\",value:w,onChange:ne=>k(ne.target.value),autoFocus:!0}),(0,de.jsx)(\"button\",{className:\"btn primary\",disabled:J||w.trim().length<8,onClick:Oe,children:\"\\u0623\\u0631\\u0633\\u0644 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642\"}),(0,de.jsx)(\"button\",{className:\"btn\",onClick:()=>m(\"pick\"),children:\"\\u0631\\u062C\\u0648\\u0639\"})]}),C===\"code\"&&(0,de.jsxs)(de.Fragment,{children:[(0,de.jsxs)(\"label\",{htmlFor:\"cd\",children:[\"\\u0623\\u062F\\u062E\\u0644 \\u0627\\u0644\\u0631\\u0645\\u0632 \\u0627\\u0644\\u0645\\u0631\\u0633\\u0644 \\u0625\\u0644\\u0649 \",w]}),(0,de.jsx)(\"input\",{id:\"cd\",inputMode:\"numeric\",autoComplete:\"one-time-code\",dir:\"ltr\",maxLength:6,value:E,onChange:ne=>x(ne.target.value),autoFocus:!0}),(0,de.jsx)(\"button\",{className:\"btn primary\",disabled:J||E.trim().length<6,onClick:ae,children:\"\\u062A\\u0623\\u0643\\u064A\\u062F\"}),(0,de.jsx)(\"button\",{className:\"btn\",onClick:()=>{m(\"phone\"),x(\"\")},children:\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0631\\u0642\\u0645\"})]}),C===\"name\"&&(0,de.jsxs)(de.Fragment,{children:[(0,de.jsx)(\"label\",{htmlFor:\"nm\",children:\"\\u0645\\u0631\\u062D\\u0628\\u064B\\u0627 \\u0628\\u0643. \\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643 \\u0641\\u064A \\u0627\\u0644\\u062A\\u0637\\u0628\\u064A\\u0642\"}),(0,de.jsx)(\"input\",{id:\"nm\",value:F,maxLength:20,onChange:ne=>L(ne.target.value),autoFocus:!0}),(0,de.jsx)(\"button\",{className:\"btn primary\",disabled:J||!F.trim(),onClick:()=>V(()=>K(le.current,F.trim())),children:\"\\u0627\\u0628\\u062F\\u0623\"})]}),W&&(0,de.jsx)(\"p\",{role:\"alert\",style:{color:\"var(--color-danger)\",margin:0},children:W}),(0,de.jsx)(\"div\",{id:\"recaptcha\"})]})]})}var me=Fn(pt(),1),tl=[{id:\"rose\",n:\"\\u0648\\u0631\\u062F\\u0629\",e:\"\\u{1F339}\",p:5,tier:1},{id:\"heart\",n:\"\\u0642\\u0644\\u0628\",e:\"\\u{1F496}\",p:10,tier:1},{id:\"coffee\",n:\"\\u0642\\u0647\\u0648\\u0629\",e:\"\\u2615\",p:20,tier:1},{id:\"star\",n:\"\\u0646\\u062C\\u0645\\u0629\",e:\"\\u2B50\",p:30,tier:1},{id:\"letter\",n:\"\\u0631\\u0633\\u0627\\u0644\\u0629 \\u0648\\u0631\\u062F\",e:\"\\u{1F48C}\",p:50,tier:1},{id:\"bouquet\",n:\"\\u0628\\u0627\\u0642\\u0629\",e:\"\\u{1F490}\",p:150,tier:2},{id:\"butterfly\",n:\"\\u0641\\u0631\\u0627\\u0634\\u0629\",e:\"\\u{1F98B}\",p:300,tier:2},{id:\"ship\",n:\"\\u0633\\u0641\\u064A\\u0646\\u0629\",e:\"\\u{1F6A2}\",p:600,tier:2},{id:\"jet\",n:\"\\u0637\\u0627\\u0626\\u0631\\u0629\",e:\"\\u2708\\uFE0F\",p:900,tier:2},{id:\"tower\",n:\"\\u0628\\u0631\\u062C \\u0627\\u0644\\u0636\\u064A\\u0627\\u0621\",e:\"\\u{1F5FC}\",p:1e3,tier:3},{id:\"lion\",n:\"\\u0623\\u0633\\u062F\",e:\"\\u{1F981}\",p:3e3,tier:3},{id:\"falcon\",n:\"\\u0635\\u0642\\u0631 \\u0627\\u0644\\u0635\\u062D\\u0631\\u0627\\u0621\",e:\"\\u{1F985}\",p:6e3,tier:3}],Yr=[{n:\"\\u0636\\u064A\\u0641\",at:300,c:\"#dfe5ee\"},{n:\"\\u0641\\u0627\\u0631\\u0633\",at:1e3,c:\"#c9a27a\"},{n:\"\\u0646\\u0628\\u064A\\u0644\",at:2500,c:\"#e29b8a\"},{n:\"\\u0646\\u0642\\u064A\\u0628\",at:5e3,c:\"#5ee0a8\"},{n:\"\\u0634\\u064A\\u062E\",at:1e4,c:\"#3fd2d2\"},{n:\"\\u0642\\u0627\\u0626\\u062F\",at:2e4,c:\"#5b9bff\"},{n:\"\\u0648\\u0632\\u064A\\u0631\",at:4e4,c:\"#8a8cff\"},{n:\"\\u0623\\u0645\\u064A\\u0631\",at:8e4,c:\"#b57cff\"},{n:\"\\u0633\\u0644\\u0637\\u0627\\u0646\",at:16e4,c:\"#ffc145\"},{n:\"\\u0645\\u0644\\u0643\",at:32e4,c:\"#ff9a3c\"},{n:\"\\u0625\\u0645\\u0628\\u0631\\u0627\\u0637\\u0648\\u0631\",at:64e4,c:\"#ff6fcf\"},{n:\"\\u0623\\u0633\\u0637\\u0648\\u0631\\u0629\",at:12e5,c:\"#ffe27a\"}],Cm=864e5,Hh=30*Cm,Vh=[[1e7,4],[3e6,5],[1e6,6],[3e5,7],[1,8]],Uo=[100,480,1015,3858,8502,14213,3e5,1e6,3e6,1e7],Wo=(i,f)=>`url(\"data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300' preserveAspectRatio='${f}'>${i}</svg>`)}\")`,ht=(i,f,y,b=\"\")=>`${Wo(`<path d='M0 300V190Q60 130 120 175T250 150T400 185V300Z' fill='${f}'/><path d='M0 300V235Q90 190 190 228T400 215V300Z' fill='${y}'/>`,\"none\")} bottom/100% 38% no-repeat, ${Wo(b,\"xMidYMin meet\")} 50% 0/100% 34% no-repeat, ${i}`,ks=[ht(\"linear-gradient(180deg,#0c0a3a,#2b2a8c 55%,#6a4fb0)\",\"#1b1a5c\",\"#0d0c33\",\"<circle cx='310' cy='60' r='26' fill='#fff6c8'/><circle cx='60' cy='40' r='2' fill='#fff'/><circle cx='150' cy='70' r='1.6' fill='#fff'/><circle cx='230' cy='30' r='2' fill='#fff'/>\"),ht(\"linear-gradient(180deg,#0f3a34,#2f8a5c 55%,#a8d08a)\",\"#1f6b45\",\"#0f3d2a\",\"<rect x='70' y='150' width='10' height='60' fill='#4a2f1a'/><circle cx='75' cy='140' r='38' fill='#1f7a3f'/><circle cx='300' cy='70' r='20' fill='#ffe9a8' opacity='.8'/>\"),ht(\"linear-gradient(180deg,#3a0f3c,#c2467a 50%,#ffb36b)\",\"#5a1f4f\",\"#2a0c2c\",\"<circle cx='200' cy='120' r='46' fill='#ffd9a0' opacity='.85'/><g fill='#2a0c2c'><rect x='40' y='150' width='24' height='80'/><rect x='70' y='130' width='20' height='100'/><rect x='300' y='140' width='28' height='90'/><rect x='334' y='120' width='22' height='110'/></g>\"),ht(\"linear-gradient(180deg,#062447,#1565b0 55%,#79c7f0)\",\"#0f4f8c\",\"#07284f\",\"<circle cx='320' cy='55' r='22' fill='#fff' opacity='.8'/><path d='M0 250Q50 238 100 250T200 250T300 250T400 250V300H0Z' fill='#4aa3df' opacity='.5'/>\"),ht(\"linear-gradient(180deg,#4a2a0a,#d98a2b 55%,#ffd98a)\",\"#b86a1c\",\"#6e3a0c\",\"<circle cx='90' cy='70' r='30' fill='#fff2c0'/>\"),ht(\"linear-gradient(180deg,#05050d,#1b1b3a 60%,#3a3a66)\",\"#23234a\",\"#0d0d22\",\"<g fill='#fff'><circle cx='40' cy='40' r='2'/><circle cx='120' cy='90' r='1.5'/><circle cx='200' cy='30' r='2'/><circle cx='280' cy='80' r='1.8'/><circle cx='350' cy='40' r='2'/><circle cx='80' cy='140' r='1.4'/></g>\")],Ee=Fn(qr(),1),ws=i=>i>=0?Yr[i].n:\"\\u0639\\u0636\\u0648\",fn=i=>i&&i.av?`/api/avatar/${i.id}?v=${i.av}`:null,Em=[[\"#e6ebf3\",\"#8895ad\",\"#ffffff\"],[\"#e0b890\",\"#8a5a2c\",\"#ffe8cf\"],[\"#f0a898\",\"#a2483a\",\"#ffe1da\"],[\"#5df0b4\",\"#0a7a52\",\"#d6fff0\"],[\"#4fe3e3\",\"#0b7a86\",\"#d8ffff\"],[\"#6fa8ff\",\"#1c47b8\",\"#e0ecff\"],[\"#9a9cff\",\"#3c3fc0\",\"#e7e8ff\"],[\"#c690ff\",\"#6a2bc4\",\"#f1e3ff\"],[\"#ffd54a\",\"#a86a00\",\"#fff6c8\"],[\"#ffae4d\",\"#b24a00\",\"#ffe9cc\"],[\"#ff7fd8\",\"#a01a8c\",\"#ffe3f7\"],[\"#fff0a0\",\"#d47a00\",\"#ffffff\"]];function zm({rk:i,s:f}){if(i<0)return null;let[y,b,u]=Em[i],C=`g${i}`,m=f*1,w=i>=2?[[50,2],[98,50],[50,98],[2,50]].slice(0,i>=5?4:2):[];return(0,Ee.jsxs)(\"svg\",{className:\"frsvg\",viewBox:\"-30 -30 160 160\",width:f*1.6,height:f*1.6,\"aria-hidden\":\"true\",children:[(0,Ee.jsx)(\"defs\",{children:(0,Ee.jsxs)(\"linearGradient\",{id:C,x1:\"0\",y1:\"0\",x2:\"1\",y2:\"1\",children:[(0,Ee.jsx)(\"stop\",{offset:\"0\",stopColor:u}),(0,Ee.jsx)(\"stop\",{offset:\".45\",stopColor:y}),(0,Ee.jsx)(\"stop\",{offset:\"1\",stopColor:b})]})}),i>=6&&[0,1].map(k=>(0,Ee.jsxs)(\"g\",{transform:k?\"translate(100 0) scale(-1 1)\":\"\",children:[(0,Ee.jsx)(\"path\",{d:\"M-2 44 C-26 18 -34 38 -22 60 C-30 58 -30 74 -14 76 C-18 84 -6 88 4 78 Z\",fill:`url(#${C})`,stroke:b,strokeWidth:\"1.2\"}),(0,Ee.jsx)(\"path\",{d:\"M-6 50 C-18 44 -24 52 -18 62\",fill:\"none\",stroke:u,strokeWidth:\"1.4\",opacity:\".8\"})]},k)),(0,Ee.jsx)(\"circle\",{cx:\"50\",cy:\"50\",r:\"47\",fill:\"none\",stroke:`url(#${C})`,strokeWidth:i>=8?7:i>=3?5.5:4.5}),(0,Ee.jsx)(\"circle\",{cx:\"50\",cy:\"50\",r:\"43.5\",fill:\"none\",stroke:b,strokeWidth:\"1\",opacity:\".55\"}),i>=4&&(0,Ee.jsx)(\"circle\",{cx:\"50\",cy:\"50\",r:\"50.5\",fill:\"none\",stroke:u,strokeWidth:\".8\",strokeDasharray:\"2 5\",opacity:\".9\"}),w.map(([k,E],x)=>(0,Ee.jsxs)(\"g\",{children:[(0,Ee.jsx)(\"circle\",{cx:k,cy:E,r:\"5.2\",fill:b}),(0,Ee.jsx)(\"circle\",{cx:k,cy:E,r:\"3.6\",fill:u}),(0,Ee.jsx)(\"circle\",{cx:k-1,cy:E-1,r:\"1.2\",fill:\"#fff\"})]},x)),i>=8&&(0,Ee.jsxs)(\"g\",{transform:\"translate(50 -4)\",children:[(0,Ee.jsx)(\"path\",{d:\"M-17 6 L-19 -12 L-9 -4 L0 -16 L9 -4 L19 -12 L17 6 Z\",fill:`url(#${C})`,stroke:b,strokeWidth:\"1.3\",strokeLinejoin:\"round\"}),(0,Ee.jsx)(\"circle\",{cx:\"0\",cy:\"-16\",r:\"2.6\",fill:u}),(0,Ee.jsx)(\"circle\",{cx:\"-19\",cy:\"-12\",r:\"2.2\",fill:u}),(0,Ee.jsx)(\"circle\",{cx:\"19\",cy:\"-12\",r:\"2.2\",fill:u})]}),i>=10&&(0,Ee.jsxs)(\"g\",{className:\"spk\",fill:\"#fff\",children:[(0,Ee.jsx)(\"path\",{d:\"M8 20 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2z\"}),(0,Ee.jsx)(\"path\",{d:\"M92 74 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6-4 -4-1.6 4-1.6z\"})]})]})}function mn({name:i,rk:f=-1,size:y=52,speaking:b,src:u,children:C}){return(0,Ee.jsxs)(\"span\",{className:`frame f${f} ${b?\"sp\":\"\"}`,style:{width:y+8,height:y+8},children:[(0,Ee.jsx)(\"span\",{className:\"avatar\",style:{width:y,height:y,fontSize:y*.36,overflow:\"hidden\"},children:u?(0,Ee.jsx)(\"img\",{src:u,alt:i||\"\",style:{width:\"100%\",height:\"100%\",borderRadius:\"50%\",objectFit:\"cover\"}}):C??(i||\"\\u061F\")[0]}),(0,Ee.jsx)(zm,{rk:f,s:y+8})]})}var Pm=i=>i<0?-1:Math.floor(i/2),ll=({n:i})=>(0,Ee.jsxs)(\"span\",{className:\"lvb\",children:[\"LV.\",i]}),c=Fn(qr(),1),Lm=i=>Math.max(0,Math.ceil((i-Date.now())/864e5)),Qo=({me:i,open:f})=>i?.rankWarn?(0,c.jsxs)(\"button\",{className:\"warnbar\",onClick:()=>f(\"wallet\"),children:[\"\\u26A0\\uFE0F \\u0631\\u062A\\u0628\\u062A\\u0643 \\xAB\",Yr[i.rankWarn.rank].n,\"\\xBB \\u0633\\u062A\\u0646\\u062E\\u0641\\u0636 \\u0628\\u0639\\u062F \",i.rankWarn.daysLeft===1?\"\\u064A\\u0648\\u0645 \\u0648\\u0627\\u062D\\u062F\":\"\\u064A\\u0648\\u0645\\u064A\\u0646\",\". \\u0627\\u0634\\u062D\\u0646 \",i.rankWarn.need.toLocaleString(\"en\"),\" \\u0644\\u0624\\u0644\\u0624\\u0629 \\u0644\\u0644\\u062D\\u0641\\u0627\\u0638 \\u0639\\u0644\\u064A\\u0647\\u0627.\"]}):null,_m=[[\"games\",\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\",\"M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z\"],[\"rooms\",\"\\u063A\\u0631\\u0641\\u0629 \\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3\"],[\"msgs\",\"\\u0627\\u0644\\u0631\\u0633\\u0627\\u0626\\u0644\",\"M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z\"],[\"me\",\"\\u062D\\u0633\\u0627\\u0628\\u064A\",\"M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z\"]],Tm=({d:i})=>(0,c.jsx)(\"svg\",{width:\"24\",height:\"24\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",strokeLinejoin:\"round\",\"aria-hidden\":\"true\",children:(0,c.jsx)(\"path\",{d:i})}),qo=()=>{try{return JSON.parse(localStorage.getItem(\"gp.recent\")||\"[]\")}catch{return[]}},Om=(i,f)=>{try{let y=qo().filter(b=>b.id!==i);y.unshift({id:i,name:f,ts:Date.now()}),localStorage.setItem(\"gp.recent\",JSON.stringify(y.slice(0,20)))}catch{}};function Mm(i){let[f,y]=(0,me.useState)(null);return(0,me.useEffect)(()=>{if(!i)return;let b=!0,u=()=>fetch(\"/api/rooms\").then(m=>m.json()).then(m=>b&&y(m)).catch(()=>b&&y([]));u();let C=setInterval(u,4e3);return()=>{b=!1,clearInterval(C)}},[i]),f}async function Ko(i,f){return new Promise(async y=>{let b=Vo(i,u=>{u.t===\"created\"&&(b.close(),y(u.id))});await b.ready,b.send({t:\"create\",name:String(f||\"\").trim()})})}function Fm({user:i,setUser:f,onOpen:y,say:b,toast:u}){let[C,m]=(0,me.useState)(\"rooms\"),[w,k]=(0,me.useState)(null),[E,x]=(0,me.useState)(null),F=Mm(C===\"rooms\"||C===\"games\"||w===\"events\"),L=()=>Ge(\"/api/me\",i).then(x).catch(()=>x({id:i.id,name:i.name,admin:!1}));(0,me.useEffect)(()=>{L()},[i.id,C,w]);let W=ge=>{m(ge),k(null)},G=ge=>{let le=(F||[]).find(ze=>ze.id===ge);le&&Om(le.id,le.name),y(ge)},J={user:i,rooms:F,onOpen:G,say:b,open:k},ce=()=>k(null);return(0,c.jsxs)(\"div\",{className:\"lobby\",children:[w===\"payments\"?(0,c.jsx)(Jn,{back:()=>k(\"wallet\"),title:\"\\u0625\\u062F\\u0627\\u0631\\u0629 \\u0627\\u0644\\u0645\\u062F\\u0641\\u0648\\u0639\\u0627\\u062A\",children:(0,c.jsx)(fp,{me:E})}):w===\"collection\"?(0,c.jsx)(Jn,{back:ce,title:\"\\u0645\\u0642\\u062A\\u0646\\u064A\\u0627\\u062A\\u064A\",children:(0,c.jsx)(up,{...J,me:E,reload:L})}):w===\"wallet\"?(0,c.jsx)(Qm,{...J,me:E,reload:L,back:ce}):w===\"wajaha\"?(0,c.jsx)(Wm,{...J,me:E,reload:L,back:ce}):w===\"edit\"?(0,c.jsx)(Vm,{...J,me:E,setUser:f,reload:L,back:ce}):w===\"myid\"?(0,c.jsx)(Jn,{back:ce,title:\"\\u0645\\u0639\\u0631\\u0651\\u0641\\u064A \\u0627\\u0644\\u0645\\u0645\\u064A\\u0632\",children:(0,c.jsx)(qm,{...J,me:E,reload:L})}):w===\"families\"?(0,c.jsx)(Jn,{back:ce,title:\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\",children:(0,c.jsx)(Km,{...J,me:E,reload:L})}):w===\"events\"?(0,c.jsx)(Jn,{back:ce,title:\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\",children:(0,c.jsx)(Ym,{rooms:F,onOpen:G})}):w===\"ranks\"?(0,c.jsx)(Jn,{back:ce,title:\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\",children:(0,c.jsx)(Bm,{})}):w===\"settings\"?(0,c.jsx)(Jn,{back:ce,title:\"\\u0627\\u0644\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A\",children:(0,c.jsx)(Gm,{...J,me:E,setUser:f})}):w===\"admin\"?(0,c.jsx)(Jn,{back:ce,title:\"\\u0644\\u0648\\u062D\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646\",children:(0,c.jsx)(Xm,{...J})}):C===\"rooms\"?(0,c.jsx)(Im,{...J,me:E}):C===\"games\"?(0,c.jsx)($m,{...J,me:E}):C===\"msgs\"?(0,c.jsx)(cp,{user:i,me:E,say:b}):(0,c.jsx)(Hm,{...J,me:E}),u&&(0,c.jsx)(\"div\",{className:\"toast\",role:\"alert\",style:{zIndex:50},children:u}),(0,c.jsx)(\"nav\",{className:\"tabbar\",\"aria-label\":\"\\u0627\\u0644\\u062A\\u0646\\u0642\\u0644\",children:_m.map(([ge,le,ze])=>(0,c.jsxs)(\"button\",{className:`tab ${C===ge&&!w?\"on\":\"\"}`,\"aria-current\":C===ge&&!w?\"page\":void 0,onClick:()=>W(ge),children:[(0,c.jsx)(Tm,{d:ze}),(0,c.jsx)(\"span\",{children:le})]},ge))})]})}function Jn({back:i,title:f,children:y}){return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(\"div\",{className:\"lhead\",children:(0,c.jsxs)(\"div\",{className:\"row\",children:[(0,c.jsx)(\"button\",{className:\"btn\",onClick:i,style:{background:\"rgba(255,255,255,.18)\",color:\"#fff\"},children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,c.jsx)(\"h1\",{className:\"grow\",children:f})]})}),(0,c.jsx)(\"div\",{className:\"lbody\",children:y})]})}var Rm=({me:i,open:f})=>(0,c.jsxs)(\"button\",{className:\"wchip\",onClick:()=>f(\"wallet\"),children:[(0,c.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"}),\" \",(i?.pearls??0).toLocaleString(\"en\"),\" \",(0,c.jsx)(\"span\",{style:{background:\"#ffd54a\",color:\"#4a2a00\",borderRadius:99,padding:\"0 7px\"},children:\"+\"})]}),Yo=({r:i,cls:f=\"\"})=>{let[y,b]=(0,me.useState)(!1);return(0,c.jsxs)(\"span\",{className:`rimg2 ${f}`,children:[!y&&i.iv?(0,c.jsx)(\"img\",{src:`/api/room-img/${i.id}?v=${i.iv}`,alt:\"\",onError:()=>b(!0)}):null,(0,c.jsx)(\"b\",{children:i.name.slice(0,1)})]})};function gt({r:i,onOpen:f,mine:y}){return(0,c.jsxs)(\"button\",{className:`brow ${y?\"mine\":\"\"}`,onClick:()=>f(i.id),children:[(i.playing||i.party)&&(0,c.jsx)(\"span\",{className:\"corner\",children:i.party?\"\\u062D\\u0641\\u0644\\u0629\":\"\\u0644\\u0648\\u062F\\u0648\"}),(0,c.jsx)(Yo,{r:i}),(0,c.jsxs)(\"div\",{className:\"grow\",style:{display:\"grid\",gap:8},children:[(0,c.jsxs)(\"b\",{className:\"bt\",children:[i.name,y?(0,c.jsx)(\"span\",{className:\"pill mod\",style:{marginInlineStart:6},children:\"\\u063A\\u0631\\u0641\\u062A\\u064A\"}):null]}),(0,c.jsx)(\"span\",{className:\"muted\",children:i.owner}),(0,c.jsxs)(\"span\",{className:\"cnt\",children:[(0,c.jsxs)(\"svg\",{width:\"14\",height:\"14\",viewBox:\"0 0 24 24\",fill:\"currentColor\",\"aria-hidden\":\"true\",children:[(0,c.jsx)(\"circle\",{cx:\"12\",cy:\"8\",r:\"4\"}),(0,c.jsx)(\"path\",{d:\"M4 21a8 8 0 0 1 16 0z\"})]}),i.count]})]})]})}function Dm({r:i,onOpen:f}){return(0,c.jsxs)(\"button\",{className:\"pcard\",onClick:()=>f(i.id),children:[(0,c.jsx)(Yo,{r:i,cls:\"sq\"}),(0,c.jsxs)(\"span\",{className:\"pcnt\",children:[i.count,\" \",(0,c.jsxs)(\"svg\",{width:\"12\",height:\"12\",viewBox:\"0 0 24 24\",fill:\"currentColor\",\"aria-hidden\":\"true\",children:[(0,c.jsx)(\"circle\",{cx:\"12\",cy:\"8\",r:\"4\"}),(0,c.jsx)(\"path\",{d:\"M4 21a8 8 0 0 1 16 0z\"})]})]}),(0,c.jsx)(\"b\",{children:i.name})]})}var Am=i=>{let f=Math.round((Date.now()-i)/6e4);return f<60?`\\u0645\\u0646\\u0630 ${Math.max(1,f)} \\u062F`:f<1440?`\\u0645\\u0646\\u0630 ${Math.round(f/60)} \\u0633`:`\\u0645\\u0646\\u0630 ${Math.round(f/1440)} \\u064A\\u0648\\u0645`};function Im({user:i,me:f,rooms:y,onOpen:b,open:u}){let[C,m]=(0,me.useState)(\"rec\"),[w,k]=(0,me.useState)(\"recent\"),[E,x]=(0,me.useState)(\"trend\"),[F,L]=(0,me.useState)(\"\"),[W,G]=(0,me.useState)(!1),[J,ce]=(0,me.useState)(!1),ge=(y||[]).find(I=>I.ownerId===i.id),le=[...(y||[]).filter(I=>!F.trim()||I.name.includes(F.trim())||I.id===F.trim())].sort((I,X)=>X.count-I.count),ze=qo(),K=ze.filter(I=>Date.now()-I.ts<864e5),V=ze.filter(I=>Date.now()-I.ts>=864e5),xe=I=>(y||[]).find(X=>X.id===I),Oe=async()=>{ce(!0),b(await Ko(i,`\\u063A\\u0631\\u0641\\u0629 ${i.name}`))},ae=({x:I})=>{let X=xe(I.id);return X?(0,c.jsx)(gt,{r:X,onOpen:b,mine:X.ownerId===i.id}):(0,c.jsxs)(\"div\",{className:\"brow\",style:{opacity:.55,cursor:\"default\"},children:[(0,c.jsx)(\"span\",{className:\"rimg2\",children:(0,c.jsx)(\"b\",{children:I.name.slice(0,1)})}),(0,c.jsxs)(\"div\",{className:\"grow\",children:[(0,c.jsx)(\"b\",{className:\"bt\",children:I.name}),(0,c.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0645\\u063A\\u0644\\u0642\\u0629 \\u062D\\u0627\\u0644\\u064A\\u064B\\u0627 \\xB7 \",Am(I.ts)]})]})]})},ne=[[\"mine\",\"\\u0645\\u062C\\u0644\\u0633\\u064A\"],[\"rec\",\"\\u0627\\u0644\\u0631\\u0627\\u0626\\u062C\"],[\"disc\",\"\\u0627\\u0644\\u0633\\u0627\\u062D\\u0629\"]];return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(\"div\",{className:\"lhead hdr\",children:(0,c.jsxs)(\"div\",{className:\"htop\",children:[(0,c.jsxs)(\"div\",{className:\"hico\",children:[(0,c.jsx)(\"button\",{\"aria-label\":\"\\u0628\\u062D\\u062B\",onClick:()=>G(!W),children:(0,c.jsxs)(\"svg\",{width:\"26\",height:\"26\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",children:[(0,c.jsx)(\"circle\",{cx:\"11\",cy:\"11\",r:\"7\"}),(0,c.jsx)(\"path\",{d:\"M20 20l-4-4\"})]})}),(0,c.jsx)(\"button\",{\"aria-label\":\"\\u063A\\u0631\\u0641\\u062A\\u064A\",onClick:ge?()=>b(ge.id):Oe,children:(0,c.jsx)(\"svg\",{width:\"26\",height:\"26\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",strokeLinejoin:\"round\",children:(0,c.jsx)(\"path\",{d:\"M4 11l8-7 8 7v9H4zM12 10v6M9 13h6\"})})}),(0,c.jsx)(\"button\",{\"aria-label\":\"\\u062E\\u0632\\u0627\\u0626\\u0646\\u064A\",onClick:()=>u(\"wallet\"),children:(0,c.jsxs)(\"span\",{className:\"wchip\",style:{padding:\"2px 10px\"},children:[(0,c.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"}),\" \",(f?.pearls??0).toLocaleString(\"en\")]})})]}),(0,c.jsx)(\"div\",{className:\"htabs\",role:\"tablist\",children:ne.map(([I,X])=>(0,c.jsx)(\"button\",{role:\"tab\",\"aria-selected\":C===I,className:C===I?\"on\":\"\",onClick:()=>m(I),children:X},I))})]})}),(0,c.jsxs)(\"div\",{className:\"sheetbody\",children:[(0,c.jsx)(Qo,{me:f,open:u}),W&&(0,c.jsx)(\"input\",{\"aria-label\":\"\\u0628\\u062D\\u062B\",placeholder:\"\\u0627\\u0628\\u062D\\u062B \\u0628\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u0623\\u0648 \\u0631\\u0642\\u0645\\u0647\\u0627\",value:F,onChange:I=>L(I.target.value),autoFocus:!0}),y===null&&(0,c.jsx)(\"div\",{className:\"skeleton\"}),C===\"rec\"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(\"button\",{className:\"banner pinkb\",onClick:()=>u(\"families\"),children:[(0,c.jsxs)(\"span\",{className:\"grow\",children:[(0,c.jsx)(\"b\",{children:\"\\u0627\\u0646\\u0636\\u0645 \\u0625\\u0644\\u0649 \\u0639\\u0627\\u0626\\u0644\\u0629\"}),(0,c.jsx)(\"small\",{children:\"\\u0627\\u0644\\u0639\\u0628 \\u0648\\u062A\\u062D\\u062F\\u064E\\u0651 \\u0645\\u0639 \\u0623\\u0635\\u062F\\u0642\\u0627\\u0621 \\u0639\\u0627\\u0626\\u0644\\u062A\\u0643\"})]}),(0,c.jsx)(\"span\",{className:\"bpill\",children:\"\\u0627\\u0633\\u062A\\u0643\\u0634\\u0641\"})]}),(0,c.jsx)(\"h3\",{children:\"\\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643 \\u0627\\u0644\\u0622\\u0646\"}),(0,c.jsx)(\"p\",{className:\"muted\",style:{margin:0},children:\"\\u0633\\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0635\\u0648\\u0631 \\u0645\\u0646 \\u062A\\u062A\\u0627\\u0628\\u0639\\u0647\\u0645 \\u0648\\u0647\\u0645 \\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643.\"}),(0,c.jsx)(\"h3\",{children:\"\\u0627\\u0644\\u0623\\u0628\\u0631\\u0632 \\u0627\\u0644\\u0622\\u0646\"}),y&&le.length===0&&(0,c.jsx)(\"p\",{className:\"muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641 \\u0646\\u0634\\u0637\\u0629 \\u062D\\u0627\\u0644\\u064A\\u064B\\u0627\\u060C \\u0643\\u0646 \\u0623\\u0648\\u0644 \\u0645\\u0646 \\u064A\\u0641\\u062A\\u062D \\u063A\\u0631\\u0641\\u0629.\"}),(0,c.jsx)(\"div\",{className:\"pgrid3\",children:le.slice(0,6).map(I=>(0,c.jsx)(Dm,{r:I,onOpen:b},I.id))}),le.length>6&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(\"h3\",{children:\"\\u063A\\u0631\\u0641 \\u0642\\u062F \\u062A\\u0639\\u062C\\u0628\\u0643\"}),le.slice(6).map(I=>(0,c.jsx)(gt,{r:I,onOpen:b,mine:I.ownerId===i.id},I.id))]})]}),C===\"mine\"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(\"button\",{className:\"banner blueb\",onClick:()=>u(\"games\"),children:(0,c.jsx)(\"span\",{className:\"grow\",children:(0,c.jsx)(\"b\",{children:\"\\u0644\\u0648\\u062F\\u0648\"})})}),(0,c.jsxs)(\"div\",{className:\"utabs\",children:[(0,c.jsx)(\"button\",{className:w===\"follow\"?\"on\":\"\",onClick:()=>k(\"follow\"),children:\"\\u0645\\u062A\\u0627\\u0628\\u0639\\u0627\\u062A\\u064A\"}),(0,c.jsx)(\"button\",{className:w===\"recent\"?\"on\":\"\",onClick:()=>k(\"recent\"),children:\"\\u0632\\u0631\\u062A\\u0647\\u0627 \\u0645\\u0624\\u062E\\u0631\\u064B\\u0627\"})]}),w===\"follow\"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(\"h3\",{children:\"\\u0623\\u0635\\u062F\\u0642\\u0627\\u0626\\u064A\"}),(0,c.jsx)(\"p\",{className:\"muted\",style:{margin:0},children:\"\\u0633\\u064A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0623\\u0635\\u062F\\u0642\\u0627\\u0624\\u0643 \\u0648\\u0623\\u064A\\u0646 \\u0647\\u0645 \\u0628\\u0639\\u062F \\u062A\\u0641\\u0639\\u064A\\u0644 \\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629.\"}),(0,c.jsx)(\"h3\",{children:\"\\u063A\\u0631\\u0641\\u062A\\u064A\"}),y&&ge?(0,c.jsx)(gt,{r:ge,onOpen:b,mine:!0}):y&&(0,c.jsxs)(\"div\",{className:\"brow\",style:{display:\"grid\",gap:8},children:[(0,c.jsx)(\"span\",{className:\"muted\",children:\"\\u0645\\u0627 \\u0639\\u0646\\u062F\\u0643 \\u063A\\u0631\\u0641\\u0629 \\u0628\\u0639\\u062F. \\u0644\\u0643\\u0644 \\u0634\\u062E\\u0635 \\u063A\\u0631\\u0641\\u0629 \\u0648\\u0627\\u062D\\u062F\\u0629.\"}),(0,c.jsx)(\"button\",{className:\"btn primary big\",disabled:J,onClick:Oe,children:\"\\u0623\\u0646\\u0634\\u0626 \\u063A\\u0631\\u0641\\u062A\\u064A\"})]})]}),w===\"recent\"&&(0,c.jsxs)(c.Fragment,{children:[y&&ge&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(\"h3\",{children:\"\\u063A\\u0631\\u0641\\u062A\\u064A\"}),(0,c.jsx)(gt,{r:ge,onOpen:b,mine:!0})]}),(0,c.jsx)(\"h3\",{children:\"\\u062E\\u0644\\u0627\\u0644 24 \\u0633\\u0627\\u0639\\u0629\"}),K.length===0&&(0,c.jsx)(\"p\",{className:\"muted\",style:{margin:0},children:\"\\u0644\\u0645 \\u062A\\u062F\\u062E\\u0644 \\u0623\\u064A \\u063A\\u0631\\u0641\\u0629 \\u0627\\u0644\\u064A\\u0648\\u0645.\"}),K.map(I=>(0,c.jsx)(ae,{x:I},I.id)),V.length>0&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(\"h3\",{children:\"\\u0645\\u0646\\u0630 24 \\u0633\\u0627\\u0639\\u0629\"}),V.map(I=>(0,c.jsx)(ae,{x:I},I.id))]})]})]}),C===\"disc\"&&(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(\"button\",{className:\"banner goldb\",onClick:()=>u(\"ranks\"),children:[(0,c.jsx)(\"span\",{className:\"grow\",children:(0,c.jsx)(\"b\",{children:\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\"})}),(0,c.jsx)(\"span\",{style:{fontSize:34},\"aria-hidden\":\"true\",children:\"\\u{1F3C6}\"})]}),(0,c.jsx)(\"div\",{className:\"trio\",children:[[\"events\",\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\",\"tp\"],[\"families\",\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\",\"tg\"],[\"ranks\",\"\\u0627\\u0644\\u062A\\u0631\\u062A\\u064A\\u0628\",\"to\"]].map(([I,X,Qe])=>(0,c.jsx)(\"button\",{className:`trio-i ${Qe}`,onClick:()=>u(I),children:X},I))}),(0,c.jsx)(\"div\",{className:\"utabs three\",children:[[\"trend\",\"\\u0627\\u0644\\u063A\\u0631\\u0641 \\u0627\\u0644\\u0631\\u0627\\u0626\\u062C\\u0629\"],[\"games\",\"\\u063A\\u0631\\u0641 \\u0627\\u0644\\u0644\\u0639\\u0628\"],[\"fav\",\"\\u0627\\u0644\\u0645\\u062D\\u0641\\u0648\\u0638\\u0629\"]].map(([I,X])=>(0,c.jsx)(\"button\",{className:E===I?\"on\":\"\",onClick:()=>x(I),children:X},I))}),E===\"fav\"&&(0,c.jsx)(\"p\",{className:\"muted\",children:\"\\u0633\\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u063A\\u0631\\u0641\\u0643 \\u0627\\u0644\\u0645\\u062D\\u0641\\u0648\\u0638\\u0629.\"}),E!==\"fav\"&&y&&(E===\"games\"?le.filter(I=>I.playing):le).length===0&&(0,c.jsx)(\"p\",{className:\"muted\",children:\"\\u0644\\u0627 \\u062A\\u0648\\u062C\\u062F \\u063A\\u0631\\u0641 \\u062D\\u0627\\u0644\\u064A\\u064B\\u0627.\"}),E!==\"fav\"&&(E===\"games\"?le.filter(I=>I.playing):le).map(I=>(0,c.jsx)(gt,{r:I,onOpen:b,mine:I.ownerId===i.id},I.id))]})]})]})}function $m({user:i,me:f,rooms:y,onOpen:b,open:u}){let C=async()=>{let k=(y||[]).find(E=>E.ownerId===i.id);b(k?k.id:await Ko(i,`\\u0644\\u0648\\u062F\\u0648 ${i.name}`))},m=[[\"\\u0644\\u0648\\u062F\\u0648\",\"\\u{1F3B2}\",[\"#ff7a45\",\"#d6336c\"],!0],[\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u{1F0CF}\",[\"#7048e8\",\"#3b5bdb\"],!1],[\"\\u0628\\u0644\\u0648\\u062A\",\"\\u2660\\uFE0F\",[\"#2b8a3e\",\"#0b7285\"],!1],[\"\\u0643\\u064A\\u0631\\u0645\",\"\\u26AA\",[\"#f08c00\",\"#e8590c\"],!1],[\"\\u062F\\u0648\\u0645\\u064A\\u0646\\u0648\",\"\\u{1F063}\",[\"#1c7ed6\",\"#5f3dc4\"],!1],[\"\\u0645\\u0627\\u0641\\u064A\\u0627\",\"\\u{1F575}\\uFE0F\",[\"#495057\",\"#212529\"],!1]],w=(y||[]).filter(k=>k.playing);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(\"div\",{className:\"lhead\",children:[(0,c.jsxs)(\"div\",{className:\"row\",children:[(0,c.jsx)(\"h1\",{className:\"grow\",children:\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\"}),(0,c.jsx)(Rm,{me:f,open:u})]}),(0,c.jsx)(\"p\",{className:\"muted\",style:{margin:\"6px 0 0\"},children:\"\\u0627\\u0644\\u0639\\u0628 \\u0645\\u0639 \\u0627\\u0644\\u0623\\u0635\\u062F\\u0642\\u0627\\u0621 \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\u0635\\u0648\\u062A\\u064A\\u0629\"})]}),(0,c.jsxs)(\"div\",{className:\"lbody\",children:[(0,c.jsx)(\"div\",{className:\"grid3\",children:m.map(([k,E,[x,F],L])=>(0,c.jsxs)(\"button\",{className:`gcard ${L?\"\":\"off\"}`,style:{background:`linear-gradient(160deg,${x},${F})`},onClick:L?C:void 0,children:[(0,c.jsx)(\"span\",{className:\"em\",children:E}),k,!L&&(0,c.jsx)(\"span\",{className:\"soon\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},k))}),(0,c.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629 \\u0648\\u0627\\u0644\\u0644\\u0639\\u0628\"}),y===null&&(0,c.jsx)(\"div\",{className:\"skeleton\"}),y&&w.length===0&&(0,c.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u0623\\u0644\\u0639\\u0627\\u0628 \\u062C\\u0627\\u0631\\u064A\\u0629 \\u0627\\u0644\\u0622\\u0646. \\u0627\\u0636\\u063A\\u0637 \\u0644\\u0648\\u062F\\u0648 \\u0644\\u062A\\u0628\\u062F\\u0623 \\u0641\\u064A \\u063A\\u0631\\u0641\\u062A\\u0643.\"}),w.map(k=>(0,c.jsx)(gt,{r:k,onOpen:b},k.id))]})]})}function Bm(){let[i,f]=(0,me.useState)(\"received\"),[y,b]=(0,me.useState)(null),u={received:[\"\\u0627\\u0644\\u0645\\u0634\\u0627\\u0647\\u064A\\u0631\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0627\\u0633\\u062A\\u0642\\u0628\\u0644 \\u0647\\u062F\\u0627\\u064A\\u0627\"],sent:[\"\\u0627\\u0644\\u062F\\u0627\\u0639\\u0645\\u0648\\u0646\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0623\\u0631\\u0633\\u0644 \\u0647\\u062F\\u0627\\u064A\\u0627\"],charged:[\"\\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0634\\u062D\\u0646\"]};return(0,me.useEffect)(()=>{b(null);let C=localStorage.getItem(\"gp.id\"),m=localStorage.getItem(\"gp.secret\");fetch(\"/api/ranks?t=\"+i,{headers:{\"x-id\":C,\"x-secret\":m}}).then(w=>w.json()).then(b).catch(()=>b([]))},[i]),(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(\"div\",{className:\"seg\",role:\"tablist\",children:Object.entries(u).map(([C,[m]])=>(0,c.jsx)(\"button\",{role:\"tab\",\"aria-selected\":i===C,className:i===C?\"on\":\"\",onClick:()=>f(C),children:m},C))}),(0,c.jsx)(\"span\",{className:\"muted\",children:u[i][1]}),y===null&&(0,c.jsx)(\"div\",{className:\"skeleton\"}),y&&y.length===0&&(0,c.jsx)(\"p\",{className:\"card muted\",children:\"\\u0627\\u0644\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0641\\u0627\\u0631\\u063A\\u0629 \\u0627\\u0644\\u0622\\u0646. \\u062A\\u0645\\u062A\\u0644\\u0626 \\u0639\\u0646\\u062F \\u0625\\u0631\\u0633\\u0627\\u0644 \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627.\"}),y&&Array.isArray(y)&&y.map((C,m)=>(0,c.jsxs)(\"div\",{className:\"card row\",children:[(0,c.jsx)(\"b\",{style:{width:28},children:m+1}),(0,c.jsx)(\"span\",{className:\"grow\",children:C.name}),(0,c.jsxs)(\"b\",{children:[Number(C.v).toLocaleString(\"en\"),\" \\u{1F48E}\"]})]},C.id))]})}var Go=i=>new Promise((f,y)=>{let b=new Image,u=URL.createObjectURL(i);b.onload=()=>{let C=document.createElement(\"canvas\");C.width=C.height=160;let m=C.getContext(\"2d\"),w=Math.min(b.width,b.height);m.drawImage(b,(b.width-w)/2,(b.height-w)/2,w,w,0,0,160,160),URL.revokeObjectURL(u),f(C.toDataURL(\"image/jpeg\",.78))},b.onerror=y,b.src=u});function Hm({user:i,me:f,open:y,say:b}){let u=f||{},C=u.lvTo?Math.min(100,Math.round((u.xp-u.lvFrom)/(u.lvTo-u.lvFrom)*100)):0,m=async()=>{b&&b(await rc(String(u.pubId))?\"\\u062A\\u0645 \\u0646\\u0633\\u062E \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641.\":\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0646\\u0633\\u062E.\")},w=[[\"edit\",\"\\u270F\\uFE0F\",\"\\u062A\\u0639\\u062F\\u064A\\u0644 \\u0627\\u0644\\u0645\\u0644\\u0641 \\u0627\\u0644\\u0634\\u062E\\u0635\\u064A\",\"\\u0627\\u0644\\u0635\\u0648\\u0631\\u0629 \\xB7 \\u0627\\u0644\\u0627\\u0633\\u0645\"],[\"wajaha\",\"\\u{1F451}\",\"\\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629\",u.rk>=0?ws(u.rk):\"\\u062A\\u0631\\u0642\\u064A\\u0629\"],[\"wallet\",\"\\u{1FAE7}\",\"\\u062E\\u0632\\u0627\\u0626\\u0646\\u064A\",`${u.pearls??0}`],[\"myid\",\"\\u{1F522}\",\"\\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\",u.pubId],[\"collection\",\"\\u{1F396}\\uFE0F\",\"\\u0645\\u0642\\u062A\\u0646\\u064A\\u0627\\u062A\\u064A\",null],[\"settings\",\"\\u2699\\uFE0F\",\"\\u0627\\u0644\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A\",null]];return f?.admin&&w.push([\"admin\",\"\\u{1F6E1}\\uFE0F\",\"\\u0644\\u0648\\u062D\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646\",null]),(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(\"div\",{className:\"lhead\",style:{paddingBottom:54},children:(0,c.jsxs)(\"div\",{className:\"hero\",children:[(0,c.jsx)(mn,{name:i.name,rk:u.shownRk??u.rk??-1,size:72,src:fn({id:i.id,av:u.avV})}),(0,c.jsxs)(\"div\",{className:\"grow\",style:{display:\"grid\",gap:6},children:[(0,c.jsxs)(\"div\",{className:\"row\",children:[(0,c.jsx)(\"b\",{style:{fontSize:20},children:i.name}),(0,c.jsx)(ll,{n:u.lv||1}),u.rk>=0&&(0,c.jsx)(\"span\",{className:\"pill\",style:{background:\"rgba(255,255,255,.25)\",color:\"#fff\"},children:ws(u.rk)})]}),(0,c.jsxs)(\"button\",{className:\"idrow\",onClick:m,\"aria-label\":\"\\u0646\\u0633\\u062E \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\",children:[\"ID: \",u.pubId||\"\\u2026\",\" \",(0,c.jsx)(\"span\",{\"aria-hidden\":\"true\",children:\"\\u29C9\"})]}),(0,c.jsx)(\"div\",{className:\"lvbar\",children:(0,c.jsx)(\"i\",{style:{width:C+\"%\"}})})]})]})}),(0,c.jsxs)(\"div\",{className:\"lbody\",children:[(0,c.jsx)(Qo,{me:f,open:y}),(0,c.jsx)(\"div\",{className:\"stat3\",children:[[\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0648\\u0646\",0],[\"\\u0623\\u062A\\u0627\\u0628\\u0639\",0],[\"\\u0627\\u0644\\u0623\\u0635\\u062F\\u0642\\u0627\\u0621\",0]].map(([k,E])=>(0,c.jsxs)(\"div\",{children:[(0,c.jsx)(\"b\",{children:E}),(0,c.jsx)(\"span\",{className:\"muted\",children:k})]},k))}),(0,c.jsxs)(\"section\",{className:\"card\",children:[(0,c.jsx)(\"b\",{children:\"\\u062E\\u0632\\u0627\\u0646\\u0629 \\u0627\\u0644\\u0623\\u0648\\u0633\\u0645\\u0629\"}),(0,c.jsx)(\"div\",{className:\"grid3\",style:{marginTop:8,textAlign:\"center\"},children:[\"\\u0644\\u0648\\u062F\\u0648\",\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u0628\\u0644\\u0648\\u062A\"].map(k=>(0,c.jsxs)(\"div\",{children:[(0,c.jsx)(\"div\",{style:{fontSize:28},\"aria-hidden\":\"true\",children:\"\\u{1F3C6}\"}),(0,c.jsx)(\"span\",{className:\"muted\",children:k})]},k))})]}),(0,c.jsxs)(\"button\",{className:\"famcard\",onClick:()=>y(\"families\"),children:[(0,c.jsx)(\"span\",{className:\"fbadge\",style:{background:\"#12a89a\",width:44,height:44,fontSize:22},children:\"\\u{1F3F0}\"}),(0,c.jsxs)(\"span\",{className:\"grow\",style:{display:\"grid\",textAlign:\"start\"},children:[(0,c.jsx)(\"b\",{children:u.family?\"\\u0639\\u0627\\u0626\\u0644\\u0629 \"+u.family.name:\"\\u0627\\u0646\\u0636\\u0645 \\u0625\\u0644\\u0649 \\u0639\\u0627\\u0626\\u0644\\u0629\"}),(0,c.jsx)(\"small\",{className:\"muted\",children:u.family?u.family.own?\"\\u0623\\u0646\\u062A \\u0645\\u0627\\u0644\\u0643 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\":\"\\u0623\\u0646\\u062A \\u0639\\u0636\\u0648 \\u0641\\u064A \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\":\"\\u062A\\u0635\\u0641\\u0651\\u062D \\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644 \\u0648\\u0627\\u0646\\u0636\\u0645 \\u0644\\u0625\\u062D\\u062F\\u0627\\u0647\\u0627\"})]}),(0,c.jsx)(\"span\",{className:\"muted\",children:\"\\u203A\"})]}),w.map(([k,E,x,F])=>(0,c.jsxs)(\"button\",{className:\"mi\",onClick:()=>y(k),children:[(0,c.jsx)(\"span\",{className:\"mic\",children:sp(k)||E}),(0,c.jsx)(\"b\",{className:\"grow\",children:x}),F?(0,c.jsx)(\"span\",{className:\"pill\",children:F}):null,(0,c.jsx)(\"span\",{className:\"muted\",children:\"\\u203A\"})]},k))]})]})}function Vm({user:i,me:f,setUser:y,reload:b,back:u,say:C}){let m=f||{},[w,k]=(0,me.useState)(i.name),E=m.rk??-1,x=m.shownRk??E,F=async G=>{let J=G.target.files?.[0];if(J)try{await Ge(\"/api/me/avatar\",i,{img:await Go(J)}),await b(),C(\"\\u062A\\u0645 \\u062A\\u063A\\u064A\\u064A\\u0631 \\u0635\\u0648\\u0631\\u062A\\u0643.\")}catch{C(\"\\u062A\\u0639\\u0630\\u0631 \\u0631\\u0641\\u0639 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629.\")}},L=async()=>{try{let G=await Ge(\"/api/me/rename\",i,{name:w});xs(G.name),y({...i,name:G.name}),C(\"\\u062A\\u0645 \\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645.\")}catch{C(\"\\u062A\\u0639\\u0630\\u0631 \\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645.\")}},W=async G=>{try{await Ge(\"/api/me/frame\",i,{frame:G}),await b()}catch{C(\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0625\\u0637\\u0627\\u0631 \\u0645\\u0642\\u0641\\u0644. \\u0627\\u0631\\u0641\\u0639 \\u0631\\u062A\\u0628\\u062A\\u0643 \\u0628\\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return(0,c.jsxs)(Jn,{back:u,title:\"\\u062A\\u0639\\u062F\\u064A\\u0644 \\u0627\\u0644\\u0645\\u0644\\u0641 \\u0627\\u0644\\u0634\\u062E\\u0635\\u064A\",children:[(0,c.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:10,justifyItems:\"center\"},children:[(0,c.jsx)(mn,{name:w,rk:x,size:96,src:fn({id:i.id,av:m.avV})}),(0,c.jsxs)(\"label\",{className:\"btn\",style:{display:\"inline-flex\",alignItems:\"center\",cursor:\"pointer\"},children:[\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629\",(0,c.jsx)(\"input\",{type:\"file\",accept:\"image/*\",onChange:F,style:{display:\"none\"}})]})]}),(0,c.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:10},children:[(0,c.jsx)(\"label\",{htmlFor:\"nm\",children:(0,c.jsx)(\"b\",{children:\"\\u0627\\u0644\\u0627\\u0633\\u0645\"})}),(0,c.jsx)(\"input\",{id:\"nm\",value:w,maxLength:20,onChange:G=>k(G.target.value)}),(0,c.jsx)(\"button\",{className:\"btn primary\",disabled:!w.trim()||w.trim()===i.name,onClick:L,children:\"\\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645\"})]})]})}var Um=[[0,\"\\u{1F5BC}\\uFE0F\",\"\\u0625\\u0637\\u0627\\u0631 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629\",!0],[0,\"\\u{1F3A8}\",\"\\u0644\\u0648\\u0646 \\u0627\\u0644\\u0627\\u0633\\u0645 \\u0641\\u064A \\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",!0],[0,\"\\u{1F4E3}\",\"\\u0631\\u0633\\u0627\\u0644\\u0629 \\u062F\\u062E\\u0648\\u0644 \\u0645\\u0645\\u064A\\u0632\\u0629\",!0],[1,\"\\u{1F3F7}\\uFE0F\",\"\\u0634\\u0627\\u0631\\u0629 \\u0627\\u0644\\u0631\\u062A\\u0628\\u0629 \\u0628\\u062C\\u0627\\u0646\\u0628 \\u0627\\u0644\\u0627\\u0633\\u0645\",!1],[1,\"\\u{1F522}\",\"\\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\",!0],[2,\"\\u2728\",\"\\u062A\\u0623\\u062B\\u064A\\u0631 \\u062F\\u062E\\u0648\\u0644 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",!1],[2,\"\\u{1F381}\",\"\\u0647\\u062F\\u0627\\u064A\\u0627 \\u062D\\u0635\\u0631\\u064A\\u0629\",!1],[3,\"\\u{1F576}\\uFE0F\",\"\\u062F\\u062E\\u0648\\u0644 \\u0645\\u062E\\u0641\\u064A\",!1],[3,\"\\u{1F0CF}\",\"\\u062E\\u0644\\u0641\\u064A\\u0629 \\u0628\\u0637\\u0627\\u0642\\u0629 \\u0627\\u0644\\u0645\\u0644\\u0641\",!1],[4,\"\\u{1F4AC}\",\"\\u0625\\u0637\\u0627\\u0631 \\u0641\\u0642\\u0627\\u0639\\u0629 \\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",!0],[4,\"\\u{1F451}\",\"\\u062A\\u0627\\u062C \\u0641\\u0648\\u0642 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629\",!0],[4,\"\\u{1F680}\",\"\\u0623\\u0648\\u0644\\u0648\\u064A\\u0629 \\u0627\\u0644\\u0638\\u0647\\u0648\\u0631 \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\",!1],[5,\"\\u{1F308}\",\"\\u0627\\u0633\\u0645 \\u0645\\u062A\\u062F\\u0631\\u0651\\u062C \\u0627\\u0644\\u0623\\u0644\\u0648\\u0627\\u0646\",!0],[5,\"\\u{1F386}\",\"\\u062A\\u0623\\u062B\\u064A\\u0631 \\u062F\\u062E\\u0648\\u0644 \\u0645\\u0644\\u0643\\u064A\",!1],[5,\"\\u{1F31F}\",\"\\u062C\\u0648\\u0627\\u0626\\u0632 \\u0634\\u0647\\u0631\\u064A\\u0629 \\u062D\\u0635\\u0631\\u064A\\u0629\",!1]];function Wm({me:i,reload:f,back:y,open:b,user:u,say:C}){let m=i||{},w=m.rk??-1,[k,E]=(0,me.useState)(Math.max(0,Math.min(11,w+1))),x=Yr[k],F=Math.min(100,(m.rpts||0)/x.at*100),L=Um.filter(W=>W[0]*2<=k);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(\"div\",{className:\"lhead\",children:(0,c.jsxs)(\"div\",{className:\"row\",children:[(0,c.jsx)(\"button\",{className:\"btn\",onClick:y,style:{background:\"rgba(255,255,255,.18)\",color:\"#fff\"},children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,c.jsx)(\"h1\",{className:\"grow\",children:\"\\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629\"})]})}),(0,c.jsxs)(\"div\",{className:\"lbody\",children:[(0,c.jsxs)(\"section\",{className:\"wj\",style:{\"--rc\":x.c},children:[(0,c.jsx)(\"div\",{className:\"wjtabs\",children:Yr.map((W,G)=>(0,c.jsxs)(\"button\",{className:k===G?\"on\":\"\",style:{\"--rc\":W.c},onClick:()=>E(G),children:[W.n,G<=w?\" \\u2713\":\"\"]},W.n))}),(0,c.jsx)(\"div\",{className:\"row\",style:{justifyContent:\"center\",padding:14},children:(0,c.jsx)(mn,{name:m.name,rk:k,size:96,src:fn({id:u.id,av:m.avV})})}),(0,c.jsxs)(\"div\",{style:{textAlign:\"center\"},children:[(0,c.jsx)(\"b\",{style:{fontSize:22,color:x.c},children:x.n}),(0,c.jsx)(\"div\",{className:\"muted\",style:{color:\"#cdb8ee\"},children:k<=w?\"\\u0645\\u0641\\u062A\\u0648\\u062D\\u0629 \\u0644\\u0643\":`\\u062A\\u0641\\u062A\\u062D \\u0639\\u0646\\u062F \\u0634\\u062D\\u0646 ${x.at.toLocaleString(\"en\")}`})]}),(0,c.jsx)(\"div\",{className:\"lvbar\",children:(0,c.jsx)(\"i\",{style:{width:(k<=w?100:F)+\"%\"}})}),(0,c.jsxs)(\"span\",{className:\"muted\",style:{color:\"#cdb8ee\",textAlign:\"center\"},children:[\"\\u0646\\u0642\\u0627\\u0637 \\u0631\\u062A\\u0628\\u062A\\u0643 \",(m.rpts||0).toLocaleString(\"en\"),\" \\u0645\\u0646 \",x.at.toLocaleString(\"en\")]}),k>w&&(0,c.jsx)(\"button\",{className:\"btn primary\",onClick:()=>b(\"wallet\"),children:\"\\u0627\\u0634\\u062D\\u0646 \\u0644\\u0644\\u062A\\u0631\\u0642\\u064A\\u0629\"})]}),w>=0&&(0,c.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,c.jsxs)(\"b\",{children:[\"\\u0627\\u0644\\u062D\\u0641\\u0627\\u0638 \\u0639\\u0644\\u0649 \\u0631\\u062A\\u0628\\u062A\\u0643 \\xAB\",Yr[w].n,\"\\xBB\"]}),(0,c.jsx)(\"div\",{className:\"lvbar\",style:{background:\"#d3ece7\"},children:(0,c.jsx)(\"i\",{style:{width:Math.min(100,(m.wcharge||0)/(m.keep||1)*100)+\"%\"}})}),(0,c.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0645\\u0637\\u0644\\u0648\\u0628 \\u0634\\u062D\\u0646 \",(m.keep||0).toLocaleString(\"en\"),\" \\u0644\\u0624\\u0644\\u0624\\u0629 \\u062E\\u0644\\u0627\\u0644 \\u0643\\u0644 30 \\u064A\\u0648\\u0645\\u064B\\u0627 (\\u0634\\u062D\\u0646\\u062A \",(m.wcharge||0).toLocaleString(\"en\"),\"). \\u062A\\u0646\\u062A\\u0647\\u064A \\u0627\\u0644\\u0645\\u062F\\u0629 \\u0628\\u0639\\u062F \",Lm(m.wend),\" \\u064A\\u0648\\u0645. \\u0625\\u0646 \\u0644\\u0645 \\u062A\\u0634\\u062D\\u0646 \\u062A\\u0646\\u0632\\u0644 \\u0631\\u062A\\u0628\\u062A\\u0643 \\u062F\\u0631\\u062C\\u0629 \\u0648\\u062A\\u064F\\u0645\\u0646\\u062D 30 \\u064A\\u0648\\u0645\\u064B\\u0627 \\u062C\\u062F\\u064A\\u062F\\u0629. \\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \\u0644\\u0627 \\u064A\\u0646\\u0642\\u0635 \\u0623\\u0628\\u062F\\u064B\\u0627.\"]})]}),(0,c.jsxs)(\"h2\",{children:[\"\\u0627\\u0645\\u062A\\u064A\\u0627\\u0632\\u0627\\u062A \\xAB\",x.n,\"\\xBB (\",L.length,\")\"]}),(0,c.jsx)(\"div\",{className:\"wj\",children:(0,c.jsx)(\"div\",{className:\"pgrid\",children:L.map(([W,G,J,ce])=>(0,c.jsxs)(\"div\",{className:`pv ${W*2>w?\"lock\":\"\"}`,children:[(0,c.jsx)(\"span\",{className:\"pi\",children:G}),(0,c.jsx)(\"b\",{style:{fontSize:12},children:J}),ce?(0,c.jsx)(\"span\",{className:\"live\",children:\"\\u0641\\u0639\\u0651\\u0627\\u0644\"}):(0,c.jsx)(\"span\",{className:\"soonb\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"}),(0,c.jsx)(\"small\",{children:Yr[W*2].n})]},J))})}),(0,c.jsx)(\"p\",{className:\"muted\",children:\"\\u0643\\u0644 \\u0631\\u062A\\u0628\\u0629 \\u062A\\u0641\\u062A\\u062D \\u0643\\u0644 \\u0645\\u0627 \\u0642\\u0628\\u0644\\u0647\\u0627 \\u0648\\u062A\\u0636\\u064A\\u0641 \\u0627\\u0645\\u062A\\u064A\\u0627\\u0632\\u0627\\u062A \\u062C\\u062F\\u064A\\u062F\\u0629. \\xAB\\u0641\\u0639\\u0651\\u0627\\u0644\\xBB \\u064A\\u0639\\u0645\\u0644 \\u0627\\u0644\\u0622\\u0646\\u060C \\u0648\\xAB\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\\xBB \\u0642\\u064A\\u062F \\u0627\\u0644\\u0628\\u0646\\u0627\\u0621.\"})]})]})}function Qm({user:i,me:f,reload:y,back:b,say:u,open:C}){let m=f||{},w=async k=>{try{await Ge(\"/api/wallet/charge\",i,{amount:k}),await y(),u(`\\u062A\\u0645 \\u0634\\u062D\\u0646 ${k.toLocaleString(\"en\")} (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A)`)}catch{u(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)(\"div\",{className:\"lhead\",style:{paddingBottom:56},children:[(0,c.jsxs)(\"div\",{className:\"row\",children:[(0,c.jsx)(\"button\",{className:\"btn\",onClick:b,style:{background:\"rgba(255,255,255,.18)\",color:\"#fff\"},children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,c.jsx)(\"h1\",{className:\"grow\",children:\"\\u062E\\u0632\\u0627\\u0626\\u0646\\u064A\"})]}),(0,c.jsxs)(\"div\",{style:{textAlign:\"center\",marginTop:10},children:[(0,c.jsx)(\"div\",{className:\"muted\",children:\"\\u0631\\u0635\\u064A\\u062F \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626\"}),(0,c.jsxs)(\"b\",{style:{fontSize:38,display:\"inline-flex\",alignItems:\"center\",gap:8},children:[(0,c.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"}),\" \",(m.pearls??0).toLocaleString(\"en\")]})]})]}),(0,c.jsxs)(\"div\",{className:\"lbody\",children:[(0,c.jsxs)(\"span\",{className:\"muted\",style:{textAlign:\"center\"},children:[\"\\u0625\\u062C\\u0645\\u0627\\u0644\\u064A \\u0627\\u0644\\u0634\\u062D\\u0646 \",(m.charged??0).toLocaleString(\"en\"),\" \\xB7 \\u0646\\u0642\\u0627\\u0637 \\u0627\\u0644\\u0623\\u0631\\u0628\\u0627\\u062D \",(m.points??0).toLocaleString(\"en\")]}),(0,c.jsx)(\"h2\",{children:\"\\u0634\\u062D\\u0646 \\u062A\\u062C\\u0631\\u064A\\u0628\\u064A (\\u0628\\u0644\\u0627 \\u0645\\u0627\\u0644 \\u062D\\u0642\\u064A\\u0642\\u064A)\"}),(0,c.jsx)(\"div\",{className:\"grid3\",children:Uo.map(k=>(0,c.jsxs)(\"button\",{className:\"tile\",onClick:()=>w(k),children:[(0,c.jsx)(\"span\",{style:{fontSize:26},children:(0,c.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"})}),(0,c.jsx)(\"b\",{children:k.toLocaleString(\"en\")}),(0,c.jsx)(\"span\",{style:{background:\"#ffd54a\",color:\"#4a2a00\",borderRadius:99,padding:\"2px 12px\",fontWeight:800,fontSize:12},children:\"\\u0645\\u062C\\u0627\\u0646\\u064A\"})]},k))}),(0,c.jsx)(dp,{me:m,open:C})]})]})}function qm({user:i,me:f,reload:y,back:b,say:u}){let C=f||{},[m,w]=me.useState(!1);return R(c.Fragment,null,R(\"section\",{className:\"card idcard\"},R(\"span\",{className:\"muted\"},\"\\u0645\\u0639\\u0631\\u0651\\u0641\\u0643\"),R(\"div\",{className:\"row\",style:{justifyContent:\"center\",gap:10}},R(\"b\",{dir:\"ltr\",className:\"idnum\"},C.pubId),R(\"button\",{className:\"infob\",\"aria-label\":\"\\u0634\\u0631\\u062D\",onClick:()=>w(!m)},\"!\")),m&&R(\"p\",{className:\"wdnote\"},\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641 \\u0627\\u0644\\u0645\\u0645\\u064A\\u0632 (\\u0623\\u0631\\u0642\\u0627\\u0645 \\u0642\\u0635\\u064A\\u0631\\u0629 \\u0648\\u062C\\u0645\\u064A\\u0644\\u0629) \\u064A\\u064F\\u0645\\u0646\\u062D \\u0644\\u0644\\u062D\\u0633\\u0627\\u0628\\u0627\\u062A \\u0627\\u0644\\u0645\\u062A\\u0641\\u0627\\u0639\\u0644\\u0629. \\u062A\\u0641\\u0627\\u0639\\u0644 \\u0623\\u0643\\u062B\\u0631 \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641 \\u0648\\u0634\\u0627\\u0631\\u0643 \\u0628\\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627 \\u0648\\u0627\\u0644\\u0634\\u062D\\u0646 \\u0644\\u064A\\u064F\\u0641\\u062A\\u062D \\u0644\\u0643 \\u0645\\u0639\\u0631\\u0651\\u0641 \\u0645\\u0645\\u064A\\u0632.\")))}var Xo=[\"\\u{1F3F0}\",\"\\u{1F985}\",\"\\u{1F981}\",\"\\u{1F40E}\",\"\\u{1F42A}\",\"\\u{1F31F}\",\"\\u2694\\uFE0F\",\"\\u{1F525}\"],Jo=[\"#12a89a\",\"#e9a13b\",\"#7a6ff0\",\"#e5646e\",\"#3d9be9\",\"#8fb339\"];function Km({user:i,me:f,reload:y,back:b,say:u}){let[C,m]=me.useState(null),[w,k]=me.useState(null),[E,x]=me.useState(\"\"),[F,L]=me.useState(!1),W=()=>{Ge(\"/api/families\",i).then(m).catch(()=>m([])),Ge(\"/api/family/members\",i).then(k).catch(()=>k(null))};me.useEffect(W,[]);let G=(f?.lv||1)>=5&&(f?.charged||0)>=1e3,J=w&&w.owner_id===i.id,ce=async()=>{try{await Ge(\"/api/family/create\",i,{name:E}),u(\"\\u062A\\u0645 \\u0625\\u0646\\u0634\\u0627\\u0621 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629.\"),x(\"\"),W(),y()}catch(K){u(String(K.message)===\"402\"?\"\\u062A\\u062D\\u062A\\u0627\\u062C 500 \\u0644\\u0624\\u0644\\u0624\\u0629 \\u0644\\u0625\\u0646\\u0634\\u0627\\u0621 \\u0639\\u0627\\u0626\\u0644\\u0629.\":String(K.message)===\"409\"?\"\\u0627\\u0644\\u0627\\u0633\\u0645 \\u0645\\u0633\\u062A\\u062E\\u062F\\u0645 \\u0623\\u0648 \\u0623\\u0646\\u062A \\u0641\\u064A \\u0639\\u0627\\u0626\\u0644\\u0629.\":\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0625\\u0646\\u0634\\u0627\\u0621.\")}},ge=async K=>{try{await Ge(\"/api/family/join\",i,{id:K}),u(\"\\u0627\\u0646\\u0636\\u0645\\u0645\\u062A \\u0625\\u0644\\u0649 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629.\"),W(),y()}catch(V){u(String(V.message)===\"403\"?\"\\u0644\\u0627 \\u064A\\u0645\\u0643\\u0646\\u0643 \\u0627\\u0644\\u0627\\u0646\\u0636\\u0645\\u0627\\u0645 \\u0644\\u0647\\u0630\\u0647 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629.\":\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0627\\u0646\\u0636\\u0645\\u0627\\u0645.\")}},le=async()=>{try{let K=await Ge(\"/api/family/leave\",i,{});u(K.deleted?\"\\u062A\\u0645 \\u062D\\u0630\\u0641 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629.\":\"\\u063A\\u0627\\u062F\\u0631\\u062A \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629.\"),L(!1),W(),y()}catch{u(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u062A\\u0646\\u0641\\u064A\\u0630.\")}},ze=(K,V)=>R(\"span\",{className:\"fbadge\",style:{background:Jo[K%Jo.length],width:V,height:V,fontSize:V*.5}},Xo[K%Xo.length]);return R(c.Fragment,null,w&&R(\"section\",{className:\"fhero\"},ze(w.id,64),R(\"b\",{className:\"fn\"},w.name),R(\"span\",{className:\"fs\"},w.points.toLocaleString(\"en\"),\" \\u0646\\u0642\\u0637\\u0629 \\xB7 \",w.members.length,\" \\u0639\\u0636\\u0648\"),R(\"div\",{className:\"fmem\"},w.members.slice(0,8).map(K=>R(\"span\",{key:K.id,title:K.name},R(mn,{name:K.name,rk:-1,size:34,src:fn({id:K.id,av:K.av})})))),R(\"div\",{className:\"fch\"},[[\"\\u062A\\u062D\\u062F\\u064A \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627\",\"\\u0627\\u062C\\u0645\\u0639\\u0648\\u0627 \\u0646\\u0642\\u0627\\u0637\\u064B\\u0627 \\u0628\\u0625\\u0631\\u0633\\u0627\\u0644 \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627\"],[\"\\u062A\\u062D\\u062F\\u064A \\u0627\\u0644\\u062D\\u0636\\u0648\\u0631\",\"\\u062A\\u0648\\u0627\\u062C\\u062F\\u0648\\u0627 \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\u0635\\u0648\\u062A\\u064A\\u0629 \\u0645\\u0639\\u064B\\u0627\"],[\"\\u062A\\u062D\\u062F\\u064A \\u0644\\u0648\\u062F\\u0648\",\"\\u062A\\u062D\\u062F\\u0651\\u0648\\u0627 \\u0639\\u0627\\u0626\\u0644\\u0629 \\u0623\\u062E\\u0631\\u0649 \\u0628\\u0644\\u0648\\u062F\\u0648\"]].map(([K,V])=>R(\"div\",{key:K,className:\"row\"},R(\"div\",{className:\"grow\"},R(\"b\",{},K),R(\"div\",{className:\"muted\"},V)),R(\"span\",{className:\"pill mod\"},\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\")))),J?F?R(\"div\",{className:\"row\"},R(\"button\",{className:\"btn danger grow\",onClick:le},\"\\u062A\\u0623\\u0643\\u064A\\u062F \\u062D\\u0630\\u0641 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\"),R(\"button\",{className:\"btn\",onClick:()=>L(!1)},\"\\u062A\\u0631\\u0627\\u062C\\u0639\")):R(\"button\",{className:\"btn danger\",onClick:()=>L(!0)},\"\\u062D\\u0630\\u0641 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\"):R(\"button\",{className:\"btn danger\",onClick:le},\"\\u0645\\u063A\\u0627\\u062F\\u0631\\u0629 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\"),F&&J&&R(\"small\",{className:\"muted\"},\"\\u0633\\u064A\\u064F\\u062D\\u0630\\u0641 \\u0627\\u0644\\u062C\\u0645\\u064A\\u0639 \\u0645\\u0646 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629 \\u0648\\u0644\\u0646 \\u062A\\u062A\\u0645\\u0643\\u0646 \\u0645\\u0646 \\u0627\\u0644\\u0627\\u0646\\u0636\\u0645\\u0627\\u0645 \\u0625\\u0644\\u064A\\u0647\\u0627 \\u0645\\u062C\\u062F\\u062F\\u064B\\u0627.\")),!w&&G&&R(\"section\",{className:\"card\",style:{display:\"grid\",gap:8}},R(\"b\",{},\"\\u0623\\u0646\\u0634\\u0626 \\u0639\\u0627\\u0626\\u0644\\u062A\\u0643\"),R(\"span\",{className:\"muted\"},\"\\u062A\\u0643\\u0644\\u0641\\u0629 \\u0627\\u0644\\u0625\\u0646\\u0634\\u0627\\u0621 500 \\u0644\\u0624\\u0644\\u0624\\u0629.\"),R(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\",placeholder:\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\",maxLength:24,value:E,onChange:K=>x(K.target.value)}),R(\"button\",{className:\"btn primary\",disabled:!E.trim(),onClick:ce},\"\\u0625\\u0646\\u0634\\u0627\\u0621\")),R(\"h2\",{},\"\\u0644\\u0648\\u062D\\u0629 \\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\"),C&&C.length===0&&R(\"p\",{className:\"card muted\",style:{textAlign:\"center\"}},\"\\u0644\\u0627 \\u0639\\u0648\\u0627\\u0626\\u0644 \\u0628\\u0639\\u062F.\"),C&&C.map((K,V)=>R(\"div\",{key:K.id,className:\"frow\"},R(\"b\",{className:\"rk\"},V<3?[\"\\u{1F947}\",\"\\u{1F948}\",\"\\u{1F949}\"][V]:V+1),ze(K.id,44),R(\"div\",{className:\"grow\"},R(\"b\",{},K.name),R(\"div\",{className:\"muted\"},K.n,\" \\u0623\\u0639\\u0636\\u0627\\u0621 \\xB7 \",K.points.toLocaleString(\"en\"),\" \\u0646\\u0642\\u0637\\u0629\")),!w&&R(\"button\",{className:\"btn\",onClick:()=>ge(K.id)},\"\\u0627\\u0646\\u0636\\u0645\"))))}function Ym({rooms:i,onOpen:f,back:y}){let b=(i||[]).filter(m=>m.party),u=(i||[]).filter(m=>m.plan),C=m=>new Date(m).toLocaleTimeString(\"ar-SA\",{hour:\"2-digit\",minute:\"2-digit\"});return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(\"h2\",{children:\"\\u0642\\u064A\\u062F \\u0627\\u0644\\u062A\\u0634\\u063A\\u064A\\u0644\"}),b.length===0&&(0,c.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u062D\\u0641\\u0644\\u0627\\u062A \\u062C\\u0627\\u0631\\u064A\\u0629 \\u0627\\u0644\\u0622\\u0646.\"}),b.map(m=>(0,c.jsxs)(\"div\",{className:\"card row\",children:[(0,c.jsxs)(\"div\",{className:\"grow\",children:[(0,c.jsx)(\"b\",{children:m.party}),(0,c.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\xAB\",m.name,\"\\xBB \\xB7 \",m.count,\" \\u062D\\u0627\\u0636\\u0631\"]})]}),(0,c.jsx)(\"button\",{className:\"btn primary\",onClick:()=>f(m.id),children:\"\\u0627\\u0646\\u0636\\u0645 \\u0644\\u0644\\u062D\\u0641\\u0644\\u0629\"})]},m.id)),(0,c.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0642\\u0627\\u062F\\u0645\"}),u.length===0&&(0,c.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u062D\\u0641\\u0644\\u0627\\u062A \\u0645\\u062C\\u062F\\u0648\\u0644\\u0629.\"}),u.map(m=>(0,c.jsxs)(\"div\",{className:\"card row\",children:[(0,c.jsxs)(\"div\",{className:\"grow\",children:[(0,c.jsx)(\"b\",{children:m.plan.title}),(0,c.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u064A\\u0648\\u0645 \",C(m.plan.at),\" \\xB7 \\u063A\\u0631\\u0641\\u0629 \\xAB\",m.name,\"\\xBB\"]})]}),(0,c.jsx)(\"button\",{className:\"btn\",onClick:()=>f(m.id),children:\"\\u0627\\u062F\\u062E\\u0644 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"})]},m.id))]})}function Gm({user:i,me:f,setUser:y,say:b,back:u}){let[C,m]=(0,me.useState)(\"\"),w=()=>{km(),location.reload()},k=async()=>{try{await Ge(\"/api/me/delete\",i,{}),w()}catch{b(\"\\u062A\\u0639\\u0630\\u0631 \\u062D\\u0630\\u0641 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628.\")}};return(0,c.jsxs)(c.Fragment,{children:[f?.admin&&(0,c.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:6},children:[(0,c.jsx)(\"b\",{children:\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628 (\\u0644\\u0644\\u0625\\u062F\\u0627\\u0631\\u0629)\"}),(0,c.jsx)(\"code\",{dir:\"ltr\",style:{wordBreak:\"break-all\",userSelect:\"all\"},children:i.id})]}),(0,c.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:6},children:[(0,c.jsx)(\"b\",{children:\"\\u0627\\u0644\\u062E\\u0635\\u0648\\u0635\\u064A\\u0629 \\u0648\\u0627\\u0644\\u0625\\u0634\\u0639\\u0627\\u0631\\u0627\\u062A\"}),(0,c.jsx)(\"span\",{className:\"muted\",children:\"\\u0645\\u0646 \\u064A\\u0631\\u0649 \\u0635\\u0648\\u0631\\u064A\\u060C \\u0648\\u0645\\u0646 \\u064A\\u0631\\u0633\\u0644 \\u0644\\u064A \\u0637\\u0644\\u0628 \\u0635\\u062F\\u0627\\u0642\\u0629\\u060C \\u0648\\u0625\\u0634\\u0639\\u0627\\u0631\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641: \\u062A\\u0638\\u0647\\u0631 \\u0639\\u0646\\u062F \\u0625\\u0636\\u0627\\u0641\\u0629 \\u0627\\u0644\\u0623\\u0635\\u062F\\u0642\\u0627\\u0621 \\u0648\\u0627\\u0644\\u0635\\u0648\\u0631.\"})]}),(0,c.jsx)(\"button\",{className:\"btn\",onClick:w,children:\"\\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062E\\u0631\\u0648\\u062C\"}),(0,c.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,c.jsx)(\"b\",{style:{color:\"var(--color-danger)\"},children:\"\\u062D\\u0630\\u0641 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628\"}),(0,c.jsx)(\"span\",{className:\"muted\",children:\"\\u064A\\u062D\\u0630\\u0641 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0648\\u063A\\u0631\\u0641\\u0643 \\u0646\\u0647\\u0627\\u0626\\u064A\\u064B\\u0627 \\u0648\\u0644\\u0627 \\u064A\\u0645\\u0643\\u0646 \\u0627\\u0644\\u062A\\u0631\\u0627\\u062C\\u0639. \\u0627\\u0643\\u062A\\u0628 \\xAB\\u062D\\u0630\\u0641\\xBB \\u0644\\u0644\\u062A\\u0623\\u0643\\u064A\\u062F.\"}),(0,c.jsx)(\"input\",{\"aria-label\":\"\\u062A\\u0623\\u0643\\u064A\\u062F \\u0627\\u0644\\u062D\\u0630\\u0641\",value:C,onChange:E=>m(E.target.value)}),(0,c.jsx)(\"button\",{className:\"btn danger\",disabled:C.trim()!==\"\\u062D\\u0630\\u0641\",onClick:k,children:\"\\u062D\\u0630\\u0641 \\u062D\\u0633\\u0627\\u0628\\u064A \\u0646\\u0647\\u0627\\u0626\\u064A\\u064B\\u0627\"})]})]})}function Xm({user:i,say:f,back:y}){let[b,u]=(0,me.useState)(null),[C,m]=(0,me.useState)([]),[w,k]=(0,me.useState)([]),E=()=>Promise.all([Ge(\"/api/admin/stats\",i),Ge(\"/api/admin/users\",i),Ge(\"/api/admin/rooms\",i)]).then(([L,W,G])=>{u(L),m(W),k(G)}).catch(()=>f(\"\\u0644\\u0627 \\u062A\\u0645\\u0644\\u0643 \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646.\"));(0,me.useEffect)(()=>{E()},[]);let x=async(L,W)=>{try{await Ge(L,i,W),await E()}catch{f(\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0646\\u0641\\u064A\\u0630 \\u0627\\u0644\\u0625\\u062C\\u0631\\u0627\\u0621.\")}},F=L=>L?`${Math.max(1,Math.round((Date.now()-L)/6e4))} \\u062F`:\"\\u2014\";return(0,c.jsxs)(c.Fragment,{children:[!b&&(0,c.jsx)(\"div\",{className:\"skeleton\"}),b&&(0,c.jsx)(\"div\",{className:\"stats\",children:[[\"\\u0627\\u0644\\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u0648\\u0646\",b.users],[\"\\u0645\\u062A\\u0635\\u0644\\u0648\\u0646 \\u0627\\u0644\\u0622\\u0646\",b.online],[\"\\u0646\\u0634\\u0637\\u0648\\u0646 24 \\u0633\\u0627\\u0639\\u0629\",b.active24h],[\"\\u0627\\u0644\\u063A\\u0631\\u0641\",b.rooms],[\"\\u0645\\u062D\\u0638\\u0648\\u0631\\u0648\\u0646\",b.banned]].map(([L,W])=>(0,c.jsxs)(\"div\",{className:\"card\",style:{textAlign:\"center\",padding:12},children:[(0,c.jsx)(\"div\",{style:{fontSize:22,fontWeight:800},children:W}),(0,c.jsx)(\"div\",{className:\"muted\",children:L})]},L))}),(0,c.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u063A\\u0631\\u0641 \\u0627\\u0644\\u0645\\u0641\\u062A\\u0648\\u062D\\u0629\"}),w.length===0&&(0,c.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641.\"}),w.map(L=>(0,c.jsxs)(\"div\",{className:\"card row\",children:[(0,c.jsxs)(\"div\",{className:\"grow\",children:[(0,c.jsx)(\"b\",{children:L.name}),(0,c.jsxs)(\"div\",{className:\"muted\",children:[L.owner,\" \\xB7 \",L.count,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"]})]}),(0,c.jsx)(\"button\",{className:\"btn danger\",onClick:()=>confirm(\"\\u0625\\u063A\\u0644\\u0627\\u0642 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\\u061F\")&&x(\"/api/admin/close-room\",{id:L.id}),children:\"\\u0625\\u063A\\u0644\\u0627\\u0642\"})]},L.id)),(0,c.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u0648\\u0646\"}),C.map(L=>(0,c.jsxs)(\"div\",{className:\"card row\",children:[(0,c.jsxs)(\"div\",{className:\"grow\",children:[(0,c.jsx)(\"b\",{children:L.name}),L.banned?(0,c.jsx)(\"span\",{className:\"pill\",style:{marginInlineStart:6},children:\"\\u0645\\u062D\\u0638\\u0648\\u0631\"}):null,(0,c.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0622\\u062E\\u0631 \\u0638\\u0647\\u0648\\u0631: \",F(L.last_seen),\" \\xB7 \",L.id.slice(0,8)]})]}),L.id!==i.id&&(0,c.jsx)(\"button\",{className:\"btn\",onClick:()=>x(\"/api/admin/ban\",{id:L.id,banned:!L.banned}),children:L.banned?\"\\u0631\\u0641\\u0639 \\u0627\\u0644\\u062D\\u0638\\u0631\":\"\\u062D\\u0638\\u0631\"})]},L.id))]})}var Te=Fn(pt(),1),Zo={iceServers:[{urls:\"stun:stun.l.google.com:19302\"}]};function Jm(i,f){let y=null,b=new Map,u=new Map;async function C(w){if(!y||b.has(w))return;let k=new RTCPeerConnection(Zo);b.set(w,k),y.getTracks().forEach(x=>k.addTrack(x,y)),k.onicecandidate=x=>x.candidate&&i(w,{kind:\"ice\",dir:\"out\",c:x.candidate});let E=await k.createOffer();await k.setLocalDescription(E),i(w,{kind:\"offer\",sdp:E})}async function m(w,k){if(k.kind===\"offer\"){let E=new RTCPeerConnection(Zo);u.get(w)?.close(),u.set(w,E),E.ontrack=F=>f(w,F.streams[0]),E.onicecandidate=F=>F.candidate&&i(w,{kind:\"ice\",dir:\"in\",c:F.candidate}),await E.setRemoteDescription(k.sdp);let x=await E.createAnswer();await E.setLocalDescription(x),i(w,{kind:\"answer\",sdp:x})}else k.kind===\"answer\"?await b.get(w)?.setRemoteDescription(k.sdp):k.kind===\"ice\"&&await(k.dir===\"out\"?u:b).get(w)?.addIceCandidate(k.c).catch(()=>{})}return{async start(w){if(!y){y=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}});for(let k of w)C(k)}},stop(){y?.getTracks().forEach(w=>w.stop()),y=null,b.forEach(w=>w.close()),b.clear()},mute(w){y?.getAudioTracks().forEach(k=>k.enabled=!w)},peerJoined(w){C(w)},peerLeft(w){b.get(w)?.close(),b.delete(w),u.get(w)?.close(),u.delete(w)},onSignal:m,destroy(){this.stop(),u.forEach(w=>w.close()),u.clear()},get active(){return!!y}}}var Zm=56;function ep(i,f,y){let b=[];return i.pawns[f].forEach((u,C)=>{u===-1?y===6&&b.push(C):u+y<=Zm&&b.push(C)}),b}var pn=Fn(qr(),1),bt=[\"var(--color-player-red)\",\"var(--color-player-green)\",\"var(--color-player-yellow)\",\"var(--color-player-blue)\"],Ss=[\"\\u0627\\u0644\\u0623\\u062D\\u0645\\u0631\",\"\\u0627\\u0644\\u0623\\u062E\\u0636\\u0631\",\"\\u0627\\u0644\\u0623\\u0635\\u0641\\u0631\",\"\\u0627\\u0644\\u0623\\u0632\\u0631\\u0642\"],js=[0,13,26,39],np=new Set([0,8,13,21,26,34,39,47]),Ns=[],Dn=(i,f,y,b,u)=>{for(let C=0;C<u;C++)Ns.push([i+y*C,f+b*C])};Dn(6,1,0,1,5),Dn(5,6,-1,0,6),Dn(0,7,0,1,2),Dn(1,8,1,0,5),Dn(6,9,0,1,6),Dn(7,14,1,0,2),Dn(8,13,0,-1,5),Dn(9,8,1,0,6),Dn(14,7,0,-1,2),Dn(13,6,-1,0,5),Dn(8,5,0,-1,6),Dn(7,0,-1,0,2);var ec=[[[7,1],[7,2],[7,3],[7,4],[7,5],[7,6]],[[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]],[[7,13],[7,12],[7,11],[7,10],[7,9],[7,8]],[[13,7],[12,7],[11,7],[10,7],[9,7],[8,7]]],Cs=[[0,0],[0,9],[9,9],[9,0]],Es=[[1.5,1.5],[1.5,4.5],[4.5,1.5],[4.5,4.5]];function rp(i,f,y){return f===-1?[Cs[i][0]+Es[y][0]-.5,Cs[i][1]+Es[y][1]-.5]:f<=50?Ns[(js[i]+f)%52]:ec[i][f-51]}function tp({x:i,y:f,seat:y,dim:b,active:u,onClick:C,label:m}){let w=bt[y],k=.34,E=[(0,pn.jsx)(\"circle\",{r:k}),(0,pn.jsx)(\"rect\",{x:-k,y:-k,width:k*2,height:k*2,rx:\"0.08\"}),(0,pn.jsx)(\"rect\",{x:-k*.85,y:-k*.85,width:k*1.7,height:k*1.7,transform:\"rotate(45)\",rx:\"0.08\"}),(0,pn.jsx)(\"polygon\",{points:`0,${-k} ${k},${k*.8} ${-k},${k*.8}`})][y];return(0,pn.jsxs)(\"g\",{transform:`translate(${i+.5} ${f+.5})`,fill:w,stroke:\"#fff\",strokeWidth:\"0.06\",opacity:b?.55:1,onClick:u?C:void 0,style:{cursor:u?\"pointer\":\"default\"},role:u?\"button\":void 0,tabIndex:u?0:void 0,\"aria-label\":m,onKeyDown:x=>u&&(x.key===\"Enter\"||x.key===\" \")&&C(),children:[u&&(0,pn.jsx)(\"circle\",{r:\"0.5\",fill:\"none\",stroke:\"#fff\",strokeWidth:\"0.08\",className:\"pulse\"}),E]})}function lp({game:i,me:f,onMove:y}){let b=i.engine,u=Number(Object.keys(i.players).find(k=>i.players[k]===f)),C=b.phase===\"move\"&&b.turn===u?ep(b,b.turn,b.dice):[],m=[],w={};return b.seats.forEach(k=>b.pawns[k].forEach((E,x)=>{let[F,L]=rp(k,E,x),W=`${F},${L}`,G=(w[W]=(w[W]||0)+1)-1;m.push({seat:k,i:x,r:F+G*.12-.06,c:L+G*.12-.06,p:E})})),(0,pn.jsxs)(\"svg\",{viewBox:\"0 0 15 15\",className:\"board\",role:\"img\",\"aria-label\":\"\\u0644\\u0648\\u062D \\u0644\\u0648\\u062F\\u0648\",children:[(0,pn.jsx)(\"rect\",{width:\"15\",height:\"15\",rx:\"0.8\",fill:\"var(--color-board)\"}),Cs.map(([k,E],x)=>(0,pn.jsxs)(\"g\",{opacity:b.seats.includes(x)?1:.25,children:[(0,pn.jsx)(\"rect\",{x:E+.3,y:k+.3,width:\"5.4\",height:\"5.4\",rx:\"0.7\",fill:bt[x],opacity:\"0.22\"}),Es.map(([F,L],W)=>(0,pn.jsx)(\"circle\",{cx:E+L,cy:k+F,r:\"0.55\",fill:\"none\",stroke:bt[x],strokeWidth:\"0.08\"},W))]},x)),Ns.map(([k,E],x)=>(0,pn.jsxs)(\"g\",{children:[(0,pn.jsx)(\"rect\",{x:E+.04,y:k+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:\"var(--color-board-lane)\"}),np.has(x)&&(0,pn.jsx)(\"path\",{d:`M${E+.5} ${k+.2} l.1 .22 .24 .03 -.18 .17 .05 .24 -.21 -.12 -.21 .12 .05 -.24 -.18 -.17 .24 -.03z`,fill:js.includes(x)?bt[js.indexOf(x)]:\"var(--color-text-muted)\"})]},x)),ec.map((k,E)=>k.map(([x,F],L)=>(0,pn.jsx)(\"rect\",{x:F+.04,y:x+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:bt[E],opacity:L===5?.9:.4},`${E}${L}`))),m.map(k=>(0,pn.jsx)(tp,{x:k.c,y:k.r,seat:k.seat,active:k.seat===u&&C.includes(k.i),dim:b.turn!==k.seat&&b.phase!==\"over\",onClick:()=>y(k.i),label:`${Ss[k.seat]} \\u0642\\u0637\\u0639\\u0629 ${k.i+1}`},`${k.seat}-${k.i}`))]})}var d=Fn(qr(),1),tn=i=>(0,d.jsx)(\"svg\",{viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",strokeLinejoin:\"round\",\"aria-hidden\":\"true\",children:(0,d.jsx)(\"path\",{d:i})}),He={back:\"M15 18l-6-6 6-6\",more:\"M12 5h.01M12 12h.01M12 19h.01\",game:\"M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z\",mic:\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3\",micoff:\"M3 3l18 18M9 9v3a3 3 0 0 0 5 2M15 9V6a3 3 0 0 0-5.5-1.5M5 11a7 7 0 0 0 11 5.5M12 18v3\",gift:\"M3 9h18v4H3zM12 9v12M5 13v8h14v-8M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z\",lock:\"M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3\",plus:\"M12 5v14M5 12h14\",grid4:\"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z\",spk:\"M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13\",spkoff:\"M11 5L6 9H3v6h3l5 4zM16 9l5 6M21 9l-5 6\",user:\"M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z\",down:\"M6 9l6 6 6-6\",home:\"M3 11l9-8 9 8M5 10v10h14V10\",trophy:\"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3\",gear:\"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4\",bell:\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4\"},ap={banned:\"\\u062A\\u0645 \\u062D\\u0638\\u0631\\u0643 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\",kicked:\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0624\\u0642\\u062A\\u064B\\u0627 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629. \\u062D\\u0627\\u0648\\u0644 \\u0644\\u0627\\u062D\\u0642\\u064B\\u0627.\",\"no-room\":\"\\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u063A\\u064A\\u0631 \\u0645\\u0648\\u062C\\u0648\\u062F\\u0629.\",forbidden:\"\\u0644\\u0627 \\u062A\\u0645\\u0644\\u0643 \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u0625\\u062C\\u0631\\u0627\\u0621.\",\"stage-full\":\"\\u0644\\u0627 \\u0645\\u0642\\u0639\\u062F \\u0645\\u062A\\u0627\\u062D \\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629.\",taken:\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \\u0645\\u062D\\u062C\\u0648\\u0632.\",\"not-full\":\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F \\u0644\\u0645 \\u062A\\u0643\\u062A\\u0645\\u0644 \\u0628\\u0639\\u062F.\",\"not-turn\":\"\\u0644\\u064A\\u0633 \\u062F\\u0648\\u0631\\u0643.\",auth:\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062C\\u0647\\u0627\\u0632.\",\"bad-hello\":\"\\u0628\\u064A\\u0627\\u0646\\u0627\\u062A \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D\\u0629.\",rate:\"\\u0631\\u0633\\u0627\\u0626\\u0644 \\u0643\\u062B\\u064A\\u0631\\u0629\\u060C \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627.\",busy:\"\\u0647\\u0646\\u0627\\u0643 \\u0644\\u0639\\u0628\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629.\",\"no-balance\":\"\\u0631\\u0635\\u064A\\u062F\\u0643 \\u063A\\u064A\\u0631 \\u0643\\u0627\\u0641\\u064D. \\u0627\\u0634\\u062D\\u0646 \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626 \\u0623\\u0648\\u0644\\u064B\\u0627.\",\"no-target\":\"\\u0627\\u062E\\u062A\\u0631 \\u0645\\u0633\\u062A\\u0644\\u0645\\u064B\\u0627 \\u0644\\u0644\\u0647\\u062F\\u064A\\u0629.\",\"level-low\":\"\\u0625\\u0642\\u0627\\u0645\\u0629 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629 \\u062A\\u062A\\u0637\\u0644\\u0628 \\u0645\\u0633\\u062A\\u0648\\u0649 10 \\u0641\\u0645\\u0627 \\u0641\\u0648\\u0642.\"},nc={1:2400,2:3600,3:5600},sp=i=>{const f={edit:\"M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z\",wajaha:\"M2 8l5 4 5-8 5 8 5-4-2 11H4z\",wallet:\"M3 7h15a3 3 0 013 3v8a2 2 0 01-2 2H5a2 2 0 01-2-2zM3 7l2-3h11M16 14h2\",myid:\"M4 4h16v16H4zM8 9h8M8 13h5\",collection:\"M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19l1-5.8L3.5 9.2l5.9-.9z\",settings:\"M12 9a3 3 0 100 6 3 3 0 000-6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z\",admin:\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"};return f[i]?(0,c.jsx)(\"svg\",{width:22,height:22,viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:1.8,strokeLinecap:\"round\",strokeLinejoin:\"round\",\"aria-hidden\":\"true\",children:(0,c.jsx)(\"path\",{d:f[i]})}):null},R=(i,f,...y)=>(0,c.jsx)(i,y.length?{...f,children:y.length>1?y:y[0]}:f),rc=async i=>{try{return await navigator.clipboard.writeText(i),!0}catch{}try{let f=document.createElement(\"textarea\");f.value=i,f.setAttribute(\"readonly\",\"\"),f.style.cssText=\"position:fixed;top:0;left:0;opacity:0\",document.body.appendChild(f),f.select(),f.setSelectionRange(0,99999);let y=document.execCommand(\"copy\");return f.remove(),y}catch{return!1}};function ip({u:i,a:f,n:y}){let b=async u=>{let C=u.target.files?.[0];if(C)try{await Ge(\"/api/room/image\",f,{img:await Go(C)}),y(\"\\u062A\\u0645 \\u062A\\u063A\\u064A\\u064A\\u0631 \\u0635\\u0648\\u0631\\u0629 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\")}catch{y(\"\\u062A\\u0639\\u0630\\u0631 \\u0631\\u0641\\u0639 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629.\")}};return R(\"div\",{className:\"row\"},R(\"span\",{className:\"rimg big\"},i.iv?R(\"img\",{src:\"/api/room-img/\"+i.id+\"?v=\"+i.iv,alt:\"\"}):i.name[0]),R(\"label\",{className:\"btn soft\",style:{cursor:\"pointer\"}},\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0635\\u0648\\u0631\\u0629 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",R(\"input\",{type:\"file\",accept:\"image/*\",onChange:b,style:{display:\"none\"}})))}function op({user:i,k:f,title:y,back:b,say:u}){let[C,m]=me.useState([]),[w,k]=me.useState(\"\"),E=me.useRef(0),x=me.useRef(null),F=async L=>{try{let W=await Ge(L?\"/api/chat/send\":\"/api/chat/list\",i,{k:f,since:E.current,text:L});W.list.length&&(E.current=W.list[W.list.length-1].n,m(G=>[...G,...W.list].slice(-100)))}catch(W){L&&u(String(W.message)===\"429\"?\"\\u0631\\u0633\\u0627\\u0626\\u0644 \\u0643\\u062B\\u064A\\u0631\\u0629\\u060C \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627.\":\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0625\\u0631\\u0633\\u0627\\u0644.\")}};return me.useEffect(()=>{F();let L=setInterval(()=>F(),2500);return()=>clearInterval(L)},[f]),me.useEffect(()=>{x.current&&(x.current.scrollTop=x.current.scrollHeight)},[C.length]),R(Jn,{back:b,title:y},R(\"div\",{className:\"gcbox\",ref:x},C.length===0&&R(\"p\",{className:\"muted\",style:{textAlign:\"center\",padding:20}},\"\\u0644\\u0627 \\u0631\\u0633\\u0627\\u0626\\u0644 \\u0628\\u0639\\u062F. \\u0643\\u0646 \\u0623\\u0648\\u0644 \\u0645\\u0646 \\u064A\\u0643\\u062A\\u0628.\"),C.map(L=>R(\"div\",{key:L.n,className:\"gcm\"+(L.id===i.id?\" mine\":\"\")},R(mn,{name:L.name,rk:-1,size:34,src:fn({id:L.id,av:L.av})}),R(\"div\",{className:\"gcb\"},R(\"small\",{},L.name),R(\"span\",{},L.text))))),R(\"form\",{className:\"gcform\",onSubmit:L=>{L.preventDefault();let W=w.trim();W&&(F(W),k(\"\"))}},R(\"input\",{\"aria-label\":\"\\u0631\\u0633\\u0627\\u0644\\u0629\",placeholder:\"\\u0627\\u0643\\u062A\\u0628 \\u0631\\u0633\\u0627\\u0644\\u062A\\u0643\",maxLength:300,value:w,onChange:L=>k(L.target.value)}),R(\"button\",{className:\"sendb\",type:\"submit\",\"aria-label\":\"\\u0625\\u0631\\u0633\\u0627\\u0644\"},R(\"svg\",{width:20,height:20,viewBox:\"0 0 24 24\",fill:\"currentColor\"},R(\"path\",{d:\"M3 11.5 21 3l-5.5 18-3.6-7.4z\"})))))}function cp({user:i,me:f,say:y}){let[b,u]=me.useState(null);if(b)return R(op,{user:i,k:b.k,title:b.t,back:()=>u(null),say:y});let C=[{k:\"public\",t:\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629 \\u0627\\u0644\\u0639\\u0627\\u0645\\u0629\",d:\"\\u062A\\u062D\\u062F\\u0651\\u062B \\u0645\\u0639 \\u062C\\u0645\\u064A\\u0639 \\u0627\\u0644\\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\",e:\"\\u{1F310}\"}];return f?.family&&C.push({k:\"family-\"+f.family.id,t:\"\\u0639\\u0627\\u0626\\u0644\\u0629 \"+f.family.name,d:\"\\u062F\\u0631\\u062F\\u0634\\u0629 \\u0623\\u0639\\u0636\\u0627\\u0621 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\",e:\"\\u{1F3F0}\"}),R(c.Fragment,null,R(\"div\",{className:\"lhead\"},R(\"h1\",{},\"\\u0627\\u0644\\u0631\\u0633\\u0627\\u0626\\u0644\")),R(\"div\",{className:\"lbody\"},R(\"h2\",{},\"\\u0627\\u0644\\u0645\\u062C\\u0645\\u0648\\u0639\\u0627\\u062A\"),C.map(m=>R(\"button\",{key:m.k,className:\"mi\",onClick:()=>u(m)},R(\"span\",{className:\"mic\"},m.e),R(\"span\",{className:\"grow\",style:{display:\"grid\",textAlign:\"start\"}},R(\"b\",{},m.t),R(\"small\",{className:\"muted\"},m.d)),R(\"span\",{className:\"muted\"},\"\\u203A\"))),!f?.family&&R(\"p\",{className:\"card muted\",style:{textAlign:\"center\"}},\"\\u0627\\u0646\\u0636\\u0645 \\u0625\\u0644\\u0649 \\u0639\\u0627\\u0626\\u0644\\u0629 \\u0644\\u062A\\u0638\\u0647\\u0631 \\u0644\\u0643 \\u062F\\u0631\\u062F\\u0634\\u062A\\u0647\\u0627 \\u0647\\u0646\\u0627.\"),R(\"p\",{className:\"card muted\",style:{textAlign:\"center\"}},\"\\u0627\\u0644\\u0645\\u062D\\u0627\\u062F\\u062B\\u0627\\u062A \\u0627\\u0644\\u062E\\u0627\\u0635\\u0629 \\u0648\\u0637\\u0644\\u0628\\u0627\\u062A \\u0627\\u0644\\u0635\\u062F\\u0627\\u0642\\u0629 \\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0642\\u0631\\u064A\\u0628\\u064B\\u0627.\")))}function up({user:i,me:f,reload:y,say:b}){let u=f||{},C=u.rk??-1,m=u.shownRk??C,w=async k=>{try{await Ge(\"/api/me/frame\",i,{frame:k}),await y(),b(\"\\u062A\\u0645 \\u062A\\u0637\\u0628\\u064A\\u0642 \\u0627\\u0644\\u0625\\u0637\\u0627\\u0631.\")}catch{b(\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0625\\u0637\\u0627\\u0631 \\u0645\\u0642\\u0641\\u0644. \\u0627\\u0631\\u0641\\u0639 \\u0631\\u062A\\u0628\\u062A\\u0643 \\u0628\\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return R(c.Fragment,null,R(\"section\",{className:\"card\",style:{display:\"grid\",gap:6}},R(\"b\",{},\"\\u0627\\u0644\\u0625\\u0637\\u0627\\u0631\\u0627\\u062A\"),R(\"span\",{className:\"muted\"},\"\\u0627\\u062E\\u062A\\u0631 \\u0627\\u0644\\u0625\\u0637\\u0627\\u0631 \\u0627\\u0644\\u0630\\u064A \\u064A\\u0638\\u0647\\u0631 \\u062D\\u0648\\u0644 \\u0635\\u0648\\u0631\\u062A\\u0643. \\u062A\\u0641\\u062A\\u062D \\u0627\\u0644\\u0625\\u0637\\u0627\\u0631\\u0627\\u062A \\u0628\\u0631\\u0641\\u0639 \\u0631\\u062A\\u0628\\u0629 \\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629 \\u0628\\u0627\\u0644\\u0634\\u062D\\u0646.\")),R(\"div\",{className:\"frpick\"},R(\"button\",{className:m===-1?\"on\":\"\",onClick:()=>w(-1)},R(mn,{name:i.name,rk:-1,size:52,src:fn({id:i.id,av:u.avV})}),\"\\u0628\\u062F\\u0648\\u0646\"),Yr.map((k,E)=>R(\"button\",{key:k.n,className:m===E?\"on\":\"\",disabled:E>C,onClick:()=>w(E)},R(mn,{name:i.name,rk:E,size:52,src:fn({id:i.id,av:u.avV})}),k.n,E>C?\" \\u{1F512}\":\"\"))),R(\"p\",{className:\"card muted\",style:{textAlign:\"center\"}},\"\\u0627\\u0644\\u0645\\u0632\\u064A\\u062F \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0642\\u062A\\u0646\\u064A\\u0627\\u062A (\\u0641\\u0642\\u0627\\u0639\\u0627\\u062A \\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\\u060C \\u0627\\u0644\\u0623\\u0644\\u0642\\u0627\\u0628) \\u0642\\u0631\\u064A\\u0628\\u064B\\u0627.\"))}function dp({me:i,open:f}){let[y,b]=me.useState(!1),u=(i?.lv||1)>=20;return R(\"section\",{className:\"card\",style:{display:\"grid\",gap:10}},R(\"div\",{className:\"row\"},R(\"b\",{className:\"grow\"},\"\\u0633\\u062D\\u0628 \\u0627\\u0644\\u0623\\u0631\\u0628\\u0627\\u062D\"),u?R(\"button\",{className:\"btn primary\",onClick:()=>f(\"payments\")},\"\\u0625\\u062F\\u0627\\u0631\\u0629 \\u0627\\u0644\\u0645\\u062F\\u0641\\u0648\\u0639\\u0627\\u062A \\u203A\"):R(c.Fragment,null,R(\"button\",{className:\"btn wdlock\",disabled:!0},\"\\u{1F512} \\u0645\\u0642\\u0641\\u0644 \\u062D\\u062A\\u0649 \\u0627\\u0643\\u062A\\u0645\\u0627\\u0644 \\u0627\\u0644\\u0634\\u0631\\u0648\\u0637\"),R(\"button\",{className:\"infob\",\"aria-label\":\"\\u0634\\u0631\\u062D\",onClick:()=>b(!y)},\"!\"))),y&&!u&&R(\"p\",{className:\"wdnote\"},\"\\u064A\\u064F\\u0641\\u062A\\u062D \\u0627\\u0644\\u0633\\u062D\\u0628 \\u0639\\u0646\\u062F \\u0627\\u0644\\u0648\\u0635\\u0648\\u0644 \\u0625\\u0644\\u0649 \\u0645\\u0633\\u062A\\u0648\\u0649 20. \\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \\u0627\\u0644\\u0622\\u0646 \",i?.lv||1,\". \\u0628\\u0639\\u062F \\u0627\\u0644\\u0641\\u062A\\u062D \\u062A\\u062F\\u064A\\u0631 \\u0645\\u062F\\u0641\\u0648\\u0639\\u0627\\u062A\\u0643 \\u0645\\u0646 \\u0647\\u0646\\u0627.\"))}function fp({me:i}){let f=i?.points||0;return R(c.Fragment,null,R(\"section\",{className:\"card\",style:{textAlign:\"center\",display:\"grid\",gap:4}},R(\"span\",{className:\"muted\"},\"\\u0646\\u0642\\u0627\\u0637 \\u0627\\u0644\\u0623\\u0631\\u0628\\u0627\\u062D\"),R(\"b\",{style:{fontSize:34}},f.toLocaleString(\"en\")),R(\"span\",{className:\"muted\"},\"\\u2248 \",(f*.04).toFixed(2),\" \\u0631.\\u0633\")),R(\"section\",{className:\"card\",style:{display:\"grid\",gap:8}},R(\"b\",{},\"\\u0648\\u0633\\u0627\\u0626\\u0644 \\u0627\\u0644\\u062F\\u0641\\u0639\"),R(\"p\",{className:\"muted\"},\"\\u0625\\u0636\\u0627\\u0641\\u0629 \\u0648\\u0633\\u064A\\u0644\\u0629 \\u0627\\u0644\\u0627\\u0633\\u062A\\u0644\\u0627\\u0645 \\u0648\\u0637\\u0644\\u0628 \\u0627\\u0644\\u0633\\u062D\\u0628 \\u0633\\u064A\\u064F\\u0641\\u0639\\u064E\\u0651\\u0644\\u0627\\u0646 \\u0645\\u0639 \\u0628\\u062F\\u0621 \\u0627\\u0644\\u062F\\u0641\\u0639 \\u0627\\u0644\\u062D\\u0642\\u064A\\u0642\\u064A.\"),R(\"button\",{className:\"btn\",disabled:!0},\"\\u0625\\u0636\\u0627\\u0641\\u0629 \\u0648\\u0633\\u064A\\u0644\\u0629 \\u062F\\u0641\\u0639 (\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627)\")))}function mp({id:i,user:f,onExit:y,onJump:b,say:u,toast:C}){let[m,w]=(0,Te.useState)(null),[k,E]=(0,Te.useState)(\"\"),[x,F]=(0,Te.useState)(null),[L,W]=(0,Te.useState)(!0),[G,J]=(0,Te.useState)(0),[ce,ge]=(0,Te.useState)([]),[le,ze]=(0,Te.useState)([]),[K,V]=(0,Te.useState)(null),xe=(0,Te.useRef)(null),Oe=(0,Te.useRef)(null),ae=(0,Te.useRef)(null),[ne,I]=(0,Te.useState)(!1);(0,Te.useEffect)(()=>{let z=ae.current;if(!z)return;let U=()=>z.querySelectorAll(\"audio\").forEach(ke=>{ke.muted=ne});U();let ee=new MutationObserver(U);return ee.observe(z,{childList:!0}),()=>ee.disconnect()},[ne]);let X=(0,Te.useCallback)(z=>xe.current?.send(z),[]),Qe=(0,Te.useCallback)(()=>Ge(\"/api/me\",f).then(z=>J(z.pearls||0)).catch(()=>{}),[f.id]);if((0,Te.useEffect)(()=>{Qe(),Oe.current=Jm((qe,Ce)=>xe.current?.send({t:\"rtc\",to:qe,data:Ce}),(qe,Ce)=>{let gn=document.getElementById(\"a-\"+qe);gn||(gn=document.createElement(\"audio\"),gn.id=\"a-\"+qe,gn.autoplay=!0,ae.current?.appendChild(gn)),gn.srcObject=Ce});let z=!1,U=0,ee,ke=()=>{let qe=Vo(f,Ce=>{if(Ce.t===\"state\")U=0,W(!0),w(Ce.room);else if(Ce.t===\"error\")u(ap[Ce.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0646\\u0641\\u064A\\u0630 \\u0627\\u0644\\u0637\\u0644\\u0628.\"),[\"banned\",\"kicked\",\"no-room\",\"auth\"].includes(Ce.code)&&(z=!0,y());else if(Ce.t===\"kicked\")z=!0,u(\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\"),y();else if(Ce.t===\"peer-joined\")Oe.current.peerJoined(Ce.id);else if(Ce.t===\"rtc\")Oe.current.onSignal(Ce.from,Ce.data);else if(Ce.t===\"wallet\")J(Ce.pearls);else if(Ce.t===\"mic-invite\")V(Ce.from);else if(Ce.t===\"gift\"){let gn=tl.find(kr=>kr.id===Ce.gift);if(!gn)return;let Jl=Math.random();ge(kr=>[...kr.slice(-4),{...Ce,key:Jl,g:gn}]),setTimeout(()=>ge(kr=>kr.filter(al=>al.key!==Jl)),nc[gn.tier])}else Ce.t===\"big\"&&ze(gn=>[...gn,{...Ce,key:Math.random()}])},()=>{z||(W(!1),Oe.current.stop(),ee=setTimeout(ke,Math.min(1e3*2**U++,1e4)))});xe.current=qe,qe.ready.then(()=>qe.send({t:\"join\",id:i}))};return ke(),()=>{z=!0,clearTimeout(ee),xe.current?.send({t:\"leave\"}),xe.current?.close(),Oe.current.destroy()}},[i]),(0,Te.useEffect)(()=>{if(le.length){let z=setTimeout(()=>ze(U=>U.slice(1)),4e3);return()=>clearTimeout(z)}},[le[0]?.key]),(0,Te.useEffect)(()=>{if(m?.id)try{let z=JSON.parse(localStorage.getItem(\"gp.recent\")||\"[]\").filter(U=>U.id!==m.id);z.unshift({id:m.id,name:m.name,ts:Date.now()}),localStorage.setItem(\"gp.recent\",JSON.stringify(z.slice(0,20)))}catch{}},[m?.id]),(0,Te.useEffect)(()=>{if(!m)return;let z=new Set(m.members.map(U=>U.id));ae.current?.querySelectorAll(\"audio\").forEach(U=>{z.has(U.id.slice(2))||(U.remove(),Oe.current.peerLeft(U.id.slice(2)))})},[m?.members.length]),(0,Te.useEffect)(()=>{m&&Oe.current?.mute(!!m.muted?.includes(f.id))},[m?.muted?.join(\",\"),m?.stage?.includes(f.id)]),!m)return(0,d.jsx)(\"main\",{className:\"app\",children:(0,d.jsx)(\"div\",{className:\"skeleton\"})});let Ae=m.ownerId===f.id?\"owner\":m.mods.includes(f.id)?\"mod\":\"member\",nn=Ae!==\"member\",Ve=z=>m.members.find(U=>U.id===z),B=z=>Ve(z)?.name||\"\\u061F\",D=Ve(f.id),$=m.stage.includes(f.id),fe=z=>Object.keys(m.pos).find(U=>m.pos[U]===z),we=async z=>{if($){X({t:\"mute-set\",on:!m.muted?.includes(f.id)});return}try{await Oe.current.start(m.members.filter(U=>U.id!==f.id).map(U=>U.id)),X({t:\"mic-on\",seat:z})}catch{u(\"\\u0644\\u0645 \\u0646\\u0633\\u062A\\u0637\\u0639 \\u0627\\u0644\\u0648\\u0635\\u0648\\u0644 \\u0625\\u0644\\u0649 \\u0627\\u0644\\u0645\\u064A\\u0643\\u0631\\u0648\\u0641\\u0648\\u0646. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0625\\u0630\\u0646 \\u0641\\u064A \\u0627\\u0644\\u0645\\u062A\\u0635\\u0641\\u062D.\")}},hn=z=>{let U=fe(z),ee=m.locked.includes(z);if(U&&U!==f.id)return F({k:\"member\",uid:U});if(U===f.id)return F({k:\"member\",uid:U});if(nn)return F({k:\"seat\",n:z,locked:ee});if(ee)return u(\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \\u0645\\u0642\\u0641\\u0644.\");we(z)},g=({n:z})=>{let U=fe(z),ee=m.locked.includes(z),ke=U&&Ve(U);return(0,d.jsxs)(\"button\",{className:\"seat2\",onClick:()=>hn(z),\"aria-label\":`\\u0645\\u0642\\u0639\\u062F ${z}`,children:[ke?(0,d.jsx)(mn,{name:ke.name,rk:ke.rk,src:fn(ke),size:50,speaking:!0}):(0,d.jsx)(\"span\",{className:`avatar empty seatbtn ${ee?\"lockd\":\"\"}`,style:{width:54,height:54},children:tn(ee?He.lock:He.mic)}),(0,d.jsxs)(\"span\",{className:\"sname\",children:[ke?ke.name:`NO.${z}`,ke&&ke.lv?(0,d.jsx)(ll,{n:ke.lv}):null]}),ke&&m.muted?.includes(U)&&(0,d.jsx)(\"span\",{className:\"mutedb\",children:tn(He.micoff)}),ke&&(0,d.jsxs)(\"span\",{className:\"hrt\",children:[m.hearts[U]||0,\" \\u2764\"]})]})},M=()=>{Oe.current.stop(),X({t:\"mic-off\"})},A=fe(0)||(Ve(m.ownerId)?m.ownerId:null),H=A&&Ve(A),ie=!!fe(0),ue=z=>{z.preventDefault(),k.trim()&&(X({t:\"chat\",text:k}),E(\"\"))},re=()=>F(null),te=x?.k===\"member\"?Ve(x.uid):null,Pe=le[0];return(0,d.jsxs)(\"main\",{className:\"roomscreen\",style:{background:ks[m.bg]||ks[0]},children:[Pe&&!m.game&&(0,d.jsx)(\"button\",{className:\"bigbar\",onClick:()=>b(Pe.roomId),children:(0,d.jsxs)(\"span\",{children:[tl.find(z=>z.id===Pe.gift)?.e,\" \",Pe.fromName,\" \\u0623\\u0631\\u0633\\u0644 \",tl.find(z=>z.id===Pe.gift)?.n,\" \\u0625\\u0644\\u0649 \",Pe.toName,\" \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\xAB\",Pe.roomName,\"\\xBB\"]})}),(0,d.jsxs)(\"header\",{className:\"rtop\",children:[(0,d.jsxs)(\"button\",{className:\"rinfo grow\",onClick:()=>F({k:\"info\"}),children:[(0,d.jsx)(\"span\",{className:\"rimg\",children:m.iv?(0,d.jsx)(\"img\",{src:\"/api/room-img/\"+m.id+\"?v=\"+m.iv,alt:\"\"}):m.name[0]}),(0,d.jsxs)(\"span\",{className:\"rtxt\",children:[(0,d.jsxs)(\"b\",{children:[m.name,m.party?(0,d.jsx)(\"i\",{className:\"pill\",style:{marginInlineStart:6},children:\"\\u062D\\u0641\\u0644\\u0629\"}):null]}),(0,d.jsxs)(\"small\",{children:[\"ID: \",m.id]})]}),(0,d.jsx)(\"span\",{className:\"rhome\",children:tn(He.home)})]}),(0,d.jsx)(\"button\",{className:\"cbtn\",onClick:()=>F({k:\"info\"}),\"aria-label\":\"\\u0627\\u0644\\u0642\\u0627\\u0626\\u0645\\u0629\",children:tn(He.more)}),(0,d.jsx)(\"button\",{className:\"exitb\",onClick:y,\"aria-label\":\"\\u062E\\u0631\\u0648\\u062C \\u0645\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:\"\\u062E\\u0631\\u0648\\u062C\"})]}),(0,d.jsxs)(\"div\",{className:\"chips2\",children:[(0,d.jsxs)(\"span\",{children:[tn(He.user),m.members.length]}),(0,d.jsxs)(\"span\",{children:[tn(He.mic),m.stage.length]}),(0,d.jsx)(\"span\",{className:\"grow\"}),(0,d.jsxs)(\"b\",{children:[\"LV.\",m.level]}),(0,d.jsxs)(\"span\",{children:[tn(He.trophy),m.total]}),m.party&&(0,d.jsx)(\"span\",{className:\"gold\",children:m.party.title})]}),!L&&(0,d.jsx)(\"p\",{className:\"card\",role:\"status\",style:{color:\"var(--color-warning)\",margin:\"0 12px\"},children:\"\\u0627\\u0646\\u0642\\u0637\\u0639 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644\\u060C \\u0646\\u062D\\u0627\\u0648\\u0644 \\u0627\\u0644\\u0631\\u062C\\u0648\\u0639\\u2026\"}),(0,d.jsx)(\"div\",{ref:ae}),!m.game&&!m.lobby&&(0,d.jsxs)(\"section\",{className:\"seats\",\"aria-label\":\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F\",children:[(0,d.jsx)(\"div\",{className:\"hostseat\",children:(0,d.jsxs)(\"button\",{className:\"seat2\",onClick:()=>H?F({k:\"member\",uid:A}):Ae===\"owner\"?we(0):u(\"\\u0645\\u0642\\u0639\\u062F \\u0627\\u0644\\u0645\\u0630\\u064A\\u0639 \\u0644\\u0644\\u0645\\u0627\\u0644\\u0643.\"),children:[H?(0,d.jsx)(mn,{name:H.name,rk:H.rk,src:fn(H),size:60,speaking:ie}):(0,d.jsx)(\"span\",{className:\"avatar empty seatbtn\",style:{width:62,height:62},children:tn(He.mic)}),(0,d.jsxs)(\"span\",{className:\"sname\",children:[(0,d.jsx)(\"span\",{className:\"pill\",children:A===m.ownerId?\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643\":\"\\u0645\\u0630\\u064A\\u0639\"}),\" \",H?H.name:\"\",H&&!ie?\" \\u{1F507}\":\"\"]}),H&&(0,d.jsxs)(\"span\",{className:\"hrt\",children:[m.hearts[A]||0,\" \\u2764\"]})]})}),(0,d.jsx)(\"div\",{className:\"seatgrid\",children:[1,2,3,4,5,6,7,8].map(z=>(0,d.jsx)(g,{n:z},z))})]}),!m.game&&!m.lobby&&m.members.some(z=>!m.stage.includes(z.id)&&z.id!==A)&&(0,d.jsxs)(\"section\",{className:\"listeners\",\"aria-label\":\"\\u0627\\u0644\\u062D\\u0627\\u0636\\u0631\\u0648\\u0646\",children:[(0,d.jsx)(\"span\",{className:\"muted\",children:\"\\u0627\\u0644\\u062D\\u0627\\u0636\\u0631\\u0648\\u0646\"}),(0,d.jsx)(\"div\",{className:\"lrow\",children:m.members.filter(z=>!m.stage.includes(z.id)&&z.id!==A).map(z=>(0,d.jsxs)(\"button\",{className:\"seat2\",style:{minHeight:0},onClick:()=>F({k:\"member\",uid:z.id}),children:[(0,d.jsx)(mn,{name:z.name,rk:z.rk,src:fn(z),size:40}),(0,d.jsx)(\"span\",{className:\"sname\",style:{fontSize:11},children:z.name})]},z.id))})]}),(m.lobby||m.game)&&(0,d.jsxs)(\"div\",{className:\"vrow\",\"aria-label\":\"\\u0627\\u0644\\u0645\\u0627\\u064A\\u0643\\u0627\\u062A\",children:[[1,2,3,4,5,6,7,8].map(z=>{let U=fe(z),ee=U&&Ve(U),ke=m.locked.includes(z);return(0,d.jsx)(\"button\",{className:\"vs\",\"aria-label\":`\\u0645\\u0642\\u0639\\u062F ${z}`,onClick:()=>hn(z),children:ee?(0,d.jsx)(mn,{name:ee.name,rk:ee.rk,src:fn(ee),size:34,speaking:!0}):(0,d.jsx)(\"span\",{className:\"vs0\",children:tn(ke?He.lock:He.plus)})},z)}),(0,d.jsx)(\"button\",{className:\"vs\",\"aria-label\":\"\\u0627\\u0644\\u0645\\u0630\\u064A\\u0639\",onClick:()=>H?F({k:\"member\",uid:A}):Ae===\"owner\"&&we(0),children:H?(0,d.jsx)(mn,{name:H.name,rk:H.rk,src:fn(H),size:34,speaking:ie}):(0,d.jsx)(\"span\",{className:\"vs0\",children:tn(He.mic)})})]}),m.lobby&&(0,d.jsx)(yp,{lobby:m.lobby,user:f,canMod:nn,nameOf:B,send:X}),m.game&&(0,d.jsx)(vp,{state:m,user:f,canMod:nn,nameOf:B,send:X}),(0,d.jsxs)(\"section\",{className:\"rchat\",\"aria-label\":\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",\"aria-live\":\"polite\",children:[(0,d.jsxs)(\"div\",{className:\"msg sys\",children:[(0,d.jsx)(\"b\",{children:\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),\" \",m.notice||\"\\u0645\\u0631\\u062D\\u0628\\u064B\\u0627 \\u0628\\u0643\\u0645. \\u0627\\u062D\\u062A\\u0631\\u0645\\u0648\\u0627 \\u0627\\u0644\\u062C\\u0645\\u064A\\u0639 \\u0648\\u0627\\u0633\\u062A\\u0645\\u062A\\u0639\\u0648\\u0627.\"]}),m.chat.map((z,U)=>{let ee=Ve(z.id),ke=ee?Pm(ee.rk):-1;return z.sys?(0,d.jsxs)(\"div\",{className:`msg join r${ke}`,children:[ee&&(0,d.jsx)(ll,{n:ee.lv}),\" \",(0,d.jsx)(\"b\",{children:z.name}),\" \",z.text,\" \\u{1F44B}\"]},U):(0,d.jsxs)(\"div\",{className:`msg ${ke>=4?\"cb\"+ke:\"\"}`,children:[ee&&(0,d.jsx)(ll,{n:ee.lv}),\" \",(0,d.jsx)(\"b\",{className:ke>=0?\"nm\"+ke:\"\",children:z.name}),\" \",z.text]},U)})]}),(0,d.jsx)(\"div\",{className:\"fxline\",children:ce.filter(z=>z.g.tier===1).map(z=>(0,d.jsxs)(\"div\",{className:\"fxrow\",children:[z.g.e,\" \",(0,d.jsx)(\"b\",{children:z.fromName}),\" \\u0623\\u0631\\u0633\\u0644 \\u0625\\u0644\\u0649 \",(0,d.jsx)(\"b\",{children:z.toName}),\" \\xD7\",z.qty]},z.key))}),ce.filter(z=>z.g.tier>=2).slice(-1).map(z=>(0,d.jsxs)(\"div\",{className:`gfx t${z.g.tier}`,\"aria-hidden\":\"true\",style:{\"--d\":nc[z.g.tier]+\"ms\"},children:[(0,d.jsx)(\"i\",{className:\"g-glow\"}),Array.from({length:z.g.tier===3?26:12},(U,ee)=>(0,d.jsx)(\"i\",{className:\"g-p\",style:{\"--x\":ee*53%260-130+\"px\",\"--y\":-(60+ee*37%150)+\"px\",\"--r\":ee*71%360+\"deg\",\"--dl\":ee%7*.09+\"s\",color:[\"#ffd666\",\"#fff3b0\",\"#ff9ec4\",\"#8fe9ff\"][ee%4]},children:[\"\\u2726\",\"\\u2605\",\"\\u2022\"][ee%3]},ee)),(0,d.jsx)(\"span\",{className:\"g-e\",children:z.g.e}),(0,d.jsxs)(\"div\",{className:\"g-rib\",children:[(0,d.jsxs)(\"span\",{className:\"g-t\",children:[z.fromName,\" \\u0623\\u0647\\u062F\\u0649 \",z.toName]}),(0,d.jsxs)(\"b\",{className:\"g-q\",children:[z.g.n,\" \\xD7\",z.qty]})]})]},z.key)),ce.filter(z=>z.g.tier===1).slice(-3).map(z=>(0,d.jsx)(\"div\",{className:\"fxsm\",\"aria-hidden\":\"true\",style:{\"--x\":z.key*60%70+\"px\"},children:z.g.e},z.key)),(0,d.jsxs)(\"footer\",{className:\"rbar\",children:[(0,d.jsx)(\"button\",{className:\"gbtn\",onClick:()=>F({k:\"gift\",to:m.stage.filter(z=>z!==f.id)[0]||\"all\"}),\"aria-label\":\"\\u0647\\u062F\\u064A\\u0629\",children:tn(He.gift)}),(0,d.jsx)(\"button\",{className:\"cbtn\",onClick:()=>F({k:\"games\"}),\"aria-label\":\"\\u062A\\u0628\\u062F\\u064A\\u0644 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:tn(He.grid4)}),(0,d.jsx)(\"button\",{className:`cbtn ${ne?\"off\":\"\"}`,onClick:()=>I(!ne),\"aria-label\":ne?\"\\u062A\\u0634\\u063A\\u064A\\u0644 \\u0627\\u0644\\u0635\\u0648\\u062A\":\"\\u0643\\u062A\\u0645 \\u0627\\u0644\\u0635\\u0648\\u062A\",children:tn(ne?He.spkoff:He.spk)}),$&&(0,d.jsx)(\"button\",{className:`cbtn ${m.muted?.includes(f.id)?\"off\":\"on\"}`,onClick:()=>we(),\"aria-label\":m.muted?.includes(f.id)?\"\\u062A\\u0634\\u063A\\u064A\\u0644 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643\":\"\\u0643\\u062A\\u0645 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643\",children:tn(m.muted?.includes(f.id)?He.micoff:He.mic)}),(0,d.jsxs)(\"form\",{className:\"grow row sendf\",onSubmit:ue,children:[(0,d.jsx)(\"input\",{\"aria-label\":\"\\u0631\\u0633\\u0627\\u0644\\u0629\",value:k,maxLength:300,onChange:z=>E(z.target.value),placeholder:\"\\u0627\\u062F\\u062E\\u0644 \\u0627\\u0644\\u0646\\u0635 \\u0647\\u0646\\u0627\"}),(0,d.jsx)(\"button\",{className:\"sendb\",type:\"submit\",\"aria-label\":\"\\u0625\\u0631\\u0633\\u0627\\u0644\",children:(0,d.jsx)(\"svg\",{width:20,height:20,viewBox:\"0 0 24 24\",fill:\"currentColor\",children:(0,d.jsx)(\"path\",{d:\"M3 11.5 21 3l-5.5 18-3.6-7.4z\"})})})]})]}),x&&(0,d.jsx)(\"div\",{className:\"scrim\",onClick:re}),x?.k===\"info\"&&(0,d.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":\"\\u0645\\u0639\\u0644\\u0648\\u0645\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:[(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"h2\",{className:\"grow\",children:\"\\u0645\\u0639\\u0644\\u0648\\u0645\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,d.jsxs)(\"button\",{className:\"lnk\",onClick:()=>{u(\"\\u062A\\u0645 \\u0627\\u0633\\u062A\\u0644\\u0627\\u0645 \\u0627\\u0644\\u0628\\u0644\\u0627\\u063A.\")},children:[tn(He.bell),\" \\u0625\\u0628\\u0644\\u0627\\u063A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"]})]}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"span\",{className:\"rimg big\",children:m.iv?(0,d.jsx)(\"img\",{src:\"/api/room-img/\"+m.id+\"?v=\"+m.iv,alt:\"\"}):m.name[0]}),(0,d.jsxs)(\"div\",{className:\"grow\",children:[(0,d.jsx)(\"b\",{children:m.name}),(0,d.jsxs)(\"div\",{className:\"muted\",children:[\"ID: \",m.id,\" \\xB7 \\u0645\\u0633\\u062A\\u0648\\u0649 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \",m.level]})]}),(0,d.jsx)(\"button\",{className:\"btn soft\",onClick:async()=>{let z=location.origin+\"/?room=\"+m.id,U=\"\\u0627\\u0646\\u0636\\u0645 \\u0625\\u0644\\u0649 \\u063A\\u0631\\u0641\\u062A\\u064A \\xAB\"+m.name+`\\xBB \\u0641\\u064A \\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\n`+z;try{if(navigator.share){await navigator.share({title:m.name,text:U});return}}catch(ee){if(ee&&ee.name===\"AbortError\")return}u(await rc(U)?\"\\u062A\\u0645 \\u0646\\u0633\\u062E \\u0631\\u0627\\u0628\\u0637 \\u0627\\u0644\\u062F\\u0639\\u0648\\u0629\\u060C \\u0634\\u0627\\u0631\\u0643\\u0647 \\u0645\\u0639 \\u0623\\u0635\\u062F\\u0642\\u0627\\u0626\\u0643.\":\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0646\\u0633\\u062E\\u060C \\u0627\\u0646\\u0633\\u062E \\u0631\\u0642\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629: \"+m.id)},children:\"\\u062F\\u0639\\u0648\\u0629 \\u0644\\u0644\\u063A\\u0631\\u0641\\u0629\"})]}),(0,d.jsx)(\"b\",{children:\"\\u0635\\u0627\\u062D\\u0628 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\\u060C \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641\\u0648\\u0646\"}),(0,d.jsx)(\"div\",{className:\"row stafr\",children:[m.ownerId,...m.mods].map(z=>{let U=Ve(z);return(0,d.jsxs)(\"button\",{className:\"staff\",onClick:()=>U&&F({k:\"member\",uid:z}),children:[(0,d.jsx)(mn,{name:U?.name,rk:U?.rk??-1,size:46,src:fn(U)}),(0,d.jsx)(\"small\",{children:U?U.name:\"\\u2014\"}),(0,d.jsx)(\"i\",{className:z===m.ownerId?\"own\":\"mod\",children:z===m.ownerId?\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643\":\"\\u0645\\u0634\\u0631\\u0641\"})]},z)})}),(0,d.jsx)(\"b\",{children:\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),nn?(0,d.jsx)(tc,{value:m.notice,onSave:z=>X({t:\"set-notice\",text:z})}):(0,d.jsx)(\"p\",{className:\"muted\",children:m.notice||\"\\u0644\\u0627 \\u064A\\u0648\\u062C\\u062F \\u0625\\u0639\\u0644\\u0627\\u0646.\"}),nn&&(0,d.jsxs)(\"button\",{className:\"srow\",onClick:()=>F({k:\"rset\"}),children:[(0,d.jsx)(\"span\",{className:\"grow\",children:(0,d.jsx)(\"b\",{children:\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"})}),(0,d.jsx)(\"span\",{children:\"\\u203A\"})]})]}),x?.k===\"rset\"&&(0,d.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:[(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"button\",{className:\"rbtn\",style:{background:\"#efe6fa\",color:\"#4b2a73\"},onClick:()=>F({k:\"info\"}),children:\"\\u203A\"}),(0,d.jsx)(\"h2\",{className:\"grow\",style:{textAlign:\"center\"},children:\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,d.jsx)(\"span\",{style:{width:44}})]}),Ae===\"owner\"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(\"b\",{children:\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,d.jsx)(pp,{value:m.name,onSave:z=>X({t:\"rename-room\",name:z})}),(0,d.jsx)(\"b\",{children:\"\\u0635\\u0648\\u0631\\u0629 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,d.jsx)(ip,{u:m,a:f,n:u})]}),(0,d.jsx)(\"b\",{children:\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u0648\\u0642\\u0648\\u0627\\u0646\\u064A\\u0646\\u0647\\u0627\"}),(0,d.jsx)(tc,{value:m.notice,onSave:z=>X({t:\"set-notice\",text:z})}),(0,d.jsx)(\"b\",{children:\"\\u062E\\u0644\\u0641\\u064A\\u0629 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,d.jsx)(\"div\",{className:\"bgs\",children:ks.map((z,U)=>(0,d.jsx)(\"button\",{className:`bgp ${m.bg===U?\"on\":\"\"}`,style:{background:z},\"aria-label\":`\\u062E\\u0644\\u0641\\u064A\\u0629 ${U+1}`,onClick:()=>X({t:\"set-bg\",bg:U})},U))}),(0,d.jsxs)(\"button\",{className:\"srow\",onClick:()=>F({k:\"seats\"}),children:[(0,d.jsx)(\"span\",{className:\"grow\",children:\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F (\\u0642\\u0641\\u0644 \\xB7 \\u0625\\u0646\\u0632\\u0627\\u0644)\"}),(0,d.jsx)(\"span\",{children:\"\\u203A\"})]}),Ae===\"owner\"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(\"b\",{children:[\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0645\\u062D\\u0638\\u0648\\u0631\\u064A\\u0646 (\",m.banned.length,\")\"]}),m.banned.length===0?(0,d.jsx)(\"p\",{className:\"muted\",children:\"\\u0644\\u0627 \\u0623\\u062D\\u062F \\u0645\\u062D\\u0638\\u0648\\u0631.\"}):m.banned.map(z=>(0,d.jsxs)(\"div\",{className:\"srow\",children:[(0,d.jsx)(\"span\",{className:\"grow\",children:z.name}),(0,d.jsx)(\"button\",{className:\"btn soft\",onClick:()=>X({t:\"unban\",target:z.id}),children:\"\\u0625\\u0644\\u063A\\u0627\\u0621 \\u0627\\u0644\\u062D\\u0638\\u0631\"})]},z.id))]}),Ae===\"owner\"&&(0,d.jsx)(hp,{state:m,lv:D?.lv||1,send:X})]}),x?.k===\"seats\"&&(0,d.jsxs)(\"div\",{className:\"sheet dark\",role:\"dialog\",\"aria-label\":\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F\",children:[(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"button\",{className:\"rbtn\",onClick:re,children:\"\\u2715\"}),(0,d.jsx)(\"h2\",{className:\"grow\",style:{textAlign:\"center\"},children:\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\"}),(0,d.jsx)(\"span\",{style:{width:44}})]}),(0,d.jsx)(\"div\",{className:\"sgrid\",children:[1,2,3,4,5,6,7,8].map(z=>{let U=fe(z),ee=U&&Ve(U),ke=m.locked.includes(z);return(0,d.jsxs)(\"div\",{className:\"sc\",children:[ee?(0,d.jsx)(mn,{name:ee.name,rk:ee.rk,src:fn(ee),size:44}):(0,d.jsx)(\"span\",{className:\"avatar empty seatbtn\",style:{width:46,height:46},children:tn(ke?He.lock:He.plus)}),(0,d.jsx)(\"small\",{children:ee?ee.name:`NO.${z}`}),(0,d.jsxs)(\"div\",{className:\"row\",style:{gap:6,justifyContent:\"center\"},children:[(0,d.jsx)(\"button\",{className:\"mini\",disabled:!ee||U===m.ownerId,\"aria-label\":\"\\u0625\\u0646\\u0632\\u0627\\u0644 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643\",onClick:()=>X({t:\"stage-remove\",target:U}),children:tn(He.micoff)}),(0,d.jsx)(\"button\",{className:`mini ${ke?\"on\":\"\"}`,\"aria-label\":ke?\"\\u0641\\u062A\\u062D \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\":\"\\u0642\\u0641\\u0644 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\",onClick:()=>X({t:ke?\"seat-unlock\":\"seat-lock\",seat:z}),children:tn(He.lock)})]})]},z)})})]}),x?.k===\"games\"&&(0,d.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":\"\\u062A\\u0628\\u062F\\u064A\\u0644 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:[(0,d.jsx)(\"div\",{className:\"grab\"}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"h2\",{className:\"grow\",children:\"\\u062A\\u0628\\u062F\\u064A\\u0644 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,d.jsx)(\"button\",{className:\"rbtn\",onClick:re,children:\"\\u2715\"})]}),!nn&&(0,d.jsx)(\"p\",{className:\"muted\",children:\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0623\\u0648 \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641 \\u0641\\u0642\\u0637 \\u064A\\u063A\\u064A\\u0651\\u0631 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\"}),(0,d.jsxs)(\"div\",{className:\"modegrid\",children:[[[\"chat\",\"\\u{1F399}\\uFE0F\",\"\\u063A\\u0631\\u0641\\u0629 \\u062F\\u0631\\u062F\\u0634\\u0629\",\"\\u0635\\u0648\\u062A \\u0648\\u062F\\u0631\\u062F\\u0634\\u0629\",!m.lobby&&!m.game,()=>X({t:\"lobby-close\"})],[\"ludo\",\"\\u{1F3B2}\",\"\\u063A\\u0631\\u0641\\u0629 \\u0644\\u0648\\u062F\\u0648\",\"\\u0644\\u0627\\u0639\\u0628\\u0627\\u0646 \\u0623\\u0648 \\u0623\\u0631\\u0628\\u0639\\u0629\",!!(m.lobby||m.game),()=>X({t:\"lobby-open\",size:4})]].map(([z,U,ee,ke,qe,Ce])=>(0,d.jsxs)(\"button\",{className:\"mode \"+(qe?\"cur\":\"\"),disabled:!nn||!qe&&!!m.game,onClick:()=>{qe||(Ce(),u(\"\\u062A\\u0645 \\u062A\\u063A\\u064A\\u064A\\u0631 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u0625\\u0644\\u0649 \"+ee)),re()},children:[(0,d.jsx)(\"span\",{className:\"mi2\",children:U}),(0,d.jsx)(\"b\",{children:ee}),(0,d.jsx)(\"small\",{children:qe?\"\\u0627\\u0644\\u062D\\u0627\\u0644\\u064A \\u2713\":ke})]},z)),[\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u0628\\u0644\\u0648\\u062A\",\"\\u0643\\u064A\\u0631\\u0645\",\"\\u062F\\u0648\\u0645\\u064A\\u0646\\u0648\",\"\\u0645\\u0627\\u0641\\u064A\\u0627\"].map(z=>(0,d.jsxs)(\"button\",{className:\"mode soon\",disabled:!0,children:[(0,d.jsx)(\"b\",{children:z}),(0,d.jsx)(\"small\",{children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},z))]}),m.game&&(0,d.jsx)(\"p\",{className:\"muted\",children:\"\\u0623\\u0646\\u0647\\u0650 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629 \\u0627\\u0644\\u062C\\u0627\\u0631\\u064A\\u0629 \\u0623\\u0648\\u0644\\u064B\\u0627.\"})]}),x?.k===\"seat\"&&(0,d.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":`\\u0645\\u0642\\u0639\\u062F ${x.n}`,children:[(0,d.jsx)(\"div\",{className:\"grab\"}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsxs)(\"h2\",{className:\"grow\",children:[\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \",x.n]}),(0,d.jsx)(\"button\",{className:\"rbtn\",onClick:re,children:\"\\u2715\"})]}),!x.locked&&!$&&(0,d.jsx)(\"button\",{className:\"btn primary\",onClick:()=>{re(),we(x.n)},children:\"\\u0627\\u0635\\u0639\\u062F \\u0625\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{X({t:x.locked?\"seat-unlock\":\"seat-lock\",seat:x.n}),re()},children:x.locked?\"\\u{1F513} \\u0627\\u0641\\u062A\\u062D \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\":\"\\u{1F512} \\u0627\\u0642\\u0641\\u0644 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\"})]}),te&&(0,d.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":te.name,children:[(0,d.jsx)(\"div\",{className:\"grab\"}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"h2\",{className:\"grow\",children:te.name}),(0,d.jsx)(\"button\",{className:\"rbtn\",onClick:re,children:\"\\u2715\"})]}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(mn,{name:te.name,rk:te.rk,src:fn(te),size:64}),(0,d.jsxs)(\"div\",{className:\"grow\",children:[(0,d.jsx)(ll,{n:te.lv}),\" \",(0,d.jsx)(\"span\",{className:\"pill\",children:ws(te.rk)}),(0,d.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641: \",te.pid]})]})]}),te.id!==f.id&&(0,d.jsx)(\"button\",{className:\"btn primary\",onClick:()=>F({k:\"gift\",to:te.id}),children:\"\\u{1F381} \\u0623\\u0631\\u0633\\u0644 \\u0647\\u062F\\u064A\\u0629\"}),nn&&te.id!==f.id&&!m.stage.includes(te.id)&&(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{X({t:\"mic-invite\",target:te.id}),re(),u(\"\\u0623\\u064F\\u0631\\u0633\\u0644\\u062A \\u0627\\u0644\\u062F\\u0639\\u0648\\u0629.\")},children:\"\\u{1F399}\\uFE0F \\u062F\\u0639\\u0648\\u0629 \\u0644\\u0644\\u0645\\u0627\\u064A\\u0643\"}),nn&&m.stage.includes(te.id)&&te.id!==f.id&&m.pos[te.id]>0&&(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{X({t:\"seat-lock\",seat:m.pos[te.id]}),re()},children:\"\\u{1F512} \\u0623\\u0646\\u0632\\u0644\\u0647 \\u0648\\u0627\\u0642\\u0641\\u0644 \\u0645\\u0642\\u0639\\u062F\\u0647\"}),nn&&m.stage.includes(te.id)&&te.id!==f.id&&(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{X({t:\"stage-remove\",target:te.id}),re()},children:\"\\u0623\\u0646\\u0632\\u0644\\u0647 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\"}),te.id===f.id&&$&&(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{M(),re()},children:\"\\u0627\\u0646\\u0632\\u0644 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\"}),nn&&te.id!==f.id&&te.id!==m.ownerId&&(0,d.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{X({t:\"kick\",target:te.id,minutes:10}),re()},children:\"\\u0637\\u0631\\u062F 10 \\u062F\\u0642\\u0627\\u0626\\u0642\"}),Ae===\"owner\"&&te.id!==f.id&&(0,d.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{confirm(\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645 \\u0644\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0634\\u062E\\u0635\\u061F\")&&(X({t:\"kick\",target:te.id,minutes:\"perm\"}),re())},children:\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645\"}),Ae===\"owner\"&&te.id!==f.id&&(m.mods.includes(te.id)?(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{X({t:\"mod-remove\",target:te.id}),re()},children:\"\\u0625\\u0632\\u0627\\u0644\\u0629 \\u0627\\u0644\\u0625\\u0634\\u0631\\u0627\\u0641\"}):(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{X({t:\"mod-add\",target:te.id}),re()},children:\"\\u0627\\u062C\\u0639\\u0644\\u0647 \\u0645\\u0634\\u0631\\u0641\\u064B\\u0627\"}))]}),x?.k===\"gift\"&&(0,d.jsx)(gp,{state:m,user:f,pearls:G,to:x.to,close:re,send:X,charge:()=>F({k:\"charge\"})}),x?.k===\"charge\"&&(0,d.jsx)(bp,{user:f,close:()=>{F({k:\"gift\",to:\"all\"}),Qe()}}),K&&(0,d.jsx)(\"div\",{className:\"modal\",role:\"dialog\",children:(0,d.jsxs)(\"div\",{className:\"card\",style:{display:\"grid\",gap:10,background:\"var(--color-surface)\"},children:[(0,d.jsxs)(\"b\",{children:[\"\\u062A\\u0645\\u062A \\u062F\\u0639\\u0648\\u062A\\u0643 \\u0644\\u0644\\u0635\\u0639\\u0648\\u062F \\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643 (\",K,\")\\u060C \\u0647\\u0644 \\u0623\\u0646\\u062A \\u0645\\u0648\\u0627\\u0641\\u0642\\u061F\"]}),(0,d.jsx)(\"button\",{className:\"btn primary\",onClick:()=>{V(null),we()},children:\"\\u062A\\u0623\\u0643\\u064A\\u062F\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>V(null),children:\"\\u0631\\u0641\\u0636\"})]})}),C&&(0,d.jsx)(\"div\",{className:\"toast\",role:\"alert\",children:C})]})}function pp({value:i,onSave:f}){let[y,b]=(0,Te.useState)(i||\"\");return(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",value:y,maxLength:40,onChange:u=>b(u.target.value)}),(0,d.jsx)(\"button\",{className:\"btn primary\",disabled:!y.trim()||y===i,onClick:()=>f(y),children:\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0627\\u0633\\u0645\"})]})}function tc({value:i,onSave:f}){let[y,b]=(0,Te.useState)(i||\"\");return(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"input\",{\"aria-label\":\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",value:y,maxLength:200,onChange:u=>b(u.target.value)}),(0,d.jsx)(\"button\",{className:\"btn primary\",onClick:()=>f(y),children:\"\\u062D\\u0641\\u0638\"})]})}function hp({state:i,lv:f,send:y}){let[b,u]=(0,Te.useState)(\"\");return f<10?(0,d.jsxs)(\"p\",{className:\"muted\",children:[\"\\xAB\\u0627\\u0644\\u062D\\u0641\\u0644\\u0627\\u062A\\xBB: \\u0625\\u0642\\u0627\\u0645\\u0629 \\u062D\\u0641\\u0644\\u0629 \\u062F\\u0627\\u062E\\u0644 \\u063A\\u0631\\u0641\\u062A\\u0643 \\u062A\\u062A\\u0637\\u0644\\u0628 \\u0645\\u0633\\u062A\\u0648\\u0649 10 \\u0641\\u0645\\u0627 \\u0641\\u0648\\u0642 (\\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \",f,\").\"]}):i.party?(0,d.jsxs)(\"div\",{className:\"card\",children:[(0,d.jsxs)(\"b\",{children:[\"\\u062D\\u0641\\u0644\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629: \",i.party.title]}),(0,d.jsx)(\"button\",{className:\"btn danger\",style:{marginTop:8},onClick:()=>y({t:\"party-end\"}),children:\"\\u0625\\u0646\\u0647\\u0627\\u0621 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\"})]}):(0,d.jsxs)(\"div\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,d.jsx)(\"b\",{children:\"\\u0625\\u0642\\u0627\\u0645\\u0629 \\u062D\\u0641\\u0644\\u0629\"}),(0,d.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\",placeholder:\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\",maxLength:40,value:b,onChange:C=>u(C.target.value)}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"button\",{className:\"btn primary grow\",onClick:()=>y({t:\"party-start\",title:b,minutes:0}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0622\\u0646\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>y({t:\"party-start\",title:b,minutes:30}),children:\"\\u0628\\u0639\\u062F 30 \\u062F\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>y({t:\"party-start\",title:b,minutes:60}),children:\"\\u0628\\u0639\\u062F \\u0633\\u0627\\u0639\\u0629\"})]}),i.plan&&(0,d.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0645\\u062C\\u062F\\u0648\\u0644\\u0629: \",i.plan.title]})]})}function gp({state:i,user:f,pearls:y,to:b,close:u,send:C,charge:m}){let[w,k]=(0,Te.useState)(0),[E,x]=(0,Te.useState)(\"rose\"),[F,L]=(0,Te.useState)(1),[W,G]=(0,Te.useState)(b),J=tl.filter(V=>!w||V.tier===w),ce=i.stage.filter(V=>V!==f.id),ge=i.members.filter(V=>V.id!==f.id).map(V=>V.id),le=ce.length?ce:ge.length?ge:[f.id],ze=V=>i.members.find(xe=>xe.id===V)?.name||\"\\u061F\",K=tl.find(V=>V.id===E);return(0,d.jsxs)(\"div\",{className:\"sheet dark\",role:\"dialog\",\"aria-label\":\"\\u0625\\u0631\\u0633\\u0627\\u0644 \\u0647\\u062F\\u064A\\u0629\",children:[(0,d.jsx)(\"div\",{className:\"grab\"}),(0,d.jsxs)(\"div\",{className:\"row\",style:{overflowX:\"auto\"},children:[(0,d.jsx)(\"span\",{className:\"muted\",children:\"\\u0625\\u0644\\u0649\"}),(0,d.jsx)(\"button\",{className:`rcp ${W===\"all\"?\"on\":\"\"}`,onClick:()=>G(\"all\"),children:\"\\u0627\\u0644\\u0643\\u0644\"}),le.map(V=>(0,d.jsxs)(\"button\",{className:`rcp ${W===V?\"on\":\"\"}`,onClick:()=>G(V),children:[(0,d.jsx)(mn,{name:ze(V),size:36,rk:i.members.find(xe=>xe.id===V)?.rk,src:fn(i.members.find(xe=>xe.id===V))}),(0,d.jsx)(\"small\",{children:ze(V)})]},V))]}),(0,d.jsx)(\"div\",{className:\"seg4\",style:{gridTemplateColumns:\"repeat(4,1fr)\"},children:[\"\\u0634\\u0627\\u0626\\u0639\",\"\\u0628\\u0633\\u064A\\u0637\\u0629\",\"\\u0645\\u062A\\u0648\\u0633\\u0637\\u0629\",\"\\u0643\\u0628\\u064A\\u0631\\u0629\"].map((V,xe)=>(0,d.jsx)(\"button\",{className:w===xe?\"on\":\"\",onClick:()=>k(xe),children:V},V))}),(0,d.jsx)(\"div\",{className:\"ggrid\",children:J.map(V=>(0,d.jsxs)(\"button\",{className:`gi ${E===V.id?\"on\":\"\"}`,onClick:()=>x(V.id),children:[(0,d.jsx)(\"span\",{style:{fontSize:34},children:V.e}),(0,d.jsx)(\"b\",{children:V.n}),(0,d.jsxs)(\"span\",{className:\"muted\",children:[V.p,\" \",(0,d.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"})]}),V.tier===3&&(0,d.jsx)(\"i\",{className:\"tag\",children:\"\\u0643\\u0628\\u064A\\u0631\\u0629\"})]},V.id))}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsxs)(\"button\",{className:\"btn primary\",disabled:!W||W!==\"all\"&&!le.includes(W)||!le.length,onClick:()=>C({t:\"gift\",gift:E,to:W,qty:F}),children:[\"\\u0625\\u0631\\u0633\\u0627\\u0644 \",K.e]}),(0,d.jsx)(\"select\",{\"aria-label\":\"\\u0627\\u0644\\u0643\\u0645\\u064A\\u0629\",value:F,onChange:V=>L(Number(V.target.value)),className:\"qty\",children:[1,5,10,20,50].map(V=>(0,d.jsx)(\"option\",{value:V,children:V},V))}),(0,d.jsx)(\"span\",{className:\"grow\"}),(0,d.jsxs)(\"button\",{className:\"btn\",onClick:m,children:[\"\\u0634\\u062D\\u0646 \\u2039 \",y,\" \",(0,d.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"})]})]}),le.length===1&&le[0]===f.id&&(0,d.jsx)(\"p\",{className:\"muted\",children:\"\\u0623\\u0646\\u062A \\u0648\\u062D\\u062F\\u0643 \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\\u060C \\u0627\\u0644\\u0647\\u062F\\u064A\\u0629 \\u062A\\u064F\\u0631\\u0633\\u0644 \\u0644\\u0646\\u0641\\u0633\\u0643 \\u0644\\u0644\\u062A\\u062C\\u0631\\u0628\\u0629.\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:u,children:\"\\u0625\\u063A\\u0644\\u0627\\u0642\"})]})}function bp({user:i,close:f}){let[y,b]=(0,Te.useState)(\"\"),u=async C=>{try{await Ge(\"/api/wallet/charge\",i,{amount:C}),b(`\\u062A\\u0645 \\u0634\\u062D\\u0646 ${C.toLocaleString(\"en\")} (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A)`)}catch{b(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return(0,d.jsxs)(\"div\",{className:\"sheet dark\",role:\"dialog\",\"aria-label\":\"\\u0634\\u062D\\u0646\",children:[(0,d.jsx)(\"div\",{className:\"grab\"}),(0,d.jsx)(\"h2\",{children:\"\\u0634\\u062D\\u0646 \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626 (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A: \\u0628\\u0644\\u0627 \\u0645\\u0627\\u0644 \\u062D\\u0642\\u064A\\u0642\\u064A)\"}),(0,d.jsx)(\"div\",{className:\"grid3\",children:Uo.map(C=>(0,d.jsxs)(\"button\",{className:\"tile\",onClick:()=>u(C),children:[(0,d.jsx)(\"span\",{children:(0,d.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"})}),(0,d.jsx)(\"b\",{children:C.toLocaleString(\"en\")})]},C))}),y&&(0,d.jsx)(\"p\",{role:\"status\",children:y}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:f,children:\"\\u0631\\u062C\\u0648\\u0639\"})]})}function yp({lobby:i,user:f,canMod:y,nameOf:b,send:u}){let C=i.size===2?[0,2]:[0,1,2,3],m=i.seats.findIndex(w=>w===f.id);return(0,d.jsxs)(\"section\",{className:\"gpanel\",\"aria-label\":\"\\u062A\\u062C\\u0647\\u064A\\u0632 \\u0644\\u0648\\u062F\\u0648\",children:[(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"h2\",{className:\"grow\",children:\"\\u0644\\u0648\\u062F\\u0648\"}),y&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>u({t:\"lobby-open\",size:i.size===2?4:2}),children:i.size===2?\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 4 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\":\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>u({t:\"lobby-close\"}),children:\"\\u0625\\u0644\\u063A\\u0627\\u0621\"})]})]}),(0,d.jsx)(\"div\",{className:\"stage\",children:C.map(w=>{let k=i.seats[w];return(0,d.jsxs)(\"button\",{className:\"seat\",disabled:!!k&&k!==f.id,onClick:()=>k===f.id?u({t:\"stand\"}):!k&&u({t:\"sit\",seat:w}),children:[(0,d.jsx)(\"span\",{className:`avatar ${k?\"\":\"empty\"}`,style:{borderColor:bt[w]},children:k?b(k)[0]:\"+\"}),(0,d.jsx)(\"span\",{children:Ss[w]}),(0,d.jsx)(\"span\",{className:\"muted\",children:k?b(k):\"\\u0627\\u062C\\u0644\\u0633\"})]},w)})}),y&&(0,d.jsx)(\"button\",{className:\"startbtn\",disabled:C.some(w=>!i.seats[w]),onClick:()=>u({t:\"start\"}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0644\\u0639\\u0628\"}),!y&&(0,d.jsxs)(\"p\",{className:\"muted\",children:[\"\\u064A\\u0646\\u062A\\u0638\\u0631 \\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0623\\u0648 \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641 \\u0628\\u062F\\u0621 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629\",m>=0?\" \\u2014 \\u0623\\u0646\\u062A \\u062C\\u0627\\u0644\\u0633.\":\".\"]})]})}function vp({state:i,user:f,canMod:y,nameOf:b,send:u}){let{game:C}=i,m=C.engine,w=C.players[m.turn]===f.id;return(0,d.jsxs)(\"section\",{className:\"gpanel\",\"aria-label\":\"\\u0644\\u0639\\u0628\\u0629 \\u0644\\u0648\\u062F\\u0648\",children:[(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"h2\",{className:\"grow\",children:m.winner!==null?`\\u0641\\u0627\\u0632 ${b(C.players[m.winner])}`:`\\u062F\\u0648\\u0631 ${b(C.players[m.turn])} (${Ss[m.turn]})`}),y&&(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>u({t:\"end-game\"}),children:\"\\u0625\\u0646\\u0647\\u0627\\u0621\"})]}),(0,d.jsx)(lp,{game:C,me:f.id,onMove:k=>u({t:\"move\",pawn:k})}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"div\",{className:\"dice\",\"aria-label\":\"\\u0627\\u0644\\u0646\\u0631\\u062F\",children:m.dice??C.last??\"\\xB7\"}),(0,d.jsx)(\"button\",{className:\"btn primary\",disabled:!w||m.phase!==\"roll\",onClick:()=>u({t:\"roll\"}),children:\"\\u0627\\u0631\\u0645\\u0650 \\u0627\\u0644\\u0646\\u0631\\u062F\"}),(0,d.jsx)(\"span\",{className:\"muted\",children:w&&m.phase===\"move\"?\"\\u0627\\u062E\\u062A\\u0631 \\u0642\\u0637\\u0639\\u0629 \\u0644\\u0644\\u062A\\u062D\\u0631\\u064A\\u0643\":w&&m.phase===\"roll\"?\"\\u062F\\u0648\\u0631\\u0643\":\"\"})]})]})}var zs=Fn(qr(),1);function xp(){let[i,f]=(0,ys.useState)(vs),[y,b]=(0,ys.useState)(()=>{try{let w=new URLSearchParams(location.search).get(\"room\");return w&&/^\\d{1,8}$/.test(w)?w:null}catch{return null}}),[u,C]=(0,ys.useState)(\"\"),m=w=>{C(w),setTimeout(()=>C(\"\"),3500)};return i.name?y?(0,zs.jsx)(mp,{id:y,user:i,onExit:()=>{try{history.replaceState(null,\"\",\"/\")}catch{}b(null)},onJump:b,say:m,toast:u}):(0,zs.jsx)(Fm,{user:i,setUser:f,onOpen:b,say:m,toast:u}):(0,zs.jsx)(Nm,{onDone:f})}var kp=Fn(qr(),1);(0,vm.createRoot)(document.getElementById(\"root\")).render((0,kp.jsx)(xp,{}))})();/*! Bundled license information:\n\nscheduler/cjs/scheduler.production.js:\n  (**\n   * @license React\n   * scheduler.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react.production.js:\n  (**\n   * @license React\n   * react.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom.production.js:\n  (**\n   * @license React\n   * react-dom.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom-client.production.js:\n  (**\n   * @license React\n   * react-dom-client.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react-jsx-runtime.production.js:\n  (**\n   * @license React\n   * react-jsx-runtime.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n*/\n", "/app.css": ":root{--color-bg: #0b0a1f;--color-bg-glow: #2a1b6b;--color-surface: #17153a;--color-surface-raised: #221f52;--color-border: #38347f;--color-border-input: #8f8bdc;--color-text: #f6f5ff;--color-text-muted: #b9b6e6;--color-accent: #12a89a;--color-accent-2: #5fd9c4;--color-on-accent: #ffffff;--color-danger: #ff8fa3;--color-on-danger: #2d0712;--color-success: #5ee6a8;--color-warning: #ffc145;--color-board: #120f33;--color-board-lane: #27235f;--color-player-red: #ff5d73;--color-player-green: #36e0a0;--color-player-yellow: #ffd23f;--color-player-blue: #5b8cff;--gradient-app: radial-gradient(120% 60% at 50% -10%, var(--color-bg-glow) 0%, var(--color-bg) 70%);--gradient-accent: linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%);--gradient-hero: linear-gradient(135deg, #3b2bb0 0%, #7a2fd0 55%, #d1479b 100%);--font-sans: \"IBM Plex Sans Arabic\", \"Tajawal\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif;--font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;--text-xs-size: 12px;--text-xs-line: 18px;--text-xs-weight: 500;--text-sm-size: 14px;--text-sm-line: 22px;--text-sm-weight: 400;--text-base-size: 16px;--text-base-line: 26px;--text-base-weight: 400;--text-lg-size: 20px;--text-lg-line: 30px;--text-lg-weight: 700;--text-xl-size: 28px;--text-xl-line: 38px;--text-xl-weight: 800;--text-display-size: 40px;--text-display-line: 52px;--text-display-weight: 800;--space-0: 0px;--space-1: 4px;--space-2: 8px;--space-3: 12px;--space-4: 16px;--space-5: 24px;--space-6: 32px;--space-7: 48px;--space-8: 64px;--radius-sm: 10px;--radius-md: 16px;--radius-lg: 24px;--radius-xl: 32px;--radius-pill: 999px;--shadow-card: 0 1px 0 rgba(255,255,255,.06) inset, 0 8px 24px rgba(4,3,20,.45);--shadow-pop: 0 20px 48px rgba(4,3,20,.6);--shadow-glow: 0 8px 28px rgba(255,122,89,.35);--motion-fast: .12s;--motion-base: .22s;--motion-ease: cubic-bezier(.2,.8,.2,1);--motion-pawn-step: .18s;--layout-max-width: 480px;--layout-header: 64px;--layout-tab-bar: 72px;--layout-tap-min: 44px;--layout-safe-bottom: env(safe-area-inset-bottom)}html{direction:rtl}body{background:var(--color-bg) var(--gradient-app) no-repeat;color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-base-size);line-height:var(--text-base-line)}:focus-visible{outline:2px solid var(--color-accent);outline-offset:2px}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:var(--gradient-app);color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-sm-size);line-height:var(--text-sm-line)}button,input{font:inherit;color:inherit}.app{max-width:480px;margin:0 auto;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-4);min-height:100vh}h1,h2,h3{margin:0}h1{font-size:var(--text-xl-size);line-height:var(--text-xl-line);font-weight:800}h2{font-size:var(--text-lg-size);font-weight:700}.card{background:#221f529e;border:1px solid rgba(143,139,220,.22);border-radius:var(--radius-lg);padding:var(--space-4);box-shadow:var(--shadow-card)}.btn{min-height:44px;padding:0 var(--space-4);border-radius:var(--radius-pill);border:1px solid rgba(255,255,255,.14);background:#ffffff1a;cursor:pointer;font-weight:600}.btn.primary{background:var(--gradient-accent);color:var(--color-on-accent);border:0;font-weight:700}.btn.danger{color:var(--color-danger)}.btn:disabled{opacity:.5;cursor:not-allowed}.btn:focus-visible,input:focus-visible,[role=button]:focus-visible{outline:3px solid var(--color-accent-2);outline-offset:2px}input{min-height:44px;width:100%;padding:0 var(--space-4);border-radius:var(--radius-md);border:1px solid var(--color-border-input);background:var(--color-surface)}.row{display:flex;align-items:center;gap:var(--space-3)}.grow{flex-grow:1;min-width:0}.muted{color:var(--color-text-muted);font-size:var(--text-xs-size)}.pill{font-size:11px;font-weight:700;padding:1px 8px;border-radius:var(--radius-pill);background:#ffc1452e;color:var(--color-warning)}.pill.mod{background:#5b8cff33;color:#8fb0ff}.toast{position:fixed;bottom:16px;inset-inline:16px;max-width:448px;margin:auto;background:var(--color-danger);color:var(--color-on-danger);border-radius:var(--radius-md);padding:12px 16px;font-weight:600}.stage{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--space-3);text-align:center}.seat{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:84px;font-size:12px;background:none;border:0;cursor:pointer}.avatar{width:52px;height:52px;border-radius:50%;background:var(--color-surface-raised);border:2px solid var(--color-border);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px}.avatar.speaking{border-color:var(--color-success);box-shadow:0 0 0 3px #5ee6a84d}.avatar.empty{border-style:dashed;color:var(--color-text-muted)}.chat{max-height:180px;overflow:auto;display:flex;flex-direction:column;gap:6px}.board{width:100%;height:auto;display:block;border-radius:var(--radius-lg)}.pulse{animation:pulse 1s ease-in-out infinite}@keyframes pulse{50%{r:.62;opacity:.4}}@media(prefers-reduced-motion:reduce){.pulse{animation:none}}.dice{width:64px;height:64px;border-radius:var(--radius-md);background:#fff;color:#111;font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center}.skeleton{height:64px;border-radius:var(--radius-lg);background:linear-gradient(90deg,#ffffff0d,#ffffff1f,#ffffff0d)}.tabbar{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);background:#17153aeb;backdrop-filter:blur(12px);border-top:1px solid rgba(143,139,220,.25);padding:6px 4px calc(6px + env(safe-area-inset-bottom));z-index:5}.tab{background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:52px;color:var(--color-text-muted);font-size:11px;cursor:pointer;border-radius:12px}.tab.on{color:var(--color-warning);font-weight:700}.tab:focus-visible{outline:3px solid var(--color-accent-2)}.btn.big{min-height:52px;font-size:16px}.rail{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}.trend{flex:0 0 150px;text-align:start;display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:20px;background:#221f529e;border:1px solid rgba(143,139,220,.22);cursor:pointer}.trend.first{background:linear-gradient(160deg,#3b2bb0,#7a2fd0)}.trend .pill{align-self:flex-start}.roomicon{width:48px;height:48px;border-radius:16px;background:linear-gradient(160deg,#ff5d73,#ff9a5a);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;flex-shrink:0;color:#fff}.roomcard.top{border-color:#ffc14580}.menuitem{cursor:pointer;min-height:56px;width:100%;text-align:start}.seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#ffffff0f;padding:4px;border-radius:999px}.seg button{min-height:40px;border:0;border-radius:999px;background:none;cursor:pointer;font-weight:600}.seg button.on{background:var(--gradient-accent);color:var(--color-on-accent)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.seg4{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#ffffff0f;padding:4px;border-radius:999px}.seg4 button{min-height:40px;border:0;border-radius:999px;background:none;cursor:pointer;font-weight:600}.seg4 button.on{background:var(--gradient-accent);color:var(--color-on-accent)}.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tile{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px;border-radius:20px;background:#221f529e;border:1px solid rgba(143,139,220,.22);cursor:pointer;text-align:center;min-height:96px;justify-content:center}.tile .roomicon{width:44px;height:44px}.tile.game{min-height:120px}.menuitem.gold{border-color:#ffc14580;background:#ffc14514}.roomscreen{max-width:480px;margin:0 auto;min-height:100vh;display:flex;flex-direction:column;gap:10px;padding:10px 0 84px;position:relative;overflow-x:hidden}.rtop{display:flex;align-items:center;gap:8px;padding:0 12px}.rbtn{min-width:44px;min-height:44px;border-radius:14px;border:0;background:#ffffff24;font-size:20px;cursor:pointer;color:#fff}.rbtn.on{background:#5ee6a84d}.rinfo{display:flex;flex-direction:column;align-items:flex-start;background:#ffffff1f;border:0;border-radius:16px;padding:6px 12px;cursor:pointer;color:#fff;text-align:start}.chips{display:flex;gap:6px;padding:0 12px;flex-wrap:wrap}.chip{background:#0000004d;border-radius:999px;padding:4px 10px;font-size:12px;font-weight:600}.chip.gold{background:#ffc14540;color:var(--color-warning)}.seats{padding:0 8px;display:grid;gap:8px}.hostseat{display:flex;justify-content:center}.seatgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px 4px}.seat2{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:0;color:#fff;cursor:pointer;min-height:92px;font-size:12px}.sname{display:flex;align-items:center;gap:4px;max-width:84px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.hrt{font-size:11px;background:#0000004d;border-radius:999px;padding:0 8px}.seatbtn{background:#ffffff1f;font-size:22px}.seatbtn.lockd{opacity:.7}.lvb{font-size:10px;font-weight:800;background:#5b8cff;color:#fff;border-radius:999px;padding:0 6px}.rchat{margin:0 12px;display:flex;flex-direction:column;gap:6px;max-height:210px;overflow:auto;flex-grow:1}.msg{background:#00000059;border-radius:14px;padding:6px 10px;width:fit-content;max-width:92%}.msg.sys{background:#ffffff24}.rbar{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;display:flex;align-items:center;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));z-index:6}.rbar input{border-radius:999px;background:#ffffff29;border:0}.gbtn{width:48px;height:48px;border-radius:50%;border:0;font-size:22px;background:linear-gradient(135deg,#7a2fd0,#ff5d73,#ffc145);cursor:pointer}.scrim{position:fixed;inset:0;background:#00000080;z-index:8}.sheet{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;background:#f7f2fb;color:#2a1b3d;border-radius:28px 28px 0 0;padding:12px 16px 20px;display:grid;gap:10px;z-index:9;max-height:82vh;overflow:auto}.sheet.dark{background:#17153a;color:var(--color-text)}.sheet .muted{color:#7a6b8f}.sheet.dark .muted{color:var(--color-text-muted)}.sheet input,.sheet select{background:#fff;color:#2a1b3d;border:1px solid #cdbfe0}.sheet.dark input,.sheet.dark select{background:var(--color-surface);color:var(--color-text)}.sheet .btn{border:1px solid #cdbfe0;background:#fff;color:#2a1b3d}.sheet .btn.primary{background:var(--gradient-accent);color:var(--color-on-accent);border:0}.sheet.dark .btn{background:#ffffff1a;color:#fff;border-color:#ffffff24}.sheet .tile{background:#fff;border-color:#e3d8f0;color:#2a1b3d}.sheet.dark .tile{background:#ffffff0f;color:#fff}.sheet .card{background:#fff;border-color:#e3d8f0;box-shadow:none}.grab{width:40px;height:4px;border-radius:99px;background:#bba9d1;justify-self:center}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bgs{display:flex;gap:8px}.bgp{width:44px;height:44px;border-radius:12px;border:2px solid transparent;cursor:pointer}.bgp.on{border-color:#ffc145}.rcp{display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:1px solid transparent;border-radius:14px;padding:4px 8px;color:inherit;cursor:pointer;flex:0 0 auto;font-size:11px}.rcp.on{border-color:var(--color-warning);background:#ffc14526}.ggrid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.gi{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px;border-radius:14px;border:1px solid transparent;background:#ffffff0d;cursor:pointer;color:inherit;font-size:12px}.gi.on{border-color:var(--color-warning);background:#ffc1451f}.tag{position:absolute;top:2px;inset-inline-start:2px;font-size:9px;background:#7a2fd0;color:#fff;border-radius:6px;padding:0 4px;font-style:normal}.qty{min-height:44px;border-radius:12px;padding:0 8px;width:70px}.modal{position:fixed;inset:0;display:grid;place-items:center;background:#0000008c;z-index:12;padding:24px}.fxline{position:absolute;top:150px;inset-inline:12px;display:grid;gap:4px;pointer-events:none;z-index:7}.fxrow{background:#00000073;border-radius:999px;padding:4px 12px;width:fit-content;animation:slide .4s ease-out}@keyframes slide{0%{transform:translate(40px);opacity:0}}.fxsm{position:absolute;bottom:90px;inset-inline-start:50%;font-size:40px;pointer-events:none;z-index:7;animation:floatup 2.2s ease-out forwards}@keyframes floatup{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}to{transform:translateY(-320px) scale(1.2);opacity:0}}.fxbig{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;z-index:7;text-align:center}.fxbig span{font-size:120px;animation:pop 4s ease-out forwards;filter:drop-shadow(0 0 30px rgba(255,193,69,.8))}.fxbig.t3{background:radial-gradient(circle,rgba(255,193,69,.25),transparent 70%);animation:shake 7s ease-out forwards}.fxbig.t3 span{font-size:260px;animation:rise 7s ease-out forwards}.fxbig small{position:absolute;bottom:30%;font-size:28px;font-weight:800;color:#ffd23f;text-shadow:0 2px 12px #000}@keyframes pop{0%{transform:scale(.2);opacity:0}20%{transform:scale(1.2);opacity:1}80%{opacity:1}to{transform:scale(1);opacity:0}}@keyframes rise{0%{transform:translateY(60vh) scale(.3);opacity:0}25%{transform:translateY(0) scale(1.1);opacity:1}85%{opacity:1}to{transform:translateY(-10vh) scale(1.3);opacity:0}}@keyframes shake{0%,30%{transform:translate(0)}35%{transform:translate(-6px)}40%{transform:translate(6px)}45%{transform:translate(-4px)}50%,to{transform:none}}.bigbar{position:fixed;top:0;inset-inline:0;max-width:480px;margin:0 auto;z-index:20;border:0;background:linear-gradient(90deg,#7a2fd0,#ff5d73,#ffc145);color:#fff;font-weight:700;padding:8px 12px;cursor:pointer;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;animation:slide .4s}@media(prefers-reduced-motion:reduce){.fxsm,.fxbig span,.fxbig.t3,.spk{animation:none}}.bar{height:10px;border-radius:99px;background:#ffffff1f;overflow:hidden}.bar>i{display:block;height:100%;background:var(--gradient-accent)}.rankcard{border-radius:20px;padding:16px;border:1px solid rgba(255,255,255,.2);display:grid;gap:8px}.roomscreen{background-size:cover}.rtop{padding:6px 12px 0}.rinfo{background:linear-gradient(135deg,#ffffff38,#ffffff14);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:8px 14px;box-shadow:0 4px 18px #00000040}.rinfo b{font-size:16px}.rbtn{background:#ffffff29;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2);border-radius:50%;width:44px;height:44px;display:grid;place-items:center;padding:0}.rbtn svg{width:22px;height:22px}.chip{background:#00000059;backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.12)}.seats{gap:14px;padding:6px 10px}.seat2{gap:4px}.seat2 .avatar,.seat2 .seatbtn{box-shadow:0 6px 18px #00000059}.seatbtn{position:relative;background:radial-gradient(circle at 35% 30%,#ffffff59,#ffffff14 70%);border:1.5px solid rgba(255,255,255,.35)!important;border-style:solid!important;color:#fff;font-size:26px;font-weight:300;backdrop-filter:blur(6px)}.seatbtn.lockd{background:radial-gradient(circle at 35% 30%,#ffffff2e,#00000040 70%)}.sname{font-weight:600;text-shadow:0 1px 4px rgba(0,0,0,.6);font-size:12.5px}.hrt{background:#0006;border:1px solid rgba(255,255,255,.1);color:#ffd0e1}.hostseat .avatar{box-shadow:0 0 0 4px #ffc14540,0 10px 28px #0006}.msg{background:#0a082873;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:8px 12px}.msg.sys{background:linear-gradient(135deg,#fff3,#ffffff14)}.rbar{background:linear-gradient(0deg,rgba(8,6,30,.65),transparent)}.rbar input{background:#fff3;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2);color:#fff}.rbar input::placeholder{color:#ffffffb3}.gbtn{width:52px;height:52px;box-shadow:0 4px 18px #ff5d738c;display:grid;place-items:center;padding:0}.gbtn svg{width:26px;height:26px}.avatar{background:linear-gradient(145deg,#4b3fb5,#2a2370);color:#fff;border:2px solid rgba(255,255,255,.25)}.frame .avatar{border-width:0}.listeners{margin:0 12px;padding:8px 10px;border-radius:18px;background:#0a082866;backdrop-filter:blur(8px);display:grid;gap:4px}.lrow{display:flex;gap:10px;overflow-x:auto}.frame{position:relative;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;flex-shrink:0}.frame .avatar{border:0;background:#6a5aa8;color:#fff}.frsvg{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none;overflow:visible}.frame.sp .avatar{box-shadow:0 0 0 3px #5ee6a8b3}.spk{animation:tw 1.6s ease-in-out infinite}@keyframes tw{50%{opacity:.25}}.lobby{--color-text:#16332f;--color-text-muted:#6b8a85;--color-surface:#fff;--color-border-input:#c7e3de;--color-warning:#b8860b;background:#f1faf8;color:#16332f;min-height:100vh;max-width:480px;margin:0 auto;position:relative}.lhead{background:linear-gradient(160deg,#0c8f86,#12a89a 60%,#37c4b0);color:#fff;padding:14px 16px 46px;border-radius:0 0 28px 28px}.lhead h1{color:#fff;font-size:20px}.lhead .muted{color:#d9c6ef}.lbody{padding:16px 14px 100px;margin-top:0;display:flex;flex-direction:column;gap:14px}.lobby .card{background:#fff;border:0;box-shadow:0 3px 14px #46146e1a;color:#16332f}.lobby .btn{background:#ddf3ef;border:0;color:#0c6e66}.lobby .btn.primary{background:linear-gradient(90deg,#12a89a,#0c8f86);color:#fff}.lobby .btn.danger{color:#c62847}.lobby input{background:#fff;color:#16332f}.lobby .pill{background:#d9f5f0;color:#0c8f86}.lobby .pill.mod{background:#e4ecff;color:#3c5fc7}.lobby .tile{background:#fff;border:0;box-shadow:0 3px 12px #46146e1a;color:#16332f}.lobby .seg4,.lobby .seg{background:#ffffff29}.lobby .seg4 button,.lobby .seg button{color:#e9d9fb}.lobby .seg4 button.on,.lobby .seg button.on{background:#fff;color:#0c8f86}.lobby .bar{background:#d3ece7}.lobby h2{color:#16332f;font-size:16px}.lobby .menuitem.gold{background:#fff6dc}.lobby .skeleton{background:#dcefeb}.ltabs{display:flex;gap:6px;margin-top:10px}.ltabs button{flex:1;min-height:40px;border:0;border-radius:999px;background:#ffffff24;color:#f1defc;font-weight:700;cursor:pointer}.ltabs button.on{background:#fff;color:#0c8f86}.lobby .tabbar{background:linear-gradient(180deg,#12a89a,#fff);border-top:0;border-radius:22px 22px 0 0}.lobby .tab.on{color:#fff;text-shadow:0 0 12px #12a89a}.lobby .tab.on svg{filter:drop-shadow(0 0 6px #12a89a)}.wchip{display:inline-flex;align-items:center;gap:6px;background:#ffffff29;border-radius:999px;padding:5px 12px;font-weight:800;color:#fff;border:0;cursor:pointer}.gcard{position:relative;border:0;border-radius:18px;min-height:120px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;font-weight:800;overflow:hidden;box-shadow:0 4px 14px #0000002e}.gcard .em{font-size:40px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.3))}.gcard.off{filter:saturate(.45) brightness(.95);cursor:default}.gcard .soon{position:absolute;top:6px;inset-inline-start:6px;background:#00000059;border-radius:999px;font-size:10px;padding:1px 8px}.rrow{display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:10px 12px;box-shadow:0 3px 12px #46146e1a;width:100%;border:0;text-align:start;cursor:pointer;color:#16332f}.rrow .ico{width:54px;height:54px;border-radius:16px;background:linear-gradient(160deg,#ffb454,#12a89a);color:#fff;font-weight:800;font-size:22px;display:flex;align-items:center;justify-content:center;flex-shrink:0}.rrow.mine{background:linear-gradient(90deg,#fff,#fbeaff);outline:2px solid #9fe0d6}.hero{display:flex;align-items:center;gap:14px}.hero b{color:#fff}.idrow{display:inline-flex;align-items:center;gap:6px;background:#ffffff29;border-radius:999px;padding:2px 10px;font-size:12px;color:#fff;border:0;cursor:pointer}.lvbar{height:8px;border-radius:999px;background:#ffffff40;overflow:hidden}.lvbar i{display:block;height:100%;background:linear-gradient(90deg,#ffd54a,#ff7ad9)}.stat3{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;background:#fff;border-radius:18px;padding:12px;box-shadow:0 3px 14px #46146e1a}.stat3 b{display:block;font-size:20px}.mi{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:0 14px;min-height:56px;width:100%;border:0;cursor:pointer;color:#16332f;text-align:start;box-shadow:0 2px 10px #46146e14}.mi .mic{width:34px;height:34px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;background:#d9f5f0}.wj{background:linear-gradient(170deg,#2a1450,#14082e);color:#fff;border-radius:22px;padding:16px;display:flex;flex-direction:column;gap:12px}.wjtabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}.wjtabs button{flex:0 0 auto;padding:6px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:none;color:#cdb8ee;font-weight:700;cursor:pointer}.wjtabs button.on{background:var(--rc,#ffd54a);color:#2a1450;border-color:transparent}.pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.pv{position:relative;background:#ffffff14;border-radius:16px;padding:12px 6px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;min-height:104px}.pv .pi{font-size:30px}.pv.lock{opacity:.5}.pv.lock:after{content:\"\\1f512\";position:absolute;top:6px;inset-inline-end:8px;font-size:12px}.pv small{color:#cdb8ee;font-size:10px}.pv .live{font-size:10px;background:#2fd08a;color:#052;border-radius:999px;padding:0 8px;font-weight:700}.pv .soonb{font-size:10px;background:#5b8cff55;border-radius:999px;padding:0 8px}.msg.join{color:#ffe08a;opacity:.95}.msg.join.r0{color:#dfe6f5}.msg.join.r1{color:#ffb37a}.msg.join.r2{color:#6dffc2}.msg.join.r3{color:#8fb0ff}.msg.join.r4{color:#ffd54a;font-weight:800}.msg.join.r5{background:linear-gradient(90deg,#ff7ad9,#ffd54a);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}.nm0{color:#dfe6f5}.nm1{color:#ffb37a}.nm2{color:#6dffc2}.nm3{color:#8fb0ff}.nm4{color:#ffd54a}.nm5{color:#ff9be8}.cb4{border:1px solid #ffd54a;border-radius:12px;padding:2px 8px}.cb5{border:1px solid #ff9be8;border-radius:12px;padding:2px 8px;box-shadow:0 0 8px #ff7ad988}.frpick{display:flex;gap:10px;overflow-x:auto;padding:6px 2px}.frpick button{flex:0 0 auto;border:2px solid transparent;border-radius:16px;background:#e9f7f4;padding:8px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:#16332f}.frpick button.on{border-color:#12a89a}.frpick button:disabled{opacity:.4}.lobby .toast{bottom:84px}.roomscreen{gap:6px;padding-top:8px}.rtop{gap:8px;padding:4px 10px 0}.cbtn{width:36px;height:36px;border-radius:50%;border:0;background:#ffffff29;color:#fff;display:grid;place-items:center;padding:0;cursor:pointer;flex-shrink:0}.cbtn svg{width:19px;height:19px}.cbtn.on{background:#2fd08a}.rinfo{flex-direction:row!important;align-items:center!important;gap:8px;padding:4px 8px 4px 6px!important;border-radius:12px!important;background:#0a082861!important;border:0!important;min-height:44px}.rimg{width:36px;height:36px;border-radius:9px;overflow:hidden;background:linear-gradient(160deg,#ffb454,#12a89a);display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0;color:#fff}.rimg img{width:100%;height:100%;object-fit:cover}.rimg.big{width:64px;height:64px;border-radius:14px;font-size:24px}.rtxt{display:flex;flex-direction:column;align-items:flex-start;min-width:0;flex-grow:1}.rtxt b{font-size:14px;max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rtxt small{font-size:10px;opacity:.75}.rhome{width:22px;height:22px;opacity:.9}.rhome svg{width:22px;height:22px}.chips2{display:flex;align-items:center;gap:14px;padding:0 14px;font-size:12px;font-weight:700;color:#f3eaff;text-shadow:0 1px 3px rgba(0,0,0,.6)}.chips2 span{display:inline-flex;align-items:center;gap:4px}.chips2 svg{width:14px;height:14px}.chips2 .gold{color:#ffd54a}.seats{gap:10px;padding:2px 8px}.seatgrid{gap:10px 2px}.seat2{min-height:78px;font-size:11px;gap:2px}.sname{font-size:11px;max-width:76px}.hrt{font-size:10px;background:none;border:0;color:#ff9bc0;padding:0}.seatbtn{font-size:20px}.seatbtn svg{width:22px;height:22px}.hostseat .avatar{box-shadow:0 0 0 2px #ffffff40}.rchat{gap:4px;max-height:none;flex:1 1 auto;min-height:120px;justify-content:flex-end;font-size:12.5px;margin-bottom:64px}.msg{font-size:12.5px;padding:5px 10px;border-radius:12px;background:#0a082861;border:0;backdrop-filter:blur(4px)}.rbar{gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:linear-gradient(0deg,rgba(8,6,30,.7),transparent)}.gbtn{width:40px;height:40px;box-shadow:0 2px 10px #ff5d7380}.gbtn svg{width:20px;height:20px}.rbar input{min-height:38px;font-size:13px;border-radius:999px}.sheet h2{font-size:16px}.sheet .lnk{background:none;border:0;color:#0c8f86;font-weight:700;display:inline-flex;gap:4px;align-items:center;cursor:pointer}.sheet .lnk svg{width:16px;height:16px}.sheet .btn.soft{background:#d9f5f0;color:#0c8f86;border:0;min-height:38px}.stafr{overflow-x:auto;gap:12px}.staff{background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;color:inherit;flex:0 0 auto;min-width:60px}.staff small{font-size:10px;max-width:60px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.staff i{font-style:normal;font-size:9px;border-radius:999px;padding:0 7px;color:#fff}.staff i.own{background:#12a89a}.staff i.mod{background:#2fa66b}.srow{display:flex;align-items:center;background:#fff;border:1px solid #e3d8f0;border-radius:12px;min-height:46px;padding:0 12px;cursor:pointer;color:inherit}.sgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 6px}.sc{display:flex;flex-direction:column;align-items:center;gap:4px}.sc small{font-size:10px;color:#cfc6ea;max-width:70px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mini{width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:none;color:#fff;display:grid;place-items:center;padding:0;cursor:pointer}.mini svg{width:15px;height:15px}.mini.on{background:#ffd54a;color:#3a2600;border-color:#ffd54a}.mini:disabled{opacity:.3}.seatbtn{background:#ffffff0f!important;border:2px solid rgba(255,255,255,.75)!important;box-shadow:none!important;backdrop-filter:none!important}.seatbtn.lockd{opacity:.85}.seatbtn svg{width:24px;height:24px}.cbtn.off{background:#ff505059}.gpanel{margin:0 10px;border-radius:26px;padding:12px 14px 16px;display:grid;gap:12px;color:#fff;background:linear-gradient(180deg,#143c82d9,#0a235ae0);border:3px solid #3a8bff;box-shadow:0 0 0 2px #3a8bff59 inset,0 10px 30px #0006}.gpanel h2{font-size:16px;color:#fff}.gpanel .btn{background:#ffffff24;color:#fff;border:0;min-height:36px}.gpanel .stage{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.gpanel .seat{background:none;border:0;color:#fff;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;font-size:12px}.gpanel .avatar.empty{background:radial-gradient(circle at 35% 30%,#5b61d6,#2f3490);color:#cfd4ff;font-size:30px;width:62px;height:62px;border:2px solid #7c84ff}.gpanel .muted{color:#b9c8ee}.startbtn{min-height:46px;border:0;border-radius:999px;font-weight:800;font-size:17px;color:#3a2200;background:linear-gradient(180deg,#ffd23f,#f59a00);box-shadow:0 4px 12px #f59a0073;cursor:pointer}.startbtn:disabled{background:linear-gradient(180deg,#c8d6f0,#9fb2d6);color:#eef3ff;box-shadow:none}.vrow{display:flex;justify-content:space-between;align-items:center;padding:0 12px;gap:4px}.vs{background:none;border:0;padding:0;cursor:pointer;color:#fff;flex:1;display:grid;place-items:center}.vs0{width:36px;height:36px;border-radius:50%;border:1.5px solid rgba(255,255,255,.8);display:grid;place-items:center;background:#ffffff0d}.vs0 svg{width:16px;height:16px}.lobby{background:#f1faf8}body:has(.lobby){background:#f1faf8}.lhead.hdr{background:linear-gradient(180deg,#0e9a8e,#2bbfae 70%,#4fd1bf);border-radius:0;padding:18px 16px 26px}.htop{display:flex;align-items:center;justify-content:space-between;gap:6px}.htabs{display:flex;gap:18px;align-items:baseline;flex-shrink:0}.htabs button{background:none;border:0;color:#ffffff73;font-size:19px;font-weight:700;cursor:pointer;padding:4px 0;font-family:inherit}.htabs button.on{color:#fff;font-size:24px;font-weight:800}.hico{display:flex;gap:14px;align-items:center;color:#fff}.hico button{background:none;border:0;color:#fff;cursor:pointer;padding:0;display:grid;place-items:center}.sheetbody{background:#f1faf8;border-radius:28px 28px 0 0;margin-top:-18px;padding:16px 14px 110px;display:flex;flex-direction:column;gap:14px;position:relative;min-height:70vh}.sheetbody h3{margin:6px 2px 0;font-size:18px;color:#16332f}.sheetbody input{background:#fff}.banner{display:flex;align-items:center;gap:10px;border:0;border-radius:18px;min-height:74px;padding:10px 16px;cursor:pointer;text-align:start;font-family:inherit;width:100%}.banner b{display:block;font-size:19px}.banner small{display:block;opacity:.7;margin-top:4px}.pinkb{background:#e7f6f2;color:#0c6e66}.blueb{background:linear-gradient(90deg,#cdeff7,#e2f6fb);color:#0b6f86;box-shadow:0 3px #9fd8e6}.goldb{background:linear-gradient(90deg,#ffe7a3,#fbcf6d);color:#6a3d00;box-shadow:0 3px #e3b04f}.bpill{background:#fff;color:#0c8f86;font-weight:800;border-radius:999px;padding:10px 16px}.trio{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.trio-i{border:0;border-radius:16px;min-height:62px;font-weight:800;font-size:15px;cursor:pointer;font-family:inherit}.tp{background:linear-gradient(135deg,#ffe7a3,#fbd36d);color:#7a4a00;box-shadow:0 3px #e3b04f}.tg{background:linear-gradient(135deg,#ffd9c7,#ffc3a6);color:#8a3b17;box-shadow:0 3px #f0a98a}.to{background:linear-gradient(135deg,#bfeaff,#9ad8f8);color:#145f84;box-shadow:0 3px #7cc4ea}.utabs{display:flex;justify-content:space-around;border-bottom:1px solid #cfe7e2}.utabs button{background:none;border:0;padding:12px 8px;font-size:17px;font-weight:700;color:#7fb0a9;cursor:pointer;font-family:inherit;position:relative}.utabs button.on{color:#16332f}.utabs button.on:after{content:\"\";position:absolute;bottom:-1px;left:25%;right:25%;height:4px;border-radius:4px;background:#12a89a}.brow{position:relative;display:flex;align-items:center;gap:14px;width:100%;background:#fff;border:0;border-radius:16px;padding:12px;text-align:start;cursor:pointer;color:#16332f;font-family:inherit;min-height:112px}.brow.mine{outline:2px solid #9fe0d6}.bt{font-size:17px}.brow .muted{color:#7d9c97}.cnt{display:inline-flex;align-items:center;gap:6px;background:#e2f4f0;color:#0c6e66;border-radius:999px;padding:3px 12px;font-weight:700;width:fit-content}.corner{position:absolute;top:0;inset-inline-start:0;background:#dcefeb;color:#0c6e66;font-size:11px;font-weight:800;padding:3px 12px;border-radius:16px 0 14px}.rimg2{position:relative;width:92px;height:92px;border-radius:14px;overflow:hidden;background:linear-gradient(160deg,#ffb454,#12a89a);display:grid;place-items:center;flex-shrink:0;color:#fff;font-size:34px;font-weight:800}.rimg2 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.rimg2 b{position:relative;z-index:0}.rimg2 img+b{opacity:0}.pgrid3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;background:#fff;border-radius:18px;padding:10px}.pcard{position:relative;background:none;border:0;padding:0;text-align:center;cursor:pointer;color:#16332f;font-family:inherit;display:grid;gap:6px}.rimg2.sq{width:100%;height:auto;aspect-ratio:1/.9;border-radius:10px;font-size:30px}.pcnt{position:absolute;inset-inline-end:6px;top:calc(62% - 14px);color:#fff;font-weight:800;font-size:12px;text-shadow:0 1px 3px #000;display:inline-flex;gap:3px;align-items:center}.pcard b{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lobby .tabbar{background:#fff;border-radius:0;padding-top:6px}.lobby .tab.on{background:linear-gradient(180deg,#506eff00,#506eff59);border-radius:16px 16px 0 0;color:#fff}.lobby .tabbar{background:#fff;box-shadow:0 -4px 18px #12a89a2e;border-radius:22px 22px 0 0}.lobby .tab{color:#7fa8a2}.lobby .tab.on{background:linear-gradient(180deg,#12a89a00,#12a89a29);color:#0c8f86;text-shadow:none}.lobby .tab.on svg{filter:none}.lhead,.lhead.hdr{background:linear-gradient(160deg,#0e9a8e,#33c2b0 60%,#6fdac8)}.lhead.hdr{border-radius:0}.lobby .btn.primary{background:linear-gradient(90deg,#12a89a,#27c4a8)}.pinkb{background:#fff1cf;color:#7a4a00}.bpill{color:#0c8f86}.wchip{background:#ffffff3d}.lvbar i{background:linear-gradient(90deg,#ffd54a,#fff2b0)}.wj{background:linear-gradient(170deg,#0e5f59,#0a3f3b)}.wjtabs button,.pv small{color:#bff0e8}.pearl{display:inline-block;width:.95em;height:.95em;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff 0 18%,#f3e8ff 30%,#c9b6e8 75%,#a791d0);box-shadow:0 1px 3px #00000040;vertical-align:-.1em}.warnbar{width:100%;border:0;border-radius:14px;background:#fff1cf;color:#7a4a00;font-weight:700;padding:12px 14px;text-align:start;cursor:pointer;font-family:inherit;box-shadow:0 2px #f0cf80}.nm6,.nm7{color:#c8a8ff}.nm8,.nm9{color:#ffd54a}\n\n/* ===== login screen ===== */\nmain.app{display:flex;flex-direction:column;justify-content:center;min-height:100vh;max-width:430px;margin:0 auto;padding:24px 18px;gap:6px}\nmain.app>h1{text-align:center;font-size:34px;margin:0;background:linear-gradient(90deg,#5fe3cf,#ffe27a);-webkit-background-clip:text;background-clip:text;color:transparent}\nmain.app>h1::after{content:'العب وتحدَّ مع أصدقائك في غرف صوتية';display:block;font-size:14px;font-weight:500;margin-top:8px;-webkit-text-fill-color:#b9cbd0}\nmain.app>section.card{margin-top:22px;padding:22px 18px;border-radius:26px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(14px);box-shadow:0 18px 50px rgba(0,0,0,.35)}\nmain.app>section.card h2{text-align:center;font-size:18px;margin:0 0 6px}\nmain.app>section.card>button.btn{position:relative;min-height:54px;border:0;border-radius:16px;background:#fff;color:#1b2a2e;font-weight:700;font-size:16px;padding:0 54px;text-align:center}\nmain.app>section.card>button.btn::before{position:absolute;inset-inline-start:14px;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:17px;color:#fff}\nmain.app>section.card>button.btn:nth-of-type(1)::before{content:'G';background:conic-gradient(#ea4335 0 25%,#fbbc05 0 50%,#34a853 0 75%,#4285f4 0)}\nmain.app>section.card>button.btn:nth-of-type(2){background:#111;color:#fff}\nmain.app>section.card>button.btn:nth-of-type(2)::before{content:'A';background:#fff;color:#111}\nmain.app>section.card>button.btn:nth-of-type(3)::before{content:'f';background:#1877f2}\nmain.app>section.card>button.btn.primary{background:linear-gradient(90deg,#12a89a,#27c4a8);color:#fff}\nmain.app>section.card>button.btn.primary::before{content:'\\260E';background:rgba(255,255,255,.25)}\nmain.app>section.card>button.btn:disabled{opacity:.55}\nmain.app>section.card::after{content:'بالمتابعة توافق على شروط الاستخدام وسياسة الخصوصية';display:block;text-align:center;font-size:11px;color:#9fb4b8;margin-top:6px}\n\n/* ---- v-next additions ---- */\n.sendf{display:flex;align-items:center;gap:6px;min-width:0}\n.sendf input{flex:1;min-width:0}\n.sendb{flex-shrink:0;width:40px;height:40px;border-radius:50%;border:0;background:linear-gradient(160deg,#18c1b0,#0e8f84);color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 3px 10px #0e8f8455}\n.sendb svg{transform:scaleX(-1)}\n.sendb:active{transform:scale(.94)}\n.mutedb{position:absolute;margin-top:-18px;margin-inline-start:34px;width:18px;height:18px;border-radius:50%;background:#e5484d;color:#fff;display:grid;place-items:center}\n.mutedb svg{width:11px;height:11px}\n.cbtn.off{background:#e5484d33;color:#ff8a8f}\n/* mode sheet */\n.modegrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}\n.mode{display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 8px;border-radius:18px;border:2px solid transparent;background:#f1f6f5;color:#16332f;cursor:pointer;min-height:92px;justify-content:center;font:inherit}\n.mode b{font-size:15px}\n.mode small{color:#6b8581}\n.mode .mi2{font-size:30px;line-height:1}\n.mode.cur{border-color:#12a89a;background:#e2f6f3}\n.mode.cur small{color:#0e8f84;font-weight:700}\n.mode.soon{opacity:.5}\n.mode:disabled:not(.soon){opacity:.55}\n/* gifts - contained */\n.gfx{position:absolute;left:0;right:0;top:18%;height:42%;pointer-events:none;z-index:7;display:grid;place-items:center;overflow:hidden;contain:layout paint}\n.gfx i,.gfx span,.gfx div{grid-area:1/1}\n.g-rays{width:240px;height:240px;border-radius:50%;background:repeating-conic-gradient(rgba(255,214,102,.55) 0 7deg,transparent 7deg 22deg);-webkit-mask:radial-gradient(circle,#000 18%,transparent 68%);mask:radial-gradient(circle,#000 18%,transparent 68%);animation:gspin 7s linear infinite,gfade var(--d) ease forwards}\n.g-ring{width:110px;height:110px;border-radius:50%;border:3px solid #ffd666;opacity:0;animation:gring 1.4s .25s ease-out forwards}\n.g-e{font-size:82px;line-height:1;filter:drop-shadow(0 6px 16px rgba(255,190,60,.75));animation:gpop var(--d) cubic-bezier(.2,.9,.3,1.15) forwards}\n.g-cap{align-self:end;margin-bottom:8px;background:#0009;color:#fff;padding:5px 14px;border-radius:999px;font-size:13px;font-weight:700;max-width:92%;text-align:center;opacity:0;animation:gcap var(--d) ease forwards}\n.gfx.t3 .g-e{font-size:112px}\n.gfx.t3 .g-rays{width:330px;height:330px}\n.g-sp{width:8px;height:8px;border-radius:50%;background:#ffd666;box-shadow:0 0 8px #ffb703;opacity:0;animation:gspark 1.7s .2s ease-out forwards}\n@keyframes gspark{0%{opacity:1;transform:rotate(var(--a)) translateX(30px)}100%{opacity:0;transform:rotate(var(--a)) translateX(150px)}}\n@keyframes gpop{0%{transform:translateY(70px) scale(.2);opacity:0}14%{transform:translateY(0) scale(1.18);opacity:1}24%{transform:scale(1)}86%{opacity:1;transform:translateY(-6px)}100%{opacity:0;transform:translateY(-26px) scale(.92)}}\n@keyframes gcap{0%,10%{opacity:0;transform:translateY(10px)}24%,84%{opacity:1;transform:none}100%{opacity:0}}\n@keyframes gring{0%{transform:scale(.3);opacity:.9}100%{transform:scale(2.7);opacity:0}}\n@keyframes gspin{to{transform:rotate(360deg)}}\n@keyframes gfade{0%{opacity:0}15%{opacity:1}85%{opacity:1}100%{opacity:0}}\n.fxsm{bottom:84px!important;inset-inline-start:calc(14px + var(--x,0px))!important;font-size:32px!important;animation:gfloat 2.4s ease-out forwards!important}\n@keyframes gfloat{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1;transform:translateY(-20px) scale(1)}100%{transform:translateY(-190px) translateX(14px) scale(1.1);opacity:0}}\n.fxbig{display:none!important}\n/* group chat */\n.gcbox{display:grid;align-content:start;gap:10px;height:calc(100dvh - 340px);min-height:240px;overflow:auto;padding:4px 2px}\n.gcm{display:flex;gap:8px;align-items:flex-end}\n.gcm.mine{flex-direction:row-reverse}\n.gcb{background:#fff;border-radius:16px;padding:7px 12px;max-width:74%;box-shadow:0 1px 6px #0a3b3514;display:grid;gap:2px;overflow-wrap:anywhere}\n.gcb small{color:#0e8f84;font-weight:700}\n.gcm.mine .gcb{background:#d9f4f0}\n.gcform{display:flex;gap:8px;align-items:center;margin-top:8px}\n.gcform input{flex:1}\n/* wallet / withdraw */\n.btn.wdlock{opacity:.85;background:#eef2f1;color:#587;border:1px dashed #a9c3bf;font-size:13px}\n.infob{width:28px;height:28px;border-radius:50%;border:0;background:#e9a13b;color:#fff;font-weight:800;cursor:pointer;flex-shrink:0}\n.wdnote{background:#fff7e6;border:1px solid #f1d9a8;border-radius:12px;padding:10px 12px;color:#6b4a0f;font-size:13px;line-height:1.7;margin:0}\n/* id */\n.idlock{display:grid;gap:8px;justify-items:center;text-align:center;padding:26px 16px}\n.idlock .lk{font-size:44px}\n.idgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}\n.idopt{padding:14px 6px;border-radius:14px;border:2px solid #d7e8e5;background:#fff;font:800 20px/1 ui-monospace,Menlo,monospace;letter-spacing:2px;color:#16332f;cursor:pointer}\n.idopt.on{border-color:#12a89a;background:#e2f6f3;color:#0e8f84}\n/* families */\n.fbadge{display:inline-grid;place-items:center;border-radius:14px;color:#fff;flex-shrink:0;box-shadow:0 3px 10px #0002}\n.fhero{display:grid;gap:10px;justify-items:center;text-align:center;padding:18px 14px;border-radius:22px;background:linear-gradient(160deg,#e2f6f3,#fff);box-shadow:0 4px 18px #12a89a22}\n.fhero .fn{font-size:22px}\n.fhero .fs{color:#587f7a}\n.fmem{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}\n.fch{display:grid;gap:8px;width:100%;text-align:start;background:#fff;border-radius:14px;padding:10px 12px}\n.frow{display:flex;align-items:center;gap:10px;background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 2px 10px #0a3b350f}\n.frow .rk{width:28px;text-align:center;font-size:18px}\n.famcard{display:flex;align-items:center;gap:12px;width:100%;padding:12px;border:0;border-radius:18px;background:linear-gradient(160deg,#e2f6f3,#fff);box-shadow:0 3px 12px #12a89a1f;font:inherit;color:#16332f;cursor:pointer}\n.lbody{padding-bottom:100px!important}\n/* v4 */\nbody::after{content:\"v4\";position:fixed;top:1px;left:4px;font-size:9px;opacity:.45;pointer-events:none;z-index:99;color:#888}\n.exitb{height:38px;padding:0 14px;border-radius:999px;border:0;background:#e5484d;color:#fff;font:700 14px inherit;cursor:pointer;flex-shrink:0;box-shadow:0 3px 10px #e5484d55}\n.rtop .rinfo{min-width:0}\n.idcard{display:grid;gap:10px;justify-items:center;text-align:center;padding:26px 16px}\n.idnum{font:800 38px/1 ui-monospace,Menlo,monospace;letter-spacing:3px;color:#16332f}\n/* gift sheet compact */\n.sheet.dark[aria-label=\"إرسال هدية\"]{max-height:44dvh;overflow-y:auto;padding-bottom:10px;gap:8px}\n.sheet.dark[aria-label=\"إرسال هدية\"] .ggrid{display:grid;grid-auto-flow:column;grid-template-rows:auto;grid-auto-columns:74px;overflow-x:auto;gap:6px;padding-bottom:4px}\n.sheet.dark[aria-label=\"إرسال هدية\"] .gi{padding:6px 2px;gap:0}\n.sheet.dark[aria-label=\"إرسال هدية\"] .gi span:first-child{font-size:26px!important}\n.sheet.dark[aria-label=\"إرسال هدية\"] .gi b{font-size:11px}\n.sheet.dark[aria-label=\"إرسال هدية\"]>button.btn:last-child{display:none}\n/* gift fx v4 */\n.gfx{top:14%!important;height:46%!important}\n.g-glow{width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(255,214,102,.55),rgba(255,160,60,.18) 45%,transparent 70%);animation:gfade var(--d) ease forwards,gpulse 1.2s ease-in-out infinite}\n.g-rays,.g-ring,.g-sp,.g-cap{display:none}\n.g-p{font-style:normal;font-size:18px;opacity:0;animation:gpart 2.2s var(--dl) ease-out forwards;text-shadow:0 0 8px currentColor}\n.gfx.t3 .g-p{font-size:22px;animation-duration:3s}\n.g-e{animation:gpop2 var(--d) cubic-bezier(.2,1.1,.3,1) forwards!important;font-size:96px!important}\n.gfx.t3 .g-e{font-size:132px!important}\n.g-rib{align-self:end;justify-self:center;margin-bottom:6px;display:flex;align-items:center;gap:10px;padding:7px 16px;border-radius:999px;background:linear-gradient(90deg,#ff7a45,#ffb703 50%,#ff7a45);background-size:200% 100%;color:#3a1a00;font-weight:800;font-size:14px;box-shadow:0 6px 18px #ff7a4566,inset 0 1px 0 #fff8;animation:grib var(--d) cubic-bezier(.2,1.2,.3,1) forwards,gshine 1.4s linear infinite;max-width:94%}\n.g-q{background:#3a1a00;color:#ffd666;border-radius:999px;padding:2px 10px;font-size:15px}\n@keyframes gpart{0%{opacity:0;transform:translate(0,0) rotate(0) scale(.3)}15%{opacity:1}100%{opacity:0;transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(1.1)}}\n@keyframes gpop2{0%{transform:translateY(80px) scale(.1) rotate(-12deg);opacity:0}16%{transform:translateY(-8px) scale(1.25) rotate(6deg);opacity:1}28%{transform:scale(.96) rotate(-3deg)}38%{transform:scale(1.04) rotate(0)}50%,84%{transform:translateY(-8px) scale(1)}100%{transform:translateY(-40px) scale(.7);opacity:0}}\n@keyframes grib{0%{transform:translateX(120%);opacity:0}16%{transform:translateX(-4%);opacity:1}24%{transform:none}86%{opacity:1;transform:none}100%{opacity:0;transform:translateY(10px)}}\n@keyframes gshine{to{background-position:-200% 0}}\n@keyframes gpulse{50%{transform:scale(1.12)}}\n\n.sheet.dark[aria-label=\"إرسال هدية\"]{max-height:40dvh!important}\n.sheet.dark[aria-label=\"إرسال هدية\"] .gi{min-width:0;overflow:hidden;white-space:nowrap}\n.sheet.dark[aria-label=\"إرسال هدية\"] .gi b{overflow:hidden;text-overflow:ellipsis}\n.sheet.dark[aria-label=\"إرسال هدية\"] .gi .tag{display:none}\n.sheet.dark[aria-label=\"إرسال هدية\"] .rcp small{display:none}\n.sheet.dark[aria-label=\"إرسال هدية\"] .seg4 button{padding:5px 0;font-size:12px}\n.fxline{top:auto!important;bottom:126px!important}\n/* v5: ui-ux checklist pass */\nbody::after{content:\"v5\"}\n.cbtn,.gbtn,.sendb,.exitb,.rbtn,.infob{position:relative}\n.cbtn::after,.gbtn::after,.sendb::after,.infob::after{content:\"\";position:absolute;inset:-5px}\n.exitb{min-height:44px}\n:where(button,input,select,textarea,a):focus-visible{outline:3px solid #12a89a;outline-offset:2px}\nbutton:active:not(:disabled){filter:brightness(.92)}\n@media (prefers-reduced-motion:reduce){\n  .gfx *,.fxsm,.g-glow,.g-p,.g-e,.g-rib{animation-duration:.01ms!important;animation-iteration-count:1!important}\n  .gfx{opacity:.95}\n}\n.mic{color:#0e8f84;display:grid;place-items:center}body::after{content:\"v6\"!important}\n"};
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../../../../opt/npm-tools/node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/constants.js"(exports, module) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/buffer-util.js"(exports, module) {
    "use strict";
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (data instanceof ArrayBuffer) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module.exports = {
      concat,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = __require("bufferutil");
        module.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/limiter.js"(exports, module) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module.exports = Limiter;
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/permessage-deflate.js"(exports, module) {
    "use strict";
    var zlib = __require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var kError = /* @__PURE__ */ Symbol("error");
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        const params = response[0];
        if (this._options.clientNoContextTakeover === false && params.client_no_context_takeover) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/reponse
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                const num = +value;
                if (!Number.isInteger(num) || num < 8 || num > 15) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = num;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              const num = +value;
              if (!Number.isInteger(num) || num < 8 || num > 15) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = num;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          const err = this._inflate[kError];
          if (err) {
            this._inflate.close();
            this._inflate = null;
            callback(err);
            return;
          }
          const data2 = bufferUtil.concat(
            this._inflate[kBuffers],
            this._inflate[kTotalLength]
          );
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this[kError] = new RangeError("Max payload size exceeded");
      this[kError].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      this[kError][kStatusCode] = 1009;
      this.removeListener("data", inflateOnData);
      this.reset();
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      if (this[kError]) {
        this[kCallback](this[kError]);
        return;
      }
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/validation.js"(exports, module) {
    "use strict";
    var { isUtf8 } = __require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = __require("utf-8-validate");
        module.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/receiver.js"(exports, module) {
    "use strict";
    var { Writable } = __require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._opcode === 8 && this._state == GET_INFO) return cb();
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        if (n === this._buffers[0].length) return this._buffers.shift();
        if (n < this._buffers[0].length) {
          const buf = this._buffers[0];
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + n,
            buf.length - n
          );
          return new FastBuffer(buf.buffer, buf.byteOffset, n);
        }
        const dst = Buffer.allocUnsafe(n);
        do {
          const buf = this._buffers[0];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(this._buffers.shift(), offset);
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[0] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this._loop = false;
              return;
          }
        } while (this._loop);
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        const buf = this.consume(2);
        if ((buf[0] & 48) !== 0) {
          const error = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (!this._fragmented) {
            const error = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error);
            return;
          }
          if (compressed) {
            const error = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error);
            return;
          }
        } else {
          const error = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error);
            return;
          }
        } else if (this._masked) {
          const error = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module.exports = Receiver2;
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/sender.js"(exports, module) {
    "use strict";
    var { Duplex } = __require("stream");
    var { randomFillSync } = __require("crypto");
    var {
      types: { isUint8Array }
    } = __require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) return [target, data];
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (skipMasking) return [target, data];
        if (merge) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/event-target.js"(exports, module) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error) {
            const event = new ErrorEvent("error", {
              error,
              message: error.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/extension.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module.exports = { format, parse };
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/websocket.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var https = __require("https");
    var http2 = __require("http");
    var net = __require("net");
    var tls = __require("tls");
    var { randomBytes, createHash: createHash2 } = __require("crypto");
    var { Duplex, Readable } = __require("stream");
    var { URL: URL2 } = __require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            protocols = [];
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              protocols = [];
            } else {
              protocols = [protocols];
            }
          }
          initAsClient(this, address, protocols, options);
        } else {
          this._autoPong = options.autoPong;
          this._closeTimeout = options.closeTimeout;
          this._isServer = true;
        }
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._readyState = _WebSocket.CLOSING;
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      websocket._autoPong = opts.autoPong;
      websocket._closeTimeout = opts.closeTimeout;
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:") {
        parsedUrl.protocol = "ws:";
      } else if (parsedUrl.protocol === "https:") {
        parsedUrl.protocol = "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request = isSecure ? https.request : http2.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        opts.auth = `${parsedUrl.username}:${parsedUrl.password}`;
      }
      if (isIpcUrl) {
        const parts = opts.path.split(":");
        opts.socketPath = parts[0];
        opts.path = parts[1];
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        req = websocket._req = request(opts);
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("response", (res) => {
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash2("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeMessage = reason;
      websocket._closeCode = code;
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong) websocket.pong(data, !this._isServer, NOOP);
      websocket.emit("ping", data);
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/stream.js"(exports, module) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = __require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module.exports = createWebSocketStream2;
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/subprotocol.js"(exports, module) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module.exports = { parse };
  }
});

// ../../../../opt/npm-tools/node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "../../../../opt/npm-tools/node_modules/ws/lib/websocket-server.js"(exports, module) {
    "use strict";
    var EventEmitter = __require("events");
    var http2 = __require("http");
    var { Duplex } = __require("stream");
    var { createHash: createHash2 } = __require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http2.createServer((req, res) => {
            const body = http2.STATUS_CODES[426];
            res.writeHead(426, {
              "Content-Length": body.length,
              "Content-Type": "text/plain"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server2 = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server2.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version = +req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message);
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version !== 13 && version !== 8) {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version === 8 ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash2("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module.exports = WebSocketServer2;
    function addListeners(server2, map) {
      for (const event of Object.keys(map)) server2.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server2.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server2) {
      server2._state = CLOSED;
      server2.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http2.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http2.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h2) => `${h2}: ${headers[h2]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server2, req, socket, code, message, headers) {
      if (server2.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server2.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// index.js
import http from "node:http";
import crypto2 from "node:crypto";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

// ../../../../opt/npm-tools/node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// firebase.js
import { createPublicKey, verify } from "node:crypto";
var CERTS_URL = "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";
var cache = { at: 0, ttl: 0, certs: {} };
async function fetchCerts() {
  if (Date.now() - cache.at < cache.ttl) return cache.certs;
  const res = await fetch(CERTS_URL);
  if (!res.ok) throw new Error("certs unavailable");
  const age = /max-age=(\d+)/.exec(res.headers.get("cache-control") || "");
  cache = { at: Date.now(), ttl: (age ? Number(age[1]) : 3600) * 1e3, certs: await res.json() };
  return cache.certs;
}
var b64 = (s) => Buffer.from(s, "base64url");
async function verifyIdToken(token, projectId, getCerts = fetchCerts, now = Date.now() / 1e3) {
  const parts = String(token).split(".");
  if (parts.length !== 3) throw new Error("malformed");
  let header, p;
  try {
    header = JSON.parse(b64(parts[0]));
    p = JSON.parse(b64(parts[1]));
  } catch {
    throw new Error("malformed");
  }
  if (header.alg !== "RS256" || !header.kid) throw new Error("bad alg");
  const pem = (await getCerts())[header.kid];
  if (!pem) throw new Error("unknown key");
  const ok = verify("RSA-SHA256", Buffer.from(parts[0] + "." + parts[1]), createPublicKey(pem), b64(parts[2]));
  if (!ok) throw new Error("bad signature");
  if (p.aud !== projectId || p.iss !== `https://securetoken.google.com/${projectId}`) throw new Error("wrong project");
  if (!p.sub || typeof p.sub !== "string") throw new Error("no subject");
  if (p.exp <= now || p.iat > now + 60) throw new Error("expired");
  return { uid: p.sub, provider: p.firebase?.sign_in_provider || "unknown", phone: p.phone_number || null, picture: typeof p.picture === "string" ? p.picture : null, dname: typeof p.name === "string" ? p.name : null };
}

// db.js
import { DatabaseSync } from "node:sqlite";
import { createHash, timingSafeEqual } from "node:crypto";
import crypto from "node:crypto";

// gifts.js
var GIFTS = [
  { id: "rose", n: "\u0648\u0631\u062F\u0629", e: "\u{1F339}", p: 5, tier: 1 },
  { id: "heart", n: "\u0642\u0644\u0628", e: "\u{1F496}", p: 10, tier: 1 },
  { id: "coffee", n: "\u0642\u0647\u0648\u0629", e: "\u2615", p: 20, tier: 1 },
  { id: "star", n: "\u0646\u062C\u0645\u0629", e: "\u2B50", p: 30, tier: 1 },
  { id: "letter", n: "\u0631\u0633\u0627\u0644\u0629 \u0648\u0631\u062F", e: "\u{1F48C}", p: 50, tier: 1 },
  { id: "bouquet", n: "\u0628\u0627\u0642\u0629", e: "\u{1F490}", p: 150, tier: 2 },
  { id: "butterfly", n: "\u0641\u0631\u0627\u0634\u0629", e: "\u{1F98B}", p: 300, tier: 2 },
  { id: "ship", n: "\u0633\u0641\u064A\u0646\u0629", e: "\u{1F6A2}", p: 600, tier: 2 },
  { id: "jet", n: "\u0637\u0627\u0626\u0631\u0629", e: "\u2708\uFE0F", p: 900, tier: 2 },
  { id: "tower", n: "\u0628\u0631\u062C \u0627\u0644\u0636\u064A\u0627\u0621", e: "\u{1F5FC}", p: 1e3, tier: 3 },
  { id: "lion", n: "\u0623\u0633\u062F", e: "\u{1F981}", p: 3e3, tier: 3 },
  { id: "falcon", n: "\u0635\u0642\u0631 \u0627\u0644\u0635\u062D\u0631\u0627\u0621", e: "\u{1F985}", p: 6e3, tier: 3 }
];
var RANKS = [
  { n: "\u0636\u064A\u0641", at: 300, c: "#dfe5ee" },
  { n: "\u0641\u0627\u0631\u0633", at: 1e3, c: "#c9a27a" },
  { n: "\u0646\u0628\u064A\u0644", at: 2500, c: "#e29b8a" },
  { n: "\u0646\u0642\u064A\u0628", at: 5e3, c: "#5ee0a8" },
  { n: "\u0634\u064A\u062E", at: 1e4, c: "#3fd2d2" },
  { n: "\u0642\u0627\u0626\u062F", at: 2e4, c: "#5b9bff" },
  { n: "\u0648\u0632\u064A\u0631", at: 4e4, c: "#8a8cff" },
  { n: "\u0623\u0645\u064A\u0631", at: 8e4, c: "#b57cff" },
  { n: "\u0633\u0644\u0637\u0627\u0646", at: 16e4, c: "#ffc145" },
  { n: "\u0645\u0644\u0643", at: 32e4, c: "#ff9a3c" },
  { n: "\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631", at: 64e4, c: "#ff6fcf" },
  { n: "\u0623\u0633\u0637\u0648\u0631\u0629", at: 12e5, c: "#ffe27a" }
];
var rankIdx = (pts) => {
  let i = -1;
  RANKS.forEach((r, k) => {
    if (pts >= r.at) i = k;
  });
  return i;
};
var DAY = 864e5;
var WINDOW = 30 * DAY;
var keepOf = (rk) => rk < 0 ? 0 : Math.ceil(RANKS[rk].at * 0.1);
function rankStep(s, now) {
  let { rpts, rank, wstart, wcharge } = s;
  const drops = [];
  if (rank < 0) return { rpts, rank, wstart, wcharge, drops };
  while (rank >= 0 && now >= wstart + WINDOW) {
    if (wcharge < keepOf(rank)) {
      rank -= 1;
      rpts = rank >= 0 ? RANKS[rank].at : 0;
      drops.push(rank);
    }
    wstart += WINDOW;
    wcharge = 0;
  }
  return { rpts, rank, wstart, wcharge, drops };
}
function rankCharge(s, n, now) {
  const r = rankStep(s, now);
  const rpts = r.rpts + n;
  let { rank, wstart, wcharge } = r;
  wcharge += n;
  const up = rankIdx(rpts);
  if (up > rank) {
    rank = up;
    wstart = now;
    wcharge = 0;
  }
  return { rpts, rank, wstart, wcharge };
}
function rankWarn(s, now) {
  if (s.rank < 0) return null;
  const need = keepOf(s.rank) - s.wcharge;
  if (need <= 0) return null;
  const left = s.wstart + WINDOW - now;
  if (left > 2 * DAY || left <= 0) return null;
  return { daysLeft: left > DAY ? 2 : 1, need, keep: keepOf(s.rank), rank: s.rank, end: s.wstart + WINDOW };
}
var xpOf = (sent, charged) => sent + Math.floor(charged / 10);
var levelOf = (xp) => 1 + Math.floor(Math.sqrt(xp / 40));
var xpForLevel = (l) => 40 * (l - 1) * (l - 1);
var ID_TIERS = [[1e7, 4], [3e6, 5], [1e6, 6], [3e5, 7], [1, 8]];
var minIdLen = (charged) => {
  for (const [at, len] of ID_TIERS) if (charged >= at) return len;
  return null;
};
var PACKS = [100, 480, 1015, 3858, 8502, 14213, 3e5, 1e6, 3e6, 1e7];
var roomLevel = (hearts) => 1 + Math.floor(Math.sqrt(hearts / 200));
var svg = (b, par) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300' preserveAspectRatio='${par}'>${b}</svg>`)}")`;
var scene = (sky, far, near, extra = "") => `${svg(`<path d='M0 300V190Q60 130 120 175T250 150T400 185V300Z' fill='${far}'/><path d='M0 300V235Q90 190 190 228T400 215V300Z' fill='${near}'/>`, "none")} bottom/100% 38% no-repeat, ${svg(extra, "xMidYMin meet")} 50% 0/100% 34% no-repeat, ${sky}`;
var BGS = [
  scene("linear-gradient(180deg,#0c0a3a,#2b2a8c 55%,#6a4fb0)", "#1b1a5c", "#0d0c33", "<circle cx='310' cy='60' r='26' fill='#fff6c8'/><circle cx='60' cy='40' r='2' fill='#fff'/><circle cx='150' cy='70' r='1.6' fill='#fff'/><circle cx='230' cy='30' r='2' fill='#fff'/>"),
  scene("linear-gradient(180deg,#0f3a34,#2f8a5c 55%,#a8d08a)", "#1f6b45", "#0f3d2a", "<rect x='70' y='150' width='10' height='60' fill='#4a2f1a'/><circle cx='75' cy='140' r='38' fill='#1f7a3f'/><circle cx='300' cy='70' r='20' fill='#ffe9a8' opacity='.8'/>"),
  scene("linear-gradient(180deg,#3a0f3c,#c2467a 50%,#ffb36b)", "#5a1f4f", "#2a0c2c", "<circle cx='200' cy='120' r='46' fill='#ffd9a0' opacity='.85'/><g fill='#2a0c2c'><rect x='40' y='150' width='24' height='80'/><rect x='70' y='130' width='20' height='100'/><rect x='300' y='140' width='28' height='90'/><rect x='334' y='120' width='22' height='110'/></g>"),
  scene("linear-gradient(180deg,#062447,#1565b0 55%,#79c7f0)", "#0f4f8c", "#07284f", "<circle cx='320' cy='55' r='22' fill='#fff' opacity='.8'/><path d='M0 250Q50 238 100 250T200 250T300 250T400 250V300H0Z' fill='#4aa3df' opacity='.5'/>"),
  scene("linear-gradient(180deg,#4a2a0a,#d98a2b 55%,#ffd98a)", "#b86a1c", "#6e3a0c", "<circle cx='90' cy='70' r='30' fill='#fff2c0'/>"),
  scene("linear-gradient(180deg,#05050d,#1b1b3a 60%,#3a3a66)", "#23234a", "#0d0d22", "<g fill='#fff'><circle cx='40' cy='40' r='2'/><circle cx='120' cy='90' r='1.5'/><circle cx='200' cy='30' r='2'/><circle cx='280' cy='80' r='1.8'/><circle cx='350' cy='40' r='2'/><circle cx='80' cy='140' r='1.4'/></g>")
];

// db.js
var h = (s) => createHash("sha256").update(String(s)).digest();
function openDb(file = process.env.DB_FILE || "data.sqlite") {
  const db2 = new DatabaseSync(file);
  db2.exec(`create table if not exists users(id text primary key, name text not null, secret_hash blob not null, created_at integer not null);
           create table if not exists identities(provider_uid text primary key, user_id text not null, provider text not null, created_at integer not null);
           create table if not exists sessions(user_id text not null, secret_hash blob not null, created_at integer not null);
           create table if not exists rooms(id text primary key, name text not null, owner_id text not null, owner_name text not null, mods text not null default '[]', banned text not null default '[]');`);
  db2.exec(`create table if not exists families(id integer primary key autoincrement, name text unique not null, owner_id text not null, points integer not null default 0, created_at integer not null);
           create table if not exists family_members(user_id text primary key, family_id integer not null);
           create table if not exists family_bans(user_id text not null, family_id integer not null, primary key(user_id,family_id));`);
  for (const col of ["banned integer not null default 0", "last_seen integer", "pearls integer not null default 0", "charged integer not null default 0", "sent integer not null default 0", "received integer not null default 0", "points integer not null default 0", "pub_id text", "id_changed integer", "avatar text", "avatar_v integer", "frame integer", "rpts integer", "rank integer", "wstart integer", "wcharge integer not null default 0"]) {
    try {
      db2.exec("alter table users add column " + col);
    } catch {
    }
  }
  const getUser = db2.prepare("select * from users where id=?");
  const addUser = db2.prepare("insert into users(id,name,secret_hash,created_at) values(?,?,?,?)");
  const upsertRoom = db2.prepare(`insert into rooms(id,name,owner_id,owner_name,mods,banned) values(?,?,?,?,?,?)
    on conflict(id) do update set name=excluded.name, mods=excluded.mods, banned=excluded.banned`);
  const getIdentity = db2.prepare("select user_id from identities where provider_uid=?");
  const addIdentity = db2.prepare("insert into identities(provider_uid,user_id,provider,created_at) values(?,?,?,?)");
  const addSession = db2.prepare("insert into sessions(user_id,secret_hash,created_at) values(?,?,?)");
  const sessionsOf = db2.prepare("select secret_hash from sessions where user_id=?");
  const usedId = db2.prepare("select 1 from users where pub_id=?");
  const genId = () => {
    for (; ; ) {
      const v = String(1e7 + Math.floor(Math.random() * 9e7));
      if (!usedId.get(v)) return v;
    }
  };
  const pubId = (id) => {
    const u = getUser.get(id);
    if (!u) return null;
    if (!u.pub_id) {
      const v = genId();
      db2.prepare("update users set pub_id=? where id=?").run(v, id);
      return v;
    }
    return u.pub_id;
  };
  const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), b);
  return {
    // Signed-in identity (Firebase uid) -> account. Returns null when the account is new and no name is given yet.
    // Issues a fresh session secret for this device.
    login(providerUid, provider, name, secret, newId) {
      let row = getIdentity.get(providerUid);
      let userId;
      if (row) userId = row.user_id;
      else {
        if (!name) return null;
        userId = newId;
        addUser.run(userId, name, h(crypto.randomUUID()), Date.now());
        addIdentity.run(providerUid, userId, provider, Date.now());
      }
      addSession.run(userId, h(secret), Date.now());
      return { id: userId, name: getUser.get(userId).name };
    },
    // Returns the user, registering a new one when the id is unknown. null = wrong secret.
    authenticate(id, secret, name) {
      const row = getUser.get(id);
      if (!row) {
        if (!name) return null;
        addUser.run(id, name, h(secret), Date.now());
        return { id, name };
      }
      const b = h(secret);
      return same(row.secret_hash, b) || sessionsOf.all(id).some((x) => same(x.secret_hash, b)) ? { id, name: row.name } : null;
    },
    isBanned(id) {
      return !!getUser.get(id)?.banned;
    },
    touch(id) {
      db2.prepare("update users set last_seen=? where id=?").run(Date.now(), id);
    },
    rename(id, name) {
      db2.prepare("update users set name=? where id=?").run(name, id);
    },
    setBanned(id, v) {
      db2.prepare("update users set banned=? where id=?").run(v ? 1 : 0, id);
    },
    removeUser(id) {
      db2.prepare("delete from sessions where user_id=?").run(id);
      db2.prepare("delete from identities where user_id=?").run(id);
      db2.prepare("delete from users where id=?").run(id);
    },
    stats() {
      return {
        users: db2.prepare("select count(*) n from users").get().n,
        rooms: db2.prepare("select count(*) n from rooms").get().n,
        banned: db2.prepare("select count(*) n from users where banned=1").get().n,
        active24h: db2.prepare("select count(*) n from users where last_seen>?").get(Date.now() - 864e5).n
      };
    },
    listUsers(limit = 100) {
      return db2.prepare("select id,name,banned,created_at,last_seen from users order by coalesce(last_seen,created_at) desc limit ?").all(limit);
    },
    deleteRoom(id) {
      db2.prepare("delete from rooms where id=?").run(id);
    },
    saveRoom(r) {
      upsertRoom.run(r.id, r.name, r.ownerId, r.ownerName, JSON.stringify([...r.mods]), JSON.stringify([...r.banned]));
    },
    loadRooms() {
      return db2.prepare("select * from rooms").all();
    },
    pubId,
    rankState(id, now = Date.now()) {
      const u = getUser.get(id);
      if (!u) return null;
      let s = u.rank == null ? { rpts: u.charged, rank: rankIdx(u.charged), wstart: now, wcharge: 0 } : { rpts: u.rpts, rank: u.rank, wstart: u.wstart, wcharge: u.wcharge };
      const t = rankStep(s, now);
      const changed = u.rank == null || t.rank !== s.rank || t.wstart !== s.wstart || t.rpts !== s.rpts;
      if (changed) db2.prepare("update users set rpts=?, rank=?, wstart=?, wcharge=? where id=?").run(t.rpts, t.rank, t.wstart, t.wcharge, id);
      return { rpts: t.rpts, rank: t.rank, wstart: t.wstart, wcharge: t.wcharge };
    },
    sweepRanks(now = Date.now()) {
      for (const r of db2.prepare("select id from users where rank>=0").all()) this.rankState(r.id, now);
    },
    profile(id) {
      const u = getUser.get(id);
      if (!u) return null;
      return { id, name: u.name, pubId: pubId(id), pearls: u.pearls, charged: u.charged, sent: u.sent, received: u.received, points: u.points, idChanged: u.id_changed || 0, avV: u.avatar_v || 0, frame: u.frame ?? null };
    },
    setFrame(id, v) {
      db2.prepare("update users set frame=? where id=?").run(v, id);
    },
    setAvatar(id, d) {
      db2.prepare("update users set avatar=?, avatar_v=? where id=?").run(d, Date.now(), id);
    },
    getAvatar(id) {
      return getUser.get(id)?.avatar || null;
    },
    charge(id, n, now = Date.now()) {
      const s = this.rankState(id, now);
      db2.prepare("update users set pearls=pearls+?, charged=charged+? where id=?").run(n, n, id);
      if (!s) return;
      const t = rankCharge(s, n, now);
      db2.prepare("update users set rpts=?, rank=?, wstart=?, wcharge=? where id=?").run(t.rpts, t.rank, t.wstart, t.wcharge, id);
    },
    spend(id, n) {
      const r = db2.prepare("update users set pearls=pearls-?, sent=sent+? where id=? and pearls>=?").run(n, n, id, n);
      return r.changes === 1;
    },
    receive(id, v, pts) {
      db2.prepare("update users set received=received+?, points=points+? where id=?").run(v, pts, id);
    },
    setPubId(id, v, now) {
      if (db2.prepare("select 1 from users where pub_id=? and id<>?").get(v, id)) return false;
      db2.prepare("update users set pub_id=?, id_changed=? where id=?").run(v, now, id);
      return true;
    },
    top(col, limit = 20) {
      if (!["sent", "received", "charged"].includes(col)) return [];
      return db2.prepare(`select id,name,${col} v from users where ${col}>0 order by ${col} desc limit ?`).all(limit);
    },
    familyOf(uid) {
      return db2.prepare("select f.* from families f join family_members m on m.family_id=f.id where m.user_id=?").get(uid) || null;
    },
    families() {
      return db2.prepare("select f.id,f.name,f.points,f.owner_id,(select count(*) from family_members m where m.family_id=f.id) n from families f order by f.points desc, n desc limit 50").all();
    },
    createFamily(uid, name) {
      try {
        const r = db2.prepare("insert into families(name,owner_id,created_at) values(?,?,?)").run(name, uid, Date.now());
        db2.prepare("insert into family_members(user_id,family_id) values(?,?)").run(uid, r.lastInsertRowid);
        return Number(r.lastInsertRowid);
      } catch {
        return null;
      }
    },
    deleteFamily(fid) {
      const f = db2.prepare("select owner_id from families where id=?").get(fid);
      if (!f) return;
      db2.prepare("delete from family_members where family_id=?").run(fid);
      db2.prepare("delete from families where id=?").run(fid);
      db2.prepare("insert or ignore into family_bans(user_id,family_id) values(?,?)").run(f.owner_id, fid);
    },
    pubIdTaken(v, uid) {
      return !!db2.prepare("select 1 from users where pub_id=? and id<>?").get(v, uid);
    },
    joinFamily(uid, fid) {
      if (!db2.prepare("select 1 from families where id=?").get(fid)) return false;
      if (db2.prepare("select 1 from family_bans where user_id=? and family_id=?").get(uid, fid)) return "banned";
      db2.prepare("insert or replace into family_members(user_id,family_id) values(?,?)").run(uid, fid);
      return true;
    },
    leaveFamily(uid) {
      db2.prepare("delete from family_members where user_id=?").run(uid);
    },
    addFamilyPoints(uid, n) {
      const f = db2.prepare("select family_id from family_members where user_id=?").get(uid);
      if (f) db2.prepare("update families set points=points+? where id=?").run(n, f.family_id);
    },
    familyMembers(fid) {
      return db2.prepare("select u.id,u.name,u.avatar_v av from users u join family_members m on m.user_id=u.id where m.family_id=?").all(fid);
    },
    close() {
      db2.close();
    }
  };
}

// ludo.js
var START = [0, 13, 26, 39];
var SAFE = /* @__PURE__ */ new Set([0, 8, 13, 21, 26, 34, 39, 47]);
var GOAL = 56;
function createGame(seats) {
  const pawns = {};
  for (const s of seats) pawns[s] = [-1, -1, -1, -1];
  return { seats, pawns, turn: seats[0], dice: null, phase: "roll", sixes: 0, winner: null, log: [] };
}
var abs = (seat, p) => (START[seat] + p) % 52;
function legalMoves(g, seat, dice) {
  const out = [];
  g.pawns[seat].forEach((p, i) => {
    if (p === -1) {
      if (dice === 6) out.push(i);
    } else if (p + dice <= GOAL) out.push(i);
  });
  return out;
}
function nextSeat(g) {
  const i = g.seats.indexOf(g.turn);
  return g.seats[(i + 1) % g.seats.length];
}
function pass(g) {
  g.turn = nextSeat(g);
  g.phase = "roll";
  g.dice = null;
  g.sixes = 0;
}
function roll(g, seat, value) {
  if (g.winner !== null) throw new Error("game over");
  if (seat !== g.turn || g.phase !== "roll") throw new Error("not your roll");
  g.dice = value;
  g.sixes = value === 6 ? g.sixes + 1 : 0;
  if (g.sixes === 3) {
    g.log.push({ seat, t: "three-sixes" });
    pass(g);
    return g;
  }
  if (legalMoves(g, seat, value).length === 0) {
    g.log.push({ seat, t: "no-move", value });
    pass(g);
    return g;
  }
  g.phase = "move";
  return g;
}
function move(g, seat, pawn) {
  if (g.winner !== null) throw new Error("game over");
  if (seat !== g.turn || g.phase !== "move") throw new Error("not your move");
  const dice = g.dice;
  if (!legalMoves(g, seat, dice).includes(pawn)) throw new Error("illegal move");
  const cur = g.pawns[seat][pawn];
  const np = cur === -1 ? 0 : cur + dice;
  g.pawns[seat][pawn] = np;
  let bonus = dice === 6;
  if (np <= 50 && !SAFE.has(abs(seat, np))) {
    for (const o of g.seats) {
      if (o === seat) continue;
      g.pawns[o] = g.pawns[o].map((q) => {
        if (q >= 0 && q <= 50 && abs(o, q) === abs(seat, np)) {
          bonus = true;
          g.log.push({ seat, t: "capture", victim: o });
          return -1;
        }
        return q;
      });
    }
  }
  if (np === GOAL) {
    bonus = true;
    if (g.pawns[seat].every((q) => q === GOAL)) {
      g.winner = seat;
      g.phase = "over";
      return g;
    }
  }
  if (bonus) {
    g.phase = "roll";
    g.dice = null;
  } else pass(g);
  return g;
}

// rooms.js
var MAX_STAGE = 8;
var rooms = /* @__PURE__ */ new Map();
var seq = 1e3;
var store = null;
var extras = () => ({ pos: {}, locked: /* @__PURE__ */ new Set(), hearts: {}, bg: 0, notice: "", party: null, plan: null, total: 0 });
var save = (r) => store && store.saveRoom(r);
function useStore(st) {
  store = st;
  for (const row of st.loadRooms()) {
    rooms.set(row.id, {
      id: row.id,
      name: row.name,
      ownerId: row.owner_id,
      ownerName: row.owner_name,
      mods: new Set(JSON.parse(row.mods)),
      banned: new Set(JSON.parse(row.banned)),
      kicked: /* @__PURE__ */ new Map(),
      members: /* @__PURE__ */ new Map(),
      stage: [],
      chat: [],
      game: null,
      lobby: null,
      ...extras()
    });
    seq = Math.max(seq, Number(row.id) || 0);
  }
}
function adminRooms() {
  return [...rooms.values()].map((r) => ({ id: r.id, name: r.name, owner: r.ownerName, count: r.members.size, playing: !!r.game }));
}
function closeRoom(id) {
  const r = rooms.get(id);
  if (!r) return false;
  for (const m of r.members.values()) {
    try {
      m.ws.send(JSON.stringify({ t: "kicked" }));
      m.ws.close();
    } catch {
    }
  }
  rooms.delete(id);
  store && store.deleteRoom(id);
  return true;
}
function deleteRoomsOf(uid) {
  for (const r of [...rooms.values()]) if (r.ownerId === uid) closeRoom(r.id);
}
var roomLv = (r) => roomLevel(r.total);
function listRooms() {
  return [...rooms.values()].map((r) => ({
    id: r.id,
    name: r.name,
    owner: r.ownerName,
    ownerId: r.ownerId,
    count: r.members.size,
    stage: r.stage.length,
    playing: !!r.game,
    party: r.party ? r.party.title : null,
    plan: r.plan && r.plan.at > Date.now() ? r.plan : null,
    level: roomLv(r),
    iv: r.iv || 0
  })).sort((a, b) => b.count - a.count);
}
function createRoom(user, name) {
  const id = String(++seq);
  const r = {
    id,
    name: String(name || "\u063A\u0631\u0641\u0629 \u062C\u062F\u064A\u062F\u0629").slice(0, 40),
    ownerId: user.id,
    ownerName: user.name,
    mods: /* @__PURE__ */ new Set(),
    banned: /* @__PURE__ */ new Set(),
    kicked: /* @__PURE__ */ new Map(),
    members: /* @__PURE__ */ new Map(),
    stage: [],
    chat: [],
    game: null,
    lobby: null,
    ...extras()
  };
  rooms.set(id, r);
  save(r);
  return r;
}
var getRoom = (id) => rooms.get(id);
var findByOwner = (uid) => [...rooms.values()].find((r) => r.ownerId === uid) || null;
function announceJoin(r, user, now = Date.now()) {
  r.chat.push({ id: user.id, name: user.name, text: "\u062F\u062E\u0644 \u0627\u0644\u063A\u0631\u0641\u0629", sys: true, at: now });
  r.chat = r.chat.slice(-60);
}
var roleOf = (r, uid) => r.ownerId === uid ? "owner" : r.mods.has(uid) ? "mod" : "member";
var canMod = (r, uid) => roleOf(r, uid) !== "member";
function canJoin(r, uid, now = Date.now()) {
  if (r.banned.has(uid)) return "banned";
  const until = r.kicked.get(uid);
  if (until && until > now) return "kicked";
  return null;
}
function publicState(r) {
  return {
    id: r.id,
    name: r.name,
    ownerId: r.ownerId,
    mods: [...r.mods],
    members: [...r.members.values()].map((m) => ({ id: m.user.id, name: m.user.name, lv: m.user.lv || 1, rk: m.user.rk ?? -1, pid: m.user.pid || "", av: m.user.av || 0 })),
    stage: r.stage,
    pos: r.pos,
    locked: [...r.locked],
    hearts: r.hearts,
    bg: r.bg,
    notice: r.notice,
    party: r.party,
    plan: r.plan,
    level: roomLv(r),
    iv: r.iv || 0,
    muted: [...r.muted || []],
    total: r.total,
    banned: [...r.banned].map((id) => ({ id, name: (r.bannedNames || {})[id] || "\u0645\u0633\u062A\u062E\u062F\u0645" })),
    chat: r.chat.slice(-50),
    lobby: r.lobby,
    game: r.game
  };
}
function emit(r, msg) {
  const s = JSON.stringify(msg);
  for (const m of r.members.values()) m.ws.send(s);
}
var broadcastState = (r) => emit(r, { t: "state", room: publicState(r) });
function removeMember(r, uid) {
  r.members.delete(uid);
  r.stage = r.stage.filter((x) => x !== uid);
  delete r.pos[uid];
  r.muted && r.muted.delete(uid);
  if (r.lobby) r.lobby.seats = r.lobby.seats.map((s) => s === uid ? null : s);
  if (r.members.size === 0) {
    r.game = null;
    r.lobby = null;
    r.chat = [];
  }
}
function handle(r, user, msg, now = Date.now()) {
  const uid = user.id;
  switch (msg.t) {
    case "chat": {
      const text = String(msg.text || "").trim().slice(0, 300);
      if (!text) return null;
      r.chat.push({ id: uid, name: user.name, text, at: now });
      return "state";
    }
    case "mic-on":
      if (r.stage.includes(uid)) return null;
      if (r.stage.length >= MAX_STAGE) return "stage-full";
      {
        const used = new Set(Object.values(r.pos));
        let want = Number(msg.seat) || 0;
        if (uid === r.ownerId && !used.has(0)) want = 0;
        else if (!(want >= 1 && want <= MAX_STAGE) || used.has(want) || r.locked.has(want)) {
          want = 0;
          for (let i = 1; i <= MAX_STAGE; i++) if (!used.has(i) && !r.locked.has(i)) {
            want = i;
            break;
          }
        }
        if (!want && !(uid === r.ownerId && !used.has(0))) return "stage-full";
        r.pos[uid] = want;
      }
      r.stage.push(uid);
      return "state";
    case "mic-off":
      r.stage = r.stage.filter((x) => x !== uid);
      delete r.pos[uid];
      r.muted && r.muted.delete(uid);
      return "state";
    case "mute-set": {
      const t = msg.target ? String(msg.target) : uid;
      if (t !== uid && !canMod(r, uid)) return "forbidden";
      if (!r.stage.includes(t)) return null;
      r.muted = r.muted || /* @__PURE__ */ new Set();
      if (msg.on) r.muted.add(t);
      else if (t === uid || canMod(r, uid)) r.muted.delete(t);
      return "state";
    }
    case "seat-lock":
    case "seat-unlock": {
      if (!canMod(r, uid)) return "forbidden";
      const n = Number(msg.seat);
      if (!(n >= 1 && n <= MAX_STAGE)) return null;
      if (msg.t === "seat-lock") {
        r.locked.add(n);
        const who = Object.keys(r.pos).find((k) => r.pos[k] === n);
        if (who) {
          r.stage = r.stage.filter((x) => x !== who);
          delete r.pos[who];
        }
      } else r.locked.delete(n);
      return "state";
    }
    case "party-start": {
      if (uid !== r.ownerId) return "forbidden";
      if ((user.lv || 1) < 10) return "level-low";
      const title = String(msg.title || "").trim().slice(0, 40) || "\u062D\u0641\u0644\u0629 " + r.name;
      const mins = Math.max(0, Math.min(Number(msg.minutes) || 0, 1440));
      if (mins === 0) {
        r.party = { title, since: now };
        r.plan = null;
      } else r.plan = { title, at: now + mins * 6e4 };
      return "state";
    }
    case "party-end":
      if (uid !== r.ownerId) return "forbidden";
      r.party = null;
      r.plan = null;
      return "state";
    case "set-bg":
      if (!canMod(r, uid)) return "forbidden";
      r.bg = Math.max(0, Math.min(5, Number(msg.bg) | 0));
      return "state";
    case "set-notice":
      if (!canMod(r, uid)) return "forbidden";
      r.notice = String(msg.text || "").slice(0, 200);
      return "state";
    case "rename-room":
      if (uid !== r.ownerId) return "forbidden";
      {
        const n = String(msg.name || "").trim().slice(0, 40);
        if (n) {
          r.name = n;
          save(r);
        }
      }
      return "state";
    case "stage-remove":
      if (!canMod(r, uid)) return "forbidden";
      if (msg.target === r.ownerId && uid !== r.ownerId) return "forbidden";
      r.stage = r.stage.filter((x) => x !== msg.target);
      delete r.pos[msg.target];
      return "state";
    case "kick": {
      if (!canMod(r, uid)) return "forbidden";
      const t = msg.target;
      if (t === r.ownerId || t === uid) return "forbidden";
      if (roleOf(r, t) === "mod" && uid !== r.ownerId) return "forbidden";
      if (msg.minutes === "perm") {
        if (uid !== r.ownerId) return "forbidden";
        r.banned.add(t);
        (r.bannedNames ||= {})[t] = r.members.get(t)?.user.name || "\u0645\u0633\u062A\u062E\u062F\u0645";
        save(r);
      } else r.kicked.set(t, now + Math.min(Math.max(Number(msg.minutes) || 10, 1), 1440) * 6e4);
      return { kick: t };
    }
    case "unban":
      if (uid !== r.ownerId) return "forbidden";
      r.banned.delete(String(msg.target));
      save(r);
      return "state";
    case "mod-add":
      if (uid !== r.ownerId) return "forbidden";
      if (r.members.has(msg.target) && msg.target !== uid) {
        r.mods.add(msg.target);
        save(r);
      }
      return "state";
    case "mod-remove":
      if (uid !== r.ownerId) return "forbidden";
      r.mods.delete(msg.target);
      save(r);
      return "state";
    case "lobby-open": {
      if (!canMod(r, uid)) return "forbidden";
      if (r.game) return "busy";
      const size = msg.size === 2 ? 2 : 4;
      r.lobby = { game: "ludo", size, seats: Array(4).fill(null) };
      r.chat.push({ id: uid, name: user.name, text: "\u063A\u064A\u0651\u0631 \u0646\u0648\u0639 \u0627\u0644\u063A\u0631\u0641\u0629 \u0625\u0644\u0649 \u0644\u0648\u062F\u0648", sys: true, at: now });
      return "state";
    }
    case "lobby-close":
      if (!canMod(r, uid)) return "forbidden";
      if (r.lobby) r.chat.push({ id: uid, name: user.name, text: "\u063A\u064A\u0651\u0631 \u0646\u0648\u0639 \u0627\u0644\u063A\u0631\u0641\u0629 \u0625\u0644\u0649 \u062F\u0631\u062F\u0634\u0629", sys: true, at: now });
      r.lobby = null;
      return "state";
    case "sit": {
      if (!r.lobby) return "no-lobby";
      const allowed = r.lobby.size === 2 ? [0, 2] : [0, 1, 2, 3];
      if (!allowed.includes(msg.seat) || r.lobby.seats[msg.seat]) return "taken";
      r.lobby.seats = r.lobby.seats.map((s) => s === uid ? null : s);
      r.lobby.seats[msg.seat] = uid;
      return "state";
    }
    case "stand":
      if (r.lobby) r.lobby.seats = r.lobby.seats.map((s) => s === uid ? null : s);
      return "state";
    case "start": {
      if (!canMod(r, uid)) return "forbidden";
      if (!r.lobby) return "no-lobby";
      const seats = [0, 1, 2, 3].filter((i) => r.lobby.seats[i]);
      if (seats.length !== r.lobby.size) return "not-full";
      r.game = { engine: createGame(seats), players: Object.fromEntries(seats.map((s) => [s, r.lobby.seats[s]])), last: null };
      r.lobby = null;
      return "state";
    }
    case "roll": {
      const g = r.game;
      if (!g) return "no-game";
      if (g.players[g.engine.turn] !== uid) return "not-turn";
      const value = 1 + Math.floor(Math.random() * 6);
      try {
        roll(g.engine, g.engine.turn, value);
      } catch {
        return "illegal";
      }
      g.last = value;
      return "state";
    }
    case "move": {
      const g = r.game;
      if (!g) return "no-game";
      const seat = g.engine.turn;
      if (g.players[seat] !== uid) return "not-turn";
      try {
        move(g.engine, seat, msg.pawn);
      } catch {
        return "illegal";
      }
      return "state";
    }
    case "end-game":
      if (!canMod(r, uid)) return "forbidden";
      r.game = null;
      return "state";
    default:
      return "unknown";
  }
}

// index.js
var DIST = fileURLToPath(new URL("./dist/", import.meta.url));
var TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css" };
var FB = process.env.FIREBASE_PROJECT_ID ? { projectId: process.env.FIREBASE_PROJECT_ID, apiKey: process.env.FIREBASE_API_KEY || "", authDomain: process.env.FIREBASE_AUTH_DOMAIN || `${process.env.FIREBASE_PROJECT_ID}.firebaseapp.com` } : null;
var json = (res, code, body) => {
  res.statusCode = code;
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify(body));
};
var ADMINS = new Set((process.env.ADMIN_IDS || "").split(",").map((x) => x.trim()).filter(Boolean));
var readBody = (req) => new Promise((ok) => {
  let b = "";
  req.on("data", (c) => {
    b += c;
    if (b.length > 9e4) req.destroy();
  });
  req.on("end", () => {
    try {
      ok(JSON.parse(b || "{}"));
    } catch {
      ok({});
    }
  });
});
function idOptions(uid, lo) {
  const week = Math.floor(Date.now() / (7 * 864e5));
  let s = 0;
  for (const ch of uid + week) s = s * 31 + ch.charCodeAt(0) >>> 0;
  const rnd = () => (s = s * 1664525 + 1013904223 >>> 0) / 4294967296;
  const pool = /* @__PURE__ */ new Set();
  for (let L = lo; L <= 8; L++) {
    for (let d = 1; d <= 9; d++) pool.add(String(d).repeat(L));
    for (let a = 1; a + L <= 10; a++) pool.add("0123456789".slice(a, a + L));
    pool.add("1" + "0".repeat(L - 1));
    pool.add("5" + "0".repeat(L - 1));
    for (let d = 1; d <= 9; d++) {
      const h = String(d).repeat(Math.ceil(L / 2)) + String((d % 9) + 1).repeat(Math.floor(L / 2));
      pool.add(h);
      const m = String(d).repeat(Math.floor(L / 2)) + "0".repeat(L - Math.floor(L / 2));
      if (m[0] !== "0") pool.add(m);
    }
  }
  const all = [...pool].filter((v) => /^[1-9]\d{3,7}$/.test(v) && v.length >= lo);
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all.slice(0, 12);
}
var groupChats = /* @__PURE__ */ new Map();
var lastChat = /* @__PURE__ */ new Map();
var profileOf = (id) => {
  const p = db.profile(id);
  if (!p) return null;
  const rs = db.rankState(id);
  const admin = ADMINS.has(id);
  const xp = xpOf(p.sent, p.charged);
  const lv = Math.max(levelOf(xp), admin ? 10 : 1);
  const fam = db.familyOf(id);
  return { ...p, admin, xp, lv, lvFrom: xpForLevel(lv), lvTo: xpForLevel(lv + 1), rk: rs.rank, rpts: rs.rpts, wcharge: rs.wcharge, wend: rs.wstart + WINDOW, keep: keepOf(rs.rank), rankWarn: rankWarn(rs, Date.now()), shownRk: p.frame == null ? rs.rank : Math.min(p.frame, rs.rank), idMin: minIdLen(p.charged), family: fam ? { id: fam.id, name: fam.name, own: fam.owner_id === id, points: fam.points } : null };
};
var refresh = (u) => {
  const p = profileOf(u.id);
  if (p) {
    u.lv = p.lv;
    u.rk = p.shownRk;
    u.pid = p.pubId;
    u.av = p.avV;
  }
  return p;
};
var TEST = process.env.TEST_MODE !== "0";
async function api(req, res) {
  let nm = "";
  try {
    nm = decodeURIComponent(String(req.headers["x-name"] || "")).trim().slice(0, 20);
  } catch {
  }
  if (db.isBanned(String(req.headers["x-id"] || ""))) return json(res, 401, { error: "auth" });
  const me = String(req.headers["x-secret"] || "").length >= 16 ? db.authenticate(String(req.headers["x-id"] || ""), String(req.headers["x-secret"] || ""), nm) : null;
  if (!me || db.isBanned(me.id)) return json(res, 401, { error: "auth" });
  const url = req.url.split("?")[0];
  const body = req.method === "POST" ? await readBody(req) : {};
  if (url === "/api/me") return json(res, 200, { ...profileOf(me.id), name: me.name, admin: ADMINS.has(me.id) });
  if (url === "/api/me/avatar") {
    const d = String(body.img || "");
    if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(d) || d.length > 8e4) return json(res, 400, { error: "bad-image" });
    db.setAvatar(me.id, d);
    return json(res, 200, { ok: true });
  }
  if (url === "/api/wallet/charge") {
    const n = Number(body.amount);
    if (!TEST || !PACKS.includes(n)) return json(res, 400, { error: "bad-pack" });
    db.charge(me.id, n);
    return json(res, 200, profileOf(me.id));
  }
  if (url === "/api/me/frame") {
    const p = profileOf(me.id);
    const f = Number(body.frame);
    if (!Number.isInteger(f) || f < -1 || f > p.rk) return json(res, 400, { error: "locked" });
    db.setFrame(me.id, f);
    return json(res, 200, profileOf(me.id));
  }
  if (url === "/api/me/id-options") {
    const p = profileOf(me.id);
    if (!p.idMin) return json(res, 200, { locked: true, need: 1 });
    return json(res, 200, { locked: false, cur: p.pubId, options: idOptions(me.id, p.idMin).filter((v) => !db.pubIdTaken(v, me.id)) });
  }
  if (url === "/api/me/id") {
    const p = profileOf(me.id);
    const v = String(body.id || "").trim();
    const lo = p.idMin;
    if (!lo) return json(res, 403, { error: "need-charge" });
    if (!/^[1-9]\d{3,7}$/.test(v) || v.length < lo || !idOptions(me.id, lo).includes(v)) return json(res, 400, { error: "bad-id", min: lo });
    if (!TEST && p.idChanged && Date.now() - p.idChanged < 30 * 864e5) return json(res, 429, { error: "too-soon" });
    if (!db.setPubId(me.id, v, Date.now())) return json(res, 409, { error: "taken" });
    return json(res, 200, profileOf(me.id));
  }
  if (url === "/api/ranks") return json(res, 200, db.top(body.t === "sent" || req.url.includes("t=sent") ? "sent" : req.url.includes("t=charged") ? "charged" : "received"));
  if (url === "/api/families") return json(res, 200, db.families());
  if (url === "/api/family/create") {
    const p = profileOf(me.id);
    const name = String(body.name || "").trim().slice(0, 24);
    if (!name) return json(res, 400, { error: "bad-name" });
    if (db.familyOf(me.id)) return json(res, 409, { error: "in-family" });
    if (p.lv < 5 || p.charged < 1e3) return json(res, 403, { error: "need-level", needLv: 5, needCharge: 1e3 });
    if (!db.spend(me.id, 500)) return json(res, 402, { error: "no-balance", need: 500 });
    const id = db.createFamily(me.id, name);
    if (!id) {
      db.charge(me.id, 0);
      return json(res, 409, { error: "name-taken" });
    }
    return json(res, 200, { id });
  }
  if (url === "/api/family/join") {
    if (db.familyOf(me.id)) return json(res, 409, { error: "in-family" });
    const j = db.joinFamily(me.id, Number(body.id));
    if (j === "banned") return json(res, 403, { error: "banned" });
    return json(res, j ? 200 : 404, { ok: !!j });
  }
  if (url === "/api/family/leave") {
    const f = db.familyOf(me.id);
    if (f && f.owner_id === me.id) {
      db.deleteFamily(f.id);
      groupChats.delete("family-" + f.id);
      return json(res, 200, { ok: true, deleted: true });
    }
    db.leaveFamily(me.id);
    return json(res, 200, { ok: true });
  }
  if (url === "/api/family/members") {
    const f = db.familyOf(me.id);
    return json(res, 200, f ? { ...f, members: db.familyMembers(f.id) } : null);
  }
  if (url === "/api/chat/list" || url === "/api/chat/send") {
    const k = String(body.k || "");
    let fid = null;
    if (k !== "public") {
      const m = /^family-(\d+)$/.exec(k);
      const f = db.familyOf(me.id);
      if (!m || !f || String(f.id) !== m[1]) return json(res, 403, { error: "forbidden" });
      fid = f.id;
    }
    const arr = groupChats.get(k) || [];
    if (url === "/api/chat/send") {
      const text = String(body.text || "").trim().slice(0, 300);
      const now = Date.now();
      if (!text) return json(res, 400, { error: "empty" });
      if (now - (lastChat.get(me.id) || 0) < 800) return json(res, 429, { error: "rate" });
      lastChat.set(me.id, now);
      const p = db.profile(me.id);
      arr.push({ n: (arr.at(-1)?.n || 0) + 1, id: me.id, name: me.name, av: p?.avV || 0, text, at: now });
      while (arr.length > 100) arr.shift();
      groupChats.set(k, arr);
    }
    const since = Number(body.since) || 0;
    return json(res, 200, { list: arr.filter((x) => x.n > since).slice(-100) });
  }
  if (url === "/api/room/image") {
    const r = findByOwner(me.id);
    if (!r) return json(res, 404, { error: "no-room" });
    const d = String(body.img || "");
    if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(d) || d.length > 8e4) return json(res, 400, { error: "bad-image" });
    r.img = d;
    r.iv = (r.iv || 0) + 1;
    broadcastState(r);
    return json(res, 200, { ok: true, iv: r.iv });
  }
  if (url === "/api/me/rename") {
    const n = String(body.name || "").trim().slice(0, 20);
    if (!n) return json(res, 400, { error: "bad-name" });
    db.rename(me.id, n);
    return json(res, 200, { name: n });
  }
  if (url === "/api/me/delete") {
    deleteRoomsOf(me.id);
    db.removeUser(me.id);
    return json(res, 200, { ok: true });
  }
  if (!ADMINS.has(me.id)) return json(res, 403, { error: "forbidden" });
  if (url === "/api/admin/stats") return json(res, 200, { ...db.stats(), online: wss.clients.size });
  if (url === "/api/admin/users") return json(res, 200, db.listUsers());
  if (url === "/api/admin/rooms") return json(res, 200, adminRooms());
  if (url === "/api/admin/ban" && body.id && body.id !== me.id) {
    db.setBanned(String(body.id), !!body.banned);
    return json(res, 200, { ok: true });
  }
  if (url === "/api/admin/close-room") return json(res, 200, { ok: closeRoom(String(body.id)) });
  return json(res, 404, { error: "not-found" });
}
var server = http.createServer((req, res) => {
  if (req.url.split("?")[0] === "/api/me" || req.url.startsWith("/api/me/") || req.url.startsWith("/api/wallet") || req.url.startsWith("/api/ranks") || req.url.startsWith("/api/famil") || req.url.startsWith("/api/family") || req.url.startsWith("/api/chat/") || req.url.startsWith("/api/room/") || req.url.startsWith("/api/admin/")) return api(req, res);
  if (req.url.startsWith("/api/room-img/")) {
    const r = getRoom(decodeURIComponent(req.url.split("?")[0].slice(14)));
    const m = r && r.img && /^data:(image\/[a-z]+);base64,(.+)$/.exec(r.img);
    if (!m) {
      res.statusCode = 404;
      return res.end();
    }
    res.setHeader("content-type", m[1]);
    res.setHeader("cache-control", "public, max-age=31536000, immutable");
    return res.end(Buffer.from(m[2], "base64"));
  }
  if (req.url.startsWith("/api/avatar/")) {
    const d = db.getAvatar(decodeURIComponent(req.url.split("?")[0].slice(12)));
    const m = d && /^data:(image\/[a-z]+);base64,(.+)$/.exec(d);
    if (!m) {
      res.statusCode = 404;
      return res.end();
    }
    res.setHeader("content-type", m[1]);
    res.setHeader("cache-control", "public, max-age=31536000, immutable");
    return res.end(Buffer.from(m[2], "base64"));
  }
  if (req.url === "/api/config") return json(res, 200, { firebase: FB });
  if (req.url === "/api/login" && req.method === "POST") {
    let body = "";
    req.on("data", (c) => {
      body += c;
      if (body.length > 8192) req.destroy();
    });
    req.on("end", async () => {
      try {
        if (!FB) return json(res, 503, { error: "login-not-configured" });
        const { idToken, name, secret } = JSON.parse(body);
        if (String(secret || "").length < 16) return json(res, 400, { error: "bad-secret" });
        const who = await verifyIdToken(idToken, FB.projectId);
        const clean = String(name || "").trim().slice(0, 20) || String(who.dname || "").trim().slice(0, 20);
        const u = db.login(who.uid, who.provider, clean, secret, crypto2.randomUUID());
        if (!u) return json(res, 200, { needName: true });
        try {
          if (who.picture && /^https:\/\//.test(who.picture) && !db.getAvatar(u.id)) {
            const pr = await fetch(who.picture, { signal: AbortSignal.timeout(4e3) });
            const ct = (pr.headers.get("content-type") || "").split(";")[0];
            const buf = Buffer.from(await pr.arrayBuffer());
            if (pr.ok && /^image\/(jpeg|png|webp)$/.test(ct) && buf.length < 58e3) db.setAvatar(u.id, `data:${ct};base64,${buf.toString("base64")}`);
          }
        } catch {
        }
        json(res, 200, { id: u.id, name: u.name });
      } catch {
        json(res, 401, { error: "invalid-token" });
      }
    });
    return;
  }
  if (req.url === "/api/rooms") {
    res.setHeader("content-type", "application/json");
    res.setHeader("access-control-allow-origin", "*");
    return res.end(JSON.stringify(listRooms()));
  }
  const path = normalize(req.url.split("?")[0]).replace(/^(\.\.[\/\\])+/, "");
  const file = path === "/" || !extname(path) ? "index.html" : path;
  const emb = globalThis.__ASSETS__;
  if (emb) {
    const e = emb["/" + file.replace(/^\//, "")];
    if (!e) {
      res.statusCode = 404;
      return res.end();
    }
    res.setHeader("content-type", TYPES[extname(file)] || "application/octet-stream");
    return res.end(e);
  }
  readFile(join(DIST, file)).then((b) => {
    res.setHeader("content-type", TYPES[extname(file)] || "application/octet-stream");
    res.end(b);
  }).catch(() => {
    res.statusCode = 404;
    res.end();
  });
});
var db = openDb();
useStore(db);
var wss = new import_websocket_server.default({ server, path: "/ws", maxPayload: 16 * 1024 });
var send = (ws, m) => ws.readyState === 1 && ws.send(JSON.stringify(m));
wss.on("connection", (ws) => {
  let user = null, room = null, hits = [];
  ws.on("message", (raw) => {
    const now = Date.now();
    hits = hits.filter((t) => now - t < 5e3);
    hits.push(now);
    if (hits.length > 60) return send(ws, { t: "error", code: "rate" });
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    if (msg.t === "hello") {
      const id = String(msg.id || "").slice(0, 40), secret = String(msg.secret || ""), name = String(msg.name || "").trim().slice(0, 20);
      if (!id || !name || secret.length < 16) return send(ws, { t: "error", code: "bad-hello" });
      if (db.isBanned(id)) return send(ws, { t: "error", code: "account-banned" });
      user = db.authenticate(id, secret, name);
      if (!user) return send(ws, { t: "error", code: "auth" });
      db.touch(id);
      refresh(user);
      return send(ws, { t: "hello-ok", name: user.name });
    }
    if (!user) return send(ws, { t: "error", code: "no-hello" });
    if (msg.t === "create") {
      const r = findByOwner(user.id) || createRoom(user, msg.name);
      return send(ws, { t: "created", id: r.id, existing: !!findByOwner(user.id) });
    }
    if (msg.t === "join") {
      const r = getRoom(String(msg.id));
      if (!r) return send(ws, { t: "error", code: "no-room" });
      const why = canJoin(r, user.id, now);
      if (why) return send(ws, { t: "error", code: why });
      const old = r.members.get(user.id);
      if (old) {
        old.ws.close();
      }
      room = r;
      ws.__room = r;
      refresh(user);
      r.members.set(user.id, { ws, user });
      announceJoin(r, user, now);
      send(ws, { t: "joined", me: user.id });
      broadcastState(r);
      for (const m of r.members.values()) if (m.user.id !== user.id) send(m.ws, { t: "peer-joined", id: user.id });
      return;
    }
    if (!room) return;
    if (msg.t === "gift") {
      const g = GIFTS.find((x) => x.id === msg.gift);
      const qty = Math.max(1, Math.min(Number(msg.qty) | 0 || 1, 99));
      if (!g) return;
      const targets = msg.to === "all" ? room.stage.filter((x) => TEST || x !== user.id) : [String(msg.to)];
      const valid = targets.filter((t) => room.members.has(t) && (TEST || t !== user.id));
      if (!valid.length) return send(ws, { t: "error", code: "no-target" });
      const total = g.p * qty * valid.length;
      if (!db.spend(user.id, total)) return send(ws, { t: "error", code: "no-balance" });
      for (const t of valid) {
        const v = g.p * qty;
        db.receive(t, v, Math.floor(v * 0.3));
        room.hearts[t] = (room.hearts[t] || 0) + v;
        room.total += v;
        db.addFamilyPoints(user.id, v);
        const tm = room.members.get(t);
        const ev = { t: "gift", gift: g.id, qty, from: user.id, fromName: user.name, to: t, toName: tm.user.name };
        for (const m of room.members.values()) send(m.ws, ev);
        if (g.tier === 3) for (const c of wss.clients) {
          if (c.__room && c.__room !== room && !c.__room.game) send(c, { t: "big", gift: g.id, fromName: user.name, toName: tm.user.name, roomId: room.id, roomName: room.name });
        }
      }
      refresh(user);
      const p = profileOf(user.id);
      send(ws, { t: "wallet", pearls: p.pearls, lv: p.lv });
      return broadcastState(room);
    }
    if (msg.t === "mic-invite") {
      if (roleOf(room, user.id) === "member") return;
      const tm = room.members.get(String(msg.target));
      if (tm) send(tm.ws, { t: "mic-invite", from: user.name });
      return;
    }
    if (msg.t === "rtc") {
      const peer = room.members.get(msg.to);
      if (peer) send(peer.ws, { t: "rtc", from: user.id, data: msg.data });
      return;
    }
    if (msg.t === "leave") {
      removeMember(room, user.id);
      const r = room;
      room = null;
      ws.__room = null;
      if (r.members.size) broadcastState(r);
      return;
    }
    const res = handle(room, user, msg, now);
    if (res === "state") broadcastState(room);
    else if (res && res.kick) {
      const m = room.members.get(res.kick);
      if (m) {
        send(m.ws, { t: "kicked" });
        removeMember(room, res.kick);
        m.ws.close();
      }
      broadcastState(room);
    } else if (res) send(ws, { t: "error", code: res });
  });
  ws.on("close", () => {
    if (!room) return;
    const cur = room.members.get(user.id);
    if (cur && cur.ws === ws) {
      removeMember(room, user.id);
      if (room.members.size) broadcastState(room);
    }
  });
});
var port = process.env.PORT || 8787;
server.listen(port, () => console.log("server on", port));
setInterval(() => {
  try {
    db.sweepRanks();
  } catch {
  }
}, 36e5).unref();
