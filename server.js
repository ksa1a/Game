import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url); globalThis.__ASSETS__ = {"/index.html":"<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<title>قيم بيس</title>\n<link href=\"https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">\n</head>\n<body><div id=\"root\"></div><link rel=\"stylesheet\" href=\"/app.css\"><script src=\"/app.js\"></script></body>\n</html>\n","/app.js":"(()=>{var Fm=Object.create;var qo=Object.defineProperty;var Im=Object.getOwnPropertyDescriptor;var Pm=Object.getOwnPropertyNames;var t1=Object.getPrototypeOf,a1=Object.prototype.hasOwnProperty;var ya=(t,a)=>()=>{try{return a||t((a={exports:{}}).exports,a),a.exports}catch(l){throw a=0,l}};var l1=(t,a,l,e)=>{if(a&&typeof a==\"object\"||typeof a==\"function\")for(let n of Pm(a))!a1.call(t,n)&&n!==l&&qo(t,n,{get:()=>a[n],enumerable:!(e=Im(a,n))||e.enumerable});return t};var gt=(t,a,l)=>(l=t!=null?Fm(t1(t)):{},l1(a||!t||!t.__esModule?qo(l,\"default\",{value:t,enumerable:!0}):l,t));var Jo=ya(et=>{\"use strict\";function Xu(t,a){var l=t.length;t.push(a);t:for(;0<l;){var e=l-1>>>1,n=t[e];if(0<li(n,a))t[e]=a,t[l]=n,l=e;else break t}}function xa(t){return t.length===0?null:t[0]}function ni(t){if(t.length===0)return null;var a=t[0],l=t.pop();if(l!==a){t[0]=l;t:for(var e=0,n=t.length,i=n>>>1;e<i;){var u=2*(e+1)-1,c=t[u],f=u+1,s=t[f];if(0>li(c,l))f<n&&0>li(s,c)?(t[e]=s,t[f]=l,e=f):(t[e]=c,t[u]=l,e=u);else if(f<n&&0>li(s,l))t[e]=s,t[f]=l,e=f;else break t}}return a}function li(t,a){var l=t.sortIndex-a.sortIndex;return l!==0?l:t.id-a.id}et.unstable_now=void 0;typeof performance==\"object\"&&typeof performance.now==\"function\"?(Yo=performance,et.unstable_now=function(){return Yo.now()}):(ju=Date,jo=ju.now(),et.unstable_now=function(){return ju.now()-jo});var Yo,ju,jo,Oa=[],$a=[],e1=1,la=null,Dt=3,Lu=!1,$e=!1,Fe=!1,Zu=!1,Xo=typeof setTimeout==\"function\"?setTimeout:null,Lo=typeof clearTimeout==\"function\"?clearTimeout:null,Go=typeof setImmediate<\"u\"?setImmediate:null;function ei(t){for(var a=xa($a);a!==null;){if(a.callback===null)ni($a);else if(a.startTime<=t)ni($a),a.sortIndex=a.expirationTime,Xu(Oa,a);else break;a=xa($a)}}function Vu(t){if(Fe=!1,ei(t),!$e)if(xa(Oa)!==null)$e=!0,ae||(ae=!0,te());else{var a=xa($a);a!==null&&Ku(Vu,a.startTime-t)}}var ae=!1,Ie=-1,Zo=5,Vo=-1;function Ko(){return Zu?!0:!(et.unstable_now()-Vo<Zo)}function Gu(){if(Zu=!1,ae){var t=et.unstable_now();Vo=t;var a=!0;try{t:{$e=!1,Fe&&(Fe=!1,Lo(Ie),Ie=-1),Lu=!0;var l=Dt;try{a:{for(ei(t),la=xa(Oa);la!==null&&!(la.expirationTime>t&&Ko());){var e=la.callback;if(typeof e==\"function\"){la.callback=null,Dt=la.priorityLevel;var n=e(la.expirationTime<=t);if(t=et.unstable_now(),typeof n==\"function\"){la.callback=n,ei(t),a=!0;break a}la===xa(Oa)&&ni(Oa),ei(t)}else ni(Oa);la=xa(Oa)}if(la!==null)a=!0;else{var i=xa($a);i!==null&&Ku(Vu,i.startTime-t),a=!1}}break t}finally{la=null,Dt=l,Lu=!1}a=void 0}}finally{a?te():ae=!1}}}var te;typeof Go==\"function\"?te=function(){Go(Gu)}:typeof MessageChannel<\"u\"?(Qu=new MessageChannel,Qo=Qu.port2,Qu.port1.onmessage=Gu,te=function(){Qo.postMessage(null)}):te=function(){Xo(Gu,0)};var Qu,Qo;function Ku(t,a){Ie=Xo(function(){t(et.unstable_now())},a)}et.unstable_IdlePriority=5;et.unstable_ImmediatePriority=1;et.unstable_LowPriority=4;et.unstable_NormalPriority=3;et.unstable_Profiling=null;et.unstable_UserBlockingPriority=2;et.unstable_cancelCallback=function(t){t.callback=null};et.unstable_forceFrameRate=function(t){0>t||125<t?console.error(\"forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported\"):Zo=0<t?Math.floor(1e3/t):5};et.unstable_getCurrentPriorityLevel=function(){return Dt};et.unstable_next=function(t){switch(Dt){case 1:case 2:case 3:var a=3;break;default:a=Dt}var l=Dt;Dt=a;try{return t()}finally{Dt=l}};et.unstable_requestPaint=function(){Zu=!0};et.unstable_runWithPriority=function(t,a){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var l=Dt;Dt=t;try{return a()}finally{Dt=l}};et.unstable_scheduleCallback=function(t,a,l){var e=et.unstable_now();switch(typeof l==\"object\"&&l!==null?(l=l.delay,l=typeof l==\"number\"&&0<l?e+l:e):l=e,t){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=l+n,t={id:e1++,callback:a,priorityLevel:t,startTime:l,expirationTime:n,sortIndex:-1},l>e?(t.sortIndex=l,Xu($a,t),xa(Oa)===null&&t===xa($a)&&(Fe?(Lo(Ie),Ie=-1):Fe=!0,Ku(Vu,l-e))):(t.sortIndex=n,Xu(Oa,t),$e||Lu||($e=!0,ae||(ae=!0,te()))),t};et.unstable_shouldYield=Ko;et.unstable_wrapCallback=function(t){var a=Dt;return function(){var l=Dt;Dt=a;try{return t.apply(this,arguments)}finally{Dt=l}}}});var $o=ya((Rg,Wo)=>{\"use strict\";Wo.exports=Jo()});var cs=ya(U=>{\"use strict\";var $u=Symbol.for(\"react.transitional.element\"),n1=Symbol.for(\"react.portal\"),i1=Symbol.for(\"react.fragment\"),u1=Symbol.for(\"react.strict_mode\"),c1=Symbol.for(\"react.profiler\"),f1=Symbol.for(\"react.consumer\"),o1=Symbol.for(\"react.context\"),s1=Symbol.for(\"react.forward_ref\"),r1=Symbol.for(\"react.suspense\"),d1=Symbol.for(\"react.memo\"),as=Symbol.for(\"react.lazy\"),m1=Symbol.for(\"react.activity\"),Fo=Symbol.iterator;function p1(t){return t===null||typeof t!=\"object\"?null:(t=Fo&&t[Fo]||t[\"@@iterator\"],typeof t==\"function\"?t:null)}var ls={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},es=Object.assign,ns={};function ee(t,a,l){this.props=t,this.context=a,this.refs=ns,this.updater=l||ls}ee.prototype.isReactComponent={};ee.prototype.setState=function(t,a){if(typeof t!=\"object\"&&typeof t!=\"function\"&&t!=null)throw Error(\"takes an object of state variables to update or a function which returns an object of state variables.\");this.updater.enqueueSetState(this,t,a,\"setState\")};ee.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,\"forceUpdate\")};function is(){}is.prototype=ee.prototype;function Fu(t,a,l){this.props=t,this.context=a,this.refs=ns,this.updater=l||ls}var Iu=Fu.prototype=new is;Iu.constructor=Fu;es(Iu,ee.prototype);Iu.isPureReactComponent=!0;var Io=Array.isArray;function Wu(){}var I={H:null,A:null,T:null,S:null},us=Object.prototype.hasOwnProperty;function Pu(t,a,l){var e=l.ref;return{$$typeof:$u,type:t,key:a,ref:e!==void 0?e:null,props:l}}function b1(t,a){return Pu(t.type,a,t.props)}function tc(t){return typeof t==\"object\"&&t!==null&&t.$$typeof===$u}function g1(t){var a={\"=\":\"=0\",\":\":\"=2\"};return\"$\"+t.replace(/[=:]/g,function(l){return a[l]})}var Po=/\\/+/g;function Ju(t,a){return typeof t==\"object\"&&t!==null&&t.key!=null?g1(\"\"+t.key):a.toString(36)}function v1(t){switch(t.status){case\"fulfilled\":return t.value;case\"rejected\":throw t.reason;default:switch(typeof t.status==\"string\"?t.then(Wu,Wu):(t.status=\"pending\",t.then(function(a){t.status===\"pending\"&&(t.status=\"fulfilled\",t.value=a)},function(a){t.status===\"pending\"&&(t.status=\"rejected\",t.reason=a)})),t.status){case\"fulfilled\":return t.value;case\"rejected\":throw t.reason}}throw t}function le(t,a,l,e,n){var i=typeof t;(i===\"undefined\"||i===\"boolean\")&&(t=null);var u=!1;if(t===null)u=!0;else switch(i){case\"bigint\":case\"string\":case\"number\":u=!0;break;case\"object\":switch(t.$$typeof){case $u:case n1:u=!0;break;case as:return u=t._init,le(u(t._payload),a,l,e,n)}}if(u)return n=n(t),u=e===\"\"?\".\"+Ju(t,0):e,Io(n)?(l=\"\",u!=null&&(l=u.replace(Po,\"$&/\")+\"/\"),le(n,a,l,\"\",function(s){return s})):n!=null&&(tc(n)&&(n=b1(n,l+(n.key==null||t&&t.key===n.key?\"\":(\"\"+n.key).replace(Po,\"$&/\")+\"/\")+u)),a.push(n)),1;u=0;var c=e===\"\"?\".\":e+\":\";if(Io(t))for(var f=0;f<t.length;f++)e=t[f],i=c+Ju(e,f),u+=le(e,a,l,i,n);else if(f=p1(t),typeof f==\"function\")for(t=f.call(t),f=0;!(e=t.next()).done;)e=e.value,i=c+Ju(e,f++),u+=le(e,a,l,i,n);else if(i===\"object\"){if(typeof t.then==\"function\")return le(v1(t),a,l,e,n);throw a=String(t),Error(\"Objects are not valid as a React child (found: \"+(a===\"[object Object]\"?\"object with keys {\"+Object.keys(t).join(\", \")+\"}\":a)+\"). If you meant to render a collection of children, use an array instead.\")}return u}function ii(t,a,l){if(t==null)return t;var e=[],n=0;return le(t,e,\"\",\"\",function(i){return a.call(l,i,n++)}),e}function h1(t){if(t._status===-1){var a=t._result;a=a(),a.then(function(l){(t._status===0||t._status===-1)&&(t._status=1,t._result=l)},function(l){(t._status===0||t._status===-1)&&(t._status=2,t._result=l)}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var ts=typeof reportError==\"function\"?reportError:function(t){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var a=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof t==\"object\"&&t!==null&&typeof t.message==\"string\"?String(t.message):String(t),error:t});if(!window.dispatchEvent(a))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",t);return}console.error(t)},y1={map:ii,forEach:function(t,a,l){ii(t,function(){a.apply(this,arguments)},l)},count:function(t){var a=0;return ii(t,function(){a++}),a},toArray:function(t){return ii(t,function(a){return a})||[]},only:function(t){if(!tc(t))throw Error(\"React.Children.only expected to receive a single React element child.\");return t}};U.Activity=m1;U.Children=y1;U.Component=ee;U.Fragment=i1;U.Profiler=c1;U.PureComponent=Fu;U.StrictMode=u1;U.Suspense=r1;U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I;U.__COMPILER_RUNTIME={__proto__:null,c:function(t){return I.H.useMemoCache(t)}};U.cache=function(t){return function(){return t.apply(null,arguments)}};U.cacheSignal=function(){return null};U.cloneElement=function(t,a,l){if(t==null)throw Error(\"The argument must be a React element, but you passed \"+t+\".\");var e=es({},t.props),n=t.key;if(a!=null)for(i in a.key!==void 0&&(n=\"\"+a.key),a)!us.call(a,i)||i===\"key\"||i===\"__self\"||i===\"__source\"||i===\"ref\"&&a.ref===void 0||(e[i]=a[i]);var i=arguments.length-2;if(i===1)e.children=l;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];e.children=u}return Pu(t.type,n,e)};U.createContext=function(t){return t={$$typeof:o1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:f1,_context:t},t};U.createElement=function(t,a,l){var e,n={},i=null;if(a!=null)for(e in a.key!==void 0&&(i=\"\"+a.key),a)us.call(a,e)&&e!==\"key\"&&e!==\"__self\"&&e!==\"__source\"&&(n[e]=a[e]);var u=arguments.length-2;if(u===1)n.children=l;else if(1<u){for(var c=Array(u),f=0;f<u;f++)c[f]=arguments[f+2];n.children=c}if(t&&t.defaultProps)for(e in u=t.defaultProps,u)n[e]===void 0&&(n[e]=u[e]);return Pu(t,i,n)};U.createRef=function(){return{current:null}};U.forwardRef=function(t){return{$$typeof:s1,render:t}};U.isValidElement=tc;U.lazy=function(t){return{$$typeof:as,_payload:{_status:-1,_result:t},_init:h1}};U.memo=function(t,a){return{$$typeof:d1,type:t,compare:a===void 0?null:a}};U.startTransition=function(t){var a=I.T,l={};I.T=l;try{var e=t(),n=I.S;n!==null&&n(l,e),typeof e==\"object\"&&e!==null&&typeof e.then==\"function\"&&e.then(Wu,ts)}catch(i){ts(i)}finally{a!==null&&l.types!==null&&(a.types=l.types),I.T=a}};U.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()};U.use=function(t){return I.H.use(t)};U.useActionState=function(t,a,l){return I.H.useActionState(t,a,l)};U.useCallback=function(t,a){return I.H.useCallback(t,a)};U.useContext=function(t){return I.H.useContext(t)};U.useDebugValue=function(){};U.useDeferredValue=function(t,a){return I.H.useDeferredValue(t,a)};U.useEffect=function(t,a){return I.H.useEffect(t,a)};U.useEffectEvent=function(t){return I.H.useEffectEvent(t)};U.useId=function(){return I.H.useId()};U.useImperativeHandle=function(t,a,l){return I.H.useImperativeHandle(t,a,l)};U.useInsertionEffect=function(t,a){return I.H.useInsertionEffect(t,a)};U.useLayoutEffect=function(t,a){return I.H.useLayoutEffect(t,a)};U.useMemo=function(t,a){return I.H.useMemo(t,a)};U.useOptimistic=function(t,a){return I.H.useOptimistic(t,a)};U.useReducer=function(t,a,l){return I.H.useReducer(t,a,l)};U.useRef=function(t){return I.H.useRef(t)};U.useState=function(t){return I.H.useState(t)};U.useSyncExternalStore=function(t,a,l){return I.H.useSyncExternalStore(t,a,l)};U.useTransition=function(){return I.H.useTransition()};U.version=\"19.2.8\"});var Ml=ya((kg,fs)=>{\"use strict\";fs.exports=cs()});var ss=ya(Ht=>{\"use strict\";var x1=Ml();function os(t){var a=\"https://react.dev/errors/\"+t;if(1<arguments.length){a+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)a+=\"&args[]=\"+encodeURIComponent(arguments[l])}return\"Minified React error #\"+t+\"; visit \"+a+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function Fa(){}var Ut={d:{f:Fa,r:function(){throw Error(os(522))},D:Fa,C:Fa,L:Fa,m:Fa,X:Fa,S:Fa,M:Fa},p:0,findDOMNode:null},S1=Symbol.for(\"react.portal\");function N1(t,a,l){var e=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:S1,key:e==null?null:\"\"+e,children:t,containerInfo:a,implementation:l}}var Pe=x1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ui(t,a){if(t===\"font\")return\"\";if(typeof a==\"string\")return a===\"use-credentials\"?a:\"\"}Ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ut;Ht.createPortal=function(t,a){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(os(299));return N1(t,a,null,l)};Ht.flushSync=function(t){var a=Pe.T,l=Ut.p;try{if(Pe.T=null,Ut.p=2,t)return t()}finally{Pe.T=a,Ut.p=l,Ut.d.f()}};Ht.preconnect=function(t,a){typeof t==\"string\"&&(a?(a=a.crossOrigin,a=typeof a==\"string\"?a===\"use-credentials\"?a:\"\":void 0):a=null,Ut.d.C(t,a))};Ht.prefetchDNS=function(t){typeof t==\"string\"&&Ut.d.D(t)};Ht.preinit=function(t,a){if(typeof t==\"string\"&&a&&typeof a.as==\"string\"){var l=a.as,e=ui(l,a.crossOrigin),n=typeof a.integrity==\"string\"?a.integrity:void 0,i=typeof a.fetchPriority==\"string\"?a.fetchPriority:void 0;l===\"style\"?Ut.d.S(t,typeof a.precedence==\"string\"?a.precedence:void 0,{crossOrigin:e,integrity:n,fetchPriority:i}):l===\"script\"&&Ut.d.X(t,{crossOrigin:e,integrity:n,fetchPriority:i,nonce:typeof a.nonce==\"string\"?a.nonce:void 0})}};Ht.preinitModule=function(t,a){if(typeof t==\"string\")if(typeof a==\"object\"&&a!==null){if(a.as==null||a.as===\"script\"){var l=ui(a.as,a.crossOrigin);Ut.d.M(t,{crossOrigin:l,integrity:typeof a.integrity==\"string\"?a.integrity:void 0,nonce:typeof a.nonce==\"string\"?a.nonce:void 0})}}else a==null&&Ut.d.M(t)};Ht.preload=function(t,a){if(typeof t==\"string\"&&typeof a==\"object\"&&a!==null&&typeof a.as==\"string\"){var l=a.as,e=ui(l,a.crossOrigin);Ut.d.L(t,l,{crossOrigin:e,integrity:typeof a.integrity==\"string\"?a.integrity:void 0,nonce:typeof a.nonce==\"string\"?a.nonce:void 0,type:typeof a.type==\"string\"?a.type:void 0,fetchPriority:typeof a.fetchPriority==\"string\"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy==\"string\"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet==\"string\"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes==\"string\"?a.imageSizes:void 0,media:typeof a.media==\"string\"?a.media:void 0})}};Ht.preloadModule=function(t,a){if(typeof t==\"string\")if(a){var l=ui(a.as,a.crossOrigin);Ut.d.m(t,{as:typeof a.as==\"string\"&&a.as!==\"script\"?a.as:void 0,crossOrigin:l,integrity:typeof a.integrity==\"string\"?a.integrity:void 0})}else Ut.d.m(t)};Ht.requestFormReset=function(t){Ut.d.r(t)};Ht.unstable_batchedUpdates=function(t,a){return t(a)};Ht.useFormState=function(t,a,l){return Pe.H.useFormState(t,a,l)};Ht.useFormStatus=function(){return Pe.H.useHostTransitionStatus()};Ht.version=\"19.2.8\"});var ms=ya((qg,ds)=>{\"use strict\";function rs(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rs)}catch(t){console.error(t)}}rs(),ds.exports=ss()});var Em=ya(Du=>{\"use strict\";var ht=$o(),Yr=Ml(),z1=ms();function x(t){var a=\"https://react.dev/errors/\"+t;if(1<arguments.length){a+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)a+=\"&args[]=\"+encodeURIComponent(arguments[l])}return\"Minified React error #\"+t+\"; visit \"+a+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function jr(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function jn(t){var a=t,l=t;if(t.alternate)for(;a.return;)a=a.return;else{t=a;do a=t,(a.flags&4098)!==0&&(l=a.return),t=a.return;while(t)}return a.tag===3?l:null}function Gr(t){if(t.tag===13){var a=t.memoizedState;if(a===null&&(t=t.alternate,t!==null&&(a=t.memoizedState)),a!==null)return a.dehydrated}return null}function Qr(t){if(t.tag===31){var a=t.memoizedState;if(a===null&&(t=t.alternate,t!==null&&(a=t.memoizedState)),a!==null)return a.dehydrated}return null}function ps(t){if(jn(t)!==t)throw Error(x(188))}function T1(t){var a=t.alternate;if(!a){if(a=jn(t),a===null)throw Error(x(188));return a!==t?null:t}for(var l=t,e=a;;){var n=l.return;if(n===null)break;var i=n.alternate;if(i===null){if(e=n.return,e!==null){l=e;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===l)return ps(n),t;if(i===e)return ps(n),a;i=i.sibling}throw Error(x(188))}if(l.return!==e.return)l=n,e=i;else{for(var u=!1,c=n.child;c;){if(c===l){u=!0,l=n,e=i;break}if(c===e){u=!0,e=n,l=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===l){u=!0,l=i,e=n;break}if(c===e){u=!0,e=i,l=n;break}c=c.sibling}if(!u)throw Error(x(189))}}if(l.alternate!==e)throw Error(x(190))}if(l.tag!==3)throw Error(x(188));return l.stateNode.current===l?t:a}function Xr(t){var a=t.tag;if(a===5||a===26||a===27||a===6)return t;for(t=t.child;t!==null;){if(a=Xr(t),a!==null)return a;t=t.sibling}return null}var at=Object.assign,E1=Symbol.for(\"react.element\"),ci=Symbol.for(\"react.transitional.element\"),fn=Symbol.for(\"react.portal\"),oe=Symbol.for(\"react.fragment\"),Lr=Symbol.for(\"react.strict_mode\"),Rc=Symbol.for(\"react.profiler\"),Zr=Symbol.for(\"react.consumer\"),ka=Symbol.for(\"react.context\"),Cf=Symbol.for(\"react.forward_ref\"),wc=Symbol.for(\"react.suspense\"),kc=Symbol.for(\"react.suspense_list\"),Df=Symbol.for(\"react.memo\"),Ia=Symbol.for(\"react.lazy\"),Bc=Symbol.for(\"react.activity\"),A1=Symbol.for(\"react.memo_cache_sentinel\"),bs=Symbol.iterator;function tn(t){return t===null||typeof t!=\"object\"?null:(t=bs&&t[bs]||t[\"@@iterator\"],typeof t==\"function\"?t:null)}var M1=Symbol.for(\"react.client.reference\");function qc(t){if(t==null)return null;if(typeof t==\"function\")return t.$$typeof===M1?null:t.displayName||t.name||null;if(typeof t==\"string\")return t;switch(t){case oe:return\"Fragment\";case Rc:return\"Profiler\";case Lr:return\"StrictMode\";case wc:return\"Suspense\";case kc:return\"SuspenseList\";case Bc:return\"Activity\"}if(typeof t==\"object\")switch(t.$$typeof){case fn:return\"Portal\";case ka:return t.displayName||\"Context\";case Zr:return(t._context.displayName||\"Context\")+\".Consumer\";case Cf:var a=t.render;return t=t.displayName,t||(t=a.displayName||a.name||\"\",t=t!==\"\"?\"ForwardRef(\"+t+\")\":\"ForwardRef\"),t;case Df:return a=t.displayName||null,a!==null?a:qc(t.type)||\"Memo\";case Ia:a=t._payload,t=t._init;try{return qc(t(a))}catch{}}return null}var on=Array.isArray,C=Yr.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=z1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Hl={pending:!1,data:null,method:null,action:null},Yc=[],se=-1;function Ea(t){return{current:t}}function Nt(t){0>se||(t.current=Yc[se],Yc[se]=null,se--)}function $(t,a){se++,Yc[se]=t.current,t.current=a}var Ta=Ea(null),An=Ea(null),ol=Ea(null),ji=Ea(null);function Gi(t,a){switch($(ol,a),$(An,t),$(Ta,null),a.nodeType){case 9:case 11:t=(t=a.documentElement)&&(t=t.namespaceURI)?Nr(t):0;break;default:if(t=a.tagName,a=a.namespaceURI)a=Nr(a),t=rm(a,t);else switch(t){case\"svg\":t=1;break;case\"math\":t=2;break;default:t=0}}Nt(Ta),$(Ta,t)}function Oe(){Nt(Ta),Nt(An),Nt(ol)}function jc(t){t.memoizedState!==null&&$(ji,t);var a=Ta.current,l=rm(a,t.type);a!==l&&($(An,t),$(Ta,l))}function Qi(t){An.current===t&&(Nt(Ta),Nt(An)),ji.current===t&&(Nt(ji),Bn._currentValue=Hl)}var ac,gs;function _l(t){if(ac===void 0)try{throw Error()}catch(l){var a=l.stack.trim().match(/\\n( *(at )?)/);ac=a&&a[1]||\"\",gs=-1<l.stack.indexOf(`\n    at`)?\" (<anonymous>)\":-1<l.stack.indexOf(\"@\")?\"@unknown:0:0\":\"\"}return`\n`+ac+t+gs}var lc=!1;function ec(t,a){if(!t||lc)return\"\";lc=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var e={DetermineComponentFrameRoot:function(){try{if(a){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,\"props\",{set:function(){throw Error()}}),typeof Reflect==\"object\"&&Reflect.construct){try{Reflect.construct(h,[])}catch(v){var p=v}Reflect.construct(t,[],h)}else{try{h.call()}catch(v){p=v}t.call(h.prototype)}}else{try{throw Error()}catch(v){p=v}(h=t())&&typeof h.catch==\"function\"&&h.catch(function(){})}}catch(v){if(v&&p&&typeof v.stack==\"string\")return[v.stack,p.stack]}return[null,null]}};e.DetermineComponentFrameRoot.displayName=\"DetermineComponentFrameRoot\";var n=Object.getOwnPropertyDescriptor(e.DetermineComponentFrameRoot,\"name\");n&&n.configurable&&Object.defineProperty(e.DetermineComponentFrameRoot,\"name\",{value:\"DetermineComponentFrameRoot\"});var i=e.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var f=u.split(`\n`),s=c.split(`\n`);for(n=e=0;e<f.length&&!f[e].includes(\"DetermineComponentFrameRoot\");)e++;for(;n<s.length&&!s[n].includes(\"DetermineComponentFrameRoot\");)n++;if(e===f.length||n===s.length)for(e=f.length-1,n=s.length-1;1<=e&&0<=n&&f[e]!==s[n];)n--;for(;1<=e&&0<=n;e--,n--)if(f[e]!==s[n]){if(e!==1||n!==1)do if(e--,n--,0>n||f[e]!==s[n]){var b=`\n`+f[e].replace(\" at new \",\" at \");return t.displayName&&b.includes(\"<anonymous>\")&&(b=b.replace(\"<anonymous>\",t.displayName)),b}while(1<=e&&0<=n);break}}}finally{lc=!1,Error.prepareStackTrace=l}return(l=t?t.displayName||t.name:\"\")?_l(l):\"\"}function O1(t,a){switch(t.tag){case 26:case 27:case 5:return _l(t.type);case 16:return _l(\"Lazy\");case 13:return t.child!==a&&a!==null?_l(\"Suspense Fallback\"):_l(\"Suspense\");case 19:return _l(\"SuspenseList\");case 0:case 15:return ec(t.type,!1);case 11:return ec(t.type.render,!1);case 1:return ec(t.type,!0);case 31:return _l(\"Activity\");default:return\"\"}}function vs(t){try{var a=\"\",l=null;do a+=O1(t,l),l=t,t=t.return;while(t);return a}catch(e){return`\nError generating stack: `+e.message+`\n`+e.stack}}var Gc=Object.prototype.hasOwnProperty,Uf=ht.unstable_scheduleCallback,nc=ht.unstable_cancelCallback,_1=ht.unstable_shouldYield,C1=ht.unstable_requestPaint,Wt=ht.unstable_now,D1=ht.unstable_getCurrentPriorityLevel,Vr=ht.unstable_ImmediatePriority,Kr=ht.unstable_UserBlockingPriority,Xi=ht.unstable_NormalPriority,U1=ht.unstable_LowPriority,Jr=ht.unstable_IdlePriority,H1=ht.log,R1=ht.unstable_setDisableYieldValue,Gn=null,$t=null;function nl(t){if(typeof H1==\"function\"&&R1(t),$t&&typeof $t.setStrictMode==\"function\")try{$t.setStrictMode(Gn,t)}catch{}}var Ft=Math.clz32?Math.clz32:B1,w1=Math.log,k1=Math.LN2;function B1(t){return t>>>=0,t===0?32:31-(w1(t)/k1|0)|0}var fi=256,oi=262144,si=4194304;function Cl(t){var a=t&42;if(a!==0)return a;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function bu(t,a,l){var e=t.pendingLanes;if(e===0)return 0;var n=0,i=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var c=e&134217727;return c!==0?(e=c&~i,e!==0?n=Cl(e):(u&=c,u!==0?n=Cl(u):l||(l=c&~t,l!==0&&(n=Cl(l))))):(c=e&~i,c!==0?n=Cl(c):u!==0?n=Cl(u):l||(l=e&~t,l!==0&&(n=Cl(l)))),n===0?0:a!==0&&a!==n&&(a&i)===0&&(i=n&-n,l=a&-a,i>=l||i===32&&(l&4194048)!==0)?a:n}function Qn(t,a){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&a)===0}function q1(t,a){switch(t){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wr(){var t=si;return si<<=1,(si&62914560)===0&&(si=4194304),t}function ic(t){for(var a=[],l=0;31>l;l++)a.push(t);return a}function Xn(t,a){t.pendingLanes|=a,a!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Y1(t,a,l,e,n,i){var u=t.pendingLanes;t.pendingLanes=l,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=l,t.entangledLanes&=l,t.errorRecoveryDisabledLanes&=l,t.shellSuspendCounter=0;var c=t.entanglements,f=t.expirationTimes,s=t.hiddenUpdates;for(l=u&~l;0<l;){var b=31-Ft(l),h=1<<b;c[b]=0,f[b]=-1;var p=s[b];if(p!==null)for(s[b]=null,b=0;b<p.length;b++){var v=p[b];v!==null&&(v.lane&=-536870913)}l&=~h}e!==0&&$r(t,e,0),i!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=i&~(u&~a))}function $r(t,a,l){t.pendingLanes|=a,t.suspendedLanes&=~a;var e=31-Ft(a);t.entangledLanes|=a,t.entanglements[e]=t.entanglements[e]|1073741824|l&261930}function Fr(t,a){var l=t.entangledLanes|=a;for(t=t.entanglements;l;){var e=31-Ft(l),n=1<<e;n&a|t[e]&a&&(t[e]|=a),l&=~n}}function Ir(t,a){var l=a&-a;return l=(l&42)!==0?1:Hf(l),(l&(t.suspendedLanes|a))!==0?0:l}function Hf(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Rf(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Pr(){var t=Q.p;return t!==0?t:(t=window.event,t===void 0?32:Nm(t.type))}function hs(t,a){var l=Q.p;try{return Q.p=t,a()}finally{Q.p=l}}var Nl=Math.random().toString(36).slice(2),At=\"__reactFiber$\"+Nl,Xt=\"__reactProps$\"+Nl,Ye=\"__reactContainer$\"+Nl,Qc=\"__reactEvents$\"+Nl,j1=\"__reactListeners$\"+Nl,G1=\"__reactHandles$\"+Nl,ys=\"__reactResources$\"+Nl,Ln=\"__reactMarker$\"+Nl;function wf(t){delete t[At],delete t[Xt],delete t[Qc],delete t[j1],delete t[G1]}function re(t){var a=t[At];if(a)return a;for(var l=t.parentNode;l;){if(a=l[Ye]||l[At]){if(l=a.alternate,a.child!==null||l!==null&&l.child!==null)for(t=Mr(t);t!==null;){if(l=t[At])return l;t=Mr(t)}return a}t=l,l=t.parentNode}return null}function je(t){if(t=t[At]||t[Ye]){var a=t.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return t}return null}function sn(t){var a=t.tag;if(a===5||a===26||a===27||a===6)return t.stateNode;throw Error(x(33))}function Se(t){var a=t[ys];return a||(a=t[ys]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function St(t){t[Ln]=!0}var td=new Set,ad={};function Xl(t,a){_e(t,a),_e(t+\"Capture\",a)}function _e(t,a){for(ad[t]=a,t=0;t<a.length;t++)td.add(a[t])}var Q1=RegExp(\"^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$\"),xs={},Ss={};function X1(t){return Gc.call(Ss,t)?!0:Gc.call(xs,t)?!1:Q1.test(t)?Ss[t]=!0:(xs[t]=!0,!1)}function Ei(t,a,l){if(X1(a))if(l===null)t.removeAttribute(a);else{switch(typeof l){case\"undefined\":case\"function\":case\"symbol\":t.removeAttribute(a);return;case\"boolean\":var e=a.toLowerCase().slice(0,5);if(e!==\"data-\"&&e!==\"aria-\"){t.removeAttribute(a);return}}t.setAttribute(a,\"\"+l)}}function ri(t,a,l){if(l===null)t.removeAttribute(a);else{switch(typeof l){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":t.removeAttribute(a);return}t.setAttribute(a,\"\"+l)}}function _a(t,a,l,e){if(e===null)t.removeAttribute(l);else{switch(typeof e){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":t.removeAttribute(l);return}t.setAttributeNS(a,l,\"\"+e)}}function na(t){switch(typeof t){case\"bigint\":case\"boolean\":case\"number\":case\"string\":case\"undefined\":return t;case\"object\":return t;default:return\"\"}}function ld(t){var a=t.type;return(t=t.nodeName)&&t.toLowerCase()===\"input\"&&(a===\"checkbox\"||a===\"radio\")}function L1(t,a,l){var e=Object.getOwnPropertyDescriptor(t.constructor.prototype,a);if(!t.hasOwnProperty(a)&&typeof e<\"u\"&&typeof e.get==\"function\"&&typeof e.set==\"function\"){var n=e.get,i=e.set;return Object.defineProperty(t,a,{configurable:!0,get:function(){return n.call(this)},set:function(u){l=\"\"+u,i.call(this,u)}}),Object.defineProperty(t,a,{enumerable:e.enumerable}),{getValue:function(){return l},setValue:function(u){l=\"\"+u},stopTracking:function(){t._valueTracker=null,delete t[a]}}}}function Xc(t){if(!t._valueTracker){var a=ld(t)?\"checked\":\"value\";t._valueTracker=L1(t,a,\"\"+t[a])}}function ed(t){if(!t)return!1;var a=t._valueTracker;if(!a)return!0;var l=a.getValue(),e=\"\";return t&&(e=ld(t)?t.checked?\"true\":\"false\":t.value),t=e,t!==l?(a.setValue(t),!0):!1}function Li(t){if(t=t||(typeof document<\"u\"?document:void 0),typeof t>\"u\")return null;try{return t.activeElement||t.body}catch{return t.body}}var Z1=/[\\n\"\\\\]/g;function ca(t){return t.replace(Z1,function(a){return\"\\\\\"+a.charCodeAt(0).toString(16)+\" \"})}function Lc(t,a,l,e,n,i,u,c){t.name=\"\",u!=null&&typeof u!=\"function\"&&typeof u!=\"symbol\"&&typeof u!=\"boolean\"?t.type=u:t.removeAttribute(\"type\"),a!=null?u===\"number\"?(a===0&&t.value===\"\"||t.value!=a)&&(t.value=\"\"+na(a)):t.value!==\"\"+na(a)&&(t.value=\"\"+na(a)):u!==\"submit\"&&u!==\"reset\"||t.removeAttribute(\"value\"),a!=null?Zc(t,u,na(a)):l!=null?Zc(t,u,na(l)):e!=null&&t.removeAttribute(\"value\"),n==null&&i!=null&&(t.defaultChecked=!!i),n!=null&&(t.checked=n&&typeof n!=\"function\"&&typeof n!=\"symbol\"),c!=null&&typeof c!=\"function\"&&typeof c!=\"symbol\"&&typeof c!=\"boolean\"?t.name=\"\"+na(c):t.removeAttribute(\"name\")}function nd(t,a,l,e,n,i,u,c){if(i!=null&&typeof i!=\"function\"&&typeof i!=\"symbol\"&&typeof i!=\"boolean\"&&(t.type=i),a!=null||l!=null){if(!(i!==\"submit\"&&i!==\"reset\"||a!=null)){Xc(t);return}l=l!=null?\"\"+na(l):\"\",a=a!=null?\"\"+na(a):l,c||a===t.value||(t.value=a),t.defaultValue=a}e=e??n,e=typeof e!=\"function\"&&typeof e!=\"symbol\"&&!!e,t.checked=c?t.checked:!!e,t.defaultChecked=!!e,u!=null&&typeof u!=\"function\"&&typeof u!=\"symbol\"&&typeof u!=\"boolean\"&&(t.name=u),Xc(t)}function Zc(t,a,l){a===\"number\"&&Li(t.ownerDocument)===t||t.defaultValue===\"\"+l||(t.defaultValue=\"\"+l)}function Ne(t,a,l,e){if(t=t.options,a){a={};for(var n=0;n<l.length;n++)a[\"$\"+l[n]]=!0;for(l=0;l<t.length;l++)n=a.hasOwnProperty(\"$\"+t[l].value),t[l].selected!==n&&(t[l].selected=n),n&&e&&(t[l].defaultSelected=!0)}else{for(l=\"\"+na(l),a=null,n=0;n<t.length;n++){if(t[n].value===l){t[n].selected=!0,e&&(t[n].defaultSelected=!0);return}a!==null||t[n].disabled||(a=t[n])}a!==null&&(a.selected=!0)}}function id(t,a,l){if(a!=null&&(a=\"\"+na(a),a!==t.value&&(t.value=a),l==null)){t.defaultValue!==a&&(t.defaultValue=a);return}t.defaultValue=l!=null?\"\"+na(l):\"\"}function ud(t,a,l,e){if(a==null){if(e!=null){if(l!=null)throw Error(x(92));if(on(e)){if(1<e.length)throw Error(x(93));e=e[0]}l=e}l==null&&(l=\"\"),a=l}l=na(a),t.defaultValue=l,e=t.textContent,e===l&&e!==\"\"&&e!==null&&(t.value=e),Xc(t)}function Ce(t,a){if(a){var l=t.firstChild;if(l&&l===t.lastChild&&l.nodeType===3){l.nodeValue=a;return}}t.textContent=a}var V1=new Set(\"animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp\".split(\" \"));function Ns(t,a,l){var e=a.indexOf(\"--\")===0;l==null||typeof l==\"boolean\"||l===\"\"?e?t.setProperty(a,\"\"):a===\"float\"?t.cssFloat=\"\":t[a]=\"\":e?t.setProperty(a,l):typeof l!=\"number\"||l===0||V1.has(a)?a===\"float\"?t.cssFloat=l:t[a]=(\"\"+l).trim():t[a]=l+\"px\"}function cd(t,a,l){if(a!=null&&typeof a!=\"object\")throw Error(x(62));if(t=t.style,l!=null){for(var e in l)!l.hasOwnProperty(e)||a!=null&&a.hasOwnProperty(e)||(e.indexOf(\"--\")===0?t.setProperty(e,\"\"):e===\"float\"?t.cssFloat=\"\":t[e]=\"\");for(var n in a)e=a[n],a.hasOwnProperty(n)&&l[n]!==e&&Ns(t,n,e)}else for(var i in a)a.hasOwnProperty(i)&&Ns(t,i,a[i])}function kf(t){if(t.indexOf(\"-\")===-1)return!1;switch(t){case\"annotation-xml\":case\"color-profile\":case\"font-face\":case\"font-face-src\":case\"font-face-uri\":case\"font-face-format\":case\"font-face-name\":case\"missing-glyph\":return!1;default:return!0}}var K1=new Map([[\"acceptCharset\",\"accept-charset\"],[\"htmlFor\",\"for\"],[\"httpEquiv\",\"http-equiv\"],[\"crossOrigin\",\"crossorigin\"],[\"accentHeight\",\"accent-height\"],[\"alignmentBaseline\",\"alignment-baseline\"],[\"arabicForm\",\"arabic-form\"],[\"baselineShift\",\"baseline-shift\"],[\"capHeight\",\"cap-height\"],[\"clipPath\",\"clip-path\"],[\"clipRule\",\"clip-rule\"],[\"colorInterpolation\",\"color-interpolation\"],[\"colorInterpolationFilters\",\"color-interpolation-filters\"],[\"colorProfile\",\"color-profile\"],[\"colorRendering\",\"color-rendering\"],[\"dominantBaseline\",\"dominant-baseline\"],[\"enableBackground\",\"enable-background\"],[\"fillOpacity\",\"fill-opacity\"],[\"fillRule\",\"fill-rule\"],[\"floodColor\",\"flood-color\"],[\"floodOpacity\",\"flood-opacity\"],[\"fontFamily\",\"font-family\"],[\"fontSize\",\"font-size\"],[\"fontSizeAdjust\",\"font-size-adjust\"],[\"fontStretch\",\"font-stretch\"],[\"fontStyle\",\"font-style\"],[\"fontVariant\",\"font-variant\"],[\"fontWeight\",\"font-weight\"],[\"glyphName\",\"glyph-name\"],[\"glyphOrientationHorizontal\",\"glyph-orientation-horizontal\"],[\"glyphOrientationVertical\",\"glyph-orientation-vertical\"],[\"horizAdvX\",\"horiz-adv-x\"],[\"horizOriginX\",\"horiz-origin-x\"],[\"imageRendering\",\"image-rendering\"],[\"letterSpacing\",\"letter-spacing\"],[\"lightingColor\",\"lighting-color\"],[\"markerEnd\",\"marker-end\"],[\"markerMid\",\"marker-mid\"],[\"markerStart\",\"marker-start\"],[\"overlinePosition\",\"overline-position\"],[\"overlineThickness\",\"overline-thickness\"],[\"paintOrder\",\"paint-order\"],[\"panose-1\",\"panose-1\"],[\"pointerEvents\",\"pointer-events\"],[\"renderingIntent\",\"rendering-intent\"],[\"shapeRendering\",\"shape-rendering\"],[\"stopColor\",\"stop-color\"],[\"stopOpacity\",\"stop-opacity\"],[\"strikethroughPosition\",\"strikethrough-position\"],[\"strikethroughThickness\",\"strikethrough-thickness\"],[\"strokeDasharray\",\"stroke-dasharray\"],[\"strokeDashoffset\",\"stroke-dashoffset\"],[\"strokeLinecap\",\"stroke-linecap\"],[\"strokeLinejoin\",\"stroke-linejoin\"],[\"strokeMiterlimit\",\"stroke-miterlimit\"],[\"strokeOpacity\",\"stroke-opacity\"],[\"strokeWidth\",\"stroke-width\"],[\"textAnchor\",\"text-anchor\"],[\"textDecoration\",\"text-decoration\"],[\"textRendering\",\"text-rendering\"],[\"transformOrigin\",\"transform-origin\"],[\"underlinePosition\",\"underline-position\"],[\"underlineThickness\",\"underline-thickness\"],[\"unicodeBidi\",\"unicode-bidi\"],[\"unicodeRange\",\"unicode-range\"],[\"unitsPerEm\",\"units-per-em\"],[\"vAlphabetic\",\"v-alphabetic\"],[\"vHanging\",\"v-hanging\"],[\"vIdeographic\",\"v-ideographic\"],[\"vMathematical\",\"v-mathematical\"],[\"vectorEffect\",\"vector-effect\"],[\"vertAdvY\",\"vert-adv-y\"],[\"vertOriginX\",\"vert-origin-x\"],[\"vertOriginY\",\"vert-origin-y\"],[\"wordSpacing\",\"word-spacing\"],[\"writingMode\",\"writing-mode\"],[\"xmlnsXlink\",\"xmlns:xlink\"],[\"xHeight\",\"x-height\"]]),J1=/^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;function Ai(t){return J1.test(\"\"+t)?\"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')\":t}function Ba(){}var Vc=null;function Bf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var de=null,ze=null;function zs(t){var a=je(t);if(a&&(t=a.stateNode)){var l=t[Xt]||null;t:switch(t=a.stateNode,a.type){case\"input\":if(Lc(t,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),a=l.name,l.type===\"radio\"&&a!=null){for(l=t;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name=\"'+ca(\"\"+a)+'\"][type=\"radio\"]'),a=0;a<l.length;a++){var e=l[a];if(e!==t&&e.form===t.form){var n=e[Xt]||null;if(!n)throw Error(x(90));Lc(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(a=0;a<l.length;a++)e=l[a],e.form===t.form&&ed(e)}break t;case\"textarea\":id(t,l.value,l.defaultValue);break t;case\"select\":a=l.value,a!=null&&Ne(t,!!l.multiple,a,!1)}}}var uc=!1;function fd(t,a,l){if(uc)return t(a,l);uc=!0;try{var e=t(a);return e}finally{if(uc=!1,(de!==null||ze!==null)&&(Mu(),de&&(a=de,t=ze,ze=de=null,zs(a),t)))for(a=0;a<t.length;a++)zs(t[a])}}function Mn(t,a){var l=t.stateNode;if(l===null)return null;var e=l[Xt]||null;if(e===null)return null;l=e[a];t:switch(a){case\"onClick\":case\"onClickCapture\":case\"onDoubleClick\":case\"onDoubleClickCapture\":case\"onMouseDown\":case\"onMouseDownCapture\":case\"onMouseMove\":case\"onMouseMoveCapture\":case\"onMouseUp\":case\"onMouseUpCapture\":case\"onMouseEnter\":(e=!e.disabled)||(t=t.type,e=!(t===\"button\"||t===\"input\"||t===\"select\"||t===\"textarea\")),t=!e;break t;default:t=!1}if(t)return null;if(l&&typeof l!=\"function\")throw Error(x(231,a,typeof l));return l}var Qa=!(typeof window>\"u\"||typeof window.document>\"u\"||typeof window.document.createElement>\"u\"),Kc=!1;if(Qa)try{ne={},Object.defineProperty(ne,\"passive\",{get:function(){Kc=!0}}),window.addEventListener(\"test\",ne,ne),window.removeEventListener(\"test\",ne,ne)}catch{Kc=!1}var ne,il=null,qf=null,Mi=null;function od(){if(Mi)return Mi;var t,a=qf,l=a.length,e,n=\"value\"in il?il.value:il.textContent,i=n.length;for(t=0;t<l&&a[t]===n[t];t++);var u=l-t;for(e=1;e<=u&&a[l-e]===n[i-e];e++);return Mi=n.slice(t,1<e?1-e:void 0)}function Oi(t){var a=t.keyCode;return\"charCode\"in t?(t=t.charCode,t===0&&a===13&&(t=13)):t=a,t===10&&(t=13),32<=t||t===13?t:0}function di(){return!0}function Ts(){return!1}function Lt(t){function a(l,e,n,i,u){this._reactName=l,this._targetInst=n,this.type=e,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(l=t[c],this[c]=l?l(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?di:Ts,this.isPropagationStopped=Ts,this}return at(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!=\"unknown\"&&(l.returnValue=!1),this.isDefaultPrevented=di)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!=\"unknown\"&&(l.cancelBubble=!0),this.isPropagationStopped=di)},persist:function(){},isPersistent:di}),a}var Ll={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gu=Lt(Ll),Zn=at({},Ll,{view:0,detail:0}),W1=Lt(Zn),cc,fc,an,vu=at({},Zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return\"movementX\"in t?t.movementX:(t!==an&&(an&&t.type===\"mousemove\"?(cc=t.screenX-an.screenX,fc=t.screenY-an.screenY):fc=cc=0,an=t),cc)},movementY:function(t){return\"movementY\"in t?t.movementY:fc}}),Es=Lt(vu),$1=at({},vu,{dataTransfer:0}),F1=Lt($1),I1=at({},Zn,{relatedTarget:0}),oc=Lt(I1),P1=at({},Ll,{animationName:0,elapsedTime:0,pseudoElement:0}),tp=Lt(P1),ap=at({},Ll,{clipboardData:function(t){return\"clipboardData\"in t?t.clipboardData:window.clipboardData}}),lp=Lt(ap),ep=at({},Ll,{data:0}),As=Lt(ep),np={Esc:\"Escape\",Spacebar:\" \",Left:\"ArrowLeft\",Up:\"ArrowUp\",Right:\"ArrowRight\",Down:\"ArrowDown\",Del:\"Delete\",Win:\"OS\",Menu:\"ContextMenu\",Apps:\"ContextMenu\",Scroll:\"ScrollLock\",MozPrintableKey:\"Unidentified\"},ip={8:\"Backspace\",9:\"Tab\",12:\"Clear\",13:\"Enter\",16:\"Shift\",17:\"Control\",18:\"Alt\",19:\"Pause\",20:\"CapsLock\",27:\"Escape\",32:\" \",33:\"PageUp\",34:\"PageDown\",35:\"End\",36:\"Home\",37:\"ArrowLeft\",38:\"ArrowUp\",39:\"ArrowRight\",40:\"ArrowDown\",45:\"Insert\",46:\"Delete\",112:\"F1\",113:\"F2\",114:\"F3\",115:\"F4\",116:\"F5\",117:\"F6\",118:\"F7\",119:\"F8\",120:\"F9\",121:\"F10\",122:\"F11\",123:\"F12\",144:\"NumLock\",145:\"ScrollLock\",224:\"Meta\"},up={Alt:\"altKey\",Control:\"ctrlKey\",Meta:\"metaKey\",Shift:\"shiftKey\"};function cp(t){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(t):(t=up[t])?!!a[t]:!1}function Yf(){return cp}var fp=at({},Zn,{key:function(t){if(t.key){var a=np[t.key]||t.key;if(a!==\"Unidentified\")return a}return t.type===\"keypress\"?(t=Oi(t),t===13?\"Enter\":String.fromCharCode(t)):t.type===\"keydown\"||t.type===\"keyup\"?ip[t.keyCode]||\"Unidentified\":\"\"},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yf,charCode:function(t){return t.type===\"keypress\"?Oi(t):0},keyCode:function(t){return t.type===\"keydown\"||t.type===\"keyup\"?t.keyCode:0},which:function(t){return t.type===\"keypress\"?Oi(t):t.type===\"keydown\"||t.type===\"keyup\"?t.keyCode:0}}),op=Lt(fp),sp=at({},vu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ms=Lt(sp),rp=at({},Zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yf}),dp=Lt(rp),mp=at({},Ll,{propertyName:0,elapsedTime:0,pseudoElement:0}),pp=Lt(mp),bp=at({},vu,{deltaX:function(t){return\"deltaX\"in t?t.deltaX:\"wheelDeltaX\"in t?-t.wheelDeltaX:0},deltaY:function(t){return\"deltaY\"in t?t.deltaY:\"wheelDeltaY\"in t?-t.wheelDeltaY:\"wheelDelta\"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),gp=Lt(bp),vp=at({},Ll,{newState:0,oldState:0}),hp=Lt(vp),yp=[9,13,27,32],jf=Qa&&\"CompositionEvent\"in window,mn=null;Qa&&\"documentMode\"in document&&(mn=document.documentMode);var xp=Qa&&\"TextEvent\"in window&&!mn,sd=Qa&&(!jf||mn&&8<mn&&11>=mn),Os=\" \",_s=!1;function rd(t,a){switch(t){case\"keyup\":return yp.indexOf(a.keyCode)!==-1;case\"keydown\":return a.keyCode!==229;case\"keypress\":case\"mousedown\":case\"focusout\":return!0;default:return!1}}function dd(t){return t=t.detail,typeof t==\"object\"&&\"data\"in t?t.data:null}var me=!1;function Sp(t,a){switch(t){case\"compositionend\":return dd(a);case\"keypress\":return a.which!==32?null:(_s=!0,Os);case\"textInput\":return t=a.data,t===Os&&_s?null:t;default:return null}}function Np(t,a){if(me)return t===\"compositionend\"||!jf&&rd(t,a)?(t=od(),Mi=qf=il=null,me=!1,t):null;switch(t){case\"paste\":return null;case\"keypress\":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case\"compositionend\":return sd&&a.locale!==\"ko\"?null:a.data;default:return null}}var zp={color:!0,date:!0,datetime:!0,\"datetime-local\":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cs(t){var a=t&&t.nodeName&&t.nodeName.toLowerCase();return a===\"input\"?!!zp[t.type]:a===\"textarea\"}function md(t,a,l,e){de?ze?ze.push(e):ze=[e]:de=e,a=fu(a,\"onChange\"),0<a.length&&(l=new gu(\"onChange\",\"change\",null,l,e),t.push({event:l,listeners:a}))}var pn=null,On=null;function Tp(t){fm(t,0)}function hu(t){var a=sn(t);if(ed(a))return t}function Ds(t,a){if(t===\"change\")return a}var pd=!1;Qa&&(Qa?(pi=\"oninput\"in document,pi||(sc=document.createElement(\"div\"),sc.setAttribute(\"oninput\",\"return;\"),pi=typeof sc.oninput==\"function\"),mi=pi):mi=!1,pd=mi&&(!document.documentMode||9<document.documentMode));var mi,pi,sc;function Us(){pn&&(pn.detachEvent(\"onpropertychange\",bd),On=pn=null)}function bd(t){if(t.propertyName===\"value\"&&hu(On)){var a=[];md(a,On,t,Bf(t)),fd(Tp,a)}}function Ep(t,a,l){t===\"focusin\"?(Us(),pn=a,On=l,pn.attachEvent(\"onpropertychange\",bd)):t===\"focusout\"&&Us()}function Ap(t){if(t===\"selectionchange\"||t===\"keyup\"||t===\"keydown\")return hu(On)}function Mp(t,a){if(t===\"click\")return hu(a)}function Op(t,a){if(t===\"input\"||t===\"change\")return hu(a)}function _p(t,a){return t===a&&(t!==0||1/t===1/a)||t!==t&&a!==a}var Pt=typeof Object.is==\"function\"?Object.is:_p;function _n(t,a){if(Pt(t,a))return!0;if(typeof t!=\"object\"||t===null||typeof a!=\"object\"||a===null)return!1;var l=Object.keys(t),e=Object.keys(a);if(l.length!==e.length)return!1;for(e=0;e<l.length;e++){var n=l[e];if(!Gc.call(a,n)||!Pt(t[n],a[n]))return!1}return!0}function Hs(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Rs(t,a){var l=Hs(t);t=0;for(var e;l;){if(l.nodeType===3){if(e=t+l.textContent.length,t<=a&&e>=a)return{node:l,offset:a-t};t=e}t:{for(;l;){if(l.nextSibling){l=l.nextSibling;break t}l=l.parentNode}l=void 0}l=Hs(l)}}function gd(t,a){return t&&a?t===a?!0:t&&t.nodeType===3?!1:a&&a.nodeType===3?gd(t,a.parentNode):\"contains\"in t?t.contains(a):t.compareDocumentPosition?!!(t.compareDocumentPosition(a)&16):!1:!1}function vd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var a=Li(t.document);a instanceof t.HTMLIFrameElement;){try{var l=typeof a.contentWindow.location.href==\"string\"}catch{l=!1}if(l)t=a.contentWindow;else break;a=Li(t.document)}return a}function Gf(t){var a=t&&t.nodeName&&t.nodeName.toLowerCase();return a&&(a===\"input\"&&(t.type===\"text\"||t.type===\"search\"||t.type===\"tel\"||t.type===\"url\"||t.type===\"password\")||a===\"textarea\"||t.contentEditable===\"true\")}var Cp=Qa&&\"documentMode\"in document&&11>=document.documentMode,pe=null,Jc=null,bn=null,Wc=!1;function ws(t,a,l){var e=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Wc||pe==null||pe!==Li(e)||(e=pe,\"selectionStart\"in e&&Gf(e)?e={start:e.selectionStart,end:e.selectionEnd}:(e=(e.ownerDocument&&e.ownerDocument.defaultView||window).getSelection(),e={anchorNode:e.anchorNode,anchorOffset:e.anchorOffset,focusNode:e.focusNode,focusOffset:e.focusOffset}),bn&&_n(bn,e)||(bn=e,e=fu(Jc,\"onSelect\"),0<e.length&&(a=new gu(\"onSelect\",\"select\",null,a,l),t.push({event:a,listeners:e}),a.target=pe)))}function Ol(t,a){var l={};return l[t.toLowerCase()]=a.toLowerCase(),l[\"Webkit\"+t]=\"webkit\"+a,l[\"Moz\"+t]=\"moz\"+a,l}var be={animationend:Ol(\"Animation\",\"AnimationEnd\"),animationiteration:Ol(\"Animation\",\"AnimationIteration\"),animationstart:Ol(\"Animation\",\"AnimationStart\"),transitionrun:Ol(\"Transition\",\"TransitionRun\"),transitionstart:Ol(\"Transition\",\"TransitionStart\"),transitioncancel:Ol(\"Transition\",\"TransitionCancel\"),transitionend:Ol(\"Transition\",\"TransitionEnd\")},rc={},hd={};Qa&&(hd=document.createElement(\"div\").style,\"AnimationEvent\"in window||(delete be.animationend.animation,delete be.animationiteration.animation,delete be.animationstart.animation),\"TransitionEvent\"in window||delete be.transitionend.transition);function Zl(t){if(rc[t])return rc[t];if(!be[t])return t;var a=be[t],l;for(l in a)if(a.hasOwnProperty(l)&&l in hd)return rc[t]=a[l];return t}var yd=Zl(\"animationend\"),xd=Zl(\"animationiteration\"),Sd=Zl(\"animationstart\"),Dp=Zl(\"transitionrun\"),Up=Zl(\"transitionstart\"),Hp=Zl(\"transitioncancel\"),Nd=Zl(\"transitionend\"),zd=new Map,$c=\"abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel\".split(\" \");$c.push(\"scrollEnd\");function ha(t,a){zd.set(t,a),Xl(a,[t])}var Zi=typeof reportError==\"function\"?reportError:function(t){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var a=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof t==\"object\"&&t!==null&&typeof t.message==\"string\"?String(t.message):String(t),error:t});if(!window.dispatchEvent(a))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",t);return}console.error(t)},ea=[],ge=0,Qf=0;function yu(){for(var t=ge,a=Qf=ge=0;a<t;){var l=ea[a];ea[a++]=null;var e=ea[a];ea[a++]=null;var n=ea[a];ea[a++]=null;var i=ea[a];if(ea[a++]=null,e!==null&&n!==null){var u=e.pending;u===null?n.next=n:(n.next=u.next,u.next=n),e.pending=n}i!==0&&Td(l,n,i)}}function xu(t,a,l,e){ea[ge++]=t,ea[ge++]=a,ea[ge++]=l,ea[ge++]=e,Qf|=e,t.lanes|=e,t=t.alternate,t!==null&&(t.lanes|=e)}function Xf(t,a,l,e){return xu(t,a,l,e),Vi(t)}function Vl(t,a){return xu(t,null,null,a),Vi(t)}function Td(t,a,l){t.lanes|=l;var e=t.alternate;e!==null&&(e.lanes|=l);for(var n=!1,i=t.return;i!==null;)i.childLanes|=l,e=i.alternate,e!==null&&(e.childLanes|=l),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(n=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,n&&a!==null&&(n=31-Ft(l),t=i.hiddenUpdates,e=t[n],e===null?t[n]=[a]:e.push(a),a.lane=l|536870912),i):null}function Vi(t){if(50<Tn)throw Tn=0,hf=null,Error(x(185));for(var a=t.return;a!==null;)t=a,a=t.return;return t.tag===3?t.stateNode:null}var ve={};function Rp(t,a,l,e){this.tag=t,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=e,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kt(t,a,l,e){return new Rp(t,a,l,e)}function Lf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ya(t,a){var l=t.alternate;return l===null?(l=Kt(t.tag,a,t.key,t.mode),l.elementType=t.elementType,l.type=t.type,l.stateNode=t.stateNode,l.alternate=t,t.alternate=l):(l.pendingProps=a,l.type=t.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=t.flags&65011712,l.childLanes=t.childLanes,l.lanes=t.lanes,l.child=t.child,l.memoizedProps=t.memoizedProps,l.memoizedState=t.memoizedState,l.updateQueue=t.updateQueue,a=t.dependencies,l.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},l.sibling=t.sibling,l.index=t.index,l.ref=t.ref,l.refCleanup=t.refCleanup,l}function Ed(t,a){t.flags&=65011714;var l=t.alternate;return l===null?(t.childLanes=0,t.lanes=a,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=l.childLanes,t.lanes=l.lanes,t.child=l.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=l.memoizedProps,t.memoizedState=l.memoizedState,t.updateQueue=l.updateQueue,t.type=l.type,a=l.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),t}function _i(t,a,l,e,n,i){var u=0;if(e=t,typeof t==\"function\")Lf(t)&&(u=1);else if(typeof t==\"string\")u=Bb(t,l,Ta.current)?26:t===\"html\"||t===\"head\"||t===\"body\"?27:5;else t:switch(t){case Bc:return t=Kt(31,l,a,n),t.elementType=Bc,t.lanes=i,t;case oe:return Rl(l.children,n,i,a);case Lr:u=8,n|=24;break;case Rc:return t=Kt(12,l,a,n|2),t.elementType=Rc,t.lanes=i,t;case wc:return t=Kt(13,l,a,n),t.elementType=wc,t.lanes=i,t;case kc:return t=Kt(19,l,a,n),t.elementType=kc,t.lanes=i,t;default:if(typeof t==\"object\"&&t!==null)switch(t.$$typeof){case ka:u=10;break t;case Zr:u=9;break t;case Cf:u=11;break t;case Df:u=14;break t;case Ia:u=16,e=null;break t}u=29,l=Error(x(130,t===null?\"null\":typeof t,\"\")),e=null}return a=Kt(u,l,a,n),a.elementType=t,a.type=e,a.lanes=i,a}function Rl(t,a,l,e){return t=Kt(7,t,e,a),t.lanes=l,t}function dc(t,a,l){return t=Kt(6,t,null,a),t.lanes=l,t}function Ad(t){var a=Kt(18,null,null,0);return a.stateNode=t,a}function mc(t,a,l){return a=Kt(4,t.children!==null?t.children:[],t.key,a),a.lanes=l,a.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},a}var ks=new WeakMap;function fa(t,a){if(typeof t==\"object\"&&t!==null){var l=ks.get(t);return l!==void 0?l:(a={value:t,source:a,stack:vs(a)},ks.set(t,a),a)}return{value:t,source:a,stack:vs(a)}}var he=[],ye=0,Ki=null,Cn=0,ia=[],ua=0,hl=null,Sa=1,Na=\"\";function Ra(t,a){he[ye++]=Cn,he[ye++]=Ki,Ki=t,Cn=a}function Md(t,a,l){ia[ua++]=Sa,ia[ua++]=Na,ia[ua++]=hl,hl=t;var e=Sa;t=Na;var n=32-Ft(e)-1;e&=~(1<<n),l+=1;var i=32-Ft(a)+n;if(30<i){var u=n-n%5;i=(e&(1<<u)-1).toString(32),e>>=u,n-=u,Sa=1<<32-Ft(a)+n|l<<n|e,Na=i+t}else Sa=1<<i|l<<n|e,Na=t}function Zf(t){t.return!==null&&(Ra(t,1),Md(t,1,0))}function Vf(t){for(;t===Ki;)Ki=he[--ye],he[ye]=null,Cn=he[--ye],he[ye]=null;for(;t===hl;)hl=ia[--ua],ia[ua]=null,Na=ia[--ua],ia[ua]=null,Sa=ia[--ua],ia[ua]=null}function Od(t,a){ia[ua++]=Sa,ia[ua++]=Na,ia[ua++]=hl,Sa=a.id,Na=a.overflow,hl=t}var Mt=null,tt=null,Y=!1,sl=null,oa=!1,Fc=Error(x(519));function yl(t){var a=Error(x(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?\"text\":\"HTML\",\"\"));throw Dn(fa(a,t)),Fc}function Bs(t){var a=t.stateNode,l=t.type,e=t.memoizedProps;switch(a[At]=t,a[Xt]=e,l){case\"dialog\":k(\"cancel\",a),k(\"close\",a);break;case\"iframe\":case\"object\":case\"embed\":k(\"load\",a);break;case\"video\":case\"audio\":for(l=0;l<wn.length;l++)k(wn[l],a);break;case\"source\":k(\"error\",a);break;case\"img\":case\"image\":case\"link\":k(\"error\",a),k(\"load\",a);break;case\"details\":k(\"toggle\",a);break;case\"input\":k(\"invalid\",a),nd(a,e.value,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name,!0);break;case\"select\":k(\"invalid\",a);break;case\"textarea\":k(\"invalid\",a),ud(a,e.value,e.defaultValue,e.children)}l=e.children,typeof l!=\"string\"&&typeof l!=\"number\"&&typeof l!=\"bigint\"||a.textContent===\"\"+l||e.suppressHydrationWarning===!0||sm(a.textContent,l)?(e.popover!=null&&(k(\"beforetoggle\",a),k(\"toggle\",a)),e.onScroll!=null&&k(\"scroll\",a),e.onScrollEnd!=null&&k(\"scrollend\",a),e.onClick!=null&&(a.onclick=Ba),a=!0):a=!1,a||yl(t,!0)}function qs(t){for(Mt=t.return;Mt;)switch(Mt.tag){case 5:case 31:case 13:oa=!1;return;case 27:case 3:oa=!0;return;default:Mt=Mt.return}}function ie(t){if(t!==Mt)return!1;if(!Y)return qs(t),Y=!0,!1;var a=t.tag,l;if((l=a!==3&&a!==27)&&((l=a===5)&&(l=t.type,l=!(l!==\"form\"&&l!==\"button\")||zf(t.type,t.memoizedProps)),l=!l),l&&tt&&yl(t),qs(t),a===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(x(317));tt=Ar(t)}else if(a===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(x(317));tt=Ar(t)}else a===27?(a=tt,zl(t.type)?(t=Mf,Mf=null,tt=t):tt=a):tt=Mt?ra(t.stateNode.nextSibling):null;return!0}function ql(){tt=Mt=null,Y=!1}function pc(){var t=sl;return t!==null&&(Gt===null?Gt=t:Gt.push.apply(Gt,t),sl=null),t}function Dn(t){sl===null?sl=[t]:sl.push(t)}var Ic=Ea(null),Kl=null,qa=null;function tl(t,a,l){$(Ic,a._currentValue),a._currentValue=l}function ja(t){t._currentValue=Ic.current,Nt(Ic)}function Pc(t,a,l){for(;t!==null;){var e=t.alternate;if((t.childLanes&a)!==a?(t.childLanes|=a,e!==null&&(e.childLanes|=a)):e!==null&&(e.childLanes&a)!==a&&(e.childLanes|=a),t===l)break;t=t.return}}function tf(t,a,l,e){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var i=n.dependencies;if(i!==null){var u=n.child;i=i.firstContext;t:for(;i!==null;){var c=i;i=n;for(var f=0;f<a.length;f++)if(c.context===a[f]){i.lanes|=l,c=i.alternate,c!==null&&(c.lanes|=l),Pc(i.return,l,t),e||(u=null);break t}i=c.next}}else if(n.tag===18){if(u=n.return,u===null)throw Error(x(341));u.lanes|=l,i=u.alternate,i!==null&&(i.lanes|=l),Pc(u,l,t),u=null}else u=n.child;if(u!==null)u.return=n;else for(u=n;u!==null;){if(u===t){u=null;break}if(n=u.sibling,n!==null){n.return=u.return,u=n;break}u=u.return}n=u}}function Ge(t,a,l,e){t=null;for(var n=a,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var u=n.alternate;if(u===null)throw Error(x(387));if(u=u.memoizedProps,u!==null){var c=n.type;Pt(n.pendingProps.value,u.value)||(t!==null?t.push(c):t=[c])}}else if(n===ji.current){if(u=n.alternate,u===null)throw Error(x(387));u.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(Bn):t=[Bn])}n=n.return}t!==null&&tf(a,t,l,e),a.flags|=262144}function Ji(t){for(t=t.firstContext;t!==null;){if(!Pt(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Yl(t){Kl=t,qa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ot(t){return _d(Kl,t)}function bi(t,a){return Kl===null&&Yl(t),_d(t,a)}function _d(t,a){var l=a._currentValue;if(a={context:a,memoizedValue:l,next:null},qa===null){if(t===null)throw Error(x(308));qa=a,t.dependencies={lanes:0,firstContext:a},t.flags|=524288}else qa=qa.next=a;return l}var wp=typeof AbortController<\"u\"?AbortController:function(){var t=[],a=this.signal={aborted:!1,addEventListener:function(l,e){t.push(e)}};this.abort=function(){a.aborted=!0,t.forEach(function(l){return l()})}},kp=ht.unstable_scheduleCallback,Bp=ht.unstable_NormalPriority,rt={$$typeof:ka,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Kf(){return{controller:new wp,data:new Map,refCount:0}}function Vn(t){t.refCount--,t.refCount===0&&kp(Bp,function(){t.controller.abort()})}var gn=null,af=0,De=0,Te=null;function qp(t,a){if(gn===null){var l=gn=[];af=0,De=yo(),Te={status:\"pending\",value:void 0,then:function(e){l.push(e)}}}return af++,a.then(Ys,Ys),a}function Ys(){if(--af===0&&gn!==null){Te!==null&&(Te.status=\"fulfilled\");var t=gn;gn=null,De=0,Te=null;for(var a=0;a<t.length;a++)(0,t[a])()}}function Yp(t,a){var l=[],e={status:\"pending\",value:null,reason:null,then:function(n){l.push(n)}};return t.then(function(){e.status=\"fulfilled\",e.value=a;for(var n=0;n<l.length;n++)(0,l[n])(a)},function(n){for(e.status=\"rejected\",e.reason=n,n=0;n<l.length;n++)(0,l[n])(void 0)}),e}var js=C.S;C.S=function(t,a){X0=Wt(),typeof a==\"object\"&&a!==null&&typeof a.then==\"function\"&&qp(t,a),js!==null&&js(t,a)};var wl=Ea(null);function Jf(){var t=wl.current;return t!==null?t:W.pooledCache}function Ci(t,a){a===null?$(wl,wl.current):$(wl,a.pool)}function Cd(){var t=Jf();return t===null?null:{parent:rt._currentValue,pool:t}}var Qe=Error(x(460)),Wf=Error(x(474)),Su=Error(x(542)),Wi={then:function(){}};function Gs(t){return t=t.status,t===\"fulfilled\"||t===\"rejected\"}function Dd(t,a,l){switch(l=t[l],l===void 0?t.push(a):l!==a&&(a.then(Ba,Ba),a=l),a.status){case\"fulfilled\":return a.value;case\"rejected\":throw t=a.reason,Xs(t),t;default:if(typeof a.status==\"string\")a.then(Ba,Ba);else{if(t=W,t!==null&&100<t.shellSuspendCounter)throw Error(x(482));t=a,t.status=\"pending\",t.then(function(e){if(a.status===\"pending\"){var n=a;n.status=\"fulfilled\",n.value=e}},function(e){if(a.status===\"pending\"){var n=a;n.status=\"rejected\",n.reason=e}})}switch(a.status){case\"fulfilled\":return a.value;case\"rejected\":throw t=a.reason,Xs(t),t}throw kl=a,Qe}}function Dl(t){try{var a=t._init;return a(t._payload)}catch(l){throw l!==null&&typeof l==\"object\"&&typeof l.then==\"function\"?(kl=l,Qe):l}}var kl=null;function Qs(){if(kl===null)throw Error(x(459));var t=kl;return kl=null,t}function Xs(t){if(t===Qe||t===Su)throw Error(x(483))}var Ee=null,Un=0;function gi(t){var a=Un;return Un+=1,Ee===null&&(Ee=[]),Dd(Ee,t,a)}function ln(t,a){a=a.props.ref,t.ref=a!==void 0?a:null}function vi(t,a){throw a.$$typeof===E1?Error(x(525)):(t=Object.prototype.toString.call(a),Error(x(31,t===\"[object Object]\"?\"object with keys {\"+Object.keys(a).join(\", \")+\"}\":t)))}function Ud(t){function a(g,r){if(t){var m=g.deletions;m===null?(g.deletions=[r],g.flags|=16):m.push(r)}}function l(g,r){if(!t)return null;for(;r!==null;)a(g,r),r=r.sibling;return null}function e(g){for(var r=new Map;g!==null;)g.key!==null?r.set(g.key,g):r.set(g.index,g),g=g.sibling;return r}function n(g,r){return g=Ya(g,r),g.index=0,g.sibling=null,g}function i(g,r,m){return g.index=m,t?(m=g.alternate,m!==null?(m=m.index,m<r?(g.flags|=67108866,r):m):(g.flags|=67108866,r)):(g.flags|=1048576,r)}function u(g){return t&&g.alternate===null&&(g.flags|=67108866),g}function c(g,r,m,y){return r===null||r.tag!==6?(r=dc(m,g.mode,y),r.return=g,r):(r=n(r,m),r.return=g,r)}function f(g,r,m,y){var z=m.type;return z===oe?b(g,r,m.props.children,y,m.key):r!==null&&(r.elementType===z||typeof z==\"object\"&&z!==null&&z.$$typeof===Ia&&Dl(z)===r.type)?(r=n(r,m.props),ln(r,m),r.return=g,r):(r=_i(m.type,m.key,m.props,null,g.mode,y),ln(r,m),r.return=g,r)}function s(g,r,m,y){return r===null||r.tag!==4||r.stateNode.containerInfo!==m.containerInfo||r.stateNode.implementation!==m.implementation?(r=mc(m,g.mode,y),r.return=g,r):(r=n(r,m.children||[]),r.return=g,r)}function b(g,r,m,y,z){return r===null||r.tag!==7?(r=Rl(m,g.mode,y,z),r.return=g,r):(r=n(r,m),r.return=g,r)}function h(g,r,m){if(typeof r==\"string\"&&r!==\"\"||typeof r==\"number\"||typeof r==\"bigint\")return r=dc(\"\"+r,g.mode,m),r.return=g,r;if(typeof r==\"object\"&&r!==null){switch(r.$$typeof){case ci:return m=_i(r.type,r.key,r.props,null,g.mode,m),ln(m,r),m.return=g,m;case fn:return r=mc(r,g.mode,m),r.return=g,r;case Ia:return r=Dl(r),h(g,r,m)}if(on(r)||tn(r))return r=Rl(r,g.mode,m,null),r.return=g,r;if(typeof r.then==\"function\")return h(g,gi(r),m);if(r.$$typeof===ka)return h(g,bi(g,r),m);vi(g,r)}return null}function p(g,r,m,y){var z=r!==null?r.key:null;if(typeof m==\"string\"&&m!==\"\"||typeof m==\"number\"||typeof m==\"bigint\")return z!==null?null:c(g,r,\"\"+m,y);if(typeof m==\"object\"&&m!==null){switch(m.$$typeof){case ci:return m.key===z?f(g,r,m,y):null;case fn:return m.key===z?s(g,r,m,y):null;case Ia:return m=Dl(m),p(g,r,m,y)}if(on(m)||tn(m))return z!==null?null:b(g,r,m,y,null);if(typeof m.then==\"function\")return p(g,r,gi(m),y);if(m.$$typeof===ka)return p(g,r,bi(g,m),y);vi(g,m)}return null}function v(g,r,m,y,z){if(typeof y==\"string\"&&y!==\"\"||typeof y==\"number\"||typeof y==\"bigint\")return g=g.get(m)||null,c(r,g,\"\"+y,z);if(typeof y==\"object\"&&y!==null){switch(y.$$typeof){case ci:return g=g.get(y.key===null?m:y.key)||null,f(r,g,y,z);case fn:return g=g.get(y.key===null?m:y.key)||null,s(r,g,y,z);case Ia:return y=Dl(y),v(g,r,m,y,z)}if(on(y)||tn(y))return g=g.get(m)||null,b(r,g,y,z,null);if(typeof y.then==\"function\")return v(g,r,m,gi(y),z);if(y.$$typeof===ka)return v(g,r,m,bi(r,y),z);vi(r,y)}return null}function N(g,r,m,y){for(var z=null,O=null,A=r,D=r=0,E=null;A!==null&&D<m.length;D++){A.index>D?(E=A,A=null):E=A.sibling;var _=p(g,A,m[D],y);if(_===null){A===null&&(A=E);break}t&&A&&_.alternate===null&&a(g,A),r=i(_,r,D),O===null?z=_:O.sibling=_,O=_,A=E}if(D===m.length)return l(g,A),Y&&Ra(g,D),z;if(A===null){for(;D<m.length;D++)A=h(g,m[D],y),A!==null&&(r=i(A,r,D),O===null?z=A:O.sibling=A,O=A);return Y&&Ra(g,D),z}for(A=e(A);D<m.length;D++)E=v(A,g,D,m[D],y),E!==null&&(t&&E.alternate!==null&&A.delete(E.key===null?D:E.key),r=i(E,r,D),O===null?z=E:O.sibling=E,O=E);return t&&A.forEach(function(pt){return a(g,pt)}),Y&&Ra(g,D),z}function S(g,r,m,y){if(m==null)throw Error(x(151));for(var z=null,O=null,A=r,D=r=0,E=null,_=m.next();A!==null&&!_.done;D++,_=m.next()){A.index>D?(E=A,A=null):E=A.sibling;var pt=p(g,A,_.value,y);if(pt===null){A===null&&(A=E);break}t&&A&&pt.alternate===null&&a(g,A),r=i(pt,r,D),O===null?z=pt:O.sibling=pt,O=pt,A=E}if(_.done)return l(g,A),Y&&Ra(g,D),z;if(A===null){for(;!_.done;D++,_=m.next())_=h(g,_.value,y),_!==null&&(r=i(_,r,D),O===null?z=_:O.sibling=_,O=_);return Y&&Ra(g,D),z}for(A=e(A);!_.done;D++,_=m.next())_=v(A,g,D,_.value,y),_!==null&&(t&&_.alternate!==null&&A.delete(_.key===null?D:_.key),r=i(_,r,D),O===null?z=_:O.sibling=_,O=_);return t&&A.forEach(function(Tt){return a(g,Tt)}),Y&&Ra(g,D),z}function M(g,r,m,y){if(typeof m==\"object\"&&m!==null&&m.type===oe&&m.key===null&&(m=m.props.children),typeof m==\"object\"&&m!==null){switch(m.$$typeof){case ci:t:{for(var z=m.key;r!==null;){if(r.key===z){if(z=m.type,z===oe){if(r.tag===7){l(g,r.sibling),y=n(r,m.props.children),y.return=g,g=y;break t}}else if(r.elementType===z||typeof z==\"object\"&&z!==null&&z.$$typeof===Ia&&Dl(z)===r.type){l(g,r.sibling),y=n(r,m.props),ln(y,m),y.return=g,g=y;break t}l(g,r);break}else a(g,r);r=r.sibling}m.type===oe?(y=Rl(m.props.children,g.mode,y,m.key),y.return=g,g=y):(y=_i(m.type,m.key,m.props,null,g.mode,y),ln(y,m),y.return=g,g=y)}return u(g);case fn:t:{for(z=m.key;r!==null;){if(r.key===z)if(r.tag===4&&r.stateNode.containerInfo===m.containerInfo&&r.stateNode.implementation===m.implementation){l(g,r.sibling),y=n(r,m.children||[]),y.return=g,g=y;break t}else{l(g,r);break}else a(g,r);r=r.sibling}y=mc(m,g.mode,y),y.return=g,g=y}return u(g);case Ia:return m=Dl(m),M(g,r,m,y)}if(on(m))return N(g,r,m,y);if(tn(m)){if(z=tn(m),typeof z!=\"function\")throw Error(x(150));return m=z.call(m),S(g,r,m,y)}if(typeof m.then==\"function\")return M(g,r,gi(m),y);if(m.$$typeof===ka)return M(g,r,bi(g,m),y);vi(g,m)}return typeof m==\"string\"&&m!==\"\"||typeof m==\"number\"||typeof m==\"bigint\"?(m=\"\"+m,r!==null&&r.tag===6?(l(g,r.sibling),y=n(r,m),y.return=g,g=y):(l(g,r),y=dc(m,g.mode,y),y.return=g,g=y),u(g)):l(g,r)}return function(g,r,m,y){try{Un=0;var z=M(g,r,m,y);return Ee=null,z}catch(A){if(A===Qe||A===Su)throw A;var O=Kt(29,A,null,g.mode);return O.lanes=y,O.return=g,O}}}var jl=Ud(!0),Hd=Ud(!1),Pa=!1;function $f(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function lf(t,a){t=t.updateQueue,a.updateQueue===t&&(a.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function rl(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function dl(t,a,l){var e=t.updateQueue;if(e===null)return null;if(e=e.shared,(G&2)!==0){var n=e.pending;return n===null?a.next=a:(a.next=n.next,n.next=a),e.pending=a,a=Vi(t),Td(t,null,l),a}return xu(t,e,a,l),Vi(t)}function vn(t,a,l){if(a=a.updateQueue,a!==null&&(a=a.shared,(l&4194048)!==0)){var e=a.lanes;e&=t.pendingLanes,l|=e,a.lanes=l,Fr(t,l)}}function bc(t,a){var l=t.updateQueue,e=t.alternate;if(e!==null&&(e=e.updateQueue,l===e)){var n=null,i=null;if(l=l.firstBaseUpdate,l!==null){do{var u={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};i===null?n=i=u:i=i.next=u,l=l.next}while(l!==null);i===null?n=i=a:i=i.next=a}else n=i=a;l={baseState:e.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:e.shared,callbacks:e.callbacks},t.updateQueue=l;return}t=l.lastBaseUpdate,t===null?l.firstBaseUpdate=a:t.next=a,l.lastBaseUpdate=a}var ef=!1;function hn(){if(ef){var t=Te;if(t!==null)throw t}}function yn(t,a,l,e){ef=!1;var n=t.updateQueue;Pa=!1;var i=n.firstBaseUpdate,u=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var f=c,s=f.next;f.next=null,u===null?i=s:u.next=s,u=f;var b=t.alternate;b!==null&&(b=b.updateQueue,c=b.lastBaseUpdate,c!==u&&(c===null?b.firstBaseUpdate=s:c.next=s,b.lastBaseUpdate=f))}if(i!==null){var h=n.baseState;u=0,b=s=f=null,c=i;do{var p=c.lane&-536870913,v=p!==c.lane;if(v?(q&p)===p:(e&p)===p){p!==0&&p===De&&(ef=!0),b!==null&&(b=b.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var N=t,S=c;p=a;var M=l;switch(S.tag){case 1:if(N=S.payload,typeof N==\"function\"){h=N.call(M,h,p);break t}h=N;break t;case 3:N.flags=N.flags&-65537|128;case 0:if(N=S.payload,p=typeof N==\"function\"?N.call(M,h,p):N,p==null)break t;h=at({},h,p);break t;case 2:Pa=!0}}p=c.callback,p!==null&&(t.flags|=64,v&&(t.flags|=8192),v=n.callbacks,v===null?n.callbacks=[p]:v.push(p))}else v={lane:p,tag:c.tag,payload:c.payload,callback:c.callback,next:null},b===null?(s=b=v,f=h):b=b.next=v,u|=p;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;v=c,c=v.next,v.next=null,n.lastBaseUpdate=v,n.shared.pending=null}}while(!0);b===null&&(f=h),n.baseState=f,n.firstBaseUpdate=s,n.lastBaseUpdate=b,i===null&&(n.shared.lanes=0),Sl|=u,t.lanes=u,t.memoizedState=h}}function Rd(t,a){if(typeof t!=\"function\")throw Error(x(191,t));t.call(a)}function wd(t,a){var l=t.callbacks;if(l!==null)for(t.callbacks=null,t=0;t<l.length;t++)Rd(l[t],a)}var Ue=Ea(null),$i=Ea(0);function Ls(t,a){t=Va,$($i,t),$(Ue,a),Va=t|a.baseLanes}function nf(){$($i,Va),$(Ue,Ue.current)}function Ff(){Va=$i.current,Nt(Ue),Nt($i)}var ta=Ea(null),sa=null;function al(t){var a=t.alternate;$(ct,ct.current&1),$(ta,t),sa===null&&(a===null||Ue.current!==null||a.memoizedState!==null)&&(sa=t)}function uf(t){$(ct,ct.current),$(ta,t),sa===null&&(sa=t)}function kd(t){t.tag===22?($(ct,ct.current),$(ta,t),sa===null&&(sa=t)):ll(t)}function ll(){$(ct,ct.current),$(ta,ta.current)}function Vt(t){Nt(ta),sa===t&&(sa=null),Nt(ct)}var ct=Ea(0);function Fi(t){for(var a=t;a!==null;){if(a.tag===13){var l=a.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||Ef(l)||Af(l)))return a}else if(a.tag===19&&(a.memoizedProps.revealOrder===\"forwards\"||a.memoizedProps.revealOrder===\"backwards\"||a.memoizedProps.revealOrder===\"unstable_legacy-backwards\"||a.memoizedProps.revealOrder===\"together\")){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var Xa=0,H=null,K=null,ot=null,Ii=!1,Ae=!1,Gl=!1,Pi=0,Hn=0,Me=null,jp=0;function it(){throw Error(x(321))}function If(t,a){if(a===null)return!1;for(var l=0;l<a.length&&l<t.length;l++)if(!Pt(t[l],a[l]))return!1;return!0}function Pf(t,a,l,e,n,i){return Xa=i,H=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,C.H=t===null||t.memoizedState===null?m0:so,Gl=!1,i=l(e,n),Gl=!1,Ae&&(i=qd(a,l,e,n)),Bd(t),i}function Bd(t){C.H=Rn;var a=K!==null&&K.next!==null;if(Xa=0,ot=K=H=null,Ii=!1,Hn=0,Me=null,a)throw Error(x(300));t===null||dt||(t=t.dependencies,t!==null&&Ji(t)&&(dt=!0))}function qd(t,a,l,e){H=t;var n=0;do{if(Ae&&(Me=null),Hn=0,Ae=!1,25<=n)throw Error(x(301));if(n+=1,ot=K=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}C.H=p0,i=a(l,e)}while(Ae);return i}function Gp(){var t=C.H,a=t.useState()[0];return a=typeof a.then==\"function\"?Kn(a):a,t=t.useState()[0],(K!==null?K.memoizedState:null)!==t&&(H.flags|=1024),a}function to(){var t=Pi!==0;return Pi=0,t}function ao(t,a,l){a.updateQueue=t.updateQueue,a.flags&=-2053,t.lanes&=~l}function lo(t){if(Ii){for(t=t.memoizedState;t!==null;){var a=t.queue;a!==null&&(a.pending=null),t=t.next}Ii=!1}Xa=0,ot=K=H=null,Ae=!1,Hn=Pi=0,Me=null}function Rt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ot===null?H.memoizedState=ot=t:ot=ot.next=t,ot}function ft(){if(K===null){var t=H.alternate;t=t!==null?t.memoizedState:null}else t=K.next;var a=ot===null?H.memoizedState:ot.next;if(a!==null)ot=a,K=t;else{if(t===null)throw H.alternate===null?Error(x(467)):Error(x(310));K=t,t={memoizedState:K.memoizedState,baseState:K.baseState,baseQueue:K.baseQueue,queue:K.queue,next:null},ot===null?H.memoizedState=ot=t:ot=ot.next=t}return ot}function Nu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Kn(t){var a=Hn;return Hn+=1,Me===null&&(Me=[]),t=Dd(Me,t,a),a=H,(ot===null?a.memoizedState:ot.next)===null&&(a=a.alternate,C.H=a===null||a.memoizedState===null?m0:so),t}function zu(t){if(t!==null&&typeof t==\"object\"){if(typeof t.then==\"function\")return Kn(t);if(t.$$typeof===ka)return Ot(t)}throw Error(x(438,String(t)))}function eo(t){var a=null,l=H.updateQueue;if(l!==null&&(a=l.memoCache),a==null){var e=H.alternate;e!==null&&(e=e.updateQueue,e!==null&&(e=e.memoCache,e!=null&&(a={data:e.data.map(function(n){return n.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),l===null&&(l=Nu(),H.updateQueue=l),l.memoCache=a,l=a.data[a.index],l===void 0)for(l=a.data[a.index]=Array(t),e=0;e<t;e++)l[e]=A1;return a.index++,l}function La(t,a){return typeof a==\"function\"?a(t):a}function Di(t){var a=ft();return no(a,K,t)}function no(t,a,l){var e=t.queue;if(e===null)throw Error(x(311));e.lastRenderedReducer=l;var n=t.baseQueue,i=e.pending;if(i!==null){if(n!==null){var u=n.next;n.next=i.next,i.next=u}a.baseQueue=n=i,e.pending=null}if(i=t.baseState,n===null)t.memoizedState=i;else{a=n.next;var c=u=null,f=null,s=a,b=!1;do{var h=s.lane&-536870913;if(h!==s.lane?(q&h)===h:(Xa&h)===h){var p=s.revertLane;if(p===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null}),h===De&&(b=!0);else if((Xa&p)===p){s=s.next,p===De&&(b=!0);continue}else h={lane:0,revertLane:s.revertLane,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},f===null?(c=f=h,u=i):f=f.next=h,H.lanes|=p,Sl|=p;h=s.action,Gl&&l(i,h),i=s.hasEagerState?s.eagerState:l(i,h)}else p={lane:h,revertLane:s.revertLane,gesture:s.gesture,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},f===null?(c=f=p,u=i):f=f.next=p,H.lanes|=h,Sl|=h;s=s.next}while(s!==null&&s!==a);if(f===null?u=i:f.next=c,!Pt(i,t.memoizedState)&&(dt=!0,b&&(l=Te,l!==null)))throw l;t.memoizedState=i,t.baseState=u,t.baseQueue=f,e.lastRenderedState=i}return n===null&&(e.lanes=0),[t.memoizedState,e.dispatch]}function gc(t){var a=ft(),l=a.queue;if(l===null)throw Error(x(311));l.lastRenderedReducer=t;var e=l.dispatch,n=l.pending,i=a.memoizedState;if(n!==null){l.pending=null;var u=n=n.next;do i=t(i,u.action),u=u.next;while(u!==n);Pt(i,a.memoizedState)||(dt=!0),a.memoizedState=i,a.baseQueue===null&&(a.baseState=i),l.lastRenderedState=i}return[i,e]}function Yd(t,a,l){var e=H,n=ft(),i=Y;if(i){if(l===void 0)throw Error(x(407));l=l()}else l=a();var u=!Pt((K||n).memoizedState,l);if(u&&(n.memoizedState=l,dt=!0),n=n.queue,io(Qd.bind(null,e,n,t),[t]),n.getSnapshot!==a||u||ot!==null&&ot.memoizedState.tag&1){if(e.flags|=2048,He(9,{destroy:void 0},Gd.bind(null,e,n,l,a),null),W===null)throw Error(x(349));i||(Xa&127)!==0||jd(e,a,l)}return l}function jd(t,a,l){t.flags|=16384,t={getSnapshot:a,value:l},a=H.updateQueue,a===null?(a=Nu(),H.updateQueue=a,a.stores=[t]):(l=a.stores,l===null?a.stores=[t]:l.push(t))}function Gd(t,a,l,e){a.value=l,a.getSnapshot=e,Xd(a)&&Ld(t)}function Qd(t,a,l){return l(function(){Xd(a)&&Ld(t)})}function Xd(t){var a=t.getSnapshot;t=t.value;try{var l=a();return!Pt(t,l)}catch{return!0}}function Ld(t){var a=Vl(t,2);a!==null&&Qt(a,t,2)}function cf(t){var a=Rt();if(typeof t==\"function\"){var l=t;if(t=l(),Gl){nl(!0);try{l()}finally{nl(!1)}}}return a.memoizedState=a.baseState=t,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:La,lastRenderedState:t},a}function Zd(t,a,l,e){return t.baseState=l,no(t,K,typeof e==\"function\"?e:La)}function Qp(t,a,l,e,n){if(Eu(t))throw Error(x(485));if(t=a.action,t!==null){var i={payload:n,action:t,next:null,isTransition:!0,status:\"pending\",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};C.T!==null?l(!0):i.isTransition=!1,e(i),l=a.pending,l===null?(i.next=a.pending=i,Vd(a,i)):(i.next=l.next,a.pending=l.next=i)}}function Vd(t,a){var l=a.action,e=a.payload,n=t.state;if(a.isTransition){var i=C.T,u={};C.T=u;try{var c=l(n,e),f=C.S;f!==null&&f(u,c),Zs(t,a,c)}catch(s){ff(t,a,s)}finally{i!==null&&u.types!==null&&(i.types=u.types),C.T=i}}else try{i=l(n,e),Zs(t,a,i)}catch(s){ff(t,a,s)}}function Zs(t,a,l){l!==null&&typeof l==\"object\"&&typeof l.then==\"function\"?l.then(function(e){Vs(t,a,e)},function(e){return ff(t,a,e)}):Vs(t,a,l)}function Vs(t,a,l){a.status=\"fulfilled\",a.value=l,Kd(a),t.state=l,a=t.pending,a!==null&&(l=a.next,l===a?t.pending=null:(l=l.next,a.next=l,Vd(t,l)))}function ff(t,a,l){var e=t.pending;if(t.pending=null,e!==null){e=e.next;do a.status=\"rejected\",a.reason=l,Kd(a),a=a.next;while(a!==e)}t.action=null}function Kd(t){t=t.listeners;for(var a=0;a<t.length;a++)(0,t[a])()}function Jd(t,a){return a}function Ks(t,a){if(Y){var l=W.formState;if(l!==null){t:{var e=H;if(Y){if(tt){a:{for(var n=tt,i=oa;n.nodeType!==8;){if(!i){n=null;break a}if(n=ra(n.nextSibling),n===null){n=null;break a}}i=n.data,n=i===\"F!\"||i===\"F\"?n:null}if(n){tt=ra(n.nextSibling),e=n.data===\"F!\";break t}}yl(e)}e=!1}e&&(a=l[0])}}return l=Rt(),l.memoizedState=l.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jd,lastRenderedState:a},l.queue=e,l=s0.bind(null,H,e),e.dispatch=l,e=cf(!1),i=oo.bind(null,H,!1,e.queue),e=Rt(),n={state:a,dispatch:null,action:t,pending:null},e.queue=n,l=Qp.bind(null,H,n,i,l),n.dispatch=l,e.memoizedState=t,[a,l,!1]}function Js(t){var a=ft();return Wd(a,K,t)}function Wd(t,a,l){if(a=no(t,a,Jd)[0],t=Di(La)[0],typeof a==\"object\"&&a!==null&&typeof a.then==\"function\")try{var e=Kn(a)}catch(u){throw u===Qe?Su:u}else e=a;a=ft();var n=a.queue,i=n.dispatch;return l!==a.memoizedState&&(H.flags|=2048,He(9,{destroy:void 0},Xp.bind(null,n,l),null)),[e,i,t]}function Xp(t,a){t.action=a}function Ws(t){var a=ft(),l=K;if(l!==null)return Wd(a,l,t);ft(),a=a.memoizedState,l=ft();var e=l.queue.dispatch;return l.memoizedState=t,[a,e,!1]}function He(t,a,l,e){return t={tag:t,create:l,deps:e,inst:a,next:null},a=H.updateQueue,a===null&&(a=Nu(),H.updateQueue=a),l=a.lastEffect,l===null?a.lastEffect=t.next=t:(e=l.next,l.next=t,t.next=e,a.lastEffect=t),t}function $d(){return ft().memoizedState}function Ui(t,a,l,e){var n=Rt();H.flags|=t,n.memoizedState=He(1|a,{destroy:void 0},l,e===void 0?null:e)}function Tu(t,a,l,e){var n=ft();e=e===void 0?null:e;var i=n.memoizedState.inst;K!==null&&e!==null&&If(e,K.memoizedState.deps)?n.memoizedState=He(a,i,l,e):(H.flags|=t,n.memoizedState=He(1|a,i,l,e))}function $s(t,a){Ui(8390656,8,t,a)}function io(t,a){Tu(2048,8,t,a)}function Lp(t){H.flags|=4;var a=H.updateQueue;if(a===null)a=Nu(),H.updateQueue=a,a.events=[t];else{var l=a.events;l===null?a.events=[t]:l.push(t)}}function Fd(t){var a=ft().memoizedState;return Lp({ref:a,nextImpl:t}),function(){if((G&2)!==0)throw Error(x(440));return a.impl.apply(void 0,arguments)}}function Id(t,a){return Tu(4,2,t,a)}function Pd(t,a){return Tu(4,4,t,a)}function t0(t,a){if(typeof a==\"function\"){t=t();var l=a(t);return function(){typeof l==\"function\"?l():a(null)}}if(a!=null)return t=t(),a.current=t,function(){a.current=null}}function a0(t,a,l){l=l!=null?l.concat([t]):null,Tu(4,4,t0.bind(null,a,t),l)}function uo(){}function l0(t,a){var l=ft();a=a===void 0?null:a;var e=l.memoizedState;return a!==null&&If(a,e[1])?e[0]:(l.memoizedState=[t,a],t)}function e0(t,a){var l=ft();a=a===void 0?null:a;var e=l.memoizedState;if(a!==null&&If(a,e[1]))return e[0];if(e=t(),Gl){nl(!0);try{t()}finally{nl(!1)}}return l.memoizedState=[e,a],e}function co(t,a,l){return l===void 0||(Xa&1073741824)!==0&&(q&261930)===0?t.memoizedState=a:(t.memoizedState=l,t=Z0(),H.lanes|=t,Sl|=t,l)}function n0(t,a,l,e){return Pt(l,a)?l:Ue.current!==null?(t=co(t,l,e),Pt(t,a)||(dt=!0),t):(Xa&42)===0||(Xa&1073741824)!==0&&(q&261930)===0?(dt=!0,t.memoizedState=l):(t=Z0(),H.lanes|=t,Sl|=t,a)}function i0(t,a,l,e,n){var i=Q.p;Q.p=i!==0&&8>i?i:8;var u=C.T,c={};C.T=c,oo(t,!1,a,l);try{var f=n(),s=C.S;if(s!==null&&s(c,f),f!==null&&typeof f==\"object\"&&typeof f.then==\"function\"){var b=Yp(f,e);xn(t,a,b,It(t))}else xn(t,a,e,It(t))}catch(h){xn(t,a,{then:function(){},status:\"rejected\",reason:h},It())}finally{Q.p=i,u!==null&&c.types!==null&&(u.types=c.types),C.T=u}}function Zp(){}function of(t,a,l,e){if(t.tag!==5)throw Error(x(476));var n=u0(t).queue;i0(t,n,a,Hl,l===null?Zp:function(){return c0(t),l(e)})}function u0(t){var a=t.memoizedState;if(a!==null)return a;a={memoizedState:Hl,baseState:Hl,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:La,lastRenderedState:Hl},next:null};var l={};return a.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:La,lastRenderedState:l},next:null},t.memoizedState=a,t=t.alternate,t!==null&&(t.memoizedState=a),a}function c0(t){var a=u0(t);a.next===null&&(a=t.alternate.memoizedState),xn(t,a.next.queue,{},It())}function fo(){return Ot(Bn)}function f0(){return ft().memoizedState}function o0(){return ft().memoizedState}function Vp(t){for(var a=t.return;a!==null;){switch(a.tag){case 24:case 3:var l=It();t=rl(l);var e=dl(a,t,l);e!==null&&(Qt(e,a,l),vn(e,a,l)),a={cache:Kf()},t.payload=a;return}a=a.return}}function Kp(t,a,l){var e=It();l={lane:e,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Eu(t)?r0(a,l):(l=Xf(t,a,l,e),l!==null&&(Qt(l,t,e),d0(l,a,e)))}function s0(t,a,l){var e=It();xn(t,a,l,e)}function xn(t,a,l,e){var n={lane:e,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(Eu(t))r0(a,n);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=a.lastRenderedReducer,i!==null))try{var u=a.lastRenderedState,c=i(u,l);if(n.hasEagerState=!0,n.eagerState=c,Pt(c,u))return xu(t,a,n,0),W===null&&yu(),!1}catch{}if(l=Xf(t,a,n,e),l!==null)return Qt(l,t,e),d0(l,a,e),!0}return!1}function oo(t,a,l,e){if(e={lane:2,revertLane:yo(),gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},Eu(t)){if(a)throw Error(x(479))}else a=Xf(t,l,e,2),a!==null&&Qt(a,t,2)}function Eu(t){var a=t.alternate;return t===H||a!==null&&a===H}function r0(t,a){Ae=Ii=!0;var l=t.pending;l===null?a.next=a:(a.next=l.next,l.next=a),t.pending=a}function d0(t,a,l){if((l&4194048)!==0){var e=a.lanes;e&=t.pendingLanes,l|=e,a.lanes=l,Fr(t,l)}}var Rn={readContext:Ot,use:zu,useCallback:it,useContext:it,useEffect:it,useImperativeHandle:it,useLayoutEffect:it,useInsertionEffect:it,useMemo:it,useReducer:it,useRef:it,useState:it,useDebugValue:it,useDeferredValue:it,useTransition:it,useSyncExternalStore:it,useId:it,useHostTransitionStatus:it,useFormState:it,useActionState:it,useOptimistic:it,useMemoCache:it,useCacheRefresh:it};Rn.useEffectEvent=it;var m0={readContext:Ot,use:zu,useCallback:function(t,a){return Rt().memoizedState=[t,a===void 0?null:a],t},useContext:Ot,useEffect:$s,useImperativeHandle:function(t,a,l){l=l!=null?l.concat([t]):null,Ui(4194308,4,t0.bind(null,a,t),l)},useLayoutEffect:function(t,a){return Ui(4194308,4,t,a)},useInsertionEffect:function(t,a){Ui(4,2,t,a)},useMemo:function(t,a){var l=Rt();a=a===void 0?null:a;var e=t();if(Gl){nl(!0);try{t()}finally{nl(!1)}}return l.memoizedState=[e,a],e},useReducer:function(t,a,l){var e=Rt();if(l!==void 0){var n=l(a);if(Gl){nl(!0);try{l(a)}finally{nl(!1)}}}else n=a;return e.memoizedState=e.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},e.queue=t,t=t.dispatch=Kp.bind(null,H,t),[e.memoizedState,t]},useRef:function(t){var a=Rt();return t={current:t},a.memoizedState=t},useState:function(t){t=cf(t);var a=t.queue,l=s0.bind(null,H,a);return a.dispatch=l,[t.memoizedState,l]},useDebugValue:uo,useDeferredValue:function(t,a){var l=Rt();return co(l,t,a)},useTransition:function(){var t=cf(!1);return t=i0.bind(null,H,t.queue,!0,!1),Rt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,a,l){var e=H,n=Rt();if(Y){if(l===void 0)throw Error(x(407));l=l()}else{if(l=a(),W===null)throw Error(x(349));(q&127)!==0||jd(e,a,l)}n.memoizedState=l;var i={value:l,getSnapshot:a};return n.queue=i,$s(Qd.bind(null,e,i,t),[t]),e.flags|=2048,He(9,{destroy:void 0},Gd.bind(null,e,i,l,a),null),l},useId:function(){var t=Rt(),a=W.identifierPrefix;if(Y){var l=Na,e=Sa;l=(e&~(1<<32-Ft(e)-1)).toString(32)+l,a=\"_\"+a+\"R_\"+l,l=Pi++,0<l&&(a+=\"H\"+l.toString(32)),a+=\"_\"}else l=jp++,a=\"_\"+a+\"r_\"+l.toString(32)+\"_\";return t.memoizedState=a},useHostTransitionStatus:fo,useFormState:Ks,useActionState:Ks,useOptimistic:function(t){var a=Rt();a.memoizedState=a.baseState=t;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=l,a=oo.bind(null,H,!0,l),l.dispatch=a,[t,a]},useMemoCache:eo,useCacheRefresh:function(){return Rt().memoizedState=Vp.bind(null,H)},useEffectEvent:function(t){var a=Rt(),l={impl:t};return a.memoizedState=l,function(){if((G&2)!==0)throw Error(x(440));return l.impl.apply(void 0,arguments)}}},so={readContext:Ot,use:zu,useCallback:l0,useContext:Ot,useEffect:io,useImperativeHandle:a0,useInsertionEffect:Id,useLayoutEffect:Pd,useMemo:e0,useReducer:Di,useRef:$d,useState:function(){return Di(La)},useDebugValue:uo,useDeferredValue:function(t,a){var l=ft();return n0(l,K.memoizedState,t,a)},useTransition:function(){var t=Di(La)[0],a=ft().memoizedState;return[typeof t==\"boolean\"?t:Kn(t),a]},useSyncExternalStore:Yd,useId:f0,useHostTransitionStatus:fo,useFormState:Js,useActionState:Js,useOptimistic:function(t,a){var l=ft();return Zd(l,K,t,a)},useMemoCache:eo,useCacheRefresh:o0};so.useEffectEvent=Fd;var p0={readContext:Ot,use:zu,useCallback:l0,useContext:Ot,useEffect:io,useImperativeHandle:a0,useInsertionEffect:Id,useLayoutEffect:Pd,useMemo:e0,useReducer:gc,useRef:$d,useState:function(){return gc(La)},useDebugValue:uo,useDeferredValue:function(t,a){var l=ft();return K===null?co(l,t,a):n0(l,K.memoizedState,t,a)},useTransition:function(){var t=gc(La)[0],a=ft().memoizedState;return[typeof t==\"boolean\"?t:Kn(t),a]},useSyncExternalStore:Yd,useId:f0,useHostTransitionStatus:fo,useFormState:Ws,useActionState:Ws,useOptimistic:function(t,a){var l=ft();return K!==null?Zd(l,K,t,a):(l.baseState=t,[t,l.queue.dispatch])},useMemoCache:eo,useCacheRefresh:o0};p0.useEffectEvent=Fd;function vc(t,a,l,e){a=t.memoizedState,l=l(e,a),l=l==null?a:at({},a,l),t.memoizedState=l,t.lanes===0&&(t.updateQueue.baseState=l)}var sf={enqueueSetState:function(t,a,l){t=t._reactInternals;var e=It(),n=rl(e);n.payload=a,l!=null&&(n.callback=l),a=dl(t,n,e),a!==null&&(Qt(a,t,e),vn(a,t,e))},enqueueReplaceState:function(t,a,l){t=t._reactInternals;var e=It(),n=rl(e);n.tag=1,n.payload=a,l!=null&&(n.callback=l),a=dl(t,n,e),a!==null&&(Qt(a,t,e),vn(a,t,e))},enqueueForceUpdate:function(t,a){t=t._reactInternals;var l=It(),e=rl(l);e.tag=2,a!=null&&(e.callback=a),a=dl(t,e,l),a!==null&&(Qt(a,t,l),vn(a,t,l))}};function Fs(t,a,l,e,n,i,u){return t=t.stateNode,typeof t.shouldComponentUpdate==\"function\"?t.shouldComponentUpdate(e,i,u):a.prototype&&a.prototype.isPureReactComponent?!_n(l,e)||!_n(n,i):!0}function Is(t,a,l,e){t=a.state,typeof a.componentWillReceiveProps==\"function\"&&a.componentWillReceiveProps(l,e),typeof a.UNSAFE_componentWillReceiveProps==\"function\"&&a.UNSAFE_componentWillReceiveProps(l,e),a.state!==t&&sf.enqueueReplaceState(a,a.state,null)}function Ql(t,a){var l=a;if(\"ref\"in a){l={};for(var e in a)e!==\"ref\"&&(l[e]=a[e])}if(t=t.defaultProps){l===a&&(l=at({},l));for(var n in t)l[n]===void 0&&(l[n]=t[n])}return l}function b0(t){Zi(t)}function g0(t){console.error(t)}function v0(t){Zi(t)}function tu(t,a){try{var l=t.onUncaughtError;l(a.value,{componentStack:a.stack})}catch(e){setTimeout(function(){throw e})}}function Ps(t,a,l){try{var e=t.onCaughtError;e(l.value,{componentStack:l.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function rf(t,a,l){return l=rl(l),l.tag=3,l.payload={element:null},l.callback=function(){tu(t,a)},l}function h0(t){return t=rl(t),t.tag=3,t}function y0(t,a,l,e){var n=l.type.getDerivedStateFromError;if(typeof n==\"function\"){var i=e.value;t.payload=function(){return n(i)},t.callback=function(){Ps(a,l,e)}}var u=l.stateNode;u!==null&&typeof u.componentDidCatch==\"function\"&&(t.callback=function(){Ps(a,l,e),typeof n!=\"function\"&&(ml===null?ml=new Set([this]):ml.add(this));var c=e.stack;this.componentDidCatch(e.value,{componentStack:c!==null?c:\"\"})})}function Jp(t,a,l,e,n){if(l.flags|=32768,e!==null&&typeof e==\"object\"&&typeof e.then==\"function\"){if(a=l.alternate,a!==null&&Ge(a,l,n,!0),l=ta.current,l!==null){switch(l.tag){case 31:case 13:return sa===null?iu():l.alternate===null&&ut===0&&(ut=3),l.flags&=-257,l.flags|=65536,l.lanes=n,e===Wi?l.flags|=16384:(a=l.updateQueue,a===null?l.updateQueue=new Set([e]):a.add(e),Oc(t,e,n)),!1;case 22:return l.flags|=65536,e===Wi?l.flags|=16384:(a=l.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([e])},l.updateQueue=a):(l=a.retryQueue,l===null?a.retryQueue=new Set([e]):l.add(e)),Oc(t,e,n)),!1}throw Error(x(435,l.tag))}return Oc(t,e,n),iu(),!1}if(Y)return a=ta.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=n,e!==Fc&&(t=Error(x(422),{cause:e}),Dn(fa(t,l)))):(e!==Fc&&(a=Error(x(423),{cause:e}),Dn(fa(a,l))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,e=fa(e,l),n=rf(t.stateNode,e,n),bc(t,n),ut!==4&&(ut=2)),!1;var i=Error(x(520),{cause:e});if(i=fa(i,l),zn===null?zn=[i]:zn.push(i),ut!==4&&(ut=2),a===null)return!0;e=fa(e,l),l=a;do{switch(l.tag){case 3:return l.flags|=65536,t=n&-n,l.lanes|=t,t=rf(l.stateNode,e,t),bc(l,t),!1;case 1:if(a=l.type,i=l.stateNode,(l.flags&128)===0&&(typeof a.getDerivedStateFromError==\"function\"||i!==null&&typeof i.componentDidCatch==\"function\"&&(ml===null||!ml.has(i))))return l.flags|=65536,n&=-n,l.lanes|=n,n=h0(n),y0(n,t,l,e),bc(l,n),!1}l=l.return}while(l!==null);return!1}var ro=Error(x(461)),dt=!1;function Et(t,a,l,e){a.child=t===null?Hd(a,null,l,e):jl(a,t.child,l,e)}function tr(t,a,l,e,n){l=l.render;var i=a.ref;if(\"ref\"in e){var u={};for(var c in e)c!==\"ref\"&&(u[c]=e[c])}else u=e;return Yl(a),e=Pf(t,a,l,u,i,n),c=to(),t!==null&&!dt?(ao(t,a,n),Za(t,a,n)):(Y&&c&&Zf(a),a.flags|=1,Et(t,a,e,n),a.child)}function ar(t,a,l,e,n){if(t===null){var i=l.type;return typeof i==\"function\"&&!Lf(i)&&i.defaultProps===void 0&&l.compare===null?(a.tag=15,a.type=i,x0(t,a,i,e,n)):(t=_i(l.type,null,e,a,a.mode,n),t.ref=a.ref,t.return=a,a.child=t)}if(i=t.child,!mo(t,n)){var u=i.memoizedProps;if(l=l.compare,l=l!==null?l:_n,l(u,e)&&t.ref===a.ref)return Za(t,a,n)}return a.flags|=1,t=Ya(i,e),t.ref=a.ref,t.return=a,a.child=t}function x0(t,a,l,e,n){if(t!==null){var i=t.memoizedProps;if(_n(i,e)&&t.ref===a.ref)if(dt=!1,a.pendingProps=e=i,mo(t,n))(t.flags&131072)!==0&&(dt=!0);else return a.lanes=t.lanes,Za(t,a,n)}return df(t,a,l,e,n)}function S0(t,a,l,e){var n=e.children,i=t!==null?t.memoizedState:null;if(t===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.mode===\"hidden\"){if((a.flags&128)!==0){if(i=i!==null?i.baseLanes|l:l,t!==null){for(e=a.child=t.child,n=0;e!==null;)n=n|e.lanes|e.childLanes,e=e.sibling;e=n&~i}else e=0,a.child=null;return lr(t,a,i,l,e)}if((l&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ci(a,i!==null?i.cachePool:null),i!==null?Ls(a,i):nf(),kd(a);else return e=a.lanes=536870912,lr(t,a,i!==null?i.baseLanes|l:l,l,e)}else i!==null?(Ci(a,i.cachePool),Ls(a,i),ll(a),a.memoizedState=null):(t!==null&&Ci(a,null),nf(),ll(a));return Et(t,a,n,l),a.child}function rn(t,a){return t!==null&&t.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function lr(t,a,l,e,n){var i=Jf();return i=i===null?null:{parent:rt._currentValue,pool:i},a.memoizedState={baseLanes:l,cachePool:i},t!==null&&Ci(a,null),nf(),kd(a),t!==null&&Ge(t,a,e,!0),a.childLanes=n,null}function Hi(t,a){return a=au({mode:a.mode,children:a.children},t.mode),a.ref=t.ref,t.child=a,a.return=t,a}function er(t,a,l){return jl(a,t.child,null,l),t=Hi(a,a.pendingProps),t.flags|=2,Vt(a),a.memoizedState=null,t}function Wp(t,a,l){var e=a.pendingProps,n=(a.flags&128)!==0;if(a.flags&=-129,t===null){if(Y){if(e.mode===\"hidden\")return t=Hi(a,e),a.lanes=536870912,rn(null,t);if(uf(a),(t=tt)?(t=mm(t,oa),t=t!==null&&t.data===\"&\"?t:null,t!==null&&(a.memoizedState={dehydrated:t,treeContext:hl!==null?{id:Sa,overflow:Na}:null,retryLane:536870912,hydrationErrors:null},l=Ad(t),l.return=a,a.child=l,Mt=a,tt=null)):t=null,t===null)throw yl(a);return a.lanes=536870912,null}return Hi(a,e)}var i=t.memoizedState;if(i!==null){var u=i.dehydrated;if(uf(a),n)if(a.flags&256)a.flags&=-257,a=er(t,a,l);else if(a.memoizedState!==null)a.child=t.child,a.flags|=128,a=null;else throw Error(x(558));else if(dt||Ge(t,a,l,!1),n=(l&t.childLanes)!==0,dt||n){if(e=W,e!==null&&(u=Ir(e,l),u!==0&&u!==i.retryLane))throw i.retryLane=u,Vl(t,u),Qt(e,t,u),ro;iu(),a=er(t,a,l)}else t=i.treeContext,tt=ra(u.nextSibling),Mt=a,Y=!0,sl=null,oa=!1,t!==null&&Od(a,t),a=Hi(a,e),a.flags|=4096;return a}return t=Ya(t.child,{mode:e.mode,children:e.children}),t.ref=a.ref,a.child=t,t.return=a,t}function Ri(t,a){var l=a.ref;if(l===null)t!==null&&t.ref!==null&&(a.flags|=4194816);else{if(typeof l!=\"function\"&&typeof l!=\"object\")throw Error(x(284));(t===null||t.ref!==l)&&(a.flags|=4194816)}}function df(t,a,l,e,n){return Yl(a),l=Pf(t,a,l,e,void 0,n),e=to(),t!==null&&!dt?(ao(t,a,n),Za(t,a,n)):(Y&&e&&Zf(a),a.flags|=1,Et(t,a,l,n),a.child)}function nr(t,a,l,e,n,i){return Yl(a),a.updateQueue=null,l=qd(a,e,l,n),Bd(t),e=to(),t!==null&&!dt?(ao(t,a,i),Za(t,a,i)):(Y&&e&&Zf(a),a.flags|=1,Et(t,a,l,i),a.child)}function ir(t,a,l,e,n){if(Yl(a),a.stateNode===null){var i=ve,u=l.contextType;typeof u==\"object\"&&u!==null&&(i=Ot(u)),i=new l(e,i),a.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=sf,a.stateNode=i,i._reactInternals=a,i=a.stateNode,i.props=e,i.state=a.memoizedState,i.refs={},$f(a),u=l.contextType,i.context=typeof u==\"object\"&&u!==null?Ot(u):ve,i.state=a.memoizedState,u=l.getDerivedStateFromProps,typeof u==\"function\"&&(vc(a,l,u,e),i.state=a.memoizedState),typeof l.getDerivedStateFromProps==\"function\"||typeof i.getSnapshotBeforeUpdate==\"function\"||typeof i.UNSAFE_componentWillMount!=\"function\"&&typeof i.componentWillMount!=\"function\"||(u=i.state,typeof i.componentWillMount==\"function\"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==\"function\"&&i.UNSAFE_componentWillMount(),u!==i.state&&sf.enqueueReplaceState(i,i.state,null),yn(a,e,i,n),hn(),i.state=a.memoizedState),typeof i.componentDidMount==\"function\"&&(a.flags|=4194308),e=!0}else if(t===null){i=a.stateNode;var c=a.memoizedProps,f=Ql(l,c);i.props=f;var s=i.context,b=l.contextType;u=ve,typeof b==\"object\"&&b!==null&&(u=Ot(b));var h=l.getDerivedStateFromProps;b=typeof h==\"function\"||typeof i.getSnapshotBeforeUpdate==\"function\",c=a.pendingProps!==c,b||typeof i.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof i.componentWillReceiveProps!=\"function\"||(c||s!==u)&&Is(a,i,e,u),Pa=!1;var p=a.memoizedState;i.state=p,yn(a,e,i,n),hn(),s=a.memoizedState,c||p!==s||Pa?(typeof h==\"function\"&&(vc(a,l,h,e),s=a.memoizedState),(f=Pa||Fs(a,l,f,e,p,s,u))?(b||typeof i.UNSAFE_componentWillMount!=\"function\"&&typeof i.componentWillMount!=\"function\"||(typeof i.componentWillMount==\"function\"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==\"function\"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount==\"function\"&&(a.flags|=4194308)):(typeof i.componentDidMount==\"function\"&&(a.flags|=4194308),a.memoizedProps=e,a.memoizedState=s),i.props=e,i.state=s,i.context=u,e=f):(typeof i.componentDidMount==\"function\"&&(a.flags|=4194308),e=!1)}else{i=a.stateNode,lf(t,a),u=a.memoizedProps,b=Ql(l,u),i.props=b,h=a.pendingProps,p=i.context,s=l.contextType,f=ve,typeof s==\"object\"&&s!==null&&(f=Ot(s)),c=l.getDerivedStateFromProps,(s=typeof c==\"function\"||typeof i.getSnapshotBeforeUpdate==\"function\")||typeof i.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof i.componentWillReceiveProps!=\"function\"||(u!==h||p!==f)&&Is(a,i,e,f),Pa=!1,p=a.memoizedState,i.state=p,yn(a,e,i,n),hn();var v=a.memoizedState;u!==h||p!==v||Pa||t!==null&&t.dependencies!==null&&Ji(t.dependencies)?(typeof c==\"function\"&&(vc(a,l,c,e),v=a.memoizedState),(b=Pa||Fs(a,l,b,e,p,v,f)||t!==null&&t.dependencies!==null&&Ji(t.dependencies))?(s||typeof i.UNSAFE_componentWillUpdate!=\"function\"&&typeof i.componentWillUpdate!=\"function\"||(typeof i.componentWillUpdate==\"function\"&&i.componentWillUpdate(e,v,f),typeof i.UNSAFE_componentWillUpdate==\"function\"&&i.UNSAFE_componentWillUpdate(e,v,f)),typeof i.componentDidUpdate==\"function\"&&(a.flags|=4),typeof i.getSnapshotBeforeUpdate==\"function\"&&(a.flags|=1024)):(typeof i.componentDidUpdate!=\"function\"||u===t.memoizedProps&&p===t.memoizedState||(a.flags|=4),typeof i.getSnapshotBeforeUpdate!=\"function\"||u===t.memoizedProps&&p===t.memoizedState||(a.flags|=1024),a.memoizedProps=e,a.memoizedState=v),i.props=e,i.state=v,i.context=f,e=b):(typeof i.componentDidUpdate!=\"function\"||u===t.memoizedProps&&p===t.memoizedState||(a.flags|=4),typeof i.getSnapshotBeforeUpdate!=\"function\"||u===t.memoizedProps&&p===t.memoizedState||(a.flags|=1024),e=!1)}return i=e,Ri(t,a),e=(a.flags&128)!==0,i||e?(i=a.stateNode,l=e&&typeof l.getDerivedStateFromError!=\"function\"?null:i.render(),a.flags|=1,t!==null&&e?(a.child=jl(a,t.child,null,n),a.child=jl(a,null,l,n)):Et(t,a,l,n),a.memoizedState=i.state,t=a.child):t=Za(t,a,n),t}function ur(t,a,l,e){return ql(),a.flags|=256,Et(t,a,l,e),a.child}var hc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function yc(t){return{baseLanes:t,cachePool:Cd()}}function xc(t,a,l){return t=t!==null?t.childLanes&~l:0,a&&(t|=Jt),t}function N0(t,a,l){var e=a.pendingProps,n=!1,i=(a.flags&128)!==0,u;if((u=i)||(u=t!==null&&t.memoizedState===null?!1:(ct.current&2)!==0),u&&(n=!0,a.flags&=-129),u=(a.flags&32)!==0,a.flags&=-33,t===null){if(Y){if(n?al(a):ll(a),(t=tt)?(t=mm(t,oa),t=t!==null&&t.data!==\"&\"?t:null,t!==null&&(a.memoizedState={dehydrated:t,treeContext:hl!==null?{id:Sa,overflow:Na}:null,retryLane:536870912,hydrationErrors:null},l=Ad(t),l.return=a,a.child=l,Mt=a,tt=null)):t=null,t===null)throw yl(a);return Af(t)?a.lanes=32:a.lanes=536870912,null}var c=e.children;return e=e.fallback,n?(ll(a),n=a.mode,c=au({mode:\"hidden\",children:c},n),e=Rl(e,n,l,null),c.return=a,e.return=a,c.sibling=e,a.child=c,e=a.child,e.memoizedState=yc(l),e.childLanes=xc(t,u,l),a.memoizedState=hc,rn(null,e)):(al(a),mf(a,c))}var f=t.memoizedState;if(f!==null&&(c=f.dehydrated,c!==null)){if(i)a.flags&256?(al(a),a.flags&=-257,a=Sc(t,a,l)):a.memoizedState!==null?(ll(a),a.child=t.child,a.flags|=128,a=null):(ll(a),c=e.fallback,n=a.mode,e=au({mode:\"visible\",children:e.children},n),c=Rl(c,n,l,null),c.flags|=2,e.return=a,c.return=a,e.sibling=c,a.child=e,jl(a,t.child,null,l),e=a.child,e.memoizedState=yc(l),e.childLanes=xc(t,u,l),a.memoizedState=hc,a=rn(null,e));else if(al(a),Af(c)){if(u=c.nextSibling&&c.nextSibling.dataset,u)var s=u.dgst;u=s,e=Error(x(419)),e.stack=\"\",e.digest=u,Dn({value:e,source:null,stack:null}),a=Sc(t,a,l)}else if(dt||Ge(t,a,l,!1),u=(l&t.childLanes)!==0,dt||u){if(u=W,u!==null&&(e=Ir(u,l),e!==0&&e!==f.retryLane))throw f.retryLane=e,Vl(t,e),Qt(u,t,e),ro;Ef(c)||iu(),a=Sc(t,a,l)}else Ef(c)?(a.flags|=192,a.child=t.child,a=null):(t=f.treeContext,tt=ra(c.nextSibling),Mt=a,Y=!0,sl=null,oa=!1,t!==null&&Od(a,t),a=mf(a,e.children),a.flags|=4096);return a}return n?(ll(a),c=e.fallback,n=a.mode,f=t.child,s=f.sibling,e=Ya(f,{mode:\"hidden\",children:e.children}),e.subtreeFlags=f.subtreeFlags&65011712,s!==null?c=Ya(s,c):(c=Rl(c,n,l,null),c.flags|=2),c.return=a,e.return=a,e.sibling=c,a.child=e,rn(null,e),e=a.child,c=t.child.memoizedState,c===null?c=yc(l):(n=c.cachePool,n!==null?(f=rt._currentValue,n=n.parent!==f?{parent:f,pool:f}:n):n=Cd(),c={baseLanes:c.baseLanes|l,cachePool:n}),e.memoizedState=c,e.childLanes=xc(t,u,l),a.memoizedState=hc,rn(t.child,e)):(al(a),l=t.child,t=l.sibling,l=Ya(l,{mode:\"visible\",children:e.children}),l.return=a,l.sibling=null,t!==null&&(u=a.deletions,u===null?(a.deletions=[t],a.flags|=16):u.push(t)),a.child=l,a.memoizedState=null,l)}function mf(t,a){return a=au({mode:\"visible\",children:a},t.mode),a.return=t,t.child=a}function au(t,a){return t=Kt(22,t,null,a),t.lanes=0,t}function Sc(t,a,l){return jl(a,t.child,null,l),t=mf(a,a.pendingProps.children),t.flags|=2,a.memoizedState=null,t}function cr(t,a,l){t.lanes|=a;var e=t.alternate;e!==null&&(e.lanes|=a),Pc(t.return,a,l)}function Nc(t,a,l,e,n,i){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:e,tail:l,tailMode:n,treeForkCount:i}:(u.isBackwards=a,u.rendering=null,u.renderingStartTime=0,u.last=e,u.tail=l,u.tailMode=n,u.treeForkCount=i)}function z0(t,a,l){var e=a.pendingProps,n=e.revealOrder,i=e.tail;e=e.children;var u=ct.current,c=(u&2)!==0;if(c?(u=u&1|2,a.flags|=128):u&=1,$(ct,u),Et(t,a,e,l),e=Y?Cn:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=a.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&cr(t,l,a);else if(t.tag===19)cr(t,l,a);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===a)break t;for(;t.sibling===null;){if(t.return===null||t.return===a)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case\"forwards\":for(l=a.child,n=null;l!==null;)t=l.alternate,t!==null&&Fi(t)===null&&(n=l),l=l.sibling;l=n,l===null?(n=a.child,a.child=null):(n=l.sibling,l.sibling=null),Nc(a,!1,n,l,i,e);break;case\"backwards\":case\"unstable_legacy-backwards\":for(l=null,n=a.child,a.child=null;n!==null;){if(t=n.alternate,t!==null&&Fi(t)===null){a.child=n;break}t=n.sibling,n.sibling=l,l=n,n=t}Nc(a,!0,l,null,i,e);break;case\"together\":Nc(a,!1,null,null,void 0,e);break;default:a.memoizedState=null}return a.child}function Za(t,a,l){if(t!==null&&(a.dependencies=t.dependencies),Sl|=a.lanes,(l&a.childLanes)===0)if(t!==null){if(Ge(t,a,l,!1),(l&a.childLanes)===0)return null}else return null;if(t!==null&&a.child!==t.child)throw Error(x(153));if(a.child!==null){for(t=a.child,l=Ya(t,t.pendingProps),a.child=l,l.return=a;t.sibling!==null;)t=t.sibling,l=l.sibling=Ya(t,t.pendingProps),l.return=a;l.sibling=null}return a.child}function mo(t,a){return(t.lanes&a)!==0?!0:(t=t.dependencies,!!(t!==null&&Ji(t)))}function $p(t,a,l){switch(a.tag){case 3:Gi(a,a.stateNode.containerInfo),tl(a,rt,t.memoizedState.cache),ql();break;case 27:case 5:jc(a);break;case 4:Gi(a,a.stateNode.containerInfo);break;case 10:tl(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,uf(a),null;break;case 13:var e=a.memoizedState;if(e!==null)return e.dehydrated!==null?(al(a),a.flags|=128,null):(l&a.child.childLanes)!==0?N0(t,a,l):(al(a),t=Za(t,a,l),t!==null?t.sibling:null);al(a);break;case 19:var n=(t.flags&128)!==0;if(e=(l&a.childLanes)!==0,e||(Ge(t,a,l,!1),e=(l&a.childLanes)!==0),n){if(e)return z0(t,a,l);a.flags|=128}if(n=a.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),$(ct,ct.current),e)break;return null;case 22:return a.lanes=0,S0(t,a,l,a.pendingProps);case 24:tl(a,rt,t.memoizedState.cache)}return Za(t,a,l)}function T0(t,a,l){if(t!==null)if(t.memoizedProps!==a.pendingProps)dt=!0;else{if(!mo(t,l)&&(a.flags&128)===0)return dt=!1,$p(t,a,l);dt=(t.flags&131072)!==0}else dt=!1,Y&&(a.flags&1048576)!==0&&Md(a,Cn,a.index);switch(a.lanes=0,a.tag){case 16:t:{var e=a.pendingProps;if(t=Dl(a.elementType),a.type=t,typeof t==\"function\")Lf(t)?(e=Ql(t,e),a.tag=1,a=ir(null,a,t,e,l)):(a.tag=0,a=df(null,a,t,e,l));else{if(t!=null){var n=t.$$typeof;if(n===Cf){a.tag=11,a=tr(null,a,t,e,l);break t}else if(n===Df){a.tag=14,a=ar(null,a,t,e,l);break t}}throw a=qc(t)||t,Error(x(306,a,\"\"))}}return a;case 0:return df(t,a,a.type,a.pendingProps,l);case 1:return e=a.type,n=Ql(e,a.pendingProps),ir(t,a,e,n,l);case 3:t:{if(Gi(a,a.stateNode.containerInfo),t===null)throw Error(x(387));e=a.pendingProps;var i=a.memoizedState;n=i.element,lf(t,a),yn(a,e,null,l);var u=a.memoizedState;if(e=u.cache,tl(a,rt,e),e!==i.cache&&tf(a,[rt],l,!0),hn(),e=u.element,i.isDehydrated)if(i={element:e,isDehydrated:!1,cache:u.cache},a.updateQueue.baseState=i,a.memoizedState=i,a.flags&256){a=ur(t,a,e,l);break t}else if(e!==n){n=fa(Error(x(424)),a),Dn(n),a=ur(t,a,e,l);break t}else for(t=a.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName===\"HTML\"?t.ownerDocument.body:t,tt=ra(t.firstChild),Mt=a,Y=!0,sl=null,oa=!0,l=Hd(a,null,e,l),a.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(ql(),e===n){a=Za(t,a,l);break t}Et(t,a,e,l)}a=a.child}return a;case 26:return Ri(t,a),t===null?(l=_r(a.type,null,a.pendingProps,null))?a.memoizedState=l:Y||(l=a.type,t=a.pendingProps,e=ou(ol.current).createElement(l),e[At]=a,e[Xt]=t,_t(e,l,t),St(e),a.stateNode=e):a.memoizedState=_r(a.type,t.memoizedProps,a.pendingProps,t.memoizedState),null;case 27:return jc(a),t===null&&Y&&(e=a.stateNode=pm(a.type,a.pendingProps,ol.current),Mt=a,oa=!0,n=tt,zl(a.type)?(Mf=n,tt=ra(e.firstChild)):tt=n),Et(t,a,a.pendingProps.children,l),Ri(t,a),t===null&&(a.flags|=4194304),a.child;case 5:return t===null&&Y&&((n=e=tt)&&(e=Tb(e,a.type,a.pendingProps,oa),e!==null?(a.stateNode=e,Mt=a,tt=ra(e.firstChild),oa=!1,n=!0):n=!1),n||yl(a)),jc(a),n=a.type,i=a.pendingProps,u=t!==null?t.memoizedProps:null,e=i.children,zf(n,i)?e=null:u!==null&&zf(n,u)&&(a.flags|=32),a.memoizedState!==null&&(n=Pf(t,a,Gp,null,null,l),Bn._currentValue=n),Ri(t,a),Et(t,a,e,l),a.child;case 6:return t===null&&Y&&((t=l=tt)&&(l=Eb(l,a.pendingProps,oa),l!==null?(a.stateNode=l,Mt=a,tt=null,t=!0):t=!1),t||yl(a)),null;case 13:return N0(t,a,l);case 4:return Gi(a,a.stateNode.containerInfo),e=a.pendingProps,t===null?a.child=jl(a,null,e,l):Et(t,a,e,l),a.child;case 11:return tr(t,a,a.type,a.pendingProps,l);case 7:return Et(t,a,a.pendingProps,l),a.child;case 8:return Et(t,a,a.pendingProps.children,l),a.child;case 12:return Et(t,a,a.pendingProps.children,l),a.child;case 10:return e=a.pendingProps,tl(a,a.type,e.value),Et(t,a,e.children,l),a.child;case 9:return n=a.type._context,e=a.pendingProps.children,Yl(a),n=Ot(n),e=e(n),a.flags|=1,Et(t,a,e,l),a.child;case 14:return ar(t,a,a.type,a.pendingProps,l);case 15:return x0(t,a,a.type,a.pendingProps,l);case 19:return z0(t,a,l);case 31:return Wp(t,a,l);case 22:return S0(t,a,l,a.pendingProps);case 24:return Yl(a),e=Ot(rt),t===null?(n=Jf(),n===null&&(n=W,i=Kf(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=l),n=i),a.memoizedState={parent:e,cache:n},$f(a),tl(a,rt,n)):((t.lanes&l)!==0&&(lf(t,a),yn(a,null,null,l),hn()),n=t.memoizedState,i=a.memoizedState,n.parent!==e?(n={parent:e,cache:e},a.memoizedState=n,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=n),tl(a,rt,e)):(e=i.cache,tl(a,rt,e),e!==n.cache&&tf(a,[rt],l,!0))),Et(t,a,a.pendingProps.children,l),a.child;case 29:throw a.pendingProps}throw Error(x(156,a.tag))}function Ca(t){t.flags|=4}function zc(t,a,l,e,n){if((a=(t.mode&32)!==0)&&(a=!1),a){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(J0())t.flags|=8192;else throw kl=Wi,Wf}else t.flags&=-16777217}function fr(t,a){if(a.type!==\"stylesheet\"||(a.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!vm(a))if(J0())t.flags|=8192;else throw kl=Wi,Wf}function hi(t,a){a!==null&&(t.flags|=4),t.flags&16384&&(a=t.tag!==22?Wr():536870912,t.lanes|=a,Re|=a)}function en(t,a){if(!Y)switch(t.tailMode){case\"hidden\":a=t.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t.tail=null:l.sibling=null;break;case\"collapsed\":l=t.tail;for(var e=null;l!==null;)l.alternate!==null&&(e=l),l=l.sibling;e===null?a||t.tail===null?t.tail=null:t.tail.sibling=null:e.sibling=null}}function P(t){var a=t.alternate!==null&&t.alternate.child===t.child,l=0,e=0;if(a)for(var n=t.child;n!==null;)l|=n.lanes|n.childLanes,e|=n.subtreeFlags&65011712,e|=n.flags&65011712,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)l|=n.lanes|n.childLanes,e|=n.subtreeFlags,e|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=e,t.childLanes=l,a}function Fp(t,a,l){var e=a.pendingProps;switch(Vf(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return P(a),null;case 1:return P(a),null;case 3:return l=a.stateNode,e=null,t!==null&&(e=t.memoizedState.cache),a.memoizedState.cache!==e&&(a.flags|=2048),ja(rt),Oe(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(ie(a)?Ca(a):t===null||t.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,pc())),P(a),null;case 26:var n=a.type,i=a.memoizedState;return t===null?(Ca(a),i!==null?(P(a),fr(a,i)):(P(a),zc(a,n,null,e,l))):i?i!==t.memoizedState?(Ca(a),P(a),fr(a,i)):(P(a),a.flags&=-16777217):(t=t.memoizedProps,t!==e&&Ca(a),P(a),zc(a,n,t,e,l)),null;case 27:if(Qi(a),l=ol.current,n=a.type,t!==null&&a.stateNode!=null)t.memoizedProps!==e&&Ca(a);else{if(!e){if(a.stateNode===null)throw Error(x(166));return P(a),null}t=Ta.current,ie(a)?Bs(a,t):(t=pm(n,e,l),a.stateNode=t,Ca(a))}return P(a),null;case 5:if(Qi(a),n=a.type,t!==null&&a.stateNode!=null)t.memoizedProps!==e&&Ca(a);else{if(!e){if(a.stateNode===null)throw Error(x(166));return P(a),null}if(i=Ta.current,ie(a))Bs(a,i);else{var u=ou(ol.current);switch(i){case 1:i=u.createElementNS(\"http://www.w3.org/2000/svg\",n);break;case 2:i=u.createElementNS(\"http://www.w3.org/1998/Math/MathML\",n);break;default:switch(n){case\"svg\":i=u.createElementNS(\"http://www.w3.org/2000/svg\",n);break;case\"math\":i=u.createElementNS(\"http://www.w3.org/1998/Math/MathML\",n);break;case\"script\":i=u.createElement(\"div\"),i.innerHTML=\"<script><\\/script>\",i=i.removeChild(i.firstChild);break;case\"select\":i=typeof e.is==\"string\"?u.createElement(\"select\",{is:e.is}):u.createElement(\"select\"),e.multiple?i.multiple=!0:e.size&&(i.size=e.size);break;default:i=typeof e.is==\"string\"?u.createElement(n,{is:e.is}):u.createElement(n)}}i[At]=a,i[Xt]=e;t:for(u=a.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===a)break t;for(;u.sibling===null;){if(u.return===null||u.return===a)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}a.stateNode=i;t:switch(_t(i,n,e),n){case\"button\":case\"input\":case\"select\":case\"textarea\":e=!!e.autoFocus;break t;case\"img\":e=!0;break t;default:e=!1}e&&Ca(a)}}return P(a),zc(a,a.type,t===null?null:t.memoizedProps,a.pendingProps,l),null;case 6:if(t&&a.stateNode!=null)t.memoizedProps!==e&&Ca(a);else{if(typeof e!=\"string\"&&a.stateNode===null)throw Error(x(166));if(t=ol.current,ie(a)){if(t=a.stateNode,l=a.memoizedProps,e=null,n=Mt,n!==null)switch(n.tag){case 27:case 5:e=n.memoizedProps}t[At]=a,t=!!(t.nodeValue===l||e!==null&&e.suppressHydrationWarning===!0||sm(t.nodeValue,l)),t||yl(a,!0)}else t=ou(t).createTextNode(e),t[At]=a,a.stateNode=t}return P(a),null;case 31:if(l=a.memoizedState,t===null||t.memoizedState!==null){if(e=ie(a),l!==null){if(t===null){if(!e)throw Error(x(318));if(t=a.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(x(557));t[At]=a}else ql(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;P(a),t=!1}else l=pc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),t=!0;if(!t)return a.flags&256?(Vt(a),a):(Vt(a),null);if((a.flags&128)!==0)throw Error(x(558))}return P(a),null;case 13:if(e=a.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=ie(a),e!==null&&e.dehydrated!==null){if(t===null){if(!n)throw Error(x(318));if(n=a.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(x(317));n[At]=a}else ql(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;P(a),n=!1}else n=pc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return a.flags&256?(Vt(a),a):(Vt(a),null)}return Vt(a),(a.flags&128)!==0?(a.lanes=l,a):(l=e!==null,t=t!==null&&t.memoizedState!==null,l&&(e=a.child,n=null,e.alternate!==null&&e.alternate.memoizedState!==null&&e.alternate.memoizedState.cachePool!==null&&(n=e.alternate.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048)),l!==t&&l&&(a.child.flags|=8192),hi(a,a.updateQueue),P(a),null);case 4:return Oe(),t===null&&xo(a.stateNode.containerInfo),P(a),null;case 10:return ja(a.type),P(a),null;case 19:if(Nt(ct),e=a.memoizedState,e===null)return P(a),null;if(n=(a.flags&128)!==0,i=e.rendering,i===null)if(n)en(e,!1);else{if(ut!==0||t!==null&&(t.flags&128)!==0)for(t=a.child;t!==null;){if(i=Fi(t),i!==null){for(a.flags|=128,en(e,!1),t=i.updateQueue,a.updateQueue=t,hi(a,t),a.subtreeFlags=0,t=l,l=a.child;l!==null;)Ed(l,t),l=l.sibling;return $(ct,ct.current&1|2),Y&&Ra(a,e.treeForkCount),a.child}t=t.sibling}e.tail!==null&&Wt()>eu&&(a.flags|=128,n=!0,en(e,!1),a.lanes=4194304)}else{if(!n)if(t=Fi(i),t!==null){if(a.flags|=128,n=!0,t=t.updateQueue,a.updateQueue=t,hi(a,t),en(e,!0),e.tail===null&&e.tailMode===\"hidden\"&&!i.alternate&&!Y)return P(a),null}else 2*Wt()-e.renderingStartTime>eu&&l!==536870912&&(a.flags|=128,n=!0,en(e,!1),a.lanes=4194304);e.isBackwards?(i.sibling=a.child,a.child=i):(t=e.last,t!==null?t.sibling=i:a.child=i,e.last=i)}return e.tail!==null?(t=e.tail,e.rendering=t,e.tail=t.sibling,e.renderingStartTime=Wt(),t.sibling=null,l=ct.current,$(ct,n?l&1|2:l&1),Y&&Ra(a,e.treeForkCount),t):(P(a),null);case 22:case 23:return Vt(a),Ff(),e=a.memoizedState!==null,t!==null?t.memoizedState!==null!==e&&(a.flags|=8192):e&&(a.flags|=8192),e?(l&536870912)!==0&&(a.flags&128)===0&&(P(a),a.subtreeFlags&6&&(a.flags|=8192)):P(a),l=a.updateQueue,l!==null&&hi(a,l.retryQueue),l=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==l&&(a.flags|=2048),t!==null&&Nt(wl),null;case 24:return l=null,t!==null&&(l=t.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),ja(rt),P(a),null;case 25:return null;case 30:return null}throw Error(x(156,a.tag))}function Ip(t,a){switch(Vf(a),a.tag){case 1:return t=a.flags,t&65536?(a.flags=t&-65537|128,a):null;case 3:return ja(rt),Oe(),t=a.flags,(t&65536)!==0&&(t&128)===0?(a.flags=t&-65537|128,a):null;case 26:case 27:case 5:return Qi(a),null;case 31:if(a.memoizedState!==null){if(Vt(a),a.alternate===null)throw Error(x(340));ql()}return t=a.flags,t&65536?(a.flags=t&-65537|128,a):null;case 13:if(Vt(a),t=a.memoizedState,t!==null&&t.dehydrated!==null){if(a.alternate===null)throw Error(x(340));ql()}return t=a.flags,t&65536?(a.flags=t&-65537|128,a):null;case 19:return Nt(ct),null;case 4:return Oe(),null;case 10:return ja(a.type),null;case 22:case 23:return Vt(a),Ff(),t!==null&&Nt(wl),t=a.flags,t&65536?(a.flags=t&-65537|128,a):null;case 24:return ja(rt),null;case 25:return null;default:return null}}function E0(t,a){switch(Vf(a),a.tag){case 3:ja(rt),Oe();break;case 26:case 27:case 5:Qi(a);break;case 4:Oe();break;case 31:a.memoizedState!==null&&Vt(a);break;case 13:Vt(a);break;case 19:Nt(ct);break;case 10:ja(a.type);break;case 22:case 23:Vt(a),Ff(),t!==null&&Nt(wl);break;case 24:ja(rt)}}function Jn(t,a){try{var l=a.updateQueue,e=l!==null?l.lastEffect:null;if(e!==null){var n=e.next;l=n;do{if((l.tag&t)===t){e=void 0;var i=l.create,u=l.inst;e=i(),u.destroy=e}l=l.next}while(l!==n)}}catch(c){Z(a,a.return,c)}}function xl(t,a,l){try{var e=a.updateQueue,n=e!==null?e.lastEffect:null;if(n!==null){var i=n.next;e=i;do{if((e.tag&t)===t){var u=e.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,n=a;var f=l,s=c;try{s()}catch(b){Z(n,f,b)}}}e=e.next}while(e!==i)}}catch(b){Z(a,a.return,b)}}function A0(t){var a=t.updateQueue;if(a!==null){var l=t.stateNode;try{wd(a,l)}catch(e){Z(t,t.return,e)}}}function M0(t,a,l){l.props=Ql(t.type,t.memoizedProps),l.state=t.memoizedState;try{l.componentWillUnmount()}catch(e){Z(t,a,e)}}function Sn(t,a){try{var l=t.ref;if(l!==null){switch(t.tag){case 26:case 27:case 5:var e=t.stateNode;break;case 30:e=t.stateNode;break;default:e=t.stateNode}typeof l==\"function\"?t.refCleanup=l(e):l.current=e}}catch(n){Z(t,a,n)}}function za(t,a){var l=t.ref,e=t.refCleanup;if(l!==null)if(typeof e==\"function\")try{e()}catch(n){Z(t,a,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof l==\"function\")try{l(null)}catch(n){Z(t,a,n)}else l.current=null}function O0(t){var a=t.type,l=t.memoizedProps,e=t.stateNode;try{t:switch(a){case\"button\":case\"input\":case\"select\":case\"textarea\":l.autoFocus&&e.focus();break t;case\"img\":l.src?e.src=l.src:l.srcSet&&(e.srcset=l.srcSet)}}catch(n){Z(t,t.return,n)}}function Tc(t,a,l){try{var e=t.stateNode;hb(e,t.type,l,a),e[Xt]=a}catch(n){Z(t,t.return,n)}}function _0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&zl(t.type)||t.tag===4}function Ec(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||_0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&zl(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function pf(t,a,l){var e=t.tag;if(e===5||e===6)t=t.stateNode,a?(l.nodeType===9?l.body:l.nodeName===\"HTML\"?l.ownerDocument.body:l).insertBefore(t,a):(a=l.nodeType===9?l.body:l.nodeName===\"HTML\"?l.ownerDocument.body:l,a.appendChild(t),l=l._reactRootContainer,l!=null||a.onclick!==null||(a.onclick=Ba));else if(e!==4&&(e===27&&zl(t.type)&&(l=t.stateNode,a=null),t=t.child,t!==null))for(pf(t,a,l),t=t.sibling;t!==null;)pf(t,a,l),t=t.sibling}function lu(t,a,l){var e=t.tag;if(e===5||e===6)t=t.stateNode,a?l.insertBefore(t,a):l.appendChild(t);else if(e!==4&&(e===27&&zl(t.type)&&(l=t.stateNode),t=t.child,t!==null))for(lu(t,a,l),t=t.sibling;t!==null;)lu(t,a,l),t=t.sibling}function C0(t){var a=t.stateNode,l=t.memoizedProps;try{for(var e=t.type,n=a.attributes;n.length;)a.removeAttributeNode(n[0]);_t(a,e,l),a[At]=t,a[Xt]=l}catch(i){Z(t,t.return,i)}}var wa=!1,st=!1,Ac=!1,or=typeof WeakSet==\"function\"?WeakSet:Set,xt=null;function Pp(t,a){if(t=t.containerInfo,Sf=mu,t=vd(t),Gf(t)){if(\"selectionStart\"in t)var l={start:t.selectionStart,end:t.selectionEnd};else t:{l=(l=t.ownerDocument)&&l.defaultView||window;var e=l.getSelection&&l.getSelection();if(e&&e.rangeCount!==0){l=e.anchorNode;var n=e.anchorOffset,i=e.focusNode;e=e.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break t}var u=0,c=-1,f=-1,s=0,b=0,h=t,p=null;a:for(;;){for(var v;h!==l||n!==0&&h.nodeType!==3||(c=u+n),h!==i||e!==0&&h.nodeType!==3||(f=u+e),h.nodeType===3&&(u+=h.nodeValue.length),(v=h.firstChild)!==null;)p=h,h=v;for(;;){if(h===t)break a;if(p===l&&++s===n&&(c=u),p===i&&++b===e&&(f=u),(v=h.nextSibling)!==null)break;h=p,p=h.parentNode}h=v}l=c===-1||f===-1?null:{start:c,end:f}}else l=null}l=l||{start:0,end:0}}else l=null;for(Nf={focusedElem:t,selectionRange:l},mu=!1,xt=a;xt!==null;)if(a=xt,t=a.child,(a.subtreeFlags&1028)!==0&&t!==null)t.return=a,xt=t;else for(;xt!==null;){switch(a=xt,i=a.alternate,t=a.flags,a.tag){case 0:if((t&4)!==0&&(t=a.updateQueue,t=t!==null?t.events:null,t!==null))for(l=0;l<t.length;l++)n=t[l],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){t=void 0,l=a,n=i.memoizedProps,i=i.memoizedState,e=l.stateNode;try{var N=Ql(l.type,n);t=e.getSnapshotBeforeUpdate(N,i),e.__reactInternalSnapshotBeforeUpdate=t}catch(S){Z(l,l.return,S)}}break;case 3:if((t&1024)!==0){if(t=a.stateNode.containerInfo,l=t.nodeType,l===9)Tf(t);else if(l===1)switch(t.nodeName){case\"HEAD\":case\"HTML\":case\"BODY\":Tf(t);break;default:t.textContent=\"\"}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(x(163))}if(t=a.sibling,t!==null){t.return=a.return,xt=t;break}xt=a.return}}function D0(t,a,l){var e=l.flags;switch(l.tag){case 0:case 11:case 15:Ua(t,l),e&4&&Jn(5,l);break;case 1:if(Ua(t,l),e&4)if(t=l.stateNode,a===null)try{t.componentDidMount()}catch(u){Z(l,l.return,u)}else{var n=Ql(l.type,a.memoizedProps);a=a.memoizedState;try{t.componentDidUpdate(n,a,t.__reactInternalSnapshotBeforeUpdate)}catch(u){Z(l,l.return,u)}}e&64&&A0(l),e&512&&Sn(l,l.return);break;case 3:if(Ua(t,l),e&64&&(t=l.updateQueue,t!==null)){if(a=null,l.child!==null)switch(l.child.tag){case 27:case 5:a=l.child.stateNode;break;case 1:a=l.child.stateNode}try{wd(t,a)}catch(u){Z(l,l.return,u)}}break;case 27:a===null&&e&4&&C0(l);case 26:case 5:Ua(t,l),a===null&&e&4&&O0(l),e&512&&Sn(l,l.return);break;case 12:Ua(t,l);break;case 31:Ua(t,l),e&4&&R0(t,l);break;case 13:Ua(t,l),e&4&&w0(t,l),e&64&&(t=l.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(l=fb.bind(null,l),Ab(t,l))));break;case 22:if(e=l.memoizedState!==null||wa,!e){a=a!==null&&a.memoizedState!==null||st,n=wa;var i=st;wa=e,(st=a)&&!i?Ha(t,l,(l.subtreeFlags&8772)!==0):Ua(t,l),wa=n,st=i}break;case 30:break;default:Ua(t,l)}}function U0(t){var a=t.alternate;a!==null&&(t.alternate=null,U0(a)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(a=t.stateNode,a!==null&&wf(a)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var nt=null,jt=!1;function Da(t,a,l){for(l=l.child;l!==null;)H0(t,a,l),l=l.sibling}function H0(t,a,l){if($t&&typeof $t.onCommitFiberUnmount==\"function\")try{$t.onCommitFiberUnmount(Gn,l)}catch{}switch(l.tag){case 26:st||za(l,a),Da(t,a,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:st||za(l,a);var e=nt,n=jt;zl(l.type)&&(nt=l.stateNode,jt=!1),Da(t,a,l),En(l.stateNode),nt=e,jt=n;break;case 5:st||za(l,a);case 6:if(e=nt,n=jt,nt=null,Da(t,a,l),nt=e,jt=n,nt!==null)if(jt)try{(nt.nodeType===9?nt.body:nt.nodeName===\"HTML\"?nt.ownerDocument.body:nt).removeChild(l.stateNode)}catch(i){Z(l,a,i)}else try{nt.removeChild(l.stateNode)}catch(i){Z(l,a,i)}break;case 18:nt!==null&&(jt?(t=nt,Tr(t.nodeType===9?t.body:t.nodeName===\"HTML\"?t.ownerDocument.body:t,l.stateNode),qe(t)):Tr(nt,l.stateNode));break;case 4:e=nt,n=jt,nt=l.stateNode.containerInfo,jt=!0,Da(t,a,l),nt=e,jt=n;break;case 0:case 11:case 14:case 15:xl(2,l,a),st||xl(4,l,a),Da(t,a,l);break;case 1:st||(za(l,a),e=l.stateNode,typeof e.componentWillUnmount==\"function\"&&M0(l,a,e)),Da(t,a,l);break;case 21:Da(t,a,l);break;case 22:st=(e=st)||l.memoizedState!==null,Da(t,a,l),st=e;break;default:Da(t,a,l)}}function R0(t,a){if(a.memoizedState===null&&(t=a.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{qe(t)}catch(l){Z(a,a.return,l)}}}function w0(t,a){if(a.memoizedState===null&&(t=a.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{qe(t)}catch(l){Z(a,a.return,l)}}function tb(t){switch(t.tag){case 31:case 13:case 19:var a=t.stateNode;return a===null&&(a=t.stateNode=new or),a;case 22:return t=t.stateNode,a=t._retryCache,a===null&&(a=t._retryCache=new or),a;default:throw Error(x(435,t.tag))}}function yi(t,a){var l=tb(t);a.forEach(function(e){if(!l.has(e)){l.add(e);var n=ob.bind(null,t,e);e.then(n,n)}})}function qt(t,a){var l=a.deletions;if(l!==null)for(var e=0;e<l.length;e++){var n=l[e],i=t,u=a,c=u;t:for(;c!==null;){switch(c.tag){case 27:if(zl(c.type)){nt=c.stateNode,jt=!1;break t}break;case 5:nt=c.stateNode,jt=!1;break t;case 3:case 4:nt=c.stateNode.containerInfo,jt=!0;break t}c=c.return}if(nt===null)throw Error(x(160));H0(i,u,n),nt=null,jt=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)k0(a,t),a=a.sibling}var va=null;function k0(t,a){var l=t.alternate,e=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:qt(a,t),Yt(t),e&4&&(xl(3,t,t.return),Jn(3,t),xl(5,t,t.return));break;case 1:qt(a,t),Yt(t),e&512&&(st||l===null||za(l,l.return)),e&64&&wa&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(l=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=l===null?e:l.concat(e))));break;case 26:var n=va;if(qt(a,t),Yt(t),e&512&&(st||l===null||za(l,l.return)),e&4){var i=l!==null?l.memoizedState:null;if(e=t.memoizedState,l===null)if(e===null)if(t.stateNode===null){t:{e=t.type,l=t.memoizedProps,n=n.ownerDocument||n;a:switch(e){case\"title\":i=n.getElementsByTagName(\"title\")[0],(!i||i[Ln]||i[At]||i.namespaceURI===\"http://www.w3.org/2000/svg\"||i.hasAttribute(\"itemprop\"))&&(i=n.createElement(e),n.head.insertBefore(i,n.querySelector(\"head > title\"))),_t(i,e,l),i[At]=t,St(i),e=i;break t;case\"link\":var u=Dr(\"link\",\"href\",n).get(e+(l.href||\"\"));if(u){for(var c=0;c<u.length;c++)if(i=u[c],i.getAttribute(\"href\")===(l.href==null||l.href===\"\"?null:l.href)&&i.getAttribute(\"rel\")===(l.rel==null?null:l.rel)&&i.getAttribute(\"title\")===(l.title==null?null:l.title)&&i.getAttribute(\"crossorigin\")===(l.crossOrigin==null?null:l.crossOrigin)){u.splice(c,1);break a}}i=n.createElement(e),_t(i,e,l),n.head.appendChild(i);break;case\"meta\":if(u=Dr(\"meta\",\"content\",n).get(e+(l.content||\"\"))){for(c=0;c<u.length;c++)if(i=u[c],i.getAttribute(\"content\")===(l.content==null?null:\"\"+l.content)&&i.getAttribute(\"name\")===(l.name==null?null:l.name)&&i.getAttribute(\"property\")===(l.property==null?null:l.property)&&i.getAttribute(\"http-equiv\")===(l.httpEquiv==null?null:l.httpEquiv)&&i.getAttribute(\"charset\")===(l.charSet==null?null:l.charSet)){u.splice(c,1);break a}}i=n.createElement(e),_t(i,e,l),n.head.appendChild(i);break;default:throw Error(x(468,e))}i[At]=t,St(i),e=i}t.stateNode=e}else Ur(n,t.type,t.stateNode);else t.stateNode=Cr(n,e,t.memoizedProps);else i!==e?(i===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):i.count--,e===null?Ur(n,t.type,t.stateNode):Cr(n,e,t.memoizedProps)):e===null&&t.stateNode!==null&&Tc(t,t.memoizedProps,l.memoizedProps)}break;case 27:qt(a,t),Yt(t),e&512&&(st||l===null||za(l,l.return)),l!==null&&e&4&&Tc(t,t.memoizedProps,l.memoizedProps);break;case 5:if(qt(a,t),Yt(t),e&512&&(st||l===null||za(l,l.return)),t.flags&32){n=t.stateNode;try{Ce(n,\"\")}catch(N){Z(t,t.return,N)}}e&4&&t.stateNode!=null&&(n=t.memoizedProps,Tc(t,n,l!==null?l.memoizedProps:n)),e&1024&&(Ac=!0);break;case 6:if(qt(a,t),Yt(t),e&4){if(t.stateNode===null)throw Error(x(162));e=t.memoizedProps,l=t.stateNode;try{l.nodeValue=e}catch(N){Z(t,t.return,N)}}break;case 3:if(Bi=null,n=va,va=su(a.containerInfo),qt(a,t),va=n,Yt(t),e&4&&l!==null&&l.memoizedState.isDehydrated)try{qe(a.containerInfo)}catch(N){Z(t,t.return,N)}Ac&&(Ac=!1,B0(t));break;case 4:e=va,va=su(t.stateNode.containerInfo),qt(a,t),Yt(t),va=e;break;case 12:qt(a,t),Yt(t);break;case 31:qt(a,t),Yt(t),e&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,yi(t,e)));break;case 13:qt(a,t),Yt(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Au=Wt()),e&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,yi(t,e)));break;case 22:n=t.memoizedState!==null;var f=l!==null&&l.memoizedState!==null,s=wa,b=st;if(wa=s||n,st=b||f,qt(a,t),st=b,wa=s,Yt(t),e&8192)t:for(a=t.stateNode,a._visibility=n?a._visibility&-2:a._visibility|1,n&&(l===null||f||wa||st||Ul(t)),l=null,a=t;;){if(a.tag===5||a.tag===26){if(l===null){f=l=a;try{if(i=f.stateNode,n)u=i.style,typeof u.setProperty==\"function\"?u.setProperty(\"display\",\"none\",\"important\"):u.display=\"none\";else{c=f.stateNode;var h=f.memoizedProps.style,p=h!=null&&h.hasOwnProperty(\"display\")?h.display:null;c.style.display=p==null||typeof p==\"boolean\"?\"\":(\"\"+p).trim()}}catch(N){Z(f,f.return,N)}}}else if(a.tag===6){if(l===null){f=a;try{f.stateNode.nodeValue=n?\"\":f.memoizedProps}catch(N){Z(f,f.return,N)}}}else if(a.tag===18){if(l===null){f=a;try{var v=f.stateNode;n?Er(v,!0):Er(f.stateNode,!1)}catch(N){Z(f,f.return,N)}}}else if((a.tag!==22&&a.tag!==23||a.memoizedState===null||a===t)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break t;for(;a.sibling===null;){if(a.return===null||a.return===t)break t;l===a&&(l=null),a=a.return}l===a&&(l=null),a.sibling.return=a.return,a=a.sibling}e&4&&(e=t.updateQueue,e!==null&&(l=e.retryQueue,l!==null&&(e.retryQueue=null,yi(t,l))));break;case 19:qt(a,t),Yt(t),e&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,yi(t,e)));break;case 30:break;case 21:break;default:qt(a,t),Yt(t)}}function Yt(t){var a=t.flags;if(a&2){try{for(var l,e=t.return;e!==null;){if(_0(e)){l=e;break}e=e.return}if(l==null)throw Error(x(160));switch(l.tag){case 27:var n=l.stateNode,i=Ec(t);lu(t,i,n);break;case 5:var u=l.stateNode;l.flags&32&&(Ce(u,\"\"),l.flags&=-33);var c=Ec(t);lu(t,c,u);break;case 3:case 4:var f=l.stateNode.containerInfo,s=Ec(t);pf(t,s,f);break;default:throw Error(x(161))}}catch(b){Z(t,t.return,b)}t.flags&=-3}a&4096&&(t.flags&=-4097)}function B0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var a=t;B0(a),a.tag===5&&a.flags&1024&&a.stateNode.reset(),t=t.sibling}}function Ua(t,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)D0(t,a.alternate,a),a=a.sibling}function Ul(t){for(t=t.child;t!==null;){var a=t;switch(a.tag){case 0:case 11:case 14:case 15:xl(4,a,a.return),Ul(a);break;case 1:za(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount==\"function\"&&M0(a,a.return,l),Ul(a);break;case 27:En(a.stateNode);case 26:case 5:za(a,a.return),Ul(a);break;case 22:a.memoizedState===null&&Ul(a);break;case 30:Ul(a);break;default:Ul(a)}t=t.sibling}}function Ha(t,a,l){for(l=l&&(a.subtreeFlags&8772)!==0,a=a.child;a!==null;){var e=a.alternate,n=t,i=a,u=i.flags;switch(i.tag){case 0:case 11:case 15:Ha(n,i,l),Jn(4,i);break;case 1:if(Ha(n,i,l),e=i,n=e.stateNode,typeof n.componentDidMount==\"function\")try{n.componentDidMount()}catch(s){Z(e,e.return,s)}if(e=i,n=e.updateQueue,n!==null){var c=e.stateNode;try{var f=n.shared.hiddenCallbacks;if(f!==null)for(n.shared.hiddenCallbacks=null,n=0;n<f.length;n++)Rd(f[n],c)}catch(s){Z(e,e.return,s)}}l&&u&64&&A0(i),Sn(i,i.return);break;case 27:C0(i);case 26:case 5:Ha(n,i,l),l&&e===null&&u&4&&O0(i),Sn(i,i.return);break;case 12:Ha(n,i,l);break;case 31:Ha(n,i,l),l&&u&4&&R0(n,i);break;case 13:Ha(n,i,l),l&&u&4&&w0(n,i);break;case 22:i.memoizedState===null&&Ha(n,i,l),Sn(i,i.return);break;case 30:break;default:Ha(n,i,l)}a=a.sibling}}function po(t,a){var l=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),t=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),t!==l&&(t!=null&&t.refCount++,l!=null&&Vn(l))}function bo(t,a){t=null,a.alternate!==null&&(t=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==t&&(a.refCount++,t!=null&&Vn(t))}function ga(t,a,l,e){if(a.subtreeFlags&10256)for(a=a.child;a!==null;)q0(t,a,l,e),a=a.sibling}function q0(t,a,l,e){var n=a.flags;switch(a.tag){case 0:case 11:case 15:ga(t,a,l,e),n&2048&&Jn(9,a);break;case 1:ga(t,a,l,e);break;case 3:ga(t,a,l,e),n&2048&&(t=null,a.alternate!==null&&(t=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==t&&(a.refCount++,t!=null&&Vn(t)));break;case 12:if(n&2048){ga(t,a,l,e),t=a.stateNode;try{var i=a.memoizedProps,u=i.id,c=i.onPostCommit;typeof c==\"function\"&&c(u,a.alternate===null?\"mount\":\"update\",t.passiveEffectDuration,-0)}catch(f){Z(a,a.return,f)}}else ga(t,a,l,e);break;case 31:ga(t,a,l,e);break;case 13:ga(t,a,l,e);break;case 23:break;case 22:i=a.stateNode,u=a.alternate,a.memoizedState!==null?i._visibility&2?ga(t,a,l,e):Nn(t,a):i._visibility&2?ga(t,a,l,e):(i._visibility|=2,ce(t,a,l,e,(a.subtreeFlags&10256)!==0||!1)),n&2048&&po(u,a);break;case 24:ga(t,a,l,e),n&2048&&bo(a.alternate,a);break;default:ga(t,a,l,e)}}function ce(t,a,l,e,n){for(n=n&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var i=t,u=a,c=l,f=e,s=u.flags;switch(u.tag){case 0:case 11:case 15:ce(i,u,c,f,n),Jn(8,u);break;case 23:break;case 22:var b=u.stateNode;u.memoizedState!==null?b._visibility&2?ce(i,u,c,f,n):Nn(i,u):(b._visibility|=2,ce(i,u,c,f,n)),n&&s&2048&&po(u.alternate,u);break;case 24:ce(i,u,c,f,n),n&&s&2048&&bo(u.alternate,u);break;default:ce(i,u,c,f,n)}a=a.sibling}}function Nn(t,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var l=t,e=a,n=e.flags;switch(e.tag){case 22:Nn(l,e),n&2048&&po(e.alternate,e);break;case 24:Nn(l,e),n&2048&&bo(e.alternate,e);break;default:Nn(l,e)}a=a.sibling}}var dn=8192;function ue(t,a,l){if(t.subtreeFlags&dn)for(t=t.child;t!==null;)Y0(t,a,l),t=t.sibling}function Y0(t,a,l){switch(t.tag){case 26:ue(t,a,l),t.flags&dn&&t.memoizedState!==null&&qb(l,va,t.memoizedState,t.memoizedProps);break;case 5:ue(t,a,l);break;case 3:case 4:var e=va;va=su(t.stateNode.containerInfo),ue(t,a,l),va=e;break;case 22:t.memoizedState===null&&(e=t.alternate,e!==null&&e.memoizedState!==null?(e=dn,dn=16777216,ue(t,a,l),dn=e):ue(t,a,l));break;default:ue(t,a,l)}}function j0(t){var a=t.alternate;if(a!==null&&(t=a.child,t!==null)){a.child=null;do a=t.sibling,t.sibling=null,t=a;while(t!==null)}}function nn(t){var a=t.deletions;if((t.flags&16)!==0){if(a!==null)for(var l=0;l<a.length;l++){var e=a[l];xt=e,Q0(e,t)}j0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)G0(t),t=t.sibling}function G0(t){switch(t.tag){case 0:case 11:case 15:nn(t),t.flags&2048&&xl(9,t,t.return);break;case 3:nn(t);break;case 12:nn(t);break;case 22:var a=t.stateNode;t.memoizedState!==null&&a._visibility&2&&(t.return===null||t.return.tag!==13)?(a._visibility&=-3,wi(t)):nn(t);break;default:nn(t)}}function wi(t){var a=t.deletions;if((t.flags&16)!==0){if(a!==null)for(var l=0;l<a.length;l++){var e=a[l];xt=e,Q0(e,t)}j0(t)}for(t=t.child;t!==null;){switch(a=t,a.tag){case 0:case 11:case 15:xl(8,a,a.return),wi(a);break;case 22:l=a.stateNode,l._visibility&2&&(l._visibility&=-3,wi(a));break;default:wi(a)}t=t.sibling}}function Q0(t,a){for(;xt!==null;){var l=xt;switch(l.tag){case 0:case 11:case 15:xl(8,l,a);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var e=l.memoizedState.cachePool.pool;e!=null&&e.refCount++}break;case 24:Vn(l.memoizedState.cache)}if(e=l.child,e!==null)e.return=l,xt=e;else t:for(l=t;xt!==null;){e=xt;var n=e.sibling,i=e.return;if(U0(e),e===l){xt=null;break t}if(n!==null){n.return=i,xt=n;break t}xt=i}}}var ab={getCacheForType:function(t){var a=Ot(rt),l=a.data.get(t);return l===void 0&&(l=t(),a.data.set(t,l)),l},cacheSignal:function(){return Ot(rt).controller.signal}},lb=typeof WeakMap==\"function\"?WeakMap:Map,G=0,W=null,B=null,q=0,L=0,Zt=null,ul=!1,Xe=!1,go=!1,Va=0,ut=0,Sl=0,Bl=0,vo=0,Jt=0,Re=0,zn=null,Gt=null,bf=!1,Au=0,X0=0,eu=1/0,nu=null,ml=null,vt=0,pl=null,we=null,Ga=0,gf=0,vf=null,L0=null,Tn=0,hf=null;function It(){return(G&2)!==0&&q!==0?q&-q:C.T!==null?yo():Pr()}function Z0(){if(Jt===0)if((q&536870912)===0||Y){var t=oi;oi<<=1,(oi&3932160)===0&&(oi=262144),Jt=t}else Jt=536870912;return t=ta.current,t!==null&&(t.flags|=32),Jt}function Qt(t,a,l){(t===W&&(L===2||L===9)||t.cancelPendingCommit!==null)&&(ke(t,0),cl(t,q,Jt,!1)),Xn(t,l),((G&2)===0||t!==W)&&(t===W&&((G&2)===0&&(Bl|=l),ut===4&&cl(t,q,Jt,!1)),Aa(t))}function V0(t,a,l){if((G&6)!==0)throw Error(x(327));var e=!l&&(a&127)===0&&(a&t.expiredLanes)===0||Qn(t,a),n=e?ib(t,a):Mc(t,a,!0),i=e;do{if(n===0){Xe&&!e&&cl(t,a,0,!1);break}else{if(l=t.current.alternate,i&&!eb(l)){n=Mc(t,a,!1),i=!1;continue}if(n===2){if(i=a,t.errorRecoveryDisabledLanes&i)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){a=u;t:{var c=t;n=zn;var f=c.current.memoizedState.isDehydrated;if(f&&(ke(c,u).flags|=256),u=Mc(c,u,!1),u!==2){if(go&&!f){c.errorRecoveryDisabledLanes|=i,Bl|=i,n=4;break t}i=Gt,Gt=n,i!==null&&(Gt===null?Gt=i:Gt.push.apply(Gt,i))}n=u}if(i=!1,n!==2)continue}}if(n===1){ke(t,0),cl(t,a,0,!0);break}t:{switch(e=t,i=n,i){case 0:case 1:throw Error(x(345));case 4:if((a&4194048)!==a)break;case 6:cl(e,a,Jt,!ul);break t;case 2:Gt=null;break;case 3:case 5:break;default:throw Error(x(329))}if((a&62914560)===a&&(n=Au+300-Wt(),10<n)){if(cl(e,a,Jt,!ul),bu(e,0,!0)!==0)break t;Ga=a,e.timeoutHandle=dm(sr.bind(null,e,l,Gt,nu,bf,a,Jt,Bl,Re,ul,i,\"Throttled\",-0,0),n);break t}sr(e,l,Gt,nu,bf,a,Jt,Bl,Re,ul,i,null,-0,0)}}break}while(!0);Aa(t)}function sr(t,a,l,e,n,i,u,c,f,s,b,h,p,v){if(t.timeoutHandle=-1,h=a.subtreeFlags,h&8192||(h&16785408)===16785408){h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ba},Y0(a,i,h);var N=(i&62914560)===i?Au-Wt():(i&4194048)===i?X0-Wt():0;if(N=Yb(h,N),N!==null){Ga=i,t.cancelPendingCommit=N(dr.bind(null,t,a,i,l,e,n,u,c,f,b,h,null,p,v)),cl(t,i,u,!s);return}}dr(t,a,i,l,e,n,u,c,f)}function eb(t){for(var a=t;;){var l=a.tag;if((l===0||l===11||l===15)&&a.flags&16384&&(l=a.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var e=0;e<l.length;e++){var n=l[e],i=n.getSnapshot;n=n.value;try{if(!Pt(i(),n))return!1}catch{return!1}}if(l=a.child,a.subtreeFlags&16384&&l!==null)l.return=a,a=l;else{if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function cl(t,a,l,e){a&=~vo,a&=~Bl,t.suspendedLanes|=a,t.pingedLanes&=~a,e&&(t.warmLanes|=a),e=t.expirationTimes;for(var n=a;0<n;){var i=31-Ft(n),u=1<<i;e[i]=-1,n&=~u}l!==0&&$r(t,l,a)}function Mu(){return(G&6)===0?(Wn(0,!1),!1):!0}function ho(){if(B!==null){if(L===0)var t=B.return;else t=B,qa=Kl=null,lo(t),Ee=null,Un=0,t=B;for(;t!==null;)E0(t.alternate,t),t=t.return;B=null}}function ke(t,a){var l=t.timeoutHandle;l!==-1&&(t.timeoutHandle=-1,Sb(l)),l=t.cancelPendingCommit,l!==null&&(t.cancelPendingCommit=null,l()),Ga=0,ho(),W=t,B=l=Ya(t.current,null),q=a,L=0,Zt=null,ul=!1,Xe=Qn(t,a),go=!1,Re=Jt=vo=Bl=Sl=ut=0,Gt=zn=null,bf=!1,(a&8)!==0&&(a|=a&32);var e=t.entangledLanes;if(e!==0)for(t=t.entanglements,e&=a;0<e;){var n=31-Ft(e),i=1<<n;a|=t[n],e&=~i}return Va=a,yu(),l}function K0(t,a){H=null,C.H=Rn,a===Qe||a===Su?(a=Qs(),L=3):a===Wf?(a=Qs(),L=4):L=a===ro?8:a!==null&&typeof a==\"object\"&&typeof a.then==\"function\"?6:1,Zt=a,B===null&&(ut=1,tu(t,fa(a,t.current)))}function J0(){var t=ta.current;return t===null?!0:(q&4194048)===q?sa===null:(q&62914560)===q||(q&536870912)!==0?t===sa:!1}function W0(){var t=C.H;return C.H=Rn,t===null?Rn:t}function $0(){var t=C.A;return C.A=ab,t}function iu(){ut=4,ul||(q&4194048)!==q&&ta.current!==null||(Xe=!0),(Sl&134217727)===0&&(Bl&134217727)===0||W===null||cl(W,q,Jt,!1)}function Mc(t,a,l){var e=G;G|=2;var n=W0(),i=$0();(W!==t||q!==a)&&(nu=null,ke(t,a)),a=!1;var u=ut;t:do try{if(L!==0&&B!==null){var c=B,f=Zt;switch(L){case 8:ho(),u=6;break t;case 3:case 2:case 9:case 6:ta.current===null&&(a=!0);var s=L;if(L=0,Zt=null,xe(t,c,f,s),l&&Xe){u=0;break t}break;default:s=L,L=0,Zt=null,xe(t,c,f,s)}}nb(),u=ut;break}catch(b){K0(t,b)}while(!0);return a&&t.shellSuspendCounter++,qa=Kl=null,G=e,C.H=n,C.A=i,B===null&&(W=null,q=0,yu()),u}function nb(){for(;B!==null;)F0(B)}function ib(t,a){var l=G;G|=2;var e=W0(),n=$0();W!==t||q!==a?(nu=null,eu=Wt()+500,ke(t,a)):Xe=Qn(t,a);t:do try{if(L!==0&&B!==null){a=B;var i=Zt;a:switch(L){case 1:L=0,Zt=null,xe(t,a,i,1);break;case 2:case 9:if(Gs(i)){L=0,Zt=null,rr(a);break}a=function(){L!==2&&L!==9||W!==t||(L=7),Aa(t)},i.then(a,a);break t;case 3:L=7;break t;case 4:L=5;break t;case 7:Gs(i)?(L=0,Zt=null,rr(a)):(L=0,Zt=null,xe(t,a,i,7));break;case 5:var u=null;switch(B.tag){case 26:u=B.memoizedState;case 5:case 27:var c=B;if(u?vm(u):c.stateNode.complete){L=0,Zt=null;var f=c.sibling;if(f!==null)B=f;else{var s=c.return;s!==null?(B=s,Ou(s)):B=null}break a}}L=0,Zt=null,xe(t,a,i,5);break;case 6:L=0,Zt=null,xe(t,a,i,6);break;case 8:ho(),ut=6;break t;default:throw Error(x(462))}}ub();break}catch(b){K0(t,b)}while(!0);return qa=Kl=null,C.H=e,C.A=n,G=l,B!==null?0:(W=null,q=0,yu(),ut)}function ub(){for(;B!==null&&!_1();)F0(B)}function F0(t){var a=T0(t.alternate,t,Va);t.memoizedProps=t.pendingProps,a===null?Ou(t):B=a}function rr(t){var a=t,l=a.alternate;switch(a.tag){case 15:case 0:a=nr(l,a,a.pendingProps,a.type,void 0,q);break;case 11:a=nr(l,a,a.pendingProps,a.type.render,a.ref,q);break;case 5:lo(a);default:E0(l,a),a=B=Ed(a,Va),a=T0(l,a,Va)}t.memoizedProps=t.pendingProps,a===null?Ou(t):B=a}function xe(t,a,l,e){qa=Kl=null,lo(a),Ee=null,Un=0;var n=a.return;try{if(Jp(t,n,a,l,q)){ut=1,tu(t,fa(l,t.current)),B=null;return}}catch(i){if(n!==null)throw B=n,i;ut=1,tu(t,fa(l,t.current)),B=null;return}a.flags&32768?(Y||e===1?t=!0:Xe||(q&536870912)!==0?t=!1:(ul=t=!0,(e===2||e===9||e===3||e===6)&&(e=ta.current,e!==null&&e.tag===13&&(e.flags|=16384))),I0(a,t)):Ou(a)}function Ou(t){var a=t;do{if((a.flags&32768)!==0){I0(a,ul);return}t=a.return;var l=Fp(a.alternate,a,Va);if(l!==null){B=l;return}if(a=a.sibling,a!==null){B=a;return}B=a=t}while(a!==null);ut===0&&(ut=5)}function I0(t,a){do{var l=Ip(t.alternate,t);if(l!==null){l.flags&=32767,B=l;return}if(l=t.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!a&&(t=t.sibling,t!==null)){B=t;return}B=t=l}while(t!==null);ut=6,B=null}function dr(t,a,l,e,n,i,u,c,f){t.cancelPendingCommit=null;do _u();while(vt!==0);if((G&6)!==0)throw Error(x(327));if(a!==null){if(a===t.current)throw Error(x(177));if(i=a.lanes|a.childLanes,i|=Qf,Y1(t,l,i,u,c,f),t===W&&(B=W=null,q=0),we=a,pl=t,Ga=l,gf=i,vf=n,L0=e,(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,sb(Xi,function(){return em(),null})):(t.callbackNode=null,t.callbackPriority=0),e=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||e){e=C.T,C.T=null,n=Q.p,Q.p=2,u=G,G|=4;try{Pp(t,a,l)}finally{G=u,Q.p=n,C.T=e}}vt=1,P0(),tm(),am()}}function P0(){if(vt===1){vt=0;var t=pl,a=we,l=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||l){l=C.T,C.T=null;var e=Q.p;Q.p=2;var n=G;G|=4;try{k0(a,t);var i=Nf,u=vd(t.containerInfo),c=i.focusedElem,f=i.selectionRange;if(u!==c&&c&&c.ownerDocument&&gd(c.ownerDocument.documentElement,c)){if(f!==null&&Gf(c)){var s=f.start,b=f.end;if(b===void 0&&(b=s),\"selectionStart\"in c)c.selectionStart=s,c.selectionEnd=Math.min(b,c.value.length);else{var h=c.ownerDocument||document,p=h&&h.defaultView||window;if(p.getSelection){var v=p.getSelection(),N=c.textContent.length,S=Math.min(f.start,N),M=f.end===void 0?S:Math.min(f.end,N);!v.extend&&S>M&&(u=M,M=S,S=u);var g=Rs(c,S),r=Rs(c,M);if(g&&r&&(v.rangeCount!==1||v.anchorNode!==g.node||v.anchorOffset!==g.offset||v.focusNode!==r.node||v.focusOffset!==r.offset)){var m=h.createRange();m.setStart(g.node,g.offset),v.removeAllRanges(),S>M?(v.addRange(m),v.extend(r.node,r.offset)):(m.setEnd(r.node,r.offset),v.addRange(m))}}}}for(h=[],v=c;v=v.parentNode;)v.nodeType===1&&h.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof c.focus==\"function\"&&c.focus(),c=0;c<h.length;c++){var y=h[c];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}mu=!!Sf,Nf=Sf=null}finally{G=n,Q.p=e,C.T=l}}t.current=a,vt=2}}function tm(){if(vt===2){vt=0;var t=pl,a=we,l=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||l){l=C.T,C.T=null;var e=Q.p;Q.p=2;var n=G;G|=4;try{D0(t,a.alternate,a)}finally{G=n,Q.p=e,C.T=l}}vt=3}}function am(){if(vt===4||vt===3){vt=0,C1();var t=pl,a=we,l=Ga,e=L0;(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?vt=5:(vt=0,we=pl=null,lm(t,t.pendingLanes));var n=t.pendingLanes;if(n===0&&(ml=null),Rf(l),a=a.stateNode,$t&&typeof $t.onCommitFiberRoot==\"function\")try{$t.onCommitFiberRoot(Gn,a,void 0,(a.current.flags&128)===128)}catch{}if(e!==null){a=C.T,n=Q.p,Q.p=2,C.T=null;try{for(var i=t.onRecoverableError,u=0;u<e.length;u++){var c=e[u];i(c.value,{componentStack:c.stack})}}finally{C.T=a,Q.p=n}}(Ga&3)!==0&&_u(),Aa(t),n=t.pendingLanes,(l&261930)!==0&&(n&42)!==0?t===hf?Tn++:(Tn=0,hf=t):Tn=0,Wn(0,!1)}}function lm(t,a){(t.pooledCacheLanes&=a)===0&&(a=t.pooledCache,a!=null&&(t.pooledCache=null,Vn(a)))}function _u(){return P0(),tm(),am(),em()}function em(){if(vt!==5)return!1;var t=pl,a=gf;gf=0;var l=Rf(Ga),e=C.T,n=Q.p;try{Q.p=32>l?32:l,C.T=null,l=vf,vf=null;var i=pl,u=Ga;if(vt=0,we=pl=null,Ga=0,(G&6)!==0)throw Error(x(331));var c=G;if(G|=4,G0(i.current),q0(i,i.current,u,l),G=c,Wn(0,!1),$t&&typeof $t.onPostCommitFiberRoot==\"function\")try{$t.onPostCommitFiberRoot(Gn,i)}catch{}return!0}finally{Q.p=n,C.T=e,lm(t,a)}}function mr(t,a,l){a=fa(l,a),a=rf(t.stateNode,a,2),t=dl(t,a,2),t!==null&&(Xn(t,2),Aa(t))}function Z(t,a,l){if(t.tag===3)mr(t,t,l);else for(;a!==null;){if(a.tag===3){mr(a,t,l);break}else if(a.tag===1){var e=a.stateNode;if(typeof a.type.getDerivedStateFromError==\"function\"||typeof e.componentDidCatch==\"function\"&&(ml===null||!ml.has(e))){t=fa(l,t),l=h0(2),e=dl(a,l,2),e!==null&&(y0(l,e,a,t),Xn(e,2),Aa(e));break}}a=a.return}}function Oc(t,a,l){var e=t.pingCache;if(e===null){e=t.pingCache=new lb;var n=new Set;e.set(a,n)}else n=e.get(a),n===void 0&&(n=new Set,e.set(a,n));n.has(l)||(go=!0,n.add(l),t=cb.bind(null,t,a,l),a.then(t,t))}function cb(t,a,l){var e=t.pingCache;e!==null&&e.delete(a),t.pingedLanes|=t.suspendedLanes&l,t.warmLanes&=~l,W===t&&(q&l)===l&&(ut===4||ut===3&&(q&62914560)===q&&300>Wt()-Au?(G&2)===0&&ke(t,0):vo|=l,Re===q&&(Re=0)),Aa(t)}function nm(t,a){a===0&&(a=Wr()),t=Vl(t,a),t!==null&&(Xn(t,a),Aa(t))}function fb(t){var a=t.memoizedState,l=0;a!==null&&(l=a.retryLane),nm(t,l)}function ob(t,a){var l=0;switch(t.tag){case 31:case 13:var e=t.stateNode,n=t.memoizedState;n!==null&&(l=n.retryLane);break;case 19:e=t.stateNode;break;case 22:e=t.stateNode._retryCache;break;default:throw Error(x(314))}e!==null&&e.delete(a),nm(t,l)}function sb(t,a){return Uf(t,a)}var uu=null,fe=null,yf=!1,cu=!1,_c=!1,fl=0;function Aa(t){t!==fe&&t.next===null&&(fe===null?uu=fe=t:fe=fe.next=t),cu=!0,yf||(yf=!0,db())}function Wn(t,a){if(!_c&&cu){_c=!0;do for(var l=!1,e=uu;e!==null;){if(!a)if(t!==0){var n=e.pendingLanes;if(n===0)var i=0;else{var u=e.suspendedLanes,c=e.pingedLanes;i=(1<<31-Ft(42|t)+1)-1,i&=n&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(l=!0,pr(e,i))}else i=q,i=bu(e,e===W?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),(i&3)===0||Qn(e,i)||(l=!0,pr(e,i));e=e.next}while(l);_c=!1}}function rb(){im()}function im(){cu=yf=!1;var t=0;fl!==0&&xb()&&(t=fl);for(var a=Wt(),l=null,e=uu;e!==null;){var n=e.next,i=um(e,a);i===0?(e.next=null,l===null?uu=n:l.next=n,n===null&&(fe=l)):(l=e,(t!==0||(i&3)!==0)&&(cu=!0)),e=n}vt!==0&&vt!==5||Wn(t,!1),fl!==0&&(fl=0)}function um(t,a){for(var l=t.suspendedLanes,e=t.pingedLanes,n=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-Ft(i),c=1<<u,f=n[u];f===-1?((c&l)===0||(c&e)!==0)&&(n[u]=q1(c,a)):f<=a&&(t.expiredLanes|=c),i&=~c}if(a=W,l=q,l=bu(t,t===a?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),e=t.callbackNode,l===0||t===a&&(L===2||L===9)||t.cancelPendingCommit!==null)return e!==null&&e!==null&&nc(e),t.callbackNode=null,t.callbackPriority=0;if((l&3)===0||Qn(t,l)){if(a=l&-l,a===t.callbackPriority)return a;switch(e!==null&&nc(e),Rf(l)){case 2:case 8:l=Kr;break;case 32:l=Xi;break;case 268435456:l=Jr;break;default:l=Xi}return e=cm.bind(null,t),l=Uf(l,e),t.callbackPriority=a,t.callbackNode=l,a}return e!==null&&e!==null&&nc(e),t.callbackPriority=2,t.callbackNode=null,2}function cm(t,a){if(vt!==0&&vt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var l=t.callbackNode;if(_u()&&t.callbackNode!==l)return null;var e=q;return e=bu(t,t===W?e:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),e===0?null:(V0(t,e,a),um(t,Wt()),t.callbackNode!=null&&t.callbackNode===l?cm.bind(null,t):null)}function pr(t,a){if(_u())return null;V0(t,a,!0)}function db(){Nb(function(){(G&6)!==0?Uf(Vr,rb):im()})}function yo(){if(fl===0){var t=De;t===0&&(t=fi,fi<<=1,(fi&261888)===0&&(fi=256)),fl=t}return fl}function br(t){return t==null||typeof t==\"symbol\"||typeof t==\"boolean\"?null:typeof t==\"function\"?t:Ai(\"\"+t)}function gr(t,a){var l=a.ownerDocument.createElement(\"input\");return l.name=a.name,l.value=a.value,t.id&&l.setAttribute(\"form\",t.id),a.parentNode.insertBefore(l,a),t=new FormData(t),l.parentNode.removeChild(l),t}function mb(t,a,l,e,n){if(a===\"submit\"&&l&&l.stateNode===n){var i=br((n[Xt]||null).action),u=e.submitter;u&&(a=(a=u[Xt]||null)?br(a.formAction):u.getAttribute(\"formAction\"),a!==null&&(i=a,u=null));var c=new gu(\"action\",\"action\",null,e,n);t.push({event:c,listeners:[{instance:null,listener:function(){if(e.defaultPrevented){if(fl!==0){var f=u?gr(n,u):new FormData(n);of(l,{pending:!0,data:f,method:n.method,action:i},null,f)}}else typeof i==\"function\"&&(c.preventDefault(),f=u?gr(n,u):new FormData(n),of(l,{pending:!0,data:f,method:n.method,action:i},i,f))},currentTarget:n}]})}}for(xi=0;xi<$c.length;xi++)Si=$c[xi],vr=Si.toLowerCase(),hr=Si[0].toUpperCase()+Si.slice(1),ha(vr,\"on\"+hr);var Si,vr,hr,xi;ha(yd,\"onAnimationEnd\");ha(xd,\"onAnimationIteration\");ha(Sd,\"onAnimationStart\");ha(\"dblclick\",\"onDoubleClick\");ha(\"focusin\",\"onFocus\");ha(\"focusout\",\"onBlur\");ha(Dp,\"onTransitionRun\");ha(Up,\"onTransitionStart\");ha(Hp,\"onTransitionCancel\");ha(Nd,\"onTransitionEnd\");_e(\"onMouseEnter\",[\"mouseout\",\"mouseover\"]);_e(\"onMouseLeave\",[\"mouseout\",\"mouseover\"]);_e(\"onPointerEnter\",[\"pointerout\",\"pointerover\"]);_e(\"onPointerLeave\",[\"pointerout\",\"pointerover\"]);Xl(\"onChange\",\"change click focusin focusout input keydown keyup selectionchange\".split(\" \"));Xl(\"onSelect\",\"focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange\".split(\" \"));Xl(\"onBeforeInput\",[\"compositionend\",\"keypress\",\"textInput\",\"paste\"]);Xl(\"onCompositionEnd\",\"compositionend focusout keydown keypress keyup mousedown\".split(\" \"));Xl(\"onCompositionStart\",\"compositionstart focusout keydown keypress keyup mousedown\".split(\" \"));Xl(\"onCompositionUpdate\",\"compositionupdate focusout keydown keypress keyup mousedown\".split(\" \"));var wn=\"abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting\".split(\" \"),pb=new Set(\"beforetoggle cancel close invalid load scroll scrollend toggle\".split(\" \").concat(wn));function fm(t,a){a=(a&4)!==0;for(var l=0;l<t.length;l++){var e=t[l],n=e.event;e=e.listeners;t:{var i=void 0;if(a)for(var u=e.length-1;0<=u;u--){var c=e[u],f=c.instance,s=c.currentTarget;if(c=c.listener,f!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=s;try{i(n)}catch(b){Zi(b)}n.currentTarget=null,i=f}else for(u=0;u<e.length;u++){if(c=e[u],f=c.instance,s=c.currentTarget,c=c.listener,f!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=s;try{i(n)}catch(b){Zi(b)}n.currentTarget=null,i=f}}}}function k(t,a){var l=a[Qc];l===void 0&&(l=a[Qc]=new Set);var e=t+\"__bubble\";l.has(e)||(om(a,t,2,!1),l.add(e))}function Cc(t,a,l){var e=0;a&&(e|=4),om(l,t,e,a)}var Ni=\"_reactListening\"+Math.random().toString(36).slice(2);function xo(t){if(!t[Ni]){t[Ni]=!0,td.forEach(function(l){l!==\"selectionchange\"&&(pb.has(l)||Cc(l,!1,t),Cc(l,!0,t))});var a=t.nodeType===9?t:t.ownerDocument;a===null||a[Ni]||(a[Ni]=!0,Cc(\"selectionchange\",!1,a))}}function om(t,a,l,e){switch(Nm(a)){case 2:var n=Qb;break;case 8:n=Xb;break;default:n=To}l=n.bind(null,a,l,t),n=void 0,!Kc||a!==\"touchstart\"&&a!==\"touchmove\"&&a!==\"wheel\"||(n=!0),e?n!==void 0?t.addEventListener(a,l,{capture:!0,passive:n}):t.addEventListener(a,l,!0):n!==void 0?t.addEventListener(a,l,{passive:n}):t.addEventListener(a,l,!1)}function Dc(t,a,l,e,n){var i=e;if((a&1)===0&&(a&2)===0&&e!==null)t:for(;;){if(e===null)return;var u=e.tag;if(u===3||u===4){var c=e.stateNode.containerInfo;if(c===n)break;if(u===4)for(u=e.return;u!==null;){var f=u.tag;if((f===3||f===4)&&u.stateNode.containerInfo===n)return;u=u.return}for(;c!==null;){if(u=re(c),u===null)return;if(f=u.tag,f===5||f===6||f===26||f===27){e=i=u;continue t}c=c.parentNode}}e=e.return}fd(function(){var s=i,b=Bf(l),h=[];t:{var p=zd.get(t);if(p!==void 0){var v=gu,N=t;switch(t){case\"keypress\":if(Oi(l)===0)break t;case\"keydown\":case\"keyup\":v=op;break;case\"focusin\":N=\"focus\",v=oc;break;case\"focusout\":N=\"blur\",v=oc;break;case\"beforeblur\":case\"afterblur\":v=oc;break;case\"click\":if(l.button===2)break t;case\"auxclick\":case\"dblclick\":case\"mousedown\":case\"mousemove\":case\"mouseup\":case\"mouseout\":case\"mouseover\":case\"contextmenu\":v=Es;break;case\"drag\":case\"dragend\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"dragstart\":case\"drop\":v=F1;break;case\"touchcancel\":case\"touchend\":case\"touchmove\":case\"touchstart\":v=dp;break;case yd:case xd:case Sd:v=tp;break;case Nd:v=pp;break;case\"scroll\":case\"scrollend\":v=W1;break;case\"wheel\":v=gp;break;case\"copy\":case\"cut\":case\"paste\":v=lp;break;case\"gotpointercapture\":case\"lostpointercapture\":case\"pointercancel\":case\"pointerdown\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"pointerup\":v=Ms;break;case\"toggle\":case\"beforetoggle\":v=hp}var S=(a&4)!==0,M=!S&&(t===\"scroll\"||t===\"scrollend\"),g=S?p!==null?p+\"Capture\":null:p;S=[];for(var r=s,m;r!==null;){var y=r;if(m=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||m===null||g===null||(y=Mn(r,g),y!=null&&S.push(kn(r,y,m))),M)break;r=r.return}0<S.length&&(p=new v(p,N,null,l,b),h.push({event:p,listeners:S}))}}if((a&7)===0){t:{if(p=t===\"mouseover\"||t===\"pointerover\",v=t===\"mouseout\"||t===\"pointerout\",p&&l!==Vc&&(N=l.relatedTarget||l.fromElement)&&(re(N)||N[Ye]))break t;if((v||p)&&(p=b.window===b?b:(p=b.ownerDocument)?p.defaultView||p.parentWindow:window,v?(N=l.relatedTarget||l.toElement,v=s,N=N?re(N):null,N!==null&&(M=jn(N),S=N.tag,N!==M||S!==5&&S!==27&&S!==6)&&(N=null)):(v=null,N=s),v!==N)){if(S=Es,y=\"onMouseLeave\",g=\"onMouseEnter\",r=\"mouse\",(t===\"pointerout\"||t===\"pointerover\")&&(S=Ms,y=\"onPointerLeave\",g=\"onPointerEnter\",r=\"pointer\"),M=v==null?p:sn(v),m=N==null?p:sn(N),p=new S(y,r+\"leave\",v,l,b),p.target=M,p.relatedTarget=m,y=null,re(b)===s&&(S=new S(g,r+\"enter\",N,l,b),S.target=m,S.relatedTarget=M,y=S),M=y,v&&N)a:{for(S=bb,g=v,r=N,m=0,y=g;y;y=S(y))m++;y=0;for(var z=r;z;z=S(z))y++;for(;0<m-y;)g=S(g),m--;for(;0<y-m;)r=S(r),y--;for(;m--;){if(g===r||r!==null&&g===r.alternate){S=g;break a}g=S(g),r=S(r)}S=null}else S=null;v!==null&&yr(h,p,v,S,!1),N!==null&&M!==null&&yr(h,M,N,S,!0)}}t:{if(p=s?sn(s):window,v=p.nodeName&&p.nodeName.toLowerCase(),v===\"select\"||v===\"input\"&&p.type===\"file\")var O=Ds;else if(Cs(p))if(pd)O=Op;else{O=Ap;var A=Ep}else v=p.nodeName,!v||v.toLowerCase()!==\"input\"||p.type!==\"checkbox\"&&p.type!==\"radio\"?s&&kf(s.elementType)&&(O=Ds):O=Mp;if(O&&(O=O(t,s))){md(h,O,l,b);break t}A&&A(t,p,s),t===\"focusout\"&&s&&p.type===\"number\"&&s.memoizedProps.value!=null&&Zc(p,\"number\",p.value)}switch(A=s?sn(s):window,t){case\"focusin\":(Cs(A)||A.contentEditable===\"true\")&&(pe=A,Jc=s,bn=null);break;case\"focusout\":bn=Jc=pe=null;break;case\"mousedown\":Wc=!0;break;case\"contextmenu\":case\"mouseup\":case\"dragend\":Wc=!1,ws(h,l,b);break;case\"selectionchange\":if(Cp)break;case\"keydown\":case\"keyup\":ws(h,l,b)}var D;if(jf)t:{switch(t){case\"compositionstart\":var E=\"onCompositionStart\";break t;case\"compositionend\":E=\"onCompositionEnd\";break t;case\"compositionupdate\":E=\"onCompositionUpdate\";break t}E=void 0}else me?rd(t,l)&&(E=\"onCompositionEnd\"):t===\"keydown\"&&l.keyCode===229&&(E=\"onCompositionStart\");E&&(sd&&l.locale!==\"ko\"&&(me||E!==\"onCompositionStart\"?E===\"onCompositionEnd\"&&me&&(D=od()):(il=b,qf=\"value\"in il?il.value:il.textContent,me=!0)),A=fu(s,E),0<A.length&&(E=new As(E,t,null,l,b),h.push({event:E,listeners:A}),D?E.data=D:(D=dd(l),D!==null&&(E.data=D)))),(D=xp?Sp(t,l):Np(t,l))&&(E=fu(s,\"onBeforeInput\"),0<E.length&&(A=new As(\"onBeforeInput\",\"beforeinput\",null,l,b),h.push({event:A,listeners:E}),A.data=D)),mb(h,t,s,l,b)}fm(h,a)})}function kn(t,a,l){return{instance:t,listener:a,currentTarget:l}}function fu(t,a){for(var l=a+\"Capture\",e=[];t!==null;){var n=t,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=Mn(t,l),n!=null&&e.unshift(kn(t,n,i)),n=Mn(t,a),n!=null&&e.push(kn(t,n,i))),t.tag===3)return e;t=t.return}return[]}function bb(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function yr(t,a,l,e,n){for(var i=a._reactName,u=[];l!==null&&l!==e;){var c=l,f=c.alternate,s=c.stateNode;if(c=c.tag,f!==null&&f===e)break;c!==5&&c!==26&&c!==27||s===null||(f=s,n?(s=Mn(l,i),s!=null&&u.unshift(kn(l,s,f))):n||(s=Mn(l,i),s!=null&&u.push(kn(l,s,f)))),l=l.return}u.length!==0&&t.push({event:a,listeners:u})}var gb=/\\r\\n?/g,vb=/\\u0000|\\uFFFD/g;function xr(t){return(typeof t==\"string\"?t:\"\"+t).replace(gb,`\n`).replace(vb,\"\")}function sm(t,a){return a=xr(a),xr(t)===a}function V(t,a,l,e,n,i){switch(l){case\"children\":typeof e==\"string\"?a===\"body\"||a===\"textarea\"&&e===\"\"||Ce(t,e):(typeof e==\"number\"||typeof e==\"bigint\")&&a!==\"body\"&&Ce(t,\"\"+e);break;case\"className\":ri(t,\"class\",e);break;case\"tabIndex\":ri(t,\"tabindex\",e);break;case\"dir\":case\"role\":case\"viewBox\":case\"width\":case\"height\":ri(t,l,e);break;case\"style\":cd(t,e,i);break;case\"data\":if(a!==\"object\"){ri(t,\"data\",e);break}case\"src\":case\"href\":if(e===\"\"&&(a!==\"a\"||l!==\"href\")){t.removeAttribute(l);break}if(e==null||typeof e==\"function\"||typeof e==\"symbol\"||typeof e==\"boolean\"){t.removeAttribute(l);break}e=Ai(\"\"+e),t.setAttribute(l,e);break;case\"action\":case\"formAction\":if(typeof e==\"function\"){t.setAttribute(l,\"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')\");break}else typeof i==\"function\"&&(l===\"formAction\"?(a!==\"input\"&&V(t,a,\"name\",n.name,n,null),V(t,a,\"formEncType\",n.formEncType,n,null),V(t,a,\"formMethod\",n.formMethod,n,null),V(t,a,\"formTarget\",n.formTarget,n,null)):(V(t,a,\"encType\",n.encType,n,null),V(t,a,\"method\",n.method,n,null),V(t,a,\"target\",n.target,n,null)));if(e==null||typeof e==\"symbol\"||typeof e==\"boolean\"){t.removeAttribute(l);break}e=Ai(\"\"+e),t.setAttribute(l,e);break;case\"onClick\":e!=null&&(t.onclick=Ba);break;case\"onScroll\":e!=null&&k(\"scroll\",t);break;case\"onScrollEnd\":e!=null&&k(\"scrollend\",t);break;case\"dangerouslySetInnerHTML\":if(e!=null){if(typeof e!=\"object\"||!(\"__html\"in e))throw Error(x(61));if(l=e.__html,l!=null){if(n.children!=null)throw Error(x(60));t.innerHTML=l}}break;case\"multiple\":t.multiple=e&&typeof e!=\"function\"&&typeof e!=\"symbol\";break;case\"muted\":t.muted=e&&typeof e!=\"function\"&&typeof e!=\"symbol\";break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"defaultValue\":case\"defaultChecked\":case\"innerHTML\":case\"ref\":break;case\"autoFocus\":break;case\"xlinkHref\":if(e==null||typeof e==\"function\"||typeof e==\"boolean\"||typeof e==\"symbol\"){t.removeAttribute(\"xlink:href\");break}l=Ai(\"\"+e),t.setAttributeNS(\"http://www.w3.org/1999/xlink\",\"xlink:href\",l);break;case\"contentEditable\":case\"spellCheck\":case\"draggable\":case\"value\":case\"autoReverse\":case\"externalResourcesRequired\":case\"focusable\":case\"preserveAlpha\":e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"?t.setAttribute(l,\"\"+e):t.removeAttribute(l);break;case\"inert\":case\"allowFullScreen\":case\"async\":case\"autoPlay\":case\"controls\":case\"default\":case\"defer\":case\"disabled\":case\"disablePictureInPicture\":case\"disableRemotePlayback\":case\"formNoValidate\":case\"hidden\":case\"loop\":case\"noModule\":case\"noValidate\":case\"open\":case\"playsInline\":case\"readOnly\":case\"required\":case\"reversed\":case\"scoped\":case\"seamless\":case\"itemScope\":e&&typeof e!=\"function\"&&typeof e!=\"symbol\"?t.setAttribute(l,\"\"):t.removeAttribute(l);break;case\"capture\":case\"download\":e===!0?t.setAttribute(l,\"\"):e!==!1&&e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"?t.setAttribute(l,e):t.removeAttribute(l);break;case\"cols\":case\"rows\":case\"size\":case\"span\":e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"&&!isNaN(e)&&1<=e?t.setAttribute(l,e):t.removeAttribute(l);break;case\"rowSpan\":case\"start\":e==null||typeof e==\"function\"||typeof e==\"symbol\"||isNaN(e)?t.removeAttribute(l):t.setAttribute(l,e);break;case\"popover\":k(\"beforetoggle\",t),k(\"toggle\",t),Ei(t,\"popover\",e);break;case\"xlinkActuate\":_a(t,\"http://www.w3.org/1999/xlink\",\"xlink:actuate\",e);break;case\"xlinkArcrole\":_a(t,\"http://www.w3.org/1999/xlink\",\"xlink:arcrole\",e);break;case\"xlinkRole\":_a(t,\"http://www.w3.org/1999/xlink\",\"xlink:role\",e);break;case\"xlinkShow\":_a(t,\"http://www.w3.org/1999/xlink\",\"xlink:show\",e);break;case\"xlinkTitle\":_a(t,\"http://www.w3.org/1999/xlink\",\"xlink:title\",e);break;case\"xlinkType\":_a(t,\"http://www.w3.org/1999/xlink\",\"xlink:type\",e);break;case\"xmlBase\":_a(t,\"http://www.w3.org/XML/1998/namespace\",\"xml:base\",e);break;case\"xmlLang\":_a(t,\"http://www.w3.org/XML/1998/namespace\",\"xml:lang\",e);break;case\"xmlSpace\":_a(t,\"http://www.w3.org/XML/1998/namespace\",\"xml:space\",e);break;case\"is\":Ei(t,\"is\",e);break;case\"innerText\":case\"textContent\":break;default:(!(2<l.length)||l[0]!==\"o\"&&l[0]!==\"O\"||l[1]!==\"n\"&&l[1]!==\"N\")&&(l=K1.get(l)||l,Ei(t,l,e))}}function xf(t,a,l,e,n,i){switch(l){case\"style\":cd(t,e,i);break;case\"dangerouslySetInnerHTML\":if(e!=null){if(typeof e!=\"object\"||!(\"__html\"in e))throw Error(x(61));if(l=e.__html,l!=null){if(n.children!=null)throw Error(x(60));t.innerHTML=l}}break;case\"children\":typeof e==\"string\"?Ce(t,e):(typeof e==\"number\"||typeof e==\"bigint\")&&Ce(t,\"\"+e);break;case\"onScroll\":e!=null&&k(\"scroll\",t);break;case\"onScrollEnd\":e!=null&&k(\"scrollend\",t);break;case\"onClick\":e!=null&&(t.onclick=Ba);break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"innerHTML\":case\"ref\":break;case\"innerText\":case\"textContent\":break;default:if(!ad.hasOwnProperty(l))t:{if(l[0]===\"o\"&&l[1]===\"n\"&&(n=l.endsWith(\"Capture\"),a=l.slice(2,n?l.length-7:void 0),i=t[Xt]||null,i=i!=null?i[l]:null,typeof i==\"function\"&&t.removeEventListener(a,i,n),typeof e==\"function\")){typeof i!=\"function\"&&i!==null&&(l in t?t[l]=null:t.hasAttribute(l)&&t.removeAttribute(l)),t.addEventListener(a,e,n);break t}l in t?t[l]=e:e===!0?t.setAttribute(l,\"\"):Ei(t,l,e)}}}function _t(t,a,l){switch(a){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"img\":k(\"error\",t),k(\"load\",t);var e=!1,n=!1,i;for(i in l)if(l.hasOwnProperty(i)){var u=l[i];if(u!=null)switch(i){case\"src\":e=!0;break;case\"srcSet\":n=!0;break;case\"children\":case\"dangerouslySetInnerHTML\":throw Error(x(137,a));default:V(t,a,i,u,l,null)}}n&&V(t,a,\"srcSet\",l.srcSet,l,null),e&&V(t,a,\"src\",l.src,l,null);return;case\"input\":k(\"invalid\",t);var c=i=u=n=null,f=null,s=null;for(e in l)if(l.hasOwnProperty(e)){var b=l[e];if(b!=null)switch(e){case\"name\":n=b;break;case\"type\":u=b;break;case\"checked\":f=b;break;case\"defaultChecked\":s=b;break;case\"value\":i=b;break;case\"defaultValue\":c=b;break;case\"children\":case\"dangerouslySetInnerHTML\":if(b!=null)throw Error(x(137,a));break;default:V(t,a,e,b,l,null)}}nd(t,i,c,f,s,u,n,!1);return;case\"select\":k(\"invalid\",t),e=u=i=null;for(n in l)if(l.hasOwnProperty(n)&&(c=l[n],c!=null))switch(n){case\"value\":i=c;break;case\"defaultValue\":u=c;break;case\"multiple\":e=c;default:V(t,a,n,c,l,null)}a=i,l=u,t.multiple=!!e,a!=null?Ne(t,!!e,a,!1):l!=null&&Ne(t,!!e,l,!0);return;case\"textarea\":k(\"invalid\",t),i=n=e=null;for(u in l)if(l.hasOwnProperty(u)&&(c=l[u],c!=null))switch(u){case\"value\":e=c;break;case\"defaultValue\":n=c;break;case\"children\":i=c;break;case\"dangerouslySetInnerHTML\":if(c!=null)throw Error(x(91));break;default:V(t,a,u,c,l,null)}ud(t,e,n,i);return;case\"option\":for(f in l)l.hasOwnProperty(f)&&(e=l[f],e!=null)&&(f===\"selected\"?t.selected=e&&typeof e!=\"function\"&&typeof e!=\"symbol\":V(t,a,f,e,l,null));return;case\"dialog\":k(\"beforetoggle\",t),k(\"toggle\",t),k(\"cancel\",t),k(\"close\",t);break;case\"iframe\":case\"object\":k(\"load\",t);break;case\"video\":case\"audio\":for(e=0;e<wn.length;e++)k(wn[e],t);break;case\"image\":k(\"error\",t),k(\"load\",t);break;case\"details\":k(\"toggle\",t);break;case\"embed\":case\"source\":case\"link\":k(\"error\",t),k(\"load\",t);case\"area\":case\"base\":case\"br\":case\"col\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"track\":case\"wbr\":case\"menuitem\":for(s in l)if(l.hasOwnProperty(s)&&(e=l[s],e!=null))switch(s){case\"children\":case\"dangerouslySetInnerHTML\":throw Error(x(137,a));default:V(t,a,s,e,l,null)}return;default:if(kf(a)){for(b in l)l.hasOwnProperty(b)&&(e=l[b],e!==void 0&&xf(t,a,b,e,l,void 0));return}}for(c in l)l.hasOwnProperty(c)&&(e=l[c],e!=null&&V(t,a,c,e,l,null))}function hb(t,a,l,e){switch(a){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"input\":var n=null,i=null,u=null,c=null,f=null,s=null,b=null;for(v in l){var h=l[v];if(l.hasOwnProperty(v)&&h!=null)switch(v){case\"checked\":break;case\"value\":break;case\"defaultValue\":f=h;default:e.hasOwnProperty(v)||V(t,a,v,null,e,h)}}for(var p in e){var v=e[p];if(h=l[p],e.hasOwnProperty(p)&&(v!=null||h!=null))switch(p){case\"type\":i=v;break;case\"name\":n=v;break;case\"checked\":s=v;break;case\"defaultChecked\":b=v;break;case\"value\":u=v;break;case\"defaultValue\":c=v;break;case\"children\":case\"dangerouslySetInnerHTML\":if(v!=null)throw Error(x(137,a));break;default:v!==h&&V(t,a,p,v,e,h)}}Lc(t,u,c,f,s,b,i,n);return;case\"select\":v=u=c=p=null;for(i in l)if(f=l[i],l.hasOwnProperty(i)&&f!=null)switch(i){case\"value\":break;case\"multiple\":v=f;default:e.hasOwnProperty(i)||V(t,a,i,null,e,f)}for(n in e)if(i=e[n],f=l[n],e.hasOwnProperty(n)&&(i!=null||f!=null))switch(n){case\"value\":p=i;break;case\"defaultValue\":c=i;break;case\"multiple\":u=i;default:i!==f&&V(t,a,n,i,e,f)}a=c,l=u,e=v,p!=null?Ne(t,!!l,p,!1):!!e!=!!l&&(a!=null?Ne(t,!!l,a,!0):Ne(t,!!l,l?[]:\"\",!1));return;case\"textarea\":v=p=null;for(c in l)if(n=l[c],l.hasOwnProperty(c)&&n!=null&&!e.hasOwnProperty(c))switch(c){case\"value\":break;case\"children\":break;default:V(t,a,c,null,e,n)}for(u in e)if(n=e[u],i=l[u],e.hasOwnProperty(u)&&(n!=null||i!=null))switch(u){case\"value\":p=n;break;case\"defaultValue\":v=n;break;case\"children\":break;case\"dangerouslySetInnerHTML\":if(n!=null)throw Error(x(91));break;default:n!==i&&V(t,a,u,n,e,i)}id(t,p,v);return;case\"option\":for(var N in l)p=l[N],l.hasOwnProperty(N)&&p!=null&&!e.hasOwnProperty(N)&&(N===\"selected\"?t.selected=!1:V(t,a,N,null,e,p));for(f in e)p=e[f],v=l[f],e.hasOwnProperty(f)&&p!==v&&(p!=null||v!=null)&&(f===\"selected\"?t.selected=p&&typeof p!=\"function\"&&typeof p!=\"symbol\":V(t,a,f,p,e,v));return;case\"img\":case\"link\":case\"area\":case\"base\":case\"br\":case\"col\":case\"embed\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"source\":case\"track\":case\"wbr\":case\"menuitem\":for(var S in l)p=l[S],l.hasOwnProperty(S)&&p!=null&&!e.hasOwnProperty(S)&&V(t,a,S,null,e,p);for(s in e)if(p=e[s],v=l[s],e.hasOwnProperty(s)&&p!==v&&(p!=null||v!=null))switch(s){case\"children\":case\"dangerouslySetInnerHTML\":if(p!=null)throw Error(x(137,a));break;default:V(t,a,s,p,e,v)}return;default:if(kf(a)){for(var M in l)p=l[M],l.hasOwnProperty(M)&&p!==void 0&&!e.hasOwnProperty(M)&&xf(t,a,M,void 0,e,p);for(b in e)p=e[b],v=l[b],!e.hasOwnProperty(b)||p===v||p===void 0&&v===void 0||xf(t,a,b,p,e,v);return}}for(var g in l)p=l[g],l.hasOwnProperty(g)&&p!=null&&!e.hasOwnProperty(g)&&V(t,a,g,null,e,p);for(h in e)p=e[h],v=l[h],!e.hasOwnProperty(h)||p===v||p==null&&v==null||V(t,a,h,p,e,v)}function Sr(t){switch(t){case\"css\":case\"script\":case\"font\":case\"img\":case\"image\":case\"input\":case\"link\":return!0;default:return!1}}function yb(){if(typeof performance.getEntriesByType==\"function\"){for(var t=0,a=0,l=performance.getEntriesByType(\"resource\"),e=0;e<l.length;e++){var n=l[e],i=n.transferSize,u=n.initiatorType,c=n.duration;if(i&&c&&Sr(u)){for(u=0,c=n.responseEnd,e+=1;e<l.length;e++){var f=l[e],s=f.startTime;if(s>c)break;var b=f.transferSize,h=f.initiatorType;b&&Sr(h)&&(f=f.responseEnd,u+=b*(f<c?1:(c-s)/(f-s)))}if(--e,a+=8*(i+u)/(n.duration/1e3),t++,10<t)break}}if(0<t)return a/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==\"number\")?t:5}var Sf=null,Nf=null;function ou(t){return t.nodeType===9?t:t.ownerDocument}function Nr(t){switch(t){case\"http://www.w3.org/2000/svg\":return 1;case\"http://www.w3.org/1998/Math/MathML\":return 2;default:return 0}}function rm(t,a){if(t===0)switch(a){case\"svg\":return 1;case\"math\":return 2;default:return 0}return t===1&&a===\"foreignObject\"?0:t}function zf(t,a){return t===\"textarea\"||t===\"noscript\"||typeof a.children==\"string\"||typeof a.children==\"number\"||typeof a.children==\"bigint\"||typeof a.dangerouslySetInnerHTML==\"object\"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var Uc=null;function xb(){var t=window.event;return t&&t.type===\"popstate\"?t===Uc?!1:(Uc=t,!0):(Uc=null,!1)}var dm=typeof setTimeout==\"function\"?setTimeout:void 0,Sb=typeof clearTimeout==\"function\"?clearTimeout:void 0,zr=typeof Promise==\"function\"?Promise:void 0,Nb=typeof queueMicrotask==\"function\"?queueMicrotask:typeof zr<\"u\"?function(t){return zr.resolve(null).then(t).catch(zb)}:dm;function zb(t){setTimeout(function(){throw t})}function zl(t){return t===\"head\"}function Tr(t,a){var l=a,e=0;do{var n=l.nextSibling;if(t.removeChild(l),n&&n.nodeType===8)if(l=n.data,l===\"/$\"||l===\"/&\"){if(e===0){t.removeChild(n),qe(a);return}e--}else if(l===\"$\"||l===\"$?\"||l===\"$~\"||l===\"$!\"||l===\"&\")e++;else if(l===\"html\")En(t.ownerDocument.documentElement);else if(l===\"head\"){l=t.ownerDocument.head,En(l);for(var i=l.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[Ln]||c===\"SCRIPT\"||c===\"STYLE\"||c===\"LINK\"&&i.rel.toLowerCase()===\"stylesheet\"||l.removeChild(i),i=u}}else l===\"body\"&&En(t.ownerDocument.body);l=n}while(l);qe(a)}function Er(t,a){var l=t;t=0;do{var e=l.nextSibling;if(l.nodeType===1?a?(l._stashedDisplay=l.style.display,l.style.display=\"none\"):(l.style.display=l._stashedDisplay||\"\",l.getAttribute(\"style\")===\"\"&&l.removeAttribute(\"style\")):l.nodeType===3&&(a?(l._stashedText=l.nodeValue,l.nodeValue=\"\"):l.nodeValue=l._stashedText||\"\"),e&&e.nodeType===8)if(l=e.data,l===\"/$\"){if(t===0)break;t--}else l!==\"$\"&&l!==\"$?\"&&l!==\"$~\"&&l!==\"$!\"||t++;l=e}while(l)}function Tf(t){var a=t.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var l=a;switch(a=a.nextSibling,l.nodeName){case\"HTML\":case\"HEAD\":case\"BODY\":Tf(l),wf(l);continue;case\"SCRIPT\":case\"STYLE\":continue;case\"LINK\":if(l.rel.toLowerCase()===\"stylesheet\")continue}t.removeChild(l)}}function Tb(t,a,l,e){for(;t.nodeType===1;){var n=l;if(t.nodeName.toLowerCase()!==a.toLowerCase()){if(!e&&(t.nodeName!==\"INPUT\"||t.type!==\"hidden\"))break}else if(e){if(!t[Ln])switch(a){case\"meta\":if(!t.hasAttribute(\"itemprop\"))break;return t;case\"link\":if(i=t.getAttribute(\"rel\"),i===\"stylesheet\"&&t.hasAttribute(\"data-precedence\"))break;if(i!==n.rel||t.getAttribute(\"href\")!==(n.href==null||n.href===\"\"?null:n.href)||t.getAttribute(\"crossorigin\")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute(\"title\")!==(n.title==null?null:n.title))break;return t;case\"style\":if(t.hasAttribute(\"data-precedence\"))break;return t;case\"script\":if(i=t.getAttribute(\"src\"),(i!==(n.src==null?null:n.src)||t.getAttribute(\"type\")!==(n.type==null?null:n.type)||t.getAttribute(\"crossorigin\")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&t.hasAttribute(\"async\")&&!t.hasAttribute(\"itemprop\"))break;return t;default:return t}}else if(a===\"input\"&&t.type===\"hidden\"){var i=n.name==null?null:\"\"+n.name;if(n.type===\"hidden\"&&t.getAttribute(\"name\")===i)return t}else return t;if(t=ra(t.nextSibling),t===null)break}return null}function Eb(t,a,l){if(a===\"\")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!==\"INPUT\"||t.type!==\"hidden\")&&!l||(t=ra(t.nextSibling),t===null))return null;return t}function mm(t,a){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!==\"INPUT\"||t.type!==\"hidden\")&&!a||(t=ra(t.nextSibling),t===null))return null;return t}function Ef(t){return t.data===\"$?\"||t.data===\"$~\"}function Af(t){return t.data===\"$!\"||t.data===\"$?\"&&t.ownerDocument.readyState!==\"loading\"}function Ab(t,a){var l=t.ownerDocument;if(t.data===\"$~\")t._reactRetry=a;else if(t.data!==\"$?\"||l.readyState!==\"loading\")a();else{var e=function(){a(),l.removeEventListener(\"DOMContentLoaded\",e)};l.addEventListener(\"DOMContentLoaded\",e),t._reactRetry=e}}function ra(t){for(;t!=null;t=t.nextSibling){var a=t.nodeType;if(a===1||a===3)break;if(a===8){if(a=t.data,a===\"$\"||a===\"$!\"||a===\"$?\"||a===\"$~\"||a===\"&\"||a===\"F!\"||a===\"F\")break;if(a===\"/$\"||a===\"/&\")return null}}return t}var Mf=null;function Ar(t){t=t.nextSibling;for(var a=0;t;){if(t.nodeType===8){var l=t.data;if(l===\"/$\"||l===\"/&\"){if(a===0)return ra(t.nextSibling);a--}else l!==\"$\"&&l!==\"$!\"&&l!==\"$?\"&&l!==\"$~\"&&l!==\"&\"||a++}t=t.nextSibling}return null}function Mr(t){t=t.previousSibling;for(var a=0;t;){if(t.nodeType===8){var l=t.data;if(l===\"$\"||l===\"$!\"||l===\"$?\"||l===\"$~\"||l===\"&\"){if(a===0)return t;a--}else l!==\"/$\"&&l!==\"/&\"||a++}t=t.previousSibling}return null}function pm(t,a,l){switch(a=ou(l),t){case\"html\":if(t=a.documentElement,!t)throw Error(x(452));return t;case\"head\":if(t=a.head,!t)throw Error(x(453));return t;case\"body\":if(t=a.body,!t)throw Error(x(454));return t;default:throw Error(x(451))}}function En(t){for(var a=t.attributes;a.length;)t.removeAttributeNode(a[0]);wf(t)}var da=new Map,Or=new Set;function su(t){return typeof t.getRootNode==\"function\"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Ka=Q.d;Q.d={f:Mb,r:Ob,D:_b,C:Cb,L:Db,m:Ub,X:Rb,S:Hb,M:wb};function Mb(){var t=Ka.f(),a=Mu();return t||a}function Ob(t){var a=je(t);a!==null&&a.tag===5&&a.type===\"form\"?c0(a):Ka.r(t)}var Le=typeof document>\"u\"?null:document;function bm(t,a,l){var e=Le;if(e&&typeof a==\"string\"&&a){var n=ca(a);n='link[rel=\"'+t+'\"][href=\"'+n+'\"]',typeof l==\"string\"&&(n+='[crossorigin=\"'+l+'\"]'),Or.has(n)||(Or.add(n),t={rel:t,crossOrigin:l,href:a},e.querySelector(n)===null&&(a=e.createElement(\"link\"),_t(a,\"link\",t),St(a),e.head.appendChild(a)))}}function _b(t){Ka.D(t),bm(\"dns-prefetch\",t,null)}function Cb(t,a){Ka.C(t,a),bm(\"preconnect\",t,a)}function Db(t,a,l){Ka.L(t,a,l);var e=Le;if(e&&t&&a){var n='link[rel=\"preload\"][as=\"'+ca(a)+'\"]';a===\"image\"&&l&&l.imageSrcSet?(n+='[imagesrcset=\"'+ca(l.imageSrcSet)+'\"]',typeof l.imageSizes==\"string\"&&(n+='[imagesizes=\"'+ca(l.imageSizes)+'\"]')):n+='[href=\"'+ca(t)+'\"]';var i=n;switch(a){case\"style\":i=Be(t);break;case\"script\":i=Ze(t)}da.has(i)||(t=at({rel:\"preload\",href:a===\"image\"&&l&&l.imageSrcSet?void 0:t,as:a},l),da.set(i,t),e.querySelector(n)!==null||a===\"style\"&&e.querySelector($n(i))||a===\"script\"&&e.querySelector(Fn(i))||(a=e.createElement(\"link\"),_t(a,\"link\",t),St(a),e.head.appendChild(a)))}}function Ub(t,a){Ka.m(t,a);var l=Le;if(l&&t){var e=a&&typeof a.as==\"string\"?a.as:\"script\",n='link[rel=\"modulepreload\"][as=\"'+ca(e)+'\"][href=\"'+ca(t)+'\"]',i=n;switch(e){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":i=Ze(t)}if(!da.has(i)&&(t=at({rel:\"modulepreload\",href:t},a),da.set(i,t),l.querySelector(n)===null)){switch(e){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":if(l.querySelector(Fn(i)))return}e=l.createElement(\"link\"),_t(e,\"link\",t),St(e),l.head.appendChild(e)}}}function Hb(t,a,l){Ka.S(t,a,l);var e=Le;if(e&&t){var n=Se(e).hoistableStyles,i=Be(t);a=a||\"default\";var u=n.get(i);if(!u){var c={loading:0,preload:null};if(u=e.querySelector($n(i)))c.loading=5;else{t=at({rel:\"stylesheet\",href:t,\"data-precedence\":a},l),(l=da.get(i))&&So(t,l);var f=u=e.createElement(\"link\");St(f),_t(f,\"link\",t),f._p=new Promise(function(s,b){f.onload=s,f.onerror=b}),f.addEventListener(\"load\",function(){c.loading|=1}),f.addEventListener(\"error\",function(){c.loading|=2}),c.loading|=4,ki(u,a,e)}u={type:\"stylesheet\",instance:u,count:1,state:c},n.set(i,u)}}}function Rb(t,a){Ka.X(t,a);var l=Le;if(l&&t){var e=Se(l).hoistableScripts,n=Ze(t),i=e.get(n);i||(i=l.querySelector(Fn(n)),i||(t=at({src:t,async:!0},a),(a=da.get(n))&&No(t,a),i=l.createElement(\"script\"),St(i),_t(i,\"link\",t),l.head.appendChild(i)),i={type:\"script\",instance:i,count:1,state:null},e.set(n,i))}}function wb(t,a){Ka.M(t,a);var l=Le;if(l&&t){var e=Se(l).hoistableScripts,n=Ze(t),i=e.get(n);i||(i=l.querySelector(Fn(n)),i||(t=at({src:t,async:!0,type:\"module\"},a),(a=da.get(n))&&No(t,a),i=l.createElement(\"script\"),St(i),_t(i,\"link\",t),l.head.appendChild(i)),i={type:\"script\",instance:i,count:1,state:null},e.set(n,i))}}function _r(t,a,l,e){var n=(n=ol.current)?su(n):null;if(!n)throw Error(x(446));switch(t){case\"meta\":case\"title\":return null;case\"style\":return typeof l.precedence==\"string\"&&typeof l.href==\"string\"?(a=Be(l.href),l=Se(n).hoistableStyles,e=l.get(a),e||(e={type:\"style\",instance:null,count:0,state:null},l.set(a,e)),e):{type:\"void\",instance:null,count:0,state:null};case\"link\":if(l.rel===\"stylesheet\"&&typeof l.href==\"string\"&&typeof l.precedence==\"string\"){t=Be(l.href);var i=Se(n).hoistableStyles,u=i.get(t);if(u||(n=n.ownerDocument||n,u={type:\"stylesheet\",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,u),(i=n.querySelector($n(t)))&&!i._p&&(u.instance=i,u.state.loading=5),da.has(t)||(l={rel:\"preload\",as:\"style\",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},da.set(t,l),i||kb(n,t,l,u.state))),a&&e===null)throw Error(x(528,\"\"));return u}if(a&&e!==null)throw Error(x(529,\"\"));return null;case\"script\":return a=l.async,l=l.src,typeof l==\"string\"&&a&&typeof a!=\"function\"&&typeof a!=\"symbol\"?(a=Ze(l),l=Se(n).hoistableScripts,e=l.get(a),e||(e={type:\"script\",instance:null,count:0,state:null},l.set(a,e)),e):{type:\"void\",instance:null,count:0,state:null};default:throw Error(x(444,t))}}function Be(t){return'href=\"'+ca(t)+'\"'}function $n(t){return'link[rel=\"stylesheet\"]['+t+\"]\"}function gm(t){return at({},t,{\"data-precedence\":t.precedence,precedence:null})}function kb(t,a,l,e){t.querySelector('link[rel=\"preload\"][as=\"style\"]['+a+\"]\")?e.loading=1:(a=t.createElement(\"link\"),e.preload=a,a.addEventListener(\"load\",function(){return e.loading|=1}),a.addEventListener(\"error\",function(){return e.loading|=2}),_t(a,\"link\",l),St(a),t.head.appendChild(a))}function Ze(t){return'[src=\"'+ca(t)+'\"]'}function Fn(t){return\"script[async]\"+t}function Cr(t,a,l){if(a.count++,a.instance===null)switch(a.type){case\"style\":var e=t.querySelector('style[data-href~=\"'+ca(l.href)+'\"]');if(e)return a.instance=e,St(e),e;var n=at({},l,{\"data-href\":l.href,\"data-precedence\":l.precedence,href:null,precedence:null});return e=(t.ownerDocument||t).createElement(\"style\"),St(e),_t(e,\"style\",n),ki(e,l.precedence,t),a.instance=e;case\"stylesheet\":n=Be(l.href);var i=t.querySelector($n(n));if(i)return a.state.loading|=4,a.instance=i,St(i),i;e=gm(l),(n=da.get(n))&&So(e,n),i=(t.ownerDocument||t).createElement(\"link\"),St(i);var u=i;return u._p=new Promise(function(c,f){u.onload=c,u.onerror=f}),_t(i,\"link\",e),a.state.loading|=4,ki(i,l.precedence,t),a.instance=i;case\"script\":return i=Ze(l.src),(n=t.querySelector(Fn(i)))?(a.instance=n,St(n),n):(e=l,(n=da.get(i))&&(e=at({},l),No(e,n)),t=t.ownerDocument||t,n=t.createElement(\"script\"),St(n),_t(n,\"link\",e),t.head.appendChild(n),a.instance=n);case\"void\":return null;default:throw Error(x(443,a.type))}else a.type===\"stylesheet\"&&(a.state.loading&4)===0&&(e=a.instance,a.state.loading|=4,ki(e,l.precedence,t));return a.instance}function ki(t,a,l){for(var e=l.querySelectorAll('link[rel=\"stylesheet\"][data-precedence],style[data-precedence]'),n=e.length?e[e.length-1]:null,i=n,u=0;u<e.length;u++){var c=e[u];if(c.dataset.precedence===a)i=c;else if(i!==n)break}i?i.parentNode.insertBefore(t,i.nextSibling):(a=l.nodeType===9?l.head:l,a.insertBefore(t,a.firstChild))}function So(t,a){t.crossOrigin==null&&(t.crossOrigin=a.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=a.referrerPolicy),t.title==null&&(t.title=a.title)}function No(t,a){t.crossOrigin==null&&(t.crossOrigin=a.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=a.referrerPolicy),t.integrity==null&&(t.integrity=a.integrity)}var Bi=null;function Dr(t,a,l){if(Bi===null){var e=new Map,n=Bi=new Map;n.set(l,e)}else n=Bi,e=n.get(l),e||(e=new Map,n.set(l,e));if(e.has(t))return e;for(e.set(t,null),l=l.getElementsByTagName(t),n=0;n<l.length;n++){var i=l[n];if(!(i[Ln]||i[At]||t===\"link\"&&i.getAttribute(\"rel\")===\"stylesheet\")&&i.namespaceURI!==\"http://www.w3.org/2000/svg\"){var u=i.getAttribute(a)||\"\";u=t+u;var c=e.get(u);c?c.push(i):e.set(u,[i])}}return e}function Ur(t,a,l){t=t.ownerDocument||t,t.head.insertBefore(l,a===\"title\"?t.querySelector(\"head > title\"):null)}function Bb(t,a,l){if(l===1||a.itemProp!=null)return!1;switch(t){case\"meta\":case\"title\":return!0;case\"style\":if(typeof a.precedence!=\"string\"||typeof a.href!=\"string\"||a.href===\"\")break;return!0;case\"link\":if(typeof a.rel!=\"string\"||typeof a.href!=\"string\"||a.href===\"\"||a.onLoad||a.onError)break;return a.rel===\"stylesheet\"?(t=a.disabled,typeof a.precedence==\"string\"&&t==null):!0;case\"script\":if(a.async&&typeof a.async!=\"function\"&&typeof a.async!=\"symbol\"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src==\"string\")return!0}return!1}function vm(t){return!(t.type===\"stylesheet\"&&(t.state.loading&3)===0)}function qb(t,a,l,e){if(l.type===\"stylesheet\"&&(typeof e.media!=\"string\"||matchMedia(e.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var n=Be(e.href),i=a.querySelector($n(n));if(i){a=i._p,a!==null&&typeof a==\"object\"&&typeof a.then==\"function\"&&(t.count++,t=ru.bind(t),a.then(t,t)),l.state.loading|=4,l.instance=i,St(i);return}i=a.ownerDocument||a,e=gm(e),(n=da.get(n))&&So(e,n),i=i.createElement(\"link\"),St(i);var u=i;u._p=new Promise(function(c,f){u.onload=c,u.onerror=f}),_t(i,\"link\",e),l.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(l,a),(a=l.state.preload)&&(l.state.loading&3)===0&&(t.count++,l=ru.bind(t),a.addEventListener(\"load\",l),a.addEventListener(\"error\",l))}}var Hc=0;function Yb(t,a){return t.stylesheets&&t.count===0&&qi(t,t.stylesheets),0<t.count||0<t.imgCount?function(l){var e=setTimeout(function(){if(t.stylesheets&&qi(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+a);0<t.imgBytes&&Hc===0&&(Hc=62500*yb());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&qi(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>Hc?50:800)+a);return t.unsuspend=l,function(){t.unsuspend=null,clearTimeout(e),clearTimeout(n)}}:null}function ru(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)qi(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var du=null;function qi(t,a){t.stylesheets=null,t.unsuspend!==null&&(t.count++,du=new Map,a.forEach(jb,t),du=null,ru.call(t))}function jb(t,a){if(!(a.state.loading&4)){var l=du.get(t);if(l)var e=l.get(null);else{l=new Map,du.set(t,l);for(var n=t.querySelectorAll(\"link[data-precedence],style[data-precedence]\"),i=0;i<n.length;i++){var u=n[i];(u.nodeName===\"LINK\"||u.getAttribute(\"media\")!==\"not all\")&&(l.set(u.dataset.precedence,u),e=u)}e&&l.set(null,e)}n=a.instance,u=n.getAttribute(\"data-precedence\"),i=l.get(u)||e,i===e&&l.set(null,n),l.set(u,n),this.count++,e=ru.bind(this),n.addEventListener(\"load\",e),n.addEventListener(\"error\",e),i?i.parentNode.insertBefore(n,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),a.state.loading|=4}}var Bn={$$typeof:ka,Provider:null,Consumer:null,_currentValue:Hl,_currentValue2:Hl,_threadCount:0};function Gb(t,a,l,e,n,i,u,c,f){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ic(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ic(0),this.hiddenUpdates=ic(null),this.identifierPrefix=e,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.incompleteTransitions=new Map}function hm(t,a,l,e,n,i,u,c,f,s,b,h){return t=new Gb(t,a,l,u,f,s,b,h,c),a=1,i===!0&&(a|=24),i=Kt(3,null,null,a),t.current=i,i.stateNode=t,a=Kf(),a.refCount++,t.pooledCache=a,a.refCount++,i.memoizedState={element:e,isDehydrated:l,cache:a},$f(i),t}function ym(t){return t?(t=ve,t):ve}function xm(t,a,l,e,n,i){n=ym(n),e.context===null?e.context=n:e.pendingContext=n,e=rl(a),e.payload={element:l},i=i===void 0?null:i,i!==null&&(e.callback=i),l=dl(t,e,a),l!==null&&(Qt(l,t,a),vn(l,t,a))}function Hr(t,a){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var l=t.retryLane;t.retryLane=l!==0&&l<a?l:a}}function zo(t,a){Hr(t,a),(t=t.alternate)&&Hr(t,a)}function Sm(t){if(t.tag===13||t.tag===31){var a=Vl(t,67108864);a!==null&&Qt(a,t,67108864),zo(t,67108864)}}function Rr(t){if(t.tag===13||t.tag===31){var a=It();a=Hf(a);var l=Vl(t,a);l!==null&&Qt(l,t,a),zo(t,a)}}var mu=!0;function Qb(t,a,l,e){var n=C.T;C.T=null;var i=Q.p;try{Q.p=2,To(t,a,l,e)}finally{Q.p=i,C.T=n}}function Xb(t,a,l,e){var n=C.T;C.T=null;var i=Q.p;try{Q.p=8,To(t,a,l,e)}finally{Q.p=i,C.T=n}}function To(t,a,l,e){if(mu){var n=Of(e);if(n===null)Dc(t,a,e,pu,l),wr(t,e);else if(Zb(n,t,a,l,e))e.stopPropagation();else if(wr(t,e),a&4&&-1<Lb.indexOf(t)){for(;n!==null;){var i=je(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Cl(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var f=1<<31-Ft(u);c.entanglements[1]|=f,u&=~f}Aa(i),(G&6)===0&&(eu=Wt()+500,Wn(0,!1))}}break;case 31:case 13:c=Vl(i,2),c!==null&&Qt(c,i,2),Mu(),zo(i,2)}if(i=Of(e),i===null&&Dc(t,a,e,pu,l),i===n)break;n=i}n!==null&&e.stopPropagation()}else Dc(t,a,e,null,l)}}function Of(t){return t=Bf(t),Eo(t)}var pu=null;function Eo(t){if(pu=null,t=re(t),t!==null){var a=jn(t);if(a===null)t=null;else{var l=a.tag;if(l===13){if(t=Gr(a),t!==null)return t;t=null}else if(l===31){if(t=Qr(a),t!==null)return t;t=null}else if(l===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;t=null}else a!==t&&(t=null)}}return pu=t,null}function Nm(t){switch(t){case\"beforetoggle\":case\"cancel\":case\"click\":case\"close\":case\"contextmenu\":case\"copy\":case\"cut\":case\"auxclick\":case\"dblclick\":case\"dragend\":case\"dragstart\":case\"drop\":case\"focusin\":case\"focusout\":case\"input\":case\"invalid\":case\"keydown\":case\"keypress\":case\"keyup\":case\"mousedown\":case\"mouseup\":case\"paste\":case\"pause\":case\"play\":case\"pointercancel\":case\"pointerdown\":case\"pointerup\":case\"ratechange\":case\"reset\":case\"resize\":case\"seeked\":case\"submit\":case\"toggle\":case\"touchcancel\":case\"touchend\":case\"touchstart\":case\"volumechange\":case\"change\":case\"selectionchange\":case\"textInput\":case\"compositionstart\":case\"compositionend\":case\"compositionupdate\":case\"beforeblur\":case\"afterblur\":case\"beforeinput\":case\"blur\":case\"fullscreenchange\":case\"focus\":case\"hashchange\":case\"popstate\":case\"select\":case\"selectstart\":return 2;case\"drag\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"mousemove\":case\"mouseout\":case\"mouseover\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"scroll\":case\"touchmove\":case\"wheel\":case\"mouseenter\":case\"mouseleave\":case\"pointerenter\":case\"pointerleave\":return 8;case\"message\":switch(D1()){case Vr:return 2;case Kr:return 8;case Xi:case U1:return 32;case Jr:return 268435456;default:return 32}default:return 32}}var _f=!1,bl=null,gl=null,vl=null,qn=new Map,Yn=new Map,el=[],Lb=\"mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset\".split(\" \");function wr(t,a){switch(t){case\"focusin\":case\"focusout\":bl=null;break;case\"dragenter\":case\"dragleave\":gl=null;break;case\"mouseover\":case\"mouseout\":vl=null;break;case\"pointerover\":case\"pointerout\":qn.delete(a.pointerId);break;case\"gotpointercapture\":case\"lostpointercapture\":Yn.delete(a.pointerId)}}function un(t,a,l,e,n,i){return t===null||t.nativeEvent!==i?(t={blockedOn:a,domEventName:l,eventSystemFlags:e,nativeEvent:i,targetContainers:[n]},a!==null&&(a=je(a),a!==null&&Sm(a)),t):(t.eventSystemFlags|=e,a=t.targetContainers,n!==null&&a.indexOf(n)===-1&&a.push(n),t)}function Zb(t,a,l,e,n){switch(a){case\"focusin\":return bl=un(bl,t,a,l,e,n),!0;case\"dragenter\":return gl=un(gl,t,a,l,e,n),!0;case\"mouseover\":return vl=un(vl,t,a,l,e,n),!0;case\"pointerover\":var i=n.pointerId;return qn.set(i,un(qn.get(i)||null,t,a,l,e,n)),!0;case\"gotpointercapture\":return i=n.pointerId,Yn.set(i,un(Yn.get(i)||null,t,a,l,e,n)),!0}return!1}function zm(t){var a=re(t.target);if(a!==null){var l=jn(a);if(l!==null){if(a=l.tag,a===13){if(a=Gr(l),a!==null){t.blockedOn=a,hs(t.priority,function(){Rr(l)});return}}else if(a===31){if(a=Qr(l),a!==null){t.blockedOn=a,hs(t.priority,function(){Rr(l)});return}}else if(a===3&&l.stateNode.current.memoizedState.isDehydrated){t.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Yi(t){if(t.blockedOn!==null)return!1;for(var a=t.targetContainers;0<a.length;){var l=Of(t.nativeEvent);if(l===null){l=t.nativeEvent;var e=new l.constructor(l.type,l);Vc=e,l.target.dispatchEvent(e),Vc=null}else return a=je(l),a!==null&&Sm(a),t.blockedOn=l,!1;a.shift()}return!0}function kr(t,a,l){Yi(t)&&l.delete(a)}function Vb(){_f=!1,bl!==null&&Yi(bl)&&(bl=null),gl!==null&&Yi(gl)&&(gl=null),vl!==null&&Yi(vl)&&(vl=null),qn.forEach(kr),Yn.forEach(kr)}function zi(t,a){t.blockedOn===a&&(t.blockedOn=null,_f||(_f=!0,ht.unstable_scheduleCallback(ht.unstable_NormalPriority,Vb)))}var Ti=null;function Br(t){Ti!==t&&(Ti=t,ht.unstable_scheduleCallback(ht.unstable_NormalPriority,function(){Ti===t&&(Ti=null);for(var a=0;a<t.length;a+=3){var l=t[a],e=t[a+1],n=t[a+2];if(typeof e!=\"function\"){if(Eo(e||l)===null)continue;break}var i=je(l);i!==null&&(t.splice(a,3),a-=3,of(i,{pending:!0,data:n,method:l.method,action:e},e,n))}}))}function qe(t){function a(f){return zi(f,t)}bl!==null&&zi(bl,t),gl!==null&&zi(gl,t),vl!==null&&zi(vl,t),qn.forEach(a),Yn.forEach(a);for(var l=0;l<el.length;l++){var e=el[l];e.blockedOn===t&&(e.blockedOn=null)}for(;0<el.length&&(l=el[0],l.blockedOn===null);)zm(l),l.blockedOn===null&&el.shift();if(l=(t.ownerDocument||t).$$reactFormReplay,l!=null)for(e=0;e<l.length;e+=3){var n=l[e],i=l[e+1],u=n[Xt]||null;if(typeof i==\"function\")u||Br(l);else if(u){var c=null;if(i&&i.hasAttribute(\"formAction\")){if(n=i,u=i[Xt]||null)c=u.formAction;else if(Eo(n)!==null)continue}else c=u.action;typeof c==\"function\"?l[e+1]=c:(l.splice(e,3),e-=3),Br(l)}}}function Tm(){function t(i){i.canIntercept&&i.info===\"react-transition\"&&i.intercept({handler:function(){return new Promise(function(u){return n=u})},focusReset:\"manual\",scroll:\"manual\"})}function a(){n!==null&&(n(),n=null),e||setTimeout(l,20)}function l(){if(!e&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:\"react-transition\",history:\"replace\"})}}if(typeof navigation==\"object\"){var e=!1,n=null;return navigation.addEventListener(\"navigate\",t),navigation.addEventListener(\"navigatesuccess\",a),navigation.addEventListener(\"navigateerror\",a),setTimeout(l,100),function(){e=!0,navigation.removeEventListener(\"navigate\",t),navigation.removeEventListener(\"navigatesuccess\",a),navigation.removeEventListener(\"navigateerror\",a),n!==null&&(n(),n=null)}}}function Ao(t){this._internalRoot=t}Cu.prototype.render=Ao.prototype.render=function(t){var a=this._internalRoot;if(a===null)throw Error(x(409));var l=a.current,e=It();xm(l,e,t,a,null,null)};Cu.prototype.unmount=Ao.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var a=t.containerInfo;xm(t.current,2,null,t,null,null),Mu(),a[Ye]=null}};function Cu(t){this._internalRoot=t}Cu.prototype.unstable_scheduleHydration=function(t){if(t){var a=Pr();t={blockedOn:null,target:t,priority:a};for(var l=0;l<el.length&&a!==0&&a<el[l].priority;l++);el.splice(l,0,t),l===0&&zm(t)}};var qr=Yr.version;if(qr!==\"19.2.8\")throw Error(x(527,qr,\"19.2.8\"));Q.findDOMNode=function(t){var a=t._reactInternals;if(a===void 0)throw typeof t.render==\"function\"?Error(x(188)):(t=Object.keys(t).join(\",\"),Error(x(268,t)));return t=T1(a),t=t!==null?Xr(t):null,t=t===null?null:t.stateNode,t};var Kb={bundleType:0,version:\"19.2.8\",rendererPackageName:\"react-dom\",currentDispatcherRef:C,reconcilerVersion:\"19.2.8\"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<\"u\"&&(cn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!cn.isDisabled&&cn.supportsFiber))try{Gn=cn.inject(Kb),$t=cn}catch{}var cn;Du.createRoot=function(t,a){if(!jr(t))throw Error(x(299));var l=!1,e=\"\",n=b0,i=g0,u=v0;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(e=a.identifierPrefix),a.onUncaughtError!==void 0&&(n=a.onUncaughtError),a.onCaughtError!==void 0&&(i=a.onCaughtError),a.onRecoverableError!==void 0&&(u=a.onRecoverableError)),a=hm(t,1,!1,null,null,l,e,null,n,i,u,Tm),t[Ye]=a.current,xo(t),new Ao(a)};Du.hydrateRoot=function(t,a,l){if(!jr(t))throw Error(x(299));var e=!1,n=\"\",i=b0,u=g0,c=v0,f=null;return l!=null&&(l.unstable_strictMode===!0&&(e=!0),l.identifierPrefix!==void 0&&(n=l.identifierPrefix),l.onUncaughtError!==void 0&&(i=l.onUncaughtError),l.onCaughtError!==void 0&&(u=l.onCaughtError),l.onRecoverableError!==void 0&&(c=l.onRecoverableError),l.formState!==void 0&&(f=l.formState)),a=hm(t,1,!0,a,l??null,e,n,f,i,u,c,Tm),a.context=ym(null),l=a.current,e=It(),e=Hf(e),n=rl(e),n.callback=null,dl(l,n,e),l=e,a.current.lanes=l,Xn(a,l),Aa(a),t[Ye]=a.current,xo(t),new Cu(a)};Du.version=\"19.2.8\"});var Om=ya((jg,Mm)=>{\"use strict\";function Am(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Am)}catch(t){console.error(t)}}Am(),Mm.exports=Em()});var Um=ya(Hu=>{\"use strict\";var Jb=Symbol.for(\"react.transitional.element\"),Wb=Symbol.for(\"react.fragment\");function Dm(t,a,l){var e=null;if(l!==void 0&&(e=\"\"+l),a.key!==void 0&&(e=\"\"+a.key),\"key\"in a){l={};for(var n in a)n!==\"key\"&&(l[n]=a[n])}else l=a;return a=l.ref,{$$typeof:Jb,type:t,key:e,ref:a!==void 0?a:null,props:l}}Hu.Fragment=Wb;Hu.jsx=Dm;Hu.jsxs=Dm});var wt=ya((Kg,Hm)=>{\"use strict\";Hm.exports=Um()});var Lm=gt(Om(),1);var qu=gt(Ml(),1);var Jl={get(t){try{return localStorage.getItem(t)}catch{return null}},set(t,a){try{localStorage.setItem(t,a)}catch{}}},In=()=>{let t=Jl.get(\"gp.id\");t||(t=crypto.randomUUID(),Jl.set(\"gp.id\",t));let a=Jl.get(\"gp.secret\");return a||(a=crypto.randomUUID()+crypto.randomUUID(),Jl.set(\"gp.secret\",a)),{id:t,secret:a,name:Jl.get(\"gp.name\")||\"\"}},_m=t=>Jl.set(\"gp.id\",t),Pn=t=>Jl.set(\"gp.name\",t);function Uu(t,a,l){let e=location.protocol===\"https:\"?\"wss\":\"ws\",n=new WebSocket(`${e}://${location.host}/ws`),i=new Promise(u=>{n.onopen=()=>n.send(JSON.stringify({t:\"hello\",id:t.id,name:t.name,secret:t.secret})),n.onmessage=c=>{let f=JSON.parse(c.data);f.t===\"hello-ok\"?u(f):a(f)}});return n.onclose=()=>l&&l(),{ready:i,send:u=>n.readyState===1&&n.send(JSON.stringify(u)),close:()=>n.close()}}var Cm=()=>{for(let t of[\"gp.id\",\"gp.secret\",\"gp.name\"])try{localStorage.removeItem(t)}catch{}};async function mt(t,a,l){let e=await fetch(t,{method:l?\"POST\":\"GET\",headers:{\"content-type\":\"application/json\",\"x-id\":a.id,\"x-secret\":a.secret,\"x-name\":encodeURIComponent(a.name||\"\")},body:l?JSON.stringify(l):void 0});if(!e.ok)throw new Error(String(e.status));return e.json()}var kt=gt(Ml(),1);var w=gt(wt(),1),$b=[\"https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js\",\"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js\"],Fb=t=>new Promise((a,l)=>{if(document.querySelector(`script[src=\"${t}\"]`))return a();let e=document.createElement(\"script\");e.src=t,e.onload=a,e.onerror=()=>l(new Error(\"sdk\")),document.head.appendChild(e)}),Ib={\"auth/popup-closed-by-user\":\"\\u0623\\u063A\\u0644\\u0642\\u062A \\u0646\\u0627\\u0641\\u0630\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0642\\u0628\\u0644 \\u0627\\u0644\\u0625\\u0643\\u0645\\u0627\\u0644.\",\"auth/invalid-phone-number\":\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D. \\u0627\\u0643\\u062A\\u0628\\u0647 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\\u060C \\u0645\\u062B\\u0644 +9665xxxxxxxx.\",\"auth/invalid-verification-code\":\"\\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D.\",\"auth/code-expired\":\"\\u0627\\u0646\\u062A\\u0647\\u062A \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0627\\u0644\\u0631\\u0645\\u0632. \\u0627\\u0637\\u0644\\u0628 \\u0631\\u0645\\u0632\\u064B\\u0627 \\u062C\\u062F\\u064A\\u062F\\u064B\\u0627.\",\"auth/too-many-requests\":\"\\u0645\\u062D\\u0627\\u0648\\u0644\\u0627\\u062A \\u0643\\u062B\\u064A\\u0631\\u0629. \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627 \\u062B\\u0645 \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\",\"auth/account-exists-with-different-credential\":\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628 \\u0645\\u0633\\u062C\\u0644 \\u0628\\u0637\\u0631\\u064A\\u0642\\u0629 \\u062F\\u062E\\u0648\\u0644 \\u0623\\u062E\\u0631\\u0649. \\u0627\\u0633\\u062A\\u062E\\u062F\\u0645 \\u0627\\u0644\\u0637\\u0631\\u064A\\u0642\\u0629 \\u0627\\u0644\\u0623\\u0648\\u0644\\u0649.\"};function Mo({onDone:t}){let[a,l]=(0,kt.useState)(void 0),[e,n]=(0,kt.useState)(null),[i,u]=(0,kt.useState)(\"pick\"),[c,f]=(0,kt.useState)(\"+966\"),[s,b]=(0,kt.useState)(\"\"),[h,p]=(0,kt.useState)(\"\"),[v,N]=(0,kt.useState)(\"\"),[S,M]=(0,kt.useState)(!1),g=(0,kt.useRef)(null),r=(0,kt.useRef)(null),m=(0,kt.useRef)(null);(0,kt.useEffect)(()=>{fetch(\"/api/config\").then(E=>E.json()).then(async E=>{if(l(E.firebase),!!E.firebase)try{for(let pt of $b)await Fb(pt);let _=window.firebase;_.apps.length||_.initializeApp(E.firebase),_.auth().languageCode=\"ar\",n(_)}catch{N(\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u062D\\u0645\\u064A\\u0644 \\u062E\\u062F\\u0645\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644 \\u0648\\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}}).catch(()=>l(null))},[]);let y=async(E,_)=>{let pt=In(),Tt=await fetch(\"/api/login\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify({idToken:E,secret:pt.secret,name:_})});if(!Tt.ok)throw new Error(\"login\");let Bt=await Tt.json();if(Bt.needName){r.current=E,u(\"name\");return}_m(Bt.id),Pn(Bt.name),t({...pt,id:Bt.id,name:Bt.name})},z=async E=>{N(\"\"),M(!0);try{await E()}catch(_){N(Ib[_.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}finally{M(!1)}},O=E=>z(async()=>{let _=await e.auth().signInWithPopup(E());await y(await _.user.getIdToken())}),A=()=>z(async()=>{m.current||=new e.auth.RecaptchaVerifier(\"recaptcha\",{size:\"invisible\"}),g.current=await e.auth().signInWithPhoneNumber(c.trim(),m.current),u(\"code\")}),D=()=>z(async()=>{let E=await g.current.confirm(s.trim());await y(await E.user.getIdToken())});return a===void 0?(0,w.jsx)(\"main\",{className:\"app\",children:(0,w.jsx)(\"div\",{className:\"skeleton\"})}):a===null?(0,w.jsxs)(\"main\",{className:\"app\",children:[(0,w.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,w.jsxs)(\"form\",{className:\"card\",style:{display:\"grid\",gap:12},onSubmit:E=>{E.preventDefault();let _=h.trim();_&&(Pn(_),t({...In(),name:_}))},children:[(0,w.jsx)(\"p\",{className:\"muted\",children:\"\\u0648\\u0636\\u0639 \\u0627\\u0644\\u062A\\u0637\\u0648\\u064A\\u0631: \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0627\\u0644\\u062D\\u0642\\u064A\\u0642\\u064A \\u063A\\u064A\\u0631 \\u0645\\u0641\\u0639\\u0651\\u0644 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062E\\u0627\\u062F\\u0645.\"}),(0,w.jsx)(\"label\",{htmlFor:\"n\",children:\"\\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643\"}),(0,w.jsx)(\"input\",{id:\"n\",value:h,maxLength:20,onChange:E=>p(E.target.value),autoFocus:!0}),(0,w.jsx)(\"button\",{className:\"btn primary\",disabled:!h.trim(),children:\"\\u0627\\u0628\\u062F\\u0623\"})]})]}):(0,w.jsxs)(\"main\",{className:\"app\",children:[(0,w.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,w.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12},children:[i===\"pick\"&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(\"h2\",{children:\"\\u0633\\u062C\\u0651\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644\"}),(0,w.jsx)(\"button\",{className:\"btn\",disabled:!e||S,onClick:()=>O(()=>new e.auth.GoogleAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0642\\u0648\\u0642\\u0644\"}),(0,w.jsx)(\"button\",{className:\"btn\",disabled:!e||S,onClick:()=>O(()=>new e.auth.OAuthProvider(\"apple.com\")),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0623\\u0628\\u0644\"}),(0,w.jsx)(\"button\",{className:\"btn\",disabled:!e||S,onClick:()=>O(()=>new e.auth.FacebookAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0641\\u064A\\u0633\\u0628\\u0648\\u0643\"}),(0,w.jsx)(\"button\",{className:\"btn primary\",disabled:!e||S,onClick:()=>u(\"phone\"),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644\"})]}),i===\"phone\"&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(\"label\",{htmlFor:\"ph\",children:\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\"}),(0,w.jsx)(\"input\",{id:\"ph\",type:\"tel\",inputMode:\"tel\",dir:\"ltr\",value:c,onChange:E=>f(E.target.value),autoFocus:!0}),(0,w.jsx)(\"button\",{className:\"btn primary\",disabled:S||c.trim().length<8,onClick:A,children:\"\\u0623\\u0631\\u0633\\u0644 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642\"}),(0,w.jsx)(\"button\",{className:\"btn\",onClick:()=>u(\"pick\"),children:\"\\u0631\\u062C\\u0648\\u0639\"})]}),i===\"code\"&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(\"label\",{htmlFor:\"cd\",children:[\"\\u0623\\u062F\\u062E\\u0644 \\u0627\\u0644\\u0631\\u0645\\u0632 \\u0627\\u0644\\u0645\\u0631\\u0633\\u0644 \\u0625\\u0644\\u0649 \",c]}),(0,w.jsx)(\"input\",{id:\"cd\",inputMode:\"numeric\",autoComplete:\"one-time-code\",dir:\"ltr\",maxLength:6,value:s,onChange:E=>b(E.target.value),autoFocus:!0}),(0,w.jsx)(\"button\",{className:\"btn primary\",disabled:S||s.trim().length<6,onClick:D,children:\"\\u062A\\u0623\\u0643\\u064A\\u062F\"}),(0,w.jsx)(\"button\",{className:\"btn\",onClick:()=>{u(\"phone\"),b(\"\")},children:\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0631\\u0642\\u0645\"})]}),i===\"name\"&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(\"label\",{htmlFor:\"nm\",children:\"\\u0645\\u0631\\u062D\\u0628\\u064B\\u0627 \\u0628\\u0643. \\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643 \\u0641\\u064A \\u0627\\u0644\\u062A\\u0637\\u0628\\u064A\\u0642\"}),(0,w.jsx)(\"input\",{id:\"nm\",value:h,maxLength:20,onChange:E=>p(E.target.value),autoFocus:!0}),(0,w.jsx)(\"button\",{className:\"btn primary\",disabled:S||!h.trim(),onClick:()=>z(()=>y(r.current,h.trim())),children:\"\\u0627\\u0628\\u062F\\u0623\"})]}),v&&(0,w.jsx)(\"p\",{role:\"alert\",style:{color:\"var(--color-danger)\",margin:0},children:v}),(0,w.jsx)(\"div\",{id:\"recaptcha\"})]})]})}var F=gt(Ml(),1);var Ke=[{id:\"rose\",n:\"\\u0648\\u0631\\u062F\\u0629\",e:\"\\u{1F339}\",p:5,tier:1},{id:\"heart\",n:\"\\u0642\\u0644\\u0628\",e:\"\\u{1F496}\",p:10,tier:1},{id:\"coffee\",n:\"\\u0642\\u0647\\u0648\\u0629\",e:\"\\u2615\",p:20,tier:1},{id:\"star\",n:\"\\u0646\\u062C\\u0645\\u0629\",e:\"\\u2B50\",p:30,tier:1},{id:\"letter\",n:\"\\u0631\\u0633\\u0627\\u0644\\u0629 \\u0648\\u0631\\u062F\",e:\"\\u{1F48C}\",p:50,tier:1},{id:\"bouquet\",n:\"\\u0628\\u0627\\u0642\\u0629\",e:\"\\u{1F490}\",p:150,tier:2},{id:\"butterfly\",n:\"\\u0641\\u0631\\u0627\\u0634\\u0629\",e:\"\\u{1F98B}\",p:300,tier:2},{id:\"ship\",n:\"\\u0633\\u0641\\u064A\\u0646\\u0629\",e:\"\\u{1F6A2}\",p:600,tier:2},{id:\"jet\",n:\"\\u0637\\u0627\\u0626\\u0631\\u0629\",e:\"\\u2708\\uFE0F\",p:900,tier:2},{id:\"tower\",n:\"\\u0628\\u0631\\u062C \\u0627\\u0644\\u0636\\u064A\\u0627\\u0621\",e:\"\\u{1F5FC}\",p:1e3,tier:3},{id:\"lion\",n:\"\\u0623\\u0633\\u062F\",e:\"\\u{1F981}\",p:3e3,tier:3},{id:\"falcon\",n:\"\\u0635\\u0642\\u0631 \\u0627\\u0644\\u0635\\u062D\\u0631\\u0627\\u0621\",e:\"\\u{1F985}\",p:6e3,tier:3}],Wl=[{n:\"\\u0641\\u0627\\u0631\\u0633\",at:1e3,c:\"#cfd6e6\"},{n:\"\\u0646\\u0642\\u064A\\u0628\",at:5e3,c:\"#d08a4a\"},{n:\"\\u0642\\u0627\\u0626\\u062F\",at:2e4,c:\"#36e0a0\"},{n:\"\\u0623\\u0645\\u064A\\u0631\",at:1e5,c:\"#5b8cff\"},{n:\"\\u0633\\u0644\\u0637\\u0627\\u0646\",at:5e5,c:\"#ffc145\"},{n:\"\\u0645\\u0644\\u0643\",at:2e6,c:\"#ff7ad9\"}];var wm=[[1e7,4],[3e6,5],[1e6,6],[3e5,7],[1,8]];var Ru=[100,480,1015,3858,8502,14213,3e5,1e6,3e6,1e7];var Rm=(t,a)=>`url(\"data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300' preserveAspectRatio='${a}'>${t}</svg>`)}\")`,Ve=(t,a,l,e=\"\")=>`${Rm(`<path d='M0 300V190Q60 130 120 175T250 150T400 185V300Z' fill='${a}'/><path d='M0 300V235Q90 190 190 228T400 215V300Z' fill='${l}'/>`,\"none\")} bottom/100% 38% no-repeat, ${Rm(e,\"xMidYMin meet\")} 50% 0/100% 34% no-repeat, ${t}`,wu=[Ve(\"linear-gradient(180deg,#0c0a3a,#2b2a8c 55%,#6a4fb0)\",\"#1b1a5c\",\"#0d0c33\",\"<circle cx='310' cy='60' r='26' fill='#fff6c8'/><circle cx='60' cy='40' r='2' fill='#fff'/><circle cx='150' cy='70' r='1.6' fill='#fff'/><circle cx='230' cy='30' r='2' fill='#fff'/>\"),Ve(\"linear-gradient(180deg,#0f3a34,#2f8a5c 55%,#a8d08a)\",\"#1f6b45\",\"#0f3d2a\",\"<rect x='70' y='150' width='10' height='60' fill='#4a2f1a'/><circle cx='75' cy='140' r='38' fill='#1f7a3f'/><circle cx='300' cy='70' r='20' fill='#ffe9a8' opacity='.8'/>\"),Ve(\"linear-gradient(180deg,#3a0f3c,#c2467a 50%,#ffb36b)\",\"#5a1f4f\",\"#2a0c2c\",\"<circle cx='200' cy='120' r='46' fill='#ffd9a0' opacity='.85'/><g fill='#2a0c2c'><rect x='40' y='150' width='24' height='80'/><rect x='70' y='130' width='20' height='100'/><rect x='300' y='140' width='28' height='90'/><rect x='334' y='120' width='22' height='110'/></g>\"),Ve(\"linear-gradient(180deg,#062447,#1565b0 55%,#79c7f0)\",\"#0f4f8c\",\"#07284f\",\"<circle cx='320' cy='55' r='22' fill='#fff' opacity='.8'/><path d='M0 250Q50 238 100 250T200 250T300 250T400 250V300H0Z' fill='#4aa3df' opacity='.5'/>\"),Ve(\"linear-gradient(180deg,#4a2a0a,#d98a2b 55%,#ffd98a)\",\"#b86a1c\",\"#6e3a0c\",\"<circle cx='90' cy='70' r='30' fill='#fff2c0'/>\"),Ve(\"linear-gradient(180deg,#05050d,#1b1b3a 60%,#3a3a66)\",\"#23234a\",\"#0d0d22\",\"<g fill='#fff'><circle cx='40' cy='40' r='2'/><circle cx='120' cy='90' r='1.5'/><circle cx='200' cy='30' r='2'/><circle cx='280' cy='80' r='1.8'/><circle cx='350' cy='40' r='2'/><circle cx='80' cy='140' r='1.4'/></g>\")];var X=gt(wt(),1),ku=t=>t>=0?Wl[t].n:\"\\u0639\\u0636\\u0648\",ma=t=>t&&t.av?`/api/avatar/${t.id}?v=${t.av}`:null,Pb=[[\"#e8edf7\",\"#8b96b0\",\"#ffffff\"],[\"#f0b27a\",\"#8a4b1c\",\"#ffe1c2\"],[\"#5df0b4\",\"#0a7a52\",\"#d6fff0\"],[\"#7aa2ff\",\"#1c3fb0\",\"#e0eaff\"],[\"#ffd54a\",\"#a86a00\",\"#fff6c8\"],[\"#ff8be6\",\"#7b3dff\",\"#fff0fb\"]];function tg({rk:t,s:a}){if(t<0)return null;let[l,e,n]=Pb[t],i=`g${t}`,u=a*1,c=t>=1?[[50,2],[98,50],[50,98],[2,50]].slice(0,t>=2?4:2):[];return(0,X.jsxs)(\"svg\",{className:\"frsvg\",viewBox:\"-30 -30 160 160\",width:a*1.6,height:a*1.6,\"aria-hidden\":\"true\",children:[(0,X.jsx)(\"defs\",{children:(0,X.jsxs)(\"linearGradient\",{id:i,x1:\"0\",y1:\"0\",x2:\"1\",y2:\"1\",children:[(0,X.jsx)(\"stop\",{offset:\"0\",stopColor:n}),(0,X.jsx)(\"stop\",{offset:\".45\",stopColor:l}),(0,X.jsx)(\"stop\",{offset:\"1\",stopColor:e})]})}),t>=3&&[0,1].map(f=>(0,X.jsxs)(\"g\",{transform:f?\"translate(100 0) scale(-1 1)\":\"\",children:[(0,X.jsx)(\"path\",{d:\"M-2 44 C-26 18 -34 38 -22 60 C-30 58 -30 74 -14 76 C-18 84 -6 88 4 78 Z\",fill:`url(#${i})`,stroke:e,strokeWidth:\"1.2\"}),(0,X.jsx)(\"path\",{d:\"M-6 50 C-18 44 -24 52 -18 62\",fill:\"none\",stroke:n,strokeWidth:\"1.4\",opacity:\".8\"})]},f)),(0,X.jsx)(\"circle\",{cx:\"50\",cy:\"50\",r:\"47\",fill:\"none\",stroke:`url(#${i})`,strokeWidth:t>=4?7:5}),(0,X.jsx)(\"circle\",{cx:\"50\",cy:\"50\",r:\"43.5\",fill:\"none\",stroke:e,strokeWidth:\"1\",opacity:\".55\"}),t>=2&&(0,X.jsx)(\"circle\",{cx:\"50\",cy:\"50\",r:\"50.5\",fill:\"none\",stroke:n,strokeWidth:\".8\",strokeDasharray:\"2 5\",opacity:\".9\"}),c.map(([f,s],b)=>(0,X.jsxs)(\"g\",{children:[(0,X.jsx)(\"circle\",{cx:f,cy:s,r:\"5.2\",fill:e}),(0,X.jsx)(\"circle\",{cx:f,cy:s,r:\"3.6\",fill:n}),(0,X.jsx)(\"circle\",{cx:f-1,cy:s-1,r:\"1.2\",fill:\"#fff\"})]},b)),t>=4&&(0,X.jsxs)(\"g\",{transform:\"translate(50 -4)\",children:[(0,X.jsx)(\"path\",{d:\"M-17 6 L-19 -12 L-9 -4 L0 -16 L9 -4 L19 -12 L17 6 Z\",fill:`url(#${i})`,stroke:e,strokeWidth:\"1.3\",strokeLinejoin:\"round\"}),(0,X.jsx)(\"circle\",{cx:\"0\",cy:\"-16\",r:\"2.6\",fill:n}),(0,X.jsx)(\"circle\",{cx:\"-19\",cy:\"-12\",r:\"2.2\",fill:n}),(0,X.jsx)(\"circle\",{cx:\"19\",cy:\"-12\",r:\"2.2\",fill:n})]}),t>=5&&(0,X.jsxs)(\"g\",{className:\"spk\",fill:\"#fff\",children:[(0,X.jsx)(\"path\",{d:\"M8 20 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2z\"}),(0,X.jsx)(\"path\",{d:\"M92 74 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6-4 -4-1.6 4-1.6z\"})]})]})}function pa({name:t,rk:a=-1,size:l=52,speaking:e,src:n,children:i}){return(0,X.jsxs)(\"span\",{className:`frame f${a} ${e?\"sp\":\"\"}`,style:{width:l+8,height:l+8},children:[(0,X.jsx)(\"span\",{className:\"avatar\",style:{width:l,height:l,fontSize:l*.36,overflow:\"hidden\"},children:n?(0,X.jsx)(\"img\",{src:n,alt:t||\"\",style:{width:\"100%\",height:\"100%\",borderRadius:\"50%\",objectFit:\"cover\"}}):i??(t||\"\\u061F\")[0]}),(0,X.jsx)(tg,{rk:a,s:l+8})]})}var $l=({n:t})=>(0,X.jsxs)(\"span\",{className:\"lvb\",children:[\"LV.\",t]});var o=gt(wt(),1),ag=[[\"rooms\",\"\\u0627\\u0644\\u063A\\u0631\\u0641\",\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3\"],[\"games\",\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\",\"M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z\"],[\"msgs\",\"\\u0627\\u0644\\u0631\\u0633\\u0627\\u0626\\u0644\",\"M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z\"],[\"me\",\"\\u0645\\u0639\\u0644\\u0648\\u0645\\u0627\\u062A\\u064A\",\"M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z\"]],lg=({d:t})=>(0,o.jsx)(\"svg\",{width:\"24\",height:\"24\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",strokeLinejoin:\"round\",\"aria-hidden\":\"true\",children:(0,o.jsx)(\"path\",{d:t})}),km=()=>{try{return JSON.parse(localStorage.getItem(\"gp.recent\")||\"[]\")}catch{return[]}},eg=(t,a)=>{try{let l=km().filter(e=>e.id!==t);l.unshift({id:t,name:a,ts:Date.now()}),localStorage.setItem(\"gp.recent\",JSON.stringify(l.slice(0,20)))}catch{}};function ng(t){let[a,l]=(0,F.useState)(null);return(0,F.useEffect)(()=>{if(!t)return;let e=!0,n=()=>fetch(\"/api/rooms\").then(u=>u.json()).then(u=>e&&l(u)).catch(()=>e&&l([]));n();let i=setInterval(n,4e3);return()=>{e=!1,clearInterval(i)}},[t]),a}async function Bm(t,a){return new Promise(async l=>{let e=Uu(t,n=>{n.t===\"created\"&&(e.close(),l(n.id))});await e.ready,e.send({t:\"create\",name:String(a||\"\").trim()})})}function qm({user:t,setUser:a,onOpen:l,say:e,toast:n}){let[i,u]=(0,F.useState)(\"rooms\"),[c,f]=(0,F.useState)(null),[s,b]=(0,F.useState)(null),h=ng(i===\"rooms\"||i===\"games\"||c===\"events\"),p=()=>mt(\"/api/me\",t).then(b).catch(()=>b({id:t.id,name:t.name,admin:!1}));(0,F.useEffect)(()=>{p()},[t.id,i,c]);let v=g=>{u(g),f(null)},N=g=>{let r=(h||[]).find(m=>m.id===g);r&&eg(r.id,r.name),l(g)},S={user:t,rooms:h,onOpen:N,say:e,open:f},M=()=>f(null);return(0,o.jsxs)(\"div\",{className:\"lobby\",children:[c===\"wallet\"?(0,o.jsx)(pg,{...S,me:s,reload:p,back:M}):c===\"wajaha\"?(0,o.jsx)(mg,{...S,me:s,reload:p,back:M}):c===\"edit\"?(0,o.jsx)(rg,{...S,me:s,setUser:a,reload:p,back:M}):c===\"myid\"?(0,o.jsx)(Fl,{back:M,title:\"\\u0645\\u0639\\u0631\\u0651\\u0641\\u064A \\u0627\\u0644\\u0645\\u0645\\u064A\\u0632\",children:(0,o.jsx)(bg,{...S,me:s,reload:p})}):c===\"families\"?(0,o.jsx)(Fl,{back:M,title:\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\",children:(0,o.jsx)(gg,{...S,me:s,reload:p})}):c===\"events\"?(0,o.jsx)(Fl,{back:M,title:\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\",children:(0,o.jsx)(vg,{rooms:h,onOpen:N})}):c===\"ranks\"?(0,o.jsx)(Fl,{back:M,title:\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\",children:(0,o.jsx)(fg,{})}):c===\"settings\"?(0,o.jsx)(Fl,{back:M,title:\"\\u0627\\u0644\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A\",children:(0,o.jsx)(hg,{...S,me:s,setUser:a})}):c===\"admin\"?(0,o.jsx)(Fl,{back:M,title:\"\\u0644\\u0648\\u062D\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646\",children:(0,o.jsx)(yg,{...S})}):i===\"rooms\"?(0,o.jsx)(ug,{...S,me:s}):i===\"games\"?(0,o.jsx)(cg,{...S,me:s}):i===\"msgs\"?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"div\",{className:\"lhead\",children:(0,o.jsx)(\"h1\",{children:\"\\u0627\\u0644\\u0631\\u0633\\u0627\\u0626\\u0644\"})}),(0,o.jsx)(\"div\",{className:\"lbody\",children:(0,o.jsx)(\"p\",{className:\"card muted\",style:{textAlign:\"center\",padding:28},children:\"\\u0644\\u0627 \\u0631\\u0633\\u0627\\u0626\\u0644 \\u0628\\u0639\\u062F. \\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0645\\u062D\\u0627\\u062F\\u062B\\u0627\\u062A\\u0643 \\u0627\\u0644\\u062E\\u0627\\u0635\\u0629 \\u0648\\u0637\\u0644\\u0628\\u0627\\u062A \\u0627\\u0644\\u0635\\u062F\\u0627\\u0642\\u0629 \\u0639\\u0646\\u062F \\u062A\\u0641\\u0639\\u064A\\u0644\\u0647\\u0627.\"})})]}):(0,o.jsx)(sg,{...S,me:s}),n&&(0,o.jsx)(\"div\",{className:\"toast\",role:\"alert\",style:{zIndex:50},children:n}),(0,o.jsx)(\"nav\",{className:\"tabbar\",\"aria-label\":\"\\u0627\\u0644\\u062A\\u0646\\u0642\\u0644\",children:ag.map(([g,r,m])=>(0,o.jsxs)(\"button\",{className:`tab ${i===g&&!c?\"on\":\"\"}`,\"aria-current\":i===g&&!c?\"page\":void 0,onClick:()=>v(g),children:[(0,o.jsx)(lg,{d:m}),(0,o.jsx)(\"span\",{children:r})]},g))})]})}function Fl({back:t,title:a,children:l}){return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"div\",{className:\"lhead\",children:(0,o.jsxs)(\"div\",{className:\"row\",children:[(0,o.jsx)(\"button\",{className:\"btn\",onClick:t,style:{background:\"rgba(255,255,255,.18)\",color:\"#fff\"},children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,o.jsx)(\"h1\",{className:\"grow\",children:a})]})}),(0,o.jsx)(\"div\",{className:\"lbody\",children:l})]})}var Ym=({me:t,open:a})=>(0,o.jsxs)(\"button\",{className:\"wchip\",onClick:()=>a(\"wallet\"),children:[\"\\u{1F48E} \",(t?.pearls??0).toLocaleString(\"en\"),\" \",(0,o.jsx)(\"span\",{style:{background:\"#ffd54a\",color:\"#4a2a00\",borderRadius:99,padding:\"0 7px\"},children:\"+\"})]});function ti({r:t,onOpen:a,mine:l}){return(0,o.jsxs)(\"button\",{className:`rrow ${l?\"mine\":\"\"}`,onClick:()=>a(t.id),children:[(0,o.jsx)(\"div\",{className:\"ico\",\"aria-hidden\":\"true\",children:t.name.slice(0,1)}),(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:t.name}),t.party?(0,o.jsx)(\"span\",{className:\"pill\",style:{marginInlineStart:6},children:\"\\u062D\\u0641\\u0644\\u0629\"}):null,l?(0,o.jsx)(\"span\",{className:\"pill mod\",style:{marginInlineStart:6},children:\"\\u063A\\u0631\\u0641\\u062A\\u064A\"}):null,(0,o.jsxs)(\"div\",{className:\"muted\",children:[t.owner,\" \\xB7 \",t.count,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",t.playing?\" \\xB7 \\u0644\\u0639\\u0628\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629\":\"\"]})]}),(0,o.jsx)(\"span\",{className:\"pill\",children:t.playing?\"\\u064A\\u0644\\u0639\\u0628\\u0648\\u0646\":\"\\u0627\\u062F\\u062E\\u0644\"})]})}var ig=t=>{let a=Math.round((Date.now()-t)/6e4);return a<60?`\\u0645\\u0646\\u0630 ${Math.max(1,a)} \\u062F`:a<1440?`\\u0645\\u0646\\u0630 ${Math.round(a/60)} \\u0633`:`\\u0645\\u0646\\u0630 ${Math.round(a/1440)} \\u064A\\u0648\\u0645`};function ug({user:t,me:a,rooms:l,onOpen:e,open:n}){let[i,u]=(0,F.useState)(\"mine\"),[c,f]=(0,F.useState)(\"\"),[s,b]=(0,F.useState)(!1),h=(l||[]).find(m=>m.ownerId===t.id),p=(l||[]).filter(m=>!c.trim()||m.name.includes(c.trim())||m.id===c.trim()),v=km(),N=v.filter(m=>Date.now()-m.ts<864e5),S=v.filter(m=>Date.now()-m.ts>=864e5),M=m=>(l||[]).find(y=>y.id===m),g=async()=>{b(!0),e(await Bm(t,`\\u063A\\u0631\\u0641\\u0629 ${t.name}`))},r=({x:m})=>{let y=M(m.id);return y?(0,o.jsx)(ti,{r:y,onOpen:e,mine:y.ownerId===t.id}):(0,o.jsxs)(\"div\",{className:\"rrow\",style:{opacity:.55,cursor:\"default\"},children:[(0,o.jsx)(\"div\",{className:\"ico\",children:m.name.slice(0,1)}),(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:m.name}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0645\\u063A\\u0644\\u0642\\u0629 \\u062D\\u0627\\u0644\\u064A\\u064B\\u0627 \\xB7 \",ig(m.ts)]})]})]})};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"div\",{className:\"lhead\",children:[(0,o.jsxs)(\"div\",{className:\"row\",children:[(0,o.jsx)(\"h1\",{className:\"grow\",children:\"\\u0627\\u0644\\u063A\\u0631\\u0641\"}),(0,o.jsx)(Ym,{me:a,open:n})]}),(0,o.jsx)(\"div\",{className:\"ltabs\",role:\"tablist\",children:[[\"mine\",\"\\u0627\\u0631\\u062A\\u0628\\u0627\\u0637\\u0627\\u062A\\u064A\"],[\"rec\",\"\\u0645\\u0648\\u0635\\u0649 \\u0628\\u0647\\u0627\"],[\"disc\",\"\\u0627\\u0643\\u062A\\u0634\\u0627\\u0641\"]].map(([m,y])=>(0,o.jsx)(\"button\",{role:\"tab\",\"aria-selected\":i===m,className:i===m?\"on\":\"\",onClick:()=>u(m),children:y},m))})]}),(0,o.jsxs)(\"div\",{className:\"lbody\",children:[i!==\"mine\"&&(0,o.jsx)(\"input\",{\"aria-label\":\"\\u0628\\u062D\\u062B\",placeholder:\"\\u0627\\u0628\\u062D\\u062B \\u0628\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u0623\\u0648 \\u0631\\u0642\\u0645\\u0647\\u0627\",value:c,onChange:m=>f(m.target.value)}),l===null&&(0,o.jsx)(\"div\",{className:\"skeleton\"}),i===\"mine\"&&(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"h2\",{children:\"\\u063A\\u0631\\u0641\\u062A\\u064A\"}),l&&h?(0,o.jsx)(ti,{r:h,onOpen:e,mine:!0}):l&&(0,o.jsxs)(\"div\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u0645\\u0627 \\u0639\\u0646\\u062F\\u0643 \\u063A\\u0631\\u0641\\u0629 \\u0628\\u0639\\u062F. \\u0644\\u0643\\u0644 \\u0634\\u062E\\u0635 \\u063A\\u0631\\u0641\\u0629 \\u0648\\u0627\\u062D\\u062F\\u0629.\"}),(0,o.jsx)(\"button\",{className:\"btn primary big\",disabled:s,onClick:g,children:\"\\u0623\\u0646\\u0634\\u0626 \\u063A\\u0631\\u0641\\u062A\\u064A\"})]}),(0,o.jsx)(\"h2\",{children:\"\\u0623\\u0635\\u062F\\u0642\\u0627\\u0626\\u064A\"}),(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u064A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0623\\u0635\\u062F\\u0642\\u0627\\u0624\\u0643 \\u0648\\u0623\\u064A\\u0646 \\u0647\\u0645 (\\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643 \\u0623\\u0648 \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629) \\u0639\\u0646\\u062F \\u062A\\u0641\\u0639\\u064A\\u0644 \\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629.\"}),(0,o.jsx)(\"h2\",{children:\"\\u0632\\u0631\\u062A\\u0647\\u0627 \\u062E\\u0644\\u0627\\u0644 24 \\u0633\\u0627\\u0639\\u0629\"}),N.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0645 \\u062A\\u062F\\u062E\\u0644 \\u0623\\u064A \\u063A\\u0631\\u0641\\u0629 \\u0627\\u0644\\u064A\\u0648\\u0645.\"}),N.map(m=>(0,o.jsx)(r,{x:m},m.id)),S.length>0&&(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"h2\",{children:\"\\u0645\\u0646\\u0630 \\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 24 \\u0633\\u0627\\u0639\\u0629\"}),S.map(m=>(0,o.jsx)(r,{x:m},m.id))]})]}),i===\"rec\"&&(0,o.jsxs)(o.Fragment,{children:[l&&p.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641 \\u0646\\u0634\\u0637\\u0629 \\u062D\\u0627\\u0644\\u064A\\u064B\\u0627.\"}),[...p].sort((m,y)=>y.count-m.count).map(m=>(0,o.jsx)(ti,{r:m,onOpen:e,mine:m.ownerId===t.id},m.id))]}),i===\"disc\"&&(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"button\",{className:\"mi\",onClick:()=>n(\"ranks\"),style:{background:\"#fff6dc\"},children:[(0,o.jsx)(\"span\",{className:\"mic\",children:\"\\u{1F3C5}\"}),(0,o.jsx)(\"b\",{className:\"grow\",children:\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\"}),(0,o.jsx)(\"span\",{children:\"\\u203A\"})]}),(0,o.jsx)(\"div\",{className:\"grid3\",children:[[\"events\",\"\\u{1F389}\",\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\"],[\"families\",\"\\u{1F3F0}\",\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\"],[\"ranks\",\"\\u{1F3C6}\",\"\\u0627\\u0644\\u062A\\u0631\\u062A\\u064A\\u0628\"]].map(([m,y,z])=>(0,o.jsxs)(\"button\",{className:\"tile\",onClick:()=>n(m),children:[(0,o.jsx)(\"span\",{style:{fontSize:30},children:y}),(0,o.jsx)(\"b\",{children:z})]},m))}),(0,o.jsx)(\"h2\",{children:\"\\u063A\\u0631\\u0641 \\u0627\\u0644\\u062A\\u0631\\u0646\\u062F\"}),l&&l.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641 \\u0646\\u0634\\u0637\\u0629.\"}),[...p].sort((m,y)=>y.count-m.count).map(m=>(0,o.jsx)(ti,{r:m,onOpen:e,mine:m.ownerId===t.id},m.id))]})]})]})}function cg({user:t,me:a,rooms:l,onOpen:e,open:n}){let i=async()=>{let f=(l||[]).find(s=>s.ownerId===t.id);e(f?f.id:await Bm(t,`\\u0644\\u0648\\u062F\\u0648 ${t.name}`))},u=[[\"\\u0644\\u0648\\u062F\\u0648\",\"\\u{1F3B2}\",[\"#ff7a45\",\"#d6336c\"],!0],[\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u{1F0CF}\",[\"#7048e8\",\"#3b5bdb\"],!1],[\"\\u0628\\u0644\\u0648\\u062A\",\"\\u2660\\uFE0F\",[\"#2b8a3e\",\"#0b7285\"],!1],[\"\\u0643\\u064A\\u0631\\u0645\",\"\\u26AA\",[\"#f08c00\",\"#e8590c\"],!1],[\"\\u062F\\u0648\\u0645\\u064A\\u0646\\u0648\",\"\\u{1F063}\",[\"#1c7ed6\",\"#5f3dc4\"],!1],[\"\\u0645\\u0627\\u0641\\u064A\\u0627\",\"\\u{1F575}\\uFE0F\",[\"#495057\",\"#212529\"],!1]],c=(l||[]).filter(f=>f.playing);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"div\",{className:\"lhead\",children:[(0,o.jsxs)(\"div\",{className:\"row\",children:[(0,o.jsx)(\"h1\",{className:\"grow\",children:\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\"}),(0,o.jsx)(Ym,{me:a,open:n})]}),(0,o.jsx)(\"p\",{className:\"muted\",style:{margin:\"6px 0 0\"},children:\"\\u0627\\u0644\\u0639\\u0628 \\u0645\\u0639 \\u0627\\u0644\\u0623\\u0635\\u062F\\u0642\\u0627\\u0621 \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\u0635\\u0648\\u062A\\u064A\\u0629\"})]}),(0,o.jsxs)(\"div\",{className:\"lbody\",children:[(0,o.jsx)(\"div\",{className:\"grid3\",children:u.map(([f,s,[b,h],p])=>(0,o.jsxs)(\"button\",{className:`gcard ${p?\"\":\"off\"}`,style:{background:`linear-gradient(160deg,${b},${h})`},onClick:p?i:void 0,children:[(0,o.jsx)(\"span\",{className:\"em\",children:s}),f,!p&&(0,o.jsx)(\"span\",{className:\"soon\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},f))}),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629 \\u0648\\u0627\\u0644\\u0644\\u0639\\u0628\"}),l===null&&(0,o.jsx)(\"div\",{className:\"skeleton\"}),l&&c.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u0623\\u0644\\u0639\\u0627\\u0628 \\u062C\\u0627\\u0631\\u064A\\u0629 \\u0627\\u0644\\u0622\\u0646. \\u0627\\u0636\\u063A\\u0637 \\u0644\\u0648\\u062F\\u0648 \\u0644\\u062A\\u0628\\u062F\\u0623 \\u0641\\u064A \\u063A\\u0631\\u0641\\u062A\\u0643.\"}),c.map(f=>(0,o.jsx)(ti,{r:f,onOpen:e},f.id))]})]})}function fg(){let[t,a]=(0,F.useState)(\"received\"),[l,e]=(0,F.useState)(null),n={received:[\"\\u0627\\u0644\\u0645\\u0634\\u0627\\u0647\\u064A\\u0631\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0627\\u0633\\u062A\\u0642\\u0628\\u0644 \\u0647\\u062F\\u0627\\u064A\\u0627\"],sent:[\"\\u0627\\u0644\\u062F\\u0627\\u0639\\u0645\\u0648\\u0646\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0623\\u0631\\u0633\\u0644 \\u0647\\u062F\\u0627\\u064A\\u0627\"],charged:[\"\\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0634\\u062D\\u0646\"]};return(0,F.useEffect)(()=>{e(null);let i=localStorage.getItem(\"gp.id\"),u=localStorage.getItem(\"gp.secret\");fetch(\"/api/ranks?t=\"+t,{headers:{\"x-id\":i,\"x-secret\":u}}).then(c=>c.json()).then(e).catch(()=>e([]))},[t]),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"div\",{className:\"seg\",role:\"tablist\",children:Object.entries(n).map(([i,[u]])=>(0,o.jsx)(\"button\",{role:\"tab\",\"aria-selected\":t===i,className:t===i?\"on\":\"\",onClick:()=>a(i),children:u},i))}),(0,o.jsx)(\"span\",{className:\"muted\",children:n[t][1]}),l===null&&(0,o.jsx)(\"div\",{className:\"skeleton\"}),l&&l.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0627\\u0644\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0641\\u0627\\u0631\\u063A\\u0629 \\u0627\\u0644\\u0622\\u0646. \\u062A\\u0645\\u062A\\u0644\\u0626 \\u0639\\u0646\\u062F \\u0625\\u0631\\u0633\\u0627\\u0644 \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627.\"}),l&&Array.isArray(l)&&l.map((i,u)=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsx)(\"b\",{style:{width:28},children:u+1}),(0,o.jsx)(\"span\",{className:\"grow\",children:i.name}),(0,o.jsxs)(\"b\",{children:[Number(i.v).toLocaleString(\"en\"),\" \\u{1F48E}\"]})]},i.id))]})}var og=t=>new Promise((a,l)=>{let e=new Image,n=URL.createObjectURL(t);e.onload=()=>{let u=document.createElement(\"canvas\");u.width=u.height=160;let c=u.getContext(\"2d\"),f=Math.min(e.width,e.height);c.drawImage(e,(e.width-f)/2,(e.height-f)/2,f,f,0,0,160,160),URL.revokeObjectURL(n),a(u.toDataURL(\"image/jpeg\",.78))},e.onerror=l,e.src=n});function sg({user:t,me:a,open:l}){let e=a||{},n=e.lvTo?Math.min(100,Math.round((e.xp-e.lvFrom)/(e.lvTo-e.lvFrom)*100)):0,i=()=>{try{navigator.clipboard.writeText(String(e.pubId))}catch{}},u=[[\"edit\",\"\\u270F\\uFE0F\",\"\\u062A\\u0639\\u062F\\u064A\\u0644 \\u0627\\u0644\\u0645\\u0644\\u0641 \\u0627\\u0644\\u0634\\u062E\\u0635\\u064A\",\"\\u0627\\u0644\\u0635\\u0648\\u0631\\u0629 \\xB7 \\u0627\\u0644\\u0627\\u0633\\u0645 \\xB7 \\u0627\\u0644\\u0625\\u0637\\u0627\\u0631\"],[\"wajaha\",\"\\u{1F451}\",\"\\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629\",e.rk>=0?ku(e.rk):\"\\u062A\\u0631\\u0642\\u064A\\u0629\"],[\"wallet\",\"\\u{1F48E}\",\"\\u0645\\u062D\\u0641\\u0638\\u062A\\u064A\",`${e.pearls??0}`],[\"myid\",\"\\u{1F522}\",\"\\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\",e.pubId],[\"families\",\"\\u{1F3F0}\",\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\",e.family?.name||\"\\u0627\\u0646\\u0636\\u0645\"],[\"events\",\"\\u{1F389}\",\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\",null],[\"settings\",\"\\u2699\\uFE0F\",\"\\u0627\\u0644\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A\",null]];return a?.admin&&u.push([\"admin\",\"\\u{1F6E1}\\uFE0F\",\"\\u0644\\u0648\\u062D\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646\",null]),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"div\",{className:\"lhead\",style:{paddingBottom:54},children:(0,o.jsxs)(\"div\",{className:\"hero\",children:[(0,o.jsx)(pa,{name:t.name,rk:e.shownRk??e.rk??-1,size:72,src:ma({id:t.id,av:e.avV})}),(0,o.jsxs)(\"div\",{className:\"grow\",style:{display:\"grid\",gap:6},children:[(0,o.jsxs)(\"div\",{className:\"row\",children:[(0,o.jsx)(\"b\",{style:{fontSize:20},children:t.name}),(0,o.jsx)($l,{n:e.lv||1})]}),(0,o.jsxs)(\"button\",{className:\"idrow\",onClick:i,\"aria-label\":\"\\u0646\\u0633\\u062E \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\",children:[\"ID: \",e.pubId||\"\\u2026\",\" \",(0,o.jsx)(\"span\",{\"aria-hidden\":\"true\",children:\"\\u29C9\"})]}),(0,o.jsx)(\"div\",{className:\"lvbar\",children:(0,o.jsx)(\"i\",{style:{width:n+\"%\"}})})]})]})}),(0,o.jsxs)(\"div\",{className:\"lbody\",children:[(0,o.jsx)(\"div\",{className:\"stat3\",children:[[\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0648\\u0646\",0],[\"\\u0623\\u062A\\u0627\\u0628\\u0639\",0],[\"\\u0627\\u0644\\u0623\\u0635\\u062F\\u0642\\u0627\\u0621\",0]].map(([c,f])=>(0,o.jsxs)(\"div\",{children:[(0,o.jsx)(\"b\",{children:f}),(0,o.jsx)(\"span\",{className:\"muted\",children:c})]},c))}),(0,o.jsxs)(\"section\",{className:\"card\",children:[(0,o.jsx)(\"b\",{children:\"\\u062E\\u0632\\u0627\\u0646\\u0629 \\u0627\\u0644\\u0623\\u0648\\u0633\\u0645\\u0629\"}),(0,o.jsx)(\"div\",{className:\"grid3\",style:{marginTop:8,textAlign:\"center\"},children:[\"\\u0644\\u0648\\u062F\\u0648\",\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u0628\\u0644\\u0648\\u062A\"].map(c=>(0,o.jsxs)(\"div\",{children:[(0,o.jsx)(\"div\",{style:{fontSize:28},\"aria-hidden\":\"true\",children:\"\\u{1F3C6}\"}),(0,o.jsx)(\"span\",{className:\"muted\",children:c})]},c))})]}),u.map(([c,f,s,b])=>(0,o.jsxs)(\"button\",{className:\"mi\",onClick:()=>l(c),children:[(0,o.jsx)(\"span\",{className:\"mic\",children:f}),(0,o.jsx)(\"b\",{className:\"grow\",children:s}),b?(0,o.jsx)(\"span\",{className:\"pill\",children:b}):null,(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u203A\"})]},c))]})]})}function rg({user:t,me:a,setUser:l,reload:e,back:n,say:i}){let u=a||{},[c,f]=(0,F.useState)(t.name),s=u.rk??-1,b=u.shownRk??s,h=async N=>{let S=N.target.files?.[0];if(S)try{await mt(\"/api/me/avatar\",t,{img:await og(S)}),await e(),i(\"\\u062A\\u0645 \\u062A\\u063A\\u064A\\u064A\\u0631 \\u0635\\u0648\\u0631\\u062A\\u0643.\")}catch{i(\"\\u062A\\u0639\\u0630\\u0631 \\u0631\\u0641\\u0639 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629.\")}},p=async()=>{try{let N=await mt(\"/api/me/rename\",t,{name:c});Pn(N.name),l({...t,name:N.name}),i(\"\\u062A\\u0645 \\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645.\")}catch{i(\"\\u062A\\u0639\\u0630\\u0631 \\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645.\")}},v=async N=>{try{await mt(\"/api/me/frame\",t,{frame:N}),await e()}catch{i(\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0625\\u0637\\u0627\\u0631 \\u0645\\u0642\\u0641\\u0644. \\u0627\\u0631\\u0641\\u0639 \\u0631\\u062A\\u0628\\u062A\\u0643 \\u0628\\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return(0,o.jsxs)(Fl,{back:n,title:\"\\u062A\\u0639\\u062F\\u064A\\u0644 \\u0627\\u0644\\u0645\\u0644\\u0641 \\u0627\\u0644\\u0634\\u062E\\u0635\\u064A\",children:[(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:10,justifyItems:\"center\"},children:[(0,o.jsx)(pa,{name:c,rk:b,size:96,src:ma({id:t.id,av:u.avV})}),(0,o.jsxs)(\"label\",{className:\"btn\",style:{display:\"inline-flex\",alignItems:\"center\",cursor:\"pointer\"},children:[\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629\",(0,o.jsx)(\"input\",{type:\"file\",accept:\"image/*\",onChange:h,style:{display:\"none\"}})]})]}),(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:10},children:[(0,o.jsx)(\"label\",{htmlFor:\"nm\",children:(0,o.jsx)(\"b\",{children:\"\\u0627\\u0644\\u0627\\u0633\\u0645\"})}),(0,o.jsx)(\"input\",{id:\"nm\",value:c,maxLength:20,onChange:N=>f(N.target.value)}),(0,o.jsx)(\"button\",{className:\"btn primary\",disabled:!c.trim()||c.trim()===t.name,onClick:p,children:\"\\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645\"})]}),(0,o.jsxs)(\"section\",{className:\"card\",children:[(0,o.jsx)(\"b\",{children:\"\\u0627\\u0644\\u0625\\u0637\\u0627\\u0631\"}),(0,o.jsx)(\"span\",{className:\"muted\",style:{display:\"block\"},children:\"\\u062A\\u0641\\u062A\\u062D \\u0627\\u0644\\u0625\\u0637\\u0627\\u0631\\u0627\\u062A \\u0628\\u0631\\u0641\\u0639 \\u0631\\u062A\\u0628\\u0629 \\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629 \\u0628\\u0627\\u0644\\u0634\\u062D\\u0646.\"}),(0,o.jsxs)(\"div\",{className:\"frpick\",children:[(0,o.jsxs)(\"button\",{className:b===-1?\"on\":\"\",onClick:()=>v(-1),children:[(0,o.jsx)(pa,{name:c,rk:-1,size:52,src:ma({id:t.id,av:u.avV})}),\"\\u0628\\u062F\\u0648\\u0646\"]}),Wl.map((N,S)=>(0,o.jsxs)(\"button\",{className:b===S?\"on\":\"\",disabled:S>s,onClick:()=>v(S),children:[(0,o.jsx)(pa,{name:c,rk:S,size:52,src:ma({id:t.id,av:u.avV})}),N.n,S>s?\" \\u{1F512}\":\"\"]},N.n))]})]})]})}var dg=[[0,\"\\u{1F5BC}\\uFE0F\",\"\\u0625\\u0637\\u0627\\u0631 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629\",!0],[0,\"\\u{1F3A8}\",\"\\u0644\\u0648\\u0646 \\u0627\\u0644\\u0627\\u0633\\u0645 \\u0641\\u064A \\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",!0],[0,\"\\u{1F4E3}\",\"\\u0631\\u0633\\u0627\\u0644\\u0629 \\u062F\\u062E\\u0648\\u0644 \\u0645\\u0645\\u064A\\u0632\\u0629\",!0],[1,\"\\u{1F3F7}\\uFE0F\",\"\\u0634\\u0627\\u0631\\u0629 \\u0627\\u0644\\u0631\\u062A\\u0628\\u0629 \\u0628\\u062C\\u0627\\u0646\\u0628 \\u0627\\u0644\\u0627\\u0633\\u0645\",!1],[1,\"\\u{1F522}\",\"\\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\",!0],[2,\"\\u2728\",\"\\u062A\\u0623\\u062B\\u064A\\u0631 \\u062F\\u062E\\u0648\\u0644 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",!1],[2,\"\\u{1F381}\",\"\\u0647\\u062F\\u0627\\u064A\\u0627 \\u062D\\u0635\\u0631\\u064A\\u0629\",!1],[3,\"\\u{1F576}\\uFE0F\",\"\\u062F\\u062E\\u0648\\u0644 \\u0645\\u062E\\u0641\\u064A\",!1],[3,\"\\u{1F0CF}\",\"\\u062E\\u0644\\u0641\\u064A\\u0629 \\u0628\\u0637\\u0627\\u0642\\u0629 \\u0627\\u0644\\u0645\\u0644\\u0641\",!1],[4,\"\\u{1F4AC}\",\"\\u0625\\u0637\\u0627\\u0631 \\u0641\\u0642\\u0627\\u0639\\u0629 \\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",!0],[4,\"\\u{1F451}\",\"\\u062A\\u0627\\u062C \\u0641\\u0648\\u0642 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629\",!0],[4,\"\\u{1F680}\",\"\\u0623\\u0648\\u0644\\u0648\\u064A\\u0629 \\u0627\\u0644\\u0638\\u0647\\u0648\\u0631 \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\",!1],[5,\"\\u{1F308}\",\"\\u0627\\u0633\\u0645 \\u0645\\u062A\\u062F\\u0631\\u0651\\u062C \\u0627\\u0644\\u0623\\u0644\\u0648\\u0627\\u0646\",!0],[5,\"\\u{1F386}\",\"\\u062A\\u0623\\u062B\\u064A\\u0631 \\u062F\\u062E\\u0648\\u0644 \\u0645\\u0644\\u0643\\u064A\",!1],[5,\"\\u{1F48E}\",\"\\u062C\\u0648\\u0627\\u0626\\u0632 \\u0634\\u0647\\u0631\\u064A\\u0629 \\u062D\\u0635\\u0631\\u064A\\u0629\",!1]];function mg({me:t,reload:a,back:l,open:e,user:n,say:i}){let u=t||{},c=u.rk??-1,[f,s]=(0,F.useState)(Math.max(0,Math.min(5,c+1))),b=Wl[f],h=Math.min(100,(u.charged||0)/b.at*100),p=dg.filter(v=>v[0]<=f);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"div\",{className:\"lhead\",children:(0,o.jsxs)(\"div\",{className:\"row\",children:[(0,o.jsx)(\"button\",{className:\"btn\",onClick:l,style:{background:\"rgba(255,255,255,.18)\",color:\"#fff\"},children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,o.jsx)(\"h1\",{className:\"grow\",children:\"\\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629\"})]})}),(0,o.jsxs)(\"div\",{className:\"lbody\",children:[(0,o.jsxs)(\"section\",{className:\"wj\",style:{\"--rc\":b.c},children:[(0,o.jsx)(\"div\",{className:\"wjtabs\",children:Wl.map((v,N)=>(0,o.jsxs)(\"button\",{className:f===N?\"on\":\"\",style:{\"--rc\":v.c},onClick:()=>s(N),children:[v.n,N<=c?\" \\u2713\":\"\"]},v.n))}),(0,o.jsx)(\"div\",{className:\"row\",style:{justifyContent:\"center\",padding:14},children:(0,o.jsx)(pa,{name:u.name,rk:f,size:96,src:ma({id:n.id,av:u.avV})})}),(0,o.jsxs)(\"div\",{style:{textAlign:\"center\"},children:[(0,o.jsx)(\"b\",{style:{fontSize:22,color:b.c},children:b.n}),(0,o.jsx)(\"div\",{className:\"muted\",style:{color:\"#cdb8ee\"},children:f<=c?\"\\u0645\\u0641\\u062A\\u0648\\u062D\\u0629 \\u0644\\u0643\":`\\u062A\\u0641\\u062A\\u062D \\u0639\\u0646\\u062F \\u0634\\u062D\\u0646 ${b.at.toLocaleString(\"en\")}`})]}),(0,o.jsx)(\"div\",{className:\"lvbar\",children:(0,o.jsx)(\"i\",{style:{width:(f<=c?100:h)+\"%\"}})}),(0,o.jsxs)(\"span\",{className:\"muted\",style:{color:\"#cdb8ee\",textAlign:\"center\"},children:[\"\\u0625\\u062C\\u0645\\u0627\\u0644\\u064A \\u0634\\u062D\\u0646\\u0643 \",(u.charged||0).toLocaleString(\"en\")]}),f>c&&(0,o.jsx)(\"button\",{className:\"btn primary\",onClick:()=>e(\"wallet\"),children:\"\\u0627\\u0634\\u062D\\u0646 \\u0644\\u0644\\u062A\\u0631\\u0642\\u064A\\u0629\"})]}),(0,o.jsxs)(\"h2\",{children:[\"\\u0627\\u0645\\u062A\\u064A\\u0627\\u0632\\u0627\\u062A \\xAB\",b.n,\"\\xBB (\",p.length,\")\"]}),(0,o.jsx)(\"div\",{className:\"wj\",children:(0,o.jsx)(\"div\",{className:\"pgrid\",children:p.map(([v,N,S,M])=>(0,o.jsxs)(\"div\",{className:`pv ${v>c?\"lock\":\"\"}`,children:[(0,o.jsx)(\"span\",{className:\"pi\",children:N}),(0,o.jsx)(\"b\",{style:{fontSize:12},children:S}),M?(0,o.jsx)(\"span\",{className:\"live\",children:\"\\u0641\\u0639\\u0651\\u0627\\u0644\"}):(0,o.jsx)(\"span\",{className:\"soonb\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"}),(0,o.jsx)(\"small\",{children:Wl[v].n})]},S))})}),(0,o.jsx)(\"p\",{className:\"muted\",children:\"\\u0643\\u0644 \\u0631\\u062A\\u0628\\u0629 \\u062A\\u0641\\u062A\\u062D \\u0643\\u0644 \\u0645\\u0627 \\u0642\\u0628\\u0644\\u0647\\u0627 \\u0648\\u062A\\u0636\\u064A\\u0641 \\u0627\\u0645\\u062A\\u064A\\u0627\\u0632\\u0627\\u062A \\u062C\\u062F\\u064A\\u062F\\u0629. \\xAB\\u0641\\u0639\\u0651\\u0627\\u0644\\xBB \\u064A\\u0639\\u0645\\u0644 \\u0627\\u0644\\u0622\\u0646\\u060C \\u0648\\xAB\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\\xBB \\u0642\\u064A\\u062F \\u0627\\u0644\\u0628\\u0646\\u0627\\u0621.\"})]})]})}function pg({user:t,me:a,reload:l,back:e,say:n}){let i=a||{},u=async c=>{try{await mt(\"/api/wallet/charge\",t,{amount:c}),await l(),n(`\\u062A\\u0645 \\u0634\\u062D\\u0646 ${c.toLocaleString(\"en\")} (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A)`)}catch{n(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"div\",{className:\"lhead\",style:{paddingBottom:56},children:[(0,o.jsxs)(\"div\",{className:\"row\",children:[(0,o.jsx)(\"button\",{className:\"btn\",onClick:e,style:{background:\"rgba(255,255,255,.18)\",color:\"#fff\"},children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,o.jsx)(\"h1\",{className:\"grow\",children:\"\\u0645\\u062D\\u0641\\u0638\\u062A\\u064A\"})]}),(0,o.jsxs)(\"div\",{style:{textAlign:\"center\",marginTop:10},children:[(0,o.jsx)(\"div\",{className:\"muted\",children:\"\\u0631\\u0635\\u064A\\u062F \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626\"}),(0,o.jsxs)(\"b\",{style:{fontSize:38},children:[\"\\u{1F48E} \",(i.pearls??0).toLocaleString(\"en\")]})]})]}),(0,o.jsxs)(\"div\",{className:\"lbody\",children:[(0,o.jsxs)(\"span\",{className:\"muted\",style:{textAlign:\"center\"},children:[\"\\u0625\\u062C\\u0645\\u0627\\u0644\\u064A \\u0627\\u0644\\u0634\\u062D\\u0646 \",(i.charged??0).toLocaleString(\"en\"),\" \\xB7 \\u0646\\u0642\\u0627\\u0637 \\u0627\\u0644\\u0623\\u0631\\u0628\\u0627\\u062D \",(i.points??0).toLocaleString(\"en\")]}),(0,o.jsx)(\"h2\",{children:\"\\u0634\\u062D\\u0646 \\u062A\\u062C\\u0631\\u064A\\u0628\\u064A (\\u0628\\u0644\\u0627 \\u0645\\u0627\\u0644 \\u062D\\u0642\\u064A\\u0642\\u064A)\"}),(0,o.jsx)(\"div\",{className:\"grid3\",children:Ru.map(c=>(0,o.jsxs)(\"button\",{className:\"tile\",onClick:()=>u(c),children:[(0,o.jsx)(\"span\",{style:{fontSize:26},children:\"\\u{1F48E}\"}),(0,o.jsx)(\"b\",{children:c.toLocaleString(\"en\")}),(0,o.jsx)(\"span\",{style:{background:\"#ffd54a\",color:\"#4a2a00\",borderRadius:99,padding:\"2px 12px\",fontWeight:800,fontSize:12},children:\"\\u0645\\u062C\\u0627\\u0646\\u064A\"})]},c))}),(0,o.jsxs)(\"section\",{className:\"card\",children:[(0,o.jsx)(\"b\",{children:\"\\u0633\\u062D\\u0628 \\u0627\\u0644\\u0623\\u0631\\u0628\\u0627\\u062D\"}),(0,o.jsx)(\"p\",{className:\"muted\",children:\"\\u0632\\u0631 \\u0627\\u0644\\u0633\\u062D\\u0628 \\u0645\\u0642\\u0641\\u0644. \\u064A\\u064F\\u0641\\u062A\\u062D \\u0639\\u0646\\u062F \\u0625\\u0643\\u0645\\u0627\\u0644 \\u0634\\u0631\\u0648\\u0637 \\u0627\\u0644\\u062F\\u0631\\u062C\\u0629\\u060C \\u0648\\u064A\\u062A\\u0637\\u0644\\u0628 \\u062A\\u0631\\u062E\\u064A\\u0635 \\u062F\\u0641\\u0639 \\u0642\\u0628\\u0644 \\u0627\\u0644\\u062A\\u0641\\u0639\\u064A\\u0644 \\u0627\\u0644\\u062D\\u0642\\u064A\\u0642\\u064A.\"})]})]})]})}function bg({user:t,me:a,reload:l,back:e,say:n}){let i=a||{},[u,c]=(0,F.useState)(\"\"),f=async()=>{try{await mt(\"/api/me/id\",t,{id:u}),await l(),n(\"\\u062A\\u0645 \\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641.\"),c(\"\")}catch(s){n(String(s.message)===\"409\"?\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641 \\u0645\\u062D\\u062C\\u0648\\u0632.\":\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641 \\u063A\\u064A\\u0631 \\u0645\\u0633\\u0645\\u0648\\u062D \\u0644\\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \\u0623\\u0648 \\u063A\\u064A\\u0631 \\u0635\\u0627\\u0644\\u062D.\")}};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"section\",{className:\"card\",children:[(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u0645\\u0639\\u0631\\u0651\\u0641\\u0643 \\u0627\\u0644\\u062D\\u0627\\u0644\\u064A\"}),(0,o.jsx)(\"b\",{style:{fontSize:30,display:\"block\"},children:i.pubId})]}),(0,o.jsx)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:i.idMin?(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(\"b\",{children:[\"\\u064A\\u062D\\u0642 \\u0644\\u0643 \\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0645\\u0639\\u0631\\u0651\\u0641 \\u0645\\u0646 \",i.idMin,\" \\u0623\\u0631\\u0642\\u0627\\u0645 \\u0641\\u0623\\u0643\\u062B\\u0631\"]}),(0,o.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641 \\u0627\\u0644\\u062C\\u062F\\u064A\\u062F\",inputMode:\"numeric\",dir:\"ltr\",placeholder:\"\\u0645\\u062B\\u0627\\u0644: 7777777\",value:u,onChange:s=>c(s.target.value.replace(/\\D/g,\"\").slice(0,8))}),(0,o.jsx)(\"button\",{className:\"btn primary\",disabled:u.length<i.idMin,onClick:f,children:\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\"})]}):(0,o.jsx)(\"p\",{className:\"muted\",children:\"\\u0627\\u0634\\u062D\\u0646 \\u0623\\u064A \\u0645\\u0628\\u0644\\u063A \\u0644\\u062A\\u0641\\u062A\\u062D \\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641.\"})}),(0,o.jsx)(\"h2\",{children:\"\\u0643\\u0644\\u0645\\u0627 \\u0632\\u0627\\u062F \\u0634\\u062D\\u0646\\u0643 \\u0642\\u0635\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\"}),[...wm].reverse().map(([s,b])=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsxs)(\"span\",{className:\"grow\",children:[b,\" \\u0623\\u0631\\u0642\\u0627\\u0645\"]}),(0,o.jsx)(\"span\",{className:\"muted\",children:s===1?\"\\u0623\\u064A \\u0634\\u062D\\u0646\":`\\u0634\\u062D\\u0646 ${s.toLocaleString(\"en\")}`}),i.idMin&&i.idMin<=b?(0,o.jsx)(\"span\",{className:\"pill\",children:\"\\u0645\\u062A\\u0627\\u062D\"}):null]},s))]})}function gg({user:t,me:a,reload:l,back:e,say:n}){let[i,u]=(0,F.useState)(null),[c,f]=(0,F.useState)(null),[s,b]=(0,F.useState)(\"\"),h=()=>{mt(\"/api/families\",t).then(u).catch(()=>u([])),mt(\"/api/family/members\",t).then(f).catch(()=>f(null))};(0,F.useEffect)(h,[]);let p=async()=>{try{await mt(\"/api/family/create\",t,{name:s}),n(\"\\u062A\\u0645 \\u0625\\u0646\\u0634\\u0627\\u0621 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629.\"),b(\"\"),h(),l()}catch(S){n(String(S.message)===\"403\"?\"\\u062A\\u062A\\u0637\\u0644\\u0628 \\u0645\\u0633\\u062A\\u0648\\u0649 5 \\u0648\\u0634\\u062D\\u0646\\u064B\\u0627 1000.\":String(S.message)===\"402\"?\"\\u062A\\u062D\\u062A\\u0627\\u062C 500 \\u{1F48E} \\u0644\\u0625\\u0646\\u0634\\u0627\\u0621 \\u0639\\u0627\\u0626\\u0644\\u0629.\":\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0625\\u0646\\u0634\\u0627\\u0621 (\\u0627\\u0644\\u0627\\u0633\\u0645 \\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u061F).\")}},v=async S=>{try{await mt(\"/api/family/join\",t,{id:S}),n(\"\\u0627\\u0646\\u0636\\u0645\\u0645\\u062A.\"),h()}catch{n(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0627\\u0646\\u0636\\u0645\\u0627\\u0645.\")}},N=async()=>{await mt(\"/api/family/leave\",t,{}),h()};return(0,o.jsxs)(o.Fragment,{children:[c&&(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,o.jsxs)(\"b\",{children:[\"\\u0639\\u0627\\u0626\\u0644\\u062A\\u064A: \",c.name]}),(0,o.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0646\\u0642\\u0627\\u0637: \",c.points,\" \\xB7 \\u0627\\u0644\\u0623\\u0639\\u0636\\u0627\\u0621: \",c.members.map(S=>S.name).join(\"\\u060C \")]}),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u062A\\u062D\\u062F\\u064A\\u0627\\u062A\"}),[[\"\\u062A\\u062D\\u062F\\u064A \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627\",\"\\u0627\\u062C\\u0645\\u0639\\u0648\\u0627 \\u0646\\u0642\\u0627\\u0637\\u064B\\u0627 \\u0628\\u0625\\u0631\\u0633\\u0627\\u0644 \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627\"],[\"\\u062A\\u062D\\u062F\\u064A \\u0627\\u0644\\u062D\\u0636\\u0648\\u0631\",\"\\u062A\\u0648\\u0627\\u062C\\u062F\\u0648\\u0627 \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\u0635\\u0648\\u062A\\u064A\\u0629 \\u0645\\u0639\\u064B\\u0627\"],[\"\\u062A\\u062D\\u062F\\u064A \\u0644\\u0648\\u062F\\u0648\",\"\\u062A\\u062D\\u062F\\u0651\\u0648\\u0627 \\u0639\\u0627\\u0626\\u0644\\u0629 \\u0623\\u062E\\u0631\\u0649 \\u0628\\u0644\\u0648\\u062F\\u0648\"]].map(([S,M])=>(0,o.jsxs)(\"div\",{className:\"row\",children:[(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:S}),(0,o.jsx)(\"div\",{className:\"muted\",children:M})]}),(0,o.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},S)),(0,o.jsx)(\"button\",{className:\"btn danger\",onClick:N,children:\"\\u0645\\u063A\\u0627\\u062F\\u0631\\u0629 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\"})]}),!c&&(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,o.jsx)(\"b\",{children:\"\\u0625\\u0646\\u0634\\u0627\\u0621 \\u0639\\u0627\\u0626\\u0644\\u0629\"}),(0,o.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0634\\u0631\\u0648\\u0637: \\u0645\\u0633\\u062A\\u0648\\u0649 5 \\u0641\\u0623\\u0643\\u062B\\u0631\\u060C \\u0634\\u062D\\u0646 1000\\u060C \\u0648\\u062B\\u0645\\u0646 500 \\u{1F48E}. \\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \",a?.lv||1,\".\"]}),(0,o.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\",placeholder:\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\",maxLength:24,value:s,onChange:S=>b(S.target.value)}),(0,o.jsx)(\"button\",{className:\"btn primary\",disabled:!s.trim(),onClick:p,children:\"\\u0625\\u0646\\u0634\\u0627\\u0621\"})]}),(0,o.jsx)(\"h2\",{children:\"\\u062A\\u0631\\u062A\\u064A\\u0628 \\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\"}),i&&i.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u0639\\u0648\\u0627\\u0626\\u0644 \\u0628\\u0639\\u062F.\"}),i&&i.map((S,M)=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsx)(\"b\",{style:{width:24},children:M+1}),(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:S.name}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[S.n,\" \\u0623\\u0639\\u0636\\u0627\\u0621 \\xB7 \",S.points,\" \\u0646\\u0642\\u0637\\u0629\"]})]}),!c&&(0,o.jsx)(\"button\",{className:\"btn\",onClick:()=>v(S.id),children:\"\\u0627\\u0646\\u0636\\u0645\"})]},S.id))]})}function vg({rooms:t,onOpen:a,back:l}){let e=(t||[]).filter(u=>u.party),n=(t||[]).filter(u=>u.plan),i=u=>new Date(u).toLocaleTimeString(\"ar-SA\",{hour:\"2-digit\",minute:\"2-digit\"});return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(\"h2\",{children:\"\\u0642\\u064A\\u062F \\u0627\\u0644\\u062A\\u0634\\u063A\\u064A\\u0644\"}),e.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u062D\\u0641\\u0644\\u0627\\u062A \\u062C\\u0627\\u0631\\u064A\\u0629 \\u0627\\u0644\\u0622\\u0646.\"}),e.map(u=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:u.party}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\xAB\",u.name,\"\\xBB \\xB7 \",u.count,\" \\u062D\\u0627\\u0636\\u0631\"]})]}),(0,o.jsx)(\"button\",{className:\"btn primary\",onClick:()=>a(u.id),children:\"\\u0627\\u0646\\u0636\\u0645 \\u0644\\u0644\\u062D\\u0641\\u0644\\u0629\"})]},u.id)),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0642\\u0627\\u062F\\u0645\"}),n.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u062D\\u0641\\u0644\\u0627\\u062A \\u0645\\u062C\\u062F\\u0648\\u0644\\u0629.\"}),n.map(u=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:u.plan.title}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u064A\\u0648\\u0645 \",i(u.plan.at),\" \\xB7 \\u063A\\u0631\\u0641\\u0629 \\xAB\",u.name,\"\\xBB\"]})]}),(0,o.jsx)(\"button\",{className:\"btn\",onClick:()=>a(u.id),children:\"\\u0627\\u062F\\u062E\\u0644 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"})]},u.id))]})}function hg({user:t,me:a,setUser:l,say:e,back:n}){let[i,u]=(0,F.useState)(\"\"),c=()=>{Cm(),location.reload()},f=async()=>{try{await mt(\"/api/me/delete\",t,{}),c()}catch{e(\"\\u062A\\u0639\\u0630\\u0631 \\u062D\\u0630\\u0641 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628.\")}};return(0,o.jsxs)(o.Fragment,{children:[a?.admin&&(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:6},children:[(0,o.jsx)(\"b\",{children:\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628 (\\u0644\\u0644\\u0625\\u062F\\u0627\\u0631\\u0629)\"}),(0,o.jsx)(\"code\",{dir:\"ltr\",style:{wordBreak:\"break-all\",userSelect:\"all\"},children:t.id})]}),(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:6},children:[(0,o.jsx)(\"b\",{children:\"\\u0627\\u0644\\u062E\\u0635\\u0648\\u0635\\u064A\\u0629 \\u0648\\u0627\\u0644\\u0625\\u0634\\u0639\\u0627\\u0631\\u0627\\u062A\"}),(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u0645\\u0646 \\u064A\\u0631\\u0649 \\u0635\\u0648\\u0631\\u064A\\u060C \\u0648\\u0645\\u0646 \\u064A\\u0631\\u0633\\u0644 \\u0644\\u064A \\u0637\\u0644\\u0628 \\u0635\\u062F\\u0627\\u0642\\u0629\\u060C \\u0648\\u0625\\u0634\\u0639\\u0627\\u0631\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641: \\u062A\\u0638\\u0647\\u0631 \\u0639\\u0646\\u062F \\u0625\\u0636\\u0627\\u0641\\u0629 \\u0627\\u0644\\u0623\\u0635\\u062F\\u0642\\u0627\\u0621 \\u0648\\u0627\\u0644\\u0635\\u0648\\u0631.\"})]}),(0,o.jsx)(\"button\",{className:\"btn\",onClick:c,children:\"\\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062E\\u0631\\u0648\\u062C\"}),(0,o.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,o.jsx)(\"b\",{style:{color:\"var(--color-danger)\"},children:\"\\u062D\\u0630\\u0641 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628\"}),(0,o.jsx)(\"span\",{className:\"muted\",children:\"\\u064A\\u062D\\u0630\\u0641 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0648\\u063A\\u0631\\u0641\\u0643 \\u0646\\u0647\\u0627\\u0626\\u064A\\u064B\\u0627 \\u0648\\u0644\\u0627 \\u064A\\u0645\\u0643\\u0646 \\u0627\\u0644\\u062A\\u0631\\u0627\\u062C\\u0639. \\u0627\\u0643\\u062A\\u0628 \\xAB\\u062D\\u0630\\u0641\\xBB \\u0644\\u0644\\u062A\\u0623\\u0643\\u064A\\u062F.\"}),(0,o.jsx)(\"input\",{\"aria-label\":\"\\u062A\\u0623\\u0643\\u064A\\u062F \\u0627\\u0644\\u062D\\u0630\\u0641\",value:i,onChange:s=>u(s.target.value)}),(0,o.jsx)(\"button\",{className:\"btn danger\",disabled:i.trim()!==\"\\u062D\\u0630\\u0641\",onClick:f,children:\"\\u062D\\u0630\\u0641 \\u062D\\u0633\\u0627\\u0628\\u064A \\u0646\\u0647\\u0627\\u0626\\u064A\\u064B\\u0627\"})]})]})}function yg({user:t,say:a,back:l}){let[e,n]=(0,F.useState)(null),[i,u]=(0,F.useState)([]),[c,f]=(0,F.useState)([]),s=()=>Promise.all([mt(\"/api/admin/stats\",t),mt(\"/api/admin/users\",t),mt(\"/api/admin/rooms\",t)]).then(([p,v,N])=>{n(p),u(v),f(N)}).catch(()=>a(\"\\u0644\\u0627 \\u062A\\u0645\\u0644\\u0643 \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646.\"));(0,F.useEffect)(()=>{s()},[]);let b=async(p,v)=>{try{await mt(p,t,v),await s()}catch{a(\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0646\\u0641\\u064A\\u0630 \\u0627\\u0644\\u0625\\u062C\\u0631\\u0627\\u0621.\")}},h=p=>p?`${Math.max(1,Math.round((Date.now()-p)/6e4))} \\u062F`:\"\\u2014\";return(0,o.jsxs)(o.Fragment,{children:[!e&&(0,o.jsx)(\"div\",{className:\"skeleton\"}),e&&(0,o.jsx)(\"div\",{className:\"stats\",children:[[\"\\u0627\\u0644\\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u0648\\u0646\",e.users],[\"\\u0645\\u062A\\u0635\\u0644\\u0648\\u0646 \\u0627\\u0644\\u0622\\u0646\",e.online],[\"\\u0646\\u0634\\u0637\\u0648\\u0646 24 \\u0633\\u0627\\u0639\\u0629\",e.active24h],[\"\\u0627\\u0644\\u063A\\u0631\\u0641\",e.rooms],[\"\\u0645\\u062D\\u0638\\u0648\\u0631\\u0648\\u0646\",e.banned]].map(([p,v])=>(0,o.jsxs)(\"div\",{className:\"card\",style:{textAlign:\"center\",padding:12},children:[(0,o.jsx)(\"div\",{style:{fontSize:22,fontWeight:800},children:v}),(0,o.jsx)(\"div\",{className:\"muted\",children:p})]},p))}),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u063A\\u0631\\u0641 \\u0627\\u0644\\u0645\\u0641\\u062A\\u0648\\u062D\\u0629\"}),c.length===0&&(0,o.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641.\"}),c.map(p=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:p.name}),(0,o.jsxs)(\"div\",{className:\"muted\",children:[p.owner,\" \\xB7 \",p.count,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"]})]}),(0,o.jsx)(\"button\",{className:\"btn danger\",onClick:()=>confirm(\"\\u0625\\u063A\\u0644\\u0627\\u0642 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\\u061F\")&&b(\"/api/admin/close-room\",{id:p.id}),children:\"\\u0625\\u063A\\u0644\\u0627\\u0642\"})]},p.id)),(0,o.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u0648\\u0646\"}),i.map(p=>(0,o.jsxs)(\"div\",{className:\"card row\",children:[(0,o.jsxs)(\"div\",{className:\"grow\",children:[(0,o.jsx)(\"b\",{children:p.name}),p.banned?(0,o.jsx)(\"span\",{className:\"pill\",style:{marginInlineStart:6},children:\"\\u0645\\u062D\\u0638\\u0648\\u0631\"}):null,(0,o.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0622\\u062E\\u0631 \\u0638\\u0647\\u0648\\u0631: \",h(p.last_seen),\" \\xB7 \",p.id.slice(0,8)]})]}),p.id!==t.id&&(0,o.jsx)(\"button\",{className:\"btn\",onClick:()=>b(\"/api/admin/ban\",{id:p.id,banned:!p.banned}),children:p.banned?\"\\u0631\\u0641\\u0639 \\u0627\\u0644\\u062D\\u0638\\u0631\":\"\\u062D\\u0638\\u0631\"})]},p.id))]})}var J=gt(Ml(),1);var jm={iceServers:[{urls:\"stun:stun.l.google.com:19302\"}]};function Gm(t,a){let l=null,e=new Map,n=new Map;async function i(c){if(!l||e.has(c))return;let f=new RTCPeerConnection(jm);e.set(c,f),l.getTracks().forEach(b=>f.addTrack(b,l)),f.onicecandidate=b=>b.candidate&&t(c,{kind:\"ice\",dir:\"out\",c:b.candidate});let s=await f.createOffer();await f.setLocalDescription(s),t(c,{kind:\"offer\",sdp:s})}async function u(c,f){if(f.kind===\"offer\"){let s=new RTCPeerConnection(jm);n.get(c)?.close(),n.set(c,s),s.ontrack=h=>a(c,h.streams[0]),s.onicecandidate=h=>h.candidate&&t(c,{kind:\"ice\",dir:\"in\",c:h.candidate}),await s.setRemoteDescription(f.sdp);let b=await s.createAnswer();await s.setLocalDescription(b),t(c,{kind:\"answer\",sdp:b})}else f.kind===\"answer\"?await e.get(c)?.setRemoteDescription(f.sdp):f.kind===\"ice\"&&await(f.dir===\"out\"?n:e).get(c)?.addIceCandidate(f.c).catch(()=>{})}return{async start(c){if(!l){l=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}});for(let f of c)i(f)}},stop(){l?.getTracks().forEach(c=>c.stop()),l=null,e.forEach(c=>c.close()),e.clear()},mute(c){l?.getAudioTracks().forEach(f=>f.enabled=!c)},peerJoined(c){i(c)},peerLeft(c){e.get(c)?.close(),e.delete(c),n.get(c)?.close(),n.delete(c)},onSignal:u,destroy(){this.stop(),n.forEach(c=>c.close()),n.clear()},get active(){return!!l}}}var xg=56;function Qm(t,a,l){let e=[];return t.pawns[a].forEach((n,i)=>{n===-1?l===6&&e.push(i):n+l<=xg&&e.push(i)}),e}var zt=gt(wt(),1),Il=[\"var(--color-player-red)\",\"var(--color-player-green)\",\"var(--color-player-yellow)\",\"var(--color-player-blue)\"],Bu=[\"\\u0627\\u0644\\u0623\\u062D\\u0645\\u0631\",\"\\u0627\\u0644\\u0623\\u062E\\u0636\\u0631\",\"\\u0627\\u0644\\u0623\\u0635\\u0641\\u0631\",\"\\u0627\\u0644\\u0623\\u0632\\u0631\\u0642\"],Oo=[0,13,26,39],Sg=new Set([0,8,13,21,26,34,39,47]),Do=[],ba=(t,a,l,e,n)=>{for(let i=0;i<n;i++)Do.push([t+l*i,a+e*i])};ba(6,1,0,1,5);ba(5,6,-1,0,6);ba(0,7,0,1,2);ba(1,8,1,0,5);ba(6,9,0,1,6);ba(7,14,1,0,2);ba(8,13,0,-1,5);ba(9,8,1,0,6);ba(14,7,0,-1,2);ba(13,6,-1,0,5);ba(8,5,0,-1,6);ba(7,0,-1,0,2);var Xm=[[[7,1],[7,2],[7,3],[7,4],[7,5],[7,6]],[[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]],[[7,13],[7,12],[7,11],[7,10],[7,9],[7,8]],[[13,7],[12,7],[11,7],[10,7],[9,7],[8,7]]],_o=[[0,0],[0,9],[9,9],[9,0]],Co=[[1.5,1.5],[1.5,4.5],[4.5,1.5],[4.5,4.5]];function Ng(t,a,l){return a===-1?[_o[t][0]+Co[l][0]-.5,_o[t][1]+Co[l][1]-.5]:a<=50?Do[(Oo[t]+a)%52]:Xm[t][a-51]}function zg({x:t,y:a,seat:l,dim:e,active:n,onClick:i,label:u}){let c=Il[l],f=.34,s=[(0,zt.jsx)(\"circle\",{r:f}),(0,zt.jsx)(\"rect\",{x:-f,y:-f,width:f*2,height:f*2,rx:\"0.08\"}),(0,zt.jsx)(\"rect\",{x:-f*.85,y:-f*.85,width:f*1.7,height:f*1.7,transform:\"rotate(45)\",rx:\"0.08\"}),(0,zt.jsx)(\"polygon\",{points:`0,${-f} ${f},${f*.8} ${-f},${f*.8}`})][l];return(0,zt.jsxs)(\"g\",{transform:`translate(${t+.5} ${a+.5})`,fill:c,stroke:\"#fff\",strokeWidth:\"0.06\",opacity:e?.55:1,onClick:n?i:void 0,style:{cursor:n?\"pointer\":\"default\"},role:n?\"button\":void 0,tabIndex:n?0:void 0,\"aria-label\":u,onKeyDown:b=>n&&(b.key===\"Enter\"||b.key===\" \")&&i(),children:[n&&(0,zt.jsx)(\"circle\",{r:\"0.5\",fill:\"none\",stroke:\"#fff\",strokeWidth:\"0.08\",className:\"pulse\"}),s]})}function Uo({game:t,me:a,onMove:l}){let e=t.engine,n=Number(Object.keys(t.players).find(f=>t.players[f]===a)),i=e.phase===\"move\"&&e.turn===n?Qm(e,e.turn,e.dice):[],u=[],c={};return e.seats.forEach(f=>e.pawns[f].forEach((s,b)=>{let[h,p]=Ng(f,s,b),v=`${h},${p}`,N=(c[v]=(c[v]||0)+1)-1;u.push({seat:f,i:b,r:h+N*.12-.06,c:p+N*.12-.06,p:s})})),(0,zt.jsxs)(\"svg\",{viewBox:\"0 0 15 15\",className:\"board\",role:\"img\",\"aria-label\":\"\\u0644\\u0648\\u062D \\u0644\\u0648\\u062F\\u0648\",children:[(0,zt.jsx)(\"rect\",{width:\"15\",height:\"15\",rx:\"0.8\",fill:\"var(--color-board)\"}),_o.map(([f,s],b)=>(0,zt.jsxs)(\"g\",{opacity:e.seats.includes(b)?1:.25,children:[(0,zt.jsx)(\"rect\",{x:s+.3,y:f+.3,width:\"5.4\",height:\"5.4\",rx:\"0.7\",fill:Il[b],opacity:\"0.22\"}),Co.map(([h,p],v)=>(0,zt.jsx)(\"circle\",{cx:s+p,cy:f+h,r:\"0.55\",fill:\"none\",stroke:Il[b],strokeWidth:\"0.08\"},v))]},b)),Do.map(([f,s],b)=>(0,zt.jsxs)(\"g\",{children:[(0,zt.jsx)(\"rect\",{x:s+.04,y:f+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:\"var(--color-board-lane)\"}),Sg.has(b)&&(0,zt.jsx)(\"path\",{d:`M${s+.5} ${f+.2} l.1 .22 .24 .03 -.18 .17 .05 .24 -.21 -.12 -.21 .12 .05 -.24 -.18 -.17 .24 -.03z`,fill:Oo.includes(b)?Il[Oo.indexOf(b)]:\"var(--color-text-muted)\"})]},b)),Xm.map((f,s)=>f.map(([b,h],p)=>(0,zt.jsx)(\"rect\",{x:h+.04,y:b+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:Il[s],opacity:p===5?.9:.4},`${s}${p}`))),u.map(f=>(0,zt.jsx)(zg,{x:f.c,y:f.r,seat:f.seat,active:f.seat===n&&i.includes(f.i),dim:e.turn!==f.seat&&e.phase!==\"over\",onClick:()=>l(f.i),label:`${Bu[f.seat]} \\u0642\\u0637\\u0639\\u0629 ${f.i+1}`},`${f.seat}-${f.i}`))]})}var d=gt(wt(),1),Tl=t=>(0,d.jsx)(\"svg\",{viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",strokeLinejoin:\"round\",\"aria-hidden\":\"true\",children:(0,d.jsx)(\"path\",{d:t})}),Ja={back:\"M15 18l-6-6 6-6\",more:\"M12 5h.01M12 12h.01M12 19h.01\",game:\"M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z\",mic:\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3\",micoff:\"M3 3l18 18M9 9v3a3 3 0 0 0 5 2M15 9V6a3 3 0 0 0-5.5-1.5M5 11a7 7 0 0 0 11 5.5M12 18v3\",gift:\"M3 9h18v4H3zM12 9v12M5 13v8h14v-8M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z\",lock:\"M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3\",plus:\"M12 5v14M5 12h14\"},Tg={banned:\"\\u062A\\u0645 \\u062D\\u0638\\u0631\\u0643 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\",kicked:\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0624\\u0642\\u062A\\u064B\\u0627 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629. \\u062D\\u0627\\u0648\\u0644 \\u0644\\u0627\\u062D\\u0642\\u064B\\u0627.\",\"no-room\":\"\\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u063A\\u064A\\u0631 \\u0645\\u0648\\u062C\\u0648\\u062F\\u0629.\",forbidden:\"\\u0644\\u0627 \\u062A\\u0645\\u0644\\u0643 \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u0625\\u062C\\u0631\\u0627\\u0621.\",\"stage-full\":\"\\u0644\\u0627 \\u0645\\u0642\\u0639\\u062F \\u0645\\u062A\\u0627\\u062D \\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629.\",taken:\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \\u0645\\u062D\\u062C\\u0648\\u0632.\",\"not-full\":\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F \\u0644\\u0645 \\u062A\\u0643\\u062A\\u0645\\u0644 \\u0628\\u0639\\u062F.\",\"not-turn\":\"\\u0644\\u064A\\u0633 \\u062F\\u0648\\u0631\\u0643.\",auth:\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062C\\u0647\\u0627\\u0632.\",\"bad-hello\":\"\\u0628\\u064A\\u0627\\u0646\\u0627\\u062A \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D\\u0629.\",rate:\"\\u0631\\u0633\\u0627\\u0626\\u0644 \\u0643\\u062B\\u064A\\u0631\\u0629\\u060C \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627.\",busy:\"\\u0647\\u0646\\u0627\\u0643 \\u0644\\u0639\\u0628\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629.\",\"no-balance\":\"\\u0631\\u0635\\u064A\\u062F\\u0643 \\u063A\\u064A\\u0631 \\u0643\\u0627\\u0641\\u064D. \\u0627\\u0634\\u062D\\u0646 \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626 \\u0623\\u0648\\u0644\\u064B\\u0627.\",\"no-target\":\"\\u0627\\u062E\\u062A\\u0631 \\u0645\\u0633\\u062A\\u0644\\u0645\\u064B\\u0627 \\u0644\\u0644\\u0647\\u062F\\u064A\\u0629.\",\"level-low\":\"\\u0625\\u0642\\u0627\\u0645\\u0629 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629 \\u062A\\u062A\\u0637\\u0644\\u0628 \\u0645\\u0633\\u062A\\u0648\\u0649 10 \\u0641\\u0645\\u0627 \\u0641\\u0648\\u0642.\"},Eg={1:2200,2:4200,3:7e3};function Ho({id:t,user:a,onExit:l,onJump:e,say:n,toast:i}){let[u,c]=(0,J.useState)(null),[f,s]=(0,J.useState)(\"\"),[b,h]=(0,J.useState)(null),[p,v]=(0,J.useState)(!0),[N,S]=(0,J.useState)(0),[M,g]=(0,J.useState)([]),[r,m]=(0,J.useState)([]),[y,z]=(0,J.useState)(null),O=(0,J.useRef)(null),A=(0,J.useRef)(null),D=(0,J.useRef)(null),E=(0,J.useCallback)(T=>O.current?.send(T),[]),_=(0,J.useCallback)(()=>mt(\"/api/me\",a).then(T=>S(T.pearls||0)).catch(()=>{}),[a.id]);if((0,J.useEffect)(()=>{_(),A.current=Gm((Wa,lt)=>O.current?.send({t:\"rtc\",to:Wa,data:lt}),(Wa,lt)=>{let aa=document.getElementById(\"a-\"+Wa);aa||(aa=document.createElement(\"audio\"),aa.id=\"a-\"+Wa,aa.autoplay=!0,D.current?.appendChild(aa)),aa.srcObject=lt});let T=!1,R=0,Ct,bt=()=>{let Wa=Uu(a,lt=>{if(lt.t===\"state\")R=0,v(!0),c(lt.room);else if(lt.t===\"error\")n(Tg[lt.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0646\\u0641\\u064A\\u0630 \\u0627\\u0644\\u0637\\u0644\\u0628.\"),[\"banned\",\"kicked\",\"no-room\",\"auth\"].includes(lt.code)&&(T=!0,l());else if(lt.t===\"kicked\")T=!0,n(\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\"),l();else if(lt.t===\"peer-joined\")A.current.peerJoined(lt.id);else if(lt.t===\"rtc\")A.current.onSignal(lt.from,lt.data);else if(lt.t===\"wallet\")S(lt.pearls);else if(lt.t===\"mic-invite\")z(lt.from);else if(lt.t===\"gift\"){let aa=Ke.find(We=>We.id===lt.gift);if(!aa)return;let Bo=Math.random();g(We=>[...We.slice(-4),{...lt,key:Bo,g:aa}]),setTimeout(()=>g(We=>We.filter($m=>$m.key!==Bo)),Eg[aa.tier])}else lt.t===\"big\"&&m(aa=>[...aa,{...lt,key:Math.random()}])},()=>{T||(v(!1),A.current.stop(),Ct=setTimeout(bt,Math.min(1e3*2**R++,1e4)))});O.current=Wa,Wa.ready.then(()=>Wa.send({t:\"join\",id:t}))};return bt(),()=>{T=!0,clearTimeout(Ct),O.current?.send({t:\"leave\"}),O.current?.close(),A.current.destroy()}},[t]),(0,J.useEffect)(()=>{if(r.length){let T=setTimeout(()=>m(R=>R.slice(1)),4e3);return()=>clearTimeout(T)}},[r[0]?.key]),(0,J.useEffect)(()=>{if(u?.id)try{let T=JSON.parse(localStorage.getItem(\"gp.recent\")||\"[]\").filter(R=>R.id!==u.id);T.unshift({id:u.id,name:u.name,ts:Date.now()}),localStorage.setItem(\"gp.recent\",JSON.stringify(T.slice(0,20)))}catch{}},[u?.id]),(0,J.useEffect)(()=>{if(!u)return;let T=new Set(u.members.map(R=>R.id));D.current?.querySelectorAll(\"audio\").forEach(R=>{T.has(R.id.slice(2))||(R.remove(),A.current.peerLeft(R.id.slice(2)))})},[u?.members.length]),!u)return(0,d.jsx)(\"main\",{className:\"app\",children:(0,d.jsx)(\"div\",{className:\"skeleton\"})});let pt=u.ownerId===a.id?\"owner\":u.mods.includes(a.id)?\"mod\":\"member\",Tt=pt!==\"member\",Bt=T=>u.members.find(R=>R.id===T),wo=T=>Bt(T)?.name||\"\\u061F\",Vm=Bt(a.id),Je=u.stage.includes(a.id),ai=T=>Object.keys(u.pos).find(R=>u.pos[R]===T),Pl=async T=>{if(Je){A.current.stop(),E({t:\"mic-off\"});return}try{await A.current.start(u.members.filter(R=>R.id!==a.id).map(R=>R.id)),E({t:\"mic-on\",seat:T})}catch{n(\"\\u0644\\u0645 \\u0646\\u0633\\u062A\\u0637\\u0639 \\u0627\\u0644\\u0648\\u0635\\u0648\\u0644 \\u0625\\u0644\\u0649 \\u0627\\u0644\\u0645\\u064A\\u0643\\u0631\\u0648\\u0641\\u0648\\u0646. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0625\\u0630\\u0646 \\u0641\\u064A \\u0627\\u0644\\u0645\\u062A\\u0635\\u0641\\u062D.\")}},Km=T=>{let R=ai(T),Ct=u.locked.includes(T);if(R&&R!==a.id)return h({k:\"member\",uid:R});if(R===a.id)return h({k:\"member\",uid:R});if(Tt)return h({k:\"seat\",n:T,locked:Ct});if(Ct)return n(\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \\u0645\\u0642\\u0641\\u0644.\");Pl(T)},Jm=({n:T})=>{let R=ai(T),Ct=u.locked.includes(T),bt=R&&Bt(R);return(0,d.jsxs)(\"button\",{className:\"seat2\",onClick:()=>Km(T),\"aria-label\":`\\u0645\\u0642\\u0639\\u062F ${T}`,children:[bt?(0,d.jsx)(pa,{name:bt.name,rk:bt.rk,src:ma(bt),speaking:!0}):(0,d.jsx)(\"span\",{className:`avatar empty seatbtn ${Ct?\"lockd\":\"\"}`,style:{width:60,height:60},children:Tl(Ct?Ja.lock:Ja.plus)}),(0,d.jsxs)(\"span\",{className:\"sname\",children:[bt?bt.name:`NO.${T}`,bt&&bt.lv?(0,d.jsx)($l,{n:bt.lv}):null]}),bt&&(0,d.jsxs)(\"span\",{className:\"hrt\",children:[u.hearts[R]||0,\" \\u2764\"]})]})},El=ai(0)||(Bt(u.ownerId)?u.ownerId:null),Ma=El&&Bt(El),ko=!!ai(0),Wm=T=>{T.preventDefault(),f.trim()&&(E({t:\"chat\",text:f}),s(\"\"))},yt=()=>h(null),j=b?.k===\"member\"?Bt(b.uid):null,Al=r[0];return(0,d.jsxs)(\"main\",{className:\"roomscreen\",style:{background:wu[u.bg]||wu[0]},children:[Al&&!u.game&&(0,d.jsx)(\"button\",{className:\"bigbar\",onClick:()=>e(Al.roomId),children:(0,d.jsxs)(\"span\",{children:[Ke.find(T=>T.id===Al.gift)?.e,\" \",Al.fromName,\" \\u0623\\u0631\\u0633\\u0644 \",Ke.find(T=>T.id===Al.gift)?.n,\" \\u0625\\u0644\\u0649 \",Al.toName,\" \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\xAB\",Al.roomName,\"\\xBB\"]})}),(0,d.jsxs)(\"header\",{className:\"rtop\",children:[(0,d.jsx)(\"button\",{className:\"rbtn\",onClick:l,\"aria-label\":\"\\u062E\\u0631\\u0648\\u062C \\u0645\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:Tl(Ja.back)}),(0,d.jsxs)(\"button\",{className:\"rinfo grow\",onClick:()=>h({k:\"info\"}),children:[(0,d.jsxs)(\"b\",{children:[u.name,u.party?(0,d.jsx)(\"span\",{className:\"pill\",style:{marginInlineStart:6},children:\"\\u062D\\u0641\\u0644\\u0629\"}):null]}),(0,d.jsxs)(\"span\",{className:\"muted\",children:[\"ID: \",u.id]})]}),(0,d.jsx)(\"button\",{className:\"rbtn\",onClick:()=>h({k:\"info\"}),\"aria-label\":\"\\u0627\\u0644\\u0642\\u0627\\u0626\\u0645\\u0629\",children:Tl(Ja.more)})]}),(0,d.jsxs)(\"div\",{className:\"chips\",children:[(0,d.jsxs)(\"span\",{className:\"chip\",children:[\"\\u{1F465} \",u.members.length]}),(0,d.jsxs)(\"span\",{className:\"chip\",children:[\"LV.\",u.level]}),(0,d.jsxs)(\"span\",{className:\"chip\",children:[\"\\u{1F3C6} \",u.total]}),u.party&&(0,d.jsx)(\"span\",{className:\"chip gold\",children:u.party.title})]}),!p&&(0,d.jsx)(\"p\",{className:\"card\",role:\"status\",style:{color:\"var(--color-warning)\",margin:\"0 12px\"},children:\"\\u0627\\u0646\\u0642\\u0637\\u0639 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644\\u060C \\u0646\\u062D\\u0627\\u0648\\u0644 \\u0627\\u0644\\u0631\\u062C\\u0648\\u0639\\u2026\"}),(0,d.jsx)(\"div\",{ref:D}),!u.game&&!u.lobby&&(0,d.jsxs)(\"section\",{className:\"seats\",\"aria-label\":\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F\",children:[(0,d.jsx)(\"div\",{className:\"hostseat\",children:(0,d.jsxs)(\"button\",{className:\"seat2\",onClick:()=>Ma?h({k:\"member\",uid:El}):pt===\"owner\"?Pl(0):n(\"\\u0645\\u0642\\u0639\\u062F \\u0627\\u0644\\u0645\\u0630\\u064A\\u0639 \\u0644\\u0644\\u0645\\u0627\\u0644\\u0643.\"),children:[Ma?(0,d.jsx)(pa,{name:Ma.name,rk:Ma.rk,src:ma(Ma),size:64,speaking:ko}):(0,d.jsx)(\"span\",{className:\"avatar empty seatbtn\",style:{width:72,height:72},children:Tl(Ja.mic)}),(0,d.jsxs)(\"span\",{className:\"sname\",children:[(0,d.jsx)(\"span\",{className:\"pill\",children:El===u.ownerId?\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643\":\"\\u0645\\u0630\\u064A\\u0639\"}),\" \",Ma?Ma.name:\"\",Ma&&!ko?\" \\u{1F507}\":\"\"]}),Ma&&(0,d.jsxs)(\"span\",{className:\"hrt\",children:[u.hearts[El]||0,\" \\u2764\"]})]})}),(0,d.jsx)(\"div\",{className:\"seatgrid\",children:[1,2,3,4,5,6,7,8].map(T=>(0,d.jsx)(Jm,{n:T},T))})]}),!u.game&&!u.lobby&&u.members.some(T=>!u.stage.includes(T.id)&&T.id!==El)&&(0,d.jsxs)(\"section\",{className:\"listeners\",\"aria-label\":\"\\u0627\\u0644\\u062D\\u0627\\u0636\\u0631\\u0648\\u0646\",children:[(0,d.jsx)(\"span\",{className:\"muted\",children:\"\\u0627\\u0644\\u062D\\u0627\\u0636\\u0631\\u0648\\u0646\"}),(0,d.jsx)(\"div\",{className:\"lrow\",children:u.members.filter(T=>!u.stage.includes(T.id)&&T.id!==El).map(T=>(0,d.jsxs)(\"button\",{className:\"seat2\",style:{minHeight:0},onClick:()=>h({k:\"member\",uid:T.id}),children:[(0,d.jsx)(pa,{name:T.name,rk:T.rk,src:ma(T),size:40}),(0,d.jsx)(\"span\",{className:\"sname\",style:{fontSize:11},children:T.name})]},T.id))})]}),u.lobby&&(0,d.jsx)(Cg,{lobby:u.lobby,user:a,canMod:Tt,nameOf:wo,send:E}),u.game&&(0,d.jsx)(Dg,{state:u,user:a,canMod:Tt,nameOf:wo,send:E}),(0,d.jsxs)(\"section\",{className:\"rchat\",\"aria-label\":\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",\"aria-live\":\"polite\",children:[(0,d.jsxs)(\"div\",{className:\"msg sys\",children:[(0,d.jsx)(\"b\",{children:\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),\" \",u.notice||\"\\u0645\\u0631\\u062D\\u0628\\u064B\\u0627 \\u0628\\u0643\\u0645. \\u0627\\u062D\\u062A\\u0631\\u0645\\u0648\\u0627 \\u0627\\u0644\\u062C\\u0645\\u064A\\u0639 \\u0648\\u0627\\u0633\\u062A\\u0645\\u062A\\u0639\\u0648\\u0627.\"]}),u.chat.map((T,R)=>{let Ct=Bt(T.id),bt=Ct&&Ct.rk>=0?Ct.rk:-1;return T.sys?(0,d.jsxs)(\"div\",{className:`msg join r${bt}`,children:[Ct&&(0,d.jsx)($l,{n:Ct.lv}),\" \",(0,d.jsx)(\"b\",{children:T.name}),\" \",T.text,\" \\u{1F44B}\"]},R):(0,d.jsxs)(\"div\",{className:`msg ${bt>=4?\"cb\"+bt:\"\"}`,children:[Ct&&(0,d.jsx)($l,{n:Ct.lv}),\" \",(0,d.jsx)(\"b\",{className:bt>=0?\"nm\"+bt:\"\",children:T.name}),\" \",T.text]},R)})]}),(0,d.jsx)(\"div\",{className:\"fxline\",children:M.map(T=>(0,d.jsxs)(\"div\",{className:\"fxrow\",children:[T.g.e,\" \",(0,d.jsx)(\"b\",{children:T.fromName}),\" \\u0623\\u0631\\u0633\\u0644 \\u0625\\u0644\\u0649 \",(0,d.jsx)(\"b\",{children:T.toName}),\" \\xD7\",T.qty]},T.key))}),M.filter(T=>T.g.tier>=2).slice(-1).map(T=>(0,d.jsxs)(\"div\",{className:`fxbig t${T.g.tier}`,\"aria-hidden\":\"true\",children:[(0,d.jsx)(\"span\",{children:T.g.e}),T.g.tier===3&&(0,d.jsx)(\"small\",{children:T.g.n})]},T.key)),M.filter(T=>T.g.tier===1).slice(-3).map(T=>(0,d.jsx)(\"div\",{className:\"fxsm\",\"aria-hidden\":\"true\",children:T.g.e},T.key)),(0,d.jsxs)(\"footer\",{className:\"rbar\",children:[(0,d.jsx)(\"button\",{className:\"gbtn\",onClick:()=>h({k:\"gift\",to:u.stage.filter(T=>T!==a.id)[0]||\"all\"}),\"aria-label\":\"\\u0647\\u062F\\u064A\\u0629\",children:Tl(Ja.gift)}),(0,d.jsx)(\"button\",{className:\"rbtn\",onClick:()=>h({k:\"games\"}),\"aria-label\":\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\",children:Tl(Ja.game)}),(0,d.jsx)(\"button\",{className:`rbtn ${Je?\"on\":\"\"}`,onClick:()=>Pl(),\"aria-label\":\"\\u0627\\u0644\\u0645\\u0627\\u064A\\u0643\",children:Tl(Je?Ja.mic:Ja.micoff)}),(0,d.jsx)(\"form\",{className:\"grow row\",onSubmit:Wm,children:(0,d.jsx)(\"input\",{\"aria-label\":\"\\u0631\\u0633\\u0627\\u0644\\u0629\",value:f,maxLength:300,onChange:T=>s(T.target.value),placeholder:\"\\u0627\\u062F\\u062E\\u0644 \\u0627\\u0644\\u0646\\u0635 \\u0647\\u0646\\u0627\"})})]}),b&&(0,d.jsx)(\"div\",{className:\"scrim\",onClick:yt}),b?.k===\"info\"&&(0,d.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":\"\\u0645\\u0639\\u0644\\u0648\\u0645\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:[(0,d.jsx)(\"div\",{className:\"grab\"}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"h2\",{className:\"grow\",children:\"\\u0645\\u0639\\u0644\\u0648\\u0645\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,d.jsx)(\"button\",{className:\"rbtn\",onClick:yt,children:\"\\u2715\"})]}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"div\",{className:\"roomicon\",children:u.name[0]}),(0,d.jsxs)(\"div\",{className:\"grow\",children:[(0,d.jsx)(\"b\",{children:u.name}),(0,d.jsxs)(\"div\",{className:\"muted\",children:[\"ID: \",u.id,\" \\xB7 \\u0645\\u0633\\u062A\\u0648\\u0649 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \",u.level]})]})]}),(0,d.jsx)(\"b\",{children:\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0648\\u0627\\u0644\\u0645\\u0634\\u0631\\u0641\\u0648\\u0646\"}),(0,d.jsx)(\"div\",{className:\"row\",style:{flexWrap:\"wrap\"},children:[u.ownerId,...u.mods].map(T=>{let R=Bt(T);return(0,d.jsxs)(\"span\",{className:\"chip\",children:[R?R.name:\"\\u2014\",\" \\xB7 \",T===u.ownerId?\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643\":\"\\u0645\\u0634\\u0631\\u0641\"]},T)})}),(0,d.jsx)(\"b\",{children:\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),Tt?(0,d.jsx)(Ag,{value:u.notice,onSave:T=>E({t:\"set-notice\",text:T})}):(0,d.jsx)(\"p\",{className:\"muted\",children:u.notice||\"\\u2014\"}),Tt&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(\"b\",{children:\"\\u062E\\u0644\\u0641\\u064A\\u0629 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,d.jsx)(\"div\",{className:\"bgs\",children:wu.map((T,R)=>(0,d.jsx)(\"button\",{className:`bgp ${u.bg===R?\"on\":\"\"}`,style:{background:T},\"aria-label\":`\\u062E\\u0644\\u0641\\u064A\\u0629 ${R+1}`,onClick:()=>E({t:\"set-bg\",bg:R})},R))})]}),pt===\"owner\"&&(0,d.jsx)(Mg,{state:u,lv:Vm?.lv||1,send:E})]}),b?.k===\"games\"&&(0,d.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":\"\\u062A\\u0628\\u062F\\u064A\\u0644 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:[(0,d.jsx)(\"div\",{className:\"grab\"}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"h2\",{className:\"grow\",children:\"\\u062A\\u0628\\u062F\\u064A\\u0644 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,d.jsx)(\"button\",{className:\"rbtn\",onClick:yt,children:\"\\u2715\"})]}),!Tt&&(0,d.jsx)(\"p\",{className:\"muted\",children:\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0623\\u0648 \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641 \\u0641\\u0642\\u0637 \\u064A\\u063A\\u064A\\u0651\\u0631 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\"}),(0,d.jsxs)(\"div\",{className:\"grid2\",children:[(0,d.jsxs)(\"button\",{className:\"tile\",disabled:!Tt||!!u.game,onClick:()=>{E({t:\"lobby-close\"}),yt()},children:[(0,d.jsx)(\"b\",{children:\"\\u063A\\u0631\\u0641\\u0629 \\u062F\\u0631\\u062F\\u0634\\u0629\"}),(0,d.jsx)(\"span\",{className:\"muted\",children:\"\\u0635\\u0648\\u062A \\u0648\\u062F\\u0631\\u062F\\u0634\\u0629\"})]}),(0,d.jsxs)(\"button\",{className:\"tile\",disabled:!Tt||!!u.game,onClick:()=>{E({t:\"lobby-open\",size:4}),yt()},children:[(0,d.jsx)(\"b\",{children:\"\\u{1F3B2} \\u0644\\u0648\\u062F\\u0648\"}),(0,d.jsx)(\"span\",{className:\"muted\",children:\"\\u0644\\u0627\\u0639\\u0628\\u0627\\u0646 \\u0623\\u0648 \\u0623\\u0631\\u0628\\u0639\\u0629\"})]}),[\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u0628\\u0644\\u0648\\u062A\",\"\\u0643\\u064A\\u0631\\u0645\",\"\\u062F\\u0648\\u0645\\u064A\\u0646\\u0648\",\"\\u0645\\u0627\\u0641\\u064A\\u0627\"].map(T=>(0,d.jsxs)(\"button\",{className:\"tile\",disabled:!0,style:{opacity:.5},children:[(0,d.jsx)(\"b\",{children:T}),(0,d.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},T))]}),u.game&&(0,d.jsx)(\"p\",{className:\"muted\",children:\"\\u0623\\u0646\\u0647\\u0650 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629 \\u0627\\u0644\\u062C\\u0627\\u0631\\u064A\\u0629 \\u0623\\u0648\\u0644\\u064B\\u0627.\"})]}),b?.k===\"seat\"&&(0,d.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":`\\u0645\\u0642\\u0639\\u062F ${b.n}`,children:[(0,d.jsx)(\"div\",{className:\"grab\"}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsxs)(\"h2\",{className:\"grow\",children:[\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \",b.n]}),(0,d.jsx)(\"button\",{className:\"rbtn\",onClick:yt,children:\"\\u2715\"})]}),!b.locked&&!Je&&(0,d.jsx)(\"button\",{className:\"btn primary\",onClick:()=>{yt(),Pl(b.n)},children:\"\\u0627\\u0635\\u0639\\u062F \\u0625\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:b.locked?\"seat-unlock\":\"seat-lock\",seat:b.n}),yt()},children:b.locked?\"\\u{1F513} \\u0627\\u0641\\u062A\\u062D \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\":\"\\u{1F512} \\u0627\\u0642\\u0641\\u0644 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\"})]}),j&&(0,d.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":j.name,children:[(0,d.jsx)(\"div\",{className:\"grab\"}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"h2\",{className:\"grow\",children:j.name}),(0,d.jsx)(\"button\",{className:\"rbtn\",onClick:yt,children:\"\\u2715\"})]}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(pa,{name:j.name,rk:j.rk,src:ma(j),size:64}),(0,d.jsxs)(\"div\",{className:\"grow\",children:[(0,d.jsx)($l,{n:j.lv}),\" \",(0,d.jsx)(\"span\",{className:\"pill\",children:ku(j.rk)}),(0,d.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641: \",j.pid]})]})]}),j.id!==a.id&&(0,d.jsx)(\"button\",{className:\"btn primary\",onClick:()=>h({k:\"gift\",to:j.id}),children:\"\\u{1F381} \\u0623\\u0631\\u0633\\u0644 \\u0647\\u062F\\u064A\\u0629\"}),Tt&&j.id!==a.id&&!u.stage.includes(j.id)&&(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:\"mic-invite\",target:j.id}),yt(),n(\"\\u0623\\u064F\\u0631\\u0633\\u0644\\u062A \\u0627\\u0644\\u062F\\u0639\\u0648\\u0629.\")},children:\"\\u{1F399}\\uFE0F \\u062F\\u0639\\u0648\\u0629 \\u0644\\u0644\\u0645\\u0627\\u064A\\u0643\"}),Tt&&u.stage.includes(j.id)&&j.id!==a.id&&u.pos[j.id]>0&&(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:\"seat-lock\",seat:u.pos[j.id]}),yt()},children:\"\\u{1F512} \\u0623\\u0646\\u0632\\u0644\\u0647 \\u0648\\u0627\\u0642\\u0641\\u0644 \\u0645\\u0642\\u0639\\u062F\\u0647\"}),Tt&&u.stage.includes(j.id)&&j.id!==a.id&&(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:\"stage-remove\",target:j.id}),yt()},children:\"\\u0623\\u0646\\u0632\\u0644\\u0647 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\"}),j.id===a.id&&Je&&(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{Pl(),yt()},children:\"\\u0627\\u0646\\u0632\\u0644 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\"}),Tt&&j.id!==a.id&&j.id!==u.ownerId&&(0,d.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{E({t:\"kick\",target:j.id,minutes:10}),yt()},children:\"\\u0637\\u0631\\u062F 10 \\u062F\\u0642\\u0627\\u0626\\u0642\"}),pt===\"owner\"&&j.id!==a.id&&(0,d.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{confirm(\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645 \\u0644\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0634\\u062E\\u0635\\u061F\")&&(E({t:\"kick\",target:j.id,minutes:\"perm\"}),yt())},children:\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645\"}),pt===\"owner\"&&j.id!==a.id&&(u.mods.includes(j.id)?(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:\"mod-remove\",target:j.id}),yt()},children:\"\\u0625\\u0632\\u0627\\u0644\\u0629 \\u0627\\u0644\\u0625\\u0634\\u0631\\u0627\\u0641\"}):(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:\"mod-add\",target:j.id}),yt()},children:\"\\u0627\\u062C\\u0639\\u0644\\u0647 \\u0645\\u0634\\u0631\\u0641\\u064B\\u0627\"}))]}),b?.k===\"gift\"&&(0,d.jsx)(Og,{state:u,user:a,pearls:N,to:b.to,close:yt,send:E,charge:()=>h({k:\"charge\"})}),b?.k===\"charge\"&&(0,d.jsx)(_g,{user:a,close:()=>{h({k:\"gift\",to:\"all\"}),_()}}),y&&(0,d.jsx)(\"div\",{className:\"modal\",role:\"dialog\",children:(0,d.jsxs)(\"div\",{className:\"card\",style:{display:\"grid\",gap:10,background:\"var(--color-surface)\"},children:[(0,d.jsxs)(\"b\",{children:[\"\\u062A\\u0645\\u062A \\u062F\\u0639\\u0648\\u062A\\u0643 \\u0644\\u0644\\u0635\\u0639\\u0648\\u062F \\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643 (\",y,\")\\u060C \\u0647\\u0644 \\u0623\\u0646\\u062A \\u0645\\u0648\\u0627\\u0641\\u0642\\u061F\"]}),(0,d.jsx)(\"button\",{className:\"btn primary\",onClick:()=>{z(null),Pl()},children:\"\\u062A\\u0623\\u0643\\u064A\\u062F\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>z(null),children:\"\\u0631\\u0641\\u0636\"})]})}),i&&(0,d.jsx)(\"div\",{className:\"toast\",role:\"alert\",children:i})]})}function Ag({value:t,onSave:a}){let[l,e]=(0,J.useState)(t||\"\");return(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"input\",{\"aria-label\":\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",value:l,maxLength:200,onChange:n=>e(n.target.value)}),(0,d.jsx)(\"button\",{className:\"btn primary\",onClick:()=>a(l),children:\"\\u062D\\u0641\\u0638\"})]})}function Mg({state:t,lv:a,send:l}){let[e,n]=(0,J.useState)(\"\");return a<10?(0,d.jsxs)(\"p\",{className:\"muted\",children:[\"\\xAB\\u0627\\u0644\\u062D\\u0641\\u0644\\u0627\\u062A\\xBB: \\u0625\\u0642\\u0627\\u0645\\u0629 \\u062D\\u0641\\u0644\\u0629 \\u062F\\u0627\\u062E\\u0644 \\u063A\\u0631\\u0641\\u062A\\u0643 \\u062A\\u062A\\u0637\\u0644\\u0628 \\u0645\\u0633\\u062A\\u0648\\u0649 10 \\u0641\\u0645\\u0627 \\u0641\\u0648\\u0642 (\\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \",a,\").\"]}):t.party?(0,d.jsxs)(\"div\",{className:\"card\",children:[(0,d.jsxs)(\"b\",{children:[\"\\u062D\\u0641\\u0644\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629: \",t.party.title]}),(0,d.jsx)(\"button\",{className:\"btn danger\",style:{marginTop:8},onClick:()=>l({t:\"party-end\"}),children:\"\\u0625\\u0646\\u0647\\u0627\\u0621 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\"})]}):(0,d.jsxs)(\"div\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,d.jsx)(\"b\",{children:\"\\u0625\\u0642\\u0627\\u0645\\u0629 \\u062D\\u0641\\u0644\\u0629\"}),(0,d.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\",placeholder:\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\",maxLength:40,value:e,onChange:i=>n(i.target.value)}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"button\",{className:\"btn primary grow\",onClick:()=>l({t:\"party-start\",title:e,minutes:0}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0622\\u0646\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>l({t:\"party-start\",title:e,minutes:30}),children:\"\\u0628\\u0639\\u062F 30 \\u062F\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>l({t:\"party-start\",title:e,minutes:60}),children:\"\\u0628\\u0639\\u062F \\u0633\\u0627\\u0639\\u0629\"})]}),t.plan&&(0,d.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0645\\u062C\\u062F\\u0648\\u0644\\u0629: \",t.plan.title]})]})}function Og({state:t,user:a,pearls:l,to:e,close:n,send:i,charge:u}){let[c,f]=(0,J.useState)(0),[s,b]=(0,J.useState)(\"rose\"),[h,p]=(0,J.useState)(1),[v,N]=(0,J.useState)(e),S=Ke.filter(z=>!c||z.tier===c),M=t.stage.filter(z=>z!==a.id),g=t.members.filter(z=>z.id!==a.id).map(z=>z.id),r=M.length?M:g.length?g:[a.id],m=z=>t.members.find(O=>O.id===z)?.name||\"\\u061F\",y=Ke.find(z=>z.id===s);return(0,d.jsxs)(\"div\",{className:\"sheet dark\",role:\"dialog\",\"aria-label\":\"\\u0625\\u0631\\u0633\\u0627\\u0644 \\u0647\\u062F\\u064A\\u0629\",children:[(0,d.jsx)(\"div\",{className:\"grab\"}),(0,d.jsxs)(\"div\",{className:\"row\",style:{overflowX:\"auto\"},children:[(0,d.jsx)(\"span\",{className:\"muted\",children:\"\\u0625\\u0644\\u0649\"}),(0,d.jsx)(\"button\",{className:`rcp ${v===\"all\"?\"on\":\"\"}`,onClick:()=>N(\"all\"),children:\"\\u0627\\u0644\\u0643\\u0644\"}),r.map(z=>(0,d.jsxs)(\"button\",{className:`rcp ${v===z?\"on\":\"\"}`,onClick:()=>N(z),children:[(0,d.jsx)(pa,{name:m(z),size:36,rk:t.members.find(O=>O.id===z)?.rk,src:ma(t.members.find(O=>O.id===z))}),(0,d.jsx)(\"small\",{children:m(z)})]},z))]}),(0,d.jsx)(\"div\",{className:\"seg4\",style:{gridTemplateColumns:\"repeat(4,1fr)\"},children:[\"\\u0634\\u0627\\u0626\\u0639\",\"\\u0628\\u0633\\u064A\\u0637\\u0629\",\"\\u0645\\u062A\\u0648\\u0633\\u0637\\u0629\",\"\\u0643\\u0628\\u064A\\u0631\\u0629\"].map((z,O)=>(0,d.jsx)(\"button\",{className:c===O?\"on\":\"\",onClick:()=>f(O),children:z},z))}),(0,d.jsx)(\"div\",{className:\"ggrid\",children:S.map(z=>(0,d.jsxs)(\"button\",{className:`gi ${s===z.id?\"on\":\"\"}`,onClick:()=>b(z.id),children:[(0,d.jsx)(\"span\",{style:{fontSize:34},children:z.e}),(0,d.jsx)(\"b\",{children:z.n}),(0,d.jsxs)(\"span\",{className:\"muted\",children:[z.p,\" \\u{1F48E}\"]}),z.tier===3&&(0,d.jsx)(\"i\",{className:\"tag\",children:\"\\u0643\\u0628\\u064A\\u0631\\u0629\"})]},z.id))}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsxs)(\"button\",{className:\"btn primary\",disabled:!v||v!==\"all\"&&!r.includes(v)||!r.length,onClick:()=>i({t:\"gift\",gift:s,to:v,qty:h}),children:[\"\\u0625\\u0631\\u0633\\u0627\\u0644 \",y.e]}),(0,d.jsx)(\"select\",{\"aria-label\":\"\\u0627\\u0644\\u0643\\u0645\\u064A\\u0629\",value:h,onChange:z=>p(Number(z.target.value)),className:\"qty\",children:[1,5,10,20,50].map(z=>(0,d.jsx)(\"option\",{value:z,children:z},z))}),(0,d.jsx)(\"span\",{className:\"grow\"}),(0,d.jsxs)(\"button\",{className:\"btn\",onClick:u,children:[\"\\u0634\\u062D\\u0646 \\u2039 \",l,\" \\u{1F48E}\"]})]}),r.length===1&&r[0]===a.id&&(0,d.jsx)(\"p\",{className:\"muted\",children:\"\\u0623\\u0646\\u062A \\u0648\\u062D\\u062F\\u0643 \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\\u060C \\u0627\\u0644\\u0647\\u062F\\u064A\\u0629 \\u062A\\u064F\\u0631\\u0633\\u0644 \\u0644\\u0646\\u0641\\u0633\\u0643 \\u0644\\u0644\\u062A\\u062C\\u0631\\u0628\\u0629.\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:n,children:\"\\u0625\\u063A\\u0644\\u0627\\u0642\"})]})}function _g({user:t,close:a}){let[l,e]=(0,J.useState)(\"\"),n=async i=>{try{await mt(\"/api/wallet/charge\",t,{amount:i}),e(`\\u062A\\u0645 \\u0634\\u062D\\u0646 ${i.toLocaleString(\"en\")} (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A)`)}catch{e(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return(0,d.jsxs)(\"div\",{className:\"sheet dark\",role:\"dialog\",\"aria-label\":\"\\u0634\\u062D\\u0646\",children:[(0,d.jsx)(\"div\",{className:\"grab\"}),(0,d.jsx)(\"h2\",{children:\"\\u0634\\u062D\\u0646 \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626 (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A: \\u0628\\u0644\\u0627 \\u0645\\u0627\\u0644 \\u062D\\u0642\\u064A\\u0642\\u064A)\"}),(0,d.jsx)(\"div\",{className:\"grid3\",children:Ru.map(i=>(0,d.jsxs)(\"button\",{className:\"tile\",onClick:()=>n(i),children:[(0,d.jsx)(\"span\",{children:\"\\u{1F48E}\"}),(0,d.jsx)(\"b\",{children:i.toLocaleString(\"en\")})]},i))}),l&&(0,d.jsx)(\"p\",{role:\"status\",children:l}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:a,children:\"\\u0631\\u062C\\u0648\\u0639\"})]})}function Cg({lobby:t,user:a,canMod:l,nameOf:e,send:n}){let i=t.size===2?[0,2]:[0,1,2,3],u=t.seats.findIndex(c=>c===a.id);return(0,d.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12,margin:\"0 12px\"},\"aria-label\":\"\\u062A\\u062C\\u0647\\u064A\\u0632 \\u0644\\u0648\\u062F\\u0648\",children:[(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"h2\",{className:\"grow\",children:\"\\u0644\\u0648\\u062F\\u0648\"}),l&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"lobby-open\",size:t.size===2?4:2}),children:t.size===2?\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 4 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\":\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\"}),(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"lobby-close\"}),children:\"\\u0625\\u0644\\u063A\\u0627\\u0621\"})]})]}),(0,d.jsx)(\"div\",{className:\"stage\",children:i.map(c=>{let f=t.seats[c];return(0,d.jsxs)(\"button\",{className:\"seat\",disabled:!!f&&f!==a.id,onClick:()=>f===a.id?n({t:\"stand\"}):!f&&n({t:\"sit\",seat:c}),children:[(0,d.jsx)(\"span\",{className:`avatar ${f?\"\":\"empty\"}`,style:{borderColor:Il[c]},children:f?e(f)[0]:\"+\"}),(0,d.jsx)(\"span\",{children:Bu[c]}),(0,d.jsx)(\"span\",{className:\"muted\",children:f?e(f):\"\\u0627\\u062C\\u0644\\u0633\"})]},c)})}),l&&(0,d.jsx)(\"button\",{className:\"btn primary\",disabled:i.some(c=>!t.seats[c]),onClick:()=>n({t:\"start\"}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0644\\u0639\\u0628\"}),!l&&(0,d.jsxs)(\"p\",{className:\"muted\",children:[\"\\u064A\\u0646\\u062A\\u0638\\u0631 \\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0623\\u0648 \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641 \\u0628\\u062F\\u0621 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629\",u>=0?\" \\u2014 \\u0623\\u0646\\u062A \\u062C\\u0627\\u0644\\u0633.\":\".\"]})]})}function Dg({state:t,user:a,canMod:l,nameOf:e,send:n}){let{game:i}=t,u=i.engine,c=i.players[u.turn]===a.id;return(0,d.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12,margin:\"0 12px\"},\"aria-label\":\"\\u0644\\u0639\\u0628\\u0629 \\u0644\\u0648\\u062F\\u0648\",children:[(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"h2\",{className:\"grow\",children:u.winner!==null?`\\u0641\\u0627\\u0632 ${e(i.players[u.winner])}`:`\\u062F\\u0648\\u0631 ${e(i.players[u.turn])} (${Bu[u.turn]})`}),l&&(0,d.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"end-game\"}),children:\"\\u0625\\u0646\\u0647\\u0627\\u0621\"})]}),(0,d.jsx)(Uo,{game:i,me:a.id,onMove:f=>n({t:\"move\",pawn:f})}),(0,d.jsxs)(\"div\",{className:\"row\",children:[(0,d.jsx)(\"div\",{className:\"dice\",\"aria-label\":\"\\u0627\\u0644\\u0646\\u0631\\u062F\",children:u.dice??i.last??\"\\xB7\"}),(0,d.jsx)(\"button\",{className:\"btn primary\",disabled:!c||u.phase!==\"roll\",onClick:()=>n({t:\"roll\"}),children:\"\\u0627\\u0631\\u0645\\u0650 \\u0627\\u0644\\u0646\\u0631\\u062F\"}),(0,d.jsx)(\"span\",{className:\"muted\",children:c&&u.phase===\"move\"?\"\\u0627\\u062E\\u062A\\u0631 \\u0642\\u0637\\u0639\\u0629 \\u0644\\u0644\\u062A\\u062D\\u0631\\u064A\\u0643\":c&&u.phase===\"roll\"?\"\\u062F\\u0648\\u0631\\u0643\":\"\"})]})]})}var Yu=gt(wt(),1);function Ro(){let[t,a]=(0,qu.useState)(In),[l,e]=(0,qu.useState)(null),[n,i]=(0,qu.useState)(\"\"),u=c=>{i(c),setTimeout(()=>i(\"\"),3500)};return t.name?l?(0,Yu.jsx)(Ho,{id:l,user:t,onExit:()=>e(null),onJump:e,say:u,toast:n}):(0,Yu.jsx)(qm,{user:t,setUser:a,onOpen:e,say:u,toast:n}):(0,Yu.jsx)(Mo,{onDone:a})}var Zm=gt(wt(),1);(0,Lm.createRoot)(document.getElementById(\"root\")).render((0,Zm.jsx)(Ro,{}));})();\n/*! Bundled license information:\n\nscheduler/cjs/scheduler.production.js:\n  (**\n   * @license React\n   * scheduler.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react.production.js:\n  (**\n   * @license React\n   * react.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom.production.js:\n  (**\n   * @license React\n   * react-dom.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom-client.production.js:\n  (**\n   * @license React\n   * react-dom-client.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react-jsx-runtime.production.js:\n  (**\n   * @license React\n   * react-jsx-runtime.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n*/\n","/app.css":":root{--color-bg: #0b0a1f;--color-bg-glow: #2a1b6b;--color-surface: #17153a;--color-surface-raised: #221f52;--color-border: #38347f;--color-border-input: #8f8bdc;--color-text: #f6f5ff;--color-text-muted: #b9b6e6;--color-accent: #ff7a59;--color-accent-2: #ffc145;--color-on-accent: #220a04;--color-danger: #ff8fa3;--color-on-danger: #2d0712;--color-success: #5ee6a8;--color-warning: #ffc145;--color-board: #120f33;--color-board-lane: #27235f;--color-player-red: #ff5d73;--color-player-green: #36e0a0;--color-player-yellow: #ffd23f;--color-player-blue: #5b8cff;--gradient-app: radial-gradient(120% 60% at 50% -10%, var(--color-bg-glow) 0%, var(--color-bg) 70%);--gradient-accent: linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%);--gradient-hero: linear-gradient(135deg, #3b2bb0 0%, #7a2fd0 55%, #d1479b 100%);--font-sans: \"IBM Plex Sans Arabic\", \"Tajawal\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif;--font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;--text-xs-size: 12px;--text-xs-line: 18px;--text-xs-weight: 500;--text-sm-size: 14px;--text-sm-line: 22px;--text-sm-weight: 400;--text-base-size: 16px;--text-base-line: 26px;--text-base-weight: 400;--text-lg-size: 20px;--text-lg-line: 30px;--text-lg-weight: 700;--text-xl-size: 28px;--text-xl-line: 38px;--text-xl-weight: 800;--text-display-size: 40px;--text-display-line: 52px;--text-display-weight: 800;--space-0: 0px;--space-1: 4px;--space-2: 8px;--space-3: 12px;--space-4: 16px;--space-5: 24px;--space-6: 32px;--space-7: 48px;--space-8: 64px;--radius-sm: 10px;--radius-md: 16px;--radius-lg: 24px;--radius-xl: 32px;--radius-pill: 999px;--shadow-card: 0 1px 0 rgba(255,255,255,.06) inset, 0 8px 24px rgba(4,3,20,.45);--shadow-pop: 0 20px 48px rgba(4,3,20,.6);--shadow-glow: 0 8px 28px rgba(255,122,89,.35);--motion-fast: .12s;--motion-base: .22s;--motion-ease: cubic-bezier(.2,.8,.2,1);--motion-pawn-step: .18s;--layout-max-width: 480px;--layout-header: 64px;--layout-tab-bar: 72px;--layout-tap-min: 44px;--layout-safe-bottom: env(safe-area-inset-bottom)}html{direction:rtl}body{background:var(--color-bg) var(--gradient-app) no-repeat;color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-base-size);line-height:var(--text-base-line)}:focus-visible{outline:2px solid var(--color-accent);outline-offset:2px}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:var(--gradient-app);color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-sm-size);line-height:var(--text-sm-line)}button,input{font:inherit;color:inherit}.app{max-width:480px;margin:0 auto;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-4);min-height:100vh}h1,h2,h3{margin:0}h1{font-size:var(--text-xl-size);line-height:var(--text-xl-line);font-weight:800}h2{font-size:var(--text-lg-size);font-weight:700}.card{background:#221f529e;border:1px solid rgba(143,139,220,.22);border-radius:var(--radius-lg);padding:var(--space-4);box-shadow:var(--shadow-card)}.btn{min-height:44px;padding:0 var(--space-4);border-radius:var(--radius-pill);border:1px solid rgba(255,255,255,.14);background:#ffffff1a;cursor:pointer;font-weight:600}.btn.primary{background:var(--gradient-accent);color:var(--color-on-accent);border:0;font-weight:700}.btn.danger{color:var(--color-danger)}.btn:disabled{opacity:.5;cursor:not-allowed}.btn:focus-visible,input:focus-visible,[role=button]:focus-visible{outline:3px solid var(--color-accent-2);outline-offset:2px}input{min-height:44px;width:100%;padding:0 var(--space-4);border-radius:var(--radius-md);border:1px solid var(--color-border-input);background:var(--color-surface)}.row{display:flex;align-items:center;gap:var(--space-3)}.grow{flex-grow:1;min-width:0}.muted{color:var(--color-text-muted);font-size:var(--text-xs-size)}.pill{font-size:11px;font-weight:700;padding:1px 8px;border-radius:var(--radius-pill);background:#ffc1452e;color:var(--color-warning)}.pill.mod{background:#5b8cff33;color:#8fb0ff}.toast{position:fixed;bottom:16px;inset-inline:16px;max-width:448px;margin:auto;background:var(--color-danger);color:var(--color-on-danger);border-radius:var(--radius-md);padding:12px 16px;font-weight:600}.stage{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--space-3);text-align:center}.seat{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:84px;font-size:12px;background:none;border:0;cursor:pointer}.avatar{width:52px;height:52px;border-radius:50%;background:var(--color-surface-raised);border:2px solid var(--color-border);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px}.avatar.speaking{border-color:var(--color-success);box-shadow:0 0 0 3px #5ee6a84d}.avatar.empty{border-style:dashed;color:var(--color-text-muted)}.chat{max-height:180px;overflow:auto;display:flex;flex-direction:column;gap:6px}.board{width:100%;height:auto;display:block;border-radius:var(--radius-lg)}.pulse{animation:pulse 1s ease-in-out infinite}@keyframes pulse{50%{r:.62;opacity:.4}}@media(prefers-reduced-motion:reduce){.pulse{animation:none}}.dice{width:64px;height:64px;border-radius:var(--radius-md);background:#fff;color:#111;font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center}.skeleton{height:64px;border-radius:var(--radius-lg);background:linear-gradient(90deg,#ffffff0d,#ffffff1f,#ffffff0d)}.tabbar{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);background:#17153aeb;backdrop-filter:blur(12px);border-top:1px solid rgba(143,139,220,.25);padding:6px 4px calc(6px + env(safe-area-inset-bottom));z-index:5}.tab{background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:52px;color:var(--color-text-muted);font-size:11px;cursor:pointer;border-radius:12px}.tab.on{color:var(--color-warning);font-weight:700}.tab:focus-visible{outline:3px solid var(--color-accent-2)}.btn.big{min-height:52px;font-size:16px}.rail{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}.trend{flex:0 0 150px;text-align:start;display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:20px;background:#221f529e;border:1px solid rgba(143,139,220,.22);cursor:pointer}.trend.first{background:linear-gradient(160deg,#3b2bb0,#7a2fd0)}.trend .pill{align-self:flex-start}.roomicon{width:48px;height:48px;border-radius:16px;background:linear-gradient(160deg,#ff5d73,#ff9a5a);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;flex-shrink:0;color:#fff}.roomcard.top{border-color:#ffc14580}.menuitem{cursor:pointer;min-height:56px;width:100%;text-align:start}.seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#ffffff0f;padding:4px;border-radius:999px}.seg button{min-height:40px;border:0;border-radius:999px;background:none;cursor:pointer;font-weight:600}.seg button.on{background:var(--gradient-accent);color:var(--color-on-accent)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.seg4{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#ffffff0f;padding:4px;border-radius:999px}.seg4 button{min-height:40px;border:0;border-radius:999px;background:none;cursor:pointer;font-weight:600}.seg4 button.on{background:var(--gradient-accent);color:var(--color-on-accent)}.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tile{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px;border-radius:20px;background:#221f529e;border:1px solid rgba(143,139,220,.22);cursor:pointer;text-align:center;min-height:96px;justify-content:center}.tile .roomicon{width:44px;height:44px}.tile.game{min-height:120px}.menuitem.gold{border-color:#ffc14580;background:#ffc14514}.roomscreen{max-width:480px;margin:0 auto;min-height:100vh;display:flex;flex-direction:column;gap:10px;padding:10px 0 84px;position:relative;overflow-x:hidden}.rtop{display:flex;align-items:center;gap:8px;padding:0 12px}.rbtn{min-width:44px;min-height:44px;border-radius:14px;border:0;background:#ffffff24;font-size:20px;cursor:pointer;color:#fff}.rbtn.on{background:#5ee6a84d}.rinfo{display:flex;flex-direction:column;align-items:flex-start;background:#ffffff1f;border:0;border-radius:16px;padding:6px 12px;cursor:pointer;color:#fff;text-align:start}.chips{display:flex;gap:6px;padding:0 12px;flex-wrap:wrap}.chip{background:#0000004d;border-radius:999px;padding:4px 10px;font-size:12px;font-weight:600}.chip.gold{background:#ffc14540;color:var(--color-warning)}.seats{padding:0 8px;display:grid;gap:8px}.hostseat{display:flex;justify-content:center}.seatgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px 4px}.seat2{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:0;color:#fff;cursor:pointer;min-height:92px;font-size:12px}.sname{display:flex;align-items:center;gap:4px;max-width:84px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.hrt{font-size:11px;background:#0000004d;border-radius:999px;padding:0 8px}.seatbtn{background:#ffffff1f;font-size:22px}.seatbtn.lockd{opacity:.7}.lvb{font-size:10px;font-weight:800;background:#5b8cff;color:#fff;border-radius:999px;padding:0 6px}.rchat{margin:0 12px;display:flex;flex-direction:column;gap:6px;max-height:210px;overflow:auto;flex-grow:1}.msg{background:#00000059;border-radius:14px;padding:6px 10px;width:fit-content;max-width:92%}.msg.sys{background:#ffffff24}.rbar{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;display:flex;align-items:center;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));z-index:6}.rbar input{border-radius:999px;background:#ffffff29;border:0}.gbtn{width:48px;height:48px;border-radius:50%;border:0;font-size:22px;background:linear-gradient(135deg,#7a2fd0,#ff5d73,#ffc145);cursor:pointer}.scrim{position:fixed;inset:0;background:#00000080;z-index:8}.sheet{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;background:#f7f2fb;color:#2a1b3d;border-radius:28px 28px 0 0;padding:12px 16px 20px;display:grid;gap:10px;z-index:9;max-height:82vh;overflow:auto}.sheet.dark{background:#17153a;color:var(--color-text)}.sheet .muted{color:#7a6b8f}.sheet.dark .muted{color:var(--color-text-muted)}.sheet input,.sheet select{background:#fff;color:#2a1b3d;border:1px solid #cdbfe0}.sheet.dark input,.sheet.dark select{background:var(--color-surface);color:var(--color-text)}.sheet .btn{border:1px solid #cdbfe0;background:#fff;color:#2a1b3d}.sheet .btn.primary{background:var(--gradient-accent);color:var(--color-on-accent);border:0}.sheet.dark .btn{background:#ffffff1a;color:#fff;border-color:#ffffff24}.sheet .tile{background:#fff;border-color:#e3d8f0;color:#2a1b3d}.sheet.dark .tile{background:#ffffff0f;color:#fff}.sheet .card{background:#fff;border-color:#e3d8f0;box-shadow:none}.grab{width:40px;height:4px;border-radius:99px;background:#bba9d1;justify-self:center}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bgs{display:flex;gap:8px}.bgp{width:44px;height:44px;border-radius:12px;border:2px solid transparent;cursor:pointer}.bgp.on{border-color:#ffc145}.rcp{display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:1px solid transparent;border-radius:14px;padding:4px 8px;color:inherit;cursor:pointer;flex:0 0 auto;font-size:11px}.rcp.on{border-color:var(--color-warning);background:#ffc14526}.ggrid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.gi{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px;border-radius:14px;border:1px solid transparent;background:#ffffff0d;cursor:pointer;color:inherit;font-size:12px}.gi.on{border-color:var(--color-warning);background:#ffc1451f}.tag{position:absolute;top:2px;inset-inline-start:2px;font-size:9px;background:#7a2fd0;color:#fff;border-radius:6px;padding:0 4px;font-style:normal}.qty{min-height:44px;border-radius:12px;padding:0 8px;width:70px}.modal{position:fixed;inset:0;display:grid;place-items:center;background:#0000008c;z-index:12;padding:24px}.fxline{position:absolute;top:150px;inset-inline:12px;display:grid;gap:4px;pointer-events:none;z-index:7}.fxrow{background:#00000073;border-radius:999px;padding:4px 12px;width:fit-content;animation:slide .4s ease-out}@keyframes slide{0%{transform:translate(40px);opacity:0}}.fxsm{position:absolute;bottom:90px;inset-inline-start:50%;font-size:40px;pointer-events:none;z-index:7;animation:floatup 2.2s ease-out forwards}@keyframes floatup{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}to{transform:translateY(-320px) scale(1.2);opacity:0}}.fxbig{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;z-index:7;text-align:center}.fxbig span{font-size:120px;animation:pop 4s ease-out forwards;filter:drop-shadow(0 0 30px rgba(255,193,69,.8))}.fxbig.t3{background:radial-gradient(circle,rgba(255,193,69,.25),transparent 70%);animation:shake 7s ease-out forwards}.fxbig.t3 span{font-size:260px;animation:rise 7s ease-out forwards}.fxbig small{position:absolute;bottom:30%;font-size:28px;font-weight:800;color:#ffd23f;text-shadow:0 2px 12px #000}@keyframes pop{0%{transform:scale(.2);opacity:0}20%{transform:scale(1.2);opacity:1}80%{opacity:1}to{transform:scale(1);opacity:0}}@keyframes rise{0%{transform:translateY(60vh) scale(.3);opacity:0}25%{transform:translateY(0) scale(1.1);opacity:1}85%{opacity:1}to{transform:translateY(-10vh) scale(1.3);opacity:0}}@keyframes shake{0%,30%{transform:translate(0)}35%{transform:translate(-6px)}40%{transform:translate(6px)}45%{transform:translate(-4px)}50%,to{transform:none}}.bigbar{position:fixed;top:0;inset-inline:0;max-width:480px;margin:0 auto;z-index:20;border:0;background:linear-gradient(90deg,#7a2fd0,#ff5d73,#ffc145);color:#fff;font-weight:700;padding:8px 12px;cursor:pointer;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;animation:slide .4s}@media(prefers-reduced-motion:reduce){.fxsm,.fxbig span,.fxbig.t3,.spk{animation:none}}.bar{height:10px;border-radius:99px;background:#ffffff1f;overflow:hidden}.bar>i{display:block;height:100%;background:var(--gradient-accent)}.rankcard{border-radius:20px;padding:16px;border:1px solid rgba(255,255,255,.2);display:grid;gap:8px}.roomscreen{background-size:cover}.rtop{padding:6px 12px 0}.rinfo{background:linear-gradient(135deg,#ffffff38,#ffffff14);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:8px 14px;box-shadow:0 4px 18px #00000040}.rinfo b{font-size:16px}.rbtn{background:#ffffff29;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2);border-radius:50%;width:44px;height:44px;display:grid;place-items:center;padding:0}.rbtn svg{width:22px;height:22px}.chip{background:#00000059;backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.12)}.seats{gap:14px;padding:6px 10px}.seat2{gap:4px}.seat2 .avatar,.seat2 .seatbtn{box-shadow:0 6px 18px #00000059}.seatbtn{position:relative;background:radial-gradient(circle at 35% 30%,#ffffff59,#ffffff14 70%);border:1.5px solid rgba(255,255,255,.35)!important;border-style:solid!important;color:#fff;font-size:26px;font-weight:300;backdrop-filter:blur(6px)}.seatbtn.lockd{background:radial-gradient(circle at 35% 30%,#ffffff2e,#00000040 70%)}.sname{font-weight:600;text-shadow:0 1px 4px rgba(0,0,0,.6);font-size:12.5px}.hrt{background:#0006;border:1px solid rgba(255,255,255,.1);color:#ffd0e1}.hostseat .avatar{box-shadow:0 0 0 4px #ffc14540,0 10px 28px #0006}.msg{background:#0a082873;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:8px 12px}.msg.sys{background:linear-gradient(135deg,#fff3,#ffffff14)}.rbar{background:linear-gradient(0deg,rgba(8,6,30,.65),transparent)}.rbar input{background:#fff3;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2);color:#fff}.rbar input::placeholder{color:#ffffffb3}.gbtn{width:52px;height:52px;box-shadow:0 4px 18px #ff5d738c;display:grid;place-items:center;padding:0}.gbtn svg{width:26px;height:26px}.avatar{background:linear-gradient(145deg,#4b3fb5,#2a2370);color:#fff;border:2px solid rgba(255,255,255,.25)}.frame .avatar{border-width:0}.listeners{margin:0 12px;padding:8px 10px;border-radius:18px;background:#0a082866;backdrop-filter:blur(8px);display:grid;gap:4px}.lrow{display:flex;gap:10px;overflow-x:auto}.frame{position:relative;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;flex-shrink:0}.frame .avatar{border:0;background:#6a5aa8;color:#fff}.frsvg{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none;overflow:visible}.frame.sp .avatar{box-shadow:0 0 0 3px #5ee6a8b3}.spk{animation:tw 1.6s ease-in-out infinite}@keyframes tw{50%{opacity:.25}}.lobby{--color-text:#2b1a45;--color-text-muted:#7d6f95;--color-surface:#fff;--color-border-input:#ddd3ee;--color-warning:#b8860b;background:#f4effa;color:#2b1a45;min-height:100vh;max-width:480px;margin:0 auto;position:relative}body:has(.lobby){background:#f4effa}.lhead{background:linear-gradient(160deg,#5b1d6e,#3a0f55 60%,#2a0b45);color:#fff;padding:14px 16px 46px;border-radius:0 0 28px 28px}.lhead h1{color:#fff;font-size:20px}.lhead .muted{color:#d9c6ef}.lbody{padding:16px 14px 100px;margin-top:0;display:flex;flex-direction:column;gap:14px}.lobby .card{background:#fff;border:0;box-shadow:0 3px 14px #46146e1a;color:#2b1a45}.lobby .btn{background:#efe6fa;border:0;color:#4b2a73}.lobby .btn.primary{background:linear-gradient(90deg,#d1318f,#8a2be2);color:#fff}.lobby .btn.danger{color:#c62847}.lobby input{background:#fff;color:#2b1a45}.lobby .pill{background:#f6e3ff;color:#a02ab5}.lobby .pill.mod{background:#e4ecff;color:#3c5fc7}.lobby .tile{background:#fff;border:0;box-shadow:0 3px 12px #46146e1a;color:#2b1a45}.lobby .seg4,.lobby .seg{background:#ffffff29}.lobby .seg4 button,.lobby .seg button{color:#e9d9fb}.lobby .seg4 button.on,.lobby .seg button.on{background:#fff;color:#8a1f9e}.lobby .bar{background:#eadff7}.lobby h2{color:#3b1f5e;font-size:16px}.lobby .menuitem.gold{background:#fff6dc}.lobby .skeleton{background:#e9e0f5}.ltabs{display:flex;gap:6px;margin-top:10px}.ltabs button{flex:1;min-height:40px;border:0;border-radius:999px;background:#ffffff24;color:#f1defc;font-weight:700;cursor:pointer}.ltabs button.on{background:#fff;color:#8a1f9e}.lobby .tabbar{background:linear-gradient(180deg,#3a0f55,#240842);border-top:0;border-radius:22px 22px 0 0}.lobby .tab{color:#bfa3de}.lobby .tab.on{color:#fff;text-shadow:0 0 12px #ff5fd0}.lobby .tab.on svg{filter:drop-shadow(0 0 6px #ff5fd0)}.wchip{display:inline-flex;align-items:center;gap:6px;background:#ffffff29;border-radius:999px;padding:5px 12px;font-weight:800;color:#fff;border:0;cursor:pointer}.gcard{position:relative;border:0;border-radius:18px;min-height:120px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;font-weight:800;overflow:hidden;box-shadow:0 4px 14px #0000002e}.gcard .em{font-size:40px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.3))}.gcard.off{filter:saturate(.45) brightness(.95);cursor:default}.gcard .soon{position:absolute;top:6px;inset-inline-start:6px;background:#00000059;border-radius:999px;font-size:10px;padding:1px 8px}.rrow{display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:10px 12px;box-shadow:0 3px 12px #46146e1a;width:100%;border:0;text-align:start;cursor:pointer;color:#2b1a45}.rrow .ico{width:54px;height:54px;border-radius:16px;background:linear-gradient(160deg,#ff5d73,#a335d6);color:#fff;font-weight:800;font-size:22px;display:flex;align-items:center;justify-content:center;flex-shrink:0}.rrow.mine{background:linear-gradient(90deg,#fff,#fbeaff);outline:2px solid #e9b6ff}.hero{display:flex;align-items:center;gap:14px}.hero b{color:#fff}.idrow{display:inline-flex;align-items:center;gap:6px;background:#ffffff29;border-radius:999px;padding:2px 10px;font-size:12px;color:#fff;border:0;cursor:pointer}.lvbar{height:8px;border-radius:999px;background:#ffffff40;overflow:hidden}.lvbar i{display:block;height:100%;background:linear-gradient(90deg,#ffd54a,#ff7ad9)}.stat3{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;background:#fff;border-radius:18px;padding:12px;box-shadow:0 3px 14px #46146e1a}.stat3 b{display:block;font-size:20px}.mi{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:0 14px;min-height:56px;width:100%;border:0;cursor:pointer;color:#2b1a45;text-align:start;box-shadow:0 2px 10px #46146e14}.mi .mic{width:34px;height:34px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;background:#f3e6ff}.wj{background:linear-gradient(170deg,#2a1450,#14082e);color:#fff;border-radius:22px;padding:16px;display:flex;flex-direction:column;gap:12px}.wjtabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}.wjtabs button{flex:0 0 auto;padding:6px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:none;color:#cdb8ee;font-weight:700;cursor:pointer}.wjtabs button.on{background:var(--rc,#ffd54a);color:#2a1450;border-color:transparent}.pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.pv{position:relative;background:#ffffff14;border-radius:16px;padding:12px 6px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;min-height:104px}.pv .pi{font-size:30px}.pv.lock{opacity:.5}.pv.lock:after{content:\"\\1f512\";position:absolute;top:6px;inset-inline-end:8px;font-size:12px}.pv small{color:#cdb8ee;font-size:10px}.pv .live{font-size:10px;background:#2fd08a;color:#052;border-radius:999px;padding:0 8px;font-weight:700}.pv .soonb{font-size:10px;background:#5b8cff55;border-radius:999px;padding:0 8px}.msg.join{color:#ffe08a;opacity:.95}.msg.join.r0{color:#dfe6f5}.msg.join.r1{color:#ffb37a}.msg.join.r2{color:#6dffc2}.msg.join.r3{color:#8fb0ff}.msg.join.r4{color:#ffd54a;font-weight:800}.msg.join.r5{background:linear-gradient(90deg,#ff7ad9,#ffd54a);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}.nm0{color:#dfe6f5}.nm1{color:#ffb37a}.nm2{color:#6dffc2}.nm3{color:#8fb0ff}.nm4{color:#ffd54a}.nm5{color:#ff9be8}.cb4{border:1px solid #ffd54a;border-radius:12px;padding:2px 8px}.cb5{border:1px solid #ff9be8;border-radius:12px;padding:2px 8px;box-shadow:0 0 8px #ff7ad988}.frpick{display:flex;gap:10px;overflow-x:auto;padding:6px 2px}.frpick button{flex:0 0 auto;border:2px solid transparent;border-radius:16px;background:#f6effd;padding:8px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:#2b1a45}.frpick button.on{border-color:#a335d6}.frpick button:disabled{opacity:.4}.lobby .toast{bottom:84px}\n"};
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
  for (const col of ["banned integer not null default 0", "last_seen integer", "pearls integer not null default 0", "charged integer not null default 0", "sent integer not null default 0", "received integer not null default 0", "points integer not null default 0", "pub_id text", "id_changed integer", "avatar text", "avatar_v integer", "frame integer"]) {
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
var profileOf = (id) => {
  const p = db.profile(id);
  if (!p) return null;
  const admin = ADMINS.has(id);
  const xp = xpOf(p.sent, p.charged);
  const lv = Math.max(levelOf(xp), admin ? 10 : 1);
  const fam = db.familyOf(id);
  return { ...p, admin, xp, lv, lvFrom: xpForLevel(lv), lvTo: xpForLevel(lv + 1), rk: rankIdx(p.charged), shownRk: p.frame == null ? rankIdx(p.charged) : Math.min(p.frame, rankIdx(p.charged)), idMin: minIdLen(p.charged), family: fam ? { id: fam.id, name: fam.name } : null };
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
