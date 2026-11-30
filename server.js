import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url); globalThis.__ASSETS__ = {"/index.html":"<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<title>قيم بيس</title>\n<link href=\"https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">\n</head>\n<body><div id=\"root\"></div><link rel=\"stylesheet\" href=\"/app.css\"><script src=\"/app.js\"></script></body>\n</html>\n","/app.js":"(()=>{var Zm=Object.create;var Ho=Object.defineProperty;var Lm=Object.getOwnPropertyDescriptor;var Vm=Object.getOwnPropertyNames;var km=Object.getPrototypeOf,Km=Object.prototype.hasOwnProperty;var gl=(t,l)=>()=>{try{return l||t((l={exports:{}}).exports,l),l.exports}catch(a){throw l=0,a}};var Jm=(t,l,a,e)=>{if(l&&typeof l==\"object\"||typeof l==\"function\")for(let n of Vm(l))!Km.call(t,n)&&n!==a&&Ho(t,n,{get:()=>l[n],enumerable:!(e=Lm(l,n))||e.enumerable});return t};var mt=(t,l,a)=>(a=t!=null?Zm(km(t)):{},Jm(l||!t||!t.__esModule?Ho(a,\"default\",{value:t,enumerable:!0}):a,t));var Zo=gl(at=>{\"use strict\";function Gi(t,l){var a=t.length;t.push(l);t:for(;0<a;){var e=a-1>>>1,n=t[e];if(0<Fn(n,l))t[e]=l,t[a]=n,a=e;else break t}}function bl(t){return t.length===0?null:t[0]}function Pn(t){if(t.length===0)return null;var l=t[0],a=t.pop();if(a!==l){t[0]=a;t:for(var e=0,n=t.length,u=n>>>1;e<u;){var i=2*(e+1)-1,c=t[i],f=i+1,s=t[f];if(0>Fn(c,a))f<n&&0>Fn(s,c)?(t[e]=s,t[f]=a,e=f):(t[e]=c,t[i]=a,e=i);else if(f<n&&0>Fn(s,a))t[e]=s,t[f]=a,e=f;else break t}}return l}function Fn(t,l){var a=t.sortIndex-l.sortIndex;return a!==0?a:t.id-l.id}at.unstable_now=void 0;typeof performance==\"object\"&&typeof performance.now==\"function\"?(Ro=performance,at.unstable_now=function(){return Ro.now()}):(Bi=Date,Bo=Bi.now(),at.unstable_now=function(){return Bi.now()-Bo});var Ro,Bi,Bo,Tl=[],kl=[],Wm=1,tl=null,Ot=3,ji=!1,Le=!1,Ve=!1,Xi=!1,Go=typeof setTimeout==\"function\"?setTimeout:null,jo=typeof clearTimeout==\"function\"?clearTimeout:null,qo=typeof setImmediate<\"u\"?setImmediate:null;function In(t){for(var l=bl(kl);l!==null;){if(l.callback===null)Pn(kl);else if(l.startTime<=t)Pn(kl),l.sortIndex=l.expirationTime,Gi(Tl,l);else break;l=bl(kl)}}function wi(t){if(Ve=!1,In(t),!Le)if(bl(Tl)!==null)Le=!0,Ja||(Ja=!0,Ka());else{var l=bl(kl);l!==null&&Qi(wi,l.startTime-t)}}var Ja=!1,ke=-1,Xo=5,wo=-1;function Qo(){return Xi?!0:!(at.unstable_now()-wo<Xo)}function qi(){if(Xi=!1,Ja){var t=at.unstable_now();wo=t;var l=!0;try{t:{Le=!1,Ve&&(Ve=!1,jo(ke),ke=-1),ji=!0;var a=Ot;try{l:{for(In(t),tl=bl(Tl);tl!==null&&!(tl.expirationTime>t&&Qo());){var e=tl.callback;if(typeof e==\"function\"){tl.callback=null,Ot=tl.priorityLevel;var n=e(tl.expirationTime<=t);if(t=at.unstable_now(),typeof n==\"function\"){tl.callback=n,In(t),l=!0;break l}tl===bl(Tl)&&Pn(Tl),In(t)}else Pn(Tl);tl=bl(Tl)}if(tl!==null)l=!0;else{var u=bl(kl);u!==null&&Qi(wi,u.startTime-t),l=!1}}break t}finally{tl=null,Ot=a,ji=!1}l=void 0}}finally{l?Ka():Ja=!1}}}var Ka;typeof qo==\"function\"?Ka=function(){qo(qi)}:typeof MessageChannel<\"u\"?(Yi=new MessageChannel,Yo=Yi.port2,Yi.port1.onmessage=qi,Ka=function(){Yo.postMessage(null)}):Ka=function(){Go(qi,0)};var Yi,Yo;function Qi(t,l){ke=Go(function(){t(at.unstable_now())},l)}at.unstable_IdlePriority=5;at.unstable_ImmediatePriority=1;at.unstable_LowPriority=4;at.unstable_NormalPriority=3;at.unstable_Profiling=null;at.unstable_UserBlockingPriority=2;at.unstable_cancelCallback=function(t){t.callback=null};at.unstable_forceFrameRate=function(t){0>t||125<t?console.error(\"forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported\"):Xo=0<t?Math.floor(1e3/t):5};at.unstable_getCurrentPriorityLevel=function(){return Ot};at.unstable_next=function(t){switch(Ot){case 1:case 2:case 3:var l=3;break;default:l=Ot}var a=Ot;Ot=l;try{return t()}finally{Ot=a}};at.unstable_requestPaint=function(){Xi=!0};at.unstable_runWithPriority=function(t,l){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=Ot;Ot=t;try{return l()}finally{Ot=a}};at.unstable_scheduleCallback=function(t,l,a){var e=at.unstable_now();switch(typeof a==\"object\"&&a!==null?(a=a.delay,a=typeof a==\"number\"&&0<a?e+a:e):a=e,t){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=a+n,t={id:Wm++,callback:l,priorityLevel:t,startTime:a,expirationTime:n,sortIndex:-1},a>e?(t.sortIndex=a,Gi(kl,t),bl(Tl)===null&&t===bl(kl)&&(Ve?(jo(ke),ke=-1):Ve=!0,Qi(wi,a-e))):(t.sortIndex=n,Gi(Tl,t),Le||ji||(Le=!0,Ja||(Ja=!0,Ka()))),t};at.unstable_shouldYield=Qo;at.unstable_wrapCallback=function(t){var l=Ot;return function(){var a=Ot;Ot=l;try{return t.apply(this,arguments)}finally{Ot=a}}}});var Vo=gl((Sg,Lo)=>{\"use strict\";Lo.exports=Zo()});var as=gl(C=>{\"use strict\";var Vi=Symbol.for(\"react.transitional.element\"),$m=Symbol.for(\"react.portal\"),Fm=Symbol.for(\"react.fragment\"),Im=Symbol.for(\"react.strict_mode\"),Pm=Symbol.for(\"react.profiler\"),t1=Symbol.for(\"react.consumer\"),l1=Symbol.for(\"react.context\"),a1=Symbol.for(\"react.forward_ref\"),e1=Symbol.for(\"react.suspense\"),n1=Symbol.for(\"react.memo\"),$o=Symbol.for(\"react.lazy\"),u1=Symbol.for(\"react.activity\"),ko=Symbol.iterator;function i1(t){return t===null||typeof t!=\"object\"?null:(t=ko&&t[ko]||t[\"@@iterator\"],typeof t==\"function\"?t:null)}var Fo={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Io=Object.assign,Po={};function $a(t,l,a){this.props=t,this.context=l,this.refs=Po,this.updater=a||Fo}$a.prototype.isReactComponent={};$a.prototype.setState=function(t,l){if(typeof t!=\"object\"&&typeof t!=\"function\"&&t!=null)throw Error(\"takes an object of state variables to update or a function which returns an object of state variables.\");this.updater.enqueueSetState(this,t,l,\"setState\")};$a.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,\"forceUpdate\")};function ts(){}ts.prototype=$a.prototype;function ki(t,l,a){this.props=t,this.context=l,this.refs=Po,this.updater=a||Fo}var Ki=ki.prototype=new ts;Ki.constructor=ki;Io(Ki,$a.prototype);Ki.isPureReactComponent=!0;var Ko=Array.isArray;function Li(){}var F={H:null,A:null,T:null,S:null},ls=Object.prototype.hasOwnProperty;function Ji(t,l,a){var e=a.ref;return{$$typeof:Vi,type:t,key:l,ref:e!==void 0?e:null,props:a}}function c1(t,l){return Ji(t.type,l,t.props)}function Wi(t){return typeof t==\"object\"&&t!==null&&t.$$typeof===Vi}function f1(t){var l={\"=\":\"=0\",\":\":\"=2\"};return\"$\"+t.replace(/[=:]/g,function(a){return l[a]})}var Jo=/\\/+/g;function Zi(t,l){return typeof t==\"object\"&&t!==null&&t.key!=null?f1(\"\"+t.key):l.toString(36)}function o1(t){switch(t.status){case\"fulfilled\":return t.value;case\"rejected\":throw t.reason;default:switch(typeof t.status==\"string\"?t.then(Li,Li):(t.status=\"pending\",t.then(function(l){t.status===\"pending\"&&(t.status=\"fulfilled\",t.value=l)},function(l){t.status===\"pending\"&&(t.status=\"rejected\",t.reason=l)})),t.status){case\"fulfilled\":return t.value;case\"rejected\":throw t.reason}}throw t}function Wa(t,l,a,e,n){var u=typeof t;(u===\"undefined\"||u===\"boolean\")&&(t=null);var i=!1;if(t===null)i=!0;else switch(u){case\"bigint\":case\"string\":case\"number\":i=!0;break;case\"object\":switch(t.$$typeof){case Vi:case $m:i=!0;break;case $o:return i=t._init,Wa(i(t._payload),l,a,e,n)}}if(i)return n=n(t),i=e===\"\"?\".\"+Zi(t,0):e,Ko(n)?(a=\"\",i!=null&&(a=i.replace(Jo,\"$&/\")+\"/\"),Wa(n,l,a,\"\",function(s){return s})):n!=null&&(Wi(n)&&(n=c1(n,a+(n.key==null||t&&t.key===n.key?\"\":(\"\"+n.key).replace(Jo,\"$&/\")+\"/\")+i)),l.push(n)),1;i=0;var c=e===\"\"?\".\":e+\":\";if(Ko(t))for(var f=0;f<t.length;f++)e=t[f],u=c+Zi(e,f),i+=Wa(e,l,a,u,n);else if(f=i1(t),typeof f==\"function\")for(t=f.call(t),f=0;!(e=t.next()).done;)e=e.value,u=c+Zi(e,f++),i+=Wa(e,l,a,u,n);else if(u===\"object\"){if(typeof t.then==\"function\")return Wa(o1(t),l,a,e,n);throw l=String(t),Error(\"Objects are not valid as a React child (found: \"+(l===\"[object Object]\"?\"object with keys {\"+Object.keys(t).join(\", \")+\"}\":l)+\"). If you meant to render a collection of children, use an array instead.\")}return i}function tu(t,l,a){if(t==null)return t;var e=[],n=0;return Wa(t,e,\"\",\"\",function(u){return l.call(a,u,n++)}),e}function s1(t){if(t._status===-1){var l=t._result;l=l(),l.then(function(a){(t._status===0||t._status===-1)&&(t._status=1,t._result=a)},function(a){(t._status===0||t._status===-1)&&(t._status=2,t._result=a)}),t._status===-1&&(t._status=0,t._result=l)}if(t._status===1)return t._result.default;throw t._result}var Wo=typeof reportError==\"function\"?reportError:function(t){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var l=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof t==\"object\"&&t!==null&&typeof t.message==\"string\"?String(t.message):String(t),error:t});if(!window.dispatchEvent(l))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",t);return}console.error(t)},d1={map:tu,forEach:function(t,l,a){tu(t,function(){l.apply(this,arguments)},a)},count:function(t){var l=0;return tu(t,function(){l++}),l},toArray:function(t){return tu(t,function(l){return l})||[]},only:function(t){if(!Wi(t))throw Error(\"React.Children.only expected to receive a single React element child.\");return t}};C.Activity=u1;C.Children=d1;C.Component=$a;C.Fragment=Fm;C.Profiler=Pm;C.PureComponent=ki;C.StrictMode=Im;C.Suspense=e1;C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F;C.__COMPILER_RUNTIME={__proto__:null,c:function(t){return F.H.useMemoCache(t)}};C.cache=function(t){return function(){return t.apply(null,arguments)}};C.cacheSignal=function(){return null};C.cloneElement=function(t,l,a){if(t==null)throw Error(\"The argument must be a React element, but you passed \"+t+\".\");var e=Io({},t.props),n=t.key;if(l!=null)for(u in l.key!==void 0&&(n=\"\"+l.key),l)!ls.call(l,u)||u===\"key\"||u===\"__self\"||u===\"__source\"||u===\"ref\"&&l.ref===void 0||(e[u]=l[u]);var u=arguments.length-2;if(u===1)e.children=a;else if(1<u){for(var i=Array(u),c=0;c<u;c++)i[c]=arguments[c+2];e.children=i}return Ji(t.type,n,e)};C.createContext=function(t){return t={$$typeof:l1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:t1,_context:t},t};C.createElement=function(t,l,a){var e,n={},u=null;if(l!=null)for(e in l.key!==void 0&&(u=\"\"+l.key),l)ls.call(l,e)&&e!==\"key\"&&e!==\"__self\"&&e!==\"__source\"&&(n[e]=l[e]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var c=Array(i),f=0;f<i;f++)c[f]=arguments[f+2];n.children=c}if(t&&t.defaultProps)for(e in i=t.defaultProps,i)n[e]===void 0&&(n[e]=i[e]);return Ji(t,u,n)};C.createRef=function(){return{current:null}};C.forwardRef=function(t){return{$$typeof:a1,render:t}};C.isValidElement=Wi;C.lazy=function(t){return{$$typeof:$o,_payload:{_status:-1,_result:t},_init:s1}};C.memo=function(t,l){return{$$typeof:n1,type:t,compare:l===void 0?null:l}};C.startTransition=function(t){var l=F.T,a={};F.T=a;try{var e=t(),n=F.S;n!==null&&n(a,e),typeof e==\"object\"&&e!==null&&typeof e.then==\"function\"&&e.then(Li,Wo)}catch(u){Wo(u)}finally{l!==null&&a.types!==null&&(l.types=a.types),F.T=l}};C.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()};C.use=function(t){return F.H.use(t)};C.useActionState=function(t,l,a){return F.H.useActionState(t,l,a)};C.useCallback=function(t,l){return F.H.useCallback(t,l)};C.useContext=function(t){return F.H.useContext(t)};C.useDebugValue=function(){};C.useDeferredValue=function(t,l){return F.H.useDeferredValue(t,l)};C.useEffect=function(t,l){return F.H.useEffect(t,l)};C.useEffectEvent=function(t){return F.H.useEffectEvent(t)};C.useId=function(){return F.H.useId()};C.useImperativeHandle=function(t,l,a){return F.H.useImperativeHandle(t,l,a)};C.useInsertionEffect=function(t,l){return F.H.useInsertionEffect(t,l)};C.useLayoutEffect=function(t,l){return F.H.useLayoutEffect(t,l)};C.useMemo=function(t,l){return F.H.useMemo(t,l)};C.useOptimistic=function(t,l){return F.H.useOptimistic(t,l)};C.useReducer=function(t,l,a){return F.H.useReducer(t,l,a)};C.useRef=function(t){return F.H.useRef(t)};C.useState=function(t){return F.H.useState(t)};C.useSyncExternalStore=function(t,l,a){return F.H.useSyncExternalStore(t,l,a)};C.useTransition=function(){return F.H.useTransition()};C.version=\"19.2.8\"});var za=gl((xg,es)=>{\"use strict\";es.exports=as()});var us=gl(Dt=>{\"use strict\";var r1=za();function ns(t){var l=\"https://react.dev/errors/\"+t;if(1<arguments.length){l+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)l+=\"&args[]=\"+encodeURIComponent(arguments[a])}return\"Minified React error #\"+t+\"; visit \"+l+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function Kl(){}var _t={d:{f:Kl,r:function(){throw Error(ns(522))},D:Kl,C:Kl,L:Kl,m:Kl,X:Kl,S:Kl,M:Kl},p:0,findDOMNode:null},m1=Symbol.for(\"react.portal\");function p1(t,l,a){var e=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m1,key:e==null?null:\"\"+e,children:t,containerInfo:l,implementation:a}}var Ke=r1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function lu(t,l){if(t===\"font\")return\"\";if(typeof l==\"string\")return l===\"use-credentials\"?l:\"\"}Dt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=_t;Dt.createPortal=function(t,l){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!l||l.nodeType!==1&&l.nodeType!==9&&l.nodeType!==11)throw Error(ns(299));return p1(t,l,null,a)};Dt.flushSync=function(t){var l=Ke.T,a=_t.p;try{if(Ke.T=null,_t.p=2,t)return t()}finally{Ke.T=l,_t.p=a,_t.d.f()}};Dt.preconnect=function(t,l){typeof t==\"string\"&&(l?(l=l.crossOrigin,l=typeof l==\"string\"?l===\"use-credentials\"?l:\"\":void 0):l=null,_t.d.C(t,l))};Dt.prefetchDNS=function(t){typeof t==\"string\"&&_t.d.D(t)};Dt.preinit=function(t,l){if(typeof t==\"string\"&&l&&typeof l.as==\"string\"){var a=l.as,e=lu(a,l.crossOrigin),n=typeof l.integrity==\"string\"?l.integrity:void 0,u=typeof l.fetchPriority==\"string\"?l.fetchPriority:void 0;a===\"style\"?_t.d.S(t,typeof l.precedence==\"string\"?l.precedence:void 0,{crossOrigin:e,integrity:n,fetchPriority:u}):a===\"script\"&&_t.d.X(t,{crossOrigin:e,integrity:n,fetchPriority:u,nonce:typeof l.nonce==\"string\"?l.nonce:void 0})}};Dt.preinitModule=function(t,l){if(typeof t==\"string\")if(typeof l==\"object\"&&l!==null){if(l.as==null||l.as===\"script\"){var a=lu(l.as,l.crossOrigin);_t.d.M(t,{crossOrigin:a,integrity:typeof l.integrity==\"string\"?l.integrity:void 0,nonce:typeof l.nonce==\"string\"?l.nonce:void 0})}}else l==null&&_t.d.M(t)};Dt.preload=function(t,l){if(typeof t==\"string\"&&typeof l==\"object\"&&l!==null&&typeof l.as==\"string\"){var a=l.as,e=lu(a,l.crossOrigin);_t.d.L(t,a,{crossOrigin:e,integrity:typeof l.integrity==\"string\"?l.integrity:void 0,nonce:typeof l.nonce==\"string\"?l.nonce:void 0,type:typeof l.type==\"string\"?l.type:void 0,fetchPriority:typeof l.fetchPriority==\"string\"?l.fetchPriority:void 0,referrerPolicy:typeof l.referrerPolicy==\"string\"?l.referrerPolicy:void 0,imageSrcSet:typeof l.imageSrcSet==\"string\"?l.imageSrcSet:void 0,imageSizes:typeof l.imageSizes==\"string\"?l.imageSizes:void 0,media:typeof l.media==\"string\"?l.media:void 0})}};Dt.preloadModule=function(t,l){if(typeof t==\"string\")if(l){var a=lu(l.as,l.crossOrigin);_t.d.m(t,{as:typeof l.as==\"string\"&&l.as!==\"script\"?l.as:void 0,crossOrigin:a,integrity:typeof l.integrity==\"string\"?l.integrity:void 0})}else _t.d.m(t)};Dt.requestFormReset=function(t){_t.d.r(t)};Dt.unstable_batchedUpdates=function(t,l){return t(l)};Dt.useFormState=function(t,l,a){return Ke.H.useFormState(t,l,a)};Dt.useFormStatus=function(){return Ke.H.useHostTransitionStatus()};Dt.version=\"19.2.8\"});var fs=gl((Tg,cs)=>{\"use strict\";function is(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(is)}catch(t){console.error(t)}}is(),cs.exports=us()});var Sm=gl(Ai=>{\"use strict\";var vt=Vo(),Rd=za(),v1=fs();function N(t){var l=\"https://react.dev/errors/\"+t;if(1<arguments.length){l+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)l+=\"&args[]=\"+encodeURIComponent(arguments[a])}return\"Minified React error #\"+t+\"; visit \"+l+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function Bd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Rn(t){var l=t,a=t;if(t.alternate)for(;l.return;)l=l.return;else{t=l;do l=t,(l.flags&4098)!==0&&(a=l.return),t=l.return;while(t)}return l.tag===3?a:null}function qd(t){if(t.tag===13){var l=t.memoizedState;if(l===null&&(t=t.alternate,t!==null&&(l=t.memoizedState)),l!==null)return l.dehydrated}return null}function Yd(t){if(t.tag===31){var l=t.memoizedState;if(l===null&&(t=t.alternate,t!==null&&(l=t.memoizedState)),l!==null)return l.dehydrated}return null}function os(t){if(Rn(t)!==t)throw Error(N(188))}function g1(t){var l=t.alternate;if(!l){if(l=Rn(t),l===null)throw Error(N(188));return l!==t?null:t}for(var a=t,e=l;;){var n=a.return;if(n===null)break;var u=n.alternate;if(u===null){if(e=n.return,e!==null){a=e;continue}break}if(n.child===u.child){for(u=n.child;u;){if(u===a)return os(n),t;if(u===e)return os(n),l;u=u.sibling}throw Error(N(188))}if(a.return!==e.return)a=n,e=u;else{for(var i=!1,c=n.child;c;){if(c===a){i=!0,a=n,e=u;break}if(c===e){i=!0,e=n,a=u;break}c=c.sibling}if(!i){for(c=u.child;c;){if(c===a){i=!0,a=u,e=n;break}if(c===e){i=!0,e=u,a=n;break}c=c.sibling}if(!i)throw Error(N(189))}}if(a.alternate!==e)throw Error(N(190))}if(a.tag!==3)throw Error(N(188));return a.stateNode.current===a?t:l}function Gd(t){var l=t.tag;if(l===5||l===26||l===27||l===6)return t;for(t=t.child;t!==null;){if(l=Gd(t),l!==null)return l;t=t.sibling}return null}var tt=Object.assign,b1=Symbol.for(\"react.element\"),au=Symbol.for(\"react.transitional.element\"),ln=Symbol.for(\"react.portal\"),ae=Symbol.for(\"react.fragment\"),jd=Symbol.for(\"react.strict_mode\"),_c=Symbol.for(\"react.profiler\"),Xd=Symbol.for(\"react.consumer\"),Ul=Symbol.for(\"react.context\"),Ef=Symbol.for(\"react.forward_ref\"),Dc=Symbol.for(\"react.suspense\"),Cc=Symbol.for(\"react.suspense_list\"),Af=Symbol.for(\"react.memo\"),Jl=Symbol.for(\"react.lazy\"),Uc=Symbol.for(\"react.activity\"),h1=Symbol.for(\"react.memo_cache_sentinel\"),ss=Symbol.iterator;function Je(t){return t===null||typeof t!=\"object\"?null:(t=ss&&t[ss]||t[\"@@iterator\"],typeof t==\"function\"?t:null)}var y1=Symbol.for(\"react.client.reference\");function Hc(t){if(t==null)return null;if(typeof t==\"function\")return t.$$typeof===y1?null:t.displayName||t.name||null;if(typeof t==\"string\")return t;switch(t){case ae:return\"Fragment\";case _c:return\"Profiler\";case jd:return\"StrictMode\";case Dc:return\"Suspense\";case Cc:return\"SuspenseList\";case Uc:return\"Activity\"}if(typeof t==\"object\")switch(t.$$typeof){case ln:return\"Portal\";case Ul:return t.displayName||\"Context\";case Xd:return(t._context.displayName||\"Context\")+\".Consumer\";case Ef:var l=t.render;return t=t.displayName,t||(t=l.displayName||l.name||\"\",t=t!==\"\"?\"ForwardRef(\"+t+\")\":\"ForwardRef\"),t;case Af:return l=t.displayName||null,l!==null?l:Hc(t.type)||\"Memo\";case Jl:l=t._payload,t=t._init;try{return Hc(t(l))}catch{}}return null}var an=Array.isArray,O=Rd.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,w=v1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_a={pending:!1,data:null,method:null,action:null},Rc=[],ee=-1;function xl(t){return{current:t}}function ht(t){0>ee||(t.current=Rc[ee],Rc[ee]=null,ee--)}function W(t,l){ee++,Rc[ee]=t.current,t.current=l}var Nl=xl(null),Sn=xl(null),ua=xl(null),Bu=xl(null);function qu(t,l){switch(W(ua,l),W(Sn,t),W(Nl,null),l.nodeType){case 9:case 11:t=(t=l.documentElement)&&(t=t.namespaceURI)?bd(t):0;break;default:if(t=l.tagName,l=l.namespaceURI)l=bd(l),t=im(l,t);else switch(t){case\"svg\":t=1;break;case\"math\":t=2;break;default:t=0}}ht(Nl),W(Nl,t)}function Ne(){ht(Nl),ht(Sn),ht(ua)}function Bc(t){t.memoizedState!==null&&W(Bu,t);var l=Nl.current,a=im(l,t.type);l!==a&&(W(Sn,t),W(Nl,a))}function Yu(t){Sn.current===t&&(ht(Nl),ht(Sn)),Bu.current===t&&(ht(Bu),Cn._currentValue=_a)}var $i,ds;function Ea(t){if($i===void 0)try{throw Error()}catch(a){var l=a.stack.trim().match(/\\n( *(at )?)/);$i=l&&l[1]||\"\",ds=-1<a.stack.indexOf(`\n    at`)?\" (<anonymous>)\":-1<a.stack.indexOf(\"@\")?\"@unknown:0:0\":\"\"}return`\n`+$i+t+ds}var Fi=!1;function Ii(t,l){if(!t||Fi)return\"\";Fi=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var e={DetermineComponentFrameRoot:function(){try{if(l){var b=function(){throw Error()};if(Object.defineProperty(b.prototype,\"props\",{set:function(){throw Error()}}),typeof Reflect==\"object\"&&Reflect.construct){try{Reflect.construct(b,[])}catch(g){var r=g}Reflect.construct(t,[],b)}else{try{b.call()}catch(g){r=g}t.call(b.prototype)}}else{try{throw Error()}catch(g){r=g}(b=t())&&typeof b.catch==\"function\"&&b.catch(function(){})}}catch(g){if(g&&r&&typeof g.stack==\"string\")return[g.stack,r.stack]}return[null,null]}};e.DetermineComponentFrameRoot.displayName=\"DetermineComponentFrameRoot\";var n=Object.getOwnPropertyDescriptor(e.DetermineComponentFrameRoot,\"name\");n&&n.configurable&&Object.defineProperty(e.DetermineComponentFrameRoot,\"name\",{value:\"DetermineComponentFrameRoot\"});var u=e.DetermineComponentFrameRoot(),i=u[0],c=u[1];if(i&&c){var f=i.split(`\n`),s=c.split(`\n`);for(n=e=0;e<f.length&&!f[e].includes(\"DetermineComponentFrameRoot\");)e++;for(;n<s.length&&!s[n].includes(\"DetermineComponentFrameRoot\");)n++;if(e===f.length||n===s.length)for(e=f.length-1,n=s.length-1;1<=e&&0<=n&&f[e]!==s[n];)n--;for(;1<=e&&0<=n;e--,n--)if(f[e]!==s[n]){if(e!==1||n!==1)do if(e--,n--,0>n||f[e]!==s[n]){var p=`\n`+f[e].replace(\" at new \",\" at \");return t.displayName&&p.includes(\"<anonymous>\")&&(p=p.replace(\"<anonymous>\",t.displayName)),p}while(1<=e&&0<=n);break}}}finally{Fi=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:\"\")?Ea(a):\"\"}function S1(t,l){switch(t.tag){case 26:case 27:case 5:return Ea(t.type);case 16:return Ea(\"Lazy\");case 13:return t.child!==l&&l!==null?Ea(\"Suspense Fallback\"):Ea(\"Suspense\");case 19:return Ea(\"SuspenseList\");case 0:case 15:return Ii(t.type,!1);case 11:return Ii(t.type.render,!1);case 1:return Ii(t.type,!0);case 31:return Ea(\"Activity\");default:return\"\"}}function rs(t){try{var l=\"\",a=null;do l+=S1(t,a),a=t,t=t.return;while(t);return l}catch(e){return`\nError generating stack: `+e.message+`\n`+e.stack}}var qc=Object.prototype.hasOwnProperty,Mf=vt.unstable_scheduleCallback,Pi=vt.unstable_cancelCallback,N1=vt.unstable_shouldYield,x1=vt.unstable_requestPaint,kt=vt.unstable_now,z1=vt.unstable_getCurrentPriorityLevel,wd=vt.unstable_ImmediatePriority,Qd=vt.unstable_UserBlockingPriority,Gu=vt.unstable_NormalPriority,T1=vt.unstable_LowPriority,Zd=vt.unstable_IdlePriority,E1=vt.log,A1=vt.unstable_setDisableYieldValue,Bn=null,Kt=null;function ta(t){if(typeof E1==\"function\"&&A1(t),Kt&&typeof Kt.setStrictMode==\"function\")try{Kt.setStrictMode(Bn,t)}catch{}}var Jt=Math.clz32?Math.clz32:_1,M1=Math.log,O1=Math.LN2;function _1(t){return t>>>=0,t===0?32:31-(M1(t)/O1|0)|0}var eu=256,nu=262144,uu=4194304;function Aa(t){var l=t&42;if(l!==0)return l;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function si(t,l,a){var e=t.pendingLanes;if(e===0)return 0;var n=0,u=t.suspendedLanes,i=t.pingedLanes;t=t.warmLanes;var c=e&134217727;return c!==0?(e=c&~u,e!==0?n=Aa(e):(i&=c,i!==0?n=Aa(i):a||(a=c&~t,a!==0&&(n=Aa(a))))):(c=e&~u,c!==0?n=Aa(c):i!==0?n=Aa(i):a||(a=e&~t,a!==0&&(n=Aa(a)))),n===0?0:l!==0&&l!==n&&(l&u)===0&&(u=n&-n,a=l&-l,u>=a||u===32&&(a&4194048)!==0)?l:n}function qn(t,l){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&l)===0}function D1(t,l){switch(t){case 1:case 2:case 4:case 8:case 64:return l+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return l+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ld(){var t=uu;return uu<<=1,(uu&62914560)===0&&(uu=4194304),t}function tc(t){for(var l=[],a=0;31>a;a++)l.push(t);return l}function Yn(t,l){t.pendingLanes|=l,l!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function C1(t,l,a,e,n,u){var i=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var c=t.entanglements,f=t.expirationTimes,s=t.hiddenUpdates;for(a=i&~a;0<a;){var p=31-Jt(a),b=1<<p;c[p]=0,f[p]=-1;var r=s[p];if(r!==null)for(s[p]=null,p=0;p<r.length;p++){var g=r[p];g!==null&&(g.lane&=-536870913)}a&=~b}e!==0&&Vd(t,e,0),u!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=u&~(i&~l))}function Vd(t,l,a){t.pendingLanes|=l,t.suspendedLanes&=~l;var e=31-Jt(l);t.entangledLanes|=l,t.entanglements[e]=t.entanglements[e]|1073741824|a&261930}function kd(t,l){var a=t.entangledLanes|=l;for(t=t.entanglements;a;){var e=31-Jt(a),n=1<<e;n&l|t[e]&l&&(t[e]|=l),a&=~n}}function Kd(t,l){var a=l&-l;return a=(a&42)!==0?1:Of(a),(a&(t.suspendedLanes|l))!==0?0:a}function Of(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function _f(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Jd(){var t=w.p;return t!==0?t:(t=window.event,t===void 0?32:bm(t.type))}function ms(t,l){var a=w.p;try{return w.p=t,l()}finally{w.p=a}}var ha=Math.random().toString(36).slice(2),zt=\"__reactFiber$\"+ha,jt=\"__reactProps$\"+ha,Ue=\"__reactContainer$\"+ha,Yc=\"__reactEvents$\"+ha,U1=\"__reactListeners$\"+ha,H1=\"__reactHandles$\"+ha,ps=\"__reactResources$\"+ha,Gn=\"__reactMarker$\"+ha;function Df(t){delete t[zt],delete t[jt],delete t[Yc],delete t[U1],delete t[H1]}function ne(t){var l=t[zt];if(l)return l;for(var a=t.parentNode;a;){if(l=a[Ue]||a[zt]){if(a=l.alternate,l.child!==null||a!==null&&a.child!==null)for(t=xd(t);t!==null;){if(a=t[zt])return a;t=xd(t)}return l}t=a,a=t.parentNode}return null}function He(t){if(t=t[zt]||t[Ue]){var l=t.tag;if(l===5||l===6||l===13||l===31||l===26||l===27||l===3)return t}return null}function en(t){var l=t.tag;if(l===5||l===26||l===27||l===6)return t.stateNode;throw Error(N(33))}function pe(t){var l=t[ps];return l||(l=t[ps]={hoistableStyles:new Map,hoistableScripts:new Map}),l}function bt(t){t[Gn]=!0}var Wd=new Set,$d={};function ja(t,l){xe(t,l),xe(t+\"Capture\",l)}function xe(t,l){for($d[t]=l,t=0;t<l.length;t++)Wd.add(l[t])}var R1=RegExp(\"^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$\"),vs={},gs={};function B1(t){return qc.call(gs,t)?!0:qc.call(vs,t)?!1:R1.test(t)?gs[t]=!0:(vs[t]=!0,!1)}function Su(t,l,a){if(B1(l))if(a===null)t.removeAttribute(l);else{switch(typeof a){case\"undefined\":case\"function\":case\"symbol\":t.removeAttribute(l);return;case\"boolean\":var e=l.toLowerCase().slice(0,5);if(e!==\"data-\"&&e!==\"aria-\"){t.removeAttribute(l);return}}t.setAttribute(l,\"\"+a)}}function iu(t,l,a){if(a===null)t.removeAttribute(l);else{switch(typeof a){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":t.removeAttribute(l);return}t.setAttribute(l,\"\"+a)}}function El(t,l,a,e){if(e===null)t.removeAttribute(a);else{switch(typeof e){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":t.removeAttribute(a);return}t.setAttributeNS(l,a,\"\"+e)}}function al(t){switch(typeof t){case\"bigint\":case\"boolean\":case\"number\":case\"string\":case\"undefined\":return t;case\"object\":return t;default:return\"\"}}function Fd(t){var l=t.type;return(t=t.nodeName)&&t.toLowerCase()===\"input\"&&(l===\"checkbox\"||l===\"radio\")}function q1(t,l,a){var e=Object.getOwnPropertyDescriptor(t.constructor.prototype,l);if(!t.hasOwnProperty(l)&&typeof e<\"u\"&&typeof e.get==\"function\"&&typeof e.set==\"function\"){var n=e.get,u=e.set;return Object.defineProperty(t,l,{configurable:!0,get:function(){return n.call(this)},set:function(i){a=\"\"+i,u.call(this,i)}}),Object.defineProperty(t,l,{enumerable:e.enumerable}),{getValue:function(){return a},setValue:function(i){a=\"\"+i},stopTracking:function(){t._valueTracker=null,delete t[l]}}}}function Gc(t){if(!t._valueTracker){var l=Fd(t)?\"checked\":\"value\";t._valueTracker=q1(t,l,\"\"+t[l])}}function Id(t){if(!t)return!1;var l=t._valueTracker;if(!l)return!0;var a=l.getValue(),e=\"\";return t&&(e=Fd(t)?t.checked?\"true\":\"false\":t.value),t=e,t!==a?(l.setValue(t),!0):!1}function ju(t){if(t=t||(typeof document<\"u\"?document:void 0),typeof t>\"u\")return null;try{return t.activeElement||t.body}catch{return t.body}}var Y1=/[\\n\"\\\\]/g;function ul(t){return t.replace(Y1,function(l){return\"\\\\\"+l.charCodeAt(0).toString(16)+\" \"})}function jc(t,l,a,e,n,u,i,c){t.name=\"\",i!=null&&typeof i!=\"function\"&&typeof i!=\"symbol\"&&typeof i!=\"boolean\"?t.type=i:t.removeAttribute(\"type\"),l!=null?i===\"number\"?(l===0&&t.value===\"\"||t.value!=l)&&(t.value=\"\"+al(l)):t.value!==\"\"+al(l)&&(t.value=\"\"+al(l)):i!==\"submit\"&&i!==\"reset\"||t.removeAttribute(\"value\"),l!=null?Xc(t,i,al(l)):a!=null?Xc(t,i,al(a)):e!=null&&t.removeAttribute(\"value\"),n==null&&u!=null&&(t.defaultChecked=!!u),n!=null&&(t.checked=n&&typeof n!=\"function\"&&typeof n!=\"symbol\"),c!=null&&typeof c!=\"function\"&&typeof c!=\"symbol\"&&typeof c!=\"boolean\"?t.name=\"\"+al(c):t.removeAttribute(\"name\")}function Pd(t,l,a,e,n,u,i,c){if(u!=null&&typeof u!=\"function\"&&typeof u!=\"symbol\"&&typeof u!=\"boolean\"&&(t.type=u),l!=null||a!=null){if(!(u!==\"submit\"&&u!==\"reset\"||l!=null)){Gc(t);return}a=a!=null?\"\"+al(a):\"\",l=l!=null?\"\"+al(l):a,c||l===t.value||(t.value=l),t.defaultValue=l}e=e??n,e=typeof e!=\"function\"&&typeof e!=\"symbol\"&&!!e,t.checked=c?t.checked:!!e,t.defaultChecked=!!e,i!=null&&typeof i!=\"function\"&&typeof i!=\"symbol\"&&typeof i!=\"boolean\"&&(t.name=i),Gc(t)}function Xc(t,l,a){l===\"number\"&&ju(t.ownerDocument)===t||t.defaultValue===\"\"+a||(t.defaultValue=\"\"+a)}function ve(t,l,a,e){if(t=t.options,l){l={};for(var n=0;n<a.length;n++)l[\"$\"+a[n]]=!0;for(a=0;a<t.length;a++)n=l.hasOwnProperty(\"$\"+t[a].value),t[a].selected!==n&&(t[a].selected=n),n&&e&&(t[a].defaultSelected=!0)}else{for(a=\"\"+al(a),l=null,n=0;n<t.length;n++){if(t[n].value===a){t[n].selected=!0,e&&(t[n].defaultSelected=!0);return}l!==null||t[n].disabled||(l=t[n])}l!==null&&(l.selected=!0)}}function tr(t,l,a){if(l!=null&&(l=\"\"+al(l),l!==t.value&&(t.value=l),a==null)){t.defaultValue!==l&&(t.defaultValue=l);return}t.defaultValue=a!=null?\"\"+al(a):\"\"}function lr(t,l,a,e){if(l==null){if(e!=null){if(a!=null)throw Error(N(92));if(an(e)){if(1<e.length)throw Error(N(93));e=e[0]}a=e}a==null&&(a=\"\"),l=a}a=al(l),t.defaultValue=a,e=t.textContent,e===a&&e!==\"\"&&e!==null&&(t.value=e),Gc(t)}function ze(t,l){if(l){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=l;return}}t.textContent=l}var G1=new Set(\"animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp\".split(\" \"));function bs(t,l,a){var e=l.indexOf(\"--\")===0;a==null||typeof a==\"boolean\"||a===\"\"?e?t.setProperty(l,\"\"):l===\"float\"?t.cssFloat=\"\":t[l]=\"\":e?t.setProperty(l,a):typeof a!=\"number\"||a===0||G1.has(l)?l===\"float\"?t.cssFloat=a:t[l]=(\"\"+a).trim():t[l]=a+\"px\"}function ar(t,l,a){if(l!=null&&typeof l!=\"object\")throw Error(N(62));if(t=t.style,a!=null){for(var e in a)!a.hasOwnProperty(e)||l!=null&&l.hasOwnProperty(e)||(e.indexOf(\"--\")===0?t.setProperty(e,\"\"):e===\"float\"?t.cssFloat=\"\":t[e]=\"\");for(var n in l)e=l[n],l.hasOwnProperty(n)&&a[n]!==e&&bs(t,n,e)}else for(var u in l)l.hasOwnProperty(u)&&bs(t,u,l[u])}function Cf(t){if(t.indexOf(\"-\")===-1)return!1;switch(t){case\"annotation-xml\":case\"color-profile\":case\"font-face\":case\"font-face-src\":case\"font-face-uri\":case\"font-face-format\":case\"font-face-name\":case\"missing-glyph\":return!1;default:return!0}}var j1=new Map([[\"acceptCharset\",\"accept-charset\"],[\"htmlFor\",\"for\"],[\"httpEquiv\",\"http-equiv\"],[\"crossOrigin\",\"crossorigin\"],[\"accentHeight\",\"accent-height\"],[\"alignmentBaseline\",\"alignment-baseline\"],[\"arabicForm\",\"arabic-form\"],[\"baselineShift\",\"baseline-shift\"],[\"capHeight\",\"cap-height\"],[\"clipPath\",\"clip-path\"],[\"clipRule\",\"clip-rule\"],[\"colorInterpolation\",\"color-interpolation\"],[\"colorInterpolationFilters\",\"color-interpolation-filters\"],[\"colorProfile\",\"color-profile\"],[\"colorRendering\",\"color-rendering\"],[\"dominantBaseline\",\"dominant-baseline\"],[\"enableBackground\",\"enable-background\"],[\"fillOpacity\",\"fill-opacity\"],[\"fillRule\",\"fill-rule\"],[\"floodColor\",\"flood-color\"],[\"floodOpacity\",\"flood-opacity\"],[\"fontFamily\",\"font-family\"],[\"fontSize\",\"font-size\"],[\"fontSizeAdjust\",\"font-size-adjust\"],[\"fontStretch\",\"font-stretch\"],[\"fontStyle\",\"font-style\"],[\"fontVariant\",\"font-variant\"],[\"fontWeight\",\"font-weight\"],[\"glyphName\",\"glyph-name\"],[\"glyphOrientationHorizontal\",\"glyph-orientation-horizontal\"],[\"glyphOrientationVertical\",\"glyph-orientation-vertical\"],[\"horizAdvX\",\"horiz-adv-x\"],[\"horizOriginX\",\"horiz-origin-x\"],[\"imageRendering\",\"image-rendering\"],[\"letterSpacing\",\"letter-spacing\"],[\"lightingColor\",\"lighting-color\"],[\"markerEnd\",\"marker-end\"],[\"markerMid\",\"marker-mid\"],[\"markerStart\",\"marker-start\"],[\"overlinePosition\",\"overline-position\"],[\"overlineThickness\",\"overline-thickness\"],[\"paintOrder\",\"paint-order\"],[\"panose-1\",\"panose-1\"],[\"pointerEvents\",\"pointer-events\"],[\"renderingIntent\",\"rendering-intent\"],[\"shapeRendering\",\"shape-rendering\"],[\"stopColor\",\"stop-color\"],[\"stopOpacity\",\"stop-opacity\"],[\"strikethroughPosition\",\"strikethrough-position\"],[\"strikethroughThickness\",\"strikethrough-thickness\"],[\"strokeDasharray\",\"stroke-dasharray\"],[\"strokeDashoffset\",\"stroke-dashoffset\"],[\"strokeLinecap\",\"stroke-linecap\"],[\"strokeLinejoin\",\"stroke-linejoin\"],[\"strokeMiterlimit\",\"stroke-miterlimit\"],[\"strokeOpacity\",\"stroke-opacity\"],[\"strokeWidth\",\"stroke-width\"],[\"textAnchor\",\"text-anchor\"],[\"textDecoration\",\"text-decoration\"],[\"textRendering\",\"text-rendering\"],[\"transformOrigin\",\"transform-origin\"],[\"underlinePosition\",\"underline-position\"],[\"underlineThickness\",\"underline-thickness\"],[\"unicodeBidi\",\"unicode-bidi\"],[\"unicodeRange\",\"unicode-range\"],[\"unitsPerEm\",\"units-per-em\"],[\"vAlphabetic\",\"v-alphabetic\"],[\"vHanging\",\"v-hanging\"],[\"vIdeographic\",\"v-ideographic\"],[\"vMathematical\",\"v-mathematical\"],[\"vectorEffect\",\"vector-effect\"],[\"vertAdvY\",\"vert-adv-y\"],[\"vertOriginX\",\"vert-origin-x\"],[\"vertOriginY\",\"vert-origin-y\"],[\"wordSpacing\",\"word-spacing\"],[\"writingMode\",\"writing-mode\"],[\"xmlnsXlink\",\"xmlns:xlink\"],[\"xHeight\",\"x-height\"]]),X1=/^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;function Nu(t){return X1.test(\"\"+t)?\"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')\":t}function Hl(){}var wc=null;function Uf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ue=null,ge=null;function hs(t){var l=He(t);if(l&&(t=l.stateNode)){var a=t[jt]||null;t:switch(t=l.stateNode,l.type){case\"input\":if(jc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),l=a.name,a.type===\"radio\"&&l!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name=\"'+ul(\"\"+l)+'\"][type=\"radio\"]'),l=0;l<a.length;l++){var e=a[l];if(e!==t&&e.form===t.form){var n=e[jt]||null;if(!n)throw Error(N(90));jc(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(l=0;l<a.length;l++)e=a[l],e.form===t.form&&Id(e)}break t;case\"textarea\":tr(t,a.value,a.defaultValue);break t;case\"select\":l=a.value,l!=null&&ve(t,!!a.multiple,l,!1)}}}var lc=!1;function er(t,l,a){if(lc)return t(l,a);lc=!0;try{var e=t(l);return e}finally{if(lc=!1,(ue!==null||ge!==null)&&(xi(),ue&&(l=ue,t=ge,ge=ue=null,hs(l),t)))for(l=0;l<t.length;l++)hs(t[l])}}function Nn(t,l){var a=t.stateNode;if(a===null)return null;var e=a[jt]||null;if(e===null)return null;a=e[l];t:switch(l){case\"onClick\":case\"onClickCapture\":case\"onDoubleClick\":case\"onDoubleClickCapture\":case\"onMouseDown\":case\"onMouseDownCapture\":case\"onMouseMove\":case\"onMouseMoveCapture\":case\"onMouseUp\":case\"onMouseUpCapture\":case\"onMouseEnter\":(e=!e.disabled)||(t=t.type,e=!(t===\"button\"||t===\"input\"||t===\"select\"||t===\"textarea\")),t=!e;break t;default:t=!1}if(t)return null;if(a&&typeof a!=\"function\")throw Error(N(231,l,typeof a));return a}var Gl=!(typeof window>\"u\"||typeof window.document>\"u\"||typeof window.document.createElement>\"u\"),Qc=!1;if(Gl)try{Fa={},Object.defineProperty(Fa,\"passive\",{get:function(){Qc=!0}}),window.addEventListener(\"test\",Fa,Fa),window.removeEventListener(\"test\",Fa,Fa)}catch{Qc=!1}var Fa,la=null,Hf=null,xu=null;function nr(){if(xu)return xu;var t,l=Hf,a=l.length,e,n=\"value\"in la?la.value:la.textContent,u=n.length;for(t=0;t<a&&l[t]===n[t];t++);var i=a-t;for(e=1;e<=i&&l[a-e]===n[u-e];e++);return xu=n.slice(t,1<e?1-e:void 0)}function zu(t){var l=t.keyCode;return\"charCode\"in t?(t=t.charCode,t===0&&l===13&&(t=13)):t=l,t===10&&(t=13),32<=t||t===13?t:0}function cu(){return!0}function ys(){return!1}function Xt(t){function l(a,e,n,u,i){this._reactName=a,this._targetInst=n,this.type=e,this.nativeEvent=u,this.target=i,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(a=t[c],this[c]=a?a(u):u[c]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?cu:ys,this.isPropagationStopped=ys,this}return tt(l.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!=\"unknown\"&&(a.returnValue=!1),this.isDefaultPrevented=cu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!=\"unknown\"&&(a.cancelBubble=!0),this.isPropagationStopped=cu)},persist:function(){},isPersistent:cu}),l}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},di=Xt(Xa),jn=tt({},Xa,{view:0,detail:0}),w1=Xt(jn),ac,ec,We,ri=tt({},jn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Rf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return\"movementX\"in t?t.movementX:(t!==We&&(We&&t.type===\"mousemove\"?(ac=t.screenX-We.screenX,ec=t.screenY-We.screenY):ec=ac=0,We=t),ac)},movementY:function(t){return\"movementY\"in t?t.movementY:ec}}),Ss=Xt(ri),Q1=tt({},ri,{dataTransfer:0}),Z1=Xt(Q1),L1=tt({},jn,{relatedTarget:0}),nc=Xt(L1),V1=tt({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),k1=Xt(V1),K1=tt({},Xa,{clipboardData:function(t){return\"clipboardData\"in t?t.clipboardData:window.clipboardData}}),J1=Xt(K1),W1=tt({},Xa,{data:0}),Ns=Xt(W1),$1={Esc:\"Escape\",Spacebar:\" \",Left:\"ArrowLeft\",Up:\"ArrowUp\",Right:\"ArrowRight\",Down:\"ArrowDown\",Del:\"Delete\",Win:\"OS\",Menu:\"ContextMenu\",Apps:\"ContextMenu\",Scroll:\"ScrollLock\",MozPrintableKey:\"Unidentified\"},F1={8:\"Backspace\",9:\"Tab\",12:\"Clear\",13:\"Enter\",16:\"Shift\",17:\"Control\",18:\"Alt\",19:\"Pause\",20:\"CapsLock\",27:\"Escape\",32:\" \",33:\"PageUp\",34:\"PageDown\",35:\"End\",36:\"Home\",37:\"ArrowLeft\",38:\"ArrowUp\",39:\"ArrowRight\",40:\"ArrowDown\",45:\"Insert\",46:\"Delete\",112:\"F1\",113:\"F2\",114:\"F3\",115:\"F4\",116:\"F5\",117:\"F6\",118:\"F7\",119:\"F8\",120:\"F9\",121:\"F10\",122:\"F11\",123:\"F12\",144:\"NumLock\",145:\"ScrollLock\",224:\"Meta\"},I1={Alt:\"altKey\",Control:\"ctrlKey\",Meta:\"metaKey\",Shift:\"shiftKey\"};function P1(t){var l=this.nativeEvent;return l.getModifierState?l.getModifierState(t):(t=I1[t])?!!l[t]:!1}function Rf(){return P1}var tp=tt({},jn,{key:function(t){if(t.key){var l=$1[t.key]||t.key;if(l!==\"Unidentified\")return l}return t.type===\"keypress\"?(t=zu(t),t===13?\"Enter\":String.fromCharCode(t)):t.type===\"keydown\"||t.type===\"keyup\"?F1[t.keyCode]||\"Unidentified\":\"\"},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Rf,charCode:function(t){return t.type===\"keypress\"?zu(t):0},keyCode:function(t){return t.type===\"keydown\"||t.type===\"keyup\"?t.keyCode:0},which:function(t){return t.type===\"keypress\"?zu(t):t.type===\"keydown\"||t.type===\"keyup\"?t.keyCode:0}}),lp=Xt(tp),ap=tt({},ri,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xs=Xt(ap),ep=tt({},jn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Rf}),np=Xt(ep),up=tt({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),ip=Xt(up),cp=tt({},ri,{deltaX:function(t){return\"deltaX\"in t?t.deltaX:\"wheelDeltaX\"in t?-t.wheelDeltaX:0},deltaY:function(t){return\"deltaY\"in t?t.deltaY:\"wheelDeltaY\"in t?-t.wheelDeltaY:\"wheelDelta\"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),fp=Xt(cp),op=tt({},Xa,{newState:0,oldState:0}),sp=Xt(op),dp=[9,13,27,32],Bf=Gl&&\"CompositionEvent\"in window,cn=null;Gl&&\"documentMode\"in document&&(cn=document.documentMode);var rp=Gl&&\"TextEvent\"in window&&!cn,ur=Gl&&(!Bf||cn&&8<cn&&11>=cn),zs=\" \",Ts=!1;function ir(t,l){switch(t){case\"keyup\":return dp.indexOf(l.keyCode)!==-1;case\"keydown\":return l.keyCode!==229;case\"keypress\":case\"mousedown\":case\"focusout\":return!0;default:return!1}}function cr(t){return t=t.detail,typeof t==\"object\"&&\"data\"in t?t.data:null}var ie=!1;function mp(t,l){switch(t){case\"compositionend\":return cr(l);case\"keypress\":return l.which!==32?null:(Ts=!0,zs);case\"textInput\":return t=l.data,t===zs&&Ts?null:t;default:return null}}function pp(t,l){if(ie)return t===\"compositionend\"||!Bf&&ir(t,l)?(t=nr(),xu=Hf=la=null,ie=!1,t):null;switch(t){case\"paste\":return null;case\"keypress\":if(!(l.ctrlKey||l.altKey||l.metaKey)||l.ctrlKey&&l.altKey){if(l.char&&1<l.char.length)return l.char;if(l.which)return String.fromCharCode(l.which)}return null;case\"compositionend\":return ur&&l.locale!==\"ko\"?null:l.data;default:return null}}var vp={color:!0,date:!0,datetime:!0,\"datetime-local\":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Es(t){var l=t&&t.nodeName&&t.nodeName.toLowerCase();return l===\"input\"?!!vp[t.type]:l===\"textarea\"}function fr(t,l,a,e){ue?ge?ge.push(e):ge=[e]:ue=e,l=ei(l,\"onChange\"),0<l.length&&(a=new di(\"onChange\",\"change\",null,a,e),t.push({event:a,listeners:l}))}var fn=null,xn=null;function gp(t){em(t,0)}function mi(t){var l=en(t);if(Id(l))return t}function As(t,l){if(t===\"change\")return l}var or=!1;Gl&&(Gl?(ou=\"oninput\"in document,ou||(uc=document.createElement(\"div\"),uc.setAttribute(\"oninput\",\"return;\"),ou=typeof uc.oninput==\"function\"),fu=ou):fu=!1,or=fu&&(!document.documentMode||9<document.documentMode));var fu,ou,uc;function Ms(){fn&&(fn.detachEvent(\"onpropertychange\",sr),xn=fn=null)}function sr(t){if(t.propertyName===\"value\"&&mi(xn)){var l=[];fr(l,xn,t,Uf(t)),er(gp,l)}}function bp(t,l,a){t===\"focusin\"?(Ms(),fn=l,xn=a,fn.attachEvent(\"onpropertychange\",sr)):t===\"focusout\"&&Ms()}function hp(t){if(t===\"selectionchange\"||t===\"keyup\"||t===\"keydown\")return mi(xn)}function yp(t,l){if(t===\"click\")return mi(l)}function Sp(t,l){if(t===\"input\"||t===\"change\")return mi(l)}function Np(t,l){return t===l&&(t!==0||1/t===1/l)||t!==t&&l!==l}var $t=typeof Object.is==\"function\"?Object.is:Np;function zn(t,l){if($t(t,l))return!0;if(typeof t!=\"object\"||t===null||typeof l!=\"object\"||l===null)return!1;var a=Object.keys(t),e=Object.keys(l);if(a.length!==e.length)return!1;for(e=0;e<a.length;e++){var n=a[e];if(!qc.call(l,n)||!$t(t[n],l[n]))return!1}return!0}function Os(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function _s(t,l){var a=Os(t);t=0;for(var e;a;){if(a.nodeType===3){if(e=t+a.textContent.length,t<=l&&e>=l)return{node:a,offset:l-t};t=e}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Os(a)}}function dr(t,l){return t&&l?t===l?!0:t&&t.nodeType===3?!1:l&&l.nodeType===3?dr(t,l.parentNode):\"contains\"in t?t.contains(l):t.compareDocumentPosition?!!(t.compareDocumentPosition(l)&16):!1:!1}function rr(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var l=ju(t.document);l instanceof t.HTMLIFrameElement;){try{var a=typeof l.contentWindow.location.href==\"string\"}catch{a=!1}if(a)t=l.contentWindow;else break;l=ju(t.document)}return l}function qf(t){var l=t&&t.nodeName&&t.nodeName.toLowerCase();return l&&(l===\"input\"&&(t.type===\"text\"||t.type===\"search\"||t.type===\"tel\"||t.type===\"url\"||t.type===\"password\")||l===\"textarea\"||t.contentEditable===\"true\")}var xp=Gl&&\"documentMode\"in document&&11>=document.documentMode,ce=null,Zc=null,on=null,Lc=!1;function Ds(t,l,a){var e=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Lc||ce==null||ce!==ju(e)||(e=ce,\"selectionStart\"in e&&qf(e)?e={start:e.selectionStart,end:e.selectionEnd}:(e=(e.ownerDocument&&e.ownerDocument.defaultView||window).getSelection(),e={anchorNode:e.anchorNode,anchorOffset:e.anchorOffset,focusNode:e.focusNode,focusOffset:e.focusOffset}),on&&zn(on,e)||(on=e,e=ei(Zc,\"onSelect\"),0<e.length&&(l=new di(\"onSelect\",\"select\",null,l,a),t.push({event:l,listeners:e}),l.target=ce)))}function Ta(t,l){var a={};return a[t.toLowerCase()]=l.toLowerCase(),a[\"Webkit\"+t]=\"webkit\"+l,a[\"Moz\"+t]=\"moz\"+l,a}var fe={animationend:Ta(\"Animation\",\"AnimationEnd\"),animationiteration:Ta(\"Animation\",\"AnimationIteration\"),animationstart:Ta(\"Animation\",\"AnimationStart\"),transitionrun:Ta(\"Transition\",\"TransitionRun\"),transitionstart:Ta(\"Transition\",\"TransitionStart\"),transitioncancel:Ta(\"Transition\",\"TransitionCancel\"),transitionend:Ta(\"Transition\",\"TransitionEnd\")},ic={},mr={};Gl&&(mr=document.createElement(\"div\").style,\"AnimationEvent\"in window||(delete fe.animationend.animation,delete fe.animationiteration.animation,delete fe.animationstart.animation),\"TransitionEvent\"in window||delete fe.transitionend.transition);function wa(t){if(ic[t])return ic[t];if(!fe[t])return t;var l=fe[t],a;for(a in l)if(l.hasOwnProperty(a)&&a in mr)return ic[t]=l[a];return t}var pr=wa(\"animationend\"),vr=wa(\"animationiteration\"),gr=wa(\"animationstart\"),zp=wa(\"transitionrun\"),Tp=wa(\"transitionstart\"),Ep=wa(\"transitioncancel\"),br=wa(\"transitionend\"),hr=new Map,Vc=\"abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel\".split(\" \");Vc.push(\"scrollEnd\");function vl(t,l){hr.set(t,l),ja(l,[t])}var Xu=typeof reportError==\"function\"?reportError:function(t){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var l=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof t==\"object\"&&t!==null&&typeof t.message==\"string\"?String(t.message):String(t),error:t});if(!window.dispatchEvent(l))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",t);return}console.error(t)},ll=[],oe=0,Yf=0;function pi(){for(var t=oe,l=Yf=oe=0;l<t;){var a=ll[l];ll[l++]=null;var e=ll[l];ll[l++]=null;var n=ll[l];ll[l++]=null;var u=ll[l];if(ll[l++]=null,e!==null&&n!==null){var i=e.pending;i===null?n.next=n:(n.next=i.next,i.next=n),e.pending=n}u!==0&&yr(a,n,u)}}function vi(t,l,a,e){ll[oe++]=t,ll[oe++]=l,ll[oe++]=a,ll[oe++]=e,Yf|=e,t.lanes|=e,t=t.alternate,t!==null&&(t.lanes|=e)}function Gf(t,l,a,e){return vi(t,l,a,e),wu(t)}function Qa(t,l){return vi(t,null,null,l),wu(t)}function yr(t,l,a){t.lanes|=a;var e=t.alternate;e!==null&&(e.lanes|=a);for(var n=!1,u=t.return;u!==null;)u.childLanes|=a,e=u.alternate,e!==null&&(e.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(n=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,n&&l!==null&&(n=31-Jt(a),t=u.hiddenUpdates,e=t[n],e===null?t[n]=[l]:e.push(l),l.lane=a|536870912),u):null}function wu(t){if(50<hn)throw hn=0,mf=null,Error(N(185));for(var l=t.return;l!==null;)t=l,l=t.return;return t.tag===3?t.stateNode:null}var se={};function Ap(t,l,a,e){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=l,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=e,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Lt(t,l,a,e){return new Ap(t,l,a,e)}function jf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Bl(t,l){var a=t.alternate;return a===null?(a=Lt(t.tag,l,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=l,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&65011712,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,l=t.dependencies,a.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Sr(t,l){t.flags&=65011714;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=l,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,l=a.dependencies,t.dependencies=l===null?null:{lanes:l.lanes,firstContext:l.firstContext}),t}function Tu(t,l,a,e,n,u){var i=0;if(e=t,typeof t==\"function\")jf(t)&&(i=1);else if(typeof t==\"string\")i=_v(t,a,Nl.current)?26:t===\"html\"||t===\"head\"||t===\"body\"?27:5;else t:switch(t){case Uc:return t=Lt(31,a,l,n),t.elementType=Uc,t.lanes=u,t;case ae:return Da(a.children,n,u,l);case jd:i=8,n|=24;break;case _c:return t=Lt(12,a,l,n|2),t.elementType=_c,t.lanes=u,t;case Dc:return t=Lt(13,a,l,n),t.elementType=Dc,t.lanes=u,t;case Cc:return t=Lt(19,a,l,n),t.elementType=Cc,t.lanes=u,t;default:if(typeof t==\"object\"&&t!==null)switch(t.$$typeof){case Ul:i=10;break t;case Xd:i=9;break t;case Ef:i=11;break t;case Af:i=14;break t;case Jl:i=16,e=null;break t}i=29,a=Error(N(130,t===null?\"null\":typeof t,\"\")),e=null}return l=Lt(i,a,l,n),l.elementType=t,l.type=e,l.lanes=u,l}function Da(t,l,a,e){return t=Lt(7,t,e,l),t.lanes=a,t}function cc(t,l,a){return t=Lt(6,t,null,l),t.lanes=a,t}function Nr(t){var l=Lt(18,null,null,0);return l.stateNode=t,l}function fc(t,l,a){return l=Lt(4,t.children!==null?t.children:[],t.key,l),l.lanes=a,l.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},l}var Cs=new WeakMap;function il(t,l){if(typeof t==\"object\"&&t!==null){var a=Cs.get(t);return a!==void 0?a:(l={value:t,source:l,stack:rs(l)},Cs.set(t,l),l)}return{value:t,source:l,stack:rs(l)}}var de=[],re=0,Qu=null,Tn=0,el=[],nl=0,pa=null,hl=1,yl=\"\";function Dl(t,l){de[re++]=Tn,de[re++]=Qu,Qu=t,Tn=l}function xr(t,l,a){el[nl++]=hl,el[nl++]=yl,el[nl++]=pa,pa=t;var e=hl;t=yl;var n=32-Jt(e)-1;e&=~(1<<n),a+=1;var u=32-Jt(l)+n;if(30<u){var i=n-n%5;u=(e&(1<<i)-1).toString(32),e>>=i,n-=i,hl=1<<32-Jt(l)+n|a<<n|e,yl=u+t}else hl=1<<u|a<<n|e,yl=t}function Xf(t){t.return!==null&&(Dl(t,1),xr(t,1,0))}function wf(t){for(;t===Qu;)Qu=de[--re],de[re]=null,Tn=de[--re],de[re]=null;for(;t===pa;)pa=el[--nl],el[nl]=null,yl=el[--nl],el[nl]=null,hl=el[--nl],el[nl]=null}function zr(t,l){el[nl++]=hl,el[nl++]=yl,el[nl++]=pa,hl=l.id,yl=l.overflow,pa=t}var Tt=null,P=null,j=!1,ia=null,cl=!1,kc=Error(N(519));function va(t){var l=Error(N(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?\"text\":\"HTML\",\"\"));throw En(il(l,t)),kc}function Us(t){var l=t.stateNode,a=t.type,e=t.memoizedProps;switch(l[zt]=t,l[jt]=e,a){case\"dialog\":q(\"cancel\",l),q(\"close\",l);break;case\"iframe\":case\"object\":case\"embed\":q(\"load\",l);break;case\"video\":case\"audio\":for(a=0;a<_n.length;a++)q(_n[a],l);break;case\"source\":q(\"error\",l);break;case\"img\":case\"image\":case\"link\":q(\"error\",l),q(\"load\",l);break;case\"details\":q(\"toggle\",l);break;case\"input\":q(\"invalid\",l),Pd(l,e.value,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name,!0);break;case\"select\":q(\"invalid\",l);break;case\"textarea\":q(\"invalid\",l),lr(l,e.value,e.defaultValue,e.children)}a=e.children,typeof a!=\"string\"&&typeof a!=\"number\"&&typeof a!=\"bigint\"||l.textContent===\"\"+a||e.suppressHydrationWarning===!0||um(l.textContent,a)?(e.popover!=null&&(q(\"beforetoggle\",l),q(\"toggle\",l)),e.onScroll!=null&&q(\"scroll\",l),e.onScrollEnd!=null&&q(\"scrollend\",l),e.onClick!=null&&(l.onclick=Hl),l=!0):l=!1,l||va(t,!0)}function Hs(t){for(Tt=t.return;Tt;)switch(Tt.tag){case 5:case 31:case 13:cl=!1;return;case 27:case 3:cl=!0;return;default:Tt=Tt.return}}function Ia(t){if(t!==Tt)return!1;if(!j)return Hs(t),j=!0,!1;var l=t.tag,a;if((a=l!==3&&l!==27)&&((a=l===5)&&(a=t.type,a=!(a!==\"form\"&&a!==\"button\")||hf(t.type,t.memoizedProps)),a=!a),a&&P&&va(t),Hs(t),l===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(N(317));P=Nd(t)}else if(l===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(N(317));P=Nd(t)}else l===27?(l=P,ya(t.type)?(t=xf,xf=null,P=t):P=l):P=Tt?ol(t.stateNode.nextSibling):null;return!0}function Ra(){P=Tt=null,j=!1}function oc(){var t=ia;return t!==null&&(Yt===null?Yt=t:Yt.push.apply(Yt,t),ia=null),t}function En(t){ia===null?ia=[t]:ia.push(t)}var Kc=xl(null),Za=null,Rl=null;function $l(t,l,a){W(Kc,l._currentValue),l._currentValue=a}function ql(t){t._currentValue=Kc.current,ht(Kc)}function Jc(t,l,a){for(;t!==null;){var e=t.alternate;if((t.childLanes&l)!==l?(t.childLanes|=l,e!==null&&(e.childLanes|=l)):e!==null&&(e.childLanes&l)!==l&&(e.childLanes|=l),t===a)break;t=t.return}}function Wc(t,l,a,e){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var u=n.dependencies;if(u!==null){var i=n.child;u=u.firstContext;t:for(;u!==null;){var c=u;u=n;for(var f=0;f<l.length;f++)if(c.context===l[f]){u.lanes|=a,c=u.alternate,c!==null&&(c.lanes|=a),Jc(u.return,a,t),e||(i=null);break t}u=c.next}}else if(n.tag===18){if(i=n.return,i===null)throw Error(N(341));i.lanes|=a,u=i.alternate,u!==null&&(u.lanes|=a),Jc(i,a,t),i=null}else i=n.child;if(i!==null)i.return=n;else for(i=n;i!==null;){if(i===t){i=null;break}if(n=i.sibling,n!==null){n.return=i.return,i=n;break}i=i.return}n=i}}function Re(t,l,a,e){t=null;for(var n=l,u=!1;n!==null;){if(!u){if((n.flags&524288)!==0)u=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var i=n.alternate;if(i===null)throw Error(N(387));if(i=i.memoizedProps,i!==null){var c=n.type;$t(n.pendingProps.value,i.value)||(t!==null?t.push(c):t=[c])}}else if(n===Bu.current){if(i=n.alternate,i===null)throw Error(N(387));i.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(Cn):t=[Cn])}n=n.return}t!==null&&Wc(l,t,a,e),l.flags|=262144}function Zu(t){for(t=t.firstContext;t!==null;){if(!$t(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ba(t){Za=t,Rl=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Et(t){return Tr(Za,t)}function su(t,l){return Za===null&&Ba(t),Tr(t,l)}function Tr(t,l){var a=l._currentValue;if(l={context:l,memoizedValue:a,next:null},Rl===null){if(t===null)throw Error(N(308));Rl=l,t.dependencies={lanes:0,firstContext:l},t.flags|=524288}else Rl=Rl.next=l;return a}var Mp=typeof AbortController<\"u\"?AbortController:function(){var t=[],l=this.signal={aborted:!1,addEventListener:function(a,e){t.push(e)}};this.abort=function(){l.aborted=!0,t.forEach(function(a){return a()})}},Op=vt.unstable_scheduleCallback,_p=vt.unstable_NormalPriority,st={$$typeof:Ul,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Qf(){return{controller:new Mp,data:new Map,refCount:0}}function Xn(t){t.refCount--,t.refCount===0&&Op(_p,function(){t.controller.abort()})}var sn=null,$c=0,Te=0,be=null;function Dp(t,l){if(sn===null){var a=sn=[];$c=0,Te=po(),be={status:\"pending\",value:void 0,then:function(e){a.push(e)}}}return $c++,l.then(Rs,Rs),l}function Rs(){if(--$c===0&&sn!==null){be!==null&&(be.status=\"fulfilled\");var t=sn;sn=null,Te=0,be=null;for(var l=0;l<t.length;l++)(0,t[l])()}}function Cp(t,l){var a=[],e={status:\"pending\",value:null,reason:null,then:function(n){a.push(n)}};return t.then(function(){e.status=\"fulfilled\",e.value=l;for(var n=0;n<a.length;n++)(0,a[n])(l)},function(n){for(e.status=\"rejected\",e.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),e}var Bs=O.S;O.S=function(t,l){G0=kt(),typeof l==\"object\"&&l!==null&&typeof l.then==\"function\"&&Dp(t,l),Bs!==null&&Bs(t,l)};var Ca=xl(null);function Zf(){var t=Ca.current;return t!==null?t:k.pooledCache}function Eu(t,l){l===null?W(Ca,Ca.current):W(Ca,l.pool)}function Er(){var t=Zf();return t===null?null:{parent:st._currentValue,pool:t}}var Be=Error(N(460)),Lf=Error(N(474)),gi=Error(N(542)),Lu={then:function(){}};function qs(t){return t=t.status,t===\"fulfilled\"||t===\"rejected\"}function Ar(t,l,a){switch(a=t[a],a===void 0?t.push(l):a!==l&&(l.then(Hl,Hl),l=a),l.status){case\"fulfilled\":return l.value;case\"rejected\":throw t=l.reason,Gs(t),t;default:if(typeof l.status==\"string\")l.then(Hl,Hl);else{if(t=k,t!==null&&100<t.shellSuspendCounter)throw Error(N(482));t=l,t.status=\"pending\",t.then(function(e){if(l.status===\"pending\"){var n=l;n.status=\"fulfilled\",n.value=e}},function(e){if(l.status===\"pending\"){var n=l;n.status=\"rejected\",n.reason=e}})}switch(l.status){case\"fulfilled\":return l.value;case\"rejected\":throw t=l.reason,Gs(t),t}throw Ua=l,Be}}function Ma(t){try{var l=t._init;return l(t._payload)}catch(a){throw a!==null&&typeof a==\"object\"&&typeof a.then==\"function\"?(Ua=a,Be):a}}var Ua=null;function Ys(){if(Ua===null)throw Error(N(459));var t=Ua;return Ua=null,t}function Gs(t){if(t===Be||t===gi)throw Error(N(483))}var he=null,An=0;function du(t){var l=An;return An+=1,he===null&&(he=[]),Ar(he,t,l)}function $e(t,l){l=l.props.ref,t.ref=l!==void 0?l:null}function ru(t,l){throw l.$$typeof===b1?Error(N(525)):(t=Object.prototype.toString.call(l),Error(N(31,t===\"[object Object]\"?\"object with keys {\"+Object.keys(l).join(\", \")+\"}\":t)))}function Mr(t){function l(v,d){if(t){var h=v.deletions;h===null?(v.deletions=[d],v.flags|=16):h.push(d)}}function a(v,d){if(!t)return null;for(;d!==null;)l(v,d),d=d.sibling;return null}function e(v){for(var d=new Map;v!==null;)v.key!==null?d.set(v.key,v):d.set(v.index,v),v=v.sibling;return d}function n(v,d){return v=Bl(v,d),v.index=0,v.sibling=null,v}function u(v,d,h){return v.index=h,t?(h=v.alternate,h!==null?(h=h.index,h<d?(v.flags|=67108866,d):h):(v.flags|=67108866,d)):(v.flags|=1048576,d)}function i(v){return t&&v.alternate===null&&(v.flags|=67108866),v}function c(v,d,h,y){return d===null||d.tag!==6?(d=cc(h,v.mode,y),d.return=v,d):(d=n(d,h),d.return=v,d)}function f(v,d,h,y){var A=h.type;return A===ae?p(v,d,h.props.children,y,h.key):d!==null&&(d.elementType===A||typeof A==\"object\"&&A!==null&&A.$$typeof===Jl&&Ma(A)===d.type)?(d=n(d,h.props),$e(d,h),d.return=v,d):(d=Tu(h.type,h.key,h.props,null,v.mode,y),$e(d,h),d.return=v,d)}function s(v,d,h,y){return d===null||d.tag!==4||d.stateNode.containerInfo!==h.containerInfo||d.stateNode.implementation!==h.implementation?(d=fc(h,v.mode,y),d.return=v,d):(d=n(d,h.children||[]),d.return=v,d)}function p(v,d,h,y,A){return d===null||d.tag!==7?(d=Da(h,v.mode,y,A),d.return=v,d):(d=n(d,h),d.return=v,d)}function b(v,d,h){if(typeof d==\"string\"&&d!==\"\"||typeof d==\"number\"||typeof d==\"bigint\")return d=cc(\"\"+d,v.mode,h),d.return=v,d;if(typeof d==\"object\"&&d!==null){switch(d.$$typeof){case au:return h=Tu(d.type,d.key,d.props,null,v.mode,h),$e(h,d),h.return=v,h;case ln:return d=fc(d,v.mode,h),d.return=v,d;case Jl:return d=Ma(d),b(v,d,h)}if(an(d)||Je(d))return d=Da(d,v.mode,h,null),d.return=v,d;if(typeof d.then==\"function\")return b(v,du(d),h);if(d.$$typeof===Ul)return b(v,su(v,d),h);ru(v,d)}return null}function r(v,d,h,y){var A=d!==null?d.key:null;if(typeof h==\"string\"&&h!==\"\"||typeof h==\"number\"||typeof h==\"bigint\")return A!==null?null:c(v,d,\"\"+h,y);if(typeof h==\"object\"&&h!==null){switch(h.$$typeof){case au:return h.key===A?f(v,d,h,y):null;case ln:return h.key===A?s(v,d,h,y):null;case Jl:return h=Ma(h),r(v,d,h,y)}if(an(h)||Je(h))return A!==null?null:p(v,d,h,y,null);if(typeof h.then==\"function\")return r(v,d,du(h),y);if(h.$$typeof===Ul)return r(v,d,su(v,h),y);ru(v,h)}return null}function g(v,d,h,y,A){if(typeof y==\"string\"&&y!==\"\"||typeof y==\"number\"||typeof y==\"bigint\")return v=v.get(h)||null,c(d,v,\"\"+y,A);if(typeof y==\"object\"&&y!==null){switch(y.$$typeof){case au:return v=v.get(y.key===null?h:y.key)||null,f(d,v,y,A);case ln:return v=v.get(y.key===null?h:y.key)||null,s(d,v,y,A);case Jl:return y=Ma(y),g(v,d,h,y,A)}if(an(y)||Je(y))return v=v.get(h)||null,p(d,v,y,A,null);if(typeof y.then==\"function\")return g(v,d,h,du(y),A);if(y.$$typeof===Ul)return g(v,d,h,su(d,y),A);ru(d,y)}return null}function S(v,d,h,y){for(var A=null,U=null,E=d,_=d=0,z=null;E!==null&&_<h.length;_++){E.index>_?(z=E,E=null):z=E.sibling;var M=r(v,E,h[_],y);if(M===null){E===null&&(E=z);break}t&&E&&M.alternate===null&&l(v,E),d=u(M,d,_),U===null?A=M:U.sibling=M,U=M,E=z}if(_===h.length)return a(v,E),j&&Dl(v,_),A;if(E===null){for(;_<h.length;_++)E=b(v,h[_],y),E!==null&&(d=u(E,d,_),U===null?A=E:U.sibling=E,U=E);return j&&Dl(v,_),A}for(E=e(E);_<h.length;_++)z=g(E,v,_,h[_],y),z!==null&&(t&&z.alternate!==null&&E.delete(z.key===null?_:z.key),d=u(z,d,_),U===null?A=z:U.sibling=z,U=z);return t&&E.forEach(function(rt){return l(v,rt)}),j&&Dl(v,_),A}function x(v,d,h,y){if(h==null)throw Error(N(151));for(var A=null,U=null,E=d,_=d=0,z=null,M=h.next();E!==null&&!M.done;_++,M=h.next()){E.index>_?(z=E,E=null):z=E.sibling;var rt=r(v,E,M.value,y);if(rt===null){E===null&&(E=z);break}t&&E&&rt.alternate===null&&l(v,E),d=u(rt,d,_),U===null?A=rt:U.sibling=rt,U=rt,E=z}if(M.done)return a(v,E),j&&Dl(v,_),A;if(E===null){for(;!M.done;_++,M=h.next())M=b(v,M.value,y),M!==null&&(d=u(M,d,_),U===null?A=M:U.sibling=M,U=M);return j&&Dl(v,_),A}for(E=e(E);!M.done;_++,M=h.next())M=g(E,v,_,M.value,y),M!==null&&(t&&M.alternate!==null&&E.delete(M.key===null?_:M.key),d=u(M,d,_),U===null?A=M:U.sibling=M,U=M);return t&&E.forEach(function(Mt){return l(v,Mt)}),j&&Dl(v,_),A}function D(v,d,h,y){if(typeof h==\"object\"&&h!==null&&h.type===ae&&h.key===null&&(h=h.props.children),typeof h==\"object\"&&h!==null){switch(h.$$typeof){case au:t:{for(var A=h.key;d!==null;){if(d.key===A){if(A=h.type,A===ae){if(d.tag===7){a(v,d.sibling),y=n(d,h.props.children),y.return=v,v=y;break t}}else if(d.elementType===A||typeof A==\"object\"&&A!==null&&A.$$typeof===Jl&&Ma(A)===d.type){a(v,d.sibling),y=n(d,h.props),$e(y,h),y.return=v,v=y;break t}a(v,d);break}else l(v,d);d=d.sibling}h.type===ae?(y=Da(h.props.children,v.mode,y,h.key),y.return=v,v=y):(y=Tu(h.type,h.key,h.props,null,v.mode,y),$e(y,h),y.return=v,v=y)}return i(v);case ln:t:{for(A=h.key;d!==null;){if(d.key===A)if(d.tag===4&&d.stateNode.containerInfo===h.containerInfo&&d.stateNode.implementation===h.implementation){a(v,d.sibling),y=n(d,h.children||[]),y.return=v,v=y;break t}else{a(v,d);break}else l(v,d);d=d.sibling}y=fc(h,v.mode,y),y.return=v,v=y}return i(v);case Jl:return h=Ma(h),D(v,d,h,y)}if(an(h))return S(v,d,h,y);if(Je(h)){if(A=Je(h),typeof A!=\"function\")throw Error(N(150));return h=A.call(h),x(v,d,h,y)}if(typeof h.then==\"function\")return D(v,d,du(h),y);if(h.$$typeof===Ul)return D(v,d,su(v,h),y);ru(v,h)}return typeof h==\"string\"&&h!==\"\"||typeof h==\"number\"||typeof h==\"bigint\"?(h=\"\"+h,d!==null&&d.tag===6?(a(v,d.sibling),y=n(d,h),y.return=v,v=y):(a(v,d),y=cc(h,v.mode,y),y.return=v,v=y),i(v)):a(v,d)}return function(v,d,h,y){try{An=0;var A=D(v,d,h,y);return he=null,A}catch(E){if(E===Be||E===gi)throw E;var U=Lt(29,E,null,v.mode);return U.lanes=y,U.return=v,U}}}var qa=Mr(!0),Or=Mr(!1),Wl=!1;function Vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Fc(t,l){t=t.updateQueue,l.updateQueue===t&&(l.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function ca(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function fa(t,l,a){var e=t.updateQueue;if(e===null)return null;if(e=e.shared,(X&2)!==0){var n=e.pending;return n===null?l.next=l:(l.next=n.next,n.next=l),e.pending=l,l=wu(t),yr(t,null,a),l}return vi(t,e,l,a),wu(t)}function dn(t,l,a){if(l=l.updateQueue,l!==null&&(l=l.shared,(a&4194048)!==0)){var e=l.lanes;e&=t.pendingLanes,a|=e,l.lanes=a,kd(t,a)}}function sc(t,l){var a=t.updateQueue,e=t.alternate;if(e!==null&&(e=e.updateQueue,a===e)){var n=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var i={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?n=u=i:u=u.next=i,a=a.next}while(a!==null);u===null?n=u=l:u=u.next=l}else n=u=l;a={baseState:e.baseState,firstBaseUpdate:n,lastBaseUpdate:u,shared:e.shared,callbacks:e.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=l:t.next=l,a.lastBaseUpdate=l}var Ic=!1;function rn(){if(Ic){var t=be;if(t!==null)throw t}}function mn(t,l,a,e){Ic=!1;var n=t.updateQueue;Wl=!1;var u=n.firstBaseUpdate,i=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var f=c,s=f.next;f.next=null,i===null?u=s:i.next=s,i=f;var p=t.alternate;p!==null&&(p=p.updateQueue,c=p.lastBaseUpdate,c!==i&&(c===null?p.firstBaseUpdate=s:c.next=s,p.lastBaseUpdate=f))}if(u!==null){var b=n.baseState;i=0,p=s=f=null,c=u;do{var r=c.lane&-536870913,g=r!==c.lane;if(g?(G&r)===r:(e&r)===r){r!==0&&r===Te&&(Ic=!0),p!==null&&(p=p.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var S=t,x=c;r=l;var D=a;switch(x.tag){case 1:if(S=x.payload,typeof S==\"function\"){b=S.call(D,b,r);break t}b=S;break t;case 3:S.flags=S.flags&-65537|128;case 0:if(S=x.payload,r=typeof S==\"function\"?S.call(D,b,r):S,r==null)break t;b=tt({},b,r);break t;case 2:Wl=!0}}r=c.callback,r!==null&&(t.flags|=64,g&&(t.flags|=8192),g=n.callbacks,g===null?n.callbacks=[r]:g.push(r))}else g={lane:r,tag:c.tag,payload:c.payload,callback:c.callback,next:null},p===null?(s=p=g,f=b):p=p.next=g,i|=r;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;g=c,c=g.next,g.next=null,n.lastBaseUpdate=g,n.shared.pending=null}}while(!0);p===null&&(f=b),n.baseState=f,n.firstBaseUpdate=s,n.lastBaseUpdate=p,u===null&&(n.shared.lanes=0),ba|=i,t.lanes=i,t.memoizedState=b}}function _r(t,l){if(typeof t!=\"function\")throw Error(N(191,t));t.call(l)}function Dr(t,l){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)_r(a[t],l)}var Ee=xl(null),Vu=xl(0);function js(t,l){t=Ql,W(Vu,t),W(Ee,l),Ql=t|l.baseLanes}function Pc(){W(Vu,Ql),W(Ee,Ee.current)}function kf(){Ql=Vu.current,ht(Ee),ht(Vu)}var Ft=xl(null),fl=null;function Fl(t){var l=t.alternate;W(it,it.current&1),W(Ft,t),fl===null&&(l===null||Ee.current!==null||l.memoizedState!==null)&&(fl=t)}function tf(t){W(it,it.current),W(Ft,t),fl===null&&(fl=t)}function Cr(t){t.tag===22?(W(it,it.current),W(Ft,t),fl===null&&(fl=t)):Il(t)}function Il(){W(it,it.current),W(Ft,Ft.current)}function Zt(t){ht(Ft),fl===t&&(fl=null),ht(it)}var it=xl(0);function ku(t){for(var l=t;l!==null;){if(l.tag===13){var a=l.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Sf(a)||Nf(a)))return l}else if(l.tag===19&&(l.memoizedProps.revealOrder===\"forwards\"||l.memoizedProps.revealOrder===\"backwards\"||l.memoizedProps.revealOrder===\"unstable_legacy-backwards\"||l.memoizedProps.revealOrder===\"together\")){if((l.flags&128)!==0)return l}else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break;for(;l.sibling===null;){if(l.return===null||l.return===t)return null;l=l.return}l.sibling.return=l.return,l=l.sibling}return null}var jl=0,H=null,V=null,ft=null,Ku=!1,ye=!1,Ya=!1,Ju=0,Mn=0,Se=null,Up=0;function nt(){throw Error(N(321))}function Kf(t,l){if(l===null)return!1;for(var a=0;a<l.length&&a<t.length;a++)if(!$t(t[a],l[a]))return!1;return!0}function Jf(t,l,a,e,n,u){return jl=u,H=l,l.memoizedState=null,l.updateQueue=null,l.lanes=0,O.H=t===null||t.memoizedState===null?f0:uo,Ya=!1,u=a(e,n),Ya=!1,ye&&(u=Hr(l,a,e,n)),Ur(t),u}function Ur(t){O.H=On;var l=V!==null&&V.next!==null;if(jl=0,ft=V=H=null,Ku=!1,Mn=0,Se=null,l)throw Error(N(300));t===null||dt||(t=t.dependencies,t!==null&&Zu(t)&&(dt=!0))}function Hr(t,l,a,e){H=t;var n=0;do{if(ye&&(Se=null),Mn=0,ye=!1,25<=n)throw Error(N(301));if(n+=1,ft=V=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}O.H=o0,u=l(a,e)}while(ye);return u}function Hp(){var t=O.H,l=t.useState()[0];return l=typeof l.then==\"function\"?wn(l):l,t=t.useState()[0],(V!==null?V.memoizedState:null)!==t&&(H.flags|=1024),l}function Wf(){var t=Ju!==0;return Ju=0,t}function $f(t,l,a){l.updateQueue=t.updateQueue,l.flags&=-2053,t.lanes&=~a}function Ff(t){if(Ku){for(t=t.memoizedState;t!==null;){var l=t.queue;l!==null&&(l.pending=null),t=t.next}Ku=!1}jl=0,ft=V=H=null,ye=!1,Mn=Ju=0,Se=null}function Ct(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ft===null?H.memoizedState=ft=t:ft=ft.next=t,ft}function ct(){if(V===null){var t=H.alternate;t=t!==null?t.memoizedState:null}else t=V.next;var l=ft===null?H.memoizedState:ft.next;if(l!==null)ft=l,V=t;else{if(t===null)throw H.alternate===null?Error(N(467)):Error(N(310));V=t,t={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},ft===null?H.memoizedState=ft=t:ft=ft.next=t}return ft}function bi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function wn(t){var l=Mn;return Mn+=1,Se===null&&(Se=[]),t=Ar(Se,t,l),l=H,(ft===null?l.memoizedState:ft.next)===null&&(l=l.alternate,O.H=l===null||l.memoizedState===null?f0:uo),t}function hi(t){if(t!==null&&typeof t==\"object\"){if(typeof t.then==\"function\")return wn(t);if(t.$$typeof===Ul)return Et(t)}throw Error(N(438,String(t)))}function If(t){var l=null,a=H.updateQueue;if(a!==null&&(l=a.memoCache),l==null){var e=H.alternate;e!==null&&(e=e.updateQueue,e!==null&&(e=e.memoCache,e!=null&&(l={data:e.data.map(function(n){return n.slice()}),index:0})))}if(l==null&&(l={data:[],index:0}),a===null&&(a=bi(),H.updateQueue=a),a.memoCache=l,a=l.data[l.index],a===void 0)for(a=l.data[l.index]=Array(t),e=0;e<t;e++)a[e]=h1;return l.index++,a}function Xl(t,l){return typeof l==\"function\"?l(t):l}function Au(t){var l=ct();return Pf(l,V,t)}function Pf(t,l,a){var e=t.queue;if(e===null)throw Error(N(311));e.lastRenderedReducer=a;var n=t.baseQueue,u=e.pending;if(u!==null){if(n!==null){var i=n.next;n.next=u.next,u.next=i}l.baseQueue=n=u,e.pending=null}if(u=t.baseState,n===null)t.memoizedState=u;else{l=n.next;var c=i=null,f=null,s=l,p=!1;do{var b=s.lane&-536870913;if(b!==s.lane?(G&b)===b:(jl&b)===b){var r=s.revertLane;if(r===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null}),b===Te&&(p=!0);else if((jl&r)===r){s=s.next,r===Te&&(p=!0);continue}else b={lane:0,revertLane:s.revertLane,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},f===null?(c=f=b,i=u):f=f.next=b,H.lanes|=r,ba|=r;b=s.action,Ya&&a(u,b),u=s.hasEagerState?s.eagerState:a(u,b)}else r={lane:b,revertLane:s.revertLane,gesture:s.gesture,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},f===null?(c=f=r,i=u):f=f.next=r,H.lanes|=b,ba|=b;s=s.next}while(s!==null&&s!==l);if(f===null?i=u:f.next=c,!$t(u,t.memoizedState)&&(dt=!0,p&&(a=be,a!==null)))throw a;t.memoizedState=u,t.baseState=i,t.baseQueue=f,e.lastRenderedState=u}return n===null&&(e.lanes=0),[t.memoizedState,e.dispatch]}function dc(t){var l=ct(),a=l.queue;if(a===null)throw Error(N(311));a.lastRenderedReducer=t;var e=a.dispatch,n=a.pending,u=l.memoizedState;if(n!==null){a.pending=null;var i=n=n.next;do u=t(u,i.action),i=i.next;while(i!==n);$t(u,l.memoizedState)||(dt=!0),l.memoizedState=u,l.baseQueue===null&&(l.baseState=u),a.lastRenderedState=u}return[u,e]}function Rr(t,l,a){var e=H,n=ct(),u=j;if(u){if(a===void 0)throw Error(N(407));a=a()}else a=l();var i=!$t((V||n).memoizedState,a);if(i&&(n.memoizedState=a,dt=!0),n=n.queue,to(Yr.bind(null,e,n,t),[t]),n.getSnapshot!==l||i||ft!==null&&ft.memoizedState.tag&1){if(e.flags|=2048,Ae(9,{destroy:void 0},qr.bind(null,e,n,a,l),null),k===null)throw Error(N(349));u||(jl&127)!==0||Br(e,l,a)}return a}function Br(t,l,a){t.flags|=16384,t={getSnapshot:l,value:a},l=H.updateQueue,l===null?(l=bi(),H.updateQueue=l,l.stores=[t]):(a=l.stores,a===null?l.stores=[t]:a.push(t))}function qr(t,l,a,e){l.value=a,l.getSnapshot=e,Gr(l)&&jr(t)}function Yr(t,l,a){return a(function(){Gr(l)&&jr(t)})}function Gr(t){var l=t.getSnapshot;t=t.value;try{var a=l();return!$t(t,a)}catch{return!0}}function jr(t){var l=Qa(t,2);l!==null&&Gt(l,t,2)}function lf(t){var l=Ct();if(typeof t==\"function\"){var a=t;if(t=a(),Ya){ta(!0);try{a()}finally{ta(!1)}}}return l.memoizedState=l.baseState=t,l.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xl,lastRenderedState:t},l}function Xr(t,l,a,e){return t.baseState=a,Pf(t,V,typeof e==\"function\"?e:Xl)}function Rp(t,l,a,e,n){if(Si(t))throw Error(N(485));if(t=l.action,t!==null){var u={payload:n,action:t,next:null,isTransition:!0,status:\"pending\",value:null,reason:null,listeners:[],then:function(i){u.listeners.push(i)}};O.T!==null?a(!0):u.isTransition=!1,e(u),a=l.pending,a===null?(u.next=l.pending=u,wr(l,u)):(u.next=a.next,l.pending=a.next=u)}}function wr(t,l){var a=l.action,e=l.payload,n=t.state;if(l.isTransition){var u=O.T,i={};O.T=i;try{var c=a(n,e),f=O.S;f!==null&&f(i,c),Xs(t,l,c)}catch(s){af(t,l,s)}finally{u!==null&&i.types!==null&&(u.types=i.types),O.T=u}}else try{u=a(n,e),Xs(t,l,u)}catch(s){af(t,l,s)}}function Xs(t,l,a){a!==null&&typeof a==\"object\"&&typeof a.then==\"function\"?a.then(function(e){ws(t,l,e)},function(e){return af(t,l,e)}):ws(t,l,a)}function ws(t,l,a){l.status=\"fulfilled\",l.value=a,Qr(l),t.state=a,l=t.pending,l!==null&&(a=l.next,a===l?t.pending=null:(a=a.next,l.next=a,wr(t,a)))}function af(t,l,a){var e=t.pending;if(t.pending=null,e!==null){e=e.next;do l.status=\"rejected\",l.reason=a,Qr(l),l=l.next;while(l!==e)}t.action=null}function Qr(t){t=t.listeners;for(var l=0;l<t.length;l++)(0,t[l])()}function Zr(t,l){return l}function Qs(t,l){if(j){var a=k.formState;if(a!==null){t:{var e=H;if(j){if(P){l:{for(var n=P,u=cl;n.nodeType!==8;){if(!u){n=null;break l}if(n=ol(n.nextSibling),n===null){n=null;break l}}u=n.data,n=u===\"F!\"||u===\"F\"?n:null}if(n){P=ol(n.nextSibling),e=n.data===\"F!\";break t}}va(e)}e=!1}e&&(l=a[0])}}return a=Ct(),a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zr,lastRenderedState:l},a.queue=e,a=u0.bind(null,H,e),e.dispatch=a,e=lf(!1),u=no.bind(null,H,!1,e.queue),e=Ct(),n={state:l,dispatch:null,action:t,pending:null},e.queue=n,a=Rp.bind(null,H,n,u,a),n.dispatch=a,e.memoizedState=t,[l,a,!1]}function Zs(t){var l=ct();return Lr(l,V,t)}function Lr(t,l,a){if(l=Pf(t,l,Zr)[0],t=Au(Xl)[0],typeof l==\"object\"&&l!==null&&typeof l.then==\"function\")try{var e=wn(l)}catch(i){throw i===Be?gi:i}else e=l;l=ct();var n=l.queue,u=n.dispatch;return a!==l.memoizedState&&(H.flags|=2048,Ae(9,{destroy:void 0},Bp.bind(null,n,a),null)),[e,u,t]}function Bp(t,l){t.action=l}function Ls(t){var l=ct(),a=V;if(a!==null)return Lr(l,a,t);ct(),l=l.memoizedState,a=ct();var e=a.queue.dispatch;return a.memoizedState=t,[l,e,!1]}function Ae(t,l,a,e){return t={tag:t,create:a,deps:e,inst:l,next:null},l=H.updateQueue,l===null&&(l=bi(),H.updateQueue=l),a=l.lastEffect,a===null?l.lastEffect=t.next=t:(e=a.next,a.next=t,t.next=e,l.lastEffect=t),t}function Vr(){return ct().memoizedState}function Mu(t,l,a,e){var n=Ct();H.flags|=t,n.memoizedState=Ae(1|l,{destroy:void 0},a,e===void 0?null:e)}function yi(t,l,a,e){var n=ct();e=e===void 0?null:e;var u=n.memoizedState.inst;V!==null&&e!==null&&Kf(e,V.memoizedState.deps)?n.memoizedState=Ae(l,u,a,e):(H.flags|=t,n.memoizedState=Ae(1|l,u,a,e))}function Vs(t,l){Mu(8390656,8,t,l)}function to(t,l){yi(2048,8,t,l)}function qp(t){H.flags|=4;var l=H.updateQueue;if(l===null)l=bi(),H.updateQueue=l,l.events=[t];else{var a=l.events;a===null?l.events=[t]:a.push(t)}}function kr(t){var l=ct().memoizedState;return qp({ref:l,nextImpl:t}),function(){if((X&2)!==0)throw Error(N(440));return l.impl.apply(void 0,arguments)}}function Kr(t,l){return yi(4,2,t,l)}function Jr(t,l){return yi(4,4,t,l)}function Wr(t,l){if(typeof l==\"function\"){t=t();var a=l(t);return function(){typeof a==\"function\"?a():l(null)}}if(l!=null)return t=t(),l.current=t,function(){l.current=null}}function $r(t,l,a){a=a!=null?a.concat([t]):null,yi(4,4,Wr.bind(null,l,t),a)}function lo(){}function Fr(t,l){var a=ct();l=l===void 0?null:l;var e=a.memoizedState;return l!==null&&Kf(l,e[1])?e[0]:(a.memoizedState=[t,l],t)}function Ir(t,l){var a=ct();l=l===void 0?null:l;var e=a.memoizedState;if(l!==null&&Kf(l,e[1]))return e[0];if(e=t(),Ya){ta(!0);try{t()}finally{ta(!1)}}return a.memoizedState=[e,l],e}function ao(t,l,a){return a===void 0||(jl&1073741824)!==0&&(G&261930)===0?t.memoizedState=l:(t.memoizedState=a,t=X0(),H.lanes|=t,ba|=t,a)}function Pr(t,l,a,e){return $t(a,l)?a:Ee.current!==null?(t=ao(t,a,e),$t(t,l)||(dt=!0),t):(jl&42)===0||(jl&1073741824)!==0&&(G&261930)===0?(dt=!0,t.memoizedState=a):(t=X0(),H.lanes|=t,ba|=t,l)}function t0(t,l,a,e,n){var u=w.p;w.p=u!==0&&8>u?u:8;var i=O.T,c={};O.T=c,no(t,!1,l,a);try{var f=n(),s=O.S;if(s!==null&&s(c,f),f!==null&&typeof f==\"object\"&&typeof f.then==\"function\"){var p=Cp(f,e);pn(t,l,p,Wt(t))}else pn(t,l,e,Wt(t))}catch(b){pn(t,l,{then:function(){},status:\"rejected\",reason:b},Wt())}finally{w.p=u,i!==null&&c.types!==null&&(i.types=c.types),O.T=i}}function Yp(){}function ef(t,l,a,e){if(t.tag!==5)throw Error(N(476));var n=l0(t).queue;t0(t,n,l,_a,a===null?Yp:function(){return a0(t),a(e)})}function l0(t){var l=t.memoizedState;if(l!==null)return l;l={memoizedState:_a,baseState:_a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xl,lastRenderedState:_a},next:null};var a={};return l.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Xl,lastRenderedState:a},next:null},t.memoizedState=l,t=t.alternate,t!==null&&(t.memoizedState=l),l}function a0(t){var l=l0(t);l.next===null&&(l=t.alternate.memoizedState),pn(t,l.next.queue,{},Wt())}function eo(){return Et(Cn)}function e0(){return ct().memoizedState}function n0(){return ct().memoizedState}function Gp(t){for(var l=t.return;l!==null;){switch(l.tag){case 24:case 3:var a=Wt();t=ca(a);var e=fa(l,t,a);e!==null&&(Gt(e,l,a),dn(e,l,a)),l={cache:Qf()},t.payload=l;return}l=l.return}}function jp(t,l,a){var e=Wt();a={lane:e,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Si(t)?i0(l,a):(a=Gf(t,l,a,e),a!==null&&(Gt(a,t,e),c0(a,l,e)))}function u0(t,l,a){var e=Wt();pn(t,l,a,e)}function pn(t,l,a,e){var n={lane:e,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Si(t))i0(l,n);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=l.lastRenderedReducer,u!==null))try{var i=l.lastRenderedState,c=u(i,a);if(n.hasEagerState=!0,n.eagerState=c,$t(c,i))return vi(t,l,n,0),k===null&&pi(),!1}catch{}if(a=Gf(t,l,n,e),a!==null)return Gt(a,t,e),c0(a,l,e),!0}return!1}function no(t,l,a,e){if(e={lane:2,revertLane:po(),gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},Si(t)){if(l)throw Error(N(479))}else l=Gf(t,a,e,2),l!==null&&Gt(l,t,2)}function Si(t){var l=t.alternate;return t===H||l!==null&&l===H}function i0(t,l){ye=Ku=!0;var a=t.pending;a===null?l.next=l:(l.next=a.next,a.next=l),t.pending=l}function c0(t,l,a){if((a&4194048)!==0){var e=l.lanes;e&=t.pendingLanes,a|=e,l.lanes=a,kd(t,a)}}var On={readContext:Et,use:hi,useCallback:nt,useContext:nt,useEffect:nt,useImperativeHandle:nt,useLayoutEffect:nt,useInsertionEffect:nt,useMemo:nt,useReducer:nt,useRef:nt,useState:nt,useDebugValue:nt,useDeferredValue:nt,useTransition:nt,useSyncExternalStore:nt,useId:nt,useHostTransitionStatus:nt,useFormState:nt,useActionState:nt,useOptimistic:nt,useMemoCache:nt,useCacheRefresh:nt};On.useEffectEvent=nt;var f0={readContext:Et,use:hi,useCallback:function(t,l){return Ct().memoizedState=[t,l===void 0?null:l],t},useContext:Et,useEffect:Vs,useImperativeHandle:function(t,l,a){a=a!=null?a.concat([t]):null,Mu(4194308,4,Wr.bind(null,l,t),a)},useLayoutEffect:function(t,l){return Mu(4194308,4,t,l)},useInsertionEffect:function(t,l){Mu(4,2,t,l)},useMemo:function(t,l){var a=Ct();l=l===void 0?null:l;var e=t();if(Ya){ta(!0);try{t()}finally{ta(!1)}}return a.memoizedState=[e,l],e},useReducer:function(t,l,a){var e=Ct();if(a!==void 0){var n=a(l);if(Ya){ta(!0);try{a(l)}finally{ta(!1)}}}else n=l;return e.memoizedState=e.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},e.queue=t,t=t.dispatch=jp.bind(null,H,t),[e.memoizedState,t]},useRef:function(t){var l=Ct();return t={current:t},l.memoizedState=t},useState:function(t){t=lf(t);var l=t.queue,a=u0.bind(null,H,l);return l.dispatch=a,[t.memoizedState,a]},useDebugValue:lo,useDeferredValue:function(t,l){var a=Ct();return ao(a,t,l)},useTransition:function(){var t=lf(!1);return t=t0.bind(null,H,t.queue,!0,!1),Ct().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,l,a){var e=H,n=Ct();if(j){if(a===void 0)throw Error(N(407));a=a()}else{if(a=l(),k===null)throw Error(N(349));(G&127)!==0||Br(e,l,a)}n.memoizedState=a;var u={value:a,getSnapshot:l};return n.queue=u,Vs(Yr.bind(null,e,u,t),[t]),e.flags|=2048,Ae(9,{destroy:void 0},qr.bind(null,e,u,a,l),null),a},useId:function(){var t=Ct(),l=k.identifierPrefix;if(j){var a=yl,e=hl;a=(e&~(1<<32-Jt(e)-1)).toString(32)+a,l=\"_\"+l+\"R_\"+a,a=Ju++,0<a&&(l+=\"H\"+a.toString(32)),l+=\"_\"}else a=Up++,l=\"_\"+l+\"r_\"+a.toString(32)+\"_\";return t.memoizedState=l},useHostTransitionStatus:eo,useFormState:Qs,useActionState:Qs,useOptimistic:function(t){var l=Ct();l.memoizedState=l.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return l.queue=a,l=no.bind(null,H,!0,a),a.dispatch=l,[t,l]},useMemoCache:If,useCacheRefresh:function(){return Ct().memoizedState=Gp.bind(null,H)},useEffectEvent:function(t){var l=Ct(),a={impl:t};return l.memoizedState=a,function(){if((X&2)!==0)throw Error(N(440));return a.impl.apply(void 0,arguments)}}},uo={readContext:Et,use:hi,useCallback:Fr,useContext:Et,useEffect:to,useImperativeHandle:$r,useInsertionEffect:Kr,useLayoutEffect:Jr,useMemo:Ir,useReducer:Au,useRef:Vr,useState:function(){return Au(Xl)},useDebugValue:lo,useDeferredValue:function(t,l){var a=ct();return Pr(a,V.memoizedState,t,l)},useTransition:function(){var t=Au(Xl)[0],l=ct().memoizedState;return[typeof t==\"boolean\"?t:wn(t),l]},useSyncExternalStore:Rr,useId:e0,useHostTransitionStatus:eo,useFormState:Zs,useActionState:Zs,useOptimistic:function(t,l){var a=ct();return Xr(a,V,t,l)},useMemoCache:If,useCacheRefresh:n0};uo.useEffectEvent=kr;var o0={readContext:Et,use:hi,useCallback:Fr,useContext:Et,useEffect:to,useImperativeHandle:$r,useInsertionEffect:Kr,useLayoutEffect:Jr,useMemo:Ir,useReducer:dc,useRef:Vr,useState:function(){return dc(Xl)},useDebugValue:lo,useDeferredValue:function(t,l){var a=ct();return V===null?ao(a,t,l):Pr(a,V.memoizedState,t,l)},useTransition:function(){var t=dc(Xl)[0],l=ct().memoizedState;return[typeof t==\"boolean\"?t:wn(t),l]},useSyncExternalStore:Rr,useId:e0,useHostTransitionStatus:eo,useFormState:Ls,useActionState:Ls,useOptimistic:function(t,l){var a=ct();return V!==null?Xr(a,V,t,l):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:If,useCacheRefresh:n0};o0.useEffectEvent=kr;function rc(t,l,a,e){l=t.memoizedState,a=a(e,l),a=a==null?l:tt({},l,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var nf={enqueueSetState:function(t,l,a){t=t._reactInternals;var e=Wt(),n=ca(e);n.payload=l,a!=null&&(n.callback=a),l=fa(t,n,e),l!==null&&(Gt(l,t,e),dn(l,t,e))},enqueueReplaceState:function(t,l,a){t=t._reactInternals;var e=Wt(),n=ca(e);n.tag=1,n.payload=l,a!=null&&(n.callback=a),l=fa(t,n,e),l!==null&&(Gt(l,t,e),dn(l,t,e))},enqueueForceUpdate:function(t,l){t=t._reactInternals;var a=Wt(),e=ca(a);e.tag=2,l!=null&&(e.callback=l),l=fa(t,e,a),l!==null&&(Gt(l,t,a),dn(l,t,a))}};function ks(t,l,a,e,n,u,i){return t=t.stateNode,typeof t.shouldComponentUpdate==\"function\"?t.shouldComponentUpdate(e,u,i):l.prototype&&l.prototype.isPureReactComponent?!zn(a,e)||!zn(n,u):!0}function Ks(t,l,a,e){t=l.state,typeof l.componentWillReceiveProps==\"function\"&&l.componentWillReceiveProps(a,e),typeof l.UNSAFE_componentWillReceiveProps==\"function\"&&l.UNSAFE_componentWillReceiveProps(a,e),l.state!==t&&nf.enqueueReplaceState(l,l.state,null)}function Ga(t,l){var a=l;if(\"ref\"in l){a={};for(var e in l)e!==\"ref\"&&(a[e]=l[e])}if(t=t.defaultProps){a===l&&(a=tt({},a));for(var n in t)a[n]===void 0&&(a[n]=t[n])}return a}function s0(t){Xu(t)}function d0(t){console.error(t)}function r0(t){Xu(t)}function Wu(t,l){try{var a=t.onUncaughtError;a(l.value,{componentStack:l.stack})}catch(e){setTimeout(function(){throw e})}}function Js(t,l,a){try{var e=t.onCaughtError;e(a.value,{componentStack:a.stack,errorBoundary:l.tag===1?l.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function uf(t,l,a){return a=ca(a),a.tag=3,a.payload={element:null},a.callback=function(){Wu(t,l)},a}function m0(t){return t=ca(t),t.tag=3,t}function p0(t,l,a,e){var n=a.type.getDerivedStateFromError;if(typeof n==\"function\"){var u=e.value;t.payload=function(){return n(u)},t.callback=function(){Js(l,a,e)}}var i=a.stateNode;i!==null&&typeof i.componentDidCatch==\"function\"&&(t.callback=function(){Js(l,a,e),typeof n!=\"function\"&&(oa===null?oa=new Set([this]):oa.add(this));var c=e.stack;this.componentDidCatch(e.value,{componentStack:c!==null?c:\"\"})})}function Xp(t,l,a,e,n){if(a.flags|=32768,e!==null&&typeof e==\"object\"&&typeof e.then==\"function\"){if(l=a.alternate,l!==null&&Re(l,a,n,!0),a=Ft.current,a!==null){switch(a.tag){case 31:case 13:return fl===null?ti():a.alternate===null&&ut===0&&(ut=3),a.flags&=-257,a.flags|=65536,a.lanes=n,e===Lu?a.flags|=16384:(l=a.updateQueue,l===null?a.updateQueue=new Set([e]):l.add(e),zc(t,e,n)),!1;case 22:return a.flags|=65536,e===Lu?a.flags|=16384:(l=a.updateQueue,l===null?(l={transitions:null,markerInstances:null,retryQueue:new Set([e])},a.updateQueue=l):(a=l.retryQueue,a===null?l.retryQueue=new Set([e]):a.add(e)),zc(t,e,n)),!1}throw Error(N(435,a.tag))}return zc(t,e,n),ti(),!1}if(j)return l=Ft.current,l!==null?((l.flags&65536)===0&&(l.flags|=256),l.flags|=65536,l.lanes=n,e!==kc&&(t=Error(N(422),{cause:e}),En(il(t,a)))):(e!==kc&&(l=Error(N(423),{cause:e}),En(il(l,a))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,e=il(e,a),n=uf(t.stateNode,e,n),sc(t,n),ut!==4&&(ut=2)),!1;var u=Error(N(520),{cause:e});if(u=il(u,a),bn===null?bn=[u]:bn.push(u),ut!==4&&(ut=2),l===null)return!0;e=il(e,a),a=l;do{switch(a.tag){case 3:return a.flags|=65536,t=n&-n,a.lanes|=t,t=uf(a.stateNode,e,t),sc(a,t),!1;case 1:if(l=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof l.getDerivedStateFromError==\"function\"||u!==null&&typeof u.componentDidCatch==\"function\"&&(oa===null||!oa.has(u))))return a.flags|=65536,n&=-n,a.lanes|=n,n=m0(n),p0(n,t,a,e),sc(a,n),!1}a=a.return}while(a!==null);return!1}var io=Error(N(461)),dt=!1;function xt(t,l,a,e){l.child=t===null?Or(l,null,a,e):qa(l,t.child,a,e)}function Ws(t,l,a,e,n){a=a.render;var u=l.ref;if(\"ref\"in e){var i={};for(var c in e)c!==\"ref\"&&(i[c]=e[c])}else i=e;return Ba(l),e=Jf(t,l,a,i,u,n),c=Wf(),t!==null&&!dt?($f(t,l,n),wl(t,l,n)):(j&&c&&Xf(l),l.flags|=1,xt(t,l,e,n),l.child)}function $s(t,l,a,e,n){if(t===null){var u=a.type;return typeof u==\"function\"&&!jf(u)&&u.defaultProps===void 0&&a.compare===null?(l.tag=15,l.type=u,v0(t,l,u,e,n)):(t=Tu(a.type,null,e,l,l.mode,n),t.ref=l.ref,t.return=l,l.child=t)}if(u=t.child,!co(t,n)){var i=u.memoizedProps;if(a=a.compare,a=a!==null?a:zn,a(i,e)&&t.ref===l.ref)return wl(t,l,n)}return l.flags|=1,t=Bl(u,e),t.ref=l.ref,t.return=l,l.child=t}function v0(t,l,a,e,n){if(t!==null){var u=t.memoizedProps;if(zn(u,e)&&t.ref===l.ref)if(dt=!1,l.pendingProps=e=u,co(t,n))(t.flags&131072)!==0&&(dt=!0);else return l.lanes=t.lanes,wl(t,l,n)}return cf(t,l,a,e,n)}function g0(t,l,a,e){var n=e.children,u=t!==null?t.memoizedState:null;if(t===null&&l.stateNode===null&&(l.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.mode===\"hidden\"){if((l.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(e=l.child=t.child,n=0;e!==null;)n=n|e.lanes|e.childLanes,e=e.sibling;e=n&~u}else e=0,l.child=null;return Fs(t,l,u,a,e)}if((a&536870912)!==0)l.memoizedState={baseLanes:0,cachePool:null},t!==null&&Eu(l,u!==null?u.cachePool:null),u!==null?js(l,u):Pc(),Cr(l);else return e=l.lanes=536870912,Fs(t,l,u!==null?u.baseLanes|a:a,a,e)}else u!==null?(Eu(l,u.cachePool),js(l,u),Il(l),l.memoizedState=null):(t!==null&&Eu(l,null),Pc(),Il(l));return xt(t,l,n,a),l.child}function nn(t,l){return t!==null&&t.tag===22||l.stateNode!==null||(l.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.sibling}function Fs(t,l,a,e,n){var u=Zf();return u=u===null?null:{parent:st._currentValue,pool:u},l.memoizedState={baseLanes:a,cachePool:u},t!==null&&Eu(l,null),Pc(),Cr(l),t!==null&&Re(t,l,e,!0),l.childLanes=n,null}function Ou(t,l){return l=$u({mode:l.mode,children:l.children},t.mode),l.ref=t.ref,t.child=l,l.return=t,l}function Is(t,l,a){return qa(l,t.child,null,a),t=Ou(l,l.pendingProps),t.flags|=2,Zt(l),l.memoizedState=null,t}function wp(t,l,a){var e=l.pendingProps,n=(l.flags&128)!==0;if(l.flags&=-129,t===null){if(j){if(e.mode===\"hidden\")return t=Ou(l,e),l.lanes=536870912,nn(null,t);if(tf(l),(t=P)?(t=fm(t,cl),t=t!==null&&t.data===\"&\"?t:null,t!==null&&(l.memoizedState={dehydrated:t,treeContext:pa!==null?{id:hl,overflow:yl}:null,retryLane:536870912,hydrationErrors:null},a=Nr(t),a.return=l,l.child=a,Tt=l,P=null)):t=null,t===null)throw va(l);return l.lanes=536870912,null}return Ou(l,e)}var u=t.memoizedState;if(u!==null){var i=u.dehydrated;if(tf(l),n)if(l.flags&256)l.flags&=-257,l=Is(t,l,a);else if(l.memoizedState!==null)l.child=t.child,l.flags|=128,l=null;else throw Error(N(558));else if(dt||Re(t,l,a,!1),n=(a&t.childLanes)!==0,dt||n){if(e=k,e!==null&&(i=Kd(e,a),i!==0&&i!==u.retryLane))throw u.retryLane=i,Qa(t,i),Gt(e,t,i),io;ti(),l=Is(t,l,a)}else t=u.treeContext,P=ol(i.nextSibling),Tt=l,j=!0,ia=null,cl=!1,t!==null&&zr(l,t),l=Ou(l,e),l.flags|=4096;return l}return t=Bl(t.child,{mode:e.mode,children:e.children}),t.ref=l.ref,l.child=t,t.return=l,t}function _u(t,l){var a=l.ref;if(a===null)t!==null&&t.ref!==null&&(l.flags|=4194816);else{if(typeof a!=\"function\"&&typeof a!=\"object\")throw Error(N(284));(t===null||t.ref!==a)&&(l.flags|=4194816)}}function cf(t,l,a,e,n){return Ba(l),a=Jf(t,l,a,e,void 0,n),e=Wf(),t!==null&&!dt?($f(t,l,n),wl(t,l,n)):(j&&e&&Xf(l),l.flags|=1,xt(t,l,a,n),l.child)}function Ps(t,l,a,e,n,u){return Ba(l),l.updateQueue=null,a=Hr(l,e,a,n),Ur(t),e=Wf(),t!==null&&!dt?($f(t,l,u),wl(t,l,u)):(j&&e&&Xf(l),l.flags|=1,xt(t,l,a,u),l.child)}function td(t,l,a,e,n){if(Ba(l),l.stateNode===null){var u=se,i=a.contextType;typeof i==\"object\"&&i!==null&&(u=Et(i)),u=new a(e,u),l.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=nf,l.stateNode=u,u._reactInternals=l,u=l.stateNode,u.props=e,u.state=l.memoizedState,u.refs={},Vf(l),i=a.contextType,u.context=typeof i==\"object\"&&i!==null?Et(i):se,u.state=l.memoizedState,i=a.getDerivedStateFromProps,typeof i==\"function\"&&(rc(l,a,i,e),u.state=l.memoizedState),typeof a.getDerivedStateFromProps==\"function\"||typeof u.getSnapshotBeforeUpdate==\"function\"||typeof u.UNSAFE_componentWillMount!=\"function\"&&typeof u.componentWillMount!=\"function\"||(i=u.state,typeof u.componentWillMount==\"function\"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount==\"function\"&&u.UNSAFE_componentWillMount(),i!==u.state&&nf.enqueueReplaceState(u,u.state,null),mn(l,e,u,n),rn(),u.state=l.memoizedState),typeof u.componentDidMount==\"function\"&&(l.flags|=4194308),e=!0}else if(t===null){u=l.stateNode;var c=l.memoizedProps,f=Ga(a,c);u.props=f;var s=u.context,p=a.contextType;i=se,typeof p==\"object\"&&p!==null&&(i=Et(p));var b=a.getDerivedStateFromProps;p=typeof b==\"function\"||typeof u.getSnapshotBeforeUpdate==\"function\",c=l.pendingProps!==c,p||typeof u.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof u.componentWillReceiveProps!=\"function\"||(c||s!==i)&&Ks(l,u,e,i),Wl=!1;var r=l.memoizedState;u.state=r,mn(l,e,u,n),rn(),s=l.memoizedState,c||r!==s||Wl?(typeof b==\"function\"&&(rc(l,a,b,e),s=l.memoizedState),(f=Wl||ks(l,a,f,e,r,s,i))?(p||typeof u.UNSAFE_componentWillMount!=\"function\"&&typeof u.componentWillMount!=\"function\"||(typeof u.componentWillMount==\"function\"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount==\"function\"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount==\"function\"&&(l.flags|=4194308)):(typeof u.componentDidMount==\"function\"&&(l.flags|=4194308),l.memoizedProps=e,l.memoizedState=s),u.props=e,u.state=s,u.context=i,e=f):(typeof u.componentDidMount==\"function\"&&(l.flags|=4194308),e=!1)}else{u=l.stateNode,Fc(t,l),i=l.memoizedProps,p=Ga(a,i),u.props=p,b=l.pendingProps,r=u.context,s=a.contextType,f=se,typeof s==\"object\"&&s!==null&&(f=Et(s)),c=a.getDerivedStateFromProps,(s=typeof c==\"function\"||typeof u.getSnapshotBeforeUpdate==\"function\")||typeof u.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof u.componentWillReceiveProps!=\"function\"||(i!==b||r!==f)&&Ks(l,u,e,f),Wl=!1,r=l.memoizedState,u.state=r,mn(l,e,u,n),rn();var g=l.memoizedState;i!==b||r!==g||Wl||t!==null&&t.dependencies!==null&&Zu(t.dependencies)?(typeof c==\"function\"&&(rc(l,a,c,e),g=l.memoizedState),(p=Wl||ks(l,a,p,e,r,g,f)||t!==null&&t.dependencies!==null&&Zu(t.dependencies))?(s||typeof u.UNSAFE_componentWillUpdate!=\"function\"&&typeof u.componentWillUpdate!=\"function\"||(typeof u.componentWillUpdate==\"function\"&&u.componentWillUpdate(e,g,f),typeof u.UNSAFE_componentWillUpdate==\"function\"&&u.UNSAFE_componentWillUpdate(e,g,f)),typeof u.componentDidUpdate==\"function\"&&(l.flags|=4),typeof u.getSnapshotBeforeUpdate==\"function\"&&(l.flags|=1024)):(typeof u.componentDidUpdate!=\"function\"||i===t.memoizedProps&&r===t.memoizedState||(l.flags|=4),typeof u.getSnapshotBeforeUpdate!=\"function\"||i===t.memoizedProps&&r===t.memoizedState||(l.flags|=1024),l.memoizedProps=e,l.memoizedState=g),u.props=e,u.state=g,u.context=f,e=p):(typeof u.componentDidUpdate!=\"function\"||i===t.memoizedProps&&r===t.memoizedState||(l.flags|=4),typeof u.getSnapshotBeforeUpdate!=\"function\"||i===t.memoizedProps&&r===t.memoizedState||(l.flags|=1024),e=!1)}return u=e,_u(t,l),e=(l.flags&128)!==0,u||e?(u=l.stateNode,a=e&&typeof a.getDerivedStateFromError!=\"function\"?null:u.render(),l.flags|=1,t!==null&&e?(l.child=qa(l,t.child,null,n),l.child=qa(l,null,a,n)):xt(t,l,a,n),l.memoizedState=u.state,t=l.child):t=wl(t,l,n),t}function ld(t,l,a,e){return Ra(),l.flags|=256,xt(t,l,a,e),l.child}var mc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function pc(t){return{baseLanes:t,cachePool:Er()}}function vc(t,l,a){return t=t!==null?t.childLanes&~a:0,l&&(t|=Vt),t}function b0(t,l,a){var e=l.pendingProps,n=!1,u=(l.flags&128)!==0,i;if((i=u)||(i=t!==null&&t.memoizedState===null?!1:(it.current&2)!==0),i&&(n=!0,l.flags&=-129),i=(l.flags&32)!==0,l.flags&=-33,t===null){if(j){if(n?Fl(l):Il(l),(t=P)?(t=fm(t,cl),t=t!==null&&t.data!==\"&\"?t:null,t!==null&&(l.memoizedState={dehydrated:t,treeContext:pa!==null?{id:hl,overflow:yl}:null,retryLane:536870912,hydrationErrors:null},a=Nr(t),a.return=l,l.child=a,Tt=l,P=null)):t=null,t===null)throw va(l);return Nf(t)?l.lanes=32:l.lanes=536870912,null}var c=e.children;return e=e.fallback,n?(Il(l),n=l.mode,c=$u({mode:\"hidden\",children:c},n),e=Da(e,n,a,null),c.return=l,e.return=l,c.sibling=e,l.child=c,e=l.child,e.memoizedState=pc(a),e.childLanes=vc(t,i,a),l.memoizedState=mc,nn(null,e)):(Fl(l),ff(l,c))}var f=t.memoizedState;if(f!==null&&(c=f.dehydrated,c!==null)){if(u)l.flags&256?(Fl(l),l.flags&=-257,l=gc(t,l,a)):l.memoizedState!==null?(Il(l),l.child=t.child,l.flags|=128,l=null):(Il(l),c=e.fallback,n=l.mode,e=$u({mode:\"visible\",children:e.children},n),c=Da(c,n,a,null),c.flags|=2,e.return=l,c.return=l,e.sibling=c,l.child=e,qa(l,t.child,null,a),e=l.child,e.memoizedState=pc(a),e.childLanes=vc(t,i,a),l.memoizedState=mc,l=nn(null,e));else if(Fl(l),Nf(c)){if(i=c.nextSibling&&c.nextSibling.dataset,i)var s=i.dgst;i=s,e=Error(N(419)),e.stack=\"\",e.digest=i,En({value:e,source:null,stack:null}),l=gc(t,l,a)}else if(dt||Re(t,l,a,!1),i=(a&t.childLanes)!==0,dt||i){if(i=k,i!==null&&(e=Kd(i,a),e!==0&&e!==f.retryLane))throw f.retryLane=e,Qa(t,e),Gt(i,t,e),io;Sf(c)||ti(),l=gc(t,l,a)}else Sf(c)?(l.flags|=192,l.child=t.child,l=null):(t=f.treeContext,P=ol(c.nextSibling),Tt=l,j=!0,ia=null,cl=!1,t!==null&&zr(l,t),l=ff(l,e.children),l.flags|=4096);return l}return n?(Il(l),c=e.fallback,n=l.mode,f=t.child,s=f.sibling,e=Bl(f,{mode:\"hidden\",children:e.children}),e.subtreeFlags=f.subtreeFlags&65011712,s!==null?c=Bl(s,c):(c=Da(c,n,a,null),c.flags|=2),c.return=l,e.return=l,e.sibling=c,l.child=e,nn(null,e),e=l.child,c=t.child.memoizedState,c===null?c=pc(a):(n=c.cachePool,n!==null?(f=st._currentValue,n=n.parent!==f?{parent:f,pool:f}:n):n=Er(),c={baseLanes:c.baseLanes|a,cachePool:n}),e.memoizedState=c,e.childLanes=vc(t,i,a),l.memoizedState=mc,nn(t.child,e)):(Fl(l),a=t.child,t=a.sibling,a=Bl(a,{mode:\"visible\",children:e.children}),a.return=l,a.sibling=null,t!==null&&(i=l.deletions,i===null?(l.deletions=[t],l.flags|=16):i.push(t)),l.child=a,l.memoizedState=null,a)}function ff(t,l){return l=$u({mode:\"visible\",children:l},t.mode),l.return=t,t.child=l}function $u(t,l){return t=Lt(22,t,null,l),t.lanes=0,t}function gc(t,l,a){return qa(l,t.child,null,a),t=ff(l,l.pendingProps.children),t.flags|=2,l.memoizedState=null,t}function ad(t,l,a){t.lanes|=l;var e=t.alternate;e!==null&&(e.lanes|=l),Jc(t.return,l,a)}function bc(t,l,a,e,n,u){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:l,rendering:null,renderingStartTime:0,last:e,tail:a,tailMode:n,treeForkCount:u}:(i.isBackwards=l,i.rendering=null,i.renderingStartTime=0,i.last=e,i.tail=a,i.tailMode=n,i.treeForkCount=u)}function h0(t,l,a){var e=l.pendingProps,n=e.revealOrder,u=e.tail;e=e.children;var i=it.current,c=(i&2)!==0;if(c?(i=i&1|2,l.flags|=128):i&=1,W(it,i),xt(t,l,e,a),e=j?Tn:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=l.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ad(t,a,l);else if(t.tag===19)ad(t,a,l);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break t;for(;t.sibling===null;){if(t.return===null||t.return===l)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case\"forwards\":for(a=l.child,n=null;a!==null;)t=a.alternate,t!==null&&ku(t)===null&&(n=a),a=a.sibling;a=n,a===null?(n=l.child,l.child=null):(n=a.sibling,a.sibling=null),bc(l,!1,n,a,u,e);break;case\"backwards\":case\"unstable_legacy-backwards\":for(a=null,n=l.child,l.child=null;n!==null;){if(t=n.alternate,t!==null&&ku(t)===null){l.child=n;break}t=n.sibling,n.sibling=a,a=n,n=t}bc(l,!0,a,null,u,e);break;case\"together\":bc(l,!1,null,null,void 0,e);break;default:l.memoizedState=null}return l.child}function wl(t,l,a){if(t!==null&&(l.dependencies=t.dependencies),ba|=l.lanes,(a&l.childLanes)===0)if(t!==null){if(Re(t,l,a,!1),(a&l.childLanes)===0)return null}else return null;if(t!==null&&l.child!==t.child)throw Error(N(153));if(l.child!==null){for(t=l.child,a=Bl(t,t.pendingProps),l.child=a,a.return=l;t.sibling!==null;)t=t.sibling,a=a.sibling=Bl(t,t.pendingProps),a.return=l;a.sibling=null}return l.child}function co(t,l){return(t.lanes&l)!==0?!0:(t=t.dependencies,!!(t!==null&&Zu(t)))}function Qp(t,l,a){switch(l.tag){case 3:qu(l,l.stateNode.containerInfo),$l(l,st,t.memoizedState.cache),Ra();break;case 27:case 5:Bc(l);break;case 4:qu(l,l.stateNode.containerInfo);break;case 10:$l(l,l.type,l.memoizedProps.value);break;case 31:if(l.memoizedState!==null)return l.flags|=128,tf(l),null;break;case 13:var e=l.memoizedState;if(e!==null)return e.dehydrated!==null?(Fl(l),l.flags|=128,null):(a&l.child.childLanes)!==0?b0(t,l,a):(Fl(l),t=wl(t,l,a),t!==null?t.sibling:null);Fl(l);break;case 19:var n=(t.flags&128)!==0;if(e=(a&l.childLanes)!==0,e||(Re(t,l,a,!1),e=(a&l.childLanes)!==0),n){if(e)return h0(t,l,a);l.flags|=128}if(n=l.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),W(it,it.current),e)break;return null;case 22:return l.lanes=0,g0(t,l,a,l.pendingProps);case 24:$l(l,st,t.memoizedState.cache)}return wl(t,l,a)}function y0(t,l,a){if(t!==null)if(t.memoizedProps!==l.pendingProps)dt=!0;else{if(!co(t,a)&&(l.flags&128)===0)return dt=!1,Qp(t,l,a);dt=(t.flags&131072)!==0}else dt=!1,j&&(l.flags&1048576)!==0&&xr(l,Tn,l.index);switch(l.lanes=0,l.tag){case 16:t:{var e=l.pendingProps;if(t=Ma(l.elementType),l.type=t,typeof t==\"function\")jf(t)?(e=Ga(t,e),l.tag=1,l=td(null,l,t,e,a)):(l.tag=0,l=cf(null,l,t,e,a));else{if(t!=null){var n=t.$$typeof;if(n===Ef){l.tag=11,l=Ws(null,l,t,e,a);break t}else if(n===Af){l.tag=14,l=$s(null,l,t,e,a);break t}}throw l=Hc(t)||t,Error(N(306,l,\"\"))}}return l;case 0:return cf(t,l,l.type,l.pendingProps,a);case 1:return e=l.type,n=Ga(e,l.pendingProps),td(t,l,e,n,a);case 3:t:{if(qu(l,l.stateNode.containerInfo),t===null)throw Error(N(387));e=l.pendingProps;var u=l.memoizedState;n=u.element,Fc(t,l),mn(l,e,null,a);var i=l.memoizedState;if(e=i.cache,$l(l,st,e),e!==u.cache&&Wc(l,[st],a,!0),rn(),e=i.element,u.isDehydrated)if(u={element:e,isDehydrated:!1,cache:i.cache},l.updateQueue.baseState=u,l.memoizedState=u,l.flags&256){l=ld(t,l,e,a);break t}else if(e!==n){n=il(Error(N(424)),l),En(n),l=ld(t,l,e,a);break t}else for(t=l.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName===\"HTML\"?t.ownerDocument.body:t,P=ol(t.firstChild),Tt=l,j=!0,ia=null,cl=!0,a=Or(l,null,e,a),l.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ra(),e===n){l=wl(t,l,a);break t}xt(t,l,e,a)}l=l.child}return l;case 26:return _u(t,l),t===null?(a=Td(l.type,null,l.pendingProps,null))?l.memoizedState=a:j||(a=l.type,t=l.pendingProps,e=ni(ua.current).createElement(a),e[zt]=l,e[jt]=t,At(e,a,t),bt(e),l.stateNode=e):l.memoizedState=Td(l.type,t.memoizedProps,l.pendingProps,t.memoizedState),null;case 27:return Bc(l),t===null&&j&&(e=l.stateNode=om(l.type,l.pendingProps,ua.current),Tt=l,cl=!0,n=P,ya(l.type)?(xf=n,P=ol(e.firstChild)):P=n),xt(t,l,l.pendingProps.children,a),_u(t,l),t===null&&(l.flags|=4194304),l.child;case 5:return t===null&&j&&((n=e=P)&&(e=gv(e,l.type,l.pendingProps,cl),e!==null?(l.stateNode=e,Tt=l,P=ol(e.firstChild),cl=!1,n=!0):n=!1),n||va(l)),Bc(l),n=l.type,u=l.pendingProps,i=t!==null?t.memoizedProps:null,e=u.children,hf(n,u)?e=null:i!==null&&hf(n,i)&&(l.flags|=32),l.memoizedState!==null&&(n=Jf(t,l,Hp,null,null,a),Cn._currentValue=n),_u(t,l),xt(t,l,e,a),l.child;case 6:return t===null&&j&&((t=a=P)&&(a=bv(a,l.pendingProps,cl),a!==null?(l.stateNode=a,Tt=l,P=null,t=!0):t=!1),t||va(l)),null;case 13:return b0(t,l,a);case 4:return qu(l,l.stateNode.containerInfo),e=l.pendingProps,t===null?l.child=qa(l,null,e,a):xt(t,l,e,a),l.child;case 11:return Ws(t,l,l.type,l.pendingProps,a);case 7:return xt(t,l,l.pendingProps,a),l.child;case 8:return xt(t,l,l.pendingProps.children,a),l.child;case 12:return xt(t,l,l.pendingProps.children,a),l.child;case 10:return e=l.pendingProps,$l(l,l.type,e.value),xt(t,l,e.children,a),l.child;case 9:return n=l.type._context,e=l.pendingProps.children,Ba(l),n=Et(n),e=e(n),l.flags|=1,xt(t,l,e,a),l.child;case 14:return $s(t,l,l.type,l.pendingProps,a);case 15:return v0(t,l,l.type,l.pendingProps,a);case 19:return h0(t,l,a);case 31:return wp(t,l,a);case 22:return g0(t,l,a,l.pendingProps);case 24:return Ba(l),e=Et(st),t===null?(n=Zf(),n===null&&(n=k,u=Qf(),n.pooledCache=u,u.refCount++,u!==null&&(n.pooledCacheLanes|=a),n=u),l.memoizedState={parent:e,cache:n},Vf(l),$l(l,st,n)):((t.lanes&a)!==0&&(Fc(t,l),mn(l,null,null,a),rn()),n=t.memoizedState,u=l.memoizedState,n.parent!==e?(n={parent:e,cache:e},l.memoizedState=n,l.lanes===0&&(l.memoizedState=l.updateQueue.baseState=n),$l(l,st,e)):(e=u.cache,$l(l,st,e),e!==n.cache&&Wc(l,[st],a,!0))),xt(t,l,l.pendingProps.children,a),l.child;case 29:throw l.pendingProps}throw Error(N(156,l.tag))}function Al(t){t.flags|=4}function hc(t,l,a,e,n){if((l=(t.mode&32)!==0)&&(l=!1),l){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(Z0())t.flags|=8192;else throw Ua=Lu,Lf}else t.flags&=-16777217}function ed(t,l){if(l.type!==\"stylesheet\"||(l.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!rm(l))if(Z0())t.flags|=8192;else throw Ua=Lu,Lf}function mu(t,l){l!==null&&(t.flags|=4),t.flags&16384&&(l=t.tag!==22?Ld():536870912,t.lanes|=l,Me|=l)}function Fe(t,l){if(!j)switch(t.tailMode){case\"hidden\":l=t.tail;for(var a=null;l!==null;)l.alternate!==null&&(a=l),l=l.sibling;a===null?t.tail=null:a.sibling=null;break;case\"collapsed\":a=t.tail;for(var e=null;a!==null;)a.alternate!==null&&(e=a),a=a.sibling;e===null?l||t.tail===null?t.tail=null:t.tail.sibling=null:e.sibling=null}}function I(t){var l=t.alternate!==null&&t.alternate.child===t.child,a=0,e=0;if(l)for(var n=t.child;n!==null;)a|=n.lanes|n.childLanes,e|=n.subtreeFlags&65011712,e|=n.flags&65011712,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)a|=n.lanes|n.childLanes,e|=n.subtreeFlags,e|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=e,t.childLanes=a,l}function Zp(t,l,a){var e=l.pendingProps;switch(wf(l),l.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return I(l),null;case 1:return I(l),null;case 3:return a=l.stateNode,e=null,t!==null&&(e=t.memoizedState.cache),l.memoizedState.cache!==e&&(l.flags|=2048),ql(st),Ne(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ia(l)?Al(l):t===null||t.memoizedState.isDehydrated&&(l.flags&256)===0||(l.flags|=1024,oc())),I(l),null;case 26:var n=l.type,u=l.memoizedState;return t===null?(Al(l),u!==null?(I(l),ed(l,u)):(I(l),hc(l,n,null,e,a))):u?u!==t.memoizedState?(Al(l),I(l),ed(l,u)):(I(l),l.flags&=-16777217):(t=t.memoizedProps,t!==e&&Al(l),I(l),hc(l,n,t,e,a)),null;case 27:if(Yu(l),a=ua.current,n=l.type,t!==null&&l.stateNode!=null)t.memoizedProps!==e&&Al(l);else{if(!e){if(l.stateNode===null)throw Error(N(166));return I(l),null}t=Nl.current,Ia(l)?Us(l,t):(t=om(n,e,a),l.stateNode=t,Al(l))}return I(l),null;case 5:if(Yu(l),n=l.type,t!==null&&l.stateNode!=null)t.memoizedProps!==e&&Al(l);else{if(!e){if(l.stateNode===null)throw Error(N(166));return I(l),null}if(u=Nl.current,Ia(l))Us(l,u);else{var i=ni(ua.current);switch(u){case 1:u=i.createElementNS(\"http://www.w3.org/2000/svg\",n);break;case 2:u=i.createElementNS(\"http://www.w3.org/1998/Math/MathML\",n);break;default:switch(n){case\"svg\":u=i.createElementNS(\"http://www.w3.org/2000/svg\",n);break;case\"math\":u=i.createElementNS(\"http://www.w3.org/1998/Math/MathML\",n);break;case\"script\":u=i.createElement(\"div\"),u.innerHTML=\"<script><\\/script>\",u=u.removeChild(u.firstChild);break;case\"select\":u=typeof e.is==\"string\"?i.createElement(\"select\",{is:e.is}):i.createElement(\"select\"),e.multiple?u.multiple=!0:e.size&&(u.size=e.size);break;default:u=typeof e.is==\"string\"?i.createElement(n,{is:e.is}):i.createElement(n)}}u[zt]=l,u[jt]=e;t:for(i=l.child;i!==null;){if(i.tag===5||i.tag===6)u.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===l)break t;for(;i.sibling===null;){if(i.return===null||i.return===l)break t;i=i.return}i.sibling.return=i.return,i=i.sibling}l.stateNode=u;t:switch(At(u,n,e),n){case\"button\":case\"input\":case\"select\":case\"textarea\":e=!!e.autoFocus;break t;case\"img\":e=!0;break t;default:e=!1}e&&Al(l)}}return I(l),hc(l,l.type,t===null?null:t.memoizedProps,l.pendingProps,a),null;case 6:if(t&&l.stateNode!=null)t.memoizedProps!==e&&Al(l);else{if(typeof e!=\"string\"&&l.stateNode===null)throw Error(N(166));if(t=ua.current,Ia(l)){if(t=l.stateNode,a=l.memoizedProps,e=null,n=Tt,n!==null)switch(n.tag){case 27:case 5:e=n.memoizedProps}t[zt]=l,t=!!(t.nodeValue===a||e!==null&&e.suppressHydrationWarning===!0||um(t.nodeValue,a)),t||va(l,!0)}else t=ni(t).createTextNode(e),t[zt]=l,l.stateNode=t}return I(l),null;case 31:if(a=l.memoizedState,t===null||t.memoizedState!==null){if(e=Ia(l),a!==null){if(t===null){if(!e)throw Error(N(318));if(t=l.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(N(557));t[zt]=l}else Ra(),(l.flags&128)===0&&(l.memoizedState=null),l.flags|=4;I(l),t=!1}else a=oc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return l.flags&256?(Zt(l),l):(Zt(l),null);if((l.flags&128)!==0)throw Error(N(558))}return I(l),null;case 13:if(e=l.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=Ia(l),e!==null&&e.dehydrated!==null){if(t===null){if(!n)throw Error(N(318));if(n=l.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(N(317));n[zt]=l}else Ra(),(l.flags&128)===0&&(l.memoizedState=null),l.flags|=4;I(l),n=!1}else n=oc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return l.flags&256?(Zt(l),l):(Zt(l),null)}return Zt(l),(l.flags&128)!==0?(l.lanes=a,l):(a=e!==null,t=t!==null&&t.memoizedState!==null,a&&(e=l.child,n=null,e.alternate!==null&&e.alternate.memoizedState!==null&&e.alternate.memoizedState.cachePool!==null&&(n=e.alternate.memoizedState.cachePool.pool),u=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(u=e.memoizedState.cachePool.pool),u!==n&&(e.flags|=2048)),a!==t&&a&&(l.child.flags|=8192),mu(l,l.updateQueue),I(l),null);case 4:return Ne(),t===null&&vo(l.stateNode.containerInfo),I(l),null;case 10:return ql(l.type),I(l),null;case 19:if(ht(it),e=l.memoizedState,e===null)return I(l),null;if(n=(l.flags&128)!==0,u=e.rendering,u===null)if(n)Fe(e,!1);else{if(ut!==0||t!==null&&(t.flags&128)!==0)for(t=l.child;t!==null;){if(u=ku(t),u!==null){for(l.flags|=128,Fe(e,!1),t=u.updateQueue,l.updateQueue=t,mu(l,t),l.subtreeFlags=0,t=a,a=l.child;a!==null;)Sr(a,t),a=a.sibling;return W(it,it.current&1|2),j&&Dl(l,e.treeForkCount),l.child}t=t.sibling}e.tail!==null&&kt()>Iu&&(l.flags|=128,n=!0,Fe(e,!1),l.lanes=4194304)}else{if(!n)if(t=ku(u),t!==null){if(l.flags|=128,n=!0,t=t.updateQueue,l.updateQueue=t,mu(l,t),Fe(e,!0),e.tail===null&&e.tailMode===\"hidden\"&&!u.alternate&&!j)return I(l),null}else 2*kt()-e.renderingStartTime>Iu&&a!==536870912&&(l.flags|=128,n=!0,Fe(e,!1),l.lanes=4194304);e.isBackwards?(u.sibling=l.child,l.child=u):(t=e.last,t!==null?t.sibling=u:l.child=u,e.last=u)}return e.tail!==null?(t=e.tail,e.rendering=t,e.tail=t.sibling,e.renderingStartTime=kt(),t.sibling=null,a=it.current,W(it,n?a&1|2:a&1),j&&Dl(l,e.treeForkCount),t):(I(l),null);case 22:case 23:return Zt(l),kf(),e=l.memoizedState!==null,t!==null?t.memoizedState!==null!==e&&(l.flags|=8192):e&&(l.flags|=8192),e?(a&536870912)!==0&&(l.flags&128)===0&&(I(l),l.subtreeFlags&6&&(l.flags|=8192)):I(l),a=l.updateQueue,a!==null&&mu(l,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),e=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(e=l.memoizedState.cachePool.pool),e!==a&&(l.flags|=2048),t!==null&&ht(Ca),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),l.memoizedState.cache!==a&&(l.flags|=2048),ql(st),I(l),null;case 25:return null;case 30:return null}throw Error(N(156,l.tag))}function Lp(t,l){switch(wf(l),l.tag){case 1:return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 3:return ql(st),Ne(),t=l.flags,(t&65536)!==0&&(t&128)===0?(l.flags=t&-65537|128,l):null;case 26:case 27:case 5:return Yu(l),null;case 31:if(l.memoizedState!==null){if(Zt(l),l.alternate===null)throw Error(N(340));Ra()}return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 13:if(Zt(l),t=l.memoizedState,t!==null&&t.dehydrated!==null){if(l.alternate===null)throw Error(N(340));Ra()}return t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 19:return ht(it),null;case 4:return Ne(),null;case 10:return ql(l.type),null;case 22:case 23:return Zt(l),kf(),t!==null&&ht(Ca),t=l.flags,t&65536?(l.flags=t&-65537|128,l):null;case 24:return ql(st),null;case 25:return null;default:return null}}function S0(t,l){switch(wf(l),l.tag){case 3:ql(st),Ne();break;case 26:case 27:case 5:Yu(l);break;case 4:Ne();break;case 31:l.memoizedState!==null&&Zt(l);break;case 13:Zt(l);break;case 19:ht(it);break;case 10:ql(l.type);break;case 22:case 23:Zt(l),kf(),t!==null&&ht(Ca);break;case 24:ql(st)}}function Qn(t,l){try{var a=l.updateQueue,e=a!==null?a.lastEffect:null;if(e!==null){var n=e.next;a=n;do{if((a.tag&t)===t){e=void 0;var u=a.create,i=a.inst;e=u(),i.destroy=e}a=a.next}while(a!==n)}}catch(c){Z(l,l.return,c)}}function ga(t,l,a){try{var e=l.updateQueue,n=e!==null?e.lastEffect:null;if(n!==null){var u=n.next;e=u;do{if((e.tag&t)===t){var i=e.inst,c=i.destroy;if(c!==void 0){i.destroy=void 0,n=l;var f=a,s=c;try{s()}catch(p){Z(n,f,p)}}}e=e.next}while(e!==u)}}catch(p){Z(l,l.return,p)}}function N0(t){var l=t.updateQueue;if(l!==null){var a=t.stateNode;try{Dr(l,a)}catch(e){Z(t,t.return,e)}}}function x0(t,l,a){a.props=Ga(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(e){Z(t,l,e)}}function vn(t,l){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var e=t.stateNode;break;case 30:e=t.stateNode;break;default:e=t.stateNode}typeof a==\"function\"?t.refCleanup=a(e):a.current=e}}catch(n){Z(t,l,n)}}function Sl(t,l){var a=t.ref,e=t.refCleanup;if(a!==null)if(typeof e==\"function\")try{e()}catch(n){Z(t,l,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a==\"function\")try{a(null)}catch(n){Z(t,l,n)}else a.current=null}function z0(t){var l=t.type,a=t.memoizedProps,e=t.stateNode;try{t:switch(l){case\"button\":case\"input\":case\"select\":case\"textarea\":a.autoFocus&&e.focus();break t;case\"img\":a.src?e.src=a.src:a.srcSet&&(e.srcset=a.srcSet)}}catch(n){Z(t,t.return,n)}}function yc(t,l,a){try{var e=t.stateNode;sv(e,t.type,a,l),e[jt]=l}catch(n){Z(t,t.return,n)}}function T0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ya(t.type)||t.tag===4}function Sc(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||T0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ya(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function of(t,l,a){var e=t.tag;if(e===5||e===6)t=t.stateNode,l?(a.nodeType===9?a.body:a.nodeName===\"HTML\"?a.ownerDocument.body:a).insertBefore(t,l):(l=a.nodeType===9?a.body:a.nodeName===\"HTML\"?a.ownerDocument.body:a,l.appendChild(t),a=a._reactRootContainer,a!=null||l.onclick!==null||(l.onclick=Hl));else if(e!==4&&(e===27&&ya(t.type)&&(a=t.stateNode,l=null),t=t.child,t!==null))for(of(t,l,a),t=t.sibling;t!==null;)of(t,l,a),t=t.sibling}function Fu(t,l,a){var e=t.tag;if(e===5||e===6)t=t.stateNode,l?a.insertBefore(t,l):a.appendChild(t);else if(e!==4&&(e===27&&ya(t.type)&&(a=t.stateNode),t=t.child,t!==null))for(Fu(t,l,a),t=t.sibling;t!==null;)Fu(t,l,a),t=t.sibling}function E0(t){var l=t.stateNode,a=t.memoizedProps;try{for(var e=t.type,n=l.attributes;n.length;)l.removeAttributeNode(n[0]);At(l,e,a),l[zt]=t,l[jt]=a}catch(u){Z(t,t.return,u)}}var Cl=!1,ot=!1,Nc=!1,nd=typeof WeakSet==\"function\"?WeakSet:Set,gt=null;function Vp(t,l){if(t=t.containerInfo,gf=fi,t=rr(t),qf(t)){if(\"selectionStart\"in t)var a={start:t.selectionStart,end:t.selectionEnd};else t:{a=(a=t.ownerDocument)&&a.defaultView||window;var e=a.getSelection&&a.getSelection();if(e&&e.rangeCount!==0){a=e.anchorNode;var n=e.anchorOffset,u=e.focusNode;e=e.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break t}var i=0,c=-1,f=-1,s=0,p=0,b=t,r=null;l:for(;;){for(var g;b!==a||n!==0&&b.nodeType!==3||(c=i+n),b!==u||e!==0&&b.nodeType!==3||(f=i+e),b.nodeType===3&&(i+=b.nodeValue.length),(g=b.firstChild)!==null;)r=b,b=g;for(;;){if(b===t)break l;if(r===a&&++s===n&&(c=i),r===u&&++p===e&&(f=i),(g=b.nextSibling)!==null)break;b=r,r=b.parentNode}b=g}a=c===-1||f===-1?null:{start:c,end:f}}else a=null}a=a||{start:0,end:0}}else a=null;for(bf={focusedElem:t,selectionRange:a},fi=!1,gt=l;gt!==null;)if(l=gt,t=l.child,(l.subtreeFlags&1028)!==0&&t!==null)t.return=l,gt=t;else for(;gt!==null;){switch(l=gt,u=l.alternate,t=l.flags,l.tag){case 0:if((t&4)!==0&&(t=l.updateQueue,t=t!==null?t.events:null,t!==null))for(a=0;a<t.length;a++)n=t[a],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&u!==null){t=void 0,a=l,n=u.memoizedProps,u=u.memoizedState,e=a.stateNode;try{var S=Ga(a.type,n);t=e.getSnapshotBeforeUpdate(S,u),e.__reactInternalSnapshotBeforeUpdate=t}catch(x){Z(a,a.return,x)}}break;case 3:if((t&1024)!==0){if(t=l.stateNode.containerInfo,a=t.nodeType,a===9)yf(t);else if(a===1)switch(t.nodeName){case\"HEAD\":case\"HTML\":case\"BODY\":yf(t);break;default:t.textContent=\"\"}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(N(163))}if(t=l.sibling,t!==null){t.return=l.return,gt=t;break}gt=l.return}}function A0(t,l,a){var e=a.flags;switch(a.tag){case 0:case 11:case 15:Ol(t,a),e&4&&Qn(5,a);break;case 1:if(Ol(t,a),e&4)if(t=a.stateNode,l===null)try{t.componentDidMount()}catch(i){Z(a,a.return,i)}else{var n=Ga(a.type,l.memoizedProps);l=l.memoizedState;try{t.componentDidUpdate(n,l,t.__reactInternalSnapshotBeforeUpdate)}catch(i){Z(a,a.return,i)}}e&64&&N0(a),e&512&&vn(a,a.return);break;case 3:if(Ol(t,a),e&64&&(t=a.updateQueue,t!==null)){if(l=null,a.child!==null)switch(a.child.tag){case 27:case 5:l=a.child.stateNode;break;case 1:l=a.child.stateNode}try{Dr(t,l)}catch(i){Z(a,a.return,i)}}break;case 27:l===null&&e&4&&E0(a);case 26:case 5:Ol(t,a),l===null&&e&4&&z0(a),e&512&&vn(a,a.return);break;case 12:Ol(t,a);break;case 31:Ol(t,a),e&4&&_0(t,a);break;case 13:Ol(t,a),e&4&&D0(t,a),e&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=tv.bind(null,a),hv(t,a))));break;case 22:if(e=a.memoizedState!==null||Cl,!e){l=l!==null&&l.memoizedState!==null||ot,n=Cl;var u=ot;Cl=e,(ot=l)&&!u?_l(t,a,(a.subtreeFlags&8772)!==0):Ol(t,a),Cl=n,ot=u}break;case 30:break;default:Ol(t,a)}}function M0(t){var l=t.alternate;l!==null&&(t.alternate=null,M0(l)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(l=t.stateNode,l!==null&&Df(l)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var et=null,qt=!1;function Ml(t,l,a){for(a=a.child;a!==null;)O0(t,l,a),a=a.sibling}function O0(t,l,a){if(Kt&&typeof Kt.onCommitFiberUnmount==\"function\")try{Kt.onCommitFiberUnmount(Bn,a)}catch{}switch(a.tag){case 26:ot||Sl(a,l),Ml(t,l,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ot||Sl(a,l);var e=et,n=qt;ya(a.type)&&(et=a.stateNode,qt=!1),Ml(t,l,a),yn(a.stateNode),et=e,qt=n;break;case 5:ot||Sl(a,l);case 6:if(e=et,n=qt,et=null,Ml(t,l,a),et=e,qt=n,et!==null)if(qt)try{(et.nodeType===9?et.body:et.nodeName===\"HTML\"?et.ownerDocument.body:et).removeChild(a.stateNode)}catch(u){Z(a,l,u)}else try{et.removeChild(a.stateNode)}catch(u){Z(a,l,u)}break;case 18:et!==null&&(qt?(t=et,yd(t.nodeType===9?t.body:t.nodeName===\"HTML\"?t.ownerDocument.body:t,a.stateNode),Ce(t)):yd(et,a.stateNode));break;case 4:e=et,n=qt,et=a.stateNode.containerInfo,qt=!0,Ml(t,l,a),et=e,qt=n;break;case 0:case 11:case 14:case 15:ga(2,a,l),ot||ga(4,a,l),Ml(t,l,a);break;case 1:ot||(Sl(a,l),e=a.stateNode,typeof e.componentWillUnmount==\"function\"&&x0(a,l,e)),Ml(t,l,a);break;case 21:Ml(t,l,a);break;case 22:ot=(e=ot)||a.memoizedState!==null,Ml(t,l,a),ot=e;break;default:Ml(t,l,a)}}function _0(t,l){if(l.memoizedState===null&&(t=l.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ce(t)}catch(a){Z(l,l.return,a)}}}function D0(t,l){if(l.memoizedState===null&&(t=l.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ce(t)}catch(a){Z(l,l.return,a)}}function kp(t){switch(t.tag){case 31:case 13:case 19:var l=t.stateNode;return l===null&&(l=t.stateNode=new nd),l;case 22:return t=t.stateNode,l=t._retryCache,l===null&&(l=t._retryCache=new nd),l;default:throw Error(N(435,t.tag))}}function pu(t,l){var a=kp(t);l.forEach(function(e){if(!a.has(e)){a.add(e);var n=lv.bind(null,t,e);e.then(n,n)}})}function Rt(t,l){var a=l.deletions;if(a!==null)for(var e=0;e<a.length;e++){var n=a[e],u=t,i=l,c=i;t:for(;c!==null;){switch(c.tag){case 27:if(ya(c.type)){et=c.stateNode,qt=!1;break t}break;case 5:et=c.stateNode,qt=!1;break t;case 3:case 4:et=c.stateNode.containerInfo,qt=!0;break t}c=c.return}if(et===null)throw Error(N(160));O0(u,i,n),et=null,qt=!1,u=n.alternate,u!==null&&(u.return=null),n.return=null}if(l.subtreeFlags&13886)for(l=l.child;l!==null;)C0(l,t),l=l.sibling}var pl=null;function C0(t,l){var a=t.alternate,e=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Rt(l,t),Bt(t),e&4&&(ga(3,t,t.return),Qn(3,t),ga(5,t,t.return));break;case 1:Rt(l,t),Bt(t),e&512&&(ot||a===null||Sl(a,a.return)),e&64&&Cl&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:var n=pl;if(Rt(l,t),Bt(t),e&512&&(ot||a===null||Sl(a,a.return)),e&4){var u=a!==null?a.memoizedState:null;if(e=t.memoizedState,a===null)if(e===null)if(t.stateNode===null){t:{e=t.type,a=t.memoizedProps,n=n.ownerDocument||n;l:switch(e){case\"title\":u=n.getElementsByTagName(\"title\")[0],(!u||u[Gn]||u[zt]||u.namespaceURI===\"http://www.w3.org/2000/svg\"||u.hasAttribute(\"itemprop\"))&&(u=n.createElement(e),n.head.insertBefore(u,n.querySelector(\"head > title\"))),At(u,e,a),u[zt]=t,bt(u),e=u;break t;case\"link\":var i=Ad(\"link\",\"href\",n).get(e+(a.href||\"\"));if(i){for(var c=0;c<i.length;c++)if(u=i[c],u.getAttribute(\"href\")===(a.href==null||a.href===\"\"?null:a.href)&&u.getAttribute(\"rel\")===(a.rel==null?null:a.rel)&&u.getAttribute(\"title\")===(a.title==null?null:a.title)&&u.getAttribute(\"crossorigin\")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(c,1);break l}}u=n.createElement(e),At(u,e,a),n.head.appendChild(u);break;case\"meta\":if(i=Ad(\"meta\",\"content\",n).get(e+(a.content||\"\"))){for(c=0;c<i.length;c++)if(u=i[c],u.getAttribute(\"content\")===(a.content==null?null:\"\"+a.content)&&u.getAttribute(\"name\")===(a.name==null?null:a.name)&&u.getAttribute(\"property\")===(a.property==null?null:a.property)&&u.getAttribute(\"http-equiv\")===(a.httpEquiv==null?null:a.httpEquiv)&&u.getAttribute(\"charset\")===(a.charSet==null?null:a.charSet)){i.splice(c,1);break l}}u=n.createElement(e),At(u,e,a),n.head.appendChild(u);break;default:throw Error(N(468,e))}u[zt]=t,bt(u),e=u}t.stateNode=e}else Md(n,t.type,t.stateNode);else t.stateNode=Ed(n,e,t.memoizedProps);else u!==e?(u===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):u.count--,e===null?Md(n,t.type,t.stateNode):Ed(n,e,t.memoizedProps)):e===null&&t.stateNode!==null&&yc(t,t.memoizedProps,a.memoizedProps)}break;case 27:Rt(l,t),Bt(t),e&512&&(ot||a===null||Sl(a,a.return)),a!==null&&e&4&&yc(t,t.memoizedProps,a.memoizedProps);break;case 5:if(Rt(l,t),Bt(t),e&512&&(ot||a===null||Sl(a,a.return)),t.flags&32){n=t.stateNode;try{ze(n,\"\")}catch(S){Z(t,t.return,S)}}e&4&&t.stateNode!=null&&(n=t.memoizedProps,yc(t,n,a!==null?a.memoizedProps:n)),e&1024&&(Nc=!0);break;case 6:if(Rt(l,t),Bt(t),e&4){if(t.stateNode===null)throw Error(N(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e}catch(S){Z(t,t.return,S)}}break;case 3:if(Uu=null,n=pl,pl=ui(l.containerInfo),Rt(l,t),pl=n,Bt(t),e&4&&a!==null&&a.memoizedState.isDehydrated)try{Ce(l.containerInfo)}catch(S){Z(t,t.return,S)}Nc&&(Nc=!1,U0(t));break;case 4:e=pl,pl=ui(t.stateNode.containerInfo),Rt(l,t),Bt(t),pl=e;break;case 12:Rt(l,t),Bt(t);break;case 31:Rt(l,t),Bt(t),e&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,pu(t,e)));break;case 13:Rt(l,t),Bt(t),t.child.flags&8192&&t.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ni=kt()),e&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,pu(t,e)));break;case 22:n=t.memoizedState!==null;var f=a!==null&&a.memoizedState!==null,s=Cl,p=ot;if(Cl=s||n,ot=p||f,Rt(l,t),ot=p,Cl=s,Bt(t),e&8192)t:for(l=t.stateNode,l._visibility=n?l._visibility&-2:l._visibility|1,n&&(a===null||f||Cl||ot||Oa(t)),a=null,l=t;;){if(l.tag===5||l.tag===26){if(a===null){f=a=l;try{if(u=f.stateNode,n)i=u.style,typeof i.setProperty==\"function\"?i.setProperty(\"display\",\"none\",\"important\"):i.display=\"none\";else{c=f.stateNode;var b=f.memoizedProps.style,r=b!=null&&b.hasOwnProperty(\"display\")?b.display:null;c.style.display=r==null||typeof r==\"boolean\"?\"\":(\"\"+r).trim()}}catch(S){Z(f,f.return,S)}}}else if(l.tag===6){if(a===null){f=l;try{f.stateNode.nodeValue=n?\"\":f.memoizedProps}catch(S){Z(f,f.return,S)}}}else if(l.tag===18){if(a===null){f=l;try{var g=f.stateNode;n?Sd(g,!0):Sd(f.stateNode,!1)}catch(S){Z(f,f.return,S)}}}else if((l.tag!==22&&l.tag!==23||l.memoizedState===null||l===t)&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break t;for(;l.sibling===null;){if(l.return===null||l.return===t)break t;a===l&&(a=null),l=l.return}a===l&&(a=null),l.sibling.return=l.return,l=l.sibling}e&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,pu(t,a))));break;case 19:Rt(l,t),Bt(t),e&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,pu(t,e)));break;case 30:break;case 21:break;default:Rt(l,t),Bt(t)}}function Bt(t){var l=t.flags;if(l&2){try{for(var a,e=t.return;e!==null;){if(T0(e)){a=e;break}e=e.return}if(a==null)throw Error(N(160));switch(a.tag){case 27:var n=a.stateNode,u=Sc(t);Fu(t,u,n);break;case 5:var i=a.stateNode;a.flags&32&&(ze(i,\"\"),a.flags&=-33);var c=Sc(t);Fu(t,c,i);break;case 3:case 4:var f=a.stateNode.containerInfo,s=Sc(t);of(t,s,f);break;default:throw Error(N(161))}}catch(p){Z(t,t.return,p)}t.flags&=-3}l&4096&&(t.flags&=-4097)}function U0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var l=t;U0(l),l.tag===5&&l.flags&1024&&l.stateNode.reset(),t=t.sibling}}function Ol(t,l){if(l.subtreeFlags&8772)for(l=l.child;l!==null;)A0(t,l.alternate,l),l=l.sibling}function Oa(t){for(t=t.child;t!==null;){var l=t;switch(l.tag){case 0:case 11:case 14:case 15:ga(4,l,l.return),Oa(l);break;case 1:Sl(l,l.return);var a=l.stateNode;typeof a.componentWillUnmount==\"function\"&&x0(l,l.return,a),Oa(l);break;case 27:yn(l.stateNode);case 26:case 5:Sl(l,l.return),Oa(l);break;case 22:l.memoizedState===null&&Oa(l);break;case 30:Oa(l);break;default:Oa(l)}t=t.sibling}}function _l(t,l,a){for(a=a&&(l.subtreeFlags&8772)!==0,l=l.child;l!==null;){var e=l.alternate,n=t,u=l,i=u.flags;switch(u.tag){case 0:case 11:case 15:_l(n,u,a),Qn(4,u);break;case 1:if(_l(n,u,a),e=u,n=e.stateNode,typeof n.componentDidMount==\"function\")try{n.componentDidMount()}catch(s){Z(e,e.return,s)}if(e=u,n=e.updateQueue,n!==null){var c=e.stateNode;try{var f=n.shared.hiddenCallbacks;if(f!==null)for(n.shared.hiddenCallbacks=null,n=0;n<f.length;n++)_r(f[n],c)}catch(s){Z(e,e.return,s)}}a&&i&64&&N0(u),vn(u,u.return);break;case 27:E0(u);case 26:case 5:_l(n,u,a),a&&e===null&&i&4&&z0(u),vn(u,u.return);break;case 12:_l(n,u,a);break;case 31:_l(n,u,a),a&&i&4&&_0(n,u);break;case 13:_l(n,u,a),a&&i&4&&D0(n,u);break;case 22:u.memoizedState===null&&_l(n,u,a),vn(u,u.return);break;case 30:break;default:_l(n,u,a)}l=l.sibling}}function fo(t,l){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(t=l.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Xn(a))}function oo(t,l){t=null,l.alternate!==null&&(t=l.alternate.memoizedState.cache),l=l.memoizedState.cache,l!==t&&(l.refCount++,t!=null&&Xn(t))}function ml(t,l,a,e){if(l.subtreeFlags&10256)for(l=l.child;l!==null;)H0(t,l,a,e),l=l.sibling}function H0(t,l,a,e){var n=l.flags;switch(l.tag){case 0:case 11:case 15:ml(t,l,a,e),n&2048&&Qn(9,l);break;case 1:ml(t,l,a,e);break;case 3:ml(t,l,a,e),n&2048&&(t=null,l.alternate!==null&&(t=l.alternate.memoizedState.cache),l=l.memoizedState.cache,l!==t&&(l.refCount++,t!=null&&Xn(t)));break;case 12:if(n&2048){ml(t,l,a,e),t=l.stateNode;try{var u=l.memoizedProps,i=u.id,c=u.onPostCommit;typeof c==\"function\"&&c(i,l.alternate===null?\"mount\":\"update\",t.passiveEffectDuration,-0)}catch(f){Z(l,l.return,f)}}else ml(t,l,a,e);break;case 31:ml(t,l,a,e);break;case 13:ml(t,l,a,e);break;case 23:break;case 22:u=l.stateNode,i=l.alternate,l.memoizedState!==null?u._visibility&2?ml(t,l,a,e):gn(t,l):u._visibility&2?ml(t,l,a,e):(u._visibility|=2,te(t,l,a,e,(l.subtreeFlags&10256)!==0||!1)),n&2048&&fo(i,l);break;case 24:ml(t,l,a,e),n&2048&&oo(l.alternate,l);break;default:ml(t,l,a,e)}}function te(t,l,a,e,n){for(n=n&&((l.subtreeFlags&10256)!==0||!1),l=l.child;l!==null;){var u=t,i=l,c=a,f=e,s=i.flags;switch(i.tag){case 0:case 11:case 15:te(u,i,c,f,n),Qn(8,i);break;case 23:break;case 22:var p=i.stateNode;i.memoizedState!==null?p._visibility&2?te(u,i,c,f,n):gn(u,i):(p._visibility|=2,te(u,i,c,f,n)),n&&s&2048&&fo(i.alternate,i);break;case 24:te(u,i,c,f,n),n&&s&2048&&oo(i.alternate,i);break;default:te(u,i,c,f,n)}l=l.sibling}}function gn(t,l){if(l.subtreeFlags&10256)for(l=l.child;l!==null;){var a=t,e=l,n=e.flags;switch(e.tag){case 22:gn(a,e),n&2048&&fo(e.alternate,e);break;case 24:gn(a,e),n&2048&&oo(e.alternate,e);break;default:gn(a,e)}l=l.sibling}}var un=8192;function Pa(t,l,a){if(t.subtreeFlags&un)for(t=t.child;t!==null;)R0(t,l,a),t=t.sibling}function R0(t,l,a){switch(t.tag){case 26:Pa(t,l,a),t.flags&un&&t.memoizedState!==null&&Dv(a,pl,t.memoizedState,t.memoizedProps);break;case 5:Pa(t,l,a);break;case 3:case 4:var e=pl;pl=ui(t.stateNode.containerInfo),Pa(t,l,a),pl=e;break;case 22:t.memoizedState===null&&(e=t.alternate,e!==null&&e.memoizedState!==null?(e=un,un=16777216,Pa(t,l,a),un=e):Pa(t,l,a));break;default:Pa(t,l,a)}}function B0(t){var l=t.alternate;if(l!==null&&(t=l.child,t!==null)){l.child=null;do l=t.sibling,t.sibling=null,t=l;while(t!==null)}}function Ie(t){var l=t.deletions;if((t.flags&16)!==0){if(l!==null)for(var a=0;a<l.length;a++){var e=l[a];gt=e,Y0(e,t)}B0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)q0(t),t=t.sibling}function q0(t){switch(t.tag){case 0:case 11:case 15:Ie(t),t.flags&2048&&ga(9,t,t.return);break;case 3:Ie(t);break;case 12:Ie(t);break;case 22:var l=t.stateNode;t.memoizedState!==null&&l._visibility&2&&(t.return===null||t.return.tag!==13)?(l._visibility&=-3,Du(t)):Ie(t);break;default:Ie(t)}}function Du(t){var l=t.deletions;if((t.flags&16)!==0){if(l!==null)for(var a=0;a<l.length;a++){var e=l[a];gt=e,Y0(e,t)}B0(t)}for(t=t.child;t!==null;){switch(l=t,l.tag){case 0:case 11:case 15:ga(8,l,l.return),Du(l);break;case 22:a=l.stateNode,a._visibility&2&&(a._visibility&=-3,Du(l));break;default:Du(l)}t=t.sibling}}function Y0(t,l){for(;gt!==null;){var a=gt;switch(a.tag){case 0:case 11:case 15:ga(8,a,l);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var e=a.memoizedState.cachePool.pool;e!=null&&e.refCount++}break;case 24:Xn(a.memoizedState.cache)}if(e=a.child,e!==null)e.return=a,gt=e;else t:for(a=t;gt!==null;){e=gt;var n=e.sibling,u=e.return;if(M0(e),e===a){gt=null;break t}if(n!==null){n.return=u,gt=n;break t}gt=u}}}var Kp={getCacheForType:function(t){var l=Et(st),a=l.data.get(t);return a===void 0&&(a=t(),l.data.set(t,a)),a},cacheSignal:function(){return Et(st).controller.signal}},Jp=typeof WeakMap==\"function\"?WeakMap:Map,X=0,k=null,Y=null,G=0,Q=0,Qt=null,aa=!1,qe=!1,so=!1,Ql=0,ut=0,ba=0,Ha=0,ro=0,Vt=0,Me=0,bn=null,Yt=null,sf=!1,Ni=0,G0=0,Iu=1/0,Pu=null,oa=null,pt=0,sa=null,Oe=null,Yl=0,df=0,rf=null,j0=null,hn=0,mf=null;function Wt(){return(X&2)!==0&&G!==0?G&-G:O.T!==null?po():Jd()}function X0(){if(Vt===0)if((G&536870912)===0||j){var t=nu;nu<<=1,(nu&3932160)===0&&(nu=262144),Vt=t}else Vt=536870912;return t=Ft.current,t!==null&&(t.flags|=32),Vt}function Gt(t,l,a){(t===k&&(Q===2||Q===9)||t.cancelPendingCommit!==null)&&(_e(t,0),ea(t,G,Vt,!1)),Yn(t,a),((X&2)===0||t!==k)&&(t===k&&((X&2)===0&&(Ha|=a),ut===4&&ea(t,G,Vt,!1)),zl(t))}function w0(t,l,a){if((X&6)!==0)throw Error(N(327));var e=!a&&(l&127)===0&&(l&t.expiredLanes)===0||qn(t,l),n=e?Fp(t,l):xc(t,l,!0),u=e;do{if(n===0){qe&&!e&&ea(t,l,0,!1);break}else{if(a=t.current.alternate,u&&!Wp(a)){n=xc(t,l,!1),u=!1;continue}if(n===2){if(u=l,t.errorRecoveryDisabledLanes&u)var i=0;else i=t.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){l=i;t:{var c=t;n=bn;var f=c.current.memoizedState.isDehydrated;if(f&&(_e(c,i).flags|=256),i=xc(c,i,!1),i!==2){if(so&&!f){c.errorRecoveryDisabledLanes|=u,Ha|=u,n=4;break t}u=Yt,Yt=n,u!==null&&(Yt===null?Yt=u:Yt.push.apply(Yt,u))}n=i}if(u=!1,n!==2)continue}}if(n===1){_e(t,0),ea(t,l,0,!0);break}t:{switch(e=t,u=n,u){case 0:case 1:throw Error(N(345));case 4:if((l&4194048)!==l)break;case 6:ea(e,l,Vt,!aa);break t;case 2:Yt=null;break;case 3:case 5:break;default:throw Error(N(329))}if((l&62914560)===l&&(n=Ni+300-kt(),10<n)){if(ea(e,l,Vt,!aa),si(e,0,!0)!==0)break t;Yl=l,e.timeoutHandle=cm(ud.bind(null,e,a,Yt,Pu,sf,l,Vt,Ha,Me,aa,u,\"Throttled\",-0,0),n);break t}ud(e,a,Yt,Pu,sf,l,Vt,Ha,Me,aa,u,null,-0,0)}}break}while(!0);zl(t)}function ud(t,l,a,e,n,u,i,c,f,s,p,b,r,g){if(t.timeoutHandle=-1,b=l.subtreeFlags,b&8192||(b&16785408)===16785408){b={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Hl},R0(l,u,b);var S=(u&62914560)===u?Ni-kt():(u&4194048)===u?G0-kt():0;if(S=Cv(b,S),S!==null){Yl=u,t.cancelPendingCommit=S(cd.bind(null,t,l,u,a,e,n,i,c,f,p,b,null,r,g)),ea(t,u,i,!s);return}}cd(t,l,u,a,e,n,i,c,f)}function Wp(t){for(var l=t;;){var a=l.tag;if((a===0||a===11||a===15)&&l.flags&16384&&(a=l.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var e=0;e<a.length;e++){var n=a[e],u=n.getSnapshot;n=n.value;try{if(!$t(u(),n))return!1}catch{return!1}}if(a=l.child,l.subtreeFlags&16384&&a!==null)a.return=l,l=a;else{if(l===t)break;for(;l.sibling===null;){if(l.return===null||l.return===t)return!0;l=l.return}l.sibling.return=l.return,l=l.sibling}}return!0}function ea(t,l,a,e){l&=~ro,l&=~Ha,t.suspendedLanes|=l,t.pingedLanes&=~l,e&&(t.warmLanes|=l),e=t.expirationTimes;for(var n=l;0<n;){var u=31-Jt(n),i=1<<u;e[u]=-1,n&=~i}a!==0&&Vd(t,a,l)}function xi(){return(X&6)===0?(Zn(0,!1),!1):!0}function mo(){if(Y!==null){if(Q===0)var t=Y.return;else t=Y,Rl=Za=null,Ff(t),he=null,An=0,t=Y;for(;t!==null;)S0(t.alternate,t),t=t.return;Y=null}}function _e(t,l){var a=t.timeoutHandle;a!==-1&&(t.timeoutHandle=-1,mv(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Yl=0,mo(),k=t,Y=a=Bl(t.current,null),G=l,Q=0,Qt=null,aa=!1,qe=qn(t,l),so=!1,Me=Vt=ro=Ha=ba=ut=0,Yt=bn=null,sf=!1,(l&8)!==0&&(l|=l&32);var e=t.entangledLanes;if(e!==0)for(t=t.entanglements,e&=l;0<e;){var n=31-Jt(e),u=1<<n;l|=t[n],e&=~u}return Ql=l,pi(),a}function Q0(t,l){H=null,O.H=On,l===Be||l===gi?(l=Ys(),Q=3):l===Lf?(l=Ys(),Q=4):Q=l===io?8:l!==null&&typeof l==\"object\"&&typeof l.then==\"function\"?6:1,Qt=l,Y===null&&(ut=1,Wu(t,il(l,t.current)))}function Z0(){var t=Ft.current;return t===null?!0:(G&4194048)===G?fl===null:(G&62914560)===G||(G&536870912)!==0?t===fl:!1}function L0(){var t=O.H;return O.H=On,t===null?On:t}function V0(){var t=O.A;return O.A=Kp,t}function ti(){ut=4,aa||(G&4194048)!==G&&Ft.current!==null||(qe=!0),(ba&134217727)===0&&(Ha&134217727)===0||k===null||ea(k,G,Vt,!1)}function xc(t,l,a){var e=X;X|=2;var n=L0(),u=V0();(k!==t||G!==l)&&(Pu=null,_e(t,l)),l=!1;var i=ut;t:do try{if(Q!==0&&Y!==null){var c=Y,f=Qt;switch(Q){case 8:mo(),i=6;break t;case 3:case 2:case 9:case 6:Ft.current===null&&(l=!0);var s=Q;if(Q=0,Qt=null,me(t,c,f,s),a&&qe){i=0;break t}break;default:s=Q,Q=0,Qt=null,me(t,c,f,s)}}$p(),i=ut;break}catch(p){Q0(t,p)}while(!0);return l&&t.shellSuspendCounter++,Rl=Za=null,X=e,O.H=n,O.A=u,Y===null&&(k=null,G=0,pi()),i}function $p(){for(;Y!==null;)k0(Y)}function Fp(t,l){var a=X;X|=2;var e=L0(),n=V0();k!==t||G!==l?(Pu=null,Iu=kt()+500,_e(t,l)):qe=qn(t,l);t:do try{if(Q!==0&&Y!==null){l=Y;var u=Qt;l:switch(Q){case 1:Q=0,Qt=null,me(t,l,u,1);break;case 2:case 9:if(qs(u)){Q=0,Qt=null,id(l);break}l=function(){Q!==2&&Q!==9||k!==t||(Q=7),zl(t)},u.then(l,l);break t;case 3:Q=7;break t;case 4:Q=5;break t;case 7:qs(u)?(Q=0,Qt=null,id(l)):(Q=0,Qt=null,me(t,l,u,7));break;case 5:var i=null;switch(Y.tag){case 26:i=Y.memoizedState;case 5:case 27:var c=Y;if(i?rm(i):c.stateNode.complete){Q=0,Qt=null;var f=c.sibling;if(f!==null)Y=f;else{var s=c.return;s!==null?(Y=s,zi(s)):Y=null}break l}}Q=0,Qt=null,me(t,l,u,5);break;case 6:Q=0,Qt=null,me(t,l,u,6);break;case 8:mo(),ut=6;break t;default:throw Error(N(462))}}Ip();break}catch(p){Q0(t,p)}while(!0);return Rl=Za=null,O.H=e,O.A=n,X=a,Y!==null?0:(k=null,G=0,pi(),ut)}function Ip(){for(;Y!==null&&!N1();)k0(Y)}function k0(t){var l=y0(t.alternate,t,Ql);t.memoizedProps=t.pendingProps,l===null?zi(t):Y=l}function id(t){var l=t,a=l.alternate;switch(l.tag){case 15:case 0:l=Ps(a,l,l.pendingProps,l.type,void 0,G);break;case 11:l=Ps(a,l,l.pendingProps,l.type.render,l.ref,G);break;case 5:Ff(l);default:S0(a,l),l=Y=Sr(l,Ql),l=y0(a,l,Ql)}t.memoizedProps=t.pendingProps,l===null?zi(t):Y=l}function me(t,l,a,e){Rl=Za=null,Ff(l),he=null,An=0;var n=l.return;try{if(Xp(t,n,l,a,G)){ut=1,Wu(t,il(a,t.current)),Y=null;return}}catch(u){if(n!==null)throw Y=n,u;ut=1,Wu(t,il(a,t.current)),Y=null;return}l.flags&32768?(j||e===1?t=!0:qe||(G&536870912)!==0?t=!1:(aa=t=!0,(e===2||e===9||e===3||e===6)&&(e=Ft.current,e!==null&&e.tag===13&&(e.flags|=16384))),K0(l,t)):zi(l)}function zi(t){var l=t;do{if((l.flags&32768)!==0){K0(l,aa);return}t=l.return;var a=Zp(l.alternate,l,Ql);if(a!==null){Y=a;return}if(l=l.sibling,l!==null){Y=l;return}Y=l=t}while(l!==null);ut===0&&(ut=5)}function K0(t,l){do{var a=Lp(t.alternate,t);if(a!==null){a.flags&=32767,Y=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!l&&(t=t.sibling,t!==null)){Y=t;return}Y=t=a}while(t!==null);ut=6,Y=null}function cd(t,l,a,e,n,u,i,c,f){t.cancelPendingCommit=null;do Ti();while(pt!==0);if((X&6)!==0)throw Error(N(327));if(l!==null){if(l===t.current)throw Error(N(177));if(u=l.lanes|l.childLanes,u|=Yf,C1(t,a,u,i,c,f),t===k&&(Y=k=null,G=0),Oe=l,sa=t,Yl=a,df=u,rf=n,j0=e,(l.subtreeFlags&10256)!==0||(l.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,av(Gu,function(){return I0(),null})):(t.callbackNode=null,t.callbackPriority=0),e=(l.flags&13878)!==0,(l.subtreeFlags&13878)!==0||e){e=O.T,O.T=null,n=w.p,w.p=2,i=X,X|=4;try{Vp(t,l,a)}finally{X=i,w.p=n,O.T=e}}pt=1,J0(),W0(),$0()}}function J0(){if(pt===1){pt=0;var t=sa,l=Oe,a=(l.flags&13878)!==0;if((l.subtreeFlags&13878)!==0||a){a=O.T,O.T=null;var e=w.p;w.p=2;var n=X;X|=4;try{C0(l,t);var u=bf,i=rr(t.containerInfo),c=u.focusedElem,f=u.selectionRange;if(i!==c&&c&&c.ownerDocument&&dr(c.ownerDocument.documentElement,c)){if(f!==null&&qf(c)){var s=f.start,p=f.end;if(p===void 0&&(p=s),\"selectionStart\"in c)c.selectionStart=s,c.selectionEnd=Math.min(p,c.value.length);else{var b=c.ownerDocument||document,r=b&&b.defaultView||window;if(r.getSelection){var g=r.getSelection(),S=c.textContent.length,x=Math.min(f.start,S),D=f.end===void 0?x:Math.min(f.end,S);!g.extend&&x>D&&(i=D,D=x,x=i);var v=_s(c,x),d=_s(c,D);if(v&&d&&(g.rangeCount!==1||g.anchorNode!==v.node||g.anchorOffset!==v.offset||g.focusNode!==d.node||g.focusOffset!==d.offset)){var h=b.createRange();h.setStart(v.node,v.offset),g.removeAllRanges(),x>D?(g.addRange(h),g.extend(d.node,d.offset)):(h.setEnd(d.node,d.offset),g.addRange(h))}}}}for(b=[],g=c;g=g.parentNode;)g.nodeType===1&&b.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof c.focus==\"function\"&&c.focus(),c=0;c<b.length;c++){var y=b[c];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}fi=!!gf,bf=gf=null}finally{X=n,w.p=e,O.T=a}}t.current=l,pt=2}}function W0(){if(pt===2){pt=0;var t=sa,l=Oe,a=(l.flags&8772)!==0;if((l.subtreeFlags&8772)!==0||a){a=O.T,O.T=null;var e=w.p;w.p=2;var n=X;X|=4;try{A0(t,l.alternate,l)}finally{X=n,w.p=e,O.T=a}}pt=3}}function $0(){if(pt===4||pt===3){pt=0,x1();var t=sa,l=Oe,a=Yl,e=j0;(l.subtreeFlags&10256)!==0||(l.flags&10256)!==0?pt=5:(pt=0,Oe=sa=null,F0(t,t.pendingLanes));var n=t.pendingLanes;if(n===0&&(oa=null),_f(a),l=l.stateNode,Kt&&typeof Kt.onCommitFiberRoot==\"function\")try{Kt.onCommitFiberRoot(Bn,l,void 0,(l.current.flags&128)===128)}catch{}if(e!==null){l=O.T,n=w.p,w.p=2,O.T=null;try{for(var u=t.onRecoverableError,i=0;i<e.length;i++){var c=e[i];u(c.value,{componentStack:c.stack})}}finally{O.T=l,w.p=n}}(Yl&3)!==0&&Ti(),zl(t),n=t.pendingLanes,(a&261930)!==0&&(n&42)!==0?t===mf?hn++:(hn=0,mf=t):hn=0,Zn(0,!1)}}function F0(t,l){(t.pooledCacheLanes&=l)===0&&(l=t.pooledCache,l!=null&&(t.pooledCache=null,Xn(l)))}function Ti(){return J0(),W0(),$0(),I0()}function I0(){if(pt!==5)return!1;var t=sa,l=df;df=0;var a=_f(Yl),e=O.T,n=w.p;try{w.p=32>a?32:a,O.T=null,a=rf,rf=null;var u=sa,i=Yl;if(pt=0,Oe=sa=null,Yl=0,(X&6)!==0)throw Error(N(331));var c=X;if(X|=4,q0(u.current),H0(u,u.current,i,a),X=c,Zn(0,!1),Kt&&typeof Kt.onPostCommitFiberRoot==\"function\")try{Kt.onPostCommitFiberRoot(Bn,u)}catch{}return!0}finally{w.p=n,O.T=e,F0(t,l)}}function fd(t,l,a){l=il(a,l),l=uf(t.stateNode,l,2),t=fa(t,l,2),t!==null&&(Yn(t,2),zl(t))}function Z(t,l,a){if(t.tag===3)fd(t,t,a);else for(;l!==null;){if(l.tag===3){fd(l,t,a);break}else if(l.tag===1){var e=l.stateNode;if(typeof l.type.getDerivedStateFromError==\"function\"||typeof e.componentDidCatch==\"function\"&&(oa===null||!oa.has(e))){t=il(a,t),a=m0(2),e=fa(l,a,2),e!==null&&(p0(a,e,l,t),Yn(e,2),zl(e));break}}l=l.return}}function zc(t,l,a){var e=t.pingCache;if(e===null){e=t.pingCache=new Jp;var n=new Set;e.set(l,n)}else n=e.get(l),n===void 0&&(n=new Set,e.set(l,n));n.has(a)||(so=!0,n.add(a),t=Pp.bind(null,t,l,a),l.then(t,t))}function Pp(t,l,a){var e=t.pingCache;e!==null&&e.delete(l),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,k===t&&(G&a)===a&&(ut===4||ut===3&&(G&62914560)===G&&300>kt()-Ni?(X&2)===0&&_e(t,0):ro|=a,Me===G&&(Me=0)),zl(t)}function P0(t,l){l===0&&(l=Ld()),t=Qa(t,l),t!==null&&(Yn(t,l),zl(t))}function tv(t){var l=t.memoizedState,a=0;l!==null&&(a=l.retryLane),P0(t,a)}function lv(t,l){var a=0;switch(t.tag){case 31:case 13:var e=t.stateNode,n=t.memoizedState;n!==null&&(a=n.retryLane);break;case 19:e=t.stateNode;break;case 22:e=t.stateNode._retryCache;break;default:throw Error(N(314))}e!==null&&e.delete(l),P0(t,a)}function av(t,l){return Mf(t,l)}var li=null,le=null,pf=!1,ai=!1,Tc=!1,na=0;function zl(t){t!==le&&t.next===null&&(le===null?li=le=t:le=le.next=t),ai=!0,pf||(pf=!0,nv())}function Zn(t,l){if(!Tc&&ai){Tc=!0;do for(var a=!1,e=li;e!==null;){if(!l)if(t!==0){var n=e.pendingLanes;if(n===0)var u=0;else{var i=e.suspendedLanes,c=e.pingedLanes;u=(1<<31-Jt(42|t)+1)-1,u&=n&~(i&~c),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,od(e,u))}else u=G,u=si(e,e===k?u:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),(u&3)===0||qn(e,u)||(a=!0,od(e,u));e=e.next}while(a);Tc=!1}}function ev(){tm()}function tm(){ai=pf=!1;var t=0;na!==0&&rv()&&(t=na);for(var l=kt(),a=null,e=li;e!==null;){var n=e.next,u=lm(e,l);u===0?(e.next=null,a===null?li=n:a.next=n,n===null&&(le=a)):(a=e,(t!==0||(u&3)!==0)&&(ai=!0)),e=n}pt!==0&&pt!==5||Zn(t,!1),na!==0&&(na=0)}function lm(t,l){for(var a=t.suspendedLanes,e=t.pingedLanes,n=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var i=31-Jt(u),c=1<<i,f=n[i];f===-1?((c&a)===0||(c&e)!==0)&&(n[i]=D1(c,l)):f<=l&&(t.expiredLanes|=c),u&=~c}if(l=k,a=G,a=si(t,t===l?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),e=t.callbackNode,a===0||t===l&&(Q===2||Q===9)||t.cancelPendingCommit!==null)return e!==null&&e!==null&&Pi(e),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||qn(t,a)){if(l=a&-a,l===t.callbackPriority)return l;switch(e!==null&&Pi(e),_f(a)){case 2:case 8:a=Qd;break;case 32:a=Gu;break;case 268435456:a=Zd;break;default:a=Gu}return e=am.bind(null,t),a=Mf(a,e),t.callbackPriority=l,t.callbackNode=a,l}return e!==null&&e!==null&&Pi(e),t.callbackPriority=2,t.callbackNode=null,2}function am(t,l){if(pt!==0&&pt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Ti()&&t.callbackNode!==a)return null;var e=G;return e=si(t,t===k?e:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),e===0?null:(w0(t,e,l),lm(t,kt()),t.callbackNode!=null&&t.callbackNode===a?am.bind(null,t):null)}function od(t,l){if(Ti())return null;w0(t,l,!0)}function nv(){pv(function(){(X&6)!==0?Mf(wd,ev):tm()})}function po(){if(na===0){var t=Te;t===0&&(t=eu,eu<<=1,(eu&261888)===0&&(eu=256)),na=t}return na}function sd(t){return t==null||typeof t==\"symbol\"||typeof t==\"boolean\"?null:typeof t==\"function\"?t:Nu(\"\"+t)}function dd(t,l){var a=l.ownerDocument.createElement(\"input\");return a.name=l.name,a.value=l.value,t.id&&a.setAttribute(\"form\",t.id),l.parentNode.insertBefore(a,l),t=new FormData(t),a.parentNode.removeChild(a),t}function uv(t,l,a,e,n){if(l===\"submit\"&&a&&a.stateNode===n){var u=sd((n[jt]||null).action),i=e.submitter;i&&(l=(l=i[jt]||null)?sd(l.formAction):i.getAttribute(\"formAction\"),l!==null&&(u=l,i=null));var c=new di(\"action\",\"action\",null,e,n);t.push({event:c,listeners:[{instance:null,listener:function(){if(e.defaultPrevented){if(na!==0){var f=i?dd(n,i):new FormData(n);ef(a,{pending:!0,data:f,method:n.method,action:u},null,f)}}else typeof u==\"function\"&&(c.preventDefault(),f=i?dd(n,i):new FormData(n),ef(a,{pending:!0,data:f,method:n.method,action:u},u,f))},currentTarget:n}]})}}for(vu=0;vu<Vc.length;vu++)gu=Vc[vu],rd=gu.toLowerCase(),md=gu[0].toUpperCase()+gu.slice(1),vl(rd,\"on\"+md);var gu,rd,md,vu;vl(pr,\"onAnimationEnd\");vl(vr,\"onAnimationIteration\");vl(gr,\"onAnimationStart\");vl(\"dblclick\",\"onDoubleClick\");vl(\"focusin\",\"onFocus\");vl(\"focusout\",\"onBlur\");vl(zp,\"onTransitionRun\");vl(Tp,\"onTransitionStart\");vl(Ep,\"onTransitionCancel\");vl(br,\"onTransitionEnd\");xe(\"onMouseEnter\",[\"mouseout\",\"mouseover\"]);xe(\"onMouseLeave\",[\"mouseout\",\"mouseover\"]);xe(\"onPointerEnter\",[\"pointerout\",\"pointerover\"]);xe(\"onPointerLeave\",[\"pointerout\",\"pointerover\"]);ja(\"onChange\",\"change click focusin focusout input keydown keyup selectionchange\".split(\" \"));ja(\"onSelect\",\"focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange\".split(\" \"));ja(\"onBeforeInput\",[\"compositionend\",\"keypress\",\"textInput\",\"paste\"]);ja(\"onCompositionEnd\",\"compositionend focusout keydown keypress keyup mousedown\".split(\" \"));ja(\"onCompositionStart\",\"compositionstart focusout keydown keypress keyup mousedown\".split(\" \"));ja(\"onCompositionUpdate\",\"compositionupdate focusout keydown keypress keyup mousedown\".split(\" \"));var _n=\"abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting\".split(\" \"),iv=new Set(\"beforetoggle cancel close invalid load scroll scrollend toggle\".split(\" \").concat(_n));function em(t,l){l=(l&4)!==0;for(var a=0;a<t.length;a++){var e=t[a],n=e.event;e=e.listeners;t:{var u=void 0;if(l)for(var i=e.length-1;0<=i;i--){var c=e[i],f=c.instance,s=c.currentTarget;if(c=c.listener,f!==u&&n.isPropagationStopped())break t;u=c,n.currentTarget=s;try{u(n)}catch(p){Xu(p)}n.currentTarget=null,u=f}else for(i=0;i<e.length;i++){if(c=e[i],f=c.instance,s=c.currentTarget,c=c.listener,f!==u&&n.isPropagationStopped())break t;u=c,n.currentTarget=s;try{u(n)}catch(p){Xu(p)}n.currentTarget=null,u=f}}}}function q(t,l){var a=l[Yc];a===void 0&&(a=l[Yc]=new Set);var e=t+\"__bubble\";a.has(e)||(nm(l,t,2,!1),a.add(e))}function Ec(t,l,a){var e=0;l&&(e|=4),nm(a,t,e,l)}var bu=\"_reactListening\"+Math.random().toString(36).slice(2);function vo(t){if(!t[bu]){t[bu]=!0,Wd.forEach(function(a){a!==\"selectionchange\"&&(iv.has(a)||Ec(a,!1,t),Ec(a,!0,t))});var l=t.nodeType===9?t:t.ownerDocument;l===null||l[bu]||(l[bu]=!0,Ec(\"selectionchange\",!1,l))}}function nm(t,l,a,e){switch(bm(l)){case 2:var n=Rv;break;case 8:n=Bv;break;default:n=yo}a=n.bind(null,l,a,t),n=void 0,!Qc||l!==\"touchstart\"&&l!==\"touchmove\"&&l!==\"wheel\"||(n=!0),e?n!==void 0?t.addEventListener(l,a,{capture:!0,passive:n}):t.addEventListener(l,a,!0):n!==void 0?t.addEventListener(l,a,{passive:n}):t.addEventListener(l,a,!1)}function Ac(t,l,a,e,n){var u=e;if((l&1)===0&&(l&2)===0&&e!==null)t:for(;;){if(e===null)return;var i=e.tag;if(i===3||i===4){var c=e.stateNode.containerInfo;if(c===n)break;if(i===4)for(i=e.return;i!==null;){var f=i.tag;if((f===3||f===4)&&i.stateNode.containerInfo===n)return;i=i.return}for(;c!==null;){if(i=ne(c),i===null)return;if(f=i.tag,f===5||f===6||f===26||f===27){e=u=i;continue t}c=c.parentNode}}e=e.return}er(function(){var s=u,p=Uf(a),b=[];t:{var r=hr.get(t);if(r!==void 0){var g=di,S=t;switch(t){case\"keypress\":if(zu(a)===0)break t;case\"keydown\":case\"keyup\":g=lp;break;case\"focusin\":S=\"focus\",g=nc;break;case\"focusout\":S=\"blur\",g=nc;break;case\"beforeblur\":case\"afterblur\":g=nc;break;case\"click\":if(a.button===2)break t;case\"auxclick\":case\"dblclick\":case\"mousedown\":case\"mousemove\":case\"mouseup\":case\"mouseout\":case\"mouseover\":case\"contextmenu\":g=Ss;break;case\"drag\":case\"dragend\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"dragstart\":case\"drop\":g=Z1;break;case\"touchcancel\":case\"touchend\":case\"touchmove\":case\"touchstart\":g=np;break;case pr:case vr:case gr:g=k1;break;case br:g=ip;break;case\"scroll\":case\"scrollend\":g=w1;break;case\"wheel\":g=fp;break;case\"copy\":case\"cut\":case\"paste\":g=J1;break;case\"gotpointercapture\":case\"lostpointercapture\":case\"pointercancel\":case\"pointerdown\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"pointerup\":g=xs;break;case\"toggle\":case\"beforetoggle\":g=sp}var x=(l&4)!==0,D=!x&&(t===\"scroll\"||t===\"scrollend\"),v=x?r!==null?r+\"Capture\":null:r;x=[];for(var d=s,h;d!==null;){var y=d;if(h=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||h===null||v===null||(y=Nn(d,v),y!=null&&x.push(Dn(d,y,h))),D)break;d=d.return}0<x.length&&(r=new g(r,S,null,a,p),b.push({event:r,listeners:x}))}}if((l&7)===0){t:{if(r=t===\"mouseover\"||t===\"pointerover\",g=t===\"mouseout\"||t===\"pointerout\",r&&a!==wc&&(S=a.relatedTarget||a.fromElement)&&(ne(S)||S[Ue]))break t;if((g||r)&&(r=p.window===p?p:(r=p.ownerDocument)?r.defaultView||r.parentWindow:window,g?(S=a.relatedTarget||a.toElement,g=s,S=S?ne(S):null,S!==null&&(D=Rn(S),x=S.tag,S!==D||x!==5&&x!==27&&x!==6)&&(S=null)):(g=null,S=s),g!==S)){if(x=Ss,y=\"onMouseLeave\",v=\"onMouseEnter\",d=\"mouse\",(t===\"pointerout\"||t===\"pointerover\")&&(x=xs,y=\"onPointerLeave\",v=\"onPointerEnter\",d=\"pointer\"),D=g==null?r:en(g),h=S==null?r:en(S),r=new x(y,d+\"leave\",g,a,p),r.target=D,r.relatedTarget=h,y=null,ne(p)===s&&(x=new x(v,d+\"enter\",S,a,p),x.target=h,x.relatedTarget=D,y=x),D=y,g&&S)l:{for(x=cv,v=g,d=S,h=0,y=v;y;y=x(y))h++;y=0;for(var A=d;A;A=x(A))y++;for(;0<h-y;)v=x(v),h--;for(;0<y-h;)d=x(d),y--;for(;h--;){if(v===d||d!==null&&v===d.alternate){x=v;break l}v=x(v),d=x(d)}x=null}else x=null;g!==null&&pd(b,r,g,x,!1),S!==null&&D!==null&&pd(b,D,S,x,!0)}}t:{if(r=s?en(s):window,g=r.nodeName&&r.nodeName.toLowerCase(),g===\"select\"||g===\"input\"&&r.type===\"file\")var U=As;else if(Es(r))if(or)U=Sp;else{U=hp;var E=bp}else g=r.nodeName,!g||g.toLowerCase()!==\"input\"||r.type!==\"checkbox\"&&r.type!==\"radio\"?s&&Cf(s.elementType)&&(U=As):U=yp;if(U&&(U=U(t,s))){fr(b,U,a,p);break t}E&&E(t,r,s),t===\"focusout\"&&s&&r.type===\"number\"&&s.memoizedProps.value!=null&&Xc(r,\"number\",r.value)}switch(E=s?en(s):window,t){case\"focusin\":(Es(E)||E.contentEditable===\"true\")&&(ce=E,Zc=s,on=null);break;case\"focusout\":on=Zc=ce=null;break;case\"mousedown\":Lc=!0;break;case\"contextmenu\":case\"mouseup\":case\"dragend\":Lc=!1,Ds(b,a,p);break;case\"selectionchange\":if(xp)break;case\"keydown\":case\"keyup\":Ds(b,a,p)}var _;if(Bf)t:{switch(t){case\"compositionstart\":var z=\"onCompositionStart\";break t;case\"compositionend\":z=\"onCompositionEnd\";break t;case\"compositionupdate\":z=\"onCompositionUpdate\";break t}z=void 0}else ie?ir(t,a)&&(z=\"onCompositionEnd\"):t===\"keydown\"&&a.keyCode===229&&(z=\"onCompositionStart\");z&&(ur&&a.locale!==\"ko\"&&(ie||z!==\"onCompositionStart\"?z===\"onCompositionEnd\"&&ie&&(_=nr()):(la=p,Hf=\"value\"in la?la.value:la.textContent,ie=!0)),E=ei(s,z),0<E.length&&(z=new Ns(z,t,null,a,p),b.push({event:z,listeners:E}),_?z.data=_:(_=cr(a),_!==null&&(z.data=_)))),(_=rp?mp(t,a):pp(t,a))&&(z=ei(s,\"onBeforeInput\"),0<z.length&&(E=new Ns(\"onBeforeInput\",\"beforeinput\",null,a,p),b.push({event:E,listeners:z}),E.data=_)),uv(b,t,s,a,p)}em(b,l)})}function Dn(t,l,a){return{instance:t,listener:l,currentTarget:a}}function ei(t,l){for(var a=l+\"Capture\",e=[];t!==null;){var n=t,u=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||u===null||(n=Nn(t,a),n!=null&&e.unshift(Dn(t,n,u)),n=Nn(t,l),n!=null&&e.push(Dn(t,n,u))),t.tag===3)return e;t=t.return}return[]}function cv(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function pd(t,l,a,e,n){for(var u=l._reactName,i=[];a!==null&&a!==e;){var c=a,f=c.alternate,s=c.stateNode;if(c=c.tag,f!==null&&f===e)break;c!==5&&c!==26&&c!==27||s===null||(f=s,n?(s=Nn(a,u),s!=null&&i.unshift(Dn(a,s,f))):n||(s=Nn(a,u),s!=null&&i.push(Dn(a,s,f)))),a=a.return}i.length!==0&&t.push({event:l,listeners:i})}var fv=/\\r\\n?/g,ov=/\\u0000|\\uFFFD/g;function vd(t){return(typeof t==\"string\"?t:\"\"+t).replace(fv,`\n`).replace(ov,\"\")}function um(t,l){return l=vd(l),vd(t)===l}function L(t,l,a,e,n,u){switch(a){case\"children\":typeof e==\"string\"?l===\"body\"||l===\"textarea\"&&e===\"\"||ze(t,e):(typeof e==\"number\"||typeof e==\"bigint\")&&l!==\"body\"&&ze(t,\"\"+e);break;case\"className\":iu(t,\"class\",e);break;case\"tabIndex\":iu(t,\"tabindex\",e);break;case\"dir\":case\"role\":case\"viewBox\":case\"width\":case\"height\":iu(t,a,e);break;case\"style\":ar(t,e,u);break;case\"data\":if(l!==\"object\"){iu(t,\"data\",e);break}case\"src\":case\"href\":if(e===\"\"&&(l!==\"a\"||a!==\"href\")){t.removeAttribute(a);break}if(e==null||typeof e==\"function\"||typeof e==\"symbol\"||typeof e==\"boolean\"){t.removeAttribute(a);break}e=Nu(\"\"+e),t.setAttribute(a,e);break;case\"action\":case\"formAction\":if(typeof e==\"function\"){t.setAttribute(a,\"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')\");break}else typeof u==\"function\"&&(a===\"formAction\"?(l!==\"input\"&&L(t,l,\"name\",n.name,n,null),L(t,l,\"formEncType\",n.formEncType,n,null),L(t,l,\"formMethod\",n.formMethod,n,null),L(t,l,\"formTarget\",n.formTarget,n,null)):(L(t,l,\"encType\",n.encType,n,null),L(t,l,\"method\",n.method,n,null),L(t,l,\"target\",n.target,n,null)));if(e==null||typeof e==\"symbol\"||typeof e==\"boolean\"){t.removeAttribute(a);break}e=Nu(\"\"+e),t.setAttribute(a,e);break;case\"onClick\":e!=null&&(t.onclick=Hl);break;case\"onScroll\":e!=null&&q(\"scroll\",t);break;case\"onScrollEnd\":e!=null&&q(\"scrollend\",t);break;case\"dangerouslySetInnerHTML\":if(e!=null){if(typeof e!=\"object\"||!(\"__html\"in e))throw Error(N(61));if(a=e.__html,a!=null){if(n.children!=null)throw Error(N(60));t.innerHTML=a}}break;case\"multiple\":t.multiple=e&&typeof e!=\"function\"&&typeof e!=\"symbol\";break;case\"muted\":t.muted=e&&typeof e!=\"function\"&&typeof e!=\"symbol\";break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"defaultValue\":case\"defaultChecked\":case\"innerHTML\":case\"ref\":break;case\"autoFocus\":break;case\"xlinkHref\":if(e==null||typeof e==\"function\"||typeof e==\"boolean\"||typeof e==\"symbol\"){t.removeAttribute(\"xlink:href\");break}a=Nu(\"\"+e),t.setAttributeNS(\"http://www.w3.org/1999/xlink\",\"xlink:href\",a);break;case\"contentEditable\":case\"spellCheck\":case\"draggable\":case\"value\":case\"autoReverse\":case\"externalResourcesRequired\":case\"focusable\":case\"preserveAlpha\":e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"?t.setAttribute(a,\"\"+e):t.removeAttribute(a);break;case\"inert\":case\"allowFullScreen\":case\"async\":case\"autoPlay\":case\"controls\":case\"default\":case\"defer\":case\"disabled\":case\"disablePictureInPicture\":case\"disableRemotePlayback\":case\"formNoValidate\":case\"hidden\":case\"loop\":case\"noModule\":case\"noValidate\":case\"open\":case\"playsInline\":case\"readOnly\":case\"required\":case\"reversed\":case\"scoped\":case\"seamless\":case\"itemScope\":e&&typeof e!=\"function\"&&typeof e!=\"symbol\"?t.setAttribute(a,\"\"):t.removeAttribute(a);break;case\"capture\":case\"download\":e===!0?t.setAttribute(a,\"\"):e!==!1&&e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"?t.setAttribute(a,e):t.removeAttribute(a);break;case\"cols\":case\"rows\":case\"size\":case\"span\":e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"&&!isNaN(e)&&1<=e?t.setAttribute(a,e):t.removeAttribute(a);break;case\"rowSpan\":case\"start\":e==null||typeof e==\"function\"||typeof e==\"symbol\"||isNaN(e)?t.removeAttribute(a):t.setAttribute(a,e);break;case\"popover\":q(\"beforetoggle\",t),q(\"toggle\",t),Su(t,\"popover\",e);break;case\"xlinkActuate\":El(t,\"http://www.w3.org/1999/xlink\",\"xlink:actuate\",e);break;case\"xlinkArcrole\":El(t,\"http://www.w3.org/1999/xlink\",\"xlink:arcrole\",e);break;case\"xlinkRole\":El(t,\"http://www.w3.org/1999/xlink\",\"xlink:role\",e);break;case\"xlinkShow\":El(t,\"http://www.w3.org/1999/xlink\",\"xlink:show\",e);break;case\"xlinkTitle\":El(t,\"http://www.w3.org/1999/xlink\",\"xlink:title\",e);break;case\"xlinkType\":El(t,\"http://www.w3.org/1999/xlink\",\"xlink:type\",e);break;case\"xmlBase\":El(t,\"http://www.w3.org/XML/1998/namespace\",\"xml:base\",e);break;case\"xmlLang\":El(t,\"http://www.w3.org/XML/1998/namespace\",\"xml:lang\",e);break;case\"xmlSpace\":El(t,\"http://www.w3.org/XML/1998/namespace\",\"xml:space\",e);break;case\"is\":Su(t,\"is\",e);break;case\"innerText\":case\"textContent\":break;default:(!(2<a.length)||a[0]!==\"o\"&&a[0]!==\"O\"||a[1]!==\"n\"&&a[1]!==\"N\")&&(a=j1.get(a)||a,Su(t,a,e))}}function vf(t,l,a,e,n,u){switch(a){case\"style\":ar(t,e,u);break;case\"dangerouslySetInnerHTML\":if(e!=null){if(typeof e!=\"object\"||!(\"__html\"in e))throw Error(N(61));if(a=e.__html,a!=null){if(n.children!=null)throw Error(N(60));t.innerHTML=a}}break;case\"children\":typeof e==\"string\"?ze(t,e):(typeof e==\"number\"||typeof e==\"bigint\")&&ze(t,\"\"+e);break;case\"onScroll\":e!=null&&q(\"scroll\",t);break;case\"onScrollEnd\":e!=null&&q(\"scrollend\",t);break;case\"onClick\":e!=null&&(t.onclick=Hl);break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"innerHTML\":case\"ref\":break;case\"innerText\":case\"textContent\":break;default:if(!$d.hasOwnProperty(a))t:{if(a[0]===\"o\"&&a[1]===\"n\"&&(n=a.endsWith(\"Capture\"),l=a.slice(2,n?a.length-7:void 0),u=t[jt]||null,u=u!=null?u[a]:null,typeof u==\"function\"&&t.removeEventListener(l,u,n),typeof e==\"function\")){typeof u!=\"function\"&&u!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(l,e,n);break t}a in t?t[a]=e:e===!0?t.setAttribute(a,\"\"):Su(t,a,e)}}}function At(t,l,a){switch(l){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"img\":q(\"error\",t),q(\"load\",t);var e=!1,n=!1,u;for(u in a)if(a.hasOwnProperty(u)){var i=a[u];if(i!=null)switch(u){case\"src\":e=!0;break;case\"srcSet\":n=!0;break;case\"children\":case\"dangerouslySetInnerHTML\":throw Error(N(137,l));default:L(t,l,u,i,a,null)}}n&&L(t,l,\"srcSet\",a.srcSet,a,null),e&&L(t,l,\"src\",a.src,a,null);return;case\"input\":q(\"invalid\",t);var c=u=i=n=null,f=null,s=null;for(e in a)if(a.hasOwnProperty(e)){var p=a[e];if(p!=null)switch(e){case\"name\":n=p;break;case\"type\":i=p;break;case\"checked\":f=p;break;case\"defaultChecked\":s=p;break;case\"value\":u=p;break;case\"defaultValue\":c=p;break;case\"children\":case\"dangerouslySetInnerHTML\":if(p!=null)throw Error(N(137,l));break;default:L(t,l,e,p,a,null)}}Pd(t,u,c,f,s,i,n,!1);return;case\"select\":q(\"invalid\",t),e=i=u=null;for(n in a)if(a.hasOwnProperty(n)&&(c=a[n],c!=null))switch(n){case\"value\":u=c;break;case\"defaultValue\":i=c;break;case\"multiple\":e=c;default:L(t,l,n,c,a,null)}l=u,a=i,t.multiple=!!e,l!=null?ve(t,!!e,l,!1):a!=null&&ve(t,!!e,a,!0);return;case\"textarea\":q(\"invalid\",t),u=n=e=null;for(i in a)if(a.hasOwnProperty(i)&&(c=a[i],c!=null))switch(i){case\"value\":e=c;break;case\"defaultValue\":n=c;break;case\"children\":u=c;break;case\"dangerouslySetInnerHTML\":if(c!=null)throw Error(N(91));break;default:L(t,l,i,c,a,null)}lr(t,e,n,u);return;case\"option\":for(f in a)a.hasOwnProperty(f)&&(e=a[f],e!=null)&&(f===\"selected\"?t.selected=e&&typeof e!=\"function\"&&typeof e!=\"symbol\":L(t,l,f,e,a,null));return;case\"dialog\":q(\"beforetoggle\",t),q(\"toggle\",t),q(\"cancel\",t),q(\"close\",t);break;case\"iframe\":case\"object\":q(\"load\",t);break;case\"video\":case\"audio\":for(e=0;e<_n.length;e++)q(_n[e],t);break;case\"image\":q(\"error\",t),q(\"load\",t);break;case\"details\":q(\"toggle\",t);break;case\"embed\":case\"source\":case\"link\":q(\"error\",t),q(\"load\",t);case\"area\":case\"base\":case\"br\":case\"col\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"track\":case\"wbr\":case\"menuitem\":for(s in a)if(a.hasOwnProperty(s)&&(e=a[s],e!=null))switch(s){case\"children\":case\"dangerouslySetInnerHTML\":throw Error(N(137,l));default:L(t,l,s,e,a,null)}return;default:if(Cf(l)){for(p in a)a.hasOwnProperty(p)&&(e=a[p],e!==void 0&&vf(t,l,p,e,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(e=a[c],e!=null&&L(t,l,c,e,a,null))}function sv(t,l,a,e){switch(l){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"input\":var n=null,u=null,i=null,c=null,f=null,s=null,p=null;for(g in a){var b=a[g];if(a.hasOwnProperty(g)&&b!=null)switch(g){case\"checked\":break;case\"value\":break;case\"defaultValue\":f=b;default:e.hasOwnProperty(g)||L(t,l,g,null,e,b)}}for(var r in e){var g=e[r];if(b=a[r],e.hasOwnProperty(r)&&(g!=null||b!=null))switch(r){case\"type\":u=g;break;case\"name\":n=g;break;case\"checked\":s=g;break;case\"defaultChecked\":p=g;break;case\"value\":i=g;break;case\"defaultValue\":c=g;break;case\"children\":case\"dangerouslySetInnerHTML\":if(g!=null)throw Error(N(137,l));break;default:g!==b&&L(t,l,r,g,e,b)}}jc(t,i,c,f,s,p,u,n);return;case\"select\":g=i=c=r=null;for(u in a)if(f=a[u],a.hasOwnProperty(u)&&f!=null)switch(u){case\"value\":break;case\"multiple\":g=f;default:e.hasOwnProperty(u)||L(t,l,u,null,e,f)}for(n in e)if(u=e[n],f=a[n],e.hasOwnProperty(n)&&(u!=null||f!=null))switch(n){case\"value\":r=u;break;case\"defaultValue\":c=u;break;case\"multiple\":i=u;default:u!==f&&L(t,l,n,u,e,f)}l=c,a=i,e=g,r!=null?ve(t,!!a,r,!1):!!e!=!!a&&(l!=null?ve(t,!!a,l,!0):ve(t,!!a,a?[]:\"\",!1));return;case\"textarea\":g=r=null;for(c in a)if(n=a[c],a.hasOwnProperty(c)&&n!=null&&!e.hasOwnProperty(c))switch(c){case\"value\":break;case\"children\":break;default:L(t,l,c,null,e,n)}for(i in e)if(n=e[i],u=a[i],e.hasOwnProperty(i)&&(n!=null||u!=null))switch(i){case\"value\":r=n;break;case\"defaultValue\":g=n;break;case\"children\":break;case\"dangerouslySetInnerHTML\":if(n!=null)throw Error(N(91));break;default:n!==u&&L(t,l,i,n,e,u)}tr(t,r,g);return;case\"option\":for(var S in a)r=a[S],a.hasOwnProperty(S)&&r!=null&&!e.hasOwnProperty(S)&&(S===\"selected\"?t.selected=!1:L(t,l,S,null,e,r));for(f in e)r=e[f],g=a[f],e.hasOwnProperty(f)&&r!==g&&(r!=null||g!=null)&&(f===\"selected\"?t.selected=r&&typeof r!=\"function\"&&typeof r!=\"symbol\":L(t,l,f,r,e,g));return;case\"img\":case\"link\":case\"area\":case\"base\":case\"br\":case\"col\":case\"embed\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"source\":case\"track\":case\"wbr\":case\"menuitem\":for(var x in a)r=a[x],a.hasOwnProperty(x)&&r!=null&&!e.hasOwnProperty(x)&&L(t,l,x,null,e,r);for(s in e)if(r=e[s],g=a[s],e.hasOwnProperty(s)&&r!==g&&(r!=null||g!=null))switch(s){case\"children\":case\"dangerouslySetInnerHTML\":if(r!=null)throw Error(N(137,l));break;default:L(t,l,s,r,e,g)}return;default:if(Cf(l)){for(var D in a)r=a[D],a.hasOwnProperty(D)&&r!==void 0&&!e.hasOwnProperty(D)&&vf(t,l,D,void 0,e,r);for(p in e)r=e[p],g=a[p],!e.hasOwnProperty(p)||r===g||r===void 0&&g===void 0||vf(t,l,p,r,e,g);return}}for(var v in a)r=a[v],a.hasOwnProperty(v)&&r!=null&&!e.hasOwnProperty(v)&&L(t,l,v,null,e,r);for(b in e)r=e[b],g=a[b],!e.hasOwnProperty(b)||r===g||r==null&&g==null||L(t,l,b,r,e,g)}function gd(t){switch(t){case\"css\":case\"script\":case\"font\":case\"img\":case\"image\":case\"input\":case\"link\":return!0;default:return!1}}function dv(){if(typeof performance.getEntriesByType==\"function\"){for(var t=0,l=0,a=performance.getEntriesByType(\"resource\"),e=0;e<a.length;e++){var n=a[e],u=n.transferSize,i=n.initiatorType,c=n.duration;if(u&&c&&gd(i)){for(i=0,c=n.responseEnd,e+=1;e<a.length;e++){var f=a[e],s=f.startTime;if(s>c)break;var p=f.transferSize,b=f.initiatorType;p&&gd(b)&&(f=f.responseEnd,i+=p*(f<c?1:(c-s)/(f-s)))}if(--e,l+=8*(u+i)/(n.duration/1e3),t++,10<t)break}}if(0<t)return l/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==\"number\")?t:5}var gf=null,bf=null;function ni(t){return t.nodeType===9?t:t.ownerDocument}function bd(t){switch(t){case\"http://www.w3.org/2000/svg\":return 1;case\"http://www.w3.org/1998/Math/MathML\":return 2;default:return 0}}function im(t,l){if(t===0)switch(l){case\"svg\":return 1;case\"math\":return 2;default:return 0}return t===1&&l===\"foreignObject\"?0:t}function hf(t,l){return t===\"textarea\"||t===\"noscript\"||typeof l.children==\"string\"||typeof l.children==\"number\"||typeof l.children==\"bigint\"||typeof l.dangerouslySetInnerHTML==\"object\"&&l.dangerouslySetInnerHTML!==null&&l.dangerouslySetInnerHTML.__html!=null}var Mc=null;function rv(){var t=window.event;return t&&t.type===\"popstate\"?t===Mc?!1:(Mc=t,!0):(Mc=null,!1)}var cm=typeof setTimeout==\"function\"?setTimeout:void 0,mv=typeof clearTimeout==\"function\"?clearTimeout:void 0,hd=typeof Promise==\"function\"?Promise:void 0,pv=typeof queueMicrotask==\"function\"?queueMicrotask:typeof hd<\"u\"?function(t){return hd.resolve(null).then(t).catch(vv)}:cm;function vv(t){setTimeout(function(){throw t})}function ya(t){return t===\"head\"}function yd(t,l){var a=l,e=0;do{var n=a.nextSibling;if(t.removeChild(a),n&&n.nodeType===8)if(a=n.data,a===\"/$\"||a===\"/&\"){if(e===0){t.removeChild(n),Ce(l);return}e--}else if(a===\"$\"||a===\"$?\"||a===\"$~\"||a===\"$!\"||a===\"&\")e++;else if(a===\"html\")yn(t.ownerDocument.documentElement);else if(a===\"head\"){a=t.ownerDocument.head,yn(a);for(var u=a.firstChild;u;){var i=u.nextSibling,c=u.nodeName;u[Gn]||c===\"SCRIPT\"||c===\"STYLE\"||c===\"LINK\"&&u.rel.toLowerCase()===\"stylesheet\"||a.removeChild(u),u=i}}else a===\"body\"&&yn(t.ownerDocument.body);a=n}while(a);Ce(l)}function Sd(t,l){var a=t;t=0;do{var e=a.nextSibling;if(a.nodeType===1?l?(a._stashedDisplay=a.style.display,a.style.display=\"none\"):(a.style.display=a._stashedDisplay||\"\",a.getAttribute(\"style\")===\"\"&&a.removeAttribute(\"style\")):a.nodeType===3&&(l?(a._stashedText=a.nodeValue,a.nodeValue=\"\"):a.nodeValue=a._stashedText||\"\"),e&&e.nodeType===8)if(a=e.data,a===\"/$\"){if(t===0)break;t--}else a!==\"$\"&&a!==\"$?\"&&a!==\"$~\"&&a!==\"$!\"||t++;a=e}while(a)}function yf(t){var l=t.firstChild;for(l&&l.nodeType===10&&(l=l.nextSibling);l;){var a=l;switch(l=l.nextSibling,a.nodeName){case\"HTML\":case\"HEAD\":case\"BODY\":yf(a),Df(a);continue;case\"SCRIPT\":case\"STYLE\":continue;case\"LINK\":if(a.rel.toLowerCase()===\"stylesheet\")continue}t.removeChild(a)}}function gv(t,l,a,e){for(;t.nodeType===1;){var n=a;if(t.nodeName.toLowerCase()!==l.toLowerCase()){if(!e&&(t.nodeName!==\"INPUT\"||t.type!==\"hidden\"))break}else if(e){if(!t[Gn])switch(l){case\"meta\":if(!t.hasAttribute(\"itemprop\"))break;return t;case\"link\":if(u=t.getAttribute(\"rel\"),u===\"stylesheet\"&&t.hasAttribute(\"data-precedence\"))break;if(u!==n.rel||t.getAttribute(\"href\")!==(n.href==null||n.href===\"\"?null:n.href)||t.getAttribute(\"crossorigin\")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute(\"title\")!==(n.title==null?null:n.title))break;return t;case\"style\":if(t.hasAttribute(\"data-precedence\"))break;return t;case\"script\":if(u=t.getAttribute(\"src\"),(u!==(n.src==null?null:n.src)||t.getAttribute(\"type\")!==(n.type==null?null:n.type)||t.getAttribute(\"crossorigin\")!==(n.crossOrigin==null?null:n.crossOrigin))&&u&&t.hasAttribute(\"async\")&&!t.hasAttribute(\"itemprop\"))break;return t;default:return t}}else if(l===\"input\"&&t.type===\"hidden\"){var u=n.name==null?null:\"\"+n.name;if(n.type===\"hidden\"&&t.getAttribute(\"name\")===u)return t}else return t;if(t=ol(t.nextSibling),t===null)break}return null}function bv(t,l,a){if(l===\"\")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!==\"INPUT\"||t.type!==\"hidden\")&&!a||(t=ol(t.nextSibling),t===null))return null;return t}function fm(t,l){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!==\"INPUT\"||t.type!==\"hidden\")&&!l||(t=ol(t.nextSibling),t===null))return null;return t}function Sf(t){return t.data===\"$?\"||t.data===\"$~\"}function Nf(t){return t.data===\"$!\"||t.data===\"$?\"&&t.ownerDocument.readyState!==\"loading\"}function hv(t,l){var a=t.ownerDocument;if(t.data===\"$~\")t._reactRetry=l;else if(t.data!==\"$?\"||a.readyState!==\"loading\")l();else{var e=function(){l(),a.removeEventListener(\"DOMContentLoaded\",e)};a.addEventListener(\"DOMContentLoaded\",e),t._reactRetry=e}}function ol(t){for(;t!=null;t=t.nextSibling){var l=t.nodeType;if(l===1||l===3)break;if(l===8){if(l=t.data,l===\"$\"||l===\"$!\"||l===\"$?\"||l===\"$~\"||l===\"&\"||l===\"F!\"||l===\"F\")break;if(l===\"/$\"||l===\"/&\")return null}}return t}var xf=null;function Nd(t){t=t.nextSibling;for(var l=0;t;){if(t.nodeType===8){var a=t.data;if(a===\"/$\"||a===\"/&\"){if(l===0)return ol(t.nextSibling);l--}else a!==\"$\"&&a!==\"$!\"&&a!==\"$?\"&&a!==\"$~\"&&a!==\"&\"||l++}t=t.nextSibling}return null}function xd(t){t=t.previousSibling;for(var l=0;t;){if(t.nodeType===8){var a=t.data;if(a===\"$\"||a===\"$!\"||a===\"$?\"||a===\"$~\"||a===\"&\"){if(l===0)return t;l--}else a!==\"/$\"&&a!==\"/&\"||l++}t=t.previousSibling}return null}function om(t,l,a){switch(l=ni(a),t){case\"html\":if(t=l.documentElement,!t)throw Error(N(452));return t;case\"head\":if(t=l.head,!t)throw Error(N(453));return t;case\"body\":if(t=l.body,!t)throw Error(N(454));return t;default:throw Error(N(451))}}function yn(t){for(var l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Df(t)}var sl=new Map,zd=new Set;function ui(t){return typeof t.getRootNode==\"function\"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Zl=w.d;w.d={f:yv,r:Sv,D:Nv,C:xv,L:zv,m:Tv,X:Av,S:Ev,M:Mv};function yv(){var t=Zl.f(),l=xi();return t||l}function Sv(t){var l=He(t);l!==null&&l.tag===5&&l.type===\"form\"?a0(l):Zl.r(t)}var Ye=typeof document>\"u\"?null:document;function sm(t,l,a){var e=Ye;if(e&&typeof l==\"string\"&&l){var n=ul(l);n='link[rel=\"'+t+'\"][href=\"'+n+'\"]',typeof a==\"string\"&&(n+='[crossorigin=\"'+a+'\"]'),zd.has(n)||(zd.add(n),t={rel:t,crossOrigin:a,href:l},e.querySelector(n)===null&&(l=e.createElement(\"link\"),At(l,\"link\",t),bt(l),e.head.appendChild(l)))}}function Nv(t){Zl.D(t),sm(\"dns-prefetch\",t,null)}function xv(t,l){Zl.C(t,l),sm(\"preconnect\",t,l)}function zv(t,l,a){Zl.L(t,l,a);var e=Ye;if(e&&t&&l){var n='link[rel=\"preload\"][as=\"'+ul(l)+'\"]';l===\"image\"&&a&&a.imageSrcSet?(n+='[imagesrcset=\"'+ul(a.imageSrcSet)+'\"]',typeof a.imageSizes==\"string\"&&(n+='[imagesizes=\"'+ul(a.imageSizes)+'\"]')):n+='[href=\"'+ul(t)+'\"]';var u=n;switch(l){case\"style\":u=De(t);break;case\"script\":u=Ge(t)}sl.has(u)||(t=tt({rel:\"preload\",href:l===\"image\"&&a&&a.imageSrcSet?void 0:t,as:l},a),sl.set(u,t),e.querySelector(n)!==null||l===\"style\"&&e.querySelector(Ln(u))||l===\"script\"&&e.querySelector(Vn(u))||(l=e.createElement(\"link\"),At(l,\"link\",t),bt(l),e.head.appendChild(l)))}}function Tv(t,l){Zl.m(t,l);var a=Ye;if(a&&t){var e=l&&typeof l.as==\"string\"?l.as:\"script\",n='link[rel=\"modulepreload\"][as=\"'+ul(e)+'\"][href=\"'+ul(t)+'\"]',u=n;switch(e){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":u=Ge(t)}if(!sl.has(u)&&(t=tt({rel:\"modulepreload\",href:t},l),sl.set(u,t),a.querySelector(n)===null)){switch(e){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":if(a.querySelector(Vn(u)))return}e=a.createElement(\"link\"),At(e,\"link\",t),bt(e),a.head.appendChild(e)}}}function Ev(t,l,a){Zl.S(t,l,a);var e=Ye;if(e&&t){var n=pe(e).hoistableStyles,u=De(t);l=l||\"default\";var i=n.get(u);if(!i){var c={loading:0,preload:null};if(i=e.querySelector(Ln(u)))c.loading=5;else{t=tt({rel:\"stylesheet\",href:t,\"data-precedence\":l},a),(a=sl.get(u))&&go(t,a);var f=i=e.createElement(\"link\");bt(f),At(f,\"link\",t),f._p=new Promise(function(s,p){f.onload=s,f.onerror=p}),f.addEventListener(\"load\",function(){c.loading|=1}),f.addEventListener(\"error\",function(){c.loading|=2}),c.loading|=4,Cu(i,l,e)}i={type:\"stylesheet\",instance:i,count:1,state:c},n.set(u,i)}}}function Av(t,l){Zl.X(t,l);var a=Ye;if(a&&t){var e=pe(a).hoistableScripts,n=Ge(t),u=e.get(n);u||(u=a.querySelector(Vn(n)),u||(t=tt({src:t,async:!0},l),(l=sl.get(n))&&bo(t,l),u=a.createElement(\"script\"),bt(u),At(u,\"link\",t),a.head.appendChild(u)),u={type:\"script\",instance:u,count:1,state:null},e.set(n,u))}}function Mv(t,l){Zl.M(t,l);var a=Ye;if(a&&t){var e=pe(a).hoistableScripts,n=Ge(t),u=e.get(n);u||(u=a.querySelector(Vn(n)),u||(t=tt({src:t,async:!0,type:\"module\"},l),(l=sl.get(n))&&bo(t,l),u=a.createElement(\"script\"),bt(u),At(u,\"link\",t),a.head.appendChild(u)),u={type:\"script\",instance:u,count:1,state:null},e.set(n,u))}}function Td(t,l,a,e){var n=(n=ua.current)?ui(n):null;if(!n)throw Error(N(446));switch(t){case\"meta\":case\"title\":return null;case\"style\":return typeof a.precedence==\"string\"&&typeof a.href==\"string\"?(l=De(a.href),a=pe(n).hoistableStyles,e=a.get(l),e||(e={type:\"style\",instance:null,count:0,state:null},a.set(l,e)),e):{type:\"void\",instance:null,count:0,state:null};case\"link\":if(a.rel===\"stylesheet\"&&typeof a.href==\"string\"&&typeof a.precedence==\"string\"){t=De(a.href);var u=pe(n).hoistableStyles,i=u.get(t);if(i||(n=n.ownerDocument||n,i={type:\"stylesheet\",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,i),(u=n.querySelector(Ln(t)))&&!u._p&&(i.instance=u,i.state.loading=5),sl.has(t)||(a={rel:\"preload\",as:\"style\",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},sl.set(t,a),u||Ov(n,t,a,i.state))),l&&e===null)throw Error(N(528,\"\"));return i}if(l&&e!==null)throw Error(N(529,\"\"));return null;case\"script\":return l=a.async,a=a.src,typeof a==\"string\"&&l&&typeof l!=\"function\"&&typeof l!=\"symbol\"?(l=Ge(a),a=pe(n).hoistableScripts,e=a.get(l),e||(e={type:\"script\",instance:null,count:0,state:null},a.set(l,e)),e):{type:\"void\",instance:null,count:0,state:null};default:throw Error(N(444,t))}}function De(t){return'href=\"'+ul(t)+'\"'}function Ln(t){return'link[rel=\"stylesheet\"]['+t+\"]\"}function dm(t){return tt({},t,{\"data-precedence\":t.precedence,precedence:null})}function Ov(t,l,a,e){t.querySelector('link[rel=\"preload\"][as=\"style\"]['+l+\"]\")?e.loading=1:(l=t.createElement(\"link\"),e.preload=l,l.addEventListener(\"load\",function(){return e.loading|=1}),l.addEventListener(\"error\",function(){return e.loading|=2}),At(l,\"link\",a),bt(l),t.head.appendChild(l))}function Ge(t){return'[src=\"'+ul(t)+'\"]'}function Vn(t){return\"script[async]\"+t}function Ed(t,l,a){if(l.count++,l.instance===null)switch(l.type){case\"style\":var e=t.querySelector('style[data-href~=\"'+ul(a.href)+'\"]');if(e)return l.instance=e,bt(e),e;var n=tt({},a,{\"data-href\":a.href,\"data-precedence\":a.precedence,href:null,precedence:null});return e=(t.ownerDocument||t).createElement(\"style\"),bt(e),At(e,\"style\",n),Cu(e,a.precedence,t),l.instance=e;case\"stylesheet\":n=De(a.href);var u=t.querySelector(Ln(n));if(u)return l.state.loading|=4,l.instance=u,bt(u),u;e=dm(a),(n=sl.get(n))&&go(e,n),u=(t.ownerDocument||t).createElement(\"link\"),bt(u);var i=u;return i._p=new Promise(function(c,f){i.onload=c,i.onerror=f}),At(u,\"link\",e),l.state.loading|=4,Cu(u,a.precedence,t),l.instance=u;case\"script\":return u=Ge(a.src),(n=t.querySelector(Vn(u)))?(l.instance=n,bt(n),n):(e=a,(n=sl.get(u))&&(e=tt({},a),bo(e,n)),t=t.ownerDocument||t,n=t.createElement(\"script\"),bt(n),At(n,\"link\",e),t.head.appendChild(n),l.instance=n);case\"void\":return null;default:throw Error(N(443,l.type))}else l.type===\"stylesheet\"&&(l.state.loading&4)===0&&(e=l.instance,l.state.loading|=4,Cu(e,a.precedence,t));return l.instance}function Cu(t,l,a){for(var e=a.querySelectorAll('link[rel=\"stylesheet\"][data-precedence],style[data-precedence]'),n=e.length?e[e.length-1]:null,u=n,i=0;i<e.length;i++){var c=e[i];if(c.dataset.precedence===l)u=c;else if(u!==n)break}u?u.parentNode.insertBefore(t,u.nextSibling):(l=a.nodeType===9?a.head:a,l.insertBefore(t,l.firstChild))}function go(t,l){t.crossOrigin==null&&(t.crossOrigin=l.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=l.referrerPolicy),t.title==null&&(t.title=l.title)}function bo(t,l){t.crossOrigin==null&&(t.crossOrigin=l.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=l.referrerPolicy),t.integrity==null&&(t.integrity=l.integrity)}var Uu=null;function Ad(t,l,a){if(Uu===null){var e=new Map,n=Uu=new Map;n.set(a,e)}else n=Uu,e=n.get(a),e||(e=new Map,n.set(a,e));if(e.has(t))return e;for(e.set(t,null),a=a.getElementsByTagName(t),n=0;n<a.length;n++){var u=a[n];if(!(u[Gn]||u[zt]||t===\"link\"&&u.getAttribute(\"rel\")===\"stylesheet\")&&u.namespaceURI!==\"http://www.w3.org/2000/svg\"){var i=u.getAttribute(l)||\"\";i=t+i;var c=e.get(i);c?c.push(u):e.set(i,[u])}}return e}function Md(t,l,a){t=t.ownerDocument||t,t.head.insertBefore(a,l===\"title\"?t.querySelector(\"head > title\"):null)}function _v(t,l,a){if(a===1||l.itemProp!=null)return!1;switch(t){case\"meta\":case\"title\":return!0;case\"style\":if(typeof l.precedence!=\"string\"||typeof l.href!=\"string\"||l.href===\"\")break;return!0;case\"link\":if(typeof l.rel!=\"string\"||typeof l.href!=\"string\"||l.href===\"\"||l.onLoad||l.onError)break;return l.rel===\"stylesheet\"?(t=l.disabled,typeof l.precedence==\"string\"&&t==null):!0;case\"script\":if(l.async&&typeof l.async!=\"function\"&&typeof l.async!=\"symbol\"&&!l.onLoad&&!l.onError&&l.src&&typeof l.src==\"string\")return!0}return!1}function rm(t){return!(t.type===\"stylesheet\"&&(t.state.loading&3)===0)}function Dv(t,l,a,e){if(a.type===\"stylesheet\"&&(typeof e.media!=\"string\"||matchMedia(e.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=De(e.href),u=l.querySelector(Ln(n));if(u){l=u._p,l!==null&&typeof l==\"object\"&&typeof l.then==\"function\"&&(t.count++,t=ii.bind(t),l.then(t,t)),a.state.loading|=4,a.instance=u,bt(u);return}u=l.ownerDocument||l,e=dm(e),(n=sl.get(n))&&go(e,n),u=u.createElement(\"link\"),bt(u);var i=u;i._p=new Promise(function(c,f){i.onload=c,i.onerror=f}),At(u,\"link\",e),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,l),(l=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ii.bind(t),l.addEventListener(\"load\",a),l.addEventListener(\"error\",a))}}var Oc=0;function Cv(t,l){return t.stylesheets&&t.count===0&&Hu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var e=setTimeout(function(){if(t.stylesheets&&Hu(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+l);0<t.imgBytes&&Oc===0&&(Oc=62500*dv());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Hu(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Oc?50:800)+l);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(e),clearTimeout(n)}}:null}function ii(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Hu(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var ci=null;function Hu(t,l){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ci=new Map,l.forEach(Uv,t),ci=null,ii.call(t))}function Uv(t,l){if(!(l.state.loading&4)){var a=ci.get(t);if(a)var e=a.get(null);else{a=new Map,ci.set(t,a);for(var n=t.querySelectorAll(\"link[data-precedence],style[data-precedence]\"),u=0;u<n.length;u++){var i=n[u];(i.nodeName===\"LINK\"||i.getAttribute(\"media\")!==\"not all\")&&(a.set(i.dataset.precedence,i),e=i)}e&&a.set(null,e)}n=l.instance,i=n.getAttribute(\"data-precedence\"),u=a.get(i)||e,u===e&&a.set(null,n),a.set(i,n),this.count++,e=ii.bind(this),n.addEventListener(\"load\",e),n.addEventListener(\"error\",e),u?u.parentNode.insertBefore(n,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),l.state.loading|=4}}var Cn={$$typeof:Ul,Provider:null,Consumer:null,_currentValue:_a,_currentValue2:_a,_threadCount:0};function Hv(t,l,a,e,n,u,i,c,f){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=tc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=tc(0),this.hiddenUpdates=tc(null),this.identifierPrefix=e,this.onUncaughtError=n,this.onCaughtError=u,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.incompleteTransitions=new Map}function mm(t,l,a,e,n,u,i,c,f,s,p,b){return t=new Hv(t,l,a,i,f,s,p,b,c),l=1,u===!0&&(l|=24),u=Lt(3,null,null,l),t.current=u,u.stateNode=t,l=Qf(),l.refCount++,t.pooledCache=l,l.refCount++,u.memoizedState={element:e,isDehydrated:a,cache:l},Vf(u),t}function pm(t){return t?(t=se,t):se}function vm(t,l,a,e,n,u){n=pm(n),e.context===null?e.context=n:e.pendingContext=n,e=ca(l),e.payload={element:a},u=u===void 0?null:u,u!==null&&(e.callback=u),a=fa(t,e,l),a!==null&&(Gt(a,t,l),dn(a,t,l))}function Od(t,l){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<l?a:l}}function ho(t,l){Od(t,l),(t=t.alternate)&&Od(t,l)}function gm(t){if(t.tag===13||t.tag===31){var l=Qa(t,67108864);l!==null&&Gt(l,t,67108864),ho(t,67108864)}}function _d(t){if(t.tag===13||t.tag===31){var l=Wt();l=Of(l);var a=Qa(t,l);a!==null&&Gt(a,t,l),ho(t,l)}}var fi=!0;function Rv(t,l,a,e){var n=O.T;O.T=null;var u=w.p;try{w.p=2,yo(t,l,a,e)}finally{w.p=u,O.T=n}}function Bv(t,l,a,e){var n=O.T;O.T=null;var u=w.p;try{w.p=8,yo(t,l,a,e)}finally{w.p=u,O.T=n}}function yo(t,l,a,e){if(fi){var n=zf(e);if(n===null)Ac(t,l,e,oi,a),Dd(t,e);else if(Yv(n,t,l,a,e))e.stopPropagation();else if(Dd(t,e),l&4&&-1<qv.indexOf(t)){for(;n!==null;){var u=He(n);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var i=Aa(u.pendingLanes);if(i!==0){var c=u;for(c.pendingLanes|=2,c.entangledLanes|=2;i;){var f=1<<31-Jt(i);c.entanglements[1]|=f,i&=~f}zl(u),(X&6)===0&&(Iu=kt()+500,Zn(0,!1))}}break;case 31:case 13:c=Qa(u,2),c!==null&&Gt(c,u,2),xi(),ho(u,2)}if(u=zf(e),u===null&&Ac(t,l,e,oi,a),u===n)break;n=u}n!==null&&e.stopPropagation()}else Ac(t,l,e,null,a)}}function zf(t){return t=Uf(t),So(t)}var oi=null;function So(t){if(oi=null,t=ne(t),t!==null){var l=Rn(t);if(l===null)t=null;else{var a=l.tag;if(a===13){if(t=qd(l),t!==null)return t;t=null}else if(a===31){if(t=Yd(l),t!==null)return t;t=null}else if(a===3){if(l.stateNode.current.memoizedState.isDehydrated)return l.tag===3?l.stateNode.containerInfo:null;t=null}else l!==t&&(t=null)}}return oi=t,null}function bm(t){switch(t){case\"beforetoggle\":case\"cancel\":case\"click\":case\"close\":case\"contextmenu\":case\"copy\":case\"cut\":case\"auxclick\":case\"dblclick\":case\"dragend\":case\"dragstart\":case\"drop\":case\"focusin\":case\"focusout\":case\"input\":case\"invalid\":case\"keydown\":case\"keypress\":case\"keyup\":case\"mousedown\":case\"mouseup\":case\"paste\":case\"pause\":case\"play\":case\"pointercancel\":case\"pointerdown\":case\"pointerup\":case\"ratechange\":case\"reset\":case\"resize\":case\"seeked\":case\"submit\":case\"toggle\":case\"touchcancel\":case\"touchend\":case\"touchstart\":case\"volumechange\":case\"change\":case\"selectionchange\":case\"textInput\":case\"compositionstart\":case\"compositionend\":case\"compositionupdate\":case\"beforeblur\":case\"afterblur\":case\"beforeinput\":case\"blur\":case\"fullscreenchange\":case\"focus\":case\"hashchange\":case\"popstate\":case\"select\":case\"selectstart\":return 2;case\"drag\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"mousemove\":case\"mouseout\":case\"mouseover\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"scroll\":case\"touchmove\":case\"wheel\":case\"mouseenter\":case\"mouseleave\":case\"pointerenter\":case\"pointerleave\":return 8;case\"message\":switch(z1()){case wd:return 2;case Qd:return 8;case Gu:case T1:return 32;case Zd:return 268435456;default:return 32}default:return 32}}var Tf=!1,da=null,ra=null,ma=null,Un=new Map,Hn=new Map,Pl=[],qv=\"mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset\".split(\" \");function Dd(t,l){switch(t){case\"focusin\":case\"focusout\":da=null;break;case\"dragenter\":case\"dragleave\":ra=null;break;case\"mouseover\":case\"mouseout\":ma=null;break;case\"pointerover\":case\"pointerout\":Un.delete(l.pointerId);break;case\"gotpointercapture\":case\"lostpointercapture\":Hn.delete(l.pointerId)}}function Pe(t,l,a,e,n,u){return t===null||t.nativeEvent!==u?(t={blockedOn:l,domEventName:a,eventSystemFlags:e,nativeEvent:u,targetContainers:[n]},l!==null&&(l=He(l),l!==null&&gm(l)),t):(t.eventSystemFlags|=e,l=t.targetContainers,n!==null&&l.indexOf(n)===-1&&l.push(n),t)}function Yv(t,l,a,e,n){switch(l){case\"focusin\":return da=Pe(da,t,l,a,e,n),!0;case\"dragenter\":return ra=Pe(ra,t,l,a,e,n),!0;case\"mouseover\":return ma=Pe(ma,t,l,a,e,n),!0;case\"pointerover\":var u=n.pointerId;return Un.set(u,Pe(Un.get(u)||null,t,l,a,e,n)),!0;case\"gotpointercapture\":return u=n.pointerId,Hn.set(u,Pe(Hn.get(u)||null,t,l,a,e,n)),!0}return!1}function hm(t){var l=ne(t.target);if(l!==null){var a=Rn(l);if(a!==null){if(l=a.tag,l===13){if(l=qd(a),l!==null){t.blockedOn=l,ms(t.priority,function(){_d(a)});return}}else if(l===31){if(l=Yd(a),l!==null){t.blockedOn=l,ms(t.priority,function(){_d(a)});return}}else if(l===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ru(t){if(t.blockedOn!==null)return!1;for(var l=t.targetContainers;0<l.length;){var a=zf(t.nativeEvent);if(a===null){a=t.nativeEvent;var e=new a.constructor(a.type,a);wc=e,a.target.dispatchEvent(e),wc=null}else return l=He(a),l!==null&&gm(l),t.blockedOn=a,!1;l.shift()}return!0}function Cd(t,l,a){Ru(t)&&a.delete(l)}function Gv(){Tf=!1,da!==null&&Ru(da)&&(da=null),ra!==null&&Ru(ra)&&(ra=null),ma!==null&&Ru(ma)&&(ma=null),Un.forEach(Cd),Hn.forEach(Cd)}function hu(t,l){t.blockedOn===l&&(t.blockedOn=null,Tf||(Tf=!0,vt.unstable_scheduleCallback(vt.unstable_NormalPriority,Gv)))}var yu=null;function Ud(t){yu!==t&&(yu=t,vt.unstable_scheduleCallback(vt.unstable_NormalPriority,function(){yu===t&&(yu=null);for(var l=0;l<t.length;l+=3){var a=t[l],e=t[l+1],n=t[l+2];if(typeof e!=\"function\"){if(So(e||a)===null)continue;break}var u=He(a);u!==null&&(t.splice(l,3),l-=3,ef(u,{pending:!0,data:n,method:a.method,action:e},e,n))}}))}function Ce(t){function l(f){return hu(f,t)}da!==null&&hu(da,t),ra!==null&&hu(ra,t),ma!==null&&hu(ma,t),Un.forEach(l),Hn.forEach(l);for(var a=0;a<Pl.length;a++){var e=Pl[a];e.blockedOn===t&&(e.blockedOn=null)}for(;0<Pl.length&&(a=Pl[0],a.blockedOn===null);)hm(a),a.blockedOn===null&&Pl.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(e=0;e<a.length;e+=3){var n=a[e],u=a[e+1],i=n[jt]||null;if(typeof u==\"function\")i||Ud(a);else if(i){var c=null;if(u&&u.hasAttribute(\"formAction\")){if(n=u,i=u[jt]||null)c=i.formAction;else if(So(n)!==null)continue}else c=i.action;typeof c==\"function\"?a[e+1]=c:(a.splice(e,3),e-=3),Ud(a)}}}function ym(){function t(u){u.canIntercept&&u.info===\"react-transition\"&&u.intercept({handler:function(){return new Promise(function(i){return n=i})},focusReset:\"manual\",scroll:\"manual\"})}function l(){n!==null&&(n(),n=null),e||setTimeout(a,20)}function a(){if(!e&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:\"react-transition\",history:\"replace\"})}}if(typeof navigation==\"object\"){var e=!1,n=null;return navigation.addEventListener(\"navigate\",t),navigation.addEventListener(\"navigatesuccess\",l),navigation.addEventListener(\"navigateerror\",l),setTimeout(a,100),function(){e=!0,navigation.removeEventListener(\"navigate\",t),navigation.removeEventListener(\"navigatesuccess\",l),navigation.removeEventListener(\"navigateerror\",l),n!==null&&(n(),n=null)}}}function No(t){this._internalRoot=t}Ei.prototype.render=No.prototype.render=function(t){var l=this._internalRoot;if(l===null)throw Error(N(409));var a=l.current,e=Wt();vm(a,e,t,l,null,null)};Ei.prototype.unmount=No.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var l=t.containerInfo;vm(t.current,2,null,t,null,null),xi(),l[Ue]=null}};function Ei(t){this._internalRoot=t}Ei.prototype.unstable_scheduleHydration=function(t){if(t){var l=Jd();t={blockedOn:null,target:t,priority:l};for(var a=0;a<Pl.length&&l!==0&&l<Pl[a].priority;a++);Pl.splice(a,0,t),a===0&&hm(t)}};var Hd=Rd.version;if(Hd!==\"19.2.8\")throw Error(N(527,Hd,\"19.2.8\"));w.findDOMNode=function(t){var l=t._reactInternals;if(l===void 0)throw typeof t.render==\"function\"?Error(N(188)):(t=Object.keys(t).join(\",\"),Error(N(268,t)));return t=g1(l),t=t!==null?Gd(t):null,t=t===null?null:t.stateNode,t};var jv={bundleType:0,version:\"19.2.8\",rendererPackageName:\"react-dom\",currentDispatcherRef:O,reconcilerVersion:\"19.2.8\"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<\"u\"&&(tn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!tn.isDisabled&&tn.supportsFiber))try{Bn=tn.inject(jv),Kt=tn}catch{}var tn;Ai.createRoot=function(t,l){if(!Bd(t))throw Error(N(299));var a=!1,e=\"\",n=s0,u=d0,i=r0;return l!=null&&(l.unstable_strictMode===!0&&(a=!0),l.identifierPrefix!==void 0&&(e=l.identifierPrefix),l.onUncaughtError!==void 0&&(n=l.onUncaughtError),l.onCaughtError!==void 0&&(u=l.onCaughtError),l.onRecoverableError!==void 0&&(i=l.onRecoverableError)),l=mm(t,1,!1,null,null,a,e,null,n,u,i,ym),t[Ue]=l.current,vo(t),new No(l)};Ai.hydrateRoot=function(t,l,a){if(!Bd(t))throw Error(N(299));var e=!1,n=\"\",u=s0,i=d0,c=r0,f=null;return a!=null&&(a.unstable_strictMode===!0&&(e=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(i=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(f=a.formState)),l=mm(t,1,!0,l,a??null,e,n,f,u,i,c,ym),l.context=pm(null),a=l.current,e=Wt(),e=Of(e),n=ca(e),n.callback=null,fa(a,n,e),a=e,l.current.lanes=a,Yn(l,a),zl(l),t[Ue]=l.current,vo(t),new Ei(l)};Ai.version=\"19.2.8\"});var zm=gl((Ag,xm)=>{\"use strict\";function Nm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Nm)}catch(t){console.error(t)}}Nm(),xm.exports=Sm()});var Mm=gl(Oi=>{\"use strict\";var Xv=Symbol.for(\"react.transitional.element\"),wv=Symbol.for(\"react.fragment\");function Am(t,l,a){var e=null;if(a!==void 0&&(e=\"\"+a),l.key!==void 0&&(e=\"\"+l.key),\"key\"in l){a={};for(var n in l)n!==\"key\"&&(a[n]=l[n])}else a=l;return l=a.ref,{$$typeof:Xv,type:t,key:e,ref:l!==void 0?l:null,props:a}}Oi.Fragment=wv;Oi.jsx=Am;Oi.jsxs=Am});var Ut=gl((Hg,Om)=>{\"use strict\";Om.exports=Mm()});var qm=mt(zm(),1);var Ui=mt(za(),1);var La={get(t){try{return localStorage.getItem(t)}catch{return null}},set(t,l){try{localStorage.setItem(t,l)}catch{}}},kn=()=>{let t=La.get(\"gp.id\");t||(t=crypto.randomUUID(),La.set(\"gp.id\",t));let l=La.get(\"gp.secret\");return l||(l=crypto.randomUUID()+crypto.randomUUID(),La.set(\"gp.secret\",l)),{id:t,secret:l,name:La.get(\"gp.name\")||\"\"}},Tm=t=>La.set(\"gp.id\",t),Kn=t=>La.set(\"gp.name\",t);function Mi(t,l,a){let e=location.protocol===\"https:\"?\"wss\":\"ws\",n=new WebSocket(`${e}://${location.host}/ws`),u=new Promise(i=>{n.onopen=()=>n.send(JSON.stringify({t:\"hello\",id:t.id,name:t.name,secret:t.secret})),n.onmessage=c=>{let f=JSON.parse(c.data);f.t===\"hello-ok\"?i(f):l(f)}});return n.onclose=()=>a&&a(),{ready:u,send:i=>n.readyState===1&&n.send(JSON.stringify(i)),close:()=>n.close()}}var Em=()=>{for(let t of[\"gp.id\",\"gp.secret\",\"gp.name\"])try{localStorage.removeItem(t)}catch{}};async function yt(t,l,a){let e=await fetch(t,{method:a?\"POST\":\"GET\",headers:{\"content-type\":\"application/json\",\"x-id\":l.id,\"x-secret\":l.secret,\"x-name\":encodeURIComponent(l.name||\"\")},body:a?JSON.stringify(a):void 0});if(!e.ok)throw new Error(String(e.status));return e.json()}var Ht=mt(za(),1);var R=mt(Ut(),1),Qv=[\"https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js\",\"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js\"],Zv=t=>new Promise((l,a)=>{if(document.querySelector(`script[src=\"${t}\"]`))return l();let e=document.createElement(\"script\");e.src=t,e.onload=l,e.onerror=()=>a(new Error(\"sdk\")),document.head.appendChild(e)}),Lv={\"auth/popup-closed-by-user\":\"\\u0623\\u063A\\u0644\\u0642\\u062A \\u0646\\u0627\\u0641\\u0630\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0642\\u0628\\u0644 \\u0627\\u0644\\u0625\\u0643\\u0645\\u0627\\u0644.\",\"auth/invalid-phone-number\":\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D. \\u0627\\u0643\\u062A\\u0628\\u0647 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\\u060C \\u0645\\u062B\\u0644 +9665xxxxxxxx.\",\"auth/invalid-verification-code\":\"\\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D.\",\"auth/code-expired\":\"\\u0627\\u0646\\u062A\\u0647\\u062A \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0627\\u0644\\u0631\\u0645\\u0632. \\u0627\\u0637\\u0644\\u0628 \\u0631\\u0645\\u0632\\u064B\\u0627 \\u062C\\u062F\\u064A\\u062F\\u064B\\u0627.\",\"auth/too-many-requests\":\"\\u0645\\u062D\\u0627\\u0648\\u0644\\u0627\\u062A \\u0643\\u062B\\u064A\\u0631\\u0629. \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627 \\u062B\\u0645 \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\",\"auth/account-exists-with-different-credential\":\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628 \\u0645\\u0633\\u062C\\u0644 \\u0628\\u0637\\u0631\\u064A\\u0642\\u0629 \\u062F\\u062E\\u0648\\u0644 \\u0623\\u062E\\u0631\\u0649. \\u0627\\u0633\\u062A\\u062E\\u062F\\u0645 \\u0627\\u0644\\u0637\\u0631\\u064A\\u0642\\u0629 \\u0627\\u0644\\u0623\\u0648\\u0644\\u0649.\"};function xo({onDone:t}){let[l,a]=(0,Ht.useState)(void 0),[e,n]=(0,Ht.useState)(null),[u,i]=(0,Ht.useState)(\"pick\"),[c,f]=(0,Ht.useState)(\"+966\"),[s,p]=(0,Ht.useState)(\"\"),[b,r]=(0,Ht.useState)(\"\"),[g,S]=(0,Ht.useState)(\"\"),[x,D]=(0,Ht.useState)(!1),v=(0,Ht.useRef)(null),d=(0,Ht.useRef)(null),h=(0,Ht.useRef)(null);(0,Ht.useEffect)(()=>{fetch(\"/api/config\").then(z=>z.json()).then(async z=>{if(a(z.firebase),!!z.firebase)try{for(let rt of Qv)await Zv(rt);let M=window.firebase;M.apps.length||M.initializeApp(z.firebase),M.auth().languageCode=\"ar\",n(M)}catch{S(\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u062D\\u0645\\u064A\\u0644 \\u062E\\u062F\\u0645\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644 \\u0648\\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}}).catch(()=>a(null))},[]);let y=async(z,M)=>{let rt=kn(),Mt=await fetch(\"/api/login\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify({idToken:z,secret:rt.secret,name:M})});if(!Mt.ok)throw new Error(\"login\");let wt=await Mt.json();if(wt.needName){d.current=z,i(\"name\");return}Tm(wt.id),Kn(wt.name),t({...rt,id:wt.id,name:wt.name})},A=async z=>{S(\"\"),D(!0);try{await z()}catch(M){S(Lv[M.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}finally{D(!1)}},U=z=>A(async()=>{let M=await e.auth().signInWithPopup(z());await y(await M.user.getIdToken())}),E=()=>A(async()=>{h.current||=new e.auth.RecaptchaVerifier(\"recaptcha\",{size:\"invisible\"}),v.current=await e.auth().signInWithPhoneNumber(c.trim(),h.current),i(\"code\")}),_=()=>A(async()=>{let z=await v.current.confirm(s.trim());await y(await z.user.getIdToken())});return l===void 0?(0,R.jsx)(\"main\",{className:\"app\",children:(0,R.jsx)(\"div\",{className:\"skeleton\"})}):l===null?(0,R.jsxs)(\"main\",{className:\"app\",children:[(0,R.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,R.jsxs)(\"form\",{className:\"card\",style:{display:\"grid\",gap:12},onSubmit:z=>{z.preventDefault();let M=b.trim();M&&(Kn(M),t({...kn(),name:M}))},children:[(0,R.jsx)(\"p\",{className:\"muted\",children:\"\\u0648\\u0636\\u0639 \\u0627\\u0644\\u062A\\u0637\\u0648\\u064A\\u0631: \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0627\\u0644\\u062D\\u0642\\u064A\\u0642\\u064A \\u063A\\u064A\\u0631 \\u0645\\u0641\\u0639\\u0651\\u0644 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062E\\u0627\\u062F\\u0645.\"}),(0,R.jsx)(\"label\",{htmlFor:\"n\",children:\"\\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643\"}),(0,R.jsx)(\"input\",{id:\"n\",value:b,maxLength:20,onChange:z=>r(z.target.value),autoFocus:!0}),(0,R.jsx)(\"button\",{className:\"btn primary\",disabled:!b.trim(),children:\"\\u0627\\u0628\\u062F\\u0623\"})]})]}):(0,R.jsxs)(\"main\",{className:\"app\",children:[(0,R.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,R.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12},children:[u===\"pick\"&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(\"h2\",{children:\"\\u0633\\u062C\\u0651\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644\"}),(0,R.jsx)(\"button\",{className:\"btn\",disabled:!e||x,onClick:()=>U(()=>new e.auth.GoogleAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0642\\u0648\\u0642\\u0644\"}),(0,R.jsx)(\"button\",{className:\"btn\",disabled:!e||x,onClick:()=>U(()=>new e.auth.OAuthProvider(\"apple.com\")),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0623\\u0628\\u0644\"}),(0,R.jsx)(\"button\",{className:\"btn\",disabled:!e||x,onClick:()=>U(()=>new e.auth.FacebookAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0641\\u064A\\u0633\\u0628\\u0648\\u0643\"}),(0,R.jsx)(\"button\",{className:\"btn primary\",disabled:!e||x,onClick:()=>i(\"phone\"),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644\"})]}),u===\"phone\"&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(\"label\",{htmlFor:\"ph\",children:\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\"}),(0,R.jsx)(\"input\",{id:\"ph\",type:\"tel\",inputMode:\"tel\",dir:\"ltr\",value:c,onChange:z=>f(z.target.value),autoFocus:!0}),(0,R.jsx)(\"button\",{className:\"btn primary\",disabled:x||c.trim().length<8,onClick:E,children:\"\\u0623\\u0631\\u0633\\u0644 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642\"}),(0,R.jsx)(\"button\",{className:\"btn\",onClick:()=>i(\"pick\"),children:\"\\u0631\\u062C\\u0648\\u0639\"})]}),u===\"code\"&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(\"label\",{htmlFor:\"cd\",children:[\"\\u0623\\u062F\\u062E\\u0644 \\u0627\\u0644\\u0631\\u0645\\u0632 \\u0627\\u0644\\u0645\\u0631\\u0633\\u0644 \\u0625\\u0644\\u0649 \",c]}),(0,R.jsx)(\"input\",{id:\"cd\",inputMode:\"numeric\",autoComplete:\"one-time-code\",dir:\"ltr\",maxLength:6,value:s,onChange:z=>p(z.target.value),autoFocus:!0}),(0,R.jsx)(\"button\",{className:\"btn primary\",disabled:x||s.trim().length<6,onClick:_,children:\"\\u062A\\u0623\\u0643\\u064A\\u062F\"}),(0,R.jsx)(\"button\",{className:\"btn\",onClick:()=>{i(\"phone\"),p(\"\")},children:\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0631\\u0642\\u0645\"})]}),u===\"name\"&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(\"label\",{htmlFor:\"nm\",children:\"\\u0645\\u0631\\u062D\\u0628\\u064B\\u0627 \\u0628\\u0643. \\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643 \\u0641\\u064A \\u0627\\u0644\\u062A\\u0637\\u0628\\u064A\\u0642\"}),(0,R.jsx)(\"input\",{id:\"nm\",value:b,maxLength:20,onChange:z=>r(z.target.value),autoFocus:!0}),(0,R.jsx)(\"button\",{className:\"btn primary\",disabled:x||!b.trim(),onClick:()=>A(()=>y(d.current,b.trim())),children:\"\\u0627\\u0628\\u062F\\u0623\"})]}),g&&(0,R.jsx)(\"p\",{role:\"alert\",style:{color:\"var(--color-danger)\",margin:0},children:g}),(0,R.jsx)(\"div\",{id:\"recaptcha\"})]})]})}var $=mt(za(),1);var je=[{id:\"rose\",n:\"\\u0648\\u0631\\u062F\\u0629\",e:\"\\u{1F339}\",p:5,tier:1},{id:\"heart\",n:\"\\u0642\\u0644\\u0628\",e:\"\\u{1F496}\",p:10,tier:1},{id:\"coffee\",n:\"\\u0642\\u0647\\u0648\\u0629\",e:\"\\u2615\",p:20,tier:1},{id:\"star\",n:\"\\u0646\\u062C\\u0645\\u0629\",e:\"\\u2B50\",p:30,tier:1},{id:\"letter\",n:\"\\u0631\\u0633\\u0627\\u0644\\u0629 \\u0648\\u0631\\u062F\",e:\"\\u{1F48C}\",p:50,tier:1},{id:\"bouquet\",n:\"\\u0628\\u0627\\u0642\\u0629\",e:\"\\u{1F490}\",p:150,tier:2},{id:\"butterfly\",n:\"\\u0641\\u0631\\u0627\\u0634\\u0629\",e:\"\\u{1F98B}\",p:300,tier:2},{id:\"ship\",n:\"\\u0633\\u0641\\u064A\\u0646\\u0629\",e:\"\\u{1F6A2}\",p:600,tier:2},{id:\"jet\",n:\"\\u0637\\u0627\\u0626\\u0631\\u0629\",e:\"\\u2708\\uFE0F\",p:900,tier:2},{id:\"tower\",n:\"\\u0628\\u0631\\u062C \\u0627\\u0644\\u0636\\u064A\\u0627\\u0621\",e:\"\\u{1F5FC}\",p:1e3,tier:3},{id:\"lion\",n:\"\\u0623\\u0633\\u062F\",e:\"\\u{1F981}\",p:3e3,tier:3},{id:\"falcon\",n:\"\\u0635\\u0642\\u0631 \\u0627\\u0644\\u0635\\u062D\\u0631\\u0627\\u0621\",e:\"\\u{1F985}\",p:6e3,tier:3}],Xe=[{n:\"\\u0641\\u0627\\u0631\\u0633\",at:1e3,c:\"#cfd6e6\"},{n:\"\\u0646\\u0642\\u064A\\u0628\",at:5e3,c:\"#d08a4a\"},{n:\"\\u0642\\u0627\\u0626\\u062F\",at:2e4,c:\"#36e0a0\"},{n:\"\\u0623\\u0645\\u064A\\u0631\",at:1e5,c:\"#5b8cff\"},{n:\"\\u0633\\u0644\\u0637\\u0627\\u0646\",at:5e5,c:\"#ffc145\"},{n:\"\\u0645\\u0644\\u0643\",at:2e6,c:\"#ff7ad9\"}];var _m=[[1e7,4],[3e6,5],[1e6,6],[3e5,7],[1,8]];var _i=[100,480,1015,3858,8502,14213,3e5,1e6,3e6,1e7];var Di=[\"linear-gradient(180deg,#1b1450,#3b2bb0 60%,#0b0a1f)\",\"linear-gradient(180deg,#0e3b2e,#1f6f4f 55%,#0b0a1f)\",\"linear-gradient(180deg,#4a1330,#a02f66 55%,#1a0a1f)\",\"linear-gradient(180deg,#0b2447,#1b5e9e 55%,#08122a)\",\"linear-gradient(180deg,#3d2a0a,#c9822b 55%,#1c1206)\",\"linear-gradient(180deg,#1c1c1c,#4a4a5a 55%,#0b0b12)\"];var Sa=mt(Ut(),1),Jn=t=>t>=0?Xe[t].n:\"\\u0639\\u0636\\u0648\";function Ll({name:t,rk:l=-1,size:a=52,speaking:e,children:n}){let u=l>=0?Xe[l].c:null;return(0,Sa.jsxs)(\"span\",{className:`frame f${l} ${e?\"sp\":\"\"}`,style:{\"--fc\":u||\"var(--color-border)\",width:a+8,height:a+8},children:[(0,Sa.jsx)(\"span\",{className:\"avatar\",style:{width:a,height:a,fontSize:a*.36},children:n??(t||\"\\u061F\")[0]}),l>=3&&(0,Sa.jsx)(\"i\",{className:\"wing l\",\"aria-hidden\":\"true\"}),l>=3&&(0,Sa.jsx)(\"i\",{className:\"wing r\",\"aria-hidden\":\"true\"}),l>=4&&(0,Sa.jsx)(\"i\",{className:\"crown\",\"aria-hidden\":\"true\",children:\"\\u{1F451}\"})]})}var we=({n:t})=>(0,Sa.jsxs)(\"span\",{className:\"lvb\",children:[\"LV.\",t]});var o=mt(Ut(),1),Vv=[[\"games\",\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\",\"M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z\"],[\"rooms\",\"\\u0627\\u0644\\u063A\\u0631\\u0641\",\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3\"],[\"msgs\",\"\\u0627\\u0644\\u0631\\u0633\\u0627\\u0626\\u0644\",\"M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z\"],[\"me\",\"\\u0645\\u0639\\u0644\\u0648\\u0645\\u0627\\u062A\\u064A\",\"M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z\"]],kv=({d:t})=>(0,o.jsx)(\"svg\",{width:\"22\",height:\"22\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",strokeLinejoin:\"round\",\"aria-hidden\":\"true\",children:(0,o.jsx)(\"path\",{d:t})});function Kv(t){let[l,a]=(0,$.useState)(null);return(0,$.useEffect)(()=>{if(!t)return;let e=!0,n=()=>fetch(\"/api/rooms\").then(i=>i.json()).then(i=>e&&a(i)).catch(()=>e&&a([]));n();let u=setInterval(n,4e3);return()=>{e=!1,clearInterval(u)}},[t]),l}async function Dm(t,l){return new Promise(async a=>{let e=Mi(t,n=>{n.t===\"created\"&&(e.close(),a(n.id))});await e.ready,e.send({t:\"create\",name:String(l||\"\").trim()})})}function Cm({user:t,setUser:l,onOpen:a,say:e,toast:n}){let[u,i]=(0,$.useState)(\"rooms\"),[c,f]=(0,$.useState)(null),[s,p]=(0,$.useState)(null),b=Kv(u===\"rooms\"||u===\"games\"||c===\"events\"),r=()=>yt(\"/api/me\",t).then(p).catch(()=>p({id:t.id,name:t.name,admin:!1}));(0,$.useEffect)(()=>{r()},[t.id,u,c]);let g=x=>{i(x),f(null)},S={user:t,rooms:b,onOpen:a,say:e,open:f};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"main\",{className:\"app\",style:{paddingBottom:96},children:[c===\"wallet\"?(0,o.jsx)(Pv,{...S,me:s,reload:r,back:()=>f(null)}):c===\"wajaha\"?(0,o.jsx)(tg,{me:s,back:()=>f(null)}):c===\"myid\"?(0,o.jsx)(lg,{...S,me:s,reload:r,back:()=>f(null)}):c===\"families\"?(0,o.jsx)(ag,{...S,me:s,reload:r,back:()=>f(null)}):c===\"events\"?(0,o.jsx)(eg,{rooms:b,onOpen:a,back:()=>f(null)}):c===\"settings\"?(0,o.jsx)(ng,{...S,me:s,setUser:l,back:()=>f(null)}):c===\"admin\"?(0,o.jsx)(ug,{...S,back:()=>f(null)}):u===\"rooms\"?(0,o.jsx)(Jv,{...S,open:f}):u===\"games\"?(0,o.jsx)($v,{...S}):u===\"msgs\"?(0,o.jsx)(Wv,{}):(0,o.jsx)(Iv,{...S,me:s}),n&&(0,o.jsx)(\"div\",{className:\"toast\",role:\"alert\",children:n})]}),(0,o.jsx)(\"nav\",{className:\"tabbar\",\"aria-label\":\"\\u0627\\u0644\\u062A\\u0646\\u0642\\u0644\",children:Vv.map(([x,D,v])=>(0,o.jsxs)(\"button\",{className:`tab ${u===x&&!c?\"on\":\"\"}`,\"aria-current\":u===x&&!c?\"page\":void 0,onClick:()=>g(x),children:[(0,o.jsx)(kv,{d:v}),(0,o.jsx)(\"span\",{children:D})]},x))})]})}function zo({r:t,rank:l,onOpen:a}){return(0,o.jsxs)(\"button\",{className:`card row roomcard ${l===1?\"top\":\"\"}`,onClick:()=>a(t.id),style:{textAlign:\"start\",cursor:\"pointer\"},children:[(0,o.jsx)(\"div\",{className:\"roomicon\",\"aria-hidden\":\"true\",children:t.name.slice(0,1)}),(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsxs)(\"b\",{children:[t.name,t.party?(0,o.jsx)(\"span\",{className:\"pill\",style:{marginInlineStart:6},children:\"\\u062D\\u0641\\u0644\\u0629\"}):null]}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643: \",t.owner,\" \\xB7 \",t.count,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",t.playing?\" \\xB7 \\u0644\\u0639\\u0628\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629\":\"\"]})]}),(0,o.jsx)(\"span\",{className:\"pill\",children:t.playing?\"\\u064A\\u0644\\u0639\\u0628\\u0648\\u0646\":\"\\u0627\\u062F\\u062E\\u0644\"})]})}function Jv({user:t,rooms:l,onOpen:a,open:e}){let[n,u]=(0,$.useState)(\"rec\"),[i,c]=(0,$.useState)(\"\"),[f,s]=(0,$.useState)(\"\"),[p,b]=(0,$.useState)(null),r=(l||[]).filter(S=>!i.trim()||S.name.includes(i.trim())||S.id===i.trim()),g=[...l||[]].sort((S,x)=>x.count-S.count).slice(0,6);return p===\"ranks\"?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"header\",{className:\"row\",children:[(0,o.jsx)(\"button\",{className:\"btn\",onClick:()=>b(null),children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,o.jsx)(\"h1\",{className:\"grow\",children:\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\"})]}),(0,o.jsx)(Fv,{})]}):p?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"header\",{className:\"row\",children:[(0,o.jsx)(\"button\",{className:\"btn\",onClick:()=>b(null),children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,o.jsx)(\"h1\",{className:\"grow\",children:p===\"events\"?\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\":\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\"})]}),(0,o.jsx)(\"p\",{className:\"card muted\",children:p===\"events\"?\"\\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0627\\u062A \\u0627\\u0644\\u062C\\u0627\\u0631\\u064A\\u0629 \\u0648\\u0627\\u0644\\u0642\\u0627\\u062F\\u0645\\u0629 \\u0645\\u0639 \\u0632\\u0631 \\u0627\\u0644\\u0627\\u0646\\u0636\\u0645\\u0627\\u0645 \\u0648\\u0627\\u0644\\u062D\\u062C\\u0632. \\u062A\\u064F\\u0641\\u0639\\u0651\\u0644 \\u0645\\u0639 \\u0646\\u0638\\u0627\\u0645 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0627\\u062A.\":\"\\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644 \\u0648\\u062A\\u062D\\u062F\\u064A\\u0627\\u062A\\u0647\\u0627. \\u062A\\u064F\\u0641\\u0639\\u0651\\u0644 \\u0645\\u0639 \\u0646\\u0638\\u0627\\u0645 \\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644.\"})]}):(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"div\",{className:\"seg4\",role:\"tablist\",children:[[\"mine\",\"\\u0627\\u0631\\u062A\\u0628\\u0627\\u0637\\u0627\\u062A\\u064A\"],[\"rec\",\"\\u0645\\u0648\\u0635\\u0649 \\u0628\\u0647\\u0627\"],[\"disc\",\"\\u0627\\u0643\\u062A\\u0634\\u0627\\u0641\"]].map(([S,x])=>(0,o.jsx)(\"button\",{role:\"tab\",\"aria-selected\":n===S,className:n===S?\"on\":\"\",onClick:()=>u(S),children:x},S))}),(0,o.jsx)(\"input\",{\"aria-label\":\"\\u0628\\u062D\\u062B\",placeholder:\"\\u0627\\u0628\\u062D\\u062B \\u0628\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u0623\\u0648 \\u0631\\u0642\\u0645\\u0647\\u0627\",value:i,onChange:S=>c(S.target.value)}),l===null&&(0,o.jsx)(\"div\",{className:\"skeleton\"}),n===\"rec\"&&(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:10},children:[(0,o.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",placeholder:\"\\u0627\\u0633\\u0645 \\u063A\\u0631\\u0641\\u062A\\u0643 \\u0627\\u0644\\u062C\\u062F\\u064A\\u062F\\u0629\",maxLength:40,value:f,onChange:S=>s(S.target.value)}),(0,o.jsx)(\"button\",{className:\"btn primary big\",onClick:async()=>a(await Dm(t,f||`\\u063A\\u0631\\u0641\\u0629 ${t.name}`)),children:\"\\u0623\\u0646\\u0634\\u0626 \\u063A\\u0631\\u0641\\u062A\\u0643 \\u0627\\u0644\\u0622\\u0646\"})]}),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0623\\u0643\\u062B\\u0631 \\u0634\\u0639\\u0628\\u064A\\u0629\"}),l&&g.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641 \\u0646\\u0634\\u0637\\u0629 \\u062D\\u0627\\u0644\\u064A\\u064B\\u0627. \\u0643\\u0646 \\u0623\\u0648\\u0644 \\u0645\\u0646 \\u064A\\u0641\\u062A\\u062D \\u063A\\u0631\\u0641\\u0629.\"}),(0,o.jsx)(\"div\",{className:\"grid3\",children:g.map(S=>(0,o.jsxs)(\"button\",{className:\"tile\",onClick:()=>a(S.id),children:[(0,o.jsx)(\"div\",{className:\"roomicon\",children:S.name.slice(0,1)}),(0,o.jsx)(\"b\",{children:S.name}),(0,o.jsxs)(\"span\",{className:\"muted\",children:[S.count,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"]})]},S.id))}),(0,o.jsx)(\"h2\",{children:\"\\u0643\\u0644 \\u0627\\u0644\\u063A\\u0631\\u0641\"}),l&&r.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u0646\\u062A\\u0627\\u0626\\u062C.\"}),r.map(S=>(0,o.jsx)(zo,{r:S,onOpen:a},S.id))]}),n===\"mine\"&&(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"h2\",{children:\"\\u0623\\u0635\\u062F\\u0642\\u0627\\u0626\\u064A\"}),(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u064A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0623\\u0635\\u062F\\u0642\\u0627\\u0624\\u0643 \\u0648\\u062D\\u0627\\u0644\\u062A\\u0647\\u0645 (\\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643 \\u0623\\u0648 \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629) \\u0639\\u0646\\u062F \\u062A\\u0641\\u0639\\u064A\\u0644 \\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629.\"}),(0,o.jsx)(\"h2\",{children:\"\\u0634\\u0627\\u0647\\u062F\\u062A\\u0647\\u0627 \\u0645\\u0624\\u062E\\u0631\\u064B\\u0627\"}),(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0627\\u0644\\u063A\\u0631\\u0641 \\u0627\\u0644\\u062A\\u064A \\u062F\\u062E\\u0644\\u062A\\u0647\\u0627 \\u062E\\u0644\\u0627\\u0644 \\u0622\\u062E\\u0631 24 \\u0633\\u0627\\u0639\\u0629.\"})]}),n===\"disc\"&&(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"button\",{className:\"card row menuitem gold\",onClick:()=>b(\"ranks\"),children:[(0,o.jsx)(\"b\",{className:\"grow\",children:\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\"}),(0,o.jsx)(\"span\",{children:\"\\u203A\"})]}),(0,o.jsxs)(\"div\",{className:\"grid3\",children:[(0,o.jsxs)(\"button\",{className:\"tile\",onClick:()=>e(\"events\"),children:[(0,o.jsx)(\"b\",{children:\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\"}),(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u062D\\u0641\\u0644\\u0627\\u062A\"})]}),(0,o.jsxs)(\"button\",{className:\"tile\",onClick:()=>e(\"families\"),children:[(0,o.jsx)(\"b\",{children:\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\"}),(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u062A\\u062D\\u062F\\u064A\\u0627\\u062A\"})]}),(0,o.jsxs)(\"button\",{className:\"tile\",onClick:()=>b(\"ranks\"),children:[(0,o.jsx)(\"b\",{children:\"\\u0627\\u0644\\u062A\\u0631\\u062A\\u064A\\u0628\"}),(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u0627\\u0644\\u0623\\u0633\\u0628\\u0648\\u0639\"})]})]}),(0,o.jsx)(\"h2\",{children:\"\\u063A\\u0631\\u0641 \\u0627\\u0644\\u062A\\u0631\\u0646\\u062F\"}),l&&l.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641 \\u0646\\u0634\\u0637\\u0629.\"}),[...l||[]].sort((S,x)=>x.count-S.count).map((S,x)=>(0,o.jsx)(zo,{r:S,rank:x+1,onOpen:a},S.id))]})]})}function Wv(){return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"h1\",{children:\"\\u0627\\u0644\\u0631\\u0633\\u0627\\u0626\\u0644\"}),(0,o.jsx)(\"p\",{className:\"card muted\",style:{textAlign:\"center\",padding:24},children:\"\\u0644\\u0627 \\u0631\\u0633\\u0627\\u0626\\u0644 \\u0628\\u0639\\u062F. \\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0645\\u062D\\u0627\\u062F\\u062B\\u0627\\u062A\\u0643 \\u0627\\u0644\\u062E\\u0627\\u0635\\u0629 \\u0648\\u0637\\u0644\\u0628\\u0627\\u062A \\u0627\\u0644\\u0635\\u062F\\u0627\\u0642\\u0629 \\u0639\\u0646\\u062F \\u062A\\u0641\\u0639\\u064A\\u0644\\u0647\\u0627.\"})]})}function $v({user:t,rooms:l,onOpen:a}){let e=async()=>a(await Dm(t,`\\u0644\\u0648\\u062F\\u0648 ${t.name}`)),n=(l||[]).filter(i=>i.playing);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"h1\",{children:\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\"}),(0,o.jsx)(\"p\",{className:\"muted\",children:\"\\u062A\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629 \\u0645\\u0646 \\u062F\\u0627\\u062E\\u0644 \\u063A\\u0631\\u0641\\u0629 \\u0635\\u0648\\u062A\\u064A\\u0629: \\u0627\\u062F\\u062E\\u0644 \\u063A\\u0631\\u0641\\u0629 \\u062B\\u0645 \\u064A\\u062E\\u062A\\u0627\\u0631 \\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629 \\u0648\\u064A\\u062C\\u0644\\u0633 \\u0627\\u0644\\u0644\\u0627\\u0639\\u0628\\u0648\\u0646.\"}),(0,o.jsx)(\"div\",{className:\"grid3\",children:[[\"\\u0644\\u0648\\u062F\\u0648\",\"\\u{1F3B2}\",!0],[\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u{1F0CF}\",!1],[\"\\u0628\\u0644\\u0648\\u062A\",\"\\u2660\\uFE0F\",!1],[\"\\u0643\\u064A\\u0631\\u0645\",\"\\u26AA\",!1],[\"\\u062F\\u0648\\u0645\\u064A\\u0646\\u0648\",\"\\u{1F063}\",!1],[\"\\u0645\\u0627\\u0641\\u064A\\u0627\",\"\\u{1F575}\\uFE0F\",!1]].map(([i,c,f])=>(0,o.jsxs)(\"button\",{className:\"tile game\",disabled:!f,onClick:f?e:void 0,style:f?void 0:{opacity:.55},children:[(0,o.jsx)(\"span\",{style:{fontSize:34},\"aria-hidden\":\"true\",children:c}),(0,o.jsx)(\"b\",{children:i}),f?(0,o.jsx)(\"span\",{className:\"pill\",children:\"\\u0627\\u0628\\u062F\\u0623\"}):(0,o.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},i))}),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629 \\u0648\\u0627\\u0644\\u0644\\u0639\\u0628\"}),l===null&&(0,o.jsx)(\"div\",{className:\"skeleton\"}),l&&n.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u0623\\u0644\\u0639\\u0627\\u0628 \\u062C\\u0627\\u0631\\u064A\\u0629 \\u0627\\u0644\\u0622\\u0646.\"}),n.map(i=>(0,o.jsx)(zo,{r:i,onOpen:a},i.id))]})}function Fv(){let[t,l]=(0,$.useState)(\"received\"),[a,e]=(0,$.useState)(null),n={received:[\"\\u0627\\u0644\\u0645\\u0634\\u0627\\u0647\\u064A\\u0631\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0627\\u0633\\u062A\\u0642\\u0628\\u0644 \\u0647\\u062F\\u0627\\u064A\\u0627\"],sent:[\"\\u0627\\u0644\\u062F\\u0627\\u0639\\u0645\\u0648\\u0646\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0623\\u0631\\u0633\\u0644 \\u0647\\u062F\\u0627\\u064A\\u0627\"],charged:[\"\\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0634\\u062D\\u0646\"]};return(0,$.useEffect)(()=>{e(null);let u=localStorage.getItem(\"gp.id\"),i=localStorage.getItem(\"gp.secret\");fetch(\"/api/ranks?t=\"+t,{headers:{\"x-id\":u,\"x-secret\":i}}).then(c=>c.json()).then(e).catch(()=>e([]))},[t]),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"div\",{className:\"seg\",role:\"tablist\",children:Object.entries(n).map(([u,[i]])=>(0,o.jsx)(\"button\",{role:\"tab\",\"aria-selected\":t===u,className:t===u?\"on\":\"\",onClick:()=>l(u),children:i},u))}),(0,o.jsx)(\"span\",{className:\"muted\",children:n[t][1]}),a===null&&(0,o.jsx)(\"div\",{className:\"skeleton\"}),a&&a.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0627\\u0644\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0641\\u0627\\u0631\\u063A\\u0629 \\u0627\\u0644\\u0622\\u0646. \\u062A\\u0645\\u062A\\u0644\\u0626 \\u0639\\u0646\\u062F \\u0625\\u0631\\u0633\\u0627\\u0644 \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627.\"}),a&&Array.isArray(a)&&a.map((u,i)=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsx)(\"b\",{style:{width:28},children:i+1}),(0,o.jsx)(\"span\",{className:\"grow\",children:u.name}),(0,o.jsxs)(\"b\",{children:[Number(u.v).toLocaleString(\"en\"),\" \\u{1F48E}\"]})]},u.id))]})}function Wn({back:t,title:l}){return(0,o.jsxs)(\"header\",{className:\"row\",children:[(0,o.jsx)(\"button\",{className:\"btn\",onClick:t,children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,o.jsx)(\"h1\",{className:\"grow\",children:l})]})}function Iv({user:t,me:l,open:a}){let e=l||{},n=e.lvTo?Math.min(100,Math.round((e.xp-e.lvFrom)/(e.lvTo-e.lvFrom)*100)):0,u=[[\"wajaha\",\"\\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629\",e.rk>=0?Jn(e.rk):\"\\u062A\\u0631\\u0642\\u064A\\u0629\"],[\"wallet\",\"\\u0645\\u062D\\u0641\\u0638\\u062A\\u064A\",`${e.pearls??0} \\u{1F48E}`],[\"myid\",\"\\u0645\\u0639\\u0631\\u0651\\u0641\\u064A \\u0627\\u0644\\u0645\\u0645\\u064A\\u0632\",e.pubId],[\"families\",\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\",e.family?.name||\"\\u0627\\u0646\\u0636\\u0645\"],[\"events\",\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\",null]];return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"section\",{className:\"card row\",children:[(0,o.jsx)(Ll,{name:t.name,rk:e.rk??-1,size:64}),(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{style:{fontSize:18},children:t.name}),\" \",(0,o.jsx)(we,{n:e.lv||1}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641: \",e.pubId||\"\\u2026\"]})]})]}),(0,o.jsxs)(\"section\",{className:\"card\",children:[(0,o.jsxs)(\"div\",{className:\"row\",children:[(0,o.jsxs)(\"span\",{className:\"grow\",children:[\"\\u0627\\u0644\\u0645\\u0633\\u062A\\u0648\\u0649 \",e.lv||1]}),(0,o.jsxs)(\"span\",{className:\"muted\",children:[e.xp||0,\" / \",e.lvTo||0]})]}),(0,o.jsx)(\"div\",{className:\"bar\",children:(0,o.jsx)(\"i\",{style:{width:n+\"%\"}})})]}),(0,o.jsx)(\"div\",{className:\"stats\",children:[[\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0648\\u0646\",0],[\"\\u0623\\u062A\\u0627\\u0628\\u0639\",0],[\"\\u0623\\u0635\\u062F\\u0642\\u0627\\u0626\\u064A\",0]].map(([i,c])=>(0,o.jsxs)(\"div\",{className:\"card\",style:{textAlign:\"center\",padding:12},children:[(0,o.jsx)(\"div\",{style:{fontSize:22,fontWeight:800},children:c}),(0,o.jsx)(\"div\",{className:\"muted\",children:i})]},i))}),(0,o.jsxs)(\"section\",{className:\"card\",children:[(0,o.jsx)(\"b\",{children:\"\\u0643\\u0624\\u0648\\u0633 \\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\"}),(0,o.jsx)(\"div\",{className:\"grid3\",style:{marginTop:8,textAlign:\"center\"},children:[\"\\u0644\\u0648\\u062F\\u0648\",\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u0628\\u0644\\u0648\\u062A\"].map(i=>(0,o.jsxs)(\"div\",{children:[(0,o.jsx)(\"div\",{style:{fontSize:28},\"aria-hidden\":\"true\",children:\"\\u{1F3C6}\"}),(0,o.jsx)(\"span\",{className:\"muted\",children:i})]},i))})]}),u.map(([i,c,f])=>(0,o.jsxs)(\"button\",{className:\"card row menuitem\",onClick:()=>a(i),children:[(0,o.jsx)(\"span\",{className:\"grow\",children:c}),f?(0,o.jsx)(\"span\",{className:\"pill\",children:f}):null,(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u203A\"})]},i)),(0,o.jsxs)(\"button\",{className:\"card row menuitem\",onClick:()=>a(\"settings\"),children:[(0,o.jsx)(\"span\",{className:\"grow\",children:\"\\u0627\\u0644\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A\"}),(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u203A\"})]}),l?.admin&&(0,o.jsxs)(\"button\",{className:\"card row menuitem\",onClick:()=>a(\"admin\"),children:[(0,o.jsx)(\"span\",{className:\"grow\",children:\"\\u0644\\u0648\\u062D\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646\"}),(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u203A\"})]})]})}function Pv({user:t,me:l,reload:a,back:e,say:n}){let u=l||{},i=async c=>{try{await yt(\"/api/wallet/charge\",t,{amount:c}),await a(),n(`\\u062A\\u0645 \\u0634\\u062D\\u0646 ${c.toLocaleString(\"en\")} (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A)`)}catch{n(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(Wn,{back:e,title:\"\\u0645\\u062D\\u0641\\u0638\\u062A\\u064A\"}),(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:6},children:[(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u0631\\u0635\\u064A\\u062F \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626\"}),(0,o.jsxs)(\"b\",{style:{fontSize:34},children:[(u.pearls??0).toLocaleString(\"en\"),\" \\u{1F48E}\"]}),(0,o.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0625\\u062C\\u0645\\u0627\\u0644\\u064A \\u0627\\u0644\\u0634\\u062D\\u0646: \",(u.charged??0).toLocaleString(\"en\"),\" \\xB7 \\u0646\\u0642\\u0627\\u0637 \\u0627\\u0644\\u0623\\u0631\\u0628\\u0627\\u062D: \",(u.points??0).toLocaleString(\"en\")]})]}),(0,o.jsx)(\"h2\",{children:\"\\u0634\\u062D\\u0646 (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A\\u060C \\u0628\\u0644\\u0627 \\u0645\\u0627\\u0644 \\u062D\\u0642\\u064A\\u0642\\u064A)\"}),(0,o.jsx)(\"div\",{className:\"grid3\",children:_i.map(c=>(0,o.jsxs)(\"button\",{className:\"tile\",onClick:()=>i(c),children:[(0,o.jsx)(\"span\",{children:\"\\u{1F48E}\"}),(0,o.jsx)(\"b\",{children:c.toLocaleString(\"en\")})]},c))}),(0,o.jsxs)(\"section\",{className:\"card\",children:[(0,o.jsx)(\"b\",{children:\"\\u0633\\u062D\\u0628 \\u0627\\u0644\\u0623\\u0631\\u0628\\u0627\\u062D\"}),(0,o.jsx)(\"p\",{className:\"muted\",children:\"\\u0632\\u0631 \\u0627\\u0644\\u0633\\u062D\\u0628 \\u0645\\u0642\\u0641\\u0644. \\u064A\\u064F\\u0641\\u062A\\u062D \\u0639\\u0646\\u062F \\u0625\\u0643\\u0645\\u0627\\u0644 \\u0634\\u0631\\u0648\\u0637 \\u0627\\u0644\\u062F\\u0631\\u062C\\u0629 (\\u0633\\u0627\\u0639\\u0627\\u062A\\u060C \\u0634\\u062D\\u0646\\u060C \\u0645\\u0633\\u062A\\u0648\\u0649). \\u064A\\u062A\\u0637\\u0644\\u0628 \\u062A\\u0631\\u062E\\u064A\\u0635 \\u062F\\u0641\\u0639 \\u0642\\u0628\\u0644 \\u0627\\u0644\\u062A\\u0641\\u0639\\u064A\\u0644 \\u0627\\u0644\\u062D\\u0642\\u064A\\u0642\\u064A.\"})]})]})}function tg({me:t,back:l}){let a=t||{},e=a.rk??-1,n=Xe[e+1];return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(Wn,{back:l,title:\"\\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629\"}),(0,o.jsxs)(\"section\",{className:\"rankcard\",style:{background:\"linear-gradient(160deg,#241a08,#0b0a1f)\"},children:[(0,o.jsxs)(\"div\",{className:\"row\",children:[(0,o.jsx)(Ll,{name:t?.name,rk:e,size:64}),(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{style:{fontSize:22},children:Jn(e)}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0625\\u062C\\u0645\\u0627\\u0644\\u064A \\u0634\\u062D\\u0646\\u0643 \",(a.charged??0).toLocaleString(\"en\")]})]})]}),n?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"div\",{className:\"bar\",children:(0,o.jsx)(\"i\",{style:{width:Math.min(100,(a.charged||0)/n.at*100)+\"%\"}})}),(0,o.jsxs)(\"span\",{className:\"muted\",children:[\"\\u064A\\u0644\\u0632\\u0645\\u0643 \",(n.at-(a.charged||0)).toLocaleString(\"en\"),\" \\u0644\\u0644\\u0648\\u0635\\u0648\\u0644 \\u0625\\u0644\\u0649 \\xAB\",n.n,\"\\xBB\"]})]}):(0,o.jsx)(\"b\",{children:\"\\u0648\\u0635\\u0644\\u062A \\u0625\\u0644\\u0649 \\u0623\\u0639\\u0644\\u0649 \\u0631\\u062A\\u0628\\u0629\"})]}),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0631\\u062A\\u0628 \\u0648\\u0627\\u0644\\u0625\\u0637\\u0627\\u0631\\u0627\\u062A\"}),Xe.map((u,i)=>(0,o.jsxs)(\"div\",{className:\"card row\",style:{opacity:i<=e?1:.6},children:[(0,o.jsx)(Ll,{name:\"\\u061F\",rk:i,size:40}),(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:u.n}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0645\\u0646 \",u.at.toLocaleString(\"en\"),\" \\u0634\\u062D\\u0646\"]})]}),i<=e&&(0,o.jsx)(\"span\",{className:\"pill\",children:\"\\u0645\\u0641\\u062A\\u0648\\u062D\\u0629\"})]},u.n)),(0,o.jsx)(\"p\",{className:\"muted\",children:\"\\u0643\\u0644 \\u0631\\u062A\\u0628\\u0629 \\u062A\\u0639\\u0637\\u064A \\u0625\\u0637\\u0627\\u0631\\u064B\\u0627 \\u0623\\u0641\\u062E\\u0645 \\u0644\\u0635\\u0648\\u0631\\u062A\\u0643. \\u0627\\u0644\\u0627\\u0645\\u062A\\u064A\\u0627\\u0632\\u0627\\u062A \\u0627\\u0644\\u0623\\u062E\\u0631\\u0649 (\\u0644\\u0648\\u0646 \\u0627\\u0644\\u0627\\u0633\\u0645\\u060C \\u062A\\u0623\\u062B\\u064A\\u0631 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644\\u2026) \\u062A\\u064F\\u0636\\u0627\\u0641 \\u0644\\u0627\\u062D\\u0642\\u064B\\u0627.\"})]})}function lg({user:t,me:l,reload:a,back:e,say:n}){let u=l||{},[i,c]=(0,$.useState)(\"\"),f=async()=>{try{await yt(\"/api/me/id\",t,{id:i}),await a(),n(\"\\u062A\\u0645 \\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641.\"),c(\"\")}catch(s){n(String(s.message)===\"409\"?\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641 \\u0645\\u062D\\u062C\\u0648\\u0632.\":\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641 \\u063A\\u064A\\u0631 \\u0645\\u0633\\u0645\\u0648\\u062D \\u0644\\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \\u0623\\u0648 \\u063A\\u064A\\u0631 \\u0635\\u0627\\u0644\\u062D.\")}};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(Wn,{back:e,title:\"\\u0645\\u0639\\u0631\\u0651\\u0641\\u064A \\u0627\\u0644\\u0645\\u0645\\u064A\\u0632\"}),(0,o.jsxs)(\"section\",{className:\"card\",children:[(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u0645\\u0639\\u0631\\u0651\\u0641\\u0643 \\u0627\\u0644\\u062D\\u0627\\u0644\\u064A\"}),(0,o.jsx)(\"b\",{style:{fontSize:30,display:\"block\"},children:u.pubId})]}),(0,o.jsx)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:u.idMin?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"b\",{children:[\"\\u064A\\u062D\\u0642 \\u0644\\u0643 \\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0645\\u0639\\u0631\\u0651\\u0641 \\u0645\\u0646 \",u.idMin,\" \\u0623\\u0631\\u0642\\u0627\\u0645 \\u0641\\u0623\\u0643\\u062B\\u0631\"]}),(0,o.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641 \\u0627\\u0644\\u062C\\u062F\\u064A\\u062F\",inputMode:\"numeric\",dir:\"ltr\",placeholder:\"\\u0645\\u062B\\u0627\\u0644: 7777777\",value:i,onChange:s=>c(s.target.value.replace(/\\D/g,\"\").slice(0,8))}),(0,o.jsx)(\"button\",{className:\"btn primary\",disabled:i.length<u.idMin,onClick:f,children:\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\"})]}):(0,o.jsx)(\"p\",{className:\"muted\",children:\"\\u0627\\u0634\\u062D\\u0646 \\u0623\\u064A \\u0645\\u0628\\u0644\\u063A \\u0644\\u062A\\u0641\\u062A\\u062D \\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641.\"})}),(0,o.jsx)(\"h2\",{children:\"\\u0643\\u0644\\u0645\\u0627 \\u0632\\u0627\\u062F \\u0634\\u062D\\u0646\\u0643 \\u0642\\u0635\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\"}),[..._m].reverse().map(([s,p])=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsxs)(\"span\",{className:\"grow\",children:[p,\" \\u0623\\u0631\\u0642\\u0627\\u0645\"]}),(0,o.jsx)(\"span\",{className:\"muted\",children:s===1?\"\\u0623\\u064A \\u0634\\u062D\\u0646\":`\\u0634\\u062D\\u0646 ${s.toLocaleString(\"en\")}`}),u.idMin&&u.idMin<=p?(0,o.jsx)(\"span\",{className:\"pill\",children:\"\\u0645\\u062A\\u0627\\u062D\"}):null]},s))]})}function ag({user:t,me:l,reload:a,back:e,say:n}){let[u,i]=(0,$.useState)(null),[c,f]=(0,$.useState)(null),[s,p]=(0,$.useState)(\"\"),b=()=>{yt(\"/api/families\",t).then(i).catch(()=>i([])),yt(\"/api/family/members\",t).then(f).catch(()=>f(null))};(0,$.useEffect)(b,[]);let r=async()=>{try{await yt(\"/api/family/create\",t,{name:s}),n(\"\\u062A\\u0645 \\u0625\\u0646\\u0634\\u0627\\u0621 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629.\"),p(\"\"),b(),a()}catch(x){n(String(x.message)===\"403\"?\"\\u062A\\u062A\\u0637\\u0644\\u0628 \\u0645\\u0633\\u062A\\u0648\\u0649 5 \\u0648\\u0634\\u062D\\u0646\\u064B\\u0627 1000.\":String(x.message)===\"402\"?\"\\u062A\\u062D\\u062A\\u0627\\u062C 500 \\u{1F48E} \\u0644\\u0625\\u0646\\u0634\\u0627\\u0621 \\u0639\\u0627\\u0626\\u0644\\u0629.\":\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0625\\u0646\\u0634\\u0627\\u0621 (\\u0627\\u0644\\u0627\\u0633\\u0645 \\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u061F).\")}},g=async x=>{try{await yt(\"/api/family/join\",t,{id:x}),n(\"\\u0627\\u0646\\u0636\\u0645\\u0645\\u062A.\"),b()}catch{n(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0627\\u0646\\u0636\\u0645\\u0627\\u0645.\")}},S=async()=>{await yt(\"/api/family/leave\",t,{}),b()};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(Wn,{back:e,title:\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\"}),c&&(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,o.jsxs)(\"b\",{children:[\"\\u0639\\u0627\\u0626\\u0644\\u062A\\u064A: \",c.name]}),(0,o.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0646\\u0642\\u0627\\u0637: \",c.points,\" \\xB7 \\u0627\\u0644\\u0623\\u0639\\u0636\\u0627\\u0621: \",c.members.map(x=>x.name).join(\"\\u060C \")]}),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u062A\\u062D\\u062F\\u064A\\u0627\\u062A\"}),[[\"\\u062A\\u062D\\u062F\\u064A \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627\",\"\\u0627\\u062C\\u0645\\u0639\\u0648\\u0627 \\u0646\\u0642\\u0627\\u0637\\u064B\\u0627 \\u0628\\u0625\\u0631\\u0633\\u0627\\u0644 \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627\"],[\"\\u062A\\u062D\\u062F\\u064A \\u0627\\u0644\\u062D\\u0636\\u0648\\u0631\",\"\\u062A\\u0648\\u0627\\u062C\\u062F\\u0648\\u0627 \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\u0635\\u0648\\u062A\\u064A\\u0629 \\u0645\\u0639\\u064B\\u0627\"],[\"\\u062A\\u062D\\u062F\\u064A \\u0644\\u0648\\u062F\\u0648\",\"\\u062A\\u062D\\u062F\\u0651\\u0648\\u0627 \\u0639\\u0627\\u0626\\u0644\\u0629 \\u0623\\u062E\\u0631\\u0649 \\u0628\\u0644\\u0648\\u062F\\u0648\"]].map(([x,D])=>(0,o.jsxs)(\"div\",{className:\"row\",children:[(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:x}),(0,o.jsx)(\"div\",{className:\"muted\",children:D})]}),(0,o.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},x)),(0,o.jsx)(\"button\",{className:\"btn danger\",onClick:S,children:\"\\u0645\\u063A\\u0627\\u062F\\u0631\\u0629 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\"})]}),!c&&(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,o.jsx)(\"b\",{children:\"\\u0625\\u0646\\u0634\\u0627\\u0621 \\u0639\\u0627\\u0626\\u0644\\u0629\"}),(0,o.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0634\\u0631\\u0648\\u0637: \\u0645\\u0633\\u062A\\u0648\\u0649 5 \\u0641\\u0623\\u0643\\u062B\\u0631\\u060C \\u0634\\u062D\\u0646 1000\\u060C \\u0648\\u062B\\u0645\\u0646 500 \\u{1F48E}. \\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \",l?.lv||1,\".\"]}),(0,o.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\",placeholder:\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\",maxLength:24,value:s,onChange:x=>p(x.target.value)}),(0,o.jsx)(\"button\",{className:\"btn primary\",disabled:!s.trim(),onClick:r,children:\"\\u0625\\u0646\\u0634\\u0627\\u0621\"})]}),(0,o.jsx)(\"h2\",{children:\"\\u062A\\u0631\\u062A\\u064A\\u0628 \\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\"}),u&&u.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u0639\\u0648\\u0627\\u0626\\u0644 \\u0628\\u0639\\u062F.\"}),u&&u.map((x,D)=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsx)(\"b\",{style:{width:24},children:D+1}),(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:x.name}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[x.n,\" \\u0623\\u0639\\u0636\\u0627\\u0621 \\xB7 \",x.points,\" \\u0646\\u0642\\u0637\\u0629\"]})]}),!c&&(0,o.jsx)(\"button\",{className:\"btn\",onClick:()=>g(x.id),children:\"\\u0627\\u0646\\u0636\\u0645\"})]},x.id))]})}function eg({rooms:t,onOpen:l,back:a}){let e=(t||[]).filter(i=>i.party),n=(t||[]).filter(i=>i.plan),u=i=>new Date(i).toLocaleTimeString(\"ar-SA\",{hour:\"2-digit\",minute:\"2-digit\"});return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(Wn,{back:a,title:\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\"}),(0,o.jsx)(\"h2\",{children:\"\\u0642\\u064A\\u062F \\u0627\\u0644\\u062A\\u0634\\u063A\\u064A\\u0644\"}),e.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u062D\\u0641\\u0644\\u0627\\u062A \\u062C\\u0627\\u0631\\u064A\\u0629 \\u0627\\u0644\\u0622\\u0646.\"}),e.map(i=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:i.party}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\xAB\",i.name,\"\\xBB \\xB7 \",i.count,\" \\u062D\\u0627\\u0636\\u0631\"]})]}),(0,o.jsx)(\"button\",{className:\"btn primary\",onClick:()=>l(i.id),children:\"\\u0627\\u0646\\u0636\\u0645 \\u0644\\u0644\\u062D\\u0641\\u0644\\u0629\"})]},i.id)),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0642\\u0627\\u062F\\u0645\"}),n.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u062D\\u0641\\u0644\\u0627\\u062A \\u0645\\u062C\\u062F\\u0648\\u0644\\u0629.\"}),n.map(i=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:i.plan.title}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u064A\\u0648\\u0645 \",u(i.plan.at),\" \\xB7 \\u063A\\u0631\\u0641\\u0629 \\xAB\",i.name,\"\\xBB\"]})]}),(0,o.jsx)(\"button\",{className:\"btn\",onClick:()=>l(i.id),children:\"\\u0627\\u062F\\u062E\\u0644 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"})]},i.id))]})}function ng({user:t,me:l,setUser:a,say:e,back:n}){let[u,i]=(0,$.useState)(t.name),[c,f]=(0,$.useState)(\"\"),s=async()=>{try{let r=await yt(\"/api/me/rename\",t,{name:u});Kn(r.name),a({...t,name:r.name}),e(\"\\u062A\\u0645 \\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645.\")}catch{e(\"\\u062A\\u0639\\u0630\\u0631 \\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645.\")}},p=()=>{Em(),location.reload()},b=async()=>{try{await yt(\"/api/me/delete\",t,{}),p()}catch{e(\"\\u062A\\u0639\\u0630\\u0631 \\u062D\\u0630\\u0641 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628.\")}};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"header\",{className:\"row\",children:[(0,o.jsx)(\"button\",{className:\"btn\",onClick:n,\"aria-label\":\"\\u0631\\u062C\\u0648\\u0639\",children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,o.jsx)(\"h1\",{className:\"grow\",children:\"\\u0627\\u0644\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A\"})]}),(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:10},children:[(0,o.jsx)(\"label\",{htmlFor:\"nm\",children:(0,o.jsx)(\"b\",{children:\"\\u0627\\u0644\\u0627\\u0633\\u0645\"})}),(0,o.jsx)(\"input\",{id:\"nm\",value:u,maxLength:20,onChange:r=>i(r.target.value)}),(0,o.jsx)(\"button\",{className:\"btn primary\",disabled:!u.trim()||u.trim()===t.name,onClick:s,children:\"\\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645\"})]}),(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:6},children:[(0,o.jsx)(\"b\",{children:\"\\u0631\\u0642\\u0645 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0627\\u0644\\u0643\\u0627\\u0645\\u0644\"}),(0,o.jsx)(\"code\",{dir:\"ltr\",style:{wordBreak:\"break-all\",userSelect:\"all\"},children:t.id}),(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u064A\\u062D\\u062A\\u0627\\u062C\\u0647 \\u0627\\u0644\\u062F\\u0639\\u0645\\u060C \\u0648\\u0644\\u062A\\u0639\\u064A\\u064A\\u0646\\u0643 \\u0623\\u062F\\u0645\\u0646 \\u0641\\u064A \\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u062E\\u0627\\u062F\\u0645.\"})]}),(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:6},children:[(0,o.jsx)(\"b\",{children:\"\\u0627\\u0644\\u062E\\u0635\\u0648\\u0635\\u064A\\u0629 \\u0648\\u0627\\u0644\\u0625\\u0634\\u0639\\u0627\\u0631\\u0627\\u062A\"}),(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u0645\\u0646 \\u064A\\u0631\\u0649 \\u0635\\u0648\\u0631\\u064A\\u060C \\u0648\\u0645\\u0646 \\u064A\\u0631\\u0633\\u0644 \\u0644\\u064A \\u0637\\u0644\\u0628 \\u0635\\u062F\\u0627\\u0642\\u0629\\u060C \\u0648\\u0625\\u0634\\u0639\\u0627\\u0631\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641: \\u062A\\u0638\\u0647\\u0631 \\u0639\\u0646\\u062F \\u0625\\u0636\\u0627\\u0641\\u0629 \\u0627\\u0644\\u0623\\u0635\\u062F\\u0642\\u0627\\u0621 \\u0648\\u0627\\u0644\\u0635\\u0648\\u0631.\"})]}),(0,o.jsx)(\"button\",{className:\"btn\",onClick:p,children:\"\\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062E\\u0631\\u0648\\u062C\"}),(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,o.jsx)(\"b\",{style:{color:\"var(--color-danger)\"},children:\"\\u062D\\u0630\\u0641 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628\"}),(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u064A\\u062D\\u0630\\u0641 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0648\\u063A\\u0631\\u0641\\u0643 \\u0646\\u0647\\u0627\\u0626\\u064A\\u064B\\u0627 \\u0648\\u0644\\u0627 \\u064A\\u0645\\u0643\\u0646 \\u0627\\u0644\\u062A\\u0631\\u0627\\u062C\\u0639. \\u0627\\u0643\\u062A\\u0628 \\xAB\\u062D\\u0630\\u0641\\xBB \\u0644\\u0644\\u062A\\u0623\\u0643\\u064A\\u062F.\"}),(0,o.jsx)(\"input\",{\"aria-label\":\"\\u062A\\u0623\\u0643\\u064A\\u062F \\u0627\\u0644\\u062D\\u0630\\u0641\",value:c,onChange:r=>f(r.target.value)}),(0,o.jsx)(\"button\",{className:\"btn danger\",disabled:c.trim()!==\"\\u062D\\u0630\\u0641\",onClick:b,children:\"\\u062D\\u0630\\u0641 \\u062D\\u0633\\u0627\\u0628\\u064A \\u0646\\u0647\\u0627\\u0626\\u064A\\u064B\\u0627\"})]})]})}function ug({user:t,say:l,back:a}){let[e,n]=(0,$.useState)(null),[u,i]=(0,$.useState)([]),[c,f]=(0,$.useState)([]),s=()=>Promise.all([yt(\"/api/admin/stats\",t),yt(\"/api/admin/users\",t),yt(\"/api/admin/rooms\",t)]).then(([r,g,S])=>{n(r),i(g),f(S)}).catch(()=>l(\"\\u0644\\u0627 \\u062A\\u0645\\u0644\\u0643 \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646.\"));(0,$.useEffect)(()=>{s()},[]);let p=async(r,g)=>{try{await yt(r,t,g),await s()}catch{l(\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0646\\u0641\\u064A\\u0630 \\u0627\\u0644\\u0625\\u062C\\u0631\\u0627\\u0621.\")}},b=r=>r?`${Math.max(1,Math.round((Date.now()-r)/6e4))} \\u062F`:\"\\u2014\";return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"header\",{className:\"row\",children:[(0,o.jsx)(\"button\",{className:\"btn\",onClick:a,children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,o.jsx)(\"h1\",{className:\"grow\",children:\"\\u0644\\u0648\\u062D\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646\"})]}),!e&&(0,o.jsx)(\"div\",{className:\"skeleton\"}),e&&(0,o.jsx)(\"div\",{className:\"stats\",children:[[\"\\u0627\\u0644\\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u0648\\u0646\",e.users],[\"\\u0645\\u062A\\u0635\\u0644\\u0648\\u0646 \\u0627\\u0644\\u0622\\u0646\",e.online],[\"\\u0646\\u0634\\u0637\\u0648\\u0646 24 \\u0633\\u0627\\u0639\\u0629\",e.active24h],[\"\\u0627\\u0644\\u063A\\u0631\\u0641\",e.rooms],[\"\\u0645\\u062D\\u0638\\u0648\\u0631\\u0648\\u0646\",e.banned]].map(([r,g])=>(0,o.jsxs)(\"div\",{className:\"card\",style:{textAlign:\"center\",padding:12},children:[(0,o.jsx)(\"div\",{style:{fontSize:22,fontWeight:800},children:g}),(0,o.jsx)(\"div\",{className:\"muted\",children:r})]},r))}),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u063A\\u0631\\u0641 \\u0627\\u0644\\u0645\\u0641\\u062A\\u0648\\u062D\\u0629\"}),c.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641.\"}),c.map(r=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:r.name}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[r.owner,\" \\xB7 \",r.count,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"]})]}),(0,o.jsx)(\"button\",{className:\"btn danger\",onClick:()=>confirm(\"\\u0625\\u063A\\u0644\\u0627\\u0642 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\\u061F\")&&p(\"/api/admin/close-room\",{id:r.id}),children:\"\\u0625\\u063A\\u0644\\u0627\\u0642\"})]},r.id)),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u0648\\u0646\"}),u.map(r=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:r.name}),r.banned?(0,o.jsx)(\"span\",{className:\"pill\",style:{marginInlineStart:6},children:\"\\u0645\\u062D\\u0638\\u0648\\u0631\"}):null,(0,o.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0622\\u062E\\u0631 \\u0638\\u0647\\u0648\\u0631: \",b(r.last_seen),\" \\xB7 \",r.id.slice(0,8)]})]}),r.id!==t.id&&(0,o.jsx)(\"button\",{className:\"btn\",onClick:()=>p(\"/api/admin/ban\",{id:r.id,banned:!r.banned}),children:r.banned?\"\\u0631\\u0641\\u0639 \\u0627\\u0644\\u062D\\u0638\\u0631\":\"\\u062D\\u0638\\u0631\"})]},r.id))]})}var K=mt(za(),1);var Um={iceServers:[{urls:\"stun:stun.l.google.com:19302\"}]};function Hm(t,l){let a=null,e=new Map,n=new Map;async function u(c){if(!a||e.has(c))return;let f=new RTCPeerConnection(Um);e.set(c,f),a.getTracks().forEach(p=>f.addTrack(p,a)),f.onicecandidate=p=>p.candidate&&t(c,{kind:\"ice\",dir:\"out\",c:p.candidate});let s=await f.createOffer();await f.setLocalDescription(s),t(c,{kind:\"offer\",sdp:s})}async function i(c,f){if(f.kind===\"offer\"){let s=new RTCPeerConnection(Um);n.get(c)?.close(),n.set(c,s),s.ontrack=b=>l(c,b.streams[0]),s.onicecandidate=b=>b.candidate&&t(c,{kind:\"ice\",dir:\"in\",c:b.candidate}),await s.setRemoteDescription(f.sdp);let p=await s.createAnswer();await s.setLocalDescription(p),t(c,{kind:\"answer\",sdp:p})}else f.kind===\"answer\"?await e.get(c)?.setRemoteDescription(f.sdp):f.kind===\"ice\"&&await(f.dir===\"out\"?n:e).get(c)?.addIceCandidate(f.c).catch(()=>{})}return{async start(c){if(!a){a=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}});for(let f of c)u(f)}},stop(){a?.getTracks().forEach(c=>c.stop()),a=null,e.forEach(c=>c.close()),e.clear()},mute(c){a?.getAudioTracks().forEach(f=>f.enabled=!c)},peerJoined(c){u(c)},peerLeft(c){e.get(c)?.close(),e.delete(c),n.get(c)?.close(),n.delete(c)},onSignal:i,destroy(){this.stop(),n.forEach(c=>c.close()),n.clear()},get active(){return!!a}}}var ig=56;function Rm(t,l,a){let e=[];return t.pawns[l].forEach((n,u)=>{n===-1?a===6&&e.push(u):n+a<=ig&&e.push(u)}),e}var St=mt(Ut(),1),Va=[\"var(--color-player-red)\",\"var(--color-player-green)\",\"var(--color-player-yellow)\",\"var(--color-player-blue)\"],Ci=[\"\\u0627\\u0644\\u0623\\u062D\\u0645\\u0631\",\"\\u0627\\u0644\\u0623\\u062E\\u0636\\u0631\",\"\\u0627\\u0644\\u0623\\u0635\\u0641\\u0631\",\"\\u0627\\u0644\\u0623\\u0632\\u0631\\u0642\"],To=[0,13,26,39],cg=new Set([0,8,13,21,26,34,39,47]),Mo=[],dl=(t,l,a,e,n)=>{for(let u=0;u<n;u++)Mo.push([t+a*u,l+e*u])};dl(6,1,0,1,5);dl(5,6,-1,0,6);dl(0,7,0,1,2);dl(1,8,1,0,5);dl(6,9,0,1,6);dl(7,14,1,0,2);dl(8,13,0,-1,5);dl(9,8,1,0,6);dl(14,7,0,-1,2);dl(13,6,-1,0,5);dl(8,5,0,-1,6);dl(7,0,-1,0,2);var Bm=[[[7,1],[7,2],[7,3],[7,4],[7,5],[7,6]],[[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]],[[7,13],[7,12],[7,11],[7,10],[7,9],[7,8]],[[13,7],[12,7],[11,7],[10,7],[9,7],[8,7]]],Eo=[[0,0],[0,9],[9,9],[9,0]],Ao=[[1.5,1.5],[1.5,4.5],[4.5,1.5],[4.5,4.5]];function fg(t,l,a){return l===-1?[Eo[t][0]+Ao[a][0]-.5,Eo[t][1]+Ao[a][1]-.5]:l<=50?Mo[(To[t]+l)%52]:Bm[t][l-51]}function og({x:t,y:l,seat:a,dim:e,active:n,onClick:u,label:i}){let c=Va[a],f=.34,s=[(0,St.jsx)(\"circle\",{r:f}),(0,St.jsx)(\"rect\",{x:-f,y:-f,width:f*2,height:f*2,rx:\"0.08\"}),(0,St.jsx)(\"rect\",{x:-f*.85,y:-f*.85,width:f*1.7,height:f*1.7,transform:\"rotate(45)\",rx:\"0.08\"}),(0,St.jsx)(\"polygon\",{points:`0,${-f} ${f},${f*.8} ${-f},${f*.8}`})][a];return(0,St.jsxs)(\"g\",{transform:`translate(${t+.5} ${l+.5})`,fill:c,stroke:\"#fff\",strokeWidth:\"0.06\",opacity:e?.55:1,onClick:n?u:void 0,style:{cursor:n?\"pointer\":\"default\"},role:n?\"button\":void 0,tabIndex:n?0:void 0,\"aria-label\":i,onKeyDown:p=>n&&(p.key===\"Enter\"||p.key===\" \")&&u(),children:[n&&(0,St.jsx)(\"circle\",{r:\"0.5\",fill:\"none\",stroke:\"#fff\",strokeWidth:\"0.08\",className:\"pulse\"}),s]})}function Oo({game:t,me:l,onMove:a}){let e=t.engine,n=Number(Object.keys(t.players).find(f=>t.players[f]===l)),u=e.phase===\"move\"&&e.turn===n?Rm(e,e.turn,e.dice):[],i=[],c={};return e.seats.forEach(f=>e.pawns[f].forEach((s,p)=>{let[b,r]=fg(f,s,p),g=`${b},${r}`,S=(c[g]=(c[g]||0)+1)-1;i.push({seat:f,i:p,r:b+S*.12-.06,c:r+S*.12-.06,p:s})})),(0,St.jsxs)(\"svg\",{viewBox:\"0 0 15 15\",className:\"board\",role:\"img\",\"aria-label\":\"\\u0644\\u0648\\u062D \\u0644\\u0648\\u062F\\u0648\",children:[(0,St.jsx)(\"rect\",{width:\"15\",height:\"15\",rx:\"0.8\",fill:\"var(--color-board)\"}),Eo.map(([f,s],p)=>(0,St.jsxs)(\"g\",{opacity:e.seats.includes(p)?1:.25,children:[(0,St.jsx)(\"rect\",{x:s+.3,y:f+.3,width:\"5.4\",height:\"5.4\",rx:\"0.7\",fill:Va[p],opacity:\"0.22\"}),Ao.map(([b,r],g)=>(0,St.jsx)(\"circle\",{cx:s+r,cy:f+b,r:\"0.55\",fill:\"none\",stroke:Va[p],strokeWidth:\"0.08\"},g))]},p)),Mo.map(([f,s],p)=>(0,St.jsxs)(\"g\",{children:[(0,St.jsx)(\"rect\",{x:s+.04,y:f+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:\"var(--color-board-lane)\"}),cg.has(p)&&(0,St.jsx)(\"path\",{d:`M${s+.5} ${f+.2} l.1 .22 .24 .03 -.18 .17 .05 .24 -.21 -.12 -.21 .12 .05 -.24 -.18 -.17 .24 -.03z`,fill:To.includes(p)?Va[To.indexOf(p)]:\"var(--color-text-muted)\"})]},p)),Bm.map((f,s)=>f.map(([p,b],r)=>(0,St.jsx)(\"rect\",{x:b+.04,y:p+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:Va[s],opacity:r===5?.9:.4},`${s}${r}`))),i.map(f=>(0,St.jsx)(og,{x:f.c,y:f.r,seat:f.seat,active:f.seat===n&&u.includes(f.i),dim:e.turn!==f.seat&&e.phase!==\"over\",onClick:()=>a(f.i),label:`${Ci[f.seat]} \\u0642\\u0637\\u0639\\u0629 ${f.i+1}`},`${f.seat}-${f.i}`))]})}var m=mt(Ut(),1),sg={banned:\"\\u062A\\u0645 \\u062D\\u0638\\u0631\\u0643 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\",kicked:\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0624\\u0642\\u062A\\u064B\\u0627 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629. \\u062D\\u0627\\u0648\\u0644 \\u0644\\u0627\\u062D\\u0642\\u064B\\u0627.\",\"no-room\":\"\\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u063A\\u064A\\u0631 \\u0645\\u0648\\u062C\\u0648\\u062F\\u0629.\",forbidden:\"\\u0644\\u0627 \\u062A\\u0645\\u0644\\u0643 \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u0625\\u062C\\u0631\\u0627\\u0621.\",\"stage-full\":\"\\u0644\\u0627 \\u0645\\u0642\\u0639\\u062F \\u0645\\u062A\\u0627\\u062D \\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629.\",taken:\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \\u0645\\u062D\\u062C\\u0648\\u0632.\",\"not-full\":\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F \\u0644\\u0645 \\u062A\\u0643\\u062A\\u0645\\u0644 \\u0628\\u0639\\u062F.\",\"not-turn\":\"\\u0644\\u064A\\u0633 \\u062F\\u0648\\u0631\\u0643.\",auth:\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062C\\u0647\\u0627\\u0632.\",\"bad-hello\":\"\\u0628\\u064A\\u0627\\u0646\\u0627\\u062A \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D\\u0629.\",rate:\"\\u0631\\u0633\\u0627\\u0626\\u0644 \\u0643\\u062B\\u064A\\u0631\\u0629\\u060C \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627.\",busy:\"\\u0647\\u0646\\u0627\\u0643 \\u0644\\u0639\\u0628\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629.\",\"no-balance\":\"\\u0631\\u0635\\u064A\\u062F\\u0643 \\u063A\\u064A\\u0631 \\u0643\\u0627\\u0641\\u064D. \\u0627\\u0634\\u062D\\u0646 \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626 \\u0623\\u0648\\u0644\\u064B\\u0627.\",\"no-target\":\"\\u0627\\u062E\\u062A\\u0631 \\u0645\\u0633\\u062A\\u0644\\u0645\\u064B\\u0627 \\u0644\\u0644\\u0647\\u062F\\u064A\\u0629.\",\"level-low\":\"\\u0625\\u0642\\u0627\\u0645\\u0629 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629 \\u062A\\u062A\\u0637\\u0644\\u0628 \\u0645\\u0633\\u062A\\u0648\\u0649 10 \\u0641\\u0645\\u0627 \\u0641\\u0648\\u0642.\"},dg={1:2200,2:4200,3:7e3};function _o({id:t,user:l,onExit:a,onJump:e,say:n,toast:u}){let[i,c]=(0,K.useState)(null),[f,s]=(0,K.useState)(\"\"),[p,b]=(0,K.useState)(null),[r,g]=(0,K.useState)(!0),[S,x]=(0,K.useState)(0),[D,v]=(0,K.useState)([]),[d,h]=(0,K.useState)([]),[y,A]=(0,K.useState)(null),U=(0,K.useRef)(null),E=(0,K.useRef)(null),_=(0,K.useRef)(null),z=(0,K.useCallback)(T=>U.current?.send(T),[]),M=(0,K.useCallback)(()=>yt(\"/api/me\",l).then(T=>x(T.pearls||0)).catch(()=>{}),[l.id]);if((0,K.useEffect)(()=>{M(),E.current=Hm((Vl,lt)=>U.current?.send({t:\"rtc\",to:Vl,data:lt}),(Vl,lt)=>{let Pt=document.getElementById(\"a-\"+Vl);Pt||(Pt=document.createElement(\"audio\"),Pt.id=\"a-\"+Vl,Pt.autoplay=!0,_.current?.appendChild(Pt)),Pt.srcObject=lt});let T=!1,B=0,rl,It=()=>{let Vl=Mi(l,lt=>{if(lt.t===\"state\")B=0,g(!0),c(lt.room);else if(lt.t===\"error\")n(sg[lt.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0646\\u0641\\u064A\\u0630 \\u0627\\u0644\\u0637\\u0644\\u0628.\"),[\"banned\",\"kicked\",\"no-room\",\"auth\"].includes(lt.code)&&(T=!0,a());else if(lt.t===\"kicked\")T=!0,n(\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\"),a();else if(lt.t===\"peer-joined\")E.current.peerJoined(lt.id);else if(lt.t===\"rtc\")E.current.onSignal(lt.from,lt.data);else if(lt.t===\"wallet\")x(lt.pearls);else if(lt.t===\"mic-invite\")A(lt.from);else if(lt.t===\"gift\"){let Pt=je.find(Ze=>Ze.id===lt.gift);if(!Pt)return;let Uo=Math.random();v(Ze=>[...Ze.slice(-4),{...lt,key:Uo,g:Pt}]),setTimeout(()=>v(Ze=>Ze.filter(Qm=>Qm.key!==Uo)),dg[Pt.tier])}else lt.t===\"big\"&&h(Pt=>[...Pt,{...lt,key:Math.random()}])},()=>{T||(g(!1),E.current.stop(),rl=setTimeout(It,Math.min(1e3*2**B++,1e4)))});U.current=Vl,Vl.ready.then(()=>Vl.send({t:\"join\",id:t}))};return It(),()=>{T=!0,clearTimeout(rl),U.current?.send({t:\"leave\"}),U.current?.close(),E.current.destroy()}},[t]),(0,K.useEffect)(()=>{if(d.length){let T=setTimeout(()=>h(B=>B.slice(1)),4e3);return()=>clearTimeout(T)}},[d[0]?.key]),(0,K.useEffect)(()=>{if(!i)return;let T=new Set(i.members.map(B=>B.id));_.current?.querySelectorAll(\"audio\").forEach(B=>{T.has(B.id.slice(2))||(B.remove(),E.current.peerLeft(B.id.slice(2)))})},[i?.members.length]),!i)return(0,m.jsx)(\"main\",{className:\"app\",children:(0,m.jsx)(\"div\",{className:\"skeleton\"})});let rt=i.ownerId===l.id?\"owner\":i.mods.includes(l.id)?\"mod\":\"member\",Mt=rt!==\"member\",wt=T=>i.members.find(B=>B.id===T),Co=T=>wt(T)?.name||\"\\u061F\",Gm=wt(l.id),Qe=i.stage.includes(l.id),Ri=T=>Object.keys(i.pos).find(B=>i.pos[B]===T),ka=async T=>{if(Qe){E.current.stop(),z({t:\"mic-off\"});return}try{await E.current.start(i.members.filter(B=>B.id!==l.id).map(B=>B.id)),z({t:\"mic-on\",seat:T})}catch{n(\"\\u0644\\u0645 \\u0646\\u0633\\u062A\\u0637\\u0639 \\u0627\\u0644\\u0648\\u0635\\u0648\\u0644 \\u0625\\u0644\\u0649 \\u0627\\u0644\\u0645\\u064A\\u0643\\u0631\\u0648\\u0641\\u0648\\u0646. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0625\\u0630\\u0646 \\u0641\\u064A \\u0627\\u0644\\u0645\\u062A\\u0635\\u0641\\u062D.\")}},jm=T=>{let B=Ri(T),rl=i.locked.includes(T);if(B&&B!==l.id)return b({k:\"member\",uid:B});if(B===l.id)return b({k:\"member\",uid:B});if(Mt)return b({k:\"seat\",n:T,locked:rl});if(rl)return n(\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \\u0645\\u0642\\u0641\\u0644.\");ka(T)},Xm=({n:T})=>{let B=Ri(T),rl=i.locked.includes(T),It=B&&wt(B);return(0,m.jsxs)(\"button\",{className:\"seat2\",onClick:()=>jm(T),\"aria-label\":`\\u0645\\u0642\\u0639\\u062F ${T}`,children:[It?(0,m.jsx)(Ll,{name:It.name,rk:It.rk,speaking:!0}):(0,m.jsx)(\"span\",{className:`avatar empty seatbtn ${rl?\"lockd\":\"\"}`,style:{width:60,height:60},children:rl?\"\\u{1F512}\":\"+\"}),(0,m.jsxs)(\"span\",{className:\"sname\",children:[It?It.name:`NO.${T}`,It&&It.lv?(0,m.jsx)(we,{n:It.lv}):null]}),It&&(0,m.jsxs)(\"span\",{className:\"hrt\",children:[i.hearts[B]||0,\" \\u2764\"]})]})},$n=Ri(0),Na=$n&&wt($n),wm=T=>{T.preventDefault(),f.trim()&&(z({t:\"chat\",text:f}),s(\"\"))},Nt=()=>b(null),J=p?.k===\"member\"?wt(p.uid):null,xa=d[0];return(0,m.jsxs)(\"main\",{className:\"roomscreen\",style:{background:Di[i.bg]||Di[0]},children:[xa&&!i.game&&(0,m.jsx)(\"button\",{className:\"bigbar\",onClick:()=>e(xa.roomId),children:(0,m.jsxs)(\"span\",{children:[je.find(T=>T.id===xa.gift)?.e,\" \",xa.fromName,\" \\u0623\\u0631\\u0633\\u0644 \",je.find(T=>T.id===xa.gift)?.n,\" \\u0625\\u0644\\u0649 \",xa.toName,\" \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\xAB\",xa.roomName,\"\\xBB\"]})}),(0,m.jsxs)(\"header\",{className:\"rtop\",children:[(0,m.jsx)(\"button\",{className:\"rbtn\",onClick:a,\"aria-label\":\"\\u062E\\u0631\\u0648\\u062C \\u0645\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:\"\\u2039\"}),(0,m.jsxs)(\"button\",{className:\"rinfo grow\",onClick:()=>b({k:\"info\"}),children:[(0,m.jsxs)(\"b\",{children:[i.name,i.party?(0,m.jsx)(\"span\",{className:\"pill\",style:{marginInlineStart:6},children:\"\\u062D\\u0641\\u0644\\u0629\"}):null]}),(0,m.jsxs)(\"span\",{className:\"muted\",children:[\"ID: \",i.id]})]}),(0,m.jsx)(\"button\",{className:\"rbtn\",onClick:()=>b({k:\"info\"}),\"aria-label\":\"\\u0627\\u0644\\u0642\\u0627\\u0626\\u0645\\u0629\",children:\"\\u22EE\"})]}),(0,m.jsxs)(\"div\",{className:\"chips\",children:[(0,m.jsxs)(\"span\",{className:\"chip\",children:[\"\\u{1F465} \",i.members.length]}),(0,m.jsxs)(\"span\",{className:\"chip\",children:[\"LV.\",i.level]}),(0,m.jsxs)(\"span\",{className:\"chip\",children:[\"\\u{1F3C6} \",i.total]}),i.party&&(0,m.jsx)(\"span\",{className:\"chip gold\",children:i.party.title})]}),!r&&(0,m.jsx)(\"p\",{className:\"card\",role:\"status\",style:{color:\"var(--color-warning)\",margin:\"0 12px\"},children:\"\\u0627\\u0646\\u0642\\u0637\\u0639 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644\\u060C \\u0646\\u062D\\u0627\\u0648\\u0644 \\u0627\\u0644\\u0631\\u062C\\u0648\\u0639\\u2026\"}),(0,m.jsx)(\"div\",{ref:_}),!i.game&&!i.lobby&&(0,m.jsxs)(\"section\",{className:\"seats\",\"aria-label\":\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F\",children:[(0,m.jsx)(\"div\",{className:\"hostseat\",children:(0,m.jsxs)(\"button\",{className:\"seat2\",onClick:()=>Na?b({k:\"member\",uid:$n}):rt===\"owner\"?ka(0):n(\"\\u0645\\u0642\\u0639\\u062F \\u0627\\u0644\\u0645\\u0630\\u064A\\u0639 \\u0644\\u0644\\u0645\\u0627\\u0644\\u0643.\"),children:[Na?(0,m.jsx)(Ll,{name:Na.name,rk:Na.rk,size:64,speaking:!0}):(0,m.jsx)(\"span\",{className:\"avatar empty\",style:{width:72,height:72},children:\"\\u{1F399}\\uFE0F\"}),(0,m.jsxs)(\"span\",{className:\"sname\",children:[(0,m.jsx)(\"span\",{className:\"pill\",children:\"\\u0645\\u0630\\u064A\\u0639\"}),\" \",Na?Na.name:\"\"]}),Na&&(0,m.jsxs)(\"span\",{className:\"hrt\",children:[i.hearts[$n]||0,\" \\u2764\"]})]})}),(0,m.jsx)(\"div\",{className:\"seatgrid\",children:[1,2,3,4,5,6,7,8].map(T=>(0,m.jsx)(Xm,{n:T},T))})]}),i.lobby&&(0,m.jsx)(gg,{lobby:i.lobby,user:l,canMod:Mt,nameOf:Co,send:z}),i.game&&(0,m.jsx)(bg,{state:i,user:l,canMod:Mt,nameOf:Co,send:z}),(0,m.jsxs)(\"section\",{className:\"rchat\",\"aria-label\":\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",\"aria-live\":\"polite\",children:[(0,m.jsxs)(\"div\",{className:\"msg sys\",children:[(0,m.jsx)(\"b\",{children:\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),\" \",i.notice||\"\\u0645\\u0631\\u062D\\u0628\\u064B\\u0627 \\u0628\\u0643\\u0645. \\u0627\\u062D\\u062A\\u0631\\u0645\\u0648\\u0627 \\u0627\\u0644\\u062C\\u0645\\u064A\\u0639 \\u0648\\u0627\\u0633\\u062A\\u0645\\u062A\\u0639\\u0648\\u0627.\"]}),i.chat.map((T,B)=>{let rl=wt(T.id);return(0,m.jsxs)(\"div\",{className:\"msg\",children:[rl&&(0,m.jsx)(we,{n:rl.lv}),\" \",(0,m.jsx)(\"b\",{children:T.name}),\" \",T.text]},B)})]}),(0,m.jsx)(\"div\",{className:\"fxline\",children:D.map(T=>(0,m.jsxs)(\"div\",{className:\"fxrow\",children:[T.g.e,\" \",(0,m.jsx)(\"b\",{children:T.fromName}),\" \\u0623\\u0631\\u0633\\u0644 \\u0625\\u0644\\u0649 \",(0,m.jsx)(\"b\",{children:T.toName}),\" \\xD7\",T.qty]},T.key))}),D.filter(T=>T.g.tier>=2).slice(-1).map(T=>(0,m.jsxs)(\"div\",{className:`fxbig t${T.g.tier}`,\"aria-hidden\":\"true\",children:[(0,m.jsx)(\"span\",{children:T.g.e}),T.g.tier===3&&(0,m.jsx)(\"small\",{children:T.g.n})]},T.key)),D.filter(T=>T.g.tier===1).slice(-3).map(T=>(0,m.jsx)(\"div\",{className:\"fxsm\",\"aria-hidden\":\"true\",children:T.g.e},T.key)),(0,m.jsxs)(\"footer\",{className:\"rbar\",children:[(0,m.jsx)(\"button\",{className:\"gbtn\",onClick:()=>b({k:\"gift\",to:i.stage.filter(T=>T!==l.id)[0]||\"all\"}),\"aria-label\":\"\\u0647\\u062F\\u064A\\u0629\",children:\"\\u{1F381}\"}),(0,m.jsx)(\"button\",{className:\"rbtn\",onClick:()=>b({k:\"games\"}),\"aria-label\":\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\",children:\"\\u{1F3AE}\"}),(0,m.jsx)(\"button\",{className:`rbtn ${Qe?\"on\":\"\"}`,onClick:()=>ka(),\"aria-label\":\"\\u0627\\u0644\\u0645\\u0627\\u064A\\u0643\",children:Qe?\"\\u{1F399}\\uFE0F\":\"\\u{1F507}\"}),(0,m.jsx)(\"form\",{className:\"grow row\",onSubmit:wm,children:(0,m.jsx)(\"input\",{\"aria-label\":\"\\u0631\\u0633\\u0627\\u0644\\u0629\",value:f,maxLength:300,onChange:T=>s(T.target.value),placeholder:\"\\u0627\\u062F\\u062E\\u0644 \\u0627\\u0644\\u0646\\u0635 \\u0647\\u0646\\u0627\"})})]}),p&&(0,m.jsx)(\"div\",{className:\"scrim\",onClick:Nt}),p?.k===\"info\"&&(0,m.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":\"\\u0645\\u0639\\u0644\\u0648\\u0645\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:[(0,m.jsx)(\"div\",{className:\"grab\"}),(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsx)(\"h2\",{className:\"grow\",children:\"\\u0645\\u0639\\u0644\\u0648\\u0645\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,m.jsx)(\"button\",{className:\"rbtn\",onClick:Nt,children:\"\\u2715\"})]}),(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsx)(\"div\",{className:\"roomicon\",children:i.name[0]}),(0,m.jsxs)(\"div\",{className:\"grow\",children:[(0,m.jsx)(\"b\",{children:i.name}),(0,m.jsxs)(\"div\",{className:\"muted\",children:[\"ID: \",i.id,\" \\xB7 \\u0645\\u0633\\u062A\\u0648\\u0649 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \",i.level]})]})]}),(0,m.jsx)(\"b\",{children:\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0648\\u0627\\u0644\\u0645\\u0634\\u0631\\u0641\\u0648\\u0646\"}),(0,m.jsx)(\"div\",{className:\"row\",style:{flexWrap:\"wrap\"},children:[i.ownerId,...i.mods].map(T=>{let B=wt(T);return(0,m.jsxs)(\"span\",{className:\"chip\",children:[B?B.name:\"\\u2014\",\" \\xB7 \",T===i.ownerId?\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643\":\"\\u0645\\u0634\\u0631\\u0641\"]},T)})}),(0,m.jsx)(\"b\",{children:\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),Mt?(0,m.jsx)(rg,{value:i.notice,onSave:T=>z({t:\"set-notice\",text:T})}):(0,m.jsx)(\"p\",{className:\"muted\",children:i.notice||\"\\u2014\"}),Mt&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(\"b\",{children:\"\\u062E\\u0644\\u0641\\u064A\\u0629 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,m.jsx)(\"div\",{className:\"bgs\",children:Di.map((T,B)=>(0,m.jsx)(\"button\",{className:`bgp ${i.bg===B?\"on\":\"\"}`,style:{background:T},\"aria-label\":`\\u062E\\u0644\\u0641\\u064A\\u0629 ${B+1}`,onClick:()=>z({t:\"set-bg\",bg:B})},B))})]}),rt===\"owner\"&&(0,m.jsx)(mg,{state:i,lv:Gm?.lv||1,send:z})]}),p?.k===\"games\"&&(0,m.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":\"\\u062A\\u0628\\u062F\\u064A\\u0644 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:[(0,m.jsx)(\"div\",{className:\"grab\"}),(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsx)(\"h2\",{className:\"grow\",children:\"\\u062A\\u0628\\u062F\\u064A\\u0644 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,m.jsx)(\"button\",{className:\"rbtn\",onClick:Nt,children:\"\\u2715\"})]}),!Mt&&(0,m.jsx)(\"p\",{className:\"muted\",children:\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0623\\u0648 \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641 \\u0641\\u0642\\u0637 \\u064A\\u063A\\u064A\\u0651\\u0631 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\"}),(0,m.jsxs)(\"div\",{className:\"grid2\",children:[(0,m.jsxs)(\"button\",{className:\"tile\",disabled:!Mt||!!i.game,onClick:()=>{z({t:\"lobby-close\"}),Nt()},children:[(0,m.jsx)(\"b\",{children:\"\\u063A\\u0631\\u0641\\u0629 \\u062F\\u0631\\u062F\\u0634\\u0629\"}),(0,m.jsx)(\"span\",{className:\"muted\",children:\"\\u0635\\u0648\\u062A \\u0648\\u062F\\u0631\\u062F\\u0634\\u0629\"})]}),(0,m.jsxs)(\"button\",{className:\"tile\",disabled:!Mt||!!i.game,onClick:()=>{z({t:\"lobby-open\",size:4}),Nt()},children:[(0,m.jsx)(\"b\",{children:\"\\u{1F3B2} \\u0644\\u0648\\u062F\\u0648\"}),(0,m.jsx)(\"span\",{className:\"muted\",children:\"\\u0644\\u0627\\u0639\\u0628\\u0627\\u0646 \\u0623\\u0648 \\u0623\\u0631\\u0628\\u0639\\u0629\"})]}),[\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u0628\\u0644\\u0648\\u062A\",\"\\u0643\\u064A\\u0631\\u0645\",\"\\u062F\\u0648\\u0645\\u064A\\u0646\\u0648\",\"\\u0645\\u0627\\u0641\\u064A\\u0627\"].map(T=>(0,m.jsxs)(\"button\",{className:\"tile\",disabled:!0,style:{opacity:.5},children:[(0,m.jsx)(\"b\",{children:T}),(0,m.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},T))]}),i.game&&(0,m.jsx)(\"p\",{className:\"muted\",children:\"\\u0623\\u0646\\u0647\\u0650 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629 \\u0627\\u0644\\u062C\\u0627\\u0631\\u064A\\u0629 \\u0623\\u0648\\u0644\\u064B\\u0627.\"})]}),p?.k===\"seat\"&&(0,m.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":`\\u0645\\u0642\\u0639\\u062F ${p.n}`,children:[(0,m.jsx)(\"div\",{className:\"grab\"}),(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsxs)(\"h2\",{className:\"grow\",children:[\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \",p.n]}),(0,m.jsx)(\"button\",{className:\"rbtn\",onClick:Nt,children:\"\\u2715\"})]}),!p.locked&&!Qe&&(0,m.jsx)(\"button\",{className:\"btn primary\",onClick:()=>{Nt(),ka(p.n)},children:\"\\u0627\\u0635\\u0639\\u062F \\u0625\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\"}),(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>{z({t:p.locked?\"seat-unlock\":\"seat-lock\",seat:p.n}),Nt()},children:p.locked?\"\\u{1F513} \\u0627\\u0641\\u062A\\u062D \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\":\"\\u{1F512} \\u0627\\u0642\\u0641\\u0644 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\"})]}),J&&(0,m.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":J.name,children:[(0,m.jsx)(\"div\",{className:\"grab\"}),(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsx)(\"h2\",{className:\"grow\",children:J.name}),(0,m.jsx)(\"button\",{className:\"rbtn\",onClick:Nt,children:\"\\u2715\"})]}),(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsx)(Ll,{name:J.name,rk:J.rk,size:64}),(0,m.jsxs)(\"div\",{className:\"grow\",children:[(0,m.jsx)(we,{n:J.lv}),\" \",(0,m.jsx)(\"span\",{className:\"pill\",children:Jn(J.rk)}),(0,m.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641: \",J.pid]})]})]}),J.id!==l.id&&(0,m.jsx)(\"button\",{className:\"btn primary\",onClick:()=>b({k:\"gift\",to:J.id}),children:\"\\u{1F381} \\u0623\\u0631\\u0633\\u0644 \\u0647\\u062F\\u064A\\u0629\"}),Mt&&J.id!==l.id&&!i.stage.includes(J.id)&&(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>{z({t:\"mic-invite\",target:J.id}),Nt(),n(\"\\u0623\\u064F\\u0631\\u0633\\u0644\\u062A \\u0627\\u0644\\u062F\\u0639\\u0648\\u0629.\")},children:\"\\u{1F399}\\uFE0F \\u062F\\u0639\\u0648\\u0629 \\u0644\\u0644\\u0645\\u0627\\u064A\\u0643\"}),Mt&&i.stage.includes(J.id)&&J.id!==l.id&&(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>{z({t:\"stage-remove\",target:J.id}),Nt()},children:\"\\u0623\\u0646\\u0632\\u0644\\u0647 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\"}),J.id===l.id&&Qe&&(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>{ka(),Nt()},children:\"\\u0627\\u0646\\u0632\\u0644 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\"}),Mt&&J.id!==l.id&&J.id!==i.ownerId&&(0,m.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{z({t:\"kick\",target:J.id,minutes:10}),Nt()},children:\"\\u0637\\u0631\\u062F 10 \\u062F\\u0642\\u0627\\u0626\\u0642\"}),rt===\"owner\"&&J.id!==l.id&&(0,m.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{confirm(\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645 \\u0644\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0634\\u062E\\u0635\\u061F\")&&(z({t:\"kick\",target:J.id,minutes:\"perm\"}),Nt())},children:\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645\"}),rt===\"owner\"&&J.id!==l.id&&(i.mods.includes(J.id)?(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>{z({t:\"mod-remove\",target:J.id}),Nt()},children:\"\\u0625\\u0632\\u0627\\u0644\\u0629 \\u0627\\u0644\\u0625\\u0634\\u0631\\u0627\\u0641\"}):(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>{z({t:\"mod-add\",target:J.id}),Nt()},children:\"\\u0627\\u062C\\u0639\\u0644\\u0647 \\u0645\\u0634\\u0631\\u0641\\u064B\\u0627\"}))]}),p?.k===\"gift\"&&(0,m.jsx)(pg,{state:i,user:l,pearls:S,to:p.to,close:Nt,send:z,charge:()=>b({k:\"charge\"})}),p?.k===\"charge\"&&(0,m.jsx)(vg,{user:l,close:()=>{b({k:\"gift\",to:\"all\"}),M()}}),y&&(0,m.jsx)(\"div\",{className:\"modal\",role:\"dialog\",children:(0,m.jsxs)(\"div\",{className:\"card\",style:{display:\"grid\",gap:10,background:\"var(--color-surface)\"},children:[(0,m.jsxs)(\"b\",{children:[\"\\u062A\\u0645\\u062A \\u062F\\u0639\\u0648\\u062A\\u0643 \\u0644\\u0644\\u0635\\u0639\\u0648\\u062F \\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643 (\",y,\")\\u060C \\u0647\\u0644 \\u0623\\u0646\\u062A \\u0645\\u0648\\u0627\\u0641\\u0642\\u061F\"]}),(0,m.jsx)(\"button\",{className:\"btn primary\",onClick:()=>{A(null),ka()},children:\"\\u062A\\u0623\\u0643\\u064A\\u062F\"}),(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>A(null),children:\"\\u0631\\u0641\\u0636\"})]})}),u&&(0,m.jsx)(\"div\",{className:\"toast\",role:\"alert\",children:u})]})}function rg({value:t,onSave:l}){let[a,e]=(0,K.useState)(t||\"\");return(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsx)(\"input\",{\"aria-label\":\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",value:a,maxLength:200,onChange:n=>e(n.target.value)}),(0,m.jsx)(\"button\",{className:\"btn primary\",onClick:()=>l(a),children:\"\\u062D\\u0641\\u0638\"})]})}function mg({state:t,lv:l,send:a}){let[e,n]=(0,K.useState)(\"\");return l<10?(0,m.jsxs)(\"p\",{className:\"muted\",children:[\"\\xAB\\u0627\\u0644\\u062D\\u0641\\u0644\\u0627\\u062A\\xBB: \\u0625\\u0642\\u0627\\u0645\\u0629 \\u062D\\u0641\\u0644\\u0629 \\u062F\\u0627\\u062E\\u0644 \\u063A\\u0631\\u0641\\u062A\\u0643 \\u062A\\u062A\\u0637\\u0644\\u0628 \\u0645\\u0633\\u062A\\u0648\\u0649 10 \\u0641\\u0645\\u0627 \\u0641\\u0648\\u0642 (\\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \",l,\").\"]}):t.party?(0,m.jsxs)(\"div\",{className:\"card\",children:[(0,m.jsxs)(\"b\",{children:[\"\\u062D\\u0641\\u0644\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629: \",t.party.title]}),(0,m.jsx)(\"button\",{className:\"btn danger\",style:{marginTop:8},onClick:()=>a({t:\"party-end\"}),children:\"\\u0625\\u0646\\u0647\\u0627\\u0621 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\"})]}):(0,m.jsxs)(\"div\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,m.jsx)(\"b\",{children:\"\\u0625\\u0642\\u0627\\u0645\\u0629 \\u062D\\u0641\\u0644\\u0629\"}),(0,m.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\",placeholder:\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\",maxLength:40,value:e,onChange:u=>n(u.target.value)}),(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsx)(\"button\",{className:\"btn primary grow\",onClick:()=>a({t:\"party-start\",title:e,minutes:0}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0622\\u0646\"}),(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>a({t:\"party-start\",title:e,minutes:30}),children:\"\\u0628\\u0639\\u062F 30 \\u062F\"}),(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>a({t:\"party-start\",title:e,minutes:60}),children:\"\\u0628\\u0639\\u062F \\u0633\\u0627\\u0639\\u0629\"})]}),t.plan&&(0,m.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0645\\u062C\\u062F\\u0648\\u0644\\u0629: \",t.plan.title]})]})}function pg({state:t,user:l,pearls:a,to:e,close:n,send:u,charge:i}){let[c,f]=(0,K.useState)(0),[s,p]=(0,K.useState)(\"rose\"),[b,r]=(0,K.useState)(1),[g,S]=(0,K.useState)(e),x=je.filter(y=>!c||y.tier===c),D=t.stage.filter(y=>y!==l.id),v=D.length?D:t.members.filter(y=>y.id!==l.id).map(y=>y.id),d=y=>t.members.find(A=>A.id===y)?.name||\"\\u061F\",h=je.find(y=>y.id===s);return(0,m.jsxs)(\"div\",{className:\"sheet dark\",role:\"dialog\",\"aria-label\":\"\\u0625\\u0631\\u0633\\u0627\\u0644 \\u0647\\u062F\\u064A\\u0629\",children:[(0,m.jsx)(\"div\",{className:\"grab\"}),(0,m.jsxs)(\"div\",{className:\"row\",style:{overflowX:\"auto\"},children:[(0,m.jsx)(\"span\",{className:\"muted\",children:\"\\u0625\\u0644\\u0649\"}),(0,m.jsx)(\"button\",{className:`rcp ${g===\"all\"?\"on\":\"\"}`,onClick:()=>S(\"all\"),children:\"\\u0627\\u0644\\u0643\\u0644\"}),v.map(y=>(0,m.jsxs)(\"button\",{className:`rcp ${g===y?\"on\":\"\"}`,onClick:()=>S(y),children:[(0,m.jsx)(Ll,{name:d(y),size:36,rk:t.members.find(A=>A.id===y)?.rk}),(0,m.jsx)(\"small\",{children:d(y)})]},y))]}),(0,m.jsx)(\"div\",{className:\"seg4\",style:{gridTemplateColumns:\"repeat(4,1fr)\"},children:[\"\\u0634\\u0627\\u0626\\u0639\",\"\\u0628\\u0633\\u064A\\u0637\\u0629\",\"\\u0645\\u062A\\u0648\\u0633\\u0637\\u0629\",\"\\u0643\\u0628\\u064A\\u0631\\u0629\"].map((y,A)=>(0,m.jsx)(\"button\",{className:c===A?\"on\":\"\",onClick:()=>f(A),children:y},y))}),(0,m.jsx)(\"div\",{className:\"ggrid\",children:x.map(y=>(0,m.jsxs)(\"button\",{className:`gi ${s===y.id?\"on\":\"\"}`,onClick:()=>p(y.id),children:[(0,m.jsx)(\"span\",{style:{fontSize:34},children:y.e}),(0,m.jsx)(\"b\",{children:y.n}),(0,m.jsxs)(\"span\",{className:\"muted\",children:[y.p,\" \\u{1F48E}\"]}),y.tier===3&&(0,m.jsx)(\"i\",{className:\"tag\",children:\"\\u0643\\u0628\\u064A\\u0631\\u0629\"})]},y.id))}),(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsxs)(\"button\",{className:\"btn primary\",disabled:!g||g!==\"all\"&&!v.includes(g)||!v.length,onClick:()=>u({t:\"gift\",gift:s,to:g,qty:b}),children:[\"\\u0625\\u0631\\u0633\\u0627\\u0644 \",h.e]}),(0,m.jsx)(\"select\",{\"aria-label\":\"\\u0627\\u0644\\u0643\\u0645\\u064A\\u0629\",value:b,onChange:y=>r(Number(y.target.value)),className:\"qty\",children:[1,5,10,20,50].map(y=>(0,m.jsx)(\"option\",{value:y,children:y},y))}),(0,m.jsx)(\"span\",{className:\"grow\"}),(0,m.jsxs)(\"button\",{className:\"btn\",onClick:i,children:[\"\\u0634\\u062D\\u0646 \\u2039 \",a,\" \\u{1F48E}\"]})]}),!v.length&&(0,m.jsx)(\"p\",{className:\"muted\",children:\"\\u0644\\u0627 \\u0623\\u062D\\u062F \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u0644\\u062A\\u0647\\u062F\\u064A\\u0647.\"}),(0,m.jsx)(\"button\",{className:\"btn\",onClick:n,children:\"\\u0625\\u063A\\u0644\\u0627\\u0642\"})]})}function vg({user:t,close:l}){let[a,e]=(0,K.useState)(\"\"),n=async u=>{try{await yt(\"/api/wallet/charge\",t,{amount:u}),e(`\\u062A\\u0645 \\u0634\\u062D\\u0646 ${u.toLocaleString(\"en\")} (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A)`)}catch{e(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return(0,m.jsxs)(\"div\",{className:\"sheet dark\",role:\"dialog\",\"aria-label\":\"\\u0634\\u062D\\u0646\",children:[(0,m.jsx)(\"div\",{className:\"grab\"}),(0,m.jsx)(\"h2\",{children:\"\\u0634\\u062D\\u0646 \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626 (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A: \\u0628\\u0644\\u0627 \\u0645\\u0627\\u0644 \\u062D\\u0642\\u064A\\u0642\\u064A)\"}),(0,m.jsx)(\"div\",{className:\"grid3\",children:_i.map(u=>(0,m.jsxs)(\"button\",{className:\"tile\",onClick:()=>n(u),children:[(0,m.jsx)(\"span\",{children:\"\\u{1F48E}\"}),(0,m.jsx)(\"b\",{children:u.toLocaleString(\"en\")})]},u))}),a&&(0,m.jsx)(\"p\",{role:\"status\",children:a}),(0,m.jsx)(\"button\",{className:\"btn\",onClick:l,children:\"\\u0631\\u062C\\u0648\\u0639\"})]})}function gg({lobby:t,user:l,canMod:a,nameOf:e,send:n}){let u=t.size===2?[0,2]:[0,1,2,3],i=t.seats.findIndex(c=>c===l.id);return(0,m.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12,margin:\"0 12px\"},\"aria-label\":\"\\u062A\\u062C\\u0647\\u064A\\u0632 \\u0644\\u0648\\u062F\\u0648\",children:[(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsx)(\"h2\",{className:\"grow\",children:\"\\u0644\\u0648\\u062F\\u0648\"}),a&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"lobby-open\",size:t.size===2?4:2}),children:t.size===2?\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 4 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\":\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\"}),(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"lobby-close\"}),children:\"\\u0625\\u0644\\u063A\\u0627\\u0621\"})]})]}),(0,m.jsx)(\"div\",{className:\"stage\",children:u.map(c=>{let f=t.seats[c];return(0,m.jsxs)(\"button\",{className:\"seat\",disabled:!!f&&f!==l.id,onClick:()=>f===l.id?n({t:\"stand\"}):!f&&n({t:\"sit\",seat:c}),children:[(0,m.jsx)(\"span\",{className:`avatar ${f?\"\":\"empty\"}`,style:{borderColor:Va[c]},children:f?e(f)[0]:\"+\"}),(0,m.jsx)(\"span\",{children:Ci[c]}),(0,m.jsx)(\"span\",{className:\"muted\",children:f?e(f):\"\\u0627\\u062C\\u0644\\u0633\"})]},c)})}),a&&(0,m.jsx)(\"button\",{className:\"btn primary\",disabled:u.some(c=>!t.seats[c]),onClick:()=>n({t:\"start\"}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0644\\u0639\\u0628\"}),!a&&(0,m.jsxs)(\"p\",{className:\"muted\",children:[\"\\u064A\\u0646\\u062A\\u0638\\u0631 \\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0623\\u0648 \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641 \\u0628\\u062F\\u0621 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629\",i>=0?\" \\u2014 \\u0623\\u0646\\u062A \\u062C\\u0627\\u0644\\u0633.\":\".\"]})]})}function bg({state:t,user:l,canMod:a,nameOf:e,send:n}){let{game:u}=t,i=u.engine,c=u.players[i.turn]===l.id;return(0,m.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12,margin:\"0 12px\"},\"aria-label\":\"\\u0644\\u0639\\u0628\\u0629 \\u0644\\u0648\\u062F\\u0648\",children:[(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsx)(\"h2\",{className:\"grow\",children:i.winner!==null?`\\u0641\\u0627\\u0632 ${e(u.players[i.winner])}`:`\\u062F\\u0648\\u0631 ${e(u.players[i.turn])} (${Ci[i.turn]})`}),a&&(0,m.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"end-game\"}),children:\"\\u0625\\u0646\\u0647\\u0627\\u0621\"})]}),(0,m.jsx)(Oo,{game:u,me:l.id,onMove:f=>n({t:\"move\",pawn:f})}),(0,m.jsxs)(\"div\",{className:\"row\",children:[(0,m.jsx)(\"div\",{className:\"dice\",\"aria-label\":\"\\u0627\\u0644\\u0646\\u0631\\u062F\",children:i.dice??u.last??\"\\xB7\"}),(0,m.jsx)(\"button\",{className:\"btn primary\",disabled:!c||i.phase!==\"roll\",onClick:()=>n({t:\"roll\"}),children:\"\\u0627\\u0631\\u0645\\u0650 \\u0627\\u0644\\u0646\\u0631\\u062F\"}),(0,m.jsx)(\"span\",{className:\"muted\",children:c&&i.phase===\"move\"?\"\\u0627\\u062E\\u062A\\u0631 \\u0642\\u0637\\u0639\\u0629 \\u0644\\u0644\\u062A\\u062D\\u0631\\u064A\\u0643\":c&&i.phase===\"roll\"?\"\\u062F\\u0648\\u0631\\u0643\":\"\"})]})]})}var Hi=mt(Ut(),1);function Do(){let[t,l]=(0,Ui.useState)(kn),[a,e]=(0,Ui.useState)(null),[n,u]=(0,Ui.useState)(\"\"),i=c=>{u(c),setTimeout(()=>u(\"\"),3500)};return t.name?a?(0,Hi.jsx)(_o,{id:a,user:t,onExit:()=>e(null),onJump:e,say:i,toast:n}):(0,Hi.jsx)(Cm,{user:t,setUser:l,onOpen:e,say:i,toast:n}):(0,Hi.jsx)(xo,{onDone:l})}var Ym=mt(Ut(),1);(0,qm.createRoot)(document.getElementById(\"root\")).render((0,Ym.jsx)(Do,{}));})();\n/*! Bundled license information:\n\nscheduler/cjs/scheduler.production.js:\n  (**\n   * @license React\n   * scheduler.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react.production.js:\n  (**\n   * @license React\n   * react.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom.production.js:\n  (**\n   * @license React\n   * react-dom.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom-client.production.js:\n  (**\n   * @license React\n   * react-dom-client.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react-jsx-runtime.production.js:\n  (**\n   * @license React\n   * react-jsx-runtime.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n*/\n","/app.css":":root{--color-bg: #0b0a1f;--color-bg-glow: #2a1b6b;--color-surface: #17153a;--color-surface-raised: #221f52;--color-border: #38347f;--color-border-input: #8f8bdc;--color-text: #f6f5ff;--color-text-muted: #b9b6e6;--color-accent: #ff7a59;--color-accent-2: #ffc145;--color-on-accent: #220a04;--color-danger: #ff8fa3;--color-on-danger: #2d0712;--color-success: #5ee6a8;--color-warning: #ffc145;--color-board: #120f33;--color-board-lane: #27235f;--color-player-red: #ff5d73;--color-player-green: #36e0a0;--color-player-yellow: #ffd23f;--color-player-blue: #5b8cff;--gradient-app: radial-gradient(120% 60% at 50% -10%, var(--color-bg-glow) 0%, var(--color-bg) 70%);--gradient-accent: linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%);--gradient-hero: linear-gradient(135deg, #3b2bb0 0%, #7a2fd0 55%, #d1479b 100%);--font-sans: \"IBM Plex Sans Arabic\", \"Tajawal\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif;--font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;--text-xs-size: 12px;--text-xs-line: 18px;--text-xs-weight: 500;--text-sm-size: 14px;--text-sm-line: 22px;--text-sm-weight: 400;--text-base-size: 16px;--text-base-line: 26px;--text-base-weight: 400;--text-lg-size: 20px;--text-lg-line: 30px;--text-lg-weight: 700;--text-xl-size: 28px;--text-xl-line: 38px;--text-xl-weight: 800;--text-display-size: 40px;--text-display-line: 52px;--text-display-weight: 800;--space-0: 0px;--space-1: 4px;--space-2: 8px;--space-3: 12px;--space-4: 16px;--space-5: 24px;--space-6: 32px;--space-7: 48px;--space-8: 64px;--radius-sm: 10px;--radius-md: 16px;--radius-lg: 24px;--radius-xl: 32px;--radius-pill: 999px;--shadow-card: 0 1px 0 rgba(255,255,255,.06) inset, 0 8px 24px rgba(4,3,20,.45);--shadow-pop: 0 20px 48px rgba(4,3,20,.6);--shadow-glow: 0 8px 28px rgba(255,122,89,.35);--motion-fast: .12s;--motion-base: .22s;--motion-ease: cubic-bezier(.2,.8,.2,1);--motion-pawn-step: .18s;--layout-max-width: 480px;--layout-header: 64px;--layout-tab-bar: 72px;--layout-tap-min: 44px;--layout-safe-bottom: env(safe-area-inset-bottom)}html{direction:rtl}body{background:var(--color-bg) var(--gradient-app) no-repeat;color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-base-size);line-height:var(--text-base-line)}:focus-visible{outline:2px solid var(--color-accent);outline-offset:2px}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:var(--gradient-app);color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-sm-size);line-height:var(--text-sm-line)}button,input{font:inherit;color:inherit}.app{max-width:480px;margin:0 auto;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-4);min-height:100vh}h1,h2,h3{margin:0}h1{font-size:var(--text-xl-size);line-height:var(--text-xl-line);font-weight:800}h2{font-size:var(--text-lg-size);font-weight:700}.card{background:#221f529e;border:1px solid rgba(143,139,220,.22);border-radius:var(--radius-lg);padding:var(--space-4);box-shadow:var(--shadow-card)}.btn{min-height:44px;padding:0 var(--space-4);border-radius:var(--radius-pill);border:1px solid rgba(255,255,255,.14);background:#ffffff1a;cursor:pointer;font-weight:600}.btn.primary{background:var(--gradient-accent);color:var(--color-on-accent);border:0;font-weight:700}.btn.danger{color:var(--color-danger)}.btn:disabled{opacity:.5;cursor:not-allowed}.btn:focus-visible,input:focus-visible,[role=button]:focus-visible{outline:3px solid var(--color-accent-2);outline-offset:2px}input{min-height:44px;width:100%;padding:0 var(--space-4);border-radius:var(--radius-md);border:1px solid var(--color-border-input);background:var(--color-surface)}.row{display:flex;align-items:center;gap:var(--space-3)}.grow{flex-grow:1;min-width:0}.muted{color:var(--color-text-muted);font-size:var(--text-xs-size)}.pill{font-size:11px;font-weight:700;padding:1px 8px;border-radius:var(--radius-pill);background:#ffc1452e;color:var(--color-warning)}.pill.mod{background:#5b8cff33;color:#8fb0ff}.toast{position:fixed;bottom:16px;inset-inline:16px;max-width:448px;margin:auto;background:var(--color-danger);color:var(--color-on-danger);border-radius:var(--radius-md);padding:12px 16px;font-weight:600}.stage{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--space-3);text-align:center}.seat{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:84px;font-size:12px;background:none;border:0;cursor:pointer}.avatar{width:52px;height:52px;border-radius:50%;background:var(--color-surface-raised);border:2px solid var(--color-border);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px}.avatar.speaking{border-color:var(--color-success);box-shadow:0 0 0 3px #5ee6a84d}.avatar.empty{border-style:dashed;color:var(--color-text-muted)}.chat{max-height:180px;overflow:auto;display:flex;flex-direction:column;gap:6px}.board{width:100%;height:auto;display:block;border-radius:var(--radius-lg)}.pulse{animation:pulse 1s ease-in-out infinite}@keyframes pulse{50%{r:.62;opacity:.4}}@media(prefers-reduced-motion:reduce){.pulse{animation:none}}.dice{width:64px;height:64px;border-radius:var(--radius-md);background:#fff;color:#111;font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center}.skeleton{height:64px;border-radius:var(--radius-lg);background:linear-gradient(90deg,#ffffff0d,#ffffff1f,#ffffff0d)}.tabbar{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);background:#17153aeb;backdrop-filter:blur(12px);border-top:1px solid rgba(143,139,220,.25);padding:6px 4px calc(6px + env(safe-area-inset-bottom));z-index:5}.tab{background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:52px;color:var(--color-text-muted);font-size:11px;cursor:pointer;border-radius:12px}.tab.on{color:var(--color-warning);font-weight:700}.tab:focus-visible{outline:3px solid var(--color-accent-2)}.btn.big{min-height:52px;font-size:16px}.rail{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}.trend{flex:0 0 150px;text-align:start;display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:20px;background:#221f529e;border:1px solid rgba(143,139,220,.22);cursor:pointer}.trend.first{background:linear-gradient(160deg,#3b2bb0,#7a2fd0)}.trend .pill{align-self:flex-start}.roomicon{width:48px;height:48px;border-radius:16px;background:linear-gradient(160deg,#ff5d73,#ff9a5a);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;flex-shrink:0;color:#fff}.roomcard.top{border-color:#ffc14580}.menuitem{cursor:pointer;min-height:56px;width:100%;text-align:start}.seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#ffffff0f;padding:4px;border-radius:999px}.seg button{min-height:40px;border:0;border-radius:999px;background:none;cursor:pointer;font-weight:600}.seg button.on{background:var(--gradient-accent);color:var(--color-on-accent)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.seg4{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#ffffff0f;padding:4px;border-radius:999px}.seg4 button{min-height:40px;border:0;border-radius:999px;background:none;cursor:pointer;font-weight:600}.seg4 button.on{background:var(--gradient-accent);color:var(--color-on-accent)}.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tile{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px;border-radius:20px;background:#221f529e;border:1px solid rgba(143,139,220,.22);cursor:pointer;text-align:center;min-height:96px;justify-content:center}.tile .roomicon{width:44px;height:44px}.tile.game{min-height:120px}.menuitem.gold{border-color:#ffc14580;background:#ffc14514}.roomscreen{max-width:480px;margin:0 auto;min-height:100vh;display:flex;flex-direction:column;gap:10px;padding:10px 0 84px;position:relative;overflow-x:hidden}.rtop{display:flex;align-items:center;gap:8px;padding:0 12px}.rbtn{min-width:44px;min-height:44px;border-radius:14px;border:0;background:#ffffff24;font-size:20px;cursor:pointer;color:#fff}.rbtn.on{background:#5ee6a84d}.rinfo{display:flex;flex-direction:column;align-items:flex-start;background:#ffffff1f;border:0;border-radius:16px;padding:6px 12px;cursor:pointer;color:#fff;text-align:start}.chips{display:flex;gap:6px;padding:0 12px;flex-wrap:wrap}.chip{background:#0000004d;border-radius:999px;padding:4px 10px;font-size:12px;font-weight:600}.chip.gold{background:#ffc14540;color:var(--color-warning)}.seats{padding:0 8px;display:grid;gap:8px}.hostseat{display:flex;justify-content:center}.seatgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px 4px}.seat2{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:0;color:#fff;cursor:pointer;min-height:92px;font-size:12px}.sname{display:flex;align-items:center;gap:4px;max-width:84px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.hrt{font-size:11px;background:#0000004d;border-radius:999px;padding:0 8px}.seatbtn{background:#ffffff1f;font-size:22px}.seatbtn.lockd{opacity:.7}.lvb{font-size:10px;font-weight:800;background:#5b8cff;color:#fff;border-radius:999px;padding:0 6px}.frame{position:relative;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;padding:3px;background:var(--fc)}.frame.f-1{background:none}.frame.sp{box-shadow:0 0 0 3px #5ee6a880}.frame.f0,.frame.f1,.frame.f2{border:2px solid var(--fc);background:transparent}.frame.f3{background:conic-gradient(var(--fc),#fff,var(--fc),#1d3fa8,var(--fc))}.frame.f4{background:conic-gradient(#ffd23f,#fff3b0,#c9822b,#ffd23f);box-shadow:0 0 12px #ffc14599}.frame.f5{background:conic-gradient(#ff7ad9,#ffd23f,#5b8cff,#5ee6a8,#ff7ad9);box-shadow:0 0 16px #ff7ad9b3;animation:spin 6s linear infinite}.frame.f5 .avatar{animation:spin 6s linear infinite reverse}@keyframes spin{to{transform:rotate(360deg)}}.wing{position:absolute;top:30%;width:14px;height:22px;background:var(--fc);opacity:.85;border-radius:60% 0}.wing.l{left:-10px;transform:rotate(-20deg)}.wing.r{right:-10px;transform:scaleX(-1) rotate(-20deg)}.crown{position:absolute;top:-14px;font-size:16px;font-style:normal}.rchat{margin:0 12px;display:flex;flex-direction:column;gap:6px;max-height:210px;overflow:auto;flex-grow:1}.msg{background:#00000059;border-radius:14px;padding:6px 10px;width:fit-content;max-width:92%}.msg.sys{background:#ffffff24}.rbar{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;display:flex;align-items:center;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));z-index:6}.rbar input{border-radius:999px;background:#ffffff29;border:0}.gbtn{width:48px;height:48px;border-radius:50%;border:0;font-size:22px;background:linear-gradient(135deg,#7a2fd0,#ff5d73,#ffc145);cursor:pointer}.scrim{position:fixed;inset:0;background:#00000080;z-index:8}.sheet{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;background:#f7f2fb;color:#2a1b3d;border-radius:28px 28px 0 0;padding:12px 16px 20px;display:grid;gap:10px;z-index:9;max-height:82vh;overflow:auto}.sheet.dark{background:#17153a;color:var(--color-text)}.sheet .muted{color:#7a6b8f}.sheet.dark .muted{color:var(--color-text-muted)}.sheet input,.sheet select{background:#fff;color:#2a1b3d;border:1px solid #cdbfe0}.sheet.dark input,.sheet.dark select{background:var(--color-surface);color:var(--color-text)}.sheet .btn{border:1px solid #cdbfe0;background:#fff;color:#2a1b3d}.sheet .btn.primary{background:var(--gradient-accent);color:var(--color-on-accent);border:0}.sheet.dark .btn{background:#ffffff1a;color:#fff;border-color:#ffffff24}.sheet .tile{background:#fff;border-color:#e3d8f0;color:#2a1b3d}.sheet.dark .tile{background:#ffffff0f;color:#fff}.sheet .card{background:#fff;border-color:#e3d8f0;box-shadow:none}.grab{width:40px;height:4px;border-radius:99px;background:#bba9d1;justify-self:center}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bgs{display:flex;gap:8px}.bgp{width:44px;height:44px;border-radius:12px;border:2px solid transparent;cursor:pointer}.bgp.on{border-color:#ffc145}.rcp{display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:1px solid transparent;border-radius:14px;padding:4px 8px;color:inherit;cursor:pointer;flex:0 0 auto;font-size:11px}.rcp.on{border-color:var(--color-warning);background:#ffc14526}.ggrid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.gi{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px;border-radius:14px;border:1px solid transparent;background:#ffffff0d;cursor:pointer;color:inherit;font-size:12px}.gi.on{border-color:var(--color-warning);background:#ffc1451f}.tag{position:absolute;top:2px;inset-inline-start:2px;font-size:9px;background:#7a2fd0;color:#fff;border-radius:6px;padding:0 4px;font-style:normal}.qty{min-height:44px;border-radius:12px;padding:0 8px;width:70px}.modal{position:fixed;inset:0;display:grid;place-items:center;background:#0000008c;z-index:12;padding:24px}.fxline{position:absolute;top:150px;inset-inline:12px;display:grid;gap:4px;pointer-events:none;z-index:7}.fxrow{background:#00000073;border-radius:999px;padding:4px 12px;width:fit-content;animation:slide .4s ease-out}@keyframes slide{0%{transform:translate(40px);opacity:0}}.fxsm{position:absolute;bottom:90px;inset-inline-start:50%;font-size:40px;pointer-events:none;z-index:7;animation:floatup 2.2s ease-out forwards}@keyframes floatup{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}to{transform:translateY(-320px) scale(1.2);opacity:0}}.fxbig{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;z-index:7;text-align:center}.fxbig span{font-size:120px;animation:pop 4s ease-out forwards;filter:drop-shadow(0 0 30px rgba(255,193,69,.8))}.fxbig.t3{background:radial-gradient(circle,rgba(255,193,69,.25),transparent 70%);animation:shake 7s ease-out forwards}.fxbig.t3 span{font-size:260px;animation:rise 7s ease-out forwards}.fxbig small{position:absolute;bottom:30%;font-size:28px;font-weight:800;color:#ffd23f;text-shadow:0 2px 12px #000}@keyframes pop{0%{transform:scale(.2);opacity:0}20%{transform:scale(1.2);opacity:1}80%{opacity:1}to{transform:scale(1);opacity:0}}@keyframes rise{0%{transform:translateY(60vh) scale(.3);opacity:0}25%{transform:translateY(0) scale(1.1);opacity:1}85%{opacity:1}to{transform:translateY(-10vh) scale(1.3);opacity:0}}@keyframes shake{0%,30%{transform:translate(0)}35%{transform:translate(-6px)}40%{transform:translate(6px)}45%{transform:translate(-4px)}50%,to{transform:none}}.bigbar{position:fixed;top:0;inset-inline:0;max-width:480px;margin:0 auto;z-index:20;border:0;background:linear-gradient(90deg,#7a2fd0,#ff5d73,#ffc145);color:#fff;font-weight:700;padding:8px 12px;cursor:pointer;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;animation:slide .4s}@media(prefers-reduced-motion:reduce){.fxsm,.fxbig span,.fxbig.t3,.frame.f5,.frame.f5 .avatar{animation:none}}.bar{height:10px;border-radius:99px;background:#ffffff1f;overflow:hidden}.bar>i{display:block;height:100%;background:var(--gradient-accent)}.rankcard{border-radius:20px;padding:16px;border:1px solid rgba(255,255,255,.2);display:grid;gap:8px}\n"};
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
  return { uid: p.sub, provider: p.firebase?.sign_in_provider || "unknown", phone: p.phone_number || null };
}

// db.js
import { DatabaseSync } from "node:sqlite";
import { createHash, timingSafeEqual } from "node:crypto";
import crypto from "node:crypto";
var h = (s) => createHash("sha256").update(String(s)).digest();
function openDb(file = process.env.DB_FILE || "data.sqlite") {
  const db2 = new DatabaseSync(file);
  db2.exec(`create table if not exists users(id text primary key, name text not null, secret_hash blob not null, created_at integer not null);
           create table if not exists identities(provider_uid text primary key, user_id text not null, provider text not null, created_at integer not null);
           create table if not exists sessions(user_id text not null, secret_hash blob not null, created_at integer not null);
           create table if not exists rooms(id text primary key, name text not null, owner_id text not null, owner_name text not null, mods text not null default '[]', banned text not null default '[]');`);
  db2.exec(`create table if not exists families(id integer primary key autoincrement, name text unique not null, owner_id text not null, points integer not null default 0, created_at integer not null);
           create table if not exists family_members(user_id text primary key, family_id integer not null);`);
  for (const col of ["banned integer not null default 0", "last_seen integer", "pearls integer not null default 0", "charged integer not null default 0", "sent integer not null default 0", "received integer not null default 0", "points integer not null default 0", "pub_id text", "id_changed integer"]) {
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
    profile(id) {
      const u = getUser.get(id);
      if (!u) return null;
      return { id, name: u.name, pubId: pubId(id), pearls: u.pearls, charged: u.charged, sent: u.sent, received: u.received, points: u.points, idChanged: u.id_changed || 0 };
    },
    charge(id, n) {
      db2.prepare("update users set pearls=pearls+?, charged=charged+? where id=?").run(n, n, id);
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
    joinFamily(uid, fid) {
      if (!db2.prepare("select 1 from families where id=?").get(fid)) return false;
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
      return db2.prepare("select u.id,u.name from users u join family_members m on m.user_id=u.id where m.family_id=?").all(fid);
    },
    close() {
      db2.close();
    }
  };
}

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
  { n: "\u0641\u0627\u0631\u0633", at: 1e3, c: "#cfd6e6" },
  { n: "\u0646\u0642\u064A\u0628", at: 5e3, c: "#d08a4a" },
  { n: "\u0642\u0627\u0626\u062F", at: 2e4, c: "#36e0a0" },
  { n: "\u0623\u0645\u064A\u0631", at: 1e5, c: "#5b8cff" },
  { n: "\u0633\u0644\u0637\u0627\u0646", at: 5e5, c: "#ffc145" },
  { n: "\u0645\u0644\u0643", at: 2e6, c: "#ff7ad9" }
];
var rankIdx = (charged) => {
  let i = -1;
  RANKS.forEach((r, k) => {
    if (charged >= r.at) i = k;
  });
  return i;
};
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
    count: r.members.size,
    stage: r.stage.length,
    playing: !!r.game,
    party: r.party ? r.party.title : null,
    plan: r.plan && r.plan.at > Date.now() ? r.plan : null,
    level: roomLv(r)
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
    members: [...r.members.values()].map((m) => ({ id: m.user.id, name: m.user.name, lv: m.user.lv || 1, rk: m.user.rk ?? -1, pid: m.user.pid || "" })),
    stage: r.stage,
    pos: r.pos,
    locked: [...r.locked],
    hearts: r.hearts,
    bg: r.bg,
    notice: r.notice,
    party: r.party,
    plan: r.plan,
    level: roomLv(r),
    total: r.total,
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
      return "state";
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
        save(r);
      } else r.kicked.set(t, now + Math.min(Math.max(Number(msg.minutes) || 10, 1), 1440) * 6e4);
      return { kick: t };
    }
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
      return "state";
    }
    case "lobby-close":
      if (!canMod(r, uid)) return "forbidden";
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
    if (b.length > 4096) req.destroy();
  });
  req.on("end", () => {
    try {
      ok(JSON.parse(b || "{}"));
    } catch {
      ok({});
    }
  });
});
var profileOf = (id) => {
  const p = db.profile(id);
  if (!p) return null;
  const admin = ADMINS.has(id);
  const xp = xpOf(p.sent, p.charged);
  const lv = Math.max(levelOf(xp), admin ? 10 : 1);
  const fam = db.familyOf(id);
  return { ...p, admin, xp, lv, lvFrom: xpForLevel(lv), lvTo: xpForLevel(lv + 1), rk: rankIdx(p.charged), idMin: minIdLen(p.charged), family: fam ? { id: fam.id, name: fam.name } : null };
};
var refresh = (u) => {
  const p = profileOf(u.id);
  if (p) {
    u.lv = p.lv;
    u.rk = p.rk;
    u.pid = p.pubId;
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
  if (url === "/api/wallet/charge") {
    const n = Number(body.amount);
    if (!TEST || !PACKS.includes(n)) return json(res, 400, { error: "bad-pack" });
    db.charge(me.id, n);
    return json(res, 200, profileOf(me.id));
  }
  if (url === "/api/me/id") {
    const p = profileOf(me.id);
    const v = String(body.id || "").trim();
    const lo = p.idMin;
    if (!lo) return json(res, 403, { error: "need-charge" });
    if (!/^[1-9]\d{3,7}$/.test(v) || v.length < lo) return json(res, 400, { error: "bad-id", min: lo });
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
  if (url === "/api/family/join") return json(res, db.joinFamily(me.id, Number(body.id)) ? 200 : 404, { ok: true });
  if (url === "/api/family/leave") {
    db.leaveFamily(me.id);
    return json(res, 200, { ok: true });
  }
  if (url === "/api/family/members") {
    const f = db.familyOf(me.id);
    return json(res, 200, f ? { ...f, members: db.familyMembers(f.id) } : null);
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
  if (req.url.split("?")[0] === "/api/me" || req.url.startsWith("/api/me/") || req.url.startsWith("/api/wallet") || req.url.startsWith("/api/ranks") || req.url.startsWith("/api/famil") || req.url.startsWith("/api/family") || req.url.startsWith("/api/admin/")) return api(req, res);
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
        const clean = String(name || "").trim().slice(0, 20);
        const u = db.login(who.uid, who.provider, clean, secret, crypto2.randomUUID());
        if (!u) return json(res, 200, { needName: true });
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
      const r = createRoom(user, msg.name);
      return send(ws, { t: "created", id: r.id });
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
      const targets = msg.to === "all" ? room.stage.filter((x) => x !== user.id) : [String(msg.to)];
      const valid = targets.filter((t) => room.members.has(t) && t !== user.id);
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
