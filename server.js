import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url); globalThis.__ASSETS__ = {"/index.html": "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<title>قيم بيس</title>\n<link href=\"https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">\n</head>\n<body><div id=\"root\"></div><link rel=\"stylesheet\" href=\"/app.css\"><script src=\"/app.js\"></script></body>\n</html>\n", "/app.js": "(()=>{var lp=Object.create;var Gf=Object.defineProperty;var ep=Object.getOwnPropertyDescriptor;var np=Object.getOwnPropertyNames;var ip=Object.getPrototypeOf,up=Object.prototype.hasOwnProperty;var Ta=(t,a)=>()=>{try{return a||t((a={exports:{}}).exports,a),a.exports}catch(l){throw a=0,l}};var cp=(t,a,l,e)=>{if(a&&typeof a==\"object\"||typeof a==\"function\")for(let n of np(a))!up.call(t,n)&&n!==l&&Gf(t,n,{get:()=>a[n],enumerable:!(e=ep(a,n))||e.enumerable});return t};var xt=(t,a,l)=>(l=t!=null?lp(ip(t)):{},cp(a||!t||!t.__esModule?Gf(l,\"default\",{value:t,enumerable:!0}):l,t));var Ff=Ta(ut=>{\"use strict\";function Vu(t,a){var l=t.length;t.push(a);t:for(;0<l;){var e=l-1>>>1,n=t[e];if(0<ii(n,a))t[e]=a,t[l]=n,l=e;else break t}}function Ea(t){return t.length===0?null:t[0]}function ci(t){if(t.length===0)return null;var a=t[0],l=t.pop();if(l!==a){t[0]=l;t:for(var e=0,n=t.length,i=n>>>1;e<i;){var u=2*(e+1)-1,c=t[u],o=u+1,r=t[o];if(0>ii(c,l))o<n&&0>ii(r,c)?(t[e]=r,t[o]=l,e=o):(t[e]=c,t[u]=l,e=u);else if(o<n&&0>ii(r,l))t[e]=r,t[o]=l,e=o;else break t}}return a}function ii(t,a){var l=t.sortIndex-a.sortIndex;return l!==0?l:t.id-a.id}ut.unstable_now=void 0;typeof performance==\"object\"&&typeof performance.now==\"function\"?(Qf=performance,ut.unstable_now=function(){return Qf.now()}):(Xu=Date,Xf=Xu.now(),ut.unstable_now=function(){return Xu.now()-Xf});var Qf,Xu,Xf,_a=[],al=[],op=1,fa=null,Ht=3,Ku=!1,Pe=!1,tn=!1,Ju=!1,Vf=typeof setTimeout==\"function\"?setTimeout:null,Kf=typeof clearTimeout==\"function\"?clearTimeout:null,Lf=typeof setImmediate<\"u\"?setImmediate:null;function ui(t){for(var a=Ea(al);a!==null;){if(a.callback===null)ci(al);else if(a.startTime<=t)ci(al),a.sortIndex=a.expirationTime,Vu(_a,a);else break;a=Ea(al)}}function Wu(t){if(tn=!1,ui(t),!Pe)if(Ea(_a)!==null)Pe=!0,ne||(ne=!0,ee());else{var a=Ea(al);a!==null&&$u(Wu,a.startTime-t)}}var ne=!1,an=-1,Jf=5,Wf=-1;function $f(){return Ju?!0:!(ut.unstable_now()-Wf<Jf)}function Lu(){if(Ju=!1,ne){var t=ut.unstable_now();Wf=t;var a=!0;try{t:{Pe=!1,tn&&(tn=!1,Kf(an),an=-1),Ku=!0;var l=Ht;try{a:{for(ui(t),fa=Ea(_a);fa!==null&&!(fa.expirationTime>t&&$f());){var e=fa.callback;if(typeof e==\"function\"){fa.callback=null,Ht=fa.priorityLevel;var n=e(fa.expirationTime<=t);if(t=ut.unstable_now(),typeof n==\"function\"){fa.callback=n,ui(t),a=!0;break a}fa===Ea(_a)&&ci(_a),ui(t)}else ci(_a);fa=Ea(_a)}if(fa!==null)a=!0;else{var i=Ea(al);i!==null&&$u(Wu,i.startTime-t),a=!1}}break t}finally{fa=null,Ht=l,Ku=!1}a=void 0}}finally{a?ee():ne=!1}}}var ee;typeof Lf==\"function\"?ee=function(){Lf(Lu)}:typeof MessageChannel<\"u\"?(Zu=new MessageChannel,Zf=Zu.port2,Zu.port1.onmessage=Lu,ee=function(){Zf.postMessage(null)}):ee=function(){Vf(Lu,0)};var Zu,Zf;function $u(t,a){an=Vf(function(){t(ut.unstable_now())},a)}ut.unstable_IdlePriority=5;ut.unstable_ImmediatePriority=1;ut.unstable_LowPriority=4;ut.unstable_NormalPriority=3;ut.unstable_Profiling=null;ut.unstable_UserBlockingPriority=2;ut.unstable_cancelCallback=function(t){t.callback=null};ut.unstable_forceFrameRate=function(t){0>t||125<t?console.error(\"forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported\"):Jf=0<t?Math.floor(1e3/t):5};ut.unstable_getCurrentPriorityLevel=function(){return Ht};ut.unstable_next=function(t){switch(Ht){case 1:case 2:case 3:var a=3;break;default:a=Ht}var l=Ht;Ht=a;try{return t()}finally{Ht=l}};ut.unstable_requestPaint=function(){Ju=!0};ut.unstable_runWithPriority=function(t,a){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var l=Ht;Ht=t;try{return a()}finally{Ht=l}};ut.unstable_scheduleCallback=function(t,a,l){var e=ut.unstable_now();switch(typeof l==\"object\"&&l!==null?(l=l.delay,l=typeof l==\"number\"&&0<l?e+l:e):l=e,t){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=l+n,t={id:op++,callback:a,priorityLevel:t,startTime:l,expirationTime:n,sortIndex:-1},l>e?(t.sortIndex=l,Vu(al,t),Ea(_a)===null&&t===Ea(al)&&(tn?(Kf(an),an=-1):tn=!0,$u(Wu,l-e))):(t.sortIndex=n,Vu(_a,t),Pe||Ku||(Pe=!0,ne||(ne=!0,ee()))),t};ut.unstable_shouldYield=$f;ut.unstable_wrapCallback=function(t){var a=Ht;return function(){var l=Ht;Ht=a;try{return t.apply(this,arguments)}finally{Ht=l}}}});var Pf=Ta((X1,If)=>{\"use strict\";If.exports=Ff()});var ss=Ta(U=>{\"use strict\";var Pu=Symbol.for(\"react.transitional.element\"),fp=Symbol.for(\"react.portal\"),sp=Symbol.for(\"react.fragment\"),rp=Symbol.for(\"react.strict_mode\"),dp=Symbol.for(\"react.profiler\"),mp=Symbol.for(\"react.consumer\"),pp=Symbol.for(\"react.context\"),bp=Symbol.for(\"react.forward_ref\"),gp=Symbol.for(\"react.suspense\"),hp=Symbol.for(\"react.memo\"),ns=Symbol.for(\"react.lazy\"),vp=Symbol.for(\"react.activity\"),ts=Symbol.iterator;function yp(t){return t===null||typeof t!=\"object\"?null:(t=ts&&t[ts]||t[\"@@iterator\"],typeof t==\"function\"?t:null)}var is={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},us=Object.assign,cs={};function ue(t,a,l){this.props=t,this.context=a,this.refs=cs,this.updater=l||is}ue.prototype.isReactComponent={};ue.prototype.setState=function(t,a){if(typeof t!=\"object\"&&typeof t!=\"function\"&&t!=null)throw Error(\"takes an object of state variables to update or a function which returns an object of state variables.\");this.updater.enqueueSetState(this,t,a,\"setState\")};ue.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,\"forceUpdate\")};function os(){}os.prototype=ue.prototype;function tc(t,a,l){this.props=t,this.context=a,this.refs=cs,this.updater=l||is}var ac=tc.prototype=new os;ac.constructor=tc;us(ac,ue.prototype);ac.isPureReactComponent=!0;var as=Array.isArray;function Iu(){}var at={H:null,A:null,T:null,S:null},fs=Object.prototype.hasOwnProperty;function lc(t,a,l){var e=l.ref;return{$$typeof:Pu,type:t,key:a,ref:e!==void 0?e:null,props:l}}function xp(t,a){return lc(t.type,a,t.props)}function ec(t){return typeof t==\"object\"&&t!==null&&t.$$typeof===Pu}function Sp(t){var a={\"=\":\"=0\",\":\":\"=2\"};return\"$\"+t.replace(/[=:]/g,function(l){return a[l]})}var ls=/\\/+/g;function Fu(t,a){return typeof t==\"object\"&&t!==null&&t.key!=null?Sp(\"\"+t.key):a.toString(36)}function Np(t){switch(t.status){case\"fulfilled\":return t.value;case\"rejected\":throw t.reason;default:switch(typeof t.status==\"string\"?t.then(Iu,Iu):(t.status=\"pending\",t.then(function(a){t.status===\"pending\"&&(t.status=\"fulfilled\",t.value=a)},function(a){t.status===\"pending\"&&(t.status=\"rejected\",t.reason=a)})),t.status){case\"fulfilled\":return t.value;case\"rejected\":throw t.reason}}throw t}function ie(t,a,l,e,n){var i=typeof t;(i===\"undefined\"||i===\"boolean\")&&(t=null);var u=!1;if(t===null)u=!0;else switch(i){case\"bigint\":case\"string\":case\"number\":u=!0;break;case\"object\":switch(t.$$typeof){case Pu:case fp:u=!0;break;case ns:return u=t._init,ie(u(t._payload),a,l,e,n)}}if(u)return n=n(t),u=e===\"\"?\".\"+Fu(t,0):e,as(n)?(l=\"\",u!=null&&(l=u.replace(ls,\"$&/\")+\"/\"),ie(n,a,l,\"\",function(r){return r})):n!=null&&(ec(n)&&(n=xp(n,l+(n.key==null||t&&t.key===n.key?\"\":(\"\"+n.key).replace(ls,\"$&/\")+\"/\")+u)),a.push(n)),1;u=0;var c=e===\"\"?\".\":e+\":\";if(as(t))for(var o=0;o<t.length;o++)e=t[o],i=c+Fu(e,o),u+=ie(e,a,l,i,n);else if(o=yp(t),typeof o==\"function\")for(t=o.call(t),o=0;!(e=t.next()).done;)e=e.value,i=c+Fu(e,o++),u+=ie(e,a,l,i,n);else if(i===\"object\"){if(typeof t.then==\"function\")return ie(Np(t),a,l,e,n);throw a=String(t),Error(\"Objects are not valid as a React child (found: \"+(a===\"[object Object]\"?\"object with keys {\"+Object.keys(t).join(\", \")+\"}\":a)+\"). If you meant to render a collection of children, use an array instead.\")}return u}function oi(t,a,l){if(t==null)return t;var e=[],n=0;return ie(t,e,\"\",\"\",function(i){return a.call(l,i,n++)}),e}function zp(t){if(t._status===-1){var a=t._result;a=a(),a.then(function(l){(t._status===0||t._status===-1)&&(t._status=1,t._result=l)},function(l){(t._status===0||t._status===-1)&&(t._status=2,t._result=l)}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var es=typeof reportError==\"function\"?reportError:function(t){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var a=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof t==\"object\"&&t!==null&&typeof t.message==\"string\"?String(t.message):String(t),error:t});if(!window.dispatchEvent(a))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",t);return}console.error(t)},Tp={map:oi,forEach:function(t,a,l){oi(t,function(){a.apply(this,arguments)},l)},count:function(t){var a=0;return oi(t,function(){a++}),a},toArray:function(t){return oi(t,function(a){return a})||[]},only:function(t){if(!ec(t))throw Error(\"React.Children.only expected to receive a single React element child.\");return t}};U.Activity=vp;U.Children=Tp;U.Component=ue;U.Fragment=sp;U.Profiler=dp;U.PureComponent=tc;U.StrictMode=rp;U.Suspense=gp;U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=at;U.__COMPILER_RUNTIME={__proto__:null,c:function(t){return at.H.useMemoCache(t)}};U.cache=function(t){return function(){return t.apply(null,arguments)}};U.cacheSignal=function(){return null};U.cloneElement=function(t,a,l){if(t==null)throw Error(\"The argument must be a React element, but you passed \"+t+\".\");var e=us({},t.props),n=t.key;if(a!=null)for(i in a.key!==void 0&&(n=\"\"+a.key),a)!fs.call(a,i)||i===\"key\"||i===\"__self\"||i===\"__source\"||i===\"ref\"&&a.ref===void 0||(e[i]=a[i]);var i=arguments.length-2;if(i===1)e.children=l;else if(1<i){for(var u=Array(i),c=0;c<i;c++)u[c]=arguments[c+2];e.children=u}return lc(t.type,n,e)};U.createContext=function(t){return t={$$typeof:pp,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:mp,_context:t},t};U.createElement=function(t,a,l){var e,n={},i=null;if(a!=null)for(e in a.key!==void 0&&(i=\"\"+a.key),a)fs.call(a,e)&&e!==\"key\"&&e!==\"__self\"&&e!==\"__source\"&&(n[e]=a[e]);var u=arguments.length-2;if(u===1)n.children=l;else if(1<u){for(var c=Array(u),o=0;o<u;o++)c[o]=arguments[o+2];n.children=c}if(t&&t.defaultProps)for(e in u=t.defaultProps,u)n[e]===void 0&&(n[e]=u[e]);return lc(t,i,n)};U.createRef=function(){return{current:null}};U.forwardRef=function(t){return{$$typeof:bp,render:t}};U.isValidElement=ec;U.lazy=function(t){return{$$typeof:ns,_payload:{_status:-1,_result:t},_init:zp}};U.memo=function(t,a){return{$$typeof:hp,type:t,compare:a===void 0?null:a}};U.startTransition=function(t){var a=at.T,l={};at.T=l;try{var e=t(),n=at.S;n!==null&&n(l,e),typeof e==\"object\"&&e!==null&&typeof e.then==\"function\"&&e.then(Iu,es)}catch(i){es(i)}finally{a!==null&&l.types!==null&&(a.types=l.types),at.T=a}};U.unstable_useCacheRefresh=function(){return at.H.useCacheRefresh()};U.use=function(t){return at.H.use(t)};U.useActionState=function(t,a,l){return at.H.useActionState(t,a,l)};U.useCallback=function(t,a){return at.H.useCallback(t,a)};U.useContext=function(t){return at.H.useContext(t)};U.useDebugValue=function(){};U.useDeferredValue=function(t,a){return at.H.useDeferredValue(t,a)};U.useEffect=function(t,a){return at.H.useEffect(t,a)};U.useEffectEvent=function(t){return at.H.useEffectEvent(t)};U.useId=function(){return at.H.useId()};U.useImperativeHandle=function(t,a,l){return at.H.useImperativeHandle(t,a,l)};U.useInsertionEffect=function(t,a){return at.H.useInsertionEffect(t,a)};U.useLayoutEffect=function(t,a){return at.H.useLayoutEffect(t,a)};U.useMemo=function(t,a){return at.H.useMemo(t,a)};U.useOptimistic=function(t,a){return at.H.useOptimistic(t,a)};U.useReducer=function(t,a,l){return at.H.useReducer(t,a,l)};U.useRef=function(t){return at.H.useRef(t)};U.useState=function(t){return at.H.useState(t)};U.useSyncExternalStore=function(t,a,l){return at.H.useSyncExternalStore(t,a,l)};U.useTransition=function(){return at.H.useTransition()};U.version=\"19.2.8\"});var Cl=Ta((Z1,rs)=>{\"use strict\";rs.exports=ss()});var ms=Ta(qt=>{\"use strict\";var Ep=Cl();function ds(t){var a=\"https://react.dev/errors/\"+t;if(1<arguments.length){a+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)a+=\"&args[]=\"+encodeURIComponent(arguments[l])}return\"Minified React error #\"+t+\"; visit \"+a+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function ll(){}var Bt={d:{f:ll,r:function(){throw Error(ds(522))},D:ll,C:ll,L:ll,m:ll,X:ll,S:ll,M:ll},p:0,findDOMNode:null},Mp=Symbol.for(\"react.portal\");function Ap(t,a,l){var e=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Mp,key:e==null?null:\"\"+e,children:t,containerInfo:a,implementation:l}}var ln=Ep.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function fi(t,a){if(t===\"font\")return\"\";if(typeof a==\"string\")return a===\"use-credentials\"?a:\"\"}qt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Bt;qt.createPortal=function(t,a){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(ds(299));return Ap(t,a,null,l)};qt.flushSync=function(t){var a=ln.T,l=Bt.p;try{if(ln.T=null,Bt.p=2,t)return t()}finally{ln.T=a,Bt.p=l,Bt.d.f()}};qt.preconnect=function(t,a){typeof t==\"string\"&&(a?(a=a.crossOrigin,a=typeof a==\"string\"?a===\"use-credentials\"?a:\"\":void 0):a=null,Bt.d.C(t,a))};qt.prefetchDNS=function(t){typeof t==\"string\"&&Bt.d.D(t)};qt.preinit=function(t,a){if(typeof t==\"string\"&&a&&typeof a.as==\"string\"){var l=a.as,e=fi(l,a.crossOrigin),n=typeof a.integrity==\"string\"?a.integrity:void 0,i=typeof a.fetchPriority==\"string\"?a.fetchPriority:void 0;l===\"style\"?Bt.d.S(t,typeof a.precedence==\"string\"?a.precedence:void 0,{crossOrigin:e,integrity:n,fetchPriority:i}):l===\"script\"&&Bt.d.X(t,{crossOrigin:e,integrity:n,fetchPriority:i,nonce:typeof a.nonce==\"string\"?a.nonce:void 0})}};qt.preinitModule=function(t,a){if(typeof t==\"string\")if(typeof a==\"object\"&&a!==null){if(a.as==null||a.as===\"script\"){var l=fi(a.as,a.crossOrigin);Bt.d.M(t,{crossOrigin:l,integrity:typeof a.integrity==\"string\"?a.integrity:void 0,nonce:typeof a.nonce==\"string\"?a.nonce:void 0})}}else a==null&&Bt.d.M(t)};qt.preload=function(t,a){if(typeof t==\"string\"&&typeof a==\"object\"&&a!==null&&typeof a.as==\"string\"){var l=a.as,e=fi(l,a.crossOrigin);Bt.d.L(t,l,{crossOrigin:e,integrity:typeof a.integrity==\"string\"?a.integrity:void 0,nonce:typeof a.nonce==\"string\"?a.nonce:void 0,type:typeof a.type==\"string\"?a.type:void 0,fetchPriority:typeof a.fetchPriority==\"string\"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy==\"string\"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet==\"string\"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes==\"string\"?a.imageSizes:void 0,media:typeof a.media==\"string\"?a.media:void 0})}};qt.preloadModule=function(t,a){if(typeof t==\"string\")if(a){var l=fi(a.as,a.crossOrigin);Bt.d.m(t,{as:typeof a.as==\"string\"&&a.as!==\"script\"?a.as:void 0,crossOrigin:l,integrity:typeof a.integrity==\"string\"?a.integrity:void 0})}else Bt.d.m(t)};qt.requestFormReset=function(t){Bt.d.r(t)};qt.unstable_batchedUpdates=function(t,a){return t(a)};qt.useFormState=function(t,a,l){return ln.H.useFormState(t,a,l)};qt.useFormStatus=function(){return ln.H.useHostTransitionStatus()};qt.version=\"19.2.8\"});var gs=Ta((K1,bs)=>{\"use strict\";function ps(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ps)}catch(t){console.error(t)}}ps(),bs.exports=ms()});var wm=Ta(Uu=>{\"use strict\";var Nt=Pf(),Qr=Cl(),wp=gs();function S(t){var a=\"https://react.dev/errors/\"+t;if(1<arguments.length){a+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)a+=\"&args[]=\"+encodeURIComponent(arguments[l])}return\"Minified React error #\"+t+\"; visit \"+a+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function Xr(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Xn(t){var a=t,l=t;if(t.alternate)for(;a.return;)a=a.return;else{t=a;do a=t,(a.flags&4098)!==0&&(l=a.return),t=a.return;while(t)}return a.tag===3?l:null}function Lr(t){if(t.tag===13){var a=t.memoizedState;if(a===null&&(t=t.alternate,t!==null&&(a=t.memoizedState)),a!==null)return a.dehydrated}return null}function Zr(t){if(t.tag===31){var a=t.memoizedState;if(a===null&&(t=t.alternate,t!==null&&(a=t.memoizedState)),a!==null)return a.dehydrated}return null}function hs(t){if(Xn(t)!==t)throw Error(S(188))}function Op(t){var a=t.alternate;if(!a){if(a=Xn(t),a===null)throw Error(S(188));return a!==t?null:t}for(var l=t,e=a;;){var n=l.return;if(n===null)break;var i=n.alternate;if(i===null){if(e=n.return,e!==null){l=e;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===l)return hs(n),t;if(i===e)return hs(n),a;i=i.sibling}throw Error(S(188))}if(l.return!==e.return)l=n,e=i;else{for(var u=!1,c=n.child;c;){if(c===l){u=!0,l=n,e=i;break}if(c===e){u=!0,e=n,l=i;break}c=c.sibling}if(!u){for(c=i.child;c;){if(c===l){u=!0,l=i,e=n;break}if(c===e){u=!0,e=i,l=n;break}c=c.sibling}if(!u)throw Error(S(189))}}if(l.alternate!==e)throw Error(S(190))}if(l.tag!==3)throw Error(S(188));return l.stateNode.current===l?t:a}function Vr(t){var a=t.tag;if(a===5||a===26||a===27||a===6)return t;for(t=t.child;t!==null;){if(a=Vr(t),a!==null)return a;t=t.sibling}return null}var nt=Object.assign,kp=Symbol.for(\"react.element\"),si=Symbol.for(\"react.transitional.element\"),rn=Symbol.for(\"react.portal\"),de=Symbol.for(\"react.fragment\"),Kr=Symbol.for(\"react.strict_mode\"),Bc=Symbol.for(\"react.profiler\"),Jr=Symbol.for(\"react.consumer\"),ja=Symbol.for(\"react.context\"),Do=Symbol.for(\"react.forward_ref\"),qc=Symbol.for(\"react.suspense\"),Yc=Symbol.for(\"react.suspense_list\"),Uo=Symbol.for(\"react.memo\"),el=Symbol.for(\"react.lazy\"),jc=Symbol.for(\"react.activity\"),Cp=Symbol.for(\"react.memo_cache_sentinel\"),vs=Symbol.iterator;function en(t){return t===null||typeof t!=\"object\"?null:(t=vs&&t[vs]||t[\"@@iterator\"],typeof t==\"function\"?t:null)}var _p=Symbol.for(\"react.client.reference\");function Gc(t){if(t==null)return null;if(typeof t==\"function\")return t.$$typeof===_p?null:t.displayName||t.name||null;if(typeof t==\"string\")return t;switch(t){case de:return\"Fragment\";case Bc:return\"Profiler\";case Kr:return\"StrictMode\";case qc:return\"Suspense\";case Yc:return\"SuspenseList\";case jc:return\"Activity\"}if(typeof t==\"object\")switch(t.$$typeof){case rn:return\"Portal\";case ja:return t.displayName||\"Context\";case Jr:return(t._context.displayName||\"Context\")+\".Consumer\";case Do:var a=t.render;return t=t.displayName,t||(t=a.displayName||a.name||\"\",t=t!==\"\"?\"ForwardRef(\"+t+\")\":\"ForwardRef\"),t;case Uo:return a=t.displayName||null,a!==null?a:Gc(t.type)||\"Memo\";case el:a=t._payload,t=t._init;try{return Gc(t(a))}catch{}}return null}var dn=Array.isArray,D=Qr.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L=wp.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Bl={pending:!1,data:null,method:null,action:null},Qc=[],me=-1;function ka(t){return{current:t}}function Mt(t){0>me||(t.current=Qc[me],Qc[me]=null,me--)}function tt(t,a){me++,Qc[me]=t.current,t.current=a}var Oa=ka(null),On=ka(null),pl=ka(null),Xi=ka(null);function Li(t,a){switch(tt(pl,a),tt(On,t),tt(Oa,null),a.nodeType){case 9:case 11:t=(t=a.documentElement)&&(t=t.namespaceURI)?Er(t):0;break;default:if(t=a.tagName,a=a.namespaceURI)a=Er(a),t=pm(a,t);else switch(t){case\"svg\":t=1;break;case\"math\":t=2;break;default:t=0}}Mt(Oa),tt(Oa,t)}function Ce(){Mt(Oa),Mt(On),Mt(pl)}function Xc(t){t.memoizedState!==null&&tt(Xi,t);var a=Oa.current,l=pm(a,t.type);a!==l&&(tt(On,t),tt(Oa,l))}function Zi(t){On.current===t&&(Mt(Oa),Mt(On)),Xi.current===t&&(Mt(Xi),jn._currentValue=Bl)}var nc,ys;function Dl(t){if(nc===void 0)try{throw Error()}catch(l){var a=l.stack.trim().match(/\\n( *(at )?)/);nc=a&&a[1]||\"\",ys=-1<l.stack.indexOf(`\n    at`)?\" (<anonymous>)\":-1<l.stack.indexOf(\"@\")?\"@unknown:0:0\":\"\"}return`\n`+nc+t+ys}var ic=!1;function uc(t,a){if(!t||ic)return\"\";ic=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var e={DetermineComponentFrameRoot:function(){try{if(a){var v=function(){throw Error()};if(Object.defineProperty(v.prototype,\"props\",{set:function(){throw Error()}}),typeof Reflect==\"object\"&&Reflect.construct){try{Reflect.construct(v,[])}catch(g){var m=g}Reflect.construct(t,[],v)}else{try{v.call()}catch(g){m=g}t.call(v.prototype)}}else{try{throw Error()}catch(g){m=g}(v=t())&&typeof v.catch==\"function\"&&v.catch(function(){})}}catch(g){if(g&&m&&typeof g.stack==\"string\")return[g.stack,m.stack]}return[null,null]}};e.DetermineComponentFrameRoot.displayName=\"DetermineComponentFrameRoot\";var n=Object.getOwnPropertyDescriptor(e.DetermineComponentFrameRoot,\"name\");n&&n.configurable&&Object.defineProperty(e.DetermineComponentFrameRoot,\"name\",{value:\"DetermineComponentFrameRoot\"});var i=e.DetermineComponentFrameRoot(),u=i[0],c=i[1];if(u&&c){var o=u.split(`\n`),r=c.split(`\n`);for(n=e=0;e<o.length&&!o[e].includes(\"DetermineComponentFrameRoot\");)e++;for(;n<r.length&&!r[n].includes(\"DetermineComponentFrameRoot\");)n++;if(e===o.length||n===r.length)for(e=o.length-1,n=r.length-1;1<=e&&0<=n&&o[e]!==r[n];)n--;for(;1<=e&&0<=n;e--,n--)if(o[e]!==r[n]){if(e!==1||n!==1)do if(e--,n--,0>n||o[e]!==r[n]){var p=`\n`+o[e].replace(\" at new \",\" at \");return t.displayName&&p.includes(\"<anonymous>\")&&(p=p.replace(\"<anonymous>\",t.displayName)),p}while(1<=e&&0<=n);break}}}finally{ic=!1,Error.prepareStackTrace=l}return(l=t?t.displayName||t.name:\"\")?Dl(l):\"\"}function Dp(t,a){switch(t.tag){case 26:case 27:case 5:return Dl(t.type);case 16:return Dl(\"Lazy\");case 13:return t.child!==a&&a!==null?Dl(\"Suspense Fallback\"):Dl(\"Suspense\");case 19:return Dl(\"SuspenseList\");case 0:case 15:return uc(t.type,!1);case 11:return uc(t.type.render,!1);case 1:return uc(t.type,!0);case 31:return Dl(\"Activity\");default:return\"\"}}function xs(t){try{var a=\"\",l=null;do a+=Dp(t,l),l=t,t=t.return;while(t);return a}catch(e){return`\nError generating stack: `+e.message+`\n`+e.stack}}var Lc=Object.prototype.hasOwnProperty,Ho=Nt.unstable_scheduleCallback,cc=Nt.unstable_cancelCallback,Up=Nt.unstable_shouldYield,Hp=Nt.unstable_requestPaint,aa=Nt.unstable_now,Rp=Nt.unstable_getCurrentPriorityLevel,Wr=Nt.unstable_ImmediatePriority,$r=Nt.unstable_UserBlockingPriority,Vi=Nt.unstable_NormalPriority,Bp=Nt.unstable_LowPriority,Fr=Nt.unstable_IdlePriority,qp=Nt.log,Yp=Nt.unstable_setDisableYieldValue,Ln=null,la=null;function fl(t){if(typeof qp==\"function\"&&Yp(t),la&&typeof la.setStrictMode==\"function\")try{la.setStrictMode(Ln,t)}catch{}}var ea=Math.clz32?Math.clz32:Qp,jp=Math.log,Gp=Math.LN2;function Qp(t){return t>>>=0,t===0?32:31-(jp(t)/Gp|0)|0}var ri=256,di=262144,mi=4194304;function Ul(t){var a=t&42;if(a!==0)return a;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function vu(t,a,l){var e=t.pendingLanes;if(e===0)return 0;var n=0,i=t.suspendedLanes,u=t.pingedLanes;t=t.warmLanes;var c=e&134217727;return c!==0?(e=c&~i,e!==0?n=Ul(e):(u&=c,u!==0?n=Ul(u):l||(l=c&~t,l!==0&&(n=Ul(l))))):(c=e&~i,c!==0?n=Ul(c):u!==0?n=Ul(u):l||(l=e&~t,l!==0&&(n=Ul(l)))),n===0?0:a!==0&&a!==n&&(a&i)===0&&(i=n&-n,l=a&-a,i>=l||i===32&&(l&4194048)!==0)?a:n}function Zn(t,a){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&a)===0}function Xp(t,a){switch(t){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ir(){var t=mi;return mi<<=1,(mi&62914560)===0&&(mi=4194304),t}function oc(t){for(var a=[],l=0;31>l;l++)a.push(t);return a}function Vn(t,a){t.pendingLanes|=a,a!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Lp(t,a,l,e,n,i){var u=t.pendingLanes;t.pendingLanes=l,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=l,t.entangledLanes&=l,t.errorRecoveryDisabledLanes&=l,t.shellSuspendCounter=0;var c=t.entanglements,o=t.expirationTimes,r=t.hiddenUpdates;for(l=u&~l;0<l;){var p=31-ea(l),v=1<<p;c[p]=0,o[p]=-1;var m=r[p];if(m!==null)for(r[p]=null,p=0;p<m.length;p++){var g=m[p];g!==null&&(g.lane&=-536870913)}l&=~v}e!==0&&Pr(t,e,0),i!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=i&~(u&~a))}function Pr(t,a,l){t.pendingLanes|=a,t.suspendedLanes&=~a;var e=31-ea(a);t.entangledLanes|=a,t.entanglements[e]=t.entanglements[e]|1073741824|l&261930}function td(t,a){var l=t.entangledLanes|=a;for(t=t.entanglements;l;){var e=31-ea(l),n=1<<e;n&a|t[e]&a&&(t[e]|=a),l&=~n}}function ad(t,a){var l=a&-a;return l=(l&42)!==0?1:Ro(l),(l&(t.suspendedLanes|a))!==0?0:l}function Ro(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Bo(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function ld(){var t=L.p;return t!==0?t:(t=window.event,t===void 0?32:Em(t.type))}function Ss(t,a){var l=L.p;try{return L.p=t,a()}finally{L.p=l}}var Al=Math.random().toString(36).slice(2),kt=\"__reactFiber$\"+Al,Wt=\"__reactProps$\"+Al,Qe=\"__reactContainer$\"+Al,Zc=\"__reactEvents$\"+Al,Zp=\"__reactListeners$\"+Al,Vp=\"__reactHandles$\"+Al,Ns=\"__reactResources$\"+Al,Kn=\"__reactMarker$\"+Al;function qo(t){delete t[kt],delete t[Wt],delete t[Zc],delete t[Zp],delete t[Vp]}function pe(t){var a=t[kt];if(a)return a;for(var l=t.parentNode;l;){if(a=l[Qe]||l[kt]){if(l=a.alternate,a.child!==null||l!==null&&l.child!==null)for(t=kr(t);t!==null;){if(l=t[kt])return l;t=kr(t)}return a}t=l,l=t.parentNode}return null}function Xe(t){if(t=t[kt]||t[Qe]){var a=t.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return t}return null}function mn(t){var a=t.tag;if(a===5||a===26||a===27||a===6)return t.stateNode;throw Error(S(33))}function Te(t){var a=t[Ns];return a||(a=t[Ns]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Et(t){t[Kn]=!0}var ed=new Set,nd={};function Kl(t,a){_e(t,a),_e(t+\"Capture\",a)}function _e(t,a){for(nd[t]=a,t=0;t<a.length;t++)ed.add(a[t])}var Kp=RegExp(\"^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$\"),zs={},Ts={};function Jp(t){return Lc.call(Ts,t)?!0:Lc.call(zs,t)?!1:Kp.test(t)?Ts[t]=!0:(zs[t]=!0,!1)}function wi(t,a,l){if(Jp(a))if(l===null)t.removeAttribute(a);else{switch(typeof l){case\"undefined\":case\"function\":case\"symbol\":t.removeAttribute(a);return;case\"boolean\":var e=a.toLowerCase().slice(0,5);if(e!==\"data-\"&&e!==\"aria-\"){t.removeAttribute(a);return}}t.setAttribute(a,\"\"+l)}}function pi(t,a,l){if(l===null)t.removeAttribute(a);else{switch(typeof l){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":t.removeAttribute(a);return}t.setAttribute(a,\"\"+l)}}function Da(t,a,l,e){if(e===null)t.removeAttribute(l);else{switch(typeof e){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":t.removeAttribute(l);return}t.setAttributeNS(a,l,\"\"+e)}}function ra(t){switch(typeof t){case\"bigint\":case\"boolean\":case\"number\":case\"string\":case\"undefined\":return t;case\"object\":return t;default:return\"\"}}function id(t){var a=t.type;return(t=t.nodeName)&&t.toLowerCase()===\"input\"&&(a===\"checkbox\"||a===\"radio\")}function Wp(t,a,l){var e=Object.getOwnPropertyDescriptor(t.constructor.prototype,a);if(!t.hasOwnProperty(a)&&typeof e<\"u\"&&typeof e.get==\"function\"&&typeof e.set==\"function\"){var n=e.get,i=e.set;return Object.defineProperty(t,a,{configurable:!0,get:function(){return n.call(this)},set:function(u){l=\"\"+u,i.call(this,u)}}),Object.defineProperty(t,a,{enumerable:e.enumerable}),{getValue:function(){return l},setValue:function(u){l=\"\"+u},stopTracking:function(){t._valueTracker=null,delete t[a]}}}}function Vc(t){if(!t._valueTracker){var a=id(t)?\"checked\":\"value\";t._valueTracker=Wp(t,a,\"\"+t[a])}}function ud(t){if(!t)return!1;var a=t._valueTracker;if(!a)return!0;var l=a.getValue(),e=\"\";return t&&(e=id(t)?t.checked?\"true\":\"false\":t.value),t=e,t!==l?(a.setValue(t),!0):!1}function Ki(t){if(t=t||(typeof document<\"u\"?document:void 0),typeof t>\"u\")return null;try{return t.activeElement||t.body}catch{return t.body}}var $p=/[\\n\"\\\\]/g;function pa(t){return t.replace($p,function(a){return\"\\\\\"+a.charCodeAt(0).toString(16)+\" \"})}function Kc(t,a,l,e,n,i,u,c){t.name=\"\",u!=null&&typeof u!=\"function\"&&typeof u!=\"symbol\"&&typeof u!=\"boolean\"?t.type=u:t.removeAttribute(\"type\"),a!=null?u===\"number\"?(a===0&&t.value===\"\"||t.value!=a)&&(t.value=\"\"+ra(a)):t.value!==\"\"+ra(a)&&(t.value=\"\"+ra(a)):u!==\"submit\"&&u!==\"reset\"||t.removeAttribute(\"value\"),a!=null?Jc(t,u,ra(a)):l!=null?Jc(t,u,ra(l)):e!=null&&t.removeAttribute(\"value\"),n==null&&i!=null&&(t.defaultChecked=!!i),n!=null&&(t.checked=n&&typeof n!=\"function\"&&typeof n!=\"symbol\"),c!=null&&typeof c!=\"function\"&&typeof c!=\"symbol\"&&typeof c!=\"boolean\"?t.name=\"\"+ra(c):t.removeAttribute(\"name\")}function cd(t,a,l,e,n,i,u,c){if(i!=null&&typeof i!=\"function\"&&typeof i!=\"symbol\"&&typeof i!=\"boolean\"&&(t.type=i),a!=null||l!=null){if(!(i!==\"submit\"&&i!==\"reset\"||a!=null)){Vc(t);return}l=l!=null?\"\"+ra(l):\"\",a=a!=null?\"\"+ra(a):l,c||a===t.value||(t.value=a),t.defaultValue=a}e=e??n,e=typeof e!=\"function\"&&typeof e!=\"symbol\"&&!!e,t.checked=c?t.checked:!!e,t.defaultChecked=!!e,u!=null&&typeof u!=\"function\"&&typeof u!=\"symbol\"&&typeof u!=\"boolean\"&&(t.name=u),Vc(t)}function Jc(t,a,l){a===\"number\"&&Ki(t.ownerDocument)===t||t.defaultValue===\"\"+l||(t.defaultValue=\"\"+l)}function Ee(t,a,l,e){if(t=t.options,a){a={};for(var n=0;n<l.length;n++)a[\"$\"+l[n]]=!0;for(l=0;l<t.length;l++)n=a.hasOwnProperty(\"$\"+t[l].value),t[l].selected!==n&&(t[l].selected=n),n&&e&&(t[l].defaultSelected=!0)}else{for(l=\"\"+ra(l),a=null,n=0;n<t.length;n++){if(t[n].value===l){t[n].selected=!0,e&&(t[n].defaultSelected=!0);return}a!==null||t[n].disabled||(a=t[n])}a!==null&&(a.selected=!0)}}function od(t,a,l){if(a!=null&&(a=\"\"+ra(a),a!==t.value&&(t.value=a),l==null)){t.defaultValue!==a&&(t.defaultValue=a);return}t.defaultValue=l!=null?\"\"+ra(l):\"\"}function fd(t,a,l,e){if(a==null){if(e!=null){if(l!=null)throw Error(S(92));if(dn(e)){if(1<e.length)throw Error(S(93));e=e[0]}l=e}l==null&&(l=\"\"),a=l}l=ra(a),t.defaultValue=l,e=t.textContent,e===l&&e!==\"\"&&e!==null&&(t.value=e),Vc(t)}function De(t,a){if(a){var l=t.firstChild;if(l&&l===t.lastChild&&l.nodeType===3){l.nodeValue=a;return}}t.textContent=a}var Fp=new Set(\"animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp\".split(\" \"));function Es(t,a,l){var e=a.indexOf(\"--\")===0;l==null||typeof l==\"boolean\"||l===\"\"?e?t.setProperty(a,\"\"):a===\"float\"?t.cssFloat=\"\":t[a]=\"\":e?t.setProperty(a,l):typeof l!=\"number\"||l===0||Fp.has(a)?a===\"float\"?t.cssFloat=l:t[a]=(\"\"+l).trim():t[a]=l+\"px\"}function sd(t,a,l){if(a!=null&&typeof a!=\"object\")throw Error(S(62));if(t=t.style,l!=null){for(var e in l)!l.hasOwnProperty(e)||a!=null&&a.hasOwnProperty(e)||(e.indexOf(\"--\")===0?t.setProperty(e,\"\"):e===\"float\"?t.cssFloat=\"\":t[e]=\"\");for(var n in a)e=a[n],a.hasOwnProperty(n)&&l[n]!==e&&Es(t,n,e)}else for(var i in a)a.hasOwnProperty(i)&&Es(t,i,a[i])}function Yo(t){if(t.indexOf(\"-\")===-1)return!1;switch(t){case\"annotation-xml\":case\"color-profile\":case\"font-face\":case\"font-face-src\":case\"font-face-uri\":case\"font-face-format\":case\"font-face-name\":case\"missing-glyph\":return!1;default:return!0}}var Ip=new Map([[\"acceptCharset\",\"accept-charset\"],[\"htmlFor\",\"for\"],[\"httpEquiv\",\"http-equiv\"],[\"crossOrigin\",\"crossorigin\"],[\"accentHeight\",\"accent-height\"],[\"alignmentBaseline\",\"alignment-baseline\"],[\"arabicForm\",\"arabic-form\"],[\"baselineShift\",\"baseline-shift\"],[\"capHeight\",\"cap-height\"],[\"clipPath\",\"clip-path\"],[\"clipRule\",\"clip-rule\"],[\"colorInterpolation\",\"color-interpolation\"],[\"colorInterpolationFilters\",\"color-interpolation-filters\"],[\"colorProfile\",\"color-profile\"],[\"colorRendering\",\"color-rendering\"],[\"dominantBaseline\",\"dominant-baseline\"],[\"enableBackground\",\"enable-background\"],[\"fillOpacity\",\"fill-opacity\"],[\"fillRule\",\"fill-rule\"],[\"floodColor\",\"flood-color\"],[\"floodOpacity\",\"flood-opacity\"],[\"fontFamily\",\"font-family\"],[\"fontSize\",\"font-size\"],[\"fontSizeAdjust\",\"font-size-adjust\"],[\"fontStretch\",\"font-stretch\"],[\"fontStyle\",\"font-style\"],[\"fontVariant\",\"font-variant\"],[\"fontWeight\",\"font-weight\"],[\"glyphName\",\"glyph-name\"],[\"glyphOrientationHorizontal\",\"glyph-orientation-horizontal\"],[\"glyphOrientationVertical\",\"glyph-orientation-vertical\"],[\"horizAdvX\",\"horiz-adv-x\"],[\"horizOriginX\",\"horiz-origin-x\"],[\"imageRendering\",\"image-rendering\"],[\"letterSpacing\",\"letter-spacing\"],[\"lightingColor\",\"lighting-color\"],[\"markerEnd\",\"marker-end\"],[\"markerMid\",\"marker-mid\"],[\"markerStart\",\"marker-start\"],[\"overlinePosition\",\"overline-position\"],[\"overlineThickness\",\"overline-thickness\"],[\"paintOrder\",\"paint-order\"],[\"panose-1\",\"panose-1\"],[\"pointerEvents\",\"pointer-events\"],[\"renderingIntent\",\"rendering-intent\"],[\"shapeRendering\",\"shape-rendering\"],[\"stopColor\",\"stop-color\"],[\"stopOpacity\",\"stop-opacity\"],[\"strikethroughPosition\",\"strikethrough-position\"],[\"strikethroughThickness\",\"strikethrough-thickness\"],[\"strokeDasharray\",\"stroke-dasharray\"],[\"strokeDashoffset\",\"stroke-dashoffset\"],[\"strokeLinecap\",\"stroke-linecap\"],[\"strokeLinejoin\",\"stroke-linejoin\"],[\"strokeMiterlimit\",\"stroke-miterlimit\"],[\"strokeOpacity\",\"stroke-opacity\"],[\"strokeWidth\",\"stroke-width\"],[\"textAnchor\",\"text-anchor\"],[\"textDecoration\",\"text-decoration\"],[\"textRendering\",\"text-rendering\"],[\"transformOrigin\",\"transform-origin\"],[\"underlinePosition\",\"underline-position\"],[\"underlineThickness\",\"underline-thickness\"],[\"unicodeBidi\",\"unicode-bidi\"],[\"unicodeRange\",\"unicode-range\"],[\"unitsPerEm\",\"units-per-em\"],[\"vAlphabetic\",\"v-alphabetic\"],[\"vHanging\",\"v-hanging\"],[\"vIdeographic\",\"v-ideographic\"],[\"vMathematical\",\"v-mathematical\"],[\"vectorEffect\",\"vector-effect\"],[\"vertAdvY\",\"vert-adv-y\"],[\"vertOriginX\",\"vert-origin-x\"],[\"vertOriginY\",\"vert-origin-y\"],[\"wordSpacing\",\"word-spacing\"],[\"writingMode\",\"writing-mode\"],[\"xmlnsXlink\",\"xmlns:xlink\"],[\"xHeight\",\"x-height\"]]),Pp=/^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;function Oi(t){return Pp.test(\"\"+t)?\"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')\":t}function Ga(){}var Wc=null;function jo(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var be=null,Me=null;function Ms(t){var a=Xe(t);if(a&&(t=a.stateNode)){var l=t[Wt]||null;t:switch(t=a.stateNode,a.type){case\"input\":if(Kc(t,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),a=l.name,l.type===\"radio\"&&a!=null){for(l=t;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name=\"'+pa(\"\"+a)+'\"][type=\"radio\"]'),a=0;a<l.length;a++){var e=l[a];if(e!==t&&e.form===t.form){var n=e[Wt]||null;if(!n)throw Error(S(90));Kc(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(a=0;a<l.length;a++)e=l[a],e.form===t.form&&ud(e)}break t;case\"textarea\":od(t,l.value,l.defaultValue);break t;case\"select\":a=l.value,a!=null&&Ee(t,!!l.multiple,a,!1)}}}var fc=!1;function rd(t,a,l){if(fc)return t(a,l);fc=!0;try{var e=t(a);return e}finally{if(fc=!1,(be!==null||Me!==null)&&(ku(),be&&(a=be,t=Me,Me=be=null,Ms(a),t)))for(a=0;a<t.length;a++)Ms(t[a])}}function kn(t,a){var l=t.stateNode;if(l===null)return null;var e=l[Wt]||null;if(e===null)return null;l=e[a];t:switch(a){case\"onClick\":case\"onClickCapture\":case\"onDoubleClick\":case\"onDoubleClickCapture\":case\"onMouseDown\":case\"onMouseDownCapture\":case\"onMouseMove\":case\"onMouseMoveCapture\":case\"onMouseUp\":case\"onMouseUpCapture\":case\"onMouseEnter\":(e=!e.disabled)||(t=t.type,e=!(t===\"button\"||t===\"input\"||t===\"select\"||t===\"textarea\")),t=!e;break t;default:t=!1}if(t)return null;if(l&&typeof l!=\"function\")throw Error(S(231,a,typeof l));return l}var Va=!(typeof window>\"u\"||typeof window.document>\"u\"||typeof window.document.createElement>\"u\"),$c=!1;if(Va)try{ce={},Object.defineProperty(ce,\"passive\",{get:function(){$c=!0}}),window.addEventListener(\"test\",ce,ce),window.removeEventListener(\"test\",ce,ce)}catch{$c=!1}var ce,sl=null,Go=null,ki=null;function dd(){if(ki)return ki;var t,a=Go,l=a.length,e,n=\"value\"in sl?sl.value:sl.textContent,i=n.length;for(t=0;t<l&&a[t]===n[t];t++);var u=l-t;for(e=1;e<=u&&a[l-e]===n[i-e];e++);return ki=n.slice(t,1<e?1-e:void 0)}function Ci(t){var a=t.keyCode;return\"charCode\"in t?(t=t.charCode,t===0&&a===13&&(t=13)):t=a,t===10&&(t=13),32<=t||t===13?t:0}function bi(){return!0}function As(){return!1}function $t(t){function a(l,e,n,i,u){this._reactName=l,this._targetInst=n,this.type=e,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(l=t[c],this[c]=l?l(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?bi:As,this.isPropagationStopped=As,this}return nt(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!=\"unknown\"&&(l.returnValue=!1),this.isDefaultPrevented=bi)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!=\"unknown\"&&(l.cancelBubble=!0),this.isPropagationStopped=bi)},persist:function(){},isPersistent:bi}),a}var Jl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yu=$t(Jl),Jn=nt({},Jl,{view:0,detail:0}),tb=$t(Jn),sc,rc,nn,xu=nt({},Jn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qo,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return\"movementX\"in t?t.movementX:(t!==nn&&(nn&&t.type===\"mousemove\"?(sc=t.screenX-nn.screenX,rc=t.screenY-nn.screenY):rc=sc=0,nn=t),sc)},movementY:function(t){return\"movementY\"in t?t.movementY:rc}}),ws=$t(xu),ab=nt({},xu,{dataTransfer:0}),lb=$t(ab),eb=nt({},Jn,{relatedTarget:0}),dc=$t(eb),nb=nt({},Jl,{animationName:0,elapsedTime:0,pseudoElement:0}),ib=$t(nb),ub=nt({},Jl,{clipboardData:function(t){return\"clipboardData\"in t?t.clipboardData:window.clipboardData}}),cb=$t(ub),ob=nt({},Jl,{data:0}),Os=$t(ob),fb={Esc:\"Escape\",Spacebar:\" \",Left:\"ArrowLeft\",Up:\"ArrowUp\",Right:\"ArrowRight\",Down:\"ArrowDown\",Del:\"Delete\",Win:\"OS\",Menu:\"ContextMenu\",Apps:\"ContextMenu\",Scroll:\"ScrollLock\",MozPrintableKey:\"Unidentified\"},sb={8:\"Backspace\",9:\"Tab\",12:\"Clear\",13:\"Enter\",16:\"Shift\",17:\"Control\",18:\"Alt\",19:\"Pause\",20:\"CapsLock\",27:\"Escape\",32:\" \",33:\"PageUp\",34:\"PageDown\",35:\"End\",36:\"Home\",37:\"ArrowLeft\",38:\"ArrowUp\",39:\"ArrowRight\",40:\"ArrowDown\",45:\"Insert\",46:\"Delete\",112:\"F1\",113:\"F2\",114:\"F3\",115:\"F4\",116:\"F5\",117:\"F6\",118:\"F7\",119:\"F8\",120:\"F9\",121:\"F10\",122:\"F11\",123:\"F12\",144:\"NumLock\",145:\"ScrollLock\",224:\"Meta\"},rb={Alt:\"altKey\",Control:\"ctrlKey\",Meta:\"metaKey\",Shift:\"shiftKey\"};function db(t){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(t):(t=rb[t])?!!a[t]:!1}function Qo(){return db}var mb=nt({},Jn,{key:function(t){if(t.key){var a=fb[t.key]||t.key;if(a!==\"Unidentified\")return a}return t.type===\"keypress\"?(t=Ci(t),t===13?\"Enter\":String.fromCharCode(t)):t.type===\"keydown\"||t.type===\"keyup\"?sb[t.keyCode]||\"Unidentified\":\"\"},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qo,charCode:function(t){return t.type===\"keypress\"?Ci(t):0},keyCode:function(t){return t.type===\"keydown\"||t.type===\"keyup\"?t.keyCode:0},which:function(t){return t.type===\"keypress\"?Ci(t):t.type===\"keydown\"||t.type===\"keyup\"?t.keyCode:0}}),pb=$t(mb),bb=nt({},xu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ks=$t(bb),gb=nt({},Jn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qo}),hb=$t(gb),vb=nt({},Jl,{propertyName:0,elapsedTime:0,pseudoElement:0}),yb=$t(vb),xb=nt({},xu,{deltaX:function(t){return\"deltaX\"in t?t.deltaX:\"wheelDeltaX\"in t?-t.wheelDeltaX:0},deltaY:function(t){return\"deltaY\"in t?t.deltaY:\"wheelDeltaY\"in t?-t.wheelDeltaY:\"wheelDelta\"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Sb=$t(xb),Nb=nt({},Jl,{newState:0,oldState:0}),zb=$t(Nb),Tb=[9,13,27,32],Xo=Va&&\"CompositionEvent\"in window,gn=null;Va&&\"documentMode\"in document&&(gn=document.documentMode);var Eb=Va&&\"TextEvent\"in window&&!gn,md=Va&&(!Xo||gn&&8<gn&&11>=gn),Cs=\" \",_s=!1;function pd(t,a){switch(t){case\"keyup\":return Tb.indexOf(a.keyCode)!==-1;case\"keydown\":return a.keyCode!==229;case\"keypress\":case\"mousedown\":case\"focusout\":return!0;default:return!1}}function bd(t){return t=t.detail,typeof t==\"object\"&&\"data\"in t?t.data:null}var ge=!1;function Mb(t,a){switch(t){case\"compositionend\":return bd(a);case\"keypress\":return a.which!==32?null:(_s=!0,Cs);case\"textInput\":return t=a.data,t===Cs&&_s?null:t;default:return null}}function Ab(t,a){if(ge)return t===\"compositionend\"||!Xo&&pd(t,a)?(t=dd(),ki=Go=sl=null,ge=!1,t):null;switch(t){case\"paste\":return null;case\"keypress\":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case\"compositionend\":return md&&a.locale!==\"ko\"?null:a.data;default:return null}}var wb={color:!0,date:!0,datetime:!0,\"datetime-local\":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ds(t){var a=t&&t.nodeName&&t.nodeName.toLowerCase();return a===\"input\"?!!wb[t.type]:a===\"textarea\"}function gd(t,a,l,e){be?Me?Me.push(e):Me=[e]:be=e,a=ru(a,\"onChange\"),0<a.length&&(l=new yu(\"onChange\",\"change\",null,l,e),t.push({event:l,listeners:a}))}var hn=null,Cn=null;function Ob(t){rm(t,0)}function Su(t){var a=mn(t);if(ud(a))return t}function Us(t,a){if(t===\"change\")return a}var hd=!1;Va&&(Va?(hi=\"oninput\"in document,hi||(mc=document.createElement(\"div\"),mc.setAttribute(\"oninput\",\"return;\"),hi=typeof mc.oninput==\"function\"),gi=hi):gi=!1,hd=gi&&(!document.documentMode||9<document.documentMode));var gi,hi,mc;function Hs(){hn&&(hn.detachEvent(\"onpropertychange\",vd),Cn=hn=null)}function vd(t){if(t.propertyName===\"value\"&&Su(Cn)){var a=[];gd(a,Cn,t,jo(t)),rd(Ob,a)}}function kb(t,a,l){t===\"focusin\"?(Hs(),hn=a,Cn=l,hn.attachEvent(\"onpropertychange\",vd)):t===\"focusout\"&&Hs()}function Cb(t){if(t===\"selectionchange\"||t===\"keyup\"||t===\"keydown\")return Su(Cn)}function _b(t,a){if(t===\"click\")return Su(a)}function Db(t,a){if(t===\"input\"||t===\"change\")return Su(a)}function Ub(t,a){return t===a&&(t!==0||1/t===1/a)||t!==t&&a!==a}var ia=typeof Object.is==\"function\"?Object.is:Ub;function _n(t,a){if(ia(t,a))return!0;if(typeof t!=\"object\"||t===null||typeof a!=\"object\"||a===null)return!1;var l=Object.keys(t),e=Object.keys(a);if(l.length!==e.length)return!1;for(e=0;e<l.length;e++){var n=l[e];if(!Lc.call(a,n)||!ia(t[n],a[n]))return!1}return!0}function Rs(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Bs(t,a){var l=Rs(t);t=0;for(var e;l;){if(l.nodeType===3){if(e=t+l.textContent.length,t<=a&&e>=a)return{node:l,offset:a-t};t=e}t:{for(;l;){if(l.nextSibling){l=l.nextSibling;break t}l=l.parentNode}l=void 0}l=Rs(l)}}function yd(t,a){return t&&a?t===a?!0:t&&t.nodeType===3?!1:a&&a.nodeType===3?yd(t,a.parentNode):\"contains\"in t?t.contains(a):t.compareDocumentPosition?!!(t.compareDocumentPosition(a)&16):!1:!1}function xd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var a=Ki(t.document);a instanceof t.HTMLIFrameElement;){try{var l=typeof a.contentWindow.location.href==\"string\"}catch{l=!1}if(l)t=a.contentWindow;else break;a=Ki(t.document)}return a}function Lo(t){var a=t&&t.nodeName&&t.nodeName.toLowerCase();return a&&(a===\"input\"&&(t.type===\"text\"||t.type===\"search\"||t.type===\"tel\"||t.type===\"url\"||t.type===\"password\")||a===\"textarea\"||t.contentEditable===\"true\")}var Hb=Va&&\"documentMode\"in document&&11>=document.documentMode,he=null,Fc=null,vn=null,Ic=!1;function qs(t,a,l){var e=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Ic||he==null||he!==Ki(e)||(e=he,\"selectionStart\"in e&&Lo(e)?e={start:e.selectionStart,end:e.selectionEnd}:(e=(e.ownerDocument&&e.ownerDocument.defaultView||window).getSelection(),e={anchorNode:e.anchorNode,anchorOffset:e.anchorOffset,focusNode:e.focusNode,focusOffset:e.focusOffset}),vn&&_n(vn,e)||(vn=e,e=ru(Fc,\"onSelect\"),0<e.length&&(a=new yu(\"onSelect\",\"select\",null,a,l),t.push({event:a,listeners:e}),a.target=he)))}function _l(t,a){var l={};return l[t.toLowerCase()]=a.toLowerCase(),l[\"Webkit\"+t]=\"webkit\"+a,l[\"Moz\"+t]=\"moz\"+a,l}var ve={animationend:_l(\"Animation\",\"AnimationEnd\"),animationiteration:_l(\"Animation\",\"AnimationIteration\"),animationstart:_l(\"Animation\",\"AnimationStart\"),transitionrun:_l(\"Transition\",\"TransitionRun\"),transitionstart:_l(\"Transition\",\"TransitionStart\"),transitioncancel:_l(\"Transition\",\"TransitionCancel\"),transitionend:_l(\"Transition\",\"TransitionEnd\")},pc={},Sd={};Va&&(Sd=document.createElement(\"div\").style,\"AnimationEvent\"in window||(delete ve.animationend.animation,delete ve.animationiteration.animation,delete ve.animationstart.animation),\"TransitionEvent\"in window||delete ve.transitionend.transition);function Wl(t){if(pc[t])return pc[t];if(!ve[t])return t;var a=ve[t],l;for(l in a)if(a.hasOwnProperty(l)&&l in Sd)return pc[t]=a[l];return t}var Nd=Wl(\"animationend\"),zd=Wl(\"animationiteration\"),Td=Wl(\"animationstart\"),Rb=Wl(\"transitionrun\"),Bb=Wl(\"transitionstart\"),qb=Wl(\"transitioncancel\"),Ed=Wl(\"transitionend\"),Md=new Map,Pc=\"abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel\".split(\" \");Pc.push(\"scrollEnd\");function za(t,a){Md.set(t,a),Kl(a,[t])}var Ji=typeof reportError==\"function\"?reportError:function(t){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var a=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof t==\"object\"&&t!==null&&typeof t.message==\"string\"?String(t.message):String(t),error:t});if(!window.dispatchEvent(a))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",t);return}console.error(t)},sa=[],ye=0,Zo=0;function Nu(){for(var t=ye,a=Zo=ye=0;a<t;){var l=sa[a];sa[a++]=null;var e=sa[a];sa[a++]=null;var n=sa[a];sa[a++]=null;var i=sa[a];if(sa[a++]=null,e!==null&&n!==null){var u=e.pending;u===null?n.next=n:(n.next=u.next,u.next=n),e.pending=n}i!==0&&Ad(l,n,i)}}function zu(t,a,l,e){sa[ye++]=t,sa[ye++]=a,sa[ye++]=l,sa[ye++]=e,Zo|=e,t.lanes|=e,t=t.alternate,t!==null&&(t.lanes|=e)}function Vo(t,a,l,e){return zu(t,a,l,e),Wi(t)}function $l(t,a){return zu(t,null,null,a),Wi(t)}function Ad(t,a,l){t.lanes|=l;var e=t.alternate;e!==null&&(e.lanes|=l);for(var n=!1,i=t.return;i!==null;)i.childLanes|=l,e=i.alternate,e!==null&&(e.childLanes|=l),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(n=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,n&&a!==null&&(n=31-ea(l),t=i.hiddenUpdates,e=t[n],e===null?t[n]=[a]:e.push(a),a.lane=l|536870912),i):null}function Wi(t){if(50<An)throw An=0,So=null,Error(S(185));for(var a=t.return;a!==null;)t=a,a=t.return;return t.tag===3?t.stateNode:null}var xe={};function Yb(t,a,l,e){this.tag=t,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=e,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pt(t,a,l,e){return new Yb(t,a,l,e)}function Ko(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Xa(t,a){var l=t.alternate;return l===null?(l=Pt(t.tag,a,t.key,t.mode),l.elementType=t.elementType,l.type=t.type,l.stateNode=t.stateNode,l.alternate=t,t.alternate=l):(l.pendingProps=a,l.type=t.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=t.flags&65011712,l.childLanes=t.childLanes,l.lanes=t.lanes,l.child=t.child,l.memoizedProps=t.memoizedProps,l.memoizedState=t.memoizedState,l.updateQueue=t.updateQueue,a=t.dependencies,l.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},l.sibling=t.sibling,l.index=t.index,l.ref=t.ref,l.refCleanup=t.refCleanup,l}function wd(t,a){t.flags&=65011714;var l=t.alternate;return l===null?(t.childLanes=0,t.lanes=a,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=l.childLanes,t.lanes=l.lanes,t.child=l.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=l.memoizedProps,t.memoizedState=l.memoizedState,t.updateQueue=l.updateQueue,t.type=l.type,a=l.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),t}function _i(t,a,l,e,n,i){var u=0;if(e=t,typeof t==\"function\")Ko(t)&&(u=1);else if(typeof t==\"string\")u=Qg(t,l,Oa.current)?26:t===\"html\"||t===\"head\"||t===\"body\"?27:5;else t:switch(t){case jc:return t=Pt(31,l,a,n),t.elementType=jc,t.lanes=i,t;case de:return ql(l.children,n,i,a);case Kr:u=8,n|=24;break;case Bc:return t=Pt(12,l,a,n|2),t.elementType=Bc,t.lanes=i,t;case qc:return t=Pt(13,l,a,n),t.elementType=qc,t.lanes=i,t;case Yc:return t=Pt(19,l,a,n),t.elementType=Yc,t.lanes=i,t;default:if(typeof t==\"object\"&&t!==null)switch(t.$$typeof){case ja:u=10;break t;case Jr:u=9;break t;case Do:u=11;break t;case Uo:u=14;break t;case el:u=16,e=null;break t}u=29,l=Error(S(130,t===null?\"null\":typeof t,\"\")),e=null}return a=Pt(u,l,a,n),a.elementType=t,a.type=e,a.lanes=i,a}function ql(t,a,l,e){return t=Pt(7,t,e,a),t.lanes=l,t}function bc(t,a,l){return t=Pt(6,t,null,a),t.lanes=l,t}function Od(t){var a=Pt(18,null,null,0);return a.stateNode=t,a}function gc(t,a,l){return a=Pt(4,t.children!==null?t.children:[],t.key,a),a.lanes=l,a.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},a}var Ys=new WeakMap;function ba(t,a){if(typeof t==\"object\"&&t!==null){var l=Ys.get(t);return l!==void 0?l:(a={value:t,source:a,stack:xs(a)},Ys.set(t,a),a)}return{value:t,source:a,stack:xs(a)}}var Se=[],Ne=0,$i=null,Dn=0,da=[],ma=0,zl=null,Ma=1,Aa=\"\";function qa(t,a){Se[Ne++]=Dn,Se[Ne++]=$i,$i=t,Dn=a}function kd(t,a,l){da[ma++]=Ma,da[ma++]=Aa,da[ma++]=zl,zl=t;var e=Ma;t=Aa;var n=32-ea(e)-1;e&=~(1<<n),l+=1;var i=32-ea(a)+n;if(30<i){var u=n-n%5;i=(e&(1<<u)-1).toString(32),e>>=u,n-=u,Ma=1<<32-ea(a)+n|l<<n|e,Aa=i+t}else Ma=1<<i|l<<n|e,Aa=t}function Jo(t){t.return!==null&&(qa(t,1),kd(t,1,0))}function Wo(t){for(;t===$i;)$i=Se[--Ne],Se[Ne]=null,Dn=Se[--Ne],Se[Ne]=null;for(;t===zl;)zl=da[--ma],da[ma]=null,Aa=da[--ma],da[ma]=null,Ma=da[--ma],da[ma]=null}function Cd(t,a){da[ma++]=Ma,da[ma++]=Aa,da[ma++]=zl,Ma=a.id,Aa=a.overflow,zl=t}var Ct=null,et=null,j=!1,bl=null,ga=!1,to=Error(S(519));function Tl(t){var a=Error(S(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?\"text\":\"HTML\",\"\"));throw Un(ba(a,t)),to}function js(t){var a=t.stateNode,l=t.type,e=t.memoizedProps;switch(a[kt]=t,a[Wt]=e,l){case\"dialog\":B(\"cancel\",a),B(\"close\",a);break;case\"iframe\":case\"object\":case\"embed\":B(\"load\",a);break;case\"video\":case\"audio\":for(l=0;l<qn.length;l++)B(qn[l],a);break;case\"source\":B(\"error\",a);break;case\"img\":case\"image\":case\"link\":B(\"error\",a),B(\"load\",a);break;case\"details\":B(\"toggle\",a);break;case\"input\":B(\"invalid\",a),cd(a,e.value,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name,!0);break;case\"select\":B(\"invalid\",a);break;case\"textarea\":B(\"invalid\",a),fd(a,e.value,e.defaultValue,e.children)}l=e.children,typeof l!=\"string\"&&typeof l!=\"number\"&&typeof l!=\"bigint\"||a.textContent===\"\"+l||e.suppressHydrationWarning===!0||mm(a.textContent,l)?(e.popover!=null&&(B(\"beforetoggle\",a),B(\"toggle\",a)),e.onScroll!=null&&B(\"scroll\",a),e.onScrollEnd!=null&&B(\"scrollend\",a),e.onClick!=null&&(a.onclick=Ga),a=!0):a=!1,a||Tl(t,!0)}function Gs(t){for(Ct=t.return;Ct;)switch(Ct.tag){case 5:case 31:case 13:ga=!1;return;case 27:case 3:ga=!0;return;default:Ct=Ct.return}}function oe(t){if(t!==Ct)return!1;if(!j)return Gs(t),j=!0,!1;var a=t.tag,l;if((l=a!==3&&a!==27)&&((l=a===5)&&(l=t.type,l=!(l!==\"form\"&&l!==\"button\")||Mo(t.type,t.memoizedProps)),l=!l),l&&et&&Tl(t),Gs(t),a===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));et=Or(t)}else if(a===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));et=Or(t)}else a===27?(a=et,wl(t.type)?(t=ko,ko=null,et=t):et=a):et=Ct?va(t.stateNode.nextSibling):null;return!0}function Ql(){et=Ct=null,j=!1}function hc(){var t=bl;return t!==null&&(Kt===null?Kt=t:Kt.push.apply(Kt,t),bl=null),t}function Un(t){bl===null?bl=[t]:bl.push(t)}var ao=ka(null),Fl=null,Qa=null;function il(t,a,l){tt(ao,a._currentValue),a._currentValue=l}function La(t){t._currentValue=ao.current,Mt(ao)}function lo(t,a,l){for(;t!==null;){var e=t.alternate;if((t.childLanes&a)!==a?(t.childLanes|=a,e!==null&&(e.childLanes|=a)):e!==null&&(e.childLanes&a)!==a&&(e.childLanes|=a),t===l)break;t=t.return}}function eo(t,a,l,e){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var i=n.dependencies;if(i!==null){var u=n.child;i=i.firstContext;t:for(;i!==null;){var c=i;i=n;for(var o=0;o<a.length;o++)if(c.context===a[o]){i.lanes|=l,c=i.alternate,c!==null&&(c.lanes|=l),lo(i.return,l,t),e||(u=null);break t}i=c.next}}else if(n.tag===18){if(u=n.return,u===null)throw Error(S(341));u.lanes|=l,i=u.alternate,i!==null&&(i.lanes|=l),lo(u,l,t),u=null}else u=n.child;if(u!==null)u.return=n;else for(u=n;u!==null;){if(u===t){u=null;break}if(n=u.sibling,n!==null){n.return=u.return,u=n;break}u=u.return}n=u}}function Le(t,a,l,e){t=null;for(var n=a,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var u=n.alternate;if(u===null)throw Error(S(387));if(u=u.memoizedProps,u!==null){var c=n.type;ia(n.pendingProps.value,u.value)||(t!==null?t.push(c):t=[c])}}else if(n===Xi.current){if(u=n.alternate,u===null)throw Error(S(387));u.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(jn):t=[jn])}n=n.return}t!==null&&eo(a,t,l,e),a.flags|=262144}function Fi(t){for(t=t.firstContext;t!==null;){if(!ia(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Xl(t){Fl=t,Qa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function _t(t){return _d(Fl,t)}function vi(t,a){return Fl===null&&Xl(t),_d(t,a)}function _d(t,a){var l=a._currentValue;if(a={context:a,memoizedValue:l,next:null},Qa===null){if(t===null)throw Error(S(308));Qa=a,t.dependencies={lanes:0,firstContext:a},t.flags|=524288}else Qa=Qa.next=a;return l}var jb=typeof AbortController<\"u\"?AbortController:function(){var t=[],a=this.signal={aborted:!1,addEventListener:function(l,e){t.push(e)}};this.abort=function(){a.aborted=!0,t.forEach(function(l){return l()})}},Gb=Nt.unstable_scheduleCallback,Qb=Nt.unstable_NormalPriority,ht={$$typeof:ja,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $o(){return{controller:new jb,data:new Map,refCount:0}}function Wn(t){t.refCount--,t.refCount===0&&Gb(Qb,function(){t.controller.abort()})}var yn=null,no=0,Ue=0,Ae=null;function Xb(t,a){if(yn===null){var l=yn=[];no=0,Ue=Nf(),Ae={status:\"pending\",value:void 0,then:function(e){l.push(e)}}}return no++,a.then(Qs,Qs),a}function Qs(){if(--no===0&&yn!==null){Ae!==null&&(Ae.status=\"fulfilled\");var t=yn;yn=null,Ue=0,Ae=null;for(var a=0;a<t.length;a++)(0,t[a])()}}function Lb(t,a){var l=[],e={status:\"pending\",value:null,reason:null,then:function(n){l.push(n)}};return t.then(function(){e.status=\"fulfilled\",e.value=a;for(var n=0;n<l.length;n++)(0,l[n])(a)},function(n){for(e.status=\"rejected\",e.reason=n,n=0;n<l.length;n++)(0,l[n])(void 0)}),e}var Xs=D.S;D.S=function(t,a){V0=aa(),typeof a==\"object\"&&a!==null&&typeof a.then==\"function\"&&Xb(t,a),Xs!==null&&Xs(t,a)};var Yl=ka(null);function Fo(){var t=Yl.current;return t!==null?t:P.pooledCache}function Di(t,a){a===null?tt(Yl,Yl.current):tt(Yl,a.pool)}function Dd(){var t=Fo();return t===null?null:{parent:ht._currentValue,pool:t}}var Ze=Error(S(460)),Io=Error(S(474)),Tu=Error(S(542)),Ii={then:function(){}};function Ls(t){return t=t.status,t===\"fulfilled\"||t===\"rejected\"}function Ud(t,a,l){switch(l=t[l],l===void 0?t.push(a):l!==a&&(a.then(Ga,Ga),a=l),a.status){case\"fulfilled\":return a.value;case\"rejected\":throw t=a.reason,Vs(t),t;default:if(typeof a.status==\"string\")a.then(Ga,Ga);else{if(t=P,t!==null&&100<t.shellSuspendCounter)throw Error(S(482));t=a,t.status=\"pending\",t.then(function(e){if(a.status===\"pending\"){var n=a;n.status=\"fulfilled\",n.value=e}},function(e){if(a.status===\"pending\"){var n=a;n.status=\"rejected\",n.reason=e}})}switch(a.status){case\"fulfilled\":return a.value;case\"rejected\":throw t=a.reason,Vs(t),t}throw jl=a,Ze}}function Hl(t){try{var a=t._init;return a(t._payload)}catch(l){throw l!==null&&typeof l==\"object\"&&typeof l.then==\"function\"?(jl=l,Ze):l}}var jl=null;function Zs(){if(jl===null)throw Error(S(459));var t=jl;return jl=null,t}function Vs(t){if(t===Ze||t===Tu)throw Error(S(483))}var we=null,Hn=0;function yi(t){var a=Hn;return Hn+=1,we===null&&(we=[]),Ud(we,t,a)}function un(t,a){a=a.props.ref,t.ref=a!==void 0?a:null}function xi(t,a){throw a.$$typeof===kp?Error(S(525)):(t=Object.prototype.toString.call(a),Error(S(31,t===\"[object Object]\"?\"object with keys {\"+Object.keys(a).join(\", \")+\"}\":t)))}function Hd(t){function a(b,d){if(t){var h=b.deletions;h===null?(b.deletions=[d],b.flags|=16):h.push(d)}}function l(b,d){if(!t)return null;for(;d!==null;)a(b,d),d=d.sibling;return null}function e(b){for(var d=new Map;b!==null;)b.key!==null?d.set(b.key,b):d.set(b.index,b),b=b.sibling;return d}function n(b,d){return b=Xa(b,d),b.index=0,b.sibling=null,b}function i(b,d,h){return b.index=h,t?(h=b.alternate,h!==null?(h=h.index,h<d?(b.flags|=67108866,d):h):(b.flags|=67108866,d)):(b.flags|=1048576,d)}function u(b){return t&&b.alternate===null&&(b.flags|=67108866),b}function c(b,d,h,y){return d===null||d.tag!==6?(d=bc(h,b.mode,y),d.return=b,d):(d=n(d,h),d.return=b,d)}function o(b,d,h,y){var T=h.type;return T===de?p(b,d,h.props.children,y,h.key):d!==null&&(d.elementType===T||typeof T==\"object\"&&T!==null&&T.$$typeof===el&&Hl(T)===d.type)?(d=n(d,h.props),un(d,h),d.return=b,d):(d=_i(h.type,h.key,h.props,null,b.mode,y),un(d,h),d.return=b,d)}function r(b,d,h,y){return d===null||d.tag!==4||d.stateNode.containerInfo!==h.containerInfo||d.stateNode.implementation!==h.implementation?(d=gc(h,b.mode,y),d.return=b,d):(d=n(d,h.children||[]),d.return=b,d)}function p(b,d,h,y,T){return d===null||d.tag!==7?(d=ql(h,b.mode,y,T),d.return=b,d):(d=n(d,h),d.return=b,d)}function v(b,d,h){if(typeof d==\"string\"&&d!==\"\"||typeof d==\"number\"||typeof d==\"bigint\")return d=bc(\"\"+d,b.mode,h),d.return=b,d;if(typeof d==\"object\"&&d!==null){switch(d.$$typeof){case si:return h=_i(d.type,d.key,d.props,null,b.mode,h),un(h,d),h.return=b,h;case rn:return d=gc(d,b.mode,h),d.return=b,d;case el:return d=Hl(d),v(b,d,h)}if(dn(d)||en(d))return d=ql(d,b.mode,h,null),d.return=b,d;if(typeof d.then==\"function\")return v(b,yi(d),h);if(d.$$typeof===ja)return v(b,vi(b,d),h);xi(b,d)}return null}function m(b,d,h,y){var T=d!==null?d.key:null;if(typeof h==\"string\"&&h!==\"\"||typeof h==\"number\"||typeof h==\"bigint\")return T!==null?null:c(b,d,\"\"+h,y);if(typeof h==\"object\"&&h!==null){switch(h.$$typeof){case si:return h.key===T?o(b,d,h,y):null;case rn:return h.key===T?r(b,d,h,y):null;case el:return h=Hl(h),m(b,d,h,y)}if(dn(h)||en(h))return T!==null?null:p(b,d,h,y,null);if(typeof h.then==\"function\")return m(b,d,yi(h),y);if(h.$$typeof===ja)return m(b,d,vi(b,h),y);xi(b,h)}return null}function g(b,d,h,y,T){if(typeof y==\"string\"&&y!==\"\"||typeof y==\"number\"||typeof y==\"bigint\")return b=b.get(h)||null,c(d,b,\"\"+y,T);if(typeof y==\"object\"&&y!==null){switch(y.$$typeof){case si:return b=b.get(y.key===null?h:y.key)||null,o(d,b,y,T);case rn:return b=b.get(y.key===null?h:y.key)||null,r(d,b,y,T);case el:return y=Hl(y),g(b,d,h,y,T)}if(dn(y)||en(y))return b=b.get(h)||null,p(d,b,y,T,null);if(typeof y.then==\"function\")return g(b,d,h,yi(y),T);if(y.$$typeof===ja)return g(b,d,h,vi(d,y),T);xi(d,y)}return null}function z(b,d,h,y){for(var T=null,k=null,M=d,C=d=0,A=null;M!==null&&C<h.length;C++){M.index>C?(A=M,M=null):A=M.sibling;var _=m(b,M,h[C],y);if(_===null){M===null&&(M=A);break}t&&M&&_.alternate===null&&a(b,M),d=i(_,d,C),k===null?T=_:k.sibling=_,k=_,M=A}if(C===h.length)return l(b,M),j&&qa(b,C),T;if(M===null){for(;C<h.length;C++)M=v(b,h[C],y),M!==null&&(d=i(M,d,C),k===null?T=M:k.sibling=M,k=M);return j&&qa(b,C),T}for(M=e(M);C<h.length;C++)A=g(M,b,C,h[C],y),A!==null&&(t&&A.alternate!==null&&M.delete(A.key===null?C:A.key),d=i(A,d,C),k===null?T=A:k.sibling=A,k=A);return t&&M.forEach(function(E){return a(b,E)}),j&&qa(b,C),T}function N(b,d,h,y){if(h==null)throw Error(S(151));for(var T=null,k=null,M=d,C=d=0,A=null,_=h.next();M!==null&&!_.done;C++,_=h.next()){M.index>C?(A=M,M=null):A=M.sibling;var E=m(b,M,_.value,y);if(E===null){M===null&&(M=A);break}t&&M&&E.alternate===null&&a(b,M),d=i(E,d,C),k===null?T=E:k.sibling=E,k=E,M=A}if(_.done)return l(b,M),j&&qa(b,C),T;if(M===null){for(;!_.done;C++,_=h.next())_=v(b,_.value,y),_!==null&&(d=i(_,d,C),k===null?T=_:k.sibling=_,k=_);return j&&qa(b,C),T}for(M=e(M);!_.done;C++,_=h.next())_=g(M,b,C,_.value,y),_!==null&&(t&&_.alternate!==null&&M.delete(_.key===null?C:_.key),d=i(_,d,C),k===null?T=_:k.sibling=_,k=_);return t&&M.forEach(function(rt){return a(b,rt)}),j&&qa(b,C),T}function w(b,d,h,y){if(typeof h==\"object\"&&h!==null&&h.type===de&&h.key===null&&(h=h.props.children),typeof h==\"object\"&&h!==null){switch(h.$$typeof){case si:t:{for(var T=h.key;d!==null;){if(d.key===T){if(T=h.type,T===de){if(d.tag===7){l(b,d.sibling),y=n(d,h.props.children),y.return=b,b=y;break t}}else if(d.elementType===T||typeof T==\"object\"&&T!==null&&T.$$typeof===el&&Hl(T)===d.type){l(b,d.sibling),y=n(d,h.props),un(y,h),y.return=b,b=y;break t}l(b,d);break}else a(b,d);d=d.sibling}h.type===de?(y=ql(h.props.children,b.mode,y,h.key),y.return=b,b=y):(y=_i(h.type,h.key,h.props,null,b.mode,y),un(y,h),y.return=b,b=y)}return u(b);case rn:t:{for(T=h.key;d!==null;){if(d.key===T)if(d.tag===4&&d.stateNode.containerInfo===h.containerInfo&&d.stateNode.implementation===h.implementation){l(b,d.sibling),y=n(d,h.children||[]),y.return=b,b=y;break t}else{l(b,d);break}else a(b,d);d=d.sibling}y=gc(h,b.mode,y),y.return=b,b=y}return u(b);case el:return h=Hl(h),w(b,d,h,y)}if(dn(h))return z(b,d,h,y);if(en(h)){if(T=en(h),typeof T!=\"function\")throw Error(S(150));return h=T.call(h),N(b,d,h,y)}if(typeof h.then==\"function\")return w(b,d,yi(h),y);if(h.$$typeof===ja)return w(b,d,vi(b,h),y);xi(b,h)}return typeof h==\"string\"&&h!==\"\"||typeof h==\"number\"||typeof h==\"bigint\"?(h=\"\"+h,d!==null&&d.tag===6?(l(b,d.sibling),y=n(d,h),y.return=b,b=y):(l(b,d),y=bc(h,b.mode,y),y.return=b,b=y),u(b)):l(b,d)}return function(b,d,h,y){try{Hn=0;var T=w(b,d,h,y);return we=null,T}catch(M){if(M===Ze||M===Tu)throw M;var k=Pt(29,M,null,b.mode);return k.lanes=y,k.return=b,k}}}var Ll=Hd(!0),Rd=Hd(!1),nl=!1;function Po(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function io(t,a){t=t.updateQueue,a.updateQueue===t&&(a.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function gl(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function hl(t,a,l){var e=t.updateQueue;if(e===null)return null;if(e=e.shared,(X&2)!==0){var n=e.pending;return n===null?a.next=a:(a.next=n.next,n.next=a),e.pending=a,a=Wi(t),Ad(t,null,l),a}return zu(t,e,a,l),Wi(t)}function xn(t,a,l){if(a=a.updateQueue,a!==null&&(a=a.shared,(l&4194048)!==0)){var e=a.lanes;e&=t.pendingLanes,l|=e,a.lanes=l,td(t,l)}}function vc(t,a){var l=t.updateQueue,e=t.alternate;if(e!==null&&(e=e.updateQueue,l===e)){var n=null,i=null;if(l=l.firstBaseUpdate,l!==null){do{var u={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};i===null?n=i=u:i=i.next=u,l=l.next}while(l!==null);i===null?n=i=a:i=i.next=a}else n=i=a;l={baseState:e.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:e.shared,callbacks:e.callbacks},t.updateQueue=l;return}t=l.lastBaseUpdate,t===null?l.firstBaseUpdate=a:t.next=a,l.lastBaseUpdate=a}var uo=!1;function Sn(){if(uo){var t=Ae;if(t!==null)throw t}}function Nn(t,a,l,e){uo=!1;var n=t.updateQueue;nl=!1;var i=n.firstBaseUpdate,u=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var o=c,r=o.next;o.next=null,u===null?i=r:u.next=r,u=o;var p=t.alternate;p!==null&&(p=p.updateQueue,c=p.lastBaseUpdate,c!==u&&(c===null?p.firstBaseUpdate=r:c.next=r,p.lastBaseUpdate=o))}if(i!==null){var v=n.baseState;u=0,p=r=o=null,c=i;do{var m=c.lane&-536870913,g=m!==c.lane;if(g?(Y&m)===m:(e&m)===m){m!==0&&m===Ue&&(uo=!0),p!==null&&(p=p.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var z=t,N=c;m=a;var w=l;switch(N.tag){case 1:if(z=N.payload,typeof z==\"function\"){v=z.call(w,v,m);break t}v=z;break t;case 3:z.flags=z.flags&-65537|128;case 0:if(z=N.payload,m=typeof z==\"function\"?z.call(w,v,m):z,m==null)break t;v=nt({},v,m);break t;case 2:nl=!0}}m=c.callback,m!==null&&(t.flags|=64,g&&(t.flags|=8192),g=n.callbacks,g===null?n.callbacks=[m]:g.push(m))}else g={lane:m,tag:c.tag,payload:c.payload,callback:c.callback,next:null},p===null?(r=p=g,o=v):p=p.next=g,u|=m;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;g=c,c=g.next,g.next=null,n.lastBaseUpdate=g,n.shared.pending=null}}while(!0);p===null&&(o=v),n.baseState=o,n.firstBaseUpdate=r,n.lastBaseUpdate=p,i===null&&(n.shared.lanes=0),Ml|=u,t.lanes=u,t.memoizedState=v}}function Bd(t,a){if(typeof t!=\"function\")throw Error(S(191,t));t.call(a)}function qd(t,a){var l=t.callbacks;if(l!==null)for(t.callbacks=null,t=0;t<l.length;t++)Bd(l[t],a)}var He=ka(null),Pi=ka(0);function Ks(t,a){t=$a,tt(Pi,t),tt(He,a),$a=t|a.baseLanes}function co(){tt(Pi,$a),tt(He,He.current)}function tf(){$a=Pi.current,Mt(He),Mt(Pi)}var ua=ka(null),ha=null;function ul(t){var a=t.alternate;tt(dt,dt.current&1),tt(ua,t),ha===null&&(a===null||He.current!==null||a.memoizedState!==null)&&(ha=t)}function oo(t){tt(dt,dt.current),tt(ua,t),ha===null&&(ha=t)}function Yd(t){t.tag===22?(tt(dt,dt.current),tt(ua,t),ha===null&&(ha=t)):cl(t)}function cl(){tt(dt,dt.current),tt(ua,ua.current)}function It(t){Mt(ua),ha===t&&(ha=null),Mt(dt)}var dt=ka(0);function tu(t){for(var a=t;a!==null;){if(a.tag===13){var l=a.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||wo(l)||Oo(l)))return a}else if(a.tag===19&&(a.memoizedProps.revealOrder===\"forwards\"||a.memoizedProps.revealOrder===\"backwards\"||a.memoizedProps.revealOrder===\"unstable_legacy-backwards\"||a.memoizedProps.revealOrder===\"together\")){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var Ka=0,H=null,I=null,bt=null,au=!1,Oe=!1,Zl=!1,lu=0,Rn=0,ke=null,Zb=0;function ot(){throw Error(S(321))}function af(t,a){if(a===null)return!1;for(var l=0;l<a.length&&l<t.length;l++)if(!ia(t[l],a[l]))return!1;return!0}function lf(t,a,l,e,n,i){return Ka=i,H=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,D.H=t===null||t.memoizedState===null?g0:pf,Zl=!1,i=l(e,n),Zl=!1,Oe&&(i=Gd(a,l,e,n)),jd(t),i}function jd(t){D.H=Bn;var a=I!==null&&I.next!==null;if(Ka=0,bt=I=H=null,au=!1,Rn=0,ke=null,a)throw Error(S(300));t===null||vt||(t=t.dependencies,t!==null&&Fi(t)&&(vt=!0))}function Gd(t,a,l,e){H=t;var n=0;do{if(Oe&&(ke=null),Rn=0,Oe=!1,25<=n)throw Error(S(301));if(n+=1,bt=I=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}D.H=h0,i=a(l,e)}while(Oe);return i}function Vb(){var t=D.H,a=t.useState()[0];return a=typeof a.then==\"function\"?$n(a):a,t=t.useState()[0],(I!==null?I.memoizedState:null)!==t&&(H.flags|=1024),a}function ef(){var t=lu!==0;return lu=0,t}function nf(t,a,l){a.updateQueue=t.updateQueue,a.flags&=-2053,t.lanes&=~l}function uf(t){if(au){for(t=t.memoizedState;t!==null;){var a=t.queue;a!==null&&(a.pending=null),t=t.next}au=!1}Ka=0,bt=I=H=null,Oe=!1,Rn=lu=0,ke=null}function Yt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return bt===null?H.memoizedState=bt=t:bt=bt.next=t,bt}function mt(){if(I===null){var t=H.alternate;t=t!==null?t.memoizedState:null}else t=I.next;var a=bt===null?H.memoizedState:bt.next;if(a!==null)bt=a,I=t;else{if(t===null)throw H.alternate===null?Error(S(467)):Error(S(310));I=t,t={memoizedState:I.memoizedState,baseState:I.baseState,baseQueue:I.baseQueue,queue:I.queue,next:null},bt===null?H.memoizedState=bt=t:bt=bt.next=t}return bt}function Eu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $n(t){var a=Rn;return Rn+=1,ke===null&&(ke=[]),t=Ud(ke,t,a),a=H,(bt===null?a.memoizedState:bt.next)===null&&(a=a.alternate,D.H=a===null||a.memoizedState===null?g0:pf),t}function Mu(t){if(t!==null&&typeof t==\"object\"){if(typeof t.then==\"function\")return $n(t);if(t.$$typeof===ja)return _t(t)}throw Error(S(438,String(t)))}function cf(t){var a=null,l=H.updateQueue;if(l!==null&&(a=l.memoCache),a==null){var e=H.alternate;e!==null&&(e=e.updateQueue,e!==null&&(e=e.memoCache,e!=null&&(a={data:e.data.map(function(n){return n.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),l===null&&(l=Eu(),H.updateQueue=l),l.memoCache=a,l=a.data[a.index],l===void 0)for(l=a.data[a.index]=Array(t),e=0;e<t;e++)l[e]=Cp;return a.index++,l}function Ja(t,a){return typeof a==\"function\"?a(t):a}function Ui(t){var a=mt();return of(a,I,t)}function of(t,a,l){var e=t.queue;if(e===null)throw Error(S(311));e.lastRenderedReducer=l;var n=t.baseQueue,i=e.pending;if(i!==null){if(n!==null){var u=n.next;n.next=i.next,i.next=u}a.baseQueue=n=i,e.pending=null}if(i=t.baseState,n===null)t.memoizedState=i;else{a=n.next;var c=u=null,o=null,r=a,p=!1;do{var v=r.lane&-536870913;if(v!==r.lane?(Y&v)===v:(Ka&v)===v){var m=r.revertLane;if(m===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null}),v===Ue&&(p=!0);else if((Ka&m)===m){r=r.next,m===Ue&&(p=!0);continue}else v={lane:0,revertLane:r.revertLane,gesture:null,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},o===null?(c=o=v,u=i):o=o.next=v,H.lanes|=m,Ml|=m;v=r.action,Zl&&l(i,v),i=r.hasEagerState?r.eagerState:l(i,v)}else m={lane:v,revertLane:r.revertLane,gesture:r.gesture,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},o===null?(c=o=m,u=i):o=o.next=m,H.lanes|=v,Ml|=v;r=r.next}while(r!==null&&r!==a);if(o===null?u=i:o.next=c,!ia(i,t.memoizedState)&&(vt=!0,p&&(l=Ae,l!==null)))throw l;t.memoizedState=i,t.baseState=u,t.baseQueue=o,e.lastRenderedState=i}return n===null&&(e.lanes=0),[t.memoizedState,e.dispatch]}function yc(t){var a=mt(),l=a.queue;if(l===null)throw Error(S(311));l.lastRenderedReducer=t;var e=l.dispatch,n=l.pending,i=a.memoizedState;if(n!==null){l.pending=null;var u=n=n.next;do i=t(i,u.action),u=u.next;while(u!==n);ia(i,a.memoizedState)||(vt=!0),a.memoizedState=i,a.baseQueue===null&&(a.baseState=i),l.lastRenderedState=i}return[i,e]}function Qd(t,a,l){var e=H,n=mt(),i=j;if(i){if(l===void 0)throw Error(S(407));l=l()}else l=a();var u=!ia((I||n).memoizedState,l);if(u&&(n.memoizedState=l,vt=!0),n=n.queue,ff(Zd.bind(null,e,n,t),[t]),n.getSnapshot!==a||u||bt!==null&&bt.memoizedState.tag&1){if(e.flags|=2048,Re(9,{destroy:void 0},Ld.bind(null,e,n,l,a),null),P===null)throw Error(S(349));i||(Ka&127)!==0||Xd(e,a,l)}return l}function Xd(t,a,l){t.flags|=16384,t={getSnapshot:a,value:l},a=H.updateQueue,a===null?(a=Eu(),H.updateQueue=a,a.stores=[t]):(l=a.stores,l===null?a.stores=[t]:l.push(t))}function Ld(t,a,l,e){a.value=l,a.getSnapshot=e,Vd(a)&&Kd(t)}function Zd(t,a,l){return l(function(){Vd(a)&&Kd(t)})}function Vd(t){var a=t.getSnapshot;t=t.value;try{var l=a();return!ia(t,l)}catch{return!0}}function Kd(t){var a=$l(t,2);a!==null&&Jt(a,t,2)}function fo(t){var a=Yt();if(typeof t==\"function\"){var l=t;if(t=l(),Zl){fl(!0);try{l()}finally{fl(!1)}}}return a.memoizedState=a.baseState=t,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ja,lastRenderedState:t},a}function Jd(t,a,l,e){return t.baseState=l,of(t,I,typeof e==\"function\"?e:Ja)}function Kb(t,a,l,e,n){if(wu(t))throw Error(S(485));if(t=a.action,t!==null){var i={payload:n,action:t,next:null,isTransition:!0,status:\"pending\",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};D.T!==null?l(!0):i.isTransition=!1,e(i),l=a.pending,l===null?(i.next=a.pending=i,Wd(a,i)):(i.next=l.next,a.pending=l.next=i)}}function Wd(t,a){var l=a.action,e=a.payload,n=t.state;if(a.isTransition){var i=D.T,u={};D.T=u;try{var c=l(n,e),o=D.S;o!==null&&o(u,c),Js(t,a,c)}catch(r){so(t,a,r)}finally{i!==null&&u.types!==null&&(i.types=u.types),D.T=i}}else try{i=l(n,e),Js(t,a,i)}catch(r){so(t,a,r)}}function Js(t,a,l){l!==null&&typeof l==\"object\"&&typeof l.then==\"function\"?l.then(function(e){Ws(t,a,e)},function(e){return so(t,a,e)}):Ws(t,a,l)}function Ws(t,a,l){a.status=\"fulfilled\",a.value=l,$d(a),t.state=l,a=t.pending,a!==null&&(l=a.next,l===a?t.pending=null:(l=l.next,a.next=l,Wd(t,l)))}function so(t,a,l){var e=t.pending;if(t.pending=null,e!==null){e=e.next;do a.status=\"rejected\",a.reason=l,$d(a),a=a.next;while(a!==e)}t.action=null}function $d(t){t=t.listeners;for(var a=0;a<t.length;a++)(0,t[a])()}function Fd(t,a){return a}function $s(t,a){if(j){var l=P.formState;if(l!==null){t:{var e=H;if(j){if(et){a:{for(var n=et,i=ga;n.nodeType!==8;){if(!i){n=null;break a}if(n=va(n.nextSibling),n===null){n=null;break a}}i=n.data,n=i===\"F!\"||i===\"F\"?n:null}if(n){et=va(n.nextSibling),e=n.data===\"F!\";break t}}Tl(e)}e=!1}e&&(a=l[0])}}return l=Yt(),l.memoizedState=l.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fd,lastRenderedState:a},l.queue=e,l=m0.bind(null,H,e),e.dispatch=l,e=fo(!1),i=mf.bind(null,H,!1,e.queue),e=Yt(),n={state:a,dispatch:null,action:t,pending:null},e.queue=n,l=Kb.bind(null,H,n,i,l),n.dispatch=l,e.memoizedState=t,[a,l,!1]}function Fs(t){var a=mt();return Id(a,I,t)}function Id(t,a,l){if(a=of(t,a,Fd)[0],t=Ui(Ja)[0],typeof a==\"object\"&&a!==null&&typeof a.then==\"function\")try{var e=$n(a)}catch(u){throw u===Ze?Tu:u}else e=a;a=mt();var n=a.queue,i=n.dispatch;return l!==a.memoizedState&&(H.flags|=2048,Re(9,{destroy:void 0},Jb.bind(null,n,l),null)),[e,i,t]}function Jb(t,a){t.action=a}function Is(t){var a=mt(),l=I;if(l!==null)return Id(a,l,t);mt(),a=a.memoizedState,l=mt();var e=l.queue.dispatch;return l.memoizedState=t,[a,e,!1]}function Re(t,a,l,e){return t={tag:t,create:l,deps:e,inst:a,next:null},a=H.updateQueue,a===null&&(a=Eu(),H.updateQueue=a),l=a.lastEffect,l===null?a.lastEffect=t.next=t:(e=l.next,l.next=t,t.next=e,a.lastEffect=t),t}function Pd(){return mt().memoizedState}function Hi(t,a,l,e){var n=Yt();H.flags|=t,n.memoizedState=Re(1|a,{destroy:void 0},l,e===void 0?null:e)}function Au(t,a,l,e){var n=mt();e=e===void 0?null:e;var i=n.memoizedState.inst;I!==null&&e!==null&&af(e,I.memoizedState.deps)?n.memoizedState=Re(a,i,l,e):(H.flags|=t,n.memoizedState=Re(1|a,i,l,e))}function Ps(t,a){Hi(8390656,8,t,a)}function ff(t,a){Au(2048,8,t,a)}function Wb(t){H.flags|=4;var a=H.updateQueue;if(a===null)a=Eu(),H.updateQueue=a,a.events=[t];else{var l=a.events;l===null?a.events=[t]:l.push(t)}}function t0(t){var a=mt().memoizedState;return Wb({ref:a,nextImpl:t}),function(){if((X&2)!==0)throw Error(S(440));return a.impl.apply(void 0,arguments)}}function a0(t,a){return Au(4,2,t,a)}function l0(t,a){return Au(4,4,t,a)}function e0(t,a){if(typeof a==\"function\"){t=t();var l=a(t);return function(){typeof l==\"function\"?l():a(null)}}if(a!=null)return t=t(),a.current=t,function(){a.current=null}}function n0(t,a,l){l=l!=null?l.concat([t]):null,Au(4,4,e0.bind(null,a,t),l)}function sf(){}function i0(t,a){var l=mt();a=a===void 0?null:a;var e=l.memoizedState;return a!==null&&af(a,e[1])?e[0]:(l.memoizedState=[t,a],t)}function u0(t,a){var l=mt();a=a===void 0?null:a;var e=l.memoizedState;if(a!==null&&af(a,e[1]))return e[0];if(e=t(),Zl){fl(!0);try{t()}finally{fl(!1)}}return l.memoizedState=[e,a],e}function rf(t,a,l){return l===void 0||(Ka&1073741824)!==0&&(Y&261930)===0?t.memoizedState=a:(t.memoizedState=l,t=J0(),H.lanes|=t,Ml|=t,l)}function c0(t,a,l,e){return ia(l,a)?l:He.current!==null?(t=rf(t,l,e),ia(t,a)||(vt=!0),t):(Ka&42)===0||(Ka&1073741824)!==0&&(Y&261930)===0?(vt=!0,t.memoizedState=l):(t=J0(),H.lanes|=t,Ml|=t,a)}function o0(t,a,l,e,n){var i=L.p;L.p=i!==0&&8>i?i:8;var u=D.T,c={};D.T=c,mf(t,!1,a,l);try{var o=n(),r=D.S;if(r!==null&&r(c,o),o!==null&&typeof o==\"object\"&&typeof o.then==\"function\"){var p=Lb(o,e);zn(t,a,p,na(t))}else zn(t,a,e,na(t))}catch(v){zn(t,a,{then:function(){},status:\"rejected\",reason:v},na())}finally{L.p=i,u!==null&&c.types!==null&&(u.types=c.types),D.T=u}}function $b(){}function ro(t,a,l,e){if(t.tag!==5)throw Error(S(476));var n=f0(t).queue;o0(t,n,a,Bl,l===null?$b:function(){return s0(t),l(e)})}function f0(t){var a=t.memoizedState;if(a!==null)return a;a={memoizedState:Bl,baseState:Bl,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ja,lastRenderedState:Bl},next:null};var l={};return a.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ja,lastRenderedState:l},next:null},t.memoizedState=a,t=t.alternate,t!==null&&(t.memoizedState=a),a}function s0(t){var a=f0(t);a.next===null&&(a=t.alternate.memoizedState),zn(t,a.next.queue,{},na())}function df(){return _t(jn)}function r0(){return mt().memoizedState}function d0(){return mt().memoizedState}function Fb(t){for(var a=t.return;a!==null;){switch(a.tag){case 24:case 3:var l=na();t=gl(l);var e=hl(a,t,l);e!==null&&(Jt(e,a,l),xn(e,a,l)),a={cache:$o()},t.payload=a;return}a=a.return}}function Ib(t,a,l){var e=na();l={lane:e,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},wu(t)?p0(a,l):(l=Vo(t,a,l,e),l!==null&&(Jt(l,t,e),b0(l,a,e)))}function m0(t,a,l){var e=na();zn(t,a,l,e)}function zn(t,a,l,e){var n={lane:e,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(wu(t))p0(a,n);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=a.lastRenderedReducer,i!==null))try{var u=a.lastRenderedState,c=i(u,l);if(n.hasEagerState=!0,n.eagerState=c,ia(c,u))return zu(t,a,n,0),P===null&&Nu(),!1}catch{}if(l=Vo(t,a,n,e),l!==null)return Jt(l,t,e),b0(l,a,e),!0}return!1}function mf(t,a,l,e){if(e={lane:2,revertLane:Nf(),gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},wu(t)){if(a)throw Error(S(479))}else a=Vo(t,l,e,2),a!==null&&Jt(a,t,2)}function wu(t){var a=t.alternate;return t===H||a!==null&&a===H}function p0(t,a){Oe=au=!0;var l=t.pending;l===null?a.next=a:(a.next=l.next,l.next=a),t.pending=a}function b0(t,a,l){if((l&4194048)!==0){var e=a.lanes;e&=t.pendingLanes,l|=e,a.lanes=l,td(t,l)}}var Bn={readContext:_t,use:Mu,useCallback:ot,useContext:ot,useEffect:ot,useImperativeHandle:ot,useLayoutEffect:ot,useInsertionEffect:ot,useMemo:ot,useReducer:ot,useRef:ot,useState:ot,useDebugValue:ot,useDeferredValue:ot,useTransition:ot,useSyncExternalStore:ot,useId:ot,useHostTransitionStatus:ot,useFormState:ot,useActionState:ot,useOptimistic:ot,useMemoCache:ot,useCacheRefresh:ot};Bn.useEffectEvent=ot;var g0={readContext:_t,use:Mu,useCallback:function(t,a){return Yt().memoizedState=[t,a===void 0?null:a],t},useContext:_t,useEffect:Ps,useImperativeHandle:function(t,a,l){l=l!=null?l.concat([t]):null,Hi(4194308,4,e0.bind(null,a,t),l)},useLayoutEffect:function(t,a){return Hi(4194308,4,t,a)},useInsertionEffect:function(t,a){Hi(4,2,t,a)},useMemo:function(t,a){var l=Yt();a=a===void 0?null:a;var e=t();if(Zl){fl(!0);try{t()}finally{fl(!1)}}return l.memoizedState=[e,a],e},useReducer:function(t,a,l){var e=Yt();if(l!==void 0){var n=l(a);if(Zl){fl(!0);try{l(a)}finally{fl(!1)}}}else n=a;return e.memoizedState=e.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},e.queue=t,t=t.dispatch=Ib.bind(null,H,t),[e.memoizedState,t]},useRef:function(t){var a=Yt();return t={current:t},a.memoizedState=t},useState:function(t){t=fo(t);var a=t.queue,l=m0.bind(null,H,a);return a.dispatch=l,[t.memoizedState,l]},useDebugValue:sf,useDeferredValue:function(t,a){var l=Yt();return rf(l,t,a)},useTransition:function(){var t=fo(!1);return t=o0.bind(null,H,t.queue,!0,!1),Yt().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,a,l){var e=H,n=Yt();if(j){if(l===void 0)throw Error(S(407));l=l()}else{if(l=a(),P===null)throw Error(S(349));(Y&127)!==0||Xd(e,a,l)}n.memoizedState=l;var i={value:l,getSnapshot:a};return n.queue=i,Ps(Zd.bind(null,e,i,t),[t]),e.flags|=2048,Re(9,{destroy:void 0},Ld.bind(null,e,i,l,a),null),l},useId:function(){var t=Yt(),a=P.identifierPrefix;if(j){var l=Aa,e=Ma;l=(e&~(1<<32-ea(e)-1)).toString(32)+l,a=\"_\"+a+\"R_\"+l,l=lu++,0<l&&(a+=\"H\"+l.toString(32)),a+=\"_\"}else l=Zb++,a=\"_\"+a+\"r_\"+l.toString(32)+\"_\";return t.memoizedState=a},useHostTransitionStatus:df,useFormState:$s,useActionState:$s,useOptimistic:function(t){var a=Yt();a.memoizedState=a.baseState=t;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=l,a=mf.bind(null,H,!0,l),l.dispatch=a,[t,a]},useMemoCache:cf,useCacheRefresh:function(){return Yt().memoizedState=Fb.bind(null,H)},useEffectEvent:function(t){var a=Yt(),l={impl:t};return a.memoizedState=l,function(){if((X&2)!==0)throw Error(S(440));return l.impl.apply(void 0,arguments)}}},pf={readContext:_t,use:Mu,useCallback:i0,useContext:_t,useEffect:ff,useImperativeHandle:n0,useInsertionEffect:a0,useLayoutEffect:l0,useMemo:u0,useReducer:Ui,useRef:Pd,useState:function(){return Ui(Ja)},useDebugValue:sf,useDeferredValue:function(t,a){var l=mt();return c0(l,I.memoizedState,t,a)},useTransition:function(){var t=Ui(Ja)[0],a=mt().memoizedState;return[typeof t==\"boolean\"?t:$n(t),a]},useSyncExternalStore:Qd,useId:r0,useHostTransitionStatus:df,useFormState:Fs,useActionState:Fs,useOptimistic:function(t,a){var l=mt();return Jd(l,I,t,a)},useMemoCache:cf,useCacheRefresh:d0};pf.useEffectEvent=t0;var h0={readContext:_t,use:Mu,useCallback:i0,useContext:_t,useEffect:ff,useImperativeHandle:n0,useInsertionEffect:a0,useLayoutEffect:l0,useMemo:u0,useReducer:yc,useRef:Pd,useState:function(){return yc(Ja)},useDebugValue:sf,useDeferredValue:function(t,a){var l=mt();return I===null?rf(l,t,a):c0(l,I.memoizedState,t,a)},useTransition:function(){var t=yc(Ja)[0],a=mt().memoizedState;return[typeof t==\"boolean\"?t:$n(t),a]},useSyncExternalStore:Qd,useId:r0,useHostTransitionStatus:df,useFormState:Is,useActionState:Is,useOptimistic:function(t,a){var l=mt();return I!==null?Jd(l,I,t,a):(l.baseState=t,[t,l.queue.dispatch])},useMemoCache:cf,useCacheRefresh:d0};h0.useEffectEvent=t0;function xc(t,a,l,e){a=t.memoizedState,l=l(e,a),l=l==null?a:nt({},a,l),t.memoizedState=l,t.lanes===0&&(t.updateQueue.baseState=l)}var mo={enqueueSetState:function(t,a,l){t=t._reactInternals;var e=na(),n=gl(e);n.payload=a,l!=null&&(n.callback=l),a=hl(t,n,e),a!==null&&(Jt(a,t,e),xn(a,t,e))},enqueueReplaceState:function(t,a,l){t=t._reactInternals;var e=na(),n=gl(e);n.tag=1,n.payload=a,l!=null&&(n.callback=l),a=hl(t,n,e),a!==null&&(Jt(a,t,e),xn(a,t,e))},enqueueForceUpdate:function(t,a){t=t._reactInternals;var l=na(),e=gl(l);e.tag=2,a!=null&&(e.callback=a),a=hl(t,e,l),a!==null&&(Jt(a,t,l),xn(a,t,l))}};function tr(t,a,l,e,n,i,u){return t=t.stateNode,typeof t.shouldComponentUpdate==\"function\"?t.shouldComponentUpdate(e,i,u):a.prototype&&a.prototype.isPureReactComponent?!_n(l,e)||!_n(n,i):!0}function ar(t,a,l,e){t=a.state,typeof a.componentWillReceiveProps==\"function\"&&a.componentWillReceiveProps(l,e),typeof a.UNSAFE_componentWillReceiveProps==\"function\"&&a.UNSAFE_componentWillReceiveProps(l,e),a.state!==t&&mo.enqueueReplaceState(a,a.state,null)}function Vl(t,a){var l=a;if(\"ref\"in a){l={};for(var e in a)e!==\"ref\"&&(l[e]=a[e])}if(t=t.defaultProps){l===a&&(l=nt({},l));for(var n in t)l[n]===void 0&&(l[n]=t[n])}return l}function v0(t){Ji(t)}function y0(t){console.error(t)}function x0(t){Ji(t)}function eu(t,a){try{var l=t.onUncaughtError;l(a.value,{componentStack:a.stack})}catch(e){setTimeout(function(){throw e})}}function lr(t,a,l){try{var e=t.onCaughtError;e(l.value,{componentStack:l.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function po(t,a,l){return l=gl(l),l.tag=3,l.payload={element:null},l.callback=function(){eu(t,a)},l}function S0(t){return t=gl(t),t.tag=3,t}function N0(t,a,l,e){var n=l.type.getDerivedStateFromError;if(typeof n==\"function\"){var i=e.value;t.payload=function(){return n(i)},t.callback=function(){lr(a,l,e)}}var u=l.stateNode;u!==null&&typeof u.componentDidCatch==\"function\"&&(t.callback=function(){lr(a,l,e),typeof n!=\"function\"&&(vl===null?vl=new Set([this]):vl.add(this));var c=e.stack;this.componentDidCatch(e.value,{componentStack:c!==null?c:\"\"})})}function Pb(t,a,l,e,n){if(l.flags|=32768,e!==null&&typeof e==\"object\"&&typeof e.then==\"function\"){if(a=l.alternate,a!==null&&Le(a,l,n,!0),l=ua.current,l!==null){switch(l.tag){case 31:case 13:return ha===null?ou():l.alternate===null&&ft===0&&(ft=3),l.flags&=-257,l.flags|=65536,l.lanes=n,e===Ii?l.flags|=16384:(a=l.updateQueue,a===null?l.updateQueue=new Set([e]):a.add(e),Cc(t,e,n)),!1;case 22:return l.flags|=65536,e===Ii?l.flags|=16384:(a=l.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([e])},l.updateQueue=a):(l=a.retryQueue,l===null?a.retryQueue=new Set([e]):l.add(e)),Cc(t,e,n)),!1}throw Error(S(435,l.tag))}return Cc(t,e,n),ou(),!1}if(j)return a=ua.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=n,e!==to&&(t=Error(S(422),{cause:e}),Un(ba(t,l)))):(e!==to&&(a=Error(S(423),{cause:e}),Un(ba(a,l))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,e=ba(e,l),n=po(t.stateNode,e,n),vc(t,n),ft!==4&&(ft=2)),!1;var i=Error(S(520),{cause:e});if(i=ba(i,l),Mn===null?Mn=[i]:Mn.push(i),ft!==4&&(ft=2),a===null)return!0;e=ba(e,l),l=a;do{switch(l.tag){case 3:return l.flags|=65536,t=n&-n,l.lanes|=t,t=po(l.stateNode,e,t),vc(l,t),!1;case 1:if(a=l.type,i=l.stateNode,(l.flags&128)===0&&(typeof a.getDerivedStateFromError==\"function\"||i!==null&&typeof i.componentDidCatch==\"function\"&&(vl===null||!vl.has(i))))return l.flags|=65536,n&=-n,l.lanes|=n,n=S0(n),N0(n,t,l,e),vc(l,n),!1}l=l.return}while(l!==null);return!1}var bf=Error(S(461)),vt=!1;function Ot(t,a,l,e){a.child=t===null?Rd(a,null,l,e):Ll(a,t.child,l,e)}function er(t,a,l,e,n){l=l.render;var i=a.ref;if(\"ref\"in e){var u={};for(var c in e)c!==\"ref\"&&(u[c]=e[c])}else u=e;return Xl(a),e=lf(t,a,l,u,i,n),c=ef(),t!==null&&!vt?(nf(t,a,n),Wa(t,a,n)):(j&&c&&Jo(a),a.flags|=1,Ot(t,a,e,n),a.child)}function nr(t,a,l,e,n){if(t===null){var i=l.type;return typeof i==\"function\"&&!Ko(i)&&i.defaultProps===void 0&&l.compare===null?(a.tag=15,a.type=i,z0(t,a,i,e,n)):(t=_i(l.type,null,e,a,a.mode,n),t.ref=a.ref,t.return=a,a.child=t)}if(i=t.child,!gf(t,n)){var u=i.memoizedProps;if(l=l.compare,l=l!==null?l:_n,l(u,e)&&t.ref===a.ref)return Wa(t,a,n)}return a.flags|=1,t=Xa(i,e),t.ref=a.ref,t.return=a,a.child=t}function z0(t,a,l,e,n){if(t!==null){var i=t.memoizedProps;if(_n(i,e)&&t.ref===a.ref)if(vt=!1,a.pendingProps=e=i,gf(t,n))(t.flags&131072)!==0&&(vt=!0);else return a.lanes=t.lanes,Wa(t,a,n)}return bo(t,a,l,e,n)}function T0(t,a,l,e){var n=e.children,i=t!==null?t.memoizedState:null;if(t===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.mode===\"hidden\"){if((a.flags&128)!==0){if(i=i!==null?i.baseLanes|l:l,t!==null){for(e=a.child=t.child,n=0;e!==null;)n=n|e.lanes|e.childLanes,e=e.sibling;e=n&~i}else e=0,a.child=null;return ir(t,a,i,l,e)}if((l&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},t!==null&&Di(a,i!==null?i.cachePool:null),i!==null?Ks(a,i):co(),Yd(a);else return e=a.lanes=536870912,ir(t,a,i!==null?i.baseLanes|l:l,l,e)}else i!==null?(Di(a,i.cachePool),Ks(a,i),cl(a),a.memoizedState=null):(t!==null&&Di(a,null),co(),cl(a));return Ot(t,a,n,l),a.child}function pn(t,a){return t!==null&&t.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function ir(t,a,l,e,n){var i=Fo();return i=i===null?null:{parent:ht._currentValue,pool:i},a.memoizedState={baseLanes:l,cachePool:i},t!==null&&Di(a,null),co(),Yd(a),t!==null&&Le(t,a,e,!0),a.childLanes=n,null}function Ri(t,a){return a=nu({mode:a.mode,children:a.children},t.mode),a.ref=t.ref,t.child=a,a.return=t,a}function ur(t,a,l){return Ll(a,t.child,null,l),t=Ri(a,a.pendingProps),t.flags|=2,It(a),a.memoizedState=null,t}function tg(t,a,l){var e=a.pendingProps,n=(a.flags&128)!==0;if(a.flags&=-129,t===null){if(j){if(e.mode===\"hidden\")return t=Ri(a,e),a.lanes=536870912,pn(null,t);if(oo(a),(t=et)?(t=gm(t,ga),t=t!==null&&t.data===\"&\"?t:null,t!==null&&(a.memoizedState={dehydrated:t,treeContext:zl!==null?{id:Ma,overflow:Aa}:null,retryLane:536870912,hydrationErrors:null},l=Od(t),l.return=a,a.child=l,Ct=a,et=null)):t=null,t===null)throw Tl(a);return a.lanes=536870912,null}return Ri(a,e)}var i=t.memoizedState;if(i!==null){var u=i.dehydrated;if(oo(a),n)if(a.flags&256)a.flags&=-257,a=ur(t,a,l);else if(a.memoizedState!==null)a.child=t.child,a.flags|=128,a=null;else throw Error(S(558));else if(vt||Le(t,a,l,!1),n=(l&t.childLanes)!==0,vt||n){if(e=P,e!==null&&(u=ad(e,l),u!==0&&u!==i.retryLane))throw i.retryLane=u,$l(t,u),Jt(e,t,u),bf;ou(),a=ur(t,a,l)}else t=i.treeContext,et=va(u.nextSibling),Ct=a,j=!0,bl=null,ga=!1,t!==null&&Cd(a,t),a=Ri(a,e),a.flags|=4096;return a}return t=Xa(t.child,{mode:e.mode,children:e.children}),t.ref=a.ref,a.child=t,t.return=a,t}function Bi(t,a){var l=a.ref;if(l===null)t!==null&&t.ref!==null&&(a.flags|=4194816);else{if(typeof l!=\"function\"&&typeof l!=\"object\")throw Error(S(284));(t===null||t.ref!==l)&&(a.flags|=4194816)}}function bo(t,a,l,e,n){return Xl(a),l=lf(t,a,l,e,void 0,n),e=ef(),t!==null&&!vt?(nf(t,a,n),Wa(t,a,n)):(j&&e&&Jo(a),a.flags|=1,Ot(t,a,l,n),a.child)}function cr(t,a,l,e,n,i){return Xl(a),a.updateQueue=null,l=Gd(a,e,l,n),jd(t),e=ef(),t!==null&&!vt?(nf(t,a,i),Wa(t,a,i)):(j&&e&&Jo(a),a.flags|=1,Ot(t,a,l,i),a.child)}function or(t,a,l,e,n){if(Xl(a),a.stateNode===null){var i=xe,u=l.contextType;typeof u==\"object\"&&u!==null&&(i=_t(u)),i=new l(e,i),a.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=mo,a.stateNode=i,i._reactInternals=a,i=a.stateNode,i.props=e,i.state=a.memoizedState,i.refs={},Po(a),u=l.contextType,i.context=typeof u==\"object\"&&u!==null?_t(u):xe,i.state=a.memoizedState,u=l.getDerivedStateFromProps,typeof u==\"function\"&&(xc(a,l,u,e),i.state=a.memoizedState),typeof l.getDerivedStateFromProps==\"function\"||typeof i.getSnapshotBeforeUpdate==\"function\"||typeof i.UNSAFE_componentWillMount!=\"function\"&&typeof i.componentWillMount!=\"function\"||(u=i.state,typeof i.componentWillMount==\"function\"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==\"function\"&&i.UNSAFE_componentWillMount(),u!==i.state&&mo.enqueueReplaceState(i,i.state,null),Nn(a,e,i,n),Sn(),i.state=a.memoizedState),typeof i.componentDidMount==\"function\"&&(a.flags|=4194308),e=!0}else if(t===null){i=a.stateNode;var c=a.memoizedProps,o=Vl(l,c);i.props=o;var r=i.context,p=l.contextType;u=xe,typeof p==\"object\"&&p!==null&&(u=_t(p));var v=l.getDerivedStateFromProps;p=typeof v==\"function\"||typeof i.getSnapshotBeforeUpdate==\"function\",c=a.pendingProps!==c,p||typeof i.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof i.componentWillReceiveProps!=\"function\"||(c||r!==u)&&ar(a,i,e,u),nl=!1;var m=a.memoizedState;i.state=m,Nn(a,e,i,n),Sn(),r=a.memoizedState,c||m!==r||nl?(typeof v==\"function\"&&(xc(a,l,v,e),r=a.memoizedState),(o=nl||tr(a,l,o,e,m,r,u))?(p||typeof i.UNSAFE_componentWillMount!=\"function\"&&typeof i.componentWillMount!=\"function\"||(typeof i.componentWillMount==\"function\"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount==\"function\"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount==\"function\"&&(a.flags|=4194308)):(typeof i.componentDidMount==\"function\"&&(a.flags|=4194308),a.memoizedProps=e,a.memoizedState=r),i.props=e,i.state=r,i.context=u,e=o):(typeof i.componentDidMount==\"function\"&&(a.flags|=4194308),e=!1)}else{i=a.stateNode,io(t,a),u=a.memoizedProps,p=Vl(l,u),i.props=p,v=a.pendingProps,m=i.context,r=l.contextType,o=xe,typeof r==\"object\"&&r!==null&&(o=_t(r)),c=l.getDerivedStateFromProps,(r=typeof c==\"function\"||typeof i.getSnapshotBeforeUpdate==\"function\")||typeof i.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof i.componentWillReceiveProps!=\"function\"||(u!==v||m!==o)&&ar(a,i,e,o),nl=!1,m=a.memoizedState,i.state=m,Nn(a,e,i,n),Sn();var g=a.memoizedState;u!==v||m!==g||nl||t!==null&&t.dependencies!==null&&Fi(t.dependencies)?(typeof c==\"function\"&&(xc(a,l,c,e),g=a.memoizedState),(p=nl||tr(a,l,p,e,m,g,o)||t!==null&&t.dependencies!==null&&Fi(t.dependencies))?(r||typeof i.UNSAFE_componentWillUpdate!=\"function\"&&typeof i.componentWillUpdate!=\"function\"||(typeof i.componentWillUpdate==\"function\"&&i.componentWillUpdate(e,g,o),typeof i.UNSAFE_componentWillUpdate==\"function\"&&i.UNSAFE_componentWillUpdate(e,g,o)),typeof i.componentDidUpdate==\"function\"&&(a.flags|=4),typeof i.getSnapshotBeforeUpdate==\"function\"&&(a.flags|=1024)):(typeof i.componentDidUpdate!=\"function\"||u===t.memoizedProps&&m===t.memoizedState||(a.flags|=4),typeof i.getSnapshotBeforeUpdate!=\"function\"||u===t.memoizedProps&&m===t.memoizedState||(a.flags|=1024),a.memoizedProps=e,a.memoizedState=g),i.props=e,i.state=g,i.context=o,e=p):(typeof i.componentDidUpdate!=\"function\"||u===t.memoizedProps&&m===t.memoizedState||(a.flags|=4),typeof i.getSnapshotBeforeUpdate!=\"function\"||u===t.memoizedProps&&m===t.memoizedState||(a.flags|=1024),e=!1)}return i=e,Bi(t,a),e=(a.flags&128)!==0,i||e?(i=a.stateNode,l=e&&typeof l.getDerivedStateFromError!=\"function\"?null:i.render(),a.flags|=1,t!==null&&e?(a.child=Ll(a,t.child,null,n),a.child=Ll(a,null,l,n)):Ot(t,a,l,n),a.memoizedState=i.state,t=a.child):t=Wa(t,a,n),t}function fr(t,a,l,e){return Ql(),a.flags|=256,Ot(t,a,l,e),a.child}var Sc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Nc(t){return{baseLanes:t,cachePool:Dd()}}function zc(t,a,l){return t=t!==null?t.childLanes&~l:0,a&&(t|=ta),t}function E0(t,a,l){var e=a.pendingProps,n=!1,i=(a.flags&128)!==0,u;if((u=i)||(u=t!==null&&t.memoizedState===null?!1:(dt.current&2)!==0),u&&(n=!0,a.flags&=-129),u=(a.flags&32)!==0,a.flags&=-33,t===null){if(j){if(n?ul(a):cl(a),(t=et)?(t=gm(t,ga),t=t!==null&&t.data!==\"&\"?t:null,t!==null&&(a.memoizedState={dehydrated:t,treeContext:zl!==null?{id:Ma,overflow:Aa}:null,retryLane:536870912,hydrationErrors:null},l=Od(t),l.return=a,a.child=l,Ct=a,et=null)):t=null,t===null)throw Tl(a);return Oo(t)?a.lanes=32:a.lanes=536870912,null}var c=e.children;return e=e.fallback,n?(cl(a),n=a.mode,c=nu({mode:\"hidden\",children:c},n),e=ql(e,n,l,null),c.return=a,e.return=a,c.sibling=e,a.child=c,e=a.child,e.memoizedState=Nc(l),e.childLanes=zc(t,u,l),a.memoizedState=Sc,pn(null,e)):(ul(a),go(a,c))}var o=t.memoizedState;if(o!==null&&(c=o.dehydrated,c!==null)){if(i)a.flags&256?(ul(a),a.flags&=-257,a=Tc(t,a,l)):a.memoizedState!==null?(cl(a),a.child=t.child,a.flags|=128,a=null):(cl(a),c=e.fallback,n=a.mode,e=nu({mode:\"visible\",children:e.children},n),c=ql(c,n,l,null),c.flags|=2,e.return=a,c.return=a,e.sibling=c,a.child=e,Ll(a,t.child,null,l),e=a.child,e.memoizedState=Nc(l),e.childLanes=zc(t,u,l),a.memoizedState=Sc,a=pn(null,e));else if(ul(a),Oo(c)){if(u=c.nextSibling&&c.nextSibling.dataset,u)var r=u.dgst;u=r,e=Error(S(419)),e.stack=\"\",e.digest=u,Un({value:e,source:null,stack:null}),a=Tc(t,a,l)}else if(vt||Le(t,a,l,!1),u=(l&t.childLanes)!==0,vt||u){if(u=P,u!==null&&(e=ad(u,l),e!==0&&e!==o.retryLane))throw o.retryLane=e,$l(t,e),Jt(u,t,e),bf;wo(c)||ou(),a=Tc(t,a,l)}else wo(c)?(a.flags|=192,a.child=t.child,a=null):(t=o.treeContext,et=va(c.nextSibling),Ct=a,j=!0,bl=null,ga=!1,t!==null&&Cd(a,t),a=go(a,e.children),a.flags|=4096);return a}return n?(cl(a),c=e.fallback,n=a.mode,o=t.child,r=o.sibling,e=Xa(o,{mode:\"hidden\",children:e.children}),e.subtreeFlags=o.subtreeFlags&65011712,r!==null?c=Xa(r,c):(c=ql(c,n,l,null),c.flags|=2),c.return=a,e.return=a,e.sibling=c,a.child=e,pn(null,e),e=a.child,c=t.child.memoizedState,c===null?c=Nc(l):(n=c.cachePool,n!==null?(o=ht._currentValue,n=n.parent!==o?{parent:o,pool:o}:n):n=Dd(),c={baseLanes:c.baseLanes|l,cachePool:n}),e.memoizedState=c,e.childLanes=zc(t,u,l),a.memoizedState=Sc,pn(t.child,e)):(ul(a),l=t.child,t=l.sibling,l=Xa(l,{mode:\"visible\",children:e.children}),l.return=a,l.sibling=null,t!==null&&(u=a.deletions,u===null?(a.deletions=[t],a.flags|=16):u.push(t)),a.child=l,a.memoizedState=null,l)}function go(t,a){return a=nu({mode:\"visible\",children:a},t.mode),a.return=t,t.child=a}function nu(t,a){return t=Pt(22,t,null,a),t.lanes=0,t}function Tc(t,a,l){return Ll(a,t.child,null,l),t=go(a,a.pendingProps.children),t.flags|=2,a.memoizedState=null,t}function sr(t,a,l){t.lanes|=a;var e=t.alternate;e!==null&&(e.lanes|=a),lo(t.return,a,l)}function Ec(t,a,l,e,n,i){var u=t.memoizedState;u===null?t.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:e,tail:l,tailMode:n,treeForkCount:i}:(u.isBackwards=a,u.rendering=null,u.renderingStartTime=0,u.last=e,u.tail=l,u.tailMode=n,u.treeForkCount=i)}function M0(t,a,l){var e=a.pendingProps,n=e.revealOrder,i=e.tail;e=e.children;var u=dt.current,c=(u&2)!==0;if(c?(u=u&1|2,a.flags|=128):u&=1,tt(dt,u),Ot(t,a,e,l),e=j?Dn:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=a.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&sr(t,l,a);else if(t.tag===19)sr(t,l,a);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===a)break t;for(;t.sibling===null;){if(t.return===null||t.return===a)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case\"forwards\":for(l=a.child,n=null;l!==null;)t=l.alternate,t!==null&&tu(t)===null&&(n=l),l=l.sibling;l=n,l===null?(n=a.child,a.child=null):(n=l.sibling,l.sibling=null),Ec(a,!1,n,l,i,e);break;case\"backwards\":case\"unstable_legacy-backwards\":for(l=null,n=a.child,a.child=null;n!==null;){if(t=n.alternate,t!==null&&tu(t)===null){a.child=n;break}t=n.sibling,n.sibling=l,l=n,n=t}Ec(a,!0,l,null,i,e);break;case\"together\":Ec(a,!1,null,null,void 0,e);break;default:a.memoizedState=null}return a.child}function Wa(t,a,l){if(t!==null&&(a.dependencies=t.dependencies),Ml|=a.lanes,(l&a.childLanes)===0)if(t!==null){if(Le(t,a,l,!1),(l&a.childLanes)===0)return null}else return null;if(t!==null&&a.child!==t.child)throw Error(S(153));if(a.child!==null){for(t=a.child,l=Xa(t,t.pendingProps),a.child=l,l.return=a;t.sibling!==null;)t=t.sibling,l=l.sibling=Xa(t,t.pendingProps),l.return=a;l.sibling=null}return a.child}function gf(t,a){return(t.lanes&a)!==0?!0:(t=t.dependencies,!!(t!==null&&Fi(t)))}function ag(t,a,l){switch(a.tag){case 3:Li(a,a.stateNode.containerInfo),il(a,ht,t.memoizedState.cache),Ql();break;case 27:case 5:Xc(a);break;case 4:Li(a,a.stateNode.containerInfo);break;case 10:il(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,oo(a),null;break;case 13:var e=a.memoizedState;if(e!==null)return e.dehydrated!==null?(ul(a),a.flags|=128,null):(l&a.child.childLanes)!==0?E0(t,a,l):(ul(a),t=Wa(t,a,l),t!==null?t.sibling:null);ul(a);break;case 19:var n=(t.flags&128)!==0;if(e=(l&a.childLanes)!==0,e||(Le(t,a,l,!1),e=(l&a.childLanes)!==0),n){if(e)return M0(t,a,l);a.flags|=128}if(n=a.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),tt(dt,dt.current),e)break;return null;case 22:return a.lanes=0,T0(t,a,l,a.pendingProps);case 24:il(a,ht,t.memoizedState.cache)}return Wa(t,a,l)}function A0(t,a,l){if(t!==null)if(t.memoizedProps!==a.pendingProps)vt=!0;else{if(!gf(t,l)&&(a.flags&128)===0)return vt=!1,ag(t,a,l);vt=(t.flags&131072)!==0}else vt=!1,j&&(a.flags&1048576)!==0&&kd(a,Dn,a.index);switch(a.lanes=0,a.tag){case 16:t:{var e=a.pendingProps;if(t=Hl(a.elementType),a.type=t,typeof t==\"function\")Ko(t)?(e=Vl(t,e),a.tag=1,a=or(null,a,t,e,l)):(a.tag=0,a=bo(null,a,t,e,l));else{if(t!=null){var n=t.$$typeof;if(n===Do){a.tag=11,a=er(null,a,t,e,l);break t}else if(n===Uo){a.tag=14,a=nr(null,a,t,e,l);break t}}throw a=Gc(t)||t,Error(S(306,a,\"\"))}}return a;case 0:return bo(t,a,a.type,a.pendingProps,l);case 1:return e=a.type,n=Vl(e,a.pendingProps),or(t,a,e,n,l);case 3:t:{if(Li(a,a.stateNode.containerInfo),t===null)throw Error(S(387));e=a.pendingProps;var i=a.memoizedState;n=i.element,io(t,a),Nn(a,e,null,l);var u=a.memoizedState;if(e=u.cache,il(a,ht,e),e!==i.cache&&eo(a,[ht],l,!0),Sn(),e=u.element,i.isDehydrated)if(i={element:e,isDehydrated:!1,cache:u.cache},a.updateQueue.baseState=i,a.memoizedState=i,a.flags&256){a=fr(t,a,e,l);break t}else if(e!==n){n=ba(Error(S(424)),a),Un(n),a=fr(t,a,e,l);break t}else for(t=a.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName===\"HTML\"?t.ownerDocument.body:t,et=va(t.firstChild),Ct=a,j=!0,bl=null,ga=!0,l=Rd(a,null,e,l),a.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Ql(),e===n){a=Wa(t,a,l);break t}Ot(t,a,e,l)}a=a.child}return a;case 26:return Bi(t,a),t===null?(l=_r(a.type,null,a.pendingProps,null))?a.memoizedState=l:j||(l=a.type,t=a.pendingProps,e=du(pl.current).createElement(l),e[kt]=a,e[Wt]=t,Dt(e,l,t),Et(e),a.stateNode=e):a.memoizedState=_r(a.type,t.memoizedProps,a.pendingProps,t.memoizedState),null;case 27:return Xc(a),t===null&&j&&(e=a.stateNode=hm(a.type,a.pendingProps,pl.current),Ct=a,ga=!0,n=et,wl(a.type)?(ko=n,et=va(e.firstChild)):et=n),Ot(t,a,a.pendingProps.children,l),Bi(t,a),t===null&&(a.flags|=4194304),a.child;case 5:return t===null&&j&&((n=e=et)&&(e=Og(e,a.type,a.pendingProps,ga),e!==null?(a.stateNode=e,Ct=a,et=va(e.firstChild),ga=!1,n=!0):n=!1),n||Tl(a)),Xc(a),n=a.type,i=a.pendingProps,u=t!==null?t.memoizedProps:null,e=i.children,Mo(n,i)?e=null:u!==null&&Mo(n,u)&&(a.flags|=32),a.memoizedState!==null&&(n=lf(t,a,Vb,null,null,l),jn._currentValue=n),Bi(t,a),Ot(t,a,e,l),a.child;case 6:return t===null&&j&&((t=l=et)&&(l=kg(l,a.pendingProps,ga),l!==null?(a.stateNode=l,Ct=a,et=null,t=!0):t=!1),t||Tl(a)),null;case 13:return E0(t,a,l);case 4:return Li(a,a.stateNode.containerInfo),e=a.pendingProps,t===null?a.child=Ll(a,null,e,l):Ot(t,a,e,l),a.child;case 11:return er(t,a,a.type,a.pendingProps,l);case 7:return Ot(t,a,a.pendingProps,l),a.child;case 8:return Ot(t,a,a.pendingProps.children,l),a.child;case 12:return Ot(t,a,a.pendingProps.children,l),a.child;case 10:return e=a.pendingProps,il(a,a.type,e.value),Ot(t,a,e.children,l),a.child;case 9:return n=a.type._context,e=a.pendingProps.children,Xl(a),n=_t(n),e=e(n),a.flags|=1,Ot(t,a,e,l),a.child;case 14:return nr(t,a,a.type,a.pendingProps,l);case 15:return z0(t,a,a.type,a.pendingProps,l);case 19:return M0(t,a,l);case 31:return tg(t,a,l);case 22:return T0(t,a,l,a.pendingProps);case 24:return Xl(a),e=_t(ht),t===null?(n=Fo(),n===null&&(n=P,i=$o(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=l),n=i),a.memoizedState={parent:e,cache:n},Po(a),il(a,ht,n)):((t.lanes&l)!==0&&(io(t,a),Nn(a,null,null,l),Sn()),n=t.memoizedState,i=a.memoizedState,n.parent!==e?(n={parent:e,cache:e},a.memoizedState=n,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=n),il(a,ht,e)):(e=i.cache,il(a,ht,e),e!==n.cache&&eo(a,[ht],l,!0))),Ot(t,a,a.pendingProps.children,l),a.child;case 29:throw a.pendingProps}throw Error(S(156,a.tag))}function Ua(t){t.flags|=4}function Mc(t,a,l,e,n){if((a=(t.mode&32)!==0)&&(a=!1),a){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(F0())t.flags|=8192;else throw jl=Ii,Io}else t.flags&=-16777217}function rr(t,a){if(a.type!==\"stylesheet\"||(a.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!xm(a))if(F0())t.flags|=8192;else throw jl=Ii,Io}function Si(t,a){a!==null&&(t.flags|=4),t.flags&16384&&(a=t.tag!==22?Ir():536870912,t.lanes|=a,Be|=a)}function cn(t,a){if(!j)switch(t.tailMode){case\"hidden\":a=t.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?t.tail=null:l.sibling=null;break;case\"collapsed\":l=t.tail;for(var e=null;l!==null;)l.alternate!==null&&(e=l),l=l.sibling;e===null?a||t.tail===null?t.tail=null:t.tail.sibling=null:e.sibling=null}}function lt(t){var a=t.alternate!==null&&t.alternate.child===t.child,l=0,e=0;if(a)for(var n=t.child;n!==null;)l|=n.lanes|n.childLanes,e|=n.subtreeFlags&65011712,e|=n.flags&65011712,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)l|=n.lanes|n.childLanes,e|=n.subtreeFlags,e|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=e,t.childLanes=l,a}function lg(t,a,l){var e=a.pendingProps;switch(Wo(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return lt(a),null;case 1:return lt(a),null;case 3:return l=a.stateNode,e=null,t!==null&&(e=t.memoizedState.cache),a.memoizedState.cache!==e&&(a.flags|=2048),La(ht),Ce(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(oe(a)?Ua(a):t===null||t.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,hc())),lt(a),null;case 26:var n=a.type,i=a.memoizedState;return t===null?(Ua(a),i!==null?(lt(a),rr(a,i)):(lt(a),Mc(a,n,null,e,l))):i?i!==t.memoizedState?(Ua(a),lt(a),rr(a,i)):(lt(a),a.flags&=-16777217):(t=t.memoizedProps,t!==e&&Ua(a),lt(a),Mc(a,n,t,e,l)),null;case 27:if(Zi(a),l=pl.current,n=a.type,t!==null&&a.stateNode!=null)t.memoizedProps!==e&&Ua(a);else{if(!e){if(a.stateNode===null)throw Error(S(166));return lt(a),null}t=Oa.current,oe(a)?js(a,t):(t=hm(n,e,l),a.stateNode=t,Ua(a))}return lt(a),null;case 5:if(Zi(a),n=a.type,t!==null&&a.stateNode!=null)t.memoizedProps!==e&&Ua(a);else{if(!e){if(a.stateNode===null)throw Error(S(166));return lt(a),null}if(i=Oa.current,oe(a))js(a,i);else{var u=du(pl.current);switch(i){case 1:i=u.createElementNS(\"http://www.w3.org/2000/svg\",n);break;case 2:i=u.createElementNS(\"http://www.w3.org/1998/Math/MathML\",n);break;default:switch(n){case\"svg\":i=u.createElementNS(\"http://www.w3.org/2000/svg\",n);break;case\"math\":i=u.createElementNS(\"http://www.w3.org/1998/Math/MathML\",n);break;case\"script\":i=u.createElement(\"div\"),i.innerHTML=\"<script><\\/script>\",i=i.removeChild(i.firstChild);break;case\"select\":i=typeof e.is==\"string\"?u.createElement(\"select\",{is:e.is}):u.createElement(\"select\"),e.multiple?i.multiple=!0:e.size&&(i.size=e.size);break;default:i=typeof e.is==\"string\"?u.createElement(n,{is:e.is}):u.createElement(n)}}i[kt]=a,i[Wt]=e;t:for(u=a.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===a)break t;for(;u.sibling===null;){if(u.return===null||u.return===a)break t;u=u.return}u.sibling.return=u.return,u=u.sibling}a.stateNode=i;t:switch(Dt(i,n,e),n){case\"button\":case\"input\":case\"select\":case\"textarea\":e=!!e.autoFocus;break t;case\"img\":e=!0;break t;default:e=!1}e&&Ua(a)}}return lt(a),Mc(a,a.type,t===null?null:t.memoizedProps,a.pendingProps,l),null;case 6:if(t&&a.stateNode!=null)t.memoizedProps!==e&&Ua(a);else{if(typeof e!=\"string\"&&a.stateNode===null)throw Error(S(166));if(t=pl.current,oe(a)){if(t=a.stateNode,l=a.memoizedProps,e=null,n=Ct,n!==null)switch(n.tag){case 27:case 5:e=n.memoizedProps}t[kt]=a,t=!!(t.nodeValue===l||e!==null&&e.suppressHydrationWarning===!0||mm(t.nodeValue,l)),t||Tl(a,!0)}else t=du(t).createTextNode(e),t[kt]=a,a.stateNode=t}return lt(a),null;case 31:if(l=a.memoizedState,t===null||t.memoizedState!==null){if(e=oe(a),l!==null){if(t===null){if(!e)throw Error(S(318));if(t=a.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(557));t[kt]=a}else Ql(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;lt(a),t=!1}else l=hc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),t=!0;if(!t)return a.flags&256?(It(a),a):(It(a),null);if((a.flags&128)!==0)throw Error(S(558))}return lt(a),null;case 13:if(e=a.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=oe(a),e!==null&&e.dehydrated!==null){if(t===null){if(!n)throw Error(S(318));if(n=a.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(S(317));n[kt]=a}else Ql(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;lt(a),n=!1}else n=hc(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return a.flags&256?(It(a),a):(It(a),null)}return It(a),(a.flags&128)!==0?(a.lanes=l,a):(l=e!==null,t=t!==null&&t.memoizedState!==null,l&&(e=a.child,n=null,e.alternate!==null&&e.alternate.memoizedState!==null&&e.alternate.memoizedState.cachePool!==null&&(n=e.alternate.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048)),l!==t&&l&&(a.child.flags|=8192),Si(a,a.updateQueue),lt(a),null);case 4:return Ce(),t===null&&zf(a.stateNode.containerInfo),lt(a),null;case 10:return La(a.type),lt(a),null;case 19:if(Mt(dt),e=a.memoizedState,e===null)return lt(a),null;if(n=(a.flags&128)!==0,i=e.rendering,i===null)if(n)cn(e,!1);else{if(ft!==0||t!==null&&(t.flags&128)!==0)for(t=a.child;t!==null;){if(i=tu(t),i!==null){for(a.flags|=128,cn(e,!1),t=i.updateQueue,a.updateQueue=t,Si(a,t),a.subtreeFlags=0,t=l,l=a.child;l!==null;)wd(l,t),l=l.sibling;return tt(dt,dt.current&1|2),j&&qa(a,e.treeForkCount),a.child}t=t.sibling}e.tail!==null&&aa()>uu&&(a.flags|=128,n=!0,cn(e,!1),a.lanes=4194304)}else{if(!n)if(t=tu(i),t!==null){if(a.flags|=128,n=!0,t=t.updateQueue,a.updateQueue=t,Si(a,t),cn(e,!0),e.tail===null&&e.tailMode===\"hidden\"&&!i.alternate&&!j)return lt(a),null}else 2*aa()-e.renderingStartTime>uu&&l!==536870912&&(a.flags|=128,n=!0,cn(e,!1),a.lanes=4194304);e.isBackwards?(i.sibling=a.child,a.child=i):(t=e.last,t!==null?t.sibling=i:a.child=i,e.last=i)}return e.tail!==null?(t=e.tail,e.rendering=t,e.tail=t.sibling,e.renderingStartTime=aa(),t.sibling=null,l=dt.current,tt(dt,n?l&1|2:l&1),j&&qa(a,e.treeForkCount),t):(lt(a),null);case 22:case 23:return It(a),tf(),e=a.memoizedState!==null,t!==null?t.memoizedState!==null!==e&&(a.flags|=8192):e&&(a.flags|=8192),e?(l&536870912)!==0&&(a.flags&128)===0&&(lt(a),a.subtreeFlags&6&&(a.flags|=8192)):lt(a),l=a.updateQueue,l!==null&&Si(a,l.retryQueue),l=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==l&&(a.flags|=2048),t!==null&&Mt(Yl),null;case 24:return l=null,t!==null&&(l=t.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),La(ht),lt(a),null;case 25:return null;case 30:return null}throw Error(S(156,a.tag))}function eg(t,a){switch(Wo(a),a.tag){case 1:return t=a.flags,t&65536?(a.flags=t&-65537|128,a):null;case 3:return La(ht),Ce(),t=a.flags,(t&65536)!==0&&(t&128)===0?(a.flags=t&-65537|128,a):null;case 26:case 27:case 5:return Zi(a),null;case 31:if(a.memoizedState!==null){if(It(a),a.alternate===null)throw Error(S(340));Ql()}return t=a.flags,t&65536?(a.flags=t&-65537|128,a):null;case 13:if(It(a),t=a.memoizedState,t!==null&&t.dehydrated!==null){if(a.alternate===null)throw Error(S(340));Ql()}return t=a.flags,t&65536?(a.flags=t&-65537|128,a):null;case 19:return Mt(dt),null;case 4:return Ce(),null;case 10:return La(a.type),null;case 22:case 23:return It(a),tf(),t!==null&&Mt(Yl),t=a.flags,t&65536?(a.flags=t&-65537|128,a):null;case 24:return La(ht),null;case 25:return null;default:return null}}function w0(t,a){switch(Wo(a),a.tag){case 3:La(ht),Ce();break;case 26:case 27:case 5:Zi(a);break;case 4:Ce();break;case 31:a.memoizedState!==null&&It(a);break;case 13:It(a);break;case 19:Mt(dt);break;case 10:La(a.type);break;case 22:case 23:It(a),tf(),t!==null&&Mt(Yl);break;case 24:La(ht)}}function Fn(t,a){try{var l=a.updateQueue,e=l!==null?l.lastEffect:null;if(e!==null){var n=e.next;l=n;do{if((l.tag&t)===t){e=void 0;var i=l.create,u=l.inst;e=i(),u.destroy=e}l=l.next}while(l!==n)}}catch(c){W(a,a.return,c)}}function El(t,a,l){try{var e=a.updateQueue,n=e!==null?e.lastEffect:null;if(n!==null){var i=n.next;e=i;do{if((e.tag&t)===t){var u=e.inst,c=u.destroy;if(c!==void 0){u.destroy=void 0,n=a;var o=l,r=c;try{r()}catch(p){W(n,o,p)}}}e=e.next}while(e!==i)}}catch(p){W(a,a.return,p)}}function O0(t){var a=t.updateQueue;if(a!==null){var l=t.stateNode;try{qd(a,l)}catch(e){W(t,t.return,e)}}}function k0(t,a,l){l.props=Vl(t.type,t.memoizedProps),l.state=t.memoizedState;try{l.componentWillUnmount()}catch(e){W(t,a,e)}}function Tn(t,a){try{var l=t.ref;if(l!==null){switch(t.tag){case 26:case 27:case 5:var e=t.stateNode;break;case 30:e=t.stateNode;break;default:e=t.stateNode}typeof l==\"function\"?t.refCleanup=l(e):l.current=e}}catch(n){W(t,a,n)}}function wa(t,a){var l=t.ref,e=t.refCleanup;if(l!==null)if(typeof e==\"function\")try{e()}catch(n){W(t,a,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof l==\"function\")try{l(null)}catch(n){W(t,a,n)}else l.current=null}function C0(t){var a=t.type,l=t.memoizedProps,e=t.stateNode;try{t:switch(a){case\"button\":case\"input\":case\"select\":case\"textarea\":l.autoFocus&&e.focus();break t;case\"img\":l.src?e.src=l.src:l.srcSet&&(e.srcset=l.srcSet)}}catch(n){W(t,t.return,n)}}function Ac(t,a,l){try{var e=t.stateNode;zg(e,t.type,l,a),e[Wt]=a}catch(n){W(t,t.return,n)}}function _0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&wl(t.type)||t.tag===4}function wc(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||_0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&wl(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ho(t,a,l){var e=t.tag;if(e===5||e===6)t=t.stateNode,a?(l.nodeType===9?l.body:l.nodeName===\"HTML\"?l.ownerDocument.body:l).insertBefore(t,a):(a=l.nodeType===9?l.body:l.nodeName===\"HTML\"?l.ownerDocument.body:l,a.appendChild(t),l=l._reactRootContainer,l!=null||a.onclick!==null||(a.onclick=Ga));else if(e!==4&&(e===27&&wl(t.type)&&(l=t.stateNode,a=null),t=t.child,t!==null))for(ho(t,a,l),t=t.sibling;t!==null;)ho(t,a,l),t=t.sibling}function iu(t,a,l){var e=t.tag;if(e===5||e===6)t=t.stateNode,a?l.insertBefore(t,a):l.appendChild(t);else if(e!==4&&(e===27&&wl(t.type)&&(l=t.stateNode),t=t.child,t!==null))for(iu(t,a,l),t=t.sibling;t!==null;)iu(t,a,l),t=t.sibling}function D0(t){var a=t.stateNode,l=t.memoizedProps;try{for(var e=t.type,n=a.attributes;n.length;)a.removeAttributeNode(n[0]);Dt(a,e,l),a[kt]=t,a[Wt]=l}catch(i){W(t,t.return,i)}}var Ya=!1,gt=!1,Oc=!1,dr=typeof WeakSet==\"function\"?WeakSet:Set,Tt=null;function ng(t,a){if(t=t.containerInfo,To=gu,t=xd(t),Lo(t)){if(\"selectionStart\"in t)var l={start:t.selectionStart,end:t.selectionEnd};else t:{l=(l=t.ownerDocument)&&l.defaultView||window;var e=l.getSelection&&l.getSelection();if(e&&e.rangeCount!==0){l=e.anchorNode;var n=e.anchorOffset,i=e.focusNode;e=e.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break t}var u=0,c=-1,o=-1,r=0,p=0,v=t,m=null;a:for(;;){for(var g;v!==l||n!==0&&v.nodeType!==3||(c=u+n),v!==i||e!==0&&v.nodeType!==3||(o=u+e),v.nodeType===3&&(u+=v.nodeValue.length),(g=v.firstChild)!==null;)m=v,v=g;for(;;){if(v===t)break a;if(m===l&&++r===n&&(c=u),m===i&&++p===e&&(o=u),(g=v.nextSibling)!==null)break;v=m,m=v.parentNode}v=g}l=c===-1||o===-1?null:{start:c,end:o}}else l=null}l=l||{start:0,end:0}}else l=null;for(Eo={focusedElem:t,selectionRange:l},gu=!1,Tt=a;Tt!==null;)if(a=Tt,t=a.child,(a.subtreeFlags&1028)!==0&&t!==null)t.return=a,Tt=t;else for(;Tt!==null;){switch(a=Tt,i=a.alternate,t=a.flags,a.tag){case 0:if((t&4)!==0&&(t=a.updateQueue,t=t!==null?t.events:null,t!==null))for(l=0;l<t.length;l++)n=t[l],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&i!==null){t=void 0,l=a,n=i.memoizedProps,i=i.memoizedState,e=l.stateNode;try{var z=Vl(l.type,n);t=e.getSnapshotBeforeUpdate(z,i),e.__reactInternalSnapshotBeforeUpdate=t}catch(N){W(l,l.return,N)}}break;case 3:if((t&1024)!==0){if(t=a.stateNode.containerInfo,l=t.nodeType,l===9)Ao(t);else if(l===1)switch(t.nodeName){case\"HEAD\":case\"HTML\":case\"BODY\":Ao(t);break;default:t.textContent=\"\"}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(S(163))}if(t=a.sibling,t!==null){t.return=a.return,Tt=t;break}Tt=a.return}}function U0(t,a,l){var e=l.flags;switch(l.tag){case 0:case 11:case 15:Ra(t,l),e&4&&Fn(5,l);break;case 1:if(Ra(t,l),e&4)if(t=l.stateNode,a===null)try{t.componentDidMount()}catch(u){W(l,l.return,u)}else{var n=Vl(l.type,a.memoizedProps);a=a.memoizedState;try{t.componentDidUpdate(n,a,t.__reactInternalSnapshotBeforeUpdate)}catch(u){W(l,l.return,u)}}e&64&&O0(l),e&512&&Tn(l,l.return);break;case 3:if(Ra(t,l),e&64&&(t=l.updateQueue,t!==null)){if(a=null,l.child!==null)switch(l.child.tag){case 27:case 5:a=l.child.stateNode;break;case 1:a=l.child.stateNode}try{qd(t,a)}catch(u){W(l,l.return,u)}}break;case 27:a===null&&e&4&&D0(l);case 26:case 5:Ra(t,l),a===null&&e&4&&C0(l),e&512&&Tn(l,l.return);break;case 12:Ra(t,l);break;case 31:Ra(t,l),e&4&&B0(t,l);break;case 13:Ra(t,l),e&4&&q0(t,l),e&64&&(t=l.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(l=mg.bind(null,l),Cg(t,l))));break;case 22:if(e=l.memoizedState!==null||Ya,!e){a=a!==null&&a.memoizedState!==null||gt,n=Ya;var i=gt;Ya=e,(gt=a)&&!i?Ba(t,l,(l.subtreeFlags&8772)!==0):Ra(t,l),Ya=n,gt=i}break;case 30:break;default:Ra(t,l)}}function H0(t){var a=t.alternate;a!==null&&(t.alternate=null,H0(a)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(a=t.stateNode,a!==null&&qo(a)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var ct=null,Vt=!1;function Ha(t,a,l){for(l=l.child;l!==null;)R0(t,a,l),l=l.sibling}function R0(t,a,l){if(la&&typeof la.onCommitFiberUnmount==\"function\")try{la.onCommitFiberUnmount(Ln,l)}catch{}switch(l.tag){case 26:gt||wa(l,a),Ha(t,a,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:gt||wa(l,a);var e=ct,n=Vt;wl(l.type)&&(ct=l.stateNode,Vt=!1),Ha(t,a,l),wn(l.stateNode),ct=e,Vt=n;break;case 5:gt||wa(l,a);case 6:if(e=ct,n=Vt,ct=null,Ha(t,a,l),ct=e,Vt=n,ct!==null)if(Vt)try{(ct.nodeType===9?ct.body:ct.nodeName===\"HTML\"?ct.ownerDocument.body:ct).removeChild(l.stateNode)}catch(i){W(l,a,i)}else try{ct.removeChild(l.stateNode)}catch(i){W(l,a,i)}break;case 18:ct!==null&&(Vt?(t=ct,Ar(t.nodeType===9?t.body:t.nodeName===\"HTML\"?t.ownerDocument.body:t,l.stateNode),Ge(t)):Ar(ct,l.stateNode));break;case 4:e=ct,n=Vt,ct=l.stateNode.containerInfo,Vt=!0,Ha(t,a,l),ct=e,Vt=n;break;case 0:case 11:case 14:case 15:El(2,l,a),gt||El(4,l,a),Ha(t,a,l);break;case 1:gt||(wa(l,a),e=l.stateNode,typeof e.componentWillUnmount==\"function\"&&k0(l,a,e)),Ha(t,a,l);break;case 21:Ha(t,a,l);break;case 22:gt=(e=gt)||l.memoizedState!==null,Ha(t,a,l),gt=e;break;default:Ha(t,a,l)}}function B0(t,a){if(a.memoizedState===null&&(t=a.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ge(t)}catch(l){W(a,a.return,l)}}}function q0(t,a){if(a.memoizedState===null&&(t=a.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ge(t)}catch(l){W(a,a.return,l)}}function ig(t){switch(t.tag){case 31:case 13:case 19:var a=t.stateNode;return a===null&&(a=t.stateNode=new dr),a;case 22:return t=t.stateNode,a=t._retryCache,a===null&&(a=t._retryCache=new dr),a;default:throw Error(S(435,t.tag))}}function Ni(t,a){var l=ig(t);a.forEach(function(e){if(!l.has(e)){l.add(e);var n=pg.bind(null,t,e);e.then(n,n)}})}function Lt(t,a){var l=a.deletions;if(l!==null)for(var e=0;e<l.length;e++){var n=l[e],i=t,u=a,c=u;t:for(;c!==null;){switch(c.tag){case 27:if(wl(c.type)){ct=c.stateNode,Vt=!1;break t}break;case 5:ct=c.stateNode,Vt=!1;break t;case 3:case 4:ct=c.stateNode.containerInfo,Vt=!0;break t}c=c.return}if(ct===null)throw Error(S(160));R0(i,u,n),ct=null,Vt=!1,i=n.alternate,i!==null&&(i.return=null),n.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)Y0(a,t),a=a.sibling}var Na=null;function Y0(t,a){var l=t.alternate,e=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Lt(a,t),Zt(t),e&4&&(El(3,t,t.return),Fn(3,t),El(5,t,t.return));break;case 1:Lt(a,t),Zt(t),e&512&&(gt||l===null||wa(l,l.return)),e&64&&Ya&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(l=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=l===null?e:l.concat(e))));break;case 26:var n=Na;if(Lt(a,t),Zt(t),e&512&&(gt||l===null||wa(l,l.return)),e&4){var i=l!==null?l.memoizedState:null;if(e=t.memoizedState,l===null)if(e===null)if(t.stateNode===null){t:{e=t.type,l=t.memoizedProps,n=n.ownerDocument||n;a:switch(e){case\"title\":i=n.getElementsByTagName(\"title\")[0],(!i||i[Kn]||i[kt]||i.namespaceURI===\"http://www.w3.org/2000/svg\"||i.hasAttribute(\"itemprop\"))&&(i=n.createElement(e),n.head.insertBefore(i,n.querySelector(\"head > title\"))),Dt(i,e,l),i[kt]=t,Et(i),e=i;break t;case\"link\":var u=Ur(\"link\",\"href\",n).get(e+(l.href||\"\"));if(u){for(var c=0;c<u.length;c++)if(i=u[c],i.getAttribute(\"href\")===(l.href==null||l.href===\"\"?null:l.href)&&i.getAttribute(\"rel\")===(l.rel==null?null:l.rel)&&i.getAttribute(\"title\")===(l.title==null?null:l.title)&&i.getAttribute(\"crossorigin\")===(l.crossOrigin==null?null:l.crossOrigin)){u.splice(c,1);break a}}i=n.createElement(e),Dt(i,e,l),n.head.appendChild(i);break;case\"meta\":if(u=Ur(\"meta\",\"content\",n).get(e+(l.content||\"\"))){for(c=0;c<u.length;c++)if(i=u[c],i.getAttribute(\"content\")===(l.content==null?null:\"\"+l.content)&&i.getAttribute(\"name\")===(l.name==null?null:l.name)&&i.getAttribute(\"property\")===(l.property==null?null:l.property)&&i.getAttribute(\"http-equiv\")===(l.httpEquiv==null?null:l.httpEquiv)&&i.getAttribute(\"charset\")===(l.charSet==null?null:l.charSet)){u.splice(c,1);break a}}i=n.createElement(e),Dt(i,e,l),n.head.appendChild(i);break;default:throw Error(S(468,e))}i[kt]=t,Et(i),e=i}t.stateNode=e}else Hr(n,t.type,t.stateNode);else t.stateNode=Dr(n,e,t.memoizedProps);else i!==e?(i===null?l.stateNode!==null&&(l=l.stateNode,l.parentNode.removeChild(l)):i.count--,e===null?Hr(n,t.type,t.stateNode):Dr(n,e,t.memoizedProps)):e===null&&t.stateNode!==null&&Ac(t,t.memoizedProps,l.memoizedProps)}break;case 27:Lt(a,t),Zt(t),e&512&&(gt||l===null||wa(l,l.return)),l!==null&&e&4&&Ac(t,t.memoizedProps,l.memoizedProps);break;case 5:if(Lt(a,t),Zt(t),e&512&&(gt||l===null||wa(l,l.return)),t.flags&32){n=t.stateNode;try{De(n,\"\")}catch(z){W(t,t.return,z)}}e&4&&t.stateNode!=null&&(n=t.memoizedProps,Ac(t,n,l!==null?l.memoizedProps:n)),e&1024&&(Oc=!0);break;case 6:if(Lt(a,t),Zt(t),e&4){if(t.stateNode===null)throw Error(S(162));e=t.memoizedProps,l=t.stateNode;try{l.nodeValue=e}catch(z){W(t,t.return,z)}}break;case 3:if(ji=null,n=Na,Na=mu(a.containerInfo),Lt(a,t),Na=n,Zt(t),e&4&&l!==null&&l.memoizedState.isDehydrated)try{Ge(a.containerInfo)}catch(z){W(t,t.return,z)}Oc&&(Oc=!1,j0(t));break;case 4:e=Na,Na=mu(t.stateNode.containerInfo),Lt(a,t),Zt(t),Na=e;break;case 12:Lt(a,t),Zt(t);break;case 31:Lt(a,t),Zt(t),e&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ni(t,e)));break;case 13:Lt(a,t),Zt(t),t.child.flags&8192&&t.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Ou=aa()),e&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ni(t,e)));break;case 22:n=t.memoizedState!==null;var o=l!==null&&l.memoizedState!==null,r=Ya,p=gt;if(Ya=r||n,gt=p||o,Lt(a,t),gt=p,Ya=r,Zt(t),e&8192)t:for(a=t.stateNode,a._visibility=n?a._visibility&-2:a._visibility|1,n&&(l===null||o||Ya||gt||Rl(t)),l=null,a=t;;){if(a.tag===5||a.tag===26){if(l===null){o=l=a;try{if(i=o.stateNode,n)u=i.style,typeof u.setProperty==\"function\"?u.setProperty(\"display\",\"none\",\"important\"):u.display=\"none\";else{c=o.stateNode;var v=o.memoizedProps.style,m=v!=null&&v.hasOwnProperty(\"display\")?v.display:null;c.style.display=m==null||typeof m==\"boolean\"?\"\":(\"\"+m).trim()}}catch(z){W(o,o.return,z)}}}else if(a.tag===6){if(l===null){o=a;try{o.stateNode.nodeValue=n?\"\":o.memoizedProps}catch(z){W(o,o.return,z)}}}else if(a.tag===18){if(l===null){o=a;try{var g=o.stateNode;n?wr(g,!0):wr(o.stateNode,!1)}catch(z){W(o,o.return,z)}}}else if((a.tag!==22&&a.tag!==23||a.memoizedState===null||a===t)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break t;for(;a.sibling===null;){if(a.return===null||a.return===t)break t;l===a&&(l=null),a=a.return}l===a&&(l=null),a.sibling.return=a.return,a=a.sibling}e&4&&(e=t.updateQueue,e!==null&&(l=e.retryQueue,l!==null&&(e.retryQueue=null,Ni(t,l))));break;case 19:Lt(a,t),Zt(t),e&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Ni(t,e)));break;case 30:break;case 21:break;default:Lt(a,t),Zt(t)}}function Zt(t){var a=t.flags;if(a&2){try{for(var l,e=t.return;e!==null;){if(_0(e)){l=e;break}e=e.return}if(l==null)throw Error(S(160));switch(l.tag){case 27:var n=l.stateNode,i=wc(t);iu(t,i,n);break;case 5:var u=l.stateNode;l.flags&32&&(De(u,\"\"),l.flags&=-33);var c=wc(t);iu(t,c,u);break;case 3:case 4:var o=l.stateNode.containerInfo,r=wc(t);ho(t,r,o);break;default:throw Error(S(161))}}catch(p){W(t,t.return,p)}t.flags&=-3}a&4096&&(t.flags&=-4097)}function j0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var a=t;j0(a),a.tag===5&&a.flags&1024&&a.stateNode.reset(),t=t.sibling}}function Ra(t,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)U0(t,a.alternate,a),a=a.sibling}function Rl(t){for(t=t.child;t!==null;){var a=t;switch(a.tag){case 0:case 11:case 14:case 15:El(4,a,a.return),Rl(a);break;case 1:wa(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount==\"function\"&&k0(a,a.return,l),Rl(a);break;case 27:wn(a.stateNode);case 26:case 5:wa(a,a.return),Rl(a);break;case 22:a.memoizedState===null&&Rl(a);break;case 30:Rl(a);break;default:Rl(a)}t=t.sibling}}function Ba(t,a,l){for(l=l&&(a.subtreeFlags&8772)!==0,a=a.child;a!==null;){var e=a.alternate,n=t,i=a,u=i.flags;switch(i.tag){case 0:case 11:case 15:Ba(n,i,l),Fn(4,i);break;case 1:if(Ba(n,i,l),e=i,n=e.stateNode,typeof n.componentDidMount==\"function\")try{n.componentDidMount()}catch(r){W(e,e.return,r)}if(e=i,n=e.updateQueue,n!==null){var c=e.stateNode;try{var o=n.shared.hiddenCallbacks;if(o!==null)for(n.shared.hiddenCallbacks=null,n=0;n<o.length;n++)Bd(o[n],c)}catch(r){W(e,e.return,r)}}l&&u&64&&O0(i),Tn(i,i.return);break;case 27:D0(i);case 26:case 5:Ba(n,i,l),l&&e===null&&u&4&&C0(i),Tn(i,i.return);break;case 12:Ba(n,i,l);break;case 31:Ba(n,i,l),l&&u&4&&B0(n,i);break;case 13:Ba(n,i,l),l&&u&4&&q0(n,i);break;case 22:i.memoizedState===null&&Ba(n,i,l),Tn(i,i.return);break;case 30:break;default:Ba(n,i,l)}a=a.sibling}}function hf(t,a){var l=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),t=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),t!==l&&(t!=null&&t.refCount++,l!=null&&Wn(l))}function vf(t,a){t=null,a.alternate!==null&&(t=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==t&&(a.refCount++,t!=null&&Wn(t))}function Sa(t,a,l,e){if(a.subtreeFlags&10256)for(a=a.child;a!==null;)G0(t,a,l,e),a=a.sibling}function G0(t,a,l,e){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Sa(t,a,l,e),n&2048&&Fn(9,a);break;case 1:Sa(t,a,l,e);break;case 3:Sa(t,a,l,e),n&2048&&(t=null,a.alternate!==null&&(t=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==t&&(a.refCount++,t!=null&&Wn(t)));break;case 12:if(n&2048){Sa(t,a,l,e),t=a.stateNode;try{var i=a.memoizedProps,u=i.id,c=i.onPostCommit;typeof c==\"function\"&&c(u,a.alternate===null?\"mount\":\"update\",t.passiveEffectDuration,-0)}catch(o){W(a,a.return,o)}}else Sa(t,a,l,e);break;case 31:Sa(t,a,l,e);break;case 13:Sa(t,a,l,e);break;case 23:break;case 22:i=a.stateNode,u=a.alternate,a.memoizedState!==null?i._visibility&2?Sa(t,a,l,e):En(t,a):i._visibility&2?Sa(t,a,l,e):(i._visibility|=2,se(t,a,l,e,(a.subtreeFlags&10256)!==0||!1)),n&2048&&hf(u,a);break;case 24:Sa(t,a,l,e),n&2048&&vf(a.alternate,a);break;default:Sa(t,a,l,e)}}function se(t,a,l,e,n){for(n=n&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var i=t,u=a,c=l,o=e,r=u.flags;switch(u.tag){case 0:case 11:case 15:se(i,u,c,o,n),Fn(8,u);break;case 23:break;case 22:var p=u.stateNode;u.memoizedState!==null?p._visibility&2?se(i,u,c,o,n):En(i,u):(p._visibility|=2,se(i,u,c,o,n)),n&&r&2048&&hf(u.alternate,u);break;case 24:se(i,u,c,o,n),n&&r&2048&&vf(u.alternate,u);break;default:se(i,u,c,o,n)}a=a.sibling}}function En(t,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var l=t,e=a,n=e.flags;switch(e.tag){case 22:En(l,e),n&2048&&hf(e.alternate,e);break;case 24:En(l,e),n&2048&&vf(e.alternate,e);break;default:En(l,e)}a=a.sibling}}var bn=8192;function fe(t,a,l){if(t.subtreeFlags&bn)for(t=t.child;t!==null;)Q0(t,a,l),t=t.sibling}function Q0(t,a,l){switch(t.tag){case 26:fe(t,a,l),t.flags&bn&&t.memoizedState!==null&&Xg(l,Na,t.memoizedState,t.memoizedProps);break;case 5:fe(t,a,l);break;case 3:case 4:var e=Na;Na=mu(t.stateNode.containerInfo),fe(t,a,l),Na=e;break;case 22:t.memoizedState===null&&(e=t.alternate,e!==null&&e.memoizedState!==null?(e=bn,bn=16777216,fe(t,a,l),bn=e):fe(t,a,l));break;default:fe(t,a,l)}}function X0(t){var a=t.alternate;if(a!==null&&(t=a.child,t!==null)){a.child=null;do a=t.sibling,t.sibling=null,t=a;while(t!==null)}}function on(t){var a=t.deletions;if((t.flags&16)!==0){if(a!==null)for(var l=0;l<a.length;l++){var e=a[l];Tt=e,Z0(e,t)}X0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)L0(t),t=t.sibling}function L0(t){switch(t.tag){case 0:case 11:case 15:on(t),t.flags&2048&&El(9,t,t.return);break;case 3:on(t);break;case 12:on(t);break;case 22:var a=t.stateNode;t.memoizedState!==null&&a._visibility&2&&(t.return===null||t.return.tag!==13)?(a._visibility&=-3,qi(t)):on(t);break;default:on(t)}}function qi(t){var a=t.deletions;if((t.flags&16)!==0){if(a!==null)for(var l=0;l<a.length;l++){var e=a[l];Tt=e,Z0(e,t)}X0(t)}for(t=t.child;t!==null;){switch(a=t,a.tag){case 0:case 11:case 15:El(8,a,a.return),qi(a);break;case 22:l=a.stateNode,l._visibility&2&&(l._visibility&=-3,qi(a));break;default:qi(a)}t=t.sibling}}function Z0(t,a){for(;Tt!==null;){var l=Tt;switch(l.tag){case 0:case 11:case 15:El(8,l,a);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var e=l.memoizedState.cachePool.pool;e!=null&&e.refCount++}break;case 24:Wn(l.memoizedState.cache)}if(e=l.child,e!==null)e.return=l,Tt=e;else t:for(l=t;Tt!==null;){e=Tt;var n=e.sibling,i=e.return;if(H0(e),e===l){Tt=null;break t}if(n!==null){n.return=i,Tt=n;break t}Tt=i}}}var ug={getCacheForType:function(t){var a=_t(ht),l=a.data.get(t);return l===void 0&&(l=t(),a.data.set(t,l)),l},cacheSignal:function(){return _t(ht).controller.signal}},cg=typeof WeakMap==\"function\"?WeakMap:Map,X=0,P=null,q=null,Y=0,J=0,Ft=null,rl=!1,Ve=!1,yf=!1,$a=0,ft=0,Ml=0,Gl=0,xf=0,ta=0,Be=0,Mn=null,Kt=null,vo=!1,Ou=0,V0=0,uu=1/0,cu=null,vl=null,St=0,yl=null,qe=null,Za=0,yo=0,xo=null,K0=null,An=0,So=null;function na(){return(X&2)!==0&&Y!==0?Y&-Y:D.T!==null?Nf():ld()}function J0(){if(ta===0)if((Y&536870912)===0||j){var t=di;di<<=1,(di&3932160)===0&&(di=262144),ta=t}else ta=536870912;return t=ua.current,t!==null&&(t.flags|=32),ta}function Jt(t,a,l){(t===P&&(J===2||J===9)||t.cancelPendingCommit!==null)&&(Ye(t,0),dl(t,Y,ta,!1)),Vn(t,l),((X&2)===0||t!==P)&&(t===P&&((X&2)===0&&(Gl|=l),ft===4&&dl(t,Y,ta,!1)),Ca(t))}function W0(t,a,l){if((X&6)!==0)throw Error(S(327));var e=!l&&(a&127)===0&&(a&t.expiredLanes)===0||Zn(t,a),n=e?sg(t,a):kc(t,a,!0),i=e;do{if(n===0){Ve&&!e&&dl(t,a,0,!1);break}else{if(l=t.current.alternate,i&&!og(l)){n=kc(t,a,!1),i=!1;continue}if(n===2){if(i=a,t.errorRecoveryDisabledLanes&i)var u=0;else u=t.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){a=u;t:{var c=t;n=Mn;var o=c.current.memoizedState.isDehydrated;if(o&&(Ye(c,u).flags|=256),u=kc(c,u,!1),u!==2){if(yf&&!o){c.errorRecoveryDisabledLanes|=i,Gl|=i,n=4;break t}i=Kt,Kt=n,i!==null&&(Kt===null?Kt=i:Kt.push.apply(Kt,i))}n=u}if(i=!1,n!==2)continue}}if(n===1){Ye(t,0),dl(t,a,0,!0);break}t:{switch(e=t,i=n,i){case 0:case 1:throw Error(S(345));case 4:if((a&4194048)!==a)break;case 6:dl(e,a,ta,!rl);break t;case 2:Kt=null;break;case 3:case 5:break;default:throw Error(S(329))}if((a&62914560)===a&&(n=Ou+300-aa(),10<n)){if(dl(e,a,ta,!rl),vu(e,0,!0)!==0)break t;Za=a,e.timeoutHandle=bm(mr.bind(null,e,l,Kt,cu,vo,a,ta,Gl,Be,rl,i,\"Throttled\",-0,0),n);break t}mr(e,l,Kt,cu,vo,a,ta,Gl,Be,rl,i,null,-0,0)}}break}while(!0);Ca(t)}function mr(t,a,l,e,n,i,u,c,o,r,p,v,m,g){if(t.timeoutHandle=-1,v=a.subtreeFlags,v&8192||(v&16785408)===16785408){v={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ga},Q0(a,i,v);var z=(i&62914560)===i?Ou-aa():(i&4194048)===i?V0-aa():0;if(z=Lg(v,z),z!==null){Za=i,t.cancelPendingCommit=z(br.bind(null,t,a,i,l,e,n,u,c,o,p,v,null,m,g)),dl(t,i,u,!r);return}}br(t,a,i,l,e,n,u,c,o)}function og(t){for(var a=t;;){var l=a.tag;if((l===0||l===11||l===15)&&a.flags&16384&&(l=a.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var e=0;e<l.length;e++){var n=l[e],i=n.getSnapshot;n=n.value;try{if(!ia(i(),n))return!1}catch{return!1}}if(l=a.child,a.subtreeFlags&16384&&l!==null)l.return=a,a=l;else{if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function dl(t,a,l,e){a&=~xf,a&=~Gl,t.suspendedLanes|=a,t.pingedLanes&=~a,e&&(t.warmLanes|=a),e=t.expirationTimes;for(var n=a;0<n;){var i=31-ea(n),u=1<<i;e[i]=-1,n&=~u}l!==0&&Pr(t,l,a)}function ku(){return(X&6)===0?(In(0,!1),!1):!0}function Sf(){if(q!==null){if(J===0)var t=q.return;else t=q,Qa=Fl=null,uf(t),we=null,Hn=0,t=q;for(;t!==null;)w0(t.alternate,t),t=t.return;q=null}}function Ye(t,a){var l=t.timeoutHandle;l!==-1&&(t.timeoutHandle=-1,Mg(l)),l=t.cancelPendingCommit,l!==null&&(t.cancelPendingCommit=null,l()),Za=0,Sf(),P=t,q=l=Xa(t.current,null),Y=a,J=0,Ft=null,rl=!1,Ve=Zn(t,a),yf=!1,Be=ta=xf=Gl=Ml=ft=0,Kt=Mn=null,vo=!1,(a&8)!==0&&(a|=a&32);var e=t.entangledLanes;if(e!==0)for(t=t.entanglements,e&=a;0<e;){var n=31-ea(e),i=1<<n;a|=t[n],e&=~i}return $a=a,Nu(),l}function $0(t,a){H=null,D.H=Bn,a===Ze||a===Tu?(a=Zs(),J=3):a===Io?(a=Zs(),J=4):J=a===bf?8:a!==null&&typeof a==\"object\"&&typeof a.then==\"function\"?6:1,Ft=a,q===null&&(ft=1,eu(t,ba(a,t.current)))}function F0(){var t=ua.current;return t===null?!0:(Y&4194048)===Y?ha===null:(Y&62914560)===Y||(Y&536870912)!==0?t===ha:!1}function I0(){var t=D.H;return D.H=Bn,t===null?Bn:t}function P0(){var t=D.A;return D.A=ug,t}function ou(){ft=4,rl||(Y&4194048)!==Y&&ua.current!==null||(Ve=!0),(Ml&134217727)===0&&(Gl&134217727)===0||P===null||dl(P,Y,ta,!1)}function kc(t,a,l){var e=X;X|=2;var n=I0(),i=P0();(P!==t||Y!==a)&&(cu=null,Ye(t,a)),a=!1;var u=ft;t:do try{if(J!==0&&q!==null){var c=q,o=Ft;switch(J){case 8:Sf(),u=6;break t;case 3:case 2:case 9:case 6:ua.current===null&&(a=!0);var r=J;if(J=0,Ft=null,ze(t,c,o,r),l&&Ve){u=0;break t}break;default:r=J,J=0,Ft=null,ze(t,c,o,r)}}fg(),u=ft;break}catch(p){$0(t,p)}while(!0);return a&&t.shellSuspendCounter++,Qa=Fl=null,X=e,D.H=n,D.A=i,q===null&&(P=null,Y=0,Nu()),u}function fg(){for(;q!==null;)tm(q)}function sg(t,a){var l=X;X|=2;var e=I0(),n=P0();P!==t||Y!==a?(cu=null,uu=aa()+500,Ye(t,a)):Ve=Zn(t,a);t:do try{if(J!==0&&q!==null){a=q;var i=Ft;a:switch(J){case 1:J=0,Ft=null,ze(t,a,i,1);break;case 2:case 9:if(Ls(i)){J=0,Ft=null,pr(a);break}a=function(){J!==2&&J!==9||P!==t||(J=7),Ca(t)},i.then(a,a);break t;case 3:J=7;break t;case 4:J=5;break t;case 7:Ls(i)?(J=0,Ft=null,pr(a)):(J=0,Ft=null,ze(t,a,i,7));break;case 5:var u=null;switch(q.tag){case 26:u=q.memoizedState;case 5:case 27:var c=q;if(u?xm(u):c.stateNode.complete){J=0,Ft=null;var o=c.sibling;if(o!==null)q=o;else{var r=c.return;r!==null?(q=r,Cu(r)):q=null}break a}}J=0,Ft=null,ze(t,a,i,5);break;case 6:J=0,Ft=null,ze(t,a,i,6);break;case 8:Sf(),ft=6;break t;default:throw Error(S(462))}}rg();break}catch(p){$0(t,p)}while(!0);return Qa=Fl=null,D.H=e,D.A=n,X=l,q!==null?0:(P=null,Y=0,Nu(),ft)}function rg(){for(;q!==null&&!Up();)tm(q)}function tm(t){var a=A0(t.alternate,t,$a);t.memoizedProps=t.pendingProps,a===null?Cu(t):q=a}function pr(t){var a=t,l=a.alternate;switch(a.tag){case 15:case 0:a=cr(l,a,a.pendingProps,a.type,void 0,Y);break;case 11:a=cr(l,a,a.pendingProps,a.type.render,a.ref,Y);break;case 5:uf(a);default:w0(l,a),a=q=wd(a,$a),a=A0(l,a,$a)}t.memoizedProps=t.pendingProps,a===null?Cu(t):q=a}function ze(t,a,l,e){Qa=Fl=null,uf(a),we=null,Hn=0;var n=a.return;try{if(Pb(t,n,a,l,Y)){ft=1,eu(t,ba(l,t.current)),q=null;return}}catch(i){if(n!==null)throw q=n,i;ft=1,eu(t,ba(l,t.current)),q=null;return}a.flags&32768?(j||e===1?t=!0:Ve||(Y&536870912)!==0?t=!1:(rl=t=!0,(e===2||e===9||e===3||e===6)&&(e=ua.current,e!==null&&e.tag===13&&(e.flags|=16384))),am(a,t)):Cu(a)}function Cu(t){var a=t;do{if((a.flags&32768)!==0){am(a,rl);return}t=a.return;var l=lg(a.alternate,a,$a);if(l!==null){q=l;return}if(a=a.sibling,a!==null){q=a;return}q=a=t}while(a!==null);ft===0&&(ft=5)}function am(t,a){do{var l=eg(t.alternate,t);if(l!==null){l.flags&=32767,q=l;return}if(l=t.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!a&&(t=t.sibling,t!==null)){q=t;return}q=t=l}while(t!==null);ft=6,q=null}function br(t,a,l,e,n,i,u,c,o){t.cancelPendingCommit=null;do _u();while(St!==0);if((X&6)!==0)throw Error(S(327));if(a!==null){if(a===t.current)throw Error(S(177));if(i=a.lanes|a.childLanes,i|=Zo,Lp(t,l,i,u,c,o),t===P&&(q=P=null,Y=0),qe=a,yl=t,Za=l,yo=i,xo=n,K0=e,(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,bg(Vi,function(){return um(),null})):(t.callbackNode=null,t.callbackPriority=0),e=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||e){e=D.T,D.T=null,n=L.p,L.p=2,u=X,X|=4;try{ng(t,a,l)}finally{X=u,L.p=n,D.T=e}}St=1,lm(),em(),nm()}}function lm(){if(St===1){St=0;var t=yl,a=qe,l=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||l){l=D.T,D.T=null;var e=L.p;L.p=2;var n=X;X|=4;try{Y0(a,t);var i=Eo,u=xd(t.containerInfo),c=i.focusedElem,o=i.selectionRange;if(u!==c&&c&&c.ownerDocument&&yd(c.ownerDocument.documentElement,c)){if(o!==null&&Lo(c)){var r=o.start,p=o.end;if(p===void 0&&(p=r),\"selectionStart\"in c)c.selectionStart=r,c.selectionEnd=Math.min(p,c.value.length);else{var v=c.ownerDocument||document,m=v&&v.defaultView||window;if(m.getSelection){var g=m.getSelection(),z=c.textContent.length,N=Math.min(o.start,z),w=o.end===void 0?N:Math.min(o.end,z);!g.extend&&N>w&&(u=w,w=N,N=u);var b=Bs(c,N),d=Bs(c,w);if(b&&d&&(g.rangeCount!==1||g.anchorNode!==b.node||g.anchorOffset!==b.offset||g.focusNode!==d.node||g.focusOffset!==d.offset)){var h=v.createRange();h.setStart(b.node,b.offset),g.removeAllRanges(),N>w?(g.addRange(h),g.extend(d.node,d.offset)):(h.setEnd(d.node,d.offset),g.addRange(h))}}}}for(v=[],g=c;g=g.parentNode;)g.nodeType===1&&v.push({element:g,left:g.scrollLeft,top:g.scrollTop});for(typeof c.focus==\"function\"&&c.focus(),c=0;c<v.length;c++){var y=v[c];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}gu=!!To,Eo=To=null}finally{X=n,L.p=e,D.T=l}}t.current=a,St=2}}function em(){if(St===2){St=0;var t=yl,a=qe,l=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||l){l=D.T,D.T=null;var e=L.p;L.p=2;var n=X;X|=4;try{U0(t,a.alternate,a)}finally{X=n,L.p=e,D.T=l}}St=3}}function nm(){if(St===4||St===3){St=0,Hp();var t=yl,a=qe,l=Za,e=K0;(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?St=5:(St=0,qe=yl=null,im(t,t.pendingLanes));var n=t.pendingLanes;if(n===0&&(vl=null),Bo(l),a=a.stateNode,la&&typeof la.onCommitFiberRoot==\"function\")try{la.onCommitFiberRoot(Ln,a,void 0,(a.current.flags&128)===128)}catch{}if(e!==null){a=D.T,n=L.p,L.p=2,D.T=null;try{for(var i=t.onRecoverableError,u=0;u<e.length;u++){var c=e[u];i(c.value,{componentStack:c.stack})}}finally{D.T=a,L.p=n}}(Za&3)!==0&&_u(),Ca(t),n=t.pendingLanes,(l&261930)!==0&&(n&42)!==0?t===So?An++:(An=0,So=t):An=0,In(0,!1)}}function im(t,a){(t.pooledCacheLanes&=a)===0&&(a=t.pooledCache,a!=null&&(t.pooledCache=null,Wn(a)))}function _u(){return lm(),em(),nm(),um()}function um(){if(St!==5)return!1;var t=yl,a=yo;yo=0;var l=Bo(Za),e=D.T,n=L.p;try{L.p=32>l?32:l,D.T=null,l=xo,xo=null;var i=yl,u=Za;if(St=0,qe=yl=null,Za=0,(X&6)!==0)throw Error(S(331));var c=X;if(X|=4,L0(i.current),G0(i,i.current,u,l),X=c,In(0,!1),la&&typeof la.onPostCommitFiberRoot==\"function\")try{la.onPostCommitFiberRoot(Ln,i)}catch{}return!0}finally{L.p=n,D.T=e,im(t,a)}}function gr(t,a,l){a=ba(l,a),a=po(t.stateNode,a,2),t=hl(t,a,2),t!==null&&(Vn(t,2),Ca(t))}function W(t,a,l){if(t.tag===3)gr(t,t,l);else for(;a!==null;){if(a.tag===3){gr(a,t,l);break}else if(a.tag===1){var e=a.stateNode;if(typeof a.type.getDerivedStateFromError==\"function\"||typeof e.componentDidCatch==\"function\"&&(vl===null||!vl.has(e))){t=ba(l,t),l=S0(2),e=hl(a,l,2),e!==null&&(N0(l,e,a,t),Vn(e,2),Ca(e));break}}a=a.return}}function Cc(t,a,l){var e=t.pingCache;if(e===null){e=t.pingCache=new cg;var n=new Set;e.set(a,n)}else n=e.get(a),n===void 0&&(n=new Set,e.set(a,n));n.has(l)||(yf=!0,n.add(l),t=dg.bind(null,t,a,l),a.then(t,t))}function dg(t,a,l){var e=t.pingCache;e!==null&&e.delete(a),t.pingedLanes|=t.suspendedLanes&l,t.warmLanes&=~l,P===t&&(Y&l)===l&&(ft===4||ft===3&&(Y&62914560)===Y&&300>aa()-Ou?(X&2)===0&&Ye(t,0):xf|=l,Be===Y&&(Be=0)),Ca(t)}function cm(t,a){a===0&&(a=Ir()),t=$l(t,a),t!==null&&(Vn(t,a),Ca(t))}function mg(t){var a=t.memoizedState,l=0;a!==null&&(l=a.retryLane),cm(t,l)}function pg(t,a){var l=0;switch(t.tag){case 31:case 13:var e=t.stateNode,n=t.memoizedState;n!==null&&(l=n.retryLane);break;case 19:e=t.stateNode;break;case 22:e=t.stateNode._retryCache;break;default:throw Error(S(314))}e!==null&&e.delete(a),cm(t,l)}function bg(t,a){return Ho(t,a)}var fu=null,re=null,No=!1,su=!1,_c=!1,ml=0;function Ca(t){t!==re&&t.next===null&&(re===null?fu=re=t:re=re.next=t),su=!0,No||(No=!0,hg())}function In(t,a){if(!_c&&su){_c=!0;do for(var l=!1,e=fu;e!==null;){if(!a)if(t!==0){var n=e.pendingLanes;if(n===0)var i=0;else{var u=e.suspendedLanes,c=e.pingedLanes;i=(1<<31-ea(42|t)+1)-1,i&=n&~(u&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(l=!0,hr(e,i))}else i=Y,i=vu(e,e===P?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),(i&3)===0||Zn(e,i)||(l=!0,hr(e,i));e=e.next}while(l);_c=!1}}function gg(){om()}function om(){su=No=!1;var t=0;ml!==0&&Eg()&&(t=ml);for(var a=aa(),l=null,e=fu;e!==null;){var n=e.next,i=fm(e,a);i===0?(e.next=null,l===null?fu=n:l.next=n,n===null&&(re=l)):(l=e,(t!==0||(i&3)!==0)&&(su=!0)),e=n}St!==0&&St!==5||In(t,!1),ml!==0&&(ml=0)}function fm(t,a){for(var l=t.suspendedLanes,e=t.pingedLanes,n=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var u=31-ea(i),c=1<<u,o=n[u];o===-1?((c&l)===0||(c&e)!==0)&&(n[u]=Xp(c,a)):o<=a&&(t.expiredLanes|=c),i&=~c}if(a=P,l=Y,l=vu(t,t===a?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),e=t.callbackNode,l===0||t===a&&(J===2||J===9)||t.cancelPendingCommit!==null)return e!==null&&e!==null&&cc(e),t.callbackNode=null,t.callbackPriority=0;if((l&3)===0||Zn(t,l)){if(a=l&-l,a===t.callbackPriority)return a;switch(e!==null&&cc(e),Bo(l)){case 2:case 8:l=$r;break;case 32:l=Vi;break;case 268435456:l=Fr;break;default:l=Vi}return e=sm.bind(null,t),l=Ho(l,e),t.callbackPriority=a,t.callbackNode=l,a}return e!==null&&e!==null&&cc(e),t.callbackPriority=2,t.callbackNode=null,2}function sm(t,a){if(St!==0&&St!==5)return t.callbackNode=null,t.callbackPriority=0,null;var l=t.callbackNode;if(_u()&&t.callbackNode!==l)return null;var e=Y;return e=vu(t,t===P?e:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),e===0?null:(W0(t,e,a),fm(t,aa()),t.callbackNode!=null&&t.callbackNode===l?sm.bind(null,t):null)}function hr(t,a){if(_u())return null;W0(t,a,!0)}function hg(){Ag(function(){(X&6)!==0?Ho(Wr,gg):om()})}function Nf(){if(ml===0){var t=Ue;t===0&&(t=ri,ri<<=1,(ri&261888)===0&&(ri=256)),ml=t}return ml}function vr(t){return t==null||typeof t==\"symbol\"||typeof t==\"boolean\"?null:typeof t==\"function\"?t:Oi(\"\"+t)}function yr(t,a){var l=a.ownerDocument.createElement(\"input\");return l.name=a.name,l.value=a.value,t.id&&l.setAttribute(\"form\",t.id),a.parentNode.insertBefore(l,a),t=new FormData(t),l.parentNode.removeChild(l),t}function vg(t,a,l,e,n){if(a===\"submit\"&&l&&l.stateNode===n){var i=vr((n[Wt]||null).action),u=e.submitter;u&&(a=(a=u[Wt]||null)?vr(a.formAction):u.getAttribute(\"formAction\"),a!==null&&(i=a,u=null));var c=new yu(\"action\",\"action\",null,e,n);t.push({event:c,listeners:[{instance:null,listener:function(){if(e.defaultPrevented){if(ml!==0){var o=u?yr(n,u):new FormData(n);ro(l,{pending:!0,data:o,method:n.method,action:i},null,o)}}else typeof i==\"function\"&&(c.preventDefault(),o=u?yr(n,u):new FormData(n),ro(l,{pending:!0,data:o,method:n.method,action:i},i,o))},currentTarget:n}]})}}for(zi=0;zi<Pc.length;zi++)Ti=Pc[zi],xr=Ti.toLowerCase(),Sr=Ti[0].toUpperCase()+Ti.slice(1),za(xr,\"on\"+Sr);var Ti,xr,Sr,zi;za(Nd,\"onAnimationEnd\");za(zd,\"onAnimationIteration\");za(Td,\"onAnimationStart\");za(\"dblclick\",\"onDoubleClick\");za(\"focusin\",\"onFocus\");za(\"focusout\",\"onBlur\");za(Rb,\"onTransitionRun\");za(Bb,\"onTransitionStart\");za(qb,\"onTransitionCancel\");za(Ed,\"onTransitionEnd\");_e(\"onMouseEnter\",[\"mouseout\",\"mouseover\"]);_e(\"onMouseLeave\",[\"mouseout\",\"mouseover\"]);_e(\"onPointerEnter\",[\"pointerout\",\"pointerover\"]);_e(\"onPointerLeave\",[\"pointerout\",\"pointerover\"]);Kl(\"onChange\",\"change click focusin focusout input keydown keyup selectionchange\".split(\" \"));Kl(\"onSelect\",\"focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange\".split(\" \"));Kl(\"onBeforeInput\",[\"compositionend\",\"keypress\",\"textInput\",\"paste\"]);Kl(\"onCompositionEnd\",\"compositionend focusout keydown keypress keyup mousedown\".split(\" \"));Kl(\"onCompositionStart\",\"compositionstart focusout keydown keypress keyup mousedown\".split(\" \"));Kl(\"onCompositionUpdate\",\"compositionupdate focusout keydown keypress keyup mousedown\".split(\" \"));var qn=\"abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting\".split(\" \"),yg=new Set(\"beforetoggle cancel close invalid load scroll scrollend toggle\".split(\" \").concat(qn));function rm(t,a){a=(a&4)!==0;for(var l=0;l<t.length;l++){var e=t[l],n=e.event;e=e.listeners;t:{var i=void 0;if(a)for(var u=e.length-1;0<=u;u--){var c=e[u],o=c.instance,r=c.currentTarget;if(c=c.listener,o!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=r;try{i(n)}catch(p){Ji(p)}n.currentTarget=null,i=o}else for(u=0;u<e.length;u++){if(c=e[u],o=c.instance,r=c.currentTarget,c=c.listener,o!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=r;try{i(n)}catch(p){Ji(p)}n.currentTarget=null,i=o}}}}function B(t,a){var l=a[Zc];l===void 0&&(l=a[Zc]=new Set);var e=t+\"__bubble\";l.has(e)||(dm(a,t,2,!1),l.add(e))}function Dc(t,a,l){var e=0;a&&(e|=4),dm(l,t,e,a)}var Ei=\"_reactListening\"+Math.random().toString(36).slice(2);function zf(t){if(!t[Ei]){t[Ei]=!0,ed.forEach(function(l){l!==\"selectionchange\"&&(yg.has(l)||Dc(l,!1,t),Dc(l,!0,t))});var a=t.nodeType===9?t:t.ownerDocument;a===null||a[Ei]||(a[Ei]=!0,Dc(\"selectionchange\",!1,a))}}function dm(t,a,l,e){switch(Em(a)){case 2:var n=Kg;break;case 8:n=Jg;break;default:n=Af}l=n.bind(null,a,l,t),n=void 0,!$c||a!==\"touchstart\"&&a!==\"touchmove\"&&a!==\"wheel\"||(n=!0),e?n!==void 0?t.addEventListener(a,l,{capture:!0,passive:n}):t.addEventListener(a,l,!0):n!==void 0?t.addEventListener(a,l,{passive:n}):t.addEventListener(a,l,!1)}function Uc(t,a,l,e,n){var i=e;if((a&1)===0&&(a&2)===0&&e!==null)t:for(;;){if(e===null)return;var u=e.tag;if(u===3||u===4){var c=e.stateNode.containerInfo;if(c===n)break;if(u===4)for(u=e.return;u!==null;){var o=u.tag;if((o===3||o===4)&&u.stateNode.containerInfo===n)return;u=u.return}for(;c!==null;){if(u=pe(c),u===null)return;if(o=u.tag,o===5||o===6||o===26||o===27){e=i=u;continue t}c=c.parentNode}}e=e.return}rd(function(){var r=i,p=jo(l),v=[];t:{var m=Md.get(t);if(m!==void 0){var g=yu,z=t;switch(t){case\"keypress\":if(Ci(l)===0)break t;case\"keydown\":case\"keyup\":g=pb;break;case\"focusin\":z=\"focus\",g=dc;break;case\"focusout\":z=\"blur\",g=dc;break;case\"beforeblur\":case\"afterblur\":g=dc;break;case\"click\":if(l.button===2)break t;case\"auxclick\":case\"dblclick\":case\"mousedown\":case\"mousemove\":case\"mouseup\":case\"mouseout\":case\"mouseover\":case\"contextmenu\":g=ws;break;case\"drag\":case\"dragend\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"dragstart\":case\"drop\":g=lb;break;case\"touchcancel\":case\"touchend\":case\"touchmove\":case\"touchstart\":g=hb;break;case Nd:case zd:case Td:g=ib;break;case Ed:g=yb;break;case\"scroll\":case\"scrollend\":g=tb;break;case\"wheel\":g=Sb;break;case\"copy\":case\"cut\":case\"paste\":g=cb;break;case\"gotpointercapture\":case\"lostpointercapture\":case\"pointercancel\":case\"pointerdown\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"pointerup\":g=ks;break;case\"toggle\":case\"beforetoggle\":g=zb}var N=(a&4)!==0,w=!N&&(t===\"scroll\"||t===\"scrollend\"),b=N?m!==null?m+\"Capture\":null:m;N=[];for(var d=r,h;d!==null;){var y=d;if(h=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||h===null||b===null||(y=kn(d,b),y!=null&&N.push(Yn(d,y,h))),w)break;d=d.return}0<N.length&&(m=new g(m,z,null,l,p),v.push({event:m,listeners:N}))}}if((a&7)===0){t:{if(m=t===\"mouseover\"||t===\"pointerover\",g=t===\"mouseout\"||t===\"pointerout\",m&&l!==Wc&&(z=l.relatedTarget||l.fromElement)&&(pe(z)||z[Qe]))break t;if((g||m)&&(m=p.window===p?p:(m=p.ownerDocument)?m.defaultView||m.parentWindow:window,g?(z=l.relatedTarget||l.toElement,g=r,z=z?pe(z):null,z!==null&&(w=Xn(z),N=z.tag,z!==w||N!==5&&N!==27&&N!==6)&&(z=null)):(g=null,z=r),g!==z)){if(N=ws,y=\"onMouseLeave\",b=\"onMouseEnter\",d=\"mouse\",(t===\"pointerout\"||t===\"pointerover\")&&(N=ks,y=\"onPointerLeave\",b=\"onPointerEnter\",d=\"pointer\"),w=g==null?m:mn(g),h=z==null?m:mn(z),m=new N(y,d+\"leave\",g,l,p),m.target=w,m.relatedTarget=h,y=null,pe(p)===r&&(N=new N(b,d+\"enter\",z,l,p),N.target=h,N.relatedTarget=w,y=N),w=y,g&&z)a:{for(N=xg,b=g,d=z,h=0,y=b;y;y=N(y))h++;y=0;for(var T=d;T;T=N(T))y++;for(;0<h-y;)b=N(b),h--;for(;0<y-h;)d=N(d),y--;for(;h--;){if(b===d||d!==null&&b===d.alternate){N=b;break a}b=N(b),d=N(d)}N=null}else N=null;g!==null&&Nr(v,m,g,N,!1),z!==null&&w!==null&&Nr(v,w,z,N,!0)}}t:{if(m=r?mn(r):window,g=m.nodeName&&m.nodeName.toLowerCase(),g===\"select\"||g===\"input\"&&m.type===\"file\")var k=Us;else if(Ds(m))if(hd)k=Db;else{k=Cb;var M=kb}else g=m.nodeName,!g||g.toLowerCase()!==\"input\"||m.type!==\"checkbox\"&&m.type!==\"radio\"?r&&Yo(r.elementType)&&(k=Us):k=_b;if(k&&(k=k(t,r))){gd(v,k,l,p);break t}M&&M(t,m,r),t===\"focusout\"&&r&&m.type===\"number\"&&r.memoizedProps.value!=null&&Jc(m,\"number\",m.value)}switch(M=r?mn(r):window,t){case\"focusin\":(Ds(M)||M.contentEditable===\"true\")&&(he=M,Fc=r,vn=null);break;case\"focusout\":vn=Fc=he=null;break;case\"mousedown\":Ic=!0;break;case\"contextmenu\":case\"mouseup\":case\"dragend\":Ic=!1,qs(v,l,p);break;case\"selectionchange\":if(Hb)break;case\"keydown\":case\"keyup\":qs(v,l,p)}var C;if(Xo)t:{switch(t){case\"compositionstart\":var A=\"onCompositionStart\";break t;case\"compositionend\":A=\"onCompositionEnd\";break t;case\"compositionupdate\":A=\"onCompositionUpdate\";break t}A=void 0}else ge?pd(t,l)&&(A=\"onCompositionEnd\"):t===\"keydown\"&&l.keyCode===229&&(A=\"onCompositionStart\");A&&(md&&l.locale!==\"ko\"&&(ge||A!==\"onCompositionStart\"?A===\"onCompositionEnd\"&&ge&&(C=dd()):(sl=p,Go=\"value\"in sl?sl.value:sl.textContent,ge=!0)),M=ru(r,A),0<M.length&&(A=new Os(A,t,null,l,p),v.push({event:A,listeners:M}),C?A.data=C:(C=bd(l),C!==null&&(A.data=C)))),(C=Eb?Mb(t,l):Ab(t,l))&&(A=ru(r,\"onBeforeInput\"),0<A.length&&(M=new Os(\"onBeforeInput\",\"beforeinput\",null,l,p),v.push({event:M,listeners:A}),M.data=C)),vg(v,t,r,l,p)}rm(v,a)})}function Yn(t,a,l){return{instance:t,listener:a,currentTarget:l}}function ru(t,a){for(var l=a+\"Capture\",e=[];t!==null;){var n=t,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=kn(t,l),n!=null&&e.unshift(Yn(t,n,i)),n=kn(t,a),n!=null&&e.push(Yn(t,n,i))),t.tag===3)return e;t=t.return}return[]}function xg(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Nr(t,a,l,e,n){for(var i=a._reactName,u=[];l!==null&&l!==e;){var c=l,o=c.alternate,r=c.stateNode;if(c=c.tag,o!==null&&o===e)break;c!==5&&c!==26&&c!==27||r===null||(o=r,n?(r=kn(l,i),r!=null&&u.unshift(Yn(l,r,o))):n||(r=kn(l,i),r!=null&&u.push(Yn(l,r,o)))),l=l.return}u.length!==0&&t.push({event:a,listeners:u})}var Sg=/\\r\\n?/g,Ng=/\\u0000|\\uFFFD/g;function zr(t){return(typeof t==\"string\"?t:\"\"+t).replace(Sg,`\n`).replace(Ng,\"\")}function mm(t,a){return a=zr(a),zr(t)===a}function F(t,a,l,e,n,i){switch(l){case\"children\":typeof e==\"string\"?a===\"body\"||a===\"textarea\"&&e===\"\"||De(t,e):(typeof e==\"number\"||typeof e==\"bigint\")&&a!==\"body\"&&De(t,\"\"+e);break;case\"className\":pi(t,\"class\",e);break;case\"tabIndex\":pi(t,\"tabindex\",e);break;case\"dir\":case\"role\":case\"viewBox\":case\"width\":case\"height\":pi(t,l,e);break;case\"style\":sd(t,e,i);break;case\"data\":if(a!==\"object\"){pi(t,\"data\",e);break}case\"src\":case\"href\":if(e===\"\"&&(a!==\"a\"||l!==\"href\")){t.removeAttribute(l);break}if(e==null||typeof e==\"function\"||typeof e==\"symbol\"||typeof e==\"boolean\"){t.removeAttribute(l);break}e=Oi(\"\"+e),t.setAttribute(l,e);break;case\"action\":case\"formAction\":if(typeof e==\"function\"){t.setAttribute(l,\"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')\");break}else typeof i==\"function\"&&(l===\"formAction\"?(a!==\"input\"&&F(t,a,\"name\",n.name,n,null),F(t,a,\"formEncType\",n.formEncType,n,null),F(t,a,\"formMethod\",n.formMethod,n,null),F(t,a,\"formTarget\",n.formTarget,n,null)):(F(t,a,\"encType\",n.encType,n,null),F(t,a,\"method\",n.method,n,null),F(t,a,\"target\",n.target,n,null)));if(e==null||typeof e==\"symbol\"||typeof e==\"boolean\"){t.removeAttribute(l);break}e=Oi(\"\"+e),t.setAttribute(l,e);break;case\"onClick\":e!=null&&(t.onclick=Ga);break;case\"onScroll\":e!=null&&B(\"scroll\",t);break;case\"onScrollEnd\":e!=null&&B(\"scrollend\",t);break;case\"dangerouslySetInnerHTML\":if(e!=null){if(typeof e!=\"object\"||!(\"__html\"in e))throw Error(S(61));if(l=e.__html,l!=null){if(n.children!=null)throw Error(S(60));t.innerHTML=l}}break;case\"multiple\":t.multiple=e&&typeof e!=\"function\"&&typeof e!=\"symbol\";break;case\"muted\":t.muted=e&&typeof e!=\"function\"&&typeof e!=\"symbol\";break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"defaultValue\":case\"defaultChecked\":case\"innerHTML\":case\"ref\":break;case\"autoFocus\":break;case\"xlinkHref\":if(e==null||typeof e==\"function\"||typeof e==\"boolean\"||typeof e==\"symbol\"){t.removeAttribute(\"xlink:href\");break}l=Oi(\"\"+e),t.setAttributeNS(\"http://www.w3.org/1999/xlink\",\"xlink:href\",l);break;case\"contentEditable\":case\"spellCheck\":case\"draggable\":case\"value\":case\"autoReverse\":case\"externalResourcesRequired\":case\"focusable\":case\"preserveAlpha\":e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"?t.setAttribute(l,\"\"+e):t.removeAttribute(l);break;case\"inert\":case\"allowFullScreen\":case\"async\":case\"autoPlay\":case\"controls\":case\"default\":case\"defer\":case\"disabled\":case\"disablePictureInPicture\":case\"disableRemotePlayback\":case\"formNoValidate\":case\"hidden\":case\"loop\":case\"noModule\":case\"noValidate\":case\"open\":case\"playsInline\":case\"readOnly\":case\"required\":case\"reversed\":case\"scoped\":case\"seamless\":case\"itemScope\":e&&typeof e!=\"function\"&&typeof e!=\"symbol\"?t.setAttribute(l,\"\"):t.removeAttribute(l);break;case\"capture\":case\"download\":e===!0?t.setAttribute(l,\"\"):e!==!1&&e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"?t.setAttribute(l,e):t.removeAttribute(l);break;case\"cols\":case\"rows\":case\"size\":case\"span\":e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"&&!isNaN(e)&&1<=e?t.setAttribute(l,e):t.removeAttribute(l);break;case\"rowSpan\":case\"start\":e==null||typeof e==\"function\"||typeof e==\"symbol\"||isNaN(e)?t.removeAttribute(l):t.setAttribute(l,e);break;case\"popover\":B(\"beforetoggle\",t),B(\"toggle\",t),wi(t,\"popover\",e);break;case\"xlinkActuate\":Da(t,\"http://www.w3.org/1999/xlink\",\"xlink:actuate\",e);break;case\"xlinkArcrole\":Da(t,\"http://www.w3.org/1999/xlink\",\"xlink:arcrole\",e);break;case\"xlinkRole\":Da(t,\"http://www.w3.org/1999/xlink\",\"xlink:role\",e);break;case\"xlinkShow\":Da(t,\"http://www.w3.org/1999/xlink\",\"xlink:show\",e);break;case\"xlinkTitle\":Da(t,\"http://www.w3.org/1999/xlink\",\"xlink:title\",e);break;case\"xlinkType\":Da(t,\"http://www.w3.org/1999/xlink\",\"xlink:type\",e);break;case\"xmlBase\":Da(t,\"http://www.w3.org/XML/1998/namespace\",\"xml:base\",e);break;case\"xmlLang\":Da(t,\"http://www.w3.org/XML/1998/namespace\",\"xml:lang\",e);break;case\"xmlSpace\":Da(t,\"http://www.w3.org/XML/1998/namespace\",\"xml:space\",e);break;case\"is\":wi(t,\"is\",e);break;case\"innerText\":case\"textContent\":break;default:(!(2<l.length)||l[0]!==\"o\"&&l[0]!==\"O\"||l[1]!==\"n\"&&l[1]!==\"N\")&&(l=Ip.get(l)||l,wi(t,l,e))}}function zo(t,a,l,e,n,i){switch(l){case\"style\":sd(t,e,i);break;case\"dangerouslySetInnerHTML\":if(e!=null){if(typeof e!=\"object\"||!(\"__html\"in e))throw Error(S(61));if(l=e.__html,l!=null){if(n.children!=null)throw Error(S(60));t.innerHTML=l}}break;case\"children\":typeof e==\"string\"?De(t,e):(typeof e==\"number\"||typeof e==\"bigint\")&&De(t,\"\"+e);break;case\"onScroll\":e!=null&&B(\"scroll\",t);break;case\"onScrollEnd\":e!=null&&B(\"scrollend\",t);break;case\"onClick\":e!=null&&(t.onclick=Ga);break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"innerHTML\":case\"ref\":break;case\"innerText\":case\"textContent\":break;default:if(!nd.hasOwnProperty(l))t:{if(l[0]===\"o\"&&l[1]===\"n\"&&(n=l.endsWith(\"Capture\"),a=l.slice(2,n?l.length-7:void 0),i=t[Wt]||null,i=i!=null?i[l]:null,typeof i==\"function\"&&t.removeEventListener(a,i,n),typeof e==\"function\")){typeof i!=\"function\"&&i!==null&&(l in t?t[l]=null:t.hasAttribute(l)&&t.removeAttribute(l)),t.addEventListener(a,e,n);break t}l in t?t[l]=e:e===!0?t.setAttribute(l,\"\"):wi(t,l,e)}}}function Dt(t,a,l){switch(a){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"img\":B(\"error\",t),B(\"load\",t);var e=!1,n=!1,i;for(i in l)if(l.hasOwnProperty(i)){var u=l[i];if(u!=null)switch(i){case\"src\":e=!0;break;case\"srcSet\":n=!0;break;case\"children\":case\"dangerouslySetInnerHTML\":throw Error(S(137,a));default:F(t,a,i,u,l,null)}}n&&F(t,a,\"srcSet\",l.srcSet,l,null),e&&F(t,a,\"src\",l.src,l,null);return;case\"input\":B(\"invalid\",t);var c=i=u=n=null,o=null,r=null;for(e in l)if(l.hasOwnProperty(e)){var p=l[e];if(p!=null)switch(e){case\"name\":n=p;break;case\"type\":u=p;break;case\"checked\":o=p;break;case\"defaultChecked\":r=p;break;case\"value\":i=p;break;case\"defaultValue\":c=p;break;case\"children\":case\"dangerouslySetInnerHTML\":if(p!=null)throw Error(S(137,a));break;default:F(t,a,e,p,l,null)}}cd(t,i,c,o,r,u,n,!1);return;case\"select\":B(\"invalid\",t),e=u=i=null;for(n in l)if(l.hasOwnProperty(n)&&(c=l[n],c!=null))switch(n){case\"value\":i=c;break;case\"defaultValue\":u=c;break;case\"multiple\":e=c;default:F(t,a,n,c,l,null)}a=i,l=u,t.multiple=!!e,a!=null?Ee(t,!!e,a,!1):l!=null&&Ee(t,!!e,l,!0);return;case\"textarea\":B(\"invalid\",t),i=n=e=null;for(u in l)if(l.hasOwnProperty(u)&&(c=l[u],c!=null))switch(u){case\"value\":e=c;break;case\"defaultValue\":n=c;break;case\"children\":i=c;break;case\"dangerouslySetInnerHTML\":if(c!=null)throw Error(S(91));break;default:F(t,a,u,c,l,null)}fd(t,e,n,i);return;case\"option\":for(o in l)l.hasOwnProperty(o)&&(e=l[o],e!=null)&&(o===\"selected\"?t.selected=e&&typeof e!=\"function\"&&typeof e!=\"symbol\":F(t,a,o,e,l,null));return;case\"dialog\":B(\"beforetoggle\",t),B(\"toggle\",t),B(\"cancel\",t),B(\"close\",t);break;case\"iframe\":case\"object\":B(\"load\",t);break;case\"video\":case\"audio\":for(e=0;e<qn.length;e++)B(qn[e],t);break;case\"image\":B(\"error\",t),B(\"load\",t);break;case\"details\":B(\"toggle\",t);break;case\"embed\":case\"source\":case\"link\":B(\"error\",t),B(\"load\",t);case\"area\":case\"base\":case\"br\":case\"col\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"track\":case\"wbr\":case\"menuitem\":for(r in l)if(l.hasOwnProperty(r)&&(e=l[r],e!=null))switch(r){case\"children\":case\"dangerouslySetInnerHTML\":throw Error(S(137,a));default:F(t,a,r,e,l,null)}return;default:if(Yo(a)){for(p in l)l.hasOwnProperty(p)&&(e=l[p],e!==void 0&&zo(t,a,p,e,l,void 0));return}}for(c in l)l.hasOwnProperty(c)&&(e=l[c],e!=null&&F(t,a,c,e,l,null))}function zg(t,a,l,e){switch(a){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"input\":var n=null,i=null,u=null,c=null,o=null,r=null,p=null;for(g in l){var v=l[g];if(l.hasOwnProperty(g)&&v!=null)switch(g){case\"checked\":break;case\"value\":break;case\"defaultValue\":o=v;default:e.hasOwnProperty(g)||F(t,a,g,null,e,v)}}for(var m in e){var g=e[m];if(v=l[m],e.hasOwnProperty(m)&&(g!=null||v!=null))switch(m){case\"type\":i=g;break;case\"name\":n=g;break;case\"checked\":r=g;break;case\"defaultChecked\":p=g;break;case\"value\":u=g;break;case\"defaultValue\":c=g;break;case\"children\":case\"dangerouslySetInnerHTML\":if(g!=null)throw Error(S(137,a));break;default:g!==v&&F(t,a,m,g,e,v)}}Kc(t,u,c,o,r,p,i,n);return;case\"select\":g=u=c=m=null;for(i in l)if(o=l[i],l.hasOwnProperty(i)&&o!=null)switch(i){case\"value\":break;case\"multiple\":g=o;default:e.hasOwnProperty(i)||F(t,a,i,null,e,o)}for(n in e)if(i=e[n],o=l[n],e.hasOwnProperty(n)&&(i!=null||o!=null))switch(n){case\"value\":m=i;break;case\"defaultValue\":c=i;break;case\"multiple\":u=i;default:i!==o&&F(t,a,n,i,e,o)}a=c,l=u,e=g,m!=null?Ee(t,!!l,m,!1):!!e!=!!l&&(a!=null?Ee(t,!!l,a,!0):Ee(t,!!l,l?[]:\"\",!1));return;case\"textarea\":g=m=null;for(c in l)if(n=l[c],l.hasOwnProperty(c)&&n!=null&&!e.hasOwnProperty(c))switch(c){case\"value\":break;case\"children\":break;default:F(t,a,c,null,e,n)}for(u in e)if(n=e[u],i=l[u],e.hasOwnProperty(u)&&(n!=null||i!=null))switch(u){case\"value\":m=n;break;case\"defaultValue\":g=n;break;case\"children\":break;case\"dangerouslySetInnerHTML\":if(n!=null)throw Error(S(91));break;default:n!==i&&F(t,a,u,n,e,i)}od(t,m,g);return;case\"option\":for(var z in l)m=l[z],l.hasOwnProperty(z)&&m!=null&&!e.hasOwnProperty(z)&&(z===\"selected\"?t.selected=!1:F(t,a,z,null,e,m));for(o in e)m=e[o],g=l[o],e.hasOwnProperty(o)&&m!==g&&(m!=null||g!=null)&&(o===\"selected\"?t.selected=m&&typeof m!=\"function\"&&typeof m!=\"symbol\":F(t,a,o,m,e,g));return;case\"img\":case\"link\":case\"area\":case\"base\":case\"br\":case\"col\":case\"embed\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"source\":case\"track\":case\"wbr\":case\"menuitem\":for(var N in l)m=l[N],l.hasOwnProperty(N)&&m!=null&&!e.hasOwnProperty(N)&&F(t,a,N,null,e,m);for(r in e)if(m=e[r],g=l[r],e.hasOwnProperty(r)&&m!==g&&(m!=null||g!=null))switch(r){case\"children\":case\"dangerouslySetInnerHTML\":if(m!=null)throw Error(S(137,a));break;default:F(t,a,r,m,e,g)}return;default:if(Yo(a)){for(var w in l)m=l[w],l.hasOwnProperty(w)&&m!==void 0&&!e.hasOwnProperty(w)&&zo(t,a,w,void 0,e,m);for(p in e)m=e[p],g=l[p],!e.hasOwnProperty(p)||m===g||m===void 0&&g===void 0||zo(t,a,p,m,e,g);return}}for(var b in l)m=l[b],l.hasOwnProperty(b)&&m!=null&&!e.hasOwnProperty(b)&&F(t,a,b,null,e,m);for(v in e)m=e[v],g=l[v],!e.hasOwnProperty(v)||m===g||m==null&&g==null||F(t,a,v,m,e,g)}function Tr(t){switch(t){case\"css\":case\"script\":case\"font\":case\"img\":case\"image\":case\"input\":case\"link\":return!0;default:return!1}}function Tg(){if(typeof performance.getEntriesByType==\"function\"){for(var t=0,a=0,l=performance.getEntriesByType(\"resource\"),e=0;e<l.length;e++){var n=l[e],i=n.transferSize,u=n.initiatorType,c=n.duration;if(i&&c&&Tr(u)){for(u=0,c=n.responseEnd,e+=1;e<l.length;e++){var o=l[e],r=o.startTime;if(r>c)break;var p=o.transferSize,v=o.initiatorType;p&&Tr(v)&&(o=o.responseEnd,u+=p*(o<c?1:(c-r)/(o-r)))}if(--e,a+=8*(i+u)/(n.duration/1e3),t++,10<t)break}}if(0<t)return a/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t==\"number\")?t:5}var To=null,Eo=null;function du(t){return t.nodeType===9?t:t.ownerDocument}function Er(t){switch(t){case\"http://www.w3.org/2000/svg\":return 1;case\"http://www.w3.org/1998/Math/MathML\":return 2;default:return 0}}function pm(t,a){if(t===0)switch(a){case\"svg\":return 1;case\"math\":return 2;default:return 0}return t===1&&a===\"foreignObject\"?0:t}function Mo(t,a){return t===\"textarea\"||t===\"noscript\"||typeof a.children==\"string\"||typeof a.children==\"number\"||typeof a.children==\"bigint\"||typeof a.dangerouslySetInnerHTML==\"object\"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var Hc=null;function Eg(){var t=window.event;return t&&t.type===\"popstate\"?t===Hc?!1:(Hc=t,!0):(Hc=null,!1)}var bm=typeof setTimeout==\"function\"?setTimeout:void 0,Mg=typeof clearTimeout==\"function\"?clearTimeout:void 0,Mr=typeof Promise==\"function\"?Promise:void 0,Ag=typeof queueMicrotask==\"function\"?queueMicrotask:typeof Mr<\"u\"?function(t){return Mr.resolve(null).then(t).catch(wg)}:bm;function wg(t){setTimeout(function(){throw t})}function wl(t){return t===\"head\"}function Ar(t,a){var l=a,e=0;do{var n=l.nextSibling;if(t.removeChild(l),n&&n.nodeType===8)if(l=n.data,l===\"/$\"||l===\"/&\"){if(e===0){t.removeChild(n),Ge(a);return}e--}else if(l===\"$\"||l===\"$?\"||l===\"$~\"||l===\"$!\"||l===\"&\")e++;else if(l===\"html\")wn(t.ownerDocument.documentElement);else if(l===\"head\"){l=t.ownerDocument.head,wn(l);for(var i=l.firstChild;i;){var u=i.nextSibling,c=i.nodeName;i[Kn]||c===\"SCRIPT\"||c===\"STYLE\"||c===\"LINK\"&&i.rel.toLowerCase()===\"stylesheet\"||l.removeChild(i),i=u}}else l===\"body\"&&wn(t.ownerDocument.body);l=n}while(l);Ge(a)}function wr(t,a){var l=t;t=0;do{var e=l.nextSibling;if(l.nodeType===1?a?(l._stashedDisplay=l.style.display,l.style.display=\"none\"):(l.style.display=l._stashedDisplay||\"\",l.getAttribute(\"style\")===\"\"&&l.removeAttribute(\"style\")):l.nodeType===3&&(a?(l._stashedText=l.nodeValue,l.nodeValue=\"\"):l.nodeValue=l._stashedText||\"\"),e&&e.nodeType===8)if(l=e.data,l===\"/$\"){if(t===0)break;t--}else l!==\"$\"&&l!==\"$?\"&&l!==\"$~\"&&l!==\"$!\"||t++;l=e}while(l)}function Ao(t){var a=t.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var l=a;switch(a=a.nextSibling,l.nodeName){case\"HTML\":case\"HEAD\":case\"BODY\":Ao(l),qo(l);continue;case\"SCRIPT\":case\"STYLE\":continue;case\"LINK\":if(l.rel.toLowerCase()===\"stylesheet\")continue}t.removeChild(l)}}function Og(t,a,l,e){for(;t.nodeType===1;){var n=l;if(t.nodeName.toLowerCase()!==a.toLowerCase()){if(!e&&(t.nodeName!==\"INPUT\"||t.type!==\"hidden\"))break}else if(e){if(!t[Kn])switch(a){case\"meta\":if(!t.hasAttribute(\"itemprop\"))break;return t;case\"link\":if(i=t.getAttribute(\"rel\"),i===\"stylesheet\"&&t.hasAttribute(\"data-precedence\"))break;if(i!==n.rel||t.getAttribute(\"href\")!==(n.href==null||n.href===\"\"?null:n.href)||t.getAttribute(\"crossorigin\")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute(\"title\")!==(n.title==null?null:n.title))break;return t;case\"style\":if(t.hasAttribute(\"data-precedence\"))break;return t;case\"script\":if(i=t.getAttribute(\"src\"),(i!==(n.src==null?null:n.src)||t.getAttribute(\"type\")!==(n.type==null?null:n.type)||t.getAttribute(\"crossorigin\")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&t.hasAttribute(\"async\")&&!t.hasAttribute(\"itemprop\"))break;return t;default:return t}}else if(a===\"input\"&&t.type===\"hidden\"){var i=n.name==null?null:\"\"+n.name;if(n.type===\"hidden\"&&t.getAttribute(\"name\")===i)return t}else return t;if(t=va(t.nextSibling),t===null)break}return null}function kg(t,a,l){if(a===\"\")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!==\"INPUT\"||t.type!==\"hidden\")&&!l||(t=va(t.nextSibling),t===null))return null;return t}function gm(t,a){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!==\"INPUT\"||t.type!==\"hidden\")&&!a||(t=va(t.nextSibling),t===null))return null;return t}function wo(t){return t.data===\"$?\"||t.data===\"$~\"}function Oo(t){return t.data===\"$!\"||t.data===\"$?\"&&t.ownerDocument.readyState!==\"loading\"}function Cg(t,a){var l=t.ownerDocument;if(t.data===\"$~\")t._reactRetry=a;else if(t.data!==\"$?\"||l.readyState!==\"loading\")a();else{var e=function(){a(),l.removeEventListener(\"DOMContentLoaded\",e)};l.addEventListener(\"DOMContentLoaded\",e),t._reactRetry=e}}function va(t){for(;t!=null;t=t.nextSibling){var a=t.nodeType;if(a===1||a===3)break;if(a===8){if(a=t.data,a===\"$\"||a===\"$!\"||a===\"$?\"||a===\"$~\"||a===\"&\"||a===\"F!\"||a===\"F\")break;if(a===\"/$\"||a===\"/&\")return null}}return t}var ko=null;function Or(t){t=t.nextSibling;for(var a=0;t;){if(t.nodeType===8){var l=t.data;if(l===\"/$\"||l===\"/&\"){if(a===0)return va(t.nextSibling);a--}else l!==\"$\"&&l!==\"$!\"&&l!==\"$?\"&&l!==\"$~\"&&l!==\"&\"||a++}t=t.nextSibling}return null}function kr(t){t=t.previousSibling;for(var a=0;t;){if(t.nodeType===8){var l=t.data;if(l===\"$\"||l===\"$!\"||l===\"$?\"||l===\"$~\"||l===\"&\"){if(a===0)return t;a--}else l!==\"/$\"&&l!==\"/&\"||a++}t=t.previousSibling}return null}function hm(t,a,l){switch(a=du(l),t){case\"html\":if(t=a.documentElement,!t)throw Error(S(452));return t;case\"head\":if(t=a.head,!t)throw Error(S(453));return t;case\"body\":if(t=a.body,!t)throw Error(S(454));return t;default:throw Error(S(451))}}function wn(t){for(var a=t.attributes;a.length;)t.removeAttributeNode(a[0]);qo(t)}var ya=new Map,Cr=new Set;function mu(t){return typeof t.getRootNode==\"function\"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Fa=L.d;L.d={f:_g,r:Dg,D:Ug,C:Hg,L:Rg,m:Bg,X:Yg,S:qg,M:jg};function _g(){var t=Fa.f(),a=ku();return t||a}function Dg(t){var a=Xe(t);a!==null&&a.tag===5&&a.type===\"form\"?s0(a):Fa.r(t)}var Ke=typeof document>\"u\"?null:document;function vm(t,a,l){var e=Ke;if(e&&typeof a==\"string\"&&a){var n=pa(a);n='link[rel=\"'+t+'\"][href=\"'+n+'\"]',typeof l==\"string\"&&(n+='[crossorigin=\"'+l+'\"]'),Cr.has(n)||(Cr.add(n),t={rel:t,crossOrigin:l,href:a},e.querySelector(n)===null&&(a=e.createElement(\"link\"),Dt(a,\"link\",t),Et(a),e.head.appendChild(a)))}}function Ug(t){Fa.D(t),vm(\"dns-prefetch\",t,null)}function Hg(t,a){Fa.C(t,a),vm(\"preconnect\",t,a)}function Rg(t,a,l){Fa.L(t,a,l);var e=Ke;if(e&&t&&a){var n='link[rel=\"preload\"][as=\"'+pa(a)+'\"]';a===\"image\"&&l&&l.imageSrcSet?(n+='[imagesrcset=\"'+pa(l.imageSrcSet)+'\"]',typeof l.imageSizes==\"string\"&&(n+='[imagesizes=\"'+pa(l.imageSizes)+'\"]')):n+='[href=\"'+pa(t)+'\"]';var i=n;switch(a){case\"style\":i=je(t);break;case\"script\":i=Je(t)}ya.has(i)||(t=nt({rel:\"preload\",href:a===\"image\"&&l&&l.imageSrcSet?void 0:t,as:a},l),ya.set(i,t),e.querySelector(n)!==null||a===\"style\"&&e.querySelector(Pn(i))||a===\"script\"&&e.querySelector(ti(i))||(a=e.createElement(\"link\"),Dt(a,\"link\",t),Et(a),e.head.appendChild(a)))}}function Bg(t,a){Fa.m(t,a);var l=Ke;if(l&&t){var e=a&&typeof a.as==\"string\"?a.as:\"script\",n='link[rel=\"modulepreload\"][as=\"'+pa(e)+'\"][href=\"'+pa(t)+'\"]',i=n;switch(e){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":i=Je(t)}if(!ya.has(i)&&(t=nt({rel:\"modulepreload\",href:t},a),ya.set(i,t),l.querySelector(n)===null)){switch(e){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":if(l.querySelector(ti(i)))return}e=l.createElement(\"link\"),Dt(e,\"link\",t),Et(e),l.head.appendChild(e)}}}function qg(t,a,l){Fa.S(t,a,l);var e=Ke;if(e&&t){var n=Te(e).hoistableStyles,i=je(t);a=a||\"default\";var u=n.get(i);if(!u){var c={loading:0,preload:null};if(u=e.querySelector(Pn(i)))c.loading=5;else{t=nt({rel:\"stylesheet\",href:t,\"data-precedence\":a},l),(l=ya.get(i))&&Tf(t,l);var o=u=e.createElement(\"link\");Et(o),Dt(o,\"link\",t),o._p=new Promise(function(r,p){o.onload=r,o.onerror=p}),o.addEventListener(\"load\",function(){c.loading|=1}),o.addEventListener(\"error\",function(){c.loading|=2}),c.loading|=4,Yi(u,a,e)}u={type:\"stylesheet\",instance:u,count:1,state:c},n.set(i,u)}}}function Yg(t,a){Fa.X(t,a);var l=Ke;if(l&&t){var e=Te(l).hoistableScripts,n=Je(t),i=e.get(n);i||(i=l.querySelector(ti(n)),i||(t=nt({src:t,async:!0},a),(a=ya.get(n))&&Ef(t,a),i=l.createElement(\"script\"),Et(i),Dt(i,\"link\",t),l.head.appendChild(i)),i={type:\"script\",instance:i,count:1,state:null},e.set(n,i))}}function jg(t,a){Fa.M(t,a);var l=Ke;if(l&&t){var e=Te(l).hoistableScripts,n=Je(t),i=e.get(n);i||(i=l.querySelector(ti(n)),i||(t=nt({src:t,async:!0,type:\"module\"},a),(a=ya.get(n))&&Ef(t,a),i=l.createElement(\"script\"),Et(i),Dt(i,\"link\",t),l.head.appendChild(i)),i={type:\"script\",instance:i,count:1,state:null},e.set(n,i))}}function _r(t,a,l,e){var n=(n=pl.current)?mu(n):null;if(!n)throw Error(S(446));switch(t){case\"meta\":case\"title\":return null;case\"style\":return typeof l.precedence==\"string\"&&typeof l.href==\"string\"?(a=je(l.href),l=Te(n).hoistableStyles,e=l.get(a),e||(e={type:\"style\",instance:null,count:0,state:null},l.set(a,e)),e):{type:\"void\",instance:null,count:0,state:null};case\"link\":if(l.rel===\"stylesheet\"&&typeof l.href==\"string\"&&typeof l.precedence==\"string\"){t=je(l.href);var i=Te(n).hoistableStyles,u=i.get(t);if(u||(n=n.ownerDocument||n,u={type:\"stylesheet\",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,u),(i=n.querySelector(Pn(t)))&&!i._p&&(u.instance=i,u.state.loading=5),ya.has(t)||(l={rel:\"preload\",as:\"style\",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},ya.set(t,l),i||Gg(n,t,l,u.state))),a&&e===null)throw Error(S(528,\"\"));return u}if(a&&e!==null)throw Error(S(529,\"\"));return null;case\"script\":return a=l.async,l=l.src,typeof l==\"string\"&&a&&typeof a!=\"function\"&&typeof a!=\"symbol\"?(a=Je(l),l=Te(n).hoistableScripts,e=l.get(a),e||(e={type:\"script\",instance:null,count:0,state:null},l.set(a,e)),e):{type:\"void\",instance:null,count:0,state:null};default:throw Error(S(444,t))}}function je(t){return'href=\"'+pa(t)+'\"'}function Pn(t){return'link[rel=\"stylesheet\"]['+t+\"]\"}function ym(t){return nt({},t,{\"data-precedence\":t.precedence,precedence:null})}function Gg(t,a,l,e){t.querySelector('link[rel=\"preload\"][as=\"style\"]['+a+\"]\")?e.loading=1:(a=t.createElement(\"link\"),e.preload=a,a.addEventListener(\"load\",function(){return e.loading|=1}),a.addEventListener(\"error\",function(){return e.loading|=2}),Dt(a,\"link\",l),Et(a),t.head.appendChild(a))}function Je(t){return'[src=\"'+pa(t)+'\"]'}function ti(t){return\"script[async]\"+t}function Dr(t,a,l){if(a.count++,a.instance===null)switch(a.type){case\"style\":var e=t.querySelector('style[data-href~=\"'+pa(l.href)+'\"]');if(e)return a.instance=e,Et(e),e;var n=nt({},l,{\"data-href\":l.href,\"data-precedence\":l.precedence,href:null,precedence:null});return e=(t.ownerDocument||t).createElement(\"style\"),Et(e),Dt(e,\"style\",n),Yi(e,l.precedence,t),a.instance=e;case\"stylesheet\":n=je(l.href);var i=t.querySelector(Pn(n));if(i)return a.state.loading|=4,a.instance=i,Et(i),i;e=ym(l),(n=ya.get(n))&&Tf(e,n),i=(t.ownerDocument||t).createElement(\"link\"),Et(i);var u=i;return u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),Dt(i,\"link\",e),a.state.loading|=4,Yi(i,l.precedence,t),a.instance=i;case\"script\":return i=Je(l.src),(n=t.querySelector(ti(i)))?(a.instance=n,Et(n),n):(e=l,(n=ya.get(i))&&(e=nt({},l),Ef(e,n)),t=t.ownerDocument||t,n=t.createElement(\"script\"),Et(n),Dt(n,\"link\",e),t.head.appendChild(n),a.instance=n);case\"void\":return null;default:throw Error(S(443,a.type))}else a.type===\"stylesheet\"&&(a.state.loading&4)===0&&(e=a.instance,a.state.loading|=4,Yi(e,l.precedence,t));return a.instance}function Yi(t,a,l){for(var e=l.querySelectorAll('link[rel=\"stylesheet\"][data-precedence],style[data-precedence]'),n=e.length?e[e.length-1]:null,i=n,u=0;u<e.length;u++){var c=e[u];if(c.dataset.precedence===a)i=c;else if(i!==n)break}i?i.parentNode.insertBefore(t,i.nextSibling):(a=l.nodeType===9?l.head:l,a.insertBefore(t,a.firstChild))}function Tf(t,a){t.crossOrigin==null&&(t.crossOrigin=a.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=a.referrerPolicy),t.title==null&&(t.title=a.title)}function Ef(t,a){t.crossOrigin==null&&(t.crossOrigin=a.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=a.referrerPolicy),t.integrity==null&&(t.integrity=a.integrity)}var ji=null;function Ur(t,a,l){if(ji===null){var e=new Map,n=ji=new Map;n.set(l,e)}else n=ji,e=n.get(l),e||(e=new Map,n.set(l,e));if(e.has(t))return e;for(e.set(t,null),l=l.getElementsByTagName(t),n=0;n<l.length;n++){var i=l[n];if(!(i[Kn]||i[kt]||t===\"link\"&&i.getAttribute(\"rel\")===\"stylesheet\")&&i.namespaceURI!==\"http://www.w3.org/2000/svg\"){var u=i.getAttribute(a)||\"\";u=t+u;var c=e.get(u);c?c.push(i):e.set(u,[i])}}return e}function Hr(t,a,l){t=t.ownerDocument||t,t.head.insertBefore(l,a===\"title\"?t.querySelector(\"head > title\"):null)}function Qg(t,a,l){if(l===1||a.itemProp!=null)return!1;switch(t){case\"meta\":case\"title\":return!0;case\"style\":if(typeof a.precedence!=\"string\"||typeof a.href!=\"string\"||a.href===\"\")break;return!0;case\"link\":if(typeof a.rel!=\"string\"||typeof a.href!=\"string\"||a.href===\"\"||a.onLoad||a.onError)break;return a.rel===\"stylesheet\"?(t=a.disabled,typeof a.precedence==\"string\"&&t==null):!0;case\"script\":if(a.async&&typeof a.async!=\"function\"&&typeof a.async!=\"symbol\"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src==\"string\")return!0}return!1}function xm(t){return!(t.type===\"stylesheet\"&&(t.state.loading&3)===0)}function Xg(t,a,l,e){if(l.type===\"stylesheet\"&&(typeof e.media!=\"string\"||matchMedia(e.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var n=je(e.href),i=a.querySelector(Pn(n));if(i){a=i._p,a!==null&&typeof a==\"object\"&&typeof a.then==\"function\"&&(t.count++,t=pu.bind(t),a.then(t,t)),l.state.loading|=4,l.instance=i,Et(i);return}i=a.ownerDocument||a,e=ym(e),(n=ya.get(n))&&Tf(e,n),i=i.createElement(\"link\"),Et(i);var u=i;u._p=new Promise(function(c,o){u.onload=c,u.onerror=o}),Dt(i,\"link\",e),l.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(l,a),(a=l.state.preload)&&(l.state.loading&3)===0&&(t.count++,l=pu.bind(t),a.addEventListener(\"load\",l),a.addEventListener(\"error\",l))}}var Rc=0;function Lg(t,a){return t.stylesheets&&t.count===0&&Gi(t,t.stylesheets),0<t.count||0<t.imgCount?function(l){var e=setTimeout(function(){if(t.stylesheets&&Gi(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+a);0<t.imgBytes&&Rc===0&&(Rc=62500*Tg());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Gi(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>Rc?50:800)+a);return t.unsuspend=l,function(){t.unsuspend=null,clearTimeout(e),clearTimeout(n)}}:null}function pu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Gi(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var bu=null;function Gi(t,a){t.stylesheets=null,t.unsuspend!==null&&(t.count++,bu=new Map,a.forEach(Zg,t),bu=null,pu.call(t))}function Zg(t,a){if(!(a.state.loading&4)){var l=bu.get(t);if(l)var e=l.get(null);else{l=new Map,bu.set(t,l);for(var n=t.querySelectorAll(\"link[data-precedence],style[data-precedence]\"),i=0;i<n.length;i++){var u=n[i];(u.nodeName===\"LINK\"||u.getAttribute(\"media\")!==\"not all\")&&(l.set(u.dataset.precedence,u),e=u)}e&&l.set(null,e)}n=a.instance,u=n.getAttribute(\"data-precedence\"),i=l.get(u)||e,i===e&&l.set(null,n),l.set(u,n),this.count++,e=pu.bind(this),n.addEventListener(\"load\",e),n.addEventListener(\"error\",e),i?i.parentNode.insertBefore(n,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),a.state.loading|=4}}var jn={$$typeof:ja,Provider:null,Consumer:null,_currentValue:Bl,_currentValue2:Bl,_threadCount:0};function Vg(t,a,l,e,n,i,u,c,o){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=oc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=oc(0),this.hiddenUpdates=oc(null),this.identifierPrefix=e,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function Sm(t,a,l,e,n,i,u,c,o,r,p,v){return t=new Vg(t,a,l,u,o,r,p,v,c),a=1,i===!0&&(a|=24),i=Pt(3,null,null,a),t.current=i,i.stateNode=t,a=$o(),a.refCount++,t.pooledCache=a,a.refCount++,i.memoizedState={element:e,isDehydrated:l,cache:a},Po(i),t}function Nm(t){return t?(t=xe,t):xe}function zm(t,a,l,e,n,i){n=Nm(n),e.context===null?e.context=n:e.pendingContext=n,e=gl(a),e.payload={element:l},i=i===void 0?null:i,i!==null&&(e.callback=i),l=hl(t,e,a),l!==null&&(Jt(l,t,a),xn(l,t,a))}function Rr(t,a){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var l=t.retryLane;t.retryLane=l!==0&&l<a?l:a}}function Mf(t,a){Rr(t,a),(t=t.alternate)&&Rr(t,a)}function Tm(t){if(t.tag===13||t.tag===31){var a=$l(t,67108864);a!==null&&Jt(a,t,67108864),Mf(t,67108864)}}function Br(t){if(t.tag===13||t.tag===31){var a=na();a=Ro(a);var l=$l(t,a);l!==null&&Jt(l,t,a),Mf(t,a)}}var gu=!0;function Kg(t,a,l,e){var n=D.T;D.T=null;var i=L.p;try{L.p=2,Af(t,a,l,e)}finally{L.p=i,D.T=n}}function Jg(t,a,l,e){var n=D.T;D.T=null;var i=L.p;try{L.p=8,Af(t,a,l,e)}finally{L.p=i,D.T=n}}function Af(t,a,l,e){if(gu){var n=Co(e);if(n===null)Uc(t,a,e,hu,l),qr(t,e);else if($g(n,t,a,l,e))e.stopPropagation();else if(qr(t,e),a&4&&-1<Wg.indexOf(t)){for(;n!==null;){var i=Xe(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Ul(i.pendingLanes);if(u!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;u;){var o=1<<31-ea(u);c.entanglements[1]|=o,u&=~o}Ca(i),(X&6)===0&&(uu=aa()+500,In(0,!1))}}break;case 31:case 13:c=$l(i,2),c!==null&&Jt(c,i,2),ku(),Mf(i,2)}if(i=Co(e),i===null&&Uc(t,a,e,hu,l),i===n)break;n=i}n!==null&&e.stopPropagation()}else Uc(t,a,e,null,l)}}function Co(t){return t=jo(t),wf(t)}var hu=null;function wf(t){if(hu=null,t=pe(t),t!==null){var a=Xn(t);if(a===null)t=null;else{var l=a.tag;if(l===13){if(t=Lr(a),t!==null)return t;t=null}else if(l===31){if(t=Zr(a),t!==null)return t;t=null}else if(l===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;t=null}else a!==t&&(t=null)}}return hu=t,null}function Em(t){switch(t){case\"beforetoggle\":case\"cancel\":case\"click\":case\"close\":case\"contextmenu\":case\"copy\":case\"cut\":case\"auxclick\":case\"dblclick\":case\"dragend\":case\"dragstart\":case\"drop\":case\"focusin\":case\"focusout\":case\"input\":case\"invalid\":case\"keydown\":case\"keypress\":case\"keyup\":case\"mousedown\":case\"mouseup\":case\"paste\":case\"pause\":case\"play\":case\"pointercancel\":case\"pointerdown\":case\"pointerup\":case\"ratechange\":case\"reset\":case\"resize\":case\"seeked\":case\"submit\":case\"toggle\":case\"touchcancel\":case\"touchend\":case\"touchstart\":case\"volumechange\":case\"change\":case\"selectionchange\":case\"textInput\":case\"compositionstart\":case\"compositionend\":case\"compositionupdate\":case\"beforeblur\":case\"afterblur\":case\"beforeinput\":case\"blur\":case\"fullscreenchange\":case\"focus\":case\"hashchange\":case\"popstate\":case\"select\":case\"selectstart\":return 2;case\"drag\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"mousemove\":case\"mouseout\":case\"mouseover\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"scroll\":case\"touchmove\":case\"wheel\":case\"mouseenter\":case\"mouseleave\":case\"pointerenter\":case\"pointerleave\":return 8;case\"message\":switch(Rp()){case Wr:return 2;case $r:return 8;case Vi:case Bp:return 32;case Fr:return 268435456;default:return 32}default:return 32}}var _o=!1,xl=null,Sl=null,Nl=null,Gn=new Map,Qn=new Map,ol=[],Wg=\"mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset\".split(\" \");function qr(t,a){switch(t){case\"focusin\":case\"focusout\":xl=null;break;case\"dragenter\":case\"dragleave\":Sl=null;break;case\"mouseover\":case\"mouseout\":Nl=null;break;case\"pointerover\":case\"pointerout\":Gn.delete(a.pointerId);break;case\"gotpointercapture\":case\"lostpointercapture\":Qn.delete(a.pointerId)}}function fn(t,a,l,e,n,i){return t===null||t.nativeEvent!==i?(t={blockedOn:a,domEventName:l,eventSystemFlags:e,nativeEvent:i,targetContainers:[n]},a!==null&&(a=Xe(a),a!==null&&Tm(a)),t):(t.eventSystemFlags|=e,a=t.targetContainers,n!==null&&a.indexOf(n)===-1&&a.push(n),t)}function $g(t,a,l,e,n){switch(a){case\"focusin\":return xl=fn(xl,t,a,l,e,n),!0;case\"dragenter\":return Sl=fn(Sl,t,a,l,e,n),!0;case\"mouseover\":return Nl=fn(Nl,t,a,l,e,n),!0;case\"pointerover\":var i=n.pointerId;return Gn.set(i,fn(Gn.get(i)||null,t,a,l,e,n)),!0;case\"gotpointercapture\":return i=n.pointerId,Qn.set(i,fn(Qn.get(i)||null,t,a,l,e,n)),!0}return!1}function Mm(t){var a=pe(t.target);if(a!==null){var l=Xn(a);if(l!==null){if(a=l.tag,a===13){if(a=Lr(l),a!==null){t.blockedOn=a,Ss(t.priority,function(){Br(l)});return}}else if(a===31){if(a=Zr(l),a!==null){t.blockedOn=a,Ss(t.priority,function(){Br(l)});return}}else if(a===3&&l.stateNode.current.memoizedState.isDehydrated){t.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Qi(t){if(t.blockedOn!==null)return!1;for(var a=t.targetContainers;0<a.length;){var l=Co(t.nativeEvent);if(l===null){l=t.nativeEvent;var e=new l.constructor(l.type,l);Wc=e,l.target.dispatchEvent(e),Wc=null}else return a=Xe(l),a!==null&&Tm(a),t.blockedOn=l,!1;a.shift()}return!0}function Yr(t,a,l){Qi(t)&&l.delete(a)}function Fg(){_o=!1,xl!==null&&Qi(xl)&&(xl=null),Sl!==null&&Qi(Sl)&&(Sl=null),Nl!==null&&Qi(Nl)&&(Nl=null),Gn.forEach(Yr),Qn.forEach(Yr)}function Mi(t,a){t.blockedOn===a&&(t.blockedOn=null,_o||(_o=!0,Nt.unstable_scheduleCallback(Nt.unstable_NormalPriority,Fg)))}var Ai=null;function jr(t){Ai!==t&&(Ai=t,Nt.unstable_scheduleCallback(Nt.unstable_NormalPriority,function(){Ai===t&&(Ai=null);for(var a=0;a<t.length;a+=3){var l=t[a],e=t[a+1],n=t[a+2];if(typeof e!=\"function\"){if(wf(e||l)===null)continue;break}var i=Xe(l);i!==null&&(t.splice(a,3),a-=3,ro(i,{pending:!0,data:n,method:l.method,action:e},e,n))}}))}function Ge(t){function a(o){return Mi(o,t)}xl!==null&&Mi(xl,t),Sl!==null&&Mi(Sl,t),Nl!==null&&Mi(Nl,t),Gn.forEach(a),Qn.forEach(a);for(var l=0;l<ol.length;l++){var e=ol[l];e.blockedOn===t&&(e.blockedOn=null)}for(;0<ol.length&&(l=ol[0],l.blockedOn===null);)Mm(l),l.blockedOn===null&&ol.shift();if(l=(t.ownerDocument||t).$$reactFormReplay,l!=null)for(e=0;e<l.length;e+=3){var n=l[e],i=l[e+1],u=n[Wt]||null;if(typeof i==\"function\")u||jr(l);else if(u){var c=null;if(i&&i.hasAttribute(\"formAction\")){if(n=i,u=i[Wt]||null)c=u.formAction;else if(wf(n)!==null)continue}else c=u.action;typeof c==\"function\"?l[e+1]=c:(l.splice(e,3),e-=3),jr(l)}}}function Am(){function t(i){i.canIntercept&&i.info===\"react-transition\"&&i.intercept({handler:function(){return new Promise(function(u){return n=u})},focusReset:\"manual\",scroll:\"manual\"})}function a(){n!==null&&(n(),n=null),e||setTimeout(l,20)}function l(){if(!e&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:\"react-transition\",history:\"replace\"})}}if(typeof navigation==\"object\"){var e=!1,n=null;return navigation.addEventListener(\"navigate\",t),navigation.addEventListener(\"navigatesuccess\",a),navigation.addEventListener(\"navigateerror\",a),setTimeout(l,100),function(){e=!0,navigation.removeEventListener(\"navigate\",t),navigation.removeEventListener(\"navigatesuccess\",a),navigation.removeEventListener(\"navigateerror\",a),n!==null&&(n(),n=null)}}}function Of(t){this._internalRoot=t}Du.prototype.render=Of.prototype.render=function(t){var a=this._internalRoot;if(a===null)throw Error(S(409));var l=a.current,e=na();zm(l,e,t,a,null,null)};Du.prototype.unmount=Of.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var a=t.containerInfo;zm(t.current,2,null,t,null,null),ku(),a[Qe]=null}};function Du(t){this._internalRoot=t}Du.prototype.unstable_scheduleHydration=function(t){if(t){var a=ld();t={blockedOn:null,target:t,priority:a};for(var l=0;l<ol.length&&a!==0&&a<ol[l].priority;l++);ol.splice(l,0,t),l===0&&Mm(t)}};var Gr=Qr.version;if(Gr!==\"19.2.8\")throw Error(S(527,Gr,\"19.2.8\"));L.findDOMNode=function(t){var a=t._reactInternals;if(a===void 0)throw typeof t.render==\"function\"?Error(S(188)):(t=Object.keys(t).join(\",\"),Error(S(268,t)));return t=Op(a),t=t!==null?Vr(t):null,t=t===null?null:t.stateNode,t};var Ig={bundleType:0,version:\"19.2.8\",rendererPackageName:\"react-dom\",currentDispatcherRef:D,reconcilerVersion:\"19.2.8\"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<\"u\"&&(sn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!sn.isDisabled&&sn.supportsFiber))try{Ln=sn.inject(Ig),la=sn}catch{}var sn;Uu.createRoot=function(t,a){if(!Xr(t))throw Error(S(299));var l=!1,e=\"\",n=v0,i=y0,u=x0;return a!=null&&(a.unstable_strictMode===!0&&(l=!0),a.identifierPrefix!==void 0&&(e=a.identifierPrefix),a.onUncaughtError!==void 0&&(n=a.onUncaughtError),a.onCaughtError!==void 0&&(i=a.onCaughtError),a.onRecoverableError!==void 0&&(u=a.onRecoverableError)),a=Sm(t,1,!1,null,null,l,e,null,n,i,u,Am),t[Qe]=a.current,zf(t),new Of(a)};Uu.hydrateRoot=function(t,a,l){if(!Xr(t))throw Error(S(299));var e=!1,n=\"\",i=v0,u=y0,c=x0,o=null;return l!=null&&(l.unstable_strictMode===!0&&(e=!0),l.identifierPrefix!==void 0&&(n=l.identifierPrefix),l.onUncaughtError!==void 0&&(i=l.onUncaughtError),l.onCaughtError!==void 0&&(u=l.onCaughtError),l.onRecoverableError!==void 0&&(c=l.onRecoverableError),l.formState!==void 0&&(o=l.formState)),a=Sm(t,1,!0,a,l??null,e,n,o,i,u,c,Am),a.context=Nm(null),l=a.current,e=na(),e=Ro(e),n=gl(e),n.callback=null,hl(l,n,e),l=e,a.current.lanes=l,Vn(a,l),Ca(a),t[Qe]=a.current,zf(t),new Du(a)};Uu.version=\"19.2.8\"});var Cm=Ta((W1,km)=>{\"use strict\";function Om(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Om)}catch(t){console.error(t)}}Om(),km.exports=wm()});var Hm=Ta(Ru=>{\"use strict\";var Pg=Symbol.for(\"react.transitional.element\"),t1=Symbol.for(\"react.fragment\");function Um(t,a,l){var e=null;if(l!==void 0&&(e=\"\"+l),a.key!==void 0&&(e=\"\"+a.key),\"key\"in a){l={};for(var n in a)n!==\"key\"&&(l[n]=a[n])}else l=a;return a=l.ref,{$$typeof:Pg,type:t,key:e,ref:a!==void 0?a:null,props:l}}Ru.Fragment=t1;Ru.jsx=Um;Ru.jsxs=Um});var jt=Ta((lh,Rm)=>{\"use strict\";Rm.exports=Hm()});var $m=xt(Cm(),1);var ju=xt(Cl(),1);var Il={get(t){try{return localStorage.getItem(t)}catch{return null}},set(t,a){try{localStorage.setItem(t,a)}catch{}}},ai=()=>{let t=Il.get(\"gp.id\");t||(t=crypto.randomUUID(),Il.set(\"gp.id\",t));let a=Il.get(\"gp.secret\");return a||(a=crypto.randomUUID()+crypto.randomUUID(),Il.set(\"gp.secret\",a)),{id:t,secret:a,name:Il.get(\"gp.name\")||\"\"}},_m=t=>Il.set(\"gp.id\",t),li=t=>Il.set(\"gp.name\",t);function Hu(t,a,l){let e=location.protocol===\"https:\"?\"wss\":\"ws\",n=new WebSocket(`${e}://${location.host}/ws`),i=new Promise(u=>{n.onopen=()=>n.send(JSON.stringify({t:\"hello\",id:t.id,name:t.name,secret:t.secret})),n.onmessage=c=>{let o=JSON.parse(c.data);o.t===\"hello-ok\"?u(o):a(o)}});return n.onclose=()=>l&&l(),{ready:i,send:u=>n.readyState===1&&n.send(JSON.stringify(u)),close:()=>n.close()}}var Dm=()=>{for(let t of[\"gp.id\",\"gp.secret\",\"gp.name\"])try{localStorage.removeItem(t)}catch{}};async function yt(t,a,l){let e=await fetch(t,{method:l?\"POST\":\"GET\",headers:{\"content-type\":\"application/json\",\"x-id\":a.id,\"x-secret\":a.secret,\"x-name\":encodeURIComponent(a.name||\"\")},body:l?JSON.stringify(l):void 0});if(!e.ok)throw new Error(String(e.status));return e.json()}var Gt=xt(Cl(),1);var R=xt(jt(),1),a1=[\"https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js\",\"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js\"],l1=t=>new Promise((a,l)=>{if(document.querySelector(`script[src=\"${t}\"]`))return a();let e=document.createElement(\"script\");e.src=t,e.onload=a,e.onerror=()=>l(new Error(\"sdk\")),document.head.appendChild(e)}),e1={\"auth/popup-closed-by-user\":\"\\u0623\\u063A\\u0644\\u0642\\u062A \\u0646\\u0627\\u0641\\u0630\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0642\\u0628\\u0644 \\u0627\\u0644\\u0625\\u0643\\u0645\\u0627\\u0644.\",\"auth/invalid-phone-number\":\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D. \\u0627\\u0643\\u062A\\u0628\\u0647 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\\u060C \\u0645\\u062B\\u0644 +9665xxxxxxxx.\",\"auth/invalid-verification-code\":\"\\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D.\",\"auth/code-expired\":\"\\u0627\\u0646\\u062A\\u0647\\u062A \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0627\\u0644\\u0631\\u0645\\u0632. \\u0627\\u0637\\u0644\\u0628 \\u0631\\u0645\\u0632\\u064B\\u0627 \\u062C\\u062F\\u064A\\u062F\\u064B\\u0627.\",\"auth/too-many-requests\":\"\\u0645\\u062D\\u0627\\u0648\\u0644\\u0627\\u062A \\u0643\\u062B\\u064A\\u0631\\u0629. \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627 \\u062B\\u0645 \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\",\"auth/account-exists-with-different-credential\":\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628 \\u0645\\u0633\\u062C\\u0644 \\u0628\\u0637\\u0631\\u064A\\u0642\\u0629 \\u062F\\u062E\\u0648\\u0644 \\u0623\\u062E\\u0631\\u0649. \\u0627\\u0633\\u062A\\u062E\\u062F\\u0645 \\u0627\\u0644\\u0637\\u0631\\u064A\\u0642\\u0629 \\u0627\\u0644\\u0623\\u0648\\u0644\\u0649.\"};function kf({onDone:t}){let[a,l]=(0,Gt.useState)(void 0),[e,n]=(0,Gt.useState)(null),[i,u]=(0,Gt.useState)(\"pick\"),[c,o]=(0,Gt.useState)(\"+966\"),[r,p]=(0,Gt.useState)(\"\"),[v,m]=(0,Gt.useState)(\"\"),[g,z]=(0,Gt.useState)(\"\"),[N,w]=(0,Gt.useState)(!1),b=(0,Gt.useRef)(null),d=(0,Gt.useRef)(null),h=(0,Gt.useRef)(null);(0,Gt.useEffect)(()=>{fetch(\"/api/config\").then(A=>A.json()).then(async A=>{if(l(A.firebase),!!A.firebase)try{for(let E of a1)await l1(E);let _=window.firebase;_.apps.length||_.initializeApp(A.firebase),_.auth().languageCode=\"ar\",n(_)}catch{z(\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u062D\\u0645\\u064A\\u0644 \\u062E\\u062F\\u0645\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644 \\u0648\\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}}).catch(()=>l(null))},[]);let y=async(A,_)=>{let E=ai(),rt=await fetch(\"/api/login\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify({idToken:A,secret:E.secret,name:_})});if(!rt.ok)throw new Error(\"login\");let Ut=await rt.json();if(Ut.needName){d.current=A,u(\"name\");return}_m(Ut.id),li(Ut.name),t({...E,id:Ut.id,name:Ut.name})},T=async A=>{z(\"\"),w(!0);try{await A()}catch(_){z(e1[_.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}finally{w(!1)}},k=A=>T(async()=>{let _=await e.auth().signInWithPopup(A());await y(await _.user.getIdToken())}),M=()=>T(async()=>{h.current||=new e.auth.RecaptchaVerifier(\"recaptcha\",{size:\"invisible\"}),b.current=await e.auth().signInWithPhoneNumber(c.trim(),h.current),u(\"code\")}),C=()=>T(async()=>{let A=await b.current.confirm(r.trim());await y(await A.user.getIdToken())});return a===void 0?(0,R.jsx)(\"main\",{className:\"app\",children:(0,R.jsx)(\"div\",{className:\"skeleton\"})}):a===null?(0,R.jsxs)(\"main\",{className:\"app\",children:[(0,R.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,R.jsxs)(\"form\",{className:\"card\",style:{display:\"grid\",gap:12},onSubmit:A=>{A.preventDefault();let _=v.trim();_&&(li(_),t({...ai(),name:_}))},children:[(0,R.jsx)(\"p\",{className:\"muted\",children:\"\\u0648\\u0636\\u0639 \\u0627\\u0644\\u062A\\u0637\\u0648\\u064A\\u0631: \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0627\\u0644\\u062D\\u0642\\u064A\\u0642\\u064A \\u063A\\u064A\\u0631 \\u0645\\u0641\\u0639\\u0651\\u0644 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062E\\u0627\\u062F\\u0645.\"}),(0,R.jsx)(\"label\",{htmlFor:\"n\",children:\"\\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643\"}),(0,R.jsx)(\"input\",{id:\"n\",value:v,maxLength:20,onChange:A=>m(A.target.value),autoFocus:!0}),(0,R.jsx)(\"button\",{className:\"btn primary\",disabled:!v.trim(),children:\"\\u0627\\u0628\\u062F\\u0623\"})]})]}):(0,R.jsxs)(\"main\",{className:\"app\",children:[(0,R.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,R.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12},children:[i===\"pick\"&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(\"h2\",{children:\"\\u0633\\u062C\\u0651\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644\"}),(0,R.jsx)(\"button\",{className:\"btn\",disabled:!e||N,onClick:()=>k(()=>new e.auth.GoogleAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0642\\u0648\\u0642\\u0644\"}),(0,R.jsx)(\"button\",{className:\"btn\",disabled:!e||N,onClick:()=>k(()=>new e.auth.OAuthProvider(\"apple.com\")),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0623\\u0628\\u0644\"}),(0,R.jsx)(\"button\",{className:\"btn\",disabled:!e||N,onClick:()=>k(()=>new e.auth.FacebookAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0641\\u064A\\u0633\\u0628\\u0648\\u0643\"}),(0,R.jsx)(\"button\",{className:\"btn primary\",disabled:!e||N,onClick:()=>u(\"phone\"),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644\"})]}),i===\"phone\"&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(\"label\",{htmlFor:\"ph\",children:\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\"}),(0,R.jsx)(\"input\",{id:\"ph\",type:\"tel\",inputMode:\"tel\",dir:\"ltr\",value:c,onChange:A=>o(A.target.value),autoFocus:!0}),(0,R.jsx)(\"button\",{className:\"btn primary\",disabled:N||c.trim().length<8,onClick:M,children:\"\\u0623\\u0631\\u0633\\u0644 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642\"}),(0,R.jsx)(\"button\",{className:\"btn\",onClick:()=>u(\"pick\"),children:\"\\u0631\\u062C\\u0648\\u0639\"})]}),i===\"code\"&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(\"label\",{htmlFor:\"cd\",children:[\"\\u0623\\u062F\\u062E\\u0644 \\u0627\\u0644\\u0631\\u0645\\u0632 \\u0627\\u0644\\u0645\\u0631\\u0633\\u0644 \\u0625\\u0644\\u0649 \",c]}),(0,R.jsx)(\"input\",{id:\"cd\",inputMode:\"numeric\",autoComplete:\"one-time-code\",dir:\"ltr\",maxLength:6,value:r,onChange:A=>p(A.target.value),autoFocus:!0}),(0,R.jsx)(\"button\",{className:\"btn primary\",disabled:N||r.trim().length<6,onClick:C,children:\"\\u062A\\u0623\\u0643\\u064A\\u062F\"}),(0,R.jsx)(\"button\",{className:\"btn\",onClick:()=>{u(\"phone\"),p(\"\")},children:\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0631\\u0642\\u0645\"})]}),i===\"name\"&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(\"label\",{htmlFor:\"nm\",children:\"\\u0645\\u0631\\u062D\\u0628\\u064B\\u0627 \\u0628\\u0643. \\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643 \\u0641\\u064A \\u0627\\u0644\\u062A\\u0637\\u0628\\u064A\\u0642\"}),(0,R.jsx)(\"input\",{id:\"nm\",value:v,maxLength:20,onChange:A=>m(A.target.value),autoFocus:!0}),(0,R.jsx)(\"button\",{className:\"btn primary\",disabled:N||!v.trim(),onClick:()=>T(()=>y(d.current,v.trim())),children:\"\\u0627\\u0628\\u062F\\u0623\"})]}),g&&(0,R.jsx)(\"p\",{role:\"alert\",style:{color:\"var(--color-danger)\",margin:0},children:g}),(0,R.jsx)(\"div\",{id:\"recaptcha\"})]})]})}var K=xt(Cl(),1);var $e=[{id:\"rose\",n:\"\\u0648\\u0631\\u062F\\u0629\",e:\"\\u{1F339}\",p:5,tier:1},{id:\"heart\",n:\"\\u0642\\u0644\\u0628\",e:\"\\u{1F496}\",p:10,tier:1},{id:\"coffee\",n:\"\\u0642\\u0647\\u0648\\u0629\",e:\"\\u2615\",p:20,tier:1},{id:\"star\",n:\"\\u0646\\u062C\\u0645\\u0629\",e:\"\\u2B50\",p:30,tier:1},{id:\"letter\",n:\"\\u0631\\u0633\\u0627\\u0644\\u0629 \\u0648\\u0631\\u062F\",e:\"\\u{1F48C}\",p:50,tier:1},{id:\"bouquet\",n:\"\\u0628\\u0627\\u0642\\u0629\",e:\"\\u{1F490}\",p:150,tier:2},{id:\"butterfly\",n:\"\\u0641\\u0631\\u0627\\u0634\\u0629\",e:\"\\u{1F98B}\",p:300,tier:2},{id:\"ship\",n:\"\\u0633\\u0641\\u064A\\u0646\\u0629\",e:\"\\u{1F6A2}\",p:600,tier:2},{id:\"jet\",n:\"\\u0637\\u0627\\u0626\\u0631\\u0629\",e:\"\\u2708\\uFE0F\",p:900,tier:2},{id:\"tower\",n:\"\\u0628\\u0631\\u062C \\u0627\\u0644\\u0636\\u064A\\u0627\\u0621\",e:\"\\u{1F5FC}\",p:1e3,tier:3},{id:\"lion\",n:\"\\u0623\\u0633\\u062F\",e:\"\\u{1F981}\",p:3e3,tier:3},{id:\"falcon\",n:\"\\u0635\\u0642\\u0631 \\u0627\\u0644\\u0635\\u062D\\u0631\\u0627\\u0621\",e:\"\\u{1F985}\",p:6e3,tier:3}],Ia=[{n:\"\\u0636\\u064A\\u0641\",at:300,c:\"#dfe5ee\"},{n:\"\\u0641\\u0627\\u0631\\u0633\",at:1e3,c:\"#c9a27a\"},{n:\"\\u0646\\u0628\\u064A\\u0644\",at:2500,c:\"#e29b8a\"},{n:\"\\u0646\\u0642\\u064A\\u0628\",at:5e3,c:\"#5ee0a8\"},{n:\"\\u0634\\u064A\\u062E\",at:1e4,c:\"#3fd2d2\"},{n:\"\\u0642\\u0627\\u0626\\u062F\",at:2e4,c:\"#5b9bff\"},{n:\"\\u0648\\u0632\\u064A\\u0631\",at:4e4,c:\"#8a8cff\"},{n:\"\\u0623\\u0645\\u064A\\u0631\",at:8e4,c:\"#b57cff\"},{n:\"\\u0633\\u0644\\u0637\\u0627\\u0646\",at:16e4,c:\"#ffc145\"},{n:\"\\u0645\\u0644\\u0643\",at:32e4,c:\"#ff9a3c\"},{n:\"\\u0625\\u0645\\u0628\\u0631\\u0627\\u0637\\u0648\\u0631\",at:64e4,c:\"#ff6fcf\"},{n:\"\\u0623\\u0633\\u0637\\u0648\\u0631\\u0629\",at:12e5,c:\"#ffe27a\"}];var n1=864e5,ih=30*n1;var qm=[[1e7,4],[3e6,5],[1e6,6],[3e5,7],[1,8]];var Bu=[100,480,1015,3858,8502,14213,3e5,1e6,3e6,1e7];var Bm=(t,a)=>`url(\"data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300' preserveAspectRatio='${a}'>${t}</svg>`)}\")`,We=(t,a,l,e=\"\")=>`${Bm(`<path d='M0 300V190Q60 130 120 175T250 150T400 185V300Z' fill='${a}'/><path d='M0 300V235Q90 190 190 228T400 215V300Z' fill='${l}'/>`,\"none\")} bottom/100% 38% no-repeat, ${Bm(e,\"xMidYMin meet\")} 50% 0/100% 34% no-repeat, ${t}`,qu=[We(\"linear-gradient(180deg,#0c0a3a,#2b2a8c 55%,#6a4fb0)\",\"#1b1a5c\",\"#0d0c33\",\"<circle cx='310' cy='60' r='26' fill='#fff6c8'/><circle cx='60' cy='40' r='2' fill='#fff'/><circle cx='150' cy='70' r='1.6' fill='#fff'/><circle cx='230' cy='30' r='2' fill='#fff'/>\"),We(\"linear-gradient(180deg,#0f3a34,#2f8a5c 55%,#a8d08a)\",\"#1f6b45\",\"#0f3d2a\",\"<rect x='70' y='150' width='10' height='60' fill='#4a2f1a'/><circle cx='75' cy='140' r='38' fill='#1f7a3f'/><circle cx='300' cy='70' r='20' fill='#ffe9a8' opacity='.8'/>\"),We(\"linear-gradient(180deg,#3a0f3c,#c2467a 50%,#ffb36b)\",\"#5a1f4f\",\"#2a0c2c\",\"<circle cx='200' cy='120' r='46' fill='#ffd9a0' opacity='.85'/><g fill='#2a0c2c'><rect x='40' y='150' width='24' height='80'/><rect x='70' y='130' width='20' height='100'/><rect x='300' y='140' width='28' height='90'/><rect x='334' y='120' width='22' height='110'/></g>\"),We(\"linear-gradient(180deg,#062447,#1565b0 55%,#79c7f0)\",\"#0f4f8c\",\"#07284f\",\"<circle cx='320' cy='55' r='22' fill='#fff' opacity='.8'/><path d='M0 250Q50 238 100 250T200 250T300 250T400 250V300H0Z' fill='#4aa3df' opacity='.5'/>\"),We(\"linear-gradient(180deg,#4a2a0a,#d98a2b 55%,#ffd98a)\",\"#b86a1c\",\"#6e3a0c\",\"<circle cx='90' cy='70' r='30' fill='#fff2c0'/>\"),We(\"linear-gradient(180deg,#05050d,#1b1b3a 60%,#3a3a66)\",\"#23234a\",\"#0d0d22\",\"<g fill='#fff'><circle cx='40' cy='40' r='2'/><circle cx='120' cy='90' r='1.5'/><circle cx='200' cy='30' r='2'/><circle cx='280' cy='80' r='1.8'/><circle cx='350' cy='40' r='2'/><circle cx='80' cy='140' r='1.4'/></g>\")];var Z=xt(jt(),1),ei=t=>t>=0?Ia[t].n:\"\\u0639\\u0636\\u0648\",At=t=>t&&t.av?`/api/avatar/${t.id}?v=${t.av}`:null,i1=[[\"#e6ebf3\",\"#8895ad\",\"#ffffff\"],[\"#e0b890\",\"#8a5a2c\",\"#ffe8cf\"],[\"#f0a898\",\"#a2483a\",\"#ffe1da\"],[\"#5df0b4\",\"#0a7a52\",\"#d6fff0\"],[\"#4fe3e3\",\"#0b7a86\",\"#d8ffff\"],[\"#6fa8ff\",\"#1c47b8\",\"#e0ecff\"],[\"#9a9cff\",\"#3c3fc0\",\"#e7e8ff\"],[\"#c690ff\",\"#6a2bc4\",\"#f1e3ff\"],[\"#ffd54a\",\"#a86a00\",\"#fff6c8\"],[\"#ffae4d\",\"#b24a00\",\"#ffe9cc\"],[\"#ff7fd8\",\"#a01a8c\",\"#ffe3f7\"],[\"#fff0a0\",\"#d47a00\",\"#ffffff\"]];function u1({rk:t,s:a}){if(t<0)return null;let[l,e,n]=i1[t],i=`g${t}`,u=a*1,c=t>=2?[[50,2],[98,50],[50,98],[2,50]].slice(0,t>=5?4:2):[];return(0,Z.jsxs)(\"svg\",{className:\"frsvg\",viewBox:\"-30 -30 160 160\",width:a*1.6,height:a*1.6,\"aria-hidden\":\"true\",children:[(0,Z.jsx)(\"defs\",{children:(0,Z.jsxs)(\"linearGradient\",{id:i,x1:\"0\",y1:\"0\",x2:\"1\",y2:\"1\",children:[(0,Z.jsx)(\"stop\",{offset:\"0\",stopColor:n}),(0,Z.jsx)(\"stop\",{offset:\".45\",stopColor:l}),(0,Z.jsx)(\"stop\",{offset:\"1\",stopColor:e})]})}),t>=6&&[0,1].map(o=>(0,Z.jsxs)(\"g\",{transform:o?\"translate(100 0) scale(-1 1)\":\"\",children:[(0,Z.jsx)(\"path\",{d:\"M-2 44 C-26 18 -34 38 -22 60 C-30 58 -30 74 -14 76 C-18 84 -6 88 4 78 Z\",fill:`url(#${i})`,stroke:e,strokeWidth:\"1.2\"}),(0,Z.jsx)(\"path\",{d:\"M-6 50 C-18 44 -24 52 -18 62\",fill:\"none\",stroke:n,strokeWidth:\"1.4\",opacity:\".8\"})]},o)),(0,Z.jsx)(\"circle\",{cx:\"50\",cy:\"50\",r:\"47\",fill:\"none\",stroke:`url(#${i})`,strokeWidth:t>=8?7:t>=3?5.5:4.5}),(0,Z.jsx)(\"circle\",{cx:\"50\",cy:\"50\",r:\"43.5\",fill:\"none\",stroke:e,strokeWidth:\"1\",opacity:\".55\"}),t>=4&&(0,Z.jsx)(\"circle\",{cx:\"50\",cy:\"50\",r:\"50.5\",fill:\"none\",stroke:n,strokeWidth:\".8\",strokeDasharray:\"2 5\",opacity:\".9\"}),c.map(([o,r],p)=>(0,Z.jsxs)(\"g\",{children:[(0,Z.jsx)(\"circle\",{cx:o,cy:r,r:\"5.2\",fill:e}),(0,Z.jsx)(\"circle\",{cx:o,cy:r,r:\"3.6\",fill:n}),(0,Z.jsx)(\"circle\",{cx:o-1,cy:r-1,r:\"1.2\",fill:\"#fff\"})]},p)),t>=8&&(0,Z.jsxs)(\"g\",{transform:\"translate(50 -4)\",children:[(0,Z.jsx)(\"path\",{d:\"M-17 6 L-19 -12 L-9 -4 L0 -16 L9 -4 L19 -12 L17 6 Z\",fill:`url(#${i})`,stroke:e,strokeWidth:\"1.3\",strokeLinejoin:\"round\"}),(0,Z.jsx)(\"circle\",{cx:\"0\",cy:\"-16\",r:\"2.6\",fill:n}),(0,Z.jsx)(\"circle\",{cx:\"-19\",cy:\"-12\",r:\"2.2\",fill:n}),(0,Z.jsx)(\"circle\",{cx:\"19\",cy:\"-12\",r:\"2.2\",fill:n})]}),t>=10&&(0,Z.jsxs)(\"g\",{className:\"spk\",fill:\"#fff\",children:[(0,Z.jsx)(\"path\",{d:\"M8 20 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2z\"}),(0,Z.jsx)(\"path\",{d:\"M92 74 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6-4 -4-1.6 4-1.6z\"})]})]})}function Rt({name:t,rk:a=-1,size:l=52,speaking:e,src:n,children:i}){return(0,Z.jsxs)(\"span\",{className:`frame f${a} ${e?\"sp\":\"\"}`,style:{width:l+8,height:l+8},children:[(0,Z.jsx)(\"span\",{className:\"avatar\",style:{width:l,height:l,fontSize:l*.36,overflow:\"hidden\"},children:n?(0,Z.jsx)(\"img\",{src:n,alt:t||\"\",style:{width:\"100%\",height:\"100%\",borderRadius:\"50%\",objectFit:\"cover\"}}):i??(t||\"\\u061F\")[0]}),(0,Z.jsx)(u1,{rk:a,s:l+8})]})}var Ym=t=>t<0?-1:Math.floor(t/2),Pl=({n:t})=>(0,Z.jsxs)(\"span\",{className:\"lvb\",children:[\"LV.\",t]});var f=xt(jt(),1),c1=t=>Math.max(0,Math.ceil((t-Date.now())/864e5)),jm=({me:t,open:a})=>t?.rankWarn?(0,f.jsxs)(\"button\",{className:\"warnbar\",onClick:()=>a(\"wallet\"),children:[\"\\u26A0\\uFE0F \\u0631\\u062A\\u0628\\u062A\\u0643 \\xAB\",Ia[t.rankWarn.rank].n,\"\\xBB \\u0633\\u062A\\u0646\\u062E\\u0641\\u0636 \\u0628\\u0639\\u062F \",t.rankWarn.daysLeft===1?\"\\u064A\\u0648\\u0645 \\u0648\\u0627\\u062D\\u062F\":\"\\u064A\\u0648\\u0645\\u064A\\u0646\",\". \\u0627\\u0634\\u062D\\u0646 \",t.rankWarn.need.toLocaleString(\"en\"),\" \\u0644\\u0624\\u0644\\u0624\\u0629 \\u0644\\u0644\\u062D\\u0641\\u0627\\u0638 \\u0639\\u0644\\u064A\\u0647\\u0627.\"]}):null,o1=[[\"games\",\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\",\"M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z\"],[\"rooms\",\"\\u063A\\u0631\\u0641\\u0629 \\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3\"],[\"msgs\",\"\\u0627\\u0644\\u0631\\u0633\\u0627\\u0626\\u0644\",\"M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z\"],[\"me\",\"\\u062D\\u0633\\u0627\\u0628\\u064A\",\"M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z\"]],f1=({d:t})=>(0,f.jsx)(\"svg\",{width:\"24\",height:\"24\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",strokeLinejoin:\"round\",\"aria-hidden\":\"true\",children:(0,f.jsx)(\"path\",{d:t})}),Gm=()=>{try{return JSON.parse(localStorage.getItem(\"gp.recent\")||\"[]\")}catch{return[]}},s1=(t,a)=>{try{let l=Gm().filter(e=>e.id!==t);l.unshift({id:t,name:a,ts:Date.now()}),localStorage.setItem(\"gp.recent\",JSON.stringify(l.slice(0,20)))}catch{}};function r1(t){let[a,l]=(0,K.useState)(null);return(0,K.useEffect)(()=>{if(!t)return;let e=!0,n=()=>fetch(\"/api/rooms\").then(u=>u.json()).then(u=>e&&l(u)).catch(()=>e&&l([]));n();let i=setInterval(n,4e3);return()=>{e=!1,clearInterval(i)}},[t]),a}async function Qm(t,a){return new Promise(async l=>{let e=Hu(t,n=>{n.t===\"created\"&&(e.close(),l(n.id))});await e.ready,e.send({t:\"create\",name:String(a||\"\").trim()})})}function Xm({user:t,setUser:a,onOpen:l,say:e,toast:n}){let[i,u]=(0,K.useState)(\"rooms\"),[c,o]=(0,K.useState)(null),[r,p]=(0,K.useState)(null),v=r1(i===\"rooms\"||i===\"games\"||c===\"events\"),m=()=>yt(\"/api/me\",t).then(p).catch(()=>p({id:t.id,name:t.name,admin:!1}));(0,K.useEffect)(()=>{m()},[t.id,i,c]);let g=b=>{u(b),o(null)},z=b=>{let d=(v||[]).find(h=>h.id===b);d&&s1(d.id,d.name),l(b)},N={user:t,rooms:v,onOpen:z,say:e,open:o},w=()=>o(null);return(0,f.jsxs)(\"div\",{className:\"lobby\",children:[c===\"wallet\"?(0,f.jsx)(z1,{...N,me:r,reload:m,back:w}):c===\"wajaha\"?(0,f.jsx)(N1,{...N,me:r,reload:m,back:w}):c===\"edit\"?(0,f.jsx)(x1,{...N,me:r,setUser:a,reload:m,back:w}):c===\"myid\"?(0,f.jsx)(te,{back:w,title:\"\\u0645\\u0639\\u0631\\u0651\\u0641\\u064A \\u0627\\u0644\\u0645\\u0645\\u064A\\u0632\",children:(0,f.jsx)(T1,{...N,me:r,reload:m})}):c===\"families\"?(0,f.jsx)(te,{back:w,title:\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\",children:(0,f.jsx)(E1,{...N,me:r,reload:m})}):c===\"events\"?(0,f.jsx)(te,{back:w,title:\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\",children:(0,f.jsx)(M1,{rooms:v,onOpen:z})}):c===\"ranks\"?(0,f.jsx)(te,{back:w,title:\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\",children:(0,f.jsx)(h1,{})}):c===\"settings\"?(0,f.jsx)(te,{back:w,title:\"\\u0627\\u0644\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A\",children:(0,f.jsx)(A1,{...N,me:r,setUser:a})}):c===\"admin\"?(0,f.jsx)(te,{back:w,title:\"\\u0644\\u0648\\u062D\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646\",children:(0,f.jsx)(w1,{...N})}):i===\"rooms\"?(0,f.jsx)(b1,{...N,me:r}):i===\"games\"?(0,f.jsx)(g1,{...N,me:r}):i===\"msgs\"?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"div\",{className:\"lhead\",children:(0,f.jsx)(\"h1\",{children:\"\\u0627\\u0644\\u0631\\u0633\\u0627\\u0626\\u0644\"})}),(0,f.jsx)(\"div\",{className:\"lbody\",children:(0,f.jsx)(\"p\",{className:\"card muted\",style:{textAlign:\"center\",padding:28},children:\"\\u0644\\u0627 \\u0631\\u0633\\u0627\\u0626\\u0644 \\u0628\\u0639\\u062F. \\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0645\\u062D\\u0627\\u062F\\u062B\\u0627\\u062A\\u0643 \\u0627\\u0644\\u062E\\u0627\\u0635\\u0629 \\u0648\\u0637\\u0644\\u0628\\u0627\\u062A \\u0627\\u0644\\u0635\\u062F\\u0627\\u0642\\u0629 \\u0639\\u0646\\u062F \\u062A\\u0641\\u0639\\u064A\\u0644\\u0647\\u0627.\"})})]}):(0,f.jsx)(y1,{...N,me:r}),n&&(0,f.jsx)(\"div\",{className:\"toast\",role:\"alert\",style:{zIndex:50},children:n}),(0,f.jsx)(\"nav\",{className:\"tabbar\",\"aria-label\":\"\\u0627\\u0644\\u062A\\u0646\\u0642\\u0644\",children:o1.map(([b,d,h])=>(0,f.jsxs)(\"button\",{className:`tab ${i===b&&!c?\"on\":\"\"}`,\"aria-current\":i===b&&!c?\"page\":void 0,onClick:()=>g(b),children:[(0,f.jsx)(f1,{d:h}),(0,f.jsx)(\"span\",{children:d})]},b))})]})}function te({back:t,title:a,children:l}){return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"div\",{className:\"lhead\",children:(0,f.jsxs)(\"div\",{className:\"row\",children:[(0,f.jsx)(\"button\",{className:\"btn\",onClick:t,style:{background:\"rgba(255,255,255,.18)\",color:\"#fff\"},children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,f.jsx)(\"h1\",{className:\"grow\",children:a})]})}),(0,f.jsx)(\"div\",{className:\"lbody\",children:l})]})}var d1=({me:t,open:a})=>(0,f.jsxs)(\"button\",{className:\"wchip\",onClick:()=>a(\"wallet\"),children:[(0,f.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"}),\" \",(t?.pearls??0).toLocaleString(\"en\"),\" \",(0,f.jsx)(\"span\",{style:{background:\"#ffd54a\",color:\"#4a2a00\",borderRadius:99,padding:\"0 7px\"},children:\"+\"})]}),Lm=({r:t,cls:a=\"\"})=>{let[l,e]=(0,K.useState)(!1);return(0,f.jsxs)(\"span\",{className:`rimg2 ${a}`,children:[!l&&(0,f.jsx)(\"img\",{src:`/api/avatar/${t.ownerId}`,alt:\"\",onError:()=>e(!0)}),(0,f.jsx)(\"b\",{children:t.name.slice(0,1)})]})};function Fe({r:t,onOpen:a,mine:l}){return(0,f.jsxs)(\"button\",{className:`brow ${l?\"mine\":\"\"}`,onClick:()=>a(t.id),children:[(t.playing||t.party)&&(0,f.jsx)(\"span\",{className:\"corner\",children:t.party?\"\\u062D\\u0641\\u0644\\u0629\":\"\\u0644\\u0648\\u062F\\u0648\"}),(0,f.jsx)(Lm,{r:t}),(0,f.jsxs)(\"div\",{className:\"grow\",style:{display:\"grid\",gap:8},children:[(0,f.jsxs)(\"b\",{className:\"bt\",children:[t.name,l?(0,f.jsx)(\"span\",{className:\"pill mod\",style:{marginInlineStart:6},children:\"\\u063A\\u0631\\u0641\\u062A\\u064A\"}):null]}),(0,f.jsx)(\"span\",{className:\"muted\",children:t.owner}),(0,f.jsxs)(\"span\",{className:\"cnt\",children:[(0,f.jsxs)(\"svg\",{width:\"14\",height:\"14\",viewBox:\"0 0 24 24\",fill:\"currentColor\",\"aria-hidden\":\"true\",children:[(0,f.jsx)(\"circle\",{cx:\"12\",cy:\"8\",r:\"4\"}),(0,f.jsx)(\"path\",{d:\"M4 21a8 8 0 0 1 16 0z\"})]}),t.count]})]})]})}function m1({r:t,onOpen:a}){return(0,f.jsxs)(\"button\",{className:\"pcard\",onClick:()=>a(t.id),children:[(0,f.jsx)(Lm,{r:t,cls:\"sq\"}),(0,f.jsxs)(\"span\",{className:\"pcnt\",children:[t.count,\" \",(0,f.jsxs)(\"svg\",{width:\"12\",height:\"12\",viewBox:\"0 0 24 24\",fill:\"currentColor\",\"aria-hidden\":\"true\",children:[(0,f.jsx)(\"circle\",{cx:\"12\",cy:\"8\",r:\"4\"}),(0,f.jsx)(\"path\",{d:\"M4 21a8 8 0 0 1 16 0z\"})]})]}),(0,f.jsx)(\"b\",{children:t.name})]})}var p1=t=>{let a=Math.round((Date.now()-t)/6e4);return a<60?`\\u0645\\u0646\\u0630 ${Math.max(1,a)} \\u062F`:a<1440?`\\u0645\\u0646\\u0630 ${Math.round(a/60)} \\u0633`:`\\u0645\\u0646\\u0630 ${Math.round(a/1440)} \\u064A\\u0648\\u0645`};function b1({user:t,me:a,rooms:l,onOpen:e,open:n}){let[i,u]=(0,K.useState)(\"rec\"),[c,o]=(0,K.useState)(\"recent\"),[r,p]=(0,K.useState)(\"trend\"),[v,m]=(0,K.useState)(\"\"),[g,z]=(0,K.useState)(!1),[N,w]=(0,K.useState)(!1),b=(l||[]).find(E=>E.ownerId===t.id),h=[...(l||[]).filter(E=>!v.trim()||E.name.includes(v.trim())||E.id===v.trim())].sort((E,rt)=>rt.count-E.count),y=Gm(),T=y.filter(E=>Date.now()-E.ts<864e5),k=y.filter(E=>Date.now()-E.ts>=864e5),M=E=>(l||[]).find(rt=>rt.id===E),C=async()=>{w(!0),e(await Qm(t,`\\u063A\\u0631\\u0641\\u0629 ${t.name}`))},A=({x:E})=>{let rt=M(E.id);return rt?(0,f.jsx)(Fe,{r:rt,onOpen:e,mine:rt.ownerId===t.id}):(0,f.jsxs)(\"div\",{className:\"brow\",style:{opacity:.55,cursor:\"default\"},children:[(0,f.jsx)(\"span\",{className:\"rimg2\",children:(0,f.jsx)(\"b\",{children:E.name.slice(0,1)})}),(0,f.jsxs)(\"div\",{className:\"grow\",children:[(0,f.jsx)(\"b\",{className:\"bt\",children:E.name}),(0,f.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0645\\u063A\\u0644\\u0642\\u0629 \\u062D\\u0627\\u0644\\u064A\\u064B\\u0627 \\xB7 \",p1(E.ts)]})]})]})},_=[[\"mine\",\"\\u0645\\u062C\\u0644\\u0633\\u064A\"],[\"rec\",\"\\u0627\\u0644\\u0631\\u0627\\u0626\\u062C\"],[\"disc\",\"\\u0627\\u0644\\u0633\\u0627\\u062D\\u0629\"]];return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"div\",{className:\"lhead hdr\",children:(0,f.jsxs)(\"div\",{className:\"htop\",children:[(0,f.jsxs)(\"div\",{className:\"hico\",children:[(0,f.jsx)(\"button\",{\"aria-label\":\"\\u0628\\u062D\\u062B\",onClick:()=>z(!g),children:(0,f.jsxs)(\"svg\",{width:\"26\",height:\"26\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",children:[(0,f.jsx)(\"circle\",{cx:\"11\",cy:\"11\",r:\"7\"}),(0,f.jsx)(\"path\",{d:\"M20 20l-4-4\"})]})}),(0,f.jsx)(\"button\",{\"aria-label\":\"\\u063A\\u0631\\u0641\\u062A\\u064A\",onClick:b?()=>e(b.id):C,children:(0,f.jsx)(\"svg\",{width:\"26\",height:\"26\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",strokeLinejoin:\"round\",children:(0,f.jsx)(\"path\",{d:\"M4 11l8-7 8 7v9H4zM12 10v6M9 13h6\"})})}),(0,f.jsx)(\"button\",{\"aria-label\":\"\\u062E\\u0632\\u0627\\u0626\\u0646\\u064A\",onClick:()=>n(\"wallet\"),children:(0,f.jsxs)(\"span\",{className:\"wchip\",style:{padding:\"2px 10px\"},children:[(0,f.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"}),\" \",(a?.pearls??0).toLocaleString(\"en\")]})})]}),(0,f.jsx)(\"div\",{className:\"htabs\",role:\"tablist\",children:_.map(([E,rt])=>(0,f.jsx)(\"button\",{role:\"tab\",\"aria-selected\":i===E,className:i===E?\"on\":\"\",onClick:()=>u(E),children:rt},E))})]})}),(0,f.jsxs)(\"div\",{className:\"sheetbody\",children:[(0,f.jsx)(jm,{me:a,open:n}),g&&(0,f.jsx)(\"input\",{\"aria-label\":\"\\u0628\\u062D\\u062B\",placeholder:\"\\u0627\\u0628\\u062D\\u062B \\u0628\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u0623\\u0648 \\u0631\\u0642\\u0645\\u0647\\u0627\",value:v,onChange:E=>m(E.target.value),autoFocus:!0}),l===null&&(0,f.jsx)(\"div\",{className:\"skeleton\"}),i===\"rec\"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(\"button\",{className:\"banner pinkb\",onClick:()=>n(\"families\"),children:[(0,f.jsxs)(\"span\",{className:\"grow\",children:[(0,f.jsx)(\"b\",{children:\"\\u0627\\u0646\\u0636\\u0645 \\u0625\\u0644\\u0649 \\u0639\\u0627\\u0626\\u0644\\u0629\"}),(0,f.jsx)(\"small\",{children:\"\\u0627\\u0644\\u0639\\u0628 \\u0648\\u062A\\u062D\\u062F\\u064E\\u0651 \\u0645\\u0639 \\u0623\\u0635\\u062F\\u0642\\u0627\\u0621 \\u0639\\u0627\\u0626\\u0644\\u062A\\u0643\"})]}),(0,f.jsx)(\"span\",{className:\"bpill\",children:\"\\u0627\\u0633\\u062A\\u0643\\u0634\\u0641\"})]}),(0,f.jsx)(\"h3\",{children:\"\\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643 \\u0627\\u0644\\u0622\\u0646\"}),(0,f.jsx)(\"p\",{className:\"muted\",style:{margin:0},children:\"\\u0633\\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0635\\u0648\\u0631 \\u0645\\u0646 \\u062A\\u062A\\u0627\\u0628\\u0639\\u0647\\u0645 \\u0648\\u0647\\u0645 \\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643.\"}),(0,f.jsx)(\"h3\",{children:\"\\u0627\\u0644\\u0623\\u0628\\u0631\\u0632 \\u0627\\u0644\\u0622\\u0646\"}),l&&h.length===0&&(0,f.jsx)(\"p\",{className:\"muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641 \\u0646\\u0634\\u0637\\u0629 \\u062D\\u0627\\u0644\\u064A\\u064B\\u0627\\u060C \\u0643\\u0646 \\u0623\\u0648\\u0644 \\u0645\\u0646 \\u064A\\u0641\\u062A\\u062D \\u063A\\u0631\\u0641\\u0629.\"}),(0,f.jsx)(\"div\",{className:\"pgrid3\",children:h.slice(0,6).map(E=>(0,f.jsx)(m1,{r:E,onOpen:e},E.id))}),h.length>6&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"h3\",{children:\"\\u063A\\u0631\\u0641 \\u0642\\u062F \\u062A\\u0639\\u062C\\u0628\\u0643\"}),h.slice(6).map(E=>(0,f.jsx)(Fe,{r:E,onOpen:e,mine:E.ownerId===t.id},E.id))]})]}),i===\"mine\"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"button\",{className:\"banner blueb\",onClick:()=>n(\"games\"),children:(0,f.jsx)(\"span\",{className:\"grow\",children:(0,f.jsx)(\"b\",{children:\"\\u0644\\u0648\\u062F\\u0648\"})})}),(0,f.jsxs)(\"div\",{className:\"utabs\",children:[(0,f.jsx)(\"button\",{className:c===\"follow\"?\"on\":\"\",onClick:()=>o(\"follow\"),children:\"\\u0645\\u062A\\u0627\\u0628\\u0639\\u0627\\u062A\\u064A\"}),(0,f.jsx)(\"button\",{className:c===\"recent\"?\"on\":\"\",onClick:()=>o(\"recent\"),children:\"\\u0632\\u0631\\u062A\\u0647\\u0627 \\u0645\\u0624\\u062E\\u0631\\u064B\\u0627\"})]}),c===\"follow\"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"h3\",{children:\"\\u0623\\u0635\\u062F\\u0642\\u0627\\u0626\\u064A\"}),(0,f.jsx)(\"p\",{className:\"muted\",style:{margin:0},children:\"\\u0633\\u064A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0623\\u0635\\u062F\\u0642\\u0627\\u0624\\u0643 \\u0648\\u0623\\u064A\\u0646 \\u0647\\u0645 \\u0628\\u0639\\u062F \\u062A\\u0641\\u0639\\u064A\\u0644 \\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629.\"}),(0,f.jsx)(\"h3\",{children:\"\\u063A\\u0631\\u0641\\u062A\\u064A\"}),l&&b?(0,f.jsx)(Fe,{r:b,onOpen:e,mine:!0}):l&&(0,f.jsxs)(\"div\",{className:\"brow\",style:{display:\"grid\",gap:8},children:[(0,f.jsx)(\"span\",{className:\"muted\",children:\"\\u0645\\u0627 \\u0639\\u0646\\u062F\\u0643 \\u063A\\u0631\\u0641\\u0629 \\u0628\\u0639\\u062F. \\u0644\\u0643\\u0644 \\u0634\\u062E\\u0635 \\u063A\\u0631\\u0641\\u0629 \\u0648\\u0627\\u062D\\u062F\\u0629.\"}),(0,f.jsx)(\"button\",{className:\"btn primary big\",disabled:N,onClick:C,children:\"\\u0623\\u0646\\u0634\\u0626 \\u063A\\u0631\\u0641\\u062A\\u064A\"})]})]}),c===\"recent\"&&(0,f.jsxs)(f.Fragment,{children:[l&&b&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"h3\",{children:\"\\u063A\\u0631\\u0641\\u062A\\u064A\"}),(0,f.jsx)(Fe,{r:b,onOpen:e,mine:!0})]}),(0,f.jsx)(\"h3\",{children:\"\\u062E\\u0644\\u0627\\u0644 24 \\u0633\\u0627\\u0639\\u0629\"}),T.length===0&&(0,f.jsx)(\"p\",{className:\"muted\",style:{margin:0},children:\"\\u0644\\u0645 \\u062A\\u062F\\u062E\\u0644 \\u0623\\u064A \\u063A\\u0631\\u0641\\u0629 \\u0627\\u0644\\u064A\\u0648\\u0645.\"}),T.map(E=>(0,f.jsx)(A,{x:E},E.id)),k.length>0&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"h3\",{children:\"\\u0645\\u0646\\u0630 24 \\u0633\\u0627\\u0639\\u0629\"}),k.map(E=>(0,f.jsx)(A,{x:E},E.id))]})]})]}),i===\"disc\"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(\"button\",{className:\"banner goldb\",onClick:()=>n(\"ranks\"),children:[(0,f.jsx)(\"span\",{className:\"grow\",children:(0,f.jsx)(\"b\",{children:\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\"})}),(0,f.jsx)(\"span\",{style:{fontSize:34},\"aria-hidden\":\"true\",children:\"\\u{1F3C6}\"})]}),(0,f.jsx)(\"div\",{className:\"trio\",children:[[\"events\",\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\",\"tp\"],[\"families\",\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\",\"tg\"],[\"ranks\",\"\\u0627\\u0644\\u062A\\u0631\\u062A\\u064A\\u0628\",\"to\"]].map(([E,rt,Ut])=>(0,f.jsx)(\"button\",{className:`trio-i ${Ut}`,onClick:()=>n(E),children:rt},E))}),(0,f.jsx)(\"div\",{className:\"utabs three\",children:[[\"trend\",\"\\u0627\\u0644\\u063A\\u0631\\u0641 \\u0627\\u0644\\u0631\\u0627\\u0626\\u062C\\u0629\"],[\"games\",\"\\u063A\\u0631\\u0641 \\u0627\\u0644\\u0644\\u0639\\u0628\"],[\"fav\",\"\\u0627\\u0644\\u0645\\u062D\\u0641\\u0648\\u0638\\u0629\"]].map(([E,rt])=>(0,f.jsx)(\"button\",{className:r===E?\"on\":\"\",onClick:()=>p(E),children:rt},E))}),r===\"fav\"&&(0,f.jsx)(\"p\",{className:\"muted\",children:\"\\u0633\\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u063A\\u0631\\u0641\\u0643 \\u0627\\u0644\\u0645\\u062D\\u0641\\u0648\\u0638\\u0629.\"}),r!==\"fav\"&&l&&(r===\"games\"?h.filter(E=>E.playing):h).length===0&&(0,f.jsx)(\"p\",{className:\"muted\",children:\"\\u0644\\u0627 \\u062A\\u0648\\u062C\\u062F \\u063A\\u0631\\u0641 \\u062D\\u0627\\u0644\\u064A\\u064B\\u0627.\"}),r!==\"fav\"&&(r===\"games\"?h.filter(E=>E.playing):h).map(E=>(0,f.jsx)(Fe,{r:E,onOpen:e,mine:E.ownerId===t.id},E.id))]})]})]})}function g1({user:t,me:a,rooms:l,onOpen:e,open:n}){let i=async()=>{let o=(l||[]).find(r=>r.ownerId===t.id);e(o?o.id:await Qm(t,`\\u0644\\u0648\\u062F\\u0648 ${t.name}`))},u=[[\"\\u0644\\u0648\\u062F\\u0648\",\"\\u{1F3B2}\",[\"#ff7a45\",\"#d6336c\"],!0],[\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u{1F0CF}\",[\"#7048e8\",\"#3b5bdb\"],!1],[\"\\u0628\\u0644\\u0648\\u062A\",\"\\u2660\\uFE0F\",[\"#2b8a3e\",\"#0b7285\"],!1],[\"\\u0643\\u064A\\u0631\\u0645\",\"\\u26AA\",[\"#f08c00\",\"#e8590c\"],!1],[\"\\u062F\\u0648\\u0645\\u064A\\u0646\\u0648\",\"\\u{1F063}\",[\"#1c7ed6\",\"#5f3dc4\"],!1],[\"\\u0645\\u0627\\u0641\\u064A\\u0627\",\"\\u{1F575}\\uFE0F\",[\"#495057\",\"#212529\"],!1]],c=(l||[]).filter(o=>o.playing);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(\"div\",{className:\"lhead\",children:[(0,f.jsxs)(\"div\",{className:\"row\",children:[(0,f.jsx)(\"h1\",{className:\"grow\",children:\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\"}),(0,f.jsx)(d1,{me:a,open:n})]}),(0,f.jsx)(\"p\",{className:\"muted\",style:{margin:\"6px 0 0\"},children:\"\\u0627\\u0644\\u0639\\u0628 \\u0645\\u0639 \\u0627\\u0644\\u0623\\u0635\\u062F\\u0642\\u0627\\u0621 \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\u0635\\u0648\\u062A\\u064A\\u0629\"})]}),(0,f.jsxs)(\"div\",{className:\"lbody\",children:[(0,f.jsx)(\"div\",{className:\"grid3\",children:u.map(([o,r,[p,v],m])=>(0,f.jsxs)(\"button\",{className:`gcard ${m?\"\":\"off\"}`,style:{background:`linear-gradient(160deg,${p},${v})`},onClick:m?i:void 0,children:[(0,f.jsx)(\"span\",{className:\"em\",children:r}),o,!m&&(0,f.jsx)(\"span\",{className:\"soon\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},o))}),(0,f.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629 \\u0648\\u0627\\u0644\\u0644\\u0639\\u0628\"}),l===null&&(0,f.jsx)(\"div\",{className:\"skeleton\"}),l&&c.length===0&&(0,f.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u0623\\u0644\\u0639\\u0627\\u0628 \\u062C\\u0627\\u0631\\u064A\\u0629 \\u0627\\u0644\\u0622\\u0646. \\u0627\\u0636\\u063A\\u0637 \\u0644\\u0648\\u062F\\u0648 \\u0644\\u062A\\u0628\\u062F\\u0623 \\u0641\\u064A \\u063A\\u0631\\u0641\\u062A\\u0643.\"}),c.map(o=>(0,f.jsx)(Fe,{r:o,onOpen:e},o.id))]})]})}function h1(){let[t,a]=(0,K.useState)(\"received\"),[l,e]=(0,K.useState)(null),n={received:[\"\\u0627\\u0644\\u0645\\u0634\\u0627\\u0647\\u064A\\u0631\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0627\\u0633\\u062A\\u0642\\u0628\\u0644 \\u0647\\u062F\\u0627\\u064A\\u0627\"],sent:[\"\\u0627\\u0644\\u062F\\u0627\\u0639\\u0645\\u0648\\u0646\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0623\\u0631\\u0633\\u0644 \\u0647\\u062F\\u0627\\u064A\\u0627\"],charged:[\"\\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u0634\\u062D\\u0646\"]};return(0,K.useEffect)(()=>{e(null);let i=localStorage.getItem(\"gp.id\"),u=localStorage.getItem(\"gp.secret\");fetch(\"/api/ranks?t=\"+t,{headers:{\"x-id\":i,\"x-secret\":u}}).then(c=>c.json()).then(e).catch(()=>e([]))},[t]),(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"div\",{className:\"seg\",role:\"tablist\",children:Object.entries(n).map(([i,[u]])=>(0,f.jsx)(\"button\",{role:\"tab\",\"aria-selected\":t===i,className:t===i?\"on\":\"\",onClick:()=>a(i),children:u},i))}),(0,f.jsx)(\"span\",{className:\"muted\",children:n[t][1]}),l===null&&(0,f.jsx)(\"div\",{className:\"skeleton\"}),l&&l.length===0&&(0,f.jsx)(\"p\",{className:\"card muted\",children:\"\\u0627\\u0644\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0641\\u0627\\u0631\\u063A\\u0629 \\u0627\\u0644\\u0622\\u0646. \\u062A\\u0645\\u062A\\u0644\\u0626 \\u0639\\u0646\\u062F \\u0625\\u0631\\u0633\\u0627\\u0644 \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627.\"}),l&&Array.isArray(l)&&l.map((i,u)=>(0,f.jsxs)(\"div\",{className:\"card row\",children:[(0,f.jsx)(\"b\",{style:{width:28},children:u+1}),(0,f.jsx)(\"span\",{className:\"grow\",children:i.name}),(0,f.jsxs)(\"b\",{children:[Number(i.v).toLocaleString(\"en\"),\" \\u{1F48E}\"]})]},i.id))]})}var v1=t=>new Promise((a,l)=>{let e=new Image,n=URL.createObjectURL(t);e.onload=()=>{let u=document.createElement(\"canvas\");u.width=u.height=160;let c=u.getContext(\"2d\"),o=Math.min(e.width,e.height);c.drawImage(e,(e.width-o)/2,(e.height-o)/2,o,o,0,0,160,160),URL.revokeObjectURL(n),a(u.toDataURL(\"image/jpeg\",.78))},e.onerror=l,e.src=n});function y1({user:t,me:a,open:l}){let e=a||{},n=e.lvTo?Math.min(100,Math.round((e.xp-e.lvFrom)/(e.lvTo-e.lvFrom)*100)):0,i=()=>{try{navigator.clipboard.writeText(String(e.pubId))}catch{}},u=[[\"edit\",\"\\u270F\\uFE0F\",\"\\u062A\\u0639\\u062F\\u064A\\u0644 \\u0627\\u0644\\u0645\\u0644\\u0641 \\u0627\\u0644\\u0634\\u062E\\u0635\\u064A\",\"\\u0627\\u0644\\u0635\\u0648\\u0631\\u0629 \\xB7 \\u0627\\u0644\\u0627\\u0633\\u0645 \\xB7 \\u0627\\u0644\\u0625\\u0637\\u0627\\u0631\"],[\"wajaha\",\"\\u{1F451}\",\"\\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629\",e.rk>=0?ei(e.rk):\"\\u062A\\u0631\\u0642\\u064A\\u0629\"],[\"wallet\",\"\\u{1FAE7}\",\"\\u062E\\u0632\\u0627\\u0626\\u0646\\u064A\",`${e.pearls??0}`],[\"myid\",\"\\u{1F522}\",\"\\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\",e.pubId],[\"families\",\"\\u{1F3F0}\",\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\",e.family?.name||\"\\u0627\\u0646\\u0636\\u0645\"],[\"events\",\"\\u{1F389}\",\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\",null],[\"settings\",\"\\u2699\\uFE0F\",\"\\u0627\\u0644\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A\",null]];return a?.admin&&u.push([\"admin\",\"\\u{1F6E1}\\uFE0F\",\"\\u0644\\u0648\\u062D\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646\",null]),(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"div\",{className:\"lhead\",style:{paddingBottom:54},children:(0,f.jsxs)(\"div\",{className:\"hero\",children:[(0,f.jsx)(Rt,{name:t.name,rk:e.shownRk??e.rk??-1,size:72,src:At({id:t.id,av:e.avV})}),(0,f.jsxs)(\"div\",{className:\"grow\",style:{display:\"grid\",gap:6},children:[(0,f.jsxs)(\"div\",{className:\"row\",children:[(0,f.jsx)(\"b\",{style:{fontSize:20},children:t.name}),(0,f.jsx)(Pl,{n:e.lv||1}),e.rk>=0&&(0,f.jsx)(\"span\",{className:\"pill\",style:{background:\"rgba(255,255,255,.25)\",color:\"#fff\"},children:ei(e.rk)})]}),(0,f.jsxs)(\"button\",{className:\"idrow\",onClick:i,\"aria-label\":\"\\u0646\\u0633\\u062E \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\",children:[\"ID: \",e.pubId||\"\\u2026\",\" \",(0,f.jsx)(\"span\",{\"aria-hidden\":\"true\",children:\"\\u29C9\"})]}),(0,f.jsx)(\"div\",{className:\"lvbar\",children:(0,f.jsx)(\"i\",{style:{width:n+\"%\"}})})]})]})}),(0,f.jsxs)(\"div\",{className:\"lbody\",children:[(0,f.jsx)(jm,{me:a,open:l}),(0,f.jsx)(\"div\",{className:\"stat3\",children:[[\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0648\\u0646\",0],[\"\\u0623\\u062A\\u0627\\u0628\\u0639\",0],[\"\\u0627\\u0644\\u0623\\u0635\\u062F\\u0642\\u0627\\u0621\",0]].map(([c,o])=>(0,f.jsxs)(\"div\",{children:[(0,f.jsx)(\"b\",{children:o}),(0,f.jsx)(\"span\",{className:\"muted\",children:c})]},c))}),(0,f.jsxs)(\"section\",{className:\"card\",children:[(0,f.jsx)(\"b\",{children:\"\\u062E\\u0632\\u0627\\u0646\\u0629 \\u0627\\u0644\\u0623\\u0648\\u0633\\u0645\\u0629\"}),(0,f.jsx)(\"div\",{className:\"grid3\",style:{marginTop:8,textAlign:\"center\"},children:[\"\\u0644\\u0648\\u062F\\u0648\",\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u0628\\u0644\\u0648\\u062A\"].map(c=>(0,f.jsxs)(\"div\",{children:[(0,f.jsx)(\"div\",{style:{fontSize:28},\"aria-hidden\":\"true\",children:\"\\u{1F3C6}\"}),(0,f.jsx)(\"span\",{className:\"muted\",children:c})]},c))})]}),u.map(([c,o,r,p])=>(0,f.jsxs)(\"button\",{className:\"mi\",onClick:()=>l(c),children:[(0,f.jsx)(\"span\",{className:\"mic\",children:o}),(0,f.jsx)(\"b\",{className:\"grow\",children:r}),p?(0,f.jsx)(\"span\",{className:\"pill\",children:p}):null,(0,f.jsx)(\"span\",{className:\"muted\",children:\"\\u203A\"})]},c))]})]})}function x1({user:t,me:a,setUser:l,reload:e,back:n,say:i}){let u=a||{},[c,o]=(0,K.useState)(t.name),r=u.rk??-1,p=u.shownRk??r,v=async z=>{let N=z.target.files?.[0];if(N)try{await yt(\"/api/me/avatar\",t,{img:await v1(N)}),await e(),i(\"\\u062A\\u0645 \\u062A\\u063A\\u064A\\u064A\\u0631 \\u0635\\u0648\\u0631\\u062A\\u0643.\")}catch{i(\"\\u062A\\u0639\\u0630\\u0631 \\u0631\\u0641\\u0639 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629.\")}},m=async()=>{try{let z=await yt(\"/api/me/rename\",t,{name:c});li(z.name),l({...t,name:z.name}),i(\"\\u062A\\u0645 \\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645.\")}catch{i(\"\\u062A\\u0639\\u0630\\u0631 \\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645.\")}},g=async z=>{try{await yt(\"/api/me/frame\",t,{frame:z}),await e()}catch{i(\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0625\\u0637\\u0627\\u0631 \\u0645\\u0642\\u0641\\u0644. \\u0627\\u0631\\u0641\\u0639 \\u0631\\u062A\\u0628\\u062A\\u0643 \\u0628\\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return(0,f.jsxs)(te,{back:n,title:\"\\u062A\\u0639\\u062F\\u064A\\u0644 \\u0627\\u0644\\u0645\\u0644\\u0641 \\u0627\\u0644\\u0634\\u062E\\u0635\\u064A\",children:[(0,f.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:10,justifyItems:\"center\"},children:[(0,f.jsx)(Rt,{name:c,rk:p,size:96,src:At({id:t.id,av:u.avV})}),(0,f.jsxs)(\"label\",{className:\"btn\",style:{display:\"inline-flex\",alignItems:\"center\",cursor:\"pointer\"},children:[\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629\",(0,f.jsx)(\"input\",{type:\"file\",accept:\"image/*\",onChange:v,style:{display:\"none\"}})]})]}),(0,f.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:10},children:[(0,f.jsx)(\"label\",{htmlFor:\"nm\",children:(0,f.jsx)(\"b\",{children:\"\\u0627\\u0644\\u0627\\u0633\\u0645\"})}),(0,f.jsx)(\"input\",{id:\"nm\",value:c,maxLength:20,onChange:z=>o(z.target.value)}),(0,f.jsx)(\"button\",{className:\"btn primary\",disabled:!c.trim()||c.trim()===t.name,onClick:m,children:\"\\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645\"})]}),(0,f.jsxs)(\"section\",{className:\"card\",children:[(0,f.jsx)(\"b\",{children:\"\\u0627\\u0644\\u0625\\u0637\\u0627\\u0631\"}),(0,f.jsx)(\"span\",{className:\"muted\",style:{display:\"block\"},children:\"\\u062A\\u0641\\u062A\\u062D \\u0627\\u0644\\u0625\\u0637\\u0627\\u0631\\u0627\\u062A \\u0628\\u0631\\u0641\\u0639 \\u0631\\u062A\\u0628\\u0629 \\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629 \\u0628\\u0627\\u0644\\u0634\\u062D\\u0646.\"}),(0,f.jsxs)(\"div\",{className:\"frpick\",children:[(0,f.jsxs)(\"button\",{className:p===-1?\"on\":\"\",onClick:()=>g(-1),children:[(0,f.jsx)(Rt,{name:c,rk:-1,size:52,src:At({id:t.id,av:u.avV})}),\"\\u0628\\u062F\\u0648\\u0646\"]}),Ia.map((z,N)=>(0,f.jsxs)(\"button\",{className:p===N?\"on\":\"\",disabled:N>r,onClick:()=>g(N),children:[(0,f.jsx)(Rt,{name:c,rk:N,size:52,src:At({id:t.id,av:u.avV})}),z.n,N>r?\" \\u{1F512}\":\"\"]},z.n))]})]})]})}var S1=[[0,\"\\u{1F5BC}\\uFE0F\",\"\\u0625\\u0637\\u0627\\u0631 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629\",!0],[0,\"\\u{1F3A8}\",\"\\u0644\\u0648\\u0646 \\u0627\\u0644\\u0627\\u0633\\u0645 \\u0641\\u064A \\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",!0],[0,\"\\u{1F4E3}\",\"\\u0631\\u0633\\u0627\\u0644\\u0629 \\u062F\\u062E\\u0648\\u0644 \\u0645\\u0645\\u064A\\u0632\\u0629\",!0],[1,\"\\u{1F3F7}\\uFE0F\",\"\\u0634\\u0627\\u0631\\u0629 \\u0627\\u0644\\u0631\\u062A\\u0628\\u0629 \\u0628\\u062C\\u0627\\u0646\\u0628 \\u0627\\u0644\\u0627\\u0633\\u0645\",!1],[1,\"\\u{1F522}\",\"\\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\",!0],[2,\"\\u2728\",\"\\u062A\\u0623\\u062B\\u064A\\u0631 \\u062F\\u062E\\u0648\\u0644 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",!1],[2,\"\\u{1F381}\",\"\\u0647\\u062F\\u0627\\u064A\\u0627 \\u062D\\u0635\\u0631\\u064A\\u0629\",!1],[3,\"\\u{1F576}\\uFE0F\",\"\\u062F\\u062E\\u0648\\u0644 \\u0645\\u062E\\u0641\\u064A\",!1],[3,\"\\u{1F0CF}\",\"\\u062E\\u0644\\u0641\\u064A\\u0629 \\u0628\\u0637\\u0627\\u0642\\u0629 \\u0627\\u0644\\u0645\\u0644\\u0641\",!1],[4,\"\\u{1F4AC}\",\"\\u0625\\u0637\\u0627\\u0631 \\u0641\\u0642\\u0627\\u0639\\u0629 \\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",!0],[4,\"\\u{1F451}\",\"\\u062A\\u0627\\u062C \\u0641\\u0648\\u0642 \\u0627\\u0644\\u0635\\u0648\\u0631\\u0629\",!0],[4,\"\\u{1F680}\",\"\\u0623\\u0648\\u0644\\u0648\\u064A\\u0629 \\u0627\\u0644\\u0638\\u0647\\u0648\\u0631 \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\",!1],[5,\"\\u{1F308}\",\"\\u0627\\u0633\\u0645 \\u0645\\u062A\\u062F\\u0631\\u0651\\u062C \\u0627\\u0644\\u0623\\u0644\\u0648\\u0627\\u0646\",!0],[5,\"\\u{1F386}\",\"\\u062A\\u0623\\u062B\\u064A\\u0631 \\u062F\\u062E\\u0648\\u0644 \\u0645\\u0644\\u0643\\u064A\",!1],[5,\"\\u{1F31F}\",\"\\u062C\\u0648\\u0627\\u0626\\u0632 \\u0634\\u0647\\u0631\\u064A\\u0629 \\u062D\\u0635\\u0631\\u064A\\u0629\",!1]];function N1({me:t,reload:a,back:l,open:e,user:n,say:i}){let u=t||{},c=u.rk??-1,[o,r]=(0,K.useState)(Math.max(0,Math.min(11,c+1))),p=Ia[o],v=Math.min(100,(u.rpts||0)/p.at*100),m=S1.filter(g=>g[0]*2<=o);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"div\",{className:\"lhead\",children:(0,f.jsxs)(\"div\",{className:\"row\",children:[(0,f.jsx)(\"button\",{className:\"btn\",onClick:l,style:{background:\"rgba(255,255,255,.18)\",color:\"#fff\"},children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,f.jsx)(\"h1\",{className:\"grow\",children:\"\\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629\"})]})}),(0,f.jsxs)(\"div\",{className:\"lbody\",children:[(0,f.jsxs)(\"section\",{className:\"wj\",style:{\"--rc\":p.c},children:[(0,f.jsx)(\"div\",{className:\"wjtabs\",children:Ia.map((g,z)=>(0,f.jsxs)(\"button\",{className:o===z?\"on\":\"\",style:{\"--rc\":g.c},onClick:()=>r(z),children:[g.n,z<=c?\" \\u2713\":\"\"]},g.n))}),(0,f.jsx)(\"div\",{className:\"row\",style:{justifyContent:\"center\",padding:14},children:(0,f.jsx)(Rt,{name:u.name,rk:o,size:96,src:At({id:n.id,av:u.avV})})}),(0,f.jsxs)(\"div\",{style:{textAlign:\"center\"},children:[(0,f.jsx)(\"b\",{style:{fontSize:22,color:p.c},children:p.n}),(0,f.jsx)(\"div\",{className:\"muted\",style:{color:\"#cdb8ee\"},children:o<=c?\"\\u0645\\u0641\\u062A\\u0648\\u062D\\u0629 \\u0644\\u0643\":`\\u062A\\u0641\\u062A\\u062D \\u0639\\u0646\\u062F \\u0634\\u062D\\u0646 ${p.at.toLocaleString(\"en\")}`})]}),(0,f.jsx)(\"div\",{className:\"lvbar\",children:(0,f.jsx)(\"i\",{style:{width:(o<=c?100:v)+\"%\"}})}),(0,f.jsxs)(\"span\",{className:\"muted\",style:{color:\"#cdb8ee\",textAlign:\"center\"},children:[\"\\u0646\\u0642\\u0627\\u0637 \\u0631\\u062A\\u0628\\u062A\\u0643 \",(u.rpts||0).toLocaleString(\"en\"),\" \\u0645\\u0646 \",p.at.toLocaleString(\"en\")]}),o>c&&(0,f.jsx)(\"button\",{className:\"btn primary\",onClick:()=>e(\"wallet\"),children:\"\\u0627\\u0634\\u062D\\u0646 \\u0644\\u0644\\u062A\\u0631\\u0642\\u064A\\u0629\"})]}),c>=0&&(0,f.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,f.jsxs)(\"b\",{children:[\"\\u0627\\u0644\\u062D\\u0641\\u0627\\u0638 \\u0639\\u0644\\u0649 \\u0631\\u062A\\u0628\\u062A\\u0643 \\xAB\",Ia[c].n,\"\\xBB\"]}),(0,f.jsx)(\"div\",{className:\"lvbar\",style:{background:\"#d3ece7\"},children:(0,f.jsx)(\"i\",{style:{width:Math.min(100,(u.wcharge||0)/(u.keep||1)*100)+\"%\"}})}),(0,f.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0645\\u0637\\u0644\\u0648\\u0628 \\u0634\\u062D\\u0646 \",(u.keep||0).toLocaleString(\"en\"),\" \\u0644\\u0624\\u0644\\u0624\\u0629 \\u062E\\u0644\\u0627\\u0644 \\u0643\\u0644 30 \\u064A\\u0648\\u0645\\u064B\\u0627 (\\u0634\\u062D\\u0646\\u062A \",(u.wcharge||0).toLocaleString(\"en\"),\"). \\u062A\\u0646\\u062A\\u0647\\u064A \\u0627\\u0644\\u0645\\u062F\\u0629 \\u0628\\u0639\\u062F \",c1(u.wend),\" \\u064A\\u0648\\u0645. \\u0625\\u0646 \\u0644\\u0645 \\u062A\\u0634\\u062D\\u0646 \\u062A\\u0646\\u0632\\u0644 \\u0631\\u062A\\u0628\\u062A\\u0643 \\u062F\\u0631\\u062C\\u0629 \\u0648\\u062A\\u064F\\u0645\\u0646\\u062D 30 \\u064A\\u0648\\u0645\\u064B\\u0627 \\u062C\\u062F\\u064A\\u062F\\u0629. \\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \\u0644\\u0627 \\u064A\\u0646\\u0642\\u0635 \\u0623\\u0628\\u062F\\u064B\\u0627.\"]})]}),(0,f.jsxs)(\"h2\",{children:[\"\\u0627\\u0645\\u062A\\u064A\\u0627\\u0632\\u0627\\u062A \\xAB\",p.n,\"\\xBB (\",m.length,\")\"]}),(0,f.jsx)(\"div\",{className:\"wj\",children:(0,f.jsx)(\"div\",{className:\"pgrid\",children:m.map(([g,z,N,w])=>(0,f.jsxs)(\"div\",{className:`pv ${g*2>c?\"lock\":\"\"}`,children:[(0,f.jsx)(\"span\",{className:\"pi\",children:z}),(0,f.jsx)(\"b\",{style:{fontSize:12},children:N}),w?(0,f.jsx)(\"span\",{className:\"live\",children:\"\\u0641\\u0639\\u0651\\u0627\\u0644\"}):(0,f.jsx)(\"span\",{className:\"soonb\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"}),(0,f.jsx)(\"small\",{children:Ia[g*2].n})]},N))})}),(0,f.jsx)(\"p\",{className:\"muted\",children:\"\\u0643\\u0644 \\u0631\\u062A\\u0628\\u0629 \\u062A\\u0641\\u062A\\u062D \\u0643\\u0644 \\u0645\\u0627 \\u0642\\u0628\\u0644\\u0647\\u0627 \\u0648\\u062A\\u0636\\u064A\\u0641 \\u0627\\u0645\\u062A\\u064A\\u0627\\u0632\\u0627\\u062A \\u062C\\u062F\\u064A\\u062F\\u0629. \\xAB\\u0641\\u0639\\u0651\\u0627\\u0644\\xBB \\u064A\\u0639\\u0645\\u0644 \\u0627\\u0644\\u0622\\u0646\\u060C \\u0648\\xAB\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\\xBB \\u0642\\u064A\\u062F \\u0627\\u0644\\u0628\\u0646\\u0627\\u0621.\"})]})]})}function z1({user:t,me:a,reload:l,back:e,say:n}){let i=a||{},u=async c=>{try{await yt(\"/api/wallet/charge\",t,{amount:c}),await l(),n(`\\u062A\\u0645 \\u0634\\u062D\\u0646 ${c.toLocaleString(\"en\")} (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A)`)}catch{n(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(\"div\",{className:\"lhead\",style:{paddingBottom:56},children:[(0,f.jsxs)(\"div\",{className:\"row\",children:[(0,f.jsx)(\"button\",{className:\"btn\",onClick:e,style:{background:\"rgba(255,255,255,.18)\",color:\"#fff\"},children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,f.jsx)(\"h1\",{className:\"grow\",children:\"\\u062E\\u0632\\u0627\\u0626\\u0646\\u064A\"})]}),(0,f.jsxs)(\"div\",{style:{textAlign:\"center\",marginTop:10},children:[(0,f.jsx)(\"div\",{className:\"muted\",children:\"\\u0631\\u0635\\u064A\\u062F \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626\"}),(0,f.jsxs)(\"b\",{style:{fontSize:38,display:\"inline-flex\",alignItems:\"center\",gap:8},children:[(0,f.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"}),\" \",(i.pearls??0).toLocaleString(\"en\")]})]})]}),(0,f.jsxs)(\"div\",{className:\"lbody\",children:[(0,f.jsxs)(\"span\",{className:\"muted\",style:{textAlign:\"center\"},children:[\"\\u0625\\u062C\\u0645\\u0627\\u0644\\u064A \\u0627\\u0644\\u0634\\u062D\\u0646 \",(i.charged??0).toLocaleString(\"en\"),\" \\xB7 \\u0646\\u0642\\u0627\\u0637 \\u0627\\u0644\\u0623\\u0631\\u0628\\u0627\\u062D \",(i.points??0).toLocaleString(\"en\")]}),(0,f.jsx)(\"h2\",{children:\"\\u0634\\u062D\\u0646 \\u062A\\u062C\\u0631\\u064A\\u0628\\u064A (\\u0628\\u0644\\u0627 \\u0645\\u0627\\u0644 \\u062D\\u0642\\u064A\\u0642\\u064A)\"}),(0,f.jsx)(\"div\",{className:\"grid3\",children:Bu.map(c=>(0,f.jsxs)(\"button\",{className:\"tile\",onClick:()=>u(c),children:[(0,f.jsx)(\"span\",{style:{fontSize:26},children:(0,f.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"})}),(0,f.jsx)(\"b\",{children:c.toLocaleString(\"en\")}),(0,f.jsx)(\"span\",{style:{background:\"#ffd54a\",color:\"#4a2a00\",borderRadius:99,padding:\"2px 12px\",fontWeight:800,fontSize:12},children:\"\\u0645\\u062C\\u0627\\u0646\\u064A\"})]},c))}),(0,f.jsxs)(\"section\",{className:\"card\",children:[(0,f.jsx)(\"b\",{children:\"\\u0633\\u062D\\u0628 \\u0627\\u0644\\u0623\\u0631\\u0628\\u0627\\u062D\"}),(0,f.jsx)(\"p\",{className:\"muted\",children:\"\\u0632\\u0631 \\u0627\\u0644\\u0633\\u062D\\u0628 \\u0645\\u0642\\u0641\\u0644. \\u064A\\u064F\\u0641\\u062A\\u062D \\u0639\\u0646\\u062F \\u0625\\u0643\\u0645\\u0627\\u0644 \\u0634\\u0631\\u0648\\u0637 \\u0627\\u0644\\u062F\\u0631\\u062C\\u0629\\u060C \\u0648\\u064A\\u062A\\u0637\\u0644\\u0628 \\u062A\\u0631\\u062E\\u064A\\u0635 \\u062F\\u0641\\u0639 \\u0642\\u0628\\u0644 \\u0627\\u0644\\u062A\\u0641\\u0639\\u064A\\u0644 \\u0627\\u0644\\u062D\\u0642\\u064A\\u0642\\u064A.\"})]})]})]})}function T1({user:t,me:a,reload:l,back:e,say:n}){let i=a||{},[u,c]=(0,K.useState)(\"\"),o=async()=>{try{await yt(\"/api/me/id\",t,{id:u}),await l(),n(\"\\u062A\\u0645 \\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641.\"),c(\"\")}catch(r){n(String(r.message)===\"409\"?\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641 \\u0645\\u062D\\u062C\\u0648\\u0632.\":\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641 \\u063A\\u064A\\u0631 \\u0645\\u0633\\u0645\\u0648\\u062D \\u0644\\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \\u0623\\u0648 \\u063A\\u064A\\u0631 \\u0635\\u0627\\u0644\\u062D.\")}};return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(\"section\",{className:\"card\",children:[(0,f.jsx)(\"span\",{className:\"muted\",children:\"\\u0645\\u0639\\u0631\\u0651\\u0641\\u0643 \\u0627\\u0644\\u062D\\u0627\\u0644\\u064A\"}),(0,f.jsx)(\"b\",{style:{fontSize:30,display:\"block\"},children:i.pubId})]}),(0,f.jsx)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:i.idMin?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)(\"b\",{children:[\"\\u064A\\u062D\\u0642 \\u0644\\u0643 \\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0645\\u0639\\u0631\\u0651\\u0641 \\u0645\\u0646 \",i.idMin,\" \\u0623\\u0631\\u0642\\u0627\\u0645 \\u0641\\u0623\\u0643\\u062B\\u0631\"]}),(0,f.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641 \\u0627\\u0644\\u062C\\u062F\\u064A\\u062F\",inputMode:\"numeric\",dir:\"ltr\",placeholder:\"\\u0645\\u062B\\u0627\\u0644: 7777777\",value:u,onChange:r=>c(r.target.value.replace(/\\D/g,\"\").slice(0,8))}),(0,f.jsx)(\"button\",{className:\"btn primary\",disabled:u.length<i.idMin,onClick:o,children:\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\"})]}):(0,f.jsx)(\"p\",{className:\"muted\",children:\"\\u0627\\u0634\\u062D\\u0646 \\u0623\\u064A \\u0645\\u0628\\u0644\\u063A \\u0644\\u062A\\u0641\\u062A\\u062D \\u0627\\u062E\\u062A\\u064A\\u0627\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641.\"})}),(0,f.jsx)(\"h2\",{children:\"\\u0643\\u0644\\u0645\\u0627 \\u0632\\u0627\\u062F \\u0634\\u062D\\u0646\\u0643 \\u0642\\u0635\\u0631 \\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641\"}),[...qm].reverse().map(([r,p])=>(0,f.jsxs)(\"div\",{className:\"card row\",children:[(0,f.jsxs)(\"span\",{className:\"grow\",children:[p,\" \\u0623\\u0631\\u0642\\u0627\\u0645\"]}),(0,f.jsx)(\"span\",{className:\"muted\",children:r===1?\"\\u0623\\u064A \\u0634\\u062D\\u0646\":`\\u0634\\u062D\\u0646 ${r.toLocaleString(\"en\")}`}),i.idMin&&i.idMin<=p?(0,f.jsx)(\"span\",{className:\"pill\",children:\"\\u0645\\u062A\\u0627\\u062D\"}):null]},r))]})}function E1({user:t,me:a,reload:l,back:e,say:n}){let[i,u]=(0,K.useState)(null),[c,o]=(0,K.useState)(null),[r,p]=(0,K.useState)(\"\"),v=()=>{yt(\"/api/families\",t).then(u).catch(()=>u([])),yt(\"/api/family/members\",t).then(o).catch(()=>o(null))};(0,K.useEffect)(v,[]);let m=async()=>{try{await yt(\"/api/family/create\",t,{name:r}),n(\"\\u062A\\u0645 \\u0625\\u0646\\u0634\\u0627\\u0621 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629.\"),p(\"\"),v(),l()}catch(N){n(String(N.message)===\"403\"?\"\\u062A\\u062A\\u0637\\u0644\\u0628 \\u0645\\u0633\\u062A\\u0648\\u0649 5 \\u0648\\u0634\\u062D\\u0646\\u064B\\u0627 1000.\":String(N.message)===\"402\"?\"\\u062A\\u062D\\u062A\\u0627\\u062C 500 \\u0644\\u0624\\u0644\\u0624\\u0629 \\u0644\\u0625\\u0646\\u0634\\u0627\\u0621 \\u0639\\u0627\\u0626\\u0644\\u0629.\":\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0625\\u0646\\u0634\\u0627\\u0621 (\\u0627\\u0644\\u0627\\u0633\\u0645 \\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u061F).\")}},g=async N=>{try{await yt(\"/api/family/join\",t,{id:N}),n(\"\\u0627\\u0646\\u0636\\u0645\\u0645\\u062A.\"),v()}catch{n(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0627\\u0646\\u0636\\u0645\\u0627\\u0645.\")}},z=async()=>{await yt(\"/api/family/leave\",t,{}),v()};return(0,f.jsxs)(f.Fragment,{children:[c&&(0,f.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,f.jsxs)(\"b\",{children:[\"\\u0639\\u0627\\u0626\\u0644\\u062A\\u064A: \",c.name]}),(0,f.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0646\\u0642\\u0627\\u0637: \",c.points,\" \\xB7 \\u0627\\u0644\\u0623\\u0639\\u0636\\u0627\\u0621: \",c.members.map(N=>N.name).join(\"\\u060C \")]}),(0,f.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u062A\\u062D\\u062F\\u064A\\u0627\\u062A\"}),[[\"\\u062A\\u062D\\u062F\\u064A \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627\",\"\\u0627\\u062C\\u0645\\u0639\\u0648\\u0627 \\u0646\\u0642\\u0627\\u0637\\u064B\\u0627 \\u0628\\u0625\\u0631\\u0633\\u0627\\u0644 \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627\"],[\"\\u062A\\u062D\\u062F\\u064A \\u0627\\u0644\\u062D\\u0636\\u0648\\u0631\",\"\\u062A\\u0648\\u0627\\u062C\\u062F\\u0648\\u0627 \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\u0635\\u0648\\u062A\\u064A\\u0629 \\u0645\\u0639\\u064B\\u0627\"],[\"\\u062A\\u062D\\u062F\\u064A \\u0644\\u0648\\u062F\\u0648\",\"\\u062A\\u062D\\u062F\\u0651\\u0648\\u0627 \\u0639\\u0627\\u0626\\u0644\\u0629 \\u0623\\u062E\\u0631\\u0649 \\u0628\\u0644\\u0648\\u062F\\u0648\"]].map(([N,w])=>(0,f.jsxs)(\"div\",{className:\"row\",children:[(0,f.jsxs)(\"div\",{className:\"grow\",children:[(0,f.jsx)(\"b\",{children:N}),(0,f.jsx)(\"div\",{className:\"muted\",children:w})]}),(0,f.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},N)),(0,f.jsx)(\"button\",{className:\"btn danger\",onClick:z,children:\"\\u0645\\u063A\\u0627\\u062F\\u0631\\u0629 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\"})]}),!c&&(0,f.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,f.jsx)(\"b\",{children:\"\\u0625\\u0646\\u0634\\u0627\\u0621 \\u0639\\u0627\\u0626\\u0644\\u0629\"}),(0,f.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0634\\u0631\\u0648\\u0637: \\u0645\\u0633\\u062A\\u0648\\u0649 5 \\u0641\\u0623\\u0643\\u062B\\u0631\\u060C \\u0634\\u062D\\u0646 1000\\u060C \\u0648\\u062B\\u0645\\u0646 500 \\u0644\\u0624\\u0644\\u0624\\u0629. \\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \",a?.lv||1,\".\"]}),(0,f.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\",placeholder:\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u0639\\u0627\\u0626\\u0644\\u0629\",maxLength:24,value:r,onChange:N=>p(N.target.value)}),(0,f.jsx)(\"button\",{className:\"btn primary\",disabled:!r.trim(),onClick:m,children:\"\\u0625\\u0646\\u0634\\u0627\\u0621\"})]}),(0,f.jsx)(\"h2\",{children:\"\\u062A\\u0631\\u062A\\u064A\\u0628 \\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\"}),i&&i.length===0&&(0,f.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u0639\\u0648\\u0627\\u0626\\u0644 \\u0628\\u0639\\u062F.\"}),i&&i.map((N,w)=>(0,f.jsxs)(\"div\",{className:\"card row\",children:[(0,f.jsx)(\"b\",{style:{width:24},children:w+1}),(0,f.jsxs)(\"div\",{className:\"grow\",children:[(0,f.jsx)(\"b\",{children:N.name}),(0,f.jsxs)(\"div\",{className:\"muted\",children:[N.n,\" \\u0623\\u0639\\u0636\\u0627\\u0621 \\xB7 \",N.points,\" \\u0646\\u0642\\u0637\\u0629\"]})]}),!c&&(0,f.jsx)(\"button\",{className:\"btn\",onClick:()=>g(N.id),children:\"\\u0627\\u0646\\u0636\\u0645\"})]},N.id))]})}function M1({rooms:t,onOpen:a,back:l}){let e=(t||[]).filter(u=>u.party),n=(t||[]).filter(u=>u.plan),i=u=>new Date(u).toLocaleTimeString(\"ar-SA\",{hour:\"2-digit\",minute:\"2-digit\"});return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(\"h2\",{children:\"\\u0642\\u064A\\u062F \\u0627\\u0644\\u062A\\u0634\\u063A\\u064A\\u0644\"}),e.length===0&&(0,f.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u062D\\u0641\\u0644\\u0627\\u062A \\u062C\\u0627\\u0631\\u064A\\u0629 \\u0627\\u0644\\u0622\\u0646.\"}),e.map(u=>(0,f.jsxs)(\"div\",{className:\"card row\",children:[(0,f.jsxs)(\"div\",{className:\"grow\",children:[(0,f.jsx)(\"b\",{children:u.party}),(0,f.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\xAB\",u.name,\"\\xBB \\xB7 \",u.count,\" \\u062D\\u0627\\u0636\\u0631\"]})]}),(0,f.jsx)(\"button\",{className:\"btn primary\",onClick:()=>a(u.id),children:\"\\u0627\\u0646\\u0636\\u0645 \\u0644\\u0644\\u062D\\u0641\\u0644\\u0629\"})]},u.id)),(0,f.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0642\\u0627\\u062F\\u0645\"}),n.length===0&&(0,f.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u062D\\u0641\\u0644\\u0627\\u062A \\u0645\\u062C\\u062F\\u0648\\u0644\\u0629.\"}),n.map(u=>(0,f.jsxs)(\"div\",{className:\"card row\",children:[(0,f.jsxs)(\"div\",{className:\"grow\",children:[(0,f.jsx)(\"b\",{children:u.plan.title}),(0,f.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u064A\\u0648\\u0645 \",i(u.plan.at),\" \\xB7 \\u063A\\u0631\\u0641\\u0629 \\xAB\",u.name,\"\\xBB\"]})]}),(0,f.jsx)(\"button\",{className:\"btn\",onClick:()=>a(u.id),children:\"\\u0627\\u062F\\u062E\\u0644 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"})]},u.id))]})}function A1({user:t,me:a,setUser:l,say:e,back:n}){let[i,u]=(0,K.useState)(\"\"),c=()=>{Dm(),location.reload()},o=async()=>{try{await yt(\"/api/me/delete\",t,{}),c()}catch{e(\"\\u062A\\u0639\\u0630\\u0631 \\u062D\\u0630\\u0641 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628.\")}};return(0,f.jsxs)(f.Fragment,{children:[a?.admin&&(0,f.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:6},children:[(0,f.jsx)(\"b\",{children:\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628 (\\u0644\\u0644\\u0625\\u062F\\u0627\\u0631\\u0629)\"}),(0,f.jsx)(\"code\",{dir:\"ltr\",style:{wordBreak:\"break-all\",userSelect:\"all\"},children:t.id})]}),(0,f.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:6},children:[(0,f.jsx)(\"b\",{children:\"\\u0627\\u0644\\u062E\\u0635\\u0648\\u0635\\u064A\\u0629 \\u0648\\u0627\\u0644\\u0625\\u0634\\u0639\\u0627\\u0631\\u0627\\u062A\"}),(0,f.jsx)(\"span\",{className:\"muted\",children:\"\\u0645\\u0646 \\u064A\\u0631\\u0649 \\u0635\\u0648\\u0631\\u064A\\u060C \\u0648\\u0645\\u0646 \\u064A\\u0631\\u0633\\u0644 \\u0644\\u064A \\u0637\\u0644\\u0628 \\u0635\\u062F\\u0627\\u0642\\u0629\\u060C \\u0648\\u0625\\u0634\\u0639\\u0627\\u0631\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641: \\u062A\\u0638\\u0647\\u0631 \\u0639\\u0646\\u062F \\u0625\\u0636\\u0627\\u0641\\u0629 \\u0627\\u0644\\u0623\\u0635\\u062F\\u0642\\u0627\\u0621 \\u0648\\u0627\\u0644\\u0635\\u0648\\u0631.\"})]}),(0,f.jsx)(\"button\",{className:\"btn\",onClick:c,children:\"\\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062E\\u0631\\u0648\\u062C\"}),(0,f.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,f.jsx)(\"b\",{style:{color:\"var(--color-danger)\"},children:\"\\u062D\\u0630\\u0641 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628\"}),(0,f.jsx)(\"span\",{className:\"muted\",children:\"\\u064A\\u062D\\u0630\\u0641 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0648\\u063A\\u0631\\u0641\\u0643 \\u0646\\u0647\\u0627\\u0626\\u064A\\u064B\\u0627 \\u0648\\u0644\\u0627 \\u064A\\u0645\\u0643\\u0646 \\u0627\\u0644\\u062A\\u0631\\u0627\\u062C\\u0639. \\u0627\\u0643\\u062A\\u0628 \\xAB\\u062D\\u0630\\u0641\\xBB \\u0644\\u0644\\u062A\\u0623\\u0643\\u064A\\u062F.\"}),(0,f.jsx)(\"input\",{\"aria-label\":\"\\u062A\\u0623\\u0643\\u064A\\u062F \\u0627\\u0644\\u062D\\u0630\\u0641\",value:i,onChange:r=>u(r.target.value)}),(0,f.jsx)(\"button\",{className:\"btn danger\",disabled:i.trim()!==\"\\u062D\\u0630\\u0641\",onClick:o,children:\"\\u062D\\u0630\\u0641 \\u062D\\u0633\\u0627\\u0628\\u064A \\u0646\\u0647\\u0627\\u0626\\u064A\\u064B\\u0627\"})]})]})}function w1({user:t,say:a,back:l}){let[e,n]=(0,K.useState)(null),[i,u]=(0,K.useState)([]),[c,o]=(0,K.useState)([]),r=()=>Promise.all([yt(\"/api/admin/stats\",t),yt(\"/api/admin/users\",t),yt(\"/api/admin/rooms\",t)]).then(([m,g,z])=>{n(m),u(g),o(z)}).catch(()=>a(\"\\u0644\\u0627 \\u062A\\u0645\\u0644\\u0643 \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646.\"));(0,K.useEffect)(()=>{r()},[]);let p=async(m,g)=>{try{await yt(m,t,g),await r()}catch{a(\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0646\\u0641\\u064A\\u0630 \\u0627\\u0644\\u0625\\u062C\\u0631\\u0627\\u0621.\")}},v=m=>m?`${Math.max(1,Math.round((Date.now()-m)/6e4))} \\u062F`:\"\\u2014\";return(0,f.jsxs)(f.Fragment,{children:[!e&&(0,f.jsx)(\"div\",{className:\"skeleton\"}),e&&(0,f.jsx)(\"div\",{className:\"stats\",children:[[\"\\u0627\\u0644\\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u0648\\u0646\",e.users],[\"\\u0645\\u062A\\u0635\\u0644\\u0648\\u0646 \\u0627\\u0644\\u0622\\u0646\",e.online],[\"\\u0646\\u0634\\u0637\\u0648\\u0646 24 \\u0633\\u0627\\u0639\\u0629\",e.active24h],[\"\\u0627\\u0644\\u063A\\u0631\\u0641\",e.rooms],[\"\\u0645\\u062D\\u0638\\u0648\\u0631\\u0648\\u0646\",e.banned]].map(([m,g])=>(0,f.jsxs)(\"div\",{className:\"card\",style:{textAlign:\"center\",padding:12},children:[(0,f.jsx)(\"div\",{style:{fontSize:22,fontWeight:800},children:g}),(0,f.jsx)(\"div\",{className:\"muted\",children:m})]},m))}),(0,f.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u063A\\u0631\\u0641 \\u0627\\u0644\\u0645\\u0641\\u062A\\u0648\\u062D\\u0629\"}),c.length===0&&(0,f.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641.\"}),c.map(m=>(0,f.jsxs)(\"div\",{className:\"card row\",children:[(0,f.jsxs)(\"div\",{className:\"grow\",children:[(0,f.jsx)(\"b\",{children:m.name}),(0,f.jsxs)(\"div\",{className:\"muted\",children:[m.owner,\" \\xB7 \",m.count,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"]})]}),(0,f.jsx)(\"button\",{className:\"btn danger\",onClick:()=>confirm(\"\\u0625\\u063A\\u0644\\u0627\\u0642 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\\u061F\")&&p(\"/api/admin/close-room\",{id:m.id}),children:\"\\u0625\\u063A\\u0644\\u0627\\u0642\"})]},m.id)),(0,f.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u0648\\u0646\"}),i.map(m=>(0,f.jsxs)(\"div\",{className:\"card row\",children:[(0,f.jsxs)(\"div\",{className:\"grow\",children:[(0,f.jsx)(\"b\",{children:m.name}),m.banned?(0,f.jsx)(\"span\",{className:\"pill\",style:{marginInlineStart:6},children:\"\\u0645\\u062D\\u0638\\u0648\\u0631\"}):null,(0,f.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0622\\u062E\\u0631 \\u0638\\u0647\\u0648\\u0631: \",v(m.last_seen),\" \\xB7 \",m.id.slice(0,8)]})]}),m.id!==t.id&&(0,f.jsx)(\"button\",{className:\"btn\",onClick:()=>p(\"/api/admin/ban\",{id:m.id,banned:!m.banned}),children:m.banned?\"\\u0631\\u0641\\u0639 \\u0627\\u0644\\u062D\\u0638\\u0631\":\"\\u062D\\u0638\\u0631\"})]},m.id))]})}var V=xt(Cl(),1);var Zm={iceServers:[{urls:\"stun:stun.l.google.com:19302\"}]};function Vm(t,a){let l=null,e=new Map,n=new Map;async function i(c){if(!l||e.has(c))return;let o=new RTCPeerConnection(Zm);e.set(c,o),l.getTracks().forEach(p=>o.addTrack(p,l)),o.onicecandidate=p=>p.candidate&&t(c,{kind:\"ice\",dir:\"out\",c:p.candidate});let r=await o.createOffer();await o.setLocalDescription(r),t(c,{kind:\"offer\",sdp:r})}async function u(c,o){if(o.kind===\"offer\"){let r=new RTCPeerConnection(Zm);n.get(c)?.close(),n.set(c,r),r.ontrack=v=>a(c,v.streams[0]),r.onicecandidate=v=>v.candidate&&t(c,{kind:\"ice\",dir:\"in\",c:v.candidate}),await r.setRemoteDescription(o.sdp);let p=await r.createAnswer();await r.setLocalDescription(p),t(c,{kind:\"answer\",sdp:p})}else o.kind===\"answer\"?await e.get(c)?.setRemoteDescription(o.sdp):o.kind===\"ice\"&&await(o.dir===\"out\"?n:e).get(c)?.addIceCandidate(o.c).catch(()=>{})}return{async start(c){if(!l){l=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}});for(let o of c)i(o)}},stop(){l?.getTracks().forEach(c=>c.stop()),l=null,e.forEach(c=>c.close()),e.clear()},mute(c){l?.getAudioTracks().forEach(o=>o.enabled=!c)},peerJoined(c){i(c)},peerLeft(c){e.get(c)?.close(),e.delete(c),n.get(c)?.close(),n.delete(c)},onSignal:u,destroy(){this.stop(),n.forEach(c=>c.close()),n.clear()},get active(){return!!l}}}var O1=56;function Km(t,a,l){let e=[];return t.pawns[a].forEach((n,i)=>{n===-1?l===6&&e.push(i):n+l<=O1&&e.push(i)}),e}var wt=xt(jt(),1),ae=[\"var(--color-player-red)\",\"var(--color-player-green)\",\"var(--color-player-yellow)\",\"var(--color-player-blue)\"],Yu=[\"\\u0627\\u0644\\u0623\\u062D\\u0645\\u0631\",\"\\u0627\\u0644\\u0623\\u062E\\u0636\\u0631\",\"\\u0627\\u0644\\u0623\\u0635\\u0641\\u0631\",\"\\u0627\\u0644\\u0623\\u0632\\u0631\\u0642\"],Cf=[0,13,26,39],k1=new Set([0,8,13,21,26,34,39,47]),Uf=[],xa=(t,a,l,e,n)=>{for(let i=0;i<n;i++)Uf.push([t+l*i,a+e*i])};xa(6,1,0,1,5);xa(5,6,-1,0,6);xa(0,7,0,1,2);xa(1,8,1,0,5);xa(6,9,0,1,6);xa(7,14,1,0,2);xa(8,13,0,-1,5);xa(9,8,1,0,6);xa(14,7,0,-1,2);xa(13,6,-1,0,5);xa(8,5,0,-1,6);xa(7,0,-1,0,2);var Jm=[[[7,1],[7,2],[7,3],[7,4],[7,5],[7,6]],[[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]],[[7,13],[7,12],[7,11],[7,10],[7,9],[7,8]],[[13,7],[12,7],[11,7],[10,7],[9,7],[8,7]]],_f=[[0,0],[0,9],[9,9],[9,0]],Df=[[1.5,1.5],[1.5,4.5],[4.5,1.5],[4.5,4.5]];function C1(t,a,l){return a===-1?[_f[t][0]+Df[l][0]-.5,_f[t][1]+Df[l][1]-.5]:a<=50?Uf[(Cf[t]+a)%52]:Jm[t][a-51]}function _1({x:t,y:a,seat:l,dim:e,active:n,onClick:i,label:u}){let c=ae[l],o=.34,r=[(0,wt.jsx)(\"circle\",{r:o}),(0,wt.jsx)(\"rect\",{x:-o,y:-o,width:o*2,height:o*2,rx:\"0.08\"}),(0,wt.jsx)(\"rect\",{x:-o*.85,y:-o*.85,width:o*1.7,height:o*1.7,transform:\"rotate(45)\",rx:\"0.08\"}),(0,wt.jsx)(\"polygon\",{points:`0,${-o} ${o},${o*.8} ${-o},${o*.8}`})][l];return(0,wt.jsxs)(\"g\",{transform:`translate(${t+.5} ${a+.5})`,fill:c,stroke:\"#fff\",strokeWidth:\"0.06\",opacity:e?.55:1,onClick:n?i:void 0,style:{cursor:n?\"pointer\":\"default\"},role:n?\"button\":void 0,tabIndex:n?0:void 0,\"aria-label\":u,onKeyDown:p=>n&&(p.key===\"Enter\"||p.key===\" \")&&i(),children:[n&&(0,wt.jsx)(\"circle\",{r:\"0.5\",fill:\"none\",stroke:\"#fff\",strokeWidth:\"0.08\",className:\"pulse\"}),r]})}function Hf({game:t,me:a,onMove:l}){let e=t.engine,n=Number(Object.keys(t.players).find(o=>t.players[o]===a)),i=e.phase===\"move\"&&e.turn===n?Km(e,e.turn,e.dice):[],u=[],c={};return e.seats.forEach(o=>e.pawns[o].forEach((r,p)=>{let[v,m]=C1(o,r,p),g=`${v},${m}`,z=(c[g]=(c[g]||0)+1)-1;u.push({seat:o,i:p,r:v+z*.12-.06,c:m+z*.12-.06,p:r})})),(0,wt.jsxs)(\"svg\",{viewBox:\"0 0 15 15\",className:\"board\",role:\"img\",\"aria-label\":\"\\u0644\\u0648\\u062D \\u0644\\u0648\\u062F\\u0648\",children:[(0,wt.jsx)(\"rect\",{width:\"15\",height:\"15\",rx:\"0.8\",fill:\"var(--color-board)\"}),_f.map(([o,r],p)=>(0,wt.jsxs)(\"g\",{opacity:e.seats.includes(p)?1:.25,children:[(0,wt.jsx)(\"rect\",{x:r+.3,y:o+.3,width:\"5.4\",height:\"5.4\",rx:\"0.7\",fill:ae[p],opacity:\"0.22\"}),Df.map(([v,m],g)=>(0,wt.jsx)(\"circle\",{cx:r+m,cy:o+v,r:\"0.55\",fill:\"none\",stroke:ae[p],strokeWidth:\"0.08\"},g))]},p)),Uf.map(([o,r],p)=>(0,wt.jsxs)(\"g\",{children:[(0,wt.jsx)(\"rect\",{x:r+.04,y:o+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:\"var(--color-board-lane)\"}),k1.has(p)&&(0,wt.jsx)(\"path\",{d:`M${r+.5} ${o+.2} l.1 .22 .24 .03 -.18 .17 .05 .24 -.21 -.12 -.21 .12 .05 -.24 -.18 -.17 .24 -.03z`,fill:Cf.includes(p)?ae[Cf.indexOf(p)]:\"var(--color-text-muted)\"})]},p)),Jm.map((o,r)=>o.map(([p,v],m)=>(0,wt.jsx)(\"rect\",{x:v+.04,y:p+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:ae[r],opacity:m===5?.9:.4},`${r}${m}`))),u.map(o=>(0,wt.jsx)(_1,{x:o.c,y:o.r,seat:o.seat,active:o.seat===n&&i.includes(o.i),dim:e.turn!==o.seat&&e.phase!==\"over\",onClick:()=>l(o.i),label:`${Yu[o.seat]} \\u0642\\u0637\\u0639\\u0629 ${o.i+1}`},`${o.seat}-${o.i}`))]})}var s=xt(jt(),1),pt=t=>(0,s.jsx)(\"svg\",{viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",strokeLinejoin:\"round\",\"aria-hidden\":\"true\",children:(0,s.jsx)(\"path\",{d:t})}),st={back:\"M15 18l-6-6 6-6\",more:\"M12 5h.01M12 12h.01M12 19h.01\",game:\"M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z\",mic:\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3\",micoff:\"M3 3l18 18M9 9v3a3 3 0 0 0 5 2M15 9V6a3 3 0 0 0-5.5-1.5M5 11a7 7 0 0 0 11 5.5M12 18v3\",gift:\"M3 9h18v4H3zM12 9v12M5 13v8h14v-8M12 9c-2-4-6-4-6-1.5S10 9 12 9zM12 9c2-4 6-4 6-1.5S14 9 12 9z\",lock:\"M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3\",plus:\"M12 5v14M5 12h14\",grid4:\"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z\",spk:\"M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13\",spkoff:\"M11 5L6 9H3v6h3l5 4zM16 9l5 6M21 9l-5 6\",user:\"M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z\",down:\"M6 9l6 6 6-6\",home:\"M3 11l9-8 9 8M5 10v10h14V10\",trophy:\"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3\",gear:\"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4\",bell:\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4\"},D1={banned:\"\\u062A\\u0645 \\u062D\\u0638\\u0631\\u0643 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\",kicked:\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0624\\u0642\\u062A\\u064B\\u0627 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629. \\u062D\\u0627\\u0648\\u0644 \\u0644\\u0627\\u062D\\u0642\\u064B\\u0627.\",\"no-room\":\"\\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u063A\\u064A\\u0631 \\u0645\\u0648\\u062C\\u0648\\u062F\\u0629.\",forbidden:\"\\u0644\\u0627 \\u062A\\u0645\\u0644\\u0643 \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u0625\\u062C\\u0631\\u0627\\u0621.\",\"stage-full\":\"\\u0644\\u0627 \\u0645\\u0642\\u0639\\u062F \\u0645\\u062A\\u0627\\u062D \\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629.\",taken:\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \\u0645\\u062D\\u062C\\u0648\\u0632.\",\"not-full\":\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F \\u0644\\u0645 \\u062A\\u0643\\u062A\\u0645\\u0644 \\u0628\\u0639\\u062F.\",\"not-turn\":\"\\u0644\\u064A\\u0633 \\u062F\\u0648\\u0631\\u0643.\",auth:\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062C\\u0647\\u0627\\u0632.\",\"bad-hello\":\"\\u0628\\u064A\\u0627\\u0646\\u0627\\u062A \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D\\u0629.\",rate:\"\\u0631\\u0633\\u0627\\u0626\\u0644 \\u0643\\u062B\\u064A\\u0631\\u0629\\u060C \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627.\",busy:\"\\u0647\\u0646\\u0627\\u0643 \\u0644\\u0639\\u0628\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629.\",\"no-balance\":\"\\u0631\\u0635\\u064A\\u062F\\u0643 \\u063A\\u064A\\u0631 \\u0643\\u0627\\u0641\\u064D. \\u0627\\u0634\\u062D\\u0646 \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626 \\u0623\\u0648\\u0644\\u064B\\u0627.\",\"no-target\":\"\\u0627\\u062E\\u062A\\u0631 \\u0645\\u0633\\u062A\\u0644\\u0645\\u064B\\u0627 \\u0644\\u0644\\u0647\\u062F\\u064A\\u0629.\",\"level-low\":\"\\u0625\\u0642\\u0627\\u0645\\u0629 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629 \\u062A\\u062A\\u0637\\u0644\\u0628 \\u0645\\u0633\\u062A\\u0648\\u0649 10 \\u0641\\u0645\\u0627 \\u0641\\u0648\\u0642.\"},U1={1:2200,2:4200,3:7e3};function Rf({id:t,user:a,onExit:l,onJump:e,say:n,toast:i}){let[u,c]=(0,V.useState)(null),[o,r]=(0,V.useState)(\"\"),[p,v]=(0,V.useState)(null),[m,g]=(0,V.useState)(!0),[z,N]=(0,V.useState)(0),[w,b]=(0,V.useState)([]),[d,h]=(0,V.useState)([]),[y,T]=(0,V.useState)(null),k=(0,V.useRef)(null),M=(0,V.useRef)(null),C=(0,V.useRef)(null),[A,_]=(0,V.useState)(!1);(0,V.useEffect)(()=>{let x=C.current;if(!x)return;let O=()=>x.querySelectorAll(\"audio\").forEach($=>{$.muted=A});O();let Q=new MutationObserver(O);return Q.observe(x,{childList:!0}),()=>Q.disconnect()},[A]);let E=(0,V.useCallback)(x=>k.current?.send(x),[]),rt=(0,V.useCallback)(()=>yt(\"/api/me\",a).then(x=>N(x.pearls||0)).catch(()=>{}),[a.id]);if((0,V.useEffect)(()=>{rt(),M.current=Vm((tl,it)=>k.current?.send({t:\"rtc\",to:tl,data:it}),(tl,it)=>{let oa=document.getElementById(\"a-\"+tl);oa||(oa=document.createElement(\"audio\"),oa.id=\"a-\"+tl,oa.autoplay=!0,C.current?.appendChild(oa)),oa.srcObject=it});let x=!1,O=0,Q,$=()=>{let tl=Hu(a,it=>{if(it.t===\"state\")O=0,g(!0),c(it.room);else if(it.t===\"error\")n(D1[it.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0646\\u0641\\u064A\\u0630 \\u0627\\u0644\\u0637\\u0644\\u0628.\"),[\"banned\",\"kicked\",\"no-room\",\"auth\"].includes(it.code)&&(x=!0,l());else if(it.t===\"kicked\")x=!0,n(\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\"),l();else if(it.t===\"peer-joined\")M.current.peerJoined(it.id);else if(it.t===\"rtc\")M.current.onSignal(it.from,it.data);else if(it.t===\"wallet\")N(it.pearls);else if(it.t===\"mic-invite\")T(it.from);else if(it.t===\"gift\"){let oa=$e.find(Ie=>Ie.id===it.gift);if(!oa)return;let jf=Math.random();b(Ie=>[...Ie.slice(-4),{...it,key:jf,g:oa}]),setTimeout(()=>b(Ie=>Ie.filter(ap=>ap.key!==jf)),U1[oa.tier])}else it.t===\"big\"&&h(oa=>[...oa,{...it,key:Math.random()}])},()=>{x||(g(!1),M.current.stop(),Q=setTimeout($,Math.min(1e3*2**O++,1e4)))});k.current=tl,tl.ready.then(()=>tl.send({t:\"join\",id:t}))};return $(),()=>{x=!0,clearTimeout(Q),k.current?.send({t:\"leave\"}),k.current?.close(),M.current.destroy()}},[t]),(0,V.useEffect)(()=>{if(d.length){let x=setTimeout(()=>h(O=>O.slice(1)),4e3);return()=>clearTimeout(x)}},[d[0]?.key]),(0,V.useEffect)(()=>{if(u?.id)try{let x=JSON.parse(localStorage.getItem(\"gp.recent\")||\"[]\").filter(O=>O.id!==u.id);x.unshift({id:u.id,name:u.name,ts:Date.now()}),localStorage.setItem(\"gp.recent\",JSON.stringify(x.slice(0,20)))}catch{}},[u?.id]),(0,V.useEffect)(()=>{if(!u)return;let x=new Set(u.members.map(O=>O.id));C.current?.querySelectorAll(\"audio\").forEach(O=>{x.has(O.id.slice(2))||(O.remove(),M.current.peerLeft(O.id.slice(2)))})},[u?.members.length]),!u)return(0,s.jsx)(\"main\",{className:\"app\",children:(0,s.jsx)(\"div\",{className:\"skeleton\"})});let Ut=u.ownerId===a.id?\"owner\":u.mods.includes(a.id)?\"mod\":\"member\",ca=Ut!==\"member\",Qt=x=>u.members.find(O=>O.id===x),qf=x=>Qt(x)?.name||\"\\u061F\",Im=Qt(a.id),ni=u.stage.includes(a.id),le=x=>Object.keys(u.pos).find(O=>u.pos[O]===x),Ol=async x=>{if(ni){M.current.stop(),E({t:\"mic-off\"});return}try{await M.current.start(u.members.filter(O=>O.id!==a.id).map(O=>O.id)),E({t:\"mic-on\",seat:x})}catch{n(\"\\u0644\\u0645 \\u0646\\u0633\\u062A\\u0637\\u0639 \\u0627\\u0644\\u0648\\u0635\\u0648\\u0644 \\u0625\\u0644\\u0649 \\u0627\\u0644\\u0645\\u064A\\u0643\\u0631\\u0648\\u0641\\u0648\\u0646. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0625\\u0630\\u0646 \\u0641\\u064A \\u0627\\u0644\\u0645\\u062A\\u0635\\u0641\\u062D.\")}},Yf=x=>{let O=le(x),Q=u.locked.includes(x);if(O&&O!==a.id)return v({k:\"member\",uid:O});if(O===a.id)return v({k:\"member\",uid:O});if(ca)return v({k:\"seat\",n:x,locked:Q});if(Q)return n(\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \\u0645\\u0642\\u0641\\u0644.\");Ol(x)},Pm=({n:x})=>{let O=le(x),Q=u.locked.includes(x),$=O&&Qt(O);return(0,s.jsxs)(\"button\",{className:\"seat2\",onClick:()=>Yf(x),\"aria-label\":`\\u0645\\u0642\\u0639\\u062F ${x}`,children:[$?(0,s.jsx)(Rt,{name:$.name,rk:$.rk,src:At($),size:50,speaking:!0}):(0,s.jsx)(\"span\",{className:`avatar empty seatbtn ${Q?\"lockd\":\"\"}`,style:{width:54,height:54},children:pt(Q?st.lock:st.mic)}),(0,s.jsxs)(\"span\",{className:\"sname\",children:[$?$.name:`NO.${x}`,$&&$.lv?(0,s.jsx)(Pl,{n:$.lv}):null]}),$&&(0,s.jsxs)(\"span\",{className:\"hrt\",children:[u.hearts[O]||0,\" \\u2764\"]})]})},Pa=le(0)||(Qt(u.ownerId)?u.ownerId:null),Xt=Pa&&Qt(Pa),Qu=!!le(0),tp=x=>{x.preventDefault(),o.trim()&&(E({t:\"chat\",text:o}),r(\"\"))},zt=()=>v(null),G=p?.k===\"member\"?Qt(p.uid):null,kl=d[0];return(0,s.jsxs)(\"main\",{className:\"roomscreen\",style:{background:qu[u.bg]||qu[0]},children:[kl&&!u.game&&(0,s.jsx)(\"button\",{className:\"bigbar\",onClick:()=>e(kl.roomId),children:(0,s.jsxs)(\"span\",{children:[$e.find(x=>x.id===kl.gift)?.e,\" \",kl.fromName,\" \\u0623\\u0631\\u0633\\u0644 \",$e.find(x=>x.id===kl.gift)?.n,\" \\u0625\\u0644\\u0649 \",kl.toName,\" \\u0641\\u064A \\u063A\\u0631\\u0641\\u0629 \\xAB\",kl.roomName,\"\\xBB\"]})}),(0,s.jsxs)(\"header\",{className:\"rtop\",children:[(0,s.jsxs)(\"button\",{className:\"rinfo grow\",onClick:()=>v({k:\"info\"}),children:[(0,s.jsx)(\"span\",{className:\"rimg\",children:Qt(u.ownerId)?.av?(0,s.jsx)(\"img\",{src:At(Qt(u.ownerId)),alt:\"\"}):u.name[0]}),(0,s.jsxs)(\"span\",{className:\"rtxt\",children:[(0,s.jsxs)(\"b\",{children:[u.name,u.party?(0,s.jsx)(\"i\",{className:\"pill\",style:{marginInlineStart:6},children:\"\\u062D\\u0641\\u0644\\u0629\"}):null]}),(0,s.jsxs)(\"small\",{children:[\"ID: \",u.id]})]}),(0,s.jsx)(\"span\",{className:\"rhome\",children:pt(st.home)})]}),(0,s.jsx)(\"button\",{className:\"cbtn\",onClick:()=>v({k:\"info\"}),\"aria-label\":\"\\u0627\\u0644\\u0642\\u0627\\u0626\\u0645\\u0629\",children:pt(st.more)}),(0,s.jsx)(\"button\",{className:\"cbtn\",onClick:l,\"aria-label\":\"\\u062E\\u0631\\u0648\\u062C \\u0645\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:pt(st.down)})]}),(0,s.jsxs)(\"div\",{className:\"chips2\",children:[(0,s.jsxs)(\"span\",{children:[pt(st.user),u.members.length]}),(0,s.jsxs)(\"span\",{children:[pt(st.mic),u.stage.length]}),(0,s.jsx)(\"span\",{className:\"grow\"}),(0,s.jsxs)(\"b\",{children:[\"LV.\",u.level]}),(0,s.jsxs)(\"span\",{children:[pt(st.trophy),u.total]}),u.party&&(0,s.jsx)(\"span\",{className:\"gold\",children:u.party.title})]}),!m&&(0,s.jsx)(\"p\",{className:\"card\",role:\"status\",style:{color:\"var(--color-warning)\",margin:\"0 12px\"},children:\"\\u0627\\u0646\\u0642\\u0637\\u0639 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644\\u060C \\u0646\\u062D\\u0627\\u0648\\u0644 \\u0627\\u0644\\u0631\\u062C\\u0648\\u0639\\u2026\"}),(0,s.jsx)(\"div\",{ref:C}),!u.game&&!u.lobby&&(0,s.jsxs)(\"section\",{className:\"seats\",\"aria-label\":\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F\",children:[(0,s.jsx)(\"div\",{className:\"hostseat\",children:(0,s.jsxs)(\"button\",{className:\"seat2\",onClick:()=>Xt?v({k:\"member\",uid:Pa}):Ut===\"owner\"?Ol(0):n(\"\\u0645\\u0642\\u0639\\u062F \\u0627\\u0644\\u0645\\u0630\\u064A\\u0639 \\u0644\\u0644\\u0645\\u0627\\u0644\\u0643.\"),children:[Xt?(0,s.jsx)(Rt,{name:Xt.name,rk:Xt.rk,src:At(Xt),size:60,speaking:Qu}):(0,s.jsx)(\"span\",{className:\"avatar empty seatbtn\",style:{width:62,height:62},children:pt(st.mic)}),(0,s.jsxs)(\"span\",{className:\"sname\",children:[(0,s.jsx)(\"span\",{className:\"pill\",children:Pa===u.ownerId?\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643\":\"\\u0645\\u0630\\u064A\\u0639\"}),\" \",Xt?Xt.name:\"\",Xt&&!Qu?\" \\u{1F507}\":\"\"]}),Xt&&(0,s.jsxs)(\"span\",{className:\"hrt\",children:[u.hearts[Pa]||0,\" \\u2764\"]})]})}),(0,s.jsx)(\"div\",{className:\"seatgrid\",children:[1,2,3,4,5,6,7,8].map(x=>(0,s.jsx)(Pm,{n:x},x))})]}),!u.game&&!u.lobby&&u.members.some(x=>!u.stage.includes(x.id)&&x.id!==Pa)&&(0,s.jsxs)(\"section\",{className:\"listeners\",\"aria-label\":\"\\u0627\\u0644\\u062D\\u0627\\u0636\\u0631\\u0648\\u0646\",children:[(0,s.jsx)(\"span\",{className:\"muted\",children:\"\\u0627\\u0644\\u062D\\u0627\\u0636\\u0631\\u0648\\u0646\"}),(0,s.jsx)(\"div\",{className:\"lrow\",children:u.members.filter(x=>!u.stage.includes(x.id)&&x.id!==Pa).map(x=>(0,s.jsxs)(\"button\",{className:\"seat2\",style:{minHeight:0},onClick:()=>v({k:\"member\",uid:x.id}),children:[(0,s.jsx)(Rt,{name:x.name,rk:x.rk,src:At(x),size:40}),(0,s.jsx)(\"span\",{className:\"sname\",style:{fontSize:11},children:x.name})]},x.id))})]}),(u.lobby||u.game)&&(0,s.jsxs)(\"div\",{className:\"vrow\",\"aria-label\":\"\\u0627\\u0644\\u0645\\u0627\\u064A\\u0643\\u0627\\u062A\",children:[[1,2,3,4,5,6,7,8].map(x=>{let O=le(x),Q=O&&Qt(O),$=u.locked.includes(x);return(0,s.jsx)(\"button\",{className:\"vs\",\"aria-label\":`\\u0645\\u0642\\u0639\\u062F ${x}`,onClick:()=>Yf(x),children:Q?(0,s.jsx)(Rt,{name:Q.name,rk:Q.rk,src:At(Q),size:34,speaking:!0}):(0,s.jsx)(\"span\",{className:\"vs0\",children:pt($?st.lock:st.plus)})},x)}),(0,s.jsx)(\"button\",{className:\"vs\",\"aria-label\":\"\\u0627\\u0644\\u0645\\u0630\\u064A\\u0639\",onClick:()=>Xt?v({k:\"member\",uid:Pa}):Ut===\"owner\"&&Ol(0),children:Xt?(0,s.jsx)(Rt,{name:Xt.name,rk:Xt.rk,src:At(Xt),size:34,speaking:Qu}):(0,s.jsx)(\"span\",{className:\"vs0\",children:pt(st.mic)})})]}),u.lobby&&(0,s.jsx)(Y1,{lobby:u.lobby,user:a,canMod:ca,nameOf:qf,send:E}),u.game&&(0,s.jsx)(j1,{state:u,user:a,canMod:ca,nameOf:qf,send:E}),(0,s.jsxs)(\"section\",{className:\"rchat\",\"aria-label\":\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",\"aria-live\":\"polite\",children:[(0,s.jsxs)(\"div\",{className:\"msg sys\",children:[(0,s.jsx)(\"b\",{children:\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),\" \",u.notice||\"\\u0645\\u0631\\u062D\\u0628\\u064B\\u0627 \\u0628\\u0643\\u0645. \\u0627\\u062D\\u062A\\u0631\\u0645\\u0648\\u0627 \\u0627\\u0644\\u062C\\u0645\\u064A\\u0639 \\u0648\\u0627\\u0633\\u062A\\u0645\\u062A\\u0639\\u0648\\u0627.\"]}),u.chat.map((x,O)=>{let Q=Qt(x.id),$=Q?Ym(Q.rk):-1;return x.sys?(0,s.jsxs)(\"div\",{className:`msg join r${$}`,children:[Q&&(0,s.jsx)(Pl,{n:Q.lv}),\" \",(0,s.jsx)(\"b\",{children:x.name}),\" \",x.text,\" \\u{1F44B}\"]},O):(0,s.jsxs)(\"div\",{className:`msg ${$>=4?\"cb\"+$:\"\"}`,children:[Q&&(0,s.jsx)(Pl,{n:Q.lv}),\" \",(0,s.jsx)(\"b\",{className:$>=0?\"nm\"+$:\"\",children:x.name}),\" \",x.text]},O)})]}),(0,s.jsx)(\"div\",{className:\"fxline\",children:w.map(x=>(0,s.jsxs)(\"div\",{className:\"fxrow\",children:[x.g.e,\" \",(0,s.jsx)(\"b\",{children:x.fromName}),\" \\u0623\\u0631\\u0633\\u0644 \\u0625\\u0644\\u0649 \",(0,s.jsx)(\"b\",{children:x.toName}),\" \\xD7\",x.qty]},x.key))}),w.filter(x=>x.g.tier>=2).slice(-1).map(x=>(0,s.jsxs)(\"div\",{className:`fxbig t${x.g.tier}`,\"aria-hidden\":\"true\",children:[(0,s.jsx)(\"span\",{children:x.g.e}),x.g.tier===3&&(0,s.jsx)(\"small\",{children:x.g.n})]},x.key)),w.filter(x=>x.g.tier===1).slice(-3).map(x=>(0,s.jsx)(\"div\",{className:\"fxsm\",\"aria-hidden\":\"true\",children:x.g.e},x.key)),(0,s.jsxs)(\"footer\",{className:\"rbar\",children:[(0,s.jsx)(\"button\",{className:\"gbtn\",onClick:()=>v({k:\"gift\",to:u.stage.filter(x=>x!==a.id)[0]||\"all\"}),\"aria-label\":\"\\u0647\\u062F\\u064A\\u0629\",children:pt(st.gift)}),(0,s.jsx)(\"button\",{className:\"cbtn\",onClick:()=>v({k:\"games\"}),\"aria-label\":\"\\u062A\\u0628\\u062F\\u064A\\u0644 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:pt(st.grid4)}),(0,s.jsx)(\"button\",{className:`cbtn ${A?\"off\":\"\"}`,onClick:()=>_(!A),\"aria-label\":A?\"\\u062A\\u0634\\u063A\\u064A\\u0644 \\u0627\\u0644\\u0635\\u0648\\u062A\":\"\\u0643\\u062A\\u0645 \\u0627\\u0644\\u0635\\u0648\\u062A\",children:pt(A?st.spkoff:st.spk)}),ni&&(0,s.jsx)(\"button\",{className:\"cbtn on\",onClick:()=>Ol(),\"aria-label\":\"\\u0627\\u0644\\u0645\\u0627\\u064A\\u0643\",children:pt(st.mic)}),(0,s.jsx)(\"form\",{className:\"grow row\",onSubmit:tp,children:(0,s.jsx)(\"input\",{\"aria-label\":\"\\u0631\\u0633\\u0627\\u0644\\u0629\",value:o,maxLength:300,onChange:x=>r(x.target.value),placeholder:\"\\u0627\\u062F\\u062E\\u0644 \\u0627\\u0644\\u0646\\u0635 \\u0647\\u0646\\u0627\"})})]}),p&&(0,s.jsx)(\"div\",{className:\"scrim\",onClick:zt}),p?.k===\"info\"&&(0,s.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":\"\\u0645\\u0639\\u0644\\u0648\\u0645\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:[(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"h2\",{className:\"grow\",children:\"\\u0645\\u0639\\u0644\\u0648\\u0645\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,s.jsxs)(\"button\",{className:\"lnk\",onClick:()=>{n(\"\\u062A\\u0645 \\u0627\\u0633\\u062A\\u0644\\u0627\\u0645 \\u0627\\u0644\\u0628\\u0644\\u0627\\u063A.\")},children:[pt(st.bell),\" \\u0625\\u0628\\u0644\\u0627\\u063A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"]})]}),(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"span\",{className:\"rimg big\",children:Qt(u.ownerId)?.av?(0,s.jsx)(\"img\",{src:At(Qt(u.ownerId)),alt:\"\"}):u.name[0]}),(0,s.jsxs)(\"div\",{className:\"grow\",children:[(0,s.jsx)(\"b\",{children:u.name}),(0,s.jsxs)(\"div\",{className:\"muted\",children:[\"ID: \",u.id,\" \\xB7 \\u0645\\u0633\\u062A\\u0648\\u0649 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \",u.level]})]}),(0,s.jsx)(\"button\",{className:\"btn soft\",onClick:()=>{try{navigator.clipboard.writeText(u.id)}catch{}n(\"\\u0646\\u064F\\u0633\\u062E \\u0631\\u0642\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u0644\\u062F\\u0639\\u0648\\u0629 \\u0623\\u0635\\u062F\\u0642\\u0627\\u0626\\u0643.\")},children:\"\\u062F\\u0639\\u0648\\u0629 \\u0644\\u0644\\u063A\\u0631\\u0641\\u0629\"})]}),(0,s.jsx)(\"b\",{children:\"\\u0635\\u0627\\u062D\\u0628 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\\u060C \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641\\u0648\\u0646\"}),(0,s.jsx)(\"div\",{className:\"row stafr\",children:[u.ownerId,...u.mods].map(x=>{let O=Qt(x);return(0,s.jsxs)(\"button\",{className:\"staff\",onClick:()=>O&&v({k:\"member\",uid:x}),children:[(0,s.jsx)(Rt,{name:O?.name,rk:O?.rk??-1,size:46,src:At(O)}),(0,s.jsx)(\"small\",{children:O?O.name:\"\\u2014\"}),(0,s.jsx)(\"i\",{className:x===u.ownerId?\"own\":\"mod\",children:x===u.ownerId?\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643\":\"\\u0645\\u0634\\u0631\\u0641\"})]},x)})}),(0,s.jsx)(\"b\",{children:\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),ca?(0,s.jsx)(Wm,{value:u.notice,onSave:x=>E({t:\"set-notice\",text:x})}):(0,s.jsx)(\"p\",{className:\"muted\",children:u.notice||\"\\u0644\\u0627 \\u064A\\u0648\\u062C\\u062F \\u0625\\u0639\\u0644\\u0627\\u0646.\"}),ca&&(0,s.jsxs)(\"button\",{className:\"srow\",onClick:()=>v({k:\"rset\"}),children:[(0,s.jsx)(\"span\",{className:\"grow\",children:(0,s.jsx)(\"b\",{children:\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"})}),(0,s.jsx)(\"span\",{children:\"\\u203A\"})]})]}),p?.k===\"rset\"&&(0,s.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:[(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"button\",{className:\"rbtn\",style:{background:\"#efe6fa\",color:\"#4b2a73\"},onClick:()=>v({k:\"info\"}),children:\"\\u203A\"}),(0,s.jsx)(\"h2\",{className:\"grow\",style:{textAlign:\"center\"},children:\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,s.jsx)(\"span\",{style:{width:44}})]}),Ut===\"owner\"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(\"b\",{children:\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,s.jsx)(H1,{value:u.name,onSave:x=>E({t:\"rename-room\",name:x})})]}),(0,s.jsx)(\"b\",{children:\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u0648\\u0642\\u0648\\u0627\\u0646\\u064A\\u0646\\u0647\\u0627\"}),(0,s.jsx)(Wm,{value:u.notice,onSave:x=>E({t:\"set-notice\",text:x})}),(0,s.jsx)(\"b\",{children:\"\\u062E\\u0644\\u0641\\u064A\\u0629 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,s.jsx)(\"div\",{className:\"bgs\",children:qu.map((x,O)=>(0,s.jsx)(\"button\",{className:`bgp ${u.bg===O?\"on\":\"\"}`,style:{background:x},\"aria-label\":`\\u062E\\u0644\\u0641\\u064A\\u0629 ${O+1}`,onClick:()=>E({t:\"set-bg\",bg:O})},O))}),(0,s.jsxs)(\"button\",{className:\"srow\",onClick:()=>v({k:\"seats\"}),children:[(0,s.jsx)(\"span\",{className:\"grow\",children:\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F (\\u0642\\u0641\\u0644 \\xB7 \\u0625\\u0646\\u0632\\u0627\\u0644)\"}),(0,s.jsx)(\"span\",{children:\"\\u203A\"})]}),Ut===\"owner\"&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(\"b\",{children:[\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0645\\u062D\\u0638\\u0648\\u0631\\u064A\\u0646 (\",u.banned.length,\")\"]}),u.banned.length===0?(0,s.jsx)(\"p\",{className:\"muted\",children:\"\\u0644\\u0627 \\u0623\\u062D\\u062F \\u0645\\u062D\\u0638\\u0648\\u0631.\"}):u.banned.map(x=>(0,s.jsxs)(\"div\",{className:\"srow\",children:[(0,s.jsx)(\"span\",{className:\"grow\",children:x.name}),(0,s.jsx)(\"button\",{className:\"btn soft\",onClick:()=>E({t:\"unban\",target:x.id}),children:\"\\u0625\\u0644\\u063A\\u0627\\u0621 \\u0627\\u0644\\u062D\\u0638\\u0631\"})]},x.id))]}),Ut===\"owner\"&&(0,s.jsx)(R1,{state:u,lv:Im?.lv||1,send:E})]}),p?.k===\"seats\"&&(0,s.jsxs)(\"div\",{className:\"sheet dark\",role:\"dialog\",\"aria-label\":\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F\",children:[(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"button\",{className:\"rbtn\",onClick:zt,children:\"\\u2715\"}),(0,s.jsx)(\"h2\",{className:\"grow\",style:{textAlign:\"center\"},children:\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\"}),(0,s.jsx)(\"span\",{style:{width:44}})]}),(0,s.jsx)(\"div\",{className:\"sgrid\",children:[1,2,3,4,5,6,7,8].map(x=>{let O=le(x),Q=O&&Qt(O),$=u.locked.includes(x);return(0,s.jsxs)(\"div\",{className:\"sc\",children:[Q?(0,s.jsx)(Rt,{name:Q.name,rk:Q.rk,src:At(Q),size:44}):(0,s.jsx)(\"span\",{className:\"avatar empty seatbtn\",style:{width:46,height:46},children:pt($?st.lock:st.plus)}),(0,s.jsx)(\"small\",{children:Q?Q.name:`NO.${x}`}),(0,s.jsxs)(\"div\",{className:\"row\",style:{gap:6,justifyContent:\"center\"},children:[(0,s.jsx)(\"button\",{className:\"mini\",disabled:!Q||O===u.ownerId,\"aria-label\":\"\\u0625\\u0646\\u0632\\u0627\\u0644 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643\",onClick:()=>E({t:\"stage-remove\",target:O}),children:pt(st.micoff)}),(0,s.jsx)(\"button\",{className:`mini ${$?\"on\":\"\"}`,\"aria-label\":$?\"\\u0641\\u062A\\u062D \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\":\"\\u0642\\u0641\\u0644 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\",onClick:()=>E({t:$?\"seat-unlock\":\"seat-lock\",seat:x}),children:pt(st.lock)})]})]},x)})})]}),p?.k===\"games\"&&(0,s.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":\"\\u062A\\u0628\\u062F\\u064A\\u0644 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",children:[(0,s.jsx)(\"div\",{className:\"grab\"}),(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"h2\",{className:\"grow\",children:\"\\u062A\\u0628\\u062F\\u064A\\u0644 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"}),(0,s.jsx)(\"button\",{className:\"rbtn\",onClick:zt,children:\"\\u2715\"})]}),!ca&&(0,s.jsx)(\"p\",{className:\"muted\",children:\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0623\\u0648 \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641 \\u0641\\u0642\\u0637 \\u064A\\u063A\\u064A\\u0651\\u0631 \\u0646\\u0648\\u0639 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\"}),(0,s.jsxs)(\"div\",{className:\"grid2\",children:[(0,s.jsxs)(\"button\",{className:\"tile\",disabled:!ca||!!u.game,onClick:()=>{E({t:\"lobby-close\"}),zt()},children:[(0,s.jsx)(\"b\",{children:\"\\u063A\\u0631\\u0641\\u0629 \\u062F\\u0631\\u062F\\u0634\\u0629\"}),(0,s.jsx)(\"span\",{className:\"muted\",children:\"\\u0635\\u0648\\u062A \\u0648\\u062F\\u0631\\u062F\\u0634\\u0629\"})]}),(0,s.jsxs)(\"button\",{className:\"tile\",disabled:!ca||!!u.game,onClick:()=>{E({t:\"lobby-open\",size:4}),zt()},children:[(0,s.jsx)(\"b\",{children:\"\\u{1F3B2} \\u0644\\u0648\\u062F\\u0648\"}),(0,s.jsx)(\"span\",{className:\"muted\",children:\"\\u0644\\u0627\\u0639\\u0628\\u0627\\u0646 \\u0623\\u0648 \\u0623\\u0631\\u0628\\u0639\\u0629\"})]}),[\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u0628\\u0644\\u0648\\u062A\",\"\\u0643\\u064A\\u0631\\u0645\",\"\\u062F\\u0648\\u0645\\u064A\\u0646\\u0648\",\"\\u0645\\u0627\\u0641\\u064A\\u0627\"].map(x=>(0,s.jsxs)(\"button\",{className:\"tile\",disabled:!0,style:{opacity:.5},children:[(0,s.jsx)(\"b\",{children:x}),(0,s.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},x))]}),u.game&&(0,s.jsx)(\"p\",{className:\"muted\",children:\"\\u0623\\u0646\\u0647\\u0650 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629 \\u0627\\u0644\\u062C\\u0627\\u0631\\u064A\\u0629 \\u0623\\u0648\\u0644\\u064B\\u0627.\"})]}),p?.k===\"seat\"&&(0,s.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":`\\u0645\\u0642\\u0639\\u062F ${p.n}`,children:[(0,s.jsx)(\"div\",{className:\"grab\"}),(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsxs)(\"h2\",{className:\"grow\",children:[\"\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \",p.n]}),(0,s.jsx)(\"button\",{className:\"rbtn\",onClick:zt,children:\"\\u2715\"})]}),!p.locked&&!ni&&(0,s.jsx)(\"button\",{className:\"btn primary\",onClick:()=>{zt(),Ol(p.n)},children:\"\\u0627\\u0635\\u0639\\u062F \\u0625\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\"}),(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:p.locked?\"seat-unlock\":\"seat-lock\",seat:p.n}),zt()},children:p.locked?\"\\u{1F513} \\u0627\\u0641\\u062A\\u062D \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\":\"\\u{1F512} \\u0627\\u0642\\u0641\\u0644 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F\"})]}),G&&(0,s.jsxs)(\"div\",{className:\"sheet\",role:\"dialog\",\"aria-label\":G.name,children:[(0,s.jsx)(\"div\",{className:\"grab\"}),(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"h2\",{className:\"grow\",children:G.name}),(0,s.jsx)(\"button\",{className:\"rbtn\",onClick:zt,children:\"\\u2715\"})]}),(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(Rt,{name:G.name,rk:G.rk,src:At(G),size:64}),(0,s.jsxs)(\"div\",{className:\"grow\",children:[(0,s.jsx)(Pl,{n:G.lv}),\" \",(0,s.jsx)(\"span\",{className:\"pill\",children:ei(G.rk)}),(0,s.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641: \",G.pid]})]})]}),G.id!==a.id&&(0,s.jsx)(\"button\",{className:\"btn primary\",onClick:()=>v({k:\"gift\",to:G.id}),children:\"\\u{1F381} \\u0623\\u0631\\u0633\\u0644 \\u0647\\u062F\\u064A\\u0629\"}),ca&&G.id!==a.id&&!u.stage.includes(G.id)&&(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:\"mic-invite\",target:G.id}),zt(),n(\"\\u0623\\u064F\\u0631\\u0633\\u0644\\u062A \\u0627\\u0644\\u062F\\u0639\\u0648\\u0629.\")},children:\"\\u{1F399}\\uFE0F \\u062F\\u0639\\u0648\\u0629 \\u0644\\u0644\\u0645\\u0627\\u064A\\u0643\"}),ca&&u.stage.includes(G.id)&&G.id!==a.id&&u.pos[G.id]>0&&(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:\"seat-lock\",seat:u.pos[G.id]}),zt()},children:\"\\u{1F512} \\u0623\\u0646\\u0632\\u0644\\u0647 \\u0648\\u0627\\u0642\\u0641\\u0644 \\u0645\\u0642\\u0639\\u062F\\u0647\"}),ca&&u.stage.includes(G.id)&&G.id!==a.id&&(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:\"stage-remove\",target:G.id}),zt()},children:\"\\u0623\\u0646\\u0632\\u0644\\u0647 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\"}),G.id===a.id&&ni&&(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>{Ol(),zt()},children:\"\\u0627\\u0646\\u0632\\u0644 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\"}),ca&&G.id!==a.id&&G.id!==u.ownerId&&(0,s.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{E({t:\"kick\",target:G.id,minutes:10}),zt()},children:\"\\u0637\\u0631\\u062F 10 \\u062F\\u0642\\u0627\\u0626\\u0642\"}),Ut===\"owner\"&&G.id!==a.id&&(0,s.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{confirm(\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645 \\u0644\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0634\\u062E\\u0635\\u061F\")&&(E({t:\"kick\",target:G.id,minutes:\"perm\"}),zt())},children:\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645\"}),Ut===\"owner\"&&G.id!==a.id&&(u.mods.includes(G.id)?(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:\"mod-remove\",target:G.id}),zt()},children:\"\\u0625\\u0632\\u0627\\u0644\\u0629 \\u0627\\u0644\\u0625\\u0634\\u0631\\u0627\\u0641\"}):(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>{E({t:\"mod-add\",target:G.id}),zt()},children:\"\\u0627\\u062C\\u0639\\u0644\\u0647 \\u0645\\u0634\\u0631\\u0641\\u064B\\u0627\"}))]}),p?.k===\"gift\"&&(0,s.jsx)(B1,{state:u,user:a,pearls:z,to:p.to,close:zt,send:E,charge:()=>v({k:\"charge\"})}),p?.k===\"charge\"&&(0,s.jsx)(q1,{user:a,close:()=>{v({k:\"gift\",to:\"all\"}),rt()}}),y&&(0,s.jsx)(\"div\",{className:\"modal\",role:\"dialog\",children:(0,s.jsxs)(\"div\",{className:\"card\",style:{display:\"grid\",gap:10,background:\"var(--color-surface)\"},children:[(0,s.jsxs)(\"b\",{children:[\"\\u062A\\u0645\\u062A \\u062F\\u0639\\u0648\\u062A\\u0643 \\u0644\\u0644\\u0635\\u0639\\u0648\\u062F \\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643 (\",y,\")\\u060C \\u0647\\u0644 \\u0623\\u0646\\u062A \\u0645\\u0648\\u0627\\u0641\\u0642\\u061F\"]}),(0,s.jsx)(\"button\",{className:\"btn primary\",onClick:()=>{T(null),Ol()},children:\"\\u062A\\u0623\\u0643\\u064A\\u062F\"}),(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>T(null),children:\"\\u0631\\u0641\\u0636\"})]})}),i&&(0,s.jsx)(\"div\",{className:\"toast\",role:\"alert\",children:i})]})}function H1({value:t,onSave:a}){let[l,e]=(0,V.useState)(t||\"\");return(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",value:l,maxLength:40,onChange:n=>e(n.target.value)}),(0,s.jsx)(\"button\",{className:\"btn primary\",disabled:!l.trim()||l===t,onClick:()=>a(l),children:\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0627\\u0633\\u0645\"})]})}function Wm({value:t,onSave:a}){let[l,e]=(0,V.useState)(t||\"\");return(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"input\",{\"aria-label\":\"\\u0625\\u0639\\u0644\\u0627\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",value:l,maxLength:200,onChange:n=>e(n.target.value)}),(0,s.jsx)(\"button\",{className:\"btn primary\",onClick:()=>a(l),children:\"\\u062D\\u0641\\u0638\"})]})}function R1({state:t,lv:a,send:l}){let[e,n]=(0,V.useState)(\"\");return a<10?(0,s.jsxs)(\"p\",{className:\"muted\",children:[\"\\xAB\\u0627\\u0644\\u062D\\u0641\\u0644\\u0627\\u062A\\xBB: \\u0625\\u0642\\u0627\\u0645\\u0629 \\u062D\\u0641\\u0644\\u0629 \\u062F\\u0627\\u062E\\u0644 \\u063A\\u0631\\u0641\\u062A\\u0643 \\u062A\\u062A\\u0637\\u0644\\u0628 \\u0645\\u0633\\u062A\\u0648\\u0649 10 \\u0641\\u0645\\u0627 \\u0641\\u0648\\u0642 (\\u0645\\u0633\\u062A\\u0648\\u0627\\u0643 \",a,\").\"]}):t.party?(0,s.jsxs)(\"div\",{className:\"card\",children:[(0,s.jsxs)(\"b\",{children:[\"\\u062D\\u0641\\u0644\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629: \",t.party.title]}),(0,s.jsx)(\"button\",{className:\"btn danger\",style:{marginTop:8},onClick:()=>l({t:\"party-end\"}),children:\"\\u0625\\u0646\\u0647\\u0627\\u0621 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\"})]}):(0,s.jsxs)(\"div\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,s.jsx)(\"b\",{children:\"\\u0625\\u0642\\u0627\\u0645\\u0629 \\u062D\\u0641\\u0644\\u0629\"}),(0,s.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\",placeholder:\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0629\",maxLength:40,value:e,onChange:i=>n(i.target.value)}),(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"button\",{className:\"btn primary grow\",onClick:()=>l({t:\"party-start\",title:e,minutes:0}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0622\\u0646\"}),(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>l({t:\"party-start\",title:e,minutes:30}),children:\"\\u0628\\u0639\\u062F 30 \\u062F\"}),(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>l({t:\"party-start\",title:e,minutes:60}),children:\"\\u0628\\u0639\\u062F \\u0633\\u0627\\u0639\\u0629\"})]}),t.plan&&(0,s.jsxs)(\"span\",{className:\"muted\",children:[\"\\u0645\\u062C\\u062F\\u0648\\u0644\\u0629: \",t.plan.title]})]})}function B1({state:t,user:a,pearls:l,to:e,close:n,send:i,charge:u}){let[c,o]=(0,V.useState)(0),[r,p]=(0,V.useState)(\"rose\"),[v,m]=(0,V.useState)(1),[g,z]=(0,V.useState)(e),N=$e.filter(T=>!c||T.tier===c),w=t.stage.filter(T=>T!==a.id),b=t.members.filter(T=>T.id!==a.id).map(T=>T.id),d=w.length?w:b.length?b:[a.id],h=T=>t.members.find(k=>k.id===T)?.name||\"\\u061F\",y=$e.find(T=>T.id===r);return(0,s.jsxs)(\"div\",{className:\"sheet dark\",role:\"dialog\",\"aria-label\":\"\\u0625\\u0631\\u0633\\u0627\\u0644 \\u0647\\u062F\\u064A\\u0629\",children:[(0,s.jsx)(\"div\",{className:\"grab\"}),(0,s.jsxs)(\"div\",{className:\"row\",style:{overflowX:\"auto\"},children:[(0,s.jsx)(\"span\",{className:\"muted\",children:\"\\u0625\\u0644\\u0649\"}),(0,s.jsx)(\"button\",{className:`rcp ${g===\"all\"?\"on\":\"\"}`,onClick:()=>z(\"all\"),children:\"\\u0627\\u0644\\u0643\\u0644\"}),d.map(T=>(0,s.jsxs)(\"button\",{className:`rcp ${g===T?\"on\":\"\"}`,onClick:()=>z(T),children:[(0,s.jsx)(Rt,{name:h(T),size:36,rk:t.members.find(k=>k.id===T)?.rk,src:At(t.members.find(k=>k.id===T))}),(0,s.jsx)(\"small\",{children:h(T)})]},T))]}),(0,s.jsx)(\"div\",{className:\"seg4\",style:{gridTemplateColumns:\"repeat(4,1fr)\"},children:[\"\\u0634\\u0627\\u0626\\u0639\",\"\\u0628\\u0633\\u064A\\u0637\\u0629\",\"\\u0645\\u062A\\u0648\\u0633\\u0637\\u0629\",\"\\u0643\\u0628\\u064A\\u0631\\u0629\"].map((T,k)=>(0,s.jsx)(\"button\",{className:c===k?\"on\":\"\",onClick:()=>o(k),children:T},T))}),(0,s.jsx)(\"div\",{className:\"ggrid\",children:N.map(T=>(0,s.jsxs)(\"button\",{className:`gi ${r===T.id?\"on\":\"\"}`,onClick:()=>p(T.id),children:[(0,s.jsx)(\"span\",{style:{fontSize:34},children:T.e}),(0,s.jsx)(\"b\",{children:T.n}),(0,s.jsxs)(\"span\",{className:\"muted\",children:[T.p,\" \",(0,s.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"})]}),T.tier===3&&(0,s.jsx)(\"i\",{className:\"tag\",children:\"\\u0643\\u0628\\u064A\\u0631\\u0629\"})]},T.id))}),(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsxs)(\"button\",{className:\"btn primary\",disabled:!g||g!==\"all\"&&!d.includes(g)||!d.length,onClick:()=>i({t:\"gift\",gift:r,to:g,qty:v}),children:[\"\\u0625\\u0631\\u0633\\u0627\\u0644 \",y.e]}),(0,s.jsx)(\"select\",{\"aria-label\":\"\\u0627\\u0644\\u0643\\u0645\\u064A\\u0629\",value:v,onChange:T=>m(Number(T.target.value)),className:\"qty\",children:[1,5,10,20,50].map(T=>(0,s.jsx)(\"option\",{value:T,children:T},T))}),(0,s.jsx)(\"span\",{className:\"grow\"}),(0,s.jsxs)(\"button\",{className:\"btn\",onClick:u,children:[\"\\u0634\\u062D\\u0646 \\u2039 \",l,\" \",(0,s.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"})]})]}),d.length===1&&d[0]===a.id&&(0,s.jsx)(\"p\",{className:\"muted\",children:\"\\u0623\\u0646\\u062A \\u0648\\u062D\\u062F\\u0643 \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\\u060C \\u0627\\u0644\\u0647\\u062F\\u064A\\u0629 \\u062A\\u064F\\u0631\\u0633\\u0644 \\u0644\\u0646\\u0641\\u0633\\u0643 \\u0644\\u0644\\u062A\\u062C\\u0631\\u0628\\u0629.\"}),(0,s.jsx)(\"button\",{className:\"btn\",onClick:n,children:\"\\u0625\\u063A\\u0644\\u0627\\u0642\"})]})}function q1({user:t,close:a}){let[l,e]=(0,V.useState)(\"\"),n=async i=>{try{await yt(\"/api/wallet/charge\",t,{amount:i}),e(`\\u062A\\u0645 \\u0634\\u062D\\u0646 ${i.toLocaleString(\"en\")} (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A)`)}catch{e(\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u0634\\u062D\\u0646.\")}};return(0,s.jsxs)(\"div\",{className:\"sheet dark\",role:\"dialog\",\"aria-label\":\"\\u0634\\u062D\\u0646\",children:[(0,s.jsx)(\"div\",{className:\"grab\"}),(0,s.jsx)(\"h2\",{children:\"\\u0634\\u062D\\u0646 \\u0627\\u0644\\u0644\\u0622\\u0644\\u0626 (\\u062A\\u062C\\u0631\\u064A\\u0628\\u064A: \\u0628\\u0644\\u0627 \\u0645\\u0627\\u0644 \\u062D\\u0642\\u064A\\u0642\\u064A)\"}),(0,s.jsx)(\"div\",{className:\"grid3\",children:Bu.map(i=>(0,s.jsxs)(\"button\",{className:\"tile\",onClick:()=>n(i),children:[(0,s.jsx)(\"span\",{children:(0,s.jsx)(\"i\",{className:\"pearl\",\"aria-hidden\":\"true\"})}),(0,s.jsx)(\"b\",{children:i.toLocaleString(\"en\")})]},i))}),l&&(0,s.jsx)(\"p\",{role:\"status\",children:l}),(0,s.jsx)(\"button\",{className:\"btn\",onClick:a,children:\"\\u0631\\u062C\\u0648\\u0639\"})]})}function Y1({lobby:t,user:a,canMod:l,nameOf:e,send:n}){let i=t.size===2?[0,2]:[0,1,2,3],u=t.seats.findIndex(c=>c===a.id);return(0,s.jsxs)(\"section\",{className:\"gpanel\",\"aria-label\":\"\\u062A\\u062C\\u0647\\u064A\\u0632 \\u0644\\u0648\\u062F\\u0648\",children:[(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"h2\",{className:\"grow\",children:\"\\u0644\\u0648\\u062F\\u0648\"}),l&&(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"lobby-open\",size:t.size===2?4:2}),children:t.size===2?\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 4 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\":\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\"}),(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"lobby-close\"}),children:\"\\u0625\\u0644\\u063A\\u0627\\u0621\"})]})]}),(0,s.jsx)(\"div\",{className:\"stage\",children:i.map(c=>{let o=t.seats[c];return(0,s.jsxs)(\"button\",{className:\"seat\",disabled:!!o&&o!==a.id,onClick:()=>o===a.id?n({t:\"stand\"}):!o&&n({t:\"sit\",seat:c}),children:[(0,s.jsx)(\"span\",{className:`avatar ${o?\"\":\"empty\"}`,style:{borderColor:ae[c]},children:o?e(o)[0]:\"+\"}),(0,s.jsx)(\"span\",{children:Yu[c]}),(0,s.jsx)(\"span\",{className:\"muted\",children:o?e(o):\"\\u0627\\u062C\\u0644\\u0633\"})]},c)})}),l&&(0,s.jsx)(\"button\",{className:\"startbtn\",disabled:i.some(c=>!t.seats[c]),onClick:()=>n({t:\"start\"}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0644\\u0639\\u0628\"}),!l&&(0,s.jsxs)(\"p\",{className:\"muted\",children:[\"\\u064A\\u0646\\u062A\\u0638\\u0631 \\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0623\\u0648 \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641 \\u0628\\u062F\\u0621 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629\",u>=0?\" \\u2014 \\u0623\\u0646\\u062A \\u062C\\u0627\\u0644\\u0633.\":\".\"]})]})}function j1({state:t,user:a,canMod:l,nameOf:e,send:n}){let{game:i}=t,u=i.engine,c=i.players[u.turn]===a.id;return(0,s.jsxs)(\"section\",{className:\"gpanel\",\"aria-label\":\"\\u0644\\u0639\\u0628\\u0629 \\u0644\\u0648\\u062F\\u0648\",children:[(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"h2\",{className:\"grow\",children:u.winner!==null?`\\u0641\\u0627\\u0632 ${e(i.players[u.winner])}`:`\\u062F\\u0648\\u0631 ${e(i.players[u.turn])} (${Yu[u.turn]})`}),l&&(0,s.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"end-game\"}),children:\"\\u0625\\u0646\\u0647\\u0627\\u0621\"})]}),(0,s.jsx)(Hf,{game:i,me:a.id,onMove:o=>n({t:\"move\",pawn:o})}),(0,s.jsxs)(\"div\",{className:\"row\",children:[(0,s.jsx)(\"div\",{className:\"dice\",\"aria-label\":\"\\u0627\\u0644\\u0646\\u0631\\u062F\",children:u.dice??i.last??\"\\xB7\"}),(0,s.jsx)(\"button\",{className:\"btn primary\",disabled:!c||u.phase!==\"roll\",onClick:()=>n({t:\"roll\"}),children:\"\\u0627\\u0631\\u0645\\u0650 \\u0627\\u0644\\u0646\\u0631\\u062F\"}),(0,s.jsx)(\"span\",{className:\"muted\",children:c&&u.phase===\"move\"?\"\\u0627\\u062E\\u062A\\u0631 \\u0642\\u0637\\u0639\\u0629 \\u0644\\u0644\\u062A\\u062D\\u0631\\u064A\\u0643\":c&&u.phase===\"roll\"?\"\\u062F\\u0648\\u0631\\u0643\":\"\"})]})]})}var Gu=xt(jt(),1);function Bf(){let[t,a]=(0,ju.useState)(ai),[l,e]=(0,ju.useState)(null),[n,i]=(0,ju.useState)(\"\"),u=c=>{i(c),setTimeout(()=>i(\"\"),3500)};return t.name?l?(0,Gu.jsx)(Rf,{id:l,user:t,onExit:()=>e(null),onJump:e,say:u,toast:n}):(0,Gu.jsx)(Xm,{user:t,setUser:a,onOpen:e,say:u,toast:n}):(0,Gu.jsx)(kf,{onDone:a})}var Fm=xt(jt(),1);(0,$m.createRoot)(document.getElementById(\"root\")).render((0,Fm.jsx)(Bf,{}));})();\n/*! Bundled license information:\n\nscheduler/cjs/scheduler.production.js:\n  (**\n   * @license React\n   * scheduler.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react.production.js:\n  (**\n   * @license React\n   * react.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom.production.js:\n  (**\n   * @license React\n   * react-dom.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom-client.production.js:\n  (**\n   * @license React\n   * react-dom-client.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react-jsx-runtime.production.js:\n  (**\n   * @license React\n   * react-jsx-runtime.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n*/\n", "/app.css": ":root{--color-bg: #0b0a1f;--color-bg-glow: #2a1b6b;--color-surface: #17153a;--color-surface-raised: #221f52;--color-border: #38347f;--color-border-input: #8f8bdc;--color-text: #f6f5ff;--color-text-muted: #b9b6e6;--color-accent: #12a89a;--color-accent-2: #5fd9c4;--color-on-accent: #ffffff;--color-danger: #ff8fa3;--color-on-danger: #2d0712;--color-success: #5ee6a8;--color-warning: #ffc145;--color-board: #120f33;--color-board-lane: #27235f;--color-player-red: #ff5d73;--color-player-green: #36e0a0;--color-player-yellow: #ffd23f;--color-player-blue: #5b8cff;--gradient-app: radial-gradient(120% 60% at 50% -10%, var(--color-bg-glow) 0%, var(--color-bg) 70%);--gradient-accent: linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%);--gradient-hero: linear-gradient(135deg, #3b2bb0 0%, #7a2fd0 55%, #d1479b 100%);--font-sans: \"IBM Plex Sans Arabic\", \"Tajawal\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif;--font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;--text-xs-size: 12px;--text-xs-line: 18px;--text-xs-weight: 500;--text-sm-size: 14px;--text-sm-line: 22px;--text-sm-weight: 400;--text-base-size: 16px;--text-base-line: 26px;--text-base-weight: 400;--text-lg-size: 20px;--text-lg-line: 30px;--text-lg-weight: 700;--text-xl-size: 28px;--text-xl-line: 38px;--text-xl-weight: 800;--text-display-size: 40px;--text-display-line: 52px;--text-display-weight: 800;--space-0: 0px;--space-1: 4px;--space-2: 8px;--space-3: 12px;--space-4: 16px;--space-5: 24px;--space-6: 32px;--space-7: 48px;--space-8: 64px;--radius-sm: 10px;--radius-md: 16px;--radius-lg: 24px;--radius-xl: 32px;--radius-pill: 999px;--shadow-card: 0 1px 0 rgba(255,255,255,.06) inset, 0 8px 24px rgba(4,3,20,.45);--shadow-pop: 0 20px 48px rgba(4,3,20,.6);--shadow-glow: 0 8px 28px rgba(255,122,89,.35);--motion-fast: .12s;--motion-base: .22s;--motion-ease: cubic-bezier(.2,.8,.2,1);--motion-pawn-step: .18s;--layout-max-width: 480px;--layout-header: 64px;--layout-tab-bar: 72px;--layout-tap-min: 44px;--layout-safe-bottom: env(safe-area-inset-bottom)}html{direction:rtl}body{background:var(--color-bg) var(--gradient-app) no-repeat;color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-base-size);line-height:var(--text-base-line)}:focus-visible{outline:2px solid var(--color-accent);outline-offset:2px}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:var(--gradient-app);color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-sm-size);line-height:var(--text-sm-line)}button,input{font:inherit;color:inherit}.app{max-width:480px;margin:0 auto;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-4);min-height:100vh}h1,h2,h3{margin:0}h1{font-size:var(--text-xl-size);line-height:var(--text-xl-line);font-weight:800}h2{font-size:var(--text-lg-size);font-weight:700}.card{background:#221f529e;border:1px solid rgba(143,139,220,.22);border-radius:var(--radius-lg);padding:var(--space-4);box-shadow:var(--shadow-card)}.btn{min-height:44px;padding:0 var(--space-4);border-radius:var(--radius-pill);border:1px solid rgba(255,255,255,.14);background:#ffffff1a;cursor:pointer;font-weight:600}.btn.primary{background:var(--gradient-accent);color:var(--color-on-accent);border:0;font-weight:700}.btn.danger{color:var(--color-danger)}.btn:disabled{opacity:.5;cursor:not-allowed}.btn:focus-visible,input:focus-visible,[role=button]:focus-visible{outline:3px solid var(--color-accent-2);outline-offset:2px}input{min-height:44px;width:100%;padding:0 var(--space-4);border-radius:var(--radius-md);border:1px solid var(--color-border-input);background:var(--color-surface)}.row{display:flex;align-items:center;gap:var(--space-3)}.grow{flex-grow:1;min-width:0}.muted{color:var(--color-text-muted);font-size:var(--text-xs-size)}.pill{font-size:11px;font-weight:700;padding:1px 8px;border-radius:var(--radius-pill);background:#ffc1452e;color:var(--color-warning)}.pill.mod{background:#5b8cff33;color:#8fb0ff}.toast{position:fixed;bottom:16px;inset-inline:16px;max-width:448px;margin:auto;background:var(--color-danger);color:var(--color-on-danger);border-radius:var(--radius-md);padding:12px 16px;font-weight:600}.stage{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--space-3);text-align:center}.seat{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:84px;font-size:12px;background:none;border:0;cursor:pointer}.avatar{width:52px;height:52px;border-radius:50%;background:var(--color-surface-raised);border:2px solid var(--color-border);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px}.avatar.speaking{border-color:var(--color-success);box-shadow:0 0 0 3px #5ee6a84d}.avatar.empty{border-style:dashed;color:var(--color-text-muted)}.chat{max-height:180px;overflow:auto;display:flex;flex-direction:column;gap:6px}.board{width:100%;height:auto;display:block;border-radius:var(--radius-lg)}.pulse{animation:pulse 1s ease-in-out infinite}@keyframes pulse{50%{r:.62;opacity:.4}}@media(prefers-reduced-motion:reduce){.pulse{animation:none}}.dice{width:64px;height:64px;border-radius:var(--radius-md);background:#fff;color:#111;font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center}.skeleton{height:64px;border-radius:var(--radius-lg);background:linear-gradient(90deg,#ffffff0d,#ffffff1f,#ffffff0d)}.tabbar{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);background:#17153aeb;backdrop-filter:blur(12px);border-top:1px solid rgba(143,139,220,.25);padding:6px 4px calc(6px + env(safe-area-inset-bottom));z-index:5}.tab{background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:52px;color:var(--color-text-muted);font-size:11px;cursor:pointer;border-radius:12px}.tab.on{color:var(--color-warning);font-weight:700}.tab:focus-visible{outline:3px solid var(--color-accent-2)}.btn.big{min-height:52px;font-size:16px}.rail{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}.trend{flex:0 0 150px;text-align:start;display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:20px;background:#221f529e;border:1px solid rgba(143,139,220,.22);cursor:pointer}.trend.first{background:linear-gradient(160deg,#3b2bb0,#7a2fd0)}.trend .pill{align-self:flex-start}.roomicon{width:48px;height:48px;border-radius:16px;background:linear-gradient(160deg,#ff5d73,#ff9a5a);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;flex-shrink:0;color:#fff}.roomcard.top{border-color:#ffc14580}.menuitem{cursor:pointer;min-height:56px;width:100%;text-align:start}.seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#ffffff0f;padding:4px;border-radius:999px}.seg button{min-height:40px;border:0;border-radius:999px;background:none;cursor:pointer;font-weight:600}.seg button.on{background:var(--gradient-accent);color:var(--color-on-accent)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.seg4{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#ffffff0f;padding:4px;border-radius:999px}.seg4 button{min-height:40px;border:0;border-radius:999px;background:none;cursor:pointer;font-weight:600}.seg4 button.on{background:var(--gradient-accent);color:var(--color-on-accent)}.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tile{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px;border-radius:20px;background:#221f529e;border:1px solid rgba(143,139,220,.22);cursor:pointer;text-align:center;min-height:96px;justify-content:center}.tile .roomicon{width:44px;height:44px}.tile.game{min-height:120px}.menuitem.gold{border-color:#ffc14580;background:#ffc14514}.roomscreen{max-width:480px;margin:0 auto;min-height:100vh;display:flex;flex-direction:column;gap:10px;padding:10px 0 84px;position:relative;overflow-x:hidden}.rtop{display:flex;align-items:center;gap:8px;padding:0 12px}.rbtn{min-width:44px;min-height:44px;border-radius:14px;border:0;background:#ffffff24;font-size:20px;cursor:pointer;color:#fff}.rbtn.on{background:#5ee6a84d}.rinfo{display:flex;flex-direction:column;align-items:flex-start;background:#ffffff1f;border:0;border-radius:16px;padding:6px 12px;cursor:pointer;color:#fff;text-align:start}.chips{display:flex;gap:6px;padding:0 12px;flex-wrap:wrap}.chip{background:#0000004d;border-radius:999px;padding:4px 10px;font-size:12px;font-weight:600}.chip.gold{background:#ffc14540;color:var(--color-warning)}.seats{padding:0 8px;display:grid;gap:8px}.hostseat{display:flex;justify-content:center}.seatgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px 4px}.seat2{display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:0;color:#fff;cursor:pointer;min-height:92px;font-size:12px}.sname{display:flex;align-items:center;gap:4px;max-width:84px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.hrt{font-size:11px;background:#0000004d;border-radius:999px;padding:0 8px}.seatbtn{background:#ffffff1f;font-size:22px}.seatbtn.lockd{opacity:.7}.lvb{font-size:10px;font-weight:800;background:#5b8cff;color:#fff;border-radius:999px;padding:0 6px}.rchat{margin:0 12px;display:flex;flex-direction:column;gap:6px;max-height:210px;overflow:auto;flex-grow:1}.msg{background:#00000059;border-radius:14px;padding:6px 10px;width:fit-content;max-width:92%}.msg.sys{background:#ffffff24}.rbar{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;display:flex;align-items:center;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));z-index:6}.rbar input{border-radius:999px;background:#ffffff29;border:0}.gbtn{width:48px;height:48px;border-radius:50%;border:0;font-size:22px;background:linear-gradient(135deg,#7a2fd0,#ff5d73,#ffc145);cursor:pointer}.scrim{position:fixed;inset:0;background:#00000080;z-index:8}.sheet{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;background:#f7f2fb;color:#2a1b3d;border-radius:28px 28px 0 0;padding:12px 16px 20px;display:grid;gap:10px;z-index:9;max-height:82vh;overflow:auto}.sheet.dark{background:#17153a;color:var(--color-text)}.sheet .muted{color:#7a6b8f}.sheet.dark .muted{color:var(--color-text-muted)}.sheet input,.sheet select{background:#fff;color:#2a1b3d;border:1px solid #cdbfe0}.sheet.dark input,.sheet.dark select{background:var(--color-surface);color:var(--color-text)}.sheet .btn{border:1px solid #cdbfe0;background:#fff;color:#2a1b3d}.sheet .btn.primary{background:var(--gradient-accent);color:var(--color-on-accent);border:0}.sheet.dark .btn{background:#ffffff1a;color:#fff;border-color:#ffffff24}.sheet .tile{background:#fff;border-color:#e3d8f0;color:#2a1b3d}.sheet.dark .tile{background:#ffffff0f;color:#fff}.sheet .card{background:#fff;border-color:#e3d8f0;box-shadow:none}.grab{width:40px;height:4px;border-radius:99px;background:#bba9d1;justify-self:center}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.bgs{display:flex;gap:8px}.bgp{width:44px;height:44px;border-radius:12px;border:2px solid transparent;cursor:pointer}.bgp.on{border-color:#ffc145}.rcp{display:flex;flex-direction:column;align-items:center;gap:2px;background:none;border:1px solid transparent;border-radius:14px;padding:4px 8px;color:inherit;cursor:pointer;flex:0 0 auto;font-size:11px}.rcp.on{border-color:var(--color-warning);background:#ffc14526}.ggrid{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.gi{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 2px;border-radius:14px;border:1px solid transparent;background:#ffffff0d;cursor:pointer;color:inherit;font-size:12px}.gi.on{border-color:var(--color-warning);background:#ffc1451f}.tag{position:absolute;top:2px;inset-inline-start:2px;font-size:9px;background:#7a2fd0;color:#fff;border-radius:6px;padding:0 4px;font-style:normal}.qty{min-height:44px;border-radius:12px;padding:0 8px;width:70px}.modal{position:fixed;inset:0;display:grid;place-items:center;background:#0000008c;z-index:12;padding:24px}.fxline{position:absolute;top:150px;inset-inline:12px;display:grid;gap:4px;pointer-events:none;z-index:7}.fxrow{background:#00000073;border-radius:999px;padding:4px 12px;width:fit-content;animation:slide .4s ease-out}@keyframes slide{0%{transform:translate(40px);opacity:0}}.fxsm{position:absolute;bottom:90px;inset-inline-start:50%;font-size:40px;pointer-events:none;z-index:7;animation:floatup 2.2s ease-out forwards}@keyframes floatup{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}to{transform:translateY(-320px) scale(1.2);opacity:0}}.fxbig{position:fixed;inset:0;display:grid;place-items:center;pointer-events:none;z-index:7;text-align:center}.fxbig span{font-size:120px;animation:pop 4s ease-out forwards;filter:drop-shadow(0 0 30px rgba(255,193,69,.8))}.fxbig.t3{background:radial-gradient(circle,rgba(255,193,69,.25),transparent 70%);animation:shake 7s ease-out forwards}.fxbig.t3 span{font-size:260px;animation:rise 7s ease-out forwards}.fxbig small{position:absolute;bottom:30%;font-size:28px;font-weight:800;color:#ffd23f;text-shadow:0 2px 12px #000}@keyframes pop{0%{transform:scale(.2);opacity:0}20%{transform:scale(1.2);opacity:1}80%{opacity:1}to{transform:scale(1);opacity:0}}@keyframes rise{0%{transform:translateY(60vh) scale(.3);opacity:0}25%{transform:translateY(0) scale(1.1);opacity:1}85%{opacity:1}to{transform:translateY(-10vh) scale(1.3);opacity:0}}@keyframes shake{0%,30%{transform:translate(0)}35%{transform:translate(-6px)}40%{transform:translate(6px)}45%{transform:translate(-4px)}50%,to{transform:none}}.bigbar{position:fixed;top:0;inset-inline:0;max-width:480px;margin:0 auto;z-index:20;border:0;background:linear-gradient(90deg,#7a2fd0,#ff5d73,#ffc145);color:#fff;font-weight:700;padding:8px 12px;cursor:pointer;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;animation:slide .4s}@media(prefers-reduced-motion:reduce){.fxsm,.fxbig span,.fxbig.t3,.spk{animation:none}}.bar{height:10px;border-radius:99px;background:#ffffff1f;overflow:hidden}.bar>i{display:block;height:100%;background:var(--gradient-accent)}.rankcard{border-radius:20px;padding:16px;border:1px solid rgba(255,255,255,.2);display:grid;gap:8px}.roomscreen{background-size:cover}.rtop{padding:6px 12px 0}.rinfo{background:linear-gradient(135deg,#ffffff38,#ffffff14);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:8px 14px;box-shadow:0 4px 18px #00000040}.rinfo b{font-size:16px}.rbtn{background:#ffffff29;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2);border-radius:50%;width:44px;height:44px;display:grid;place-items:center;padding:0}.rbtn svg{width:22px;height:22px}.chip{background:#00000059;backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.12)}.seats{gap:14px;padding:6px 10px}.seat2{gap:4px}.seat2 .avatar,.seat2 .seatbtn{box-shadow:0 6px 18px #00000059}.seatbtn{position:relative;background:radial-gradient(circle at 35% 30%,#ffffff59,#ffffff14 70%);border:1.5px solid rgba(255,255,255,.35)!important;border-style:solid!important;color:#fff;font-size:26px;font-weight:300;backdrop-filter:blur(6px)}.seatbtn.lockd{background:radial-gradient(circle at 35% 30%,#ffffff2e,#00000040 70%)}.sname{font-weight:600;text-shadow:0 1px 4px rgba(0,0,0,.6);font-size:12.5px}.hrt{background:#0006;border:1px solid rgba(255,255,255,.1);color:#ffd0e1}.hostseat .avatar{box-shadow:0 0 0 4px #ffc14540,0 10px 28px #0006}.msg{background:#0a082873;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:8px 12px}.msg.sys{background:linear-gradient(135deg,#fff3,#ffffff14)}.rbar{background:linear-gradient(0deg,rgba(8,6,30,.65),transparent)}.rbar input{background:#fff3;backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2);color:#fff}.rbar input::placeholder{color:#ffffffb3}.gbtn{width:52px;height:52px;box-shadow:0 4px 18px #ff5d738c;display:grid;place-items:center;padding:0}.gbtn svg{width:26px;height:26px}.avatar{background:linear-gradient(145deg,#4b3fb5,#2a2370);color:#fff;border:2px solid rgba(255,255,255,.25)}.frame .avatar{border-width:0}.listeners{margin:0 12px;padding:8px 10px;border-radius:18px;background:#0a082866;backdrop-filter:blur(8px);display:grid;gap:4px}.lrow{display:flex;gap:10px;overflow-x:auto}.frame{position:relative;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;flex-shrink:0}.frame .avatar{border:0;background:#6a5aa8;color:#fff}.frsvg{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none;overflow:visible}.frame.sp .avatar{box-shadow:0 0 0 3px #5ee6a8b3}.spk{animation:tw 1.6s ease-in-out infinite}@keyframes tw{50%{opacity:.25}}.lobby{--color-text:#16332f;--color-text-muted:#6b8a85;--color-surface:#fff;--color-border-input:#c7e3de;--color-warning:#b8860b;background:#f1faf8;color:#16332f;min-height:100vh;max-width:480px;margin:0 auto;position:relative}.lhead{background:linear-gradient(160deg,#0c8f86,#12a89a 60%,#37c4b0);color:#fff;padding:14px 16px 46px;border-radius:0 0 28px 28px}.lhead h1{color:#fff;font-size:20px}.lhead .muted{color:#d9c6ef}.lbody{padding:16px 14px 100px;margin-top:0;display:flex;flex-direction:column;gap:14px}.lobby .card{background:#fff;border:0;box-shadow:0 3px 14px #46146e1a;color:#16332f}.lobby .btn{background:#ddf3ef;border:0;color:#0c6e66}.lobby .btn.primary{background:linear-gradient(90deg,#12a89a,#0c8f86);color:#fff}.lobby .btn.danger{color:#c62847}.lobby input{background:#fff;color:#16332f}.lobby .pill{background:#d9f5f0;color:#0c8f86}.lobby .pill.mod{background:#e4ecff;color:#3c5fc7}.lobby .tile{background:#fff;border:0;box-shadow:0 3px 12px #46146e1a;color:#16332f}.lobby .seg4,.lobby .seg{background:#ffffff29}.lobby .seg4 button,.lobby .seg button{color:#e9d9fb}.lobby .seg4 button.on,.lobby .seg button.on{background:#fff;color:#0c8f86}.lobby .bar{background:#d3ece7}.lobby h2{color:#16332f;font-size:16px}.lobby .menuitem.gold{background:#fff6dc}.lobby .skeleton{background:#dcefeb}.ltabs{display:flex;gap:6px;margin-top:10px}.ltabs button{flex:1;min-height:40px;border:0;border-radius:999px;background:#ffffff24;color:#f1defc;font-weight:700;cursor:pointer}.ltabs button.on{background:#fff;color:#0c8f86}.lobby .tabbar{background:linear-gradient(180deg,#12a89a,#fff);border-top:0;border-radius:22px 22px 0 0}.lobby .tab.on{color:#fff;text-shadow:0 0 12px #12a89a}.lobby .tab.on svg{filter:drop-shadow(0 0 6px #12a89a)}.wchip{display:inline-flex;align-items:center;gap:6px;background:#ffffff29;border-radius:999px;padding:5px 12px;font-weight:800;color:#fff;border:0;cursor:pointer}.gcard{position:relative;border:0;border-radius:18px;min-height:120px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer;font-weight:800;overflow:hidden;box-shadow:0 4px 14px #0000002e}.gcard .em{font-size:40px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.3))}.gcard.off{filter:saturate(.45) brightness(.95);cursor:default}.gcard .soon{position:absolute;top:6px;inset-inline-start:6px;background:#00000059;border-radius:999px;font-size:10px;padding:1px 8px}.rrow{display:flex;align-items:center;gap:12px;background:#fff;border-radius:18px;padding:10px 12px;box-shadow:0 3px 12px #46146e1a;width:100%;border:0;text-align:start;cursor:pointer;color:#16332f}.rrow .ico{width:54px;height:54px;border-radius:16px;background:linear-gradient(160deg,#ffb454,#12a89a);color:#fff;font-weight:800;font-size:22px;display:flex;align-items:center;justify-content:center;flex-shrink:0}.rrow.mine{background:linear-gradient(90deg,#fff,#fbeaff);outline:2px solid #9fe0d6}.hero{display:flex;align-items:center;gap:14px}.hero b{color:#fff}.idrow{display:inline-flex;align-items:center;gap:6px;background:#ffffff29;border-radius:999px;padding:2px 10px;font-size:12px;color:#fff;border:0;cursor:pointer}.lvbar{height:8px;border-radius:999px;background:#ffffff40;overflow:hidden}.lvbar i{display:block;height:100%;background:linear-gradient(90deg,#ffd54a,#ff7ad9)}.stat3{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;background:#fff;border-radius:18px;padding:12px;box-shadow:0 3px 14px #46146e1a}.stat3 b{display:block;font-size:20px}.mi{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:0 14px;min-height:56px;width:100%;border:0;cursor:pointer;color:#16332f;text-align:start;box-shadow:0 2px 10px #46146e14}.mi .mic{width:34px;height:34px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;background:#d9f5f0}.wj{background:linear-gradient(170deg,#2a1450,#14082e);color:#fff;border-radius:22px;padding:16px;display:flex;flex-direction:column;gap:12px}.wjtabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px}.wjtabs button{flex:0 0 auto;padding:6px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:none;color:#cdb8ee;font-weight:700;cursor:pointer}.wjtabs button.on{background:var(--rc,#ffd54a);color:#2a1450;border-color:transparent}.pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.pv{position:relative;background:#ffffff14;border-radius:16px;padding:12px 6px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;min-height:104px}.pv .pi{font-size:30px}.pv.lock{opacity:.5}.pv.lock:after{content:\"\\1f512\";position:absolute;top:6px;inset-inline-end:8px;font-size:12px}.pv small{color:#cdb8ee;font-size:10px}.pv .live{font-size:10px;background:#2fd08a;color:#052;border-radius:999px;padding:0 8px;font-weight:700}.pv .soonb{font-size:10px;background:#5b8cff55;border-radius:999px;padding:0 8px}.msg.join{color:#ffe08a;opacity:.95}.msg.join.r0{color:#dfe6f5}.msg.join.r1{color:#ffb37a}.msg.join.r2{color:#6dffc2}.msg.join.r3{color:#8fb0ff}.msg.join.r4{color:#ffd54a;font-weight:800}.msg.join.r5{background:linear-gradient(90deg,#ff7ad9,#ffd54a);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}.nm0{color:#dfe6f5}.nm1{color:#ffb37a}.nm2{color:#6dffc2}.nm3{color:#8fb0ff}.nm4{color:#ffd54a}.nm5{color:#ff9be8}.cb4{border:1px solid #ffd54a;border-radius:12px;padding:2px 8px}.cb5{border:1px solid #ff9be8;border-radius:12px;padding:2px 8px;box-shadow:0 0 8px #ff7ad988}.frpick{display:flex;gap:10px;overflow-x:auto;padding:6px 2px}.frpick button{flex:0 0 auto;border:2px solid transparent;border-radius:16px;background:#e9f7f4;padding:8px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:#16332f}.frpick button.on{border-color:#12a89a}.frpick button:disabled{opacity:.4}.lobby .toast{bottom:84px}.roomscreen{gap:6px;padding-top:8px}.rtop{gap:8px;padding:4px 10px 0}.cbtn{width:36px;height:36px;border-radius:50%;border:0;background:#ffffff29;color:#fff;display:grid;place-items:center;padding:0;cursor:pointer;flex-shrink:0}.cbtn svg{width:19px;height:19px}.cbtn.on{background:#2fd08a}.rinfo{flex-direction:row!important;align-items:center!important;gap:8px;padding:4px 8px 4px 6px!important;border-radius:12px!important;background:#0a082861!important;border:0!important;min-height:44px}.rimg{width:36px;height:36px;border-radius:9px;overflow:hidden;background:linear-gradient(160deg,#ffb454,#12a89a);display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0;color:#fff}.rimg img{width:100%;height:100%;object-fit:cover}.rimg.big{width:64px;height:64px;border-radius:14px;font-size:24px}.rtxt{display:flex;flex-direction:column;align-items:flex-start;min-width:0;flex-grow:1}.rtxt b{font-size:14px;max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rtxt small{font-size:10px;opacity:.75}.rhome{width:22px;height:22px;opacity:.9}.rhome svg{width:22px;height:22px}.chips2{display:flex;align-items:center;gap:14px;padding:0 14px;font-size:12px;font-weight:700;color:#f3eaff;text-shadow:0 1px 3px rgba(0,0,0,.6)}.chips2 span{display:inline-flex;align-items:center;gap:4px}.chips2 svg{width:14px;height:14px}.chips2 .gold{color:#ffd54a}.seats{gap:10px;padding:2px 8px}.seatgrid{gap:10px 2px}.seat2{min-height:78px;font-size:11px;gap:2px}.sname{font-size:11px;max-width:76px}.hrt{font-size:10px;background:none;border:0;color:#ff9bc0;padding:0}.seatbtn{font-size:20px}.seatbtn svg{width:22px;height:22px}.hostseat .avatar{box-shadow:0 0 0 2px #ffffff40}.rchat{gap:4px;max-height:none;flex:1 1 auto;min-height:120px;justify-content:flex-end;font-size:12.5px;margin-bottom:64px}.msg{font-size:12.5px;padding:5px 10px;border-radius:12px;background:#0a082861;border:0;backdrop-filter:blur(4px)}.rbar{gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:linear-gradient(0deg,rgba(8,6,30,.7),transparent)}.gbtn{width:40px;height:40px;box-shadow:0 2px 10px #ff5d7380}.gbtn svg{width:20px;height:20px}.rbar input{min-height:38px;font-size:13px;border-radius:999px}.sheet h2{font-size:16px}.sheet .lnk{background:none;border:0;color:#0c8f86;font-weight:700;display:inline-flex;gap:4px;align-items:center;cursor:pointer}.sheet .lnk svg{width:16px;height:16px}.sheet .btn.soft{background:#d9f5f0;color:#0c8f86;border:0;min-height:38px}.stafr{overflow-x:auto;gap:12px}.staff{background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;color:inherit;flex:0 0 auto;min-width:60px}.staff small{font-size:10px;max-width:60px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.staff i{font-style:normal;font-size:9px;border-radius:999px;padding:0 7px;color:#fff}.staff i.own{background:#12a89a}.staff i.mod{background:#2fa66b}.srow{display:flex;align-items:center;background:#fff;border:1px solid #e3d8f0;border-radius:12px;min-height:46px;padding:0 12px;cursor:pointer;color:inherit}.sgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 6px}.sc{display:flex;flex-direction:column;align-items:center;gap:4px}.sc small{font-size:10px;color:#cfc6ea;max-width:70px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mini{width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:none;color:#fff;display:grid;place-items:center;padding:0;cursor:pointer}.mini svg{width:15px;height:15px}.mini.on{background:#ffd54a;color:#3a2600;border-color:#ffd54a}.mini:disabled{opacity:.3}.seatbtn{background:#ffffff0f!important;border:2px solid rgba(255,255,255,.75)!important;box-shadow:none!important;backdrop-filter:none!important}.seatbtn.lockd{opacity:.85}.seatbtn svg{width:24px;height:24px}.cbtn.off{background:#ff505059}.gpanel{margin:0 10px;border-radius:26px;padding:12px 14px 16px;display:grid;gap:12px;color:#fff;background:linear-gradient(180deg,#143c82d9,#0a235ae0);border:3px solid #3a8bff;box-shadow:0 0 0 2px #3a8bff59 inset,0 10px 30px #0006}.gpanel h2{font-size:16px;color:#fff}.gpanel .btn{background:#ffffff24;color:#fff;border:0;min-height:36px}.gpanel .stage{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.gpanel .seat{background:none;border:0;color:#fff;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;font-size:12px}.gpanel .avatar.empty{background:radial-gradient(circle at 35% 30%,#5b61d6,#2f3490);color:#cfd4ff;font-size:30px;width:62px;height:62px;border:2px solid #7c84ff}.gpanel .muted{color:#b9c8ee}.startbtn{min-height:46px;border:0;border-radius:999px;font-weight:800;font-size:17px;color:#3a2200;background:linear-gradient(180deg,#ffd23f,#f59a00);box-shadow:0 4px 12px #f59a0073;cursor:pointer}.startbtn:disabled{background:linear-gradient(180deg,#c8d6f0,#9fb2d6);color:#eef3ff;box-shadow:none}.vrow{display:flex;justify-content:space-between;align-items:center;padding:0 12px;gap:4px}.vs{background:none;border:0;padding:0;cursor:pointer;color:#fff;flex:1;display:grid;place-items:center}.vs0{width:36px;height:36px;border-radius:50%;border:1.5px solid rgba(255,255,255,.8);display:grid;place-items:center;background:#ffffff0d}.vs0 svg{width:16px;height:16px}.lobby{background:#f1faf8}body:has(.lobby){background:#f1faf8}.lhead.hdr{background:linear-gradient(180deg,#0e9a8e,#2bbfae 70%,#4fd1bf);border-radius:0;padding:18px 16px 26px}.htop{display:flex;align-items:center;justify-content:space-between;gap:6px}.htabs{display:flex;gap:18px;align-items:baseline;flex-shrink:0}.htabs button{background:none;border:0;color:#ffffff73;font-size:19px;font-weight:700;cursor:pointer;padding:4px 0;font-family:inherit}.htabs button.on{color:#fff;font-size:24px;font-weight:800}.hico{display:flex;gap:14px;align-items:center;color:#fff}.hico button{background:none;border:0;color:#fff;cursor:pointer;padding:0;display:grid;place-items:center}.sheetbody{background:#f1faf8;border-radius:28px 28px 0 0;margin-top:-18px;padding:16px 14px 110px;display:flex;flex-direction:column;gap:14px;position:relative;min-height:70vh}.sheetbody h3{margin:6px 2px 0;font-size:18px;color:#16332f}.sheetbody input{background:#fff}.banner{display:flex;align-items:center;gap:10px;border:0;border-radius:18px;min-height:74px;padding:10px 16px;cursor:pointer;text-align:start;font-family:inherit;width:100%}.banner b{display:block;font-size:19px}.banner small{display:block;opacity:.7;margin-top:4px}.pinkb{background:#e7f6f2;color:#0c6e66}.blueb{background:linear-gradient(90deg,#cdeff7,#e2f6fb);color:#0b6f86;box-shadow:0 3px #9fd8e6}.goldb{background:linear-gradient(90deg,#ffe7a3,#fbcf6d);color:#6a3d00;box-shadow:0 3px #e3b04f}.bpill{background:#fff;color:#0c8f86;font-weight:800;border-radius:999px;padding:10px 16px}.trio{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.trio-i{border:0;border-radius:16px;min-height:62px;font-weight:800;font-size:15px;cursor:pointer;font-family:inherit}.tp{background:linear-gradient(135deg,#ffe7a3,#fbd36d);color:#7a4a00;box-shadow:0 3px #e3b04f}.tg{background:linear-gradient(135deg,#ffd9c7,#ffc3a6);color:#8a3b17;box-shadow:0 3px #f0a98a}.to{background:linear-gradient(135deg,#bfeaff,#9ad8f8);color:#145f84;box-shadow:0 3px #7cc4ea}.utabs{display:flex;justify-content:space-around;border-bottom:1px solid #cfe7e2}.utabs button{background:none;border:0;padding:12px 8px;font-size:17px;font-weight:700;color:#7fb0a9;cursor:pointer;font-family:inherit;position:relative}.utabs button.on{color:#16332f}.utabs button.on:after{content:\"\";position:absolute;bottom:-1px;left:25%;right:25%;height:4px;border-radius:4px;background:#12a89a}.brow{position:relative;display:flex;align-items:center;gap:14px;width:100%;background:#fff;border:0;border-radius:16px;padding:12px;text-align:start;cursor:pointer;color:#16332f;font-family:inherit;min-height:112px}.brow.mine{outline:2px solid #9fe0d6}.bt{font-size:17px}.brow .muted{color:#7d9c97}.cnt{display:inline-flex;align-items:center;gap:6px;background:#e2f4f0;color:#0c6e66;border-radius:999px;padding:3px 12px;font-weight:700;width:fit-content}.corner{position:absolute;top:0;inset-inline-start:0;background:#dcefeb;color:#0c6e66;font-size:11px;font-weight:800;padding:3px 12px;border-radius:16px 0 14px}.rimg2{position:relative;width:92px;height:92px;border-radius:14px;overflow:hidden;background:linear-gradient(160deg,#ffb454,#12a89a);display:grid;place-items:center;flex-shrink:0;color:#fff;font-size:34px;font-weight:800}.rimg2 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.rimg2 b{position:relative;z-index:0}.rimg2 img+b{opacity:0}.pgrid3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;background:#fff;border-radius:18px;padding:10px}.pcard{position:relative;background:none;border:0;padding:0;text-align:center;cursor:pointer;color:#16332f;font-family:inherit;display:grid;gap:6px}.rimg2.sq{width:100%;height:auto;aspect-ratio:1/.9;border-radius:10px;font-size:30px}.pcnt{position:absolute;inset-inline-end:6px;top:calc(62% - 14px);color:#fff;font-weight:800;font-size:12px;text-shadow:0 1px 3px #000;display:inline-flex;gap:3px;align-items:center}.pcard b{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lobby .tabbar{background:#fff;border-radius:0;padding-top:6px}.lobby .tab.on{background:linear-gradient(180deg,#506eff00,#506eff59);border-radius:16px 16px 0 0;color:#fff}.lobby .tabbar{background:#fff;box-shadow:0 -4px 18px #12a89a2e;border-radius:22px 22px 0 0}.lobby .tab{color:#7fa8a2}.lobby .tab.on{background:linear-gradient(180deg,#12a89a00,#12a89a29);color:#0c8f86;text-shadow:none}.lobby .tab.on svg{filter:none}.lhead,.lhead.hdr{background:linear-gradient(160deg,#0e9a8e,#33c2b0 60%,#6fdac8)}.lhead.hdr{border-radius:0}.lobby .btn.primary{background:linear-gradient(90deg,#12a89a,#27c4a8)}.pinkb{background:#fff1cf;color:#7a4a00}.bpill{color:#0c8f86}.wchip{background:#ffffff3d}.lvbar i{background:linear-gradient(90deg,#ffd54a,#fff2b0)}.wj{background:linear-gradient(170deg,#0e5f59,#0a3f3b)}.wjtabs button,.pv small{color:#bff0e8}.pearl{display:inline-block;width:.95em;height:.95em;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff 0 18%,#f3e8ff 30%,#c9b6e8 75%,#a791d0);box-shadow:0 1px 3px #00000040;vertical-align:-.1em}.warnbar{width:100%;border:0;border-radius:14px;background:#fff1cf;color:#7a4a00;font-weight:700;padding:12px 14px;text-align:start;cursor:pointer;font-family:inherit;box-shadow:0 2px #f0cf80}.nm6,.nm7{color:#c8a8ff}.nm8,.nm9{color:#ffd54a}\n\n/* ===== login screen ===== */\nmain.app{display:flex;flex-direction:column;justify-content:center;min-height:100vh;max-width:430px;margin:0 auto;padding:24px 18px;gap:6px}\nmain.app>h1{text-align:center;font-size:34px;margin:0;background:linear-gradient(90deg,#5fe3cf,#ffe27a);-webkit-background-clip:text;background-clip:text;color:transparent}\nmain.app>h1::after{content:'العب وتحدَّ مع أصدقائك في غرف صوتية';display:block;font-size:14px;font-weight:500;margin-top:8px;-webkit-text-fill-color:#b9cbd0}\nmain.app>section.card{margin-top:22px;padding:22px 18px;border-radius:26px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(14px);box-shadow:0 18px 50px rgba(0,0,0,.35)}\nmain.app>section.card h2{text-align:center;font-size:18px;margin:0 0 6px}\nmain.app>section.card>button.btn{position:relative;min-height:54px;border:0;border-radius:16px;background:#fff;color:#1b2a2e;font-weight:700;font-size:16px;padding:0 54px;text-align:center}\nmain.app>section.card>button.btn::before{position:absolute;inset-inline-start:14px;top:50%;transform:translateY(-50%);width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:17px;color:#fff}\nmain.app>section.card>button.btn:nth-of-type(1)::before{content:'G';background:conic-gradient(#ea4335 0 25%,#fbbc05 0 50%,#34a853 0 75%,#4285f4 0)}\nmain.app>section.card>button.btn:nth-of-type(2){background:#111;color:#fff}\nmain.app>section.card>button.btn:nth-of-type(2)::before{content:'A';background:#fff;color:#111}\nmain.app>section.card>button.btn:nth-of-type(3)::before{content:'f';background:#1877f2}\nmain.app>section.card>button.btn.primary{background:linear-gradient(90deg,#12a89a,#27c4a8);color:#fff}\nmain.app>section.card>button.btn.primary::before{content:'\\260E';background:rgba(255,255,255,.25)}\nmain.app>section.card>button.btn:disabled{opacity:.55}\nmain.app>section.card::after{content:'بالمتابعة توافق على شروط الاستخدام وسياسة الخصوصية';display:block;text-align:center;font-size:11px;color:#9fb4b8;margin-top:6px}\n"};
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
           create table if not exists family_members(user_id text primary key, family_id integer not null);`);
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
  const rs = db.rankState(id);
  const admin = ADMINS.has(id);
  const xp = xpOf(p.sent, p.charged);
  const lv = Math.max(levelOf(xp), admin ? 10 : 1);
  const fam = db.familyOf(id);
  return { ...p, admin, xp, lv, lvFrom: xpForLevel(lv), lvTo: xpForLevel(lv + 1), rk: rs.rank, rpts: rs.rpts, wcharge: rs.wcharge, wend: rs.wstart + WINDOW, keep: keepOf(rs.rank), rankWarn: rankWarn(rs, Date.now()), shownRk: p.frame == null ? rs.rank : Math.min(p.frame, rs.rank), idMin: minIdLen(p.charged), family: fam ? { id: fam.id, name: fam.name } : null };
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
setInterval(() => {
  try {
    db.sweepRanks();
  } catch {
  }
}, 36e5).unref();
