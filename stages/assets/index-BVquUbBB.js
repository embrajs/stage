const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./controls-panel.stage-D13P0-QR.js","./controls-panel.view-B3rcNLtP.js","./preview-host.view-BihhU6L0.js","./diagnostics-panel.stage-DrqbK1SV.js","./scene-notes.stage-Cu9zZ6n2.js","./sidebar.stage-vKAFyhNQ.js","./toolbar.stage-DXyYqBUc.js","./theme-k4OkaWxe.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return`${e.name?`${e.name} (${e.kind})`:e.kind} [${e.disposed?`disposed`:`alive`}, size=${e.size}]`}function t(n,r,i,a){a.push(`${r}${i?`└── `:`├── `}${e(n)}`);let o=`${r}${i?`    `:`│   `}`;n.createdAt&&a.push(`${o}${n.children.length>0?`│   `:`    `}${n.createdAt.split(`
`)[0].trim()}`);for(let e=0;e<n.children.length;e++)t(n.children[e],o,e===n.children.length-1,a)}function n(e,n){if(n===0)return`No leaked scopes.`;let r=[e.length===n?`Leaked ${n} scope${n===1?``:`s`}:`:`Leaked ${e.length} root scope${e.length===1?``:`s`} (${n} scopes total):`];for(let n=0;n<e.length;n++)t(e[n],``,n===e.length-1,r);return r.join(`
`)}function r(e){return[]}function i(){let e=new Set,t,i=()=>{if(t){let e=t;t=void 0,e()}},a=()=>r(e);return{leaks:a,get size(){return e.size},format:()=>n(a(),e.size),stop:i,[Symbol.dispose]:i}}var a=`v1`,o=Symbol.for(`@embra/reactivity`);function s(e,t){let n=e._h;if(t._n=null,n!==null){let e=n._p;e._n=t,t._p=e,n._p=t}else e._h=t,t._p=t}function c(e,t){let n=t._p,r=t._n;t===e._h?(e._h=r,r!==null&&(r._p=n)):(n._n=r,r===null?e._h._p=n:r._p=n),t._p=t._n=null}function l(e){let t=e._h;for(;t!==null;){let e=t._n;t._p=t._n=null,t=e}e._h=null}var u=(globalThis[o]??={})[a]??={N(){},O:null,S:{_f:0,_i:[],h:0,t:0},A:{_f:0,_i:[],h:0,t:0}},{N:d,S:f,A:p}=u;function m(e){for(let t=e.h;t<e.t;t++){let n=e._i[t];n._f&=-2177,e._i[t]=void 0}e.h=e.t=0}function h(e){let t=!(f._f&1);t&&(f._f|=1);try{let n=e();return t&&f.h<f.t&&ae(0),n}catch(e){throw t&&(m(f),m(p)),e}finally{t&&(f._f&=-2)}}function g(e,t){return{_f:0,_n:null,_p:null,d:null,_s:e,o:t,_v:null}}function _(e,t){this._f=0,this._h=null,this.name=t?.name??``,this._v=e,this._e=t?.equal??null,this.get=()=>{let e=this._r.O;return e!==null&&!(this._f&1)&&(this._f&=-16401,O(this,e)),this._v},this.set=e=>{let t=this._e,n=this._v;if((t===null?n!==e&&(n===n||e===e):t===!1||x(t,n,e))&&(this._v=e,this._h!==null)){this._f&16?this._f&16384&&M(this):(this._f|=16,te(this));let e=this._r.S;!(e._f&1)&&e.h<e.t&&ae(0)}}}function v(e,t){this._f=18,this._h=null,this.name=t?.name??``,this._v=void 0,this._e=t?.equal??null,this.get=()=>{let e=this._r.O;return this._f&88&&(ne(this),e===null&&this._h===null&&!(this._f&1)&&w(this)),e!==null&&!(this._f&1)&&O(this,e),this._v},this._d=null,this._D=null,this._c=e}_.prototype=v.prototype={[o]:a,_r:u,get value(){return this.get()},set value(e){this.set(e)},set:d,peek(){return this._f&2&&this._f&88&&(ne(this),this._h===null&&!(this._f&1)&&w(this)),this._v},update(e){this.set(e(this._v))},toJSON(e){let t=this.get();return t?.toJSON?t.toJSON(e):t},toString(){return String(this.get())},valueOf(){return this.get()},subscribe(e,t){let n=new b(e,(t?.sync?0:32)|1024);try{ce(()=>h(()=>{let e=F(this);if(!(this._f&1)){let t=g(this,n);t._v=e,n._d=n._D=t,s(this,t)}if(t?.immediate!==!1){n._f|=8;try{n._b(e)}finally{n._f&=-9,n._f&1&&L(n)}}this._f&1&&n.dispose()}))}catch(e){throw n.dispose(),e}return n.dispose},dispose(){if(!(this._f&1)){let e=this._f&2;this._f=e|1,e&&(this._D=null,k(this),this._c=null),l(this)}}};function y(e,t){this._L=e,this.get=e.get,this.set=t}y.prototype={[o]:a,get value(){return this.get()},set value(e){this.set(e)},peek(){return this._L.peek()},update(e){this.set(e(this.peek()))},toJSON(e){let t=this.get();return t?.toJSON?t.toJSON(e):t},toString(){return String(this.get())},valueOf(){return this.get()},subscribe(e,t){return this._L.subscribe(e,t)}};function b(e,t){this._f=4100|t,this._d=null,this._D=null,this._C=null,this._b=e,this.dispose=()=>{this._f&1||(this._f|=1,this._f&8||L(this))}}function x(e,t,n){let r=u.O;u.O=null;try{return!e(t,n)}finally{u.O=r}}var S=[],C=!1;function w(e){e._f&256||(e._f|=256,S.push(e),C||(C=!0,queueMicrotask(T)))}function T(){C=!1;for(let e=0;e<S.length;e++){let t=S[e];t._f&=-257;let n=E(t);n!==null&&D(n)}S.length=0}function E(e){let t=e._f;if(e._h===null&&!(t&1)){if(t&2){e._f=(t|16)&-4097;let n=e._d;return e._d=e._D=null,n}t&32768&&e._b()}return null}function D(e){let t=e,n=null;for(;t!==null||n!==null;){if(t===null){let e=n;n=e._n,e._n=null,t=e.d;continue}let e=t.d,r=t._s;if(t._p!==null){c(r,t);let i=E(r);if(i!==null){e!==null&&(t._n=n,n=t),t=i;continue}}t=e}}function O(e,t){let n=t._D;if(n!==null&&n._s===e)return;let r=t._f&512,i=n===null?t._d:n.d;if(i===null||i._s!==e){let a=e._h===null?null:e._h._p;if(a!==null&&a.o===t&&(a._f&512)===r)return;let o=i;i=g(e,t),i.d=o,n===null?t._d=i:n.d=i,s(e,i)}i._f=r,t._D=i,t._f&4&&(i._v=e._v)}function k(e){let t=e._D,n=t===null?e._d:t.d;n!==null&&(t===null?e._d=null:t.d=null,D(n))}function A(e,t){let n=!!(t&32),r=n?p:f;r._i[r.t++]=e,n&&!(r._f&1)&&(r._f|=1,queueMicrotask(oe))}function ee(e,t){let n=t&32?2048:128;e._f&n||(e._f|=n,A(e,t))}function j(e,t){t&129||(e._f=t|128,A(e,t))}function te(e){let t=!1;for(let n=e._h;n!==null;n=n._n){let e=n.o,r=e._f;r&2?(e._f=r|80,r&64||P(e)):(n._f&1?n._f|=2:(n._f|=1,t=!0),j(e,r))}t&&(e._f|=16384)}function M(e){e._f&=-16385;for(let t=e._h;t!==null;t=t._n)t._f&1&&(t._f|=2)}var N=[];function P(e){let t=e._h,n=N.length;for(;;){for(;t!==null;){let n=t.o,r=n._f;if(r&2){if(n._f=r|64,!(r&64)){let r=n._h;if(r!==null){t._n!==null&&N.push(t._n),e=n,t=r;continue}}}else r&1||ee(e,r);t=t._n}if(N.length===n)return;t=N.pop(),e=t._s}}function F(e){return e._f&88&&(e._f&2?ne(e):e._f&=-16401),e._v}function ne(e){if(e._f&8)throw Error(`loop detected`);if(!(e._f&16)){for(let t=e._d;t!==null&&(F(t._s),!(e._f&16));t=t.d);if(!(e._f&16)){e._f&=-65;return}}let t=u.O,n=!(e._f&1024)||e._d===null;e._f|=4104;try{n?(e._f^=512,e._D=null,u.O=e):u.O=null;let t=e._c(),r=e._e,i=e._v;if(r===null?i!==t&&(i===i||t===t):r===!1||!(e._f&8192)||x(r,i,t)){e._v=t;for(let t=e._h;t!==null;t=t._n)t.o._f&2?t.o._f|=16:(t._f|=t._f&1?2:1,j(t.o,t.o._f))}}finally{e._f=(e._f|8192)&-89,u.O=t,n&&k(e)}}function I(e){let t=e._C;t!==null&&(e._C=null,ce(t))}function L(e){e._f&=-4097,e._D=null,k(e),e._b=d,I(e)}function re(e){let t=u.O;u.O=null,e._f|=8;let n=!!(e._f&1024);try{if(n){let t=e._d;t._f=0;let n=t._s._v;t._v=n,e._b(n)}else I(e),e._f&1||(e._f^=512,e._D=null,u.O=e,e._C=e._b()||null)}finally{u.O=t,e._f&=-9,e._f&1?L(e):n||k(e)}}function ie(e){for(let t=e._d;t!==null;t=t.d){let e=t._s;if(!(e._f&1)&&(F(e),t._f&1)){if(!(t._f&2))return!0;let n=e._e,r=t._v,i=e._v;if(n===null?r!==i&&(r===r||i===i):n===!1||x(n,r,i))return!0;t._f&=-4,t._v=e._v}}return!1}function ae(e){let t=u.O,n=f._f&1;u.O=null,f._f|=1;try{for(;f.h<f.t||e&32&&p.h<p.t;){let e=f.h<f.t?f:p,t=e===p,n=t?e.t:0;for(;e.h<(t?n:e.t)&&e.h<e.t;){let n=e.h++,r=e._i[n];if(e._i[n]=void 0,r._f&4)r._f&=-129,!(r._f&1)&&ie(r)&&re(r);else if(r._f&=~(t?2048:128),!(r._f&1)){let e=r;e._h!==null&&F(e)}}e.h===e.t&&(e.h=e.t=0)}}catch(e){throw m(f),m(p),e}finally{u.O=t,n||(f._f&=-2),e&32&&p.h===p.t&&(p._f&=-2)}}function oe(){f.h===f.t&&p.h===p.t?p._f&=-2:ae(32)}function se(){oe()}function ce(e){let t=u.O;u.O=null;try{return e()}finally{u.O=t}}function R(e){return e?.[o]===a}function z(e,t){return new y(e._L??e,t)}function B(e,t){return new _(e,t)}function V(e,t){return new v(e,t)}function le(e){return e==null?e:e._L??e}function H(e){return e==null?e:u.O===null?F(e):e.get()}function U(e,t,n){let r,i=Array.isArray(e);if(!i||e.length===1){let n=le(i?e[0]:e);r=()=>{let e=H(n);return u.O=null,t(e)}}else if(e.length===2){let n=le(e[0]),i=le(e[1]);r=()=>{let e=H(n),r=H(i);return u.O=null,t(e,r)}}else{let n=e.map(le);r=()=>{let e=[];for(let t=0;t<n.length;t++)e.push(H(n[t]));return u.O=null,t(...e)}}let a=new v(r,n);return a._f|=1024,a}var W=Symbol.dispose??Symbol.for(`Symbol.dispose`),ue=Symbol.for(`@embra/detach`),G=e=>typeof e==`function`,de=e=>G(e)||G(e?.[W])||G(e?.dispose);function fe(e){e&&(G(e.dispose)?e.dispose():G(e)?e():G(e[W])&&e[W]())}var pe=e=>(e.f??fe)(e.v);function me(e){if(e)throw e.length===1?e[0]:AggregateError(e)}function he(e,t,n){let r=G(t?.[Symbol.iterator]),i=new e(r?n:t);return r&&i.useAll(t),i}var ge=(()=>{class e{constructor(e){this.dispose=()=>{this._d||(this._d=!0,this._c?.abort(),me(e(this)))}}get disposed(){return!!this._d}get signal(){return this._d?this._c?.signal??AbortSignal.abort():(this._c??=new AbortController).signal}[W](){this.dispose()}}return e})();function _e(e,t){e._d||me(t(e))}function ve(e){if(e._d)throw ReferenceError(`disposed`)}function ye(e,t){let n=e._i;if(n){let e=n.get(t);if(e)return n.delete(t),e.u?.(),e}}function be(e,t){let n=ye(e,t);n&&pe(n)}function xe(e,t,n){let r=n.v.dispose?.[ue];if(r){let i=r(()=>{e._i?.get(t)===n&&e._i.delete(t)});if(!i)return;n.u=i}(e._i??=new Map).set(t,n)}function Se(e){let t=e._i;if(e._i=null,t){let e;for(let n of t.values())try{pe(n)}catch(t){(e??=[]).push(t)}return e}}function Ce(e){let t=e._i;if(e._i=null,t){let e;for(let n=t.length-1;n>=0;n--)try{fe(t[n])}catch(t){(e??=[]).push(t)}return e}}var we=class extends ge{constructor(e){super(Ce)}get size(){return this._i?.length??0}use(e){if(ve(this),e!=null){let t,n=e.dispose?.[ue];if(n&&!n(()=>this._i===t&&t.splice(t.lastIndexOf(e),1)))return e;(t=this._i??=[]).push(e)}return e}useAll(e){ve(this);for(let t of e)this.use(t)}adopt(e,t){return ve(this),(this._i??=[]).push(()=>t(e)),e}flush(){_e(this,Ce)}};function K(e,t){return he(we,e,t)}var Te=class extends ge{constructor(e){super(Se)}get size(){return this._i?.size??0}use(e,t){if(ve(this),t==null)return be(this,e),t;let n=this._i?.get(e);return(!n||n.f||n.v!==t)&&(be(this,e),xe(this,e,{v:t})),t}adopt(e,t,n){return ve(this),be(this,e),(this._i??=new Map).set(e,{v:t,f:n}),t}get(e){return this._i?.get(e)?.v}has(e){return!!this._i?.has(e)}keys(){return(this._i??[]).keys()}remove(e){return ye(this,e)?.v}flush(e){arguments.length>0?be(this,e):_e(this,Se)}},Ee=e=>new Te(e);function De(e){let t=e._e;if(t){e._e=null;try{pe(t)}catch(e){return[e]}}}var Oe=class extends ge{constructor(e){super(De)}get size(){return+!!this._e}get current(){return this._e?.v}use(e){ve(this);let t=this._e;if(e==null)return this.flush(),e;if(!t||t.f||t.v!==e){this.flush();let t={v:e},n=e.dispose?.[ue];if(n){let r=n(()=>{this._e===t&&(this._e=null)});if(!r)return e;t.u=r}this._e=t}return e}adopt(e,t){return ve(this),this.flush(),this._e={v:e,f:t},e}is(e){return!!this._e&&Object.is(this._e.v,e)}remove(){let e=this._e;if(e)return this._e=null,e.u?.(),e.v}flush(){_e(this,De)}};function ke(e,t){if(de(e)){let n=new Oe(t);return n.use(e),n}return new Oe(e??t)}function Ae(e){let t=null,n=()=>{let n=e;if(!n)return;e=null;let r=t;if(t=null,r){if(G(r))r();else for(let e of r)e()}n()};return n.dispose=n,n[W]=n,n[ue]=n=>e?(t?G(t)?t=[t,n]:t.push(n):t=n,()=>{if(t===n)t=null;else{let e=t?.indexOf?.(n);e>=0&&t.splice(e,1)}}):!1,n}function je(e,t){let n=Ae(()=>clearTimeout(r)),r=setTimeout(()=>{n(),e()},t);return n}function Me(e){return typeof e?.nodeType==`number`}function Ne(e){return Me(e?.el)&&typeof e.dispose==`function`}function Pe(e){return e.nodeType===11?[...e.childNodes]:[e]}function Fe(e){for(let t of e)t.remove()}function Ie(e,t,n){let r=n??``;t[0]===`-`?e.setProperty(t,r):e[t]=r}function Le(e,t,n){n==null||n===!1?e.removeAttribute(t):e.setAttribute(t,n===!0?``:n)}function Re(e,t){let n=e.textContent;return t.subscribe(t=>{let r=t==null?``:String(t);r!==n&&(n=r,e.textContent=r)})}function ze(e,t,n){return n.subscribe(n=>{e[t]!==n&&(e[t]=n)})}function Be(e,t,n){let r=e.getAttribute(t);return n.subscribe(n=>{let i=n==null||n===!1?null:n===!0?``:String(n);i!==r&&(r=i,i===null?e.removeAttribute(t):e.setAttribute(t,i))})}function Ve(e,t,n){let r=e.style,i=t[0]===`-`?r.getPropertyValue(t).trim():r[t];return n.subscribe(e=>{let n=e??``;n!==i&&(i=n,Ie(r,t,n))})}function He(e,t){let n=!0,r=!1,i=t=>{!r&&e.value!==t&&(e.value=t)},a=t.subscribe(i,{sync:!0}),o=e.localName!==`select`,s=o?`input`:`change`,c=()=>{r||(t.set(e.value),n&&i(t.peek()))},l,u;return o&&(l=()=>{r=!0},u=()=>{r=!1,c()},e.addEventListener(`compositionstart`,l),e.addEventListener(`compositionend`,u)),e.addEventListener(s,c),()=>{n=!1,a(),e.removeEventListener(s,c),l&&(e.removeEventListener(`compositionstart`,l),e.removeEventListener(`compositionend`,u))}}function Ue(e,t){let n=!0,r=t=>{e.checked!==t&&(e.checked=t)},i=t.subscribe(r,{sync:!0}),a=()=>{t.set(e.checked),n&&r(t.peek())};return e.addEventListener(`change`,a),()=>{n=!1,i(),e.removeEventListener(`change`,a)}}function We(...e){return Ge(e)??V(()=>Ge(e,!0))}function Ge(e,t){if(typeof e==`string`)return e;if(!e||typeof e!=`object`)return``;if(R(e))return t?Ge(e.get(),!0):null;let n=``;if(Array.isArray(e))for(let r of e){let e=Ge(r,t);if(e===null)return null;e&&(n&&(n+=` `),n+=e)}else for(let r in e){let i=e[r];if(R(i)){if(!t)return null;i=i.get()}i&&(n&&(n+=` `),n+=r)}return n}var q=(e,t,n,r)=>(e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r));function Ke(e,t,n,r){R(r)?e.use(ze(t,n,r)):t[n]=r}function qe(e,t,n){if(n!=null&&n!==!1){if(Array.isArray(n))for(let r=0;r<n.length;r++)qe(e,t,n[r]);else if(R(n)){let r=document.createTextNode(``);e.use(Re(r,n)),t.append(r)}else t.append(n)}}function Je(e,t){if(typeof e!=`string`){if(e==null||e===!1)return this.disposed&&this.use(void 0),null;let t=this.use(e).el;return t.nodeType===11&&(this._f=t),t}this.disposed&&this.use(void 0);let n=document.createElement(e),r=1;if(typeof t==`object`&&t&&!(`nodeType`in t)&&!Array.isArray(t)&&!R(t)){r=2;for(let e in t){let r=t[e];if(r!==void 0&&e!==`value`&&e!==`checked`&&e!==`setup`){if(e===`attrs`)for(let e in r){let t=r[e];R(t)?this.use(Be(n,e,t)):Le(n,e,t)}else if(e===`style`)for(let e in r){let t=r[e];R(t)?this.use(Ve(n,e,t)):Ie(n.style,e,t)}else if(e===`on`)for(let e in r){let t=r[e];t!==void 0&&this.use(q(n,e,t))}else Ke(this,n,e,r)}}}if(arguments.length===r+1&&R(arguments[r]))this.use(Re(n,arguments[r]));else for(let e=r;e<arguments.length;e++)qe(this,n,arguments[e]);return r===2&&(t.value!==void 0&&Ke(this,n,`value`,t.value),t.checked!==void 0&&Ke(this,n,`checked`,t.checked),t.setup?.(n,this)),n}var Ye=(()=>{class e extends we{}return e.prototype.h=Je,e})();function Xe(e){return new Ye(e)}function J(e,t){let n=Xe();try{let t=e(n),r=Ne(t),i=r?n.use(t).el:t;if(!r&&i.nodeType===11&&i!==n._f){let e=Pe(i);e.length&&n.adopt(e,Fe)}return{el:i,dispose:n.dispose}}catch(e){throw n.dispose(),e}}function Ze(e,t){if(!t)return Ae(()=>{});let n=Ne(t)?t:null,r=n?n.el:t,i=n&&r.nodeType===11?null:Pe(r);return e.nodeType===8?e.before(r):e.append(r),Ae(()=>{i&&Fe(i),fe(n)})}var Qe={},$e=[],et=e=>e!=null&&e!==!1;function tt(e,t){if(!e)return $e;let n=Ne(e),r=n?t.use(e).el:e;if(r.nodeType===11&&(n||r===t._f))return[r];let i=Pe(r);return i.length&&t.adopt(i,Fe),i}function nt(e,t,n,r){let i=document.createDocumentFragment(),a=document.createComment(``);i.append(a);let o=K(),s=o.use(ke());o.use(()=>a.remove());let c=Qe,l=null;try{o.use(e.subscribe(e=>{let r=n?n(e):e;if(r===c||Object.is(r,c)){l?.set(e);return}l=null,c=Qe,s.flush();let i=typeof t==`function`?t:r!=null&&Object.hasOwn(t,r)?t[r]:void 0;if(i){let t=Xe();try{let o=n&&r!==!1?t.use(B(e)):null,u=tt(i(t,n?o:e),t);u.length&&a.before(...u),s.use(t),l=o,c=r}catch(e){throw t.dispose(),e}}else c=r}))}catch(e){throw o.dispose(),e}return{el:i,dispose:o.dispose}}function Y(e,t,n){return nt(e,{true:t,false:n},et)}function X(e,t,n){return nt(e,n??t,n===void 0?void 0:e=>e==null?e:e[t])}function rt(e,t,n){let r=document.createDocumentFragment(),i=document.createComment(``);r.append(i);let a=K(),o=a.use(Ee());a.use(()=>i.remove());let s=0;try{a.use(e.subscribe(e=>{let r=[],a=++s,c=o.size;try{for(let i of e){let e=r.length,s=t(i),c=o.get(s);if(c)c._g=a,c._i.set(i),c._x.set(e);else{let t=Xe();try{let r=t.use(B(i)),l=t.use(B(e)),u=tt(n(t,r,l),t);c=o.use(s,{_i:r,_x:l,_n:u,_g:a,dispose:t.dispose})}catch(e){throw t.dispose(),e}}r.push(c)}}catch(e){for(let e of o.keys())c--<=0&&o.flush(e);throw e}if(o.size>r.length)for(let e of o.keys())o.get(e)._g!==a&&o.flush(e);let l=i.parentNode,u=l?.isConnected&&typeof l.moveBefore==`function`,d=i;for(let e=r.length-1;e>=0;e--){let t=r[e]._n;for(let e=t.length-1;e>=0;e--){let n=t[e];n.nextSibling!==d&&(u&&n.parentNode===l?l.moveBefore(n,d):d.before(n)),d=n}}}))}catch(e){throw a.dispose(),e}return{el:r,dispose:a.dispose}}function Z(e,t){let n=document.createElement(e),r=1;if(typeof t==`object`&&t&&!(`nodeType`in t)){r=2;for(let e in t){let r=t[e];if(r!==void 0&&e!==`value`&&e!==`checked`){if(e===`attrs`)for(let e in r)Le(n,e,r[e]);else if(e===`style`)for(let e in r)Ie(n.style,e,r[e]);else n[e]=r}}}for(let e=r;e<arguments.length;e++){let t=arguments[e];t!=null&&t!==!1&&n.append(t)}return r===2&&(t.value!==void 0&&(n.value=t.value),t.checked!==void 0&&(n.checked=t.checked)),n}var it;function at(e,t,n){let r=n?.box??`content-box`,i=it??=Object.create(null),a=i[r];if(!a){let e=new WeakMap;a={_o:new ResizeObserver(t=>{for(let n of t){let t=e.get(n.target);if(!t)continue;t._l=n;let r=t._b;if(r.length===1)r[0](n);else for(let e of[...r])e(n)}}),_m:e,_c:0},i[r]=a}let o=t,s=a._m.get(e);if(!s)s={_b:[t],_l:void 0},a._m.set(e,s),a._c++,a._o.observe(e,n);else{o=e=>{o&&t(e)},s._b.push(o);let e=s._l;e&&queueMicrotask(()=>o?.(e))}return()=>{if(!o)return;let t=s._b;t.splice(t.indexOf(o),1),o=void 0,t.length===0&&(a._m.delete(e),a._o.unobserve(e),--a._c===0&&(a._o.disconnect(),delete i[r]))}}function ot(e,t){let n=null,r=!1,i=q(e,`pointerdown`,i=>{let a=i;if(t.onStart?.(a)===!1||r)return;n?.();let{pointerId:o,buttons:s}=a,c=e;try{e.setPointerCapture(o)}catch{c=e.ownerDocument.defaultView??window}let l=c!==e,u=()=>{if(n=null,f(),p(),m(),h?.(),!l)try{e.releasePointerCapture(o)}catch{}},d=e=>{let n=e;n.pointerId===o&&(n.type===`pointermove`&&n.buttons===s?t.onMove(n):(u(),t.onEnd?.(n)))},f=q(c,`pointermove`,d,l),p=q(c,`pointerup`,d,l),m=q(c,`pointercancel`,d,l),h=l?null:q(e,`lostpointercapture`,d);n=u});return()=>{r=!0,i(),n?.()}}var st=`a[href],area[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),iframe,summary,[tabindex],[contenteditable]:not([contenteditable="false"])`;function ct(e,t){let n=e;for(;n&&n!==t;){if(n.hidden||n.hasAttribute(`inert`))return!0;n=n.parentElement}return!1}function lt(e){let t=[],n=e.querySelectorAll(st);for(let r=0;r<n.length;r++){let i=n[r];i.tabIndex<0||ct(i,e)||t.push(i)}return t}function ut(e=document){let t=e.activeElement;for(;t&&t.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}function dt(e,t){let n=K(),r=e.ownerDocument,i=ut(r),a=t?.autoFocus??!0;if(a!==!1){let t=null;t=a===!0?lt(e)[0]??(e.tabIndex>=0?e:null):typeof a==`function`?a():a,t?.focus()}n.use(q(e,`keydown`,t=>{if(t.key!==`Tab`)return;let n=lt(e);if(n.length===0){t.preventDefault(),e.tabIndex>=0&&e.focus();return}let i=n[0],a=n[n.length-1],o=ut(r);!o||!e.contains(o)?(t.preventDefault(),(t.shiftKey?a:i).focus()):t.shiftKey?(o===i||o===e)&&(t.preventDefault(),a.focus()):o===a&&(t.preventDefault(),i.focus())}));let o=t?.restoreFocus??!0;return o!==!1&&n.use(()=>{let e=o===!0?i:o;e&&e.isConnected&&e.focus()}),n.dispose}function ft(e,t,n){return e<t?t:Math.min(e,n)}function pt(e,t,n,r){return r===`center`?e+(t-n)/2:r===`end`?e+t-n:e}function mt(e,t,n,r){let i=r?.side??`bottom`,a=r?.align??`start`,o=r?.offset??0,s=r?.padding??4,c=r?.flip??!0,l=r?.shift??!0,u=e.left+s,d=e.left+e.width-s,f=e.top+s,p=e.top+e.height-s,m=Math.max(0,d-u),h=Math.max(0,p-f),g=!1,_,v,y=m,b=h,x;if(i===`top`||i===`bottom`){let e=Math.max(0,n.top-o-f),r=Math.max(0,p-(n.top+n.height+o));c&&(i===`bottom`&&t.height>r&&e>r?(i=`top`,g=!0):i===`top`&&t.height>e&&r>e&&(i=`bottom`,g=!0)),b=i===`bottom`?r:e,_=ft(i===`bottom`?n.top+n.height+o:n.top-o-t.height,f,Math.max(f,p-t.height));let s=pt(n.left,n.width,t.width,a);v=l?ft(s,u,Math.max(u,d-t.width)):s,x=ft(n.left+n.width/2-v,0,t.width)}else{let e=Math.max(0,n.left-o-u),r=Math.max(0,d-(n.left+n.width+o));c&&(i===`right`&&t.width>r&&e>r?(i=`left`,g=!0):i===`left`&&t.width>e&&r>e&&(i=`right`,g=!0)),y=i===`right`?r:e,v=ft(i===`right`?n.left+n.width+o:n.left-o-t.width,u,Math.max(u,d-t.width));let s=pt(n.top,n.height,t.height,a);_=l?ft(s,f,Math.max(f,p-t.height)):s,x=ft(n.top+n.height/2-_,0,t.height)}return{top:_,left:v,side:i,align:a,flipped:g,maxWidth:y,maxHeight:b,arrowOffset:x}}function ht(e,t){return e&&e.length>=t&&e.length<=t*4+64?e:new Float64Array(e&&e.length<t?Math.max(t,e.length*2):t)}var gt=class{constructor(e=0){this.count=0,this._U=-1,this._Z=null,this._b=null,this._mB=0,this._pT=e,this.totalSize=e}get paddingTop(){return this._pT}set paddingTop(e){let t=e-this._pT;t!==0&&(this._pT=e,this.totalSize+=t)}splice(e,t,n=[]){let r=e<0?0:Math.min(e,this.count),i=t<0?0:Math.min(t,this.count-r),a=n.length,o=this.count-i+a;if(o===0){this.reset(0,0);return}if(this._Z===null){let e=this.count-i>0?this._U:n[0],t=!0;for(let r=0;r<a;r++)if(n[r]!==e){t=!1;break}if(t){this.reset(o,e);return}this._pm()}let s=this._Z,c=ht(s,o);c===s?(r+i<this.count&&a!==i&&s.copyWithin(r+a,r+i,this.count),s.set(n,r)):(r>0&&c.set(s.subarray(0,r),0),c.set(n,r),r+i<this.count&&c.set(s.subarray(r+i,this.count),r+a),this._Z=c),this.count=o,this._rB()}reset(e,t){e<=0||typeof t==`number`?(this._Z=null,this._b=null,this._mB=0,e<=0?(this.count=0,this._U=-1,this.totalSize=this._pT):(this.count=e,this._U=t,this.totalSize=this._pT+e*t)):(this.count=e,this._U=-1,this._Z=ht(this._Z,e),this._rB(t))}setSize(e,t){if(e<0||e>=this.count)return!1;if(this._Z===null){if(this._U===t)return!1;if(this.count===1)return this._U=t,this.totalSize=this._pT+t,!0;let n=this._pm();return n[e]=t,this._rB(),!0}let n=this._Z,r=n[e];if(r===t)return!1;let i=t-r;n[e]=t,this.totalSize+=i;let a=this._b,o=this.count;for(let t=e+1;t<=o;t+=t&-t)a[t]+=i;return!0}sizeAt(e){return e<0||e>=this.count?-1:this._Z===null?this._U:this._Z[e]}positionAt(e){if(e<0||e>=this.count)return-1;if(this._Z===null)return this._pT+e*this._U;let t=this._pT,n=this._b;for(let r=e;r>0;r-=r&-r)t+=n[r];return t}indexAt(e){if(e<0||this.count===0)return-1;if(e<this._pT)return 0;if(e>=this.totalSize)return this.count;let t=e-this._pT;if(this._Z===null)return Math.min(Math.floor(t/this._U),this.count-1);let n=this._b,r=this.count,i=0,a=0;for(let e=this._mB;e>0;e>>=1){let o=i+e;o<=r&&a+n[o]<=t&&(a+=n[o],i=o)}return i}indexAfter(e){let t=this.indexAt(e);return t<0?0:Math.min(t+1,this.count)}range(e,t){if(this.count===0||t<=e||t<=this._pT||e>=this.totalSize)return{start:0,end:0};let n=Math.min(this.indexAt(Math.max(e,0)),this.count),r=this.indexAfter(Math.max(0,t-1e-6));return{start:n,end:Math.max(r,n)}}_pm(){let e=this.count,t=this._Z=new Float64Array(e);return t.fill(this._U,0,e),this._U=-1,t}_rB(e){let t=this.count,n=this._Z,r=this._b=ht(this._b,t+1);r.fill(0,0,t+1);let i=0;for(let a=1;a<=t;a++){let o=e?n[a-1]=e(a-1):n[a-1];i+=o,r[a]+=o;let s=a+(a&-a);s<=t&&(r[s]+=r[a])}this.totalSize=this._pT+i;let a=1;for(;a<<1<=t;)a<<=1;this._mB=a}};function _t(e=0){return new gt(e)}function vt(e,t,n,r,i,a){return(e-i)*(r-a)-(n-i)*(t-a)}function yt(e,t,n,r,i,a,o,s){let c=vt(e,t,n,r,i,a),l=vt(e,t,i,a,o,s),u=vt(e,t,o,s,n,r);return!((c<0||l<0||u<0)&&(c>0||l>0||u>0))}var bt=class{constructor(e,t,n,r=0){this._x=e,this._y=t,this._lf=n.left-r,this._tp=n.top-r,this._rg=n.left+n.width+r,this._bt=n.top+n.height+r}contains(e,t){let n=this._lf,r=this._tp,i=this._rg,a=this._bt;if(e>=n&&e<=i&&t>=r&&t<=a)return!0;let o=this._x,s=this._y;return yt(e,t,o,s,n,r,i,r)||yt(e,t,o,s,i,r,i,a)||yt(e,t,o,s,i,a,n,a)||yt(e,t,o,s,n,a,n,r)}};function xt(e,t,n,r=0){return new bt(e,t,n,r)}function St(e){return e?`true`:`false`}function Ct(e){return U(e,St)}function wt(e,t){return t?`${e} ${t}`:e}var Tt=1e6;function Et(e,t,n=Tt){let r=Math.max(e,0),i=Math.max(t,0),a=Math.max(0,r-i);if(r<=n||a===0)return{compressed:!1,logicalSize:r,viewportSize:i,physicalSize:r,maxLogicalScroll:a,maxPhysicalScroll:a,ratio:1};let o=Math.max(i,n),s=Math.max(0,o-i);return{compressed:!0,logicalSize:r,viewportSize:i,physicalSize:o,maxLogicalScroll:a,maxPhysicalScroll:s,ratio:s>0?a/s:0}}function Dt(e,t){return e<=0||t.maxLogicalScroll===0?0:e>=t.maxPhysicalScroll?t.maxLogicalScroll:t.compressed?e*t.ratio:e}function Ot(e,t){return e<=0||t.maxPhysicalScroll===0?0:e>=t.maxLogicalScroll?t.maxPhysicalScroll:t.compressed?e/t.ratio:e}function kt(e){let t=1-e;return 1-t*t*t}function At(e,t){let n=t-e;return t=>e+n*kt(t)}function jt(e,t,n){let r=Math.abs(t-e);if(n>0&&r>2.5*n){let r=e<t?1:-1,i=e+r*.75*n,a=t-r*.75*n,o=At(e,i),s=At(a,t);return e=>e<.33?o(e/.33):s((e-.33)/.67)}return At(e,t)}function Mt(e,t,n,r,i,a,o,s){e&&(t=Math.round(t),n=Math.round(n),r=Math.round(r),i=Math.round(i),a=Math.round(a),o=Math.round(o));let c=Math.max(t,0),l=Math.max(n,0),u=Math.max(r,c),d=Math.max(i,l),f=u-c,p=d-l;return{width:c,height:l,scrollWidth:u,scrollHeight:d,scrollLeft:a<0?0:Math.min(a,f),scrollTop:o<0?0:Math.min(o,p),inSmoothScrolling:s}}function Nt(e,t){return e.width===t.width&&e.height===t.height&&e.scrollWidth===t.scrollWidth&&e.scrollHeight===t.scrollHeight&&e.scrollLeft===t.scrollLeft&&e.scrollTop===t.scrollTop&&e.inSmoothScrolling===t.inSmoothScrolling}function Pt(e){let t=requestAnimationFrame(e);return()=>cancelAnimationFrame(t)}var Ft={width:0,height:0,scrollWidth:0,scrollHeight:0,scrollLeft:0,scrollTop:0,inSmoothScrolling:!1},It=class{constructor(e){this._s=K(),this._a=null,this._tk=()=>{let e=this._a,t=this.state$.peek(),n=(this._nw()-e._sr)/e._du;if(n>=1){this._a=null,this.state$.set(Mt(this._fI,t.width,t.height,t.scrollWidth,t.scrollHeight,e._tL,e._tT,!1));return}let r=e._lV(n),i=e._tV(n);this.state$.set(Mt(this._fI,t.width,t.height,t.scrollWidth,t.scrollHeight,r,i,!0)),this._a===e&&this._sl.use(this._SF(this._tk))},this._fI=e?.forceIntegerValues??!0,this._du=e?.smoothScrollDuration??0,this._SF=e?.scheduleFrame??Pt,this._nw=e?.now??Date.now,this.state$=this._s.use(B(Ft,{equal:Nt})),this.scrollTop$=this._s.use(U(this.state$,e=>e.scrollTop)),this.scrollLeft$=this._s.use(U(this.state$,e=>e.scrollLeft)),this._sl=this._s.use(ke())}getDimensions(){let e=this.state$.peek();return{width:e.width,height:e.height,scrollWidth:e.scrollWidth,scrollHeight:e.scrollHeight}}getPosition(){let e=this.state$.peek();return{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}}getFuturePosition(){if(this._a)return{scrollLeft:this._a._tL,scrollTop:this._a._tT};let e=this.state$.peek();return{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}}hasPendingAnimation(){return this._a!==null}setSmoothScrollDuration(e){this._du=Math.max(e,0)}setDimensions(e){let t=this.state$.peek(),n=Mt(this._fI,e.width??t.width,e.height??t.height,e.scrollWidth??t.scrollWidth,e.scrollHeight??t.scrollHeight,t.scrollLeft,t.scrollTop,this._a!==null);if(this.state$.set(n),this._a){let e=Mt(this._fI,n.width,n.height,n.scrollWidth,n.scrollHeight,this._a._tL,this._a._tT,!0);this._a._tL=e.scrollLeft,this._a._tT=e.scrollTop,this._a._lV=jt(this._a._fL,this._a._tL,n.width),this._a._tV=jt(this._a._fT,this._a._tT,n.height)}}setPosition(e,t){if(!t?.smooth||this._du<=0){this._a&&this._st();let t=this.state$.peek();this.state$.set(Mt(this._fI,t.width,t.height,t.scrollWidth,t.scrollHeight,e.scrollLeft??t.scrollLeft,e.scrollTop??t.scrollTop,!1));return}let n=this.state$.peek(),r=this._a?this._a._tL:n.scrollLeft,i=this._a?this._a._tT:n.scrollTop,a=Mt(this._fI,n.width,n.height,n.scrollWidth,n.scrollHeight,e.scrollLeft??r,e.scrollTop??i,!1);if(a.scrollLeft===n.scrollLeft&&a.scrollTop===n.scrollTop){this._st();return}if(this._a&&this._a._tL===a.scrollLeft&&this._a._tT===a.scrollTop)return;let o=t.reuseAnimation?this._a:null,s=o?o._fL:n.scrollLeft,c=o?o._fT:n.scrollTop,l=o?o._sr:this._nw()-10,u=o?o._du:this._du+10;this._a={_fL:s,_fT:c,_tL:a.scrollLeft,_tT:a.scrollTop,_sr:l,_du:u,_lV:jt(s,a.scrollLeft,n.width),_tV:jt(c,a.scrollTop,n.height)},this._sl.use(this._SF(this._tk))}scrollBy(e,t){let n=this._a,r=n?null:this.state$.peek(),i=n?n._tL:r.scrollLeft,a=n?n._tT:r.scrollTop;this.setPosition({scrollLeft:e.scrollLeft===void 0?void 0:i+e.scrollLeft,scrollTop:e.scrollTop===void 0?void 0:a+e.scrollTop},t)}dispose(){this._a=null,this._s.dispose()}_st(){this._sl.flush(),this._a=null}};function Lt(e){return new It(e)}function Rt(e){let t=Math.max(e.visibleSize,0),n=Math.max(e.scrollSize,0),r=e.oppositeSize??0,i=e.minThumbSize??20,a=Math.max(0,Math.round(t-r)),o=Math.max(0,n-t);if(!(n>0&&o>0&&a>0))return{needed:!1,trackSize:a,thumbSize:a,thumbPosition:0,ratio:0,maxScroll:0};let s=Math.floor(t*a/n),c=Math.min(a,Math.max(i,s)),l=Math.max(0,a-c)/o,u=e.scrollPosition<0?0:Math.min(e.scrollPosition,o);return{needed:!0,trackSize:a,thumbSize:c,thumbPosition:Math.round(u*l),ratio:l,maxScroll:o}}function zt(e,t,n){if(!n.needed||n.ratio===0)return 0;let r=e+t/n.ratio;return r<0?0:Math.min(r,n.maxScroll)}function Bt(e,t){if(!t.needed||t.ratio===0)return 0;let n=(e-t.thumbSize/2)/t.ratio;return n<0?0:Math.min(n,t.maxScroll)}function Vt(e,t,n,r){if(!r.needed)return 0;let i=e+(n<r.thumbPosition?-t:t);return i<0?0:Math.min(i,r.maxScroll)}var Ht=B(0),Ut=B(`auto`),Wt=B(!1);function Gt(e){return J(t=>{let n=e.orientation===`vertical`,r=e.size??10,i=e.pageJumpOnTrackClick??!0,a=e.oppositeSize$??Ht,o=e.visibility$??Ut,s=e.active$??Wt,c=t.use(B(!1)),l=t.use(B(!1)),u=U([e.visibleSize$,e.scrollSize$,a],(t,n,r)=>Rt({visibleSize:t,scrollSize:n,scrollPosition:0,oppositeSize:r,minThumbSize:e.minThumbSize})),d=U([u,e.scrollPosition$],(e,t)=>Math.round(Math.max(0,Math.min(t,e.maxScroll))*e.ratio)),f=U([u,o,s,c,l],(e,t,n,r,i)=>!e.needed||t===`hidden`?!1:t===`visible`||n||r||i),p=U(d,e=>n?`translate3d(0, ${e}px, 0)`:`translate3d(${e}px, 0, 0)`),m=U(u,e=>`${e.thumbSize}px`),h=U(u,e=>`${e.trackSize}px`),g=0,_=0,v=t.h(`div`,{className:`embra-scrollbar-thumb`,attrs:{"data-embra-scrollbar-thumb":``},style:{position:`absolute`,top:n?`0`:void 0,left:n?void 0:`0`,width:n?void 0:m,height:n?m:void 0,transform:p,willChange:`transform`},setup:(t,r)=>{r.use(ot(t,{onStart(t){if(t.button!==0)return!1;t.stopPropagation(),g=n?t.clientY:t.clientX,_=e.scrollPosition$.peek(),l.set(!0),e.onDragStateChange?.(!0)},onMove(t){let r=(n?t.clientY:t.clientX)-g,i=zt(_,r,u.peek());e.onScrollTo(i,!1)},onEnd(){l.set(!1),e.onDragStateChange?.(!1)}}))}});return t.h(`div`,{className:wt(`embra-scrollbar`,e.className),attrs:{role:`scrollbar`,"aria-orientation":e.orientation,"aria-controls":e.controlsId,"aria-valuemin":`0`,"aria-valuemax":U(u,e=>String(Math.round(e.maxScroll))),"aria-valuenow":U(e.scrollPosition$,e=>String(Math.round(e))),"aria-hidden":U(u,e=>e.needed?void 0:`true`),"data-embra-scrollbar":``,"data-orientation":e.orientation,"data-needed":U(u,e=>St(e.needed)),"data-visible":Ct(f),"data-dragging":Ct(l)},style:{position:`absolute`,top:n?`0`:void 0,right:n?`0`:void 0,bottom:`0`,left:n?void 0:`0`,width:n?`${r}px`:h,height:n?h:`${r}px`,userSelect:`none`,touchAction:`none`,pointerEvents:U(u,e=>e.needed?`auto`:`none`),opacity:U(f,e=>e?`1`:`0`)},on:{pointerenter:()=>c.set(!0),pointerleave:()=>c.set(!1),pointerdown:t=>{if(t.button!==0||t.target===v)return;let r=u.peek();if(!r.needed)return;t.preventDefault();let a=t.currentTarget.getBoundingClientRect(),o=n?t.clientY-a.top:t.clientX-a.left,s=!i||t.altKey||t.shiftKey?Bt(o,r):Vt(e.scrollPosition$.peek(),e.visibleSize$.peek(),o,{...r,thumbPosition:d.peek()});e.onScrollTo(s,!0)}},setup:(t,n)=>{e.onWheel&&n.use(q(t,`wheel`,e.onWheel,{passive:!1}))}},v)})}var Kt=class{constructor(e){this._il=Object.create(null),this._ac=[],this._pn=[],this._iT=!1,this._dp=!1,this._cr=e.create,this._M=e.maxIdle??16}get activeCount(){return this._ac.length}get idleCount(){let e=0;for(let t in this._il)e+=this._il[t].length;return e}acquire(e,t){let n=this._il[e]?.pop();if(n)n.reused=!0,n.connected=n._pn,n._pn=!1;else{let r=this._cr(e,t);n={templateId:e,el:r.el,data:r.data,reused:!1,connected:!1,_dS:r.dispose,_ix:-1,_pn:!1}}return n._ix=this._ac.length,this._ac.push(n),n}release(e){let t=e,n=t._ix;if(n<0||this._ac[n]!==t)return;let r=this._ac.pop();n<this._ac.length&&(this._ac[n]=r,r._ix=n),t._ix=-1,this._iT?(t._pn=!0,this._pn.push(t),this._pI(t)):(t.el.remove(),(this._il[t.templateId]?.length??0)>=this._M?t._dS():this._pI(t))}transact(e){this._iT=!0;try{e()}finally{this._iT=!1;for(let e=0;e<this._pn.length;e++){let t=this._pn[e];t._pn&&(t._pn=!1,t.el.remove())}this._pn.length=0,this._tI()}}dispose(){if(!this._dp){this._dp=!0;for(let e=0;e<this._ac.length;e++){let t=this._ac[e];t._ix=-1,t.el.remove(),t._dS()}this._ac.length=0;for(let e in this._il){let t=this._il[e];for(let e=0;e<t.length;e++)t[e].el.remove(),t[e]._dS();delete this._il[e]}this._pn.length=0}}_pI(e){let t=this._il[e.templateId];t||(t=[],this._il[e.templateId]=t),t.push(e)}_tI(){for(let e in this._il){let t=this._il[e];if(t.length>this._M){let e=t.length-this._M;for(let n=0;n<e;n++)t[n].el.remove(),t[n]._dS();t.splice(0,e)}}}};function qt(e){return new Kt(e)}function Jt(e){return e===!0?`visible`:e===!1?`hidden`:e}var Yt=class{constructor(e){this._s=K(),this._n=new Map,this._rt=[],this.visibleNodes$=this._s.use(B([])),this._cB=e?.collapseByDefault??!1,this._f=e?.filter??null,e?.items&&this.setItems(e.items)}setItems(e){let t=this._n,n=new Map;this._n=n;let r=(e,i,a)=>{let o=[];for(let s=0;s<e.length;s++){let c=e[s],l=!!(c.children&&c.children.length>0),u=c.collapsible??l,d=t.get(c.key),f=d?._cb?d._c:void 0,p=u?f??c.collapsed??this._cB:!1,m={_k:c.key,_da:c.data,_dh:a,_P:i,_C:[],_cb:u,_c:p,_fC:!1,_v:!0,_hV:l,_ix:-1};n.set(c.key,m),c.children&&c.children.length>0&&m._C.push(...r(c.children,m,a+1)),o.push(m)}return o};this._rt=r(e,null,0),this._aF(),this._fl()}setFilter(e){this._f=e,this._aF(),this._fl()}isCollapsed(e){let t=this._n.get(e);return t?this._iC(t):!1}setCollapsed(e,t,n=!1){let r=this._n.get(e);if(!r||!this._iL(r))return!1;let i=!1,a=e=>{if(this._sC(e,t)&&(i=!0),n)for(let t=0;t<e._C.length;t++)a(e._C[t])};return a(r),i&&this._fl(),i}toggle(e,t=!1){let n=this._n.get(e);return!n||!this._iL(n)?!1:this.setCollapsed(e,!this._iC(n),t)}expandAll(){this._sL(!1)}collapseAll(){this._sL(!0)}expandSiblings(e){let t=this._n.get(e);if(!t)return!1;let n=t._P?t._P._C:this._rt,r=!1;for(let e=0;e<n.length;e++){let t=n[e];t._v&&this._sC(t,!1)&&(r=!0)}return r&&this._fl(),r}reveal(e){let t=this._n.get(e);if(!t||!t._v)return!1;let n=!1,r=t._P;for(;r;)this._sC(r,!1)&&(n=!0),r=r._P;return n&&this._fl(),!0}getParentKey(e){return this._n.get(e)?._P?._k??null}isAncestor(e,t){let n=this._n.get(t)?._P??null;for(;n;){if(n._k===e)return!0;n=n._P}return!1}getAncestors(e){let t=[],n=this.visibleNodes$.peek(),r=this._n.get(e)?._P??null;for(;r;)r._ix>=0&&t.push(n[r._ix]),r=r._P;return t.reverse(),t}getIndex(e){return this._n.get(e)?._ix??-1}getNode(e){let t=this.getIndex(e);return t<0?void 0:this.visibleNodes$.peek()[t]}dispose(){this._s.dispose()}_iL(e){return e._cb&&(!this._f||e._hV)}_iC(e){return this._iL(e)?this._f?e._fC:e._c:!1}_sC(e,t){return!this._iL(e)||this._iC(e)===t?!1:(this._f?e._fC=t:e._c=t,!0)}_sL(e){let t=!1;for(let n of this._n.values())this._sC(n,e)&&(t=!0);t&&this._fl()}_aF(){let e=this._f,t=e=>{e._v=!1,e._hV=!1,e._fC=!1;for(let n=0;n<e._C.length;n++)t(e._C[n])},n=r=>{let i=!1;for(let a=0;a<r.length;a++){let o=r[a];if(o._fC=!1,!e)o._v=!0,o._hV=n(o._C),i=!0;else{let r=Jt(e(o._da,o._k));if(r===`hidden`)t(o);else if(r===`visible`)o._v=!0,o._hV=n(o._C),i=!0;else{let e=n(o._C);o._v=e,o._hV=e,e&&(i=!0)}}}return i};n(this._rt)}_fl(){let e=this.visibleNodes$.peek();for(let t=0;t<e.length;t++){let n=this._n.get(e[t].key);n&&(n._ix=-1)}let t=[],n=e=>{let r=0;for(let t=0;t<e.length;t++)e[t]._v&&r++;let i=0;for(let a=0;a<e.length;a++){let o=e[a];if(!o._v)continue;let s=this._iL(o),c=this._iC(o);o._ix=t.length,t.push({key:o._k,data:o._da,depth:o._dh,parentKey:o._P?o._P._k:null,collapsible:s,collapsed:c,visibleChildIndex:i++,visibleSiblingCount:r,hasChildren:o._hV}),!c&&o._hV&&n(o._C)}};n(this._rt),this.visibleNodes$.set(t)}};function Xt(e){return new Yt(e)}function Zt(e){return R(e)?e.value:e}function Qt(e){return e?`true`:`false`}function $t(e){return U(e,Qt)}function en(e,t){return t?`${e} ${t}`:e}function tn(e,t){return e.width===t.width&&e.height===t.height}function nn(e,t){return e===t?!0:!e||!t?!1:e.top===t.top&&e.left===t.left&&e.width===t.width&&e.height===t.height}function rn(e){let t=e.getBoundingClientRect();return{width:t.width,height:t.height}}function an(e){let t=e.getBoundingClientRect();return{top:t.top,left:t.left,width:t.width,height:t.height}}function on(e){let t=e.defaultView??window;return{top:0,left:0,width:t.innerWidth,height:t.innerHeight}}function sn(e,t){let n=e.use(B(!1)),r=e.use(ke()),i=0,a=()=>{let e=i-Date.now();e>0?r.use(je(a,e)):n.set(!1)};return{active$:n,_pl:()=>{i=Date.now()+t,n.peek()||(n.set(!0),r.use(je(a,t)))}}}var cn={auto:void 0,visible:B(`visible`),hidden:B(`hidden`)};function ln(e){let t=e?.getRootNode();return t&&t.nodeType===11&&`host`in t?t:null}function un(e,t){let n=ln(e);for(;n;)n.mode===`closed`&&(t||=[],t.includes(n.host)||t.push(n.host)),n=ln(n.host);return t}function dn(e){let t=e.ownerDocument,n=e.parentElement;for(;n&&n!==t.documentElement&&n!==t.body;){if(n.hasAttribute(`data-theme`)||n.hasAttribute(`data-density`))return n;n=n.parentElement}return null}function fn(e){return e?dn(e)??ln(e)??e.ownerDocument.body:document.body}function pn(e){return typeof e==`function`?e():e.isConnected?an(e):null}function mn(e,t){return e===t?!0:!e||!t?!1:Math.round(e.top)===Math.round(t.top)&&Math.round(e.left)===Math.round(t.left)&&Math.round(e.maxWidth)===Math.round(t.maxWidth)&&Math.round(e.maxHeight)===Math.round(t.maxHeight)&&Math.round(e.arrowOffset)===Math.round(t.arrowOffset)&&e.side===t.side&&e.align===t.align&&e.flipped===t.flipped}function hn(e){if(typeof e.showPopover==`function`){e.setAttribute(`popover`,`manual`);try{e.showPopover()}catch{}}}function gn(e){if(typeof e.hidePopover==`function`)try{e.hidePopover()}catch{}}function _n(e){let t=e.style,n=!1,r=NaN,i=NaN,a=NaN,o=NaN,s=NaN,c=``,l=``,u=``;return d=>{if(!d){n=!0,t.visibility=`hidden`;return}n&&(n=!1,t.visibility=``);let f=Math.round(d.top);f!==r&&(t.top=`${r=f}px`);let p=Math.round(d.left);p!==i&&(t.left=`${i=p}px`);let m=Math.round(d.maxWidth);m!==a&&t.setProperty(`--embra-overlay-max-width`,`${a=m}px`);let h=Math.round(d.maxHeight);h!==o&&t.setProperty(`--embra-overlay-max-height`,`${o=h}px`);let g=Math.round(d.arrowOffset);g!==s&&t.setProperty(`--embra-arrow-offset`,`${s=g}px`),d.side!==c&&e.setAttribute(`data-side`,c=d.side),d.align!==l&&e.setAttribute(`data-align`,l=d.align);let _=Qt(d.flipped);_!==u&&e.setAttribute(`data-flipped`,u=_)}}var vn=class{constructor(e){this._s=K(),this._cl=()=>{let e=this.$sn.peek();e&&(this.$sn.set(null),e._s.dispose())},this._o=e,this.$sn=this._s.use(B(null)),this.placement$=this._s.use(V(()=>{let e=this.$sn.value;if(!e)return null;let t=e.$a.value;return t?mt(e.$v.value,e.$z.value,t,{side:Zt(this._o.side)??`bottom`,align:Zt(this._o.align)??`start`,offset:Zt(this._o.offset)??6,padding:Zt(this._o.padding)??8,flip:Zt(this._o.flip)??!0,shift:Zt(this._o.shift)??!0}):null},{equal:mn})),this._s.use(this._cl);try{this._s.use(e.open$.subscribe(e=>{e?this._op():this._cl()},{sync:!0}))}catch(e){throw this.dispose(),e}}get el(){return this.$sn.peek()?._e??null}reposition(){let e=this.$sn.peek();e&&e._e.isConnected&&h(()=>{e.$v.set(on(e._e.ownerDocument)),e.$z.set(rn(e._e)),e.$aW&&e.$aW.set(pn(this._o.anchor))})}dispose(){this._s.dispose()}_op(){if(this.$sn.peek())return;let e=this._o,t=Xe();try{let n=Z(`div`,{id:e.id,className:en(`embra-overlay`,e.className),attrs:{role:e.role,"aria-label":e.ariaLabel,"data-embra-overlay":``,"data-state":`open`},style:{position:`fixed`,inset:`auto`,margin:`0`,pointerEvents:e.pointerEvents??`auto`}}),r=R(e.anchor),i=!r&&typeof e.anchor!=`function`?e.anchor:null,a=e.host??fn(i);t.use(Ze(a,n)),t.use(Ze(n,e.render(t,n))),hn(n),t.use(()=>gn(n));let o=n.ownerDocument,s=o.defaultView??window,c=t.use(B(on(o),{equal:tn})),l=t.use(B(rn(n),{equal:tn})),u=r?void 0:t.use(B(pn(e.anchor),{equal:nn})),d={_s:t,_e:n,$v:c,$z:l,$a:r?e.anchor:u,$aW:u};this.$sn.set(d),t.use(this.placement$.subscribe(_n(n),{sync:!0})),t.use(at(n,()=>{l.set(rn(n))}));let f=0,p=()=>{f||=s.requestAnimationFrame(()=>{f=0,this.reposition()})};if(t.use(()=>{f&&=(s.cancelAnimationFrame(f),0)}),t.use(q(s,`resize`,p,{passive:!0})),u){i&&t.use(at(i,()=>{u.set(pn(i))})),t.use(q(s,`scroll`,p,{capture:!0,passive:!0}));let e=i;for(;e;){let n=e.assignedSlot;if(n){e=n;continue}let r=e.parentNode;r&&r.nodeType===11&&`host`in r?(t.use(q(r,`scroll`,p,{capture:!0,passive:!0})),e=r.host):e=r}}if((e.closeOnEscape??!0)&&t.use(q(s,`keydown`,t=>{t.key===`Escape`&&e.onClose?.(`escape`)})),e.closeOnOutsideClick??!0){let r=un(i,un(n,null)),a=e=>e.includes(n)||i!==null&&e.includes(i);if(!r)t.use(q(o,`pointerdown`,t=>{a(t.composedPath())||e.onClose?.(`outside-click`)},!0));else{let s=null,c=e=>{s=e},l=e=>{for(let t=0;t<r.length;t++)if(e.includes(r[t]))return!0;return!1};t.use(q(n,`pointerdown`,c,!0)),i&&t.use(q(i,`pointerdown`,c,!0)),t.use(q(o,`pointerdown`,t=>{let n=t.composedPath();a(n)||l(n)||e.onClose?.(`outside-click`)},!0)),t.use(q(o,`pointerdown`,t=>{let n=s===t;s=null,!n&&l(t.composedPath())&&e.onClose?.(`outside-click`)}))}}e.trapFocus&&t.use(dt(n,{restoreFocus:e.restoreFocus}))}catch(e){throw this.$sn.set(null),t.dispose(),e}}};function yn(e){return new vn(e)}var bn=class{constructor(e){this._s=K(),this._ac=null,this._wm=!1,this._t=this._s.use(ke()),this.openDelay=e?.openDelay??400,this.closeDelay=e?.closeDelay??120,this._dl=e?.warmupTimeout??300,this._s.use(()=>{this._wm=!1,this.hideAll()})}hideAll(){let e=this._ac;this._ac=null,e?.close()}dispose(){this._s.dispose()}_av(e){this._s.disposed||(this._ac&&this._ac!==e&&this._ac.close(),this._ac=e,this._t.flush(),this._wm=!0)}_de(e){this._ac===e&&(this._ac=null),this._s.disposed||(this._dl>0?(this._wm=!0,this._t.use(je(()=>{this._wm=!1},this._dl))):this._wm=!1)}};function xn(e){return new bn(e)}var Sn=0;function Cn(e,t){let n=e.getAttribute(`aria-describedby`);n?n.split(/\s+/).includes(t)||e.setAttribute(`aria-describedby`,`${n} ${t}`):e.setAttribute(`aria-describedby`,t)}function wn(e,t){let n=e.getAttribute(`aria-describedby`);if(!n)return;let r=n.split(/\s+/).filter(e=>e&&e!==t).join(` `);r?e.setAttribute(`aria-describedby`,r):e.removeAttribute(`aria-describedby`)}function Tn(){return Z(`span`,{className:`embra-tooltip-arrow`,attrs:{"aria-hidden":`true`,"data-embra-tooltip-arrow":``}})}var En=class{constructor(e,t){this._s=K(),this.open=()=>{if(this._sl.flush(),!this.open$.peek()){this._g?._av(this);try{this.open$.set(!0)}catch(e){throw this.open$.set(!1),this._g?._de(this),e}}},this.close=()=>{this._sl.flush(),this.open$.peek()&&(this.open$.set(!1),this._g?._de(this))},this._SO=()=>{if(this._sl.flush(),this.open$.peek())return;let e=this._g?._wm?0:this._oD;e<=0?this.open():this._sl.use(je(this.open,e))},this._oL=e=>{if(!this.open$.peek()){this._sl.flush();return}if(!this._o.interactive){this._SC();return}let t=xt(e.clientX,e.clientY,an(this.overlay.el),6),n=K([q(this._e.ownerDocument.defaultView??window,`pointermove`,e=>{t.contains(e.clientX,e.clientY)||this._SC()}),je(this.close,Math.max(this._cD,250))]);this._sl.use(n)},this._rn=(e,t)=>{let n=this._e,r=this._o,i=r.interactive??!1,a=n.ownerDocument.defaultView??window;Cn(n,this._id),e.use(()=>wn(n,this._id)),e.use(q(a,`blur`,this.close)),i||e.use(q(n,`pointerdown`,this.close));let o=!1;if((r.openOnFocus??!0)&&e.use(q(n,`focusout`,e=>{let n=e.relatedTarget;i&&(n?t.contains(n):o)||this.close()})),i){let r=()=>this._sl.flush(),i=()=>{o=!0,r()};e.use(q(t,`pointerenter`,i)),e.use(q(t,`pointerdown`,i)),e.use(q(t,`pointerleave`,()=>{o=!1,this._SC()})),e.use(q(t,`focusin`,r)),e.use(q(t,`focusout`,e=>{let r=e.relatedTarget;(r?t.contains(r)||n.contains(r):o)||this.close()}))}R(r.showArrow)?e.use(Ze(t,Y(r.showArrow,Tn))):(r.showArrow??!0)&&t.append(Tn());let s=e.h(`div`,{className:`embra-tooltip-body`,attrs:{"data-embra-tooltip-body":``}},typeof r.content==`function`?void 0:e.h(`span`,{className:`embra-tooltip-text`},r.content));return typeof r.content==`function`&&e.use(Ze(s,r.content(e))),s};let n=typeof t==`object`&&t&&`content`in t?t:{content:t};this._e=e,this._id=`embra-tooltip-${++Sn}`,this._o=n,this._g=n.group,this._oD=n.openDelay??n.group?.openDelay??400,this._cD=n.closeDelay??n.group?.closeDelay??120,this.open$=this._s.use(B(!1)),this._sl=this._s.use(ke());let r=n.interactive??!1,i=n.offset??(R(n.showArrow)?this._s.use(U(n.showArrow,e=>e?8:6)):n.showArrow??!0?8:6);this.overlay=this._s.use(yn({id:this._id,anchor:e,open$:this.open$,side:n.side??`top`,align:n.align??`center`,offset:i,padding:n.padding??8,role:`tooltip`,className:en(`embra-tooltip`,n.className),pointerEvents:r?`auto`:`none`,closeOnEscape:!0,closeOnOutsideClick:r,host:n.host,onClose:this.close,render:this._rn})),this._s.use(q(e,`pointerenter`,this._SO)),this._s.use(q(e,`pointerleave`,this._oL)),(n.openOnFocus??!0)&&this._s.use(q(e,`focusin`,this.open)),this._s.use(this.close)}dispose(){this._s.dispose()}_SC(){this._sl.flush(),this._cD<=0?this.close():this._sl.use(je(this.close,this._cD))}};function Dn(e,t){return new En(e,t)}var On=`default`,kn=new Set,An=5e4,jn=0;function Mn(e,t){return t}function Nn(){return On}var Pn=class{constructor(e){this._s=Xe(),this._rd=new Map,this._K=[],this._I=[],this._aI=-1,this._gn=0,this._lT=0,this._lP=-1,this._lC=!1,this._lS=-1,this._lE=-1,this._O=0,this._fN=!1,this._B=!1,this.scrollTo=(e,t)=>{this._sc.setPosition({scrollTop:e},{smooth:t}),this._r._pl()},this._sI=e=>{this._I=e;let t=this._o.itemHeight;this._rM.reset(e.length,typeof t==`number`?t:n=>t(e[n],n)),this.focusedIndex$.peek()>=e.length&&this.focusedIndex$.set(e.length-1),this._aI>=e.length&&(this._aI=e.length-1),this._B=!0;try{this._u()}finally{this._B=!1}this._sS(this.scrollTop$.peek()),this._sy(!0)},this._oW=e=>{let t=this.$c.peek();if(!this._iV&&!t.compressed||t.maxLogicalScroll===0)return;e.preventDefault();let n=e.deltaMode===1?e.deltaY*28:e.deltaMode===2?e.deltaY*t.viewportSize:e.deltaY;this._sc.scrollBy({scrollTop:n},{smooth:!0}),this._r._pl()};let t=this._s;this._o=e,this._id=`embra-vl-${++jn}`,this._sM=e.selectionMode??`single`,this._iV=e.scrollMode===`virtual`,this._vL=this._iV;let n=e.paddingTop??0,r=e.paddingBottom??0,i=e.maxPhysicalHeight??1e6,a=e.scrollbarVisibility??`auto`,o=e.scrollbarSize??10,s=e.role??`listbox`,c=e.rowRole??(s===`listbox`?`option`:`listitem`);this._gK=e.getKey??Mn,this._gT=e.getTemplateId??Nn,this._rM=_t(n),this.$h=t.use(B(e.initialHeight??0)),this.logicalHeight$=t.use(B(n+r)),this.focusedIndex$=t.use(B(-1)),this.selectedKeys$=t.use(B(kn));let l=t.use(B(!1));this._r=sn(t,e.autoHideDelay??800),this._sc=t.use(Lt({forceIntegerValues:!1,smoothScrollDuration:e.smoothScrollDuration??0})),this.$c=t.use(U([this.logicalHeight$,this.$h],(e,t)=>Et(e,t,i))),this.compressed$=t.use(U(this.$c,e=>e.compressed)),this.scrollTop$=this._sc.scrollTop$,this._po=t.use(qt({maxIdle:e.maxIdleTemplates??16,create:(e,t)=>{let n=Xe(),r=this._I[t],i=n.use(B(r)),a=n.use(B(t)),o=U([a,this.focusedIndex$],(e,t)=>e>=0&&e===t),s=U([i,a,this.selectedKeys$],(e,t,n)=>t>=0&&n.has(this._gK(e,t))),l=this._rr(e),u;try{let e=l(n,{item$:i,index$:a,focused$:o,selected$:s});u=Ne(e)?n.h(e):e}catch(e){throw n.dispose(),e}return{el:n.h(`div`,{className:`embra-list-row`,attrs:{role:c,"data-embra-list-row":``,"data-focused":$t(o),"data-selected":$t(s),"aria-selected":this._sM===`none`?void 0:$t(s)},style:{position:`absolute`,top:`0`,left:`0`,right:`0`,willChange:`transform`,pointerEvents:`auto`}},u),data:{$i:i,$x:a,_at:null,_i:r,_ix:-1,_tt:-1,_y:NaN,_h:NaN,_gn:0},dispose:n.dispose}}})),this._sp=this._iV?null:t.h(`div`,{className:`embra-list-spacer`,attrs:{"aria-hidden":`true`,"data-embra-list-spacer":``},style:{position:`absolute`,top:`0`,left:`0`,width:`1px`,pointerEvents:`none`}}),this._cv=t.h(`div`,{style:{position:`absolute`,top:`0`,left:`0`,right:`0`}}),this._rw=t.h(`div`,{className:`embra-list-rows`,attrs:{"data-embra-list-rows":``},style:{position:this._iV?`sticky`:`absolute`,top:`0`,left:`0`,width:`100%`,height:`100%`,overflow:`hidden`,contain:`strict`},on:{click:e=>{let t=this._fR(e.target);t<0||h(()=>{this.focusedIndex$.set(t),this._sT(t,e)})},dblclick:e=>{let t=this._fR(e.target);t<0||this._o.onActivate?.(this._I[t],t,e)}}},this._cv),this.viewport=t.h(`div`,{id:`${this._id}-viewport`,className:`embra-list-viewport`,attrs:{"data-embra-list-viewport":``},style:{position:`relative`,width:`100%`,height:`100%`,overflowY:this._iV?`hidden`:`auto`,overflowX:`hidden`,scrollbarWidth:`none`},setup:(e,t)=>{t.use(at(e,e=>{let t=Math.round(e.contentRect.height);if(t!==this.$h.peek()){this._B=!0;try{this.$h.set(t),this._u()}finally{this._B=!1}this._lT=-1,this._sS(this.scrollTop$.peek()),this._sy(!1)}})),this._iV||t.use(q(e,`scroll`,()=>{let t=e.scrollTop;if(Math.abs(t-this._lT)<1)return;this._lT=t;let n=Dt(t,this.$c.peek());this._fN=!0;try{this._sc.setPosition({scrollTop:n})}finally{this._fN=!1}this._r._pl()},{passive:!0})),t.use(q(e,`wheel`,this._oW,{passive:!1}))}},this._sp,this._rw);let u=t.h(Gt({orientation:`vertical`,visibleSize$:this.$h,scrollSize$:this.logicalHeight$,scrollPosition$:this.scrollTop$,visibility$:cn[a],active$:U([l,this._r.active$],(e,t)=>e||t),size:o,controlsId:`${this._id}-viewport`,onScrollTo:this.scrollTo,onWheel:this._oW})),d=U(this.scrollTop$,e=>e>0),f=U([this.scrollTop$,this.$h,this.logicalHeight$],(e,t,n)=>n>t&&e+t<n-1);t.use(this.scrollTop$.subscribe(e=>{this._fN||this._sS(e),this._B||this._sy(!1)},{sync:!0,immediate:!1}));try{t.use(e.items$.subscribe(this._sI,{sync:!0}))}catch(e){throw this.dispose(),e}this.el=t.h(`div`,{id:this._id,className:en(`embra-list`,e.className),tabIndex:0,attrs:{role:s,"aria-label":e.ariaLabel,"aria-multiselectable":this._sM===`multiple`?`true`:void 0,"aria-activedescendant":U(this.focusedIndex$,e=>e>=0?`${this._id}-row-${e}`:void 0),"data-embra-list":``,"data-compressed":$t(this.compressed$),"data-overflow-top":$t(d),"data-overflow-bottom":$t(f)},style:{position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`,outline:`none`},on:{pointerenter:()=>l.set(!0),pointerleave:()=>l.set(!1),keydown:e=>{let t=this.focusedIndex$.peek();if(this._o.onKeyDown?.(e,t)||this._I.length===0)return;let n=this.$h.peek();if(e.key===`ArrowDown`)e.preventDefault(),this._mF(t<0?0:t+1,e);else if(e.key===`ArrowUp`)e.preventDefault(),this._mF(t<=0?0:t-1,e);else if(e.key===`Home`)e.preventDefault(),this._mF(0,e);else if(e.key===`End`)e.preventDefault(),this._mF(this._I.length-1,e);else if(e.key===`PageDown`){e.preventDefault();let r=t>=0?this._rM.positionAt(t):this.scrollTop$.peek(),i=Math.min(this._I.length-1,this._rM.indexAt(r+Math.max(1,n)));this._mF(i,e)}else if(e.key===`PageUp`){e.preventDefault();let r=t>=0?this._rM.positionAt(t):this.scrollTop$.peek(),i=Math.max(0,this._rM.indexAt(Math.max(0,r-Math.max(1,n))));this._mF(i,e)}else e.key===`Enter`&&t>=0&&t<this._I.length&&(e.preventDefault(),this._o.onActivate?.(this._I[t],t,e))}}},this.viewport,u)}reveal(e,t=`auto`){if(e<0||e>=this._I.length)return;let n=this.$h.peek();if(n<=0)return;let r=this._rM.positionAt(e),i=this._rM.sizeAt(e),a=r+i,o=this.scrollTop$.peek(),s=o+n,c=null;t===`top`?c=r:t===`bottom`?c=a-n:t===`center`?c=r-(n-i)/2:r<o?c=r:a>s&&(c=a-n),c!==null&&this.scrollTo(c,!1)}updateItemHeight(e,t){if(e<0||e>=this._I.length)return;let n=this._rM.sizeAt(e);if(n===t)return;let r=this.scrollTop$.peek(),i=this._rM.positionAt(e);this._B=!0;try{this._rM.setSize(e,t),this._u(),i+n<=r&&this._sc.setPosition({scrollTop:r+(t-n)})}finally{this._B=!1}this._sS(this.scrollTop$.peek()),this._sy(!0)}setFocusedIndex(e){let t=this._I.length===0||e<0?-1:Math.min(e,this._I.length-1);this.focusedIndex$.set(t)}setSelection(e){this.selectedKeys$.set(new Set(e))}indexAt(e){return this._rM.indexAt(e)}refresh(){this._sy(!0)}dispose(){this._rd.clear(),this._K.length=0,this._s.dispose()}_sy(e){let t=this.$h.peek(),n=this.scrollTop$.peek(),r=this._o.overscan??4,i=this._I.length,a=0,o=0;if(i>0&&t>0){let e=this._rM.range(n,n+t);a=Math.max(0,e.start-r),o=Math.min(i,e.end+r)}let s=this._iV||this.compressed$.peek(),c=e||s!==this._vL;if(s?((c||Math.abs(n-this._O)>An)&&(this._O=a<o?this._rM.positionAt(a):0,c=!0),this._cv.style.transform=`translate3d(0, ${this._O-n}px, 0)`):c&&(this._O=0,this._cv.style.transform=``),this._vL=s,!c&&a===this._lS&&o===this._lE)return;this._lS=a,this._lE=o;let l=this._K,u=this._gn+=2,d=u+1;for(let e=a;e<o;e++){let t=this._I[e],n=this._gK(t,e);l[e-a]=n;let r=this._rd.get(n);r&&r.data._gn!==u&&this._gT(t,e)===r.templateId&&(r.data._gn=u)}h(()=>{this._po.transact(()=>{for(let[e,t]of this._rd)t.data._gn!==u&&(this._rd.delete(e),t.data._ix=-1,t.data.$x.set(-1),this._po.release(t));let t=a<o?this._rM.positionAt(a):0,n=this._O;for(let r=a;r<o;r++){let o=this._I[r],s=this._rM.sizeAt(r),c=l[r-a],u=this._rd.get(c);u||(u=this._po.acquire(this._gT(o,r),r),this._rd.set(c,u),u.connected||this._cv.appendChild(u.el)),u.data._gn=d,this._aR(u,r,o,i,t-n,s,e),t+=s}})})}_rr(e){let t=this._o.templates?.[e]??this._o.renderRow;if(!t)throw Error(`VirtualList: no renderer found for template "${e}"`);return t}_sS(e){if(this._iV)return;let t=Math.round(Ot(e,this.$c.peek()));Math.abs(this._lT-t)>=1&&(this._lT=t,this.viewport.scrollTop=t)}_aR(e,t,n,r,i,a,o){let s=e.el,c=e.data;c._y!==i&&(c._y=i,s.style.transform=`translate3d(0, ${i}px, 0)`),c._h!==a&&(c._h=a,s.style.height=`${a}px`);let l=c._ix!==t;l&&(c._ix=t,s.id=`${this._id}-row-${t}`,s.setAttribute(`data-index`,String(t)),s.setAttribute(`aria-posinset`,String(t+1)),c.$x.set(t));let u=c._tt!==r;u&&(c._tt=r,s.setAttribute(`aria-setsize`,String(r)));let d=c._i!==n;if(d&&(c._i=n,c.$i.set(n)),this._o.getRowAttrs&&(o||l||d||u)){let e=this._o.getRowAttrs(n,t,r),i=c._at;if(i){for(let t=i.length-1;t>=0;t--){let n=i[t];e[n]===void 0&&s.removeAttribute(n)}i.length=0}let a=i;for(let t in e){let n=e[t];n!==void 0&&(s.setAttribute(t,n),a||=c._at=[],a.push(t))}}}_u(){let e=this._rM.totalSize+(this._o.paddingBottom??0),t=this.$h.peek();if(this.logicalHeight$.set(e),this._sc.setDimensions({height:t,scrollHeight:e}),this._sp){let e=this.$c.peek(),t=e.physicalSize,n=e.compressed;if(t!==this._lP||n!==this._lC){this._lP=t,this._lC=n;let e=`${t}px`;this._sp.style.height=e,this._rw.style.position=n?`sticky`:`absolute`,this._rw.style.height=n?`100%`:e}}}_sT(e,t){if(this._sM===`none`||e<0||e>=this._I.length)return;let n=this._gK(this._I[e],e);if(this._sM===`single`){this._aI=e,this.selectedKeys$.set(new Set([n]));return}let r=new Set(this.selectedKeys$.peek());if(t.shiftKey&&this._aI>=0){let t=Math.min(this._aI,e),n=Math.max(this._aI,e);r.clear();for(let e=t;e<=n;e++)r.add(this._gK(this._I[e],e))}else t.ctrlKey||t.metaKey?(this._aI=e,r.has(n)?r.delete(n):r.add(n)):(this._aI=e,r.clear(),r.add(n));this.selectedKeys$.set(r)}_fR(e){let t=e;for(;t&&t!==this._rw;){let e=t.getAttribute(`data-index`);if(e!==null)return Number(e);t=t.parentElement}return-1}_mF(e,t){let n=Math.max(0,Math.min(e,this._I.length-1));h(()=>{this.focusedIndex$.set(n),this._sM!==`none`&&this._sT(n,t)}),this.reveal(n,`auto`)}};function Fn(e){return new Pn(e)}var In=[];function Ln(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}var Rn=class{constructor(e){this._s=Xe();let t=this._s;this._sM=e.selectionMode??`single`,this._oT=e.onToggle,this.model=t.use(Xt({collapseByDefault:e.collapseByDefault})),t.use(e.items$.subscribe(e=>this.model.setItems(e),{sync:!0})),e.filter$&&t.use(e.filter$.subscribe(e=>this.model.setFilter(e),{sync:!0})),this._rC=this.model.visibleNodes$.peek(),this.focusedKey$=t.use(B(null)),this.activeScopeKey$=t.use(U([this.focusedKey$,this.model.visibleNodes$],e=>{let t=e===null?void 0:this.model.getNode(e);return t?t.collapsible&&!t.collapsed&&t.hasChildren?t.key:t.parentKey:null}));let n=e=>(t,n)=>{let r=U([n.item$,n.index$,this.activeScopeKey$],(e,t,n)=>t<0||n===null||!this.model.isAncestor(n,e.key)?-1:this.model.getNode(n).depth);return e(t,{node$:n.item$,index$:n.index$,focused$:n.focused$,selected$:n.selected$,activeDepth$:r,toggle:e=>this._tN(n.item$.peek(),e)})},r;if(e.templates){let t=Object.create(null);for(let r in e.templates)t[r]=n(e.templates[r]);r={templates:t,getTemplateId:e.getTemplateId,renderRow:e.renderRow?n(e.renderRow):void 0}}else r={renderRow:n(e.renderRow)};try{this.list=t.use(Fn({items$:this.model.visibleNodes$,itemHeight:e.itemHeight,getKey:e=>e.key,selectionMode:e.selectionMode,overscan:e.overscan,paddingTop:e.paddingTop,paddingBottom:e.paddingBottom,scrollMode:e.scrollMode,smoothScrollDuration:e.smoothScrollDuration,maxPhysicalHeight:e.maxPhysicalHeight,maxIdleTemplates:e.maxIdleTemplates,initialHeight:e.initialHeight,scrollbarVisibility:e.scrollbarVisibility,scrollbarSize:e.scrollbarSize,autoHideDelay:e.autoHideDelay,role:`tree`,rowRole:`treeitem`,ariaLabel:e.ariaLabel,className:en(`embra-tree`,e.className),getRowAttrs:(t,n,r)=>{let i={"aria-level":String(t.depth+1),"aria-expanded":t.collapsible?Qt(!t.collapsed):void 0,"aria-setsize":String(t.visibleSiblingCount),"aria-posinset":String(t.visibleChildIndex+1),"data-depth":String(t.depth),"data-collapsible":Qt(t.collapsible),"data-collapsed":t.collapsible?Qt(t.collapsed):void 0};return e.getRowAttrs?Object.assign(i,e.getRowAttrs(t,n,r)):i},onActivate:(t,n,r)=>{e.onActivate?.(t,r)},onKeyDown:(t,n)=>{let r=this.model.visibleNodes$.peek(),i=n>=0&&n<r.length?r[n]:null;if(e.onKeyDown?.(t,i))return!0;if(!i)return!1;if(t.key===`ArrowRight`)return t.preventDefault(),i.collapsible&&i.collapsed?this._tN(i,t.altKey):n+1<r.length&&r[n+1].depth>i.depth&&this._fcN(r[n+1],n+1),!0;if(t.key===`ArrowLeft`){if(t.preventDefault(),i.collapsible&&!i.collapsed)this._tN(i,t.altKey);else if(i.parentKey!==null){let e=this.model.getIndex(i.parentKey);this._fcN(r[e],e)}return!0}return t.key===`*`?(t.preventDefault(),this.model.expandSiblings(i.key),!0):t.key===` `&&i.collapsible?(t.preventDefault(),this._tN(i,t.altKey),!0):!1},...r}))}catch(e){throw this.dispose(),e}t.use(this.list.focusedIndex$.subscribe(e=>{let t=this.model.visibleNodes$.peek();t===this._rC&&this.focusedKey$.set(e>=0&&e<t.length?t[e].key:null)},{sync:!0,immediate:!1})),t.use(this.model.visibleNodes$.subscribe(e=>{this._rC=e;let t=this.focusedKey$.peek(),n=-1;for(;t!==null&&(n=this.model.getIndex(t),!(n>=0));)t=this.model.getParentKey(t);this.focusedKey$.set(n>=0?t:null),this.list.setFocusedIndex(n)},{sync:!0,immediate:!1}));let i=t.use(U([this.list.scrollTop$,this.model.visibleNodes$,this.list.logicalHeight$],e=>e>0?this.list.indexAt(e):-1));this.stickyNodes$=t.use(U([i,this.model.visibleNodes$],(e,t)=>{if(e<0||e>=t.length)return In;let n=this.model.getAncestors(t[e].key);return n.length>0?n:In},{equal:Ln})),this.el=this.list.el,this.el.setAttribute(`data-embra-tree`,``),this.focusedIndex$=this.list.focusedIndex$,this.selectedKeys$=this.list.selectedKeys$}toggle(e,t){return this.model.toggle(e,t)}expand(e,t){return this.model.setCollapsed(e,!1,t)}collapse(e,t){return this.model.setCollapsed(e,!0,t)}expandAll(){this.model.expandAll()}collapseAll(){this.model.collapseAll()}setFocusedKey(e){let t=e===null?-1:this.model.getIndex(e);h(()=>{this.focusedKey$.set(t>=0?e:null),this.list.setFocusedIndex(t)})}reveal(e,t){if(!this.model.reveal(e))return!1;let n=this.model.getIndex(e);return this.list.reveal(n,t),h(()=>{this.focusedKey$.set(e),this.list.setFocusedIndex(n)}),!0}setFilter(e){this.model.setFilter(e)}dispose(){this._s.dispose()}_fcN(e,t){h(()=>{this.focusedKey$.set(e.key),this.list.setFocusedIndex(t),this._sM!==`none`&&this.list.setSelection([e.key])}),this.list.reveal(t,`auto`)}_tN(e,t=!1){this.model.toggle(e.key,t)&&this._oT?.(e,this.model.isCollapsed(e.key))}};function zn(e){return new Rn(e)}var Bn=Symbol.for(`@embra/stage/bridge`);function Vn(e){let t=e,n=t[Bn];return n||(n=new Map,t[Bn]=n),n}function Hn(e,t,n=window){let r=Vn(n);return r.set(e,t),()=>{r.get(e)===t&&r.delete(e)}}function Un(e,t=window){if(!e)return{ok:!1,reason:`Embedded canvas is missing frame bridge token.`};try{let n=t.parent;if(!n||n===t)return{ok:!1,reason:`Embedded canvas has no parent window host.`};let r=n[Bn];if(!r)return{ok:!1,reason:`Same-origin stage host bridge not found on parent window.`};let i=r.get(e);return i?{ok:!0,channel:i}:{ok:!1,reason:`Stage host bridge channel "${e}" is inactive or expired.`}}catch(e){return{ok:!1,reason:`Cannot access parent stage host bridge: ${e instanceof Error?e.message:String(e)}`}}}var Wn={text(e){return{kind:`text`,initial:e}},bool(e){return{kind:`bool`,initial:e}},number(e,t){return{kind:`number`,initial:e,...t?.min===void 0?{}:{min:t.min},...t?.max===void 0?{}:{max:t.max},...t?.step===void 0?{}:{step:t.step}}},select(e,t){return{kind:`select`,options:e,initial:t}}};function Gn(e){if(typeof e!=`object`||!e)return!1;let t=e.kind;return t===`text`||t===`bool`||t===`number`||t===`select`}function Kn(e){let t={};for(let n of Object.keys(e))t[n]=e[n].initial;return t}function qn(e,t){switch(e.kind){case`text`:return typeof t==`string`?{ok:!0,value:t}:{ok:!1};case`bool`:return typeof t==`boolean`?{ok:!0,value:t}:{ok:!1};case`number`:return typeof t==`number`&&Number.isFinite(t)?{ok:!0,value:t}:{ok:!1};case`select`:return e.options.some(e=>Object.is(e,t))?{ok:!0,value:t}:{ok:!1}}}function Jn(e,t){switch(e.kind){case`text`:return{ok:!0,value:t};case`bool`:return t===`1`||t===`true`?{ok:!0,value:!0}:t===`0`||t===`false`?{ok:!0,value:!1}:{ok:!1};case`number`:{if(t.trim()===``)return{ok:!1};let e=Number(t);return Number.isFinite(e)?{ok:!0,value:e}:{ok:!1}}case`select`:for(let n of e.options)if(String(n)===t)return{ok:!0,value:n};return{ok:!1}}}function Yn(e,t){switch(e.kind){case`bool`:return t?`1`:`0`;case`text`:case`number`:case`select`:return String(t)}}function Xn(e,t){let n=Kn(e);if(!t)return n;for(let r of Object.keys(e)){if(!Object.hasOwn(t,r))continue;let i=qn(e[r],t[r]);i.ok&&(n[r]=i.value)}return n}function Zn(e,t){let n={};for(let r of Object.keys(e)){if(!Object.hasOwn(t,r))continue;let i=qn(e[r],t[r]);i.ok&&!Object.is(i.value,e[r].initial)&&(n[r]=i.value)}return n}function Qn(e,t,n){let r={},i={};for(let a of Object.keys(e)){let o=e[a],s=qn(o,Object.hasOwn(t,a)?t[a]:o.initial),c=B(s.ok?s.value:o.initial);r[a]=c,i[a]=z(c,e=>{let t=qn(o,e);if(!t.ok)return;let r=c.get();Object.is(r,t.value)||(c.set(t.value),n?.(a,t.value))})}return{controls:i,setFromHost(t){h(()=>{for(let n of Object.keys(e)){if(!Object.hasOwn(t,n))continue;let i=qn(e[n],t[n]);i.ok&&r[n].set(i.value)}})},getValues(){let t={};for(let n of Object.keys(e))t[n]=r[n].get();return t},dispose(){for(let e of Object.keys(r))r[e].dispose()}}}function $n(e){return e}function er(e){return typeof e!=`number`||!Number.isFinite(e)||e<=0?null:Math.round(e)}function tr(e){return e==null?{width:null,height:null}:typeof e==`number`?{width:er(e),height:null}:{width:er(e.width),height:er(e.height)}}function nr(e){if(typeof e==`number`)return Number.isFinite(e)&&e>0;if(typeof e!=`object`||!e)return!1;let t=e,n=e=>e==null||typeof e==`number`&&Number.isFinite(e)&&e>0;return n(t.width)&&n(t.height)}function rr(e){if(!e||e.length===0)return[];let t=[],n=null;for(let r of e)Array.isArray(r)?(n=null,r.length>0&&t.push([...r])):(n||(n=[],t.push(n)),n.push(r));return t}function ir(e){if(!e)return[];let t=[],n=new Set,r=[e.start,e.center,e.end];for(let e of r)for(let r of rr(e))for(let e of r)if(e.initial!==void 0){if(n.has(e.id))throw Error(`Duplicate stateful toolbar tool ID "${e.id}".`);n.add(e.id),t.push(e)}return t}function ar(e,t){return e.parse?e.parse(t):typeof t==`string`?{ok:!0,value:t}:Object.is(t,e.initial)?{ok:!0,value:e.initial}:{ok:!1}}function or(e,t){return e.serialize?e.serialize(t):String(t)}function sr(e,t,n){let r={};for(let i of e){let e=i.initial;if(t&&Object.hasOwn(t,i.id)){let n=ar(i,t[i.id]);n.ok&&(e=n.value)}if(n&&Object.hasOwn(n,i.id)){let t=ar(i,n[i.id]);t.ok&&(e=t.value)}r[i.id]=e}return r}function cr(e,t){let n={},r=[],i=new Map;for(let t of e)i.set(t.id,t);for(let e of Object.keys(t)){let a=i.get(e);if(!a)continue;let o=ar(a,t[e]);o.ok?n[e]=o.value:r.push(`Invalid value "${String(t[e])}" for global "${e}".`)}return{values:n,errors:r}}function lr(e,t,n){let r={};for(let i of e){let e=Object.hasOwn(t,i.id)?t[i.id]:i.initial;if(n&&Object.hasOwn(n,i.id)){let t=ar(i,n[i.id]);r[i.id]=t.ok?t.value:e}else r[i.id]=e}return r}var ur=Symbol.for(`@embra/stage/definition`);function dr(e){return e?.trim()||void 0}function fr(e){return function(t){let n=t.scenes,r={};for(let e of Object.keys(n)){let t=n[e];if(typeof t==`function`)r[e]={name:e,controls:{},render:(...e)=>t(e[e.length-1])};else{let n=dr(t.description);r[e]={name:e,...n?{description:n}:{},...t.layout?{layout:t.layout}:{},...t.globals?{globals:t.globals}:{},...t.viewport===void 0?{}:{viewport:t.viewport},controls:t.controls??{},render:t.render}}}let i=dr(t.description),a={...t.title===void 0?{}:{title:t.title},...i?{description:i}:{},...t.layout===void 0?{}:{layout:t.layout},...t.globals===void 0?{}:{globals:t.globals},...t.viewport===void 0?{}:{viewport:t.viewport},renderer:e,scenes:r};return Object.defineProperty(a,ur,{value:!0,enumerable:!1}),a}}function pr(e){return typeof e==`object`&&!!e&&ur in e}function mr(e,t){let n=typeof e==`object`&&e?e.default:void 0;if(!pr(n))return{ok:!1,errors:[{source:`load`,message:`Stage module "${t}" must export a default stage created with defineStage().`}]};let r=[];n.layout!==void 0&&!hr(n.layout)&&r.push({source:`load`,message:`Stage "${t}" has invalid layout "${String(n.layout)}".`}),n.viewport!==void 0&&!nr(n.viewport)&&r.push({source:`load`,message:`Stage "${t}" has invalid viewport configuration.`});let i=Object.keys(n.scenes);i.length===0&&r.push({source:`load`,message:`Stage "${t}" must define at least one scene.`});for(let e of i){e.includes(`/`)&&r.push({source:`load`,message:`Scene name "${e}" in "${t}" must not contain "/".`});let i=n.scenes[e];i.layout!==void 0&&!hr(i.layout)&&r.push({source:`load`,message:`Scene "${e}" in "${t}" has invalid layout "${String(i.layout)}".`}),i.viewport!==void 0&&!nr(i.viewport)&&r.push({source:`load`,message:`Scene "${e}" in "${t}" has invalid viewport configuration.`});for(let n of Object.keys(i.controls))Gn(i.controls[n])||r.push({source:`load`,message:`Control "${n}" in scene "${e}" of "${t}" is invalid.`})}return r.length>0?{ok:!1,errors:r}:{ok:!0,stage:n}}function hr(e){return e===`padded`||e===`centered`||e===`fullscreen`}function Q(e,t){if(t instanceof Error)return{source:e,message:t.message||t.name||`Error`,...t.stack?{stack:t.stack}:{}};if(typeof t==`string`)return{source:e,message:t};try{return{source:e,message:JSON.stringify(t)??String(t)}}catch{return{source:e,message:String(t)}}}function gr(e){if(!e||typeof e!=`object`)return null;let t=e;if(!t.tagName)return null;let n=t.src||t.href;return n?`Failed to load <${t.tagName.toLowerCase()}>: ${n}`:`Failed to load <${t.tagName.toLowerCase()}>`}function _r(e=window,t){let n=e.console??console,r=[],i=new WeakSet,a=new Set,o=!1,s=(e,n,s)=>{if(o)return;if(typeof n==`object`&&n){if(i.has(n))return;i.add(n)}let c=n===void 0&&s!==void 0?{source:e,message:s}:Q(e,n),l=`${c.message}
${c.stack??``}`;a.has(l)||(a.add(l),r.push(c),t?.(c))},c=e=>{let t=e;if(t.error!==void 0&&t.error!==null){s(`error`,t.error);return}let n=gr(e.target);n?s(`error`,void 0,n):s(`error`,void 0,t.message||`Uncaught error`)},l=e=>{s(`unhandledrejection`,e.reason)},u=n.error;return n.error=(...e)=>{u.apply(n,e);let t=e.find(e=>e instanceof Error);if(t){s(`console.error`,t);return}let r=e.map(e=>typeof e==`string`?e:Q(`console.error`,e).message).join(` `);s(`console.error`,void 0,r||`console.error`)},e.addEventListener(`error`,c,!0),e.addEventListener(`unhandledrejection`,l),{getErrors(){return r.slice()},clear(){r.length=0,a.clear()},dispose(){o||(o=!0,e.removeEventListener(`error`,c,!0),e.removeEventListener(`unhandledrejection`,l),n.error=u)}}}function vr(e){if(!e?.scopeLeaks)return`not-applicable`;let t=i(),n=K({name:`stage:probe`});try{return t.size>0?`active`:`inactive`}finally{n.dispose(),t.stop()}}function yr(e){return{name:e.name,kind:e.kind,disposed:e.disposed,size:e.size,children:e.children.map(yr),...e.createdAt===void 0?{}:{createdAt:e.createdAt},...e.disposedAt===void 0?{}:{disposedAt:e.disposedAt}}}function br(e){return e.map(yr)}function xr(){return new Promise(e=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(()=>e()):setTimeout(e,16)})}function Sr(){return new Promise(e=>{setTimeout(()=>{setTimeout(e,0)},0)})}async function Cr(e){await e?.(),await xr(),await xr(),await e?.(),await Sr()}function wr(e){return e.replace(/\\/g,`/`).replace(/^\.\//,``).replace(/^\/+|\/+$/g,``)}function Tr(e,t){let n=e.replace(/\\/g,`/`).replace(/^\.\//,``).replace(/^\/+/,``);if(t!==void 0&&t!==``){let e=wr(t);e!==``&&n.startsWith(`${e}/`)&&(n=n.slice(e.length+1))}return n.replace(/\.stage\.(ts|tsx)$/,``)}function Er(e,t){let n=new Map;for(let r of Object.keys(e)){let i=Tr(r,t),a=n.get(i);a||(a=[],n.set(i,a)),a.push({file:r,loader:e[r]})}let r=[],i=new Map,a=[];for(let[e,t]of n)if(t.length>1)a.push({id:e,files:t.map(e=>e.file)});else{let n={id:e,file:t[0].file,loader:t[0].loader};r.push(n),i.set(e,n)}return r.sort((e,t)=>e.id.localeCompare(t.id)),{entries:r,byId:i,duplicates:a}}function Dr(e,t){return t?t.endsWith(`/`)?e.startsWith(t):e===t:!0}function Or(e){if(!e)return null;let t=Number(e);return!Number.isFinite(t)||t<=0?null:Math.round(t)}function kr(e){let t=new URLSearchParams(e),n=t.get(`check`)===`1`?`check`:t.get(`canvas`)===`1`?`canvas`:`shell`,r=Object.create(null),i=Object.create(null);for(let[e,n]of t.entries())e.startsWith(`g.`)&&e.length>2?r[e.slice(2)]=n:e.startsWith(`c.`)&&e.length>2&&(i[e.slice(2)]=n);return{mode:n,discover:t.get(`discover`)===`1`,embedded:t.get(`embedded`)===`1`,frame:t.get(`frame`),stage:t.get(`stage`),scene:t.get(`scene`),filter:t.get(`filter`),width:Or(t.get(`w`)),height:Or(t.get(`h`)),globalsRaw:r,controlsRaw:i}}function Ar(e,t){let n={};for(let r of Object.keys(e)){if(!Object.hasOwn(t,r))continue;let i=Jn(e[r],t[r]);i.ok&&(n[r]=i.value)}return n}var jr=[`canvas`,`check`,`discover`,`embedded`,`frame`,`stage`,`scene`,`filter`,`w`,`h`];function Mr(e){for(let t of jr)e.searchParams.delete(t);let t=[];for(let n of e.searchParams.keys())(n.startsWith(`c.`)||n.startsWith(`g.`))&&t.push(n);for(let n of t)e.searchParams.delete(n)}function Nr(e,t,n,r){if(n){if(t&&t.length>0)for(let i of t){if(!Object.hasOwn(n,i.id))continue;let t=r&&Object.hasOwn(r,i.id)?r[i.id]:i.initial;Object.is(n[i.id],t)||e.searchParams.set(`g.${i.id}`,or(i,n[i.id]))}else for(let t of Object.keys(n)){let r=n[t];r!==void 0&&e.searchParams.set(`g.${t}`,String(r))}}}function Pr(e,t,n){if(t&&n)for(let r of Object.keys(t)){if(!Object.hasOwn(n,r))continue;let i=t[r],a=n[r];Object.is(a,i.initial)||e.searchParams.set(`c.${r}`,Yn(i,a))}}function Fr(e,t){let n=new URL(e);return Mr(n),t.stage&&n.searchParams.set(`stage`,t.stage),t.scene&&n.searchParams.set(`scene`,t.scene),Nr(n,t.tools,t.globals,t.baselineGlobals),t.width&&t.width>0&&n.searchParams.set(`w`,String(Math.round(t.width))),t.height&&t.height>0&&n.searchParams.set(`h`,String(Math.round(t.height))),Pr(n,t.schema,t.controls),n.toString()}function Ir(e,t){let n=new URL(e);return Mr(n),n.searchParams.set(`canvas`,`1`),t.stage&&n.searchParams.set(`stage`,t.stage),t.scene&&n.searchParams.set(`scene`,t.scene),Nr(n,t.tools,t.globals,t.baselineGlobals),Pr(n,t.schema,t.controls),n.toString()}function Lr(e,t){let n=new URL(Ir(e,t));return t.embedded&&n.searchParams.set(`embedded`,`1`),t.discover&&n.searchParams.set(`discover`,`1`),n.searchParams.set(`frame`,t.frame),n.toString()}function Rr(e,t){return e.trim()||t||`Embra Stages`}function zr(e,t,n){if(!e)return n;let r=e.split(`/`).filter(Boolean).pop();return`${t?`${r} / ${t}`:r} \xB7 ${n}`}function Br(e,t,n){n.body&&(n.body.style.margin=`0`),e.style.boxSizing=`border-box`,e.style.minHeight=`100vh`,t===`fullscreen`?(e.style.padding=`0`,e.style.width=`100%`,e.style.display=`block`,e.style.alignItems=``,e.style.justifyContent=``):t===`centered`?(e.style.padding=`16px`,e.style.width=`100%`,e.style.display=`flex`,e.style.alignItems=`center`,e.style.justifyContent=`center`):(e.style.padding=`16px`,e.style.width=`100%`,e.style.display=`block`,e.style.alignItems=``,e.style.justifyContent=``)}async function Vr(e,t,n,r=`padded`){let i=Un(t.frame,n);if(!i.ok)throw Error(i.reason);let a=[],o=[];for(let n of e.entries)if(Dr(n.id,t.stage))try{let e=mr(await n.loader(),n.file);if(!e.ok){o.push({file:n.file,status:`invalid-definition`,message:e.errors.map(e=>e.message).join(`; `)});continue}let t=e.stage,i=t.layout??r,s=Object.keys(t.scenes).map(e=>{let n=t.scenes[e];return{name:e,...n.description?{description:n.description}:{},...n.layout?{layout:n.layout}:{},controls:n.controls}});a.push({id:n.id,file:n.file,title:t.title??n.id,...t.description?{description:t.description}:{},layout:i,scenes:s})}catch(e){let t=Q(`load`,e);o.push({file:n.file,status:`load-error`,message:t.message,...t.stack?{stack:t.stack}:{}})}i.channel.onDiscoverResult?.({stages:a,fileErrors:o})}function Hr(e,t,n){let r=n.createElement(`pre`);r.setAttribute(`data-stage-error`,`true`),r.style.margin=`16px`,r.style.padding=`12px 14px`,r.style.borderRadius=`6px`,r.style.background=`#2a1210`,r.style.color=`#ffd5cc`,r.style.border=`1px solid #fb4a1b`,r.style.fontFamily=`ui-monospace, SFMono-Regular, Menlo, monospace`,r.style.fontSize=`12px`,r.style.whiteSpace=`pre-wrap`,r.textContent=t,e.textContent=``,e.appendChild(r)}async function Ur(e,t,n,r,a,o){let s=t.layout??`padded`;if(r.discover){await Vr(n,r,o,s);let e={list:a.list,status:async()=>({stage:r.stage,scene:null,globals:{},viewport:{width:o.innerWidth,height:o.innerHeight},mounted:!1,controls:{},errors:[],leakTracking:null,leakCount:null,leaks:null}),set:async()=>e.status(),mount:async()=>e.status(),unmount:async()=>e.status(),check:a.check};return o.__EMBRA_STAGE__=e,e}let c=o.document,l=[],u=null,d=ir(t.toolbar);if(r.embedded){let t=Un(r.frame,o);t.ok?u=t.channel:(l.push({source:`bridge`,message:t.reason}),e&&Hr(e,t.reason,c))}let f,p=_r(o,()=>{f?.()}),m=null,h=null,g=null;if(l.length===0){if(r.stage!==null){let e=n.duplicates.find(e=>e.id===r.stage);e?l.push({source:`load`,message:`Duplicate stage ID "${e.id}" from: ${e.files.join(`, `)}`}):(m=n.byId.get(r.stage)??null,m||l.push({source:`load`,message:`Stage "${r.stage}" not found.`}))}else n.entries.length>0?m=n.entries[0]:l.push({source:`load`,message:`No stages available.`})}if(m&&l.length===0)try{let e=mr(await m.loader(),m.file);if(!e.ok)l.push(...e.errors);else{h=e.stage;let t=Object.keys(h.scenes);r.scene===null?g=h.scenes[t[0]]:(g=Object.hasOwn(h.scenes,r.scene)?h.scenes[r.scene]:null,g||l.push({source:`load`,message:`Scene "${r.scene}" not found in stage "${m.id}".`}))}}catch(e){l.push(Q(`load`,e))}let _=e;_||l.push({source:`load`,message:`Missing target container element.`});let v=sr(d,h?.globals,g?.globals),y={...v},b=B({...v}),x=o.matchMedia?.(`(prefers-color-scheme: dark)`),S=B(x?.matches?`dark`:`light`);!u&&x&&q(x,`change`,e=>{S.set(e.matches?`dark`:`light`)});let C={window:o,document:c,stage:m?.id??r.stage,scene:g?.name??r.scene,colorScheme$:S},w=new Map,T=new Map,E=async(e,t)=>{for(let n of d){let r=e[n.id];if(!t&&T.has(n.id)&&Object.is(T.get(n.id),r))continue;let i=w.get(n.id);if(i){w.delete(n.id);try{i()}catch(e){l.push(Q(`load`,e))}}if(T.set(n.id,r),n.apply)try{let e=await n.apply(r,C);typeof e==`function`&&w.set(n.id,e)}catch(e){l.push(Q(`load`,e))}}},D=!1,O=null,k=null,A=null,ee=null,j=null,te=null,M=g?Kn(g.controls):{},N=()=>({stage:m?.id??r.stage,scene:g?.name??r.scene,globals:{...y},viewport:{width:Math.round(o.innerWidth),height:Math.round(o.innerHeight)},mounted:D,controls:{...M},errors:[...l,...p.getErrors()],leakTracking:ee,leakCount:j,leaks:te});f=()=>{u?.onStatusChange?.(N())};let P=async()=>{if(!D&&!O&&!A&&!k)return N();try{O&&(await O.dispose(),await O.flush?.()),await Sr()}catch(e){l.push(Q(`error`,e))}finally{if(A){let e=A.leaks();j=A.size,te=br(e),A.stop(),A=null}O=null,k?.dispose(),k=null,D=!1,_.textContent=``,f?.()}return N()},F=async()=>{if((D||O||A)&&await P(),!h||!g||!_||l.length>0)return l.length>0&&_&&!r.embedded&&Hr(_,l.map(e=>e.message).join(`
`),c),f?.(),N();let e=g.layout??h.layout??s;Br(_,e,c),p.clear();let t=vr(h.renderer.capabilities);ee=t,j=null,te=null,k=Qn(g.controls,M,(e,t)=>{M[e]=t,u?.onControlsFromComponent?.({[e]:t}),f?.()}),A=t===`active`?i():null;let n=null;try{O=h.renderer.mount(_,g.render,{controls:k.controls,globals$:b,colorScheme$:S}),D=!0,f?.(),await Cr(()=>O?.flush?.())}catch(e){n=e,l.push(Q(`error`,e)),D=!1}return n===null?f?.():await P(),N()},ne=async e=>(g&&(M=e===null?Kn(g.controls):Xn(g.controls,{...M,...e}),k&&(k.setFromHost(M),await Cr(()=>O?.flush?.())),f?.()),N()),I={setControls:ne,setGlobals:async e=>{let t=cr(d,e);for(let e of t.errors)l.push({source:`load`,message:e});return y=lr(d,v,t.values),b.set({...y}),await E(y,!1),D&&await Cr(()=>O?.flush?.()),f?.(),N()},setColorScheme:e=>{S.set(e)},mount:F,unmount:P,status:async()=>N()};if(u&&o.addEventListener&&o.addEventListener(`resize`,()=>f?.()),!r.embedded&&h&&m){let e=Rr(c.title,t.brand?.title);c.title=zr(h.title??m.id,g?.name??null,e)}let L=!0,re=r.globalsRaw;if(u)try{let e=h&&m?{title:h.title??m.id,...h.description?{description:h.description}:{},layout:h.layout??s,...h.globals?{stageGlobals:h.globals}:{},...g?.globals?{sceneGlobals:g.globals}:{},...h.viewport===void 0?{}:{stageViewport:h.viewport},...g?.viewport===void 0?{}:{sceneViewport:g.viewport},scenes:Object.keys(h.scenes).map(e=>({name:e,...h.scenes[e].description?{description:h.scenes[e].description}:{},...h.scenes[e].layout?{layout:h.scenes[e].layout}:{},controls:h.scenes[e].controls})),activeScene:g?g.name:null,controls:g?g.controls:{}}:{title:r.stage??`Error`,layout:s,scenes:[],activeScene:null,controls:{}},t=await u.onCanvasReady?.(e,I);t?.deferMount===!0&&(L=!1),g&&t?.controls&&(M=Xn(g.controls,t.controls)),t?.globals&&(re=t.globals),t?.colorScheme&&S.set(t.colorScheme)}catch(e){l.push(Q(`bridge`,e))}else if(g){let e=Ar(g.controls,r.controlsRaw);M=Xn(g.controls,e)}if(l.length===0){let e=cr(d,re);for(let t of e.errors)l.push({source:`load`,message:t});y=lr(d,v,e.values),b.set({...y})}if(l.length===0&&t.setup)try{await t.setup(C)}catch(e){l.push(Q(`load`,e))}l.length===0&&await E(y,!0);let ie={list:a.list,status:async()=>N(),set:ne,mount:F,unmount:P,check:a.check};return o.__EMBRA_STAGE__=ie,L&&l.length===0&&h&&g?await F():l.length>0&&(_&&!r.embedded&&Hr(_,l.map(e=>e.message).join(`
`),c),f?.()),ie}var Wr=1e4,Gr=1024,Kr=768,qr=0;function Jr(e){return qr+=1,`${e}-${Date.now()}-${qr}`}function Yr(e,t,n){return new Promise((r,i)=>{let a=setTimeout(()=>{i(Error(`${n} timed out after ${t}ms`))},t);e.then(e=>{clearTimeout(a),r(e)},e=>{clearTimeout(a),i(e)})})}function Xr(e,t,n,r){let i=e.createElement(`iframe`);return i.setAttribute(`data-stage-runner`,`true`),i.style.width=`${n}px`,i.style.height=`${r}px`,i.style.border=`0`,i.style.position=`fixed`,i.style.left=`0`,i.style.top=`0`,i.style.opacity=`0.01`,i.style.pointerEvents=`none`,i.style.zIndex=`2147483646`,i.src=t,e.body.appendChild(i),i}function Zr(e,t,n,r){return{id:e.id,file:e.file,title:e.title,...e.description?{description:e.description}:{},layout:e.layout,scenes:e.scenes.map(i=>({name:i.name,...i.description?{description:i.description}:{},...i.layout?{layout:i.layout}:{},controls:i.controls,url:Ir(t,{stage:e.id,scene:i.name,tools:n,globals:r})}))}}async function Qr(e,t,n,r=e.timeoutMs??Wr,i=window){let a=Er(e.stages,e.root),o=ir(e.toolbar),s=[],c=[],l=i.location.href;for(let e of a.duplicates)Dr(e.id,t)&&c.push({file:e.files[0],files:e.files,status:`invalid-definition`,errors:[{source:`load`,message:`Duplicate stage ID "${e.id}" resolved from: ${e.files.join(`, `)}`}]});for(let e of a.entries){if(!Dr(e.id,t))continue;let a=Jr(`discover`),u,d,f=new Promise((e,t)=>{u=()=>e(),d=t}),p=Hn(a,{onDiscoverResult(e){for(let t of e.stages)s.push(Zr(t,l,o,n));for(let t of e.fileErrors)c.push({file:t.file,status:t.status,errors:[{source:`load`,message:t.message,...t.stack?{stack:t.stack}:{}}]});u()}},i),m=Lr(l,{stage:e.id,discover:!0,frame:a}),h=Xr(i.document,m,320,240);h.addEventListener(`error`,()=>{d(Error(`Failed to load discovery frame for "${e.file}"`))},{once:!0});try{await Yr(f,r,`Discovery for "${e.file}"`)}catch(t){let n=Q(t instanceof Error&&t.message.includes(`timed out`)?`timeout`:`load`,t);c.push({file:e.file,status:n.source===`timeout`?`timeout`:`load-error`,errors:[n]})}finally{p(),h.remove()}}return{stages:s,fileErrors:c}}async function $r(e,t={},n=window){let r=t.timeoutMs??e.timeoutMs??Wr,i=tr(e.viewport),a=t.width&&t.width>0?Math.round(t.width):i.width??Gr,o=t.height&&t.height>0?Math.round(t.height):i.height??Kr,s=ir(e.toolbar),c=n.location.href,{stages:l,fileErrors:u}=await Qr(e,t.stage,t.globals,r,n),d=[];for(let e of l)for(let n of e.scenes){let r=`${e.id}/${n.name}`;(!t.filter||r.includes(t.filter))&&d.push({id:r,stageId:e.id,sceneName:n.name})}let f=[],p=0;for(let e of d){let i=performance.now(),l=Ir(c,{stage:e.stageId,scene:e.sceneName,tools:s,globals:t.globals}),u=Jr(`check`),d,m,h=new Promise((e,t)=>{d=e,m=t}),g=Hn(u,{async onCanvasReady(e,n){return d(n),{...t.globals?{globals:t.globals}:{},deferMount:!0}}},n),_=Lr(c,{stage:e.stageId,scene:e.sceneName,tools:s,globals:t.globals,embedded:!0,frame:u}),v=Xr(n.document,_,a,o);v.addEventListener(`error`,()=>{m(Error(`Failed to load scene frame for "${e.id}"`))},{once:!0});let y=`incomplete`,b=[],x=null,S=null,C=null,w=!1;try{let t=await Yr(h,r,`Load "${e.id}"`),n=await Yr(t.status(),r,`Status "${e.id}"`);if(n.errors.length>0)y=`load-error`,b=[...n.errors];else{w=!0,p+=1,await Yr(t.mount(),r,`Mount "${e.id}"`);let n=await Yr(t.unmount(),r,`Unmount "${e.id}"`);b=[...n.errors],x=n.leakTracking,S=n.leakCount,C=n.leaks;let i=x===`active`&&S!==null&&S>0;y=b.length>0||i?`fail`:x===`not-applicable`||x===`active`&&S===0?`pass`:`incomplete`}}catch(e){let t=Q(e instanceof Error&&e.message.includes(`timed out`)?`timeout`:`load`,e);b=[t],y=t.source===`timeout`?`timeout`:w?`fail`:`load-error`,S=null,C=null}finally{g(),v.remove()}f.push({id:e.id,status:y,durationMs:Math.round(performance.now()-i),url:l,viewport:{width:a,height:o},errors:b,leakTracking:x,leakCount:S,leaks:C})}let m=f.length,h=0,g=0,_=0;for(let e of f)e.status===`pass`?h+=1:e.status===`incomplete`?_+=1:g+=1;return{ok:u.length===0&&m>0&&m===p&&p===h,matched:m,executed:p,passed:h,failed:g,incomplete:_,fileErrors:u,scenes:f}}async function ei(e,t,n,r=window){let i=tr(t.viewport),a={list:()=>Qr(t,void 0,n.globals,t.timeoutMs,r),status:async()=>({stage:n.stage??null,scene:null,globals:{...n.globals},viewport:{width:n.width??i.width??Gr,height:n.height??i.height??Kr},mounted:!1,controls:{},errors:[],leakTracking:null,leakCount:null,leaks:null}),set:async()=>a.status(),mount:async()=>a.status(),unmount:async()=>a.status(),check:e=>$r(t,{...n,...e},r)};r.__EMBRA_STAGE__=a;let o=await $r(t,n,r),s=e??r.document.body,c=r.document.getElementById(`stage-report`);c&&c.remove();let l=r.document.createElement(`pre`);return l.id=`stage-report`,l.setAttribute(`data-stage-check`,`done`),l.textContent=JSON.stringify(o,null,2),s.appendChild(l),a}var ti=fr({mode:`controls`,capabilities:{scopeLeaks:!0},mount(e,t,n){let r=Ze(e,t(n.controls,{globals$:n.globals$,colorScheme$:n.colorScheme$}));return{dispose(){r()},flush(){se()}}}});function ni(e){let t=Zn(e.schema,e.status.controls),n=e.status.viewport.width,r=e.status.viewport.height,i=e.width??(n>0?n:null),a=e.height??(r>0?r:null),o=Fr(e.baseHref,{stage:e.stageId,scene:e.sceneName,tools:e.tools,baselineGlobals:e.baselineGlobals,globals:e.status.globals,width:i,height:a,schema:e.schema,controls:e.status.controls}),s=Ir(e.baseHref,{stage:e.stageId,scene:e.sceneName,tools:e.tools,baselineGlobals:e.baselineGlobals,globals:e.status.globals,schema:e.schema,controls:e.status.controls}),c=[`Stage/Scene: ${e.stageId&&e.sceneName?`${e.stageId}/${e.sceneName}`:e.stageId??`(none)`}`,`File: ${e.file??`(unknown)`}`,`Globals: ${Object.keys(e.status.globals).length>0?JSON.stringify(e.status.globals):`{}`}`,`Viewport: ${n}x${r}`,`Mounted: ${e.status.mounted?`yes`:`no`}`,`Controls (non-default): ${Object.keys(t).length>0?JSON.stringify(t):`{}`}`,`Errors: ${e.status.errors.length}`];for(let t of e.status.errors)c.push(`  - [${t.source}] ${t.message}`);return c.push(`Leak Tracking: ${e.status.leakTracking??`pending`} | Leak Count: ${e.status.leakCount??`null`}`),c.push(`Shell URL: ${o}`),c.push(`Canvas URL: ${s}`),c.join(`
`)}var ri=Symbol.for(`@embra/stage/manifest`),ii=`@embra/stage:manifest`;function ai(e){return e[ri]}var oi={eclipse:`i-lucide-eclipse`,sun:`i-lucide-sun`,moon:`i-lucide-moon`,ban:`i-lucide-ban`,palette:`i-lucide-palette`,grid:`i-lucide-grid-2x2`,swatch:`i-lucide-swatch-book`,globe:`i-lucide-globe`,monitor:`i-lucide-monitor`,"arrow-left-right":`i-lucide-arrow-left-right`};function si(e){if(typeof e==`function`)return e();if(typeof e==`string`){if(Object.hasOwn(oi,e))return Z(`span`,{className:`st-icon ${oi[e]}`,attrs:{"aria-hidden":`true`}});if(e.trimStart().startsWith(`<svg`)){let t=Z(`span`,{className:`st-icon-raw`,attrs:{"aria-hidden":`true`}});return t.innerHTML=e,t}return Z(`img`,{className:`st-icon-img`,src:e,alt:``,attrs:{"aria-hidden":`true`}})}return e.cloneNode(!0)}function ci(e,t){return t==null?null:Ne(t)?e.h(t):ui(t)?e.h(X(t,(e,t)=>t===null?null:si(t))):si(t)}function li(e){return e.icon===void 0||e.icon===null?Z(`option`,{value:e.value},e.label):Z(`option`,{value:e.value},Z(`span`,{className:`select-option-icon`,attrs:{"aria-hidden":`true`}},si(e.icon)),Z(`span`,e.label))}function ui(e){return typeof e==`object`&&!!e&&`get`in e}function di(e){return ui(e)?U(e,String):String(e)}function fi(e,t,n){return e?!t||n!==void 0&&n:!1}function pi(e,t){let n=t.icon!==void 0&&t.icon!==null,r=t.label!==void 0,i=fi(n,r,t.compact),a={...t.extraAttrs};return t.title===void 0?n&&r&&t.compact!==void 0&&(a.title=t.label):a.title=t.title,t.ariaLabel===void 0?n&&r&&t.compact!==void 0&&(a[`aria-label`]=t.label):a[`aria-label`]=t.ariaLabel,e.h(`button`,{type:`button`,className:ui(i)?We(`btn`,{"btn-icon":i}):i?`btn btn-icon`:`btn`,attrs:a,on:{click:t.onClick}},ci(e,t.icon),r?e.h(`span`,{hidden:i},t.label):null)}function mi(e,t){return e.h(`div`,{className:`segmented`,attrs:{role:`group`,"aria-label":t.ariaLabel}},...t.options.map(n=>e.h(`button`,{type:`button`,className:`btn`,attrs:{...n.title===void 0?{}:{title:n.title},"data-active":U(t.value$,e=>String(Object.is(e,n.value)))},on:{click:()=>t.onChange(n.value)}},n.label)))}function hi(e,t){let n=U(U(t.value$,e=>t.options.findIndex(t=>Object.is(t.value,e))),e=>e>=0?String(e):`__custom__`),r=U(t.value$,e=>t.customLabel?t.customLabel(e):String(e)),i=t.icon!==void 0&&t.icon!==null,a=t.options.map((e,t)=>Z(`option`,{value:String(t)},e.label)),o=t.heading?[e.h(`option`,{value:`__custom__`,disabled:!0,hidden:!0},r),Z(`optgroup`,{attrs:{label:t.heading}},Z(`legend`,t.heading),...a)]:[e.h(`option`,{value:`__custom__`,disabled:!0,hidden:!0},r),...a];return e.h(`div`,{className:`select-wrap`,attrs:i?{"data-has-icon":`true`}:void 0},i?e.h(`span`,{className:`select-icon`,attrs:{"aria-hidden":`true`}},ci(e,t.icon)):null,e.h(`select`,{className:`select`,attrs:{"aria-label":t.ariaLabel,title:t.ariaLabel},value:n,on:{change:e=>{let n=Number(e.currentTarget.value),r=t.options[n];r&&t.onChange(r.value)}}},...o))}function gi(){return{button(e){return J(t=>{let n={};return e.active!==void 0&&(n[`data-active`]=di(e.active)),pi(t,{icon:e.icon,label:e.label,compact:e.compact,title:e.title,ariaLabel:e.ariaLabel,extraAttrs:n,onClick:e.onClick})})},toggle(e){return J(t=>{let n=U(e.pressed$,String);return pi(t,{icon:e.icon,label:e.label,compact:e.compact,title:e.title,ariaLabel:e.ariaLabel,extraAttrs:{"aria-pressed":n,"data-active":n},onClick:e.onToggle})})},select(e){return J(t=>{let n=new Map;for(let t of e.options)t.icon!==void 0&&t.icon!==null&&n.set(t.value,t.icon);let r=e.icon,i=r!=null,a=n.size>0?U(e.value$,e=>n.has(e)||i):i,o=n.size>0?t.h(X(e.value$,(e,t)=>{let i=n.get(t);return i===void 0?ci(e,r):si(i)})):ci(t,r),s=e.options.map(li),c=e.heading?[Z(`optgroup`,{attrs:{label:e.heading}},Z(`legend`,e.heading),...s)]:s;return t.h(`div`,{className:`select-wrap`,attrs:ui(a)?{"data-has-icon":U(a,String)}:a?{"data-has-icon":`true`}:void 0},o===null?null:t.h(`span`,{className:`select-icon`,attrs:{"aria-hidden":`true`}},o),t.h(`select`,{className:`select`,attrs:{"aria-label":e.ariaLabel,...e.title===void 0?{}:{title:e.title}},value:e.value$,on:{change:t=>e.onChange(t.currentTarget.value)}},...c))})},segmented(e){return J(t=>ui(e.compact)?t.h(`div`,{className:`toolbar-control`},t.h(X(e.compact,(t,n)=>n?hi(t,e):mi(t,e)))):e.compact?hi(t,e):mi(t,e))},readout(e){return J(t=>t.h(`span`,{className:`viewport-readout`},e))}}}var _i=`@embra/stage:prefs`,vi=0;function yi(){return vi+=1,`shell-${Date.now()}-${vi}`}function bi(e,t,n){return{stage:e,scene:t,globals:{...n},viewport:{width:0,height:0},mounted:!1,controls:{},errors:[],leakTracking:null,leakCount:null,leaks:null}}function xi(e,t){return Zn(e,Xn(e,t))}function Si(e){let t={shellThemeMode:`system`};try{let n=e.localStorage?.getItem(_i);if(!n)return t;let r=JSON.parse(n);return{shellThemeMode:r.shellThemeMode===`light`||r.shellThemeMode===`dark`||r.shellThemeMode===`system`?r.shellThemeMode:`system`}}catch{return t}}function Ci(e,t){try{e.localStorage?.setItem(_i,JSON.stringify(t))}catch{}}function wi(e){let t;for(let n of e)n.description&&(t||={},t[n.name]=n.description);return t}function Ti(e,t,n,r){let i=e.toolbar??{},a=ir(i),o=new Map;for(let e of a)o.set(e.id,e);let s=n.stage&&t.byId.has(n.stage)?n.stage:t.entries[0]?.id??null,c=K({name:`stage:shell`}),l=Si(r),u=new Map,d=ai(r);if(d)for(let e of t.entries){let t=d[e.id];t&&u.set(e.id,{title:t.title,...t.description?{description:t.description}:{},scenes:t.scenes})}let f=tr(e.viewport),p=n.width!==null||n.height!==null,m=cr(a,n.globalsRaw).values,g=c.use(B(s)),_=c.use(B(n.scene)),v=c.use(B(f)),y=c.use(B(p?{width:n.width,height:n.height}:null)),b=c.use(V(()=>{let e=y.get();return e?e.width:v.get().width})),x=c.use(V(()=>{let e=y.get();return e?e.height:v.get().height})),S=c.use(B(void 0)),C=c.use(B(void 0)),w=c.use(U([S,C],(e,t)=>sr(a,e,t))),T=c.use(B(m)),E=c.use(U([w,T],(e,t)=>lr(a,e,t))),D=c.use(B(!0)),O=c.use(B(l.shellThemeMode)),k=c.use(B(!1)),A=r.matchMedia?.(`(prefers-color-scheme: dark)`);A&&(k.set(A.matches),c.use(q(A,`change`,e=>{k.set(e.matches)})));let ee=c.use(V(()=>{let e=O.get();return e===`system`?k.get()?`dark`:`light`:e}));c.use(ee.subscribe(e=>{z?.setColorScheme?.(e)},{sync:!0,immediate:!1}));let j=c.use(B(u)),te=Rr(r.document.title,e.brand?.title),M=c.use(U([g,_,j],(e,t,n)=>e?zr(n.get(e)?.title||e,t,te):te)),N=c.use(U([g,_,j],(e,t,n)=>{if(e&&t)return n.get(e)?.sceneDescriptions?.[t]})),P=c.use(B({})),F=c.use(B({})),ne=c.use(B({width:0,height:0})),I=c.use(B(bi(s,n.scene,E.get()))),L=c.use(U([I,ne,E],(e,t,n)=>({...e,globals:n,viewport:t.width>0?t:e.viewport}))),re=c.use(B(``)),ie=c.use(U(I,e=>e.controls)),ae=c.use(U([g,_,w,E,P,ie],(e,t,n,i,o,s)=>Ir(r.location.href,{stage:e,scene:t,tools:a,baselineGlobals:n,globals:i,schema:o,controls:s}))),oe=gi(),se=new Set,ce=!1;c.use(q(r,ii,e=>{let n=e.detail;if(!n)return;let r=j.get(),i=new Map;for(let e of t.entries){let t=n[e.id],a=r.get(e.id);t?i.set(e.id,{title:t.title,...t.description?{description:t.description}:{},scenes:t.scenes,...a?.sceneDescriptions?{sceneDescriptions:a.sceneDescriptions}:{}}):a&&se.has(e.id)&&i.set(e.id,a)}j.set(i)}));let R=Object.keys(n.controlsRaw).length>0?n.controlsRaw:null,z=null,le=null,H=yi(),W=()=>{let e=L.get(),t=Fr(r.location.href,{stage:g.get(),scene:_.get(),tools:a,baselineGlobals:w.get(),globals:E.get(),width:b.get(),height:x.get(),schema:P.get(),controls:e.controls});try{r.history.replaceState(null,``,t)}catch{}},ue=()=>{le?.(),z=null;let t=g.get(),n=_.get();if(!t){re.set(`about:blank`);return}let i=yi();H=i,le=Hn(i,{async onCanvasReady(n,r){if(i!==H)return{};z=r,se.add(t);let a=new Map(j.get()),o=wi(n.scenes);a.set(t,{title:n.title,...n.description?{description:n.description}:{},scenes:n.scenes.map(e=>e.name),...o?{sceneDescriptions:o}:{}});let s,c;return h(()=>{j.set(a),n.activeScene&&_.set(n.activeScene),P.set(n.controls),S.set(n.stageGlobals),C.set(n.sceneGlobals),v.set(tr(n.sceneViewport??n.stageViewport??e.viewport));let r={...F.peek()};R&&=(r={...Ar(n.controls,R),...r},null);let i=xi(n.controls,r);F.set(i),s=Xn(n.controls,i),c=E.get(),I.set({...I.peek(),stage:t,scene:n.activeScene,globals:c,controls:s})}),W(),{controls:s,globals:c,colorScheme:ee.get()}},onControlsFromComponent(e){if(i!==H)return;let t=xi(P.get(),{...F.get(),...e});F.set(t),W()},onStatusChange(e){i===H&&I.set(e)}},r),re.set(Lr(r.location.href,{stage:t,scene:n,tools:a,baselineGlobals:w.get(),globals:E.get(),embedded:!0,frame:i}))},G=(e,t=null)=>{if(g.get()===e&&t===_.get())return;R=null;let n=j.get().get(e),r=t??n?.scenes[0]??null;h(()=>{F.set({}),P.set({}),S.set(void 0),C.set(void 0),v.set(f),g.set(e),_.set(r),I.set(bi(e,r,E.get()))}),W(),ue()},de=(e,t,n)=>{let r=E.get();if(W(),typeof e.reload==`function`?e.reload(t,n,{colorScheme:ee.get()}):e.reload)ue();else if(z){let e=H;z.setGlobals(r).then(t=>{e===H&&I.set(t)})}},fe=(e,t)=>{let n=o.get(e);if(!n)return;let r=ar(n,t);if(!r.ok)return;let i=E.get()[e];if(Object.is(i,r.value))return;let a={...T.get()},s=w.get()[e];Object.is(r.value,s)?delete a[e]:a[e]=r.value,T.set(a),de(n,i,r.value)},pe=e=>{let t=o.get(e);if(!t)return;let n=T.get();if(!Object.hasOwn(n,e))return;let r=E.get()[e],i={...n};delete i[e],T.set(i),de(t,r,E.get()[e])},me=(e,t)=>{let n=t===void 0?e===null?null:x.get():t;y.set({width:e,height:n}),W()},he=async e=>{let t=P.get();if(e===null)F.set({});else{let n=xi(t,{...F.get(),...e});F.set(n)}if(z){let t=await z.setControls(e);return I.set(t),W(),t}return W(),L.get()},ge=c.use(B(!1)),_e=(e,t=ge)=>({value$:U(E,t=>t[e.id]),set:t=>fe(e.id,t),reset:()=>pe(e.id),getGlobal:e=>E.get()[e],setGlobal:fe,viewportWidth$:b,viewportHeight$:x,setViewport:me,status$:L,compact$:t,ui:oe}),ve=()=>{Ci(r,{shellThemeMode:O.get()})},ye={list:()=>Qr(e,void 0,E.get(),e.timeoutMs,r),status:async()=>z?z.status():L.get(),set:he,mount:async()=>{if(!z)return L.get();let e=await z.mount();return I.set(e),e},unmount:async()=>{if(!z)return L.get();let e=await z.unmount();return I.set(e),e},check:t=>$r(e,t,r),dispose(){ce=!0,le?.(),le=null,z=null,c.dispose()}};return ue(),{scope:c,...e.brand?{brand:e.brand}:{},toolbar:i,activeStageId$:g,activeSceneName$:_,viewportWidth$:b,viewportHeight$:x,inspectorOpen$:D,shellThemeMode$:O,shellTheme$:ee,pageTitle$:M,stageMetaMap$:j,activeSceneDescription$:N,activeSchema$:P,canvasStatus$:L,iframeSrc$:re,canvasUrl$:ae,controlValues$:ie,globals$:E,api:ye,selectStage:G,setViewport:me,setViewportWidth:e=>{y.set({width:e,height:x.get()})},setMeasuredViewport:(e,t)=>{let n=Math.round(e),r=Math.round(t),i=ne.peek();(i.width!==n||i.height!==r)&&ne.set({width:n,height:r})},commitViewport:W,setPatch:he,setGlobal:fe,resetGlobal:pe,getToolContext:_e,toggleMount:()=>{L.get().mounted?ye.unmount():ye.mount()},setShellThemeMode:e=>{O.set(e),ve()},openInspector:()=>D.set(!0),toggleInspector:()=>D.set(!D.get()),copyForAgent:()=>{let e=g.get(),n=e?t.byId.get(e):null,i=ni({baseHref:r.location.href,stageId:e,file:n?.file??null,sceneName:_.get(),tools:a,baselineGlobals:w.get(),width:b.get(),height:x.get(),schema:P.get(),status:L.get()}),o=r.navigator;o?.clipboard?.writeText&&o.clipboard.writeText(i).catch(()=>{})},startBackgroundDiscovery:()=>{let n=t.entries.filter(e=>!j.get().has(e.id));n.length!==0&&(async()=>{for(let t of n){if(ce||se.has(t.id))continue;let{stages:n}=await Qr(e,t.id,E.get(),e.timeoutMs,r);if(ce||n.length===0)continue;let i=new Map(j.get());for(let e of n){if(se.has(e.id))continue;let t=wi(e.scenes);i.set(e.id,{title:e.title,...e.description?{description:e.description}:{},scenes:e.scenes.map(e=>e.name),...t?{sceneDescriptions:t}:{}})}j.set(i)}})()}}}function Ei(e){return J(t=>{let n=U(e.schema$,Object.keys),r=U(n,e=>e.length>0),i=(t,n)=>{let r=n.peek(),i=e.schema$.peek()[r],a=U(e.values$,e=>Object.hasOwn(e,r)?e[r]:i.initial);if(i.kind===`bool`){let n=z(U(a,Boolean),t=>e.onPatch({[r]:t}));return t.h(`label`,{className:`check-row`},Z(`span`,{className:`control-label`,title:r},r),t.h(`div`,{className:`check-control`},t.h(`input`,{type:`checkbox`,className:`switch`,setup:(e,t)=>t.use(Ue(e,n))})))}if(i.kind===`select`){let n=z(U(a,e=>{let t=i.options.findIndex(t=>Object.is(t,e));return String(Math.max(t,0))}),t=>{let n=i.options[Number(t)];n!==void 0&&e.onPatch({[r]:n})});return t.h(`div`,{className:`control-row`},Z(`span`,{className:`control-label`,title:r},r),t.h(`div`,{className:`select-wrap`},t.h(`select`,{className:`select`,setup:(e,t)=>t.use(He(e,n))},...i.options.map((e,t)=>Z(`option`,{value:String(t)},String(e)))),Z(`span`,{className:`select-chevron`},Z(`span`,{className:`st-icon i-lucide-chevron-down`,attrs:{"aria-hidden":`true`}}))))}if(i.kind===`number`){let n=U(a,String),o=t.h(`input`,{type:`number`,className:`input`,attrs:{min:i.min===void 0?null:String(i.min),max:i.max===void 0?null:String(i.max),step:i.step===void 0?null:String(i.step)},value:n,on:{input:t=>{let n=t.currentTarget.value.trim();if(n===``)return;let i=Number(n);Number.isFinite(i)&&e.onPatch({[r]:i})}}});if(i.min!==void 0&&i.max!==void 0){let a=t.h(`input`,{type:`range`,className:`input-range`,attrs:{min:String(i.min),max:String(i.max),step:i.step===void 0?null:String(i.step)},value:n,on:{input:t=>e.onPatch({[r]:Number(t.currentTarget.value)})}});return t.h(`div`,{className:`control-row`},Z(`span`,{className:`control-label`,title:r},r),t.h(`div`,{className:`range-group`},a,o))}return t.h(`div`,{className:`control-row`},Z(`span`,{className:`control-label`,title:r},r),o)}let o=z(U(a,String),t=>e.onPatch({[r]:t}));return t.h(`div`,{className:`control-row`},Z(`span`,{className:`control-label`,title:r},r),t.h(`input`,{type:`text`,className:`input`,setup:(e,t)=>t.use(He(e,o))}))};return t.h(`section`,{className:`panel-section`},t.h(`div`,{className:`panel-header`},Z(`span`,{className:`panel-title`},`Controls`),t.h(Y(r,t=>t.h(`button`,{type:`button`,className:`btn btn-icon`,attrs:{"aria-label":`Reset`,title:`Reset controls`},on:{click:()=>e.onPatch(null)}},Z(`span`,{className:`st-icon i-lucide-rotate-ccw`,attrs:{"aria-hidden":`true`}}))))),t.h(Y(r,t=>t.h(`div`,{className:`controls-grid`},t.h(rt(n,t=>`${t}:${e.schema$.peek()[t].kind}`,i))),()=>Z(`p`,{className:`empty-note`},`No controls`))))})}function Di(e){return J(t=>{let n=U(e.status$,e=>e.mounted),r=U(n,e=>e?`Unmount`:`Mount`),i=U(e.status$,e=>String(e.errors.length)),a=U(e.status$,e=>e.leakTracking??`pending`),o=U(e.status$,e=>e.leakCount===null?`—`:String(e.leakCount)),s=U(e.status$,e=>e.errors),c=U(e.status$,e=>e.leaks??[]);return t.h(`section`,{className:`panel-section`},t.h(`div`,{className:`panel-header`},Z(`span`,{className:`panel-title`},`Diagnostics`),t.h(`button`,{type:`button`,className:`btn btn-icon`,attrs:{"aria-label":r,title:U(n,e=>e?`Unmount scene to check leaks`:`Mount scene`)},on:{click:e.onToggleMount}},t.h(X(n,(e,t)=>Z(`span`,{className:t?`st-icon i-lucide-box`:`st-icon i-lucide-box-dashed`,attrs:{"aria-hidden":`true`}}))))),t.h(`div`,{className:`diag-meta`},t.h(`div`,{className:`diag-row`},Z(`span`,{className:`diag-row-label`},`Errors`),t.h(`span`,{className:`diag-row-value`},i)),t.h(`div`,{className:`diag-row`},Z(`span`,{className:`diag-row-label`},`Tracking`),t.h(`span`,{className:`diag-row-value`},a)),t.h(`div`,{className:`diag-row`},Z(`span`,{className:`diag-row-label`},`Leaks`),t.h(`span`,{className:`diag-row-value`},o))),t.h(rt(s,e=>`${e.source}:${e.message}:${e.stack??``}`,(e,t)=>e.h(`div`,{className:`diag-error`},e.h(`div`,U(t,e=>`[${e.source}] ${e.message}`)),e.h(Y(U(t,e=>!!e.stack),e=>e.h(`details`,Z(`summary`,`Stack`),e.h(`pre`,{className:`diag-stack`},U(t,e=>e.stack)))))))),t.h(rt(c,e=>`${e.kind}:${e.name??``}:${e.createdAt??``}`,(e,t)=>e.h(`div`,{className:`diag-error`},e.h(`div`,U(t,e=>`${e.name?`${e.name} (${e.kind})`:e.kind} [size=${e.size}]`)),e.h(Y(U(t,e=>!!e.createdAt),e=>e.h(`details`,Z(`summary`,`createdAt`),e.h(`pre`,{className:`diag-stack`},U(t,e=>e.createdAt)))))))))})}function Oi({description$:e}){return J(t=>{let n=t.use(B(!1)),r=t.use(B(!1)),i=t.use(V(()=>r.get()||n.get())),a=t.h(`p`,{className:`scene-desc`,attrs:{"data-expanded":U(n,String)}},e),o=0,s=()=>{n.peek()||r.set(a.scrollHeight>a.clientHeight+1)},c=()=>{o||=requestAnimationFrame(()=>{o=0,s()})};t.use(()=>{o&&=(cancelAnimationFrame(o),0)});let l=new ResizeObserver(s);return l.observe(a),t.use(()=>l.disconnect()),t.use(e.subscribe(()=>{n.set(!1),c()},{sync:!0})),t.h(`section`,{className:`panel-section scene-notes`},a,t.h(Y(i,e=>e.h(`button`,{type:`button`,className:`scene-desc-toggle`,attrs:{"aria-expanded":U(n,String)},on:{click:()=>{let e=!n.peek();n.set(e),e||c()}}},U(n,e=>e?`Show less`:`Show more`)))))})}var ki=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <title>@embra/stage</title>
  <path fill="#FB4A1B" d="M12.01 67.9H87.99A42 42 0 0 1 12.01 67.9ZM23.09 17.75A42 42 0 0 1 31.35 12.37L68.5 59.5H36.5ZM9.09 59.5A42 42 0 0 1 16.49 24.68L27.68 59.5ZM39.62 9.3A42 42 0 0 1 90.91 59.5H79.2Z" />
</svg>
`,Ai=`Embra Stages`,ji=[{mode:`system`,label:`System theme`,iconClass:`i-lucide-monitor`},{mode:`light`,label:`Light theme`,iconClass:`i-lucide-sun`},{mode:`dark`,label:`Dark theme`,iconClass:`i-lucide-moon`}];function Mi(e,t,n){let{entry:r,label:i,meta:a}=e,o=a.scenes,s=o.length>0;return{key:`stage:${r.id}`,data:{kind:`stage`,stageId:r.id,label:i,description:a.description,hasScenes:s,indentLevel:t},collapsible:s,collapsed:s&&r.id!==n,children:s?o.map((e,n)=>({key:`scene:${r.id}/${e}`,data:{kind:`scene`,stageId:r.id,sceneName:e,indentLevel:t,isFirst:n===0,isLast:n===o.length-1}})):void 0}}function Ni(e,t,n,r){let i=[];for(let n of e.stages)i.push(Mi(n,t,r));for(let n of e.folders.values())i.push(Ni(n,t+1,!1,r));return{key:`folder:${e.key}`,data:{kind:`folder`,name:e.name,indentLevel:t,isFirst:n},collapsible:!0,collapsed:!1,children:i}}function Pi(e,t,n){let r=[],i=new Map;for(let n of e){let e=t.get(n.id);if(!e)continue;let a=!!e.title,o=(e.title||n.id).split(`/`).filter(Boolean),s=o.pop();if(o.length===0){r.push({entry:n,label:s,meta:e});continue}let c=i,l=``,u;for(let e of o){let t=e.toLowerCase();l=l?`${l}/${t}`:t;let n=c.get(t);n?a&&!n.hasTitleName&&(n.name=e,n.hasTitleName=!0):(n={key:l,name:e,hasTitleName:a,folders:new Map,stages:[]},c.set(t,n)),u=n,c=n.folders}u.stages.push({entry:n,label:s,meta:e})}let a=[];for(let e of r)a.push(Mi(e,0,n));let o=a.length===0;for(let e of i.values())a.push(Ni(e,0,o,n)),o=!1;return a}function Fi(e){let t=e.data;return t.kind===`folder`?t.indentLevel>0?30:t.isFirst?26:38:t.kind===`stage`?30:26+(t.isFirst?2:0)+(t.isLast?4:1)}function Ii(e){let t=e?.title??Ai,n=[];if(e?.logo!==null){let t=Z(`span`,{className:`brand-mark`,attrs:{"aria-hidden":`true`}});e?.logo===void 0?t.innerHTML=ki:typeof e.logo==`string`?t.append(Z(`img`,{className:`brand-logo`,src:e.logo,alt:``})):typeof e.logo==`function`?t.append(e.logo()):t.append(e.logo),n.push(t)}return n.push(Z(`span`,{className:`brand-title`},t)),e?.href?Z(`a`,{className:`brand`,href:e.href},...n):Z(`div`,{className:`brand`},...n)}function Li(e,t,n){let r=[];for(let i of e){let e=t.get(i.id);if(!e)continue;let a=e.title||i.id,o=a.split(`/`).filter(Boolean),s=o[o.length-1],c=o.slice(0,-1).join(` / `),l=o.join(` / `),u=s.toLowerCase().indexOf(n);(u!==-1||a.toLowerCase().includes(n))&&r.push({key:i.id,kind:`stage`,stageId:i.id,sceneName:null,label:s,path:c,query:n,rank:u===0?0:u>0?1:2});for(let t of e.scenes){let e=t.toLowerCase().indexOf(n);e!==-1&&r.push({key:`${i.id}/${t}`,kind:`scene`,stageId:i.id,sceneName:t,label:t,path:l,query:n,rank:e===0?0:1})}}return r.sort((e,t)=>e.rank-t.rank),r}function Ri(e){return X(e,(e,{text:t,query:n})=>{let r=document.createDocumentFragment(),i=t.toLowerCase(),a=n.length,o=0,s=i.indexOf(n,o);for(;s!==-1;)s>o&&r.append(t.slice(o,s)),r.append(Z(`mark`,{className:`search-mark`},t.slice(s,s+a))),o=s+a,s=i.indexOf(n,o);return o<t.length&&r.append(t.slice(o)),r})}function zi(e){return J(t=>{let n=Ii(e.brand),r=Z(`span`,{className:`stage-credit-mark`,attrs:{"aria-hidden":`true`}});r.innerHTML=ki;let i=t.use(B(!1)),a=t.use(xn({openDelay:180,closeDelay:160,warmupTimeout:300})),o=U(e.filterQuery$,e=>e.trim().toLowerCase()),s=U(o,e=>e.length>0),c=U(e.filterQuery$,e=>e.length>0),l=U(e.metaMap$,t=>Pi(e.entries,t,e.activeStageId$.peek())),u=U([o,e.metaMap$],(t,n)=>t?Li(e.entries,n,t):[]),d=V(()=>s.get()?u.get().length>0?`results`:`empty`:`idle`),f=(t,n)=>{e.activeStageId$.peek()===t.stageId&&t.hasScenes?n():e.onSelectStage(t.stageId,null)},p=(t,n)=>{let r=t.data;r.kind===`folder`?n():r.kind===`stage`?f(r,n):e.onSelectStage(r.stageId,r.sceneName)},m=t.use(zn({items$:l,itemHeight:Fi,selectionMode:`none`,paddingTop:6,paddingBottom:12,initialHeight:600,scrollbarSize:8,ariaLabel:`Stages`,className:`sidebar-tree`,getRowAttrs:e=>({"aria-label":e.data.kind===`stage`?e.data.label:void 0}),onActivate:(e,t)=>{t.type===`keydown`&&p(e,()=>m.toggle(e.key))},getTemplateId:e=>e.data.kind,templates:{folder:(e,{node$:t,toggle:n})=>{let r=U(t,e=>e.data);return e.h(`div`,{className:`tree-folder-row`,attrs:{"data-nested":U(r,e=>String(e.indentLevel>0)),"data-first":U(r,e=>String(e.isFirst)),"data-collapsed":U(t,e=>String(e.collapsed))},style:{paddingLeft:U(r,e=>e.indentLevel>0?`${e.indentLevel*12}px`:``)}},e.h(`div`,{className:`tree-folder-head`,on:{click:()=>n()}},e.h(`span`,{className:`tree-folder-label`},U(r,e=>e.name)),Z(`span`,{className:`tree-folder-chevron st-icon i-lucide-chevron-right`,attrs:{"aria-hidden":`true`}})))},stage:(t,{node$:n,index$:r,toggle:i})=>{let o=U(n,e=>e.data),s=U([o,e.activeStageId$],(e,t)=>t===e.stageId),c=U(n,e=>e.collapsible&&!e.collapsed),l=U(s,String),u=U(c,String),d=U(o,e=>e.label),p=U([o,r],(e,t)=>t>=0&&e.description?e.stageId:null);return t.h(`div`,{className:`tree-stage`,style:{paddingLeft:U(o,e=>e.indentLevel>0?`${e.indentLevel*12}px`:``)}},t.h(`div`,{className:`tree-stage-row`,attrs:{"data-active":l,"data-open":u}},t.h(`div`,{className:`tree-stage-btn`,attrs:{"data-active":l,"data-has-scenes":U(o,e=>String(e.hasScenes)),"data-open":u},on:{click:()=>f(o.peek(),i)}},Z(`span`,{className:`tree-stage-chevron st-icon i-lucide-chevron-right`,attrs:{"aria-hidden":`true`}}),Z(`span`,{className:`tree-stage-icon st-icon i-lucide-box`,attrs:{"aria-hidden":`true`}}),t.h(`span`,{className:`tree-stage-label`},d)),t.h(X(p,(e,t)=>t?e.h(`button`,{type:`button`,tabIndex:-1,className:`tree-stage-info`,attrs:{"aria-label":U(d,e=>`${e} description`)},setup:(e,t)=>{let n=t.use(Dn(e,{content:e=>e.h(`p`,{className:`stage-info-desc`},U(o,e=>e.description)),side:`right`,align:`center`,offset:10,interactive:!0,group:a,className:`stage-info-tooltip`}));t.use(Be(e,`data-open`,t.use(U(n.open$,String)))),t.use(q(e,`click`,e=>{e.stopPropagation(),n.open()}))}},Z(`span`,{className:`st-icon i-lucide-info`,attrs:{"aria-hidden":`true`}})):null))))},scene:(t,{node$:n})=>{let r=U(n,e=>e.data),i=U([r,e.activeStageId$,e.activeSceneName$],(e,t,n)=>t===e.stageId&&n===e.sceneName);return t.h(`div`,{className:`tree-scene-wrap`,attrs:{"data-first":U(r,e=>String(e.isFirst)),"data-last":U(r,e=>String(e.isLast))},style:{paddingLeft:U(r,e=>e.indentLevel>0?`${e.indentLevel*12}px`:``)}},t.h(`div`,{className:`tree-scene-rail`},t.h(`div`,{className:`tree-scene-btn`,attrs:{"data-active":U(i,String)},on:{click:()=>{let t=r.peek();e.onSelectStage(t.stageId,t.sceneName)}}},Z(`span`,{className:`tree-scene-icon st-icon i-lucide-bookmark`,attrs:{"aria-hidden":`true`}}),t.h(`span`,{className:`tree-scene-label`},U(r,e=>e.sceneName)))))}}}));t.use(e.activeStageId$.subscribe(e=>{let t=`stage:${e}`;m.model.reveal(t),m.expand(t),m.list.reveal(m.model.getIndex(t),`auto`)},{sync:!0,immediate:!1}));let h=(t,n)=>{let r=n.peek(),i=U(n,e=>({text:e.label,query:e.query})),a=U(n,e=>e.path?{text:e.path,query:e.query}:null),o=V(()=>{let t=n.get();return e.activeStageId$.get()===t.stageId?t.kind===`stage`||e.activeSceneName$.get()===t.sceneName:!1}),s=r.kind===`scene`?`i-lucide-bookmark`:`i-lucide-box`;return t.h(`button`,{type:`button`,className:`search-result-btn`,attrs:{"data-kind":r.kind,"data-active":U(o,String)},on:{click:()=>{let t=n.peek();e.onSelectStage(t.stageId,t.sceneName)}}},Z(`span`,{className:`search-result-icon st-icon ${s}`,attrs:{"aria-hidden":`true`}}),t.h(`span`,{className:`search-result-body`},t.h(`span`,{className:`search-result-label`},t.h(Ri(i))),t.h(Y(a,(e,t)=>e.h(`span`,{className:`search-result-path`},e.h(Ri(t)))))))},g=t.h(`div`,{className:`sidebar-settings-menu`,attrs:{popover:`auto`},on:{toggle:e=>{i.set(e.newState===`open`)}}},t.h(`div`,{className:`overflow-row`},Z(`span`,{className:`overflow-label`},`Theme`),t.h(`div`,{className:`segmented`,attrs:{role:`group`,"aria-label":`Shell theme`}},...ji.map(n=>t.h(`button`,{type:`button`,className:`btn`,attrs:{title:n.label,"aria-label":n.label,"data-active":U(e.shellThemeMode$,e=>String(e===n.mode))},on:{click:()=>e.onSelectShellThemeMode(n.mode)}},Z(`span`,{className:`st-icon ${n.iconClass}`,attrs:{"aria-hidden":`true`}})))))),_=t.h(`footer`,{className:`sidebar-footer`}),v=U(i,String),y=t.h(`button`,{type:`button`,className:`btn btn-icon`,attrs:{title:`Settings`,"aria-label":`Settings`,"aria-haspopup":`true`,"aria-expanded":v,"data-active":v},on:{click:()=>{let e=y.getBoundingClientRect(),t=_.getBoundingClientRect(),n=y.ownerDocument.defaultView,r=n?n.innerHeight:0;if(g.style.left=`${Math.max(8,Math.round(t.left+12))}px`,g.style.bottom=`${Math.max(8,Math.round(r-e.top+6))}px`,g.style.width=`${Math.max(184,Math.round(t.width-24))}px`,typeof g.togglePopover==`function`)g.togglePopover();else{let e=!i.peek();g.toggleAttribute(`data-open`,e),i.set(e)}}}},Z(`span`,{className:`st-icon i-lucide-settings`,attrs:{"aria-hidden":`true`}}));_.append(Z(`a`,{className:`stage-credit`,href:`https://github.com/embrajs/stage`,attrs:{target:`_blank`,rel:`noopener noreferrer`}},r,Z(`span`,`embrajs/stage`)),y,g);let b=t.h(`input`,{type:`search`,className:`filter-input`,placeholder:`Filter stages...`,attrs:{"aria-label":`Filter stages`},on:{keydown:t=>{t.key===`Escape`&&e.filterQuery$.peek()&&(t.preventDefault(),e.filterQuery$.set(``))}},setup:(t,n)=>n.use(He(t,e.filterQuery$))});return t.h(`aside`,{className:`sidebar`},n,t.h(`div`,{className:`sidebar-search`},Z(`span`,{className:`search-icon`},Z(`span`,{className:`st-icon i-lucide-search`,attrs:{"aria-hidden":`true`}})),b,t.h(Y(c,t=>t.h(`button`,{type:`button`,className:`search-clear`,attrs:{"aria-label":`Clear filter`,title:`Clear filter`},on:{click:()=>{e.filterQuery$.set(``),b.focus()}}},Z(`span`,{className:`st-icon i-lucide-x`,attrs:{"aria-hidden":`true`}}))))),t.h(`nav`,{className:`tree`},t.h(`div`,{className:`tree-list`,hidden:s},m.el),t.h(X(d,(e,t)=>t===`results`?e.h(`div`,{className:`search-results`},e.h(rt(u,e=>e.key,h))):t===`empty`?Z(`p`,{className:`tree-empty`},`No matching stages`):null))),_)})}var Bi=new Set,Vi={center:0,start:1,end:2};function Hi(e,t){if(e.priority!==t.priority)return t.priority-e.priority;let n=Vi[e.slot]-Vi[t.slot];return n===0?e.index-t.index:n}function Ui(e,t,n,r,i,a){let o=0,s=0,c=-1,l=0;for(let a of e){if(a.slot!==t||!n.has(a.index))continue;let e=r?a.compactWidth:a.normalWidth;a.group===c?(l+=1,o+=i+e):(c=a.group,s+=1,l=1,o+=e)}return s>1&&(o+=(s-1)*(a+i*2)),l>0?o:0}function Wi(e,t,n,r,i,a){let{itemGap:o,slotGap:s,sepWidth:c,overflowButtonWidth:l}=a,u=Ui(e,`start`,t,n,o,c),d=Ui(e,`center`,t,n,o,c),f=Ui(e,`end`,t,n,o,c),p=r;return(f>0||i)&&(p+=c+o*2),f>0&&(p+=f),i&&(p+=l+(f>0?o:0)),u+d+p+s*2}function Gi(e){let{availableWidth:t,items:n,coreFullWidth:r,coreCompactWidth:i}=e;if(t<=0)return{compact:!1,overflowed:Bi};let a=new Set;for(let e of n)a.add(e.index);if(Wi(n,a,!1,r,!1,e)<=t)return{compact:!1,overflowed:Bi};if(Wi(n,a,!0,i,!1,e)<=t)return{compact:!0,overflowed:Bi};let o=new Set,s=[...n].sort(Hi);for(let r of s)o.add(r.index),Wi(n,o,!0,i,o.size<n.length,e)>t&&o.delete(r.index);let c=new Set;for(let e of n)o.has(e.index)||c.add(e.index);return{compact:!0,overflowed:c}}var Ki=4,qi=8,Ji=9,Yi=28;function Xi(e){if(typeof e.hidePopover==`function`)try{e.hidePopover()}catch{}else e.removeAttribute(`data-open`)}function Zi(e){return J(t=>{let n=t.use(B(!1)),r=t.use(B(0)),i=t.use(B(!1)),a=U(e.status$,e=>e.errors.length>0?{tone:`fail`,label:`${e.errors.length} err`}:e.leakTracking===`active`&&e.leakCount!==null&&e.leakCount>0?{tone:`fail`,label:`${e.leakCount} leaks`}:!e.mounted&&e.leakTracking!==null?e.leakTracking===`active`&&e.leakCount===0?{tone:`pass`,label:`0 leaks`}:{tone:`neutral`,label:`unmounted`}:null),o=U(a,e=>e===null),s=U(a,e=>e?.tone??`neutral`),c=U(a,e=>e?.label??``),l=U(e.copied$,e=>e?`Copied`:`Copy for Agent`),u=[],d={start:[],center:[],end:[]},f=[],p=(r,i)=>{let a=rr(i),o=[],s=0;for(let i of a){let a=[],c=Z(`div`,{className:`toolbar-group`});for(let o of i){let i=o.render(e.getToolContext(o,n));if(!i)continue;let l=t.h(`div`,{className:`toolbar-item`,attrs:{"data-tool-id":o.id}},Ne(i)?t.h(i):i),d=Z(`div`,{className:`overflow-control`}),p=Z(`div`,{className:`overflow-row`,hidden:!0},Z(`span`,{className:`overflow-label`},o.label??o.id),d),m={index:u.length,slot:r,group:s,priority:o.priority??0,el:l,groupEl:c,popoverRowEl:p,popoverControlEl:d,normalWidth:0,compactWidth:0};u.push(m),a.push(m),c.appendChild(l),f.push(p)}if(a.length===0)continue;let l=d[r].length>0?Z(`span`,{className:`toolbar-sep`}):null;l&&o.push(l),o.push(c),d[r].push({groupEl:c,sepEl:l,items:a}),s+=1}return o},m=p(`start`,e.toolbar?.start),h=p(`center`,e.toolbar?.center),g=p(`end`,e.toolbar?.end),_=t.h(`div`,{className:`toolbar-overflow-menu`,attrs:{popover:`auto`,role:`menu`,"aria-label":`More tools`},setup:(e,t)=>{t.use(q(e,`toggle`,e=>{i.set(e.newState===`open`)}))}},...f),v=U(i,String),y=t.h(`button`,{type:`button`,className:`btn btn-icon`,hidden:U(r,e=>e===0),attrs:{"aria-label":`More tools`,title:`More tools`,"aria-haspopup":`menu`,"aria-expanded":v,"data-active":v},on:{click:()=>{let e=y.getBoundingClientRect(),t=y.ownerDocument.defaultView,n=t?t.innerWidth:1024;if(_.style.top=`${Math.round(e.bottom+4)}px`,_.style.right=`${Math.max(8,Math.round(n-e.right))}px`,typeof _.togglePopover==`function`)_.togglePopover();else{let e=!i.peek();_.toggleAttribute(`data-open`,e),i.set(e)}}}},Z(`span`,{className:`st-icon i-lucide-ellipsis`,attrs:{"aria-hidden":`true`}})),b=Z(`span`,{className:`toolbar-sep`,hidden:g.length===0}),x=t.h(`div`,{className:`toolbar-core`},t.h(`button`,{type:`button`,className:`status-pill`,hidden:o,attrs:{"data-tone":s,title:`Open diagnostics`,"aria-label":U(a,e=>e?`Diagnostics: ${e.label}`:null)},on:{click:e.onOpenInspector}},t.h(`span`,{className:`status-dot`,attrs:{"data-tone":s}}),t.h(`span`,c)),t.h(`div`,{className:`toolbar-group`},t.h(`a`,{className:`btn btn-icon`,attrs:{href:e.canvasUrl$,target:`_blank`,rel:`noopener`,title:`Open isolated Canvas`,"aria-label":`Open isolated Canvas`}},Z(`span`,{className:`st-icon i-lucide-arrow-up-right`,attrs:{"aria-hidden":`true`}})),t.h(`button`,{type:`button`,className:`btn btn-icon`,attrs:{title:l,"aria-label":l},on:{click:e.onCopy}},t.h(X(e.copied$,(e,t)=>Z(`span`,{className:t?`st-icon i-lucide-check`:`st-icon i-lucide-copy`,attrs:{"aria-hidden":`true`}}))))),Z(`span`,{className:`toolbar-sep`}),t.h(`button`,{type:`button`,className:`btn btn-icon`,attrs:{"aria-label":`Toggle inspector`,title:`Toggle inspector`,"data-active":U(e.inspectorOpen$,String)},on:{click:e.onToggleInspector}},Z(`span`,{className:`st-icon i-lucide-panel-right`,attrs:{"aria-hidden":`true`}}))),S=0,C=!1,w=0,T=e=>{let t=Math.ceil(x.getBoundingClientRect().width);t>0&&(S=t);for(let t of u){if(t.el.parentNode!==t.groupEl)continue;let n=Math.ceil(t.el.getBoundingClientRect().width);n<=0||(e?t.compactWidth=n:t.normalWidth=n)}},E=()=>u.map(e=>({index:e.index,slot:e.slot,group:e.group,priority:e.priority,normalWidth:e.normalWidth,compactWidth:e.compactWidth>0?e.compactWidth:e.normalWidth})),D=e=>{if(e<=0)return;w=e,T(n.peek());let t=()=>({availableWidth:e,items:E(),coreFullWidth:S,coreCompactWidth:S,overflowButtonWidth:Yi,itemGap:Ki,slotGap:qi,sepWidth:Ji}),a=Gi(t());a.compact&&!C&&(n.set(!0),se(),T(!0),C=!0,a=Gi(t())),n.set(a.compact),r.set(a.overflowed.size);for(let e of u)a.overflowed.has(e.index)?(e.el.parentNode!==e.popoverControlEl&&e.popoverControlEl.appendChild(e.el),e.popoverRowEl.hidden=!1):(e.groupEl.appendChild(e.el),e.popoverRowEl.hidden=!0);for(let e of[`start`,`center`,`end`]){let t=0;for(let n of d[e]){let e=n.items.some(e=>!a.overflowed.has(e.index));n.groupEl.hidden=!e,n.sepEl&&(n.sepEl.hidden=!e||t===0),e&&(t+=1)}}let o=d.end.some(e=>!e.groupEl.hidden);b.hidden=!o&&a.overflowed.size===0,a.overflowed.size===0&&i.peek()&&(Xi(_),i.set(!1))},O=U([o,c],(e,t)=>`${e}:${t}`);return t.use(O.subscribe(()=>{w>0&&D(w)},{immediate:!1})),t.h(`header`,{className:`toolbar`,setup:(e,t)=>{t.use(at(e,e=>{D(Math.floor(e.contentRect.width))}))}},t.h(`div`,{className:`toolbar-slot toolbar-slot-start`},...m),t.h(`div`,{className:`toolbar-slot toolbar-slot-center`},...h),t.h(`div`,{className:`toolbar-slot toolbar-slot-end`},...g,y,b,x),_)})}function Qi({entries:e,store:t}){return J(n=>{let r=n.use(B(``)),i=n.use(B(!1)),a=n.use(B(!1)),o=n.use(ke()),s=n.h(`iframe`,{className:`canvas-frame`,title:`Stage Canvas`,attrs:{src:t.iframeSrc$,"data-dragging":U(i,String)},style:{width:U(t.viewportWidth$,e=>e===null?`100%`:`${e}px`),height:U(t.viewportHeight$,e=>e===null?`100%`:`${e}px`)},setup:(e,n)=>{n.use(at(e,e=>{t.setMeasuredViewport(e.contentRect.width,e.contentRect.height)}))}}),c=n.h(`div`,{className:`resize-handle`,title:`Drag to resize width`,setup:(e,n)=>{let r=0,a=0;n.use(ot(e,{onStart(e){e.preventDefault(),r=e.clientX,a=s.getBoundingClientRect().width||t.viewportWidth$.get()||768,i.set(!0)},onMove(e){let n=Math.max(200,Math.round(a+(e.clientX-r)));t.setViewportWidth(n)},onEnd(){i.set(!1),t.commitViewport()}}))}});return n.h(`div`,{className:`shell`,attrs:{"data-shell-theme":t.shellTheme$,"data-inspector":U(t.inspectorOpen$,e=>e?`open`:`closed`)}},n.h(zi({brand:t.brand,entries:e,metaMap$:t.stageMetaMap$,activeStageId$:t.activeStageId$,activeSceneName$:t.activeSceneName$,filterQuery$:r,shellThemeMode$:t.shellThemeMode$,onSelectStage:t.selectStage,onSelectShellThemeMode:t.setShellThemeMode})),n.h(Zi({toolbar:t.toolbar,getToolContext:t.getToolContext,status$:t.canvasStatus$,inspectorOpen$:t.inspectorOpen$,copied$:a,canvasUrl$:t.canvasUrl$,onCopy:()=>{t.copyForAgent(),a.set(!0),o.use(je(()=>a.set(!1),1200))},onOpenInspector:t.openInspector,onToggleInspector:t.toggleInspector})),n.h(`main`,{className:`canvas-area`,attrs:{"data-full":U(t.viewportWidth$,e=>String(e===null))}},n.h(`div`,{className:`frame-shell`},s,c)),n.h(`aside`,{className:`inspector`},n.h(Y(t.activeSceneDescription$,(e,t)=>e.h(Oi({description$:t})))),n.h(Ei({schema$:t.activeSchema$,values$:t.controlValues$,onPatch:e=>{t.setPatch(e)}})),n.h(Di({status$:t.canvasStatus$,onToggleMount:t.toggleMount}))))})}var $i=`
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
`;function ea(e,t,n,r,i){let a=i.document;if(n.duplicates.length>0){let t=n.duplicates.map(e=>`Duplicate stage ID "${e.id}" from:
  - ${e.files.join(`
  - `)}`).join(`

`);if(e){let n=e.shadowRoot??e.attachShadow({mode:`open`});n.innerHTML=``;let r=a.createElement(`style`);r.textContent=$i;let i=a.createElement(`div`);i.className=`fatal-error`,i.textContent=t,n.append(r,i)}throw Error(t)}let o=Ti(t,n,r,i);if(i.__EMBRA_STAGE__=o.api,e){let t=a.body,r=t.style.margin,i=t.style.overflow;t.style.margin=`0`,t.style.overflow=`hidden`,o.scope.use(()=>{t.style.margin=r,t.style.overflow=i});let s=a.title;o.scope.use(()=>{a.title=s}),o.scope.use(o.pageTitle$.subscribe(e=>{a.title=e},{sync:!0})),o.scope.use(Be(e,`data-shell-theme`,o.shellTheme$)),o.scope.use(()=>{e.removeAttribute(`data-shell-theme`)});let c=e.shadowRoot??e.attachShadow({mode:`open`});c.innerHTML=``;let l=a.createElement(`style`);l.textContent=$i;let u=a.createElement(`div`);c.append(l,u),o.scope.use(Ze(u,Qi({entries:n.entries,store:o}))),o.startBackgroundDiscovery()}return o.api}function ta(e,t){return typeof e==`string`?t.querySelector(e):e??null}function na(e){return{config:e,async mount(t=null,n=window){let r=ta(t,n.document),i=kr(n.location.search),a=Er(e.stages,e.root),o=Object.keys(i.globalsRaw).length>0?i.globalsRaw:void 0;return i.mode===`check`?ei(r,e,{stage:i.stage??void 0,filter:i.filter??void 0,globals:o,width:i.width??void 0,height:i.height??void 0,timeoutMs:e.timeoutMs},n):i.mode===`canvas`?Ur(r,e,a,i,{list:()=>Qr(e,void 0,o,e.timeoutMs,n),check:t=>$r(e,t,n)},n):ea(r,e,a,i,n)}}}var ra=e=>()=>Z(`span`,{className:`select-swatch`,style:{background:e},attrs:{"aria-hidden":`true`}}),ia=[{id:`default`,label:`Default`,icon:`swatch`},{id:`light`,label:`Light`,value:`#ffffff`,icon:ra(`#ffffff`)},{id:`dark`,label:`Dark`,value:`#161616`,icon:ra(`#161616`)},{id:`grid`,label:`Grid`,grid:!0,icon:`grid`}];function aa(e,t){let n=Array.isArray(e),r=n?e:ia,i=n?t:e,a=r.map(e=>({...e,label:e.label??e.id})),o=i?.id??`bg`,s=i?.initial??a[0].id,c=i?.label??`Background`,l=new Map;for(let e of a)l.set(e.id,e);let u=a.length===2&&!a[0].grid&&!a[0].value&&a[1].grid===!0;return $n({id:o,label:c,...i?.priority===void 0?{}:{priority:i.priority},initial:s,parse:e=>typeof e==`string`&&l.has(e)?{ok:!0,value:e}:{ok:!1},apply:(e,t)=>{let n=l.get(e),r=t.document.body;if(!n||!r||!n.grid&&!n.value)return;let i=r.style.background,a=r.style.backgroundColor,o=r.style.backgroundImage,s=r.style.backgroundSize,c=r.style.backgroundPosition;if(n.grid){let e=n.gridSize??16,t=e/2,i=n.value?`rgba(128, 128, 128, 0.16)`:`rgba(0, 0, 0, 0.06)`;r.style.backgroundColor=n.value??`#ffffff`,r.style.backgroundImage=`linear-gradient(45deg, ${i} 25%, transparent 25%), linear-gradient(-45deg, ${i} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${i} 75%), linear-gradient(-45deg, transparent 75%, ${i} 75%)`,r.style.backgroundSize=`${e}px ${e}px`,r.style.backgroundPosition=`0 0, 0 ${t}px, ${t}px -${t}px, -${t}px 0`}else r.style.background=n.value;return()=>{r.style.background=i,r.style.backgroundColor=a,r.style.backgroundImage=o,r.style.backgroundSize=s,r.style.backgroundPosition=c}},render:e=>{if(u){let[t,n]=a,r=n.icon===void 0?i?.icon===void 0?`grid`:i.icon:n.icon,o=U(e.value$,e=>e===n.id),s=U(o,e=>`${c}: ${e?n.label:t.label}`);return e.ui.toggle({pressed$:o,...r===null?{label:n.label}:{icon:r},ariaLabel:c,title:s,onToggle:()=>e.set(o.get()?t.id:n.id)})}let t=i?.icon===void 0?`swatch`:i.icon;return e.ui.select({value$:e.value$,heading:c,icon:t,options:a.map(e=>({value:e.id,label:e.label,...e.icon===void 0?{}:{icon:e.icon}})),ariaLabel:c,title:c,onChange:e.set})}})}var oa=[{value:`ltr`,label:`LTR`},{value:`rtl`,label:`RTL`}];function sa(e){let t=e?.id??`dir`,n=e?.initial??`ltr`,r=e?.label??`Direction`;return $n({id:t,label:r,...e?.priority===void 0?{}:{priority:e.priority},initial:n,parse:e=>e===`ltr`||e===`rtl`?{ok:!0,value:e}:{ok:!1},apply:(e,t)=>{let n=t.document.documentElement;return n.setAttribute(`dir`,e),()=>{n.getAttribute(`dir`)===e&&n.removeAttribute(`dir`)}},render:t=>t.ui.select({value$:t.value$,heading:r,icon:e?.icon===void 0?`arrow-left-right`:e.icon,options:oa,ariaLabel:r,title:r,onChange:t.set})})}function ca(e){let t=e.id??`locale`,n=e.label??`Locale`,r=e.setLangAttr??!0,i=e.options.map(e=>typeof e==`string`?{value:e,label:e}:{value:e.value,label:e.label,...e.icon===void 0?{}:{icon:e.icon}}),a=e.initial??i[0].value,o=new Set(i.map(e=>e.value));return $n({id:t,label:n,...e.priority===void 0?{}:{priority:e.priority},initial:a,parse:e=>typeof e==`string`&&o.has(e)?{ok:!0,value:e}:{ok:!1},apply:async(t,n)=>{let i=n.document.documentElement;r&&i.setAttribute(`lang`,t);let a=await e.apply?.(t,n);return()=>{a?.(),r&&i.getAttribute(`lang`)===t&&i.removeAttribute(`lang`)}},render:t=>t.ui.select({value$:t.value$,heading:n,icon:e.icon===void 0?`globe`:e.icon,options:i,ariaLabel:n,title:n,onChange:t.set})})}var la=[{id:`light`,label:`Light`,icon:`sun`},{id:`dark`,label:`Dark`,icon:`moon`}],ua=[{id:`auto`,label:`Auto`,icon:`eclipse`,light:`light`,dark:`dark`},...la];function da(e){return typeof e==`string`?{kind:`theme`,id:e,label:e}:`light`in e&&`dark`in e?{kind:`auto`,id:e.id,label:e.label??e.id,...e.icon===void 0?{}:{icon:e.icon},light:e.light,dark:e.dark}:{kind:`theme`,...e,label:e.label??e.id}}function fa(e,t){let n=Array.isArray(e),r=n?t:e,i=(n?e:r?.auto?ua:la).map(da),a=r?.id??`theme`,o=r?.initial??i[0].id,s=r?.label??`Theme`,c=r?.attr===void 0?`data-theme`:r.attr,l=r?.classPrefix,u=r?.colorScheme??!0,d=new Map;for(let e of i)d.set(e.id,e);let f=e=>{let t=d.get(e);return t?.kind===`theme`?t:void 0},p=(e,t)=>{let n=d.get(e);if(n)return n.kind===`theme`?n:f(t?n.dark:n.light)},m=async(e,t)=>{let n=t.document.documentElement;c!==null&&n.setAttribute(c,e.id);let i=[];if(e.attrs)for(let[t,r]of Object.entries(e.attrs))i.push([t,n.getAttribute(t)]),n.setAttribute(t,r);let a=[];if(l!==void 0&&a.push(`${l}${e.id}`),e.className){let t=e.className.trim();t&&a.push(...t.split(/\s+/))}for(let e of a)n.classList.add(e);let o=e.colorScheme===void 0?u&&(e.id===`light`||e.id===`dark`)?e.id:null:e.colorScheme,s=n.style.colorScheme;o!==null&&(n.style.colorScheme=o),e.load&&await e.load();let d=await e.apply?.(t),f=await r?.apply?.(e.id,t);return()=>{f?.(),d?.(),o!==null&&(n.style.colorScheme=s);for(let e of a)n.classList.remove(e);for(let e=i.length-1;e>=0;e--){let[t,r]=i[e];r===null?n.removeAttribute(t):n.setAttribute(t,r)}c!==null&&n.getAttribute(c)===e.id&&n.removeAttribute(c)}},h=i.some(e=>e.kind===`theme`&&e.load!==void 0);return $n({id:a,label:s,...r?.priority===void 0?{}:{priority:r.priority},initial:o,...h?{reload:(e,t,n)=>{let r=n.colorScheme===`dark`,i=p(e,r),a=p(t,r);return i?.load!==void 0&&i.load!==a?.load}}:{},parse:e=>typeof e==`string`&&d.has(e)?{ok:!0,value:e}:{ok:!1},apply:async(e,t)=>{let n=d.get(e);if(!n)return;if(n.kind===`theme`)return m(n,t);let r=f(t.colorScheme$.get()===`dark`?n.dark:n.light),i=r?await m(r,t):void 0,a=!1,o=0,s=t.colorScheme$.subscribe(e=>{let s=f(e===`dark`?n.dark:n.light);if(s===r||(i?.(),i=void 0,r=s,!s))return;let c=++o;m(s,t).then(e=>{a||c!==o?e():i=e})},{sync:!0,immediate:!1});return()=>{a=!0,o+=1,s(),i?.(),i=void 0}},render:e=>{let t=r?.icon===void 0?`eclipse`:r.icon;return e.ui.select({value$:e.value$,heading:s,icon:t,options:i.map(e=>({value:e.id,label:e.label,...e.icon===void 0?{}:{icon:e.icon}})),ariaLabel:s,title:s,onChange:e.set})}})}var pa=[{label:`Full`,width:null},{label:`375`,width:375},{label:`768`,width:768},{label:`1024`,width:1024}];function ma(e){let t=e?.id??`viewport`,n=e?.label??`Viewport`,r=e?.priority??10,i=e?.showReadout??!0,a=e?.presets?e.presets.map(e=>typeof e==`number`?{label:String(e),width:e}:e):pa,o=new Map;for(let e of a)o.set(e.width,e);let s=a.map(e=>({value:e.width,label:e.label}));return $n({id:t,label:n,priority:r,render:t=>J(r=>{let a=U(t.status$,e=>e.viewport.width>0?`${e.viewport.width}\xD7${e.viewport.height}`:`—`);return r.h(`div`,{className:`toolbar-group`},r.h(t.ui.segmented({value$:t.viewportWidth$,options:s,heading:n,icon:e?.icon===void 0?`monitor`:e.icon,ariaLabel:n,compact:t.compact$,customLabel:e=>e===null?`Full`:String(e),onChange:e=>{let n=o.get(e);t.setViewport(e,n?.height)}})),i?r.h(t.ui.readout(a)):null)})})}var ha=`modulepreload`,ga=function(e,t){return new URL(e,t).href},_a={},va={},ya=function(e){return e.pathname.endsWith(`.css`)},ba=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},$=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ga(t,n);let r=s(t),i=ya(r);return ba(_a,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?va[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ha,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete va[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(va[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},xa=Object.assign({"./diagnostics/leaks.stage.ts":()=>$(()=>import(`./leaks.stage-l7Us4k-G.js`),[],import.meta.url),"./dom-demo.stage.ts":()=>$(()=>import(`./dom-demo.stage-DOn-lWbs.js`),[],import.meta.url),"./react-demo.stage.tsx":()=>$(()=>import(`./react-demo.stage-ap9aRuQu.js`),[],import.meta.url),"./shell/controls-panel.stage.ts":()=>$(()=>import(`./controls-panel.stage-D13P0-QR.js`),__vite__mapDeps([0,1,2]),import.meta.url),"./shell/diagnostics-panel.stage.ts":()=>$(()=>import(`./diagnostics-panel.stage-DrqbK1SV.js`),__vite__mapDeps([3,2]),import.meta.url),"./shell/scene-notes.stage.ts":()=>$(()=>import(`./scene-notes.stage-Cu9zZ6n2.js`),__vite__mapDeps([4,1,2]),import.meta.url),"./shell/sidebar.stage.ts":()=>$(()=>import(`./sidebar.stage-vKAFyhNQ.js`),__vite__mapDeps([5,2]),import.meta.url),"./shell/toolbar.stage.ts":()=>$(()=>import(`./toolbar.stage-DXyYqBUc.js`),__vite__mapDeps([6,2]),import.meta.url)}),Sa=new URLSearchParams(window.location.search).get(`includeBroken`)===`1`?{...xa,"./diagnostics/broken.stage.ts":async()=>{throw Error(`Simulated stage import failure`)}}:xa,Ca=()=>$(()=>Promise.resolve({}),__vite__mapDeps([7]),import.meta.url);na({brand:{title:`@embra/stage`,href:`../`},stages:Sa,toolbar:{start:[[fa([{id:`auto`,label:`Auto`,icon:`eclipse`,light:`light`,dark:`dark`},{id:`light`,label:`Light`,icon:`sun`,load:Ca},{id:`dark`,label:`Dark`,icon:`moon`,load:Ca},{id:`unstyled`,label:`Unstyled`,icon:`ban`}]),aa([{id:`default`,label:`Default`},{id:`grid`,label:`Grid`,grid:!0}])],[sa(),ca({options:[{value:`en`,label:`EN`},{value:`zh`,label:`中文`}]})]],center:[ma()]}}).mount(`#app`);export{z as A,J as C,U as D,V as E,se as O,at as S,K as T,Z as _,ma as a,X as b,ti as c,zn as d,Be as f,rt as g,We as h,fa as i,B as j,R as k,xn as l,He as m,sa as n,fr as o,Ue as p,ca as r,Wn as s,aa as t,Dn as u,Ne as v,Y as w,Ze as x,q as y};