import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url); globalThis.__ASSETS__ = {"/index.html":"<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<title>قيم بيس</title>\n<link href=\"https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">\n</head>\n<body><div id=\"root\"></div><link rel=\"stylesheet\" href=\"/app.css\"><script src=\"/app.js\"></script></body>\n</html>\n","/app.js":"(()=>{var f1=Object.create;var eo=Object.defineProperty;var o1=Object.getOwnPropertyDescriptor;var s1=Object.getOwnPropertyNames;var d1=Object.getPrototypeOf,m1=Object.prototype.hasOwnProperty;var ct=(l,t)=>()=>{try{return t||l((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};var r1=(l,t,a,e)=>{if(t&&typeof t==\"object\"||typeof t==\"function\")for(let n of s1(t))!m1.call(l,n)&&n!==a&&eo(l,n,{get:()=>t[n],enumerable:!(e=o1(t,n))||e.enumerable});return l};var Ol=(l,t,a)=>(a=l!=null?f1(d1(l)):{},r1(t||!l||!l.__esModule?eo(a,\"default\",{value:l,enumerable:!0}):a,l));var vo=ct($=>{\"use strict\";function mi(l,t){var a=l.length;l.push(t);l:for(;0<a;){var e=a-1>>>1,n=l[e];if(0<Dn(n,t))l[e]=t,l[a]=n,a=e;else break l}}function ft(l){return l.length===0?null:l[0]}function Cn(l){if(l.length===0)return null;var t=l[0],a=l.pop();if(a!==t){l[0]=a;l:for(var e=0,n=l.length,u=n>>>1;e<u;){var i=2*(e+1)-1,c=l[i],f=i+1,o=l[f];if(0>Dn(c,a))f<n&&0>Dn(o,c)?(l[e]=o,l[f]=a,e=f):(l[e]=c,l[i]=a,e=i);else if(f<n&&0>Dn(o,a))l[e]=o,l[f]=a,e=f;else break l}}return t}function Dn(l,t){var a=l.sortIndex-t.sortIndex;return a!==0?a:l.id-t.id}$.unstable_now=void 0;typeof performance==\"object\"&&typeof performance.now==\"function\"?(no=performance,$.unstable_now=function(){return no.now()}):(oi=Date,uo=oi.now(),$.unstable_now=function(){return oi.now()-uo});var no,oi,uo,yt=[],Bt=[],v1=1,Kl=null,zl=3,ri=!1,Oe=!1,Me=!1,vi=!1,fo=typeof setTimeout==\"function\"?setTimeout:null,oo=typeof clearTimeout==\"function\"?clearTimeout:null,io=typeof setImmediate<\"u\"?setImmediate:null;function Un(l){for(var t=ft(Bt);t!==null;){if(t.callback===null)Cn(Bt);else if(t.startTime<=l)Cn(Bt),t.sortIndex=t.expirationTime,mi(yt,t);else break;t=ft(Bt)}}function yi(l){if(Me=!1,Un(l),!Oe)if(ft(yt)!==null)Oe=!0,Ra||(Ra=!0,Ha());else{var t=ft(Bt);t!==null&&hi(yi,t.startTime-l)}}var Ra=!1,xe=-1,so=5,mo=-1;function ro(){return vi?!0:!($.unstable_now()-mo<so)}function si(){if(vi=!1,Ra){var l=$.unstable_now();mo=l;var t=!0;try{l:{Oe=!1,Me&&(Me=!1,oo(xe),xe=-1),ri=!0;var a=zl;try{t:{for(Un(l),Kl=ft(yt);Kl!==null&&!(Kl.expirationTime>l&&ro());){var e=Kl.callback;if(typeof e==\"function\"){Kl.callback=null,zl=Kl.priorityLevel;var n=e(Kl.expirationTime<=l);if(l=$.unstable_now(),typeof n==\"function\"){Kl.callback=n,Un(l),t=!0;break t}Kl===ft(yt)&&Cn(yt),Un(l)}else Cn(yt);Kl=ft(yt)}if(Kl!==null)t=!0;else{var u=ft(Bt);u!==null&&hi(yi,u.startTime-l),t=!1}}break l}finally{Kl=null,zl=a,ri=!1}t=void 0}}finally{t?Ha():Ra=!1}}}var Ha;typeof io==\"function\"?Ha=function(){io(si)}:typeof MessageChannel<\"u\"?(di=new MessageChannel,co=di.port2,di.port1.onmessage=si,Ha=function(){co.postMessage(null)}):Ha=function(){fo(si,0)};var di,co;function hi(l,t){xe=fo(function(){l($.unstable_now())},t)}$.unstable_IdlePriority=5;$.unstable_ImmediatePriority=1;$.unstable_LowPriority=4;$.unstable_NormalPriority=3;$.unstable_Profiling=null;$.unstable_UserBlockingPriority=2;$.unstable_cancelCallback=function(l){l.callback=null};$.unstable_forceFrameRate=function(l){0>l||125<l?console.error(\"forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported\"):so=0<l?Math.floor(1e3/l):5};$.unstable_getCurrentPriorityLevel=function(){return zl};$.unstable_next=function(l){switch(zl){case 1:case 2:case 3:var t=3;break;default:t=zl}var a=zl;zl=t;try{return l()}finally{zl=a}};$.unstable_requestPaint=function(){vi=!0};$.unstable_runWithPriority=function(l,t){switch(l){case 1:case 2:case 3:case 4:case 5:break;default:l=3}var a=zl;zl=l;try{return t()}finally{zl=a}};$.unstable_scheduleCallback=function(l,t,a){var e=$.unstable_now();switch(typeof a==\"object\"&&a!==null?(a=a.delay,a=typeof a==\"number\"&&0<a?e+a:e):a=e,l){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=a+n,l={id:v1++,callback:t,priorityLevel:l,startTime:a,expirationTime:n,sortIndex:-1},a>e?(l.sortIndex=a,mi(Bt,l),ft(yt)===null&&l===ft(Bt)&&(Me?(oo(xe),xe=-1):Me=!0,hi(yi,a-e))):(l.sortIndex=n,mi(yt,l),Oe||ri||(Oe=!0,Ra||(Ra=!0,Ha()))),l};$.unstable_shouldYield=ro;$.unstable_wrapCallback=function(l){var t=zl;return function(){var a=zl;zl=t;try{return l.apply(this,arguments)}finally{zl=a}}}});var ho=ct((Dy,yo)=>{\"use strict\";yo.exports=vo()});var Mo=ct(_=>{\"use strict\";var pi=Symbol.for(\"react.transitional.element\"),y1=Symbol.for(\"react.portal\"),h1=Symbol.for(\"react.fragment\"),g1=Symbol.for(\"react.strict_mode\"),b1=Symbol.for(\"react.profiler\"),p1=Symbol.for(\"react.consumer\"),S1=Symbol.for(\"react.context\"),z1=Symbol.for(\"react.forward_ref\"),E1=Symbol.for(\"react.suspense\"),T1=Symbol.for(\"react.memo\"),zo=Symbol.for(\"react.lazy\"),N1=Symbol.for(\"react.activity\"),go=Symbol.iterator;function A1(l){return l===null||typeof l!=\"object\"?null:(l=go&&l[go]||l[\"@@iterator\"],typeof l==\"function\"?l:null)}var Eo={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},To=Object.assign,No={};function qa(l,t,a){this.props=l,this.context=t,this.refs=No,this.updater=a||Eo}qa.prototype.isReactComponent={};qa.prototype.setState=function(l,t){if(typeof l!=\"object\"&&typeof l!=\"function\"&&l!=null)throw Error(\"takes an object of state variables to update or a function which returns an object of state variables.\");this.updater.enqueueSetState(this,l,t,\"setState\")};qa.prototype.forceUpdate=function(l){this.updater.enqueueForceUpdate(this,l,\"forceUpdate\")};function Ao(){}Ao.prototype=qa.prototype;function Si(l,t,a){this.props=l,this.context=t,this.refs=No,this.updater=a||Eo}var zi=Si.prototype=new Ao;zi.constructor=Si;To(zi,qa.prototype);zi.isPureReactComponent=!0;var bo=Array.isArray;function bi(){}var J={H:null,A:null,T:null,S:null},Oo=Object.prototype.hasOwnProperty;function Ei(l,t,a){var e=a.ref;return{$$typeof:pi,type:l,key:t,ref:e!==void 0?e:null,props:a}}function O1(l,t){return Ei(l.type,t,l.props)}function Ti(l){return typeof l==\"object\"&&l!==null&&l.$$typeof===pi}function M1(l){var t={\"=\":\"=0\",\":\":\"=2\"};return\"$\"+l.replace(/[=:]/g,function(a){return t[a]})}var po=/\\/+/g;function gi(l,t){return typeof l==\"object\"&&l!==null&&l.key!=null?M1(\"\"+l.key):t.toString(36)}function x1(l){switch(l.status){case\"fulfilled\":return l.value;case\"rejected\":throw l.reason;default:switch(typeof l.status==\"string\"?l.then(bi,bi):(l.status=\"pending\",l.then(function(t){l.status===\"pending\"&&(l.status=\"fulfilled\",l.value=t)},function(t){l.status===\"pending\"&&(l.status=\"rejected\",l.reason=t)})),l.status){case\"fulfilled\":return l.value;case\"rejected\":throw l.reason}}throw l}function Ba(l,t,a,e,n){var u=typeof l;(u===\"undefined\"||u===\"boolean\")&&(l=null);var i=!1;if(l===null)i=!0;else switch(u){case\"bigint\":case\"string\":case\"number\":i=!0;break;case\"object\":switch(l.$$typeof){case pi:case y1:i=!0;break;case zo:return i=l._init,Ba(i(l._payload),t,a,e,n)}}if(i)return n=n(l),i=e===\"\"?\".\"+gi(l,0):e,bo(n)?(a=\"\",i!=null&&(a=i.replace(po,\"$&/\")+\"/\"),Ba(n,t,a,\"\",function(o){return o})):n!=null&&(Ti(n)&&(n=O1(n,a+(n.key==null||l&&l.key===n.key?\"\":(\"\"+n.key).replace(po,\"$&/\")+\"/\")+i)),t.push(n)),1;i=0;var c=e===\"\"?\".\":e+\":\";if(bo(l))for(var f=0;f<l.length;f++)e=l[f],u=c+gi(e,f),i+=Ba(e,t,a,u,n);else if(f=A1(l),typeof f==\"function\")for(l=f.call(l),f=0;!(e=l.next()).done;)e=e.value,u=c+gi(e,f++),i+=Ba(e,t,a,u,n);else if(u===\"object\"){if(typeof l.then==\"function\")return Ba(x1(l),t,a,e,n);throw t=String(l),Error(\"Objects are not valid as a React child (found: \"+(t===\"[object Object]\"?\"object with keys {\"+Object.keys(l).join(\", \")+\"}\":t)+\"). If you meant to render a collection of children, use an array instead.\")}return i}function Hn(l,t,a){if(l==null)return l;var e=[],n=0;return Ba(l,e,\"\",\"\",function(u){return t.call(a,u,n++)}),e}function _1(l){if(l._status===-1){var t=l._result;t=t(),t.then(function(a){(l._status===0||l._status===-1)&&(l._status=1,l._result=a)},function(a){(l._status===0||l._status===-1)&&(l._status=2,l._result=a)}),l._status===-1&&(l._status=0,l._result=t)}if(l._status===1)return l._result.default;throw l._result}var So=typeof reportError==\"function\"?reportError:function(l){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var t=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof l==\"object\"&&l!==null&&typeof l.message==\"string\"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",l);return}console.error(l)},D1={map:Hn,forEach:function(l,t,a){Hn(l,function(){t.apply(this,arguments)},a)},count:function(l){var t=0;return Hn(l,function(){t++}),t},toArray:function(l){return Hn(l,function(t){return t})||[]},only:function(l){if(!Ti(l))throw Error(\"React.Children.only expected to receive a single React element child.\");return l}};_.Activity=N1;_.Children=D1;_.Component=qa;_.Fragment=h1;_.Profiler=b1;_.PureComponent=Si;_.StrictMode=g1;_.Suspense=E1;_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=J;_.__COMPILER_RUNTIME={__proto__:null,c:function(l){return J.H.useMemoCache(l)}};_.cache=function(l){return function(){return l.apply(null,arguments)}};_.cacheSignal=function(){return null};_.cloneElement=function(l,t,a){if(l==null)throw Error(\"The argument must be a React element, but you passed \"+l+\".\");var e=To({},l.props),n=l.key;if(t!=null)for(u in t.key!==void 0&&(n=\"\"+t.key),t)!Oo.call(t,u)||u===\"key\"||u===\"__self\"||u===\"__source\"||u===\"ref\"&&t.ref===void 0||(e[u]=t[u]);var u=arguments.length-2;if(u===1)e.children=a;else if(1<u){for(var i=Array(u),c=0;c<u;c++)i[c]=arguments[c+2];e.children=i}return Ei(l.type,n,e)};_.createContext=function(l){return l={$$typeof:S1,_currentValue:l,_currentValue2:l,_threadCount:0,Provider:null,Consumer:null},l.Provider=l,l.Consumer={$$typeof:p1,_context:l},l};_.createElement=function(l,t,a){var e,n={},u=null;if(t!=null)for(e in t.key!==void 0&&(u=\"\"+t.key),t)Oo.call(t,e)&&e!==\"key\"&&e!==\"__self\"&&e!==\"__source\"&&(n[e]=t[e]);var i=arguments.length-2;if(i===1)n.children=a;else if(1<i){for(var c=Array(i),f=0;f<i;f++)c[f]=arguments[f+2];n.children=c}if(l&&l.defaultProps)for(e in i=l.defaultProps,i)n[e]===void 0&&(n[e]=i[e]);return Ei(l,u,n)};_.createRef=function(){return{current:null}};_.forwardRef=function(l){return{$$typeof:z1,render:l}};_.isValidElement=Ti;_.lazy=function(l){return{$$typeof:zo,_payload:{_status:-1,_result:l},_init:_1}};_.memo=function(l,t){return{$$typeof:T1,type:l,compare:t===void 0?null:t}};_.startTransition=function(l){var t=J.T,a={};J.T=a;try{var e=l(),n=J.S;n!==null&&n(a,e),typeof e==\"object\"&&e!==null&&typeof e.then==\"function\"&&e.then(bi,So)}catch(u){So(u)}finally{t!==null&&a.types!==null&&(t.types=a.types),J.T=t}};_.unstable_useCacheRefresh=function(){return J.H.useCacheRefresh()};_.use=function(l){return J.H.use(l)};_.useActionState=function(l,t,a){return J.H.useActionState(l,t,a)};_.useCallback=function(l,t){return J.H.useCallback(l,t)};_.useContext=function(l){return J.H.useContext(l)};_.useDebugValue=function(){};_.useDeferredValue=function(l,t){return J.H.useDeferredValue(l,t)};_.useEffect=function(l,t){return J.H.useEffect(l,t)};_.useEffectEvent=function(l){return J.H.useEffectEvent(l)};_.useId=function(){return J.H.useId()};_.useImperativeHandle=function(l,t,a){return J.H.useImperativeHandle(l,t,a)};_.useInsertionEffect=function(l,t){return J.H.useInsertionEffect(l,t)};_.useLayoutEffect=function(l,t){return J.H.useLayoutEffect(l,t)};_.useMemo=function(l,t){return J.H.useMemo(l,t)};_.useOptimistic=function(l,t){return J.H.useOptimistic(l,t)};_.useReducer=function(l,t,a){return J.H.useReducer(l,t,a)};_.useRef=function(l){return J.H.useRef(l)};_.useState=function(l){return J.H.useState(l)};_.useSyncExternalStore=function(l,t,a){return J.H.useSyncExternalStore(l,t,a)};_.useTransition=function(){return J.H.useTransition()};_.version=\"19.2.8\"});var Ya=ct((Cy,xo)=>{\"use strict\";xo.exports=Mo()});var Do=ct(Tl=>{\"use strict\";var U1=Ya();function _o(l){var t=\"https://react.dev/errors/\"+l;if(1<arguments.length){t+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+=\"&args[]=\"+encodeURIComponent(arguments[a])}return\"Minified React error #\"+l+\"; visit \"+t+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function qt(){}var El={d:{f:qt,r:function(){throw Error(_o(522))},D:qt,C:qt,L:qt,m:qt,X:qt,S:qt,M:qt},p:0,findDOMNode:null},C1=Symbol.for(\"react.portal\");function H1(l,t,a){var e=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:C1,key:e==null?null:\"\"+e,children:l,containerInfo:t,implementation:a}}var _e=U1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Rn(l,t){if(l===\"font\")return\"\";if(typeof t==\"string\")return t===\"use-credentials\"?t:\"\"}Tl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=El;Tl.createPortal=function(l,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(_o(299));return H1(l,t,null,a)};Tl.flushSync=function(l){var t=_e.T,a=El.p;try{if(_e.T=null,El.p=2,l)return l()}finally{_e.T=t,El.p=a,El.d.f()}};Tl.preconnect=function(l,t){typeof l==\"string\"&&(t?(t=t.crossOrigin,t=typeof t==\"string\"?t===\"use-credentials\"?t:\"\":void 0):t=null,El.d.C(l,t))};Tl.prefetchDNS=function(l){typeof l==\"string\"&&El.d.D(l)};Tl.preinit=function(l,t){if(typeof l==\"string\"&&t&&typeof t.as==\"string\"){var a=t.as,e=Rn(a,t.crossOrigin),n=typeof t.integrity==\"string\"?t.integrity:void 0,u=typeof t.fetchPriority==\"string\"?t.fetchPriority:void 0;a===\"style\"?El.d.S(l,typeof t.precedence==\"string\"?t.precedence:void 0,{crossOrigin:e,integrity:n,fetchPriority:u}):a===\"script\"&&El.d.X(l,{crossOrigin:e,integrity:n,fetchPriority:u,nonce:typeof t.nonce==\"string\"?t.nonce:void 0})}};Tl.preinitModule=function(l,t){if(typeof l==\"string\")if(typeof t==\"object\"&&t!==null){if(t.as==null||t.as===\"script\"){var a=Rn(t.as,t.crossOrigin);El.d.M(l,{crossOrigin:a,integrity:typeof t.integrity==\"string\"?t.integrity:void 0,nonce:typeof t.nonce==\"string\"?t.nonce:void 0})}}else t==null&&El.d.M(l)};Tl.preload=function(l,t){if(typeof l==\"string\"&&typeof t==\"object\"&&t!==null&&typeof t.as==\"string\"){var a=t.as,e=Rn(a,t.crossOrigin);El.d.L(l,a,{crossOrigin:e,integrity:typeof t.integrity==\"string\"?t.integrity:void 0,nonce:typeof t.nonce==\"string\"?t.nonce:void 0,type:typeof t.type==\"string\"?t.type:void 0,fetchPriority:typeof t.fetchPriority==\"string\"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==\"string\"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==\"string\"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==\"string\"?t.imageSizes:void 0,media:typeof t.media==\"string\"?t.media:void 0})}};Tl.preloadModule=function(l,t){if(typeof l==\"string\")if(t){var a=Rn(t.as,t.crossOrigin);El.d.m(l,{as:typeof t.as==\"string\"&&t.as!==\"script\"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity==\"string\"?t.integrity:void 0})}else El.d.m(l)};Tl.requestFormReset=function(l){El.d.r(l)};Tl.unstable_batchedUpdates=function(l,t){return l(t)};Tl.useFormState=function(l,t,a){return _e.H.useFormState(l,t,a)};Tl.useFormStatus=function(){return _e.H.useHostTransitionStatus()};Tl.version=\"19.2.8\"});var Ho=ct((Ry,Co)=>{\"use strict\";function Uo(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Uo)}catch(l){console.error(l)}}Uo(),Co.exports=Do()});var Km=ct(ui=>{\"use strict\";var fl=ho(),ud=Ya(),R1=Ho();function p(l){var t=\"https://react.dev/errors/\"+l;if(1<arguments.length){t+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+=\"&args[]=\"+encodeURIComponent(arguments[a])}return\"Minified React error #\"+l+\"; visit \"+t+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function id(l){return!(!l||l.nodeType!==1&&l.nodeType!==9&&l.nodeType!==11)}function hn(l){var t=l,a=l;if(l.alternate)for(;t.return;)t=t.return;else{l=t;do t=l,(t.flags&4098)!==0&&(a=t.return),l=t.return;while(l)}return t.tag===3?a:null}function cd(l){if(l.tag===13){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function fd(l){if(l.tag===31){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function Ro(l){if(hn(l)!==l)throw Error(p(188))}function B1(l){var t=l.alternate;if(!t){if(t=hn(l),t===null)throw Error(p(188));return t!==l?null:l}for(var a=l,e=t;;){var n=a.return;if(n===null)break;var u=n.alternate;if(u===null){if(e=n.return,e!==null){a=e;continue}break}if(n.child===u.child){for(u=n.child;u;){if(u===a)return Ro(n),l;if(u===e)return Ro(n),t;u=u.sibling}throw Error(p(188))}if(a.return!==e.return)a=n,e=u;else{for(var i=!1,c=n.child;c;){if(c===a){i=!0,a=n,e=u;break}if(c===e){i=!0,e=n,a=u;break}c=c.sibling}if(!i){for(c=u.child;c;){if(c===a){i=!0,a=u,e=n;break}if(c===e){i=!0,e=u,a=n;break}c=c.sibling}if(!i)throw Error(p(189))}}if(a.alternate!==e)throw Error(p(190))}if(a.tag!==3)throw Error(p(188));return a.stateNode.current===a?l:t}function od(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l;for(l=l.child;l!==null;){if(t=od(l),t!==null)return t;l=l.sibling}return null}var W=Object.assign,q1=Symbol.for(\"react.element\"),Bn=Symbol.for(\"react.transitional.element\"),Ye=Symbol.for(\"react.portal\"),Va=Symbol.for(\"react.fragment\"),sd=Symbol.for(\"react.strict_mode\"),ec=Symbol.for(\"react.profiler\"),dd=Symbol.for(\"react.consumer\"),Tt=Symbol.for(\"react.context\"),Ic=Symbol.for(\"react.forward_ref\"),nc=Symbol.for(\"react.suspense\"),uc=Symbol.for(\"react.suspense_list\"),Pc=Symbol.for(\"react.memo\"),Yt=Symbol.for(\"react.lazy\"),ic=Symbol.for(\"react.activity\"),Y1=Symbol.for(\"react.memo_cache_sentinel\"),Bo=Symbol.iterator;function De(l){return l===null||typeof l!=\"object\"?null:(l=Bo&&l[Bo]||l[\"@@iterator\"],typeof l==\"function\"?l:null)}var G1=Symbol.for(\"react.client.reference\");function cc(l){if(l==null)return null;if(typeof l==\"function\")return l.$$typeof===G1?null:l.displayName||l.name||null;if(typeof l==\"string\")return l;switch(l){case Va:return\"Fragment\";case ec:return\"Profiler\";case sd:return\"StrictMode\";case nc:return\"Suspense\";case uc:return\"SuspenseList\";case ic:return\"Activity\"}if(typeof l==\"object\")switch(l.$$typeof){case Ye:return\"Portal\";case Tt:return l.displayName||\"Context\";case dd:return(l._context.displayName||\"Context\")+\".Consumer\";case Ic:var t=l.render;return l=l.displayName,l||(l=t.displayName||t.name||\"\",l=l!==\"\"?\"ForwardRef(\"+l+\")\":\"ForwardRef\"),l;case Pc:return t=l.displayName||null,t!==null?t:cc(l.type)||\"Memo\";case Yt:t=l._payload,l=l._init;try{return cc(l(t))}catch{}}return null}var Ge=Array.isArray,x=ud.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=R1.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ya={pending:!1,data:null,method:null,action:null},fc=[],La=-1;function rt(l){return{current:l}}function ml(l){0>La||(l.current=fc[La],fc[La]=null,La--)}function K(l,t){La++,fc[La]=l.current,l.current=t}var mt=rt(null),tn=rt(null),kt=rt(null),vu=rt(null);function yu(l,t){switch(K(kt,t),K(tn,l),K(mt,null),t.nodeType){case 9:case 11:l=(l=t.documentElement)&&(l=l.namespaceURI)?Zs(l):0;break;default:if(l=t.tagName,t=t.namespaceURI)t=Zs(t),l=Um(t,l);else switch(l){case\"svg\":l=1;break;case\"math\":l=2;break;default:l=0}}ml(mt),K(mt,l)}function fe(){ml(mt),ml(tn),ml(kt)}function oc(l){l.memoizedState!==null&&K(vu,l);var t=mt.current,a=Um(t,l.type);t!==a&&(K(tn,l),K(mt,a))}function hu(l){tn.current===l&&(ml(mt),ml(tn)),vu.current===l&&(ml(vu),rn._currentValue=ya)}var Ni,qo;function da(l){if(Ni===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\\n( *(at )?)/);Ni=t&&t[1]||\"\",qo=-1<a.stack.indexOf(`\n    at`)?\" (<anonymous>)\":-1<a.stack.indexOf(\"@\")?\"@unknown:0:0\":\"\"}return`\n`+Ni+l+qo}var Ai=!1;function Oi(l,t){if(!l||Ai)return\"\";Ai=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var e={DetermineComponentFrameRoot:function(){try{if(t){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,\"props\",{set:function(){throw Error()}}),typeof Reflect==\"object\"&&Reflect.construct){try{Reflect.construct(g,[])}catch(m){var d=m}Reflect.construct(l,[],g)}else{try{g.call()}catch(m){d=m}l.call(g.prototype)}}else{try{throw Error()}catch(m){d=m}(g=l())&&typeof g.catch==\"function\"&&g.catch(function(){})}}catch(m){if(m&&d&&typeof m.stack==\"string\")return[m.stack,d.stack]}return[null,null]}};e.DetermineComponentFrameRoot.displayName=\"DetermineComponentFrameRoot\";var n=Object.getOwnPropertyDescriptor(e.DetermineComponentFrameRoot,\"name\");n&&n.configurable&&Object.defineProperty(e.DetermineComponentFrameRoot,\"name\",{value:\"DetermineComponentFrameRoot\"});var u=e.DetermineComponentFrameRoot(),i=u[0],c=u[1];if(i&&c){var f=i.split(`\n`),o=c.split(`\n`);for(n=e=0;e<f.length&&!f[e].includes(\"DetermineComponentFrameRoot\");)e++;for(;n<o.length&&!o[n].includes(\"DetermineComponentFrameRoot\");)n++;if(e===f.length||n===o.length)for(e=f.length-1,n=o.length-1;1<=e&&0<=n&&f[e]!==o[n];)n--;for(;1<=e&&0<=n;e--,n--)if(f[e]!==o[n]){if(e!==1||n!==1)do if(e--,n--,0>n||f[e]!==o[n]){var y=`\n`+f[e].replace(\" at new \",\" at \");return l.displayName&&y.includes(\"<anonymous>\")&&(y=y.replace(\"<anonymous>\",l.displayName)),y}while(1<=e&&0<=n);break}}}finally{Ai=!1,Error.prepareStackTrace=a}return(a=l?l.displayName||l.name:\"\")?da(a):\"\"}function Q1(l,t){switch(l.tag){case 26:case 27:case 5:return da(l.type);case 16:return da(\"Lazy\");case 13:return l.child!==t&&t!==null?da(\"Suspense Fallback\"):da(\"Suspense\");case 19:return da(\"SuspenseList\");case 0:case 15:return Oi(l.type,!1);case 11:return Oi(l.type.render,!1);case 1:return Oi(l.type,!0);case 31:return da(\"Activity\");default:return\"\"}}function Yo(l){try{var t=\"\",a=null;do t+=Q1(l,a),a=l,l=l.return;while(l);return t}catch(e){return`\nError generating stack: `+e.message+`\n`+e.stack}}var sc=Object.prototype.hasOwnProperty,lf=fl.unstable_scheduleCallback,Mi=fl.unstable_cancelCallback,X1=fl.unstable_shouldYield,j1=fl.unstable_requestPaint,Ql=fl.unstable_now,Z1=fl.unstable_getCurrentPriorityLevel,md=fl.unstable_ImmediatePriority,rd=fl.unstable_UserBlockingPriority,gu=fl.unstable_NormalPriority,V1=fl.unstable_LowPriority,vd=fl.unstable_IdlePriority,L1=fl.log,K1=fl.unstable_setDisableYieldValue,gn=null,Xl=null;function Vt(l){if(typeof L1==\"function\"&&K1(l),Xl&&typeof Xl.setStrictMode==\"function\")try{Xl.setStrictMode(gn,l)}catch{}}var jl=Math.clz32?Math.clz32:k1,J1=Math.log,w1=Math.LN2;function k1(l){return l>>>=0,l===0?32:31-(J1(l)/w1|0)|0}var qn=256,Yn=262144,Gn=4194304;function ma(l){var t=l&42;if(t!==0)return t;switch(l&-l){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return l&261888;case 262144:case 524288:case 1048576:case 2097152:return l&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return l&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return l}}function Vu(l,t,a){var e=l.pendingLanes;if(e===0)return 0;var n=0,u=l.suspendedLanes,i=l.pingedLanes;l=l.warmLanes;var c=e&134217727;return c!==0?(e=c&~u,e!==0?n=ma(e):(i&=c,i!==0?n=ma(i):a||(a=c&~l,a!==0&&(n=ma(a))))):(c=e&~u,c!==0?n=ma(c):i!==0?n=ma(i):a||(a=e&~l,a!==0&&(n=ma(a)))),n===0?0:t!==0&&t!==n&&(t&u)===0&&(u=n&-n,a=t&-t,u>=a||u===32&&(a&4194048)!==0)?t:n}function bn(l,t){return(l.pendingLanes&~(l.suspendedLanes&~l.pingedLanes)&t)===0}function W1(l,t){switch(l){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function yd(){var l=Gn;return Gn<<=1,(Gn&62914560)===0&&(Gn=4194304),l}function xi(l){for(var t=[],a=0;31>a;a++)t.push(l);return t}function pn(l,t){l.pendingLanes|=t,t!==268435456&&(l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0)}function $1(l,t,a,e,n,u){var i=l.pendingLanes;l.pendingLanes=a,l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0,l.expiredLanes&=a,l.entangledLanes&=a,l.errorRecoveryDisabledLanes&=a,l.shellSuspendCounter=0;var c=l.entanglements,f=l.expirationTimes,o=l.hiddenUpdates;for(a=i&~a;0<a;){var y=31-jl(a),g=1<<y;c[y]=0,f[y]=-1;var d=o[y];if(d!==null)for(o[y]=null,y=0;y<d.length;y++){var m=d[y];m!==null&&(m.lane&=-536870913)}a&=~g}e!==0&&hd(l,e,0),u!==0&&n===0&&l.tag!==0&&(l.suspendedLanes|=u&~(i&~t))}function hd(l,t,a){l.pendingLanes|=t,l.suspendedLanes&=~t;var e=31-jl(t);l.entangledLanes|=t,l.entanglements[e]=l.entanglements[e]|1073741824|a&261930}function gd(l,t){var a=l.entangledLanes|=t;for(l=l.entanglements;a;){var e=31-jl(a),n=1<<e;n&t|l[e]&t&&(l[e]|=t),a&=~n}}function bd(l,t){var a=t&-t;return a=(a&42)!==0?1:tf(a),(a&(l.suspendedLanes|t))!==0?0:a}function tf(l){switch(l){case 2:l=1;break;case 8:l=4;break;case 32:l=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:l=128;break;case 268435456:l=134217728;break;default:l=0}return l}function af(l){return l&=-l,2<l?8<l?(l&134217727)!==0?32:268435456:8:2}function pd(){var l=Q.p;return l!==0?l:(l=window.event,l===void 0?32:Zm(l.type))}function Go(l,t){var a=Q.p;try{return Q.p=l,t()}finally{Q.p=a}}var ca=Math.random().toString(36).slice(2),hl=\"__reactFiber$\"+ca,Cl=\"__reactProps$\"+ca,pe=\"__reactContainer$\"+ca,dc=\"__reactEvents$\"+ca,F1=\"__reactListeners$\"+ca,I1=\"__reactHandles$\"+ca,Qo=\"__reactResources$\"+ca,Sn=\"__reactMarker$\"+ca;function ef(l){delete l[hl],delete l[Cl],delete l[dc],delete l[F1],delete l[I1]}function Ka(l){var t=l[hl];if(t)return t;for(var a=l.parentNode;a;){if(t=a[pe]||a[hl]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(l=ws(l);l!==null;){if(a=l[hl])return a;l=ws(l)}return t}l=a,a=l.parentNode}return null}function Se(l){if(l=l[hl]||l[pe]){var t=l.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return l}return null}function Qe(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l.stateNode;throw Error(p(33))}function te(l){var t=l[Qo];return t||(t=l[Qo]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function dl(l){l[Sn]=!0}var Sd=new Set,zd={};function Aa(l,t){oe(l,t),oe(l+\"Capture\",t)}function oe(l,t){for(zd[l]=t,l=0;l<t.length;l++)Sd.add(t[l])}var P1=RegExp(\"^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$\"),Xo={},jo={};function lr(l){return sc.call(jo,l)?!0:sc.call(Xo,l)?!1:P1.test(l)?jo[l]=!0:(Xo[l]=!0,!1)}function Pn(l,t,a){if(lr(t))if(a===null)l.removeAttribute(t);else{switch(typeof a){case\"undefined\":case\"function\":case\"symbol\":l.removeAttribute(t);return;case\"boolean\":var e=t.toLowerCase().slice(0,5);if(e!==\"data-\"&&e!==\"aria-\"){l.removeAttribute(t);return}}l.setAttribute(t,\"\"+a)}}function Qn(l,t,a){if(a===null)l.removeAttribute(t);else{switch(typeof a){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":l.removeAttribute(t);return}l.setAttribute(t,\"\"+a)}}function ht(l,t,a,e){if(e===null)l.removeAttribute(a);else{switch(typeof e){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":l.removeAttribute(a);return}l.setAttributeNS(t,a,\"\"+e)}}function wl(l){switch(typeof l){case\"bigint\":case\"boolean\":case\"number\":case\"string\":case\"undefined\":return l;case\"object\":return l;default:return\"\"}}function Ed(l){var t=l.type;return(l=l.nodeName)&&l.toLowerCase()===\"input\"&&(t===\"checkbox\"||t===\"radio\")}function tr(l,t,a){var e=Object.getOwnPropertyDescriptor(l.constructor.prototype,t);if(!l.hasOwnProperty(t)&&typeof e<\"u\"&&typeof e.get==\"function\"&&typeof e.set==\"function\"){var n=e.get,u=e.set;return Object.defineProperty(l,t,{configurable:!0,get:function(){return n.call(this)},set:function(i){a=\"\"+i,u.call(this,i)}}),Object.defineProperty(l,t,{enumerable:e.enumerable}),{getValue:function(){return a},setValue:function(i){a=\"\"+i},stopTracking:function(){l._valueTracker=null,delete l[t]}}}}function mc(l){if(!l._valueTracker){var t=Ed(l)?\"checked\":\"value\";l._valueTracker=tr(l,t,\"\"+l[t])}}function Td(l){if(!l)return!1;var t=l._valueTracker;if(!t)return!0;var a=t.getValue(),e=\"\";return l&&(e=Ed(l)?l.checked?\"true\":\"false\":l.value),l=e,l!==a?(t.setValue(l),!0):!1}function bu(l){if(l=l||(typeof document<\"u\"?document:void 0),typeof l>\"u\")return null;try{return l.activeElement||l.body}catch{return l.body}}var ar=/[\\n\"\\\\]/g;function $l(l){return l.replace(ar,function(t){return\"\\\\\"+t.charCodeAt(0).toString(16)+\" \"})}function rc(l,t,a,e,n,u,i,c){l.name=\"\",i!=null&&typeof i!=\"function\"&&typeof i!=\"symbol\"&&typeof i!=\"boolean\"?l.type=i:l.removeAttribute(\"type\"),t!=null?i===\"number\"?(t===0&&l.value===\"\"||l.value!=t)&&(l.value=\"\"+wl(t)):l.value!==\"\"+wl(t)&&(l.value=\"\"+wl(t)):i!==\"submit\"&&i!==\"reset\"||l.removeAttribute(\"value\"),t!=null?vc(l,i,wl(t)):a!=null?vc(l,i,wl(a)):e!=null&&l.removeAttribute(\"value\"),n==null&&u!=null&&(l.defaultChecked=!!u),n!=null&&(l.checked=n&&typeof n!=\"function\"&&typeof n!=\"symbol\"),c!=null&&typeof c!=\"function\"&&typeof c!=\"symbol\"&&typeof c!=\"boolean\"?l.name=\"\"+wl(c):l.removeAttribute(\"name\")}function Nd(l,t,a,e,n,u,i,c){if(u!=null&&typeof u!=\"function\"&&typeof u!=\"symbol\"&&typeof u!=\"boolean\"&&(l.type=u),t!=null||a!=null){if(!(u!==\"submit\"&&u!==\"reset\"||t!=null)){mc(l);return}a=a!=null?\"\"+wl(a):\"\",t=t!=null?\"\"+wl(t):a,c||t===l.value||(l.value=t),l.defaultValue=t}e=e??n,e=typeof e!=\"function\"&&typeof e!=\"symbol\"&&!!e,l.checked=c?l.checked:!!e,l.defaultChecked=!!e,i!=null&&typeof i!=\"function\"&&typeof i!=\"symbol\"&&typeof i!=\"boolean\"&&(l.name=i),mc(l)}function vc(l,t,a){t===\"number\"&&bu(l.ownerDocument)===l||l.defaultValue===\"\"+a||(l.defaultValue=\"\"+a)}function ae(l,t,a,e){if(l=l.options,t){t={};for(var n=0;n<a.length;n++)t[\"$\"+a[n]]=!0;for(a=0;a<l.length;a++)n=t.hasOwnProperty(\"$\"+l[a].value),l[a].selected!==n&&(l[a].selected=n),n&&e&&(l[a].defaultSelected=!0)}else{for(a=\"\"+wl(a),t=null,n=0;n<l.length;n++){if(l[n].value===a){l[n].selected=!0,e&&(l[n].defaultSelected=!0);return}t!==null||l[n].disabled||(t=l[n])}t!==null&&(t.selected=!0)}}function Ad(l,t,a){if(t!=null&&(t=\"\"+wl(t),t!==l.value&&(l.value=t),a==null)){l.defaultValue!==t&&(l.defaultValue=t);return}l.defaultValue=a!=null?\"\"+wl(a):\"\"}function Od(l,t,a,e){if(t==null){if(e!=null){if(a!=null)throw Error(p(92));if(Ge(e)){if(1<e.length)throw Error(p(93));e=e[0]}a=e}a==null&&(a=\"\"),t=a}a=wl(t),l.defaultValue=a,e=l.textContent,e===a&&e!==\"\"&&e!==null&&(l.value=e),mc(l)}function se(l,t){if(t){var a=l.firstChild;if(a&&a===l.lastChild&&a.nodeType===3){a.nodeValue=t;return}}l.textContent=t}var er=new Set(\"animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp\".split(\" \"));function Zo(l,t,a){var e=t.indexOf(\"--\")===0;a==null||typeof a==\"boolean\"||a===\"\"?e?l.setProperty(t,\"\"):t===\"float\"?l.cssFloat=\"\":l[t]=\"\":e?l.setProperty(t,a):typeof a!=\"number\"||a===0||er.has(t)?t===\"float\"?l.cssFloat=a:l[t]=(\"\"+a).trim():l[t]=a+\"px\"}function Md(l,t,a){if(t!=null&&typeof t!=\"object\")throw Error(p(62));if(l=l.style,a!=null){for(var e in a)!a.hasOwnProperty(e)||t!=null&&t.hasOwnProperty(e)||(e.indexOf(\"--\")===0?l.setProperty(e,\"\"):e===\"float\"?l.cssFloat=\"\":l[e]=\"\");for(var n in t)e=t[n],t.hasOwnProperty(n)&&a[n]!==e&&Zo(l,n,e)}else for(var u in t)t.hasOwnProperty(u)&&Zo(l,u,t[u])}function nf(l){if(l.indexOf(\"-\")===-1)return!1;switch(l){case\"annotation-xml\":case\"color-profile\":case\"font-face\":case\"font-face-src\":case\"font-face-uri\":case\"font-face-format\":case\"font-face-name\":case\"missing-glyph\":return!1;default:return!0}}var nr=new Map([[\"acceptCharset\",\"accept-charset\"],[\"htmlFor\",\"for\"],[\"httpEquiv\",\"http-equiv\"],[\"crossOrigin\",\"crossorigin\"],[\"accentHeight\",\"accent-height\"],[\"alignmentBaseline\",\"alignment-baseline\"],[\"arabicForm\",\"arabic-form\"],[\"baselineShift\",\"baseline-shift\"],[\"capHeight\",\"cap-height\"],[\"clipPath\",\"clip-path\"],[\"clipRule\",\"clip-rule\"],[\"colorInterpolation\",\"color-interpolation\"],[\"colorInterpolationFilters\",\"color-interpolation-filters\"],[\"colorProfile\",\"color-profile\"],[\"colorRendering\",\"color-rendering\"],[\"dominantBaseline\",\"dominant-baseline\"],[\"enableBackground\",\"enable-background\"],[\"fillOpacity\",\"fill-opacity\"],[\"fillRule\",\"fill-rule\"],[\"floodColor\",\"flood-color\"],[\"floodOpacity\",\"flood-opacity\"],[\"fontFamily\",\"font-family\"],[\"fontSize\",\"font-size\"],[\"fontSizeAdjust\",\"font-size-adjust\"],[\"fontStretch\",\"font-stretch\"],[\"fontStyle\",\"font-style\"],[\"fontVariant\",\"font-variant\"],[\"fontWeight\",\"font-weight\"],[\"glyphName\",\"glyph-name\"],[\"glyphOrientationHorizontal\",\"glyph-orientation-horizontal\"],[\"glyphOrientationVertical\",\"glyph-orientation-vertical\"],[\"horizAdvX\",\"horiz-adv-x\"],[\"horizOriginX\",\"horiz-origin-x\"],[\"imageRendering\",\"image-rendering\"],[\"letterSpacing\",\"letter-spacing\"],[\"lightingColor\",\"lighting-color\"],[\"markerEnd\",\"marker-end\"],[\"markerMid\",\"marker-mid\"],[\"markerStart\",\"marker-start\"],[\"overlinePosition\",\"overline-position\"],[\"overlineThickness\",\"overline-thickness\"],[\"paintOrder\",\"paint-order\"],[\"panose-1\",\"panose-1\"],[\"pointerEvents\",\"pointer-events\"],[\"renderingIntent\",\"rendering-intent\"],[\"shapeRendering\",\"shape-rendering\"],[\"stopColor\",\"stop-color\"],[\"stopOpacity\",\"stop-opacity\"],[\"strikethroughPosition\",\"strikethrough-position\"],[\"strikethroughThickness\",\"strikethrough-thickness\"],[\"strokeDasharray\",\"stroke-dasharray\"],[\"strokeDashoffset\",\"stroke-dashoffset\"],[\"strokeLinecap\",\"stroke-linecap\"],[\"strokeLinejoin\",\"stroke-linejoin\"],[\"strokeMiterlimit\",\"stroke-miterlimit\"],[\"strokeOpacity\",\"stroke-opacity\"],[\"strokeWidth\",\"stroke-width\"],[\"textAnchor\",\"text-anchor\"],[\"textDecoration\",\"text-decoration\"],[\"textRendering\",\"text-rendering\"],[\"transformOrigin\",\"transform-origin\"],[\"underlinePosition\",\"underline-position\"],[\"underlineThickness\",\"underline-thickness\"],[\"unicodeBidi\",\"unicode-bidi\"],[\"unicodeRange\",\"unicode-range\"],[\"unitsPerEm\",\"units-per-em\"],[\"vAlphabetic\",\"v-alphabetic\"],[\"vHanging\",\"v-hanging\"],[\"vIdeographic\",\"v-ideographic\"],[\"vMathematical\",\"v-mathematical\"],[\"vectorEffect\",\"vector-effect\"],[\"vertAdvY\",\"vert-adv-y\"],[\"vertOriginX\",\"vert-origin-x\"],[\"vertOriginY\",\"vert-origin-y\"],[\"wordSpacing\",\"word-spacing\"],[\"writingMode\",\"writing-mode\"],[\"xmlnsXlink\",\"xmlns:xlink\"],[\"xHeight\",\"x-height\"]]),ur=/^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;function lu(l){return ur.test(\"\"+l)?\"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')\":l}function Nt(){}var yc=null;function uf(l){return l=l.target||l.srcElement||window,l.correspondingUseElement&&(l=l.correspondingUseElement),l.nodeType===3?l.parentNode:l}var Ja=null,ee=null;function Vo(l){var t=Se(l);if(t&&(l=t.stateNode)){var a=l[Cl]||null;l:switch(l=t.stateNode,t.type){case\"input\":if(rc(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type===\"radio\"&&t!=null){for(a=l;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name=\"'+$l(\"\"+t)+'\"][type=\"radio\"]'),t=0;t<a.length;t++){var e=a[t];if(e!==l&&e.form===l.form){var n=e[Cl]||null;if(!n)throw Error(p(90));rc(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<a.length;t++)e=a[t],e.form===l.form&&Td(e)}break l;case\"textarea\":Ad(l,a.value,a.defaultValue);break l;case\"select\":t=a.value,t!=null&&ae(l,!!a.multiple,t,!1)}}}var _i=!1;function xd(l,t,a){if(_i)return l(t,a);_i=!0;try{var e=l(t);return e}finally{if(_i=!1,(Ja!==null||ee!==null)&&(ti(),Ja&&(t=Ja,l=ee,ee=Ja=null,Vo(t),l)))for(t=0;t<l.length;t++)Vo(l[t])}}function an(l,t){var a=l.stateNode;if(a===null)return null;var e=a[Cl]||null;if(e===null)return null;a=e[t];l:switch(t){case\"onClick\":case\"onClickCapture\":case\"onDoubleClick\":case\"onDoubleClickCapture\":case\"onMouseDown\":case\"onMouseDownCapture\":case\"onMouseMove\":case\"onMouseMoveCapture\":case\"onMouseUp\":case\"onMouseUpCapture\":case\"onMouseEnter\":(e=!e.disabled)||(l=l.type,e=!(l===\"button\"||l===\"input\"||l===\"select\"||l===\"textarea\")),l=!e;break l;default:l=!1}if(l)return null;if(a&&typeof a!=\"function\")throw Error(p(231,t,typeof a));return a}var _t=!(typeof window>\"u\"||typeof window.document>\"u\"||typeof window.document.createElement>\"u\"),hc=!1;if(_t)try{Ga={},Object.defineProperty(Ga,\"passive\",{get:function(){hc=!0}}),window.addEventListener(\"test\",Ga,Ga),window.removeEventListener(\"test\",Ga,Ga)}catch{hc=!1}var Ga,Lt=null,cf=null,tu=null;function _d(){if(tu)return tu;var l,t=cf,a=t.length,e,n=\"value\"in Lt?Lt.value:Lt.textContent,u=n.length;for(l=0;l<a&&t[l]===n[l];l++);var i=a-l;for(e=1;e<=i&&t[a-e]===n[u-e];e++);return tu=n.slice(l,1<e?1-e:void 0)}function au(l){var t=l.keyCode;return\"charCode\"in l?(l=l.charCode,l===0&&t===13&&(l=13)):l=t,l===10&&(l=13),32<=l||l===13?l:0}function Xn(){return!0}function Lo(){return!1}function Hl(l){function t(a,e,n,u,i){this._reactName=a,this._targetInst=n,this.type=e,this.nativeEvent=u,this.target=i,this.currentTarget=null;for(var c in l)l.hasOwnProperty(c)&&(a=l[c],this[c]=a?a(u):u[c]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Xn:Lo,this.isPropagationStopped=Lo,this}return W(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!=\"unknown\"&&(a.returnValue=!1),this.isDefaultPrevented=Xn)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!=\"unknown\"&&(a.cancelBubble=!0),this.isPropagationStopped=Xn)},persist:function(){},isPersistent:Xn}),t}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(l){return l.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lu=Hl(Oa),zn=W({},Oa,{view:0,detail:0}),ir=Hl(zn),Di,Ui,Ue,Ku=W({},zn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ff,button:0,buttons:0,relatedTarget:function(l){return l.relatedTarget===void 0?l.fromElement===l.srcElement?l.toElement:l.fromElement:l.relatedTarget},movementX:function(l){return\"movementX\"in l?l.movementX:(l!==Ue&&(Ue&&l.type===\"mousemove\"?(Di=l.screenX-Ue.screenX,Ui=l.screenY-Ue.screenY):Ui=Di=0,Ue=l),Di)},movementY:function(l){return\"movementY\"in l?l.movementY:Ui}}),Ko=Hl(Ku),cr=W({},Ku,{dataTransfer:0}),fr=Hl(cr),or=W({},zn,{relatedTarget:0}),Ci=Hl(or),sr=W({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),dr=Hl(sr),mr=W({},Oa,{clipboardData:function(l){return\"clipboardData\"in l?l.clipboardData:window.clipboardData}}),rr=Hl(mr),vr=W({},Oa,{data:0}),Jo=Hl(vr),yr={Esc:\"Escape\",Spacebar:\" \",Left:\"ArrowLeft\",Up:\"ArrowUp\",Right:\"ArrowRight\",Down:\"ArrowDown\",Del:\"Delete\",Win:\"OS\",Menu:\"ContextMenu\",Apps:\"ContextMenu\",Scroll:\"ScrollLock\",MozPrintableKey:\"Unidentified\"},hr={8:\"Backspace\",9:\"Tab\",12:\"Clear\",13:\"Enter\",16:\"Shift\",17:\"Control\",18:\"Alt\",19:\"Pause\",20:\"CapsLock\",27:\"Escape\",32:\" \",33:\"PageUp\",34:\"PageDown\",35:\"End\",36:\"Home\",37:\"ArrowLeft\",38:\"ArrowUp\",39:\"ArrowRight\",40:\"ArrowDown\",45:\"Insert\",46:\"Delete\",112:\"F1\",113:\"F2\",114:\"F3\",115:\"F4\",116:\"F5\",117:\"F6\",118:\"F7\",119:\"F8\",120:\"F9\",121:\"F10\",122:\"F11\",123:\"F12\",144:\"NumLock\",145:\"ScrollLock\",224:\"Meta\"},gr={Alt:\"altKey\",Control:\"ctrlKey\",Meta:\"metaKey\",Shift:\"shiftKey\"};function br(l){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(l):(l=gr[l])?!!t[l]:!1}function ff(){return br}var pr=W({},zn,{key:function(l){if(l.key){var t=yr[l.key]||l.key;if(t!==\"Unidentified\")return t}return l.type===\"keypress\"?(l=au(l),l===13?\"Enter\":String.fromCharCode(l)):l.type===\"keydown\"||l.type===\"keyup\"?hr[l.keyCode]||\"Unidentified\":\"\"},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ff,charCode:function(l){return l.type===\"keypress\"?au(l):0},keyCode:function(l){return l.type===\"keydown\"||l.type===\"keyup\"?l.keyCode:0},which:function(l){return l.type===\"keypress\"?au(l):l.type===\"keydown\"||l.type===\"keyup\"?l.keyCode:0}}),Sr=Hl(pr),zr=W({},Ku,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wo=Hl(zr),Er=W({},zn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ff}),Tr=Hl(Er),Nr=W({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ar=Hl(Nr),Or=W({},Ku,{deltaX:function(l){return\"deltaX\"in l?l.deltaX:\"wheelDeltaX\"in l?-l.wheelDeltaX:0},deltaY:function(l){return\"deltaY\"in l?l.deltaY:\"wheelDeltaY\"in l?-l.wheelDeltaY:\"wheelDelta\"in l?-l.wheelDelta:0},deltaZ:0,deltaMode:0}),Mr=Hl(Or),xr=W({},Oa,{newState:0,oldState:0}),_r=Hl(xr),Dr=[9,13,27,32],of=_t&&\"CompositionEvent\"in window,Ze=null;_t&&\"documentMode\"in document&&(Ze=document.documentMode);var Ur=_t&&\"TextEvent\"in window&&!Ze,Dd=_t&&(!of||Ze&&8<Ze&&11>=Ze),ko=\" \",Wo=!1;function Ud(l,t){switch(l){case\"keyup\":return Dr.indexOf(t.keyCode)!==-1;case\"keydown\":return t.keyCode!==229;case\"keypress\":case\"mousedown\":case\"focusout\":return!0;default:return!1}}function Cd(l){return l=l.detail,typeof l==\"object\"&&\"data\"in l?l.data:null}var wa=!1;function Cr(l,t){switch(l){case\"compositionend\":return Cd(t);case\"keypress\":return t.which!==32?null:(Wo=!0,ko);case\"textInput\":return l=t.data,l===ko&&Wo?null:l;default:return null}}function Hr(l,t){if(wa)return l===\"compositionend\"||!of&&Ud(l,t)?(l=_d(),tu=cf=Lt=null,wa=!1,l):null;switch(l){case\"paste\":return null;case\"keypress\":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case\"compositionend\":return Dd&&t.locale!==\"ko\"?null:t.data;default:return null}}var Rr={color:!0,date:!0,datetime:!0,\"datetime-local\":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $o(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t===\"input\"?!!Rr[l.type]:t===\"textarea\"}function Hd(l,t,a,e){Ja?ee?ee.push(e):ee=[e]:Ja=e,t=qu(t,\"onChange\"),0<t.length&&(a=new Lu(\"onChange\",\"change\",null,a,e),l.push({event:a,listeners:t}))}var Ve=null,en=null;function Br(l){xm(l,0)}function Ju(l){var t=Qe(l);if(Td(t))return l}function Fo(l,t){if(l===\"change\")return t}var Rd=!1;_t&&(_t?(Zn=\"oninput\"in document,Zn||(Hi=document.createElement(\"div\"),Hi.setAttribute(\"oninput\",\"return;\"),Zn=typeof Hi.oninput==\"function\"),jn=Zn):jn=!1,Rd=jn&&(!document.documentMode||9<document.documentMode));var jn,Zn,Hi;function Io(){Ve&&(Ve.detachEvent(\"onpropertychange\",Bd),en=Ve=null)}function Bd(l){if(l.propertyName===\"value\"&&Ju(en)){var t=[];Hd(t,en,l,uf(l)),xd(Br,t)}}function qr(l,t,a){l===\"focusin\"?(Io(),Ve=t,en=a,Ve.attachEvent(\"onpropertychange\",Bd)):l===\"focusout\"&&Io()}function Yr(l){if(l===\"selectionchange\"||l===\"keyup\"||l===\"keydown\")return Ju(en)}function Gr(l,t){if(l===\"click\")return Ju(t)}function Qr(l,t){if(l===\"input\"||l===\"change\")return Ju(t)}function Xr(l,t){return l===t&&(l!==0||1/l===1/t)||l!==l&&t!==t}var Vl=typeof Object.is==\"function\"?Object.is:Xr;function nn(l,t){if(Vl(l,t))return!0;if(typeof l!=\"object\"||l===null||typeof t!=\"object\"||t===null)return!1;var a=Object.keys(l),e=Object.keys(t);if(a.length!==e.length)return!1;for(e=0;e<a.length;e++){var n=a[e];if(!sc.call(t,n)||!Vl(l[n],t[n]))return!1}return!0}function Po(l){for(;l&&l.firstChild;)l=l.firstChild;return l}function ls(l,t){var a=Po(l);l=0;for(var e;a;){if(a.nodeType===3){if(e=l+a.textContent.length,l<=t&&e>=t)return{node:a,offset:t-l};l=e}l:{for(;a;){if(a.nextSibling){a=a.nextSibling;break l}a=a.parentNode}a=void 0}a=Po(a)}}function qd(l,t){return l&&t?l===t?!0:l&&l.nodeType===3?!1:t&&t.nodeType===3?qd(l,t.parentNode):\"contains\"in l?l.contains(t):l.compareDocumentPosition?!!(l.compareDocumentPosition(t)&16):!1:!1}function Yd(l){l=l!=null&&l.ownerDocument!=null&&l.ownerDocument.defaultView!=null?l.ownerDocument.defaultView:window;for(var t=bu(l.document);t instanceof l.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href==\"string\"}catch{a=!1}if(a)l=t.contentWindow;else break;t=bu(l.document)}return t}function sf(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t&&(t===\"input\"&&(l.type===\"text\"||l.type===\"search\"||l.type===\"tel\"||l.type===\"url\"||l.type===\"password\")||t===\"textarea\"||l.contentEditable===\"true\")}var jr=_t&&\"documentMode\"in document&&11>=document.documentMode,ka=null,gc=null,Le=null,bc=!1;function ts(l,t,a){var e=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bc||ka==null||ka!==bu(e)||(e=ka,\"selectionStart\"in e&&sf(e)?e={start:e.selectionStart,end:e.selectionEnd}:(e=(e.ownerDocument&&e.ownerDocument.defaultView||window).getSelection(),e={anchorNode:e.anchorNode,anchorOffset:e.anchorOffset,focusNode:e.focusNode,focusOffset:e.focusOffset}),Le&&nn(Le,e)||(Le=e,e=qu(gc,\"onSelect\"),0<e.length&&(t=new Lu(\"onSelect\",\"select\",null,t,a),l.push({event:t,listeners:e}),t.target=ka)))}function sa(l,t){var a={};return a[l.toLowerCase()]=t.toLowerCase(),a[\"Webkit\"+l]=\"webkit\"+t,a[\"Moz\"+l]=\"moz\"+t,a}var Wa={animationend:sa(\"Animation\",\"AnimationEnd\"),animationiteration:sa(\"Animation\",\"AnimationIteration\"),animationstart:sa(\"Animation\",\"AnimationStart\"),transitionrun:sa(\"Transition\",\"TransitionRun\"),transitionstart:sa(\"Transition\",\"TransitionStart\"),transitioncancel:sa(\"Transition\",\"TransitionCancel\"),transitionend:sa(\"Transition\",\"TransitionEnd\")},Ri={},Gd={};_t&&(Gd=document.createElement(\"div\").style,\"AnimationEvent\"in window||(delete Wa.animationend.animation,delete Wa.animationiteration.animation,delete Wa.animationstart.animation),\"TransitionEvent\"in window||delete Wa.transitionend.transition);function Ma(l){if(Ri[l])return Ri[l];if(!Wa[l])return l;var t=Wa[l],a;for(a in t)if(t.hasOwnProperty(a)&&a in Gd)return Ri[l]=t[a];return l}var Qd=Ma(\"animationend\"),Xd=Ma(\"animationiteration\"),jd=Ma(\"animationstart\"),Zr=Ma(\"transitionrun\"),Vr=Ma(\"transitionstart\"),Lr=Ma(\"transitioncancel\"),Zd=Ma(\"transitionend\"),Vd=new Map,pc=\"abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel\".split(\" \");pc.push(\"scrollEnd\");function ut(l,t){Vd.set(l,t),Aa(t,[l])}var pu=typeof reportError==\"function\"?reportError:function(l){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var t=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof l==\"object\"&&l!==null&&typeof l.message==\"string\"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",l);return}console.error(l)},Jl=[],$a=0,df=0;function wu(){for(var l=$a,t=df=$a=0;t<l;){var a=Jl[t];Jl[t++]=null;var e=Jl[t];Jl[t++]=null;var n=Jl[t];Jl[t++]=null;var u=Jl[t];if(Jl[t++]=null,e!==null&&n!==null){var i=e.pending;i===null?n.next=n:(n.next=i.next,i.next=n),e.pending=n}u!==0&&Ld(a,n,u)}}function ku(l,t,a,e){Jl[$a++]=l,Jl[$a++]=t,Jl[$a++]=a,Jl[$a++]=e,df|=e,l.lanes|=e,l=l.alternate,l!==null&&(l.lanes|=e)}function mf(l,t,a,e){return ku(l,t,a,e),Su(l)}function xa(l,t){return ku(l,null,null,t),Su(l)}function Ld(l,t,a){l.lanes|=a;var e=l.alternate;e!==null&&(e.lanes|=a);for(var n=!1,u=l.return;u!==null;)u.childLanes|=a,e=u.alternate,e!==null&&(e.childLanes|=a),u.tag===22&&(l=u.stateNode,l===null||l._visibility&1||(n=!0)),l=u,u=u.return;return l.tag===3?(u=l.stateNode,n&&t!==null&&(n=31-jl(a),l=u.hiddenUpdates,e=l[n],e===null?l[n]=[t]:e.push(t),t.lane=a|536870912),u):null}function Su(l){if(50<Pe)throw Pe=0,Xc=null,Error(p(185));for(var t=l.return;t!==null;)l=t,t=l.return;return l.tag===3?l.stateNode:null}var Fa={};function Kr(l,t,a,e){this.tag=l,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=e,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yl(l,t,a,e){return new Kr(l,t,a,e)}function rf(l){return l=l.prototype,!(!l||!l.isReactComponent)}function Ot(l,t){var a=l.alternate;return a===null?(a=Yl(l.tag,t,l.key,l.mode),a.elementType=l.elementType,a.type=l.type,a.stateNode=l.stateNode,a.alternate=l,l.alternate=a):(a.pendingProps=t,a.type=l.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=l.flags&65011712,a.childLanes=l.childLanes,a.lanes=l.lanes,a.child=l.child,a.memoizedProps=l.memoizedProps,a.memoizedState=l.memoizedState,a.updateQueue=l.updateQueue,t=l.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=l.sibling,a.index=l.index,a.ref=l.ref,a.refCleanup=l.refCleanup,a}function Kd(l,t){l.flags&=65011714;var a=l.alternate;return a===null?(l.childLanes=0,l.lanes=t,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=a.childLanes,l.lanes=a.lanes,l.child=a.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=a.memoizedProps,l.memoizedState=a.memoizedState,l.updateQueue=a.updateQueue,l.type=a.type,t=a.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),l}function eu(l,t,a,e,n,u){var i=0;if(e=l,typeof l==\"function\")rf(l)&&(i=1);else if(typeof l==\"string\")i=kv(l,a,mt.current)?26:l===\"html\"||l===\"head\"||l===\"body\"?27:5;else l:switch(l){case ic:return l=Yl(31,a,t,n),l.elementType=ic,l.lanes=u,l;case Va:return ha(a.children,n,u,t);case sd:i=8,n|=24;break;case ec:return l=Yl(12,a,t,n|2),l.elementType=ec,l.lanes=u,l;case nc:return l=Yl(13,a,t,n),l.elementType=nc,l.lanes=u,l;case uc:return l=Yl(19,a,t,n),l.elementType=uc,l.lanes=u,l;default:if(typeof l==\"object\"&&l!==null)switch(l.$$typeof){case Tt:i=10;break l;case dd:i=9;break l;case Ic:i=11;break l;case Pc:i=14;break l;case Yt:i=16,e=null;break l}i=29,a=Error(p(130,l===null?\"null\":typeof l,\"\")),e=null}return t=Yl(i,a,t,n),t.elementType=l,t.type=e,t.lanes=u,t}function ha(l,t,a,e){return l=Yl(7,l,e,t),l.lanes=a,l}function Bi(l,t,a){return l=Yl(6,l,null,t),l.lanes=a,l}function Jd(l){var t=Yl(18,null,null,0);return t.stateNode=l,t}function qi(l,t,a){return t=Yl(4,l.children!==null?l.children:[],l.key,t),t.lanes=a,t.stateNode={containerInfo:l.containerInfo,pendingChildren:null,implementation:l.implementation},t}var as=new WeakMap;function Fl(l,t){if(typeof l==\"object\"&&l!==null){var a=as.get(l);return a!==void 0?a:(t={value:l,source:t,stack:Yo(t)},as.set(l,t),t)}return{value:l,source:t,stack:Yo(t)}}var Ia=[],Pa=0,zu=null,un=0,kl=[],Wl=0,ea=null,ot=1,st=\"\";function zt(l,t){Ia[Pa++]=un,Ia[Pa++]=zu,zu=l,un=t}function wd(l,t,a){kl[Wl++]=ot,kl[Wl++]=st,kl[Wl++]=ea,ea=l;var e=ot;l=st;var n=32-jl(e)-1;e&=~(1<<n),a+=1;var u=32-jl(t)+n;if(30<u){var i=n-n%5;u=(e&(1<<i)-1).toString(32),e>>=i,n-=i,ot=1<<32-jl(t)+n|a<<n|e,st=u+l}else ot=1<<u|a<<n|e,st=l}function vf(l){l.return!==null&&(zt(l,1),wd(l,1,0))}function yf(l){for(;l===zu;)zu=Ia[--Pa],Ia[Pa]=null,un=Ia[--Pa],Ia[Pa]=null;for(;l===ea;)ea=kl[--Wl],kl[Wl]=null,st=kl[--Wl],kl[Wl]=null,ot=kl[--Wl],kl[Wl]=null}function kd(l,t){kl[Wl++]=ot,kl[Wl++]=st,kl[Wl++]=ea,ot=t.id,st=t.overflow,ea=l}var gl=null,k=null,Y=!1,Wt=null,Il=!1,Sc=Error(p(519));function na(l){var t=Error(p(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?\"text\":\"HTML\",\"\"));throw cn(Fl(t,l)),Sc}function es(l){var t=l.stateNode,a=l.type,e=l.memoizedProps;switch(t[hl]=l,t[Cl]=e,a){case\"dialog\":H(\"cancel\",t),H(\"close\",t);break;case\"iframe\":case\"object\":case\"embed\":H(\"load\",t);break;case\"video\":case\"audio\":for(a=0;a<dn.length;a++)H(dn[a],t);break;case\"source\":H(\"error\",t);break;case\"img\":case\"image\":case\"link\":H(\"error\",t),H(\"load\",t);break;case\"details\":H(\"toggle\",t);break;case\"input\":H(\"invalid\",t),Nd(t,e.value,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name,!0);break;case\"select\":H(\"invalid\",t);break;case\"textarea\":H(\"invalid\",t),Od(t,e.value,e.defaultValue,e.children)}a=e.children,typeof a!=\"string\"&&typeof a!=\"number\"&&typeof a!=\"bigint\"||t.textContent===\"\"+a||e.suppressHydrationWarning===!0||Dm(t.textContent,a)?(e.popover!=null&&(H(\"beforetoggle\",t),H(\"toggle\",t)),e.onScroll!=null&&H(\"scroll\",t),e.onScrollEnd!=null&&H(\"scrollend\",t),e.onClick!=null&&(t.onclick=Nt),t=!0):t=!1,t||na(l,!0)}function ns(l){for(gl=l.return;gl;)switch(gl.tag){case 5:case 31:case 13:Il=!1;return;case 27:case 3:Il=!0;return;default:gl=gl.return}}function Qa(l){if(l!==gl)return!1;if(!Y)return ns(l),Y=!0,!1;var t=l.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=l.type,a=!(a!==\"form\"&&a!==\"button\")||Kc(l.type,l.memoizedProps)),a=!a),a&&k&&na(l),ns(l),t===13){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(p(317));k=Js(l)}else if(t===31){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(p(317));k=Js(l)}else t===27?(t=k,fa(l.type)?(l=Wc,Wc=null,k=l):k=t):k=gl?lt(l.stateNode.nextSibling):null;return!0}function Sa(){k=gl=null,Y=!1}function Yi(){var l=Wt;return l!==null&&(Dl===null?Dl=l:Dl.push.apply(Dl,l),Wt=null),l}function cn(l){Wt===null?Wt=[l]:Wt.push(l)}var zc=rt(null),_a=null,At=null;function Qt(l,t,a){K(zc,t._currentValue),t._currentValue=a}function Mt(l){l._currentValue=zc.current,ml(zc)}function Ec(l,t,a){for(;l!==null;){var e=l.alternate;if((l.childLanes&t)!==t?(l.childLanes|=t,e!==null&&(e.childLanes|=t)):e!==null&&(e.childLanes&t)!==t&&(e.childLanes|=t),l===a)break;l=l.return}}function Tc(l,t,a,e){var n=l.child;for(n!==null&&(n.return=l);n!==null;){var u=n.dependencies;if(u!==null){var i=n.child;u=u.firstContext;l:for(;u!==null;){var c=u;u=n;for(var f=0;f<t.length;f++)if(c.context===t[f]){u.lanes|=a,c=u.alternate,c!==null&&(c.lanes|=a),Ec(u.return,a,l),e||(i=null);break l}u=c.next}}else if(n.tag===18){if(i=n.return,i===null)throw Error(p(341));i.lanes|=a,u=i.alternate,u!==null&&(u.lanes|=a),Ec(i,a,l),i=null}else i=n.child;if(i!==null)i.return=n;else for(i=n;i!==null;){if(i===l){i=null;break}if(n=i.sibling,n!==null){n.return=i.return,i=n;break}i=i.return}n=i}}function ze(l,t,a,e){l=null;for(var n=t,u=!1;n!==null;){if(!u){if((n.flags&524288)!==0)u=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var i=n.alternate;if(i===null)throw Error(p(387));if(i=i.memoizedProps,i!==null){var c=n.type;Vl(n.pendingProps.value,i.value)||(l!==null?l.push(c):l=[c])}}else if(n===vu.current){if(i=n.alternate,i===null)throw Error(p(387));i.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(l!==null?l.push(rn):l=[rn])}n=n.return}l!==null&&Tc(t,l,a,e),t.flags|=262144}function Eu(l){for(l=l.firstContext;l!==null;){if(!Vl(l.context._currentValue,l.memoizedValue))return!0;l=l.next}return!1}function za(l){_a=l,At=null,l=l.dependencies,l!==null&&(l.firstContext=null)}function bl(l){return Wd(_a,l)}function Vn(l,t){return _a===null&&za(l),Wd(l,t)}function Wd(l,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},At===null){if(l===null)throw Error(p(308));At=t,l.dependencies={lanes:0,firstContext:t},l.flags|=524288}else At=At.next=t;return a}var Jr=typeof AbortController<\"u\"?AbortController:function(){var l=[],t=this.signal={aborted:!1,addEventListener:function(a,e){l.push(e)}};this.abort=function(){t.aborted=!0,l.forEach(function(a){return a()})}},wr=fl.unstable_scheduleCallback,kr=fl.unstable_NormalPriority,ul={$$typeof:Tt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function hf(){return{controller:new Jr,data:new Map,refCount:0}}function En(l){l.refCount--,l.refCount===0&&wr(kr,function(){l.controller.abort()})}var Ke=null,Nc=0,de=0,ne=null;function Wr(l,t){if(Ke===null){var a=Ke=[];Nc=0,de=jf(),ne={status:\"pending\",value:void 0,then:function(e){a.push(e)}}}return Nc++,t.then(us,us),t}function us(){if(--Nc===0&&Ke!==null){ne!==null&&(ne.status=\"fulfilled\");var l=Ke;Ke=null,de=0,ne=null;for(var t=0;t<l.length;t++)(0,l[t])()}}function $r(l,t){var a=[],e={status:\"pending\",value:null,reason:null,then:function(n){a.push(n)}};return l.then(function(){e.status=\"fulfilled\",e.value=t;for(var n=0;n<a.length;n++)(0,a[n])(t)},function(n){for(e.status=\"rejected\",e.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),e}var is=x.S;x.S=function(l,t){om=Ql(),typeof t==\"object\"&&t!==null&&typeof t.then==\"function\"&&Wr(l,t),is!==null&&is(l,t)};var ga=rt(null);function gf(){var l=ga.current;return l!==null?l:L.pooledCache}function nu(l,t){t===null?K(ga,ga.current):K(ga,t.pool)}function $d(){var l=gf();return l===null?null:{parent:ul._currentValue,pool:l}}var Ee=Error(p(460)),bf=Error(p(474)),Wu=Error(p(542)),Tu={then:function(){}};function cs(l){return l=l.status,l===\"fulfilled\"||l===\"rejected\"}function Fd(l,t,a){switch(a=l[a],a===void 0?l.push(t):a!==t&&(t.then(Nt,Nt),t=a),t.status){case\"fulfilled\":return t.value;case\"rejected\":throw l=t.reason,os(l),l;default:if(typeof t.status==\"string\")t.then(Nt,Nt);else{if(l=L,l!==null&&100<l.shellSuspendCounter)throw Error(p(482));l=t,l.status=\"pending\",l.then(function(e){if(t.status===\"pending\"){var n=t;n.status=\"fulfilled\",n.value=e}},function(e){if(t.status===\"pending\"){var n=t;n.status=\"rejected\",n.reason=e}})}switch(t.status){case\"fulfilled\":return t.value;case\"rejected\":throw l=t.reason,os(l),l}throw ba=t,Ee}}function ra(l){try{var t=l._init;return t(l._payload)}catch(a){throw a!==null&&typeof a==\"object\"&&typeof a.then==\"function\"?(ba=a,Ee):a}}var ba=null;function fs(){if(ba===null)throw Error(p(459));var l=ba;return ba=null,l}function os(l){if(l===Ee||l===Wu)throw Error(p(483))}var ue=null,fn=0;function Ln(l){var t=fn;return fn+=1,ue===null&&(ue=[]),Fd(ue,l,t)}function Ce(l,t){t=t.props.ref,l.ref=t!==void 0?t:null}function Kn(l,t){throw t.$$typeof===q1?Error(p(525)):(l=Object.prototype.toString.call(t),Error(p(31,l===\"[object Object]\"?\"object with keys {\"+Object.keys(t).join(\", \")+\"}\":l)))}function Id(l){function t(r,s){if(l){var h=r.deletions;h===null?(r.deletions=[s],r.flags|=16):h.push(s)}}function a(r,s){if(!l)return null;for(;s!==null;)t(r,s),s=s.sibling;return null}function e(r){for(var s=new Map;r!==null;)r.key!==null?s.set(r.key,r):s.set(r.index,r),r=r.sibling;return s}function n(r,s){return r=Ot(r,s),r.index=0,r.sibling=null,r}function u(r,s,h){return r.index=h,l?(h=r.alternate,h!==null?(h=h.index,h<s?(r.flags|=67108866,s):h):(r.flags|=67108866,s)):(r.flags|=1048576,s)}function i(r){return l&&r.alternate===null&&(r.flags|=67108866),r}function c(r,s,h,b){return s===null||s.tag!==6?(s=Bi(h,r.mode,b),s.return=r,s):(s=n(s,h),s.return=r,s)}function f(r,s,h,b){var O=h.type;return O===Va?y(r,s,h.props.children,b,h.key):s!==null&&(s.elementType===O||typeof O==\"object\"&&O!==null&&O.$$typeof===Yt&&ra(O)===s.type)?(s=n(s,h.props),Ce(s,h),s.return=r,s):(s=eu(h.type,h.key,h.props,null,r.mode,b),Ce(s,h),s.return=r,s)}function o(r,s,h,b){return s===null||s.tag!==4||s.stateNode.containerInfo!==h.containerInfo||s.stateNode.implementation!==h.implementation?(s=qi(h,r.mode,b),s.return=r,s):(s=n(s,h.children||[]),s.return=r,s)}function y(r,s,h,b,O){return s===null||s.tag!==7?(s=ha(h,r.mode,b,O),s.return=r,s):(s=n(s,h),s.return=r,s)}function g(r,s,h){if(typeof s==\"string\"&&s!==\"\"||typeof s==\"number\"||typeof s==\"bigint\")return s=Bi(\"\"+s,r.mode,h),s.return=r,s;if(typeof s==\"object\"&&s!==null){switch(s.$$typeof){case Bn:return h=eu(s.type,s.key,s.props,null,r.mode,h),Ce(h,s),h.return=r,h;case Ye:return s=qi(s,r.mode,h),s.return=r,s;case Yt:return s=ra(s),g(r,s,h)}if(Ge(s)||De(s))return s=ha(s,r.mode,h,null),s.return=r,s;if(typeof s.then==\"function\")return g(r,Ln(s),h);if(s.$$typeof===Tt)return g(r,Vn(r,s),h);Kn(r,s)}return null}function d(r,s,h,b){var O=s!==null?s.key:null;if(typeof h==\"string\"&&h!==\"\"||typeof h==\"number\"||typeof h==\"bigint\")return O!==null?null:c(r,s,\"\"+h,b);if(typeof h==\"object\"&&h!==null){switch(h.$$typeof){case Bn:return h.key===O?f(r,s,h,b):null;case Ye:return h.key===O?o(r,s,h,b):null;case Yt:return h=ra(h),d(r,s,h,b)}if(Ge(h)||De(h))return O!==null?null:y(r,s,h,b,null);if(typeof h.then==\"function\")return d(r,s,Ln(h),b);if(h.$$typeof===Tt)return d(r,s,Vn(r,h),b);Kn(r,h)}return null}function m(r,s,h,b,O){if(typeof b==\"string\"&&b!==\"\"||typeof b==\"number\"||typeof b==\"bigint\")return r=r.get(h)||null,c(s,r,\"\"+b,O);if(typeof b==\"object\"&&b!==null){switch(b.$$typeof){case Bn:return r=r.get(b.key===null?h:b.key)||null,f(s,r,b,O);case Ye:return r=r.get(b.key===null?h:b.key)||null,o(s,r,b,O);case Yt:return b=ra(b),m(r,s,h,b,O)}if(Ge(b)||De(b))return r=r.get(h)||null,y(s,r,b,O,null);if(typeof b.then==\"function\")return m(r,s,h,Ln(b),O);if(b.$$typeof===Tt)return m(r,s,h,Vn(s,b),O);Kn(s,b)}return null}function S(r,s,h,b){for(var O=null,C=null,T=s,z=s=0,N=null;T!==null&&z<h.length;z++){T.index>z?(N=T,T=null):N=T.sibling;var M=d(r,T,h[z],b);if(M===null){T===null&&(T=N);break}l&&T&&M.alternate===null&&t(r,T),s=u(M,s,z),C===null?O=M:C.sibling=M,C=M,T=N}if(z===h.length)return a(r,T),Y&&zt(r,z),O;if(T===null){for(;z<h.length;z++)T=g(r,h[z],b),T!==null&&(s=u(T,s,z),C===null?O=T:C.sibling=T,C=T);return Y&&zt(r,z),O}for(T=e(T);z<h.length;z++)N=m(T,r,z,h[z],b),N!==null&&(l&&N.alternate!==null&&T.delete(N.key===null?z:N.key),s=u(N,s,z),C===null?O=N:C.sibling=N,C=N);return l&&T.forEach(function(Sl){return t(r,Sl)}),Y&&zt(r,z),O}function A(r,s,h,b){if(h==null)throw Error(p(151));for(var O=null,C=null,T=s,z=s=0,N=null,M=h.next();T!==null&&!M.done;z++,M=h.next()){T.index>z?(N=T,T=null):N=T.sibling;var Sl=d(r,T,M.value,b);if(Sl===null){T===null&&(T=N);break}l&&T&&Sl.alternate===null&&t(r,T),s=u(Sl,s,z),C===null?O=Sl:C.sibling=Sl,C=Sl,T=N}if(M.done)return a(r,T),Y&&zt(r,z),O;if(T===null){for(;!M.done;z++,M=h.next())M=g(r,M.value,b),M!==null&&(s=u(M,s,z),C===null?O=M:C.sibling=M,C=M);return Y&&zt(r,z),O}for(T=e(T);!M.done;z++,M=h.next())M=m(T,r,z,M.value,b),M!==null&&(l&&M.alternate!==null&&T.delete(M.key===null?z:M.key),s=u(M,s,z),C===null?O=M:C.sibling=M,C=M);return l&&T.forEach(function(Rl){return t(r,Rl)}),Y&&zt(r,z),O}function q(r,s,h,b){if(typeof h==\"object\"&&h!==null&&h.type===Va&&h.key===null&&(h=h.props.children),typeof h==\"object\"&&h!==null){switch(h.$$typeof){case Bn:l:{for(var O=h.key;s!==null;){if(s.key===O){if(O=h.type,O===Va){if(s.tag===7){a(r,s.sibling),b=n(s,h.props.children),b.return=r,r=b;break l}}else if(s.elementType===O||typeof O==\"object\"&&O!==null&&O.$$typeof===Yt&&ra(O)===s.type){a(r,s.sibling),b=n(s,h.props),Ce(b,h),b.return=r,r=b;break l}a(r,s);break}else t(r,s);s=s.sibling}h.type===Va?(b=ha(h.props.children,r.mode,b,h.key),b.return=r,r=b):(b=eu(h.type,h.key,h.props,null,r.mode,b),Ce(b,h),b.return=r,r=b)}return i(r);case Ye:l:{for(O=h.key;s!==null;){if(s.key===O)if(s.tag===4&&s.stateNode.containerInfo===h.containerInfo&&s.stateNode.implementation===h.implementation){a(r,s.sibling),b=n(s,h.children||[]),b.return=r,r=b;break l}else{a(r,s);break}else t(r,s);s=s.sibling}b=qi(h,r.mode,b),b.return=r,r=b}return i(r);case Yt:return h=ra(h),q(r,s,h,b)}if(Ge(h))return S(r,s,h,b);if(De(h)){if(O=De(h),typeof O!=\"function\")throw Error(p(150));return h=O.call(h),A(r,s,h,b)}if(typeof h.then==\"function\")return q(r,s,Ln(h),b);if(h.$$typeof===Tt)return q(r,s,Vn(r,h),b);Kn(r,h)}return typeof h==\"string\"&&h!==\"\"||typeof h==\"number\"||typeof h==\"bigint\"?(h=\"\"+h,s!==null&&s.tag===6?(a(r,s.sibling),b=n(s,h),b.return=r,r=b):(a(r,s),b=Bi(h,r.mode,b),b.return=r,r=b),i(r)):a(r,s)}return function(r,s,h,b){try{fn=0;var O=q(r,s,h,b);return ue=null,O}catch(T){if(T===Ee||T===Wu)throw T;var C=Yl(29,T,null,r.mode);return C.lanes=b,C.return=r,C}}}var Ea=Id(!0),Pd=Id(!1),Gt=!1;function pf(l){l.updateQueue={baseState:l.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ac(l,t){l=l.updateQueue,t.updateQueue===l&&(t.updateQueue={baseState:l.baseState,firstBaseUpdate:l.firstBaseUpdate,lastBaseUpdate:l.lastBaseUpdate,shared:l.shared,callbacks:null})}function $t(l){return{lane:l,tag:0,payload:null,callback:null,next:null}}function Ft(l,t,a){var e=l.updateQueue;if(e===null)return null;if(e=e.shared,(G&2)!==0){var n=e.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t,t=Su(l),Ld(l,null,a),t}return ku(l,e,t,a),Su(l)}function Je(l,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var e=t.lanes;e&=l.pendingLanes,a|=e,t.lanes=a,gd(l,a)}}function Gi(l,t){var a=l.updateQueue,e=l.alternate;if(e!==null&&(e=e.updateQueue,a===e)){var n=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var i={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?n=u=i:u=u.next=i,a=a.next}while(a!==null);u===null?n=u=t:u=u.next=t}else n=u=t;a={baseState:e.baseState,firstBaseUpdate:n,lastBaseUpdate:u,shared:e.shared,callbacks:e.callbacks},l.updateQueue=a;return}l=a.lastBaseUpdate,l===null?a.firstBaseUpdate=t:l.next=t,a.lastBaseUpdate=t}var Oc=!1;function we(){if(Oc){var l=ne;if(l!==null)throw l}}function ke(l,t,a,e){Oc=!1;var n=l.updateQueue;Gt=!1;var u=n.firstBaseUpdate,i=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var f=c,o=f.next;f.next=null,i===null?u=o:i.next=o,i=f;var y=l.alternate;y!==null&&(y=y.updateQueue,c=y.lastBaseUpdate,c!==i&&(c===null?y.firstBaseUpdate=o:c.next=o,y.lastBaseUpdate=f))}if(u!==null){var g=n.baseState;i=0,y=o=f=null,c=u;do{var d=c.lane&-536870913,m=d!==c.lane;if(m?(B&d)===d:(e&d)===d){d!==0&&d===de&&(Oc=!0),y!==null&&(y=y.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});l:{var S=l,A=c;d=t;var q=a;switch(A.tag){case 1:if(S=A.payload,typeof S==\"function\"){g=S.call(q,g,d);break l}g=S;break l;case 3:S.flags=S.flags&-65537|128;case 0:if(S=A.payload,d=typeof S==\"function\"?S.call(q,g,d):S,d==null)break l;g=W({},g,d);break l;case 2:Gt=!0}}d=c.callback,d!==null&&(l.flags|=64,m&&(l.flags|=8192),m=n.callbacks,m===null?n.callbacks=[d]:m.push(d))}else m={lane:d,tag:c.tag,payload:c.payload,callback:c.callback,next:null},y===null?(o=y=m,f=g):y=y.next=m,i|=d;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;m=c,c=m.next,m.next=null,n.lastBaseUpdate=m,n.shared.pending=null}}while(!0);y===null&&(f=g),n.baseState=f,n.firstBaseUpdate=o,n.lastBaseUpdate=y,u===null&&(n.shared.lanes=0),ia|=i,l.lanes=i,l.memoizedState=g}}function l0(l,t){if(typeof l!=\"function\")throw Error(p(191,l));l.call(t)}function t0(l,t){var a=l.callbacks;if(a!==null)for(l.callbacks=null,l=0;l<a.length;l++)l0(a[l],t)}var me=rt(null),Nu=rt(0);function ss(l,t){l=Ht,K(Nu,l),K(me,t),Ht=l|t.baseLanes}function Mc(){K(Nu,Ht),K(me,me.current)}function Sf(){Ht=Nu.current,ml(me),ml(Nu)}var Ll=rt(null),Pl=null;function Xt(l){var t=l.alternate;K(tl,tl.current&1),K(Ll,l),Pl===null&&(t===null||me.current!==null||t.memoizedState!==null)&&(Pl=l)}function xc(l){K(tl,tl.current),K(Ll,l),Pl===null&&(Pl=l)}function a0(l){l.tag===22?(K(tl,tl.current),K(Ll,l),Pl===null&&(Pl=l)):jt(l)}function jt(){K(tl,tl.current),K(Ll,Ll.current)}function ql(l){ml(Ll),Pl===l&&(Pl=null),ml(tl)}var tl=rt(0);function Au(l){for(var t=l;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||wc(a)||kc(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===\"forwards\"||t.memoizedProps.revealOrder===\"backwards\"||t.memoizedProps.revealOrder===\"unstable_legacy-backwards\"||t.memoizedProps.revealOrder===\"together\")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Dt=0,D=null,V=null,el=null,Ou=!1,ie=!1,Ta=!1,Mu=0,on=0,ce=null,Fr=0;function I(){throw Error(p(321))}function zf(l,t){if(t===null)return!1;for(var a=0;a<t.length&&a<l.length;a++)if(!Vl(l[a],t[a]))return!1;return!0}function Ef(l,t,a,e,n,u){return Dt=u,D=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,x.H=l===null||l.memoizedState===null?H0:Hf,Ta=!1,u=a(e,n),Ta=!1,ie&&(u=n0(t,a,e,n)),e0(l),u}function e0(l){x.H=sn;var t=V!==null&&V.next!==null;if(Dt=0,el=V=D=null,Ou=!1,on=0,ce=null,t)throw Error(p(300));l===null||il||(l=l.dependencies,l!==null&&Eu(l)&&(il=!0))}function n0(l,t,a,e){D=l;var n=0;do{if(ie&&(ce=null),on=0,ie=!1,25<=n)throw Error(p(301));if(n+=1,el=V=null,l.updateQueue!=null){var u=l.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}x.H=R0,u=t(a,e)}while(ie);return u}function Ir(){var l=x.H,t=l.useState()[0];return t=typeof t.then==\"function\"?Tn(t):t,l=l.useState()[0],(V!==null?V.memoizedState:null)!==l&&(D.flags|=1024),t}function Tf(){var l=Mu!==0;return Mu=0,l}function Nf(l,t,a){t.updateQueue=l.updateQueue,t.flags&=-2053,l.lanes&=~a}function Af(l){if(Ou){for(l=l.memoizedState;l!==null;){var t=l.queue;t!==null&&(t.pending=null),l=l.next}Ou=!1}Dt=0,el=V=D=null,ie=!1,on=Mu=0,ce=null}function Nl(){var l={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return el===null?D.memoizedState=el=l:el=el.next=l,el}function al(){if(V===null){var l=D.alternate;l=l!==null?l.memoizedState:null}else l=V.next;var t=el===null?D.memoizedState:el.next;if(t!==null)el=t,V=l;else{if(l===null)throw D.alternate===null?Error(p(467)):Error(p(310));V=l,l={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},el===null?D.memoizedState=el=l:el=el.next=l}return el}function $u(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Tn(l){var t=on;return on+=1,ce===null&&(ce=[]),l=Fd(ce,l,t),t=D,(el===null?t.memoizedState:el.next)===null&&(t=t.alternate,x.H=t===null||t.memoizedState===null?H0:Hf),l}function Fu(l){if(l!==null&&typeof l==\"object\"){if(typeof l.then==\"function\")return Tn(l);if(l.$$typeof===Tt)return bl(l)}throw Error(p(438,String(l)))}function Of(l){var t=null,a=D.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var e=D.alternate;e!==null&&(e=e.updateQueue,e!==null&&(e=e.memoCache,e!=null&&(t={data:e.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=$u(),D.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(l),e=0;e<l;e++)a[e]=Y1;return t.index++,a}function Ut(l,t){return typeof t==\"function\"?t(l):t}function uu(l){var t=al();return Mf(t,V,l)}function Mf(l,t,a){var e=l.queue;if(e===null)throw Error(p(311));e.lastRenderedReducer=a;var n=l.baseQueue,u=e.pending;if(u!==null){if(n!==null){var i=n.next;n.next=u.next,u.next=i}t.baseQueue=n=u,e.pending=null}if(u=l.baseState,n===null)l.memoizedState=u;else{t=n.next;var c=i=null,f=null,o=t,y=!1;do{var g=o.lane&-536870913;if(g!==o.lane?(B&g)===g:(Dt&g)===g){var d=o.revertLane;if(d===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),g===de&&(y=!0);else if((Dt&d)===d){o=o.next,d===de&&(y=!0);continue}else g={lane:0,revertLane:o.revertLane,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},f===null?(c=f=g,i=u):f=f.next=g,D.lanes|=d,ia|=d;g=o.action,Ta&&a(u,g),u=o.hasEagerState?o.eagerState:a(u,g)}else d={lane:g,revertLane:o.revertLane,gesture:o.gesture,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},f===null?(c=f=d,i=u):f=f.next=d,D.lanes|=g,ia|=g;o=o.next}while(o!==null&&o!==t);if(f===null?i=u:f.next=c,!Vl(u,l.memoizedState)&&(il=!0,y&&(a=ne,a!==null)))throw a;l.memoizedState=u,l.baseState=i,l.baseQueue=f,e.lastRenderedState=u}return n===null&&(e.lanes=0),[l.memoizedState,e.dispatch]}function Qi(l){var t=al(),a=t.queue;if(a===null)throw Error(p(311));a.lastRenderedReducer=l;var e=a.dispatch,n=a.pending,u=t.memoizedState;if(n!==null){a.pending=null;var i=n=n.next;do u=l(u,i.action),i=i.next;while(i!==n);Vl(u,t.memoizedState)||(il=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),a.lastRenderedState=u}return[u,e]}function u0(l,t,a){var e=D,n=al(),u=Y;if(u){if(a===void 0)throw Error(p(407));a=a()}else a=t();var i=!Vl((V||n).memoizedState,a);if(i&&(n.memoizedState=a,il=!0),n=n.queue,xf(f0.bind(null,e,n,l),[l]),n.getSnapshot!==t||i||el!==null&&el.memoizedState.tag&1){if(e.flags|=2048,re(9,{destroy:void 0},c0.bind(null,e,n,a,t),null),L===null)throw Error(p(349));u||(Dt&127)!==0||i0(e,t,a)}return a}function i0(l,t,a){l.flags|=16384,l={getSnapshot:t,value:a},t=D.updateQueue,t===null?(t=$u(),D.updateQueue=t,t.stores=[l]):(a=t.stores,a===null?t.stores=[l]:a.push(l))}function c0(l,t,a,e){t.value=a,t.getSnapshot=e,o0(t)&&s0(l)}function f0(l,t,a){return a(function(){o0(t)&&s0(l)})}function o0(l){var t=l.getSnapshot;l=l.value;try{var a=t();return!Vl(l,a)}catch{return!0}}function s0(l){var t=xa(l,2);t!==null&&Ul(t,l,2)}function _c(l){var t=Nl();if(typeof l==\"function\"){var a=l;if(l=a(),Ta){Vt(!0);try{a()}finally{Vt(!1)}}}return t.memoizedState=t.baseState=l,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ut,lastRenderedState:l},t}function d0(l,t,a,e){return l.baseState=a,Mf(l,V,typeof e==\"function\"?e:Ut)}function Pr(l,t,a,e,n){if(Pu(l))throw Error(p(485));if(l=t.action,l!==null){var u={payload:n,action:l,next:null,isTransition:!0,status:\"pending\",value:null,reason:null,listeners:[],then:function(i){u.listeners.push(i)}};x.T!==null?a(!0):u.isTransition=!1,e(u),a=t.pending,a===null?(u.next=t.pending=u,m0(t,u)):(u.next=a.next,t.pending=a.next=u)}}function m0(l,t){var a=t.action,e=t.payload,n=l.state;if(t.isTransition){var u=x.T,i={};x.T=i;try{var c=a(n,e),f=x.S;f!==null&&f(i,c),ds(l,t,c)}catch(o){Dc(l,t,o)}finally{u!==null&&i.types!==null&&(u.types=i.types),x.T=u}}else try{u=a(n,e),ds(l,t,u)}catch(o){Dc(l,t,o)}}function ds(l,t,a){a!==null&&typeof a==\"object\"&&typeof a.then==\"function\"?a.then(function(e){ms(l,t,e)},function(e){return Dc(l,t,e)}):ms(l,t,a)}function ms(l,t,a){t.status=\"fulfilled\",t.value=a,r0(t),l.state=a,t=l.pending,t!==null&&(a=t.next,a===t?l.pending=null:(a=a.next,t.next=a,m0(l,a)))}function Dc(l,t,a){var e=l.pending;if(l.pending=null,e!==null){e=e.next;do t.status=\"rejected\",t.reason=a,r0(t),t=t.next;while(t!==e)}l.action=null}function r0(l){l=l.listeners;for(var t=0;t<l.length;t++)(0,l[t])()}function v0(l,t){return t}function rs(l,t){if(Y){var a=L.formState;if(a!==null){l:{var e=D;if(Y){if(k){t:{for(var n=k,u=Il;n.nodeType!==8;){if(!u){n=null;break t}if(n=lt(n.nextSibling),n===null){n=null;break t}}u=n.data,n=u===\"F!\"||u===\"F\"?n:null}if(n){k=lt(n.nextSibling),e=n.data===\"F!\";break l}}na(e)}e=!1}e&&(t=a[0])}}return a=Nl(),a.memoizedState=a.baseState=t,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:v0,lastRenderedState:t},a.queue=e,a=D0.bind(null,D,e),e.dispatch=a,e=_c(!1),u=Cf.bind(null,D,!1,e.queue),e=Nl(),n={state:t,dispatch:null,action:l,pending:null},e.queue=n,a=Pr.bind(null,D,n,u,a),n.dispatch=a,e.memoizedState=l,[t,a,!1]}function vs(l){var t=al();return y0(t,V,l)}function y0(l,t,a){if(t=Mf(l,t,v0)[0],l=uu(Ut)[0],typeof t==\"object\"&&t!==null&&typeof t.then==\"function\")try{var e=Tn(t)}catch(i){throw i===Ee?Wu:i}else e=t;t=al();var n=t.queue,u=n.dispatch;return a!==t.memoizedState&&(D.flags|=2048,re(9,{destroy:void 0},lv.bind(null,n,a),null)),[e,u,l]}function lv(l,t){l.action=t}function ys(l){var t=al(),a=V;if(a!==null)return y0(t,a,l);al(),t=t.memoizedState,a=al();var e=a.queue.dispatch;return a.memoizedState=l,[t,e,!1]}function re(l,t,a,e){return l={tag:l,create:a,deps:e,inst:t,next:null},t=D.updateQueue,t===null&&(t=$u(),D.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=l.next=l:(e=a.next,a.next=l,l.next=e,t.lastEffect=l),l}function h0(){return al().memoizedState}function iu(l,t,a,e){var n=Nl();D.flags|=l,n.memoizedState=re(1|t,{destroy:void 0},a,e===void 0?null:e)}function Iu(l,t,a,e){var n=al();e=e===void 0?null:e;var u=n.memoizedState.inst;V!==null&&e!==null&&zf(e,V.memoizedState.deps)?n.memoizedState=re(t,u,a,e):(D.flags|=l,n.memoizedState=re(1|t,u,a,e))}function hs(l,t){iu(8390656,8,l,t)}function xf(l,t){Iu(2048,8,l,t)}function tv(l){D.flags|=4;var t=D.updateQueue;if(t===null)t=$u(),D.updateQueue=t,t.events=[l];else{var a=t.events;a===null?t.events=[l]:a.push(l)}}function g0(l){var t=al().memoizedState;return tv({ref:t,nextImpl:l}),function(){if((G&2)!==0)throw Error(p(440));return t.impl.apply(void 0,arguments)}}function b0(l,t){return Iu(4,2,l,t)}function p0(l,t){return Iu(4,4,l,t)}function S0(l,t){if(typeof t==\"function\"){l=l();var a=t(l);return function(){typeof a==\"function\"?a():t(null)}}if(t!=null)return l=l(),t.current=l,function(){t.current=null}}function z0(l,t,a){a=a!=null?a.concat([l]):null,Iu(4,4,S0.bind(null,t,l),a)}function _f(){}function E0(l,t){var a=al();t=t===void 0?null:t;var e=a.memoizedState;return t!==null&&zf(t,e[1])?e[0]:(a.memoizedState=[l,t],l)}function T0(l,t){var a=al();t=t===void 0?null:t;var e=a.memoizedState;if(t!==null&&zf(t,e[1]))return e[0];if(e=l(),Ta){Vt(!0);try{l()}finally{Vt(!1)}}return a.memoizedState=[e,t],e}function Df(l,t,a){return a===void 0||(Dt&1073741824)!==0&&(B&261930)===0?l.memoizedState=t:(l.memoizedState=a,l=dm(),D.lanes|=l,ia|=l,a)}function N0(l,t,a,e){return Vl(a,t)?a:me.current!==null?(l=Df(l,a,e),Vl(l,t)||(il=!0),l):(Dt&42)===0||(Dt&1073741824)!==0&&(B&261930)===0?(il=!0,l.memoizedState=a):(l=dm(),D.lanes|=l,ia|=l,t)}function A0(l,t,a,e,n){var u=Q.p;Q.p=u!==0&&8>u?u:8;var i=x.T,c={};x.T=c,Cf(l,!1,t,a);try{var f=n(),o=x.S;if(o!==null&&o(c,f),f!==null&&typeof f==\"object\"&&typeof f.then==\"function\"){var y=$r(f,e);We(l,t,y,Zl(l))}else We(l,t,e,Zl(l))}catch(g){We(l,t,{then:function(){},status:\"rejected\",reason:g},Zl())}finally{Q.p=u,i!==null&&c.types!==null&&(i.types=c.types),x.T=i}}function av(){}function Uc(l,t,a,e){if(l.tag!==5)throw Error(p(476));var n=O0(l).queue;A0(l,n,t,ya,a===null?av:function(){return M0(l),a(e)})}function O0(l){var t=l.memoizedState;if(t!==null)return t;t={memoizedState:ya,baseState:ya,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ut,lastRenderedState:ya},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ut,lastRenderedState:a},next:null},l.memoizedState=t,l=l.alternate,l!==null&&(l.memoizedState=t),t}function M0(l){var t=O0(l);t.next===null&&(t=l.alternate.memoizedState),We(l,t.next.queue,{},Zl())}function Uf(){return bl(rn)}function x0(){return al().memoizedState}function _0(){return al().memoizedState}function ev(l){for(var t=l.return;t!==null;){switch(t.tag){case 24:case 3:var a=Zl();l=$t(a);var e=Ft(t,l,a);e!==null&&(Ul(e,t,a),Je(e,t,a)),t={cache:hf()},l.payload=t;return}t=t.return}}function nv(l,t,a){var e=Zl();a={lane:e,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Pu(l)?U0(t,a):(a=mf(l,t,a,e),a!==null&&(Ul(a,l,e),C0(a,t,e)))}function D0(l,t,a){var e=Zl();We(l,t,a,e)}function We(l,t,a,e){var n={lane:e,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Pu(l))U0(t,n);else{var u=l.alternate;if(l.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var i=t.lastRenderedState,c=u(i,a);if(n.hasEagerState=!0,n.eagerState=c,Vl(c,i))return ku(l,t,n,0),L===null&&wu(),!1}catch{}if(a=mf(l,t,n,e),a!==null)return Ul(a,l,e),C0(a,t,e),!0}return!1}function Cf(l,t,a,e){if(e={lane:2,revertLane:jf(),gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},Pu(l)){if(t)throw Error(p(479))}else t=mf(l,a,e,2),t!==null&&Ul(t,l,2)}function Pu(l){var t=l.alternate;return l===D||t!==null&&t===D}function U0(l,t){ie=Ou=!0;var a=l.pending;a===null?t.next=t:(t.next=a.next,a.next=t),l.pending=t}function C0(l,t,a){if((a&4194048)!==0){var e=t.lanes;e&=l.pendingLanes,a|=e,t.lanes=a,gd(l,a)}}var sn={readContext:bl,use:Fu,useCallback:I,useContext:I,useEffect:I,useImperativeHandle:I,useLayoutEffect:I,useInsertionEffect:I,useMemo:I,useReducer:I,useRef:I,useState:I,useDebugValue:I,useDeferredValue:I,useTransition:I,useSyncExternalStore:I,useId:I,useHostTransitionStatus:I,useFormState:I,useActionState:I,useOptimistic:I,useMemoCache:I,useCacheRefresh:I};sn.useEffectEvent=I;var H0={readContext:bl,use:Fu,useCallback:function(l,t){return Nl().memoizedState=[l,t===void 0?null:t],l},useContext:bl,useEffect:hs,useImperativeHandle:function(l,t,a){a=a!=null?a.concat([l]):null,iu(4194308,4,S0.bind(null,t,l),a)},useLayoutEffect:function(l,t){return iu(4194308,4,l,t)},useInsertionEffect:function(l,t){iu(4,2,l,t)},useMemo:function(l,t){var a=Nl();t=t===void 0?null:t;var e=l();if(Ta){Vt(!0);try{l()}finally{Vt(!1)}}return a.memoizedState=[e,t],e},useReducer:function(l,t,a){var e=Nl();if(a!==void 0){var n=a(t);if(Ta){Vt(!0);try{a(t)}finally{Vt(!1)}}}else n=t;return e.memoizedState=e.baseState=n,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:l,lastRenderedState:n},e.queue=l,l=l.dispatch=nv.bind(null,D,l),[e.memoizedState,l]},useRef:function(l){var t=Nl();return l={current:l},t.memoizedState=l},useState:function(l){l=_c(l);var t=l.queue,a=D0.bind(null,D,t);return t.dispatch=a,[l.memoizedState,a]},useDebugValue:_f,useDeferredValue:function(l,t){var a=Nl();return Df(a,l,t)},useTransition:function(){var l=_c(!1);return l=A0.bind(null,D,l.queue,!0,!1),Nl().memoizedState=l,[!1,l]},useSyncExternalStore:function(l,t,a){var e=D,n=Nl();if(Y){if(a===void 0)throw Error(p(407));a=a()}else{if(a=t(),L===null)throw Error(p(349));(B&127)!==0||i0(e,t,a)}n.memoizedState=a;var u={value:a,getSnapshot:t};return n.queue=u,hs(f0.bind(null,e,u,l),[l]),e.flags|=2048,re(9,{destroy:void 0},c0.bind(null,e,u,a,t),null),a},useId:function(){var l=Nl(),t=L.identifierPrefix;if(Y){var a=st,e=ot;a=(e&~(1<<32-jl(e)-1)).toString(32)+a,t=\"_\"+t+\"R_\"+a,a=Mu++,0<a&&(t+=\"H\"+a.toString(32)),t+=\"_\"}else a=Fr++,t=\"_\"+t+\"r_\"+a.toString(32)+\"_\";return l.memoizedState=t},useHostTransitionStatus:Uf,useFormState:rs,useActionState:rs,useOptimistic:function(l){var t=Nl();t.memoizedState=t.baseState=l;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Cf.bind(null,D,!0,a),a.dispatch=t,[l,t]},useMemoCache:Of,useCacheRefresh:function(){return Nl().memoizedState=ev.bind(null,D)},useEffectEvent:function(l){var t=Nl(),a={impl:l};return t.memoizedState=a,function(){if((G&2)!==0)throw Error(p(440));return a.impl.apply(void 0,arguments)}}},Hf={readContext:bl,use:Fu,useCallback:E0,useContext:bl,useEffect:xf,useImperativeHandle:z0,useInsertionEffect:b0,useLayoutEffect:p0,useMemo:T0,useReducer:uu,useRef:h0,useState:function(){return uu(Ut)},useDebugValue:_f,useDeferredValue:function(l,t){var a=al();return N0(a,V.memoizedState,l,t)},useTransition:function(){var l=uu(Ut)[0],t=al().memoizedState;return[typeof l==\"boolean\"?l:Tn(l),t]},useSyncExternalStore:u0,useId:x0,useHostTransitionStatus:Uf,useFormState:vs,useActionState:vs,useOptimistic:function(l,t){var a=al();return d0(a,V,l,t)},useMemoCache:Of,useCacheRefresh:_0};Hf.useEffectEvent=g0;var R0={readContext:bl,use:Fu,useCallback:E0,useContext:bl,useEffect:xf,useImperativeHandle:z0,useInsertionEffect:b0,useLayoutEffect:p0,useMemo:T0,useReducer:Qi,useRef:h0,useState:function(){return Qi(Ut)},useDebugValue:_f,useDeferredValue:function(l,t){var a=al();return V===null?Df(a,l,t):N0(a,V.memoizedState,l,t)},useTransition:function(){var l=Qi(Ut)[0],t=al().memoizedState;return[typeof l==\"boolean\"?l:Tn(l),t]},useSyncExternalStore:u0,useId:x0,useHostTransitionStatus:Uf,useFormState:ys,useActionState:ys,useOptimistic:function(l,t){var a=al();return V!==null?d0(a,V,l,t):(a.baseState=l,[l,a.queue.dispatch])},useMemoCache:Of,useCacheRefresh:_0};R0.useEffectEvent=g0;function Xi(l,t,a,e){t=l.memoizedState,a=a(e,t),a=a==null?t:W({},t,a),l.memoizedState=a,l.lanes===0&&(l.updateQueue.baseState=a)}var Cc={enqueueSetState:function(l,t,a){l=l._reactInternals;var e=Zl(),n=$t(e);n.payload=t,a!=null&&(n.callback=a),t=Ft(l,n,e),t!==null&&(Ul(t,l,e),Je(t,l,e))},enqueueReplaceState:function(l,t,a){l=l._reactInternals;var e=Zl(),n=$t(e);n.tag=1,n.payload=t,a!=null&&(n.callback=a),t=Ft(l,n,e),t!==null&&(Ul(t,l,e),Je(t,l,e))},enqueueForceUpdate:function(l,t){l=l._reactInternals;var a=Zl(),e=$t(a);e.tag=2,t!=null&&(e.callback=t),t=Ft(l,e,a),t!==null&&(Ul(t,l,a),Je(t,l,a))}};function gs(l,t,a,e,n,u,i){return l=l.stateNode,typeof l.shouldComponentUpdate==\"function\"?l.shouldComponentUpdate(e,u,i):t.prototype&&t.prototype.isPureReactComponent?!nn(a,e)||!nn(n,u):!0}function bs(l,t,a,e){l=t.state,typeof t.componentWillReceiveProps==\"function\"&&t.componentWillReceiveProps(a,e),typeof t.UNSAFE_componentWillReceiveProps==\"function\"&&t.UNSAFE_componentWillReceiveProps(a,e),t.state!==l&&Cc.enqueueReplaceState(t,t.state,null)}function Na(l,t){var a=t;if(\"ref\"in t){a={};for(var e in t)e!==\"ref\"&&(a[e]=t[e])}if(l=l.defaultProps){a===t&&(a=W({},a));for(var n in l)a[n]===void 0&&(a[n]=l[n])}return a}function B0(l){pu(l)}function q0(l){console.error(l)}function Y0(l){pu(l)}function xu(l,t){try{var a=l.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function ps(l,t,a){try{var e=l.onCaughtError;e(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function Hc(l,t,a){return a=$t(a),a.tag=3,a.payload={element:null},a.callback=function(){xu(l,t)},a}function G0(l){return l=$t(l),l.tag=3,l}function Q0(l,t,a,e){var n=a.type.getDerivedStateFromError;if(typeof n==\"function\"){var u=e.value;l.payload=function(){return n(u)},l.callback=function(){ps(t,a,e)}}var i=a.stateNode;i!==null&&typeof i.componentDidCatch==\"function\"&&(l.callback=function(){ps(t,a,e),typeof n!=\"function\"&&(It===null?It=new Set([this]):It.add(this));var c=e.stack;this.componentDidCatch(e.value,{componentStack:c!==null?c:\"\"})})}function uv(l,t,a,e,n){if(a.flags|=32768,e!==null&&typeof e==\"object\"&&typeof e.then==\"function\"){if(t=a.alternate,t!==null&&ze(t,a,n,!0),a=Ll.current,a!==null){switch(a.tag){case 31:case 13:return Pl===null?Hu():a.alternate===null&&P===0&&(P=3),a.flags&=-257,a.flags|=65536,a.lanes=n,e===Tu?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([e]):t.add(e),Fi(l,e,n)),!1;case 22:return a.flags|=65536,e===Tu?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([e])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([e]):a.add(e)),Fi(l,e,n)),!1}throw Error(p(435,a.tag))}return Fi(l,e,n),Hu(),!1}if(Y)return t=Ll.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,e!==Sc&&(l=Error(p(422),{cause:e}),cn(Fl(l,a)))):(e!==Sc&&(t=Error(p(423),{cause:e}),cn(Fl(t,a))),l=l.current.alternate,l.flags|=65536,n&=-n,l.lanes|=n,e=Fl(e,a),n=Hc(l.stateNode,e,n),Gi(l,n),P!==4&&(P=2)),!1;var u=Error(p(520),{cause:e});if(u=Fl(u,a),Ie===null?Ie=[u]:Ie.push(u),P!==4&&(P=2),t===null)return!0;e=Fl(e,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,l=n&-n,a.lanes|=l,l=Hc(a.stateNode,e,l),Gi(a,l),!1;case 1:if(t=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError==\"function\"||u!==null&&typeof u.componentDidCatch==\"function\"&&(It===null||!It.has(u))))return a.flags|=65536,n&=-n,a.lanes|=n,n=G0(n),Q0(n,l,a,e),Gi(a,n),!1}a=a.return}while(a!==null);return!1}var Rf=Error(p(461)),il=!1;function yl(l,t,a,e){t.child=l===null?Pd(t,null,a,e):Ea(t,l.child,a,e)}function Ss(l,t,a,e,n){a=a.render;var u=t.ref;if(\"ref\"in e){var i={};for(var c in e)c!==\"ref\"&&(i[c]=e[c])}else i=e;return za(t),e=Ef(l,t,a,i,u,n),c=Tf(),l!==null&&!il?(Nf(l,t,n),Ct(l,t,n)):(Y&&c&&vf(t),t.flags|=1,yl(l,t,e,n),t.child)}function zs(l,t,a,e,n){if(l===null){var u=a.type;return typeof u==\"function\"&&!rf(u)&&u.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=u,X0(l,t,u,e,n)):(l=eu(a.type,null,e,t,t.mode,n),l.ref=t.ref,l.return=t,t.child=l)}if(u=l.child,!Bf(l,n)){var i=u.memoizedProps;if(a=a.compare,a=a!==null?a:nn,a(i,e)&&l.ref===t.ref)return Ct(l,t,n)}return t.flags|=1,l=Ot(u,e),l.ref=t.ref,l.return=t,t.child=l}function X0(l,t,a,e,n){if(l!==null){var u=l.memoizedProps;if(nn(u,e)&&l.ref===t.ref)if(il=!1,t.pendingProps=e=u,Bf(l,n))(l.flags&131072)!==0&&(il=!0);else return t.lanes=l.lanes,Ct(l,t,n)}return Rc(l,t,a,e,n)}function j0(l,t,a,e){var n=e.children,u=l!==null?l.memoizedState:null;if(l===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.mode===\"hidden\"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,l!==null){for(e=t.child=l.child,n=0;e!==null;)n=n|e.lanes|e.childLanes,e=e.sibling;e=n&~u}else e=0,t.child=null;return Es(l,t,u,a,e)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},l!==null&&nu(t,u!==null?u.cachePool:null),u!==null?ss(t,u):Mc(),a0(t);else return e=t.lanes=536870912,Es(l,t,u!==null?u.baseLanes|a:a,a,e)}else u!==null?(nu(t,u.cachePool),ss(t,u),jt(t),t.memoizedState=null):(l!==null&&nu(t,null),Mc(),jt(t));return yl(l,t,n,a),t.child}function Xe(l,t){return l!==null&&l.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Es(l,t,a,e,n){var u=gf();return u=u===null?null:{parent:ul._currentValue,pool:u},t.memoizedState={baseLanes:a,cachePool:u},l!==null&&nu(t,null),Mc(),a0(t),l!==null&&ze(l,t,e,!0),t.childLanes=n,null}function cu(l,t){return t=_u({mode:t.mode,children:t.children},l.mode),t.ref=l.ref,l.child=t,t.return=l,t}function Ts(l,t,a){return Ea(t,l.child,null,a),l=cu(t,t.pendingProps),l.flags|=2,ql(t),t.memoizedState=null,l}function iv(l,t,a){var e=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,l===null){if(Y){if(e.mode===\"hidden\")return l=cu(t,e),t.lanes=536870912,Xe(null,l);if(xc(t),(l=k)?(l=Hm(l,Il),l=l!==null&&l.data===\"&\"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:ea!==null?{id:ot,overflow:st}:null,retryLane:536870912,hydrationErrors:null},a=Jd(l),a.return=t,t.child=a,gl=t,k=null)):l=null,l===null)throw na(t);return t.lanes=536870912,null}return cu(t,e)}var u=l.memoizedState;if(u!==null){var i=u.dehydrated;if(xc(t),n)if(t.flags&256)t.flags&=-257,t=Ts(l,t,a);else if(t.memoizedState!==null)t.child=l.child,t.flags|=128,t=null;else throw Error(p(558));else if(il||ze(l,t,a,!1),n=(a&l.childLanes)!==0,il||n){if(e=L,e!==null&&(i=bd(e,a),i!==0&&i!==u.retryLane))throw u.retryLane=i,xa(l,i),Ul(e,l,i),Rf;Hu(),t=Ts(l,t,a)}else l=u.treeContext,k=lt(i.nextSibling),gl=t,Y=!0,Wt=null,Il=!1,l!==null&&kd(t,l),t=cu(t,e),t.flags|=4096;return t}return l=Ot(l.child,{mode:e.mode,children:e.children}),l.ref=t.ref,t.child=l,l.return=t,l}function fu(l,t){var a=t.ref;if(a===null)l!==null&&l.ref!==null&&(t.flags|=4194816);else{if(typeof a!=\"function\"&&typeof a!=\"object\")throw Error(p(284));(l===null||l.ref!==a)&&(t.flags|=4194816)}}function Rc(l,t,a,e,n){return za(t),a=Ef(l,t,a,e,void 0,n),e=Tf(),l!==null&&!il?(Nf(l,t,n),Ct(l,t,n)):(Y&&e&&vf(t),t.flags|=1,yl(l,t,a,n),t.child)}function Ns(l,t,a,e,n,u){return za(t),t.updateQueue=null,a=n0(t,e,a,n),e0(l),e=Tf(),l!==null&&!il?(Nf(l,t,u),Ct(l,t,u)):(Y&&e&&vf(t),t.flags|=1,yl(l,t,a,u),t.child)}function As(l,t,a,e,n){if(za(t),t.stateNode===null){var u=Fa,i=a.contextType;typeof i==\"object\"&&i!==null&&(u=bl(i)),u=new a(e,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Cc,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=e,u.state=t.memoizedState,u.refs={},pf(t),i=a.contextType,u.context=typeof i==\"object\"&&i!==null?bl(i):Fa,u.state=t.memoizedState,i=a.getDerivedStateFromProps,typeof i==\"function\"&&(Xi(t,a,i,e),u.state=t.memoizedState),typeof a.getDerivedStateFromProps==\"function\"||typeof u.getSnapshotBeforeUpdate==\"function\"||typeof u.UNSAFE_componentWillMount!=\"function\"&&typeof u.componentWillMount!=\"function\"||(i=u.state,typeof u.componentWillMount==\"function\"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount==\"function\"&&u.UNSAFE_componentWillMount(),i!==u.state&&Cc.enqueueReplaceState(u,u.state,null),ke(t,e,u,n),we(),u.state=t.memoizedState),typeof u.componentDidMount==\"function\"&&(t.flags|=4194308),e=!0}else if(l===null){u=t.stateNode;var c=t.memoizedProps,f=Na(a,c);u.props=f;var o=u.context,y=a.contextType;i=Fa,typeof y==\"object\"&&y!==null&&(i=bl(y));var g=a.getDerivedStateFromProps;y=typeof g==\"function\"||typeof u.getSnapshotBeforeUpdate==\"function\",c=t.pendingProps!==c,y||typeof u.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof u.componentWillReceiveProps!=\"function\"||(c||o!==i)&&bs(t,u,e,i),Gt=!1;var d=t.memoizedState;u.state=d,ke(t,e,u,n),we(),o=t.memoizedState,c||d!==o||Gt?(typeof g==\"function\"&&(Xi(t,a,g,e),o=t.memoizedState),(f=Gt||gs(t,a,f,e,d,o,i))?(y||typeof u.UNSAFE_componentWillMount!=\"function\"&&typeof u.componentWillMount!=\"function\"||(typeof u.componentWillMount==\"function\"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount==\"function\"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount==\"function\"&&(t.flags|=4194308)):(typeof u.componentDidMount==\"function\"&&(t.flags|=4194308),t.memoizedProps=e,t.memoizedState=o),u.props=e,u.state=o,u.context=i,e=f):(typeof u.componentDidMount==\"function\"&&(t.flags|=4194308),e=!1)}else{u=t.stateNode,Ac(l,t),i=t.memoizedProps,y=Na(a,i),u.props=y,g=t.pendingProps,d=u.context,o=a.contextType,f=Fa,typeof o==\"object\"&&o!==null&&(f=bl(o)),c=a.getDerivedStateFromProps,(o=typeof c==\"function\"||typeof u.getSnapshotBeforeUpdate==\"function\")||typeof u.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof u.componentWillReceiveProps!=\"function\"||(i!==g||d!==f)&&bs(t,u,e,f),Gt=!1,d=t.memoizedState,u.state=d,ke(t,e,u,n),we();var m=t.memoizedState;i!==g||d!==m||Gt||l!==null&&l.dependencies!==null&&Eu(l.dependencies)?(typeof c==\"function\"&&(Xi(t,a,c,e),m=t.memoizedState),(y=Gt||gs(t,a,y,e,d,m,f)||l!==null&&l.dependencies!==null&&Eu(l.dependencies))?(o||typeof u.UNSAFE_componentWillUpdate!=\"function\"&&typeof u.componentWillUpdate!=\"function\"||(typeof u.componentWillUpdate==\"function\"&&u.componentWillUpdate(e,m,f),typeof u.UNSAFE_componentWillUpdate==\"function\"&&u.UNSAFE_componentWillUpdate(e,m,f)),typeof u.componentDidUpdate==\"function\"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate==\"function\"&&(t.flags|=1024)):(typeof u.componentDidUpdate!=\"function\"||i===l.memoizedProps&&d===l.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!=\"function\"||i===l.memoizedProps&&d===l.memoizedState||(t.flags|=1024),t.memoizedProps=e,t.memoizedState=m),u.props=e,u.state=m,u.context=f,e=y):(typeof u.componentDidUpdate!=\"function\"||i===l.memoizedProps&&d===l.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!=\"function\"||i===l.memoizedProps&&d===l.memoizedState||(t.flags|=1024),e=!1)}return u=e,fu(l,t),e=(t.flags&128)!==0,u||e?(u=t.stateNode,a=e&&typeof a.getDerivedStateFromError!=\"function\"?null:u.render(),t.flags|=1,l!==null&&e?(t.child=Ea(t,l.child,null,n),t.child=Ea(t,null,a,n)):yl(l,t,a,n),t.memoizedState=u.state,l=t.child):l=Ct(l,t,n),l}function Os(l,t,a,e){return Sa(),t.flags|=256,yl(l,t,a,e),t.child}var ji={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zi(l){return{baseLanes:l,cachePool:$d()}}function Vi(l,t,a){return l=l!==null?l.childLanes&~a:0,t&&(l|=Gl),l}function Z0(l,t,a){var e=t.pendingProps,n=!1,u=(t.flags&128)!==0,i;if((i=u)||(i=l!==null&&l.memoizedState===null?!1:(tl.current&2)!==0),i&&(n=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,l===null){if(Y){if(n?Xt(t):jt(t),(l=k)?(l=Hm(l,Il),l=l!==null&&l.data!==\"&\"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:ea!==null?{id:ot,overflow:st}:null,retryLane:536870912,hydrationErrors:null},a=Jd(l),a.return=t,t.child=a,gl=t,k=null)):l=null,l===null)throw na(t);return kc(l)?t.lanes=32:t.lanes=536870912,null}var c=e.children;return e=e.fallback,n?(jt(t),n=t.mode,c=_u({mode:\"hidden\",children:c},n),e=ha(e,n,a,null),c.return=t,e.return=t,c.sibling=e,t.child=c,e=t.child,e.memoizedState=Zi(a),e.childLanes=Vi(l,i,a),t.memoizedState=ji,Xe(null,e)):(Xt(t),Bc(t,c))}var f=l.memoizedState;if(f!==null&&(c=f.dehydrated,c!==null)){if(u)t.flags&256?(Xt(t),t.flags&=-257,t=Li(l,t,a)):t.memoizedState!==null?(jt(t),t.child=l.child,t.flags|=128,t=null):(jt(t),c=e.fallback,n=t.mode,e=_u({mode:\"visible\",children:e.children},n),c=ha(c,n,a,null),c.flags|=2,e.return=t,c.return=t,e.sibling=c,t.child=e,Ea(t,l.child,null,a),e=t.child,e.memoizedState=Zi(a),e.childLanes=Vi(l,i,a),t.memoizedState=ji,t=Xe(null,e));else if(Xt(t),kc(c)){if(i=c.nextSibling&&c.nextSibling.dataset,i)var o=i.dgst;i=o,e=Error(p(419)),e.stack=\"\",e.digest=i,cn({value:e,source:null,stack:null}),t=Li(l,t,a)}else if(il||ze(l,t,a,!1),i=(a&l.childLanes)!==0,il||i){if(i=L,i!==null&&(e=bd(i,a),e!==0&&e!==f.retryLane))throw f.retryLane=e,xa(l,e),Ul(i,l,e),Rf;wc(c)||Hu(),t=Li(l,t,a)}else wc(c)?(t.flags|=192,t.child=l.child,t=null):(l=f.treeContext,k=lt(c.nextSibling),gl=t,Y=!0,Wt=null,Il=!1,l!==null&&kd(t,l),t=Bc(t,e.children),t.flags|=4096);return t}return n?(jt(t),c=e.fallback,n=t.mode,f=l.child,o=f.sibling,e=Ot(f,{mode:\"hidden\",children:e.children}),e.subtreeFlags=f.subtreeFlags&65011712,o!==null?c=Ot(o,c):(c=ha(c,n,a,null),c.flags|=2),c.return=t,e.return=t,e.sibling=c,t.child=e,Xe(null,e),e=t.child,c=l.child.memoizedState,c===null?c=Zi(a):(n=c.cachePool,n!==null?(f=ul._currentValue,n=n.parent!==f?{parent:f,pool:f}:n):n=$d(),c={baseLanes:c.baseLanes|a,cachePool:n}),e.memoizedState=c,e.childLanes=Vi(l,i,a),t.memoizedState=ji,Xe(l.child,e)):(Xt(t),a=l.child,l=a.sibling,a=Ot(a,{mode:\"visible\",children:e.children}),a.return=t,a.sibling=null,l!==null&&(i=t.deletions,i===null?(t.deletions=[l],t.flags|=16):i.push(l)),t.child=a,t.memoizedState=null,a)}function Bc(l,t){return t=_u({mode:\"visible\",children:t},l.mode),t.return=l,l.child=t}function _u(l,t){return l=Yl(22,l,null,t),l.lanes=0,l}function Li(l,t,a){return Ea(t,l.child,null,a),l=Bc(t,t.pendingProps.children),l.flags|=2,t.memoizedState=null,l}function Ms(l,t,a){l.lanes|=t;var e=l.alternate;e!==null&&(e.lanes|=t),Ec(l.return,t,a)}function Ki(l,t,a,e,n,u){var i=l.memoizedState;i===null?l.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:e,tail:a,tailMode:n,treeForkCount:u}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=e,i.tail=a,i.tailMode=n,i.treeForkCount=u)}function V0(l,t,a){var e=t.pendingProps,n=e.revealOrder,u=e.tail;e=e.children;var i=tl.current,c=(i&2)!==0;if(c?(i=i&1|2,t.flags|=128):i&=1,K(tl,i),yl(l,t,e,a),e=Y?un:0,!c&&l!==null&&(l.flags&128)!==0)l:for(l=t.child;l!==null;){if(l.tag===13)l.memoizedState!==null&&Ms(l,a,t);else if(l.tag===19)Ms(l,a,t);else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break l;for(;l.sibling===null;){if(l.return===null||l.return===t)break l;l=l.return}l.sibling.return=l.return,l=l.sibling}switch(n){case\"forwards\":for(a=t.child,n=null;a!==null;)l=a.alternate,l!==null&&Au(l)===null&&(n=a),a=a.sibling;a=n,a===null?(n=t.child,t.child=null):(n=a.sibling,a.sibling=null),Ki(t,!1,n,a,u,e);break;case\"backwards\":case\"unstable_legacy-backwards\":for(a=null,n=t.child,t.child=null;n!==null;){if(l=n.alternate,l!==null&&Au(l)===null){t.child=n;break}l=n.sibling,n.sibling=a,a=n,n=l}Ki(t,!0,a,null,u,e);break;case\"together\":Ki(t,!1,null,null,void 0,e);break;default:t.memoizedState=null}return t.child}function Ct(l,t,a){if(l!==null&&(t.dependencies=l.dependencies),ia|=t.lanes,(a&t.childLanes)===0)if(l!==null){if(ze(l,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(l!==null&&t.child!==l.child)throw Error(p(153));if(t.child!==null){for(l=t.child,a=Ot(l,l.pendingProps),t.child=a,a.return=t;l.sibling!==null;)l=l.sibling,a=a.sibling=Ot(l,l.pendingProps),a.return=t;a.sibling=null}return t.child}function Bf(l,t){return(l.lanes&t)!==0?!0:(l=l.dependencies,!!(l!==null&&Eu(l)))}function cv(l,t,a){switch(t.tag){case 3:yu(t,t.stateNode.containerInfo),Qt(t,ul,l.memoizedState.cache),Sa();break;case 27:case 5:oc(t);break;case 4:yu(t,t.stateNode.containerInfo);break;case 10:Qt(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,xc(t),null;break;case 13:var e=t.memoizedState;if(e!==null)return e.dehydrated!==null?(Xt(t),t.flags|=128,null):(a&t.child.childLanes)!==0?Z0(l,t,a):(Xt(t),l=Ct(l,t,a),l!==null?l.sibling:null);Xt(t);break;case 19:var n=(l.flags&128)!==0;if(e=(a&t.childLanes)!==0,e||(ze(l,t,a,!1),e=(a&t.childLanes)!==0),n){if(e)return V0(l,t,a);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),K(tl,tl.current),e)break;return null;case 22:return t.lanes=0,j0(l,t,a,t.pendingProps);case 24:Qt(t,ul,l.memoizedState.cache)}return Ct(l,t,a)}function L0(l,t,a){if(l!==null)if(l.memoizedProps!==t.pendingProps)il=!0;else{if(!Bf(l,a)&&(t.flags&128)===0)return il=!1,cv(l,t,a);il=(l.flags&131072)!==0}else il=!1,Y&&(t.flags&1048576)!==0&&wd(t,un,t.index);switch(t.lanes=0,t.tag){case 16:l:{var e=t.pendingProps;if(l=ra(t.elementType),t.type=l,typeof l==\"function\")rf(l)?(e=Na(l,e),t.tag=1,t=As(null,t,l,e,a)):(t.tag=0,t=Rc(null,t,l,e,a));else{if(l!=null){var n=l.$$typeof;if(n===Ic){t.tag=11,t=Ss(null,t,l,e,a);break l}else if(n===Pc){t.tag=14,t=zs(null,t,l,e,a);break l}}throw t=cc(l)||l,Error(p(306,t,\"\"))}}return t;case 0:return Rc(l,t,t.type,t.pendingProps,a);case 1:return e=t.type,n=Na(e,t.pendingProps),As(l,t,e,n,a);case 3:l:{if(yu(t,t.stateNode.containerInfo),l===null)throw Error(p(387));e=t.pendingProps;var u=t.memoizedState;n=u.element,Ac(l,t),ke(t,e,null,a);var i=t.memoizedState;if(e=i.cache,Qt(t,ul,e),e!==u.cache&&Tc(t,[ul],a,!0),we(),e=i.element,u.isDehydrated)if(u={element:e,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=Os(l,t,e,a);break l}else if(e!==n){n=Fl(Error(p(424)),t),cn(n),t=Os(l,t,e,a);break l}else for(l=t.stateNode.containerInfo,l.nodeType===9?l=l.body:l=l.nodeName===\"HTML\"?l.ownerDocument.body:l,k=lt(l.firstChild),gl=t,Y=!0,Wt=null,Il=!0,a=Pd(t,null,e,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Sa(),e===n){t=Ct(l,t,a);break l}yl(l,t,e,a)}t=t.child}return t;case 26:return fu(l,t),l===null?(a=Ws(t.type,null,t.pendingProps,null))?t.memoizedState=a:Y||(a=t.type,l=t.pendingProps,e=Yu(kt.current).createElement(a),e[hl]=t,e[Cl]=l,pl(e,a,l),dl(e),t.stateNode=e):t.memoizedState=Ws(t.type,l.memoizedProps,t.pendingProps,l.memoizedState),null;case 27:return oc(t),l===null&&Y&&(e=t.stateNode=Rm(t.type,t.pendingProps,kt.current),gl=t,Il=!0,n=k,fa(t.type)?(Wc=n,k=lt(e.firstChild)):k=n),yl(l,t,t.pendingProps.children,a),fu(l,t),l===null&&(t.flags|=4194304),t.child;case 5:return l===null&&Y&&((n=e=k)&&(e=Bv(e,t.type,t.pendingProps,Il),e!==null?(t.stateNode=e,gl=t,k=lt(e.firstChild),Il=!1,n=!0):n=!1),n||na(t)),oc(t),n=t.type,u=t.pendingProps,i=l!==null?l.memoizedProps:null,e=u.children,Kc(n,u)?e=null:i!==null&&Kc(n,i)&&(t.flags|=32),t.memoizedState!==null&&(n=Ef(l,t,Ir,null,null,a),rn._currentValue=n),fu(l,t),yl(l,t,e,a),t.child;case 6:return l===null&&Y&&((l=a=k)&&(a=qv(a,t.pendingProps,Il),a!==null?(t.stateNode=a,gl=t,k=null,l=!0):l=!1),l||na(t)),null;case 13:return Z0(l,t,a);case 4:return yu(t,t.stateNode.containerInfo),e=t.pendingProps,l===null?t.child=Ea(t,null,e,a):yl(l,t,e,a),t.child;case 11:return Ss(l,t,t.type,t.pendingProps,a);case 7:return yl(l,t,t.pendingProps,a),t.child;case 8:return yl(l,t,t.pendingProps.children,a),t.child;case 12:return yl(l,t,t.pendingProps.children,a),t.child;case 10:return e=t.pendingProps,Qt(t,t.type,e.value),yl(l,t,e.children,a),t.child;case 9:return n=t.type._context,e=t.pendingProps.children,za(t),n=bl(n),e=e(n),t.flags|=1,yl(l,t,e,a),t.child;case 14:return zs(l,t,t.type,t.pendingProps,a);case 15:return X0(l,t,t.type,t.pendingProps,a);case 19:return V0(l,t,a);case 31:return iv(l,t,a);case 22:return j0(l,t,a,t.pendingProps);case 24:return za(t),e=bl(ul),l===null?(n=gf(),n===null&&(n=L,u=hf(),n.pooledCache=u,u.refCount++,u!==null&&(n.pooledCacheLanes|=a),n=u),t.memoizedState={parent:e,cache:n},pf(t),Qt(t,ul,n)):((l.lanes&a)!==0&&(Ac(l,t),ke(t,null,null,a),we()),n=l.memoizedState,u=t.memoizedState,n.parent!==e?(n={parent:e,cache:e},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Qt(t,ul,e)):(e=u.cache,Qt(t,ul,e),e!==n.cache&&Tc(t,[ul],a,!0))),yl(l,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(p(156,t.tag))}function gt(l){l.flags|=4}function Ji(l,t,a,e,n){if((t=(l.mode&32)!==0)&&(t=!1),t){if(l.flags|=16777216,(n&335544128)===n)if(l.stateNode.complete)l.flags|=8192;else if(vm())l.flags|=8192;else throw ba=Tu,bf}else l.flags&=-16777217}function xs(l,t){if(t.type!==\"stylesheet\"||(t.state.loading&4)!==0)l.flags&=-16777217;else if(l.flags|=16777216,!Ym(t))if(vm())l.flags|=8192;else throw ba=Tu,bf}function Jn(l,t){t!==null&&(l.flags|=4),l.flags&16384&&(t=l.tag!==22?yd():536870912,l.lanes|=t,ve|=t)}function He(l,t){if(!Y)switch(l.tailMode){case\"hidden\":t=l.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?l.tail=null:a.sibling=null;break;case\"collapsed\":a=l.tail;for(var e=null;a!==null;)a.alternate!==null&&(e=a),a=a.sibling;e===null?t||l.tail===null?l.tail=null:l.tail.sibling=null:e.sibling=null}}function w(l){var t=l.alternate!==null&&l.alternate.child===l.child,a=0,e=0;if(t)for(var n=l.child;n!==null;)a|=n.lanes|n.childLanes,e|=n.subtreeFlags&65011712,e|=n.flags&65011712,n.return=l,n=n.sibling;else for(n=l.child;n!==null;)a|=n.lanes|n.childLanes,e|=n.subtreeFlags,e|=n.flags,n.return=l,n=n.sibling;return l.subtreeFlags|=e,l.childLanes=a,t}function fv(l,t,a){var e=t.pendingProps;switch(yf(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return w(t),null;case 1:return w(t),null;case 3:return a=t.stateNode,e=null,l!==null&&(e=l.memoizedState.cache),t.memoizedState.cache!==e&&(t.flags|=2048),Mt(ul),fe(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(l===null||l.child===null)&&(Qa(t)?gt(t):l===null||l.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Yi())),w(t),null;case 26:var n=t.type,u=t.memoizedState;return l===null?(gt(t),u!==null?(w(t),xs(t,u)):(w(t),Ji(t,n,null,e,a))):u?u!==l.memoizedState?(gt(t),w(t),xs(t,u)):(w(t),t.flags&=-16777217):(l=l.memoizedProps,l!==e&&gt(t),w(t),Ji(t,n,l,e,a)),null;case 27:if(hu(t),a=kt.current,n=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==e&&gt(t);else{if(!e){if(t.stateNode===null)throw Error(p(166));return w(t),null}l=mt.current,Qa(t)?es(t,l):(l=Rm(n,e,a),t.stateNode=l,gt(t))}return w(t),null;case 5:if(hu(t),n=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==e&&gt(t);else{if(!e){if(t.stateNode===null)throw Error(p(166));return w(t),null}if(u=mt.current,Qa(t))es(t,u);else{var i=Yu(kt.current);switch(u){case 1:u=i.createElementNS(\"http://www.w3.org/2000/svg\",n);break;case 2:u=i.createElementNS(\"http://www.w3.org/1998/Math/MathML\",n);break;default:switch(n){case\"svg\":u=i.createElementNS(\"http://www.w3.org/2000/svg\",n);break;case\"math\":u=i.createElementNS(\"http://www.w3.org/1998/Math/MathML\",n);break;case\"script\":u=i.createElement(\"div\"),u.innerHTML=\"<script><\\/script>\",u=u.removeChild(u.firstChild);break;case\"select\":u=typeof e.is==\"string\"?i.createElement(\"select\",{is:e.is}):i.createElement(\"select\"),e.multiple?u.multiple=!0:e.size&&(u.size=e.size);break;default:u=typeof e.is==\"string\"?i.createElement(n,{is:e.is}):i.createElement(n)}}u[hl]=t,u[Cl]=e;l:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)u.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break l;for(;i.sibling===null;){if(i.return===null||i.return===t)break l;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=u;l:switch(pl(u,n,e),n){case\"button\":case\"input\":case\"select\":case\"textarea\":e=!!e.autoFocus;break l;case\"img\":e=!0;break l;default:e=!1}e&&gt(t)}}return w(t),Ji(t,t.type,l===null?null:l.memoizedProps,t.pendingProps,a),null;case 6:if(l&&t.stateNode!=null)l.memoizedProps!==e&&gt(t);else{if(typeof e!=\"string\"&&t.stateNode===null)throw Error(p(166));if(l=kt.current,Qa(t)){if(l=t.stateNode,a=t.memoizedProps,e=null,n=gl,n!==null)switch(n.tag){case 27:case 5:e=n.memoizedProps}l[hl]=t,l=!!(l.nodeValue===a||e!==null&&e.suppressHydrationWarning===!0||Dm(l.nodeValue,a)),l||na(t,!0)}else l=Yu(l).createTextNode(e),l[hl]=t,t.stateNode=l}return w(t),null;case 31:if(a=t.memoizedState,l===null||l.memoizedState!==null){if(e=Qa(t),a!==null){if(l===null){if(!e)throw Error(p(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(p(557));l[hl]=t}else Sa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;w(t),l=!1}else a=Yi(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=a),l=!0;if(!l)return t.flags&256?(ql(t),t):(ql(t),null);if((t.flags&128)!==0)throw Error(p(558))}return w(t),null;case 13:if(e=t.memoizedState,l===null||l.memoizedState!==null&&l.memoizedState.dehydrated!==null){if(n=Qa(t),e!==null&&e.dehydrated!==null){if(l===null){if(!n)throw Error(p(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(p(317));n[hl]=t}else Sa(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;w(t),n=!1}else n=Yi(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(ql(t),t):(ql(t),null)}return ql(t),(t.flags&128)!==0?(t.lanes=a,t):(a=e!==null,l=l!==null&&l.memoizedState!==null,a&&(e=t.child,n=null,e.alternate!==null&&e.alternate.memoizedState!==null&&e.alternate.memoizedState.cachePool!==null&&(n=e.alternate.memoizedState.cachePool.pool),u=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(u=e.memoizedState.cachePool.pool),u!==n&&(e.flags|=2048)),a!==l&&a&&(t.child.flags|=8192),Jn(t,t.updateQueue),w(t),null);case 4:return fe(),l===null&&Zf(t.stateNode.containerInfo),w(t),null;case 10:return Mt(t.type),w(t),null;case 19:if(ml(tl),e=t.memoizedState,e===null)return w(t),null;if(n=(t.flags&128)!==0,u=e.rendering,u===null)if(n)He(e,!1);else{if(P!==0||l!==null&&(l.flags&128)!==0)for(l=t.child;l!==null;){if(u=Au(l),u!==null){for(t.flags|=128,He(e,!1),l=u.updateQueue,t.updateQueue=l,Jn(t,l),t.subtreeFlags=0,l=a,a=t.child;a!==null;)Kd(a,l),a=a.sibling;return K(tl,tl.current&1|2),Y&&zt(t,e.treeForkCount),t.child}l=l.sibling}e.tail!==null&&Ql()>Uu&&(t.flags|=128,n=!0,He(e,!1),t.lanes=4194304)}else{if(!n)if(l=Au(u),l!==null){if(t.flags|=128,n=!0,l=l.updateQueue,t.updateQueue=l,Jn(t,l),He(e,!0),e.tail===null&&e.tailMode===\"hidden\"&&!u.alternate&&!Y)return w(t),null}else 2*Ql()-e.renderingStartTime>Uu&&a!==536870912&&(t.flags|=128,n=!0,He(e,!1),t.lanes=4194304);e.isBackwards?(u.sibling=t.child,t.child=u):(l=e.last,l!==null?l.sibling=u:t.child=u,e.last=u)}return e.tail!==null?(l=e.tail,e.rendering=l,e.tail=l.sibling,e.renderingStartTime=Ql(),l.sibling=null,a=tl.current,K(tl,n?a&1|2:a&1),Y&&zt(t,e.treeForkCount),l):(w(t),null);case 22:case 23:return ql(t),Sf(),e=t.memoizedState!==null,l!==null?l.memoizedState!==null!==e&&(t.flags|=8192):e&&(t.flags|=8192),e?(a&536870912)!==0&&(t.flags&128)===0&&(w(t),t.subtreeFlags&6&&(t.flags|=8192)):w(t),a=t.updateQueue,a!==null&&Jn(t,a.retryQueue),a=null,l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(a=l.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(t.flags|=2048),l!==null&&ml(ga),null;case 24:return a=null,l!==null&&(a=l.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Mt(ul),w(t),null;case 25:return null;case 30:return null}throw Error(p(156,t.tag))}function ov(l,t){switch(yf(t),t.tag){case 1:return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 3:return Mt(ul),fe(),l=t.flags,(l&65536)!==0&&(l&128)===0?(t.flags=l&-65537|128,t):null;case 26:case 27:case 5:return hu(t),null;case 31:if(t.memoizedState!==null){if(ql(t),t.alternate===null)throw Error(p(340));Sa()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 13:if(ql(t),l=t.memoizedState,l!==null&&l.dehydrated!==null){if(t.alternate===null)throw Error(p(340));Sa()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 19:return ml(tl),null;case 4:return fe(),null;case 10:return Mt(t.type),null;case 22:case 23:return ql(t),Sf(),l!==null&&ml(ga),l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 24:return Mt(ul),null;case 25:return null;default:return null}}function K0(l,t){switch(yf(t),t.tag){case 3:Mt(ul),fe();break;case 26:case 27:case 5:hu(t);break;case 4:fe();break;case 31:t.memoizedState!==null&&ql(t);break;case 13:ql(t);break;case 19:ml(tl);break;case 10:Mt(t.type);break;case 22:case 23:ql(t),Sf(),l!==null&&ml(ga);break;case 24:Mt(ul)}}function Nn(l,t){try{var a=t.updateQueue,e=a!==null?a.lastEffect:null;if(e!==null){var n=e.next;a=n;do{if((a.tag&l)===l){e=void 0;var u=a.create,i=a.inst;e=u(),i.destroy=e}a=a.next}while(a!==n)}}catch(c){j(t,t.return,c)}}function ua(l,t,a){try{var e=t.updateQueue,n=e!==null?e.lastEffect:null;if(n!==null){var u=n.next;e=u;do{if((e.tag&l)===l){var i=e.inst,c=i.destroy;if(c!==void 0){i.destroy=void 0,n=t;var f=a,o=c;try{o()}catch(y){j(n,f,y)}}}e=e.next}while(e!==u)}}catch(y){j(t,t.return,y)}}function J0(l){var t=l.updateQueue;if(t!==null){var a=l.stateNode;try{t0(t,a)}catch(e){j(l,l.return,e)}}}function w0(l,t,a){a.props=Na(l.type,l.memoizedProps),a.state=l.memoizedState;try{a.componentWillUnmount()}catch(e){j(l,t,e)}}function $e(l,t){try{var a=l.ref;if(a!==null){switch(l.tag){case 26:case 27:case 5:var e=l.stateNode;break;case 30:e=l.stateNode;break;default:e=l.stateNode}typeof a==\"function\"?l.refCleanup=a(e):a.current=e}}catch(n){j(l,t,n)}}function dt(l,t){var a=l.ref,e=l.refCleanup;if(a!==null)if(typeof e==\"function\")try{e()}catch(n){j(l,t,n)}finally{l.refCleanup=null,l=l.alternate,l!=null&&(l.refCleanup=null)}else if(typeof a==\"function\")try{a(null)}catch(n){j(l,t,n)}else a.current=null}function k0(l){var t=l.type,a=l.memoizedProps,e=l.stateNode;try{l:switch(t){case\"button\":case\"input\":case\"select\":case\"textarea\":a.autoFocus&&e.focus();break l;case\"img\":a.src?e.src=a.src:a.srcSet&&(e.srcset=a.srcSet)}}catch(n){j(l,l.return,n)}}function wi(l,t,a){try{var e=l.stateNode;_v(e,l.type,a,t),e[Cl]=t}catch(n){j(l,l.return,n)}}function W0(l){return l.tag===5||l.tag===3||l.tag===26||l.tag===27&&fa(l.type)||l.tag===4}function ki(l){l:for(;;){for(;l.sibling===null;){if(l.return===null||W0(l.return))return null;l=l.return}for(l.sibling.return=l.return,l=l.sibling;l.tag!==5&&l.tag!==6&&l.tag!==18;){if(l.tag===27&&fa(l.type)||l.flags&2||l.child===null||l.tag===4)continue l;l.child.return=l,l=l.child}if(!(l.flags&2))return l.stateNode}}function qc(l,t,a){var e=l.tag;if(e===5||e===6)l=l.stateNode,t?(a.nodeType===9?a.body:a.nodeName===\"HTML\"?a.ownerDocument.body:a).insertBefore(l,t):(t=a.nodeType===9?a.body:a.nodeName===\"HTML\"?a.ownerDocument.body:a,t.appendChild(l),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Nt));else if(e!==4&&(e===27&&fa(l.type)&&(a=l.stateNode,t=null),l=l.child,l!==null))for(qc(l,t,a),l=l.sibling;l!==null;)qc(l,t,a),l=l.sibling}function Du(l,t,a){var e=l.tag;if(e===5||e===6)l=l.stateNode,t?a.insertBefore(l,t):a.appendChild(l);else if(e!==4&&(e===27&&fa(l.type)&&(a=l.stateNode),l=l.child,l!==null))for(Du(l,t,a),l=l.sibling;l!==null;)Du(l,t,a),l=l.sibling}function $0(l){var t=l.stateNode,a=l.memoizedProps;try{for(var e=l.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);pl(t,e,a),t[hl]=l,t[Cl]=a}catch(u){j(l,l.return,u)}}var Et=!1,nl=!1,Wi=!1,_s=typeof WeakSet==\"function\"?WeakSet:Set,sl=null;function sv(l,t){if(l=l.containerInfo,Vc=ju,l=Yd(l),sf(l)){if(\"selectionStart\"in l)var a={start:l.selectionStart,end:l.selectionEnd};else l:{a=(a=l.ownerDocument)&&a.defaultView||window;var e=a.getSelection&&a.getSelection();if(e&&e.rangeCount!==0){a=e.anchorNode;var n=e.anchorOffset,u=e.focusNode;e=e.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break l}var i=0,c=-1,f=-1,o=0,y=0,g=l,d=null;t:for(;;){for(var m;g!==a||n!==0&&g.nodeType!==3||(c=i+n),g!==u||e!==0&&g.nodeType!==3||(f=i+e),g.nodeType===3&&(i+=g.nodeValue.length),(m=g.firstChild)!==null;)d=g,g=m;for(;;){if(g===l)break t;if(d===a&&++o===n&&(c=i),d===u&&++y===e&&(f=i),(m=g.nextSibling)!==null)break;g=d,d=g.parentNode}g=m}a=c===-1||f===-1?null:{start:c,end:f}}else a=null}a=a||{start:0,end:0}}else a=null;for(Lc={focusedElem:l,selectionRange:a},ju=!1,sl=t;sl!==null;)if(t=sl,l=t.child,(t.subtreeFlags&1028)!==0&&l!==null)l.return=t,sl=l;else for(;sl!==null;){switch(t=sl,u=t.alternate,l=t.flags,t.tag){case 0:if((l&4)!==0&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(a=0;a<l.length;a++)n=l[a],n.ref.impl=n.nextImpl;break;case 11:case 15:break;case 1:if((l&1024)!==0&&u!==null){l=void 0,a=t,n=u.memoizedProps,u=u.memoizedState,e=a.stateNode;try{var S=Na(a.type,n);l=e.getSnapshotBeforeUpdate(S,u),e.__reactInternalSnapshotBeforeUpdate=l}catch(A){j(a,a.return,A)}}break;case 3:if((l&1024)!==0){if(l=t.stateNode.containerInfo,a=l.nodeType,a===9)Jc(l);else if(a===1)switch(l.nodeName){case\"HEAD\":case\"HTML\":case\"BODY\":Jc(l);break;default:l.textContent=\"\"}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((l&1024)!==0)throw Error(p(163))}if(l=t.sibling,l!==null){l.return=t.return,sl=l;break}sl=t.return}}function F0(l,t,a){var e=a.flags;switch(a.tag){case 0:case 11:case 15:pt(l,a),e&4&&Nn(5,a);break;case 1:if(pt(l,a),e&4)if(l=a.stateNode,t===null)try{l.componentDidMount()}catch(i){j(a,a.return,i)}else{var n=Na(a.type,t.memoizedProps);t=t.memoizedState;try{l.componentDidUpdate(n,t,l.__reactInternalSnapshotBeforeUpdate)}catch(i){j(a,a.return,i)}}e&64&&J0(a),e&512&&$e(a,a.return);break;case 3:if(pt(l,a),e&64&&(l=a.updateQueue,l!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{t0(l,t)}catch(i){j(a,a.return,i)}}break;case 27:t===null&&e&4&&$0(a);case 26:case 5:pt(l,a),t===null&&e&4&&k0(a),e&512&&$e(a,a.return);break;case 12:pt(l,a);break;case 31:pt(l,a),e&4&&lm(l,a);break;case 13:pt(l,a),e&4&&tm(l,a),e&64&&(l=a.memoizedState,l!==null&&(l=l.dehydrated,l!==null&&(a=pv.bind(null,a),Yv(l,a))));break;case 22:if(e=a.memoizedState!==null||Et,!e){t=t!==null&&t.memoizedState!==null||nl,n=Et;var u=nl;Et=e,(nl=t)&&!u?St(l,a,(a.subtreeFlags&8772)!==0):pt(l,a),Et=n,nl=u}break;case 30:break;default:pt(l,a)}}function I0(l){var t=l.alternate;t!==null&&(l.alternate=null,I0(t)),l.child=null,l.deletions=null,l.sibling=null,l.tag===5&&(t=l.stateNode,t!==null&&ef(t)),l.stateNode=null,l.return=null,l.dependencies=null,l.memoizedProps=null,l.memoizedState=null,l.pendingProps=null,l.stateNode=null,l.updateQueue=null}var F=null,_l=!1;function bt(l,t,a){for(a=a.child;a!==null;)P0(l,t,a),a=a.sibling}function P0(l,t,a){if(Xl&&typeof Xl.onCommitFiberUnmount==\"function\")try{Xl.onCommitFiberUnmount(gn,a)}catch{}switch(a.tag){case 26:nl||dt(a,t),bt(l,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:nl||dt(a,t);var e=F,n=_l;fa(a.type)&&(F=a.stateNode,_l=!1),bt(l,t,a),ln(a.stateNode),F=e,_l=n;break;case 5:nl||dt(a,t);case 6:if(e=F,n=_l,F=null,bt(l,t,a),F=e,_l=n,F!==null)if(_l)try{(F.nodeType===9?F.body:F.nodeName===\"HTML\"?F.ownerDocument.body:F).removeChild(a.stateNode)}catch(u){j(a,t,u)}else try{F.removeChild(a.stateNode)}catch(u){j(a,t,u)}break;case 18:F!==null&&(_l?(l=F,Ls(l.nodeType===9?l.body:l.nodeName===\"HTML\"?l.ownerDocument.body:l,a.stateNode),be(l)):Ls(F,a.stateNode));break;case 4:e=F,n=_l,F=a.stateNode.containerInfo,_l=!0,bt(l,t,a),F=e,_l=n;break;case 0:case 11:case 14:case 15:ua(2,a,t),nl||ua(4,a,t),bt(l,t,a);break;case 1:nl||(dt(a,t),e=a.stateNode,typeof e.componentWillUnmount==\"function\"&&w0(a,t,e)),bt(l,t,a);break;case 21:bt(l,t,a);break;case 22:nl=(e=nl)||a.memoizedState!==null,bt(l,t,a),nl=e;break;default:bt(l,t,a)}}function lm(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null))){l=l.dehydrated;try{be(l)}catch(a){j(t,t.return,a)}}}function tm(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null&&(l=l.dehydrated,l!==null))))try{be(l)}catch(a){j(t,t.return,a)}}function dv(l){switch(l.tag){case 31:case 13:case 19:var t=l.stateNode;return t===null&&(t=l.stateNode=new _s),t;case 22:return l=l.stateNode,t=l._retryCache,t===null&&(t=l._retryCache=new _s),t;default:throw Error(p(435,l.tag))}}function wn(l,t){var a=dv(l);t.forEach(function(e){if(!a.has(e)){a.add(e);var n=Sv.bind(null,l,e);e.then(n,n)}})}function Ml(l,t){var a=t.deletions;if(a!==null)for(var e=0;e<a.length;e++){var n=a[e],u=l,i=t,c=i;l:for(;c!==null;){switch(c.tag){case 27:if(fa(c.type)){F=c.stateNode,_l=!1;break l}break;case 5:F=c.stateNode,_l=!1;break l;case 3:case 4:F=c.stateNode.containerInfo,_l=!0;break l}c=c.return}if(F===null)throw Error(p(160));P0(u,i,n),F=null,_l=!1,u=n.alternate,u!==null&&(u.return=null),n.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)am(t,l),t=t.sibling}var nt=null;function am(l,t){var a=l.alternate,e=l.flags;switch(l.tag){case 0:case 11:case 14:case 15:Ml(t,l),xl(l),e&4&&(ua(3,l,l.return),Nn(3,l),ua(5,l,l.return));break;case 1:Ml(t,l),xl(l),e&512&&(nl||a===null||dt(a,a.return)),e&64&&Et&&(l=l.updateQueue,l!==null&&(e=l.callbacks,e!==null&&(a=l.shared.hiddenCallbacks,l.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:var n=nt;if(Ml(t,l),xl(l),e&512&&(nl||a===null||dt(a,a.return)),e&4){var u=a!==null?a.memoizedState:null;if(e=l.memoizedState,a===null)if(e===null)if(l.stateNode===null){l:{e=l.type,a=l.memoizedProps,n=n.ownerDocument||n;t:switch(e){case\"title\":u=n.getElementsByTagName(\"title\")[0],(!u||u[Sn]||u[hl]||u.namespaceURI===\"http://www.w3.org/2000/svg\"||u.hasAttribute(\"itemprop\"))&&(u=n.createElement(e),n.head.insertBefore(u,n.querySelector(\"head > title\"))),pl(u,e,a),u[hl]=l,dl(u),e=u;break l;case\"link\":var i=Fs(\"link\",\"href\",n).get(e+(a.href||\"\"));if(i){for(var c=0;c<i.length;c++)if(u=i[c],u.getAttribute(\"href\")===(a.href==null||a.href===\"\"?null:a.href)&&u.getAttribute(\"rel\")===(a.rel==null?null:a.rel)&&u.getAttribute(\"title\")===(a.title==null?null:a.title)&&u.getAttribute(\"crossorigin\")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(c,1);break t}}u=n.createElement(e),pl(u,e,a),n.head.appendChild(u);break;case\"meta\":if(i=Fs(\"meta\",\"content\",n).get(e+(a.content||\"\"))){for(c=0;c<i.length;c++)if(u=i[c],u.getAttribute(\"content\")===(a.content==null?null:\"\"+a.content)&&u.getAttribute(\"name\")===(a.name==null?null:a.name)&&u.getAttribute(\"property\")===(a.property==null?null:a.property)&&u.getAttribute(\"http-equiv\")===(a.httpEquiv==null?null:a.httpEquiv)&&u.getAttribute(\"charset\")===(a.charSet==null?null:a.charSet)){i.splice(c,1);break t}}u=n.createElement(e),pl(u,e,a),n.head.appendChild(u);break;default:throw Error(p(468,e))}u[hl]=l,dl(u),e=u}l.stateNode=e}else Is(n,l.type,l.stateNode);else l.stateNode=$s(n,e,l.memoizedProps);else u!==e?(u===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):u.count--,e===null?Is(n,l.type,l.stateNode):$s(n,e,l.memoizedProps)):e===null&&l.stateNode!==null&&wi(l,l.memoizedProps,a.memoizedProps)}break;case 27:Ml(t,l),xl(l),e&512&&(nl||a===null||dt(a,a.return)),a!==null&&e&4&&wi(l,l.memoizedProps,a.memoizedProps);break;case 5:if(Ml(t,l),xl(l),e&512&&(nl||a===null||dt(a,a.return)),l.flags&32){n=l.stateNode;try{se(n,\"\")}catch(S){j(l,l.return,S)}}e&4&&l.stateNode!=null&&(n=l.memoizedProps,wi(l,n,a!==null?a.memoizedProps:n)),e&1024&&(Wi=!0);break;case 6:if(Ml(t,l),xl(l),e&4){if(l.stateNode===null)throw Error(p(162));e=l.memoizedProps,a=l.stateNode;try{a.nodeValue=e}catch(S){j(l,l.return,S)}}break;case 3:if(du=null,n=nt,nt=Gu(t.containerInfo),Ml(t,l),nt=n,xl(l),e&4&&a!==null&&a.memoizedState.isDehydrated)try{be(t.containerInfo)}catch(S){j(l,l.return,S)}Wi&&(Wi=!1,em(l));break;case 4:e=nt,nt=Gu(l.stateNode.containerInfo),Ml(t,l),xl(l),nt=e;break;case 12:Ml(t,l),xl(l);break;case 31:Ml(t,l),xl(l),e&4&&(e=l.updateQueue,e!==null&&(l.updateQueue=null,wn(l,e)));break;case 13:Ml(t,l),xl(l),l.child.flags&8192&&l.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(li=Ql()),e&4&&(e=l.updateQueue,e!==null&&(l.updateQueue=null,wn(l,e)));break;case 22:n=l.memoizedState!==null;var f=a!==null&&a.memoizedState!==null,o=Et,y=nl;if(Et=o||n,nl=y||f,Ml(t,l),nl=y,Et=o,xl(l),e&8192)l:for(t=l.stateNode,t._visibility=n?t._visibility&-2:t._visibility|1,n&&(a===null||f||Et||nl||va(l)),a=null,t=l;;){if(t.tag===5||t.tag===26){if(a===null){f=a=t;try{if(u=f.stateNode,n)i=u.style,typeof i.setProperty==\"function\"?i.setProperty(\"display\",\"none\",\"important\"):i.display=\"none\";else{c=f.stateNode;var g=f.memoizedProps.style,d=g!=null&&g.hasOwnProperty(\"display\")?g.display:null;c.style.display=d==null||typeof d==\"boolean\"?\"\":(\"\"+d).trim()}}catch(S){j(f,f.return,S)}}}else if(t.tag===6){if(a===null){f=t;try{f.stateNode.nodeValue=n?\"\":f.memoizedProps}catch(S){j(f,f.return,S)}}}else if(t.tag===18){if(a===null){f=t;try{var m=f.stateNode;n?Ks(m,!0):Ks(f.stateNode,!1)}catch(S){j(f,f.return,S)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===l)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break l;for(;t.sibling===null;){if(t.return===null||t.return===l)break l;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}e&4&&(e=l.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,wn(l,a))));break;case 19:Ml(t,l),xl(l),e&4&&(e=l.updateQueue,e!==null&&(l.updateQueue=null,wn(l,e)));break;case 30:break;case 21:break;default:Ml(t,l),xl(l)}}function xl(l){var t=l.flags;if(t&2){try{for(var a,e=l.return;e!==null;){if(W0(e)){a=e;break}e=e.return}if(a==null)throw Error(p(160));switch(a.tag){case 27:var n=a.stateNode,u=ki(l);Du(l,u,n);break;case 5:var i=a.stateNode;a.flags&32&&(se(i,\"\"),a.flags&=-33);var c=ki(l);Du(l,c,i);break;case 3:case 4:var f=a.stateNode.containerInfo,o=ki(l);qc(l,o,f);break;default:throw Error(p(161))}}catch(y){j(l,l.return,y)}l.flags&=-3}t&4096&&(l.flags&=-4097)}function em(l){if(l.subtreeFlags&1024)for(l=l.child;l!==null;){var t=l;em(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),l=l.sibling}}function pt(l,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)F0(l,t.alternate,t),t=t.sibling}function va(l){for(l=l.child;l!==null;){var t=l;switch(t.tag){case 0:case 11:case 14:case 15:ua(4,t,t.return),va(t);break;case 1:dt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount==\"function\"&&w0(t,t.return,a),va(t);break;case 27:ln(t.stateNode);case 26:case 5:dt(t,t.return),va(t);break;case 22:t.memoizedState===null&&va(t);break;case 30:va(t);break;default:va(t)}l=l.sibling}}function St(l,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var e=t.alternate,n=l,u=t,i=u.flags;switch(u.tag){case 0:case 11:case 15:St(n,u,a),Nn(4,u);break;case 1:if(St(n,u,a),e=u,n=e.stateNode,typeof n.componentDidMount==\"function\")try{n.componentDidMount()}catch(o){j(e,e.return,o)}if(e=u,n=e.updateQueue,n!==null){var c=e.stateNode;try{var f=n.shared.hiddenCallbacks;if(f!==null)for(n.shared.hiddenCallbacks=null,n=0;n<f.length;n++)l0(f[n],c)}catch(o){j(e,e.return,o)}}a&&i&64&&J0(u),$e(u,u.return);break;case 27:$0(u);case 26:case 5:St(n,u,a),a&&e===null&&i&4&&k0(u),$e(u,u.return);break;case 12:St(n,u,a);break;case 31:St(n,u,a),a&&i&4&&lm(n,u);break;case 13:St(n,u,a),a&&i&4&&tm(n,u);break;case 22:u.memoizedState===null&&St(n,u,a),$e(u,u.return);break;case 30:break;default:St(n,u,a)}t=t.sibling}}function qf(l,t){var a=null;l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(a=l.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(l!=null&&l.refCount++,a!=null&&En(a))}function Yf(l,t){l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&En(l))}function et(l,t,a,e){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)nm(l,t,a,e),t=t.sibling}function nm(l,t,a,e){var n=t.flags;switch(t.tag){case 0:case 11:case 15:et(l,t,a,e),n&2048&&Nn(9,t);break;case 1:et(l,t,a,e);break;case 3:et(l,t,a,e),n&2048&&(l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&En(l)));break;case 12:if(n&2048){et(l,t,a,e),l=t.stateNode;try{var u=t.memoizedProps,i=u.id,c=u.onPostCommit;typeof c==\"function\"&&c(i,t.alternate===null?\"mount\":\"update\",l.passiveEffectDuration,-0)}catch(f){j(t,t.return,f)}}else et(l,t,a,e);break;case 31:et(l,t,a,e);break;case 13:et(l,t,a,e);break;case 23:break;case 22:u=t.stateNode,i=t.alternate,t.memoizedState!==null?u._visibility&2?et(l,t,a,e):Fe(l,t):u._visibility&2?et(l,t,a,e):(u._visibility|=2,ja(l,t,a,e,(t.subtreeFlags&10256)!==0||!1)),n&2048&&qf(i,t);break;case 24:et(l,t,a,e),n&2048&&Yf(t.alternate,t);break;default:et(l,t,a,e)}}function ja(l,t,a,e,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=l,i=t,c=a,f=e,o=i.flags;switch(i.tag){case 0:case 11:case 15:ja(u,i,c,f,n),Nn(8,i);break;case 23:break;case 22:var y=i.stateNode;i.memoizedState!==null?y._visibility&2?ja(u,i,c,f,n):Fe(u,i):(y._visibility|=2,ja(u,i,c,f,n)),n&&o&2048&&qf(i.alternate,i);break;case 24:ja(u,i,c,f,n),n&&o&2048&&Yf(i.alternate,i);break;default:ja(u,i,c,f,n)}t=t.sibling}}function Fe(l,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=l,e=t,n=e.flags;switch(e.tag){case 22:Fe(a,e),n&2048&&qf(e.alternate,e);break;case 24:Fe(a,e),n&2048&&Yf(e.alternate,e);break;default:Fe(a,e)}t=t.sibling}}var je=8192;function Xa(l,t,a){if(l.subtreeFlags&je)for(l=l.child;l!==null;)um(l,t,a),l=l.sibling}function um(l,t,a){switch(l.tag){case 26:Xa(l,t,a),l.flags&je&&l.memoizedState!==null&&Wv(a,nt,l.memoizedState,l.memoizedProps);break;case 5:Xa(l,t,a);break;case 3:case 4:var e=nt;nt=Gu(l.stateNode.containerInfo),Xa(l,t,a),nt=e;break;case 22:l.memoizedState===null&&(e=l.alternate,e!==null&&e.memoizedState!==null?(e=je,je=16777216,Xa(l,t,a),je=e):Xa(l,t,a));break;default:Xa(l,t,a)}}function im(l){var t=l.alternate;if(t!==null&&(l=t.child,l!==null)){t.child=null;do t=l.sibling,l.sibling=null,l=t;while(l!==null)}}function Re(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var e=t[a];sl=e,fm(e,l)}im(l)}if(l.subtreeFlags&10256)for(l=l.child;l!==null;)cm(l),l=l.sibling}function cm(l){switch(l.tag){case 0:case 11:case 15:Re(l),l.flags&2048&&ua(9,l,l.return);break;case 3:Re(l);break;case 12:Re(l);break;case 22:var t=l.stateNode;l.memoizedState!==null&&t._visibility&2&&(l.return===null||l.return.tag!==13)?(t._visibility&=-3,ou(l)):Re(l);break;default:Re(l)}}function ou(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var e=t[a];sl=e,fm(e,l)}im(l)}for(l=l.child;l!==null;){switch(t=l,t.tag){case 0:case 11:case 15:ua(8,t,t.return),ou(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,ou(t));break;default:ou(t)}l=l.sibling}}function fm(l,t){for(;sl!==null;){var a=sl;switch(a.tag){case 0:case 11:case 15:ua(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var e=a.memoizedState.cachePool.pool;e!=null&&e.refCount++}break;case 24:En(a.memoizedState.cache)}if(e=a.child,e!==null)e.return=a,sl=e;else l:for(a=l;sl!==null;){e=sl;var n=e.sibling,u=e.return;if(I0(e),e===a){sl=null;break l}if(n!==null){n.return=u,sl=n;break l}sl=u}}}var mv={getCacheForType:function(l){var t=bl(ul),a=t.data.get(l);return a===void 0&&(a=l(),t.data.set(l,a)),a},cacheSignal:function(){return bl(ul).controller.signal}},rv=typeof WeakMap==\"function\"?WeakMap:Map,G=0,L=null,R=null,B=0,X=0,Bl=null,Kt=!1,Te=!1,Gf=!1,Ht=0,P=0,ia=0,pa=0,Qf=0,Gl=0,ve=0,Ie=null,Dl=null,Yc=!1,li=0,om=0,Uu=1/0,Cu=null,It=null,cl=0,Pt=null,ye=null,xt=0,Gc=0,Qc=null,sm=null,Pe=0,Xc=null;function Zl(){return(G&2)!==0&&B!==0?B&-B:x.T!==null?jf():pd()}function dm(){if(Gl===0)if((B&536870912)===0||Y){var l=Yn;Yn<<=1,(Yn&3932160)===0&&(Yn=262144),Gl=l}else Gl=536870912;return l=Ll.current,l!==null&&(l.flags|=32),Gl}function Ul(l,t,a){(l===L&&(X===2||X===9)||l.cancelPendingCommit!==null)&&(he(l,0),Jt(l,B,Gl,!1)),pn(l,a),((G&2)===0||l!==L)&&(l===L&&((G&2)===0&&(pa|=a),P===4&&Jt(l,B,Gl,!1)),vt(l))}function mm(l,t,a){if((G&6)!==0)throw Error(p(327));var e=!a&&(t&127)===0&&(t&l.expiredLanes)===0||bn(l,t),n=e?hv(l,t):$i(l,t,!0),u=e;do{if(n===0){Te&&!e&&Jt(l,t,0,!1);break}else{if(a=l.current.alternate,u&&!vv(a)){n=$i(l,t,!1),u=!1;continue}if(n===2){if(u=t,l.errorRecoveryDisabledLanes&u)var i=0;else i=l.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;l:{var c=l;n=Ie;var f=c.current.memoizedState.isDehydrated;if(f&&(he(c,i).flags|=256),i=$i(c,i,!1),i!==2){if(Gf&&!f){c.errorRecoveryDisabledLanes|=u,pa|=u,n=4;break l}u=Dl,Dl=n,u!==null&&(Dl===null?Dl=u:Dl.push.apply(Dl,u))}n=i}if(u=!1,n!==2)continue}}if(n===1){he(l,0),Jt(l,t,0,!0);break}l:{switch(e=l,u=n,u){case 0:case 1:throw Error(p(345));case 4:if((t&4194048)!==t)break;case 6:Jt(e,t,Gl,!Kt);break l;case 2:Dl=null;break;case 3:case 5:break;default:throw Error(p(329))}if((t&62914560)===t&&(n=li+300-Ql(),10<n)){if(Jt(e,t,Gl,!Kt),Vu(e,0,!0)!==0)break l;xt=t,e.timeoutHandle=Cm(Ds.bind(null,e,a,Dl,Cu,Yc,t,Gl,pa,ve,Kt,u,\"Throttled\",-0,0),n);break l}Ds(e,a,Dl,Cu,Yc,t,Gl,pa,ve,Kt,u,null,-0,0)}}break}while(!0);vt(l)}function Ds(l,t,a,e,n,u,i,c,f,o,y,g,d,m){if(l.timeoutHandle=-1,g=t.subtreeFlags,g&8192||(g&16785408)===16785408){g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Nt},um(t,u,g);var S=(u&62914560)===u?li-Ql():(u&4194048)===u?om-Ql():0;if(S=$v(g,S),S!==null){xt=u,l.cancelPendingCommit=S(Cs.bind(null,l,t,u,a,e,n,i,c,f,y,g,null,d,m)),Jt(l,u,i,!o);return}}Cs(l,t,u,a,e,n,i,c,f)}function vv(l){for(var t=l;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var e=0;e<a.length;e++){var n=a[e],u=n.getSnapshot;n=n.value;try{if(!Vl(u(),n))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Jt(l,t,a,e){t&=~Qf,t&=~pa,l.suspendedLanes|=t,l.pingedLanes&=~t,e&&(l.warmLanes|=t),e=l.expirationTimes;for(var n=t;0<n;){var u=31-jl(n),i=1<<u;e[u]=-1,n&=~i}a!==0&&hd(l,a,t)}function ti(){return(G&6)===0?(An(0,!1),!1):!0}function Xf(){if(R!==null){if(X===0)var l=R.return;else l=R,At=_a=null,Af(l),ue=null,fn=0,l=R;for(;l!==null;)K0(l.alternate,l),l=l.return;R=null}}function he(l,t){var a=l.timeoutHandle;a!==-1&&(l.timeoutHandle=-1,Cv(a)),a=l.cancelPendingCommit,a!==null&&(l.cancelPendingCommit=null,a()),xt=0,Xf(),L=l,R=a=Ot(l.current,null),B=t,X=0,Bl=null,Kt=!1,Te=bn(l,t),Gf=!1,ve=Gl=Qf=pa=ia=P=0,Dl=Ie=null,Yc=!1,(t&8)!==0&&(t|=t&32);var e=l.entangledLanes;if(e!==0)for(l=l.entanglements,e&=t;0<e;){var n=31-jl(e),u=1<<n;t|=l[n],e&=~u}return Ht=t,wu(),a}function rm(l,t){D=null,x.H=sn,t===Ee||t===Wu?(t=fs(),X=3):t===bf?(t=fs(),X=4):X=t===Rf?8:t!==null&&typeof t==\"object\"&&typeof t.then==\"function\"?6:1,Bl=t,R===null&&(P=1,xu(l,Fl(t,l.current)))}function vm(){var l=Ll.current;return l===null?!0:(B&4194048)===B?Pl===null:(B&62914560)===B||(B&536870912)!==0?l===Pl:!1}function ym(){var l=x.H;return x.H=sn,l===null?sn:l}function hm(){var l=x.A;return x.A=mv,l}function Hu(){P=4,Kt||(B&4194048)!==B&&Ll.current!==null||(Te=!0),(ia&134217727)===0&&(pa&134217727)===0||L===null||Jt(L,B,Gl,!1)}function $i(l,t,a){var e=G;G|=2;var n=ym(),u=hm();(L!==l||B!==t)&&(Cu=null,he(l,t)),t=!1;var i=P;l:do try{if(X!==0&&R!==null){var c=R,f=Bl;switch(X){case 8:Xf(),i=6;break l;case 3:case 2:case 9:case 6:Ll.current===null&&(t=!0);var o=X;if(X=0,Bl=null,le(l,c,f,o),a&&Te){i=0;break l}break;default:o=X,X=0,Bl=null,le(l,c,f,o)}}yv(),i=P;break}catch(y){rm(l,y)}while(!0);return t&&l.shellSuspendCounter++,At=_a=null,G=e,x.H=n,x.A=u,R===null&&(L=null,B=0,wu()),i}function yv(){for(;R!==null;)gm(R)}function hv(l,t){var a=G;G|=2;var e=ym(),n=hm();L!==l||B!==t?(Cu=null,Uu=Ql()+500,he(l,t)):Te=bn(l,t);l:do try{if(X!==0&&R!==null){t=R;var u=Bl;t:switch(X){case 1:X=0,Bl=null,le(l,t,u,1);break;case 2:case 9:if(cs(u)){X=0,Bl=null,Us(t);break}t=function(){X!==2&&X!==9||L!==l||(X=7),vt(l)},u.then(t,t);break l;case 3:X=7;break l;case 4:X=5;break l;case 7:cs(u)?(X=0,Bl=null,Us(t)):(X=0,Bl=null,le(l,t,u,7));break;case 5:var i=null;switch(R.tag){case 26:i=R.memoizedState;case 5:case 27:var c=R;if(i?Ym(i):c.stateNode.complete){X=0,Bl=null;var f=c.sibling;if(f!==null)R=f;else{var o=c.return;o!==null?(R=o,ai(o)):R=null}break t}}X=0,Bl=null,le(l,t,u,5);break;case 6:X=0,Bl=null,le(l,t,u,6);break;case 8:Xf(),P=6;break l;default:throw Error(p(462))}}gv();break}catch(y){rm(l,y)}while(!0);return At=_a=null,x.H=e,x.A=n,G=a,R!==null?0:(L=null,B=0,wu(),P)}function gv(){for(;R!==null&&!X1();)gm(R)}function gm(l){var t=L0(l.alternate,l,Ht);l.memoizedProps=l.pendingProps,t===null?ai(l):R=t}function Us(l){var t=l,a=t.alternate;switch(t.tag){case 15:case 0:t=Ns(a,t,t.pendingProps,t.type,void 0,B);break;case 11:t=Ns(a,t,t.pendingProps,t.type.render,t.ref,B);break;case 5:Af(t);default:K0(a,t),t=R=Kd(t,Ht),t=L0(a,t,Ht)}l.memoizedProps=l.pendingProps,t===null?ai(l):R=t}function le(l,t,a,e){At=_a=null,Af(t),ue=null,fn=0;var n=t.return;try{if(uv(l,n,t,a,B)){P=1,xu(l,Fl(a,l.current)),R=null;return}}catch(u){if(n!==null)throw R=n,u;P=1,xu(l,Fl(a,l.current)),R=null;return}t.flags&32768?(Y||e===1?l=!0:Te||(B&536870912)!==0?l=!1:(Kt=l=!0,(e===2||e===9||e===3||e===6)&&(e=Ll.current,e!==null&&e.tag===13&&(e.flags|=16384))),bm(t,l)):ai(t)}function ai(l){var t=l;do{if((t.flags&32768)!==0){bm(t,Kt);return}l=t.return;var a=fv(t.alternate,t,Ht);if(a!==null){R=a;return}if(t=t.sibling,t!==null){R=t;return}R=t=l}while(t!==null);P===0&&(P=5)}function bm(l,t){do{var a=ov(l.alternate,l);if(a!==null){a.flags&=32767,R=a;return}if(a=l.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(l=l.sibling,l!==null)){R=l;return}R=l=a}while(l!==null);P=6,R=null}function Cs(l,t,a,e,n,u,i,c,f){l.cancelPendingCommit=null;do ei();while(cl!==0);if((G&6)!==0)throw Error(p(327));if(t!==null){if(t===l.current)throw Error(p(177));if(u=t.lanes|t.childLanes,u|=df,$1(l,a,u,i,c,f),l===L&&(R=L=null,B=0),ye=t,Pt=l,xt=a,Gc=u,Qc=n,sm=e,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(l.callbackNode=null,l.callbackPriority=0,zv(gu,function(){return Tm(),null})):(l.callbackNode=null,l.callbackPriority=0),e=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||e){e=x.T,x.T=null,n=Q.p,Q.p=2,i=G,G|=4;try{sv(l,t,a)}finally{G=i,Q.p=n,x.T=e}}cl=1,pm(),Sm(),zm()}}function pm(){if(cl===1){cl=0;var l=Pt,t=ye,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=x.T,x.T=null;var e=Q.p;Q.p=2;var n=G;G|=4;try{am(t,l);var u=Lc,i=Yd(l.containerInfo),c=u.focusedElem,f=u.selectionRange;if(i!==c&&c&&c.ownerDocument&&qd(c.ownerDocument.documentElement,c)){if(f!==null&&sf(c)){var o=f.start,y=f.end;if(y===void 0&&(y=o),\"selectionStart\"in c)c.selectionStart=o,c.selectionEnd=Math.min(y,c.value.length);else{var g=c.ownerDocument||document,d=g&&g.defaultView||window;if(d.getSelection){var m=d.getSelection(),S=c.textContent.length,A=Math.min(f.start,S),q=f.end===void 0?A:Math.min(f.end,S);!m.extend&&A>q&&(i=q,q=A,A=i);var r=ls(c,A),s=ls(c,q);if(r&&s&&(m.rangeCount!==1||m.anchorNode!==r.node||m.anchorOffset!==r.offset||m.focusNode!==s.node||m.focusOffset!==s.offset)){var h=g.createRange();h.setStart(r.node,r.offset),m.removeAllRanges(),A>q?(m.addRange(h),m.extend(s.node,s.offset)):(h.setEnd(s.node,s.offset),m.addRange(h))}}}}for(g=[],m=c;m=m.parentNode;)m.nodeType===1&&g.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof c.focus==\"function\"&&c.focus(),c=0;c<g.length;c++){var b=g[c];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}ju=!!Vc,Lc=Vc=null}finally{G=n,Q.p=e,x.T=a}}l.current=t,cl=2}}function Sm(){if(cl===2){cl=0;var l=Pt,t=ye,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=x.T,x.T=null;var e=Q.p;Q.p=2;var n=G;G|=4;try{F0(l,t.alternate,t)}finally{G=n,Q.p=e,x.T=a}}cl=3}}function zm(){if(cl===4||cl===3){cl=0,j1();var l=Pt,t=ye,a=xt,e=sm;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?cl=5:(cl=0,ye=Pt=null,Em(l,l.pendingLanes));var n=l.pendingLanes;if(n===0&&(It=null),af(a),t=t.stateNode,Xl&&typeof Xl.onCommitFiberRoot==\"function\")try{Xl.onCommitFiberRoot(gn,t,void 0,(t.current.flags&128)===128)}catch{}if(e!==null){t=x.T,n=Q.p,Q.p=2,x.T=null;try{for(var u=l.onRecoverableError,i=0;i<e.length;i++){var c=e[i];u(c.value,{componentStack:c.stack})}}finally{x.T=t,Q.p=n}}(xt&3)!==0&&ei(),vt(l),n=l.pendingLanes,(a&261930)!==0&&(n&42)!==0?l===Xc?Pe++:(Pe=0,Xc=l):Pe=0,An(0,!1)}}function Em(l,t){(l.pooledCacheLanes&=t)===0&&(t=l.pooledCache,t!=null&&(l.pooledCache=null,En(t)))}function ei(){return pm(),Sm(),zm(),Tm()}function Tm(){if(cl!==5)return!1;var l=Pt,t=Gc;Gc=0;var a=af(xt),e=x.T,n=Q.p;try{Q.p=32>a?32:a,x.T=null,a=Qc,Qc=null;var u=Pt,i=xt;if(cl=0,ye=Pt=null,xt=0,(G&6)!==0)throw Error(p(331));var c=G;if(G|=4,cm(u.current),nm(u,u.current,i,a),G=c,An(0,!1),Xl&&typeof Xl.onPostCommitFiberRoot==\"function\")try{Xl.onPostCommitFiberRoot(gn,u)}catch{}return!0}finally{Q.p=n,x.T=e,Em(l,t)}}function Hs(l,t,a){t=Fl(a,t),t=Hc(l.stateNode,t,2),l=Ft(l,t,2),l!==null&&(pn(l,2),vt(l))}function j(l,t,a){if(l.tag===3)Hs(l,l,a);else for(;t!==null;){if(t.tag===3){Hs(t,l,a);break}else if(t.tag===1){var e=t.stateNode;if(typeof t.type.getDerivedStateFromError==\"function\"||typeof e.componentDidCatch==\"function\"&&(It===null||!It.has(e))){l=Fl(a,l),a=G0(2),e=Ft(t,a,2),e!==null&&(Q0(a,e,t,l),pn(e,2),vt(e));break}}t=t.return}}function Fi(l,t,a){var e=l.pingCache;if(e===null){e=l.pingCache=new rv;var n=new Set;e.set(t,n)}else n=e.get(t),n===void 0&&(n=new Set,e.set(t,n));n.has(a)||(Gf=!0,n.add(a),l=bv.bind(null,l,t,a),t.then(l,l))}function bv(l,t,a){var e=l.pingCache;e!==null&&e.delete(t),l.pingedLanes|=l.suspendedLanes&a,l.warmLanes&=~a,L===l&&(B&a)===a&&(P===4||P===3&&(B&62914560)===B&&300>Ql()-li?(G&2)===0&&he(l,0):Qf|=a,ve===B&&(ve=0)),vt(l)}function Nm(l,t){t===0&&(t=yd()),l=xa(l,t),l!==null&&(pn(l,t),vt(l))}function pv(l){var t=l.memoizedState,a=0;t!==null&&(a=t.retryLane),Nm(l,a)}function Sv(l,t){var a=0;switch(l.tag){case 31:case 13:var e=l.stateNode,n=l.memoizedState;n!==null&&(a=n.retryLane);break;case 19:e=l.stateNode;break;case 22:e=l.stateNode._retryCache;break;default:throw Error(p(314))}e!==null&&e.delete(t),Nm(l,a)}function zv(l,t){return lf(l,t)}var Ru=null,Za=null,jc=!1,Bu=!1,Ii=!1,wt=0;function vt(l){l!==Za&&l.next===null&&(Za===null?Ru=Za=l:Za=Za.next=l),Bu=!0,jc||(jc=!0,Tv())}function An(l,t){if(!Ii&&Bu){Ii=!0;do for(var a=!1,e=Ru;e!==null;){if(!t)if(l!==0){var n=e.pendingLanes;if(n===0)var u=0;else{var i=e.suspendedLanes,c=e.pingedLanes;u=(1<<31-jl(42|l)+1)-1,u&=n&~(i&~c),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,Rs(e,u))}else u=B,u=Vu(e,e===L?u:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),(u&3)===0||bn(e,u)||(a=!0,Rs(e,u));e=e.next}while(a);Ii=!1}}function Ev(){Am()}function Am(){Bu=jc=!1;var l=0;wt!==0&&Uv()&&(l=wt);for(var t=Ql(),a=null,e=Ru;e!==null;){var n=e.next,u=Om(e,t);u===0?(e.next=null,a===null?Ru=n:a.next=n,n===null&&(Za=a)):(a=e,(l!==0||(u&3)!==0)&&(Bu=!0)),e=n}cl!==0&&cl!==5||An(l,!1),wt!==0&&(wt=0)}function Om(l,t){for(var a=l.suspendedLanes,e=l.pingedLanes,n=l.expirationTimes,u=l.pendingLanes&-62914561;0<u;){var i=31-jl(u),c=1<<i,f=n[i];f===-1?((c&a)===0||(c&e)!==0)&&(n[i]=W1(c,t)):f<=t&&(l.expiredLanes|=c),u&=~c}if(t=L,a=B,a=Vu(l,l===t?a:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),e=l.callbackNode,a===0||l===t&&(X===2||X===9)||l.cancelPendingCommit!==null)return e!==null&&e!==null&&Mi(e),l.callbackNode=null,l.callbackPriority=0;if((a&3)===0||bn(l,a)){if(t=a&-a,t===l.callbackPriority)return t;switch(e!==null&&Mi(e),af(a)){case 2:case 8:a=rd;break;case 32:a=gu;break;case 268435456:a=vd;break;default:a=gu}return e=Mm.bind(null,l),a=lf(a,e),l.callbackPriority=t,l.callbackNode=a,t}return e!==null&&e!==null&&Mi(e),l.callbackPriority=2,l.callbackNode=null,2}function Mm(l,t){if(cl!==0&&cl!==5)return l.callbackNode=null,l.callbackPriority=0,null;var a=l.callbackNode;if(ei()&&l.callbackNode!==a)return null;var e=B;return e=Vu(l,l===L?e:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),e===0?null:(mm(l,e,t),Om(l,Ql()),l.callbackNode!=null&&l.callbackNode===a?Mm.bind(null,l):null)}function Rs(l,t){if(ei())return null;mm(l,t,!0)}function Tv(){Hv(function(){(G&6)!==0?lf(md,Ev):Am()})}function jf(){if(wt===0){var l=de;l===0&&(l=qn,qn<<=1,(qn&261888)===0&&(qn=256)),wt=l}return wt}function Bs(l){return l==null||typeof l==\"symbol\"||typeof l==\"boolean\"?null:typeof l==\"function\"?l:lu(\"\"+l)}function qs(l,t){var a=t.ownerDocument.createElement(\"input\");return a.name=t.name,a.value=t.value,l.id&&a.setAttribute(\"form\",l.id),t.parentNode.insertBefore(a,t),l=new FormData(l),a.parentNode.removeChild(a),l}function Nv(l,t,a,e,n){if(t===\"submit\"&&a&&a.stateNode===n){var u=Bs((n[Cl]||null).action),i=e.submitter;i&&(t=(t=i[Cl]||null)?Bs(t.formAction):i.getAttribute(\"formAction\"),t!==null&&(u=t,i=null));var c=new Lu(\"action\",\"action\",null,e,n);l.push({event:c,listeners:[{instance:null,listener:function(){if(e.defaultPrevented){if(wt!==0){var f=i?qs(n,i):new FormData(n);Uc(a,{pending:!0,data:f,method:n.method,action:u},null,f)}}else typeof u==\"function\"&&(c.preventDefault(),f=i?qs(n,i):new FormData(n),Uc(a,{pending:!0,data:f,method:n.method,action:u},u,f))},currentTarget:n}]})}}for(kn=0;kn<pc.length;kn++)Wn=pc[kn],Ys=Wn.toLowerCase(),Gs=Wn[0].toUpperCase()+Wn.slice(1),ut(Ys,\"on\"+Gs);var Wn,Ys,Gs,kn;ut(Qd,\"onAnimationEnd\");ut(Xd,\"onAnimationIteration\");ut(jd,\"onAnimationStart\");ut(\"dblclick\",\"onDoubleClick\");ut(\"focusin\",\"onFocus\");ut(\"focusout\",\"onBlur\");ut(Zr,\"onTransitionRun\");ut(Vr,\"onTransitionStart\");ut(Lr,\"onTransitionCancel\");ut(Zd,\"onTransitionEnd\");oe(\"onMouseEnter\",[\"mouseout\",\"mouseover\"]);oe(\"onMouseLeave\",[\"mouseout\",\"mouseover\"]);oe(\"onPointerEnter\",[\"pointerout\",\"pointerover\"]);oe(\"onPointerLeave\",[\"pointerout\",\"pointerover\"]);Aa(\"onChange\",\"change click focusin focusout input keydown keyup selectionchange\".split(\" \"));Aa(\"onSelect\",\"focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange\".split(\" \"));Aa(\"onBeforeInput\",[\"compositionend\",\"keypress\",\"textInput\",\"paste\"]);Aa(\"onCompositionEnd\",\"compositionend focusout keydown keypress keyup mousedown\".split(\" \"));Aa(\"onCompositionStart\",\"compositionstart focusout keydown keypress keyup mousedown\".split(\" \"));Aa(\"onCompositionUpdate\",\"compositionupdate focusout keydown keypress keyup mousedown\".split(\" \"));var dn=\"abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting\".split(\" \"),Av=new Set(\"beforetoggle cancel close invalid load scroll scrollend toggle\".split(\" \").concat(dn));function xm(l,t){t=(t&4)!==0;for(var a=0;a<l.length;a++){var e=l[a],n=e.event;e=e.listeners;l:{var u=void 0;if(t)for(var i=e.length-1;0<=i;i--){var c=e[i],f=c.instance,o=c.currentTarget;if(c=c.listener,f!==u&&n.isPropagationStopped())break l;u=c,n.currentTarget=o;try{u(n)}catch(y){pu(y)}n.currentTarget=null,u=f}else for(i=0;i<e.length;i++){if(c=e[i],f=c.instance,o=c.currentTarget,c=c.listener,f!==u&&n.isPropagationStopped())break l;u=c,n.currentTarget=o;try{u(n)}catch(y){pu(y)}n.currentTarget=null,u=f}}}}function H(l,t){var a=t[dc];a===void 0&&(a=t[dc]=new Set);var e=l+\"__bubble\";a.has(e)||(_m(t,l,2,!1),a.add(e))}function Pi(l,t,a){var e=0;t&&(e|=4),_m(a,l,e,t)}var $n=\"_reactListening\"+Math.random().toString(36).slice(2);function Zf(l){if(!l[$n]){l[$n]=!0,Sd.forEach(function(a){a!==\"selectionchange\"&&(Av.has(a)||Pi(a,!1,l),Pi(a,!0,l))});var t=l.nodeType===9?l:l.ownerDocument;t===null||t[$n]||(t[$n]=!0,Pi(\"selectionchange\",!1,t))}}function _m(l,t,a,e){switch(Zm(t)){case 2:var n=Pv;break;case 8:n=ly;break;default:n=Jf}a=n.bind(null,t,a,l),n=void 0,!hc||t!==\"touchstart\"&&t!==\"touchmove\"&&t!==\"wheel\"||(n=!0),e?n!==void 0?l.addEventListener(t,a,{capture:!0,passive:n}):l.addEventListener(t,a,!0):n!==void 0?l.addEventListener(t,a,{passive:n}):l.addEventListener(t,a,!1)}function lc(l,t,a,e,n){var u=e;if((t&1)===0&&(t&2)===0&&e!==null)l:for(;;){if(e===null)return;var i=e.tag;if(i===3||i===4){var c=e.stateNode.containerInfo;if(c===n)break;if(i===4)for(i=e.return;i!==null;){var f=i.tag;if((f===3||f===4)&&i.stateNode.containerInfo===n)return;i=i.return}for(;c!==null;){if(i=Ka(c),i===null)return;if(f=i.tag,f===5||f===6||f===26||f===27){e=u=i;continue l}c=c.parentNode}}e=e.return}xd(function(){var o=u,y=uf(a),g=[];l:{var d=Vd.get(l);if(d!==void 0){var m=Lu,S=l;switch(l){case\"keypress\":if(au(a)===0)break l;case\"keydown\":case\"keyup\":m=Sr;break;case\"focusin\":S=\"focus\",m=Ci;break;case\"focusout\":S=\"blur\",m=Ci;break;case\"beforeblur\":case\"afterblur\":m=Ci;break;case\"click\":if(a.button===2)break l;case\"auxclick\":case\"dblclick\":case\"mousedown\":case\"mousemove\":case\"mouseup\":case\"mouseout\":case\"mouseover\":case\"contextmenu\":m=Ko;break;case\"drag\":case\"dragend\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"dragstart\":case\"drop\":m=fr;break;case\"touchcancel\":case\"touchend\":case\"touchmove\":case\"touchstart\":m=Tr;break;case Qd:case Xd:case jd:m=dr;break;case Zd:m=Ar;break;case\"scroll\":case\"scrollend\":m=ir;break;case\"wheel\":m=Mr;break;case\"copy\":case\"cut\":case\"paste\":m=rr;break;case\"gotpointercapture\":case\"lostpointercapture\":case\"pointercancel\":case\"pointerdown\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"pointerup\":m=wo;break;case\"toggle\":case\"beforetoggle\":m=_r}var A=(t&4)!==0,q=!A&&(l===\"scroll\"||l===\"scrollend\"),r=A?d!==null?d+\"Capture\":null:d;A=[];for(var s=o,h;s!==null;){var b=s;if(h=b.stateNode,b=b.tag,b!==5&&b!==26&&b!==27||h===null||r===null||(b=an(s,r),b!=null&&A.push(mn(s,b,h))),q)break;s=s.return}0<A.length&&(d=new m(d,S,null,a,y),g.push({event:d,listeners:A}))}}if((t&7)===0){l:{if(d=l===\"mouseover\"||l===\"pointerover\",m=l===\"mouseout\"||l===\"pointerout\",d&&a!==yc&&(S=a.relatedTarget||a.fromElement)&&(Ka(S)||S[pe]))break l;if((m||d)&&(d=y.window===y?y:(d=y.ownerDocument)?d.defaultView||d.parentWindow:window,m?(S=a.relatedTarget||a.toElement,m=o,S=S?Ka(S):null,S!==null&&(q=hn(S),A=S.tag,S!==q||A!==5&&A!==27&&A!==6)&&(S=null)):(m=null,S=o),m!==S)){if(A=Ko,b=\"onMouseLeave\",r=\"onMouseEnter\",s=\"mouse\",(l===\"pointerout\"||l===\"pointerover\")&&(A=wo,b=\"onPointerLeave\",r=\"onPointerEnter\",s=\"pointer\"),q=m==null?d:Qe(m),h=S==null?d:Qe(S),d=new A(b,s+\"leave\",m,a,y),d.target=q,d.relatedTarget=h,b=null,Ka(y)===o&&(A=new A(r,s+\"enter\",S,a,y),A.target=h,A.relatedTarget=q,b=A),q=b,m&&S)t:{for(A=Ov,r=m,s=S,h=0,b=r;b;b=A(b))h++;b=0;for(var O=s;O;O=A(O))b++;for(;0<h-b;)r=A(r),h--;for(;0<b-h;)s=A(s),b--;for(;h--;){if(r===s||s!==null&&r===s.alternate){A=r;break t}r=A(r),s=A(s)}A=null}else A=null;m!==null&&Qs(g,d,m,A,!1),S!==null&&q!==null&&Qs(g,q,S,A,!0)}}l:{if(d=o?Qe(o):window,m=d.nodeName&&d.nodeName.toLowerCase(),m===\"select\"||m===\"input\"&&d.type===\"file\")var C=Fo;else if($o(d))if(Rd)C=Qr;else{C=Yr;var T=qr}else m=d.nodeName,!m||m.toLowerCase()!==\"input\"||d.type!==\"checkbox\"&&d.type!==\"radio\"?o&&nf(o.elementType)&&(C=Fo):C=Gr;if(C&&(C=C(l,o))){Hd(g,C,a,y);break l}T&&T(l,d,o),l===\"focusout\"&&o&&d.type===\"number\"&&o.memoizedProps.value!=null&&vc(d,\"number\",d.value)}switch(T=o?Qe(o):window,l){case\"focusin\":($o(T)||T.contentEditable===\"true\")&&(ka=T,gc=o,Le=null);break;case\"focusout\":Le=gc=ka=null;break;case\"mousedown\":bc=!0;break;case\"contextmenu\":case\"mouseup\":case\"dragend\":bc=!1,ts(g,a,y);break;case\"selectionchange\":if(jr)break;case\"keydown\":case\"keyup\":ts(g,a,y)}var z;if(of)l:{switch(l){case\"compositionstart\":var N=\"onCompositionStart\";break l;case\"compositionend\":N=\"onCompositionEnd\";break l;case\"compositionupdate\":N=\"onCompositionUpdate\";break l}N=void 0}else wa?Ud(l,a)&&(N=\"onCompositionEnd\"):l===\"keydown\"&&a.keyCode===229&&(N=\"onCompositionStart\");N&&(Dd&&a.locale!==\"ko\"&&(wa||N!==\"onCompositionStart\"?N===\"onCompositionEnd\"&&wa&&(z=_d()):(Lt=y,cf=\"value\"in Lt?Lt.value:Lt.textContent,wa=!0)),T=qu(o,N),0<T.length&&(N=new Jo(N,l,null,a,y),g.push({event:N,listeners:T}),z?N.data=z:(z=Cd(a),z!==null&&(N.data=z)))),(z=Ur?Cr(l,a):Hr(l,a))&&(N=qu(o,\"onBeforeInput\"),0<N.length&&(T=new Jo(\"onBeforeInput\",\"beforeinput\",null,a,y),g.push({event:T,listeners:N}),T.data=z)),Nv(g,l,o,a,y)}xm(g,t)})}function mn(l,t,a){return{instance:l,listener:t,currentTarget:a}}function qu(l,t){for(var a=t+\"Capture\",e=[];l!==null;){var n=l,u=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||u===null||(n=an(l,a),n!=null&&e.unshift(mn(l,n,u)),n=an(l,t),n!=null&&e.push(mn(l,n,u))),l.tag===3)return e;l=l.return}return[]}function Ov(l){if(l===null)return null;do l=l.return;while(l&&l.tag!==5&&l.tag!==27);return l||null}function Qs(l,t,a,e,n){for(var u=t._reactName,i=[];a!==null&&a!==e;){var c=a,f=c.alternate,o=c.stateNode;if(c=c.tag,f!==null&&f===e)break;c!==5&&c!==26&&c!==27||o===null||(f=o,n?(o=an(a,u),o!=null&&i.unshift(mn(a,o,f))):n||(o=an(a,u),o!=null&&i.push(mn(a,o,f)))),a=a.return}i.length!==0&&l.push({event:t,listeners:i})}var Mv=/\\r\\n?/g,xv=/\\u0000|\\uFFFD/g;function Xs(l){return(typeof l==\"string\"?l:\"\"+l).replace(Mv,`\n`).replace(xv,\"\")}function Dm(l,t){return t=Xs(t),Xs(l)===t}function Z(l,t,a,e,n,u){switch(a){case\"children\":typeof e==\"string\"?t===\"body\"||t===\"textarea\"&&e===\"\"||se(l,e):(typeof e==\"number\"||typeof e==\"bigint\")&&t!==\"body\"&&se(l,\"\"+e);break;case\"className\":Qn(l,\"class\",e);break;case\"tabIndex\":Qn(l,\"tabindex\",e);break;case\"dir\":case\"role\":case\"viewBox\":case\"width\":case\"height\":Qn(l,a,e);break;case\"style\":Md(l,e,u);break;case\"data\":if(t!==\"object\"){Qn(l,\"data\",e);break}case\"src\":case\"href\":if(e===\"\"&&(t!==\"a\"||a!==\"href\")){l.removeAttribute(a);break}if(e==null||typeof e==\"function\"||typeof e==\"symbol\"||typeof e==\"boolean\"){l.removeAttribute(a);break}e=lu(\"\"+e),l.setAttribute(a,e);break;case\"action\":case\"formAction\":if(typeof e==\"function\"){l.setAttribute(a,\"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')\");break}else typeof u==\"function\"&&(a===\"formAction\"?(t!==\"input\"&&Z(l,t,\"name\",n.name,n,null),Z(l,t,\"formEncType\",n.formEncType,n,null),Z(l,t,\"formMethod\",n.formMethod,n,null),Z(l,t,\"formTarget\",n.formTarget,n,null)):(Z(l,t,\"encType\",n.encType,n,null),Z(l,t,\"method\",n.method,n,null),Z(l,t,\"target\",n.target,n,null)));if(e==null||typeof e==\"symbol\"||typeof e==\"boolean\"){l.removeAttribute(a);break}e=lu(\"\"+e),l.setAttribute(a,e);break;case\"onClick\":e!=null&&(l.onclick=Nt);break;case\"onScroll\":e!=null&&H(\"scroll\",l);break;case\"onScrollEnd\":e!=null&&H(\"scrollend\",l);break;case\"dangerouslySetInnerHTML\":if(e!=null){if(typeof e!=\"object\"||!(\"__html\"in e))throw Error(p(61));if(a=e.__html,a!=null){if(n.children!=null)throw Error(p(60));l.innerHTML=a}}break;case\"multiple\":l.multiple=e&&typeof e!=\"function\"&&typeof e!=\"symbol\";break;case\"muted\":l.muted=e&&typeof e!=\"function\"&&typeof e!=\"symbol\";break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"defaultValue\":case\"defaultChecked\":case\"innerHTML\":case\"ref\":break;case\"autoFocus\":break;case\"xlinkHref\":if(e==null||typeof e==\"function\"||typeof e==\"boolean\"||typeof e==\"symbol\"){l.removeAttribute(\"xlink:href\");break}a=lu(\"\"+e),l.setAttributeNS(\"http://www.w3.org/1999/xlink\",\"xlink:href\",a);break;case\"contentEditable\":case\"spellCheck\":case\"draggable\":case\"value\":case\"autoReverse\":case\"externalResourcesRequired\":case\"focusable\":case\"preserveAlpha\":e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"?l.setAttribute(a,\"\"+e):l.removeAttribute(a);break;case\"inert\":case\"allowFullScreen\":case\"async\":case\"autoPlay\":case\"controls\":case\"default\":case\"defer\":case\"disabled\":case\"disablePictureInPicture\":case\"disableRemotePlayback\":case\"formNoValidate\":case\"hidden\":case\"loop\":case\"noModule\":case\"noValidate\":case\"open\":case\"playsInline\":case\"readOnly\":case\"required\":case\"reversed\":case\"scoped\":case\"seamless\":case\"itemScope\":e&&typeof e!=\"function\"&&typeof e!=\"symbol\"?l.setAttribute(a,\"\"):l.removeAttribute(a);break;case\"capture\":case\"download\":e===!0?l.setAttribute(a,\"\"):e!==!1&&e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"?l.setAttribute(a,e):l.removeAttribute(a);break;case\"cols\":case\"rows\":case\"size\":case\"span\":e!=null&&typeof e!=\"function\"&&typeof e!=\"symbol\"&&!isNaN(e)&&1<=e?l.setAttribute(a,e):l.removeAttribute(a);break;case\"rowSpan\":case\"start\":e==null||typeof e==\"function\"||typeof e==\"symbol\"||isNaN(e)?l.removeAttribute(a):l.setAttribute(a,e);break;case\"popover\":H(\"beforetoggle\",l),H(\"toggle\",l),Pn(l,\"popover\",e);break;case\"xlinkActuate\":ht(l,\"http://www.w3.org/1999/xlink\",\"xlink:actuate\",e);break;case\"xlinkArcrole\":ht(l,\"http://www.w3.org/1999/xlink\",\"xlink:arcrole\",e);break;case\"xlinkRole\":ht(l,\"http://www.w3.org/1999/xlink\",\"xlink:role\",e);break;case\"xlinkShow\":ht(l,\"http://www.w3.org/1999/xlink\",\"xlink:show\",e);break;case\"xlinkTitle\":ht(l,\"http://www.w3.org/1999/xlink\",\"xlink:title\",e);break;case\"xlinkType\":ht(l,\"http://www.w3.org/1999/xlink\",\"xlink:type\",e);break;case\"xmlBase\":ht(l,\"http://www.w3.org/XML/1998/namespace\",\"xml:base\",e);break;case\"xmlLang\":ht(l,\"http://www.w3.org/XML/1998/namespace\",\"xml:lang\",e);break;case\"xmlSpace\":ht(l,\"http://www.w3.org/XML/1998/namespace\",\"xml:space\",e);break;case\"is\":Pn(l,\"is\",e);break;case\"innerText\":case\"textContent\":break;default:(!(2<a.length)||a[0]!==\"o\"&&a[0]!==\"O\"||a[1]!==\"n\"&&a[1]!==\"N\")&&(a=nr.get(a)||a,Pn(l,a,e))}}function Zc(l,t,a,e,n,u){switch(a){case\"style\":Md(l,e,u);break;case\"dangerouslySetInnerHTML\":if(e!=null){if(typeof e!=\"object\"||!(\"__html\"in e))throw Error(p(61));if(a=e.__html,a!=null){if(n.children!=null)throw Error(p(60));l.innerHTML=a}}break;case\"children\":typeof e==\"string\"?se(l,e):(typeof e==\"number\"||typeof e==\"bigint\")&&se(l,\"\"+e);break;case\"onScroll\":e!=null&&H(\"scroll\",l);break;case\"onScrollEnd\":e!=null&&H(\"scrollend\",l);break;case\"onClick\":e!=null&&(l.onclick=Nt);break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"innerHTML\":case\"ref\":break;case\"innerText\":case\"textContent\":break;default:if(!zd.hasOwnProperty(a))l:{if(a[0]===\"o\"&&a[1]===\"n\"&&(n=a.endsWith(\"Capture\"),t=a.slice(2,n?a.length-7:void 0),u=l[Cl]||null,u=u!=null?u[a]:null,typeof u==\"function\"&&l.removeEventListener(t,u,n),typeof e==\"function\")){typeof u!=\"function\"&&u!==null&&(a in l?l[a]=null:l.hasAttribute(a)&&l.removeAttribute(a)),l.addEventListener(t,e,n);break l}a in l?l[a]=e:e===!0?l.setAttribute(a,\"\"):Pn(l,a,e)}}}function pl(l,t,a){switch(t){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"img\":H(\"error\",l),H(\"load\",l);var e=!1,n=!1,u;for(u in a)if(a.hasOwnProperty(u)){var i=a[u];if(i!=null)switch(u){case\"src\":e=!0;break;case\"srcSet\":n=!0;break;case\"children\":case\"dangerouslySetInnerHTML\":throw Error(p(137,t));default:Z(l,t,u,i,a,null)}}n&&Z(l,t,\"srcSet\",a.srcSet,a,null),e&&Z(l,t,\"src\",a.src,a,null);return;case\"input\":H(\"invalid\",l);var c=u=i=n=null,f=null,o=null;for(e in a)if(a.hasOwnProperty(e)){var y=a[e];if(y!=null)switch(e){case\"name\":n=y;break;case\"type\":i=y;break;case\"checked\":f=y;break;case\"defaultChecked\":o=y;break;case\"value\":u=y;break;case\"defaultValue\":c=y;break;case\"children\":case\"dangerouslySetInnerHTML\":if(y!=null)throw Error(p(137,t));break;default:Z(l,t,e,y,a,null)}}Nd(l,u,c,f,o,i,n,!1);return;case\"select\":H(\"invalid\",l),e=i=u=null;for(n in a)if(a.hasOwnProperty(n)&&(c=a[n],c!=null))switch(n){case\"value\":u=c;break;case\"defaultValue\":i=c;break;case\"multiple\":e=c;default:Z(l,t,n,c,a,null)}t=u,a=i,l.multiple=!!e,t!=null?ae(l,!!e,t,!1):a!=null&&ae(l,!!e,a,!0);return;case\"textarea\":H(\"invalid\",l),u=n=e=null;for(i in a)if(a.hasOwnProperty(i)&&(c=a[i],c!=null))switch(i){case\"value\":e=c;break;case\"defaultValue\":n=c;break;case\"children\":u=c;break;case\"dangerouslySetInnerHTML\":if(c!=null)throw Error(p(91));break;default:Z(l,t,i,c,a,null)}Od(l,e,n,u);return;case\"option\":for(f in a)a.hasOwnProperty(f)&&(e=a[f],e!=null)&&(f===\"selected\"?l.selected=e&&typeof e!=\"function\"&&typeof e!=\"symbol\":Z(l,t,f,e,a,null));return;case\"dialog\":H(\"beforetoggle\",l),H(\"toggle\",l),H(\"cancel\",l),H(\"close\",l);break;case\"iframe\":case\"object\":H(\"load\",l);break;case\"video\":case\"audio\":for(e=0;e<dn.length;e++)H(dn[e],l);break;case\"image\":H(\"error\",l),H(\"load\",l);break;case\"details\":H(\"toggle\",l);break;case\"embed\":case\"source\":case\"link\":H(\"error\",l),H(\"load\",l);case\"area\":case\"base\":case\"br\":case\"col\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"track\":case\"wbr\":case\"menuitem\":for(o in a)if(a.hasOwnProperty(o)&&(e=a[o],e!=null))switch(o){case\"children\":case\"dangerouslySetInnerHTML\":throw Error(p(137,t));default:Z(l,t,o,e,a,null)}return;default:if(nf(t)){for(y in a)a.hasOwnProperty(y)&&(e=a[y],e!==void 0&&Zc(l,t,y,e,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(e=a[c],e!=null&&Z(l,t,c,e,a,null))}function _v(l,t,a,e){switch(t){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"input\":var n=null,u=null,i=null,c=null,f=null,o=null,y=null;for(m in a){var g=a[m];if(a.hasOwnProperty(m)&&g!=null)switch(m){case\"checked\":break;case\"value\":break;case\"defaultValue\":f=g;default:e.hasOwnProperty(m)||Z(l,t,m,null,e,g)}}for(var d in e){var m=e[d];if(g=a[d],e.hasOwnProperty(d)&&(m!=null||g!=null))switch(d){case\"type\":u=m;break;case\"name\":n=m;break;case\"checked\":o=m;break;case\"defaultChecked\":y=m;break;case\"value\":i=m;break;case\"defaultValue\":c=m;break;case\"children\":case\"dangerouslySetInnerHTML\":if(m!=null)throw Error(p(137,t));break;default:m!==g&&Z(l,t,d,m,e,g)}}rc(l,i,c,f,o,y,u,n);return;case\"select\":m=i=c=d=null;for(u in a)if(f=a[u],a.hasOwnProperty(u)&&f!=null)switch(u){case\"value\":break;case\"multiple\":m=f;default:e.hasOwnProperty(u)||Z(l,t,u,null,e,f)}for(n in e)if(u=e[n],f=a[n],e.hasOwnProperty(n)&&(u!=null||f!=null))switch(n){case\"value\":d=u;break;case\"defaultValue\":c=u;break;case\"multiple\":i=u;default:u!==f&&Z(l,t,n,u,e,f)}t=c,a=i,e=m,d!=null?ae(l,!!a,d,!1):!!e!=!!a&&(t!=null?ae(l,!!a,t,!0):ae(l,!!a,a?[]:\"\",!1));return;case\"textarea\":m=d=null;for(c in a)if(n=a[c],a.hasOwnProperty(c)&&n!=null&&!e.hasOwnProperty(c))switch(c){case\"value\":break;case\"children\":break;default:Z(l,t,c,null,e,n)}for(i in e)if(n=e[i],u=a[i],e.hasOwnProperty(i)&&(n!=null||u!=null))switch(i){case\"value\":d=n;break;case\"defaultValue\":m=n;break;case\"children\":break;case\"dangerouslySetInnerHTML\":if(n!=null)throw Error(p(91));break;default:n!==u&&Z(l,t,i,n,e,u)}Ad(l,d,m);return;case\"option\":for(var S in a)d=a[S],a.hasOwnProperty(S)&&d!=null&&!e.hasOwnProperty(S)&&(S===\"selected\"?l.selected=!1:Z(l,t,S,null,e,d));for(f in e)d=e[f],m=a[f],e.hasOwnProperty(f)&&d!==m&&(d!=null||m!=null)&&(f===\"selected\"?l.selected=d&&typeof d!=\"function\"&&typeof d!=\"symbol\":Z(l,t,f,d,e,m));return;case\"img\":case\"link\":case\"area\":case\"base\":case\"br\":case\"col\":case\"embed\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"source\":case\"track\":case\"wbr\":case\"menuitem\":for(var A in a)d=a[A],a.hasOwnProperty(A)&&d!=null&&!e.hasOwnProperty(A)&&Z(l,t,A,null,e,d);for(o in e)if(d=e[o],m=a[o],e.hasOwnProperty(o)&&d!==m&&(d!=null||m!=null))switch(o){case\"children\":case\"dangerouslySetInnerHTML\":if(d!=null)throw Error(p(137,t));break;default:Z(l,t,o,d,e,m)}return;default:if(nf(t)){for(var q in a)d=a[q],a.hasOwnProperty(q)&&d!==void 0&&!e.hasOwnProperty(q)&&Zc(l,t,q,void 0,e,d);for(y in e)d=e[y],m=a[y],!e.hasOwnProperty(y)||d===m||d===void 0&&m===void 0||Zc(l,t,y,d,e,m);return}}for(var r in a)d=a[r],a.hasOwnProperty(r)&&d!=null&&!e.hasOwnProperty(r)&&Z(l,t,r,null,e,d);for(g in e)d=e[g],m=a[g],!e.hasOwnProperty(g)||d===m||d==null&&m==null||Z(l,t,g,d,e,m)}function js(l){switch(l){case\"css\":case\"script\":case\"font\":case\"img\":case\"image\":case\"input\":case\"link\":return!0;default:return!1}}function Dv(){if(typeof performance.getEntriesByType==\"function\"){for(var l=0,t=0,a=performance.getEntriesByType(\"resource\"),e=0;e<a.length;e++){var n=a[e],u=n.transferSize,i=n.initiatorType,c=n.duration;if(u&&c&&js(i)){for(i=0,c=n.responseEnd,e+=1;e<a.length;e++){var f=a[e],o=f.startTime;if(o>c)break;var y=f.transferSize,g=f.initiatorType;y&&js(g)&&(f=f.responseEnd,i+=y*(f<c?1:(c-o)/(f-o)))}if(--e,t+=8*(u+i)/(n.duration/1e3),l++,10<l)break}}if(0<l)return t/l/1e6}return navigator.connection&&(l=navigator.connection.downlink,typeof l==\"number\")?l:5}var Vc=null,Lc=null;function Yu(l){return l.nodeType===9?l:l.ownerDocument}function Zs(l){switch(l){case\"http://www.w3.org/2000/svg\":return 1;case\"http://www.w3.org/1998/Math/MathML\":return 2;default:return 0}}function Um(l,t){if(l===0)switch(t){case\"svg\":return 1;case\"math\":return 2;default:return 0}return l===1&&t===\"foreignObject\"?0:l}function Kc(l,t){return l===\"textarea\"||l===\"noscript\"||typeof t.children==\"string\"||typeof t.children==\"number\"||typeof t.children==\"bigint\"||typeof t.dangerouslySetInnerHTML==\"object\"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var tc=null;function Uv(){var l=window.event;return l&&l.type===\"popstate\"?l===tc?!1:(tc=l,!0):(tc=null,!1)}var Cm=typeof setTimeout==\"function\"?setTimeout:void 0,Cv=typeof clearTimeout==\"function\"?clearTimeout:void 0,Vs=typeof Promise==\"function\"?Promise:void 0,Hv=typeof queueMicrotask==\"function\"?queueMicrotask:typeof Vs<\"u\"?function(l){return Vs.resolve(null).then(l).catch(Rv)}:Cm;function Rv(l){setTimeout(function(){throw l})}function fa(l){return l===\"head\"}function Ls(l,t){var a=t,e=0;do{var n=a.nextSibling;if(l.removeChild(a),n&&n.nodeType===8)if(a=n.data,a===\"/$\"||a===\"/&\"){if(e===0){l.removeChild(n),be(t);return}e--}else if(a===\"$\"||a===\"$?\"||a===\"$~\"||a===\"$!\"||a===\"&\")e++;else if(a===\"html\")ln(l.ownerDocument.documentElement);else if(a===\"head\"){a=l.ownerDocument.head,ln(a);for(var u=a.firstChild;u;){var i=u.nextSibling,c=u.nodeName;u[Sn]||c===\"SCRIPT\"||c===\"STYLE\"||c===\"LINK\"&&u.rel.toLowerCase()===\"stylesheet\"||a.removeChild(u),u=i}}else a===\"body\"&&ln(l.ownerDocument.body);a=n}while(a);be(t)}function Ks(l,t){var a=l;l=0;do{var e=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display=\"none\"):(a.style.display=a._stashedDisplay||\"\",a.getAttribute(\"style\")===\"\"&&a.removeAttribute(\"style\")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=\"\"):a.nodeValue=a._stashedText||\"\"),e&&e.nodeType===8)if(a=e.data,a===\"/$\"){if(l===0)break;l--}else a!==\"$\"&&a!==\"$?\"&&a!==\"$~\"&&a!==\"$!\"||l++;a=e}while(a)}function Jc(l){var t=l.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case\"HTML\":case\"HEAD\":case\"BODY\":Jc(a),ef(a);continue;case\"SCRIPT\":case\"STYLE\":continue;case\"LINK\":if(a.rel.toLowerCase()===\"stylesheet\")continue}l.removeChild(a)}}function Bv(l,t,a,e){for(;l.nodeType===1;){var n=a;if(l.nodeName.toLowerCase()!==t.toLowerCase()){if(!e&&(l.nodeName!==\"INPUT\"||l.type!==\"hidden\"))break}else if(e){if(!l[Sn])switch(t){case\"meta\":if(!l.hasAttribute(\"itemprop\"))break;return l;case\"link\":if(u=l.getAttribute(\"rel\"),u===\"stylesheet\"&&l.hasAttribute(\"data-precedence\"))break;if(u!==n.rel||l.getAttribute(\"href\")!==(n.href==null||n.href===\"\"?null:n.href)||l.getAttribute(\"crossorigin\")!==(n.crossOrigin==null?null:n.crossOrigin)||l.getAttribute(\"title\")!==(n.title==null?null:n.title))break;return l;case\"style\":if(l.hasAttribute(\"data-precedence\"))break;return l;case\"script\":if(u=l.getAttribute(\"src\"),(u!==(n.src==null?null:n.src)||l.getAttribute(\"type\")!==(n.type==null?null:n.type)||l.getAttribute(\"crossorigin\")!==(n.crossOrigin==null?null:n.crossOrigin))&&u&&l.hasAttribute(\"async\")&&!l.hasAttribute(\"itemprop\"))break;return l;default:return l}}else if(t===\"input\"&&l.type===\"hidden\"){var u=n.name==null?null:\"\"+n.name;if(n.type===\"hidden\"&&l.getAttribute(\"name\")===u)return l}else return l;if(l=lt(l.nextSibling),l===null)break}return null}function qv(l,t,a){if(t===\"\")return null;for(;l.nodeType!==3;)if((l.nodeType!==1||l.nodeName!==\"INPUT\"||l.type!==\"hidden\")&&!a||(l=lt(l.nextSibling),l===null))return null;return l}function Hm(l,t){for(;l.nodeType!==8;)if((l.nodeType!==1||l.nodeName!==\"INPUT\"||l.type!==\"hidden\")&&!t||(l=lt(l.nextSibling),l===null))return null;return l}function wc(l){return l.data===\"$?\"||l.data===\"$~\"}function kc(l){return l.data===\"$!\"||l.data===\"$?\"&&l.ownerDocument.readyState!==\"loading\"}function Yv(l,t){var a=l.ownerDocument;if(l.data===\"$~\")l._reactRetry=t;else if(l.data!==\"$?\"||a.readyState!==\"loading\")t();else{var e=function(){t(),a.removeEventListener(\"DOMContentLoaded\",e)};a.addEventListener(\"DOMContentLoaded\",e),l._reactRetry=e}}function lt(l){for(;l!=null;l=l.nextSibling){var t=l.nodeType;if(t===1||t===3)break;if(t===8){if(t=l.data,t===\"$\"||t===\"$!\"||t===\"$?\"||t===\"$~\"||t===\"&\"||t===\"F!\"||t===\"F\")break;if(t===\"/$\"||t===\"/&\")return null}}return l}var Wc=null;function Js(l){l=l.nextSibling;for(var t=0;l;){if(l.nodeType===8){var a=l.data;if(a===\"/$\"||a===\"/&\"){if(t===0)return lt(l.nextSibling);t--}else a!==\"$\"&&a!==\"$!\"&&a!==\"$?\"&&a!==\"$~\"&&a!==\"&\"||t++}l=l.nextSibling}return null}function ws(l){l=l.previousSibling;for(var t=0;l;){if(l.nodeType===8){var a=l.data;if(a===\"$\"||a===\"$!\"||a===\"$?\"||a===\"$~\"||a===\"&\"){if(t===0)return l;t--}else a!==\"/$\"&&a!==\"/&\"||t++}l=l.previousSibling}return null}function Rm(l,t,a){switch(t=Yu(a),l){case\"html\":if(l=t.documentElement,!l)throw Error(p(452));return l;case\"head\":if(l=t.head,!l)throw Error(p(453));return l;case\"body\":if(l=t.body,!l)throw Error(p(454));return l;default:throw Error(p(451))}}function ln(l){for(var t=l.attributes;t.length;)l.removeAttributeNode(t[0]);ef(l)}var tt=new Map,ks=new Set;function Gu(l){return typeof l.getRootNode==\"function\"?l.getRootNode():l.nodeType===9?l:l.ownerDocument}var Rt=Q.d;Q.d={f:Gv,r:Qv,D:Xv,C:jv,L:Zv,m:Vv,X:Kv,S:Lv,M:Jv};function Gv(){var l=Rt.f(),t=ti();return l||t}function Qv(l){var t=Se(l);t!==null&&t.tag===5&&t.type===\"form\"?M0(t):Rt.r(l)}var Ne=typeof document>\"u\"?null:document;function Bm(l,t,a){var e=Ne;if(e&&typeof t==\"string\"&&t){var n=$l(t);n='link[rel=\"'+l+'\"][href=\"'+n+'\"]',typeof a==\"string\"&&(n+='[crossorigin=\"'+a+'\"]'),ks.has(n)||(ks.add(n),l={rel:l,crossOrigin:a,href:t},e.querySelector(n)===null&&(t=e.createElement(\"link\"),pl(t,\"link\",l),dl(t),e.head.appendChild(t)))}}function Xv(l){Rt.D(l),Bm(\"dns-prefetch\",l,null)}function jv(l,t){Rt.C(l,t),Bm(\"preconnect\",l,t)}function Zv(l,t,a){Rt.L(l,t,a);var e=Ne;if(e&&l&&t){var n='link[rel=\"preload\"][as=\"'+$l(t)+'\"]';t===\"image\"&&a&&a.imageSrcSet?(n+='[imagesrcset=\"'+$l(a.imageSrcSet)+'\"]',typeof a.imageSizes==\"string\"&&(n+='[imagesizes=\"'+$l(a.imageSizes)+'\"]')):n+='[href=\"'+$l(l)+'\"]';var u=n;switch(t){case\"style\":u=ge(l);break;case\"script\":u=Ae(l)}tt.has(u)||(l=W({rel:\"preload\",href:t===\"image\"&&a&&a.imageSrcSet?void 0:l,as:t},a),tt.set(u,l),e.querySelector(n)!==null||t===\"style\"&&e.querySelector(On(u))||t===\"script\"&&e.querySelector(Mn(u))||(t=e.createElement(\"link\"),pl(t,\"link\",l),dl(t),e.head.appendChild(t)))}}function Vv(l,t){Rt.m(l,t);var a=Ne;if(a&&l){var e=t&&typeof t.as==\"string\"?t.as:\"script\",n='link[rel=\"modulepreload\"][as=\"'+$l(e)+'\"][href=\"'+$l(l)+'\"]',u=n;switch(e){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":u=Ae(l)}if(!tt.has(u)&&(l=W({rel:\"modulepreload\",href:l},t),tt.set(u,l),a.querySelector(n)===null)){switch(e){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":if(a.querySelector(Mn(u)))return}e=a.createElement(\"link\"),pl(e,\"link\",l),dl(e),a.head.appendChild(e)}}}function Lv(l,t,a){Rt.S(l,t,a);var e=Ne;if(e&&l){var n=te(e).hoistableStyles,u=ge(l);t=t||\"default\";var i=n.get(u);if(!i){var c={loading:0,preload:null};if(i=e.querySelector(On(u)))c.loading=5;else{l=W({rel:\"stylesheet\",href:l,\"data-precedence\":t},a),(a=tt.get(u))&&Vf(l,a);var f=i=e.createElement(\"link\");dl(f),pl(f,\"link\",l),f._p=new Promise(function(o,y){f.onload=o,f.onerror=y}),f.addEventListener(\"load\",function(){c.loading|=1}),f.addEventListener(\"error\",function(){c.loading|=2}),c.loading|=4,su(i,t,e)}i={type:\"stylesheet\",instance:i,count:1,state:c},n.set(u,i)}}}function Kv(l,t){Rt.X(l,t);var a=Ne;if(a&&l){var e=te(a).hoistableScripts,n=Ae(l),u=e.get(n);u||(u=a.querySelector(Mn(n)),u||(l=W({src:l,async:!0},t),(t=tt.get(n))&&Lf(l,t),u=a.createElement(\"script\"),dl(u),pl(u,\"link\",l),a.head.appendChild(u)),u={type:\"script\",instance:u,count:1,state:null},e.set(n,u))}}function Jv(l,t){Rt.M(l,t);var a=Ne;if(a&&l){var e=te(a).hoistableScripts,n=Ae(l),u=e.get(n);u||(u=a.querySelector(Mn(n)),u||(l=W({src:l,async:!0,type:\"module\"},t),(t=tt.get(n))&&Lf(l,t),u=a.createElement(\"script\"),dl(u),pl(u,\"link\",l),a.head.appendChild(u)),u={type:\"script\",instance:u,count:1,state:null},e.set(n,u))}}function Ws(l,t,a,e){var n=(n=kt.current)?Gu(n):null;if(!n)throw Error(p(446));switch(l){case\"meta\":case\"title\":return null;case\"style\":return typeof a.precedence==\"string\"&&typeof a.href==\"string\"?(t=ge(a.href),a=te(n).hoistableStyles,e=a.get(t),e||(e={type:\"style\",instance:null,count:0,state:null},a.set(t,e)),e):{type:\"void\",instance:null,count:0,state:null};case\"link\":if(a.rel===\"stylesheet\"&&typeof a.href==\"string\"&&typeof a.precedence==\"string\"){l=ge(a.href);var u=te(n).hoistableStyles,i=u.get(l);if(i||(n=n.ownerDocument||n,i={type:\"stylesheet\",instance:null,count:0,state:{loading:0,preload:null}},u.set(l,i),(u=n.querySelector(On(l)))&&!u._p&&(i.instance=u,i.state.loading=5),tt.has(l)||(a={rel:\"preload\",as:\"style\",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},tt.set(l,a),u||wv(n,l,a,i.state))),t&&e===null)throw Error(p(528,\"\"));return i}if(t&&e!==null)throw Error(p(529,\"\"));return null;case\"script\":return t=a.async,a=a.src,typeof a==\"string\"&&t&&typeof t!=\"function\"&&typeof t!=\"symbol\"?(t=Ae(a),a=te(n).hoistableScripts,e=a.get(t),e||(e={type:\"script\",instance:null,count:0,state:null},a.set(t,e)),e):{type:\"void\",instance:null,count:0,state:null};default:throw Error(p(444,l))}}function ge(l){return'href=\"'+$l(l)+'\"'}function On(l){return'link[rel=\"stylesheet\"]['+l+\"]\"}function qm(l){return W({},l,{\"data-precedence\":l.precedence,precedence:null})}function wv(l,t,a,e){l.querySelector('link[rel=\"preload\"][as=\"style\"]['+t+\"]\")?e.loading=1:(t=l.createElement(\"link\"),e.preload=t,t.addEventListener(\"load\",function(){return e.loading|=1}),t.addEventListener(\"error\",function(){return e.loading|=2}),pl(t,\"link\",a),dl(t),l.head.appendChild(t))}function Ae(l){return'[src=\"'+$l(l)+'\"]'}function Mn(l){return\"script[async]\"+l}function $s(l,t,a){if(t.count++,t.instance===null)switch(t.type){case\"style\":var e=l.querySelector('style[data-href~=\"'+$l(a.href)+'\"]');if(e)return t.instance=e,dl(e),e;var n=W({},a,{\"data-href\":a.href,\"data-precedence\":a.precedence,href:null,precedence:null});return e=(l.ownerDocument||l).createElement(\"style\"),dl(e),pl(e,\"style\",n),su(e,a.precedence,l),t.instance=e;case\"stylesheet\":n=ge(a.href);var u=l.querySelector(On(n));if(u)return t.state.loading|=4,t.instance=u,dl(u),u;e=qm(a),(n=tt.get(n))&&Vf(e,n),u=(l.ownerDocument||l).createElement(\"link\"),dl(u);var i=u;return i._p=new Promise(function(c,f){i.onload=c,i.onerror=f}),pl(u,\"link\",e),t.state.loading|=4,su(u,a.precedence,l),t.instance=u;case\"script\":return u=Ae(a.src),(n=l.querySelector(Mn(u)))?(t.instance=n,dl(n),n):(e=a,(n=tt.get(u))&&(e=W({},a),Lf(e,n)),l=l.ownerDocument||l,n=l.createElement(\"script\"),dl(n),pl(n,\"link\",e),l.head.appendChild(n),t.instance=n);case\"void\":return null;default:throw Error(p(443,t.type))}else t.type===\"stylesheet\"&&(t.state.loading&4)===0&&(e=t.instance,t.state.loading|=4,su(e,a.precedence,l));return t.instance}function su(l,t,a){for(var e=a.querySelectorAll('link[rel=\"stylesheet\"][data-precedence],style[data-precedence]'),n=e.length?e[e.length-1]:null,u=n,i=0;i<e.length;i++){var c=e[i];if(c.dataset.precedence===t)u=c;else if(u!==n)break}u?u.parentNode.insertBefore(l,u.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(l,t.firstChild))}function Vf(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.title==null&&(l.title=t.title)}function Lf(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.integrity==null&&(l.integrity=t.integrity)}var du=null;function Fs(l,t,a){if(du===null){var e=new Map,n=du=new Map;n.set(a,e)}else n=du,e=n.get(a),e||(e=new Map,n.set(a,e));if(e.has(l))return e;for(e.set(l,null),a=a.getElementsByTagName(l),n=0;n<a.length;n++){var u=a[n];if(!(u[Sn]||u[hl]||l===\"link\"&&u.getAttribute(\"rel\")===\"stylesheet\")&&u.namespaceURI!==\"http://www.w3.org/2000/svg\"){var i=u.getAttribute(t)||\"\";i=l+i;var c=e.get(i);c?c.push(u):e.set(i,[u])}}return e}function Is(l,t,a){l=l.ownerDocument||l,l.head.insertBefore(a,t===\"title\"?l.querySelector(\"head > title\"):null)}function kv(l,t,a){if(a===1||t.itemProp!=null)return!1;switch(l){case\"meta\":case\"title\":return!0;case\"style\":if(typeof t.precedence!=\"string\"||typeof t.href!=\"string\"||t.href===\"\")break;return!0;case\"link\":if(typeof t.rel!=\"string\"||typeof t.href!=\"string\"||t.href===\"\"||t.onLoad||t.onError)break;return t.rel===\"stylesheet\"?(l=t.disabled,typeof t.precedence==\"string\"&&l==null):!0;case\"script\":if(t.async&&typeof t.async!=\"function\"&&typeof t.async!=\"symbol\"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==\"string\")return!0}return!1}function Ym(l){return!(l.type===\"stylesheet\"&&(l.state.loading&3)===0)}function Wv(l,t,a,e){if(a.type===\"stylesheet\"&&(typeof e.media!=\"string\"||matchMedia(e.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=ge(e.href),u=t.querySelector(On(n));if(u){t=u._p,t!==null&&typeof t==\"object\"&&typeof t.then==\"function\"&&(l.count++,l=Qu.bind(l),t.then(l,l)),a.state.loading|=4,a.instance=u,dl(u);return}u=t.ownerDocument||t,e=qm(e),(n=tt.get(n))&&Vf(e,n),u=u.createElement(\"link\"),dl(u);var i=u;i._p=new Promise(function(c,f){i.onload=c,i.onerror=f}),pl(u,\"link\",e),a.instance=u}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(l.count++,a=Qu.bind(l),t.addEventListener(\"load\",a),t.addEventListener(\"error\",a))}}var ac=0;function $v(l,t){return l.stylesheets&&l.count===0&&mu(l,l.stylesheets),0<l.count||0<l.imgCount?function(a){var e=setTimeout(function(){if(l.stylesheets&&mu(l,l.stylesheets),l.unsuspend){var u=l.unsuspend;l.unsuspend=null,u()}},6e4+t);0<l.imgBytes&&ac===0&&(ac=62500*Dv());var n=setTimeout(function(){if(l.waitingForImages=!1,l.count===0&&(l.stylesheets&&mu(l,l.stylesheets),l.unsuspend)){var u=l.unsuspend;l.unsuspend=null,u()}},(l.imgBytes>ac?50:800)+t);return l.unsuspend=a,function(){l.unsuspend=null,clearTimeout(e),clearTimeout(n)}}:null}function Qu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)mu(this,this.stylesheets);else if(this.unsuspend){var l=this.unsuspend;this.unsuspend=null,l()}}}var Xu=null;function mu(l,t){l.stylesheets=null,l.unsuspend!==null&&(l.count++,Xu=new Map,t.forEach(Fv,l),Xu=null,Qu.call(l))}function Fv(l,t){if(!(t.state.loading&4)){var a=Xu.get(l);if(a)var e=a.get(null);else{a=new Map,Xu.set(l,a);for(var n=l.querySelectorAll(\"link[data-precedence],style[data-precedence]\"),u=0;u<n.length;u++){var i=n[u];(i.nodeName===\"LINK\"||i.getAttribute(\"media\")!==\"not all\")&&(a.set(i.dataset.precedence,i),e=i)}e&&a.set(null,e)}n=t.instance,i=n.getAttribute(\"data-precedence\"),u=a.get(i)||e,u===e&&a.set(null,n),a.set(i,n),this.count++,e=Qu.bind(this),n.addEventListener(\"load\",e),n.addEventListener(\"error\",e),u?u.parentNode.insertBefore(n,u.nextSibling):(l=l.nodeType===9?l.head:l,l.insertBefore(n,l.firstChild)),t.state.loading|=4}}var rn={$$typeof:Tt,Provider:null,Consumer:null,_currentValue:ya,_currentValue2:ya,_threadCount:0};function Iv(l,t,a,e,n,u,i,c,f){this.tag=1,this.containerInfo=l,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xi(0),this.hiddenUpdates=xi(null),this.identifierPrefix=e,this.onUncaughtError=n,this.onCaughtError=u,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.incompleteTransitions=new Map}function Gm(l,t,a,e,n,u,i,c,f,o,y,g){return l=new Iv(l,t,a,i,f,o,y,g,c),t=1,u===!0&&(t|=24),u=Yl(3,null,null,t),l.current=u,u.stateNode=l,t=hf(),t.refCount++,l.pooledCache=t,t.refCount++,u.memoizedState={element:e,isDehydrated:a,cache:t},pf(u),l}function Qm(l){return l?(l=Fa,l):Fa}function Xm(l,t,a,e,n,u){n=Qm(n),e.context===null?e.context=n:e.pendingContext=n,e=$t(t),e.payload={element:a},u=u===void 0?null:u,u!==null&&(e.callback=u),a=Ft(l,e,t),a!==null&&(Ul(a,l,t),Je(a,l,t))}function Ps(l,t){if(l=l.memoizedState,l!==null&&l.dehydrated!==null){var a=l.retryLane;l.retryLane=a!==0&&a<t?a:t}}function Kf(l,t){Ps(l,t),(l=l.alternate)&&Ps(l,t)}function jm(l){if(l.tag===13||l.tag===31){var t=xa(l,67108864);t!==null&&Ul(t,l,67108864),Kf(l,67108864)}}function ld(l){if(l.tag===13||l.tag===31){var t=Zl();t=tf(t);var a=xa(l,t);a!==null&&Ul(a,l,t),Kf(l,t)}}var ju=!0;function Pv(l,t,a,e){var n=x.T;x.T=null;var u=Q.p;try{Q.p=2,Jf(l,t,a,e)}finally{Q.p=u,x.T=n}}function ly(l,t,a,e){var n=x.T;x.T=null;var u=Q.p;try{Q.p=8,Jf(l,t,a,e)}finally{Q.p=u,x.T=n}}function Jf(l,t,a,e){if(ju){var n=$c(e);if(n===null)lc(l,t,e,Zu,a),td(l,e);else if(ay(n,l,t,a,e))e.stopPropagation();else if(td(l,e),t&4&&-1<ty.indexOf(l)){for(;n!==null;){var u=Se(n);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var i=ma(u.pendingLanes);if(i!==0){var c=u;for(c.pendingLanes|=2,c.entangledLanes|=2;i;){var f=1<<31-jl(i);c.entanglements[1]|=f,i&=~f}vt(u),(G&6)===0&&(Uu=Ql()+500,An(0,!1))}}break;case 31:case 13:c=xa(u,2),c!==null&&Ul(c,u,2),ti(),Kf(u,2)}if(u=$c(e),u===null&&lc(l,t,e,Zu,a),u===n)break;n=u}n!==null&&e.stopPropagation()}else lc(l,t,e,null,a)}}function $c(l){return l=uf(l),wf(l)}var Zu=null;function wf(l){if(Zu=null,l=Ka(l),l!==null){var t=hn(l);if(t===null)l=null;else{var a=t.tag;if(a===13){if(l=cd(t),l!==null)return l;l=null}else if(a===31){if(l=fd(t),l!==null)return l;l=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;l=null}else t!==l&&(l=null)}}return Zu=l,null}function Zm(l){switch(l){case\"beforetoggle\":case\"cancel\":case\"click\":case\"close\":case\"contextmenu\":case\"copy\":case\"cut\":case\"auxclick\":case\"dblclick\":case\"dragend\":case\"dragstart\":case\"drop\":case\"focusin\":case\"focusout\":case\"input\":case\"invalid\":case\"keydown\":case\"keypress\":case\"keyup\":case\"mousedown\":case\"mouseup\":case\"paste\":case\"pause\":case\"play\":case\"pointercancel\":case\"pointerdown\":case\"pointerup\":case\"ratechange\":case\"reset\":case\"resize\":case\"seeked\":case\"submit\":case\"toggle\":case\"touchcancel\":case\"touchend\":case\"touchstart\":case\"volumechange\":case\"change\":case\"selectionchange\":case\"textInput\":case\"compositionstart\":case\"compositionend\":case\"compositionupdate\":case\"beforeblur\":case\"afterblur\":case\"beforeinput\":case\"blur\":case\"fullscreenchange\":case\"focus\":case\"hashchange\":case\"popstate\":case\"select\":case\"selectstart\":return 2;case\"drag\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"mousemove\":case\"mouseout\":case\"mouseover\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"scroll\":case\"touchmove\":case\"wheel\":case\"mouseenter\":case\"mouseleave\":case\"pointerenter\":case\"pointerleave\":return 8;case\"message\":switch(Z1()){case md:return 2;case rd:return 8;case gu:case V1:return 32;case vd:return 268435456;default:return 32}default:return 32}}var Fc=!1,la=null,ta=null,aa=null,vn=new Map,yn=new Map,Zt=[],ty=\"mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset\".split(\" \");function td(l,t){switch(l){case\"focusin\":case\"focusout\":la=null;break;case\"dragenter\":case\"dragleave\":ta=null;break;case\"mouseover\":case\"mouseout\":aa=null;break;case\"pointerover\":case\"pointerout\":vn.delete(t.pointerId);break;case\"gotpointercapture\":case\"lostpointercapture\":yn.delete(t.pointerId)}}function Be(l,t,a,e,n,u){return l===null||l.nativeEvent!==u?(l={blockedOn:t,domEventName:a,eventSystemFlags:e,nativeEvent:u,targetContainers:[n]},t!==null&&(t=Se(t),t!==null&&jm(t)),l):(l.eventSystemFlags|=e,t=l.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),l)}function ay(l,t,a,e,n){switch(t){case\"focusin\":return la=Be(la,l,t,a,e,n),!0;case\"dragenter\":return ta=Be(ta,l,t,a,e,n),!0;case\"mouseover\":return aa=Be(aa,l,t,a,e,n),!0;case\"pointerover\":var u=n.pointerId;return vn.set(u,Be(vn.get(u)||null,l,t,a,e,n)),!0;case\"gotpointercapture\":return u=n.pointerId,yn.set(u,Be(yn.get(u)||null,l,t,a,e,n)),!0}return!1}function Vm(l){var t=Ka(l.target);if(t!==null){var a=hn(t);if(a!==null){if(t=a.tag,t===13){if(t=cd(a),t!==null){l.blockedOn=t,Go(l.priority,function(){ld(a)});return}}else if(t===31){if(t=fd(a),t!==null){l.blockedOn=t,Go(l.priority,function(){ld(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){l.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}l.blockedOn=null}function ru(l){if(l.blockedOn!==null)return!1;for(var t=l.targetContainers;0<t.length;){var a=$c(l.nativeEvent);if(a===null){a=l.nativeEvent;var e=new a.constructor(a.type,a);yc=e,a.target.dispatchEvent(e),yc=null}else return t=Se(a),t!==null&&jm(t),l.blockedOn=a,!1;t.shift()}return!0}function ad(l,t,a){ru(l)&&a.delete(t)}function ey(){Fc=!1,la!==null&&ru(la)&&(la=null),ta!==null&&ru(ta)&&(ta=null),aa!==null&&ru(aa)&&(aa=null),vn.forEach(ad),yn.forEach(ad)}function Fn(l,t){l.blockedOn===t&&(l.blockedOn=null,Fc||(Fc=!0,fl.unstable_scheduleCallback(fl.unstable_NormalPriority,ey)))}var In=null;function ed(l){In!==l&&(In=l,fl.unstable_scheduleCallback(fl.unstable_NormalPriority,function(){In===l&&(In=null);for(var t=0;t<l.length;t+=3){var a=l[t],e=l[t+1],n=l[t+2];if(typeof e!=\"function\"){if(wf(e||a)===null)continue;break}var u=Se(a);u!==null&&(l.splice(t,3),t-=3,Uc(u,{pending:!0,data:n,method:a.method,action:e},e,n))}}))}function be(l){function t(f){return Fn(f,l)}la!==null&&Fn(la,l),ta!==null&&Fn(ta,l),aa!==null&&Fn(aa,l),vn.forEach(t),yn.forEach(t);for(var a=0;a<Zt.length;a++){var e=Zt[a];e.blockedOn===l&&(e.blockedOn=null)}for(;0<Zt.length&&(a=Zt[0],a.blockedOn===null);)Vm(a),a.blockedOn===null&&Zt.shift();if(a=(l.ownerDocument||l).$$reactFormReplay,a!=null)for(e=0;e<a.length;e+=3){var n=a[e],u=a[e+1],i=n[Cl]||null;if(typeof u==\"function\")i||ed(a);else if(i){var c=null;if(u&&u.hasAttribute(\"formAction\")){if(n=u,i=u[Cl]||null)c=i.formAction;else if(wf(n)!==null)continue}else c=i.action;typeof c==\"function\"?a[e+1]=c:(a.splice(e,3),e-=3),ed(a)}}}function Lm(){function l(u){u.canIntercept&&u.info===\"react-transition\"&&u.intercept({handler:function(){return new Promise(function(i){return n=i})},focusReset:\"manual\",scroll:\"manual\"})}function t(){n!==null&&(n(),n=null),e||setTimeout(a,20)}function a(){if(!e&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:\"react-transition\",history:\"replace\"})}}if(typeof navigation==\"object\"){var e=!1,n=null;return navigation.addEventListener(\"navigate\",l),navigation.addEventListener(\"navigatesuccess\",t),navigation.addEventListener(\"navigateerror\",t),setTimeout(a,100),function(){e=!0,navigation.removeEventListener(\"navigate\",l),navigation.removeEventListener(\"navigatesuccess\",t),navigation.removeEventListener(\"navigateerror\",t),n!==null&&(n(),n=null)}}}function kf(l){this._internalRoot=l}ni.prototype.render=kf.prototype.render=function(l){var t=this._internalRoot;if(t===null)throw Error(p(409));var a=t.current,e=Zl();Xm(a,e,l,t,null,null)};ni.prototype.unmount=kf.prototype.unmount=function(){var l=this._internalRoot;if(l!==null){this._internalRoot=null;var t=l.containerInfo;Xm(l.current,2,null,l,null,null),ti(),t[pe]=null}};function ni(l){this._internalRoot=l}ni.prototype.unstable_scheduleHydration=function(l){if(l){var t=pd();l={blockedOn:null,target:l,priority:t};for(var a=0;a<Zt.length&&t!==0&&t<Zt[a].priority;a++);Zt.splice(a,0,l),a===0&&Vm(l)}};var nd=ud.version;if(nd!==\"19.2.8\")throw Error(p(527,nd,\"19.2.8\"));Q.findDOMNode=function(l){var t=l._reactInternals;if(t===void 0)throw typeof l.render==\"function\"?Error(p(188)):(l=Object.keys(l).join(\",\"),Error(p(268,l)));return l=B1(t),l=l!==null?od(l):null,l=l===null?null:l.stateNode,l};var ny={bundleType:0,version:\"19.2.8\",rendererPackageName:\"react-dom\",currentDispatcherRef:x,reconcilerVersion:\"19.2.8\"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<\"u\"&&(qe=__REACT_DEVTOOLS_GLOBAL_HOOK__,!qe.isDisabled&&qe.supportsFiber))try{gn=qe.inject(ny),Xl=qe}catch{}var qe;ui.createRoot=function(l,t){if(!id(l))throw Error(p(299));var a=!1,e=\"\",n=B0,u=q0,i=Y0;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(e=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Gm(l,1,!1,null,null,a,e,null,n,u,i,Lm),l[pe]=t.current,Zf(l),new kf(t)};ui.hydrateRoot=function(l,t,a){if(!id(l))throw Error(p(299));var e=!1,n=\"\",u=B0,i=q0,c=Y0,f=null;return a!=null&&(a.unstable_strictMode===!0&&(e=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(i=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(f=a.formState)),t=Gm(l,1,!0,t,a??null,e,n,f,u,i,c,Lm),t.context=Qm(null),a=t.current,e=Zl(),e=tf(e),n=$t(e),n.callback=null,Ft(a,n,e),a=e,t.current.lanes=a,pn(t,a),vt(t),l[pe]=t.current,Zf(l),new ni(t)};ui.version=\"19.2.8\"});var km=ct((qy,wm)=>{\"use strict\";function Jm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Jm)}catch(l){console.error(l)}}Jm(),wm.exports=Km()});var l1=ct(ci=>{\"use strict\";var uy=Symbol.for(\"react.transitional.element\"),iy=Symbol.for(\"react.fragment\");function Pm(l,t,a){var e=null;if(a!==void 0&&(e=\"\"+a),t.key!==void 0&&(e=\"\"+t.key),\"key\"in t){a={};for(var n in t)n!==\"key\"&&(a[n]=t[n])}else a=t;return t=a.ref,{$$typeof:uy,type:l,key:e,ref:t!==void 0?t:null,props:a}}ci.Fragment=iy;ci.jsx=Pm;ci.jsxs=Pm});var it=ct((Ly,t1)=>{\"use strict\";t1.exports=l1()});var i1=Ol(km(),1);var vl=Ol(Ya(),1);var Da={get(l){try{return localStorage.getItem(l)}catch{return null}},set(l,t){try{localStorage.setItem(l,t)}catch{}}},xn=()=>{let l=Da.get(\"gp.id\");l||(l=crypto.randomUUID(),Da.set(\"gp.id\",l));let t=Da.get(\"gp.secret\");return t||(t=crypto.randomUUID()+crypto.randomUUID(),Da.set(\"gp.secret\",t)),{id:l,secret:t,name:Da.get(\"gp.name\")||\"\"}},Wm=l=>Da.set(\"gp.id\",l),_n=l=>Da.set(\"gp.name\",l);function ii(l,t,a){let e=location.protocol===\"https:\"?\"wss\":\"ws\",n=new WebSocket(`${e}://${location.host}/ws`),u=new Promise(i=>{n.onopen=()=>n.send(JSON.stringify({t:\"hello\",id:l.id,name:l.name,secret:l.secret})),n.onmessage=c=>{let f=JSON.parse(c.data);f.t===\"hello-ok\"?i(f):t(f)}});return n.onclose=()=>a&&a(),{ready:u,send:i=>n.readyState===1&&n.send(JSON.stringify(i)),close:()=>n.close()}}var $m=()=>{for(let l of[\"gp.id\",\"gp.secret\",\"gp.name\"])try{localStorage.removeItem(l)}catch{}};async function oa(l,t,a){let e=await fetch(l,{method:a?\"POST\":\"GET\",headers:{\"content-type\":\"application/json\",\"x-id\":t.id,\"x-secret\":t.secret,\"x-name\":encodeURIComponent(t.name||\"\")},body:a?JSON.stringify(a):void 0});if(!e.ok)throw new Error(String(e.status));return e.json()}var Fm={iceServers:[{urls:\"stun:stun.l.google.com:19302\"}]};function Im(l,t){let a=null,e=new Map,n=new Map;async function u(c){if(!a||e.has(c))return;let f=new RTCPeerConnection(Fm);e.set(c,f),a.getTracks().forEach(y=>f.addTrack(y,a)),f.onicecandidate=y=>y.candidate&&l(c,{kind:\"ice\",dir:\"out\",c:y.candidate});let o=await f.createOffer();await f.setLocalDescription(o),l(c,{kind:\"offer\",sdp:o})}async function i(c,f){if(f.kind===\"offer\"){let o=new RTCPeerConnection(Fm);n.get(c)?.close(),n.set(c,o),o.ontrack=g=>t(c,g.streams[0]),o.onicecandidate=g=>g.candidate&&l(c,{kind:\"ice\",dir:\"in\",c:g.candidate}),await o.setRemoteDescription(f.sdp);let y=await o.createAnswer();await o.setLocalDescription(y),l(c,{kind:\"answer\",sdp:y})}else f.kind===\"answer\"?await e.get(c)?.setRemoteDescription(f.sdp):f.kind===\"ice\"&&await(f.dir===\"out\"?n:e).get(c)?.addIceCandidate(f.c).catch(()=>{})}return{async start(c){if(!a){a=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}});for(let f of c)u(f)}},stop(){a?.getTracks().forEach(c=>c.stop()),a=null,e.forEach(c=>c.close()),e.clear()},mute(c){a?.getAudioTracks().forEach(f=>f.enabled=!c)},peerJoined(c){u(c)},peerLeft(c){e.get(c)?.close(),e.delete(c),n.get(c)?.close(),n.delete(c)},onSignal:i,destroy(){this.stop(),n.forEach(c=>c.close()),n.clear()},get active(){return!!a}}}var Al=Ol(Ya(),1);var U=Ol(it(),1),cy=[\"https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js\",\"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js\"],fy=l=>new Promise((t,a)=>{if(document.querySelector(`script[src=\"${l}\"]`))return t();let e=document.createElement(\"script\");e.src=l,e.onload=t,e.onerror=()=>a(new Error(\"sdk\")),document.head.appendChild(e)}),oy={\"auth/popup-closed-by-user\":\"\\u0623\\u063A\\u0644\\u0642\\u062A \\u0646\\u0627\\u0641\\u0630\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0642\\u0628\\u0644 \\u0627\\u0644\\u0625\\u0643\\u0645\\u0627\\u0644.\",\"auth/invalid-phone-number\":\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D. \\u0627\\u0643\\u062A\\u0628\\u0647 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\\u060C \\u0645\\u062B\\u0644 +9665xxxxxxxx.\",\"auth/invalid-verification-code\":\"\\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D.\",\"auth/code-expired\":\"\\u0627\\u0646\\u062A\\u0647\\u062A \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0627\\u0644\\u0631\\u0645\\u0632. \\u0627\\u0637\\u0644\\u0628 \\u0631\\u0645\\u0632\\u064B\\u0627 \\u062C\\u062F\\u064A\\u062F\\u064B\\u0627.\",\"auth/too-many-requests\":\"\\u0645\\u062D\\u0627\\u0648\\u0644\\u0627\\u062A \\u0643\\u062B\\u064A\\u0631\\u0629. \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627 \\u062B\\u0645 \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\",\"auth/account-exists-with-different-credential\":\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628 \\u0645\\u0633\\u062C\\u0644 \\u0628\\u0637\\u0631\\u064A\\u0642\\u0629 \\u062F\\u062E\\u0648\\u0644 \\u0623\\u062E\\u0631\\u0649. \\u0627\\u0633\\u062A\\u062E\\u062F\\u0645 \\u0627\\u0644\\u0637\\u0631\\u064A\\u0642\\u0629 \\u0627\\u0644\\u0623\\u0648\\u0644\\u0649.\"};function Wf({onDone:l}){let[t,a]=(0,Al.useState)(void 0),[e,n]=(0,Al.useState)(null),[u,i]=(0,Al.useState)(\"pick\"),[c,f]=(0,Al.useState)(\"+966\"),[o,y]=(0,Al.useState)(\"\"),[g,d]=(0,Al.useState)(\"\"),[m,S]=(0,Al.useState)(\"\"),[A,q]=(0,Al.useState)(!1),r=(0,Al.useRef)(null),s=(0,Al.useRef)(null),h=(0,Al.useRef)(null);(0,Al.useEffect)(()=>{fetch(\"/api/config\").then(N=>N.json()).then(async N=>{if(a(N.firebase),!!N.firebase)try{for(let Sl of cy)await fy(Sl);let M=window.firebase;M.apps.length||M.initializeApp(N.firebase),M.auth().languageCode=\"ar\",n(M)}catch{S(\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u062D\\u0645\\u064A\\u0644 \\u062E\\u062F\\u0645\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644 \\u0648\\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}}).catch(()=>a(null))},[]);let b=async(N,M)=>{let Sl=xn(),Rl=await fetch(\"/api/login\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify({idToken:N,secret:Sl.secret,name:M})});if(!Rl.ok)throw new Error(\"login\");let ll=await Rl.json();if(ll.needName){s.current=N,i(\"name\");return}Wm(ll.id),_n(ll.name),l({...Sl,id:ll.id,name:ll.name})},O=async N=>{S(\"\"),q(!0);try{await N()}catch(M){S(oy[M.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}finally{q(!1)}},C=N=>O(async()=>{let M=await e.auth().signInWithPopup(N());await b(await M.user.getIdToken())}),T=()=>O(async()=>{h.current||=new e.auth.RecaptchaVerifier(\"recaptcha\",{size:\"invisible\"}),r.current=await e.auth().signInWithPhoneNumber(c.trim(),h.current),i(\"code\")}),z=()=>O(async()=>{let N=await r.current.confirm(o.trim());await b(await N.user.getIdToken())});return t===void 0?(0,U.jsx)(\"main\",{className:\"app\",children:(0,U.jsx)(\"div\",{className:\"skeleton\"})}):t===null?(0,U.jsxs)(\"main\",{className:\"app\",children:[(0,U.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,U.jsxs)(\"form\",{className:\"card\",style:{display:\"grid\",gap:12},onSubmit:N=>{N.preventDefault();let M=g.trim();M&&(_n(M),l({...xn(),name:M}))},children:[(0,U.jsx)(\"p\",{className:\"muted\",children:\"\\u0648\\u0636\\u0639 \\u0627\\u0644\\u062A\\u0637\\u0648\\u064A\\u0631: \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0627\\u0644\\u062D\\u0642\\u064A\\u0642\\u064A \\u063A\\u064A\\u0631 \\u0645\\u0641\\u0639\\u0651\\u0644 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062E\\u0627\\u062F\\u0645.\"}),(0,U.jsx)(\"label\",{htmlFor:\"n\",children:\"\\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643\"}),(0,U.jsx)(\"input\",{id:\"n\",value:g,maxLength:20,onChange:N=>d(N.target.value),autoFocus:!0}),(0,U.jsx)(\"button\",{className:\"btn primary\",disabled:!g.trim(),children:\"\\u0627\\u0628\\u062F\\u0623\"})]})]}):(0,U.jsxs)(\"main\",{className:\"app\",children:[(0,U.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,U.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12},children:[u===\"pick\"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(\"h2\",{children:\"\\u0633\\u062C\\u0651\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644\"}),(0,U.jsx)(\"button\",{className:\"btn\",disabled:!e||A,onClick:()=>C(()=>new e.auth.GoogleAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0642\\u0648\\u0642\\u0644\"}),(0,U.jsx)(\"button\",{className:\"btn\",disabled:!e||A,onClick:()=>C(()=>new e.auth.OAuthProvider(\"apple.com\")),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0623\\u0628\\u0644\"}),(0,U.jsx)(\"button\",{className:\"btn\",disabled:!e||A,onClick:()=>C(()=>new e.auth.FacebookAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0641\\u064A\\u0633\\u0628\\u0648\\u0643\"}),(0,U.jsx)(\"button\",{className:\"btn primary\",disabled:!e||A,onClick:()=>i(\"phone\"),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644\"})]}),u===\"phone\"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(\"label\",{htmlFor:\"ph\",children:\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\"}),(0,U.jsx)(\"input\",{id:\"ph\",type:\"tel\",inputMode:\"tel\",dir:\"ltr\",value:c,onChange:N=>f(N.target.value),autoFocus:!0}),(0,U.jsx)(\"button\",{className:\"btn primary\",disabled:A||c.trim().length<8,onClick:T,children:\"\\u0623\\u0631\\u0633\\u0644 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642\"}),(0,U.jsx)(\"button\",{className:\"btn\",onClick:()=>i(\"pick\"),children:\"\\u0631\\u062C\\u0648\\u0639\"})]}),u===\"code\"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(\"label\",{htmlFor:\"cd\",children:[\"\\u0623\\u062F\\u062E\\u0644 \\u0627\\u0644\\u0631\\u0645\\u0632 \\u0627\\u0644\\u0645\\u0631\\u0633\\u0644 \\u0625\\u0644\\u0649 \",c]}),(0,U.jsx)(\"input\",{id:\"cd\",inputMode:\"numeric\",autoComplete:\"one-time-code\",dir:\"ltr\",maxLength:6,value:o,onChange:N=>y(N.target.value),autoFocus:!0}),(0,U.jsx)(\"button\",{className:\"btn primary\",disabled:A||o.trim().length<6,onClick:z,children:\"\\u062A\\u0623\\u0643\\u064A\\u062F\"}),(0,U.jsx)(\"button\",{className:\"btn\",onClick:()=>{i(\"phone\"),y(\"\")},children:\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0631\\u0642\\u0645\"})]}),u===\"name\"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(\"label\",{htmlFor:\"nm\",children:\"\\u0645\\u0631\\u062D\\u0628\\u064B\\u0627 \\u0628\\u0643. \\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643 \\u0641\\u064A \\u0627\\u0644\\u062A\\u0637\\u0628\\u064A\\u0642\"}),(0,U.jsx)(\"input\",{id:\"nm\",value:g,maxLength:20,onChange:N=>d(N.target.value),autoFocus:!0}),(0,U.jsx)(\"button\",{className:\"btn primary\",disabled:A||!g.trim(),onClick:()=>O(()=>b(s.current,g.trim())),children:\"\\u0627\\u0628\\u062F\\u0623\"})]}),m&&(0,U.jsx)(\"p\",{role:\"alert\",style:{color:\"var(--color-danger)\",margin:0},children:m}),(0,U.jsx)(\"div\",{id:\"recaptcha\"})]})]})}var ol=Ol(Ya(),1);var v=Ol(it(),1),sy=[[\"games\",\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\",\"M6 12h4M8 10v4M15 11h.01M18 13h.01M7 6h10a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z\"],[\"rooms\",\"\\u0627\\u0644\\u063A\\u0631\\u0641\",\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3\"],[\"msgs\",\"\\u0627\\u0644\\u0631\\u0633\\u0627\\u0626\\u0644\",\"M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.5A8 8 0 1 1 21 12z\"],[\"me\",\"\\u0645\\u0639\\u0644\\u0648\\u0645\\u0627\\u062A\\u064A\",\"M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z\"]],dy=({d:l})=>(0,v.jsx)(\"svg\",{width:\"22\",height:\"22\",viewBox:\"0 0 24 24\",fill:\"none\",stroke:\"currentColor\",strokeWidth:\"2\",strokeLinecap:\"round\",strokeLinejoin:\"round\",\"aria-hidden\":\"true\",children:(0,v.jsx)(\"path\",{d:l})});function my(l){let[t,a]=(0,ol.useState)(null);return(0,ol.useEffect)(()=>{if(!l)return;let e=!0,n=()=>fetch(\"/api/rooms\").then(i=>i.json()).then(i=>e&&a(i)).catch(()=>e&&a([]));n();let u=setInterval(n,4e3);return()=>{e=!1,clearInterval(u)}},[l]),t}async function a1(l,t){return new Promise(async a=>{let e=ii(l,n=>{n.t===\"created\"&&(e.close(),a(n.id))});await e.ready,e.send({t:\"create\",name:String(t||\"\").trim()})})}function e1({user:l,setUser:t,onOpen:a,say:e,toast:n}){let[u,i]=(0,ol.useState)(\"rooms\"),[c,f]=(0,ol.useState)(null),[o,y]=(0,ol.useState)(null),g=my(u===\"rooms\"||u===\"games\");(0,ol.useEffect)(()=>{oa(\"/api/me\",l).then(y).catch(()=>y({id:l.id,name:l.name,admin:!1}))},[l.id]);let d=S=>{i(S),f(null)},m={user:l,rooms:g,onOpen:a,say:e};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(\"main\",{className:\"app\",style:{paddingBottom:96},children:[c===\"settings\"?(0,v.jsx)(by,{...m,me:o,setUser:t,back:()=>f(null)}):c===\"admin\"?(0,v.jsx)(py,{...m,back:()=>f(null)}):u===\"rooms\"?(0,v.jsx)(ry,{...m}):u===\"games\"?(0,v.jsx)(yy,{...m}):u===\"msgs\"?(0,v.jsx)(vy,{}):(0,v.jsx)(gy,{...m,me:o,open:f}),n&&(0,v.jsx)(\"div\",{className:\"toast\",role:\"alert\",children:n})]}),(0,v.jsx)(\"nav\",{className:\"tabbar\",\"aria-label\":\"\\u0627\\u0644\\u062A\\u0646\\u0642\\u0644\",children:sy.map(([S,A,q])=>(0,v.jsxs)(\"button\",{className:`tab ${u===S&&!c?\"on\":\"\"}`,\"aria-current\":u===S&&!c?\"page\":void 0,onClick:()=>d(S),children:[(0,v.jsx)(dy,{d:q}),(0,v.jsx)(\"span\",{children:A})]},S))})]})}function $f({r:l,rank:t,onOpen:a}){return(0,v.jsxs)(\"button\",{className:`card row roomcard ${t===1?\"top\":\"\"}`,onClick:()=>a(l.id),style:{textAlign:\"start\",cursor:\"pointer\"},children:[(0,v.jsx)(\"div\",{className:\"roomicon\",\"aria-hidden\":\"true\",children:l.name.slice(0,1)}),(0,v.jsxs)(\"div\",{className:\"grow\",children:[(0,v.jsx)(\"b\",{children:l.name}),(0,v.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643: \",l.owner,\" \\xB7 \",l.count,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",l.playing?\" \\xB7 \\u0644\\u0639\\u0628\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629\":\"\"]})]}),(0,v.jsx)(\"span\",{className:\"pill\",children:l.playing?\"\\u064A\\u0644\\u0639\\u0628\\u0648\\u0646\":\"\\u0627\\u062F\\u062E\\u0644\"})]})}function ry({user:l,rooms:t,onOpen:a}){let[e,n]=(0,ol.useState)(\"rec\"),[u,i]=(0,ol.useState)(\"\"),[c,f]=(0,ol.useState)(\"\"),[o,y]=(0,ol.useState)(null),g=(t||[]).filter(m=>!u.trim()||m.name.includes(u.trim())||m.id===u.trim()),d=[...t||[]].sort((m,S)=>S.count-m.count).slice(0,6);return o===\"ranks\"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(\"header\",{className:\"row\",children:[(0,v.jsx)(\"button\",{className:\"btn\",onClick:()=>y(null),children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,v.jsx)(\"h1\",{className:\"grow\",children:\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\"})]}),(0,v.jsx)(hy,{})]}):o?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(\"header\",{className:\"row\",children:[(0,v.jsx)(\"button\",{className:\"btn\",onClick:()=>y(null),children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,v.jsx)(\"h1\",{className:\"grow\",children:o===\"events\"?\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\":\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\"})]}),(0,v.jsx)(\"p\",{className:\"card muted\",children:o===\"events\"?\"\\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0627\\u062A \\u0627\\u0644\\u062C\\u0627\\u0631\\u064A\\u0629 \\u0648\\u0627\\u0644\\u0642\\u0627\\u062F\\u0645\\u0629 \\u0645\\u0639 \\u0632\\u0631 \\u0627\\u0644\\u0627\\u0646\\u0636\\u0645\\u0627\\u0645 \\u0648\\u0627\\u0644\\u062D\\u062C\\u0632. \\u062A\\u064F\\u0641\\u0639\\u0651\\u0644 \\u0645\\u0639 \\u0646\\u0638\\u0627\\u0645 \\u0627\\u0644\\u062D\\u0641\\u0644\\u0627\\u062A.\":\"\\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644 \\u0648\\u062A\\u062D\\u062F\\u064A\\u0627\\u062A\\u0647\\u0627. \\u062A\\u064F\\u0641\\u0639\\u0651\\u0644 \\u0645\\u0639 \\u0646\\u0638\\u0627\\u0645 \\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644.\"})]}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(\"div\",{className:\"seg4\",role:\"tablist\",children:[[\"mine\",\"\\u0627\\u0631\\u062A\\u0628\\u0627\\u0637\\u0627\\u062A\\u064A\"],[\"rec\",\"\\u0645\\u0648\\u0635\\u0649 \\u0628\\u0647\\u0627\"],[\"disc\",\"\\u0627\\u0643\\u062A\\u0634\\u0627\\u0641\"]].map(([m,S])=>(0,v.jsx)(\"button\",{role:\"tab\",\"aria-selected\":e===m,className:e===m?\"on\":\"\",onClick:()=>n(m),children:S},m))}),(0,v.jsx)(\"input\",{\"aria-label\":\"\\u0628\\u062D\\u062B\",placeholder:\"\\u0627\\u0628\\u062D\\u062B \\u0628\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u0623\\u0648 \\u0631\\u0642\\u0645\\u0647\\u0627\",value:u,onChange:m=>i(m.target.value)}),t===null&&(0,v.jsx)(\"div\",{className:\"skeleton\"}),e===\"rec\"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:10},children:[(0,v.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",placeholder:\"\\u0627\\u0633\\u0645 \\u063A\\u0631\\u0641\\u062A\\u0643 \\u0627\\u0644\\u062C\\u062F\\u064A\\u062F\\u0629\",maxLength:40,value:c,onChange:m=>f(m.target.value)}),(0,v.jsx)(\"button\",{className:\"btn primary big\",onClick:async()=>a(await a1(l,c||`\\u063A\\u0631\\u0641\\u0629 ${l.name}`)),children:\"\\u0623\\u0646\\u0634\\u0626 \\u063A\\u0631\\u0641\\u062A\\u0643 \\u0627\\u0644\\u0622\\u0646\"})]}),(0,v.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0623\\u0643\\u062B\\u0631 \\u0634\\u0639\\u0628\\u064A\\u0629\"}),t&&d.length===0&&(0,v.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641 \\u0646\\u0634\\u0637\\u0629 \\u062D\\u0627\\u0644\\u064A\\u064B\\u0627. \\u0643\\u0646 \\u0623\\u0648\\u0644 \\u0645\\u0646 \\u064A\\u0641\\u062A\\u062D \\u063A\\u0631\\u0641\\u0629.\"}),(0,v.jsx)(\"div\",{className:\"grid3\",children:d.map(m=>(0,v.jsxs)(\"button\",{className:\"tile\",onClick:()=>a(m.id),children:[(0,v.jsx)(\"div\",{className:\"roomicon\",children:m.name.slice(0,1)}),(0,v.jsx)(\"b\",{children:m.name}),(0,v.jsxs)(\"span\",{className:\"muted\",children:[m.count,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"]})]},m.id))}),(0,v.jsx)(\"h2\",{children:\"\\u0643\\u0644 \\u0627\\u0644\\u063A\\u0631\\u0641\"}),t&&g.length===0&&(0,v.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u0646\\u062A\\u0627\\u0626\\u062C.\"}),g.map(m=>(0,v.jsx)($f,{r:m,onOpen:a},m.id))]}),e===\"mine\"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(\"h2\",{children:\"\\u0623\\u0635\\u062F\\u0642\\u0627\\u0626\\u064A\"}),(0,v.jsx)(\"p\",{className:\"card muted\",children:\"\\u064A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0623\\u0635\\u062F\\u0642\\u0627\\u0624\\u0643 \\u0648\\u062D\\u0627\\u0644\\u062A\\u0647\\u0645 (\\u0639\\u0644\\u0649 \\u0627\\u0644\\u0645\\u0627\\u064A\\u0643 \\u0623\\u0648 \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629) \\u0639\\u0646\\u062F \\u062A\\u0641\\u0639\\u064A\\u0644 \\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629.\"}),(0,v.jsx)(\"h2\",{children:\"\\u0634\\u0627\\u0647\\u062F\\u062A\\u0647\\u0627 \\u0645\\u0624\\u062E\\u0631\\u064B\\u0627\"}),(0,v.jsx)(\"p\",{className:\"card muted\",children:\"\\u0627\\u0644\\u063A\\u0631\\u0641 \\u0627\\u0644\\u062A\\u064A \\u062F\\u062E\\u0644\\u062A\\u0647\\u0627 \\u062E\\u0644\\u0627\\u0644 \\u0622\\u062E\\u0631 24 \\u0633\\u0627\\u0639\\u0629.\"})]}),e===\"disc\"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(\"button\",{className:\"card row menuitem gold\",onClick:()=>y(\"ranks\"),children:[(0,v.jsx)(\"b\",{className:\"grow\",children:\"\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0627\\u0644\\u0623\\u0633\\u062E\\u064A\\u0627\\u0621\"}),(0,v.jsx)(\"span\",{children:\"\\u203A\"})]}),(0,v.jsxs)(\"div\",{className:\"grid3\",children:[(0,v.jsxs)(\"button\",{className:\"tile\",onClick:()=>y(\"events\"),children:[(0,v.jsx)(\"b\",{children:\"\\u0633\\u0627\\u062D\\u0629 \\u0627\\u0644\\u0645\\u0646\\u0627\\u0633\\u0628\\u0627\\u062A\"}),(0,v.jsx)(\"span\",{className:\"muted\",children:\"\\u062D\\u0641\\u0644\\u0627\\u062A\"})]}),(0,v.jsxs)(\"button\",{className:\"tile\",onClick:()=>y(\"families\"),children:[(0,v.jsx)(\"b\",{children:\"\\u0627\\u0644\\u0639\\u0648\\u0627\\u0626\\u0644\"}),(0,v.jsx)(\"span\",{className:\"muted\",children:\"\\u062A\\u062D\\u062F\\u064A\\u0627\\u062A\"})]}),(0,v.jsxs)(\"button\",{className:\"tile\",onClick:()=>y(\"ranks\"),children:[(0,v.jsx)(\"b\",{children:\"\\u0627\\u0644\\u062A\\u0631\\u062A\\u064A\\u0628\"}),(0,v.jsx)(\"span\",{className:\"muted\",children:\"\\u0627\\u0644\\u0623\\u0633\\u0628\\u0648\\u0639\"})]})]}),(0,v.jsx)(\"h2\",{children:\"\\u063A\\u0631\\u0641 \\u0627\\u0644\\u062A\\u0631\\u0646\\u062F\"}),t&&t.length===0&&(0,v.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641 \\u0646\\u0634\\u0637\\u0629.\"}),[...t||[]].sort((m,S)=>S.count-m.count).map((m,S)=>(0,v.jsx)($f,{r:m,rank:S+1,onOpen:a},m.id))]})]})}function vy(){return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(\"h1\",{children:\"\\u0627\\u0644\\u0631\\u0633\\u0627\\u0626\\u0644\"}),(0,v.jsx)(\"p\",{className:\"card muted\",style:{textAlign:\"center\",padding:24},children:\"\\u0644\\u0627 \\u0631\\u0633\\u0627\\u0626\\u0644 \\u0628\\u0639\\u062F. \\u062A\\u0638\\u0647\\u0631 \\u0647\\u0646\\u0627 \\u0645\\u062D\\u0627\\u062F\\u062B\\u0627\\u062A\\u0643 \\u0627\\u0644\\u062E\\u0627\\u0635\\u0629 \\u0648\\u0637\\u0644\\u0628\\u0627\\u062A \\u0627\\u0644\\u0635\\u062F\\u0627\\u0642\\u0629 \\u0639\\u0646\\u062F \\u062A\\u0641\\u0639\\u064A\\u0644\\u0647\\u0627.\"})]})}function yy({user:l,rooms:t,onOpen:a}){let e=async()=>a(await a1(l,`\\u0644\\u0648\\u062F\\u0648 ${l.name}`)),n=(t||[]).filter(i=>i.playing);return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(\"h1\",{children:\"\\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\"}),(0,v.jsx)(\"p\",{className:\"muted\",children:\"\\u062A\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629 \\u0645\\u0646 \\u062F\\u0627\\u062E\\u0644 \\u063A\\u0631\\u0641\\u0629 \\u0635\\u0648\\u062A\\u064A\\u0629: \\u0627\\u062F\\u062E\\u0644 \\u063A\\u0631\\u0641\\u0629 \\u062B\\u0645 \\u064A\\u062E\\u062A\\u0627\\u0631 \\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629 \\u0648\\u064A\\u062C\\u0644\\u0633 \\u0627\\u0644\\u0644\\u0627\\u0639\\u0628\\u0648\\u0646.\"}),(0,v.jsx)(\"div\",{className:\"grid3\",children:[[\"\\u0644\\u0648\\u062F\\u0648\",\"\\u{1F3B2}\",!0],[\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u{1F0CF}\",!1],[\"\\u0628\\u0644\\u0648\\u062A\",\"\\u2660\\uFE0F\",!1],[\"\\u0643\\u064A\\u0631\\u0645\",\"\\u26AA\",!1],[\"\\u062F\\u0648\\u0645\\u064A\\u0646\\u0648\",\"\\u{1F063}\",!1],[\"\\u0645\\u0627\\u0641\\u064A\\u0627\",\"\\u{1F575}\\uFE0F\",!1]].map(([i,c,f])=>(0,v.jsxs)(\"button\",{className:\"tile game\",disabled:!f,onClick:f?e:void 0,style:f?void 0:{opacity:.55},children:[(0,v.jsx)(\"span\",{style:{fontSize:34},\"aria-hidden\":\"true\",children:c}),(0,v.jsx)(\"b\",{children:i}),f?(0,v.jsx)(\"span\",{className:\"pill\",children:\"\\u0627\\u0628\\u062F\\u0623\"}):(0,v.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0642\\u0631\\u064A\\u0628\\u064B\\u0627\"})]},i))}),(0,v.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629 \\u0648\\u0627\\u0644\\u0644\\u0639\\u0628\"}),t===null&&(0,v.jsx)(\"div\",{className:\"skeleton\"}),t&&n.length===0&&(0,v.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u0623\\u0644\\u0639\\u0627\\u0628 \\u062C\\u0627\\u0631\\u064A\\u0629 \\u0627\\u0644\\u0622\\u0646.\"}),n.map(i=>(0,v.jsx)($f,{r:i,onOpen:a},i.id))]})}function hy(){let[l,t]=(0,ol.useState)(\"celebs\"),a={celebs:[\"\\u0627\\u0644\\u0645\\u0634\\u0627\\u0647\\u064A\\u0631\",\"\\u0623\\u0643\\u062B\\u0631 \\u0627\\u0644\\u0623\\u0634\\u062E\\u0627\\u0635 \\u0627\\u0633\\u062A\\u0642\\u0628\\u0627\\u0644\\u064B\\u0627 \\u0644\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627\"],supporters:[\"\\u0627\\u0644\\u062F\\u0627\\u0639\\u0645\\u0648\\u0646\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u064A\\u062F\\u0639\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\"],generous:[\"\\u0627\\u0644\\u0643\\u0631\\u0645\\u0627\\u0621\",\"\\u0623\\u0643\\u062B\\u0631 \\u0645\\u0646 \\u064A\\u0631\\u0633\\u0644 \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627\"]};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(\"div\",{className:\"seg\",role:\"tablist\",children:Object.entries(a).map(([e,[n]])=>(0,v.jsx)(\"button\",{role:\"tab\",\"aria-selected\":l===e,className:l===e?\"on\":\"\",onClick:()=>t(e),children:n},e))}),(0,v.jsxs)(\"section\",{className:\"card\",style:{textAlign:\"center\",display:\"grid\",gap:8,padding:24},children:[(0,v.jsx)(\"div\",{style:{fontSize:40},\"aria-hidden\":\"true\",children:\"\\u{1F3C6}\"}),(0,v.jsx)(\"b\",{children:a[l][0]}),(0,v.jsx)(\"span\",{className:\"muted\",children:a[l][1]}),(0,v.jsx)(\"span\",{className:\"muted\",children:\"\\u0627\\u0644\\u0642\\u0627\\u0626\\u0645\\u0629 \\u0641\\u0627\\u0631\\u063A\\u0629 \\u0627\\u0644\\u0622\\u0646\\u060C \\u0648\\u062A\\u0645\\u062A\\u0644\\u0626 \\u0639\\u0646\\u062F \\u062A\\u0641\\u0639\\u064A\\u0644 \\u0627\\u0644\\u0647\\u062F\\u0627\\u064A\\u0627. \\u0627\\u0644\\u062A\\u0631\\u062A\\u064A\\u0628 \\u0623\\u0633\\u0628\\u0648\\u0639\\u064A \\u0648\\u0634\\u0647\\u0631\\u064A \\u0648\\u0643\\u0644\\u064A.\"})]})]})}function gy({user:l,me:t,open:a}){let e=[[\"\\u0627\\u0644\\u0648\\u062C\\u0627\\u0647\\u0629\",\"\\u062A\\u0631\\u0642\\u064A\\u0629\"],[\"\\u0645\\u062D\\u0641\\u0638\\u062A\\u064A\",null],[\"\\u062E\\u0632\\u0627\\u0626\\u0646\\u064A\",null],[\"\\u0645\\u0631\\u0643\\u0632 \\u0627\\u0644\\u0625\\u0646\\u062C\\u0627\\u0632\\u0627\\u062A\",null]];return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(\"section\",{className:\"card row\",children:[(0,v.jsx)(\"div\",{className:\"avatar\",style:{width:64,height:64,fontSize:26},children:l.name.slice(0,1)}),(0,v.jsxs)(\"div\",{className:\"grow\",children:[(0,v.jsx)(\"b\",{style:{fontSize:18},children:l.name}),(0,v.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0645\\u0639\\u0631\\u0651\\u0641: \",l.id.replace(/\\D/g,\"\").slice(0,8).padEnd(8,\"0\")]})]})]}),(0,v.jsx)(\"div\",{className:\"stats\",children:[[\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0648\\u0646\",0],[\"\\u0623\\u062A\\u0627\\u0628\\u0639\",0],[\"\\u0623\\u0635\\u062F\\u0642\\u0627\\u0626\\u064A\",0]].map(([n,u])=>(0,v.jsxs)(\"div\",{className:\"card\",style:{textAlign:\"center\",padding:12},children:[(0,v.jsx)(\"div\",{style:{fontSize:22,fontWeight:800},children:u}),(0,v.jsx)(\"div\",{className:\"muted\",children:n})]},n))}),(0,v.jsxs)(\"section\",{className:\"card\",children:[(0,v.jsx)(\"b\",{children:\"\\u0643\\u0624\\u0648\\u0633 \\u0627\\u0644\\u0623\\u0644\\u0639\\u0627\\u0628\"}),(0,v.jsx)(\"div\",{className:\"grid3\",style:{marginTop:8,textAlign:\"center\"},children:[\"\\u0644\\u0648\\u062F\\u0648\",\"\\u062C\\u0627\\u0643\\u0627\\u0631\\u0648\",\"\\u0628\\u0644\\u0648\\u062A\"].map(n=>(0,v.jsxs)(\"div\",{children:[(0,v.jsx)(\"div\",{style:{fontSize:28},\"aria-hidden\":\"true\",children:\"\\u{1F3C6}\"}),(0,v.jsx)(\"span\",{className:\"muted\",children:n})]},n))})]}),e.map(([n,u])=>(0,v.jsxs)(\"button\",{className:\"card row menuitem\",onClick:()=>a(null),children:[(0,v.jsx)(\"span\",{className:\"grow\",children:n}),u?(0,v.jsx)(\"span\",{className:\"pill\",children:u}):null,(0,v.jsx)(\"span\",{className:\"muted\",children:\"\\u203A\"})]},n)),(0,v.jsxs)(\"button\",{className:\"card row menuitem\",onClick:()=>a(\"settings\"),children:[(0,v.jsx)(\"span\",{className:\"grow\",children:\"\\u0627\\u0644\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A\"}),(0,v.jsx)(\"span\",{className:\"muted\",children:\"\\u203A\"})]}),t?.admin&&(0,v.jsxs)(\"button\",{className:\"card row menuitem\",onClick:()=>a(\"admin\"),children:[(0,v.jsx)(\"span\",{className:\"grow\",children:\"\\u0644\\u0648\\u062D\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646\"}),(0,v.jsx)(\"span\",{className:\"muted\",children:\"\\u203A\"})]})]})}function by({user:l,me:t,setUser:a,say:e,back:n}){let[u,i]=(0,ol.useState)(l.name),[c,f]=(0,ol.useState)(\"\"),o=async()=>{try{let d=await oa(\"/api/me/rename\",l,{name:u});_n(d.name),a({...l,name:d.name}),e(\"\\u062A\\u0645 \\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645.\")}catch{e(\"\\u062A\\u0639\\u0630\\u0631 \\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645.\")}},y=()=>{$m(),location.reload()},g=async()=>{try{await oa(\"/api/me/delete\",l,{}),y()}catch{e(\"\\u062A\\u0639\\u0630\\u0631 \\u062D\\u0630\\u0641 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628.\")}};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(\"header\",{className:\"row\",children:[(0,v.jsx)(\"button\",{className:\"btn\",onClick:n,\"aria-label\":\"\\u0631\\u062C\\u0648\\u0639\",children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,v.jsx)(\"h1\",{className:\"grow\",children:\"\\u0627\\u0644\\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A\"})]}),(0,v.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:10},children:[(0,v.jsx)(\"label\",{htmlFor:\"nm\",children:(0,v.jsx)(\"b\",{children:\"\\u0627\\u0644\\u0627\\u0633\\u0645\"})}),(0,v.jsx)(\"input\",{id:\"nm\",value:u,maxLength:20,onChange:d=>i(d.target.value)}),(0,v.jsx)(\"button\",{className:\"btn primary\",disabled:!u.trim()||u.trim()===l.name,onClick:o,children:\"\\u062D\\u0641\\u0638 \\u0627\\u0644\\u0627\\u0633\\u0645\"})]}),(0,v.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:6},children:[(0,v.jsx)(\"b\",{children:\"\\u0631\\u0642\\u0645 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0627\\u0644\\u0643\\u0627\\u0645\\u0644\"}),(0,v.jsx)(\"code\",{dir:\"ltr\",style:{wordBreak:\"break-all\",userSelect:\"all\"},children:l.id}),(0,v.jsx)(\"span\",{className:\"muted\",children:\"\\u064A\\u062D\\u062A\\u0627\\u062C\\u0647 \\u0627\\u0644\\u062F\\u0639\\u0645\\u060C \\u0648\\u0644\\u062A\\u0639\\u064A\\u064A\\u0646\\u0643 \\u0623\\u062F\\u0645\\u0646 \\u0641\\u064A \\u0625\\u0639\\u062F\\u0627\\u062F\\u0627\\u062A \\u0627\\u0644\\u062E\\u0627\\u062F\\u0645.\"})]}),(0,v.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:6},children:[(0,v.jsx)(\"b\",{children:\"\\u0627\\u0644\\u062E\\u0635\\u0648\\u0635\\u064A\\u0629 \\u0648\\u0627\\u0644\\u0625\\u0634\\u0639\\u0627\\u0631\\u0627\\u062A\"}),(0,v.jsx)(\"span\",{className:\"muted\",children:\"\\u0645\\u0646 \\u064A\\u0631\\u0649 \\u0635\\u0648\\u0631\\u064A\\u060C \\u0648\\u0645\\u0646 \\u064A\\u0631\\u0633\\u0644 \\u0644\\u064A \\u0637\\u0644\\u0628 \\u0635\\u062F\\u0627\\u0642\\u0629\\u060C \\u0648\\u0625\\u0634\\u0639\\u0627\\u0631\\u0627\\u062A \\u0627\\u0644\\u063A\\u0631\\u0641: \\u062A\\u0638\\u0647\\u0631 \\u0639\\u0646\\u062F \\u0625\\u0636\\u0627\\u0641\\u0629 \\u0627\\u0644\\u0623\\u0635\\u062F\\u0642\\u0627\\u0621 \\u0648\\u0627\\u0644\\u0635\\u0648\\u0631.\"})]}),(0,v.jsx)(\"button\",{className:\"btn\",onClick:y,children:\"\\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062E\\u0631\\u0648\\u062C\"}),(0,v.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:8},children:[(0,v.jsx)(\"b\",{style:{color:\"var(--color-danger)\"},children:\"\\u062D\\u0630\\u0641 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628\"}),(0,v.jsx)(\"span\",{className:\"muted\",children:\"\\u064A\\u062D\\u0630\\u0641 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0648\\u063A\\u0631\\u0641\\u0643 \\u0646\\u0647\\u0627\\u0626\\u064A\\u064B\\u0627 \\u0648\\u0644\\u0627 \\u064A\\u0645\\u0643\\u0646 \\u0627\\u0644\\u062A\\u0631\\u0627\\u062C\\u0639. \\u0627\\u0643\\u062A\\u0628 \\xAB\\u062D\\u0630\\u0641\\xBB \\u0644\\u0644\\u062A\\u0623\\u0643\\u064A\\u062F.\"}),(0,v.jsx)(\"input\",{\"aria-label\":\"\\u062A\\u0623\\u0643\\u064A\\u062F \\u0627\\u0644\\u062D\\u0630\\u0641\",value:c,onChange:d=>f(d.target.value)}),(0,v.jsx)(\"button\",{className:\"btn danger\",disabled:c.trim()!==\"\\u062D\\u0630\\u0641\",onClick:g,children:\"\\u062D\\u0630\\u0641 \\u062D\\u0633\\u0627\\u0628\\u064A \\u0646\\u0647\\u0627\\u0626\\u064A\\u064B\\u0627\"})]})]})}function py({user:l,say:t,back:a}){let[e,n]=(0,ol.useState)(null),[u,i]=(0,ol.useState)([]),[c,f]=(0,ol.useState)([]),o=()=>Promise.all([oa(\"/api/admin/stats\",l),oa(\"/api/admin/users\",l),oa(\"/api/admin/rooms\",l)]).then(([d,m,S])=>{n(d),i(m),f(S)}).catch(()=>t(\"\\u0644\\u0627 \\u062A\\u0645\\u0644\\u0643 \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646.\"));(0,ol.useEffect)(()=>{o()},[]);let y=async(d,m)=>{try{await oa(d,l,m),await o()}catch{t(\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0646\\u0641\\u064A\\u0630 \\u0627\\u0644\\u0625\\u062C\\u0631\\u0627\\u0621.\")}},g=d=>d?`${Math.max(1,Math.round((Date.now()-d)/6e4))} \\u062F`:\"\\u2014\";return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(\"header\",{className:\"row\",children:[(0,v.jsx)(\"button\",{className:\"btn\",onClick:a,children:\"\\u0631\\u062C\\u0648\\u0639\"}),(0,v.jsx)(\"h1\",{className:\"grow\",children:\"\\u0644\\u0648\\u062D\\u0629 \\u0627\\u0644\\u0623\\u062F\\u0645\\u0646\"})]}),!e&&(0,v.jsx)(\"div\",{className:\"skeleton\"}),e&&(0,v.jsx)(\"div\",{className:\"stats\",children:[[\"\\u0627\\u0644\\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u0648\\u0646\",e.users],[\"\\u0645\\u062A\\u0635\\u0644\\u0648\\u0646 \\u0627\\u0644\\u0622\\u0646\",e.online],[\"\\u0646\\u0634\\u0637\\u0648\\u0646 24 \\u0633\\u0627\\u0639\\u0629\",e.active24h],[\"\\u0627\\u0644\\u063A\\u0631\\u0641\",e.rooms],[\"\\u0645\\u062D\\u0638\\u0648\\u0631\\u0648\\u0646\",e.banned]].map(([d,m])=>(0,v.jsxs)(\"div\",{className:\"card\",style:{textAlign:\"center\",padding:12},children:[(0,v.jsx)(\"div\",{style:{fontSize:22,fontWeight:800},children:m}),(0,v.jsx)(\"div\",{className:\"muted\",children:d})]},d))}),(0,v.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u063A\\u0631\\u0641 \\u0627\\u0644\\u0645\\u0641\\u062A\\u0648\\u062D\\u0629\"}),c.length===0&&(0,v.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u063A\\u0631\\u0641.\"}),c.map(d=>(0,v.jsxs)(\"div\",{className:\"card row\",children:[(0,v.jsxs)(\"div\",{className:\"grow\",children:[(0,v.jsx)(\"b\",{children:d.name}),(0,v.jsxs)(\"div\",{className:\"muted\",children:[d.owner,\" \\xB7 \",d.count,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"]})]}),(0,v.jsx)(\"button\",{className:\"btn danger\",onClick:()=>confirm(\"\\u0625\\u063A\\u0644\\u0627\\u0642 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\\u061F\")&&y(\"/api/admin/close-room\",{id:d.id}),children:\"\\u0625\\u063A\\u0644\\u0627\\u0642\"})]},d.id)),(0,v.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u0645\\u0633\\u062A\\u062E\\u062F\\u0645\\u0648\\u0646\"}),u.map(d=>(0,v.jsxs)(\"div\",{className:\"card row\",children:[(0,v.jsxs)(\"div\",{className:\"grow\",children:[(0,v.jsx)(\"b\",{children:d.name}),d.banned?(0,v.jsx)(\"span\",{className:\"pill\",style:{marginInlineStart:6},children:\"\\u0645\\u062D\\u0638\\u0648\\u0631\"}):null,(0,v.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0622\\u062E\\u0631 \\u0638\\u0647\\u0648\\u0631: \",g(d.last_seen),\" \\xB7 \",d.id.slice(0,8)]})]}),d.id!==l.id&&(0,v.jsx)(\"button\",{className:\"btn\",onClick:()=>y(\"/api/admin/ban\",{id:d.id,banned:!d.banned}),children:d.banned?\"\\u0631\\u0641\\u0639 \\u0627\\u0644\\u062D\\u0638\\u0631\":\"\\u062D\\u0638\\u0631\"})]},d.id))]})}var Sy=56;function n1(l,t,a){let e=[];return l.pawns[t].forEach((n,u)=>{n===-1?a===6&&e.push(u):n+a<=Sy&&e.push(u)}),e}var rl=Ol(it(),1),Ua=[\"var(--color-player-red)\",\"var(--color-player-green)\",\"var(--color-player-yellow)\",\"var(--color-player-blue)\"],fi=[\"\\u0627\\u0644\\u0623\\u062D\\u0645\\u0631\",\"\\u0627\\u0644\\u0623\\u062E\\u0636\\u0631\",\"\\u0627\\u0644\\u0623\\u0635\\u0641\\u0631\",\"\\u0627\\u0644\\u0623\\u0632\\u0631\\u0642\"],Ff=[0,13,26,39],zy=new Set([0,8,13,21,26,34,39,47]),lo=[],at=(l,t,a,e,n)=>{for(let u=0;u<n;u++)lo.push([l+a*u,t+e*u])};at(6,1,0,1,5);at(5,6,-1,0,6);at(0,7,0,1,2);at(1,8,1,0,5);at(6,9,0,1,6);at(7,14,1,0,2);at(8,13,0,-1,5);at(9,8,1,0,6);at(14,7,0,-1,2);at(13,6,-1,0,5);at(8,5,0,-1,6);at(7,0,-1,0,2);var u1=[[[7,1],[7,2],[7,3],[7,4],[7,5],[7,6]],[[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]],[[7,13],[7,12],[7,11],[7,10],[7,9],[7,8]],[[13,7],[12,7],[11,7],[10,7],[9,7],[8,7]]],If=[[0,0],[0,9],[9,9],[9,0]],Pf=[[1.5,1.5],[1.5,4.5],[4.5,1.5],[4.5,4.5]];function Ey(l,t,a){return t===-1?[If[l][0]+Pf[a][0]-.5,If[l][1]+Pf[a][1]-.5]:t<=50?lo[(Ff[l]+t)%52]:u1[l][t-51]}function Ty({x:l,y:t,seat:a,dim:e,active:n,onClick:u,label:i}){let c=Ua[a],f=.34,o=[(0,rl.jsx)(\"circle\",{r:f}),(0,rl.jsx)(\"rect\",{x:-f,y:-f,width:f*2,height:f*2,rx:\"0.08\"}),(0,rl.jsx)(\"rect\",{x:-f*.85,y:-f*.85,width:f*1.7,height:f*1.7,transform:\"rotate(45)\",rx:\"0.08\"}),(0,rl.jsx)(\"polygon\",{points:`0,${-f} ${f},${f*.8} ${-f},${f*.8}`})][a];return(0,rl.jsxs)(\"g\",{transform:`translate(${l+.5} ${t+.5})`,fill:c,stroke:\"#fff\",strokeWidth:\"0.06\",opacity:e?.55:1,onClick:n?u:void 0,style:{cursor:n?\"pointer\":\"default\"},role:n?\"button\":void 0,tabIndex:n?0:void 0,\"aria-label\":i,onKeyDown:y=>n&&(y.key===\"Enter\"||y.key===\" \")&&u(),children:[n&&(0,rl.jsx)(\"circle\",{r:\"0.5\",fill:\"none\",stroke:\"#fff\",strokeWidth:\"0.08\",className:\"pulse\"}),o]})}function to({game:l,me:t,onMove:a}){let e=l.engine,n=Number(Object.keys(l.players).find(f=>l.players[f]===t)),u=e.phase===\"move\"&&e.turn===n?n1(e,e.turn,e.dice):[],i=[],c={};return e.seats.forEach(f=>e.pawns[f].forEach((o,y)=>{let[g,d]=Ey(f,o,y),m=`${g},${d}`,S=(c[m]=(c[m]||0)+1)-1;i.push({seat:f,i:y,r:g+S*.12-.06,c:d+S*.12-.06,p:o})})),(0,rl.jsxs)(\"svg\",{viewBox:\"0 0 15 15\",className:\"board\",role:\"img\",\"aria-label\":\"\\u0644\\u0648\\u062D \\u0644\\u0648\\u062F\\u0648\",children:[(0,rl.jsx)(\"rect\",{width:\"15\",height:\"15\",rx:\"0.8\",fill:\"var(--color-board)\"}),If.map(([f,o],y)=>(0,rl.jsxs)(\"g\",{opacity:e.seats.includes(y)?1:.25,children:[(0,rl.jsx)(\"rect\",{x:o+.3,y:f+.3,width:\"5.4\",height:\"5.4\",rx:\"0.7\",fill:Ua[y],opacity:\"0.22\"}),Pf.map(([g,d],m)=>(0,rl.jsx)(\"circle\",{cx:o+d,cy:f+g,r:\"0.55\",fill:\"none\",stroke:Ua[y],strokeWidth:\"0.08\"},m))]},y)),lo.map(([f,o],y)=>(0,rl.jsxs)(\"g\",{children:[(0,rl.jsx)(\"rect\",{x:o+.04,y:f+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:\"var(--color-board-lane)\"}),zy.has(y)&&(0,rl.jsx)(\"path\",{d:`M${o+.5} ${f+.2} l.1 .22 .24 .03 -.18 .17 .05 .24 -.21 -.12 -.21 .12 .05 -.24 -.18 -.17 .24 -.03z`,fill:Ff.includes(y)?Ua[Ff.indexOf(y)]:\"var(--color-text-muted)\"})]},y)),u1.map((f,o)=>f.map(([y,g],d)=>(0,rl.jsx)(\"rect\",{x:g+.04,y:y+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:Ua[o],opacity:d===5?.9:.4},`${o}${d}`))),i.map(f=>(0,rl.jsx)(Ty,{x:f.c,y:f.r,seat:f.seat,active:f.seat===n&&u.includes(f.i),dim:e.turn!==f.seat&&e.phase!==\"over\",onClick:()=>a(f.i),label:`${fi[f.seat]} \\u0642\\u0637\\u0639\\u0629 ${f.i+1}`},`${f.seat}-${f.i}`))]})}var E=Ol(it(),1),Ny={banned:\"\\u062A\\u0645 \\u062D\\u0638\\u0631\\u0643 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\",kicked:\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0624\\u0642\\u062A\\u064B\\u0627 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629. \\u062D\\u0627\\u0648\\u0644 \\u0644\\u0627\\u062D\\u0642\\u064B\\u0627.\",\"no-room\":\"\\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u063A\\u064A\\u0631 \\u0645\\u0648\\u062C\\u0648\\u062F\\u0629.\",forbidden:\"\\u0644\\u0627 \\u062A\\u0645\\u0644\\u0643 \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u0625\\u062C\\u0631\\u0627\\u0621.\",\"stage-full\":\"\\u0627\\u0644\\u0645\\u0646\\u0635\\u0629 \\u0645\\u0645\\u062A\\u0644\\u0626\\u0629.\",taken:\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \\u0645\\u062D\\u062C\\u0648\\u0632.\",\"not-full\":\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F \\u0644\\u0645 \\u062A\\u0643\\u062A\\u0645\\u0644 \\u0628\\u0639\\u062F.\",\"not-turn\":\"\\u0644\\u064A\\u0633 \\u062F\\u0648\\u0631\\u0643.\",auth:\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062C\\u0647\\u0627\\u0632.\",\"bad-hello\":\"\\u0628\\u064A\\u0627\\u0646\\u0627\\u062A \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D\\u0629.\",rate:\"\\u0631\\u0633\\u0627\\u0626\\u0644 \\u0643\\u062B\\u064A\\u0631\\u0629\\u060C \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627.\",busy:\"\\u0647\\u0646\\u0627\\u0643 \\u0644\\u0639\\u0628\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629.\"};function ao(){let[l,t]=(0,vl.useState)(xn),[a,e]=(0,vl.useState)(null),[n,u]=(0,vl.useState)(\"\"),i=c=>{u(c),setTimeout(()=>u(\"\"),3500)};return l.name?a?(0,E.jsx)(Ay,{id:a,user:l,onExit:()=>e(null),say:i,toast:n}):(0,E.jsx)(e1,{user:l,setUser:t,onOpen:e,say:i,toast:n}):(0,E.jsx)(Wf,{onDone:t})}function Ay({id:l,user:t,onExit:a,say:e,toast:n}){let[u,i]=(0,vl.useState)(null),[c,f]=(0,vl.useState)(\"\"),[o,y]=(0,vl.useState)(null),[g,d]=(0,vl.useState)(!0),m=(0,vl.useRef)(null),S=(0,vl.useRef)(null),A=(0,vl.useRef)(null),q=(0,vl.useRef)(null);q.current=u;let r=(0,vl.useCallback)(z=>m.current?.send(z),[]);if((0,vl.useEffect)(()=>{S.current=Im((Rl,ll)=>m.current?.send({t:\"rtc\",to:Rl,data:ll}),(Rl,ll)=>{let Ca=document.getElementById(\"a-\"+Rl);Ca||(Ca=document.createElement(\"audio\"),Ca.id=\"a-\"+Rl,Ca.autoplay=!0,A.current?.appendChild(Ca)),Ca.srcObject=ll});let z=!1,N=0,M,Sl=()=>{let Rl=ii(t,ll=>{ll.t===\"state\"?(N=0,d(!0),i(ll.room)):ll.t===\"error\"?(e(Ny[ll.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0646\\u0641\\u064A\\u0630 \\u0627\\u0644\\u0637\\u0644\\u0628.\"),[\"banned\",\"kicked\",\"no-room\",\"auth\"].includes(ll.code)&&(z=!0,a())):ll.t===\"kicked\"?(z=!0,e(\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\"),a()):ll.t===\"peer-joined\"?S.current.peerJoined(ll.id):ll.t===\"rtc\"&&S.current.onSignal(ll.from,ll.data)},()=>{z||(d(!1),S.current.stop(),M=setTimeout(Sl,Math.min(1e3*2**N++,1e4)))});m.current=Rl,Rl.ready.then(()=>Rl.send({t:\"join\",id:l}))};return Sl(),()=>{z=!0,clearTimeout(M),m.current?.send({t:\"leave\"}),m.current?.close(),S.current.destroy()}},[l]),(0,vl.useEffect)(()=>{if(!u)return;let z=new Set(u.members.map(N=>N.id));A.current?.querySelectorAll(\"audio\").forEach(N=>{z.has(N.id.slice(2))||(N.remove(),S.current.peerLeft(N.id.slice(2)))})},[u?.members.length]),!u)return(0,E.jsx)(\"main\",{className:\"app\",children:(0,E.jsx)(\"div\",{className:\"skeleton\"})});let s=u.ownerId===t.id?\"owner\":u.mods.includes(t.id)?\"mod\":\"member\",h=s!==\"member\",b=z=>u.members.find(N=>N.id===z)?.name||\"\\u061F\",O=u.stage.includes(t.id),C=async()=>{if(O){S.current.stop(),r({t:\"mic-off\"});return}try{await S.current.start(u.members.filter(z=>z.id!==t.id).map(z=>z.id)),r({t:\"mic-on\"})}catch{e(\"\\u0644\\u0645 \\u0646\\u0633\\u062A\\u0637\\u0639 \\u0627\\u0644\\u0648\\u0635\\u0648\\u0644 \\u0625\\u0644\\u0649 \\u0627\\u0644\\u0645\\u064A\\u0643\\u0631\\u0648\\u0641\\u0648\\u0646. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0625\\u0630\\u0646 \\u0641\\u064A \\u0627\\u0644\\u0645\\u062A\\u0635\\u0641\\u062D.\")}},T=o&&u.members.find(z=>z.id===o);return(0,E.jsxs)(\"main\",{className:\"app\",children:[(0,E.jsxs)(\"header\",{className:\"row\",children:[(0,E.jsx)(\"button\",{className:\"btn\",onClick:a,\"aria-label\":\"\\u062E\\u0631\\u0648\\u062C\",children:\"\\u062E\\u0631\\u0648\\u062C\"}),(0,E.jsxs)(\"div\",{className:\"grow\",children:[(0,E.jsx)(\"h2\",{children:u.name}),(0,E.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \",u.id,\" \\xB7 \",u.members.length,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"]})]})]}),!g&&(0,E.jsx)(\"p\",{className:\"card\",role:\"status\",style:{color:\"var(--color-warning)\"},children:\"\\u0627\\u0646\\u0642\\u0637\\u0639 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644\\u060C \\u0646\\u062D\\u0627\\u0648\\u0644 \\u0627\\u0644\\u0631\\u062C\\u0648\\u0639\\u2026\"}),(0,E.jsx)(\"div\",{ref:A}),(0,E.jsxs)(\"section\",{className:\"card\",\"aria-label\":\"\\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\",children:[(0,E.jsxs)(\"div\",{className:\"stage\",children:[u.stage.map(z=>(0,E.jsxs)(\"button\",{className:\"seat\",onClick:()=>z!==t.id&&y(z),children:[(0,E.jsx)(\"span\",{className:\"avatar speaking\",children:b(z)[0]}),(0,E.jsx)(\"span\",{children:b(z)}),z===u.ownerId?(0,E.jsx)(\"span\",{className:\"pill\",children:\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643\"}):u.mods.includes(z)?(0,E.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0645\\u0634\\u0631\\u0641\"}):null]},z)),u.stage.length===0&&(0,E.jsx)(\"p\",{className:\"muted\",style:{gridColumn:\"1/-1\"},children:\"\\u0627\\u0644\\u0645\\u0646\\u0635\\u0629 \\u0641\\u0627\\u0631\\u063A\\u0629. \\u0627\\u0636\\u063A\\u0637 \\xAB\\u062A\\u062D\\u062F\\u062B\\xBB \\u0644\\u062A\\u0643\\u0648\\u0646 \\u0623\\u0648\\u0644 \\u0627\\u0644\\u0645\\u062A\\u062D\\u062F\\u062B\\u064A\\u0646.\"})]}),(0,E.jsxs)(\"div\",{className:\"row\",style:{marginTop:12},children:[(0,E.jsx)(\"button\",{className:`btn ${O?\"\":\"primary\"}`,onClick:C,children:O?\"\\u0627\\u0646\\u0632\\u0644 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\":\"\\u062A\\u062D\\u062F\\u062B\"}),h&&!u.game&&!u.lobby&&(0,E.jsx)(\"button\",{className:\"btn\",onClick:()=>r({t:\"lobby-open\",size:4}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0644\\u0648\\u062F\\u0648\"})]})]}),u.lobby&&(0,E.jsx)(Oy,{lobby:u.lobby,state:u,user:t,canMod:h,nameOf:b,send:r}),u.game&&(0,E.jsx)(My,{state:u,user:t,canMod:h,nameOf:b,send:r}),(0,E.jsxs)(\"section\",{className:\"card\",\"aria-label\":\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",children:[(0,E.jsxs)(\"div\",{className:\"chat\",\"aria-live\":\"polite\",children:[u.chat.length===0&&(0,E.jsx)(\"span\",{className:\"muted\",children:\"\\u0644\\u0627 \\u0631\\u0633\\u0627\\u0626\\u0644 \\u0628\\u0639\\u062F.\"}),u.chat.map((z,N)=>(0,E.jsxs)(\"div\",{children:[(0,E.jsx)(\"b\",{children:z.name}),\" \",z.text]},N))]}),(0,E.jsxs)(\"form\",{className:\"row\",style:{marginTop:8},onSubmit:z=>{z.preventDefault(),c.trim()&&(r({t:\"chat\",text:c}),f(\"\"))},children:[(0,E.jsx)(\"input\",{\"aria-label\":\"\\u0631\\u0633\\u0627\\u0644\\u0629\",value:c,maxLength:300,onChange:z=>f(z.target.value),placeholder:\"\\u0627\\u0643\\u062A\\u0628 \\u0631\\u0633\\u0627\\u0644\\u0629\"}),(0,E.jsx)(\"button\",{className:\"btn primary\",children:\"\\u0625\\u0631\\u0633\\u0627\\u0644\"})]})]}),(0,E.jsxs)(\"section\",{className:\"card\",children:[(0,E.jsx)(\"h2\",{style:{marginBottom:8},children:\"\\u0627\\u0644\\u0623\\u0639\\u0636\\u0627\\u0621\"}),u.members.map(z=>(0,E.jsxs)(\"div\",{className:\"row\",style:{minHeight:44},children:[(0,E.jsxs)(\"span\",{className:\"grow\",children:[z.name,z.id===t.id?\" (\\u0623\\u0646\\u062A)\":\"\"]}),z.id===u.ownerId&&(0,E.jsx)(\"span\",{className:\"pill\",children:\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643\"}),u.mods.includes(z.id)&&(0,E.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0645\\u0634\\u0631\\u0641\"}),h&&z.id!==t.id&&z.id!==u.ownerId&&(0,E.jsx)(\"button\",{className:\"btn\",onClick:()=>y(z.id),children:\"\\u0625\\u062F\\u0627\\u0631\\u0629\"})]},z.id))]}),T&&(0,E.jsxs)(\"div\",{className:\"card\",role:\"dialog\",\"aria-label\":`\\u0625\\u062F\\u0627\\u0631\\u0629 ${T.name}`,style:{position:\"fixed\",inset:\"auto 16px 16px\",maxWidth:448,margin:\"auto\",display:\"grid\",gap:8,boxShadow:\"var(--shadow-pop)\",background:\"var(--color-surface)\"},children:[(0,E.jsx)(\"h2\",{children:T.name}),h&&u.stage.includes(T.id)&&(0,E.jsx)(\"button\",{className:\"btn\",onClick:()=>{r({t:\"stage-remove\",target:T.id}),y(null)},children:\"\\u0623\\u0646\\u0632\\u0644\\u0647 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\"}),h&&(0,E.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{r({t:\"kick\",target:T.id,minutes:10}),y(null)},children:\"\\u0637\\u0631\\u062F 10 \\u062F\\u0642\\u0627\\u0626\\u0642\"}),s===\"owner\"&&(0,E.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{confirm(\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645 \\u0644\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0634\\u062E\\u0635\\u061F\")&&(r({t:\"kick\",target:T.id,minutes:\"perm\"}),y(null))},children:\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645\"}),s===\"owner\"&&(u.mods.includes(T.id)?(0,E.jsx)(\"button\",{className:\"btn\",onClick:()=>{r({t:\"mod-remove\",target:T.id}),y(null)},children:\"\\u0625\\u0632\\u0627\\u0644\\u0629 \\u0627\\u0644\\u0625\\u0634\\u0631\\u0627\\u0641\"}):(0,E.jsx)(\"button\",{className:\"btn\",onClick:()=>{r({t:\"mod-add\",target:T.id}),y(null)},children:\"\\u0627\\u062C\\u0639\\u0644\\u0647 \\u0645\\u0634\\u0631\\u0641\\u064B\\u0627\"})),(0,E.jsx)(\"button\",{className:\"btn\",onClick:()=>y(null),children:\"\\u0625\\u063A\\u0644\\u0627\\u0642\"})]}),n&&(0,E.jsx)(\"div\",{className:\"toast\",role:\"alert\",children:n})]})}function Oy({lobby:l,state:t,user:a,canMod:e,nameOf:n,send:u}){let i=l.size===2?[0,2]:[0,1,2,3],c=l.seats.findIndex(f=>f===a.id);return(0,E.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12},\"aria-label\":\"\\u062A\\u062C\\u0647\\u064A\\u0632 \\u0644\\u0648\\u062F\\u0648\",children:[(0,E.jsxs)(\"div\",{className:\"row\",children:[(0,E.jsx)(\"h2\",{className:\"grow\",children:\"\\u0644\\u0648\\u062F\\u0648\"}),e&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(\"button\",{className:\"btn\",onClick:()=>u({t:\"lobby-open\",size:l.size===2?4:2}),children:l.size===2?\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 4 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\":\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\"}),(0,E.jsx)(\"button\",{className:\"btn\",onClick:()=>u({t:\"lobby-close\"}),children:\"\\u0625\\u0644\\u063A\\u0627\\u0621\"})]})]}),(0,E.jsx)(\"div\",{className:\"stage\",children:i.map(f=>{let o=l.seats[f];return(0,E.jsxs)(\"button\",{className:\"seat\",disabled:!!o&&o!==a.id,onClick:()=>o===a.id?u({t:\"stand\"}):!o&&u({t:\"sit\",seat:f}),children:[(0,E.jsx)(\"span\",{className:`avatar ${o?\"\":\"empty\"}`,style:{borderColor:Ua[f]},children:o?n(o)[0]:\"+\"}),(0,E.jsx)(\"span\",{children:fi[f]}),(0,E.jsx)(\"span\",{className:\"muted\",children:o?n(o):\"\\u0627\\u062C\\u0644\\u0633\"})]},f)})}),e&&(0,E.jsx)(\"button\",{className:\"btn primary\",disabled:i.some(f=>!l.seats[f]),onClick:()=>u({t:\"start\"}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0644\\u0639\\u0628\"}),!e&&(0,E.jsxs)(\"p\",{className:\"muted\",children:[\"\\u064A\\u0646\\u062A\\u0638\\u0631 \\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0623\\u0648 \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641 \\u0628\\u062F\\u0621 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629\",c>=0?\" \\u2014 \\u0623\\u0646\\u062A \\u062C\\u0627\\u0644\\u0633.\":\".\"]})]})}function My({state:l,user:t,canMod:a,nameOf:e,send:n}){let{game:u}=l,i=u.engine,c=u.players[i.turn]===t.id;return(0,E.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12},\"aria-label\":\"\\u0644\\u0639\\u0628\\u0629 \\u0644\\u0648\\u062F\\u0648\",children:[(0,E.jsxs)(\"div\",{className:\"row\",children:[(0,E.jsx)(\"h2\",{className:\"grow\",children:i.winner!==null?`\\u0641\\u0627\\u0632 ${e(u.players[i.winner])}`:`\\u062F\\u0648\\u0631 ${e(u.players[i.turn])} (${fi[i.turn]})`}),a&&(0,E.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"end-game\"}),children:\"\\u0625\\u0646\\u0647\\u0627\\u0621\"})]}),(0,E.jsx)(to,{game:u,me:t.id,onMove:f=>n({t:\"move\",pawn:f})}),(0,E.jsxs)(\"div\",{className:\"row\",children:[(0,E.jsx)(\"div\",{className:\"dice\",\"aria-label\":\"\\u0627\\u0644\\u0646\\u0631\\u062F\",children:i.dice??u.last??\"\\xB7\"}),(0,E.jsx)(\"button\",{className:\"btn primary\",disabled:!c||i.phase!==\"roll\",onClick:()=>n({t:\"roll\"}),children:\"\\u0627\\u0631\\u0645\\u0650 \\u0627\\u0644\\u0646\\u0631\\u062F\"}),(0,E.jsx)(\"span\",{className:\"muted\",children:c&&i.phase===\"move\"?\"\\u0627\\u062E\\u062A\\u0631 \\u0642\\u0637\\u0639\\u0629 \\u0644\\u0644\\u062A\\u062D\\u0631\\u064A\\u0643\":c&&i.phase===\"roll\"?\"\\u062F\\u0648\\u0631\\u0643\":\"\"})]})]})}var c1=Ol(it(),1);(0,i1.createRoot)(document.getElementById(\"root\")).render((0,c1.jsx)(ao,{}));})();\n/*! Bundled license information:\n\nscheduler/cjs/scheduler.production.js:\n  (**\n   * @license React\n   * scheduler.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react.production.js:\n  (**\n   * @license React\n   * react.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom.production.js:\n  (**\n   * @license React\n   * react-dom.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom-client.production.js:\n  (**\n   * @license React\n   * react-dom-client.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react-jsx-runtime.production.js:\n  (**\n   * @license React\n   * react-jsx-runtime.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n*/\n","/app.css":":root{--color-bg: #0b0a1f;--color-bg-glow: #2a1b6b;--color-surface: #17153a;--color-surface-raised: #221f52;--color-border: #38347f;--color-border-input: #8f8bdc;--color-text: #f6f5ff;--color-text-muted: #b9b6e6;--color-accent: #ff7a59;--color-accent-2: #ffc145;--color-on-accent: #220a04;--color-danger: #ff8fa3;--color-on-danger: #2d0712;--color-success: #5ee6a8;--color-warning: #ffc145;--color-board: #120f33;--color-board-lane: #27235f;--color-player-red: #ff5d73;--color-player-green: #36e0a0;--color-player-yellow: #ffd23f;--color-player-blue: #5b8cff;--gradient-app: radial-gradient(120% 60% at 50% -10%, var(--color-bg-glow) 0%, var(--color-bg) 70%);--gradient-accent: linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%);--gradient-hero: linear-gradient(135deg, #3b2bb0 0%, #7a2fd0 55%, #d1479b 100%);--font-sans: \"IBM Plex Sans Arabic\", \"Tajawal\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif;--font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;--text-xs-size: 12px;--text-xs-line: 18px;--text-xs-weight: 500;--text-sm-size: 14px;--text-sm-line: 22px;--text-sm-weight: 400;--text-base-size: 16px;--text-base-line: 26px;--text-base-weight: 400;--text-lg-size: 20px;--text-lg-line: 30px;--text-lg-weight: 700;--text-xl-size: 28px;--text-xl-line: 38px;--text-xl-weight: 800;--text-display-size: 40px;--text-display-line: 52px;--text-display-weight: 800;--space-0: 0px;--space-1: 4px;--space-2: 8px;--space-3: 12px;--space-4: 16px;--space-5: 24px;--space-6: 32px;--space-7: 48px;--space-8: 64px;--radius-sm: 10px;--radius-md: 16px;--radius-lg: 24px;--radius-xl: 32px;--radius-pill: 999px;--shadow-card: 0 1px 0 rgba(255,255,255,.06) inset, 0 8px 24px rgba(4,3,20,.45);--shadow-pop: 0 20px 48px rgba(4,3,20,.6);--shadow-glow: 0 8px 28px rgba(255,122,89,.35);--motion-fast: .12s;--motion-base: .22s;--motion-ease: cubic-bezier(.2,.8,.2,1);--motion-pawn-step: .18s;--layout-max-width: 480px;--layout-header: 64px;--layout-tab-bar: 72px;--layout-tap-min: 44px;--layout-safe-bottom: env(safe-area-inset-bottom)}html{direction:rtl}body{background:var(--color-bg) var(--gradient-app) no-repeat;color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-base-size);line-height:var(--text-base-line)}:focus-visible{outline:2px solid var(--color-accent);outline-offset:2px}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:var(--gradient-app);color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-sm-size);line-height:var(--text-sm-line)}button,input{font:inherit;color:inherit}.app{max-width:480px;margin:0 auto;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-4);min-height:100vh}h1,h2,h3{margin:0}h1{font-size:var(--text-xl-size);line-height:var(--text-xl-line);font-weight:800}h2{font-size:var(--text-lg-size);font-weight:700}.card{background:#221f529e;border:1px solid rgba(143,139,220,.22);border-radius:var(--radius-lg);padding:var(--space-4);box-shadow:var(--shadow-card)}.btn{min-height:44px;padding:0 var(--space-4);border-radius:var(--radius-pill);border:1px solid rgba(255,255,255,.14);background:#ffffff1a;cursor:pointer;font-weight:600}.btn.primary{background:var(--gradient-accent);color:var(--color-on-accent);border:0;font-weight:700}.btn.danger{color:var(--color-danger)}.btn:disabled{opacity:.5;cursor:not-allowed}.btn:focus-visible,input:focus-visible,[role=button]:focus-visible{outline:3px solid var(--color-accent-2);outline-offset:2px}input{min-height:44px;width:100%;padding:0 var(--space-4);border-radius:var(--radius-md);border:1px solid var(--color-border-input);background:var(--color-surface)}.row{display:flex;align-items:center;gap:var(--space-3)}.grow{flex-grow:1;min-width:0}.muted{color:var(--color-text-muted);font-size:var(--text-xs-size)}.pill{font-size:11px;font-weight:700;padding:1px 8px;border-radius:var(--radius-pill);background:#ffc1452e;color:var(--color-warning)}.pill.mod{background:#5b8cff33;color:#8fb0ff}.toast{position:fixed;bottom:16px;inset-inline:16px;max-width:448px;margin:auto;background:var(--color-danger);color:var(--color-on-danger);border-radius:var(--radius-md);padding:12px 16px;font-weight:600}.stage{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--space-3);text-align:center}.seat{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:84px;font-size:12px;background:none;border:0;cursor:pointer}.avatar{width:52px;height:52px;border-radius:50%;background:var(--color-surface-raised);border:2px solid var(--color-border);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px}.avatar.speaking{border-color:var(--color-success);box-shadow:0 0 0 3px #5ee6a84d}.avatar.empty{border-style:dashed;color:var(--color-text-muted)}.chat{max-height:180px;overflow:auto;display:flex;flex-direction:column;gap:6px}.board{width:100%;height:auto;display:block;border-radius:var(--radius-lg)}.pulse{animation:pulse 1s ease-in-out infinite}@keyframes pulse{50%{r:.62;opacity:.4}}@media(prefers-reduced-motion:reduce){.pulse{animation:none}}.dice{width:64px;height:64px;border-radius:var(--radius-md);background:#fff;color:#111;font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center}.skeleton{height:64px;border-radius:var(--radius-lg);background:linear-gradient(90deg,#ffffff0d,#ffffff1f,#ffffff0d)}.tabbar{position:fixed;bottom:0;inset-inline:0;max-width:480px;margin:0 auto;display:grid;grid-template-columns:repeat(4,1fr);background:#17153aeb;backdrop-filter:blur(12px);border-top:1px solid rgba(143,139,220,.25);padding:6px 4px calc(6px + env(safe-area-inset-bottom));z-index:5}.tab{background:none;border:0;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:52px;color:var(--color-text-muted);font-size:11px;cursor:pointer;border-radius:12px}.tab.on{color:var(--color-warning);font-weight:700}.tab:focus-visible{outline:3px solid var(--color-accent-2)}.btn.big{min-height:52px;font-size:16px}.rail{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}.trend{flex:0 0 150px;text-align:start;display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:20px;background:#221f529e;border:1px solid rgba(143,139,220,.22);cursor:pointer}.trend.first{background:linear-gradient(160deg,#3b2bb0,#7a2fd0)}.trend .pill{align-self:flex-start}.roomicon{width:48px;height:48px;border-radius:16px;background:linear-gradient(160deg,#ff5d73,#ff9a5a);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;flex-shrink:0;color:#fff}.roomcard.top{border-color:#ffc14580}.menuitem{cursor:pointer;min-height:56px;width:100%;text-align:start}.seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#ffffff0f;padding:4px;border-radius:999px}.seg button{min-height:40px;border:0;border-radius:999px;background:none;cursor:pointer;font-weight:600}.seg button.on{background:var(--gradient-accent);color:var(--color-on-accent)}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.seg4{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#ffffff0f;padding:4px;border-radius:999px}.seg4 button{min-height:40px;border:0;border-radius:999px;background:none;cursor:pointer;font-weight:600}.seg4 button.on{background:var(--gradient-accent);color:var(--color-on-accent)}.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.tile{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px;border-radius:20px;background:#221f529e;border:1px solid rgba(143,139,220,.22);cursor:pointer;text-align:center;min-height:96px;justify-content:center}.tile .roomicon{width:44px;height:44px}.tile.game{min-height:120px}.menuitem.gold{border-color:#ffc14580;background:#ffc14514}\n"};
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
  for (const col of ["banned integer not null default 0", "last_seen integer"]) {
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
      lobby: null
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
function listRooms() {
  return [...rooms.values()].map((r) => ({
    id: r.id,
    name: r.name,
    owner: r.ownerName,
    count: r.members.size,
    stage: r.stage.length,
    playing: !!r.game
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
    lobby: null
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
    members: [...r.members.values()].map((m) => ({ id: m.user.id, name: m.user.name })),
    stage: r.stage,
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
      r.stage.push(uid);
      return "state";
    case "mic-off":
      r.stage = r.stage.filter((x) => x !== uid);
      return "state";
    case "stage-remove":
      if (!canMod(r, uid)) return "forbidden";
      if (msg.target === r.ownerId && uid !== r.ownerId) return "forbidden";
      r.stage = r.stage.filter((x) => x !== msg.target);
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
  if (url === "/api/me") return json(res, 200, { id: me.id, name: me.name, admin: ADMINS.has(me.id) });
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
  if (req.url.split("?")[0] === "/api/me" || req.url.startsWith("/api/me/") || req.url.startsWith("/api/admin/")) return api(req, res);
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
      r.members.set(user.id, { ws, user });
      send(ws, { t: "joined", me: user.id });
      broadcastState(r);
      for (const m of r.members.values()) if (m.user.id !== user.id) send(m.ws, { t: "peer-joined", id: user.id });
      return;
    }
    if (!room) return;
    if (msg.t === "rtc") {
      const peer = room.members.get(msg.to);
      if (peer) send(peer.ws, { t: "rtc", from: user.id, data: msg.data });
      return;
    }
    if (msg.t === "leave") {
      removeMember(room, user.id);
      const r = room;
      room = null;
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
