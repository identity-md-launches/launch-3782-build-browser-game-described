(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var _g={exports:{}},qc={},xg={exports:{}},ct={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uo=Symbol.for("react.element"),xx=Symbol.for("react.portal"),yx=Symbol.for("react.fragment"),Mx=Symbol.for("react.strict_mode"),Sx=Symbol.for("react.profiler"),wx=Symbol.for("react.provider"),Ex=Symbol.for("react.context"),Tx=Symbol.for("react.forward_ref"),Ax=Symbol.for("react.suspense"),bx=Symbol.for("react.memo"),Rx=Symbol.for("react.lazy"),Wp=Symbol.iterator;function Cx(t){return t===null||typeof t!="object"?null:(t=Wp&&t[Wp]||t["@@iterator"],typeof t=="function"?t:null)}var yg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Mg=Object.assign,Sg={};function ga(t,e,n){this.props=t,this.context=e,this.refs=Sg,this.updater=n||yg}ga.prototype.isReactComponent={};ga.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ga.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function wg(){}wg.prototype=ga.prototype;function pd(t,e,n){this.props=t,this.context=e,this.refs=Sg,this.updater=n||yg}var md=pd.prototype=new wg;md.constructor=pd;Mg(md,ga.prototype);md.isPureReactComponent=!0;var Xp=Array.isArray,Eg=Object.prototype.hasOwnProperty,gd={current:null},Tg={key:!0,ref:!0,__self:!0,__source:!0};function Ag(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Eg.call(e,i)&&!Tg.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var c=Array(o),l=0;l<o;l++)c[l]=arguments[l+2];r.children=c}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Uo,type:t,key:s,ref:a,props:r,_owner:gd.current}}function Px(t,e){return{$$typeof:Uo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function vd(t){return typeof t=="object"&&t!==null&&t.$$typeof===Uo}function Lx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var qp=/\/+/g;function pu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Lx(""+t.key):e.toString(36)}function Gl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Uo:case xx:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+pu(a,0):i,Xp(r)?(n="",t!=null&&(n=t.replace(qp,"$&/")+"/"),Gl(r,e,n,"",function(l){return l})):r!=null&&(vd(r)&&(r=Px(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(qp,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Xp(t))for(var o=0;o<t.length;o++){s=t[o];var c=i+pu(s,o);a+=Gl(s,e,n,c,r)}else if(c=Cx(t),typeof c=="function")for(t=c.call(t),o=0;!(s=t.next()).done;)s=s.value,c=i+pu(s,o++),a+=Gl(s,e,n,c,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Xo(t,e,n){if(t==null)return t;var i=[],r=0;return Gl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Dx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Un={current:null},Vl={transition:null},Ix={ReactCurrentDispatcher:Un,ReactCurrentBatchConfig:Vl,ReactCurrentOwner:gd};function bg(){throw Error("act(...) is not supported in production builds of React.")}ct.Children={map:Xo,forEach:function(t,e,n){Xo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Xo(t,function(){e++}),e},toArray:function(t){return Xo(t,function(e){return e})||[]},only:function(t){if(!vd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ct.Component=ga;ct.Fragment=yx;ct.Profiler=Sx;ct.PureComponent=pd;ct.StrictMode=Mx;ct.Suspense=Ax;ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ix;ct.act=bg;ct.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Mg({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=gd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(c in e)Eg.call(e,c)&&!Tg.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&o!==void 0?o[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){o=Array(c);for(var l=0;l<c;l++)o[l]=arguments[l+2];i.children=o}return{$$typeof:Uo,type:t.type,key:r,ref:s,props:i,_owner:a}};ct.createContext=function(t){return t={$$typeof:Ex,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:wx,_context:t},t.Consumer=t};ct.createElement=Ag;ct.createFactory=function(t){var e=Ag.bind(null,t);return e.type=t,e};ct.createRef=function(){return{current:null}};ct.forwardRef=function(t){return{$$typeof:Tx,render:t}};ct.isValidElement=vd;ct.lazy=function(t){return{$$typeof:Rx,_payload:{_status:-1,_result:t},_init:Dx}};ct.memo=function(t,e){return{$$typeof:bx,type:t,compare:e===void 0?null:e}};ct.startTransition=function(t){var e=Vl.transition;Vl.transition={};try{t()}finally{Vl.transition=e}};ct.unstable_act=bg;ct.useCallback=function(t,e){return Un.current.useCallback(t,e)};ct.useContext=function(t){return Un.current.useContext(t)};ct.useDebugValue=function(){};ct.useDeferredValue=function(t){return Un.current.useDeferredValue(t)};ct.useEffect=function(t,e){return Un.current.useEffect(t,e)};ct.useId=function(){return Un.current.useId()};ct.useImperativeHandle=function(t,e,n){return Un.current.useImperativeHandle(t,e,n)};ct.useInsertionEffect=function(t,e){return Un.current.useInsertionEffect(t,e)};ct.useLayoutEffect=function(t,e){return Un.current.useLayoutEffect(t,e)};ct.useMemo=function(t,e){return Un.current.useMemo(t,e)};ct.useReducer=function(t,e,n){return Un.current.useReducer(t,e,n)};ct.useRef=function(t){return Un.current.useRef(t)};ct.useState=function(t){return Un.current.useState(t)};ct.useSyncExternalStore=function(t,e,n){return Un.current.useSyncExternalStore(t,e,n)};ct.useTransition=function(){return Un.current.useTransition()};ct.version="18.3.1";xg.exports=ct;var $a=xg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nx=$a,Ux=Symbol.for("react.element"),Fx=Symbol.for("react.fragment"),Ox=Object.prototype.hasOwnProperty,zx=Nx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,kx={key:!0,ref:!0,__self:!0,__source:!0};function Rg(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Ox.call(e,i)&&!kx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Ux,type:t,key:s,ref:a,props:r,_owner:zx.current}}qc.Fragment=Fx;qc.jsx=Rg;qc.jsxs=Rg;_g.exports=qc;var Cg=_g.exports;const Bx="arcade-sdk",Hx="arcade-host",Pg=2,bf=/^[a-z][a-z0-9-]{1,23}$/,Lg=4096;let Wl={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Yp=!1,Rf=new Set,Cf="",Pf=null,Ka=!1,Lf=null,Ba=!1,Xl="",Ha=null;function Jr(t){window.parent!==window&&window.parent.postMessage({ns:Bx,v:Pg,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Hx||e.v!==Pg||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Rf=new Set(e.owned.filter(n=>typeof n=="string"&&bf.test(n))),typeof e.saved=="string"&&e.saved.length<=Lg&&(Cf=e.saved),Ba=e.store===!0,Xl=typeof e.coin=="string"&&bf.test(e.coin)?e.coin:"",Ha==null||Ha(),Ha=null):e.type==="continue"&&Ka&&Pf?(Ka=!1,Pf()):e.type==="pause"&&Lf&&Lf())});function Gx(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Ha=()=>{window.clearTimeout(n),e()},Jr({type:"hello"})})}const _n={ready(){Yp||(Yp=!0,Jr({type:"ready"}))},gameplayStart(){Ka=!1,Jr({type:"gameplayStart"})},gameOver(t,e){Ka=!e,Jr({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Wl=t},owns(t){return Rf.has(t)},setOwnedForPreview(t){Rf=new Set(t.filter(e=>bf.test(e)))},onContinue(t){Pf=t},onPause(t){Lf=t},hasStore(){return Ba},hasContinue(){return Ba&&Xl!==""},openStore(){Ba&&Jr({type:"store"})},offerContinue(){Ba&&Xl&&Ka&&Jr({type:"store",item:Xl})},loadSaved(){return Cf},save(t){t.length>Lg||(Cf=t,Jr({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Wl,stats:{...Wl.stats},camera:[...Wl.camera]}),writable:!1,configurable:!1});var Dg={exports:{}},ti={},Ig={exports:{}},Ng={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(V,k){var W=V.length;V.push(k);e:for(;0<W;){var ie=W-1>>>1,he=V[ie];if(0<r(he,k))V[ie]=k,V[W]=he,W=ie;else break e}}function n(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var k=V[0],W=V.pop();if(W!==k){V[0]=W;e:for(var ie=0,he=V.length,Ee=he>>>1;ie<Ee;){var ae=2*(ie+1)-1,ve=V[ae],de=ae+1,z=V[de];if(0>r(ve,W))de<he&&0>r(z,ve)?(V[ie]=z,V[de]=W,ie=de):(V[ie]=ve,V[ae]=W,ie=ae);else if(de<he&&0>r(z,W))V[ie]=z,V[de]=W,ie=de;else break e}}return k}function r(V,k){var W=V.sortIndex-k.sortIndex;return W!==0?W:V.id-k.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var c=[],l=[],f=1,d=null,h=3,g=!1,x=!1,p=!1,m=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function M(V){for(var k=n(l);k!==null;){if(k.callback===null)i(l);else if(k.startTime<=V)i(l),k.sortIndex=k.expirationTime,e(c,k);else break;k=n(l)}}function S(V){if(p=!1,M(V),!x)if(n(c)!==null)x=!0,J(A);else{var k=n(l);k!==null&&G(S,k.startTime-V)}}function A(V,k){x=!1,p&&(p=!1,u(w),w=-1),g=!0;var W=h;try{for(M(k),d=n(c);d!==null&&(!(d.expirationTime>k)||V&&!C());){var ie=d.callback;if(typeof ie=="function"){d.callback=null,h=d.priorityLevel;var he=ie(d.expirationTime<=k);k=t.unstable_now(),typeof he=="function"?d.callback=he:d===n(c)&&i(c),M(k)}else i(c);d=n(c)}if(d!==null)var Ee=!0;else{var ae=n(l);ae!==null&&G(S,ae.startTime-k),Ee=!1}return Ee}finally{d=null,h=W,g=!1}}var b=!1,_=null,w=-1,P=5,R=-1;function C(){return!(t.unstable_now()-R<P)}function I(){if(_!==null){var V=t.unstable_now();R=V;var k=!0;try{k=_(!0,V)}finally{k?U():(b=!1,_=null)}}else b=!1}var U;if(typeof v=="function")U=function(){v(I)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,q=D.port2;D.port1.onmessage=I,U=function(){q.postMessage(null)}}else U=function(){m(I,0)};function J(V){_=V,b||(b=!0,U())}function G(V,k){w=m(function(){V(t.unstable_now())},k)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(V){V.callback=null},t.unstable_continueExecution=function(){x||g||(x=!0,J(A))},t.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<V?Math.floor(1e3/V):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(V){switch(h){case 1:case 2:case 3:var k=3;break;default:k=h}var W=h;h=k;try{return V()}finally{h=W}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(V,k){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var W=h;h=V;try{return k()}finally{h=W}},t.unstable_scheduleCallback=function(V,k,W){var ie=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?ie+W:ie):W=ie,V){case 1:var he=-1;break;case 2:he=250;break;case 5:he=1073741823;break;case 4:he=1e4;break;default:he=5e3}return he=W+he,V={id:f++,callback:k,priorityLevel:V,startTime:W,expirationTime:he,sortIndex:-1},W>ie?(V.sortIndex=W,e(l,V),n(c)===null&&V===n(l)&&(p?(u(w),w=-1):p=!0,G(S,W-ie))):(V.sortIndex=he,e(c,V),x||g||(x=!0,J(A))),V},t.unstable_shouldYield=C,t.unstable_wrapCallback=function(V){var k=h;return function(){var W=h;h=k;try{return V.apply(this,arguments)}finally{h=W}}}})(Ng);Ig.exports=Ng;var Vx=Ig.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wx=$a,ei=Vx;function Te(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ug=new Set,ao={};function ms(t,e){ra(t,e),ra(t+"Capture",e)}function ra(t,e){for(ao[t]=e,t=0;t<e.length;t++)Ug.add(e[t])}var rr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Df=Object.prototype.hasOwnProperty,Xx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,$p={},Kp={};function qx(t){return Df.call(Kp,t)?!0:Df.call($p,t)?!1:Xx.test(t)?Kp[t]=!0:($p[t]=!0,!1)}function Yx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function $x(t,e,n,i){if(e===null||typeof e>"u"||Yx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Fn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var pn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){pn[t]=new Fn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];pn[e]=new Fn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){pn[t]=new Fn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){pn[t]=new Fn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){pn[t]=new Fn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){pn[t]=new Fn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){pn[t]=new Fn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){pn[t]=new Fn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){pn[t]=new Fn(t,5,!1,t.toLowerCase(),null,!1,!1)});var _d=/[\-:]([a-z])/g;function xd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(_d,xd);pn[e]=new Fn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(_d,xd);pn[e]=new Fn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(_d,xd);pn[e]=new Fn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){pn[t]=new Fn(t,1,!1,t.toLowerCase(),null,!1,!1)});pn.xlinkHref=new Fn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){pn[t]=new Fn(t,1,!1,t.toLowerCase(),null,!0,!0)});function yd(t,e,n,i){var r=pn.hasOwnProperty(e)?pn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&($x(e,n,r,i)&&(n=null),i||r===null?qx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var lr=Wx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,qo=Symbol.for("react.element"),zs=Symbol.for("react.portal"),ks=Symbol.for("react.fragment"),Md=Symbol.for("react.strict_mode"),If=Symbol.for("react.profiler"),Fg=Symbol.for("react.provider"),Og=Symbol.for("react.context"),Sd=Symbol.for("react.forward_ref"),Nf=Symbol.for("react.suspense"),Uf=Symbol.for("react.suspense_list"),wd=Symbol.for("react.memo"),vr=Symbol.for("react.lazy"),zg=Symbol.for("react.offscreen"),Zp=Symbol.iterator;function wa(t){return t===null||typeof t!="object"?null:(t=Zp&&t[Zp]||t["@@iterator"],typeof t=="function"?t:null)}var zt=Object.assign,mu;function Ga(t){if(mu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);mu=e&&e[1]||""}return`
`+mu+t}var gu=!1;function vu(t,e){if(!t||gu)return"";gu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(l){var i=l}Reflect.construct(t,[],e)}else{try{e.call()}catch(l){i=l}t.call(e.prototype)}else{try{throw Error()}catch(l){i=l}t()}}catch(l){if(l&&i&&typeof l.stack=="string"){for(var r=l.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var c=`
`+r[a].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=a&&0<=o);break}}}finally{gu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ga(t):""}function Kx(t){switch(t.tag){case 5:return Ga(t.type);case 16:return Ga("Lazy");case 13:return Ga("Suspense");case 19:return Ga("SuspenseList");case 0:case 2:case 15:return t=vu(t.type,!1),t;case 11:return t=vu(t.type.render,!1),t;case 1:return t=vu(t.type,!0),t;default:return""}}function Ff(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ks:return"Fragment";case zs:return"Portal";case If:return"Profiler";case Md:return"StrictMode";case Nf:return"Suspense";case Uf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Og:return(t.displayName||"Context")+".Consumer";case Fg:return(t._context.displayName||"Context")+".Provider";case Sd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case wd:return e=t.displayName||null,e!==null?e:Ff(t.type)||"Memo";case vr:e=t._payload,t=t._init;try{return Ff(t(e))}catch{}}return null}function Zx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ff(e);case 8:return e===Md?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ur(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function kg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Qx(t){var e=kg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Yo(t){t._valueTracker||(t._valueTracker=Qx(t))}function Bg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=kg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function fc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Of(t,e){var n=e.checked;return zt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Qp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Ur(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Hg(t,e){e=e.checked,e!=null&&yd(t,"checked",e,!1)}function zf(t,e){Hg(t,e);var n=Ur(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?kf(t,e.type,n):e.hasOwnProperty("defaultValue")&&kf(t,e.type,Ur(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Jp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function kf(t,e,n){(e!=="number"||fc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Va=Array.isArray;function Qs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Ur(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Bf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Te(91));return zt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function jp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Te(92));if(Va(n)){if(1<n.length)throw Error(Te(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Ur(n)}}function Gg(t,e){var n=Ur(e.value),i=Ur(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function em(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Vg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Hf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Vg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var $o,Wg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for($o=$o||document.createElement("div"),$o.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=$o.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function oo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Za={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Jx=["Webkit","ms","Moz","O"];Object.keys(Za).forEach(function(t){Jx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Za[e]=Za[t]})});function Xg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Za.hasOwnProperty(t)&&Za[t]?(""+e).trim():e+"px"}function qg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Xg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var jx=zt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Gf(t,e){if(e){if(jx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Te(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Te(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Te(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Te(62))}}function Vf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Wf=null;function Ed(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Xf=null,Js=null,js=null;function tm(t){if(t=zo(t)){if(typeof Xf!="function")throw Error(Te(280));var e=t.stateNode;e&&(e=Qc(e),Xf(t.stateNode,t.type,e))}}function Yg(t){Js?js?js.push(t):js=[t]:Js=t}function $g(){if(Js){var t=Js,e=js;if(js=Js=null,tm(t),e)for(t=0;t<e.length;t++)tm(e[t])}}function Kg(t,e){return t(e)}function Zg(){}var _u=!1;function Qg(t,e,n){if(_u)return t(e,n);_u=!0;try{return Kg(t,e,n)}finally{_u=!1,(Js!==null||js!==null)&&(Zg(),$g())}}function lo(t,e){var n=t.stateNode;if(n===null)return null;var i=Qc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Te(231,e,typeof n));return n}var qf=!1;if(rr)try{var Ea={};Object.defineProperty(Ea,"passive",{get:function(){qf=!0}}),window.addEventListener("test",Ea,Ea),window.removeEventListener("test",Ea,Ea)}catch{qf=!1}function ey(t,e,n,i,r,s,a,o,c){var l=Array.prototype.slice.call(arguments,3);try{e.apply(n,l)}catch(f){this.onError(f)}}var Qa=!1,hc=null,dc=!1,Yf=null,ty={onError:function(t){Qa=!0,hc=t}};function ny(t,e,n,i,r,s,a,o,c){Qa=!1,hc=null,ey.apply(ty,arguments)}function iy(t,e,n,i,r,s,a,o,c){if(ny.apply(this,arguments),Qa){if(Qa){var l=hc;Qa=!1,hc=null}else throw Error(Te(198));dc||(dc=!0,Yf=l)}}function gs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Jg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function nm(t){if(gs(t)!==t)throw Error(Te(188))}function ry(t){var e=t.alternate;if(!e){if(e=gs(t),e===null)throw Error(Te(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return nm(r),t;if(s===i)return nm(r),e;s=s.sibling}throw Error(Te(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(Te(189))}}if(n.alternate!==i)throw Error(Te(190))}if(n.tag!==3)throw Error(Te(188));return n.stateNode.current===n?t:e}function jg(t){return t=ry(t),t!==null?ev(t):null}function ev(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=ev(t);if(e!==null)return e;t=t.sibling}return null}var tv=ei.unstable_scheduleCallback,im=ei.unstable_cancelCallback,sy=ei.unstable_shouldYield,ay=ei.unstable_requestPaint,Vt=ei.unstable_now,oy=ei.unstable_getCurrentPriorityLevel,Td=ei.unstable_ImmediatePriority,nv=ei.unstable_UserBlockingPriority,pc=ei.unstable_NormalPriority,ly=ei.unstable_LowPriority,iv=ei.unstable_IdlePriority,Yc=null,Oi=null;function cy(t){if(Oi&&typeof Oi.onCommitFiberRoot=="function")try{Oi.onCommitFiberRoot(Yc,t,void 0,(t.current.flags&128)===128)}catch{}}var bi=Math.clz32?Math.clz32:hy,uy=Math.log,fy=Math.LN2;function hy(t){return t>>>=0,t===0?32:31-(uy(t)/fy|0)|0}var Ko=64,Zo=4194304;function Wa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function mc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Wa(o):(s&=a,s!==0&&(i=Wa(s)))}else a=n&~r,a!==0?i=Wa(a):s!==0&&(i=Wa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-bi(e),r=1<<n,i|=t[n],e&=~r;return i}function dy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function py(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-bi(s),o=1<<a,c=r[a];c===-1?(!(o&n)||o&i)&&(r[a]=dy(o,e)):c<=e&&(t.expiredLanes|=o),s&=~o}}function $f(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function rv(){var t=Ko;return Ko<<=1,!(Ko&4194240)&&(Ko=64),t}function xu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Fo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-bi(e),t[e]=n}function my(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-bi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Ad(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-bi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var At=0;function sv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var av,bd,ov,lv,cv,Kf=!1,Qo=[],br=null,Rr=null,Cr=null,co=new Map,uo=new Map,yr=[],gy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function rm(t,e){switch(t){case"focusin":case"focusout":br=null;break;case"dragenter":case"dragleave":Rr=null;break;case"mouseover":case"mouseout":Cr=null;break;case"pointerover":case"pointerout":co.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":uo.delete(e.pointerId)}}function Ta(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=zo(e),e!==null&&bd(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function vy(t,e,n,i,r){switch(e){case"focusin":return br=Ta(br,t,e,n,i,r),!0;case"dragenter":return Rr=Ta(Rr,t,e,n,i,r),!0;case"mouseover":return Cr=Ta(Cr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return co.set(s,Ta(co.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,uo.set(s,Ta(uo.get(s)||null,t,e,n,i,r)),!0}return!1}function uv(t){var e=ts(t.target);if(e!==null){var n=gs(e);if(n!==null){if(e=n.tag,e===13){if(e=Jg(n),e!==null){t.blockedOn=e,cv(t.priority,function(){ov(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ql(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Zf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Wf=i,n.target.dispatchEvent(i),Wf=null}else return e=zo(n),e!==null&&bd(e),t.blockedOn=n,!1;e.shift()}return!0}function sm(t,e,n){ql(t)&&n.delete(e)}function _y(){Kf=!1,br!==null&&ql(br)&&(br=null),Rr!==null&&ql(Rr)&&(Rr=null),Cr!==null&&ql(Cr)&&(Cr=null),co.forEach(sm),uo.forEach(sm)}function Aa(t,e){t.blockedOn===e&&(t.blockedOn=null,Kf||(Kf=!0,ei.unstable_scheduleCallback(ei.unstable_NormalPriority,_y)))}function fo(t){function e(r){return Aa(r,t)}if(0<Qo.length){Aa(Qo[0],t);for(var n=1;n<Qo.length;n++){var i=Qo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(br!==null&&Aa(br,t),Rr!==null&&Aa(Rr,t),Cr!==null&&Aa(Cr,t),co.forEach(e),uo.forEach(e),n=0;n<yr.length;n++)i=yr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<yr.length&&(n=yr[0],n.blockedOn===null);)uv(n),n.blockedOn===null&&yr.shift()}var ea=lr.ReactCurrentBatchConfig,gc=!0;function xy(t,e,n,i){var r=At,s=ea.transition;ea.transition=null;try{At=1,Rd(t,e,n,i)}finally{At=r,ea.transition=s}}function yy(t,e,n,i){var r=At,s=ea.transition;ea.transition=null;try{At=4,Rd(t,e,n,i)}finally{At=r,ea.transition=s}}function Rd(t,e,n,i){if(gc){var r=Zf(t,e,n,i);if(r===null)Cu(t,e,i,vc,n),rm(t,i);else if(vy(r,t,e,n,i))i.stopPropagation();else if(rm(t,i),e&4&&-1<gy.indexOf(t)){for(;r!==null;){var s=zo(r);if(s!==null&&av(s),s=Zf(t,e,n,i),s===null&&Cu(t,e,i,vc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Cu(t,e,i,null,n)}}var vc=null;function Zf(t,e,n,i){if(vc=null,t=Ed(i),t=ts(t),t!==null)if(e=gs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Jg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return vc=t,null}function fv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(oy()){case Td:return 1;case nv:return 4;case pc:case ly:return 16;case iv:return 536870912;default:return 16}default:return 16}}var wr=null,Cd=null,Yl=null;function hv(){if(Yl)return Yl;var t,e=Cd,n=e.length,i,r="value"in wr?wr.value:wr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Yl=r.slice(t,1<i?1-i:void 0)}function $l(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Jo(){return!0}function am(){return!1}function ni(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Jo:am,this.isPropagationStopped=am,this}return zt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Jo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Jo)},persist:function(){},isPersistent:Jo}),e}var va={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pd=ni(va),Oo=zt({},va,{view:0,detail:0}),My=ni(Oo),yu,Mu,ba,$c=zt({},Oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ld,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ba&&(ba&&t.type==="mousemove"?(yu=t.screenX-ba.screenX,Mu=t.screenY-ba.screenY):Mu=yu=0,ba=t),yu)},movementY:function(t){return"movementY"in t?t.movementY:Mu}}),om=ni($c),Sy=zt({},$c,{dataTransfer:0}),wy=ni(Sy),Ey=zt({},Oo,{relatedTarget:0}),Su=ni(Ey),Ty=zt({},va,{animationName:0,elapsedTime:0,pseudoElement:0}),Ay=ni(Ty),by=zt({},va,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Ry=ni(by),Cy=zt({},va,{data:0}),lm=ni(Cy),Py={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ly={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Dy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Iy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Dy[t])?!!e[t]:!1}function Ld(){return Iy}var Ny=zt({},Oo,{key:function(t){if(t.key){var e=Py[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=$l(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ly[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ld,charCode:function(t){return t.type==="keypress"?$l(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?$l(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Uy=ni(Ny),Fy=zt({},$c,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cm=ni(Fy),Oy=zt({},Oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ld}),zy=ni(Oy),ky=zt({},va,{propertyName:0,elapsedTime:0,pseudoElement:0}),By=ni(ky),Hy=zt({},$c,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Gy=ni(Hy),Vy=[9,13,27,32],Dd=rr&&"CompositionEvent"in window,Ja=null;rr&&"documentMode"in document&&(Ja=document.documentMode);var Wy=rr&&"TextEvent"in window&&!Ja,dv=rr&&(!Dd||Ja&&8<Ja&&11>=Ja),um=" ",fm=!1;function pv(t,e){switch(t){case"keyup":return Vy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function mv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Bs=!1;function Xy(t,e){switch(t){case"compositionend":return mv(e);case"keypress":return e.which!==32?null:(fm=!0,um);case"textInput":return t=e.data,t===um&&fm?null:t;default:return null}}function qy(t,e){if(Bs)return t==="compositionend"||!Dd&&pv(t,e)?(t=hv(),Yl=Cd=wr=null,Bs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return dv&&e.locale!=="ko"?null:e.data;default:return null}}var Yy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Yy[t.type]:e==="textarea"}function gv(t,e,n,i){Yg(i),e=_c(e,"onChange"),0<e.length&&(n=new Pd("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ja=null,ho=null;function $y(t){bv(t,0)}function Kc(t){var e=Vs(t);if(Bg(e))return t}function Ky(t,e){if(t==="change")return e}var vv=!1;if(rr){var wu;if(rr){var Eu="oninput"in document;if(!Eu){var dm=document.createElement("div");dm.setAttribute("oninput","return;"),Eu=typeof dm.oninput=="function"}wu=Eu}else wu=!1;vv=wu&&(!document.documentMode||9<document.documentMode)}function pm(){ja&&(ja.detachEvent("onpropertychange",_v),ho=ja=null)}function _v(t){if(t.propertyName==="value"&&Kc(ho)){var e=[];gv(e,ho,t,Ed(t)),Qg($y,e)}}function Zy(t,e,n){t==="focusin"?(pm(),ja=e,ho=n,ja.attachEvent("onpropertychange",_v)):t==="focusout"&&pm()}function Qy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Kc(ho)}function Jy(t,e){if(t==="click")return Kc(e)}function jy(t,e){if(t==="input"||t==="change")return Kc(e)}function eM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ci=typeof Object.is=="function"?Object.is:eM;function po(t,e){if(Ci(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Df.call(e,r)||!Ci(t[r],e[r]))return!1}return!0}function mm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function gm(t,e){var n=mm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=mm(n)}}function xv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?xv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function yv(){for(var t=window,e=fc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=fc(t.document)}return e}function Id(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function tM(t){var e=yv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&xv(n.ownerDocument.documentElement,n)){if(i!==null&&Id(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=gm(n,s);var a=gm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var nM=rr&&"documentMode"in document&&11>=document.documentMode,Hs=null,Qf=null,eo=null,Jf=!1;function vm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Jf||Hs==null||Hs!==fc(i)||(i=Hs,"selectionStart"in i&&Id(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),eo&&po(eo,i)||(eo=i,i=_c(Qf,"onSelect"),0<i.length&&(e=new Pd("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Hs)))}function jo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Gs={animationend:jo("Animation","AnimationEnd"),animationiteration:jo("Animation","AnimationIteration"),animationstart:jo("Animation","AnimationStart"),transitionend:jo("Transition","TransitionEnd")},Tu={},Mv={};rr&&(Mv=document.createElement("div").style,"AnimationEvent"in window||(delete Gs.animationend.animation,delete Gs.animationiteration.animation,delete Gs.animationstart.animation),"TransitionEvent"in window||delete Gs.transitionend.transition);function Zc(t){if(Tu[t])return Tu[t];if(!Gs[t])return t;var e=Gs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Mv)return Tu[t]=e[n];return t}var Sv=Zc("animationend"),wv=Zc("animationiteration"),Ev=Zc("animationstart"),Tv=Zc("transitionend"),Av=new Map,_m="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function zr(t,e){Av.set(t,e),ms(e,[t])}for(var Au=0;Au<_m.length;Au++){var bu=_m[Au],iM=bu.toLowerCase(),rM=bu[0].toUpperCase()+bu.slice(1);zr(iM,"on"+rM)}zr(Sv,"onAnimationEnd");zr(wv,"onAnimationIteration");zr(Ev,"onAnimationStart");zr("dblclick","onDoubleClick");zr("focusin","onFocus");zr("focusout","onBlur");zr(Tv,"onTransitionEnd");ra("onMouseEnter",["mouseout","mouseover"]);ra("onMouseLeave",["mouseout","mouseover"]);ra("onPointerEnter",["pointerout","pointerover"]);ra("onPointerLeave",["pointerout","pointerover"]);ms("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ms("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ms("onBeforeInput",["compositionend","keypress","textInput","paste"]);ms("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ms("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ms("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Xa));function xm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,iy(i,e,void 0,t),t.currentTarget=null}function bv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],c=o.instance,l=o.currentTarget;if(o=o.listener,c!==s&&r.isPropagationStopped())break e;xm(r,o,l),s=c}else for(a=0;a<i.length;a++){if(o=i[a],c=o.instance,l=o.currentTarget,o=o.listener,c!==s&&r.isPropagationStopped())break e;xm(r,o,l),s=c}}}if(dc)throw t=Yf,dc=!1,Yf=null,t}function Ct(t,e){var n=e[ih];n===void 0&&(n=e[ih]=new Set);var i=t+"__bubble";n.has(i)||(Rv(e,t,2,!1),n.add(i))}function Ru(t,e,n){var i=0;e&&(i|=4),Rv(n,t,i,e)}var el="_reactListening"+Math.random().toString(36).slice(2);function mo(t){if(!t[el]){t[el]=!0,Ug.forEach(function(n){n!=="selectionchange"&&(sM.has(n)||Ru(n,!1,t),Ru(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[el]||(e[el]=!0,Ru("selectionchange",!1,e))}}function Rv(t,e,n,i){switch(fv(e)){case 1:var r=xy;break;case 4:r=yy;break;default:r=Rd}n=r.bind(null,e,n,t),r=void 0,!qf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Cu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ts(o),a===null)return;if(c=a.tag,c===5||c===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Qg(function(){var l=s,f=Ed(n),d=[];e:{var h=Av.get(t);if(h!==void 0){var g=Pd,x=t;switch(t){case"keypress":if($l(n)===0)break e;case"keydown":case"keyup":g=Uy;break;case"focusin":x="focus",g=Su;break;case"focusout":x="blur",g=Su;break;case"beforeblur":case"afterblur":g=Su;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=om;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=wy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=zy;break;case Sv:case wv:case Ev:g=Ay;break;case Tv:g=By;break;case"scroll":g=My;break;case"wheel":g=Gy;break;case"copy":case"cut":case"paste":g=Ry;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=cm}var p=(e&4)!==0,m=!p&&t==="scroll",u=p?h!==null?h+"Capture":null:h;p=[];for(var v=l,M;v!==null;){M=v;var S=M.stateNode;if(M.tag===5&&S!==null&&(M=S,u!==null&&(S=lo(v,u),S!=null&&p.push(go(v,S,M)))),m)break;v=v.return}0<p.length&&(h=new g(h,x,null,n,f),d.push({event:h,listeners:p}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",g=t==="mouseout"||t==="pointerout",h&&n!==Wf&&(x=n.relatedTarget||n.fromElement)&&(ts(x)||x[sr]))break e;if((g||h)&&(h=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,g?(x=n.relatedTarget||n.toElement,g=l,x=x?ts(x):null,x!==null&&(m=gs(x),x!==m||x.tag!==5&&x.tag!==6)&&(x=null)):(g=null,x=l),g!==x)){if(p=om,S="onMouseLeave",u="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(p=cm,S="onPointerLeave",u="onPointerEnter",v="pointer"),m=g==null?h:Vs(g),M=x==null?h:Vs(x),h=new p(S,v+"leave",g,n,f),h.target=m,h.relatedTarget=M,S=null,ts(f)===l&&(p=new p(u,v+"enter",x,n,f),p.target=M,p.relatedTarget=m,S=p),m=S,g&&x)t:{for(p=g,u=x,v=0,M=p;M;M=ys(M))v++;for(M=0,S=u;S;S=ys(S))M++;for(;0<v-M;)p=ys(p),v--;for(;0<M-v;)u=ys(u),M--;for(;v--;){if(p===u||u!==null&&p===u.alternate)break t;p=ys(p),u=ys(u)}p=null}else p=null;g!==null&&ym(d,h,g,p,!1),x!==null&&m!==null&&ym(d,m,x,p,!0)}}e:{if(h=l?Vs(l):window,g=h.nodeName&&h.nodeName.toLowerCase(),g==="select"||g==="input"&&h.type==="file")var A=Ky;else if(hm(h))if(vv)A=jy;else{A=Qy;var b=Zy}else(g=h.nodeName)&&g.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(A=Jy);if(A&&(A=A(t,l))){gv(d,A,n,f);break e}b&&b(t,h,l),t==="focusout"&&(b=h._wrapperState)&&b.controlled&&h.type==="number"&&kf(h,"number",h.value)}switch(b=l?Vs(l):window,t){case"focusin":(hm(b)||b.contentEditable==="true")&&(Hs=b,Qf=l,eo=null);break;case"focusout":eo=Qf=Hs=null;break;case"mousedown":Jf=!0;break;case"contextmenu":case"mouseup":case"dragend":Jf=!1,vm(d,n,f);break;case"selectionchange":if(nM)break;case"keydown":case"keyup":vm(d,n,f)}var _;if(Dd)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Bs?pv(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(dv&&n.locale!=="ko"&&(Bs||w!=="onCompositionStart"?w==="onCompositionEnd"&&Bs&&(_=hv()):(wr=f,Cd="value"in wr?wr.value:wr.textContent,Bs=!0)),b=_c(l,w),0<b.length&&(w=new lm(w,t,null,n,f),d.push({event:w,listeners:b}),_?w.data=_:(_=mv(n),_!==null&&(w.data=_)))),(_=Wy?Xy(t,n):qy(t,n))&&(l=_c(l,"onBeforeInput"),0<l.length&&(f=new lm("onBeforeInput","beforeinput",null,n,f),d.push({event:f,listeners:l}),f.data=_))}bv(d,e)})}function go(t,e,n){return{instance:t,listener:e,currentTarget:n}}function _c(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=lo(t,n),s!=null&&i.unshift(go(t,s,r)),s=lo(t,e),s!=null&&i.push(go(t,s,r))),t=t.return}return i}function ys(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function ym(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,c=o.alternate,l=o.stateNode;if(c!==null&&c===i)break;o.tag===5&&l!==null&&(o=l,r?(c=lo(n,s),c!=null&&a.unshift(go(n,c,o))):r||(c=lo(n,s),c!=null&&a.push(go(n,c,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var aM=/\r\n?/g,oM=/\u0000|\uFFFD/g;function Mm(t){return(typeof t=="string"?t:""+t).replace(aM,`
`).replace(oM,"")}function tl(t,e,n){if(e=Mm(e),Mm(t)!==e&&n)throw Error(Te(425))}function xc(){}var jf=null,eh=null;function th(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var nh=typeof setTimeout=="function"?setTimeout:void 0,lM=typeof clearTimeout=="function"?clearTimeout:void 0,Sm=typeof Promise=="function"?Promise:void 0,cM=typeof queueMicrotask=="function"?queueMicrotask:typeof Sm<"u"?function(t){return Sm.resolve(null).then(t).catch(uM)}:nh;function uM(t){setTimeout(function(){throw t})}function Pu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),fo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);fo(e)}function Pr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function wm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var _a=Math.random().toString(36).slice(2),Ui="__reactFiber$"+_a,vo="__reactProps$"+_a,sr="__reactContainer$"+_a,ih="__reactEvents$"+_a,fM="__reactListeners$"+_a,hM="__reactHandles$"+_a;function ts(t){var e=t[Ui];if(e)return e;for(var n=t.parentNode;n;){if(e=n[sr]||n[Ui]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=wm(t);t!==null;){if(n=t[Ui])return n;t=wm(t)}return e}t=n,n=t.parentNode}return null}function zo(t){return t=t[Ui]||t[sr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Vs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Te(33))}function Qc(t){return t[vo]||null}var rh=[],Ws=-1;function kr(t){return{current:t}}function Pt(t){0>Ws||(t.current=rh[Ws],rh[Ws]=null,Ws--)}function Rt(t,e){Ws++,rh[Ws]=t.current,t.current=e}var Fr={},Tn=kr(Fr),Gn=kr(!1),ls=Fr;function sa(t,e){var n=t.type.contextTypes;if(!n)return Fr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Vn(t){return t=t.childContextTypes,t!=null}function yc(){Pt(Gn),Pt(Tn)}function Em(t,e,n){if(Tn.current!==Fr)throw Error(Te(168));Rt(Tn,e),Rt(Gn,n)}function Cv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Te(108,Zx(t)||"Unknown",r));return zt({},n,i)}function Mc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Fr,ls=Tn.current,Rt(Tn,t),Rt(Gn,Gn.current),!0}function Tm(t,e,n){var i=t.stateNode;if(!i)throw Error(Te(169));n?(t=Cv(t,e,ls),i.__reactInternalMemoizedMergedChildContext=t,Pt(Gn),Pt(Tn),Rt(Tn,t)):Pt(Gn),Rt(Gn,n)}var Qi=null,Jc=!1,Lu=!1;function Pv(t){Qi===null?Qi=[t]:Qi.push(t)}function dM(t){Jc=!0,Pv(t)}function Br(){if(!Lu&&Qi!==null){Lu=!0;var t=0,e=At;try{var n=Qi;for(At=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Qi=null,Jc=!1}catch(r){throw Qi!==null&&(Qi=Qi.slice(t+1)),tv(Td,Br),r}finally{At=e,Lu=!1}}return null}var Xs=[],qs=0,Sc=null,wc=0,oi=[],li=0,cs=null,Ji=1,ji="";function jr(t,e){Xs[qs++]=wc,Xs[qs++]=Sc,Sc=t,wc=e}function Lv(t,e,n){oi[li++]=Ji,oi[li++]=ji,oi[li++]=cs,cs=t;var i=Ji;t=ji;var r=32-bi(i)-1;i&=~(1<<r),n+=1;var s=32-bi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Ji=1<<32-bi(e)+r|n<<r|i,ji=s+t}else Ji=1<<s|n<<r|i,ji=t}function Nd(t){t.return!==null&&(jr(t,1),Lv(t,1,0))}function Ud(t){for(;t===Sc;)Sc=Xs[--qs],Xs[qs]=null,wc=Xs[--qs],Xs[qs]=null;for(;t===cs;)cs=oi[--li],oi[li]=null,ji=oi[--li],oi[li]=null,Ji=oi[--li],oi[li]=null}var jn=null,Jn=null,It=!1,wi=null;function Dv(t,e){var n=ui(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Am(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,jn=t,Jn=Pr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,jn=t,Jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=cs!==null?{id:Ji,overflow:ji}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ui(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,jn=t,Jn=null,!0):!1;default:return!1}}function sh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ah(t){if(It){var e=Jn;if(e){var n=e;if(!Am(t,e)){if(sh(t))throw Error(Te(418));e=Pr(n.nextSibling);var i=jn;e&&Am(t,e)?Dv(i,n):(t.flags=t.flags&-4097|2,It=!1,jn=t)}}else{if(sh(t))throw Error(Te(418));t.flags=t.flags&-4097|2,It=!1,jn=t}}}function bm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;jn=t}function nl(t){if(t!==jn)return!1;if(!It)return bm(t),It=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!th(t.type,t.memoizedProps)),e&&(e=Jn)){if(sh(t))throw Iv(),Error(Te(418));for(;e;)Dv(t,e),e=Pr(e.nextSibling)}if(bm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Te(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Jn=Pr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Jn=null}}else Jn=jn?Pr(t.stateNode.nextSibling):null;return!0}function Iv(){for(var t=Jn;t;)t=Pr(t.nextSibling)}function aa(){Jn=jn=null,It=!1}function Fd(t){wi===null?wi=[t]:wi.push(t)}var pM=lr.ReactCurrentBatchConfig;function Ra(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Te(309));var i=n.stateNode}if(!i)throw Error(Te(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(Te(284));if(!n._owner)throw Error(Te(290,t))}return t}function il(t,e){throw t=Object.prototype.toString.call(e),Error(Te(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Rm(t){var e=t._init;return e(t._payload)}function Nv(t){function e(u,v){if(t){var M=u.deletions;M===null?(u.deletions=[v],u.flags|=16):M.push(v)}}function n(u,v){if(!t)return null;for(;v!==null;)e(u,v),v=v.sibling;return null}function i(u,v){for(u=new Map;v!==null;)v.key!==null?u.set(v.key,v):u.set(v.index,v),v=v.sibling;return u}function r(u,v){return u=Nr(u,v),u.index=0,u.sibling=null,u}function s(u,v,M){return u.index=M,t?(M=u.alternate,M!==null?(M=M.index,M<v?(u.flags|=2,v):M):(u.flags|=2,v)):(u.flags|=1048576,v)}function a(u){return t&&u.alternate===null&&(u.flags|=2),u}function o(u,v,M,S){return v===null||v.tag!==6?(v=zu(M,u.mode,S),v.return=u,v):(v=r(v,M),v.return=u,v)}function c(u,v,M,S){var A=M.type;return A===ks?f(u,v,M.props.children,S,M.key):v!==null&&(v.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===vr&&Rm(A)===v.type)?(S=r(v,M.props),S.ref=Ra(u,v,M),S.return=u,S):(S=tc(M.type,M.key,M.props,null,u.mode,S),S.ref=Ra(u,v,M),S.return=u,S)}function l(u,v,M,S){return v===null||v.tag!==4||v.stateNode.containerInfo!==M.containerInfo||v.stateNode.implementation!==M.implementation?(v=ku(M,u.mode,S),v.return=u,v):(v=r(v,M.children||[]),v.return=u,v)}function f(u,v,M,S,A){return v===null||v.tag!==7?(v=ss(M,u.mode,S,A),v.return=u,v):(v=r(v,M),v.return=u,v)}function d(u,v,M){if(typeof v=="string"&&v!==""||typeof v=="number")return v=zu(""+v,u.mode,M),v.return=u,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case qo:return M=tc(v.type,v.key,v.props,null,u.mode,M),M.ref=Ra(u,null,v),M.return=u,M;case zs:return v=ku(v,u.mode,M),v.return=u,v;case vr:var S=v._init;return d(u,S(v._payload),M)}if(Va(v)||wa(v))return v=ss(v,u.mode,M,null),v.return=u,v;il(u,v)}return null}function h(u,v,M,S){var A=v!==null?v.key:null;if(typeof M=="string"&&M!==""||typeof M=="number")return A!==null?null:o(u,v,""+M,S);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case qo:return M.key===A?c(u,v,M,S):null;case zs:return M.key===A?l(u,v,M,S):null;case vr:return A=M._init,h(u,v,A(M._payload),S)}if(Va(M)||wa(M))return A!==null?null:f(u,v,M,S,null);il(u,M)}return null}function g(u,v,M,S,A){if(typeof S=="string"&&S!==""||typeof S=="number")return u=u.get(M)||null,o(v,u,""+S,A);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case qo:return u=u.get(S.key===null?M:S.key)||null,c(v,u,S,A);case zs:return u=u.get(S.key===null?M:S.key)||null,l(v,u,S,A);case vr:var b=S._init;return g(u,v,M,b(S._payload),A)}if(Va(S)||wa(S))return u=u.get(M)||null,f(v,u,S,A,null);il(v,S)}return null}function x(u,v,M,S){for(var A=null,b=null,_=v,w=v=0,P=null;_!==null&&w<M.length;w++){_.index>w?(P=_,_=null):P=_.sibling;var R=h(u,_,M[w],S);if(R===null){_===null&&(_=P);break}t&&_&&R.alternate===null&&e(u,_),v=s(R,v,w),b===null?A=R:b.sibling=R,b=R,_=P}if(w===M.length)return n(u,_),It&&jr(u,w),A;if(_===null){for(;w<M.length;w++)_=d(u,M[w],S),_!==null&&(v=s(_,v,w),b===null?A=_:b.sibling=_,b=_);return It&&jr(u,w),A}for(_=i(u,_);w<M.length;w++)P=g(_,u,w,M[w],S),P!==null&&(t&&P.alternate!==null&&_.delete(P.key===null?w:P.key),v=s(P,v,w),b===null?A=P:b.sibling=P,b=P);return t&&_.forEach(function(C){return e(u,C)}),It&&jr(u,w),A}function p(u,v,M,S){var A=wa(M);if(typeof A!="function")throw Error(Te(150));if(M=A.call(M),M==null)throw Error(Te(151));for(var b=A=null,_=v,w=v=0,P=null,R=M.next();_!==null&&!R.done;w++,R=M.next()){_.index>w?(P=_,_=null):P=_.sibling;var C=h(u,_,R.value,S);if(C===null){_===null&&(_=P);break}t&&_&&C.alternate===null&&e(u,_),v=s(C,v,w),b===null?A=C:b.sibling=C,b=C,_=P}if(R.done)return n(u,_),It&&jr(u,w),A;if(_===null){for(;!R.done;w++,R=M.next())R=d(u,R.value,S),R!==null&&(v=s(R,v,w),b===null?A=R:b.sibling=R,b=R);return It&&jr(u,w),A}for(_=i(u,_);!R.done;w++,R=M.next())R=g(_,u,w,R.value,S),R!==null&&(t&&R.alternate!==null&&_.delete(R.key===null?w:R.key),v=s(R,v,w),b===null?A=R:b.sibling=R,b=R);return t&&_.forEach(function(I){return e(u,I)}),It&&jr(u,w),A}function m(u,v,M,S){if(typeof M=="object"&&M!==null&&M.type===ks&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case qo:e:{for(var A=M.key,b=v;b!==null;){if(b.key===A){if(A=M.type,A===ks){if(b.tag===7){n(u,b.sibling),v=r(b,M.props.children),v.return=u,u=v;break e}}else if(b.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===vr&&Rm(A)===b.type){n(u,b.sibling),v=r(b,M.props),v.ref=Ra(u,b,M),v.return=u,u=v;break e}n(u,b);break}else e(u,b);b=b.sibling}M.type===ks?(v=ss(M.props.children,u.mode,S,M.key),v.return=u,u=v):(S=tc(M.type,M.key,M.props,null,u.mode,S),S.ref=Ra(u,v,M),S.return=u,u=S)}return a(u);case zs:e:{for(b=M.key;v!==null;){if(v.key===b)if(v.tag===4&&v.stateNode.containerInfo===M.containerInfo&&v.stateNode.implementation===M.implementation){n(u,v.sibling),v=r(v,M.children||[]),v.return=u,u=v;break e}else{n(u,v);break}else e(u,v);v=v.sibling}v=ku(M,u.mode,S),v.return=u,u=v}return a(u);case vr:return b=M._init,m(u,v,b(M._payload),S)}if(Va(M))return x(u,v,M,S);if(wa(M))return p(u,v,M,S);il(u,M)}return typeof M=="string"&&M!==""||typeof M=="number"?(M=""+M,v!==null&&v.tag===6?(n(u,v.sibling),v=r(v,M),v.return=u,u=v):(n(u,v),v=zu(M,u.mode,S),v.return=u,u=v),a(u)):n(u,v)}return m}var oa=Nv(!0),Uv=Nv(!1),Ec=kr(null),Tc=null,Ys=null,Od=null;function zd(){Od=Ys=Tc=null}function kd(t){var e=Ec.current;Pt(Ec),t._currentValue=e}function oh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ta(t,e){Tc=t,Od=Ys=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Bn=!0),t.firstContext=null)}function hi(t){var e=t._currentValue;if(Od!==t)if(t={context:t,memoizedValue:e,next:null},Ys===null){if(Tc===null)throw Error(Te(308));Ys=t,Tc.dependencies={lanes:0,firstContext:t}}else Ys=Ys.next=t;return e}var ns=null;function Bd(t){ns===null?ns=[t]:ns.push(t)}function Fv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Bd(e)):(n.next=r.next,r.next=n),e.interleaved=n,ar(t,i)}function ar(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var _r=!1;function Hd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ov(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function tr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Lr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,vt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ar(t,n)}return r=i.interleaved,r===null?(e.next=e,Bd(i)):(e.next=r.next,r.next=e),i.interleaved=e,ar(t,n)}function Kl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ad(t,n)}}function Cm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Ac(t,e,n,i){var r=t.updateQueue;_r=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var c=o,l=c.next;c.next=null,a===null?s=l:a.next=l,a=c;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==a&&(o===null?f.firstBaseUpdate=l:o.next=l,f.lastBaseUpdate=c))}if(s!==null){var d=r.baseState;a=0,f=l=c=null,o=s;do{var h=o.lane,g=o.eventTime;if((i&h)===h){f!==null&&(f=f.next={eventTime:g,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var x=t,p=o;switch(h=e,g=n,p.tag){case 1:if(x=p.payload,typeof x=="function"){d=x.call(g,d,h);break e}d=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=p.payload,h=typeof x=="function"?x.call(g,d,h):x,h==null)break e;d=zt({},d,h);break e;case 2:_r=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[o]:h.push(o))}else g={eventTime:g,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(l=f=g,c=d):f=f.next=g,a|=h;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;h=o,o=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(f===null&&(c=d),r.baseState=c,r.firstBaseUpdate=l,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);fs|=a,t.lanes=a,t.memoizedState=d}}function Pm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Te(191,r));r.call(i)}}}var ko={},zi=kr(ko),_o=kr(ko),xo=kr(ko);function is(t){if(t===ko)throw Error(Te(174));return t}function Gd(t,e){switch(Rt(xo,e),Rt(_o,t),Rt(zi,ko),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Hf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Hf(e,t)}Pt(zi),Rt(zi,e)}function la(){Pt(zi),Pt(_o),Pt(xo)}function zv(t){is(xo.current);var e=is(zi.current),n=Hf(e,t.type);e!==n&&(Rt(_o,t),Rt(zi,n))}function Vd(t){_o.current===t&&(Pt(zi),Pt(_o))}var Ut=kr(0);function bc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Du=[];function Wd(){for(var t=0;t<Du.length;t++)Du[t]._workInProgressVersionPrimary=null;Du.length=0}var Zl=lr.ReactCurrentDispatcher,Iu=lr.ReactCurrentBatchConfig,us=0,Ot=null,Zt=null,rn=null,Rc=!1,to=!1,yo=0,mM=0;function xn(){throw Error(Te(321))}function Xd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ci(t[n],e[n]))return!1;return!0}function qd(t,e,n,i,r,s){if(us=s,Ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Zl.current=t===null||t.memoizedState===null?xM:yM,t=n(i,r),to){s=0;do{if(to=!1,yo=0,25<=s)throw Error(Te(301));s+=1,rn=Zt=null,e.updateQueue=null,Zl.current=MM,t=n(i,r)}while(to)}if(Zl.current=Cc,e=Zt!==null&&Zt.next!==null,us=0,rn=Zt=Ot=null,Rc=!1,e)throw Error(Te(300));return t}function Yd(){var t=yo!==0;return yo=0,t}function Ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Ot.memoizedState=rn=t:rn=rn.next=t,rn}function di(){if(Zt===null){var t=Ot.alternate;t=t!==null?t.memoizedState:null}else t=Zt.next;var e=rn===null?Ot.memoizedState:rn.next;if(e!==null)rn=e,Zt=t;else{if(t===null)throw Error(Te(310));Zt=t,t={memoizedState:Zt.memoizedState,baseState:Zt.baseState,baseQueue:Zt.baseQueue,queue:Zt.queue,next:null},rn===null?Ot.memoizedState=rn=t:rn=rn.next=t}return rn}function Mo(t,e){return typeof e=="function"?e(t):e}function Nu(t){var e=di(),n=e.queue;if(n===null)throw Error(Te(311));n.lastRenderedReducer=t;var i=Zt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,c=null,l=s;do{var f=l.lane;if((us&f)===f)c!==null&&(c=c.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),i=l.hasEagerState?l.eagerState:t(i,l.action);else{var d={lane:f,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};c===null?(o=c=d,a=i):c=c.next=d,Ot.lanes|=f,fs|=f}l=l.next}while(l!==null&&l!==s);c===null?a=i:c.next=o,Ci(i,e.memoizedState)||(Bn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ot.lanes|=s,fs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Uu(t){var e=di(),n=e.queue;if(n===null)throw Error(Te(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Ci(s,e.memoizedState)||(Bn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function kv(){}function Bv(t,e){var n=Ot,i=di(),r=e(),s=!Ci(i.memoizedState,r);if(s&&(i.memoizedState=r,Bn=!0),i=i.queue,$d(Vv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||rn!==null&&rn.memoizedState.tag&1){if(n.flags|=2048,So(9,Gv.bind(null,n,i,r,e),void 0,null),an===null)throw Error(Te(349));us&30||Hv(n,e,r)}return r}function Hv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Gv(t,e,n,i){e.value=n,e.getSnapshot=i,Wv(e)&&Xv(t)}function Vv(t,e,n){return n(function(){Wv(e)&&Xv(t)})}function Wv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ci(t,n)}catch{return!0}}function Xv(t){var e=ar(t,1);e!==null&&Ri(e,t,1,-1)}function Lm(t){var e=Ii();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Mo,lastRenderedState:t},e.queue=t,t=t.dispatch=_M.bind(null,Ot,t),[e.memoizedState,t]}function So(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ot.updateQueue,e===null?(e={lastEffect:null,stores:null},Ot.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function qv(){return di().memoizedState}function Ql(t,e,n,i){var r=Ii();Ot.flags|=t,r.memoizedState=So(1|e,n,void 0,i===void 0?null:i)}function jc(t,e,n,i){var r=di();i=i===void 0?null:i;var s=void 0;if(Zt!==null){var a=Zt.memoizedState;if(s=a.destroy,i!==null&&Xd(i,a.deps)){r.memoizedState=So(e,n,s,i);return}}Ot.flags|=t,r.memoizedState=So(1|e,n,s,i)}function Dm(t,e){return Ql(8390656,8,t,e)}function $d(t,e){return jc(2048,8,t,e)}function Yv(t,e){return jc(4,2,t,e)}function $v(t,e){return jc(4,4,t,e)}function Kv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Zv(t,e,n){return n=n!=null?n.concat([t]):null,jc(4,4,Kv.bind(null,e,t),n)}function Kd(){}function Qv(t,e){var n=di();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Xd(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Jv(t,e){var n=di();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Xd(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function jv(t,e,n){return us&21?(Ci(n,e)||(n=rv(),Ot.lanes|=n,fs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Bn=!0),t.memoizedState=n)}function gM(t,e){var n=At;At=n!==0&&4>n?n:4,t(!0);var i=Iu.transition;Iu.transition={};try{t(!1),e()}finally{At=n,Iu.transition=i}}function e_(){return di().memoizedState}function vM(t,e,n){var i=Ir(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},t_(t))n_(e,n);else if(n=Fv(t,e,n,i),n!==null){var r=Dn();Ri(n,t,i,r),i_(n,e,i)}}function _M(t,e,n){var i=Ir(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(t_(t))n_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Ci(o,a)){var c=e.interleaved;c===null?(r.next=r,Bd(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}n=Fv(t,e,r,i),n!==null&&(r=Dn(),Ri(n,t,i,r),i_(n,e,i))}}function t_(t){var e=t.alternate;return t===Ot||e!==null&&e===Ot}function n_(t,e){to=Rc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function i_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ad(t,n)}}var Cc={readContext:hi,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useInsertionEffect:xn,useLayoutEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useMutableSource:xn,useSyncExternalStore:xn,useId:xn,unstable_isNewReconciler:!1},xM={readContext:hi,useCallback:function(t,e){return Ii().memoizedState=[t,e===void 0?null:e],t},useContext:hi,useEffect:Dm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Ql(4194308,4,Kv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ql(4194308,4,t,e)},useInsertionEffect:function(t,e){return Ql(4,2,t,e)},useMemo:function(t,e){var n=Ii();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ii();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=vM.bind(null,Ot,t),[i.memoizedState,t]},useRef:function(t){var e=Ii();return t={current:t},e.memoizedState=t},useState:Lm,useDebugValue:Kd,useDeferredValue:function(t){return Ii().memoizedState=t},useTransition:function(){var t=Lm(!1),e=t[0];return t=gM.bind(null,t[1]),Ii().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ot,r=Ii();if(It){if(n===void 0)throw Error(Te(407));n=n()}else{if(n=e(),an===null)throw Error(Te(349));us&30||Hv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Dm(Vv.bind(null,i,s,t),[t]),i.flags|=2048,So(9,Gv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Ii(),e=an.identifierPrefix;if(It){var n=ji,i=Ji;n=(i&~(1<<32-bi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=yo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=mM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},yM={readContext:hi,useCallback:Qv,useContext:hi,useEffect:$d,useImperativeHandle:Zv,useInsertionEffect:Yv,useLayoutEffect:$v,useMemo:Jv,useReducer:Nu,useRef:qv,useState:function(){return Nu(Mo)},useDebugValue:Kd,useDeferredValue:function(t){var e=di();return jv(e,Zt.memoizedState,t)},useTransition:function(){var t=Nu(Mo)[0],e=di().memoizedState;return[t,e]},useMutableSource:kv,useSyncExternalStore:Bv,useId:e_,unstable_isNewReconciler:!1},MM={readContext:hi,useCallback:Qv,useContext:hi,useEffect:$d,useImperativeHandle:Zv,useInsertionEffect:Yv,useLayoutEffect:$v,useMemo:Jv,useReducer:Uu,useRef:qv,useState:function(){return Uu(Mo)},useDebugValue:Kd,useDeferredValue:function(t){var e=di();return Zt===null?e.memoizedState=t:jv(e,Zt.memoizedState,t)},useTransition:function(){var t=Uu(Mo)[0],e=di().memoizedState;return[t,e]},useMutableSource:kv,useSyncExternalStore:Bv,useId:e_,unstable_isNewReconciler:!1};function Mi(t,e){if(t&&t.defaultProps){e=zt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function lh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:zt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var eu={isMounted:function(t){return(t=t._reactInternals)?gs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Dn(),r=Ir(t),s=tr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Lr(t,s,r),e!==null&&(Ri(e,t,r,i),Kl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Dn(),r=Ir(t),s=tr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Lr(t,s,r),e!==null&&(Ri(e,t,r,i),Kl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Dn(),i=Ir(t),r=tr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Lr(t,r,i),e!==null&&(Ri(e,t,i,n),Kl(e,t,i))}};function Im(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!po(n,i)||!po(r,s):!0}function r_(t,e,n){var i=!1,r=Fr,s=e.contextType;return typeof s=="object"&&s!==null?s=hi(s):(r=Vn(e)?ls:Tn.current,i=e.contextTypes,s=(i=i!=null)?sa(t,r):Fr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=eu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Nm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&eu.enqueueReplaceState(e,e.state,null)}function ch(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Hd(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=hi(s):(s=Vn(e)?ls:Tn.current,r.context=sa(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(lh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&eu.enqueueReplaceState(r,r.state,null),Ac(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ca(t,e){try{var n="",i=e;do n+=Kx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Fu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function uh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var SM=typeof WeakMap=="function"?WeakMap:Map;function s_(t,e,n){n=tr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Lc||(Lc=!0,yh=i),uh(t,e)},n}function a_(t,e,n){n=tr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){uh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){uh(t,e),typeof i!="function"&&(Dr===null?Dr=new Set([this]):Dr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Um(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new SM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=FM.bind(null,t,e,n),e.then(t,t))}function Fm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Om(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=tr(-1,1),e.tag=2,Lr(n,e,1))),n.lanes|=1),t)}var wM=lr.ReactCurrentOwner,Bn=!1;function Pn(t,e,n,i){e.child=t===null?Uv(e,null,n,i):oa(e,t.child,n,i)}function zm(t,e,n,i,r){n=n.render;var s=e.ref;return ta(e,r),i=qd(t,e,n,i,s,r),n=Yd(),t!==null&&!Bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,or(t,e,r)):(It&&n&&Nd(e),e.flags|=1,Pn(t,e,i,r),e.child)}function km(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!ip(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,o_(t,e,s,i,r)):(t=tc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:po,n(a,i)&&t.ref===e.ref)return or(t,e,r)}return e.flags|=1,t=Nr(s,i),t.ref=e.ref,t.return=e,e.child=t}function o_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(po(s,i)&&t.ref===e.ref)if(Bn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Bn=!0);else return e.lanes=t.lanes,or(t,e,r)}return fh(t,e,n,i,r)}function l_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Rt(Ks,$n),$n|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Rt(Ks,$n),$n|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Rt(Ks,$n),$n|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Rt(Ks,$n),$n|=i;return Pn(t,e,r,n),e.child}function c_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function fh(t,e,n,i,r){var s=Vn(n)?ls:Tn.current;return s=sa(e,s),ta(e,r),n=qd(t,e,n,i,s,r),i=Yd(),t!==null&&!Bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,or(t,e,r)):(It&&i&&Nd(e),e.flags|=1,Pn(t,e,n,r),e.child)}function Bm(t,e,n,i,r){if(Vn(n)){var s=!0;Mc(e)}else s=!1;if(ta(e,r),e.stateNode===null)Jl(t,e),r_(e,n,i),ch(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var c=a.context,l=n.contextType;typeof l=="object"&&l!==null?l=hi(l):(l=Vn(n)?ls:Tn.current,l=sa(e,l));var f=n.getDerivedStateFromProps,d=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||c!==l)&&Nm(e,a,i,l),_r=!1;var h=e.memoizedState;a.state=h,Ac(e,i,a,r),c=e.memoizedState,o!==i||h!==c||Gn.current||_r?(typeof f=="function"&&(lh(e,n,f,i),c=e.memoizedState),(o=_r||Im(e,n,o,i,h,c,l))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=l,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Ov(t,e),o=e.memoizedProps,l=e.type===e.elementType?o:Mi(e.type,o),a.props=l,d=e.pendingProps,h=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=hi(c):(c=Vn(n)?ls:Tn.current,c=sa(e,c));var g=n.getDerivedStateFromProps;(f=typeof g=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||h!==c)&&Nm(e,a,i,c),_r=!1,h=e.memoizedState,a.state=h,Ac(e,i,a,r);var x=e.memoizedState;o!==d||h!==x||Gn.current||_r?(typeof g=="function"&&(lh(e,n,g,i),x=e.memoizedState),(l=_r||Im(e,n,l,i,h,x,c)||!1)?(f||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,x,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,x,c)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=x),a.props=i,a.state=x,a.context=c,i=l):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return hh(t,e,n,i,s,r)}function hh(t,e,n,i,r,s){c_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Tm(e,n,!1),or(t,e,s);i=e.stateNode,wM.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=oa(e,t.child,null,s),e.child=oa(e,null,o,s)):Pn(t,e,o,s),e.memoizedState=i.state,r&&Tm(e,n,!0),e.child}function u_(t){var e=t.stateNode;e.pendingContext?Em(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Em(t,e.context,!1),Gd(t,e.containerInfo)}function Hm(t,e,n,i,r){return aa(),Fd(r),e.flags|=256,Pn(t,e,n,i),e.child}var dh={dehydrated:null,treeContext:null,retryLane:0};function ph(t){return{baseLanes:t,cachePool:null,transitions:null}}function f_(t,e,n){var i=e.pendingProps,r=Ut.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Rt(Ut,r&1),t===null)return ah(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=iu(a,i,0,null),t=ss(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=ph(n),e.memoizedState=dh,t):Zd(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return EM(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var c={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Nr(r,c),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Nr(o,s):(s=ss(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?ph(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=dh,i}return s=t.child,t=s.sibling,i=Nr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Zd(t,e){return e=iu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function rl(t,e,n,i){return i!==null&&Fd(i),oa(e,t.child,null,n),t=Zd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function EM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Fu(Error(Te(422))),rl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=iu({mode:"visible",children:i.children},r,0,null),s=ss(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&oa(e,t.child,null,a),e.child.memoizedState=ph(a),e.memoizedState=dh,s);if(!(e.mode&1))return rl(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(Te(419)),i=Fu(s,i,void 0),rl(t,e,a,i)}if(o=(a&t.childLanes)!==0,Bn||o){if(i=an,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ar(t,r),Ri(i,t,r,-1))}return np(),i=Fu(Error(Te(421))),rl(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=OM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Jn=Pr(r.nextSibling),jn=e,It=!0,wi=null,t!==null&&(oi[li++]=Ji,oi[li++]=ji,oi[li++]=cs,Ji=t.id,ji=t.overflow,cs=e),e=Zd(e,i.children),e.flags|=4096,e)}function Gm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),oh(t.return,e,n)}function Ou(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function h_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Pn(t,e,i.children,n),i=Ut.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Gm(t,n,e);else if(t.tag===19)Gm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Rt(Ut,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&bc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Ou(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&bc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Ou(e,!0,n,null,s);break;case"together":Ou(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Jl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function or(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),fs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Te(153));if(e.child!==null){for(t=e.child,n=Nr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Nr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function TM(t,e,n){switch(e.tag){case 3:u_(e),aa();break;case 5:zv(e);break;case 1:Vn(e.type)&&Mc(e);break;case 4:Gd(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Rt(Ec,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Rt(Ut,Ut.current&1),e.flags|=128,null):n&e.child.childLanes?f_(t,e,n):(Rt(Ut,Ut.current&1),t=or(t,e,n),t!==null?t.sibling:null);Rt(Ut,Ut.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return h_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Rt(Ut,Ut.current),i)break;return null;case 22:case 23:return e.lanes=0,l_(t,e,n)}return or(t,e,n)}var d_,mh,p_,m_;d_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};mh=function(){};p_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,is(zi.current);var s=null;switch(n){case"input":r=Of(t,r),i=Of(t,i),s=[];break;case"select":r=zt({},r,{value:void 0}),i=zt({},i,{value:void 0}),s=[];break;case"textarea":r=Bf(t,r),i=Bf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=xc)}Gf(n,i);var a;n=null;for(l in r)if(!i.hasOwnProperty(l)&&r.hasOwnProperty(l)&&r[l]!=null)if(l==="style"){var o=r[l];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(ao.hasOwnProperty(l)?s||(s=[]):(s=s||[]).push(l,null));for(l in i){var c=i[l];if(o=r!=null?r[l]:void 0,i.hasOwnProperty(l)&&c!==o&&(c!=null||o!=null))if(l==="style")if(o){for(a in o)!o.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&o[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(s||(s=[]),s.push(l,n)),n=c;else l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(s=s||[]).push(l,c)):l==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(l,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&(ao.hasOwnProperty(l)?(c!=null&&l==="onScroll"&&Ct("scroll",t),s||o===c||(s=[])):(s=s||[]).push(l,c))}n&&(s=s||[]).push("style",n);var l=s;(e.updateQueue=l)&&(e.flags|=4)}};m_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ca(t,e){if(!It)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function yn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function AM(t,e,n){var i=e.pendingProps;switch(Ud(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return yn(e),null;case 1:return Vn(e.type)&&yc(),yn(e),null;case 3:return i=e.stateNode,la(),Pt(Gn),Pt(Tn),Wd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(nl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,wi!==null&&(wh(wi),wi=null))),mh(t,e),yn(e),null;case 5:Vd(e);var r=is(xo.current);if(n=e.type,t!==null&&e.stateNode!=null)p_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Te(166));return yn(e),null}if(t=is(zi.current),nl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ui]=e,i[vo]=s,t=(e.mode&1)!==0,n){case"dialog":Ct("cancel",i),Ct("close",i);break;case"iframe":case"object":case"embed":Ct("load",i);break;case"video":case"audio":for(r=0;r<Xa.length;r++)Ct(Xa[r],i);break;case"source":Ct("error",i);break;case"img":case"image":case"link":Ct("error",i),Ct("load",i);break;case"details":Ct("toggle",i);break;case"input":Qp(i,s),Ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ct("invalid",i);break;case"textarea":jp(i,s),Ct("invalid",i)}Gf(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&tl(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&tl(i.textContent,o,t),r=["children",""+o]):ao.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Ct("scroll",i)}switch(n){case"input":Yo(i),Jp(i,s,!0);break;case"textarea":Yo(i),em(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=xc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Vg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Ui]=e,t[vo]=i,d_(t,e,!1,!1),e.stateNode=t;e:{switch(a=Vf(n,i),n){case"dialog":Ct("cancel",t),Ct("close",t),r=i;break;case"iframe":case"object":case"embed":Ct("load",t),r=i;break;case"video":case"audio":for(r=0;r<Xa.length;r++)Ct(Xa[r],t);r=i;break;case"source":Ct("error",t),r=i;break;case"img":case"image":case"link":Ct("error",t),Ct("load",t),r=i;break;case"details":Ct("toggle",t),r=i;break;case"input":Qp(t,i),r=Of(t,i),Ct("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=zt({},i,{value:void 0}),Ct("invalid",t);break;case"textarea":jp(t,i),r=Bf(t,i),Ct("invalid",t);break;default:r=i}Gf(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var c=o[s];s==="style"?qg(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Wg(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&oo(t,c):typeof c=="number"&&oo(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ao.hasOwnProperty(s)?c!=null&&s==="onScroll"&&Ct("scroll",t):c!=null&&yd(t,s,c,a))}switch(n){case"input":Yo(t),Jp(t,i,!1);break;case"textarea":Yo(t),em(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Ur(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Qs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Qs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=xc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return yn(e),null;case 6:if(t&&e.stateNode!=null)m_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Te(166));if(n=is(xo.current),is(zi.current),nl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ui]=e,(s=i.nodeValue!==n)&&(t=jn,t!==null))switch(t.tag){case 3:tl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&tl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ui]=e,e.stateNode=i}return yn(e),null;case 13:if(Pt(Ut),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(It&&Jn!==null&&e.mode&1&&!(e.flags&128))Iv(),aa(),e.flags|=98560,s=!1;else if(s=nl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Te(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Te(317));s[Ui]=e}else aa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;yn(e),s=!1}else wi!==null&&(wh(wi),wi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ut.current&1?Qt===0&&(Qt=3):np())),e.updateQueue!==null&&(e.flags|=4),yn(e),null);case 4:return la(),mh(t,e),t===null&&mo(e.stateNode.containerInfo),yn(e),null;case 10:return kd(e.type._context),yn(e),null;case 17:return Vn(e.type)&&yc(),yn(e),null;case 19:if(Pt(Ut),s=e.memoizedState,s===null)return yn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ca(s,!1);else{if(Qt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=bc(t),a!==null){for(e.flags|=128,Ca(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Rt(Ut,Ut.current&1|2),e.child}t=t.sibling}s.tail!==null&&Vt()>ua&&(e.flags|=128,i=!0,Ca(s,!1),e.lanes=4194304)}else{if(!i)if(t=bc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ca(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!It)return yn(e),null}else 2*Vt()-s.renderingStartTime>ua&&n!==1073741824&&(e.flags|=128,i=!0,Ca(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Vt(),e.sibling=null,n=Ut.current,Rt(Ut,i?n&1|2:n&1),e):(yn(e),null);case 22:case 23:return tp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?$n&1073741824&&(yn(e),e.subtreeFlags&6&&(e.flags|=8192)):yn(e),null;case 24:return null;case 25:return null}throw Error(Te(156,e.tag))}function bM(t,e){switch(Ud(e),e.tag){case 1:return Vn(e.type)&&yc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return la(),Pt(Gn),Pt(Tn),Wd(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Vd(e),null;case 13:if(Pt(Ut),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Te(340));aa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Pt(Ut),null;case 4:return la(),null;case 10:return kd(e.type._context),null;case 22:case 23:return tp(),null;case 24:return null;default:return null}}var sl=!1,wn=!1,RM=typeof WeakSet=="function"?WeakSet:Set,Be=null;function $s(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){kt(t,e,i)}else n.current=null}function gh(t,e,n){try{n()}catch(i){kt(t,e,i)}}var Vm=!1;function CM(t,e){if(jf=gc,t=yv(),Id(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,c=-1,l=0,f=0,d=t,h=null;t:for(;;){for(var g;d!==n||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(c=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(g=d.firstChild)!==null;)h=d,d=g;for(;;){if(d===t)break t;if(h===n&&++l===r&&(o=a),h===s&&++f===i&&(c=a),(g=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=g}n=o===-1||c===-1?null:{start:o,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(eh={focusedElem:t,selectionRange:n},gc=!1,Be=e;Be!==null;)if(e=Be,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Be=t;else for(;Be!==null;){e=Be;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var p=x.memoizedProps,m=x.memoizedState,u=e.stateNode,v=u.getSnapshotBeforeUpdate(e.elementType===e.type?p:Mi(e.type,p),m);u.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var M=e.stateNode.containerInfo;M.nodeType===1?M.textContent="":M.nodeType===9&&M.documentElement&&M.removeChild(M.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Te(163))}}catch(S){kt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,Be=t;break}Be=e.return}return x=Vm,Vm=!1,x}function no(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&gh(e,n,s)}r=r.next}while(r!==i)}}function tu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function vh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function g_(t){var e=t.alternate;e!==null&&(t.alternate=null,g_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ui],delete e[vo],delete e[ih],delete e[fM],delete e[hM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function v_(t){return t.tag===5||t.tag===3||t.tag===4}function Wm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||v_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _h(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=xc));else if(i!==4&&(t=t.child,t!==null))for(_h(t,e,n),t=t.sibling;t!==null;)_h(t,e,n),t=t.sibling}function xh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(xh(t,e,n),t=t.sibling;t!==null;)xh(t,e,n),t=t.sibling}var un=null,Si=!1;function ur(t,e,n){for(n=n.child;n!==null;)__(t,e,n),n=n.sibling}function __(t,e,n){if(Oi&&typeof Oi.onCommitFiberUnmount=="function")try{Oi.onCommitFiberUnmount(Yc,n)}catch{}switch(n.tag){case 5:wn||$s(n,e);case 6:var i=un,r=Si;un=null,ur(t,e,n),un=i,Si=r,un!==null&&(Si?(t=un,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):un.removeChild(n.stateNode));break;case 18:un!==null&&(Si?(t=un,n=n.stateNode,t.nodeType===8?Pu(t.parentNode,n):t.nodeType===1&&Pu(t,n),fo(t)):Pu(un,n.stateNode));break;case 4:i=un,r=Si,un=n.stateNode.containerInfo,Si=!0,ur(t,e,n),un=i,Si=r;break;case 0:case 11:case 14:case 15:if(!wn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&gh(n,e,a),r=r.next}while(r!==i)}ur(t,e,n);break;case 1:if(!wn&&($s(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){kt(n,e,o)}ur(t,e,n);break;case 21:ur(t,e,n);break;case 22:n.mode&1?(wn=(i=wn)||n.memoizedState!==null,ur(t,e,n),wn=i):ur(t,e,n);break;default:ur(t,e,n)}}function Xm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new RM),e.forEach(function(i){var r=zM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function mi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:un=o.stateNode,Si=!1;break e;case 3:un=o.stateNode.containerInfo,Si=!0;break e;case 4:un=o.stateNode.containerInfo,Si=!0;break e}o=o.return}if(un===null)throw Error(Te(160));__(s,a,r),un=null,Si=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(l){kt(r,e,l)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)x_(e,t),e=e.sibling}function x_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(mi(e,t),Pi(t),i&4){try{no(3,t,t.return),tu(3,t)}catch(p){kt(t,t.return,p)}try{no(5,t,t.return)}catch(p){kt(t,t.return,p)}}break;case 1:mi(e,t),Pi(t),i&512&&n!==null&&$s(n,n.return);break;case 5:if(mi(e,t),Pi(t),i&512&&n!==null&&$s(n,n.return),t.flags&32){var r=t.stateNode;try{oo(r,"")}catch(p){kt(t,t.return,p)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Hg(r,s),Vf(o,a);var l=Vf(o,s);for(a=0;a<c.length;a+=2){var f=c[a],d=c[a+1];f==="style"?qg(r,d):f==="dangerouslySetInnerHTML"?Wg(r,d):f==="children"?oo(r,d):yd(r,f,d,l)}switch(o){case"input":zf(r,s);break;case"textarea":Gg(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var g=s.value;g!=null?Qs(r,!!s.multiple,g,!1):h!==!!s.multiple&&(s.defaultValue!=null?Qs(r,!!s.multiple,s.defaultValue,!0):Qs(r,!!s.multiple,s.multiple?[]:"",!1))}r[vo]=s}catch(p){kt(t,t.return,p)}}break;case 6:if(mi(e,t),Pi(t),i&4){if(t.stateNode===null)throw Error(Te(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(p){kt(t,t.return,p)}}break;case 3:if(mi(e,t),Pi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{fo(e.containerInfo)}catch(p){kt(t,t.return,p)}break;case 4:mi(e,t),Pi(t);break;case 13:mi(e,t),Pi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(jd=Vt())),i&4&&Xm(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(wn=(l=wn)||f,mi(e,t),wn=l):mi(e,t),Pi(t),i&8192){if(l=t.memoizedState!==null,(t.stateNode.isHidden=l)&&!f&&t.mode&1)for(Be=t,f=t.child;f!==null;){for(d=Be=f;Be!==null;){switch(h=Be,g=h.child,h.tag){case 0:case 11:case 14:case 15:no(4,h,h.return);break;case 1:$s(h,h.return);var x=h.stateNode;if(typeof x.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(p){kt(i,n,p)}}break;case 5:$s(h,h.return);break;case 22:if(h.memoizedState!==null){Ym(d);continue}}g!==null?(g.return=h,Be=g):Ym(d)}f=f.sibling}e:for(f=null,d=t;;){if(d.tag===5){if(f===null){f=d;try{r=d.stateNode,l?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,c=d.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=Xg("display",a))}catch(p){kt(t,t.return,p)}}}else if(d.tag===6){if(f===null)try{d.stateNode.nodeValue=l?"":d.memoizedProps}catch(p){kt(t,t.return,p)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;f===d&&(f=null),d=d.return}f===d&&(f=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:mi(e,t),Pi(t),i&4&&Xm(t);break;case 21:break;default:mi(e,t),Pi(t)}}function Pi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(v_(n)){var i=n;break e}n=n.return}throw Error(Te(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(oo(r,""),i.flags&=-33);var s=Wm(t);xh(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Wm(t);_h(t,o,a);break;default:throw Error(Te(161))}}catch(c){kt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function PM(t,e,n){Be=t,y_(t)}function y_(t,e,n){for(var i=(t.mode&1)!==0;Be!==null;){var r=Be,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||sl;if(!a){var o=r.alternate,c=o!==null&&o.memoizedState!==null||wn;o=sl;var l=wn;if(sl=a,(wn=c)&&!l)for(Be=r;Be!==null;)a=Be,c=a.child,a.tag===22&&a.memoizedState!==null?$m(r):c!==null?(c.return=a,Be=c):$m(r);for(;s!==null;)Be=s,y_(s),s=s.sibling;Be=r,sl=o,wn=l}qm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Be=s):qm(t)}}function qm(t){for(;Be!==null;){var e=Be;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:wn||tu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!wn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Mi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Pm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Pm(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var l=e.alternate;if(l!==null){var f=l.memoizedState;if(f!==null){var d=f.dehydrated;d!==null&&fo(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Te(163))}wn||e.flags&512&&vh(e)}catch(h){kt(e,e.return,h)}}if(e===t){Be=null;break}if(n=e.sibling,n!==null){n.return=e.return,Be=n;break}Be=e.return}}function Ym(t){for(;Be!==null;){var e=Be;if(e===t){Be=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Be=n;break}Be=e.return}}function $m(t){for(;Be!==null;){var e=Be;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{tu(4,e)}catch(c){kt(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){kt(e,r,c)}}var s=e.return;try{vh(e)}catch(c){kt(e,s,c)}break;case 5:var a=e.return;try{vh(e)}catch(c){kt(e,a,c)}}}catch(c){kt(e,e.return,c)}if(e===t){Be=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Be=o;break}Be=e.return}}var LM=Math.ceil,Pc=lr.ReactCurrentDispatcher,Qd=lr.ReactCurrentOwner,fi=lr.ReactCurrentBatchConfig,vt=0,an=null,Yt=null,hn=0,$n=0,Ks=kr(0),Qt=0,wo=null,fs=0,nu=0,Jd=0,io=null,zn=null,jd=0,ua=1/0,Zi=null,Lc=!1,yh=null,Dr=null,al=!1,Er=null,Dc=0,ro=0,Mh=null,jl=-1,ec=0;function Dn(){return vt&6?Vt():jl!==-1?jl:jl=Vt()}function Ir(t){return t.mode&1?vt&2&&hn!==0?hn&-hn:pM.transition!==null?(ec===0&&(ec=rv()),ec):(t=At,t!==0||(t=window.event,t=t===void 0?16:fv(t.type)),t):1}function Ri(t,e,n,i){if(50<ro)throw ro=0,Mh=null,Error(Te(185));Fo(t,n,i),(!(vt&2)||t!==an)&&(t===an&&(!(vt&2)&&(nu|=n),Qt===4&&Mr(t,hn)),Wn(t,i),n===1&&vt===0&&!(e.mode&1)&&(ua=Vt()+500,Jc&&Br()))}function Wn(t,e){var n=t.callbackNode;py(t,e);var i=mc(t,t===an?hn:0);if(i===0)n!==null&&im(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&im(n),e===1)t.tag===0?dM(Km.bind(null,t)):Pv(Km.bind(null,t)),cM(function(){!(vt&6)&&Br()}),n=null;else{switch(sv(i)){case 1:n=Td;break;case 4:n=nv;break;case 16:n=pc;break;case 536870912:n=iv;break;default:n=pc}n=R_(n,M_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function M_(t,e){if(jl=-1,ec=0,vt&6)throw Error(Te(327));var n=t.callbackNode;if(na()&&t.callbackNode!==n)return null;var i=mc(t,t===an?hn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Ic(t,i);else{e=i;var r=vt;vt|=2;var s=w_();(an!==t||hn!==e)&&(Zi=null,ua=Vt()+500,rs(t,e));do try{NM();break}catch(o){S_(t,o)}while(!0);zd(),Pc.current=s,vt=r,Yt!==null?e=0:(an=null,hn=0,e=Qt)}if(e!==0){if(e===2&&(r=$f(t),r!==0&&(i=r,e=Sh(t,r))),e===1)throw n=wo,rs(t,0),Mr(t,i),Wn(t,Vt()),n;if(e===6)Mr(t,i);else{if(r=t.current.alternate,!(i&30)&&!DM(r)&&(e=Ic(t,i),e===2&&(s=$f(t),s!==0&&(i=s,e=Sh(t,s))),e===1))throw n=wo,rs(t,0),Mr(t,i),Wn(t,Vt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Te(345));case 2:es(t,zn,Zi);break;case 3:if(Mr(t,i),(i&130023424)===i&&(e=jd+500-Vt(),10<e)){if(mc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Dn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=nh(es.bind(null,t,zn,Zi),e);break}es(t,zn,Zi);break;case 4:if(Mr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-bi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Vt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*LM(i/1960))-i,10<i){t.timeoutHandle=nh(es.bind(null,t,zn,Zi),i);break}es(t,zn,Zi);break;case 5:es(t,zn,Zi);break;default:throw Error(Te(329))}}}return Wn(t,Vt()),t.callbackNode===n?M_.bind(null,t):null}function Sh(t,e){var n=io;return t.current.memoizedState.isDehydrated&&(rs(t,e).flags|=256),t=Ic(t,e),t!==2&&(e=zn,zn=n,e!==null&&wh(e)),t}function wh(t){zn===null?zn=t:zn.push.apply(zn,t)}function DM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Ci(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Mr(t,e){for(e&=~Jd,e&=~nu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-bi(e),i=1<<n;t[n]=-1,e&=~i}}function Km(t){if(vt&6)throw Error(Te(327));na();var e=mc(t,0);if(!(e&1))return Wn(t,Vt()),null;var n=Ic(t,e);if(t.tag!==0&&n===2){var i=$f(t);i!==0&&(e=i,n=Sh(t,i))}if(n===1)throw n=wo,rs(t,0),Mr(t,e),Wn(t,Vt()),n;if(n===6)throw Error(Te(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,es(t,zn,Zi),Wn(t,Vt()),null}function ep(t,e){var n=vt;vt|=1;try{return t(e)}finally{vt=n,vt===0&&(ua=Vt()+500,Jc&&Br())}}function hs(t){Er!==null&&Er.tag===0&&!(vt&6)&&na();var e=vt;vt|=1;var n=fi.transition,i=At;try{if(fi.transition=null,At=1,t)return t()}finally{At=i,fi.transition=n,vt=e,!(vt&6)&&Br()}}function tp(){$n=Ks.current,Pt(Ks)}function rs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,lM(n)),Yt!==null)for(n=Yt.return;n!==null;){var i=n;switch(Ud(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&yc();break;case 3:la(),Pt(Gn),Pt(Tn),Wd();break;case 5:Vd(i);break;case 4:la();break;case 13:Pt(Ut);break;case 19:Pt(Ut);break;case 10:kd(i.type._context);break;case 22:case 23:tp()}n=n.return}if(an=t,Yt=t=Nr(t.current,null),hn=$n=e,Qt=0,wo=null,Jd=nu=fs=0,zn=io=null,ns!==null){for(e=0;e<ns.length;e++)if(n=ns[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}ns=null}return t}function S_(t,e){do{var n=Yt;try{if(zd(),Zl.current=Cc,Rc){for(var i=Ot.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Rc=!1}if(us=0,rn=Zt=Ot=null,to=!1,yo=0,Qd.current=null,n===null||n.return===null){Qt=1,wo=e,Yt=null;break}e:{var s=t,a=n.return,o=n,c=e;if(e=hn,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var l=c,f=o,d=f.tag;if(!(f.mode&1)&&(d===0||d===11||d===15)){var h=f.alternate;h?(f.updateQueue=h.updateQueue,f.memoizedState=h.memoizedState,f.lanes=h.lanes):(f.updateQueue=null,f.memoizedState=null)}var g=Fm(a);if(g!==null){g.flags&=-257,Om(g,a,o,s,e),g.mode&1&&Um(s,l,e),e=g,c=l;var x=e.updateQueue;if(x===null){var p=new Set;p.add(c),e.updateQueue=p}else x.add(c);break e}else{if(!(e&1)){Um(s,l,e),np();break e}c=Error(Te(426))}}else if(It&&o.mode&1){var m=Fm(a);if(m!==null){!(m.flags&65536)&&(m.flags|=256),Om(m,a,o,s,e),Fd(ca(c,o));break e}}s=c=ca(c,o),Qt!==4&&(Qt=2),io===null?io=[s]:io.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=s_(s,c,e);Cm(s,u);break e;case 1:o=c;var v=s.type,M=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||M!==null&&typeof M.componentDidCatch=="function"&&(Dr===null||!Dr.has(M)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=a_(s,o,e);Cm(s,S);break e}}s=s.return}while(s!==null)}T_(n)}catch(A){e=A,Yt===n&&n!==null&&(Yt=n=n.return);continue}break}while(!0)}function w_(){var t=Pc.current;return Pc.current=Cc,t===null?Cc:t}function np(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),an===null||!(fs&268435455)&&!(nu&268435455)||Mr(an,hn)}function Ic(t,e){var n=vt;vt|=2;var i=w_();(an!==t||hn!==e)&&(Zi=null,rs(t,e));do try{IM();break}catch(r){S_(t,r)}while(!0);if(zd(),vt=n,Pc.current=i,Yt!==null)throw Error(Te(261));return an=null,hn=0,Qt}function IM(){for(;Yt!==null;)E_(Yt)}function NM(){for(;Yt!==null&&!sy();)E_(Yt)}function E_(t){var e=b_(t.alternate,t,$n);t.memoizedProps=t.pendingProps,e===null?T_(t):Yt=e,Qd.current=null}function T_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=bM(n,e),n!==null){n.flags&=32767,Yt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Qt=6,Yt=null;return}}else if(n=AM(n,e,$n),n!==null){Yt=n;return}if(e=e.sibling,e!==null){Yt=e;return}Yt=e=t}while(e!==null);Qt===0&&(Qt=5)}function es(t,e,n){var i=At,r=fi.transition;try{fi.transition=null,At=1,UM(t,e,n,i)}finally{fi.transition=r,At=i}return null}function UM(t,e,n,i){do na();while(Er!==null);if(vt&6)throw Error(Te(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Te(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(my(t,s),t===an&&(Yt=an=null,hn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||al||(al=!0,R_(pc,function(){return na(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=fi.transition,fi.transition=null;var a=At;At=1;var o=vt;vt|=4,Qd.current=null,CM(t,n),x_(n,t),tM(eh),gc=!!jf,eh=jf=null,t.current=n,PM(n),ay(),vt=o,At=a,fi.transition=s}else t.current=n;if(al&&(al=!1,Er=t,Dc=r),s=t.pendingLanes,s===0&&(Dr=null),cy(n.stateNode),Wn(t,Vt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Lc)throw Lc=!1,t=yh,yh=null,t;return Dc&1&&t.tag!==0&&na(),s=t.pendingLanes,s&1?t===Mh?ro++:(ro=0,Mh=t):ro=0,Br(),null}function na(){if(Er!==null){var t=sv(Dc),e=fi.transition,n=At;try{if(fi.transition=null,At=16>t?16:t,Er===null)var i=!1;else{if(t=Er,Er=null,Dc=0,vt&6)throw Error(Te(331));var r=vt;for(vt|=4,Be=t.current;Be!==null;){var s=Be,a=s.child;if(Be.flags&16){var o=s.deletions;if(o!==null){for(var c=0;c<o.length;c++){var l=o[c];for(Be=l;Be!==null;){var f=Be;switch(f.tag){case 0:case 11:case 15:no(8,f,s)}var d=f.child;if(d!==null)d.return=f,Be=d;else for(;Be!==null;){f=Be;var h=f.sibling,g=f.return;if(g_(f),f===l){Be=null;break}if(h!==null){h.return=g,Be=h;break}Be=g}}}var x=s.alternate;if(x!==null){var p=x.child;if(p!==null){x.child=null;do{var m=p.sibling;p.sibling=null,p=m}while(p!==null)}}Be=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Be=a;else e:for(;Be!==null;){if(s=Be,s.flags&2048)switch(s.tag){case 0:case 11:case 15:no(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,Be=u;break e}Be=s.return}}var v=t.current;for(Be=v;Be!==null;){a=Be;var M=a.child;if(a.subtreeFlags&2064&&M!==null)M.return=a,Be=M;else e:for(a=v;Be!==null;){if(o=Be,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:tu(9,o)}}catch(A){kt(o,o.return,A)}if(o===a){Be=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,Be=S;break e}Be=o.return}}if(vt=r,Br(),Oi&&typeof Oi.onPostCommitFiberRoot=="function")try{Oi.onPostCommitFiberRoot(Yc,t)}catch{}i=!0}return i}finally{At=n,fi.transition=e}}return!1}function Zm(t,e,n){e=ca(n,e),e=s_(t,e,1),t=Lr(t,e,1),e=Dn(),t!==null&&(Fo(t,1,e),Wn(t,e))}function kt(t,e,n){if(t.tag===3)Zm(t,t,n);else for(;e!==null;){if(e.tag===3){Zm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Dr===null||!Dr.has(i))){t=ca(n,t),t=a_(e,t,1),e=Lr(e,t,1),t=Dn(),e!==null&&(Fo(e,1,t),Wn(e,t));break}}e=e.return}}function FM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Dn(),t.pingedLanes|=t.suspendedLanes&n,an===t&&(hn&n)===n&&(Qt===4||Qt===3&&(hn&130023424)===hn&&500>Vt()-jd?rs(t,0):Jd|=n),Wn(t,e)}function A_(t,e){e===0&&(t.mode&1?(e=Zo,Zo<<=1,!(Zo&130023424)&&(Zo=4194304)):e=1);var n=Dn();t=ar(t,e),t!==null&&(Fo(t,e,n),Wn(t,n))}function OM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),A_(t,n)}function zM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Te(314))}i!==null&&i.delete(e),A_(t,n)}var b_;b_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Gn.current)Bn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Bn=!1,TM(t,e,n);Bn=!!(t.flags&131072)}else Bn=!1,It&&e.flags&1048576&&Lv(e,wc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Jl(t,e),t=e.pendingProps;var r=sa(e,Tn.current);ta(e,n),r=qd(null,e,i,t,r,n);var s=Yd();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Vn(i)?(s=!0,Mc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Hd(e),r.updater=eu,e.stateNode=r,r._reactInternals=e,ch(e,i,t,n),e=hh(null,e,i,!0,s,n)):(e.tag=0,It&&s&&Nd(e),Pn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Jl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=BM(i),t=Mi(i,t),r){case 0:e=fh(null,e,i,t,n);break e;case 1:e=Bm(null,e,i,t,n);break e;case 11:e=zm(null,e,i,t,n);break e;case 14:e=km(null,e,i,Mi(i.type,t),n);break e}throw Error(Te(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),fh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),Bm(t,e,i,r,n);case 3:e:{if(u_(e),t===null)throw Error(Te(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Ov(t,e),Ac(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ca(Error(Te(423)),e),e=Hm(t,e,i,n,r);break e}else if(i!==r){r=ca(Error(Te(424)),e),e=Hm(t,e,i,n,r);break e}else for(Jn=Pr(e.stateNode.containerInfo.firstChild),jn=e,It=!0,wi=null,n=Uv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(aa(),i===r){e=or(t,e,n);break e}Pn(t,e,i,n)}e=e.child}return e;case 5:return zv(e),t===null&&ah(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,th(i,r)?a=null:s!==null&&th(i,s)&&(e.flags|=32),c_(t,e),Pn(t,e,a,n),e.child;case 6:return t===null&&ah(e),null;case 13:return f_(t,e,n);case 4:return Gd(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=oa(e,null,i,n):Pn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),zm(t,e,i,r,n);case 7:return Pn(t,e,e.pendingProps,n),e.child;case 8:return Pn(t,e,e.pendingProps.children,n),e.child;case 12:return Pn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Rt(Ec,i._currentValue),i._currentValue=a,s!==null)if(Ci(s.value,a)){if(s.children===r.children&&!Gn.current){e=or(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var c=o.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=tr(-1,n&-n),c.tag=2;var l=s.updateQueue;if(l!==null){l=l.shared;var f=l.pending;f===null?c.next=c:(c.next=f.next,f.next=c),l.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),oh(s.return,n,e),o.lanes|=n;break}c=c.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(Te(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),oh(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Pn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ta(e,n),r=hi(r),i=i(r),e.flags|=1,Pn(t,e,i,n),e.child;case 14:return i=e.type,r=Mi(i,e.pendingProps),r=Mi(i.type,r),km(t,e,i,r,n);case 15:return o_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),Jl(t,e),e.tag=1,Vn(i)?(t=!0,Mc(e)):t=!1,ta(e,n),r_(e,i,r),ch(e,i,r,n),hh(null,e,i,!0,t,n);case 19:return h_(t,e,n);case 22:return l_(t,e,n)}throw Error(Te(156,e.tag))};function R_(t,e){return tv(t,e)}function kM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(t,e,n,i){return new kM(t,e,n,i)}function ip(t){return t=t.prototype,!(!t||!t.isReactComponent)}function BM(t){if(typeof t=="function")return ip(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Sd)return 11;if(t===wd)return 14}return 2}function Nr(t,e){var n=t.alternate;return n===null?(n=ui(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function tc(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")ip(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case ks:return ss(n.children,r,s,e);case Md:a=8,r|=8;break;case If:return t=ui(12,n,e,r|2),t.elementType=If,t.lanes=s,t;case Nf:return t=ui(13,n,e,r),t.elementType=Nf,t.lanes=s,t;case Uf:return t=ui(19,n,e,r),t.elementType=Uf,t.lanes=s,t;case zg:return iu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Fg:a=10;break e;case Og:a=9;break e;case Sd:a=11;break e;case wd:a=14;break e;case vr:a=16,i=null;break e}throw Error(Te(130,t==null?t:typeof t,""))}return e=ui(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ss(t,e,n,i){return t=ui(7,t,i,e),t.lanes=n,t}function iu(t,e,n,i){return t=ui(22,t,i,e),t.elementType=zg,t.lanes=n,t.stateNode={isHidden:!1},t}function zu(t,e,n){return t=ui(6,t,null,e),t.lanes=n,t}function ku(t,e,n){return e=ui(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function HM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xu(0),this.expirationTimes=xu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function rp(t,e,n,i,r,s,a,o,c){return t=new HM(t,e,n,o,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ui(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Hd(s),t}function GM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function C_(t){if(!t)return Fr;t=t._reactInternals;e:{if(gs(t)!==t||t.tag!==1)throw Error(Te(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Vn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Te(171))}if(t.tag===1){var n=t.type;if(Vn(n))return Cv(t,n,e)}return e}function P_(t,e,n,i,r,s,a,o,c){return t=rp(n,i,!0,t,r,s,a,o,c),t.context=C_(null),n=t.current,i=Dn(),r=Ir(n),s=tr(i,r),s.callback=e??null,Lr(n,s,r),t.current.lanes=r,Fo(t,r,i),Wn(t,i),t}function ru(t,e,n,i){var r=e.current,s=Dn(),a=Ir(r);return n=C_(n),e.context===null?e.context=n:e.pendingContext=n,e=tr(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Lr(r,e,a),t!==null&&(Ri(t,r,a,s),Kl(t,r,a)),a}function Nc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Qm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function sp(t,e){Qm(t,e),(t=t.alternate)&&Qm(t,e)}function VM(){return null}var L_=typeof reportError=="function"?reportError:function(t){console.error(t)};function ap(t){this._internalRoot=t}su.prototype.render=ap.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Te(409));ru(t,e,null,null)};su.prototype.unmount=ap.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;hs(function(){ru(null,t,null,null)}),e[sr]=null}};function su(t){this._internalRoot=t}su.prototype.unstable_scheduleHydration=function(t){if(t){var e=lv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<yr.length&&e!==0&&e<yr[n].priority;n++);yr.splice(n,0,t),n===0&&uv(t)}};function op(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function au(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Jm(){}function WM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var l=Nc(a);s.call(l)}}var a=P_(e,i,t,0,null,!1,!1,"",Jm);return t._reactRootContainer=a,t[sr]=a.current,mo(t.nodeType===8?t.parentNode:t),hs(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var l=Nc(c);o.call(l)}}var c=rp(t,0,!1,null,null,!1,!1,"",Jm);return t._reactRootContainer=c,t[sr]=c.current,mo(t.nodeType===8?t.parentNode:t),hs(function(){ru(e,c,n,i)}),c}function ou(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var c=Nc(a);o.call(c)}}ru(e,a,t,r)}else a=WM(n,e,t,r,i);return Nc(a)}av=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Wa(e.pendingLanes);n!==0&&(Ad(e,n|1),Wn(e,Vt()),!(vt&6)&&(ua=Vt()+500,Br()))}break;case 13:hs(function(){var i=ar(t,1);if(i!==null){var r=Dn();Ri(i,t,1,r)}}),sp(t,1)}};bd=function(t){if(t.tag===13){var e=ar(t,134217728);if(e!==null){var n=Dn();Ri(e,t,134217728,n)}sp(t,134217728)}};ov=function(t){if(t.tag===13){var e=Ir(t),n=ar(t,e);if(n!==null){var i=Dn();Ri(n,t,e,i)}sp(t,e)}};lv=function(){return At};cv=function(t,e){var n=At;try{return At=t,e()}finally{At=n}};Xf=function(t,e,n){switch(e){case"input":if(zf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Qc(i);if(!r)throw Error(Te(90));Bg(i),zf(i,r)}}}break;case"textarea":Gg(t,n);break;case"select":e=n.value,e!=null&&Qs(t,!!n.multiple,e,!1)}};Kg=ep;Zg=hs;var XM={usingClientEntryPoint:!1,Events:[zo,Vs,Qc,Yg,$g,ep]},Pa={findFiberByHostInstance:ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},qM={bundleType:Pa.bundleType,version:Pa.version,rendererPackageName:Pa.rendererPackageName,rendererConfig:Pa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:lr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=jg(t),t===null?null:t.stateNode},findFiberByHostInstance:Pa.findFiberByHostInstance||VM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ol=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ol.isDisabled&&ol.supportsFiber)try{Yc=ol.inject(qM),Oi=ol}catch{}}ti.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=XM;ti.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!op(e))throw Error(Te(200));return GM(t,e,null,n)};ti.createRoot=function(t,e){if(!op(t))throw Error(Te(299));var n=!1,i="",r=L_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=rp(t,1,!1,null,null,n,!1,i,r),t[sr]=e.current,mo(t.nodeType===8?t.parentNode:t),new ap(e)};ti.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Te(188)):(t=Object.keys(t).join(","),Error(Te(268,t)));return t=jg(e),t=t===null?null:t.stateNode,t};ti.flushSync=function(t){return hs(t)};ti.hydrate=function(t,e,n){if(!au(e))throw Error(Te(200));return ou(null,t,e,!0,n)};ti.hydrateRoot=function(t,e,n){if(!op(t))throw Error(Te(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=L_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=P_(e,null,t,1,n??null,r,!1,s,a),t[sr]=e.current,mo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new su(e)};ti.render=function(t,e,n){if(!au(e))throw Error(Te(200));return ou(null,t,e,!1,n)};ti.unmountComponentAtNode=function(t){if(!au(t))throw Error(Te(40));return t._reactRootContainer?(hs(function(){ou(null,null,t,!1,function(){t._reactRootContainer=null,t[sr]=null})}),!0):!1};ti.unstable_batchedUpdates=ep;ti.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!au(n))throw Error(Te(200));if(t==null||t._reactInternals===void 0)throw Error(Te(38));return ou(t,e,n,!1,i)};ti.version="18.3.1-next-f1338f8080-20240426";function D_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(D_)}catch(t){console.error(t)}}D_(),Dg.exports=ti;var YM=Dg.exports,I_,jm=YM;I_=jm.createRoot,jm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lp="187",$M=0,e0=1,KM=2,nc=1,cp=2,qa=3,ds=0,dn=1,Zn=2,as=0,so=1,ki=2,t0=3,n0=4,ZM=5,Os=100,QM=101,JM=102,jM=103,eS=104,tS=200,nS=201,iS=202,rS=203,N_=204,U_=205,sS=206,aS=207,oS=208,lS=209,cS=210,uS=211,fS=212,hS=213,dS=214,Eh=0,Th=1,Ah=2,Eo=3,bh=4,Rh=5,Ch=6,Ph=7,up=0,pS=1,mS=2,nr=0,fp=1,hp=2,dp=3,lu=4,pp=5,mp=6,gp=7,F_=300,fa=301,To=302,Bu=303,Hu=304,Ao=1e3,er=1001,Lh=1002,fn=1003,gS=1004,ll=1005,Hn=1006,Gu=1007,Tr=1008,Qn=1009,O_=1010,z_=1011,bo=1012,vp=1013,Bi=1014,Ti=1015,In=1016,_p=1017,xp=1018,ha=1020,k_=35902,B_=35899,H_=1021,G_=1022,Fi=1023,Or=1026,Ar=1027,yp=1028,Mp=1029,ps=1030,Sp=1031,wp=1033,ic=33776,rc=33777,sc=33778,ac=33779,Dh=35840,Ih=35841,Nh=35842,Uh=35843,Fh=36196,Oh=37492,zh=37496,kh=37488,Bh=37489,Uc=37490,Hh=37491,Gh=37808,Vh=37809,Wh=37810,Xh=37811,qh=37812,Yh=37813,$h=37814,Kh=37815,Zh=37816,Qh=37817,Jh=37818,jh=37819,ed=37820,td=37821,nd=36492,id=36494,rd=36495,sd=36283,ad=36284,Fc=36285,od=36286,vS=3200,Oc=0,_S=1,Sr="",Kn="srgb",zc="srgb-linear",kc="linear",wt="srgb",Vu=7680,xS=519,yS=512,MS=513,SS=514,V_=515,wS=516,ES=517,W_=518,X_=519,TS=35044,Wu=35048,i0="300 es",Ai=2e3,Ro=2001;function AS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Bc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function bS(){const t=Bc("canvas");return t.style.display="block",t}const r0={};function s0(...t){const e="THREE."+t.shift();console.log(e,...t)}function q_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Je(...t){t=q_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Mt(...t){t=q_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function oc(...t){const e=t.join(" ");e in r0||(r0[e]=!0,Je(...t))}function RS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const CS={[Eh]:Eh,[Ah]:Ch,[bh]:bh,[Eo]:Rh,[Th]:Th,[Ch]:Ah,[Ph]:Ph,[Rh]:Eo};class vs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=Math.PI/180,Hc=180/Math.PI;function Bo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[t&255]+Mn[t>>8&255]+Mn[t>>16&255]+Mn[t>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[n&63|128]+Mn[n>>8&255]+"-"+Mn[n>>16&255]+Mn[n>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function dt(t,e,n){return Math.max(e,Math.min(n,t))}function PS(t,e){return(t%e+e)%e}function qu(t,e,n){return(1-n)*t+n*e}function LS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Ep(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function DS(t,e){if(e.constructor===Float32Array)return t;const n=Ep(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function IS(t,e){if(e.constructor===Float32Array)return t;const n=Ep(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const kp=class kp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kp.prototype.isVector2=!0;let $e=kp;class _s{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let c=i[r+0],l=i[r+1],f=i[r+2],d=i[r+3],h=s[a+0],g=s[a+1],x=s[a+2],p=s[a+3];if(d!==p||c!==h||l!==g||f!==x){let m=c*h+l*g+f*x+d*p;m<0&&(h=-h,g=-g,x=-x,p=-p,m=-m);let u=1-o;if(m<.9995){const v=Math.acos(m),M=Math.sin(v);u=Math.sin(u*v)/M,o=Math.sin(o*v)/M,c=c*u+h*o,l=l*u+g*o,f=f*u+x*o,d=d*u+p*o}else{c=c*u+h*o,l=l*u+g*o,f=f*u+x*o,d=d*u+p*o;const v=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=v,l*=v,f*=v,d*=v}}e[n]=c,e[n+1]=l,e[n+2]=f,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],f=i[r+3],d=s[a],h=s[a+1],g=s[a+2],x=s[a+3];return e[n]=o*x+f*d+c*g-l*h,e[n+1]=c*x+f*h+l*d-o*g,e[n+2]=l*x+f*g+o*h-c*d,e[n+3]=f*x-o*d-c*h-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(r/2),d=o(s/2),h=c(i/2),g=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=h*f*d+l*g*x,this._y=l*g*d-h*f*x,this._z=l*f*x+h*g*d,this._w=l*f*d-h*g*x;break;case"YXZ":this._x=h*f*d+l*g*x,this._y=l*g*d-h*f*x,this._z=l*f*x-h*g*d,this._w=l*f*d+h*g*x;break;case"ZXY":this._x=h*f*d-l*g*x,this._y=l*g*d+h*f*x,this._z=l*f*x+h*g*d,this._w=l*f*d-h*g*x;break;case"ZYX":this._x=h*f*d-l*g*x,this._y=l*g*d+h*f*x,this._z=l*f*x-h*g*d,this._w=l*f*d+h*g*x;break;case"YZX":this._x=h*f*d+l*g*x,this._y=l*g*d+h*f*x,this._z=l*f*x-h*g*d,this._w=l*f*d-h*g*x;break;case"XZY":this._x=h*f*d-l*g*x,this._y=l*g*d-h*f*x,this._z=l*f*x+h*g*d,this._w=l*f*d+h*g*x;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],c=n[9],l=n[2],f=n[6],d=n[10],h=i+o+d;if(h>0){const g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(f-c)*g,this._y=(s-l)*g,this._z=(a-r)*g}else if(i>o&&i>d){const g=2*Math.sqrt(1+i-o-d);this._w=(f-c)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+l)/g}else if(o>d){const g=2*Math.sqrt(1+o-i-d);this._w=(s-l)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(c+f)/g}else{const g=2*Math.sqrt(1+d-i-o);this._w=(a-r)/g,this._x=(s+l)/g,this._y=(c+f)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,c=n._y,l=n._z,f=n._w;return this._x=i*f+a*o+r*l-s*c,this._y=r*f+a*c+s*o-i*l,this._z=s*f+a*l+i*c-r*o,this._w=a*f-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-n;if(o<.9995){const l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,n=Math.sin(n*l)/f,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bp=class Bp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(a0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(a0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),f=2*(o*n-s*r),d=2*(s*i-a*n);return this.x=n+c*l+a*d-o*f,this.y=i+c*f+o*l-s*d,this.z=r+c*d+s*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,c=n.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bp.prototype.isVector3=!0;let H=Bp;const Yu=new H,a0=new _s,Hp=class Hp{constructor(e,n,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l)}set(e,n,i,r,s,a,o,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=n,f[4]=s,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],d=i[7],h=i[2],g=i[5],x=i[8],p=r[0],m=r[3],u=r[6],v=r[1],M=r[4],S=r[7],A=r[2],b=r[5],_=r[8];return s[0]=a*p+o*v+c*A,s[3]=a*m+o*M+c*b,s[6]=a*u+o*S+c*_,s[1]=l*p+f*v+d*A,s[4]=l*m+f*M+d*b,s[7]=l*u+f*S+d*_,s[2]=h*p+g*v+x*A,s[5]=h*m+g*M+x*b,s[8]=h*u+g*S+x*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return n*a*f-n*o*l-i*s*f+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=f*a-o*l,h=o*c-f*s,g=l*s-a*c,x=n*d+i*h+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/x;return e[0]=d*p,e[1]=(r*l-f*i)*p,e[2]=(o*i-r*a)*p,e[3]=h*p,e[4]=(f*n-r*c)*p,e[5]=(r*s-o*n)*p,e[6]=g*p,e[7]=(i*c-l*n)*p,e[8]=(a*n-i*s)*p,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+n,0,0,1),this}scale(e,n){return oc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($u.makeScale(e,n)),this}rotate(e){return oc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($u.makeRotation(-e)),this}translate(e,n){return oc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($u.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hp.prototype.isMatrix3=!0;let nt=Hp;const $u=new nt,o0=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),l0=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NS(){const t={enabled:!0,workingColorSpace:zc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(r.r=ia(r.r),r.g=ia(r.g),r.b=ia(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Sr?kc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[zc]:{primaries:e,whitePoint:i,transfer:kc,toXYZ:o0,fromXYZ:l0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:o0,fromXYZ:l0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),t}const ht=NS();function ir(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ia(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ms;class US{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ms===void 0&&(Ms=Bc("canvas")),Ms.width=e.width,Ms.height=e.height;const r=Ms.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ms}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Bc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ir(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ir(n[i]/255)*255):n[i]=ir(n[i]);return{data:n,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let FS=0;class Tp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:FS++}),this.uuid=Bo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ku(r[a].image)):s.push(Ku(r[a]))}else s=Ku(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Ku(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?US.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let OS=0;const Zu=new H;class En extends vs{constructor(e=En.DEFAULT_IMAGE,n=En.DEFAULT_MAPPING,i=er,r=er,s=Hn,a=Tr,o=Fi,c=Qn,l=En.DEFAULT_ANISOTROPY,f=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:OS++}),this.uuid=Bo(),this.name="",this.source=new Tp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Je(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==F_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ao:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case Lh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ao:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case Lh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=F_;En.DEFAULT_ANISOTROPY=1;const Gp=class Gp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,l=c[0],f=c[4],d=c[8],h=c[1],g=c[5],x=c[9],p=c[2],m=c[6],u=c[10];if(Math.abs(f-h)<.01&&Math.abs(d-p)<.01&&Math.abs(x-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+p)<.1&&Math.abs(x+m)<.1&&Math.abs(l+g+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const M=(l+1)/2,S=(g+1)/2,A=(u+1)/2,b=(f+h)/4,_=(d+p)/4,w=(x+m)/4;return M>S&&M>A?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=b/i,s=_/i):S>A?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=b/r,s=w/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=_/s,r=w/s),this.set(i,r,s,n),this}let v=Math.sqrt((m-x)*(m-x)+(d-p)*(d-p)+(h-f)*(h-f));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(d-p)/v,this.z=(h-f)/v,this.w=Math.acos((l+g+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this.w=dt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this.w=dt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gp.prototype.isVector4=!0;let Ft=Gp;class zS extends vs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ft(0,0,e,n),this.scissorTest=!1,this.viewport=new Ft(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new En({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Tp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends zS{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Y_ extends En{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kS extends En{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Xc=class Xc{constructor(e,n,i,r,s,a,o,c,l,f,d,h,g,x,p,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l,f,d,h,g,x,p,m)}set(e,n,i,r,s,a,o,c,l,f,d,h,g,x,p,m){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=f,u[10]=d,u[14]=h,u[3]=g,u[7]=x,u[11]=p,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ss.setFromMatrixColumn(e,0).length(),s=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*f,g=a*d,x=o*f,p=o*d;n[0]=c*f,n[4]=-c*d,n[8]=l,n[1]=g+x*l,n[5]=h-p*l,n[9]=-o*c,n[2]=p-h*l,n[6]=x+g*l,n[10]=a*c}else if(e.order==="YXZ"){const h=c*f,g=c*d,x=l*f,p=l*d;n[0]=h+p*o,n[4]=x*o-g,n[8]=a*l,n[1]=a*d,n[5]=a*f,n[9]=-o,n[2]=g*o-x,n[6]=p+h*o,n[10]=a*c}else if(e.order==="ZXY"){const h=c*f,g=c*d,x=l*f,p=l*d;n[0]=h-p*o,n[4]=-a*d,n[8]=x+g*o,n[1]=g+x*o,n[5]=a*f,n[9]=p-h*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(e.order==="ZYX"){const h=a*f,g=a*d,x=o*f,p=o*d;n[0]=c*f,n[4]=x*l-g,n[8]=h*l+p,n[1]=c*d,n[5]=p*l+h,n[9]=g*l-x,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(e.order==="YZX"){const h=a*c,g=a*l,x=o*c,p=o*l;n[0]=c*f,n[4]=p-h*d,n[8]=x*d+g,n[1]=d,n[5]=a*f,n[9]=-o*f,n[2]=-l*f,n[6]=g*d+x,n[10]=h-p*d}else if(e.order==="XZY"){const h=a*c,g=a*l,x=o*c,p=o*l;n[0]=c*f,n[4]=-d,n[8]=l*f,n[1]=h*d+p,n[5]=a*f,n[9]=g*d-x,n[2]=x*d-g,n[6]=o*f,n[10]=p*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(BS,e,HS)}lookAt(e,n,i){const r=this.elements;return qn.subVectors(e,n),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),fr.crossVectors(i,qn),fr.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),fr.crossVectors(i,qn)),fr.normalize(),cl.crossVectors(qn,fr),r[0]=fr.x,r[4]=cl.x,r[8]=qn.x,r[1]=fr.y,r[5]=cl.y,r[9]=qn.y,r[2]=fr.z,r[6]=cl.z,r[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],d=i[5],h=i[9],g=i[13],x=i[2],p=i[6],m=i[10],u=i[14],v=i[3],M=i[7],S=i[11],A=i[15],b=r[0],_=r[4],w=r[8],P=r[12],R=r[1],C=r[5],I=r[9],U=r[13],D=r[2],q=r[6],J=r[10],G=r[14],V=r[3],k=r[7],W=r[11],ie=r[15];return s[0]=a*b+o*R+c*D+l*V,s[4]=a*_+o*C+c*q+l*k,s[8]=a*w+o*I+c*J+l*W,s[12]=a*P+o*U+c*G+l*ie,s[1]=f*b+d*R+h*D+g*V,s[5]=f*_+d*C+h*q+g*k,s[9]=f*w+d*I+h*J+g*W,s[13]=f*P+d*U+h*G+g*ie,s[2]=x*b+p*R+m*D+u*V,s[6]=x*_+p*C+m*q+u*k,s[10]=x*w+p*I+m*J+u*W,s[14]=x*P+p*U+m*G+u*ie,s[3]=v*b+M*R+S*D+A*V,s[7]=v*_+M*C+S*q+A*k,s[11]=v*w+M*I+S*J+A*W,s[15]=v*P+M*U+S*G+A*ie,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],d=e[6],h=e[10],g=e[14],x=e[3],p=e[7],m=e[11],u=e[15],v=c*g-l*h,M=o*g-l*d,S=o*h-c*d,A=a*g-l*f,b=a*h-c*f,_=a*d-o*f;return n*(p*v-m*M+u*S)-i*(x*v-m*A+u*b)+r*(x*M-p*A+u*_)-s*(x*S-p*b+m*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return n*(a*f-o*l)-i*(s*f-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=e[9],h=e[10],g=e[11],x=e[12],p=e[13],m=e[14],u=e[15],v=n*o-i*a,M=n*c-r*a,S=n*l-s*a,A=i*c-r*o,b=i*l-s*o,_=r*l-s*c,w=f*p-d*x,P=f*m-h*x,R=f*u-g*x,C=d*m-h*p,I=d*u-g*p,U=h*u-g*m,D=v*U-M*I+S*C+A*R-b*P+_*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/D;return e[0]=(o*U-c*I+l*C)*q,e[1]=(r*I-i*U-s*C)*q,e[2]=(p*_-m*b+u*A)*q,e[3]=(h*b-d*_-g*A)*q,e[4]=(c*R-a*U-l*P)*q,e[5]=(n*U-r*R+s*P)*q,e[6]=(m*S-x*_-u*M)*q,e[7]=(f*_-h*S+g*M)*q,e[8]=(a*I-o*R+l*w)*q,e[9]=(i*R-n*I-s*w)*q,e[10]=(x*b-p*S+u*v)*q,e[11]=(d*S-f*b-g*v)*q,e[12]=(o*P-a*C-c*w)*q,e[13]=(n*C-i*P+r*w)*q,e[14]=(p*M-x*A-m*v)*q,e[15]=(f*A-d*M+h*v)*q,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,f=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,f*o+i,f*c-r*a,0,l*c-r*o,f*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,c=n._w,l=s+s,f=a+a,d=o+o,h=s*l,g=s*f,x=s*d,p=a*f,m=a*d,u=o*d,v=c*l,M=c*f,S=c*d,A=i.x,b=i.y,_=i.z;return r[0]=(1-(p+u))*A,r[1]=(g+S)*A,r[2]=(x-M)*A,r[3]=0,r[4]=(g-S)*b,r[5]=(1-(h+u))*b,r[6]=(m+v)*b,r[7]=0,r[8]=(x+M)*_,r[9]=(m-v)*_,r[10]=(1-(h+p))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ss.set(r[0],r[1],r[2]).length();const o=Ss.set(r[4],r[5],r[6]).length(),c=Ss.set(r[8],r[9],r[10]).length();s<0&&(a=-a),gi.copy(this);const l=1/a,f=1/o,d=1/c;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=f,gi.elements[5]*=f,gi.elements[6]*=f,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,n.setFromRotationMatrix(gi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,n,i,r,s,a,o=Ai,c=!1){const l=this.elements,f=2*s/(n-e),d=2*s/(i-r),h=(n+e)/(n-e),g=(i+r)/(i-r);let x,p;if(c)x=s/(a-s),p=a*s/(a-s);else if(o===Ai)x=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===Ro)x=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Ai,c=!1){const l=this.elements,f=2/(n-e),d=2/(i-r),h=-(n+e)/(n-e),g=-(i+r)/(i-r);let x,p;if(c)x=1/(a-s),p=a/(a-s);else if(o===Ai)x=-2/(a-s),p=-(a+s)/(a-s);else if(o===Ro)x=-1/(a-s),p=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Xc.prototype.isMatrix4=!0;let Et=Xc;const Ss=new H,gi=new Et,BS=new H(0,0,0),HS=new H(1,1,1),fr=new H,cl=new H,qn=new H,c0=new Et,u0=new _s;class Hi{constructor(e=0,n=0,i=0,r=Hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],f=r[9],d=r[2],h=r[6],g=r[10];switch(n){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,g),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return c0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(c0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return u0.setFromEuler(this),this.setFromQuaternion(u0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hi.DEFAULT_ORDER="XYZ";class $_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let GS=0;const f0=new H,ws=new _s,Xi=new Et,ul=new H,La=new H,VS=new H,WS=new _s,h0=new H(1,0,0),d0=new H(0,1,0),p0=new H(0,0,1),m0={type:"added"},XS={type:"removed"},Es={type:"childadded",child:null},Qu={type:"childremoved",child:null};class Bt extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:GS++}),this.uuid=Bo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new H,n=new Hi,i=new _s,r=new H(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new nt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ws.setFromAxisAngle(e,n),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,n){return ws.setFromAxisAngle(e,n),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(h0,e)}rotateY(e){return this.rotateOnAxis(d0,e)}rotateZ(e){return this.rotateOnAxis(p0,e)}translateOnAxis(e,n){return f0.copy(e).applyQuaternion(this.quaternion),this.position.add(f0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(h0,e)}translateY(e){return this.translateOnAxis(d0,e)}translateZ(e){return this.translateOnAxis(p0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ul.copy(e):ul.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(La,ul,this.up):Xi.lookAt(ul,La,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),ws.setFromRotationMatrix(Xi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(m0),Es.child=e,this.dispatchEvent(Es),Es.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(XS),Qu.child=e,this.dispatchEvent(Qu),Qu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(m0),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,VS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,WS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(n){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),d=a(e.shapes),h=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){const c=[];for(const l in o){const f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Bt.DEFAULT_UP=new H(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class $t extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qS={type:"move"};class Ju{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const p of e.hand.values()){const m=n.getJointPose(p,i),u=this._getHandJoint(l,p);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=f.position.distanceTo(d.position),g=.02,x=.005;l.inputState.pinching&&h>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qS)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new $t;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const K_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hr={h:0,s:0,l:0},fl={h:0,s:0,l:0};function ju(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ht.workingColorSpace){return this.r=e,this.g=n,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ht.workingColorSpace){if(e=PS(e,1),n=dt(n,0,1),i=dt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=ju(a,s,e+1/3),this.g=ju(a,s,e),this.b=ju(a,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,n=Kn){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Kn){const i=K_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return ht.workingToColorSpace(Sn.copy(this),e),Math.round(dt(Sn.r*255,0,255))*65536+Math.round(dt(Sn.g*255,0,255))*256+Math.round(dt(Sn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ht.workingColorSpace){ht.workingToColorSpace(Sn.copy(this),n);const i=Sn.r,r=Sn.g,s=Sn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const f=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=f<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,n=ht.workingColorSpace){return ht.workingToColorSpace(Sn.copy(this),n),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Kn){ht.workingToColorSpace(Sn.copy(this),e);const n=Sn.r,i=Sn.g,r=Sn.b;return e!==Kn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(hr),this.setHSL(hr.h+e,hr.s+n,hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(hr),e.getHSL(fl);const i=qu(hr.h,fl.h,n),r=qu(hr.s,fl.s,n),s=qu(hr.l,fl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Qe;Qe.NAMES=K_;class Ap{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=n}clone(){return new Ap(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bp extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const vi=new H,qi=new H,ef=new H,Yi=new H,Ts=new H,As=new H,g0=new H,tf=new H,nf=new H,rf=new H,sf=new Ft,af=new Ft,of=new Ft;class Ei{constructor(e=new H,n=new H,i=new H){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),vi.subVectors(e,n),r.cross(vi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){vi.subVectors(r,n),qi.subVectors(i,n),ef.subVectors(e,n);const a=vi.dot(vi),o=vi.dot(qi),c=vi.dot(ef),l=qi.dot(qi),f=qi.dot(ef),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,g=(l*c-o*f)*h,x=(a*f-o*c)*h;return s.set(1-g-x,x,g)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,n,i,r,s,a,o,c){return this.getBarycoord(e,n,i,r,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Yi.x),c.addScaledVector(a,Yi.y),c.addScaledVector(o,Yi.z),c)}static getInterpolatedAttribute(e,n,i,r,s,a){return sf.setScalar(0),af.setScalar(0),of.setScalar(0),sf.fromBufferAttribute(e,n),af.fromBufferAttribute(e,i),of.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sf,s.x),a.addScaledVector(af,s.y),a.addScaledVector(of,s.z),a}static isFrontFacing(e,n,i,r){return vi.subVectors(i,n),qi.subVectors(e,n),vi.cross(qi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),vi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ei.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Ei.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Ts.subVectors(r,i),As.subVectors(s,i),tf.subVectors(e,i);const c=Ts.dot(tf),l=As.dot(tf);if(c<=0&&l<=0)return n.copy(i);nf.subVectors(e,r);const f=Ts.dot(nf),d=As.dot(nf);if(f>=0&&d<=f)return n.copy(r);const h=c*d-f*l;if(h<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),n.copy(i).addScaledVector(Ts,a);rf.subVectors(e,s);const g=Ts.dot(rf),x=As.dot(rf);if(x>=0&&g<=x)return n.copy(s);const p=g*l-c*x;if(p<=0&&l>=0&&x<=0)return o=l/(l-x),n.copy(i).addScaledVector(As,o);const m=f*x-g*d;if(m<=0&&d-f>=0&&g-x>=0)return g0.subVectors(s,r),o=(d-f)/(d-f+(g-x)),n.copy(r).addScaledVector(g0,o);const u=1/(m+p+h);return a=p*u,o=h*u,n.copy(i).addScaledVector(Ts,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Hr{constructor(e=new H(1/0,1/0,1/0),n=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(_i.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(_i.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=_i.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(s,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Da),dl.subVectors(this.max,Da),bs.subVectors(e.a,Da),Rs.subVectors(e.b,Da),Cs.subVectors(e.c,Da),dr.subVectors(Rs,bs),pr.subVectors(Cs,Rs),$r.subVectors(bs,Cs);let n=[0,-dr.z,dr.y,0,-pr.z,pr.y,0,-$r.z,$r.y,dr.z,0,-dr.x,pr.z,0,-pr.x,$r.z,0,-$r.x,-dr.y,dr.x,0,-pr.y,pr.x,0,-$r.y,$r.x,0];return!lf(n,bs,Rs,Cs,dl)||(n=[1,0,0,0,1,0,0,0,1],!lf(n,bs,Rs,Cs,dl))?!1:(pl.crossVectors(dr,pr),n=[pl.x,pl.y,pl.z],lf(n,bs,Rs,Cs,dl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $i=[new H,new H,new H,new H,new H,new H,new H,new H],_i=new H,hl=new Hr,bs=new H,Rs=new H,Cs=new H,dr=new H,pr=new H,$r=new H,Da=new H,dl=new H,pl=new H,Kr=new H;function lf(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Kr.fromArray(t,s);const o=r.x*Math.abs(Kr.x)+r.y*Math.abs(Kr.y)+r.z*Math.abs(Kr.z),c=e.dot(Kr),l=n.dot(Kr),f=i.dot(Kr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}const Xt=new H,ml=new $e;let YS=0;class Xn extends vs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:YS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=TS,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=e!==void 0?Ep(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ml.fromBufferAttribute(this,n),ml.applyMatrix3(e),this.setXY(n,ml.x,ml.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix3(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyMatrix4(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.applyNormalMatrix(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Xt.fromBufferAttribute(this,n),Xt.transformDirection(e),this.setXYZ(n,Xt.x,Xt.y,Xt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):DS(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):IS(e,this.array)}}class Z_ extends Xn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Q_ extends Xn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class St extends Xn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const $S=new Hr,Ia=new H,cf=new H;class xs{constructor(e=new H,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):$S.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);const n=Ia.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ia,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(cf)),this.expandByPoint(Ia.copy(e.center).sub(cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let KS=0;const ai=new Et,uf=new Bt,Ps=new H,Yn=new Hr,Na=new Hr,nn=new H;class Kt extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:KS++}),this.uuid=Bo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(AS(e)?Q_:Z_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,n,i){return ai.makeTranslation(e,n,i),this.applyMatrix4(ai),this}scale(e,n,i){return ai.makeScale(e,n,i),this.applyMatrix4(ai),this}lookAt(e){return uf.lookAt(e),uf.updateMatrix(),this.applyMatrix4(uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Na.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Yn.min,Na.min),Yn.expandByPoint(nn),nn.addVectors(Yn.max,Na.max),Yn.expandByPoint(nn)):(Yn.expandByPoint(Na.min),Yn.expandByPoint(Na.max))}Yn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)nn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(nn));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)nn.fromBufferAttribute(o,l),c&&(Ps.fromBufferAttribute(e,l),nn.add(Ps)),r=Math.max(r,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new H,c[P]=new H;const f=new H,d=new H,h=new H,g=new $e,x=new $e,p=new $e,m=new H,u=new H;function v(P,R,C){l[P]=l[R]=l[C]=1,f.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,C),g.fromBufferAttribute(s,P),x.fromBufferAttribute(s,R),p.fromBufferAttribute(s,C),d.sub(f),h.sub(f),x.sub(g),p.sub(g);const I=1/(x.x*p.y-p.x*x.y);isFinite(I)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(h,-x.y).multiplyScalar(I),u.copy(h).multiplyScalar(x.x).addScaledVector(d,-p.x).multiplyScalar(I),o[P].add(m),o[R].add(m),o[C].add(m),c[P].add(u),c[R].add(u),c[C].add(u))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,R=M.length;P<R;++P){const C=M[P],I=C.start,U=C.count;for(let D=I,q=I+U;D<q;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new H,A=new H,b=new H,_=new H;function w(P){b.fromBufferAttribute(r,P),_.copy(b);const R=o[P];S.copy(R),S.sub(b.multiplyScalar(b.dot(R))).normalize(),A.crossVectors(_,R);const I=A.dot(c[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,I)}for(let P=0,R=i.count;P<R;++P)l[P]&&w(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Xn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);const r=new H,s=new H,a=new H,o=new H,c=new H,l=new H,f=new H,d=new H;if(e)for(let h=0,g=e.count;h<g;h+=3){const x=e.getX(h+0),p=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(n,x),s.fromBufferAttribute(n,p),a.fromBufferAttribute(n,m),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),o.add(f),c.add(f),l.add(f),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(p,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,g=n.count;h<g;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)nn.fromBufferAttribute(e,n),nn.normalize(),e.setXYZ(n,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,c){const l=o.array,f=o.itemSize,d=o.normalized,h=new l.constructor(c.length*f);let g=0,x=0;for(let p=0,m=c.length;p<m;p++){o.isInterleavedBufferAttribute?g=c[p]*o.data.stride+o.offset:g=c[p]*f;for(let u=0;u<f;u++)h[x++]=l[g++]}return new Xn(h,f,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Kt,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);n.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let f=0,d=l.length;f<d;f++){const h=l[f],g=e(h,i);c.push(g)}n.morphAttributes[o]=c}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let d=0,h=l.length;d<h;d++){const g=l[d];f.push(g.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(n))}const s=e.morphAttributes;for(const l in s){const f=[],d=s[l];for(let h=0,g=d.length;h<g;h++)f.push(d[h].clone(n));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,f=a.length;l<f;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ff=new H,ZS=new H,QS=new nt;class xr{constructor(e=new H(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=ff.subVectors(i,n).cross(ZS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(ff),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||QS.getNormalMatrix(e),r=this.coplanarPoint(ff).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let JS=0;class Gr extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:JS++}),this.uuid=Bo(),this.name="",this.type="Material",this.blending=so,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=N_,this.blendDst=U_,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vu,this.stencilZFail=Vu,this.stencilZPass=Vu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Je(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ki=new H,hf=new H,gl=new H,vl=new H;class Rp{constructor(e=new H,n=new H(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ki.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,n),Ki.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){hf.copy(e).add(n).multiplyScalar(.5),gl.copy(n).sub(e).normalize(),vl.copy(this.origin).sub(hf);const s=e.distanceTo(n)*.5,a=-this.direction.dot(gl),o=vl.dot(this.direction),c=-vl.dot(gl),l=vl.lengthSq(),f=Math.abs(1-a*a);let d,h,g,x;if(f>0)if(d=a*c-o,h=a*o-c,x=s*f,d>=0)if(h>=-x)if(h<=x){const p=1/f;d*=p,h*=p,g=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*c)+l;else h<=-x?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),g=-d*d+h*(h+2*c)+l):h<=x?(d=0,h=Math.min(Math.max(-s,-c),s),g=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),g=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),g=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(hf).addScaledVector(gl,h),g}intersectSphere(e,n){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);const i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,c;const l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,d=e.x-a.x,h=e.y-a.y,g=e.z-a.z,x=n.x-a.x,p=n.y-a.y,m=n.z-a.z,u=i.x-a.x,v=i.y-a.y,M=i.z-a.z,S=Math.abs(c),A=Math.abs(l),b=Math.abs(f);let _,w,P,R,C,I,U,D,q,J,G,V;if(S>=A&&S>=b?(P=c,I=d,q=x,V=u,c>=0?(_=l,w=f,R=h,C=g,U=p,D=m,J=v,G=M):(_=f,w=l,R=g,C=h,U=m,D=p,J=M,G=v)):A>=b?(P=l,I=h,q=p,V=v,l>=0?(_=f,w=c,R=g,C=d,U=m,D=x,J=M,G=u):(_=c,w=f,R=d,C=g,U=x,D=m,J=u,G=M)):(P=f,I=g,q=m,V=M,f>=0?(_=c,w=l,R=d,C=h,U=x,D=p,J=u,G=v):(_=l,w=c,R=h,C=d,U=p,D=x,J=v,G=u)),P===0)return null;const k=_/P,W=w/P,ie=1/P,he=R-k*I,Ee=C-W*I,ae=U-k*q,ve=D-W*q,de=J-k*V,z=G-W*V,ee=de*ve-z*ae,xe=he*z-Ee*de,Ve=ae*Ee-ve*he;if(r){if(ee<0||xe<0||Ve<0)return null}else if((ee<0||xe<0||Ve<0)&&(ee>0||xe>0||Ve>0))return null;const Pe=ee+xe+Ve;if(Pe===0)return null;const We=ie*(ee*I+xe*q+Ve*V);return(Pe>0?We<0:We>0)?null:this.at(We/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const v0=new Et,Zr=new Rp,_l=new xs,_0=new H,xl=new H,yl=new H,Ml=new H,df=new H,Sl=new H,x0=new H,wl=new H;class Ue extends Bt{constructor(e=new Kt,n=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Sl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=o[c],d=s[c];f!==0&&(df.fromBufferAttribute(d,e),a?Sl.addScaledVector(df,f):Sl.addScaledVector(df.sub(n),f))}n.add(Sl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(s),Zr.copy(e.ray).recast(e.near),!(_l.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(_l,_0)===null||Zr.origin.distanceToSquared(_0)>(e.far-e.near)**2))&&(v0.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(v0),!(i.boundingBox!==null&&Zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Zr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,h=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,p=h.length;x<p;x++){const m=h[x],u=a[m.materialIndex],v=Math.max(m.start,g.start),M=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let S=v,A=M;S<A;S+=3){const b=o.getX(S),_=o.getX(S+1),w=o.getX(S+2);r=El(this,u,e,i,l,f,d,b,_,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const x=Math.max(0,g.start),p=Math.min(o.count,g.start+g.count);for(let m=x,u=p;m<u;m+=3){const v=o.getX(m),M=o.getX(m+1),S=o.getX(m+2);r=El(this,a,e,i,l,f,d,v,M,S),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,p=h.length;x<p;x++){const m=h[x],u=a[m.materialIndex],v=Math.max(m.start,g.start),M=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let S=v,A=M;S<A;S+=3){const b=S,_=S+1,w=S+2;r=El(this,u,e,i,l,f,d,b,_,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const x=Math.max(0,g.start),p=Math.min(c.count,g.start+g.count);for(let m=x,u=p;m<u;m+=3){const v=m,M=m+1,S=m+2;r=El(this,a,e,i,l,f,d,v,M,S),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function jS(t,e,n,i,r,s,a,o){let c;if(e.side===dn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===ds,o),c===null)return null;wl.copy(o),wl.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(wl);return l<n.near||l>n.far?null:{distance:l,point:wl.clone(),object:t}}function El(t,e,n,i,r,s,a,o,c,l){t.getVertexPosition(o,xl),t.getVertexPosition(c,yl),t.getVertexPosition(l,Ml);const f=jS(t,e,n,i,xl,yl,Ml,x0);if(f){const d=new H;Ei.getBarycoord(x0,xl,yl,Ml,d),r&&(f.uv=Ei.getInterpolatedAttribute(r,o,c,l,d,new $e)),s&&(f.uv1=Ei.getInterpolatedAttribute(s,o,c,l,d,new $e)),a&&(f.normal=Ei.getInterpolatedAttribute(a,o,c,l,d,new H),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new H,materialIndex:0};Ei.getNormal(xl,yl,Ml,h.normal),f.face=h,f.barycoord=d}return f}class J_ extends En{constructor(e=null,n=1,i=1,r,s,a,o,c,l=fn,f=fn,d,h){super(null,a,o,c,l,f,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class y0 extends Xn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ls=new Et,M0=new Et,Tl=[],S0=new Hr,e1=new Et,Ua=new Ue,Fa=new xs;class lc extends Ue{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new y0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,e1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Hr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ls),S0.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(S0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ls),Fa.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Fa)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(i),e.ray.intersectsSphere(Fa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ls),M0.multiplyMatrices(i,Ls),Ua.matrixWorld=M0,Ua.raycast(e,Tl);for(let a=0,o=Tl.length;a<o;a++){const c=Tl[a];c.instanceId=s,c.object=this,n.push(c)}Tl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new y0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new J_(new Float32Array(r*this.count),r,this.count,yp,Ti));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qr=new xs,t1=new $e(.5,.5),Al=new H;class Co{constructor(e=new xr,n=new xr,i=new xr,r=new xr,s=new xr,a=new xr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ai,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],f=s[4],d=s[5],h=s[6],g=s[7],x=s[8],p=s[9],m=s[10],u=s[11],v=s[12],M=s[13],S=s[14],A=s[15];if(r[0].setComponents(l-a,g-f,u-x,A-v).normalize(),r[1].setComponents(l+a,g+f,u+x,A+v).normalize(),r[2].setComponents(l+o,g+d,u+p,A+M).normalize(),r[3].setComponents(l-o,g-d,u-p,A-M).normalize(),i)r[4].setComponents(c,h,m,S).normalize(),r[5].setComponents(l-c,g-h,u-m,A-S).normalize();else if(r[4].setComponents(l-c,g-h,u-m,A-S).normalize(),n===Ai)r[5].setComponents(l+c,g+h,u+m,A+S).normalize();else if(n===Ro)r[5].setComponents(c,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);const n=t1.distanceTo(e.center);return Qr.radius=.7071067811865476+n,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Al.x=r.normal.x>0?e.max.x:e.min.x,Al.y=r.normal.y>0?e.max.y:e.min.y,Al.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const w0=new Et;class Cp{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];w0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Co),i[r].setFromProjectionMatrix(w0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Co),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Cp().copy(this)}}class Pp extends Gr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Gc=new H,Vc=new H,E0=new Et,Oa=new Rp,bl=new xs,pf=new H,T0=new H;class Lp extends Bt{constructor(e=new Kt,n=new Pp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Gc.fromBufferAttribute(n,r-1),Vc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Gc.distanceTo(Vc);e.setAttribute("lineDistance",new St(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(r),bl.radius+=s,e.ray.intersectsSphere(bl)===!1)return;E0.copy(r).invert(),Oa.copy(e.ray).applyMatrix4(E0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,f=i.index,h=i.attributes.position;if(f!==null){const g=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let p=g,m=x-1;p<m;p+=l){const u=f.getX(p),v=f.getX(p+1),M=Rl(this,e,Oa,c,u,v,p);M&&n.push(M)}if(this.isLineLoop){const p=f.getX(x-1),m=f.getX(g),u=Rl(this,e,Oa,c,p,m,x-1);u&&n.push(u)}}else{const g=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let p=g,m=x-1;p<m;p+=l){const u=Rl(this,e,Oa,c,p,p+1,p);u&&n.push(u)}if(this.isLineLoop){const p=Rl(this,e,Oa,c,x-1,g,x-1);p&&n.push(p)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Rl(t,e,n,i,r,s,a){const o=t.geometry.attributes.position;if(Gc.fromBufferAttribute(o,r),Vc.fromBufferAttribute(o,s),n.distanceSqToSegment(Gc,Vc,pf,T0)>i)return;pf.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(pf);if(!(l<e.near||l>e.far))return{distance:l,point:T0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const A0=new H,b0=new H;class n1 extends Lp{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)A0.fromBufferAttribute(n,r),b0.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+A0.distanceTo(b0);e.setAttribute("lineDistance",new St(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class i1 extends Gr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const R0=new Et,ld=new Rp,Cl=new xs,Pl=new H;class r1 extends Bt{constructor(e=new Kt,n=new i1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=s,e.ray.intersectsSphere(Cl)===!1)return;R0.copy(r).invert(),ld.copy(e.ray).applyMatrix4(R0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const h=Math.max(0,a.start),g=Math.min(l.count,a.start+a.count);for(let x=h,p=g;x<p;x++){const m=l.getX(x);Pl.fromBufferAttribute(d,m),C0(Pl,m,c,r,e,n,this)}}else{const h=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=h,p=g;x<p;x++)Pl.fromBufferAttribute(d,x),C0(Pl,x,c,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function C0(t,e,n,i,r,s,a){const o=ld.distanceSqToPoint(t);if(o<n){const c=new H;ld.closestPointToPoint(t,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class j_ extends En{constructor(e=[],n=fa,i,r,s,a,o,c,l,f){super(e,n,i,r,s,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class s1 extends En{constructor(e,n,i,r,s,a,o,c,l){super(e,n,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class da extends En{constructor(e,n,i=Bi,r,s,a,o=fn,c=fn,l,f=Or,d=1){if(f!==Or&&f!==Ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:d};super(h,r,s,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class ex extends da{constructor(e,n=Bi,i=fa,r,s,a=fn,o=fn,c,l=Or){const f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,n,i,r,s,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class tx extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qt extends Kt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],f=[],d=[];let h=0,g=0;x("z","y","x",-1,-1,i,n,e,a,s,0),x("z","y","x",1,-1,i,n,-e,a,s,1),x("x","z","y",1,1,e,i,n,r,a,2),x("x","z","y",1,-1,e,i,-n,r,a,3),x("x","y","z",1,-1,e,n,i,r,s,4),x("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2));function x(p,m,u,v,M,S,A,b,_,w,P){const R=S/_,C=A/w,I=S/2,U=A/2,D=b/2,q=_+1,J=w+1;let G=0,V=0;const k=new H;for(let W=0;W<J;W++){const ie=W*C-U;for(let he=0;he<q;he++){const Ee=he*R-I;k[p]=Ee*v,k[m]=ie*M,k[u]=D,l.push(k.x,k.y,k.z),k[p]=0,k[m]=0,k[u]=b>0?1:-1,f.push(k.x,k.y,k.z),d.push(he/_),d.push(1-W/w),G+=1}}for(let W=0;W<w;W++)for(let ie=0;ie<_;ie++){const he=h+ie+q*W,Ee=h+ie+q*(W+1),ae=h+(ie+1)+q*(W+1),ve=h+(ie+1)+q*W;c.push(he,Ee,ve),c.push(Ee,ae,ve),V+=6}o.addGroup(g,V,P),g+=V,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Po extends Kt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],c=[],l=[],f=n/2,d=Math.PI/2*e,h=n,g=2*d+h,x=i*2+s,p=r+1,m=new H,u=new H;for(let v=0;v<=x;v++){let M=0,S=0,A=0,b=0;if(v<=i){const P=v/i,R=P*Math.PI/2;S=-f-e*Math.cos(R),A=e*Math.sin(R),b=-e*Math.cos(R),M=P*d}else if(v<=i+s){const P=(v-i)/s;S=-f+P*n,A=e,b=0,M=d+P*h}else{const P=(v-i-s)/i,R=P*Math.PI/2;S=f+e*Math.sin(R),A=e*Math.cos(R),b=e*Math.sin(R),M=d+h+P*d}const _=Math.max(0,Math.min(1,M/g));let w=0;v===0?w=.5/r:v===x&&(w=-.5/r);for(let P=0;P<=r;P++){const R=P/r,C=R*Math.PI*2,I=Math.sin(C),U=Math.cos(C);u.x=-A*U,u.y=S,u.z=A*I,o.push(u.x,u.y,u.z),m.set(-A*U,b,A*I),m.normalize(),c.push(m.x,m.y,m.z),l.push(R+w,_)}if(v>0){const P=(v-1)*p;for(let R=0;R<r;R++){const C=P+R,I=P+R+1,U=v*p+R,D=v*p+R+1;a.push(C,I,U),a.push(I,D,U)}}}this.setIndex(a),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Lo extends Kt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],c=[],l=new H,f=new $e;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=n;d++,h+=3){const g=i+d/n*r;l.x=e*Math.cos(g),l.y=e*Math.sin(g),a.push(l.x,l.y,l.z),o.push(0,0,1),f.x=(a[h]/e+1)/2,f.y=(a[h+1]/e+1)/2,c.push(f.x,f.y)}for(let d=1;d<=n;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class sn extends Kt{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],d=[],h=[],g=[];let x=0;const p=[],m=i/2;let u=0;v(),a===!1&&(e>0&&M(!0),n>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(g,2));function v(){const S=new H,A=new H;let b=0;const _=(n-e)/i;for(let w=0;w<=s;w++){const P=[],R=w/s,C=R*(n-e)+e;for(let I=0;I<=r;I++){const U=I/r,D=U*c+o,q=Math.sin(D),J=Math.cos(D);A.x=C*q,A.y=-R*i+m,A.z=C*J,d.push(A.x,A.y,A.z),S.set(q,_,J).normalize(),h.push(S.x,S.y,S.z),g.push(U,1-R),P.push(x++)}p.push(P)}for(let w=0;w<r;w++)for(let P=0;P<s;P++){const R=p[P][w],C=p[P+1][w],I=p[P+1][w+1],U=p[P][w+1];(e>0||P!==0)&&(f.push(R,C,U),b+=3),(n>0||P!==s-1)&&(f.push(C,I,U),b+=3)}l.addGroup(u,b,0),u+=b}function M(S){const A=x,b=new $e,_=new H;let w=0;const P=S===!0?e:n,R=S===!0?1:-1;for(let I=1;I<=r;I++)d.push(0,m*R,0),h.push(0,R,0),g.push(.5,.5),x++;const C=x;for(let I=0;I<=r;I++){const D=I/r*c+o,q=Math.cos(D),J=Math.sin(D);_.x=P*J,_.y=m*R,_.z=P*q,d.push(_.x,_.y,_.z),h.push(0,R,0),b.x=q*.5+.5,b.y=J*.5*R+.5,g.push(b.x,b.y),x++}for(let I=0;I<r;I++){const U=A+I,D=C+I;S===!0?f.push(D,D+1,U):f.push(D+1,D,U),w+=3}l.addGroup(u,w,S===!0?1:2),u+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dp extends sn{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Dp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class os extends Kt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),c=Math.floor(r),l=o+1,f=c+1,d=e/o,h=n/c,g=[],x=[],p=[],m=[];for(let u=0;u<f;u++){const v=u*h-a;for(let M=0;M<l;M++){const S=M*d-s;x.push(S,-v,0),p.push(0,0,1),m.push(M/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<o;v++){const M=v+l*u,S=v+l*(u+1),A=v+1+l*(u+1),b=v+1+l*u;g.push(M,S,b),g.push(S,A,b)}this.setIndex(g),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(p,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.width,e.height,e.widthSegments,e.heightSegments)}}class Do extends Kt{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],c=[],l=[],f=[];let d=e;const h=(n-e)/r,g=new H,x=new $e;for(let p=0;p<=r;p++){for(let m=0;m<=i;m++){const u=s+m/i*a;g.x=d*Math.cos(u),g.y=d*Math.sin(u),c.push(g.x,g.y,g.z),l.push(0,0,1),x.x=(g.x/n+1)/2,x.y=(g.y/n+1)/2,f.push(x.x,x.y)}d+=h}for(let p=0;p<r;p++){const m=p*(i+1);for(let u=0;u<i;u++){const v=u+m,M=v,S=v+i+1,A=v+i+2,b=v+1;o.push(M,S,b),o.push(S,A,b)}}this.setIndex(o),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class ci extends Kt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const f=[],d=new H,h=new H,g=[],x=[],p=[],m=[];for(let u=0;u<=i;u++){const v=[],M=u/i,S=a+M*o,A=e*Math.cos(S),b=Math.sqrt(e*e-A*A);let _=0;u===0&&a===0?_=.5/n:u===i&&c===Math.PI&&(_=-.5/n);for(let w=0;w<=n;w++){const P=w/n,R=r+P*s;d.x=-b*Math.cos(R),d.y=A,d.z=b*Math.sin(R),x.push(d.x,d.y,d.z),h.copy(d).normalize(),p.push(h.x,h.y,h.z),m.push(P+_,1-M),v.push(l++)}f.push(v)}for(let u=0;u<i;u++)for(let v=0;v<n;v++){const M=f[u][v+1],S=f[u][v],A=f[u+1][v],b=f[u+1][v+1];(u!==0||a>0)&&g.push(M,S,b),(u!==i-1||c<Math.PI)&&g.push(S,A,b)}this.setIndex(g),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(p,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ip extends Kt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const c=[],l=[],f=[],d=[],h=new H,g=new H,x=new H;for(let p=0;p<=i;p++){const m=a+p/i*o;for(let u=0;u<=r;u++){const v=u/r*s;g.x=(e+n*Math.cos(m))*Math.cos(v),g.y=(e+n*Math.cos(m))*Math.sin(v),g.z=n*Math.sin(m),l.push(g.x,g.y,g.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),x.subVectors(g,h).normalize(),f.push(x.x,x.y,x.z),d.push(u/r),d.push(p/i)}}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){const u=(r+1)*p+m-1,v=(r+1)*(p-1)+m-1,M=(r+1)*(p-1)+m,S=(r+1)*p+m;c.push(u,v,S),c.push(v,M,S)}this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ip(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function pa(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(P0(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(P0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Cn(t){const e={};for(let n=0;n<t.length;n++){const i=pa(t[n]);for(const r in i)e[r]=i[r]}return e}function P0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function a1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function nx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Io={clone:pa,merge:Cn};var o1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o1,this.fragmentShader=l1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pa(e.uniforms),this.uniformsGroups=a1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ix extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Tt extends Gr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class c1 extends Gr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=up,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class u1 extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class f1 extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class cu extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class rx extends cu{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const mf=new Et,L0=new H,D0=new H;class Np{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;L0.setFromMatrixPosition(e.matrixWorld),n.position.copy(L0),D0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(D0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){mf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(mf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Ro||e.reversedDepth?n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),n.multiply(mf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ll=new H,Dl=new _s,Li=new H;class sx extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ll,Dl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Ll,Dl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const mr=new H,I0=new $e,N0=new $e;class kn extends sx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Hc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Xu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hc*2*Math.atan(Math.tan(Xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mr.x,mr.y).multiplyScalar(-e/mr.z),mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mr.x,mr.y).multiplyScalar(-e/mr.z)}getViewSize(e,n){return this.getViewBounds(e,I0,N0),n.subVectors(N0,I0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Xu*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,n-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class h1 extends Np{constructor(){super(new kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,i=Hc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||n.far;(i!==n.fov||r!==n.aspect||s!==n.far)&&(n.fov=i,n.aspect=r,n.far=s,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class d1 extends cu{constructor(e,n,i=0,r=Math.PI/3,s=0,a=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new h1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class p1 extends Np{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}}class xa extends cu{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new p1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Up extends sx{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class m1 extends Np{constructor(){super(new Up(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cd extends cu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new m1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ds=-90,Is=1;class ud extends Bt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new kn(Ds,Is,e,n);r.layers=this.layers,this.add(r);const s=new kn(Ds,Is,e,n);s.layers=this.layers,this.add(s);const a=new kn(Ds,Is,e,n);a.layers=this.layers,this.add(a);const o=new kn(Ds,Is,e,n);o.layers=this.layers,this.add(o);const c=new kn(Ds,Is,e,n);c.layers=this.layers,this.add(c);const l=new kn(Ds,Is,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,c]=n;for(const l of n)this.remove(l);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,f]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const p=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),i.texture.mipmapsAutoUpdate=p,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(d,h,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class g1 extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class v1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function _1(){this._document.hidden===!1&&this.reset()}function U0(t,e,n,i){const r=x1(i);switch(n){case H_:return t*e;case yp:return t*e/r.components*r.byteLength;case Mp:return t*e/r.components*r.byteLength;case ps:return t*e*2/r.components*r.byteLength;case Sp:return t*e*2/r.components*r.byteLength;case G_:return t*e*3/r.components*r.byteLength;case Fi:return t*e*4/r.components*r.byteLength;case wp:return t*e*4/r.components*r.byteLength;case ic:case rc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case sc:case ac:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ih:case Uh:return Math.max(t,16)*Math.max(e,8)/4;case Dh:case Nh:return Math.max(t,8)*Math.max(e,8)/2;case Fh:case Oh:case kh:case Bh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case zh:case Uc:case Hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case qh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case $h:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case jh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ed:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case td:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case nd:case id:case rd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case sd:case ad:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Fc:case od:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function x1(t){switch(t){case Qn:case O_:return{byteLength:1,components:1};case bo:case z_:case In:return{byteLength:2,components:1};case _p:case xp:return{byteLength:2,components:4};case Bi:case vp:case Ti:return{byteLength:4,components:1};case k_:case B_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lp}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ax(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function y1(t){const e=new WeakMap;function n(o,c){const l=o.array,f=o.usage,d=l.byteLength,h=t.createBuffer();t.bindBuffer(c,h),t.bufferData(c,l,f),o.onUploadCallback();let g;if(l instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=t.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?g=t.HALF_FLOAT:g=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=t.SHORT;else if(l instanceof Uint32Array)g=t.UNSIGNED_INT;else if(l instanceof Int32Array)g=t.INT;else if(l instanceof Int8Array)g=t.BYTE;else if(l instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const f=c.array,d=c.updateRanges;if(t.bindBuffer(l,o),d.length===0)t.bufferSubData(l,0,f);else{d.sort((g,x)=>g.start-x.start);let h=0;for(let g=1;g<d.length;g++){const x=d[h],p=d[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++h,d[h]=p)}d.length=h+1;for(let g=0,x=d.length;g<x;g++){const p=d[g];t.bufferSubData(l,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(t.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var M1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S1=`#ifdef USE_ALPHAHASH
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
#endif`,w1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b1=`#ifdef USE_AOMAP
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
#endif`,R1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,P1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N1=`#ifdef USE_IRIDESCENCE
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
#endif`,U1=`#ifdef USE_BUMPMAP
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
#endif`,F1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,B1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,W1=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,X1=`vec3 transformedNormal = objectNormal;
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
#endif`,q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,j1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ew=`#ifdef USE_ENVMAP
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
#endif`,tw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,iw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ow=`#ifdef USE_GRADIENTMAP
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
}`,lw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fw=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,hw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,_w=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xw=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yw=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ww=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ew=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Aw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pw=`#if defined( USE_POINTS_UV )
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
#endif`,Lw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nw=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fw=`#ifdef USE_MORPHTARGETS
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
#endif`,Ow=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vw=`#ifdef USE_NORMALMAP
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
#endif`,Ww=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$w=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Zw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,iE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,rE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,sE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,aE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oE=`#ifdef USE_SKINNING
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
#endif`,lE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cE=`#ifdef USE_SKINNING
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
#endif`,uE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pE=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mE=`#ifdef USE_TRANSMISSION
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
#endif`,gE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,vE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,_E=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,xE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ME=`uniform sampler2D t2D;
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
}`,SE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AE=`#include <common>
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
}`,bE=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,RE=`#define DISTANCE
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
}`,CE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,PE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DE=`uniform float scale;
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
}`,IE=`uniform vec3 diffuse;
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
}`,NE=`#include <common>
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
}`,UE=`uniform vec3 diffuse;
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
}`,FE=`#define LAMBERT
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
}`,OE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,zE=`#define MATCAP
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
}`,kE=`#define MATCAP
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
}`,BE=`#define NORMAL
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
}`,HE=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,GE=`#define PHONG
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
}`,VE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,WE=`#define STANDARD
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
}`,XE=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,qE=`#define TOON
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
}`,YE=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,$E=`uniform float size;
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
}`,KE=`uniform vec3 diffuse;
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
}`,ZE=`#include <common>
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
}`,QE=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,JE=`uniform float rotation;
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
}`,jE=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:M1,alphahash_pars_fragment:S1,alphamap_fragment:w1,alphamap_pars_fragment:E1,alphatest_fragment:T1,alphatest_pars_fragment:A1,aomap_fragment:b1,aomap_pars_fragment:R1,batching_pars_vertex:C1,batching_vertex:P1,begin_vertex:L1,beginnormal_vertex:D1,bsdfs:I1,iridescence_fragment:N1,bumpmap_pars_fragment:U1,clipping_planes_fragment:F1,clipping_planes_pars_fragment:O1,clipping_planes_pars_vertex:z1,clipping_planes_vertex:k1,color_fragment:B1,color_pars_fragment:H1,color_pars_vertex:G1,color_vertex:V1,common:W1,defaultnormal_vertex:X1,displacementmap_pars_vertex:q1,displacementmap_vertex:Y1,emissivemap_fragment:$1,emissivemap_pars_fragment:K1,colorspace_fragment:Z1,colorspace_pars_fragment:Q1,envmap_fragment:J1,envmap_common_pars_fragment:j1,envmap_pars_fragment:ew,envmap_pars_vertex:tw,envmap_physical_pars_fragment:hw,envmap_vertex:nw,fog_vertex:iw,fog_pars_vertex:rw,fog_fragment:sw,fog_pars_fragment:aw,gradientmap_pars_fragment:ow,lightmap_pars_fragment:lw,lights_lambert_fragment:cw,lights_lambert_pars_fragment:uw,lights_pars_begin:fw,lights_toon_fragment:dw,lights_toon_pars_fragment:pw,lights_phong_fragment:mw,lights_phong_pars_fragment:gw,lights_physical_fragment:vw,lights_physical_pars_fragment:_w,lights_fragment_begin:xw,lights_fragment_maps:yw,lights_fragment_end:Mw,lightprobes_pars_fragment:Sw,logdepthbuf_fragment:ww,logdepthbuf_pars_fragment:Ew,logdepthbuf_pars_vertex:Tw,logdepthbuf_vertex:Aw,map_fragment:bw,map_pars_fragment:Rw,map_particle_fragment:Cw,map_particle_pars_fragment:Pw,metalnessmap_fragment:Lw,metalnessmap_pars_fragment:Dw,morphinstance_vertex:Iw,morphcolor_vertex:Nw,morphnormal_vertex:Uw,morphtarget_pars_vertex:Fw,morphtarget_vertex:Ow,normal_fragment_begin:zw,normal_fragment_maps:kw,normal_pars_fragment:Bw,normal_pars_vertex:Hw,normal_vertex:Gw,normalmap_pars_fragment:Vw,clearcoat_normal_fragment_begin:Ww,clearcoat_normal_fragment_maps:Xw,clearcoat_pars_fragment:qw,iridescence_pars_fragment:Yw,opaque_fragment:$w,packing:Kw,premultiplied_alpha_fragment:Zw,project_vertex:Qw,dithering_fragment:Jw,dithering_pars_fragment:jw,roughnessmap_fragment:eE,roughnessmap_pars_fragment:tE,shadowmap_pars_fragment:nE,shadowmap_pars_vertex:iE,shadowmap_vertex:rE,shadowmask_pars_fragment:sE,skinbase_vertex:aE,skinning_pars_vertex:oE,skinning_vertex:lE,skinnormal_vertex:cE,specularmap_fragment:uE,specularmap_pars_fragment:fE,tonemapping_fragment:hE,tonemapping_pars_fragment:dE,transmission_fragment:pE,transmission_pars_fragment:mE,uv_pars_fragment:gE,uv_pars_vertex:vE,uv_vertex:_E,worldpos_vertex:xE,background_vert:yE,background_frag:ME,backgroundCube_vert:SE,backgroundCube_frag:wE,cube_vert:EE,cube_frag:TE,depth_vert:AE,depth_frag:bE,distance_vert:RE,distance_frag:CE,equirect_vert:PE,equirect_frag:LE,linedashed_vert:DE,linedashed_frag:IE,meshbasic_vert:NE,meshbasic_frag:UE,meshlambert_vert:FE,meshlambert_frag:OE,meshmatcap_vert:zE,meshmatcap_frag:kE,meshnormal_vert:BE,meshnormal_frag:HE,meshphong_vert:GE,meshphong_frag:VE,meshphysical_vert:WE,meshphysical_frag:XE,meshtoon_vert:qE,meshtoon_frag:YE,points_vert:$E,points_frag:KE,shadow_vert:ZE,shadow_frag:QE,sprite_vert:JE,sprite_frag:jE},De={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ni={basic:{uniforms:Cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Cn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Cn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Cn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Qe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Cn([De.points,De.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Cn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Cn([De.common,De.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Cn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Cn([De.sprite,De.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Cn([De.common,De.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Cn([De.lights,De.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ni.physical={uniforms:Cn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Il={r:0,b:0,g:0},eT=new Et,ox=new nt;ox.set(-1,0,0,0,1,0,0,0,1);function tT(t,e,n,i,r,s){const a=new Qe(0);let o=r===!0?0:1,c,l,f=null,d=0,h=null;function g(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const S=v.backgroundBlurriness>0;M=e.get(M,S)}return M}function x(v){let M=!1;const S=g(v);S===null?m(a,o):S&&S.isColor&&(m(S,1),M=!0);const A=t.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function p(v,M){const S=g(M);S&&S.isCubeTexture?(l===void 0&&(l=new Ue(new qt(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:pa(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eT.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ox),l.material.toneMapped=ht.getTransfer(S.colorSpace)!==wt,(f!==S||d!==S.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,f=S,d=S.version,h=t.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ue(new os(2,2),new Ln({name:"BackgroundMaterial",uniforms:pa(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ht.getTransfer(S.colorSpace)!==wt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,h=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,M){v.getRGB(Il,nx(t)),n.buffers.color.setClear(Il.r,Il.g,Il.b,M,s)}function u(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:x,addToRenderList:p,dispose:u}}function nT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(C,I,U,D,q){let J=!1;const G=d(C,D,U,I);s!==G&&(s=G,l(s.object)),J=g(C,D,U,q),J&&x(C,D,U,q),q!==null&&e.update(q,t.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(C,I,U,D),q!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return t.createVertexArray()}function l(C){return t.bindVertexArray(C)}function f(C){return t.deleteVertexArray(C)}function d(C,I,U,D){const q=D.wireframe===!0;let J=i[I.id];J===void 0&&(J={},i[I.id]=J);const G=C.isInstancedMesh===!0?C.id:0;let V=J[G];V===void 0&&(V={},J[G]=V);let k=V[U.id];k===void 0&&(k={},V[U.id]=k);let W=k[q];return W===void 0&&(W=h(c()),k[q]=W),W}function h(C){const I=[],U=[],D=[];for(let q=0;q<n;q++)I[q]=0,U[q]=0,D[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:D,object:C,attributes:{},index:null}}function g(C,I,U,D){const q=s.attributes,J=I.attributes;let G=0;const V=U.getAttributes();for(const k in V)if(V[k].location>=0){const ie=q[k];let he=J[k];if(he===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(he=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(he=C.instanceColor)),ie===void 0||ie.attribute!==he||he&&ie.data!==he.data)return!0;G++}return s.attributesNum!==G||s.index!==D}function x(C,I,U,D){const q={},J=I.attributes;let G=0;const V=U.getAttributes();for(const k in V)if(V[k].location>=0){let ie=J[k];ie===void 0&&(k==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),k==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor));const he={};he.attribute=ie,ie&&ie.data&&(he.data=ie.data),q[k]=he,G++}s.attributes=q,s.attributesNum=G,s.index=D}function p(){const C=s.newAttributes;for(let I=0,U=C.length;I<U;I++)C[I]=0}function m(C){u(C,0)}function u(C,I){const U=s.newAttributes,D=s.enabledAttributes,q=s.attributeDivisors;U[C]=1,D[C]===0&&(t.enableVertexAttribArray(C),D[C]=1),q[C]!==I&&(t.vertexAttribDivisor(C,I),q[C]=I)}function v(){const C=s.newAttributes,I=s.enabledAttributes;for(let U=0,D=I.length;U<D;U++)I[U]!==C[U]&&(t.disableVertexAttribArray(U),I[U]=0)}function M(C,I,U,D,q,J,G){G===!0?t.vertexAttribIPointer(C,I,U,q,J):t.vertexAttribPointer(C,I,U,D,q,J)}function S(C,I,U,D){p();const q=D.attributes,J=U.getAttributes(),G=I.defaultAttributeValues;for(const V in J){const k=J[V];if(k.location>=0){let W=q[V];if(W===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(W=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(W=C.instanceColor)),W!==void 0){const ie=W.normalized,he=W.itemSize,Ee=e.get(W);if(Ee===void 0)continue;const ae=Ee.buffer,ve=Ee.type,de=Ee.bytesPerElement,z=ve===t.INT||ve===t.UNSIGNED_INT||W.gpuType===vp;if(W.isInterleavedBufferAttribute){const ee=W.data,xe=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Ve=W.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Pe=0;Pe<k.locationSize;Pe++)u(k.location+Pe,ee.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Pe=0;Pe<k.locationSize;Pe++)m(k.location+Pe);t.bindBuffer(t.ARRAY_BUFFER,ae);for(let Pe=0;Pe<k.locationSize;Pe++)M(k.location+Pe,he/k.locationSize,ve,ie,xe*de,(Ve+he/k.locationSize*Pe)*de,z)}else{if(W.isInstancedBufferAttribute){for(let ee=0;ee<k.locationSize;ee++)u(k.location+ee,W.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ee=0;ee<k.locationSize;ee++)m(k.location+ee);t.bindBuffer(t.ARRAY_BUFFER,ae);for(let ee=0;ee<k.locationSize;ee++)M(k.location+ee,he/k.locationSize,ve,ie,he*de,he/k.locationSize*ee*de,z)}}else if(G!==void 0){const ie=G[V];if(ie!==void 0)switch(ie.length){case 2:t.vertexAttrib2fv(k.location,ie);break;case 3:t.vertexAttrib3fv(k.location,ie);break;case 4:t.vertexAttrib4fv(k.location,ie);break;default:t.vertexAttrib1fv(k.location,ie)}}}}v()}function A(){P();for(const C in i){const I=i[C];for(const U in I){const D=I[U];for(const q in D){const J=D[q];for(const G in J)f(J[G].object),delete J[G];delete D[q]}}delete i[C]}}function b(C){if(i[C.id]===void 0)return;const I=i[C.id];for(const U in I){const D=I[U];for(const q in D){const J=D[q];for(const G in J)f(J[G].object),delete J[G];delete D[q]}}delete i[C.id]}function _(C){for(const I in i){const U=i[I];for(const D in U){const q=U[D];if(q[C.id]===void 0)continue;const J=q[C.id];for(const G in J)f(J[G].object),delete J[G];delete q[C.id]}}}function w(C){for(const I in i){const U=i[I],D=C.isInstancedMesh===!0?C.id:0,q=U[D];if(q!==void 0){for(const J in q){const G=q[J];for(const V in G)f(G[V].object),delete G[V];delete q[J]}delete U[D],Object.keys(U).length===0&&delete i[I]}}}function P(){R(),a=!0,s!==r&&(s=r,l(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:p,enableAttribute:m,disableUnusedAttributes:v}}function iT(t,e,n){let i;function r(c){i=c}function s(c,l){t.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,f){f!==0&&(t.drawArraysInstanced(i,c,l,f),n.update(l,i,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let h=0;for(let g=0;g<f;g++)h+=l[g];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function rT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Fi&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Qn&&_!==Ti&&!w&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const f=c(l);f!==l&&(Je("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),b=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:p,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:A,samples:b}}function sT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new xr,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const g=d.length!==0||h||i!==0||r;return r=h,i=d.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){n=f(d,h,0)},this.setState=function(d,h,g){const x=d.clippingPlanes,p=d.clipIntersection,m=d.clipShadows,u=t.get(d);if(!r||x===null||x.length===0||s&&!m)s?f(null):l();else{const v=s?0:i,M=v*4;let S=u.clippingState||null;c.value=S,S=f(x,h,M,g);for(let A=0;A!==M;++A)S[A]=n[A];u.clippingState=S,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,h,g,x){const p=d!==null?d.length:0;let m=null;if(p!==0){if(m=c.value,x!==!0||m===null){const u=g+p*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,S=g;M!==p;++M,S+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,m}}class Fp extends Nn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new j_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qt(5,5,5),s=new Ln({name:"CubemapFromEquirect",uniforms:pa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:as});s.uniforms.tEquirect.value=n;const a=new Ue(r,s),o=n.minFilter;return n.minFilter===Tr&&(n.minFilter=Hn),new ud(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const F0=256,aT=3,oT=20,lx=256,cx=16,lT=3,cT=new H,uT=new Qe;class No{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ud(1,10,null),this._boxMesh=new Ue(new qt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=cT}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,h=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,p=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,p===null&&(e.background=c.getClearColor(uT));const m=new ud(i,r,f);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=g,c.autoClearStencil=x,e.background=p,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,n)),this._applyPMREM(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(F0,LS(e))}_fromTexture(e,n){e.mapping===fa||e.mapping===To?this._setSize(e.image.length===0?F0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=O0(e,!1,!1),i=Math.log2(e)-aT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=O0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===fa||e.mapping===To?(this._cubemapMaterial===null&&(this._cubemapMaterial=k0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=z0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fT(),this._integrationMaterial=hT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/cx);for(let a=0;a<=i;a++){const o=No.lodToRoughness(a,i);if(a>i-lT)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(n)+.5*Math.log2(6/(lx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=dT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function O0(t,e,n){return new Fp(t,{minFilter:Tr,generateMipmaps:e,type:In,colorSpace:zc,depthBuffer:n})}function Ho(t,e,n){return new Ln({name:t,uniforms:e,vertexShader:at.cube_vert,fragmentShader:n,side:dn,blending:as,depthTest:!1,depthWrite:!1})}function fT(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hT(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dT(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function z0(){return Ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function k0(){return Ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,g=!1){return h==null?null:g?a(h):s(h)}function s(h){if(h&&h.isTexture){const g=h.mapping;if(g===Bu||g===Hu)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const p=new Fp(x.height);return p.fromEquirectangularTexture(t,h),e.set(h,p),h.addEventListener("dispose",l),o(p.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const g=h.mapping,x=g===Bu||g===Hu,p=g===fa||g===To;if(x||p){let m=n.get(h);const u=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u)return i===null&&(i=new No(t)),m=x?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),m.texture;if(m!==void 0)return m.texture;{const v=h.image;return x&&v&&v.height>0||p&&v&&c(v)?(i===null&&(i=new No(t)),m=x?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,n.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,g){return g===Bu?h.mapping=fa:g===Hu&&(h.mapping=To),h}function c(h){let g=0;const x=6;for(let p=0;p<x;p++)h[p]!==void 0&&g++;return g===x}function l(h){const g=h.target;g.removeEventListener("dispose",l);const x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function f(h){const g=h.target;g.removeEventListener("dispose",f);const x=n.get(g);x!==void 0&&(n.delete(g),x.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function mT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&oc("WebGLRenderer: "+i+" extension not supported."),r}}}function gT(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(x=>delete r[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(const m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete r[x.id],a.unregister(x);const p=s.get(x);p&&(e.remove(p),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function l(x,p){return r[p.id]!==void 0||(p.addEventListener("dispose",o),r[p.id]=new WeakRef(p),a.register(p,p.id,p),n.memory.geometries++),p}function f(x){const p=x.attributes;for(const m in p)e.update(p[m],t.ARRAY_BUFFER)}function d(x){const p=x.index,m=x.attributes.position;let u=0;if(m===void 0)return;const v=p!==null?p.array.length:m.array.length/3-1,M=m.count>=65535?Q_:Z_,S=new M(Math.ceil(v/3)*6,1),A=S.array;if(p!==null){const _=p.array;u=p.version;for(let w=0,P=0;w<v;w+=3){const R=_[w+0],C=_[w+1],I=_[w+2];A[P++]=R,A[P++]=C,A[P++]=C,A[P++]=I,A[P++]=I,A[P++]=R}}else{u=m.version;for(let _=0,w=0;_<v;_+=3){const P=_+0,R=_+1,C=_+2;A[w++]=P,A[w++]=R,A[w++]=R,A[w++]=C,A[w++]=C,A[w++]=P}}S.version=u;const b=s.get(x);b&&e.remove(b),s.set(x,S)}function h(x){const p=s.get(x);if(p){const m=x.index;m!==null&&p.version<m.version&&d(x)}else d(x);return s.get(x)}function g(){for(const x in r){const p=r[x].deref();p!==void 0&&c(p)}}return{get:l,update:f,getWireframeAttribute:h,dispose:g}}function vT(t,e,n){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,h){t.drawElements(i,h,s,d*a),n.update(h,i,1)}function l(d,h,g){g!==0&&(t.drawElementsInstanced(i,h,s,d*a,g),n.update(h,i,g))}function f(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=h[m];n.update(p,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function _T(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:Mt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function xT(t,e,n){const i=new WeakMap,r=new Ft;function s(a,o,c){const l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let R=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var g=R;h!==void 0&&h.texture.dispose();const x=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;x===!0&&(S=1),p===!0&&(S=2),m===!0&&(S=3);let A=o.attributes.position.count*S,b=1;A>e.maxTextureSize&&(b=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const _=new Float32Array(A*b*4*d),w=new Y_(_,A,b,d);w.type=Ti,w.needsUpdate=!0;const P=S*4;for(let C=0;C<d;C++){const I=u[C],U=v[C],D=M[C],q=A*b*4*C;for(let J=0;J<I.count;J++){const G=J*P;x===!0&&(r.fromBufferAttribute(I,J),_[q+G+0]=r.x,_[q+G+1]=r.y,_[q+G+2]=r.z,_[q+G+3]=0),p===!0&&(r.fromBufferAttribute(U,J),_[q+G+4]=r.x,_[q+G+5]=r.y,_[q+G+6]=r.z,_[q+G+7]=0),m===!0&&(r.fromBufferAttribute(D,J),_[q+G+8]=r.x,_[q+G+9]=r.y,_[q+G+10]=r.z,_[q+G+11]=D.itemSize===4?r.w:1)}}h={count:d,texture:w,size:new $e(A,b)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];const p=o.morphTargetsRelative?1:1-x;c.getUniforms().setValue(t,"morphTargetBaseInfluence",p),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function yT(t,e,n,i,r){let s=new WeakMap;function a(l){const f=r.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==f&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,f))),l.isSkinnedMesh){const g=l.skeleton;s.get(g)!==f&&(g.update(),s.set(g,f))}return h}function o(){s=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:o}}const MT={[fp]:"LINEAR_TONE_MAPPING",[hp]:"REINHARD_TONE_MAPPING",[dp]:"CINEON_TONE_MAPPING",[lu]:"ACES_FILMIC_TONE_MAPPING",[mp]:"AGX_TONE_MAPPING",[gp]:"NEUTRAL_TONE_MAPPING",[pp]:"CUSTOM_TONE_MAPPING"};function ST(t,e,n,i,r,s){const a=new Nn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const f=new Kt;f.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new St([0,2,0,0,2,0],2));const d=new ix({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Ue(f,d),g=new Up(-1,1,1,-1,0,1);let x=null,p=null,m=!1,u,v=null,M=[],S=!1;this.setSize=function(A,b){a.setSize(A,b),o!==null&&o.setSize(A,b),c!==null&&c.setSize(A,b);for(let _=0;_<M.length;_++){const w=M[_];w.setSize&&w.setSize(A,b)}},this.setEffects=function(A){M=A,S=M.length>0&&M[0].isRenderPass===!0;const b=a.width,_=a.height;M.length>0&&o===null&&(o=new Nn(b,_,{type:In,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(b,_,{type:In,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&M.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new da(b,_),s===!0&&(l.format=Ar,l.type=ha)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<M.length;P++){const R=M[P];R.setSize&&R.setSize(b,_),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(A,b){if(m||A.toneMapping===nr&&M.length===0)return!1;if(v=b,b!==null){const _=b.width,w=b.height;(a.width!==_||a.height!==w)&&this.setSize(_,w)}return S===!1&&A.setRenderTarget(a),u=A.toneMapping,A.toneMapping=nr,!0},this.hasRenderPass=function(){return S},this.end=function(A,b){A.toneMapping=u,m=!0;let _=a,w=o;for(let P=0;P<M.length;P++){const R=M[P];R.enabled!==!1&&(R.render(A,w,_,b),R.needsSwap!==!1&&(_=w,w=w===o?c:o))}if(x!==A.outputColorSpace||p!==A.toneMapping){x=A.outputColorSpace,p=A.toneMapping,d.defines={},ht.getTransfer(x)===wt&&(d.defines.SRGB_TRANSFER="");const P=MT[p];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(v),A.render(h,g),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}const ux=new En,fx=new da(1,1),hx=new ex(1),dx=new Y_,px=new kS,mx=new j_,B0=[],H0=[],G0=new Float32Array(16),V0=new Float32Array(9),W0=new Float32Array(4);function ya(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=B0[r];if(s===void 0&&(s=new Float32Array(r),B0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function uu(t,e){let n=H0[e];n===void 0&&(n=new Int32Array(e),H0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function wT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function ET(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2fv(this.addr,e),jt(n,e)}}function TT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Jt(n,e))return;t.uniform3fv(this.addr,e),jt(n,e)}}function AT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4fv(this.addr,e),jt(n,e)}}function bT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),jt(n,e)}else{if(Jt(n,i))return;W0.set(i),t.uniformMatrix2fv(this.addr,!1,W0),jt(n,i)}}function RT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),jt(n,e)}else{if(Jt(n,i))return;V0.set(i),t.uniformMatrix3fv(this.addr,!1,V0),jt(n,i)}}function CT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),jt(n,e)}else{if(Jt(n,i))return;G0.set(i),t.uniformMatrix4fv(this.addr,!1,G0),jt(n,i)}}function PT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function LT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2iv(this.addr,e),jt(n,e)}}function DT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3iv(this.addr,e),jt(n,e)}}function IT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4iv(this.addr,e),jt(n,e)}}function NT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function UT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2uiv(this.addr,e),jt(n,e)}}function FT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3uiv(this.addr,e),jt(n,e)}}function OT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4uiv(this.addr,e),jt(n,e)}}function fu(t){return t.version===0&&(t.compareFunction=X_,t.needsUpdate=!0),t}function zT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=fu(fx):s=ux,n.setTexture2D(e||s,r)}function kT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||px,r)}function BT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=fu(hx):s=mx,n.setTextureCube(e||s,r)}function HT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||dx,r)}function GT(t){switch(t){case 5126:return wT;case 35664:return ET;case 35665:return TT;case 35666:return AT;case 35674:return bT;case 35675:return RT;case 35676:return CT;case 5124:case 35670:return PT;case 35667:case 35671:return LT;case 35668:case 35672:return DT;case 35669:case 35673:return IT;case 5125:return NT;case 36294:return UT;case 36295:return FT;case 36296:return OT;case 35678:case 36198:case 36298:case 36306:case 35682:return zT;case 35679:case 36299:case 36307:return kT;case 35680:case 36300:case 36308:case 36293:return BT;case 36289:case 36303:case 36311:case 36292:return HT}}function VT(t,e){t.uniform1fv(this.addr,e)}function WT(t,e){const n=ya(e,this.size,2);t.uniform2fv(this.addr,n)}function XT(t,e){const n=ya(e,this.size,3);t.uniform3fv(this.addr,n)}function qT(t,e){const n=ya(e,this.size,4);t.uniform4fv(this.addr,n)}function YT(t,e){const n=ya(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function $T(t,e){const n=ya(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function KT(t,e){const n=ya(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ZT(t,e){t.uniform1iv(this.addr,e)}function QT(t,e){t.uniform2iv(this.addr,e)}function JT(t,e){t.uniform3iv(this.addr,e)}function jT(t,e){t.uniform4iv(this.addr,e)}function eA(t,e){t.uniform1uiv(this.addr,e)}function tA(t,e){t.uniform2uiv(this.addr,e)}function nA(t,e){t.uniform3uiv(this.addr,e)}function iA(t,e){t.uniform4uiv(this.addr,e)}function rA(t,e,n){const i=this.cache,r=e.length,s=uu(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=fu(fx):a=ux;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function sA(t,e,n){const i=this.cache,r=e.length,s=uu(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||px,s[a])}function aA(t,e,n){const i=this.cache,r=e.length,s=uu(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=fu(hx):a=mx;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function oA(t,e,n){const i=this.cache,r=e.length,s=uu(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||dx,s[a])}function lA(t){switch(t){case 5126:return VT;case 35664:return WT;case 35665:return XT;case 35666:return qT;case 35674:return YT;case 35675:return $T;case 35676:return KT;case 5124:case 35670:return ZT;case 35667:case 35671:return QT;case 35668:case 35672:return JT;case 35669:case 35673:return jT;case 5125:return eA;case 36294:return tA;case 36295:return nA;case 36296:return iA;case 35678:case 36198:case 36298:case 36306:case 35682:return rA;case 35679:case 36299:case 36307:return sA;case 35680:case 36300:case 36308:case 36293:return aA;case 36289:case 36303:case 36311:case 36292:return oA}}class cA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=GT(n.type)}}class uA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=lA(n.type)}}class fA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const gf=/(\w+)(\])?(\[|\.)?/g;function X0(t,e){t.seq.push(e),t.map[e.id]=e}function hA(t,e,n){const i=t.name,r=i.length;for(gf.lastIndex=0;;){const s=gf.exec(i),a=gf.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){X0(n,l===void 0?new cA(o,t,e):new uA(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new fA(o),X0(n,d)),n=d}}}class cc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),c=e.getUniformLocation(n,o.name);hA(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function q0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const dA=37297;let pA=0;function mA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Y0=new nt;function gA(t){ht._getMatrix(Y0,ht.workingColorSpace,t);const e=`mat3( ${Y0.elements.map(n=>n.toFixed(4))} )`;switch(ht.getTransfer(t)){case kc:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function $0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+mA(t.getShaderSource(e),o)}else return s}function vA(t,e){const n=gA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const _A={[fp]:"Linear",[hp]:"Reinhard",[dp]:"Cineon",[lu]:"ACESFilmic",[mp]:"AgX",[gp]:"Neutral",[pp]:"Custom"};function xA(t,e){const n=_A[e];return n===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Nl=new H;function yA(){ht.getLuminanceCoefficients(Nl);const t=Nl.x.toFixed(4),e=Nl.y.toFixed(4),n=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function SA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function wA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ya(t){return t!==""}function K0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Z0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const EA=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(t){return t.replace(EA,TA)}function TA(t,e){const n=at[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fd(n)}const AA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q0(t){return t.replace(AA,bA)}function bA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function J0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const RA={[nc]:"SHADOWMAP_TYPE_PCF",[qa]:"SHADOWMAP_TYPE_VSM"};function CA(t){return RA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const PA={[To]:"ENVMAP_MODE_REFRACTION"};function LA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":PA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const DA={[up]:"ENVMAP_BLENDING_MULTIPLY",[pS]:"ENVMAP_BLENDING_MIX",[mS]:"ENVMAP_BLENDING_ADD"};function IA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":DA[t.combine]||"ENVMAP_BLENDING_NONE"}function NA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const c=CA(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=LA(n),d=IA(n),h=MA(n),g=SA(s),x=r.createProgram();let p,m,u=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ya).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ya).join(`
`),m.length>0&&(m+=`
`)):(p=[J0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),m=[J0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==nr?"#define TONE_MAPPING":"",n.toneMapping!==nr?at.tonemapping_pars_fragment:"",n.toneMapping!==nr?xA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,vA("linearToOutputTexel",n.outputColorSpace),yA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ya).join(`
`)),a=fd(a),a=K0(a,n),a=Z0(a,n),o=fd(o),o=K0(o,n),o=Z0(o,n),a=Q0(a),o=Q0(o),n.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",n.glslVersion===i0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===i0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=u+p+a,M=u+m+o,S=q0(r,r.VERTEX_SHADER,v),A=q0(r,r.FRAGMENT_SHADER,M);r.attachShader(x,S),r.attachShader(x,A),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function b(R){if(t.debug.checkShaderErrors){const C=r.getProgramInfoLog(x)||"",I=r.getShaderInfoLog(S)||"",U=r.getShaderInfoLog(A)||"",D=C.trim(),q=I.trim(),J=U.trim();let G=!0,V=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,S,A);else{const k=$0(r,S,"vertex"),W=$0(r,A,"fragment");Mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+k+`
`+W)}else D!==""?Je("WebGLProgram: Program Info Log:",D):(q===""||J==="")&&(V=!1);V&&(R.diagnostics={runnable:G,programLog:D,vertexShader:{log:q,prefix:p},fragmentShader:{log:J,prefix:m}})}r.deleteShader(S),r.deleteShader(A),_=new cc(r,x),w=wA(r,x)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(x,dA)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=pA++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=A,this}let UA=0;class FA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new OA(e),n.set(e,i)),i}}class OA{constructor(e){this.id=UA++,this.code=e,this.usedTimes=0}}function zA(t){return t===ps||t===Uc||t===Fc}function kA(t,e,n,i,r,s){const a=new $_,o=new FA,c=new Set,l=[],f=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,w,P,R,C,I){const U=R.fog,D=C.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||q,J),V=h[_.type];let k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));const W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ie=W!==void 0?W.length:0;let he=0;D.morphAttributes.position!==void 0&&(he=1),D.morphAttributes.normal!==void 0&&(he=2),D.morphAttributes.color!==void 0&&(he=3);let Ee,ae,ve,de;if(V){const we=Ni[V];Ee=we.vertexShader,ae=we.fragmentShader}else{Ee=_.vertexShader,ae=_.fragmentShader;const we=o.getVertexShaderStage(_),qe=o.getFragmentShaderStage(_);o.update(_,we,qe),ve=we.id,de=qe.id}const z=t.getRenderTarget(),ee=t.state.buffers.depth.getReversed(),xe=C.isInstancedMesh===!0,Ve=C.isBatchedMesh===!0,Pe=!!_.map,We=!!_.matcap,Ne=!!G,Ge=Ne&&G.isPMREMTexture===!0,Ke=!!_.aoMap,_t=!!_.lightMap,je=!!_.bumpMap&&_.wireframe===!1,ut=!!_.normalMap,Lt=!!_.displacementMap,xt=!!_.emissiveMap,lt=!!_.metalnessMap,Xe=!!_.roughnessMap,rt=_.anisotropy>0,B=_.clearcoat>0,bt=_.diffuseRoughness>0,Ze=_.dispersion>0,Y=_.retroreflectivity>0,j=_.iridescence>0,ye=_.sheen>0,ue=_.transmission>0,pe=rt&&!!_.anisotropyMap,E=B&&!!_.clearcoatMap,y=B&&!!_.clearcoatNormalMap,O=B&&!!_.clearcoatRoughnessMap,ce=bt&&!!_.diffuseRoughnessMap,le=j&&!!_.iridescenceMap,_e=j&&!!_.iridescenceThicknessMap,me=ye&&!!_.sheenColorMap,ne=ye&&!!_.sheenRoughnessMap,re=!!_.specularMap,Me=!!_.specularColorMap,L=!!_.specularIntensityMap,K=ue&&!!_.transmissionMap,se=ue&&!!_.thicknessMap,N=!!_.gradientMap,X=!!_.alphaMap,Z=_.alphaTest>0,oe=!!_.alphaHash,Se=!!_.extensions;let fe=nr;_.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(fe=t.toneMapping);const Ae=Ge?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Fe={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:Ee,fragmentShader:ae,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:de,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:Ve,batchingColor:Ve&&C._colorsTexture!==null,instancing:xe,instancingColor:xe&&C.instanceColor!==null,instancingMorph:xe&&C.morphTexture!==null,outputColorSpace:z===null?t.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pe,matcap:We,envMap:Ne,envMapMode:Ne&&G.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?Ae.length-1:null,envMapSize:Ge?Ae[0].width:null,aoMap:Ke,lightMap:_t,bumpMap:je,normalMap:ut,displacementMap:Lt,emissiveMap:xt,normalMapObjectSpace:ut&&_.normalMapType===_S,normalMapTangentSpace:ut&&_.normalMapType===Oc,packedNormalMap:ut&&_.normalMapType===Oc&&zA(_.normalMap.format),metalnessMap:lt,roughnessMap:Xe,anisotropy:rt,anisotropyMap:pe,clearcoat:B,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:bt,diffuseRoughnessMap:ce,dispersion:Ze,retroreflection:Y,iridescence:j,iridescenceMap:le,iridescenceThicknessMap:_e,sheen:ye,sheenColorMap:me,sheenRoughnessMap:ne,specularMap:re,specularColorMap:Me,specularIntensityMap:L,transmission:ue,transmissionMap:K,thicknessMap:se,gradientMap:N,opaque:_.transparent===!1&&_.blending===so&&_.alphaToCoverage===!1,alphaMap:X,alphaTest:Z,alphaHash:oe,combine:_.combine,mapUv:Pe&&g(_.map.channel),aoMapUv:Ke&&g(_.aoMap.channel),lightMapUv:_t&&g(_.lightMap.channel),bumpMapUv:je&&g(_.bumpMap.channel),normalMapUv:ut&&g(_.normalMap.channel),displacementMapUv:Lt&&g(_.displacementMap.channel),emissiveMapUv:xt&&g(_.emissiveMap.channel),metalnessMapUv:lt&&g(_.metalnessMap.channel),roughnessMapUv:Xe&&g(_.roughnessMap.channel),anisotropyMapUv:pe&&g(_.anisotropyMap.channel),clearcoatMapUv:E&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:me&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(_.sheenRoughnessMap.channel),specularMapUv:re&&g(_.specularMap.channel),specularColorMapUv:Me&&g(_.specularColorMap.channel),specularIntensityMapUv:L&&g(_.specularIntensityMap.channel),transmissionMapUv:K&&g(_.transmissionMap.channel),thicknessMapUv:se&&g(_.thicknessMap.channel),alphaMapUv:X&&g(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ut||rt),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Pe||X),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&ut===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:he,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:fe,decodeVideoTexture:Pe&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:xt&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Zn,flipSided:_.side===dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Se&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&_.extensions.multiDraw===!0||Ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function p(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(m(w,_),u(w,_),w.push(t.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function u(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const w=h[_.type];let P;if(w){const R=Ni[w];P=Io.clone(R.uniforms)}else P=_.uniforms;return P}function M(_,w){let P=f.get(w);return P!==void 0?++P.usedTimes:(P=new NA(t,w,_,r),l.push(P),f.set(w,P)),P}function S(_){if(--_.usedTimes===0){const w=l.indexOf(_);l[w]=l[l.length-1],l.pop(),f.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function b(){o.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:b}}function BA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,c){t.get(a)[o]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function HA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function j0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function eg(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function o(h,g,x,p,m,u){let v=t[e];return v===void 0?(v={id:h.id,object:h,geometry:g,material:x,materialVariant:a(h),groupOrder:p,renderOrder:h.renderOrder,z:m,group:u},t[e]=v):(v.id=h.id,v.object=h,v.geometry=g,v.material=x,v.materialVariant=a(h),v.groupOrder=p,v.renderOrder=h.renderOrder,v.z=m,v.group=u),e++,v}function c(h,g,x,p,m,u,v){v.reversedDepth===!0&&(m=-m);const M=o(h,g,x,p,m,u);x.transmission>0?i.push(M):x.transparent===!0?r.push(M):n.push(M)}function l(h,g,x,p,m,u){const v=o(h,g,x,p,m,u);x.transmission>0?i.unshift(v):x.transparent===!0?r.unshift(v):n.unshift(v)}function f(h,g){n.length>1&&n.sort(h||HA),i.length>1&&i.sort(g||j0),r.length>1&&r.sort(g||j0)}function d(){for(let h=e,g=t.length;h<g;h++){const x=t[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:f}}function GA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new eg,t.set(i,[a])):r>=s.length?(a=new eg,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function VA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new H,color:new Qe};break;case"SpotLight":n={position:new H,direction:new H,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new H,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new H,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":n={color:new Qe,position:new H,halfWidth:new H,halfHeight:new H};break}return t[e.id]=n,n}}}function WA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let XA=0;function qA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function YA(t){const e=new VA,n=WA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);const r=new H,s=new Et,a=new Et;function o(l){let f=0,d=0,h=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let g=0,x=0,p=0,m=0,u=0,v=0,M=0,S=0,A=0,b=0,_=0,w=0,P=0,R=0;l.sort(qA);for(let I=0,U=l.length;I<U;I++){const D=l[I],q=D.color,J=D.intensity,G=D.distance;let V=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ps?V=D.shadow.map.texture:V=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=q.r*J,d+=q.g*J,h+=q.b*J;else if(D.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(D.sh.coefficients[k],J);R++}else if(D.isSunLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,ie=n.get(D);ie.shadowIntensity=W.intensity,ie.shadowBias=W.bias,ie.shadowNormalBias=W.normalBias,ie.shadowRadius=W.radius,ie.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[x]=ie,i.sunShadowMap[x]=V;const he=W.getViewportCount();for(let Ee=0;Ee<he;Ee++)i.sunShadowMatrix[p+Ee]=W.getMatrix(Ee),i.sunShadowCascade[p+Ee]=W._cascadeData[Ee];p+=he,x++}i.sun[g]=k,g++}else if(D.isDirectionalLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,ie=n.get(D);ie.shadowIntensity=W.intensity,ie.shadowBias=W.bias,ie.shadowNormalBias=W.normalBias,ie.shadowRadius=W.radius,ie.shadowMapSize=W.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=D.shadow.matrix,A++}i.directional[m]=k,m++}else if(D.isSpotLight){const k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(q).multiplyScalar(J),k.distance=G,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[v]=k;const W=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,W.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[v]=W.matrix,D.castShadow){const ie=n.get(D);ie.shadowIntensity=W.intensity,ie.shadowBias=W.bias,ie.shadowNormalBias=W.normalBias,ie.shadowRadius=W.radius,ie.shadowMapSize=W.mapSize,i.spotShadow[v]=ie,i.spotShadowMap[v]=V,_++}v++}else if(D.isRectAreaLight){const k=e.get(D);k.color.copy(q).multiplyScalar(J),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=k,M++}else if(D.isPointLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const W=D.shadow,ie=n.get(D);ie.shadowIntensity=W.intensity,ie.shadowBias=W.bias,ie.shadowNormalBias=W.normalBias,ie.shadowRadius=W.radius,ie.shadowMapSize=W.mapSize,ie.shadowCameraNear=W.camera.near,ie.shadowCameraFar=W.camera.far,i.pointShadow[u]=ie,i.pointShadowMap[u]=V,i.pointShadowMatrix[u]=D.shadow.matrix,b++}i.point[u]=k,u++}else if(D.isHemisphereLight){const k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(J),k.groundColor.copy(D.groundColor).multiplyScalar(J),i.hemi[S]=k,S++}}M>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=h;const C=i.hash;(C.sunLength!==g||C.directionalLength!==m||C.pointLength!==u||C.spotLength!==v||C.rectAreaLength!==M||C.hemiLength!==S||C.numSunShadows!==x||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==_||C.numSpotMaps!==w||C.numLightProbes!==R)&&(i.sun.length=g,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=u,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,C.sunLength=g,C.directionalLength=m,C.pointLength=u,C.spotLength=v,C.rectAreaLength=M,C.hemiLength=S,C.numSunShadows=x,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=_,C.numSpotMaps=w,C.numLightProbes=R,i.version=XA++)}function c(l,f){let d=0,h=0,g=0,x=0,p=0,m=0;const u=f.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){const S=l[v];if(S.isSunLight){const A=i.sun[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(u),d++}else if(S.isDirectionalLight){const A=i.directional[h];A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(u),h++}else if(S.isSpotLight){const A=i.spot[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(u),x++}else if(S.isRectAreaLight){const A=i.rectArea[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(u),a.identity(),s.copy(S.matrixWorld),s.premultiply(u),a.extractRotation(s),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),p++}else if(S.isPointLight){const A=i.point[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(u),g++}else if(S.isHemisphereLight){const A=i.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(u),m++}}}return{setup:o,setupView:c,state:i}}function tg(t){const e=new YA(t),n=[],i=[],r=[];function s(d){f.camera=d,n.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):n.push(d)}function o(d){i.push(d)}function c(){e.setup(n),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(n,d)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function $A(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new tg(t),e.set(r,[o])):s>=a.length?(o=new tg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const KA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,QA=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],JA=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],ng=new Et,za=new H,vf=new H;function jA(t,e,n){let i=new Co;const r=new $e,s=new $e,a=new Ft,o=new u1,c=new f1,l={},f=n.maxTextureSize,d={[ds]:dn,[dn]:ds,[Zn]:Zn},h=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:KA,fragmentShader:ZA}),g=h.clone();g.defines.HORIZONTAL_PASS=1;const x=new Kt;x.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Ue(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let u=this.type;this.render=function(b,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===cp&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nc);const P=t.getRenderTarget(),R=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),I=t.state;I.setBlending(as),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=u!==this.type;U&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(q=>q.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,q=b.length;D<q;D++){const J=b[D],G=J.shadow;if(G===void 0){Je("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const V=G.getFrameExtents();r.multiply(V),s.copy(G.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/V.x),r.x=s.x*V.x,G.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/V.y),r.y=s.y*V.y,G.mapSize.y=s.y));const k=t.state.buffers.depth.getReversed();if(G.camera._reversedDepth=k,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===qa){if(J.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Nn(r.x,r.y,{format:ps,type:In,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new da(r.x,r.y,Ti),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=Or,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=fn,G.map.depthTexture.magFilter=fn}else J.isPointLight?(G.map=new Fp(r.x),G.map.depthTexture=new ex(r.x,Bi)):(G.map=new Nn(r.x,r.y),G.map.depthTexture=new da(r.x,r.y,Bi)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=Or,this.type===nc?(G.map.depthTexture.compareFunction=k?W_:V_,G.map.depthTexture.minFilter=Hn,G.map.depthTexture.magFilter=Hn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=fn,G.map.depthTexture.magFilter=fn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const W=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,w);const ie=G.camera.layers.mask&4294967294?G.camera.layers:w.layers;for(let he=0;he<W;he++){const Ee=G.getCamera(he);if(J.isPointLight){const ae=G.camera,ve=G.matrix,de=J.distance||ae.far;de!==ae.far&&(ae.far=de,ae.updateProjectionMatrix()),za.setFromMatrixPosition(J.matrixWorld),ae.position.copy(za),vf.copy(ae.position),vf.add(QA[he]),ae.up.copy(JA[he]),ae.lookAt(vf),ae.updateMatrixWorld(),ve.makeTranslation(-za.x,-za.y,-za.z),ng.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ng,ae.coordinateSystem,ae.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)t.setRenderTarget(G.map,he),t.clear();else{he===0&&(t.setRenderTarget(G.map),t.clear());const ae=G.getViewport(he);a.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),I.viewport(a)}i=G.getFrustum(he),S(_,w,Ee,J,ie,this.type)}G.isPointLightShadow!==!0&&this.type===qa&&v(G,w),G.needsUpdate=!1}u=this.type,m.needsUpdate=!1,t.setRenderTarget(P,R,C)};function v(b,_){const w=e.update(p);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Nn(r.x,r.y,{format:ps,type:In}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(_,null,w,h,p,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(_,null,w,g,p,null)}function M(b,_,w,P){let R=null;const C=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)R=C;else if(R=w.isPointLight===!0?c:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const I=R.uuid,U=_.uuid;let D=l[I];D===void 0&&(D={},l[I]=D);let q=D[U];q===void 0&&(q=R.clone(),D[U]=q,_.addEventListener("dispose",A)),R=q}if(R.visible=_.visible,R.wireframe=_.wireframe,P===qa?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const I=t.properties.get(R);I.light=w}return R}function S(b,_,w,P,R,C){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===qa)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const D=e.update(b),q=b.material;if(Array.isArray(q)){const J=D.groups;for(let G=0,V=J.length;G<V;G++){const k=J[G],W=q[k.materialIndex];if(W&&W.visible){const ie=M(b,W,P,C);b.onBeforeShadow(t,b,_,w,D,ie,k),t.renderBufferDirect(w,null,D,ie,b,k),b.onAfterShadow(t,b,_,w,D,ie,k)}}}else if(q.visible){const J=M(b,q,P,C);b.onBeforeShadow(t,b,_,w,D,J,null),t.renderBufferDirect(w,null,D,J,b,null),b.onAfterShadow(t,b,_,w,D,J,null)}}const U=b.children;for(let D=0,q=U.length;D<q;D++)S(U[D],_,w,P,R,C)}function A(b){b.target.removeEventListener("dispose",A);for(const w in l){const P=l[w],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function e2(t,e){function n(){let L=!1;const K=new Ft;let se=null;const N=new Ft(0,0,0,0);return{setMask:function(X){se!==X&&!L&&(t.colorMask(X,X,X,X),se=X)},setLocked:function(X){L=X},setClear:function(X,Z,oe,Se,fe){fe===!0&&(X*=Se,Z*=Se,oe*=Se),K.set(X,Z,oe,Se),N.equals(K)===!1&&(t.clearColor(X,Z,oe,Se),N.copy(K))},reset:function(){L=!1,se=null,N.set(-1,0,0,0)}}}function i(){let L=!1,K=!1,se=null,N=null,X=null;return{setReversed:function(Z){if(K!==Z){const oe=e.get("EXT_clip_control");Z?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),K=Z;const Se=X;X=null,this.setClear(Se)}},getReversed:function(){return K},setTest:function(Z){Z?ee(t.DEPTH_TEST):xe(t.DEPTH_TEST)},setMask:function(Z){se!==Z&&!L&&(t.depthMask(Z),se=Z)},setFunc:function(Z){if(K&&(Z=CS[Z]),N!==Z){switch(Z){case Eh:t.depthFunc(t.NEVER);break;case Th:t.depthFunc(t.ALWAYS);break;case Ah:t.depthFunc(t.LESS);break;case Eo:t.depthFunc(t.LEQUAL);break;case bh:t.depthFunc(t.EQUAL);break;case Rh:t.depthFunc(t.GEQUAL);break;case Ch:t.depthFunc(t.GREATER);break;case Ph:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}N=Z}},setLocked:function(Z){L=Z},setClear:function(Z){X!==Z&&(X=Z,K&&(Z=1-Z),t.clearDepth(Z))},reset:function(){L=!1,se=null,N=null,X=null,K=!1}}}function r(){let L=!1,K=null,se=null,N=null,X=null,Z=null,oe=null,Se=null,fe=null;return{setTest:function(Ae){L||(Ae?ee(t.STENCIL_TEST):xe(t.STENCIL_TEST))},setMask:function(Ae){K!==Ae&&!L&&(t.stencilMask(Ae),K=Ae)},setFunc:function(Ae,Fe,we){(se!==Ae||N!==Fe||X!==we)&&(t.stencilFunc(Ae,Fe,we),se=Ae,N=Fe,X=we)},setOp:function(Ae,Fe,we){(Z!==Ae||oe!==Fe||Se!==we)&&(t.stencilOp(Ae,Fe,we),Z=Ae,oe=Fe,Se=we)},setLocked:function(Ae){L=Ae},setClear:function(Ae){fe!==Ae&&(t.clearStencil(Ae),fe=Ae)},reset:function(){L=!1,K=null,se=null,N=null,X=null,Z=null,oe=null,Se=null,fe=null}}}const s=new n,a=new i,o=new r;let c={};const l=new WeakMap;let f={},d={},h={},g=new WeakMap,x=[],p=null,m=!1,u=null,v=null,M=null,S=null,A=null,b=null,_=null,w=new Qe(0,0,0),P=0,R=!1,C=null,I=null,U=null,D=null,q=null;const J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,V=0;const k=t.getParameter(t.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=V>=2);let W=null,ie={};const he=t.getParameter(t.SCISSOR_BOX),Ee=t.getParameter(t.VIEWPORT),ae=new Ft().fromArray(he),ve=new Ft().fromArray(Ee);function de(L,K,se,N){const X=new Uint8Array(4),Z=t.createTexture();t.bindTexture(L,Z),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let oe=0;oe<se;oe++)L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY?t.texImage3D(K,0,t.RGBA,1,1,N,0,t.RGBA,t.UNSIGNED_BYTE,X):t.texImage2D(K+oe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,X);return Z}const z={};z[t.TEXTURE_2D]=de(t.TEXTURE_2D,t.TEXTURE_2D,1),z[t.TEXTURE_CUBE_MAP]=de(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[t.TEXTURE_2D_ARRAY]=de(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),z[t.TEXTURE_3D]=de(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(t.DEPTH_TEST),a.setFunc(Eo),je(!1),ut(e0),ee(t.CULL_FACE),Ke(as);function ee(L){f[L]!==!0&&(t.enable(L),f[L]=!0)}function xe(L){f[L]!==!1&&(t.disable(L),f[L]=!1)}function Ve(L,K){return h[L]!==K?(t.bindFramebuffer(L,K),h[L]=K,L===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=K),L===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=K),!0):!1}function Pe(L,K){let se=x,N=!1;if(L){se=g.get(K),se===void 0&&(se=[],g.set(K,se));const X=L.textures;if(se.length!==X.length||se[0]!==t.COLOR_ATTACHMENT0){for(let Z=0,oe=X.length;Z<oe;Z++)se[Z]=t.COLOR_ATTACHMENT0+Z;se.length=X.length,N=!0}}else se[0]!==t.BACK&&(se[0]=t.BACK,N=!0);N&&t.drawBuffers(se)}function We(L){return p!==L?(t.useProgram(L),p=L,!0):!1}const Ne={[Os]:t.FUNC_ADD,[QM]:t.FUNC_SUBTRACT,[JM]:t.FUNC_REVERSE_SUBTRACT};Ne[jM]=t.MIN,Ne[eS]=t.MAX;const Ge={[tS]:t.ZERO,[nS]:t.ONE,[iS]:t.SRC_COLOR,[N_]:t.SRC_ALPHA,[cS]:t.SRC_ALPHA_SATURATE,[oS]:t.DST_COLOR,[sS]:t.DST_ALPHA,[rS]:t.ONE_MINUS_SRC_COLOR,[U_]:t.ONE_MINUS_SRC_ALPHA,[lS]:t.ONE_MINUS_DST_COLOR,[aS]:t.ONE_MINUS_DST_ALPHA,[uS]:t.CONSTANT_COLOR,[fS]:t.ONE_MINUS_CONSTANT_COLOR,[hS]:t.CONSTANT_ALPHA,[dS]:t.ONE_MINUS_CONSTANT_ALPHA};function Ke(L,K,se,N,X,Z,oe,Se,fe,Ae){if(L===as){m===!0&&(xe(t.BLEND),m=!1);return}if(m===!1&&(ee(t.BLEND),m=!0),L!==ZM){if(L!==u||Ae!==R){if((v!==Os||A!==Os)&&(t.blendEquation(t.FUNC_ADD),v=Os,A=Os),Ae)switch(L){case so:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ki:t.blendFunc(t.ONE,t.ONE);break;case t0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case n0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Mt("WebGLState: Invalid blending: ",L);break}else switch(L){case so:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ki:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case t0:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case n0:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",L);break}M=null,S=null,b=null,_=null,w.set(0,0,0),P=0,u=L,R=Ae}return}X=X||K,Z=Z||se,oe=oe||N,(K!==v||X!==A)&&(t.blendEquationSeparate(Ne[K],Ne[X]),v=K,A=X),(se!==M||N!==S||Z!==b||oe!==_)&&(t.blendFuncSeparate(Ge[se],Ge[N],Ge[Z],Ge[oe]),M=se,S=N,b=Z,_=oe),(Se.equals(w)===!1||fe!==P)&&(t.blendColor(Se.r,Se.g,Se.b,fe),w.copy(Se),P=fe),u=L,R=!1}function _t(L,K){L.side===Zn?xe(t.CULL_FACE):ee(t.CULL_FACE);let se=L.side===dn;K&&(se=!se),je(se),L.blending===so&&L.transparent===!1?Ke(as):Ke(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const N=L.stencilWrite;o.setTest(N),N&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),xt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ee(t.SAMPLE_ALPHA_TO_COVERAGE):xe(t.SAMPLE_ALPHA_TO_COVERAGE)}function je(L){C!==L&&(L?t.frontFace(t.CW):t.frontFace(t.CCW),C=L)}function ut(L){L!==$M?(ee(t.CULL_FACE),L!==I&&(L===e0?t.cullFace(t.BACK):L===KM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):xe(t.CULL_FACE),I=L}function Lt(L){L!==U&&(G&&t.lineWidth(L),U=L)}function xt(L,K,se){L?(ee(t.POLYGON_OFFSET_FILL),(D!==K||q!==se)&&(D=K,q=se,a.getReversed()&&(K=-K,se=-se),t.polygonOffset(K,se))):xe(t.POLYGON_OFFSET_FILL)}function lt(L){L?ee(t.SCISSOR_TEST):xe(t.SCISSOR_TEST)}function Xe(L){L===void 0&&(L=t.TEXTURE0+J-1),W!==L&&(t.activeTexture(L),W=L)}function rt(L,K,se){se===void 0&&(W===null?se=t.TEXTURE0+J-1:se=W);let N=ie[se];N===void 0&&(N={type:void 0,texture:void 0},ie[se]=N),(N.type!==L||N.texture!==K)&&(W!==se&&(t.activeTexture(se),W=se),t.bindTexture(L,K||z[L]),N.type=L,N.texture=K)}function B(){const L=ie[W];L!==void 0&&L.type!==void 0&&(t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function bt(){try{t.compressedTexImage2D(...arguments)}catch(L){Mt("WebGLState:",L)}}function Ze(){try{t.compressedTexImage3D(...arguments)}catch(L){Mt("WebGLState:",L)}}function Y(){try{t.texSubImage2D(...arguments)}catch(L){Mt("WebGLState:",L)}}function j(){try{t.texSubImage3D(...arguments)}catch(L){Mt("WebGLState:",L)}}function ye(){try{t.compressedTexSubImage2D(...arguments)}catch(L){Mt("WebGLState:",L)}}function ue(){try{t.compressedTexSubImage3D(...arguments)}catch(L){Mt("WebGLState:",L)}}function pe(){try{t.texStorage2D(...arguments)}catch(L){Mt("WebGLState:",L)}}function E(){try{t.texStorage3D(...arguments)}catch(L){Mt("WebGLState:",L)}}function y(){try{t.texImage2D(...arguments)}catch(L){Mt("WebGLState:",L)}}function O(){try{t.texImage3D(...arguments)}catch(L){Mt("WebGLState:",L)}}function ce(L){return d[L]!==void 0?d[L]:t.getParameter(L)}function le(L,K){d[L]!==K&&(t.pixelStorei(L,K),d[L]=K)}function _e(L){ae.equals(L)===!1&&(t.scissor(L.x,L.y,L.z,L.w),ae.copy(L))}function me(L){ve.equals(L)===!1&&(t.viewport(L.x,L.y,L.z,L.w),ve.copy(L))}function ne(L,K){let se=l.get(K);se===void 0&&(se=new WeakMap,l.set(K,se));let N=se.get(L);N===void 0&&(N=t.getUniformBlockIndex(K,L.name),t.uniformBlockBinding(K,N,N),se.set(L,N))}function re(L,K,se){const X=l.get(K).get(L);c[X]!==se&&(t.bindBufferBase(t.UNIFORM_BUFFER,X,se),c[X]=se)}function Me(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},d={},W=null,ie={},h={},c={},g=new WeakMap,x=[],p=null,m=!1,u=null,v=null,M=null,S=null,A=null,b=null,_=null,w=new Qe(0,0,0),P=0,R=!1,C=null,I=null,U=null,D=null,q=null,ae.set(0,0,t.canvas.width,t.canvas.height),ve.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ee,disable:xe,bindFramebuffer:Ve,drawBuffers:Pe,useProgram:We,setBlending:Ke,setMaterial:_t,setFlipSided:je,setCullFace:ut,setLineWidth:Lt,setPolygonOffset:xt,setScissorTest:lt,activeTexture:Xe,bindTexture:rt,unbindTexture:B,compressedTexImage2D:bt,compressedTexImage3D:Ze,texImage2D:y,texImage3D:O,pixelStorei:le,getParameter:ce,updateUBOMapping:ne,uniformBlockBinding:re,texStorage2D:pe,texStorage3D:E,texSubImage2D:Y,texSubImage3D:j,compressedTexSubImage2D:ye,compressedTexSubImage3D:ue,scissor:_e,viewport:me,reset:Me}}function t2(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,f=new WeakMap,d=new Set;let h;const g=new WeakMap,x=new Set,p=new FinalizationRegistry(E=>x.delete(E));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(E,y){return m?new OffscreenCanvas(E,y):Bc("canvas")}function v(E,y,O){let ce=1;const le=pe(E);if((le.width>O||le.height>O)&&(ce=O/Math.max(le.width,le.height)),ce<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const _e=Math.floor(ce*le.width),me=Math.floor(ce*le.height);h===void 0&&(h=u(_e,me));const ne=y?u(_e,me):h;return ne.width=_e,ne.height=me,ne.getContext("2d").drawImage(E,0,0,_e,me),Je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+me+")."),ne}else return"data"in E&&Je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),E;return E}function M(E){return E.generateMipmaps}function S(E){t.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?t.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(E,y,O,ce,le,_e=!1){if(E!==null){if(t[E]!==void 0)return t[E];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let me;ce&&(me=e.get("EXT_texture_norm16"),me||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=y;if(y===t.RED&&(O===t.FLOAT&&(ne=t.R32F),O===t.HALF_FLOAT&&(ne=t.R16F),O===t.UNSIGNED_BYTE&&(ne=t.R8),O===t.UNSIGNED_SHORT&&me&&(ne=me.R16_EXT),O===t.SHORT&&me&&(ne=me.R16_SNORM_EXT)),y===t.RED_INTEGER&&(O===t.UNSIGNED_BYTE&&(ne=t.R8UI),O===t.UNSIGNED_SHORT&&(ne=t.R16UI),O===t.UNSIGNED_INT&&(ne=t.R32UI),O===t.BYTE&&(ne=t.R8I),O===t.SHORT&&(ne=t.R16I),O===t.INT&&(ne=t.R32I)),y===t.RG&&(O===t.FLOAT&&(ne=t.RG32F),O===t.HALF_FLOAT&&(ne=t.RG16F),O===t.UNSIGNED_BYTE&&(ne=t.RG8),O===t.UNSIGNED_SHORT&&me&&(ne=me.RG16_EXT),O===t.SHORT&&me&&(ne=me.RG16_SNORM_EXT)),y===t.RG_INTEGER&&(O===t.UNSIGNED_BYTE&&(ne=t.RG8UI),O===t.UNSIGNED_SHORT&&(ne=t.RG16UI),O===t.UNSIGNED_INT&&(ne=t.RG32UI),O===t.BYTE&&(ne=t.RG8I),O===t.SHORT&&(ne=t.RG16I),O===t.INT&&(ne=t.RG32I)),y===t.RGB_INTEGER&&(O===t.UNSIGNED_BYTE&&(ne=t.RGB8UI),O===t.UNSIGNED_SHORT&&(ne=t.RGB16UI),O===t.UNSIGNED_INT&&(ne=t.RGB32UI),O===t.BYTE&&(ne=t.RGB8I),O===t.SHORT&&(ne=t.RGB16I),O===t.INT&&(ne=t.RGB32I)),y===t.RGBA_INTEGER&&(O===t.UNSIGNED_BYTE&&(ne=t.RGBA8UI),O===t.UNSIGNED_SHORT&&(ne=t.RGBA16UI),O===t.UNSIGNED_INT&&(ne=t.RGBA32UI),O===t.BYTE&&(ne=t.RGBA8I),O===t.SHORT&&(ne=t.RGBA16I),O===t.INT&&(ne=t.RGBA32I)),y===t.RGB&&(O===t.UNSIGNED_SHORT&&me&&(ne=me.RGB16_EXT),O===t.SHORT&&me&&(ne=me.RGB16_SNORM_EXT),O===t.UNSIGNED_INT_5_9_9_9_REV&&(ne=t.RGB9_E5),O===t.UNSIGNED_INT_10F_11F_11F_REV&&(ne=t.R11F_G11F_B10F)),y===t.RGBA){const re=_e?kc:ht.getTransfer(le);O===t.FLOAT&&(ne=t.RGBA32F),O===t.HALF_FLOAT&&(ne=t.RGBA16F),O===t.UNSIGNED_BYTE&&(ne=re===wt?t.SRGB8_ALPHA8:t.RGBA8),O===t.UNSIGNED_SHORT&&me&&(ne=me.RGBA16_EXT),O===t.SHORT&&me&&(ne=me.RGBA16_SNORM_EXT),O===t.UNSIGNED_SHORT_4_4_4_4&&(ne=t.RGBA4),O===t.UNSIGNED_SHORT_5_5_5_1&&(ne=t.RGB5_A1)}return(ne===t.R16F||ne===t.R32F||ne===t.RG16F||ne===t.RG32F||ne===t.RGBA16F||ne===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(E,y){let O;return E?y===null||y===Bi||y===ha?O=t.DEPTH24_STENCIL8:y===Ti?O=t.DEPTH32F_STENCIL8:y===bo&&(O=t.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Bi||y===ha?O=t.DEPTH_COMPONENT24:y===Ti?O=t.DEPTH_COMPONENT32F:y===bo&&(O=t.DEPTH_COMPONENT16),O}function w(E,y){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==fn&&E.minFilter!==Hn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function P(E){const y=new WeakRef(E);i.get(E).__ref=y,x.add(y),p.register(E,y,y)}function R(E){const y=i.get(E).__ref;y!==void 0&&(x.delete(y),p.unregister(y))}function C(E){U(E.target)}function I(E){D(E.target)}function U(E){E.removeEventListener("dispose",C),R(E),J(E),E.isVideoTexture&&f.delete(E),E.isHTMLTexture&&d.delete(E)}function D(E){E.removeEventListener("dispose",I),R(E),V(E)}function q(){for(const E of x){const y=E.deref();y!==void 0&&(y.isRenderTarget===!0?D(y):U(y))}x.clear(),d.clear()}function J(E){const y=i.get(E);if(y.__webglInit===void 0)return;const O=E.source,ce=g.get(O);if(ce){const le=ce[y.__cacheKey];le.usedTimes--,le.usedTimes===0&&G(E),Object.keys(ce).length===0&&g.delete(O)}i.remove(E)}function G(E){const y=i.get(E);t.deleteTexture(y.__webglTexture);const O=E.source,ce=g.get(O);delete ce[y.__cacheKey],a.memory.textures--}function V(E){const y=i.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();const O=E.depthTexture;if(O&&O.renderTarget===E&&U(O),E.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(y.__webglFramebuffer[le]))for(let _e=0;_e<y.__webglFramebuffer[le].length;_e++)t.deleteFramebuffer(y.__webglFramebuffer[le][_e]);else t.deleteFramebuffer(y.__webglFramebuffer[le]);y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer[le])}else{if(Array.isArray(y.__webglFramebuffer))for(let le=0;le<y.__webglFramebuffer.length;le++)t.deleteFramebuffer(y.__webglFramebuffer[le]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&t.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&t.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let le=0;le<y.__webglColorRenderbuffer.length;le++)y.__webglColorRenderbuffer[le]&&t.deleteRenderbuffer(y.__webglColorRenderbuffer[le]);y.__webglDepthRenderbuffer&&t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const ce=E.textures;for(let le=0,_e=ce.length;le<_e;le++){const me=i.get(ce[le]);me.__webglTexture&&(t.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(ce[le])}i.remove(E)}let k=0;function W(){k=0}function ie(){return k}function he(E){k=E}function Ee(){const E=k;return E>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,E}function ae(E){const y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function ve(E,y){const O=i.get(E);if(E.isVideoTexture&&ye(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){const ce=E.image;if(ce===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(O,E,y);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,O.__webglTexture,t.TEXTURE0+y)}function de(E,y){const O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){_t(O,E,y);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,O.__webglTexture,t.TEXTURE0+y)}function z(E,y){const O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){_t(O,E,y);return}n.bindTexture(t.TEXTURE_3D,O.__webglTexture,t.TEXTURE0+y)}function ee(E,y){const O=i.get(E);if(E.version>0&&O.__version!==E.version){je(O,E,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+y)}const xe={[Ao]:t.REPEAT,[er]:t.CLAMP_TO_EDGE,[Lh]:t.MIRRORED_REPEAT},Ve={[fn]:t.NEAREST,[gS]:t.NEAREST_MIPMAP_NEAREST,[ll]:t.NEAREST_MIPMAP_LINEAR,[Hn]:t.LINEAR,[Gu]:t.LINEAR_MIPMAP_NEAREST,[Tr]:t.LINEAR_MIPMAP_LINEAR},Pe={[yS]:t.NEVER,[X_]:t.ALWAYS,[MS]:t.LESS,[V_]:t.LEQUAL,[SS]:t.EQUAL,[W_]:t.GEQUAL,[wS]:t.GREATER,[ES]:t.NOTEQUAL};function We(E,y){if(y.type===Ti&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Hn||y.magFilter===Gu||y.magFilter===ll||y.magFilter===Tr||y.minFilter===Hn||y.minFilter===Gu||y.minFilter===ll||y.minFilter===Tr)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(E,t.TEXTURE_WRAP_S,xe[y.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,xe[y.wrapT]),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,xe[y.wrapR]),t.texParameteri(E,t.TEXTURE_MAG_FILTER,Ve[y.magFilter]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,Ve[y.minFilter]),y.compareFunction&&(t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,Pe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===fn||y.minFilter!==ll&&y.minFilter!==Tr||y.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ne(E,y){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",C),P(y));const ce=y.source;let le=g.get(ce);le===void 0&&(le={},g.set(ce,le));const _e=ae(y);if(_e!==E.__cacheKey){le[_e]===void 0&&(le[_e]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,O=!0),le[_e].usedTimes++;const me=le[E.__cacheKey];me!==void 0&&(le[E.__cacheKey].usedTimes--,me.usedTimes===0&&G(y)),E.__cacheKey=_e,E.__webglTexture=le[_e].texture}return O}function Ge(E,y,O){return Math.floor(Math.floor(E/O)/y)}function Ke(E,y,O,ce){const _e=E.updateRanges;if(_e.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,y.width,y.height,O,ce,y.data);else{_e.sort((L,K)=>L.start-K.start);let me=0;for(let L=1;L<_e.length;L++){const K=_e[me],se=_e[L],N=K.start+K.count,X=Ge(se.start,y.width,4),Z=Ge(K.start,y.width,4);se.start<=N+1&&X===Z&&Ge(se.start+se.count-1,y.width,4)===X?K.count=Math.max(K.count,se.start+se.count-K.start):(++me,_e[me]=se)}_e.length=me+1;const ne=n.getParameter(t.UNPACK_ROW_LENGTH),re=n.getParameter(t.UNPACK_SKIP_PIXELS),Me=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,y.width);for(let L=0,K=_e.length;L<K;L++){const se=_e[L],N=Math.floor(se.start/4),X=Math.ceil(se.count/4),Z=N%y.width,oe=Math.floor(N/y.width),Se=X,fe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,oe),n.texSubImage2D(t.TEXTURE_2D,0,Z,oe,Se,fe,O,ce,y.data)}E.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ne),n.pixelStorei(t.UNPACK_SKIP_PIXELS,re),n.pixelStorei(t.UNPACK_SKIP_ROWS,Me)}}function _t(E,y,O){let ce=t.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ce=t.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ce=t.TEXTURE_3D);const le=Ne(E,y),_e=y.source;n.bindTexture(ce,E.__webglTexture,t.TEXTURE0+O);const me=i.get(_e);if(_e.version!==me.__version||le===!0){if(n.activeTexture(t.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const fe=ht.getPrimaries(ht.workingColorSpace),Ae=y.colorSpace===Sr?null:ht.getPrimaries(y.colorSpace),Fe=y.colorSpace===Sr||fe===Ae?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment);let re=v(y.image,!1,r.maxTextureSize);re=ue(y,re);const Me=s.convert(y.format,y.colorSpace),L=s.convert(y.type);let K=b(y.internalFormat,Me,L,y.normalized,y.colorSpace,y.isVideoTexture);We(ce,y);let se;const N=y.mipmaps,X=y.isVideoTexture!==!0,Z=me.__version===void 0||le===!0,oe=_e.dataReady,Se=w(y,re);if(y.isDepthTexture)K=_(y.format===Ar,y.type),Z&&(X?n.texStorage2D(t.TEXTURE_2D,1,K,re.width,re.height):n.texImage2D(t.TEXTURE_2D,0,K,re.width,re.height,0,Me,L,null));else if(y.isDataTexture)if(N.length>0){X&&Z&&n.texStorage2D(t.TEXTURE_2D,Se,K,N[0].width,N[0].height);for(let fe=0,Ae=N.length;fe<Ae;fe++)se=N[fe],X?oe&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,se.width,se.height,Me,L,se.data):n.texImage2D(t.TEXTURE_2D,fe,K,se.width,se.height,0,Me,L,se.data);y.generateMipmaps=!1}else X?(Z&&n.texStorage2D(t.TEXTURE_2D,Se,K,re.width,re.height),oe&&Ke(y,re,Me,L)):n.texImage2D(t.TEXTURE_2D,0,K,re.width,re.height,0,Me,L,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){X&&Z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,K,N[0].width,N[0].height,re.depth);for(let fe=0,Ae=N.length;fe<Ae;fe++)if(se=N[fe],y.format!==Fi)if(Me!==null)if(X){if(oe)if(y.layerUpdates.size>0){const Fe=U0(se.width,se.height,y.format,y.type);for(const we of y.layerUpdates){const qe=se.data.subarray(we*Fe/se.data.BYTES_PER_ELEMENT,(we+1)*Fe/se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,we,se.width,se.height,1,Me,qe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,se.width,se.height,re.depth,Me,se.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,fe,K,se.width,se.height,re.depth,0,se.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?oe&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,se.width,se.height,re.depth,Me,L,se.data):n.texImage3D(t.TEXTURE_2D_ARRAY,fe,K,se.width,se.height,re.depth,0,Me,L,se.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{X&&Z&&n.texStorage2D(t.TEXTURE_2D,Se,K,N[0].width,N[0].height);for(let fe=0,Ae=N.length;fe<Ae;fe++)se=N[fe],y.format!==Fi?Me!==null?X?oe&&n.compressedTexSubImage2D(t.TEXTURE_2D,fe,0,0,se.width,se.height,Me,se.data):n.compressedTexImage2D(t.TEXTURE_2D,fe,K,se.width,se.height,0,se.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?oe&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,se.width,se.height,Me,L,se.data):n.texImage2D(t.TEXTURE_2D,fe,K,se.width,se.height,0,Me,L,se.data)}else if(y.isDataArrayTexture)if(X){if(Z&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,K,re.width,re.height,re.depth),oe)if(y.layerUpdates.size>0){const fe=U0(re.width,re.height,y.format,y.type);for(const Ae of y.layerUpdates){const Fe=re.data.subarray(Ae*fe/re.data.BYTES_PER_ELEMENT,(Ae+1)*fe/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ae,re.width,re.height,1,Me,L,Fe)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Me,L,re.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,K,re.width,re.height,re.depth,0,Me,L,re.data);else if(y.isData3DTexture)X?(Z&&n.texStorage3D(t.TEXTURE_3D,Se,K,re.width,re.height,re.depth),oe&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Me,L,re.data)):n.texImage3D(t.TEXTURE_3D,0,K,re.width,re.height,re.depth,0,Me,L,re.data);else if(y.isFramebufferTexture){if(Z)if(X)n.texStorage2D(t.TEXTURE_2D,Se,K,re.width,re.height);else{let fe=re.width,Ae=re.height;for(let Fe=0;Fe<Se;Fe++)n.texImage2D(t.TEXTURE_2D,Fe,K,fe,Ae,0,Me,L,null),fe>>=1,Ae>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in t){const fe=t.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),re.parentNode!==fe){fe.appendChild(re),d.add(y),fe.onpaint=Ae=>{const Fe=Ae.changedElements;for(const we of d)Fe.includes(we.image)&&(we.needsUpdate=!0)},fe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,re);else{const Fe=t.RGBA,we=t.RGBA,qe=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Fe,we,qe,re)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(N.length>0){if(X&&Z){const fe=pe(N[0]);n.texStorage2D(t.TEXTURE_2D,Se,K,fe.width,fe.height)}for(let fe=0,Ae=N.length;fe<Ae;fe++)se=N[fe],X?oe&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,Me,L,se):n.texImage2D(t.TEXTURE_2D,fe,K,Me,L,se);y.generateMipmaps=!1}else if(X){if(Z){const fe=pe(re);n.texStorage2D(t.TEXTURE_2D,Se,K,fe.width,fe.height)}oe&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Me,L,re)}else n.texImage2D(t.TEXTURE_2D,0,K,Me,L,re);M(y)&&y.mipmapsAutoUpdate===!0&&S(ce),me.__version=_e.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function je(E,y,O){if(y.image.length!==6)return;const ce=Ne(E,y),le=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+O);const _e=i.get(le);if(le.version!==_e.__version||ce===!0){n.activeTexture(t.TEXTURE0+O);const me=ht.getPrimaries(ht.workingColorSpace),ne=y.colorSpace===Sr?null:ht.getPrimaries(y.colorSpace),re=y.colorSpace===Sr||me===ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const Me=y.isCompressedTexture||y.image[0].isCompressedTexture,L=y.image[0]&&y.image[0].isDataTexture,K=[];for(let we=0;we<6;we++)!Me&&!L?K[we]=v(y.image[we],!0,r.maxCubemapSize):K[we]=L?y.image[we].image:y.image[we],K[we]=ue(y,K[we]);const se=K[0],N=s.convert(y.format,y.colorSpace),X=s.convert(y.type);let Z=b(y.internalFormat,N,X,y.normalized,y.colorSpace);const oe=y.isVideoTexture!==!0,Se=_e.__version===void 0||ce===!0,fe=le.dataReady;let Ae=w(y,se);We(t.TEXTURE_CUBE_MAP,y);let Fe;if(y.isDepthTexture){if(Z=_(y.format===Ar,y.type),Se)if(oe)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Z,se.width,se.height);else for(let we=0;we<6;we++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Z,se.width,se.height,0,N,X,null)}else if(Me){oe&&Se&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,Z,se.width,se.height);for(let we=0;we<6;we++){Fe=K[we].mipmaps;for(let qe=0;qe<Fe.length;qe++){const et=Fe[qe];y.format!==Fi?N!==null?oe?fe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe,0,0,et.width,et.height,N,et.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe,Z,et.width,et.height,0,et.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe,0,0,et.width,et.height,N,X,et.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe,Z,et.width,et.height,0,N,X,et.data)}}}else{if(Fe=y.mipmaps,oe&&Se){Fe.length>0&&Ae++;const we=pe(K[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,Z,we.width,we.height)}for(let we=0;we<6;we++)if(L){oe?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,K[we].width,K[we].height,N,X,K[we].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Z,K[we].width,K[we].height,0,N,X,K[we].data);for(let qe=0;qe<Fe.length;qe++){const Dt=Fe[qe].image[we].image;oe?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe+1,0,0,Dt.width,Dt.height,N,X,Dt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe+1,Z,Dt.width,Dt.height,0,N,X,Dt.data)}}else{oe?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,N,X,K[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Z,N,X,K[we]);for(let qe=0;qe<Fe.length;qe++){const et=Fe[qe];oe?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe+1,0,0,N,X,et.image[we]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+we,qe+1,Z,N,X,et.image[we])}}}M(y)&&y.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),_e.__version=le.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ut(E,y,O,ce,le,_e){const me=s.convert(O.format,O.colorSpace),ne=s.convert(O.type),re=b(O.internalFormat,me,ne,O.normalized,O.colorSpace),Me=i.get(y),L=i.get(O);if(L.__renderTarget=y,!Me.__hasExternalTextures){const K=Math.max(1,y.width>>_e),se=Math.max(1,y.height>>_e);le===t.TEXTURE_3D||le===t.TEXTURE_2D_ARRAY?n.texImage3D(le,_e,re,K,se,y.depth,0,me,ne,null):n.texImage2D(le,_e,re,K,se,0,me,ne,null)}n.bindFramebuffer(t.FRAMEBUFFER,E),j(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,le,L.__webglTexture,0,Y(y)):(le===t.TEXTURE_2D||le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ce,le,L.__webglTexture,_e),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Lt(E,y,O){if(t.bindRenderbuffer(t.RENDERBUFFER,E),y.depthBuffer){const ce=y.depthTexture,le=ce&&ce.isDepthTexture?ce.type:null,_e=_(y.stencilBuffer,le),me=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;j(y)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Y(y),_e,y.width,y.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,Y(y),_e,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,_e,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,me,t.RENDERBUFFER,E)}else{const ce=y.textures;for(let le=0;le<ce.length;le++){const _e=ce[le],me=s.convert(_e.format,_e.colorSpace),ne=s.convert(_e.type),re=b(_e.internalFormat,me,ne,_e.normalized,_e.colorSpace);j(y)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Y(y),re,y.width,y.height):O?t.renderbufferStorageMultisample(t.RENDERBUFFER,Y(y),re,y.width,y.height):t.renderbufferStorage(t.RENDERBUFFER,re,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function xt(E,y,O){const ce=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(y.depthTexture);le.__renderTarget=y;const _e=ce?y.depthTexture.image[0]:y.depthTexture.image;(!le.__webglTexture||_e.width!==y.width||_e.height!==y.height)&&(_e.width=y.width,_e.height=y.height,y.depthTexture.needsUpdate=!0),ce?ee(y.depthTexture,0):ve(y.depthTexture,0);const me=le.__webglTexture,ne=Y(y),re=ce?t.TEXTURE_CUBE_MAP_POSITIVE_X+O:t.TEXTURE_2D,Me=y.depthTexture.format===Ar?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(y.depthTexture.format===Or)j(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Me,re,me,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,Me,re,me,0);else if(y.depthTexture.format===Ar)j(y)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Me,re,me,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,Me,re,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(E){const y=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){const ce=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ce){const le=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ce.removeEventListener("dispose",le)};ce.addEventListener("dispose",le),y.__depthDisposeCallback=le}y.__boundDepthTexture=ce}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let ce=0;ce<6;ce++)xt(y.__webglFramebuffer[ce],E,ce);else E.texture.mipmaps.length>0?xt(y.__webglFramebuffer[0],E,0):xt(y.__webglFramebuffer,E,0);else if(O){y.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[ce]),y.__webglDepthbuffer[ce]===void 0)y.__webglDepthbuffer[ce]=t.createRenderbuffer(),Lt(y.__webglDepthbuffer[ce],E,!1);else{const le=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer[ce];t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,_e)}}else if(E.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),Lt(y.__webglDepthbuffer,E,!1);else{const le=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,le,t.RENDERBUFFER,_e)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Xe(E,y,O){const ce=i.get(E);y!==void 0&&ut(ce.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),O!==void 0&&lt(E)}function rt(E){const y=E.texture,O=i.get(E),ce=i.get(y);E.addEventListener("dispose",I),P(E);const le=E.textures,_e=E.isWebGLCubeRenderTarget===!0,me=le.length>1;if(me||(ce.__webglTexture===void 0&&(ce.__webglTexture=t.createTexture()),ce.__version=y.version,a.memory.textures++),_e){O.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0){O.__webglFramebuffer[ne]=[];for(let re=0;re<y.mipmaps.length;re++)O.__webglFramebuffer[ne][re]=t.createFramebuffer()}else O.__webglFramebuffer[ne]=t.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ne=0;ne<y.mipmaps.length;ne++)O.__webglFramebuffer[ne]=t.createFramebuffer()}else O.__webglFramebuffer=t.createFramebuffer();if(me)for(let ne=0,re=le.length;ne<re;ne++){const Me=i.get(le[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=t.createTexture(),a.memory.textures++)}if(E.samples>0&&j(E)===!1){O.__webglMultisampledFramebuffer=t.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ne=0;ne<le.length;ne++){const re=le[ne];O.__webglColorRenderbuffer[ne]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,O.__webglColorRenderbuffer[ne]);const Me=s.convert(re.format,re.colorSpace),L=s.convert(re.type),K=b(re.internalFormat,Me,L,re.normalized,re.colorSpace,E.isXRRenderTarget===!0),se=Y(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,se,K,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.RENDERBUFFER,O.__webglColorRenderbuffer[ne])}t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=t.createRenderbuffer(),Lt(O.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(_e){n.bindTexture(t.TEXTURE_CUBE_MAP,ce.__webglTexture),We(t.TEXTURE_CUBE_MAP,y);for(let ne=0;ne<6;ne++)if(y.mipmaps.length>0)for(let re=0;re<y.mipmaps.length;re++)ut(O.__webglFramebuffer[ne][re],E,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,re);else ut(O.__webglFramebuffer[ne],E,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(y)?S(t.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}else if(me){for(let ne=0,re=le.length;ne<re;ne++){const Me=le[ne],L=i.get(Me);let K=t.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(K,L.__webglTexture),We(K,Me),ut(O.__webglFramebuffer,E,Me,t.COLOR_ATTACHMENT0+ne,K,0),M(Me)&&S(K)}n.unbindTexture()}else{let ne=t.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ne=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ne,ce.__webglTexture),We(ne,y),y.mipmaps.length>0)for(let re=0;re<y.mipmaps.length;re++)ut(O.__webglFramebuffer[re],E,y,t.COLOR_ATTACHMENT0,ne,re);else ut(O.__webglFramebuffer,E,y,t.COLOR_ATTACHMENT0,ne,0);M(y)?S(ne):y.mipmaps.length>0&&t.texParameteri(ne,t.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}E.depthBuffer&&lt(E)}function B(E){const y=E.textures;for(let O=0,ce=y.length;O<ce;O++){const le=y[O];if(M(le)&&le.mipmapsAutoUpdate===!0){const _e=A(E),me=i.get(le).__webglTexture;n.bindTexture(_e,me),S(_e),n.unbindTexture()}}}const bt=[];function Ze(E){if(E.samples>0){if(j(E)===!1){const y=E.textures,O=E.width,ce=E.height;let le=t.COLOR_BUFFER_BIT;const _e=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=i.get(E),ne=y.length>1;if(ne)for(let Me=0;Me<y.length;Me++)n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Me,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Me,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Me=0;Me<y.length;Me++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(le|=t.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(le|=t.STENCIL_BUFFER_BIT)),ne){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,me.__webglColorRenderbuffer[Me]);const L=i.get(y[Me]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,L,0)}t.blitFramebuffer(0,0,O,ce,0,0,O,ce,le,t.NEAREST),c===!0&&(bt.length=0,bt.push(t.COLOR_ATTACHMENT0+Me),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&bt.push(_e),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,bt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<y.length;Me++){n.bindFramebuffer(t.FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Me,t.RENDERBUFFER,me.__webglColorRenderbuffer[Me]);const L=i.get(y[Me]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Me,t.TEXTURE_2D,L,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){const y=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function Y(E){return Math.min(r.maxSamples,E.samples)}function j(E){const y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ye(E){const y=a.render.frame;f.get(E)!==y&&(f.set(E,y),E.update())}function ue(E,y){const O=E.colorSpace,ce=E.format,le=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==zc&&O!==Sr&&(ht.getTransfer(O)===wt?(ce!==Fi||le!==Qn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",O)),y}function pe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=W,this.getTextureUnits=ie,this.setTextureUnits=he,this.setTexture2D=ve,this.setTexture2DArray=de,this.setTexture3D=z,this.setTextureCube=ee,this.rebindTextures=Xe,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=j,this.dispose=q}function n2(t,e){function n(i,r=Sr){let s;const a=ht.getTransfer(r);if(i===Qn)return t.UNSIGNED_BYTE;if(i===_p)return t.UNSIGNED_SHORT_4_4_4_4;if(i===xp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===k_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===B_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===O_)return t.BYTE;if(i===z_)return t.SHORT;if(i===bo)return t.UNSIGNED_SHORT;if(i===vp)return t.INT;if(i===Bi)return t.UNSIGNED_INT;if(i===Ti)return t.FLOAT;if(i===In)return t.HALF_FLOAT;if(i===H_)return t.ALPHA;if(i===G_)return t.RGB;if(i===Fi)return t.RGBA;if(i===Or)return t.DEPTH_COMPONENT;if(i===Ar)return t.DEPTH_STENCIL;if(i===yp)return t.RED;if(i===Mp)return t.RED_INTEGER;if(i===ps)return t.RG;if(i===Sp)return t.RG_INTEGER;if(i===wp)return t.RGBA_INTEGER;if(i===ic||i===rc||i===sc||i===ac)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ic)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ic)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ac)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dh||i===Ih||i===Nh||i===Uh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Dh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ih)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fh||i===Oh||i===zh||i===kh||i===Bh||i===Uc||i===Hh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fh||i===Oh)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===kh)return s.COMPRESSED_R11_EAC;if(i===Bh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Uc)return s.COMPRESSED_RG11_EAC;if(i===Hh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gh||i===Vh||i===Wh||i===Xh||i===qh||i===Yh||i===$h||i===Kh||i===Zh||i===Qh||i===Jh||i===jh||i===ed||i===td)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$h)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jh)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ed)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===td)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nd||i===id||i===rd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===nd)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===id)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sd||i===ad||i===Fc||i===od)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===sd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ad)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===od)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ha?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const i2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r2=`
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

}`;class s2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new tx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Ln({vertexShader:i2,fragmentShader:r2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ue(new os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class a2 extends vs{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,f=null,d=null,h=null,g=null,x=null;const p=typeof XRWebGLBinding<"u",m=new s2,u={},v=n.getContextAttributes();let M=null,S=null;const A=[],b=[],_=new $e;let w=null,P=null;const R=new kn;R.viewport=new Ft;const C=new kn;C.viewport=new Ft;const I=[R,C],U=new g1;let D=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ve=A[ae];return ve===void 0&&(ve=new Ju,A[ae]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ae){let ve=A[ae];return ve===void 0&&(ve=new Ju,A[ae]=ve),ve.getGripSpace()},this.getHand=function(ae){let ve=A[ae];return ve===void 0&&(ve=new Ju,A[ae]=ve),ve.getHandSpace()};function J(ae){const ve=b.indexOf(ae.inputSource);if(ve===-1)return;const de=A[ve];de!==void 0&&(de.update(ae.inputSource,ae.frame,l||a),de.dispatchEvent({type:ae.type,data:ae.inputSource}))}function G(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",V);for(let ae=0;ae<A.length;ae++){const ve=b[ae];ve!==null&&(b[ae]=null,A[ae].disconnect(ve))}D=null,q=null,m.reset();for(const ae in u)delete u[ae];if(e.setRenderTarget(M),g=null,h=null,d=null,r=null,S=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),P!==null){const ae=P.camera;ae.fov=P.fov,ae.zoom=P.zoom,ae.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){s=ae,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return d===null&&p&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",G),r.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,z=null,ee=null;v.depth&&(ee=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,de=v.stencil?Ar:Or,z=v.stencil?ha:Bi);const xe={colorFormat:n.RGBA8,depthFormat:ee,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(xe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Nn(h.textureWidth,h.textureHeight,{format:Fi,type:Qn,depthTexture:new da(h.textureWidth,h.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,n,de),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new Nn(g.framebufferWidth,g.framebufferHeight,{format:Fi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(ae){for(let ve=0;ve<ae.removed.length;ve++){const de=ae.removed[ve],z=b.indexOf(de);z>=0&&(b[z]=null,A[z].disconnect(de))}for(let ve=0;ve<ae.added.length;ve++){const de=ae.added[ve];let z=b.indexOf(de);if(z===-1){for(let xe=0;xe<A.length;xe++)if(xe>=b.length){b.push(de),z=xe;break}else if(b[xe]===null){b[xe]=de,z=xe;break}if(z===-1)break}const ee=A[z];ee&&ee.connect(de)}}function k(ae,ve){ve===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ve.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let ve=ae.near,de=ae.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(de=m.depthFar)),U.near=C.near=R.near=ve,U.far=C.far=R.far=de,(D!==U.near||q!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,q=U.far),U.layers.mask=ae.layers.mask|6,R.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;const z=ae.parent,ee=U.cameras;k(U,z);for(let xe=0;xe<ee.length;xe++)k(ee[xe],z);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&ae.isPerspectiveCamera&&(P={camera:ae,fov:ae.fov,zoom:ae.zoom}),W(ae,U,z)};function W(ae,ve,de){de===null?ae.matrix.copy(ve.matrixWorld):(ae.matrix.copy(de.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(ve.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(ve.projectionMatrix),ae.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Hc*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&g===null))return c},this.setFoveation=function(ae){c=ae,h!==null&&(h.fixedFoveation=ae),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ae)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ae){return u[ae]};let ie=null;function he(ae,ve){if(f=ve.getViewerPose(l||a),x=ve,f!==null){const de=f.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let z=!1;de.length!==U.cameras.length&&(U.cameras.length=0,z=!0);for(let Pe=0;Pe<de.length;Pe++){const We=de[Pe];let Ne=null;if(g!==null)Ne=g.getViewport(We);else{const Ke=d.getViewSubImage(h,We);Ne=Ke.viewport,Pe===0&&(e.setRenderTargetTextures(S,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(S))}let Ge=I[Pe];Ge===void 0&&(Ge=new kn,Ge.layers.enable(Pe),Ge.viewport=new Ft,I[Pe]=Ge),Ge.matrix.fromArray(We.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(We.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Pe===0&&(U.matrix.copy(Ge.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),z===!0&&U.cameras.push(Ge)}const ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){d=i.getBinding();const Pe=d.getDepthInformation(de[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,r.renderState)}if(ee&&ee.includes("camera-access")&&p){e.state.unbindTexture(),d=i.getBinding();for(let Pe=0;Pe<de.length;Pe++){const We=de[Pe].camera;if(We){let Ne=u[We];Ne||(Ne=new tx,u[We]=Ne);const Ge=d.getCameraImage(We);Ne.sourceTexture=Ge}}}}for(let de=0;de<A.length;de++){const z=b[de],ee=A[de];z!==null&&ee!==void 0&&ee.update(z,ve,l||a)}ie&&ie(ae,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),x=null}const Ee=new ax;Ee.setAnimationLoop(he),this.setAnimationLoop=function(ae){ie=ae},this.dispose=function(){}}}const o2=new Et,gx=new nt;gx.set(-1,0,0,0,1,0,0,0,1);function l2(t,e){function n(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,nx(t)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,v,M,S){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?s(m,u):u.isMeshLambertMaterial?(s(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(s(m,u),d(m,u)):u.isMeshPhongMaterial?(s(m,u),f(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(s(m,u),h(m,u),u.isMeshPhysicalMaterial&&g(m,u,S)):u.isMeshMatcapMaterial?(s(m,u),x(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),p(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,v,M):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,n(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===dn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,n(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===dn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,n(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,n(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const v=e.get(u),M=v.envMap,S=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(o2.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gx),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,v,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=M*.5,u.map&&(m.map.value=u.map,n(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,n(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,n(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function f(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function h(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function g(m,u,v){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,n(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===dn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function p(m,u){const v=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function c2(t,e,n,i){let r={},s={};function a(v,M){const S=M.program;i.uniformBlockBinding(v,S,r[v.id])}function o(v,M){let S=r[v.id];S===void 0&&(x(v),S=c(v),r[v.id]=S,v.addEventListener("dispose",m));const A=M.program;i.updateUBOMapping(v,A);const b=e.render.frame;s[v.id]!==b&&(l(v),s[v.id]=b)}function c(v){const M=t.createBuffer(),S=v.__size,A=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,S,A),t.bindBuffer(t.UNIFORM_BUFFER,null),M}function l(v){const M=r[v.id],S=v.uniforms,A=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let b=0,_=S.length;b<_;b++){const w=S[b];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)f(w[P],b,P,A);else f(w,b,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(v,M,S,A){if(h(v,M,S,A)===!0){const b=v.__offset,_=v.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){const R=_[P],C=p(R,!0);d(R,v.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,b,v.__data)}}function d(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function h(v,M,S,A){const b=v.value,_=M+"_"+S;if(Array.isArray(b)){A[_]===void 0&&(A[_]=[]);const w=A[_];let P=!1;for(let R=0;R<b.length;R++)g(b[R],w,R)===!0&&(P=!0);return P}return g(b,A,_)}function g(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{const A=M[S];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function x(v){const M=v.uniforms;let S=0;const A=16;for(let _=0,w=M.length;_<w;_++){const P=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,C=P.length;R<C;R++){const I=P[R],U=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(M[_])||Array.isArray(I.value);let q=S;for(let G=0,V=U.length;G<V;G++){const k=U[G],W=p(k,D),ie=S%A,he=ie%W.boundary,Ee=ie+he;S+=he,Ee!==0&&A-Ee<W.storage&&(S+=A-Ee),G===0&&(q=S),S+=W.storage}const J=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new J((S-q)/Float32Array.BYTES_PER_ELEMENT),I.__offset=q}}const b=S%A;return b>0&&(S+=A-b),v.__size=S,v.__cache={},this}function p(v,M){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){const M=v.target;M.removeEventListener("dispose",m),t.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function u(){for(const v in r)t.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:u}}const u2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function f2(){return Di===null&&(Di=new J_(u2,16,16,ps,In),Di.name="DFG_LUT",Di.minFilter=Hn,Di.magFilter=Hn,Di.wrapS=er,Di.wrapT=er,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class h2{constructor(e={}){const{canvas:n=bS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:g=Qn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const p=g,m=new Set([wp,Sp,Mp]),u=new Set([Qn,Bi,bo,ha,_p,xp]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let A=null,b=null;const _=[],w=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let C=!1,I=null,U=null,D=null,q=null;this._outputColorSpace=Kn;let J=0,G=0,V=null,k=-1,W=null;const ie=new Ft,he=new Ft;let Ee=null;const ae=new Qe(0);let ve=0,de=n.width,z=n.height,ee=1,xe=null,Ve=null;const Pe=new Ft(0,0,de,z),We=new Ft(0,0,de,z);let Ne=!1;const Ge=new Co,Ke=new Cp;let _t=!1,je=!1;const ut=new Et,Lt=new H,xt=new Ft,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function rt(){return V===null?ee:1}let B=i;function bt(T,F){return n.getContext(T,F)}let Ze,Y,j,ye,ue,pe,E,y,O,ce,le,_e,me,ne,re,Me,L,K,se,N,X,Z,oe;try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${lp}`),n.addEventListener("webglcontextlost",Ae,!1),n.addEventListener("webglcontextrestored",Fe,!1),n.addEventListener("webglcontextcreationerror",we,!1),B===null){const F="webgl2";if(B=bt(F,T),B===null)throw bt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(T){throw n.removeEventListener("webglcontextlost",Ae,!1),n.removeEventListener("webglcontextrestored",Fe,!1),n.removeEventListener("webglcontextcreationerror",we,!1),Mt("WebGLRenderer: "+T.message),T}function Se(){Ze=new mT(B),Ze.init(),X=new n2(B,Ze),Y=new rT(B,Ze,e,X),j=new e2(B,Ze),Y.reversedDepthBuffer&&h&&j.buffers.depth.setReversed(!0),U=B.createFramebuffer(),D=B.createFramebuffer(),q=B.createFramebuffer(),ye=new _T(B),ue=new BA,pe=new t2(B,Ze,j,ue,Y,X,ye),E=new pT(R),y=new y1(B),Z=new nT(B,y),O=new gT(B,y,ye,Z),ce=new yT(B,O,y,Z,ye),K=new xT(B,Y,pe),re=new sT(ue),le=new kA(R,E,Ze,Y,Z,re),_e=new l2(R,ue),me=new GA,ne=new $A(Ze),L=new tT(R,E,j,ce,x,c),Me=new jA(R,ce,Y),oe=new c2(B,ye,Y,j),se=new iT(B,Ze,ye),N=new vT(B,Ze,ye),ye.programs=le.programs,R.capabilities=Y,R.extensions=Ze,R.properties=ue,R.renderLists=me,R.shadowMap=Me,R.state=j,R.info=ye}p!==Qn&&(P=new ST(p,n.width,n.height,o,r,s));const fe=new a2(R,B);this.xr=fe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=Ze.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ze.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(T){T!==void 0&&(ee=T,this.setSize(de,z,!1))},this.getSize=function(T){return T.set(de,z)},this.setSize=function(T,F,te=!0){if(fe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}de=T,z=F,n.width=Math.floor(T*ee),n.height=Math.floor(F*ee),te===!0&&(n.style.width=T+"px",n.style.height=F+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(de*ee,z*ee).floor()},this.setDrawingBufferSize=function(T,F,te){de=T,z=F,ee=te,n.width=Math.floor(T*te),n.height=Math.floor(F*te),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(p===Qn){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(Pe)},this.setViewport=function(T,F,te,$){T.isVector4?Pe.set(T.x,T.y,T.z,T.w):Pe.set(T,F,te,$),j.viewport(ie.copy(Pe).multiplyScalar(rt()).round())},this.getScissor=function(T){return T.copy(We)},this.setScissor=function(T,F,te,$){T.isVector4?We.set(T.x,T.y,T.z,T.w):We.set(T,F,te,$),j.scissor(he.copy(We).multiplyScalar(rt()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(T){j.setScissorTest(Ne=T)},this.setOpaqueSort=function(T){xe=T},this.setTransparentSort=function(T){Ve=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,te=!0){let $=0;if(T){let Q=!1;if(V!==null){const Re=V.texture.format;Q=m.has(Re)}if(Q){const Re=V.texture.type,ze=u.has(Re),be=L.getClearColor(),Ce=L.getClearAlpha(),ke=be.r,tt=be.g,Oe=be.b;ze?(v[0]=ke,v[1]=tt,v[2]=Oe,v[3]=Ce,B.clearBufferuiv(B.COLOR,0,v)):(M[0]=ke,M[1]=tt,M[2]=Oe,M[3]=Ce,B.clearBufferiv(B.COLOR,0,M))}else $|=B.COLOR_BUFFER_BIT}F&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){n.removeEventListener("webglcontextlost",Ae,!1),n.removeEventListener("webglcontextrestored",Fe,!1),n.removeEventListener("webglcontextcreationerror",we,!1),L.dispose(),me.dispose(),ne.dispose(),pe.dispose(),ue.dispose(),E.dispose(),ce.dispose(),O.dispose(),Z.dispose(),oe.dispose(),le.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",on),fe.removeEventListener("sessionend",An),en.stop()};function Ae(T){T.preventDefault(),s0("WebGLRenderer: Context Lost."),C=!0}function Fe(){s0("WebGLRenderer: Context Restored."),C=!1;const T=ye.autoReset,F=Me.enabled,te=Me.autoUpdate,$=Me.needsUpdate,Q=Me.type;Se(),ye.autoReset=T,Me.enabled=F,Me.autoUpdate=te,Me.needsUpdate=$,Me.type=Q}function we(T){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qe(T){const F=T.target;F.removeEventListener("dispose",qe),et(F)}function et(T){Dt(T),ue.remove(T)}function Dt(T){const F=ue.get(T).programs;F!==void 0&&(F.forEach(function(te){le.releaseProgram(te)}),T.isShaderMaterial&&le.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,te,$,Q,Re){F===null&&(F=lt);const ze=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,be=ge(T,F,te,$,Q);j.setMaterial($,ze);let Ce=te.index,ke=1;if($.wireframe===!0){if(Ce=O.getWireframeAttribute(te),Ce===void 0)return;ke=2}const tt=te.drawRange,Oe=te.attributes.position;let Ie=tt.start*ke,ot=(tt.start+tt.count)*ke;Re!==null&&(Ie=Math.max(Ie,Re.start*ke),ot=Math.min(ot,(Re.start+Re.count)*ke)),Ce!==null?(Ie=Math.max(Ie,0),ot=Math.min(ot,Ce.count)):Oe!=null&&(Ie=Math.max(Ie,0),ot=Math.min(ot,Oe.count));const mt=ot-Ie;if(mt<0||mt===1/0)return;Z.setup(Q,$,be,te,Ce);let ft,it=se;if(Ce!==null&&(ft=y.get(Ce),it=N,it.setIndex(ft)),Q.isMesh)$.wireframe===!0?(j.setLineWidth($.wireframeLinewidth*rt()),it.setMode(B.LINES)):it.setMode(B.TRIANGLES);else if(Q.isLine){let gn=$.linewidth;gn===void 0&&(gn=1),j.setLineWidth(gn*rt()),Q.isLineSegments?it.setMode(B.LINES):Q.isLineLoop?it.setMode(B.LINE_LOOP):it.setMode(B.LINE_STRIP)}else Q.isPoints?it.setMode(B.POINTS):Q.isSprite&&it.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))it.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const gn=Q._multiDrawStarts,He=Q._multiDrawCounts,bn=Q._multiDrawCount,yt=Ce?y.get(Ce).bytesPerElement:1,qr=ue.get($).currentProgram.getUniforms();for(let vn=0;vn<bn;vn++)qr.setValue(B,"_gl_DrawID",vn),it.render(gn[vn]/yt,He[vn])}else if(Q.isInstancedMesh)it.renderInstances(Ie,mt,Q.count);else if(te.isInstancedBufferGeometry){const gn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,He=Math.min(te.instanceCount,gn);it.renderInstances(Ie,mt,He)}else it.render(Ie,mt)};function Wt(T,F,te,$){I!==null&&T.isNodeMaterial&&I.setObject($,T),_t===!0&&re.setState(T,te,!1),T.transparent===!0&&T.side===Zn&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,Wr(T,F,$),T.side=ds,T.needsUpdate=!0,Wr(T,F,$),T.side=Zn):Wr(T,F,$)}this.compile=function(T,F,te=null){te===null&&(te=T),I!==null&&I.renderStart(T,F,te),b=ne.get(te),b.init(F),w.push(b),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(F.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),T!==te&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(F.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),je=this.localClippingEnabled,_t=re.init(this.clippingPlanes,je),_t===!0&&re.setGlobalState(this.clippingPlanes,F),I!==null&&Me.render(b.state.shadowsArray,te,F);const $=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Re=Q.material;if(Re)if(Array.isArray(Re))for(let ze=0;ze<Re.length;ze++){const be=Re[ze];Wt(be,te,F,Q),$.add(be)}else Wt(Re,te,F,Q),$.add(Re)}),b=w.pop(),I!==null&&I.renderEnd(),$},this.compileAsync=function(T,F,te=null){const $=this.compile(T,F,te);return new Promise(Q=>{function Re(){if($.forEach(function(ze){const Ce=ue.get(ze).currentProgram;(Ce===void 0||Ce.isReady())&&$.delete(ze)}),$.size===0){Q(T);return}setTimeout(Re,10)}Ze.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let ii=null;function ri(T){ii&&ii(T)}function on(){en.stop()}function An(){en.start()}const en=new ax;en.setAnimationLoop(ri),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(T){ii=T,fe.setAnimationLoop(T),T===null?en.stop():en.start()},fe.addEventListener("sessionstart",on),fe.addEventListener("sessionend",An),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(T,F);const te=fe.enabled===!0&&fe.isPresenting===!0,$=P!==null&&(V===null||te)&&P.begin(R,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(F),F=fe.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,V),b=ne.get(T,w.length),b.init(F),b.state.textureUnits=pe.getTextureUnits(),w.push(b),ut.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ke.setFromArrayCamera(F):Ge.setFromProjectionMatrix(ut,Ai,F.reversedDepth),je=this.localClippingEnabled,_t=re.init(this.clippingPlanes,je),A=me.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){const ze=R.xr.getDepthSensingMesh();ze!==null&&mn(ze,F,-1/0,R.sortObjects)}mn(T,F,0,R.sortObjects),A.finish(),I!==null&&I.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(xe,Ve),Xe=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Xe&&L.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),_t===!0&&re.beginShadows();const Q=b.state.shadowsArray;if(Me.render(Q,T,F),_t===!0&&re.endShadows(),($&&P.hasRenderPass())===!1){const ze=A.opaque,be=A.transmissive;if(b.setupLights(),F.isArrayCamera){const Ce=F.cameras;if(be.length>0)for(let ke=0,tt=Ce.length;ke<tt;ke++){const Oe=Ce[ke];si(ze,be,T,Oe)}Xe&&L.render(T);for(let ke=0,tt=Ce.length;ke<tt;ke++){const Oe=Ce[ke];ln(A,T,Oe,Oe.viewport)}}else be.length>0&&si(ze,be,T,F),Xe&&L.render(T),ln(A,T,F)}V!==null&&G===0&&(pe.updateMultisampleRenderTarget(V),pe.updateRenderTargetMipmap(V)),$&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),Z.resetDefaultState(),k=-1,W=null,w.pop(),w.length>0?(b=w[w.length-1],pe.setTextureUnits(b.state.textureUnits),_t===!0&&re.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,I!==null&&I.renderEnd()};function mn(T,F,te,$){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)te=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){const ze=F.isArrayCamera?Ke:Ge;if(!T.frustumCulled||T.intersectsFrustum(ze)){$&&xt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ut);const be=ce.update(T),Ce=T.material;Ce.visible&&A.push(T,be,Ce,te,xt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){const ze=F.isArrayCamera?Ke:Ge;if(!T.frustumCulled||T.intersectsFrustum(ze)){const be=ce.update(T),Ce=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),xt.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),xt.copy(be.boundingSphere.center)),xt.applyMatrix4(T.matrixWorld).applyMatrix4(ut)),Array.isArray(Ce)){const ke=be.groups;for(let tt=0,Oe=ke.length;tt<Oe;tt++){const Ie=ke[tt],ot=Ce[Ie.materialIndex];ot&&ot.visible&&A.push(T,be,ot,te,xt.z,Ie,F)}}else Ce.visible&&A.push(T,be,Ce,te,xt.z,null,F)}}}const Re=T.children;for(let ze=0,be=Re.length;ze<be;ze++)mn(Re[ze],F,te,$)}function ln(T,F,te,$){const{opaque:Q,transmissive:Re,transparent:ze}=T;b.setupLightsView(te),_t===!0&&re.setGlobalState(R.clippingPlanes,te),$&&j.viewport(ie.copy($)),Q.length>0&&Vr(Q,F,te),Re.length>0&&Vr(Re,F,te),ze.length>0&&Vr(ze,F,te),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function si(T,F,te,$){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){const Ie=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new Nn(1,1,{generateMipmaps:!0,type:Ie?In:Qn,minFilter:Tr,samples:Math.max(4,Y.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const Re=b.state.transmissionRenderTarget[$.id],ze=$.viewport||ie;Re.setSize(ze.z*R.transmissionResolutionScale,ze.w*R.transmissionResolutionScale);const be=R.getRenderTarget(),Ce=R.getActiveCubeFace(),ke=R.getActiveMipmapLevel();R.setRenderTarget(Re),R.getClearColor(ae),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),Xe&&L.render(te);const tt=R.toneMapping;R.toneMapping=nr;const Oe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),_t===!0&&re.setGlobalState(R.clippingPlanes,$),Vr(T,te,$),pe.updateMultisampleRenderTarget(Re),pe.updateRenderTargetMipmap(Re),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let ot=0,mt=F.length;ot<mt;ot++){const ft=F[ot],{object:it,geometry:gn,material:He,group:bn}=ft;if(He.side===Zn&&it.layers.test($.layers)){const yt=He.side;He.side=dn,He.needsUpdate=!0,Go(it,te,$,gn,He,bn),He.side=yt,He.needsUpdate=!0,Ie=!0}}Ie===!0&&(pe.updateMultisampleRenderTarget(Re),pe.updateRenderTargetMipmap(Re))}R.setRenderTarget(be,Ce,ke),R.setClearColor(ae,ve),Oe!==void 0&&($.viewport=Oe),R.toneMapping=tt}function Vr(T,F,te){const $=F.isScene===!0?F.overrideMaterial:null;for(let Q=0,Re=T.length;Q<Re;Q++){const ze=T[Q],{object:be,geometry:Ce,group:ke}=ze;let tt=ze.material;tt.allowOverride===!0&&$!==null&&(tt=$),be.layers.test(te.layers)&&Go(be,F,te,Ce,tt,ke)}}function Go(T,F,te,$,Q,Re){I!==null&&Q.isNodeMaterial&&I.setObject(T,Q),T.onBeforeRender(R,F,te,$,Q,Re),T.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(R,F,te,$,T,Re),Q.transparent===!0&&Q.side===Zn&&Q.forceSinglePass===!1?(Q.side=dn,Q.needsUpdate=!0,R.renderBufferDirect(te,F,$,Q,T,Re),Q.side=ds,Q.needsUpdate=!0,R.renderBufferDirect(te,F,$,Q,T,Re),Q.side=Zn):R.renderBufferDirect(te,F,$,Q,T,Re),T.onAfterRender(R,F,te,$,Q,Re)}function Sa(T){let F=0;for(const te of T)te.texture!==null&&F++;return F}function Wr(T,F,te){F.isScene!==!0&&(F=lt);const $=ue.get(T),Q=b.state.lights,Re=b.state.shadowsArray,ze=Q.state.version,be=le.getParameters(T,Q.state,Re,F,te,b.state.lightProbeGridArray),Ce=le.getProgramCacheKey(be);let ke=$.programs;$.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,$.fog=F.fog;const tt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;$.envMap=E.get(T.envMap||$.environment,tt),$.envMapRotation=$.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,ke===void 0&&(T.addEventListener("dispose",qe),ke=new Map,$.programs=ke,$.programVariants=new Map);let Oe=ke.get(Ce);if(Oe!==void 0){if($.currentProgram===Oe&&$.lightsStateVersion===ze)return Xr(T,be),Oe}else be.uniforms=le.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,te,be),T.onBeforeCompile(be,R),Oe=le.acquireProgram(be,Ce),ke.set(Ce,Oe),$.uniforms=be.uniforms;const Ie=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ie.clippingPlanes=re.uniform),Xr(T,be),$.needsLights=st(T),$.lightsStateVersion=ze,$.needsLights&&(Ie.ambientLightColor.value=Q.state.ambient,Ie.lightProbe.value=Q.state.probe,Ie.sunLights.value=Q.state.sun,Ie.sunLightShadows.value=Q.state.sunShadow,Ie.directionalLights.value=Q.state.directional,Ie.directionalLightShadows.value=Q.state.directionalShadow,Ie.spotLights.value=Q.state.spot,Ie.spotLightShadows.value=Q.state.spotShadow,Ie.rectAreaLights.value=Q.state.rectArea,Ie.ltc_1.value=Q.state.rectAreaLTC1,Ie.ltc_2.value=Q.state.rectAreaLTC2,Ie.pointLights.value=Q.state.point,Ie.pointLightShadows.value=Q.state.pointShadow,Ie.hemisphereLights.value=Q.state.hemi,Ie.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ie.sunShadowCascade.value=Q.state.sunShadowCascade,Ie.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ie.spotLightMatrix.value=Q.state.spotLightMatrix,Ie.spotLightMap.value=Q.state.spotLightMap,Ie.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=Sa(b.state.lightProbeGridArray),$.currentProgram=Oe,$.uniformsList=null,Oe}function du(T,F,te,$,Q){const Re=ue.get(T),ze=Re.currentProgram.id+","+$+","+Q;let be=Re.programVariants.get(ze);return be===void 0?(be=Wr(T,F,te),Re.programVariants.set(ze,be)):(Re.currentProgram=be,Re.uniformsList=null,Re.outputColorSpace=$,Re.toneMapping=Q),be}function Vo(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=cc.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Xr(T,F){const te=ue.get(T);te.outputColorSpace=F.outputColorSpace,te.batching=F.batching,te.batchingColor=F.batchingColor,te.instancing=F.instancing,te.instancingColor=F.instancingColor,te.instancingMorph=F.instancingMorph,te.skinning=F.skinning,te.morphTargets=F.morphTargets,te.morphNormals=F.morphNormals,te.morphColors=F.morphColors,te.morphTargetsCount=F.morphTargetsCount,te.numClippingPlanes=F.numClippingPlanes,te.numIntersection=F.numClipIntersection,te.vertexAlphas=F.vertexAlphas,te.vertexTangents=F.vertexTangents,te.toneMapping=F.toneMapping}function ge(T,F,te,$,Q){F.isScene!==!0&&(F=lt),pe.resetTextureUnits();const Re=F.fog,ze=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?F.environment:null,be=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ht.workingColorSpace,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,ke=E.get($.envMap||ze,Ce),tt=$.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Oe=!!te.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ie=!!te.morphAttributes.position,ot=!!te.morphAttributes.normal,mt=!!te.morphAttributes.color;let ft=nr;$.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ft=R.toneMapping);const it=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,gn=it!==void 0?it.length:0,He=ue.get($),bn=b.state.lights;if(_t===!0&&(je===!0||T!==W)){const Nt=T===W&&$.id===k;re.setState($,T,Nt)}let yt=!1,qr=!1;$.version===He.__version?He.needsLights&&He.lightsStateVersion!==bn.state.version||Q.isBatchedMesh&&He.batching===!1||!Q.isBatchedMesh&&He.batching===!0||Q.isBatchedMesh&&He.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&He.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&He.instancing===!1||!Q.isInstancedMesh&&He.instancing===!0||Q.isSkinnedMesh&&He.skinning===!1||!Q.isSkinnedMesh&&He.skinning===!0||Q.isInstancedMesh&&He.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&He.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&He.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&He.instancingMorph===!1&&Q.morphTexture!==null||He.envMap!==ke||$.fog===!0&&He.fog!==Re||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==re.numPlanes||He.numIntersection!==re.numIntersection)||He.vertexAlphas!==tt||He.vertexTangents!==Oe||He.morphTargets!==Ie||He.morphNormals!==ot||He.morphColors!==mt||He.morphTargetsCount!==gn||He.numLightProbeGrids!==Sa(b.state.lightProbeGridArray)?yt=!0:(He.outputColorSpace!==be||He.toneMapping!==ft)&&(qr=!0):(yt=!0,He.__version=$.version);let vn=He.currentProgram;(yt===!0||qr===!0)&&(vn=qr===!0?du($,F,Q,be,ft):Wr($,F,Q),I&&$.isNodeMaterial&&I.onUpdateProgram($,vn,He));let Wo=!1,cr=!1,Yr=!1;const gt=vn.getUniforms(),cn=He.uniforms;if(j.useProgram(vn.program)&&(Wo=!0,cr=!0,Yr=!0),$.id!==k&&(k=$.id,cr=!0),Wo||W!==T){j.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),gt.setValue(B,"projectionMatrix",T.projectionMatrix),gt.setValue(B,"viewMatrix",T.matrixWorldInverse);const tn=gt.map.cameraPosition;tn!==void 0&&tn.setValue(B,Lt.setFromMatrixPosition(T.matrixWorld)),Y.logarithmicDepthBuffer&&gt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&gt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,cr=!0,Yr=!0)}if(He.needsLights&&(bn.state.sunShadowMap.length>0&&gt.setValue(B,"sunShadowMap",bn.state.sunShadowMap,pe),bn.state.directionalShadowMap.length>0&&gt.setValue(B,"directionalShadowMap",bn.state.directionalShadowMap,pe),bn.state.spotShadowMap.length>0&&gt.setValue(B,"spotShadowMap",bn.state.spotShadowMap,pe),bn.state.pointShadowMap.length>0&&gt.setValue(B,"pointShadowMap",bn.state.pointShadowMap,pe)),Q.isSkinnedMesh){gt.setOptional(B,Q,"bindMatrix"),gt.setOptional(B,Q,"bindMatrixInverse");const Nt=Q.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),gt.setValue(B,"boneTexture",Nt.boneTexture,pe))}Q.isBatchedMesh&&(gt.setOptional(B,Q,"batchingTexture"),gt.setValue(B,"batchingTexture",Q._matricesTexture,pe),gt.setOptional(B,Q,"batchingIdTexture"),gt.setValue(B,"batchingIdTexture",Q._indirectTexture,pe),gt.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&gt.setValue(B,"batchingColorTexture",Q._colorsTexture,pe));const pi=te.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&K.update(Q,te,vn),(cr||He.receiveShadow!==Q.receiveShadow)&&(He.receiveShadow=Q.receiveShadow,gt.setValue(B,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&F.environment!==null&&(cn.envMapIntensity.value=F.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=f2()),cr){if(gt.setValue(B,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&Ye(cn,Yr),Re&&$.fog===!0&&_e.refreshFogUniforms(cn,Re),_e.refreshMaterialUniforms(cn,$,ee,z,b.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){const Nt=S;let tn=0;for(const Wi of b.state.lightProbeGridArray)Wi.texture!==null&&(Nt.textures[tn]=Wi.texture,Nt.min[tn]=Wi.boundingBox.min,Nt.max[tn]=Wi.boundingBox.max,Nt.resolution[tn]=Wi.resolution,tn++);for(const Wi in Nt)Nt[Wi].length=tn;cn.probesSH.value=Nt.textures,cn.probesMin.value=Nt.min,cn.probesMax.value=Nt.max,cn.probesResolution.value=Nt.resolution}cc.upload(B,Vo(He),cn,pe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(cc.upload(B,Vo(He),cn,pe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&gt.setValue(B,"center",Q.center),gt.setValue(B,"modelViewMatrix",Q.modelViewMatrix),gt.setValue(B,"normalMatrix",Q.normalMatrix),gt.setValue(B,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){const Nt=$.uniformsGroups;for(let tn=0,Wi=Nt.length;tn<Wi;tn++){const Vp=Nt[tn];oe.update(Vp,vn),oe.bind(Vp,vn)}}return vn}function Ye(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function st(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,F,te){const $=ue.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ue.get(T.texture).__webglTexture=F,ue.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:te,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const te=ue.get(T);te.__webglFramebuffer=F,te.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,te=0){V=T,J=F,G=te;let $=null,Q=!1,Re=!1;if(T){const be=ue.get(T);if(be.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(B.FRAMEBUFFER,be.__webglFramebuffer),ie.copy(T.viewport),he.copy(T.scissor),Ee=T.scissorTest,j.viewport(ie),j.scissor(he),j.setScissorTest(Ee),k=-1;return}else if(be.__webglFramebuffer===void 0)pe.setupRenderTarget(T);else if(be.__hasExternalTextures)pe.rebindTextures(T,ue.get(T.texture).__webglTexture,ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const tt=T.depthTexture;if(be.__boundDepthTexture!==tt){if(tt!==null&&ue.has(tt)&&(T.width!==tt.image.width||T.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(T)}}const Ce=T.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Re=!0);const ke=ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[F])?$=ke[F][te]:$=ke[F],Q=!0):T.samples>0&&pe.useMultisampledRTT(T)===!1?$=ue.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?$=ke[te]:$=ke,ie.copy(T.viewport),he.copy(T.scissor),Ee=T.scissorTest}else ie.copy(Pe).multiplyScalar(ee).floor(),he.copy(We).multiplyScalar(ee).floor(),Ee=Ne;if(te!==0&&($=U),j.bindFramebuffer(B.FRAMEBUFFER,$)&&j.drawBuffers(T,$),j.viewport(ie),j.scissor(he),j.setScissorTest(Ee),Q){const be=ue.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,te)}else if(Re){const be=F;for(let Ce=0;Ce<T.textures.length;Ce++){const ke=ue.get(T.textures[Ce]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ce,ke.__webglTexture,te,be)}}else if(T!==null&&te!==0){const be=ue.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,be.__webglTexture,te)}k=-1};function pt(T){const F=ue.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Y.textureFormatReadable(T.format),F.__typeReadable=Y.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,te,$,Q,Re,ze,be=0){if(!(T&&T.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Ce=Ce[ze],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){j.bindFramebuffer(B.FRAMEBUFFER,Ce);try{const ke=T.textures[be],tt=ke.format,Oe=ke.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);const Ie=pt(ke);if(Ie.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-$&&te>=0&&te<=T.height-Q&&B.readPixels(F,te,$,Q,X.convert(tt),X.convert(Oe),Re)}finally{const ke=V!==null?ue.get(V).__webglFramebuffer:null;j.bindFramebuffer(B.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(T,F,te,$,Q,Re,ze,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Ce=Ce[ze],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(F>=0&&F<=T.width-$&&te>=0&&te<=T.height-Q){j.bindFramebuffer(B.FRAMEBUFFER,Ce);const ke=T.textures[be],tt=ke.format,Oe=ke.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);const Ie=pt(ke);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ot=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ot),B.bufferData(B.PIXEL_PACK_BUFFER,Re.byteLength,B.STREAM_READ),B.readPixels(F,te,$,Q,X.convert(tt),X.convert(Oe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const mt=V!==null?ue.get(V).__webglFramebuffer:null;j.bindFramebuffer(B.FRAMEBUFFER,mt);const ft=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await RS(B,ft,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ot),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Re),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ot),B.deleteSync(ft),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,te=0){const $=Math.pow(2,-te),Q=Math.floor(T.image.width*$),Re=Math.floor(T.image.height*$),ze=F!==null?F.x:0,be=F!==null?F.y:0;pe.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,te,0,0,ze,be,Q,Re),j.unbindTexture()},this.copyTextureToTexture=function(T,F,te=null,$=null,Q=0,Re=0){let ze,be,Ce,ke,tt,Oe,Ie,ot,mt;const ft=T.isCompressedTexture?T.mipmaps[Re]:T.image;if(te!==null)ze=te.max.x-te.min.x,be=te.max.y-te.min.y,Ce=te.isBox3?te.max.z-te.min.z:1,ke=te.min.x,tt=te.min.y,Oe=te.isBox3?te.min.z:0;else{const gt=Math.pow(2,-Q);ze=Math.floor(ft.width*gt),be=Math.floor(ft.height*gt),T.isDataArrayTexture?Ce=ft.depth:T.isData3DTexture?Ce=Math.floor(ft.depth*gt):Ce=1,ke=0,tt=0,Oe=0}$!==null?(Ie=$.x,ot=$.y,mt=$.z):(Ie=0,ot=0,mt=0);const it=X.convert(F.format),gn=X.convert(F.type);let He;F.isData3DTexture?(pe.setTexture3D(F,0),He=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(pe.setTexture2DArray(F,0),He=B.TEXTURE_2D_ARRAY):(pe.setTexture2D(F,0),He=B.TEXTURE_2D),j.activeTexture(B.TEXTURE0),j.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),j.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),j.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);const bn=j.getParameter(B.UNPACK_ROW_LENGTH),yt=j.getParameter(B.UNPACK_IMAGE_HEIGHT),qr=j.getParameter(B.UNPACK_SKIP_PIXELS),vn=j.getParameter(B.UNPACK_SKIP_ROWS),Wo=j.getParameter(B.UNPACK_SKIP_IMAGES);j.pixelStorei(B.UNPACK_ROW_LENGTH,ft.width),j.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ft.height),j.pixelStorei(B.UNPACK_SKIP_PIXELS,ke),j.pixelStorei(B.UNPACK_SKIP_ROWS,tt),j.pixelStorei(B.UNPACK_SKIP_IMAGES,Oe);const cr=T.isDataArrayTexture||T.isData3DTexture,Yr=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const gt=ue.get(T),cn=ue.get(F),pi=ue.get(gt.__renderTarget),Nt=ue.get(cn.__renderTarget);j.bindFramebuffer(B.READ_FRAMEBUFFER,pi.__webglFramebuffer),j.bindFramebuffer(B.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let tn=0;tn<Ce;tn++)cr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ue.get(T).__webglTexture,Q,Oe+tn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ue.get(F).__webglTexture,Re,mt+tn)),B.blitFramebuffer(ke,tt,ke+ze,tt+be,Ie,ot,Ie+ze,ot+be,B.DEPTH_BUFFER_BIT,B.NEAREST);j.bindFramebuffer(B.READ_FRAMEBUFFER,null),j.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||T.isRenderTargetTexture||ue.has(T)){const gt=ue.get(T),cn=ue.get(F);j.bindFramebuffer(B.READ_FRAMEBUFFER,D),j.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let pi=0;pi<Ce;pi++)cr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gt.__webglTexture,Q,Oe+pi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,Q),Yr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,cn.__webglTexture,Re,mt+pi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,cn.__webglTexture,Re),Q!==0?B.blitFramebuffer(ke,tt,ke+ze,tt+be,Ie,ot,Ie+ze,ot+be,B.COLOR_BUFFER_BIT,B.NEAREST):Yr?B.copyTexSubImage3D(He,Re,Ie,ot,mt+pi,ke,tt,ze,be):B.copyTexSubImage2D(He,Re,Ie,ot,ke,tt,ze,be);j.bindFramebuffer(B.READ_FRAMEBUFFER,null),j.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Yr?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(He,Re,Ie,ot,mt,ze,be,Ce,it,gn,ft.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(He,Re,Ie,ot,mt,ze,be,Ce,it,ft.data):B.texSubImage3D(He,Re,Ie,ot,mt,ze,be,Ce,it,gn,ft):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Re,Ie,ot,ze,be,it,gn,ft.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Re,Ie,ot,ft.width,ft.height,it,ft.data):B.texSubImage2D(B.TEXTURE_2D,Re,Ie,ot,ze,be,it,gn,ft);j.pixelStorei(B.UNPACK_ROW_LENGTH,bn),j.pixelStorei(B.UNPACK_IMAGE_HEIGHT,yt),j.pixelStorei(B.UNPACK_SKIP_PIXELS,qr),j.pixelStorei(B.UNPACK_SKIP_ROWS,vn),j.pixelStorei(B.UNPACK_SKIP_IMAGES,Wo),Re===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(He),j.unbindTexture()},this.initRenderTarget=function(T){ue.get(T).__webglFramebuffer===void 0&&pe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?pe.setTextureCube(T,0):T.isData3DTexture?pe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?pe.setTexture2DArray(T,0):pe.setTexture2D(T,0),j.unbindTexture()},this.resetState=function(){J=0,G=0,V=null,j.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),n.unpackColorSpace=ht._getUnpackColorSpace()}}const uc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ma{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const d2=new Up(-1,1,1,-1,0,1);class p2 extends Kt{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}}const m2=new p2;class Op{constructor(e){this._mesh=new Ue(m2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,d2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class g2 extends Ma{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Ln?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Io.clone(e.uniforms),this.material=new Ln({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Op(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ig extends Ma{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class v2 extends Ma{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class _2{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new $e);this._width=i.width,this._height=i.height,n=new Nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new g2(uc),this.copyPass.material.blending=as,this.timer=new v1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ig!==void 0&&(a instanceof ig?i=!0:a instanceof v2&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new $e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class x2 extends Ma{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Qe}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const y2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ma extends Ma{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new $e(e.x,e.y):new $e(256,256),this.clearColor=new Qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Nn(s,a,{type:In,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new Nn(s,a,{type:In,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Nn(s,a,{type:In,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),a=Math.round(a/2)}const o=y2;this.highPassUniforms=Io.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ln({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new $e(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Io.clone(uc.uniforms),this.blendMaterial=new Ln({uniforms:this.copyUniforms,vertexShader:uc.vertexShader,fragmentShader:uc.fragmentShader,premultipliedAlpha:!0,blending:ki,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Qe,this._oldClearAlpha=1,this._basic=new Gt,this._fsQuad=new Op(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new $e(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=ma.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=ma.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let a=0;a<e;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=n[a],c=a+1<e?n[a+1]:0,l=o+c;r.push((a*o+(a+1)*c)/l),s.push(l)}return new Ln({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new $e(.5,.5)},direction:{value:new $e(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ln({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}ma.BlurDirectionX=new $e(1,0);ma.BlurDirectionY=new $e(0,1);const Ul={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class M2 extends Ma{constructor(){super(),this.isOutputPass=!0,this.uniforms=Io.clone(Ul.uniforms),this.material=new ix({name:Ul.name,uniforms:this.uniforms,vertexShader:Ul.vertexShader,fragmentShader:Ul.fragmentShader}),this._fsQuad=new Op(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const S2=[[0,3,7,12],[-4,0,3,8],[-2,2,5,10],[-5,-2,2,7]],w2=[0,-4,-2,-5],E2=110,On=t=>E2*Math.pow(2,t/12);function T2(t){const e=t.audio.ctx,n=t.audio.out,i=e.createGain();i.gain.value=.9,i.connect(n);const r=e.createBuffer(1,e.sampleRate*2,e.sampleRate),s=r.getChannelData(0);for(let de=0;de<s.length;de+=1)s[de]=Math.random()*2-1;const a=()=>{const de=e.createBufferSource();return de.buffer=r,de.loop=!0,de.start(),de},o=a(),c=e.createBiquadFilter();c.type="highpass",c.frequency.value=900;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=6e3;const f=e.createGain();f.gain.value=.16,o.connect(c).connect(l).connect(f).connect(i);const d=a(),h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=220;const g=e.createGain();g.gain.value=.22,d.connect(h).connect(g).connect(i);const x=a(),p=e.createBiquadFilter();p.type="bandpass",p.frequency.value=500,p.Q.value=.7;const m=e.createGain();m.gain.value=0,x.connect(p).connect(m).connect(i);const u=e.createOscillator();u.type="sawtooth",u.frequency.value=96;const v=e.createOscillator();v.type="sawtooth",v.frequency.value=97.5;const M=e.createBiquadFilter();M.type="lowpass",M.frequency.value=700;const S=e.createGain();S.gain.value=0,u.connect(M),v.connect(M),M.connect(S).connect(i),u.start(),v.start();const A=e.createOscillator();A.type="square",A.frequency.value=880;const b=e.createGain();b.gain.value=0;const _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=2400,A.connect(_).connect(b).connect(i),A.start();const w=a(),P=e.createBiquadFilter();P.type="bandpass",P.frequency.value=1800,P.Q.value=6;const R=e.createOscillator();R.type="triangle",R.frequency.value=600;const C=e.createGain();C.gain.value=0,w.connect(P).connect(C);const I=e.createGain();I.gain.value=.15,R.connect(I).connect(C),C.connect(i),R.start();const U=e.createGain();U.gain.value=.5;const D=e.createBiquadFilter();D.type="lowpass",D.frequency.value=1400,U.connect(D).connect(i);const q=e.createDelay(1);q.delayTime.value=.45;const J=e.createGain();J.gain.value=.32,q.connect(J).connect(q),q.connect(D);const G=e.createGain();G.gain.value=.35,G.connect(q);let V=0;const k=60/96/4;let W=e.currentTime+.1,ie=0;const he=(de,z,ee,xe,Ve,Pe,We=.01)=>{const Ne=e.createOscillator();Ne.type=xe,Ne.frequency.value=de;const Ge=e.createGain();Ge.gain.setValueAtTime(0,z),Ge.gain.linearRampToValueAtTime(Ve,z+We),Ge.gain.exponentialRampToValueAtTime(1e-4,z+ee),Ne.connect(Ge).connect(Pe),Ne.start(z),Ne.stop(z+ee+.05)},Ee=(de,z,ee,xe,Ve,Pe,We=1)=>{const Ne=e.createBufferSource();Ne.buffer=r;const Ge=e.createBiquadFilter();Ge.type=ee,Ge.frequency.value=xe,Ge.Q.value=We;const Ke=e.createGain();Ke.gain.setValueAtTime(Ve,de),Ke.gain.exponentialRampToValueAtTime(1e-4,de+z),Ne.connect(Ge).connect(Ke).connect(Pe),Ne.start(de,Math.random()*1.5),Ne.stop(de+z+.05)},ae=()=>{for(;W<e.currentTime+.2;){const de=W,z=ie%16,ee=Math.floor(ie/16)%4,xe=S2[ee];if(z===0)for(const Ve of xe)he(On(Ve+12),de,k*16,"sawtooth",.018,U,.8),he(On(Ve+12)*1.004,de,k*16,"sawtooth",.014,G,.8);(z%2===0||V>.5&&z%4===3)&&he(On(w2[ee]-12),de,k*1.6,"triangle",z%8===0?.22:.13,U),(z===0||z===8||V>.35&&z===11)&&Ee(de,.16,"lowpass",140,.5,U),V>.2&&z%2===1&&Ee(de,.04,"highpass",7e3,.05+V*.06,U),(z===6||z===14)&&Ee(de,.12,"bandpass",1800,.08+V*.08,G,2),z%3===0&&he(On(xe[ie/3%4|0]+24),de,.3,"square",.012+V*.012,G),W+=k,ie+=1}};return{play:de=>{const z=e.currentTime+.005;switch(de){case"jump":Ee(z,.15,"bandpass",900,.25,i,1.5),he(220,z,.12,"sine",.08,i);break;case"land":Ee(z,.18,"lowpass",500,.5,i),Ee(z,.08,"highpass",3e3,.1,i);break;case"step":Ee(z,.06,"bandpass",1200+Math.random()*600,.09,i,2);break;case"vault":Ee(z,.2,"bandpass",600,.35,i,1),he(330,z,.15,"triangle",.08,i);break;case"sprint":Ee(z,.3,"bandpass",1400,.12,i,.8);break;case"zip":he(1400,z,.15,"square",.05,i),Ee(z,.25,"highpass",4e3,.2,i);break;case"crack":for(let ee=0;ee<3;ee+=1)Ee(z+ee*.03,.05,"highpass",5e3+Math.random()*3e3,.25,i,3);break;case"shatter":for(let ee=0;ee<12;ee+=1)he(2500+Math.random()*4e3,z+Math.random()*.3,.2+Math.random()*.3,"sine",.05,i);Ee(z,.6,"highpass",2500,.6,i),Ee(z,.4,"lowpass",300,.4,i);break;case"pickup":[0,4,7,12].forEach((ee,xe)=>he(On(ee+24),z+xe*.06,.4,"triangle",.12,i));break;case"deliver":[0,7,12,16,19].forEach((ee,xe)=>he(On(ee+24),z+xe*.08,.9,"triangle",.13,i)),[0,7,12].forEach(ee=>he(On(ee+12),z,1.4,"sawtooth",.04,G,.05));break;case"steal":[12,8,3,-1].forEach((ee,xe)=>he(On(ee+12),z+xe*.09,.3,"sawtooth",.08,i));break;case"spotted":he(1320,z,.12,"square",.08,i),he(1760,z+.14,.2,"square",.08,i);break;case"lost":he(880,z,.15,"sine",.07,i),he(660,z+.15,.25,"sine",.06,i);break;case"zap":{const ee=e.createOscillator();ee.type="sawtooth",ee.frequency.setValueAtTime(2400,z),ee.frequency.exponentialRampToValueAtTime(80,z+.35);const xe=e.createGain();xe.gain.setValueAtTime(.25,z),xe.gain.exponentialRampToValueAtTime(.001,z+.4),ee.connect(xe).connect(i),ee.start(z),ee.stop(z+.45),Ee(z,.3,"highpass",3e3,.4,i);break}case"fall":{const ee=e.createOscillator();ee.type="sine",ee.frequency.setValueAtTime(700,z),ee.frequency.exponentialRampToValueAtTime(90,z+.8);const xe=e.createGain();xe.gain.setValueAtTime(.18,z),xe.gain.exponentialRampToValueAtTime(.001,z+.9),ee.connect(xe).connect(i),ee.start(z),ee.stop(z+1),Ee(z+.75,.4,"lowpass",200,.7,i);break}case"siren":{const ee=e.createOscillator();ee.type="sawtooth";const xe=e.createGain(),Ve=e.createBiquadFilter();Ve.type="lowpass",Ve.frequency.value=1600;for(let Pe=0;Pe<4;Pe+=1)ee.frequency.setValueAtTime(420,z+Pe*1.2),ee.frequency.linearRampToValueAtTime(760,z+Pe*1.2+.6),ee.frequency.linearRampToValueAtTime(420,z+Pe*1.2+1.2);xe.gain.setValueAtTime(0,z),xe.gain.linearRampToValueAtTime(.12,z+.3),xe.gain.setValueAtTime(.12,z+4.2),xe.gain.linearRampToValueAtTime(0,z+4.8),ee.connect(Ve).connect(xe).connect(i),ee.start(z),ee.stop(z+5);break}case"tick":he(2e3,z,.05,"square",.04,i);break;case"flare":Ee(z,.35,"bandpass",2400,.25,i,1.2),he(600,z,.2,"sine",.05,i);break;case"ignite":Ee(z,.9,"highpass",2500,.35,i),Ee(z,.25,"lowpass",300,.5,i);break;case"lure":[0,-3,-7].forEach((ee,xe)=>he(On(ee+36),z+xe*.07,.25,"square",.035,i));break;case"dazzle":he(1760,z,.4,"sawtooth",.04,i),he(1244,z+.05,.5,"sawtooth",.04,i),Ee(z,.3,"highpass",5e3,.2,i);break;case"flow":he(On(24+[0,3,7,10,12][Math.floor(Math.random()*5)]),z,.35,"triangle",.08,i),he(On(36),z+.05,.25,"sine",.04,i);break;case"cache":[0,7,12].forEach((ee,xe)=>he(On(ee+19),z+xe*.05,.3,"triangle",.1,i));break;case"hunt":he(440,z,.5,"sawtooth",.07,i),he(415,z+.25,.6,"sawtooth",.07,i),Ee(z,.4,"lowpass",200,.4,i);break;case"shove":Ee(z,.18,"lowpass",400,.6,i),he(160,z,.15,"triangle",.12,i);break;case"empty":he(300,z,.08,"square",.04,i),he(220,z+.09,.1,"square",.04,i);break;case"thunder":Ee(z+.2,3,"lowpass",160,.9,i),Ee(z+.1,1.2,"lowpass",600,.25,i);break;case"win":[0,4,7,11,12,16].forEach((ee,xe)=>he(On(ee+12),z+xe*.12,1.6,"triangle",.12,i));break;case"lose":[7,3,0,-5].forEach((ee,xe)=>he(On(ee),z+xe*.25,1.2,"sawtooth",.07,i));break}},update(de,z){V+=(z.tension-V)*Math.min(1,de),ae();const ee=e.currentTime;S.gain.setTargetAtTime(z.drone*.07,ee,.1),u.frequency.setTargetAtTime(96+z.threat*40,ee,.2),v.frequency.setTargetAtTime(97.5+z.threat*42,ee,.2);const xe=z.threat>.55&&Math.sin(ee*(8+z.threat*18))>.6?.03:0;b.gain.setTargetAtTime(xe,ee,.01),C.gain.setTargetAtTime(z.zip*.25,ee,.05),P.frequency.setTargetAtTime(1200+z.zip*2400,ee,.1),R.frequency.setTargetAtTime(400+z.zip*900,ee,.1),m.gain.setTargetAtTime(z.speed*.1+z.zip*.12,ee,.2),p.frequency.setTargetAtTime(400+z.speed*500,ee,.2),D.frequency.setTargetAtTime(1e3+V*2600,ee,.5)}}}function Fl(t,e,n){const i=new $t,r=new Ue(new Po(e,t*.5-e,4,8),n);r.position.y=-t*.25,r.castShadow=!0,i.add(r);const s=new $t;s.position.y=-t*.5;const a=new Ue(new Po(e*.9,t*.5-e,4,8),n);return a.position.y=-t*.25,a.castShadow=!0,s.add(a),i.add(s),{pivot:i,lower:s}}function vx(t,e,n){const i=new $t,r=new $t;i.add(r);const s=new Tt({color:t,roughness:.35,metalness:.1,envMapIntensity:2}),a=new Tt({color:e,emissive:e,emissiveIntensity:1.6,roughness:.4}),o=new Tt({color:1382172,roughness:.7}),c=new Tt({color:0,emissive:n,emissiveIntensity:2.2}),l=new Tt({color:2763312,emissive:0,emissiveIntensity:1,roughness:.6}),f=new $t;f.position.y=.95,r.add(f);const d=new Ue(new Po(.22,.42,4,10),s);d.position.y=.33,d.castShadow=!0,f.add(d);const h=new Ue(new qt(.46,.05,.3),a);h.position.y=.2,f.add(h);const g=new $t;g.position.y=.78,f.add(g);const x=new Ue(new ci(.17,14,10),o);x.castShadow=!0,g.add(x);const p=new Ue(new qt(.26,.05,.08),c);p.position.set(0,0,.14),g.add(p);const m=new Ue(new qt(.42,.32,.18),l);m.position.set(0,.28,-.26),m.castShadow=!0,f.add(m);const u=new Ue(new Ip(.25,.025,6,16),o);u.position.set(0,.35,0),u.rotation.set(0,Math.PI/2,.7),f.add(u);const v=Fl(.62,.065,s),M=Fl(.62,.065,s);v.pivot.position.set(.28,.55,0),M.pivot.position.set(-.28,.55,0),f.add(v.pivot,M.pivot);const S=Fl(.9,.085,o),A=Fl(.9,.085,o);S.pivot.position.set(.12,0,0),A.pivot.position.set(-.12,0,0),f.add(S.pivot,A.pivot);for(const w of[S,A]){const P=new Ue(new qt(.13,.08,.26),a);P.position.set(0,-.47,.05),w.lower.add(P)}let b=0,_=0;return{group:i,bag:l,update(w,P){const R=Math.min(1.4,P.speed);b+=w*(4+R*8);const C=Math.sin(b),I=Math.cos(b);if(_+=((P.hang?0:R*.22)-_)*Math.min(1,w*8),r.rotation.x=_,P.hang)v.pivot.rotation.set(Math.PI,0,-.15),M.pivot.rotation.set(Math.PI,0,.15),v.lower.rotation.x=0,M.lower.rotation.x=0,S.pivot.rotation.x=.5+C*.1,A.pivot.rotation.x=.3-C*.1,S.lower.rotation.x=.6,A.lower.rotation.x=.5,f.position.y=.95;else if(P.vault>0){const U=P.vault;v.pivot.rotation.set(-2.4+U*1.6,0,0),M.pivot.rotation.set(-2.4+U*1.6,0,0),v.lower.rotation.x=-.3,M.lower.rotation.x=-.3,S.pivot.rotation.x=-1.2*(1-U),A.pivot.rotation.x=-.6*(1-U),S.lower.rotation.x=1.4*(1-U),A.lower.rotation.x=1,f.position.y=.85}else if(P.air)v.pivot.rotation.set(-1,0,.3),M.pivot.rotation.set(.6,0,-.3),v.lower.rotation.x=-.6,M.lower.rotation.x=-.4,S.pivot.rotation.x=-.9,A.pivot.rotation.x=.4,S.lower.rotation.x=1.3,A.lower.rotation.x=.6,f.position.y=.95;else{const U=.15+R*.75;v.pivot.rotation.set(C*U,0,.12),M.pivot.rotation.set(-C*U,0,-.12),v.lower.rotation.x=-.4-R*.8,M.lower.rotation.x=-.4-R*.8,S.pivot.rotation.x=-C*U,A.pivot.rotation.x=C*U,S.lower.rotation.x=Math.max(0,I)*R*1.4+.05,A.lower.rotation.x=Math.max(0,-I)*R*1.4+.05,f.position.y=.95-R*.06+Math.abs(I)*R*.07+(R<.05?Math.sin(P.time*2)*.01:0)}g.rotation.x=-_*.6,P.carrying?(l.emissive.setRGB(1,.55,.12),l.emissiveIntensity=1.2+Math.sin(P.time*5)*.4):l.emissive.setRGB(0,0,0),s.emissive.setRGB(P.hurt*.8,0,0)}}}function hu(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Wc(t,e,n,i){const r=new Float32Array(t*t),s=hu(i);let a=.5,o=0,c=e;for(let l=0;l<n;l+=1){const f=new Float32Array(c*c);for(let h=0;h<f.length;h+=1)f[h]=s();const d=t/c;for(let h=0;h<t;h+=1){const g=h/d,x=Math.floor(g)%c,p=(x+1)%c;let m=g-Math.floor(g);m=m*m*(3-2*m);for(let u=0;u<t;u+=1){const v=u/d,M=Math.floor(v)%c,S=(M+1)%c;let A=v-Math.floor(v);A=A*A*(3-2*A);const b=f[x*c+M],_=f[x*c+S],w=f[p*c+M],P=f[p*c+S];r[h*t+u]+=a*(b+(_-b)*A+(w-b)*m+(b-_-w+P)*A*m)}}o+=a,a*=.5,c*=2}for(let l=0;l<r.length;l+=1)r[l]/=o;return r}function Gi(t){const e=t.getContext("2d");if(!e)throw new Error("2d context unavailable");return e}function Vi(t,e){const n=new s1(t);return n.wrapS=Ao,n.wrapT=Ao,n.anisotropy=4,e&&(n.colorSpace=Kn),n.needsUpdate=!0,n}function Ol(t,e,n,i){const a=hu(e),o=t.canvas2d(256,512),c=t.canvas2d(256,512),l=Gi(o),f=Gi(c),d=Wc(128,32,4,e),h=l.createImageData(256,512);for(let p=0;p<512;p+=1)for(let m=0;m<256;m+=1){const u=d[(p>>2)%128*128+(m>>1)%128],v=.85+.15*Math.sin(m*.7+u*6),M=(p*256+m)*4;h.data[M]=n[0]*(.7+u*.5)*v,h.data[M+1]=n[1]*(.7+u*.5)*v,h.data[M+2]=n[2]*(.7+u*.5)*v,h.data[M+3]=255}l.putImageData(h,0,0),f.fillStyle="#000",f.fillRect(0,0,256,512);const g=8,x=4;for(let p=0;p<g;p+=1){for(let m=0;m<x;m+=1){const u=m*64+10,v=p*64+14,M=44,S=36;if(l.fillStyle="#07090e",l.fillRect(u-2,v-2,M+4,S+4),a()<.36){const b=i[Math.floor(a()*i.length)];if(l.fillStyle=b,l.fillRect(u,v,M,S),f.fillStyle=b,f.globalAlpha=.55+a()*.45,f.fillRect(u,v,M,S),f.globalAlpha=1,a()<.4){l.fillStyle="rgba(0,0,0,0.45)",f.fillStyle="rgba(0,0,0,0.6)";const _=S*(.3+a()*.5);l.fillRect(u,v,M,_),f.fillRect(u,v,M,_)}}else l.fillStyle=a()<.5?"#10151f":"#0b0f17",l.fillRect(u,v,M,S),l.fillStyle="rgba(120,150,200,0.08)",l.fillRect(u,v,M,S*.35)}l.fillStyle="rgba(0,0,0,0.35)",l.fillRect(0,p*64+56,256,4)}return{map:Vi(o,!0),glow:Vi(c,!0)}}function A2(t,e){const i=t.canvas2d(256,256),r=t.canvas2d(256,256),s=Gi(i),a=Gi(r),o=Wc(256,64,5,e),c=Wc(256,96,3,e+7),l=s.createImageData(256,256),f=a.createImageData(256,256);for(let d=0;d<256*256;d+=1){const h=o[d],g=Math.max(0,Math.min(1,(c[d]-.56)*7)),x=d%256%64<2||Math.floor(d/256)%96<2?.6:1,p=(28+h*34)*x*(1-g*.45);l.data[d*4]=p*.92,l.data[d*4+1]=p*.95,l.data[d*4+2]=p*1.08,l.data[d*4+3]=255;const m=(.62+h*.3)*(1-g*.85);f.data[d*4]=m*255,f.data[d*4+1]=m*255,f.data[d*4+2]=m*255,f.data[d*4+3]=255}return s.putImageData(l,0,0),a.putImageData(f,0,0),{map:Vi(i,!0),rough:Vi(r,!1)}}function b2(t,e){const i=t.canvas2d(256,256),r=t.canvas2d(256,256),s=Gi(i),a=Gi(r),o=Wc(256,32,4,e),c=s.createImageData(256,256),l=a.createImageData(256,256);for(let f=0;f<256*256;f+=1){const d=14+o[f]*22;c.data[f*4]=d,c.data[f*4+1]=d,c.data[f*4+2]=d*1.15,c.data[f*4+3]=255;const h=.25+o[f]*.4;l.data[f*4]=h*255,l.data[f*4+1]=h*255,l.data[f*4+2]=h*255,l.data[f*4+3]=255}s.putImageData(c,0,0),a.putImageData(l,0,0),s.fillStyle="rgba(220,200,120,0.55)";for(let f=0;f<256;f+=32)s.fillRect(256/2-2,f,4,18);return{map:Vi(i,!0),rough:Vi(r,!1)}}const rg=["NOODLE","HOTEL","KARAOKE","BAR 24","PHARMACY","RAMEN","ARCADE","TAILOR","DINER","PAWN","DUMPLING","LAUNDRY"];function R2(t,e,n){const s=t.canvas2d(256,64),a=Gi(s);a.fillStyle="#050507",a.fillRect(0,0,256,64);const o=rg[e%rg.length];return a.font="700 40px system-ui, sans-serif",a.textAlign="center",a.textBaseline="middle",a.shadowColor=n,a.shadowBlur=14,a.fillStyle=n,a.fillText(o,256/2,64/2+2),a.shadowBlur=0,a.fillStyle="rgba(255,255,255,0.7)",a.fillText(o,256/2,64/2+2),a.strokeStyle=n,a.lineWidth=3,a.strokeRect(4,4,248,56),Vi(s,!0)}function C2(t,e){const i=t.canvas2d(256,256),r=Gi(i),s=hu(e);r.fillStyle="rgba(150,190,230,0.55)",r.fillRect(0,0,256,256),r.strokeStyle="rgba(20,26,34,1)",r.lineWidth=6;for(let a=0;a<=4;a+=1)r.beginPath(),r.moveTo(a*64,0),r.lineTo(a*64,256),r.stroke(),r.beginPath(),r.moveTo(0,a*64),r.lineTo(256,a*64),r.stroke();r.strokeStyle="rgba(230,240,255,0.35)",r.lineWidth=1;for(let a=0;a<70;a+=1){const o=s()*256,c=s()*256;r.beginPath(),r.moveTo(o,c),r.lineTo(o+(s()-.5)*4,c+6+s()*18),r.stroke()}return Vi(i,!0)}function P2(t){const n=t.canvas2d(128,128),i=Gi(n),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.55,"rgba(255,255,255,0.65)"),r.addColorStop(.85,"rgba(255,255,255,0.25)"),r.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Vi(n,!1)}function L2(t){const e=t.canvas2d(8,128),n=Gi(e),i=n.createLinearGradient(0,0,0,128);return i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.7,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0.9)"),n.fillStyle=i,n.fillRect(0,0,8,128),Vi(e,!1)}const sg=10,ag=10;class D2{constructor(e,n,i){this.list=[],this.threat=0,this.nearest=99,this.locked=0,this.lights=[],this.boltAge=1,this.city=i;const r=L2(e),s=P2(e),a=new Tt({color:2830652,metalness:.8,roughness:.3}),o=new Tt({color:1382430,metalness:.6,roughness:.5}),c=new Gt({color:10135224,transparent:!0,opacity:.35,depthWrite:!1});for(let d=0;d<sg;d+=1){const h=new $t,g=new Ue(new ci(.55,16,10),a);g.scale.set(1,.42,1.25),g.castShadow=!0,h.add(g);const x=[];for(let b=0;b<4;b+=1){const _=b*Math.PI/2+Math.PI/4,w=new Ue(new qt(1.1,.06,.1),o);w.position.set(Math.cos(_)*.55,.05,Math.sin(_)*.55),w.rotation.y=-_,h.add(w);const P=new Ue(new Lo(.42,18).rotateX(-Math.PI/2),c);P.position.set(Math.cos(_)*1.05,.12,Math.sin(_)*1.05),h.add(P),x.push(P)}const p=new Gt({color:16773572,toneMapped:!1}),m=new Ue(new sn(.18,.24,.2,12),p);m.position.y=-.28,h.add(m);const u=new Ue(new ci(.07,8,6),new Gt({color:16719920,toneMapped:!1}));u.position.set(0,.1,-.7),h.add(u);const v=new Gt({map:r,color:16773572,transparent:!0,opacity:.32,blending:ki,depthWrite:!1,side:Zn,fog:!1}),M=new Ue(new sn(.2,1,1,24,1,!0),v);n.add(M);const S=new Gt({map:s,color:16773572,transparent:!0,opacity:.55,blending:ki,depthWrite:!1}),A=new Ue(new Lo(1,32).rotateX(-Math.PI/2),S);n.add(A),n.add(h),this.list.push({group:h,rotors:x,eye:p,beam:M,beamMat:v,pool:A,poolMat:S,x:0,y:30,z:0,tx:0,tz:0,sx:0,sz:0,sy:0,sweep:d*1.3,mode:"patrol",charge:0,aim:0,lost:0,cool:0,active:!1,bolt:0,lure:0,lx:0,lz:0,hunt:0,peak:0,rivalCool:0})}const l=e.quality==="low"?2:3;for(let d=0;d<l;d+=1){const h=new d1(16773572,900,40,.3,.5,2);n.add(h),n.add(h.target),this.lights.push(h)}this.boltPos=new Float32Array(3*12);const f=new Kt;f.setAttribute("position",new Xn(this.boltPos,3)),this.boltMat=new Pp({color:9431295,transparent:!0,opacity:0,toneMapped:!1}),this.bolt=new Lp(f,this.boltMat),this.bolt.frustumCulled=!1,n.add(this.bolt),this.clear()}clear(){for(const e of this.list)e.active=!1,e.group.visible=!1,e.beam.visible=!1,e.pool.visible=!1;this.threat=0,this.locked=0}ensure(e,n,i){let r=this.list.filter(s=>s.active).length;for(const s of this.list){if(r>=Math.min(e,sg))break;if(s.active)continue;const a=this.city.roofs;let o=a[Math.floor(Math.random()*a.length)];for(let c=0;c<10&&Math.hypot(o.x-n,o.z-i)<30;c+=1)o=a[Math.floor(Math.random()*a.length)];s.active=!0,s.x=o.x,s.z=o.z,s.y=o.top+ag+6,s.tx=s.x,s.tz=s.z,s.sx=s.x,s.sz=s.z,s.sy=o.top,s.mode="patrol",s.charge=0,s.aim=0,s.lost=0,s.cool=0,s.lure=0,s.hunt=0,s.peak=0,s.rivalCool=0,s.group.visible=!0,s.beam.visible=!0,s.pool.visible=!0,r+=1}}decoy(e,n,i,r){let s=0;for(const a of this.list)a.active&&(Math.min(Math.hypot(a.x-e,a.z-n),Math.hypot(a.sx-e,a.sz-n))>r||(a.lure=i,a.lx=e,a.lz=n,a.mode="patrol",a.aim=0,a.charge=0,a.hunt=0,a.peak=0,s+=1));return s}hunt(e,n,i){let r=null,s=1/0;for(const a of this.list){if(!a.active||a.mode==="track"||a.lure>0)continue;const o=Math.hypot(a.x-e,a.z-n);o<s&&(s=o,r=a)}return r?(r.mode="track",r.hunt=i,r.aim=0,r.lost=0,r.charge=1,r.peak=0,!0):!1}get hunting(){let e=0;for(const n of this.list)n.active&&n.hunt>0&&(e+=1);return e}retarget(e,n,i){const r=this.city.roofs;for(let s=0;s<12;s+=1){const a=r[Math.floor(Math.random()*r.length)];if(Math.hypot(a.x-n,a.z-i)<42||s===11){e.tx=a.x+(Math.random()-.5)*6,e.tz=a.z+(Math.random()-.5)*6;return}}}update(e,n,i,r,s,a,o=null){this.threat=0,this.nearest=99,this.locked=0,this.boltAge=Math.min(1,this.boltAge+e*4),this.boltMat.opacity=(1-this.boltAge)*1;const c=[];for(const l of this.list){if(!l.active)continue;l.cool=Math.max(0,l.cool-e),l.rivalCool=Math.max(0,l.rivalCool-e);const f=Math.hypot(l.sx-i.x,l.sz-i.z),d=a!==null&&!s&&f<r.radius&&i.y>l.sy-2.5&&i.y<l.sy+4;let h=l.tx,g=l.tz,x=r.speed;if(l.lure>0)l.lure-=e,l.sweep+=e*2.2,h=l.lx+Math.cos(l.sweep)*2.5,g=l.lz+Math.sin(l.sweep)*2.5,x=r.speed*1.7,l.sx+=(l.lx+Math.cos(l.sweep*1.7)*1.4-l.sx)*Math.min(1,e*4),l.sz+=(l.lz+Math.sin(l.sweep*1.3)*1.4-l.sz)*Math.min(1,e*4),d?(l.charge+=e/(r.detect*1.6),l.charge>=1&&a&&(l.lure=0,l.mode="track",l.lost=0,l.aim=0,a.spotted())):l.charge=Math.max(0,l.charge-e*.6),l.lure<=0&&l.mode==="patrol"&&(l.lure=0,this.retarget(l,i.x,i.z));else if(l.mode==="patrol"){l.sweep+=e*.9;const C=3.2;l.sx+=(l.x+Math.cos(l.sweep)*C-l.sx)*Math.min(1,e*3),l.sz+=(l.z+Math.sin(l.sweep*1.3)*C-l.sz)*Math.min(1,e*3),Math.hypot(l.tx-l.x,l.tz-l.z)<2&&this.retarget(l,i.x,i.z),d?(l.charge+=e/r.detect,l.peak=Math.max(l.peak,l.charge),l.charge>=1&&a&&(l.mode="track",l.lost=0,l.aim=0,l.peak=0,a.spotted())):(l.charge=Math.max(0,l.charge-e*.6),l.charge<.05&&l.peak>.55&&a&&(l.peak=0,a.slipped()),l.charge<=0&&(l.peak=0))}else{const C=i.x-l.sx,I=i.z-l.sz,U=Math.hypot(C,I);if(U>.01){const D=Math.min(U,r.chase*e);l.sx+=C/U*D,l.sz+=I/U*D}h=l.sx,g=l.sz,x=r.chase*1.1,l.hunt>0&&(l.hunt=Math.max(0,l.hunt-e),l.lost=0),d?(l.lost=0,l.cool<=0&&(l.aim+=e/r.aim),l.aim>=1&&a&&(l.aim=0,l.cool=2.4,l.bolt=1,this.fire(l,i),a.zap(l.x,l.y,l.z))):(l.aim=Math.max(0,l.aim-e),l.lost+=e,(l.lost>2.6||a===null)&&(l.mode="patrol",l.charge=.3,this.retarget(l,i.x,i.z),a&&a.lost())),this.locked+=1}const p=h-l.x,m=g-l.z,u=Math.hypot(p,m);if(u>.05){const C=Math.min(u,x*e);l.x+=p/u*C,l.z+=m/u*C;let U=Math.atan2(p,m)-l.group.rotation.y;for(;U>Math.PI;)U-=Math.PI*2;for(;U<-Math.PI;)U+=Math.PI*2;l.group.rotation.y+=U*Math.min(1,e*3),l.group.rotation.x=Math.min(.3,C/Math.max(e,1e-4)/40)}const v=this.city.ground(l.x,l.z,1,999,0);l.y+=(v+ag-l.y)*Math.min(1,e*1.2),l.sy=this.city.ground(l.sx,l.sz,.1,999,0);const M=Math.sin(n*2+l.sweep)*.15;l.group.position.set(l.x,l.y+M,l.z);for(let C=0;C<4;C+=1)l.rotors[C].rotation.y+=e*40;const S=r.radius,A=new H(l.x,l.y-.35+M,l.z),b=new H(l.sx,l.sy+.04,l.sz),_=A.distanceTo(b);l.beam.position.copy(A).lerp(b,.5),l.beam.scale.set(S,_,S),l.beam.quaternion.setFromUnitVectors(new H(0,-1,0),b.clone().sub(A).normalize()),l.pool.position.copy(b),l.pool.scale.setScalar(S),o&&a&&l.lure>0&&l.rivalCool<=0&&Math.hypot(l.sx-o.x,l.sz-o.z)<S+.4&&Math.abs(o.y-l.sy)<3&&(l.rivalCool=3.5,this.fire(l,o),a.zapRival(l.x,l.y,l.z));const w=l.mode==="track",P=w?16730682:l.lure>0?12611839:l.charge>.05?16757575:16773572;l.beamMat.color.setHex(P),l.poolMat.color.setHex(P),l.eye.color.setHex(P),l.poolMat.opacity=.45+(d?.25:0)+(w?Math.sin(n*14)*.1:0);const R=Math.hypot(l.x-i.x,l.z-i.z);this.nearest=Math.min(this.nearest,R),this.threat=Math.max(this.threat,w?.6+l.aim*.4:l.charge*.6),c.push(l)}c.sort((l,f)=>Math.hypot(l.x-i.x,l.z-i.z)-Math.hypot(f.x-i.x,f.z-i.z));for(let l=0;l<this.lights.length;l+=1){const f=this.lights[l],d=c[l];if(!d){f.visible=!1;continue}f.visible=!0,f.position.set(d.x,d.y-.4,d.z),f.target.position.set(d.sx,d.sy,d.sz),f.color.copy(d.beamMat.color);const h=Math.hypot(d.x-d.sx,d.y-d.sy,d.z-d.sz);f.angle=Math.min(.9,Math.atan2(r.radius,h)*1.05),f.distance=h+12}}hover(e){for(const n of this.list)if(n.active){n.group.position.y=n.y+Math.sin(e*2+n.sweep)*.15;for(const i of n.rotors)i.rotation.y+=.6}}fire(e,n){this.boltAge=0;for(let r=0;r<12;r+=1){const s=r/11,a=r===0||r===11?0:.35;this.boltPos[r*3]=e.x+(n.x-e.x)*s+(Math.random()-.5)*a,this.boltPos[r*3+1]=e.y-.3+(n.y+1.1-e.y+.3)*s+(Math.random()-.5)*a,this.boltPos[r*3+2]=e.z+(n.z-e.z)*s+(Math.random()-.5)*a}const i=this.bolt.geometry.getAttribute("position");i.needsUpdate=!0}}const I2=3,N2=5,U2=7,F2=18;class O2{constructor(e,n){this.thrown=[],this.caches=[],this.city=n;const i=new Tt({color:3804429,emissive:16722452,emissiveIntensity:2.5,roughness:.5});new Tt({color:1710623,roughness:.6});const r=new Gt({color:16734778,toneMapped:!1});for(let c=0;c<I2;c+=1){const l=new $t,f=new Ue(new sn(.06,.06,.4,8),i);f.rotation.z=Math.PI/2,l.add(f);const d=new Ue(new ci(.09,8,6),r);d.position.x=.22,l.add(d),l.visible=!1,e.add(l);const h=new xa(16726556,0,16,1.6);e.add(h),this.thrown.push({mesh:l,light:h,x:0,y:0,z:0,vx:0,vy:0,vz:0,flying:!1,burn:0,active:!1})}const s=new Tt({color:9049874,roughness:.35,metalness:.3}),a=new Tt({color:0,emissive:16730666,emissiveIntensity:2.2}),o=new Gt({color:16734778,transparent:!0,opacity:.55,blending:ki,depthWrite:!1,toneMapped:!1});for(let c=0;c<N2;c+=1){const l=new $t,f=new Ue(new sn(.22,.22,.6,12),s);f.position.y=.3,f.castShadow=!0,l.add(f);const d=new Ue(new sn(.235,.235,.1,12),a);d.position.y=.42,l.add(d);const h=new Ue(new Do(.55,.7,32).rotateX(-Math.PI/2),o);h.position.y=.05,l.add(h),l.visible=!1,e.add(l),this.caches.push({group:l,ring:h,x:0,y:0,z:0,active:!1,respawn:0})}}reset(e,n,i){for(const r of this.thrown)r.active=!1,r.mesh.visible=!1,r.light.intensity=0;for(let r=0;r<this.caches.length;r+=1)this.placeCache(this.caches[r],e,n,i,r===0?8:20,r===0?26:90)}placeCache(e,n,i,r,s,a){const o=this.city.roofs;let c=o[0];for(let d=0;d<60;d+=1){c=o[Math.floor(Math.random()*o.length)];const h=Math.hypot(c.x-n,c.z-i);if(!(c===r||h<s||h>a)&&!this.caches.some(g=>g!==e&&g.active&&Math.hypot(g.x-c.x,g.z-c.z)<6))break}const l=c.skylight?c.siteX:c.x-c.hw*.45,f=c.skylight?c.siteZ:c.z+c.hd*.45;e.x=l,e.z=f,e.y=this.city.ground(l,f,.2,999,0),e.active=!0,e.respawn=0,e.group.position.set(l,e.y,f),e.group.visible=!0}cachesNear(e,n,i,r){for(const s of this.caches)s.active&&Math.hypot(s.x-e,s.z-n)<i&&r.push({x:s.x,y:s.y,z:s.z})}collect(e,n,i){for(const r of this.caches)if(!(!r.active||Math.hypot(r.x-e,r.z-i)>1.3||Math.abs(r.y-n)>1.6))return r.active=!1,r.group.visible=!1,r.respawn=35,!0;return!1}throw(e,n,i,r,s,a,o){const c=this.thrown.find(f=>!f.active)??this.thrown.reduce((f,d)=>f.burn<d.burn?f:d),l=Math.hypot(r,s)||1;return c.active=!0,c.flying=!0,c.burn=U2,c.x=e,c.y=n+1.5,c.z=i,c.vx=r/l*13+a*.4,c.vz=s/l*13+o*.4,c.vy=6.5,c.mesh.visible=!0,c.light.intensity=25,!0}update(e,n,i,r,s,a){for(const o of this.thrown){if(!o.active)continue;if(o.flying){o.vy-=F2*e;const l=o.x+o.vx*e,f=o.z+o.vz*e;this.city.ground(l,f,.05,999,0)>o.y+.2?(o.vx*=-.3,o.vz*=-.3):(o.x=l,o.z=f),o.y+=o.vy*e,o.mesh.rotation.z+=e*12,o.mesh.rotation.y+=e*5;const h=this.city.ground(o.x,o.z,.05,o.y+.3,0);if(o.y<=h+.05&&(o.y=h+.05,o.flying=!1,o.mesh.rotation.set(0,Math.random()*6,0),s.burst(o.x,o.y+.1,o.z,40,5,.5,.12,2.6,.6,.3,-3),a&&h>1&&a.landed(o.x,o.y,o.z)),o.y<-2){o.active=!1,o.mesh.visible=!1,o.light.intensity=0;continue}Math.random()<e*50&&s.emit({x:o.x,y:o.y,z:o.z,vx:0,vy:.5,vz:0,life:.4,size:.1,r:2.6,g:.7,b:.3,lift:1})}else if(o.burn-=e,Math.random()<e*30&&s.emit({x:o.x+(Math.random()-.5)*.2,y:o.y+.15,z:o.z+(Math.random()-.5)*.2,vx:(Math.random()-.5)*.6,vy:1.5+Math.random()*1.5,vz:(Math.random()-.5)*.6,life:.6,size:.12,r:2.6,g:.8,b:.4,lift:1}),o.burn<=0){o.active=!1,o.mesh.visible=!1,o.light.intensity=0;continue}o.mesh.position.set(o.x,o.y,o.z),o.light.position.set(o.x,o.y+.6,o.z);const c=Math.min(1,o.burn/1.2);o.light.intensity=(22+Math.sin(n*37)*5+Math.sin(n*13)*4)*c}for(const o of this.caches){if(!o.active){o.respawn-=e,o.respawn<=0&&a&&this.placeCache(o,i,r,null,18,70);continue}o.ring.rotation.y=n,o.ring.scale.setScalar(1+Math.sin(n*3+o.x)*.15),o.group.position.y=o.y+Math.max(0,Math.sin(n*2+o.z))*.08}}}class z2{constructor(){this.value=0,this.peak=0,this.moves=0,this.pops=[],this.fresh=9}reset(){this.value=0,this.peak=0,this.moves=0,this.pops.length=0,this.fresh=9}get mult(){return 1+this.value*2}get speed(){return this.value*.12}add(e,n,i,r,s){this.value=Math.min(1,this.value+e),this.peak=Math.max(this.peak,this.value),this.moves+=1,this.fresh=0,this.pops.length>5&&this.pops.shift(),this.pops.push({text:n,x:i,y:r,z:s,age:0})}lose(e){this.value*=1-e}update(e,n){this.fresh+=e,this.fresh>2.5&&(this.value=Math.max(0,this.value-e*(n?.035:.09)));for(let i=this.pops.length-1;i>=0;i-=1)this.pops[i].age+=e,this.pops[i].age>1.4&&this.pops.splice(i,1)}}function _x(t){const e=new Gt({color:t,transparent:!0,opacity:.22,blending:ki,depthWrite:!1,side:Zn,fog:!1}),n=new Ue(new sn(.55,.9,60,20,1,!0),e);return n.position.y=30,n}function k2(){const t=new $t,e=new Ue(new qt(.7,.5,.55),new Tt({color:9071172,roughness:.8}));e.castShadow=!0;const n=new Ue(new qt(.72,.08,.57),new Tt({color:16754240,emissive:16747040,emissiveIntensity:2})),i=new $t;i.add(e,n),i.position.y=.6,t.add(i),t.add(_x(16754240));const r=new xa(16754240,20,10,2);return r.position.y=1.4,t.add(r),{group:t,light:r,place(s,a,o){t.position.set(s,a,o)},update(s){i.rotation.y=s*1.2,i.position.y=.6+Math.sin(s*2.5)*.1}}}function B2(){const t=new $t,e=new Gt({color:6160271,transparent:!0,opacity:.8,blending:ki,depthWrite:!1,side:Zn}),n=new Ue(new Do(2.1,2.4,48).rotateX(-Math.PI/2),e);n.position.y=.06,t.add(n);const i=new Ue(new Do(.9,1,40).rotateX(-Math.PI/2),e);i.position.y=.07,t.add(i);const r=new Ue(new sn(.08,.1,2.2,8),new Tt({color:3159100,metalness:.8,roughness:.3}));r.position.y=1.1,r.castShadow=!0,t.add(r);const s=new Ue(new ci(.22,12,8),new Gt({color:6160271,toneMapped:!1}));s.position.y=2.3,t.add(s),t.add(_x(6160271));const a=new xa(6160271,18,10,2);return a.position.y=2.2,t.add(a),{group:t,light:a,place(o,c,l){t.position.set(o,c,l)},update(o){const c=1+o*.8%1*.25;i.scale.setScalar(1+o*.9%1*1.8),n.scale.setScalar(c),e.opacity=.6+Math.sin(o*4)*.2}}}function _f(t,e,n){return t?{l:t.left,t:t.top,r:t.right,b:t.bottom}:{l:e,t:n,r:e,b:n}}let og=null,zl=null;function H2(t){if(zl&&t===og)return zl;const{width:e,height:n,inset:i,free:r}=t,s=e-i.right,a=_f(t.objective,i.left,i.top),o=_f(t.pause,s,i.top),c=_f(t.actions,s,n-i.bottom);let l=s;for(const d of[t.pause,t.counters])d&&d.top+d.bottom<n&&d.left>a.r&&(l=Math.min(l,d.left));const f=t.shape==="upright";return og=t,zl={shape:f?"upright":t.shape==="short"?"side":"wide",touch:t.touch,objective:a,pause:o,buttons:c,clear:{l:r.left+(f?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:a.r+8,t:i.top+8,r:l-8,b:Math.max(i.top+8,r.top)},tight:!f&&t.shape==="short"&&r.bottom-r.top<150},zl}const Ht=new H,xf=new H,lg="600 12px system-ui, -apple-system, Segoe UI, sans-serif",gr=[];function G2(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function V2(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const a=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);a.addColorStop(0,"rgba(0, 0, 0, 0)"),a.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=a,i.fillRect(0,0,r,s);const o=Math.max(0,.55-n.health)/.55,c=n.reducedMotion?.8:.7+.3*Math.sin(n.time*5),l=Math.min(.75,o*.4*c+(n.reducedMotion?0:n.hurt*.5));if(l>.01){const C=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.55);C.addColorStop(0,"rgba(190, 30, 20, 0)"),C.addColorStop(1,`rgba(190, 30, 20, ${l.toFixed(3)})`),i.fillStyle=C,i.fillRect(0,0,r,s)}const f=n.camera;f.getWorldDirection(xf);const d=Math.atan2(xf.x,-xf.z),h=H2(e),g=h.shape!=="wide";let x=Math.min(360,r*.5),p=r/2,m=18,u=0,v=r,M=0,S=s;if(g){const C=h.slot.r-h.slot.l;h.shape==="side"&&C>=150?(x=Math.min(360,C),p=(h.slot.l+h.slot.r)/2,m=h.slot.t+10,M=h.clear.t):(x=Math.min(360,h.clear.r-h.clear.l),p=(h.clear.l+h.clear.r)/2,m=h.clear.t+10,M=m+24),v=h.shape==="side"?h.clear.r:r,S=Math.max(M+60,h.clear.b)}i.font=lg,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.45)",i.fillRect(p-x/2,m-10,x,20);const A=Math.PI*.6,b=C=>{let I=C-d;for(;I>Math.PI;)I-=Math.PI*2;for(;I<-Math.PI;)I+=Math.PI*2;return Math.abs(I)>A?null:p+I/A*(x/2-8)},_=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[C,I]of _){const U=b(I);U!==null&&(i.fillStyle=C==="N"?"rgba(255, 230, 190, 0.95)":"rgba(210, 220, 240, 0.6)",i.fillText(C,U,m))}for(let C=0;C<8;C+=1){const I=b(C/8*Math.PI*2+Math.PI/8);I!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(I-.5,m-4,1,8))}i.fillStyle="rgba(255, 230, 190, 0.9)",i.beginPath(),i.moveTo(p,m+15),i.lineTo(p-5,m+21),i.lineTo(p+5,m+21),i.closePath(),i.fill();const w=g?34:46;gr.length=0;const P=Math.tan(f.fov*Math.PI/360);if(g)for(const C of n.markers){if(Math.hypot(C.x-n.playerX,C.z-n.playerZ)<6||(Ht.set(C.x,C.y,C.z).applyMatrix4(f.matrixWorldInverse),Ht.z>=-.1))continue;const I=r/2+Ht.x/(-Ht.z*P*f.aspect)*(r/2),U=s/2-Ht.y/(-Ht.z*P)*(s/2);I>u+w&&I<v-w&&U>M+12&&U<S-26&&gr.push(I,U+9,24,16)}const R=(C,I,U,D)=>{for(let q=0;q<gr.length;q+=4)if(Math.abs(gr[q]-C)<gr[q+2]+U&&Math.abs(gr[q+1]-I)<gr[q+3]+D)return!0;return!1};for(const C of n.markers){const I=Math.hypot(C.x-n.playerX,C.z-n.playerZ),U=Math.atan2(C.x-f.position.x,-(C.z-f.position.z)),D=b(U);i.fillStyle=C.color,D!==null&&(i.beginPath(),i.arc(D,m+6,3,0,Math.PI*2),i.fill()),Ht.set(C.x,C.y,C.z).applyMatrix4(f.matrixWorldInverse);const q=-Ht.z;let J=0,G=0,V=!1;if(q>.1&&(J=r/2+Ht.x/(q*P*f.aspect)*(r/2),G=s/2-Ht.y/(q*P)*(s/2),V=g?J>u+w&&J<v-w&&G>M+12&&G<S-26:J>w&&J<r-w&&G>w+30&&G<s-w),I<6)continue;const k=C.urgent&&!n.reducedMotion?1+.15*Math.sin(n.time*6):1;if(V){const W=6*k;i.globalAlpha=Math.min(1,.35+I/40),i.beginPath(),i.moveTo(J,G-W),i.lineTo(J+W,G),i.lineTo(J,G+W),i.lineTo(J-W,G),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(`${Math.round(I)} m`,J,G+W+11),i.globalAlpha=1}else{let W=Ht.x,ie=-Ht.y;q<=.1&&(ie=Math.abs(ie)+Math.abs(Ht.z)*.5+.001,Math.abs(W)<.001&&(W=.001));const he=Math.atan2(ie,W),Ee=g?(v-u)/2-w:r/2-w,ae=g?Math.max(20,(S-M)/2-18):s/2-w-10,ve=1/Math.max(Math.abs(Math.cos(he))/Ee,Math.abs(Math.sin(he))/ae);let de=(g?(u+v)/2:r/2)+Math.cos(he)*ve,z=g?(M+S)/2+Math.sin(he)*ve:Math.min(s-124,s/2+10+Math.sin(he)*ve);!g&&h.touch&&de>h.buttons.l-30&&z>h.buttons.t-24&&z<h.buttons.b+24&&(de=h.buttons.l-30);const ee=`${Math.round(I)} m`,xe=de-Math.cos(he)*26,Ve=-Math.sin(he)*20;let Pe=!0;if(g){const We=i.measureText(ee).width/2+3;Pe=!1;for(let Ne=0;Ne<28&&!Pe;Ne+=1)for(const Ge of Ne===0?[1]:[1,-1]){const Ke=z+Ge*Ne*8;if(!(Ke<M+10||Ke>S-10)&&!(R(de,Ke,13,10)||R(xe,Ke+Ve,We,9))){z=Ke,Pe=!0;break}}Pe&&gr.push(de,z,13,10,xe,z+Ve,We,9)}i.save(),i.translate(de,z),i.rotate(he),i.beginPath(),i.moveTo(11*k,0),i.lineTo(-6,-7*k),i.lineTo(-2,0),i.lineTo(-6,7*k),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",Pe&&i.fillText(ee,xe,z+Ve)}}if(n.pops&&n.pops.length>0){i.font="700 15px system-ui, -apple-system, Segoe UI, sans-serif";for(const C of n.pops){Ht.set(C.x,C.y,C.z).applyMatrix4(f.matrixWorldInverse);const I=-Ht.z;if(I<=.1)continue;const U=r/2+Ht.x/(I*P*f.aspect)*(r/2),D=s/2-Ht.y/(I*P)*(s/2)-C.age*(n.reducedMotion?0:36);D<M+20||D>S-20||(i.globalAlpha=Math.max(0,Math.min(1,(1.4-C.age)*2)),i.fillStyle="rgba(6, 10, 18, 0.7)",i.fillText(C.text,U+1,D+1),i.fillStyle="rgba(140, 240, 255, 1)",i.fillText(C.text,U,D))}i.globalAlpha=1,i.font=lg}if(n.glow&&!n.reducedMotion){const C=Math.max(0,n.glow.flow-.7)/.3,I=n.glow.hunted*(.5+.5*Math.sin(n.time*6));if(C>.01||I>.01){const U=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.38,r/2,s/2,Math.hypot(r,s)*.56);U.addColorStop(0,"rgba(0, 0, 0, 0)"),U.addColorStop(1,I>C*.5?`rgba(255, 60, 50, ${(I*.28).toFixed(3)})`:`rgba(70, 224, 255, ${(C*.22).toFixed(3)})`),i.fillStyle=U,i.fillRect(0,0,r,s)}}if(n.channel){Ht.set(n.channel.x,n.channel.y,n.channel.z).applyMatrix4(f.matrixWorldInverse);const C=-Ht.z;if(C>.1){const I=r/2+Ht.x/(C*P*f.aspect)*(r/2),U=s/2-Ht.y/(C*P)*(s/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(I,U,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 190, 110, 0.95)",i.beginPath(),i.arc(I,U,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,n.channel.progress)),i.stroke()}}}const W2=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00055 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,X2=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Zs=class Zs{constructor(e){this.count=0,this.geometry=new Kt,this.capacity=e,this.data=new Float32Array(e*Zs.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new Xn(this.positions,3).setUsage(Wu)),this.geometry.setAttribute("aColor",new Xn(this.colors,4).setUsage(Wu)),this.geometry.setAttribute("aSize",new Xn(this.sizes,1).setUsage(Wu)),this.material=new Ln({vertexShader:W2,fragmentShader:X2,uniforms:{uScale:{value:600}},blending:ki,depthWrite:!1,transparent:!0}),this.points=new r1(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const n=this.count*Zs.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,a,o,c,l,f,d=0){for(let h=0;h<r;h+=1){const g=Math.random()*Math.PI*2,x=Math.random()*2-1,p=Math.sqrt(1-x*x),m=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(g)*p*m,vy:x*m*.6+s*.2,vz:Math.sin(g)*p*m,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:c,g:l,b:f,lift:d,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=Zs.STRIDE;let a=0;for(;a<this.count;){const o=a*s;if(r[o+6]-=e,r[o+6]<=0){this.count-=1;const d=this.count*s;if(d!==o)for(let h=0;h<s;h+=1)r[o+h]=r[d+h];continue}const c=Math.max(0,1-r[o+13]*e);r[o+3]*=c,r[o+4]=r[o+4]*c+r[o+12]*e,r[o+5]*=c,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const l=r[o+6]/r[o+7],f=Math.min(1,l*2.5)*Math.min(1,(1-l)*8);this.positions[a*3]=r[o],this.positions[a*3+1]=r[o+1],this.positions[a*3+2]=r[o+2],this.colors[a*4]=r[o+9],this.colors[a*4+1]=r[o+10],this.colors[a*4+2]=r[o+11],this.colors[a*4+3]=f,this.sizes[a]=r[o+8]*(.6+.4*l),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};Zs.STRIDE=14;let hd=Zs;class q2{constructor(e,n){this.pos=new H,this.carrying=!1,this.stagger=0,this.speed=6,this.lastTop=0,this.leap=0,this.leapFrom=0,this.heading=0,this.moving=0,this.time=0,this.city=n,this.figure=vx(8000848,16727972,16739024),e.add(this.figure.group);const i=new xa(16727972,6,6,2);i.position.y=1.4,this.figure.group.add(i)}place(e,n){this.lastTop=this.city.ground(e,n,.3,999,0),this.pos.set(e,this.lastTop,n),this.leap=0,this.stagger=1.5,this.carrying=!1,this.figure.group.position.copy(this.pos)}update(e,n,i,r,s=1){this.time+=e,this.stagger=Math.max(0,this.stagger-e);const a=n-this.pos.x,o=i-this.pos.z,c=Math.hypot(a,o);let l=0;if(r&&this.stagger<=0&&c>.3){l=Math.min(c,this.speed*s*(this.leap>0?1.15:1)*e),this.pos.x+=a/c*l,this.pos.z+=o/c*l;let h=Math.atan2(a,o)-this.heading;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;this.heading+=h*Math.min(1,e*10)}this.moving+=((l>0?1.2:0)-this.moving)*Math.min(1,e*8);const f=this.city.ground(this.pos.x,this.pos.z,.3,999,0);f<2?(this.leap===0&&(this.leapFrom=this.lastTop),this.leap+=l,this.pos.y=this.leapFrom+Math.sin(Math.min(1,this.leap/14)*Math.PI)*2.6):(this.leap>0&&(this.leap=0),this.lastTop=f,this.pos.y+=(f-this.pos.y)*Math.min(1,e*(f>this.pos.y?14:9)));const d=this.figure.group;return d.position.copy(this.pos),d.rotation.y=this.heading,this.figure.update(e,{time:this.time,speed:this.moving,air:this.leap>0,hang:!1,vault:0,carrying:this.carrying,hurt:this.stagger>1?.5:0}),c}}class Y2 extends bp{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new qt;e.deleteAttribute("uv");const n=new Tt({side:dn}),i=new Tt,r=new xa(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Ue(e,n);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new lc(e,i,6),o=new Bt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new Ue(e,Ns(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Ue(e,Ns(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const f=new Ue(e,Ns(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);const d=new Ue(e,Ns(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);const h=new Ue(e,Ns(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const g=new Ue(e,Ns(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(n=>{n.isMesh&&(e.add(n.geometry),e.add(n.material))});for(const n of e)n.dispose()}}function Ns(t){return new c1({color:0,emissive:16777215,emissiveIntensity:t})}const ka=[-56,-42,-28,-14,10,24,38,52],cg=0;function xi(t,e,n,i,r,s,a,o=-1){return{minX:t-n,maxX:t+n,minZ:e-i,maxZ:e+i,bottom:r,top:s,glass:o,roof:a}}function yf(t,e,n,i,r){const s=new qt(t,e,n),a=s.getAttribute("uv");for(let o=0;o<6;o+=1){let c=1,l=1;o<2?(c=n/i,l=e/i):o<4?(c=t/r,l=n/r):(c=t/i,l=e/i);for(let f=0;f<4;f+=1){const d=o*4+f;a.setXY(d,a.getX(d)*c,a.getY(d)*l)}}return s}function $2(t,e){const n=hu(20261218),i=t.quality==="high",r=t.quality==="low";e.background=new Qe(725024),e.fog=new Ap(1055276,r?.016:.012);const s=new No(t.renderer),a=new Y2,o=s.fromScene(a,.04).texture;e.environment=o,e.environmentIntensity=.12;const c=new rx(4874122,1182736,.55);e.add(c);const l=new cd(9414358,.7);l.position.set(30,60,20),l.castShadow=!0;const f=r?1024:i?2048:1536;l.shadow.mapSize.set(f,f),l.shadow.camera.left=-30,l.shadow.camera.right=30,l.shadow.camera.top=30,l.shadow.camera.bottom=-30,l.shadow.camera.near=1,l.shadow.camera.far=140,l.shadow.bias=-6e-4,l.shadow.normalBias=.04,e.add(l),e.add(l.target);const d=[Ol(t,11,[64,66,74],["#ffcf8a","#ffb066","#fff0c8"]),Ol(t,23,[70,58,56],["#ffd59a","#9fd3ff","#ffe4b0"]),Ol(t,37,[48,56,66],["#8fd8ff","#c9f2ff","#ffc4f0"])],h=A2(t,5),g=new Tt({map:h.map,roughnessMap:h.rough,roughness:1,metalness:.15,envMapIntensity:1.4}),x=d.map(Y=>new Tt({map:Y.map,emissiveMap:Y.glow,emissive:16777215,emissiveIntensity:1.1,roughness:.55,metalness:.2})),p=new Gt({visible:!1}),m=new Tt({color:1777447,roughness:.6,metalness:.5}),u=new Tt({color:5857387,roughness:.35,metalness:.85}),v=new Tt({color:2830136,roughness:.4,metalness:.3}),M=C2(t,3),S=[],A=[],b=[],_=[],w=ka.length,P=[];for(let Y=0;Y<w;Y+=1)for(let j=0;j<w;j+=1)P.push(15+n()*15+Math.sin(j*.9)*3+Math.cos(Y*.7)*3);const R=Y=>Y<4?0:1;for(let Y=0;Y<12;Y+=1)for(let j=0;j<w;j+=1)for(let ye=0;ye<w;ye+=1){const ue=j*w+ye,pe=[[j-1,ye],[j+1,ye],[j,ye-1],[j,ye+1]];for(const[E,y]of pe){if(E<0||y<0||E>=w||y>=w||R(E)!==R(j)||R(y)!==R(ye))continue;const O=E*w+y;P[ue]>P[O]+2.3&&(P[ue]=P[O]+2.3)}}const C=1,I=6;let U=0;const D=new $t;e.add(D);for(let Y=0;Y<w;Y+=1)for(let j=0;j<w;j+=1){const ye=ka[j]+(n()-.5)*1.2,ue=ka[Y]+(n()-.5)*1.2,pe=5+n()*1.4,E=5+n()*1.4,y=Math.round(P[Y*w+j]*2)/2,O=A.length,ce=j===C&&Y===I;ce&&(U=O);const le=!ce&&n()<.3,_e=x[Math.floor(n()*x.length)],me=yf(pe*2,y,E*2,4,8),ne=new Ue(me,[_e,_e,le?p:g,m,_e,_e]);ne.position.set(ye,y/2,ue),ne.castShadow=!0,ne.receiveShadow=!0,D.add(ne);const re={x:ye,z:ue,top:y,hw:pe,hd:E,col:j,row:Y,siteX:ye,siteZ:ue,skylight:le};if(A.push(re),le){const L=pe*.48,K=E*.48,se=[[ye,ue-(E+K)/2,pe,(E-K)/2],[ye,ue+(E+K)/2,pe,(E-K)/2],[ye-(pe+L)/2,ue,(pe-L)/2,K],[ye+(pe+L)/2,ue,(pe-L)/2,K]];for(const[fe,Ae,Fe,we]of se){S.push(xi(fe,Ae,Fe,we,y-.6,y,O));const qe=new Ue(yf(Fe*2,.6,we*2,4,8),g);qe.position.set(fe,y-.3,Ae),qe.receiveShadow=!0,qe.castShadow=!0,D.add(qe)}S.push(xi(ye,ue,pe,E,0,y-7,O)),S.push(xi(ye,ue-(E+K)/2,pe,(E-K)/2,0,y-.6,O)),S.push(xi(ye,ue+(E+K)/2,pe,(E-K)/2,0,y-.6,O)),S.push(xi(ye-(pe+L)/2,ue,(pe-L)/2,K,0,y-.6,O)),S.push(xi(ye+(pe+L)/2,ue,(pe-L)/2,K,0,y-.6,O));const N=new Ue(new os(L*2,K*2).rotateX(-Math.PI/2),new Tt({color:3811868,emissive:16754784,emissiveIntensity:.35,roughness:.4}));N.position.set(ye,y-6.98,ue),D.add(N);const X=new Ue(new qt(L*2,7,K*2),new Tt({color:2761760,emissive:5913120,emissiveIntensity:.4,side:dn}));X.position.set(ye,y-3.5,ue),D.add(X);const Z=new Tt({map:M,color:10470634,transparent:!0,opacity:.6,roughness:.05,metalness:.4,emissive:16777215,emissiveIntensity:0,depthWrite:!1,envMapIntensity:3}),oe=new Ue(new qt(L*2,.12,K*2),Z);oe.position.set(ye,y-.06,ue),D.add(oe);const Se=xi(ye,ue,L,K,y-.2,y,O,b.length);S.push(Se),b.push({solid:Se,mesh:oe,material:Z,crack:0,broken:0,x:ye,z:ue,top:y}),re.siteX=ye,re.siteZ=ue+(E+K)/2}else{S.push(xi(ye,ue,pe,E,0,y,O));const L=2+Math.floor(n()*3);for(let K=0;K<L;K+=1){const se=n(),N=n()*Math.PI*2,X=3.4+n()*1.2,Z=Math.max(ye-pe+1.7,Math.min(ye+pe-1.7,ye+Math.cos(N)*X)),oe=Math.max(ue-E+1.7,Math.min(ue+E-1.7,ue+Math.sin(N)*X));if(se<.55){const Se=.8+n()*.6,fe=.8+n()*.6,Ae=.8+n()*.6,Fe=new Ue(new qt(Se*2,fe,Ae*2),u);Fe.position.set(Z,y+fe/2,oe),Fe.castShadow=!0,Fe.receiveShadow=!0,D.add(Fe);const we=new Ue(new sn(Math.min(Se,Ae)*.6,Math.min(Se,Ae)*.6,.06,16),m);we.position.set(Z,y+fe+.03,oe),D.add(we),S.push(xi(Z,oe,Se,Ae,y,y+fe,O))}else if(se<.8){const Se=new Ue(yf(3,2.6,3,4,8),[x[0],x[0],g,m,x[0],x[0]]);Se.position.set(Z,y+1.3,oe),Se.castShadow=!0,Se.receiveShadow=!0,D.add(Se);const fe=new Ue(new ci(.12,8,6),new Gt({color:16767392}));fe.position.set(Z,y+2.2,oe+1.55),D.add(fe),S.push(xi(Z,oe,1.5,1.5,y,y+2.6,O))}else{const Se=new $t,fe=new Ue(new sn(1.2,1.2,2.2,18),new Tt({color:5981750,roughness:.8}));fe.position.y=2.6,fe.castShadow=!0;const Ae=new Ue(new Dp(1.3,.8,18),m);Ae.position.y=4.1,Se.add(fe,Ae);for(let Fe=0;Fe<4;Fe+=1){const we=new Ue(new sn(.07,.07,1.5,6),u);we.position.set(Math.cos(Fe*1.57+.78)*.9,.75,Math.sin(Fe*1.57+.78)*.9),Se.add(we)}Se.position.set(Z,y,oe),D.add(Se),S.push(xi(Z,oe,1.2,1.2,y+1.4,y+3.8,O))}}}const Me=.25;for(const[L,K,se,N]of[[ye,ue-E,pe,.12],[ye,ue+E,pe,.12],[ye-pe,ue,.12,E],[ye+pe,ue,.12,E]]){const X=new Ue(new qt(se*2,Me,N*2),v);X.position.set(L,y+Me/2,K),D.add(X)}if(y>24&&n()<.6){const L=new Ue(new sn(.05,.08,6,6),u);L.position.set(ye+pe-.8,y+3,ue-E+.8),D.add(L);const K=new Ue(new ci(.16,8,6),new Gt({color:16722474}));K.position.set(ye+pe-.8,y+6.1,ue-E+.8),K.name="blink",D.add(K)}}D.traverse(Y=>{Y.matrixAutoUpdate=!1,Y.updateMatrix()});const q=["#ff3fa4","#3ff0ff","#ffb43f","#9a6bff","#5dff8f"],J=[];let G=0;for(const Y of A){if(n()>.45)continue;const j=q[G%q.length],ye=R2(t,G,j);G+=1;const ue=new Ue(new os(4.2,1.05),new Gt({map:ye,toneMapped:!1,color:14211288})),pe=Math.floor(n()*4),E=4+n()*Math.max(2,Y.top-8);if(pe===0?ue.position.set(Y.x,E,Y.z+Y.hd+.05):pe===1?(ue.position.set(Y.x,E,Y.z-Y.hd-.05),ue.rotation.y=Math.PI):pe===2?(ue.position.set(Y.x+Y.hw+.05,E,Y.z),ue.rotation.y=Math.PI/2):(ue.position.set(Y.x-Y.hw-.05,E,Y.z),ue.rotation.y=-Math.PI/2),ue.name="sign",D.add(ue),J.length<(r?3:7)&&n()<.7){const y=new xa(new Qe(j),30,16,2),O=new H(0,0,1.4).applyEuler(ue.rotation);y.position.copy(ue.position).add(O),e.add(y),J.push(y)}}const V=new Pp({color:10134453}),k=(Y,j)=>A[j*w+Y],W=(Y,j)=>{const ye=Math.max(Y.top+4.2,j.top+3.6),ue=Y.x+Math.sign(j.x-Y.x)*(Y.hw-1.4)*(Math.abs(j.x-Y.x)>1?1:0),pe=Y.z+Math.sign(j.z-Y.z)*(Y.hd-1.4)*(Math.abs(j.z-Y.z)>1?1:0),E=j.x-Math.sign(j.x-Y.x)*(j.hw-2.5)*(Math.abs(j.x-Y.x)>1?1:0),y=j.z-Math.sign(j.z-Y.z)*(j.hd-2.5)*(Math.abs(j.z-Y.z)>1?1:0),O=new H(ue,ye,pe),ce=new H(E,j.top+2.2,y),le=ce.clone().sub(O),_e=le.length();le.normalize(),_.push({a:O,b:ce,dir:le,length:_e,base:Y.top});const me=new Ue(new sn(.1,.14,ye-Y.top,8),u);me.position.set(ue,(ye+Y.top)/2,pe),me.castShadow=!0;const ne=new Ue(new sn(.1,.14,2.4,8),u);ne.position.set(E,j.top+1.2,y);const re=new Ue(new ci(.2,10,8),new Gt({color:4645119}));re.position.set(ue,ye+.3,pe),re.name="zipBeacon";const Me=[];for(let K=0;K<=16;K+=1){const se=K/16;Me.push(new H().lerpVectors(O,ce,se).add(new H(0,-Math.sin(se*Math.PI)*_e*.015,0)))}const L=new Lp(new Kt().setFromPoints(Me),V);D.add(me,ne,re,L)};for(const Y of[1,4,6])W(k(3,Y),k(4,Y)),W(k(4,Y===6?5:Y+1),k(3,Y===6?5:Y+1));for(const Y of[0,2,5,7])W(k(Y,3),k(Y,4)),W(k(Y===7?6:Y+1,4),k(Y===7?6:Y+1,3));const ie=b2(t,9);ie.map.repeat.set(30,30),ie.rough.repeat.set(30,30);const he=new Ue(new os(400,400).rotateX(-Math.PI/2),new Tt({map:ie.map,roughnessMap:ie.rough,metalness:.3,envMapIntensity:2}));he.position.y=cg,he.receiveShadow=!0,e.add(he);const Ee=r?90:160,ae=new qt(1,1,1),ve=Ol(t,51,[40,44,52],["#ffcf8a","#8fd8ff","#ffe4b0"]);ve.map.repeat.set(3,10),ve.glow.repeat.set(3,10);const de=new lc(ae,new Tt({map:ve.map,emissiveMap:ve.glow,emissive:16777215,emissiveIntensity:1.2,roughness:.7}),Ee),z=new Et;for(let Y=0;Y<Ee;Y+=1){const j=Y/Ee*Math.PI*2+n()*.05,ye=90+n()*110,ue=30+n()*80,pe=10+n()*14;z.compose(new H(Math.cos(j)*ye,ue/2,Math.sin(j)*ye),new _s().setFromEuler(new Hi(0,n()*Math.PI,0)),new H(pe,ue,pe)),de.setMatrixAt(Y,z)}e.add(de);for(let Y=0;Y<5;Y+=1){const j=Y*1.3+.4,ye=new Ue(new sn(6,8,150,6),new Tt({map:ve.map,emissiveMap:ve.glow,emissive:16777215,emissiveIntensity:1,roughness:.6}));ye.position.set(Math.cos(j)*150,75,Math.sin(j)*150),e.add(ye);const ue=new Ue(new sn(4,6,6,6,1,!0),new Gt({color:new Qe(q[Y%q.length]),toneMapped:!1,side:Zn}));ue.position.set(ye.position.x,153,ye.position.z),e.add(ue)}const ee=r?24:48,xe=new qt(1.9,.5,.25),Ve=new Gt({color:16777215,toneMapped:!1}),Pe=new lc(xe,Ve,ee),We=[];for(let Y=0;Y<ee;Y+=1){const j=Y%2,ye=Y%4<2?1:-1;We.push({lane:(ye>0?2.5:-2.5)+(n()-.5),along:n()*240-120,speed:ye*(9+n()*7),axis:j}),Pe.setColorAt(Y,ye>0?new Qe(3,2.8,2.2):new Qe(3,.2,.15))}e.add(Pe);const Ne=(ka[3]+ka[4])/2,Ge=new Gt({color:16763274,toneMapped:!1}),Ke=new lc(new ci(.35,8,6),Ge,40);for(let Y=0;Y<40;Y+=1){const j=Y%20*12-114,ye=Y%2===0?5.2:-5.2;z.makeTranslation(Y<20?Ne+ye:j,6,Y<20?j:Ne+ye),Ke.setMatrixAt(Y,z)}e.add(Ke);const _t=r?2500:i?9e3:5500,je=new Float32Array(_t*2*3),ut=new Float32Array(_t*2);for(let Y=0;Y<_t;Y+=1){const j=n()*60,ye=n()*40,ue=n()*60;for(let pe=0;pe<2;pe+=1)je[(Y*2+pe)*3]=j,je[(Y*2+pe)*3+1]=ye,je[(Y*2+pe)*3+2]=ue,ut[Y*2+pe]=pe}const Lt=new Kt;Lt.setAttribute("position",new Xn(je,3)),Lt.setAttribute("aEnd",new Xn(ut,1));const xt={uTime:{value:0},uFocus:{value:new H},uFlash:{value:0}},lt=new Ln({uniforms:xt,transparent:!0,depthWrite:!1,blending:ki,vertexShader:`
      attribute float aEnd;
      uniform float uTime;
      uniform vec3 uFocus;
      varying float vA;
      void main() {
        vec3 box = vec3(60.0, 40.0, 60.0);
        vec3 fall = vec3(2.0, -26.0, 1.0) * uTime;
        vec3 p = mod(position + fall - uFocus + box * 0.5, box) - box * 0.5 + uFocus;
        p += vec3(0.05, -0.9, 0.025) * aEnd;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vA = (1.0 - aEnd * 0.8) * clamp(1.0 - length(mv.xyz) / 34.0, 0.0, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uFlash;
      varying float vA;
      void main() { gl_FragColor = vec4(vec3(0.55, 0.65, 0.8) * (0.4 + uFlash * 2.0), vA * 0.5); }`}),Xe=new n1(Lt,lt);Xe.frustumCulled=!1,e.add(Xe);const rt=new Gt({color:2761792,transparent:!0,opacity:.55,depthWrite:!1,fog:!1,side:dn}),B=new Ue(new ci(320,24,12,0,Math.PI*2,0,Math.PI/2),rt);e.add(B);const bt=[];D.traverse(Y=>{(Y.name==="blink"||Y.name==="zipBeacon")&&bt.push(Y)});const Ze={solids:S,roofs:A,glass:b,zips:_,startRoof:U,sun:l,flash:0,struck:!1,support:null,ground(Y,j,ye,ue,pe){let E=cg,y=null;const O=ye*.7;for(const ce of S)ce.glass>=0&&b[ce.glass].broken>0||Y+O<ce.minX||Y-O>ce.maxX||j+O<ce.minZ||j-O>ce.maxZ||ce.top>ue+pe||ce.top>E&&(E=ce.top,y=ce);return Ze.support=y,E},push(Y,j,ye,ue){let pe=null;for(const E of S){if(E.glass>=0&&b[E.glass].broken>0||E.top<=Y.y+ue||E.bottom>=Y.y+ye)continue;const y=Math.max(E.minX,Math.min(E.maxX,Y.x)),O=Math.max(E.minZ,Math.min(E.maxZ,Y.z)),ce=Y.x-y,le=Y.z-O,_e=ce*ce+le*le;if(!(_e>=j*j)){if(_e>1e-8){const me=Math.sqrt(_e);Y.x+=ce/me*(j-me),Y.z+=le/me*(j-me)}else{const me=Y.x-E.minX,ne=E.maxX-Y.x,re=Y.z-E.minZ,Me=E.maxZ-Y.z,L=Math.min(me,ne,re,Me);L===me?Y.x=E.minX-j:L===ne?Y.x=E.maxX+j:L===re?Y.z=E.minZ-j:Y.z=E.maxZ+j}(!pe||E.top>pe.top)&&(pe=E)}}return pe},ray(Y,j){let ye=1;const ue=j.x-Y.x,pe=j.y-Y.y,E=j.z-Y.z;for(const y of S){if(y.glass>=0)continue;let O=0,ce=ye;const le=[[Y.x,ue,y.minX,y.maxX],[Y.y,pe,y.bottom,y.top],[Y.z,E,y.minZ,y.maxZ]];let _e=!1;for(const[me,ne,re,Me]of le){if(Math.abs(ne)<1e-9){if(me<re||me>Me){_e=!0;break}continue}let L=(re-me)/ne,K=(Me-me)/ne;if(L>K){const se=L;L=K,K=se}if(O=Math.max(O,L),ce=Math.min(ce,K),O>ce){_e=!0;break}}!_e&&O<ye&&(ye=O)}return ye},update(Y,j,ye,ue){xt.uTime.value=j,xt.uFocus.value.copy(ye),l.position.set(ye.x+30,ye.y+50,ye.z+20),l.target.position.copy(ye),Ze.struck=!1,Math.random()<Y/14&&(Ze.flash=1,Ze.struck=!0),Ze.flash=Math.max(0,Ze.flash-Y*2.2);const pe=Ze.flash>0?Ze.flash*(.6+.4*Math.sin(j*60)):0;c.intensity=.55+pe*ue*2.5,xt.uFlash.value=pe*ue,rt.color.setRGB(.16+pe*ue*.5,.14+pe*ue*.5,.25+pe*ue*.6);for(let E=0;E<bt.length;E+=1)bt[E].visible=Math.sin(j*2.4+E*1.7)>-.2;for(let E=0;E<We.length;E+=1){const y=We[E];y.along+=y.speed*Y,y.along>130&&(y.along-=260),y.along<-130&&(y.along+=260),y.axis===0?z.makeTranslation(Ne+y.lane,.6,y.along):z.makeTranslation(y.along,.6,Ne+y.lane),y.axis===0&&z.multiply(new Et().makeRotationY(Math.PI/2)),Pe.setMatrixAt(E,z)}Pe.instanceMatrix.needsUpdate=!0;for(const E of b)E.broken>0?(E.broken-=Y,E.broken<=0&&(E.broken=0,E.crack=0,E.mesh.visible=!0)):(E.crack=Math.max(0,E.crack-Y*.25),E.material.emissiveIntensity=E.crack*.8,E.material.emissive.setRGB(1,.6+(1-E.crack)*.4,.5+(1-E.crack)*.5),E.mesh.position.y=E.top-.06-(E.crack>.3?Math.random()*.03*E.crack:0));for(const E of J)E.intensity=30*(.85+.15*Math.sin(j*17+E.position.x))},reset(){for(const Y of b)Y.broken=0,Y.crack=0,Y.mesh.visible=!0}};return Ze}function K2(t){t.broken=14,t.crack=1,t.mesh.visible=!1}const yi=6,Us=.35,Z2=1.75,Mf=6.6,Sf=9.6,ug=24,wf=8.4,fg=.45,Q2=2.75,hg=17,J2=3.5,Fs=3,kl={relaxed:{curfew:130,perDelivery:44,zap:.14,fall:.18,rival:3.6,rivalStep:.18,drones:2,mult:.8,flares:3,hunt:13,rivalDelay:12,slow:1.3},standard:{curfew:105,perDelivery:34,zap:.2,fall:.25,rival:4.2,rivalStep:.24,drones:3,mult:1,flares:2,hunt:9,rivalDelay:8,slow:1},hard:{curfew:90,perDelivery:28,zap:.26,fall:.34,rival:4.7,rivalStep:.3,drones:4,mult:1.4,flares:1,hunt:6.5,rivalDelay:5,slow:.85}},dg={keyboard:{sprint:"Hold Shift",flare:"G or right click",shove:"F or click"},touch:{sprint:"Hold Sprint",flare:"Tap Flare",shove:"Tap Shove"},gamepad:{sprint:"Hold B",flare:"Left trigger",shove:"Right trigger"}},Ef=t=>{const e=Math.max(0,Math.ceil(t));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function j2(t){const e=new bp,n=new kn(64,16/9,.1,600);t.renderer.toneMappingExposure=1.1,t.renderer.shadowMap.enabled=!0,t.renderer.shadowMap.type=cp;const i=$2(t,e),r=t.quality==="low"?.5:1,s=t.reducedMotion?.25:1,a=new hd(t.quality==="low"?700:1600);e.add(a.points);const o=new D2(t,e,i),c=new q2(e,i),l=T2(t),f=vx(2046812,4645119,4645119);e.add(f.group);const d=k2();e.add(d.group);const h=B2();e.add(h.group);const g=new O2(e,i),x=new z2,p=new H,m=new H,u=new H,v=new H,M=new H,S=new H,A=new H,b=new $e;let _=kl.standard,w="run",P=!0,R=0,C=0,I=0,U=0,D=0,q=0,J=null,G=0,V=0,k=0,W=0,ie=.32,he=64,Ee=1,ae=!1,ve=1,de=0,z=0,ee=0,xe=0,Ve=110,Pe=0,We=0,Ne=0,Ge=0,Ke=0,_t=0,je=0,ut=0,Lt=0,xt=0,lt="pickup",Xe=i.roofs[0],rt=i.roofs[0],B=null,bt=null,Ze=0,Y=!1,j=!1,ye=!1,ue=0,pe=-1,E=null,y=0,O=0,ce=.95,le=2,_e=0,me=0,ne=0,re=!1,Me=0,L=-1,K=null,se=!1,N=dg.keyboard;const X=new Set,Z=[],oe={count:3,speed:4,radius:3,detect:.9,chase:6,aim:1.1},Se=()=>{oe.count=Math.max(1,_.drones+O-(O===0?1:0)),oe.speed=4+O*.55,oe.radius=3+O*.28+(re?.6:0),ce=Math.max(.45,.95-O*.08)*_.slow,oe.detect=ce,oe.chase=6+O*.35,oe.aim=Math.max(.7,1.15-O*.07)*_.slow,c.speed=_.rival+O*_.rivalStep+(re?.8:0)},fe=(ge,Ye,st)=>{X.has(ge)||(X.add(ge),t.hud.say(Ye,st))},Ae=(ge,Ye)=>{x.add(ge,Ye,p.x,p.y+2.1,p.z),l.play("flow");for(let st=0;st<18;st+=1){const pt=st/18*Math.PI*2;a.emit({x:p.x,y:p.y+.3,z:p.z,vx:Math.cos(pt)*4,vy:.6,vz:Math.sin(pt)*4,life:.45,size:.12,r:.5,g:2.2,b:2.6,drag:3})}fe("flow",`Flow x${x.mult.toFixed(1)}. Vaults, gap jumps, zip-lines and close calls build it: more score, more speed, more time at each drop.`,5)},Fe=()=>[{label:"Time",value:Ef(Pe)},{label:"Parcels delivered",value:`${Ke} of ${yi}`},{label:"Lost to the rival",value:Ze>0?`${_t}, ${Ze} taken back`:String(_t)},{label:"Stuns and falls",value:`${je} and ${ut}`},{label:"Flares thrown",value:`${_e}, ${me} drones lured`},{label:"Peak flow",value:`x${(1+x.peak*2).toFixed(1)}`}],we=ge=>(ge.x>-2?1:0)+(ge.z>-2?2:0),qe=(ge,Ye,st)=>Math.hypot(ge.x-Ye,ge.z-st),et=(ge,Ye,st,pt,T)=>{const F=i.roofs;for(let te=0;te<60;te+=1){const $=F[Math.floor(Math.random()*F.length)],Q=qe($,ge,Ye);if(!($===T||Q<st||Q>pt))return $}return F[Math.floor(Math.random()*F.length)]},Dt=()=>{lt="pickup";const ge=Ke===0&&_t===0;Xe=ge?et(p.x,p.z,14,30,i.roofs[D]):et(p.x,p.z,30,70,null);for(let Ye=0;!ge&&!c.carrying&&Ye<40;Ye+=1){const st=qe(Xe,p.x,p.z);if(qe(Xe,c.pos.x,c.pos.z)>st*.95&&we(Xe)===we(i.roofs[D]))break;Xe=et(p.x,p.z,30,70,null)}rt=ge?et(Xe.x,Xe.z,28,55,Xe):et(Xe.x,Xe.z,45,100,Xe);for(let Ye=0;!ge&&Ye<30&&we(rt)===we(Xe);Ye+=1)rt=et(Xe.x,Xe.z,40,100,Xe);Ke===yi-1&&(rt=et(Xe.x,Xe.z,70,160,Xe)),d.group.visible=!0,d.place(Xe.siteX,Xe.top,Xe.siteZ),h.group.visible=!1},Wt=(ge,Ye)=>{v.set(p.x,p.y+1.5,p.z),Ye?u.copy(v):(u.x+=(v.x-u.x)*Math.min(1,ge*14),u.z+=(v.z-u.z)*Math.min(1,ge*14),u.y+=(v.y-u.y)*Math.min(1,ge*8));const st=w==="zip"?6.6:5.2,pt=Math.cos(ie)*st;M.set(u.x+Math.sin(W)*pt,u.y+Math.sin(ie)*st,u.z+Math.cos(W)*pt);const T=i.ray(u,M);T<1&&M.sub(u).multiplyScalar(Math.max(.12,T-.06)).add(u),n.position.copy(M),xe>.001&&(n.position.x+=(Math.random()-.5)*xe*s,n.position.y+=(Math.random()-.5)*xe*s,xe*=Math.max(0,1-ge*8)),n.lookAt(u.x,u.y+.35,u.z);const F=64+(ae?8:0)*s+(w==="zip"?10*s:0);he+=(F-he)*Math.min(1,ge*5),Math.abs(n.fov-he)>.01&&(n.fov=he,n.updateProjectionMatrix())},ii=()=>{const ge=i.roofs[D];p.set(ge.siteX+1.2,ge.top+.05,ge.siteZ+1.2),ge.skylight&&p.set(ge.siteX,ge.top+.05,ge.siteZ),m.set(0,0,0),w="run",J=null,P=!0,U=ge.top,Wt(0,!0)},ri=ge=>{ve=Math.max(0,ve-ge),z=1,de=1.1,xe=Math.max(xe,.4)},on={spotted(){l.play("spotted"),x.lose(.2),t.hud.say(`Spotted. Break the beam: sprint out, drop off the edge or throw a flare (${N.flare}).`,2.5)},slipped(){Y||Ae(.15,"Close call")},zapRival(ge,Ye,st){Y||(c.stagger=Math.max(c.stagger,3),ne+=1,l.play("dazzle"),a.burst(c.pos.x,c.pos.y+1.1,c.pos.z,40,5,.6,.16,2.4,.5,2.2),a.burst((ge+c.pos.x)/2,(Ye+c.pos.y)/2,(st+c.pos.z)/2,12,2,.3,.1,.6,1.6,2.4),Ae(.25,"Drone on her"),t.hud.say("A lured drone stunned the rival.",2.5))},lost(){l.play("lost")},zap(ge,Ye,st){if(de>0||Y)return;je+=1,ri(_.zap),x.lose(.5),Ee=Math.max(0,Ee-.35);const pt=Math.hypot(p.x-ge,p.z-st)||1;m.x+=(p.x-ge)/pt*3,m.z+=(p.z-st)/pt*3,l.play("zap"),a.burst(p.x,p.y+1.1,p.z,30,5,.5,.18,.6,1.6,2.4)}},An=ge=>{_t+=1,re=!1,Se(),c.carrying=!0,c.stagger=.4,B=et(c.pos.x,c.pos.z,30,80,null),bt=ge?rt:null,l.play("steal"),a.burst(c.pos.x,c.pos.y+1,c.pos.z,30,4,.7,.2,2.4,.4,1.4),t.hud.say(ge?`She snatched your parcel. Catch her and shove (${N.shove}) to take it back, or take the new job.`:"The rival got there first. A new job is posted.",4),Dt()},en=()=>{Ke+=1;const ge=Math.round((500+Math.min(60,Ve)*5+ve*150)*_.mult*x.mult);Ne+=ge;const Ye=Math.round(x.value*12);if(Ve+=_.perDelivery+Ye,ve=Math.min(1,ve+.2),le=Math.min(Fs,le+1),l.play("deliver"),a.burst(rt.siteX,rt.top+1.5,rt.siteZ,80,7,1.4,.2,.6,2.4,1,1.2),Ke>=yi){Ge=1,Y=!0,l.play("win"),t.store.set("best",Math.max(Ne,Number(t.store.get("best"))||0)),t.end({won:!0,title:"All six delivered",reason:`Every parcel reached its door with ${Ef(Ve)} of curfew to spare.`,results:Fe()});return}O+=1,re=!1,Se(),o.ensure(oe.count,p.x,p.z);const st=yi-Ke;t.hud.say(st===1?`Delivered, +${_.perDelivery+Ye}s and a flare. One parcel left, and the whole patrol is up.`:`Delivered, +${_.perDelivery+Ye}s and a flare. ${st} to go. The patrols are tightening.`,4),Dt()},mn=(ge,Ye)=>{Y=!0,l.play("lose"),t.store.set("best",Math.max(Ne,Number(t.store.get("best"))||0)),t.end({won:!1,title:ge,reason:Ye,results:Fe()})};let ln=null;const si=new $e;let Vr="";const Go=ge=>{if(t.quality==="low"){ge.render(e,n);return}if(ge.getDrawingBufferSize(si),!ln){const st=new Nn(si.x,si.y,{type:In,samples:t.quality==="high"?4:0});ln=new _2(ge,st),ln.addPass(new x2(e,n)),ln.addPass(new ma(new $e(si.x/2,si.y/2),.65,.6,.82)),ln.addPass(new M2)}const Ye=`${si.x}x${si.y}`;Ye!==Vr&&(Vr=Ye,ln.setSize(si.x,si.y)),ln.render()},Sa=ge=>{We+=ge,i.update(ge,We,u,r*s),i.struck&&l.play("thunder"),d.update(We),h.update(We);const Ye=t.quality==="low"?10:26;for(let st=0;st<Ye*ge*10;st+=1){const pt=p.x+(Math.random()-.5)*18,T=p.z+(Math.random()-.5)*18,F=i.ground(pt,T,.05,999,0);F<2||a.emit({x:pt,y:F+.05,z:T,vx:(Math.random()-.5)*.8,vy:1+Math.random(),vz:(Math.random()-.5)*.8,life:.25,size:.05,r:.5,g:.6,b:.75,lift:-9})}t.renderer.getDrawingBufferSize(b),a.update(ge,b.y,n.fov)},Wr={landed(ge,Ye,st){l.play("ignite");const pt=o.decoy(ge,st,6.5,24);me+=pt,pt>0&&l.play("lure");const T=Math.hypot(c.pos.x-ge,c.pos.z-st)<4.5;T&&(c.stagger=Math.max(c.stagger,3.5),ne+=1,l.play("dazzle"),a.burst(c.pos.x,c.pos.y+1.4,c.pos.z,30,4,.5,.14,2.6,2.2,2.6),Ae(.2,"Dazzled")),T?t.hud.say(pt>0?"Flare in her eyes, and the drones are on it.":"Flare in her eyes. The rival is dazzled.",2.5):pt>0?t.hud.say(`${pt===1?"A drone swings":`${pt} drones swing`} onto the flare. Go.`,2.5):t.hud.say("The flare burns, but no drone is close enough to see it.",2.5)}},du=ge=>ge.device==="touch"?"Tap Zip":ge.device==="gamepad"?"Press X":"Press E",Vo={scene:e,camera:n,render:Go,start(ge){_=ge.difficulty==="hard"?kl.hard:ge.difficulty==="relaxed"?kl.relaxed:kl.standard,O=0,re=!1,Se(),i.reset();const Ye=i.roofs[i.startRoof];D=i.startRoof,p.set(Ye.x,Ye.top,Ye.z+2),m.set(0,0,0),w="run",J=null,P=!0,R=0,C=0,I=0,U=Ye.top,W=0,ie=.32,k=Math.PI,Ee=1,ae=!1,ve=1,de=0,z=0,ee=0,xe=0,Ve=_.curfew,Pe=0,Ne=0,Ge=0,Ke=0,_t=0,je=0,ut=0,Lt=0,Y=!1,j=!0,ye=!1,ue=0,pe=-1,E=null,y=0,B=null,bt=null,Ze=0,le=_.flares,_e=0,me=0,ne=0,Me=0,L=i.startRoof,K=null,se=!1,X.clear(),x.reset(),g.reset(p.x,p.z,Ye),o.clear(),o.ensure(oe.count,p.x,p.z),a.clear(),Dt();const st=et(Xe.x,Xe.z,30,60,Ye);c.place(st.siteX,st.siteZ),c.stagger=_.rivalDelay,Wt(0,!0);const pt=Number(t.store.get("best"))||0;t.hud.say(`Six parcels before the curfew siren. Follow the amber marker to the first pickup.${pt>0?` Best: ${pt}.`:""}`,5)},update(ge,Ye){Pe+=ge,N=dg[Ye.device],Ve-=ge,de=Math.max(0,de-ge),z=Math.max(0,z-ge*2),ee=Math.max(0,ee-ge*1.6),Lt=Math.max(0,Lt-ge),W-=Ye.look.x,ie=Math.max(-.25,Math.min(1.2,ie-Ye.look.y));let st=-Math.sin(W)*Ye.move.y+Math.cos(W)*Ye.move.x,pt=-Math.cos(W)*Ye.move.y-Math.sin(W)*Ye.move.x;const T=Math.min(1,Math.hypot(st,pt));if(T>.001){const Oe=Math.hypot(st,pt);st/=Oe,pt/=Oe}Ye.pressed("jump")&&(C=.14),C=Math.max(0,C-ge);const F=ae;ae=w==="run"&&Ye.held("dash")&&T>.3&&Ee>.02,ae?Ee=Math.max(0,Ee-ge*.24):Ee=Math.min(1,Ee+ge*(P?.2:.08)),ae&&!F&&P&&l.play("sprint"),ae&&(se=!0),!se&&Pe>3&&T>.5&&P&&fe("sprint",`${N.sprint} to sprint. Stamina refills when you ease off.`,4),oe.detect=ce*(1+x.value*.6);let te=-1;if(w==="run"){for(let Oe=0;Oe<i.zips.length;Oe+=1){const Ie=i.zips[Oe];if(Math.hypot(Ie.a.x-p.x,Ie.a.z-p.z)<2.1&&p.y>Ie.base-1&&p.y<Ie.a.y){te=Oe;break}}te>=0&&te!==pe&&t.hud.say(`${du(Ye)} to ride the zip-line`,2.5),pe=te,te>=0&&Ye.pressed("use")&&(J=i.zips[te],w="zip",G=.4,V=Math.max(5,Math.hypot(m.x,m.z)),l.play("zip"),E=null,Ae(.12,"Zip-line"))}if(w==="zip"&&J){V=Math.min(hg,V+ge*11),G+=V*ge;const Oe=G/J.length;p.copy(J.a).addScaledVector(J.dir,G),p.y-=1.95+Math.sin(Math.min(1,Oe)*Math.PI)*J.length*.015,k=Math.atan2(J.dir.x,J.dir.z),Math.random()<ge*40&&a.emit({x:p.x,y:p.y+1.95,z:p.z,vx:(Math.random()-.5)*2,vy:Math.random(),vz:(Math.random()-.5)*2,life:.3,size:.07,r:2.5,g:2,b:1.2,lift:-6}),(G>=J.length-.4||C>0)&&(m.set(J.dir.x*V*.75,C>0?5:1,J.dir.z*V*.75),C=0,w="run",J=null,P=!1,U=Math.max(U,p.y))}else if(w==="vault"){q+=ge/.28;const Oe=Math.min(1,q),Ie=1-Math.pow(1-Oe,2);p.lerpVectors(S,A,Ie),p.y=S.y+(A.y-S.y)*Math.min(1,Ie*1.4),Oe>=1&&(w="run",P=!0,m.y=0,U=p.y)}else{const Oe=(ae?Sf:Mf)*(1+x.speed),ot=Math.min(1,ge*(P?12:3.2));m.x+=(st*T*Oe-m.x)*ot,m.z+=(pt*T*Oe-m.z)*ot,P?R=.12:R=Math.max(0,R-ge),C>0&&R>0&&(m.y=wf,P=!1,R=0,C=0,l.play("jump"),E=null),m.y-=ug*ge,m.y<-30&&(m.y=-30),p.x+=m.x*ge,p.z+=m.z*ge,p.y+=m.y*ge;const mt=i.push(p,Us,Z2,fg);if(mt&&mt.glass<0&&T>.3){const ft=mt.top-p.y;mt.minX-Us-.05<=p.x&&p.x<=mt.maxX+Us+.05&&mt.minZ-Us-.05<=p.z&&p.z<=mt.maxZ+Us+.05&&ft>0&&ft<=Q2&&(ft<=1.4||!P)&&(w="vault",q=0,S.copy(p),A.set(p.x+st*.75,mt.top+.02,p.z+pt*.75),A.x=Math.max(mt.minX+.1,Math.min(mt.maxX-.1,A.x)),A.z=Math.max(mt.minZ+.1,Math.min(mt.maxZ-.1,A.z)),m.y=0,l.play("vault"),Ne+=Math.round(5*x.mult),Ae(.08,"Vault"))}if(w==="run"){const ft=i.ground(p.x,p.z,Us,p.y,P?fg:.05),it=i.support;p.y<=ft+.001&&m.y<=0?(!P&&I>.25&&(l.play("land"),I>.7&&(xe=Math.max(xe,.12)),a.burst(p.x,ft+.1,p.z,10,2.5,.35,.08,.5,.6,.8),I>.4&&it&&it.roof>=0&&L>=0&&it.roof!==L&&Ae(.14,"Gap jump")),p.y=ft,m.y=0,P=!0):P&&m.y<=0&&p.y-ft<.4?(p.y=ft,m.y=0):P=!1,P?(I=0,U=p.y,it&&it.roof>=0&&it.glass<0&&(D=it.roof),it&&it.roof>=0&&(L=it.roof),E=it&&it.glass>=0?i.glass[it.glass]:null):(I+=ge,E=null)}}if(E&&E.broken===0){E.crack+=ge*(ae?1.05:1.35);const Oe=Math.floor(E.crack*3);Oe>y&&(y=Oe,l.play("crack")),E.crack>=1&&(K2(E),l.play("shatter"),a.burst(E.x,E.top,E.z,70,5,1,.1,1.2,1.5,1.9,-6),t.hud.say("The skylight gave way!",2),P=!1,E=null)}else y=0;E&&fe("glass","Wet glass cracks underfoot. Keep moving or it gives way.",3),K&&K!==E&&K.broken===0&&K.crack>.5&&Ae(.2,"Off the glass"),K=E,w==="run"&&!P&&(p.y<U-5.5||p.y<2)&&(ut+=1,l.play("fall"),ri(_.fall),x.lose(1),ee=1,t.hud.say(lt==="carry"?"A long drop. You kept the parcel, but it cost you.":"A long drop. Back to the last solid roof.",3),ii());const $=Math.hypot(m.x,m.z);if(P&&w==="run"&&$>1&&(xt-=ge*$,xt<=0&&(xt=2.3,l.play("step"))),w==="run"&&$>.3){let Oe=Math.atan2(m.x,m.z)-k;for(;Oe>Math.PI;)Oe-=Math.PI*2;for(;Oe<-Math.PI;)Oe+=Math.PI*2;k+=Oe*Math.min(1,ge*14)}if(lt==="pickup")Math.hypot(p.x-Xe.siteX,p.z-Xe.siteZ)<1.5&&Math.abs(p.y-Xe.top)<1.6&&w!=="zip"&&(lt="carry",d.group.visible=!1,h.group.visible=!0,h.place(rt.siteX,rt.top,rt.siteZ),Ne+=Math.round(100*_.mult*x.mult),l.play("pickup"),a.burst(p.x,p.y+1,p.z,40,4,.8,.15,2.4,1.3,.3,1),Ke===yi-1?(re=!0,Me=2.5,Se(),o.ensure(oe.count+2,p.x,p.z),i.flash=1,xe=Math.max(xe,.25),l.play("siren"),t.hud.say(`The last parcel is hot. Drones will hunt you to the beacon: a flare (${N.flare}) breaks their lock.`,5)):Ke===0?t.hud.say("Parcel in the bag. Get it to the green beacon, and keep it from the rival.",4):t.hud.say("Parcel in the bag. Green beacon, and watch for the rival.",3));else if(Math.hypot(p.x-rt.siteX,p.z-rt.siteZ)<2.4&&Math.abs(p.y-rt.top)<2&&w!=="zip"&&(en(),Y))return;let Q=Xe.siteX,Re=Xe.siteZ;c.carrying&&B?(Q=B.siteX,Re=B.siteZ):lt==="carry"&&(Q=p.x,Re=p.z);const ze=c.update(ge,Q,Re,!0,c.carrying?.8:lt==="carry"?.88:1);c.carrying&&ze<1?(c.carrying=!1,B=null,bt=null,c.stagger=1):!c.carrying&&lt==="pickup"&&ze<1&&Math.abs(c.pos.y-Xe.top)<2.5?An(!1):!c.carrying&&lt==="carry"&&c.stagger<=0&&Math.hypot(c.pos.x-p.x,c.pos.z-p.z)<1&&Math.abs(c.pos.y-p.y)<1.5&&de<=0&&w!=="zip"&&An(!0);const be=Math.hypot(c.pos.x-p.x,c.pos.z-p.z,c.pos.y-p.y);if(Ye.pressed("primary"))if(Lt<=0)if(Lt=J2,a.burst(p.x+Math.sin(k)*.8,p.y+1.1,p.z+Math.cos(k)*.8,16,3,.3,.12,.5,1.8,2.4),be<2.6){c.stagger=2.8,Ne+=Math.round(60*_.mult*x.mult),l.play("shove"),xe=Math.max(xe,.15);const Oe=be||1;c.pos.x+=(c.pos.x-p.x)/Oe*1.2,c.pos.z+=(c.pos.z-p.z)/Oe*1.2,a.burst(c.pos.x,c.pos.y+1.1,c.pos.z,24,3.5,.4,.14,2.6,.5,1.8),c.carrying&&bt&&lt==="pickup"?(rt=bt,bt=null,c.carrying=!1,B=null,c.stagger=3.5,Ze+=1,lt="carry",d.group.visible=!1,h.group.visible=!0,h.place(rt.siteX,rt.top,rt.siteZ),l.play("pickup"),a.burst(p.x,p.y+1,p.z,40,4,.8,.15,2.4,1.3,.3,1),Ae(.3,"Taken back"),t.hud.say("Taken back! Back to the green beacon.",2.5)):(Ae(.1,"Shove"),t.hud.say("Shoved her off balance.",1.5))}else l.play("jump");else l.play("tick");if(lt==="carry"&&be<9&&!c.carrying&&fe("rival",`The rival is closing in. ${N.shove} shoves her; a flare at her feet dazzles her.`,4),Ye.pressed("secondary")&&(le>0?(le-=1,_e+=1,g.throw(p.x,p.y,p.z,-Math.sin(W),-Math.cos(W),m.x,m.z),l.play("flare"),a.burst(p.x-Math.sin(W)*.6,p.y+1.5,p.z-Math.cos(W)*.6,14,2.5,.3,.1,2.6,.8,.3)):(l.play("empty"),t.hud.say("Out of flares. Red canisters on the roofs hold more, and every delivery pays one.",2.5))),w!=="zip"&&g.collect(p.x,p.y,p.z)&&(l.play("cache"),a.burst(p.x,p.y+.8,p.z,36,3.5,.6,.14,2.6,.6,.3,1),le<Fs?le+=1:Ne+=Math.round(50*x.mult),X.has("cache")?t.hud.say(le<Fs?"Flare picked up.":"Bag full of flares: bonus points.",1.5):fe("cache",`A flare. ${N.flare} throws it where you look: drones chase the light, and it dazzles the rival.`,5)),g.update(ge,We,p.x,p.z,a,Wr),re&&lt==="carry"&&(Me-=ge,Me<=0&&(Me=_.hunt,o.hunt(p.x,p.z,8)&&(l.play("hunt"),t.hud.say("A drone is hunting you. Break line with a flare or a zip-line.",2.5)))),o.update(ge,We,p,oe,w==="zip",on,c.pos),o.threat>.12&&fe("beam",`Searchlight! Get out of the pool before it turns red, or throw a flare (${N.flare}).`,4),x.update(ge,$>2||w!=="run"),x.value>.55&&$>3&&Math.random()<ge*40*x.value&&a.emit({x:p.x+(Math.random()-.5)*.4,y:p.y+.2+Math.random()*1.2,z:p.z+(Math.random()-.5)*.4,vx:-m.x*.15,vy:.2,vz:-m.z*.15,life:.5,size:.09,r:.4,g:2,b:2.6,drag:2}),Ve<=20&&!ye&&(ye=!0,l.play("siren"),t.hud.say("Twenty seconds to curfew!",3)),Ve<=10&&Math.ceil(Ve)!==ue&&(ue=Math.ceil(Ve),l.play("tick")),Ve<=0){l.play("siren"),mn("The siren sounded",`Curfew fell with ${yi-Ke} parcel${yi-Ke===1?"":"s"} still out on the roofs.`);return}if(ve<=0){mn("Grounded for the night",je>ut?"The patrol drones stunned you one time too many.":"Too many hard falls. You limp home empty-handed.");return}Ge=Math.max(Ge,Math.min(.99,(Ke+(lt==="carry"?.4:0))/yi)),f.group.position.copy(p),f.group.rotation.y=k,f.update(ge,{time:We,speed:P?$/Mf:.3,air:!P&&w==="run",hang:w==="zip",vault:w==="vault"?Math.min(1,q):0,carrying:lt==="carry",hurt:z}),f.group.visible=!(de>0&&!t.reducedMotion&&Math.floor(We*16)%2===0),Wt(ge,!1),Sa(ge),l.update(ge,{drone:Math.max(0,1-o.nearest/22),threat:o.threat,zip:w==="zip"?V/hg:0,tension:re?1:Math.min(1,O/5*.7+(Ve<30?.3:0)+o.threat*.3),speed:Math.min(1,$/Sf)});const Ce=t.hud;Ce.objective(lt==="pickup"?`Pick up parcel ${Ke+1} of ${yi} at the amber marker`:re?"Last parcel: reach the green beacon. You are hunted.":`Deliver parcel ${Ke+1} of ${yi} to the green beacon`),Ce.meter("health","Vitals",ve),Ce.meter("stamina","Stamina",Ee),Ce.meter("flow",`Flow x${x.mult.toFixed(1)}`,x.value),Ce.meter("alert","Detection",o.threat>.02?o.threat:null),Ce.counter("curfew","Curfew",Ef(Ve)),Ce.counter("parcels","Parcels",`${Ke} / ${yi}`),Ce.counter("flares","Flares",`${le} / ${Fs}`),Ce.counter("score","Score",String(Ne));const ke=[];lt==="pickup"?ke.push({x:Xe.siteX,y:Xe.top+2.2,z:Xe.siteZ,color:"rgba(255, 166, 64, 0.95)",urgent:!0}):ke.push({x:rt.siteX,y:rt.top+2.8,z:rt.siteZ,color:"rgba(93, 255, 143, 0.95)",urgent:!0}),ke.push({x:c.pos.x,y:c.pos.y+2.2,z:c.pos.z,color:"rgba(255, 63, 164, 0.9)",urgent:bt!==null}),Z.length=0,le<Fs&&g.cachesNear(p.x,p.z,34,Z);for(const Oe of Z)ke.push({x:Oe.x,y:Oe.y+1.4,z:Oe.z,color:"rgba(255, 96, 70, 0.9)"});te>=0&&ke.push({x:i.zips[te].a.x,y:i.zips[te].a.y+.6,z:i.zips[te].a.z,color:"rgba(70, 224, 255, 0.95)"});const tt=E?{x:p.x,y:p.y+2.2,z:p.z,progress:E.crack}:null;V2(Ce.canvas,Ce.layout(),{camera:n,markers:ke,playerX:p.x,playerZ:p.z,health:Math.min(ve,1-ee*.6),hurt:Math.max(z,ee),channel:tt,reducedMotion:t.reducedMotion,time:We,pops:x.pops,glow:{flow:x.value,hunted:o.hunting>0?1:0}})},idle(ge){Y||(W+=ge*(j?.1:.06)),z=Math.max(0,z-ge*2),Wt(ge,!1),f.group.position.copy(p),f.update(ge,{time:We,speed:0,air:!1,hang:!1,vault:0,carrying:lt==="carry"&&j&&!Y,hurt:0}),f.group.visible=!0,o.update(ge,We,p,oe,!0,null),c.update(ge,c.pos.x,c.pos.z,!1),g.update(ge,We,p.x,p.z,a,null),Sa(ge),l.update(ge,{drone:Math.max(0,1-o.nearest/22),threat:0,zip:0,tension:.1,speed:0}),G2(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(Ne)),progress:Ge,health:ve,stats:{runSpeed:Mf,sprintSpeed:Sf,jumpHeight:Math.round(wf*wf/(2*ug)*100)/100,stamina:Math.round(Ee*100)/100,carrying:lt==="carry"?1:0,capacity:1,stunDamage:_.zap,patrolDrones:oe.count,patrolLevel:O,curfewSeconds:Math.max(0,Math.ceil(Ve)),flares:le,maxFlares:Fs,flow:Math.round(x.value*100)/100,scoreMultiplier:Math.round(x.mult*10)/10,dronesLured:me,rivalDazzled:ne,parcelsRetaken:Ze,hunted:re?1:0}}}},Xr=i.roofs[i.startRoof];return p.set(Xr.x,Xr.top,Xr.z+2),U=Xr.top,k=Math.PI,W=.6,ie=.3,Se(),o.ensure(oe.count,p.x,p.z),c.place(i.roofs[i.startRoof+1].siteX,i.roofs[i.startRoof+1].siteZ),d.group.visible=!1,h.group.visible=!1,f.group.rotation.y=k,Wt(0,!0),Vo}const eb={title:"Rooftop",tagline:"Six parcels. One night. No street level.",briefing:"Run, vault and zip-line across a rain-soaked city to deliver six parcels before the curfew siren. Slip the drone searchlights, keep off the wet glass and beat the rival courier to every pickup. Flares pull the drones away, and a run of clean moves builds flow for more speed, score and time.",theme:{accent:"#46e0ff",ink:"#e8eef8",surface:"#0a0f1c"},actions:{jump:"Jump",dash:"Sprint",use:"Zip",primary:"Shove",secondary:"Flare"},options:[{id:"difficulty",label:"Difficulty",choices:[{id:"standard",label:"Normal"},{id:"relaxed",label:"Easy"},{id:"hard",label:"Hard"}]}],setup:j2},tb=["primary","secondary","jump","dash","use"],pg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],mg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Bl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},nb={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Tf=56,ib=.16;class rb{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,c=Math.min(o,Tf);this.stickVector={x:s/o*(c/Tf),y:-a/o*(c/Tf)};const l=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-l.left,y:this.stickOrigin.y-l.top,dx:s/o*c,dy:a/o*c})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,g;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const x of n)Bl[x]&&o.add(Bl[x]);for(const x of this.tapped)Bl[x]&&o.add(Bl[x]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let c=[];try{typeof navigator.getGamepads=="function"&&(c=navigator.getGamepads())}catch{}let l=!1;for(const x of c){if(!x||!x.connected)continue;const p=A=>Math.abs(x.axes[A]??0)>ib?x.axes[A]:0,m=p(0),u=p(1),v=p(2),M=p(3);let S=m!==0||u!==0||v!==0||M!==0;i+=m,r-=u,s+=v*2.6*e,a-=M*1.8*e;for(const[A,b]of Object.entries(nb))(h=x.buttons[Number(A)])!=null&&h.pressed&&(o.add(b),S=!0);(g=x.buttons[9])!=null&&g.pressed&&(l=!0),S&&(this.device="gamepad")}l&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=l;const f=Math.hypot(i,r);f>1&&(i/=f,r/=f);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:a*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const sb=[],Af={items:sb},gg=Af==null?void 0:Af.items,zp=(Array.isArray(gg)?gg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),ab=new Set(zp.map(t=>t.id)),vg=zp.some(t=>t.kind==="coin"),Hl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},ob={low:1,medium:1.5,high:2},lb={low:1e6,medium:16e5,high:16e5},dd=new Set,Rn=t=>(t&&dd.size<4e3&&dd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...dd],writable:!1,configurable:!1});function Le(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function cb(t,e){var se;await Gx();let n={...Hl},i={},r=0;try{const N=JSON.parse(_n.loadSaved()||"{}");if(N&&typeof N=="object"){const X=N.settings||{};n={volume:typeof X.volume=="number"?Math.min(1,Math.max(0,X.volume)):Hl.volume,sensitivity:typeof X.sensitivity=="number"?Math.min(3,Math.max(.2,X.sensitivity)):Hl.sensitivity,invertY:X.invertY===!0,quality:["low","medium","high"].includes(X.quality)?X.quality:Hl.quality,reducedMotion:typeof X.reducedMotion=="boolean"?X.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},N.store&&typeof N.store=="object"&&(i=N.store),typeof N.best=="number"&&Number.isFinite(N.best)&&(r=Math.max(0,Math.floor(N.best)))}}catch{}const s=()=>_n.save(JSON.stringify({settings:n,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),c=a.has("still"),l=Le("canvas",{id:"toki-view",tabindex:0}),f=Le("canvas",{id:"toki-hud-canvas"}),d=Le("div",{class:"toki-objective"}),h=Le("div",{class:"toki-meters"}),g=Le("div",{class:"toki-counters"}),x=Le("div",{class:"toki-say",role:"status"}),p=Le("div",{class:"toki-crosshair",hidden:!0}),m=Le("div",{class:"toki-say-room"},[x]),u=Le("div",{id:"toki-hud"},[d,h,g,m,p]),v=Le("div",{class:"toki-safe"}),M=Le("div",{class:"toki-stick",hidden:!0},[Le("div",{class:"toki-knob"})]),S=Le("div",{class:"toki-touch-buttons",hidden:!0}),A=Le("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Xe()}),b=Le("div",{id:"toki-screen",hidden:!0}),_=Le("div",{id:"toki-shell"},[l,f,u,M,S,A,b,v]);_.style.setProperty("--accent",t.theme.accent),_.style.setProperty("--ink",t.theme.ink),_.style.setProperty("--surface",t.theme.surface),e.replaceChildren(_),document.title=t.title;const w=new h2({canvas:l,antialias:n.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=n.quality!=="low",w.shadowMap.type=cp,w.toneMapping=lu,w.info.autoReset=!1;let P=1,R=0,C=!1;const I=()=>{const N=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),X=Math.sqrt(lb[n.quality]/N),Z=Math.min(window.devicePixelRatio||1,ob[n.quality],X)*P;Math.abs(Z-w.getPixelRatio())>.01&&w.setPixelRatio(Z)};I();const U=new AudioContext,D=U.createGain(),q=U.createAnalyser();q.fftSize=512,D.gain.value=n.volume,D.connect(q),q.connect(U.destination);const J=new Float32Array(q.fftSize);let G=0;const V=new Map,k=new Map;let W=0,ie=null,he=!1;const Ee=[],ae=()=>{const N=_.getBoundingClientRect(),X=e.clientWidth||1,Z=e.clientHeight||1,oe=mn=>{const ln=mn.getBoundingClientRect();return ln.width<1||ln.height<1?null:Object.freeze({left:Math.floor(ln.left-N.left),top:Math.floor(ln.top-N.top),right:Math.ceil(ln.right-N.left),bottom:Math.ceil(ln.bottom-N.top)})},Se=window.getComputedStyle(v),fe=mn=>Math.max(0,Math.round(parseFloat(mn)||0)),Ae=Object.freeze({top:fe(Se.paddingTop),right:fe(Se.paddingRight),bottom:fe(Se.paddingBottom),left:fe(Se.paddingLeft)}),Fe=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),we=oe(d),qe=oe(h),et=oe(g),Dt=oe(m),Wt=oe(S),ii=oe(A);let ri=Ae.left,on=Ae.top,An=X-Ae.right,en=Z-Ae.bottom;for(const mn of[we,ii,et,qe,Dt])mn&&(mn.top+mn.bottom<Z?on=Math.max(on,mn.bottom):en=Math.min(en,mn.top));return Wt&&Wt.top<en&&Wt.bottom>on&&((Wt.left-ri)*(en-on)>=(An-ri)*(Wt.top-on)?An=Math.min(An,Wt.left):en=Wt.top),An=Math.max(ri,An),en=Math.max(on,en),Object.freeze({width:X,height:Z,shape:Fe==="upright"||Fe==="short"?Fe:"wide",touch:!A.hidden,inset:Ae,objective:we,meters:qe,counters:et,say:Dt,actions:Wt,pause:ii,free:Object.freeze({left:ri,top:on,right:An,bottom:en})})},ve={layout(){return ie??(ie=ae())},onLayout(N){typeof N=="function"&&Ee.length<8&&Ee.push(N)},objective(N){d.textContent!==N&&(ie=null),d.textContent=Rn(N),d.hidden=!N},meter(N,X,Z){let oe=V.get(N);if(Z===null){oe==null||oe.row.remove(),V.delete(N),ie=null;return}if(!oe){ie=null;const Se=Le("div",{class:"toki-meter-fill"}),fe=Le("div",{class:"toki-meter"},[Le("span",{text:Rn(X)}),Le("div",{class:"toki-meter-track"},[Se])]);h.append(fe),oe={row:fe,fill:Se},V.set(N,oe)}oe.fill.style.width=`${Math.round(Math.min(1,Math.max(0,Z))*100)}%`},counter(N,X,Z){let oe=k.get(N);if(Z===null){oe==null||oe.row.remove(),k.delete(N),ie=null;return}if(!oe){ie=null;const Se=Le("strong"),fe=Le("div",{class:"toki-counter"},[Le("span",{text:Rn(X)}),Se]);g.append(fe),oe={row:fe,value:Se},k.set(N,oe)}oe.value.textContent!==Z&&((oe.value.textContent||"").length!==Z.length&&(ie=null),oe.value.textContent=Rn(Z))},say(N,X=4){x.textContent=Rn(N),x.hidden=!N,ie=null,window.clearTimeout(W),N&&(W=window.setTimeout(()=>{x.hidden=!0,ie=null},X*1e3))},crosshair(N){p.hidden=!N},canvas:f},de=()=>{var N;ve.objective("");for(const X of[...V.keys()])ve.meter(X,"",null);for(const X of[...k.keys()])ve.counter(X,"",null);ve.say(""),ve.crosshair(!1),(N=f.getContext("2d"))==null||N.clearRect(0,0,f.width,f.height)};let z=o?"preview":"title",ee=!1,xe={title:"",reason:"",results:[],newBest:!1};const Ve=(N,X)=>typeof N=="string"||typeof N=="number"?String(N).replace(/\s+/g," ").trim().slice(0,X):"",Pe={renderer:w,audio:{ctx:U,out:D},hud:ve,owns:N=>ab.has(N)&&_n.owns(N),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(N,X){const Z=document.createElement("canvas");return Z.width=Math.max(1,Math.min(4096,Math.floor(N))),Z.height=Math.max(1,Math.min(4096,Math.floor(X))),Z},end(N){if(z!=="playing")return;z="ended",ee=!!(N!=null&&N.won),Ne.releaseAll(),_t();const X=Math.max(0,Math.floor(je.snapshot().score||0)),Z=(Array.isArray(N==null?void 0:N.results)?N.results:[]).slice(0,6).map(Se=>({label:Ve(Se==null?void 0:Se.label,24),value:Ve(Se==null?void 0:Se.value,24)})).filter(Se=>Se.label&&Se.value),oe=X>r;oe&&(r=X,s()),xe={title:Ve(N==null?void 0:N.title,40),reason:Ve(N==null?void 0:N.reason,160),results:Z,newBest:oe},_n.gameOver(X,ee),ce("ended")},store:{get:N=>i[N],set(N,X){N.length>32||Object.keys(i).length>=16&&!(N in i)||(i[N]=typeof X=="string"?X.slice(0,120):X,s())}}};if(o){const N=(a.get("preview")||"").split(",").filter(Boolean);_n.setOwnedForPreview(N),u.hidden=!0;const X=new bp;X.background=new Qe(1645345),X.add(new rx(14673663,2105898,1.1));const Z=new cd(16777215,2.4);Z.position.set(3,5,4),Z.castShadow=!0,X.add(Z);const oe=new cd(10467327,1.2);oe.position.set(-4,2,-3),X.add(oe);const Se=new Ue(new Lo(1.6,48),new Tt({color:2369070,roughness:.9}));Se.rotation.x=-Math.PI/2,Se.receiveShadow=!0,X.add(Se);const fe=t.preview?t.preview(Pe,N):new $t,Ae=new Hr().setFromObject(fe),Fe=Ae.getSize(new H),we=Ae.getCenter(new H),qe=1.5/Math.max(Fe.x,Fe.y,Fe.z,.001),et=new $t;fe.position.sub(we),et.add(fe),et.scale.setScalar(qe),et.position.y=Fe.y*qe/2+.02,X.add(et);const Dt=new kn(38,1,.1,50);Dt.position.set(2.1,1.5,2.6),Dt.lookAt(0,.7,0);const Wt=()=>{const on=e.clientWidth||1,An=e.clientHeight||1;w.setSize(on,An,!1),Dt.aspect=on/An,Dt.updateProjectionMatrix()};new ResizeObserver(Wt).observe(e),Wt();let ii=0;const ri=on=>{c||(et.rotation.y=on*6e-4),w.info.reset(),w.render(X,Dt),ii+=1,_n.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:ii,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,audioPeak:0,camera:[Dt.position.x,Dt.position.y,Dt.position.z],yaw:0,pitch:0,device:"keyboard"}),ii===3&&_n.ready(),window.requestAnimationFrame(ri)};window.requestAnimationFrame(ri);return}const We=tb.filter(N=>typeof t.actions[N]=="string"),Ne=new rb({surface:l,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{z==="playing"?Xe():z==="paused"&&Ze==="pause"&&rt()},onTouch:()=>{Y=!0,j()},onStick:N=>{M.hidden=!N,N&&(M.style.left=`${N.x}px`,M.style.top=`${N.y}px`,M.firstElementChild.style.transform=`translate(${N.dx}px, ${N.dy}px)`)}});for(const N of We){const X=Le("button",{type:"button",class:`toki-touch toki-touch-${N}`,text:Rn(t.actions[N])}),Z=oe=>Se=>{Se.preventDefault(),Ne.setTouchAction(N,oe)};X.addEventListener("pointerdown",Z(!0));for(const oe of["pointerup","pointercancel","pointerleave"])X.addEventListener(oe,Z(!1));S.append(X)}let Ge=!1;const Ke=()=>{var N;if(Ne.device==="keyboard")try{const X=l.requestPointerLock();(N=X==null?void 0:X.catch)==null||N.call(X,()=>{})}catch{}},_t=()=>{document.pointerLockElement&&document.exitPointerLock(),Ge=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===l?Ge=!0:Ge&&z==="playing"&&(Ge=!1,Xe())}),document.addEventListener("visibilitychange",()=>{document.hidden&&z==="playing"&&Xe()}),l.addEventListener("pointerdown",N=>{window.focus(),z==="playing"&&N.pointerType==="mouse"&&Ke()});const je=t.setup(Pe),ut={};for(const N of t.options||[])ut[N.id]=((se=N.choices[0])==null?void 0:se.id)??"";let Lt=0,xt=0;const lt=()=>{de(),Ne.releaseAll(),je.start({...ut}),Lt=0,xt=0,G=0,z="playing",ce(null),U.resume(),_n.gameplayStart(),Ke(),C=!1,R=0},Xe=()=>{z==="playing"&&(z="paused",Ne.releaseAll(),_t(),U.suspend(),ce("pause"))},rt=()=>{z==="paused"&&(z="playing",ce(null),U.resume(),Ke())},B=()=>{de(),z="title",U.resume(),ce("title")};_n.onPause(()=>Xe()),_n.onContinue(()=>{z!=="ended"||ee||!vg||!je.resume||(Ne.releaseAll(),je.resume(),z="playing",ce(null),U.resume())}),window.addEventListener("keydown",N=>{N.code!=="Enter"||N.repeat||Ze!=="title"&&Ze!=="ended"&&Ze!=="pause"||(N.preventDefault(),Ze==="pause"?rt():lt())});const bt=N=>{var X;N&&(window.parent===window||(X=navigator.userActivation)!=null&&X.hasBeenActive)&&N.focus({preventScroll:!0})};let Ze=null,Y=!1;function j(){const N=Y&&Ze===null;S.hidden===N&&(ie=null,he=!0),S.hidden=!N,A.hidden=!N}let ye="title";const ue=(N,X,Z,oe=!1)=>Le("button",{id:N,type:"button",class:oe?"toki-button toki-primary":"toki-button",text:X,onclick:Z}),pe=(N,X,Z,oe)=>Le("div",{class:"toki-field"},[Le("span",{class:"toki-label",text:N}),Le("div",{class:"toki-segmented",role:"group","aria-label":N},X.map(Se=>Le("button",{type:"button",class:"toki-segment","aria-pressed":String(Z()===Se.id),text:Se.label,onclick:()=>{oe(Se.id),ce(Ze)}})))]),E=(N,X,Z,oe,Se,fe)=>{const Ae=Le("input",{type:"range",min:X,max:Z,step:oe,value:Se,"aria-label":N,oninput:()=>{fe(Number(Ae.value)),s()}});return Le("label",{class:"toki-field"},[Le("span",{class:"toki-label",text:N}),Ae])},y=(N,X,Z)=>{const oe=Le("input",{type:"checkbox","aria-label":N,oninput:()=>{Z(oe.checked),s()}});return oe.checked=X,Le("label",{class:"toki-field toki-toggle"},[Le("span",{class:"toki-label",text:N}),oe])},O=()=>zp.length>0&&_n.hasStore()?ue("toki-store","Store",()=>_n.openStore()):null;function ce(N){if(Ze=N,j(),b.hidden=N===null,b.dataset.screen=N??"",u.hidden=z!=="playing"&&z!=="paused",ie=null,N===null){b.replaceChildren(),bt(l);return}let X;if(N==="title")X=Le("div",{class:"toki-panel toki-title"},[Le("h1",{text:Rn(t.title)}),Le("p",{class:"toki-tagline",text:Rn(t.tagline)}),Le("p",{class:"toki-briefing",text:Rn(t.briefing)}),...(t.options||[]).map(Z=>pe(Rn(Z.label),Z.choices.map(oe=>({id:oe.id,label:Rn(oe.label)})),()=>ut[Z.id],oe=>{ut[Z.id]=oe})),Le("div",{class:"toki-row"},[ue("toki-play","Play",lt,!0),O(),ue("toki-settings","Settings",()=>{ye="title",ce("settings")}),ue("toki-controls","Controls",()=>{ye="title",ce("controls")})])]);else if(N==="pause")X=Le("div",{class:"toki-panel"},[Le("h2",{text:"Paused"}),Le("div",{class:"toki-column"},[ue("toki-resume","Resume",rt,!0),O(),ue("toki-settings","Settings",()=>{ye="pause",ce("settings")}),ue("toki-controls","Controls",()=>{ye="pause",ce("controls")}),ue("toki-restart","Restart",lt),ue("toki-title","Quit to title",B)])]);else if(N==="ended"){const Z=Math.max(0,Math.floor(je.snapshot().score||0)),oe=Se=>Se.toLocaleString("en-US");X=Le("div",{class:`toki-panel toki-ended ${ee?"toki-won":"toki-lost"}`},[Le("p",{class:"toki-tagline",text:ee?"Run complete":"Run over"}),Le("h2",{text:Rn(xe.title)||(ee?"You made it":"Not this time")}),xe.reason?Le("p",{class:"toki-briefing",text:Rn(xe.reason)}):null,Le("div",{class:"toki-scoreline"},[Le("div",{class:"toki-score"},[Le("span",{class:"toki-label",text:"Score"}),Le("strong",{text:oe(Z)})]),Le("div",{class:"toki-score toki-best"},[Le("span",{class:"toki-label",text:xe.newBest?"New best":"Best"}),Le("strong",{text:oe(Math.max(r,Z))})])]),xe.results.length?Le("dl",{class:"toki-results"},xe.results.flatMap(Se=>[Le("dt",{text:Rn(Se.label)}),Le("dd",{text:Rn(Se.value)})])):null,Le("div",{class:"toki-row"},[ue("toki-again","Play again",lt,!0),!ee&&vg&&je.resume&&_n.hasContinue()?ue("toki-continue","Continue",()=>_n.offerContinue()):null,O(),ue("toki-title","Title",B)])])}else if(N==="settings")X=Le("div",{class:"toki-panel"},[Le("h2",{text:"Settings"}),E("Volume",0,1,.05,n.volume,Z=>{n.volume=Z,D.gain.value=Z}),E("Look sensitivity",.2,3,.1,n.sensitivity,Z=>{n.sensitivity=Z}),y("Invert look up and down",n.invertY,Z=>{n.invertY=Z}),pe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,Z=>{n.quality=Z,w.shadowMap.enabled=Z!=="low",P=1,C=!1,R=0,I(),s()}),y("Reduce motion",n.reducedMotion,Z=>{n.reducedMotion=Z}),Le("div",{class:"toki-row"},[ue("toki-back","Back",()=>ce(ye),!0)])]);else{const Z=[["Move",pg[0][1],"Left stick"],["Look",pg[1][1],"Right stick"],...We.map(oe=>[t.actions[oe],mg[oe].keyboard,mg[oe].controller]),["Pause","Esc or P","Start"]];X=Le("div",{class:"toki-panel"},[Le("h2",{text:"Controls"}),Le("table",{class:"toki-table"},[Le("thead",{},[Le("tr",{},[Le("th",{text:""}),Le("th",{text:"Keyboard and mouse"}),Le("th",{text:"Controller"})])]),Le("tbody",{},Z.map(([oe,Se,fe])=>Le("tr",{},[Le("th",{text:oe}),Le("td",{text:Se}),Le("td",{text:fe})])))]),Le("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Le("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Le("div",{class:"toki-row"},[ue("toki-back","Back",()=>ce(ye),!0)])])}b.replaceChildren(X),b.scrollTop=0,bt(X.querySelector(".toki-primary"))}const le=()=>{var Z;const N=e.clientWidth||1,X=e.clientHeight||1;I(),w.setSize(N,X,!1),je.camera.aspect=N/X,je.camera.updateProjectionMatrix(),f.width=N,f.height=X,ie=null,he=!0,(Z=je.resize)==null||Z.call(je,N,X)};new ResizeObserver(le).observe(e),le();const _e=new H,me=new H,ne=[];let re=performance.now(),Me=0,L=0;const K=N=>{var we;const X=(N-re)/1e3;re=N;const Z=Math.min(Math.max(X,0),1/20);if(L+=1,he){he=!1;const qe=ve.layout();for(const et of Ee)et(qe)}z==="playing"?(Ne.beginFrame(Z),je.update(Z,Ne),Lt+=1,xt+=Z):(z==="title"||z==="ended")&&((we=je.idle)==null||we.call(je,Z)),w.info.reset(),je.render?je.render(w):w.render(je.scene,je.camera);const oe=X>.25;z!=="paused"&&!oe&&(ne.push(X),ne.length>90&&ne.shift());const Se=ne.reduce((qe,et)=>qe+et,0)/Math.max(1,ne.length),fe=Se>0?1/Se:0;if(L%6===0&&U.state==="running"){q.getFloatTimeDomainData(J);let qe=0;for(let et=0;et<J.length;et+=1)qe+=J[et]*J[et];G=Math.max(G,Math.sqrt(qe/J.length))}if(oe)Me=0;else if(z!=="paused"&&ne.length>=45&&!C){if(R>0)fe<R*1.1&&(C=!0,P=1,I(),ne.length=0),R=0,Me=0;else if(Me=fe<50?Me+X:0,Me>1.5&&P>.5){const qe=P===1;qe&&(R=fe),P=Math.max(.5,P*(qe?.7:.85)),I(),Me=0,ne.length=0}}const Ae=je.snapshot();je.camera.getWorldPosition(me),je.camera.getWorldDirection(_e);const Fe={phase:z,score:Math.max(0,Math.floor(Ae.score||0)),progress:Math.min(1,Math.max(0,Ae.progress||0)),health:Math.min(1,Math.max(0,Ae.health??1)),stats:Ae.stats||{},tick:Lt,runSeconds:xt,fps:fe,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,audioPeak:G,camera:[me.x,me.y,me.z],yaw:Math.atan2(_e.x,_e.z),pitch:Math.asin(Math.max(-1,Math.min(1,_e.y))),device:Ne.device};_n.report(Fe),L===2&&_n.ready(),window.requestAnimationFrame(K)};ce("title"),window.requestAnimationFrame(K)}function ub(){const t=$a.useRef(null),e=$a.useRef(!1);return $a.useEffect(()=>{e.current||!t.current||(e.current=!0,cb(eb,t.current))},[]),Cg.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}I_(document.getElementById("root")).render(Cg.jsx(ub,{}));
