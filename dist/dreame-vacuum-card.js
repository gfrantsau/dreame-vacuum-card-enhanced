var w1=globalThis,_1=w1.ShadowRoot&&(w1.ShadyCSS===void 0||w1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,e2=Symbol(),D2=new WeakMap,n1=class{constructor(V,C,H){if(this._$cssResult$=!0,H!==e2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=C}get styleSheet(){let V=this.o,C=this.t;if(_1&&V===void 0){let H=C!==void 0&&C.length===1;H&&(V=D2.get(C)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),H&&D2.set(C,V))}return V}toString(){return this.cssText}},z2=e=>new n1(typeof e=="string"?e:e+"",void 0,e2),g=(e,...V)=>{let C=e.length===1?e[0]:V.reduce((H,L,r)=>H+(t=>{if(t._$cssResult$===!0)return t.cssText;if(typeof t=="number")return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+e[r+1],e[0]);return new n1(C,e,e2)},N2=(e,V)=>{if(_1)e.adoptedStyleSheets=V.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of V){let H=document.createElement("style"),L=w1.litNonce;L!==void 0&&H.setAttribute("nonce",L),H.textContent=C.cssText,e.appendChild(H)}},r2=_1?e=>e:e=>e instanceof CSSStyleSheet?(V=>{let C="";for(let H of V.cssRules)C+=H.cssText;return z2(C)})(e):e;var{is:Y5,defineProperty:J5,getOwnPropertyDescriptor:C3,getOwnPropertyNames:H3,getOwnPropertySymbols:V3,getPrototypeOf:L3}=Object,P1=globalThis,I2=P1.trustedTypes,e3=I2?I2.emptyScript:"",r3=P1.reactiveElementPolyfillSupport,A1=(e,V)=>e,t2={toAttribute(e,V){switch(V){case Boolean:e=e?e3:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,V){let C=e;switch(V){case Boolean:C=e!==null;break;case Number:C=e===null?null:Number(e);break;case Object:case Array:try{C=JSON.parse(e)}catch{C=null}}return C}},U2=(e,V)=>!Y5(e,V),W2={attribute:!0,type:String,converter:t2,reflect:!1,useDefault:!1,hasChanged:U2};Symbol.metadata??=Symbol("metadata"),P1.litPropertyMetadata??=new WeakMap;var w=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,C=W2){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(V,C),!C.noAccessor){let H=Symbol(),L=this.getPropertyDescriptor(V,H,C);L!==void 0&&J5(this.prototype,V,L)}}static getPropertyDescriptor(V,C,H){let{get:L,set:r}=C3(this.prototype,V)??{get(){return this[C]},set(t){this[C]=t}};return{get:L,set(t){let i=L?.call(this);r?.call(this,t),this.requestUpdate(V,i,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??W2}static _$Ei(){if(this.hasOwnProperty(A1("elementProperties")))return;let V=L3(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(A1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(A1("properties"))){let C=this.properties,H=[...H3(C),...V3(C)];for(let L of H)this.createProperty(L,C[L])}let V=this[Symbol.metadata];if(V!==null){let C=litPropertyMetadata.get(V);if(C!==void 0)for(let[H,L]of C)this.elementProperties.set(H,L)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let L=this._$Eu(C,H);L!==void 0&&this._$Eh.set(L,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let C=[];if(Array.isArray(V)){let H=new Set(V.flat(1/0).reverse());for(let L of H)C.unshift(r2(L))}else V!==void 0&&C.push(r2(V));return C}static _$Eu(V,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(V.set(H,this[H]),delete this[H]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return N2(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,C,H){this._$AK(V,H)}_$ET(V,C){let H=this.constructor.elementProperties.get(V),L=this.constructor._$Eu(V,H);if(L!==void 0&&H.reflect===!0){let r=(H.converter?.toAttribute!==void 0?H.converter:t2).toAttribute(C,H.type);this._$Em=V,r==null?this.removeAttribute(L):this.setAttribute(L,r),this._$Em=null}}_$AK(V,C){let H=this.constructor,L=H._$Eh.get(V);if(L!==void 0&&this._$Em!==L){let r=H.getPropertyOptions(L),t=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:t2;this._$Em=L;let i=t.fromAttribute(C,r.type);this[L]=i??this._$Ej?.get(L)??i,this._$Em=null}}requestUpdate(V,C,H,L=!1,r){if(V!==void 0){let t=this.constructor;if(L===!1&&(r=this[V]),H??=t.getPropertyOptions(V),!((H.hasChanged??U2)(r,C)||H.useDefault&&H.reflect&&r===this._$Ej?.get(V)&&!this.hasAttribute(t._$Eu(V,H))))return;this.C(V,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,C,{useDefault:H,reflect:L,wrapped:r},t){H&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,t??C??this[V]),r!==!0||t!==void 0)||(this._$AL.has(V)||(this.hasUpdated||H||(C=void 0),this._$AL.set(V,C)),L===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,r]of this._$Ep)this[L]=r;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[L,r]of H){let{wrapped:t}=r,i=this[L];t!==!0||this._$AL.has(L)||i===void 0||this.C(L,void 0,r,i)}}let V=!1,C=this._$AL;try{V=this.shouldUpdate(C),V?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw V=!1,this._$EM(),H}V&&this._$AE(C)}willUpdate(V){}_$AE(V){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(V){}firstUpdated(V){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[A1("elementProperties")]=new Map,w[A1("finalized")]=new Map,r3?.({ReactiveElement:w}),(P1.reactiveElementVersions??=[]).push("2.1.2");var d2=globalThis,G2=e=>e,T1=d2.trustedTypes,Q2=T1?T1.createPolicy("lit-html",{createHTML:e=>e}):void 0,J2="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,C5="?"+P,t3=`<${C5}>`,N=document,p1=()=>N.createComment(""),m1=e=>e===null||typeof e!="object"&&typeof e!="function",p2=Array.isArray,M3=e=>p2(e)||typeof e?.[Symbol.iterator]=="function",M2=`[ 	
\f\r]`,d1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,q2=/-->/g,K2=/>/g,D=RegExp(`>|${M2}(?:([^\\s"'>=/]+)(${M2}*=${M2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),j2=/'/g,X2=/"/g,H5=/^(?:script|style|textarea|title)$/i,m2=e=>(V,...C)=>({_$litType$:e,strings:V,values:C}),o=m2(1),c=m2(2),r0=m2(3),I=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),Y2=new WeakMap,z=N.createTreeWalker(N,129);function V5(e,V){if(!p2(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Q2!==void 0?Q2.createHTML(V):V}var i3=(e,V)=>{let C=e.length-1,H=[],L,r=V===2?"<svg>":V===3?"<math>":"",t=d1;for(let i=0;i<C;i++){let M=e[i],a,n,d=-1,s=0;for(;s<M.length&&(t.lastIndex=s,n=t.exec(M),n!==null);)s=t.lastIndex,t===d1?n[1]==="!--"?t=q2:n[1]!==void 0?t=K2:n[2]!==void 0?(H5.test(n[2])&&(L=RegExp("</"+n[2],"g")),t=D):n[3]!==void 0&&(t=D):t===D?n[0]===">"?(t=L??d1,d=-1):n[1]===void 0?d=-2:(d=t.lastIndex-n[2].length,a=n[1],t=n[3]===void 0?D:n[3]==='"'?X2:j2):t===X2||t===j2?t=D:t===q2||t===K2?t=d1:(t=D,L=void 0);let p=t===D&&e[i+1].startsWith("/>")?" ":"";r+=t===d1?M+t3:d>=0?(H.push(a),M.slice(0,d)+J2+M.slice(d)+P+p):M+P+(d===-2?i:p)}return[V5(e,r+(e[C]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),H]},s1=class e{constructor({strings:V,_$litType$:C},H){let L;this.parts=[];let r=0,t=0,i=V.length-1,M=this.parts,[a,n]=i3(V,C);if(this.el=e.createElement(a,H),z.currentNode=this.el.content,C===2||C===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(L=z.nextNode())!==null&&M.length<i;){if(L.nodeType===1){if(L.hasAttributes())for(let d of L.getAttributeNames())if(d.endsWith(J2)){let s=n[t++],p=L.getAttribute(d).split(P),m=/([.?@])?(.*)/.exec(s);M.push({type:1,index:r,name:m[2],strings:p,ctor:m[1]==="."?o2:m[1]==="?"?a2:m[1]==="@"?n2:K}),L.removeAttribute(d)}else d.startsWith(P)&&(M.push({type:6,index:r}),L.removeAttribute(d));if(H5.test(L.tagName)){let d=L.textContent.split(P),s=d.length-1;if(s>0){L.textContent=T1?T1.emptyScript:"";for(let p=0;p<s;p++)L.append(d[p],p1()),z.nextNode(),M.push({type:2,index:++r});L.append(d[s],p1())}}}else if(L.nodeType===8)if(L.data===C5)M.push({type:2,index:r});else{let d=-1;for(;(d=L.data.indexOf(P,d+1))!==-1;)M.push({type:7,index:r}),d+=P.length-1}r++}}static createElement(V,C){let H=N.createElement("template");return H.innerHTML=V,H}};function q(e,V,C=e,H){if(V===I)return V;let L=H!==void 0?C._$Co?.[H]:C._$Cl,r=m1(V)?void 0:V._$litDirective$;return L?.constructor!==r&&(L?._$AO?.(!1),r===void 0?L=void 0:(L=new r(e),L._$AT(e,C,H)),H!==void 0?(C._$Co??=[])[H]=L:C._$Cl=L),L!==void 0&&(V=q(e,L._$AS(e,V.values),L,H)),V}var i2=class{constructor(V,C){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:C},parts:H}=this._$AD,L=(V?.creationScope??N).importNode(C,!0);z.currentNode=L;let r=z.nextNode(),t=0,i=0,M=H[0];for(;M!==void 0;){if(t===M.index){let a;M.type===2?a=new l1(r,r.nextSibling,this,V):M.type===1?a=new M.ctor(r,M.name,M.strings,this,V):M.type===6&&(a=new A2(r,this,V)),this._$AV.push(a),M=H[++i]}t!==M?.index&&(r=z.nextNode(),t++)}return z.currentNode=N,L}p(V){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(V,H,C),C+=H.strings.length-2):H._$AI(V[C])),C++}},l1=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,C,H,L){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=V,this._$AB=C,this._$AM=H,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,C=this._$AM;return C!==void 0&&V?.nodeType===11&&(V=C.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,C=this){V=q(this,V,C),m1(V)?V===A||V==null||V===""?(this._$AH!==A&&this._$AR(),this._$AH=A):V!==this._$AH&&V!==I&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):M3(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==A&&m1(this._$AH)?this._$AA.nextSibling.data=V:this.T(N.createTextNode(V)),this._$AH=V}$(V){let{values:C,_$litType$:H}=V,L=typeof H=="number"?this._$AC(V):(H.el===void 0&&(H.el=s1.createElement(V5(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===L)this._$AH.p(C);else{let r=new i2(L,this),t=r.u(this.options);r.p(C),this.T(t),this._$AH=r}}_$AC(V){let C=Y2.get(V.strings);return C===void 0&&Y2.set(V.strings,C=new s1(V)),C}k(V){p2(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,L=0;for(let r of V)L===C.length?C.push(H=new e(this.O(p1()),this.O(p1()),this,this.options)):H=C[L],H._$AI(r),L++;L<C.length&&(this._$AR(H&&H._$AB.nextSibling,L),C.length=L)}_$AR(V=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);V!==this._$AB;){let H=G2(V).nextSibling;G2(V).remove(),V=H}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},K=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,C,H,L,r){this.type=1,this._$AH=A,this._$AN=void 0,this.element=V,this.name=C,this._$AM=L,this.options=r,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=A}_$AI(V,C=this,H,L){let r=this.strings,t=!1;if(r===void 0)V=q(this,V,C,0),t=!m1(V)||V!==this._$AH&&V!==I,t&&(this._$AH=V);else{let i=V,M,a;for(V=r[0],M=0;M<r.length-1;M++)a=q(this,i[H+M],C,M),a===I&&(a=this._$AH[M]),t||=!m1(a)||a!==this._$AH[M],a===A?V=A:V!==A&&(V+=(a??"")+r[M+1]),this._$AH[M]=a}t&&!L&&this.j(V)}j(V){V===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},o2=class extends K{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===A?void 0:V}},a2=class extends K{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==A)}},n2=class extends K{constructor(V,C,H,L,r){super(V,C,H,L,r),this.type=5}_$AI(V,C=this){if((V=q(this,V,C,0)??A)===I)return;let H=this._$AH,L=V===A&&H!==A||V.capture!==H.capture||V.once!==H.once||V.passive!==H.passive,r=V!==A&&(H===A||L);L&&this.element.removeEventListener(this.name,this,H),r&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},A2=class{constructor(V,C,H){this.element=V,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(V){q(this,V)}};var o3=d2.litHtmlPolyfillSupport;o3?.(s1,l1),(d2.litHtmlVersions??=[]).push("3.3.3");var L5=(e,V,C)=>{let H=C?.renderBefore??V,L=H._$litPart$;if(L===void 0){let r=C?.renderBefore??null;H._$litPart$=L=new l1(V.insertBefore(p1(),r),r,void 0,C??{})}return L._$AI(e),L};var s2=globalThis,h=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=L5(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};h._$litElement$=!0,h.finalized=!0,s2.litElementHydrateSupport?.({LitElement:h});var a3=s2.litElementPolyfillSupport;a3?.({LitElement:h});(s2.litElementVersions??=[]).push("4.2.2");var B1=g`
  :host {
    display: block;
    --card-accent: var(--state-vacuum-active-color, var(--teal-color, #009688));
    --tile-color: var(--state-inactive-color, #9e9e9e);
    --radius: var(--ha-card-features-border-radius, var(--ha-border-radius-lg, 12px));
  }
  ha-card {
    height: 100%;
    overflow: hidden;
  }
  .card {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
    padding: 0 var(--ha-space-3, 12px) var(--ha-space-3, 12px);
    container-type: inline-size;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    color: var(--primary-text-color);
    -webkit-font-smoothing: antialiased;
    overscroll-behavior: contain;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    margin: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: not-allowed;
  }
  .muted {
    color: var(--secondary-text-color);
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  [role="button"] {
    cursor: pointer;
    outline: none;
  }
  [role="button"]:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--card-accent);
    outline-offset: 2px;
    border-radius: var(--ha-border-radius-md, 8px);
  }

  /* ---------------------------------------------------------- header (tile) */
  .tile {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 64px;
    padding: var(--ha-space-3, 12px) var(--ha-space-1, 4px) 0;
    box-sizing: border-box;
  }
  .tile-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    border-radius: var(--ha-border-radius-md, 8px);
  }
  .tile-icon {
    position: relative;
    flex: none;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--ha-tile-icon-border-radius, var(--ha-border-radius-pill, 9999px));
    color: var(--tile-color);
    --mdc-icon-size: 24px;
  }
  .tile-icon::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--tile-color);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
  }
  @media (hover: hover) and (pointer: fine) {
  .tile-main:hover .tile-icon::before {
    opacity: 0.35;
  }
  }
  .tile-icon > * {
    position: relative;
  }
  .tile-icon .badge {
    position: absolute;
    top: -3px;
    right: -3px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--error-color, #db4437);
    color: var(--text-primary-color, #fff);
    --mdc-icon-size: 12px;
  }
  .tile-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .primary,
  .secondary {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .primary {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
    letter-spacing: 0.1px;
  }
  .secondary {
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
    letter-spacing: 0.4px;
    color: var(--secondary-text-color);
  }
  .battery {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    height: 32px;
    padding: 0 10px 0 6px;
    border-radius: var(--ha-badge-border-radius, 16px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
    --mdc-icon-size: 18px;
  }
  .battery ha-icon {
    color: var(--battery-color, var(--secondary-text-color));
  }

  /* ---------------------------------------------------------- alerts */
  .alerts {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }
  .alert {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
    --alert-color: var(--info-color, #039be5);
  }
  .alert::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--alert-color);
    opacity: 0.12;
    pointer-events: none;
  }
  .alert > * {
    position: relative;
  }
  .alert > ha-icon {
    flex: none;
    color: var(--alert-color);
  }
  .alert-text {
    flex: 1;
    min-width: 0;
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
  }
  .alert-title {
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .alert.warning {
    --alert-color: var(--warning-color, #ffa600);
  }
  .alert.error {
    --alert-color: var(--error-color, #db4437);
  }
  .alert .text-button {
    align-self: center;
  }

  /* ---------------------------------------------------------- chips */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ha-space-2, 8px);
  }
  .chip {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 12px 0 8px;
    box-sizing: border-box;
    border-radius: var(--ha-badge-border-radius, 16px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.2;
    white-space: nowrap;
    color: var(--primary-text-color);
    --mdc-icon-size: 18px;
    overflow: hidden;
  }
  .chip ha-icon {
    color: var(--chip-color, var(--secondary-text-color));
  }
  .chip .label {
    color: var(--secondary-text-color);
    font-weight: var(--ha-font-weight-normal, 400);
  }
  .chip.active,
  .chip[aria-pressed="true"] {
    border-color: var(--card-accent);
    --chip-color: var(--card-accent);
  }
  .chip.active::before,
  .chip[aria-pressed="true"]::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--card-accent);
    opacity: 0.14;
  }
  .chip > * {
    position: relative;
  }
  @media (hover: hover) and (pointer: fine) {
  button.chip:hover {
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }
  }

  /* ---------------------------------------------------------- map */
  .map-wrap {
    position: relative;
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
    background: linear-gradient(160deg, #0b1020 0%, #121a2c 60%, #0d1424 100%);
  }
  .map-wrap::before {
    content: "";
    position: absolute;
    inset: 0;
    background: transparent;
    pointer-events: none;
  }
  dreame-card-map {
    width: 100%;
    max-height: 70vh;
  }
  .map-hint {
    position: absolute;
    left: var(--ha-space-2, 8px);
    bottom: var(--ha-space-2, 8px);
    max-width: calc(100% - 16px);
    padding: 4px 10px;
    box-sizing: border-box;
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    pointer-events: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* Controls over the map: they keep the card's height the same in every mode */
  .map-tools {
    position: absolute;
    top: var(--ha-space-2, 8px);
    left: var(--ha-space-2, 8px);
    max-width: calc(100% - 64px);
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .map-rooms {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    gap: 6px;
    padding: 10px 8px 8px;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    /* Fade only on the sides that hide chips (see scroll.ts) */
    --fade-start: 0px;
    --fade-end: 0px;
    -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
    mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
  }
  .map-rooms > * {
    position: relative;
    z-index: 1;
  }
  /* Mouse drag (see scroll.ts): no text selection, a closed hand while dragging */
  .map-rooms {
    user-select: none;
    -webkit-user-select: none;
  }
  .map-rooms[data-dragging],
  .map-rooms[data-dragging] * {
    cursor: grabbing;
  }
  .map-rooms[data-more-start] {
    --fade-start: 32px;
  }
  .map-rooms[data-more-end] {
    --fade-end: 32px;
  }
  .map-rooms::-webkit-scrollbar {
    display: none;
  }
  /* Floor: icon, name (cut when long) and chevron; the native select covers it without popovers */
  .chip.floor {
    /* Of the card, not of the tools row: that one is as wide as its chips */
    max-width: min(200px, 45cqw);
    padding-right: 6px;
    cursor: pointer;
  }
  span.chip.floor {
    padding-right: 12px;
    cursor: default;
  }
  .chip.floor .chip-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chip.floor ha-icon {
    flex: none;
  }
  .chip.floor select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }
  .map-tools .chip,
  .map-rooms .chip {
    flex: none;
    border: 1px solid rgba(186, 206, 232, 0.28);
    background: rgba(18, 27, 44, 0.96);
    color: rgba(255, 255, 255, 0.96);
    box-shadow:
      0 6px 16px rgba(0, 0, 0, 0.34),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
    -webkit-backdrop-filter: blur(8px) saturate(115%);
    backdrop-filter: blur(8px) saturate(115%);
    transition:
      background 160ms ease,
      border-color 160ms ease,
      box-shadow 160ms ease,
      transform 160ms ease;
  }
  .map-rooms .chip[aria-pressed="true"],
  .map-rooms .chip[aria-current="true"] {
    background: color-mix(in srgb, var(--card-accent) 18%, rgba(18, 27, 44, 0.97));
    border-color: color-mix(in srgb, var(--card-accent) 76%, rgba(186, 206, 232, 0.30));
    color: #fff;
    box-shadow:
      0 6px 16px rgba(0, 0, 0, 0.36),
      inset 0 1px 0 rgba(255, 255, 255, 0.11),
      inset 0 0 0 1px color-mix(in srgb, var(--card-accent) 14%, transparent);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .map-rooms .chip[aria-pressed="true"]::before,
  .map-rooms .chip[aria-current="true"]::before {
    display: none;
  }
  .map-rooms .chip.done {
    color: rgba(255, 255, 255, 0.62);
  }
  .map-rooms .chip.done .order {
    opacity: 0.72;
  }
  @media (hover: hover) and (pointer: fine) {
    .map-tools .chip:hover,
    .map-rooms .chip:hover {
      background: rgba(27, 38, 58, 0.98);
      border-color: rgba(210, 224, 242, 0.36);
      box-shadow:
        0 7px 18px rgba(0, 0, 0, 0.38),
        inset 0 1px 0 rgba(255, 255, 255, 0.10);
      transform: translateY(-1px);
    }
    .map-tools .chip[aria-pressed="true"]:hover,
    .map-tools .chip[aria-current="true"]:hover,
    .map-rooms .chip[aria-pressed="true"]:hover,
    .map-rooms .chip[aria-current="true"]:hover {
      background: color-mix(in srgb, var(--card-accent) 22%, rgba(27, 38, 58, 0.98));
      border-color: color-mix(in srgb, var(--card-accent) 82%, rgba(210, 224, 242, 0.36));
    }
  }
  .map-rooms .chip.done .order {
    background: var(--success-color, #43a047);
    color: var(--text-primary-color, #fff);
  }
  /* Icons inside the badge take its text color, not the chip's grey icon color */
  .chip .order ha-icon {
    color: inherit;
    --mdc-icon-size: 14px;
  }
  /* A badge with an icon is a circle: the side padding is only for two-digit numbers */
  .chip .order.check {
    width: 18px;
    padding: 0;
  }
  /* Title at the start of the order strip; just the icon on narrow cards */
  .strip-label {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 32px;
    padding: 0 10px 0 8px;
    box-sizing: border-box;
    border-radius: var(--ha-badge-border-radius, 16px);
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    white-space: nowrap;
    --mdc-icon-size: 18px;
  }
  @container (max-width: 420px) {
    .strip-label {
      padding: 0 7px;
    }
    .strip-label span {
      display: none;
    }
  }
  .chip .order {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    --mdc-icon-size: 12px;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    box-sizing: border-box;
    border-radius: 9px;
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
    font-size: var(--ha-font-size-xs, 10px);
    line-height: 18px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .map-rooms .chip[aria-pressed="true"] .order,
  .map-rooms .chip[aria-current="true"] .order {
    background: var(--card-accent);
    color: #fff;
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08);
  }
  .map-placeholder {
    position: relative;
    min-height: 160px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-4, 16px);
    text-align: center;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
    --mdc-icon-size: 32px;
  }
  /* ---------------------------------------------------------- segmented modes */
  .segmented {
    position: relative;
    display: flex;
    gap: 4px;
    padding: 4px;
    height: 42px;
    box-sizing: border-box;
    border-radius: var(--radius);
  }
  .segmented::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
  }
  .option {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    padding: 0 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border-radius: calc(var(--radius) - 4px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    --mdc-icon-size: 18px;
  }
  .option::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--card-accent);
    opacity: 0;
    transition: opacity 80ms ease-in-out;
  }
  @media (hover: hover) and (pointer: fine) {
  .option:hover::before {
    opacity: 0.2;
  }
  }
  .option[aria-checked="true"] {
    color: var(--text-primary-color, #fff);
  }
  .option[aria-checked="true"]::before {
    opacity: 1;
  }
  .option > * {
    position: relative;
  }
  .option span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  @container (max-width: 420px) {
    .option span {
      display: none;
    }
  }

  /* ---------------------------------------------------------- quick settings */
  .quick {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--ha-space-2, 8px);
  }
  @container (max-width: 280px) {
    .quick {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .quick-item {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    height: 48px;
    padding: 0 10px;
    box-sizing: border-box;
    border-radius: var(--radius);
    overflow: hidden;
  }
  .quick-item::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
    transition: opacity 180ms ease-in-out;
  }
  @media (hover: hover) and (pointer: fine) {
  .quick-item:hover::before {
    opacity: 0.3;
  }
  }
  /* One ring, on the tile, and only for keyboard focus */
  .quick-item:has(:focus-visible) {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .quick-item > * {
    position: relative;
  }
  .quick-label {
    font-size: var(--ha-font-size-xs, 10px);
    letter-spacing: 0.4px;
    color: var(--secondary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .quick-item > .pill {
    position: static;
    max-width: 100%;
    height: 20px;
    padding: 0;
    justify-content: flex-start;
    text-align: start;
  }
  /* The whole tile opens the menu */
  .quick-item > .pill::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  .quick-item > .pill:focus-visible,
  .quick-item > .pill:has(select:focus-visible) {
    outline: none;
    box-shadow: none;
  }
  .quick-item .pill::before {
    display: none;
  }
  .quick-item .pill-value {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .quick-item .stepper {
    height: 22px;
    background: none;
    justify-content: space-between;
  }
  .quick-item .stepper::before {
    display: none;
  }
  .quick-item .stepper button {
    width: 28px;
    height: 22px;
  }
  .quick-note {
    grid-column: 1 / -1;
  }

  /* ---------------------------------------------------------- action buttons */
  .actions {
    display: flex;
    gap: var(--ha-space-2, 8px);
  }
  .button {
    position: relative;
    overflow: hidden;
    z-index: 0;
    flex: 1 1 0;
    min-width: 0;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 12px;
    border-radius: var(--radius);
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    --mdc-icon-size: 20px;
  }
  .button::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
    pointer-events: none;
    z-index: -1;
  }
  @media (hover: hover) and (pointer: fine) {
  .button:hover:not(:disabled)::before {
    opacity: 0.3;
  }
  }
  .button.primary {
    flex: 2 1 0;
    color: var(--text-primary-color, #fff);
  }
  .button.primary::before {
    background: var(--card-accent);
    opacity: 1;
  }
  @media (hover: hover) and (pointer: fine) {
  .button.primary:hover:not(:disabled)::before {
    opacity: 0.9;
  }
  }
  .button.icon {
    flex: 0 0 42px;
    padding: 0;
  }
  .button:disabled {
    color: var(--disabled-text-color, #bdbdbd);
  }
  .button.primary:disabled {
    color: var(--secondary-text-color);
  }
  .button.primary:disabled::before {
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.35;
  }
  .button span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* ---------------------------------------------------------- menu */
  .menu {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: var(--ha-space-1, 4px);
  }
  @container (max-width: 420px) {
    .menu {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .menu-item {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 8px 2px 6px;
    border-radius: var(--radius);
    font-size: var(--ha-font-size-xs, 10px);
    font-weight: var(--ha-font-weight-medium, 500);
    letter-spacing: 0.2px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 22px;
    overflow: hidden;
  }
  .menu-item span {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .menu-item ha-icon {
    color: var(--primary-text-color);
  }
  @media (hover: hover) and (pointer: fine) {
  .menu-item:hover {
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }
  }
  .menu-item .dot {
    position: absolute;
    top: 6px;
    right: calc(50% - 18px);
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--warning-color, #ffa600);
  }

  /* ---------------------------------------------------------- dialog */
  .dialog-tabs {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    flex: none;
    gap: var(--ha-space-1, 4px);
    padding: var(--ha-space-1, 4px) var(--ha-space-4, 16px) var(--ha-space-3, 12px);
    overflow-x: auto;
    scrollbar-width: none;
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    background: Canvas;
    touch-action: pan-x;
  }
  .dialog-tabs .chip {
    flex: none;
  }
  .dialog-content {
    padding: 0 var(--ha-space-6, 24px) var(--ha-space-6, 24px);
    overscroll-behavior-y: contain;
    overscroll-behavior-x: contain;
    touch-action: pan-y;
  }

  /* ---------------------------------------------------------- sheet content */
  .group,
  .dialog-content > .alert {
    margin-top: var(--ha-space-4, 16px);
  }
  .group-title {
    margin: 0 0 var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .group-rows {
    display: flex;
    flex-direction: column;
  }
  .row {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    min-height: 48px;
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .group-rows > .row:last-child {
    border-bottom: none;
  }
  .row-head {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: var(--ha-space-4, 16px);
    min-height: 40px;
  }
  .row-icon {
    flex: none;
    color: var(--state-icon-color, #44739e);
    --mdc-icon-size: 24px;
  }
  .row-name {
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .row-value {
    flex: none;
    max-width: 50%;
    text-align: end;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--secondary-text-color);
  }
  .note,
  .empty {
    margin: var(--ha-space-2, 8px) 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
    color: var(--secondary-text-color);
  }

  /* select pill */
  .pill {
    position: relative;
    flex: none;
    max-width: 55%;
    height: 36px;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 0 6px 0 12px;
    box-sizing: border-box;
    border-radius: var(--ha-border-radius-pill, 9999px);
    overflow: hidden;
    cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .pill::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
  }
  @media (hover: hover) and (pointer: fine) {
  .pill:hover::before {
    opacity: 0.3;
  }
  }
  .pill:focus {
    outline: none;
  }
  .pill:focus-visible,
  .pill:has(select:focus-visible) {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .pill > * {
    position: relative;
  }
  .pill-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .pill-chevron {
    flex: none;
    color: var(--secondary-text-color);
  }
  .pill select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }

  /* toggle */
  .toggle {
    position: relative;
    flex: none;
    width: 36px;
    height: 20px;
    border-radius: 10px;
    background: var(--switch-unchecked-track-color, var(--disabled-color, #bdbdbd));
    transition: background 150ms ease-in-out;
  }
  .toggle-thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--switch-unchecked-button-color, var(--card-background-color, #fff));
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    transition: transform 150ms ease-in-out;
  }
  .toggle.on {
    background: var(--card-accent);
  }
  .toggle.on .toggle-thumb {
    box-sizing: border-box;
    transform: translateX(16px);
    background: #fff;
    border: 1px solid rgba(0, 0, 0, 0.18);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);
  }

  /* stepper and slider */
  .stepper {
    position: relative;
    flex: none;
    display: flex;
    align-items: center;
    gap: 2px;
    height: 36px;
    border-radius: var(--ha-border-radius-pill, 9999px);
    overflow: hidden;
  }
  .stepper::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
  }
  .stepper > * {
    position: relative;
  }
  .stepper button {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
  .stepper button:hover:not(:disabled) {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
  }
  .stepper button:disabled {
    color: var(--disabled-text-color, #bdbdbd);
  }
  .stepper-value {
    min-width: 40px;
    text-align: center;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
  }
  .slider {
    flex: 0 1 220px;
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
  }
  .slider input {
    flex: 1;
    min-width: 80px;
    accent-color: var(--card-accent);
  }
  .slider-value {
    min-width: 44px;
    text-align: end;
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .time {
    font: inherit;
    font-size: 16px;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
    border: none;
    border-radius: var(--ha-border-radius-md, 8px);
    padding: 6px 8px;
    color-scheme: light dark;
  }
  .time-button { cursor: pointer; -webkit-tap-highlight-color: transparent; }

  /* Desktop time fields: keep the native time control, but remove the browser clock glyph. */
  @media (hover: hover) and (pointer: fine) {
    .time::-webkit-calendar-picker-indicator {
      display: none;
      -webkit-appearance: none;
    }
  }

  .time-picker-dialog {
    width: min(360px, calc(100vw - 24px));
    max-width: calc(100vw - 24px);
    margin: auto;
    padding: 0;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--card-background-color, Canvas);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-l, 0 8px 32px rgba(0, 0, 0, 0.28));
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    overflow: hidden;
  }
  .time-picker-dialog::backdrop {
    background: rgba(0, 0, 0, 0.32);
    backdrop-filter: blur(2px);
  }
  .time-picker-content {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-4, 16px);
    padding: var(--ha-space-5, 20px);
  }
  .time-picker-header {
    display: flex;
    align-items: baseline;
    gap: var(--ha-space-3, 12px);
  }
  .time-picker-title {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: var(--ha-font-size-m, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 24px;
  }
  .time-picker-value {
    flex: none;
    color: var(--card-accent);
    font-size: var(--ha-font-size-xl, 20px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
  }
  .time-picker-wheels {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 24px minmax(0, 1fr);
    align-items: center;
    gap: 4px;
  }
  .time-wheel-field {
    position: relative;
    min-width: 0;
  }
  .time-wheel-native {
    width: 100%;
    min-height: 64px;
    padding: 8px 36px 8px 12px;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--ha-border-radius-lg, 12px);
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 14%, transparent);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 30px;
    line-height: 44px;
    font-variant-numeric: tabular-nums;
    text-align: center;
    text-align-last: center;
    color-scheme: light dark;
  }
  .time-wheel-native:focus-visible {
    outline: 2px solid var(--card-accent);
    outline-offset: 2px;
  }
  .time-picker-separator {
    color: var(--secondary-text-color);
    font-size: 28px;
    font-variant-numeric: tabular-nums;
    text-align: center;
    line-height: 44px;
  }
  .time-picker-actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--ha-space-2, 8px);
  }
  .time-picker-cancel,
  .time-picker-confirm {
    min-height: 40px;
    padding: 0 16px;
    border-radius: var(--ha-border-radius-pill, 9999px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .time-picker-cancel {
    color: var(--primary-text-color);
  }
  .time-picker-confirm {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  /* text buttons */
  .text-button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 36px;
    min-width: 36px;
    justify-content: center;
    padding: 0 10px;
    border-radius: var(--ha-border-radius-pill, 9999px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--card-accent);
    --mdc-icon-size: 18px;
  }
  @media (hover: hover) and (pointer: fine) {
  .text-button:hover {
    background: color-mix(in srgb, var(--card-accent) 12%, transparent);
  }
  }
  a.text-button {
    text-decoration: none;
  }
  /* Lightweight confirmation popup: compact, top-layer and consistent with the card's surfaces. */
  .confirm-popover {
    position: fixed;
    left: 50%;
    top: 50%;
    width: min(320px, calc(100vw - 32px));
    max-width: calc(100vw - 32px);
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    transform: translate(-50%, -50%);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--card-background-color, Canvas);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-m, 0 2px 6px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.16));
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    overflow: hidden;
    z-index: 1;
  }
  .confirm-popover::backdrop {
    background: rgba(0, 0, 0, 0.12);
  }
  .confirm-popover:popover-open {
    animation: confirm-popover-in var(--ha-animation-duration-fast, 150ms) ease-out;
  }
  @keyframes confirm-popover-in {
    from {
      opacity: 0;
      transform: translate(-50%, calc(-50% - 6px)) scale(0.98);
    }
  }
  .confirm-content {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
    padding: var(--ha-space-4, 16px);
  }
  .confirm-title {
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
  }
  .confirm-actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--ha-space-2, 8px);
  }
  .confirm-action {
    min-height: 36px;
    padding: 0 14px;
    border: 0;
    border-radius: var(--ha-border-radius-pill, 9999px);
    font: inherit;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 18px;
    color: var(--primary-text-color);
    background: transparent;
  }
  .confirm-action.confirm-confirm {
    color: var(--card-accent);
    background: color-mix(in srgb, var(--card-accent) 12%, transparent);
  }
  @media (hover: hover) and (pointer: fine) {
    .confirm-action:hover {
      background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    }
    .confirm-action.confirm-confirm:hover {
      background: color-mix(in srgb, var(--card-accent) 18%, transparent);
    }
  }
  @media (max-width: 480px) {
    .confirm-popover {
      width: min(304px, calc(100vw - 24px));
    }
    .confirm-content {
      padding: var(--ha-space-3, 12px);
    }
  }

  /* progress bar */
  .bar {
    position: relative;
    height: 8px;
    border-radius: 4px;
    overflow: hidden;
    --bar-color: var(--card-accent);
  }
  .bar::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--bar-color);
    opacity: 0.2;
  }
  .bar-fill {
    position: relative;
    height: 100%;
    border-radius: inherit;
    background: var(--bar-color);
  }
  .bar.warning {
    --bar-color: var(--warning-color, #ffa600);
  }
  .bar.error {
    --bar-color: var(--error-color, #db4437);
  }
  .progress-row {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
  }

  /* station action tiles */
  .action-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-1, 4px);
  }
  .action-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    min-height: 72px;
    padding: 10px 12px;
    box-sizing: border-box;
    border-radius: var(--radius);
    text-align: start;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 16px;
    overflow: hidden;
    --mdc-icon-size: 22px;
  }
  .action-tile::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
  }
  @media (hover: hover) and (pointer: fine) {
  .action-tile:hover::before {
    opacity: 0.3;
  }
  }
  .action-tile > * {
    position: relative;
  }
  .action-tile ha-state-icon {
    color: var(--card-accent);
  }

  /* maintenance: summary, ring gauges and consumable tiles */
  .ring {
    position: relative;
    flex: none;
    --tone: var(--success-color, #43a047);
  }
  .ring.warning {
    --tone: var(--warning-color, #ffa600);
  }
  .ring.error {
    --tone: var(--error-color, #db4437);
  }
  .ring svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .ring-track {
    fill: none;
    stroke: var(--tone);
    stroke-opacity: 0.18;
  }
  .ring-value {
    fill: none;
    stroke: var(--tone);
    stroke-linecap: round;
  }
  .ring-inner {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--tone);
    --mdc-icon-size: 22px;
  }
  .mt-summary {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--ha-space-4, 16px);
    margin-top: var(--ha-space-3, 12px);
    padding: var(--ha-space-4, 16px);
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
    --tone: var(--success-color, #43a047);
  }
  .mt-summary.warning {
    --tone: var(--warning-color, #ffa600);
  }
  .mt-summary.error {
    --tone: var(--error-color, #db4437);
  }
  .mt-summary::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--tone);
    opacity: 0.1;
    pointer-events: none;
  }
  .mt-summary > * {
    position: relative;
  }
  .mt-summary-pct {
    font-size: var(--ha-font-size-xl, 20px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  .mt-summary-pct small {
    font-size: var(--ha-font-size-xs, 10px);
    color: var(--secondary-text-color);
  }
  .mt-summary-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .mt-summary-title {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 22px;
  }
  .mt-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-2, 8px);
  }
  .mt-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-3, 12px);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--radius);
    overflow: hidden;
  }
  /* Worn parts stand out with a light tint of their tone */
  .mt-tile.warning::before,
  .mt-tile.error::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--warning-color, #ffa600);
    opacity: 0.08;
    pointer-events: none;
  }
  .mt-tile.error::before {
    background: var(--error-color, #db4437);
  }
  .mt-tile > * {
    position: relative;
  }
  .mt-tile-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-md, 8px);
  }
  .mt-tile-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  /* Long names ("Onboard dirty water tank") take two lines rather than an ellipsis */
  .mt-name {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
  }
  .mt-pct {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 22px;
    font-variant-numeric: tabular-nums;
  }
  .mt-reset {
    align-self: flex-end;
  }
  /* Percentage above the time left on tiles; side by side in the phone list */
  .mt-meta {
    display: flex;
    flex-direction: column;
  }
  /* Phones: one grouped list with dividers. Each row has a small ring, the name on one
     line, "33% · 10 h left" below it and an icon-only reset button; the confirm
     appears under the row. */
  @media (max-width: 480px) {
    .mt-summary {
      gap: var(--ha-space-3, 12px);
      padding: var(--ha-space-3, 12px);
    }
    .mt-summary .ring {
      width: 56px !important;
      height: 56px !important;
    }
    .mt-summary-pct {
      font-size: var(--ha-font-size-l, 16px);
    }
    .mt-summary-title {
      font-size: var(--ha-font-size-m, 14px);
      line-height: 20px;
    }
    .mt-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mt-tile {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--ha-space-2, 8px);
      padding: var(--ha-space-2, 8px) var(--ha-space-1, 4px) var(--ha-space-2, 8px) var(--ha-space-3, 12px);
      border: none;
      border-radius: 0;
    }
    .mt-tile + .mt-tile {
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .mt-tile-head {
      flex: 1;
      min-width: 0;
    }
    .mt-tile .ring {
      width: 40px !important;
      height: 40px !important;
      --mdc-icon-size: 18px;
    }
    .mt-tile .ring-inner {
      --mdc-icon-size: 18px;
    }
    .mt-name {
      -webkit-line-clamp: 1;
    }
    .mt-meta {
      flex-direction: row;
      align-items: baseline;
      gap: var(--ha-space-1, 4px);
      white-space: nowrap;
    }
    .mt-pct {
      font-size: var(--ha-font-size-s, 12px);
      line-height: 16px;
      color: var(--primary-text-color);
    }
    .mt-meta .mt-time::before {
      content: "· ";
    }
    .mt-reset {
      align-self: center;
      min-width: 40px;
      min-height: 40px;
      padding: 0;
    }
    .mt-reset-label {
      display: none;
    }
  }

  /* rooms */
  .room-list {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-3, 12px);
  }
  .room-card {
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--radius);
    padding: 0 var(--ha-space-3, 12px);
  }
  .room-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    min-height: 52px;
  }
  .room-dot {
    position: relative;
    flex: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--room-color);
    --mdc-icon-size: 18px;
  }
  .room-dot::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--room-color);
    opacity: 0.2;
  }
  .room-dot > * {
    position: relative;
  }
  .room-name {
    flex: 1;
    min-width: 0;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .order-badge {
    flex: none;
    min-width: 22px;
    height: 22px;
    padding: 0 6px;
    box-sizing: border-box;
    border-radius: 11px;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 35%, transparent);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 22px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .chevron {
    flex: none;
    color: var(--secondary-text-color);
    transition: transform 150ms ease-in-out;
  }
  .room-card.open .chevron {
    transform: rotate(180deg);
  }
  .room-card .group-rows {
    border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }

  /* remote control pad: four directions around stop, like a game pad */
  .dpad {
    position: relative;
    display: grid;
    grid-template-columns: repeat(3, 64px);
    grid-template-rows: repeat(3, 64px);
    gap: var(--ha-space-2, 8px);
    justify-content: center;
    margin: var(--ha-space-4, 16px) auto;
    padding: var(--ha-space-3, 12px);
    width: max-content;
    border-radius: 50%;
    outline: none;
  }
  .dpad::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.15;
  }
  .dpad:focus-visible {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .dpad > * {
    position: relative;
  }
  .dpad-btn,
  .dpad-stop {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    --mdc-icon-size: 28px;
  }
  .dpad-btn {
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  .dpad-btn.active {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .dpad-btn.forward {
    grid-area: 1 / 2;
  }
  .dpad-btn.left {
    grid-area: 2 / 1;
  }
  .dpad-stop {
    grid-area: 2 / 2;
    background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
    color: var(--error-color, #db4437);
  }
  .dpad-btn.right {
    grid-area: 2 / 3;
  }
  .dpad-btn.back {
    grid-area: 3 / 2;
  }
  .remote-row {
    display: flex;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
  }

  /* history */
  .runs {
    display: flex;
    flex-direction: column;
  }
  .run {
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    padding: var(--ha-space-2, 8px) 0;
  }
  .run:last-child {
    border-bottom: none;
  }
  .run-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
  }
  .run-icon {
    flex: none;
    --mdc-icon-size: 22px;
  }
  .run-icon.ok {
    color: var(--success-color, #43a047);
  }
  .run-icon.ko {
    color: var(--warning-color, #ffa600);
  }
  .run-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .run-date {
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
  }
  .run-map {
    display: block;
    width: 100%;
    margin-top: var(--ha-space-2, 8px);
    border-radius: var(--ha-border-radius-md, 8px);
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 15%, transparent);
  }
  .obstacles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-1, 4px);
  }
  .obstacle {
    margin: 0;
    border-radius: var(--radius);
    overflow: hidden;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .obstacle img,
  .obstacle-ph {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
    color: var(--secondary-text-color);
  }
  .obstacle figcaption {
    display: flex;
    flex-direction: column;
    padding: 6px 8px;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 1ms !important;
      transition-duration: 1ms !important;
    }
  }
`,j=g`
  /* ---------------------------------------------------------- option menu (like Home Assistant's menus) */
  .select-menu {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: var(--ha-space-2, 8px) 0;
    box-sizing: border-box;
    min-width: 200px;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-m, 0 2px 6px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.16));
    overflow-y: auto;
    overscroll-behavior: contain;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    -webkit-font-smoothing: antialiased;
  }
  /* Obstacle panel: same surface as the menus, photo on top */
  .obstacle-pop {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-m, 0 2px 6px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.16));
    overflow: hidden;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  }
  .obstacle-pop:popover-open {
    animation: menu-in var(--ha-animation-duration-fast, 150ms) ease-out;
  }
  .obstacle-photo {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
  }
  .obstacle-photo.none {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 32px;
  }
  .obstacle-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: var(--ha-space-3, 12px);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .obstacle-info strong {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
  }
  .select-menu:popover-open {
    animation: menu-in var(--ha-animation-duration-fast, 150ms) ease-out;
  }
  @keyframes menu-in {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
  }
  .menu-option {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    width: 100%;
    min-height: 48px;
    padding: 0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);
    box-sizing: border-box;
    text-align: start;
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
    color: var(--primary-text-color);
    --mdc-icon-size: 20px;
  }
  @media (hover: hover) and (pointer: fine) {
  .menu-option:hover {
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  }
  .menu-option:focus-visible {
    outline: none;
    border-radius: 0;
    background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
  }
  .menu-option[aria-selected="true"] {
    color: var(--card-accent);
    font-weight: var(--ha-font-weight-medium, 500);
    background: color-mix(in srgb, var(--card-accent) 12%, transparent);
  }
  .menu-check {
    flex: none;
    visibility: hidden;
  }
  .menu-option[aria-selected="true"] .menu-check {
    visibility: visible;
  }
`;var l2={"mode.all":"All","mode.rooms":"Rooms","mode.zone":"Zone","mode.spot":"Spot","mode.goto":"Go to","hint.all":"Cleans every room with the current settings","hint.rooms":"Tap the rooms to clean, in order","hint.zone":"Drag on the map to draw a zone","hint.zone_edit":"Drag a zone to move it, its corner to resize it","hint.spot":"Tap the spot to clean","hint.goto":"Tap where the robot should go","action.start":"Start","action.pause":"Pause","action.resume":"Resume","action.stop":"Stop","action.dock":"Dock","action.locate":"Locate","action.clean_rooms":"Clean {n} rooms","action.clean_room":"Clean 1 room","action.clean_zones":"Clean {n} zones","action.clean_zone":"Clean 1 zone","action.clean_spot":"Clean spot","action.go_here":"Go here","action.clear":"Clear","action.passes":"Passes","map.zoom_in":"Zoom in","map.zoom_out":"Zoom out","map.fit":"Fit map","map.loading":"Loading map","map.unavailable":"Map not available","map.static_hint":"Enable the Current map data camera for the interactive map","map.delete_zone":"Delete zone","map.edit_zone":"Resize zone (arrow keys, Shift + arrows to move)","map.max_zones":"Up to {n} zones","status.battery":"Battery","status.progress":"Progress","status.area":"Area","status.time":"Time","status.room":"Room","status.drying":"Drying","status.last_run":"Last cleaning","status.offline":"The robot is offline","sheet.cleaning":"Cleaning","sheet.rooms":"Rooms","sheet.station":"Station","sheet.maintenance":"Maintenance","sheet.settings":"Settings","sheet.history":"History","sheet.remote":"Remote control","remote.hint":"Hold an arrow to move the robot, let go to stop it.","remote.forward":"Forward","remote.back":"Back","remote.left":"Turn left","remote.right":"Turn right","remote.stop":"Stop","remote.fast":"Fast","sheet.close":"Close","group.mode":"Mode","group.suction":"Vacuuming","group.mopping":"Mopping","group.route":"Route","group.carpets":"Carpets","group.station_status":"Status","group.station_actions":"Actions","group.mop_washing":"Mop washing","group.drying":"Drying","group.emptying":"Emptying and water","group.obstacles":"Obstacles and AI","group.charging":"Charging","group.dnd":"Do not disturb","group.voice":"Voice and lights","group.map":"Map","group.system":"System","group.other":"Other","group.diagnostics":"Diagnostics","group.consumables":"Consumables","group.totals":"Totals","group.order":"Cleaning order","group.room_settings":"Room settings","group.shortcuts":"Shortcuts","group.schedule":"Schedule","group.runs":"Recent cleanings","group.obstacle_photos":"Obstacles","consumable.main_brush":"Main brush","consumable.side_brush":"Side brush","consumable.filter":"Filter","consumable.mop_pad":"Mop roller","consumable.sensor_dirty":"Sensors","consumable.wheel_dirty":"Wheel","consumable.water_outlet_filter_dirty":"Water outlet filter","consumable.onboard_dirty_water_tank":"Onboard dirty water tank","consumable.reset":"Reset","consumable.reset_name":"Reset {name}","consumable.confirm":"Reset {name}?","consumable.left":"{h} left","maint.all_good":"Everything in order","maint.replace_one":"Replace soon: {name}","maint.due_many":"{n} parts to replace soon","maint.next":"Next: {name}","maint.hours":"{n} h","maint.days":"about {n} days","rooms.customize":"Per-room settings","rooms.customize_off":"Turn on per-room settings to change mode, suction and water for each room.","rooms.hidden":"Hidden","rooms.order":"Order","rooms.none":"No rooms on this map","history.empty":"No cleanings yet","history.completed":"Completed","history.interrupted":"Interrupted","history.show_map":"Show map","history.hide_map":"Hide map","common.cancel":"Cancel","common.confirm":"Confirm","common.on":"On","common.off":"Off","common.none":"None","common.read_only":"Read only","common.more_info":"More information","error.no_device":"Pick your robot in the card editor","error.not_found":"No Dreame robot found for this device","error.service":"Action failed: {msg}","editor.device_id":"Robot","editor.name":"Name","editor.icon":"Icon","editor.color":"Color","editor.modes":"Cleaning modes","editor.default_mode":"Default mode","editor.rotate":"Extra map rotation","editor.map_height":"Map height (px, 0 = automatic)","editor.show_path":"Show cleaning path","editor.show_restrictions":"Show no-go zones and walls","editor.show_room_labels":"Show room names","editor.show_furniture":"Show furniture and carpets","editor.show_obstacles":"Show obstacles","editor.setting":"Setting","editor.station_actions":"Buttons","editor.station_actions_helper":"With none checked, the first four the robot has are shown.","obstacle.unknown":"Obstacle","obstacle.confidence":"{n}% confidence","obstacle.ignored":"Ignored, the robot cleans over it","editor.hide":"Hidden sections","editor.map_options":"Map","editor.section.header":"Header","editor.section.alerts":"Alerts","editor.section.status":"Status chips","editor.section.map":"Map","editor.section.modes":"Mode selector","editor.section.quick":"Quick settings","editor.section.actions":"Buttons","editor.section.menu":"Menu"},n3={"mode.all":"Tutta la casa","mode.rooms":"Stanze","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Vai a","hint.all":"Pulisce tutte le stanze con le impostazioni attuali","hint.rooms":"Tocca le stanze da pulire, nell'ordine","hint.zone":"Trascina sulla mappa per disegnare una zona","hint.zone_edit":"Trascina una zona per spostarla, l'angolo per ridimensionarla","hint.spot":"Tocca il punto da pulire","hint.goto":"Tocca dove deve andare il robot","action.start":"Avvia","action.pause":"Pausa","action.resume":"Riprendi","action.stop":"Stop","action.dock":"Base","action.locate":"Localizza","action.clean_rooms":"Pulisci {n} stanze","action.clean_room":"Pulisci 1 stanza","action.clean_zones":"Pulisci {n} zone","action.clean_zone":"Pulisci 1 zona","action.clean_spot":"Pulisci qui","action.go_here":"Vai qui","action.clear":"Annulla selezione","action.passes":"Passaggi","map.zoom_in":"Ingrandisci","map.zoom_out":"Riduci","map.fit":"Adatta la mappa","map.loading":"Caricamento mappa","map.unavailable":"Mappa non disponibile","map.static_hint":"Attiva la camera Dati mappa attuale per la mappa interattiva","map.delete_zone":"Elimina zona","map.edit_zone":"Ridimensiona la zona (frecce, Maiusc + frecce per spostarla)","map.max_zones":"Al massimo {n} zone","status.battery":"Batteria","status.progress":"Avanzamento","status.area":"Area","status.time":"Tempo","status.room":"Stanza","status.drying":"Asciugatura","status.last_run":"Ultima pulizia","status.offline":"Il robot non \xE8 raggiungibile","sheet.cleaning":"Pulizia","sheet.rooms":"Stanze","sheet.station":"Stazione","sheet.maintenance":"Manutenzione","sheet.settings":"Impostazioni","sheet.history":"Cronologia","sheet.remote":"Telecomando","remote.hint":"Tieni premuta una freccia per muovere il robot, lasciala per fermarlo.","remote.forward":"Avanti","remote.back":"Indietro","remote.left":"Ruota a sinistra","remote.right":"Ruota a destra","remote.stop":"Ferma","remote.fast":"Veloce","sheet.close":"Chiudi","group.mode":"Modalit\xE0","group.suction":"Aspirazione","group.mopping":"Lavaggio pavimenti","group.route":"Percorso","group.carpets":"Tappeti","group.station_status":"Stato","group.station_actions":"Azioni","group.mop_washing":"Lavaggio del rullo","group.drying":"Asciugatura","group.emptying":"Svuotamento e acqua","group.obstacles":"Ostacoli e AI","group.charging":"Ricarica","group.dnd":"Non disturbare","group.voice":"Voce e luci","group.map":"Mappa","group.system":"Sistema","group.other":"Altro","group.diagnostics":"Diagnostica","group.consumables":"Materiali di consumo","group.totals":"Totali","group.order":"Ordine di pulizia","group.room_settings":"Impostazioni della stanza","group.shortcuts":"Scorciatoie","group.schedule":"Programmazione","group.runs":"Pulizie recenti","group.obstacle_photos":"Ostacoli","consumable.main_brush":"Spazzola principale","consumable.side_brush":"Spazzola laterale","consumable.filter":"Filtro","consumable.mop_pad":"Rullo lavante","consumable.sensor_dirty":"Sensori","consumable.wheel_dirty":"Ruota","consumable.water_outlet_filter_dirty":"Filtro uscita acqua","consumable.onboard_dirty_water_tank":"Serbatoio acqua sporca a bordo","consumable.reset":"Azzera","consumable.reset_name":"Azzera {name}","consumable.confirm":"Azzerare {name}?","consumable.left":"{h} rimanenti","maint.all_good":"Tutto in ordine","maint.replace_one":"Da sostituire: {name}","maint.due_many":"{n} pezzi da sostituire presto","maint.next":"Il prossimo: {name}","maint.hours":"{n} h","maint.days":"circa {n} giorni","rooms.customize":"Impostazioni per stanza","rooms.customize_off":"Attiva le impostazioni per stanza per scegliere modalit\xE0, aspirazione e acqua di ogni stanza.","rooms.hidden":"Nascosta","rooms.order":"Ordine","rooms.none":"Nessuna stanza in questa mappa","history.empty":"Ancora nessuna pulizia","history.completed":"Completata","history.interrupted":"Interrotta","history.show_map":"Mostra la mappa","history.hide_map":"Nascondi la mappa","common.cancel":"Annulla","common.confirm":"Conferma","common.on":"Acceso","common.off":"Spento","common.none":"Nessuno","common.read_only":"Sola lettura","common.more_info":"Altre informazioni","error.no_device":"Scegli il robot nell'editor della card","error.not_found":"Nessun robot Dreame trovato per questo dispositivo","error.service":"Azione non riuscita: {msg}","editor.device_id":"Robot","editor.name":"Nome","editor.icon":"Icona","editor.color":"Colore","editor.modes":"Modalit\xE0 di pulizia","editor.default_mode":"Modalit\xE0 iniziale","editor.rotate":"Rotazione aggiuntiva della mappa","editor.map_height":"Altezza della mappa (px, 0 = automatica)","editor.show_path":"Mostra il percorso di pulizia","editor.show_restrictions":"Mostra zone vietate e muri virtuali","editor.show_room_labels":"Mostra i nomi delle stanze","editor.show_furniture":"Mostra mobili e tappeti","editor.show_obstacles":"Mostra gli ostacoli","editor.setting":"Impostazione","editor.station_actions":"Pulsanti","editor.station_actions_helper":"Se non ne scegli nessuno, compaiono i primi quattro che il robot ha.","obstacle.unknown":"Ostacolo","obstacle.confidence":"Affidabilit\xE0 {n}%","obstacle.ignored":"Ignorato, il robot ci passa sopra","editor.hide":"Sezioni nascoste","editor.map_options":"Mappa","editor.section.header":"Intestazione","editor.section.alerts":"Avvisi","editor.section.status":"Stato","editor.section.map":"Mappa","editor.section.modes":"Selettore modalit\xE0","editor.section.quick":"Impostazioni rapide","editor.section.actions":"Pulsanti","editor.section.menu":"Menu"},A3={"mode.all":"Ganzes Zuhause","mode.rooms":"R\xE4ume","mode.zone":"Zone","mode.spot":"Punkt","mode.goto":"Hinfahren","hint.all":"Reinigt alle R\xE4ume mit den aktuellen Einstellungen","hint.rooms":"Tippe die R\xE4ume in der gew\xFCnschten Reihenfolge an","hint.zone":"Ziehe auf der Karte, um eine Zone zu zeichnen","hint.zone_edit":"Ziehe eine Zone, um sie zu verschieben, oder ihre Ecke, um die Gr\xF6\xDFe zu \xE4ndern","hint.spot":"Tippe auf die Stelle, die gereinigt werden soll","hint.goto":"Tippe auf das Ziel des Roboters","action.start":"Starten","action.pause":"Pausieren","action.resume":"Fortsetzen","action.stop":"Stoppen","action.dock":"Zur Station","action.locate":"Orten","action.clean_rooms":"{n} R\xE4ume reinigen","action.clean_room":"1 Raum reinigen","action.clean_zones":"{n} Zonen reinigen","action.clean_zone":"1 Zone reinigen","action.clean_spot":"Stelle reinigen","action.go_here":"Hierhin fahren","action.clear":"Auswahl aufheben","action.passes":"Durchg\xE4nge","map.zoom_in":"Vergr\xF6\xDFern","map.zoom_out":"Verkleinern","map.fit":"Karte einpassen","map.loading":"Karte wird geladen","map.unavailable":"Karte nicht verf\xFCgbar","map.static_hint":"Aktiviere die Kamera \u201EAktuelle Kartendaten\u201C f\xFCr die interaktive Karte","map.delete_zone":"Zone l\xF6schen","map.edit_zone":"Zonengr\xF6\xDFe \xE4ndern (Pfeiltasten, Umschalt + Pfeiltasten zum Verschieben)","map.max_zones":"H\xF6chstens {n} Zonen","status.battery":"Akku","status.progress":"Fortschritt","status.area":"Fl\xE4che","status.time":"Dauer","status.room":"Raum","status.drying":"Trocknung","status.last_run":"Letzte Reinigung","status.offline":"Der Roboter ist offline","sheet.cleaning":"Reinigung","sheet.rooms":"R\xE4ume","sheet.station":"Station","sheet.maintenance":"Wartung","sheet.settings":"Einstellungen","sheet.history":"Verlauf","sheet.remote":"Fernsteuerung","remote.hint":"Halte einen Pfeil gedr\xFCckt, um den Roboter zu bewegen, und lass ihn los, um ihn anzuhalten.","remote.forward":"Vorw\xE4rts","remote.back":"R\xFCckw\xE4rts","remote.left":"Nach links drehen","remote.right":"Nach rechts drehen","remote.stop":"Anhalten","remote.fast":"Schnell","sheet.close":"Schlie\xDFen","group.mode":"Modus","group.suction":"Saugen","group.mopping":"Wischen","group.route":"Route","group.carpets":"Teppiche","group.station_status":"Status","group.station_actions":"Aktionen","group.mop_washing":"Moppw\xE4sche","group.drying":"Trocknung","group.emptying":"Entleerung und Wasser","group.obstacles":"Hindernisse und KI","group.charging":"Laden","group.dnd":"Nicht st\xF6ren","group.voice":"Stimme und Licht","group.map":"Karte","group.system":"System","group.other":"Sonstiges","group.diagnostics":"Diagnose","group.consumables":"Verbrauchsteile","group.totals":"Gesamt","group.order":"Reinigungsreihenfolge","group.room_settings":"Raumeinstellungen","group.shortcuts":"Kurzbefehle","group.schedule":"Zeitplan","group.runs":"Letzte Reinigungen","group.obstacle_photos":"Hindernisse","consumable.main_brush":"Hauptb\xFCrste","consumable.side_brush":"Seitenb\xFCrste","consumable.filter":"Filter","consumable.mop_pad":"Wischwalze","consumable.sensor_dirty":"Sensoren","consumable.wheel_dirty":"Rad","consumable.water_outlet_filter_dirty":"Wasserauslassfilter","consumable.onboard_dirty_water_tank":"Interner Schmutzwassertank","consumable.reset":"Zur\xFCcksetzen","consumable.reset_name":"{name} zur\xFCcksetzen","consumable.confirm":"{name} zur\xFCcksetzen?","consumable.left":"noch {h}","maint.all_good":"Alles in Ordnung","maint.replace_one":"Bald ersetzen: {name}","maint.due_many":"{n} Teile bald ersetzen","maint.next":"Als N\xE4chstes: {name}","maint.hours":"{n} h","maint.days":"etwa {n} Tage","rooms.customize":"Einstellungen pro Raum","rooms.customize_off":"Aktiviere die Einstellungen pro Raum, um Modus, Saugkraft und Wassermenge f\xFCr jeden Raum festzulegen.","rooms.hidden":"Ausgeblendet","rooms.order":"Reihenfolge","rooms.none":"Keine R\xE4ume auf dieser Karte","history.empty":"Noch keine Reinigungen","history.completed":"Abgeschlossen","history.interrupted":"Unterbrochen","history.show_map":"Karte anzeigen","history.hide_map":"Karte ausblenden","common.cancel":"Abbrechen","common.confirm":"Best\xE4tigen","common.on":"An","common.off":"Aus","common.none":"Keine","common.read_only":"Schreibgesch\xFCtzt","common.more_info":"Weitere Informationen","error.no_device":"W\xE4hle deinen Roboter im Karteneditor aus","error.not_found":"Kein Dreame-Roboter f\xFCr dieses Ger\xE4t gefunden","error.service":"Aktion fehlgeschlagen: {msg}","editor.device_id":"Roboter","editor.name":"Name","editor.icon":"Symbol","editor.color":"Farbe","editor.modes":"Reinigungsmodi","editor.default_mode":"Standardmodus","editor.rotate":"Zus\xE4tzliche Kartendrehung","editor.map_height":"Kartenh\xF6he (px, 0 = automatisch)","editor.show_path":"Reinigungsweg anzeigen","editor.show_restrictions":"Sperrzonen und virtuelle W\xE4nde anzeigen","editor.show_room_labels":"Raumnamen anzeigen","editor.show_furniture":"M\xF6bel und Teppiche anzeigen","editor.show_obstacles":"Hindernisse anzeigen","editor.setting":"Einstellung","editor.station_actions":"Schaltfl\xE4chen","editor.station_actions_helper":"Ohne Auswahl werden die ersten vier angezeigt, die der Roboter hat.","obstacle.unknown":"Hindernis","obstacle.confidence":"{n} % Sicherheit","obstacle.ignored":"Ignoriert, der Roboter f\xE4hrt dar\xFCber","editor.hide":"Ausgeblendete Bereiche","editor.map_options":"Karte","editor.section.header":"Kopfzeile","editor.section.alerts":"Warnungen","editor.section.status":"Statusanzeigen","editor.section.map":"Karte","editor.section.modes":"Modusauswahl","editor.section.quick":"Schnelleinstellungen","editor.section.actions":"Schaltfl\xE4chen","editor.section.menu":"Men\xFC"},d3={"mode.all":"Toute la maison","mode.rooms":"Pi\xE8ces","mode.zone":"Zone","mode.spot":"Point","mode.goto":"Aller \xE0","hint.all":"Nettoie toutes les pi\xE8ces avec les r\xE9glages actuels","hint.rooms":"Touchez les pi\xE8ces \xE0 nettoyer, dans l'ordre","hint.zone":"Faites glisser sur la carte pour dessiner une zone","hint.zone_edit":"Faites glisser une zone pour la d\xE9placer, son coin pour la redimensionner","hint.spot":"Touchez le point \xE0 nettoyer","hint.goto":"Touchez l'endroit o\xF9 le robot doit aller","action.start":"D\xE9marrer","action.pause":"Pause","action.resume":"Reprendre","action.stop":"Arr\xEAter","action.dock":"Base","action.locate":"Localiser","action.clean_rooms":"Nettoyer {n} pi\xE8ces","action.clean_room":"Nettoyer 1 pi\xE8ce","action.clean_zones":"Nettoyer {n} zones","action.clean_zone":"Nettoyer 1 zone","action.clean_spot":"Nettoyer ici","action.go_here":"Aller ici","action.clear":"Effacer la s\xE9lection","action.passes":"Passages","map.zoom_in":"Zoom avant","map.zoom_out":"Zoom arri\xE8re","map.fit":"Ajuster la carte","map.loading":"Chargement de la carte","map.unavailable":"Carte non disponible","map.static_hint":"Activez la cam\xE9ra \xAB\xA0Donn\xE9es de la carte actuelle\xA0\xBB pour la carte interactive","map.delete_zone":"Supprimer la zone","map.edit_zone":"Redimensionner la zone (fl\xE8ches, Maj + fl\xE8ches pour la d\xE9placer)","map.max_zones":"{n} zones au maximum","status.battery":"Batterie","status.progress":"Progression","status.area":"Surface","status.time":"Dur\xE9e","status.room":"Pi\xE8ce","status.drying":"S\xE9chage","status.last_run":"Dernier nettoyage","status.offline":"Le robot est hors ligne","sheet.cleaning":"Nettoyage","sheet.rooms":"Pi\xE8ces","sheet.station":"Station","sheet.maintenance":"Entretien","sheet.settings":"Param\xE8tres","sheet.history":"Historique","sheet.remote":"T\xE9l\xE9commande","remote.hint":"Maintenez une fl\xE8che pour d\xE9placer le robot, rel\xE2chez-la pour l'arr\xEAter.","remote.forward":"Avancer","remote.back":"Reculer","remote.left":"Tourner \xE0 gauche","remote.right":"Tourner \xE0 droite","remote.stop":"Arr\xEAter","remote.fast":"Rapide","sheet.close":"Fermer","group.mode":"Mode","group.suction":"Aspiration","group.mopping":"Lavage des sols","group.route":"Itin\xE9raire","group.carpets":"Tapis","group.station_status":"\xC9tat","group.station_actions":"Actions","group.mop_washing":"Lavage de la serpilli\xE8re","group.drying":"S\xE9chage","group.emptying":"Vidage et eau","group.obstacles":"Obstacles et IA","group.charging":"Recharge","group.dnd":"Ne pas d\xE9ranger","group.voice":"Voix et lumi\xE8res","group.map":"Carte","group.system":"Syst\xE8me","group.other":"Autres","group.diagnostics":"Diagnostic","group.consumables":"Consommables","group.totals":"Totaux","group.order":"Ordre de nettoyage","group.room_settings":"R\xE9glages de la pi\xE8ce","group.shortcuts":"Raccourcis","group.schedule":"Programmation","group.runs":"Nettoyages r\xE9cents","group.obstacle_photos":"Obstacles","consumable.main_brush":"Brosse principale","consumable.side_brush":"Brosse lat\xE9rale","consumable.filter":"Filtre","consumable.mop_pad":"Rouleau serpilli\xE8re","consumable.sensor_dirty":"Capteurs","consumable.wheel_dirty":"Roue","consumable.water_outlet_filter_dirty":"Filtre de sortie d'eau","consumable.onboard_dirty_water_tank":"R\xE9servoir d'eau sale embarqu\xE9","consumable.reset":"R\xE9initialiser","consumable.reset_name":"R\xE9initialiser\xA0: {name}","consumable.confirm":"R\xE9initialiser\xA0: {name}\xA0?","consumable.left":"encore {h}","maint.all_good":"Tout est en ordre","maint.replace_one":"\xC0 remplacer bient\xF4t\xA0: {name}","maint.due_many":"{n} \xE9l\xE9ments \xE0 remplacer bient\xF4t","maint.next":"\xC0 suivre\xA0: {name}","maint.hours":"{n} h","maint.days":"environ {n} jours","rooms.customize":"R\xE9glages par pi\xE8ce","rooms.customize_off":"Activez les r\xE9glages par pi\xE8ce pour choisir le mode, l'aspiration et l'eau de chaque pi\xE8ce.","rooms.hidden":"Masqu\xE9e","rooms.order":"Ordre","rooms.none":"Aucune pi\xE8ce sur cette carte","history.empty":"Aucun nettoyage pour l'instant","history.completed":"Termin\xE9","history.interrupted":"Interrompu","history.show_map":"Afficher la carte","history.hide_map":"Masquer la carte","common.cancel":"Annuler","common.confirm":"Confirmer","common.on":"Activ\xE9","common.off":"D\xE9sactiv\xE9","common.none":"Aucun","common.read_only":"Lecture seule","common.more_info":"Plus d'informations","error.no_device":"Choisissez votre robot dans l'\xE9diteur de la carte","error.not_found":"Aucun robot Dreame trouv\xE9 pour cet appareil","error.service":"\xC9chec de l'action\xA0: {msg}","editor.device_id":"Robot","editor.name":"Nom","editor.icon":"Ic\xF4ne","editor.color":"Couleur","editor.modes":"Modes de nettoyage","editor.default_mode":"Mode par d\xE9faut","editor.rotate":"Rotation suppl\xE9mentaire de la carte","editor.map_height":"Hauteur de la carte (px, 0 = automatique)","editor.show_path":"Afficher le trajet de nettoyage","editor.show_restrictions":"Afficher les zones interdites et les murs virtuels","editor.show_room_labels":"Afficher le nom des pi\xE8ces","editor.show_furniture":"Afficher les meubles et les tapis","editor.show_obstacles":"Afficher les obstacles","editor.setting":"R\xE9glage","editor.station_actions":"Boutons","editor.station_actions_helper":"Sans s\xE9lection, les quatre premiers dont dispose le robot sont affich\xE9s.","obstacle.unknown":"Obstacle","obstacle.confidence":"Fiabilit\xE9 {n}\xA0%","obstacle.ignored":"Ignor\xE9, le robot passe dessus","editor.hide":"Sections masqu\xE9es","editor.map_options":"Carte","editor.section.header":"En-t\xEAte","editor.section.alerts":"Alertes","editor.section.status":"Indicateurs d'\xE9tat","editor.section.map":"Carte","editor.section.modes":"S\xE9lecteur de mode","editor.section.quick":"R\xE9glages rapides","editor.section.actions":"Boutons","editor.section.menu":"Menu"},p3={"mode.all":"Toda la casa","mode.rooms":"Habitaciones","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Ir a","hint.all":"Limpia todas las habitaciones con los ajustes actuales","hint.rooms":"Toca las habitaciones que quieres limpiar, en orden","hint.zone":"Arrastra en el mapa para dibujar una zona","hint.zone_edit":"Arrastra una zona para moverla, o su esquina para cambiar su tama\xF1o","hint.spot":"Toca el punto que quieres limpiar","hint.goto":"Toca a d\xF3nde debe ir el robot","action.start":"Iniciar","action.pause":"Pausar","action.resume":"Reanudar","action.stop":"Detener","action.dock":"Base","action.locate":"Localizar","action.clean_rooms":"Limpiar {n} cuartos","action.clean_room":"Limpiar 1 cuarto","action.clean_zones":"Limpiar {n} zonas","action.clean_zone":"Limpiar 1 zona","action.clean_spot":"Limpiar aqu\xED","action.go_here":"Ir aqu\xED","action.clear":"Borrar selecci\xF3n","action.passes":"Pasadas","map.zoom_in":"Acercar","map.zoom_out":"Alejar","map.fit":"Ajustar el mapa","map.loading":"Cargando el mapa","map.unavailable":"Mapa no disponible","map.static_hint":"Activa la c\xE1mara \xABDatos del mapa actual\xBB para el mapa interactivo","map.delete_zone":"Eliminar zona","map.edit_zone":"Cambiar el tama\xF1o de la zona (flechas, May\xFAs + flechas para moverla)","map.max_zones":"Como m\xE1ximo {n} zonas","status.battery":"Bater\xEDa","status.progress":"Progreso","status.area":"\xC1rea","status.time":"Tiempo","status.room":"Habitaci\xF3n","status.drying":"Secado","status.last_run":"\xDAltima limpieza","status.offline":"El robot est\xE1 sin conexi\xF3n","sheet.cleaning":"Limpieza","sheet.rooms":"Habitaciones","sheet.station":"Estaci\xF3n","sheet.maintenance":"Mantenimiento","sheet.settings":"Ajustes","sheet.history":"Historial","sheet.remote":"Control remoto","remote.hint":"Mant\xE9n pulsada una flecha para mover el robot y su\xE9ltala para detenerlo.","remote.forward":"Adelante","remote.back":"Atr\xE1s","remote.left":"Girar a la izquierda","remote.right":"Girar a la derecha","remote.stop":"Detener","remote.fast":"R\xE1pido","sheet.close":"Cerrar","group.mode":"Modo","group.suction":"Aspiraci\xF3n","group.mopping":"Fregado","group.route":"Ruta","group.carpets":"Alfombras","group.station_status":"Estado","group.station_actions":"Acciones","group.mop_washing":"Lavado de la mopa","group.drying":"Secado","group.emptying":"Vaciado y agua","group.obstacles":"Obst\xE1culos e IA","group.charging":"Carga","group.dnd":"No molestar","group.voice":"Voz y luces","group.map":"Mapa","group.system":"Sistema","group.other":"Otros","group.diagnostics":"Diagn\xF3stico","group.consumables":"Consumibles","group.totals":"Totales","group.order":"Orden de limpieza","group.room_settings":"Ajustes de la habitaci\xF3n","group.shortcuts":"Atajos","group.schedule":"Programaci\xF3n","group.runs":"Limpiezas recientes","group.obstacle_photos":"Obst\xE1culos","consumable.main_brush":"Cepillo principal","consumable.side_brush":"Cepillo lateral","consumable.filter":"Filtro","consumable.mop_pad":"Rodillo de fregado","consumable.sensor_dirty":"Sensores","consumable.wheel_dirty":"Rueda","consumable.water_outlet_filter_dirty":"Filtro de salida de agua","consumable.onboard_dirty_water_tank":"Dep\xF3sito interno de agua sucia","consumable.reset":"Restablecer","consumable.reset_name":"Restablecer {name}","consumable.confirm":"\xBFRestablecer {name}?","consumable.left":"quedan {h}","maint.all_good":"Todo en orden","maint.replace_one":"Cambiar pronto: {name}","maint.due_many":"{n} piezas por cambiar pronto","maint.next":"Siguiente: {name}","maint.hours":"{n} h","maint.days":"unos {n} d\xEDas","rooms.customize":"Ajustes por habitaci\xF3n","rooms.customize_off":"Activa los ajustes por habitaci\xF3n para elegir el modo, la succi\xF3n y el agua de cada habitaci\xF3n.","rooms.hidden":"Oculta","rooms.order":"Orden","rooms.none":"No hay habitaciones en este mapa","history.empty":"Todav\xEDa no hay limpiezas","history.completed":"Completada","history.interrupted":"Interrumpida","history.show_map":"Mostrar el mapa","history.hide_map":"Ocultar el mapa","common.cancel":"Cancelar","common.confirm":"Confirmar","common.on":"Activado","common.off":"Desactivado","common.none":"Ninguno","common.read_only":"Solo lectura","common.more_info":"M\xE1s informaci\xF3n","error.no_device":"Elige tu robot en el editor de la tarjeta","error.not_found":"No se encontr\xF3 ning\xFAn robot Dreame para este dispositivo","error.service":"La acci\xF3n ha fallado: {msg}","editor.device_id":"Robot","editor.name":"Nombre","editor.icon":"Icono","editor.color":"Color","editor.modes":"Modos de limpieza","editor.default_mode":"Modo predeterminado","editor.rotate":"Rotaci\xF3n adicional del mapa","editor.map_height":"Altura del mapa (px, 0 = autom\xE1tica)","editor.show_path":"Mostrar el recorrido de limpieza","editor.show_restrictions":"Mostrar zonas prohibidas y paredes virtuales","editor.show_room_labels":"Mostrar los nombres de las habitaciones","editor.show_furniture":"Mostrar muebles y alfombras","editor.show_obstacles":"Mostrar obst\xE1culos","editor.setting":"Ajuste","editor.station_actions":"Botones","editor.station_actions_helper":"Sin selecci\xF3n, se muestran los cuatro primeros que tiene el robot.","obstacle.unknown":"Obst\xE1culo","obstacle.confidence":"Confianza del {n}%","obstacle.ignored":"Ignorado, el robot pasa por encima","editor.hide":"Secciones ocultas","editor.map_options":"Mapa","editor.section.header":"Encabezado","editor.section.alerts":"Alertas","editor.section.status":"Indicadores de estado","editor.section.map":"Mapa","editor.section.modes":"Selector de modo","editor.section.quick":"Ajustes r\xE1pidos","editor.section.actions":"Botones","editor.section.menu":"Men\xFA"},e5={en:l2,it:n3,de:A3,fr:d3,es:p3};function r5(e){return e?.locale?.language||e?.language||"en"}function t5(e,V){return r5(e).split("-")[0]==="de"?V:V.toLowerCase()}function u(e,V,C){let H=r5(e),r=(e5[H]||e5[H.split("-")[0]]||l2)[V]??l2[V]??V;if(C)for(let[t,i]of Object.entries(C))r=r.replace(`{${t}}`,String(i));return r}var S="dreame_vacuum",m3=/_room_(\d+)_/,M5=new Set(["unavailable","unknown",""]),b=new Set(["cleaning","returning","paused"]);function R1(e){let V=e?.attributes.selected_map_id??e?.attributes.selected_map;return V==null||V===""?void 0:String(V)}function v(e){return!!e&&!M5.has(e.state)}function X(e){return e.charAt(0).toUpperCase()+e.slice(1).replace(/_/g," ")}function T(e){if(!v(e)||e.attributes.restored)return!1;let V=e.attributes.options;return!(Array.isArray(V)&&(V.length===0||V.length===1&&V[0]==="unavailable"))}function v2(e,V,C){let H=e.states[V],L=e.states[C],r=t=>t?M5.has(t.state)?t.attributes.restored?0:1:t.attributes.restored?1:2:-1;return r(H)>r(L)}function s3(e,V){if(V.device_id)return V.device_id;if(V.entity)return e.entities?.[V.entity]?.device_id??void 0}function Y(e,V){let C=s3(e,V),H=C?e.devices?.[C]:void 0,L={deviceId:C,deviceName:H?.name_by_user||H?.name||"",global:new Map,rooms:new Map,all:[]};if(!C)return V.entity&&(L.vacuum=V.entity),L;for(let r of Object.values(e.entities||{})){if(r.device_id!==C)continue;let t=r.entity_id;L.all.push(t);let i=t.split(".")[0],M=r.translation_key||(i==="vacuum"?"vacuum":void 0);if(i==="vacuum"){(!L.vacuum||v2(e,t,L.vacuum))&&(L.vacuum=t);continue}if(!M)continue;let a=`${i}.${M}`,n=i!=="camera"?m3.exec(t):null;if(n){let d=Number(n[1]),s=L.rooms.get(d);s||L.rooms.set(d,s=new Map),(!s.has(a)||v2(e,t,s.get(a)))&&s.set(a,t)}else(!L.global.has(a)||v2(e,t,L.global.get(a)))&&L.global.set(a,t)}return!L.vacuum&&V.entity&&(L.vacuum=V.entity),L.all.sort(),L}function i5(e){return Object.values(e.entities||{}).find(C=>C.platform===S&&C.entity_id.startsWith("vacuum.")&&C.device_id)?.device_id??void 0}function J(e,V,C){if(!e)return"";let H=String(e.attributes.friendly_name??e.entity_id),L=V.trim();return L&&H.startsWith(L)&&(H=H.slice(L.length).trim()),C&&H.endsWith(C)&&(H=H.slice(0,-C.length).trim()),H||(H=String(e.attributes.friendly_name??e.entity_id)),H.charAt(0).toUpperCase()+H.slice(1)}function F1(e,V,C){let H=(V.vacuum?e.states[V.vacuum]?.attributes:void 0)??{},L=H.rooms,r;return L&&typeof L=="object"&&!Array.isArray(L)?r=L[H.selected_map]??Object.values(L)[0]:Array.isArray(L)&&(r=L),!r?.length&&C&&(r=C),(r??[]).filter(t=>Number.isFinite(Number(t.id))).map(t=>{let i=Number(t.id),M=V.rooms.get(i)?.get("select.visibility");return{id:i,name:String(t.name??`#${i}`),icon:t.icon,hidden:M?e.states[M]?.state==="hidden":!1}})}function B(e,V,C){if(e.kind==="vector")return[(V+32768)/10,6554-(C+32768)/10];let[H,L,r,t,i,M]=e.affine;return[H*V+L*C+r,t*V+i*C+M]}function C1(e,V,C){if(e.kind==="vector")return[Math.round(V*10-32768),Math.round((6554-C)*10-32768)];let[H,L,r,t,i,M]=e.affine,a=H*i-L*t;if(!a)return[0,0];let n=V-r,d=C-M;return[Math.round((i*n-L*d)/a),Math.round((H*d-t*n)/a)]}function c2(e,V){return[[V[0],V[1]],[V[2],V[1]],[V[2],V[3]],[V[0],V[3]]].flatMap(([H,L])=>B(e,H,L))}function u2(e,V,C){let H=C1(e,V[0],V[1]),L=C1(e,C[0],C[1]);return[Math.min(H[0],L[0]),Math.min(H[1],L[1]),Math.max(H[0],L[0]),Math.max(H[1],L[1])]}function Z2(e,V,C=0){let H=(t,i)=>Math.abs(i-t)>=C?i:t+(i>=t?C:-C),L=H(e[0],V[0]),r=H(e[1],V[1]);return[Math.min(e[0],L),Math.min(e[1],r),Math.max(e[0],L),Math.max(e[1],r)]}function o5(e,V){for(let C=e.length-1;C>=0;C--){let H=e[C];if(V[0]>=H[0]&&V[0]<=H[2]&&V[1]>=H[1]&&V[1]<=H[3])return C}return-1}function l3(e){if(!Array.isArray(e)||e.length<3)return;let[V,C,H]=e,L=[[V.vacuum.x,V.vacuum.y,1],[C.vacuum.x,C.vacuum.y,1],[H.vacuum.x,H.vacuum.y,1]],r=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]),t=r(L);if(!t)return;let i=m=>[0,1,2].map(l=>r(L.map((x,Z)=>x.map((f,$)=>$===l?m[Z]:f)))/t),[M,a,n]=i([V.map.x,C.map.x,H.map.x]),[d,s,p]=i([V.map.y,C.map.y,H.map.y]);return[M,a,n,d,s,p]}function v3(e,V){let C=[137,80,78,71,13,10,26,10];for(let r=0;r<8;r++)if(e[r]!==C[r])throw new Error("Not a PNG image");let H=new DataView(e.buffer,e.byteOffset,e.byteLength),L=8;for(;L+8<=e.length;){let r=H.getUint32(L),t=String.fromCharCode(...e.subarray(L+4,L+8)),i=e.subarray(L+8,L+8+r);if(L+=12+r,t==="IEND")break;if(t!=="zTXt"&&t!=="tEXt")continue;let M=i.indexOf(0);if(!(M<0||String.fromCharCode(...i.subarray(0,M))!==V))return t==="zTXt"?{data:i.subarray(M+2),compressed:!0}:{data:i.subarray(M+1),compressed:!1}}}async function x3(e){let V=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(V).arrayBuffer())}async function a5(e){let V=v3(e,"ValetudoMap");if(!V)throw new Error("No ValetudoMap data in the image");let C=V.compressed?await x3(V.data):V.data;return u3(JSON.parse(new TextDecoder().decode(C)))}function c3(e){let V=[],C=e.compressedPixels;if(Array.isArray(C)&&C.length){for(let r=0;r+2<C.length;r+=3)C[r+2]>0&&V.push([C[r],C[r+1],C[r+2]]);return V}let H=e.pixels;if(!Array.isArray(H))return V;let L=[];for(let r=0;r+1<H.length;r+=2)L.push([H[r],H[r+1]]);L.sort((r,t)=>r[1]-t[1]||r[0]-t[0]);for(let[r,t]of L){let i=V[V.length-1];i&&i[1]===t&&i[0]+i[2]===r?i[2]++:i&&i[1]===t&&r<i[0]+i[2]||V.push([r,t,1])}return V}function x2(e){let V=[...e].sort((L,r)=>L[1]-r[1]||L[0]-r[0]),C=new Map,H=[];for(let[L,r,t]of V){let i=`${L}:${t}`,M=C.get(i);if(M&&M.y+M.h===r)M.h++;else{let a={x:L,y:r,n:t,h:1};C.set(i,a),H.push(a)}}return H.map(L=>`M${L.x} ${L.y}h${L.n}v${L.h}h${-L.n}z`).join("")}function u3(e){if(!e||!Array.isArray(e.layers))throw new Error("Invalid map data");let V=Number(e.pixelSize)||5,C={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},H=(p,m)=>{C.minX=Math.min(C.minX,p),C.minY=Math.min(C.minY,m),C.maxX=Math.max(C.maxX,p),C.maxY=Math.max(C.maxY,m)},L="",r="",t=[];for(let p of e.layers){let m=c3(p);if(m.length){for(let[l,x,Z]of m)H(l*V,x*V),H((l+Z)*V,(x+1)*V);if(p.type==="floor")L+=x2(m);else if(p.type==="wall")r+=x2(m);else if(p.type==="segment"){let l=Number(p.metaData?.segmentId);if(!Number.isFinite(l))continue;let x=new Map,Z=0,f=0,$=0,V2=1/0,O1=1/0,L2=-1/0,y1=-1/0;for(let[Q,k,_]of m){let a1=x.get(k);a1||x.set(k,a1=[]),a1.push([Q,_]),Z+=(Q+_/2)*_,f+=(k+.5)*_,$+=_,V2=Math.min(V2,Q),O1=Math.min(O1,k),L2=Math.max(L2,Q+_),y1=Math.max(y1,k+1)}let k1=[Z/$*V,f/$*V];if(!A5(x,k1[0]/V,k1[1]/V)){let Q=Math.round((O1+y1)/2),k=h3(x,Q);if(k){let[_,a1]=k.runs.reduce((E2,$2)=>$2[1]>E2[1]?$2:E2);k1=[(_+a1/2)*V,(k.y+.5)*V]}}t.push({id:l,name:p.metaData?.name??void 0,d:x2(m),rows:x,mid:k1,size:[(L2-V2)*V,(y1-O1)*V]})}}}let i=p=>p&&p.points?.length>=2?{x:p.points[0],y:p.points[1],angle:Number(p.metaData?.angle)||0}:void 0,M=Array.isArray(e.entities)?e.entities:[],a=i(M.find(p=>p.type==="robot_position")),n=i(M.find(p=>p.type==="charger_location"));a&&H(a.x,a.y),n&&H(n.x,n.y);let d=(p,m=0)=>M.filter(l=>l.type===p&&Array.isArray(l.points)&&l.points.length>=m).map(l=>l.points),s=d("path").map(Z3).filter(p=>p.length>=4);return Number.isFinite(C.minX)||Object.assign(C,{minX:0,minY:0,maxX:100,maxY:100}),t.sort((p,m)=>p.id-m.id),{kind:"vector",pixelSize:V,rotation:S3(360-(Number(e.metaData?.rotation)||0)),floor:L,walls:r,segments:t,robot:a,charger:n,paths:s,noGo:d("no_go_area",6),noMop:d("no_mop_area",6),virtualWalls:d("virtual_wall",4),activeZones:d("active_zone",6),bounds:C}}function Z3(e){let V=[];for(let C=0;C+1<e.length;C+=2){let H=e[C],L=e[C+1];!Number.isFinite(H)||!Number.isFinite(L)||V.length>=2&&V[V.length-2]===H&&V[V.length-1]===L||V.push(H,L)}return V}function n5(e){let V="";for(let C of e){let H=C.length&-2;if(!(H<4)){V+=`M${C[0]} ${C[1]}L`;for(let L=2;L<H;L+=2)V+=(L>2?" ":"")+`${C[L]} ${C[L+1]}`}}return V}function h3(e,V){let C;for(let[H,L]of e)(!C||Math.abs(H-V)<Math.abs(C.y-V))&&(C={y:H,runs:L});return C}function A5(e,V,C){return!!e.get(Math.floor(C))?.some(([L,r])=>V>=L&&V<L+r)}function d5(e,V,C){if(e.kind==="vector"){let t=V/e.pixelSize,i=C/e.pixelSize;return e.segments.find(M=>A5(M.rows,t,i))?.id}let[H,L]=C1(e,V,C),r=e.rooms.filter(t=>H>=t.box[0]&&H<=t.box[2]&&L>=t.box[1]&&L<=t.box[3]);return r.sort((t,i)=>(t.box[2]-t.box[0])*(t.box[3]-t.box[1])-(i.box[2]-i.box[0])*(i.box[3]-i.box[1])),r[0]?.id}function S3(e){return(Math.round((Number(e)||0)/90)*90%360+360)%360}function p5(e,V,C,H){let L=l3(e.calibration_points);if(!L)return;let r={kind:"image",url:V,width:C,height:H,rotation:0,affine:L,rooms:[],bounds:{minX:0,minY:0,maxX:C,maxY:H}},t=e.rooms&&typeof e.rooms=="object"?Object.values(e.rooms):[];for(let M of t){let a=Number(M.room_id??M.id);if(!Number.isFinite(a)||![M.x0,M.y0,M.x1,M.y1].every(Number.isFinite))continue;let n=[Math.min(M.x0,M.x1),Math.min(M.y0,M.y1),Math.max(M.x0,M.x1),Math.max(M.y0,M.y1)],d=Number.isFinite(M.x)?M.x:(n[0]+n[2])/2,s=Number.isFinite(M.y)?M.y:(n[1]+n[3])/2;r.rooms.push({id:a,box:n,mid:B(r,d,s)})}let i=e.vacuum_position;if(i&&Number.isFinite(i.x)){let[M,a]=B(r,i.x,i.y);r.robot={x:M,y:a,angle:0}}return r}var O=e=>typeof e=="number"&&Number.isFinite(e)?e:Number(e);function m5(e,V,C,H,L){let r=L*Math.PI/180,t=Math.cos(r),i=Math.sin(r);return[[-C/2,-H/2],[C/2,-H/2],[C/2,H/2],[-C/2,H/2]].map(([M,a])=>[e+M*t-a*i,V+M*i+a*t])}function s5(e){return(Array.isArray(e?.furnitures)?e.furnitures:[]).map(C=>({x:O(C.x),y:O(C.y),w:O(C.width),h:O(C.height),angle:O(C.angle)||0,type:C.type?String(C.type):void 0})).filter(C=>[C.x,C.y,C.w,C.h].every(Number.isFinite)&&C.w>0&&C.h>0)}function l5(e){return(Array.isArray(e?.carpets)?e.carpets:[]).map(C=>[C.x0,C.y0,C.x1,C.y1,C.x2,C.y2,C.x3,C.y3].map(O)).filter(C=>C.every(Number.isFinite))}function v5(e){let V=e?.obstacles&&typeof e.obstacles=="object"?Object.entries(e.obstacles):[],C=Object.entries(e?.obstacle_picture??{});return V.map(([H,L])=>({id:H,x:O(L.x),y:O(L.y),type:L.type?String(L.type):void 0,room:L.room?String(L.room):void 0,possibility:Number.isFinite(O(L.possibility))?O(L.possibility):void 0,ignored:/ignored/i.test(String(L.ignore_status??""))&&!/not ignored/i.test(String(L.ignore_status??"")),picture:C.find(([r])=>r.split(":")[0].trim()===H)?.[1]})).filter(H=>Number.isFinite(H.x)&&Number.isFinite(H.y))}function g3(e,V){if(e.segments.length!==V.segments.length)return!1;for(let C=0;C<e.segments.length;C++)if(e.segments[C].id!==V.segments[C].id)return!1;return Math.abs(e.bounds.minX-V.bounds.minX)<100&&Math.abs(e.bounds.maxY-V.bounds.maxY)<100}var E1=class{constructor(V,C=2500,H=15e3,L=5e3){this.onChange=V;this.minInterval=C;this.fetchTimeout=H;this.retryDelay=L;this.loading=!1;this.keepPath=!1;this.inflight=!1;this.nextAllowed=0;this.disposed=!1}update(V,C,H=C,L=!1){if(this.disposed=!1,this.hass=V,this.keepPath=L,!C){this._cancelPending(),this.loadedKey=void 0,(this.map||this.error||this.loading)&&(this.map=void 0,this.error=void 0,this.loading=!1,this.onChange());return}let r=H||C;r===this.loadedKey||r===this.queued?.key||(this.queued={url:C,key:r},this.schedule())}dispose(){this.disposed=!0,this._cancelPending(),this.hass=void 0,this.loading=!1}_cancelPending(){this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0;let V=this.abort;this.abort=void 0,V?.abort(),this.inflight=!1}schedule(){if(this.disposed||this.inflight)return;this.timer!==void 0&&clearTimeout(this.timer);let V=Math.max(0,this.nextAllowed-Date.now());this.timer=setTimeout(()=>{this.timer=void 0,this.fetch()},V)}async fetch(){let V=this.queued,C=this.hass;if(this.disposed||!V||!C)return;this.queued=void 0,this.inflight=!0,this.nextAllowed=Date.now()+this.minInterval,this.map||(this.loading=!0,this.onChange());let H=new AbortController;this.abort=H;let L=setTimeout(()=>H.abort(),this.fetchTimeout);try{let{url:r}=V,i=!/[?&]token=/.test(r)&&C.fetchWithAuth?await C.fetchWithAuth(r,{signal:H.signal,cache:"no-store"}):await fetch(C.hassUrl?C.hassUrl(r):r,{credentials:"same-origin",cache:"no-store",signal:H.signal});if(!i.ok)throw new Error(`HTTP ${i.status}`);let M=await a5(new Uint8Array(await i.arrayBuffer()));if(this.abort!==H)return;!M.paths.length&&this.keepPath&&this.map?.paths.length&&g3(this.map,M)&&(M.paths=this.map.paths),this.map=M,this.loadedKey=V.key,this.error=void 0}catch(r){if(this.abort!==H||this.disposed)return;this.error=r?.name==="AbortError"?"Request timed out":r?.message??String(r),this.nextAllowed=Date.now()+this.retryDelay}finally{clearTimeout(L),this.abort===H&&(this.abort=void 0,this.loading=!1,this.inflight=!1,this.disposed||(this.onChange(),this.queued&&this.schedule()))}}};function W([e,V],C){switch((C%360+360)%360){case 90:return[-V,e];case 180:return[-e,-V];case 270:return[V,-e];default:return[e,V]}}function $1(e,V){let C=[W([e.minX,e.minY],V),W([e.maxX,e.minY],V),W([e.maxX,e.maxY],V),W([e.minX,e.maxY],V)];return{minX:Math.min(...C.map(H=>H[0])),minY:Math.min(...C.map(H=>H[1])),maxX:Math.max(...C.map(H=>H[0])),maxY:Math.max(...C.map(H=>H[1]))}}function x5(e,V,C,H=.04){let L=Math.max(1,e.maxX-e.minX),r=Math.max(1,e.maxY-e.minY),t=(e.minX+e.maxX)/2,i=(e.minY+e.maxY)/2,M=V>0&&C>0?V/C:L/r,a=L*(1+H*2),n=r*(1+H*2);return a/n>M?n=a/M:a=n*M,{x:t-a/2,y:i-n/2,w:a,h:n}}var H1=(e,V)=>V>0?V/e.w:1;function c5(e,V,C){let H=H1(e,V);return[(C[0]-e.x)*H,(C[1]-e.y)*H]}function h2(e,V,C){let H=H1(e,V);return[C[0]/H+e.x,C[1]/H+e.y]}function v1(e,V,C,H,L,r){let t=Math.min(r,Math.max(L,e.w/C)),i=t/e.w,M=h2(e,V,H);return{x:M[0]-(M[0]-e.x)*i,y:M[1]-(M[1]-e.y)*i,w:t,h:e.h*i}}function S2(e,V,C,H){let L=H1(e,V);return{...e,x:e.x-C/L,y:e.y-H/L}}function u5(e,V){let C=Math.min(V.maxX,Math.max(V.minX,e.x+e.w/2)),H=Math.min(V.maxY,Math.max(V.minY,e.y+e.h/2));return{...e,x:C-e.w/2,y:H-e.h/2}}function Z5(e,V,C){if(!(V>0&&C>0))return e;let H=e.w*(C/V),L=e.y+e.h/2;return{...e,y:L-H/2,h:H}}var g2=["blue","green","amber","purple","cyan","deep-orange","pink","light-green","indigo","teal","lime","orange","light-blue","brown"],L1=e=>`var(--${g2[(Math.abs(e)-1+g2.length)%g2.length]}-color)`,f3=8,b3=6,D1=5,h5=200,S5=100,O3=e=>e.replace(/[^a-z0-9:_-]/gi,""),V1=class extends h{constructor(){super();this._pointers=new Map;this._onDown=C=>{if(!this._view||!this.model||C.button>0||C.target.closest?.(".overlay-control"))return;C.currentTarget.setPointerCapture?.(C.pointerId);let H=this._local(C);if(this._pointers.set(C.pointerId,H),this._pointers.size===2){let[r,t]=[...this._pointers.values()];this._draft=void 0,this._gesture={kind:"pinch",start:H,last:[(r[0]+t[0])/2,(r[1]+t[1])/2],dist:Math.hypot(r[0]-t[0],r[1]-t[1]),moved:!0};return}if(this.mode==="zone"){let r=this._toMm(H),t=o5(this.zones,r);if(t>=0){this._gesture={kind:"move",start:H,last:H,moved:!1,index:t,origin:this.zones[t],grab:r};return}}let L=this.mode==="zone"&&this.zones.length<D1;this._gesture={kind:L?"draw":"tap",start:H,last:H,moved:!1}};this._onMove=C=>{let H=this._gesture;if(!H||!this._pointers.has(C.pointerId))return;let L=this._local(C);if(this._pointers.set(C.pointerId,L),H.kind==="pinch"&&this._pointers.size>=2){let[r,t]=[...this._pointers.values()],i=[(r[0]+t[0])/2,(r[1]+t[1])/2],M=Math.hypot(r[0]-t[0],r[1]-t[1]),a=S2(this._view,this._size[0],i[0]-H.last[0],i[1]-H.last[1]);H.dist&&M>0&&(a=v1(a,this._size[0],M/H.dist,i,...this._limits())),this._setView(a),H.last=i,H.dist=M,C.preventDefault();return}if(!(!H.moved&&Math.hypot(L[0]-H.start[0],L[1]-H.start[1])<b3)){if(H.moved=!0,H.kind==="move"&&H.origin&&H.grab&&H.index!==void 0){let r=this._toMm(L),t=r[0]-H.grab[0],i=r[1]-H.grab[1],M=H.origin;this._edit={index:H.index,zone:[M[0]+t,M[1]+i,M[2]+t,M[3]+i]}}else if(H.kind==="resize"&&H.fixed&&H.index!==void 0)this._edit={index:H.index,zone:Z2(H.fixed,this._toMm(L),h5)};else if(H.kind==="draw")this._draft=[this._toContent(H.start),this._toContent(L)];else{if(H.kind==="tap"&&(H.kind="pan"),!this.zoomed&&C.pointerType==="touch")return;this._setView(S2(this._view,this._size[0],L[0]-H.last[0],L[1]-H.last[1]))}H.last=L}};this._onUp=C=>{let H=this._gesture;if(this._pointers.delete(C.pointerId),!!H){if(H.kind==="pinch"){if(this._pointers.size===0)this._gesture=void 0;else{let[L]=[...this._pointers.values()];this._gesture={kind:"pan",start:L,last:L,moved:!0}}return}if(this._gesture=void 0,C.type==="pointercancel"){this._draft=void 0,this._edit=void 0;return}if(H.kind==="move"||H.kind==="resize"){let L=this._edit;this._edit=void 0,H.moved&&L&&this._emit("zones-change",{zones:this.zones.map((r,t)=>t===L.index?L.zone:r)});return}if(H.kind==="draw"&&H.moved&&this._draft){let[L,r]=this._draft;this._draft=void 0;let t=u2(this.model,L,r);t[2]-t[0]>=200&&t[3]-t[1]>=200&&this._emit("zones-change",{zones:[...this.zones,t]});return}H.moved||this._tap(H.start)}};this._onWheel=C=>{if(!this._view||!(C.ctrlKey||C.metaKey))return;C.preventDefault();let H=Math.exp(-C.deltaY*(C.deltaMode===1?.05:.0025));this._setView(v1(this._view,this._size[0],H,this._local(C),...this._limits()))};this._onDblClick=C=>{!this._view||this.mode==="zone"||this._setView(v1(this._view,this._size[0],2,this._local(C),...this._limits()))};this.mode="all",this.rooms=[],this.selected=[],this.zones=[],this.extraRotation=0,this.insetBottom=0,this.showPath=!0,this.showRestrictions=!0,this.showLabels=!0,this.furniture=[],this.carpets=[],this.obstacles=[],this.labels={zoomIn:"+",zoomOut:"-",fit:"Fit",deleteZone:"x",editZone:"Zone"},this._size=[0,0],this.addEventListener("pointermove",this._onMove),this.addEventListener("pointerup",this._onUp),this.addEventListener("pointercancel",this._onUp)}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(([C])=>{let{width:H,height:L}=C.contentRect;if(H===this._size[0]&&L===this._size[1])return;let r=!(this._size[0]>0);this._size=[H,L],this._view&&!r?this._view=Z5(this._view,H,L):this._fit()}),this._ro.observe(this)}disconnectedCallback(){this._ro?.disconnect(),this._ro=void 0,this._pointers.clear(),this._gesture=void 0,this._draft=void 0,this._edit=void 0,super.disconnectedCallback()}get rotation(){return(((this.model?.rotation??0)+(this.extraRotation||0))%360+360)%360}get _world(){return this.model?$1(this.model.bounds,this.rotation):void 0}get preferredAspect(){let C=this._world;return C?Math.min(1.8,Math.max(.8,(C.maxX-C.minX)/Math.max(1,C.maxY-C.minY))):1.25}willUpdate(C){C.has("insetBottom")&&C.get("insetBottom")!==void 0&&this._fit(),(C.has("model")||C.has("extraRotation"))&&(this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")!==this._fitted&&this._fit()}fit(){this._fit()}zoom(C){this._view&&this._setView(v1(this._view,this._size[0],C,[this._size[0]/2,this._size[1]/2],...this._limits()))}_fitView(){let C=this._world,[H,L]=this._size;if(!C||!(H>0))return;let r=Math.min(this.insetBottom||0,L*.4),t=x5(C,H,L-r);return{...t,h:L*(t.w/H)}}_fit(){let C=this._fitView();C&&(this._view=C,this._fitted=this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")}_limits(){let C=this._fitView()?.w??this._view?.w??1;return[C/f3,C]}_setView(C){let H=this._world;this._view=H?u5(C,H):C}get zoomed(){return!this._view||!this._world?!1:this._view.w<this._limits()[1]*.98}_local(C){let H=this.getBoundingClientRect();return[C.clientX-H.left,C.clientY-H.top]}_toContent(C){return W(h2(this._view,this._size[0],C),-this.rotation)}_toScreen(C){return c5(this._view,this._size[0],W(C,this.rotation))}get _shownZones(){if(this.mode!=="zone")return[];let C=this._edit;return C?this.zones.map((H,L)=>L===C.index?C.zone:H):this.zones}_toMm(C){let H=this._toContent(C);return C1(this.model,H[0],H[1])}_corners(C){let H=[[C[0],C[1]],[C[2],C[1]],[C[2],C[3]],[C[0],C[3]]];return{mm:H,screen:H.map(L=>this._toScreen(B(this.model,L[0],L[1])))}}_handleCorner(C){return C.reduce((H,L,r)=>L[0]+L[1]>C[H][0]+C[H][1]?r:H,0)}_onHandleDown(C,H){if(C.button>0)return;C.stopPropagation(),C.preventDefault(),C.currentTarget.setPointerCapture?.(C.pointerId);let{mm:L,screen:r}=this._corners(this.zones[H]),t=L[(this._handleCorner(r)+2)%4],i=this._local(C);this._pointers.set(C.pointerId,i),this._gesture={kind:"resize",start:i,last:i,moved:!1,index:H,fixed:t}}_onHandleKey(C,H){let r={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[C.key];if(!r)return;C.preventDefault();let t=this.zones[H],{mm:i,screen:M}=this._corners(t),a=this._handleCorner(M),n=this._toMm(M[a]),d=this._toMm([M[a][0]+r[0]*20,M[a][1]+r[1]*20]),s=Math.hypot(d[0]-n[0],d[1]-n[1])||1,p=[Math.round((d[0]-n[0])/s*S5),Math.round((d[1]-n[1])/s*S5)],m=C.shiftKey?[t[0]+p[0],t[1]+p[1],t[2]+p[0],t[3]+p[1]]:Z2(i[(a+2)%4],[i[a][0]+p[0],i[a][1]+p[1]],h5);this._emit("zones-change",{zones:this.zones.map((l,x)=>x===H?m:l)})}_tap(C){let H=this.model,L=this._toContent(C);if(this.mode==="spot"||this.mode==="goto"){this._emit("point-change",{point:C1(H,L[0],L[1])});return}if(this.mode==="zone")return;let r=d5(H,L[0],L[1]);r!==void 0&&!this.rooms.find(t=>t.id===r)?.hidden&&this._emit("room-tap",{id:r})}_emit(C,H){this.dispatchEvent(new CustomEvent(C,{detail:H,bubbles:!0,composed:!0}))}updated(){this.setAttribute("mode",this.mode),this.toggleAttribute("interactive",this.mode==="zone"||this.mode==="spot"||this.mode==="goto"||this.zoomed)}render(){let C=this.model,H=this._view;if(!C||!H)return o``;let L=this.rotation;return o`
      <svg
        class="map"
        viewBox="${H.x} ${H.y} ${H.w} ${H.h}"
        preserveAspectRatio="xMidYMid meet"
        @pointerdown=${this._onDown}
        @wheel=${this._onWheel}
        @dblclick=${this._onDblClick}
        aria-hidden="true"
      >
        <g transform="rotate(${L})">${C.kind==="vector"?this._vector(C):this._image(C)}${this._overlays(C)}</g>
      </svg>
      ${this._labels(C)}
      <div class="controls overlay-control">
        <button @click=${()=>this.zoom(1.6)} aria-label=${this.labels.zoomIn} title=${this.labels.zoomIn}><ha-icon icon="mdi:plus"></ha-icon></button>
        <button @click=${()=>this.zoom(1/1.6)} aria-label=${this.labels.zoomOut} title=${this.labels.zoomOut}><ha-icon icon="mdi:minus"></ha-icon></button>
        <button @click=${()=>this.fit()} aria-label=${this.labels.fit} title=${this.labels.fit}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button>
      </div>
    `}_vector(C){let H=C.pixelSize,L=new Set(this.selected),r=new Set(this.rooms.filter(i=>i.hidden).map(i=>i.id)),t=i=>i.join(" ");return c`
      <g transform="scale(${H})" shape-rendering="crispEdges">
        <path class="floor" d=${C.floor}></path>
        ${C.segments.map(i=>c`<path class="room ${L.has(i.id)?"selected":""} ${r.has(i.id)?"hidden-room":""}" style="--room-color:${L1(i.id)}" d=${i.d}></path>`)}
        <path class="walls" d=${C.walls}></path>
      </g>
      ${this._extras(C)}
      ${this.showRestrictions?c`
          ${C.noGo.map(i=>c`<polygon class="nogo" vector-effect="non-scaling-stroke" points=${t(i)}></polygon>`)}
          ${C.noMop.map(i=>c`<polygon class="nomop" vector-effect="non-scaling-stroke" points=${t(i)}></polygon>`)}
          ${C.virtualWalls.map(i=>c`<line class="vwall" vector-effect="non-scaling-stroke" x1=${i[0]} y1=${i[1]} x2=${i[2]} y2=${i[3]}></line>`)}`:A}
      ${C.activeZones.map(i=>c`<polygon class="active-zone" vector-effect="non-scaling-stroke" points=${t(i)}></polygon>`)}
      ${this.showPath&&C.paths.length?this._path(C.paths):A}
      ${C.charger?this._charger(C.charger.x,C.charger.y,this._markerScale(15,9)):A}
      ${C.robot?this._robot(C.robot.x,C.robot.y,C.robot.angle,this._markerScale(17,10)):A}
    `}_path(C){let H=n5(C);return H?c`<path class="path" vector-effect="non-scaling-stroke" d=${H}></path>`:A}_extras(C){let H=L=>{let r=[];for(let t=0;t+1<L.length;t+=2)r.push(...B(C,L[t],L[t+1]));return r.join(" ")};return c`
      ${this.carpets.map(L=>c`<polygon class="carpet" vector-effect="non-scaling-stroke" points=${H(L)}></polygon>`)}
      ${this.furniture.map(L=>c`<polygon class="furniture" vector-effect="non-scaling-stroke" points=${H(m5(L.x,L.y,L.w,L.h,L.angle).flat())}>${L.type?c`<title>${L.type}</title>`:A}</polygon>`)}`}_image(C){return c`<image href=${C.url} x="0" y="0" width=${C.width} height=${C.height}></image>`}_markerScale(C,H){let L=C*H1(this._view,this._size[0]);return L>=H?1:H/Math.max(L,.001)}_charger(C,H,L){return c`
      <g transform="translate(${C} ${H}) rotate(${-this.rotation}) scale(${L})">
        <circle class="charger-base" vector-effect="non-scaling-stroke" r="15"></circle>
        <path class="charger-bolt" transform="translate(-9 -9) scale(0.75)" d="M7,2V13H10V22L17,10H13L17,2H7Z"></path>
      </g>`}_robot(C,H,L,r){return c`
      <g transform="translate(${C} ${H}) rotate(${L}) scale(${r})">
        <circle class="robot-body" vector-effect="non-scaling-stroke" r="17"></circle>
        <circle class="robot-lidar" cx="0" cy="-8" r="5.5"></circle>
      </g>`}_overlays(C){let H=this._shownZones.map((r,t)=>c`<polygon class="zone ${this._edit?.index===t?"editing":""}" vector-effect="non-scaling-stroke" points=${c2(C,r).join(" ")}></polygon>`),L=c``;if(this._draft){let r=u2(C,this._draft[0],this._draft[1]);L=c`<polygon class="zone draft" vector-effect="non-scaling-stroke" points=${c2(C,r).join(" ")}></polygon>`}return c`${H}${L}`}_labels(C){let H=this._view,L=H1(H,this._size[0]),r=new Map(this.selected.map((d,s)=>[d,s+1])),t=new Map;if(C.kind==="vector")for(let d of C.segments)t.set(d.id,{mid:d.mid,size:d.size});else for(let d of C.rooms)t.set(d.id,{mid:d.mid});let i=this.showLabels?this.rooms.map(d=>{let s=t.get(d.id);if(!s||d.hidden)return A;let[p,m]=this._toScreen(s.mid);if(p<-40||m<-20||p>this._size[0]+40||m>this._size[1]+20)return A;let l=r.get(d.id);if(C.kind==="image"&&!l)return A;let x=this.rotation%180?s.size?.[1]:s.size?.[0],f=(x?x*L:999)>70,$=d.icon&&/^mdi:[a-z0-9-]+$/.test(d.icon)?d.icon:"mdi:home-outline";return o`<div class="label ${f||l?"":"icon-only"}" style="left:${p}px;top:${m}px;--room-color:${L1(d.id)}">
            ${l?o`<span class="order">${l}</span>`:o`<ha-icon icon=${O3($)}></ha-icon>`}
            ${f?o`<span class="name">${d.name}</span>`:A}
          </div>`}):[],M=this._shownZones.map((d,s)=>{let{screen:p}=this._corners(d),m=p.reduce((x,Z)=>Z[0]-Z[1]>x[0]-x[1]?Z:x),l=p[this._handleCorner(p)];return o`<button
          class="zone-delete overlay-control"
          style="left:${m[0]}px;top:${m[1]}px"
          aria-label=${this.labels.deleteZone}
          title=${this.labels.deleteZone}
          @pointerdown=${x=>x.stopPropagation()}
          @click=${()=>this._emit("zones-change",{zones:this.zones.filter((x,Z)=>Z!==s)})}
        ><ha-icon icon="mdi:close"></ha-icon></button>
        <button
          class="zone-handle overlay-control"
          style="left:${l[0]}px;top:${l[1]}px"
          aria-label=${this.labels.editZone}
          title=${this.labels.editZone}
          @pointerdown=${x=>this._onHandleDown(x,s)}
          @keydown=${x=>this._onHandleKey(x,s)}
        ><ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon></button>`}),a=o``;if(this.point&&(this.mode==="spot"||this.mode==="goto")){let[d,s]=this._toScreen(B(C,this.point[0],this.point[1]));a=o`<ha-icon class="pin" style="left:${d}px;top:${s}px" icon=${this.mode==="goto"?"mdi:map-marker":"mdi:map-marker-radius"}></ha-icon>`}let n=this.mode==="all"||this.mode==="rooms"?this.obstacles.map(d=>{let[s,p]=this._toScreen(B(C,d.x,d.y));if(s<0||p<0||s>this._size[0]||p>this._size[1])return A;let m=[d.type,d.room].filter(Boolean).join(", ");return o`<button
            class="obstacle overlay-control ${d.ignored?"ignored":""}"
            style="left:${s}px;top:${p}px"
            aria-label=${m}
            title=${m}
            @pointerdown=${l=>l.stopPropagation()}
            @click=${l=>this._emit("obstacle-tap",{id:d.id,anchor:l.currentTarget,keyboard:l.detail===0})}
          ><ha-icon icon=${d.picture?"mdi:camera-outline":"mdi:alert-outline"}></ha-icon></button>`}):[];return o`<div class="labels">${n}${i}${a}${M}</div>`}};V1.properties={model:{attribute:!1},mode:{attribute:!1},rooms:{attribute:!1},selected:{attribute:!1},zones:{attribute:!1},point:{attribute:!1},extraRotation:{attribute:!1},insetBottom:{attribute:!1},showPath:{attribute:!1},showRestrictions:{attribute:!1},showLabels:{attribute:!1},furniture:{attribute:!1},carpets:{attribute:!1},obstacles:{attribute:!1},labels:{attribute:!1},_view:{state:!0},_draft:{state:!0},_edit:{state:!0},_size:{state:!0}},V1.styles=g`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
      touch-action: pan-y;
      border-radius: var(--ha-border-radius-lg, 12px);
      --map-accent: var(--card-accent, var(--primary-color));
    }
    :host([interactive]) {
      touch-action: none;
    }
    svg.map {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .floor {
      fill: var(--disabled-color, #bdbdbd);
      opacity: 0.45;
    }
    .walls {
      fill: var(--primary-text-color);
      opacity: 0.55;
    }
    .room {
      fill: var(--room-color);
      opacity: 0.4;
      transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
    }
    :host([mode="rooms"]) .room {
      opacity: 0.22;
    }
    :host([mode="rooms"]) .room.selected,
    .room.selected {
      opacity: 0.8;
    }
    .room.hidden-room {
      opacity: 0.08;
    }
    .room.current {
      opacity: 0.6;
    }
    /* Cleaning path: white, like the Dreame app; themes can change it with --dreame-card-path-color */
    .path {
      fill: none;
      stroke: var(--dreame-card-path-color, var(--dreame-vacuum-card-path-color, #fff));
      stroke-opacity: 0.9;
      stroke-width: 1.5;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .carpet {
      fill: var(--primary-text-color);
      fill-opacity: 0.07;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.3;
      stroke-width: 1;
      stroke-dasharray: 3 2;
    }
    .furniture {
      fill: var(--card-background-color, #fff);
      fill-opacity: 0.55;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.35;
      stroke-width: 1;
      stroke-linejoin: round;
    }
    /* Obstacle markers: warning when the robot avoids them, grey when ignored */
    .obstacle {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      width: 22px;
      height: 22px;
      padding: 0;
      border: 2px solid var(--card-background-color, #fff);
      border-radius: 50%;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: var(--warning-color, #ffa600);
      color: var(--text-primary-color, #fff);
      --mdc-icon-size: 12px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }
    .obstacle.ignored {
      background: var(--state-inactive-color, #9e9e9e);
    }
    .obstacle::before {
      content: "";
      position: absolute;
      inset: -9px;
    }
    .obstacle:focus-visible {
      outline: 2px solid var(--map-accent);
      outline-offset: 2px;
    }
    .nogo {
      fill: var(--error-color, #db4437);
      fill-opacity: 0.14;
      stroke: var(--error-color, #db4437);
      stroke-width: 1.5;
    }
    .nomop {
      fill: var(--info-color, #039be5);
      fill-opacity: 0.14;
      stroke: var(--info-color, #039be5);
      stroke-width: 1.5;
    }
    .vwall {
      stroke: var(--error-color, #db4437);
      stroke-width: 2.5;
      stroke-linecap: round;
    }
    .active-zone {
      fill: var(--map-accent);
      fill-opacity: 0.12;
      stroke: var(--map-accent);
      stroke-width: 1.5;
      stroke-dasharray: 4 3;
    }
    .zone {
      fill: var(--map-accent);
      fill-opacity: 0.18;
      stroke: var(--map-accent);
      stroke-width: 2;
    }
    .zone.draft,
    .zone.editing {
      stroke-dasharray: 5 4;
    }
    :host([mode="zone"]) .zone {
      cursor: move;
    }
    .charger-base {
      fill: var(--card-background-color, #fff);
      stroke: var(--success-color, #43a047);
      stroke-width: 2;
    }
    .charger-bolt {
      fill: var(--success-color, #43a047);
    }
    .robot-body {
      fill: var(--card-background-color, #fff);
      stroke: var(--map-accent);
      stroke-width: 2.5;
    }
    .robot-lidar {
      fill: var(--map-accent);
    }
    .labels {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .label {
      position: absolute;
      transform: translate(-50%, -50%);
      display: flex;
      align-items: center;
      gap: 4px;
      max-width: 140px;
      padding: 2px 8px 2px 4px;
      box-sizing: border-box;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--card-background-color, #fff);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
      font-size: var(--ha-font-size-xs, 10px);
      font-weight: var(--ha-font-weight-medium, 500);
      line-height: 16px;
      color: var(--primary-text-color);
      white-space: nowrap;
      --mdc-icon-size: 14px;
    }
    .label.icon-only {
      padding: 2px;
    }
    .label .name {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .label ha-icon {
      flex: none;
      color: var(--room-color);
    }
    .label .order {
      flex: none;
      min-width: 16px;
      height: 16px;
      padding: 0 3px;
      box-sizing: border-box;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--map-accent);
      color: var(--text-primary-color, #fff);
      text-align: center;
      font-size: 10px;
      line-height: 16px;
    }
    .pin {
      position: absolute;
      transform: translate(-50%, -100%);
      color: var(--map-accent);
      --mdc-icon-size: 32px;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
    }
    .zone-delete {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: none;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: var(--map-accent);
      color: var(--text-primary-color, #fff);
      --mdc-icon-size: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
    /* Resize handle: 28 px visible, 44 px to touch */
    .zone-handle {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      touch-action: none;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 2px solid var(--map-accent);
      padding: 0;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: nwse-resize;
      background: var(--card-background-color, #fff);
      color: var(--map-accent);
      --mdc-icon-size: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
    .zone-handle::before,
    .zone-delete::before {
      content: "";
      position: absolute;
      inset: -8px;
    }
    .zone-handle:focus-visible,
    .zone-delete:focus-visible {
      outline: 2px solid var(--primary-text-color);
      outline-offset: 2px;
    }
    .controls {
      position: absolute;
      top: var(--ha-space-2, 8px);
      right: var(--ha-space-2, 8px);
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-1, 4px);
    }
    .controls button {
      width: 36px;
      height: 36px;
      border-radius: 9999px;
      border: 1px solid rgba(186, 206, 232, 0.28);
      background: rgba(18, 27, 44, 0.96);
      color: rgba(255, 255, 255, 0.96);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      --mdc-icon-size: 20px;
      box-shadow:
        0 6px 16px rgba(0, 0, 0, 0.34),
        inset 0 1px 0 rgba(255, 255, 255, 0.08);
      -webkit-backdrop-filter: blur(8px) saturate(115%);
      backdrop-filter: blur(8px) saturate(115%);
      transition:
        background 160ms ease,
        border-color 160ms ease,
        box-shadow 160ms ease,
        transform 160ms ease;
    }
    .controls button:hover {
      background: rgba(27, 38, 58, 0.98);
      border-color: rgba(210, 224, 242, 0.36);
      box-shadow:
        0 7px 18px rgba(0, 0, 0, 0.38),
        inset 0 1px 0 rgba(255, 255, 255, 0.10);
      transform: translateY(-1px);
    }
    .controls button:focus-visible {
      outline: 2px solid var(--map-accent);
      outline-offset: 1px;
    }
    @media (prefers-reduced-motion: reduce) {
      .room {
        transition: none;
      }
    }
  `;function r1(e){return V=>{(V.key==="Enter"||V.key===" ")&&(V.preventDefault(),e())}}function e1(e,V,C){return o`<div class="row-head">
    <ha-state-icon class="row-icon" .hass=${e.hass} .stateObj=${V}></ha-state-icon>
    <span class="row-name">${C}</span>
  </div>`}function U(e,V,C={}){let H=e.st(V);if(!V||!H)return A;let L=V.split(".")[0],r=C.label??e.label(V,C.roomName);switch(L){case"select":return T(H)?o`<div class="row">${e1(e,H,r)}${f2(e,H,r)}</div>`:A;case"switch":return v(H)?o`<div class="row">${e1(e,H,r)}${y3(e,H,r)}</div>`:A;case"number":return v(H)?o`<div class="row">${e1(e,H,r)}${b2(e,H,r)}</div>`:A;case"button":return H.state!=="unavailable"?o`<div class="row">${e1(e,H,r)}${k3(e,H,r)}</div>`:A;case"time":return v(H)?o`<div class="row">${e1(e,H,r)}${w3(e,H,r)}</div>`:A;case"sensor":case"binary_sensor":return v(H)?o`<div class="row">${e1(e,H,r)}<span class="row-value">${e.fmt(H)}</span></div>`:A;default:return A}}function g5(e,V,C=()=>({})){return V.map(H=>U(e,e.eid(H),C(H)))}function f5(e,V){return V.some(C=>{let H=e.st(e.eid(C));if(!H)return!1;let L=H.entity_id.split(".")[0];return L==="select"?T(H):L==="button"?H.state!=="unavailable":v(H)})}function f2(e,V,C,H="pill"){let L=e.value(V.entity_id)??V.state,r=V.attributes.options??[];return o`<label class="${H}">
    <span class="pill-value">${e.fmt(V,L)}</span>
    <ha-icon class="pill-chevron" icon="mdi:menu-down"></ha-icon>
    <select
      aria-label=${C}
      .value=${L}
      @change=${t=>e.setOption(V.entity_id,t.target.value)}
    >
      ${r.map(t=>o`<option value=${t} ?selected=${t===L}>${e.fmt(V,t)}</option>`)}
    </select>
  </label>`}function y3(e,V,C){let H=(e.value(V.entity_id)??V.state)==="on";return o`<button
    class="toggle ${H?"on":""}"
    role="switch"
    aria-checked=${H?"true":"false"}
    aria-label=${C}
    @click=${()=>e.setSwitch(V.entity_id,!H)}
  ><span class="toggle-thumb"></span></button>`}function b2(e,V,C){let H=Number(V.attributes.min??0),L=Number(V.attributes.max??100),r=Number.isFinite(H)?H:0,t=Number.isFinite(L)&&L>=r?L:r,i=Number(V.attributes.step??1),M=Number.isFinite(i)&&i>0?i:1,a=Number(e.value(V.entity_id)??V.state),n=Number.isFinite(a)?Math.min(t,Math.max(r,a)):r,d=V.attributes.unit_of_measurement?` ${V.attributes.unit_of_measurement}`:"",s=String(M).split(".")[1]?.length??0,p=Number.isFinite(n)?`${n.toFixed(s)}${d}`:V.state;if((t-r)/M>40)return o`<div class="slider">
      <input
        type="range"
        min=${r}
        max=${t}
        step=${M}
        .value=${String(n)}
        aria-label=${C}
        @change=${l=>e.stepNumber(V.entity_id,Number(l.target.value))}
      />
      <span class="slider-value">${p}</span>
    </div>`;let m=l=>e.stepNumber(V.entity_id,Math.min(t,Math.max(r,Math.round(l/M)*M)));return o`<div class="stepper" role="group" aria-label=${C}>
    <button aria-label="-" ?disabled=${n<=r} @click=${()=>m(n-M)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <span class="stepper-value">${p}</span>
    <button aria-label="+" ?disabled=${n>=t} @click=${()=>m(n+M)}><ha-icon icon="mdi:plus"></ha-icon></button>
  </div>`}function k3(e,V,C){return o`<button class="text-button" aria-label=${C} @click=${()=>e.confirm({label:C,action:()=>e.press(V.entity_id)})}>
    <ha-icon icon="mdi:play"></ha-icon>
  </button>`}function w3(e,V,C){let H=(e.value(V.entity_id)??V.state).slice(0,5);return o`<input
    class="time"
    type="time"
    aria-label=${C}
    .value=${H}
    step="60"
    @change=${L=>{let r=L.target,t=r.value;t?e.setTime(V.entity_id,`${t}:00`):r.value=H}}
  />`}var z1=typeof HTMLElement<"u"&&"showPopover"in HTMLElement.prototype;function _3(e,V,C){let H=V.getBoundingClientRect(),L=8,r=4,t=Math.min(Math.max(H.width,C),window.innerWidth-L*2),i=Math.min(Math.max(L,H.right-t),window.innerWidth-t-L),M=window.innerHeight-H.bottom-r-L,a=H.top-r-L;e.style.left=`${Math.max(L,Math.min(i,H.left))}px`,e.style.width=`${t}px`,e.scrollHeight<=M||M>=a?(e.style.top=`${H.bottom+r}px`,e.style.bottom="auto",e.style.maxHeight=`${Math.max(120,M)}px`):(e.style.top="auto",e.style.bottom=`${window.innerHeight-H.top+r}px`,e.style.maxHeight=`${Math.max(120,a)}px`)}var t1=class{constructor(V,C,H=260){this.host=V;this.cls=C;this.minWidth=H;this.closedAt=0;this.keyboard=!1;this.onToggle=V=>{V.newState==="closed"&&this.key&&this.closed()};this.onScroll=V=>{let C=this.el;C&&V.composedPath().includes(C)||this.close()};this.onResize=()=>this.close();this.onKey=V=>{this.keyboard=!0;let C=[...V.currentTarget.querySelectorAll('[role="option"]')],H=C.indexOf(this.host.renderRoot.activeElement),L=-1;V.key==="ArrowDown"?L=(H+1)%C.length:V.key==="ArrowUp"?L=(H-1+C.length)%C.length:V.key==="Home"?L=0:V.key==="End"?L=C.length-1:V.key==="Tab"&&this.close(),L>=0&&C.length&&(V.preventDefault(),C[L].focus())};V.addController(this)}get el(){return this.host.renderRoot?.querySelector(`.${this.cls}`)??null}open(V,C,H){if(this.key===V){this.close();return}this.key=V,this.anchor=C,this.keyboard=H,this.host.requestUpdate()}close(){let V=this.el;V?.matches(":popover-open")&&V.hidePopover(),this.key&&this.closed()}hostUpdated(){let V=this.el;if(!V||!z1)return;if(!this.key){V.matches(":popover-open")&&V.hidePopover();return}if(!this.anchor?.isConnected){this.close();return}let C=V.matches(":popover-open"),H=this.shownKey!==this.key||this.shownAnchor!==this.anchor;if(C||(V.showPopover(),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("resize",this.onResize)),!C||H){_3(V,this.anchor,this.minWidth);let L=V.querySelector('[aria-selected="true"]')??V.querySelector('[role="option"]');L?.focus({preventScroll:!0}),L?.scrollIntoView({block:"nearest"}),this.shownKey=this.key,this.shownAnchor=this.anchor}}hostDisconnected(){this.close()}render(V,C,H){return z1?o`<div class=${this.cls} popover="auto" role=${C} aria-label=${H} @toggle=${this.onToggle} @keydown=${this.onKey}>${V}</div>`:A}closed(){window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("resize",this.onResize);let V=this.anchor,C=this.host.renderRoot,H=!!C.activeElement?.closest?.(`.${this.cls}`);this.key=void 0,this.anchor=void 0,this.shownKey=void 0,this.shownAnchor=void 0,this.closedAt=Date.now(),this.host.requestUpdate(),H&&this.keyboard&&V?.isConnected?V.focus({preventScroll:!0}):H&&C.activeElement.blur()}};var b5={forward:e=>({rotation:0,velocity:e?300:150}),back:e=>({rotation:0,velocity:e?-200:-100}),left:e=>({rotation:e?90:45,velocity:0}),right:e=>({rotation:e?-90:-45,velocity:0})},N1=class{constructor(V,C=400,H=()=>{}){this.send=V;this.intervalMs=C;this.onError=H;this.generation=0;this.active=!1;this.inFlight=!1}start(V){this.stop(!1);let C=++this.generation;this.active=!0;let H=()=>{!this.active||C!==this.generation||(this.dispatch(V(),C),this.timer=setTimeout(H,this.intervalMs))};H()}stop(V){let C=this.active,H=++this.generation;this.active=!1,this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0,V&&C&&this.dispatch({rotation:0,velocity:0},H)}dispatch(V,C){if(this.inFlight){this.queued={move:V,generation:C};return}this.inFlight=!0,this.send(V).catch(H=>{C===this.generation&&this.onError(H)}).finally(()=>{this.inFlight=!1;let H=this.queued;this.queued=void 0,H&&H.generation===this.generation&&this.dispatch(H.move,H.generation)})}};var O2="dreame-card:history-map-cache:v1";function P3(){return globalThis.localStorage}var I1=class{constructor(V=P3()){this.persistentStorage=V;this.cache=new Map;this.load()}get(V,C=Date.now()){let H=this.cache.get(V);if(!H)return;let L=H.status==="valid"?2592e6:864e5;if(C-H.checkedAt>=L){this.cache.delete(V),this.persist();return}return H.status}set(V,C,H=Date.now()){if(this.cache.set(V,{status:C,checkedAt:H}),this.cache.size>500){let L=[...this.cache.entries()].sort(([,r],[,t])=>r.checkedAt-t.checkedAt)[0]?.[0];L&&this.cache.delete(L)}this.persist()}load(){try{let V=this.persistentStorage?.getItem(O2);if(!V)return;let C=JSON.parse(V);if(!C||typeof C!="object")return;for(let[H,L]of Object.entries(C))L&&typeof L=="object"&&(L.status==="valid"||L.status==="invalid")&&Number.isFinite(L.checkedAt)&&this.cache.set(H,L)}catch{this.persistentStorage?.removeItem(O2)}}persist(){try{let V=[...this.cache.entries()].sort(([,C],[,H])=>H.checkedAt-C.checkedAt).slice(0,500);this.persistentStorage?.setItem(O2,JSON.stringify(Object.fromEntries(V)))}catch{}}};function O5(e){try{let V=new URL(e,typeof window>"u"?"http://ha.local":window.location.origin),C=V.searchParams.get("token")??void 0;return V.searchParams.delete("token"),{key:V.toString(),token:C}}catch{return{key:e}}}var y5="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var G=[{key:"main_brush",reset:"button.reset_main_brush"},{key:"side_brush",reset:"button.reset_side_brush"},{key:"filter",reset:"button.reset_filter"},{key:"mop_pad",reset:"button.reset_mop_pad"},{key:"sensor_dirty",reset:"button.reset_sensor"},{key:"wheel_dirty",reset:"button.reset_wheel"},{key:"water_outlet_filter_dirty",reset:"button.reset_water_outlet_filter"},{key:"onboard_dirty_water_tank",reset:"button.reset_onboard_dirty_water_tank"}];function y2(e,V){return{name:e.t(`consumable.${V.key}`),left:e.st(e.eid(`sensor.${V.key}_left`))}}function W1(e,V){let C=G.find(L=>L.reset===`button.reset_${V}`);if(C)return y2(e,C);let H=e.eid(`sensor.${V}_left`)??e.eid(`sensor.${V}_dirty_left`);return H?{name:e.label(H),left:e.st(H)}:{name:X(V)}}function U1(e){let V=new Set;return e.filter(C=>{let H=C.left?.entity_id??C.name;return V.has(H)?!1:(V.add(H),!0)})}function G1(e,V){return v(V.left)?`${V.name} ${e.fmt(V.left)}`:V.name}var c1=[{name:"cleaning",icon:"mdi:tune-variant"},{name:"rooms",icon:"mdi:floor-plan"},{name:"station",icon:"mdi:home-lightning-bolt-outline"},{name:"maintenance",icon:"mdi:wrench-outline"},{name:"settings",icon:"mdi:cog-outline"},{name:"history",icon:"mdi:history"}],w2=["select.cleangenius","select.cleaning_mode","select.cleangenius_mode","select.suction_level","number.wetness_level","select.mop_pad_humidity","select.mop_pressure","select.cleaning_route"],_5=[["group.mode",["select.cleangenius","select.cleangenius_mode","select.cleaning_mode","switch.customized_cleaning"]],["group.suction",["select.suction_level","switch.max_suction_power","switch.large_particles_boost"]],["group.mopping",["number.wetness_level","select.mop_pad_humidity","select.mop_pressure","switch.mopping_with_detergent","switch.mop_extend","select.mop_extend_frequency","switch.side_reach","switch.floor_direction_cleaning"]],["group.route",["select.cleaning_route","select.auto_recleaning","select.low_lying_area_frequency","switch.dynamic_obstacle_cleaning"]],["group.carpets",["select.carpet_cleaning","switch.carpet_boost","switch.intensive_carpet_cleaning","switch.clean_carpets_first","switch.lift_chassis_on_carpet","switch.side_brush_carpet_rotate"]]],P5=["sensor.self_wash_base_status","sensor.auto_empty_status","sensor.drainage_status","sensor.station_drainage_status","sensor.dust_bag_drying_status","sensor.dust_bag_drying_left","sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status","sensor.hot_water_status","sensor.mop_pad","sensor.dust_collection","sensor.low_water_warning"],M1=["button.self_clean","button.manual_drying","button.start_auto_empty","button.manual_dust_bag_drying","button.base_station_cleaning","button.empty_water_tank","button.water_tank_draining","button.base_station_self_repair"],T5=[["group.mop_washing",["switch.self_clean","select.self_clean_frequency","number.self_clean_area","number.self_clean_time","select.washing_mode","select.water_temperature","switch.smart_mop_washing","switch.mop_washing_with_detergent","select.auto_rewashing"]],["group.drying",["switch.auto_drying","select.drying_time","switch.silent_drying"]],["group.emptying",["select.auto_empty_mode","switch.dust_bag_drying","switch.auto_water_refilling"]]],B5=[["group.obstacles",["switch.obstacle_avoidance","switch.ai_obstacle_detection","switch.ai_furniture_detection","switch.ai_pet_detection","switch.ai_fluid_detection","switch.fuzzy_obstacle_detection","switch.collision_avoidance","switch.stain_avoidance","select.stain_recognition","switch.active_light_enhanced_detection","switch.pet_focused_detection","switch.intelligent_recognition","switch.ai_obstacle_picture","switch.ai_obstacle_image_upload","switch.pet_picture","switch.obstacle_crossing","select.obstacle_crossing","switch.clearance_leg_obstacle_crossing","switch.active_suspension_crossing","select.auto_lds_coverage","switch.fill_light","switch.camera_light_brightness_auto","number.camera_light_brightness"]],["group.charging",["select.battery_charge_level","switch.power_saving","switch.resume_cleaning","switch.off_peak_charging","time.off_peak_charging_start","time.off_peak_charging_end"]],["group.dnd",["switch.dnd","time.dnd_start","time.dnd_end","switch.dnd_disable_auto_empty","switch.dnd_disable_resume_cleaning","switch.dnd_reduce_volume"]],["group.voice",["number.volume","switch.voice_assistant","switch.disable_voice_wake_up","select.voice_assistant_language","switch.streaming_voice_prompt","select.streaming_voice_prompt","switch.minimal_voice_prompts","switch.ring_light_always_on"]],["group.map",["select.selected_map","select.map_rotation","switch.multi_floor_map","button.start_fast_mapping","button.start_mapping","button.backup_saved_map","button.reload_shortcuts"]],["group.system",["switch.child_lock","switch.human_follow","switch.lds_state","button.clear_warning"]]],R5=["sensor.total_cleaned_area","sensor.total_cleaning_time","sensor.cleaning_count","sensor.first_cleaning_date","sensor.cleaning_history","sensor.cruising_history"],k5=["select.order","select.name","select.visibility","select.floor_material","select.floor_material_direction"],T3=["select.cleaning_mode","select.suction_level","number.wetness_level","select.mop_pad_humidity","select.mop_pressure","select.cleaning_times","select.cleaning_route"],B3=["sensor.status","sensor.state","sensor.task_status","sensor.battery_level","sensor.charging_status","binary_sensor.charging_state","sensor.error","binary_sensor.problem","binary_sensor.maintenance","sensor.cleaned_area","sensor.cleaning_time","sensor.cleaning_progress","sensor.current_room","sensor.drying_progress","sensor.drying_left"];function R3(){let e=new Set([...w2,...P5,...M1,...R5]);for(let[,V]of[..._5,...T5,...B5])V.forEach(C=>e.add(C));for(let V of G)e.add(V.reset),e.add(`sensor.${V.key}_left`),e.add(`sensor.${V.key}_time_left`);return e}var F3=R3();function x1(e,V,C){return f5(e,C)?o`<section class="group">
    <h3 class="group-title">${e.t(V)}</h3>
    <div class="group-rows">${g5(e,C)}</div>
  </section>`:A}function E3(e){let V=Math.max(0,Math.min(100,e)),C=V<=10?"error":V<=25?"warning":"";return o`<div class="bar ${C}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${V}>
    <div class="bar-fill" style="width:${V}%"></div>
  </div>`}function F5(e){let V=Object.values(e.vacuum?.attributes.shortcuts??{});return o`
    ${V.length?o`<section class="group">
          <h3 class="group-title">${e.t("group.shortcuts")}</h3>
          <div class="chips">
            ${V.map(C=>o`<button class="chip ${C.running?"active":""}" @click=${()=>e.confirm({label:C.name,action:()=>e.startShortcut(C.id)})}>
              <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${C.name}</span>
            </button>`)}
          </div>
        </section>`:A}
    ${_5.map(([C,H])=>x1(e,C,H))}
  `}function E5(e){let V=e.value(e.eid("switch.customized_cleaning")??"")==="on",C=L=>Number(e.value(e.roomEntity(L.id,"select.order")??"")??NaN),H=[...e.rooms].sort((L,r)=>(C(L)||99)-(C(r)||99)||L.id-r.id);return H.length?o`
    <div class="group-rows">${U(e,e.eid("switch.customized_cleaning"))}</div>
    ${V?A:o`<p class="note">${e.t("rooms.customize_off")}</p>`}
    <div class="room-list">
      ${H.map(L=>{let r=V?[...k5,...T3]:k5,t=`room-${L.id}`,i=e.expanded.has(t),M=C(L);return o`<div class="room-card ${i?"open":""}">
          <div class="room-head" role="button" tabindex="0" aria-expanded=${i?"true":"false"}
            @click=${()=>e.toggleExpanded(t)} @keydown=${r1(()=>e.toggleExpanded(t))}>
            <span class="room-dot" style="--room-color:${L1(L.id)}"><ha-icon icon=${L.icon||"mdi:home-outline"}></ha-icon></span>
            <span class="room-name">${L.name}${L.hidden?o` <span class="muted">(${e.t("rooms.hidden")})</span>`:A}</span>
            ${Number.isFinite(M)?o`<span class="order-badge" title=${e.t("rooms.order")}>${M}</span>`:A}
            <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </div>
          ${i?o`<div class="group-rows">${r.map(a=>U(e,e.roomEntity(L.id,a),{roomName:L.name}))}</div>`:A}
        </div>`})}
    </div>
  `:o`<p class="empty">${e.t("rooms.none")}</p>`}function $5(e){let V=e.st(e.eid("sensor.drying_progress")),C=e.st(e.eid("sensor.drying_left")),H=M1.map(L=>e.eid(L)).filter(L=>!!L&&e.st(L)?.state!=="unavailable");return o`
    ${v(V)&&Number(V.state)>0?o`<section class="group">
          <h3 class="group-title">${e.t("status.drying")}</h3>
          <div class="progress-row">
            ${E3(Number(V.state))}
            <span class="muted">${e.fmt(V)}${v(C)?o` · ${e.fmt(C)}`:A}</span>
          </div>
        </section>`:A}
    ${H.length?o`<section class="group">
          <h3 class="group-title">${e.t("group.station_actions")}</h3>
          <div class="action-grid">
            ${H.map(L=>{let r=e.st(L);return o`<button class="action-tile" @click=${()=>e.confirm({label:e.label(L),action:()=>e.press(L)})}>
                <ha-state-icon .hass=${e.hass} .stateObj=${r}></ha-state-icon>
                <span>${e.label(L)}</span>
              </button>`})}
          </div>
        </section>`:A}
    ${x1(e,"group.station_status",P5)}
    ${T5.map(([L,r])=>x1(e,L,r))}
  `}var k2=e=>e<=10?"error":e<=25?"warning":"ok";function w5(e,V,C,H,L,r){let t=(V-C)/2,i=2*Math.PI*t,M=Math.max(0,Math.min(100,e));return o`<div class="ring ${H}" style="width:${V}px;height:${V}px" role="img" aria-label=${r}>
    <svg viewBox="0 0 ${V} ${V}" aria-hidden="true">
      <circle class="ring-track" cx=${V/2} cy=${V/2} r=${t} stroke-width=${C}></circle>
      <circle class="ring-value" cx=${V/2} cy=${V/2} r=${t} stroke-width=${C}
        stroke-dasharray="${i*M/100} ${i}" transform="rotate(-90 ${V/2} ${V/2})"></circle>
    </svg>
    <div class="ring-inner">${L}</div>
  </div>`}function $3(e,V){if(!v(V))return"";let C=Number(V.state),H=V.attributes.unit_of_measurement,L=H==="d"?C*24:H==="min"?C/60:H==="h"?C:NaN;if(!Number.isFinite(L))return e.t("consumable.left",{h:e.fmt(V)});let r=L<48?e.t("maint.hours",{n:Math.round(L)}):e.t("maint.days",{n:Math.round(L/24)});return e.t("consumable.left",{h:r})}function D5(e){let V=G.map(M=>{let a=e.st(e.eid(`sensor.${M.key}_left`));return{...M,left:a,time:e.st(e.eid(`sensor.${M.key}_time_left`)),resetId:e.eid(M.reset),pct:Number(a?.state)}}).filter(M=>v(M.left)&&Number.isFinite(M.pct)).sort((M,a)=>M.pct-a.pct),C=new Set(V.map(M=>M.left.entity_id)),H=U1((e.st(e.eid("binary_sensor.maintenance"))?.attributes.items??[]).map(M=>W1(e,M))).filter(M=>!M.left||!C.has(M.left.entity_id)),L=M=>e.t(`consumable.${M}`),r=M=>$3(e,M.time),t=V.filter(M=>M.pct<=25),i=V[0];return o`
    ${H.length?o`<div class="alert info"><ha-icon icon="mdi:wrench-clock"></ha-icon><div class="alert-text">${H.map(M=>o`<div>${G1(e,M)}</div>`)}</div></div>`:A}
    ${i?o`<div class="mt-summary ${k2(i.pct)}">
          ${w5(i.pct,72,7,k2(i.pct),o`<span class="mt-summary-pct">${Math.round(i.pct)}<small>%</small></span>`,`${L(i.key)} ${e.fmt(i.left)}`)}
          <div class="mt-summary-text">
            <span class="mt-summary-title">${t.length===0?e.t("maint.all_good"):t.length===1?e.t("maint.replace_one",{name:L(i.key)}):e.t("maint.due_many",{n:t.length})}</span>
            <span class="muted">${[t.length===1?"":e.t("maint.next",{name:L(i.key)}),e.fmt(i.left),r(i)].filter(Boolean).join(" \xB7 ")}</span>
          </div>
        </div>`:A}
    <section class="group">
      <h3 class="group-title">${e.t("group.consumables")}</h3>
      <div class="mt-grid">
        ${V.map(M=>{let a=L(M.key),n=k2(M.pct),d=()=>e.moreInfo(M.left.entity_id);return o`<div class="mt-tile ${n}">
            <div class="mt-tile-head" role="button" tabindex="0" aria-label=${`${a}: ${e.t("common.more_info")}`} @click=${d} @keydown=${r1(d)}>
              ${w5(M.pct,48,4,n,o`<ha-state-icon .hass=${e.hass} .stateObj=${M.left}></ha-state-icon>`,e.fmt(M.left))}
              <div class="mt-tile-text">
                <span class="mt-name">${a}</span>
                <span class="mt-meta">
                  <span class="mt-pct">${e.fmt(M.left)}</span>
                  ${r(M)?o`<span class="mt-time muted">${r(M)}</span>`:A}
                </span>
              </div>
            </div>
            ${M.resetId?o`<button class="text-button mt-reset" aria-label=${e.t("consumable.reset_name",{name:t5(e.hass,a)})} @click=${()=>e.confirm({label:L(M.key),action:()=>e.press(M.resetId)})}>
                  <ha-icon icon="mdi:restore"></ha-icon><span class="mt-reset-label">${e.t("consumable.reset")}</span>
                </button>`:A}
          </div>`})}
      </div>
    </section>
  `}function z5(e){let V=[],C=[];for(let[L,r]of e.res.global){if(F3.has(L))continue;let t=L.split(".")[0];t!=="camera"&&(t==="sensor"||t==="binary_sensor"?B3.includes(L)||C.push(r):V.push(r))}let H=e.vacuum?.attributes.schedule??[];return o`
    ${B5.map(([L,r])=>x1(e,L,r))}
    ${H.length?o`<section class="group">
          <h3 class="group-title">${e.t("group.schedule")} <span class="muted">· ${e.t("common.read_only")}</span></h3>
          <div class="group-rows">
            ${H.map(L=>o`<div class="row">
              <div class="row-head"><ha-icon class="row-icon" icon=${L.enabled?"mdi:calendar-clock":"mdi:calendar-remove-outline"}></ha-icon><span class="row-name">${L.time}</span></div>
              <span class="row-value">${D3(e,L.repeats)}</span>
            </div>`)}
          </div>
        </section>`:A}
    ${V.some(L=>U(e,L)!==A)?o`<section class="group"><h3 class="group-title">${e.t("group.other")}</h3><div class="group-rows">${V.map(L=>U(e,L))}</div></section>`:A}
    ${C.length?o`<section class="group"><h3 class="group-title">${e.t("group.diagnostics")}</h3><div class="group-rows">${C.map(L=>U(e,L))}</div></section>`:A}  `}function D3(e,V){if(!/^[01]{7}$/.test(V??""))return String(V??"");let C=new Intl.DateTimeFormat(e.hass.locale?.language||"en",{weekday:"short"});return[...V].map((H,L)=>H==="1"?C.format(new Date(2023,0,1+L)):"").filter(Boolean).join(", ")}function z3(e){return Object.entries(e).map(([V,C])=>{if(!V.trim()||!C||typeof C!="object")return;let H=Number(C.timestamp);if(!(!Number.isFinite(H)||H<=0))return{key:V,...C}}).filter(V=>!!V)}function N3(e,V,C){let H=[],L=!1;return e.forEach((r,t)=>{let i=V[t];if(!i)return;let M=C(i);if(M==="loading"){L=!0;return}M==="valid"&&H.push({run:r,pic:i})}),{runs:L?[]:H,pending:L}}function N5(e){let V=e.st(e.eid("sensor.cleaning_history")),C=V?z3(V.attributes):[],H=Object.values(e.mapCamera?.attributes.cleaning_history_picture??{}).filter(M=>typeof M=="string"&&M.trim().length>0),L=N3(C,H,M=>e.historyMapStatus(M)),r=Object.entries(e.mapCamera?.attributes.obstacles??{}),t=Object.entries(e.mapCamera?.attributes.obstacle_picture??{}),i=M=>t.find(([a])=>a.split(":")[0]===M)?.[1];return o`
    ${x1(e,"group.totals",R5.slice(0,4))}
    <section class="group">
      <h3 class="group-title">${e.t("group.runs")}</h3>
      ${L.runs.length?o`<div class="runs">
            ${L.runs.map(({run:M,pic:a})=>{let n=`run-${M.key}`,d=e.expanded.has(n);return o`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon ${M.completed?"ok":"ko"}" icon=${M.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}
                    title=${e.t(M.completed?"history.completed":"history.interrupted")}></ha-icon>
                  <div class="run-text">
                    <span class="run-date">${e.formatDate(Number(M.timestamp))}</span>
                    <span class="muted">${[M.cleaned_area,M.cleaning_time,M.status].filter(Boolean).join(" \xB7 ")}</span>
                  </div>
                  ${a?o`<button class="text-button" aria-expanded=${d?"true":"false"} @click=${()=>e.toggleExpanded(n)}>
                        <ha-icon icon=${d?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                        <span class="sr-only">${e.t(d?"history.hide_map":"history.show_map")}</span>
                      </button>`:A}
                </div>
                ${d&&a?o`<img class="run-map" src=${a} alt="" loading="lazy" />`:A}
              </div>`})}
          </div>`:L.pending?o`<p class="empty">${e.t("map.loading")}</p>`:o`<p class="empty">${e.t("history.empty")}</p>`}
    </section>
    ${r.length?o`<section class="group">
          <h3 class="group-title">${e.t("group.obstacle_photos")}</h3>
          <div class="obstacles">
            ${r.map(([M,a])=>{let n=i(M);return o`<figure class="obstacle">
                ${n?o`<img src=${n} alt=${a.type??""} loading="lazy" />`:o`<div class="obstacle-ph"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
                <figcaption><strong>${a.type??""}</strong><span class="muted">${[a.room,a.possibility?`${a.possibility}%`:""].filter(Boolean).join(" \xB7 ")}</span></figcaption>
              </figure>`})}
          </div>
        </section>`:A}
  `}function I5(e){let V={ArrowUp:"forward",ArrowDown:"back",ArrowLeft:"left",ArrowRight:"right"},C=r=>t=>{t.preventDefault(),t.currentTarget.setPointerCapture?.(t.pointerId),e.remoteStart(r)},H=()=>e.remoteStop(),L=(r,t,i)=>o`<button
    class="dpad-btn ${r} ${e.remoteDir===r?"active":""}"
    aria-label=${e.t(i)}
    title=${e.t(i)}
    @pointerdown=${C(r)}
    @pointerup=${H}
    @pointercancel=${H}
    @lostpointercapture=${H}
    @keydown=${M=>(M.key===" "||M.key==="Enter")&&!M.repeat&&(M.preventDefault(),e.remoteStart(r))}
    @keyup=${M=>(M.key===" "||M.key==="Enter")&&e.remoteStop()}
    @contextmenu=${M=>M.preventDefault()}
  ><ha-icon icon=${t}></ha-icon></button>`;return o`
    <p class="note">${e.t("remote.hint")}</p>
    <div
      class="dpad"
      role="group"
      tabindex="0"
      aria-label=${e.t("sheet.remote")}
      @keydown=${r=>V[r.key]&&(r.preventDefault(),!r.repeat&&e.remoteStart(V[r.key]))}
      @keyup=${r=>V[r.key]&&e.remoteStop()}
    >
      ${L("forward","mdi:arrow-up-bold","remote.forward")}
      ${L("left","mdi:rotate-left","remote.left")}
      <button class="dpad-stop" aria-label=${e.t("remote.stop")} title=${e.t("remote.stop")} @click=${H}><ha-icon icon="mdi:stop"></ha-icon></button>
      ${L("right","mdi:rotate-right","remote.right")}
      ${L("back","mdi:arrow-down-bold","remote.back")}
    </div>
    <div class="remote-row">
      <button class="chip" aria-pressed=${e.remoteFast?"true":"false"} @click=${()=>e.setRemoteFast(!e.remoteFast)}>
        <ha-icon icon=${e.remoteFast?"mdi:speedometer":"mdi:speedometer-slow"}></ha-icon><span>${e.t("remote.fast")}</span>
      </button>
      <button class="chip" @click=${()=>e.dock()}><ha-icon icon="mdi:home-import-outline"></ha-icon><span>${e.t("action.dock")}</span></button>
    </div>
  `}var Q1="dreame-card-dialog",u1=class extends h{constructor(){super(...arguments);this.dialogNext=!0;this._closedFired=!1;this._tabDrag=!1;this._handleTabTouchStart=C=>{C.stopPropagation()};this._handleTabPointerDown=C=>{C.pointerType==="mouse"&&C.button!==0||(this._tabPointerStart={x:C.clientX,y:C.clientY},this._tabDrag=!1)};this._handleTabPointerMove=C=>{let H=this._tabPointerStart;H&&Math.hypot(C.clientX-H.x,C.clientY-H.y)>8&&(this._tabDrag=!0)};this._handleTabPointerUp=()=>{this._tabPointerStart&&window.setTimeout(()=>{this._tabPointerStart=void 0,this._tabDrag=!1})};this._handleTabClick=(C,H)=>{if(this._tabDrag){C.preventDefault(),C.stopPropagation();return}this.params?.host.openSheet(H)};this._handleDialogShown=()=>{let C=this.params?.host,H=this.params?.scrollSnapshot;!C||!H||(requestAnimationFrame(()=>C.restoreSheetScroll(H)),requestAnimationFrame(()=>requestAnimationFrame(()=>C.restoreSheetScroll(H))))};this._handleClosed=C=>{if(C.target!==C.currentTarget||this._closedFired)return;let H=this.params?.host,L=this.params?.scrollSnapshot;if(H?.closeSheet(),this._closeResolve?.(!0),this._closePromise=void 0,this._closeResolve=void 0,this._closedFired=!0,this.dispatchEvent(new CustomEvent("dialog-closed",{detail:{dialog:this.localName},bubbles:!0,composed:!0})),this.remove(),H&&L){let r=()=>H.restoreSheetScroll(L);requestAnimationFrame(r),requestAnimationFrame(()=>requestAnimationFrame(r)),window.setTimeout(r,50),window.setTimeout(r,150)}}}get params(){return this._params}set params(C){let H=this._params;this._params=C,this.requestUpdate("params",H)}_scrollSelectedTab(){this.renderRoot.querySelector(".dialog-tabs .chip[aria-selected='true']")?.scrollIntoView({behavior:"auto",block:"nearest",inline:"center"})}updated(C){super.updated(C);let H=this.params?.name;if(H!==this._lastTabName&&(this._lastTabName=H,requestAnimationFrame(()=>this._scrollSelectedTab())),!C.has("params"))return;let L=this.params?.host;this._registeredHost&&this._registeredHost!==L&&this._registeredHost.unregisterSheetDialog(this),this._registeredHost=L,this._registeredHost?.registerSheetDialog(this),requestAnimationFrame(()=>this._scrollSelectedTab())}disconnectedCallback(){this._registeredHost&&(this._registeredHost.unregisterSheetDialog(this),this._registeredHost=void 0),this._closedFired||(this._closedFired=!0,this._closeResolve?.(!0),this._closePromise=void 0,this._closeResolve=void 0,this.dispatchEvent(new CustomEvent("dialog-closed",{detail:{dialog:this.localName},bubbles:!0,composed:!0}))),super.disconnectedCallback()}closeDialog(){if(this._closePromise)return this._closePromise;let C=this.renderRoot.querySelector("ha-adaptive-dialog");return C?(this._closePromise=new Promise(H=>{this._closeResolve=H}),C.open=!1,this._closePromise):!0}_content(C,H){switch(H){case"cleaning":return F5(C);case"rooms":return E5(C);case"station":return $5(C);case"maintenance":return D5(C);case"settings":return z5(C);case"history":return N5(C);case"remote":return I5(C)}}render(){let C=this.params;if(!C)return A;let{host:H,name:L}=C;return o`
      <ha-adaptive-dialog
        .open=${!0}
        .headerTitle=${H.t(`sheet.${L}`)}
        width="large"
        flexcontent
        style="--ha-dialog-surface-background:Canvas;--ha-dialog-surface-backdrop-filter:none;--ha-dialog-scrim-backdrop-filter:blur(3px);--ha-bottom-sheet-height:100dvh;--ha-bottom-sheet-max-height:100dvh;--ha-bottom-sheet-surface-background:Canvas;--ha-bottom-sheet-border-radius:0;--ha-bottom-sheet-content-padding:0;"
        @opened=${this._handleDialogShown}
        @after-show=${this._handleDialogShown}
        @closed=${this._handleClosed}
      >
        <div slot="header" class="dialog-sheet-header">
          <ha-dialog-header>
            <ha-icon-button
              slot="navigationIcon"
              data-dialog="close"
              .label=${H.t("sheet.close")}
              .path=${y5}
            ></ha-icon-button>
            <span slot="title">${H.t(`sheet.${L}`)}</span>
          </ha-dialog-header>
          ${L==="remote"?A:o`<div
                class="dialog-tabs dialog-tabs--sheet"
                role="tablist"
                @touchstart=${this._handleTabTouchStart}
                @pointerdown=${this._handleTabPointerDown}
                @pointermove=${this._handleTabPointerMove}
                @pointerup=${this._handleTabPointerUp}
                @pointercancel=${this._handleTabPointerUp}
              >
                ${c1.map(r=>o`<button
                    class="chip"
                    role="tab"
                    aria-selected=${r.name===L?"true":"false"}
                    aria-pressed=${r.name===L?"true":"false"}
                    @click=${t=>this._handleTabClick(t,r.name)}
                  >
                    <ha-icon icon=${r.icon}></ha-icon>
                    <span>${H.t(`sheet.${r.name}`)}</span>
                  </button>`)}
              </div>`}
        </div>

        ${L==="remote"?A:o`<div
              class="dialog-tabs dialog-tabs--dialog"
              role="tablist"
              @touchstart=${this._handleTabTouchStart}
              @pointerdown=${this._handleTabPointerDown}
              @pointermove=${this._handleTabPointerMove}
              @pointerup=${this._handleTabPointerUp}
              @pointercancel=${this._handleTabPointerUp}
            >
              ${c1.map(r=>o`<button
                  class="chip"
                  role="tab"
                  aria-selected=${r.name===L?"true":"false"}
                  aria-pressed=${r.name===L?"true":"false"}
                  @click=${t=>this._handleTabClick(t,r.name)}
                >
                  <ha-icon icon=${r.icon}></ha-icon>
                  <span>${H.t(`sheet.${r.name}`)}</span>
                </button>`)}
            </div>`}

        <div class="dialog-content">${this._content(H,L)}</div>
      </ha-adaptive-dialog>
    `}};u1.styles=[B1,j,g`
    @media (min-width: 871px) and (min-height: 501px) {
      :host {
        --ha-dialog-min-height: min(80vh, 720px);
        --ha-dialog-max-height: min(80vh, 720px);
        --ha-dialog-width-lg: 512px;
        --vertical-align-dialog: flex-start;
        --dialog-surface-margin-top: var(--ha-space-10, 40px);
      }
    }

    .dialog-sheet-header {
      display: none;
    }

    .dialog-tabs {
      position: sticky;
      top: 0;
      z-index: 2;
      display: flex;
      flex: none;
      gap: var(--ha-space-1, 4px);
      padding: var(--ha-space-1, 4px) var(--ha-space-4, 16px) var(--ha-space-3, 12px);
      box-sizing: border-box;
      width: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      scroll-padding-inline: var(--ha-space-4, 16px);
      overscroll-behavior: contain;
      -webkit-overflow-scrolling: touch;
      border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      background: Canvas;
      touch-action: pan-x;
    }

    .dialog-tabs::-webkit-scrollbar {
      display: none;
    }

    .dialog-tabs--sheet {
      position: static;
    }

    @media (max-width: 870px), (max-height: 500px) {
      .dialog-sheet-header {
        display: block;
      }

      .dialog-tabs--dialog {
        display: none;
      }
    }

    .dialog-tabs .chip {
      flex: none;
      min-height: 44px;
      touch-action: pan-x;
      -webkit-tap-highlight-color: transparent;
      transition:
        background-color 120ms ease-in-out,
        color 120ms ease-in-out,
        box-shadow 120ms ease-in-out;
    }

    .dialog-tabs .chip[aria-selected="true"] {
      border-color: transparent;
      background: color-mix(in srgb, var(--card-accent) 20%, transparent);
      color: var(--card-accent);
      box-shadow: inset 0 0 0 2px var(--card-accent);
      font-weight: var(--ha-font-weight-medium, 500);
    }

    .dialog-tabs .chip[aria-selected="true"]::before {
      display: none;
    }

    .dialog-content {
      padding: 0 var(--ha-space-6, 24px) var(--ha-space-6, 24px);
    }
  `];function Z1(e){let V=e.currentTarget;if(Math.abs(e.deltaY)<=Math.abs(e.deltaX)||V.scrollWidth<=V.clientWidth)return;let C=V.scrollWidth-V.clientWidth,H=Math.max(0,Math.min(C,V.scrollLeft+e.deltaY));H!==V.scrollLeft&&(e.preventDefault(),V.scrollLeft=H)}function _2(e){if(!(e instanceof HTMLElement))return;let V=e.scrollWidth-e.clientWidth;e.toggleAttribute("data-more-start",e.scrollLeft>1),e.toggleAttribute("data-more-end",e.scrollLeft<V-1)}var h1=e=>_2(e.currentTarget),q1=new WeakMap;function S1(e){if(e.pointerType!=="mouse"||e.button!==0)return;let V=e.currentTarget;V.scrollWidth<=V.clientWidth||q1.set(V,{pointerId:e.pointerId,startX:e.clientX,startLeft:V.scrollLeft,moved:!1})}function g1(e){let V=e.currentTarget,C=q1.get(V);if(!C||C.pointerId!==e.pointerId)return;let H=e.clientX-C.startX;if(!C.moved){if(Math.abs(H)<5)return;C.moved=!0,V.setPointerCapture(e.pointerId),V.setAttribute("data-dragging","")}e.preventDefault(),V.scrollLeft=C.startLeft-H}function R(e){let V=e.currentTarget,C=q1.get(V);if(!C||C.pointerId!==e.pointerId||(q1.delete(V),V.removeAttribute("data-dragging"),!C.moved))return;let H=L=>{L.stopPropagation(),L.preventDefault()};V.addEventListener("click",H,{capture:!0,once:!0}),window.setTimeout(()=>V.removeEventListener("click",H,{capture:!0}),0)}var y=["all","rooms","zone","spot","goto"];var q5="0.1.81",K1="dreame-card",T2="dreame-card-editor",I3=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),W3=e=>I3.has(e)?`var(--${e}-color)`:e,U3={all:"mdi:home-outline",rooms:"mdi:floor-plan",zone:"mdi:selection-drag",spot:"mdi:target",goto:"mdi:map-marker-outline"},W5=new Set(["no_error","none","0",""]),G3=new Set(["idle","completed","complete","off","standby","no_task","not_performed","drying_complete"]),U5=new Set(["installed","enabled","normal","ok","sufficient","available","idle"]),G5=["sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status"],Q3=5e3,P2=[],Q5=48,q3=700;function K3(e,V){if(!Number.isFinite(e))return"mdi:battery-unknown";let C=Math.round(e/10)*10;return V?C>=100?"mdi:battery-charging-100":C<=0?"mdi:battery-charging-outline":`mdi:battery-charging-${C}`:C>=100?"mdi:battery":C<=0?"mdi:battery-outline":`mdi:battery-${C}`}var f1=class extends h{constructor(){super(...arguments);this.res={deviceName:"",global:new Map,rooms:new Map,all:[]};this.expanded=new Set;this._mode="all";this._selected=[];this._zones=[];this._repeats=1;this._pending=new Map;this._drafts=new Map;this._loader=new E1(()=>this._requestUpdate());this.remoteFast=!1;this._remote=new N1(C=>this._sendRemoteMove(C),400,C=>this._handleRemoteError(C));this._obstaclePop=new t1(this,"obstacle-pop",240);this._historyMapStatus=new Map;this._historyMapCache=new I1;this._onVisibility=()=>{document.visibilityState==="visible"&&this._syncMap()}}static getConfigElement(){return document.createElement(T2)}static getStubConfig(C){let H=i5(C);return H?{device_id:H}:{}}_requestUpdate(){this.requestUpdate(),this._sheetDialog?.requestUpdate()}registerSheetDialog(C){this._sheetDialog=C}unregisterSheetDialog(C){this._sheetDialog===C&&(this._sheetDialog=void 0)}setConfig(C){if(!C)throw new Error("Invalid configuration");if(C.modes&&(!Array.isArray(C.modes)||C.modes.some(L=>!y.includes(L))))throw new Error(`modes must be a list of: ${y.join(", ")}`);let H=this._config?.device_id!==C.device_id||this._config?.entity!==C.entity;this._config={...C},this._mode=C.default_mode&&y.includes(C.default_mode)?C.default_mode:C.modes?.[0]??"all",H&&this._resetRobotState(),C.color?this.style.setProperty("--card-accent",W3(C.color)):this.style.removeProperty("--card-accent"),this._hass&&(this.res=Y(this._hass,this._config),this._syncMap()),this._requestUpdate()}set hass(C){let H=this._hass;this._hass=C,this._config&&((!H||H.entities!==C.entities||H.devices!==C.devices)&&(this.res=Y(C,this._config)),this._followFloor(),this._dropSettledPending(),this._syncMap(),(!H||this._changed(H,C))&&this._requestUpdate())}_resetRobotState(){this.isConnected&&(this._obstaclePop.close(),this._sheetDialog?.remove(),this._sheetDialog=void 0),this._remoteHalt(!1),this._sheet=void 0,this.confirmation=void 0,this.timePicker=void 0,this.expanded.clear(),this._selected=[],this._zones=[],this._point=void 0,this._floor=void 0,this._repeats=1,this._pending.clear(),this._historyMapStatus.clear(),this._drafts.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0),this._image=void 0,this._imageLoading=void 0,this._imageModel=void 0,this._extrasCache=void 0}_followFloor(){let C=R1(this.vacuum);C!==void 0&&(this._floor!==void 0&&C!==this._floor&&this._clearSelection(),this._floor=C)}_syncMap(){let C=this._hass;if(!C||!this._config)return;let H=this.st(this.eid("camera.map_data")),L=v(H)?H.attributes.entity_picture:void 0,r=this.mapCamera?.attributes.frame_id,t=L?`${L}#${r??H?.last_updated??""}`:void 0,i=this.vacuum,M=Number(this.st(this.eid("sensor.cleaned_area"))?.state),a=!!i&&b.has(i.state)&&Number.isFinite(M)&&M>0;this._loader.update(C,L,t,a),this._usesImage()&&this._loadImage()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibility),this._syncMap()}get hass(){return this._hass}_changed(C,H){return C.entities!==H.entities||C.devices!==H.devices||C.locale!==H.locale||C.language!==H.language||C.themes!==H.themes?!0:this.res.all.some(L=>C.states[L]!==H.states[L])||!!this.res.vacuum&&C.states[this.res.vacuum]!==H.states[this.res.vacuum]}disconnectedCallback(){this._sheetDialog?.remove(),this._sheetDialog=void 0,super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibility),this._remoteHalt(!0),this._loader.dispose(),this._imageLoading=void 0;for(let C of this._drafts.values())window.clearTimeout(C.timer);this._drafts.clear(),this._pending.clear(),this._historyMapStatus.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0)}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6}}t(C,H){return u(this._hass,C,H)}st(C){return C?this._hass?.states[C]:void 0}eid(C){return this.res.global.get(C)}roomEntity(C,H){return this.res.rooms.get(C)?.get(H)}get vacuum(){return this.st(this.res.vacuum)}get mapCamera(){return this.st(this.eid("camera.map"))}value(C){let H=this._drafts.get(C);if(H)return String(H.value);let L=this._pending.get(C);return L&&L.until>Date.now()?L.value:this.st(C)?.state}historyMapStatus(C){let H=O5(C),L=this._historyMapStatus.get(H.key);if(L?.status==="valid")return"valid";if(L?.status==="loading"&&L.token===H.token)return"loading";if(L?.status==="invalid"&&L.token===H.token)return"invalid";let r=this._historyMapCache.get(H.key);if(r)return this._historyMapStatus.set(H.key,{status:r,token:H.token}),r;this._historyMapStatus.set(H.key,{status:"loading",token:H.token});let t=new Image;return t.onload=()=>{this._historyMapStatus.get(H.key)?.token===H.token&&(this._historyMapStatus.set(H.key,{status:"valid",token:H.token}),this._historyMapCache.set(H.key,"valid"),this._requestUpdate())},t.onerror=()=>{this._historyMapStatus.get(H.key)?.token===H.token&&(this._historyMapStatus.set(H.key,{status:"invalid",token:H.token}),this._historyMapCache.set(H.key,"invalid"),this._requestUpdate())},t.src=C,"loading"}label(C,H){return J(this.st(C),this.res.deviceName,H)}fmt(C,H){try{return this._hass?.formatEntityState?.(C,H)??H??C.state}catch{return H??C.state}}setOption(C,H){this._optimistic(C,H),this._call("select","select_option",{entity_id:C,option:H})}setSwitch(C,H){this._optimistic(C,H?"on":"off"),this._call("switch",H?"turn_on":"turn_off",{entity_id:C})}stepNumber(C,H){let L=this._drafts.get(C);L&&window.clearTimeout(L.timer);let r=window.setTimeout(()=>{this._drafts.delete(C),this._optimistic(C,String(H)),this._call("number","set_value",{entity_id:C,value:H})},q3);this._drafts.set(C,{value:H,timer:r}),this._requestUpdate()}press(C){this._call("button","press",{entity_id:C})}setTime(C,H){this._optimistic(C,H),this._call("time","set_value",{entity_id:C,time:H})}openTimePicker(C,H){let L=(this.value(C)??this.st(C)?.state??"00:00").slice(0,5),r=/^(\d{1,2}):(\d{2})$/.exec(L),t=Math.min(23,Math.max(0,Number(r?.[1]??0))),i=Math.min(59,Math.max(0,Number(r?.[2]??0)));this.renderRoot.querySelector(".time-picker-dialog")?.close(),this.confirmation=void 0,this.timePicker={id:C,name:H,hour:t,minute:i},this._requestUpdate()}moreInfo(C){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:C},bubbles:!0,composed:!0}))}confirm(C){this.renderRoot.querySelector(".confirm-dialog")?.close(),this.confirmation=C,this._requestUpdate()}_resolveConfirmation(C){let H=this.confirmation;this.confirmation=void 0,this._requestUpdate(),C&&H?.action()}_confirmationClosed(){this.confirmation=void 0,this._requestUpdate()}_timePickerSelect(C,H){let L=this.timePicker;L&&(L[C]=H,this._requestUpdate())}_resolveTimePicker(C){let H=this.timePicker;if(this.renderRoot.querySelector(".time-picker-dialog")?.close(),this.timePicker=void 0,C&&H){let r=String(H.hour).padStart(2,"0"),t=String(H.minute).padStart(2,"0");this.setTime(H.id,`${r}:${t}:00`)}else this._requestUpdate()}_timeWheel(C,H,L,r){return o`<select
      class="time-wheel-native"
      aria-label=${r}
      .value=${String(L).padStart(2,"0")}
      @change=${t=>this._timePickerSelect(C,Number(t.target.value))}
    >
      ${Array.from({length:H},(t,i)=>{let M=String(i).padStart(2,"0");return o`<option value=${String(i)}>${M}</option>`})}
    </select>`}toggleExpanded(C){this.expanded.has(C)?this.expanded.delete(C):this.expanded.add(C),this._requestUpdate()}remoteStart(C){this.remoteDir!==C&&(this.remoteDir=C,this._remote.start(()=>b5[C](this.remoteFast)),this._requestUpdate())}remoteStop(){this._remoteHalt(!0)}setRemoteFast(C){this.remoteFast=C,this._requestUpdate()}dock(){this._call("vacuum","return_to_base",{entity_id:this.res.vacuum})}_remoteHalt(C){let H=!!this.remoteDir;this.remoteDir=void 0,this._remote.stop(C&&H),H&&this._requestUpdate()}_sendRemoteMove(C){let H=this._hass;return H?H.callService(S,"vacuum_remote_control_move_step",{entity_id:this.res.vacuum,...C}):Promise.reject(new Error("Home Assistant is unavailable"))}_handleRemoteError(C){this._remote.stop(!1);let H=C instanceof Error?C.message:String(C);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:H})},bubbles:!0,composed:!0})),this.remoteDir&&(this.remoteDir=void 0,this._requestUpdate())}startShortcut(C){this._call(S,"vacuum_start_shortcut",{entity_id:this.res.vacuum,shortcut_id:C})}formatDate(C){let H=this._hass;if(!H||!Number.isFinite(C))return"";let L=H.locale??{language:H.language},r=L.time_format==="12"?!0:L.time_format==="24"?!1:void 0,t=L.time_zone==="server"?H.config?.time_zone:void 0;try{return new Intl.DateTimeFormat(L.language||H.language,{day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:r,timeZone:t}).format(new Date(C*1e3))}catch{return new Date(C*1e3).toLocaleString()}}async _call(C,H,L){try{await this._hass?.callService(C,H,L)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}_optimistic(C,H){this._pending.set(C,{value:H,until:Date.now()+Q3}),this._schedulePendingExpiry(),this._requestUpdate()}_schedulePendingExpiry(){if(this._pendingExpiryTimer!==void 0&&clearTimeout(this._pendingExpiryTimer),!this._pending.size){this._pendingExpiryTimer=void 0;return}let C=Math.min(...[...this._pending.values()].map(H=>H.until));this._pendingExpiryTimer=setTimeout(()=>{this._pendingExpiryTimer=void 0,this._dropSettledPending(),this._requestUpdate()},Math.max(0,C-Date.now()+1))}_dropSettledPending(){let C=Date.now();for(let[H,L]of this._pending)(L.until<=C||this.st(H)?.state===L.value)&&this._pending.delete(H);this._schedulePendingExpiry()}_modes(){let C=this._config?.modes?.length?this._config.modes:y,H=!!this._model();return C.filter(L=>H||L==="all"||L==="rooms")}get mode(){let C=this._modes();return C.includes(this._mode)?this._mode:C[0]??"all"}_setMode(C){this._mode=C,C!=="spot"&&C!=="goto"&&(this._point=void 0),this._requestUpdate()}_toggleRoom(C){if(this.mode!=="rooms"){if(!this._modes().includes("rooms"))return;this._mode="rooms",this._selected=[]}this._selected=this._selected.includes(C)?this._selected.filter(H=>H!==C):[...this._selected,C],this._requestUpdate()}_clearSelection(){this._selected=[],this._zones=[],this._point=void 0,this._requestUpdate()}get rooms(){let C=this._loader.map?.segments.map(H=>({id:H.id,name:H.name??`#${H.id}`}));return F1(this._hass,this.res,C)}_usesImage(){if(this._loader.map)return!1;let C=this.st(this.eid("camera.map_data"));return!v(C)||!!this._loader.error&&!this._loader.loading}_loadImage(){let C=this.mapCamera,H=v(C)?C.attributes.entity_picture:void 0;if(!H||H===this._image?.url||H===this._imageLoading||!Array.isArray(C?.attributes.calibration_points))return;this._imageLoading=H;let L=new Image;L.onload=()=>{this._imageLoading===H&&(this._image={url:H,width:L.naturalWidth,height:L.naturalHeight},this._imageLoading=void 0,this._requestUpdate())},L.onerror=()=>{this._imageLoading===H&&(this._imageLoading=void 0),this._requestUpdate()},L.src=this._hass?.hassUrl?this._hass.hassUrl(H):H}_model(){if(this._loader.map)return this._loader.map;if(!this._usesImage()||!this._image)return;let C=this.mapCamera;if(C)return(this._imageModel?.key!==C||this._imageModel.image!==this._image)&&(this._imageModel={key:C,image:this._image,model:p5(C.attributes,this._image.url,this._image.width,this._image.height)}),this._imageModel.model}_primary(){let C=this.vacuum,H=this.res.vacuum;if(!C||!v(C))return{label:this.t("action.start"),icon:"mdi:play"};let L=C.attributes;if(C.state==="cleaning"||C.state==="returning"&&!L.returning_paused)return{label:this.t("action.pause"),icon:"mdi:pause",run:()=>this._call("vacuum","pause",{entity_id:H})};if(C.state==="paused"||L.returning_paused)return{label:this.t("action.resume"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:H})};let r=this._repeats;switch(this.mode){case"rooms":{let t=this._selected.length;return{label:t===1?this.t("action.clean_room"):t?this.t("action.clean_rooms",{n:t}):this.t("action.start"),icon:"mdi:play",run:t?()=>this._call(S,"vacuum_clean_segment",{entity_id:H,segments:this._selected,repeats:r}):void 0}}case"zone":{let t=this._zones.length;return{label:t===1?this.t("action.clean_zone"):t?this.t("action.clean_zones",{n:t}):this.t("action.start"),icon:"mdi:play",run:t?()=>this._call(S,"vacuum_clean_zone",{entity_id:H,zone:this._zones,repeats:r}):void 0}}case"spot":return{label:this.t("action.clean_spot"),icon:"mdi:play",run:this._point?()=>this._call(S,"vacuum_clean_spot",{entity_id:H,points:[this._point],repeats:r}):void 0};case"goto":return{label:this.t("action.go_here"),icon:"mdi:map-marker-right-outline",run:this._point?()=>this._call(S,"vacuum_goto",{entity_id:H,x:this._point[0],y:this._point[1]}):void 0};default:return{label:this.t("action.start"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:H})}}}_hidden(C){return!!this._config?.hide?.includes(C)}render(){return!this._config||!this._hass?A:!this.res.deviceId&&!this.res.vacuum?o`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum"></ha-icon><div class="alert-text">${this.t("error.no_device")}</div></div></div></ha-card>`:this.vacuum?o`<ha-card>
      <div class="card">
        ${this._hidden("header")?A:this._header()}
        ${this._hidden("alerts")?A:this._alerts()}
        ${this._hidden("status")?A:this._status()}
        ${this._hidden("map")?A:this._map()}
        ${this._hidden("modes")?A:this._modesBar()}
        ${this._hidden("quick")?A:this._quick()}
        ${this._hidden("actions")?A:this._actions()}
        ${this._hidden("menu")?A:this._menu()}
      </div>
      ${this._sheet?A:this._obstaclePanel()}
      ${this.confirmation?o`
            <div
              class="confirm-popover"
              popover
              role="alertdialog"
              aria-label=${this.confirmation.label}
              @toggle=${C=>{C.newState==="closed"&&this._confirmationClosed()}}
            >
              <div class="confirm-content">
                <div class="confirm-title">${this.confirmation.label}</div>
                <div class="confirm-actions">
                  <button
                    type="button"
                    class="confirm-action confirm-cancel"
                    @click=${()=>this._resolveConfirmation(!1)}
                  >
                    ${this.t("common.cancel")}
                  </button>
                  <button
                    type="button"
                    class="confirm-action confirm-confirm"
                    @click=${()=>this._resolveConfirmation(!0)}
                  >
                    ${this.t("common.confirm")}
                  </button>
                </div>
              </div>
            </div>
          `:A}
      ${this.timePicker?o`<dialog
            class="time-picker-dialog"
            aria-label=${this.timePicker.name}
            @cancel=${C=>{C.preventDefault(),this._resolveTimePicker(!1)}}
            @click=${C=>{C.target===C.currentTarget&&this._resolveTimePicker(!1)}}
          >
            <div class="time-picker-content">
              <div class="time-picker-header">
                <strong class="time-picker-title">${this.timePicker.name}</strong>
                <span class="time-picker-value">${String(this.timePicker.hour).padStart(2,"0")}:${String(this.timePicker.minute).padStart(2,"0")}</span>
              </div>
              <div class="time-picker-wheels">
                <div class="time-wheel-field">
                  ${this._timeWheel("hour",24,this.timePicker.hour,"Hours")}
                </div>
                <span class="time-picker-separator" aria-hidden="true">:</span>
                <div class="time-wheel-field">
                  ${this._timeWheel("minute",60,this.timePicker.minute,"Minutes")}
                </div>
              </div>
              <div class="time-picker-actions">
                <button type="button" class="time-picker-cancel" @click=${()=>this._resolveTimePicker(!1)}>
                  ${this.t("common.cancel")}
                </button>
                <button type="button" class="time-picker-confirm" @click=${()=>this._resolveTimePicker(!0)}>
                  ${this.t("common.confirm")}
                </button>
              </div>
            </div>
          </dialog>`:A}
    </ha-card>
  `:o`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><div class="alert-text">${this.t("error.not_found")}</div></div></div></ha-card>`}updated(){let C=this.renderRoot.querySelector(".confirm-popover");this.confirmation&&C&&!C.matches(":popover-open")&&C.showPopover();let H=this.renderRoot.querySelector(".time-picker-dialog");this.timePicker&&H&&!H.open&&H.showModal()}_header(){let C=this.vacuum,H=this.st(this.eid("sensor.error")),L=C.state==="error"||v(H)&&!W5.has(H.state),r=b.has(C.state)||!!C.attributes.washing||!!C.attributes.drying,t=L?"var(--error-color, #db4437)":r?"var(--card-accent)":"var(--state-inactive-color, #9e9e9e)",i=this.st(this.eid("sensor.state")),M=this.st(this.eid("sensor.status")),a=[v(i)?this.fmt(i):v(M)?this.fmt(M):this.fmt(C)],n=this.st(this.eid("sensor.cleaning_progress"));b.has(C.state)&&v(n)&&Number(n.state)>0&&a.push(this.fmt(n));let d=this.st(this.eid("sensor.current_room"));C.state==="cleaning"&&v(d)&&a.push(d.state);let s=this._config.name||this.res.deviceName||String(C.attributes.friendly_name??""),p=this.st(this.eid("sensor.battery_level")),m=v(p)?Number(p.state):Number(C.attributes.battery_level??C.attributes.battery),l=this.st(this.eid("binary_sensor.charging_state"))?.state==="on"||!!C.attributes.charging,x=m<=15?"var(--error-color, #db4437)":m<=30?"var(--warning-color, #ffa600)":l?"var(--success-color, #43a047)":"var(--secondary-text-color)",Z=this._config.icon||(L?"mdi:robot-vacuum-alert":"mdi:robot-vacuum"),f=()=>this.moreInfo(C.entity_id);return o`<div class="tile" style="--tile-color:${t}">
      <div class="tile-main" role="button" tabindex="0" @click=${f} @keydown=${r1(f)}>
        <div class="tile-icon"><ha-icon icon=${Z}></ha-icon>${L?o`<span class="badge"><ha-icon icon="mdi:exclamation-thick"></ha-icon></span>`:A}</div>
        <div class="tile-info">
          <span class="primary">${s}</span>
          <span class="secondary">${a.filter(Boolean).join(" \xB7 ")}</span>
        </div>
      </div>
      ${Number.isFinite(m)?o`<button class="battery" style="--battery-color:${x}" title=${this.t("status.battery")}
            @click=${()=>this.moreInfo(p?.entity_id??C.entity_id)}>
            <ha-icon icon=${K3(m,l)}></ha-icon>${Math.round(m)}%
          </button>`:A}
    </div>`}_alerts(){let C=[],H=this.vacuum;v(H)||C.push({type:"warning",icon:"mdi:wifi-off",title:this.t("status.offline")});let L=this.st(this.eid("sensor.error")),r=this.eid("button.clear_warning");if(v(L)&&!W5.has(L.state)){let n=String(L.attributes.description??"");C.push({type:"error",icon:"mdi:alert-circle-outline",title:this.fmt(L),text:n&&n!==this.fmt(L)?n:void 0,entity:L.entity_id,action:r&&this.st(r)?.state!=="unavailable"?{label:this.label(r),run:()=>this.press(r)}:void 0})}else{let n=this.st(this.eid("binary_sensor.problem"));n?.state==="on"&&C.push({type:"warning",icon:"mdi:alert-outline",title:this.label(n.entity_id),text:[n.attributes.type,n.attributes.code].filter(Boolean).join(" "),entity:n.entity_id})}let t=this.st(this.eid("sensor.low_water_warning"));v(t)&&t.state!=="no_warning"&&C.push({type:"warning",icon:"mdi:water-alert-outline",title:this.fmt(t),entity:t.entity_id});for(let n of G5){let d=this.st(this.eid(n));v(d)&&!U5.has(d.state)&&C.push({type:"warning",icon:"mdi:alert-outline",title:`${this.label(d.entity_id)}: ${this.fmt(d)}`,entity:d.entity_id})}let i=this.st(this.eid("binary_sensor.maintenance")),M=i?.state==="on"?i.attributes.items??[]:[],a=U1([...G.map(n=>y2(this,n)).filter(({left:n})=>v(n)&&Number(n.state)<=5),...M.map(n=>W1(this,n))]);return a.length&&C.push({type:"info",icon:"mdi:wrench-clock",title:this.t("sheet.maintenance"),text:a.map(n=>G1(this,n)).join(" \xB7 "),action:{label:this.t("common.more_info"),run:()=>this._openSheet("maintenance")}}),C.length?o`<div class="alerts">
      ${C.map(n=>o`<div class="alert ${n.type}" role=${n.type==="error"?"alert":"status"}>
        <ha-icon icon=${n.icon}></ha-icon>
        <div class="alert-text" role=${n.entity?"button":A} tabindex=${n.entity?"0":A}
          @click=${()=>n.entity&&this.moreInfo(n.entity)} @keydown=${r1(()=>n.entity&&this.moreInfo(n.entity))}>
          <div class="alert-title">${n.title}</div>
          ${n.text?o`<div>${n.text}</div>`:A}
        </div>
        ${n.action?o`<button class="text-button" @click=${n.action.run}>${n.action.label}</button>`:A}
      </div>`)}
    </div>`:A}_status(){let C=this.vacuum;if(!v(C))return A;let H=[],L=(i,M,a,n)=>{let d=this.st(this.eid(i));v(d)&&H.push(o`<button class="chip" @click=${()=>this.moreInfo(d.entity_id)}>
        <ha-icon icon=${M}></ha-icon>${n?o`<span class="label">${n}</span>`:A}<span>${a??this.fmt(d)}</span>
      </button>`)},r=b.has(C.state);if(r){let i=this.st(this.eid("sensor.cleaning_progress"));v(i)&&Number(i.state)>0&&L("sensor.cleaning_progress","mdi:progress-check"),L("sensor.cleaned_area","mdi:texture-box"),L("sensor.cleaning_time","mdi:timer-outline"),C.state==="cleaning"&&L("sensor.current_room","mdi:map-marker-outline")}for(let[i,M]of[["sensor.self_wash_base_status","mdi:water-sync"],["sensor.auto_empty_status","mdi:delete-empty-outline"],["sensor.drainage_status","mdi:water-pump"],["sensor.dust_bag_drying_status","mdi:sack"]]){let a=this.st(this.eid(i));v(a)&&!G3.has(a.state)&&L(i,M)}let t=this.st(this.eid("sensor.drying_progress"));if(v(t)&&Number(t.state)>0){let i=this.st(this.eid("sensor.drying_left"));L("sensor.drying_progress","mdi:fan",`${this.fmt(t)}${v(i)?` \xB7 ${this.fmt(i)}`:""}`,this.t("status.drying"))}if(!r){let i=this.st(this.eid("sensor.cleaned_area")),M=this.st(this.eid("sensor.cleaning_time"));v(i)&&Number(i.state)>0&&L("sensor.cleaned_area","mdi:history",[this.fmt(i),v(M)?this.fmt(M):""].filter(Boolean).join(" \xB7 "),this.t("status.last_run"))}return H.length?o`<div class="chips">${H}</div>`:A}_map(){let C=this._model(),H=this.mode;if(C){let i=this._config,M=(((C.rotation??0)+(i.rotate??0))%360+360)%360,a=$1(C.bounds,M),n=Math.min(1.8,Math.max(.8,(a.maxX-a.minX)/Math.max(1,a.maxY-a.minY))),d=i.map_height?`height:${Number(i.map_height)}px`:`height:calc(100cqw / ${n.toFixed(3)} + ${Q5}px)`,s="";H==="zone"?s=this._zones.length>=D1?this.t("map.max_zones",{n:D1}):this.t(this._zones.length?"hint.zone_edit":"hint.zone"):H==="spot"&&!this._point?s=this.t("hint.spot"):H==="goto"&&!this._point&&(s=this.t("hint.goto"));let p=H==="rooms"?this._roomChips("map-rooms"):H==="all"?this._orderStrip():A,m=this._mapExtras();return o`<div class="map-wrap">
          <dreame-card-map
            style=${d}
            .model=${C}
            .mode=${H}
            .rooms=${this.rooms}
            .selected=${this._selected}
            .zones=${this._zones}
            .point=${this._point}
            .extraRotation=${i.rotate??0}
            .insetBottom=${Q5}
            .showPath=${i.show_path!==!1}
            .showRestrictions=${i.show_restrictions!==!1}
            .showLabels=${i.show_room_labels!==!1}
            .furniture=${i.show_furniture===!1?P2:m.furniture}
            .carpets=${i.show_furniture===!1?P2:m.carpets}
            .obstacles=${i.show_obstacles===!1?P2:m.obstacles}
            @obstacle-tap=${l=>this._obstaclePop.open(l.detail.id,l.detail.anchor,l.detail.keyboard)}
            .labels=${{zoomIn:this.t("map.zoom_in"),zoomOut:this.t("map.zoom_out"),fit:this.t("map.fit"),deleteZone:this.t("map.delete_zone"),editZone:this.t("map.edit_zone")}}
            @room-tap=${l=>this._toggleRoom(l.detail.id)}
            @zones-change=${l=>{this._zones=l.detail.zones,this._requestUpdate()}}
            @point-change=${l=>{this._point=l.detail.point,this._requestUpdate()}}
          ></dreame-card-map>
          ${this._targetTools("map-tools")}
          ${p!==A?p:s?o`<div class="map-hint">${s}</div>`:A}
        </div>
`}let L=!!this.eid("camera.map_data")||!!this.eid("camera.map"),r=this._loader.loading||!!this._imageLoading,t=L?o`<div class="map-wrap"><div class="map-placeholder">
          <ha-icon icon=${r?"mdi:map-clock-outline":"mdi:map-marker-off-outline"}></ha-icon>
          <span>${this.t(r?"map.loading":"map.unavailable")}</span>

        </div></div>`:A;return o`${t}${this._roomChips("chips")}`}_cleaningOrder(){let C=this.rooms.filter(r=>!r.hidden),H=r=>Number(this.value(this.roomEntity(r.id,"select.order")??""));if(C.every(r=>Number.isFinite(H(r))))return[...C].sort((r,t)=>H(r)-H(t));let L=this.vacuum?.attributes.cleaning_sequence;if(Array.isArray(L)&&L.length){let r=new Map(L.map((t,i)=>[Number(t),i]));return[...C].sort((t,i)=>(r.get(t.id)??99)-(r.get(i.id)??99))}return C}_orderStrip(){let C=this._cleaningOrder();if(C.length<2)return A;let H=this.vacuum,L=!!H&&b.has(H.state),r=L?Number(H.attributes.current_segment):NaN,t=new Set(L&&Array.isArray(H.attributes.completed_segments)?H.attributes.completed_segments.map(Number):[]),i=this.t("group.order");return o`<div class="map-rooms" role="group" aria-label=${i} @wheel=${Z1} @scroll=${h1}
      @pointerdown=${S1} @pointermove=${g1} @pointerup=${R} @pointercancel=${R}>
      <span class="strip-label" title=${i}><ha-icon icon="mdi:sort-numeric-ascending"></ha-icon><span>${i}</span></span>
      ${C.map((M,a)=>{let n=t.has(M.id);return o`<button
          class="chip ${n?"done":""}"
          aria-current=${M.id===r?"true":A}
          title=${`${a+1}. ${M.name}`}
          @click=${()=>this._openRoom(M.id)}
        >
          <span class="order ${n?"check":""}">${n?o`<ha-icon icon="mdi:check"></ha-icon>`:a+1}</span><span>${M.name}</span>
        </button>`})}
    </div>`}_openRoom(C){this.expanded.add(`room-${C}`),this._openSheet("rooms")}_mapExtras(){let C=this.mapCamera;if(!this._extrasCache||this._extrasCache.key!==C){let H=C?.attributes;this._extrasCache={key:C,furniture:s5(H),carpets:l5(H),obstacles:v5(H)}}return this._extrasCache}_obstaclePanel(){let C=this._mapExtras().obstacles.find(L=>L.id===this._obstaclePop.key),H=C?o`${C.picture?o`<img class="obstacle-photo" src=${C.picture} alt=${C.type??""} />`:o`<div class="obstacle-photo none"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
          <div class="obstacle-info">
            <strong>${C.type??this.t("obstacle.unknown")}</strong>
            <span class="muted">${[C.room,C.possibility!==void 0?this.t("obstacle.confidence",{n:C.possibility}):""].filter(Boolean).join(" \xB7 ")}</span>
            ${C.ignored?o`<span class="muted">${this.t("obstacle.ignored")}</span>`:A}
          </div>`:A;return this._obstaclePop.render(H,"dialog",C?.type??this.t("obstacle.unknown"))}_roomChips(C){let H=this.rooms.filter(L=>!L.hidden);return this.mode!=="rooms"||!H.length?A:o`<div class=${C} role="group" aria-label=${this.t("mode.rooms")} @wheel=${Z1} @scroll=${h1}
      @pointerdown=${S1} @pointermove=${g1} @pointerup=${R} @pointercancel=${R}>
      ${H.map(L=>{let r=this._selected.indexOf(L.id);return o`<button class="chip" aria-pressed=${r>=0?"true":"false"} style="--chip-color:${L1(L.id)}" @click=${()=>this._toggleRoom(L.id)}>
          ${r>=0?o`<span class="order">${r+1}</span>`:o`<ha-icon icon=${L.icon||"mdi:home-outline"}></ha-icon>`}<span>${L.name}</span>
        </button>`})}
    </div>`}_floorChip(){let C=this.eid("select.selected_map"),H=this.st(C),L=H?.attributes.options??[];if(!C||!T(H)||L.length<2)return A;let r=this.label(C),t=this.value(C)??H.state,i=`${r}: ${this.fmt(H,t)}`,M=o`<ha-icon icon="mdi:layers-outline"></ha-icon><span class="chip-value">${this.fmt(H,t)}</span>`,a=this.vacuum;return a&&b.has(a.state)?o`<span class="chip floor" title=${i}>${M}</span>`:o`<label class="chip floor" title=${i}>${M}<ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>
      <select aria-label=${r} .value=${t} @change=${n=>this.setOption(C,n.target.value)}>
        ${L.map(n=>o`<option value=${n} ?selected=${n===t}>${this.fmt(H,n)}</option>`)}
      </select>
    </label>`}_targetTools(C){let H=this.mode,L=H==="rooms"||H==="zone"||H==="spot",r=this._selected.length||this._zones.length||this._point,t=this._floorChip();if(!L&&!r&&t===A)return A;let i=`${this.t("action.passes")} \xD7${this._repeats}`;return o`<div class=${C}>
      ${t}
      ${L?o`<button class="chip" aria-label=${i} title=${i} @click=${()=>{this._repeats=this._repeats%3+1,this._requestUpdate()}}>
            <ha-icon icon="mdi:repeat"></ha-icon><span>×${this._repeats}</span>
          </button>`:A}
      ${r?o`<button class="chip" aria-label=${this.t("action.clear")} title=${this.t("action.clear")} @click=${()=>this._clearSelection()}>
            <ha-icon icon="mdi:close-circle-outline"></ha-icon><span>${this.t("action.clear")}</span>
          </button>`:A}
    </div>`}_modesBar(){let C=this._modes();if(C.length<2)return A;let H=this.mode;return o`<div class="segmented" role="radiogroup">
        ${C.map(L=>o`<button class="option" role="radio" aria-checked=${H===L?"true":"false"} aria-label=${this.t(`mode.${L}`)} title=${this.t(`mode.${L}`)} @click=${()=>this._setMode(L)}>
          <ha-icon icon=${U3[L]}></ha-icon><span>${this.t(`mode.${L}`)}</span>
        </button>`)}
      </div>
      ${this._model()?A:this._targetTools("chips")}`}_quick(){let C=w2.map(L=>this.eid(L)).filter(L=>!!L&&T(this.st(L))),H=this.value(this.eid("switch.customized_cleaning")??"")==="on";return!C.length&&!H?A:o`<div class="quick">
      ${C.map(L=>{let r=this.st(L),t=this.label(L),i=L.startsWith("number.")?b2(this,r,t):f2(this,r,t);return o`<div class="quick-item"><span class="quick-label">${t}</span>${i}</div>`})}
      ${H?o`<button class="chip quick-note" @click=${()=>this._openSheet("rooms")}>
            <ha-icon icon="mdi:tune-vertical"></ha-icon><span>${this.t("rooms.customize")}</span>
          </button>`:A}
    </div>`}_actions(){let C=this.vacuum,H=this._primary(),L=this.res.vacuum,r=v(C),t=r&&b.has(C.state),i=r&&C.state!=="docked"&&C.state!=="returning";return o`<div class="actions">
      <button class="button primary" ?disabled=${!H.run} @click=${()=>H.run?.()}>
        <ha-icon icon=${H.icon}></ha-icon><span>${H.label}</span>
      </button>
      ${t?o`<button class="button icon" aria-label=${this.t("action.stop")} title=${this.t("action.stop")} @click=${()=>this._call("vacuum","stop",{entity_id:L})}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:A}
      <button class="button icon" ?disabled=${!i} aria-label=${this.t("action.dock")} title=${this.t("action.dock")} @click=${()=>this._call("vacuum","return_to_base",{entity_id:L})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      <button class="button icon" ?disabled=${!r} aria-label=${this.t("action.locate")} title=${this.t("action.locate")} @click=${()=>this._call("vacuum","locate",{entity_id:L})}>
        <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
      </button>
      ${this._hass?.services?.[S]?.vacuum_remote_control_move_step?o`<button class="button icon" ?disabled=${!r} aria-label=${this.t("sheet.remote")} title=${this.t("sheet.remote")} @click=${()=>this._openSheet("remote")}>
            <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
          </button>`:A}
    </div>`}_menu(){let C=G.some(r=>{let t=this.st(this.eid(`sensor.${r.key}_left`));return v(t)&&Number(t.state)<=10}),H=G5.some(r=>{let t=this.st(this.eid(r));return v(t)&&!U5.has(t.state)}),L={maintenance:C||this.st(this.eid("binary_sensor.maintenance"))?.state==="on",station:H};return o`<div class="menu">
      ${c1.map(r=>o`<button class="menu-item" @click=${()=>this._openSheet(r.name)}>
        ${L[r.name]?o`<span class="dot"></span>`:A}
        <ha-icon icon=${r.icon}></ha-icon><span>${this.t(`sheet.${r.name}`)}</span>
      </button>`)}
    </div>`}_sheetScrollSnapshot(){let C=[],H=this;for(;H;){if(H instanceof HTMLElement&&H.scrollHeight>H.clientHeight){let r=window.getComputedStyle(H);(r.overflowY==="auto"||r.overflowY==="scroll"||H.scrollTop!==0)&&C.push({element:H,top:H.scrollTop,left:H.scrollLeft})}if(H.parentNode)H=H.parentNode;else{let r=H.getRootNode();H=r instanceof ShadowRoot?r.host:null}}let L=document.scrollingElement;return L&&C.push({element:L,top:L.scrollTop,left:L.scrollLeft}),C}restoreSheetScroll(C){let H=()=>{for(let L of C)L.element instanceof Document?window.scrollTo(L.left,L.top):(L.element.scrollTop=L.top,L.element.scrollLeft=L.left)};H(),requestAnimationFrame(H),requestAnimationFrame(()=>requestAnimationFrame(H))}_openSheet(C){let H=this._sheetScrollSnapshot();C!=="remote"&&this._remoteHalt(!0),this._sheet=C,this.confirmation=void 0,this.timePicker=void 0,this._requestUpdate(),this.dispatchEvent(new CustomEvent("show-dialog",{detail:{dialogTag:Q1,dialogImport:()=>Promise.resolve(),dialogParams:{host:this,name:C,scrollSnapshot:H},addHistory:!1},bubbles:!0,composed:!0}))}openSheet(C){this._openSheet(C)}closeSheet(){this._closeSheet()}_closeSheet(){this._remoteHalt(!0),this._sheet=void 0,this.confirmation=void 0,this.timePicker=void 0,this._requestUpdate()}};f1.styles=[B1,j];var j3=["header","alerts","status","map","modes","quick","actions","menu"],K5={show_path:!0,show_restrictions:!0,show_room_labels:!0,show_furniture:!0,show_obstacles:!0,rotate:0,map_height:0};async function X3(){if(customElements.get("ha-form"))return;await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}function Y3(e){let V=y.map(C=>({value:C,label:u(e,`mode.${C}`)}));return[{name:"device_id",required:!0,selector:{device:{filter:{integration:S}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"color",selector:{ui_color:{include_none:!1,include_state:!1}}},{name:"modes",selector:{select:{multiple:!0,mode:"list",options:V}}},{name:"default_mode",selector:{select:{mode:"dropdown",options:V}}},{type:"expandable",name:"",flatten:!0,title:u(e,"editor.map_options"),icon:"mdi:map-outline",schema:[{name:"show_room_labels",selector:{boolean:{}}},{name:"show_path",selector:{boolean:{}}},{name:"show_restrictions",selector:{boolean:{}}},{name:"show_furniture",selector:{boolean:{}}},{name:"show_obstacles",selector:{boolean:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:["0","90","180","270"].map(C=>({value:C,label:`${C}\xB0`}))}}},{name:"map_height",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}}]},{name:"hide",selector:{select:{multiple:!0,mode:"list",options:j3.map(C=>({value:C,label:u(e,`editor.section.${C}`)}))}}}]}var j1=class extends HTMLElement{setConfig(V){this._config=V,this._render()}set hass(V){this._hass=V,this._render()}connectedCallback(){X3().then(()=>customElements.whenDefined("ha-form")).then(()=>this._render())}_render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",C=>this._changed(C.detail.value)),this.appendChild(this._form));let V=this._hass;this._form.hass=V,this._form.data={...K5,modes:y,...this._config,rotate:String(this._config.rotate??0)},this._form.schema=Y3(V),this._form.computeLabel=C=>u(V,`editor.${C.name}`)}_changed(V){let C={...V};C.rotate!==void 0&&(C.rotate=Number(C.rotate)||0),C.map_height!==void 0&&(C.map_height=Number(C.map_height)||0),Array.isArray(C.modes)&&y.every(H=>C.modes.includes(H))&&C.modes.length===y.length&&delete C.modes;for(let[H,L]of Object.entries(K5))C[H]===L&&delete C[H];for(let H of Object.keys(C)){let L=C[H];(L===""||L===void 0||L===null||Array.isArray(L)&&!L.length)&&delete C[H]}this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:C},bubbles:!0,composed:!0}))}};var J1="dreame-card-rooms-feature",C2="dreame-card-setting-feature",H2="dreame-card-station-feature",B2="dreame-card-setting-feature-editor",R2="dreame-card-station-feature-editor",J3=["cleaning_mode","suction_level","cleangenius","cleaning_route","mop_pad_humidity","mop_pressure","water_temperature","washing_mode","drying_time","auto_empty_mode","self_clean_frequency","carpet_cleaning","selected_map"],F2=g`
  :host {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    height: var(--feature-height, 42px);
    --accent: var(--feature-color, var(--state-vacuum-active-color, var(--teal-color, #009688)));
    --radius: var(--feature-border-radius, var(--ha-border-radius-lg, 12px));
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    color: var(--primary-text-color);
    -webkit-font-smoothing: antialiased;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    margin: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: not-allowed;
    color: var(--disabled-text-color, #bdbdbd);
  }
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  /* Neutral fill of the native features: --disabled-color at 0.2 */
  .tinted {
    position: relative;
    overflow: hidden;
  }
  .tinted::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
    pointer-events: none;
  }
  .tinted:hover:not(:disabled)::before {
    opacity: 0.3;
  }
  .tinted > * {
    position: relative;
  }
`,F=class extends h{constructor(){super(...arguments);this._resKey=[]}setConfig(C){if(!C)throw new Error("Invalid configuration");this._config=C}get entityId(){return this.context?.entity_id??this.stateObj?.entity_id}get res(){let C=this.hass,H=[C.entities,C.devices,this.entityId];return(!this._res||H.some((L,r)=>L!==this._resKey[r]))&&(this._res=Y(C,{type:"custom:dreame-card",entity:this.entityId}),this._resKey=H),this._res}st(C){return C?this.hass?.states[C]:void 0}eid(C){return this.res.global.get(C)}fmt(C,H){try{return this.hass?.formatEntityState?.(C,H)??H??C.state}catch{return H??C.state}}async call(C,H,L){try{await this.hass?.callService(C,H,L)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:u(this.hass,"error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}shouldUpdate(C){if(!this.hass||!this.entityId)return!1;if(C.size!==1||!C.has("hass"))return!0;let H=C.get("hass");if(!H||H.entities!==this.hass.entities||H.locale!==this.hass.locale||H.language!==this.hass.language)return!0;let L=this.res;return[L.vacuum,...L.all].some(r=>!!r&&H.states[r]!==this.hass.states[r])}};F.properties={hass:{attribute:!1},context:{attribute:!1},stateObj:{attribute:!1},_config:{state:!0}};var i1=class extends F{constructor(){super(),this._selected=[]}static getStubConfig(){return{type:`custom:${J1}`}}willUpdate(){let V=this.hass&&this.entityId?R1(this.st(this.res.vacuum)):void 0;V!==void 0&&(this._floor!==void 0&&V!==this._floor&&(this._selected=[]),this._floor=V)}updated(){_2(this.renderRoot.querySelector(".rooms"))}toggle(V){this._selected=this._selected.includes(V)?this._selected.filter(C=>C!==V):[...this._selected,V]}clean(){!this._selected.length||!this.res.vacuum||(this.call(S,"vacuum_clean_segment",{entity_id:this.res.vacuum,segments:this._selected}),this._selected=[])}render(){let V=F1(this.hass,this.res).filter(L=>!L.hidden);if(!V.length)return A;let C=this._selected.length,H=C===1?u(this.hass,"action.clean_room"):C?u(this.hass,"action.clean_rooms",{n:C}):u(this.hass,"hint.rooms");return o`
      <div class="rooms" role="group" aria-label=${u(this.hass,"mode.rooms")} @wheel=${Z1} @scroll=${h1}
        @pointerdown=${S1} @pointermove=${g1} @pointerup=${R} @pointercancel=${R}>
        ${V.map(L=>{let r=this._selected.indexOf(L.id);return o`<button class="room tinted ${r>=0?"on":""}" aria-pressed=${r>=0?"true":"false"} @click=${()=>this.toggle(L.id)}>
            ${r>=0?o`<span class="order">${r+1}</span>`:o`<ha-icon icon=${L.icon||"mdi:home-outline"}></ha-icon>`}<span>${L.name}</span>
          </button>`})}
      </div>
      <button class="play" ?disabled=${!C} aria-label=${H} title=${H} @click=${()=>this.clean()}><ha-icon icon="mdi:play"></ha-icon></button>
    `}};i1.properties={...F.properties,_selected:{state:!0}},i1.styles=[F2,g`
      .rooms {
        flex: 1;
        min-width: 0;
        height: 100%;
        display: flex;
        gap: var(--ha-space-2, 8px);
        overflow-x: auto;
        scrollbar-width: none;
        overscroll-behavior-x: contain;
        /* Fade only on the sides that hide chips (see scroll.ts) */
        --fade-start: 0px;
        --fade-end: 0px;
        -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
        mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
      }
      /* Mouse drag (see scroll.ts): no text selection, a closed hand while dragging */
      .rooms {
        user-select: none;
        -webkit-user-select: none;
      }
      .rooms[data-dragging],
      .rooms[data-dragging] * {
        cursor: grabbing;
      }
      .rooms[data-more-start] {
        --fade-start: 32px;
      }
      .rooms[data-more-end] {
        --fade-end: 32px;
      }
      .rooms::-webkit-scrollbar {
        display: none;
      }
      .room {
        flex: none;
        height: 100%;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 12px 0 10px;
        border-radius: var(--radius);
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        white-space: nowrap;
        --mdc-icon-size: 18px;
      }
      .room ha-icon {
        color: var(--secondary-text-color);
      }
      .room.on {
        color: var(--text-primary-color, #fff);
      }
      .room.on::before {
        background: var(--accent);
        opacity: 1;
      }
      .order {
        min-width: 18px;
        height: 18px;
        border-radius: 9px;
        background: var(--text-primary-color, #fff);
        color: var(--accent);
        font-size: var(--ha-font-size-xs, 10px);
        line-height: 18px;
        text-align: center;
      }
      .play {
        flex: none;
        width: 42px;
        height: 100%;
        border-radius: var(--radius);
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--accent);
        color: var(--text-primary-color, #fff);
        --mdc-icon-size: 22px;
      }
      .play:disabled {
        background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 35%, transparent);
        color: var(--disabled-text-color, #bdbdbd);
      }
    `];var b1=class extends F{constructor(){super(...arguments);this._menu=new t1(this,"select-menu")}static getStubConfig(){return{type:`custom:${C2}`,setting:"cleaning_mode"}}static getConfigElement(){return document.createElement(B2)}get entity(){return this.st(this.eid(`select.${this._config?.setting||"cleaning_mode"}`))}render(){let C=this.entity;if(!T(C))return A;let H=J(C,this.res.deviceName),L=C.attributes.options??[],r=this._config?.setting==="selected_map"&&b.has(this.st(this.res.vacuum)?.state??""),t=M=>{M!==C.state&&this.call("select","select_option",{entity_id:C.entity_id,option:M}),this._menu.close()},i=o`<ha-state-icon .hass=${this.hass} .stateObj=${C}></ha-state-icon><span class="name">${H}</span><span class="value">${this.fmt(C)}</span><ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>`;return z1?o`
      <button class="select tinted" ?disabled=${r} aria-haspopup="listbox" aria-expanded=${this._menu.key?"true":"false"} aria-label=${`${H}: ${this.fmt(C)}`}
        @click=${M=>this._menu.open(C.entity_id,M.currentTarget,M.detail===0)}>${i}</button>
      ${this._menu.render(L.map(M=>o`<button class="menu-option" role="option" aria-selected=${M===C.state?"true":"false"} @click=${()=>t(M)}>
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(C,M)}</span>
        </button>`),"listbox",H)}
    `:o`<label class="select tinted">${i}<select aria-label=${H} ?disabled=${r} .value=${C.state} @change=${M=>t(M.target.value)}>
        ${L.map(M=>o`<option value=${M} ?selected=${M===C.state}>${this.fmt(C,M)}</option>`)}
      </select></label>`}};b1.styles=[F2,j,g`
      :host {
        --card-accent: var(--accent);
      }
      .select {
        position: relative;
        flex: 1;
        min-width: 0;
        height: 100%;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 0 8px 0 12px;
        border-radius: var(--radius);
        text-align: start;
        --mdc-icon-size: 20px;
      }
      .select ha-state-icon {
        flex: none;
        color: var(--accent);
      }
      .name {
        flex: 1;
        min-width: 0;
        font-size: var(--ha-font-size-s, 12px);
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .value {
        flex: none;
        max-width: 55%;
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .chevron {
        flex: none;
        color: var(--secondary-text-color);
      }
      .select select {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        font-size: 16px;
        cursor: pointer;
      }
    `];var o1=class extends F{static getStubConfig(){return{type:`custom:${H2}`}}static getConfigElement(){return document.createElement(R2)}get buttons(){let C=(this._config?.actions?.length?this._config.actions.map(H=>`button.${H}`):M1).map(H=>this.st(this.eid(H))).filter(H=>!!H&&H.state!=="unavailable");return this._config?.actions?.length?C:C.slice(0,4)}press(V){this.call("button","press",{entity_id:V.entity_id}),this._pressed=V.entity_id,window.clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._pressed=void 0,1500)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}render(){let V=this.buttons;return!V.length||!v(this.st(this.res.vacuum))?A:o`${V.map(C=>{let H=J(C,this.res.deviceName);return o`<button class="action tinted ${this._pressed===C.entity_id?"pressed":""}" aria-label=${H} title=${H} @click=${()=>this.press(C)}>
        <ha-state-icon .hass=${this.hass} .stateObj=${C}></ha-state-icon>
      </button>`})}`}};o1.properties={...F.properties,_pressed:{state:!0}},o1.styles=[F2,g`
      .action {
        flex: 1 1 0;
        min-width: 0;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--radius);
        --mdc-icon-size: 22px;
      }
      .action.pressed {
        color: var(--text-primary-color, #fff);
      }
      .action.pressed::before {
        background: var(--accent);
        opacity: 1;
      }
    `];var X1=class extends HTMLElement{setConfig(V){this._config=V,this.render()}set hass(V){this._hass=V,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}render(){!this._hass||!this._config||!customElements.get("ha-form")||(this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",V=>{let C={...this._config,...V.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:C},bubbles:!0,composed:!0}))}),this.appendChild(this._form)),this._form.hass=this._hass,this._form.data={setting:"cleaning_mode",...this._config},this._form.schema=[{name:"setting",required:!0,selector:{select:{mode:"dropdown",options:J3.map(V=>({value:V,label:X(V)}))}}}],this._form.computeLabel=()=>u(this._hass,"editor.setting"))}},Y1=class extends HTMLElement{constructor(){super(...arguments);this._optionsKey=[]}setConfig(C){this._config=C,this.render()}set hass(C){this._hass=C,this.render()}set context(C){this._context=C,this.render()}set stateObj(C){this._stateObj=C,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}get entityId(){return this._context?.entity_id??this._stateObj?.entity_id}get stationOptions(){let C=this._hass,H=[C.entities,C.devices,C.language,this.entityId];if(!this._options||H.some((L,r)=>L!==this._optionsKey[r])){let L=Y(C,{type:"custom:dreame-card",entity:this.entityId}),r=[];for(let t of M1){let i=C.states[L.global.get(t)??""];i&&r.push({value:t.slice(7),label:J(i,L.deviceName)})}this._options=r.length?r:M1.map(t=>({value:t.slice(7),label:X(t.slice(7))})),this._optionsKey=H}return this._options}render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",L=>this.changed(L.detail.value?.actions)),this.appendChild(this._form));let C=this._config.actions??[],H=[...this.stationOptions];for(let L of C)H.some(r=>r.value===L)||H.push({value:L,label:X(L)});this._form.hass=this._hass,this._form.data={actions:C},this._form.schema=[{name:"actions",selector:{select:{multiple:!0,mode:"list",options:H}}}],this._form.computeLabel=()=>u(this._hass,"editor.station_actions"),this._form.computeHelper=()=>u(this._hass,"editor.station_actions_helper")}changed(C){let H={...this._config},L=Array.isArray(C)?C.map(String):[];if(L.length){let r=[...this.stationOptions.map(t=>t.value),...this._config?.actions??[]];H.actions=L.sort((t,i)=>r.indexOf(t)-r.indexOf(i))}else delete H.actions;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:H},bubbles:!0,composed:!0}))}};function j5(e,V){let C=typeof e?.entity_id=="string"?e.entity_id:V?.entity_id;if(typeof C!="string"||!C.startsWith("vacuum."))return!1;let H=e?.entities?.[C]?.platform;return H===void 0||H===S}var C0="dreame-card-map";function X5(){let e=window.customElements,V=[[C0,V1],[T2,j1],[J1,i1],[C2,b1],[B2,X1],[H2,o1],[R2,Y1],[K1,f1],[Q1,u1]];for(let[C,H]of V)e.get(C)||e.define(C,H)}window.customElements.get("home-assistant")||window.customElements.get("hc-main")?X5():Promise.race([window.customElements.whenDefined("home-assistant"),window.customElements.whenDefined("hc-main"),new Promise(e=>setTimeout(e,3e4))]).then(X5);var E=window;E.customCards=E.customCards||[];E.customCards.some(e=>e.type===K1)||E.customCards.push({type:K1,name:"Dreame Card",description:"Map, cleaning, station and maintenance of Dreame robots (dreame-vacuum integration).",preview:!0,documentationURL:"https://github.com/fabioscarparo/dreame-vacuum-card"});E.customCardFeatures=E.customCardFeatures||[];for(let e of[{type:J1,name:"Dreame Card rooms",configurable:!1},{type:C2,name:"Dreame Card setting",configurable:!0},{type:H2,name:"Dreame Card station",configurable:!0}])E.customCardFeatures.some(V=>V.type===e.type)||E.customCardFeatures.push({...e,supported:j5});console.info(`%c DREAME-CARD %c ${q5} `,"color: #fff; background: #009688; font-weight: 500","");
