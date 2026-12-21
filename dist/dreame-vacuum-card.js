var Ne=globalThis,Oe=Ne.ShadowRoot&&(Ne.ShadyCSS===void 0||Ne.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,at=Symbol(),Vt=new WeakMap,_e=class{constructor(i,e,t){if(this._$cssResult$=!0,t!==at)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=i,this.t=e}get styleSheet(){let i=this.o,e=this.t;if(Oe&&i===void 0){let t=e!==void 0&&e.length===1;t&&(i=Vt.get(e)),i===void 0&&((this.o=i=new CSSStyleSheet).replaceSync(this.cssText),t&&Vt.set(e,i))}return i}toString(){return this.cssText}},Ft=n=>new _e(typeof n=="string"?n:n+"",void 0,at),T=(n,...i)=>{let e=n.length===1?n[0]:i.reduce((t,o,r)=>t+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+n[r+1],n[0]);return new _e(e,n,at)},jt=(n,i)=>{if(Oe)n.adoptedStyleSheets=i.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of i){let t=document.createElement("style"),o=Ne.litNonce;o!==void 0&&t.setAttribute("nonce",o),t.textContent=e.cssText,n.appendChild(t)}},ct=Oe?n=>n:n=>n instanceof CSSStyleSheet?(i=>{let e="";for(let t of i.cssRules)e+=t.cssText;return Ft(e)})(n):n;var{is:io,defineProperty:oo,getOwnPropertyDescriptor:no,getOwnPropertyNames:ro,getOwnPropertySymbols:so,getPrototypeOf:ao}=Object,Ie=globalThis,Kt=Ie.trustedTypes,co=Kt?Kt.emptyScript:"",lo=Ie.reactiveElementPolyfillSupport,ye=(n,i)=>n,lt={toAttribute(n,i){switch(i){case Boolean:n=n?co:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,i){let e=n;switch(i){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},Zt=(n,i)=>!io(n,i),Bt={attribute:!0,type:String,converter:lt,reflect:!1,useDefault:!1,hasChanged:Zt};Symbol.metadata??=Symbol("metadata"),Ie.litPropertyMetadata??=new WeakMap;var L=class extends HTMLElement{static addInitializer(i){this._$Ei(),(this.l??=[]).push(i)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(i,e=Bt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(i)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(i,e),!e.noAccessor){let t=Symbol(),o=this.getPropertyDescriptor(i,t,e);o!==void 0&&oo(this.prototype,i,o)}}static getPropertyDescriptor(i,e,t){let{get:o,set:r}=no(this.prototype,i)??{get(){return this[e]},set(s){this[e]=s}};return{get:o,set(s){let c=o?.call(this);r?.call(this,s),this.requestUpdate(i,c,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(i){return this.elementProperties.get(i)??Bt}static _$Ei(){if(this.hasOwnProperty(ye("elementProperties")))return;let i=ao(this);i.finalize(),i.l!==void 0&&(this.l=[...i.l]),this.elementProperties=new Map(i.elementProperties)}static finalize(){if(this.hasOwnProperty(ye("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ye("properties"))){let e=this.properties,t=[...ro(e),...so(e)];for(let o of t)this.createProperty(o,e[o])}let i=this[Symbol.metadata];if(i!==null){let e=litPropertyMetadata.get(i);if(e!==void 0)for(let[t,o]of e)this.elementProperties.set(t,o)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let o=this._$Eu(e,t);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(i){let e=[];if(Array.isArray(i)){let t=new Set(i.flat(1/0).reverse());for(let o of t)e.unshift(ct(o))}else i!==void 0&&e.push(ct(i));return e}static _$Eu(i,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof i=="string"?i.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(i=>i(this))}addController(i){(this._$EO??=new Set).add(i),this.renderRoot!==void 0&&this.isConnected&&i.hostConnected?.()}removeController(i){this._$EO?.delete(i)}_$E_(){let i=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(i.set(t,this[t]),delete this[t]);i.size>0&&(this._$Ep=i)}createRenderRoot(){let i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return jt(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(i=>i.hostConnected?.())}enableUpdating(i){}disconnectedCallback(){this._$EO?.forEach(i=>i.hostDisconnected?.())}attributeChangedCallback(i,e,t){this._$AK(i,t)}_$ET(i,e){let t=this.constructor.elementProperties.get(i),o=this.constructor._$Eu(i,t);if(o!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:lt).toAttribute(e,t.type);this._$Em=i,r==null?this.removeAttribute(o):this.setAttribute(o,r),this._$Em=null}}_$AK(i,e){let t=this.constructor,o=t._$Eh.get(i);if(o!==void 0&&this._$Em!==o){let r=t.getPropertyOptions(o),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:lt;this._$Em=o;let c=s.fromAttribute(e,r.type);this[o]=c??this._$Ej?.get(o)??c,this._$Em=null}}requestUpdate(i,e,t,o=!1,r){if(i!==void 0){let s=this.constructor;if(o===!1&&(r=this[i]),t??=s.getPropertyOptions(i),!((t.hasChanged??Zt)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(i)&&!this.hasAttribute(s._$Eu(i,t))))return;this.C(i,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(i,e,{useDefault:t,reflect:o,wrapped:r},s){t&&!(this._$Ej??=new Map).has(i)&&(this._$Ej.set(i,s??e??this[i]),r!==!0||s!==void 0)||(this._$AL.has(i)||(this.hasUpdated||t||(e=void 0),this._$AL.set(i,e)),o===!0&&this._$Em!==i&&(this._$Eq??=new Set).add(i))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let i=this.scheduleUpdate();return i!=null&&await i,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[o,r]of this._$Ep)this[o]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[o,r]of t){let{wrapped:s}=r,c=this[o];s!==!0||this._$AL.has(o)||c===void 0||this.C(o,void 0,r,c)}}let i=!1,e=this._$AL;try{i=this.shouldUpdate(e),i?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw i=!1,this._$EM(),t}i&&this._$AE(e)}willUpdate(i){}_$AE(i){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(i)),this.updated(i)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(i){return!0}update(i){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(i){}firstUpdated(i){}};L.elementStyles=[],L.shadowRootOptions={mode:"open"},L[ye("elementProperties")]=new Map,L[ye("finalized")]=new Map,lo?.({ReactiveElement:L}),(Ie.reactiveElementVersions??=[]).push("2.1.2");var ft=globalThis,Wt=n=>n,De=ft.trustedTypes,Yt=De?De.createPolicy("lit-html",{createHTML:n=>n}):void 0,ti="$lit$",U=`lit$${Math.random().toFixed(9).slice(2)}$`,ii="?"+U,po=`<${ii}>`,X=document,we=()=>X.createComment(""),$e=n=>n===null||typeof n!="object"&&typeof n!="function",bt=Array.isArray,mo=n=>bt(n)||typeof n?.[Symbol.iterator]=="function",dt=`[ 	
\f\r]`,xe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Xt=/-->/g,Gt=/>/g,W=RegExp(`>|${dt}(?:([^\\s"'>=/]+)(${dt}*=${dt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Qt=/'/g,Jt=/"/g,oi=/^(?:script|style|textarea|title)$/i,vt=n=>(i,...e)=>({_$litType$:n,strings:i,values:e}),l=vt(1),w=vt(2),bn=vt(3),G=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),ei=new WeakMap,Y=X.createTreeWalker(X,129);function ni(n,i){if(!bt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Yt!==void 0?Yt.createHTML(i):i}var ho=(n,i)=>{let e=n.length-1,t=[],o,r=i===2?"<svg>":i===3?"<math>":"",s=xe;for(let c=0;c<e;c++){let a=n[c],d,p,h=-1,b=0;for(;b<a.length&&(s.lastIndex=b,p=s.exec(a),p!==null);)b=s.lastIndex,s===xe?p[1]==="!--"?s=Xt:p[1]!==void 0?s=Gt:p[2]!==void 0?(oi.test(p[2])&&(o=RegExp("</"+p[2],"g")),s=W):p[3]!==void 0&&(s=W):s===W?p[0]===">"?(s=o??xe,h=-1):p[1]===void 0?h=-2:(h=s.lastIndex-p[2].length,d=p[1],s=p[3]===void 0?W:p[3]==='"'?Jt:Qt):s===Jt||s===Qt?s=W:s===Xt||s===Gt?s=xe:(s=W,o=void 0);let g=s===W&&n[c+1].startsWith("/>")?" ":"";r+=s===xe?a+po:h>=0?(t.push(d),a.slice(0,h)+ti+a.slice(h)+U+g):a+U+(h===-2?c:g)}return[ni(n,r+(n[e]||"<?>")+(i===2?"</svg>":i===3?"</math>":"")),t]},ke=class n{constructor({strings:i,_$litType$:e},t){let o;this.parts=[];let r=0,s=0,c=i.length-1,a=this.parts,[d,p]=ho(i,e);if(this.el=n.createElement(d,t),Y.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(o=Y.nextNode())!==null&&a.length<c;){if(o.nodeType===1){if(o.hasAttributes())for(let h of o.getAttributeNames())if(h.endsWith(ti)){let b=p[s++],g=o.getAttribute(h).split(U),u=/([.?@])?(.*)/.exec(b);a.push({type:1,index:r,name:u[2],strings:g,ctor:u[1]==="."?mt:u[1]==="?"?ht:u[1]==="@"?ut:oe}),o.removeAttribute(h)}else h.startsWith(U)&&(a.push({type:6,index:r}),o.removeAttribute(h));if(oi.test(o.tagName)){let h=o.textContent.split(U),b=h.length-1;if(b>0){o.textContent=De?De.emptyScript:"";for(let g=0;g<b;g++)o.append(h[g],we()),Y.nextNode(),a.push({type:2,index:++r});o.append(h[b],we())}}}else if(o.nodeType===8)if(o.data===ii)a.push({type:2,index:r});else{let h=-1;for(;(h=o.data.indexOf(U,h+1))!==-1;)a.push({type:7,index:r}),h+=U.length-1}r++}}static createElement(i,e){let t=X.createElement("template");return t.innerHTML=i,t}};function ie(n,i,e=n,t){if(i===G)return i;let o=t!==void 0?e._$Co?.[t]:e._$Cl,r=$e(i)?void 0:i._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),r===void 0?o=void 0:(o=new r(n),o._$AT(n,e,t)),t!==void 0?(e._$Co??=[])[t]=o:e._$Cl=o),o!==void 0&&(i=ie(n,o._$AS(n,i.values),o,t)),i}var pt=class{constructor(i,e){this._$AV=[],this._$AN=void 0,this._$AD=i,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(i){let{el:{content:e},parts:t}=this._$AD,o=(i?.creationScope??X).importNode(e,!0);Y.currentNode=o;let r=Y.nextNode(),s=0,c=0,a=t[0];for(;a!==void 0;){if(s===a.index){let d;a.type===2?d=new Se(r,r.nextSibling,this,i):a.type===1?d=new a.ctor(r,a.name,a.strings,this,i):a.type===6&&(d=new gt(r,this,i)),this._$AV.push(d),a=t[++c]}s!==a?.index&&(r=Y.nextNode(),s++)}return Y.currentNode=X,o}p(i){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(i,t,e),e+=t.strings.length-2):t._$AI(i[e])),e++}},Se=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(i,e,t,o){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=i,this._$AB=e,this._$AM=t,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let i=this._$AA.parentNode,e=this._$AM;return e!==void 0&&i?.nodeType===11&&(i=e.parentNode),i}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(i,e=this){i=ie(this,i,e),$e(i)?i===m||i==null||i===""?(this._$AH!==m&&this._$AR(),this._$AH=m):i!==this._$AH&&i!==G&&this._(i):i._$litType$!==void 0?this.$(i):i.nodeType!==void 0?this.T(i):mo(i)?this.k(i):this._(i)}O(i){return this._$AA.parentNode.insertBefore(i,this._$AB)}T(i){this._$AH!==i&&(this._$AR(),this._$AH=this.O(i))}_(i){this._$AH!==m&&$e(this._$AH)?this._$AA.nextSibling.data=i:this.T(X.createTextNode(i)),this._$AH=i}$(i){let{values:e,_$litType$:t}=i,o=typeof t=="number"?this._$AC(i):(t.el===void 0&&(t.el=ke.createElement(ni(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===o)this._$AH.p(e);else{let r=new pt(o,this),s=r.u(this.options);r.p(e),this.T(s),this._$AH=r}}_$AC(i){let e=ei.get(i.strings);return e===void 0&&ei.set(i.strings,e=new ke(i)),e}k(i){bt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,o=0;for(let r of i)o===e.length?e.push(t=new n(this.O(we()),this.O(we()),this,this.options)):t=e[o],t._$AI(r),o++;o<e.length&&(this._$AR(t&&t._$AB.nextSibling,o),e.length=o)}_$AR(i=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);i!==this._$AB;){let t=Wt(i).nextSibling;Wt(i).remove(),i=t}}setConnected(i){this._$AM===void 0&&(this._$Cv=i,this._$AP?.(i))}},oe=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(i,e,t,o,r){this.type=1,this._$AH=m,this._$AN=void 0,this.element=i,this.name=e,this._$AM=o,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=m}_$AI(i,e=this,t,o){let r=this.strings,s=!1;if(r===void 0)i=ie(this,i,e,0),s=!$e(i)||i!==this._$AH&&i!==G,s&&(this._$AH=i);else{let c=i,a,d;for(i=r[0],a=0;a<r.length-1;a++)d=ie(this,c[t+a],e,a),d===G&&(d=this._$AH[a]),s||=!$e(d)||d!==this._$AH[a],d===m?i=m:i!==m&&(i+=(d??"")+r[a+1]),this._$AH[a]=d}s&&!o&&this.j(i)}j(i){i===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,i??"")}},mt=class extends oe{constructor(){super(...arguments),this.type=3}j(i){this.element[this.name]=i===m?void 0:i}},ht=class extends oe{constructor(){super(...arguments),this.type=4}j(i){this.element.toggleAttribute(this.name,!!i&&i!==m)}},ut=class extends oe{constructor(i,e,t,o,r){super(i,e,t,o,r),this.type=5}_$AI(i,e=this){if((i=ie(this,i,e,0)??m)===G)return;let t=this._$AH,o=i===m&&t!==m||i.capture!==t.capture||i.once!==t.once||i.passive!==t.passive,r=i!==m&&(t===m||o);o&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,i),this._$AH=i}handleEvent(i){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,i):this._$AH.handleEvent(i)}},gt=class{constructor(i,e,t){this.element=i,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(i){ie(this,i)}};var uo=ft.litHtmlPolyfillSupport;uo?.(ke,Se),(ft.litHtmlVersions??=[]).push("3.3.3");var ri=(n,i,e)=>{let t=e?.renderBefore??i,o=t._$litPart$;if(o===void 0){let r=e?.renderBefore??null;t._$litPart$=o=new Se(i.insertBefore(we(),r),r,void 0,e??{})}return o._$AI(n),o};var _t=globalThis,M=class extends L{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let i=super.createRenderRoot();return this.renderOptions.renderBefore??=i.firstChild,i}update(i){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(i),this._$Do=ri(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return G}};M._$litElement$=!0,M.finalized=!0,_t.litElementHydrateSupport?.({LitElement:M});var go=_t.litElementPolyfillSupport;go?.({LitElement:M});(_t.litElementVersions??=[]).push("4.2.2");var Le=T`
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
    border-radius: 16px;
    overflow: hidden;
    background: linear-gradient(160deg, #0b1020 0%, #121a2c 60%, #0d1424 100%);
    box-shadow:
      0 0 0 1px rgba(76, 141, 255, 0.16) inset,
      0 10px 30px -18px rgba(0,0,0,0.9);
  }
  .map-wrap::before {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 1.4px) 0 0 / 18px 18px;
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
    padding: 5px 11px;
    box-sizing: border-box;
    border-radius: 20px;
    background: rgba(10,15,26,0.74);
    border: 1px solid rgba(255,255,255,0.10);
    box-shadow: 0 6px 16px rgba(0,0,0,0.22);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    font-size: var(--ha-font-size-s, 12px);
    color: #c6d3ea;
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
    border-color: rgba(255,255,255,0.10);
    background: rgba(10,15,26,0.72);
    color: #dce6f7;
    box-shadow: 0 6px 16px rgba(0,0,0,0.20);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }
  .map-rooms .chip[aria-pressed="true"],
  .map-rooms .chip[aria-current="true"] {
    background: color-mix(in srgb, var(--card-accent) 88%, #0a0f1a);
    border-color: color-mix(in srgb, var(--card-accent) 48%, transparent);
    color: #fff;
    box-shadow:
      0 0 0 1px color-mix(in srgb, var(--card-accent) 30%, transparent) inset,
      0 6px 16px rgba(0,0,0,0.24);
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
    background: rgba(10,15,26,0.72);
    border: 1px solid rgba(255,255,255,0.10);
    box-shadow: 0 6px 16px rgba(0,0,0,0.20);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    font-size: var(--ha-font-size-s, 12px);
    color: #c6d3ea;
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
`,ne=T`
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
`;var yt={"mode.all":"All","mode.rooms":"Rooms","mode.zone":"Zone","mode.spot":"Spot","mode.goto":"Go to","hint.all":"Cleans every room with the current settings","hint.rooms":"Tap the rooms to clean, in order","hint.zone":"Drag on the map to draw a zone","hint.zone_edit":"Drag a zone to move it, its corner to resize it","hint.spot":"Tap the spot to clean","hint.goto":"Tap where the robot should go","action.start":"Start","action.pause":"Pause","action.resume":"Resume","action.stop":"Stop","action.dock":"Dock","action.locate":"Locate","action.clean_rooms":"Clean {n} rooms","action.clean_room":"Clean 1 room","action.clean_zones":"Clean {n} zones","action.clean_zone":"Clean 1 zone","action.clean_spot":"Clean spot","action.go_here":"Go here","action.clear":"Clear","action.passes":"Passes","map.zoom_in":"Zoom in","map.zoom_out":"Zoom out","map.fit":"Fit map","map.loading":"Loading map","map.unavailable":"Map not available","map.static_hint":"Enable the Current map data camera for the interactive map","map.delete_zone":"Delete zone","map.edit_zone":"Resize zone (arrow keys, Shift + arrows to move)","map.max_zones":"Up to {n} zones","status.battery":"Battery","status.progress":"Progress","status.area":"Area","status.time":"Time","status.room":"Room","status.drying":"Drying","status.last_run":"Last cleaning","status.offline":"The robot is offline","sheet.cleaning":"Cleaning","sheet.rooms":"Rooms","sheet.station":"Station","sheet.maintenance":"Maintenance","sheet.settings":"Settings","sheet.history":"History","sheet.remote":"Remote control","remote.hint":"Hold an arrow to move the robot, let go to stop it.","remote.forward":"Forward","remote.back":"Back","remote.left":"Turn left","remote.right":"Turn right","remote.stop":"Stop","remote.fast":"Fast","sheet.close":"Close","group.mode":"Mode","group.suction":"Vacuuming","group.mopping":"Mopping","group.route":"Route","group.carpets":"Carpets","group.station_status":"Status","group.station_actions":"Actions","group.mop_washing":"Mop washing","group.drying":"Drying","group.emptying":"Emptying and water","group.obstacles":"Obstacles and AI","group.charging":"Charging","group.dnd":"Do not disturb","group.voice":"Voice and lights","group.map":"Map","group.system":"System","group.other":"Other","group.diagnostics":"Diagnostics","group.consumables":"Consumables","group.totals":"Totals","group.order":"Cleaning order","group.room_settings":"Room settings","group.shortcuts":"Shortcuts","group.schedule":"Schedule","group.runs":"Recent cleanings","group.obstacle_photos":"Obstacles","consumable.main_brush":"Main brush","consumable.side_brush":"Side brush","consumable.filter":"Filter","consumable.mop_pad":"Mop roller","consumable.sensor_dirty":"Sensors","consumable.wheel_dirty":"Wheel","consumable.water_outlet_filter_dirty":"Water outlet filter","consumable.onboard_dirty_water_tank":"Onboard dirty water tank","consumable.reset":"Reset","consumable.reset_name":"Reset {name}","consumable.confirm":"Reset {name}?","consumable.left":"{h} left","maint.all_good":"Everything in order","maint.replace_one":"Replace soon: {name}","maint.due_many":"{n} parts to replace soon","maint.next":"Next: {name}","maint.hours":"{n} h","maint.days":"about {n} days","rooms.customize":"Per-room settings","rooms.customize_off":"Turn on per-room settings to change mode, suction and water for each room.","rooms.hidden":"Hidden","rooms.order":"Order","rooms.none":"No rooms on this map","history.empty":"No cleanings yet","history.completed":"Completed","history.interrupted":"Interrupted","history.show_map":"Show map","history.hide_map":"Hide map","common.cancel":"Cancel","common.confirm":"Confirm","common.on":"On","common.off":"Off","common.none":"None","common.read_only":"Read only","common.more_info":"More information","error.no_device":"Pick your robot in the card editor","error.not_found":"No Dreame robot found for this device","error.service":"Action failed: {msg}","editor.device_id":"Robot","editor.name":"Name","editor.icon":"Icon","editor.color":"Color","editor.modes":"Cleaning modes","editor.default_mode":"Default mode","editor.rotate":"Extra map rotation","editor.map_height":"Map height (px, 0 = automatic)","editor.show_path":"Show cleaning path","editor.show_restrictions":"Show no-go zones and walls","editor.show_room_labels":"Show room names","editor.show_furniture":"Show furniture and carpets","editor.show_obstacles":"Show obstacles","editor.setting":"Setting","editor.station_actions":"Buttons","editor.station_actions_helper":"With none checked, the first four the robot has are shown.","obstacle.unknown":"Obstacle","obstacle.confidence":"{n}% confidence","obstacle.ignored":"Ignored, the robot cleans over it","editor.hide":"Hidden sections","editor.map_options":"Map","editor.section.header":"Header","editor.section.alerts":"Alerts","editor.section.status":"Status chips","editor.section.map":"Map","editor.section.modes":"Mode selector","editor.section.quick":"Quick settings","editor.section.actions":"Buttons","editor.section.menu":"Menu"},fo={"mode.all":"Tutta la casa","mode.rooms":"Stanze","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Vai a","hint.all":"Pulisce tutte le stanze con le impostazioni attuali","hint.rooms":"Tocca le stanze da pulire, nell'ordine","hint.zone":"Trascina sulla mappa per disegnare una zona","hint.zone_edit":"Trascina una zona per spostarla, l'angolo per ridimensionarla","hint.spot":"Tocca il punto da pulire","hint.goto":"Tocca dove deve andare il robot","action.start":"Avvia","action.pause":"Pausa","action.resume":"Riprendi","action.stop":"Stop","action.dock":"Base","action.locate":"Localizza","action.clean_rooms":"Pulisci {n} stanze","action.clean_room":"Pulisci 1 stanza","action.clean_zones":"Pulisci {n} zone","action.clean_zone":"Pulisci 1 zona","action.clean_spot":"Pulisci qui","action.go_here":"Vai qui","action.clear":"Annulla selezione","action.passes":"Passaggi","map.zoom_in":"Ingrandisci","map.zoom_out":"Riduci","map.fit":"Adatta la mappa","map.loading":"Caricamento mappa","map.unavailable":"Mappa non disponibile","map.static_hint":"Attiva la camera Dati mappa attuale per la mappa interattiva","map.delete_zone":"Elimina zona","map.edit_zone":"Ridimensiona la zona (frecce, Maiusc + frecce per spostarla)","map.max_zones":"Al massimo {n} zone","status.battery":"Batteria","status.progress":"Avanzamento","status.area":"Area","status.time":"Tempo","status.room":"Stanza","status.drying":"Asciugatura","status.last_run":"Ultima pulizia","status.offline":"Il robot non \xE8 raggiungibile","sheet.cleaning":"Pulizia","sheet.rooms":"Stanze","sheet.station":"Stazione","sheet.maintenance":"Manutenzione","sheet.settings":"Impostazioni","sheet.history":"Cronologia","sheet.remote":"Telecomando","remote.hint":"Tieni premuta una freccia per muovere il robot, lasciala per fermarlo.","remote.forward":"Avanti","remote.back":"Indietro","remote.left":"Ruota a sinistra","remote.right":"Ruota a destra","remote.stop":"Ferma","remote.fast":"Veloce","sheet.close":"Chiudi","group.mode":"Modalit\xE0","group.suction":"Aspirazione","group.mopping":"Lavaggio pavimenti","group.route":"Percorso","group.carpets":"Tappeti","group.station_status":"Stato","group.station_actions":"Azioni","group.mop_washing":"Lavaggio del rullo","group.drying":"Asciugatura","group.emptying":"Svuotamento e acqua","group.obstacles":"Ostacoli e AI","group.charging":"Ricarica","group.dnd":"Non disturbare","group.voice":"Voce e luci","group.map":"Mappa","group.system":"Sistema","group.other":"Altro","group.diagnostics":"Diagnostica","group.consumables":"Materiali di consumo","group.totals":"Totali","group.order":"Ordine di pulizia","group.room_settings":"Impostazioni della stanza","group.shortcuts":"Scorciatoie","group.schedule":"Programmazione","group.runs":"Pulizie recenti","group.obstacle_photos":"Ostacoli","consumable.main_brush":"Spazzola principale","consumable.side_brush":"Spazzola laterale","consumable.filter":"Filtro","consumable.mop_pad":"Rullo lavante","consumable.sensor_dirty":"Sensori","consumable.wheel_dirty":"Ruota","consumable.water_outlet_filter_dirty":"Filtro uscita acqua","consumable.onboard_dirty_water_tank":"Serbatoio acqua sporca a bordo","consumable.reset":"Azzera","consumable.reset_name":"Azzera {name}","consumable.confirm":"Azzerare {name}?","consumable.left":"{h} rimanenti","maint.all_good":"Tutto in ordine","maint.replace_one":"Da sostituire: {name}","maint.due_many":"{n} pezzi da sostituire presto","maint.next":"Il prossimo: {name}","maint.hours":"{n} h","maint.days":"circa {n} giorni","rooms.customize":"Impostazioni per stanza","rooms.customize_off":"Attiva le impostazioni per stanza per scegliere modalit\xE0, aspirazione e acqua di ogni stanza.","rooms.hidden":"Nascosta","rooms.order":"Ordine","rooms.none":"Nessuna stanza in questa mappa","history.empty":"Ancora nessuna pulizia","history.completed":"Completata","history.interrupted":"Interrotta","history.show_map":"Mostra la mappa","history.hide_map":"Nascondi la mappa","common.cancel":"Annulla","common.confirm":"Conferma","common.on":"Acceso","common.off":"Spento","common.none":"Nessuno","common.read_only":"Sola lettura","common.more_info":"Altre informazioni","error.no_device":"Scegli il robot nell'editor della card","error.not_found":"Nessun robot Dreame trovato per questo dispositivo","error.service":"Azione non riuscita: {msg}","editor.device_id":"Robot","editor.name":"Nome","editor.icon":"Icona","editor.color":"Colore","editor.modes":"Modalit\xE0 di pulizia","editor.default_mode":"Modalit\xE0 iniziale","editor.rotate":"Rotazione aggiuntiva della mappa","editor.map_height":"Altezza della mappa (px, 0 = automatica)","editor.show_path":"Mostra il percorso di pulizia","editor.show_restrictions":"Mostra zone vietate e muri virtuali","editor.show_room_labels":"Mostra i nomi delle stanze","editor.show_furniture":"Mostra mobili e tappeti","editor.show_obstacles":"Mostra gli ostacoli","editor.setting":"Impostazione","editor.station_actions":"Pulsanti","editor.station_actions_helper":"Se non ne scegli nessuno, compaiono i primi quattro che il robot ha.","obstacle.unknown":"Ostacolo","obstacle.confidence":"Affidabilit\xE0 {n}%","obstacle.ignored":"Ignorato, il robot ci passa sopra","editor.hide":"Sezioni nascoste","editor.map_options":"Mappa","editor.section.header":"Intestazione","editor.section.alerts":"Avvisi","editor.section.status":"Stato","editor.section.map":"Mappa","editor.section.modes":"Selettore modalit\xE0","editor.section.quick":"Impostazioni rapide","editor.section.actions":"Pulsanti","editor.section.menu":"Menu"},bo={"mode.all":"Ganzes Zuhause","mode.rooms":"R\xE4ume","mode.zone":"Zone","mode.spot":"Punkt","mode.goto":"Hinfahren","hint.all":"Reinigt alle R\xE4ume mit den aktuellen Einstellungen","hint.rooms":"Tippe die R\xE4ume in der gew\xFCnschten Reihenfolge an","hint.zone":"Ziehe auf der Karte, um eine Zone zu zeichnen","hint.zone_edit":"Ziehe eine Zone, um sie zu verschieben, oder ihre Ecke, um die Gr\xF6\xDFe zu \xE4ndern","hint.spot":"Tippe auf die Stelle, die gereinigt werden soll","hint.goto":"Tippe auf das Ziel des Roboters","action.start":"Starten","action.pause":"Pausieren","action.resume":"Fortsetzen","action.stop":"Stoppen","action.dock":"Zur Station","action.locate":"Orten","action.clean_rooms":"{n} R\xE4ume reinigen","action.clean_room":"1 Raum reinigen","action.clean_zones":"{n} Zonen reinigen","action.clean_zone":"1 Zone reinigen","action.clean_spot":"Stelle reinigen","action.go_here":"Hierhin fahren","action.clear":"Auswahl aufheben","action.passes":"Durchg\xE4nge","map.zoom_in":"Vergr\xF6\xDFern","map.zoom_out":"Verkleinern","map.fit":"Karte einpassen","map.loading":"Karte wird geladen","map.unavailable":"Karte nicht verf\xFCgbar","map.static_hint":"Aktiviere die Kamera \u201EAktuelle Kartendaten\u201C f\xFCr die interaktive Karte","map.delete_zone":"Zone l\xF6schen","map.edit_zone":"Zonengr\xF6\xDFe \xE4ndern (Pfeiltasten, Umschalt + Pfeiltasten zum Verschieben)","map.max_zones":"H\xF6chstens {n} Zonen","status.battery":"Akku","status.progress":"Fortschritt","status.area":"Fl\xE4che","status.time":"Dauer","status.room":"Raum","status.drying":"Trocknung","status.last_run":"Letzte Reinigung","status.offline":"Der Roboter ist offline","sheet.cleaning":"Reinigung","sheet.rooms":"R\xE4ume","sheet.station":"Station","sheet.maintenance":"Wartung","sheet.settings":"Einstellungen","sheet.history":"Verlauf","sheet.remote":"Fernsteuerung","remote.hint":"Halte einen Pfeil gedr\xFCckt, um den Roboter zu bewegen, und lass ihn los, um ihn anzuhalten.","remote.forward":"Vorw\xE4rts","remote.back":"R\xFCckw\xE4rts","remote.left":"Nach links drehen","remote.right":"Nach rechts drehen","remote.stop":"Anhalten","remote.fast":"Schnell","sheet.close":"Schlie\xDFen","group.mode":"Modus","group.suction":"Saugen","group.mopping":"Wischen","group.route":"Route","group.carpets":"Teppiche","group.station_status":"Status","group.station_actions":"Aktionen","group.mop_washing":"Moppw\xE4sche","group.drying":"Trocknung","group.emptying":"Entleerung und Wasser","group.obstacles":"Hindernisse und KI","group.charging":"Laden","group.dnd":"Nicht st\xF6ren","group.voice":"Stimme und Licht","group.map":"Karte","group.system":"System","group.other":"Sonstiges","group.diagnostics":"Diagnose","group.consumables":"Verbrauchsteile","group.totals":"Gesamt","group.order":"Reinigungsreihenfolge","group.room_settings":"Raumeinstellungen","group.shortcuts":"Kurzbefehle","group.schedule":"Zeitplan","group.runs":"Letzte Reinigungen","group.obstacle_photos":"Hindernisse","consumable.main_brush":"Hauptb\xFCrste","consumable.side_brush":"Seitenb\xFCrste","consumable.filter":"Filter","consumable.mop_pad":"Wischwalze","consumable.sensor_dirty":"Sensoren","consumable.wheel_dirty":"Rad","consumable.water_outlet_filter_dirty":"Wasserauslassfilter","consumable.onboard_dirty_water_tank":"Interner Schmutzwassertank","consumable.reset":"Zur\xFCcksetzen","consumable.reset_name":"{name} zur\xFCcksetzen","consumable.confirm":"{name} zur\xFCcksetzen?","consumable.left":"noch {h}","maint.all_good":"Alles in Ordnung","maint.replace_one":"Bald ersetzen: {name}","maint.due_many":"{n} Teile bald ersetzen","maint.next":"Als N\xE4chstes: {name}","maint.hours":"{n} h","maint.days":"etwa {n} Tage","rooms.customize":"Einstellungen pro Raum","rooms.customize_off":"Aktiviere die Einstellungen pro Raum, um Modus, Saugkraft und Wassermenge f\xFCr jeden Raum festzulegen.","rooms.hidden":"Ausgeblendet","rooms.order":"Reihenfolge","rooms.none":"Keine R\xE4ume auf dieser Karte","history.empty":"Noch keine Reinigungen","history.completed":"Abgeschlossen","history.interrupted":"Unterbrochen","history.show_map":"Karte anzeigen","history.hide_map":"Karte ausblenden","common.cancel":"Abbrechen","common.confirm":"Best\xE4tigen","common.on":"An","common.off":"Aus","common.none":"Keine","common.read_only":"Schreibgesch\xFCtzt","common.more_info":"Weitere Informationen","error.no_device":"W\xE4hle deinen Roboter im Karteneditor aus","error.not_found":"Kein Dreame-Roboter f\xFCr dieses Ger\xE4t gefunden","error.service":"Aktion fehlgeschlagen: {msg}","editor.device_id":"Roboter","editor.name":"Name","editor.icon":"Symbol","editor.color":"Farbe","editor.modes":"Reinigungsmodi","editor.default_mode":"Standardmodus","editor.rotate":"Zus\xE4tzliche Kartendrehung","editor.map_height":"Kartenh\xF6he (px, 0 = automatisch)","editor.show_path":"Reinigungsweg anzeigen","editor.show_restrictions":"Sperrzonen und virtuelle W\xE4nde anzeigen","editor.show_room_labels":"Raumnamen anzeigen","editor.show_furniture":"M\xF6bel und Teppiche anzeigen","editor.show_obstacles":"Hindernisse anzeigen","editor.setting":"Einstellung","editor.station_actions":"Schaltfl\xE4chen","editor.station_actions_helper":"Ohne Auswahl werden die ersten vier angezeigt, die der Roboter hat.","obstacle.unknown":"Hindernis","obstacle.confidence":"{n} % Sicherheit","obstacle.ignored":"Ignoriert, der Roboter f\xE4hrt dar\xFCber","editor.hide":"Ausgeblendete Bereiche","editor.map_options":"Karte","editor.section.header":"Kopfzeile","editor.section.alerts":"Warnungen","editor.section.status":"Statusanzeigen","editor.section.map":"Karte","editor.section.modes":"Modusauswahl","editor.section.quick":"Schnelleinstellungen","editor.section.actions":"Schaltfl\xE4chen","editor.section.menu":"Men\xFC"},vo={"mode.all":"Toute la maison","mode.rooms":"Pi\xE8ces","mode.zone":"Zone","mode.spot":"Point","mode.goto":"Aller \xE0","hint.all":"Nettoie toutes les pi\xE8ces avec les r\xE9glages actuels","hint.rooms":"Touchez les pi\xE8ces \xE0 nettoyer, dans l'ordre","hint.zone":"Faites glisser sur la carte pour dessiner une zone","hint.zone_edit":"Faites glisser une zone pour la d\xE9placer, son coin pour la redimensionner","hint.spot":"Touchez le point \xE0 nettoyer","hint.goto":"Touchez l'endroit o\xF9 le robot doit aller","action.start":"D\xE9marrer","action.pause":"Pause","action.resume":"Reprendre","action.stop":"Arr\xEAter","action.dock":"Base","action.locate":"Localiser","action.clean_rooms":"Nettoyer {n} pi\xE8ces","action.clean_room":"Nettoyer 1 pi\xE8ce","action.clean_zones":"Nettoyer {n} zones","action.clean_zone":"Nettoyer 1 zone","action.clean_spot":"Nettoyer ici","action.go_here":"Aller ici","action.clear":"Effacer la s\xE9lection","action.passes":"Passages","map.zoom_in":"Zoom avant","map.zoom_out":"Zoom arri\xE8re","map.fit":"Ajuster la carte","map.loading":"Chargement de la carte","map.unavailable":"Carte non disponible","map.static_hint":"Activez la cam\xE9ra \xAB\xA0Donn\xE9es de la carte actuelle\xA0\xBB pour la carte interactive","map.delete_zone":"Supprimer la zone","map.edit_zone":"Redimensionner la zone (fl\xE8ches, Maj + fl\xE8ches pour la d\xE9placer)","map.max_zones":"{n} zones au maximum","status.battery":"Batterie","status.progress":"Progression","status.area":"Surface","status.time":"Dur\xE9e","status.room":"Pi\xE8ce","status.drying":"S\xE9chage","status.last_run":"Dernier nettoyage","status.offline":"Le robot est hors ligne","sheet.cleaning":"Nettoyage","sheet.rooms":"Pi\xE8ces","sheet.station":"Station","sheet.maintenance":"Entretien","sheet.settings":"Param\xE8tres","sheet.history":"Historique","sheet.remote":"T\xE9l\xE9commande","remote.hint":"Maintenez une fl\xE8che pour d\xE9placer le robot, rel\xE2chez-la pour l'arr\xEAter.","remote.forward":"Avancer","remote.back":"Reculer","remote.left":"Tourner \xE0 gauche","remote.right":"Tourner \xE0 droite","remote.stop":"Arr\xEAter","remote.fast":"Rapide","sheet.close":"Fermer","group.mode":"Mode","group.suction":"Aspiration","group.mopping":"Lavage des sols","group.route":"Itin\xE9raire","group.carpets":"Tapis","group.station_status":"\xC9tat","group.station_actions":"Actions","group.mop_washing":"Lavage de la serpilli\xE8re","group.drying":"S\xE9chage","group.emptying":"Vidage et eau","group.obstacles":"Obstacles et IA","group.charging":"Recharge","group.dnd":"Ne pas d\xE9ranger","group.voice":"Voix et lumi\xE8res","group.map":"Carte","group.system":"Syst\xE8me","group.other":"Autres","group.diagnostics":"Diagnostic","group.consumables":"Consommables","group.totals":"Totaux","group.order":"Ordre de nettoyage","group.room_settings":"R\xE9glages de la pi\xE8ce","group.shortcuts":"Raccourcis","group.schedule":"Programmation","group.runs":"Nettoyages r\xE9cents","group.obstacle_photos":"Obstacles","consumable.main_brush":"Brosse principale","consumable.side_brush":"Brosse lat\xE9rale","consumable.filter":"Filtre","consumable.mop_pad":"Rouleau serpilli\xE8re","consumable.sensor_dirty":"Capteurs","consumable.wheel_dirty":"Roue","consumable.water_outlet_filter_dirty":"Filtre de sortie d'eau","consumable.onboard_dirty_water_tank":"R\xE9servoir d'eau sale embarqu\xE9","consumable.reset":"R\xE9initialiser","consumable.reset_name":"R\xE9initialiser\xA0: {name}","consumable.confirm":"R\xE9initialiser\xA0: {name}\xA0?","consumable.left":"encore {h}","maint.all_good":"Tout est en ordre","maint.replace_one":"\xC0 remplacer bient\xF4t\xA0: {name}","maint.due_many":"{n} \xE9l\xE9ments \xE0 remplacer bient\xF4t","maint.next":"\xC0 suivre\xA0: {name}","maint.hours":"{n} h","maint.days":"environ {n} jours","rooms.customize":"R\xE9glages par pi\xE8ce","rooms.customize_off":"Activez les r\xE9glages par pi\xE8ce pour choisir le mode, l'aspiration et l'eau de chaque pi\xE8ce.","rooms.hidden":"Masqu\xE9e","rooms.order":"Ordre","rooms.none":"Aucune pi\xE8ce sur cette carte","history.empty":"Aucun nettoyage pour l'instant","history.completed":"Termin\xE9","history.interrupted":"Interrompu","history.show_map":"Afficher la carte","history.hide_map":"Masquer la carte","common.cancel":"Annuler","common.confirm":"Confirmer","common.on":"Activ\xE9","common.off":"D\xE9sactiv\xE9","common.none":"Aucun","common.read_only":"Lecture seule","common.more_info":"Plus d'informations","error.no_device":"Choisissez votre robot dans l'\xE9diteur de la carte","error.not_found":"Aucun robot Dreame trouv\xE9 pour cet appareil","error.service":"\xC9chec de l'action\xA0: {msg}","editor.device_id":"Robot","editor.name":"Nom","editor.icon":"Ic\xF4ne","editor.color":"Couleur","editor.modes":"Modes de nettoyage","editor.default_mode":"Mode par d\xE9faut","editor.rotate":"Rotation suppl\xE9mentaire de la carte","editor.map_height":"Hauteur de la carte (px, 0 = automatique)","editor.show_path":"Afficher le trajet de nettoyage","editor.show_restrictions":"Afficher les zones interdites et les murs virtuels","editor.show_room_labels":"Afficher le nom des pi\xE8ces","editor.show_furniture":"Afficher les meubles et les tapis","editor.show_obstacles":"Afficher les obstacles","editor.setting":"R\xE9glage","editor.station_actions":"Boutons","editor.station_actions_helper":"Sans s\xE9lection, les quatre premiers dont dispose le robot sont affich\xE9s.","obstacle.unknown":"Obstacle","obstacle.confidence":"Fiabilit\xE9 {n}\xA0%","obstacle.ignored":"Ignor\xE9, le robot passe dessus","editor.hide":"Sections masqu\xE9es","editor.map_options":"Carte","editor.section.header":"En-t\xEAte","editor.section.alerts":"Alertes","editor.section.status":"Indicateurs d'\xE9tat","editor.section.map":"Carte","editor.section.modes":"S\xE9lecteur de mode","editor.section.quick":"R\xE9glages rapides","editor.section.actions":"Boutons","editor.section.menu":"Menu"},_o={"mode.all":"Toda la casa","mode.rooms":"Habitaciones","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Ir a","hint.all":"Limpia todas las habitaciones con los ajustes actuales","hint.rooms":"Toca las habitaciones que quieres limpiar, en orden","hint.zone":"Arrastra en el mapa para dibujar una zona","hint.zone_edit":"Arrastra una zona para moverla, o su esquina para cambiar su tama\xF1o","hint.spot":"Toca el punto que quieres limpiar","hint.goto":"Toca a d\xF3nde debe ir el robot","action.start":"Iniciar","action.pause":"Pausar","action.resume":"Reanudar","action.stop":"Detener","action.dock":"Base","action.locate":"Localizar","action.clean_rooms":"Limpiar {n} cuartos","action.clean_room":"Limpiar 1 cuarto","action.clean_zones":"Limpiar {n} zonas","action.clean_zone":"Limpiar 1 zona","action.clean_spot":"Limpiar aqu\xED","action.go_here":"Ir aqu\xED","action.clear":"Borrar selecci\xF3n","action.passes":"Pasadas","map.zoom_in":"Acercar","map.zoom_out":"Alejar","map.fit":"Ajustar el mapa","map.loading":"Cargando el mapa","map.unavailable":"Mapa no disponible","map.static_hint":"Activa la c\xE1mara \xABDatos del mapa actual\xBB para el mapa interactivo","map.delete_zone":"Eliminar zona","map.edit_zone":"Cambiar el tama\xF1o de la zona (flechas, May\xFAs + flechas para moverla)","map.max_zones":"Como m\xE1ximo {n} zonas","status.battery":"Bater\xEDa","status.progress":"Progreso","status.area":"\xC1rea","status.time":"Tiempo","status.room":"Habitaci\xF3n","status.drying":"Secado","status.last_run":"\xDAltima limpieza","status.offline":"El robot est\xE1 sin conexi\xF3n","sheet.cleaning":"Limpieza","sheet.rooms":"Habitaciones","sheet.station":"Estaci\xF3n","sheet.maintenance":"Mantenimiento","sheet.settings":"Ajustes","sheet.history":"Historial","sheet.remote":"Control remoto","remote.hint":"Mant\xE9n pulsada una flecha para mover el robot y su\xE9ltala para detenerlo.","remote.forward":"Adelante","remote.back":"Atr\xE1s","remote.left":"Girar a la izquierda","remote.right":"Girar a la derecha","remote.stop":"Detener","remote.fast":"R\xE1pido","sheet.close":"Cerrar","group.mode":"Modo","group.suction":"Aspiraci\xF3n","group.mopping":"Fregado","group.route":"Ruta","group.carpets":"Alfombras","group.station_status":"Estado","group.station_actions":"Acciones","group.mop_washing":"Lavado de la mopa","group.drying":"Secado","group.emptying":"Vaciado y agua","group.obstacles":"Obst\xE1culos e IA","group.charging":"Carga","group.dnd":"No molestar","group.voice":"Voz y luces","group.map":"Mapa","group.system":"Sistema","group.other":"Otros","group.diagnostics":"Diagn\xF3stico","group.consumables":"Consumibles","group.totals":"Totales","group.order":"Orden de limpieza","group.room_settings":"Ajustes de la habitaci\xF3n","group.shortcuts":"Atajos","group.schedule":"Programaci\xF3n","group.runs":"Limpiezas recientes","group.obstacle_photos":"Obst\xE1culos","consumable.main_brush":"Cepillo principal","consumable.side_brush":"Cepillo lateral","consumable.filter":"Filtro","consumable.mop_pad":"Rodillo de fregado","consumable.sensor_dirty":"Sensores","consumable.wheel_dirty":"Rueda","consumable.water_outlet_filter_dirty":"Filtro de salida de agua","consumable.onboard_dirty_water_tank":"Dep\xF3sito interno de agua sucia","consumable.reset":"Restablecer","consumable.reset_name":"Restablecer {name}","consumable.confirm":"\xBFRestablecer {name}?","consumable.left":"quedan {h}","maint.all_good":"Todo en orden","maint.replace_one":"Cambiar pronto: {name}","maint.due_many":"{n} piezas por cambiar pronto","maint.next":"Siguiente: {name}","maint.hours":"{n} h","maint.days":"unos {n} d\xEDas","rooms.customize":"Ajustes por habitaci\xF3n","rooms.customize_off":"Activa los ajustes por habitaci\xF3n para elegir el modo, la succi\xF3n y el agua de cada habitaci\xF3n.","rooms.hidden":"Oculta","rooms.order":"Orden","rooms.none":"No hay habitaciones en este mapa","history.empty":"Todav\xEDa no hay limpiezas","history.completed":"Completada","history.interrupted":"Interrumpida","history.show_map":"Mostrar el mapa","history.hide_map":"Ocultar el mapa","common.cancel":"Cancelar","common.confirm":"Confirmar","common.on":"Activado","common.off":"Desactivado","common.none":"Ninguno","common.read_only":"Solo lectura","common.more_info":"M\xE1s informaci\xF3n","error.no_device":"Elige tu robot en el editor de la tarjeta","error.not_found":"No se encontr\xF3 ning\xFAn robot Dreame para este dispositivo","error.service":"La acci\xF3n ha fallado: {msg}","editor.device_id":"Robot","editor.name":"Nombre","editor.icon":"Icono","editor.color":"Color","editor.modes":"Modos de limpieza","editor.default_mode":"Modo predeterminado","editor.rotate":"Rotaci\xF3n adicional del mapa","editor.map_height":"Altura del mapa (px, 0 = autom\xE1tica)","editor.show_path":"Mostrar el recorrido de limpieza","editor.show_restrictions":"Mostrar zonas prohibidas y paredes virtuales","editor.show_room_labels":"Mostrar los nombres de las habitaciones","editor.show_furniture":"Mostrar muebles y alfombras","editor.show_obstacles":"Mostrar obst\xE1culos","editor.setting":"Ajuste","editor.station_actions":"Botones","editor.station_actions_helper":"Sin selecci\xF3n, se muestran los cuatro primeros que tiene el robot.","obstacle.unknown":"Obst\xE1culo","obstacle.confidence":"Confianza del {n}%","obstacle.ignored":"Ignorado, el robot pasa por encima","editor.hide":"Secciones ocultas","editor.map_options":"Mapa","editor.section.header":"Encabezado","editor.section.alerts":"Alertas","editor.section.status":"Indicadores de estado","editor.section.map":"Mapa","editor.section.modes":"Selector de modo","editor.section.quick":"Ajustes r\xE1pidos","editor.section.actions":"Botones","editor.section.menu":"Men\xFA"},si={en:yt,it:fo,de:bo,fr:vo,es:_o};function ai(n){return n?.locale?.language||n?.language||"en"}function ci(n,i){return ai(n).split("-")[0]==="de"?i:i.toLowerCase()}function k(n,i,e){let t=ai(n),r=(si[t]||si[t.split("-")[0]]||yt)[i]??yt[i]??i;if(e)for(let[s,c]of Object.entries(e))r=r.replace(`{${s}}`,String(c));return r}var A="dreame_vacuum",yo=/_room_(\d+)_/,li=new Set(["unavailable","unknown",""]),H=new Set(["cleaning","returning","paused"]);function qe(n){let i=n?.attributes.selected_map_id??n?.attributes.selected_map;return i==null||i===""?void 0:String(i)}function _(n){return!!n&&!li.has(n.state)}function re(n){return n.charAt(0).toUpperCase()+n.slice(1).replace(/_/g," ")}function V(n){if(!_(n)||n.attributes.restored)return!1;let i=n.attributes.options;return!(Array.isArray(i)&&(i.length===0||i.length===1&&i[0]==="unavailable"))}function xt(n,i,e){let t=n.states[i],o=n.states[e],r=s=>s?li.has(s.state)?s.attributes.restored?0:1:s.attributes.restored?1:2:-1;return r(t)>r(o)}function xo(n,i){if(i.device_id)return i.device_id;if(i.entity)return n.entities?.[i.entity]?.device_id??void 0}function se(n,i){let e=xo(n,i),t=e?n.devices?.[e]:void 0,o={deviceId:e,deviceName:t?.name_by_user||t?.name||"",global:new Map,rooms:new Map,all:[]};if(!e)return i.entity&&(o.vacuum=i.entity),o;for(let r of Object.values(n.entities||{})){if(r.device_id!==e)continue;let s=r.entity_id;o.all.push(s);let c=s.split(".")[0],a=r.translation_key||(c==="vacuum"?"vacuum":void 0);if(c==="vacuum"){(!o.vacuum||xt(n,s,o.vacuum))&&(o.vacuum=s);continue}if(!a)continue;let d=`${c}.${a}`,p=c!=="camera"?yo.exec(s):null;if(p){let h=Number(p[1]),b=o.rooms.get(h);b||o.rooms.set(h,b=new Map),(!b.has(d)||xt(n,s,b.get(d)))&&b.set(d,s)}else(!o.global.has(d)||xt(n,s,o.global.get(d)))&&o.global.set(d,s)}return!o.vacuum&&i.entity&&(o.vacuum=i.entity),o.all.sort(),o}function di(n){return Object.values(n.entities||{}).find(e=>e.platform===A&&e.entity_id.startsWith("vacuum.")&&e.device_id)?.device_id??void 0}function ae(n,i,e){if(!n)return"";let t=String(n.attributes.friendly_name??n.entity_id),o=i.trim();return o&&t.startsWith(o)&&(t=t.slice(o.length).trim()),e&&t.endsWith(e)&&(t=t.slice(0,-e.length).trim()),t||(t=String(n.attributes.friendly_name??n.entity_id)),t.charAt(0).toUpperCase()+t.slice(1)}function Ue(n,i,e){let t=(i.vacuum?n.states[i.vacuum]?.attributes:void 0)??{},o=t.rooms,r;return o&&typeof o=="object"&&!Array.isArray(o)?r=o[t.selected_map]??Object.values(o)[0]:Array.isArray(o)&&(r=o),!r?.length&&e&&(r=e),(r??[]).filter(s=>Number.isFinite(Number(s.id))).map(s=>{let c=Number(s.id),a=i.rooms.get(c)?.get("select.visibility");return{id:c,name:String(s.name??`#${c}`),icon:s.icon,hidden:a?n.states[a]?.state==="hidden":!1}})}function F(n,i,e){if(n.kind==="vector")return[(i+32768)/10,6554-(e+32768)/10];let[t,o,r,s,c,a]=n.affine;return[t*i+o*e+r,s*i+c*e+a]}function ce(n,i,e){if(n.kind==="vector")return[Math.round(i*10-32768),Math.round((6554-e)*10-32768)];let[t,o,r,s,c,a]=n.affine,d=t*c-o*s;if(!d)return[0,0];let p=i-r,h=e-a;return[Math.round((c*p-o*h)/d),Math.round((t*h-s*p)/d)]}function $t(n,i){return[[i[0],i[1]],[i[2],i[1]],[i[2],i[3]],[i[0],i[3]]].flatMap(([t,o])=>F(n,t,o))}function kt(n,i,e){let t=ce(n,i[0],i[1]),o=ce(n,e[0],e[1]);return[Math.min(t[0],o[0]),Math.min(t[1],o[1]),Math.max(t[0],o[0]),Math.max(t[1],o[1])]}function St(n,i,e=0){let t=(s,c)=>Math.abs(c-s)>=e?c:s+(c>=s?e:-e),o=t(n[0],i[0]),r=t(n[1],i[1]);return[Math.min(n[0],o),Math.min(n[1],r),Math.max(n[0],o),Math.max(n[1],r)]}function pi(n,i){for(let e=n.length-1;e>=0;e--){let t=n[e];if(i[0]>=t[0]&&i[0]<=t[2]&&i[1]>=t[1]&&i[1]<=t[3])return e}return-1}function wo(n){if(!Array.isArray(n)||n.length<3)return;let[i,e,t]=n,o=[[i.vacuum.x,i.vacuum.y,1],[e.vacuum.x,e.vacuum.y,1],[t.vacuum.x,t.vacuum.y,1]],r=u=>u[0][0]*(u[1][1]*u[2][2]-u[1][2]*u[2][1])-u[0][1]*(u[1][0]*u[2][2]-u[1][2]*u[2][0])+u[0][2]*(u[1][0]*u[2][1]-u[1][1]*u[2][0]),s=r(o);if(!s)return;let c=u=>[0,1,2].map(f=>r(o.map((v,x)=>v.map((y,z)=>z===f?u[x]:y)))/s),[a,d,p]=c([i.map.x,e.map.x,t.map.x]),[h,b,g]=c([i.map.y,e.map.y,t.map.y]);return[a,d,p,h,b,g]}function $o(n,i){let e=[137,80,78,71,13,10,26,10];for(let r=0;r<8;r++)if(n[r]!==e[r])throw new Error("Not a PNG image");let t=new DataView(n.buffer,n.byteOffset,n.byteLength),o=8;for(;o+8<=n.length;){let r=t.getUint32(o),s=String.fromCharCode(...n.subarray(o+4,o+8)),c=n.subarray(o+8,o+8+r);if(o+=12+r,s==="IEND")break;if(s!=="zTXt"&&s!=="tEXt")continue;let a=c.indexOf(0);if(!(a<0||String.fromCharCode(...c.subarray(0,a))!==i))return s==="zTXt"?{data:c.subarray(a+2),compressed:!0}:{data:c.subarray(a+1),compressed:!1}}}async function ko(n){let i=new Blob([n]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(i).arrayBuffer())}async function mi(n){let i=$o(n,"ValetudoMap");if(!i)throw new Error("No ValetudoMap data in the image");let e=i.compressed?await ko(i.data):i.data;return zo(JSON.parse(new TextDecoder().decode(e)))}function So(n){let i=[],e=n.compressedPixels;if(Array.isArray(e)&&e.length){for(let r=0;r+2<e.length;r+=3)e[r+2]>0&&i.push([e[r],e[r+1],e[r+2]]);return i}let t=n.pixels;if(!Array.isArray(t))return i;let o=[];for(let r=0;r+1<t.length;r+=2)o.push([t[r],t[r+1]]);o.sort((r,s)=>r[1]-s[1]||r[0]-s[0]);for(let[r,s]of o){let c=i[i.length-1];c&&c[1]===s&&c[0]+c[2]===r?c[2]++:c&&c[1]===s&&r<c[0]+c[2]||i.push([r,s,1])}return i}function wt(n){let i=[...n].sort((o,r)=>o[1]-r[1]||o[0]-r[0]),e=new Map,t=[];for(let[o,r,s]of i){let c=`${o}:${s}`,a=e.get(c);if(a&&a.y+a.h===r)a.h++;else{let d={x:o,y:r,n:s,h:1};e.set(c,d),t.push(d)}}return t.map(o=>`M${o.x} ${o.y}h${o.n}v${o.h}h${-o.n}z`).join("")}function zo(n){if(!n||!Array.isArray(n.layers))throw new Error("Invalid map data");let i=Number(n.pixelSize)||5,e={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},t=(g,u)=>{e.minX=Math.min(e.minX,g),e.minY=Math.min(e.minY,u),e.maxX=Math.max(e.maxX,g),e.maxY=Math.max(e.maxY,u)},o="",r="",s=[];for(let g of n.layers){let u=So(g);if(u.length){for(let[f,v,x]of u)t(f*i,v*i),t((f+x)*i,(v+1)*i);if(g.type==="floor")o+=wt(u);else if(g.type==="wall")r+=wt(u);else if(g.type==="segment"){let f=Number(g.metaData?.segmentId);if(!Number.isFinite(f))continue;let v=new Map,x=0,y=0,z=0,Z=1/0,P=1/0,I=-1/0,E=-1/0;for(let[R,$,C]of u){let D=v.get($);D||v.set($,D=[]),D.push([R,C]),x+=(R+C/2)*C,y+=($+.5)*C,z+=C,Z=Math.min(Z,R),P=Math.min(P,$),I=Math.max(I,R+C),E=Math.max(E,$+1)}let S=[x/z*i,y/z*i];if(!ui(v,S[0]/i,S[1]/i)){let R=Math.round((P+E)/2),$=Mo(v,R);if($){let[C,D]=$.runs.reduce((be,ve)=>ve[1]>be[1]?ve:be);S=[(C+D/2)*i,($.y+.5)*i]}}s.push({id:f,name:g.metaData?.name??void 0,d:wt(u),rows:v,mid:S,size:[(I-Z)*i,(E-P)*i]})}}}let c=g=>g&&g.points?.length>=2?{x:g.points[0],y:g.points[1],angle:Number(g.metaData?.angle)||0}:void 0,a=Array.isArray(n.entities)?n.entities:[],d=c(a.find(g=>g.type==="robot_position")),p=c(a.find(g=>g.type==="charger_location"));d&&t(d.x,d.y),p&&t(p.x,p.y);let h=(g,u=0)=>a.filter(f=>f.type===g&&Array.isArray(f.points)&&f.points.length>=u).map(f=>f.points),b=h("path").map(Eo).filter(g=>g.length>=4);return Number.isFinite(e.minX)||Object.assign(e,{minX:0,minY:0,maxX:100,maxY:100}),s.sort((g,u)=>g.id-u.id),{kind:"vector",pixelSize:i,rotation:Ao(360-(Number(n.metaData?.rotation)||0)),floor:o,walls:r,segments:s,robot:d,charger:p,paths:b,noGo:h("no_go_area",6),noMop:h("no_mop_area",6),virtualWalls:h("virtual_wall",4),activeZones:h("active_zone",6),bounds:e}}function Eo(n){let i=[];for(let e=0;e+1<n.length;e+=2){let t=n[e],o=n[e+1];!Number.isFinite(t)||!Number.isFinite(o)||i.length>=2&&i[i.length-2]===t&&i[i.length-1]===o||i.push(t,o)}return i}function hi(n){let i="";for(let e of n){let t=e.length&-2;if(!(t<4)){i+=`M${e[0]} ${e[1]}L`;for(let o=2;o<t;o+=2)i+=(o>2?" ":"")+`${e[o]} ${e[o+1]}`}}return i}function Mo(n,i){let e;for(let[t,o]of n)(!e||Math.abs(t-i)<Math.abs(e.y-i))&&(e={y:t,runs:o});return e}function ui(n,i,e){return!!n.get(Math.floor(e))?.some(([o,r])=>i>=o&&i<o+r)}function gi(n,i,e){if(n.kind==="vector"){let s=i/n.pixelSize,c=e/n.pixelSize;return n.segments.find(a=>ui(a.rows,s,c))?.id}let[t,o]=ce(n,i,e),r=n.rooms.filter(s=>t>=s.box[0]&&t<=s.box[2]&&o>=s.box[1]&&o<=s.box[3]);return r.sort((s,c)=>(s.box[2]-s.box[0])*(s.box[3]-s.box[1])-(c.box[2]-c.box[0])*(c.box[3]-c.box[1])),r[0]?.id}function Ao(n){return(Math.round((Number(n)||0)/90)*90%360+360)%360}function fi(n,i,e,t){let o=wo(n.calibration_points);if(!o)return;let r={kind:"image",url:i,width:e,height:t,rotation:0,affine:o,rooms:[],bounds:{minX:0,minY:0,maxX:e,maxY:t}},s=n.rooms&&typeof n.rooms=="object"?Object.values(n.rooms):[];for(let a of s){let d=Number(a.room_id??a.id);if(!Number.isFinite(d)||![a.x0,a.y0,a.x1,a.y1].every(Number.isFinite))continue;let p=[Math.min(a.x0,a.x1),Math.min(a.y0,a.y1),Math.max(a.x0,a.x1),Math.max(a.y0,a.y1)],h=Number.isFinite(a.x)?a.x:(p[0]+p[2])/2,b=Number.isFinite(a.y)?a.y:(p[1]+p[3])/2;r.rooms.push({id:d,box:p,mid:F(r,h,b)})}let c=n.vacuum_position;if(c&&Number.isFinite(c.x)){let[a,d]=F(r,c.x,c.y);r.robot={x:a,y:d,angle:0}}return r}var N=n=>typeof n=="number"&&Number.isFinite(n)?n:Number(n);function bi(n,i,e,t,o){let r=o*Math.PI/180,s=Math.cos(r),c=Math.sin(r);return[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]].map(([a,d])=>[n+a*s-d*c,i+a*c+d*s])}function vi(n){return(Array.isArray(n?.furnitures)?n.furnitures:[]).map(e=>({x:N(e.x),y:N(e.y),w:N(e.width),h:N(e.height),angle:N(e.angle)||0,type:e.type?String(e.type):void 0})).filter(e=>[e.x,e.y,e.w,e.h].every(Number.isFinite)&&e.w>0&&e.h>0)}function _i(n){return(Array.isArray(n?.carpets)?n.carpets:[]).map(e=>[e.x0,e.y0,e.x1,e.y1,e.x2,e.y2,e.x3,e.y3].map(N)).filter(e=>e.every(Number.isFinite))}function yi(n){let i=n?.obstacles&&typeof n.obstacles=="object"?Object.entries(n.obstacles):[],e=Object.entries(n?.obstacle_picture??{});return i.map(([t,o])=>({id:t,x:N(o.x),y:N(o.y),type:o.type?String(o.type):void 0,room:o.room?String(o.room):void 0,possibility:Number.isFinite(N(o.possibility))?N(o.possibility):void 0,ignored:/ignored/i.test(String(o.ignore_status??""))&&!/not ignored/i.test(String(o.ignore_status??"")),picture:e.find(([r])=>r.split(":")[0].trim()===t)?.[1]})).filter(t=>Number.isFinite(t.x)&&Number.isFinite(t.y))}function Ro(n,i){if(n.segments.length!==i.segments.length)return!1;for(let e=0;e<n.segments.length;e++)if(n.segments[e].id!==i.segments[e].id)return!1;return Math.abs(n.bounds.minX-i.bounds.minX)<100&&Math.abs(n.bounds.maxY-i.bounds.maxY)<100}var Ve=class{constructor(i,e=2500,t=15e3,o=5e3){this.onChange=i;this.minInterval=e;this.fetchTimeout=t;this.retryDelay=o;this.loading=!1;this.keepPath=!1;this.inflight=!1;this.nextAllowed=0;this.disposed=!1}update(i,e,t=e,o=!1){if(this.disposed=!1,this.hass=i,this.keepPath=o,!e){this._cancelPending(),this.loadedKey=void 0,(this.map||this.error||this.loading)&&(this.map=void 0,this.error=void 0,this.loading=!1,this.onChange());return}let r=t||e;r===this.loadedKey||r===this.queued?.key||(this.queued={url:e,key:r},this.schedule())}dispose(){this.disposed=!0,this._cancelPending(),this.hass=void 0,this.loading=!1}_cancelPending(){this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0;let i=this.abort;this.abort=void 0,i?.abort(),this.inflight=!1}schedule(){if(this.disposed||this.inflight)return;this.timer!==void 0&&clearTimeout(this.timer);let i=Math.max(0,this.nextAllowed-Date.now());this.timer=setTimeout(()=>{this.timer=void 0,this.fetch()},i)}async fetch(){let i=this.queued,e=this.hass;if(this.disposed||!i||!e)return;this.queued=void 0,this.inflight=!0,this.nextAllowed=Date.now()+this.minInterval,this.map||(this.loading=!0,this.onChange());let t=new AbortController;this.abort=t;let o=setTimeout(()=>t.abort(),this.fetchTimeout);try{let{url:r}=i,c=!/[?&]token=/.test(r)&&e.fetchWithAuth?await e.fetchWithAuth(r,{signal:t.signal,cache:"no-store"}):await fetch(e.hassUrl?e.hassUrl(r):r,{credentials:"same-origin",cache:"no-store",signal:t.signal});if(!c.ok)throw new Error(`HTTP ${c.status}`);let a=await mi(new Uint8Array(await c.arrayBuffer()));if(this.abort!==t)return;!a.paths.length&&this.keepPath&&this.map?.paths.length&&Ro(this.map,a)&&(a.paths=this.map.paths),this.map=a,this.loadedKey=i.key,this.error=void 0}catch(r){if(this.abort!==t||this.disposed)return;this.error=r?.name==="AbortError"?"Request timed out":r?.message??String(r),this.nextAllowed=Date.now()+this.retryDelay}finally{clearTimeout(o),this.abort===t&&(this.abort=void 0,this.loading=!1,this.inflight=!1,this.disposed||(this.onChange(),this.queued&&this.schedule()))}}};function Q([n,i],e){switch((e%360+360)%360){case 90:return[-i,n];case 180:return[-n,-i];case 270:return[i,-n];default:return[n,i]}}function Fe(n,i){let e=[Q([n.minX,n.minY],i),Q([n.maxX,n.minY],i),Q([n.maxX,n.maxY],i),Q([n.minX,n.maxY],i)];return{minX:Math.min(...e.map(t=>t[0])),minY:Math.min(...e.map(t=>t[1])),maxX:Math.max(...e.map(t=>t[0])),maxY:Math.max(...e.map(t=>t[1]))}}function xi(n,i,e,t=.04){let o=Math.max(1,n.maxX-n.minX),r=Math.max(1,n.maxY-n.minY),s=(n.minX+n.maxX)/2,c=(n.minY+n.maxY)/2,a=i>0&&e>0?i/e:o/r,d=o*(1+t*2),p=r*(1+t*2);return d/p>a?p=d/a:d=p*a,{x:s-d/2,y:c-p/2,w:d,h:p}}var le=(n,i)=>i>0?i/n.w:1;function wi(n,i,e){let t=le(n,i);return[(e[0]-n.x)*t,(e[1]-n.y)*t]}function zt(n,i,e){let t=le(n,i);return[e[0]/t+n.x,e[1]/t+n.y]}function ze(n,i,e,t,o,r){let s=Math.min(r,Math.max(o,n.w/e)),c=s/n.w,a=zt(n,i,t);return{x:a[0]-(a[0]-n.x)*c,y:a[1]-(a[1]-n.y)*c,w:s,h:n.h*c}}function Et(n,i,e,t){let o=le(n,i);return{...n,x:n.x-e/o,y:n.y-t/o}}function $i(n,i){let e=Math.min(i.maxX,Math.max(i.minX,n.x+n.w/2)),t=Math.min(i.maxY,Math.max(i.minY,n.y+n.h/2));return{...n,x:e-n.w/2,y:t-n.h/2}}function ki(n,i,e){if(!(i>0&&e>0))return n;let t=n.w*(e/i),o=n.y+n.h/2;return{...n,y:o-t/2,h:t}}var Mt=["#f0b27a","#85c1e9","#d98880","#3498db","#cd6155","#f39c12","#58d68d","#f5b041","#fcd451","#48c9b0","#5499c7","#85c1e9","#f5b041","#52be80","#48c9b0","#a569bd","#f0b27a","#85c1e9","#d98880","#3498db","#cd6155","#f39c12","#58d68d","#f5b041","#fcd451","#48c9b0","#5499c7","#85c1e9","#f5b041","#52be80","#48c9b0","#a569bd"],q=n=>Mt[(Math.abs(n)-1+Mt.length)%Mt.length],To=[19,87,148],Co=[15,21,35],Po=[27,37,60],Ho=[74,100,146],No=[168,196,232],Si=[147,194,238],Oo=24,J=(n,i,e)=>[n[0]+(i[0]-n[0])*e,n[1]+(i[1]-n[1])*e,n[2]+(i[2]-n[2])*e],zi=(n,i,e,t,o)=>Math.abs(n-t[0])<=o&&Math.abs(i-t[1])<=o&&Math.abs(e-t[2])<=o,Ei=(n,i,e)=>n<<16|i<<8|e,Io=8,Do=6,je=5,Mi=200,Ai=100,Lo=n=>n.replace(/[^a-z0-9:_-]/gi,""),de=class extends M{constructor(){super();this._pointers=new Map;this._onDown=e=>{if(!this._view||!this.model||e.button>0||e.target.closest?.(".overlay-control"))return;e.currentTarget.setPointerCapture?.(e.pointerId);let t=this._local(e);if(this._pointers.set(e.pointerId,t),this._pointers.size===2){let[r,s]=[...this._pointers.values()];this._draft=void 0,this._gesture={kind:"pinch",start:t,last:[(r[0]+s[0])/2,(r[1]+s[1])/2],dist:Math.hypot(r[0]-s[0],r[1]-s[1]),moved:!0};return}if(this.mode==="zone"){let r=this._toMm(t),s=pi(this.zones,r);if(s>=0){this._gesture={kind:"move",start:t,last:t,moved:!1,index:s,origin:this.zones[s],grab:r};return}}let o=this.mode==="zone"&&this.zones.length<je;this._gesture={kind:o?"draw":"tap",start:t,last:t,moved:!1}};this._onMove=e=>{let t=this._gesture;if(!t||!this._pointers.has(e.pointerId))return;let o=this._local(e);if(this._pointers.set(e.pointerId,o),t.kind==="pinch"&&this._pointers.size>=2){let[r,s]=[...this._pointers.values()],c=[(r[0]+s[0])/2,(r[1]+s[1])/2],a=Math.hypot(r[0]-s[0],r[1]-s[1]),d=Et(this._view,this._size[0],c[0]-t.last[0],c[1]-t.last[1]);t.dist&&a>0&&(d=ze(d,this._size[0],a/t.dist,c,...this._limits())),this._setView(d),t.last=c,t.dist=a,e.preventDefault();return}if(!(!t.moved&&Math.hypot(o[0]-t.start[0],o[1]-t.start[1])<Do)){if(t.moved=!0,t.kind==="move"&&t.origin&&t.grab&&t.index!==void 0){let r=this._toMm(o),s=r[0]-t.grab[0],c=r[1]-t.grab[1],a=t.origin;this._edit={index:t.index,zone:[a[0]+s,a[1]+c,a[2]+s,a[3]+c]}}else if(t.kind==="resize"&&t.fixed&&t.index!==void 0)this._edit={index:t.index,zone:St(t.fixed,this._toMm(o),Mi)};else if(t.kind==="draw")this._draft=[this._toContent(t.start),this._toContent(o)];else{if(t.kind==="tap"&&(t.kind="pan"),!this.zoomed&&e.pointerType==="touch")return;this._setView(Et(this._view,this._size[0],o[0]-t.last[0],o[1]-t.last[1]))}t.last=o}};this._onUp=e=>{let t=this._gesture;if(this._pointers.delete(e.pointerId),!!t){if(t.kind==="pinch"){if(this._pointers.size===0)this._gesture=void 0;else{let[o]=[...this._pointers.values()];this._gesture={kind:"pan",start:o,last:o,moved:!0}}return}if(this._gesture=void 0,e.type==="pointercancel"){this._draft=void 0,this._edit=void 0;return}if(t.kind==="move"||t.kind==="resize"){let o=this._edit;this._edit=void 0,t.moved&&o&&this._emit("zones-change",{zones:this.zones.map((r,s)=>s===o.index?o.zone:r)});return}if(t.kind==="draw"&&t.moved&&this._draft){let[o,r]=this._draft;this._draft=void 0;let s=kt(this.model,o,r);s[2]-s[0]>=200&&s[3]-s[1]>=200&&this._emit("zones-change",{zones:[...this.zones,s]});return}t.moved||this._tap(t.start)}};this._onWheel=e=>{if(!this._view||!(e.ctrlKey||e.metaKey))return;e.preventDefault();let t=Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0025));this._setView(ze(this._view,this._size[0],t,this._local(e),...this._limits()))};this._onDblClick=e=>{!this._view||this.mode==="zone"||this._setView(ze(this._view,this._size[0],2,this._local(e),...this._limits()))};this.mode="all",this.rooms=[],this.selected=[],this.zones=[],this.extraRotation=0,this.insetBottom=0,this.showPath=!0,this.showRestrictions=!0,this.showLabels=!0,this.furniture=[],this.carpets=[],this.obstacles=[],this.labels={zoomIn:"+",zoomOut:"-",fit:"Fit",deleteZone:"x",editZone:"Zone"},this._size=[0,0],this.addEventListener("pointermove",this._onMove),this.addEventListener("pointerup",this._onUp),this.addEventListener("pointercancel",this._onUp)}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(([e])=>{let{width:t,height:o}=e.contentRect;if(t===this._size[0]&&o===this._size[1])return;let r=!(this._size[0]>0);this._size=[t,o],this._view&&!r?this._view=ki(this._view,t,o):this._fit()}),this._ro.observe(this)}disconnectedCallback(){this._ro?.disconnect(),this._ro=void 0,this._pointers.clear(),this._gesture=void 0,this._draft=void 0,this._edit=void 0,super.disconnectedCallback()}get rotation(){return(((this.model?.rotation??0)+(this.extraRotation||0))%360+360)%360}get _world(){return this.model?Fe(this.model.bounds,this.rotation):void 0}get preferredAspect(){let e=this._world;return e?Math.min(1.8,Math.max(.8,(e.maxX-e.minX)/Math.max(1,e.maxY-e.minY))):1.25}willUpdate(e){e.has("insetBottom")&&e.get("insetBottom")!==void 0&&this._fit(),(e.has("model")||e.has("extraRotation"))&&(this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")!==this._fitted&&this._fit()}fit(){this._fit()}zoom(e){this._view&&this._setView(ze(this._view,this._size[0],e,[this._size[0]/2,this._size[1]/2],...this._limits()))}_fitView(){let e=this._world,[t,o]=this._size;if(!e||!(t>0))return;let r=Math.min(this.insetBottom||0,o*.4),s=xi(e,t,o-r);return{...s,h:o*(s.w/t)}}_fit(){let e=this._fitView();e&&(this._view=e,this._fitted=this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")}_limits(){let e=this._fitView()?.w??this._view?.w??1;return[e/Io,e]}_setView(e){let t=this._world;this._view=t?$i(e,t):e}get zoomed(){return!this._view||!this._world?!1:this._view.w<this._limits()[1]*.98}_local(e){let t=this.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}_toContent(e){return Q(zt(this._view,this._size[0],e),-this.rotation)}_toScreen(e){return wi(this._view,this._size[0],Q(e,this.rotation))}get _shownZones(){if(this.mode!=="zone")return[];let e=this._edit;return e?this.zones.map((t,o)=>o===e.index?e.zone:t):this.zones}_toMm(e){let t=this._toContent(e);return ce(this.model,t[0],t[1])}_corners(e){let t=[[e[0],e[1]],[e[2],e[1]],[e[2],e[3]],[e[0],e[3]]];return{mm:t,screen:t.map(o=>this._toScreen(F(this.model,o[0],o[1])))}}_handleCorner(e){return e.reduce((t,o,r)=>o[0]+o[1]>e[t][0]+e[t][1]?r:t,0)}_onHandleDown(e,t){if(e.button>0)return;e.stopPropagation(),e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId);let{mm:o,screen:r}=this._corners(this.zones[t]),s=o[(this._handleCorner(r)+2)%4],c=this._local(e);this._pointers.set(e.pointerId,c),this._gesture={kind:"resize",start:c,last:c,moved:!1,index:t,fixed:s}}_onHandleKey(e,t){let r={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!r)return;e.preventDefault();let s=this.zones[t],{mm:c,screen:a}=this._corners(s),d=this._handleCorner(a),p=this._toMm(a[d]),h=this._toMm([a[d][0]+r[0]*20,a[d][1]+r[1]*20]),b=Math.hypot(h[0]-p[0],h[1]-p[1])||1,g=[Math.round((h[0]-p[0])/b*Ai),Math.round((h[1]-p[1])/b*Ai)],u=e.shiftKey?[s[0]+g[0],s[1]+g[1],s[2]+g[0],s[3]+g[1]]:St(c[(d+2)%4],[c[d][0]+g[0],c[d][1]+g[1]],Mi);this._emit("zones-change",{zones:this.zones.map((f,v)=>v===t?u:f)})}_tap(e){let t=this.model,o=this._toContent(e);if(this.mode==="spot"||this.mode==="goto"){this._emit("point-change",{point:ce(t,o[0],o[1])});return}if(this.mode==="zone")return;let r=gi(t,o[0],o[1]);r!==void 0&&!this.rooms.find(s=>s.id===r)?.hidden&&this._emit("room-tap",{id:r})}_emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}updated(e){this.setAttribute("mode",this.mode),this.toggleAttribute("interactive",this.mode==="zone"||this.mode==="spot"||this.mode==="goto"||this.zoomed),this._raster&&(e.has("mode")||e.has("selected")||e.has("rooms"))&&(this._raster.composite=void 0),this.model?.kind==="image"&&(this._ensureRaster(),this._raster&&this._composeRaster()),(e.has("model")||e.has("_size"))&&this.model?.kind==="image"&&this._ensureRaster()}render(){let e=this.model,t=this._view;if(!e||!t)return l``;let o=this.rotation;return l`
      ${e.kind==="image"?l`<canvas class="image-map-canvas"></canvas>`:m}

      <svg
        class="map"
        viewBox="${t.x} ${t.y} ${t.w} ${t.h}"
        preserveAspectRatio="xMidYMid meet"
        @pointerdown=${this._onDown}
        @wheel=${this._onWheel}
        @dblclick=${this._onDblClick}
        aria-hidden="true"
      >
        <g transform="rotate(${o})">${e.kind==="vector"?this._vector(e):this._image(e)}${this._overlays(e)}</g>
      </svg>
      ${this._labels(e)}
      <div class="controls overlay-control">
        <button @click=${()=>this.zoom(1.6)} aria-label=${this.labels.zoomIn} title=${this.labels.zoomIn}><ha-icon icon="mdi:plus"></ha-icon></button>
        <button @click=${()=>this.zoom(1/1.6)} aria-label=${this.labels.zoomOut} title=${this.labels.zoomOut}><ha-icon icon="mdi:minus"></ha-icon></button>
        <button @click=${()=>this.fit()} aria-label=${this.labels.fit} title=${this.labels.fit}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button>
      </div>
    `}_vector(e){let t=e.pixelSize,o=new Set(this.selected),r=new Set(this.rooms.filter(c=>c.hidden).map(c=>c.id)),s=c=>c.join(" ");return w`
      <defs>
        <linearGradient id="floor-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0b1020"></stop>
          <stop offset="60%" stop-color="#121a2c"></stop>
          <stop offset="100%" stop-color="#0d1424"></stop>
        </linearGradient>
        <pattern id="floor-grid" width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M 3 0 L 0 0 0 3" fill="none" stroke="rgba(110,139,177,0.22)" stroke-width="0.32"></path>
        </pattern>
      </defs>
      <g transform="scale(${t})" shape-rendering="crispEdges">
        <path class="floor" d=${e.floor}></path>
        <path class="floor-grid" d=${e.floor}></path>
        <path class="floor-boundary-glow" d=${e.floor}></path>
        <path class="floor-boundary" d=${e.floor}></path>
        ${e.segments.map(c=>w`
            <path class="room ${o.has(c.id)?"selected":""} ${r.has(c.id)?"hidden-room":""}" style="--room-color:${q(c.id)}" d=${c.d}></path>
            <path class="room-glow ${r.has(c.id)?"hidden-room":""}" style="--room-color:${q(c.id)}" d=${c.d}></path>
          `)}
        <path class="walls" d=${e.walls}></path>
      </g>
      ${this._extras(e)}
      ${this.showRestrictions?w`
          ${e.noGo.map(c=>w`<polygon class="nogo" vector-effect="non-scaling-stroke" points=${s(c)}></polygon>`)}
          ${e.noMop.map(c=>w`<polygon class="nomop" vector-effect="non-scaling-stroke" points=${s(c)}></polygon>`)}
          ${e.virtualWalls.map(c=>w`<line class="vwall" vector-effect="non-scaling-stroke" x1=${c[0]} y1=${c[1]} x2=${c[2]} y2=${c[3]}></line>`)}`:m}
      ${e.activeZones.map(c=>w`<polygon class="active-zone" vector-effect="non-scaling-stroke" points=${s(c)}></polygon>`)}
      ${this.showPath&&e.paths.length?this._path(e.paths):m}
      ${e.charger?this._charger(e.charger.x,e.charger.y,this._markerScale(15,9)):m}
      ${e.robot?this._robot(e.robot.x,e.robot.y,e.robot.angle,this._markerScale(17,10)):m}
    `}_path(e){let t=hi(e);return t?w`<path class="path" vector-effect="non-scaling-stroke" d=${t}></path>`:m}_extras(e){let t=o=>{let r=[];for(let s=0;s+1<o.length;s+=2)r.push(...F(e,o[s],o[s+1]));return r.join(" ")};return w`
      ${this.carpets.map(o=>w`<polygon class="carpet" vector-effect="non-scaling-stroke" points=${t(o)}></polygon>`)}
      ${this.furniture.map(o=>w`<polygon class="furniture" vector-effect="non-scaling-stroke" points=${t(bi(o.x,o.y,o.w,o.h,o.angle).flat())}>${o.type?w`<title>${o.type}</title>`:m}</polygon>`)}`}async _ensureRaster(){let e=this.model;if(!e||e.kind!=="image")return;let t=e.url+"|"+this.rooms.map(r=>r.id).join(",");if(this._raster?.key===t||this._rasterLoading===t)return;this._rasterLoading=t;let o=new Image;o.onload=()=>{if(this._rasterLoading!==t)return;let r=document.createElement("canvas");r.width=o.naturalWidth,r.height=o.naturalHeight;let s=r.getContext("2d",{willReadFrequently:!0});if(!s){this._rasterLoading=void 0;return}s.drawImage(o,0,0);let c;try{c=s.getImageData(0,0,r.width,r.height)}catch{this._rasterLoading=void 0;return}let a=new Uint8Array(r.width*r.height),d=new Int16Array(r.width*r.height).fill(-1),p=new Uint8Array(r.width*r.height),h=new Map;this.rooms.forEach((S,R)=>{let $=q(S.id);h.set(Ei(Number.parseInt($.slice(1,3),16),Number.parseInt($.slice(3,5),16),Number.parseInt($.slice(5,7),16)),R)});let{data:b}=c,g=r.width,u=r.height,f=-1,v=-1;for(let S=0;S<r.width*r.height;S++){let R=S*4;if(b[R+3]<24)continue;let $=b[R],C=b[R+1],D=b[R+2];if(zi($,C,D,To,10))continue;a[S]=1;let be=h.get(Ei($,C,D));be!==void 0&&(d[S]=be),zi($,C,D,Si,Oo)&&(p[S]=1);let ve=S%r.width,Ut=Math.floor(S/r.width);g=Math.min(g,ve),u=Math.min(u,Ut),f=Math.max(f,ve),v=Math.max(v,Ut)}(f<g||v<u)&&(g=0,u=0,f=r.width-1,v=r.height-1);let x=Math.max(3,Math.round((f-g+1)*.1)),y=Math.max(3,Math.round((v-u+1)*.1)),z=Math.max(0,g-x),Z=Math.max(0,u-y),P=Math.min(r.width-1,f+x),I=Math.min(r.height-1,v+y),E={x:z,y:Z,w:Math.max(1,P-z+1),h:Math.max(1,I-Z+1)};e.bounds={minX:E.x,minY:E.y,maxX:E.x+E.w,maxY:E.y+E.h},this._raster={key:t,image:o,source:c,floor:a,owner:d,path:p,crop:E},this._rasterLoading=void 0,this._fitted=void 0,this._fit(),this.requestUpdate()},o.onerror=()=>{this._rasterLoading===t&&(this._rasterLoading=void 0)},o.src=e.url}_buildRasterComposite(){let e=this.model,t=this._raster;if(!e||e.kind!=="image"||!t)return;let o=document.createElement("canvas");o.width=t.source.width,o.height=t.source.height;let r=o.getContext("2d");if(!r)return;let s=r.createImageData(o.width,o.height),c=s.data,a=o.width,d=o.height,p=Math.max(12,Math.round(a/22)),h=this.mode==="rooms",b=new Set(this.selected.map(u=>this.rooms.findIndex(f=>f.id===u)).filter(u=>u>=0)),g=b.size>0;for(let u=t.crop.y;u<t.crop.y+t.crop.h&&u<d;u++)for(let f=t.crop.x;f<t.crop.x+t.crop.w&&f<a;f++){let v=u*a+f;if(!t.floor[v])continue;let x=v*4,y=J(Co,Po,f/Math.max(1,a)*.45+u/Math.max(1,d)*.55);(f%p===0||u%p===0)&&(y=J(y,Ho,.3));let z=t.owner[v];if(h&&z>=0){let P=q(this.rooms[z]?.id??0),I=[Number.parseInt(P.slice(1,3),16),Number.parseInt(P.slice(3,5),16),Number.parseInt(P.slice(5,7),16)],E=g?b.has(z)?J(I,[255,255,255],.18):J(I,[36,44,62],.66):I;y=J(y,E,g?.62:.48)}t.path[v]&&(y=J(y,Si,.86)),(f>0&&!t.floor[v-1]||f+1<a&&!t.floor[v+1]||u>0&&!t.floor[v-a]||u+1<d&&!t.floor[v+a])&&(y=J(y,No,.92)),c[x]=Math.round(y[0]),c[x+1]=Math.round(y[1]),c[x+2]=Math.round(y[2]),c[x+3]=255}return r.putImageData(s,0,0),o}_composeRaster(){let e=this.model,t=this._raster,o=this.renderRoot.querySelector(".image-map-canvas");if(!e||e.kind!=="image"||!t||!o||!this._view)return;t.composite||(t.composite=this._buildRasterComposite());let r=t.composite;if(!r)return;let s=this.getBoundingClientRect(),c=Math.min(2,window.devicePixelRatio||1),a=Math.max(2,Math.round(s.width*c)),d=Math.max(2,Math.round(s.height*c));(o.width!==a||o.height!==d)&&(o.width=a,o.height=d);let p=o.getContext("2d");if(!p)return;p.clearRect(0,0,a,d),p.imageSmoothingEnabled=!0,p.imageSmoothingQuality="high";let h=this._view;p.drawImage(r,h.x,h.y,h.w,h.h,0,0,a,d)}_image(e){let t=e.url+"|"+this.rooms.map(o=>o.id).join(",");return this._raster?.key===t?m:w`<image href=${e.url} x="0" y="0" width=${e.width} height=${e.height}></image>`}_markerScale(e,t){let o=e*le(this._view,this._size[0]);return o>=t?1:t/Math.max(o,.001)}_charger(e,t,o){return w`
      <g transform="translate(${e} ${t}) rotate(${-this.rotation}) scale(${o})">
        <circle class="charger-base" vector-effect="non-scaling-stroke" r="15"></circle>
        <path class="charger-bolt" transform="translate(-9 -9) scale(0.75)" d="M7,2V13H10V22L17,10H13L17,2H7Z"></path>
      </g>`}_robot(e,t,o,r){return w`
      <g transform="translate(${e} ${t}) rotate(${o}) scale(${r})">
        <circle class="robot-body" vector-effect="non-scaling-stroke" r="17"></circle>
        <circle class="robot-lidar" cx="0" cy="-8" r="5.5"></circle>
      </g>`}_overlays(e){let t=this._shownZones.map((r,s)=>w`<polygon class="zone ${this._edit?.index===s?"editing":""}" vector-effect="non-scaling-stroke" points=${$t(e,r).join(" ")}></polygon>`),o=w``;if(this._draft){let r=kt(e,this._draft[0],this._draft[1]);o=w`<polygon class="zone draft" vector-effect="non-scaling-stroke" points=${$t(e,r).join(" ")}></polygon>`}return w`${t}${o}`}_labels(e){let t=this._view,o=le(t,this._size[0]),r=new Map(this.selected.map((h,b)=>[h,b+1])),s=new Map;if(e.kind==="vector")for(let h of e.segments)s.set(h.id,{mid:h.mid,size:h.size});else for(let h of e.rooms)s.set(h.id,{mid:h.mid});let c=this.showLabels?this.rooms.map(h=>{let b=s.get(h.id);if(!b||h.hidden)return m;let[g,u]=this._toScreen(b.mid);if(g<-40||u<-20||g>this._size[0]+40||u>this._size[1]+20)return m;let f=r.get(h.id);if(e.kind==="image"&&!f)return m;let v=this.rotation%180?b.size?.[1]:b.size?.[0],y=(v?v*o:999)>70,z=h.icon&&/^mdi:[a-z0-9-]+$/.test(h.icon)?h.icon:"mdi:home-outline";return l`<div class="label ${y||f?"":"icon-only"}" style="left:${g}px;top:${u}px;--room-color:${q(h.id)}">
            ${f?l`<span class="order">${f}</span>`:y?l`<span class="name">${h.name}</span>`:l`<ha-icon icon=${Lo(z)}></ha-icon>`}
          </div>`}):[],a=this._shownZones.map((h,b)=>{let{screen:g}=this._corners(h),u=g.reduce((v,x)=>x[0]-x[1]>v[0]-v[1]?x:v),f=g[this._handleCorner(g)];return l`<button
          class="zone-delete overlay-control"
          style="left:${u[0]}px;top:${u[1]}px"
          aria-label=${this.labels.deleteZone}
          title=${this.labels.deleteZone}
          @pointerdown=${v=>v.stopPropagation()}
          @click=${()=>this._emit("zones-change",{zones:this.zones.filter((v,x)=>x!==b)})}
        ><ha-icon icon="mdi:close"></ha-icon></button>
        <button
          class="zone-handle overlay-control"
          style="left:${f[0]}px;top:${f[1]}px"
          aria-label=${this.labels.editZone}
          title=${this.labels.editZone}
          @pointerdown=${v=>this._onHandleDown(v,b)}
          @keydown=${v=>this._onHandleKey(v,b)}
        ><ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon></button>`}),d=l``;if(this.point&&(this.mode==="spot"||this.mode==="goto")){let[h,b]=this._toScreen(F(e,this.point[0],this.point[1]));d=l`<ha-icon class="pin" style="left:${h}px;top:${b}px" icon=${this.mode==="goto"?"mdi:map-marker":"mdi:map-marker-radius"}></ha-icon>`}let p=this.mode==="all"||this.mode==="rooms"?this.obstacles.map(h=>{let[b,g]=this._toScreen(F(e,h.x,h.y));if(b<0||g<0||b>this._size[0]||g>this._size[1])return m;let u=[h.type,h.room].filter(Boolean).join(", ");return l`<button
            class="obstacle overlay-control ${h.ignored?"ignored":""}"
            style="left:${b}px;top:${g}px"
            aria-label=${u}
            title=${u}
            @pointerdown=${f=>f.stopPropagation()}
            @click=${f=>this._emit("obstacle-tap",{id:h.id,anchor:f.currentTarget,keyboard:f.detail===0})}
          ><ha-icon icon=${h.picture?"mdi:camera-outline":"mdi:alert-outline"}></ha-icon></button>`}):[];return l`<div class="labels">${p}${c}${d}${a}</div>`}};de.properties={model:{attribute:!1},mode:{attribute:!1},rooms:{attribute:!1},selected:{attribute:!1},zones:{attribute:!1},point:{attribute:!1},extraRotation:{attribute:!1},insetBottom:{attribute:!1},showPath:{attribute:!1},showRestrictions:{attribute:!1},showLabels:{attribute:!1},furniture:{attribute:!1},carpets:{attribute:!1},obstacles:{attribute:!1},labels:{attribute:!1},_view:{state:!0},_draft:{state:!0},_edit:{state:!0},_size:{state:!0}},de.styles=T`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
      touch-action: pan-y;
      border-radius: var(--ha-border-radius-lg, 12px);
      --map-accent: var(--card-accent, var(--primary-color));
      background: linear-gradient(160deg, #0b1020 0%, #121a2c 60%, #0d1424 100%);
      box-shadow: inset 0 0 0 1px rgba(76, 141, 255, 0.16), 0 10px 30px -18px rgba(0, 0, 0, 0.82);
    }
    :host([interactive]) {
      touch-action: none;
    }
    .image-map-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
      pointer-events: none;
    }
    svg.map {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .floor {
      fill: url(#floor-gradient);
      opacity: 1;
    }
    .floor-grid {
      fill: url(#floor-grid);
      opacity: 0.30;
      pointer-events: none;
    }
    .floor-boundary {
      fill: none;
      stroke: #b7c8e2;
      stroke-opacity: 0.72;
      stroke-width: 0.62;
      vector-effect: non-scaling-stroke;
      pointer-events: none;
    }
    .floor-boundary-glow {
      fill: none;
      stroke: #85c1e9;
      stroke-opacity: 0.14;
      stroke-width: 2.8;
      vector-effect: non-scaling-stroke;
      filter: blur(2px);
      pointer-events: none;
    }
    .walls {
      fill: none;
      stroke: #a8c4e8;
      stroke-opacity: 0.22;
      stroke-width: 0.45;
      vector-effect: non-scaling-stroke;
    }
    .room {
      fill: var(--room-color);
      fill-opacity: 0.08;
      stroke: #b7c8e2;
      stroke-opacity: 0.48;
      stroke-width: 0.55;
      vector-effect: non-scaling-stroke;
      transition: fill-opacity var(--ha-animation-duration-fast, 150ms) ease-in-out,
        stroke-opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
    }
    .room-glow {
      fill: none;
      stroke: var(--room-color);
      stroke-width: 2.8;
      stroke-opacity: 0.09;
      vector-effect: non-scaling-stroke;
      filter: blur(2.4px);
      pointer-events: none;
      transition: stroke-opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
    }
    :host([mode="rooms"]) .room {
      fill-opacity: 0.18;
      stroke-opacity: 0.58;
    }
    :host([mode="rooms"]) .room-glow {
      stroke-opacity: 0.13;
    }
    :host([mode="rooms"]) .room.selected,
    .room.selected {
      fill-opacity: 0.42;
      stroke: #e2ecfb;
      stroke-opacity: 0.82;
    }
    :host([mode="rooms"]) .room.selected + .room-glow,
    .room.selected + .room-glow {
      stroke-opacity: 0.30;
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
      stroke-opacity: 0.94;
      stroke-width: 1.5;
      stroke-linejoin: round;
      stroke-linecap: round;
      filter: drop-shadow(0 0 2px rgba(255,255,255,0.28));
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
      fill: rgba(10, 15, 26, 0.90);
      stroke: var(--success-color, #43a047);
      stroke-width: 2;
      filter: drop-shadow(0 2px 6px rgba(0,0,0,0.34));
    }
    .charger-bolt {
      fill: var(--success-color, #43a047);
    }
    .robot-body {
      fill: rgba(10, 15, 26, 0.92);
      stroke: var(--map-accent);
      stroke-width: 2.5;
      filter: drop-shadow(0 2px 7px rgba(0,0,0,0.38));
    }
    .robot-lidar {
      fill: #eef4ff;
      stroke: var(--map-accent);
      stroke-width: 1.25;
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
      gap: 5px;
      max-width: 180px;
      padding: 0;
      box-sizing: border-box;
      background: transparent;
      border: 0;
      box-shadow: none;
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      font-size: 13px;
      font-weight: 600;
      line-height: 18px;
      color: #e8eef8;
      text-shadow: 0 1px 5px rgba(0, 0, 0, 0.72), 0 0 10px rgba(7, 14, 28, 0.65);
      white-space: nowrap;
      pointer-events: none;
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
      background: rgba(10, 15, 26, 0.72);
      border-color: rgba(255,255,255,0.10);
      color: #dce6f7;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.20);
      --mdc-icon-size: 20px;
    }
    .controls button:hover {
      background: rgba(20, 29, 47, 0.84);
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
  `;function me(n){return i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),n())}}function pe(n,i,e){return l`<div class="row-head">
    <ha-state-icon class="row-icon" .hass=${n.hass} .stateObj=${i}></ha-state-icon>
    <span class="row-name">${e}</span>
  </div>`}function ee(n,i,e={}){let t=n.st(i);if(!i||!t)return m;let o=i.split(".")[0],r=e.label??n.label(i,e.roomName);switch(o){case"select":return V(t)?l`<div class="row">${pe(n,t,r)}${At(n,t,r)}</div>`:m;case"switch":return _(t)?l`<div class="row">${pe(n,t,r)}${qo(n,t,r)}</div>`:m;case"number":return _(t)?l`<div class="row">${pe(n,t,r)}${Rt(n,t,r)}</div>`:m;case"button":return t.state!=="unavailable"?l`<div class="row">${pe(n,t,r)}${Uo(n,t,r)}</div>`:m;case"time":return _(t)?l`<div class="row">${pe(n,t,r)}${Vo(n,t,r)}</div>`:m;case"sensor":case"binary_sensor":return _(t)?l`<div class="row">${pe(n,t,r)}<span class="row-value">${n.fmt(t)}</span></div>`:m;default:return m}}function Ri(n,i,e=()=>({})){return i.map(t=>ee(n,n.eid(t),e(t)))}function Ti(n,i){return i.some(e=>{let t=n.st(n.eid(e));if(!t)return!1;let o=t.entity_id.split(".")[0];return o==="select"?V(t):o==="button"?t.state!=="unavailable":_(t)})}function At(n,i,e,t="pill"){let o=n.value(i.entity_id)??i.state,r=i.attributes.options??[];return l`<label class="${t}">
    <span class="pill-value">${n.fmt(i,o)}</span>
    <ha-icon class="pill-chevron" icon="mdi:menu-down"></ha-icon>
    <select
      aria-label=${e}
      .value=${o}
      @change=${s=>n.setOption(i.entity_id,s.target.value)}
    >
      ${r.map(s=>l`<option value=${s} ?selected=${s===o}>${n.fmt(i,s)}</option>`)}
    </select>
  </label>`}function qo(n,i,e){let t=(n.value(i.entity_id)??i.state)==="on";return l`<button
    class="toggle ${t?"on":""}"
    role="switch"
    aria-checked=${t?"true":"false"}
    aria-label=${e}
    @click=${()=>n.setSwitch(i.entity_id,!t)}
  ><span class="toggle-thumb"></span></button>`}function Rt(n,i,e){let t=Number(i.attributes.min??0),o=Number(i.attributes.max??100),r=Number.isFinite(t)?t:0,s=Number.isFinite(o)&&o>=r?o:r,c=Number(i.attributes.step??1),a=Number.isFinite(c)&&c>0?c:1,d=Number(n.value(i.entity_id)??i.state),p=Number.isFinite(d)?Math.min(s,Math.max(r,d)):r,h=i.attributes.unit_of_measurement?` ${i.attributes.unit_of_measurement}`:"",b=String(a).split(".")[1]?.length??0,g=Number.isFinite(p)?`${p.toFixed(b)}${h}`:i.state;if((s-r)/a>40)return l`<div class="slider">
      <input
        type="range"
        min=${r}
        max=${s}
        step=${a}
        .value=${String(p)}
        aria-label=${e}
        @change=${f=>n.stepNumber(i.entity_id,Number(f.target.value))}
      />
      <span class="slider-value">${g}</span>
    </div>`;let u=f=>n.stepNumber(i.entity_id,Math.min(s,Math.max(r,Math.round(f/a)*a)));return l`<div class="stepper" role="group" aria-label=${e}>
    <button aria-label="-" ?disabled=${p<=r} @click=${()=>u(p-a)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <span class="stepper-value">${g}</span>
    <button aria-label="+" ?disabled=${p>=s} @click=${()=>u(p+a)}><ha-icon icon="mdi:plus"></ha-icon></button>
  </div>`}function Uo(n,i,e){return l`<button class="text-button" aria-label=${e} @click=${()=>n.confirm({label:e,action:()=>n.press(i.entity_id)})}>
    <ha-icon icon="mdi:play"></ha-icon>
  </button>`}function Vo(n,i,e){let t=(n.value(i.entity_id)??i.state).slice(0,5);return l`<input
    class="time"
    type="time"
    aria-label=${e}
    .value=${t}
    step="60"
    @change=${o=>{let r=o.target,s=r.value;s?n.setTime(i.entity_id,`${s}:00`):r.value=t}}
  />`}var Ke=typeof HTMLElement<"u"&&"showPopover"in HTMLElement.prototype;function Fo(n,i,e){let t=i.getBoundingClientRect(),o=8,r=4,s=Math.min(Math.max(t.width,e),window.innerWidth-o*2),c=Math.min(Math.max(o,t.right-s),window.innerWidth-s-o),a=window.innerHeight-t.bottom-r-o,d=t.top-r-o;n.style.left=`${Math.max(o,Math.min(c,t.left))}px`,n.style.width=`${s}px`,n.scrollHeight<=a||a>=d?(n.style.top=`${t.bottom+r}px`,n.style.bottom="auto",n.style.maxHeight=`${Math.max(120,a)}px`):(n.style.top="auto",n.style.bottom=`${window.innerHeight-t.top+r}px`,n.style.maxHeight=`${Math.max(120,d)}px`)}var he=class{constructor(i,e,t=260){this.host=i;this.cls=e;this.minWidth=t;this.closedAt=0;this.keyboard=!1;this.onToggle=i=>{i.newState==="closed"&&this.key&&this.closed()};this.onScroll=i=>{let e=this.el;e&&i.composedPath().includes(e)||this.close()};this.onResize=()=>this.close();this.onKey=i=>{this.keyboard=!0;let e=[...i.currentTarget.querySelectorAll('[role="option"]')],t=e.indexOf(this.host.renderRoot.activeElement),o=-1;i.key==="ArrowDown"?o=(t+1)%e.length:i.key==="ArrowUp"?o=(t-1+e.length)%e.length:i.key==="Home"?o=0:i.key==="End"?o=e.length-1:i.key==="Tab"&&this.close(),o>=0&&e.length&&(i.preventDefault(),e[o].focus())};i.addController(this)}get el(){return this.host.renderRoot?.querySelector(`.${this.cls}`)??null}open(i,e,t){if(this.key===i){this.close();return}this.key=i,this.anchor=e,this.keyboard=t,this.host.requestUpdate()}close(){let i=this.el;i?.matches(":popover-open")&&i.hidePopover(),this.key&&this.closed()}hostUpdated(){let i=this.el;if(!i||!Ke)return;if(!this.key){i.matches(":popover-open")&&i.hidePopover();return}if(!this.anchor?.isConnected){this.close();return}let e=i.matches(":popover-open"),t=this.shownKey!==this.key||this.shownAnchor!==this.anchor;if(e||(i.showPopover(),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("resize",this.onResize)),!e||t){Fo(i,this.anchor,this.minWidth);let o=i.querySelector('[aria-selected="true"]')??i.querySelector('[role="option"]');o?.focus({preventScroll:!0}),o?.scrollIntoView({block:"nearest"}),this.shownKey=this.key,this.shownAnchor=this.anchor}}hostDisconnected(){this.close()}render(i,e,t){return Ke?l`<div class=${this.cls} popover="auto" role=${e} aria-label=${t} @toggle=${this.onToggle} @keydown=${this.onKey}>${i}</div>`:m}closed(){window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("resize",this.onResize);let i=this.anchor,e=this.host.renderRoot,t=!!e.activeElement?.closest?.(`.${this.cls}`);this.key=void 0,this.anchor=void 0,this.shownKey=void 0,this.shownAnchor=void 0,this.closedAt=Date.now(),this.host.requestUpdate(),t&&this.keyboard&&i?.isConnected?i.focus({preventScroll:!0}):t&&e.activeElement.blur()}};var Ci={forward:n=>({rotation:0,velocity:n?300:150}),back:n=>({rotation:0,velocity:n?-200:-100}),left:n=>({rotation:n?90:45,velocity:0}),right:n=>({rotation:n?-90:-45,velocity:0})},Be=class{constructor(i,e=400,t=()=>{}){this.send=i;this.intervalMs=e;this.onError=t;this.generation=0;this.active=!1;this.inFlight=!1}start(i){this.stop(!1);let e=++this.generation;this.active=!0;let t=()=>{!this.active||e!==this.generation||(this.dispatch(i(),e),this.timer=setTimeout(t,this.intervalMs))};t()}stop(i){let e=this.active,t=++this.generation;this.active=!1,this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0,i&&e&&this.dispatch({rotation:0,velocity:0},t)}dispatch(i,e){if(this.inFlight){this.queued={move:i,generation:e};return}this.inFlight=!0,this.send(i).catch(t=>{e===this.generation&&this.onError(t)}).finally(()=>{this.inFlight=!1;let t=this.queued;this.queued=void 0,t&&t.generation===this.generation&&this.dispatch(t.move,t.generation)})}};var Tt="dreame-card:history-map-cache:v1";function jo(){return globalThis.localStorage}var Ze=class{constructor(i=jo()){this.persistentStorage=i;this.cache=new Map;this.load()}get(i,e=Date.now()){let t=this.cache.get(i);if(!t)return;let o=t.status==="valid"?2592e6:864e5;if(e-t.checkedAt>=o){this.cache.delete(i),this.persist();return}return t.status}set(i,e,t=Date.now()){if(this.cache.set(i,{status:e,checkedAt:t}),this.cache.size>500){let o=[...this.cache.entries()].sort(([,r],[,s])=>r.checkedAt-s.checkedAt)[0]?.[0];o&&this.cache.delete(o)}this.persist()}load(){try{let i=this.persistentStorage?.getItem(Tt);if(!i)return;let e=JSON.parse(i);if(!e||typeof e!="object")return;for(let[t,o]of Object.entries(e))o&&typeof o=="object"&&(o.status==="valid"||o.status==="invalid")&&Number.isFinite(o.checkedAt)&&this.cache.set(t,o)}catch{this.persistentStorage?.removeItem(Tt)}}persist(){try{let i=[...this.cache.entries()].sort(([,e],[,t])=>t.checkedAt-e.checkedAt).slice(0,500);this.persistentStorage?.setItem(Tt,JSON.stringify(Object.fromEntries(i)))}catch{}}};function Pi(n){try{let i=new URL(n,typeof window>"u"?"http://ha.local":window.location.origin),e=i.searchParams.get("token")??void 0;return i.searchParams.delete("token"),{key:i.toString(),token:e}}catch{return{key:n}}}var te=[{key:"main_brush",reset:"button.reset_main_brush"},{key:"side_brush",reset:"button.reset_side_brush"},{key:"filter",reset:"button.reset_filter"},{key:"mop_pad",reset:"button.reset_mop_pad"},{key:"sensor_dirty",reset:"button.reset_sensor"},{key:"wheel_dirty",reset:"button.reset_wheel"},{key:"water_outlet_filter_dirty",reset:"button.reset_water_outlet_filter"},{key:"onboard_dirty_water_tank",reset:"button.reset_onboard_dirty_water_tank"}];function Ct(n,i){return{name:n.t(`consumable.${i.key}`),left:n.st(n.eid(`sensor.${i.key}_left`))}}function We(n,i){let e=te.find(o=>o.reset===`button.reset_${i}`);if(e)return Ct(n,e);let t=n.eid(`sensor.${i}_left`)??n.eid(`sensor.${i}_dirty_left`);return t?{name:n.label(t),left:n.st(t)}:{name:re(i)}}function Ye(n){let i=new Set;return n.filter(e=>{let t=e.left?.entity_id??e.name;return i.has(t)?!1:(i.add(t),!0)})}function Xe(n,i){return _(i.left)?`${i.name} ${n.fmt(i.left)}`:i.name}var Ge=[{name:"cleaning",icon:"mdi:tune-variant"},{name:"rooms",icon:"mdi:floor-plan"},{name:"station",icon:"mdi:home-lightning-bolt-outline"},{name:"maintenance",icon:"mdi:wrench-outline"},{name:"settings",icon:"mdi:cog-outline"},{name:"history",icon:"mdi:history"}],Ht=["select.cleangenius","select.cleaning_mode","select.cleangenius_mode","select.suction_level","number.wetness_level","select.mop_pad_humidity","select.mop_pressure","select.cleaning_route"],Oi=[["group.mode",["select.cleangenius","select.cleangenius_mode","select.cleaning_mode","switch.customized_cleaning"]],["group.suction",["select.suction_level","switch.max_suction_power","switch.large_particles_boost"]],["group.mopping",["number.wetness_level","select.mop_pad_humidity","select.mop_pressure","switch.mopping_with_detergent","switch.mop_extend","select.mop_extend_frequency","switch.side_reach","switch.floor_direction_cleaning"]],["group.route",["select.cleaning_route","select.auto_recleaning","select.low_lying_area_frequency","switch.dynamic_obstacle_cleaning"]],["group.carpets",["select.carpet_cleaning","switch.carpet_boost","switch.intensive_carpet_cleaning","switch.clean_carpets_first","switch.lift_chassis_on_carpet","switch.side_brush_carpet_rotate"]]],Ii=["sensor.self_wash_base_status","sensor.auto_empty_status","sensor.drainage_status","sensor.station_drainage_status","sensor.dust_bag_drying_status","sensor.dust_bag_drying_left","sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status","sensor.hot_water_status","sensor.mop_pad","sensor.dust_collection","sensor.low_water_warning"],ue=["button.self_clean","button.manual_drying","button.start_auto_empty","button.manual_dust_bag_drying","button.base_station_cleaning","button.empty_water_tank","button.water_tank_draining","button.base_station_self_repair"],Di=[["group.mop_washing",["switch.self_clean","select.self_clean_frequency","number.self_clean_area","number.self_clean_time","select.washing_mode","select.water_temperature","switch.smart_mop_washing","switch.mop_washing_with_detergent","select.auto_rewashing"]],["group.drying",["switch.auto_drying","select.drying_time","switch.silent_drying"]],["group.emptying",["select.auto_empty_mode","switch.dust_bag_drying","switch.auto_water_refilling"]]],Li=[["group.obstacles",["switch.obstacle_avoidance","switch.ai_obstacle_detection","switch.ai_furniture_detection","switch.ai_pet_detection","switch.ai_fluid_detection","switch.fuzzy_obstacle_detection","switch.collision_avoidance","switch.stain_avoidance","select.stain_recognition","switch.active_light_enhanced_detection","switch.pet_focused_detection","switch.intelligent_recognition","switch.ai_obstacle_picture","switch.ai_obstacle_image_upload","switch.pet_picture","switch.obstacle_crossing","select.obstacle_crossing","switch.clearance_leg_obstacle_crossing","switch.active_suspension_crossing","select.auto_lds_coverage","switch.fill_light","switch.camera_light_brightness_auto","number.camera_light_brightness"]],["group.charging",["select.battery_charge_level","switch.power_saving","switch.resume_cleaning","switch.off_peak_charging","time.off_peak_charging_start","time.off_peak_charging_end"]],["group.dnd",["switch.dnd","time.dnd_start","time.dnd_end","switch.dnd_disable_auto_empty","switch.dnd_disable_resume_cleaning","switch.dnd_reduce_volume"]],["group.voice",["number.volume","switch.voice_assistant","switch.disable_voice_wake_up","select.voice_assistant_language","switch.streaming_voice_prompt","select.streaming_voice_prompt","switch.minimal_voice_prompts","switch.ring_light_always_on"]],["group.map",["select.selected_map","select.map_rotation","switch.multi_floor_map","button.start_fast_mapping","button.start_mapping","button.backup_saved_map","button.reload_shortcuts"]],["group.system",["switch.child_lock","switch.human_follow","switch.lds_state","button.clear_warning"]]],qi=["sensor.total_cleaned_area","sensor.total_cleaning_time","sensor.cleaning_count","sensor.first_cleaning_date","sensor.cleaning_history","sensor.cruising_history"],Hi=["select.order","select.name","select.visibility","select.floor_material","select.floor_material_direction"],Ko=["select.cleaning_mode","select.suction_level","number.wetness_level","select.mop_pad_humidity","select.mop_pressure","select.cleaning_times","select.cleaning_route"],Bo=["sensor.status","sensor.state","sensor.task_status","sensor.battery_level","sensor.charging_status","binary_sensor.charging_state","sensor.error","binary_sensor.problem","binary_sensor.maintenance","sensor.cleaned_area","sensor.cleaning_time","sensor.cleaning_progress","sensor.current_room","sensor.drying_progress","sensor.drying_left"];function Zo(){let n=new Set([...Ht,...Ii,...ue,...qi]);for(let[,i]of[...Oi,...Di,...Li])i.forEach(e=>n.add(e));for(let i of te)n.add(i.reset),n.add(`sensor.${i.key}_left`),n.add(`sensor.${i.key}_time_left`);return n}var Wo=Zo();function Ee(n,i,e){return Ti(n,e)?l`<section class="group">
    <h3 class="group-title">${n.t(i)}</h3>
    <div class="group-rows">${Ri(n,e)}</div>
  </section>`:m}function Yo(n){let i=Math.max(0,Math.min(100,n)),e=i<=10?"error":i<=25?"warning":"";return l`<div class="bar ${e}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${i}>
    <div class="bar-fill" style="width:${i}%"></div>
  </div>`}function Ui(n){let i=Object.values(n.vacuum?.attributes.shortcuts??{});return l`
    ${i.length?l`<section class="group">
          <h3 class="group-title">${n.t("group.shortcuts")}</h3>
          <div class="chips">
            ${i.map(e=>l`<button class="chip ${e.running?"active":""}" @click=${()=>n.confirm({label:e.name,action:()=>n.startShortcut(e.id)})}>
              <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${e.name}</span>
            </button>`)}
          </div>
        </section>`:m}
    ${Oi.map(([e,t])=>Ee(n,e,t))}
  `}function Vi(n){let i=n.value(n.eid("switch.customized_cleaning")??"")==="on",e=o=>Number(n.value(n.roomEntity(o.id,"select.order")??"")??NaN),t=[...n.rooms].sort((o,r)=>(e(o)||99)-(e(r)||99)||o.id-r.id);return t.length?l`
    <div class="group-rows">${ee(n,n.eid("switch.customized_cleaning"))}</div>
    ${i?m:l`<p class="note">${n.t("rooms.customize_off")}</p>`}
    <div class="room-list">
      ${t.map(o=>{let r=i?[...Hi,...Ko]:Hi,s=`room-${o.id}`,c=n.expanded.has(s),a=e(o);return l`<div class="room-card ${c?"open":""}">
          <div class="room-head" role="button" tabindex="0" aria-expanded=${c?"true":"false"}
            @click=${()=>n.toggleExpanded(s)} @keydown=${me(()=>n.toggleExpanded(s))}>
            <span class="room-dot" style="--room-color:${q(o.id)}"><ha-icon icon=${o.icon||"mdi:home-outline"}></ha-icon></span>
            <span class="room-name">${o.name}${o.hidden?l` <span class="muted">(${n.t("rooms.hidden")})</span>`:m}</span>
            ${Number.isFinite(a)?l`<span class="order-badge" title=${n.t("rooms.order")}>${a}</span>`:m}
            <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </div>
          ${c?l`<div class="group-rows">${r.map(d=>ee(n,n.roomEntity(o.id,d),{roomName:o.name}))}</div>`:m}
        </div>`})}
    </div>
  `:l`<p class="empty">${n.t("rooms.none")}</p>`}function Fi(n){let i=n.st(n.eid("sensor.drying_progress")),e=n.st(n.eid("sensor.drying_left")),t=ue.map(o=>n.eid(o)).filter(o=>!!o&&n.st(o)?.state!=="unavailable");return l`
    ${_(i)&&Number(i.state)>0?l`<section class="group">
          <h3 class="group-title">${n.t("status.drying")}</h3>
          <div class="progress-row">
            ${Yo(Number(i.state))}
            <span class="muted">${n.fmt(i)}${_(e)?l` · ${n.fmt(e)}`:m}</span>
          </div>
        </section>`:m}
    ${t.length?l`<section class="group">
          <h3 class="group-title">${n.t("group.station_actions")}</h3>
          <div class="action-grid">
            ${t.map(o=>{let r=n.st(o);return l`<button class="action-tile" @click=${()=>n.confirm({label:n.label(o),action:()=>n.press(o)})}>
                <ha-state-icon .hass=${n.hass} .stateObj=${r}></ha-state-icon>
                <span>${n.label(o)}</span>
              </button>`})}
          </div>
        </section>`:m}
    ${Ee(n,"group.station_status",Ii)}
    ${Di.map(([o,r])=>Ee(n,o,r))}
  `}var Pt=n=>n<=10?"error":n<=25?"warning":"ok";function Ni(n,i,e,t,o,r){let s=(i-e)/2,c=2*Math.PI*s,a=Math.max(0,Math.min(100,n));return l`<div class="ring ${t}" style="width:${i}px;height:${i}px" role="img" aria-label=${r}>
    <svg viewBox="0 0 ${i} ${i}" aria-hidden="true">
      <circle class="ring-track" cx=${i/2} cy=${i/2} r=${s} stroke-width=${e}></circle>
      <circle class="ring-value" cx=${i/2} cy=${i/2} r=${s} stroke-width=${e}
        stroke-dasharray="${c*a/100} ${c}" transform="rotate(-90 ${i/2} ${i/2})"></circle>
    </svg>
    <div class="ring-inner">${o}</div>
  </div>`}function Xo(n,i){if(!_(i))return"";let e=Number(i.state),t=i.attributes.unit_of_measurement,o=t==="d"?e*24:t==="min"?e/60:t==="h"?e:NaN;if(!Number.isFinite(o))return n.t("consumable.left",{h:n.fmt(i)});let r=o<48?n.t("maint.hours",{n:Math.round(o)}):n.t("maint.days",{n:Math.round(o/24)});return n.t("consumable.left",{h:r})}function ji(n){let i=te.map(a=>{let d=n.st(n.eid(`sensor.${a.key}_left`));return{...a,left:d,time:n.st(n.eid(`sensor.${a.key}_time_left`)),resetId:n.eid(a.reset),pct:Number(d?.state)}}).filter(a=>_(a.left)&&Number.isFinite(a.pct)).sort((a,d)=>a.pct-d.pct),e=new Set(i.map(a=>a.left.entity_id)),t=Ye((n.st(n.eid("binary_sensor.maintenance"))?.attributes.items??[]).map(a=>We(n,a))).filter(a=>!a.left||!e.has(a.left.entity_id)),o=a=>n.t(`consumable.${a}`),r=a=>Xo(n,a.time),s=i.filter(a=>a.pct<=25),c=i[0];return l`
    ${t.length?l`<div class="alert info"><ha-icon icon="mdi:wrench-clock"></ha-icon><div class="alert-text">${t.map(a=>l`<div>${Xe(n,a)}</div>`)}</div></div>`:m}
    ${c?l`<div class="mt-summary ${Pt(c.pct)}">
          ${Ni(c.pct,72,7,Pt(c.pct),l`<span class="mt-summary-pct">${Math.round(c.pct)}<small>%</small></span>`,`${o(c.key)} ${n.fmt(c.left)}`)}
          <div class="mt-summary-text">
            <span class="mt-summary-title">${s.length===0?n.t("maint.all_good"):s.length===1?n.t("maint.replace_one",{name:o(c.key)}):n.t("maint.due_many",{n:s.length})}</span>
            <span class="muted">${[s.length===1?"":n.t("maint.next",{name:o(c.key)}),n.fmt(c.left),r(c)].filter(Boolean).join(" \xB7 ")}</span>
          </div>
        </div>`:m}
    <section class="group">
      <h3 class="group-title">${n.t("group.consumables")}</h3>
      <div class="mt-grid">
        ${i.map(a=>{let d=o(a.key),p=Pt(a.pct),h=()=>n.moreInfo(a.left.entity_id);return l`<div class="mt-tile ${p}">
            <div class="mt-tile-head" role="button" tabindex="0" aria-label=${`${d}: ${n.t("common.more_info")}`} @click=${h} @keydown=${me(h)}>
              ${Ni(a.pct,48,4,p,l`<ha-state-icon .hass=${n.hass} .stateObj=${a.left}></ha-state-icon>`,n.fmt(a.left))}
              <div class="mt-tile-text">
                <span class="mt-name">${d}</span>
                <span class="mt-meta">
                  <span class="mt-pct">${n.fmt(a.left)}</span>
                  ${r(a)?l`<span class="mt-time muted">${r(a)}</span>`:m}
                </span>
              </div>
            </div>
            ${a.resetId?l`<button class="text-button mt-reset" aria-label=${n.t("consumable.reset_name",{name:ci(n.hass,d)})} @click=${()=>n.confirm({label:o(a.key),action:()=>n.press(a.resetId)})}>
                  <ha-icon icon="mdi:restore"></ha-icon><span class="mt-reset-label">${n.t("consumable.reset")}</span>
                </button>`:m}
          </div>`})}
      </div>
    </section>
  `}function Ki(n){let i=[],e=[];for(let[o,r]of n.res.global){if(Wo.has(o))continue;let s=o.split(".")[0];s!=="camera"&&(s==="sensor"||s==="binary_sensor"?Bo.includes(o)||e.push(r):i.push(r))}let t=n.vacuum?.attributes.schedule??[];return l`
    ${Li.map(([o,r])=>Ee(n,o,r))}
    ${t.length?l`<section class="group">
          <h3 class="group-title">${n.t("group.schedule")} <span class="muted">· ${n.t("common.read_only")}</span></h3>
          <div class="group-rows">
            ${t.map(o=>l`<div class="row">
              <div class="row-head"><ha-icon class="row-icon" icon=${o.enabled?"mdi:calendar-clock":"mdi:calendar-remove-outline"}></ha-icon><span class="row-name">${o.time}</span></div>
              <span class="row-value">${Go(n,o.repeats)}</span>
            </div>`)}
          </div>
        </section>`:m}
    ${i.some(o=>ee(n,o)!==m)?l`<section class="group"><h3 class="group-title">${n.t("group.other")}</h3><div class="group-rows">${i.map(o=>ee(n,o))}</div></section>`:m}
    ${e.length?l`<section class="group"><h3 class="group-title">${n.t("group.diagnostics")}</h3><div class="group-rows">${e.map(o=>ee(n,o))}</div></section>`:m}  `}function Go(n,i){if(!/^[01]{7}$/.test(i??""))return String(i??"");let e=new Intl.DateTimeFormat(n.hass.locale?.language||"en",{weekday:"short"});return[...i].map((t,o)=>t==="1"?e.format(new Date(2023,0,1+o)):"").filter(Boolean).join(", ")}function Qo(n){return Object.entries(n).map(([i,e])=>{if(!i.trim()||!e||typeof e!="object")return;let t=Number(e.timestamp);if(!(!Number.isFinite(t)||t<=0))return{key:i,...e}}).filter(i=>!!i)}function Jo(n,i,e){let t=[],o=!1;return n.forEach((r,s)=>{let c=i[s];if(!c)return;let a=e(c);if(a==="loading"){o=!0;return}a==="valid"&&t.push({run:r,pic:c})}),{runs:o?[]:t,pending:o}}function Bi(n){let i=n.st(n.eid("sensor.cleaning_history")),e=i?Qo(i.attributes):[],t=Object.values(n.mapCamera?.attributes.cleaning_history_picture??{}).filter(a=>typeof a=="string"&&a.trim().length>0),o=Jo(e,t,a=>n.historyMapStatus(a)),r=Object.entries(n.mapCamera?.attributes.obstacles??{}),s=Object.entries(n.mapCamera?.attributes.obstacle_picture??{}),c=a=>s.find(([d])=>d.split(":")[0]===a)?.[1];return l`
    ${Ee(n,"group.totals",qi.slice(0,4))}
    <section class="group">
      <h3 class="group-title">${n.t("group.runs")}</h3>
      ${o.runs.length?l`<div class="runs">
            ${o.runs.map(({run:a,pic:d})=>{let p=`run-${a.key}`,h=n.expanded.has(p);return l`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon ${a.completed?"ok":"ko"}" icon=${a.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}
                    title=${n.t(a.completed?"history.completed":"history.interrupted")}></ha-icon>
                  <div class="run-text">
                    <span class="run-date">${n.formatDate(Number(a.timestamp))}</span>
                    <span class="muted">${[a.cleaned_area,a.cleaning_time,a.status].filter(Boolean).join(" \xB7 ")}</span>
                  </div>
                  ${d?l`<button class="text-button" aria-expanded=${h?"true":"false"} @click=${()=>n.toggleExpanded(p)}>
                        <ha-icon icon=${h?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                        <span class="sr-only">${n.t(h?"history.hide_map":"history.show_map")}</span>
                      </button>`:m}
                </div>
                ${h&&d?l`<img class="run-map" src=${d} alt="" loading="lazy" />`:m}
              </div>`})}
          </div>`:o.pending?l`<p class="empty">${n.t("map.loading")}</p>`:l`<p class="empty">${n.t("history.empty")}</p>`}
    </section>
    ${r.length?l`<section class="group">
          <h3 class="group-title">${n.t("group.obstacle_photos")}</h3>
          <div class="obstacles">
            ${r.map(([a,d])=>{let p=c(a);return l`<figure class="obstacle">
                ${p?l`<img src=${p} alt=${d.type??""} loading="lazy" />`:l`<div class="obstacle-ph"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
                <figcaption><strong>${d.type??""}</strong><span class="muted">${[d.room,d.possibility?`${d.possibility}%`:""].filter(Boolean).join(" \xB7 ")}</span></figcaption>
              </figure>`})}
          </div>
        </section>`:m}
  `}function Zi(n){let i={ArrowUp:"forward",ArrowDown:"back",ArrowLeft:"left",ArrowRight:"right"},e=r=>s=>{s.preventDefault(),s.currentTarget.setPointerCapture?.(s.pointerId),n.remoteStart(r)},t=()=>n.remoteStop(),o=(r,s,c)=>l`<button
    class="dpad-btn ${r} ${n.remoteDir===r?"active":""}"
    aria-label=${n.t(c)}
    title=${n.t(c)}
    @pointerdown=${e(r)}
    @pointerup=${t}
    @pointercancel=${t}
    @lostpointercapture=${t}
    @keydown=${a=>(a.key===" "||a.key==="Enter")&&!a.repeat&&(a.preventDefault(),n.remoteStart(r))}
    @keyup=${a=>(a.key===" "||a.key==="Enter")&&n.remoteStop()}
    @contextmenu=${a=>a.preventDefault()}
  ><ha-icon icon=${s}></ha-icon></button>`;return l`
    <p class="note">${n.t("remote.hint")}</p>
    <div
      class="dpad"
      role="group"
      tabindex="0"
      aria-label=${n.t("sheet.remote")}
      @keydown=${r=>i[r.key]&&(r.preventDefault(),!r.repeat&&n.remoteStart(i[r.key]))}
      @keyup=${r=>i[r.key]&&n.remoteStop()}
    >
      ${o("forward","mdi:arrow-up-bold","remote.forward")}
      ${o("left","mdi:rotate-left","remote.left")}
      <button class="dpad-stop" aria-label=${n.t("remote.stop")} title=${n.t("remote.stop")} @click=${t}><ha-icon icon="mdi:stop"></ha-icon></button>
      ${o("right","mdi:rotate-right","remote.right")}
      ${o("back","mdi:arrow-down-bold","remote.back")}
    </div>
    <div class="remote-row">
      <button class="chip" aria-pressed=${n.remoteFast?"true":"false"} @click=${()=>n.setRemoteFast(!n.remoteFast)}>
        <ha-icon icon=${n.remoteFast?"mdi:speedometer":"mdi:speedometer-slow"}></ha-icon><span>${n.t("remote.fast")}</span>
      </button>
      <button class="chip" @click=${()=>n.dock()}><ha-icon icon="mdi:home-import-outline"></ha-icon><span>${n.t("action.dock")}</span></button>
    </div>
  `}var Qe="dreame-card-dialog",Me=class extends M{constructor(){super(...arguments);this.dialogNext=!0;this._closedFired=!1;this._tabDrag=!1;this._handleTabTouchStart=e=>{e.stopPropagation()};this._handleTabPointerDown=e=>{e.pointerType==="mouse"&&e.button!==0||(this._tabPointerStart={x:e.clientX,y:e.clientY},this._tabDrag=!1)};this._handleTabPointerMove=e=>{let t=this._tabPointerStart;t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>8&&(this._tabDrag=!0)};this._handleTabPointerUp=()=>{this._tabPointerStart&&window.setTimeout(()=>{this._tabPointerStart=void 0,this._tabDrag=!1})};this._handleTabClick=(e,t)=>{if(this._tabDrag){e.preventDefault(),e.stopPropagation();return}this.params?.host.openSheet(t)};this._handleDialogShown=()=>{let e=this.params?.host,t=this.params?.scrollSnapshot;!e||!t||(requestAnimationFrame(()=>e.restoreSheetScroll(t)),requestAnimationFrame(()=>requestAnimationFrame(()=>e.restoreSheetScroll(t))))};this._handleClosed=e=>{if(e.target!==e.currentTarget||this._closedFired)return;let t=this.params?.host,o=this.params?.scrollSnapshot;if(t?.closeSheet(),this._closeResolve?.(!0),this._closePromise=void 0,this._closeResolve=void 0,this._closedFired=!0,this.dispatchEvent(new CustomEvent("dialog-closed",{detail:{dialog:this.localName},bubbles:!0,composed:!0})),this.remove(),t&&o){let r=()=>t.restoreSheetScroll(o);requestAnimationFrame(r),requestAnimationFrame(()=>requestAnimationFrame(r)),window.setTimeout(r,50),window.setTimeout(r,150)}}}get params(){return this._params}set params(e){let t=this._params;this._params=e,this.requestUpdate("params",t)}_scrollSelectedTab(){this.renderRoot.querySelector(".dialog-tabs .chip[aria-selected='true']")?.scrollIntoView({behavior:"auto",block:"nearest",inline:"center"})}updated(e){super.updated(e);let t=this.params?.name;if(t!==this._lastTabName&&(this._lastTabName=t,requestAnimationFrame(()=>this._scrollSelectedTab())),!e.has("params"))return;let o=this.params?.host;this._registeredHost&&this._registeredHost!==o&&this._registeredHost.unregisterSheetDialog(this),this._registeredHost=o,this._registeredHost?.registerSheetDialog(this),requestAnimationFrame(()=>this._scrollSelectedTab())}disconnectedCallback(){this._registeredHost&&(this._registeredHost.unregisterSheetDialog(this),this._registeredHost=void 0),this._closedFired||(this._closedFired=!0,this._closeResolve?.(!0),this._closePromise=void 0,this._closeResolve=void 0,this.dispatchEvent(new CustomEvent("dialog-closed",{detail:{dialog:this.localName},bubbles:!0,composed:!0}))),super.disconnectedCallback()}closeDialog(){if(this._closePromise)return this._closePromise;let e=this.renderRoot.querySelector("ha-adaptive-dialog");return e?(this._closePromise=new Promise(t=>{this._closeResolve=t}),e.open=!1,this._closePromise):!0}_content(e,t){switch(t){case"cleaning":return Ui(e);case"rooms":return Vi(e);case"station":return Fi(e);case"maintenance":return ji(e);case"settings":return Ki(e);case"history":return Bi(e);case"remote":return Zi(e)}}render(){let e=this.params;if(!e)return m;let{host:t,name:o}=e;return l`
      <ha-adaptive-dialog
        .open=${!0}
        .headerTitle=${t.t(`sheet.${o}`)}
        width="large"
        flexcontent
        style="--ha-dialog-surface-background:Canvas;--ha-dialog-surface-backdrop-filter:none;--ha-dialog-scrim-backdrop-filter:blur(3px);--dialog-content-padding:0;--ha-bottom-sheet-height:100dvh;--ha-bottom-sheet-max-height:100dvh;--ha-bottom-sheet-surface-background:Canvas;--ha-bottom-sheet-border-radius:0;--ha-bottom-sheet-content-padding:0;"
        @opened=${this._handleDialogShown}
        @after-show=${this._handleDialogShown}
        @closed=${this._handleClosed}
      >
        ${o==="remote"?m:l`<div
              class="dialog-tabs"
              role="tablist"
              @touchstart=${this._handleTabTouchStart}
              @pointerdown=${this._handleTabPointerDown}
              @pointermove=${this._handleTabPointerMove}
              @pointerup=${this._handleTabPointerUp}
              @pointercancel=${this._handleTabPointerUp}
            >
              ${Ge.map(r=>l`<button
                  class="chip"
                  role="tab"
                  aria-selected=${r.name===o?"true":"false"}
                  aria-pressed=${r.name===o?"true":"false"}
                  @click=${s=>this._handleTabClick(s,r.name)}
                >
                  <ha-icon icon=${r.icon}></ha-icon>
                  <span>${t.t(`sheet.${r.name}`)}</span>
                </button>`)}
            </div>`}
        <div class="dialog-content">${this._content(t,o)}</div>
      </ha-adaptive-dialog>
    `}};Me.styles=[Le,ne,T`
    @media (min-width: 871px) and (min-height: 501px) {
      :host {
        --ha-dialog-min-height: min(80vh, 720px);
        --ha-dialog-max-height: min(80vh, 720px);
        --ha-dialog-width-lg: 512px;
        --vertical-align-dialog: flex-start;
        --dialog-surface-margin-top: var(--ha-space-10, 40px);
      }
    }

    @media (max-width: 870px), (max-height: 500px) {
      ha-adaptive-dialog {
        --ha-dynamic-viewport-height: calc(100dvh + 48px);
      }
    }

    .dialog-tabs {
      position: sticky;
      top: 0;
      z-index: 1;
      display: flex;
      flex: none;
      gap: var(--ha-space-1, 4px);
      padding: var(--ha-space-1, 4px) var(--ha-space-4, 16px) var(--ha-space-3, 12px);
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      scroll-padding-inline: var(--ha-space-4, 16px);
      overscroll-behavior-x: contain;
      -webkit-overflow-scrolling: touch;
      border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      background: Canvas;
      touch-action: pan-x;
    }

    .dialog-tabs::-webkit-scrollbar {
      display: none;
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
  `];function Ae(n){let i=n.currentTarget;if(Math.abs(n.deltaY)<=Math.abs(n.deltaX)||i.scrollWidth<=i.clientWidth)return;let e=i.scrollWidth-i.clientWidth,t=Math.max(0,Math.min(e,i.scrollLeft+n.deltaY));t!==i.scrollLeft&&(n.preventDefault(),i.scrollLeft=t)}function Nt(n){if(!(n instanceof HTMLElement))return;let i=n.scrollWidth-n.clientWidth;n.toggleAttribute("data-more-start",n.scrollLeft>1),n.toggleAttribute("data-more-end",n.scrollLeft<i-1)}var Re=n=>Nt(n.currentTarget),Je=new WeakMap;function Te(n){if(n.pointerType!=="mouse"||n.button!==0)return;let i=n.currentTarget;i.scrollWidth<=i.clientWidth||Je.set(i,{pointerId:n.pointerId,startX:n.clientX,startLeft:i.scrollLeft,moved:!1})}function Ce(n){let i=n.currentTarget,e=Je.get(i);if(!e||e.pointerId!==n.pointerId)return;let t=n.clientX-e.startX;if(!e.moved){if(Math.abs(t)<5)return;e.moved=!0,i.setPointerCapture(n.pointerId),i.setAttribute("data-dragging","")}n.preventDefault(),i.scrollLeft=e.startLeft-t}function j(n){let i=n.currentTarget,e=Je.get(i);if(!e||e.pointerId!==n.pointerId||(Je.delete(i),i.removeAttribute("data-dragging"),!e.moved))return;let t=o=>{o.stopPropagation(),o.preventDefault()};i.addEventListener("click",t,{capture:!0,once:!0}),window.setTimeout(()=>i.removeEventListener("click",t,{capture:!0}),0)}var O=["all","rooms","zone","spot","goto"];var Qi="0.1.64",et="dreame-card",It="dreame-card-editor",en=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),tn=n=>en.has(n)?`var(--${n}-color)`:n,on={all:"mdi:home-outline",rooms:"mdi:floor-plan",zone:"mdi:selection-drag",spot:"mdi:target",goto:"mdi:map-marker-outline"},Wi=new Set(["no_error","none","0",""]),nn=new Set(["idle","completed","complete","off","standby","no_task","not_performed","drying_complete"]),Yi=new Set(["installed","enabled","normal","ok","sufficient","available","idle"]),Xi=["sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status"],rn=5e3,Ot=[],Gi=48,sn=700;function an(n,i){if(!Number.isFinite(n))return"mdi:battery-unknown";let e=Math.round(n/10)*10;return i?e>=100?"mdi:battery-charging-100":e<=0?"mdi:battery-charging-outline":`mdi:battery-charging-${e}`:e>=100?"mdi:battery":e<=0?"mdi:battery-outline":`mdi:battery-${e}`}var Pe=class extends M{constructor(){super(...arguments);this.res={deviceName:"",global:new Map,rooms:new Map,all:[]};this.expanded=new Set;this._mode="all";this._selected=[];this._zones=[];this._repeats=1;this._pending=new Map;this._drafts=new Map;this._loader=new Ve(()=>this._requestUpdate());this.remoteFast=!1;this._remote=new Be(e=>this._sendRemoteMove(e),400,e=>this._handleRemoteError(e));this._obstaclePop=new he(this,"obstacle-pop",240);this._historyMapStatus=new Map;this._historyMapCache=new Ze;this._onVisibility=()=>{document.visibilityState==="visible"&&this._syncMap()}}static getConfigElement(){return document.createElement(It)}static getStubConfig(e){let t=di(e);return t?{device_id:t}:{}}_requestUpdate(){this.requestUpdate(),this._sheetDialog?.requestUpdate()}registerSheetDialog(e){this._sheetDialog=e}unregisterSheetDialog(e){this._sheetDialog===e&&(this._sheetDialog=void 0)}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.modes&&(!Array.isArray(e.modes)||e.modes.some(o=>!O.includes(o))))throw new Error(`modes must be a list of: ${O.join(", ")}`);let t=this._config?.device_id!==e.device_id||this._config?.entity!==e.entity;this._config={...e},this._mode=e.default_mode&&O.includes(e.default_mode)?e.default_mode:e.modes?.[0]??"all",t&&this._resetRobotState(),e.color?this.style.setProperty("--card-accent",tn(e.color)):this.style.removeProperty("--card-accent"),this._hass&&(this.res=se(this._hass,this._config),this._syncMap()),this._requestUpdate()}set hass(e){let t=this._hass;this._hass=e,this._config&&((!t||t.entities!==e.entities||t.devices!==e.devices)&&(this.res=se(e,this._config)),this._followFloor(),this._dropSettledPending(),this._syncMap(),(!t||this._changed(t,e))&&this._requestUpdate())}_resetRobotState(){this.isConnected&&(this._obstaclePop.close(),this._sheetDialog?.remove(),this._sheetDialog=void 0),this._remoteHalt(!1),this._sheet=void 0,this.confirmation=void 0,this.timePicker=void 0,this.expanded.clear(),this._selected=[],this._zones=[],this._point=void 0,this._floor=void 0,this._repeats=1,this._pending.clear(),this._historyMapStatus.clear(),this._drafts.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0),this._image=void 0,this._imageLoading=void 0,this._imageModel=void 0,this._extrasCache=void 0}_followFloor(){let e=qe(this.vacuum);e!==void 0&&(this._floor!==void 0&&e!==this._floor&&this._clearSelection(),this._floor=e)}_syncMap(){let e=this._hass;if(!e||!this._config)return;let t=this.st(this.eid("camera.map_data")),o=_(t)?t.attributes.entity_picture:void 0,r=this.mapCamera?.attributes.frame_id,s=o?`${o}#${r??t?.last_updated??""}`:void 0,c=this.vacuum,a=Number(this.st(this.eid("sensor.cleaned_area"))?.state),d=!!c&&H.has(c.state)&&Number.isFinite(a)&&a>0;this._loader.update(e,o,s,d),this._usesImage()&&this._loadImage()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibility),this._syncMap()}get hass(){return this._hass}_changed(e,t){return e.entities!==t.entities||e.devices!==t.devices||e.locale!==t.locale||e.language!==t.language||e.themes!==t.themes?!0:this.res.all.some(o=>e.states[o]!==t.states[o])||!!this.res.vacuum&&e.states[this.res.vacuum]!==t.states[this.res.vacuum]}disconnectedCallback(){this._sheetDialog?.remove(),this._sheetDialog=void 0,super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibility),this._remoteHalt(!0),this._loader.dispose(),this._imageLoading=void 0;for(let e of this._drafts.values())window.clearTimeout(e.timer);this._drafts.clear(),this._pending.clear(),this._historyMapStatus.clear(),this._pendingExpiryTimer!==void 0&&(clearTimeout(this._pendingExpiryTimer),this._pendingExpiryTimer=void 0)}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6}}t(e,t){return k(this._hass,e,t)}st(e){return e?this._hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}roomEntity(e,t){return this.res.rooms.get(e)?.get(t)}get vacuum(){return this.st(this.res.vacuum)}get mapCamera(){return this.st(this.eid("camera.map"))}value(e){let t=this._drafts.get(e);if(t)return String(t.value);let o=this._pending.get(e);return o&&o.until>Date.now()?o.value:this.st(e)?.state}historyMapStatus(e){let t=Pi(e),o=this._historyMapStatus.get(t.key);if(o?.status==="valid")return"valid";if(o?.status==="loading"&&o.token===t.token)return"loading";if(o?.status==="invalid"&&o.token===t.token)return"invalid";let r=this._historyMapCache.get(t.key);if(r)return this._historyMapStatus.set(t.key,{status:r,token:t.token}),r;this._historyMapStatus.set(t.key,{status:"loading",token:t.token});let s=new Image;return s.onload=()=>{this._historyMapStatus.get(t.key)?.token===t.token&&(this._historyMapStatus.set(t.key,{status:"valid",token:t.token}),this._historyMapCache.set(t.key,"valid"),this._requestUpdate())},s.onerror=()=>{this._historyMapStatus.get(t.key)?.token===t.token&&(this._historyMapStatus.set(t.key,{status:"invalid",token:t.token}),this._historyMapCache.set(t.key,"invalid"),this._requestUpdate())},s.src=e,"loading"}label(e,t){return ae(this.st(e),this.res.deviceName,t)}fmt(e,t){try{return this._hass?.formatEntityState?.(e,t)??t??e.state}catch{return t??e.state}}setOption(e,t){this._optimistic(e,t),this._call("select","select_option",{entity_id:e,option:t})}setSwitch(e,t){this._optimistic(e,t?"on":"off"),this._call("switch",t?"turn_on":"turn_off",{entity_id:e})}stepNumber(e,t){let o=this._drafts.get(e);o&&window.clearTimeout(o.timer);let r=window.setTimeout(()=>{this._drafts.delete(e),this._optimistic(e,String(t)),this._call("number","set_value",{entity_id:e,value:t})},sn);this._drafts.set(e,{value:t,timer:r}),this._requestUpdate()}press(e){this._call("button","press",{entity_id:e})}setTime(e,t){this._optimistic(e,t),this._call("time","set_value",{entity_id:e,time:t})}openTimePicker(e,t){let o=(this.value(e)??this.st(e)?.state??"00:00").slice(0,5),r=/^(\d{1,2}):(\d{2})$/.exec(o),s=Math.min(23,Math.max(0,Number(r?.[1]??0))),c=Math.min(59,Math.max(0,Number(r?.[2]??0)));this.renderRoot.querySelector(".time-picker-dialog")?.close(),this.confirmation=void 0,this.timePicker={id:e,name:t,hour:s,minute:c},this._requestUpdate()}moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}confirm(e){this.renderRoot.querySelector(".confirm-dialog")?.close(),this.confirmation=e,this._requestUpdate()}_resolveConfirmation(e){let t=this.confirmation;this.confirmation=void 0,this._requestUpdate(),e&&t?.action()}_confirmationClosed(){this.confirmation=void 0,this._requestUpdate()}_timePickerSelect(e,t){let o=this.timePicker;o&&(o[e]=t,this._requestUpdate())}_resolveTimePicker(e){let t=this.timePicker;if(this.renderRoot.querySelector(".time-picker-dialog")?.close(),this.timePicker=void 0,e&&t){let r=String(t.hour).padStart(2,"0"),s=String(t.minute).padStart(2,"0");this.setTime(t.id,`${r}:${s}:00`)}else this._requestUpdate()}_timeWheel(e,t,o,r){return l`<select
      class="time-wheel-native"
      aria-label=${r}
      .value=${String(o).padStart(2,"0")}
      @change=${s=>this._timePickerSelect(e,Number(s.target.value))}
    >
      ${Array.from({length:t},(s,c)=>{let a=String(c).padStart(2,"0");return l`<option value=${String(c)}>${a}</option>`})}
    </select>`}toggleExpanded(e){this.expanded.has(e)?this.expanded.delete(e):this.expanded.add(e),this._requestUpdate()}remoteStart(e){this.remoteDir!==e&&(this.remoteDir=e,this._remote.start(()=>Ci[e](this.remoteFast)),this._requestUpdate())}remoteStop(){this._remoteHalt(!0)}setRemoteFast(e){this.remoteFast=e,this._requestUpdate()}dock(){this._call("vacuum","return_to_base",{entity_id:this.res.vacuum})}_remoteHalt(e){let t=!!this.remoteDir;this.remoteDir=void 0,this._remote.stop(e&&t),t&&this._requestUpdate()}_sendRemoteMove(e){let t=this._hass;return t?t.callService(A,"vacuum_remote_control_move_step",{entity_id:this.res.vacuum,...e}):Promise.reject(new Error("Home Assistant is unavailable"))}_handleRemoteError(e){this._remote.stop(!1);let t=e instanceof Error?e.message:String(e);this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:t})},bubbles:!0,composed:!0})),this.remoteDir&&(this.remoteDir=void 0,this._requestUpdate())}startShortcut(e){this._call(A,"vacuum_start_shortcut",{entity_id:this.res.vacuum,shortcut_id:e})}formatDate(e){let t=this._hass;if(!t||!Number.isFinite(e))return"";let o=t.locale??{language:t.language},r=o.time_format==="12"?!0:o.time_format==="24"?!1:void 0,s=o.time_zone==="server"?t.config?.time_zone:void 0;try{return new Intl.DateTimeFormat(o.language||t.language,{day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:r,timeZone:s}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleString()}}async _call(e,t,o){try{await this._hass?.callService(e,t,o)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}_optimistic(e,t){this._pending.set(e,{value:t,until:Date.now()+rn}),this._schedulePendingExpiry(),this._requestUpdate()}_schedulePendingExpiry(){if(this._pendingExpiryTimer!==void 0&&clearTimeout(this._pendingExpiryTimer),!this._pending.size){this._pendingExpiryTimer=void 0;return}let e=Math.min(...[...this._pending.values()].map(t=>t.until));this._pendingExpiryTimer=setTimeout(()=>{this._pendingExpiryTimer=void 0,this._dropSettledPending(),this._requestUpdate()},Math.max(0,e-Date.now()+1))}_dropSettledPending(){let e=Date.now();for(let[t,o]of this._pending)(o.until<=e||this.st(t)?.state===o.value)&&this._pending.delete(t);this._schedulePendingExpiry()}_modes(){let e=this._config?.modes?.length?this._config.modes:O,t=!!this._model();return e.filter(o=>t||o==="all"||o==="rooms")}get mode(){let e=this._modes();return e.includes(this._mode)?this._mode:e[0]??"all"}_setMode(e){this._mode=e,e!=="spot"&&e!=="goto"&&(this._point=void 0),this._requestUpdate()}_toggleRoom(e){if(this.mode!=="rooms"){if(!this._modes().includes("rooms"))return;this._mode="rooms",this._selected=[]}this._selected=this._selected.includes(e)?this._selected.filter(t=>t!==e):[...this._selected,e],this._requestUpdate()}_clearSelection(){this._selected=[],this._zones=[],this._point=void 0,this._requestUpdate()}get rooms(){let e=this._loader.map?.segments.map(t=>({id:t.id,name:t.name??`#${t.id}`}));return Ue(this._hass,this.res,e)}_usesImage(){if(this._loader.map)return!1;let e=this.st(this.eid("camera.map_data"));return!_(e)||!!this._loader.error&&!this._loader.loading}_loadImage(){let e=this.mapCamera,t=_(e)?e.attributes.entity_picture:void 0;if(!t||t===this._image?.url||t===this._imageLoading||!Array.isArray(e?.attributes.calibration_points))return;this._imageLoading=t;let o=new Image;o.onload=()=>{this._imageLoading===t&&(this._image={url:t,width:o.naturalWidth,height:o.naturalHeight},this._imageLoading=void 0,this._requestUpdate())},o.onerror=()=>{this._imageLoading===t&&(this._imageLoading=void 0),this._requestUpdate()},o.src=this._hass?.hassUrl?this._hass.hassUrl(t):t}_model(){if(this._loader.map)return this._loader.map;if(!this._usesImage()||!this._image)return;let e=this.mapCamera;if(e)return(this._imageModel?.key!==e||this._imageModel.image!==this._image)&&(this._imageModel={key:e,image:this._image,model:fi(e.attributes,this._image.url,this._image.width,this._image.height)}),this._imageModel.model}_primary(){let e=this.vacuum,t=this.res.vacuum;if(!e||!_(e))return{label:this.t("action.start"),icon:"mdi:play"};let o=e.attributes;if(e.state==="cleaning"||e.state==="returning"&&!o.returning_paused)return{label:this.t("action.pause"),icon:"mdi:pause",run:()=>this._call("vacuum","pause",{entity_id:t})};if(e.state==="paused"||o.returning_paused)return{label:this.t("action.resume"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:t})};let r=this._repeats;switch(this.mode){case"rooms":{let s=this._selected.length;return{label:s===1?this.t("action.clean_room"):s?this.t("action.clean_rooms",{n:s}):this.t("action.start"),icon:"mdi:play",run:s?()=>this._call(A,"vacuum_clean_segment",{entity_id:t,segments:this._selected,repeats:r}):void 0}}case"zone":{let s=this._zones.length;return{label:s===1?this.t("action.clean_zone"):s?this.t("action.clean_zones",{n:s}):this.t("action.start"),icon:"mdi:play",run:s?()=>this._call(A,"vacuum_clean_zone",{entity_id:t,zone:this._zones,repeats:r}):void 0}}case"spot":return{label:this.t("action.clean_spot"),icon:"mdi:play",run:this._point?()=>this._call(A,"vacuum_clean_spot",{entity_id:t,points:[this._point],repeats:r}):void 0};case"goto":return{label:this.t("action.go_here"),icon:"mdi:map-marker-right-outline",run:this._point?()=>this._call(A,"vacuum_goto",{entity_id:t,x:this._point[0],y:this._point[1]}):void 0};default:return{label:this.t("action.start"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:t})}}}_hidden(e){return!!this._config?.hide?.includes(e)}render(){return!this._config||!this._hass?m:!this.res.deviceId&&!this.res.vacuum?l`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum"></ha-icon><div class="alert-text">${this.t("error.no_device")}</div></div></div></ha-card>`:this.vacuum?l`<ha-card>
      <div class="card">
        ${this._hidden("header")?m:this._header()}
        ${this._hidden("alerts")?m:this._alerts()}
        ${this._hidden("status")?m:this._status()}
        ${this._hidden("map")?m:this._map()}
        ${this._hidden("modes")?m:this._modesBar()}
        ${this._hidden("quick")?m:this._quick()}
        ${this._hidden("actions")?m:this._actions()}
        ${this._hidden("menu")?m:this._menu()}
      </div>
      ${this._sheet?m:this._obstaclePanel()}
      ${this.confirmation?l`
            <div
              class="confirm-popover"
              popover
              role="alertdialog"
              aria-label=${this.confirmation.label}
              @toggle=${e=>{e.newState==="closed"&&this._confirmationClosed()}}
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
          `:m}
      ${this.timePicker?l`<dialog
            class="time-picker-dialog"
            aria-label=${this.timePicker.name}
            @cancel=${e=>{e.preventDefault(),this._resolveTimePicker(!1)}}
            @click=${e=>{e.target===e.currentTarget&&this._resolveTimePicker(!1)}}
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
          </dialog>`:m}
    </ha-card>
  `:l`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><div class="alert-text">${this.t("error.not_found")}</div></div></div></ha-card>`}updated(){let e=this.renderRoot.querySelector(".confirm-popover");this.confirmation&&e&&!e.matches(":popover-open")&&e.showPopover();let t=this.renderRoot.querySelector(".time-picker-dialog");this.timePicker&&t&&!t.open&&t.showModal()}_header(){let e=this.vacuum,t=this.st(this.eid("sensor.error")),o=e.state==="error"||_(t)&&!Wi.has(t.state),r=H.has(e.state)||!!e.attributes.washing||!!e.attributes.drying,s=o?"var(--error-color, #db4437)":r?"var(--card-accent)":"var(--state-inactive-color, #9e9e9e)",c=this.st(this.eid("sensor.state")),a=this.st(this.eid("sensor.status")),d=[_(c)?this.fmt(c):_(a)?this.fmt(a):this.fmt(e)],p=this.st(this.eid("sensor.cleaning_progress"));H.has(e.state)&&_(p)&&Number(p.state)>0&&d.push(this.fmt(p));let h=this.st(this.eid("sensor.current_room"));e.state==="cleaning"&&_(h)&&d.push(h.state);let b=this._config.name||this.res.deviceName||String(e.attributes.friendly_name??""),g=this.st(this.eid("sensor.battery_level")),u=_(g)?Number(g.state):Number(e.attributes.battery_level??e.attributes.battery),f=this.st(this.eid("binary_sensor.charging_state"))?.state==="on"||!!e.attributes.charging,v=u<=15?"var(--error-color, #db4437)":u<=30?"var(--warning-color, #ffa600)":f?"var(--success-color, #43a047)":"var(--secondary-text-color)",x=this._config.icon||(o?"mdi:robot-vacuum-alert":"mdi:robot-vacuum"),y=()=>this.moreInfo(e.entity_id);return l`<div class="tile" style="--tile-color:${s}">
      <div class="tile-main" role="button" tabindex="0" @click=${y} @keydown=${me(y)}>
        <div class="tile-icon"><ha-icon icon=${x}></ha-icon>${o?l`<span class="badge"><ha-icon icon="mdi:exclamation-thick"></ha-icon></span>`:m}</div>
        <div class="tile-info">
          <span class="primary">${b}</span>
          <span class="secondary">${d.filter(Boolean).join(" \xB7 ")}</span>
        </div>
      </div>
      ${Number.isFinite(u)?l`<button class="battery" style="--battery-color:${v}" title=${this.t("status.battery")}
            @click=${()=>this.moreInfo(g?.entity_id??e.entity_id)}>
            <ha-icon icon=${an(u,f)}></ha-icon>${Math.round(u)}%
          </button>`:m}
    </div>`}_alerts(){let e=[],t=this.vacuum;_(t)||e.push({type:"warning",icon:"mdi:wifi-off",title:this.t("status.offline")});let o=this.st(this.eid("sensor.error")),r=this.eid("button.clear_warning");if(_(o)&&!Wi.has(o.state)){let p=String(o.attributes.description??"");e.push({type:"error",icon:"mdi:alert-circle-outline",title:this.fmt(o),text:p&&p!==this.fmt(o)?p:void 0,entity:o.entity_id,action:r&&this.st(r)?.state!=="unavailable"?{label:this.label(r),run:()=>this.press(r)}:void 0})}else{let p=this.st(this.eid("binary_sensor.problem"));p?.state==="on"&&e.push({type:"warning",icon:"mdi:alert-outline",title:this.label(p.entity_id),text:[p.attributes.type,p.attributes.code].filter(Boolean).join(" "),entity:p.entity_id})}let s=this.st(this.eid("sensor.low_water_warning"));_(s)&&s.state!=="no_warning"&&e.push({type:"warning",icon:"mdi:water-alert-outline",title:this.fmt(s),entity:s.entity_id});for(let p of Xi){let h=this.st(this.eid(p));_(h)&&!Yi.has(h.state)&&e.push({type:"warning",icon:"mdi:alert-outline",title:`${this.label(h.entity_id)}: ${this.fmt(h)}`,entity:h.entity_id})}let c=this.st(this.eid("binary_sensor.maintenance")),a=c?.state==="on"?c.attributes.items??[]:[],d=Ye([...te.map(p=>Ct(this,p)).filter(({left:p})=>_(p)&&Number(p.state)<=5),...a.map(p=>We(this,p))]);return d.length&&e.push({type:"info",icon:"mdi:wrench-clock",title:this.t("sheet.maintenance"),text:d.map(p=>Xe(this,p)).join(" \xB7 "),action:{label:this.t("common.more_info"),run:()=>this._openSheet("maintenance")}}),e.length?l`<div class="alerts">
      ${e.map(p=>l`<div class="alert ${p.type}" role=${p.type==="error"?"alert":"status"}>
        <ha-icon icon=${p.icon}></ha-icon>
        <div class="alert-text" role=${p.entity?"button":m} tabindex=${p.entity?"0":m}
          @click=${()=>p.entity&&this.moreInfo(p.entity)} @keydown=${me(()=>p.entity&&this.moreInfo(p.entity))}>
          <div class="alert-title">${p.title}</div>
          ${p.text?l`<div>${p.text}</div>`:m}
        </div>
        ${p.action?l`<button class="text-button" @click=${p.action.run}>${p.action.label}</button>`:m}
      </div>`)}
    </div>`:m}_status(){let e=this.vacuum;if(!_(e))return m;let t=[],o=(c,a,d,p)=>{let h=this.st(this.eid(c));_(h)&&t.push(l`<button class="chip" @click=${()=>this.moreInfo(h.entity_id)}>
        <ha-icon icon=${a}></ha-icon>${p?l`<span class="label">${p}</span>`:m}<span>${d??this.fmt(h)}</span>
      </button>`)},r=H.has(e.state);if(r){let c=this.st(this.eid("sensor.cleaning_progress"));_(c)&&Number(c.state)>0&&o("sensor.cleaning_progress","mdi:progress-check"),o("sensor.cleaned_area","mdi:texture-box"),o("sensor.cleaning_time","mdi:timer-outline"),e.state==="cleaning"&&o("sensor.current_room","mdi:map-marker-outline")}for(let[c,a]of[["sensor.self_wash_base_status","mdi:water-sync"],["sensor.auto_empty_status","mdi:delete-empty-outline"],["sensor.drainage_status","mdi:water-pump"],["sensor.dust_bag_drying_status","mdi:sack"]]){let d=this.st(this.eid(c));_(d)&&!nn.has(d.state)&&o(c,a)}let s=this.st(this.eid("sensor.drying_progress"));if(_(s)&&Number(s.state)>0){let c=this.st(this.eid("sensor.drying_left"));o("sensor.drying_progress","mdi:fan",`${this.fmt(s)}${_(c)?` \xB7 ${this.fmt(c)}`:""}`,this.t("status.drying"))}if(!r){let c=this.st(this.eid("sensor.cleaned_area")),a=this.st(this.eid("sensor.cleaning_time"));_(c)&&Number(c.state)>0&&o("sensor.cleaned_area","mdi:history",[this.fmt(c),_(a)?this.fmt(a):""].filter(Boolean).join(" \xB7 "),this.t("status.last_run"))}return t.length?l`<div class="chips">${t}</div>`:m}_map(){let e=this._model(),t=this.mode;if(e){let c=this._config,a=(((e.rotation??0)+(c.rotate??0))%360+360)%360,d=Fe(e.bounds,a),p=Math.min(1.8,Math.max(.8,(d.maxX-d.minX)/Math.max(1,d.maxY-d.minY))),h=c.map_height?`height:${Number(c.map_height)}px`:`height:calc(100cqw / ${p.toFixed(3)} + ${Gi}px)`,b="";t==="zone"?b=this._zones.length>=je?this.t("map.max_zones",{n:je}):this.t(this._zones.length?"hint.zone_edit":"hint.zone"):t==="spot"&&!this._point?b=this.t("hint.spot"):t==="goto"&&!this._point&&(b=this.t("hint.goto"));let g=t==="rooms"?this._roomChips("map-rooms"):t==="all"?this._orderStrip():m,u=this._mapExtras();return l`<div class="map-wrap">
          <dreame-card-map
            style=${h}
            .model=${e}
            .mode=${t}
            .rooms=${this.rooms}
            .selected=${this._selected}
            .zones=${this._zones}
            .point=${this._point}
            .extraRotation=${c.rotate??0}
            .insetBottom=${Gi}
            .showPath=${c.show_path!==!1}
            .showRestrictions=${c.show_restrictions!==!1}
            .showLabels=${c.show_room_labels!==!1}
            .furniture=${c.show_furniture===!1?Ot:u.furniture}
            .carpets=${c.show_furniture===!1?Ot:u.carpets}
            .obstacles=${c.show_obstacles===!1?Ot:u.obstacles}
            @obstacle-tap=${f=>this._obstaclePop.open(f.detail.id,f.detail.anchor,f.detail.keyboard)}
            .labels=${{zoomIn:this.t("map.zoom_in"),zoomOut:this.t("map.zoom_out"),fit:this.t("map.fit"),deleteZone:this.t("map.delete_zone"),editZone:this.t("map.edit_zone")}}
            @room-tap=${f=>this._toggleRoom(f.detail.id)}
            @zones-change=${f=>{this._zones=f.detail.zones,this._requestUpdate()}}
            @point-change=${f=>{this._point=f.detail.point,this._requestUpdate()}}
          ></dreame-card-map>
          ${this._targetTools("map-tools")}
          ${g!==m?g:b?l`<div class="map-hint">${b}</div>`:m}
        </div>
        ${e.kind==="image"?l`<div class="map-note">${this.t("map.static_hint")}</div>`:m}`}let o=!!this.eid("camera.map_data")||!!this.eid("camera.map"),r=this._loader.loading||!!this._imageLoading,s=o?l`<div class="map-wrap"><div class="map-placeholder">
          <ha-icon icon=${r?"mdi:map-clock-outline":"mdi:map-marker-off-outline"}></ha-icon>
          <span>${this.t(r?"map.loading":"map.unavailable")}</span>
          ${!r&&!this.eid("camera.map_data")?l`<span>${this.t("map.static_hint")}</span>`:m}
        </div></div>`:m;return l`${s}${this._roomChips("chips")}`}_cleaningOrder(){let e=this.rooms.filter(r=>!r.hidden),t=r=>Number(this.value(this.roomEntity(r.id,"select.order")??""));if(e.every(r=>Number.isFinite(t(r))))return[...e].sort((r,s)=>t(r)-t(s));let o=this.vacuum?.attributes.cleaning_sequence;if(Array.isArray(o)&&o.length){let r=new Map(o.map((s,c)=>[Number(s),c]));return[...e].sort((s,c)=>(r.get(s.id)??99)-(r.get(c.id)??99))}return e}_orderStrip(){let e=this._cleaningOrder();if(e.length<2)return m;let t=this.vacuum,o=!!t&&H.has(t.state),r=o?Number(t.attributes.current_segment):NaN,s=new Set(o&&Array.isArray(t.attributes.completed_segments)?t.attributes.completed_segments.map(Number):[]),c=this.t("group.order");return l`<div class="map-rooms" role="group" aria-label=${c} @wheel=${Ae} @scroll=${Re}
      @pointerdown=${Te} @pointermove=${Ce} @pointerup=${j} @pointercancel=${j}>
      <span class="strip-label" title=${c}><ha-icon icon="mdi:sort-numeric-ascending"></ha-icon><span>${c}</span></span>
      ${e.map((a,d)=>{let p=s.has(a.id);return l`<button
          class="chip ${p?"done":""}"
          aria-current=${a.id===r?"true":m}
          title=${`${d+1}. ${a.name}`}
          @click=${()=>this._openRoom(a.id)}
        >
          <span class="order ${p?"check":""}">${p?l`<ha-icon icon="mdi:check"></ha-icon>`:d+1}</span><span>${a.name}</span>
        </button>`})}
    </div>`}_openRoom(e){this.expanded.add(`room-${e}`),this._openSheet("rooms")}_mapExtras(){let e=this.mapCamera;if(!this._extrasCache||this._extrasCache.key!==e){let t=e?.attributes;this._extrasCache={key:e,furniture:vi(t),carpets:_i(t),obstacles:yi(t)}}return this._extrasCache}_obstaclePanel(){let e=this._mapExtras().obstacles.find(o=>o.id===this._obstaclePop.key),t=e?l`${e.picture?l`<img class="obstacle-photo" src=${e.picture} alt=${e.type??""} />`:l`<div class="obstacle-photo none"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
          <div class="obstacle-info">
            <strong>${e.type??this.t("obstacle.unknown")}</strong>
            <span class="muted">${[e.room,e.possibility!==void 0?this.t("obstacle.confidence",{n:e.possibility}):""].filter(Boolean).join(" \xB7 ")}</span>
            ${e.ignored?l`<span class="muted">${this.t("obstacle.ignored")}</span>`:m}
          </div>`:m;return this._obstaclePop.render(t,"dialog",e?.type??this.t("obstacle.unknown"))}_roomChips(e){let t=this.rooms.filter(o=>!o.hidden);return this.mode!=="rooms"||!t.length?m:l`<div class=${e} role="group" aria-label=${this.t("mode.rooms")} @wheel=${Ae} @scroll=${Re}
      @pointerdown=${Te} @pointermove=${Ce} @pointerup=${j} @pointercancel=${j}>
      ${t.map(o=>{let r=this._selected.indexOf(o.id);return l`<button class="chip" aria-pressed=${r>=0?"true":"false"} style="--chip-color:${q(o.id)}" @click=${()=>this._toggleRoom(o.id)}>
          ${r>=0?l`<span class="order">${r+1}</span>`:l`<ha-icon icon=${o.icon||"mdi:home-outline"}></ha-icon>`}<span>${o.name}</span>
        </button>`})}
    </div>`}_floorChip(){let e=this.eid("select.selected_map"),t=this.st(e),o=t?.attributes.options??[];if(!e||!V(t)||o.length<2)return m;let r=this.label(e),s=this.value(e)??t.state,c=`${r}: ${this.fmt(t,s)}`,a=l`<ha-icon icon="mdi:layers-outline"></ha-icon><span class="chip-value">${this.fmt(t,s)}</span>`,d=this.vacuum;return d&&H.has(d.state)?l`<span class="chip floor" title=${c}>${a}</span>`:l`<label class="chip floor" title=${c}>${a}<ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>
      <select aria-label=${r} .value=${s} @change=${p=>this.setOption(e,p.target.value)}>
        ${o.map(p=>l`<option value=${p} ?selected=${p===s}>${this.fmt(t,p)}</option>`)}
      </select>
    </label>`}_targetTools(e){let t=this.mode,o=t==="rooms"||t==="zone"||t==="spot",r=this._selected.length||this._zones.length||this._point,s=this._floorChip();if(!o&&!r&&s===m)return m;let c=`${this.t("action.passes")} \xD7${this._repeats}`;return l`<div class=${e}>
      ${s}
      ${o?l`<button class="chip" aria-label=${c} title=${c} @click=${()=>{this._repeats=this._repeats%3+1,this._requestUpdate()}}>
            <ha-icon icon="mdi:repeat"></ha-icon><span>×${this._repeats}</span>
          </button>`:m}
      ${r?l`<button class="chip" aria-label=${this.t("action.clear")} title=${this.t("action.clear")} @click=${()=>this._clearSelection()}>
            <ha-icon icon="mdi:close-circle-outline"></ha-icon><span>${this.t("action.clear")}</span>
          </button>`:m}
    </div>`}_modesBar(){let e=this._modes();if(e.length<2)return m;let t=this.mode;return l`<div class="segmented" role="radiogroup">
        ${e.map(o=>l`<button class="option" role="radio" aria-checked=${t===o?"true":"false"} aria-label=${this.t(`mode.${o}`)} title=${this.t(`mode.${o}`)} @click=${()=>this._setMode(o)}>
          <ha-icon icon=${on[o]}></ha-icon><span>${this.t(`mode.${o}`)}</span>
        </button>`)}
      </div>
      ${this._model()?m:this._targetTools("chips")}`}_quick(){let e=Ht.map(o=>this.eid(o)).filter(o=>!!o&&V(this.st(o))),t=this.value(this.eid("switch.customized_cleaning")??"")==="on";return!e.length&&!t?m:l`<div class="quick">
      ${e.map(o=>{let r=this.st(o),s=this.label(o),c=o.startsWith("number.")?Rt(this,r,s):At(this,r,s);return l`<div class="quick-item"><span class="quick-label">${s}</span>${c}</div>`})}
      ${t?l`<button class="chip quick-note" @click=${()=>this._openSheet("rooms")}>
            <ha-icon icon="mdi:tune-vertical"></ha-icon><span>${this.t("rooms.customize")}</span>
          </button>`:m}
    </div>`}_actions(){let e=this.vacuum,t=this._primary(),o=this.res.vacuum,r=_(e),s=r&&H.has(e.state),c=r&&e.state!=="docked"&&e.state!=="returning";return l`<div class="actions">
      <button class="button primary" ?disabled=${!t.run} @click=${()=>t.run?.()}>
        <ha-icon icon=${t.icon}></ha-icon><span>${t.label}</span>
      </button>
      ${s?l`<button class="button icon" aria-label=${this.t("action.stop")} title=${this.t("action.stop")} @click=${()=>this._call("vacuum","stop",{entity_id:o})}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:m}
      <button class="button icon" ?disabled=${!c} aria-label=${this.t("action.dock")} title=${this.t("action.dock")} @click=${()=>this._call("vacuum","return_to_base",{entity_id:o})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      <button class="button icon" ?disabled=${!r} aria-label=${this.t("action.locate")} title=${this.t("action.locate")} @click=${()=>this._call("vacuum","locate",{entity_id:o})}>
        <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
      </button>
      ${this._hass?.services?.[A]?.vacuum_remote_control_move_step?l`<button class="button icon" ?disabled=${!r} aria-label=${this.t("sheet.remote")} title=${this.t("sheet.remote")} @click=${()=>this._openSheet("remote")}>
            <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
          </button>`:m}
    </div>`}_menu(){let e=te.some(r=>{let s=this.st(this.eid(`sensor.${r.key}_left`));return _(s)&&Number(s.state)<=10}),t=Xi.some(r=>{let s=this.st(this.eid(r));return _(s)&&!Yi.has(s.state)}),o={maintenance:e||this.st(this.eid("binary_sensor.maintenance"))?.state==="on",station:t};return l`<div class="menu">
      ${Ge.map(r=>l`<button class="menu-item" @click=${()=>this._openSheet(r.name)}>
        ${o[r.name]?l`<span class="dot"></span>`:m}
        <ha-icon icon=${r.icon}></ha-icon><span>${this.t(`sheet.${r.name}`)}</span>
      </button>`)}
    </div>`}_sheetScrollSnapshot(){let e=[],t=this;for(;t;){if(t instanceof HTMLElement&&t.scrollHeight>t.clientHeight){let r=window.getComputedStyle(t);(r.overflowY==="auto"||r.overflowY==="scroll"||t.scrollTop!==0)&&e.push({element:t,top:t.scrollTop,left:t.scrollLeft})}if(t.parentNode)t=t.parentNode;else{let r=t.getRootNode();t=r instanceof ShadowRoot?r.host:null}}let o=document.scrollingElement;return o&&e.push({element:o,top:o.scrollTop,left:o.scrollLeft}),e}restoreSheetScroll(e){let t=()=>{for(let o of e)o.element instanceof Document?window.scrollTo(o.left,o.top):(o.element.scrollTop=o.top,o.element.scrollLeft=o.left)};t(),requestAnimationFrame(t),requestAnimationFrame(()=>requestAnimationFrame(t))}_openSheet(e){let t=this._sheetScrollSnapshot();e!=="remote"&&this._remoteHalt(!0),this._sheet=e,this.confirmation=void 0,this.timePicker=void 0,this._requestUpdate(),this.dispatchEvent(new CustomEvent("show-dialog",{detail:{dialogTag:Qe,dialogImport:()=>Promise.resolve(),dialogParams:{host:this,name:e,scrollSnapshot:t},addHistory:!1},bubbles:!0,composed:!0}))}openSheet(e){this._openSheet(e)}closeSheet(){this._closeSheet()}_closeSheet(){this._remoteHalt(!0),this._sheet=void 0,this.confirmation=void 0,this.timePicker=void 0,this._requestUpdate()}};Pe.styles=[Le,ne];var cn=["header","alerts","status","map","modes","quick","actions","menu"],Ji={show_path:!0,show_restrictions:!0,show_room_labels:!0,show_furniture:!0,show_obstacles:!0,rotate:0,map_height:0};async function ln(){if(customElements.get("ha-form"))return;await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}function dn(n){let i=O.map(e=>({value:e,label:k(n,`mode.${e}`)}));return[{name:"device_id",required:!0,selector:{device:{filter:{integration:A}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"color",selector:{ui_color:{include_none:!1,include_state:!1}}},{name:"modes",selector:{select:{multiple:!0,mode:"list",options:i}}},{name:"default_mode",selector:{select:{mode:"dropdown",options:i}}},{type:"expandable",name:"",flatten:!0,title:k(n,"editor.map_options"),icon:"mdi:map-outline",schema:[{name:"show_room_labels",selector:{boolean:{}}},{name:"show_path",selector:{boolean:{}}},{name:"show_restrictions",selector:{boolean:{}}},{name:"show_furniture",selector:{boolean:{}}},{name:"show_obstacles",selector:{boolean:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:["0","90","180","270"].map(e=>({value:e,label:`${e}\xB0`}))}}},{name:"map_height",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}}]},{name:"hide",selector:{select:{multiple:!0,mode:"list",options:cn.map(e=>({value:e,label:k(n,`editor.section.${e}`)}))}}}]}var tt=class extends HTMLElement{setConfig(i){this._config=i,this._render()}set hass(i){this._hass=i,this._render()}connectedCallback(){ln().then(()=>customElements.whenDefined("ha-form")).then(()=>this._render())}_render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",e=>this._changed(e.detail.value)),this.appendChild(this._form));let i=this._hass;this._form.hass=i,this._form.data={...Ji,modes:O,...this._config,rotate:String(this._config.rotate??0)},this._form.schema=dn(i),this._form.computeLabel=e=>k(i,`editor.${e.name}`)}_changed(i){let e={...i};e.rotate!==void 0&&(e.rotate=Number(e.rotate)||0),e.map_height!==void 0&&(e.map_height=Number(e.map_height)||0),Array.isArray(e.modes)&&O.every(t=>e.modes.includes(t))&&e.modes.length===O.length&&delete e.modes;for(let[t,o]of Object.entries(Ji))e[t]===o&&delete e[t];for(let t of Object.keys(e)){let o=e[t];(o===""||o===void 0||o===null||Array.isArray(o)&&!o.length)&&delete e[t]}this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};var nt="dreame-card-rooms-feature",rt="dreame-card-setting-feature",st="dreame-card-station-feature",Dt="dreame-card-setting-feature-editor",Lt="dreame-card-station-feature-editor",pn=["cleaning_mode","suction_level","cleangenius","cleaning_route","mop_pad_humidity","mop_pressure","water_temperature","washing_mode","drying_time","auto_empty_mode","self_clean_frequency","carpet_cleaning","selected_map"],qt=T`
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
`,K=class extends M{constructor(){super(...arguments);this._resKey=[]}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config=e}get entityId(){return this.context?.entity_id??this.stateObj?.entity_id}get res(){let e=this.hass,t=[e.entities,e.devices,this.entityId];return(!this._res||t.some((o,r)=>o!==this._resKey[r]))&&(this._res=se(e,{type:"custom:dreame-card",entity:this.entityId}),this._resKey=t),this._res}st(e){return e?this.hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}fmt(e,t){try{return this.hass?.formatEntityState?.(e,t)??t??e.state}catch{return t??e.state}}async call(e,t,o){try{await this.hass?.callService(e,t,o)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:k(this.hass,"error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}shouldUpdate(e){if(!this.hass||!this.entityId)return!1;if(e.size!==1||!e.has("hass"))return!0;let t=e.get("hass");if(!t||t.entities!==this.hass.entities||t.locale!==this.hass.locale||t.language!==this.hass.language)return!0;let o=this.res;return[o.vacuum,...o.all].some(r=>!!r&&t.states[r]!==this.hass.states[r])}};K.properties={hass:{attribute:!1},context:{attribute:!1},stateObj:{attribute:!1},_config:{state:!0}};var ge=class extends K{constructor(){super(),this._selected=[]}static getStubConfig(){return{type:`custom:${nt}`}}willUpdate(){let i=this.hass&&this.entityId?qe(this.st(this.res.vacuum)):void 0;i!==void 0&&(this._floor!==void 0&&i!==this._floor&&(this._selected=[]),this._floor=i)}updated(){Nt(this.renderRoot.querySelector(".rooms"))}toggle(i){this._selected=this._selected.includes(i)?this._selected.filter(e=>e!==i):[...this._selected,i]}clean(){!this._selected.length||!this.res.vacuum||(this.call(A,"vacuum_clean_segment",{entity_id:this.res.vacuum,segments:this._selected}),this._selected=[])}render(){let i=Ue(this.hass,this.res).filter(o=>!o.hidden);if(!i.length)return m;let e=this._selected.length,t=e===1?k(this.hass,"action.clean_room"):e?k(this.hass,"action.clean_rooms",{n:e}):k(this.hass,"hint.rooms");return l`
      <div class="rooms" role="group" aria-label=${k(this.hass,"mode.rooms")} @wheel=${Ae} @scroll=${Re}
        @pointerdown=${Te} @pointermove=${Ce} @pointerup=${j} @pointercancel=${j}>
        ${i.map(o=>{let r=this._selected.indexOf(o.id);return l`<button class="room tinted ${r>=0?"on":""}" aria-pressed=${r>=0?"true":"false"} @click=${()=>this.toggle(o.id)}>
            ${r>=0?l`<span class="order">${r+1}</span>`:l`<ha-icon icon=${o.icon||"mdi:home-outline"}></ha-icon>`}<span>${o.name}</span>
          </button>`})}
      </div>
      <button class="play" ?disabled=${!e} aria-label=${t} title=${t} @click=${()=>this.clean()}><ha-icon icon="mdi:play"></ha-icon></button>
    `}};ge.properties={...K.properties,_selected:{state:!0}},ge.styles=[qt,T`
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
    `];var He=class extends K{constructor(){super(...arguments);this._menu=new he(this,"select-menu")}static getStubConfig(){return{type:`custom:${rt}`,setting:"cleaning_mode"}}static getConfigElement(){return document.createElement(Dt)}get entity(){return this.st(this.eid(`select.${this._config?.setting||"cleaning_mode"}`))}render(){let e=this.entity;if(!V(e))return m;let t=ae(e,this.res.deviceName),o=e.attributes.options??[],r=this._config?.setting==="selected_map"&&H.has(this.st(this.res.vacuum)?.state??""),s=a=>{a!==e.state&&this.call("select","select_option",{entity_id:e.entity_id,option:a}),this._menu.close()},c=l`<ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon><span class="name">${t}</span><span class="value">${this.fmt(e)}</span><ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>`;return Ke?l`
      <button class="select tinted" ?disabled=${r} aria-haspopup="listbox" aria-expanded=${this._menu.key?"true":"false"} aria-label=${`${t}: ${this.fmt(e)}`}
        @click=${a=>this._menu.open(e.entity_id,a.currentTarget,a.detail===0)}>${c}</button>
      ${this._menu.render(o.map(a=>l`<button class="menu-option" role="option" aria-selected=${a===e.state?"true":"false"} @click=${()=>s(a)}>
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(e,a)}</span>
        </button>`),"listbox",t)}
    `:l`<label class="select tinted">${c}<select aria-label=${t} ?disabled=${r} .value=${e.state} @change=${a=>s(a.target.value)}>
        ${o.map(a=>l`<option value=${a} ?selected=${a===e.state}>${this.fmt(e,a)}</option>`)}
      </select></label>`}};He.styles=[qt,ne,T`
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
    `];var fe=class extends K{static getStubConfig(){return{type:`custom:${st}`}}static getConfigElement(){return document.createElement(Lt)}get buttons(){let e=(this._config?.actions?.length?this._config.actions.map(t=>`button.${t}`):ue).map(t=>this.st(this.eid(t))).filter(t=>!!t&&t.state!=="unavailable");return this._config?.actions?.length?e:e.slice(0,4)}press(i){this.call("button","press",{entity_id:i.entity_id}),this._pressed=i.entity_id,window.clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._pressed=void 0,1500)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}render(){let i=this.buttons;return!i.length||!_(this.st(this.res.vacuum))?m:l`${i.map(e=>{let t=ae(e,this.res.deviceName);return l`<button class="action tinted ${this._pressed===e.entity_id?"pressed":""}" aria-label=${t} title=${t} @click=${()=>this.press(e)}>
        <ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>
      </button>`})}`}};fe.properties={...K.properties,_pressed:{state:!0}},fe.styles=[qt,T`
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
    `];var it=class extends HTMLElement{setConfig(i){this._config=i,this.render()}set hass(i){this._hass=i,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}render(){!this._hass||!this._config||!customElements.get("ha-form")||(this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",i=>{let e={...this._config,...i.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}),this.appendChild(this._form)),this._form.hass=this._hass,this._form.data={setting:"cleaning_mode",...this._config},this._form.schema=[{name:"setting",required:!0,selector:{select:{mode:"dropdown",options:pn.map(i=>({value:i,label:re(i)}))}}}],this._form.computeLabel=()=>k(this._hass,"editor.setting"))}},ot=class extends HTMLElement{constructor(){super(...arguments);this._optionsKey=[]}setConfig(e){this._config=e,this.render()}set hass(e){this._hass=e,this.render()}set context(e){this._context=e,this.render()}set stateObj(e){this._stateObj=e,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}get entityId(){return this._context?.entity_id??this._stateObj?.entity_id}get stationOptions(){let e=this._hass,t=[e.entities,e.devices,e.language,this.entityId];if(!this._options||t.some((o,r)=>o!==this._optionsKey[r])){let o=se(e,{type:"custom:dreame-card",entity:this.entityId}),r=[];for(let s of ue){let c=e.states[o.global.get(s)??""];c&&r.push({value:s.slice(7),label:ae(c,o.deviceName)})}this._options=r.length?r:ue.map(s=>({value:s.slice(7),label:re(s.slice(7))})),this._optionsKey=t}return this._options}render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",o=>this.changed(o.detail.value?.actions)),this.appendChild(this._form));let e=this._config.actions??[],t=[...this.stationOptions];for(let o of e)t.some(r=>r.value===o)||t.push({value:o,label:re(o)});this._form.hass=this._hass,this._form.data={actions:e},this._form.schema=[{name:"actions",selector:{select:{multiple:!0,mode:"list",options:t}}}],this._form.computeLabel=()=>k(this._hass,"editor.station_actions"),this._form.computeHelper=()=>k(this._hass,"editor.station_actions_helper")}changed(e){let t={...this._config},o=Array.isArray(e)?e.map(String):[];if(o.length){let r=[...this.stationOptions.map(s=>s.value),...this._config?.actions??[]];t.actions=o.sort((s,c)=>r.indexOf(s)-r.indexOf(c))}else delete t.actions;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}};function eo(n,i){let e=typeof n?.entity_id=="string"?n.entity_id:i?.entity_id;if(typeof e!="string"||!e.startsWith("vacuum."))return!1;let t=n?.entities?.[e]?.platform;return t===void 0||t===A}var mn="dreame-card-map";function to(){let n=window.customElements,i=[[mn,de],[It,tt],[nt,ge],[rt,He],[Dt,it],[st,fe],[Lt,ot],[et,Pe],[Qe,Me]];for(let[e,t]of i)n.get(e)||n.define(e,t)}window.customElements.get("home-assistant")||window.customElements.get("hc-main")?to():Promise.race([window.customElements.whenDefined("home-assistant"),window.customElements.whenDefined("hc-main"),new Promise(n=>setTimeout(n,3e4))]).then(to);var B=window;B.customCards=B.customCards||[];B.customCards.some(n=>n.type===et)||B.customCards.push({type:et,name:"Dreame Card",description:"Map, cleaning, station and maintenance of Dreame robots (dreame-vacuum integration).",preview:!0,documentationURL:"https://github.com/fabioscarparo/dreame-vacuum-card"});B.customCardFeatures=B.customCardFeatures||[];for(let n of[{type:nt,name:"Dreame Card rooms",configurable:!1},{type:rt,name:"Dreame Card setting",configurable:!0},{type:st,name:"Dreame Card station",configurable:!0}])B.customCardFeatures.some(i=>i.type===n.type)||B.customCardFeatures.push({...n,supported:eo});console.info(`%c DREAME-CARD %c ${Qi} `,"color: #fff; background: #009688; font-weight: 500","");
