var P1=globalThis,B1=P1.ShadowRoot&&(P1.ShadyCSS===void 0||P1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,e2=Symbol(),D2=new WeakMap,d1=class{constructor(V,C,H){if(this._$cssResult$=!0,H!==e2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=V,this.t=C}get styleSheet(){let V=this.o,C=this.t;if(B1&&V===void 0){let H=C!==void 0&&C.length===1;H&&(V=D2.get(C)),V===void 0&&((this.o=V=new CSSStyleSheet).replaceSync(this.cssText),H&&D2.set(C,V))}return V}toString(){return this.cssText}},z2=L=>new d1(typeof L=="string"?L:L+"",void 0,e2),g=(L,...V)=>{let C=L.length===1?L[0]:V.reduce((H,e,r)=>H+(M=>{if(M._$cssResult$===!0)return M.cssText;if(typeof M=="number")return M;throw Error("Value passed to 'css' function must be a 'css' function result: "+M+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(e)+L[r+1],L[0]);return new d1(C,L,e2)},N2=(L,V)=>{if(B1)L.adoptedStyleSheets=V.map(C=>C instanceof CSSStyleSheet?C:C.styleSheet);else for(let C of V){let H=document.createElement("style"),e=P1.litNonce;e!==void 0&&H.setAttribute("nonce",e),H.textContent=C.cssText,L.appendChild(H)}},r2=B1?L=>L:L=>L instanceof CSSStyleSheet?(V=>{let C="";for(let H of V.cssRules)C+=H.cssText;return z2(C)})(L):L;var{is:Y5,defineProperty:X5,getOwnPropertyDescriptor:J5,getOwnPropertyNames:C3,getOwnPropertySymbols:H3,getPrototypeOf:V3}=Object,T1=globalThis,I2=T1.trustedTypes,L3=I2?I2.emptyScript:"",e3=T1.reactiveElementPolyfillSupport,p1=(L,V)=>L,M2={toAttribute(L,V){switch(V){case Boolean:L=L?L3:null;break;case Object:case Array:L=L==null?L:JSON.stringify(L)}return L},fromAttribute(L,V){let C=L;switch(V){case Boolean:C=L!==null;break;case Number:C=L===null?null:Number(L);break;case Object:case Array:try{C=JSON.parse(L)}catch{C=null}}return C}},U2=(L,V)=>!Y5(L,V),W2={attribute:!0,type:String,converter:M2,reflect:!1,useDefault:!1,hasChanged:U2};Symbol.metadata??=Symbol("metadata"),T1.litPropertyMetadata??=new WeakMap;var _=class extends HTMLElement{static addInitializer(V){this._$Ei(),(this.l??=[]).push(V)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(V,C=W2){if(C.state&&(C.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(V)&&((C=Object.create(C)).wrapped=!0),this.elementProperties.set(V,C),!C.noAccessor){let H=Symbol(),e=this.getPropertyDescriptor(V,H,C);e!==void 0&&X5(this.prototype,V,e)}}static getPropertyDescriptor(V,C,H){let{get:e,set:r}=J5(this.prototype,V)??{get(){return this[C]},set(M){this[C]=M}};return{get:e,set(M){let t=e?.call(this);r?.call(this,M),this.requestUpdate(V,t,H)},configurable:!0,enumerable:!0}}static getPropertyOptions(V){return this.elementProperties.get(V)??W2}static _$Ei(){if(this.hasOwnProperty(p1("elementProperties")))return;let V=V3(this);V.finalize(),V.l!==void 0&&(this.l=[...V.l]),this.elementProperties=new Map(V.elementProperties)}static finalize(){if(this.hasOwnProperty(p1("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(p1("properties"))){let C=this.properties,H=[...C3(C),...H3(C)];for(let e of H)this.createProperty(e,C[e])}let V=this[Symbol.metadata];if(V!==null){let C=litPropertyMetadata.get(V);if(C!==void 0)for(let[H,e]of C)this.elementProperties.set(H,e)}this._$Eh=new Map;for(let[C,H]of this.elementProperties){let e=this._$Eu(C,H);e!==void 0&&this._$Eh.set(e,C)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(V){let C=[];if(Array.isArray(V)){let H=new Set(V.flat(1/0).reverse());for(let e of H)C.unshift(r2(e))}else V!==void 0&&C.push(r2(V));return C}static _$Eu(V,C){let H=C.attribute;return H===!1?void 0:typeof H=="string"?H:typeof V=="string"?V.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(V=>this.enableUpdating=V),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(V=>V(this))}addController(V){(this._$EO??=new Set).add(V),this.renderRoot!==void 0&&this.isConnected&&V.hostConnected?.()}removeController(V){this._$EO?.delete(V)}_$E_(){let V=new Map,C=this.constructor.elementProperties;for(let H of C.keys())this.hasOwnProperty(H)&&(V.set(H,this[H]),delete this[H]);V.size>0&&(this._$Ep=V)}createRenderRoot(){let V=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return N2(V,this.constructor.elementStyles),V}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(V=>V.hostConnected?.())}enableUpdating(V){}disconnectedCallback(){this._$EO?.forEach(V=>V.hostDisconnected?.())}attributeChangedCallback(V,C,H){this._$AK(V,H)}_$ET(V,C){let H=this.constructor.elementProperties.get(V),e=this.constructor._$Eu(V,H);if(e!==void 0&&H.reflect===!0){let r=(H.converter?.toAttribute!==void 0?H.converter:M2).toAttribute(C,H.type);this._$Em=V,r==null?this.removeAttribute(e):this.setAttribute(e,r),this._$Em=null}}_$AK(V,C){let H=this.constructor,e=H._$Eh.get(V);if(e!==void 0&&this._$Em!==e){let r=H.getPropertyOptions(e),M=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:M2;this._$Em=e;let t=M.fromAttribute(C,r.type);this[e]=t??this._$Ej?.get(e)??t,this._$Em=null}}requestUpdate(V,C,H,e=!1,r){if(V!==void 0){let M=this.constructor;if(e===!1&&(r=this[V]),H??=M.getPropertyOptions(V),!((H.hasChanged??U2)(r,C)||H.useDefault&&H.reflect&&r===this._$Ej?.get(V)&&!this.hasAttribute(M._$Eu(V,H))))return;this.C(V,C,H)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(V,C,{useDefault:H,reflect:e,wrapped:r},M){H&&!(this._$Ej??=new Map).has(V)&&(this._$Ej.set(V,M??C??this[V]),r!==!0||M!==void 0)||(this._$AL.has(V)||(this.hasUpdated||H||(C=void 0),this._$AL.set(V,C)),e===!0&&this._$Em!==V&&(this._$Eq??=new Set).add(V))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(C){Promise.reject(C)}let V=this.scheduleUpdate();return V!=null&&await V,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,r]of this._$Ep)this[e]=r;this._$Ep=void 0}let H=this.constructor.elementProperties;if(H.size>0)for(let[e,r]of H){let{wrapped:M}=r,t=this[e];M!==!0||this._$AL.has(e)||t===void 0||this.C(e,void 0,r,t)}}let V=!1,C=this._$AL;try{V=this.shouldUpdate(C),V?(this.willUpdate(C),this._$EO?.forEach(H=>H.hostUpdate?.()),this.update(C)):this._$EM()}catch(H){throw V=!1,this._$EM(),H}V&&this._$AE(C)}willUpdate(V){}_$AE(V){this._$EO?.forEach(C=>C.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(V)),this.updated(V)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(V){return!0}update(V){this._$Eq&&=this._$Eq.forEach(C=>this._$ET(C,this[C])),this._$EM()}updated(V){}firstUpdated(V){}};_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[p1("elementProperties")]=new Map,_[p1("finalized")]=new Map,e3?.({ReactiveElement:_}),(T1.reactiveElementVersions??=[]).push("2.1.2");var d2=globalThis,G2=L=>L,R1=d2.trustedTypes,Q2=R1?R1.createPolicy("lit-html",{createHTML:L=>L}):void 0,J2="$lit$",B=`lit$${Math.random().toFixed(9).slice(2)}$`,C5="?"+B,r3=`<${C5}>`,I=document,l1=()=>I.createComment(""),s1=L=>L===null||typeof L!="object"&&typeof L!="function",p2=Array.isArray,M3=L=>p2(L)||typeof L?.[Symbol.iterator]=="function",t2=`[ 	
\f\r]`,m1=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,K2=/-->/g,q2=/>/g,z=RegExp(`>|${t2}(?:([^\\s"'>=/]+)(${t2}*=${t2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),j2=/'/g,Y2=/"/g,H5=/^(?:script|style|textarea|title)$/i,m2=L=>(V,...C)=>({_$litType$:L,strings:V,values:C}),o=m2(1),c=m2(2),a0=m2(3),W=Symbol.for("lit-noChange"),n=Symbol.for("lit-nothing"),X2=new WeakMap,N=I.createTreeWalker(I,129);function V5(L,V){if(!p2(L)||!L.hasOwnProperty("raw"))throw Error("invalid template strings array");return Q2!==void 0?Q2.createHTML(V):V}var t3=(L,V)=>{let C=L.length-1,H=[],e,r=V===2?"<svg>":V===3?"<math>":"",M=m1;for(let t=0;t<C;t++){let i=L[t],a,A,d=-1,l=0;for(;l<i.length&&(M.lastIndex=l,A=M.exec(i),A!==null);)l=M.lastIndex,M===m1?A[1]==="!--"?M=K2:A[1]!==void 0?M=q2:A[2]!==void 0?(H5.test(A[2])&&(e=RegExp("</"+A[2],"g")),M=z):A[3]!==void 0&&(M=z):M===z?A[0]===">"?(M=e??m1,d=-1):A[1]===void 0?d=-2:(d=M.lastIndex-A[2].length,a=A[1],M=A[3]===void 0?z:A[3]==='"'?Y2:j2):M===Y2||M===j2?M=z:M===K2||M===q2?M=m1:(M=z,e=void 0);let p=M===z&&L[t+1].startsWith("/>")?" ":"";r+=M===m1?i+r3:d>=0?(H.push(a),i.slice(0,d)+J2+i.slice(d)+B+p):i+B+(d===-2?t:p)}return[V5(L,r+(L[C]||"<?>")+(V===2?"</svg>":V===3?"</math>":"")),H]},v1=class L{constructor({strings:V,_$litType$:C},H){let e;this.parts=[];let r=0,M=0,t=V.length-1,i=this.parts,[a,A]=t3(V,C);if(this.el=L.createElement(a,H),N.currentNode=this.el.content,C===2||C===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(e=N.nextNode())!==null&&i.length<t;){if(e.nodeType===1){if(e.hasAttributes())for(let d of e.getAttributeNames())if(d.endsWith(J2)){let l=A[M++],p=e.getAttribute(d).split(B),m=/([.?@])?(.*)/.exec(l);i.push({type:1,index:r,name:m[2],strings:p,ctor:m[1]==="."?o2:m[1]==="?"?a2:m[1]==="@"?A2:X}),e.removeAttribute(d)}else d.startsWith(B)&&(i.push({type:6,index:r}),e.removeAttribute(d));if(H5.test(e.tagName)){let d=e.textContent.split(B),l=d.length-1;if(l>0){e.textContent=R1?R1.emptyScript:"";for(let p=0;p<l;p++)e.append(d[p],l1()),N.nextNode(),i.push({type:2,index:++r});e.append(d[l],l1())}}}else if(e.nodeType===8)if(e.data===C5)i.push({type:2,index:r});else{let d=-1;for(;(d=e.data.indexOf(B,d+1))!==-1;)i.push({type:7,index:r}),d+=B.length-1}r++}}static createElement(V,C){let H=I.createElement("template");return H.innerHTML=V,H}};function Y(L,V,C=L,H){if(V===W)return V;let e=H!==void 0?C._$Co?.[H]:C._$Cl,r=s1(V)?void 0:V._$litDirective$;return e?.constructor!==r&&(e?._$AO?.(!1),r===void 0?e=void 0:(e=new r(L),e._$AT(L,C,H)),H!==void 0?(C._$Co??=[])[H]=e:C._$Cl=e),e!==void 0&&(V=Y(L,e._$AS(L,V.values),e,H)),V}var i2=class{constructor(V,C){this._$AV=[],this._$AN=void 0,this._$AD=V,this._$AM=C}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(V){let{el:{content:C},parts:H}=this._$AD,e=(V?.creationScope??I).importNode(C,!0);N.currentNode=e;let r=N.nextNode(),M=0,t=0,i=H[0];for(;i!==void 0;){if(M===i.index){let a;i.type===2?a=new x1(r,r.nextSibling,this,V):i.type===1?a=new i.ctor(r,i.name,i.strings,this,V):i.type===6&&(a=new n2(r,this,V)),this._$AV.push(a),i=H[++t]}M!==i?.index&&(r=N.nextNode(),M++)}return N.currentNode=I,e}p(V){let C=0;for(let H of this._$AV)H!==void 0&&(H.strings!==void 0?(H._$AI(V,H,C),C+=H.strings.length-2):H._$AI(V[C])),C++}},x1=class L{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(V,C,H,e){this.type=2,this._$AH=n,this._$AN=void 0,this._$AA=V,this._$AB=C,this._$AM=H,this.options=e,this._$Cv=e?.isConnected??!0}get parentNode(){let V=this._$AA.parentNode,C=this._$AM;return C!==void 0&&V?.nodeType===11&&(V=C.parentNode),V}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(V,C=this){V=Y(this,V,C),s1(V)?V===n||V==null||V===""?(this._$AH!==n&&this._$AR(),this._$AH=n):V!==this._$AH&&V!==W&&this._(V):V._$litType$!==void 0?this.$(V):V.nodeType!==void 0?this.T(V):M3(V)?this.k(V):this._(V)}O(V){return this._$AA.parentNode.insertBefore(V,this._$AB)}T(V){this._$AH!==V&&(this._$AR(),this._$AH=this.O(V))}_(V){this._$AH!==n&&s1(this._$AH)?this._$AA.nextSibling.data=V:this.T(I.createTextNode(V)),this._$AH=V}$(V){let{values:C,_$litType$:H}=V,e=typeof H=="number"?this._$AC(V):(H.el===void 0&&(H.el=v1.createElement(V5(H.h,H.h[0]),this.options)),H);if(this._$AH?._$AD===e)this._$AH.p(C);else{let r=new i2(e,this),M=r.u(this.options);r.p(C),this.T(M),this._$AH=r}}_$AC(V){let C=X2.get(V.strings);return C===void 0&&X2.set(V.strings,C=new v1(V)),C}k(V){p2(this._$AH)||(this._$AH=[],this._$AR());let C=this._$AH,H,e=0;for(let r of V)e===C.length?C.push(H=new L(this.O(l1()),this.O(l1()),this,this.options)):H=C[e],H._$AI(r),e++;e<C.length&&(this._$AR(H&&H._$AB.nextSibling,e),C.length=e)}_$AR(V=this._$AA.nextSibling,C){for(this._$AP?.(!1,!0,C);V!==this._$AB;){let H=G2(V).nextSibling;G2(V).remove(),V=H}}setConnected(V){this._$AM===void 0&&(this._$Cv=V,this._$AP?.(V))}},X=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(V,C,H,e,r){this.type=1,this._$AH=n,this._$AN=void 0,this.element=V,this.name=C,this._$AM=e,this.options=r,H.length>2||H[0]!==""||H[1]!==""?(this._$AH=Array(H.length-1).fill(new String),this.strings=H):this._$AH=n}_$AI(V,C=this,H,e){let r=this.strings,M=!1;if(r===void 0)V=Y(this,V,C,0),M=!s1(V)||V!==this._$AH&&V!==W,M&&(this._$AH=V);else{let t=V,i,a;for(V=r[0],i=0;i<r.length-1;i++)a=Y(this,t[H+i],C,i),a===W&&(a=this._$AH[i]),M||=!s1(a)||a!==this._$AH[i],a===n?V=n:V!==n&&(V+=(a??"")+r[i+1]),this._$AH[i]=a}M&&!e&&this.j(V)}j(V){V===n?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,V??"")}},o2=class extends X{constructor(){super(...arguments),this.type=3}j(V){this.element[this.name]=V===n?void 0:V}},a2=class extends X{constructor(){super(...arguments),this.type=4}j(V){this.element.toggleAttribute(this.name,!!V&&V!==n)}},A2=class extends X{constructor(V,C,H,e,r){super(V,C,H,e,r),this.type=5}_$AI(V,C=this){if((V=Y(this,V,C,0)??n)===W)return;let H=this._$AH,e=V===n&&H!==n||V.capture!==H.capture||V.once!==H.once||V.passive!==H.passive,r=V!==n&&(H===n||e);e&&this.element.removeEventListener(this.name,this,H),r&&this.element.addEventListener(this.name,this,V),this._$AH=V}handleEvent(V){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,V):this._$AH.handleEvent(V)}},n2=class{constructor(V,C,H){this.element=V,this.type=6,this._$AN=void 0,this._$AM=C,this.options=H}get _$AU(){return this._$AM._$AU}_$AI(V){Y(this,V)}};var i3=d2.litHtmlPolyfillSupport;i3?.(v1,x1),(d2.litHtmlVersions??=[]).push("3.3.3");var L5=(L,V,C)=>{let H=C?.renderBefore??V,e=H._$litPart$;if(e===void 0){let r=C?.renderBefore??null;H._$litPart$=e=new x1(V.insertBefore(l1(),r),r,void 0,C??{})}return e._$AI(L),e};var l2=globalThis,h=class extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let V=super.createRenderRoot();return this.renderOptions.renderBefore??=V.firstChild,V}update(V){let C=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(V),this._$Do=L5(C,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}};h._$litElement$=!0,h.finalized=!0,l2.litElementHydrateSupport?.({LitElement:h});var o3=l2.litElementPolyfillSupport;o3?.({LitElement:h});(l2.litElementVersions??=[]).push("4.2.2");var F1=g`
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
  .tile-main:hover .tile-icon::before {
    opacity: 0.35;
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
  button.chip:hover {
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }

  /* ---------------------------------------------------------- map */
  .map-wrap {
    position: relative;
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
  }
  .map-wrap::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.12;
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
    padding: var(--ha-space-2, 8px);
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    /* Fade only on the sides that hide chips (see scroll.ts) */
    --fade-start: 0px;
    --fade-end: 0px;
    -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
    mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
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
    border-color: transparent;
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  .map-rooms .chip[aria-pressed="true"],
  .map-rooms .chip[aria-current="true"] {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .map-rooms .chip[aria-pressed="true"]::before,
  .map-rooms .chip[aria-current="true"]::before {
    display: none;
  }
  .map-rooms .chip.done {
    color: var(--secondary-text-color);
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
    background: var(--text-primary-color, #fff);
    color: var(--card-accent);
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
  .map-note {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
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
  .option:hover::before {
    opacity: 0.2;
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
  .quick-item:hover::before {
    opacity: 0.3;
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
  .button:hover:not(:disabled)::before {
    opacity: 0.3;
  }
  .button.primary {
    flex: 2 1 0;
    color: var(--text-primary-color, #fff);
  }
  .button.primary::before {
    background: var(--card-accent);
    opacity: 1;
  }
  .button.primary:hover:not(:disabled)::before {
    opacity: 0.9;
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
  .menu-item:hover {
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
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
  .pill:hover::before {
    opacity: 0.3;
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
    background: var(--switch-checked-track-color, var(--card-accent));
  }
  .toggle.on .toggle-thumb {
    transform: translateX(16px);
    background: var(--switch-checked-button-color, var(--text-primary-color, #fff));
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
  .stepper button:hover:not(:disabled) {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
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
  .text-button:hover {
    background: color-mix(in srgb, var(--card-accent) 12%, transparent);
  }
  a.text-button {
    text-decoration: none;
  }
  .text-button.strong {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .confirm,
  .confirm-line {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
  }
  .confirm-line {
    flex-wrap: wrap;
    font-size: var(--ha-font-size-s, 12px);
  }
  .confirm-line span {
    flex: 1;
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
  .action-tile:hover::before {
    opacity: 0.3;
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
  .mt-confirm {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
  }
  .mt-confirm .confirm {
    justify-content: flex-end;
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
    .mt-confirm {
      flex-basis: 100%;
      padding-right: var(--ha-space-2, 8px);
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
`,J=g`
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
  .menu-option:hover {
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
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
`;var s2={"mode.all":"Whole home","mode.rooms":"Rooms","mode.zone":"Zone","mode.spot":"Spot","mode.goto":"Go to","hint.all":"Cleans every room with the current settings","hint.rooms":"Tap the rooms to clean, in order","hint.zone":"Drag on the map to draw a zone","hint.zone_edit":"Drag a zone to move it, its corner to resize it","hint.spot":"Tap the spot to clean","hint.goto":"Tap where the robot should go","action.start":"Start","action.pause":"Pause","action.resume":"Resume","action.stop":"Stop","action.dock":"Dock","action.locate":"Locate","action.clean_rooms":"Clean {n} rooms","action.clean_room":"Clean 1 room","action.clean_zones":"Clean {n} zones","action.clean_zone":"Clean 1 zone","action.clean_spot":"Clean spot","action.go_here":"Go here","action.clear":"Clear","action.passes":"Passes","map.zoom_in":"Zoom in","map.zoom_out":"Zoom out","map.fit":"Fit map","map.loading":"Loading map","map.unavailable":"Map not available","map.static_hint":"Enable the Current map data camera for the interactive map","map.delete_zone":"Delete zone","map.edit_zone":"Resize zone (arrow keys, Shift + arrows to move)","map.max_zones":"Up to {n} zones","status.battery":"Battery","status.progress":"Progress","status.area":"Area","status.time":"Time","status.room":"Room","status.drying":"Drying","status.last_run":"Last cleaning","status.offline":"The robot is offline","sheet.cleaning":"Cleaning","sheet.rooms":"Rooms","sheet.station":"Station","sheet.maintenance":"Maintenance","sheet.settings":"Settings","sheet.history":"History","sheet.remote":"Remote control","remote.hint":"Hold an arrow to move the robot, let go to stop it.","remote.forward":"Forward","remote.back":"Back","remote.left":"Turn left","remote.right":"Turn right","remote.stop":"Stop","remote.fast":"Fast","sheet.close":"Close","group.mode":"Mode","group.suction":"Vacuuming","group.mopping":"Mopping","group.route":"Route","group.carpets":"Carpets","group.station_status":"Status","group.station_actions":"Actions","group.mop_washing":"Mop washing","group.drying":"Drying","group.emptying":"Emptying and water","group.obstacles":"Obstacles and AI","group.charging":"Charging","group.dnd":"Do not disturb","group.voice":"Voice and lights","group.map":"Map","group.system":"System","group.other":"Other","group.diagnostics":"Diagnostics","group.consumables":"Consumables","group.totals":"Totals","group.order":"Cleaning order","group.room_settings":"Room settings","group.shortcuts":"Shortcuts","group.schedule":"Schedule","group.runs":"Recent cleanings","group.obstacle_photos":"Obstacles","consumable.main_brush":"Main brush","consumable.side_brush":"Side brush","consumable.filter":"Filter","consumable.mop_pad":"Mop roller","consumable.sensor_dirty":"Sensors","consumable.wheel_dirty":"Wheel","consumable.water_outlet_filter_dirty":"Water outlet filter","consumable.onboard_dirty_water_tank":"Onboard dirty water tank","consumable.reset":"Reset","consumable.reset_name":"Reset {name}","consumable.confirm":"Reset {name}?","consumable.left":"{h} left","maint.all_good":"Everything in order","maint.replace_one":"Replace soon: {name}","maint.due_many":"{n} parts to replace soon","maint.next":"Next: {name}","maint.hours":"{n} h","maint.days":"about {n} days","rooms.customize":"Per-room settings","rooms.customize_off":"Turn on per-room settings to change mode, suction and water for each room.","rooms.hidden":"Hidden","rooms.order":"Order","rooms.none":"No rooms on this map","history.empty":"No cleanings yet","history.completed":"Completed","history.interrupted":"Interrupted","history.show_map":"Show map","history.hide_map":"Hide map","common.cancel":"Cancel","common.confirm":"Confirm","common.on":"On","common.off":"Off","common.none":"None","common.read_only":"Read only","common.more_info":"More information","error.no_device":"Pick your robot in the card editor","error.not_found":"No Dreame robot found for this device","error.service":"Action failed: {msg}","editor.device_id":"Robot","editor.name":"Name","editor.icon":"Icon","editor.color":"Color","editor.modes":"Cleaning modes","editor.default_mode":"Default mode","editor.rotate":"Extra map rotation","editor.map_height":"Map height (px, 0 = automatic)","editor.show_path":"Show cleaning path","editor.show_restrictions":"Show no-go zones and walls","editor.show_room_labels":"Show room names","editor.show_furniture":"Show furniture and carpets","editor.show_obstacles":"Show obstacles","editor.setting":"Setting","editor.station_actions":"Buttons","editor.station_actions_helper":"With none checked, the first four the robot has are shown.","group.about":"About","about.version":"Card version","about.debug":"Debug info for a bug report","about.download":"Download","about.copy":"Copy","about.copied":"Debug info copied","about.report":"Report a problem","about.debug_note":"The debug info lists the robot's entities, states and settings, without tokens, IP and MAC addresses, emails or serial numbers. It includes room names and their positions on the map: check it before attaching it to a report.","obstacle.unknown":"Obstacle","obstacle.confidence":"{n}% confidence","obstacle.ignored":"Ignored, the robot cleans over it","editor.hide":"Hidden sections","editor.map_options":"Map","editor.section.header":"Header","editor.section.alerts":"Alerts","editor.section.status":"Status chips","editor.section.map":"Map","editor.section.modes":"Mode selector","editor.section.quick":"Quick settings","editor.section.actions":"Buttons","editor.section.menu":"Menu"},a3={"mode.all":"Tutta la casa","mode.rooms":"Stanze","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Vai a","hint.all":"Pulisce tutte le stanze con le impostazioni attuali","hint.rooms":"Tocca le stanze da pulire, nell'ordine","hint.zone":"Trascina sulla mappa per disegnare una zona","hint.zone_edit":"Trascina una zona per spostarla, l'angolo per ridimensionarla","hint.spot":"Tocca il punto da pulire","hint.goto":"Tocca dove deve andare il robot","action.start":"Avvia","action.pause":"Pausa","action.resume":"Riprendi","action.stop":"Stop","action.dock":"Base","action.locate":"Localizza","action.clean_rooms":"Pulisci {n} stanze","action.clean_room":"Pulisci 1 stanza","action.clean_zones":"Pulisci {n} zone","action.clean_zone":"Pulisci 1 zona","action.clean_spot":"Pulisci qui","action.go_here":"Vai qui","action.clear":"Annulla selezione","action.passes":"Passaggi","map.zoom_in":"Ingrandisci","map.zoom_out":"Riduci","map.fit":"Adatta la mappa","map.loading":"Caricamento mappa","map.unavailable":"Mappa non disponibile","map.static_hint":"Attiva la camera Dati mappa attuale per la mappa interattiva","map.delete_zone":"Elimina zona","map.edit_zone":"Ridimensiona la zona (frecce, Maiusc + frecce per spostarla)","map.max_zones":"Al massimo {n} zone","status.battery":"Batteria","status.progress":"Avanzamento","status.area":"Area","status.time":"Tempo","status.room":"Stanza","status.drying":"Asciugatura","status.last_run":"Ultima pulizia","status.offline":"Il robot non \xE8 raggiungibile","sheet.cleaning":"Pulizia","sheet.rooms":"Stanze","sheet.station":"Stazione","sheet.maintenance":"Manutenzione","sheet.settings":"Impostazioni","sheet.history":"Cronologia","sheet.remote":"Telecomando","remote.hint":"Tieni premuta una freccia per muovere il robot, lasciala per fermarlo.","remote.forward":"Avanti","remote.back":"Indietro","remote.left":"Ruota a sinistra","remote.right":"Ruota a destra","remote.stop":"Ferma","remote.fast":"Veloce","sheet.close":"Chiudi","group.mode":"Modalit\xE0","group.suction":"Aspirazione","group.mopping":"Lavaggio pavimenti","group.route":"Percorso","group.carpets":"Tappeti","group.station_status":"Stato","group.station_actions":"Azioni","group.mop_washing":"Lavaggio del rullo","group.drying":"Asciugatura","group.emptying":"Svuotamento e acqua","group.obstacles":"Ostacoli e AI","group.charging":"Ricarica","group.dnd":"Non disturbare","group.voice":"Voce e luci","group.map":"Mappa","group.system":"Sistema","group.other":"Altro","group.diagnostics":"Diagnostica","group.consumables":"Materiali di consumo","group.totals":"Totali","group.order":"Ordine di pulizia","group.room_settings":"Impostazioni della stanza","group.shortcuts":"Scorciatoie","group.schedule":"Programmazione","group.runs":"Pulizie recenti","group.obstacle_photos":"Ostacoli","consumable.main_brush":"Spazzola principale","consumable.side_brush":"Spazzola laterale","consumable.filter":"Filtro","consumable.mop_pad":"Rullo lavante","consumable.sensor_dirty":"Sensori","consumable.wheel_dirty":"Ruota","consumable.water_outlet_filter_dirty":"Filtro uscita acqua","consumable.onboard_dirty_water_tank":"Serbatoio acqua sporca a bordo","consumable.reset":"Azzera","consumable.reset_name":"Azzera {name}","consumable.confirm":"Azzerare {name}?","consumable.left":"{h} rimanenti","maint.all_good":"Tutto in ordine","maint.replace_one":"Da sostituire: {name}","maint.due_many":"{n} pezzi da sostituire presto","maint.next":"Il prossimo: {name}","maint.hours":"{n} h","maint.days":"circa {n} giorni","rooms.customize":"Impostazioni per stanza","rooms.customize_off":"Attiva le impostazioni per stanza per scegliere modalit\xE0, aspirazione e acqua di ogni stanza.","rooms.hidden":"Nascosta","rooms.order":"Ordine","rooms.none":"Nessuna stanza in questa mappa","history.empty":"Ancora nessuna pulizia","history.completed":"Completata","history.interrupted":"Interrotta","history.show_map":"Mostra la mappa","history.hide_map":"Nascondi la mappa","common.cancel":"Annulla","common.confirm":"Conferma","common.on":"Acceso","common.off":"Spento","common.none":"Nessuno","common.read_only":"Sola lettura","common.more_info":"Altre informazioni","error.no_device":"Scegli il robot nell'editor della card","error.not_found":"Nessun robot Dreame trovato per questo dispositivo","error.service":"Azione non riuscita: {msg}","editor.device_id":"Robot","editor.name":"Nome","editor.icon":"Icona","editor.color":"Colore","editor.modes":"Modalit\xE0 di pulizia","editor.default_mode":"Modalit\xE0 iniziale","editor.rotate":"Rotazione aggiuntiva della mappa","editor.map_height":"Altezza della mappa (px, 0 = automatica)","editor.show_path":"Mostra il percorso di pulizia","editor.show_restrictions":"Mostra zone vietate e muri virtuali","editor.show_room_labels":"Mostra i nomi delle stanze","editor.show_furniture":"Mostra mobili e tappeti","editor.show_obstacles":"Mostra gli ostacoli","editor.setting":"Impostazione","editor.station_actions":"Pulsanti","editor.station_actions_helper":"Se non ne scegli nessuno, compaiono i primi quattro che il robot ha.","group.about":"Informazioni","about.version":"Versione della card","about.debug":"Info di debug per una segnalazione","about.download":"Scarica","about.copy":"Copia","about.copied":"Info di debug copiate","about.report":"Segnala un problema","about.debug_note":"Le info di debug elencano entit\xE0, stati e impostazioni del robot, senza token, indirizzi IP e MAC, email o numeri di serie. Contengono i nomi delle stanze e la loro posizione sulla mappa: controllale prima di allegarle a una segnalazione.","obstacle.unknown":"Ostacolo","obstacle.confidence":"Affidabilit\xE0 {n}%","obstacle.ignored":"Ignorato, il robot ci passa sopra","editor.hide":"Sezioni nascoste","editor.map_options":"Mappa","editor.section.header":"Intestazione","editor.section.alerts":"Avvisi","editor.section.status":"Stato","editor.section.map":"Mappa","editor.section.modes":"Selettore modalit\xE0","editor.section.quick":"Impostazioni rapide","editor.section.actions":"Pulsanti","editor.section.menu":"Menu"},A3={"mode.all":"Ganzes Zuhause","mode.rooms":"R\xE4ume","mode.zone":"Zone","mode.spot":"Punkt","mode.goto":"Hinfahren","hint.all":"Reinigt alle R\xE4ume mit den aktuellen Einstellungen","hint.rooms":"Tippe die R\xE4ume in der gew\xFCnschten Reihenfolge an","hint.zone":"Ziehe auf der Karte, um eine Zone zu zeichnen","hint.zone_edit":"Ziehe eine Zone, um sie zu verschieben, oder ihre Ecke, um die Gr\xF6\xDFe zu \xE4ndern","hint.spot":"Tippe auf die Stelle, die gereinigt werden soll","hint.goto":"Tippe auf das Ziel des Roboters","action.start":"Starten","action.pause":"Pausieren","action.resume":"Fortsetzen","action.stop":"Stoppen","action.dock":"Zur Station","action.locate":"Orten","action.clean_rooms":"{n} R\xE4ume reinigen","action.clean_room":"1 Raum reinigen","action.clean_zones":"{n} Zonen reinigen","action.clean_zone":"1 Zone reinigen","action.clean_spot":"Stelle reinigen","action.go_here":"Hierhin fahren","action.clear":"Auswahl aufheben","action.passes":"Durchg\xE4nge","map.zoom_in":"Vergr\xF6\xDFern","map.zoom_out":"Verkleinern","map.fit":"Karte einpassen","map.loading":"Karte wird geladen","map.unavailable":"Karte nicht verf\xFCgbar","map.static_hint":"Aktiviere die Kamera \u201EAktuelle Kartendaten\u201C f\xFCr die interaktive Karte","map.delete_zone":"Zone l\xF6schen","map.edit_zone":"Zonengr\xF6\xDFe \xE4ndern (Pfeiltasten, Umschalt + Pfeiltasten zum Verschieben)","map.max_zones":"H\xF6chstens {n} Zonen","status.battery":"Akku","status.progress":"Fortschritt","status.area":"Fl\xE4che","status.time":"Dauer","status.room":"Raum","status.drying":"Trocknung","status.last_run":"Letzte Reinigung","status.offline":"Der Roboter ist offline","sheet.cleaning":"Reinigung","sheet.rooms":"R\xE4ume","sheet.station":"Station","sheet.maintenance":"Wartung","sheet.settings":"Einstellungen","sheet.history":"Verlauf","sheet.remote":"Fernsteuerung","remote.hint":"Halte einen Pfeil gedr\xFCckt, um den Roboter zu bewegen, und lass ihn los, um ihn anzuhalten.","remote.forward":"Vorw\xE4rts","remote.back":"R\xFCckw\xE4rts","remote.left":"Nach links drehen","remote.right":"Nach rechts drehen","remote.stop":"Anhalten","remote.fast":"Schnell","sheet.close":"Schlie\xDFen","group.mode":"Modus","group.suction":"Saugen","group.mopping":"Wischen","group.route":"Route","group.carpets":"Teppiche","group.station_status":"Status","group.station_actions":"Aktionen","group.mop_washing":"Moppw\xE4sche","group.drying":"Trocknung","group.emptying":"Entleerung und Wasser","group.obstacles":"Hindernisse und KI","group.charging":"Laden","group.dnd":"Nicht st\xF6ren","group.voice":"Stimme und Licht","group.map":"Karte","group.system":"System","group.other":"Sonstiges","group.diagnostics":"Diagnose","group.consumables":"Verbrauchsteile","group.totals":"Gesamt","group.order":"Reinigungsreihenfolge","group.room_settings":"Raumeinstellungen","group.shortcuts":"Kurzbefehle","group.schedule":"Zeitplan","group.runs":"Letzte Reinigungen","group.obstacle_photos":"Hindernisse","consumable.main_brush":"Hauptb\xFCrste","consumable.side_brush":"Seitenb\xFCrste","consumable.filter":"Filter","consumable.mop_pad":"Wischwalze","consumable.sensor_dirty":"Sensoren","consumable.wheel_dirty":"Rad","consumable.water_outlet_filter_dirty":"Wasserauslassfilter","consumable.onboard_dirty_water_tank":"Interner Schmutzwassertank","consumable.reset":"Zur\xFCcksetzen","consumable.reset_name":"{name} zur\xFCcksetzen","consumable.confirm":"{name} zur\xFCcksetzen?","consumable.left":"noch {h}","maint.all_good":"Alles in Ordnung","maint.replace_one":"Bald ersetzen: {name}","maint.due_many":"{n} Teile bald ersetzen","maint.next":"Als N\xE4chstes: {name}","maint.hours":"{n} h","maint.days":"etwa {n} Tage","rooms.customize":"Einstellungen pro Raum","rooms.customize_off":"Aktiviere die Einstellungen pro Raum, um Modus, Saugkraft und Wassermenge f\xFCr jeden Raum festzulegen.","rooms.hidden":"Ausgeblendet","rooms.order":"Reihenfolge","rooms.none":"Keine R\xE4ume auf dieser Karte","history.empty":"Noch keine Reinigungen","history.completed":"Abgeschlossen","history.interrupted":"Unterbrochen","history.show_map":"Karte anzeigen","history.hide_map":"Karte ausblenden","common.cancel":"Abbrechen","common.confirm":"Best\xE4tigen","common.on":"An","common.off":"Aus","common.none":"Keine","common.read_only":"Schreibgesch\xFCtzt","common.more_info":"Weitere Informationen","error.no_device":"W\xE4hle deinen Roboter im Karteneditor aus","error.not_found":"Kein Dreame-Roboter f\xFCr dieses Ger\xE4t gefunden","error.service":"Aktion fehlgeschlagen: {msg}","editor.device_id":"Roboter","editor.name":"Name","editor.icon":"Symbol","editor.color":"Farbe","editor.modes":"Reinigungsmodi","editor.default_mode":"Standardmodus","editor.rotate":"Zus\xE4tzliche Kartendrehung","editor.map_height":"Kartenh\xF6he (px, 0 = automatisch)","editor.show_path":"Reinigungsweg anzeigen","editor.show_restrictions":"Sperrzonen und virtuelle W\xE4nde anzeigen","editor.show_room_labels":"Raumnamen anzeigen","editor.show_furniture":"M\xF6bel und Teppiche anzeigen","editor.show_obstacles":"Hindernisse anzeigen","editor.setting":"Einstellung","editor.station_actions":"Schaltfl\xE4chen","editor.station_actions_helper":"Ohne Auswahl werden die ersten vier angezeigt, die der Roboter hat.","group.about":"Info","about.version":"Version der Karte","about.debug":"Debug-Infos","about.download":"Herunterladen","about.copy":"Kopieren","about.copied":"Debug-Infos kopiert","about.report":"Problem melden","about.debug_note":"Die Debug-Infos listen Entit\xE4ten, Zust\xE4nde und Einstellungen des Roboters auf, ohne Tokens, IP- und MAC-Adressen, E-Mail-Adressen oder Seriennummern. Sie enthalten die Raumnamen und ihre Position auf der Karte: Pr\xFCfe sie, bevor du sie an einen Bericht anh\xE4ngst.","obstacle.unknown":"Hindernis","obstacle.confidence":"{n} % Sicherheit","obstacle.ignored":"Ignoriert, der Roboter f\xE4hrt dar\xFCber","editor.hide":"Ausgeblendete Bereiche","editor.map_options":"Karte","editor.section.header":"Kopfzeile","editor.section.alerts":"Warnungen","editor.section.status":"Statusanzeigen","editor.section.map":"Karte","editor.section.modes":"Modusauswahl","editor.section.quick":"Schnelleinstellungen","editor.section.actions":"Schaltfl\xE4chen","editor.section.menu":"Men\xFC"},n3={"mode.all":"Toute la maison","mode.rooms":"Pi\xE8ces","mode.zone":"Zone","mode.spot":"Point","mode.goto":"Aller \xE0","hint.all":"Nettoie toutes les pi\xE8ces avec les r\xE9glages actuels","hint.rooms":"Touchez les pi\xE8ces \xE0 nettoyer, dans l'ordre","hint.zone":"Faites glisser sur la carte pour dessiner une zone","hint.zone_edit":"Faites glisser une zone pour la d\xE9placer, son coin pour la redimensionner","hint.spot":"Touchez le point \xE0 nettoyer","hint.goto":"Touchez l'endroit o\xF9 le robot doit aller","action.start":"D\xE9marrer","action.pause":"Pause","action.resume":"Reprendre","action.stop":"Arr\xEAter","action.dock":"Base","action.locate":"Localiser","action.clean_rooms":"Nettoyer {n} pi\xE8ces","action.clean_room":"Nettoyer 1 pi\xE8ce","action.clean_zones":"Nettoyer {n} zones","action.clean_zone":"Nettoyer 1 zone","action.clean_spot":"Nettoyer ici","action.go_here":"Aller ici","action.clear":"Effacer la s\xE9lection","action.passes":"Passages","map.zoom_in":"Zoom avant","map.zoom_out":"Zoom arri\xE8re","map.fit":"Ajuster la carte","map.loading":"Chargement de la carte","map.unavailable":"Carte non disponible","map.static_hint":"Activez la cam\xE9ra \xAB\xA0Donn\xE9es de la carte actuelle\xA0\xBB pour la carte interactive","map.delete_zone":"Supprimer la zone","map.edit_zone":"Redimensionner la zone (fl\xE8ches, Maj + fl\xE8ches pour la d\xE9placer)","map.max_zones":"{n} zones au maximum","status.battery":"Batterie","status.progress":"Progression","status.area":"Surface","status.time":"Dur\xE9e","status.room":"Pi\xE8ce","status.drying":"S\xE9chage","status.last_run":"Dernier nettoyage","status.offline":"Le robot est hors ligne","sheet.cleaning":"Nettoyage","sheet.rooms":"Pi\xE8ces","sheet.station":"Station","sheet.maintenance":"Entretien","sheet.settings":"Param\xE8tres","sheet.history":"Historique","sheet.remote":"T\xE9l\xE9commande","remote.hint":"Maintenez une fl\xE8che pour d\xE9placer le robot, rel\xE2chez-la pour l'arr\xEAter.","remote.forward":"Avancer","remote.back":"Reculer","remote.left":"Tourner \xE0 gauche","remote.right":"Tourner \xE0 droite","remote.stop":"Arr\xEAter","remote.fast":"Rapide","sheet.close":"Fermer","group.mode":"Mode","group.suction":"Aspiration","group.mopping":"Lavage des sols","group.route":"Itin\xE9raire","group.carpets":"Tapis","group.station_status":"\xC9tat","group.station_actions":"Actions","group.mop_washing":"Lavage de la serpilli\xE8re","group.drying":"S\xE9chage","group.emptying":"Vidage et eau","group.obstacles":"Obstacles et IA","group.charging":"Recharge","group.dnd":"Ne pas d\xE9ranger","group.voice":"Voix et lumi\xE8res","group.map":"Carte","group.system":"Syst\xE8me","group.other":"Autres","group.diagnostics":"Diagnostic","group.consumables":"Consommables","group.totals":"Totaux","group.order":"Ordre de nettoyage","group.room_settings":"R\xE9glages de la pi\xE8ce","group.shortcuts":"Raccourcis","group.schedule":"Programmation","group.runs":"Nettoyages r\xE9cents","group.obstacle_photos":"Obstacles","consumable.main_brush":"Brosse principale","consumable.side_brush":"Brosse lat\xE9rale","consumable.filter":"Filtre","consumable.mop_pad":"Rouleau serpilli\xE8re","consumable.sensor_dirty":"Capteurs","consumable.wheel_dirty":"Roue","consumable.water_outlet_filter_dirty":"Filtre de sortie d'eau","consumable.onboard_dirty_water_tank":"R\xE9servoir d'eau sale embarqu\xE9","consumable.reset":"R\xE9initialiser","consumable.reset_name":"R\xE9initialiser\xA0: {name}","consumable.confirm":"R\xE9initialiser\xA0: {name}\xA0?","consumable.left":"encore {h}","maint.all_good":"Tout est en ordre","maint.replace_one":"\xC0 remplacer bient\xF4t\xA0: {name}","maint.due_many":"{n} \xE9l\xE9ments \xE0 remplacer bient\xF4t","maint.next":"\xC0 suivre\xA0: {name}","maint.hours":"{n} h","maint.days":"environ {n} jours","rooms.customize":"R\xE9glages par pi\xE8ce","rooms.customize_off":"Activez les r\xE9glages par pi\xE8ce pour choisir le mode, l'aspiration et l'eau de chaque pi\xE8ce.","rooms.hidden":"Masqu\xE9e","rooms.order":"Ordre","rooms.none":"Aucune pi\xE8ce sur cette carte","history.empty":"Aucun nettoyage pour l'instant","history.completed":"Termin\xE9","history.interrupted":"Interrompu","history.show_map":"Afficher la carte","history.hide_map":"Masquer la carte","common.cancel":"Annuler","common.confirm":"Confirmer","common.on":"Activ\xE9","common.off":"D\xE9sactiv\xE9","common.none":"Aucun","common.read_only":"Lecture seule","common.more_info":"Plus d'informations","error.no_device":"Choisissez votre robot dans l'\xE9diteur de la carte","error.not_found":"Aucun robot Dreame trouv\xE9 pour cet appareil","error.service":"\xC9chec de l'action\xA0: {msg}","editor.device_id":"Robot","editor.name":"Nom","editor.icon":"Ic\xF4ne","editor.color":"Couleur","editor.modes":"Modes de nettoyage","editor.default_mode":"Mode par d\xE9faut","editor.rotate":"Rotation suppl\xE9mentaire de la carte","editor.map_height":"Hauteur de la carte (px, 0 = automatique)","editor.show_path":"Afficher le trajet de nettoyage","editor.show_restrictions":"Afficher les zones interdites et les murs virtuels","editor.show_room_labels":"Afficher le nom des pi\xE8ces","editor.show_furniture":"Afficher les meubles et les tapis","editor.show_obstacles":"Afficher les obstacles","editor.setting":"R\xE9glage","editor.station_actions":"Boutons","editor.station_actions_helper":"Sans s\xE9lection, les quatre premiers dont dispose le robot sont affich\xE9s.","group.about":"\xC0 propos","about.version":"Version de la carte","about.debug":"Infos de d\xE9bogage","about.download":"T\xE9l\xE9charger","about.copy":"Copier","about.copied":"Infos de d\xE9bogage copi\xE9es","about.report":"Signaler un probl\xE8me","about.debug_note":"Les infos de d\xE9bogage listent les entit\xE9s, \xE9tats et r\xE9glages du robot, sans jetons, adresses IP et MAC, e-mails ni num\xE9ros de s\xE9rie. Elles contiennent le nom des pi\xE8ces et leur position sur la carte\xA0: v\xE9rifiez-les avant de les joindre \xE0 un rapport.","obstacle.unknown":"Obstacle","obstacle.confidence":"Fiabilit\xE9 {n}\xA0%","obstacle.ignored":"Ignor\xE9, le robot passe dessus","editor.hide":"Sections masqu\xE9es","editor.map_options":"Carte","editor.section.header":"En-t\xEAte","editor.section.alerts":"Alertes","editor.section.status":"Indicateurs d'\xE9tat","editor.section.map":"Carte","editor.section.modes":"S\xE9lecteur de mode","editor.section.quick":"R\xE9glages rapides","editor.section.actions":"Boutons","editor.section.menu":"Menu"},d3={"mode.all":"Toda la casa","mode.rooms":"Habitaciones","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Ir a","hint.all":"Limpia todas las habitaciones con los ajustes actuales","hint.rooms":"Toca las habitaciones que quieres limpiar, en orden","hint.zone":"Arrastra en el mapa para dibujar una zona","hint.zone_edit":"Arrastra una zona para moverla, o su esquina para cambiar su tama\xF1o","hint.spot":"Toca el punto que quieres limpiar","hint.goto":"Toca a d\xF3nde debe ir el robot","action.start":"Iniciar","action.pause":"Pausar","action.resume":"Reanudar","action.stop":"Detener","action.dock":"Base","action.locate":"Localizar","action.clean_rooms":"Limpiar {n} cuartos","action.clean_room":"Limpiar 1 cuarto","action.clean_zones":"Limpiar {n} zonas","action.clean_zone":"Limpiar 1 zona","action.clean_spot":"Limpiar aqu\xED","action.go_here":"Ir aqu\xED","action.clear":"Borrar selecci\xF3n","action.passes":"Pasadas","map.zoom_in":"Acercar","map.zoom_out":"Alejar","map.fit":"Ajustar el mapa","map.loading":"Cargando el mapa","map.unavailable":"Mapa no disponible","map.static_hint":"Activa la c\xE1mara \xABDatos del mapa actual\xBB para el mapa interactivo","map.delete_zone":"Eliminar zona","map.edit_zone":"Cambiar el tama\xF1o de la zona (flechas, May\xFAs + flechas para moverla)","map.max_zones":"Como m\xE1ximo {n} zonas","status.battery":"Bater\xEDa","status.progress":"Progreso","status.area":"\xC1rea","status.time":"Tiempo","status.room":"Habitaci\xF3n","status.drying":"Secado","status.last_run":"\xDAltima limpieza","status.offline":"El robot est\xE1 sin conexi\xF3n","sheet.cleaning":"Limpieza","sheet.rooms":"Habitaciones","sheet.station":"Estaci\xF3n","sheet.maintenance":"Mantenimiento","sheet.settings":"Ajustes","sheet.history":"Historial","sheet.remote":"Control remoto","remote.hint":"Mant\xE9n pulsada una flecha para mover el robot y su\xE9ltala para detenerlo.","remote.forward":"Adelante","remote.back":"Atr\xE1s","remote.left":"Girar a la izquierda","remote.right":"Girar a la derecha","remote.stop":"Detener","remote.fast":"R\xE1pido","sheet.close":"Cerrar","group.mode":"Modo","group.suction":"Aspiraci\xF3n","group.mopping":"Fregado","group.route":"Ruta","group.carpets":"Alfombras","group.station_status":"Estado","group.station_actions":"Acciones","group.mop_washing":"Lavado de la mopa","group.drying":"Secado","group.emptying":"Vaciado y agua","group.obstacles":"Obst\xE1culos e IA","group.charging":"Carga","group.dnd":"No molestar","group.voice":"Voz y luces","group.map":"Mapa","group.system":"Sistema","group.other":"Otros","group.diagnostics":"Diagn\xF3stico","group.consumables":"Consumibles","group.totals":"Totales","group.order":"Orden de limpieza","group.room_settings":"Ajustes de la habitaci\xF3n","group.shortcuts":"Atajos","group.schedule":"Programaci\xF3n","group.runs":"Limpiezas recientes","group.obstacle_photos":"Obst\xE1culos","consumable.main_brush":"Cepillo principal","consumable.side_brush":"Cepillo lateral","consumable.filter":"Filtro","consumable.mop_pad":"Rodillo de fregado","consumable.sensor_dirty":"Sensores","consumable.wheel_dirty":"Rueda","consumable.water_outlet_filter_dirty":"Filtro de salida de agua","consumable.onboard_dirty_water_tank":"Dep\xF3sito interno de agua sucia","consumable.reset":"Restablecer","consumable.reset_name":"Restablecer {name}","consumable.confirm":"\xBFRestablecer {name}?","consumable.left":"quedan {h}","maint.all_good":"Todo en orden","maint.replace_one":"Cambiar pronto: {name}","maint.due_many":"{n} piezas por cambiar pronto","maint.next":"Siguiente: {name}","maint.hours":"{n} h","maint.days":"unos {n} d\xEDas","rooms.customize":"Ajustes por habitaci\xF3n","rooms.customize_off":"Activa los ajustes por habitaci\xF3n para elegir el modo, la succi\xF3n y el agua de cada habitaci\xF3n.","rooms.hidden":"Oculta","rooms.order":"Orden","rooms.none":"No hay habitaciones en este mapa","history.empty":"Todav\xEDa no hay limpiezas","history.completed":"Completada","history.interrupted":"Interrumpida","history.show_map":"Mostrar el mapa","history.hide_map":"Ocultar el mapa","common.cancel":"Cancelar","common.confirm":"Confirmar","common.on":"Activado","common.off":"Desactivado","common.none":"Ninguno","common.read_only":"Solo lectura","common.more_info":"M\xE1s informaci\xF3n","error.no_device":"Elige tu robot en el editor de la tarjeta","error.not_found":"No se encontr\xF3 ning\xFAn robot Dreame para este dispositivo","error.service":"La acci\xF3n ha fallado: {msg}","editor.device_id":"Robot","editor.name":"Nombre","editor.icon":"Icono","editor.color":"Color","editor.modes":"Modos de limpieza","editor.default_mode":"Modo predeterminado","editor.rotate":"Rotaci\xF3n adicional del mapa","editor.map_height":"Altura del mapa (px, 0 = autom\xE1tica)","editor.show_path":"Mostrar el recorrido de limpieza","editor.show_restrictions":"Mostrar zonas prohibidas y paredes virtuales","editor.show_room_labels":"Mostrar los nombres de las habitaciones","editor.show_furniture":"Mostrar muebles y alfombras","editor.show_obstacles":"Mostrar obst\xE1culos","editor.setting":"Ajuste","editor.station_actions":"Botones","editor.station_actions_helper":"Sin selecci\xF3n, se muestran los cuatro primeros que tiene el robot.","group.about":"Acerca de","about.version":"Versi\xF3n de la tarjeta","about.debug":"Datos de depuraci\xF3n","about.download":"Descargar","about.copy":"Copiar","about.copied":"Informaci\xF3n de depuraci\xF3n copiada","about.report":"Informar de un problema","about.debug_note":"La informaci\xF3n de depuraci\xF3n incluye las entidades, los estados y los ajustes del robot, sin tokens, direcciones IP y MAC, correos electr\xF3nicos ni n\xFAmeros de serie. Incluye los nombres de las habitaciones y su posici\xF3n en el mapa: rev\xEDsala antes de adjuntarla a un informe.","obstacle.unknown":"Obst\xE1culo","obstacle.confidence":"Confianza del {n}%","obstacle.ignored":"Ignorado, el robot pasa por encima","editor.hide":"Secciones ocultas","editor.map_options":"Mapa","editor.section.header":"Encabezado","editor.section.alerts":"Alertas","editor.section.status":"Indicadores de estado","editor.section.map":"Mapa","editor.section.modes":"Selector de modo","editor.section.quick":"Ajustes r\xE1pidos","editor.section.actions":"Botones","editor.section.menu":"Men\xFA"},e5={en:s2,it:a3,de:A3,fr:n3,es:d3};function r5(L){return L?.locale?.language||L?.language||"en"}function v2(L,V){return r5(L).split("-")[0]==="de"?V:V.toLowerCase()}function Z(L,V,C){let H=r5(L),r=(e5[H]||e5[H.split("-")[0]]||s2)[V]??s2[V]??V;if(C)for(let[M,t]of Object.entries(C))r=r.replace(`{${M}}`,String(t));return r}var u="dreame_vacuum",p3=/_room_(\d+)_/,m3=new Set(["unavailable","unknown",""]),O=new Set(["cleaning","returning","paused"]);function E1(L){let V=L?.attributes.selected_map_id??L?.attributes.selected_map;return V==null||V===""?void 0:String(V)}function s(L){return!!L&&!m3.has(L.state)}function C1(L){return L.charAt(0).toUpperCase()+L.slice(1).replace(/_/g," ")}function T(L){if(!s(L)||L.attributes.restored)return!1;let V=L.attributes.options;return!(Array.isArray(V)&&(V.length===0||V.length===1&&V[0]==="unavailable"))}function x2(L,V,C){let H=L.states[V],e=L.states[C],r=M=>M?(M.attributes.restored?1:0)+(s(M)?2:0):0;return r(H)>r(e)}function l3(L,V){if(V.device_id)return V.device_id;if(V.entity)return L.entities?.[V.entity]?.device_id??void 0}function H1(L,V){let C=l3(L,V),H=C?L.devices?.[C]:void 0,e={deviceId:C,deviceName:H?.name_by_user||H?.name||"",global:new Map,rooms:new Map,all:[]};if(!C)return V.entity&&(e.vacuum=V.entity),e;for(let r of Object.values(L.entities||{})){if(r.device_id!==C)continue;let M=r.entity_id;e.all.push(M);let t=M.split(".")[0],i=r.translation_key||(t==="vacuum"?"vacuum":void 0);if(t==="vacuum"){(!e.vacuum||x2(L,M,e.vacuum))&&(e.vacuum=M);continue}if(!i)continue;let a=`${t}.${i}`,A=t!=="camera"?p3.exec(M):null;if(A){let d=Number(A[1]),l=e.rooms.get(d);l||e.rooms.set(d,l=new Map),(!l.has(a)||x2(L,M,l.get(a)))&&l.set(a,M)}else(!e.global.has(a)||x2(L,M,e.global.get(a)))&&e.global.set(a,M)}return!e.vacuum&&V.entity&&(e.vacuum=V.entity),e.all.sort(),e}function M5(L){return Object.values(L.entities||{}).find(C=>C.platform===u&&C.entity_id.startsWith("vacuum.")&&C.device_id)?.device_id??void 0}function t5(L){let V=/github\.com\/[^/]+\/dreame-vacuum(?:[/?#]|$)/i,H=Object.values(L.states).find(e=>e.entity_id.startsWith("update.")&&(String(e.attributes.entity_picture??"").includes(`/${u}/icon`)||V.test(String(e.attributes.release_url??""))))?.attributes.installed_version;return typeof H=="string"?H:void 0}function V1(L,V,C){if(!L)return"";let H=String(L.attributes.friendly_name??L.entity_id),e=V.trim();return e&&H.startsWith(e)&&(H=H.slice(e.length).trim()),C&&H.endsWith(C)&&(H=H.slice(0,-C.length).trim()),H||(H=String(L.attributes.friendly_name??L.entity_id)),H.charAt(0).toUpperCase()+H.slice(1)}function L1(L,V,C){let H=(V.vacuum?L.states[V.vacuum]?.attributes:void 0)??{},e=H.rooms,r;return e&&typeof e=="object"&&!Array.isArray(e)?r=e[H.selected_map]??Object.values(e)[0]:Array.isArray(e)&&(r=e),!r?.length&&C&&(r=C),(r??[]).filter(M=>Number.isFinite(Number(M.id))).map(M=>{let t=Number(M.id),i=V.rooms.get(t)?.get("select.visibility");return{id:t,name:String(M.name??`#${t}`),icon:M.icon,hidden:i?L.states[i]?.state==="hidden":!1}})}function R(L,V,C){if(L.kind==="vector")return[(V+32768)/10,6554-(C+32768)/10];let[H,e,r,M,t,i]=L.affine;return[H*V+e*C+r,M*V+t*C+i]}function e1(L,V,C){if(L.kind==="vector")return[Math.round(V*10-32768),Math.round((6554-C)*10-32768)];let[H,e,r,M,t,i]=L.affine,a=H*t-e*M;if(!a)return[0,0];let A=V-r,d=C-i;return[Math.round((t*A-e*d)/a),Math.round((H*d-M*A)/a)]}function u2(L,V){return[[V[0],V[1]],[V[2],V[1]],[V[2],V[3]],[V[0],V[3]]].flatMap(([H,e])=>R(L,H,e))}function Z2(L,V,C){let H=e1(L,V[0],V[1]),e=e1(L,C[0],C[1]);return[Math.min(H[0],e[0]),Math.min(H[1],e[1]),Math.max(H[0],e[0]),Math.max(H[1],e[1])]}function S2(L,V,C=0){let H=(M,t)=>Math.abs(t-M)>=C?t:M+(t>=M?C:-C),e=H(L[0],V[0]),r=H(L[1],V[1]);return[Math.min(L[0],e),Math.min(L[1],r),Math.max(L[0],e),Math.max(L[1],r)]}function i5(L,V){for(let C=L.length-1;C>=0;C--){let H=L[C];if(V[0]>=H[0]&&V[0]<=H[2]&&V[1]>=H[1]&&V[1]<=H[3])return C}return-1}function s3(L){if(!Array.isArray(L)||L.length<3)return;let[V,C,H]=L,e=[[V.vacuum.x,V.vacuum.y,1],[C.vacuum.x,C.vacuum.y,1],[H.vacuum.x,H.vacuum.y,1]],r=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]),M=r(e);if(!M)return;let t=m=>[0,1,2].map(v=>r(e.map((x,S)=>x.map((b,D)=>D===v?m[S]:b)))/M),[i,a,A]=t([V.map.x,C.map.x,H.map.x]),[d,l,p]=t([V.map.y,C.map.y,H.map.y]);return[i,a,A,d,l,p]}function v3(L,V){let C=[137,80,78,71,13,10,26,10];for(let r=0;r<8;r++)if(L[r]!==C[r])throw new Error("Not a PNG image");let H=new DataView(L.buffer,L.byteOffset,L.byteLength),e=8;for(;e+8<=L.length;){let r=H.getUint32(e),M=String.fromCharCode(...L.subarray(e+4,e+8)),t=L.subarray(e+8,e+8+r);if(e+=12+r,M==="IEND")break;if(M!=="zTXt"&&M!=="tEXt")continue;let i=t.indexOf(0);if(!(i<0||String.fromCharCode(...t.subarray(0,i))!==V))return M==="zTXt"?{data:t.subarray(i+2),compressed:!0}:{data:t.subarray(i+1),compressed:!1}}}async function x3(L){let V=new Blob([L]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(V).arrayBuffer())}async function o5(L){let V=v3(L,"ValetudoMap");if(!V)throw new Error("No ValetudoMap data in the image");let C=V.compressed?await x3(V.data):V.data;return u3(JSON.parse(new TextDecoder().decode(C)))}function c3(L){let V=[],C=L.compressedPixels;if(Array.isArray(C)&&C.length){for(let r=0;r+2<C.length;r+=3)C[r+2]>0&&V.push([C[r],C[r+1],C[r+2]]);return V}let H=L.pixels;if(!Array.isArray(H))return V;let e=[];for(let r=0;r+1<H.length;r+=2)e.push([H[r],H[r+1]]);e.sort((r,M)=>r[1]-M[1]||r[0]-M[0]);for(let[r,M]of e){let t=V[V.length-1];t&&t[1]===M&&t[0]+t[2]===r?t[2]++:t&&t[1]===M&&r<t[0]+t[2]||V.push([r,M,1])}return V}function c2(L){let V=[...L].sort((e,r)=>e[1]-r[1]||e[0]-r[0]),C=new Map,H=[];for(let[e,r,M]of V){let t=`${e}:${M}`,i=C.get(t);if(i&&i.y+i.h===r)i.h++;else{let a={x:e,y:r,n:M,h:1};C.set(t,a),H.push(a)}}return H.map(e=>`M${e.x} ${e.y}h${e.n}v${e.h}h${-e.n}z`).join("")}function u3(L){if(!L||!Array.isArray(L.layers))throw new Error("Invalid map data");let V=Number(L.pixelSize)||5,C={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},H=(p,m)=>{C.minX=Math.min(C.minX,p),C.minY=Math.min(C.minY,m),C.maxX=Math.max(C.maxX,p),C.maxY=Math.max(C.maxY,m)},e="",r="",M=[];for(let p of L.layers){let m=c3(p);if(m.length){for(let[v,x,S]of m)H(v*V,x*V),H((v+S)*V,(x+1)*V);if(p.type==="floor")e+=c2(m);else if(p.type==="wall")r+=c2(m);else if(p.type==="segment"){let v=Number(p.metaData?.segmentId);if(!Number.isFinite(v))continue;let x=new Map,S=0,b=0,D=0,V2=1/0,w1=1/0,L2=-1/0,k1=-1/0;for(let[j,k,P]of m){let n1=x.get(k);n1||x.set(k,n1=[]),n1.push([j,P]),S+=(j+P/2)*P,b+=(k+.5)*P,D+=P,V2=Math.min(V2,j),w1=Math.min(w1,k),L2=Math.max(L2,j+P),k1=Math.max(k1,k+1)}let _1=[S/D*V,b/D*V];if(!A5(x,_1[0]/V,_1[1]/V)){let j=Math.round((w1+k1)/2),k=S3(x,j);if(k){let[P,n1]=k.runs.reduce((E2,$2)=>$2[1]>E2[1]?$2:E2);_1=[(P+n1/2)*V,(k.y+.5)*V]}}M.push({id:v,name:p.metaData?.name??void 0,d:c2(m),rows:x,mid:_1,size:[(L2-V2)*V,(k1-w1)*V]})}}}let t=p=>p&&p.points?.length>=2?{x:p.points[0],y:p.points[1],angle:Number(p.metaData?.angle)||0}:void 0,i=Array.isArray(L.entities)?L.entities:[],a=t(i.find(p=>p.type==="robot_position")),A=t(i.find(p=>p.type==="charger_location"));a&&H(a.x,a.y),A&&H(A.x,A.y);let d=(p,m=0)=>i.filter(v=>v.type===p&&Array.isArray(v.points)&&v.points.length>=m).map(v=>v.points),l=d("path").map(Z3).filter(p=>p.length>=4);return Number.isFinite(C.minX)||Object.assign(C,{minX:0,minY:0,maxX:100,maxY:100}),M.sort((p,m)=>p.id-m.id),{kind:"vector",pixelSize:V,rotation:h3(360-(Number(L.metaData?.rotation)||0)),floor:e,walls:r,segments:M,robot:a,charger:A,paths:l,noGo:d("no_go_area",6),noMop:d("no_mop_area",6),virtualWalls:d("virtual_wall",4),activeZones:d("active_zone",6),bounds:C}}function Z3(L){let V=[];for(let C=0;C+1<L.length;C+=2){let H=L[C],e=L[C+1];!Number.isFinite(H)||!Number.isFinite(e)||V.length>=2&&V[V.length-2]===H&&V[V.length-1]===e||V.push(H,e)}return V}function a5(L){let V="";for(let C of L){let H=C.length&-2;if(!(H<4)){V+=`M${C[0]} ${C[1]}L`;for(let e=2;e<H;e+=2)V+=(e>2?" ":"")+`${C[e]} ${C[e+1]}`}}return V}function S3(L,V){let C;for(let[H,e]of L)(!C||Math.abs(H-V)<Math.abs(C.y-V))&&(C={y:H,runs:e});return C}function A5(L,V,C){return!!L.get(Math.floor(C))?.some(([e,r])=>V>=e&&V<e+r)}function n5(L,V,C){if(L.kind==="vector"){let M=V/L.pixelSize,t=C/L.pixelSize;return L.segments.find(i=>A5(i.rows,M,t))?.id}let[H,e]=e1(L,V,C),r=L.rooms.filter(M=>H>=M.box[0]&&H<=M.box[2]&&e>=M.box[1]&&e<=M.box[3]);return r.sort((M,t)=>(M.box[2]-M.box[0])*(M.box[3]-M.box[1])-(t.box[2]-t.box[0])*(t.box[3]-t.box[1])),r[0]?.id}function h3(L){return(Math.round((Number(L)||0)/90)*90%360+360)%360}function d5(L,V,C,H){let e=s3(L.calibration_points);if(!e)return;let r={kind:"image",url:V,width:C,height:H,rotation:0,affine:e,rooms:[],bounds:{minX:0,minY:0,maxX:C,maxY:H}},M=L.rooms&&typeof L.rooms=="object"?Object.values(L.rooms):[];for(let i of M){let a=Number(i.room_id??i.id);if(!Number.isFinite(a)||![i.x0,i.y0,i.x1,i.y1].every(Number.isFinite))continue;let A=[Math.min(i.x0,i.x1),Math.min(i.y0,i.y1),Math.max(i.x0,i.x1),Math.max(i.y0,i.y1)],d=Number.isFinite(i.x)?i.x:(A[0]+A[2])/2,l=Number.isFinite(i.y)?i.y:(A[1]+A[3])/2;r.rooms.push({id:a,box:A,mid:R(r,d,l)})}let t=L.vacuum_position;if(t&&Number.isFinite(t.x)){let[i,a]=R(r,t.x,t.y);r.robot={x:i,y:a,angle:0}}return r}var y=L=>typeof L=="number"&&Number.isFinite(L)?L:Number(L);function p5(L,V,C,H,e){let r=e*Math.PI/180,M=Math.cos(r),t=Math.sin(r);return[[-C/2,-H/2],[C/2,-H/2],[C/2,H/2],[-C/2,H/2]].map(([i,a])=>[L+i*M-a*t,V+i*t+a*M])}function m5(L){return(Array.isArray(L?.furnitures)?L.furnitures:[]).map(C=>({x:y(C.x),y:y(C.y),w:y(C.width),h:y(C.height),angle:y(C.angle)||0,type:C.type?String(C.type):void 0})).filter(C=>[C.x,C.y,C.w,C.h].every(Number.isFinite)&&C.w>0&&C.h>0)}function l5(L){return(Array.isArray(L?.carpets)?L.carpets:[]).map(C=>[C.x0,C.y0,C.x1,C.y1,C.x2,C.y2,C.x3,C.y3].map(y)).filter(C=>C.every(Number.isFinite))}function s5(L){let V=L?.obstacles&&typeof L.obstacles=="object"?Object.entries(L.obstacles):[],C=Object.entries(L?.obstacle_picture??{});return V.map(([H,e])=>({id:H,x:y(e.x),y:y(e.y),type:e.type?String(e.type):void 0,room:e.room?String(e.room):void 0,possibility:Number.isFinite(y(e.possibility))?y(e.possibility):void 0,ignored:/ignored/i.test(String(e.ignore_status??""))&&!/not ignored/i.test(String(e.ignore_status??"")),picture:C.find(([r])=>r.split(":")[0].trim()===H)?.[1]})).filter(H=>Number.isFinite(H.x)&&Number.isFinite(H.y))}function g3(L,V){if(L.segments.length!==V.segments.length)return!1;for(let C=0;C<L.segments.length;C++)if(L.segments[C].id!==V.segments[C].id)return!1;return Math.abs(L.bounds.minX-V.bounds.minX)<100&&Math.abs(L.bounds.maxY-V.bounds.maxY)<100}var $1=class{constructor(V,C=2500,H=15e3,e=5e3){this.onChange=V;this.minInterval=C;this.fetchTimeout=H;this.retryDelay=e;this.loading=!1;this.keepPath=!1;this.inflight=!1;this.nextAllowed=0}update(V,C,H=C,e=!1){if(this.hass=V,this.keepPath=e,!C){this._cancelPending(),this.loadedKey=void 0,(this.map||this.error||this.loading)&&(this.map=void 0,this.error=void 0,this.loading=!1,this.onChange());return}let r=H||C;r===this.loadedKey||r===this.queued?.key||(this.queued={url:C,key:r},this.schedule())}dispose(){this._cancelPending(),this.loading=!1}_cancelPending(){this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0;let V=this.abort;this.abort=void 0,V?.abort(),this.inflight=!1}schedule(){if(this.inflight)return;this.timer!==void 0&&clearTimeout(this.timer);let V=Math.max(0,this.nextAllowed-Date.now());this.timer=setTimeout(()=>{this.timer=void 0,this.fetch()},V)}async fetch(){let V=this.queued,C=this.hass;if(!V||!C)return;this.queued=void 0,this.inflight=!0,this.nextAllowed=Date.now()+this.minInterval,this.map||(this.loading=!0,this.onChange());let H=new AbortController;this.abort=H;let e=setTimeout(()=>H.abort(),this.fetchTimeout);try{let{url:r}=V,t=!/[?&]token=/.test(r)&&C.fetchWithAuth?await C.fetchWithAuth(r,{signal:H.signal,cache:"no-store"}):await fetch(C.hassUrl?C.hassUrl(r):r,{credentials:"same-origin",cache:"no-store",signal:H.signal});if(!t.ok)throw new Error(`HTTP ${t.status}`);let i=await o5(new Uint8Array(await t.arrayBuffer()));if(this.abort!==H)return;!i.paths.length&&this.keepPath&&this.map?.paths.length&&g3(this.map,i)&&(i.paths=this.map.paths),this.map=i,this.loadedKey=V.key,this.error=void 0}catch(r){if(this.abort!==H)return;this.error=r?.name==="AbortError"?"Request timed out":r?.message??String(r),this.nextAllowed=Date.now()+this.retryDelay}finally{clearTimeout(e),this.abort===H&&(this.abort=void 0,this.loading=!1,this.inflight=!1,this.onChange(),this.queued&&this.schedule())}}};function U([L,V],C){switch((C%360+360)%360){case 90:return[-V,L];case 180:return[-L,-V];case 270:return[V,-L];default:return[L,V]}}function D1(L,V){let C=[U([L.minX,L.minY],V),U([L.maxX,L.minY],V),U([L.maxX,L.maxY],V),U([L.minX,L.maxY],V)];return{minX:Math.min(...C.map(H=>H[0])),minY:Math.min(...C.map(H=>H[1])),maxX:Math.max(...C.map(H=>H[0])),maxY:Math.max(...C.map(H=>H[1]))}}function v5(L,V,C,H=.04){let e=Math.max(1,L.maxX-L.minX),r=Math.max(1,L.maxY-L.minY),M=(L.minX+L.maxX)/2,t=(L.minY+L.maxY)/2,i=V>0&&C>0?V/C:e/r,a=e*(1+H*2),A=r*(1+H*2);return a/A>i?A=a/i:a=A*i,{x:M-a/2,y:t-A/2,w:a,h:A}}var r1=(L,V)=>V>0?V/L.w:1;function x5(L,V,C){let H=r1(L,V);return[(C[0]-L.x)*H,(C[1]-L.y)*H]}function h2(L,V,C){let H=r1(L,V);return[C[0]/H+L.x,C[1]/H+L.y]}function c1(L,V,C,H,e,r){let M=Math.min(r,Math.max(e,L.w/C)),t=M/L.w,i=h2(L,V,H);return{x:i[0]-(i[0]-L.x)*t,y:i[1]-(i[1]-L.y)*t,w:M,h:L.h*t}}function g2(L,V,C,H){let e=r1(L,V);return{...L,x:L.x-C/e,y:L.y-H/e}}function c5(L,V){let C=Math.min(V.maxX,Math.max(V.minX,L.x+L.w/2)),H=Math.min(V.maxY,Math.max(V.minY,L.y+L.h/2));return{...L,x:C-L.w/2,y:H-L.h/2}}function u5(L,V,C){if(!(V>0&&C>0))return L;let H=L.w*(C/V),e=L.y+L.h/2;return{...L,y:e-H/2,h:H}}var f2=["blue","green","amber","purple","cyan","deep-orange","pink","light-green","indigo","teal","lime","orange","light-blue","brown"],t1=L=>`var(--${f2[(Math.abs(L)-1+f2.length)%f2.length]}-color)`,f3=8,b3=6,z1=5,Z5=200,S5=100,O3=L=>L.replace(/[^a-z0-9:_-]/gi,""),M1=class extends h{constructor(){super();this._pointers=new Map;this._onDown=C=>{if(!this._view||!this.model||C.button>0||C.target.closest?.(".overlay-control"))return;C.currentTarget.setPointerCapture?.(C.pointerId);let H=this._local(C);if(this._pointers.set(C.pointerId,H),this._pointers.size===2){let[r,M]=[...this._pointers.values()];this._draft=void 0,this._gesture={kind:"pinch",start:H,last:[(r[0]+M[0])/2,(r[1]+M[1])/2],dist:Math.hypot(r[0]-M[0],r[1]-M[1]),moved:!0};return}if(this.mode==="zone"){let r=this._toMm(H),M=i5(this.zones,r);if(M>=0){this._gesture={kind:"move",start:H,last:H,moved:!1,index:M,origin:this.zones[M],grab:r};return}}let e=this.mode==="zone"&&this.zones.length<z1;this._gesture={kind:e?"draw":"tap",start:H,last:H,moved:!1}};this._onMove=C=>{let H=this._gesture;if(!H||!this._pointers.has(C.pointerId))return;let e=this._local(C);if(this._pointers.set(C.pointerId,e),H.kind==="pinch"&&this._pointers.size>=2){let[r,M]=[...this._pointers.values()],t=[(r[0]+M[0])/2,(r[1]+M[1])/2],i=Math.hypot(r[0]-M[0],r[1]-M[1]),a=g2(this._view,this._size[0],t[0]-H.last[0],t[1]-H.last[1]);H.dist&&i>0&&(a=c1(a,this._size[0],i/H.dist,t,...this._limits())),this._setView(a),H.last=t,H.dist=i,C.preventDefault();return}if(!(!H.moved&&Math.hypot(e[0]-H.start[0],e[1]-H.start[1])<b3)){if(H.moved=!0,H.kind==="move"&&H.origin&&H.grab&&H.index!==void 0){let r=this._toMm(e),M=r[0]-H.grab[0],t=r[1]-H.grab[1],i=H.origin;this._edit={index:H.index,zone:[i[0]+M,i[1]+t,i[2]+M,i[3]+t]}}else if(H.kind==="resize"&&H.fixed&&H.index!==void 0)this._edit={index:H.index,zone:S2(H.fixed,this._toMm(e),Z5)};else if(H.kind==="draw")this._draft=[this._toContent(H.start),this._toContent(e)];else{if(H.kind==="tap"&&(H.kind="pan"),!this.zoomed&&C.pointerType==="touch")return;this._setView(g2(this._view,this._size[0],e[0]-H.last[0],e[1]-H.last[1]))}H.last=e}};this._onUp=C=>{let H=this._gesture;if(this._pointers.delete(C.pointerId),!!H){if(H.kind==="pinch"){if(this._pointers.size===0)this._gesture=void 0;else{let[e]=[...this._pointers.values()];this._gesture={kind:"pan",start:e,last:e,moved:!0}}return}if(this._gesture=void 0,C.type==="pointercancel"){this._draft=void 0,this._edit=void 0;return}if(H.kind==="move"||H.kind==="resize"){let e=this._edit;this._edit=void 0,H.moved&&e&&this._emit("zones-change",{zones:this.zones.map((r,M)=>M===e.index?e.zone:r)});return}if(H.kind==="draw"&&H.moved&&this._draft){let[e,r]=this._draft;this._draft=void 0;let M=Z2(this.model,e,r);M[2]-M[0]>=200&&M[3]-M[1]>=200&&this._emit("zones-change",{zones:[...this.zones,M]});return}H.moved||this._tap(H.start)}};this._onWheel=C=>{if(!this._view||!(C.ctrlKey||C.metaKey))return;C.preventDefault();let H=Math.exp(-C.deltaY*(C.deltaMode===1?.05:.0025));this._setView(c1(this._view,this._size[0],H,this._local(C),...this._limits()))};this._onDblClick=C=>{!this._view||this.mode==="zone"||this._setView(c1(this._view,this._size[0],2,this._local(C),...this._limits()))};this.mode="all",this.rooms=[],this.selected=[],this.zones=[],this.extraRotation=0,this.insetBottom=0,this.showPath=!0,this.showRestrictions=!0,this.showLabels=!0,this.furniture=[],this.carpets=[],this.obstacles=[],this.labels={zoomIn:"+",zoomOut:"-",fit:"Fit",deleteZone:"x",editZone:"Zone"},this._size=[0,0],this.addEventListener("pointermove",this._onMove),this.addEventListener("pointerup",this._onUp),this.addEventListener("pointercancel",this._onUp)}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(([C])=>{let{width:H,height:e}=C.contentRect;if(H===this._size[0]&&e===this._size[1])return;let r=!(this._size[0]>0);this._size=[H,e],this._view&&!r?this._view=u5(this._view,H,e):this._fit()}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}get rotation(){return(((this.model?.rotation??0)+(this.extraRotation||0))%360+360)%360}get _world(){return this.model?D1(this.model.bounds,this.rotation):void 0}get preferredAspect(){let C=this._world;return C?Math.min(1.8,Math.max(.8,(C.maxX-C.minX)/Math.max(1,C.maxY-C.minY))):1.25}willUpdate(C){C.has("insetBottom")&&C.get("insetBottom")!==void 0&&this._fit(),(C.has("model")||C.has("extraRotation"))&&(this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")!==this._fitted&&this._fit()}fit(){this._fit()}zoom(C){this._view&&this._setView(c1(this._view,this._size[0],C,[this._size[0]/2,this._size[1]/2],...this._limits()))}_fitView(){let C=this._world,[H,e]=this._size;if(!C||!(H>0))return;let r=Math.min(this.insetBottom||0,e*.4),M=v5(C,H,e-r);return{...M,h:e*(M.w/H)}}_fit(){let C=this._fitView();C&&(this._view=C,this._fitted=this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")}_limits(){let C=this._fitView()?.w??this._view?.w??1;return[C/f3,C]}_setView(C){let H=this._world;this._view=H?c5(C,H):C}get zoomed(){return!this._view||!this._world?!1:this._view.w<this._limits()[1]*.98}_local(C){let H=this.getBoundingClientRect();return[C.clientX-H.left,C.clientY-H.top]}_toContent(C){return U(h2(this._view,this._size[0],C),-this.rotation)}_toScreen(C){return x5(this._view,this._size[0],U(C,this.rotation))}get _shownZones(){if(this.mode!=="zone")return[];let C=this._edit;return C?this.zones.map((H,e)=>e===C.index?C.zone:H):this.zones}_toMm(C){let H=this._toContent(C);return e1(this.model,H[0],H[1])}_corners(C){let H=[[C[0],C[1]],[C[2],C[1]],[C[2],C[3]],[C[0],C[3]]];return{mm:H,screen:H.map(e=>this._toScreen(R(this.model,e[0],e[1])))}}_handleCorner(C){return C.reduce((H,e,r)=>e[0]+e[1]>C[H][0]+C[H][1]?r:H,0)}_onHandleDown(C,H){if(C.button>0)return;C.stopPropagation(),C.preventDefault(),C.currentTarget.setPointerCapture?.(C.pointerId);let{mm:e,screen:r}=this._corners(this.zones[H]),M=e[(this._handleCorner(r)+2)%4],t=this._local(C);this._pointers.set(C.pointerId,t),this._gesture={kind:"resize",start:t,last:t,moved:!1,index:H,fixed:M}}_onHandleKey(C,H){let r={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[C.key];if(!r)return;C.preventDefault();let M=this.zones[H],{mm:t,screen:i}=this._corners(M),a=this._handleCorner(i),A=this._toMm(i[a]),d=this._toMm([i[a][0]+r[0]*20,i[a][1]+r[1]*20]),l=Math.hypot(d[0]-A[0],d[1]-A[1])||1,p=[Math.round((d[0]-A[0])/l*S5),Math.round((d[1]-A[1])/l*S5)],m=C.shiftKey?[M[0]+p[0],M[1]+p[1],M[2]+p[0],M[3]+p[1]]:S2(t[(a+2)%4],[t[a][0]+p[0],t[a][1]+p[1]],Z5);this._emit("zones-change",{zones:this.zones.map((v,x)=>x===H?m:v)})}_tap(C){let H=this.model,e=this._toContent(C);if(this.mode==="spot"||this.mode==="goto"){this._emit("point-change",{point:e1(H,e[0],e[1])});return}if(this.mode==="zone")return;let r=n5(H,e[0],e[1]);r!==void 0&&!this.rooms.find(M=>M.id===r)?.hidden&&this._emit("room-tap",{id:r})}_emit(C,H){this.dispatchEvent(new CustomEvent(C,{detail:H,bubbles:!0,composed:!0}))}updated(){this.setAttribute("mode",this.mode),this.toggleAttribute("interactive",this.mode==="zone"||this.mode==="spot"||this.mode==="goto"||this.zoomed)}render(){let C=this.model,H=this._view;if(!C||!H)return o``;let e=this.rotation;return o`
      <svg
        class="map"
        viewBox="${H.x} ${H.y} ${H.w} ${H.h}"
        preserveAspectRatio="xMidYMid meet"
        @pointerdown=${this._onDown}
        @wheel=${this._onWheel}
        @dblclick=${this._onDblClick}
        aria-hidden="true"
      >
        <g transform="rotate(${e})">${C.kind==="vector"?this._vector(C):this._image(C)}${this._overlays(C)}</g>
      </svg>
      ${this._labels(C)}
      <div class="controls overlay-control">
        <button @click=${()=>this.zoom(1.6)} aria-label=${this.labels.zoomIn} title=${this.labels.zoomIn}><ha-icon icon="mdi:plus"></ha-icon></button>
        <button @click=${()=>this.zoom(1/1.6)} aria-label=${this.labels.zoomOut} title=${this.labels.zoomOut}><ha-icon icon="mdi:minus"></ha-icon></button>
        <button @click=${()=>this.fit()} aria-label=${this.labels.fit} title=${this.labels.fit}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button>
      </div>
    `}_vector(C){let H=C.pixelSize,e=new Set(this.selected),r=new Set(this.rooms.filter(t=>t.hidden).map(t=>t.id)),M=t=>t.join(" ");return c`
      <g transform="scale(${H})" shape-rendering="crispEdges">
        <path class="floor" d=${C.floor}></path>
        ${C.segments.map(t=>c`<path class="room ${e.has(t.id)?"selected":""} ${r.has(t.id)?"hidden-room":""}" style="--room-color:${t1(t.id)}" d=${t.d}></path>`)}
        <path class="walls" d=${C.walls}></path>
      </g>
      ${this._extras(C)}
      ${this.showRestrictions?c`
          ${C.noGo.map(t=>c`<polygon class="nogo" vector-effect="non-scaling-stroke" points=${M(t)}></polygon>`)}
          ${C.noMop.map(t=>c`<polygon class="nomop" vector-effect="non-scaling-stroke" points=${M(t)}></polygon>`)}
          ${C.virtualWalls.map(t=>c`<line class="vwall" vector-effect="non-scaling-stroke" x1=${t[0]} y1=${t[1]} x2=${t[2]} y2=${t[3]}></line>`)}`:n}
      ${C.activeZones.map(t=>c`<polygon class="active-zone" vector-effect="non-scaling-stroke" points=${M(t)}></polygon>`)}
      ${this.showPath&&C.paths.length?this._path(C.paths):n}
      ${C.charger?this._charger(C.charger.x,C.charger.y,this._markerScale(15,9)):n}
      ${C.robot?this._robot(C.robot.x,C.robot.y,C.robot.angle,this._markerScale(17,10)):n}
    `}_path(C){let H=a5(C);return H?c`<path class="path" vector-effect="non-scaling-stroke" d=${H}></path>`:n}_extras(C){let H=e=>{let r=[];for(let M=0;M+1<e.length;M+=2)r.push(...R(C,e[M],e[M+1]));return r.join(" ")};return c`
      ${this.carpets.map(e=>c`<polygon class="carpet" vector-effect="non-scaling-stroke" points=${H(e)}></polygon>`)}
      ${this.furniture.map(e=>c`<polygon class="furniture" vector-effect="non-scaling-stroke" points=${H(p5(e.x,e.y,e.w,e.h,e.angle).flat())}>${e.type?c`<title>${e.type}</title>`:n}</polygon>`)}`}_image(C){return c`<image href=${C.url} x="0" y="0" width=${C.width} height=${C.height}></image>`}_markerScale(C,H){let e=C*r1(this._view,this._size[0]);return e>=H?1:H/Math.max(e,.001)}_charger(C,H,e){return c`
      <g transform="translate(${C} ${H}) rotate(${-this.rotation}) scale(${e})">
        <circle class="charger-base" vector-effect="non-scaling-stroke" r="15"></circle>
        <path class="charger-bolt" transform="translate(-9 -9) scale(0.75)" d="M7,2V13H10V22L17,10H13L17,2H7Z"></path>
      </g>`}_robot(C,H,e,r){return c`
      <g transform="translate(${C} ${H}) rotate(${e}) scale(${r})">
        <circle class="robot-body" vector-effect="non-scaling-stroke" r="17"></circle>
        <circle class="robot-lidar" cx="0" cy="-8" r="5.5"></circle>
      </g>`}_overlays(C){let H=this._shownZones.map((r,M)=>c`<polygon class="zone ${this._edit?.index===M?"editing":""}" vector-effect="non-scaling-stroke" points=${u2(C,r).join(" ")}></polygon>`),e=c``;if(this._draft){let r=Z2(C,this._draft[0],this._draft[1]);e=c`<polygon class="zone draft" vector-effect="non-scaling-stroke" points=${u2(C,r).join(" ")}></polygon>`}return c`${H}${e}`}_labels(C){let H=this._view,e=r1(H,this._size[0]),r=new Map(this.selected.map((d,l)=>[d,l+1])),M=new Map;if(C.kind==="vector")for(let d of C.segments)M.set(d.id,{mid:d.mid,size:d.size});else for(let d of C.rooms)M.set(d.id,{mid:d.mid});let t=this.showLabels?this.rooms.map(d=>{let l=M.get(d.id);if(!l||d.hidden)return n;let[p,m]=this._toScreen(l.mid);if(p<-40||m<-20||p>this._size[0]+40||m>this._size[1]+20)return n;let v=r.get(d.id);if(C.kind==="image"&&!v)return n;let x=this.rotation%180?l.size?.[1]:l.size?.[0],b=(x?x*e:999)>70,D=d.icon&&/^mdi:[a-z0-9-]+$/.test(d.icon)?d.icon:"mdi:home-outline";return o`<div class="label ${b||v?"":"icon-only"}" style="left:${p}px;top:${m}px;--room-color:${t1(d.id)}">
            ${v?o`<span class="order">${v}</span>`:o`<ha-icon icon=${O3(D)}></ha-icon>`}
            ${b?o`<span class="name">${d.name}</span>`:n}
          </div>`}):[],i=this._shownZones.map((d,l)=>{let{screen:p}=this._corners(d),m=p.reduce((x,S)=>S[0]-S[1]>x[0]-x[1]?S:x),v=p[this._handleCorner(p)];return o`<button
          class="zone-delete overlay-control"
          style="left:${m[0]}px;top:${m[1]}px"
          aria-label=${this.labels.deleteZone}
          title=${this.labels.deleteZone}
          @pointerdown=${x=>x.stopPropagation()}
          @click=${()=>this._emit("zones-change",{zones:this.zones.filter((x,S)=>S!==l)})}
        ><ha-icon icon="mdi:close"></ha-icon></button>
        <button
          class="zone-handle overlay-control"
          style="left:${v[0]}px;top:${v[1]}px"
          aria-label=${this.labels.editZone}
          title=${this.labels.editZone}
          @pointerdown=${x=>this._onHandleDown(x,l)}
          @keydown=${x=>this._onHandleKey(x,l)}
        ><ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon></button>`}),a=o``;if(this.point&&(this.mode==="spot"||this.mode==="goto")){let[d,l]=this._toScreen(R(C,this.point[0],this.point[1]));a=o`<ha-icon class="pin" style="left:${d}px;top:${l}px" icon=${this.mode==="goto"?"mdi:map-marker":"mdi:map-marker-radius"}></ha-icon>`}let A=this.mode==="all"||this.mode==="rooms"?this.obstacles.map(d=>{let[l,p]=this._toScreen(R(C,d.x,d.y));if(l<0||p<0||l>this._size[0]||p>this._size[1])return n;let m=[d.type,d.room].filter(Boolean).join(", ");return o`<button
            class="obstacle overlay-control ${d.ignored?"ignored":""}"
            style="left:${l}px;top:${p}px"
            aria-label=${m}
            title=${m}
            @pointerdown=${v=>v.stopPropagation()}
            @click=${v=>this._emit("obstacle-tap",{id:d.id,anchor:v.currentTarget,keyboard:v.detail===0})}
          ><ha-icon icon=${d.picture?"mdi:camera-outline":"mdi:alert-outline"}></ha-icon></button>`}):[];return o`<div class="labels">${A}${t}${a}${i}</div>`}};M1.properties={model:{attribute:!1},mode:{attribute:!1},rooms:{attribute:!1},selected:{attribute:!1},zones:{attribute:!1},point:{attribute:!1},extraRotation:{attribute:!1},insetBottom:{attribute:!1},showPath:{attribute:!1},showRestrictions:{attribute:!1},showLabels:{attribute:!1},furniture:{attribute:!1},carpets:{attribute:!1},obstacles:{attribute:!1},labels:{attribute:!1},_view:{state:!0},_draft:{state:!0},_edit:{state:!0},_size:{state:!0}},M1.styles=g`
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
      border-radius: var(--ha-border-radius-md, 8px);
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      --mdc-icon-size: 20px;
    }
    .controls button:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, var(--card-background-color, #fff));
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
  `;var f=typeof HTMLElement<"u"&&"showPopover"in HTMLElement.prototype;function y3(L,V,C){let H=V.getBoundingClientRect(),e=8,r=4,M=Math.min(Math.max(H.width,C),window.innerWidth-e*2),t=Math.min(Math.max(e,H.right-M),window.innerWidth-M-e),i=window.innerHeight-H.bottom-r-e,a=H.top-r-e;L.style.left=`${Math.max(e,Math.min(t,H.left))}px`,L.style.width=`${M}px`,L.scrollHeight<=i||i>=a?(L.style.top=`${H.bottom+r}px`,L.style.bottom="auto",L.style.maxHeight=`${Math.max(120,i)}px`):(L.style.top="auto",L.style.bottom=`${window.innerHeight-H.top+r}px`,L.style.maxHeight=`${Math.max(120,a)}px`)}var G=class{constructor(V,C,H=260){this.host=V;this.cls=C;this.minWidth=H;this.closedAt=0;this.keyboard=!1;this.onToggle=V=>{V.newState==="closed"&&this.key&&this.closed()};this.onScroll=V=>{let C=this.el;C&&V.composedPath().includes(C)||this.close()};this.onResize=()=>this.close();this.onKey=V=>{this.keyboard=!0;let C=[...V.currentTarget.querySelectorAll('[role="option"]')],H=C.indexOf(this.host.renderRoot.activeElement),e=-1;V.key==="ArrowDown"?e=(H+1)%C.length:V.key==="ArrowUp"?e=(H-1+C.length)%C.length:V.key==="Home"?e=0:V.key==="End"?e=C.length-1:V.key==="Tab"&&this.close(),e>=0&&C.length&&(V.preventDefault(),C[e].focus())};V.addController(this)}get el(){return this.host.renderRoot.querySelector(`.${this.cls}`)}open(V,C,H){if(this.key===V){this.close();return}this.key=V,this.anchor=C,this.keyboard=H,this.host.requestUpdate()}close(){let V=this.el;V?.matches(":popover-open")&&V.hidePopover(),this.key&&this.closed()}hostUpdated(){let V=this.el;if(!V||!f)return;let C=V.matches(":popover-open");if(this.key&&this.anchor?.isConnected&&!C){V.showPopover(),y3(V,this.anchor,this.minWidth);let H=V.querySelector('[aria-selected="true"]')??V.querySelector('[role="option"]');H?.focus({preventScroll:!0}),H?.scrollIntoView({block:"nearest"}),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("resize",this.onResize)}else!this.key&&C&&V.hidePopover()}hostDisconnected(){this.close()}render(V,C,H){return f?o`<div class=${this.cls} popover="auto" role=${C} aria-label=${H} @toggle=${this.onToggle} @keydown=${this.onKey}>${V}</div>`:n}closed(){window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("resize",this.onResize);let V=this.anchor,C=this.host.renderRoot,H=!!C.activeElement?.closest?.(`.${this.cls}`);this.key=void 0,this.anchor=void 0,this.closedAt=Date.now(),this.host.requestUpdate(),H&&this.keyboard&&V?.isConnected?V.focus({preventScroll:!0}):H&&C.activeElement.blur()}};function Q(L){return V=>{(V.key==="Enter"||V.key===" ")&&(V.preventDefault(),L())}}function i1(L,V,C){let H=()=>L.moreInfo(V.entity_id);return o`<div class="row-head" role="button" tabindex="0" @click=${H} @keydown=${Q(H)} aria-label=${`${C}: ${L.t("common.more_info")}`}>
    <ha-state-icon class="row-icon" .hass=${L.hass} .stateObj=${V}></ha-state-icon>
    <span class="row-name">${C}</span>
  </div>`}function K(L,V,C={}){let H=L.st(V);if(!V||!H)return n;let e=V.split(".")[0],r=C.label??L.label(V,C.roomName);switch(e){case"select":return T(H)?o`<div class="row">${i1(L,H,r)}${b2(L,H,r)}</div>`:n;case"switch":return s(H)?o`<div class="row">${i1(L,H,r)}${w3(L,H,r)}</div>`:n;case"number":return s(H)?o`<div class="row">${i1(L,H,r)}${O2(L,H,r)}</div>`:n;case"button":return H.state!=="unavailable"?o`<div class="row">${i1(L,H,r)}${k3(L,H,r,!!C.confirm)}</div>`:n;case"time":return s(H)?o`<div class="row">${i1(L,H,r)}${_3(L,H,r)}</div>`:n;case"sensor":case"binary_sensor":return s(H)?o`<div class="row">${i1(L,H,r)}<span class="row-value">${L.fmt(H)}</span></div>`:n;default:return n}}function h5(L,V,C=()=>({})){return V.map(H=>K(L,L.eid(H),C(H)))}function g5(L,V){return V.some(C=>{let H=L.st(L.eid(C));if(!H)return!1;let e=H.entity_id.split(".")[0];return e==="select"?T(H):e==="button"?H.state!=="unavailable":s(H)})}function b2(L,V,C,H="pill"){let e=L.value(V.entity_id)??V.state,r=V.attributes.options??[];if(f&&!L.preferNativeSelects){let M=L.menuFor===V.entity_id;return o`<button
      class="${H}"
      aria-haspopup="listbox"
      aria-expanded=${M?"true":"false"}
      aria-label=${`${C}: ${L.fmt(V,e)}`}
      @click=${t=>L.openMenu(V.entity_id,t.currentTarget,t.detail===0)}
    >
      <span class="pill-value">${L.fmt(V,e)}</span>
      <ha-icon class="pill-chevron" icon=${M?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}return o`<label class="${H}">
    <span class="pill-value">${L.fmt(V,e)}</span>
    <ha-icon class="pill-chevron" icon="mdi:menu-down"></ha-icon>
    <select
      aria-label=${C}
      .value=${e}
      @change=${M=>L.setOption(V.entity_id,M.target.value)}
    >
      ${r.map(M=>o`<option value=${M} ?selected=${M===e}>${L.fmt(V,M)}</option>`)}
    </select>
  </label>`}function w3(L,V,C){let H=(L.value(V.entity_id)??V.state)==="on";return o`<button
    class="toggle ${H?"on":""}"
    role="switch"
    aria-checked=${H?"true":"false"}
    aria-label=${C}
    @click=${()=>L.setSwitch(V.entity_id,!H)}
  ><span class="toggle-thumb"></span></button>`}function O2(L,V,C){let H=Number(V.attributes.min??0),e=Number(V.attributes.max??100),r=Number(V.attributes.step??1)||1,M=Number(L.value(V.entity_id)??V.state),t=V.attributes.unit_of_measurement?` ${V.attributes.unit_of_measurement}`:"",i=String(r).split(".")[1]?.length??0,a=Number.isFinite(M)?`${M.toFixed(i)}${t}`:V.state;if((e-H)/r>40)return o`<div class="slider">
      <input
        type="range"
        min=${H}
        max=${e}
        step=${r}
        .value=${String(M)}
        aria-label=${C}
        @change=${d=>L.stepNumber(V.entity_id,Number(d.target.value))}
      />
      <span class="slider-value">${a}</span>
    </div>`;let A=d=>L.stepNumber(V.entity_id,Math.min(e,Math.max(H,Math.round(d/r)*r)));return o`<div class="stepper" role="group" aria-label=${C}>
    <button aria-label="-" ?disabled=${M<=H} @click=${()=>A(M-r)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <span class="stepper-value">${a}</span>
    <button aria-label="+" ?disabled=${M>=e} @click=${()=>A(M+r)}><ha-icon icon="mdi:plus"></ha-icon></button>
  </div>`}function k3(L,V,C,H){return H&&L.confirming===V.entity_id?o`<div class="confirm">
      <button class="text-button" @click=${()=>L.confirm(void 0)}>${L.t("common.cancel")}</button>
      <button class="text-button strong" @click=${()=>{L.confirm(void 0),L.press(V.entity_id)}}>${L.t("common.confirm")}</button>
    </div>`:o`<button class="text-button" aria-label=${C} @click=${()=>H?L.confirm(V.entity_id):L.press(V.entity_id)}>
    <ha-icon icon="mdi:play"></ha-icon>
  </button>`}function _3(L,V,C){let H=(L.value(V.entity_id)??V.state).slice(0,5);return o`<input
    class="time"
    type="time"
    aria-label=${C}
    .value=${H}
    @change=${e=>L.setTime(V.entity_id,`${e.target.value}:00`)}
  />`}var f5="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z";var q=[{key:"main_brush",reset:"button.reset_main_brush"},{key:"side_brush",reset:"button.reset_side_brush"},{key:"filter",reset:"button.reset_filter"},{key:"mop_pad",reset:"button.reset_mop_pad"},{key:"sensor_dirty",reset:"button.reset_sensor"},{key:"wheel_dirty",reset:"button.reset_wheel"},{key:"water_outlet_filter_dirty",reset:"button.reset_water_outlet_filter"},{key:"onboard_dirty_water_tank",reset:"button.reset_onboard_dirty_water_tank"}];function y2(L,V){return{name:L.t(`consumable.${V.key}`),left:L.st(L.eid(`sensor.${V.key}_left`))}}function N1(L,V){let C=q.find(e=>e.reset===`button.reset_${V}`);if(C)return y2(L,C);let H=L.eid(`sensor.${V}_left`)??L.eid(`sensor.${V}_dirty_left`);return H?{name:L.label(H),left:L.st(H)}:{name:C1(V)}}function I1(L){let V=new Set;return L.filter(C=>{let H=C.left?.entity_id??C.name;return V.has(H)?!1:(V.add(H),!0)})}function W1(L,V){return s(V.left)?`${V.name} ${L.fmt(V.left)}`:V.name}var U1=[{name:"cleaning",icon:"mdi:tune-variant"},{name:"rooms",icon:"mdi:floor-plan"},{name:"station",icon:"mdi:home-lightning-bolt-outline"},{name:"maintenance",icon:"mdi:wrench-outline"},{name:"settings",icon:"mdi:cog-outline"},{name:"history",icon:"mdi:history"}],k2=["select.cleangenius","select.cleaning_mode","select.cleangenius_mode","select.suction_level","number.wetness_level","select.mop_pad_humidity","select.mop_pressure","select.cleaning_route"],y5=[["group.mode",["select.cleangenius","select.cleangenius_mode","select.cleaning_mode","switch.customized_cleaning"]],["group.suction",["select.suction_level","switch.max_suction_power","switch.large_particles_boost"]],["group.mopping",["number.wetness_level","select.mop_pad_humidity","select.mop_pressure","switch.mopping_with_detergent","switch.mop_extend","select.mop_extend_frequency","switch.side_reach","switch.floor_direction_cleaning"]],["group.route",["select.cleaning_route","select.auto_recleaning","select.low_lying_area_frequency","switch.dynamic_obstacle_cleaning"]],["group.carpets",["select.carpet_cleaning","switch.carpet_boost","switch.intensive_carpet_cleaning","switch.clean_carpets_first","switch.lift_chassis_on_carpet","switch.side_brush_carpet_rotate"]]],w5=["sensor.self_wash_base_status","sensor.auto_empty_status","sensor.drainage_status","sensor.station_drainage_status","sensor.dust_bag_drying_status","sensor.dust_bag_drying_left","sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status","sensor.hot_water_status","sensor.mop_pad","sensor.dust_collection","sensor.low_water_warning"],o1=["button.self_clean","button.manual_drying","button.start_auto_empty","button.manual_dust_bag_drying","button.base_station_cleaning","button.empty_water_tank","button.water_tank_draining","button.base_station_self_repair"],k5=[["group.mop_washing",["switch.self_clean","select.self_clean_frequency","number.self_clean_area","number.self_clean_time","select.washing_mode","select.water_temperature","switch.smart_mop_washing","switch.mop_washing_with_detergent","select.auto_rewashing"]],["group.drying",["switch.auto_drying","select.drying_time","switch.silent_drying"]],["group.emptying",["select.auto_empty_mode","switch.dust_bag_drying","switch.auto_water_refilling"]]],_5=[["group.obstacles",["switch.obstacle_avoidance","switch.ai_obstacle_detection","switch.ai_furniture_detection","switch.ai_pet_detection","switch.ai_fluid_detection","switch.fuzzy_obstacle_detection","switch.collision_avoidance","switch.stain_avoidance","select.stain_recognition","switch.active_light_enhanced_detection","switch.pet_focused_detection","switch.intelligent_recognition","switch.ai_obstacle_picture","switch.ai_obstacle_image_upload","switch.pet_picture","switch.obstacle_crossing","select.obstacle_crossing","switch.clearance_leg_obstacle_crossing","switch.active_suspension_crossing","select.auto_lds_coverage","switch.fill_light","switch.camera_light_brightness_auto","number.camera_light_brightness"]],["group.charging",["select.battery_charge_level","switch.power_saving","switch.resume_cleaning","switch.off_peak_charging","time.off_peak_charging_start","time.off_peak_charging_end"]],["group.dnd",["switch.dnd","time.dnd_start","time.dnd_end","switch.dnd_disable_auto_empty","switch.dnd_disable_resume_cleaning","switch.dnd_reduce_volume"]],["group.voice",["number.volume","switch.voice_assistant","switch.disable_voice_wake_up","select.voice_assistant_language","switch.streaming_voice_prompt","select.streaming_voice_prompt","switch.minimal_voice_prompts","switch.ring_light_always_on"]],["group.map",["select.selected_map","select.map_rotation","switch.multi_floor_map","button.start_fast_mapping","button.start_mapping","button.backup_saved_map","button.reload_shortcuts"]],["group.system",["switch.child_lock","switch.human_follow","switch.lds_state","button.clear_warning"]]],P5=["sensor.total_cleaned_area","sensor.total_cleaning_time","sensor.cleaning_count","sensor.first_cleaning_date","sensor.cleaning_history","sensor.cruising_history"],b5=["select.order","select.name","select.visibility","select.floor_material","select.floor_material_direction"],P3=["select.cleaning_mode","select.suction_level","number.wetness_level","select.mop_pad_humidity","select.mop_pressure","select.cleaning_times","select.cleaning_route"],B3=["sensor.status","sensor.state","sensor.task_status","sensor.battery_level","sensor.charging_status","binary_sensor.charging_state","sensor.error","binary_sensor.problem","binary_sensor.maintenance","sensor.cleaned_area","sensor.cleaning_time","sensor.cleaning_progress","sensor.current_room","sensor.drying_progress","sensor.drying_left"];function T3(){let L=new Set([...k2,...w5,...o1,...P5]);for(let[,V]of[...y5,...k5,..._5])V.forEach(C=>L.add(C));for(let V of q)L.add(V.reset),L.add(`sensor.${V.key}_left`),L.add(`sensor.${V.key}_time_left`);return L}var R3=T3();function u1(L,V,C){return g5(L,C)?o`<section class="group">
    <h3 class="group-title">${L.t(V)}</h3>
    <div class="group-rows">${h5(L,C)}</div>
  </section>`:n}function F3(L){let V=Math.max(0,Math.min(100,L)),C=V<=10?"error":V<=25?"warning":"";return o`<div class="bar ${C}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${V}>
    <div class="bar-fill" style="width:${V}%"></div>
  </div>`}function B5(L){let V=Object.values(L.vacuum?.attributes.shortcuts??{});return o`
    ${V.length?o`<section class="group">
          <h3 class="group-title">${L.t("group.shortcuts")}</h3>
          <div class="chips">
            ${V.map(C=>o`<button class="chip ${C.running?"active":""}" @click=${()=>L.startShortcut(C.id)}>
              <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${C.name}</span>
            </button>`)}
          </div>
        </section>`:n}
    ${y5.map(([C,H])=>u1(L,C,H))}
  `}function T5(L){let V=L.value(L.eid("switch.customized_cleaning")??"")==="on",C=e=>Number(L.value(L.roomEntity(e.id,"select.order")??"")??NaN),H=[...L.rooms].sort((e,r)=>(C(e)||99)-(C(r)||99)||e.id-r.id);return H.length?o`
    <div class="group-rows">${K(L,L.eid("switch.customized_cleaning"))}</div>
    ${V?n:o`<p class="note">${L.t("rooms.customize_off")}</p>`}
    <div class="room-list">
      ${H.map(e=>{let r=V?[...b5,...P3]:b5,M=`room-${e.id}`,t=L.expanded.has(M),i=C(e);return o`<div class="room-card ${t?"open":""}">
          <div class="room-head" role="button" tabindex="0" aria-expanded=${t?"true":"false"}
            @click=${()=>L.toggleExpanded(M)} @keydown=${Q(()=>L.toggleExpanded(M))}>
            <span class="room-dot" style="--room-color:${t1(e.id)}"><ha-icon icon=${e.icon||"mdi:home-outline"}></ha-icon></span>
            <span class="room-name">${e.name}${e.hidden?o` <span class="muted">(${L.t("rooms.hidden")})</span>`:n}</span>
            ${Number.isFinite(i)?o`<span class="order-badge" title=${L.t("rooms.order")}>${i}</span>`:n}
            <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </div>
          ${t?o`<div class="group-rows">${r.map(a=>K(L,L.roomEntity(e.id,a),{roomName:e.name}))}</div>`:n}
        </div>`})}
    </div>
  `:o`<p class="empty">${L.t("rooms.none")}</p>`}function R5(L){let V=L.st(L.eid("sensor.drying_progress")),C=L.st(L.eid("sensor.drying_left")),H=o1.map(e=>L.eid(e)).filter(e=>!!e&&L.st(e)?.state!=="unavailable");return o`
    ${s(V)&&Number(V.state)>0?o`<section class="group">
          <h3 class="group-title">${L.t("status.drying")}</h3>
          <div class="progress-row">
            ${F3(Number(V.state))}
            <span class="muted">${L.fmt(V)}${s(C)?o` · ${L.fmt(C)}`:n}</span>
          </div>
        </section>`:n}
    ${H.length?o`<section class="group">
          <h3 class="group-title">${L.t("group.station_actions")}</h3>
          <div class="action-grid">
            ${H.map(e=>{let r=L.st(e);return o`<button class="action-tile" @click=${()=>L.press(e)}>
                <ha-state-icon .hass=${L.hass} .stateObj=${r}></ha-state-icon>
                <span>${L.label(e)}</span>
              </button>`})}
          </div>
        </section>`:n}
    ${u1(L,"group.station_status",w5)}
    ${k5.map(([e,r])=>u1(L,e,r))}
  `}var w2=L=>L<=10?"error":L<=25?"warning":"ok";function O5(L,V,C,H,e,r){let M=(V-C)/2,t=2*Math.PI*M,i=Math.max(0,Math.min(100,L));return o`<div class="ring ${H}" style="width:${V}px;height:${V}px" role="img" aria-label=${r}>
    <svg viewBox="0 0 ${V} ${V}" aria-hidden="true">
      <circle class="ring-track" cx=${V/2} cy=${V/2} r=${M} stroke-width=${C}></circle>
      <circle class="ring-value" cx=${V/2} cy=${V/2} r=${M} stroke-width=${C}
        stroke-dasharray="${t*i/100} ${t}" transform="rotate(-90 ${V/2} ${V/2})"></circle>
    </svg>
    <div class="ring-inner">${e}</div>
  </div>`}function E3(L,V){if(!s(V))return"";let C=Number(V.state),H=V.attributes.unit_of_measurement,e=H==="d"?C*24:H==="min"?C/60:H==="h"?C:NaN;if(!Number.isFinite(e))return L.t("consumable.left",{h:L.fmt(V)});let r=e<48?L.t("maint.hours",{n:Math.round(e)}):L.t("maint.days",{n:Math.round(e/24)});return L.t("consumable.left",{h:r})}function F5(L){let V=q.map(i=>{let a=L.st(L.eid(`sensor.${i.key}_left`));return{...i,left:a,time:L.st(L.eid(`sensor.${i.key}_time_left`)),resetId:L.eid(i.reset),pct:Number(a?.state)}}).filter(i=>s(i.left)&&Number.isFinite(i.pct)).sort((i,a)=>i.pct-a.pct),C=new Set(V.map(i=>i.left.entity_id)),H=I1((L.st(L.eid("binary_sensor.maintenance"))?.attributes.items??[]).map(i=>N1(L,i))).filter(i=>!i.left||!C.has(i.left.entity_id)),e=i=>L.t(`consumable.${i}`),r=i=>E3(L,i.time),M=V.filter(i=>i.pct<=25),t=V[0];return o`
    ${H.length?o`<div class="alert info"><ha-icon icon="mdi:wrench-clock"></ha-icon><div class="alert-text">${H.map(i=>o`<div>${W1(L,i)}</div>`)}</div></div>`:n}
    ${t?o`<div class="mt-summary ${w2(t.pct)}">
          ${O5(t.pct,72,7,w2(t.pct),o`<span class="mt-summary-pct">${Math.round(t.pct)}<small>%</small></span>`,`${e(t.key)} ${L.fmt(t.left)}`)}
          <div class="mt-summary-text">
            <span class="mt-summary-title">${M.length===0?L.t("maint.all_good"):M.length===1?L.t("maint.replace_one",{name:e(t.key)}):L.t("maint.due_many",{n:M.length})}</span>
            <span class="muted">${[M.length===1?"":L.t("maint.next",{name:e(t.key)}),L.fmt(t.left),r(t)].filter(Boolean).join(" \xB7 ")}</span>
          </div>
        </div>`:n}
    <section class="group">
      <h3 class="group-title">${L.t("group.consumables")}</h3>
      <div class="mt-grid">
        ${V.map(i=>{let a=e(i.key),A=w2(i.pct),d=()=>L.moreInfo(i.left.entity_id);return o`<div class="mt-tile ${A}">
            <div class="mt-tile-head" role="button" tabindex="0" aria-label=${`${a}: ${L.t("common.more_info")}`} @click=${d} @keydown=${Q(d)}>
              ${O5(i.pct,48,4,A,o`<ha-state-icon .hass=${L.hass} .stateObj=${i.left}></ha-state-icon>`,L.fmt(i.left))}
              <div class="mt-tile-text">
                <span class="mt-name">${a}</span>
                <span class="mt-meta">
                  <span class="mt-pct">${L.fmt(i.left)}</span>
                  ${r(i)?o`<span class="mt-time muted">${r(i)}</span>`:n}
                </span>
              </div>
            </div>
            ${i.resetId?L.confirming===i.resetId?o`<div class="mt-confirm">
                    <span>${L.t("consumable.confirm",{name:v2(L.hass,a)})}</span>
                    <div class="confirm">
                      <button class="text-button" @click=${()=>L.confirm(void 0)}>${L.t("common.cancel")}</button>
                      <button class="text-button strong" @click=${()=>{L.confirm(void 0),L.press(i.resetId)}}>${L.t("consumable.reset")}</button>
                    </div>
                  </div>`:o`<button class="text-button mt-reset" aria-label=${L.t("consumable.reset_name",{name:v2(L.hass,a)})} @click=${()=>L.confirm(i.resetId)}>
                    <ha-icon icon="mdi:restore"></ha-icon><span class="mt-reset-label">${L.t("consumable.reset")}</span>
                  </button>`:n}
          </div>`})}
      </div>
    </section>
  `}function E5(L){let V=[],C=[];for(let[e,r]of L.res.global){if(R3.has(e))continue;let M=e.split(".")[0];M!=="camera"&&(M==="sensor"||M==="binary_sensor"?B3.includes(e)||C.push(r):V.push(r))}let H=L.vacuum?.attributes.schedule??[];return o`
    ${_5.map(([e,r])=>u1(L,e,r))}
    ${H.length?o`<section class="group">
          <h3 class="group-title">${L.t("group.schedule")} <span class="muted">· ${L.t("common.read_only")}</span></h3>
          <div class="group-rows">
            ${H.map(e=>o`<div class="row">
              <div class="row-head"><ha-icon class="row-icon" icon=${e.enabled?"mdi:calendar-clock":"mdi:calendar-remove-outline"}></ha-icon><span class="row-name">${e.time}</span></div>
              <span class="row-value">${D3(L,e.repeats)}</span>
            </div>`)}
          </div>
        </section>`:n}
    ${V.some(e=>K(L,e)!==n)?o`<section class="group"><h3 class="group-title">${L.t("group.other")}</h3><div class="group-rows">${V.map(e=>K(L,e))}</div></section>`:n}
    ${C.length?o`<section class="group"><h3 class="group-title">${L.t("group.diagnostics")}</h3><div class="group-rows">${C.map(e=>K(L,e))}</div></section>`:n}
    ${$3(L)}
  `}function $3(L){return o`<section class="group">
    <h3 class="group-title">${L.t("group.about")}</h3>
    <div class="group-rows">
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:information-outline"></ha-icon><span class="row-name">${L.t("about.version")}</span></div>
        <span class="row-value">${L.version}</span>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:bug-outline"></ha-icon><span class="row-name">${L.t("about.debug")}</span></div>
        <div class="confirm">
          ${L.canCopy?o`<button class="text-button" @click=${()=>L.copyDebug()}><ha-icon icon="mdi:content-copy"></ha-icon>${L.t("about.copy")}</button>`:n}
          <button class="text-button strong" @click=${()=>L.downloadDebug()}><ha-icon icon="mdi:download"></ha-icon>${L.t("about.download")}</button>
        </div>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:github"></ha-icon><span class="row-name">${L.t("about.report")}</span></div>
        <a class="text-button" href=${L.issueUrl} target="_blank" rel="noopener noreferrer" aria-label=${L.t("about.report")}><ha-icon icon="mdi:open-in-new"></ha-icon></a>
      </div>
    </div>
    <p class="note">${L.t("about.debug_note")}</p>
  </section>`}function D3(L,V){if(!/^[01]{7}$/.test(V??""))return String(V??"");let C=new Intl.DateTimeFormat(L.hass.locale?.language||"en",{weekday:"short"});return[...V].map((H,e)=>H==="1"?C.format(new Date(2023,0,1+e)):"").filter(Boolean).join(", ")}function $5(L){let V=L.st(L.eid("sensor.cleaning_history")),C=V?Object.entries(V.attributes).filter(([,t])=>t&&typeof t=="object"&&"timestamp"in t).map(([t,i])=>({key:t,...i})):[],H=Object.values(L.mapCamera?.attributes.cleaning_history_picture??{}),e=Object.entries(L.mapCamera?.attributes.obstacles??{}),r=Object.entries(L.mapCamera?.attributes.obstacle_picture??{}),M=t=>r.find(([i])=>i.split(":")[0]===t)?.[1];return o`
    ${u1(L,"group.totals",P5.slice(0,4))}
    <section class="group">
      <h3 class="group-title">${L.t("group.runs")}</h3>
      ${C.length?o`<div class="runs">
            ${C.map((t,i)=>{let a=`run-${t.key}`,A=L.expanded.has(a),d=H[i];return o`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon ${t.completed?"ok":"ko"}" icon=${t.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}
                    title=${L.t(t.completed?"history.completed":"history.interrupted")}></ha-icon>
                  <div class="run-text">
                    <span class="run-date">${L.formatDate(Number(t.timestamp))}</span>
                    <span class="muted">${[t.cleaned_area,t.cleaning_time,t.status].filter(Boolean).join(" \xB7 ")}</span>
                  </div>
                  ${d?o`<button class="text-button" aria-expanded=${A?"true":"false"} @click=${()=>L.toggleExpanded(a)}>
                        <ha-icon icon=${A?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                        <span class="sr-only">${L.t(A?"history.hide_map":"history.show_map")}</span>
                      </button>`:n}
                </div>
                ${A&&d?o`<img class="run-map" src=${d} alt="" loading="lazy" />`:n}
              </div>`})}
          </div>`:o`<p class="empty">${L.t("history.empty")}</p>`}
    </section>
    ${e.length?o`<section class="group">
          <h3 class="group-title">${L.t("group.obstacle_photos")}</h3>
          <div class="obstacles">
            ${e.map(([t,i])=>{let a=M(t);return o`<figure class="obstacle">
                ${a?o`<img src=${a} alt=${i.type??""} loading="lazy" />`:o`<div class="obstacle-ph"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
                <figcaption><strong>${i.type??""}</strong><span class="muted">${[i.room,i.possibility?`${i.possibility}%`:""].filter(Boolean).join(" \xB7 ")}</span></figcaption>
              </figure>`})}
          </div>
        </section>`:n}
  `}function D5(L){let V={ArrowUp:"forward",ArrowDown:"back",ArrowLeft:"left",ArrowRight:"right"},C=r=>M=>{M.preventDefault(),M.currentTarget.setPointerCapture?.(M.pointerId),L.remoteStart(r)},H=()=>L.remoteStop(),e=(r,M,t)=>o`<button
    class="dpad-btn ${r} ${L.remoteDir===r?"active":""}"
    aria-label=${L.t(t)}
    title=${L.t(t)}
    @pointerdown=${C(r)}
    @pointerup=${H}
    @pointercancel=${H}
    @lostpointercapture=${H}
    @keydown=${i=>(i.key===" "||i.key==="Enter")&&!i.repeat&&(i.preventDefault(),L.remoteStart(r))}
    @keyup=${i=>(i.key===" "||i.key==="Enter")&&L.remoteStop()}
    @contextmenu=${i=>i.preventDefault()}
  ><ha-icon icon=${M}></ha-icon></button>`;return o`
    <p class="note">${L.t("remote.hint")}</p>
    <div
      class="dpad"
      role="group"
      tabindex="0"
      aria-label=${L.t("sheet.remote")}
      @keydown=${r=>V[r.key]&&(r.preventDefault(),!r.repeat&&L.remoteStart(V[r.key]))}
      @keyup=${r=>V[r.key]&&L.remoteStop()}
    >
      ${e("forward","mdi:arrow-up-bold","remote.forward")}
      ${e("left","mdi:rotate-left","remote.left")}
      <button class="dpad-stop" aria-label=${L.t("remote.stop")} title=${L.t("remote.stop")} @click=${H}><ha-icon icon="mdi:stop"></ha-icon></button>
      ${e("right","mdi:rotate-right","remote.right")}
      ${e("back","mdi:arrow-down-bold","remote.back")}
    </div>
    <div class="remote-row">
      <button class="chip" aria-pressed=${L.remoteFast?"true":"false"} @click=${()=>L.setRemoteFast(!L.remoteFast)}>
        <ha-icon icon=${L.remoteFast?"mdi:speedometer":"mdi:speedometer-slow"}></ha-icon><span>${L.t("remote.fast")}</span>
      </button>
      <button class="chip" @click=${()=>L.dock()}><ha-icon icon="mdi:home-import-outline"></ha-icon><span>${L.t("action.dock")}</span></button>
    </div>
  `}var G1="dreame-card-dialog",Z1=class extends h{constructor(){super(...arguments);this._closedFired=!1;this.dialogNext=!0;this._close=()=>{this._closedFired||(this.params?.host.closeSheet(),this._closedFired=!0,this._closeResolve?.(!0),this._closePromise=void 0,this._closeResolve=void 0,this.dispatchEvent(new CustomEvent("dialog-closed",{detail:{dialog:this.localName},bubbles:!0,composed:!0})),this.remove())};this._onTouchStart=C=>{this._touchY=C.touches[0]?.clientY};this._onTouchEnd=()=>{this._touchY=void 0};this._onTouchMove=C=>{let H=C.target,e=this.renderRoot.querySelector(".dialog-tabs");if(H&&e?.contains(H))return;let r=this.renderRoot.querySelector(".dialog-scroll");if(!r||!H||!r.contains(H)){C.preventDefault();return}if(this._touchY===void 0||r.scrollHeight<=r.clientHeight){C.preventDefault();return}let M=C.touches[0]?.clientY;if(M===void 0){C.preventDefault();return}let t=M-this._touchY,i=r.scrollTop<=0,a=r.scrollTop+r.clientHeight>=r.scrollHeight-1;(t>0&&i||t<0&&a)&&C.preventDefault()};this._onWheel=C=>{let H=C.target,e=this.renderRoot.querySelector(".dialog-tabs");if(H&&e?.contains(H))return;let r=this.renderRoot.querySelector(".dialog-scroll");if(!r||!H||!r.contains(H)){C.preventDefault();return}if(r.scrollHeight<=r.clientHeight){C.preventDefault();return}let M=r.scrollTop<=0,t=r.scrollTop+r.clientHeight>=r.scrollHeight-1;(C.deltaY<0&&M||C.deltaY>0&&t)&&C.preventDefault()}}get params(){return this._params}set params(C){let H=this._params;this._params=C,this.requestUpdate("params",H)}updated(C){if(super.updated(C),!C.has("params"))return;let H=this.params?.host;this._registeredHost&&this._registeredHost!==H&&this._registeredHost.unregisterSheetDialog(this),this._registeredHost=H,this._registeredHost?.registerSheetDialog(this)}disconnectedCallback(){this._registeredHost&&(this._registeredHost.unregisterSheetDialog(this),this._registeredHost=void 0),this._closedFired||(this._closedFired=!0,this._closeResolve?.(!0),this._closePromise=void 0,this._closeResolve=void 0,this.dispatchEvent(new CustomEvent("dialog-closed",{detail:{dialog:this.localName},bubbles:!0,composed:!0}))),super.disconnectedCallback()}closeDialog(){if(this._closePromise)return this._closePromise;let C=Promise.resolve(!0);return this._closePromise=C,this._close(),C}_content(C,H){switch(H){case"cleaning":return B5(C);case"rooms":return T5(C);case"station":return R5(C);case"maintenance":return F5(C);case"settings":return E5(C);case"history":return $5(C);case"remote":return D5(C)}}render(){let C=this.params;if(!C)return n;let{host:H,name:e}=C;return o`
      <div
        class="dialog-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label=${H.t(`sheet.${e}`)}
        @touchstart=${this._onTouchStart}
        @touchmove=${this._onTouchMove}
        @touchend=${this._onTouchEnd}
        @touchcancel=${this._onTouchEnd}
        @wheel=${this._onWheel}
      >
        <div class="dialog-header">
          <ha-icon-button
            .path=${f5}
            .label=${H.t("sheet.close")}
            @click=${this._close}
          ></ha-icon-button>
          <div class="dialog-title">
            ${H.t(`sheet.${e}`)}
          </div>
        </div>

        ${e==="remote"?n:o`<div class="dialog-tabs" role="tablist">
              ${U1.map(r=>o`<button
                  class="chip"
                  role="tab"
                  aria-selected=${r.name===e?"true":"false"}
                  aria-pressed=${r.name===e?"true":"false"}
                  @click=${()=>H.openSheet(r.name)}
                >
                  <ha-icon icon=${r.icon}></ha-icon>
                  <span>${H.t(`sheet.${r.name}`)}</span>
                </button>`)}
            </div>`}

        <div class="dialog-scroll">
          <div class="dialog-content">${this._content(H,e)}</div>
        </div>
      </div>
    `}};Z1.styles=[F1,J,g`
      :host {
        position: fixed;
        inset: 0;
        display: block;
        width: 100vw;
        height: 100dvh;
        min-height: 100vh;
        z-index: 2147483000;
        contain: strict;
        isolation: isolate;
        pointer-events: auto;
      }

      .dialog-backdrop {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100dvh;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        overflow: hidden;
        overscroll-behavior: none;
        background: var(--ha-dialog-surface-background, Canvas);
        color: var(--primary-text-color);
        touch-action: none;
        -webkit-tap-highlight-color: transparent;
      }

      .dialog-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: var(--ha-space-2, 8px);
        min-height: 56px;
        padding:
          var(--safe-area-inset-top, 0px)
          var(--safe-area-inset-right, 0px)
          0
          var(--safe-area-inset-left, 0px);
        box-sizing: border-box;
        background: Canvas;
        border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      }

      .dialog-title {
        flex: 1;
        min-width: 0;
        padding: 0 var(--ha-space-2, 8px);
        font-size: var(--ha-font-size-xl, 20px);
        font-weight: var(--ha-font-weight-medium, 500);
        line-height: 24px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .dialog-header ha-icon-button {
        flex: none;
        touch-action: manipulation;
      }

      .dialog-tabs {
        flex: none;
        display: flex;
        gap: var(--ha-space-1, 4px);
        padding: var(--ha-space-1, 4px) var(--ha-space-4, 16px) var(--ha-space-3, 12px);
        overflow-x: auto;
        scrollbar-width: none;
        border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        background: Canvas;
        overscroll-behavior-x: contain;
        touch-action: pan-x;
        -webkit-overflow-scrolling: touch;
      }

      .dialog-tabs::-webkit-scrollbar {
        display: none;
      }

      .dialog-tabs .chip {
        flex: none;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }

      .dialog-scroll {
        flex: 1;
        min-height: 0;
        overflow: auto;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
        touch-action: pan-y;
        scrollbar-width: thin;
      }

      .dialog-content {
        padding: 0 var(--ha-space-6, 24px) var(--ha-space-6, 24px);
      }

      @media (max-width: 600px) {
        .dialog-title {
          font-size: var(--ha-font-size-l, 18px);
        }

        .dialog-content {
          padding:
            0
            var(--ha-space-4, 16px)
            calc(var(--ha-space-6, 24px) + var(--safe-area-inset-bottom, 0px))
            var(--ha-space-4, 16px);
        }
      }
    `];var z3=/\b(?:\d{1,3}\.){3}\d{1,3}\b/g,N3=/\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi,I3=/[\w.+-]+@[\w-]+\.[\w.-]+/g,W3=/([?&](?:token|access_token|authSig)=)[^&"\s]+/g,U3=/^(serial(_number)?|sn|mac(_address)?|token|access_token|did|uid|ip(_address)?|ssid|bssid|password|api_key|host|username|email|cloud_.*|account.*)$/i;function S1(L){return typeof L=="string"?L.replace(W3,"$1REDACTED").replace(I3,"x@x").replace(z3,"x.x.x.x").replace(N3,"xx:xx:xx:xx:xx:xx"):Array.isArray(L)?L.map(S1):L&&typeof L=="object"?Object.fromEntries(Object.entries(L).map(([V,C])=>[V,U3.test(V)?"REDACTED":S1(C)])):L}function z5(L,V,C,H,e,r){let M=C.deviceId?L.devices?.[C.deviceId]:void 0,t=[...C.vacuum&&!C.all.includes(C.vacuum)?[C.vacuum]:[],...C.all].map(a=>{let A=L.states[a],d=L.entities?.[a];return{entity_id:a,translation_key:d?.translation_key??null,entity_category:d?.entity_category??null,hidden:d?.hidden??!1,state:A?.state??null,attributes:A?S1(A.attributes):null}}),i=e.model;return{generated_at:new Date().toISOString(),card:{version:H,config:S1(V)},home_assistant:{version:L.config?.version,language:L.language,locale:L.locale,dark_mode:L.themes?.darkMode??null},client:{user_agent:navigator.userAgent,viewport:[window.innerWidth,window.innerHeight],device_pixel_ratio:window.devicePixelRatio,card_width:Math.round(r),popover_api:f},robot:{device_id:C.deviceId??null,manufacturer:M?.manufacturer??null,model:M?.model??null,vacuum:C.vacuum??null,integration:u,integration_version:t5(L)??null,services:Object.keys(L.services?.[u]??{}).sort(),entities_found:C.all.length,global_keys:[...C.global.keys()].sort(),rooms_with_entities:[...C.rooms.keys()].sort((a,A)=>a-A)},rooms:L1(L,C),map:{map_data_entity:e.mapData??null,map_data_state:e.mapData?L.states[e.mapData]?.state??null:null,map_camera_entity:e.mapCamera??null,loaded:e.loaded,loading:e.loading,error:e.error??null,uses_image_fallback:e.usesImage,model:i?{kind:i.kind,rotation:i.rotation,bounds:i.bounds,rooms:i.kind==="vector"?i.segments.map(a=>a.id):i.rooms.map(a=>a.id),robot:i.kind==="vector"?!!i.robot:null,charger:i.kind==="vector"?!!i.charger:null,paths:i.kind==="vector"?i.paths.length:null}:null},entities:t}}function N5(L,V){let C=document.createElement("a");C.href=URL.createObjectURL(new Blob([JSON.stringify(L,null,2)],{type:"application/json"})),C.download=V,document.body.appendChild(C),C.click(),window.setTimeout(()=>{URL.revokeObjectURL(C.href),C.remove()},2e3)}function h1(L){let V=L.currentTarget;if(Math.abs(L.deltaY)<=Math.abs(L.deltaX)||V.scrollWidth<=V.clientWidth)return;let C=V.scrollWidth-V.clientWidth,H=Math.max(0,Math.min(C,V.scrollLeft+L.deltaY));H!==V.scrollLeft&&(L.preventDefault(),V.scrollLeft=H)}function _2(L){if(!(L instanceof HTMLElement))return;let V=L.scrollWidth-L.clientWidth;L.toggleAttribute("data-more-start",L.scrollLeft>1),L.toggleAttribute("data-more-end",L.scrollLeft<V-1)}var g1=L=>_2(L.currentTarget),Q1=new WeakMap;function f1(L){if(L.pointerType!=="mouse"||L.button!==0)return;let V=L.currentTarget;V.scrollWidth<=V.clientWidth||Q1.set(V,{pointerId:L.pointerId,startX:L.clientX,startLeft:V.scrollLeft,moved:!1})}function b1(L){let V=L.currentTarget,C=Q1.get(V);if(!C||C.pointerId!==L.pointerId)return;let H=L.clientX-C.startX;if(!C.moved){if(Math.abs(H)<5)return;C.moved=!0,V.setPointerCapture(L.pointerId),V.setAttribute("data-dragging","")}L.preventDefault(),V.scrollLeft=C.startLeft-H}function F(L){let V=L.currentTarget,C=Q1.get(V);if(!C||C.pointerId!==L.pointerId||(Q1.delete(V),V.removeAttribute("data-dragging"),!C.moved))return;let H=e=>{e.stopPropagation(),e.preventDefault()};V.addEventListener("click",H,{capture:!0,once:!0}),window.setTimeout(()=>V.removeEventListener("click",H,{capture:!0}),0)}var w=["all","rooms","zone","spot","goto"];var K1="0.1.16",q1="dreame-card",B2="dreame-card-editor",G3="https://github.com/fabioscarparo/dreame-vacuum-card/issues/new?template=bug_report.yml",Q3=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),K3=L=>Q3.has(L)?`var(--${L}-color)`:L,q3={all:"mdi:home-outline",rooms:"mdi:floor-plan",zone:"mdi:selection-drag",spot:"mdi:target",goto:"mdi:map-marker-outline"},I5=new Set(["no_error","none","0",""]),j3=new Set(["idle","completed","complete","off","standby","no_task","not_performed","drying_complete"]),W5=new Set(["installed","enabled","normal","ok","sufficient","available","idle"]),U5=["sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status"],G5=5e3,Y3=400,X3={forward:L=>({rotation:0,velocity:L?300:150}),back:L=>({rotation:0,velocity:L?-200:-100}),left:L=>({rotation:L?90:45,velocity:0}),right:L=>({rotation:L?-90:-45,velocity:0})},P2=[],Q5=48,J3=700;function C0(L,V){if(!Number.isFinite(L))return"mdi:battery-unknown";let C=Math.round(L/10)*10;return V?C>=100?"mdi:battery-charging-100":C<=0?"mdi:battery-charging-outline":`mdi:battery-charging-${C}`:C>=100?"mdi:battery":C<=0?"mdi:battery-outline":`mdi:battery-${C}`}var O1=class extends h{constructor(){super(...arguments);this.res={deviceName:"",global:new Map,rooms:new Map,all:[]};this.expanded=new Set;this._mode="all";this._selected=[];this._zones=[];this._repeats=1;this._pending=new Map;this._drafts=new Map;this._loader=new $1(()=>this._requestUpdate());this._options=new G(this,"select-menu");this.remoteFast=!1;this._obstaclePop=new G(this,"obstacle-pop",240);this._onVisibility=()=>{document.visibilityState==="visible"&&this._syncMap()}}static getConfigElement(){return document.createElement(B2)}static getStubConfig(C){let H=M5(C);return H?{device_id:H}:{}}_requestUpdate(){this.requestUpdate(),this._sheetDialog?.requestUpdate()}registerSheetDialog(C){this._sheetDialog=C}unregisterSheetDialog(C){this._sheetDialog===C&&(this._sheetDialog=void 0)}setConfig(C){if(!C)throw new Error("Invalid configuration");if(C.modes&&(!Array.isArray(C.modes)||C.modes.some(H=>!w.includes(H))))throw new Error(`modes must be a list of: ${w.join(", ")}`);this._config={...C},this._mode=C.default_mode&&w.includes(C.default_mode)?C.default_mode:C.modes?.[0]??"all",C.color?this.style.setProperty("--card-accent",K3(C.color)):this.style.removeProperty("--card-accent"),this._hass&&(this.res=H1(this._hass,this._config),this._syncMap()),this._requestUpdate()}set hass(C){let H=this._hass;this._hass=C,this._config&&((!H||H.entities!==C.entities||H.devices!==C.devices)&&(this.res=H1(C,this._config)),this._followFloor(),this._dropSettledPending(),this._syncMap(),(!H||this._changed(H,C))&&this._requestUpdate())}_followFloor(){let C=E1(this.vacuum);C!==void 0&&(this._floor!==void 0&&C!==this._floor&&this._clearSelection(),this._floor=C)}_syncMap(){let C=this._hass;if(!C||!this._config)return;let H=this.st(this.eid("camera.map_data")),e=s(H)?H.attributes.entity_picture:void 0,r=this.mapCamera?.attributes.frame_id,M=e?`${e}#${r??H?.last_updated??""}`:void 0,t=this.vacuum,i=Number(this.st(this.eid("sensor.cleaned_area"))?.state),a=!!t&&O.has(t.state)&&Number.isFinite(i)&&i>0;this._loader.update(C,e,M,a),this._usesImage()&&this._loadImage()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibility),this._syncMap()}get hass(){return this._hass}_changed(C,H){return C.entities!==H.entities||C.devices!==H.devices||C.locale!==H.locale||C.language!==H.language||C.themes!==H.themes?!0:this.res.all.some(e=>C.states[e]!==H.states[e])||!!this.res.vacuum&&C.states[this.res.vacuum]!==H.states[this.res.vacuum]}disconnectedCallback(){this._sheetDialog?.remove(),this._sheetDialog=void 0,super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibility),this._remoteHalt(!0),this._loader.dispose(),this._imageLoading=void 0;for(let C of this._drafts.values())window.clearTimeout(C.timer)}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6}}t(C,H){return Z(this._hass,C,H)}st(C){return C?this._hass?.states[C]:void 0}eid(C){return this.res.global.get(C)}roomEntity(C,H){return this.res.rooms.get(C)?.get(H)}get vacuum(){return this.st(this.res.vacuum)}get mapCamera(){return this.st(this.eid("camera.map"))}value(C){let H=this._drafts.get(C);if(H)return String(H.value);let e=this._pending.get(C);return e&&e.until>Date.now()?e.value:this.st(C)?.state}label(C,H){return V1(this.st(C),this.res.deviceName,H)}fmt(C,H){try{return this._hass?.formatEntityState?.(C,H)??H??C.state}catch{return H??C.state}}setOption(C,H){this._optimistic(C,H),this._call("select","select_option",{entity_id:C,option:H})}setSwitch(C,H){this._optimistic(C,H?"on":"off"),this._call("switch",H?"turn_on":"turn_off",{entity_id:C})}stepNumber(C,H){let e=this._drafts.get(C);e&&window.clearTimeout(e.timer);let r=window.setTimeout(()=>{this._drafts.delete(C),this._optimistic(C,String(H)),this._call("number","set_value",{entity_id:C,value:H})},J3);this._drafts.set(C,{value:H,timer:r}),this._requestUpdate()}press(C){this._call("button","press",{entity_id:C})}setTime(C,H){this._optimistic(C,H),this._call("time","set_value",{entity_id:C,time:H})}moreInfo(C){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:C},bubbles:!0,composed:!0}))}confirm(C){this.confirming=C,this._requestUpdate()}toggleExpanded(C){this.expanded.has(C)?this.expanded.delete(C):this.expanded.add(C),this._requestUpdate()}openMenu(C,H,e){this._options.open(C,H,e)}get menuFor(){return this._options.key}remoteStart(C){if(this.remoteDir===C)return;this._remoteHalt(!1),this.remoteDir=C;let H=()=>this._remoteSend(X3[C](this.remoteFast));H(),this._remoteTimer=window.setInterval(H,Y3),this._requestUpdate()}remoteStop(){this._remoteHalt(!0)}setRemoteFast(C){this.remoteFast=C,this._requestUpdate()}dock(){this._call("vacuum","return_to_base",{entity_id:this.res.vacuum})}_remoteHalt(C){window.clearInterval(this._remoteTimer),this._remoteTimer=void 0,C&&this.remoteDir&&this._remoteSend({rotation:0,velocity:0}),this.remoteDir&&(this.remoteDir=void 0,this._requestUpdate())}async _remoteSend(C){try{await this._hass?.callService(u,"vacuum_remote_control_move_step",{entity_id:this.res.vacuum,...C})}catch(H){this._remoteHalt(!1),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:H?.message??String(H)})},bubbles:!0,composed:!0}))}}get version(){return K1}get issueUrl(){return G3}get canCopy(){return!!navigator.clipboard?.writeText}get preferNativeSelects(){return this._sheet!==void 0}_debugInfo(){return z5(this._hass,this._config,this.res,K1,{mapData:this.eid("camera.map_data"),mapCamera:this.eid("camera.map"),loaded:!!this._loader.map,loading:this._loader.loading,error:this._loader.error,model:this._model(),usesImage:this._usesImage()},this.getBoundingClientRect().width)}downloadDebug(){let C=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");N5(this._debugInfo(),`dreame-vacuum-card-debug-${C}.json`)}async copyDebug(){try{await navigator.clipboard.writeText(JSON.stringify(this._debugInfo(),null,2)),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("about.copied")},bubbles:!0,composed:!0}))}catch(C){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:C?.message??String(C)})},bubbles:!0,composed:!0}))}}startShortcut(C){this._call(u,"vacuum_start_shortcut",{entity_id:this.res.vacuum,shortcut_id:C})}formatDate(C){let H=this._hass;if(!H||!Number.isFinite(C))return"";let e=H.locale??{language:H.language},r=e.time_format==="12"?!0:e.time_format==="24"?!1:void 0,M=e.time_zone==="server"?H.config?.time_zone:void 0;try{return new Intl.DateTimeFormat(e.language||H.language,{day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:r,timeZone:M}).format(new Date(C*1e3))}catch{return new Date(C*1e3).toLocaleString()}}async _call(C,H,e){try{await this._hass?.callService(C,H,e)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}_optimistic(C,H){this._pending.set(C,{value:H,until:Date.now()+G5}),window.setTimeout(()=>{this._dropSettledPending(),this._requestUpdate()},G5+50),this._requestUpdate()}_dropSettledPending(){let C=Date.now();for(let[H,e]of this._pending)(e.until<=C||this.st(H)?.state===e.value)&&this._pending.delete(H)}_modes(){let C=this._config?.modes?.length?this._config.modes:w,H=!!this._model();return C.filter(e=>H||e==="all"||e==="rooms")}get mode(){let C=this._modes();return C.includes(this._mode)?this._mode:C[0]??"all"}_setMode(C){this._mode=C,C!=="spot"&&C!=="goto"&&(this._point=void 0),this._requestUpdate()}_toggleRoom(C){if(this.mode!=="rooms"){if(!this._modes().includes("rooms"))return;this._mode="rooms",this._selected=[]}this._selected=this._selected.includes(C)?this._selected.filter(H=>H!==C):[...this._selected,C],this._requestUpdate()}_clearSelection(){this._selected=[],this._zones=[],this._point=void 0,this._requestUpdate()}get rooms(){let C=this._loader.map?.segments.map(H=>({id:H.id,name:H.name??`#${H.id}`}));return L1(this._hass,this.res,C)}_usesImage(){if(this._loader.map)return!1;let C=this.st(this.eid("camera.map_data"));return!s(C)||!!this._loader.error&&!this._loader.loading}_loadImage(){let C=this.mapCamera,H=s(C)?C.attributes.entity_picture:void 0;if(!H||H===this._image?.url||H===this._imageLoading||!Array.isArray(C?.attributes.calibration_points))return;this._imageLoading=H;let e=new Image;e.onload=()=>{this._imageLoading===H&&(this._image={url:H,width:e.naturalWidth,height:e.naturalHeight},this._imageLoading=void 0,this._requestUpdate())},e.onerror=()=>{this._imageLoading===H&&(this._imageLoading=void 0),this._requestUpdate()},e.src=this._hass?.hassUrl?this._hass.hassUrl(H):H}_model(){if(this._loader.map)return this._loader.map;if(!this._usesImage()||!this._image)return;let C=this.mapCamera;if(C)return(this._imageModel?.key!==C||this._imageModel.image!==this._image)&&(this._imageModel={key:C,image:this._image,model:d5(C.attributes,this._image.url,this._image.width,this._image.height)}),this._imageModel.model}_primary(){let C=this.vacuum,H=this.res.vacuum;if(!C||!s(C))return{label:this.t("action.start"),icon:"mdi:play"};let e=C.attributes;if(C.state==="cleaning"||C.state==="returning"&&!e.returning_paused)return{label:this.t("action.pause"),icon:"mdi:pause",run:()=>this._call("vacuum","pause",{entity_id:H})};if(C.state==="paused"||e.returning_paused)return{label:this.t("action.resume"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:H})};let r=this._repeats;switch(this.mode){case"rooms":{let M=this._selected.length;return{label:M===1?this.t("action.clean_room"):M?this.t("action.clean_rooms",{n:M}):this.t("action.start"),icon:"mdi:play",run:M?()=>this._call(u,"vacuum_clean_segment",{entity_id:H,segments:this._selected,repeats:r}):void 0}}case"zone":{let M=this._zones.length;return{label:M===1?this.t("action.clean_zone"):M?this.t("action.clean_zones",{n:M}):this.t("action.start"),icon:"mdi:play",run:M?()=>this._call(u,"vacuum_clean_zone",{entity_id:H,zone:this._zones,repeats:r}):void 0}}case"spot":return{label:this.t("action.clean_spot"),icon:"mdi:play",run:this._point?()=>this._call(u,"vacuum_clean_spot",{entity_id:H,points:[this._point],repeats:r}):void 0};case"goto":return{label:this.t("action.go_here"),icon:"mdi:map-marker-right-outline",run:this._point?()=>this._call(u,"vacuum_goto",{entity_id:H,x:this._point[0],y:this._point[1]}):void 0};default:return{label:this.t("action.start"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:H})}}}_hidden(C){return!!this._config?.hide?.includes(C)}render(){return!this._config||!this._hass?n:!this.res.deviceId&&!this.res.vacuum?o`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum"></ha-icon><div class="alert-text">${this.t("error.no_device")}</div></div></div></ha-card>`:this.vacuum?o`<ha-card>
      <div class="card">
        ${this._hidden("header")?n:this._header()}
        ${this._hidden("alerts")?n:this._alerts()}
        ${this._hidden("status")?n:this._status()}
        ${this._hidden("map")?n:this._map()}
        ${this._hidden("modes")?n:this._modesBar()}
        ${this._hidden("quick")?n:this._quick()}
        ${this._hidden("actions")?n:this._actions()}
        ${this._hidden("menu")?n:this._menu()}
      </div>
      ${this._sheet?n:this._selectMenu()}
      ${this._sheet?n:this._obstaclePanel()}
    </ha-card>
  `:o`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><div class="alert-text">${this.t("error.not_found")}</div></div></div></ha-card>`}_header(){let C=this.vacuum,H=this.st(this.eid("sensor.error")),e=C.state==="error"||s(H)&&!I5.has(H.state),r=O.has(C.state)||!!C.attributes.washing||!!C.attributes.drying,M=e?"var(--error-color, #db4437)":r?"var(--card-accent)":"var(--state-inactive-color, #9e9e9e)",t=this.st(this.eid("sensor.state")),i=this.st(this.eid("sensor.status")),a=[s(t)?this.fmt(t):s(i)?this.fmt(i):this.fmt(C)],A=this.st(this.eid("sensor.cleaning_progress"));O.has(C.state)&&s(A)&&Number(A.state)>0&&a.push(this.fmt(A));let d=this.st(this.eid("sensor.current_room"));C.state==="cleaning"&&s(d)&&a.push(d.state);let l=this._config.name||this.res.deviceName||String(C.attributes.friendly_name??""),p=this.st(this.eid("sensor.battery_level")),m=s(p)?Number(p.state):Number(C.attributes.battery_level??C.attributes.battery),v=this.st(this.eid("binary_sensor.charging_state"))?.state==="on"||!!C.attributes.charging,x=m<=15?"var(--error-color, #db4437)":m<=30?"var(--warning-color, #ffa600)":v?"var(--success-color, #43a047)":"var(--secondary-text-color)",S=this._config.icon||(e?"mdi:robot-vacuum-alert":"mdi:robot-vacuum"),b=()=>this.moreInfo(C.entity_id);return o`<div class="tile" style="--tile-color:${M}">
      <div class="tile-main" role="button" tabindex="0" @click=${b} @keydown=${Q(b)}>
        <div class="tile-icon"><ha-icon icon=${S}></ha-icon>${e?o`<span class="badge"><ha-icon icon="mdi:exclamation-thick"></ha-icon></span>`:n}</div>
        <div class="tile-info">
          <span class="primary">${l}</span>
          <span class="secondary">${a.filter(Boolean).join(" \xB7 ")}</span>
        </div>
      </div>
      ${Number.isFinite(m)?o`<button class="battery" style="--battery-color:${x}" title=${this.t("status.battery")}
            @click=${()=>this.moreInfo(p?.entity_id??C.entity_id)}>
            <ha-icon icon=${C0(m,v)}></ha-icon>${Math.round(m)}%
          </button>`:n}
    </div>`}_alerts(){let C=[],H=this.vacuum;s(H)||C.push({type:"warning",icon:"mdi:wifi-off",title:this.t("status.offline")});let e=this.st(this.eid("sensor.error")),r=this.eid("button.clear_warning");if(s(e)&&!I5.has(e.state)){let A=String(e.attributes.description??"");C.push({type:"error",icon:"mdi:alert-circle-outline",title:this.fmt(e),text:A&&A!==this.fmt(e)?A:void 0,entity:e.entity_id,action:r&&this.st(r)?.state!=="unavailable"?{label:this.label(r),run:()=>this.press(r)}:void 0})}else{let A=this.st(this.eid("binary_sensor.problem"));A?.state==="on"&&C.push({type:"warning",icon:"mdi:alert-outline",title:this.label(A.entity_id),text:[A.attributes.type,A.attributes.code].filter(Boolean).join(" "),entity:A.entity_id})}let M=this.st(this.eid("sensor.low_water_warning"));s(M)&&M.state!=="no_warning"&&C.push({type:"warning",icon:"mdi:water-alert-outline",title:this.fmt(M),entity:M.entity_id});for(let A of U5){let d=this.st(this.eid(A));s(d)&&!W5.has(d.state)&&C.push({type:"warning",icon:"mdi:alert-outline",title:`${this.label(d.entity_id)}: ${this.fmt(d)}`,entity:d.entity_id})}let t=this.st(this.eid("binary_sensor.maintenance")),i=t?.state==="on"?t.attributes.items??[]:[],a=I1([...q.map(A=>y2(this,A)).filter(({left:A})=>s(A)&&Number(A.state)<=5),...i.map(A=>N1(this,A))]);return a.length&&C.push({type:"info",icon:"mdi:wrench-clock",title:this.t("sheet.maintenance"),text:a.map(A=>W1(this,A)).join(" \xB7 "),action:{label:this.t("common.more_info"),run:()=>this._openSheet("maintenance")}}),C.length?o`<div class="alerts">
      ${C.map(A=>o`<div class="alert ${A.type}" role=${A.type==="error"?"alert":"status"}>
        <ha-icon icon=${A.icon}></ha-icon>
        <div class="alert-text" role=${A.entity?"button":n} tabindex=${A.entity?"0":n}
          @click=${()=>A.entity&&this.moreInfo(A.entity)} @keydown=${Q(()=>A.entity&&this.moreInfo(A.entity))}>
          <div class="alert-title">${A.title}</div>
          ${A.text?o`<div>${A.text}</div>`:n}
        </div>
        ${A.action?o`<button class="text-button" @click=${A.action.run}>${A.action.label}</button>`:n}
      </div>`)}
    </div>`:n}_status(){let C=this.vacuum;if(!s(C))return n;let H=[],e=(t,i,a,A)=>{let d=this.st(this.eid(t));s(d)&&H.push(o`<button class="chip" @click=${()=>this.moreInfo(d.entity_id)}>
        <ha-icon icon=${i}></ha-icon>${A?o`<span class="label">${A}</span>`:n}<span>${a??this.fmt(d)}</span>
      </button>`)},r=O.has(C.state);if(r){let t=this.st(this.eid("sensor.cleaning_progress"));s(t)&&Number(t.state)>0&&e("sensor.cleaning_progress","mdi:progress-check"),e("sensor.cleaned_area","mdi:texture-box"),e("sensor.cleaning_time","mdi:timer-outline"),C.state==="cleaning"&&e("sensor.current_room","mdi:map-marker-outline")}for(let[t,i]of[["sensor.self_wash_base_status","mdi:water-sync"],["sensor.auto_empty_status","mdi:delete-empty-outline"],["sensor.drainage_status","mdi:water-pump"],["sensor.dust_bag_drying_status","mdi:sack"]]){let a=this.st(this.eid(t));s(a)&&!j3.has(a.state)&&e(t,i)}let M=this.st(this.eid("sensor.drying_progress"));if(s(M)&&Number(M.state)>0){let t=this.st(this.eid("sensor.drying_left"));e("sensor.drying_progress","mdi:fan",`${this.fmt(M)}${s(t)?` \xB7 ${this.fmt(t)}`:""}`,this.t("status.drying"))}if(!r){let t=this.st(this.eid("sensor.cleaned_area")),i=this.st(this.eid("sensor.cleaning_time"));s(t)&&Number(t.state)>0&&e("sensor.cleaned_area","mdi:history",[this.fmt(t),s(i)?this.fmt(i):""].filter(Boolean).join(" \xB7 "),this.t("status.last_run"))}return H.length?o`<div class="chips">${H}</div>`:n}_map(){let C=this._model(),H=this.mode;if(C){let t=this._config,i=(((C.rotation??0)+(t.rotate??0))%360+360)%360,a=D1(C.bounds,i),A=Math.min(1.8,Math.max(.8,(a.maxX-a.minX)/Math.max(1,a.maxY-a.minY))),d=t.map_height?`height:${Number(t.map_height)}px`:`height:calc(100cqw / ${A.toFixed(3)} + ${Q5}px)`,l="";H==="zone"?l=this._zones.length>=z1?this.t("map.max_zones",{n:z1}):this.t(this._zones.length?"hint.zone_edit":"hint.zone"):H==="spot"&&!this._point?l=this.t("hint.spot"):H==="goto"&&!this._point&&(l=this.t("hint.goto"));let p=H==="rooms"?this._roomChips("map-rooms"):H==="all"?this._orderStrip():n,m=this._mapExtras();return o`<div class="map-wrap">
          <dreame-card-map
            style=${d}
            .model=${C}
            .mode=${H}
            .rooms=${this.rooms}
            .selected=${this._selected}
            .zones=${this._zones}
            .point=${this._point}
            .extraRotation=${t.rotate??0}
            .insetBottom=${Q5}
            .showPath=${t.show_path!==!1}
            .showRestrictions=${t.show_restrictions!==!1}
            .showLabels=${t.show_room_labels!==!1}
            .furniture=${t.show_furniture===!1?P2:m.furniture}
            .carpets=${t.show_furniture===!1?P2:m.carpets}
            .obstacles=${t.show_obstacles===!1?P2:m.obstacles}
            @obstacle-tap=${v=>this._obstaclePop.open(v.detail.id,v.detail.anchor,v.detail.keyboard)}
            .labels=${{zoomIn:this.t("map.zoom_in"),zoomOut:this.t("map.zoom_out"),fit:this.t("map.fit"),deleteZone:this.t("map.delete_zone"),editZone:this.t("map.edit_zone")}}
            @room-tap=${v=>this._toggleRoom(v.detail.id)}
            @zones-change=${v=>{this._zones=v.detail.zones,this._requestUpdate()}}
            @point-change=${v=>{this._point=v.detail.point,this._requestUpdate()}}
          ></dreame-card-map>
          ${this._targetTools("map-tools")}
          ${p!==n?p:l?o`<div class="map-hint">${l}</div>`:n}
        </div>
        ${C.kind==="image"?o`<div class="map-note">${this.t("map.static_hint")}</div>`:n}`}let e=!!this.eid("camera.map_data")||!!this.eid("camera.map"),r=this._loader.loading||!!this._imageLoading,M=e?o`<div class="map-wrap"><div class="map-placeholder">
          <ha-icon icon=${r?"mdi:map-clock-outline":"mdi:map-marker-off-outline"}></ha-icon>
          <span>${this.t(r?"map.loading":"map.unavailable")}</span>
          ${!r&&!this.eid("camera.map_data")?o`<span>${this.t("map.static_hint")}</span>`:n}
        </div></div>`:n;return o`${M}${this._roomChips("chips")}`}_cleaningOrder(){let C=this.rooms.filter(r=>!r.hidden),H=r=>Number(this.value(this.roomEntity(r.id,"select.order")??""));if(C.every(r=>Number.isFinite(H(r))))return[...C].sort((r,M)=>H(r)-H(M));let e=this.vacuum?.attributes.cleaning_sequence;if(Array.isArray(e)&&e.length){let r=new Map(e.map((M,t)=>[Number(M),t]));return[...C].sort((M,t)=>(r.get(M.id)??99)-(r.get(t.id)??99))}return C}_orderStrip(){let C=this._cleaningOrder();if(C.length<2)return n;let H=this.vacuum,e=!!H&&O.has(H.state),r=e?Number(H.attributes.current_segment):NaN,M=new Set(e&&Array.isArray(H.attributes.completed_segments)?H.attributes.completed_segments.map(Number):[]),t=this.t("group.order");return o`<div class="map-rooms" role="group" aria-label=${t} @wheel=${h1} @scroll=${g1}
      @pointerdown=${f1} @pointermove=${b1} @pointerup=${F} @pointercancel=${F}>
      <span class="strip-label" title=${t}><ha-icon icon="mdi:sort-numeric-ascending"></ha-icon><span>${t}</span></span>
      ${C.map((i,a)=>{let A=M.has(i.id);return o`<button
          class="chip ${A?"done":""}"
          aria-current=${i.id===r?"true":n}
          title=${`${a+1}. ${i.name}`}
          @click=${()=>this._openRoom(i.id)}
        >
          <span class="order ${A?"check":""}">${A?o`<ha-icon icon="mdi:check"></ha-icon>`:a+1}</span><span>${i.name}</span>
        </button>`})}
    </div>`}_scrollStripToCurrent(){let C=this.renderRoot.querySelector('.map-rooms .chip[aria-current="true"]'),H=C?.title;if(!C||H===this._stripRoom){C||(this._stripRoom=void 0);return}this._stripRoom=H;let e=C.parentElement,r=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;e.scrollTo({left:C.offsetLeft-(e.clientWidth-C.offsetWidth)/2,behavior:r?"auto":"smooth"})}_openRoom(C){this.expanded.add(`room-${C}`),this._openSheet("rooms")}_mapExtras(){let C=this.mapCamera;if(!this._extrasCache||this._extrasCache.key!==C){let H=C?.attributes;this._extrasCache={key:C,furniture:m5(H),carpets:l5(H),obstacles:s5(H)}}return this._extrasCache}_obstaclePanel(){let C=this._mapExtras().obstacles.find(e=>e.id===this._obstaclePop.key),H=C?o`${C.picture?o`<img class="obstacle-photo" src=${C.picture} alt=${C.type??""} />`:o`<div class="obstacle-photo none"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
          <div class="obstacle-info">
            <strong>${C.type??this.t("obstacle.unknown")}</strong>
            <span class="muted">${[C.room,C.possibility!==void 0?this.t("obstacle.confidence",{n:C.possibility}):""].filter(Boolean).join(" \xB7 ")}</span>
            ${C.ignored?o`<span class="muted">${this.t("obstacle.ignored")}</span>`:n}
          </div>`:n;return this._obstaclePop.render(H,"dialog",C?.type??this.t("obstacle.unknown"))}_roomChips(C){let H=this.rooms.filter(e=>!e.hidden);return this.mode!=="rooms"||!H.length?n:o`<div class=${C} role="group" aria-label=${this.t("mode.rooms")} @wheel=${h1} @scroll=${g1}
      @pointerdown=${f1} @pointermove=${b1} @pointerup=${F} @pointercancel=${F}>
      ${H.map(e=>{let r=this._selected.indexOf(e.id);return o`<button class="chip" aria-pressed=${r>=0?"true":"false"} style="--chip-color:${t1(e.id)}" @click=${()=>this._toggleRoom(e.id)}>
          ${r>=0?o`<span class="order">${r+1}</span>`:o`<ha-icon icon=${e.icon||"mdi:home-outline"}></ha-icon>`}<span>${e.name}</span>
        </button>`})}
    </div>`}_floorChip(){let C=this.eid("select.selected_map"),H=this.st(C),e=H?.attributes.options??[];if(!C||!T(H)||e.length<2)return n;let r=this.label(C),M=this.value(C)??H.state,t=`${r}: ${this.fmt(H,M)}`,i=o`<ha-icon icon="mdi:layers-outline"></ha-icon><span class="chip-value">${this.fmt(H,M)}</span>`,a=this.vacuum;if(a&&O.has(a.state))return o`<span class="chip floor" title=${t}>${i}</span>`;if(!f)return o`<label class="chip floor" title=${t}>${i}<ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>
        <select aria-label=${r} .value=${M} @change=${d=>this.setOption(C,d.target.value)}>
          ${e.map(d=>o`<option value=${d} ?selected=${d===M}>${this.fmt(H,d)}</option>`)}
        </select>
      </label>`;let A=this.menuFor===C;return o`<button class="chip floor" aria-haspopup="listbox" aria-expanded=${A?"true":"false"} aria-label=${t} title=${t}
      @click=${d=>this.openMenu(C,d.currentTarget,d.detail===0)}>
      ${i}<ha-icon class="chevron" icon=${A?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}_targetTools(C){let H=this.mode,e=H==="rooms"||H==="zone"||H==="spot",r=this._selected.length||this._zones.length||this._point,M=this._floorChip();if(!e&&!r&&M===n)return n;let t=`${this.t("action.passes")} \xD7${this._repeats}`;return o`<div class=${C}>
      ${M}
      ${e?o`<button class="chip" aria-label=${t} title=${t} @click=${()=>{this._repeats=this._repeats%3+1,this._requestUpdate()}}>
            <ha-icon icon="mdi:repeat"></ha-icon><span>×${this._repeats}</span>
          </button>`:n}
      ${r?o`<button class="chip" aria-label=${this.t("action.clear")} title=${this.t("action.clear")} @click=${()=>this._clearSelection()}>
            <ha-icon icon="mdi:close-circle-outline"></ha-icon><span>${this.t("action.clear")}</span>
          </button>`:n}
    </div>`}_modesBar(){let C=this._modes();if(C.length<2)return n;let H=this.mode;return o`<div class="segmented" role="radiogroup">
        ${C.map(e=>o`<button class="option" role="radio" aria-checked=${H===e?"true":"false"} aria-label=${this.t(`mode.${e}`)} title=${this.t(`mode.${e}`)} @click=${()=>this._setMode(e)}>
          <ha-icon icon=${q3[e]}></ha-icon><span>${this.t(`mode.${e}`)}</span>
        </button>`)}
      </div>
      ${this._model()?n:this._targetTools("chips")}`}_quick(){let C=k2.map(e=>this.eid(e)).filter(e=>!!e&&T(this.st(e))),H=this.value(this.eid("switch.customized_cleaning")??"")==="on";return!C.length&&!H?n:o`<div class="quick">
      ${C.map(e=>{let r=this.st(e),M=this.label(e),t=e.startsWith("number.")?O2(this,r,M):b2(this,r,M);return o`<div class="quick-item"><span class="quick-label">${M}</span>${t}</div>`})}
      ${H?o`<button class="chip quick-note" @click=${()=>this._openSheet("rooms")}>
            <ha-icon icon="mdi:tune-vertical"></ha-icon><span>${this.t("rooms.customize")}</span>
          </button>`:n}
    </div>`}_actions(){let C=this.vacuum,H=this._primary(),e=this.res.vacuum,r=s(C),M=r&&O.has(C.state),t=r&&C.state!=="docked"&&C.state!=="returning";return o`<div class="actions">
      <button class="button primary" ?disabled=${!H.run} @click=${()=>H.run?.()}>
        <ha-icon icon=${H.icon}></ha-icon><span>${H.label}</span>
      </button>
      ${M?o`<button class="button icon" aria-label=${this.t("action.stop")} title=${this.t("action.stop")} @click=${()=>this._call("vacuum","stop",{entity_id:e})}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:n}
      <button class="button icon" ?disabled=${!t} aria-label=${this.t("action.dock")} title=${this.t("action.dock")} @click=${()=>this._call("vacuum","return_to_base",{entity_id:e})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      <button class="button icon" ?disabled=${!r} aria-label=${this.t("action.locate")} title=${this.t("action.locate")} @click=${()=>this._call("vacuum","locate",{entity_id:e})}>
        <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
      </button>
      ${this._hass?.services?.[u]?.vacuum_remote_control_move_step?o`<button class="button icon" ?disabled=${!r} aria-label=${this.t("sheet.remote")} title=${this.t("sheet.remote")} @click=${()=>this._openSheet("remote")}>
            <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
          </button>`:n}
    </div>`}_menu(){let C=q.some(r=>{let M=this.st(this.eid(`sensor.${r.key}_left`));return s(M)&&Number(M.state)<=10}),H=U5.some(r=>{let M=this.st(this.eid(r));return s(M)&&!W5.has(M.state)}),e={maintenance:C||this.st(this.eid("binary_sensor.maintenance"))?.state==="on",station:H};return o`<div class="menu">
      ${U1.map(r=>o`<button class="menu-item" @click=${()=>this._openSheet(r.name)}>
        ${e[r.name]?o`<span class="dot"></span>`:n}
        <ha-icon icon=${r.icon}></ha-icon><span>${this.t(`sheet.${r.name}`)}</span>
      </button>`)}
    </div>`}_openSheet(C){this._options.close(),C!=="remote"&&this._remoteHalt(!0),this._sheet=C,this.confirming=void 0,this._requestUpdate(),this.dispatchEvent(new CustomEvent("show-dialog",{detail:{dialogTag:G1,dialogImport:()=>Promise.resolve(),dialogParams:{host:this,name:C},addHistory:!1},bubbles:!0,composed:!0}))}openSheet(C){this._openSheet(C)}closeSheet(){this._closeSheet()}_closeSheet(){this._options.close(),this._remoteHalt(!0),this._sheet=void 0,this.confirming=void 0,this._requestUpdate()}_selectMenu(){let C=this.menuFor,H=this.st(C),e=C?this.value(C):void 0,r=H?.attributes.options??[],M=H&&C?r.map(t=>o`<button
          class="menu-option"
          role="option"
          aria-selected=${t===e?"true":"false"}
          @click=${()=>{t!==e&&this.setOption(C,t),this._options.close()}}
        >
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(H,t)}</span>
        </button>`):n;return this._options.render(M,"listbox",C?this.label(C):"")}};O1.styles=[F1,J];var H0=["header","alerts","status","map","modes","quick","actions","menu"],K5={show_path:!0,show_restrictions:!0,show_room_labels:!0,show_furniture:!0,show_obstacles:!0,rotate:0,map_height:0};async function V0(){if(customElements.get("ha-form"))return;await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}function L0(L){let V=w.map(C=>({value:C,label:Z(L,`mode.${C}`)}));return[{name:"device_id",required:!0,selector:{device:{filter:{integration:u}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"color",selector:{ui_color:{include_none:!1,include_state:!1}}},{name:"modes",selector:{select:{multiple:!0,mode:"list",options:V}}},{name:"default_mode",selector:{select:{mode:"dropdown",options:V}}},{type:"expandable",name:"",flatten:!0,title:Z(L,"editor.map_options"),icon:"mdi:map-outline",schema:[{name:"show_room_labels",selector:{boolean:{}}},{name:"show_path",selector:{boolean:{}}},{name:"show_restrictions",selector:{boolean:{}}},{name:"show_furniture",selector:{boolean:{}}},{name:"show_obstacles",selector:{boolean:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:["0","90","180","270"].map(C=>({value:C,label:`${C}\xB0`}))}}},{name:"map_height",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}}]},{name:"hide",selector:{select:{multiple:!0,mode:"list",options:H0.map(C=>({value:C,label:Z(L,`editor.section.${C}`)}))}}}]}var j1=class extends HTMLElement{setConfig(V){this._config=V,this._render()}set hass(V){this._hass=V,this._render()}connectedCallback(){V0().then(()=>customElements.whenDefined("ha-form")).then(()=>this._render())}_render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",C=>this._changed(C.detail.value)),this.appendChild(this._form));let V=this._hass;this._form.hass=V,this._form.data={...K5,modes:w,...this._config,rotate:String(this._config.rotate??0)},this._form.schema=L0(V),this._form.computeLabel=C=>Z(V,`editor.${C.name}`)}_changed(V){let C={...V};C.rotate!==void 0&&(C.rotate=Number(C.rotate)||0),C.map_height!==void 0&&(C.map_height=Number(C.map_height)||0),Array.isArray(C.modes)&&w.every(H=>C.modes.includes(H))&&C.modes.length===w.length&&delete C.modes;for(let[H,e]of Object.entries(K5))C[H]===e&&delete C[H];for(let H of Object.keys(C)){let e=C[H];(e===""||e===void 0||e===null||Array.isArray(e)&&!e.length)&&delete C[H]}this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:C},bubbles:!0,composed:!0}))}};var J1="dreame-card-rooms-feature",C2="dreame-card-setting-feature",H2="dreame-card-station-feature",T2="dreame-card-setting-feature-editor",R2="dreame-card-station-feature-editor",e0=["cleaning_mode","suction_level","cleangenius","cleaning_route","mop_pad_humidity","mop_pressure","water_temperature","washing_mode","drying_time","auto_empty_mode","self_clean_frequency","carpet_cleaning","selected_map"],F2=g`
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
`,E=class extends h{constructor(){super(...arguments);this._resKey=[]}setConfig(C){if(!C)throw new Error("Invalid configuration");this._config=C}get entityId(){return this.context?.entity_id??this.stateObj?.entity_id}get res(){let C=this.hass,H=[C.entities,C.devices,this.entityId];return(!this._res||H.some((e,r)=>e!==this._resKey[r]))&&(this._res=H1(C,{type:"custom:dreame-card",entity:this.entityId}),this._resKey=H),this._res}st(C){return C?this.hass?.states[C]:void 0}eid(C){return this.res.global.get(C)}fmt(C,H){try{return this.hass?.formatEntityState?.(C,H)??H??C.state}catch{return H??C.state}}async call(C,H,e){try{await this.hass?.callService(C,H,e)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:Z(this.hass,"error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}shouldUpdate(C){if(!this.hass||!this.entityId)return!1;if(C.size!==1||!C.has("hass"))return!0;let H=C.get("hass");if(!H||H.entities!==this.hass.entities||H.locale!==this.hass.locale||H.language!==this.hass.language)return!0;let e=this.res;return[e.vacuum,...e.all].some(r=>!!r&&H.states[r]!==this.hass.states[r])}};E.properties={hass:{attribute:!1},context:{attribute:!1},stateObj:{attribute:!1},_config:{state:!0}};var a1=class extends E{constructor(){super(),this._selected=[]}static getStubConfig(){return{type:`custom:${J1}`}}willUpdate(){let V=this.hass&&this.entityId?E1(this.st(this.res.vacuum)):void 0;V!==void 0&&(this._floor!==void 0&&V!==this._floor&&(this._selected=[]),this._floor=V)}updated(){_2(this.renderRoot.querySelector(".rooms"))}toggle(V){this._selected=this._selected.includes(V)?this._selected.filter(C=>C!==V):[...this._selected,V]}clean(){!this._selected.length||!this.res.vacuum||(this.call(u,"vacuum_clean_segment",{entity_id:this.res.vacuum,segments:this._selected}),this._selected=[])}render(){let V=L1(this.hass,this.res).filter(e=>!e.hidden);if(!V.length)return n;let C=this._selected.length,H=C===1?Z(this.hass,"action.clean_room"):C?Z(this.hass,"action.clean_rooms",{n:C}):Z(this.hass,"hint.rooms");return o`
      <div class="rooms" role="group" aria-label=${Z(this.hass,"mode.rooms")} @wheel=${h1} @scroll=${g1}
        @pointerdown=${f1} @pointermove=${b1} @pointerup=${F} @pointercancel=${F}>
        ${V.map(e=>{let r=this._selected.indexOf(e.id);return o`<button class="room tinted ${r>=0?"on":""}" aria-pressed=${r>=0?"true":"false"} @click=${()=>this.toggle(e.id)}>
            ${r>=0?o`<span class="order">${r+1}</span>`:o`<ha-icon icon=${e.icon||"mdi:home-outline"}></ha-icon>`}<span>${e.name}</span>
          </button>`})}
      </div>
      <button class="play" ?disabled=${!C} aria-label=${H} title=${H} @click=${()=>this.clean()}><ha-icon icon="mdi:play"></ha-icon></button>
    `}};a1.properties={...E.properties,_selected:{state:!0}},a1.styles=[F2,g`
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
    `];var y1=class extends E{constructor(){super(...arguments);this._menu=new G(this,"select-menu")}static getStubConfig(){return{type:`custom:${C2}`,setting:"cleaning_mode"}}static getConfigElement(){return document.createElement(T2)}get entity(){return this.st(this.eid(`select.${this._config?.setting||"cleaning_mode"}`))}render(){let C=this.entity;if(!T(C))return n;let H=V1(C,this.res.deviceName),e=C.attributes.options??[],r=this._config?.setting==="selected_map"&&O.has(this.st(this.res.vacuum)?.state??""),M=i=>{i!==C.state&&this.call("select","select_option",{entity_id:C.entity_id,option:i}),this._menu.close()},t=o`<ha-state-icon .hass=${this.hass} .stateObj=${C}></ha-state-icon><span class="name">${H}</span><span class="value">${this.fmt(C)}</span><ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>`;return f?o`
      <button class="select tinted" ?disabled=${r} aria-haspopup="listbox" aria-expanded=${this._menu.key?"true":"false"} aria-label=${`${H}: ${this.fmt(C)}`}
        @click=${i=>this._menu.open(C.entity_id,i.currentTarget,i.detail===0)}>${t}</button>
      ${this._menu.render(e.map(i=>o`<button class="menu-option" role="option" aria-selected=${i===C.state?"true":"false"} @click=${()=>M(i)}>
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(C,i)}</span>
        </button>`),"listbox",H)}
    `:o`<label class="select tinted">${t}<select aria-label=${H} ?disabled=${r} .value=${C.state} @change=${i=>M(i.target.value)}>
        ${e.map(i=>o`<option value=${i} ?selected=${i===C.state}>${this.fmt(C,i)}</option>`)}
      </select></label>`}};y1.styles=[F2,J,g`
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
    `];var A1=class extends E{static getStubConfig(){return{type:`custom:${H2}`}}static getConfigElement(){return document.createElement(R2)}get buttons(){let C=(this._config?.actions?.length?this._config.actions.map(H=>`button.${H}`):o1).map(H=>this.st(this.eid(H))).filter(H=>!!H&&H.state!=="unavailable");return this._config?.actions?.length?C:C.slice(0,4)}press(V){this.call("button","press",{entity_id:V.entity_id}),this._pressed=V.entity_id,window.clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._pressed=void 0,1500)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}render(){let V=this.buttons;return!V.length||!s(this.st(this.res.vacuum))?n:o`${V.map(C=>{let H=V1(C,this.res.deviceName);return o`<button class="action tinted ${this._pressed===C.entity_id?"pressed":""}" aria-label=${H} title=${H} @click=${()=>this.press(C)}>
        <ha-state-icon .hass=${this.hass} .stateObj=${C}></ha-state-icon>
      </button>`})}`}};A1.properties={...E.properties,_pressed:{state:!0}},A1.styles=[F2,g`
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
    `];var Y1=class extends HTMLElement{setConfig(V){this._config=V,this.render()}set hass(V){this._hass=V,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}render(){!this._hass||!this._config||!customElements.get("ha-form")||(this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",V=>{let C={...this._config,...V.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:C},bubbles:!0,composed:!0}))}),this.appendChild(this._form)),this._form.hass=this._hass,this._form.data={setting:"cleaning_mode",...this._config},this._form.schema=[{name:"setting",required:!0,selector:{select:{mode:"dropdown",options:e0.map(V=>({value:V,label:C1(V)}))}}}],this._form.computeLabel=()=>Z(this._hass,"editor.setting"))}},X1=class extends HTMLElement{constructor(){super(...arguments);this._optionsKey=[]}setConfig(C){this._config=C,this.render()}set hass(C){this._hass=C,this.render()}set context(C){this._context=C,this.render()}set stateObj(C){this._stateObj=C,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}get entityId(){return this._context?.entity_id??this._stateObj?.entity_id}get stationOptions(){let C=this._hass,H=[C.entities,C.devices,C.language,this.entityId];if(!this._options||H.some((e,r)=>e!==this._optionsKey[r])){let e=H1(C,{type:"custom:dreame-card",entity:this.entityId}),r=[];for(let M of o1){let t=C.states[e.global.get(M)??""];t&&r.push({value:M.slice(7),label:V1(t,e.deviceName)})}this._options=r.length?r:o1.map(M=>({value:M.slice(7),label:C1(M.slice(7))})),this._optionsKey=H}return this._options}render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",e=>this.changed(e.detail.value?.actions)),this.appendChild(this._form));let C=this._config.actions??[],H=[...this.stationOptions];for(let e of C)H.some(r=>r.value===e)||H.push({value:e,label:C1(e)});this._form.hass=this._hass,this._form.data={actions:C},this._form.schema=[{name:"actions",selector:{select:{multiple:!0,mode:"list",options:H}}}],this._form.computeLabel=()=>Z(this._hass,"editor.station_actions"),this._form.computeHelper=()=>Z(this._hass,"editor.station_actions_helper")}changed(C){let H={...this._config},e=Array.isArray(C)?C.map(String):[];if(e.length){let r=[...this.stationOptions.map(M=>M.value),...this._config?.actions??[]];H.actions=e.sort((M,t)=>r.indexOf(M)-r.indexOf(t))}else delete H.actions;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:H},bubbles:!0,composed:!0}))}};function q5(L,V){let C=typeof L?.entity_id=="string"?L.entity_id:V?.entity_id;if(typeof C!="string"||!C.startsWith("vacuum."))return!1;let H=L?.entities?.[C]?.platform;return H===void 0||H===u}var r0="dreame-card-map";function j5(){let L=window.customElements,V=[[r0,M1],[B2,j1],[J1,a1],[C2,y1],[T2,Y1],[H2,A1],[R2,X1],[q1,O1],[G1,Z1]];for(let[C,H]of V)L.get(C)||L.define(C,H)}window.customElements.get("home-assistant")||window.customElements.get("hc-main")?j5():Promise.race([window.customElements.whenDefined("home-assistant"),window.customElements.whenDefined("hc-main"),new Promise(L=>setTimeout(L,3e4))]).then(j5);var $=window;$.customCards=$.customCards||[];$.customCards.some(L=>L.type===q1)||$.customCards.push({type:q1,name:"Dreame Card",description:"Map, cleaning, station and maintenance of Dreame robots (dreame-vacuum integration).",preview:!0,documentationURL:"https://github.com/fabioscarparo/dreame-vacuum-card"});$.customCardFeatures=$.customCardFeatures||[];for(let L of[{type:J1,name:"Dreame Card rooms",configurable:!1},{type:C2,name:"Dreame Card setting",configurable:!0},{type:H2,name:"Dreame Card station",configurable:!0}])$.customCardFeatures.some(V=>V.type===L.type)||$.customCardFeatures.push({...L,supported:q5});console.info(`%c DREAME-CARD %c ${K1} `,"color: #fff; background: #009688; font-weight: 500","");
