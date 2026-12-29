const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./controls-panel.stage-bcpi-41J.js","./controls-panel.view-cYZSKOj_.js","./preview-host.view-C_Orl3RU.js","./diagnostics-panel.stage-CoD2HpHB.js","./scene-notes.stage-MbaGGMIn.js","./sidebar.stage-BTo0u20y.js","./toolbar.stage-DrqWSWn1.js","./theme-k4OkaWxe.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return typeof e==`function`}function t(e,t){return e!==t&&(e===e||t===t)}var n=`v1`,r=Symbol.for(`embra`),i=Symbol.for(`embra/detach`);function a(){return(globalThis[r]??={})[n]??={}}var o=class extends Set{_t(e){for(let t of this)t._t(e)}},s=(e,t)=>e===t||e.dispose===t;function c(e){let t=e[i]===void 0?e.dispose:e,n=t?.[i];if(n!==void 0)return n===!0||t}function l(e,t){let n=c(e);if(n===!0)return 0;if(n){let e=n[i];if(!e)n[i]=t;else if(e===t)return 2;else if(e.dispose)n[i]=new o([e,t]);else{let n=e;if(n.has(t))return 2;n.add(t)}}return 1}function u(e,t){let n=e[i];n===t?e[i]=!1:(n.delete(t),n.size||(e[i]=!1))}var d=(()=>{let e=()=>{};return e[i]=!0,e})();function f(e){return e[i]=!1,e}function p(e){let t=e[i];return t!==!0&&(e[i]=!0,t&&t._t(e),!0)}function m(t){return e(t)||Symbol.dispose&&e(t?.[Symbol.dispose])||e(t?.dispose)}function h(t){t&&(e(t.dispose)?t.dispose():e(t)?t():Symbol.dispose&&e(t[Symbol.dispose])&&t[Symbol.dispose]())}var g=e=>(e.f??h)(e.v);function _(e){if(e)throw e.length===1?e[0]:AggregateError(e)}function v(t,n,r){let i=e(n?.[Symbol.iterator]),a=new t(i?r:n);return i&&a.useAll(n),a}var y=(()=>{class e{constructor(e){this.disposed=!1,this._T=null,this.dispose=f(()=>{p(this.dispose)&&(this.disposed=!0,this._T?.abort(),_(e(this)))})}get signal(){return this.disposed?this._T?.signal??AbortSignal.abort():(this._T??=new AbortController).signal}}return e})();function b(e,t){e.disposed||_(t(e))}function x(e){if(e.disposed)throw ReferenceError(`disposed`)}function S(e,t){let n=e._i;if(n){let r=n.get(t);if(r){if(n.delete(t),!r.f){let t=c(r.v);if(t){let r=!1;if(e._u){for(let e of n.values())if(!e.f&&s(e.v,t)){r=!0;break}}r||u(t,e)}}return r}}}function C(e,t){let n=S(e,t);n&&g(n)}function w(e,t,n){let r=l(n.v,e);r&&(r===2&&(e._u=!0),(e._i??=new Map).set(t,n))}function T(e,t){let n=e._i;if(n)for(let[e,r]of n)!r.f&&s(r.v,t)&&n.delete(e)}function E(e){let t=e._i;if(e._i=null,e._u=!1,t){let e;for(let n of t.values())try{g(n)}catch(t){(e??=[]).push(t)}return e}}function D(e){let t=e._i;if(e._i=null,t){let e;for(let n=t.length-1;n>=0;n--)try{h(t[n])}catch(t){(e??=[]).push(t)}return e}}var O=class extends y{constructor(e){super(D),this._i=null}get size(){return this._i?.length??0}use(e){return x(this),e!=null&&l(e,this)&&(this._i??=[]).push(e),e}_t(e){let t=this._i;if(t)for(let n=t.length-1;n>=0;n--)s(t[n],e)&&t.splice(n,1)}useAll(e){x(this);for(let t of e)this.use(t)}adopt(e,t){return x(this),(this._i??=[]).push(()=>t(e)),e}flush(){b(this,D)}};function k(e,t){return v(O,e,t)}var A=class extends y{constructor(e){super(E),this._i=null,this._u=!1}get size(){return this._i?.size??0}use(e,t){if(x(this),t==null)return C(this,e),t;let n=this._i?.get(e);return(!n||n.f||n.v!==t)&&(C(this,e),w(this,e,{v:t})),t}adopt(e,t,n){return x(this),C(this,e),(this._i??=new Map).set(e,{v:t,f:n}),t}get(e){return this._i?.get(e)?.v}has(e){return!!this._i?.has(e)}keys(){return(this._i??[]).keys()}remove(e){return S(this,e)?.v}flush(e){arguments.length>0?C(this,e):b(this,E)}_t(e){T(this,e)}};function ee(e){return new A(e)}function j(e){let t=e._E;if(t){e._E=null;try{g(t)}catch(e){return[e]}}}var M=class extends y{constructor(e){super(j),this._E=null}get size(){return+!!this._E}get current(){return this._E?.v}use(e){x(this);let t=this._E;return e==null?(this.flush(),e):((!t||t.f||t.v!==e)&&(this.flush(),l(e,this)&&(this._E={v:e})),e)}adopt(e,t){return x(this),this.flush(),this._E={v:e,f:t},e}is(e){return!!this._E&&Object.is(this._E.v,e)}remove(){let e=this._E;if(e){if(this._E=null,!e.f){let t=c(e.v);t&&u(t,this)}return e.v}}_t(){this._E=null}flush(){b(this,j)}};function N(e,t){if(m(e)){let n=new M(t);return n.use(e),n}return new M(e??t)}function P(e,t){let n=f(function e(){p(e),clearTimeout(r)}),r=setTimeout(()=>{p(n),e()},t);return n}function F(e,t){let n=e._h;if(t._n=null,n!==null){let e=n._p;e._n=t,t._p=e,n._p=t}else e._h=t,t._p=t}function I(e,t){let n=t._p,r=t._n;t===e._h?(e._h=r,r!==null&&(r._p=n)):(n._n=r,r===null?e._h._p=n:r._p=n),t._p=t._n=null}var L=a()._r??={N:d,O:null,S:{_f:0,_i:[],h:0,t:0},A:{_f:0,_i:[],h:0,t:0}};function R(e){for(let t=e.h;t<e.t;t++){let n=e._i[t];n._f&=-2177,e._i[t]=void 0}e.h=e.t=0}function z(e){let t=!(L.S._f&1);t&&(L.S._f|=1);try{let n=e();return t&&L.S.h<L.S.t&&ke(0),n}catch(e){throw t&&(R(L.S),R(L.A)),e}finally{t&&(L.S._f&=-2)}}function B(e,t){return{_f:0,_n:null,_p:null,d:null,_s:e,o:t,_v:null}}function te(e,t,i){return i?Object.setPrototypeOf(t,i):t[r]=n,e.prototype=t,e}var ne={[r]:n,get value(){return this.get()},get(){let e=L.O;return this._f&88&&(Se(this),e===null&&this._h===null&&!(this._f&1)&&le(this)),e!==null&&!(this._f&1)&&fe(this,e),this._v},peek(){return this._f&2&&this._f&88&&(Se(this),this._h===null&&!(this._f&1)&&le(this)),this._v},toJSON(e){let t=this.get();return t?.toJSON?t.toJSON(e):t},toString(){return String(this.get())},valueOf(){return this.get()},subscribe(e,t){return Ee(this,e,t,!0)},dispose(){let e=this._f;if(!(e&1)){let t=e&2;this._f=t|1,t&&(this._D=null,pe(this),this._c=null);let n=this._h;for(this._h=null;n!==null;){let e=n._n;n._p=n._n=null;let t=n.o;(t._f&1028)==1028&&t.dispose(),n=e}}}},re=te(function(e,t){this._f=0,this._h=null,this.name=t?.name??``,this._v=e,this._e=t?.equal??null},{get value(){return this.get()},set value(e){this.set(e)},get(){let e=L.O;return e!==null&&!(this._f&1)&&(this._f&=-16401,fe(this,e)),this._v},set(e){let n=this._e,r=this._v;if((n===null?t(r,e):n===!1||se(n,r,e))&&(this._v=e,this._h!==null)){this._f&16?this._f&16384&&ve(this):(this._f|=16,_e(this));let e=L.S;!(e._f&1)&&e.h<e.t&&ke(0)}},update(e){this.set(e(this._v))}},ne),ie=te(function(e,t){this._f=18,this._h=null,this.name=t?.name??``,this._v=void 0,this._e=t?.equal??null,this._d=null,this._D=null,this._c=e},ne),ae=te(function(e,t){this._L=e,this.set=t},{get(){return this._L.get()},get value(){return this._L.get()},set value(e){this.set(e)},peek(){return this._L.peek()},update(e){this.set(e(this.peek()))},toJSON(e){let t=this.get();return t?.toJSON?t.toJSON(e):t},toString(){return String(this.get())},valueOf(){return this.get()},subscribe(e,t){return this._L.subscribe(e,t)}});function oe(e,t){this._f=4100|t,this._d=null,this._D=null,this._C=null,this._b=e,this.dispose=f(()=>{p(this.dispose)&&(this._f|=1,this._f&8||Te(this))})}function se(e,t,n){let r=L.O;L.O=null;try{return!e(t,n)}finally{L.O=r}}var V=[],ce=!1;function le(e){e._f&256||(e._f|=256,V.push(e),ce||(ce=!0,queueMicrotask(H)))}function H(){ce=!1;for(let e=0;e<V.length;e++){let t=V[e];t._f&=-257;let n=ue(t);n!==null&&de(n)}V.length=0}function ue(e){let t=e._f;if(e._h===null&&!(t&1)){if(t&2){e._f=(t|16)&-4097;let n=e._d;return e._d=e._D=null,n}t&32768&&e._b()}return null}function de(e){let t=e,n=null;for(;t!==null||n!==null;){if(t===null){let e=n;n=e._n,e._n=null,t=e.d;continue}let e=t.d,r=t._s;if(t._p!==null){I(r,t);let i=ue(r);if(i!==null){e!==null&&(t._n=n,n=t),t=i;continue}}t=e}}function fe(e,t){let n=t._D;if(n!==null&&n._s===e)return;let r=t._f&512,i=n===null?t._d:n.d;if(i===null||i._s!==e){let a=e._h===null?null:e._h._p;if(a!==null&&a.o===t&&(a._f&512)===r)return;let o=i;i=B(e,t),i.d=o,n===null?t._d=i:n.d=i,F(e,i)}i._f=r,t._D=i,t._f&4&&(i._v=e._v)}function pe(e){let t=e._D,n=t===null?e._d:t.d;n!==null&&(t===null?e._d=null:t.d=null,de(n))}function me(e,t){let n=!!(t&32),r=n?L.A:L.S;r._i[r.t++]=e,n&&!(r._f&1)&&(r._f|=1,queueMicrotask(Ae))}function he(e,t){let n=t&32?2048:128;e._f&n||(e._f|=n,me(e,t))}function ge(e,t){t&129||(e._f=t|128,me(e,t))}function _e(e){let t=!1;for(let n=e._h;n!==null;n=n._n){let e=n.o,r=e._f;r&2?(e._f=r|80,r&64||be(e)):(n._f&1?n._f|=2:(n._f|=1,t=!0),ge(e,r))}t&&(e._f|=16384)}function ve(e){e._f&=-16385;for(let t=e._h;t!==null;t=t._n)t._f&1&&(t._f|=2)}var ye=[];function be(e){let t=e._h,n=ye.length;for(;;){for(;t!==null;){let n=t.o,r=n._f;if(r&2){if(n._f=r|64,!(r&64)){let r=n._h;if(r!==null){t._n!==null&&ye.push(t._n),e=n,t=r;continue}}}else r&1||he(e,r);t=t._n}if(ye.length===n)return;t=ye.pop(),e=t._s}}function xe(e){return e._f&88&&(e._f&2?Se(e):e._f&=-16401),e._v}function Se(e){if(e._f&8)throw Error(`loop detected`);if(!(e._f&16)){for(let t=e._d;t!==null&&(xe(t._s),!(e._f&16));t=t.d);if(!(e._f&16)){e._f&=-65;return}}Ce(e)}function Ce(e){let n=L.O,r=!(e._f&1024)||e._d===null;e._f|=4104;try{r?(e._f^=512,e._D=null,L.O=e):L.O=null;let n=e._c(),i=e._e,a=e._v;if(i===null?t(a,n):i===!1||!(e._f&8192)||se(i,a,n)){e._v=n;for(let t=e._h;t!==null;t=t._n)t.o._f&2?t.o._f|=16:(t._f|=t._f&1?2:1,ge(t.o,t.o._f))}}finally{e._f=(e._f|8192)&-89,L.O=n,r&&pe(e)}}function we(e){let t=e._C;t!==null&&(e._C=null,Me(t))}function Te(e){e._f&=-4097,e._D=null,pe(e),e._b=L.N,we(e)}function Ee(e,t,n,r){let i=new oe(t,(n?.sync?0:32)|1024);try{Me(()=>z(()=>{let t=xe(e);if(!(e._f&1)){let n=B(e,i);n._v=t,i._d=i._D=n,F(e,n)}if(n?.immediate!==!1){i._f|=8;try{i._b(t)}finally{i._f&=-9,i._f&1&&Te(i)}}e._f&1&&i.dispose()}))}catch(e){throw i.dispose(),e}return i.dispose}function De(e){let t=L.O;L.O=null,e._f|=8;let n=!!(e._f&1024);try{if(n){let t=e._d;t._f=0;let n=t._s._v;t._v=n,e._b(n)}else we(e),e._f&1||(e._f^=512,e._D=null,L.O=e,e._C=e._b()||null)}finally{L.O=t,e._f&=-9,e._f&1?Te(e):n||pe(e)}}function Oe(e){for(let n=e._d;n!==null;n=n.d){let e=n._s;if(!(e._f&1)&&(xe(e),n._f&1)){if(!(n._f&2))return!0;let r=e._e,i=n._v,a=e._v;if(r===null?t(i,a):r===!1||se(r,i,a))return!0;n._f&=-4,n._v=e._v}}return!1}function ke(e){let t=L.O,n=L.S._f&1;L.O=null,L.S._f|=1;try{for(;L.S.h<L.S.t||e&32&&L.A.h<L.A.t;){let e=L.S.h<L.S.t?L.S:L.A,t=e===L.A,n=t?e.t:0;for(;e.h<(t?n:e.t)&&e.h<e.t;){let n=e.h++,r=e._i[n];if(e._i[n]=void 0,r._f&4)r._f&=-129,!(r._f&1)&&Oe(r)&&De(r);else if(r._f&=~(t?2048:128),!(r._f&1)){let e=r;e._h!==null&&xe(e)}}e.h===e.t&&(e.h=e.t=0)}}catch(e){throw R(L.S),R(L.A),e}finally{L.O=t,n||(L.S._f&=-2)}}function Ae(e){let t=e!==!1;try{if(L.S.h===L.S.t&&L.A.h===L.A.t)return;ke(32)}finally{t&&(L.A._f&=-2)}}function je(){Ae(!1)}function Me(e){let t=L.O;L.O=null;try{return e()}finally{L.O=t}}function U(e){return e?.[r]===n}function Ne(e,t){return new ae(e._L??e,t)}function W(e,t){return new re(e,t)}function G(e,t){return new ie(e,t)}function Pe(e){return e==null?e:e._L??e}function Fe(e){return e==null?e:L.O===null?xe(e):e.get()}function Ie(e,t){return()=>{let n=Fe(e);return L.O=null,t(n)}}function Le(e,t,n){return()=>{let r=Fe(e),i=Fe(t);return L.O=null,n(r,i)}}function Re(e,t){return()=>{let n=[];for(let t=0;t<e.length;t++)n.push(Fe(e[t]));return L.O=null,t(...n)}}function K(e,t,n){let r=Array.isArray(e),i=new ie(!r||e.length===1?Ie(Pe(r?e[0]:e),t):e.length===2?Le(Pe(e[0]),Pe(e[1]),t):Re(e.map(Pe),t),n);return i._f|=1024,i}function ze(e){return typeof e==`function`}function Be(e){return typeof e==`object`&&!!e}var Ve={active:!1,leaks:()=>[],size:0,format:()=>`No leaks.`,stop:()=>{}};function He(e){return Ve}function Ue(e,t){if(!ze(e))return He(e);let n=e(),r=Be(n)||ze(n)?n.then:void 0;return ze(r)?new Promise((e,t)=>{r.call(n,e,t)}).then(e=>({result:e,leaks:[],total:0,text:`No leaks.`})):{result:n,leaks:[],total:0,text:`No leaks.`}}function We(e){return typeof e?.nodeType==`number`}function Ge(e){return We(e?.el)&&typeof e.dispose==`function`}function Ke(e){return e.nodeType===11?[...e.childNodes]:[e]}function qe(e){if(Array.isArray(e))for(let t of e)t.remove();else e&&e.nodeType!==11&&e.remove()}function Je(e,t,n){typeof t==`object`?e.appendChild(t):n&&t!==``?e.textContent=t:e.append(t)}function Ye(e,t,n){let r=n??``;t[0]===`-`?e.setProperty(t,r):e[t]=r}function Xe(e,t,n){n==null||n===!1?e.removeAttribute(t):e.setAttribute(t,n===!0?``:n)}function Ze(e,t){let n=e.textContent;return t.subscribe(t=>{let r=t==null?``:String(t);r!==n&&(n=r,e.textContent=r)})}function Qe(e,t,n){return n.subscribe(n=>{e[t]!==n&&(e[t]=n)})}function $e(e,t,n){let r=e.getAttribute(t);return n.subscribe(n=>{let i=n==null||n===!1?null:n===!0?``:String(n);i!==r&&(r=i,i===null?e.removeAttribute(t):e.setAttribute(t,i))})}function et(e,t,n){let r=e.style,i=t[0]===`-`?r.getPropertyValue(t).trim():r[t];return n.subscribe(e=>{let n=e??``;n!==i&&(i=n,Ye(r,t,n))})}function tt(e,t){let n=!0,r=!1,i=t=>{!r&&e.value!==t&&(e.value=t)},a=t.subscribe(i,{sync:!0}),o=e.localName!==`select`,s=o?`input`:`change`,c=()=>{r||(t.set(e.value),n&&i(t.peek()))},l,u;return o&&(l=()=>{r=!0},u=()=>{r=!1,c()},e.addEventListener(`compositionstart`,l),e.addEventListener(`compositionend`,u)),e.addEventListener(s,c),()=>{n=!1,a(),e.removeEventListener(s,c),l&&(e.removeEventListener(`compositionstart`,l),e.removeEventListener(`compositionend`,u))}}function nt(e,t){let n=!0,r=t=>{e.checked!==t&&(e.checked=t)},i=t.subscribe(r,{sync:!0}),a=()=>{t.set(e.checked),n&&r(t.peek())};return e.addEventListener(`change`,a),()=>{n=!1,i(),e.removeEventListener(`change`,a)}}function rt(...e){return it(e)??G(()=>it(e,!0))}function it(e,t){if(typeof e==`string`)return e;if(!e||typeof e!=`object`)return``;if(U(e))return t?it(e.get(),!0):null;let n=``;if(Array.isArray(e))for(let r of e){let e=it(r,t);if(e===null)return null;e&&(n&&(n+=` `),n+=e)}else for(let r in e){let i=e[r];if(U(i)){if(!t)return null;i=i.get()}i&&(n&&(n+=` `),n+=r)}return n}var q=(e,t,n,r)=>{let i=r?.signal;if(i?.aborted)return d;let a=n,o=f(()=>{p(o)&&(e.removeEventListener(t,a,r),i?.removeEventListener(`abort`,o))});return r?.once&&(a=function(e){o(),typeof n==`function`?n.call(this,e):n.handleEvent(e)}),e.addEventListener(t,a,r),i?.addEventListener(`abort`,o,{once:!0}),o};function at(e,t,n,r){U(r)?e.use(Qe(t,n,r)):t[n]=r}function ot(e,t,n,r){if(n!=null&&n!==!1){if(Array.isArray(n))for(let r=0;r<n.length;r++)ot(e,t,n[r]);else if(U(n)){let r=document.createTextNode(``);e.use(Ze(r,n)),t.appendChild(r)}else Je(t,n,r)}}function st(e,t){if(typeof e!=`string`){if(e==null||e===!1)return this.disposed&&this.use(void 0),null;let t=this.use(e).el;return t.nodeType===11&&(this._F=t),t}this.disposed&&this.use(void 0);let n=document.createElement(e),r=1;if(typeof t==`object`&&t&&!(`nodeType`in t)&&!Array.isArray(t)&&!U(t)){r=2;for(let e in t){let r=t[e];if(r!==void 0&&e!==`value`&&e!==`checked`&&e!==`setup`){if(e===`attrs`)for(let e in r){let t=r[e];U(t)?this.use($e(n,e,t)):Xe(n,e,t)}else if(e===`style`)for(let e in r){let t=r[e];U(t)?this.use(et(n,e,t)):Ye(n.style,e,t)}else if(e===`on`)for(let e in r){let t=r[e];t!==void 0&&this.use(q(n,e,t))}else at(this,n,e,r)}}}if(arguments.length===r+1&&U(arguments[r]))this.use(Ze(n,arguments[r]));else for(let e=r;e<arguments.length;e++)ot(this,n,arguments[e],arguments.length===r+1);return r===2&&(t.value!==void 0&&at(this,n,`value`,t.value),t.checked!==void 0&&at(this,n,`checked`,t.checked),t.setup?.(n,this)),n}var ct=(()=>{class e extends O{}return e.prototype.h=st,e})();function lt(e){return new ct(e)}function J(e,t){let n=lt();try{let t=e(n),r=Ge(t),i=r?n.use(t).el:t;if(!r&&i.nodeType===11&&i!==n._F){let e=Ke(i);e.length&&n.adopt(e,qe)}return{el:i,dispose:n.dispose}}catch(e){throw n.dispose(),e}}function ut(e,t){if(!t)return d;let n=Ge(t)?t:null,r=n?n.el:t,i=n&&r.nodeType===11?null:Ke(r);return e.nodeType===8?e.before(r):e.append(r),f(function e(){p(e)&&(i&&qe(i),h(n))})}var dt={},ft=e=>e!=null&&e!==!1;function pt(e,t){if(!e)return null;let n=Ge(e),r=n?t.use(e).el:e;if(r.nodeType===11){if(n||r===t._F)return r;let e=Ke(r);return e.length?e:null}return r}function mt(e,t,n,r){let i=document.createDocumentFragment(),a=document.createComment(``);i.append(a);let o=k(),s=o.use(N()),c=dt,l=null,u=null;o.use(()=>{qe(l),l=null,a.remove()});try{o.use(e.subscribe(e=>{let r=n?n(e):e;if(r===c||Object.is(r,c)){u?.set(e);return}u=null,c=dt,qe(l),l=null,s.flush();let i=typeof t==`function`?t:r!=null&&Object.hasOwn(t,r)?t[r]:void 0;if(i){let t=lt();try{let o=n&&r!==!1?t.use(W(e)):null,d=pt(i(t,n?o:e),t);d&&(Array.isArray(d)?a.before(...d):a.before(d)),s.use(t),l=d,u=o,c=r}catch(e){throw t.dispose(),e}}else c=r}))}catch(e){throw o.dispose(),e}return{el:i,dispose:o.dispose}}function Y(e,t,n){return mt(e,{true:t,false:n},ft)}function X(e,t,n){return mt(e,n??t,n===void 0?void 0:e=>e==null?e:e[t])}function ht(e,t,n){let r=document.createDocumentFragment(),i=document.createComment(``);r.append(i);let a=k(),o=a.use(ee()),s=(e,t)=>{qe(t._N),o.flush(e)};a.use(()=>{for(let e of o.keys())qe(o.get(e)._N);i.remove()});let c=0;try{a.use(e.subscribe(e=>{let r=[],a=++c,l=o.size,u=0,d=!1;try{for(let i of e){let e=r.length,s=t(i),c=o.get(s);if(c)c._G=a,c._I.set(i),c._x.set(e),c._P<u?d=!0:u=c._P;else{let t=lt();try{let r=t.use(W(i)),l=t.use(W(e)),u=pt(n(t,r,l),t);c=o.use(s,{_I:r,_x:l,_N:u,_G:a,_P:0,dispose:t.dispose})}catch(e){throw t.dispose(),e}}r.push(c)}}catch(e){for(let e of o.keys())l--<=0&&s(e,o.get(e));throw e}if(o.size>r.length)for(let e of o.keys()){let t=o.get(e);t._G!==a&&s(e,t)}let f=r.length,p,m=-1;if(d){let e=[];p=new Int32Array(f);for(let t=0;t<f;t++){let n=r[t]._P;if(n){let i=0,a=e.length;for(;i<a;){let t=i+a>>1;r[e[t]]._P<n?i=t+1:a=t}e[i]=t,p[t]=i?e[i-1]:-1}}m=e[e.length-1]}let h=i.parentNode,g=h?.isConnected&&typeof h.moveBefore==`function`,_=i;for(let e=f-1;e>=0;e--){let t=r[e],n=t._N;if(t._P=e+1,e===m)m=p[e],n&&(_=Array.isArray(n)?n[0]:n);else if(n){let e=Array.isArray(n);for(let t=e?n.length-1:0;t>=0;t--){let r=e?n[t]:n;r.nextSibling!==_&&(g&&r.parentNode===h?h.moveBefore(r,_):_.before(r)),_=r}}}}))}catch(e){throw a.dispose(),e}return{el:r,dispose:a.dispose}}function Z(e,t){let n=document.createElement(e),r=1;if(typeof t==`object`&&t&&!(`nodeType`in t)){r=2;for(let e in t){let r=t[e];if(r!==void 0&&e!==`value`&&e!==`checked`){if(e===`attrs`)for(let e in r)Xe(n,e,r[e]);else if(e===`style`)for(let e in r)Ye(n.style,e,r[e]);else n[e]=r}}}for(let e=r;e<arguments.length;e++){let t=arguments[e];t!=null&&t!==!1&&Je(n,t,arguments.length===r+1)}return r===2&&(t.value!==void 0&&(n.value=t.value),t.checked!==void 0&&(n.checked=t.checked)),n}var gt;function _t(e,t,n){let r=n?.box??`content-box`,i=gt??=Object.create(null),a=i[r];if(!a){let e=new WeakMap;a={_o:new ResizeObserver(t=>{for(let n of t){let t=e.get(n.target);if(!t)continue;t._l=n;let r=t._B;if(r.length===1)r[0](n);else for(let e of[...r])e(n)}}),_m:e,_q:0},i[r]=a}let o=t,s=a._m.get(e);if(!s)s={_B:[t],_l:void 0},a._m.set(e,s),a._q++,a._o.observe(e,n);else{o=e=>{o&&t(e)},s._B.push(o);let e=s._l;e&&queueMicrotask(()=>o?.(e))}return()=>{if(!o)return;let t=s._B;t.splice(t.indexOf(o),1),o=void 0,t.length===0&&(a._m.delete(e),a._o.unobserve(e),--a._q===0&&(a._o.disconnect(),delete i[r]))}}function vt(e,t){let n=null,r=!1,i=q(e,`pointerdown`,i=>{let a=i;if(t.onStart?.(a)===!1||r)return;n?.();let{pointerId:o,buttons:s}=a,c=e;try{e.setPointerCapture(o)}catch{c=e.ownerDocument.defaultView??window}let l=c!==e,u=()=>{if(n=null,f(),p(),m(),h?.(),!l)try{e.releasePointerCapture(o)}catch{}},d=e=>{let n=e;n.pointerId===o&&(n.type===`pointermove`&&n.buttons===s?t.onMove(n):(u(),t.onEnd?.(n)))},f=q(c,`pointermove`,d,l),p=q(c,`pointerup`,d,l),m=q(c,`pointercancel`,d,l),h=l?null:q(e,`lostpointercapture`,d);n=u});return()=>{r=!0,i(),n?.()}}var yt=`a[href],area[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),iframe,summary,[tabindex],[contenteditable]:not([contenteditable="false"])`;function bt(e,t){let n=e;for(;n&&n!==t;){if(n.hidden||n.hasAttribute(`inert`))return!0;n=n.parentElement}return!1}function xt(e){let t=[],n=e.querySelectorAll(yt);for(let r=0;r<n.length;r++){let i=n[r];i.tabIndex<0||bt(i,e)||t.push(i)}return t}function St(e=document){let t=e.activeElement;for(;t&&t.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}function Ct(e,t){let n=k(),r=e.ownerDocument,i=St(r),a=t?.autoFocus??!0;if(a!==!1){let t=null;t=a===!0?xt(e)[0]??(e.tabIndex>=0?e:null):typeof a==`function`?a():a,t?.focus()}n.use(q(e,`keydown`,t=>{if(t.key!==`Tab`)return;let n=xt(e);if(n.length===0){t.preventDefault(),e.tabIndex>=0&&e.focus();return}let i=n[0],a=n[n.length-1],o=St(r);!o||!e.contains(o)?(t.preventDefault(),(t.shiftKey?a:i).focus()):t.shiftKey?(o===i||o===e)&&(t.preventDefault(),a.focus()):o===a&&(t.preventDefault(),i.focus())}));let o=t?.restoreFocus??!0;return o!==!1&&n.use(()=>{let e=o===!0?i:o;e&&e.isConnected&&e.focus()}),n.dispose}function wt(e,t,n){return e<t?t:Math.min(e,n)}function Tt(e,t,n,r){return r===`center`?e+(t-n)/2:r===`end`?e+t-n:e}function Et(e,t,n,r){let i=r?.side??`bottom`,a=r?.align??`start`,o=r?.offset??0,s=r?.padding??4,c=r?.flip??!0,l=r?.shift??!0,u=e.left+s,d=e.left+e.width-s,f=e.top+s,p=e.top+e.height-s,m=Math.max(0,d-u),h=Math.max(0,p-f),g=!1,_,v,y=m,b=h,x;if(i===`top`||i===`bottom`){let e=Math.max(0,n.top-o-f),r=Math.max(0,p-(n.top+n.height+o));c&&(i===`bottom`&&t.height>r&&e>r?(i=`top`,g=!0):i===`top`&&t.height>e&&r>e&&(i=`bottom`,g=!0)),b=i===`bottom`?r:e,_=wt(i===`bottom`?n.top+n.height+o:n.top-o-t.height,f,Math.max(f,p-t.height));let s=Tt(n.left,n.width,t.width,a);v=l?wt(s,u,Math.max(u,d-t.width)):s,x=wt(n.left+n.width/2-v,0,t.width)}else{let e=Math.max(0,n.left-o-u),r=Math.max(0,d-(n.left+n.width+o));c&&(i===`right`&&t.width>r&&e>r?(i=`left`,g=!0):i===`left`&&t.width>e&&r>e&&(i=`right`,g=!0)),y=i===`right`?r:e,v=wt(i===`right`?n.left+n.width+o:n.left-o-t.width,u,Math.max(u,d-t.width));let s=Tt(n.top,n.height,t.height,a);_=l?wt(s,f,Math.max(f,p-t.height)):s,x=wt(n.top+n.height/2-_,0,t.height)}return{top:_,left:v,side:i,align:a,flipped:g,maxWidth:y,maxHeight:b,arrowOffset:x}}function Dt(e,t){return e&&e.length>=t&&e.length<=t*4+64?e:new Float64Array(e&&e.length<t?Math.max(t,e.length*2):t)}var Ot=class{constructor(e=0){this.count=0,this._U=-1,this._Z=null,this._b=null,this._mB=0,this._pT=e,this.totalSize=e}get paddingTop(){return this._pT}set paddingTop(e){let t=e-this._pT;t!==0&&(this._pT=e,this.totalSize+=t)}splice(e,t,n=[]){let r=e<0?0:Math.min(e,this.count),i=t<0?0:Math.min(t,this.count-r),a=n.length,o=this.count-i+a;if(o===0){this.reset(0,0);return}if(this._Z===null){let e=this.count-i>0?this._U:n[0],t=!0;for(let r=0;r<a;r++)if(n[r]!==e){t=!1;break}if(t){this.reset(o,e);return}this._pm()}let s=this._Z,c=Dt(s,o);c===s?(r+i<this.count&&a!==i&&s.copyWithin(r+a,r+i,this.count),s.set(n,r)):(r>0&&c.set(s.subarray(0,r),0),c.set(n,r),r+i<this.count&&c.set(s.subarray(r+i,this.count),r+a),this._Z=c),this.count=o,this._rB()}reset(e,t){e<=0||typeof t==`number`?(this._Z=null,this._b=null,this._mB=0,e<=0?(this.count=0,this._U=-1,this.totalSize=this._pT):(this.count=e,this._U=t,this.totalSize=this._pT+e*t)):(this.count=e,this._U=-1,this._Z=Dt(this._Z,e),this._rB(t))}setSize(e,t){if(e<0||e>=this.count)return!1;if(this._Z===null){if(this._U===t)return!1;if(this.count===1)return this._U=t,this.totalSize=this._pT+t,!0;let n=this._pm();return n[e]=t,this._rB(),!0}let n=this._Z,r=n[e];if(r===t)return!1;let i=t-r;n[e]=t,this.totalSize+=i;let a=this._b,o=this.count;for(let t=e+1;t<=o;t+=t&-t)a[t]+=i;return!0}sizeAt(e){return e<0||e>=this.count?-1:this._Z===null?this._U:this._Z[e]}positionAt(e){if(e<0||e>=this.count)return-1;if(this._Z===null)return this._pT+e*this._U;let t=this._pT,n=this._b;for(let r=e;r>0;r-=r&-r)t+=n[r];return t}indexAt(e){if(e<0||this.count===0)return-1;if(e<this._pT)return 0;if(e>=this.totalSize)return this.count;let t=e-this._pT;if(this._Z===null)return Math.min(Math.floor(t/this._U),this.count-1);let n=this._b,r=this.count,i=0,a=0;for(let e=this._mB;e>0;e>>=1){let o=i+e;o<=r&&a+n[o]<=t&&(a+=n[o],i=o)}return i}indexAfter(e){let t=this.indexAt(e);return t<0?0:Math.min(t+1,this.count)}range(e,t){if(this.count===0||t<=e||t<=this._pT||e>=this.totalSize)return{start:0,end:0};let n=Math.min(this.indexAt(Math.max(e,0)),this.count),r=this.indexAfter(Math.max(0,t-1e-6));return{start:n,end:Math.max(r,n)}}_pm(){let e=this.count,t=this._Z=new Float64Array(e);return t.fill(this._U,0,e),this._U=-1,t}_rB(e){let t=this.count,n=this._Z,r=this._b=Dt(this._b,t+1);r.fill(0,0,t+1);let i=0;for(let a=1;a<=t;a++){let o=e?n[a-1]=e(a-1):n[a-1];i+=o,r[a]+=o;let s=a+(a&-a);s<=t&&(r[s]+=r[a])}this.totalSize=this._pT+i;let a=1;for(;a<<1<=t;)a<<=1;this._mB=a}};function kt(e=0){return new Ot(e)}function At(e,t,n,r,i,a){return(e-i)*(r-a)-(n-i)*(t-a)}function jt(e,t,n,r,i,a,o,s){let c=At(e,t,n,r,i,a),l=At(e,t,i,a,o,s),u=At(e,t,o,s,n,r);return!((c<0||l<0||u<0)&&(c>0||l>0||u>0))}var Mt=class{constructor(e,t,n,r=0){this._x=e,this._y=t,this._lf=n.left-r,this._tp=n.top-r,this._rg=n.left+n.width+r,this._bt=n.top+n.height+r}contains(e,t){let n=this._lf,r=this._tp,i=this._rg,a=this._bt;if(e>=n&&e<=i&&t>=r&&t<=a)return!0;let o=this._x,s=this._y;return jt(e,t,o,s,n,r,i,r)||jt(e,t,o,s,i,r,i,a)||jt(e,t,o,s,i,a,n,a)||jt(e,t,o,s,n,a,n,r)}};function Nt(e,t,n,r=0){return new Mt(e,t,n,r)}function Pt(e){return e?`true`:`false`}function Ft(e){return K(e,Pt)}function It(e,t){return t?`${e} ${t}`:e}var Lt=1e6;function Rt(e,t,n=Lt){let r=Math.max(e,0),i=Math.max(t,0),a=Math.max(0,r-i);if(r<=n||a===0)return{compressed:!1,logicalSize:r,viewportSize:i,physicalSize:r,maxLogicalScroll:a,maxPhysicalScroll:a,ratio:1};let o=Math.max(i,n),s=Math.max(0,o-i);return{compressed:!0,logicalSize:r,viewportSize:i,physicalSize:o,maxLogicalScroll:a,maxPhysicalScroll:s,ratio:s>0?a/s:0}}function zt(e,t){return e<=0||t.maxLogicalScroll===0?0:e>=t.maxPhysicalScroll?t.maxLogicalScroll:t.compressed?e*t.ratio:e}function Bt(e,t){return e<=0||t.maxPhysicalScroll===0?0:e>=t.maxLogicalScroll?t.maxPhysicalScroll:t.compressed?e/t.ratio:e}function Vt(e){let t=1-e;return 1-t*t*t}function Ht(e,t){let n=t-e;return t=>e+n*Vt(t)}function Ut(e,t,n){let r=Math.abs(t-e);if(n>0&&r>2.5*n){let r=e<t?1:-1,i=e+r*.75*n,a=t-r*.75*n,o=Ht(e,i),s=Ht(a,t);return e=>e<.33?o(e/.33):s((e-.33)/.67)}return Ht(e,t)}function Wt(e,t,n,r,i,a,o,s){e&&(t=Math.round(t),n=Math.round(n),r=Math.round(r),i=Math.round(i),a=Math.round(a),o=Math.round(o));let c=Math.max(t,0),l=Math.max(n,0),u=Math.max(r,c),d=Math.max(i,l),f=u-c,p=d-l;return{width:c,height:l,scrollWidth:u,scrollHeight:d,scrollLeft:a<0?0:Math.min(a,f),scrollTop:o<0?0:Math.min(o,p),inSmoothScrolling:s}}function Gt(e,t){return e.width===t.width&&e.height===t.height&&e.scrollWidth===t.scrollWidth&&e.scrollHeight===t.scrollHeight&&e.scrollLeft===t.scrollLeft&&e.scrollTop===t.scrollTop&&e.inSmoothScrolling===t.inSmoothScrolling}function Kt(e){let t=requestAnimationFrame(e);return()=>cancelAnimationFrame(t)}var qt={width:0,height:0,scrollWidth:0,scrollHeight:0,scrollLeft:0,scrollTop:0,inSmoothScrolling:!1},Jt=class{constructor(e){this._s=k(),this._a=null,this._tk=()=>{let e=this._a,t=this.state$.peek(),n=(this._nw()-e._sr)/e._du;if(n>=1){this._a=null,this.state$.set(Wt(this._fI,t.width,t.height,t.scrollWidth,t.scrollHeight,e._tL,e._tT,!1));return}let r=e._lV(n),i=e._tV(n);this.state$.set(Wt(this._fI,t.width,t.height,t.scrollWidth,t.scrollHeight,r,i,!0)),this._a===e&&this._sl.use(this._SF(this._tk))},this._fI=e?.forceIntegerValues??!0,this._du=e?.smoothScrollDuration??0,this._SF=e?.scheduleFrame??Kt,this._nw=e?.now??Date.now,this.state$=this._s.use(W(qt,{equal:Gt})),this.scrollTop$=this._s.use(K(this.state$,e=>e.scrollTop)),this.scrollLeft$=this._s.use(K(this.state$,e=>e.scrollLeft)),this._sl=this._s.use(N())}getDimensions(){let e=this.state$.peek();return{width:e.width,height:e.height,scrollWidth:e.scrollWidth,scrollHeight:e.scrollHeight}}getPosition(){let e=this.state$.peek();return{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}}getFuturePosition(){if(this._a)return{scrollLeft:this._a._tL,scrollTop:this._a._tT};let e=this.state$.peek();return{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}}hasPendingAnimation(){return this._a!==null}setSmoothScrollDuration(e){this._du=Math.max(e,0)}setDimensions(e){let t=this.state$.peek(),n=Wt(this._fI,e.width??t.width,e.height??t.height,e.scrollWidth??t.scrollWidth,e.scrollHeight??t.scrollHeight,t.scrollLeft,t.scrollTop,this._a!==null);if(this.state$.set(n),this._a){let e=Wt(this._fI,n.width,n.height,n.scrollWidth,n.scrollHeight,this._a._tL,this._a._tT,!0);this._a._tL=e.scrollLeft,this._a._tT=e.scrollTop,this._a._lV=Ut(this._a._fL,this._a._tL,n.width),this._a._tV=Ut(this._a._fT,this._a._tT,n.height)}}setPosition(e,t){if(!t?.smooth||this._du<=0){this._a&&this._st();let t=this.state$.peek();this.state$.set(Wt(this._fI,t.width,t.height,t.scrollWidth,t.scrollHeight,e.scrollLeft??t.scrollLeft,e.scrollTop??t.scrollTop,!1));return}let n=this.state$.peek(),r=this._a?this._a._tL:n.scrollLeft,i=this._a?this._a._tT:n.scrollTop,a=Wt(this._fI,n.width,n.height,n.scrollWidth,n.scrollHeight,e.scrollLeft??r,e.scrollTop??i,!1);if(a.scrollLeft===n.scrollLeft&&a.scrollTop===n.scrollTop){this._st();return}if(this._a&&this._a._tL===a.scrollLeft&&this._a._tT===a.scrollTop)return;let o=t.reuseAnimation?this._a:null,s=o?o._fL:n.scrollLeft,c=o?o._fT:n.scrollTop,l=o?o._sr:this._nw()-10,u=o?o._du:this._du+10;this._a={_fL:s,_fT:c,_tL:a.scrollLeft,_tT:a.scrollTop,_sr:l,_du:u,_lV:Ut(s,a.scrollLeft,n.width),_tV:Ut(c,a.scrollTop,n.height)},this._sl.use(this._SF(this._tk))}scrollBy(e,t){let n=this._a,r=n?null:this.state$.peek(),i=n?n._tL:r.scrollLeft,a=n?n._tT:r.scrollTop;this.setPosition({scrollLeft:e.scrollLeft===void 0?void 0:i+e.scrollLeft,scrollTop:e.scrollTop===void 0?void 0:a+e.scrollTop},t)}dispose(){this._a=null,this._s.dispose()}_st(){this._sl.flush(),this._a=null}};function Yt(e){return new Jt(e)}function Xt(e){let t=Math.max(e.visibleSize,0),n=Math.max(e.scrollSize,0),r=e.oppositeSize??0,i=e.minThumbSize??20,a=Math.max(0,Math.round(t-r)),o=Math.max(0,n-t);if(!(n>0&&o>0&&a>0))return{needed:!1,trackSize:a,thumbSize:a,thumbPosition:0,ratio:0,maxScroll:0};let s=Math.floor(t*a/n),c=Math.min(a,Math.max(i,s)),l=Math.max(0,a-c)/o,u=e.scrollPosition<0?0:Math.min(e.scrollPosition,o);return{needed:!0,trackSize:a,thumbSize:c,thumbPosition:Math.round(u*l),ratio:l,maxScroll:o}}function Zt(e,t,n){if(!n.needed||n.ratio===0)return 0;let r=e+t/n.ratio;return r<0?0:Math.min(r,n.maxScroll)}function Qt(e,t){if(!t.needed||t.ratio===0)return 0;let n=(e-t.thumbSize/2)/t.ratio;return n<0?0:Math.min(n,t.maxScroll)}function $t(e,t,n,r){if(!r.needed)return 0;let i=e+(n<r.thumbPosition?-t:t);return i<0?0:Math.min(i,r.maxScroll)}var en=W(0),tn=W(`auto`),nn=W(!1);function rn(e){return J(t=>{let n=e.orientation===`vertical`,r=e.size??10,i=e.pageJumpOnTrackClick??!0,a=e.oppositeSize$??en,o=e.visibility$??tn,s=e.active$??nn,c=t.use(W(!1)),l=t.use(W(!1)),u=K([e.visibleSize$,e.scrollSize$,a],(t,n,r)=>Xt({visibleSize:t,scrollSize:n,scrollPosition:0,oppositeSize:r,minThumbSize:e.minThumbSize})),d=K([u,e.scrollPosition$],(e,t)=>Math.round(Math.max(0,Math.min(t,e.maxScroll))*e.ratio)),f=K([u,o,s,c,l],(e,t,n,r,i)=>!e.needed||t===`hidden`?!1:t===`visible`||n||r||i),p=K(d,e=>n?`translate3d(0, ${e}px, 0)`:`translate3d(${e}px, 0, 0)`),m=K(u,e=>`${e.thumbSize}px`),h=K(u,e=>`${e.trackSize}px`),g=0,_=0,v=t.h(`div`,{className:`embra-scrollbar-thumb`,attrs:{"data-embra-scrollbar-thumb":``},style:{position:`absolute`,top:n?`0`:void 0,left:n?void 0:`0`,width:n?void 0:m,height:n?m:void 0,transform:p,willChange:`transform`},setup:(t,r)=>{r.use(vt(t,{onStart(t){if(t.button!==0)return!1;t.stopPropagation(),g=n?t.clientY:t.clientX,_=e.scrollPosition$.peek(),l.set(!0),e.onDragStateChange?.(!0)},onMove(t){let r=(n?t.clientY:t.clientX)-g,i=Zt(_,r,u.peek());e.onScrollTo(i,!1)},onEnd(){l.set(!1),e.onDragStateChange?.(!1)}}))}});return t.h(`div`,{className:It(`embra-scrollbar`,e.className),attrs:{role:`scrollbar`,"aria-orientation":e.orientation,"aria-controls":e.controlsId,"aria-valuemin":`0`,"aria-valuemax":K(u,e=>String(Math.round(e.maxScroll))),"aria-valuenow":K(e.scrollPosition$,e=>String(Math.round(e))),"aria-hidden":K(u,e=>e.needed?void 0:`true`),"data-embra-scrollbar":``,"data-orientation":e.orientation,"data-needed":K(u,e=>Pt(e.needed)),"data-visible":Ft(f),"data-dragging":Ft(l)},style:{position:`absolute`,top:n?`0`:void 0,right:n?`0`:void 0,bottom:`0`,left:n?void 0:`0`,width:n?`${r}px`:h,height:n?h:`${r}px`,userSelect:`none`,touchAction:`none`,pointerEvents:K(u,e=>e.needed?`auto`:`none`),opacity:K(f,e=>e?`1`:`0`)},on:{pointerenter:()=>c.set(!0),pointerleave:()=>c.set(!1),pointerdown:t=>{if(t.button!==0||t.target===v)return;let r=u.peek();if(!r.needed)return;t.preventDefault();let a=t.currentTarget.getBoundingClientRect(),o=n?t.clientY-a.top:t.clientX-a.left,s=!i||t.altKey||t.shiftKey?Qt(o,r):$t(e.scrollPosition$.peek(),e.visibleSize$.peek(),o,{...r,thumbPosition:d.peek()});e.onScrollTo(s,!0)}},setup:(t,n)=>{e.onWheel&&n.use(q(t,`wheel`,e.onWheel,{passive:!1}))}},v)})}var an=class{constructor(e){this._il=Object.create(null),this._ac=[],this._pn=[],this._iT=!1,this._dp=!1,this._cr=e.create,this._M=e.maxIdle??16}get activeCount(){return this._ac.length}get idleCount(){let e=0;for(let t in this._il)e+=this._il[t].length;return e}acquire(e,t){let n=this._il[e]?.pop();if(n)n.reused=!0,n.connected=n._pn,n._pn=!1;else{let r=this._cr(e,t);n={templateId:e,el:r.el,data:r.data,reused:!1,connected:!1,_dS:r.dispose,_ix:-1,_pn:!1}}return n._ix=this._ac.length,this._ac.push(n),n}release(e){let t=e,n=t._ix;if(n<0||this._ac[n]!==t)return;let r=this._ac.pop();n<this._ac.length&&(this._ac[n]=r,r._ix=n),t._ix=-1,this._iT?(t._pn=!0,this._pn.push(t),this._pI(t)):(t.el.remove(),(this._il[t.templateId]?.length??0)>=this._M?t._dS():this._pI(t))}transact(e){this._iT=!0;try{e()}finally{this._iT=!1;for(let e=0;e<this._pn.length;e++){let t=this._pn[e];t._pn&&(t._pn=!1,t.el.remove())}this._pn.length=0,this._tI()}}dispose(){if(!this._dp){this._dp=!0;for(let e=0;e<this._ac.length;e++){let t=this._ac[e];t._ix=-1,t.el.remove(),t._dS()}this._ac.length=0;for(let e in this._il){let t=this._il[e];for(let e=0;e<t.length;e++)t[e].el.remove(),t[e]._dS();delete this._il[e]}this._pn.length=0}}_pI(e){let t=this._il[e.templateId];t||(t=[],this._il[e.templateId]=t),t.push(e)}_tI(){for(let e in this._il){let t=this._il[e];if(t.length>this._M){let e=t.length-this._M;for(let n=0;n<e;n++)t[n].el.remove(),t[n]._dS();t.splice(0,e)}}}};function on(e){return new an(e)}function sn(e){return e===!0?`visible`:e===!1?`hidden`:e}var cn=class{constructor(e){this._s=k(),this._n=new Map,this._rt=[],this.visibleNodes$=this._s.use(W([])),this._cB=e?.collapseByDefault??!1,this._f=e?.filter??null,e?.items&&this.setItems(e.items)}setItems(e){let t=this._n,n=new Map;this._n=n;let r=(e,i,a)=>{let o=[];for(let s=0;s<e.length;s++){let c=e[s],l=!!(c.children&&c.children.length>0),u=c.collapsible??l,d=t.get(c.key),f=d?._cb?d._c:void 0,p=u?f??c.collapsed??this._cB:!1,m={_k:c.key,_da:c.data,_dh:a,_P:i,_C:[],_cb:u,_c:p,_fC:!1,_v:!0,_hV:l,_ix:-1};n.set(c.key,m),c.children&&c.children.length>0&&m._C.push(...r(c.children,m,a+1)),o.push(m)}return o};this._rt=r(e,null,0),this._aF(),this._fl()}setFilter(e){this._f=e,this._aF(),this._fl()}isCollapsed(e){let t=this._n.get(e);return t?this._iC(t):!1}setCollapsed(e,t,n=!1){let r=this._n.get(e);if(!r||!this._iL(r))return!1;let i=!1,a=e=>{if(this._sC(e,t)&&(i=!0),n)for(let t=0;t<e._C.length;t++)a(e._C[t])};return a(r),i&&this._fl(),i}toggle(e,t=!1){let n=this._n.get(e);return!n||!this._iL(n)?!1:this.setCollapsed(e,!this._iC(n),t)}expandAll(){this._sL(!1)}collapseAll(){this._sL(!0)}expandSiblings(e){let t=this._n.get(e);if(!t)return!1;let n=t._P?t._P._C:this._rt,r=!1;for(let e=0;e<n.length;e++){let t=n[e];t._v&&this._sC(t,!1)&&(r=!0)}return r&&this._fl(),r}reveal(e){let t=this._n.get(e);if(!t||!t._v)return!1;let n=!1,r=t._P;for(;r;)this._sC(r,!1)&&(n=!0),r=r._P;return n&&this._fl(),!0}getParentKey(e){return this._n.get(e)?._P?._k??null}isAncestor(e,t){let n=this._n.get(t)?._P??null;for(;n;){if(n._k===e)return!0;n=n._P}return!1}getAncestors(e){let t=[],n=this.visibleNodes$.peek(),r=this._n.get(e)?._P??null;for(;r;)r._ix>=0&&t.push(n[r._ix]),r=r._P;return t.reverse(),t}getIndex(e){return this._n.get(e)?._ix??-1}getNode(e){let t=this.getIndex(e);return t<0?void 0:this.visibleNodes$.peek()[t]}dispose(){this._s.dispose()}_iL(e){return e._cb&&(!this._f||e._hV)}_iC(e){return this._iL(e)?this._f?e._fC:e._c:!1}_sC(e,t){return!this._iL(e)||this._iC(e)===t?!1:(this._f?e._fC=t:e._c=t,!0)}_sL(e){let t=!1;for(let n of this._n.values())this._sC(n,e)&&(t=!0);t&&this._fl()}_aF(){let e=this._f,t=e=>{e._v=!1,e._hV=!1,e._fC=!1;for(let n=0;n<e._C.length;n++)t(e._C[n])},n=r=>{let i=!1;for(let a=0;a<r.length;a++){let o=r[a];if(o._fC=!1,!e)o._v=!0,o._hV=n(o._C),i=!0;else{let r=sn(e(o._da,o._k));if(r===`hidden`)t(o);else if(r===`visible`)o._v=!0,o._hV=n(o._C),i=!0;else{let e=n(o._C);o._v=e,o._hV=e,e&&(i=!0)}}}return i};n(this._rt)}_fl(){let e=this.visibleNodes$.peek();for(let t=0;t<e.length;t++){let n=this._n.get(e[t].key);n&&(n._ix=-1)}let t=[],n=e=>{let r=0;for(let t=0;t<e.length;t++)e[t]._v&&r++;let i=0;for(let a=0;a<e.length;a++){let o=e[a];if(!o._v)continue;let s=this._iL(o),c=this._iC(o);o._ix=t.length,t.push({key:o._k,data:o._da,depth:o._dh,parentKey:o._P?o._P._k:null,collapsible:s,collapsed:c,visibleChildIndex:i++,visibleSiblingCount:r,hasChildren:o._hV}),!c&&o._hV&&n(o._C)}};n(this._rt),this.visibleNodes$.set(t)}};function ln(e){return new cn(e)}function un(e){return U(e)?e.value:e}function dn(e){return e?`true`:`false`}function fn(e){return K(e,dn)}function pn(e,t){return t?`${e} ${t}`:e}function mn(e,t){return e.width===t.width&&e.height===t.height}function hn(e,t){return e===t?!0:!e||!t?!1:e.top===t.top&&e.left===t.left&&e.width===t.width&&e.height===t.height}function gn(e){let t=e.getBoundingClientRect();return{width:t.width,height:t.height}}function _n(e){let t=e.getBoundingClientRect();return{top:t.top,left:t.left,width:t.width,height:t.height}}function vn(e){let t=e.defaultView??window;return{top:0,left:0,width:t.innerWidth,height:t.innerHeight}}function yn(e,t){let n=e.use(W(!1)),r=e.use(N()),i=0,a=()=>{let e=i-Date.now();e>0?r.use(P(a,e)):n.set(!1)};return{active$:n,_pl:()=>{i=Date.now()+t,n.peek()||(n.set(!0),r.use(P(a,t)))}}}var bn={auto:void 0,visible:W(`visible`),hidden:W(`hidden`)};function xn(e){let t=e?.getRootNode();return t&&t.nodeType===11&&`host`in t?t:null}function Sn(e,t){let n=xn(e);for(;n;)n.mode===`closed`&&(t||=[],t.includes(n.host)||t.push(n.host)),n=xn(n.host);return t}function Cn(e){let t=e.ownerDocument,n=e.parentElement;for(;n&&n!==t.documentElement&&n!==t.body;){if(n.hasAttribute(`data-theme`)||n.hasAttribute(`data-density`))return n;n=n.parentElement}return null}function wn(e){return e?Cn(e)??xn(e)??e.ownerDocument.body:document.body}function Tn(e){return typeof e==`function`?e():e.isConnected?_n(e):null}function En(e,t){return e===t?!0:!e||!t?!1:Math.round(e.top)===Math.round(t.top)&&Math.round(e.left)===Math.round(t.left)&&Math.round(e.maxWidth)===Math.round(t.maxWidth)&&Math.round(e.maxHeight)===Math.round(t.maxHeight)&&Math.round(e.arrowOffset)===Math.round(t.arrowOffset)&&e.side===t.side&&e.align===t.align&&e.flipped===t.flipped}function Dn(e){if(typeof e.showPopover==`function`){e.setAttribute(`popover`,`manual`);try{e.showPopover()}catch{}}}function On(e){if(typeof e.hidePopover==`function`)try{e.hidePopover()}catch{}}function kn(e){let t=e.style,n=!1,r=NaN,i=NaN,a=NaN,o=NaN,s=NaN,c=``,l=``,u=``;return d=>{if(!d){n=!0,t.visibility=`hidden`;return}n&&(n=!1,t.visibility=``);let f=Math.round(d.top);f!==r&&(t.top=`${r=f}px`);let p=Math.round(d.left);p!==i&&(t.left=`${i=p}px`);let m=Math.round(d.maxWidth);m!==a&&t.setProperty(`--embra-overlay-max-width`,`${a=m}px`);let h=Math.round(d.maxHeight);h!==o&&t.setProperty(`--embra-overlay-max-height`,`${o=h}px`);let g=Math.round(d.arrowOffset);g!==s&&t.setProperty(`--embra-arrow-offset`,`${s=g}px`),d.side!==c&&e.setAttribute(`data-side`,c=d.side),d.align!==l&&e.setAttribute(`data-align`,l=d.align);let _=dn(d.flipped);_!==u&&e.setAttribute(`data-flipped`,u=_)}}var An=class{constructor(e){this._s=k(),this._cl=()=>{let e=this.$sn.peek();e&&(this.$sn.set(null),e._s.dispose())},this._o=e,this.$sn=this._s.use(W(null)),this.placement$=this._s.use(G(()=>{let e=this.$sn.value;if(!e)return null;let t=e.$a.value;return t?Et(e.$v.value,e.$z.value,t,{side:un(this._o.side)??`bottom`,align:un(this._o.align)??`start`,offset:un(this._o.offset)??6,padding:un(this._o.padding)??8,flip:un(this._o.flip)??!0,shift:un(this._o.shift)??!0}):null},{equal:En})),this._s.use(this._cl);try{this._s.use(e.open$.subscribe(e=>{e?this._op():this._cl()},{sync:!0}))}catch(e){throw this.dispose(),e}}get el(){return this.$sn.peek()?._e??null}reposition(){let e=this.$sn.peek();e&&e._e.isConnected&&z(()=>{e.$v.set(vn(e._e.ownerDocument)),e.$z.set(gn(e._e)),e.$aW&&e.$aW.set(Tn(this._o.anchor))})}dispose(){this._s.dispose()}_op(){if(this.$sn.peek())return;let e=this._o,t=lt();try{let n=Z(`div`,{id:e.id,className:pn(`embra-overlay`,e.className),attrs:{role:e.role,"aria-label":e.ariaLabel,"data-embra-overlay":``,"data-state":`open`},style:{position:`fixed`,inset:`auto`,margin:`0`,pointerEvents:e.pointerEvents??`auto`}}),r=U(e.anchor),i=!r&&typeof e.anchor!=`function`?e.anchor:null,a=e.host??wn(i);t.use(ut(a,n)),t.use(ut(n,e.render(t,n))),Dn(n),t.use(()=>On(n));let o=n.ownerDocument,s=o.defaultView??window,c=t.use(W(vn(o),{equal:mn})),l=t.use(W(gn(n),{equal:mn})),u=r?void 0:t.use(W(Tn(e.anchor),{equal:hn})),d={_s:t,_e:n,$v:c,$z:l,$a:r?e.anchor:u,$aW:u};this.$sn.set(d),t.use(this.placement$.subscribe(kn(n),{sync:!0})),t.use(_t(n,()=>{l.set(gn(n))}));let f=0,p=()=>{f||=s.requestAnimationFrame(()=>{f=0,this.reposition()})};if(t.use(()=>{f&&=(s.cancelAnimationFrame(f),0)}),t.use(q(s,`resize`,p,{passive:!0})),u){i&&t.use(_t(i,()=>{u.set(Tn(i))})),t.use(q(s,`scroll`,p,{capture:!0,passive:!0}));let e=i;for(;e;){let n=e.assignedSlot;if(n){e=n;continue}let r=e.parentNode;r&&r.nodeType===11&&`host`in r?(t.use(q(r,`scroll`,p,{capture:!0,passive:!0})),e=r.host):e=r}}if((e.closeOnEscape??!0)&&t.use(q(s,`keydown`,t=>{t.key===`Escape`&&e.onClose?.(`escape`)})),e.closeOnOutsideClick??!0){let r=Sn(i,Sn(n,null)),a=e=>e.includes(n)||i!==null&&e.includes(i);if(!r)t.use(q(o,`pointerdown`,t=>{a(t.composedPath())||e.onClose?.(`outside-click`)},!0));else{let s=null,c=e=>{s=e},l=e=>{for(let t=0;t<r.length;t++)if(e.includes(r[t]))return!0;return!1};t.use(q(n,`pointerdown`,c,!0)),i&&t.use(q(i,`pointerdown`,c,!0)),t.use(q(o,`pointerdown`,t=>{let n=t.composedPath();a(n)||l(n)||e.onClose?.(`outside-click`)},!0)),t.use(q(o,`pointerdown`,t=>{let n=s===t;s=null,!n&&l(t.composedPath())&&e.onClose?.(`outside-click`)}))}}e.trapFocus&&t.use(Ct(n,{restoreFocus:e.restoreFocus}))}catch(e){throw this.$sn.set(null),t.dispose(),e}}};function jn(e){return new An(e)}var Mn=class{constructor(e){this._s=k(),this._ac=null,this._wm=!1,this._t=this._s.use(N()),this.openDelay=e?.openDelay??400,this.closeDelay=e?.closeDelay??120,this._dl=e?.warmupTimeout??300,this._s.use(()=>{this._wm=!1,this.hideAll()})}hideAll(){let e=this._ac;this._ac=null,e?.close()}dispose(){this._s.dispose()}_av(e){this._s.disposed||(this._ac&&this._ac!==e&&this._ac.close(),this._ac=e,this._t.flush(),this._wm=!0)}_de(e){this._ac===e&&(this._ac=null),this._s.disposed||(this._dl>0?(this._wm=!0,this._t.use(P(()=>{this._wm=!1},this._dl))):this._wm=!1)}};function Nn(e){return new Mn(e)}var Pn=0;function Fn(e,t){let n=e.getAttribute(`aria-describedby`);n?n.split(/\s+/).includes(t)||e.setAttribute(`aria-describedby`,`${n} ${t}`):e.setAttribute(`aria-describedby`,t)}function In(e,t){let n=e.getAttribute(`aria-describedby`);if(!n)return;let r=n.split(/\s+/).filter(e=>e&&e!==t).join(` `);r?e.setAttribute(`aria-describedby`,r):e.removeAttribute(`aria-describedby`)}function Ln(){return Z(`span`,{className:`embra-tooltip-arrow`,attrs:{"aria-hidden":`true`,"data-embra-tooltip-arrow":``}})}var Rn=class{constructor(e,t){this._s=k(),this.open=()=>{if(this._sl.flush(),!this.open$.peek()){this._g?._av(this);try{this.open$.set(!0)}catch(e){throw this.open$.set(!1),this._g?._de(this),e}}},this.close=()=>{this._sl.flush(),this.open$.peek()&&(this.open$.set(!1),this._g?._de(this))},this._SO=()=>{if(this._sl.flush(),this.open$.peek())return;let e=this._g?._wm?0:this._oD;e<=0?this.open():this._sl.use(P(this.open,e))},this._oL=e=>{if(!this.open$.peek()){this._sl.flush();return}if(!this._o.interactive){this._SC();return}let t=Nt(e.clientX,e.clientY,_n(this.overlay.el),6),n=k([q(this._e.ownerDocument.defaultView??window,`pointermove`,e=>{t.contains(e.clientX,e.clientY)||this._SC()}),P(this.close,Math.max(this._cD,250))]);this._sl.use(n)},this._rn=(e,t)=>{let n=this._e,r=this._o,i=r.interactive??!1,a=n.ownerDocument.defaultView??window;Fn(n,this._id),e.use(()=>In(n,this._id)),e.use(q(a,`blur`,this.close)),i||e.use(q(n,`pointerdown`,this.close));let o=!1;if((r.openOnFocus??!0)&&e.use(q(n,`focusout`,e=>{let n=e.relatedTarget;i&&(n?t.contains(n):o)||this.close()})),i){let r=()=>this._sl.flush(),i=()=>{o=!0,r()};e.use(q(t,`pointerenter`,i)),e.use(q(t,`pointerdown`,i)),e.use(q(t,`pointerleave`,()=>{o=!1,this._SC()})),e.use(q(t,`focusin`,r)),e.use(q(t,`focusout`,e=>{let r=e.relatedTarget;(r?t.contains(r)||n.contains(r):o)||this.close()}))}U(r.showArrow)?e.use(ut(t,Y(r.showArrow,Ln))):(r.showArrow??!0)&&t.append(Ln());let s=e.h(`div`,{className:`embra-tooltip-body`,attrs:{"data-embra-tooltip-body":``}},typeof r.content==`function`?void 0:e.h(`span`,{className:`embra-tooltip-text`},r.content));return typeof r.content==`function`&&e.use(ut(s,r.content(e))),s};let n=typeof t==`object`&&t&&`content`in t?t:{content:t};this._e=e,this._id=`embra-tooltip-${++Pn}`,this._o=n,this._g=n.group,this._oD=n.openDelay??n.group?.openDelay??400,this._cD=n.closeDelay??n.group?.closeDelay??120,this.open$=this._s.use(W(!1)),this._sl=this._s.use(N());let r=n.interactive??!1,i=n.offset??(U(n.showArrow)?this._s.use(K(n.showArrow,e=>e?8:6)):n.showArrow??!0?8:6);this.overlay=this._s.use(jn({id:this._id,anchor:e,open$:this.open$,side:n.side??`top`,align:n.align??`center`,offset:i,padding:n.padding??8,role:`tooltip`,className:pn(`embra-tooltip`,n.className),pointerEvents:r?`auto`:`none`,closeOnEscape:!0,closeOnOutsideClick:r,host:n.host,onClose:this.close,render:this._rn})),this._s.use(q(e,`pointerenter`,this._SO)),this._s.use(q(e,`pointerleave`,this._oL)),(n.openOnFocus??!0)&&this._s.use(q(e,`focusin`,this.open)),this._s.use(this.close)}dispose(){this._s.dispose()}_SC(){this._sl.flush(),this._cD<=0?this.close():this._sl.use(P(this.close,this._cD))}};function zn(e,t){return new Rn(e,t)}var Bn=`default`,Vn=new Set,Hn=5e4,Un=0;function Wn(e,t){return t}function Gn(){return Bn}var Kn=class{constructor(e){this._s=lt(),this._rd=new Map,this._K=[],this._I=[],this._aI=-1,this._gn=0,this._lT=0,this._lP=-1,this._lC=!1,this._lS=-1,this._lE=-1,this._O=0,this._fN=!1,this._B=!1,this.scrollTo=(e,t)=>{this._sc.setPosition({scrollTop:e},{smooth:t}),this._r._pl()},this._sI=e=>{this._I=e;let t=this._o.itemHeight;this._rM.reset(e.length,typeof t==`number`?t:n=>t(e[n],n)),this.focusedIndex$.peek()>=e.length&&this.focusedIndex$.set(e.length-1),this._aI>=e.length&&(this._aI=e.length-1),this._B=!0;try{this._u()}finally{this._B=!1}this._sS(this.scrollTop$.peek()),this._sy(!0)},this._oW=e=>{let t=this.$c.peek();if(!this._iV&&!t.compressed||t.maxLogicalScroll===0)return;e.preventDefault();let n=e.deltaMode===1?e.deltaY*28:e.deltaMode===2?e.deltaY*t.viewportSize:e.deltaY;this._sc.scrollBy({scrollTop:n},{smooth:!0}),this._r._pl()};let t=this._s;this._o=e,this._id=`embra-vl-${++Un}`,this._sM=e.selectionMode??`single`,this._iV=e.scrollMode===`virtual`,this._vL=this._iV;let n=e.paddingTop??0,r=e.paddingBottom??0,i=e.maxPhysicalHeight??1e6,a=e.scrollbarVisibility??`auto`,o=e.scrollbarSize??10,s=e.role??`listbox`,c=e.rowRole??(s===`listbox`?`option`:`listitem`);this._gK=e.getKey??Wn,this._gT=e.getTemplateId??Gn,this._rM=kt(n),this.$h=t.use(W(e.initialHeight??0)),this.logicalHeight$=t.use(W(n+r)),this.focusedIndex$=t.use(W(-1)),this.selectedKeys$=t.use(W(Vn));let l=t.use(W(!1));this._r=yn(t,e.autoHideDelay??800),this._sc=t.use(Yt({forceIntegerValues:!1,smoothScrollDuration:e.smoothScrollDuration??0})),this.$c=t.use(K([this.logicalHeight$,this.$h],(e,t)=>Rt(e,t,i))),this.compressed$=t.use(K(this.$c,e=>e.compressed)),this.scrollTop$=this._sc.scrollTop$,this._po=t.use(on({maxIdle:e.maxIdleTemplates??16,create:(e,t)=>{let n=lt(),r=this._I[t],i=n.use(W(r)),a=n.use(W(t)),o=K([a,this.focusedIndex$],(e,t)=>e>=0&&e===t),s=K([i,a,this.selectedKeys$],(e,t,n)=>t>=0&&n.has(this._gK(e,t))),l=this._rr(e),u;try{let e=l(n,{item$:i,index$:a,focused$:o,selected$:s});u=Ge(e)?n.h(e):e}catch(e){throw n.dispose(),e}return{el:n.h(`div`,{className:`embra-list-row`,attrs:{role:c,"data-embra-list-row":``,"data-focused":fn(o),"data-selected":fn(s),"aria-selected":this._sM===`none`?void 0:fn(s)},style:{position:`absolute`,top:`0`,left:`0`,right:`0`,willChange:`transform`,pointerEvents:`auto`}},u),data:{$i:i,$x:a,_at:null,_i:r,_ix:-1,_tt:-1,_y:NaN,_h:NaN,_gn:0},dispose:n.dispose}}})),this._sp=this._iV?null:t.h(`div`,{className:`embra-list-spacer`,attrs:{"aria-hidden":`true`,"data-embra-list-spacer":``},style:{position:`absolute`,top:`0`,left:`0`,width:`1px`,pointerEvents:`none`}}),this._cv=t.h(`div`,{style:{position:`absolute`,top:`0`,left:`0`,right:`0`}}),this._rw=t.h(`div`,{className:`embra-list-rows`,attrs:{"data-embra-list-rows":``},style:{position:this._iV?`sticky`:`absolute`,top:`0`,left:`0`,width:`100%`,height:`100%`,overflow:`hidden`,contain:`strict`},on:{click:e=>{let t=this._fR(e.target);t<0||z(()=>{this.focusedIndex$.set(t),this._sT(t,e)})},dblclick:e=>{let t=this._fR(e.target);t<0||this._o.onActivate?.(this._I[t],t,e)}}},this._cv),this.viewport=t.h(`div`,{id:`${this._id}-viewport`,className:`embra-list-viewport`,attrs:{"data-embra-list-viewport":``},style:{position:`relative`,width:`100%`,height:`100%`,overflowY:this._iV?`hidden`:`auto`,overflowX:`hidden`,scrollbarWidth:`none`},setup:(e,t)=>{t.use(_t(e,e=>{let t=Math.round(e.contentRect.height);if(t!==this.$h.peek()){this._B=!0;try{this.$h.set(t),this._u()}finally{this._B=!1}this._lT=-1,this._sS(this.scrollTop$.peek()),this._sy(!1)}})),this._iV||t.use(q(e,`scroll`,()=>{let t=e.scrollTop;if(Math.abs(t-this._lT)<1)return;this._lT=t;let n=zt(t,this.$c.peek());this._fN=!0;try{this._sc.setPosition({scrollTop:n})}finally{this._fN=!1}this._r._pl()},{passive:!0})),t.use(q(e,`wheel`,this._oW,{passive:!1}))}},this._sp,this._rw);let u=t.h(rn({orientation:`vertical`,visibleSize$:this.$h,scrollSize$:this.logicalHeight$,scrollPosition$:this.scrollTop$,visibility$:bn[a],active$:K([l,this._r.active$],(e,t)=>e||t),size:o,controlsId:`${this._id}-viewport`,onScrollTo:this.scrollTo,onWheel:this._oW})),d=K(this.scrollTop$,e=>e>0),f=K([this.scrollTop$,this.$h,this.logicalHeight$],(e,t,n)=>n>t&&e+t<n-1);t.use(this.scrollTop$.subscribe(e=>{this._fN||this._sS(e),this._B||this._sy(!1)},{sync:!0,immediate:!1}));try{t.use(e.items$.subscribe(this._sI,{sync:!0}))}catch(e){throw this.dispose(),e}this.el=t.h(`div`,{id:this._id,className:pn(`embra-list`,e.className),tabIndex:0,attrs:{role:s,"aria-label":e.ariaLabel,"aria-multiselectable":this._sM===`multiple`?`true`:void 0,"aria-activedescendant":K(this.focusedIndex$,e=>e>=0?`${this._id}-row-${e}`:void 0),"data-embra-list":``,"data-compressed":fn(this.compressed$),"data-overflow-top":fn(d),"data-overflow-bottom":fn(f)},style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`,outline:`none`},on:{pointerenter:()=>l.set(!0),pointerleave:()=>l.set(!1),keydown:e=>{let t=this.focusedIndex$.peek();if(this._o.onKeyDown?.(e,t)||this._I.length===0)return;let n=this.$h.peek();if(e.key===`ArrowDown`)e.preventDefault(),this._mF(t<0?0:t+1,e);else if(e.key===`ArrowUp`)e.preventDefault(),this._mF(t<=0?0:t-1,e);else if(e.key===`Home`)e.preventDefault(),this._mF(0,e);else if(e.key===`End`)e.preventDefault(),this._mF(this._I.length-1,e);else if(e.key===`PageDown`){e.preventDefault();let r=t>=0?this._rM.positionAt(t):this.scrollTop$.peek(),i=Math.min(this._I.length-1,this._rM.indexAt(r+Math.max(1,n)));this._mF(i,e)}else if(e.key===`PageUp`){e.preventDefault();let r=t>=0?this._rM.positionAt(t):this.scrollTop$.peek(),i=Math.max(0,this._rM.indexAt(Math.max(0,r-Math.max(1,n))));this._mF(i,e)}else e.key===`Enter`&&t>=0&&t<this._I.length&&(e.preventDefault(),this._o.onActivate?.(this._I[t],t,e))}}},this.viewport,u)}reveal(e,t=`auto`){if(e<0||e>=this._I.length)return;let n=this.$h.peek();if(n<=0)return;let r=this._rM.positionAt(e),i=this._rM.sizeAt(e),a=r+i,o=this.scrollTop$.peek(),s=o+n,c=null;t===`top`?c=r:t===`bottom`?c=a-n:t===`center`?c=r-(n-i)/2:r<o?c=r:a>s&&(c=a-n),c!==null&&this.scrollTo(c,!1)}updateItemHeight(e,t){if(e<0||e>=this._I.length)return;let n=this._rM.sizeAt(e);if(n===t)return;let r=this.scrollTop$.peek(),i=this._rM.positionAt(e);this._B=!0;try{this._rM.setSize(e,t),this._u(),i+n<=r&&this._sc.setPosition({scrollTop:r+(t-n)})}finally{this._B=!1}this._sS(this.scrollTop$.peek()),this._sy(!0)}setFocusedIndex(e){let t=this._I.length===0||e<0?-1:Math.min(e,this._I.length-1);this.focusedIndex$.set(t)}setSelection(e){this.selectedKeys$.set(new Set(e))}indexAt(e){return this._rM.indexAt(e)}refresh(){this._sy(!0)}dispose(){this._rd.clear(),this._K.length=0,this._s.dispose()}_sy(e){let t=this.$h.peek(),n=this.scrollTop$.peek(),r=this._o.overscan??4,i=this._I.length,a=0,o=0;if(i>0&&t>0){let e=this._rM.range(n,n+t);a=Math.max(0,e.start-r),o=Math.min(i,e.end+r)}let s=this._iV||this.compressed$.peek(),c=e||s!==this._vL;if(s?((c||Math.abs(n-this._O)>Hn)&&(this._O=a<o?this._rM.positionAt(a):0,c=!0),this._cv.style.transform=`translate3d(0, ${this._O-n}px, 0)`):c&&(this._O=0,this._cv.style.transform=``),this._vL=s,!c&&a===this._lS&&o===this._lE)return;this._lS=a,this._lE=o;let l=this._K,u=this._gn+=2,d=u+1;for(let e=a;e<o;e++){let t=this._I[e],n=this._gK(t,e);l[e-a]=n;let r=this._rd.get(n);r&&r.data._gn!==u&&this._gT(t,e)===r.templateId&&(r.data._gn=u)}z(()=>{this._po.transact(()=>{for(let[e,t]of this._rd)t.data._gn!==u&&(this._rd.delete(e),t.data._ix=-1,t.data.$x.set(-1),this._po.release(t));let t=a<o?this._rM.positionAt(a):0,n=this._O;for(let r=a;r<o;r++){let o=this._I[r],s=this._rM.sizeAt(r),c=l[r-a],u=this._rd.get(c);u||(u=this._po.acquire(this._gT(o,r),r),this._rd.set(c,u),u.connected||this._cv.appendChild(u.el)),u.data._gn=d,this._aR(u,r,o,i,t-n,s,e),t+=s}})})}_rr(e){let t=this._o.templates?.[e]??this._o.renderRow;if(!t)throw Error(`VirtualList: no renderer found for template "${e}"`);return t}_sS(e){if(this._iV)return;let t=Math.round(Bt(e,this.$c.peek()));Math.abs(this._lT-t)>=1&&(this._lT=t,this.viewport.scrollTop=t)}_aR(e,t,n,r,i,a,o){let s=e.el,c=e.data;c._y!==i&&(c._y=i,s.style.transform=`translate3d(0, ${i}px, 0)`),c._h!==a&&(c._h=a,s.style.height=`${a}px`);let l=c._ix!==t;l&&(c._ix=t,s.id=`${this._id}-row-${t}`,s.setAttribute(`data-index`,String(t)),s.setAttribute(`aria-posinset`,String(t+1)),c.$x.set(t));let u=c._tt!==r;u&&(c._tt=r,s.setAttribute(`aria-setsize`,String(r)));let d=c._i!==n;if(d&&(c._i=n,c.$i.set(n)),this._o.getRowAttrs&&(o||l||d||u)){let e=this._o.getRowAttrs(n,t,r),i=c._at;if(i){for(let t=i.length-1;t>=0;t--){let n=i[t];e[n]===void 0&&s.removeAttribute(n)}i.length=0}let a=i;for(let t in e){let n=e[t];n!==void 0&&(s.setAttribute(t,n),a||=c._at=[],a.push(t))}}}_u(){let e=this._rM.totalSize+(this._o.paddingBottom??0),t=this.$h.peek();if(this.logicalHeight$.set(e),this._sc.setDimensions({height:t,scrollHeight:e}),this._sp){let e=this.$c.peek(),t=e.physicalSize,n=e.compressed;if(t!==this._lP||n!==this._lC){this._lP=t,this._lC=n;let e=`${t}px`;this._sp.style.height=e,this._rw.style.position=n?`sticky`:`absolute`,this._rw.style.height=n?`100%`:e}}}_sT(e,t){if(this._sM===`none`||e<0||e>=this._I.length)return;let n=this._gK(this._I[e],e);if(this._sM===`single`){this._aI=e,this.selectedKeys$.set(new Set([n]));return}let r=new Set(this.selectedKeys$.peek());if(t.shiftKey&&this._aI>=0){let t=Math.min(this._aI,e),n=Math.max(this._aI,e);r.clear();for(let e=t;e<=n;e++)r.add(this._gK(this._I[e],e))}else t.ctrlKey||t.metaKey?(this._aI=e,r.has(n)?r.delete(n):r.add(n)):(this._aI=e,r.clear(),r.add(n));this.selectedKeys$.set(r)}_fR(e){let t=e;for(;t&&t!==this._rw;){let e=t.getAttribute(`data-index`);if(e!==null)return Number(e);t=t.parentElement}return-1}_mF(e,t){let n=Math.max(0,Math.min(e,this._I.length-1));z(()=>{this.focusedIndex$.set(n),this._sM!==`none`&&this._sT(n,t)}),this.reveal(n,`auto`)}};function qn(e){return new Kn(e)}var Jn=[];function Yn(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}var Xn=class{constructor(e){this._s=lt();let t=this._s;this._sM=e.selectionMode??`single`,this._oT=e.onToggle,this.model=t.use(ln({collapseByDefault:e.collapseByDefault})),t.use(e.items$.subscribe(e=>this.model.setItems(e),{sync:!0})),e.filter$&&t.use(e.filter$.subscribe(e=>this.model.setFilter(e),{sync:!0})),this._rC=this.model.visibleNodes$.peek(),this.focusedKey$=t.use(W(null)),this.activeScopeKey$=t.use(K([this.focusedKey$,this.model.visibleNodes$],e=>{let t=e===null?void 0:this.model.getNode(e);return t?t.collapsible&&!t.collapsed&&t.hasChildren?t.key:t.parentKey:null}));let n=e=>(t,n)=>{let r=K([n.item$,n.index$,this.activeScopeKey$],(e,t,n)=>t<0||n===null||!this.model.isAncestor(n,e.key)?-1:this.model.getNode(n).depth);return e(t,{node$:n.item$,index$:n.index$,focused$:n.focused$,selected$:n.selected$,activeDepth$:r,toggle:e=>this._tN(n.item$.peek(),e)})},r;if(e.templates){let t=Object.create(null);for(let r in e.templates)t[r]=n(e.templates[r]);r={templates:t,getTemplateId:e.getTemplateId,renderRow:e.renderRow?n(e.renderRow):void 0}}else r={renderRow:n(e.renderRow)};try{this.list=t.use(qn({items$:this.model.visibleNodes$,itemHeight:e.itemHeight,getKey:e=>e.key,selectionMode:e.selectionMode,overscan:e.overscan,paddingTop:e.paddingTop,paddingBottom:e.paddingBottom,scrollMode:e.scrollMode,smoothScrollDuration:e.smoothScrollDuration,maxPhysicalHeight:e.maxPhysicalHeight,maxIdleTemplates:e.maxIdleTemplates,initialHeight:e.initialHeight,scrollbarVisibility:e.scrollbarVisibility,scrollbarSize:e.scrollbarSize,autoHideDelay:e.autoHideDelay,role:`tree`,rowRole:`treeitem`,ariaLabel:e.ariaLabel,className:pn(`embra-tree`,e.className),getRowAttrs:(t,n,r)=>{let i={"aria-level":String(t.depth+1),"aria-expanded":t.collapsible?dn(!t.collapsed):void 0,"aria-setsize":String(t.visibleSiblingCount),"aria-posinset":String(t.visibleChildIndex+1),"data-depth":String(t.depth),"data-collapsible":dn(t.collapsible),"data-collapsed":t.collapsible?dn(t.collapsed):void 0};return e.getRowAttrs?Object.assign(i,e.getRowAttrs(t,n,r)):i},onActivate:(t,n,r)=>{e.onActivate?.(t,r)},onKeyDown:(t,n)=>{let r=this.model.visibleNodes$.peek(),i=n>=0&&n<r.length?r[n]:null;if(e.onKeyDown?.(t,i))return!0;if(!i)return!1;if(t.key===`ArrowRight`)return t.preventDefault(),i.collapsible&&i.collapsed?this._tN(i,t.altKey):n+1<r.length&&r[n+1].depth>i.depth&&this._fcN(r[n+1],n+1),!0;if(t.key===`ArrowLeft`){if(t.preventDefault(),i.collapsible&&!i.collapsed)this._tN(i,t.altKey);else if(i.parentKey!==null){let e=this.model.getIndex(i.parentKey);this._fcN(r[e],e)}return!0}return t.key===`*`?(t.preventDefault(),this.model.expandSiblings(i.key),!0):t.key===` `&&i.collapsible?(t.preventDefault(),this._tN(i,t.altKey),!0):!1},...r}))}catch(e){throw this.dispose(),e}t.use(this.list.focusedIndex$.subscribe(e=>{let t=this.model.visibleNodes$.peek();t===this._rC&&this.focusedKey$.set(e>=0&&e<t.length?t[e].key:null)},{sync:!0,immediate:!1})),t.use(this.model.visibleNodes$.subscribe(e=>{this._rC=e;let t=this.focusedKey$.peek(),n=-1;for(;t!==null&&(n=this.model.getIndex(t),!(n>=0));)t=this.model.getParentKey(t);this.focusedKey$.set(n>=0?t:null),this.list.setFocusedIndex(n)},{sync:!0,immediate:!1}));let i=t.use(K([this.list.scrollTop$,this.model.visibleNodes$,this.list.logicalHeight$],e=>e>0?this.list.indexAt(e):-1));this.stickyNodes$=t.use(K([i,this.model.visibleNodes$],(e,t)=>{if(e<0||e>=t.length)return Jn;let n=this.model.getAncestors(t[e].key);return n.length>0?n:Jn},{equal:Yn})),this.el=this.list.el,this.el.setAttribute(`data-embra-tree`,``),this.focusedIndex$=this.list.focusedIndex$,this.selectedKeys$=this.list.selectedKeys$}toggle(e,t){return this.model.toggle(e,t)}expand(e,t){return this.model.setCollapsed(e,!1,t)}collapse(e,t){return this.model.setCollapsed(e,!0,t)}expandAll(){this.model.expandAll()}collapseAll(){this.model.collapseAll()}setFocusedKey(e){let t=e===null?-1:this.model.getIndex(e);z(()=>{this.focusedKey$.set(t>=0?e:null),this.list.setFocusedIndex(t)})}reveal(e,t){if(!this.model.reveal(e))return!1;let n=this.model.getIndex(e);return this.list.reveal(n,t),z(()=>{this.focusedKey$.set(e),this.list.setFocusedIndex(n)}),!0}setFilter(e){this.model.setFilter(e)}dispose(){this._s.dispose()}_fcN(e,t){z(()=>{this.focusedKey$.set(e.key),this.list.setFocusedIndex(t),this._sM!==`none`&&this.list.setSelection([e.key])}),this.list.reveal(t,`auto`)}_tN(e,t=!1){this.model.toggle(e.key,t)&&this._oT?.(e,this.model.isCollapsed(e.key))}};function Zn(e){return new Xn(e)}var Qn=Symbol.for(`@embra/stage/bridge`);function $n(e){let t=e,n=t[Qn];return n||(n=new Map,t[Qn]=n),n}function er(e,t,n=window){let r=$n(n);return r.set(e,t),()=>{r.get(e)===t&&r.delete(e)}}function tr(e,t=window){if(!e)return{ok:!1,reason:`Embedded canvas is missing frame bridge token.`};try{let n=t.parent;if(!n||n===t)return{ok:!1,reason:`Embedded canvas has no parent window host.`};let r=n[Qn];if(!r)return{ok:!1,reason:`Same-origin stage host bridge not found on parent window.`};let i=r.get(e);return i?{ok:!0,channel:i}:{ok:!1,reason:`Stage host bridge channel "${e}" is inactive or expired.`}}catch(e){return{ok:!1,reason:`Cannot access parent stage host bridge: ${e instanceof Error?e.message:String(e)}`}}}var nr={text(e){return{kind:`text`,initial:e}},bool(e){return{kind:`bool`,initial:e}},number(e,t){return{kind:`number`,initial:e,...t?.min===void 0?{}:{min:t.min},...t?.max===void 0?{}:{max:t.max},...t?.step===void 0?{}:{step:t.step}}},select(e,t){return{kind:`select`,options:e,initial:t}}};function rr(e){if(typeof e!=`object`||!e)return!1;let t=e.kind;return t===`text`||t===`bool`||t===`number`||t===`select`}function ir(e){let t={};for(let n of Object.keys(e))t[n]=e[n].initial;return t}function ar(e,t){switch(e.kind){case`text`:return typeof t==`string`?{ok:!0,value:t}:{ok:!1};case`bool`:return typeof t==`boolean`?{ok:!0,value:t}:{ok:!1};case`number`:return typeof t==`number`&&Number.isFinite(t)?{ok:!0,value:t}:{ok:!1};case`select`:return e.options.some(e=>Object.is(e,t))?{ok:!0,value:t}:{ok:!1}}}function or(e,t){switch(e.kind){case`text`:return{ok:!0,value:t};case`bool`:return t===`1`||t===`true`?{ok:!0,value:!0}:t===`0`||t===`false`?{ok:!0,value:!1}:{ok:!1};case`number`:{if(t.trim()===``)return{ok:!1};let e=Number(t);return Number.isFinite(e)?{ok:!0,value:e}:{ok:!1}}case`select`:for(let n of e.options)if(String(n)===t)return{ok:!0,value:n};return{ok:!1}}}function sr(e,t){switch(e.kind){case`bool`:return t?`1`:`0`;case`text`:case`number`:case`select`:return String(t)}}function cr(e,t){let n=ir(e);if(!t)return n;for(let r of Object.keys(e)){if(!Object.hasOwn(t,r))continue;let i=ar(e[r],t[r]);i.ok&&(n[r]=i.value)}return n}function lr(e,t){let n={};for(let r of Object.keys(e)){if(!Object.hasOwn(t,r))continue;let i=ar(e[r],t[r]);i.ok&&!Object.is(i.value,e[r].initial)&&(n[r]=i.value)}return n}function ur(e,t,n){let r={},i={};for(let a of Object.keys(e)){let o=e[a],s=ar(o,Object.hasOwn(t,a)?t[a]:o.initial),c=W(s.ok?s.value:o.initial);r[a]=c,i[a]=Ne(c,e=>{let t=ar(o,e);if(!t.ok)return;let r=c.get();Object.is(r,t.value)||(c.set(t.value),n?.(a,t.value))})}return{controls:i,setFromHost(t){z(()=>{for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;let i=ar(e[n],t[n]);i.ok&&r[n].set(i.value)}})},getValues(){let t={};for(let n of Object.keys(e))t[n]=r[n].get();return t},dispose(){for(let e of Object.keys(r))r[e].dispose()}}}function dr(e){return e}function fr(e){return typeof e!=`number`||!Number.isFinite(e)||e<=0?null:Math.round(e)}function pr(e){return e==null?{width:null,height:null}:typeof e==`number`?{width:fr(e),height:null}:{width:fr(e.width),height:fr(e.height)}}function mr(e){if(typeof e==`number`)return Number.isFinite(e)&&e>0;if(typeof e!=`object`||!e)return!1;let t=e,n=e=>e==null||typeof e==`number`&&Number.isFinite(e)&&e>0;return n(t.width)&&n(t.height)}function hr(e){if(!e||e.length===0)return[];let t=[],n=null;for(let r of e)Array.isArray(r)?(n=null,r.length>0&&t.push([...r])):(n||(n=[],t.push(n)),n.push(r));return t}function gr(e){if(!e)return[];let t=[],n=new Set,r=[e.start,e.center,e.end];for(let e of r)for(let r of hr(e))for(let e of r)if(e.initial!==void 0){if(n.has(e.id))throw Error(`Duplicate stateful toolbar tool ID "${e.id}".`);n.add(e.id),t.push(e)}return t}function _r(e,t){return e.parse?e.parse(t):typeof t==`string`?{ok:!0,value:t}:Object.is(t,e.initial)?{ok:!0,value:e.initial}:{ok:!1}}function vr(e,t){return e.serialize?e.serialize(t):String(t)}function yr(e,t,n){let r={};for(let i of e){let e=i.initial;if(t&&Object.hasOwn(t,i.id)){let n=_r(i,t[i.id]);n.ok&&(e=n.value)}if(n&&Object.hasOwn(n,i.id)){let t=_r(i,n[i.id]);t.ok&&(e=t.value)}r[i.id]=e}return r}function br(e,t){let n={},r=[],i=new Map;for(let t of e)i.set(t.id,t);for(let e of Object.keys(t)){let a=i.get(e);if(!a)continue;let o=_r(a,t[e]);o.ok?n[e]=o.value:r.push(`Invalid value "${String(t[e])}" for global "${e}".`)}return{values:n,errors:r}}function xr(e,t,n){let r={};for(let i of e){let e=Object.hasOwn(t,i.id)?t[i.id]:i.initial;if(n&&Object.hasOwn(n,i.id)){let t=_r(i,n[i.id]);r[i.id]=t.ok?t.value:e}else r[i.id]=e}return r}var Sr=Symbol.for(`@embra/stage/definition`);function Cr(e){return e?.trim()||void 0}function wr(e){return function(t){let n=t.scenes,r={};for(let e of Object.keys(n)){let t=n[e];if(typeof t==`function`)r[e]={name:e,controls:{},render:(...e)=>t(e[e.length-1])};else{let n=Cr(t.description);r[e]={name:e,...n?{description:n}:{},...t.layout?{layout:t.layout}:{},...t.globals?{globals:t.globals}:{},...t.viewport===void 0?{}:{viewport:t.viewport},controls:t.controls??{},render:t.render}}}let i=Cr(t.description),a={...t.title===void 0?{}:{title:t.title},...i?{description:i}:{},...t.layout===void 0?{}:{layout:t.layout},...t.globals===void 0?{}:{globals:t.globals},...t.viewport===void 0?{}:{viewport:t.viewport},renderer:e,scenes:r};return Object.defineProperty(a,Sr,{value:!0,enumerable:!1}),a}}function Tr(e){return typeof e==`object`&&!!e&&Sr in e}function Er(e,t){let n=typeof e==`object`&&e?e.default:void 0;if(!Tr(n))return{ok:!1,errors:[{source:`load`,message:`Stage module "${t}" must export a default stage created with defineStage().`}]};let r=[];n.layout!==void 0&&!Dr(n.layout)&&r.push({source:`load`,message:`Stage "${t}" has invalid layout "${String(n.layout)}".`}),n.viewport!==void 0&&!mr(n.viewport)&&r.push({source:`load`,message:`Stage "${t}" has invalid viewport configuration.`});let i=Object.keys(n.scenes);i.length===0&&r.push({source:`load`,message:`Stage "${t}" must define at least one scene.`});for(let e of i){e.includes(`/`)&&r.push({source:`load`,message:`Scene name "${e}" in "${t}" must not contain "/".`});let i=n.scenes[e];i.layout!==void 0&&!Dr(i.layout)&&r.push({source:`load`,message:`Scene "${e}" in "${t}" has invalid layout "${String(i.layout)}".`}),i.viewport!==void 0&&!mr(i.viewport)&&r.push({source:`load`,message:`Scene "${e}" in "${t}" has invalid viewport configuration.`});for(let n of Object.keys(i.controls))rr(i.controls[n])||r.push({source:`load`,message:`Control "${n}" in scene "${e}" of "${t}" is invalid.`})}return r.length>0?{ok:!1,errors:r}:{ok:!0,stage:n}}function Dr(e){return e===`padded`||e===`centered`||e===`fullscreen`}function Q(e,t){if(t instanceof Error)return{source:e,message:t.message||t.name||`Error`,...t.stack?{stack:t.stack}:{}};if(typeof t==`string`)return{source:e,message:t};try{return{source:e,message:JSON.stringify(t)??String(t)}}catch{return{source:e,message:String(t)}}}function Or(e){if(!e||typeof e!=`object`)return null;let t=e;if(!t.tagName)return null;let n=t.src||t.href;return n?`Failed to load <${t.tagName.toLowerCase()}>: ${n}`:`Failed to load <${t.tagName.toLowerCase()}>`}function kr(e=window,t){let n=e.console??console,r=[],i=new WeakSet,a=new Set,o=!1,s=(e,n,s)=>{if(o)return;if(typeof n==`object`&&n){if(i.has(n))return;i.add(n)}let c=n===void 0&&s!==void 0?{source:e,message:s}:Q(e,n),l=`${c.message}
${c.stack??``}`;a.has(l)||(a.add(l),r.push(c),t?.(c))},c=e=>{let t=e;if(t.error!==void 0&&t.error!==null){s(`error`,t.error);return}let n=Or(e.target);n?s(`error`,void 0,n):s(`error`,void 0,t.message||`Uncaught error`)},l=e=>{s(`unhandledrejection`,e.reason)},u=n.error;return n.error=(...e)=>{u.apply(n,e);let t=e.find(e=>e instanceof Error);if(t){s(`console.error`,t);return}let r=e.map(e=>typeof e==`string`?e:Q(`console.error`,e).message).join(` `);s(`console.error`,void 0,r||`console.error`)},e.addEventListener(`error`,c,!0),e.addEventListener(`unhandledrejection`,l),{getErrors(){return r.slice()},clear(){r.length=0,a.clear()},dispose(){o||(o=!0,e.removeEventListener(`error`,c,!0),e.removeEventListener(`unhandledrejection`,l),n.error=u)}}}function Ar(e){if(!e?.scopeLeaks)return`not-applicable`;let t=Ue();if(!t.active)return`inactive`;let n=k({name:`stage:probe`});try{return t.size>0?`active`:`inactive`}finally{n.dispose(),t.stop()}}function jr(e){return{name:e.name,kind:e.kind,disposed:e.disposed,size:e.size,children:e.children.map(jr),...e.createdAt===void 0?{}:{createdAt:e.createdAt},...e.disposedAt===void 0?{}:{disposedAt:e.disposedAt}}}function Mr(e){return`children`in e?jr(e):{name:e.name,kind:e.kind,disposed:e.disposed,...e.createdAt===void 0?{}:{createdAt:e.createdAt},...e.disposedAt===void 0?{}:{disposedAt:e.disposedAt}}}function Nr(e){return e.map(Mr)}function Pr(){return new Promise(e=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(()=>e()):setTimeout(e,16)})}function Fr(){return new Promise(e=>{setTimeout(()=>{setTimeout(e,0)},0)})}async function Ir(e){await e?.(),await Pr(),await Pr(),await e?.(),await Fr()}function Lr(e){return e.replace(/\\/g,`/`).replace(/^\.\//,``).replace(/^\/+|\/+$/g,``)}function Rr(e,t){let n=e.replace(/\\/g,`/`).replace(/^\.\//,``).replace(/^\/+/,``);if(t!==void 0&&t!==``){let e=Lr(t);e!==``&&n.startsWith(`${e}/`)&&(n=n.slice(e.length+1))}return n.replace(/\.stage\.(ts|tsx)$/,``)}function zr(e,t){let n=new Map;for(let r of Object.keys(e)){let i=Rr(r,t),a=n.get(i);a||(a=[],n.set(i,a)),a.push({file:r,loader:e[r]})}let r=[],i=new Map,a=[];for(let[e,t]of n)if(t.length>1)a.push({id:e,files:t.map(e=>e.file)});else{let n={id:e,file:t[0].file,loader:t[0].loader};r.push(n),i.set(e,n)}return r.sort((e,t)=>e.id.localeCompare(t.id)),{entries:r,byId:i,duplicates:a}}function Br(e,t){return t?t.endsWith(`/`)?e.startsWith(t):e===t:!0}function Vr(e){if(!e)return null;let t=Number(e);return!Number.isFinite(t)||t<=0?null:Math.round(t)}function Hr(e){let t=new URLSearchParams(e),n=t.get(`check`)===`1`?`check`:t.get(`canvas`)===`1`?`canvas`:`shell`,r=Object.create(null),i=Object.create(null);for(let[e,n]of t.entries())e.startsWith(`g.`)&&e.length>2?r[e.slice(2)]=n:e.startsWith(`c.`)&&e.length>2&&(i[e.slice(2)]=n);return{mode:n,discover:t.get(`discover`)===`1`,embedded:t.get(`embedded`)===`1`,frame:t.get(`frame`),stage:t.get(`stage`),scene:t.get(`scene`),filter:t.get(`filter`),width:Vr(t.get(`w`)),height:Vr(t.get(`h`)),globalsRaw:r,controlsRaw:i}}function Ur(e,t){let n={};for(let r of Object.keys(e)){if(!Object.hasOwn(t,r))continue;let i=or(e[r],t[r]);i.ok&&(n[r]=i.value)}return n}var Wr=[`canvas`,`check`,`discover`,`embedded`,`frame`,`stage`,`scene`,`filter`,`w`,`h`];function Gr(e){for(let t of Wr)e.searchParams.delete(t);let t=[];for(let n of e.searchParams.keys())(n.startsWith(`c.`)||n.startsWith(`g.`))&&t.push(n);for(let n of t)e.searchParams.delete(n)}function Kr(e,t,n,r){if(n){if(t&&t.length>0)for(let i of t){if(!Object.hasOwn(n,i.id))continue;let t=r&&Object.hasOwn(r,i.id)?r[i.id]:i.initial;Object.is(n[i.id],t)||e.searchParams.set(`g.${i.id}`,vr(i,n[i.id]))}else for(let t of Object.keys(n)){let r=n[t];r!==void 0&&e.searchParams.set(`g.${t}`,String(r))}}}function qr(e,t,n){if(t&&n)for(let r of Object.keys(t)){if(!Object.hasOwn(n,r))continue;let i=t[r],a=n[r];Object.is(a,i.initial)||e.searchParams.set(`c.${r}`,sr(i,a))}}function Jr(e,t){let n=new URL(e);return Gr(n),t.stage&&n.searchParams.set(`stage`,t.stage),t.scene&&n.searchParams.set(`scene`,t.scene),Kr(n,t.tools,t.globals,t.baselineGlobals),t.width&&t.width>0&&n.searchParams.set(`w`,String(Math.round(t.width))),t.height&&t.height>0&&n.searchParams.set(`h`,String(Math.round(t.height))),qr(n,t.schema,t.controls),n.toString()}function Yr(e,t){let n=new URL(e);return Gr(n),n.searchParams.set(`canvas`,`1`),t.stage&&n.searchParams.set(`stage`,t.stage),t.scene&&n.searchParams.set(`scene`,t.scene),Kr(n,t.tools,t.globals,t.baselineGlobals),qr(n,t.schema,t.controls),n.toString()}function Xr(e,t){let n=new URL(Yr(e,t));return t.embedded&&n.searchParams.set(`embedded`,`1`),t.discover&&n.searchParams.set(`discover`,`1`),n.searchParams.set(`frame`,t.frame),n.toString()}function Zr(e,t){return e.trim()||t||`Embra Stages`}function Qr(e,t,n){if(!e)return n;let r=e.split(`/`).filter(Boolean).pop();return`${t?`${r} / ${t}`:r} \xB7 ${n}`}function $r(e,t,n){n.body&&(n.body.style.margin=`0`),e.style.boxSizing=`border-box`,e.style.minHeight=`100vh`,t===`fullscreen`?(e.style.padding=`0`,e.style.width=`100%`,e.style.display=`block`,e.style.alignItems=``,e.style.justifyContent=``):t===`centered`?(e.style.padding=`16px`,e.style.width=`100%`,e.style.display=`flex`,e.style.alignItems=`center`,e.style.justifyContent=`center`):(e.style.padding=`16px`,e.style.width=`100%`,e.style.display=`block`,e.style.alignItems=``,e.style.justifyContent=``)}async function ei(e,t,n,r=`padded`){let i=tr(t.frame,n);if(!i.ok)throw Error(i.reason);let a=[],o=[];for(let n of e.entries)if(Br(n.id,t.stage))try{let e=Er(await n.loader(),n.file);if(!e.ok){o.push({file:n.file,status:`invalid-definition`,message:e.errors.map(e=>e.message).join(`; `)});continue}let t=e.stage,i=t.layout??r,s=Object.keys(t.scenes).map(e=>{let n=t.scenes[e];return{name:e,...n.description?{description:n.description}:{},...n.layout?{layout:n.layout}:{},controls:n.controls}});a.push({id:n.id,file:n.file,title:t.title??n.id,...t.description?{description:t.description}:{},layout:i,scenes:s})}catch(e){let t=Q(`load`,e);o.push({file:n.file,status:`load-error`,message:t.message,...t.stack?{stack:t.stack}:{}})}i.channel.onDiscoverResult?.({stages:a,fileErrors:o})}function ti(e,t,n){let r=n.createElement(`pre`);r.setAttribute(`data-stage-error`,`true`),r.style.margin=`16px`,r.style.padding=`12px 14px`,r.style.borderRadius=`6px`,r.style.background=`#2a1210`,r.style.color=`#ffd5cc`,r.style.border=`1px solid #fb4a1b`,r.style.fontFamily=`ui-monospace, SFMono-Regular, Menlo, monospace`,r.style.fontSize=`12px`,r.style.whiteSpace=`pre-wrap`,r.textContent=t,e.textContent=``,e.appendChild(r)}async function ni(e,t,n,r,i,a){let o=t.layout??`padded`;if(r.discover){await ei(n,r,a,o);let e={list:i.list,status:async()=>({stage:r.stage,scene:null,globals:{},viewport:{width:a.innerWidth,height:a.innerHeight},mounted:!1,controls:{},errors:[],leakTracking:null,leakCount:null,leaks:null}),set:async()=>e.status(),mount:async()=>e.status(),unmount:async()=>e.status(),check:i.check};return a.__EMBRA_STAGE__=e,e}let s=a.document,c=[],l=null,u=gr(t.toolbar);if(r.embedded){let t=tr(r.frame,a);t.ok?l=t.channel:(c.push({source:`bridge`,message:t.reason}),e&&ti(e,t.reason,s))}let d,f=kr(a,()=>{d?.()}),p=null,m=null,h=null;if(c.length===0){if(r.stage!==null){let e=n.duplicates.find(e=>e.id===r.stage);e?c.push({source:`load`,message:`Duplicate stage ID "${e.id}" from: ${e.files.join(`, `)}`}):(p=n.byId.get(r.stage)??null,p||c.push({source:`load`,message:`Stage "${r.stage}" not found.`}))}else n.entries.length>0?p=n.entries[0]:c.push({source:`load`,message:`No stages available.`})}if(p&&c.length===0)try{let e=Er(await p.loader(),p.file);if(!e.ok)c.push(...e.errors);else{m=e.stage;let t=Object.keys(m.scenes);r.scene===null?h=m.scenes[t[0]]:(h=Object.hasOwn(m.scenes,r.scene)?m.scenes[r.scene]:null,h||c.push({source:`load`,message:`Scene "${r.scene}" not found in stage "${p.id}".`}))}}catch(e){c.push(Q(`load`,e))}let g=e;g||c.push({source:`load`,message:`Missing target container element.`});let _=k(),v=yr(u,m?.globals,h?.globals),y={...v},b=_.use(W({...v})),x=a.matchMedia?.(`(prefers-color-scheme: dark)`),S=_.use(W(x?.matches?`dark`:`light`));!l&&x&&_.use(q(x,`change`,e=>{S.set(e.matches?`dark`:`light`)}));let C=_.use(k()),w=_.use(ee()),T={window:a,document:s,stage:p?.id??r.stage,scene:h?.name??r.scene,colorScheme$:S},E=new Map,D=async(e,t)=>{for(let n of u){let r=e[n.id];if(!(!t&&E.has(n.id)&&Object.is(E.get(n.id),r))){try{w.flush(n.id)}catch(e){c.push(Q(`load`,e))}if(E.set(n.id,r),n.apply){let e=w.use(n.id,k());try{let t=await n.apply(r,{...T,scope:e});typeof t==`function`&&(e.disposed?t():e.use(t))}catch(e){c.push(Q(`load`,e))}}}}},O=!1,A=null,j=null,M=null,N=null,P=null,F=null,I=h?ir(h.controls):{},L=()=>({stage:p?.id??r.stage,scene:h?.name??r.scene,globals:{...y},viewport:{width:Math.round(a.innerWidth),height:Math.round(a.innerHeight)},mounted:O,controls:{...I},errors:[...c,...f.getErrors()],leakTracking:N,leakCount:P,leaks:F});d=()=>{l?.onStatusChange?.(L())};let R=async()=>{if(!O&&!A&&!M&&!j)return L();try{A&&(await A.dispose(),await A.flush?.()),await Fr()}catch(e){c.push(Q(`error`,e))}finally{if(M){let e=M.leaks();P=M.size,F=Nr(e),M.stop(),M=null}A=null,j?.dispose(),j=null,O=!1,g.textContent=``,d?.()}return L()},z=async()=>{if((O||A||M)&&await R(),!m||!h||!g||c.length>0)return c.length>0&&g&&!r.embedded&&ti(g,c.map(e=>e.message).join(`
`),s),d?.(),L();let e=h.layout??m.layout??o;$r(g,e,s),f.clear();let t=Ar(m.renderer.capabilities);N=t,P=null,F=null,j=ur(h.controls,I,(e,t)=>{I[e]=t,l?.onControlsFromComponent?.({[e]:t}),d?.()}),M=t===`active`?Ue({exclude:[_]}):null;let n=null;try{A=m.renderer.mount(g,h.render,{controls:j.controls,globals$:b,colorScheme$:S}),O=!0,d?.(),await Ir(()=>A?.flush?.())}catch(e){n=e,c.push(Q(`error`,e)),O=!1}return n===null?d?.():await R(),L()},B=async e=>(h&&(I=e===null?ir(h.controls):cr(h.controls,{...I,...e}),j&&(j.setFromHost(I),await Ir(()=>A?.flush?.())),d?.()),L()),te=async e=>{let t=br(u,e);for(let e of t.errors)c.push({source:`load`,message:e});return y=xr(u,v,t.values),b.set({...y}),await D(y,!1),O&&await Ir(()=>A?.flush?.()),d?.(),L()},ne,re=new Promise(e=>{ne=e}),ie={setControls:async e=>(await re,B(e)),setGlobals:async e=>(await re,te(e)),setColorScheme:e=>{S.set(e)},mount:async()=>(await re,z()),unmount:async()=>(await re,R()),status:async()=>(await re,L())};if(l&&a.addEventListener&&a.addEventListener(`resize`,()=>d?.()),!r.embedded&&m&&p){let e=Zr(s.title,t.brand?.title);s.title=Qr(m.title??p.id,h?.name??null,e)}let ae=!0,oe=r.globalsRaw;if(l)try{let e=m&&p?{title:m.title??p.id,...m.description?{description:m.description}:{},layout:m.layout??o,...m.globals?{stageGlobals:m.globals}:{},...h?.globals?{sceneGlobals:h.globals}:{},...m.viewport===void 0?{}:{stageViewport:m.viewport},...h?.viewport===void 0?{}:{sceneViewport:h.viewport},scenes:Object.keys(m.scenes).map(e=>({name:e,...m.scenes[e].description?{description:m.scenes[e].description}:{},...m.scenes[e].layout?{layout:m.scenes[e].layout}:{},controls:m.scenes[e].controls})),activeScene:h?h.name:null,controls:h?h.controls:{}}:{title:r.stage??`Error`,layout:o,scenes:[],activeScene:null,controls:{}},t=await l.onCanvasReady?.(e,ie);t?.deferMount===!0&&(ae=!1),h&&t?.controls&&(I=cr(h.controls,t.controls)),t?.globals&&(oe=t.globals),t?.colorScheme&&S.set(t.colorScheme)}catch(e){c.push(Q(`bridge`,e))}else if(h){let e=Ur(h.controls,r.controlsRaw);I=cr(h.controls,e)}if(c.length===0){let e=br(u,oe);for(let t of e.errors)c.push({source:`load`,message:t});y=xr(u,v,e.values),b.set({...y})}if(c.length===0&&t.setup)try{let e=await t.setup({...T,scope:C});typeof e==`function`&&C.use(e)}catch(e){c.push(Q(`load`,e))}c.length===0&&await D(y,!0),ne();let se={list:i.list,status:async()=>L(),set:B,mount:z,unmount:R,check:i.check};return a.__EMBRA_STAGE__=se,ae&&c.length===0&&m&&h?await z():c.length>0&&(g&&!r.embedded&&ti(g,c.map(e=>e.message).join(`
`),s),d?.()),se}var ri=1e4,ii=1024,ai=768,oi=0;function si(e){return oi+=1,`${e}-${Date.now()}-${oi}`}function ci(e,t,n){return new Promise((r,i)=>{let a=setTimeout(()=>{i(Error(`${n} timed out after ${t}ms`))},t);e.then(e=>{clearTimeout(a),r(e)},e=>{clearTimeout(a),i(e)})})}function li(e,t,n,r){let i=e.createElement(`iframe`);return i.setAttribute(`data-stage-runner`,`true`),i.style.width=`${n}px`,i.style.height=`${r}px`,i.style.border=`0`,i.style.position=`fixed`,i.style.left=`0`,i.style.top=`0`,i.style.opacity=`0.01`,i.style.pointerEvents=`none`,i.style.zIndex=`2147483646`,i.src=t,e.body.appendChild(i),i}function ui(e,t,n,r){return{id:e.id,file:e.file,title:e.title,...e.description?{description:e.description}:{},layout:e.layout,scenes:e.scenes.map(i=>({name:i.name,...i.description?{description:i.description}:{},...i.layout?{layout:i.layout}:{},controls:i.controls,url:Yr(t,{stage:e.id,scene:i.name,tools:n,globals:r})}))}}async function di(e,t,n,r=e.timeoutMs??ri,i=window){let a=zr(e.stages,e.root),o=gr(e.toolbar),s=[],c=[],l=i.location.href;for(let e of a.duplicates)Br(e.id,t)&&c.push({file:e.files[0],files:e.files,status:`invalid-definition`,errors:[{source:`load`,message:`Duplicate stage ID "${e.id}" resolved from: ${e.files.join(`, `)}`}]});for(let e of a.entries){if(!Br(e.id,t))continue;let a=si(`discover`),u,d,f=new Promise((e,t)=>{u=()=>e(),d=t}),p=er(a,{onDiscoverResult(e){for(let t of e.stages)s.push(ui(t,l,o,n));for(let t of e.fileErrors)c.push({file:t.file,status:t.status,errors:[{source:`load`,message:t.message,...t.stack?{stack:t.stack}:{}}]});u()}},i),m=Xr(l,{stage:e.id,discover:!0,frame:a}),h=li(i.document,m,320,240);h.addEventListener(`error`,()=>{d(Error(`Failed to load discovery frame for "${e.file}"`))},{once:!0});try{await ci(f,r,`Discovery for "${e.file}"`)}catch(t){let n=Q(t instanceof Error&&t.message.includes(`timed out`)?`timeout`:`load`,t);c.push({file:e.file,status:n.source===`timeout`?`timeout`:`load-error`,errors:[n]})}finally{p(),h.remove()}}return{stages:s,fileErrors:c}}async function fi(e,t={},n=window){let r=t.timeoutMs??e.timeoutMs??ri,i=pr(e.viewport),a=t.width&&t.width>0?Math.round(t.width):i.width??ii,o=t.height&&t.height>0?Math.round(t.height):i.height??ai,s=gr(e.toolbar),c=n.location.href,{stages:l,fileErrors:u}=await di(e,t.stage,t.globals,r,n),d=[];for(let e of l)for(let n of e.scenes){let r=`${e.id}/${n.name}`;(!t.filter||r.includes(t.filter))&&d.push({id:r,stageId:e.id,sceneName:n.name})}let f=[],p=0;for(let e of d){let i=performance.now(),l=Yr(c,{stage:e.stageId,scene:e.sceneName,tools:s,globals:t.globals}),u=si(`check`),d,m,h=new Promise((e,t)=>{d=e,m=t}),g=er(u,{async onCanvasReady(e,n){return d(n),{...t.globals?{globals:t.globals}:{},deferMount:!0}}},n),_=Xr(c,{stage:e.stageId,scene:e.sceneName,tools:s,globals:t.globals,embedded:!0,frame:u}),v=li(n.document,_,a,o);v.addEventListener(`error`,()=>{m(Error(`Failed to load scene frame for "${e.id}"`))},{once:!0});let y=`incomplete`,b=[],x=null,S=null,C=null,w=!1;try{let t=await ci(h,r,`Load "${e.id}"`),n=await ci(t.status(),r,`Status "${e.id}"`);if(n.errors.length>0)y=`load-error`,b=[...n.errors];else{w=!0,p+=1,await ci(t.mount(),r,`Mount "${e.id}"`);let n=await ci(t.unmount(),r,`Unmount "${e.id}"`);b=[...n.errors],x=n.leakTracking,S=n.leakCount,C=n.leaks;let i=x===`active`&&S!==null&&S>0;y=b.length>0||i?`fail`:x===`not-applicable`||x===`active`&&S===0?`pass`:`incomplete`}}catch(e){let t=Q(e instanceof Error&&e.message.includes(`timed out`)?`timeout`:`load`,e);b=[t],y=t.source===`timeout`?`timeout`:w?`fail`:`load-error`,S=null,C=null}finally{g(),v.remove()}f.push({id:e.id,status:y,durationMs:Math.round(performance.now()-i),url:l,viewport:{width:a,height:o},errors:b,leakTracking:x,leakCount:S,leaks:C})}let m=f.length,h=0,g=0,_=0;for(let e of f)e.status===`pass`?h+=1:e.status===`incomplete`?_+=1:g+=1;return{ok:u.length===0&&m>0&&m===p&&p===h,matched:m,executed:p,passed:h,failed:g,incomplete:_,fileErrors:u,scenes:f}}async function pi(e,t,n,r=window){let i=pr(t.viewport),a={list:()=>di(t,void 0,n.globals,t.timeoutMs,r),status:async()=>({stage:n.stage??null,scene:null,globals:{...n.globals},viewport:{width:n.width??i.width??ii,height:n.height??i.height??ai},mounted:!1,controls:{},errors:[],leakTracking:null,leakCount:null,leaks:null}),set:async()=>a.status(),mount:async()=>a.status(),unmount:async()=>a.status(),check:e=>fi(t,{...n,...e},r)};r.__EMBRA_STAGE__=a;let o=await fi(t,n,r),s=e??r.document.body,c=r.document.getElementById(`stage-report`);c&&c.remove();let l=r.document.createElement(`pre`);return l.id=`stage-report`,l.setAttribute(`data-stage-check`,`done`),l.textContent=JSON.stringify(o,null,2),s.appendChild(l),a}var mi=wr({mode:`controls`,capabilities:{scopeLeaks:!0},mount(e,t,n){let r=ut(e,t(n.controls,{globals$:n.globals$,colorScheme$:n.colorScheme$}));return{dispose(){r()},flush(){je()}}}});function hi(e){let t=lr(e.schema,e.status.controls),n=e.status.viewport.width,r=e.status.viewport.height,i=e.width??(n>0?n:null),a=e.height??(r>0?r:null),o=Jr(e.baseHref,{stage:e.stageId,scene:e.sceneName,tools:e.tools,baselineGlobals:e.baselineGlobals,globals:e.status.globals,width:i,height:a,schema:e.schema,controls:e.status.controls}),s=Yr(e.baseHref,{stage:e.stageId,scene:e.sceneName,tools:e.tools,baselineGlobals:e.baselineGlobals,globals:e.status.globals,schema:e.schema,controls:e.status.controls}),c=[`Stage/Scene: ${e.stageId&&e.sceneName?`${e.stageId}/${e.sceneName}`:e.stageId??`(none)`}`,`File: ${e.file??`(unknown)`}`,`Globals: ${Object.keys(e.status.globals).length>0?JSON.stringify(e.status.globals):`{}`}`,`Viewport: ${n}x${r}`,`Mounted: ${e.status.mounted?`yes`:`no`}`,`Controls (non-default): ${Object.keys(t).length>0?JSON.stringify(t):`{}`}`,`Errors: ${e.status.errors.length}`];for(let t of e.status.errors)c.push(`  - [${t.source}] ${t.message}`);return c.push(`Leak Tracking: ${e.status.leakTracking??`pending`} | Leak Count: ${e.status.leakCount??`null`}`),c.push(`Shell URL: ${o}`),c.push(`Canvas URL: ${s}`),c.join(`
`)}var gi=Symbol.for(`@embra/stage/manifest`),_i=`@embra/stage:manifest`;function vi(e){return e[gi]}var yi={eclipse:`i-lucide-eclipse`,sun:`i-lucide-sun`,moon:`i-lucide-moon`,ban:`i-lucide-ban`,palette:`i-lucide-palette`,grid:`i-lucide-grid-2x2`,swatch:`i-lucide-swatch-book`,globe:`i-lucide-globe`,monitor:`i-lucide-monitor`,"arrow-left-right":`i-lucide-arrow-left-right`};function bi(e){if(typeof e==`function`)return e();if(typeof e==`string`){if(Object.hasOwn(yi,e))return Z(`span`,{className:`st-icon ${yi[e]}`,attrs:{"aria-hidden":`true`}});if(e.trimStart().startsWith(`<svg`)){let t=Z(`span`,{className:`st-icon-raw`,attrs:{"aria-hidden":`true`}});return t.innerHTML=e,t}return Z(`img`,{className:`st-icon-img`,src:e,alt:``,attrs:{"aria-hidden":`true`}})}return e.cloneNode(!0)}function xi(e,t){return t==null?null:Ge(t)?e.h(t):Ci(t)?e.h(X(t,(e,t)=>t===null?null:bi(t))):bi(t)}function Si(e){return e.icon===void 0||e.icon===null?Z(`option`,{value:e.value},e.label):Z(`option`,{value:e.value},Z(`span`,{className:`select-option-icon`,attrs:{"aria-hidden":`true`}},bi(e.icon)),Z(`span`,e.label))}function Ci(e){return typeof e==`object`&&!!e&&`get`in e}function wi(e){return Ci(e)?K(e,String):String(e)}function Ti(e,t,n){return e?!t||n!==void 0&&n:!1}function Ei(e,t){let n=t.icon!==void 0&&t.icon!==null,r=t.label!==void 0,i=Ti(n,r,t.compact),a={...t.extraAttrs};return t.title===void 0?n&&r&&t.compact!==void 0&&(a.title=t.label):a.title=t.title,t.ariaLabel===void 0?n&&r&&t.compact!==void 0&&(a[`aria-label`]=t.label):a[`aria-label`]=t.ariaLabel,e.h(`button`,{type:`button`,className:Ci(i)?rt(`btn`,{"btn-icon":i}):i?`btn btn-icon`:`btn`,attrs:a,on:{click:t.onClick}},xi(e,t.icon),r?e.h(`span`,{hidden:i},t.label):null)}function Di(e,t){return e.h(`div`,{className:`segmented`,attrs:{role:`group`,"aria-label":t.ariaLabel}},...t.options.map(n=>e.h(`button`,{type:`button`,className:`btn`,attrs:{...n.title===void 0?{}:{title:n.title},"data-active":K(t.value$,e=>String(Object.is(e,n.value)))},on:{click:()=>t.onChange(n.value)}},n.label)))}function Oi(e,t){let n=K(K(t.value$,e=>t.options.findIndex(t=>Object.is(t.value,e))),e=>e>=0?String(e):`__custom__`),r=K(t.value$,e=>t.customLabel?t.customLabel(e):String(e)),i=t.icon!==void 0&&t.icon!==null,a=t.options.map((e,t)=>Z(`option`,{value:String(t)},e.label)),o=t.heading?[e.h(`option`,{value:`__custom__`,disabled:!0,hidden:!0},r),Z(`optgroup`,{attrs:{label:t.heading}},Z(`legend`,t.heading),...a)]:[e.h(`option`,{value:`__custom__`,disabled:!0,hidden:!0},r),...a];return e.h(`div`,{className:`select-wrap`,attrs:i?{"data-has-icon":`true`}:void 0},i?e.h(`span`,{className:`select-icon`,attrs:{"aria-hidden":`true`}},xi(e,t.icon)):null,e.h(`select`,{className:`select`,attrs:{"aria-label":t.ariaLabel,title:t.ariaLabel},value:n,on:{change:e=>{let n=Number(e.currentTarget.value),r=t.options[n];r&&t.onChange(r.value)}}},...o))}function ki(){return{button(e){return J(t=>{let n={};return e.active!==void 0&&(n[`data-active`]=wi(e.active)),Ei(t,{icon:e.icon,label:e.label,compact:e.compact,title:e.title,ariaLabel:e.ariaLabel,extraAttrs:n,onClick:e.onClick})})},toggle(e){return J(t=>{let n=K(e.pressed$,String);return Ei(t,{icon:e.icon,label:e.label,compact:e.compact,title:e.title,ariaLabel:e.ariaLabel,extraAttrs:{"aria-pressed":n,"data-active":n},onClick:e.onToggle})})},select(e){return J(t=>{let n=new Map;for(let t of e.options)t.icon!==void 0&&t.icon!==null&&n.set(t.value,t.icon);let r=e.icon,i=r!=null,a=n.size>0?K(e.value$,e=>n.has(e)||i):i,o=n.size>0?t.h(X(e.value$,(e,t)=>{let i=n.get(t);return i===void 0?xi(e,r):bi(i)})):xi(t,r),s=e.options.map(Si),c=e.heading?[Z(`optgroup`,{attrs:{label:e.heading}},Z(`legend`,e.heading),...s)]:s;return t.h(`div`,{className:`select-wrap`,attrs:Ci(a)?{"data-has-icon":K(a,String)}:a?{"data-has-icon":`true`}:void 0},o===null?null:t.h(`span`,{className:`select-icon`,attrs:{"aria-hidden":`true`}},o),t.h(`select`,{className:`select`,attrs:{"aria-label":e.ariaLabel,...e.title===void 0?{}:{title:e.title}},value:e.value$,on:{change:t=>e.onChange(t.currentTarget.value)}},...c))})},segmented(e){return J(t=>Ci(e.compact)?t.h(`div`,{className:`toolbar-control`},t.h(X(e.compact,(t,n)=>n?Oi(t,e):Di(t,e)))):e.compact?Oi(t,e):Di(t,e))},readout(e){return J(t=>t.h(`span`,{className:`viewport-readout`},e))}}}var Ai=`@embra/stage:prefs`,ji=0;function Mi(){return ji+=1,`shell-${Date.now()}-${ji}`}function Ni(e,t,n){return{stage:e,scene:t,globals:{...n},viewport:{width:0,height:0},mounted:!1,controls:{},errors:[],leakTracking:null,leakCount:null,leaks:null}}function Pi(e,t){return lr(e,cr(e,t))}function Fi(e){let t={shellThemeMode:`system`};try{let n=e.localStorage?.getItem(Ai);if(!n)return t;let r=JSON.parse(n);return{shellThemeMode:r.shellThemeMode===`light`||r.shellThemeMode===`dark`||r.shellThemeMode===`system`?r.shellThemeMode:`system`}}catch{return t}}function Ii(e,t){try{e.localStorage?.setItem(Ai,JSON.stringify(t))}catch{}}function Li(e){let t;for(let n of e)n.description&&(t||={},t[n.name]=n.description);return t}function Ri(e,t,n,r){let i=e.toolbar??{},a=gr(i),o=new Map;for(let e of a)o.set(e.id,e);let s=n.stage&&t.byId.has(n.stage)?n.stage:t.entries[0]?.id??null,c=k({name:`stage:shell`}),l=Fi(r),u=new Map,d=vi(r);if(d)for(let e of t.entries){let t=d[e.id];t&&u.set(e.id,{title:t.title,...t.description?{description:t.description}:{},scenes:t.scenes})}let f=pr(e.viewport),p=n.width!==null||n.height!==null,m=br(a,n.globalsRaw).values,h=c.use(W(s)),g=c.use(W(n.scene)),_=c.use(W(f)),v=c.use(W(p?{width:n.width,height:n.height}:null)),y=c.use(G(()=>{let e=v.get();return e?e.width:_.get().width})),b=c.use(G(()=>{let e=v.get();return e?e.height:_.get().height})),x=c.use(W(void 0)),S=c.use(W(void 0)),C=c.use(K([x,S],(e,t)=>yr(a,e,t))),w=c.use(W(m)),T=c.use(K([C,w],(e,t)=>xr(a,e,t))),E=c.use(W(!0)),D=c.use(W(l.shellThemeMode)),O=c.use(W(!1)),A=r.matchMedia?.(`(prefers-color-scheme: dark)`);A&&(O.set(A.matches),c.use(q(A,`change`,e=>{O.set(e.matches)})));let ee=c.use(G(()=>{let e=D.get();return e===`system`?O.get()?`dark`:`light`:e}));c.use(ee.subscribe(e=>{V?.setColorScheme?.(e)},{sync:!0,immediate:!1}));let j=c.use(W(u)),M=Zr(r.document.title,e.brand?.title),N=c.use(K([h,g,j],(e,t,n)=>e?Qr(n.get(e)?.title||e,t,M):M)),P=c.use(K([h,g,j],(e,t,n)=>{if(e&&t)return n.get(e)?.sceneDescriptions?.[t]})),F=c.use(W({})),I=c.use(W({})),L=c.use(W({width:0,height:0})),R=c.use(W(Ni(s,n.scene,T.get()))),B=c.use(K([R,L,T],(e,t,n)=>({...e,globals:n,viewport:t.width>0?t:e.viewport}))),te=c.use(W(``)),ne=c.use(K(R,e=>e.controls)),re=c.use(K([h,g,C,T,F,ne],(e,t,n,i,o,s)=>Yr(r.location.href,{stage:e,scene:t,tools:a,baselineGlobals:n,globals:i,schema:o,controls:s}))),ie=ki(),ae=new Set,oe=!1;c.use(q(r,_i,e=>{let n=e.detail;if(!n)return;let r=j.get(),i=new Map;for(let e of t.entries){let t=n[e.id],a=r.get(e.id);t?i.set(e.id,{title:t.title,...t.description?{description:t.description}:{},scenes:t.scenes,...a?.sceneDescriptions?{sceneDescriptions:a.sceneDescriptions}:{}}):a&&ae.has(e.id)&&i.set(e.id,a)}j.set(i)}));let se=Object.keys(n.controlsRaw).length>0?n.controlsRaw:null,V=null,ce=null,le=Mi(),H=()=>{let e=B.get(),t=Jr(r.location.href,{stage:h.get(),scene:g.get(),tools:a,baselineGlobals:C.get(),globals:T.get(),width:y.get(),height:b.get(),schema:F.get(),controls:e.controls});try{r.history.replaceState(null,``,t)}catch{}},ue=()=>{ce?.(),V=null;let t=h.get(),n=g.get();if(!t){te.set(`about:blank`);return}let i=Mi();le=i,ce=er(i,{async onCanvasReady(n,r){if(i!==le)return{};V=r,ae.add(t);let a=new Map(j.get()),o=Li(n.scenes);a.set(t,{title:n.title,...n.description?{description:n.description}:{},scenes:n.scenes.map(e=>e.name),...o?{sceneDescriptions:o}:{}});let s,c;return z(()=>{j.set(a),n.activeScene&&g.set(n.activeScene),F.set(n.controls),x.set(n.stageGlobals),S.set(n.sceneGlobals),_.set(pr(n.sceneViewport??n.stageViewport??e.viewport));let r={...I.peek()};se&&=(r={...Ur(n.controls,se),...r},null);let i=Pi(n.controls,r);I.set(i),s=cr(n.controls,i),c=T.get(),R.set({...R.peek(),stage:t,scene:n.activeScene,globals:c,controls:s})}),H(),{controls:s,globals:c,colorScheme:ee.get()}},onControlsFromComponent(e){if(i!==le)return;let t=Pi(F.get(),{...I.get(),...e});I.set(t),H()},onStatusChange(e){i===le&&R.set(e)}},r),te.set(Xr(r.location.href,{stage:t,scene:n,tools:a,baselineGlobals:C.get(),globals:T.get(),embedded:!0,frame:i}))},de=(e,t=null)=>{if(h.get()===e&&t===g.get())return;se=null;let n=j.get().get(e),r=t??n?.scenes[0]??null;z(()=>{I.set({}),F.set({}),x.set(void 0),S.set(void 0),_.set(f),h.set(e),g.set(r),R.set(Ni(e,r,T.get()))}),H(),ue()},fe=(e,t,n)=>{let r=T.get();if(H(),typeof e.reload==`function`?e.reload(t,n,{colorScheme:ee.get()}):e.reload)ue();else if(V){let e=le;V.setGlobals(r).then(t=>{e===le&&R.set(t)})}},pe=(e,t)=>{let n=o.get(e);if(!n)return;let r=_r(n,t);if(!r.ok)return;let i=T.get()[e];if(Object.is(i,r.value))return;let a={...w.get()},s=C.get()[e];Object.is(r.value,s)?delete a[e]:a[e]=r.value,w.set(a),fe(n,i,r.value)},me=e=>{let t=o.get(e);if(!t)return;let n=w.get();if(!Object.hasOwn(n,e))return;let r=T.get()[e],i={...n};delete i[e],w.set(i),fe(t,r,T.get()[e])},he=(e,t)=>{let n=t===void 0?e===null?null:b.get():t;v.set({width:e,height:n}),H()},ge=async e=>{let t=F.get();if(e===null)I.set({});else{let n=Pi(t,{...I.get(),...e});I.set(n)}if(V){let t=await V.setControls(e);return R.set(t),H(),t}return H(),B.get()},_e=c.use(W(!1)),ve=(e,t=_e)=>({value$:K(T,t=>t[e.id]),set:t=>pe(e.id,t),reset:()=>me(e.id),getGlobal:e=>T.get()[e],setGlobal:pe,viewportWidth$:y,viewportHeight$:b,setViewport:he,status$:B,compact$:t,ui:ie}),ye=()=>{Ii(r,{shellThemeMode:D.get()})},be={list:()=>di(e,void 0,T.get(),e.timeoutMs,r),status:async()=>V?V.status():B.get(),set:ge,mount:async()=>{if(!V)return B.get();let e=await V.mount();return R.set(e),e},unmount:async()=>{if(!V)return B.get();let e=await V.unmount();return R.set(e),e},check:t=>fi(e,t,r),dispose(){oe=!0,ce?.(),ce=null,V=null,c.dispose()}};return ue(),{scope:c,...e.brand?{brand:e.brand}:{},toolbar:i,activeStageId$:h,activeSceneName$:g,viewportWidth$:y,viewportHeight$:b,inspectorOpen$:E,shellThemeMode$:D,shellTheme$:ee,pageTitle$:N,stageMetaMap$:j,activeSceneDescription$:P,activeSchema$:F,canvasStatus$:B,iframeSrc$:te,canvasUrl$:re,controlValues$:ne,globals$:T,api:be,selectStage:de,setViewport:he,setViewportWidth:e=>{v.set({width:e,height:b.get()})},setMeasuredViewport:(e,t)=>{let n=Math.round(e),r=Math.round(t),i=L.peek();(i.width!==n||i.height!==r)&&L.set({width:n,height:r})},commitViewport:H,setPatch:ge,setGlobal:pe,resetGlobal:me,getToolContext:ve,toggleMount:()=>{B.get().mounted?be.unmount():be.mount()},setShellThemeMode:e=>{D.set(e),ye()},openInspector:()=>E.set(!0),toggleInspector:()=>E.set(!E.get()),copyForAgent:()=>{let e=h.get(),n=e?t.byId.get(e):null,i=hi({baseHref:r.location.href,stageId:e,file:n?.file??null,sceneName:g.get(),tools:a,baselineGlobals:C.get(),width:y.get(),height:b.get(),schema:F.get(),status:B.get()}),o=r.navigator;o?.clipboard?.writeText&&o.clipboard.writeText(i).catch(()=>{})},startBackgroundDiscovery:()=>{let n=t.entries.filter(e=>!j.get().has(e.id));n.length!==0&&(async()=>{for(let t of n){if(oe||ae.has(t.id))continue;let{stages:n}=await di(e,t.id,T.get(),e.timeoutMs,r);if(oe||n.length===0)continue;let i=new Map(j.get());for(let e of n){if(ae.has(e.id))continue;let t=Li(e.scenes);i.set(e.id,{title:e.title,...e.description?{description:e.description}:{},scenes:e.scenes.map(e=>e.name),...t?{sceneDescriptions:t}:{}})}j.set(i)}})()}}}function zi(e){return J(t=>{let n=K(e.schema$,Object.keys),r=K(n,e=>e.length>0),i=(t,n)=>{let r=n.peek(),i=e.schema$.peek()[r],a=K(e.values$,e=>Object.hasOwn(e,r)?e[r]:i.initial);if(i.kind===`bool`){let n=Ne(K(a,Boolean),t=>e.onPatch({[r]:t}));return t.h(`label`,{className:`check-row`},Z(`span`,{className:`control-label`,title:r},r),t.h(`div`,{className:`check-control`},t.h(`input`,{type:`checkbox`,className:`switch`,setup:(e,t)=>t.use(nt(e,n))})))}if(i.kind===`select`){let n=Ne(K(a,e=>{let t=i.options.findIndex(t=>Object.is(t,e));return String(Math.max(t,0))}),t=>{let n=i.options[Number(t)];n!==void 0&&e.onPatch({[r]:n})});return t.h(`div`,{className:`control-row`},Z(`span`,{className:`control-label`,title:r},r),t.h(`div`,{className:`select-wrap`},t.h(`select`,{className:`select`,setup:(e,t)=>t.use(tt(e,n))},...i.options.map((e,t)=>Z(`option`,{value:String(t)},String(e)))),Z(`span`,{className:`select-chevron`},Z(`span`,{className:`st-icon i-lucide-chevron-down`,attrs:{"aria-hidden":`true`}}))))}if(i.kind===`number`){let n=K(a,String),o=t.h(`input`,{type:`number`,className:`input`,attrs:{min:i.min===void 0?null:String(i.min),max:i.max===void 0?null:String(i.max),step:i.step===void 0?null:String(i.step)},value:n,on:{input:t=>{let n=t.currentTarget.value.trim();if(n===``)return;let i=Number(n);Number.isFinite(i)&&e.onPatch({[r]:i})}}});if(i.min!==void 0&&i.max!==void 0){let a=t.h(`input`,{type:`range`,className:`input-range`,attrs:{min:String(i.min),max:String(i.max),step:i.step===void 0?null:String(i.step)},value:n,on:{input:t=>e.onPatch({[r]:Number(t.currentTarget.value)})}});return t.h(`div`,{className:`control-row`},Z(`span`,{className:`control-label`,title:r},r),t.h(`div`,{className:`range-group`},a,o))}return t.h(`div`,{className:`control-row`},Z(`span`,{className:`control-label`,title:r},r),o)}let o=Ne(K(a,String),t=>e.onPatch({[r]:t}));return t.h(`div`,{className:`control-row`},Z(`span`,{className:`control-label`,title:r},r),t.h(`input`,{type:`text`,className:`input`,setup:(e,t)=>t.use(tt(e,o))}))};return t.h(`section`,{className:`panel-section`},t.h(`div`,{className:`panel-header`},Z(`span`,{className:`panel-title`},`Controls`),t.h(Y(r,t=>t.h(`button`,{type:`button`,className:`btn btn-icon`,attrs:{"aria-label":`Reset`,title:`Reset controls`},on:{click:()=>e.onPatch(null)}},Z(`span`,{className:`st-icon i-lucide-rotate-ccw`,attrs:{"aria-hidden":`true`}}))))),t.h(Y(r,t=>t.h(`div`,{className:`controls-grid`},t.h(ht(n,t=>`${t}:${e.schema$.peek()[t].kind}`,i))),()=>Z(`p`,{className:`empty-note`},`No controls`))))})}function Bi(e){return J(t=>{let n=K(e.status$,e=>e.mounted),r=K(n,e=>e?`Unmount`:`Mount`),i=K(e.status$,e=>String(e.errors.length)),a=K(e.status$,e=>e.leakTracking??`pending`),o=K(e.status$,e=>e.leakCount===null?`—`:String(e.leakCount)),s=K(e.status$,e=>e.errors),c=K(e.status$,e=>e.leaks??[]);return t.h(`section`,{className:`panel-section`},t.h(`div`,{className:`panel-header`},Z(`span`,{className:`panel-title`},`Diagnostics`),t.h(`button`,{type:`button`,className:`btn btn-icon`,attrs:{"aria-label":r,title:K(n,e=>e?`Unmount scene to check leaks`:`Mount scene`)},on:{click:e.onToggleMount}},t.h(X(n,(e,t)=>Z(`span`,{className:t?`st-icon i-lucide-box`:`st-icon i-lucide-box-dashed`,attrs:{"aria-hidden":`true`}}))))),t.h(`div`,{className:`diag-meta`},t.h(`div`,{className:`diag-row`},Z(`span`,{className:`diag-row-label`},`Errors`),t.h(`span`,{className:`diag-row-value`},i)),t.h(`div`,{className:`diag-row`},Z(`span`,{className:`diag-row-label`},`Tracking`),t.h(`span`,{className:`diag-row-value`},a)),t.h(`div`,{className:`diag-row`},Z(`span`,{className:`diag-row-label`},`Leaks`),t.h(`span`,{className:`diag-row-value`},o))),t.h(ht(s,e=>`${e.source}:${e.message}:${e.stack??``}`,(e,t)=>e.h(`div`,{className:`diag-error`},e.h(`div`,K(t,e=>`[${e.source}] ${e.message}`)),e.h(Y(K(t,e=>!!e.stack),e=>e.h(`details`,Z(`summary`,`Stack`),e.h(`pre`,{className:`diag-stack`},K(t,e=>e.stack)))))))),t.h(ht(c,e=>`${e.kind}:${e.name??``}:${e.createdAt??``}`,(e,t)=>e.h(`div`,{className:`diag-error`},e.h(`div`,K(t,e=>{let t=e.name?`${e.name} (${e.kind})`:e.kind;return`size`in e?`${t} [size=${e.size}]`:t})),e.h(Y(K(t,e=>!!e.createdAt),e=>e.h(`details`,Z(`summary`,`createdAt`),e.h(`pre`,{className:`diag-stack`},K(t,e=>e.createdAt)))))))))})}function Vi({description$:e}){return J(t=>{let n=t.use(W(!1)),r=t.use(W(!1)),i=t.use(G(()=>r.get()||n.get())),a=t.h(`p`,{className:`scene-desc`,attrs:{"data-expanded":K(n,String)}},e),o=0,s=()=>{n.peek()||r.set(a.scrollHeight>a.clientHeight+1)},c=()=>{o||=requestAnimationFrame(()=>{o=0,s()})};t.use(()=>{o&&=(cancelAnimationFrame(o),0)});let l=new ResizeObserver(s);return l.observe(a),t.use(()=>l.disconnect()),t.use(e.subscribe(()=>{n.set(!1),c()},{sync:!0})),t.h(`section`,{className:`panel-section scene-notes`},a,t.h(Y(i,e=>e.h(`button`,{type:`button`,className:`scene-desc-toggle`,attrs:{"aria-expanded":K(n,String)},on:{click:()=>{let e=!n.peek();n.set(e),e||c()}}},K(n,e=>e?`Show less`:`Show more`)))))})}var Hi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <title>@embra/stage</title>
  <path fill="#FB4A1B" d="M12.01 67.9H87.99A42 42 0 0 1 12.01 67.9ZM23.09 17.75A42 42 0 0 1 31.35 12.37L68.5 59.5H36.5ZM9.09 59.5A42 42 0 0 1 16.49 24.68L27.68 59.5ZM39.62 9.3A42 42 0 0 1 90.91 59.5H79.2Z" />
</svg>
`,Ui=`Embra Stages`,Wi=[{mode:`system`,label:`System theme`,iconClass:`i-lucide-monitor`},{mode:`light`,label:`Light theme`,iconClass:`i-lucide-sun`},{mode:`dark`,label:`Dark theme`,iconClass:`i-lucide-moon`}];function Gi(e,t,n){let{entry:r,label:i,meta:a}=e,o=a.scenes,s=o.length>0;return{key:`stage:${r.id}`,data:{kind:`stage`,stageId:r.id,label:i,description:a.description,hasScenes:s,indentLevel:t},collapsible:s,collapsed:s&&r.id!==n,children:s?o.map((e,n)=>({key:`scene:${r.id}/${e}`,data:{kind:`scene`,stageId:r.id,sceneName:e,indentLevel:t,isFirst:n===0,isLast:n===o.length-1}})):void 0}}function Ki(e,t,n,r){let i=[];for(let n of e.stages)i.push(Gi(n,t,r));for(let n of e.folders.values())i.push(Ki(n,t+1,!1,r));return{key:`folder:${e.key}`,data:{kind:`folder`,name:e.name,indentLevel:t,isFirst:n},collapsible:!0,collapsed:!1,children:i}}function qi(e,t,n){let r=[],i=new Map;for(let n of e){let e=t.get(n.id);if(!e)continue;let a=!!e.title,o=(e.title||n.id).split(`/`).filter(Boolean),s=o.pop();if(o.length===0){r.push({entry:n,label:s,meta:e});continue}let c=i,l=``,u;for(let e of o){let t=e.toLowerCase();l=l?`${l}/${t}`:t;let n=c.get(t);n?a&&!n.hasTitleName&&(n.name=e,n.hasTitleName=!0):(n={key:l,name:e,hasTitleName:a,folders:new Map,stages:[]},c.set(t,n)),u=n,c=n.folders}u.stages.push({entry:n,label:s,meta:e})}let a=[];for(let e of r)a.push(Gi(e,0,n));let o=a.length===0;for(let e of i.values())a.push(Ki(e,0,o,n)),o=!1;return a}function Ji(e){let t=e.data;return t.kind===`folder`?t.indentLevel>0?30:t.isFirst?26:38:t.kind===`stage`?30:26+(t.isFirst?2:0)+(t.isLast?4:1)}function Yi(e){let t=e?.title??Ui,n=[];if(e?.logo!==null){let t=Z(`span`,{className:`brand-mark`,attrs:{"aria-hidden":`true`}});e?.logo===void 0?t.innerHTML=Hi:typeof e.logo==`string`?t.append(Z(`img`,{className:`brand-logo`,src:e.logo,alt:``})):typeof e.logo==`function`?t.append(e.logo()):t.append(e.logo),n.push(t)}return n.push(Z(`span`,{className:`brand-title`},t)),e?.href?Z(`a`,{className:`brand`,href:e.href},...n):Z(`div`,{className:`brand`},...n)}function Xi(e,t,n){let r=[];for(let i of e){let e=t.get(i.id);if(!e)continue;let a=e.title||i.id,o=a.split(`/`).filter(Boolean),s=o[o.length-1],c=o.slice(0,-1).join(` / `),l=o.join(` / `),u=s.toLowerCase().indexOf(n);(u!==-1||a.toLowerCase().includes(n))&&r.push({key:i.id,kind:`stage`,stageId:i.id,sceneName:null,label:s,path:c,query:n,rank:u===0?0:u>0?1:2});for(let t of e.scenes){let e=t.toLowerCase().indexOf(n);e!==-1&&r.push({key:`${i.id}/${t}`,kind:`scene`,stageId:i.id,sceneName:t,label:t,path:l,query:n,rank:e===0?0:1})}}return r.sort((e,t)=>e.rank-t.rank),r}function Zi(e){return X(e,(e,{text:t,query:n})=>{let r=document.createDocumentFragment(),i=t.toLowerCase(),a=n.length,o=0,s=i.indexOf(n,o);for(;s!==-1;)s>o&&r.append(t.slice(o,s)),r.append(Z(`mark`,{className:`search-mark`},t.slice(s,s+a))),o=s+a,s=i.indexOf(n,o);return o<t.length&&r.append(t.slice(o)),r})}function Qi(e){return J(t=>{let n=Yi(e.brand),r=Z(`span`,{className:`stage-credit-mark`,attrs:{"aria-hidden":`true`}});r.innerHTML=Hi;let i=t.use(W(!1)),a=t.use(Nn({openDelay:180,closeDelay:160,warmupTimeout:300})),o=K(e.filterQuery$,e=>e.trim().toLowerCase()),s=K(o,e=>e.length>0),c=K(e.filterQuery$,e=>e.length>0),l=K(e.metaMap$,t=>qi(e.entries,t,e.activeStageId$.peek())),u=K([o,e.metaMap$],(t,n)=>t?Xi(e.entries,n,t):[]),d=G(()=>s.get()?u.get().length>0?`results`:`empty`:`idle`),f=(t,n)=>{e.activeStageId$.peek()===t.stageId&&t.hasScenes?n():e.onSelectStage(t.stageId,null)},p=(t,n)=>{let r=t.data;r.kind===`folder`?n():r.kind===`stage`?f(r,n):e.onSelectStage(r.stageId,r.sceneName)},m=t.use(Zn({items$:l,itemHeight:Ji,selectionMode:`none`,paddingTop:6,paddingBottom:12,initialHeight:600,scrollbarSize:8,ariaLabel:`Stages`,className:`sidebar-tree`,getRowAttrs:e=>({"aria-label":e.data.kind===`stage`?e.data.label:void 0}),onActivate:(e,t)=>{t.type===`keydown`&&p(e,()=>m.toggle(e.key))},getTemplateId:e=>e.data.kind,templates:{folder:(e,{node$:t,toggle:n})=>{let r=K(t,e=>e.data);return e.h(`div`,{className:`tree-folder-row`,attrs:{"data-nested":K(r,e=>String(e.indentLevel>0)),"data-first":K(r,e=>String(e.isFirst)),"data-collapsed":K(t,e=>String(e.collapsed))},style:{paddingLeft:K(r,e=>e.indentLevel>0?`${e.indentLevel*12}px`:``)}},e.h(`div`,{className:`tree-folder-head`,on:{click:()=>n()}},e.h(`span`,{className:`tree-folder-label`},K(r,e=>e.name)),Z(`span`,{className:`tree-folder-chevron st-icon i-lucide-chevron-right`,attrs:{"aria-hidden":`true`}})))},stage:(t,{node$:n,index$:r,toggle:i})=>{let o=K(n,e=>e.data),s=K([o,e.activeStageId$],(e,t)=>t===e.stageId),c=K(n,e=>e.collapsible&&!e.collapsed),l=K(s,String),u=K(c,String),d=K(o,e=>e.label),p=K([o,r],(e,t)=>t>=0&&e.description?e.stageId:null);return t.h(`div`,{className:`tree-stage`,style:{paddingLeft:K(o,e=>e.indentLevel>0?`${e.indentLevel*12}px`:``)}},t.h(`div`,{className:`tree-stage-row`,attrs:{"data-active":l,"data-open":u}},t.h(`div`,{className:`tree-stage-btn`,attrs:{"data-active":l,"data-has-scenes":K(o,e=>String(e.hasScenes)),"data-open":u},on:{click:()=>f(o.peek(),i)}},Z(`span`,{className:`tree-stage-chevron st-icon i-lucide-chevron-right`,attrs:{"aria-hidden":`true`}}),Z(`span`,{className:`tree-stage-icon st-icon i-lucide-box`,attrs:{"aria-hidden":`true`}}),t.h(`span`,{className:`tree-stage-label`},d)),t.h(X(p,(e,t)=>t?e.h(`button`,{type:`button`,tabIndex:-1,className:`tree-stage-info`,attrs:{"aria-label":K(d,e=>`${e} description`)},setup:(e,t)=>{let n=t.use(zn(e,{content:e=>e.h(`p`,{className:`stage-info-desc`},K(o,e=>e.description)),side:`right`,align:`center`,offset:10,interactive:!0,group:a,className:`stage-info-tooltip`}));t.use($e(e,`data-open`,t.use(K(n.open$,String)))),t.use(q(e,`click`,e=>{e.stopPropagation(),n.open()}))}},Z(`span`,{className:`st-icon i-lucide-info`,attrs:{"aria-hidden":`true`}})):null))))},scene:(t,{node$:n})=>{let r=K(n,e=>e.data),i=K([r,e.activeStageId$,e.activeSceneName$],(e,t,n)=>t===e.stageId&&n===e.sceneName);return t.h(`div`,{className:`tree-scene-wrap`,attrs:{"data-first":K(r,e=>String(e.isFirst)),"data-last":K(r,e=>String(e.isLast))},style:{paddingLeft:K(r,e=>e.indentLevel>0?`${e.indentLevel*12}px`:``)}},t.h(`div`,{className:`tree-scene-rail`},t.h(`div`,{className:`tree-scene-btn`,attrs:{"data-active":K(i,String)},on:{click:()=>{let t=r.peek();e.onSelectStage(t.stageId,t.sceneName)}}},Z(`span`,{className:`tree-scene-icon st-icon i-lucide-bookmark`,attrs:{"aria-hidden":`true`}}),t.h(`span`,{className:`tree-scene-label`},K(r,e=>e.sceneName)))))}}}));t.use(e.activeStageId$.subscribe(e=>{let t=`stage:${e}`;m.model.reveal(t),m.expand(t),m.list.reveal(m.model.getIndex(t),`auto`)},{sync:!0,immediate:!1}));let h=(t,n)=>{let r=n.peek(),i=K(n,e=>({text:e.label,query:e.query})),a=K(n,e=>e.path?{text:e.path,query:e.query}:null),o=G(()=>{let t=n.get();return e.activeStageId$.get()===t.stageId?t.kind===`stage`||e.activeSceneName$.get()===t.sceneName:!1}),s=r.kind===`scene`?`i-lucide-bookmark`:`i-lucide-box`;return t.h(`button`,{type:`button`,className:`search-result-btn`,attrs:{"data-kind":r.kind,"data-active":K(o,String)},on:{click:()=>{let t=n.peek();e.onSelectStage(t.stageId,t.sceneName)}}},Z(`span`,{className:`search-result-icon st-icon ${s}`,attrs:{"aria-hidden":`true`}}),t.h(`span`,{className:`search-result-body`},t.h(`span`,{className:`search-result-label`},t.h(Zi(i))),t.h(Y(a,(e,t)=>e.h(`span`,{className:`search-result-path`},e.h(Zi(t)))))))},g=t.h(`div`,{className:`sidebar-settings-menu`,attrs:{popover:`auto`},on:{toggle:e=>{i.set(e.newState===`open`)}}},t.h(`div`,{className:`overflow-row`},Z(`span`,{className:`overflow-label`},`Theme`),t.h(`div`,{className:`segmented`,attrs:{role:`group`,"aria-label":`Shell theme`}},...Wi.map(n=>t.h(`button`,{type:`button`,className:`btn`,attrs:{title:n.label,"aria-label":n.label,"data-active":K(e.shellThemeMode$,e=>String(e===n.mode))},on:{click:()=>e.onSelectShellThemeMode(n.mode)}},Z(`span`,{className:`st-icon ${n.iconClass}`,attrs:{"aria-hidden":`true`}})))))),_=t.h(`footer`,{className:`sidebar-footer`}),v=K(i,String),y=t.h(`button`,{type:`button`,className:`btn btn-icon`,attrs:{title:`Settings`,"aria-label":`Settings`,"aria-haspopup":`true`,"aria-expanded":v,"data-active":v},on:{click:()=>{let e=y.getBoundingClientRect(),t=_.getBoundingClientRect(),n=y.ownerDocument.defaultView,r=n?n.innerHeight:0;if(g.style.left=`${Math.max(8,Math.round(t.left+12))}px`,g.style.bottom=`${Math.max(8,Math.round(r-e.top+6))}px`,g.style.width=`${Math.max(184,Math.round(t.width-24))}px`,typeof g.togglePopover==`function`)g.togglePopover();else{let e=!i.peek();g.toggleAttribute(`data-open`,e),i.set(e)}}}},Z(`span`,{className:`st-icon i-lucide-settings`,attrs:{"aria-hidden":`true`}}));_.append(Z(`a`,{className:`stage-credit`,href:`https://github.com/embrajs/stage`,attrs:{target:`_blank`,rel:`noopener noreferrer`}},r,Z(`span`,`embrajs/stage`)),y,g);let b=t.h(`input`,{type:`search`,className:`filter-input`,placeholder:`Filter stages...`,attrs:{"aria-label":`Filter stages`},on:{keydown:t=>{t.key===`Escape`&&e.filterQuery$.peek()&&(t.preventDefault(),e.filterQuery$.set(``))}},setup:(t,n)=>n.use(tt(t,e.filterQuery$))});return t.h(`aside`,{className:`sidebar`},n,t.h(`div`,{className:`sidebar-search`},Z(`span`,{className:`search-icon`},Z(`span`,{className:`st-icon i-lucide-search`,attrs:{"aria-hidden":`true`}})),b,t.h(Y(c,t=>t.h(`button`,{type:`button`,className:`search-clear`,attrs:{"aria-label":`Clear filter`,title:`Clear filter`},on:{click:()=>{e.filterQuery$.set(``),b.focus()}}},Z(`span`,{className:`st-icon i-lucide-x`,attrs:{"aria-hidden":`true`}}))))),t.h(`nav`,{className:`tree`},t.h(`div`,{className:`tree-list`,hidden:s},m.el),t.h(X(d,(e,t)=>t===`results`?e.h(`div`,{className:`search-results`},e.h(ht(u,e=>e.key,h))):t===`empty`?Z(`p`,{className:`tree-empty`},`No matching stages`):null))),_)})}var $i=new Set,ea={center:0,start:1,end:2};function ta(e,t){if(e.priority!==t.priority)return t.priority-e.priority;let n=ea[e.slot]-ea[t.slot];return n===0?e.index-t.index:n}function na(e,t,n,r,i,a){let o=0,s=0,c=-1,l=0;for(let a of e){if(a.slot!==t||!n.has(a.index))continue;let e=r?a.compactWidth:a.normalWidth;a.group===c?(l+=1,o+=i+e):(c=a.group,s+=1,l=1,o+=e)}return s>1&&(o+=(s-1)*(a+i*2)),l>0?o:0}function ra(e,t,n,r,i,a){let{itemGap:o,slotGap:s,sepWidth:c,overflowButtonWidth:l}=a,u=na(e,`start`,t,n,o,c),d=na(e,`center`,t,n,o,c),f=na(e,`end`,t,n,o,c),p=r;return(f>0||i)&&(p+=c+o*2),f>0&&(p+=f),i&&(p+=l+(f>0?o:0)),u+d+p+s*2}function ia(e){let{availableWidth:t,items:n,coreFullWidth:r,coreCompactWidth:i}=e;if(t<=0)return{compact:!1,overflowed:$i};let a=new Set;for(let e of n)a.add(e.index);if(ra(n,a,!1,r,!1,e)<=t)return{compact:!1,overflowed:$i};if(ra(n,a,!0,i,!1,e)<=t)return{compact:!0,overflowed:$i};let o=new Set,s=[...n].sort(ta);for(let r of s)o.add(r.index),ra(n,o,!0,i,o.size<n.length,e)>t&&o.delete(r.index);let c=new Set;for(let e of n)o.has(e.index)||c.add(e.index);return{compact:!0,overflowed:c}}var aa=4,oa=8,sa=9,ca=28;function la(e){if(typeof e.hidePopover==`function`)try{e.hidePopover()}catch{}else e.removeAttribute(`data-open`)}function ua(e){return J(t=>{let n=t.use(W(!1)),r=t.use(W(0)),i=t.use(W(!1)),a=K(e.status$,e=>e.errors.length>0?{tone:`fail`,label:`${e.errors.length} err`}:e.leakTracking===`active`&&e.leakCount!==null&&e.leakCount>0?{tone:`fail`,label:`${e.leakCount} leaks`}:!e.mounted&&e.leakTracking!==null?e.leakTracking===`active`&&e.leakCount===0?{tone:`pass`,label:`0 leaks`}:{tone:`neutral`,label:`unmounted`}:null),o=K(a,e=>e===null),s=K(a,e=>e?.tone??`neutral`),c=K(a,e=>e?.label??``),l=K(e.copied$,e=>e?`Copied`:`Copy for Agent`),u=[],d={start:[],center:[],end:[]},f=[],p=(r,i)=>{let a=hr(i),o=[],s=0;for(let i of a){let a=[],c=Z(`div`,{className:`toolbar-group`});for(let o of i){let i=o.render(e.getToolContext(o,n));if(!i)continue;let l=t.h(`div`,{className:`toolbar-item`,attrs:{"data-tool-id":o.id}},Ge(i)?t.h(i):i),d=Z(`div`,{className:`overflow-control`}),p=Z(`div`,{className:`overflow-row`,hidden:!0},Z(`span`,{className:`overflow-label`},o.label??o.id),d),m={index:u.length,slot:r,group:s,priority:o.priority??0,el:l,groupEl:c,popoverRowEl:p,popoverControlEl:d,normalWidth:0,compactWidth:0};u.push(m),a.push(m),c.appendChild(l),f.push(p)}if(a.length===0)continue;let l=d[r].length>0?Z(`span`,{className:`toolbar-sep`}):null;l&&o.push(l),o.push(c),d[r].push({groupEl:c,sepEl:l,items:a}),s+=1}return o},m=p(`start`,e.toolbar?.start),h=p(`center`,e.toolbar?.center),g=p(`end`,e.toolbar?.end),_=t.h(`div`,{className:`toolbar-overflow-menu`,attrs:{popover:`auto`,role:`menu`,"aria-label":`More tools`},setup:(e,t)=>{t.use(q(e,`toggle`,e=>{i.set(e.newState===`open`)}))}},...f),v=K(i,String),y=t.h(`button`,{type:`button`,className:`btn btn-icon`,hidden:K(r,e=>e===0),attrs:{"aria-label":`More tools`,title:`More tools`,"aria-haspopup":`menu`,"aria-expanded":v,"data-active":v},on:{click:()=>{let e=y.getBoundingClientRect(),t=y.ownerDocument.defaultView,n=t?t.innerWidth:1024;if(_.style.top=`${Math.round(e.bottom+4)}px`,_.style.right=`${Math.max(8,Math.round(n-e.right))}px`,typeof _.togglePopover==`function`)_.togglePopover();else{let e=!i.peek();_.toggleAttribute(`data-open`,e),i.set(e)}}}},Z(`span`,{className:`st-icon i-lucide-ellipsis`,attrs:{"aria-hidden":`true`}})),b=Z(`span`,{className:`toolbar-sep`,hidden:g.length===0}),x=t.h(`div`,{className:`toolbar-core`},t.h(`button`,{type:`button`,className:`status-pill`,hidden:o,attrs:{"data-tone":s,title:`Open diagnostics`,"aria-label":K(a,e=>e?`Diagnostics: ${e.label}`:null)},on:{click:e.onOpenInspector}},t.h(`span`,{className:`status-dot`,attrs:{"data-tone":s}}),t.h(`span`,c)),t.h(`div`,{className:`toolbar-group`},t.h(`a`,{className:`btn btn-icon`,attrs:{href:e.canvasUrl$,target:`_blank`,rel:`noopener`,title:`Open isolated Canvas`,"aria-label":`Open isolated Canvas`}},Z(`span`,{className:`st-icon i-lucide-arrow-up-right`,attrs:{"aria-hidden":`true`}})),t.h(`button`,{type:`button`,className:`btn btn-icon`,attrs:{title:l,"aria-label":l},on:{click:e.onCopy}},t.h(X(e.copied$,(e,t)=>Z(`span`,{className:t?`st-icon i-lucide-check`:`st-icon i-lucide-copy`,attrs:{"aria-hidden":`true`}}))))),Z(`span`,{className:`toolbar-sep`}),t.h(`button`,{type:`button`,className:`btn btn-icon`,attrs:{"aria-label":`Toggle inspector`,title:`Toggle inspector`,"data-active":K(e.inspectorOpen$,String)},on:{click:e.onToggleInspector}},Z(`span`,{className:`st-icon i-lucide-panel-right`,attrs:{"aria-hidden":`true`}}))),S=0,C=!1,w=0,T=e=>{let t=Math.ceil(x.getBoundingClientRect().width);t>0&&(S=t);for(let t of u){if(t.el.parentNode!==t.groupEl)continue;let n=Math.ceil(t.el.getBoundingClientRect().width);n<=0||(e?t.compactWidth=n:t.normalWidth=n)}},E=()=>u.map(e=>({index:e.index,slot:e.slot,group:e.group,priority:e.priority,normalWidth:e.normalWidth,compactWidth:e.compactWidth>0?e.compactWidth:e.normalWidth})),D=e=>{if(e<=0)return;w=e,T(n.peek());let t=()=>({availableWidth:e,items:E(),coreFullWidth:S,coreCompactWidth:S,overflowButtonWidth:ca,itemGap:aa,slotGap:oa,sepWidth:sa}),a=ia(t());a.compact&&!C&&(n.set(!0),je(),T(!0),C=!0,a=ia(t())),n.set(a.compact),r.set(a.overflowed.size);for(let e of u)a.overflowed.has(e.index)?(e.el.parentNode!==e.popoverControlEl&&e.popoverControlEl.appendChild(e.el),e.popoverRowEl.hidden=!1):(e.groupEl.appendChild(e.el),e.popoverRowEl.hidden=!0);for(let e of[`start`,`center`,`end`]){let t=0;for(let n of d[e]){let e=n.items.some(e=>!a.overflowed.has(e.index));n.groupEl.hidden=!e,n.sepEl&&(n.sepEl.hidden=!e||t===0),e&&(t+=1)}}let o=d.end.some(e=>!e.groupEl.hidden);b.hidden=!o&&a.overflowed.size===0,a.overflowed.size===0&&i.peek()&&(la(_),i.set(!1))},O=K([o,c],(e,t)=>`${e}:${t}`);return t.use(O.subscribe(()=>{w>0&&D(w)},{immediate:!1})),t.h(`header`,{className:`toolbar`,setup:(e,t)=>{t.use(_t(e,e=>{D(Math.floor(e.contentRect.width))}))}},t.h(`div`,{className:`toolbar-slot toolbar-slot-start`},...m),t.h(`div`,{className:`toolbar-slot toolbar-slot-center`},...h),t.h(`div`,{className:`toolbar-slot toolbar-slot-end`},...g,y,b,x),_)})}function da({entries:e,store:t}){return J(n=>{let r=n.use(W(``)),i=n.use(W(!1)),a=n.use(W(!1)),o=n.use(N()),s=n.h(`iframe`,{className:`canvas-frame`,title:`Stage Canvas`,attrs:{src:t.iframeSrc$,"data-dragging":K(i,String)},style:{width:K(t.viewportWidth$,e=>e===null?`100%`:`${e}px`),height:K(t.viewportHeight$,e=>e===null?`100%`:`${e}px`)},setup:(e,n)=>{n.use(_t(e,e=>{t.setMeasuredViewport(e.contentRect.width,e.contentRect.height)}))}}),c=n.h(`div`,{className:`resize-handle`,title:`Drag to resize width`,setup:(e,n)=>{let r=0,a=0;n.use(vt(e,{onStart(e){e.preventDefault(),r=e.clientX,a=s.getBoundingClientRect().width||t.viewportWidth$.get()||768,i.set(!0)},onMove(e){let n=Math.max(200,Math.round(a+(e.clientX-r)));t.setViewportWidth(n)},onEnd(){i.set(!1),t.commitViewport()}}))}});return n.h(`div`,{className:`shell`,attrs:{"data-shell-theme":t.shellTheme$,"data-inspector":K(t.inspectorOpen$,e=>e?`open`:`closed`)}},n.h(Qi({brand:t.brand,entries:e,metaMap$:t.stageMetaMap$,activeStageId$:t.activeStageId$,activeSceneName$:t.activeSceneName$,filterQuery$:r,shellThemeMode$:t.shellThemeMode$,onSelectStage:t.selectStage,onSelectShellThemeMode:t.setShellThemeMode})),n.h(ua({toolbar:t.toolbar,getToolContext:t.getToolContext,status$:t.canvasStatus$,inspectorOpen$:t.inspectorOpen$,copied$:a,canvasUrl$:t.canvasUrl$,onCopy:()=>{t.copyForAgent(),a.set(!0),o.use(P(()=>a.set(!1),1200))},onOpenInspector:t.openInspector,onToggleInspector:t.toggleInspector})),n.h(`main`,{className:`canvas-area`,attrs:{"data-full":K(t.viewportWidth$,e=>String(e===null))}},n.h(`div`,{className:`frame-shell`},s,c)),n.h(`aside`,{className:`inspector`},n.h(Y(t.activeSceneDescription$,(e,t)=>e.h(Vi({description$:t})))),n.h(zi({schema$:t.activeSchema$,values$:t.controlValues$,onPatch:e=>{t.setPatch(e)}})),n.h(Bi({status$:t.canvasStatus$,onToggleMount:t.toggleMount}))))})}var fa=`
/* @embra/ui mechanical base layer (zero visual opinion, safe for custom design systems & Shadow DOM).
 * Never imported by JS — opt in via \`import "@embra/ui/base.css"\` (already included in \`@embra/ui/styles.css\`). */

@layer embra-ui {
  /* Strip browser UA defaults on native popover & dialog surfaces */
  :where(.embra-overlay[popover]) {
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    overflow: visible;
  }

  :where(dialog.embra-dialog) {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
  }

  /* Keep hidden elements hidden even when utility classes set display */
  :where(
    [data-embra-overlay],
    [data-embra-list],
    [data-embra-scroll-area],
    [data-embra-split-view],
    [data-embra-resizable],
    [data-embra-scrollbar],
    [data-embra-sash],
    .embra-btn,
    .embra-input,
    .embra-select,
    .embra-checkbox,
    .embra-switch,
    .embra-radio,
    .embra-badge,
    .embra-panel,
    .embra-dialog
  )[hidden]:not([hidden="until-found"]) {
    /* biome-ignore lint/complexity/noImportantStyles: keep [hidden] effective even when higher layers set display */
    display: none !important;
  }

  /* Suppress native WebKit scrollbars on ScrollArea / VirtualList viewports */
  .embra-scroll-viewport::-webkit-scrollbar,
  .embra-list-viewport::-webkit-scrollbar {
    display: none;
  }

  /* Overridable baseline stacking & scrollbar thumb inset */
  .embra-scrollbar {
    z-index: 10;
  }

  .embra-scrollbar[data-orientation="vertical"] > .embra-scrollbar-thumb {
    left: 2px;
    right: 2px;
  }

  .embra-scrollbar[data-orientation="horizontal"] > .embra-scrollbar-thumb {
    top: 2px;
    bottom: 2px;
  }

  .embra-sash {
    z-index: 20;
  }

  .embra-overlay {
    z-index: 9999;
    overflow: visible;
  }

  /* Theme-inheriting Tooltip 4-side arrow geometry (inert when showArrow is false) */
  .embra-tooltip-body {
    position: relative;
    z-index: 1;
  }

  .embra-tooltip-arrow {
    position: absolute;
    box-sizing: border-box;
    width: var(--embra-tooltip-arrow-size, 8px);
    height: var(--embra-tooltip-arrow-size, 8px);
    background: inherit;
    border: inherit;
    pointer-events: none;
    z-index: 0;
  }

  .embra-overlay[data-side="top"] > .embra-tooltip-arrow {
    bottom: calc(-1 * var(--embra-border-width, 1px));
    left: clamp(
      min(calc(var(--embra-radius-sm, 6px) + 5px), 50%),
      calc(var(--embra-arrow-offset, 50%) - var(--embra-border-width, 1px)),
      max(50%, calc(100% - var(--embra-radius-sm, 6px) - 5px))
    );
    transform: translate(-50%, 50%) rotate(45deg);
    border-top: none;
    border-left: none;
  }

  .embra-overlay[data-side="bottom"] > .embra-tooltip-arrow {
    top: calc(-1 * var(--embra-border-width, 1px));
    left: clamp(
      min(calc(var(--embra-radius-sm, 6px) + 5px), 50%),
      calc(var(--embra-arrow-offset, 50%) - var(--embra-border-width, 1px)),
      max(50%, calc(100% - var(--embra-radius-sm, 6px) - 5px))
    );
    transform: translate(-50%, -50%) rotate(45deg);
    border-bottom: none;
    border-right: none;
  }

  .embra-overlay[data-side="left"] > .embra-tooltip-arrow {
    right: calc(-1 * var(--embra-border-width, 1px));
    top: clamp(
      min(calc(var(--embra-radius-sm, 6px) + 5px), 50%),
      calc(var(--embra-arrow-offset, 50%) - var(--embra-border-width, 1px)),
      max(50%, calc(100% - var(--embra-radius-sm, 6px) - 5px))
    );
    transform: translate(50%, -50%) rotate(45deg);
    border-bottom: none;
    border-left: none;
  }

  .embra-overlay[data-side="right"] > .embra-tooltip-arrow {
    left: calc(-1 * var(--embra-border-width, 1px));
    top: clamp(
      min(calc(var(--embra-radius-sm, 6px) + 5px), 50%),
      calc(var(--embra-arrow-offset, 50%) - var(--embra-border-width, 1px)),
      max(50%, calc(100% - var(--embra-radius-sm, 6px) - 5px))
    );
    transform: translate(-50%, -50%) rotate(45deg);
    border-top: none;
    border-right: none;
  }
}

:host,
[data-shell-theme="light"] {
  /* Radix Colors Pure Gray 12-Step (Light) */
  --gray-1: #fcfcfc;
  --gray-2: #f9f9f9;
  --gray-3: #f0f0f0;
  --gray-4: #e8e8e8;
  --gray-5: #e0e0e0;
  --gray-6: #d9d9d9;
  --gray-7: #cecece;
  --gray-8: #bbbbbb;
  --gray-9: #8d8d8d;
  --gray-10: #838383;
  --gray-11: #646464;
  --gray-12: #202020;

  --st-bg: var(--gray-1);
  --st-surface: var(--gray-2);
  --st-surface-elevated: #ffffff;
  --st-menu-bg: #ffffff;
  --st-menu-hover: var(--gray-3);
  --st-menu-shadow: 0 4px 16px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04);
  --st-fill: var(--gray-3);
  --st-fill-hover: var(--gray-4);
  --st-well: var(--gray-3);
  --st-border: var(--gray-6);
  --st-border-strong: var(--gray-8);
  --st-text: var(--gray-12);
  --st-text-secondary: var(--gray-11);
  --st-text-muted: var(--gray-10);
  --st-accent: #fb4a1b;
  --st-accent-subtle: rgba(251, 74, 27, 0.08);
  --st-pass: #16a34a;
  --st-error-bg: rgba(251, 74, 27, 0.06);
  --st-error-border: rgba(251, 74, 27, 0.24);
  --st-error-text: #9a2b14;
  --st-scrollbar-thumb: rgba(32, 32, 32, 0.2);
  --st-scrollbar-thumb-hover: rgba(32, 32, 32, 0.36);
  --st-scrollbar-thumb-active: rgba(32, 32, 32, 0.5);
  --st-scroll-shadow: rgba(0, 0, 0, 0.08);
  color-scheme: light;
}

:host([data-shell-theme="dark"]),
[data-shell-theme="dark"] {
  /* Radix Colors Pure Gray 12-Step (Dark) */
  --gray-1: #111111;
  --gray-2: #191919;
  --gray-3: #222222;
  --gray-4: #2a2a2a;
  --gray-5: #313131;
  --gray-6: #3a3a3a;
  --gray-7: #484848;
  --gray-8: #606060;
  --gray-9: #6e6e6e;
  --gray-10: #7b7b7b;
  --gray-11: #b4b4b4;
  --gray-12: #eeeeee;

  --st-bg: var(--gray-1);
  --st-surface: var(--gray-2);
  --st-surface-elevated: var(--gray-4);
  --st-menu-bg: var(--gray-3);
  --st-menu-hover: var(--gray-5);
  --st-menu-shadow: 0 8px 24px rgba(0, 0, 0, 0.48), 0 1px 4px rgba(0, 0, 0, 0.24);
  --st-fill: var(--gray-3);
  --st-fill-hover: var(--gray-4);
  --st-well: var(--gray-1);
  --st-border: var(--gray-6);
  --st-border-strong: var(--gray-8);
  --st-text: var(--gray-12);
  --st-text-secondary: var(--gray-11);
  --st-text-muted: var(--gray-10);
  --st-accent: #fb4a1b;
  --st-accent-subtle: rgba(251, 74, 27, 0.14);
  --st-pass: #22c55e;
  --st-error-bg: rgba(251, 74, 27, 0.10);
  --st-error-border: rgba(251, 74, 27, 0.30);
  --st-error-text: #ffb8a8;
  --st-scrollbar-thumb: rgba(238, 238, 238, 0.18);
  --st-scrollbar-thumb-hover: rgba(238, 238, 238, 0.34);
  --st-scrollbar-thumb-active: rgba(238, 238, 238, 0.48);
  --st-scroll-shadow: rgba(0, 0, 0, 0.42);
  color-scheme: dark;
}

:host {
  all: initial;
  display: block;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;

  /* Radix 4px Spacing Scale */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;

  /* Concentric Radii */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-full: 9999px;
}

*, *::before, *::after {
  box-sizing: border-box;
}

[hidden] {
  display: none !important;
}

.shell,
.shell-preview {
  color: var(--st-text);
  background: var(--st-bg);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
  line-height: 18px;
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
}

.shell {
  display: grid;
  grid-template-columns: 224px minmax(0, 1fr) var(--inspector-width, 268px);
  grid-template-rows: 40px minmax(0, 1fr);
  width: 100%;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
}

.shell[data-inspector="closed"] {
  --inspector-width: 0px;
}

.shell-preview {
  width: 100%;
  height: 100%;
}

button:focus-visible,
select:focus-visible,
input:focus-visible,
summary:focus-visible,
a:focus-visible {
  outline: 1.5px solid var(--st-border-strong);
  outline-offset: -1px;
}

/* Icons */
.i-lucide-arrow-left-right{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M8 3L4 7l4 4M4 7h16m-4 14l4-4l-4-4m4 4H4'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-arrow-up-right{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M7 7h10v10M7 17L17 7'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-ban{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'%2F%3E%3Cpath d='M4.929 4.929L19.07 19.071'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-bookmark{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-box{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z'%2F%3E%3Cpath d='m3.3 7l8.7 5l8.7-5M12 22V12'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-box-dashed{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M12 12v3m0 7v-3m6.268-.268l1.732-1a2 2 0 0 0 1-1.733V14m-.3-7L18 8.552M21 10V8a2 2 0 0 0-1-1.73l-1.732-1M3 10V8a2 2 0 0 1 1-1.73l1.732-1M3.3 7L6 8.552m-.268 10.18l-1.732-1A2 2 0 0 1 3 16v-2m6.268 6.732l1.732 1a2 2 0 0 0 2-.002l1.732-.998M9.268 3.27l1.732-1a2 2 0 0 1 2 0l1.732 1m-5.264 7.27l2.533 1.462l2.533-1.463'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-check{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M20 6L9 17l-5-5'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-chevron-down{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m6 9l6 6l6-6'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-chevron-right{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m9 18l6-6l-6-6'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-copy{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Crect width='14' height='14' x='8' y='8' rx='2' ry='2'%2F%3E%3Cpath d='M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-eclipse{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'%2F%3E%3Cpath d='M12 2a7 7 0 1 0 10 10'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-ellipsis{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='1'%2F%3E%3Ccircle cx='19' cy='12' r='1'%2F%3E%3Ccircle cx='5' cy='12' r='1'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-globe{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'%2F%3E%3Cpath d='M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20M2 12h20'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-grid-2x2{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M12 3v18m-9-9h18'%2F%3E%3Crect width='18' height='18' x='3' y='3' rx='2'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-info{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='10'%2F%3E%3Cpath d='M12 16v-4m0-4h.01'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-monitor{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Crect width='20' height='14' x='2' y='3' rx='2'%2F%3E%3Cpath d='M8 21h8m-4-4v4'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-moon{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-palette{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M12 22a1 1 0 0 1 0-20a10 9 0 0 1 10 9a5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z'%2F%3E%3Ccircle cx='13.5' cy='6.5' r='.5' fill='currentColor'%2F%3E%3Ccircle cx='17.5' cy='10.5' r='.5' fill='currentColor'%2F%3E%3Ccircle cx='6.5' cy='12.5' r='.5' fill='currentColor'%2F%3E%3Ccircle cx='8.5' cy='7.5' r='.5' fill='currentColor'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-panel-right{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Crect width='18' height='18' x='3' y='3' rx='2'%2F%3E%3Cpath d='M15 3v18'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-rotate-ccw{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M3 12a9 9 0 1 0 9-9a9.75 9.75 0 0 0-6.74 2.74L3 8'%2F%3E%3Cpath d='M3 3v5h5'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-search{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='m21 21l-4.34-4.34'%2F%3E%3Ccircle cx='11' cy='11' r='8'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-settings{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915'%2F%3E%3Ccircle cx='12' cy='12' r='3'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-sun{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='4'%2F%3E%3Cpath d='M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-swatch-book{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cg fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2'%3E%3Cpath d='M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z'%2F%3E%3Cpath d='M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7m0-4h.01'%2F%3E%3Cpath d='m11 8l2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8'%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}.i-lucide-x{--un-icon:url("data:image/svg+xml;utf8,%3Csvg viewBox='0 0 24 24' width='1em' height='1em' xmlns='http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg' %3E%3Cpath fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M18 6L6 18M6 6l12 12'%2F%3E%3C%2Fsvg%3E");-webkit-mask:var(--un-icon) no-repeat;mask:var(--un-icon) no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;background-color:currentColor;color:inherit;width:1em;height:1em;}

.st-icon {
  display: inline-block;
  font-size: 14px;
  line-height: 1;
  flex-shrink: 0;
}

.st-icon-raw {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.st-icon-raw svg,
.st-icon-img {
  width: 14px;
  height: 14px;
  display: block;
  object-fit: contain;
  flex-shrink: 0;
}

/* Sidebar */
.sidebar {
  grid-column: 1;
  grid-row: 1 / 3;
  display: flex;
  flex-direction: column;
  background: var(--st-surface);
  overflow: hidden;
  min-width: 0;
  height: 100%;
}

.shell > .sidebar {
  border-right: 1px solid var(--st-border);
}

.brand {
  height: 40px;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0 var(--space-3);
  font-weight: 500;
  font-size: 13px;
  line-height: 18px;
  letter-spacing: -0.01em;
  color: var(--st-text);
  text-decoration: none;
  min-width: 0;
  flex-shrink: 0;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.brand-mark svg,
.brand-logo,
.brand svg {
  width: 16px;
  height: 16px;
  object-fit: contain;
  display: block;
  flex-shrink: 0;
}

.brand-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.sidebar-search {
  position: relative;
  margin: 2px var(--space-3) var(--space-2);
  flex-shrink: 0;
}

.search-icon {
  position: absolute;
  left: var(--space-2);
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;
  color: var(--st-text-muted);
  pointer-events: none;
}

.search-icon .st-icon {
  font-size: 13px;
}

.filter-input {
  width: 100%;
  height: 28px;
  padding: 0 26px 0 28px;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: var(--st-fill);
  color: var(--st-text);
  font: inherit;
  font-size: 12.5px;
  line-height: 16px;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.search-clear {
  position: absolute;
  right: 5px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--st-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 100ms ease, color 100ms ease;
}

.search-clear:hover {
  background: var(--st-fill-hover);
  color: var(--st-text);
}

.search-clear .st-icon {
  font-size: 12px;
}

.filter-input::placeholder {
  color: var(--st-text-muted);
}

.filter-input:focus {
  outline: none;
  background: var(--st-surface-elevated);
  border-color: var(--st-border-strong);
}

.filter-input::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

.tree {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.tree-list {
  flex: 1;
  min-height: 0;
}

.sidebar-tree .embra-scrollbar {
  transition: opacity 150ms ease;
}

.sidebar-tree .embra-scrollbar-thumb {
  border-radius: var(--radius-full);
  background: var(--st-scrollbar-thumb);
  transition: background-color 120ms ease;
}

.sidebar-tree .embra-scrollbar:hover .embra-scrollbar-thumb {
  background: var(--st-scrollbar-thumb-hover);
}

.sidebar-tree .embra-scrollbar[data-dragging="true"] .embra-scrollbar-thumb {
  background: var(--st-scrollbar-thumb-active);
}

.sidebar-tree::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 6px;
  pointer-events: none;
  opacity: 0;
  z-index: 5;
  background: linear-gradient(to bottom, var(--st-scroll-shadow), transparent);
  transition: opacity 120ms ease;
}

.sidebar-tree[data-overflow-top="true"]::before {
  opacity: 1;
}

.sidebar-tree .embra-list-row {
  padding: 0 var(--space-3);
  user-select: none;
}

.sidebar-tree:focus-visible .embra-list-row[data-focused="true"] .tree-folder-head,
.sidebar-tree:focus-visible .embra-list-row[data-focused="true"] .tree-stage-row,
.sidebar-tree:focus-visible .embra-list-row[data-focused="true"] .tree-scene-btn {
  outline: 1.5px solid var(--st-border-strong);
  outline-offset: -1.5px;
}

.tree-folder-row {
  width: 100%;
  height: 100%;
  padding-top: 14px;
  padding-bottom: 2px;
}

.tree-folder-row[data-first="true"] {
  padding-top: 2px;
}

.tree-folder-row[data-nested="true"] {
  padding-top: 6px;
}

.tree-folder-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-1);
  cursor: pointer;
  height: 22px;
  padding: 0 6px;
  border-radius: var(--radius-sm);
  color: var(--gray-9);
  font-size: 10.5px;
  line-height: 16px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  user-select: none;
  transition: color 100ms ease;
}

.tree-folder-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.tree-folder-chevron {
  font-size: 12px;
  color: var(--gray-9);
  opacity: 0;
  transform: rotate(90deg);
  transition: transform 120ms ease, opacity 120ms ease;
}

.tree-folder-head:hover .tree-folder-chevron,
.sidebar-tree:focus-visible .embra-list-row[data-focused="true"] .tree-folder-chevron {
  opacity: 0.8;
}

.tree-folder-row[data-collapsed="true"] .tree-folder-chevron {
  opacity: 0.8;
  transform: rotate(0deg);
}

.tree-folder-head:hover {
  color: var(--st-text-secondary);
}

.tree-stage {
  width: 100%;
  height: 100%;
  padding: 1px 0;
}

.tree-stage-row {
  display: flex;
  align-items: center;
  height: 28px;
  border-radius: var(--radius-sm);
  transition: background-color 100ms ease;
}

.tree-stage-row:hover {
  background: var(--st-fill);
}

.tree-stage-row[data-active="true"][data-open="false"] {
  background: var(--st-fill-hover);
}

.tree-stage-btn {
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 6px;
  border-radius: var(--radius-sm);
  background: transparent;
  color: color-mix(in srgb, var(--st-text) 82%, var(--st-surface));
  font: inherit;
  font-size: 13px;
  line-height: 18px;
  font-weight: 450;
  letter-spacing: -0.01em;
  text-align: left;
  cursor: pointer;
  transition: color 100ms ease;
}

.tree-stage-row:hover .tree-stage-btn {
  color: var(--st-text);
}

.tree-stage-btn[data-active="true"] {
  color: var(--st-text);
  font-weight: 550;
}

.tree-stage-info {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-right: 4px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--st-text-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 100ms ease, background-color 100ms ease, color 100ms ease;
}

.tree-stage-info .st-icon {
  font-size: 12px;
}

.tree-stage-row[data-active="true"] .tree-stage-info {
  opacity: 0.45;
}

.tree-stage-row:hover .tree-stage-info,
.tree-stage-row:focus-within .tree-stage-info,
.sidebar-tree:focus-visible .embra-list-row[data-focused="true"] .tree-stage-info {
  opacity: 0.65;
}

.tree-stage-info:hover,
.tree-stage-info:focus-visible,
.tree-stage-info[data-open="true"] {
  opacity: 1;
  background: var(--st-fill-hover);
  color: var(--st-text);
}

.tree-stage-chevron {
  width: 11px;
  height: 11px;
  font-size: 11px;
  color: var(--gray-8);
  transition: transform 120ms ease, color 100ms ease, opacity 120ms ease;
}

.tree-stage-btn[data-has-scenes="false"] .tree-stage-chevron {
  opacity: 0;
}

.tree-stage-btn[data-has-scenes="true"][data-open="true"] .tree-stage-chevron {
  transform: rotate(90deg);
  color: var(--gray-9);
}

.tree-stage-row:hover .tree-stage-chevron {
  color: var(--st-text-muted);
}

.tree-stage-icon {
  width: 14px;
  height: 14px;
  font-size: 13.5px;
  color: var(--gray-9);
  transition: color 100ms ease;
}

.tree-stage-row:hover .tree-stage-icon {
  color: var(--st-text-secondary);
}

.tree-stage-btn[data-active="true"] .tree-stage-icon {
  color: var(--st-text);
}

.tree-stage-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1;
}

/* Stage description tooltip (@embra/ui Tooltip, arrow geometry from @embra/ui/base.css) */
.embra-overlay.stage-info-tooltip {
  --embra-radius-sm: var(--radius-md);
  padding: 8px 11px;
  width: max-content;
  max-width: min(280px, var(--embra-overlay-max-width, 280px));
  background: var(--st-menu-bg);
  color: var(--st-text);
  border: 1px solid var(--st-border);
  border-radius: var(--radius-md);
  box-shadow: var(--st-menu-shadow);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 12px;
  line-height: 18px;
}

.stage-info-desc {
  margin: 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--st-text-secondary);
  white-space: pre-wrap;
  word-break: break-word;
  max-height: min(320px, var(--embra-overlay-max-height, 320px));
  overflow-y: auto;
}

.tree-scene-wrap {
  width: 100%;
  height: 100%;
}

.tree-scene-wrap[data-first="true"] {
  padding-top: 2px;
}

.tree-scene-wrap[data-last="true"] {
  padding-bottom: 4px;
}

.tree-scene-rail {
  height: 100%;
  margin-left: 11px;
  padding-left: 10px;
  padding-bottom: 1px;
  border-left: 1px solid var(--gray-5);
}

.tree-scene-wrap[data-last="true"] > .tree-scene-rail {
  padding-bottom: 0;
}

.tree-scene-btn {
  width: 100%;
  height: 26px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 var(--space-2);
  border-radius: var(--radius-sm);
  background: transparent;
  color: color-mix(in srgb, var(--st-text) 82%, var(--st-surface));
  font: inherit;
  font-size: 12.5px;
  line-height: 16px;
  letter-spacing: -0.008em;
  text-align: left;
  cursor: pointer;
  transition: background-color 100ms ease, color 100ms ease;
}

.tree-scene-icon {
  width: 12px;
  height: 12px;
  font-size: 12px;
  color: var(--gray-8);
  transition: color 100ms ease;
}

.tree-scene-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1;
}

.tree-scene-btn:hover {
  color: var(--st-text);
  background: var(--st-fill);
}

.tree-scene-btn:hover .tree-scene-icon {
  color: var(--st-text-secondary);
}

.tree-scene-btn[data-active="true"] {
  background: var(--st-fill-hover);
  color: var(--st-text);
  font-weight: 500;
}

.tree-scene-btn[data-active="true"] .tree-scene-icon {
  color: var(--st-accent);
}

.tree-empty {
  padding: 14px var(--space-3);
  color: var(--st-text-muted);
  font-size: 12px;
  line-height: 16px;
  margin: 0;
}

.search-results {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px var(--space-3) var(--space-3);
}

.search-result-btn {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
  padding: 6px var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  text-align: left;
  cursor: pointer;
  transition: background-color 100ms ease;
}

.search-result-btn:hover {
  background: var(--st-fill);
}

.search-result-btn[data-active="true"] {
  background: var(--st-fill-hover);
}

.search-result-icon {
  margin-top: 2px;
  width: 14px;
  height: 14px;
  font-size: 13px;
  color: var(--gray-9);
  transition: color 100ms ease;
}

.search-result-btn[data-kind="scene"] .search-result-icon {
  font-size: 12px;
  margin-top: 3px;
  color: var(--gray-8);
}

.search-result-btn:hover .search-result-icon {
  color: var(--st-text-secondary);
}

.search-result-btn[data-active="true"][data-kind="stage"] .search-result-icon {
  color: var(--st-text);
}

.search-result-btn[data-active="true"][data-kind="scene"] .search-result-icon {
  color: var(--st-accent);
}

.search-result-body {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  flex: 1;
}

.search-result-label {
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--st-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.search-result-path {
  font-size: 11px;
  line-height: 15px;
  color: var(--st-text-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.search-mark {
  background: transparent;
  color: var(--st-accent);
  font-weight: 600;
}

.sidebar-footer {
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding: 0 var(--space-3);
  border-top: 1px solid var(--st-border);
  flex-shrink: 0;
}

.sidebar-footer .btn-icon {
  margin-right: -7px;
}

.stage-credit {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  color: var(--st-text-muted);
  font-size: 11px;
  line-height: 16px;
  letter-spacing: 0.01em;
  text-decoration: none;
  user-select: none;
  transition: color 100ms ease;
}

.stage-credit:hover {
  color: var(--st-text);
}

.stage-credit-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.stage-credit-mark svg {
  width: 14px;
  height: 14px;
  display: block;
}

.stage-credit-mark svg path {
  fill: currentColor;
  transition: fill 120ms ease;
}

.stage-credit:hover .stage-credit-mark svg path,
.stage-credit:focus-visible .stage-credit-mark svg path {
  fill: var(--st-accent);
}

/* Toolbar */
.toolbar {
  grid-column: 2 / 4;
  grid-row: 1;
  height: 40px;
  display: grid;
  grid-template-columns: minmax(max-content, 1fr) auto minmax(max-content, 1fr);
  align-items: center;
  gap: var(--space-2);
  padding: 0 var(--space-3);
  background: var(--st-bg);
  min-width: 0;
  overflow: hidden;
}

.shell > .toolbar {
  border-bottom: 1px solid var(--st-border);
}

.toolbar-slot {
  display: flex;
  align-items: center;
  gap: var(--space-1);
}

.toolbar-slot-start {
  justify-self: start;
}

.toolbar-slot-center {
  justify-self: center;
}

.toolbar-slot-end {
  justify-self: end;
}

.toolbar-group,
.toolbar-core,
.toolbar-item,
.toolbar-control {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  flex-shrink: 0;
}

.toolbar-overflow-menu,
.sidebar-settings-menu {
  display: none;
  margin: 0;
  inset: auto;
  position: fixed;
  min-width: 184px;
  padding: var(--space-1);
  border: 1px solid var(--st-border);
  border-radius: calc(var(--radius-sm) + var(--space-1));
  background: var(--st-menu-bg);
  color: var(--st-text);
  box-shadow: var(--st-menu-shadow);
}

.toolbar-overflow-menu {
  min-width: 210px;
}

.toolbar-overflow-menu .segmented,
.sidebar-settings-menu .segmented {
  background: var(--st-well);
}

.sidebar-settings-menu .segmented .btn {
  width: 24px;
  padding: 0;
}

.toolbar-overflow-menu .btn:hover,
.toolbar-overflow-menu .select:hover,
.toolbar-overflow-menu .select:open {
  background: var(--st-menu-hover);
}

.toolbar-overflow-menu:popover-open,
.toolbar-overflow-menu[data-open],
.sidebar-settings-menu:popover-open,
.sidebar-settings-menu[data-open] {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.overflow-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  min-height: 32px;
  padding: 2px var(--space-2);
  border-radius: var(--radius-sm);
}

.overflow-label {
  font-size: 11px;
  line-height: 16px;
  color: var(--st-text-muted);
  white-space: nowrap;
}

.overflow-control {
  display: inline-flex;
  align-items: center;
}

.toolbar-sep {
  width: 1px;
  height: 16px;
  background: var(--st-border);
  margin: 0 var(--space-1);
  flex-shrink: 0;
}

.segmented {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: var(--radius-md);
  background: var(--st-fill);
}

.segmented .btn {
  height: 24px;
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--st-text-secondary);
  font-size: 11px;
  line-height: 16px;
}

.segmented .btn:hover {
  color: var(--st-text);
  background: transparent;
}

.segmented .btn[data-active="true"] {
  background: var(--st-surface-elevated);
  color: var(--st-text);
  font-weight: 500;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  height: 28px;
  padding: 0 var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--st-text-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 100ms ease, color 100ms ease;
}

.btn:hover {
  background: var(--st-fill);
  color: var(--st-text);
}

.btn[data-active="true"] {
  background: var(--st-fill-hover);
  color: var(--st-text);
  font-weight: 500;
}

.btn-icon {
  width: 28px;
  padding: 0;
  text-decoration: none;
}

.select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.select-icon {
  position: absolute;
  left: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  color: var(--st-text-secondary);
  pointer-events: none;
  transition: color 100ms ease;
}

.select-wrap:hover .select-icon,
.select-wrap:has(.select:open) .select-icon {
  color: var(--st-text);
}

.select-wrap[data-has-icon="true"] .select {
  padding-left: 26px;
}

.select-option-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  color: var(--st-text-secondary);
}

.select-swatch {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 3px;
  border: 1px solid var(--st-border-strong);
  flex-shrink: 0;
}

.select {
  -webkit-appearance: none;
  appearance: none;
  height: 28px;
  padding: 0 var(--space-2);
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--st-text-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  cursor: pointer;
  transition: background-color 100ms ease, color 100ms ease;
}

.select:hover {
  background: var(--st-fill);
  color: var(--st-text);
}

.select option {
  background: var(--st-menu-bg);
  color: var(--st-text);
}

@supports (appearance: base-select) {
  .select,
  .select::picker(select) {
    appearance: base-select;
  }

  .select {
    display: inline-flex;
    align-items: center;
  }

  .select:open {
    background: var(--st-fill);
    color: var(--st-text);
  }

  .shell:has(.select:open) .canvas-frame {
    pointer-events: none;
  }

  .select::picker-icon {
    display: none;
  }

  .select::picker(select) {
    margin: var(--space-1) 0;
    padding: var(--space-1);
    border: 1px solid var(--st-border);
    border-radius: calc(var(--radius-sm) + var(--space-1));
    background: var(--st-menu-bg);
    color: var(--st-text);
    box-shadow: var(--st-menu-shadow);
    min-width: max(anchor-size(width), 112px);
  }

  .select optgroup {
    margin: 0;
    padding: 0;
  }

  .select legend {
    padding: 4px var(--space-2) 4px;
    font-size: 10px;
    line-height: 14px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--st-text-muted);
    user-select: none;
  }

  .select option {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    min-height: 28px;
    padding: 0 var(--space-2);
    border-radius: var(--radius-sm);
    background: transparent;
    color: var(--st-text-secondary);
    font-size: 12px;
    line-height: 16px;
    cursor: pointer;
    transition: background-color 100ms ease, color 100ms ease;
  }

  .select option:hover .select-option-icon,
  .select option:checked .select-option-icon,
  .select:not(:has(option:hover)) option:focus-visible .select-option-icon {
    color: var(--st-text);
  }

  .select option:focus {
    outline: none;
  }

  .select option:checked {
    color: var(--st-text);
    font-weight: 500;
  }

  .select option:hover,
  .select:not(:has(option:hover)) option:focus-visible {
    background: var(--st-menu-hover);
    color: var(--st-text);
    outline: none;
  }

  .select option::checkmark {
    content: "";
    order: 1;
    margin-left: auto;
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    background: var(--st-text-secondary);
    -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") no-repeat center / contain;
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M20 6 9 17l-5-5'/%3E%3C/svg%3E") no-repeat center / contain;
  }
}

.select-chevron {
  position: absolute;
  right: var(--space-1);
  display: inline-flex;
  color: var(--st-text-muted);
  pointer-events: none;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 0 var(--space-2);
  margin-right: var(--space-1);
  height: 24px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--st-fill);
  color: var(--st-text-secondary);
  font: inherit;
  font-size: 11px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 100ms ease, color 100ms ease;
}

.status-pill:hover {
  background: var(--st-fill-hover);
  color: var(--st-text);
}

.status-pill[data-tone="fail"] {
  background: var(--st-error-bg);
  color: var(--st-error-text);
}

.status-pill[data-tone="fail"]:hover {
  background: var(--st-accent-subtle);
  color: var(--st-error-text);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background: var(--st-text-muted);
  flex-shrink: 0;
}

.status-dot[data-tone="pass"] {
  background: var(--st-pass);
}

.status-dot[data-tone="fail"] {
  background: var(--st-accent);
}

.viewport-readout {
  display: inline-block;
  width: calc(9ch + var(--space-2));
  flex-shrink: 0;
  color: var(--st-text-muted);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  padding: 0 var(--space-1);
}

/* Canvas Area */
.canvas-area {
  grid-column: 2;
  grid-row: 2;
  display: flex;
  align-items: stretch;
  justify-content: center;
  padding: var(--space-4);
  background: var(--st-well);
  overflow: auto;
  min-width: 0;
  min-height: 0;
}

.canvas-area[data-full="true"] {
  padding: 0;
}

.frame-shell {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: stretch;
  background: #ffffff;
  border: 1px solid var(--st-border);
  border-radius: var(--radius-sm);
  overflow: hidden;
  max-width: 100%;
  max-height: 100%;
}

.canvas-area[data-full="true"] .frame-shell {
  width: 100%;
  height: 100%;
  border: 0;
  border-radius: 0;
}

.canvas-frame {
  display: block;
  border: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  color-scheme: light;
}

.canvas-frame[data-dragging="true"],
.shell:has([popover]:popover-open, [popover][data-open]) .canvas-frame {
  pointer-events: none;
}

.resize-handle {
  position: relative;
  width: 8px;
  cursor: ew-resize;
  background: var(--st-surface);
  border-left: 1px solid var(--st-border);
  flex-shrink: 0;
}

.resize-handle::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 2px;
  height: 20px;
  transform: translate(-50%, -50%);
  border-radius: var(--radius-full);
  background: var(--st-border-strong);
}

.resize-handle:hover {
  background: var(--st-fill-hover);
}

.resize-handle:hover::after {
  background: var(--st-accent);
}

.canvas-area[data-full="true"] .resize-handle {
  display: none;
}

/* Inspector */
.inspector {
  grid-column: 3;
  grid-row: 2;
  background: var(--st-surface);
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
}

.shell > .inspector {
  border-left: 1px solid var(--st-border);
}

.shell[data-inspector="closed"] .inspector {
  display: none;
}

.panel-section {
  padding: var(--space-3);
  border-bottom: 1px solid var(--st-border);
}

.panel-section:last-child {
  border-bottom: 0;
}

.scene-desc {
  margin: 0;
  color: var(--st-text-secondary);
  font-size: 12px;
  line-height: 18px;
  white-space: pre-wrap;
  word-break: break-word;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 5;
  line-clamp: 5;
  overflow: hidden;
}

.scene-desc[data-expanded="true"] {
  display: block;
  -webkit-line-clamp: unset;
  line-clamp: unset;
  overflow: visible;
}

.scene-desc-toggle {
  margin-top: 4px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--st-text-muted);
  font: inherit;
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: color 100ms ease;
}

.scene-desc-toggle:hover {
  color: var(--st-text);
}

.panel-header {
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-2);
}

.panel-title {
  font-size: 11px;
  line-height: 16px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--st-text-muted);
}

.panel-header .btn {
  height: 24px;
  padding: 0 var(--space-2);
  font-size: 11px;
  line-height: 16px;
}

.panel-header .btn-icon {
  width: 24px;
  padding: 0;
  margin-right: -5px;
}

.controls-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-2);
}

.control-row {
  display: grid;
  grid-template-columns: 80px minmax(0, 1fr);
  align-items: center;
  gap: var(--space-2);
  min-height: 28px;
}

.control-label {
  color: var(--st-text-secondary);
  font-size: 11px;
  line-height: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.control-row .select-wrap {
  width: 100%;
}

.control-row .select {
  width: 100%;
  padding: 0 var(--space-5) 0 var(--space-2);
  background: var(--st-fill);
  color: var(--st-text);
}

.control-row .select:hover {
  background: var(--st-fill-hover);
}

.control-row .select:focus,
.control-row .select:open {
  outline: none;
  background: var(--st-surface-elevated);
  border-color: var(--st-border-strong);
}

.input {
  width: 100%;
  height: 28px;
  padding: 0 var(--space-2);
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  background: var(--st-fill);
  color: var(--st-text);
  font: inherit;
  font-size: 12px;
  line-height: 16px;
  transition: background-color 120ms ease, border-color 120ms ease;
}

.input:hover {
  background: var(--st-fill-hover);
}

.input:focus {
  outline: none;
  background: var(--st-surface-elevated);
  border-color: var(--st-border-strong);
}

.input[type="number"] {
  -moz-appearance: textfield;
  appearance: textfield;
}

.input[type="number"]::-webkit-inner-spin-button,
.input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.range-group {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  min-width: 0;
}

.range-group .input {
  width: 48px;
  flex-shrink: 0;
  text-align: right;
  font-variant-numeric: tabular-nums;
  padding: 0 var(--space-1);
}

.input-range {
  -webkit-appearance: none;
  appearance: none;
  flex: 1;
  min-width: 0;
  height: 4px;
  border-radius: var(--radius-full);
  background: var(--st-fill-hover);
  cursor: pointer;
}

.input-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 12px;
  height: 12px;
  border-radius: var(--radius-full);
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.18);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
  cursor: pointer;
}

.input-range::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border-radius: var(--radius-full);
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.18);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
  cursor: pointer;
}

.check-row {
  display: grid;
  grid-template-columns: 80px minmax(0, 1fr);
  align-items: center;
  gap: var(--space-2);
  min-height: 28px;
  cursor: pointer;
}

.check-control {
  display: flex;
  justify-content: flex-end;
}

.switch {
  appearance: none;
  position: relative;
  width: 28px;
  height: 16px;
  margin: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: var(--st-border-strong);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 120ms ease;
}

.switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 12px;
  height: 12px;
  border-radius: var(--radius-full);
  background: var(--st-surface-elevated);
  transition: transform 120ms ease;
}

.switch:checked {
  background: var(--st-text);
}

.switch:checked::after {
  transform: translateX(12px);
}

.empty-note {
  color: var(--st-text-muted);
  font-size: 12px;
  line-height: 16px;
  margin: 0;
}

.diag-meta {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
}

.diag-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  min-height: 20px;
  font-size: 11px;
  line-height: 16px;
}

.diag-row-label {
  color: var(--st-text-muted);
}

.diag-row-value {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--st-text-secondary);
}

.diag-error {
  margin-top: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-sm);
  border: 1px solid var(--st-error-border);
  background: var(--st-error-bg);
  color: var(--st-error-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 16px;
  word-break: break-word;
}

.diag-error details {
  margin-top: var(--space-1);
}

.diag-error summary {
  cursor: pointer;
  font-size: 11px;
  line-height: 16px;
  opacity: 0.85;
}

.diag-stack {
  margin: var(--space-1) 0 0;
  white-space: pre-wrap;
  color: var(--st-error-text);
  opacity: 0.85;
  font-size: 11px;
  line-height: 16px;
}

.fatal-error {
  padding: var(--space-5);
  margin: var(--space-5);
  border: 1px solid var(--st-error-border);
  border-radius: var(--radius-md);
  background: var(--st-error-bg);
  color: var(--st-error-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  line-height: 18px;
  white-space: pre-wrap;
}
`;function pa(e,t,n,r,i){let a=i.document;if(n.duplicates.length>0){let t=n.duplicates.map(e=>`Duplicate stage ID "${e.id}" from:
  - ${e.files.join(`
  - `)}`).join(`

`);if(e){let n=e.shadowRoot??e.attachShadow({mode:`open`});n.innerHTML=``;let r=a.createElement(`style`);r.textContent=fa;let i=a.createElement(`div`);i.className=`fatal-error`,i.textContent=t,n.append(r,i)}throw Error(t)}let o=Ri(t,n,r,i);if(i.__EMBRA_STAGE__=o.api,e){let t=a.body,r=t.style.margin,i=t.style.overflow;t.style.margin=`0`,t.style.overflow=`hidden`,o.scope.use(()=>{t.style.margin=r,t.style.overflow=i});let s=a.title;o.scope.use(()=>{a.title=s}),o.scope.use(o.pageTitle$.subscribe(e=>{a.title=e},{sync:!0})),o.scope.use($e(e,`data-shell-theme`,o.shellTheme$)),o.scope.use(()=>{e.removeAttribute(`data-shell-theme`)});let c=e.shadowRoot??e.attachShadow({mode:`open`});c.innerHTML=``;let l=a.createElement(`style`);l.textContent=fa;let u=a.createElement(`div`);c.append(l,u),o.scope.use(ut(u,da({entries:n.entries,store:o}))),o.startBackgroundDiscovery()}return o.api}function ma(e,t){return typeof e==`string`?t.querySelector(e):e??null}function ha(e){return{config:e,async mount(t=null,n=window){let r=ma(t,n.document),i=Hr(n.location.search),a=zr(e.stages,e.root),o=Object.keys(i.globalsRaw).length>0?i.globalsRaw:void 0;return i.mode===`check`?pi(r,e,{stage:i.stage??void 0,filter:i.filter??void 0,globals:o,width:i.width??void 0,height:i.height??void 0,timeoutMs:e.timeoutMs},n):i.mode===`canvas`?ni(r,e,a,i,{list:()=>di(e,void 0,o,e.timeoutMs,n),check:t=>fi(e,t,n)},n):pa(r,e,a,i,n)}}}var ga=e=>()=>Z(`span`,{className:`select-swatch`,style:{background:e},attrs:{"aria-hidden":`true`}}),_a=[{id:`default`,label:`Default`,icon:`swatch`},{id:`light`,label:`Light`,value:`#ffffff`,icon:ga(`#ffffff`)},{id:`dark`,label:`Dark`,value:`#161616`,icon:ga(`#161616`)},{id:`grid`,label:`Grid`,grid:!0,icon:`grid`}];function va(e,t){let n=Array.isArray(e),r=n?e:_a,i=n?t:e,a=r.map(e=>({...e,label:e.label??e.id})),o=i?.id??`bg`,s=i?.initial??a[0].id,c=i?.label??`Background`,l=new Map;for(let e of a)l.set(e.id,e);let u=a.length===2&&!a[0].grid&&!a[0].value&&a[1].grid===!0;return dr({id:o,label:c,...i?.priority===void 0?{}:{priority:i.priority},initial:s,parse:e=>typeof e==`string`&&l.has(e)?{ok:!0,value:e}:{ok:!1},apply:(e,t)=>{let n=l.get(e),r=t.document.body;if(!n||!r||!n.grid&&!n.value)return;let i=r.style.background,a=r.style.backgroundColor,o=r.style.backgroundImage,s=r.style.backgroundSize,c=r.style.backgroundPosition;if(n.grid){let e=n.gridSize??16,t=e/2,i=n.value?`rgba(128, 128, 128, 0.16)`:`rgba(0, 0, 0, 0.06)`;r.style.backgroundColor=n.value??`#ffffff`,r.style.backgroundImage=`linear-gradient(45deg, ${i} 25%, transparent 25%), linear-gradient(-45deg, ${i} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${i} 75%), linear-gradient(-45deg, transparent 75%, ${i} 75%)`,r.style.backgroundSize=`${e}px ${e}px`,r.style.backgroundPosition=`0 0, 0 ${t}px, ${t}px -${t}px, -${t}px 0`}else r.style.background=n.value;return()=>{r.style.background=i,r.style.backgroundColor=a,r.style.backgroundImage=o,r.style.backgroundSize=s,r.style.backgroundPosition=c}},render:e=>{if(u){let[t,n]=a,r=n.icon===void 0?i?.icon===void 0?`grid`:i.icon:n.icon,o=K(e.value$,e=>e===n.id),s=K(o,e=>`${c}: ${e?n.label:t.label}`);return e.ui.toggle({pressed$:o,...r===null?{label:n.label}:{icon:r},ariaLabel:c,title:s,onToggle:()=>e.set(o.get()?t.id:n.id)})}let t=i?.icon===void 0?`swatch`:i.icon;return e.ui.select({value$:e.value$,heading:c,icon:t,options:a.map(e=>({value:e.id,label:e.label,...e.icon===void 0?{}:{icon:e.icon}})),ariaLabel:c,title:c,onChange:e.set})}})}var ya=[{value:`ltr`,label:`LTR`},{value:`rtl`,label:`RTL`}];function ba(e){let t=e?.id??`dir`,n=e?.initial??`ltr`,r=e?.label??`Direction`;return dr({id:t,label:r,...e?.priority===void 0?{}:{priority:e.priority},initial:n,parse:e=>e===`ltr`||e===`rtl`?{ok:!0,value:e}:{ok:!1},apply:(e,t)=>{let n=t.document.documentElement;return n.setAttribute(`dir`,e),()=>{n.getAttribute(`dir`)===e&&n.removeAttribute(`dir`)}},render:t=>t.ui.select({value$:t.value$,heading:r,icon:e?.icon===void 0?`arrow-left-right`:e.icon,options:ya,ariaLabel:r,title:r,onChange:t.set})})}function xa(e){let t=e.id??`locale`,n=e.label??`Locale`,r=e.setLangAttr??!0,i=e.options.map(e=>typeof e==`string`?{value:e,label:e}:{value:e.value,label:e.label,...e.icon===void 0?{}:{icon:e.icon}}),a=e.initial??i[0].value,o=new Set(i.map(e=>e.value));return dr({id:t,label:n,...e.priority===void 0?{}:{priority:e.priority},initial:a,parse:e=>typeof e==`string`&&o.has(e)?{ok:!0,value:e}:{ok:!1},apply:async(t,n)=>{let i=n.document.documentElement;r&&i.setAttribute(`lang`,t);let a=await e.apply?.(t,n);return()=>{a?.(),r&&i.getAttribute(`lang`)===t&&i.removeAttribute(`lang`)}},render:t=>t.ui.select({value$:t.value$,heading:n,icon:e.icon===void 0?`globe`:e.icon,options:i,ariaLabel:n,title:n,onChange:t.set})})}var Sa=[{id:`light`,label:`Light`,icon:`sun`},{id:`dark`,label:`Dark`,icon:`moon`}],Ca=[{id:`auto`,label:`Auto`,icon:`eclipse`,light:`light`,dark:`dark`},...Sa];function wa(e){return typeof e==`string`?{kind:`theme`,id:e,label:e}:`light`in e&&`dark`in e?{kind:`auto`,id:e.id,label:e.label??e.id,...e.icon===void 0?{}:{icon:e.icon},light:e.light,dark:e.dark}:{kind:`theme`,...e,label:e.label??e.id}}function Ta(e,t){let n=Array.isArray(e),r=n?t:e,i=(n?e:r?.auto?Ca:Sa).map(wa),a=r?.id??`theme`,o=r?.initial??i[0].id,s=r?.label??`Theme`,c=r?.attr===void 0?`data-theme`:r.attr,l=r?.classPrefix,u=r?.colorScheme??!0,d=new Map;for(let e of i)d.set(e.id,e);let f=e=>{let t=d.get(e);return t?.kind===`theme`?t:void 0},p=(e,t)=>{let n=d.get(e);if(n)return n.kind===`theme`?n:f(t?n.dark:n.light)},m=async(e,t)=>{let n=t.document.documentElement;c!==null&&n.setAttribute(c,e.id);let i=[];if(e.attrs)for(let[t,r]of Object.entries(e.attrs))i.push([t,n.getAttribute(t)]),n.setAttribute(t,r);let a=[];if(l!==void 0&&a.push(`${l}${e.id}`),e.className){let t=e.className.trim();t&&a.push(...t.split(/\s+/))}for(let e of a)n.classList.add(e);let o=e.colorScheme===void 0?u&&(e.id===`light`||e.id===`dark`)?e.id:null:e.colorScheme,s=n.style.colorScheme;o!==null&&(n.style.colorScheme=o),e.load&&await e.load();let d=await e.apply?.(t),f=await r?.apply?.(e.id,t);return()=>{f?.(),d?.(),o!==null&&(n.style.colorScheme=s);for(let e of a)n.classList.remove(e);for(let e=i.length-1;e>=0;e--){let[t,r]=i[e];r===null?n.removeAttribute(t):n.setAttribute(t,r)}c!==null&&n.getAttribute(c)===e.id&&n.removeAttribute(c)}},h=i.some(e=>e.kind===`theme`&&e.load!==void 0);return dr({id:a,label:s,...r?.priority===void 0?{}:{priority:r.priority},initial:o,...h?{reload:(e,t,n)=>{let r=n.colorScheme===`dark`,i=p(e,r),a=p(t,r);return i?.load!==void 0&&i.load!==a?.load}}:{},parse:e=>typeof e==`string`&&d.has(e)?{ok:!0,value:e}:{ok:!1},apply:async(e,t)=>{let n=d.get(e);if(!n)return;if(n.kind===`theme`)return m(n,t);let r=t.scope.use(k()),i=r.use(N()),a=f(t.colorScheme$.get()===`dark`?n.dark:n.light),o=async e=>{let n=i.use(k()),r=await m(e,{...t,scope:n});n.disposed?r():n.use(r)};return a&&await o(a),r.disposed||r.use(t.colorScheme$.subscribe(e=>{let t=f(e===`dark`?n.dark:n.light);t!==a&&(a=t,t?o(t):i.flush())},{sync:!0,immediate:!1})),r.dispose},render:e=>{let t=r?.icon===void 0?`eclipse`:r.icon;return e.ui.select({value$:e.value$,heading:s,icon:t,options:i.map(e=>({value:e.id,label:e.label,...e.icon===void 0?{}:{icon:e.icon}})),ariaLabel:s,title:s,onChange:e.set})}})}var Ea=[{label:`Full`,width:null},{label:`375`,width:375},{label:`768`,width:768},{label:`1024`,width:1024}];function Da(e){let t=e?.id??`viewport`,n=e?.label??`Viewport`,r=e?.priority??10,i=e?.showReadout??!0,a=e?.presets?e.presets.map(e=>typeof e==`number`?{label:String(e),width:e}:e):Ea,o=new Map;for(let e of a)o.set(e.width,e);let s=a.map(e=>({value:e.width,label:e.label}));return dr({id:t,label:n,priority:r,render:t=>J(r=>{let a=K(t.status$,e=>e.viewport.width>0?`${e.viewport.width}\xD7${e.viewport.height}`:`—`);return r.h(`div`,{className:`toolbar-group`},r.h(t.ui.segmented({value$:t.viewportWidth$,options:s,heading:n,icon:e?.icon===void 0?`monitor`:e.icon,ariaLabel:n,compact:t.compact$,customLabel:e=>e===null?`Full`:String(e),onChange:e=>{let n=o.get(e);t.setViewport(e,n?.height)}})),i?r.h(t.ui.readout(a)):null)})})}var Oa=`modulepreload`,ka=function(e,t){return new URL(e,t).href},Aa={},ja={},Ma=function(e){return e.pathname.endsWith(`.css`)},Na=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},$=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ka(t,n);let r=s(t),i=Ma(r);return Na(Aa,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?ja[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Oa,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete ja[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(ja[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Pa=Object.assign({"./diagnostics/leaks.stage.ts":()=>$(()=>import(`./leaks.stage-BZ3FxOGH.js`),[],import.meta.url),"./dom-demo.stage.ts":()=>$(()=>import(`./dom-demo.stage-DHDWE-8W.js`),[],import.meta.url),"./react-demo.stage.tsx":()=>$(()=>import(`./react-demo.stage-tgaub32O.js`),[],import.meta.url),"./shell/controls-panel.stage.ts":()=>$(()=>import(`./controls-panel.stage-bcpi-41J.js`),__vite__mapDeps([0,1,2]),import.meta.url),"./shell/diagnostics-panel.stage.ts":()=>$(()=>import(`./diagnostics-panel.stage-CoD2HpHB.js`),__vite__mapDeps([3,2]),import.meta.url),"./shell/scene-notes.stage.ts":()=>$(()=>import(`./scene-notes.stage-MbaGGMIn.js`),__vite__mapDeps([4,1,2]),import.meta.url),"./shell/sidebar.stage.ts":()=>$(()=>import(`./sidebar.stage-BTo0u20y.js`),__vite__mapDeps([5,2]),import.meta.url),"./shell/toolbar.stage.ts":()=>$(()=>import(`./toolbar.stage-DrqWSWn1.js`),__vite__mapDeps([6,2]),import.meta.url)}),Fa=new URLSearchParams(window.location.search).get(`includeBroken`)===`1`?{...Pa,"./diagnostics/broken.stage.ts":async()=>{throw Error(`Simulated stage import failure`)}}:Pa,Ia=()=>$(()=>Promise.resolve({}),__vite__mapDeps([7]),import.meta.url);ha({brand:{title:`@embra/stage`,href:`../`},stages:Fa,toolbar:{start:[[Ta([{id:`auto`,label:`Auto`,icon:`eclipse`,light:`light`,dark:`dark`},{id:`light`,label:`Light`,icon:`sun`,load:Ia},{id:`dark`,label:`Dark`,icon:`moon`,load:Ia},{id:`unstyled`,label:`Unstyled`,icon:`ban`}]),va([{id:`default`,label:`Default`},{id:`grid`,label:`Grid`,grid:!0}])],[ba(),xa({options:[{value:`en`,label:`EN`},{value:`zh`,label:`中文`}]})]],center:[Da()]}}).mount(`#app`);export{Ne as A,J as C,je as D,K as E,U as O,_t as S,G as T,Z as _,Da as a,X as b,mi as c,Zn as d,$e as f,ht as g,rt as h,Ta as i,W as j,k,Nn as l,tt as m,ba as n,wr as o,nt as p,xa as r,nr as s,va as t,zn as u,Ge as v,Y as w,ut as x,q as y};