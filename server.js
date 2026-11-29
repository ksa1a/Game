import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url); globalThis.__ASSETS__ = {"/index.html":"<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<title>قيم بيس</title>\n<link href=\"https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap\" rel=\"stylesheet\">\n</head>\n<body><div id=\"root\"></div><link rel=\"stylesheet\" href=\"/app.css\"><script src=\"/app.js\"></script></body>\n</html>\n","/app.js":"(()=>{var tm=Object.create;var Pf=Object.defineProperty;var am=Object.getOwnPropertyDescriptor;var um=Object.getOwnPropertyNames;var em=Object.getPrototypeOf,nm=Object.prototype.hasOwnProperty;var et=(l,t)=>()=>{try{return t||l((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};var cm=(l,t,a,u)=>{if(t&&typeof t==\"object\"||typeof t==\"function\")for(let e of um(t))!nm.call(l,e)&&e!==a&&Pf(l,e,{get:()=>t[e],enumerable:!(u=am(t,e))||u.enumerable});return l};var lt=(l,t,a)=>(a=l!=null?tm(em(l)):{},cm(t||!l||!l.__esModule?Pf(a,\"default\",{value:l,enumerable:!0}):a,l));var oo=et(W=>{\"use strict\";function ic(l,t){var a=l.length;l.push(t);l:for(;0<a;){var u=a-1>>>1,e=l[u];if(0<Oe(e,t))l[u]=t,l[a]=e,a=u;else break l}}function nt(l){return l.length===0?null:l[0]}function _e(l){if(l.length===0)return null;var t=l[0],a=l.pop();if(a!==t){l[0]=a;l:for(var u=0,e=l.length,n=e>>>1;u<n;){var c=2*(u+1)-1,i=l[c],f=c+1,o=l[f];if(0>Oe(i,a))f<e&&0>Oe(o,i)?(l[u]=o,l[f]=a,u=f):(l[u]=i,l[c]=a,u=c);else if(f<e&&0>Oe(o,a))l[u]=o,l[f]=a,u=f;else break l}}return t}function Oe(l,t){var a=l.sortIndex-t.sortIndex;return a!==0?a:l.id-t.id}W.unstable_now=void 0;typeof performance==\"object\"&&typeof performance.now==\"function\"?(lo=performance,W.unstable_now=function(){return lo.now()}):(ec=Date,to=ec.now(),W.unstable_now=function(){return ec.now()-to});var lo,ec,to,mt=[],Ct=[],im=1,Zl=null,Sl=3,fc=!1,Eu=!1,Tu=!1,oc=!1,eo=typeof setTimeout==\"function\"?setTimeout:null,no=typeof clearTimeout==\"function\"?clearTimeout:null,ao=typeof setImmediate<\"u\"?setImmediate:null;function Me(l){for(var t=nt(Ct);t!==null;){if(t.callback===null)_e(Ct);else if(t.startTime<=l)_e(Ct),t.sortIndex=t.expirationTime,ic(mt,t);else break;t=nt(Ct)}}function sc(l){if(Tu=!1,Me(l),!Eu)if(nt(mt)!==null)Eu=!0,xa||(xa=!0,Ua());else{var t=nt(Ct);t!==null&&dc(sc,t.startTime-l)}}var xa=!1,Au=-1,co=5,io=-1;function fo(){return oc?!0:!(W.unstable_now()-io<co)}function nc(){if(oc=!1,xa){var l=W.unstable_now();io=l;var t=!0;try{l:{Eu=!1,Tu&&(Tu=!1,no(Au),Au=-1),fc=!0;var a=Sl;try{t:{for(Me(l),Zl=nt(mt);Zl!==null&&!(Zl.expirationTime>l&&fo());){var u=Zl.callback;if(typeof u==\"function\"){Zl.callback=null,Sl=Zl.priorityLevel;var e=u(Zl.expirationTime<=l);if(l=W.unstable_now(),typeof e==\"function\"){Zl.callback=e,Me(l),t=!0;break t}Zl===nt(mt)&&_e(mt),Me(l)}else _e(mt);Zl=nt(mt)}if(Zl!==null)t=!0;else{var n=nt(Ct);n!==null&&dc(sc,n.startTime-l),t=!1}}break l}finally{Zl=null,Sl=a,fc=!1}t=void 0}}finally{t?Ua():xa=!1}}}var Ua;typeof ao==\"function\"?Ua=function(){ao(nc)}:typeof MessageChannel<\"u\"?(cc=new MessageChannel,uo=cc.port2,cc.port1.onmessage=nc,Ua=function(){uo.postMessage(null)}):Ua=function(){eo(nc,0)};var cc,uo;function dc(l,t){Au=eo(function(){l(W.unstable_now())},t)}W.unstable_IdlePriority=5;W.unstable_ImmediatePriority=1;W.unstable_LowPriority=4;W.unstable_NormalPriority=3;W.unstable_Profiling=null;W.unstable_UserBlockingPriority=2;W.unstable_cancelCallback=function(l){l.callback=null};W.unstable_forceFrameRate=function(l){0>l||125<l?console.error(\"forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported\"):co=0<l?Math.floor(1e3/l):5};W.unstable_getCurrentPriorityLevel=function(){return Sl};W.unstable_next=function(l){switch(Sl){case 1:case 2:case 3:var t=3;break;default:t=Sl}var a=Sl;Sl=t;try{return l()}finally{Sl=a}};W.unstable_requestPaint=function(){oc=!0};W.unstable_runWithPriority=function(l,t){switch(l){case 1:case 2:case 3:case 4:case 5:break;default:l=3}var a=Sl;Sl=l;try{return t()}finally{Sl=a}};W.unstable_scheduleCallback=function(l,t,a){var u=W.unstable_now();switch(typeof a==\"object\"&&a!==null?(a=a.delay,a=typeof a==\"number\"&&0<a?u+a:u):a=u,l){case 1:var e=-1;break;case 2:e=250;break;case 5:e=1073741823;break;case 4:e=1e4;break;default:e=5e3}return e=a+e,l={id:im++,callback:t,priorityLevel:l,startTime:a,expirationTime:e,sortIndex:-1},a>u?(l.sortIndex=a,ic(Ct,l),nt(mt)===null&&l===nt(Ct)&&(Tu?(no(Au),Au=-1):Tu=!0,dc(sc,a-u))):(l.sortIndex=e,ic(mt,l),Eu||fc||(Eu=!0,xa||(xa=!0,Ua()))),l};W.unstable_shouldYield=fo;W.unstable_wrapCallback=function(l){var t=Sl;return function(){var a=Sl;Sl=t;try{return l.apply(this,arguments)}finally{Sl=a}}}});var mo=et((vh,so)=>{\"use strict\";so.exports=oo()});var To=et(N=>{\"use strict\";var vc=Symbol.for(\"react.transitional.element\"),fm=Symbol.for(\"react.portal\"),om=Symbol.for(\"react.fragment\"),sm=Symbol.for(\"react.strict_mode\"),dm=Symbol.for(\"react.profiler\"),mm=Symbol.for(\"react.consumer\"),ym=Symbol.for(\"react.context\"),vm=Symbol.for(\"react.forward_ref\"),hm=Symbol.for(\"react.suspense\"),rm=Symbol.for(\"react.memo\"),go=Symbol.for(\"react.lazy\"),gm=Symbol.for(\"react.activity\"),yo=Symbol.iterator;function bm(l){return l===null||typeof l!=\"object\"?null:(l=yo&&l[yo]||l[\"@@iterator\"],typeof l==\"function\"?l:null)}var bo={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},So=Object.assign,po={};function Ca(l,t,a){this.props=l,this.context=t,this.refs=po,this.updater=a||bo}Ca.prototype.isReactComponent={};Ca.prototype.setState=function(l,t){if(typeof l!=\"object\"&&typeof l!=\"function\"&&l!=null)throw Error(\"takes an object of state variables to update or a function which returns an object of state variables.\");this.updater.enqueueSetState(this,l,t,\"setState\")};Ca.prototype.forceUpdate=function(l){this.updater.enqueueForceUpdate(this,l,\"forceUpdate\")};function zo(){}zo.prototype=Ca.prototype;function hc(l,t,a){this.props=l,this.context=t,this.refs=po,this.updater=a||bo}var rc=hc.prototype=new zo;rc.constructor=hc;So(rc,Ca.prototype);rc.isPureReactComponent=!0;var vo=Array.isArray;function yc(){}var K={H:null,A:null,T:null,S:null},Eo=Object.prototype.hasOwnProperty;function gc(l,t,a){var u=a.ref;return{$$typeof:vc,type:l,key:t,ref:u!==void 0?u:null,props:a}}function Sm(l,t){return gc(l.type,t,l.props)}function bc(l){return typeof l==\"object\"&&l!==null&&l.$$typeof===vc}function pm(l){var t={\"=\":\"=0\",\":\":\"=2\"};return\"$\"+l.replace(/[=:]/g,function(a){return t[a]})}var ho=/\\/+/g;function mc(l,t){return typeof l==\"object\"&&l!==null&&l.key!=null?pm(\"\"+l.key):t.toString(36)}function zm(l){switch(l.status){case\"fulfilled\":return l.value;case\"rejected\":throw l.reason;default:switch(typeof l.status==\"string\"?l.then(yc,yc):(l.status=\"pending\",l.then(function(t){l.status===\"pending\"&&(l.status=\"fulfilled\",l.value=t)},function(t){l.status===\"pending\"&&(l.status=\"rejected\",l.reason=t)})),l.status){case\"fulfilled\":return l.value;case\"rejected\":throw l.reason}}throw l}function Ha(l,t,a,u,e){var n=typeof l;(n===\"undefined\"||n===\"boolean\")&&(l=null);var c=!1;if(l===null)c=!0;else switch(n){case\"bigint\":case\"string\":case\"number\":c=!0;break;case\"object\":switch(l.$$typeof){case vc:case fm:c=!0;break;case go:return c=l._init,Ha(c(l._payload),t,a,u,e)}}if(c)return e=e(l),c=u===\"\"?\".\"+mc(l,0):u,vo(e)?(a=\"\",c!=null&&(a=c.replace(ho,\"$&/\")+\"/\"),Ha(e,t,a,\"\",function(o){return o})):e!=null&&(bc(e)&&(e=Sm(e,a+(e.key==null||l&&l.key===e.key?\"\":(\"\"+e.key).replace(ho,\"$&/\")+\"/\")+c)),t.push(e)),1;c=0;var i=u===\"\"?\".\":u+\":\";if(vo(l))for(var f=0;f<l.length;f++)u=l[f],n=i+mc(u,f),c+=Ha(u,t,a,n,e);else if(f=bm(l),typeof f==\"function\")for(l=f.call(l),f=0;!(u=l.next()).done;)u=u.value,n=i+mc(u,f++),c+=Ha(u,t,a,n,e);else if(n===\"object\"){if(typeof l.then==\"function\")return Ha(zm(l),t,a,u,e);throw t=String(l),Error(\"Objects are not valid as a React child (found: \"+(t===\"[object Object]\"?\"object with keys {\"+Object.keys(l).join(\", \")+\"}\":t)+\"). If you meant to render a collection of children, use an array instead.\")}return c}function Ne(l,t,a){if(l==null)return l;var u=[],e=0;return Ha(l,u,\"\",\"\",function(n){return t.call(a,n,e++)}),u}function Em(l){if(l._status===-1){var t=l._result;t=t(),t.then(function(a){(l._status===0||l._status===-1)&&(l._status=1,l._result=a)},function(a){(l._status===0||l._status===-1)&&(l._status=2,l._result=a)}),l._status===-1&&(l._status=0,l._result=t)}if(l._status===1)return l._result.default;throw l._result}var ro=typeof reportError==\"function\"?reportError:function(l){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var t=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof l==\"object\"&&l!==null&&typeof l.message==\"string\"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",l);return}console.error(l)},Tm={map:Ne,forEach:function(l,t,a){Ne(l,function(){t.apply(this,arguments)},a)},count:function(l){var t=0;return Ne(l,function(){t++}),t},toArray:function(l){return Ne(l,function(t){return t})||[]},only:function(l){if(!bc(l))throw Error(\"React.Children.only expected to receive a single React element child.\");return l}};N.Activity=gm;N.Children=Tm;N.Component=Ca;N.Fragment=om;N.Profiler=dm;N.PureComponent=hc;N.StrictMode=sm;N.Suspense=hm;N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=K;N.__COMPILER_RUNTIME={__proto__:null,c:function(l){return K.H.useMemoCache(l)}};N.cache=function(l){return function(){return l.apply(null,arguments)}};N.cacheSignal=function(){return null};N.cloneElement=function(l,t,a){if(l==null)throw Error(\"The argument must be a React element, but you passed \"+l+\".\");var u=So({},l.props),e=l.key;if(t!=null)for(n in t.key!==void 0&&(e=\"\"+t.key),t)!Eo.call(t,n)||n===\"key\"||n===\"__self\"||n===\"__source\"||n===\"ref\"&&t.ref===void 0||(u[n]=t[n]);var n=arguments.length-2;if(n===1)u.children=a;else if(1<n){for(var c=Array(n),i=0;i<n;i++)c[i]=arguments[i+2];u.children=c}return gc(l.type,e,u)};N.createContext=function(l){return l={$$typeof:ym,_currentValue:l,_currentValue2:l,_threadCount:0,Provider:null,Consumer:null},l.Provider=l,l.Consumer={$$typeof:mm,_context:l},l};N.createElement=function(l,t,a){var u,e={},n=null;if(t!=null)for(u in t.key!==void 0&&(n=\"\"+t.key),t)Eo.call(t,u)&&u!==\"key\"&&u!==\"__self\"&&u!==\"__source\"&&(e[u]=t[u]);var c=arguments.length-2;if(c===1)e.children=a;else if(1<c){for(var i=Array(c),f=0;f<c;f++)i[f]=arguments[f+2];e.children=i}if(l&&l.defaultProps)for(u in c=l.defaultProps,c)e[u]===void 0&&(e[u]=c[u]);return gc(l,n,e)};N.createRef=function(){return{current:null}};N.forwardRef=function(l){return{$$typeof:vm,render:l}};N.isValidElement=bc;N.lazy=function(l){return{$$typeof:go,_payload:{_status:-1,_result:l},_init:Em}};N.memo=function(l,t){return{$$typeof:rm,type:l,compare:t===void 0?null:t}};N.startTransition=function(l){var t=K.T,a={};K.T=a;try{var u=l(),e=K.S;e!==null&&e(a,u),typeof u==\"object\"&&u!==null&&typeof u.then==\"function\"&&u.then(yc,ro)}catch(n){ro(n)}finally{t!==null&&a.types!==null&&(t.types=a.types),K.T=t}};N.unstable_useCacheRefresh=function(){return K.H.useCacheRefresh()};N.use=function(l){return K.H.use(l)};N.useActionState=function(l,t,a){return K.H.useActionState(l,t,a)};N.useCallback=function(l,t){return K.H.useCallback(l,t)};N.useContext=function(l){return K.H.useContext(l)};N.useDebugValue=function(){};N.useDeferredValue=function(l,t){return K.H.useDeferredValue(l,t)};N.useEffect=function(l,t){return K.H.useEffect(l,t)};N.useEffectEvent=function(l){return K.H.useEffectEvent(l)};N.useId=function(){return K.H.useId()};N.useImperativeHandle=function(l,t,a){return K.H.useImperativeHandle(l,t,a)};N.useInsertionEffect=function(l,t){return K.H.useInsertionEffect(l,t)};N.useLayoutEffect=function(l,t){return K.H.useLayoutEffect(l,t)};N.useMemo=function(l,t){return K.H.useMemo(l,t)};N.useOptimistic=function(l,t){return K.H.useOptimistic(l,t)};N.useReducer=function(l,t,a){return K.H.useReducer(l,t,a)};N.useRef=function(l){return K.H.useRef(l)};N.useState=function(l){return K.H.useState(l)};N.useSyncExternalStore=function(l,t,a){return K.H.useSyncExternalStore(l,t,a)};N.useTransition=function(){return K.H.useTransition()};N.version=\"19.2.8\"});var Ou=et((rh,Ao)=>{\"use strict\";Ao.exports=To()});var Mo=et(zl=>{\"use strict\";var Am=Ou();function Oo(l){var t=\"https://react.dev/errors/\"+l;if(1<arguments.length){t+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+=\"&args[]=\"+encodeURIComponent(arguments[a])}return\"Minified React error #\"+l+\"; visit \"+t+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function Rt(){}var pl={d:{f:Rt,r:function(){throw Error(Oo(522))},D:Rt,C:Rt,L:Rt,m:Rt,X:Rt,S:Rt,M:Rt},p:0,findDOMNode:null},Om=Symbol.for(\"react.portal\");function Mm(l,t,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Om,key:u==null?null:\"\"+u,children:l,containerInfo:t,implementation:a}}var Mu=Am.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function De(l,t){if(l===\"font\")return\"\";if(typeof t==\"string\")return t===\"use-credentials\"?t:\"\"}zl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=pl;zl.createPortal=function(l,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Oo(299));return Mm(l,t,null,a)};zl.flushSync=function(l){var t=Mu.T,a=pl.p;try{if(Mu.T=null,pl.p=2,l)return l()}finally{Mu.T=t,pl.p=a,pl.d.f()}};zl.preconnect=function(l,t){typeof l==\"string\"&&(t?(t=t.crossOrigin,t=typeof t==\"string\"?t===\"use-credentials\"?t:\"\":void 0):t=null,pl.d.C(l,t))};zl.prefetchDNS=function(l){typeof l==\"string\"&&pl.d.D(l)};zl.preinit=function(l,t){if(typeof l==\"string\"&&t&&typeof t.as==\"string\"){var a=t.as,u=De(a,t.crossOrigin),e=typeof t.integrity==\"string\"?t.integrity:void 0,n=typeof t.fetchPriority==\"string\"?t.fetchPriority:void 0;a===\"style\"?pl.d.S(l,typeof t.precedence==\"string\"?t.precedence:void 0,{crossOrigin:u,integrity:e,fetchPriority:n}):a===\"script\"&&pl.d.X(l,{crossOrigin:u,integrity:e,fetchPriority:n,nonce:typeof t.nonce==\"string\"?t.nonce:void 0})}};zl.preinitModule=function(l,t){if(typeof l==\"string\")if(typeof t==\"object\"&&t!==null){if(t.as==null||t.as===\"script\"){var a=De(t.as,t.crossOrigin);pl.d.M(l,{crossOrigin:a,integrity:typeof t.integrity==\"string\"?t.integrity:void 0,nonce:typeof t.nonce==\"string\"?t.nonce:void 0})}}else t==null&&pl.d.M(l)};zl.preload=function(l,t){if(typeof l==\"string\"&&typeof t==\"object\"&&t!==null&&typeof t.as==\"string\"){var a=t.as,u=De(a,t.crossOrigin);pl.d.L(l,a,{crossOrigin:u,integrity:typeof t.integrity==\"string\"?t.integrity:void 0,nonce:typeof t.nonce==\"string\"?t.nonce:void 0,type:typeof t.type==\"string\"?t.type:void 0,fetchPriority:typeof t.fetchPriority==\"string\"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==\"string\"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==\"string\"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==\"string\"?t.imageSizes:void 0,media:typeof t.media==\"string\"?t.media:void 0})}};zl.preloadModule=function(l,t){if(typeof l==\"string\")if(t){var a=De(t.as,t.crossOrigin);pl.d.m(l,{as:typeof t.as==\"string\"&&t.as!==\"script\"?t.as:void 0,crossOrigin:a,integrity:typeof t.integrity==\"string\"?t.integrity:void 0})}else pl.d.m(l)};zl.requestFormReset=function(l){pl.d.r(l)};zl.unstable_batchedUpdates=function(l,t){return l(t)};zl.useFormState=function(l,t,a){return Mu.H.useFormState(l,t,a)};zl.useFormStatus=function(){return Mu.H.useHostTransitionStatus()};zl.version=\"19.2.8\"});var Do=et((bh,No)=>{\"use strict\";function _o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_o)}catch(l){console.error(l)}}_o(),No.exports=Mo()});var j1=et(tc=>{\"use strict\";var fl=mo(),ts=Ou(),_m=Do();function b(l){var t=\"https://react.dev/errors/\"+l;if(1<arguments.length){t+=\"?args[]=\"+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+=\"&args[]=\"+encodeURIComponent(arguments[a])}return\"Minified React error #\"+l+\"; visit \"+t+\" for the full message or use the non-minified dev environment for full errors and additional helpful warnings.\"}function as(l){return!(!l||l.nodeType!==1&&l.nodeType!==9&&l.nodeType!==11)}function me(l){var t=l,a=l;if(l.alternate)for(;t.return;)t=t.return;else{l=t;do t=l,(t.flags&4098)!==0&&(a=t.return),l=t.return;while(l)}return t.tag===3?a:null}function us(l){if(l.tag===13){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function es(l){if(l.tag===31){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function Uo(l){if(me(l)!==l)throw Error(b(188))}function Nm(l){var t=l.alternate;if(!t){if(t=me(l),t===null)throw Error(b(188));return t!==l?null:l}for(var a=l,u=t;;){var e=a.return;if(e===null)break;var n=e.alternate;if(n===null){if(u=e.return,u!==null){a=u;continue}break}if(e.child===n.child){for(n=e.child;n;){if(n===a)return Uo(e),l;if(n===u)return Uo(e),t;n=n.sibling}throw Error(b(188))}if(a.return!==u.return)a=e,u=n;else{for(var c=!1,i=e.child;i;){if(i===a){c=!0,a=e,u=n;break}if(i===u){c=!0,u=e,a=n;break}i=i.sibling}if(!c){for(i=n.child;i;){if(i===a){c=!0,a=n,u=e;break}if(i===u){c=!0,u=n,a=e;break}i=i.sibling}if(!c)throw Error(b(189))}}if(a.alternate!==u)throw Error(b(190))}if(a.tag!==3)throw Error(b(188));return a.stateNode.current===a?l:t}function ns(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l;for(l=l.child;l!==null;){if(t=ns(l),t!==null)return t;l=l.sibling}return null}var k=Object.assign,Dm=Symbol.for(\"react.element\"),Ue=Symbol.for(\"react.transitional.element\"),Ru=Symbol.for(\"react.portal\"),Xa=Symbol.for(\"react.fragment\"),cs=Symbol.for(\"react.strict_mode\"),Ic=Symbol.for(\"react.profiler\"),is=Symbol.for(\"react.consumer\"),pt=Symbol.for(\"react.context\"),wi=Symbol.for(\"react.forward_ref\"),Pc=Symbol.for(\"react.suspense\"),li=Symbol.for(\"react.suspense_list\"),ki=Symbol.for(\"react.memo\"),Bt=Symbol.for(\"react.lazy\"),ti=Symbol.for(\"react.activity\"),Um=Symbol.for(\"react.memo_cache_sentinel\"),xo=Symbol.iterator;function _u(l){return l===null||typeof l!=\"object\"?null:(l=xo&&l[xo]||l[\"@@iterator\"],typeof l==\"function\"?l:null)}var xm=Symbol.for(\"react.client.reference\");function ai(l){if(l==null)return null;if(typeof l==\"function\")return l.$$typeof===xm?null:l.displayName||l.name||null;if(typeof l==\"string\")return l;switch(l){case Xa:return\"Fragment\";case Ic:return\"Profiler\";case cs:return\"StrictMode\";case Pc:return\"Suspense\";case li:return\"SuspenseList\";case ti:return\"Activity\"}if(typeof l==\"object\")switch(l.$$typeof){case Ru:return\"Portal\";case pt:return l.displayName||\"Context\";case is:return(l._context.displayName||\"Context\")+\".Consumer\";case wi:var t=l.render;return l=l.displayName,l||(l=t.displayName||t.name||\"\",l=l!==\"\"?\"ForwardRef(\"+l+\")\":\"ForwardRef\"),l;case ki:return t=l.displayName||null,t!==null?t:ai(l.type)||\"Memo\";case Bt:t=l._payload,l=l._init;try{return ai(l(t))}catch{}}return null}var Bu=Array.isArray,_=ts.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=_m.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ma={pending:!1,data:null,method:null,action:null},ui=[],Qa=-1;function st(l){return{current:l}}function dl(l){0>Qa||(l.current=ui[Qa],ui[Qa]=null,Qa--)}function L(l,t){Qa++,ui[Qa]=l.current,l.current=t}var ot=st(null),Iu=st(null),Jt=st(null),sn=st(null);function dn(l,t){switch(L(Jt,t),L(Iu,l),L(ot,null),t.nodeType){case 9:case 11:l=(l=t.documentElement)&&(l=l.namespaceURI)?G0(l):0;break;default:if(l=t.tagName,t=t.namespaceURI)t=G0(t),l=_1(t,l);else switch(l){case\"svg\":l=1;break;case\"math\":l=2;break;default:l=0}}dl(ot),L(ot,l)}function eu(){dl(ot),dl(Iu),dl(Jt)}function ei(l){l.memoizedState!==null&&L(sn,l);var t=ot.current,a=_1(t,l.type);t!==a&&(L(Iu,l),L(ot,a))}function mn(l){Iu.current===l&&(dl(ot),dl(Iu)),sn.current===l&&(dl(sn),oe._currentValue=ma)}var Sc,Ho;function fa(l){if(Sc===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\\n( *(at )?)/);Sc=t&&t[1]||\"\",Ho=-1<a.stack.indexOf(`\n    at`)?\" (<anonymous>)\":-1<a.stack.indexOf(\"@\")?\"@unknown:0:0\":\"\"}return`\n`+Sc+l+Ho}var pc=!1;function zc(l,t){if(!l||pc)return\"\";pc=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var u={DetermineComponentFrameRoot:function(){try{if(t){var r=function(){throw Error()};if(Object.defineProperty(r.prototype,\"props\",{set:function(){throw Error()}}),typeof Reflect==\"object\"&&Reflect.construct){try{Reflect.construct(r,[])}catch(h){var m=h}Reflect.construct(l,[],r)}else{try{r.call()}catch(h){m=h}l.call(r.prototype)}}else{try{throw Error()}catch(h){m=h}(r=l())&&typeof r.catch==\"function\"&&r.catch(function(){})}}catch(h){if(h&&m&&typeof h.stack==\"string\")return[h.stack,m.stack]}return[null,null]}};u.DetermineComponentFrameRoot.displayName=\"DetermineComponentFrameRoot\";var e=Object.getOwnPropertyDescriptor(u.DetermineComponentFrameRoot,\"name\");e&&e.configurable&&Object.defineProperty(u.DetermineComponentFrameRoot,\"name\",{value:\"DetermineComponentFrameRoot\"});var n=u.DetermineComponentFrameRoot(),c=n[0],i=n[1];if(c&&i){var f=c.split(`\n`),o=i.split(`\n`);for(e=u=0;u<f.length&&!f[u].includes(\"DetermineComponentFrameRoot\");)u++;for(;e<o.length&&!o[e].includes(\"DetermineComponentFrameRoot\");)e++;if(u===f.length||e===o.length)for(u=f.length-1,e=o.length-1;1<=u&&0<=e&&f[u]!==o[e];)e--;for(;1<=u&&0<=e;u--,e--)if(f[u]!==o[e]){if(u!==1||e!==1)do if(u--,e--,0>e||f[u]!==o[e]){var v=`\n`+f[u].replace(\" at new \",\" at \");return l.displayName&&v.includes(\"<anonymous>\")&&(v=v.replace(\"<anonymous>\",l.displayName)),v}while(1<=u&&0<=e);break}}}finally{pc=!1,Error.prepareStackTrace=a}return(a=l?l.displayName||l.name:\"\")?fa(a):\"\"}function Hm(l,t){switch(l.tag){case 26:case 27:case 5:return fa(l.type);case 16:return fa(\"Lazy\");case 13:return l.child!==t&&t!==null?fa(\"Suspense Fallback\"):fa(\"Suspense\");case 19:return fa(\"SuspenseList\");case 0:case 15:return zc(l.type,!1);case 11:return zc(l.type.render,!1);case 1:return zc(l.type,!0);case 31:return fa(\"Activity\");default:return\"\"}}function Co(l){try{var t=\"\",a=null;do t+=Hm(l,a),a=l,l=l.return;while(l);return t}catch(u){return`\nError generating stack: `+u.message+`\n`+u.stack}}var ni=Object.prototype.hasOwnProperty,Wi=fl.unstable_scheduleCallback,Ec=fl.unstable_cancelCallback,Cm=fl.unstable_shouldYield,Rm=fl.unstable_requestPaint,ql=fl.unstable_now,Bm=fl.unstable_getCurrentPriorityLevel,fs=fl.unstable_ImmediatePriority,os=fl.unstable_UserBlockingPriority,yn=fl.unstable_NormalPriority,qm=fl.unstable_LowPriority,ss=fl.unstable_IdlePriority,Ym=fl.log,Gm=fl.unstable_setDisableYieldValue,ye=null,Yl=null;function jt(l){if(typeof Ym==\"function\"&&Gm(l),Yl&&typeof Yl.setStrictMode==\"function\")try{Yl.setStrictMode(ye,l)}catch{}}var Gl=Math.clz32?Math.clz32:jm,Xm=Math.log,Qm=Math.LN2;function jm(l){return l>>>=0,l===0?32:31-(Xm(l)/Qm|0)|0}var xe=256,He=262144,Ce=4194304;function oa(l){var t=l&42;if(t!==0)return t;switch(l&-l){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return l&261888;case 262144:case 524288:case 1048576:case 2097152:return l&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return l&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return l}}function Xn(l,t,a){var u=l.pendingLanes;if(u===0)return 0;var e=0,n=l.suspendedLanes,c=l.pingedLanes;l=l.warmLanes;var i=u&134217727;return i!==0?(u=i&~n,u!==0?e=oa(u):(c&=i,c!==0?e=oa(c):a||(a=i&~l,a!==0&&(e=oa(a))))):(i=u&~n,i!==0?e=oa(i):c!==0?e=oa(c):a||(a=u&~l,a!==0&&(e=oa(a)))),e===0?0:t!==0&&t!==e&&(t&n)===0&&(n=e&-e,a=t&-t,n>=a||n===32&&(a&4194048)!==0)?t:e}function ve(l,t){return(l.pendingLanes&~(l.suspendedLanes&~l.pingedLanes)&t)===0}function Zm(l,t){switch(l){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ds(){var l=Ce;return Ce<<=1,(Ce&62914560)===0&&(Ce=4194304),l}function Tc(l){for(var t=[],a=0;31>a;a++)t.push(l);return t}function he(l,t){l.pendingLanes|=t,t!==268435456&&(l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0)}function Vm(l,t,a,u,e,n){var c=l.pendingLanes;l.pendingLanes=a,l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0,l.expiredLanes&=a,l.entangledLanes&=a,l.errorRecoveryDisabledLanes&=a,l.shellSuspendCounter=0;var i=l.entanglements,f=l.expirationTimes,o=l.hiddenUpdates;for(a=c&~a;0<a;){var v=31-Gl(a),r=1<<v;i[v]=0,f[v]=-1;var m=o[v];if(m!==null)for(o[v]=null,v=0;v<m.length;v++){var h=m[v];h!==null&&(h.lane&=-536870913)}a&=~r}u!==0&&ms(l,u,0),n!==0&&e===0&&l.tag!==0&&(l.suspendedLanes|=n&~(c&~t))}function ms(l,t,a){l.pendingLanes|=t,l.suspendedLanes&=~t;var u=31-Gl(t);l.entangledLanes|=t,l.entanglements[u]=l.entanglements[u]|1073741824|a&261930}function ys(l,t){var a=l.entangledLanes|=t;for(l=l.entanglements;a;){var u=31-Gl(a),e=1<<u;e&t|l[u]&t&&(l[u]|=t),a&=~e}}function vs(l,t){var a=t&-t;return a=(a&42)!==0?1:$i(a),(a&(l.suspendedLanes|t))!==0?0:a}function $i(l){switch(l){case 2:l=1;break;case 8:l=4;break;case 32:l=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:l=128;break;case 268435456:l=134217728;break;default:l=0}return l}function Fi(l){return l&=-l,2<l?8<l?(l&134217727)!==0?32:268435456:8:2}function hs(){var l=G.p;return l!==0?l:(l=window.event,l===void 0?32:G1(l.type))}function Ro(l,t){var a=G.p;try{return G.p=l,t()}finally{G.p=a}}var na=Math.random().toString(36).slice(2),vl=\"__reactFiber$\"+na,Dl=\"__reactProps$\"+na,hu=\"__reactContainer$\"+na,ci=\"__reactEvents$\"+na,Lm=\"__reactListeners$\"+na,Km=\"__reactHandles$\"+na,Bo=\"__reactResources$\"+na,re=\"__reactMarker$\"+na;function Ii(l){delete l[vl],delete l[Dl],delete l[ci],delete l[Lm],delete l[Km]}function ja(l){var t=l[vl];if(t)return t;for(var a=l.parentNode;a;){if(t=a[hu]||a[vl]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(l=V0(l);l!==null;){if(a=l[vl])return a;l=V0(l)}return t}l=a,a=l.parentNode}return null}function ru(l){if(l=l[vl]||l[hu]){var t=l.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return l}return null}function qu(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l.stateNode;throw Error(b(33))}function Fa(l){var t=l[Bo];return t||(t=l[Bo]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function sl(l){l[re]=!0}var rs=new Set,gs={};function Ea(l,t){nu(l,t),nu(l+\"Capture\",t)}function nu(l,t){for(gs[l]=t,l=0;l<t.length;l++)rs.add(t[l])}var Jm=RegExp(\"^[:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD][:A-Z_a-z\\\\u00C0-\\\\u00D6\\\\u00D8-\\\\u00F6\\\\u00F8-\\\\u02FF\\\\u0370-\\\\u037D\\\\u037F-\\\\u1FFF\\\\u200C-\\\\u200D\\\\u2070-\\\\u218F\\\\u2C00-\\\\u2FEF\\\\u3001-\\\\uD7FF\\\\uF900-\\\\uFDCF\\\\uFDF0-\\\\uFFFD\\\\-.0-9\\\\u00B7\\\\u0300-\\\\u036F\\\\u203F-\\\\u2040]*$\"),qo={},Yo={};function wm(l){return ni.call(Yo,l)?!0:ni.call(qo,l)?!1:Jm.test(l)?Yo[l]=!0:(qo[l]=!0,!1)}function ke(l,t,a){if(wm(t))if(a===null)l.removeAttribute(t);else{switch(typeof a){case\"undefined\":case\"function\":case\"symbol\":l.removeAttribute(t);return;case\"boolean\":var u=t.toLowerCase().slice(0,5);if(u!==\"data-\"&&u!==\"aria-\"){l.removeAttribute(t);return}}l.setAttribute(t,\"\"+a)}}function Re(l,t,a){if(a===null)l.removeAttribute(t);else{switch(typeof a){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":l.removeAttribute(t);return}l.setAttribute(t,\"\"+a)}}function yt(l,t,a,u){if(u===null)l.removeAttribute(a);else{switch(typeof u){case\"undefined\":case\"function\":case\"symbol\":case\"boolean\":l.removeAttribute(a);return}l.setAttributeNS(t,a,\"\"+u)}}function Ll(l){switch(typeof l){case\"bigint\":case\"boolean\":case\"number\":case\"string\":case\"undefined\":return l;case\"object\":return l;default:return\"\"}}function bs(l){var t=l.type;return(l=l.nodeName)&&l.toLowerCase()===\"input\"&&(t===\"checkbox\"||t===\"radio\")}function km(l,t,a){var u=Object.getOwnPropertyDescriptor(l.constructor.prototype,t);if(!l.hasOwnProperty(t)&&typeof u<\"u\"&&typeof u.get==\"function\"&&typeof u.set==\"function\"){var e=u.get,n=u.set;return Object.defineProperty(l,t,{configurable:!0,get:function(){return e.call(this)},set:function(c){a=\"\"+c,n.call(this,c)}}),Object.defineProperty(l,t,{enumerable:u.enumerable}),{getValue:function(){return a},setValue:function(c){a=\"\"+c},stopTracking:function(){l._valueTracker=null,delete l[t]}}}}function ii(l){if(!l._valueTracker){var t=bs(l)?\"checked\":\"value\";l._valueTracker=km(l,t,\"\"+l[t])}}function Ss(l){if(!l)return!1;var t=l._valueTracker;if(!t)return!0;var a=t.getValue(),u=\"\";return l&&(u=bs(l)?l.checked?\"true\":\"false\":l.value),l=u,l!==a?(t.setValue(l),!0):!1}function vn(l){if(l=l||(typeof document<\"u\"?document:void 0),typeof l>\"u\")return null;try{return l.activeElement||l.body}catch{return l.body}}var Wm=/[\\n\"\\\\]/g;function wl(l){return l.replace(Wm,function(t){return\"\\\\\"+t.charCodeAt(0).toString(16)+\" \"})}function fi(l,t,a,u,e,n,c,i){l.name=\"\",c!=null&&typeof c!=\"function\"&&typeof c!=\"symbol\"&&typeof c!=\"boolean\"?l.type=c:l.removeAttribute(\"type\"),t!=null?c===\"number\"?(t===0&&l.value===\"\"||l.value!=t)&&(l.value=\"\"+Ll(t)):l.value!==\"\"+Ll(t)&&(l.value=\"\"+Ll(t)):c!==\"submit\"&&c!==\"reset\"||l.removeAttribute(\"value\"),t!=null?oi(l,c,Ll(t)):a!=null?oi(l,c,Ll(a)):u!=null&&l.removeAttribute(\"value\"),e==null&&n!=null&&(l.defaultChecked=!!n),e!=null&&(l.checked=e&&typeof e!=\"function\"&&typeof e!=\"symbol\"),i!=null&&typeof i!=\"function\"&&typeof i!=\"symbol\"&&typeof i!=\"boolean\"?l.name=\"\"+Ll(i):l.removeAttribute(\"name\")}function ps(l,t,a,u,e,n,c,i){if(n!=null&&typeof n!=\"function\"&&typeof n!=\"symbol\"&&typeof n!=\"boolean\"&&(l.type=n),t!=null||a!=null){if(!(n!==\"submit\"&&n!==\"reset\"||t!=null)){ii(l);return}a=a!=null?\"\"+Ll(a):\"\",t=t!=null?\"\"+Ll(t):a,i||t===l.value||(l.value=t),l.defaultValue=t}u=u??e,u=typeof u!=\"function\"&&typeof u!=\"symbol\"&&!!u,l.checked=i?l.checked:!!u,l.defaultChecked=!!u,c!=null&&typeof c!=\"function\"&&typeof c!=\"symbol\"&&typeof c!=\"boolean\"&&(l.name=c),ii(l)}function oi(l,t,a){t===\"number\"&&vn(l.ownerDocument)===l||l.defaultValue===\"\"+a||(l.defaultValue=\"\"+a)}function Ia(l,t,a,u){if(l=l.options,t){t={};for(var e=0;e<a.length;e++)t[\"$\"+a[e]]=!0;for(a=0;a<l.length;a++)e=t.hasOwnProperty(\"$\"+l[a].value),l[a].selected!==e&&(l[a].selected=e),e&&u&&(l[a].defaultSelected=!0)}else{for(a=\"\"+Ll(a),t=null,e=0;e<l.length;e++){if(l[e].value===a){l[e].selected=!0,u&&(l[e].defaultSelected=!0);return}t!==null||l[e].disabled||(t=l[e])}t!==null&&(t.selected=!0)}}function zs(l,t,a){if(t!=null&&(t=\"\"+Ll(t),t!==l.value&&(l.value=t),a==null)){l.defaultValue!==t&&(l.defaultValue=t);return}l.defaultValue=a!=null?\"\"+Ll(a):\"\"}function Es(l,t,a,u){if(t==null){if(u!=null){if(a!=null)throw Error(b(92));if(Bu(u)){if(1<u.length)throw Error(b(93));u=u[0]}a=u}a==null&&(a=\"\"),t=a}a=Ll(t),l.defaultValue=a,u=l.textContent,u===a&&u!==\"\"&&u!==null&&(l.value=u),ii(l)}function cu(l,t){if(t){var a=l.firstChild;if(a&&a===l.lastChild&&a.nodeType===3){a.nodeValue=t;return}}l.textContent=t}var $m=new Set(\"animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp\".split(\" \"));function Go(l,t,a){var u=t.indexOf(\"--\")===0;a==null||typeof a==\"boolean\"||a===\"\"?u?l.setProperty(t,\"\"):t===\"float\"?l.cssFloat=\"\":l[t]=\"\":u?l.setProperty(t,a):typeof a!=\"number\"||a===0||$m.has(t)?t===\"float\"?l.cssFloat=a:l[t]=(\"\"+a).trim():l[t]=a+\"px\"}function Ts(l,t,a){if(t!=null&&typeof t!=\"object\")throw Error(b(62));if(l=l.style,a!=null){for(var u in a)!a.hasOwnProperty(u)||t!=null&&t.hasOwnProperty(u)||(u.indexOf(\"--\")===0?l.setProperty(u,\"\"):u===\"float\"?l.cssFloat=\"\":l[u]=\"\");for(var e in t)u=t[e],t.hasOwnProperty(e)&&a[e]!==u&&Go(l,e,u)}else for(var n in t)t.hasOwnProperty(n)&&Go(l,n,t[n])}function Pi(l){if(l.indexOf(\"-\")===-1)return!1;switch(l){case\"annotation-xml\":case\"color-profile\":case\"font-face\":case\"font-face-src\":case\"font-face-uri\":case\"font-face-format\":case\"font-face-name\":case\"missing-glyph\":return!1;default:return!0}}var Fm=new Map([[\"acceptCharset\",\"accept-charset\"],[\"htmlFor\",\"for\"],[\"httpEquiv\",\"http-equiv\"],[\"crossOrigin\",\"crossorigin\"],[\"accentHeight\",\"accent-height\"],[\"alignmentBaseline\",\"alignment-baseline\"],[\"arabicForm\",\"arabic-form\"],[\"baselineShift\",\"baseline-shift\"],[\"capHeight\",\"cap-height\"],[\"clipPath\",\"clip-path\"],[\"clipRule\",\"clip-rule\"],[\"colorInterpolation\",\"color-interpolation\"],[\"colorInterpolationFilters\",\"color-interpolation-filters\"],[\"colorProfile\",\"color-profile\"],[\"colorRendering\",\"color-rendering\"],[\"dominantBaseline\",\"dominant-baseline\"],[\"enableBackground\",\"enable-background\"],[\"fillOpacity\",\"fill-opacity\"],[\"fillRule\",\"fill-rule\"],[\"floodColor\",\"flood-color\"],[\"floodOpacity\",\"flood-opacity\"],[\"fontFamily\",\"font-family\"],[\"fontSize\",\"font-size\"],[\"fontSizeAdjust\",\"font-size-adjust\"],[\"fontStretch\",\"font-stretch\"],[\"fontStyle\",\"font-style\"],[\"fontVariant\",\"font-variant\"],[\"fontWeight\",\"font-weight\"],[\"glyphName\",\"glyph-name\"],[\"glyphOrientationHorizontal\",\"glyph-orientation-horizontal\"],[\"glyphOrientationVertical\",\"glyph-orientation-vertical\"],[\"horizAdvX\",\"horiz-adv-x\"],[\"horizOriginX\",\"horiz-origin-x\"],[\"imageRendering\",\"image-rendering\"],[\"letterSpacing\",\"letter-spacing\"],[\"lightingColor\",\"lighting-color\"],[\"markerEnd\",\"marker-end\"],[\"markerMid\",\"marker-mid\"],[\"markerStart\",\"marker-start\"],[\"overlinePosition\",\"overline-position\"],[\"overlineThickness\",\"overline-thickness\"],[\"paintOrder\",\"paint-order\"],[\"panose-1\",\"panose-1\"],[\"pointerEvents\",\"pointer-events\"],[\"renderingIntent\",\"rendering-intent\"],[\"shapeRendering\",\"shape-rendering\"],[\"stopColor\",\"stop-color\"],[\"stopOpacity\",\"stop-opacity\"],[\"strikethroughPosition\",\"strikethrough-position\"],[\"strikethroughThickness\",\"strikethrough-thickness\"],[\"strokeDasharray\",\"stroke-dasharray\"],[\"strokeDashoffset\",\"stroke-dashoffset\"],[\"strokeLinecap\",\"stroke-linecap\"],[\"strokeLinejoin\",\"stroke-linejoin\"],[\"strokeMiterlimit\",\"stroke-miterlimit\"],[\"strokeOpacity\",\"stroke-opacity\"],[\"strokeWidth\",\"stroke-width\"],[\"textAnchor\",\"text-anchor\"],[\"textDecoration\",\"text-decoration\"],[\"textRendering\",\"text-rendering\"],[\"transformOrigin\",\"transform-origin\"],[\"underlinePosition\",\"underline-position\"],[\"underlineThickness\",\"underline-thickness\"],[\"unicodeBidi\",\"unicode-bidi\"],[\"unicodeRange\",\"unicode-range\"],[\"unitsPerEm\",\"units-per-em\"],[\"vAlphabetic\",\"v-alphabetic\"],[\"vHanging\",\"v-hanging\"],[\"vIdeographic\",\"v-ideographic\"],[\"vMathematical\",\"v-mathematical\"],[\"vectorEffect\",\"vector-effect\"],[\"vertAdvY\",\"vert-adv-y\"],[\"vertOriginX\",\"vert-origin-x\"],[\"vertOriginY\",\"vert-origin-y\"],[\"wordSpacing\",\"word-spacing\"],[\"writingMode\",\"writing-mode\"],[\"xmlnsXlink\",\"xmlns:xlink\"],[\"xHeight\",\"x-height\"]]),Im=/^[\\u0000-\\u001F ]*j[\\r\\n\\t]*a[\\r\\n\\t]*v[\\r\\n\\t]*a[\\r\\n\\t]*s[\\r\\n\\t]*c[\\r\\n\\t]*r[\\r\\n\\t]*i[\\r\\n\\t]*p[\\r\\n\\t]*t[\\r\\n\\t]*:/i;function We(l){return Im.test(\"\"+l)?\"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')\":l}function zt(){}var si=null;function lf(l){return l=l.target||l.srcElement||window,l.correspondingUseElement&&(l=l.correspondingUseElement),l.nodeType===3?l.parentNode:l}var Za=null,Pa=null;function Xo(l){var t=ru(l);if(t&&(l=t.stateNode)){var a=l[Dl]||null;l:switch(l=t.stateNode,t.type){case\"input\":if(fi(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type===\"radio\"&&t!=null){for(a=l;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name=\"'+wl(\"\"+t)+'\"][type=\"radio\"]'),t=0;t<a.length;t++){var u=a[t];if(u!==l&&u.form===l.form){var e=u[Dl]||null;if(!e)throw Error(b(90));fi(u,e.value,e.defaultValue,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name)}}for(t=0;t<a.length;t++)u=a[t],u.form===l.form&&Ss(u)}break l;case\"textarea\":zs(l,a.value,a.defaultValue);break l;case\"select\":t=a.value,t!=null&&Ia(l,!!a.multiple,t,!1)}}}var Ac=!1;function As(l,t,a){if(Ac)return l(t,a);Ac=!0;try{var u=l(t);return u}finally{if(Ac=!1,(Za!==null||Pa!==null)&&(Fn(),Za&&(t=Za,l=Pa,Pa=Za=null,Xo(t),l)))for(t=0;t<l.length;t++)Xo(l[t])}}function Pu(l,t){var a=l.stateNode;if(a===null)return null;var u=a[Dl]||null;if(u===null)return null;a=u[t];l:switch(t){case\"onClick\":case\"onClickCapture\":case\"onDoubleClick\":case\"onDoubleClickCapture\":case\"onMouseDown\":case\"onMouseDownCapture\":case\"onMouseMove\":case\"onMouseMoveCapture\":case\"onMouseUp\":case\"onMouseUpCapture\":case\"onMouseEnter\":(u=!u.disabled)||(l=l.type,u=!(l===\"button\"||l===\"input\"||l===\"select\"||l===\"textarea\")),l=!u;break l;default:l=!1}if(l)return null;if(a&&typeof a!=\"function\")throw Error(b(231,t,typeof a));return a}var Mt=!(typeof window>\"u\"||typeof window.document>\"u\"||typeof window.document.createElement>\"u\"),di=!1;if(Mt)try{Ra={},Object.defineProperty(Ra,\"passive\",{get:function(){di=!0}}),window.addEventListener(\"test\",Ra,Ra),window.removeEventListener(\"test\",Ra,Ra)}catch{di=!1}var Ra,Zt=null,tf=null,$e=null;function Os(){if($e)return $e;var l,t=tf,a=t.length,u,e=\"value\"in Zt?Zt.value:Zt.textContent,n=e.length;for(l=0;l<a&&t[l]===e[l];l++);var c=a-l;for(u=1;u<=c&&t[a-u]===e[n-u];u++);return $e=e.slice(l,1<u?1-u:void 0)}function Fe(l){var t=l.keyCode;return\"charCode\"in l?(l=l.charCode,l===0&&t===13&&(l=13)):l=t,l===10&&(l=13),32<=l||l===13?l:0}function Be(){return!0}function Qo(){return!1}function Ul(l){function t(a,u,e,n,c){this._reactName=a,this._targetInst=e,this.type=u,this.nativeEvent=n,this.target=c,this.currentTarget=null;for(var i in l)l.hasOwnProperty(i)&&(a=l[i],this[i]=a?a(n):n[i]);return this.isDefaultPrevented=(n.defaultPrevented!=null?n.defaultPrevented:n.returnValue===!1)?Be:Qo,this.isPropagationStopped=Qo,this}return k(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!=\"unknown\"&&(a.returnValue=!1),this.isDefaultPrevented=Be)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!=\"unknown\"&&(a.cancelBubble=!0),this.isPropagationStopped=Be)},persist:function(){},isPersistent:Be}),t}var Ta={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(l){return l.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qn=Ul(Ta),ge=k({},Ta,{view:0,detail:0}),Pm=Ul(ge),Oc,Mc,Nu,jn=k({},ge,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:af,button:0,buttons:0,relatedTarget:function(l){return l.relatedTarget===void 0?l.fromElement===l.srcElement?l.toElement:l.fromElement:l.relatedTarget},movementX:function(l){return\"movementX\"in l?l.movementX:(l!==Nu&&(Nu&&l.type===\"mousemove\"?(Oc=l.screenX-Nu.screenX,Mc=l.screenY-Nu.screenY):Mc=Oc=0,Nu=l),Oc)},movementY:function(l){return\"movementY\"in l?l.movementY:Mc}}),jo=Ul(jn),ly=k({},jn,{dataTransfer:0}),ty=Ul(ly),ay=k({},ge,{relatedTarget:0}),_c=Ul(ay),uy=k({},Ta,{animationName:0,elapsedTime:0,pseudoElement:0}),ey=Ul(uy),ny=k({},Ta,{clipboardData:function(l){return\"clipboardData\"in l?l.clipboardData:window.clipboardData}}),cy=Ul(ny),iy=k({},Ta,{data:0}),Zo=Ul(iy),fy={Esc:\"Escape\",Spacebar:\" \",Left:\"ArrowLeft\",Up:\"ArrowUp\",Right:\"ArrowRight\",Down:\"ArrowDown\",Del:\"Delete\",Win:\"OS\",Menu:\"ContextMenu\",Apps:\"ContextMenu\",Scroll:\"ScrollLock\",MozPrintableKey:\"Unidentified\"},oy={8:\"Backspace\",9:\"Tab\",12:\"Clear\",13:\"Enter\",16:\"Shift\",17:\"Control\",18:\"Alt\",19:\"Pause\",20:\"CapsLock\",27:\"Escape\",32:\" \",33:\"PageUp\",34:\"PageDown\",35:\"End\",36:\"Home\",37:\"ArrowLeft\",38:\"ArrowUp\",39:\"ArrowRight\",40:\"ArrowDown\",45:\"Insert\",46:\"Delete\",112:\"F1\",113:\"F2\",114:\"F3\",115:\"F4\",116:\"F5\",117:\"F6\",118:\"F7\",119:\"F8\",120:\"F9\",121:\"F10\",122:\"F11\",123:\"F12\",144:\"NumLock\",145:\"ScrollLock\",224:\"Meta\"},sy={Alt:\"altKey\",Control:\"ctrlKey\",Meta:\"metaKey\",Shift:\"shiftKey\"};function dy(l){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(l):(l=sy[l])?!!t[l]:!1}function af(){return dy}var my=k({},ge,{key:function(l){if(l.key){var t=fy[l.key]||l.key;if(t!==\"Unidentified\")return t}return l.type===\"keypress\"?(l=Fe(l),l===13?\"Enter\":String.fromCharCode(l)):l.type===\"keydown\"||l.type===\"keyup\"?oy[l.keyCode]||\"Unidentified\":\"\"},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:af,charCode:function(l){return l.type===\"keypress\"?Fe(l):0},keyCode:function(l){return l.type===\"keydown\"||l.type===\"keyup\"?l.keyCode:0},which:function(l){return l.type===\"keypress\"?Fe(l):l.type===\"keydown\"||l.type===\"keyup\"?l.keyCode:0}}),yy=Ul(my),vy=k({},jn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Vo=Ul(vy),hy=k({},ge,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:af}),ry=Ul(hy),gy=k({},Ta,{propertyName:0,elapsedTime:0,pseudoElement:0}),by=Ul(gy),Sy=k({},jn,{deltaX:function(l){return\"deltaX\"in l?l.deltaX:\"wheelDeltaX\"in l?-l.wheelDeltaX:0},deltaY:function(l){return\"deltaY\"in l?l.deltaY:\"wheelDeltaY\"in l?-l.wheelDeltaY:\"wheelDelta\"in l?-l.wheelDelta:0},deltaZ:0,deltaMode:0}),py=Ul(Sy),zy=k({},Ta,{newState:0,oldState:0}),Ey=Ul(zy),Ty=[9,13,27,32],uf=Mt&&\"CompositionEvent\"in window,Xu=null;Mt&&\"documentMode\"in document&&(Xu=document.documentMode);var Ay=Mt&&\"TextEvent\"in window&&!Xu,Ms=Mt&&(!uf||Xu&&8<Xu&&11>=Xu),Lo=\" \",Ko=!1;function _s(l,t){switch(l){case\"keyup\":return Ty.indexOf(t.keyCode)!==-1;case\"keydown\":return t.keyCode!==229;case\"keypress\":case\"mousedown\":case\"focusout\":return!0;default:return!1}}function Ns(l){return l=l.detail,typeof l==\"object\"&&\"data\"in l?l.data:null}var Va=!1;function Oy(l,t){switch(l){case\"compositionend\":return Ns(t);case\"keypress\":return t.which!==32?null:(Ko=!0,Lo);case\"textInput\":return l=t.data,l===Lo&&Ko?null:l;default:return null}}function My(l,t){if(Va)return l===\"compositionend\"||!uf&&_s(l,t)?(l=Os(),$e=tf=Zt=null,Va=!1,l):null;switch(l){case\"paste\":return null;case\"keypress\":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case\"compositionend\":return Ms&&t.locale!==\"ko\"?null:t.data;default:return null}}var _y={color:!0,date:!0,datetime:!0,\"datetime-local\":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jo(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t===\"input\"?!!_y[l.type]:t===\"textarea\"}function Ds(l,t,a,u){Za?Pa?Pa.push(u):Pa=[u]:Za=u,t=Hn(t,\"onChange\"),0<t.length&&(a=new Qn(\"onChange\",\"change\",null,a,u),l.push({event:a,listeners:t}))}var Qu=null,le=null;function Ny(l){A1(l,0)}function Zn(l){var t=qu(l);if(Ss(t))return l}function wo(l,t){if(l===\"change\")return t}var Us=!1;Mt&&(Mt?(Ye=\"oninput\"in document,Ye||(Nc=document.createElement(\"div\"),Nc.setAttribute(\"oninput\",\"return;\"),Ye=typeof Nc.oninput==\"function\"),qe=Ye):qe=!1,Us=qe&&(!document.documentMode||9<document.documentMode));var qe,Ye,Nc;function ko(){Qu&&(Qu.detachEvent(\"onpropertychange\",xs),le=Qu=null)}function xs(l){if(l.propertyName===\"value\"&&Zn(le)){var t=[];Ds(t,le,l,lf(l)),As(Ny,t)}}function Dy(l,t,a){l===\"focusin\"?(ko(),Qu=t,le=a,Qu.attachEvent(\"onpropertychange\",xs)):l===\"focusout\"&&ko()}function Uy(l){if(l===\"selectionchange\"||l===\"keyup\"||l===\"keydown\")return Zn(le)}function xy(l,t){if(l===\"click\")return Zn(t)}function Hy(l,t){if(l===\"input\"||l===\"change\")return Zn(t)}function Cy(l,t){return l===t&&(l!==0||1/l===1/t)||l!==l&&t!==t}var Ql=typeof Object.is==\"function\"?Object.is:Cy;function te(l,t){if(Ql(l,t))return!0;if(typeof l!=\"object\"||l===null||typeof t!=\"object\"||t===null)return!1;var a=Object.keys(l),u=Object.keys(t);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var e=a[u];if(!ni.call(t,e)||!Ql(l[e],t[e]))return!1}return!0}function Wo(l){for(;l&&l.firstChild;)l=l.firstChild;return l}function $o(l,t){var a=Wo(l);l=0;for(var u;a;){if(a.nodeType===3){if(u=l+a.textContent.length,l<=t&&u>=t)return{node:a,offset:t-l};l=u}l:{for(;a;){if(a.nextSibling){a=a.nextSibling;break l}a=a.parentNode}a=void 0}a=Wo(a)}}function Hs(l,t){return l&&t?l===t?!0:l&&l.nodeType===3?!1:t&&t.nodeType===3?Hs(l,t.parentNode):\"contains\"in l?l.contains(t):l.compareDocumentPosition?!!(l.compareDocumentPosition(t)&16):!1:!1}function Cs(l){l=l!=null&&l.ownerDocument!=null&&l.ownerDocument.defaultView!=null?l.ownerDocument.defaultView:window;for(var t=vn(l.document);t instanceof l.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href==\"string\"}catch{a=!1}if(a)l=t.contentWindow;else break;t=vn(l.document)}return t}function ef(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t&&(t===\"input\"&&(l.type===\"text\"||l.type===\"search\"||l.type===\"tel\"||l.type===\"url\"||l.type===\"password\")||t===\"textarea\"||l.contentEditable===\"true\")}var Ry=Mt&&\"documentMode\"in document&&11>=document.documentMode,La=null,mi=null,ju=null,yi=!1;function Fo(l,t,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;yi||La==null||La!==vn(u)||(u=La,\"selectionStart\"in u&&ef(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),ju&&te(ju,u)||(ju=u,u=Hn(mi,\"onSelect\"),0<u.length&&(t=new Qn(\"onSelect\",\"select\",null,t,a),l.push({event:t,listeners:u}),t.target=La)))}function ia(l,t){var a={};return a[l.toLowerCase()]=t.toLowerCase(),a[\"Webkit\"+l]=\"webkit\"+t,a[\"Moz\"+l]=\"moz\"+t,a}var Ka={animationend:ia(\"Animation\",\"AnimationEnd\"),animationiteration:ia(\"Animation\",\"AnimationIteration\"),animationstart:ia(\"Animation\",\"AnimationStart\"),transitionrun:ia(\"Transition\",\"TransitionRun\"),transitionstart:ia(\"Transition\",\"TransitionStart\"),transitioncancel:ia(\"Transition\",\"TransitionCancel\"),transitionend:ia(\"Transition\",\"TransitionEnd\")},Dc={},Rs={};Mt&&(Rs=document.createElement(\"div\").style,\"AnimationEvent\"in window||(delete Ka.animationend.animation,delete Ka.animationiteration.animation,delete Ka.animationstart.animation),\"TransitionEvent\"in window||delete Ka.transitionend.transition);function Aa(l){if(Dc[l])return Dc[l];if(!Ka[l])return l;var t=Ka[l],a;for(a in t)if(t.hasOwnProperty(a)&&a in Rs)return Dc[l]=t[a];return l}var Bs=Aa(\"animationend\"),qs=Aa(\"animationiteration\"),Ys=Aa(\"animationstart\"),By=Aa(\"transitionrun\"),qy=Aa(\"transitionstart\"),Yy=Aa(\"transitioncancel\"),Gs=Aa(\"transitionend\"),Xs=new Map,vi=\"abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel\".split(\" \");vi.push(\"scrollEnd\");function ut(l,t){Xs.set(l,t),Ea(t,[l])}var hn=typeof reportError==\"function\"?reportError:function(l){if(typeof window==\"object\"&&typeof window.ErrorEvent==\"function\"){var t=new window.ErrorEvent(\"error\",{bubbles:!0,cancelable:!0,message:typeof l==\"object\"&&l!==null&&typeof l.message==\"string\"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process==\"object\"&&typeof process.emit==\"function\"){process.emit(\"uncaughtException\",l);return}console.error(l)},Vl=[],Ja=0,nf=0;function Vn(){for(var l=Ja,t=nf=Ja=0;t<l;){var a=Vl[t];Vl[t++]=null;var u=Vl[t];Vl[t++]=null;var e=Vl[t];Vl[t++]=null;var n=Vl[t];if(Vl[t++]=null,u!==null&&e!==null){var c=u.pending;c===null?e.next=e:(e.next=c.next,c.next=e),u.pending=e}n!==0&&Qs(a,e,n)}}function Ln(l,t,a,u){Vl[Ja++]=l,Vl[Ja++]=t,Vl[Ja++]=a,Vl[Ja++]=u,nf|=u,l.lanes|=u,l=l.alternate,l!==null&&(l.lanes|=u)}function cf(l,t,a,u){return Ln(l,t,a,u),rn(l)}function Oa(l,t){return Ln(l,null,null,t),rn(l)}function Qs(l,t,a){l.lanes|=a;var u=l.alternate;u!==null&&(u.lanes|=a);for(var e=!1,n=l.return;n!==null;)n.childLanes|=a,u=n.alternate,u!==null&&(u.childLanes|=a),n.tag===22&&(l=n.stateNode,l===null||l._visibility&1||(e=!0)),l=n,n=n.return;return l.tag===3?(n=l.stateNode,e&&t!==null&&(e=31-Gl(a),l=n.hiddenUpdates,u=l[e],u===null?l[e]=[t]:u.push(t),t.lane=a|536870912),n):null}function rn(l){if(50<$u)throw $u=0,Bi=null,Error(b(185));for(var t=l.return;t!==null;)l=t,t=l.return;return l.tag===3?l.stateNode:null}var wa={};function Gy(l,t,a,u){this.tag=l,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Rl(l,t,a,u){return new Gy(l,t,a,u)}function ff(l){return l=l.prototype,!(!l||!l.isReactComponent)}function Tt(l,t){var a=l.alternate;return a===null?(a=Rl(l.tag,t,l.key,l.mode),a.elementType=l.elementType,a.type=l.type,a.stateNode=l.stateNode,a.alternate=l,l.alternate=a):(a.pendingProps=t,a.type=l.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=l.flags&65011712,a.childLanes=l.childLanes,a.lanes=l.lanes,a.child=l.child,a.memoizedProps=l.memoizedProps,a.memoizedState=l.memoizedState,a.updateQueue=l.updateQueue,t=l.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=l.sibling,a.index=l.index,a.ref=l.ref,a.refCleanup=l.refCleanup,a}function js(l,t){l.flags&=65011714;var a=l.alternate;return a===null?(l.childLanes=0,l.lanes=t,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=a.childLanes,l.lanes=a.lanes,l.child=a.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=a.memoizedProps,l.memoizedState=a.memoizedState,l.updateQueue=a.updateQueue,l.type=a.type,t=a.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),l}function Ie(l,t,a,u,e,n){var c=0;if(u=l,typeof l==\"function\")ff(l)&&(c=1);else if(typeof l==\"string\")c=jv(l,a,ot.current)?26:l===\"html\"||l===\"head\"||l===\"body\"?27:5;else l:switch(l){case ti:return l=Rl(31,a,t,e),l.elementType=ti,l.lanes=n,l;case Xa:return ya(a.children,e,n,t);case cs:c=8,e|=24;break;case Ic:return l=Rl(12,a,t,e|2),l.elementType=Ic,l.lanes=n,l;case Pc:return l=Rl(13,a,t,e),l.elementType=Pc,l.lanes=n,l;case li:return l=Rl(19,a,t,e),l.elementType=li,l.lanes=n,l;default:if(typeof l==\"object\"&&l!==null)switch(l.$$typeof){case pt:c=10;break l;case is:c=9;break l;case wi:c=11;break l;case ki:c=14;break l;case Bt:c=16,u=null;break l}c=29,a=Error(b(130,l===null?\"null\":typeof l,\"\")),u=null}return t=Rl(c,a,t,e),t.elementType=l,t.type=u,t.lanes=n,t}function ya(l,t,a,u){return l=Rl(7,l,u,t),l.lanes=a,l}function Uc(l,t,a){return l=Rl(6,l,null,t),l.lanes=a,l}function Zs(l){var t=Rl(18,null,null,0);return t.stateNode=l,t}function xc(l,t,a){return t=Rl(4,l.children!==null?l.children:[],l.key,t),t.lanes=a,t.stateNode={containerInfo:l.containerInfo,pendingChildren:null,implementation:l.implementation},t}var Io=new WeakMap;function kl(l,t){if(typeof l==\"object\"&&l!==null){var a=Io.get(l);return a!==void 0?a:(t={value:l,source:t,stack:Co(t)},Io.set(l,t),t)}return{value:l,source:t,stack:Co(t)}}var ka=[],Wa=0,gn=null,ae=0,Kl=[],Jl=0,ta=null,ct=1,it=\"\";function bt(l,t){ka[Wa++]=ae,ka[Wa++]=gn,gn=l,ae=t}function Vs(l,t,a){Kl[Jl++]=ct,Kl[Jl++]=it,Kl[Jl++]=ta,ta=l;var u=ct;l=it;var e=32-Gl(u)-1;u&=~(1<<e),a+=1;var n=32-Gl(t)+e;if(30<n){var c=e-e%5;n=(u&(1<<c)-1).toString(32),u>>=c,e-=c,ct=1<<32-Gl(t)+e|a<<e|u,it=n+l}else ct=1<<n|a<<e|u,it=l}function of(l){l.return!==null&&(bt(l,1),Vs(l,1,0))}function sf(l){for(;l===gn;)gn=ka[--Wa],ka[Wa]=null,ae=ka[--Wa],ka[Wa]=null;for(;l===ta;)ta=Kl[--Jl],Kl[Jl]=null,it=Kl[--Jl],Kl[Jl]=null,ct=Kl[--Jl],Kl[Jl]=null}function Ls(l,t){Kl[Jl++]=ct,Kl[Jl++]=it,Kl[Jl++]=ta,ct=t.id,it=t.overflow,ta=l}var hl=null,w=null,B=!1,wt=null,Wl=!1,hi=Error(b(519));function aa(l){var t=Error(b(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?\"text\":\"HTML\",\"\"));throw ue(kl(t,l)),hi}function Po(l){var t=l.stateNode,a=l.type,u=l.memoizedProps;switch(t[vl]=l,t[Dl]=u,a){case\"dialog\":H(\"cancel\",t),H(\"close\",t);break;case\"iframe\":case\"object\":case\"embed\":H(\"load\",t);break;case\"video\":case\"audio\":for(a=0;a<ie.length;a++)H(ie[a],t);break;case\"source\":H(\"error\",t);break;case\"img\":case\"image\":case\"link\":H(\"error\",t),H(\"load\",t);break;case\"details\":H(\"toggle\",t);break;case\"input\":H(\"invalid\",t),ps(t,u.value,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name,!0);break;case\"select\":H(\"invalid\",t);break;case\"textarea\":H(\"invalid\",t),Es(t,u.value,u.defaultValue,u.children)}a=u.children,typeof a!=\"string\"&&typeof a!=\"number\"&&typeof a!=\"bigint\"||t.textContent===\"\"+a||u.suppressHydrationWarning===!0||M1(t.textContent,a)?(u.popover!=null&&(H(\"beforetoggle\",t),H(\"toggle\",t)),u.onScroll!=null&&H(\"scroll\",t),u.onScrollEnd!=null&&H(\"scrollend\",t),u.onClick!=null&&(t.onclick=zt),t=!0):t=!1,t||aa(l,!0)}function l0(l){for(hl=l.return;hl;)switch(hl.tag){case 5:case 31:case 13:Wl=!1;return;case 27:case 3:Wl=!0;return;default:hl=hl.return}}function Ba(l){if(l!==hl)return!1;if(!B)return l0(l),B=!0,!1;var t=l.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=l.type,a=!(a!==\"form\"&&a!==\"button\")||Qi(l.type,l.memoizedProps)),a=!a),a&&w&&aa(l),l0(l),t===13){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(b(317));w=Z0(l)}else if(t===31){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(b(317));w=Z0(l)}else t===27?(t=w,ca(l.type)?(l=Li,Li=null,w=l):w=t):w=hl?Fl(l.stateNode.nextSibling):null;return!0}function ga(){w=hl=null,B=!1}function Hc(){var l=wt;return l!==null&&(_l===null?_l=l:_l.push.apply(_l,l),wt=null),l}function ue(l){wt===null?wt=[l]:wt.push(l)}var ri=st(null),Ma=null,Et=null;function Yt(l,t,a){L(ri,t._currentValue),t._currentValue=a}function At(l){l._currentValue=ri.current,dl(ri)}function gi(l,t,a){for(;l!==null;){var u=l.alternate;if((l.childLanes&t)!==t?(l.childLanes|=t,u!==null&&(u.childLanes|=t)):u!==null&&(u.childLanes&t)!==t&&(u.childLanes|=t),l===a)break;l=l.return}}function bi(l,t,a,u){var e=l.child;for(e!==null&&(e.return=l);e!==null;){var n=e.dependencies;if(n!==null){var c=e.child;n=n.firstContext;l:for(;n!==null;){var i=n;n=e;for(var f=0;f<t.length;f++)if(i.context===t[f]){n.lanes|=a,i=n.alternate,i!==null&&(i.lanes|=a),gi(n.return,a,l),u||(c=null);break l}n=i.next}}else if(e.tag===18){if(c=e.return,c===null)throw Error(b(341));c.lanes|=a,n=c.alternate,n!==null&&(n.lanes|=a),gi(c,a,l),c=null}else c=e.child;if(c!==null)c.return=e;else for(c=e;c!==null;){if(c===l){c=null;break}if(e=c.sibling,e!==null){e.return=c.return,c=e;break}c=c.return}e=c}}function gu(l,t,a,u){l=null;for(var e=t,n=!1;e!==null;){if(!n){if((e.flags&524288)!==0)n=!0;else if((e.flags&262144)!==0)break}if(e.tag===10){var c=e.alternate;if(c===null)throw Error(b(387));if(c=c.memoizedProps,c!==null){var i=e.type;Ql(e.pendingProps.value,c.value)||(l!==null?l.push(i):l=[i])}}else if(e===sn.current){if(c=e.alternate,c===null)throw Error(b(387));c.memoizedState.memoizedState!==e.memoizedState.memoizedState&&(l!==null?l.push(oe):l=[oe])}e=e.return}l!==null&&bi(t,l,a,u),t.flags|=262144}function bn(l){for(l=l.firstContext;l!==null;){if(!Ql(l.context._currentValue,l.memoizedValue))return!0;l=l.next}return!1}function ba(l){Ma=l,Et=null,l=l.dependencies,l!==null&&(l.firstContext=null)}function rl(l){return Ks(Ma,l)}function Ge(l,t){return Ma===null&&ba(l),Ks(l,t)}function Ks(l,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Et===null){if(l===null)throw Error(b(308));Et=t,l.dependencies={lanes:0,firstContext:t},l.flags|=524288}else Et=Et.next=t;return a}var Xy=typeof AbortController<\"u\"?AbortController:function(){var l=[],t=this.signal={aborted:!1,addEventListener:function(a,u){l.push(u)}};this.abort=function(){t.aborted=!0,l.forEach(function(a){return a()})}},Qy=fl.unstable_scheduleCallback,jy=fl.unstable_NormalPriority,nl={$$typeof:pt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function df(){return{controller:new Xy,data:new Map,refCount:0}}function be(l){l.refCount--,l.refCount===0&&Qy(jy,function(){l.controller.abort()})}var Zu=null,Si=0,iu=0,lu=null;function Zy(l,t){if(Zu===null){var a=Zu=[];Si=0,iu=qf(),lu={status:\"pending\",value:void 0,then:function(u){a.push(u)}}}return Si++,t.then(t0,t0),t}function t0(){if(--Si===0&&Zu!==null){lu!==null&&(lu.status=\"fulfilled\");var l=Zu;Zu=null,iu=0,lu=null;for(var t=0;t<l.length;t++)(0,l[t])()}}function Vy(l,t){var a=[],u={status:\"pending\",value:null,reason:null,then:function(e){a.push(e)}};return l.then(function(){u.status=\"fulfilled\",u.value=t;for(var e=0;e<a.length;e++)(0,a[e])(t)},function(e){for(u.status=\"rejected\",u.reason=e,e=0;e<a.length;e++)(0,a[e])(void 0)}),u}var a0=_.S;_.S=function(l,t){n1=ql(),typeof t==\"object\"&&t!==null&&typeof t.then==\"function\"&&Zy(l,t),a0!==null&&a0(l,t)};var va=st(null);function mf(){var l=va.current;return l!==null?l:V.pooledCache}function Pe(l,t){t===null?L(va,va.current):L(va,t.pool)}function Js(){var l=mf();return l===null?null:{parent:nl._currentValue,pool:l}}var bu=Error(b(460)),yf=Error(b(474)),Kn=Error(b(542)),Sn={then:function(){}};function u0(l){return l=l.status,l===\"fulfilled\"||l===\"rejected\"}function ws(l,t,a){switch(a=l[a],a===void 0?l.push(t):a!==t&&(t.then(zt,zt),t=a),t.status){case\"fulfilled\":return t.value;case\"rejected\":throw l=t.reason,n0(l),l;default:if(typeof t.status==\"string\")t.then(zt,zt);else{if(l=V,l!==null&&100<l.shellSuspendCounter)throw Error(b(482));l=t,l.status=\"pending\",l.then(function(u){if(t.status===\"pending\"){var e=t;e.status=\"fulfilled\",e.value=u}},function(u){if(t.status===\"pending\"){var e=t;e.status=\"rejected\",e.reason=u}})}switch(t.status){case\"fulfilled\":return t.value;case\"rejected\":throw l=t.reason,n0(l),l}throw ha=t,bu}}function sa(l){try{var t=l._init;return t(l._payload)}catch(a){throw a!==null&&typeof a==\"object\"&&typeof a.then==\"function\"?(ha=a,bu):a}}var ha=null;function e0(){if(ha===null)throw Error(b(459));var l=ha;return ha=null,l}function n0(l){if(l===bu||l===Kn)throw Error(b(483))}var tu=null,ee=0;function Xe(l){var t=ee;return ee+=1,tu===null&&(tu=[]),ws(tu,l,t)}function Du(l,t){t=t.props.ref,l.ref=t!==void 0?t:null}function Qe(l,t){throw t.$$typeof===Dm?Error(b(525)):(l=Object.prototype.toString.call(t),Error(b(31,l===\"[object Object]\"?\"object with keys {\"+Object.keys(t).join(\", \")+\"}\":l)))}function ks(l){function t(d,s){if(l){var y=d.deletions;y===null?(d.deletions=[s],d.flags|=16):y.push(s)}}function a(d,s){if(!l)return null;for(;s!==null;)t(d,s),s=s.sibling;return null}function u(d){for(var s=new Map;d!==null;)d.key!==null?s.set(d.key,d):s.set(d.index,d),d=d.sibling;return s}function e(d,s){return d=Tt(d,s),d.index=0,d.sibling=null,d}function n(d,s,y){return d.index=y,l?(y=d.alternate,y!==null?(y=y.index,y<s?(d.flags|=67108866,s):y):(d.flags|=67108866,s)):(d.flags|=1048576,s)}function c(d){return l&&d.alternate===null&&(d.flags|=67108866),d}function i(d,s,y,g){return s===null||s.tag!==6?(s=Uc(y,d.mode,g),s.return=d,s):(s=e(s,y),s.return=d,s)}function f(d,s,y,g){var A=y.type;return A===Xa?v(d,s,y.props.children,g,y.key):s!==null&&(s.elementType===A||typeof A==\"object\"&&A!==null&&A.$$typeof===Bt&&sa(A)===s.type)?(s=e(s,y.props),Du(s,y),s.return=d,s):(s=Ie(y.type,y.key,y.props,null,d.mode,g),Du(s,y),s.return=d,s)}function o(d,s,y,g){return s===null||s.tag!==4||s.stateNode.containerInfo!==y.containerInfo||s.stateNode.implementation!==y.implementation?(s=xc(y,d.mode,g),s.return=d,s):(s=e(s,y.children||[]),s.return=d,s)}function v(d,s,y,g,A){return s===null||s.tag!==7?(s=ya(y,d.mode,g,A),s.return=d,s):(s=e(s,y),s.return=d,s)}function r(d,s,y){if(typeof s==\"string\"&&s!==\"\"||typeof s==\"number\"||typeof s==\"bigint\")return s=Uc(\"\"+s,d.mode,y),s.return=d,s;if(typeof s==\"object\"&&s!==null){switch(s.$$typeof){case Ue:return y=Ie(s.type,s.key,s.props,null,d.mode,y),Du(y,s),y.return=d,y;case Ru:return s=xc(s,d.mode,y),s.return=d,s;case Bt:return s=sa(s),r(d,s,y)}if(Bu(s)||_u(s))return s=ya(s,d.mode,y,null),s.return=d,s;if(typeof s.then==\"function\")return r(d,Xe(s),y);if(s.$$typeof===pt)return r(d,Ge(d,s),y);Qe(d,s)}return null}function m(d,s,y,g){var A=s!==null?s.key:null;if(typeof y==\"string\"&&y!==\"\"||typeof y==\"number\"||typeof y==\"bigint\")return A!==null?null:i(d,s,\"\"+y,g);if(typeof y==\"object\"&&y!==null){switch(y.$$typeof){case Ue:return y.key===A?f(d,s,y,g):null;case Ru:return y.key===A?o(d,s,y,g):null;case Bt:return y=sa(y),m(d,s,y,g)}if(Bu(y)||_u(y))return A!==null?null:v(d,s,y,g,null);if(typeof y.then==\"function\")return m(d,s,Xe(y),g);if(y.$$typeof===pt)return m(d,s,Ge(d,y),g);Qe(d,y)}return null}function h(d,s,y,g,A){if(typeof g==\"string\"&&g!==\"\"||typeof g==\"number\"||typeof g==\"bigint\")return d=d.get(y)||null,i(s,d,\"\"+g,A);if(typeof g==\"object\"&&g!==null){switch(g.$$typeof){case Ue:return d=d.get(g.key===null?y:g.key)||null,f(s,d,g,A);case Ru:return d=d.get(g.key===null?y:g.key)||null,o(s,d,g,A);case Bt:return g=sa(g),h(d,s,y,g,A)}if(Bu(g)||_u(g))return d=d.get(y)||null,v(s,d,g,A,null);if(typeof g.then==\"function\")return h(d,s,y,Xe(g),A);if(g.$$typeof===pt)return h(d,s,y,Ge(s,g),A);Qe(s,g)}return null}function z(d,s,y,g){for(var A=null,x=null,E=s,p=s=0,T=null;E!==null&&p<y.length;p++){E.index>p?(T=E,E=null):T=E.sibling;var M=m(d,E,y[p],g);if(M===null){E===null&&(E=T);break}l&&E&&M.alternate===null&&t(d,E),s=n(M,s,p),x===null?A=M:x.sibling=M,x=M,E=T}if(p===y.length)return a(d,E),B&&bt(d,p),A;if(E===null){for(;p<y.length;p++)E=r(d,y[p],g),E!==null&&(s=n(E,s,p),x===null?A=E:x.sibling=E,x=E);return B&&bt(d,p),A}for(E=u(E);p<y.length;p++)T=h(E,d,p,y[p],g),T!==null&&(l&&T.alternate!==null&&E.delete(T.key===null?p:T.key),s=n(T,s,p),x===null?A=T:x.sibling=T,x=T);return l&&E.forEach(function(bl){return t(d,bl)}),B&&bt(d,p),A}function O(d,s,y,g){if(y==null)throw Error(b(151));for(var A=null,x=null,E=s,p=s=0,T=null,M=y.next();E!==null&&!M.done;p++,M=y.next()){E.index>p?(T=E,E=null):T=E.sibling;var bl=m(d,E,M.value,g);if(bl===null){E===null&&(E=T);break}l&&E&&bl.alternate===null&&t(d,E),s=n(bl,s,p),x===null?A=bl:x.sibling=bl,x=bl,E=T}if(M.done)return a(d,E),B&&bt(d,p),A;if(E===null){for(;!M.done;p++,M=y.next())M=r(d,M.value,g),M!==null&&(s=n(M,s,p),x===null?A=M:x.sibling=M,x=M);return B&&bt(d,p),A}for(E=u(E);!M.done;p++,M=y.next())M=h(E,d,p,M.value,g),M!==null&&(l&&M.alternate!==null&&E.delete(M.key===null?p:M.key),s=n(M,s,p),x===null?A=M:x.sibling=M,x=M);return l&&E.forEach(function(xl){return t(d,xl)}),B&&bt(d,p),A}function q(d,s,y,g){if(typeof y==\"object\"&&y!==null&&y.type===Xa&&y.key===null&&(y=y.props.children),typeof y==\"object\"&&y!==null){switch(y.$$typeof){case Ue:l:{for(var A=y.key;s!==null;){if(s.key===A){if(A=y.type,A===Xa){if(s.tag===7){a(d,s.sibling),g=e(s,y.props.children),g.return=d,d=g;break l}}else if(s.elementType===A||typeof A==\"object\"&&A!==null&&A.$$typeof===Bt&&sa(A)===s.type){a(d,s.sibling),g=e(s,y.props),Du(g,y),g.return=d,d=g;break l}a(d,s);break}else t(d,s);s=s.sibling}y.type===Xa?(g=ya(y.props.children,d.mode,g,y.key),g.return=d,d=g):(g=Ie(y.type,y.key,y.props,null,d.mode,g),Du(g,y),g.return=d,d=g)}return c(d);case Ru:l:{for(A=y.key;s!==null;){if(s.key===A)if(s.tag===4&&s.stateNode.containerInfo===y.containerInfo&&s.stateNode.implementation===y.implementation){a(d,s.sibling),g=e(s,y.children||[]),g.return=d,d=g;break l}else{a(d,s);break}else t(d,s);s=s.sibling}g=xc(y,d.mode,g),g.return=d,d=g}return c(d);case Bt:return y=sa(y),q(d,s,y,g)}if(Bu(y))return z(d,s,y,g);if(_u(y)){if(A=_u(y),typeof A!=\"function\")throw Error(b(150));return y=A.call(y),O(d,s,y,g)}if(typeof y.then==\"function\")return q(d,s,Xe(y),g);if(y.$$typeof===pt)return q(d,s,Ge(d,y),g);Qe(d,y)}return typeof y==\"string\"&&y!==\"\"||typeof y==\"number\"||typeof y==\"bigint\"?(y=\"\"+y,s!==null&&s.tag===6?(a(d,s.sibling),g=e(s,y),g.return=d,d=g):(a(d,s),g=Uc(y,d.mode,g),g.return=d,d=g),c(d)):a(d,s)}return function(d,s,y,g){try{ee=0;var A=q(d,s,y,g);return tu=null,A}catch(E){if(E===bu||E===Kn)throw E;var x=Rl(29,E,null,d.mode);return x.lanes=g,x.return=d,x}}}var Sa=ks(!0),Ws=ks(!1),qt=!1;function vf(l){l.updateQueue={baseState:l.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pi(l,t){l=l.updateQueue,t.updateQueue===l&&(t.updateQueue={baseState:l.baseState,firstBaseUpdate:l.firstBaseUpdate,lastBaseUpdate:l.lastBaseUpdate,shared:l.shared,callbacks:null})}function kt(l){return{lane:l,tag:0,payload:null,callback:null,next:null}}function Wt(l,t,a){var u=l.updateQueue;if(u===null)return null;if(u=u.shared,(Y&2)!==0){var e=u.pending;return e===null?t.next=t:(t.next=e.next,e.next=t),u.pending=t,t=rn(l),Qs(l,null,a),t}return Ln(l,u,t,a),rn(l)}function Vu(l,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var u=t.lanes;u&=l.pendingLanes,a|=u,t.lanes=a,ys(l,a)}}function Cc(l,t){var a=l.updateQueue,u=l.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var e=null,n=null;if(a=a.firstBaseUpdate,a!==null){do{var c={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};n===null?e=n=c:n=n.next=c,a=a.next}while(a!==null);n===null?e=n=t:n=n.next=t}else e=n=t;a={baseState:u.baseState,firstBaseUpdate:e,lastBaseUpdate:n,shared:u.shared,callbacks:u.callbacks},l.updateQueue=a;return}l=a.lastBaseUpdate,l===null?a.firstBaseUpdate=t:l.next=t,a.lastBaseUpdate=t}var zi=!1;function Lu(){if(zi){var l=lu;if(l!==null)throw l}}function Ku(l,t,a,u){zi=!1;var e=l.updateQueue;qt=!1;var n=e.firstBaseUpdate,c=e.lastBaseUpdate,i=e.shared.pending;if(i!==null){e.shared.pending=null;var f=i,o=f.next;f.next=null,c===null?n=o:c.next=o,c=f;var v=l.alternate;v!==null&&(v=v.updateQueue,i=v.lastBaseUpdate,i!==c&&(i===null?v.firstBaseUpdate=o:i.next=o,v.lastBaseUpdate=f))}if(n!==null){var r=e.baseState;c=0,v=o=f=null,i=n;do{var m=i.lane&-536870913,h=m!==i.lane;if(h?(R&m)===m:(u&m)===m){m!==0&&m===iu&&(zi=!0),v!==null&&(v=v.next={lane:0,tag:i.tag,payload:i.payload,callback:null,next:null});l:{var z=l,O=i;m=t;var q=a;switch(O.tag){case 1:if(z=O.payload,typeof z==\"function\"){r=z.call(q,r,m);break l}r=z;break l;case 3:z.flags=z.flags&-65537|128;case 0:if(z=O.payload,m=typeof z==\"function\"?z.call(q,r,m):z,m==null)break l;r=k({},r,m);break l;case 2:qt=!0}}m=i.callback,m!==null&&(l.flags|=64,h&&(l.flags|=8192),h=e.callbacks,h===null?e.callbacks=[m]:h.push(m))}else h={lane:m,tag:i.tag,payload:i.payload,callback:i.callback,next:null},v===null?(o=v=h,f=r):v=v.next=h,c|=m;if(i=i.next,i===null){if(i=e.shared.pending,i===null)break;h=i,i=h.next,h.next=null,e.lastBaseUpdate=h,e.shared.pending=null}}while(!0);v===null&&(f=r),e.baseState=f,e.firstBaseUpdate=o,e.lastBaseUpdate=v,n===null&&(e.shared.lanes=0),ea|=c,l.lanes=c,l.memoizedState=r}}function $s(l,t){if(typeof l!=\"function\")throw Error(b(191,l));l.call(t)}function Fs(l,t){var a=l.callbacks;if(a!==null)for(l.callbacks=null,l=0;l<a.length;l++)$s(a[l],t)}var fu=st(null),pn=st(0);function c0(l,t){l=Ut,L(pn,l),L(fu,t),Ut=l|t.baseLanes}function Ei(){L(pn,Ut),L(fu,fu.current)}function hf(){Ut=pn.current,dl(fu),dl(pn)}var jl=st(null),$l=null;function Gt(l){var t=l.alternate;L(ll,ll.current&1),L(jl,l),$l===null&&(t===null||fu.current!==null||t.memoizedState!==null)&&($l=l)}function Ti(l){L(ll,ll.current),L(jl,l),$l===null&&($l=l)}function Is(l){l.tag===22?(L(ll,ll.current),L(jl,l),$l===null&&($l=l)):Xt(l)}function Xt(){L(ll,ll.current),L(jl,jl.current)}function Cl(l){dl(jl),$l===l&&($l=null),dl(ll)}var ll=st(0);function zn(l){for(var t=l;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Zi(a)||Vi(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===\"forwards\"||t.memoizedProps.revealOrder===\"backwards\"||t.memoizedProps.revealOrder===\"unstable_legacy-backwards\"||t.memoizedProps.revealOrder===\"together\")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var _t=0,D=null,Z=null,ul=null,En=!1,au=!1,pa=!1,Tn=0,ne=0,uu=null,Ly=0;function F(){throw Error(b(321))}function rf(l,t){if(t===null)return!1;for(var a=0;a<t.length&&a<l.length;a++)if(!Ql(l[a],t[a]))return!1;return!0}function gf(l,t,a,u,e,n){return _t=n,D=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,_.H=l===null||l.memoizedState===null?Dd:Nf,pa=!1,n=a(u,e),pa=!1,au&&(n=ld(t,a,u,e)),Ps(l),n}function Ps(l){_.H=ce;var t=Z!==null&&Z.next!==null;if(_t=0,ul=Z=D=null,En=!1,ne=0,uu=null,t)throw Error(b(300));l===null||cl||(l=l.dependencies,l!==null&&bn(l)&&(cl=!0))}function ld(l,t,a,u){D=l;var e=0;do{if(au&&(uu=null),ne=0,au=!1,25<=e)throw Error(b(301));if(e+=1,ul=Z=null,l.updateQueue!=null){var n=l.updateQueue;n.lastEffect=null,n.events=null,n.stores=null,n.memoCache!=null&&(n.memoCache.index=0)}_.H=Ud,n=t(a,u)}while(au);return n}function Ky(){var l=_.H,t=l.useState()[0];return t=typeof t.then==\"function\"?Se(t):t,l=l.useState()[0],(Z!==null?Z.memoizedState:null)!==l&&(D.flags|=1024),t}function bf(){var l=Tn!==0;return Tn=0,l}function Sf(l,t,a){t.updateQueue=l.updateQueue,t.flags&=-2053,l.lanes&=~a}function pf(l){if(En){for(l=l.memoizedState;l!==null;){var t=l.queue;t!==null&&(t.pending=null),l=l.next}En=!1}_t=0,ul=Z=D=null,au=!1,ne=Tn=0,uu=null}function El(){var l={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ul===null?D.memoizedState=ul=l:ul=ul.next=l,ul}function tl(){if(Z===null){var l=D.alternate;l=l!==null?l.memoizedState:null}else l=Z.next;var t=ul===null?D.memoizedState:ul.next;if(t!==null)ul=t,Z=l;else{if(l===null)throw D.alternate===null?Error(b(467)):Error(b(310));Z=l,l={memoizedState:Z.memoizedState,baseState:Z.baseState,baseQueue:Z.baseQueue,queue:Z.queue,next:null},ul===null?D.memoizedState=ul=l:ul=ul.next=l}return ul}function Jn(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Se(l){var t=ne;return ne+=1,uu===null&&(uu=[]),l=ws(uu,l,t),t=D,(ul===null?t.memoizedState:ul.next)===null&&(t=t.alternate,_.H=t===null||t.memoizedState===null?Dd:Nf),l}function wn(l){if(l!==null&&typeof l==\"object\"){if(typeof l.then==\"function\")return Se(l);if(l.$$typeof===pt)return rl(l)}throw Error(b(438,String(l)))}function zf(l){var t=null,a=D.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var u=D.alternate;u!==null&&(u=u.updateQueue,u!==null&&(u=u.memoCache,u!=null&&(t={data:u.data.map(function(e){return e.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=Jn(),D.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(l),u=0;u<l;u++)a[u]=Um;return t.index++,a}function Nt(l,t){return typeof t==\"function\"?t(l):t}function ln(l){var t=tl();return Ef(t,Z,l)}function Ef(l,t,a){var u=l.queue;if(u===null)throw Error(b(311));u.lastRenderedReducer=a;var e=l.baseQueue,n=u.pending;if(n!==null){if(e!==null){var c=e.next;e.next=n.next,n.next=c}t.baseQueue=e=n,u.pending=null}if(n=l.baseState,e===null)l.memoizedState=n;else{t=e.next;var i=c=null,f=null,o=t,v=!1;do{var r=o.lane&-536870913;if(r!==o.lane?(R&r)===r:(_t&r)===r){var m=o.revertLane;if(m===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null}),r===iu&&(v=!0);else if((_t&m)===m){o=o.next,m===iu&&(v=!0);continue}else r={lane:0,revertLane:o.revertLane,gesture:null,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},f===null?(i=f=r,c=n):f=f.next=r,D.lanes|=m,ea|=m;r=o.action,pa&&a(n,r),n=o.hasEagerState?o.eagerState:a(n,r)}else m={lane:r,revertLane:o.revertLane,gesture:o.gesture,action:o.action,hasEagerState:o.hasEagerState,eagerState:o.eagerState,next:null},f===null?(i=f=m,c=n):f=f.next=m,D.lanes|=r,ea|=r;o=o.next}while(o!==null&&o!==t);if(f===null?c=n:f.next=i,!Ql(n,l.memoizedState)&&(cl=!0,v&&(a=lu,a!==null)))throw a;l.memoizedState=n,l.baseState=c,l.baseQueue=f,u.lastRenderedState=n}return e===null&&(u.lanes=0),[l.memoizedState,u.dispatch]}function Rc(l){var t=tl(),a=t.queue;if(a===null)throw Error(b(311));a.lastRenderedReducer=l;var u=a.dispatch,e=a.pending,n=t.memoizedState;if(e!==null){a.pending=null;var c=e=e.next;do n=l(n,c.action),c=c.next;while(c!==e);Ql(n,t.memoizedState)||(cl=!0),t.memoizedState=n,t.baseQueue===null&&(t.baseState=n),a.lastRenderedState=n}return[n,u]}function td(l,t,a){var u=D,e=tl(),n=B;if(n){if(a===void 0)throw Error(b(407));a=a()}else a=t();var c=!Ql((Z||e).memoizedState,a);if(c&&(e.memoizedState=a,cl=!0),e=e.queue,Tf(ed.bind(null,u,e,l),[l]),e.getSnapshot!==t||c||ul!==null&&ul.memoizedState.tag&1){if(u.flags|=2048,ou(9,{destroy:void 0},ud.bind(null,u,e,a,t),null),V===null)throw Error(b(349));n||(_t&127)!==0||ad(u,t,a)}return a}function ad(l,t,a){l.flags|=16384,l={getSnapshot:t,value:a},t=D.updateQueue,t===null?(t=Jn(),D.updateQueue=t,t.stores=[l]):(a=t.stores,a===null?t.stores=[l]:a.push(l))}function ud(l,t,a,u){t.value=a,t.getSnapshot=u,nd(t)&&cd(l)}function ed(l,t,a){return a(function(){nd(t)&&cd(l)})}function nd(l){var t=l.getSnapshot;l=l.value;try{var a=t();return!Ql(l,a)}catch{return!0}}function cd(l){var t=Oa(l,2);t!==null&&Nl(t,l,2)}function Ai(l){var t=El();if(typeof l==\"function\"){var a=l;if(l=a(),pa){jt(!0);try{a()}finally{jt(!1)}}}return t.memoizedState=t.baseState=l,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nt,lastRenderedState:l},t}function id(l,t,a,u){return l.baseState=a,Ef(l,Z,typeof u==\"function\"?u:Nt)}function Jy(l,t,a,u,e){if(Wn(l))throw Error(b(485));if(l=t.action,l!==null){var n={payload:e,action:l,next:null,isTransition:!0,status:\"pending\",value:null,reason:null,listeners:[],then:function(c){n.listeners.push(c)}};_.T!==null?a(!0):n.isTransition=!1,u(n),a=t.pending,a===null?(n.next=t.pending=n,fd(t,n)):(n.next=a.next,t.pending=a.next=n)}}function fd(l,t){var a=t.action,u=t.payload,e=l.state;if(t.isTransition){var n=_.T,c={};_.T=c;try{var i=a(e,u),f=_.S;f!==null&&f(c,i),i0(l,t,i)}catch(o){Oi(l,t,o)}finally{n!==null&&c.types!==null&&(n.types=c.types),_.T=n}}else try{n=a(e,u),i0(l,t,n)}catch(o){Oi(l,t,o)}}function i0(l,t,a){a!==null&&typeof a==\"object\"&&typeof a.then==\"function\"?a.then(function(u){f0(l,t,u)},function(u){return Oi(l,t,u)}):f0(l,t,a)}function f0(l,t,a){t.status=\"fulfilled\",t.value=a,od(t),l.state=a,t=l.pending,t!==null&&(a=t.next,a===t?l.pending=null:(a=a.next,t.next=a,fd(l,a)))}function Oi(l,t,a){var u=l.pending;if(l.pending=null,u!==null){u=u.next;do t.status=\"rejected\",t.reason=a,od(t),t=t.next;while(t!==u)}l.action=null}function od(l){l=l.listeners;for(var t=0;t<l.length;t++)(0,l[t])()}function sd(l,t){return t}function o0(l,t){if(B){var a=V.formState;if(a!==null){l:{var u=D;if(B){if(w){t:{for(var e=w,n=Wl;e.nodeType!==8;){if(!n){e=null;break t}if(e=Fl(e.nextSibling),e===null){e=null;break t}}n=e.data,e=n===\"F!\"||n===\"F\"?e:null}if(e){w=Fl(e.nextSibling),u=e.data===\"F!\";break l}}aa(u)}u=!1}u&&(t=a[0])}}return a=El(),a.memoizedState=a.baseState=t,u={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sd,lastRenderedState:t},a.queue=u,a=Md.bind(null,D,u),u.dispatch=a,u=Ai(!1),n=_f.bind(null,D,!1,u.queue),u=El(),e={state:t,dispatch:null,action:l,pending:null},u.queue=e,a=Jy.bind(null,D,e,n,a),e.dispatch=a,u.memoizedState=l,[t,a,!1]}function s0(l){var t=tl();return dd(t,Z,l)}function dd(l,t,a){if(t=Ef(l,t,sd)[0],l=ln(Nt)[0],typeof t==\"object\"&&t!==null&&typeof t.then==\"function\")try{var u=Se(t)}catch(c){throw c===bu?Kn:c}else u=t;t=tl();var e=t.queue,n=e.dispatch;return a!==t.memoizedState&&(D.flags|=2048,ou(9,{destroy:void 0},wy.bind(null,e,a),null)),[u,n,l]}function wy(l,t){l.action=t}function d0(l){var t=tl(),a=Z;if(a!==null)return dd(t,a,l);tl(),t=t.memoizedState,a=tl();var u=a.queue.dispatch;return a.memoizedState=l,[t,u,!1]}function ou(l,t,a,u){return l={tag:l,create:a,deps:u,inst:t,next:null},t=D.updateQueue,t===null&&(t=Jn(),D.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=l.next=l:(u=a.next,a.next=l,l.next=u,t.lastEffect=l),l}function md(){return tl().memoizedState}function tn(l,t,a,u){var e=El();D.flags|=l,e.memoizedState=ou(1|t,{destroy:void 0},a,u===void 0?null:u)}function kn(l,t,a,u){var e=tl();u=u===void 0?null:u;var n=e.memoizedState.inst;Z!==null&&u!==null&&rf(u,Z.memoizedState.deps)?e.memoizedState=ou(t,n,a,u):(D.flags|=l,e.memoizedState=ou(1|t,n,a,u))}function m0(l,t){tn(8390656,8,l,t)}function Tf(l,t){kn(2048,8,l,t)}function ky(l){D.flags|=4;var t=D.updateQueue;if(t===null)t=Jn(),D.updateQueue=t,t.events=[l];else{var a=t.events;a===null?t.events=[l]:a.push(l)}}function yd(l){var t=tl().memoizedState;return ky({ref:t,nextImpl:l}),function(){if((Y&2)!==0)throw Error(b(440));return t.impl.apply(void 0,arguments)}}function vd(l,t){return kn(4,2,l,t)}function hd(l,t){return kn(4,4,l,t)}function rd(l,t){if(typeof t==\"function\"){l=l();var a=t(l);return function(){typeof a==\"function\"?a():t(null)}}if(t!=null)return l=l(),t.current=l,function(){t.current=null}}function gd(l,t,a){a=a!=null?a.concat([l]):null,kn(4,4,rd.bind(null,t,l),a)}function Af(){}function bd(l,t){var a=tl();t=t===void 0?null:t;var u=a.memoizedState;return t!==null&&rf(t,u[1])?u[0]:(a.memoizedState=[l,t],l)}function Sd(l,t){var a=tl();t=t===void 0?null:t;var u=a.memoizedState;if(t!==null&&rf(t,u[1]))return u[0];if(u=l(),pa){jt(!0);try{l()}finally{jt(!1)}}return a.memoizedState=[u,t],u}function Of(l,t,a){return a===void 0||(_t&1073741824)!==0&&(R&261930)===0?l.memoizedState=t:(l.memoizedState=a,l=i1(),D.lanes|=l,ea|=l,a)}function pd(l,t,a,u){return Ql(a,t)?a:fu.current!==null?(l=Of(l,a,u),Ql(l,t)||(cl=!0),l):(_t&42)===0||(_t&1073741824)!==0&&(R&261930)===0?(cl=!0,l.memoizedState=a):(l=i1(),D.lanes|=l,ea|=l,t)}function zd(l,t,a,u,e){var n=G.p;G.p=n!==0&&8>n?n:8;var c=_.T,i={};_.T=i,_f(l,!1,t,a);try{var f=e(),o=_.S;if(o!==null&&o(i,f),f!==null&&typeof f==\"object\"&&typeof f.then==\"function\"){var v=Vy(f,u);Ju(l,t,v,Xl(l))}else Ju(l,t,u,Xl(l))}catch(r){Ju(l,t,{then:function(){},status:\"rejected\",reason:r},Xl())}finally{G.p=n,c!==null&&i.types!==null&&(c.types=i.types),_.T=c}}function Wy(){}function Mi(l,t,a,u){if(l.tag!==5)throw Error(b(476));var e=Ed(l).queue;zd(l,e,t,ma,a===null?Wy:function(){return Td(l),a(u)})}function Ed(l){var t=l.memoizedState;if(t!==null)return t;t={memoizedState:ma,baseState:ma,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nt,lastRenderedState:ma},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Nt,lastRenderedState:a},next:null},l.memoizedState=t,l=l.alternate,l!==null&&(l.memoizedState=t),t}function Td(l){var t=Ed(l);t.next===null&&(t=l.alternate.memoizedState),Ju(l,t.next.queue,{},Xl())}function Mf(){return rl(oe)}function Ad(){return tl().memoizedState}function Od(){return tl().memoizedState}function $y(l){for(var t=l.return;t!==null;){switch(t.tag){case 24:case 3:var a=Xl();l=kt(a);var u=Wt(t,l,a);u!==null&&(Nl(u,t,a),Vu(u,t,a)),t={cache:df()},l.payload=t;return}t=t.return}}function Fy(l,t,a){var u=Xl();a={lane:u,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Wn(l)?_d(t,a):(a=cf(l,t,a,u),a!==null&&(Nl(a,l,u),Nd(a,t,u)))}function Md(l,t,a){var u=Xl();Ju(l,t,a,u)}function Ju(l,t,a,u){var e={lane:u,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Wn(l))_d(t,e);else{var n=l.alternate;if(l.lanes===0&&(n===null||n.lanes===0)&&(n=t.lastRenderedReducer,n!==null))try{var c=t.lastRenderedState,i=n(c,a);if(e.hasEagerState=!0,e.eagerState=i,Ql(i,c))return Ln(l,t,e,0),V===null&&Vn(),!1}catch{}if(a=cf(l,t,e,u),a!==null)return Nl(a,l,u),Nd(a,t,u),!0}return!1}function _f(l,t,a,u){if(u={lane:2,revertLane:qf(),gesture:null,action:u,hasEagerState:!1,eagerState:null,next:null},Wn(l)){if(t)throw Error(b(479))}else t=cf(l,a,u,2),t!==null&&Nl(t,l,2)}function Wn(l){var t=l.alternate;return l===D||t!==null&&t===D}function _d(l,t){au=En=!0;var a=l.pending;a===null?t.next=t:(t.next=a.next,a.next=t),l.pending=t}function Nd(l,t,a){if((a&4194048)!==0){var u=t.lanes;u&=l.pendingLanes,a|=u,t.lanes=a,ys(l,a)}}var ce={readContext:rl,use:wn,useCallback:F,useContext:F,useEffect:F,useImperativeHandle:F,useLayoutEffect:F,useInsertionEffect:F,useMemo:F,useReducer:F,useRef:F,useState:F,useDebugValue:F,useDeferredValue:F,useTransition:F,useSyncExternalStore:F,useId:F,useHostTransitionStatus:F,useFormState:F,useActionState:F,useOptimistic:F,useMemoCache:F,useCacheRefresh:F};ce.useEffectEvent=F;var Dd={readContext:rl,use:wn,useCallback:function(l,t){return El().memoizedState=[l,t===void 0?null:t],l},useContext:rl,useEffect:m0,useImperativeHandle:function(l,t,a){a=a!=null?a.concat([l]):null,tn(4194308,4,rd.bind(null,t,l),a)},useLayoutEffect:function(l,t){return tn(4194308,4,l,t)},useInsertionEffect:function(l,t){tn(4,2,l,t)},useMemo:function(l,t){var a=El();t=t===void 0?null:t;var u=l();if(pa){jt(!0);try{l()}finally{jt(!1)}}return a.memoizedState=[u,t],u},useReducer:function(l,t,a){var u=El();if(a!==void 0){var e=a(t);if(pa){jt(!0);try{a(t)}finally{jt(!1)}}}else e=t;return u.memoizedState=u.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:l,lastRenderedState:e},u.queue=l,l=l.dispatch=Fy.bind(null,D,l),[u.memoizedState,l]},useRef:function(l){var t=El();return l={current:l},t.memoizedState=l},useState:function(l){l=Ai(l);var t=l.queue,a=Md.bind(null,D,t);return t.dispatch=a,[l.memoizedState,a]},useDebugValue:Af,useDeferredValue:function(l,t){var a=El();return Of(a,l,t)},useTransition:function(){var l=Ai(!1);return l=zd.bind(null,D,l.queue,!0,!1),El().memoizedState=l,[!1,l]},useSyncExternalStore:function(l,t,a){var u=D,e=El();if(B){if(a===void 0)throw Error(b(407));a=a()}else{if(a=t(),V===null)throw Error(b(349));(R&127)!==0||ad(u,t,a)}e.memoizedState=a;var n={value:a,getSnapshot:t};return e.queue=n,m0(ed.bind(null,u,n,l),[l]),u.flags|=2048,ou(9,{destroy:void 0},ud.bind(null,u,n,a,t),null),a},useId:function(){var l=El(),t=V.identifierPrefix;if(B){var a=it,u=ct;a=(u&~(1<<32-Gl(u)-1)).toString(32)+a,t=\"_\"+t+\"R_\"+a,a=Tn++,0<a&&(t+=\"H\"+a.toString(32)),t+=\"_\"}else a=Ly++,t=\"_\"+t+\"r_\"+a.toString(32)+\"_\";return l.memoizedState=t},useHostTransitionStatus:Mf,useFormState:o0,useActionState:o0,useOptimistic:function(l){var t=El();t.memoizedState=t.baseState=l;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=_f.bind(null,D,!0,a),a.dispatch=t,[l,t]},useMemoCache:zf,useCacheRefresh:function(){return El().memoizedState=$y.bind(null,D)},useEffectEvent:function(l){var t=El(),a={impl:l};return t.memoizedState=a,function(){if((Y&2)!==0)throw Error(b(440));return a.impl.apply(void 0,arguments)}}},Nf={readContext:rl,use:wn,useCallback:bd,useContext:rl,useEffect:Tf,useImperativeHandle:gd,useInsertionEffect:vd,useLayoutEffect:hd,useMemo:Sd,useReducer:ln,useRef:md,useState:function(){return ln(Nt)},useDebugValue:Af,useDeferredValue:function(l,t){var a=tl();return pd(a,Z.memoizedState,l,t)},useTransition:function(){var l=ln(Nt)[0],t=tl().memoizedState;return[typeof l==\"boolean\"?l:Se(l),t]},useSyncExternalStore:td,useId:Ad,useHostTransitionStatus:Mf,useFormState:s0,useActionState:s0,useOptimistic:function(l,t){var a=tl();return id(a,Z,l,t)},useMemoCache:zf,useCacheRefresh:Od};Nf.useEffectEvent=yd;var Ud={readContext:rl,use:wn,useCallback:bd,useContext:rl,useEffect:Tf,useImperativeHandle:gd,useInsertionEffect:vd,useLayoutEffect:hd,useMemo:Sd,useReducer:Rc,useRef:md,useState:function(){return Rc(Nt)},useDebugValue:Af,useDeferredValue:function(l,t){var a=tl();return Z===null?Of(a,l,t):pd(a,Z.memoizedState,l,t)},useTransition:function(){var l=Rc(Nt)[0],t=tl().memoizedState;return[typeof l==\"boolean\"?l:Se(l),t]},useSyncExternalStore:td,useId:Ad,useHostTransitionStatus:Mf,useFormState:d0,useActionState:d0,useOptimistic:function(l,t){var a=tl();return Z!==null?id(a,Z,l,t):(a.baseState=l,[l,a.queue.dispatch])},useMemoCache:zf,useCacheRefresh:Od};Ud.useEffectEvent=yd;function Bc(l,t,a,u){t=l.memoizedState,a=a(u,t),a=a==null?t:k({},t,a),l.memoizedState=a,l.lanes===0&&(l.updateQueue.baseState=a)}var _i={enqueueSetState:function(l,t,a){l=l._reactInternals;var u=Xl(),e=kt(u);e.payload=t,a!=null&&(e.callback=a),t=Wt(l,e,u),t!==null&&(Nl(t,l,u),Vu(t,l,u))},enqueueReplaceState:function(l,t,a){l=l._reactInternals;var u=Xl(),e=kt(u);e.tag=1,e.payload=t,a!=null&&(e.callback=a),t=Wt(l,e,u),t!==null&&(Nl(t,l,u),Vu(t,l,u))},enqueueForceUpdate:function(l,t){l=l._reactInternals;var a=Xl(),u=kt(a);u.tag=2,t!=null&&(u.callback=t),t=Wt(l,u,a),t!==null&&(Nl(t,l,a),Vu(t,l,a))}};function y0(l,t,a,u,e,n,c){return l=l.stateNode,typeof l.shouldComponentUpdate==\"function\"?l.shouldComponentUpdate(u,n,c):t.prototype&&t.prototype.isPureReactComponent?!te(a,u)||!te(e,n):!0}function v0(l,t,a,u){l=t.state,typeof t.componentWillReceiveProps==\"function\"&&t.componentWillReceiveProps(a,u),typeof t.UNSAFE_componentWillReceiveProps==\"function\"&&t.UNSAFE_componentWillReceiveProps(a,u),t.state!==l&&_i.enqueueReplaceState(t,t.state,null)}function za(l,t){var a=t;if(\"ref\"in t){a={};for(var u in t)u!==\"ref\"&&(a[u]=t[u])}if(l=l.defaultProps){a===t&&(a=k({},a));for(var e in l)a[e]===void 0&&(a[e]=l[e])}return a}function xd(l){hn(l)}function Hd(l){console.error(l)}function Cd(l){hn(l)}function An(l,t){try{var a=l.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(u){setTimeout(function(){throw u})}}function h0(l,t,a){try{var u=l.onCaughtError;u(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ni(l,t,a){return a=kt(a),a.tag=3,a.payload={element:null},a.callback=function(){An(l,t)},a}function Rd(l){return l=kt(l),l.tag=3,l}function Bd(l,t,a,u){var e=a.type.getDerivedStateFromError;if(typeof e==\"function\"){var n=u.value;l.payload=function(){return e(n)},l.callback=function(){h0(t,a,u)}}var c=a.stateNode;c!==null&&typeof c.componentDidCatch==\"function\"&&(l.callback=function(){h0(t,a,u),typeof e!=\"function\"&&($t===null?$t=new Set([this]):$t.add(this));var i=u.stack;this.componentDidCatch(u.value,{componentStack:i!==null?i:\"\"})})}function Iy(l,t,a,u,e){if(a.flags|=32768,u!==null&&typeof u==\"object\"&&typeof u.then==\"function\"){if(t=a.alternate,t!==null&&gu(t,a,e,!0),a=jl.current,a!==null){switch(a.tag){case 31:case 13:return $l===null?Dn():a.alternate===null&&I===0&&(I=3),a.flags&=-257,a.flags|=65536,a.lanes=e,u===Sn?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([u]):t.add(u),Jc(l,u,e)),!1;case 22:return a.flags|=65536,u===Sn?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([u])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([u]):a.add(u)),Jc(l,u,e)),!1}throw Error(b(435,a.tag))}return Jc(l,u,e),Dn(),!1}if(B)return t=jl.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=e,u!==hi&&(l=Error(b(422),{cause:u}),ue(kl(l,a)))):(u!==hi&&(t=Error(b(423),{cause:u}),ue(kl(t,a))),l=l.current.alternate,l.flags|=65536,e&=-e,l.lanes|=e,u=kl(u,a),e=Ni(l.stateNode,u,e),Cc(l,e),I!==4&&(I=2)),!1;var n=Error(b(520),{cause:u});if(n=kl(n,a),Wu===null?Wu=[n]:Wu.push(n),I!==4&&(I=2),t===null)return!0;u=kl(u,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,l=e&-e,a.lanes|=l,l=Ni(a.stateNode,u,l),Cc(a,l),!1;case 1:if(t=a.type,n=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError==\"function\"||n!==null&&typeof n.componentDidCatch==\"function\"&&($t===null||!$t.has(n))))return a.flags|=65536,e&=-e,a.lanes|=e,e=Rd(e),Bd(e,l,a,u),Cc(a,e),!1}a=a.return}while(a!==null);return!1}var Df=Error(b(461)),cl=!1;function yl(l,t,a,u){t.child=l===null?Ws(t,null,a,u):Sa(t,l.child,a,u)}function r0(l,t,a,u,e){a=a.render;var n=t.ref;if(\"ref\"in u){var c={};for(var i in u)i!==\"ref\"&&(c[i]=u[i])}else c=u;return ba(t),u=gf(l,t,a,c,n,e),i=bf(),l!==null&&!cl?(Sf(l,t,e),Dt(l,t,e)):(B&&i&&of(t),t.flags|=1,yl(l,t,u,e),t.child)}function g0(l,t,a,u,e){if(l===null){var n=a.type;return typeof n==\"function\"&&!ff(n)&&n.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=n,qd(l,t,n,u,e)):(l=Ie(a.type,null,u,t,t.mode,e),l.ref=t.ref,l.return=t,t.child=l)}if(n=l.child,!Uf(l,e)){var c=n.memoizedProps;if(a=a.compare,a=a!==null?a:te,a(c,u)&&l.ref===t.ref)return Dt(l,t,e)}return t.flags|=1,l=Tt(n,u),l.ref=t.ref,l.return=t,t.child=l}function qd(l,t,a,u,e){if(l!==null){var n=l.memoizedProps;if(te(n,u)&&l.ref===t.ref)if(cl=!1,t.pendingProps=u=n,Uf(l,e))(l.flags&131072)!==0&&(cl=!0);else return t.lanes=l.lanes,Dt(l,t,e)}return Di(l,t,a,u,e)}function Yd(l,t,a,u){var e=u.children,n=l!==null?l.memoizedState:null;if(l===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),u.mode===\"hidden\"){if((t.flags&128)!==0){if(n=n!==null?n.baseLanes|a:a,l!==null){for(u=t.child=l.child,e=0;u!==null;)e=e|u.lanes|u.childLanes,u=u.sibling;u=e&~n}else u=0,t.child=null;return b0(l,t,n,a,u)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},l!==null&&Pe(t,n!==null?n.cachePool:null),n!==null?c0(t,n):Ei(),Is(t);else return u=t.lanes=536870912,b0(l,t,n!==null?n.baseLanes|a:a,a,u)}else n!==null?(Pe(t,n.cachePool),c0(t,n),Xt(t),t.memoizedState=null):(l!==null&&Pe(t,null),Ei(),Xt(t));return yl(l,t,e,a),t.child}function Yu(l,t){return l!==null&&l.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function b0(l,t,a,u,e){var n=mf();return n=n===null?null:{parent:nl._currentValue,pool:n},t.memoizedState={baseLanes:a,cachePool:n},l!==null&&Pe(t,null),Ei(),Is(t),l!==null&&gu(l,t,u,!0),t.childLanes=e,null}function an(l,t){return t=On({mode:t.mode,children:t.children},l.mode),t.ref=l.ref,l.child=t,t.return=l,t}function S0(l,t,a){return Sa(t,l.child,null,a),l=an(t,t.pendingProps),l.flags|=2,Cl(t),t.memoizedState=null,l}function Py(l,t,a){var u=t.pendingProps,e=(t.flags&128)!==0;if(t.flags&=-129,l===null){if(B){if(u.mode===\"hidden\")return l=an(t,u),t.lanes=536870912,Yu(null,l);if(Ti(t),(l=w)?(l=D1(l,Wl),l=l!==null&&l.data===\"&\"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:ta!==null?{id:ct,overflow:it}:null,retryLane:536870912,hydrationErrors:null},a=Zs(l),a.return=t,t.child=a,hl=t,w=null)):l=null,l===null)throw aa(t);return t.lanes=536870912,null}return an(t,u)}var n=l.memoizedState;if(n!==null){var c=n.dehydrated;if(Ti(t),e)if(t.flags&256)t.flags&=-257,t=S0(l,t,a);else if(t.memoizedState!==null)t.child=l.child,t.flags|=128,t=null;else throw Error(b(558));else if(cl||gu(l,t,a,!1),e=(a&l.childLanes)!==0,cl||e){if(u=V,u!==null&&(c=vs(u,a),c!==0&&c!==n.retryLane))throw n.retryLane=c,Oa(l,c),Nl(u,l,c),Df;Dn(),t=S0(l,t,a)}else l=n.treeContext,w=Fl(c.nextSibling),hl=t,B=!0,wt=null,Wl=!1,l!==null&&Ls(t,l),t=an(t,u),t.flags|=4096;return t}return l=Tt(l.child,{mode:u.mode,children:u.children}),l.ref=t.ref,t.child=l,l.return=t,l}function un(l,t){var a=t.ref;if(a===null)l!==null&&l.ref!==null&&(t.flags|=4194816);else{if(typeof a!=\"function\"&&typeof a!=\"object\")throw Error(b(284));(l===null||l.ref!==a)&&(t.flags|=4194816)}}function Di(l,t,a,u,e){return ba(t),a=gf(l,t,a,u,void 0,e),u=bf(),l!==null&&!cl?(Sf(l,t,e),Dt(l,t,e)):(B&&u&&of(t),t.flags|=1,yl(l,t,a,e),t.child)}function p0(l,t,a,u,e,n){return ba(t),t.updateQueue=null,a=ld(t,u,a,e),Ps(l),u=bf(),l!==null&&!cl?(Sf(l,t,n),Dt(l,t,n)):(B&&u&&of(t),t.flags|=1,yl(l,t,a,n),t.child)}function z0(l,t,a,u,e){if(ba(t),t.stateNode===null){var n=wa,c=a.contextType;typeof c==\"object\"&&c!==null&&(n=rl(c)),n=new a(u,n),t.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=_i,t.stateNode=n,n._reactInternals=t,n=t.stateNode,n.props=u,n.state=t.memoizedState,n.refs={},vf(t),c=a.contextType,n.context=typeof c==\"object\"&&c!==null?rl(c):wa,n.state=t.memoizedState,c=a.getDerivedStateFromProps,typeof c==\"function\"&&(Bc(t,a,c,u),n.state=t.memoizedState),typeof a.getDerivedStateFromProps==\"function\"||typeof n.getSnapshotBeforeUpdate==\"function\"||typeof n.UNSAFE_componentWillMount!=\"function\"&&typeof n.componentWillMount!=\"function\"||(c=n.state,typeof n.componentWillMount==\"function\"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount==\"function\"&&n.UNSAFE_componentWillMount(),c!==n.state&&_i.enqueueReplaceState(n,n.state,null),Ku(t,u,n,e),Lu(),n.state=t.memoizedState),typeof n.componentDidMount==\"function\"&&(t.flags|=4194308),u=!0}else if(l===null){n=t.stateNode;var i=t.memoizedProps,f=za(a,i);n.props=f;var o=n.context,v=a.contextType;c=wa,typeof v==\"object\"&&v!==null&&(c=rl(v));var r=a.getDerivedStateFromProps;v=typeof r==\"function\"||typeof n.getSnapshotBeforeUpdate==\"function\",i=t.pendingProps!==i,v||typeof n.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof n.componentWillReceiveProps!=\"function\"||(i||o!==c)&&v0(t,n,u,c),qt=!1;var m=t.memoizedState;n.state=m,Ku(t,u,n,e),Lu(),o=t.memoizedState,i||m!==o||qt?(typeof r==\"function\"&&(Bc(t,a,r,u),o=t.memoizedState),(f=qt||y0(t,a,f,u,m,o,c))?(v||typeof n.UNSAFE_componentWillMount!=\"function\"&&typeof n.componentWillMount!=\"function\"||(typeof n.componentWillMount==\"function\"&&n.componentWillMount(),typeof n.UNSAFE_componentWillMount==\"function\"&&n.UNSAFE_componentWillMount()),typeof n.componentDidMount==\"function\"&&(t.flags|=4194308)):(typeof n.componentDidMount==\"function\"&&(t.flags|=4194308),t.memoizedProps=u,t.memoizedState=o),n.props=u,n.state=o,n.context=c,u=f):(typeof n.componentDidMount==\"function\"&&(t.flags|=4194308),u=!1)}else{n=t.stateNode,pi(l,t),c=t.memoizedProps,v=za(a,c),n.props=v,r=t.pendingProps,m=n.context,o=a.contextType,f=wa,typeof o==\"object\"&&o!==null&&(f=rl(o)),i=a.getDerivedStateFromProps,(o=typeof i==\"function\"||typeof n.getSnapshotBeforeUpdate==\"function\")||typeof n.UNSAFE_componentWillReceiveProps!=\"function\"&&typeof n.componentWillReceiveProps!=\"function\"||(c!==r||m!==f)&&v0(t,n,u,f),qt=!1,m=t.memoizedState,n.state=m,Ku(t,u,n,e),Lu();var h=t.memoizedState;c!==r||m!==h||qt||l!==null&&l.dependencies!==null&&bn(l.dependencies)?(typeof i==\"function\"&&(Bc(t,a,i,u),h=t.memoizedState),(v=qt||y0(t,a,v,u,m,h,f)||l!==null&&l.dependencies!==null&&bn(l.dependencies))?(o||typeof n.UNSAFE_componentWillUpdate!=\"function\"&&typeof n.componentWillUpdate!=\"function\"||(typeof n.componentWillUpdate==\"function\"&&n.componentWillUpdate(u,h,f),typeof n.UNSAFE_componentWillUpdate==\"function\"&&n.UNSAFE_componentWillUpdate(u,h,f)),typeof n.componentDidUpdate==\"function\"&&(t.flags|=4),typeof n.getSnapshotBeforeUpdate==\"function\"&&(t.flags|=1024)):(typeof n.componentDidUpdate!=\"function\"||c===l.memoizedProps&&m===l.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!=\"function\"||c===l.memoizedProps&&m===l.memoizedState||(t.flags|=1024),t.memoizedProps=u,t.memoizedState=h),n.props=u,n.state=h,n.context=f,u=v):(typeof n.componentDidUpdate!=\"function\"||c===l.memoizedProps&&m===l.memoizedState||(t.flags|=4),typeof n.getSnapshotBeforeUpdate!=\"function\"||c===l.memoizedProps&&m===l.memoizedState||(t.flags|=1024),u=!1)}return n=u,un(l,t),u=(t.flags&128)!==0,n||u?(n=t.stateNode,a=u&&typeof a.getDerivedStateFromError!=\"function\"?null:n.render(),t.flags|=1,l!==null&&u?(t.child=Sa(t,l.child,null,e),t.child=Sa(t,null,a,e)):yl(l,t,a,e),t.memoizedState=n.state,l=t.child):l=Dt(l,t,e),l}function E0(l,t,a,u){return ga(),t.flags|=256,yl(l,t,a,u),t.child}var qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yc(l){return{baseLanes:l,cachePool:Js()}}function Gc(l,t,a){return l=l!==null?l.childLanes&~a:0,t&&(l|=Bl),l}function Gd(l,t,a){var u=t.pendingProps,e=!1,n=(t.flags&128)!==0,c;if((c=n)||(c=l!==null&&l.memoizedState===null?!1:(ll.current&2)!==0),c&&(e=!0,t.flags&=-129),c=(t.flags&32)!==0,t.flags&=-33,l===null){if(B){if(e?Gt(t):Xt(t),(l=w)?(l=D1(l,Wl),l=l!==null&&l.data!==\"&\"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:ta!==null?{id:ct,overflow:it}:null,retryLane:536870912,hydrationErrors:null},a=Zs(l),a.return=t,t.child=a,hl=t,w=null)):l=null,l===null)throw aa(t);return Vi(l)?t.lanes=32:t.lanes=536870912,null}var i=u.children;return u=u.fallback,e?(Xt(t),e=t.mode,i=On({mode:\"hidden\",children:i},e),u=ya(u,e,a,null),i.return=t,u.return=t,i.sibling=u,t.child=i,u=t.child,u.memoizedState=Yc(a),u.childLanes=Gc(l,c,a),t.memoizedState=qc,Yu(null,u)):(Gt(t),Ui(t,i))}var f=l.memoizedState;if(f!==null&&(i=f.dehydrated,i!==null)){if(n)t.flags&256?(Gt(t),t.flags&=-257,t=Xc(l,t,a)):t.memoizedState!==null?(Xt(t),t.child=l.child,t.flags|=128,t=null):(Xt(t),i=u.fallback,e=t.mode,u=On({mode:\"visible\",children:u.children},e),i=ya(i,e,a,null),i.flags|=2,u.return=t,i.return=t,u.sibling=i,t.child=u,Sa(t,l.child,null,a),u=t.child,u.memoizedState=Yc(a),u.childLanes=Gc(l,c,a),t.memoizedState=qc,t=Yu(null,u));else if(Gt(t),Vi(i)){if(c=i.nextSibling&&i.nextSibling.dataset,c)var o=c.dgst;c=o,u=Error(b(419)),u.stack=\"\",u.digest=c,ue({value:u,source:null,stack:null}),t=Xc(l,t,a)}else if(cl||gu(l,t,a,!1),c=(a&l.childLanes)!==0,cl||c){if(c=V,c!==null&&(u=vs(c,a),u!==0&&u!==f.retryLane))throw f.retryLane=u,Oa(l,u),Nl(c,l,u),Df;Zi(i)||Dn(),t=Xc(l,t,a)}else Zi(i)?(t.flags|=192,t.child=l.child,t=null):(l=f.treeContext,w=Fl(i.nextSibling),hl=t,B=!0,wt=null,Wl=!1,l!==null&&Ls(t,l),t=Ui(t,u.children),t.flags|=4096);return t}return e?(Xt(t),i=u.fallback,e=t.mode,f=l.child,o=f.sibling,u=Tt(f,{mode:\"hidden\",children:u.children}),u.subtreeFlags=f.subtreeFlags&65011712,o!==null?i=Tt(o,i):(i=ya(i,e,a,null),i.flags|=2),i.return=t,u.return=t,u.sibling=i,t.child=u,Yu(null,u),u=t.child,i=l.child.memoizedState,i===null?i=Yc(a):(e=i.cachePool,e!==null?(f=nl._currentValue,e=e.parent!==f?{parent:f,pool:f}:e):e=Js(),i={baseLanes:i.baseLanes|a,cachePool:e}),u.memoizedState=i,u.childLanes=Gc(l,c,a),t.memoizedState=qc,Yu(l.child,u)):(Gt(t),a=l.child,l=a.sibling,a=Tt(a,{mode:\"visible\",children:u.children}),a.return=t,a.sibling=null,l!==null&&(c=t.deletions,c===null?(t.deletions=[l],t.flags|=16):c.push(l)),t.child=a,t.memoizedState=null,a)}function Ui(l,t){return t=On({mode:\"visible\",children:t},l.mode),t.return=l,l.child=t}function On(l,t){return l=Rl(22,l,null,t),l.lanes=0,l}function Xc(l,t,a){return Sa(t,l.child,null,a),l=Ui(t,t.pendingProps.children),l.flags|=2,t.memoizedState=null,l}function T0(l,t,a){l.lanes|=t;var u=l.alternate;u!==null&&(u.lanes|=t),gi(l.return,t,a)}function Qc(l,t,a,u,e,n){var c=l.memoizedState;c===null?l.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:e,treeForkCount:n}:(c.isBackwards=t,c.rendering=null,c.renderingStartTime=0,c.last=u,c.tail=a,c.tailMode=e,c.treeForkCount=n)}function Xd(l,t,a){var u=t.pendingProps,e=u.revealOrder,n=u.tail;u=u.children;var c=ll.current,i=(c&2)!==0;if(i?(c=c&1|2,t.flags|=128):c&=1,L(ll,c),yl(l,t,u,a),u=B?ae:0,!i&&l!==null&&(l.flags&128)!==0)l:for(l=t.child;l!==null;){if(l.tag===13)l.memoizedState!==null&&T0(l,a,t);else if(l.tag===19)T0(l,a,t);else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break l;for(;l.sibling===null;){if(l.return===null||l.return===t)break l;l=l.return}l.sibling.return=l.return,l=l.sibling}switch(e){case\"forwards\":for(a=t.child,e=null;a!==null;)l=a.alternate,l!==null&&zn(l)===null&&(e=a),a=a.sibling;a=e,a===null?(e=t.child,t.child=null):(e=a.sibling,a.sibling=null),Qc(t,!1,e,a,n,u);break;case\"backwards\":case\"unstable_legacy-backwards\":for(a=null,e=t.child,t.child=null;e!==null;){if(l=e.alternate,l!==null&&zn(l)===null){t.child=e;break}l=e.sibling,e.sibling=a,a=e,e=l}Qc(t,!0,a,null,n,u);break;case\"together\":Qc(t,!1,null,null,void 0,u);break;default:t.memoizedState=null}return t.child}function Dt(l,t,a){if(l!==null&&(t.dependencies=l.dependencies),ea|=t.lanes,(a&t.childLanes)===0)if(l!==null){if(gu(l,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(l!==null&&t.child!==l.child)throw Error(b(153));if(t.child!==null){for(l=t.child,a=Tt(l,l.pendingProps),t.child=a,a.return=t;l.sibling!==null;)l=l.sibling,a=a.sibling=Tt(l,l.pendingProps),a.return=t;a.sibling=null}return t.child}function Uf(l,t){return(l.lanes&t)!==0?!0:(l=l.dependencies,!!(l!==null&&bn(l)))}function lv(l,t,a){switch(t.tag){case 3:dn(t,t.stateNode.containerInfo),Yt(t,nl,l.memoizedState.cache),ga();break;case 27:case 5:ei(t);break;case 4:dn(t,t.stateNode.containerInfo);break;case 10:Yt(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ti(t),null;break;case 13:var u=t.memoizedState;if(u!==null)return u.dehydrated!==null?(Gt(t),t.flags|=128,null):(a&t.child.childLanes)!==0?Gd(l,t,a):(Gt(t),l=Dt(l,t,a),l!==null?l.sibling:null);Gt(t);break;case 19:var e=(l.flags&128)!==0;if(u=(a&t.childLanes)!==0,u||(gu(l,t,a,!1),u=(a&t.childLanes)!==0),e){if(u)return Xd(l,t,a);t.flags|=128}if(e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null,e.lastEffect=null),L(ll,ll.current),u)break;return null;case 22:return t.lanes=0,Yd(l,t,a,t.pendingProps);case 24:Yt(t,nl,l.memoizedState.cache)}return Dt(l,t,a)}function Qd(l,t,a){if(l!==null)if(l.memoizedProps!==t.pendingProps)cl=!0;else{if(!Uf(l,a)&&(t.flags&128)===0)return cl=!1,lv(l,t,a);cl=(l.flags&131072)!==0}else cl=!1,B&&(t.flags&1048576)!==0&&Vs(t,ae,t.index);switch(t.lanes=0,t.tag){case 16:l:{var u=t.pendingProps;if(l=sa(t.elementType),t.type=l,typeof l==\"function\")ff(l)?(u=za(l,u),t.tag=1,t=z0(null,t,l,u,a)):(t.tag=0,t=Di(null,t,l,u,a));else{if(l!=null){var e=l.$$typeof;if(e===wi){t.tag=11,t=r0(null,t,l,u,a);break l}else if(e===ki){t.tag=14,t=g0(null,t,l,u,a);break l}}throw t=ai(l)||l,Error(b(306,t,\"\"))}}return t;case 0:return Di(l,t,t.type,t.pendingProps,a);case 1:return u=t.type,e=za(u,t.pendingProps),z0(l,t,u,e,a);case 3:l:{if(dn(t,t.stateNode.containerInfo),l===null)throw Error(b(387));u=t.pendingProps;var n=t.memoizedState;e=n.element,pi(l,t),Ku(t,u,null,a);var c=t.memoizedState;if(u=c.cache,Yt(t,nl,u),u!==n.cache&&bi(t,[nl],a,!0),Lu(),u=c.element,n.isDehydrated)if(n={element:u,isDehydrated:!1,cache:c.cache},t.updateQueue.baseState=n,t.memoizedState=n,t.flags&256){t=E0(l,t,u,a);break l}else if(u!==e){e=kl(Error(b(424)),t),ue(e),t=E0(l,t,u,a);break l}else for(l=t.stateNode.containerInfo,l.nodeType===9?l=l.body:l=l.nodeName===\"HTML\"?l.ownerDocument.body:l,w=Fl(l.firstChild),hl=t,B=!0,wt=null,Wl=!0,a=Ws(t,null,u,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ga(),u===e){t=Dt(l,t,a);break l}yl(l,t,u,a)}t=t.child}return t;case 26:return un(l,t),l===null?(a=K0(t.type,null,t.pendingProps,null))?t.memoizedState=a:B||(a=t.type,l=t.pendingProps,u=Cn(Jt.current).createElement(a),u[vl]=t,u[Dl]=l,gl(u,a,l),sl(u),t.stateNode=u):t.memoizedState=K0(t.type,l.memoizedProps,t.pendingProps,l.memoizedState),null;case 27:return ei(t),l===null&&B&&(u=t.stateNode=U1(t.type,t.pendingProps,Jt.current),hl=t,Wl=!0,e=w,ca(t.type)?(Li=e,w=Fl(u.firstChild)):w=e),yl(l,t,t.pendingProps.children,a),un(l,t),l===null&&(t.flags|=4194304),t.child;case 5:return l===null&&B&&((e=u=w)&&(u=Nv(u,t.type,t.pendingProps,Wl),u!==null?(t.stateNode=u,hl=t,w=Fl(u.firstChild),Wl=!1,e=!0):e=!1),e||aa(t)),ei(t),e=t.type,n=t.pendingProps,c=l!==null?l.memoizedProps:null,u=n.children,Qi(e,n)?u=null:c!==null&&Qi(e,c)&&(t.flags|=32),t.memoizedState!==null&&(e=gf(l,t,Ky,null,null,a),oe._currentValue=e),un(l,t),yl(l,t,u,a),t.child;case 6:return l===null&&B&&((l=a=w)&&(a=Dv(a,t.pendingProps,Wl),a!==null?(t.stateNode=a,hl=t,w=null,l=!0):l=!1),l||aa(t)),null;case 13:return Gd(l,t,a);case 4:return dn(t,t.stateNode.containerInfo),u=t.pendingProps,l===null?t.child=Sa(t,null,u,a):yl(l,t,u,a),t.child;case 11:return r0(l,t,t.type,t.pendingProps,a);case 7:return yl(l,t,t.pendingProps,a),t.child;case 8:return yl(l,t,t.pendingProps.children,a),t.child;case 12:return yl(l,t,t.pendingProps.children,a),t.child;case 10:return u=t.pendingProps,Yt(t,t.type,u.value),yl(l,t,u.children,a),t.child;case 9:return e=t.type._context,u=t.pendingProps.children,ba(t),e=rl(e),u=u(e),t.flags|=1,yl(l,t,u,a),t.child;case 14:return g0(l,t,t.type,t.pendingProps,a);case 15:return qd(l,t,t.type,t.pendingProps,a);case 19:return Xd(l,t,a);case 31:return Py(l,t,a);case 22:return Yd(l,t,a,t.pendingProps);case 24:return ba(t),u=rl(nl),l===null?(e=mf(),e===null&&(e=V,n=df(),e.pooledCache=n,n.refCount++,n!==null&&(e.pooledCacheLanes|=a),e=n),t.memoizedState={parent:u,cache:e},vf(t),Yt(t,nl,e)):((l.lanes&a)!==0&&(pi(l,t),Ku(t,null,null,a),Lu()),e=l.memoizedState,n=t.memoizedState,e.parent!==u?(e={parent:u,cache:u},t.memoizedState=e,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=e),Yt(t,nl,u)):(u=n.cache,Yt(t,nl,u),u!==e.cache&&bi(t,[nl],a,!0))),yl(l,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(b(156,t.tag))}function vt(l){l.flags|=4}function jc(l,t,a,u,e){if((t=(l.mode&32)!==0)&&(t=!1),t){if(l.flags|=16777216,(e&335544128)===e)if(l.stateNode.complete)l.flags|=8192;else if(s1())l.flags|=8192;else throw ha=Sn,yf}else l.flags&=-16777217}function A0(l,t){if(t.type!==\"stylesheet\"||(t.state.loading&4)!==0)l.flags&=-16777217;else if(l.flags|=16777216,!C1(t))if(s1())l.flags|=8192;else throw ha=Sn,yf}function je(l,t){t!==null&&(l.flags|=4),l.flags&16384&&(t=l.tag!==22?ds():536870912,l.lanes|=t,su|=t)}function Uu(l,t){if(!B)switch(l.tailMode){case\"hidden\":t=l.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?l.tail=null:a.sibling=null;break;case\"collapsed\":a=l.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?t||l.tail===null?l.tail=null:l.tail.sibling=null:u.sibling=null}}function J(l){var t=l.alternate!==null&&l.alternate.child===l.child,a=0,u=0;if(t)for(var e=l.child;e!==null;)a|=e.lanes|e.childLanes,u|=e.subtreeFlags&65011712,u|=e.flags&65011712,e.return=l,e=e.sibling;else for(e=l.child;e!==null;)a|=e.lanes|e.childLanes,u|=e.subtreeFlags,u|=e.flags,e.return=l,e=e.sibling;return l.subtreeFlags|=u,l.childLanes=a,t}function tv(l,t,a){var u=t.pendingProps;switch(sf(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return J(t),null;case 1:return J(t),null;case 3:return a=t.stateNode,u=null,l!==null&&(u=l.memoizedState.cache),t.memoizedState.cache!==u&&(t.flags|=2048),At(nl),eu(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(l===null||l.child===null)&&(Ba(t)?vt(t):l===null||l.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Hc())),J(t),null;case 26:var e=t.type,n=t.memoizedState;return l===null?(vt(t),n!==null?(J(t),A0(t,n)):(J(t),jc(t,e,null,u,a))):n?n!==l.memoizedState?(vt(t),J(t),A0(t,n)):(J(t),t.flags&=-16777217):(l=l.memoizedProps,l!==u&&vt(t),J(t),jc(t,e,l,u,a)),null;case 27:if(mn(t),a=Jt.current,e=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==u&&vt(t);else{if(!u){if(t.stateNode===null)throw Error(b(166));return J(t),null}l=ot.current,Ba(t)?Po(t,l):(l=U1(e,u,a),t.stateNode=l,vt(t))}return J(t),null;case 5:if(mn(t),e=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==u&&vt(t);else{if(!u){if(t.stateNode===null)throw Error(b(166));return J(t),null}if(n=ot.current,Ba(t))Po(t,n);else{var c=Cn(Jt.current);switch(n){case 1:n=c.createElementNS(\"http://www.w3.org/2000/svg\",e);break;case 2:n=c.createElementNS(\"http://www.w3.org/1998/Math/MathML\",e);break;default:switch(e){case\"svg\":n=c.createElementNS(\"http://www.w3.org/2000/svg\",e);break;case\"math\":n=c.createElementNS(\"http://www.w3.org/1998/Math/MathML\",e);break;case\"script\":n=c.createElement(\"div\"),n.innerHTML=\"<script><\\/script>\",n=n.removeChild(n.firstChild);break;case\"select\":n=typeof u.is==\"string\"?c.createElement(\"select\",{is:u.is}):c.createElement(\"select\"),u.multiple?n.multiple=!0:u.size&&(n.size=u.size);break;default:n=typeof u.is==\"string\"?c.createElement(e,{is:u.is}):c.createElement(e)}}n[vl]=t,n[Dl]=u;l:for(c=t.child;c!==null;){if(c.tag===5||c.tag===6)n.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===t)break l;for(;c.sibling===null;){if(c.return===null||c.return===t)break l;c=c.return}c.sibling.return=c.return,c=c.sibling}t.stateNode=n;l:switch(gl(n,e,u),e){case\"button\":case\"input\":case\"select\":case\"textarea\":u=!!u.autoFocus;break l;case\"img\":u=!0;break l;default:u=!1}u&&vt(t)}}return J(t),jc(t,t.type,l===null?null:l.memoizedProps,t.pendingProps,a),null;case 6:if(l&&t.stateNode!=null)l.memoizedProps!==u&&vt(t);else{if(typeof u!=\"string\"&&t.stateNode===null)throw Error(b(166));if(l=Jt.current,Ba(t)){if(l=t.stateNode,a=t.memoizedProps,u=null,e=hl,e!==null)switch(e.tag){case 27:case 5:u=e.memoizedProps}l[vl]=t,l=!!(l.nodeValue===a||u!==null&&u.suppressHydrationWarning===!0||M1(l.nodeValue,a)),l||aa(t,!0)}else l=Cn(l).createTextNode(u),l[vl]=t,t.stateNode=l}return J(t),null;case 31:if(a=t.memoizedState,l===null||l.memoizedState!==null){if(u=Ba(t),a!==null){if(l===null){if(!u)throw Error(b(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(b(557));l[vl]=t}else ga(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;J(t),l=!1}else a=Hc(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=a),l=!0;if(!l)return t.flags&256?(Cl(t),t):(Cl(t),null);if((t.flags&128)!==0)throw Error(b(558))}return J(t),null;case 13:if(u=t.memoizedState,l===null||l.memoizedState!==null&&l.memoizedState.dehydrated!==null){if(e=Ba(t),u!==null&&u.dehydrated!==null){if(l===null){if(!e)throw Error(b(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(b(317));e[vl]=t}else ga(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;J(t),e=!1}else e=Hc(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=e),e=!0;if(!e)return t.flags&256?(Cl(t),t):(Cl(t),null)}return Cl(t),(t.flags&128)!==0?(t.lanes=a,t):(a=u!==null,l=l!==null&&l.memoizedState!==null,a&&(u=t.child,e=null,u.alternate!==null&&u.alternate.memoizedState!==null&&u.alternate.memoizedState.cachePool!==null&&(e=u.alternate.memoizedState.cachePool.pool),n=null,u.memoizedState!==null&&u.memoizedState.cachePool!==null&&(n=u.memoizedState.cachePool.pool),n!==e&&(u.flags|=2048)),a!==l&&a&&(t.child.flags|=8192),je(t,t.updateQueue),J(t),null);case 4:return eu(),l===null&&Yf(t.stateNode.containerInfo),J(t),null;case 10:return At(t.type),J(t),null;case 19:if(dl(ll),u=t.memoizedState,u===null)return J(t),null;if(e=(t.flags&128)!==0,n=u.rendering,n===null)if(e)Uu(u,!1);else{if(I!==0||l!==null&&(l.flags&128)!==0)for(l=t.child;l!==null;){if(n=zn(l),n!==null){for(t.flags|=128,Uu(u,!1),l=n.updateQueue,t.updateQueue=l,je(t,l),t.subtreeFlags=0,l=a,a=t.child;a!==null;)js(a,l),a=a.sibling;return L(ll,ll.current&1|2),B&&bt(t,u.treeForkCount),t.child}l=l.sibling}u.tail!==null&&ql()>_n&&(t.flags|=128,e=!0,Uu(u,!1),t.lanes=4194304)}else{if(!e)if(l=zn(n),l!==null){if(t.flags|=128,e=!0,l=l.updateQueue,t.updateQueue=l,je(t,l),Uu(u,!0),u.tail===null&&u.tailMode===\"hidden\"&&!n.alternate&&!B)return J(t),null}else 2*ql()-u.renderingStartTime>_n&&a!==536870912&&(t.flags|=128,e=!0,Uu(u,!1),t.lanes=4194304);u.isBackwards?(n.sibling=t.child,t.child=n):(l=u.last,l!==null?l.sibling=n:t.child=n,u.last=n)}return u.tail!==null?(l=u.tail,u.rendering=l,u.tail=l.sibling,u.renderingStartTime=ql(),l.sibling=null,a=ll.current,L(ll,e?a&1|2:a&1),B&&bt(t,u.treeForkCount),l):(J(t),null);case 22:case 23:return Cl(t),hf(),u=t.memoizedState!==null,l!==null?l.memoizedState!==null!==u&&(t.flags|=8192):u&&(t.flags|=8192),u?(a&536870912)!==0&&(t.flags&128)===0&&(J(t),t.subtreeFlags&6&&(t.flags|=8192)):J(t),a=t.updateQueue,a!==null&&je(t,a.retryQueue),a=null,l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(a=l.memoizedState.cachePool.pool),u=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(u=t.memoizedState.cachePool.pool),u!==a&&(t.flags|=2048),l!==null&&dl(va),null;case 24:return a=null,l!==null&&(a=l.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),At(nl),J(t),null;case 25:return null;case 30:return null}throw Error(b(156,t.tag))}function av(l,t){switch(sf(t),t.tag){case 1:return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 3:return At(nl),eu(),l=t.flags,(l&65536)!==0&&(l&128)===0?(t.flags=l&-65537|128,t):null;case 26:case 27:case 5:return mn(t),null;case 31:if(t.memoizedState!==null){if(Cl(t),t.alternate===null)throw Error(b(340));ga()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 13:if(Cl(t),l=t.memoizedState,l!==null&&l.dehydrated!==null){if(t.alternate===null)throw Error(b(340));ga()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 19:return dl(ll),null;case 4:return eu(),null;case 10:return At(t.type),null;case 22:case 23:return Cl(t),hf(),l!==null&&dl(va),l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 24:return At(nl),null;case 25:return null;default:return null}}function jd(l,t){switch(sf(t),t.tag){case 3:At(nl),eu();break;case 26:case 27:case 5:mn(t);break;case 4:eu();break;case 31:t.memoizedState!==null&&Cl(t);break;case 13:Cl(t);break;case 19:dl(ll);break;case 10:At(t.type);break;case 22:case 23:Cl(t),hf(),l!==null&&dl(va);break;case 24:At(nl)}}function pe(l,t){try{var a=t.updateQueue,u=a!==null?a.lastEffect:null;if(u!==null){var e=u.next;a=e;do{if((a.tag&l)===l){u=void 0;var n=a.create,c=a.inst;u=n(),c.destroy=u}a=a.next}while(a!==e)}}catch(i){Q(t,t.return,i)}}function ua(l,t,a){try{var u=t.updateQueue,e=u!==null?u.lastEffect:null;if(e!==null){var n=e.next;u=n;do{if((u.tag&l)===l){var c=u.inst,i=c.destroy;if(i!==void 0){c.destroy=void 0,e=t;var f=a,o=i;try{o()}catch(v){Q(e,f,v)}}}u=u.next}while(u!==n)}}catch(v){Q(t,t.return,v)}}function Zd(l){var t=l.updateQueue;if(t!==null){var a=l.stateNode;try{Fs(t,a)}catch(u){Q(l,l.return,u)}}}function Vd(l,t,a){a.props=za(l.type,l.memoizedProps),a.state=l.memoizedState;try{a.componentWillUnmount()}catch(u){Q(l,t,u)}}function wu(l,t){try{var a=l.ref;if(a!==null){switch(l.tag){case 26:case 27:case 5:var u=l.stateNode;break;case 30:u=l.stateNode;break;default:u=l.stateNode}typeof a==\"function\"?l.refCleanup=a(u):a.current=u}}catch(e){Q(l,t,e)}}function ft(l,t){var a=l.ref,u=l.refCleanup;if(a!==null)if(typeof u==\"function\")try{u()}catch(e){Q(l,t,e)}finally{l.refCleanup=null,l=l.alternate,l!=null&&(l.refCleanup=null)}else if(typeof a==\"function\")try{a(null)}catch(e){Q(l,t,e)}else a.current=null}function Ld(l){var t=l.type,a=l.memoizedProps,u=l.stateNode;try{l:switch(t){case\"button\":case\"input\":case\"select\":case\"textarea\":a.autoFocus&&u.focus();break l;case\"img\":a.src?u.src=a.src:a.srcSet&&(u.srcset=a.srcSet)}}catch(e){Q(l,l.return,e)}}function Zc(l,t,a){try{var u=l.stateNode;Ev(u,l.type,a,t),u[Dl]=t}catch(e){Q(l,l.return,e)}}function Kd(l){return l.tag===5||l.tag===3||l.tag===26||l.tag===27&&ca(l.type)||l.tag===4}function Vc(l){l:for(;;){for(;l.sibling===null;){if(l.return===null||Kd(l.return))return null;l=l.return}for(l.sibling.return=l.return,l=l.sibling;l.tag!==5&&l.tag!==6&&l.tag!==18;){if(l.tag===27&&ca(l.type)||l.flags&2||l.child===null||l.tag===4)continue l;l.child.return=l,l=l.child}if(!(l.flags&2))return l.stateNode}}function xi(l,t,a){var u=l.tag;if(u===5||u===6)l=l.stateNode,t?(a.nodeType===9?a.body:a.nodeName===\"HTML\"?a.ownerDocument.body:a).insertBefore(l,t):(t=a.nodeType===9?a.body:a.nodeName===\"HTML\"?a.ownerDocument.body:a,t.appendChild(l),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=zt));else if(u!==4&&(u===27&&ca(l.type)&&(a=l.stateNode,t=null),l=l.child,l!==null))for(xi(l,t,a),l=l.sibling;l!==null;)xi(l,t,a),l=l.sibling}function Mn(l,t,a){var u=l.tag;if(u===5||u===6)l=l.stateNode,t?a.insertBefore(l,t):a.appendChild(l);else if(u!==4&&(u===27&&ca(l.type)&&(a=l.stateNode),l=l.child,l!==null))for(Mn(l,t,a),l=l.sibling;l!==null;)Mn(l,t,a),l=l.sibling}function Jd(l){var t=l.stateNode,a=l.memoizedProps;try{for(var u=l.type,e=t.attributes;e.length;)t.removeAttributeNode(e[0]);gl(t,u,a),t[vl]=l,t[Dl]=a}catch(n){Q(l,l.return,n)}}var St=!1,el=!1,Lc=!1,O0=typeof WeakSet==\"function\"?WeakSet:Set,ol=null;function uv(l,t){if(l=l.containerInfo,Gi=Yn,l=Cs(l),ef(l)){if(\"selectionStart\"in l)var a={start:l.selectionStart,end:l.selectionEnd};else l:{a=(a=l.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var e=u.anchorOffset,n=u.focusNode;u=u.focusOffset;try{a.nodeType,n.nodeType}catch{a=null;break l}var c=0,i=-1,f=-1,o=0,v=0,r=l,m=null;t:for(;;){for(var h;r!==a||e!==0&&r.nodeType!==3||(i=c+e),r!==n||u!==0&&r.nodeType!==3||(f=c+u),r.nodeType===3&&(c+=r.nodeValue.length),(h=r.firstChild)!==null;)m=r,r=h;for(;;){if(r===l)break t;if(m===a&&++o===e&&(i=c),m===n&&++v===u&&(f=c),(h=r.nextSibling)!==null)break;r=m,m=r.parentNode}r=h}a=i===-1||f===-1?null:{start:i,end:f}}else a=null}a=a||{start:0,end:0}}else a=null;for(Xi={focusedElem:l,selectionRange:a},Yn=!1,ol=t;ol!==null;)if(t=ol,l=t.child,(t.subtreeFlags&1028)!==0&&l!==null)l.return=t,ol=l;else for(;ol!==null;){switch(t=ol,n=t.alternate,l=t.flags,t.tag){case 0:if((l&4)!==0&&(l=t.updateQueue,l=l!==null?l.events:null,l!==null))for(a=0;a<l.length;a++)e=l[a],e.ref.impl=e.nextImpl;break;case 11:case 15:break;case 1:if((l&1024)!==0&&n!==null){l=void 0,a=t,e=n.memoizedProps,n=n.memoizedState,u=a.stateNode;try{var z=za(a.type,e);l=u.getSnapshotBeforeUpdate(z,n),u.__reactInternalSnapshotBeforeUpdate=l}catch(O){Q(a,a.return,O)}}break;case 3:if((l&1024)!==0){if(l=t.stateNode.containerInfo,a=l.nodeType,a===9)ji(l);else if(a===1)switch(l.nodeName){case\"HEAD\":case\"HTML\":case\"BODY\":ji(l);break;default:l.textContent=\"\"}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((l&1024)!==0)throw Error(b(163))}if(l=t.sibling,l!==null){l.return=t.return,ol=l;break}ol=t.return}}function wd(l,t,a){var u=a.flags;switch(a.tag){case 0:case 11:case 15:rt(l,a),u&4&&pe(5,a);break;case 1:if(rt(l,a),u&4)if(l=a.stateNode,t===null)try{l.componentDidMount()}catch(c){Q(a,a.return,c)}else{var e=za(a.type,t.memoizedProps);t=t.memoizedState;try{l.componentDidUpdate(e,t,l.__reactInternalSnapshotBeforeUpdate)}catch(c){Q(a,a.return,c)}}u&64&&Zd(a),u&512&&wu(a,a.return);break;case 3:if(rt(l,a),u&64&&(l=a.updateQueue,l!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Fs(l,t)}catch(c){Q(a,a.return,c)}}break;case 27:t===null&&u&4&&Jd(a);case 26:case 5:rt(l,a),t===null&&u&4&&Ld(a),u&512&&wu(a,a.return);break;case 12:rt(l,a);break;case 31:rt(l,a),u&4&&$d(l,a);break;case 13:rt(l,a),u&4&&Fd(l,a),u&64&&(l=a.memoizedState,l!==null&&(l=l.dehydrated,l!==null&&(a=mv.bind(null,a),Uv(l,a))));break;case 22:if(u=a.memoizedState!==null||St,!u){t=t!==null&&t.memoizedState!==null||el,e=St;var n=el;St=u,(el=t)&&!n?gt(l,a,(a.subtreeFlags&8772)!==0):rt(l,a),St=e,el=n}break;case 30:break;default:rt(l,a)}}function kd(l){var t=l.alternate;t!==null&&(l.alternate=null,kd(t)),l.child=null,l.deletions=null,l.sibling=null,l.tag===5&&(t=l.stateNode,t!==null&&Ii(t)),l.stateNode=null,l.return=null,l.dependencies=null,l.memoizedProps=null,l.memoizedState=null,l.pendingProps=null,l.stateNode=null,l.updateQueue=null}var $=null,Ml=!1;function ht(l,t,a){for(a=a.child;a!==null;)Wd(l,t,a),a=a.sibling}function Wd(l,t,a){if(Yl&&typeof Yl.onCommitFiberUnmount==\"function\")try{Yl.onCommitFiberUnmount(ye,a)}catch{}switch(a.tag){case 26:el||ft(a,t),ht(l,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:el||ft(a,t);var u=$,e=Ml;ca(a.type)&&($=a.stateNode,Ml=!1),ht(l,t,a),Fu(a.stateNode),$=u,Ml=e;break;case 5:el||ft(a,t);case 6:if(u=$,e=Ml,$=null,ht(l,t,a),$=u,Ml=e,$!==null)if(Ml)try{($.nodeType===9?$.body:$.nodeName===\"HTML\"?$.ownerDocument.body:$).removeChild(a.stateNode)}catch(n){Q(a,t,n)}else try{$.removeChild(a.stateNode)}catch(n){Q(a,t,n)}break;case 18:$!==null&&(Ml?(l=$,Q0(l.nodeType===9?l.body:l.nodeName===\"HTML\"?l.ownerDocument.body:l,a.stateNode),vu(l)):Q0($,a.stateNode));break;case 4:u=$,e=Ml,$=a.stateNode.containerInfo,Ml=!0,ht(l,t,a),$=u,Ml=e;break;case 0:case 11:case 14:case 15:ua(2,a,t),el||ua(4,a,t),ht(l,t,a);break;case 1:el||(ft(a,t),u=a.stateNode,typeof u.componentWillUnmount==\"function\"&&Vd(a,t,u)),ht(l,t,a);break;case 21:ht(l,t,a);break;case 22:el=(u=el)||a.memoizedState!==null,ht(l,t,a),el=u;break;default:ht(l,t,a)}}function $d(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null))){l=l.dehydrated;try{vu(l)}catch(a){Q(t,t.return,a)}}}function Fd(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null&&(l=l.dehydrated,l!==null))))try{vu(l)}catch(a){Q(t,t.return,a)}}function ev(l){switch(l.tag){case 31:case 13:case 19:var t=l.stateNode;return t===null&&(t=l.stateNode=new O0),t;case 22:return l=l.stateNode,t=l._retryCache,t===null&&(t=l._retryCache=new O0),t;default:throw Error(b(435,l.tag))}}function Ze(l,t){var a=ev(l);t.forEach(function(u){if(!a.has(u)){a.add(u);var e=yv.bind(null,l,u);u.then(e,e)}})}function Al(l,t){var a=t.deletions;if(a!==null)for(var u=0;u<a.length;u++){var e=a[u],n=l,c=t,i=c;l:for(;i!==null;){switch(i.tag){case 27:if(ca(i.type)){$=i.stateNode,Ml=!1;break l}break;case 5:$=i.stateNode,Ml=!1;break l;case 3:case 4:$=i.stateNode.containerInfo,Ml=!0;break l}i=i.return}if($===null)throw Error(b(160));Wd(n,c,e),$=null,Ml=!1,n=e.alternate,n!==null&&(n.return=null),e.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Id(t,l),t=t.sibling}var at=null;function Id(l,t){var a=l.alternate,u=l.flags;switch(l.tag){case 0:case 11:case 14:case 15:Al(t,l),Ol(l),u&4&&(ua(3,l,l.return),pe(3,l),ua(5,l,l.return));break;case 1:Al(t,l),Ol(l),u&512&&(el||a===null||ft(a,a.return)),u&64&&St&&(l=l.updateQueue,l!==null&&(u=l.callbacks,u!==null&&(a=l.shared.hiddenCallbacks,l.shared.hiddenCallbacks=a===null?u:a.concat(u))));break;case 26:var e=at;if(Al(t,l),Ol(l),u&512&&(el||a===null||ft(a,a.return)),u&4){var n=a!==null?a.memoizedState:null;if(u=l.memoizedState,a===null)if(u===null)if(l.stateNode===null){l:{u=l.type,a=l.memoizedProps,e=e.ownerDocument||e;t:switch(u){case\"title\":n=e.getElementsByTagName(\"title\")[0],(!n||n[re]||n[vl]||n.namespaceURI===\"http://www.w3.org/2000/svg\"||n.hasAttribute(\"itemprop\"))&&(n=e.createElement(u),e.head.insertBefore(n,e.querySelector(\"head > title\"))),gl(n,u,a),n[vl]=l,sl(n),u=n;break l;case\"link\":var c=w0(\"link\",\"href\",e).get(u+(a.href||\"\"));if(c){for(var i=0;i<c.length;i++)if(n=c[i],n.getAttribute(\"href\")===(a.href==null||a.href===\"\"?null:a.href)&&n.getAttribute(\"rel\")===(a.rel==null?null:a.rel)&&n.getAttribute(\"title\")===(a.title==null?null:a.title)&&n.getAttribute(\"crossorigin\")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(i,1);break t}}n=e.createElement(u),gl(n,u,a),e.head.appendChild(n);break;case\"meta\":if(c=w0(\"meta\",\"content\",e).get(u+(a.content||\"\"))){for(i=0;i<c.length;i++)if(n=c[i],n.getAttribute(\"content\")===(a.content==null?null:\"\"+a.content)&&n.getAttribute(\"name\")===(a.name==null?null:a.name)&&n.getAttribute(\"property\")===(a.property==null?null:a.property)&&n.getAttribute(\"http-equiv\")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute(\"charset\")===(a.charSet==null?null:a.charSet)){c.splice(i,1);break t}}n=e.createElement(u),gl(n,u,a),e.head.appendChild(n);break;default:throw Error(b(468,u))}n[vl]=l,sl(n),u=n}l.stateNode=u}else k0(e,l.type,l.stateNode);else l.stateNode=J0(e,u,l.memoizedProps);else n!==u?(n===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):n.count--,u===null?k0(e,l.type,l.stateNode):J0(e,u,l.memoizedProps)):u===null&&l.stateNode!==null&&Zc(l,l.memoizedProps,a.memoizedProps)}break;case 27:Al(t,l),Ol(l),u&512&&(el||a===null||ft(a,a.return)),a!==null&&u&4&&Zc(l,l.memoizedProps,a.memoizedProps);break;case 5:if(Al(t,l),Ol(l),u&512&&(el||a===null||ft(a,a.return)),l.flags&32){e=l.stateNode;try{cu(e,\"\")}catch(z){Q(l,l.return,z)}}u&4&&l.stateNode!=null&&(e=l.memoizedProps,Zc(l,e,a!==null?a.memoizedProps:e)),u&1024&&(Lc=!0);break;case 6:if(Al(t,l),Ol(l),u&4){if(l.stateNode===null)throw Error(b(162));u=l.memoizedProps,a=l.stateNode;try{a.nodeValue=u}catch(z){Q(l,l.return,z)}}break;case 3:if(cn=null,e=at,at=Rn(t.containerInfo),Al(t,l),at=e,Ol(l),u&4&&a!==null&&a.memoizedState.isDehydrated)try{vu(t.containerInfo)}catch(z){Q(l,l.return,z)}Lc&&(Lc=!1,Pd(l));break;case 4:u=at,at=Rn(l.stateNode.containerInfo),Al(t,l),Ol(l),at=u;break;case 12:Al(t,l),Ol(l);break;case 31:Al(t,l),Ol(l),u&4&&(u=l.updateQueue,u!==null&&(l.updateQueue=null,Ze(l,u)));break;case 13:Al(t,l),Ol(l),l.child.flags&8192&&l.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&($n=ql()),u&4&&(u=l.updateQueue,u!==null&&(l.updateQueue=null,Ze(l,u)));break;case 22:e=l.memoizedState!==null;var f=a!==null&&a.memoizedState!==null,o=St,v=el;if(St=o||e,el=v||f,Al(t,l),el=v,St=o,Ol(l),u&8192)l:for(t=l.stateNode,t._visibility=e?t._visibility&-2:t._visibility|1,e&&(a===null||f||St||el||da(l)),a=null,t=l;;){if(t.tag===5||t.tag===26){if(a===null){f=a=t;try{if(n=f.stateNode,e)c=n.style,typeof c.setProperty==\"function\"?c.setProperty(\"display\",\"none\",\"important\"):c.display=\"none\";else{i=f.stateNode;var r=f.memoizedProps.style,m=r!=null&&r.hasOwnProperty(\"display\")?r.display:null;i.style.display=m==null||typeof m==\"boolean\"?\"\":(\"\"+m).trim()}}catch(z){Q(f,f.return,z)}}}else if(t.tag===6){if(a===null){f=t;try{f.stateNode.nodeValue=e?\"\":f.memoizedProps}catch(z){Q(f,f.return,z)}}}else if(t.tag===18){if(a===null){f=t;try{var h=f.stateNode;e?j0(h,!0):j0(f.stateNode,!1)}catch(z){Q(f,f.return,z)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===l)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break l;for(;t.sibling===null;){if(t.return===null||t.return===l)break l;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}u&4&&(u=l.updateQueue,u!==null&&(a=u.retryQueue,a!==null&&(u.retryQueue=null,Ze(l,a))));break;case 19:Al(t,l),Ol(l),u&4&&(u=l.updateQueue,u!==null&&(l.updateQueue=null,Ze(l,u)));break;case 30:break;case 21:break;default:Al(t,l),Ol(l)}}function Ol(l){var t=l.flags;if(t&2){try{for(var a,u=l.return;u!==null;){if(Kd(u)){a=u;break}u=u.return}if(a==null)throw Error(b(160));switch(a.tag){case 27:var e=a.stateNode,n=Vc(l);Mn(l,n,e);break;case 5:var c=a.stateNode;a.flags&32&&(cu(c,\"\"),a.flags&=-33);var i=Vc(l);Mn(l,i,c);break;case 3:case 4:var f=a.stateNode.containerInfo,o=Vc(l);xi(l,o,f);break;default:throw Error(b(161))}}catch(v){Q(l,l.return,v)}l.flags&=-3}t&4096&&(l.flags&=-4097)}function Pd(l){if(l.subtreeFlags&1024)for(l=l.child;l!==null;){var t=l;Pd(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),l=l.sibling}}function rt(l,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)wd(l,t.alternate,t),t=t.sibling}function da(l){for(l=l.child;l!==null;){var t=l;switch(t.tag){case 0:case 11:case 14:case 15:ua(4,t,t.return),da(t);break;case 1:ft(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount==\"function\"&&Vd(t,t.return,a),da(t);break;case 27:Fu(t.stateNode);case 26:case 5:ft(t,t.return),da(t);break;case 22:t.memoizedState===null&&da(t);break;case 30:da(t);break;default:da(t)}l=l.sibling}}function gt(l,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var u=t.alternate,e=l,n=t,c=n.flags;switch(n.tag){case 0:case 11:case 15:gt(e,n,a),pe(4,n);break;case 1:if(gt(e,n,a),u=n,e=u.stateNode,typeof e.componentDidMount==\"function\")try{e.componentDidMount()}catch(o){Q(u,u.return,o)}if(u=n,e=u.updateQueue,e!==null){var i=u.stateNode;try{var f=e.shared.hiddenCallbacks;if(f!==null)for(e.shared.hiddenCallbacks=null,e=0;e<f.length;e++)$s(f[e],i)}catch(o){Q(u,u.return,o)}}a&&c&64&&Zd(n),wu(n,n.return);break;case 27:Jd(n);case 26:case 5:gt(e,n,a),a&&u===null&&c&4&&Ld(n),wu(n,n.return);break;case 12:gt(e,n,a);break;case 31:gt(e,n,a),a&&c&4&&$d(e,n);break;case 13:gt(e,n,a),a&&c&4&&Fd(e,n);break;case 22:n.memoizedState===null&&gt(e,n,a),wu(n,n.return);break;case 30:break;default:gt(e,n,a)}t=t.sibling}}function xf(l,t){var a=null;l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(a=l.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==a&&(l!=null&&l.refCount++,a!=null&&be(a))}function Hf(l,t){l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&be(l))}function tt(l,t,a,u){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)l1(l,t,a,u),t=t.sibling}function l1(l,t,a,u){var e=t.flags;switch(t.tag){case 0:case 11:case 15:tt(l,t,a,u),e&2048&&pe(9,t);break;case 1:tt(l,t,a,u);break;case 3:tt(l,t,a,u),e&2048&&(l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&be(l)));break;case 12:if(e&2048){tt(l,t,a,u),l=t.stateNode;try{var n=t.memoizedProps,c=n.id,i=n.onPostCommit;typeof i==\"function\"&&i(c,t.alternate===null?\"mount\":\"update\",l.passiveEffectDuration,-0)}catch(f){Q(t,t.return,f)}}else tt(l,t,a,u);break;case 31:tt(l,t,a,u);break;case 13:tt(l,t,a,u);break;case 23:break;case 22:n=t.stateNode,c=t.alternate,t.memoizedState!==null?n._visibility&2?tt(l,t,a,u):ku(l,t):n._visibility&2?tt(l,t,a,u):(n._visibility|=2,Ya(l,t,a,u,(t.subtreeFlags&10256)!==0||!1)),e&2048&&xf(c,t);break;case 24:tt(l,t,a,u),e&2048&&Hf(t.alternate,t);break;default:tt(l,t,a,u)}}function Ya(l,t,a,u,e){for(e=e&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var n=l,c=t,i=a,f=u,o=c.flags;switch(c.tag){case 0:case 11:case 15:Ya(n,c,i,f,e),pe(8,c);break;case 23:break;case 22:var v=c.stateNode;c.memoizedState!==null?v._visibility&2?Ya(n,c,i,f,e):ku(n,c):(v._visibility|=2,Ya(n,c,i,f,e)),e&&o&2048&&xf(c.alternate,c);break;case 24:Ya(n,c,i,f,e),e&&o&2048&&Hf(c.alternate,c);break;default:Ya(n,c,i,f,e)}t=t.sibling}}function ku(l,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=l,u=t,e=u.flags;switch(u.tag){case 22:ku(a,u),e&2048&&xf(u.alternate,u);break;case 24:ku(a,u),e&2048&&Hf(u.alternate,u);break;default:ku(a,u)}t=t.sibling}}var Gu=8192;function qa(l,t,a){if(l.subtreeFlags&Gu)for(l=l.child;l!==null;)t1(l,t,a),l=l.sibling}function t1(l,t,a){switch(l.tag){case 26:qa(l,t,a),l.flags&Gu&&l.memoizedState!==null&&Zv(a,at,l.memoizedState,l.memoizedProps);break;case 5:qa(l,t,a);break;case 3:case 4:var u=at;at=Rn(l.stateNode.containerInfo),qa(l,t,a),at=u;break;case 22:l.memoizedState===null&&(u=l.alternate,u!==null&&u.memoizedState!==null?(u=Gu,Gu=16777216,qa(l,t,a),Gu=u):qa(l,t,a));break;default:qa(l,t,a)}}function a1(l){var t=l.alternate;if(t!==null&&(l=t.child,l!==null)){t.child=null;do t=l.sibling,l.sibling=null,l=t;while(l!==null)}}function xu(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var u=t[a];ol=u,e1(u,l)}a1(l)}if(l.subtreeFlags&10256)for(l=l.child;l!==null;)u1(l),l=l.sibling}function u1(l){switch(l.tag){case 0:case 11:case 15:xu(l),l.flags&2048&&ua(9,l,l.return);break;case 3:xu(l);break;case 12:xu(l);break;case 22:var t=l.stateNode;l.memoizedState!==null&&t._visibility&2&&(l.return===null||l.return.tag!==13)?(t._visibility&=-3,en(l)):xu(l);break;default:xu(l)}}function en(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var u=t[a];ol=u,e1(u,l)}a1(l)}for(l=l.child;l!==null;){switch(t=l,t.tag){case 0:case 11:case 15:ua(8,t,t.return),en(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,en(t));break;default:en(t)}l=l.sibling}}function e1(l,t){for(;ol!==null;){var a=ol;switch(a.tag){case 0:case 11:case 15:ua(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var u=a.memoizedState.cachePool.pool;u!=null&&u.refCount++}break;case 24:be(a.memoizedState.cache)}if(u=a.child,u!==null)u.return=a,ol=u;else l:for(a=l;ol!==null;){u=ol;var e=u.sibling,n=u.return;if(kd(u),u===a){ol=null;break l}if(e!==null){e.return=n,ol=e;break l}ol=n}}}var nv={getCacheForType:function(l){var t=rl(nl),a=t.data.get(l);return a===void 0&&(a=l(),t.data.set(l,a)),a},cacheSignal:function(){return rl(nl).controller.signal}},cv=typeof WeakMap==\"function\"?WeakMap:Map,Y=0,V=null,C=null,R=0,X=0,Hl=null,Vt=!1,Su=!1,Cf=!1,Ut=0,I=0,ea=0,ra=0,Rf=0,Bl=0,su=0,Wu=null,_l=null,Hi=!1,$n=0,n1=0,_n=1/0,Nn=null,$t=null,il=0,Ft=null,du=null,Ot=0,Ci=0,Ri=null,c1=null,$u=0,Bi=null;function Xl(){return(Y&2)!==0&&R!==0?R&-R:_.T!==null?qf():hs()}function i1(){if(Bl===0)if((R&536870912)===0||B){var l=He;He<<=1,(He&3932160)===0&&(He=262144),Bl=l}else Bl=536870912;return l=jl.current,l!==null&&(l.flags|=32),Bl}function Nl(l,t,a){(l===V&&(X===2||X===9)||l.cancelPendingCommit!==null)&&(mu(l,0),Lt(l,R,Bl,!1)),he(l,a),((Y&2)===0||l!==V)&&(l===V&&((Y&2)===0&&(ra|=a),I===4&&Lt(l,R,Bl,!1)),dt(l))}function f1(l,t,a){if((Y&6)!==0)throw Error(b(327));var u=!a&&(t&127)===0&&(t&l.expiredLanes)===0||ve(l,t),e=u?ov(l,t):Kc(l,t,!0),n=u;do{if(e===0){Su&&!u&&Lt(l,t,0,!1);break}else{if(a=l.current.alternate,n&&!iv(a)){e=Kc(l,t,!1),n=!1;continue}if(e===2){if(n=t,l.errorRecoveryDisabledLanes&n)var c=0;else c=l.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){t=c;l:{var i=l;e=Wu;var f=i.current.memoizedState.isDehydrated;if(f&&(mu(i,c).flags|=256),c=Kc(i,c,!1),c!==2){if(Cf&&!f){i.errorRecoveryDisabledLanes|=n,ra|=n,e=4;break l}n=_l,_l=e,n!==null&&(_l===null?_l=n:_l.push.apply(_l,n))}e=c}if(n=!1,e!==2)continue}}if(e===1){mu(l,0),Lt(l,t,0,!0);break}l:{switch(u=l,n=e,n){case 0:case 1:throw Error(b(345));case 4:if((t&4194048)!==t)break;case 6:Lt(u,t,Bl,!Vt);break l;case 2:_l=null;break;case 3:case 5:break;default:throw Error(b(329))}if((t&62914560)===t&&(e=$n+300-ql(),10<e)){if(Lt(u,t,Bl,!Vt),Xn(u,0,!0)!==0)break l;Ot=t,u.timeoutHandle=N1(M0.bind(null,u,a,_l,Nn,Hi,t,Bl,ra,su,Vt,n,\"Throttled\",-0,0),e);break l}M0(u,a,_l,Nn,Hi,t,Bl,ra,su,Vt,n,null,-0,0)}}break}while(!0);dt(l)}function M0(l,t,a,u,e,n,c,i,f,o,v,r,m,h){if(l.timeoutHandle=-1,r=t.subtreeFlags,r&8192||(r&16785408)===16785408){r={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zt},t1(t,n,r);var z=(n&62914560)===n?$n-ql():(n&4194048)===n?n1-ql():0;if(z=Vv(r,z),z!==null){Ot=n,l.cancelPendingCommit=z(N0.bind(null,l,t,n,a,u,e,c,i,f,v,r,null,m,h)),Lt(l,n,c,!o);return}}N0(l,t,n,a,u,e,c,i,f)}function iv(l){for(var t=l;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var u=0;u<a.length;u++){var e=a[u],n=e.getSnapshot;e=e.value;try{if(!Ql(n(),e))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Lt(l,t,a,u){t&=~Rf,t&=~ra,l.suspendedLanes|=t,l.pingedLanes&=~t,u&&(l.warmLanes|=t),u=l.expirationTimes;for(var e=t;0<e;){var n=31-Gl(e),c=1<<n;u[n]=-1,e&=~c}a!==0&&ms(l,a,t)}function Fn(){return(Y&6)===0?(ze(0,!1),!1):!0}function Bf(){if(C!==null){if(X===0)var l=C.return;else l=C,Et=Ma=null,pf(l),tu=null,ee=0,l=C;for(;l!==null;)jd(l.alternate,l),l=l.return;C=null}}function mu(l,t){var a=l.timeoutHandle;a!==-1&&(l.timeoutHandle=-1,Ov(a)),a=l.cancelPendingCommit,a!==null&&(l.cancelPendingCommit=null,a()),Ot=0,Bf(),V=l,C=a=Tt(l.current,null),R=t,X=0,Hl=null,Vt=!1,Su=ve(l,t),Cf=!1,su=Bl=Rf=ra=ea=I=0,_l=Wu=null,Hi=!1,(t&8)!==0&&(t|=t&32);var u=l.entangledLanes;if(u!==0)for(l=l.entanglements,u&=t;0<u;){var e=31-Gl(u),n=1<<e;t|=l[e],u&=~n}return Ut=t,Vn(),a}function o1(l,t){D=null,_.H=ce,t===bu||t===Kn?(t=e0(),X=3):t===yf?(t=e0(),X=4):X=t===Df?8:t!==null&&typeof t==\"object\"&&typeof t.then==\"function\"?6:1,Hl=t,C===null&&(I=1,An(l,kl(t,l.current)))}function s1(){var l=jl.current;return l===null?!0:(R&4194048)===R?$l===null:(R&62914560)===R||(R&536870912)!==0?l===$l:!1}function d1(){var l=_.H;return _.H=ce,l===null?ce:l}function m1(){var l=_.A;return _.A=nv,l}function Dn(){I=4,Vt||(R&4194048)!==R&&jl.current!==null||(Su=!0),(ea&134217727)===0&&(ra&134217727)===0||V===null||Lt(V,R,Bl,!1)}function Kc(l,t,a){var u=Y;Y|=2;var e=d1(),n=m1();(V!==l||R!==t)&&(Nn=null,mu(l,t)),t=!1;var c=I;l:do try{if(X!==0&&C!==null){var i=C,f=Hl;switch(X){case 8:Bf(),c=6;break l;case 3:case 2:case 9:case 6:jl.current===null&&(t=!0);var o=X;if(X=0,Hl=null,$a(l,i,f,o),a&&Su){c=0;break l}break;default:o=X,X=0,Hl=null,$a(l,i,f,o)}}fv(),c=I;break}catch(v){o1(l,v)}while(!0);return t&&l.shellSuspendCounter++,Et=Ma=null,Y=u,_.H=e,_.A=n,C===null&&(V=null,R=0,Vn()),c}function fv(){for(;C!==null;)y1(C)}function ov(l,t){var a=Y;Y|=2;var u=d1(),e=m1();V!==l||R!==t?(Nn=null,_n=ql()+500,mu(l,t)):Su=ve(l,t);l:do try{if(X!==0&&C!==null){t=C;var n=Hl;t:switch(X){case 1:X=0,Hl=null,$a(l,t,n,1);break;case 2:case 9:if(u0(n)){X=0,Hl=null,_0(t);break}t=function(){X!==2&&X!==9||V!==l||(X=7),dt(l)},n.then(t,t);break l;case 3:X=7;break l;case 4:X=5;break l;case 7:u0(n)?(X=0,Hl=null,_0(t)):(X=0,Hl=null,$a(l,t,n,7));break;case 5:var c=null;switch(C.tag){case 26:c=C.memoizedState;case 5:case 27:var i=C;if(c?C1(c):i.stateNode.complete){X=0,Hl=null;var f=i.sibling;if(f!==null)C=f;else{var o=i.return;o!==null?(C=o,In(o)):C=null}break t}}X=0,Hl=null,$a(l,t,n,5);break;case 6:X=0,Hl=null,$a(l,t,n,6);break;case 8:Bf(),I=6;break l;default:throw Error(b(462))}}sv();break}catch(v){o1(l,v)}while(!0);return Et=Ma=null,_.H=u,_.A=e,Y=a,C!==null?0:(V=null,R=0,Vn(),I)}function sv(){for(;C!==null&&!Cm();)y1(C)}function y1(l){var t=Qd(l.alternate,l,Ut);l.memoizedProps=l.pendingProps,t===null?In(l):C=t}function _0(l){var t=l,a=t.alternate;switch(t.tag){case 15:case 0:t=p0(a,t,t.pendingProps,t.type,void 0,R);break;case 11:t=p0(a,t,t.pendingProps,t.type.render,t.ref,R);break;case 5:pf(t);default:jd(a,t),t=C=js(t,Ut),t=Qd(a,t,Ut)}l.memoizedProps=l.pendingProps,t===null?In(l):C=t}function $a(l,t,a,u){Et=Ma=null,pf(t),tu=null,ee=0;var e=t.return;try{if(Iy(l,e,t,a,R)){I=1,An(l,kl(a,l.current)),C=null;return}}catch(n){if(e!==null)throw C=e,n;I=1,An(l,kl(a,l.current)),C=null;return}t.flags&32768?(B||u===1?l=!0:Su||(R&536870912)!==0?l=!1:(Vt=l=!0,(u===2||u===9||u===3||u===6)&&(u=jl.current,u!==null&&u.tag===13&&(u.flags|=16384))),v1(t,l)):In(t)}function In(l){var t=l;do{if((t.flags&32768)!==0){v1(t,Vt);return}l=t.return;var a=tv(t.alternate,t,Ut);if(a!==null){C=a;return}if(t=t.sibling,t!==null){C=t;return}C=t=l}while(t!==null);I===0&&(I=5)}function v1(l,t){do{var a=av(l.alternate,l);if(a!==null){a.flags&=32767,C=a;return}if(a=l.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(l=l.sibling,l!==null)){C=l;return}C=l=a}while(l!==null);I=6,C=null}function N0(l,t,a,u,e,n,c,i,f){l.cancelPendingCommit=null;do Pn();while(il!==0);if((Y&6)!==0)throw Error(b(327));if(t!==null){if(t===l.current)throw Error(b(177));if(n=t.lanes|t.childLanes,n|=nf,Vm(l,a,n,c,i,f),l===V&&(C=V=null,R=0),du=t,Ft=l,Ot=a,Ci=n,Ri=e,c1=u,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(l.callbackNode=null,l.callbackPriority=0,vv(yn,function(){return S1(),null})):(l.callbackNode=null,l.callbackPriority=0),u=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||u){u=_.T,_.T=null,e=G.p,G.p=2,c=Y,Y|=4;try{uv(l,t,a)}finally{Y=c,G.p=e,_.T=u}}il=1,h1(),r1(),g1()}}function h1(){if(il===1){il=0;var l=Ft,t=du,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=_.T,_.T=null;var u=G.p;G.p=2;var e=Y;Y|=4;try{Id(t,l);var n=Xi,c=Cs(l.containerInfo),i=n.focusedElem,f=n.selectionRange;if(c!==i&&i&&i.ownerDocument&&Hs(i.ownerDocument.documentElement,i)){if(f!==null&&ef(i)){var o=f.start,v=f.end;if(v===void 0&&(v=o),\"selectionStart\"in i)i.selectionStart=o,i.selectionEnd=Math.min(v,i.value.length);else{var r=i.ownerDocument||document,m=r&&r.defaultView||window;if(m.getSelection){var h=m.getSelection(),z=i.textContent.length,O=Math.min(f.start,z),q=f.end===void 0?O:Math.min(f.end,z);!h.extend&&O>q&&(c=q,q=O,O=c);var d=$o(i,O),s=$o(i,q);if(d&&s&&(h.rangeCount!==1||h.anchorNode!==d.node||h.anchorOffset!==d.offset||h.focusNode!==s.node||h.focusOffset!==s.offset)){var y=r.createRange();y.setStart(d.node,d.offset),h.removeAllRanges(),O>q?(h.addRange(y),h.extend(s.node,s.offset)):(y.setEnd(s.node,s.offset),h.addRange(y))}}}}for(r=[],h=i;h=h.parentNode;)h.nodeType===1&&r.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof i.focus==\"function\"&&i.focus(),i=0;i<r.length;i++){var g=r[i];g.element.scrollLeft=g.left,g.element.scrollTop=g.top}}Yn=!!Gi,Xi=Gi=null}finally{Y=e,G.p=u,_.T=a}}l.current=t,il=2}}function r1(){if(il===2){il=0;var l=Ft,t=du,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=_.T,_.T=null;var u=G.p;G.p=2;var e=Y;Y|=4;try{wd(l,t.alternate,t)}finally{Y=e,G.p=u,_.T=a}}il=3}}function g1(){if(il===4||il===3){il=0,Rm();var l=Ft,t=du,a=Ot,u=c1;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?il=5:(il=0,du=Ft=null,b1(l,l.pendingLanes));var e=l.pendingLanes;if(e===0&&($t=null),Fi(a),t=t.stateNode,Yl&&typeof Yl.onCommitFiberRoot==\"function\")try{Yl.onCommitFiberRoot(ye,t,void 0,(t.current.flags&128)===128)}catch{}if(u!==null){t=_.T,e=G.p,G.p=2,_.T=null;try{for(var n=l.onRecoverableError,c=0;c<u.length;c++){var i=u[c];n(i.value,{componentStack:i.stack})}}finally{_.T=t,G.p=e}}(Ot&3)!==0&&Pn(),dt(l),e=l.pendingLanes,(a&261930)!==0&&(e&42)!==0?l===Bi?$u++:($u=0,Bi=l):$u=0,ze(0,!1)}}function b1(l,t){(l.pooledCacheLanes&=t)===0&&(t=l.pooledCache,t!=null&&(l.pooledCache=null,be(t)))}function Pn(){return h1(),r1(),g1(),S1()}function S1(){if(il!==5)return!1;var l=Ft,t=Ci;Ci=0;var a=Fi(Ot),u=_.T,e=G.p;try{G.p=32>a?32:a,_.T=null,a=Ri,Ri=null;var n=Ft,c=Ot;if(il=0,du=Ft=null,Ot=0,(Y&6)!==0)throw Error(b(331));var i=Y;if(Y|=4,u1(n.current),l1(n,n.current,c,a),Y=i,ze(0,!1),Yl&&typeof Yl.onPostCommitFiberRoot==\"function\")try{Yl.onPostCommitFiberRoot(ye,n)}catch{}return!0}finally{G.p=e,_.T=u,b1(l,t)}}function D0(l,t,a){t=kl(a,t),t=Ni(l.stateNode,t,2),l=Wt(l,t,2),l!==null&&(he(l,2),dt(l))}function Q(l,t,a){if(l.tag===3)D0(l,l,a);else for(;t!==null;){if(t.tag===3){D0(t,l,a);break}else if(t.tag===1){var u=t.stateNode;if(typeof t.type.getDerivedStateFromError==\"function\"||typeof u.componentDidCatch==\"function\"&&($t===null||!$t.has(u))){l=kl(a,l),a=Rd(2),u=Wt(t,a,2),u!==null&&(Bd(a,u,t,l),he(u,2),dt(u));break}}t=t.return}}function Jc(l,t,a){var u=l.pingCache;if(u===null){u=l.pingCache=new cv;var e=new Set;u.set(t,e)}else e=u.get(t),e===void 0&&(e=new Set,u.set(t,e));e.has(a)||(Cf=!0,e.add(a),l=dv.bind(null,l,t,a),t.then(l,l))}function dv(l,t,a){var u=l.pingCache;u!==null&&u.delete(t),l.pingedLanes|=l.suspendedLanes&a,l.warmLanes&=~a,V===l&&(R&a)===a&&(I===4||I===3&&(R&62914560)===R&&300>ql()-$n?(Y&2)===0&&mu(l,0):Rf|=a,su===R&&(su=0)),dt(l)}function p1(l,t){t===0&&(t=ds()),l=Oa(l,t),l!==null&&(he(l,t),dt(l))}function mv(l){var t=l.memoizedState,a=0;t!==null&&(a=t.retryLane),p1(l,a)}function yv(l,t){var a=0;switch(l.tag){case 31:case 13:var u=l.stateNode,e=l.memoizedState;e!==null&&(a=e.retryLane);break;case 19:u=l.stateNode;break;case 22:u=l.stateNode._retryCache;break;default:throw Error(b(314))}u!==null&&u.delete(t),p1(l,a)}function vv(l,t){return Wi(l,t)}var Un=null,Ga=null,qi=!1,xn=!1,wc=!1,Kt=0;function dt(l){l!==Ga&&l.next===null&&(Ga===null?Un=Ga=l:Ga=Ga.next=l),xn=!0,qi||(qi=!0,rv())}function ze(l,t){if(!wc&&xn){wc=!0;do for(var a=!1,u=Un;u!==null;){if(!t)if(l!==0){var e=u.pendingLanes;if(e===0)var n=0;else{var c=u.suspendedLanes,i=u.pingedLanes;n=(1<<31-Gl(42|l)+1)-1,n&=e&~(c&~i),n=n&201326741?n&201326741|1:n?n|2:0}n!==0&&(a=!0,U0(u,n))}else n=R,n=Xn(u,u===V?n:0,u.cancelPendingCommit!==null||u.timeoutHandle!==-1),(n&3)===0||ve(u,n)||(a=!0,U0(u,n));u=u.next}while(a);wc=!1}}function hv(){z1()}function z1(){xn=qi=!1;var l=0;Kt!==0&&Av()&&(l=Kt);for(var t=ql(),a=null,u=Un;u!==null;){var e=u.next,n=E1(u,t);n===0?(u.next=null,a===null?Un=e:a.next=e,e===null&&(Ga=a)):(a=u,(l!==0||(n&3)!==0)&&(xn=!0)),u=e}il!==0&&il!==5||ze(l,!1),Kt!==0&&(Kt=0)}function E1(l,t){for(var a=l.suspendedLanes,u=l.pingedLanes,e=l.expirationTimes,n=l.pendingLanes&-62914561;0<n;){var c=31-Gl(n),i=1<<c,f=e[c];f===-1?((i&a)===0||(i&u)!==0)&&(e[c]=Zm(i,t)):f<=t&&(l.expiredLanes|=i),n&=~i}if(t=V,a=R,a=Xn(l,l===t?a:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),u=l.callbackNode,a===0||l===t&&(X===2||X===9)||l.cancelPendingCommit!==null)return u!==null&&u!==null&&Ec(u),l.callbackNode=null,l.callbackPriority=0;if((a&3)===0||ve(l,a)){if(t=a&-a,t===l.callbackPriority)return t;switch(u!==null&&Ec(u),Fi(a)){case 2:case 8:a=os;break;case 32:a=yn;break;case 268435456:a=ss;break;default:a=yn}return u=T1.bind(null,l),a=Wi(a,u),l.callbackPriority=t,l.callbackNode=a,t}return u!==null&&u!==null&&Ec(u),l.callbackPriority=2,l.callbackNode=null,2}function T1(l,t){if(il!==0&&il!==5)return l.callbackNode=null,l.callbackPriority=0,null;var a=l.callbackNode;if(Pn()&&l.callbackNode!==a)return null;var u=R;return u=Xn(l,l===V?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),u===0?null:(f1(l,u,t),E1(l,ql()),l.callbackNode!=null&&l.callbackNode===a?T1.bind(null,l):null)}function U0(l,t){if(Pn())return null;f1(l,t,!0)}function rv(){Mv(function(){(Y&6)!==0?Wi(fs,hv):z1()})}function qf(){if(Kt===0){var l=iu;l===0&&(l=xe,xe<<=1,(xe&261888)===0&&(xe=256)),Kt=l}return Kt}function x0(l){return l==null||typeof l==\"symbol\"||typeof l==\"boolean\"?null:typeof l==\"function\"?l:We(\"\"+l)}function H0(l,t){var a=t.ownerDocument.createElement(\"input\");return a.name=t.name,a.value=t.value,l.id&&a.setAttribute(\"form\",l.id),t.parentNode.insertBefore(a,t),l=new FormData(l),a.parentNode.removeChild(a),l}function gv(l,t,a,u,e){if(t===\"submit\"&&a&&a.stateNode===e){var n=x0((e[Dl]||null).action),c=u.submitter;c&&(t=(t=c[Dl]||null)?x0(t.formAction):c.getAttribute(\"formAction\"),t!==null&&(n=t,c=null));var i=new Qn(\"action\",\"action\",null,u,e);l.push({event:i,listeners:[{instance:null,listener:function(){if(u.defaultPrevented){if(Kt!==0){var f=c?H0(e,c):new FormData(e);Mi(a,{pending:!0,data:f,method:e.method,action:n},null,f)}}else typeof n==\"function\"&&(i.preventDefault(),f=c?H0(e,c):new FormData(e),Mi(a,{pending:!0,data:f,method:e.method,action:n},n,f))},currentTarget:e}]})}}for(Ve=0;Ve<vi.length;Ve++)Le=vi[Ve],C0=Le.toLowerCase(),R0=Le[0].toUpperCase()+Le.slice(1),ut(C0,\"on\"+R0);var Le,C0,R0,Ve;ut(Bs,\"onAnimationEnd\");ut(qs,\"onAnimationIteration\");ut(Ys,\"onAnimationStart\");ut(\"dblclick\",\"onDoubleClick\");ut(\"focusin\",\"onFocus\");ut(\"focusout\",\"onBlur\");ut(By,\"onTransitionRun\");ut(qy,\"onTransitionStart\");ut(Yy,\"onTransitionCancel\");ut(Gs,\"onTransitionEnd\");nu(\"onMouseEnter\",[\"mouseout\",\"mouseover\"]);nu(\"onMouseLeave\",[\"mouseout\",\"mouseover\"]);nu(\"onPointerEnter\",[\"pointerout\",\"pointerover\"]);nu(\"onPointerLeave\",[\"pointerout\",\"pointerover\"]);Ea(\"onChange\",\"change click focusin focusout input keydown keyup selectionchange\".split(\" \"));Ea(\"onSelect\",\"focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange\".split(\" \"));Ea(\"onBeforeInput\",[\"compositionend\",\"keypress\",\"textInput\",\"paste\"]);Ea(\"onCompositionEnd\",\"compositionend focusout keydown keypress keyup mousedown\".split(\" \"));Ea(\"onCompositionStart\",\"compositionstart focusout keydown keypress keyup mousedown\".split(\" \"));Ea(\"onCompositionUpdate\",\"compositionupdate focusout keydown keypress keyup mousedown\".split(\" \"));var ie=\"abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting\".split(\" \"),bv=new Set(\"beforetoggle cancel close invalid load scroll scrollend toggle\".split(\" \").concat(ie));function A1(l,t){t=(t&4)!==0;for(var a=0;a<l.length;a++){var u=l[a],e=u.event;u=u.listeners;l:{var n=void 0;if(t)for(var c=u.length-1;0<=c;c--){var i=u[c],f=i.instance,o=i.currentTarget;if(i=i.listener,f!==n&&e.isPropagationStopped())break l;n=i,e.currentTarget=o;try{n(e)}catch(v){hn(v)}e.currentTarget=null,n=f}else for(c=0;c<u.length;c++){if(i=u[c],f=i.instance,o=i.currentTarget,i=i.listener,f!==n&&e.isPropagationStopped())break l;n=i,e.currentTarget=o;try{n(e)}catch(v){hn(v)}e.currentTarget=null,n=f}}}}function H(l,t){var a=t[ci];a===void 0&&(a=t[ci]=new Set);var u=l+\"__bubble\";a.has(u)||(O1(t,l,2,!1),a.add(u))}function kc(l,t,a){var u=0;t&&(u|=4),O1(a,l,u,t)}var Ke=\"_reactListening\"+Math.random().toString(36).slice(2);function Yf(l){if(!l[Ke]){l[Ke]=!0,rs.forEach(function(a){a!==\"selectionchange\"&&(bv.has(a)||kc(a,!1,l),kc(a,!0,l))});var t=l.nodeType===9?l:l.ownerDocument;t===null||t[Ke]||(t[Ke]=!0,kc(\"selectionchange\",!1,t))}}function O1(l,t,a,u){switch(G1(t)){case 2:var e=Jv;break;case 8:e=wv;break;default:e=jf}a=e.bind(null,t,a,l),e=void 0,!di||t!==\"touchstart\"&&t!==\"touchmove\"&&t!==\"wheel\"||(e=!0),u?e!==void 0?l.addEventListener(t,a,{capture:!0,passive:e}):l.addEventListener(t,a,!0):e!==void 0?l.addEventListener(t,a,{passive:e}):l.addEventListener(t,a,!1)}function Wc(l,t,a,u,e){var n=u;if((t&1)===0&&(t&2)===0&&u!==null)l:for(;;){if(u===null)return;var c=u.tag;if(c===3||c===4){var i=u.stateNode.containerInfo;if(i===e)break;if(c===4)for(c=u.return;c!==null;){var f=c.tag;if((f===3||f===4)&&c.stateNode.containerInfo===e)return;c=c.return}for(;i!==null;){if(c=ja(i),c===null)return;if(f=c.tag,f===5||f===6||f===26||f===27){u=n=c;continue l}i=i.parentNode}}u=u.return}As(function(){var o=n,v=lf(a),r=[];l:{var m=Xs.get(l);if(m!==void 0){var h=Qn,z=l;switch(l){case\"keypress\":if(Fe(a)===0)break l;case\"keydown\":case\"keyup\":h=yy;break;case\"focusin\":z=\"focus\",h=_c;break;case\"focusout\":z=\"blur\",h=_c;break;case\"beforeblur\":case\"afterblur\":h=_c;break;case\"click\":if(a.button===2)break l;case\"auxclick\":case\"dblclick\":case\"mousedown\":case\"mousemove\":case\"mouseup\":case\"mouseout\":case\"mouseover\":case\"contextmenu\":h=jo;break;case\"drag\":case\"dragend\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"dragstart\":case\"drop\":h=ty;break;case\"touchcancel\":case\"touchend\":case\"touchmove\":case\"touchstart\":h=ry;break;case Bs:case qs:case Ys:h=ey;break;case Gs:h=by;break;case\"scroll\":case\"scrollend\":h=Pm;break;case\"wheel\":h=py;break;case\"copy\":case\"cut\":case\"paste\":h=cy;break;case\"gotpointercapture\":case\"lostpointercapture\":case\"pointercancel\":case\"pointerdown\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"pointerup\":h=Vo;break;case\"toggle\":case\"beforetoggle\":h=Ey}var O=(t&4)!==0,q=!O&&(l===\"scroll\"||l===\"scrollend\"),d=O?m!==null?m+\"Capture\":null:m;O=[];for(var s=o,y;s!==null;){var g=s;if(y=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||y===null||d===null||(g=Pu(s,d),g!=null&&O.push(fe(s,g,y))),q)break;s=s.return}0<O.length&&(m=new h(m,z,null,a,v),r.push({event:m,listeners:O}))}}if((t&7)===0){l:{if(m=l===\"mouseover\"||l===\"pointerover\",h=l===\"mouseout\"||l===\"pointerout\",m&&a!==si&&(z=a.relatedTarget||a.fromElement)&&(ja(z)||z[hu]))break l;if((h||m)&&(m=v.window===v?v:(m=v.ownerDocument)?m.defaultView||m.parentWindow:window,h?(z=a.relatedTarget||a.toElement,h=o,z=z?ja(z):null,z!==null&&(q=me(z),O=z.tag,z!==q||O!==5&&O!==27&&O!==6)&&(z=null)):(h=null,z=o),h!==z)){if(O=jo,g=\"onMouseLeave\",d=\"onMouseEnter\",s=\"mouse\",(l===\"pointerout\"||l===\"pointerover\")&&(O=Vo,g=\"onPointerLeave\",d=\"onPointerEnter\",s=\"pointer\"),q=h==null?m:qu(h),y=z==null?m:qu(z),m=new O(g,s+\"leave\",h,a,v),m.target=q,m.relatedTarget=y,g=null,ja(v)===o&&(O=new O(d,s+\"enter\",z,a,v),O.target=y,O.relatedTarget=q,g=O),q=g,h&&z)t:{for(O=Sv,d=h,s=z,y=0,g=d;g;g=O(g))y++;g=0;for(var A=s;A;A=O(A))g++;for(;0<y-g;)d=O(d),y--;for(;0<g-y;)s=O(s),g--;for(;y--;){if(d===s||s!==null&&d===s.alternate){O=d;break t}d=O(d),s=O(s)}O=null}else O=null;h!==null&&B0(r,m,h,O,!1),z!==null&&q!==null&&B0(r,q,z,O,!0)}}l:{if(m=o?qu(o):window,h=m.nodeName&&m.nodeName.toLowerCase(),h===\"select\"||h===\"input\"&&m.type===\"file\")var x=wo;else if(Jo(m))if(Us)x=Hy;else{x=Uy;var E=Dy}else h=m.nodeName,!h||h.toLowerCase()!==\"input\"||m.type!==\"checkbox\"&&m.type!==\"radio\"?o&&Pi(o.elementType)&&(x=wo):x=xy;if(x&&(x=x(l,o))){Ds(r,x,a,v);break l}E&&E(l,m,o),l===\"focusout\"&&o&&m.type===\"number\"&&o.memoizedProps.value!=null&&oi(m,\"number\",m.value)}switch(E=o?qu(o):window,l){case\"focusin\":(Jo(E)||E.contentEditable===\"true\")&&(La=E,mi=o,ju=null);break;case\"focusout\":ju=mi=La=null;break;case\"mousedown\":yi=!0;break;case\"contextmenu\":case\"mouseup\":case\"dragend\":yi=!1,Fo(r,a,v);break;case\"selectionchange\":if(Ry)break;case\"keydown\":case\"keyup\":Fo(r,a,v)}var p;if(uf)l:{switch(l){case\"compositionstart\":var T=\"onCompositionStart\";break l;case\"compositionend\":T=\"onCompositionEnd\";break l;case\"compositionupdate\":T=\"onCompositionUpdate\";break l}T=void 0}else Va?_s(l,a)&&(T=\"onCompositionEnd\"):l===\"keydown\"&&a.keyCode===229&&(T=\"onCompositionStart\");T&&(Ms&&a.locale!==\"ko\"&&(Va||T!==\"onCompositionStart\"?T===\"onCompositionEnd\"&&Va&&(p=Os()):(Zt=v,tf=\"value\"in Zt?Zt.value:Zt.textContent,Va=!0)),E=Hn(o,T),0<E.length&&(T=new Zo(T,l,null,a,v),r.push({event:T,listeners:E}),p?T.data=p:(p=Ns(a),p!==null&&(T.data=p)))),(p=Ay?Oy(l,a):My(l,a))&&(T=Hn(o,\"onBeforeInput\"),0<T.length&&(E=new Zo(\"onBeforeInput\",\"beforeinput\",null,a,v),r.push({event:E,listeners:T}),E.data=p)),gv(r,l,o,a,v)}A1(r,t)})}function fe(l,t,a){return{instance:l,listener:t,currentTarget:a}}function Hn(l,t){for(var a=t+\"Capture\",u=[];l!==null;){var e=l,n=e.stateNode;if(e=e.tag,e!==5&&e!==26&&e!==27||n===null||(e=Pu(l,a),e!=null&&u.unshift(fe(l,e,n)),e=Pu(l,t),e!=null&&u.push(fe(l,e,n))),l.tag===3)return u;l=l.return}return[]}function Sv(l){if(l===null)return null;do l=l.return;while(l&&l.tag!==5&&l.tag!==27);return l||null}function B0(l,t,a,u,e){for(var n=t._reactName,c=[];a!==null&&a!==u;){var i=a,f=i.alternate,o=i.stateNode;if(i=i.tag,f!==null&&f===u)break;i!==5&&i!==26&&i!==27||o===null||(f=o,e?(o=Pu(a,n),o!=null&&c.unshift(fe(a,o,f))):e||(o=Pu(a,n),o!=null&&c.push(fe(a,o,f)))),a=a.return}c.length!==0&&l.push({event:t,listeners:c})}var pv=/\\r\\n?/g,zv=/\\u0000|\\uFFFD/g;function q0(l){return(typeof l==\"string\"?l:\"\"+l).replace(pv,`\n`).replace(zv,\"\")}function M1(l,t){return t=q0(t),q0(l)===t}function j(l,t,a,u,e,n){switch(a){case\"children\":typeof u==\"string\"?t===\"body\"||t===\"textarea\"&&u===\"\"||cu(l,u):(typeof u==\"number\"||typeof u==\"bigint\")&&t!==\"body\"&&cu(l,\"\"+u);break;case\"className\":Re(l,\"class\",u);break;case\"tabIndex\":Re(l,\"tabindex\",u);break;case\"dir\":case\"role\":case\"viewBox\":case\"width\":case\"height\":Re(l,a,u);break;case\"style\":Ts(l,u,n);break;case\"data\":if(t!==\"object\"){Re(l,\"data\",u);break}case\"src\":case\"href\":if(u===\"\"&&(t!==\"a\"||a!==\"href\")){l.removeAttribute(a);break}if(u==null||typeof u==\"function\"||typeof u==\"symbol\"||typeof u==\"boolean\"){l.removeAttribute(a);break}u=We(\"\"+u),l.setAttribute(a,u);break;case\"action\":case\"formAction\":if(typeof u==\"function\"){l.setAttribute(a,\"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')\");break}else typeof n==\"function\"&&(a===\"formAction\"?(t!==\"input\"&&j(l,t,\"name\",e.name,e,null),j(l,t,\"formEncType\",e.formEncType,e,null),j(l,t,\"formMethod\",e.formMethod,e,null),j(l,t,\"formTarget\",e.formTarget,e,null)):(j(l,t,\"encType\",e.encType,e,null),j(l,t,\"method\",e.method,e,null),j(l,t,\"target\",e.target,e,null)));if(u==null||typeof u==\"symbol\"||typeof u==\"boolean\"){l.removeAttribute(a);break}u=We(\"\"+u),l.setAttribute(a,u);break;case\"onClick\":u!=null&&(l.onclick=zt);break;case\"onScroll\":u!=null&&H(\"scroll\",l);break;case\"onScrollEnd\":u!=null&&H(\"scrollend\",l);break;case\"dangerouslySetInnerHTML\":if(u!=null){if(typeof u!=\"object\"||!(\"__html\"in u))throw Error(b(61));if(a=u.__html,a!=null){if(e.children!=null)throw Error(b(60));l.innerHTML=a}}break;case\"multiple\":l.multiple=u&&typeof u!=\"function\"&&typeof u!=\"symbol\";break;case\"muted\":l.muted=u&&typeof u!=\"function\"&&typeof u!=\"symbol\";break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"defaultValue\":case\"defaultChecked\":case\"innerHTML\":case\"ref\":break;case\"autoFocus\":break;case\"xlinkHref\":if(u==null||typeof u==\"function\"||typeof u==\"boolean\"||typeof u==\"symbol\"){l.removeAttribute(\"xlink:href\");break}a=We(\"\"+u),l.setAttributeNS(\"http://www.w3.org/1999/xlink\",\"xlink:href\",a);break;case\"contentEditable\":case\"spellCheck\":case\"draggable\":case\"value\":case\"autoReverse\":case\"externalResourcesRequired\":case\"focusable\":case\"preserveAlpha\":u!=null&&typeof u!=\"function\"&&typeof u!=\"symbol\"?l.setAttribute(a,\"\"+u):l.removeAttribute(a);break;case\"inert\":case\"allowFullScreen\":case\"async\":case\"autoPlay\":case\"controls\":case\"default\":case\"defer\":case\"disabled\":case\"disablePictureInPicture\":case\"disableRemotePlayback\":case\"formNoValidate\":case\"hidden\":case\"loop\":case\"noModule\":case\"noValidate\":case\"open\":case\"playsInline\":case\"readOnly\":case\"required\":case\"reversed\":case\"scoped\":case\"seamless\":case\"itemScope\":u&&typeof u!=\"function\"&&typeof u!=\"symbol\"?l.setAttribute(a,\"\"):l.removeAttribute(a);break;case\"capture\":case\"download\":u===!0?l.setAttribute(a,\"\"):u!==!1&&u!=null&&typeof u!=\"function\"&&typeof u!=\"symbol\"?l.setAttribute(a,u):l.removeAttribute(a);break;case\"cols\":case\"rows\":case\"size\":case\"span\":u!=null&&typeof u!=\"function\"&&typeof u!=\"symbol\"&&!isNaN(u)&&1<=u?l.setAttribute(a,u):l.removeAttribute(a);break;case\"rowSpan\":case\"start\":u==null||typeof u==\"function\"||typeof u==\"symbol\"||isNaN(u)?l.removeAttribute(a):l.setAttribute(a,u);break;case\"popover\":H(\"beforetoggle\",l),H(\"toggle\",l),ke(l,\"popover\",u);break;case\"xlinkActuate\":yt(l,\"http://www.w3.org/1999/xlink\",\"xlink:actuate\",u);break;case\"xlinkArcrole\":yt(l,\"http://www.w3.org/1999/xlink\",\"xlink:arcrole\",u);break;case\"xlinkRole\":yt(l,\"http://www.w3.org/1999/xlink\",\"xlink:role\",u);break;case\"xlinkShow\":yt(l,\"http://www.w3.org/1999/xlink\",\"xlink:show\",u);break;case\"xlinkTitle\":yt(l,\"http://www.w3.org/1999/xlink\",\"xlink:title\",u);break;case\"xlinkType\":yt(l,\"http://www.w3.org/1999/xlink\",\"xlink:type\",u);break;case\"xmlBase\":yt(l,\"http://www.w3.org/XML/1998/namespace\",\"xml:base\",u);break;case\"xmlLang\":yt(l,\"http://www.w3.org/XML/1998/namespace\",\"xml:lang\",u);break;case\"xmlSpace\":yt(l,\"http://www.w3.org/XML/1998/namespace\",\"xml:space\",u);break;case\"is\":ke(l,\"is\",u);break;case\"innerText\":case\"textContent\":break;default:(!(2<a.length)||a[0]!==\"o\"&&a[0]!==\"O\"||a[1]!==\"n\"&&a[1]!==\"N\")&&(a=Fm.get(a)||a,ke(l,a,u))}}function Yi(l,t,a,u,e,n){switch(a){case\"style\":Ts(l,u,n);break;case\"dangerouslySetInnerHTML\":if(u!=null){if(typeof u!=\"object\"||!(\"__html\"in u))throw Error(b(61));if(a=u.__html,a!=null){if(e.children!=null)throw Error(b(60));l.innerHTML=a}}break;case\"children\":typeof u==\"string\"?cu(l,u):(typeof u==\"number\"||typeof u==\"bigint\")&&cu(l,\"\"+u);break;case\"onScroll\":u!=null&&H(\"scroll\",l);break;case\"onScrollEnd\":u!=null&&H(\"scrollend\",l);break;case\"onClick\":u!=null&&(l.onclick=zt);break;case\"suppressContentEditableWarning\":case\"suppressHydrationWarning\":case\"innerHTML\":case\"ref\":break;case\"innerText\":case\"textContent\":break;default:if(!gs.hasOwnProperty(a))l:{if(a[0]===\"o\"&&a[1]===\"n\"&&(e=a.endsWith(\"Capture\"),t=a.slice(2,e?a.length-7:void 0),n=l[Dl]||null,n=n!=null?n[a]:null,typeof n==\"function\"&&l.removeEventListener(t,n,e),typeof u==\"function\")){typeof n!=\"function\"&&n!==null&&(a in l?l[a]=null:l.hasAttribute(a)&&l.removeAttribute(a)),l.addEventListener(t,u,e);break l}a in l?l[a]=u:u===!0?l.setAttribute(a,\"\"):ke(l,a,u)}}}function gl(l,t,a){switch(t){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"img\":H(\"error\",l),H(\"load\",l);var u=!1,e=!1,n;for(n in a)if(a.hasOwnProperty(n)){var c=a[n];if(c!=null)switch(n){case\"src\":u=!0;break;case\"srcSet\":e=!0;break;case\"children\":case\"dangerouslySetInnerHTML\":throw Error(b(137,t));default:j(l,t,n,c,a,null)}}e&&j(l,t,\"srcSet\",a.srcSet,a,null),u&&j(l,t,\"src\",a.src,a,null);return;case\"input\":H(\"invalid\",l);var i=n=c=e=null,f=null,o=null;for(u in a)if(a.hasOwnProperty(u)){var v=a[u];if(v!=null)switch(u){case\"name\":e=v;break;case\"type\":c=v;break;case\"checked\":f=v;break;case\"defaultChecked\":o=v;break;case\"value\":n=v;break;case\"defaultValue\":i=v;break;case\"children\":case\"dangerouslySetInnerHTML\":if(v!=null)throw Error(b(137,t));break;default:j(l,t,u,v,a,null)}}ps(l,n,i,f,o,c,e,!1);return;case\"select\":H(\"invalid\",l),u=c=n=null;for(e in a)if(a.hasOwnProperty(e)&&(i=a[e],i!=null))switch(e){case\"value\":n=i;break;case\"defaultValue\":c=i;break;case\"multiple\":u=i;default:j(l,t,e,i,a,null)}t=n,a=c,l.multiple=!!u,t!=null?Ia(l,!!u,t,!1):a!=null&&Ia(l,!!u,a,!0);return;case\"textarea\":H(\"invalid\",l),n=e=u=null;for(c in a)if(a.hasOwnProperty(c)&&(i=a[c],i!=null))switch(c){case\"value\":u=i;break;case\"defaultValue\":e=i;break;case\"children\":n=i;break;case\"dangerouslySetInnerHTML\":if(i!=null)throw Error(b(91));break;default:j(l,t,c,i,a,null)}Es(l,u,e,n);return;case\"option\":for(f in a)a.hasOwnProperty(f)&&(u=a[f],u!=null)&&(f===\"selected\"?l.selected=u&&typeof u!=\"function\"&&typeof u!=\"symbol\":j(l,t,f,u,a,null));return;case\"dialog\":H(\"beforetoggle\",l),H(\"toggle\",l),H(\"cancel\",l),H(\"close\",l);break;case\"iframe\":case\"object\":H(\"load\",l);break;case\"video\":case\"audio\":for(u=0;u<ie.length;u++)H(ie[u],l);break;case\"image\":H(\"error\",l),H(\"load\",l);break;case\"details\":H(\"toggle\",l);break;case\"embed\":case\"source\":case\"link\":H(\"error\",l),H(\"load\",l);case\"area\":case\"base\":case\"br\":case\"col\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"track\":case\"wbr\":case\"menuitem\":for(o in a)if(a.hasOwnProperty(o)&&(u=a[o],u!=null))switch(o){case\"children\":case\"dangerouslySetInnerHTML\":throw Error(b(137,t));default:j(l,t,o,u,a,null)}return;default:if(Pi(t)){for(v in a)a.hasOwnProperty(v)&&(u=a[v],u!==void 0&&Yi(l,t,v,u,a,void 0));return}}for(i in a)a.hasOwnProperty(i)&&(u=a[i],u!=null&&j(l,t,i,u,a,null))}function Ev(l,t,a,u){switch(t){case\"div\":case\"span\":case\"svg\":case\"path\":case\"a\":case\"g\":case\"p\":case\"li\":break;case\"input\":var e=null,n=null,c=null,i=null,f=null,o=null,v=null;for(h in a){var r=a[h];if(a.hasOwnProperty(h)&&r!=null)switch(h){case\"checked\":break;case\"value\":break;case\"defaultValue\":f=r;default:u.hasOwnProperty(h)||j(l,t,h,null,u,r)}}for(var m in u){var h=u[m];if(r=a[m],u.hasOwnProperty(m)&&(h!=null||r!=null))switch(m){case\"type\":n=h;break;case\"name\":e=h;break;case\"checked\":o=h;break;case\"defaultChecked\":v=h;break;case\"value\":c=h;break;case\"defaultValue\":i=h;break;case\"children\":case\"dangerouslySetInnerHTML\":if(h!=null)throw Error(b(137,t));break;default:h!==r&&j(l,t,m,h,u,r)}}fi(l,c,i,f,o,v,n,e);return;case\"select\":h=c=i=m=null;for(n in a)if(f=a[n],a.hasOwnProperty(n)&&f!=null)switch(n){case\"value\":break;case\"multiple\":h=f;default:u.hasOwnProperty(n)||j(l,t,n,null,u,f)}for(e in u)if(n=u[e],f=a[e],u.hasOwnProperty(e)&&(n!=null||f!=null))switch(e){case\"value\":m=n;break;case\"defaultValue\":i=n;break;case\"multiple\":c=n;default:n!==f&&j(l,t,e,n,u,f)}t=i,a=c,u=h,m!=null?Ia(l,!!a,m,!1):!!u!=!!a&&(t!=null?Ia(l,!!a,t,!0):Ia(l,!!a,a?[]:\"\",!1));return;case\"textarea\":h=m=null;for(i in a)if(e=a[i],a.hasOwnProperty(i)&&e!=null&&!u.hasOwnProperty(i))switch(i){case\"value\":break;case\"children\":break;default:j(l,t,i,null,u,e)}for(c in u)if(e=u[c],n=a[c],u.hasOwnProperty(c)&&(e!=null||n!=null))switch(c){case\"value\":m=e;break;case\"defaultValue\":h=e;break;case\"children\":break;case\"dangerouslySetInnerHTML\":if(e!=null)throw Error(b(91));break;default:e!==n&&j(l,t,c,e,u,n)}zs(l,m,h);return;case\"option\":for(var z in a)m=a[z],a.hasOwnProperty(z)&&m!=null&&!u.hasOwnProperty(z)&&(z===\"selected\"?l.selected=!1:j(l,t,z,null,u,m));for(f in u)m=u[f],h=a[f],u.hasOwnProperty(f)&&m!==h&&(m!=null||h!=null)&&(f===\"selected\"?l.selected=m&&typeof m!=\"function\"&&typeof m!=\"symbol\":j(l,t,f,m,u,h));return;case\"img\":case\"link\":case\"area\":case\"base\":case\"br\":case\"col\":case\"embed\":case\"hr\":case\"keygen\":case\"meta\":case\"param\":case\"source\":case\"track\":case\"wbr\":case\"menuitem\":for(var O in a)m=a[O],a.hasOwnProperty(O)&&m!=null&&!u.hasOwnProperty(O)&&j(l,t,O,null,u,m);for(o in u)if(m=u[o],h=a[o],u.hasOwnProperty(o)&&m!==h&&(m!=null||h!=null))switch(o){case\"children\":case\"dangerouslySetInnerHTML\":if(m!=null)throw Error(b(137,t));break;default:j(l,t,o,m,u,h)}return;default:if(Pi(t)){for(var q in a)m=a[q],a.hasOwnProperty(q)&&m!==void 0&&!u.hasOwnProperty(q)&&Yi(l,t,q,void 0,u,m);for(v in u)m=u[v],h=a[v],!u.hasOwnProperty(v)||m===h||m===void 0&&h===void 0||Yi(l,t,v,m,u,h);return}}for(var d in a)m=a[d],a.hasOwnProperty(d)&&m!=null&&!u.hasOwnProperty(d)&&j(l,t,d,null,u,m);for(r in u)m=u[r],h=a[r],!u.hasOwnProperty(r)||m===h||m==null&&h==null||j(l,t,r,m,u,h)}function Y0(l){switch(l){case\"css\":case\"script\":case\"font\":case\"img\":case\"image\":case\"input\":case\"link\":return!0;default:return!1}}function Tv(){if(typeof performance.getEntriesByType==\"function\"){for(var l=0,t=0,a=performance.getEntriesByType(\"resource\"),u=0;u<a.length;u++){var e=a[u],n=e.transferSize,c=e.initiatorType,i=e.duration;if(n&&i&&Y0(c)){for(c=0,i=e.responseEnd,u+=1;u<a.length;u++){var f=a[u],o=f.startTime;if(o>i)break;var v=f.transferSize,r=f.initiatorType;v&&Y0(r)&&(f=f.responseEnd,c+=v*(f<i?1:(i-o)/(f-o)))}if(--u,t+=8*(n+c)/(e.duration/1e3),l++,10<l)break}}if(0<l)return t/l/1e6}return navigator.connection&&(l=navigator.connection.downlink,typeof l==\"number\")?l:5}var Gi=null,Xi=null;function Cn(l){return l.nodeType===9?l:l.ownerDocument}function G0(l){switch(l){case\"http://www.w3.org/2000/svg\":return 1;case\"http://www.w3.org/1998/Math/MathML\":return 2;default:return 0}}function _1(l,t){if(l===0)switch(t){case\"svg\":return 1;case\"math\":return 2;default:return 0}return l===1&&t===\"foreignObject\"?0:l}function Qi(l,t){return l===\"textarea\"||l===\"noscript\"||typeof t.children==\"string\"||typeof t.children==\"number\"||typeof t.children==\"bigint\"||typeof t.dangerouslySetInnerHTML==\"object\"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var $c=null;function Av(){var l=window.event;return l&&l.type===\"popstate\"?l===$c?!1:($c=l,!0):($c=null,!1)}var N1=typeof setTimeout==\"function\"?setTimeout:void 0,Ov=typeof clearTimeout==\"function\"?clearTimeout:void 0,X0=typeof Promise==\"function\"?Promise:void 0,Mv=typeof queueMicrotask==\"function\"?queueMicrotask:typeof X0<\"u\"?function(l){return X0.resolve(null).then(l).catch(_v)}:N1;function _v(l){setTimeout(function(){throw l})}function ca(l){return l===\"head\"}function Q0(l,t){var a=t,u=0;do{var e=a.nextSibling;if(l.removeChild(a),e&&e.nodeType===8)if(a=e.data,a===\"/$\"||a===\"/&\"){if(u===0){l.removeChild(e),vu(t);return}u--}else if(a===\"$\"||a===\"$?\"||a===\"$~\"||a===\"$!\"||a===\"&\")u++;else if(a===\"html\")Fu(l.ownerDocument.documentElement);else if(a===\"head\"){a=l.ownerDocument.head,Fu(a);for(var n=a.firstChild;n;){var c=n.nextSibling,i=n.nodeName;n[re]||i===\"SCRIPT\"||i===\"STYLE\"||i===\"LINK\"&&n.rel.toLowerCase()===\"stylesheet\"||a.removeChild(n),n=c}}else a===\"body\"&&Fu(l.ownerDocument.body);a=e}while(a);vu(t)}function j0(l,t){var a=l;l=0;do{var u=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display=\"none\"):(a.style.display=a._stashedDisplay||\"\",a.getAttribute(\"style\")===\"\"&&a.removeAttribute(\"style\")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=\"\"):a.nodeValue=a._stashedText||\"\"),u&&u.nodeType===8)if(a=u.data,a===\"/$\"){if(l===0)break;l--}else a!==\"$\"&&a!==\"$?\"&&a!==\"$~\"&&a!==\"$!\"||l++;a=u}while(a)}function ji(l){var t=l.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case\"HTML\":case\"HEAD\":case\"BODY\":ji(a),Ii(a);continue;case\"SCRIPT\":case\"STYLE\":continue;case\"LINK\":if(a.rel.toLowerCase()===\"stylesheet\")continue}l.removeChild(a)}}function Nv(l,t,a,u){for(;l.nodeType===1;){var e=a;if(l.nodeName.toLowerCase()!==t.toLowerCase()){if(!u&&(l.nodeName!==\"INPUT\"||l.type!==\"hidden\"))break}else if(u){if(!l[re])switch(t){case\"meta\":if(!l.hasAttribute(\"itemprop\"))break;return l;case\"link\":if(n=l.getAttribute(\"rel\"),n===\"stylesheet\"&&l.hasAttribute(\"data-precedence\"))break;if(n!==e.rel||l.getAttribute(\"href\")!==(e.href==null||e.href===\"\"?null:e.href)||l.getAttribute(\"crossorigin\")!==(e.crossOrigin==null?null:e.crossOrigin)||l.getAttribute(\"title\")!==(e.title==null?null:e.title))break;return l;case\"style\":if(l.hasAttribute(\"data-precedence\"))break;return l;case\"script\":if(n=l.getAttribute(\"src\"),(n!==(e.src==null?null:e.src)||l.getAttribute(\"type\")!==(e.type==null?null:e.type)||l.getAttribute(\"crossorigin\")!==(e.crossOrigin==null?null:e.crossOrigin))&&n&&l.hasAttribute(\"async\")&&!l.hasAttribute(\"itemprop\"))break;return l;default:return l}}else if(t===\"input\"&&l.type===\"hidden\"){var n=e.name==null?null:\"\"+e.name;if(e.type===\"hidden\"&&l.getAttribute(\"name\")===n)return l}else return l;if(l=Fl(l.nextSibling),l===null)break}return null}function Dv(l,t,a){if(t===\"\")return null;for(;l.nodeType!==3;)if((l.nodeType!==1||l.nodeName!==\"INPUT\"||l.type!==\"hidden\")&&!a||(l=Fl(l.nextSibling),l===null))return null;return l}function D1(l,t){for(;l.nodeType!==8;)if((l.nodeType!==1||l.nodeName!==\"INPUT\"||l.type!==\"hidden\")&&!t||(l=Fl(l.nextSibling),l===null))return null;return l}function Zi(l){return l.data===\"$?\"||l.data===\"$~\"}function Vi(l){return l.data===\"$!\"||l.data===\"$?\"&&l.ownerDocument.readyState!==\"loading\"}function Uv(l,t){var a=l.ownerDocument;if(l.data===\"$~\")l._reactRetry=t;else if(l.data!==\"$?\"||a.readyState!==\"loading\")t();else{var u=function(){t(),a.removeEventListener(\"DOMContentLoaded\",u)};a.addEventListener(\"DOMContentLoaded\",u),l._reactRetry=u}}function Fl(l){for(;l!=null;l=l.nextSibling){var t=l.nodeType;if(t===1||t===3)break;if(t===8){if(t=l.data,t===\"$\"||t===\"$!\"||t===\"$?\"||t===\"$~\"||t===\"&\"||t===\"F!\"||t===\"F\")break;if(t===\"/$\"||t===\"/&\")return null}}return l}var Li=null;function Z0(l){l=l.nextSibling;for(var t=0;l;){if(l.nodeType===8){var a=l.data;if(a===\"/$\"||a===\"/&\"){if(t===0)return Fl(l.nextSibling);t--}else a!==\"$\"&&a!==\"$!\"&&a!==\"$?\"&&a!==\"$~\"&&a!==\"&\"||t++}l=l.nextSibling}return null}function V0(l){l=l.previousSibling;for(var t=0;l;){if(l.nodeType===8){var a=l.data;if(a===\"$\"||a===\"$!\"||a===\"$?\"||a===\"$~\"||a===\"&\"){if(t===0)return l;t--}else a!==\"/$\"&&a!==\"/&\"||t++}l=l.previousSibling}return null}function U1(l,t,a){switch(t=Cn(a),l){case\"html\":if(l=t.documentElement,!l)throw Error(b(452));return l;case\"head\":if(l=t.head,!l)throw Error(b(453));return l;case\"body\":if(l=t.body,!l)throw Error(b(454));return l;default:throw Error(b(451))}}function Fu(l){for(var t=l.attributes;t.length;)l.removeAttributeNode(t[0]);Ii(l)}var Il=new Map,L0=new Set;function Rn(l){return typeof l.getRootNode==\"function\"?l.getRootNode():l.nodeType===9?l:l.ownerDocument}var xt=G.d;G.d={f:xv,r:Hv,D:Cv,C:Rv,L:Bv,m:qv,X:Gv,S:Yv,M:Xv};function xv(){var l=xt.f(),t=Fn();return l||t}function Hv(l){var t=ru(l);t!==null&&t.tag===5&&t.type===\"form\"?Td(t):xt.r(l)}var pu=typeof document>\"u\"?null:document;function x1(l,t,a){var u=pu;if(u&&typeof t==\"string\"&&t){var e=wl(t);e='link[rel=\"'+l+'\"][href=\"'+e+'\"]',typeof a==\"string\"&&(e+='[crossorigin=\"'+a+'\"]'),L0.has(e)||(L0.add(e),l={rel:l,crossOrigin:a,href:t},u.querySelector(e)===null&&(t=u.createElement(\"link\"),gl(t,\"link\",l),sl(t),u.head.appendChild(t)))}}function Cv(l){xt.D(l),x1(\"dns-prefetch\",l,null)}function Rv(l,t){xt.C(l,t),x1(\"preconnect\",l,t)}function Bv(l,t,a){xt.L(l,t,a);var u=pu;if(u&&l&&t){var e='link[rel=\"preload\"][as=\"'+wl(t)+'\"]';t===\"image\"&&a&&a.imageSrcSet?(e+='[imagesrcset=\"'+wl(a.imageSrcSet)+'\"]',typeof a.imageSizes==\"string\"&&(e+='[imagesizes=\"'+wl(a.imageSizes)+'\"]')):e+='[href=\"'+wl(l)+'\"]';var n=e;switch(t){case\"style\":n=yu(l);break;case\"script\":n=zu(l)}Il.has(n)||(l=k({rel:\"preload\",href:t===\"image\"&&a&&a.imageSrcSet?void 0:l,as:t},a),Il.set(n,l),u.querySelector(e)!==null||t===\"style\"&&u.querySelector(Ee(n))||t===\"script\"&&u.querySelector(Te(n))||(t=u.createElement(\"link\"),gl(t,\"link\",l),sl(t),u.head.appendChild(t)))}}function qv(l,t){xt.m(l,t);var a=pu;if(a&&l){var u=t&&typeof t.as==\"string\"?t.as:\"script\",e='link[rel=\"modulepreload\"][as=\"'+wl(u)+'\"][href=\"'+wl(l)+'\"]',n=e;switch(u){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":n=zu(l)}if(!Il.has(n)&&(l=k({rel:\"modulepreload\",href:l},t),Il.set(n,l),a.querySelector(e)===null)){switch(u){case\"audioworklet\":case\"paintworklet\":case\"serviceworker\":case\"sharedworker\":case\"worker\":case\"script\":if(a.querySelector(Te(n)))return}u=a.createElement(\"link\"),gl(u,\"link\",l),sl(u),a.head.appendChild(u)}}}function Yv(l,t,a){xt.S(l,t,a);var u=pu;if(u&&l){var e=Fa(u).hoistableStyles,n=yu(l);t=t||\"default\";var c=e.get(n);if(!c){var i={loading:0,preload:null};if(c=u.querySelector(Ee(n)))i.loading=5;else{l=k({rel:\"stylesheet\",href:l,\"data-precedence\":t},a),(a=Il.get(n))&&Gf(l,a);var f=c=u.createElement(\"link\");sl(f),gl(f,\"link\",l),f._p=new Promise(function(o,v){f.onload=o,f.onerror=v}),f.addEventListener(\"load\",function(){i.loading|=1}),f.addEventListener(\"error\",function(){i.loading|=2}),i.loading|=4,nn(c,t,u)}c={type:\"stylesheet\",instance:c,count:1,state:i},e.set(n,c)}}}function Gv(l,t){xt.X(l,t);var a=pu;if(a&&l){var u=Fa(a).hoistableScripts,e=zu(l),n=u.get(e);n||(n=a.querySelector(Te(e)),n||(l=k({src:l,async:!0},t),(t=Il.get(e))&&Xf(l,t),n=a.createElement(\"script\"),sl(n),gl(n,\"link\",l),a.head.appendChild(n)),n={type:\"script\",instance:n,count:1,state:null},u.set(e,n))}}function Xv(l,t){xt.M(l,t);var a=pu;if(a&&l){var u=Fa(a).hoistableScripts,e=zu(l),n=u.get(e);n||(n=a.querySelector(Te(e)),n||(l=k({src:l,async:!0,type:\"module\"},t),(t=Il.get(e))&&Xf(l,t),n=a.createElement(\"script\"),sl(n),gl(n,\"link\",l),a.head.appendChild(n)),n={type:\"script\",instance:n,count:1,state:null},u.set(e,n))}}function K0(l,t,a,u){var e=(e=Jt.current)?Rn(e):null;if(!e)throw Error(b(446));switch(l){case\"meta\":case\"title\":return null;case\"style\":return typeof a.precedence==\"string\"&&typeof a.href==\"string\"?(t=yu(a.href),a=Fa(e).hoistableStyles,u=a.get(t),u||(u={type:\"style\",instance:null,count:0,state:null},a.set(t,u)),u):{type:\"void\",instance:null,count:0,state:null};case\"link\":if(a.rel===\"stylesheet\"&&typeof a.href==\"string\"&&typeof a.precedence==\"string\"){l=yu(a.href);var n=Fa(e).hoistableStyles,c=n.get(l);if(c||(e=e.ownerDocument||e,c={type:\"stylesheet\",instance:null,count:0,state:{loading:0,preload:null}},n.set(l,c),(n=e.querySelector(Ee(l)))&&!n._p&&(c.instance=n,c.state.loading=5),Il.has(l)||(a={rel:\"preload\",as:\"style\",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Il.set(l,a),n||Qv(e,l,a,c.state))),t&&u===null)throw Error(b(528,\"\"));return c}if(t&&u!==null)throw Error(b(529,\"\"));return null;case\"script\":return t=a.async,a=a.src,typeof a==\"string\"&&t&&typeof t!=\"function\"&&typeof t!=\"symbol\"?(t=zu(a),a=Fa(e).hoistableScripts,u=a.get(t),u||(u={type:\"script\",instance:null,count:0,state:null},a.set(t,u)),u):{type:\"void\",instance:null,count:0,state:null};default:throw Error(b(444,l))}}function yu(l){return'href=\"'+wl(l)+'\"'}function Ee(l){return'link[rel=\"stylesheet\"]['+l+\"]\"}function H1(l){return k({},l,{\"data-precedence\":l.precedence,precedence:null})}function Qv(l,t,a,u){l.querySelector('link[rel=\"preload\"][as=\"style\"]['+t+\"]\")?u.loading=1:(t=l.createElement(\"link\"),u.preload=t,t.addEventListener(\"load\",function(){return u.loading|=1}),t.addEventListener(\"error\",function(){return u.loading|=2}),gl(t,\"link\",a),sl(t),l.head.appendChild(t))}function zu(l){return'[src=\"'+wl(l)+'\"]'}function Te(l){return\"script[async]\"+l}function J0(l,t,a){if(t.count++,t.instance===null)switch(t.type){case\"style\":var u=l.querySelector('style[data-href~=\"'+wl(a.href)+'\"]');if(u)return t.instance=u,sl(u),u;var e=k({},a,{\"data-href\":a.href,\"data-precedence\":a.precedence,href:null,precedence:null});return u=(l.ownerDocument||l).createElement(\"style\"),sl(u),gl(u,\"style\",e),nn(u,a.precedence,l),t.instance=u;case\"stylesheet\":e=yu(a.href);var n=l.querySelector(Ee(e));if(n)return t.state.loading|=4,t.instance=n,sl(n),n;u=H1(a),(e=Il.get(e))&&Gf(u,e),n=(l.ownerDocument||l).createElement(\"link\"),sl(n);var c=n;return c._p=new Promise(function(i,f){c.onload=i,c.onerror=f}),gl(n,\"link\",u),t.state.loading|=4,nn(n,a.precedence,l),t.instance=n;case\"script\":return n=zu(a.src),(e=l.querySelector(Te(n)))?(t.instance=e,sl(e),e):(u=a,(e=Il.get(n))&&(u=k({},a),Xf(u,e)),l=l.ownerDocument||l,e=l.createElement(\"script\"),sl(e),gl(e,\"link\",u),l.head.appendChild(e),t.instance=e);case\"void\":return null;default:throw Error(b(443,t.type))}else t.type===\"stylesheet\"&&(t.state.loading&4)===0&&(u=t.instance,t.state.loading|=4,nn(u,a.precedence,l));return t.instance}function nn(l,t,a){for(var u=a.querySelectorAll('link[rel=\"stylesheet\"][data-precedence],style[data-precedence]'),e=u.length?u[u.length-1]:null,n=e,c=0;c<u.length;c++){var i=u[c];if(i.dataset.precedence===t)n=i;else if(n!==e)break}n?n.parentNode.insertBefore(l,n.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(l,t.firstChild))}function Gf(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.title==null&&(l.title=t.title)}function Xf(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.integrity==null&&(l.integrity=t.integrity)}var cn=null;function w0(l,t,a){if(cn===null){var u=new Map,e=cn=new Map;e.set(a,u)}else e=cn,u=e.get(a),u||(u=new Map,e.set(a,u));if(u.has(l))return u;for(u.set(l,null),a=a.getElementsByTagName(l),e=0;e<a.length;e++){var n=a[e];if(!(n[re]||n[vl]||l===\"link\"&&n.getAttribute(\"rel\")===\"stylesheet\")&&n.namespaceURI!==\"http://www.w3.org/2000/svg\"){var c=n.getAttribute(t)||\"\";c=l+c;var i=u.get(c);i?i.push(n):u.set(c,[n])}}return u}function k0(l,t,a){l=l.ownerDocument||l,l.head.insertBefore(a,t===\"title\"?l.querySelector(\"head > title\"):null)}function jv(l,t,a){if(a===1||t.itemProp!=null)return!1;switch(l){case\"meta\":case\"title\":return!0;case\"style\":if(typeof t.precedence!=\"string\"||typeof t.href!=\"string\"||t.href===\"\")break;return!0;case\"link\":if(typeof t.rel!=\"string\"||typeof t.href!=\"string\"||t.href===\"\"||t.onLoad||t.onError)break;return t.rel===\"stylesheet\"?(l=t.disabled,typeof t.precedence==\"string\"&&l==null):!0;case\"script\":if(t.async&&typeof t.async!=\"function\"&&typeof t.async!=\"symbol\"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==\"string\")return!0}return!1}function C1(l){return!(l.type===\"stylesheet\"&&(l.state.loading&3)===0)}function Zv(l,t,a,u){if(a.type===\"stylesheet\"&&(typeof u.media!=\"string\"||matchMedia(u.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var e=yu(u.href),n=t.querySelector(Ee(e));if(n){t=n._p,t!==null&&typeof t==\"object\"&&typeof t.then==\"function\"&&(l.count++,l=Bn.bind(l),t.then(l,l)),a.state.loading|=4,a.instance=n,sl(n);return}n=t.ownerDocument||t,u=H1(u),(e=Il.get(e))&&Gf(u,e),n=n.createElement(\"link\"),sl(n);var c=n;c._p=new Promise(function(i,f){c.onload=i,c.onerror=f}),gl(n,\"link\",u),a.instance=n}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(l.count++,a=Bn.bind(l),t.addEventListener(\"load\",a),t.addEventListener(\"error\",a))}}var Fc=0;function Vv(l,t){return l.stylesheets&&l.count===0&&fn(l,l.stylesheets),0<l.count||0<l.imgCount?function(a){var u=setTimeout(function(){if(l.stylesheets&&fn(l,l.stylesheets),l.unsuspend){var n=l.unsuspend;l.unsuspend=null,n()}},6e4+t);0<l.imgBytes&&Fc===0&&(Fc=62500*Tv());var e=setTimeout(function(){if(l.waitingForImages=!1,l.count===0&&(l.stylesheets&&fn(l,l.stylesheets),l.unsuspend)){var n=l.unsuspend;l.unsuspend=null,n()}},(l.imgBytes>Fc?50:800)+t);return l.unsuspend=a,function(){l.unsuspend=null,clearTimeout(u),clearTimeout(e)}}:null}function Bn(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)fn(this,this.stylesheets);else if(this.unsuspend){var l=this.unsuspend;this.unsuspend=null,l()}}}var qn=null;function fn(l,t){l.stylesheets=null,l.unsuspend!==null&&(l.count++,qn=new Map,t.forEach(Lv,l),qn=null,Bn.call(l))}function Lv(l,t){if(!(t.state.loading&4)){var a=qn.get(l);if(a)var u=a.get(null);else{a=new Map,qn.set(l,a);for(var e=l.querySelectorAll(\"link[data-precedence],style[data-precedence]\"),n=0;n<e.length;n++){var c=e[n];(c.nodeName===\"LINK\"||c.getAttribute(\"media\")!==\"not all\")&&(a.set(c.dataset.precedence,c),u=c)}u&&a.set(null,u)}e=t.instance,c=e.getAttribute(\"data-precedence\"),n=a.get(c)||u,n===u&&a.set(null,e),a.set(c,e),this.count++,u=Bn.bind(this),e.addEventListener(\"load\",u),e.addEventListener(\"error\",u),n?n.parentNode.insertBefore(e,n.nextSibling):(l=l.nodeType===9?l.head:l,l.insertBefore(e,l.firstChild)),t.state.loading|=4}}var oe={$$typeof:pt,Provider:null,Consumer:null,_currentValue:ma,_currentValue2:ma,_threadCount:0};function Kv(l,t,a,u,e,n,c,i,f){this.tag=1,this.containerInfo=l,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Tc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tc(0),this.hiddenUpdates=Tc(null),this.identifierPrefix=u,this.onUncaughtError=e,this.onCaughtError=n,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.incompleteTransitions=new Map}function R1(l,t,a,u,e,n,c,i,f,o,v,r){return l=new Kv(l,t,a,c,f,o,v,r,i),t=1,n===!0&&(t|=24),n=Rl(3,null,null,t),l.current=n,n.stateNode=l,t=df(),t.refCount++,l.pooledCache=t,t.refCount++,n.memoizedState={element:u,isDehydrated:a,cache:t},vf(n),l}function B1(l){return l?(l=wa,l):wa}function q1(l,t,a,u,e,n){e=B1(e),u.context===null?u.context=e:u.pendingContext=e,u=kt(t),u.payload={element:a},n=n===void 0?null:n,n!==null&&(u.callback=n),a=Wt(l,u,t),a!==null&&(Nl(a,l,t),Vu(a,l,t))}function W0(l,t){if(l=l.memoizedState,l!==null&&l.dehydrated!==null){var a=l.retryLane;l.retryLane=a!==0&&a<t?a:t}}function Qf(l,t){W0(l,t),(l=l.alternate)&&W0(l,t)}function Y1(l){if(l.tag===13||l.tag===31){var t=Oa(l,67108864);t!==null&&Nl(t,l,67108864),Qf(l,67108864)}}function $0(l){if(l.tag===13||l.tag===31){var t=Xl();t=$i(t);var a=Oa(l,t);a!==null&&Nl(a,l,t),Qf(l,t)}}var Yn=!0;function Jv(l,t,a,u){var e=_.T;_.T=null;var n=G.p;try{G.p=2,jf(l,t,a,u)}finally{G.p=n,_.T=e}}function wv(l,t,a,u){var e=_.T;_.T=null;var n=G.p;try{G.p=8,jf(l,t,a,u)}finally{G.p=n,_.T=e}}function jf(l,t,a,u){if(Yn){var e=Ki(u);if(e===null)Wc(l,t,u,Gn,a),F0(l,u);else if(Wv(e,l,t,a,u))u.stopPropagation();else if(F0(l,u),t&4&&-1<kv.indexOf(l)){for(;e!==null;){var n=ru(e);if(n!==null)switch(n.tag){case 3:if(n=n.stateNode,n.current.memoizedState.isDehydrated){var c=oa(n.pendingLanes);if(c!==0){var i=n;for(i.pendingLanes|=2,i.entangledLanes|=2;c;){var f=1<<31-Gl(c);i.entanglements[1]|=f,c&=~f}dt(n),(Y&6)===0&&(_n=ql()+500,ze(0,!1))}}break;case 31:case 13:i=Oa(n,2),i!==null&&Nl(i,n,2),Fn(),Qf(n,2)}if(n=Ki(u),n===null&&Wc(l,t,u,Gn,a),n===e)break;e=n}e!==null&&u.stopPropagation()}else Wc(l,t,u,null,a)}}function Ki(l){return l=lf(l),Zf(l)}var Gn=null;function Zf(l){if(Gn=null,l=ja(l),l!==null){var t=me(l);if(t===null)l=null;else{var a=t.tag;if(a===13){if(l=us(t),l!==null)return l;l=null}else if(a===31){if(l=es(t),l!==null)return l;l=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;l=null}else t!==l&&(l=null)}}return Gn=l,null}function G1(l){switch(l){case\"beforetoggle\":case\"cancel\":case\"click\":case\"close\":case\"contextmenu\":case\"copy\":case\"cut\":case\"auxclick\":case\"dblclick\":case\"dragend\":case\"dragstart\":case\"drop\":case\"focusin\":case\"focusout\":case\"input\":case\"invalid\":case\"keydown\":case\"keypress\":case\"keyup\":case\"mousedown\":case\"mouseup\":case\"paste\":case\"pause\":case\"play\":case\"pointercancel\":case\"pointerdown\":case\"pointerup\":case\"ratechange\":case\"reset\":case\"resize\":case\"seeked\":case\"submit\":case\"toggle\":case\"touchcancel\":case\"touchend\":case\"touchstart\":case\"volumechange\":case\"change\":case\"selectionchange\":case\"textInput\":case\"compositionstart\":case\"compositionend\":case\"compositionupdate\":case\"beforeblur\":case\"afterblur\":case\"beforeinput\":case\"blur\":case\"fullscreenchange\":case\"focus\":case\"hashchange\":case\"popstate\":case\"select\":case\"selectstart\":return 2;case\"drag\":case\"dragenter\":case\"dragexit\":case\"dragleave\":case\"dragover\":case\"mousemove\":case\"mouseout\":case\"mouseover\":case\"pointermove\":case\"pointerout\":case\"pointerover\":case\"scroll\":case\"touchmove\":case\"wheel\":case\"mouseenter\":case\"mouseleave\":case\"pointerenter\":case\"pointerleave\":return 8;case\"message\":switch(Bm()){case fs:return 2;case os:return 8;case yn:case qm:return 32;case ss:return 268435456;default:return 32}default:return 32}}var Ji=!1,It=null,Pt=null,la=null,se=new Map,de=new Map,Qt=[],kv=\"mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset\".split(\" \");function F0(l,t){switch(l){case\"focusin\":case\"focusout\":It=null;break;case\"dragenter\":case\"dragleave\":Pt=null;break;case\"mouseover\":case\"mouseout\":la=null;break;case\"pointerover\":case\"pointerout\":se.delete(t.pointerId);break;case\"gotpointercapture\":case\"lostpointercapture\":de.delete(t.pointerId)}}function Hu(l,t,a,u,e,n){return l===null||l.nativeEvent!==n?(l={blockedOn:t,domEventName:a,eventSystemFlags:u,nativeEvent:n,targetContainers:[e]},t!==null&&(t=ru(t),t!==null&&Y1(t)),l):(l.eventSystemFlags|=u,t=l.targetContainers,e!==null&&t.indexOf(e)===-1&&t.push(e),l)}function Wv(l,t,a,u,e){switch(t){case\"focusin\":return It=Hu(It,l,t,a,u,e),!0;case\"dragenter\":return Pt=Hu(Pt,l,t,a,u,e),!0;case\"mouseover\":return la=Hu(la,l,t,a,u,e),!0;case\"pointerover\":var n=e.pointerId;return se.set(n,Hu(se.get(n)||null,l,t,a,u,e)),!0;case\"gotpointercapture\":return n=e.pointerId,de.set(n,Hu(de.get(n)||null,l,t,a,u,e)),!0}return!1}function X1(l){var t=ja(l.target);if(t!==null){var a=me(t);if(a!==null){if(t=a.tag,t===13){if(t=us(a),t!==null){l.blockedOn=t,Ro(l.priority,function(){$0(a)});return}}else if(t===31){if(t=es(a),t!==null){l.blockedOn=t,Ro(l.priority,function(){$0(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){l.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}l.blockedOn=null}function on(l){if(l.blockedOn!==null)return!1;for(var t=l.targetContainers;0<t.length;){var a=Ki(l.nativeEvent);if(a===null){a=l.nativeEvent;var u=new a.constructor(a.type,a);si=u,a.target.dispatchEvent(u),si=null}else return t=ru(a),t!==null&&Y1(t),l.blockedOn=a,!1;t.shift()}return!0}function I0(l,t,a){on(l)&&a.delete(t)}function $v(){Ji=!1,It!==null&&on(It)&&(It=null),Pt!==null&&on(Pt)&&(Pt=null),la!==null&&on(la)&&(la=null),se.forEach(I0),de.forEach(I0)}function Je(l,t){l.blockedOn===t&&(l.blockedOn=null,Ji||(Ji=!0,fl.unstable_scheduleCallback(fl.unstable_NormalPriority,$v)))}var we=null;function P0(l){we!==l&&(we=l,fl.unstable_scheduleCallback(fl.unstable_NormalPriority,function(){we===l&&(we=null);for(var t=0;t<l.length;t+=3){var a=l[t],u=l[t+1],e=l[t+2];if(typeof u!=\"function\"){if(Zf(u||a)===null)continue;break}var n=ru(a);n!==null&&(l.splice(t,3),t-=3,Mi(n,{pending:!0,data:e,method:a.method,action:u},u,e))}}))}function vu(l){function t(f){return Je(f,l)}It!==null&&Je(It,l),Pt!==null&&Je(Pt,l),la!==null&&Je(la,l),se.forEach(t),de.forEach(t);for(var a=0;a<Qt.length;a++){var u=Qt[a];u.blockedOn===l&&(u.blockedOn=null)}for(;0<Qt.length&&(a=Qt[0],a.blockedOn===null);)X1(a),a.blockedOn===null&&Qt.shift();if(a=(l.ownerDocument||l).$$reactFormReplay,a!=null)for(u=0;u<a.length;u+=3){var e=a[u],n=a[u+1],c=e[Dl]||null;if(typeof n==\"function\")c||P0(a);else if(c){var i=null;if(n&&n.hasAttribute(\"formAction\")){if(e=n,c=n[Dl]||null)i=c.formAction;else if(Zf(e)!==null)continue}else i=c.action;typeof i==\"function\"?a[u+1]=i:(a.splice(u,3),u-=3),P0(a)}}}function Q1(){function l(n){n.canIntercept&&n.info===\"react-transition\"&&n.intercept({handler:function(){return new Promise(function(c){return e=c})},focusReset:\"manual\",scroll:\"manual\"})}function t(){e!==null&&(e(),e=null),u||setTimeout(a,20)}function a(){if(!u&&!navigation.transition){var n=navigation.currentEntry;n&&n.url!=null&&navigation.navigate(n.url,{state:n.getState(),info:\"react-transition\",history:\"replace\"})}}if(typeof navigation==\"object\"){var u=!1,e=null;return navigation.addEventListener(\"navigate\",l),navigation.addEventListener(\"navigatesuccess\",t),navigation.addEventListener(\"navigateerror\",t),setTimeout(a,100),function(){u=!0,navigation.removeEventListener(\"navigate\",l),navigation.removeEventListener(\"navigatesuccess\",t),navigation.removeEventListener(\"navigateerror\",t),e!==null&&(e(),e=null)}}}function Vf(l){this._internalRoot=l}lc.prototype.render=Vf.prototype.render=function(l){var t=this._internalRoot;if(t===null)throw Error(b(409));var a=t.current,u=Xl();q1(a,u,l,t,null,null)};lc.prototype.unmount=Vf.prototype.unmount=function(){var l=this._internalRoot;if(l!==null){this._internalRoot=null;var t=l.containerInfo;q1(l.current,2,null,l,null,null),Fn(),t[hu]=null}};function lc(l){this._internalRoot=l}lc.prototype.unstable_scheduleHydration=function(l){if(l){var t=hs();l={blockedOn:null,target:l,priority:t};for(var a=0;a<Qt.length&&t!==0&&t<Qt[a].priority;a++);Qt.splice(a,0,l),a===0&&X1(l)}};var ls=ts.version;if(ls!==\"19.2.8\")throw Error(b(527,ls,\"19.2.8\"));G.findDOMNode=function(l){var t=l._reactInternals;if(t===void 0)throw typeof l.render==\"function\"?Error(b(188)):(l=Object.keys(l).join(\",\"),Error(b(268,l)));return l=Nm(t),l=l!==null?ns(l):null,l=l===null?null:l.stateNode,l};var Fv={bundleType:0,version:\"19.2.8\",rendererPackageName:\"react-dom\",currentDispatcherRef:_,reconcilerVersion:\"19.2.8\"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<\"u\"&&(Cu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Cu.isDisabled&&Cu.supportsFiber))try{ye=Cu.inject(Fv),Yl=Cu}catch{}var Cu;tc.createRoot=function(l,t){if(!as(l))throw Error(b(299));var a=!1,u=\"\",e=xd,n=Hd,c=Cd;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onUncaughtError!==void 0&&(e=t.onUncaughtError),t.onCaughtError!==void 0&&(n=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=R1(l,1,!1,null,null,a,u,null,e,n,c,Q1),l[hu]=t.current,Yf(l),new Vf(t)};tc.hydrateRoot=function(l,t,a){if(!as(l))throw Error(b(299));var u=!1,e=\"\",n=xd,c=Hd,i=Cd,f=null;return a!=null&&(a.unstable_strictMode===!0&&(u=!0),a.identifierPrefix!==void 0&&(e=a.identifierPrefix),a.onUncaughtError!==void 0&&(n=a.onUncaughtError),a.onCaughtError!==void 0&&(c=a.onCaughtError),a.onRecoverableError!==void 0&&(i=a.onRecoverableError),a.formState!==void 0&&(f=a.formState)),t=R1(l,1,!0,t,a??null,u,e,f,n,c,i,Q1),t.context=B1(null),a=t.current,u=Xl(),u=$i(u),e=kt(u),e.callback=null,Wt(a,e,u),a=u,t.current.lanes=a,he(t,a),dt(t),l[hu]=t.current,Yf(l),new lc(t)};tc.version=\"19.2.8\"});var L1=et((ph,V1)=>{\"use strict\";function Z1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>\"u\"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=\"function\"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Z1)}catch(l){console.error(l)}}Z1(),V1.exports=j1()});var W1=et(ac=>{\"use strict\";var Iv=Symbol.for(\"react.transitional.element\"),Pv=Symbol.for(\"react.fragment\");function k1(l,t,a){var u=null;if(a!==void 0&&(u=\"\"+a),t.key!==void 0&&(u=\"\"+t.key),\"key\"in t){a={};for(var e in t)e!==\"key\"&&(a[e]=t[e])}else a=t;return t=a.ref,{$$typeof:Iv,type:l,key:u,ref:t!==void 0?t:null,props:a}}ac.Fragment=Pv;ac.jsx=k1;ac.jsxs=k1});var Ht=et((Nh,$1)=>{\"use strict\";$1.exports=W1()});var P1=lt(L1(),1);var al=lt(Ou(),1);var _a={get(l){try{return localStorage.getItem(l)}catch{return null}},set(l,t){try{localStorage.setItem(l,t)}catch{}}},Ae=()=>{let l=_a.get(\"gp.id\");l||(l=crypto.randomUUID(),_a.set(\"gp.id\",l));let t=_a.get(\"gp.secret\");return t||(t=crypto.randomUUID()+crypto.randomUUID(),_a.set(\"gp.secret\",t)),{id:l,secret:t,name:_a.get(\"gp.name\")||\"\"}},K1=l=>_a.set(\"gp.id\",l),Lf=l=>_a.set(\"gp.name\",l);function Kf(l,t,a){let u=location.protocol===\"https:\"?\"wss\":\"ws\",e=new WebSocket(`${u}://${location.host}/ws`),n=new Promise(c=>{e.onopen=()=>e.send(JSON.stringify({t:\"hello\",id:l.id,name:l.name,secret:l.secret})),e.onmessage=i=>{let f=JSON.parse(i.data);f.t===\"hello-ok\"?c(f):t(f)}});return e.onclose=()=>a&&a(),{ready:n,send:c=>e.readyState===1&&e.send(JSON.stringify(c)),close:()=>e.close()}}var J1={iceServers:[{urls:\"stun:stun.l.google.com:19302\"}]};function w1(l,t){let a=null,u=new Map,e=new Map;async function n(i){if(!a||u.has(i))return;let f=new RTCPeerConnection(J1);u.set(i,f),a.getTracks().forEach(v=>f.addTrack(v,a)),f.onicecandidate=v=>v.candidate&&l(i,{kind:\"ice\",dir:\"out\",c:v.candidate});let o=await f.createOffer();await f.setLocalDescription(o),l(i,{kind:\"offer\",sdp:o})}async function c(i,f){if(f.kind===\"offer\"){let o=new RTCPeerConnection(J1);e.get(i)?.close(),e.set(i,o),o.ontrack=r=>t(i,r.streams[0]),o.onicecandidate=r=>r.candidate&&l(i,{kind:\"ice\",dir:\"in\",c:r.candidate}),await o.setRemoteDescription(f.sdp);let v=await o.createAnswer();await o.setLocalDescription(v),l(i,{kind:\"answer\",sdp:v})}else f.kind===\"answer\"?await u.get(i)?.setRemoteDescription(f.sdp):f.kind===\"ice\"&&await(f.dir===\"out\"?e:u).get(i)?.addIceCandidate(f.c).catch(()=>{})}return{async start(i){if(!a){a=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}});for(let f of i)n(f)}},stop(){a?.getTracks().forEach(i=>i.stop()),a=null,u.forEach(i=>i.close()),u.clear()},mute(i){a?.getAudioTracks().forEach(f=>f.enabled=!i)},peerJoined(i){n(i)},peerLeft(i){u.get(i)?.close(),u.delete(i),e.get(i)?.close(),e.delete(i)},onSignal:c,destroy(){this.stop(),e.forEach(i=>i.close()),e.clear()},get active(){return!!a}}}var Tl=lt(Ou(),1);var U=lt(Ht(),1),lh=[\"https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js\",\"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js\"],th=l=>new Promise((t,a)=>{if(document.querySelector(`script[src=\"${l}\"]`))return t();let u=document.createElement(\"script\");u.src=l,u.onload=t,u.onerror=()=>a(new Error(\"sdk\")),document.head.appendChild(u)}),ah={\"auth/popup-closed-by-user\":\"\\u0623\\u063A\\u0644\\u0642\\u062A \\u0646\\u0627\\u0641\\u0630\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0642\\u0628\\u0644 \\u0627\\u0644\\u0625\\u0643\\u0645\\u0627\\u0644.\",\"auth/invalid-phone-number\":\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D. \\u0627\\u0643\\u062A\\u0628\\u0647 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\\u060C \\u0645\\u062B\\u0644 +9665xxxxxxxx.\",\"auth/invalid-verification-code\":\"\\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D.\",\"auth/code-expired\":\"\\u0627\\u0646\\u062A\\u0647\\u062A \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0627\\u0644\\u0631\\u0645\\u0632. \\u0627\\u0637\\u0644\\u0628 \\u0631\\u0645\\u0632\\u064B\\u0627 \\u062C\\u062F\\u064A\\u062F\\u064B\\u0627.\",\"auth/too-many-requests\":\"\\u0645\\u062D\\u0627\\u0648\\u0644\\u0627\\u062A \\u0643\\u062B\\u064A\\u0631\\u0629. \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627 \\u062B\\u0645 \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\",\"auth/account-exists-with-different-credential\":\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u062D\\u0633\\u0627\\u0628 \\u0645\\u0633\\u062C\\u0644 \\u0628\\u0637\\u0631\\u064A\\u0642\\u0629 \\u062F\\u062E\\u0648\\u0644 \\u0623\\u062E\\u0631\\u0649. \\u0627\\u0633\\u062A\\u062E\\u062F\\u0645 \\u0627\\u0644\\u0637\\u0631\\u064A\\u0642\\u0629 \\u0627\\u0644\\u0623\\u0648\\u0644\\u0649.\"};function Jf({onDone:l}){let[t,a]=(0,Tl.useState)(void 0),[u,e]=(0,Tl.useState)(null),[n,c]=(0,Tl.useState)(\"pick\"),[i,f]=(0,Tl.useState)(\"+966\"),[o,v]=(0,Tl.useState)(\"\"),[r,m]=(0,Tl.useState)(\"\"),[h,z]=(0,Tl.useState)(\"\"),[O,q]=(0,Tl.useState)(!1),d=(0,Tl.useRef)(null),s=(0,Tl.useRef)(null),y=(0,Tl.useRef)(null);(0,Tl.useEffect)(()=>{fetch(\"/api/config\").then(T=>T.json()).then(async T=>{if(a(T.firebase),!!T.firebase)try{for(let bl of lh)await th(bl);let M=window.firebase;M.apps.length||M.initializeApp(T.firebase),M.auth().languageCode=\"ar\",e(M)}catch{z(\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u062D\\u0645\\u064A\\u0644 \\u062E\\u062F\\u0645\\u0629 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644 \\u0648\\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}}).catch(()=>a(null))},[]);let g=async(T,M)=>{let bl=Ae(),xl=await fetch(\"/api/login\",{method:\"POST\",headers:{\"content-type\":\"application/json\"},body:JSON.stringify({idToken:T,secret:bl.secret,name:M})});if(!xl.ok)throw new Error(\"login\");let P=await xl.json();if(P.needName){s.current=T,c(\"name\");return}K1(P.id),Lf(P.name),l({...bl,id:P.id,name:P.name})},A=async T=>{z(\"\"),q(!0);try{await T()}catch(M){z(ah[M.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644. \\u0623\\u0639\\u062F \\u0627\\u0644\\u0645\\u062D\\u0627\\u0648\\u0644\\u0629.\")}finally{q(!1)}},x=T=>A(async()=>{let M=await u.auth().signInWithPopup(T());await g(await M.user.getIdToken())}),E=()=>A(async()=>{y.current||=new u.auth.RecaptchaVerifier(\"recaptcha\",{size:\"invisible\"}),d.current=await u.auth().signInWithPhoneNumber(i.trim(),y.current),c(\"code\")}),p=()=>A(async()=>{let T=await d.current.confirm(o.trim());await g(await T.user.getIdToken())});return t===void 0?(0,U.jsx)(\"main\",{className:\"app\",children:(0,U.jsx)(\"div\",{className:\"skeleton\"})}):t===null?(0,U.jsxs)(\"main\",{className:\"app\",children:[(0,U.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,U.jsxs)(\"form\",{className:\"card\",style:{display:\"grid\",gap:12},onSubmit:T=>{T.preventDefault();let M=r.trim();M&&(Lf(M),l({...Ae(),name:M}))},children:[(0,U.jsx)(\"p\",{className:\"muted\",children:\"\\u0648\\u0636\\u0639 \\u0627\\u0644\\u062A\\u0637\\u0648\\u064A\\u0631: \\u062A\\u0633\\u062C\\u064A\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u0627\\u0644\\u062D\\u0642\\u064A\\u0642\\u064A \\u063A\\u064A\\u0631 \\u0645\\u0641\\u0639\\u0651\\u0644 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062E\\u0627\\u062F\\u0645.\"}),(0,U.jsx)(\"label\",{htmlFor:\"n\",children:\"\\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643\"}),(0,U.jsx)(\"input\",{id:\"n\",value:r,maxLength:20,onChange:T=>m(T.target.value),autoFocus:!0}),(0,U.jsx)(\"button\",{className:\"btn primary\",disabled:!r.trim(),children:\"\\u0627\\u0628\\u062F\\u0623\"})]})]}):(0,U.jsxs)(\"main\",{className:\"app\",children:[(0,U.jsx)(\"h1\",{children:\"\\u0642\\u064A\\u0645 \\u0628\\u064A\\u0633\"}),(0,U.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12},children:[n===\"pick\"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(\"h2\",{children:\"\\u0633\\u062C\\u0651\\u0644 \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644\"}),(0,U.jsx)(\"button\",{className:\"btn\",disabled:!u||O,onClick:()=>x(()=>new u.auth.GoogleAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0642\\u0648\\u0642\\u0644\"}),(0,U.jsx)(\"button\",{className:\"btn\",disabled:!u||O,onClick:()=>x(()=>new u.auth.OAuthProvider(\"apple.com\")),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0623\\u0628\\u0644\"}),(0,U.jsx)(\"button\",{className:\"btn\",disabled:!u||O,onClick:()=>x(()=>new u.auth.FacebookAuthProvider),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u062D\\u0633\\u0627\\u0628 \\u0641\\u064A\\u0633\\u0628\\u0648\\u0643\"}),(0,U.jsx)(\"button\",{className:\"btn primary\",disabled:!u||O,onClick:()=>c(\"phone\"),children:\"\\u0627\\u0644\\u0645\\u062A\\u0627\\u0628\\u0639\\u0629 \\u0628\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644\"})]}),n===\"phone\"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(\"label\",{htmlFor:\"ph\",children:\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u062C\\u0648\\u0627\\u0644 \\u0645\\u0639 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062F\\u0648\\u0644\\u0629\"}),(0,U.jsx)(\"input\",{id:\"ph\",type:\"tel\",inputMode:\"tel\",dir:\"ltr\",value:i,onChange:T=>f(T.target.value),autoFocus:!0}),(0,U.jsx)(\"button\",{className:\"btn primary\",disabled:O||i.trim().length<8,onClick:E,children:\"\\u0623\\u0631\\u0633\\u0644 \\u0631\\u0645\\u0632 \\u0627\\u0644\\u062A\\u0648\\u062B\\u064A\\u0642\"}),(0,U.jsx)(\"button\",{className:\"btn\",onClick:()=>c(\"pick\"),children:\"\\u0631\\u062C\\u0648\\u0639\"})]}),n===\"code\"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(\"label\",{htmlFor:\"cd\",children:[\"\\u0623\\u062F\\u062E\\u0644 \\u0627\\u0644\\u0631\\u0645\\u0632 \\u0627\\u0644\\u0645\\u0631\\u0633\\u0644 \\u0625\\u0644\\u0649 \",i]}),(0,U.jsx)(\"input\",{id:\"cd\",inputMode:\"numeric\",autoComplete:\"one-time-code\",dir:\"ltr\",maxLength:6,value:o,onChange:T=>v(T.target.value),autoFocus:!0}),(0,U.jsx)(\"button\",{className:\"btn primary\",disabled:O||o.trim().length<6,onClick:p,children:\"\\u062A\\u0623\\u0643\\u064A\\u062F\"}),(0,U.jsx)(\"button\",{className:\"btn\",onClick:()=>{c(\"phone\"),v(\"\")},children:\"\\u062A\\u063A\\u064A\\u064A\\u0631 \\u0627\\u0644\\u0631\\u0642\\u0645\"})]}),n===\"name\"&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(\"label\",{htmlFor:\"nm\",children:\"\\u0645\\u0631\\u062D\\u0628\\u064B\\u0627 \\u0628\\u0643. \\u0627\\u062E\\u062A\\u0631 \\u0627\\u0633\\u0645\\u0643 \\u0641\\u064A \\u0627\\u0644\\u062A\\u0637\\u0628\\u064A\\u0642\"}),(0,U.jsx)(\"input\",{id:\"nm\",value:r,maxLength:20,onChange:T=>m(T.target.value),autoFocus:!0}),(0,U.jsx)(\"button\",{className:\"btn primary\",disabled:O||!r.trim(),onClick:()=>A(()=>g(s.current,r.trim())),children:\"\\u0627\\u0628\\u062F\\u0623\"})]}),h&&(0,U.jsx)(\"p\",{role:\"alert\",style:{color:\"var(--color-danger)\",margin:0},children:h}),(0,U.jsx)(\"div\",{id:\"recaptcha\"})]})]})}var uh=56;function F1(l,t,a){let u=[];return l.pawns[t].forEach((e,n)=>{e===-1?a===6&&u.push(n):e+a<=uh&&u.push(n)}),u}var ml=lt(Ht(),1),Na=[\"var(--color-player-red)\",\"var(--color-player-green)\",\"var(--color-player-yellow)\",\"var(--color-player-blue)\"],uc=[\"\\u0627\\u0644\\u0623\\u062D\\u0645\\u0631\",\"\\u0627\\u0644\\u0623\\u062E\\u0636\\u0631\",\"\\u0627\\u0644\\u0623\\u0635\\u0641\\u0631\",\"\\u0627\\u0644\\u0623\\u0632\\u0631\\u0642\"],wf=[0,13,26,39],eh=new Set([0,8,13,21,26,34,39,47]),$f=[],Pl=(l,t,a,u,e)=>{for(let n=0;n<e;n++)$f.push([l+a*n,t+u*n])};Pl(6,1,0,1,5);Pl(5,6,-1,0,6);Pl(0,7,0,1,2);Pl(1,8,1,0,5);Pl(6,9,0,1,6);Pl(7,14,1,0,2);Pl(8,13,0,-1,5);Pl(9,8,1,0,6);Pl(14,7,0,-1,2);Pl(13,6,-1,0,5);Pl(8,5,0,-1,6);Pl(7,0,-1,0,2);var I1=[[[7,1],[7,2],[7,3],[7,4],[7,5],[7,6]],[[1,7],[2,7],[3,7],[4,7],[5,7],[6,7]],[[7,13],[7,12],[7,11],[7,10],[7,9],[7,8]],[[13,7],[12,7],[11,7],[10,7],[9,7],[8,7]]],kf=[[0,0],[0,9],[9,9],[9,0]],Wf=[[1.5,1.5],[1.5,4.5],[4.5,1.5],[4.5,4.5]];function nh(l,t,a){return t===-1?[kf[l][0]+Wf[a][0]-.5,kf[l][1]+Wf[a][1]-.5]:t<=50?$f[(wf[l]+t)%52]:I1[l][t-51]}function ch({x:l,y:t,seat:a,dim:u,active:e,onClick:n,label:c}){let i=Na[a],f=.34,o=[(0,ml.jsx)(\"circle\",{r:f}),(0,ml.jsx)(\"rect\",{x:-f,y:-f,width:f*2,height:f*2,rx:\"0.08\"}),(0,ml.jsx)(\"rect\",{x:-f*.85,y:-f*.85,width:f*1.7,height:f*1.7,transform:\"rotate(45)\",rx:\"0.08\"}),(0,ml.jsx)(\"polygon\",{points:`0,${-f} ${f},${f*.8} ${-f},${f*.8}`})][a];return(0,ml.jsxs)(\"g\",{transform:`translate(${l+.5} ${t+.5})`,fill:i,stroke:\"#fff\",strokeWidth:\"0.06\",opacity:u?.55:1,onClick:e?n:void 0,style:{cursor:e?\"pointer\":\"default\"},role:e?\"button\":void 0,tabIndex:e?0:void 0,\"aria-label\":c,onKeyDown:v=>e&&(v.key===\"Enter\"||v.key===\" \")&&n(),children:[e&&(0,ml.jsx)(\"circle\",{r:\"0.5\",fill:\"none\",stroke:\"#fff\",strokeWidth:\"0.08\",className:\"pulse\"}),o]})}function Ff({game:l,me:t,onMove:a}){let u=l.engine,e=Number(Object.keys(l.players).find(f=>l.players[f]===t)),n=u.phase===\"move\"&&u.turn===e?F1(u,u.turn,u.dice):[],c=[],i={};return u.seats.forEach(f=>u.pawns[f].forEach((o,v)=>{let[r,m]=nh(f,o,v),h=`${r},${m}`,z=(i[h]=(i[h]||0)+1)-1;c.push({seat:f,i:v,r:r+z*.12-.06,c:m+z*.12-.06,p:o})})),(0,ml.jsxs)(\"svg\",{viewBox:\"0 0 15 15\",className:\"board\",role:\"img\",\"aria-label\":\"\\u0644\\u0648\\u062D \\u0644\\u0648\\u062F\\u0648\",children:[(0,ml.jsx)(\"rect\",{width:\"15\",height:\"15\",rx:\"0.8\",fill:\"var(--color-board)\"}),kf.map(([f,o],v)=>(0,ml.jsxs)(\"g\",{opacity:u.seats.includes(v)?1:.25,children:[(0,ml.jsx)(\"rect\",{x:o+.3,y:f+.3,width:\"5.4\",height:\"5.4\",rx:\"0.7\",fill:Na[v],opacity:\"0.22\"}),Wf.map(([r,m],h)=>(0,ml.jsx)(\"circle\",{cx:o+m,cy:f+r,r:\"0.55\",fill:\"none\",stroke:Na[v],strokeWidth:\"0.08\"},h))]},v)),$f.map(([f,o],v)=>(0,ml.jsxs)(\"g\",{children:[(0,ml.jsx)(\"rect\",{x:o+.04,y:f+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:\"var(--color-board-lane)\"}),eh.has(v)&&(0,ml.jsx)(\"path\",{d:`M${o+.5} ${f+.2} l.1 .22 .24 .03 -.18 .17 .05 .24 -.21 -.12 -.21 .12 .05 -.24 -.18 -.17 .24 -.03z`,fill:wf.includes(v)?Na[wf.indexOf(v)]:\"var(--color-text-muted)\"})]},v)),I1.map((f,o)=>f.map(([v,r],m)=>(0,ml.jsx)(\"rect\",{x:r+.04,y:v+.04,width:\"0.92\",height:\"0.92\",rx:\"0.16\",fill:Na[o],opacity:m===5?.9:.4},`${o}${m}`))),c.map(f=>(0,ml.jsx)(ch,{x:f.c,y:f.r,seat:f.seat,active:f.seat===e&&n.includes(f.i),dim:u.turn!==f.seat&&u.phase!==\"over\",onClick:()=>a(f.i),label:`${uc[f.seat]} \\u0642\\u0637\\u0639\\u0629 ${f.i+1}`},`${f.seat}-${f.i}`))]})}var S=lt(Ht(),1),ih={banned:\"\\u062A\\u0645 \\u062D\\u0638\\u0631\\u0643 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\",kicked:\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0624\\u0642\\u062A\\u064B\\u0627 \\u0645\\u0646 \\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629. \\u062D\\u0627\\u0648\\u0644 \\u0644\\u0627\\u062D\\u0642\\u064B\\u0627.\",\"no-room\":\"\\u0647\\u0630\\u0647 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \\u063A\\u064A\\u0631 \\u0645\\u0648\\u062C\\u0648\\u062F\\u0629.\",forbidden:\"\\u0644\\u0627 \\u062A\\u0645\\u0644\\u0643 \\u0635\\u0644\\u0627\\u062D\\u064A\\u0629 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u0625\\u062C\\u0631\\u0627\\u0621.\",\"stage-full\":\"\\u0627\\u0644\\u0645\\u0646\\u0635\\u0629 \\u0645\\u0645\\u062A\\u0644\\u0626\\u0629.\",taken:\"\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0645\\u0642\\u0639\\u062F \\u0645\\u062D\\u062C\\u0648\\u0632.\",\"not-full\":\"\\u0627\\u0644\\u0645\\u0642\\u0627\\u0639\\u062F \\u0644\\u0645 \\u062A\\u0643\\u062A\\u0645\\u0644 \\u0628\\u0639\\u062F.\",\"not-turn\":\"\\u0644\\u064A\\u0633 \\u062F\\u0648\\u0631\\u0643.\",auth:\"\\u062A\\u0639\\u0630\\u0631 \\u0627\\u0644\\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u062D\\u0633\\u0627\\u0628\\u0643 \\u0639\\u0644\\u0649 \\u0647\\u0630\\u0627 \\u0627\\u0644\\u062C\\u0647\\u0627\\u0632.\",\"bad-hello\":\"\\u0628\\u064A\\u0627\\u0646\\u0627\\u062A \\u0627\\u0644\\u062F\\u062E\\u0648\\u0644 \\u063A\\u064A\\u0631 \\u0635\\u062D\\u064A\\u062D\\u0629.\",rate:\"\\u0631\\u0633\\u0627\\u0626\\u0644 \\u0643\\u062B\\u064A\\u0631\\u0629\\u060C \\u0627\\u0646\\u062A\\u0638\\u0631 \\u0642\\u0644\\u064A\\u0644\\u064B\\u0627.\",busy:\"\\u0647\\u0646\\u0627\\u0643 \\u0644\\u0639\\u0628\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629.\"};function If(){let[l,t]=(0,al.useState)(Ae),[a,u]=(0,al.useState)(null),[e,n]=(0,al.useState)(null),[c,i]=(0,al.useState)(\"\"),f=o=>{i(o),setTimeout(()=>i(\"\"),3500)};return(0,al.useEffect)(()=>{if(!l.name||e)return;let o=!0,v=()=>fetch(\"/api/rooms\").then(m=>m.json()).then(m=>o&&u(m)).catch(()=>o&&u([]));v();let r=setInterval(v,4e3);return()=>{o=!1,clearInterval(r)}},[l.name,e]),l.name?e?(0,S.jsx)(oh,{id:e,user:l,onExit:()=>n(null),say:f,toast:c}):(0,S.jsx)(fh,{user:l,rooms:a,onOpen:n,say:f,toast:c}):(0,S.jsx)(Jf,{onDone:t})}function fh({user:l,rooms:t,onOpen:a,say:u,toast:e}){let[n,c]=(0,al.useState)(\"\"),i=async()=>{let f=Kf(l,o=>{o.t===\"created\"&&(f.close(),a(o.id))});await f.ready,f.send({t:\"create\",name:n.trim()})};return(0,S.jsxs)(\"main\",{className:\"app\",children:[(0,S.jsxs)(\"h1\",{children:[\"\\u0623\\u0647\\u0644\\u064B\\u0627 \",l.name]}),(0,S.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12},children:[(0,S.jsx)(\"h2\",{children:\"\\u0623\\u0646\\u0634\\u0626 \\u063A\\u0631\\u0641\\u0629\"}),(0,S.jsx)(\"input\",{\"aria-label\":\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",placeholder:\"\\u0627\\u0633\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",maxLength:40,value:n,onChange:f=>c(f.target.value)}),(0,S.jsx)(\"button\",{className:\"btn primary\",onClick:i,children:\"\\u0625\\u0646\\u0634\\u0627\\u0621\"})]}),(0,S.jsx)(\"h2\",{children:\"\\u0627\\u0644\\u063A\\u0631\\u0641 \\u0627\\u0644\\u0645\\u0641\\u062A\\u0648\\u062D\\u0629\"}),t===null&&(0,S.jsx)(\"div\",{className:\"skeleton\"}),t&&t.length===0&&(0,S.jsx)(\"p\",{className:\"card muted\",children:\"\\u0644\\u0627 \\u062A\\u0648\\u062C\\u062F \\u063A\\u0631\\u0641 \\u0627\\u0644\\u0622\\u0646. \\u0623\\u0646\\u0634\\u0626 \\u0623\\u0648\\u0644 \\u063A\\u0631\\u0641\\u0629 \\u0648\\u0627\\u062F\\u0639\\u064F \\u0623\\u0635\\u062F\\u0642\\u0627\\u0621\\u0643.\"}),t&&t.map(f=>(0,S.jsxs)(\"button\",{className:\"card row\",style:{textAlign:\"start\",cursor:\"pointer\"},onClick:()=>a(f.id),children:[(0,S.jsxs)(\"div\",{className:\"grow\",children:[(0,S.jsx)(\"b\",{children:f.name}),(0,S.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643: \",f.owner,\" \\xB7 \",f.count,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\",f.playing?\" \\xB7 \\u0644\\u0639\\u0628\\u0629 \\u062C\\u0627\\u0631\\u064A\\u0629\":\"\"]})]}),(0,S.jsx)(\"span\",{className:\"pill\",children:\"\\u0627\\u062F\\u062E\\u0644\"})]},f.id)),e&&(0,S.jsx)(\"div\",{className:\"toast\",role:\"alert\",children:e})]})}function oh({id:l,user:t,onExit:a,say:u,toast:e}){let[n,c]=(0,al.useState)(null),[i,f]=(0,al.useState)(\"\"),[o,v]=(0,al.useState)(null),[r,m]=(0,al.useState)(!0),h=(0,al.useRef)(null),z=(0,al.useRef)(null),O=(0,al.useRef)(null),q=(0,al.useRef)(null);q.current=n;let d=(0,al.useCallback)(p=>h.current?.send(p),[]);if((0,al.useEffect)(()=>{z.current=w1((xl,P)=>h.current?.send({t:\"rtc\",to:xl,data:P}),(xl,P)=>{let Da=document.getElementById(\"a-\"+xl);Da||(Da=document.createElement(\"audio\"),Da.id=\"a-\"+xl,Da.autoplay=!0,O.current?.appendChild(Da)),Da.srcObject=P});let p=!1,T=0,M,bl=()=>{let xl=Kf(t,P=>{P.t===\"state\"?(T=0,m(!0),c(P.room)):P.t===\"error\"?(u(ih[P.code]||\"\\u062A\\u0639\\u0630\\u0631 \\u062A\\u0646\\u0641\\u064A\\u0630 \\u0627\\u0644\\u0637\\u0644\\u0628.\"),[\"banned\",\"kicked\",\"no-room\",\"auth\"].includes(P.code)&&(p=!0,a())):P.t===\"kicked\"?(p=!0,u(\"\\u062A\\u0645 \\u0637\\u0631\\u062F\\u0643 \\u0645\\u0646 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629.\"),a()):P.t===\"peer-joined\"?z.current.peerJoined(P.id):P.t===\"rtc\"&&z.current.onSignal(P.from,P.data)},()=>{p||(m(!1),z.current.stop(),M=setTimeout(bl,Math.min(1e3*2**T++,1e4)))});h.current=xl,xl.ready.then(()=>xl.send({t:\"join\",id:l}))};return bl(),()=>{p=!0,clearTimeout(M),h.current?.send({t:\"leave\"}),h.current?.close(),z.current.destroy()}},[l]),(0,al.useEffect)(()=>{if(!n)return;let p=new Set(n.members.map(T=>T.id));O.current?.querySelectorAll(\"audio\").forEach(T=>{p.has(T.id.slice(2))||(T.remove(),z.current.peerLeft(T.id.slice(2)))})},[n?.members.length]),!n)return(0,S.jsx)(\"main\",{className:\"app\",children:(0,S.jsx)(\"div\",{className:\"skeleton\"})});let s=n.ownerId===t.id?\"owner\":n.mods.includes(t.id)?\"mod\":\"member\",y=s!==\"member\",g=p=>n.members.find(T=>T.id===p)?.name||\"\\u061F\",A=n.stage.includes(t.id),x=async()=>{if(A){z.current.stop(),d({t:\"mic-off\"});return}try{await z.current.start(n.members.filter(p=>p.id!==t.id).map(p=>p.id)),d({t:\"mic-on\"})}catch{u(\"\\u0644\\u0645 \\u0646\\u0633\\u062A\\u0637\\u0639 \\u0627\\u0644\\u0648\\u0635\\u0648\\u0644 \\u0625\\u0644\\u0649 \\u0627\\u0644\\u0645\\u064A\\u0643\\u0631\\u0648\\u0641\\u0648\\u0646. \\u062A\\u062D\\u0642\\u0642 \\u0645\\u0646 \\u0627\\u0644\\u0625\\u0630\\u0646 \\u0641\\u064A \\u0627\\u0644\\u0645\\u062A\\u0635\\u0641\\u062D.\")}},E=o&&n.members.find(p=>p.id===o);return(0,S.jsxs)(\"main\",{className:\"app\",children:[(0,S.jsxs)(\"header\",{className:\"row\",children:[(0,S.jsx)(\"button\",{className:\"btn\",onClick:a,\"aria-label\":\"\\u062E\\u0631\\u0648\\u062C\",children:\"\\u062E\\u0631\\u0648\\u062C\"}),(0,S.jsxs)(\"div\",{className:\"grow\",children:[(0,S.jsx)(\"h2\",{children:n.name}),(0,S.jsxs)(\"div\",{className:\"muted\",children:[\"\\u0631\\u0642\\u0645 \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629 \",n.id,\" \\xB7 \",n.members.length,\" \\u0641\\u064A \\u0627\\u0644\\u063A\\u0631\\u0641\\u0629\"]})]})]}),!r&&(0,S.jsx)(\"p\",{className:\"card\",role:\"status\",style:{color:\"var(--color-warning)\"},children:\"\\u0627\\u0646\\u0642\\u0637\\u0639 \\u0627\\u0644\\u0627\\u062A\\u0635\\u0627\\u0644\\u060C \\u0646\\u062D\\u0627\\u0648\\u0644 \\u0627\\u0644\\u0631\\u062C\\u0648\\u0639\\u2026\"}),(0,S.jsx)(\"div\",{ref:O}),(0,S.jsxs)(\"section\",{className:\"card\",\"aria-label\":\"\\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\",children:[(0,S.jsxs)(\"div\",{className:\"stage\",children:[n.stage.map(p=>(0,S.jsxs)(\"button\",{className:\"seat\",onClick:()=>p!==t.id&&v(p),children:[(0,S.jsx)(\"span\",{className:\"avatar speaking\",children:g(p)[0]}),(0,S.jsx)(\"span\",{children:g(p)}),p===n.ownerId?(0,S.jsx)(\"span\",{className:\"pill\",children:\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643\"}):n.mods.includes(p)?(0,S.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0645\\u0634\\u0631\\u0641\"}):null]},p)),n.stage.length===0&&(0,S.jsx)(\"p\",{className:\"muted\",style:{gridColumn:\"1/-1\"},children:\"\\u0627\\u0644\\u0645\\u0646\\u0635\\u0629 \\u0641\\u0627\\u0631\\u063A\\u0629. \\u0627\\u0636\\u063A\\u0637 \\xAB\\u062A\\u062D\\u062F\\u062B\\xBB \\u0644\\u062A\\u0643\\u0648\\u0646 \\u0623\\u0648\\u0644 \\u0627\\u0644\\u0645\\u062A\\u062D\\u062F\\u062B\\u064A\\u0646.\"})]}),(0,S.jsxs)(\"div\",{className:\"row\",style:{marginTop:12},children:[(0,S.jsx)(\"button\",{className:`btn ${A?\"\":\"primary\"}`,onClick:x,children:A?\"\\u0627\\u0646\\u0632\\u0644 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\":\"\\u062A\\u062D\\u062F\\u062B\"}),y&&!n.game&&!n.lobby&&(0,S.jsx)(\"button\",{className:\"btn\",onClick:()=>d({t:\"lobby-open\",size:4}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0644\\u0648\\u062F\\u0648\"})]})]}),n.lobby&&(0,S.jsx)(sh,{lobby:n.lobby,state:n,user:t,canMod:y,nameOf:g,send:d}),n.game&&(0,S.jsx)(dh,{state:n,user:t,canMod:y,nameOf:g,send:d}),(0,S.jsxs)(\"section\",{className:\"card\",\"aria-label\":\"\\u0627\\u0644\\u062F\\u0631\\u062F\\u0634\\u0629\",children:[(0,S.jsxs)(\"div\",{className:\"chat\",\"aria-live\":\"polite\",children:[n.chat.length===0&&(0,S.jsx)(\"span\",{className:\"muted\",children:\"\\u0644\\u0627 \\u0631\\u0633\\u0627\\u0626\\u0644 \\u0628\\u0639\\u062F.\"}),n.chat.map((p,T)=>(0,S.jsxs)(\"div\",{children:[(0,S.jsx)(\"b\",{children:p.name}),\" \",p.text]},T))]}),(0,S.jsxs)(\"form\",{className:\"row\",style:{marginTop:8},onSubmit:p=>{p.preventDefault(),i.trim()&&(d({t:\"chat\",text:i}),f(\"\"))},children:[(0,S.jsx)(\"input\",{\"aria-label\":\"\\u0631\\u0633\\u0627\\u0644\\u0629\",value:i,maxLength:300,onChange:p=>f(p.target.value),placeholder:\"\\u0627\\u0643\\u062A\\u0628 \\u0631\\u0633\\u0627\\u0644\\u0629\"}),(0,S.jsx)(\"button\",{className:\"btn primary\",children:\"\\u0625\\u0631\\u0633\\u0627\\u0644\"})]})]}),(0,S.jsxs)(\"section\",{className:\"card\",children:[(0,S.jsx)(\"h2\",{style:{marginBottom:8},children:\"\\u0627\\u0644\\u0623\\u0639\\u0636\\u0627\\u0621\"}),n.members.map(p=>(0,S.jsxs)(\"div\",{className:\"row\",style:{minHeight:44},children:[(0,S.jsxs)(\"span\",{className:\"grow\",children:[p.name,p.id===t.id?\" (\\u0623\\u0646\\u062A)\":\"\"]}),p.id===n.ownerId&&(0,S.jsx)(\"span\",{className:\"pill\",children:\"\\u0627\\u0644\\u0645\\u0627\\u0644\\u0643\"}),n.mods.includes(p.id)&&(0,S.jsx)(\"span\",{className:\"pill mod\",children:\"\\u0645\\u0634\\u0631\\u0641\"}),y&&p.id!==t.id&&p.id!==n.ownerId&&(0,S.jsx)(\"button\",{className:\"btn\",onClick:()=>v(p.id),children:\"\\u0625\\u062F\\u0627\\u0631\\u0629\"})]},p.id))]}),E&&(0,S.jsxs)(\"div\",{className:\"card\",role:\"dialog\",\"aria-label\":`\\u0625\\u062F\\u0627\\u0631\\u0629 ${E.name}`,style:{position:\"fixed\",inset:\"auto 16px 16px\",maxWidth:448,margin:\"auto\",display:\"grid\",gap:8,boxShadow:\"var(--shadow-pop)\",background:\"var(--color-surface)\"},children:[(0,S.jsx)(\"h2\",{children:E.name}),y&&n.stage.includes(E.id)&&(0,S.jsx)(\"button\",{className:\"btn\",onClick:()=>{d({t:\"stage-remove\",target:E.id}),v(null)},children:\"\\u0623\\u0646\\u0632\\u0644\\u0647 \\u0645\\u0646 \\u0627\\u0644\\u0645\\u0646\\u0635\\u0629\"}),y&&(0,S.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{d({t:\"kick\",target:E.id,minutes:10}),v(null)},children:\"\\u0637\\u0631\\u062F 10 \\u062F\\u0642\\u0627\\u0626\\u0642\"}),s===\"owner\"&&(0,S.jsx)(\"button\",{className:\"btn danger\",onClick:()=>{confirm(\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645 \\u0644\\u0647\\u0630\\u0627 \\u0627\\u0644\\u0634\\u062E\\u0635\\u061F\")&&(d({t:\"kick\",target:E.id,minutes:\"perm\"}),v(null))},children:\"\\u062D\\u0638\\u0631 \\u062F\\u0627\\u0626\\u0645\"}),s===\"owner\"&&(n.mods.includes(E.id)?(0,S.jsx)(\"button\",{className:\"btn\",onClick:()=>{d({t:\"mod-remove\",target:E.id}),v(null)},children:\"\\u0625\\u0632\\u0627\\u0644\\u0629 \\u0627\\u0644\\u0625\\u0634\\u0631\\u0627\\u0641\"}):(0,S.jsx)(\"button\",{className:\"btn\",onClick:()=>{d({t:\"mod-add\",target:E.id}),v(null)},children:\"\\u0627\\u062C\\u0639\\u0644\\u0647 \\u0645\\u0634\\u0631\\u0641\\u064B\\u0627\"})),(0,S.jsx)(\"button\",{className:\"btn\",onClick:()=>v(null),children:\"\\u0625\\u063A\\u0644\\u0627\\u0642\"})]}),e&&(0,S.jsx)(\"div\",{className:\"toast\",role:\"alert\",children:e})]})}function sh({lobby:l,state:t,user:a,canMod:u,nameOf:e,send:n}){let c=l.size===2?[0,2]:[0,1,2,3],i=l.seats.findIndex(f=>f===a.id);return(0,S.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12},\"aria-label\":\"\\u062A\\u062C\\u0647\\u064A\\u0632 \\u0644\\u0648\\u062F\\u0648\",children:[(0,S.jsxs)(\"div\",{className:\"row\",children:[(0,S.jsx)(\"h2\",{className:\"grow\",children:\"\\u0644\\u0648\\u062F\\u0648\"}),u&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"lobby-open\",size:l.size===2?4:2}),children:l.size===2?\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 4 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\":\"\\u0627\\u062C\\u0639\\u0644\\u0647\\u0627 \\u0644\\u0627\\u0639\\u0628\\u064A\\u0646\"}),(0,S.jsx)(\"button\",{className:\"btn\",onClick:()=>n({t:\"lobby-close\"}),children:\"\\u0625\\u0644\\u063A\\u0627\\u0621\"})]})]}),(0,S.jsx)(\"div\",{className:\"stage\",children:c.map(f=>{let o=l.seats[f];return(0,S.jsxs)(\"button\",{className:\"seat\",disabled:!!o&&o!==a.id,onClick:()=>o===a.id?n({t:\"stand\"}):!o&&n({t:\"sit\",seat:f}),children:[(0,S.jsx)(\"span\",{className:`avatar ${o?\"\":\"empty\"}`,style:{borderColor:Na[f]},children:o?e(o)[0]:\"+\"}),(0,S.jsx)(\"span\",{children:uc[f]}),(0,S.jsx)(\"span\",{className:\"muted\",children:o?e(o):\"\\u0627\\u062C\\u0644\\u0633\"})]},f)})}),u&&(0,S.jsx)(\"button\",{className:\"btn primary\",disabled:c.some(f=>!l.seats[f]),onClick:()=>n({t:\"start\"}),children:\"\\u0627\\u0628\\u062F\\u0623 \\u0627\\u0644\\u0644\\u0639\\u0628\"}),!u&&(0,S.jsxs)(\"p\",{className:\"muted\",children:[\"\\u064A\\u0646\\u062A\\u0638\\u0631 \\u0627\\u0644\\u0645\\u0627\\u0644\\u0643 \\u0623\\u0648 \\u0627\\u0644\\u0645\\u0634\\u0631\\u0641 \\u0628\\u062F\\u0621 \\u0627\\u0644\\u0644\\u0639\\u0628\\u0629\",i>=0?\" \\u2014 \\u0623\\u0646\\u062A \\u062C\\u0627\\u0644\\u0633.\":\".\"]})]})}function dh({state:l,user:t,canMod:a,nameOf:u,send:e}){let{game:n}=l,c=n.engine,i=n.players[c.turn]===t.id;return(0,S.jsxs)(\"section\",{className:\"card\",style:{display:\"grid\",gap:12},\"aria-label\":\"\\u0644\\u0639\\u0628\\u0629 \\u0644\\u0648\\u062F\\u0648\",children:[(0,S.jsxs)(\"div\",{className:\"row\",children:[(0,S.jsx)(\"h2\",{className:\"grow\",children:c.winner!==null?`\\u0641\\u0627\\u0632 ${u(n.players[c.winner])}`:`\\u062F\\u0648\\u0631 ${u(n.players[c.turn])} (${uc[c.turn]})`}),a&&(0,S.jsx)(\"button\",{className:\"btn\",onClick:()=>e({t:\"end-game\"}),children:\"\\u0625\\u0646\\u0647\\u0627\\u0621\"})]}),(0,S.jsx)(Ff,{game:n,me:t.id,onMove:f=>e({t:\"move\",pawn:f})}),(0,S.jsxs)(\"div\",{className:\"row\",children:[(0,S.jsx)(\"div\",{className:\"dice\",\"aria-label\":\"\\u0627\\u0644\\u0646\\u0631\\u062F\",children:c.dice??n.last??\"\\xB7\"}),(0,S.jsx)(\"button\",{className:\"btn primary\",disabled:!i||c.phase!==\"roll\",onClick:()=>e({t:\"roll\"}),children:\"\\u0627\\u0631\\u0645\\u0650 \\u0627\\u0644\\u0646\\u0631\\u062F\"}),(0,S.jsx)(\"span\",{className:\"muted\",children:i&&c.phase===\"move\"?\"\\u0627\\u062E\\u062A\\u0631 \\u0642\\u0637\\u0639\\u0629 \\u0644\\u0644\\u062A\\u062D\\u0631\\u064A\\u0643\":i&&c.phase===\"roll\"?\"\\u062F\\u0648\\u0631\\u0643\":\"\"})]})]})}var lm=lt(Ht(),1);(0,P1.createRoot)(document.getElementById(\"root\")).render((0,lm.jsx)(If,{}));})();\n/*! Bundled license information:\n\nscheduler/cjs/scheduler.production.js:\n  (**\n   * @license React\n   * scheduler.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react.production.js:\n  (**\n   * @license React\n   * react.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom.production.js:\n  (**\n   * @license React\n   * react-dom.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact-dom/cjs/react-dom-client.production.js:\n  (**\n   * @license React\n   * react-dom-client.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n\nreact/cjs/react-jsx-runtime.production.js:\n  (**\n   * @license React\n   * react-jsx-runtime.production.js\n   *\n   * Copyright (c) Meta Platforms, Inc. and affiliates.\n   *\n   * This source code is licensed under the MIT license found in the\n   * LICENSE file in the root directory of this source tree.\n   *)\n*/\n","/app.css":":root{--color-bg: #0b0a1f;--color-bg-glow: #2a1b6b;--color-surface: #17153a;--color-surface-raised: #221f52;--color-border: #38347f;--color-border-input: #8f8bdc;--color-text: #f6f5ff;--color-text-muted: #b9b6e6;--color-accent: #ff7a59;--color-accent-2: #ffc145;--color-on-accent: #220a04;--color-danger: #ff8fa3;--color-on-danger: #2d0712;--color-success: #5ee6a8;--color-warning: #ffc145;--color-board: #120f33;--color-board-lane: #27235f;--color-player-red: #ff5d73;--color-player-green: #36e0a0;--color-player-yellow: #ffd23f;--color-player-blue: #5b8cff;--gradient-app: radial-gradient(120% 60% at 50% -10%, var(--color-bg-glow) 0%, var(--color-bg) 70%);--gradient-accent: linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%);--gradient-hero: linear-gradient(135deg, #3b2bb0 0%, #7a2fd0 55%, #d1479b 100%);--font-sans: \"IBM Plex Sans Arabic\", \"Tajawal\", system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif;--font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;--text-xs-size: 12px;--text-xs-line: 18px;--text-xs-weight: 500;--text-sm-size: 14px;--text-sm-line: 22px;--text-sm-weight: 400;--text-base-size: 16px;--text-base-line: 26px;--text-base-weight: 400;--text-lg-size: 20px;--text-lg-line: 30px;--text-lg-weight: 700;--text-xl-size: 28px;--text-xl-line: 38px;--text-xl-weight: 800;--text-display-size: 40px;--text-display-line: 52px;--text-display-weight: 800;--space-0: 0px;--space-1: 4px;--space-2: 8px;--space-3: 12px;--space-4: 16px;--space-5: 24px;--space-6: 32px;--space-7: 48px;--space-8: 64px;--radius-sm: 10px;--radius-md: 16px;--radius-lg: 24px;--radius-xl: 32px;--radius-pill: 999px;--shadow-card: 0 1px 0 rgba(255,255,255,.06) inset, 0 8px 24px rgba(4,3,20,.45);--shadow-pop: 0 20px 48px rgba(4,3,20,.6);--shadow-glow: 0 8px 28px rgba(255,122,89,.35);--motion-fast: .12s;--motion-base: .22s;--motion-ease: cubic-bezier(.2,.8,.2,1);--motion-pawn-step: .18s;--layout-max-width: 480px;--layout-header: 64px;--layout-tab-bar: 72px;--layout-tap-min: 44px;--layout-safe-bottom: env(safe-area-inset-bottom)}html{direction:rtl}body{background:var(--color-bg) var(--gradient-app) no-repeat;color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-base-size);line-height:var(--text-base-line)}:focus-visible{outline:2px solid var(--color-accent);outline-offset:2px}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}*{box-sizing:border-box}body{margin:0;min-height:100vh;background:var(--gradient-app);color:var(--color-text);font-family:var(--font-sans);font-size:var(--text-sm-size);line-height:var(--text-sm-line)}button,input{font:inherit;color:inherit}.app{max-width:480px;margin:0 auto;padding:var(--space-4);display:flex;flex-direction:column;gap:var(--space-4);min-height:100vh}h1,h2,h3{margin:0}h1{font-size:var(--text-xl-size);line-height:var(--text-xl-line);font-weight:800}h2{font-size:var(--text-lg-size);font-weight:700}.card{background:#221f529e;border:1px solid rgba(143,139,220,.22);border-radius:var(--radius-lg);padding:var(--space-4);box-shadow:var(--shadow-card)}.btn{min-height:44px;padding:0 var(--space-4);border-radius:var(--radius-pill);border:1px solid rgba(255,255,255,.14);background:#ffffff1a;cursor:pointer;font-weight:600}.btn.primary{background:var(--gradient-accent);color:var(--color-on-accent);border:0;font-weight:700}.btn.danger{color:var(--color-danger)}.btn:disabled{opacity:.5;cursor:not-allowed}.btn:focus-visible,input:focus-visible,[role=button]:focus-visible{outline:3px solid var(--color-accent-2);outline-offset:2px}input{min-height:44px;width:100%;padding:0 var(--space-4);border-radius:var(--radius-md);border:1px solid var(--color-border-input);background:var(--color-surface)}.row{display:flex;align-items:center;gap:var(--space-3)}.grow{flex-grow:1;min-width:0}.muted{color:var(--color-text-muted);font-size:var(--text-xs-size)}.pill{font-size:11px;font-weight:700;padding:1px 8px;border-radius:var(--radius-pill);background:#ffc1452e;color:var(--color-warning)}.pill.mod{background:#5b8cff33;color:#8fb0ff}.toast{position:fixed;bottom:16px;inset-inline:16px;max-width:448px;margin:auto;background:var(--color-danger);color:var(--color-on-danger);border-radius:var(--radius-md);padding:12px 16px;font-weight:600}.stage{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--space-3);text-align:center}.seat{display:flex;flex-direction:column;align-items:center;gap:4px;min-height:84px;font-size:12px;background:none;border:0;cursor:pointer}.avatar{width:52px;height:52px;border-radius:50%;background:var(--color-surface-raised);border:2px solid var(--color-border);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px}.avatar.speaking{border-color:var(--color-success);box-shadow:0 0 0 3px #5ee6a84d}.avatar.empty{border-style:dashed;color:var(--color-text-muted)}.chat{max-height:180px;overflow:auto;display:flex;flex-direction:column;gap:6px}.board{width:100%;height:auto;display:block;border-radius:var(--radius-lg)}.pulse{animation:pulse 1s ease-in-out infinite}@keyframes pulse{50%{r:.62;opacity:.4}}@media(prefers-reduced-motion:reduce){.pulse{animation:none}}.dice{width:64px;height:64px;border-radius:var(--radius-md);background:#fff;color:#111;font-size:32px;font-weight:800;display:flex;align-items:center;justify-content:center}.skeleton{height:64px;border-radius:var(--radius-lg);background:linear-gradient(90deg,#ffffff0d,#ffffff1f,#ffffff0d)}\n"};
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
        addUser.run(id, name, h(secret), Date.now());
        return { id, name };
      }
      const b = h(secret);
      return same(row.secret_hash, b) || sessionsOf.all(id).some((x) => same(x.secret_hash, b)) ? { id, name: row.name } : null;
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
var server = http.createServer((req, res) => {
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
      user = db.authenticate(id, secret, name);
      if (!user) return send(ws, { t: "error", code: "auth" });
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
