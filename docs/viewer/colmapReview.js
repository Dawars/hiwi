(()=>{var e={155(e,t,r){"use strict";r.d(t,{A:()=>a});var i=r(314),n=r.n(i)()(function(e){return e[1]});n.push([e.id,'html.colmap-review-page,html.colmap-review-page body{margin:0;height:100%;overflow:hidden;background:#15171a}.colmap-review{display:flex;flex-direction:column;height:100vh;color:#e3e6ea;font:13px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}.colmap-review button,.colmap-review select,.colmap-review input,.colmap-review textarea{font:inherit;color:#e3e6ea;background:#2a2e34;border:1px solid #30343a;border-radius:4px}.colmap-review button{padding:3px 10px;cursor:pointer}.colmap-review button:hover:not(:disabled){border-color:#3d8bfd}.colmap-review button:disabled{opacity:.45;cursor:default}.colmap-review select,.colmap-review input[type=number]{padding:2px 4px}.colmap-review input[type=number]{width:4.5em}.colmap-review input[type=range]{width:90px;vertical-align:middle}.colmap-review kbd{font:11px monospace;padding:0 4px;border:1px solid #30343a;border-radius:3px;background:#111}.colmap-review code{font-size:12px}.colmap-review h2{font-size:15px;margin:0 0 4px;overflow-wrap:anywhere}.colmap-review h3{font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:#8b939c;margin:14px 0 6px}.colmap-review-toolbar,.colmap-review-controls{display:flex;align-items:center;flex-wrap:wrap;gap:8px;padding:6px 10px;background:#1e2125;border-bottom:1px solid #30343a}.colmap-review-toolbar label,.colmap-review-controls label{display:inline-flex;align-items:center;gap:5px;color:#8b939c}.colmap-review-spacer{flex:1}.colmap-review-segmented{display:inline-flex}.colmap-review-segmented button{border-radius:0}.colmap-review-segmented button:first-child{border-radius:4px 0 0 4px}.colmap-review-segmented button:last-child{border-radius:0 4px 4px 0}.colmap-review-segmented button.active{background:#3d8bfd;border-color:#3d8bfd}.colmap-review-workspace{display:grid;grid-template-columns:280px minmax(0, 1fr) 340px;flex:1;min-height:0}.colmap-review-sidebar,.colmap-review-inspector{display:flex;flex-direction:column;min-height:0;background:#1e2125}.colmap-review-sidebar{border-right:1px solid #30343a}.colmap-review-inspector{border-left:1px solid #30343a;overflow-y:auto;padding:10px 12px}.colmap-review-sidebar-controls{display:flex;flex-direction:column;gap:6px;padding:8px 10px;border-bottom:1px solid #30343a}.colmap-review-sidebar-controls label{display:flex;align-items:center;gap:6px;color:#8b939c}.colmap-review-sidebar-controls label select{flex:1}.colmap-review-list{flex:1;overflow-y:auto;position:relative}.colmap-review-row{position:absolute;left:0;right:0;display:flex;align-items:center;gap:6px;padding:0 10px;cursor:pointer;white-space:nowrap}.colmap-review-row:hover{background:#262a30}.colmap-review-row-selected,.colmap-review-row-selected:hover{background:#2c4a7a}.colmap-review-row-name{flex:1;overflow:hidden;text-overflow:ellipsis}.colmap-review-row-error,.colmap-review-row-warning{font-size:11px;padding:0 5px;border-radius:8px;color:#111}.colmap-review-row-error{background:#e74c3c}.colmap-review-row-warning{background:#f1c40f}.colmap-review-summary{display:flex;flex-wrap:wrap;gap:10px;padding:8px 10px;border-top:1px solid #30343a}.colmap-review-dot{display:inline-block;flex:none;width:9px;height:9px;border-radius:50%}.colmap-review-main{position:relative;min-width:0;min-height:0}.colmap-review-stage-host{position:absolute;inset:0}.colmap-review-stage{position:absolute;inset:0;overflow:hidden;background:#0b0c0e}.colmap-review-canvas,.colmap-review-overlay,.colmap-review-tiles{position:absolute;inset:0;width:100%;height:100%}.colmap-review-overlay,.colmap-review-tiles{pointer-events:none}.colmap-review-remote-photo{position:absolute;inset:0;overflow:hidden;pointer-events:none}.colmap-review-remote-photo>div{position:absolute;top:0;left:0;overflow:hidden;transform-origin:0 0}.colmap-review-remote-photo img{position:absolute;top:0;left:0;max-width:none;height:100%}.colmap-review-remote-photo canvas{position:absolute}.colmap-review-context-menu{position:absolute;z-index:5;min-width:10rem;padding:.1rem;border-radius:.25rem;background:rgba(20,22,26,.95);color:#e8e8e8;font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,.5);user-select:none}.colmap-review-context-menu[hidden]{display:none}.colmap-review-context-menu hr{margin:.1rem 0;border:0;border-top:1px solid rgba(255,255,255,.2)}.colmap-review-menu-entry{padding:.25rem .5rem;white-space:nowrap;cursor:pointer}.colmap-review-menu-entry:hover:not(.colmap-review-menu-entry-disabled){background:rgba(255,255,255,.12)}.colmap-review-menu-entry-disabled{cursor:default;color:rgba(255,255,255,.45)}.colmap-review-attribution{position:absolute;right:8px;bottom:6px;max-width:50%;font-size:11px;color:#fff;text-shadow:0 0 3px #000;text-align:right;pointer-events:none}.colmap-review-compass{position:absolute;right:8px;bottom:26px;z-index:4;width:44px;height:44px;border-radius:50%;background:rgba(20,22,25,.75);border:1px solid rgba(255,255,255,.25);cursor:default;user-select:none}.colmap-review-compass[hidden]{display:none}.colmap-review-compass-clickable{cursor:pointer}.colmap-review-compass-clickable:hover{background:rgba(30,33,38,.85)}.colmap-review-compass-needle{position:absolute;inset:2px;transition:transform .1s linear}.colmap-review-compass-north{fill:#e74c3c}.colmap-review-compass-south{fill:#d0d0d0}.colmap-review-compass-label{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding-top:2px;font-size:10px;font-weight:600;color:#fff;text-shadow:0 0 2px #000;pointer-events:none}.colmap-review-compass-fallback .colmap-review-compass-north{fill:#9aa0a6}.colmap-review-residuals{margin:0;padding-left:18px;font-size:12px;overflow-wrap:anywhere}.colmap-review-api-key{display:flex;gap:6px;margin-bottom:6px}.colmap-review-api-key input{flex:1;min-width:0;padding:2px 6px}.colmap-review-inline{display:block;margin:6px 0;color:#8b939c}.colmap-review-geo button{margin-top:4px}.colmap-review-stage-camera .colmap-review-canvas{cursor:grab}.colmap-review-photo{position:absolute;display:none;max-width:none;image-orientation:none;user-select:none;pointer-events:none}.colmap-review-logo{position:absolute;left:12px;bottom:12px;height:22px;opacity:.8;pointer-events:none;user-select:none}a.colmap-review-logo{pointer-events:auto}a.colmap-review-logo:hover,a.colmap-review-logo:focus-visible{opacity:1}a.colmap-review-logo img{display:block;height:100%}a.colmap-review-logo::after{content:"";position:absolute;inset:-10px}.colmap-review-nav{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;max-width:90%;padding:5px 10px;border-radius:6px;background:rgba(20,22,25,.85)}.colmap-review-nav span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.colmap-review-empty{position:absolute;top:50%;left:50%;transform:translate(-50%, -50%);max-width:460px;padding:24px;text-align:center;border:2px dashed #30343a;border-radius:10px;background:rgba(20,22,25,.9)}.colmap-review-drop{position:absolute;inset:12px;display:flex;align-items:center;justify-content:center;font-size:18px;border:3px dashed #3d8bfd;border-radius:10px;background:rgba(61,139,253,.12);pointer-events:none}.colmap-review-status{position:absolute;top:10px;left:50%;transform:translateX(-50%);max-width:80%;padding:6px 12px;border-radius:6px;background:rgba(20,22,25,.9);border:1px solid #30343a}.colmap-review-progress{position:absolute;bottom:34px;left:50%;transform:translateX(-50%);width:min(320px, 60%);padding:5px 10px 7px;border-radius:6px;background:rgba(20,22,25,.85);border:1px solid #30343a;font-size:12px;pointer-events:none}.colmap-review-progress-label{margin-bottom:4px}.colmap-review-progress-track{height:5px;border-radius:3px;background:rgba(255,255,255,.15);overflow:hidden}.colmap-review-progress-bar{height:100%;background:#3d8bfd;transition:width .2s ease-out}.colmap-review-status-error{border-color:#e74c3c;color:#ff9b91}.colmap-review-muted{color:#8b939c}.colmap-review-warning{margin:6px 0;padding:5px 8px;border-left:3px solid #f1c40f;background:rgba(241,196,15,.08)}.colmap-review-labels{display:grid;grid-template-columns:1fr 1fr;gap:5px}.colmap-review-labels button{display:flex;align-items:center;gap:4px;text-align:left;border-left-width:4px}.colmap-review-labels button kbd{margin-left:auto}.colmap-review-labels .colmap-review-label-active{background:#34507c}.colmap-review-note{box-sizing:border-box;width:100%;min-height:48px;margin-top:6px;padding:4px 6px;resize:vertical}.colmap-review-flags{margin:0;padding-left:18px}.colmap-review-flag-error{color:#ff8a7d}.colmap-review-flag-warning{color:#f5d76e}.colmap-review-dl{display:grid;grid-template-columns:max-content 1fr;gap:2px 10px;margin:0}.colmap-review-dl dt{color:#8b939c}.colmap-review-dl dd{margin:0;overflow-wrap:anywhere}.colmap-review .colmap-review-link{display:flex;align-items:center;gap:6px;width:100%;margin:1px 0;padding:2px 6px;text-align:left;border:none;background:transparent}.colmap-review .colmap-review-link:hover{background:#262a30}.colmap-review-link-name{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.colmap-review-link-extra{color:#8b939c;font-size:12px}.colmap-review-model-info{margin-top:auto;padding-top:12px;font-size:12px;overflow-wrap:anywhere}.colmap-review-hosted{touch-action:manipulation}.colmap-review-hosted .colmap-review-main{flex:1}.colmap-review-hosted .colmap-review-canvas{touch-action:none}.colmap-review-hosted .colmap-review-nav a{color:inherit;min-width:7.5em;text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}.colmap-review-hosted .colmap-review-compass{display:none}.colmap-review-hosted-top{position:absolute;top:10px;left:10px;right:10px;display:flex;flex-wrap:wrap;align-items:center;gap:8px;pointer-events:none}.colmap-review-hosted-top>*{pointer-events:auto}.colmap-review-hosted-top select,.colmap-review-hosted-top button{padding:5px 10px}.colmap-review-hosted-legend{position:absolute;top:50px;left:12px;display:flex;flex-direction:column;gap:3px;font-size:12px;color:#e3e6ea;text-shadow:0 0 4px #000;pointer-events:none}.colmap-review button.colmap-review-hosted-preview{position:absolute;top:10px;right:10px;display:flex;flex-direction:column;gap:5px;max-width:34%;padding:6px;background:rgba(20,22,25,.85)}.colmap-review button.colmap-review-hosted-preview img{display:block;max-width:100%;max-height:220px;margin:0 auto;object-fit:contain}.colmap-review-hosted-loading{position:absolute;top:50%;left:50%;transform:translate(-50%, -50%);width:min(320px, 70%);text-align:center;pointer-events:none}.colmap-review-divider{position:absolute;inset:0;overflow:hidden;pointer-events:none}.colmap-review-divider-line{position:absolute;top:0;bottom:0;width:0}.colmap-review-divider-line::before{content:"";position:absolute;top:0;bottom:0;left:-1px;width:2px;background:#fff;box-shadow:0 0 4px rgba(0,0,0,.6)}.colmap-review button.colmap-review-divider-handle{position:absolute;top:50%;left:0;transform:translate(-50%, -50%);display:flex;align-items:center;justify-content:center;width:52px;height:52px;padding:0;color:#15171a;background:#fff;border:0;border-radius:50%;box-shadow:0 1px 8px rgba(0,0,0,.6);cursor:ew-resize;pointer-events:auto;touch-action:none}.colmap-review-divider-label{position:absolute;top:calc(50% + 36px);padding:2px 8px;border-radius:10px;font-size:12px;white-space:nowrap;background:rgba(20,22,25,.85)}.colmap-review-divider-label-photo{right:8px}.colmap-review-divider-label-behind{left:8px}.colmap-review-fortepan3d .colmap-review-nav{bottom:28px}@media(max-width: 640px){.colmap-review-fortepan3d .colmap-review-nav{bottom:52px}}.colmap-review button.colmap-review-hosted-close{position:absolute;top:10px;right:10px;z-index:5;display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 16px;font-size:15px;background:rgba(20,22,25,.9);border-color:rgba(255,255,255,.4);border-radius:22px}.colmap-review button.colmap-review-hosted-step{display:inline-flex;flex:none;align-items:center;justify-content:center;width:44px;height:36px;padding:0;background:transparent;border:0}@media(pointer: coarse){.colmap-review button.colmap-review-hosted-step{height:44px}}.colmap-review-fortepan3d-tiles-loading{position:absolute;top:0;left:0;right:0;height:2px;background:#3d8bfd;animation:colmap-review-pulse 1s ease-in-out infinite alternate;pointer-events:none}@keyframes colmap-review-pulse{from{opacity:.2}to{opacity:1}}@media(max-width: 640px){.colmap-review-hosted-legend{display:none}.colmap-review-hosted .colmap-review-logo{bottom:76px;height:16px}.colmap-review-fortepan3d .colmap-review-logo{top:14px;bottom:auto}}.colmap-review-hosted-compact .colmap-review-stage{background:#fff}.colmap-review-hosted-compact .colmap-review-hosted-loading{color:#30343a}.colmap-review-hosted-compact .colmap-review-hosted-loading .colmap-review-progress-track{background:rgba(0,0,0,.12)}.colmap-review-hosted-compact .colmap-review-nav{bottom:6px;gap:0;padding:0 2px;font-size:12px}.colmap-review-hosted-compact button.colmap-review-hosted-step{width:32px;height:28px}@media(pointer: coarse){.colmap-review-hosted-compact button.colmap-review-hosted-step{width:40px;height:40px}}.colmap-review-hosted-compact button.colmap-review-hosted-close{top:6px;right:6px;min-height:32px;padding:0 11px;font-size:13px}@media(pointer: coarse){.colmap-review-hosted-compact button.colmap-review-hosted-close{min-height:40px}}.colmap-review-hosted-compact button.colmap-review-hosted-preview{top:6px;right:6px;max-width:30%;padding:3px}.colmap-review-hosted-compact button.colmap-review-hosted-preview img{max-height:96px}',""]);let a=n},314(e){"use strict";e.exports=function(e){var t=[];return t.toString=function(){return this.map(function(t){var r=e(t);return t[2]?"@media ".concat(t[2]," {").concat(r,"}"):r}).join("")},t.i=function(e,r,i){"string"==typeof e&&(e=[[null,e,""]]);var n={};if(i)for(var a=0;a<this.length;a++){var o=this[a][0];null!=o&&(n[o]=!0)}for(var s=0;s<e.length;s++){var l=[].concat(e[s]);i&&n[l[0]]||(r&&(l[2]?l[2]="".concat(r," and ").concat(l[2]):l[2]=r),t.push(l))}},t}},228(e){"use strict";var t=Object.getOwnPropertySymbols,r=Object.prototype.hasOwnProperty,i=Object.prototype.propertyIsEnumerable;e.exports=!function(){try{if(!Object.assign)return!1;var e=new String("abc");if(e[5]="de","5"===Object.getOwnPropertyNames(e)[0])return!1;for(var t={},r=0;r<10;r++)t["_"+String.fromCharCode(r)]=r;var i=Object.getOwnPropertyNames(t).map(function(e){return t[e]});if("0123456789"!==i.join(""))return!1;var n={};if("abcdefghijklmnopqrst".split("").forEach(function(e){n[e]=e}),"abcdefghijklmnopqrst"!==Object.keys(Object.assign({},n)).join(""))return!1;return!0}catch(e){return!1}}()?function(e,n){for(var a,o,s=function(e){if(null==e)throw TypeError("Object.assign cannot be called with null or undefined");return Object(e)}(e),l=1;l<arguments.length;l++){for(var u in a=Object(arguments[l]))r.call(a,u)&&(s[u]=a[u]);if(t){o=t(a);for(var c=0;c<o.length;c++)i.call(a,o[c])&&(s[o[c]]=a[o[c]])}}return s}:Object.assign},551(e,t,r){"use strict";var i,n,a,o,s,l,u=r(540),c=r(228),h=r(982);function d(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}if(!u)throw Error(d(227));var p=new Set,f={};function m(e,t){g(e,t),g(e+"Capture",t)}function g(e,t){for(f[e]=t,e=0;e<t.length;e++)p.add(t[e])}var v="undefined"!=typeof window&&void 0!==window.document&&void 0!==window.document.createElement,y=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x=Object.prototype.hasOwnProperty,b={},w={};function _(e,t,r,i,n,a,o){this.acceptsBooleans=2===t||3===t||4===t,this.attributeName=i,this.attributeNamespace=n,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=o}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){M[e]=new _(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];M[t]=new _(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){M[e]=new _(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){M[e]=new _(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){M[e]=new _(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){M[e]=new _(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){M[e]=new _(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){M[e]=new _(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){M[e]=new _(e,5,!1,e.toLowerCase(),null,!1,!1)});var E=/[\-:]([a-z])/g;function S(e){return e[1].toUpperCase()}function T(e,t,r,i){var n,a=M.hasOwnProperty(t)?M[t]:null;(null!==a?0===a.type:!i&&2<t.length&&("o"===t[0]||"O"===t[0])&&("n"===t[1]||"N"===t[1]))||(function(e,t,r,i){if(null==t||function(e,t,r,i){if(null!==r&&0===r.type)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":if(i)return!1;if(null!==r)return!r.acceptsBooleans;return"data-"!==(e=e.toLowerCase().slice(0,5))&&"aria-"!==e;default:return!1}}(e,t,r,i))return!0;if(i)return!1;if(null!==r)switch(r.type){case 3:return!t;case 4:return!1===t;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}(t,r,a,i)&&(r=null),i||null===a?(n=t,(x.call(w,n)||!x.call(b,n)&&(y.test(n)?w[n]=!0:(b[n]=!0,!1)))&&(null===r?e.removeAttribute(t):e.setAttribute(t,""+r))):a.mustUseProperty?e[a.propertyName]=null===r?3!==a.type&&"":r:(t=a.attributeName,i=a.attributeNamespace,null===r?e.removeAttribute(t):(r=3===(a=a.type)||4===a&&!0===r?"":""+r,i?e.setAttributeNS(i,t,r):e.setAttribute(t,r))))}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(E,S);M[t]=new _(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(E,S);M[t]=new _(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(E,S);M[t]=new _(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){M[e]=new _(e,1,!1,e.toLowerCase(),null,!1,!1)}),M.xlinkHref=new _("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){M[e]=new _(e,1,!1,e.toLowerCase(),null,!0,!0)});var L=u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,A=60103,R=60106,C=60107,P=60108,N=60114,D=60109,I=60110,k=60112,O=60113,F=60120,U=60115,z=60116,B=60121,H=60128,G=60129,V=60130,W=60131;if("function"==typeof Symbol&&Symbol.for){var j=Symbol.for;A=j("react.element"),R=j("react.portal"),C=j("react.fragment"),P=j("react.strict_mode"),N=j("react.profiler"),D=j("react.provider"),I=j("react.context"),k=j("react.forward_ref"),O=j("react.suspense"),F=j("react.suspense_list"),U=j("react.memo"),z=j("react.lazy"),B=j("react.block"),j("react.scope"),H=j("react.opaque.id"),G=j("react.debug_trace_mode"),V=j("react.offscreen"),W=j("react.legacy_hidden")}var q="function"==typeof Symbol&&Symbol.iterator;function X(e){return null===e||"object"!=typeof e?null:"function"==typeof(e=q&&e[q]||e["@@iterator"])?e:null}function Y(e){if(void 0===ex)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ex=t&&t[1]||""}return"\n"+ex+e}var Z=!1;function K(e,t){if(!e||Z)return"";Z=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),"object"==typeof Reflect&&Reflect.construct){try{Reflect.construct(t,[])}catch(e){var i=e}Reflect.construct(e,[],t)}else{try{t.call()}catch(e){i=e}e.call(t.prototype)}else{try{throw Error()}catch(e){i=e}e()}}catch(e){if(e&&i&&"string"==typeof e.stack){for(var n=e.stack.split("\n"),a=i.stack.split("\n"),o=n.length-1,s=a.length-1;1<=o&&0<=s&&n[o]!==a[s];)s--;for(;1<=o&&0<=s;o--,s--)if(n[o]!==a[s]){if(1!==o||1!==s)do if(o--,0>--s||n[o]!==a[s])return"\n"+n[o].replace(" at new "," at ");while(1<=o&&0<=s);break}}}finally{Z=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?Y(e):""}function $(e){if(null==e)return null;if("function"==typeof e)return e.displayName||e.name||null;if("string"==typeof e)return e;switch(e){case C:return"Fragment";case R:return"Portal";case N:return"Profiler";case P:return"StrictMode";case O:return"Suspense";case F:return"SuspenseList"}if("object"==typeof e)switch(e.$$typeof){case I:return(e.displayName||"Context")+".Consumer";case D:return(e._context.displayName||"Context")+".Provider";case k:var t=e.render;return t=t.displayName||t.name||"",e.displayName||(""!==t?"ForwardRef("+t+")":"ForwardRef");case U:return $(e.type);case B:return $(e._render);case z:t=e._payload,e=e._init;try{return $(e(t))}catch(e){}}return null}function Q(e){switch(typeof e){case"boolean":case"number":case"object":case"string":case"undefined":return e;default:return""}}function J(e){var t=e.type;return(e=e.nodeName)&&"input"===e.toLowerCase()&&("checkbox"===t||"radio"===t)}function ee(e){e._valueTracker||(e._valueTracker=function(e){var t=J(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),i=""+e[t];if(!e.hasOwnProperty(t)&&void 0!==r&&"function"==typeof r.get&&"function"==typeof r.set){var n=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return n.call(this)},set:function(e){i=""+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(e){i=""+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e))}function et(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),i="";return e&&(i=J(e)?e.checked?"true":"false":e.value),(e=i)!==r&&(t.setValue(e),!0)}function er(e){if(void 0===(e=e||("undefined"!=typeof document?document:void 0)))return null;try{return e.activeElement||e.body}catch(t){return e.body}}function ei(e,t){var r=t.checked;return c({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:null!=r?r:e._wrapperState.initialChecked})}function en(e,t){var r=null==t.defaultValue?"":t.defaultValue;e._wrapperState={initialChecked:null!=t.checked?t.checked:t.defaultChecked,initialValue:r=Q(null!=t.value?t.value:r),controlled:"checkbox"===t.type||"radio"===t.type?null!=t.checked:null!=t.value}}function ea(e,t){null!=(t=t.checked)&&T(e,"checked",t,!1)}function eo(e,t){ea(e,t);var r=Q(t.value),i=t.type;if(null!=r)"number"===i?(0===r&&""===e.value||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if("submit"===i||"reset"===i)return void e.removeAttribute("value");t.hasOwnProperty("value")?el(e,t.type,r):t.hasOwnProperty("defaultValue")&&el(e,t.type,Q(t.defaultValue)),null==t.checked&&null!=t.defaultChecked&&(e.defaultChecked=!!t.defaultChecked)}function es(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var i=t.type;if(("submit"===i||"reset"===i)&&(void 0===t.value||null===t.value))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}""!==(r=e.name)&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,""!==r&&(e.name=r)}function el(e,t,r){("number"!==t||er(e.ownerDocument)!==e)&&(null==r?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}function eu(e,t){var r,i;return e=c({children:void 0},t),r=t.children,i="",u.Children.forEach(r,function(e){null!=e&&(i+=e)}),(t=i)&&(e.children=t),e}function ec(e,t,r,i){if(e=e.options,t){t={};for(var n=0;n<r.length;n++)t["$"+r[n]]=!0;for(r=0;r<e.length;r++)n=t.hasOwnProperty("$"+e[r].value),e[r].selected!==n&&(e[r].selected=n),n&&i&&(e[r].defaultSelected=!0)}else{for(n=0,r=""+Q(r),t=null;n<e.length;n++){if(e[n].value===r){e[n].selected=!0,i&&(e[n].defaultSelected=!0);return}null!==t||e[n].disabled||(t=e[n])}null!==t&&(t.selected=!0)}}function eh(e,t){if(null!=t.dangerouslySetInnerHTML)throw Error(d(91));return c({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ed(e,t){var r=t.value;if(null==r){if(r=t.children,t=t.defaultValue,null!=r){if(null!=t)throw Error(d(92));if(Array.isArray(r)){if(!(1>=r.length))throw Error(d(93));r=r[0]}t=r}null==t&&(t=""),r=t}e._wrapperState={initialValue:Q(r)}}function ep(e,t){var r=Q(t.value),i=Q(t.defaultValue);null!=r&&((r=""+r)!==e.value&&(e.value=r),null==t.defaultValue&&e.defaultValue!==r&&(e.defaultValue=r)),null!=i&&(e.defaultValue=""+i)}function ef(e){var t=e.textContent;t===e._wrapperState.initialValue&&""!==t&&null!==t&&(e.value=t)}var em="http://www.w3.org/1999/xhtml";function eg(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ev(e,t){return null==e||"http://www.w3.org/1999/xhtml"===e?eg(t):"http://www.w3.org/2000/svg"===e&&"foreignObject"===t?"http://www.w3.org/1999/xhtml":e}var ey,ex,eb,ew=(ey=function(e,t){if("http://www.w3.org/2000/svg"!==e.namespaceURI||"innerHTML"in e)e.innerHTML=t;else{for((eb=eb||document.createElement("div")).innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=eb.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}},"undefined"!=typeof MSApp&&MSApp.execUnsafeLocalFunction?function(e,t,r,i){MSApp.execUnsafeLocalFunction(function(){return ey(e,t,r,i)})}:ey);function e_(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&3===r.nodeType){r.nodeValue=t;return}}e.textContent=t}var eM={animationIterationCount:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},eE=["Webkit","ms","Moz","O"];function eS(e,t,r){return null==t||"boolean"==typeof t||""===t?"":r||"number"!=typeof t||0===t||eM.hasOwnProperty(e)&&eM[e]?(""+t).trim():t+"px"}function eT(e,t){for(var r in e=e.style,t)if(t.hasOwnProperty(r)){var i=0===r.indexOf("--"),n=eS(r,t[r],i);"float"===r&&(r="cssFloat"),i?e.setProperty(r,n):e[r]=n}}Object.keys(eM).forEach(function(e){eE.forEach(function(t){eM[t=t+e.charAt(0).toUpperCase()+e.substring(1)]=eM[e]})});var eL=c({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function eA(e,t){if(t){if(eL[e]&&(null!=t.children||null!=t.dangerouslySetInnerHTML))throw Error(d(137,e));if(null!=t.dangerouslySetInnerHTML){if(null!=t.children)throw Error(d(60));if(!("object"==typeof t.dangerouslySetInnerHTML&&"__html"in t.dangerouslySetInnerHTML))throw Error(d(61))}if(null!=t.style&&"object"!=typeof t.style)throw Error(d(62))}}function eR(e,t){if(-1===e.indexOf("-"))return"string"==typeof t.is;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}function eC(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),3===e.nodeType?e.parentNode:e}var eP=null,eN=null,eD=null;function eI(e){if(e=ib(e)){if("function"!=typeof eP)throw Error(d(280));var t=e.stateNode;t&&(t=i_(t),eP(e.stateNode,e.type,t))}}function ek(e,t){return e(t)}function eO(e,t,r,i,n){return e(t,r,i,n)}function eF(){}var eU=ek,ez=!1,eB=!1;function eH(){(null!==eN||null!==eD)&&(eF(),function(){if(eN){var e=eN,t=eD;if(eD=eN=null,eI(e),t)for(e=0;e<t.length;e++)eI(t[e])}}())}function eG(e,t){var r=e.stateNode;if(null===r)return null;var i=i_(r);if(null===i)return null;switch(r=i[t],t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(i="button"!==(e=e.type)&&"input"!==e&&"select"!==e&&"textarea"!==e),e=!i;break;default:e=!1}if(e)return null;if(r&&"function"!=typeof r)throw Error(d(231,t,typeof r));return r}var eV=!1;if(v)try{var eW={};Object.defineProperty(eW,"passive",{get:function(){eV=!0}}),window.addEventListener("test",eW,eW),window.removeEventListener("test",eW,eW)}catch(e){eV=!1}function ej(e,t,r,i,n,a,o,s,l){var u=Array.prototype.slice.call(arguments,3);try{t.apply(r,u)}catch(e){this.onError(e)}}var eq=!1,eX=null,eY=!1,eZ=null,eK={onError:function(e){eq=!0,eX=e}};function e$(e,t,r,i,n,a,o,s,l){eq=!1,eX=null,ej.apply(eK,arguments)}function eQ(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do 0!=(1026&(t=e).flags)&&(r=t.return),e=t.return;while(e)}return 3===t.tag?r:null}function eJ(e){if(13===e.tag){var t=e.memoizedState;if(null===t&&null!==(e=e.alternate)&&(t=e.memoizedState),null!==t)return t.dehydrated}return null}function e0(e){if(eQ(e)!==e)throw Error(d(188))}function e1(e,t){for(var r=e.alternate;null!==t;){if(t===e||t===r)return!0;t=t.return}return!1}var e2,e3,e4,e5,e6=!1,e8=[],e9=null,e7=null,te=null,tt=new Map,tr=new Map,ti=[],tn="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ta(e,t,r,i,n){return{blockedOn:e,domEventName:t,eventSystemFlags:16|r,nativeEvent:n,targetContainers:[i]}}function to(e,t){switch(e){case"focusin":case"focusout":e9=null;break;case"dragenter":case"dragleave":e7=null;break;case"mouseover":case"mouseout":te=null;break;case"pointerover":case"pointerout":tt.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":tr.delete(t.pointerId)}}function ts(e,t,r,i,n,a){return null===e||e.nativeEvent!==a?(e=ta(t,r,i,n,a),null!==t&&null!==(t=ib(t))&&e3(t)):(e.eventSystemFlags|=i,t=e.targetContainers,null!==n&&-1===t.indexOf(n)&&t.push(n)),e}function tl(e){if(null!==e.blockedOn)return!1;for(var t=e.targetContainers;0<t.length;){var r=tH(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(null!==r)return null!==(t=ib(r))&&e3(t),e.blockedOn=r,!1;t.shift()}return!0}function tu(e,t,r){tl(e)&&r.delete(t)}function tc(){for(e6=!1;0<e8.length;){var e=e8[0];if(null!==e.blockedOn){null!==(e=ib(e.blockedOn))&&e2(e);break}for(var t=e.targetContainers;0<t.length;){var r=tH(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(null!==r){e.blockedOn=r;break}t.shift()}null===e.blockedOn&&e8.shift()}null!==e9&&tl(e9)&&(e9=null),null!==e7&&tl(e7)&&(e7=null),null!==te&&tl(te)&&(te=null),tt.forEach(tu),tr.forEach(tu)}function th(e,t){e.blockedOn===t&&(e.blockedOn=null,e6||(e6=!0,h.unstable_scheduleCallback(h.unstable_NormalPriority,tc)))}function td(e){function t(t){return th(t,e)}if(0<e8.length){th(e8[0],e);for(var r=1;r<e8.length;r++){var i=e8[r];i.blockedOn===e&&(i.blockedOn=null)}}for(null!==e9&&th(e9,e),null!==e7&&th(e7,e),null!==te&&th(te,e),tt.forEach(t),tr.forEach(t),r=0;r<ti.length;r++)(i=ti[r]).blockedOn===e&&(i.blockedOn=null);for(;0<ti.length&&null===(r=ti[0]).blockedOn;)(function(e){var t=ix(e.target);if(null!==t){var r=eQ(t);if(null!==r){if(13===(t=r.tag)){if(null!==(t=eJ(r))){e.blockedOn=t,e5(e.lanePriority,function(){h.unstable_runWithPriority(e.priority,function(){e4(r)})});return}}else if(3===t&&r.stateNode.hydrate){e.blockedOn=3===r.tag?r.stateNode.containerInfo:null;return}}}e.blockedOn=null})(r),null===r.blockedOn&&ti.shift()}function tp(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var tf={animationend:tp("Animation","AnimationEnd"),animationiteration:tp("Animation","AnimationIteration"),animationstart:tp("Animation","AnimationStart"),transitionend:tp("Transition","TransitionEnd")},tm={},tg={};function tv(e){if(tm[e])return tm[e];if(!tf[e])return e;var t,r=tf[e];for(t in r)if(r.hasOwnProperty(t)&&t in tg)return tm[e]=r[t];return e}v&&(tg=document.createElement("div").style,"AnimationEvent"in window||(delete tf.animationend.animation,delete tf.animationiteration.animation,delete tf.animationstart.animation),"TransitionEvent"in window||delete tf.transitionend.transition);var ty=tv("animationend"),tx=tv("animationiteration"),tb=tv("animationstart"),tw=tv("transitionend"),t_=new Map,tM=new Map;function tE(e,t){for(var r=0;r<e.length;r+=2){var i=e[r],n=e[r+1];n="on"+(n[0].toUpperCase()+n.slice(1)),tM.set(i,t),t_.set(i,n),m(n,[i])}}(0,h.unstable_now)();var tS=8;function tT(e){if(0!=(1&e))return tS=15,1;if(0!=(2&e))return tS=14,2;if(0!=(4&e))return tS=13,4;var t=24&e;return 0!==t?(tS=12,t):0!=(32&e)?(tS=11,32):0!=(t=192&e)?(tS=10,t):0!=(256&e)?(tS=9,256):0!=(t=3584&e)?(tS=8,t):0!=(4096&e)?(tS=7,4096):0!=(t=4186112&e)?(tS=6,t):0!=(t=0x3c00000&e)?(tS=5,t):0x4000000&e?(tS=4,0x4000000):0!=(0x8000000&e)?(tS=3,0x8000000):0!=(t=0x30000000&e)?(tS=2,t):0!=(0x40000000&e)?(tS=1,0x40000000):(tS=8,e)}function tL(e,t){var r=e.pendingLanes;if(0===r)return tS=0;var i=0,n=0,a=e.expiredLanes,o=e.suspendedLanes,s=e.pingedLanes;if(0!==a)i=a,n=tS=15;else if(0!=(a=0x7ffffff&r)){var l=a&~o;0!==l?(i=tT(l),n=tS):0!=(s&=a)&&(i=tT(s),n=tS)}else 0!=(a=r&~o)?(i=tT(a),n=tS):0!==s&&(i=tT(s),n=tS);if(0===i)return 0;if(i=r&((0>(i=31-tN(i))?0:1<<i)<<1)-1,0!==t&&t!==i&&0==(t&o)){if(tT(t),n<=tS)return t;tS=n}if(0!==(t=e.entangledLanes))for(e=e.entanglements,t&=i;0<t;)n=1<<(r=31-tN(t)),i|=e[r],t&=~n;return i}function tA(e){return 0!=(e=-0x40000001&e.pendingLanes)?e:0x40000000&e?0x40000000:0}function tR(e,t){var r,i,n,a,o;switch(e){case 15:return 1;case 14:return 2;case 12:return 0==(e=(r=24&~t)&-r)?tR(10,t):e;case 10:return 0==(e=(i=192&~t)&-i)?tR(8,t):e;case 8:return 0==(e=(n=3584&~t)&-n)&&0==(e=(a=4186112&~t)&-a)&&(e=512),e;case 2:return 0==(t=(o=0x30000000&~t)&-o)&&(t=0x10000000),t}throw Error(d(358,e))}function tC(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function tP(e,t,r){e.pendingLanes|=t;var i=t-1;e.suspendedLanes&=i,e.pingedLanes&=i,(e=e.eventTimes)[t=31-tN(t)]=r}var tN=Math.clz32?Math.clz32:function(e){return 0===e?32:31-(tD(e)/tI|0)|0},tD=Math.log,tI=Math.LN2,tk=h.unstable_UserBlockingPriority,tO=h.unstable_runWithPriority,tF=!0;function tU(e,t,r,i){ez||eF();var n=ez;ez=!0;try{eO(tB,e,t,r,i)}finally{(ez=n)||eH()}}function tz(e,t,r,i){tO(tk,tB.bind(null,e,t,r,i))}function tB(e,t,r,i){if(tF){var n;if((n=0==(4&t))&&0<e8.length&&-1<tn.indexOf(e))e=ta(null,e,t,r,i),e8.push(e);else{var a=tH(e,t,r,i);if(null===a)n&&to(e,i);else{if(n){if(-1<tn.indexOf(e)){e=ta(a,e,t,r,i),e8.push(e);return}if(function(e,t,r,i,n){switch(t){case"focusin":return e9=ts(e9,e,t,r,i,n),!0;case"dragenter":return e7=ts(e7,e,t,r,i,n),!0;case"mouseover":return te=ts(te,e,t,r,i,n),!0;case"pointerover":var a=n.pointerId;return tt.set(a,ts(tt.get(a)||null,e,t,r,i,n)),!0;case"gotpointercapture":return a=n.pointerId,tr.set(a,ts(tr.get(a)||null,e,t,r,i,n)),!0}return!1}(a,e,t,r,i))return;to(e,i)}r6(e,t,i,null,r)}}}}function tH(e,t,r,i){var n=eC(i);if(null!==(n=ix(n))){var a=eQ(n);if(null===a)n=null;else{var o=a.tag;if(13===o){if(null!==(n=eJ(a)))return n;n=null}else if(3===o){if(a.stateNode.hydrate)return 3===a.tag?a.stateNode.containerInfo:null;n=null}else a!==n&&(n=null)}}return r6(e,t,i,n,r),null}var tG=null,tV=null,tW=null;function tj(){if(tW)return tW;var e,t,r=tV,i=r.length,n="value"in tG?tG.value:tG.textContent,a=n.length;for(e=0;e<i&&r[e]===n[e];e++);var o=i-e;for(t=1;t<=o&&r[i-t]===n[a-t];t++);return tW=n.slice(e,1<t?1-t:void 0)}function tq(e){var t=e.keyCode;return"charCode"in e?0===(e=e.charCode)&&13===t&&(e=13):e=t,10===e&&(e=13),32<=e||13===e?e:0}function tX(){return!0}function tY(){return!1}function tZ(e){function t(t,r,i,n,a){for(var o in this._reactName=t,this._targetInst=i,this.type=r,this.nativeEvent=n,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(n):n[o]);return this.isDefaultPrevented=(null!=n.defaultPrevented?n.defaultPrevented:!1===n.returnValue)?tX:tY,this.isPropagationStopped=tY,this}return c(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():"unknown"!=typeof e.returnValue&&(e.returnValue=!1),this.isDefaultPrevented=tX)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():"unknown"!=typeof e.cancelBubble&&(e.cancelBubble=!0),this.isPropagationStopped=tX)},persist:function(){},isPersistent:tX}),t}var tK,t$,tQ,tJ={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},t0=tZ(tJ),t1=c({},tJ,{view:0,detail:0}),t2=tZ(t1),t3=c({},t1,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rn,button:0,buttons:0,relatedTarget:function(e){return void 0===e.relatedTarget?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==tQ&&(tQ&&"mousemove"===e.type?(tK=e.screenX-tQ.screenX,t$=e.screenY-tQ.screenY):t$=tK=0,tQ=e),tK)},movementY:function(e){return"movementY"in e?e.movementY:t$}}),t4=tZ(t3),t5=tZ(c({},t3,{dataTransfer:0})),t6=tZ(c({},t1,{relatedTarget:0})),t8=tZ(c({},tJ,{animationName:0,elapsedTime:0,pseudoElement:0})),t9=tZ(c({},tJ,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}})),t7=tZ(c({},tJ,{data:0})),re={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rt={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rr={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ri(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):!!(e=rr[e])&&!!t[e]}function rn(){return ri}var ra=tZ(c({},t1,{key:function(e){if(e.key){var t=re[e.key]||e.key;if("Unidentified"!==t)return t}return"keypress"===e.type?13===(e=tq(e))?"Enter":String.fromCharCode(e):"keydown"===e.type||"keyup"===e.type?rt[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rn,charCode:function(e){return"keypress"===e.type?tq(e):0},keyCode:function(e){return"keydown"===e.type||"keyup"===e.type?e.keyCode:0},which:function(e){return"keypress"===e.type?tq(e):"keydown"===e.type||"keyup"===e.type?e.keyCode:0}})),ro=tZ(c({},t3,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),rs=tZ(c({},t1,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rn})),rl=tZ(c({},tJ,{propertyName:0,elapsedTime:0,pseudoElement:0})),ru=tZ(c({},t3,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),rc=[9,13,27,32],rh=v&&"CompositionEvent"in window,rd=null;v&&"documentMode"in document&&(rd=document.documentMode);var rp=v&&"TextEvent"in window&&!rd,rf=v&&(!rh||rd&&8<rd&&11>=rd),rm=!1;function rg(e,t){switch(e){case"keyup":return -1!==rc.indexOf(t.keyCode);case"keydown":return 229!==t.keyCode;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rv(e){return"object"==typeof(e=e.detail)&&"data"in e?e.data:null}var ry=!1,rx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rb(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return"input"===t?!!rx[e.type]:"textarea"===t}function rw(e,t,r,i){var n;n=i,eN?eD?eD.push(n):eD=[n]:eN=n,0<(t=r9(t,"onChange")).length&&(r=new t0("onChange","change",null,r,i),e.push({event:r,listeners:t}))}var r_=null,rM=null;function rE(e){r0(e,0)}function rS(e){if(et(iw(e)))return e}function rT(e,t){if("change"===e)return t}var rL=!1;if(v){if(v){var rA="oninput"in document;if(!rA){var rR=document.createElement("div");rR.setAttribute("oninput","return;"),rA="function"==typeof rR.oninput}i=rA}else i=!1;rL=i&&(!document.documentMode||9<document.documentMode)}function rC(){r_&&(r_.detachEvent("onpropertychange",rP),rM=r_=null)}function rP(e){if("value"===e.propertyName&&rS(rM)){var t=[];if(rw(t,rM,e,eC(e)),e=rE,ez)e(t);else{ez=!0;try{ek(e,t)}finally{ez=!1,eH()}}}}function rN(e,t,r){"focusin"===e?(rC(),r_=t,rM=r,r_.attachEvent("onpropertychange",rP)):"focusout"===e&&rC()}function rD(e){if("selectionchange"===e||"keyup"===e||"keydown"===e)return rS(rM)}function rI(e,t){if("click"===e)return rS(t)}function rk(e,t){if("input"===e||"change"===e)return rS(t)}var rO="function"==typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e==1/t)||e!=e&&t!=t},rF=Object.prototype.hasOwnProperty;function rU(e,t){if(rO(e,t))return!0;if("object"!=typeof e||null===e||"object"!=typeof t||null===t)return!1;var r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;for(i=0;i<r.length;i++)if(!rF.call(t,r[i])||!rO(e[r[i]],t[r[i]]))return!1;return!0}function rz(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function rB(e,t){var r,i=rz(e);for(e=0;i;){if(3===i.nodeType){if(r=e+i.textContent.length,e<=t&&r>=t)return{node:i,offset:t-e};e=r}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=rz(i)}}function rH(){for(var e=window,t=er();t instanceof e.HTMLIFrameElement;){try{var r="string"==typeof t.contentWindow.location.href}catch(e){r=!1}if(r)e=t.contentWindow;else break;t=er(e.document)}return t}function rG(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&("input"===t&&("text"===e.type||"search"===e.type||"tel"===e.type||"url"===e.type||"password"===e.type)||"textarea"===t||"true"===e.contentEditable)}var rV=v&&"documentMode"in document&&11>=document.documentMode,rW=null,rj=null,rq=null,rX=!1;function rY(e,t,r){var i=r.window===r?r.document:9===r.nodeType?r:r.ownerDocument;rX||null==rW||rW!==er(i)||(i="selectionStart"in(i=rW)&&rG(i)?{start:i.selectionStart,end:i.selectionEnd}:{anchorNode:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection()).anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset},rq&&rU(rq,i)||(rq=i,0<(i=r9(rj,"onSelect")).length&&(t=new t0("onSelect","select",null,t,r),e.push({event:t,listeners:i}),t.target=rW)))}tE("cancel cancel click click close close contextmenu contextMenu copy copy cut cut auxclick auxClick dblclick doubleClick dragend dragEnd dragstart dragStart drop drop focusin focus focusout blur input input invalid invalid keydown keyDown keypress keyPress keyup keyUp mousedown mouseDown mouseup mouseUp paste paste pause pause play play pointercancel pointerCancel pointerdown pointerDown pointerup pointerUp ratechange rateChange reset reset seeked seeked submit submit touchcancel touchCancel touchend touchEnd touchstart touchStart volumechange volumeChange".split(" "),0),tE("drag drag dragenter dragEnter dragexit dragExit dragleave dragLeave dragover dragOver mousemove mouseMove mouseout mouseOut mouseover mouseOver pointermove pointerMove pointerout pointerOut pointerover pointerOver scroll scroll toggle toggle touchmove touchMove wheel wheel".split(" "),1),tE(["abort","abort",ty,"animationEnd",tx,"animationIteration",tb,"animationStart","canplay","canPlay","canplaythrough","canPlayThrough","durationchange","durationChange","emptied","emptied","encrypted","encrypted","ended","ended","error","error","gotpointercapture","gotPointerCapture","load","load","loadeddata","loadedData","loadedmetadata","loadedMetadata","loadstart","loadStart","lostpointercapture","lostPointerCapture","playing","playing","progress","progress","seeking","seeking","stalled","stalled","suspend","suspend","timeupdate","timeUpdate",tw,"transitionEnd","waiting","waiting"],2);for(var rZ="change selectionchange textInput compositionstart compositionend compositionupdate".split(" "),rK=0;rK<rZ.length;rK++)tM.set(rZ[rK],0);g("onMouseEnter",["mouseout","mouseover"]),g("onMouseLeave",["mouseout","mouseover"]),g("onPointerEnter",["pointerout","pointerover"]),g("onPointerLeave",["pointerout","pointerover"]),m("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),m("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),m("onBeforeInput",["compositionend","keypress","textInput","paste"]),m("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),m("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),m("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var r$="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rQ=new Set("cancel close invalid load scroll toggle".split(" ").concat(r$));function rJ(e,t,r){var i=e.type||"unknown-event";e.currentTarget=r,function(e,t,r,i,n,a,o,s,l){if(e$.apply(this,arguments),eq){if(eq){var u=eX;eq=!1,eX=null}else throw Error(d(198));eY||(eY=!0,eZ=u)}}(i,t,void 0,e),e.currentTarget=null}function r0(e,t){t=0!=(4&t);for(var r=0;r<e.length;r++){var i=e[r],n=i.event;i=i.listeners;e:{var a=void 0;if(t)for(var o=i.length-1;0<=o;o--){var s=i[o],l=s.instance,u=s.currentTarget;if(s=s.listener,l!==a&&n.isPropagationStopped())break e;rJ(n,s,u),a=l}else for(o=0;o<i.length;o++){if(l=(s=i[o]).instance,u=s.currentTarget,s=s.listener,l!==a&&n.isPropagationStopped())break e;rJ(n,s,u),a=l}}}if(eY)throw e=eZ,eY=!1,eZ=null,e}function r1(e,t){var r=iM(t),i=e+"__bubble";r.has(i)||(r5(t,e,2,!1),r.add(i))}var r2="_reactListening"+Math.random().toString(36).slice(2);function r3(e){e[r2]||(e[r2]=!0,p.forEach(function(t){rQ.has(t)||r4(t,!1,e,null),r4(t,!0,e,null)}))}function r4(e,t,r,i){var n=4<arguments.length&&void 0!==arguments[4]?arguments[4]:0,a=r;if("selectionchange"===e&&9!==r.nodeType&&(a=r.ownerDocument),null!==i&&!t&&rQ.has(e)){if("scroll"!==e)return;n|=2,a=i}var o=iM(a),s=e+"__"+(t?"capture":"bubble");o.has(s)||(t&&(n|=4),r5(a,e,n,t),o.add(s))}function r5(e,t,r,i){var n=tM.get(t);switch(void 0===n?2:n){case 0:n=tU;break;case 1:n=tz;break;default:n=tB}r=n.bind(null,t,r,e),n=void 0,eV&&("touchstart"===t||"touchmove"===t||"wheel"===t)&&(n=!0),i?void 0!==n?e.addEventListener(t,r,{capture:!0,passive:n}):e.addEventListener(t,r,!0):void 0!==n?e.addEventListener(t,r,{passive:n}):e.addEventListener(t,r,!1)}function r6(e,t,r,i,n){var a=i;if(0==(1&t)&&0==(2&t)&&null!==i)e:for(;;){if(null===i)return;var o=i.tag;if(3===o||4===o){var s=i.stateNode.containerInfo;if(s===n||8===s.nodeType&&s.parentNode===n)break;if(4===o)for(o=i.return;null!==o;){var l=o.tag;if((3===l||4===l)&&((l=o.stateNode.containerInfo)===n||8===l.nodeType&&l.parentNode===n))return;o=o.return}for(;null!==s;){if(null===(o=ix(s)))return;if(5===(l=o.tag)||6===l){i=a=o;continue e}s=s.parentNode}}i=i.return}!function(e,t,r){if(eB)return e(void 0,void 0);eB=!0;try{return eU(e,void 0,void 0)}finally{eB=!1,eH()}}(function(){var i=a,n=eC(r),o=[];e:{var s=t_.get(e);if(void 0!==s){var l=t0,u=e;switch(e){case"keypress":if(0===tq(r))break e;case"keydown":case"keyup":l=ra;break;case"focusin":u="focus",l=t6;break;case"focusout":u="blur",l=t6;break;case"beforeblur":case"afterblur":l=t6;break;case"click":if(2===r.button)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":l=t4;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":l=t5;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":l=rs;break;case ty:case tx:case tb:l=t8;break;case tw:l=rl;break;case"scroll":l=t2;break;case"wheel":l=ru;break;case"copy":case"cut":case"paste":l=t9;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":l=ro}var c=0!=(4&t),h=!c&&"scroll"===e,d=c?null!==s?s+"Capture":null:s;c=[];for(var p,f=i;null!==f;){var m=(p=f).stateNode;if(5===p.tag&&null!==m&&(p=m,null!==d&&null!=(m=eG(f,d))&&c.push(r8(f,m,p))),h)break;f=f.return}0<c.length&&(s=new l(s,u,null,r,n),o.push({event:s,listeners:c}))}}if(0==(7&t)){if((s="mouseover"===e||"pointerover"===e,l="mouseout"===e||"pointerout"===e,!(s&&0==(16&t)&&(u=r.relatedTarget||r.fromElement)&&(ix(u)||u[iv])))&&(l||s)&&(s=n.window===n?n:(s=n.ownerDocument)?s.defaultView||s.parentWindow:window,l?(u=r.relatedTarget||r.toElement,l=i,null!==(u=u?ix(u):null)&&(h=eQ(u),u!==h||5!==u.tag&&6!==u.tag)&&(u=null)):(l=null,u=i),l!==u)){if(c=t4,m="onMouseLeave",d="onMouseEnter",f="mouse",("pointerout"===e||"pointerover"===e)&&(c=ro,m="onPointerLeave",d="onPointerEnter",f="pointer"),h=null==l?s:iw(l),p=null==u?s:iw(u),(s=new c(m,f+"leave",l,r,n)).target=h,s.relatedTarget=p,m=null,ix(n)===i&&((c=new c(d,f+"enter",u,r,n)).target=p,c.relatedTarget=h,m=c),h=m,l&&u)t:{for(c=l,d=u,f=0,p=c;p;p=r7(p))f++;for(p=0,m=d;m;m=r7(m))p++;for(;0<f-p;)c=r7(c),f--;for(;0<p-f;)d=r7(d),p--;for(;f--;){if(c===d||null!==d&&c===d.alternate)break t;c=r7(c),d=r7(d)}c=null}else c=null;null!==l&&ie(o,s,l,c,!1),null!==u&&null!==h&&ie(o,h,u,c,!0)}e:{if("select"===(l=(s=i?iw(i):window).nodeName&&s.nodeName.toLowerCase())||"input"===l&&"file"===s.type)var g,v=rT;else if(rb(s))if(rL)v=rk;else{v=rD;var y=rN}else(l=s.nodeName)&&"input"===l.toLowerCase()&&("checkbox"===s.type||"radio"===s.type)&&(v=rI);if(v&&(v=v(e,i))){rw(o,v,r,n);break e}y&&y(e,s,i),"focusout"===e&&(y=s._wrapperState)&&y.controlled&&"number"===s.type&&el(s,"number",s.value)}switch(y=i?iw(i):window,e){case"focusin":(rb(y)||"true"===y.contentEditable)&&(rW=y,rj=i,rq=null);break;case"focusout":rq=rj=rW=null;break;case"mousedown":rX=!0;break;case"contextmenu":case"mouseup":case"dragend":rX=!1,rY(o,r,n);break;case"selectionchange":if(rV)break;case"keydown":case"keyup":rY(o,r,n)}if(rh)t:{switch(e){case"compositionstart":var x="onCompositionStart";break t;case"compositionend":x="onCompositionEnd";break t;case"compositionupdate":x="onCompositionUpdate";break t}x=void 0}else ry?rg(e,r)&&(x="onCompositionEnd"):"keydown"===e&&229===r.keyCode&&(x="onCompositionStart");x&&(rf&&"ko"!==r.locale&&(ry||"onCompositionStart"!==x?"onCompositionEnd"===x&&ry&&(g=tj()):(tV="value"in(tG=n)?tG.value:tG.textContent,ry=!0)),0<(y=r9(i,x)).length&&(x=new t7(x,e,null,r,n),o.push({event:x,listeners:y}),g?x.data=g:null!==(g=rv(r))&&(x.data=g))),(g=rp?function(e,t){switch(e){case"compositionend":return rv(t);case"keypress":if(32!==t.which)return null;return rm=!0," ";case"textInput":return" "===(e=t.data)&&rm?null:e;default:return null}}(e,r):function(e,t){if(ry)return"compositionend"===e||!rh&&rg(e,t)?(e=tj(),tW=tV=tG=null,ry=!1,e):null;switch(e){case"paste":default:return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return rf&&"ko"!==t.locale?null:t.data}}(e,r))&&0<(i=r9(i,"onBeforeInput")).length&&(n=new t7("onBeforeInput","beforeinput",null,r,n),o.push({event:n,listeners:i}),n.data=g)}r0(o,t)})}function r8(e,t,r){return{instance:e,listener:t,currentTarget:r}}function r9(e,t){for(var r=t+"Capture",i=[];null!==e;){var n=e,a=n.stateNode;5===n.tag&&null!==a&&(n=a,null!=(a=eG(e,r))&&i.unshift(r8(e,a,n)),null!=(a=eG(e,t))&&i.push(r8(e,a,n))),e=e.return}return i}function r7(e){if(null===e)return null;do e=e.return;while(e&&5!==e.tag);return e||null}function ie(e,t,r,i,n){for(var a=t._reactName,o=[];null!==r&&r!==i;){var s=r,l=s.alternate,u=s.stateNode;if(null!==l&&l===i)break;5===s.tag&&null!==u&&(s=u,n?null!=(l=eG(r,a))&&o.unshift(r8(r,l,s)):n||null!=(l=eG(r,a))&&o.push(r8(r,l,s))),r=r.return}0!==o.length&&e.push({event:t,listeners:o})}function it(){}var ir=null,ii=null;function ia(e,t){switch(e){case"button":case"input":case"select":case"textarea":return!!t.autoFocus}return!1}function io(e,t){return"textarea"===e||"option"===e||"noscript"===e||"string"==typeof t.children||"number"==typeof t.children||"object"==typeof t.dangerouslySetInnerHTML&&null!==t.dangerouslySetInnerHTML&&null!=t.dangerouslySetInnerHTML.__html}var is="function"==typeof setTimeout?setTimeout:void 0,il="function"==typeof clearTimeout?clearTimeout:void 0;function iu(e){1===e.nodeType?e.textContent="":9===e.nodeType&&null!=(e=e.body)&&(e.textContent="")}function ic(e){for(;null!=e;e=e.nextSibling){var t=e.nodeType;if(1===t||3===t)break}return e}function ih(e){e=e.previousSibling;for(var t=0;e;){if(8===e.nodeType){var r=e.data;if("$"===r||"$!"===r||"$?"===r){if(0===t)return e;t--}else"/$"===r&&t++}e=e.previousSibling}return null}var id=0,ip=Math.random().toString(36).slice(2),im="__reactFiber$"+ip,ig="__reactProps$"+ip,iv="__reactContainer$"+ip,iy="__reactEvents$"+ip;function ix(e){var t=e[im];if(t)return t;for(var r=e.parentNode;r;){if(t=r[iv]||r[im]){if(r=t.alternate,null!==t.child||null!==r&&null!==r.child)for(e=ih(e);null!==e;){if(r=e[im])return r;e=ih(e)}return t}r=(e=r).parentNode}return null}function ib(e){return(e=e[im]||e[iv])&&(5===e.tag||6===e.tag||13===e.tag||3===e.tag)?e:null}function iw(e){if(5===e.tag||6===e.tag)return e.stateNode;throw Error(d(33))}function i_(e){return e[ig]||null}function iM(e){var t=e[iy];return void 0===t&&(t=e[iy]=new Set),t}var iE=[],iS=-1;function iT(e){return{current:e}}function iL(e){0>iS||(e.current=iE[iS],iE[iS]=null,iS--)}function iA(e,t){iE[++iS]=e.current,e.current=t}var iR={},iC=iT(iR),iP=iT(!1),iN=iR;function iD(e,t){var r=e.type.contextTypes;if(!r)return iR;var i=e.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===t)return i.__reactInternalMemoizedMaskedChildContext;var n,a={};for(n in r)a[n]=t[n];return i&&((e=e.stateNode).__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=a),a}function iI(e){return null!=(e=e.childContextTypes)}function ik(){iL(iP),iL(iC)}function iO(e,t,r){if(iC.current!==iR)throw Error(d(168));iA(iC,t),iA(iP,r)}function iF(e,t,r){var i=e.stateNode;if(e=t.childContextTypes,"function"!=typeof i.getChildContext)return r;for(var n in i=i.getChildContext())if(!(n in e))throw Error(d(108,$(t)||"Unknown",n));return c({},r,i)}function iU(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||iR,iN=iC.current,iA(iC,e),iA(iP,iP.current),!0}function iz(e,t,r){var i=e.stateNode;if(!i)throw Error(d(169));r?(i.__reactInternalMemoizedMergedChildContext=e=iF(e,t,iN),iL(iP),iL(iC),iA(iC,e)):iL(iP),iA(iP,r)}var iB=null,iH=null,iG=h.unstable_runWithPriority,iV=h.unstable_scheduleCallback,iW=h.unstable_cancelCallback,ij=h.unstable_shouldYield,iq=h.unstable_requestPaint,iX=h.unstable_now,iY=h.unstable_getCurrentPriorityLevel,iZ=h.unstable_ImmediatePriority,iK=h.unstable_UserBlockingPriority,i$=h.unstable_NormalPriority,iQ=h.unstable_LowPriority,iJ=h.unstable_IdlePriority,i0={},i1=void 0!==iq?iq:function(){},i2=null,i3=null,i4=!1,i5=iX(),i6=1e4>i5?iX:function(){return iX()-i5};function i8(){switch(iY()){case iZ:return 99;case iK:return 98;case i$:return 97;case iQ:return 96;case iJ:return 95;default:throw Error(d(332))}}function i9(e){switch(e){case 99:return iZ;case 98:return iK;case 97:return i$;case 96:return iQ;case 95:return iJ;default:throw Error(d(332))}}function i7(e,t){return iG(e=i9(e),t)}function ne(e,t,r){return iV(e=i9(e),t,r)}function nt(){if(null!==i3){var e=i3;i3=null,iW(e)}nr()}function nr(){if(!i4&&null!==i2){i4=!0;var e=0;try{var t=i2;i7(99,function(){for(;e<t.length;e++){var r=t[e];do r=r(!0);while(null!==r)}}),i2=null}catch(t){throw null!==i2&&(i2=i2.slice(e+1)),iV(iZ,nt),t}finally{i4=!1}}}var ni=L.ReactCurrentBatchConfig;function nn(e,t){if(e&&e.defaultProps)for(var r in t=c({},t),e=e.defaultProps)void 0===t[r]&&(t[r]=e[r]);return t}var na=iT(null),no=null,ns=null,nl=null;function nu(){nl=ns=no=null}function nc(e){var t=na.current;iL(na),e.type._context._currentValue=t}function nh(e,t){for(;null!==e;){var r=e.alternate;if((e.childLanes&t)===t)if(null===r||(r.childLanes&t)===t)break;else r.childLanes|=t;else e.childLanes|=t,null!==r&&(r.childLanes|=t);e=e.return}}function nd(e,t){no=e,nl=ns=null,null!==(e=e.dependencies)&&null!==e.firstContext&&(0!=(e.lanes&t)&&(aD=!0),e.firstContext=null)}function np(e,t){if(nl!==e&&!1!==t&&0!==t)if(("number"!=typeof t||0x3fffffff===t)&&(nl=e,t=0x3fffffff),t={context:e,observedBits:t,next:null},null===ns){if(null===no)throw Error(d(308));ns=t,no.dependencies={lanes:0,firstContext:t,responders:null}}else ns=ns.next=t;return e._currentValue}var nf=!1;function nm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null},effects:null}}function ng(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function nv(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ny(e,t){if(null!==(e=e.updateQueue)){var r=(e=e.shared).pending;null===r?t.next=t:(t.next=r.next,r.next=t),e.pending=t}}function nx(e,t){var r=e.updateQueue,i=e.alternate;if(null!==i&&r===(i=i.updateQueue)){var n=null,a=null;if(null!==(r=r.firstBaseUpdate)){do{var o={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};null===a?n=a=o:a=a.next=o,r=r.next}while(null!==r);null===a?n=a=t:a=a.next=t}else n=a=t;r={baseState:i.baseState,firstBaseUpdate:n,lastBaseUpdate:a,shared:i.shared,effects:i.effects},e.updateQueue=r;return}null===(e=r.lastBaseUpdate)?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function nb(e,t,r,i){var n=e.updateQueue;nf=!1;var a=n.firstBaseUpdate,o=n.lastBaseUpdate,s=n.shared.pending;if(null!==s){n.shared.pending=null;var l=s,u=l.next;l.next=null,null===o?a=u:o.next=u,o=l;var h=e.alternate;if(null!==h){var d=(h=h.updateQueue).lastBaseUpdate;d!==o&&(null===d?h.firstBaseUpdate=u:d.next=u,h.lastBaseUpdate=l)}}if(null!==a){for(d=n.baseState,o=0,h=u=l=null;;){s=a.lane;var p=a.eventTime;if((i&s)===s){null!==h&&(h=h.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var f=e,m=a;switch(s=t,p=r,m.tag){case 1:if("function"==typeof(f=m.payload)){d=f.call(p,d,s);break e}d=f;break e;case 3:f.flags=-4097&f.flags|64;case 0:if(null==(s="function"==typeof(f=m.payload)?f.call(p,d,s):f))break e;d=c({},d,s);break e;case 2:nf=!0}}null!==a.callback&&(e.flags|=32,null===(s=n.effects)?n.effects=[a]:s.push(a))}else p={eventTime:p,lane:s,tag:a.tag,payload:a.payload,callback:a.callback,next:null},null===h?(u=h=p,l=d):h=h.next=p,o|=s;if(null===(a=a.next))if(null===(s=n.shared.pending))break;else a=s.next,s.next=null,n.lastBaseUpdate=s,n.shared.pending=null}null===h&&(l=d),n.baseState=l,n.firstBaseUpdate=u,n.lastBaseUpdate=h,om|=o,e.lanes=o,e.memoizedState=d}}function nw(e,t,r){if(e=t.effects,t.effects=null,null!==e)for(t=0;t<e.length;t++){var i=e[t],n=i.callback;if(null!==n){if(i.callback=null,i=r,"function"!=typeof n)throw Error(d(191,n));n.call(i)}}}var n_=(new u.Component).refs;function nM(e,t,r,i){r=null==(r=r(i,t=e.memoizedState))?t:c({},t,r),e.memoizedState=r,0===e.lanes&&(e.updateQueue.baseState=r)}var nE={isMounted:function(e){return!!(e=e._reactInternals)&&eQ(e)===e},enqueueSetState:function(e,t,r){e=e._reactInternals;var i=oz(),n=oB(e),a=nv(i,n);a.payload=t,null!=r&&(a.callback=r),ny(e,a),oH(e,n,i)},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var i=oz(),n=oB(e),a=nv(i,n);a.tag=1,a.payload=t,null!=r&&(a.callback=r),ny(e,a),oH(e,n,i)},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=oz(),i=oB(e),n=nv(r,i);n.tag=2,null!=t&&(n.callback=t),ny(e,n),oH(e,i,r)}};function nS(e,t,r,i,n,a,o){return"function"==typeof(e=e.stateNode).shouldComponentUpdate?e.shouldComponentUpdate(i,a,o):!t.prototype||!t.prototype.isPureReactComponent||!rU(r,i)||!rU(n,a)}function nT(e,t,r){var i=!1,n=iR,a=t.contextType;return"object"==typeof a&&null!==a?a=np(a):(n=iI(t)?iN:iC.current,a=(i=null!=(i=t.contextTypes))?iD(e,n):iR),t=new t(r,a),e.memoizedState=null!==t.state&&void 0!==t.state?t.state:null,t.updater=nE,e.stateNode=t,t._reactInternals=e,i&&((e=e.stateNode).__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=a),t}function nL(e,t,r,i){e=t.state,"function"==typeof t.componentWillReceiveProps&&t.componentWillReceiveProps(r,i),"function"==typeof t.UNSAFE_componentWillReceiveProps&&t.UNSAFE_componentWillReceiveProps(r,i),t.state!==e&&nE.enqueueReplaceState(t,t.state,null)}function nA(e,t,r,i){var n=e.stateNode;n.props=r,n.state=e.memoizedState,n.refs=n_,nm(e);var a=t.contextType;"object"==typeof a&&null!==a?n.context=np(a):n.context=iD(e,a=iI(t)?iN:iC.current),nb(e,r,n,i),n.state=e.memoizedState,"function"==typeof(a=t.getDerivedStateFromProps)&&(nM(e,t,a,r),n.state=e.memoizedState),"function"==typeof t.getDerivedStateFromProps||"function"==typeof n.getSnapshotBeforeUpdate||"function"!=typeof n.UNSAFE_componentWillMount&&"function"!=typeof n.componentWillMount||(t=n.state,"function"==typeof n.componentWillMount&&n.componentWillMount(),"function"==typeof n.UNSAFE_componentWillMount&&n.UNSAFE_componentWillMount(),t!==n.state&&nE.enqueueReplaceState(n,n.state,null),nb(e,r,n,i),n.state=e.memoizedState),"function"==typeof n.componentDidMount&&(e.flags|=4)}var nR=Array.isArray;function nC(e,t,r){if(null!==(e=r.ref)&&"function"!=typeof e&&"object"!=typeof e){if(r._owner){if(r=r._owner){if(1!==r.tag)throw Error(d(309));var i=r.stateNode}if(!i)throw Error(d(147,e));var n=""+e;return null!==t&&null!==t.ref&&"function"==typeof t.ref&&t.ref._stringRef===n?t.ref:((t=function(e){var t=i.refs;t===n_&&(t=i.refs={}),null===e?delete t[n]:t[n]=e})._stringRef=n,t)}if("string"!=typeof e)throw Error(d(284));if(!r._owner)throw Error(d(290,e))}return e}function nP(e,t){if("textarea"!==e.type)throw Error(d(31,"[object Object]"===Object.prototype.toString.call(t)?"object with keys {"+Object.keys(t).join(", ")+"}":t))}function nN(e){function t(t,r){if(e){var i=t.lastEffect;null!==i?(i.nextEffect=r,t.lastEffect=r):t.firstEffect=t.lastEffect=r,r.nextEffect=null,r.flags=8}}function r(r,i){if(!e)return null;for(;null!==i;)t(r,i),i=i.sibling;return null}function i(e,t){for(e=new Map;null!==t;)null!==t.key?e.set(t.key,t):e.set(t.index,t),t=t.sibling;return e}function n(e,t){return(e=sn(e,t)).index=0,e.sibling=null,e}function a(t,r,i){return(t.index=i,e)?null!==(i=t.alternate)?(i=i.index)<r?(t.flags=2,r):i:(t.flags=2,r):r}function o(t){return e&&null===t.alternate&&(t.flags=2),t}function s(e,t,r,i){return null===t||6!==t.tag?(t=sl(r,e.mode,i)).return=e:(t=n(t,r)).return=e,t}function l(e,t,r,i){return null!==t&&t.elementType===r.type?(i=n(t,r.props)).ref=nC(e,t,r):(i=sa(r.type,r.key,r.props,null,e.mode,i)).ref=nC(e,t,r),i.return=e,i}function u(e,t,r,i){return null===t||4!==t.tag||t.stateNode.containerInfo!==r.containerInfo||t.stateNode.implementation!==r.implementation?(t=su(r,e.mode,i)).return=e:(t=n(t,r.children||[])).return=e,t}function c(e,t,r,i,a){return null===t||7!==t.tag?(t=so(r,e.mode,i,a)).return=e:(t=n(t,r)).return=e,t}function h(e,t,r){if("string"==typeof t||"number"==typeof t)return(t=sl(""+t,e.mode,r)).return=e,t;if("object"==typeof t&&null!==t){switch(t.$$typeof){case A:return(r=sa(t.type,t.key,t.props,null,e.mode,r)).ref=nC(e,null,t),r.return=e,r;case R:return(t=su(t,e.mode,r)).return=e,t}if(nR(t)||X(t))return(t=so(t,e.mode,r,null)).return=e,t;nP(e,t)}return null}function p(e,t,r,i){var n=null!==t?t.key:null;if("string"==typeof r||"number"==typeof r)return null!==n?null:s(e,t,""+r,i);if("object"==typeof r&&null!==r){switch(r.$$typeof){case A:return r.key===n?r.type===C?c(e,t,r.props.children,i,n):l(e,t,r,i):null;case R:return r.key===n?u(e,t,r,i):null}if(nR(r)||X(r))return null!==n?null:c(e,t,r,i,null);nP(e,r)}return null}function f(e,t,r,i,n){if("string"==typeof i||"number"==typeof i)return s(t,e=e.get(r)||null,""+i,n);if("object"==typeof i&&null!==i){switch(i.$$typeof){case A:return e=e.get(null===i.key?r:i.key)||null,i.type===C?c(t,e,i.props.children,n,i.key):l(t,e,i,n);case R:return u(t,e=e.get(null===i.key?r:i.key)||null,i,n)}if(nR(i)||X(i))return c(t,e=e.get(r)||null,i,n,null);nP(t,i)}return null}return function(s,l,u,c){var m="object"==typeof u&&null!==u&&u.type===C&&null===u.key;m&&(u=u.props.children);var g="object"==typeof u&&null!==u;if(g)switch(u.$$typeof){case A:e:{for(g=u.key,m=l;null!==m;){if(m.key===g){if(7===m.tag){if(u.type===C){r(s,m.sibling),(l=n(m,u.props.children)).return=s,s=l;break e}}else if(m.elementType===u.type){r(s,m.sibling),(l=n(m,u.props)).ref=nC(s,m,u),l.return=s,s=l;break e}r(s,m);break}t(s,m),m=m.sibling}u.type===C?((l=so(u.props.children,s.mode,c,u.key)).return=s,s=l):((c=sa(u.type,u.key,u.props,null,s.mode,c)).ref=nC(s,l,u),c.return=s,s=c)}return o(s);case R:e:{for(m=u.key;null!==l;){if(l.key===m)if(4===l.tag&&l.stateNode.containerInfo===u.containerInfo&&l.stateNode.implementation===u.implementation){r(s,l.sibling),(l=n(l,u.children||[])).return=s,s=l;break e}else{r(s,l);break}t(s,l),l=l.sibling}(l=su(u,s.mode,c)).return=s,s=l}return o(s)}if("string"==typeof u||"number"==typeof u)return u=""+u,null!==l&&6===l.tag?(r(s,l.sibling),(l=n(l,u)).return=s):(r(s,l),(l=sl(u,s.mode,c)).return=s),o(s=l);if(nR(u))return function(n,o,s,l){for(var u=null,c=null,d=o,m=o=0,g=null;null!==d&&m<s.length;m++){d.index>m?(g=d,d=null):g=d.sibling;var v=p(n,d,s[m],l);if(null===v){null===d&&(d=g);break}e&&d&&null===v.alternate&&t(n,d),o=a(v,o,m),null===c?u=v:c.sibling=v,c=v,d=g}if(m===s.length)return r(n,d),u;if(null===d){for(;m<s.length;m++)null!==(d=h(n,s[m],l))&&(o=a(d,o,m),null===c?u=d:c.sibling=d,c=d);return u}for(d=i(n,d);m<s.length;m++)null!==(g=f(d,n,m,s[m],l))&&(e&&null!==g.alternate&&d.delete(null===g.key?m:g.key),o=a(g,o,m),null===c?u=g:c.sibling=g,c=g);return e&&d.forEach(function(e){return t(n,e)}),u}(s,l,u,c);if(X(u))return function(n,o,s,l){var u=X(s);if("function"!=typeof u)throw Error(d(150));if(null==(s=u.call(s)))throw Error(d(151));for(var c=u=null,m=o,g=o=0,v=null,y=s.next();null!==m&&!y.done;g++,y=s.next()){m.index>g?(v=m,m=null):v=m.sibling;var x=p(n,m,y.value,l);if(null===x){null===m&&(m=v);break}e&&m&&null===x.alternate&&t(n,m),o=a(x,o,g),null===c?u=x:c.sibling=x,c=x,m=v}if(y.done)return r(n,m),u;if(null===m){for(;!y.done;g++,y=s.next())null!==(y=h(n,y.value,l))&&(o=a(y,o,g),null===c?u=y:c.sibling=y,c=y);return u}for(m=i(n,m);!y.done;g++,y=s.next())null!==(y=f(m,n,g,y.value,l))&&(e&&null!==y.alternate&&m.delete(null===y.key?g:y.key),o=a(y,o,g),null===c?u=y:c.sibling=y,c=y);return e&&m.forEach(function(e){return t(n,e)}),u}(s,l,u,c);if(g&&nP(s,u),void 0===u&&!m)switch(s.tag){case 1:case 22:case 0:case 11:case 15:throw Error(d(152,$(s.type)||"Component"))}return r(s,l)}}var nD=nN(!0),nI=nN(!1),nk={},nO=iT(nk),nF=iT(nk),nU=iT(nk);function nz(e){if(e===nk)throw Error(d(174));return e}function nB(e,t){switch(iA(nU,t),iA(nF,e),iA(nO,nk),e=t.nodeType){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ev(null,"");break;default:t=ev(t=(e=8===e?t.parentNode:t).namespaceURI||null,e=e.tagName)}iL(nO),iA(nO,t)}function nH(){iL(nO),iL(nF),iL(nU)}function nG(e){nz(nU.current);var t=nz(nO.current),r=ev(t,e.type);t!==r&&(iA(nF,e),iA(nO,r))}function nV(e){nF.current===e&&(iL(nO),iL(nF))}var nW=iT(0);function nj(e){for(var t=e;null!==t;){if(13===t.tag){var r=t.memoizedState;if(null!==r&&(null===(r=r.dehydrated)||"$?"===r.data||"$!"===r.data))return t}else if(19===t.tag&&void 0!==t.memoizedProps.revealOrder){if(0!=(64&t.flags))return t}else if(null!==t.child){t.child.return=t,t=t.child;continue}if(t===e)break;for(;null===t.sibling;){if(null===t.return||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var nq=null,nX=null,nY=!1;function nZ(e,t){var r=sr(5,null,null,0);r.elementType="DELETED",r.type="DELETED",r.stateNode=t,r.return=e,r.flags=8,null!==e.lastEffect?(e.lastEffect.nextEffect=r,e.lastEffect=r):e.firstEffect=e.lastEffect=r}function nK(e,t){switch(e.tag){case 5:var r=e.type;return null!==(t=1!==t.nodeType||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t)&&(e.stateNode=t,!0);case 6:return null!==(t=""===e.pendingProps||3!==t.nodeType?null:t)&&(e.stateNode=t,!0);default:return!1}}function n$(e){if(nY){var t=nX;if(t){var r=t;if(!nK(e,t)){if(!(t=ic(r.nextSibling))||!nK(e,t)){e.flags=-1025&e.flags|2,nY=!1,nq=e;return}nZ(nq,r)}nq=e,nX=ic(t.firstChild)}else e.flags=-1025&e.flags|2,nY=!1,nq=e}}function nQ(e){for(e=e.return;null!==e&&5!==e.tag&&3!==e.tag&&13!==e.tag;)e=e.return;nq=e}function nJ(e){if(e!==nq)return!1;if(!nY)return nQ(e),nY=!0,!1;var t=e.type;if(5!==e.tag||"head"!==t&&"body"!==t&&!io(t,e.memoizedProps))for(t=nX;t;)nZ(e,t),t=ic(t.nextSibling);if(nQ(e),13===e.tag){if(!(e=null!==(e=e.memoizedState)?e.dehydrated:null))throw Error(d(317));e:{for(t=0,e=e.nextSibling;e;){if(8===e.nodeType){var r=e.data;if("/$"===r){if(0===t){nX=ic(e.nextSibling);break e}t--}else"$"!==r&&"$!"!==r&&"$?"!==r||t++}e=e.nextSibling}nX=null}}else nX=nq?ic(e.stateNode.nextSibling):null;return!0}function n0(){nX=nq=null,nY=!1}var n1=[];function n2(){for(var e=0;e<n1.length;e++)n1[e]._workInProgressVersionPrimary=null;n1.length=0}var n3=L.ReactCurrentDispatcher,n4=L.ReactCurrentBatchConfig,n5=0,n6=null,n8=null,n9=null,n7=!1,ae=!1;function at(){throw Error(d(321))}function ar(e,t){if(null===t)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!rO(e[r],t[r]))return!1;return!0}function ai(e,t,r,i,n,a){if(n5=a,n6=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,n3.current=null===e||null===e.memoizedState?aR:aC,e=r(i,n),ae){a=0;do{if(ae=!1,!(25>a))throw Error(d(301));a+=1,n9=n8=null,t.updateQueue=null,n3.current=aP,e=r(i,n)}while(ae)}if(n3.current=aA,t=null!==n8&&null!==n8.next,n5=0,n9=n8=n6=null,n7=!1,t)throw Error(d(300));return e}function an(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return null===n9?n6.memoizedState=n9=e:n9=n9.next=e,n9}function aa(){if(null===n8){var e=n6.alternate;e=null!==e?e.memoizedState:null}else e=n8.next;var t=null===n9?n6.memoizedState:n9.next;if(null!==t)n9=t,n8=e;else{if(null===e)throw Error(d(310));e={memoizedState:(n8=e).memoizedState,baseState:n8.baseState,baseQueue:n8.baseQueue,queue:n8.queue,next:null},null===n9?n6.memoizedState=n9=e:n9=n9.next=e}return n9}function ao(e,t){return"function"==typeof t?t(e):t}function as(e){var t=aa(),r=t.queue;if(null===r)throw Error(d(311));r.lastRenderedReducer=e;var i=n8,n=i.baseQueue,a=r.pending;if(null!==a){if(null!==n){var o=n.next;n.next=a.next,a.next=o}i.baseQueue=n=a,r.pending=null}if(null!==n){n=n.next,i=i.baseState;var s=o=a=null,l=n;do{var u=l.lane;if((n5&u)===u)null!==s&&(s=s.next={lane:0,action:l.action,eagerReducer:l.eagerReducer,eagerState:l.eagerState,next:null}),i=l.eagerReducer===e?l.eagerState:e(i,l.action);else{var c={lane:u,action:l.action,eagerReducer:l.eagerReducer,eagerState:l.eagerState,next:null};null===s?(o=s=c,a=i):s=s.next=c,n6.lanes|=u,om|=u}l=l.next}while(null!==l&&l!==n);null===s?a=i:s.next=o,rO(i,t.memoizedState)||(aD=!0),t.memoizedState=i,t.baseState=a,t.baseQueue=s,r.lastRenderedState=i}return[t.memoizedState,r.dispatch]}function al(e){var t=aa(),r=t.queue;if(null===r)throw Error(d(311));r.lastRenderedReducer=e;var i=r.dispatch,n=r.pending,a=t.memoizedState;if(null!==n){r.pending=null;var o=n=n.next;do a=e(a,o.action),o=o.next;while(o!==n);rO(a,t.memoizedState)||(aD=!0),t.memoizedState=a,null===t.baseQueue&&(t.baseState=a),r.lastRenderedState=a}return[a,i]}function au(e,t,r){var i=t._getVersion;i=i(t._source);var n=t._workInProgressVersionPrimary;if(null!==n?e=n===i:(e=e.mutableReadLanes,(e=(n5&e)===e)&&(t._workInProgressVersionPrimary=i,n1.push(t))),e)return r(t._source);throw n1.push(t),Error(d(350))}function ac(e,t,r,i){var n=os;if(null===n)throw Error(d(349));var a=t._getVersion,o=a(t._source),s=n3.current,l=s.useState(function(){return au(n,t,r)}),u=l[1],c=l[0];l=n9;var h=e.memoizedState,p=h.refs,f=p.getSnapshot,m=h.source;h=h.subscribe;var g=n6;return e.memoizedState={refs:p,source:t,subscribe:i},s.useEffect(function(){p.getSnapshot=r,p.setSnapshot=u;var e=a(t._source);if(!rO(o,e)){e=r(t._source),rO(c,e)||(u(e),e=oB(g),n.mutableReadLanes|=e&n.pendingLanes),e=n.mutableReadLanes,n.entangledLanes|=e;for(var i=n.entanglements,s=e;0<s;){var l=31-tN(s),h=1<<l;i[l]|=e,s&=~h}}},[r,t,i]),s.useEffect(function(){return i(t._source,function(){var e=p.getSnapshot,r=p.setSnapshot;try{r(e(t._source));var i=oB(g);n.mutableReadLanes|=i&n.pendingLanes}catch(e){r(function(){throw e})}})},[t,i]),rO(f,r)&&rO(m,t)&&rO(h,i)||((e={pending:null,dispatch:null,lastRenderedReducer:ao,lastRenderedState:c}).dispatch=u=aL.bind(null,n6,e),l.queue=e,l.baseQueue=null,c=au(n,t,r),l.memoizedState=l.baseState=c),c}function ah(e,t,r){return ac(aa(),e,t,r)}function ad(e){var t=an();return"function"==typeof e&&(e=e()),t.memoizedState=t.baseState=e,e=(e=t.queue={pending:null,dispatch:null,lastRenderedReducer:ao,lastRenderedState:e}).dispatch=aL.bind(null,n6,e),[t.memoizedState,e]}function ap(e,t,r,i){return e={tag:e,create:t,destroy:r,deps:i,next:null},null===(t=n6.updateQueue)?(t={lastEffect:null},n6.updateQueue=t,t.lastEffect=e.next=e):null===(r=t.lastEffect)?t.lastEffect=e.next=e:(i=r.next,r.next=e,e.next=i,t.lastEffect=e),e}function af(e){return an().memoizedState={current:e}}function am(){return aa().memoizedState}function ag(e,t,r,i){var n=an();n6.flags|=e,n.memoizedState=ap(1|t,r,void 0,void 0===i?null:i)}function av(e,t,r,i){var n=aa();i=void 0===i?null:i;var a=void 0;if(null!==n8){var o=n8.memoizedState;if(a=o.destroy,null!==i&&ar(i,o.deps))return void ap(t,r,a,i)}n6.flags|=e,n.memoizedState=ap(1|t,r,a,i)}function ay(e,t){return ag(516,4,e,t)}function ax(e,t){return av(516,4,e,t)}function ab(e,t){return av(4,2,e,t)}function aw(e,t){return"function"==typeof t?(t(e=e()),function(){t(null)}):null!=t?(t.current=e=e(),function(){t.current=null}):void 0}function a_(e,t,r){return r=null!=r?r.concat([e]):null,av(4,2,aw.bind(null,t,e),r)}function aM(){}function aE(e,t){var r=aa();t=void 0===t?null:t;var i=r.memoizedState;return null!==i&&null!==t&&ar(t,i[1])?i[0]:(r.memoizedState=[e,t],e)}function aS(e,t){var r=aa();t=void 0===t?null:t;var i=r.memoizedState;return null!==i&&null!==t&&ar(t,i[1])?i[0]:(r.memoizedState=[e=e(),t],e)}function aT(e,t){var r=i8();i7(98>r?98:r,function(){e(!0)}),i7(97<r?97:r,function(){var r=n4.transition;n4.transition=1;try{e(!1),t()}finally{n4.transition=r}})}function aL(e,t,r){var i=oz(),n=oB(e),a={lane:n,action:r,eagerReducer:null,eagerState:null,next:null},o=t.pending;if(null===o?a.next=a:(a.next=o.next,o.next=a),t.pending=a,o=e.alternate,e===n6||null!==o&&o===n6)ae=n7=!0;else{if(0===e.lanes&&(null===o||0===o.lanes)&&null!==(o=t.lastRenderedReducer))try{var s=t.lastRenderedState,l=o(s,r);if(a.eagerReducer=o,a.eagerState=l,rO(l,s))return}catch(e){}finally{}oH(e,n,i)}}var aA={readContext:np,useCallback:at,useContext:at,useEffect:at,useImperativeHandle:at,useLayoutEffect:at,useMemo:at,useReducer:at,useRef:at,useState:at,useDebugValue:at,useDeferredValue:at,useTransition:at,useMutableSource:at,useOpaqueIdentifier:at,unstable_isNewReconciler:!1},aR={readContext:np,useCallback:function(e,t){return an().memoizedState=[e,void 0===t?null:t],e},useContext:np,useEffect:ay,useImperativeHandle:function(e,t,r){return r=null!=r?r.concat([e]):null,ag(4,2,aw.bind(null,t,e),r)},useLayoutEffect:function(e,t){return ag(4,2,e,t)},useMemo:function(e,t){return t=void 0===t?null:t,an().memoizedState=[e=e(),t],e},useReducer:function(e,t,r){var i=an();return i.memoizedState=i.baseState=t=void 0!==r?r(t):t,e=(e=i.queue={pending:null,dispatch:null,lastRenderedReducer:e,lastRenderedState:t}).dispatch=aL.bind(null,n6,e),[i.memoizedState,e]},useRef:af,useState:ad,useDebugValue:aM,useDeferredValue:function(e){var t=ad(e),r=t[0],i=t[1];return ay(function(){var t=n4.transition;n4.transition=1;try{i(e)}finally{n4.transition=t}},[e]),r},useTransition:function(){var e=ad(!1),t=e[0];return af(e=aT.bind(null,e[1])),[e,t]},useMutableSource:function(e,t,r){var i=an();return i.memoizedState={refs:{getSnapshot:t,setSnapshot:null},source:e,subscribe:r},ac(i,e,t,r)},useOpaqueIdentifier:function(){if(nY){var e,t=!1,r={$$typeof:H,toString:e=function(){throw t||(t=!0,i("r:"+(id++).toString(36))),Error(d(355))},valueOf:e},i=ad(r)[1];return 0==(2&n6.mode)&&(n6.flags|=516,ap(5,function(){i("r:"+(id++).toString(36))},void 0,null)),r}return ad(r="r:"+(id++).toString(36)),r},unstable_isNewReconciler:!1},aC={readContext:np,useCallback:aE,useContext:np,useEffect:ax,useImperativeHandle:a_,useLayoutEffect:ab,useMemo:aS,useReducer:as,useRef:am,useState:function(){return as(ao)},useDebugValue:aM,useDeferredValue:function(e){var t=as(ao),r=t[0],i=t[1];return ax(function(){var t=n4.transition;n4.transition=1;try{i(e)}finally{n4.transition=t}},[e]),r},useTransition:function(){var e=as(ao)[0];return[am().current,e]},useMutableSource:ah,useOpaqueIdentifier:function(){return as(ao)[0]},unstable_isNewReconciler:!1},aP={readContext:np,useCallback:aE,useContext:np,useEffect:ax,useImperativeHandle:a_,useLayoutEffect:ab,useMemo:aS,useReducer:al,useRef:am,useState:function(){return al(ao)},useDebugValue:aM,useDeferredValue:function(e){var t=al(ao),r=t[0],i=t[1];return ax(function(){var t=n4.transition;n4.transition=1;try{i(e)}finally{n4.transition=t}},[e]),r},useTransition:function(){var e=al(ao)[0];return[am().current,e]},useMutableSource:ah,useOpaqueIdentifier:function(){return al(ao)[0]},unstable_isNewReconciler:!1},aN=L.ReactCurrentOwner,aD=!1;function aI(e,t,r,i){t.child=null===e?nI(t,null,r,i):nD(t,e.child,r,i)}function ak(e,t,r,i,n){r=r.render;var a=t.ref;return(nd(t,n),i=ai(e,t,r,i,a,n),null===e||aD)?(t.flags|=1,aI(e,t,i,n),t.child):(t.updateQueue=e.updateQueue,t.flags&=-517,e.lanes&=~n,aK(e,t,n))}function aO(e,t,r,i,n,a){if(null===e){var o=r.type;return"function"!=typeof o||si(o)||void 0!==o.defaultProps||null!==r.compare||void 0!==r.defaultProps?((e=sa(r.type,null,i,t,t.mode,a)).ref=t.ref,e.return=t,t.child=e):(t.tag=15,t.type=o,aF(e,t,o,i,n,a))}return(o=e.child,0==(n&a)&&(n=o.memoizedProps,(r=null!==(r=r.compare)?r:rU)(n,i)&&e.ref===t.ref))?aK(e,t,a):(t.flags|=1,(e=sn(o,i)).ref=t.ref,e.return=t,t.child=e)}function aF(e,t,r,i,n,a){if(null!==e&&rU(e.memoizedProps,i)&&e.ref===t.ref)if(aD=!1,0==(a&n))return t.lanes=e.lanes,aK(e,t,a);else 0!=(16384&e.flags)&&(aD=!0);return aB(e,t,r,i,a)}function aU(e,t,r){var i=t.pendingProps,n=i.children,a=null!==e?e.memoizedState:null;if("hidden"===i.mode||"unstable-defer-without-hiding"===i.mode)if(0==(4&t.mode))t.memoizedState={baseLanes:0},oY(t,r);else{if(0==(0x40000000&r))return e=null!==a?a.baseLanes|r:r,t.lanes=t.childLanes=0x40000000,t.memoizedState={baseLanes:e},oY(t,e),null;t.memoizedState={baseLanes:0},oY(t,null!==a?a.baseLanes:r)}else null!==a?(i=a.baseLanes|r,t.memoizedState=null):i=r,oY(t,i);return aI(e,t,n,r),t.child}function az(e,t){var r=t.ref;(null===e&&null!==r||null!==e&&e.ref!==r)&&(t.flags|=128)}function aB(e,t,r,i,n){var a=iI(r)?iN:iC.current;return(a=iD(t,a),nd(t,n),r=ai(e,t,r,i,a,n),null===e||aD)?(t.flags|=1,aI(e,t,r,n),t.child):(t.updateQueue=e.updateQueue,t.flags&=-517,e.lanes&=~n,aK(e,t,n))}function aH(e,t,r,i,n){if(iI(r)){var a=!0;iU(t)}else a=!1;if(nd(t,n),null===t.stateNode)null!==e&&(e.alternate=null,t.alternate=null,t.flags|=2),nT(t,r,i),nA(t,r,i,n),i=!0;else if(null===e){var o=t.stateNode,s=t.memoizedProps;o.props=s;var l=o.context,u=r.contextType;u="object"==typeof u&&null!==u?np(u):iD(t,u=iI(r)?iN:iC.current);var c=r.getDerivedStateFromProps,h="function"==typeof c||"function"==typeof o.getSnapshotBeforeUpdate;h||"function"!=typeof o.UNSAFE_componentWillReceiveProps&&"function"!=typeof o.componentWillReceiveProps||(s!==i||l!==u)&&nL(t,o,i,u),nf=!1;var d=t.memoizedState;o.state=d,nb(t,i,o,n),l=t.memoizedState,s!==i||d!==l||iP.current||nf?("function"==typeof c&&(nM(t,r,c,i),l=t.memoizedState),(s=nf||nS(t,r,s,i,d,l,u))?(h||"function"!=typeof o.UNSAFE_componentWillMount&&"function"!=typeof o.componentWillMount||("function"==typeof o.componentWillMount&&o.componentWillMount(),"function"==typeof o.UNSAFE_componentWillMount&&o.UNSAFE_componentWillMount()),"function"==typeof o.componentDidMount&&(t.flags|=4)):("function"==typeof o.componentDidMount&&(t.flags|=4),t.memoizedProps=i,t.memoizedState=l),o.props=i,o.state=l,o.context=u,i=s):("function"==typeof o.componentDidMount&&(t.flags|=4),i=!1)}else{o=t.stateNode,ng(e,t),s=t.memoizedProps,u=t.type===t.elementType?s:nn(t.type,s),o.props=u,h=t.pendingProps,d=o.context,l="object"==typeof(l=r.contextType)&&null!==l?np(l):iD(t,l=iI(r)?iN:iC.current);var p=r.getDerivedStateFromProps;(c="function"==typeof p||"function"==typeof o.getSnapshotBeforeUpdate)||"function"!=typeof o.UNSAFE_componentWillReceiveProps&&"function"!=typeof o.componentWillReceiveProps||(s!==h||d!==l)&&nL(t,o,i,l),nf=!1,d=t.memoizedState,o.state=d,nb(t,i,o,n);var f=t.memoizedState;s!==h||d!==f||iP.current||nf?("function"==typeof p&&(nM(t,r,p,i),f=t.memoizedState),(u=nf||nS(t,r,u,i,d,f,l))?(c||"function"!=typeof o.UNSAFE_componentWillUpdate&&"function"!=typeof o.componentWillUpdate||("function"==typeof o.componentWillUpdate&&o.componentWillUpdate(i,f,l),"function"==typeof o.UNSAFE_componentWillUpdate&&o.UNSAFE_componentWillUpdate(i,f,l)),"function"==typeof o.componentDidUpdate&&(t.flags|=4),"function"==typeof o.getSnapshotBeforeUpdate&&(t.flags|=256)):("function"!=typeof o.componentDidUpdate||s===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),"function"!=typeof o.getSnapshotBeforeUpdate||s===e.memoizedProps&&d===e.memoizedState||(t.flags|=256),t.memoizedProps=i,t.memoizedState=f),o.props=i,o.state=f,o.context=l,i=u):("function"!=typeof o.componentDidUpdate||s===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),"function"!=typeof o.getSnapshotBeforeUpdate||s===e.memoizedProps&&d===e.memoizedState||(t.flags|=256),i=!1)}return aG(e,t,r,i,a,n)}function aG(e,t,r,i,n,a){az(e,t);var o=0!=(64&t.flags);if(!i&&!o)return n&&iz(t,r,!1),aK(e,t,a);i=t.stateNode,aN.current=t;var s=o&&"function"!=typeof r.getDerivedStateFromError?null:i.render();return t.flags|=1,null!==e&&o?(t.child=nD(t,e.child,null,a),t.child=nD(t,null,s,a)):aI(e,t,s,a),t.memoizedState=i.state,n&&iz(t,r,!0),t.child}function aV(e){var t=e.stateNode;t.pendingContext?iO(e,t.pendingContext,t.pendingContext!==t.context):t.context&&iO(e,t.context,!1),nB(e,t.containerInfo)}var aW={dehydrated:null,retryLane:0};function aj(e,t,r){var i,n=t.pendingProps,a=nW.current,o=!1;return((i=0!=(64&t.flags))||(i=(null===e||null!==e.memoizedState)&&0!=(2&a)),i?(o=!0,t.flags&=-65):null!==e&&null===e.memoizedState||void 0===n.fallback||!0===n.unstable_avoidThisFallback||(a|=1),iA(nW,1&a),null===e)?(void 0!==n.fallback&&n$(t),e=n.children,a=n.fallback,o)?(e=aq(t,e,a,r),t.child.memoizedState={baseLanes:r},t.memoizedState=aW,e):"number"==typeof n.unstable_expectedLoadTime?(e=aq(t,e,a,r),t.child.memoizedState={baseLanes:r},t.memoizedState=aW,t.lanes=0x2000000,e):((r=ss({mode:"visible",children:e},t.mode,r,null)).return=t,t.child=r):(e.memoizedState,o?(n=function(e,t,r,i,n){var a=t.mode,o=e.child;e=o.sibling;var s={mode:"hidden",children:r};return 0==(2&a)&&t.child!==o?((r=t.child).childLanes=0,r.pendingProps=s,null!==(o=r.lastEffect)?(t.firstEffect=r.firstEffect,t.lastEffect=o,o.nextEffect=null):t.firstEffect=t.lastEffect=null):r=sn(o,s),null!==e?i=sn(e,i):(i=so(i,a,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,i}(e,t,n.children,n.fallback,r),o=t.child,a=e.child.memoizedState,o.memoizedState=null===a?{baseLanes:r}:{baseLanes:a.baseLanes|r},o.childLanes=e.childLanes&~r,t.memoizedState=aW,n):(r=function(e,t,r,i){var n=e.child;return e=n.sibling,r=sn(n,{mode:"visible",children:r}),0==(2&t.mode)&&(r.lanes=i),r.return=t,r.sibling=null,null!==e&&(e.nextEffect=null,e.flags=8,t.firstEffect=t.lastEffect=e),t.child=r}(e,t,n.children,r),t.memoizedState=null,r))}function aq(e,t,r,i){var n=e.mode,a=e.child;return t={mode:"hidden",children:t},0==(2&n)&&null!==a?(a.childLanes=0,a.pendingProps=t):a=ss(t,n,0,null),r=so(r,n,i,null),a.return=e,r.return=e,a.sibling=r,e.child=a,r}function aX(e,t){e.lanes|=t;var r=e.alternate;null!==r&&(r.lanes|=t),nh(e.return,t)}function aY(e,t,r,i,n,a){var o=e.memoizedState;null===o?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:r,tailMode:n,lastEffect:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=i,o.tail=r,o.tailMode=n,o.lastEffect=a)}function aZ(e,t,r){var i=t.pendingProps,n=i.revealOrder,a=i.tail;if(aI(e,t,i.children,r),0!=(2&(i=nW.current)))i=1&i|2,t.flags|=64;else{if(null!==e&&0!=(64&e.flags))e:for(e=t.child;null!==e;){if(13===e.tag)null!==e.memoizedState&&aX(e,r);else if(19===e.tag)aX(e,r);else if(null!==e.child){e.child.return=e,e=e.child;continue}if(e===t)break;for(;null===e.sibling;){if(null===e.return||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}i&=1}if(iA(nW,i),0==(2&t.mode))t.memoizedState=null;else switch(n){case"forwards":for(n=null,r=t.child;null!==r;)null!==(e=r.alternate)&&null===nj(e)&&(n=r),r=r.sibling;null===(r=n)?(n=t.child,t.child=null):(n=r.sibling,r.sibling=null),aY(t,!1,n,r,a,t.lastEffect);break;case"backwards":for(r=null,n=t.child,t.child=null;null!==n;){if(null!==(e=n.alternate)&&null===nj(e)){t.child=n;break}e=n.sibling,n.sibling=r,r=n,n=e}aY(t,!0,r,null,a,t.lastEffect);break;case"together":aY(t,!1,null,null,void 0,t.lastEffect);break;default:t.memoizedState=null}return t.child}function aK(e,t,r){if(null!==e&&(t.dependencies=e.dependencies),om|=t.lanes,0!=(r&t.childLanes)){if(null!==e&&t.child!==e.child)throw Error(d(153));if(null!==t.child){for(r=sn(e=t.child,e.pendingProps),t.child=r,r.return=t;null!==e.sibling;)e=e.sibling,(r=r.sibling=sn(e,e.pendingProps)).return=t;r.sibling=null}return t.child}return null}function a$(e,t){if(!nY)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;null!==t;)null!==t.alternate&&(r=t),t=t.sibling;null===r?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var i=null;null!==r;)null!==r.alternate&&(i=r),r=r.sibling;null===i?t||null===e.tail?e.tail=null:e.tail.sibling=null:i.sibling=null}}function aQ(e,t){try{var r="",i=t;do r+=function(e){switch(e.tag){case 5:return Y(e.type);case 16:return Y("Lazy");case 13:return Y("Suspense");case 19:return Y("SuspenseList");case 0:case 2:case 15:return K(e.type,!1);case 11:return K(e.type.render,!1);case 22:return K(e.type._render,!1);case 1:return K(e.type,!0);default:return""}}(i),i=i.return;while(i);var n=r}catch(e){n="\nError generating stack: "+e.message+"\n"+e.stack}return{value:e,source:t,stack:n}}function aJ(e,t){try{console.error(t.value)}catch(e){setTimeout(function(){throw e})}}n=function(e,t){for(var r=t.child;null!==r;){if(5===r.tag||6===r.tag)e.appendChild(r.stateNode);else if(4!==r.tag&&null!==r.child){r.child.return=r,r=r.child;continue}if(r===t)break;for(;null===r.sibling;){if(null===r.return||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}},a=function(){},o=function(e,t,r,i){var n=e.memoizedProps;if(n!==i){e=t.stateNode,nz(nO.current);var a,o=null;switch(r){case"input":n=ei(e,n),i=ei(e,i),o=[];break;case"option":n=eu(e,n),i=eu(e,i),o=[];break;case"select":n=c({},n,{value:void 0}),i=c({},i,{value:void 0}),o=[];break;case"textarea":n=eh(e,n),i=eh(e,i),o=[];break;default:"function"!=typeof n.onClick&&"function"==typeof i.onClick&&(e.onclick=it)}for(u in eA(r,i),r=null,n)if(!i.hasOwnProperty(u)&&n.hasOwnProperty(u)&&null!=n[u])if("style"===u){var s=n[u];for(a in s)s.hasOwnProperty(a)&&(r||(r={}),r[a]="")}else"dangerouslySetInnerHTML"!==u&&"children"!==u&&"suppressContentEditableWarning"!==u&&"suppressHydrationWarning"!==u&&"autoFocus"!==u&&(f.hasOwnProperty(u)?o||(o=[]):(o=o||[]).push(u,null));for(u in i){var l=i[u];if(s=null!=n?n[u]:void 0,i.hasOwnProperty(u)&&l!==s&&(null!=l||null!=s))if("style"===u)if(s){for(a in s)!s.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(r||(r={}),r[a]="");for(a in l)l.hasOwnProperty(a)&&s[a]!==l[a]&&(r||(r={}),r[a]=l[a])}else r||(o||(o=[]),o.push(u,r)),r=l;else"dangerouslySetInnerHTML"===u?(l=l?l.__html:void 0,s=s?s.__html:void 0,null!=l&&s!==l&&(o=o||[]).push(u,l)):"children"===u?"string"!=typeof l&&"number"!=typeof l||(o=o||[]).push(u,""+l):"suppressContentEditableWarning"!==u&&"suppressHydrationWarning"!==u&&(f.hasOwnProperty(u)?(null!=l&&"onScroll"===u&&r1("scroll",e),o||s===l||(o=[])):"object"==typeof l&&null!==l&&l.$$typeof===H?l.toString():(o=o||[]).push(u,l))}r&&(o=o||[]).push("style",r);var u=o;(t.updateQueue=u)&&(t.flags|=4)}},s=function(e,t,r,i){r!==i&&(t.flags|=4)};var a0="function"==typeof WeakMap?WeakMap:Map;function a1(e,t,r){(r=nv(-1,r)).tag=3,r.payload={element:null};var i=t.value;return r.callback=function(){oM||(oM=!0,oE=i),aJ(e,t)},r}function a2(e,t,r){(r=nv(-1,r)).tag=3;var i=e.type.getDerivedStateFromError;if("function"==typeof i){var n=t.value;r.payload=function(){return aJ(e,t),i(n)}}var a=e.stateNode;return null!==a&&"function"==typeof a.componentDidCatch&&(r.callback=function(){"function"!=typeof i&&(null===oS?oS=new Set([this]):oS.add(this),aJ(e,t));var r=t.stack;this.componentDidCatch(t.value,{componentStack:null!==r?r:""})}),r}var a3="function"==typeof WeakSet?WeakSet:Set;function a4(e){var t=e.ref;if(null!==t)if("function"==typeof t)try{t(null)}catch(t){o9(e,t)}else t.current=null}function a5(e,t){for(var r=e;;){if(5===r.tag){var i=r.stateNode;if(t)"function"==typeof(i=i.style).setProperty?i.setProperty("display","none","important"):i.display="none";else{i=r.stateNode;var n=r.memoizedProps.style;n=null!=n&&n.hasOwnProperty("display")?n.display:null,i.style.display=eS("display",n)}}else if(6===r.tag)r.stateNode.nodeValue=t?"":r.memoizedProps;else if((23!==r.tag&&24!==r.tag||null===r.memoizedState||r===e)&&null!==r.child){r.child.return=r,r=r.child;continue}if(r===e)break;for(;null===r.sibling;){if(null===r.return||r.return===e)return;r=r.return}r.sibling.return=r.return,r=r.sibling}}function a6(e,t){if(iH&&"function"==typeof iH.onCommitFiberUnmount)try{iH.onCommitFiberUnmount(iB,t)}catch(e){}switch(t.tag){case 0:case 11:case 14:case 15:case 22:if(null!==(e=t.updateQueue)&&null!==(e=e.lastEffect)){var r=e=e.next;do{var i=r,n=i.destroy;if(i=i.tag,void 0!==n)if(0!=(4&i))o5(t,r);else{i=t;try{n()}catch(e){o9(i,e)}}r=r.next}while(r!==e)}break;case 1:if(a4(t),"function"==typeof(e=t.stateNode).componentWillUnmount)try{e.props=t.memoizedProps,e.state=t.memoizedState,e.componentWillUnmount()}catch(e){o9(t,e)}break;case 5:a4(t);break;case 4:oe(e,t)}}function a8(e){e.alternate=null,e.child=null,e.dependencies=null,e.firstEffect=null,e.lastEffect=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.return=null,e.updateQueue=null}function a9(e){return 5===e.tag||3===e.tag||4===e.tag}function a7(e){e:{for(var t=e.return;null!==t;){if(a9(t))break e;t=t.return}throw Error(d(160))}var r=t;switch(t=r.stateNode,r.tag){case 5:var i=!1;break;case 3:case 4:t=t.containerInfo,i=!0;break;default:throw Error(d(161))}16&r.flags&&(e_(t,""),r.flags&=-17);e:t:for(r=e;;){for(;null===r.sibling;){if(null===r.return||a9(r.return)){r=null;break e}r=r.return}for(r.sibling.return=r.return,r=r.sibling;5!==r.tag&&6!==r.tag&&18!==r.tag;){if(2&r.flags||null===r.child||4===r.tag)continue t;r.child.return=r,r=r.child}if(!(2&r.flags)){r=r.stateNode;break e}}i?function e(t,r,i){var n=t.tag,a=5===n||6===n;if(a)t=a?t.stateNode:t.stateNode.instance,r?8===i.nodeType?i.parentNode.insertBefore(t,r):i.insertBefore(t,r):(8===i.nodeType?(r=i.parentNode).insertBefore(t,i):(r=i).appendChild(t),null!=(i=i._reactRootContainer)||null!==r.onclick||(r.onclick=it));else if(4!==n&&null!==(t=t.child))for(e(t,r,i),t=t.sibling;null!==t;)e(t,r,i),t=t.sibling}(e,r,t):function e(t,r,i){var n=t.tag,a=5===n||6===n;if(a)t=a?t.stateNode:t.stateNode.instance,r?i.insertBefore(t,r):i.appendChild(t);else if(4!==n&&null!==(t=t.child))for(e(t,r,i),t=t.sibling;null!==t;)e(t,r,i),t=t.sibling}(e,r,t)}function oe(e,t){for(var r,i,n=t,a=!1;;){if(!a){a=n.return;e:for(;;){if(null===a)throw Error(d(160));switch(r=a.stateNode,a.tag){case 5:i=!1;break e;case 3:case 4:r=r.containerInfo,i=!0;break e}a=a.return}a=!0}if(5===n.tag||6===n.tag){e:for(var o=e,s=n,l=s;;)if(a6(o,l),null!==l.child&&4!==l.tag)l.child.return=l,l=l.child;else{if(l===s)break;for(;null===l.sibling;){if(null===l.return||l.return===s)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}i?(o=r,s=n.stateNode,8===o.nodeType?o.parentNode.removeChild(s):o.removeChild(s)):r.removeChild(n.stateNode)}else if(4===n.tag){if(null!==n.child){r=n.stateNode.containerInfo,i=!0,n.child.return=n,n=n.child;continue}}else if(a6(e,n),null!==n.child){n.child.return=n,n=n.child;continue}if(n===t)break;for(;null===n.sibling;){if(null===n.return||n.return===t)return;4===(n=n.return).tag&&(a=!1)}n.sibling.return=n.return,n=n.sibling}}function ot(e,t){switch(t.tag){case 0:case 11:case 14:case 15:case 22:var r=t.updateQueue;if(null!==(r=null!==r?r.lastEffect:null)){var i=r=r.next;do 3==(3&i.tag)&&(e=i.destroy,i.destroy=void 0,void 0!==e&&e()),i=i.next;while(i!==r)}return;case 1:case 12:case 17:return;case 5:if(null!=(r=t.stateNode)){i=t.memoizedProps;var n=null!==e?e.memoizedProps:i;e=t.type;var a=t.updateQueue;if(t.updateQueue=null,null!==a){for(r[ig]=i,"input"===e&&"radio"===i.type&&null!=i.name&&ea(r,i),eR(e,n),t=eR(e,i),n=0;n<a.length;n+=2){var o=a[n],s=a[n+1];"style"===o?eT(r,s):"dangerouslySetInnerHTML"===o?ew(r,s):"children"===o?e_(r,s):T(r,o,s,t)}switch(e){case"input":eo(r,i);break;case"textarea":ep(r,i);break;case"select":e=r._wrapperState.wasMultiple,r._wrapperState.wasMultiple=!!i.multiple,null!=(a=i.value)?ec(r,!!i.multiple,a,!1):!!i.multiple!==e&&(null!=i.defaultValue?ec(r,!!i.multiple,i.defaultValue,!0):ec(r,!!i.multiple,i.multiple?[]:"",!1))}}}return;case 6:if(null===t.stateNode)throw Error(d(162));t.stateNode.nodeValue=t.memoizedProps;return;case 3:(r=t.stateNode).hydrate&&(r.hydrate=!1,td(r.containerInfo));return;case 13:null!==t.memoizedState&&(ox=i6(),a5(t.child,!0)),or(t);return;case 19:or(t);return;case 23:case 24:a5(t,null!==t.memoizedState);return}throw Error(d(163))}function or(e){var t=e.updateQueue;if(null!==t){e.updateQueue=null;var r=e.stateNode;null===r&&(r=e.stateNode=new a3),t.forEach(function(t){var i=se.bind(null,e,t);r.has(t)||(r.add(t),t.then(i,i))})}}var oi=Math.ceil,on=L.ReactCurrentDispatcher,oa=L.ReactCurrentOwner,oo=0,os=null,ol=null,ou=0,oc=0,oh=iT(0),od=0,op=null,of=0,om=0,og=0,ov=0,oy=null,ox=0,ob=1/0;function ow(){ob=i6()+500}var o_=null,oM=!1,oE=null,oS=null,oT=!1,oL=null,oA=90,oR=[],oC=[],oP=null,oN=0,oD=null,oI=-1,ok=0,oO=0,oF=null,oU=!1;function oz(){return 0!=(48&oo)?i6():-1!==oI?oI:oI=i6()}function oB(e){if(0==(2&(e=e.mode)))return 1;if(0==(4&e))return 99===i8()?1:2;if(0===ok&&(ok=of),0!==ni.transition){0!==oO&&(oO=null!==oy?oy.pendingLanes:0),e=ok;var t=4186112&~oO;return 0==(t&=-t)&&0==(t=(e=4186112&~e)&-e)&&(t=8192),t}return e=i8(),e=0!=(4&oo)&&98===e?tR(12,ok):tR(e=function(e){switch(e){case 99:return 15;case 98:return 10;case 97:case 96:return 8;case 95:return 2;default:return 0}}(e),ok)}function oH(e,t,r){if(50<oN)throw oN=0,oD=null,Error(d(185));if(null===(e=oG(e,t)))return null;tP(e,t,r),e===os&&(og|=t,4===od&&oj(e,ou));var i=i8();1===t?0!=(8&oo)&&0==(48&oo)?oq(e):(oV(e,r),0===oo&&(ow(),nt())):(0==(4&oo)||98!==i&&99!==i||(null===oP?oP=new Set([e]):oP.add(e)),oV(e,r)),oy=e}function oG(e,t){e.lanes|=t;var r=e.alternate;for(null!==r&&(r.lanes|=t),r=e,e=e.return;null!==e;)e.childLanes|=t,null!==(r=e.alternate)&&(r.childLanes|=t),r=e,e=e.return;return 3===r.tag?r.stateNode:null}function oV(e,t){for(var r=e.callbackNode,i=e.suspendedLanes,n=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes;0<o;){var s=31-tN(o),l=1<<s,u=a[s];if(-1===u){if(0==(l&i)||0!=(l&n)){u=t,tT(l);var c=tS;a[s]=10<=c?u+250:6<=c?u+5e3:-1}}else u<=t&&(e.expiredLanes|=l);o&=~l}if(i=tL(e,e===os?ou:0),t=tS,0===i)null!==r&&(r!==i0&&iW(r),e.callbackNode=null,e.callbackPriority=0);else{if(null!==r){if(e.callbackPriority===t)return;r!==i0&&iW(r)}15===t?(r=oq.bind(null,e),null===i2?(i2=[r],i3=iV(iZ,nr)):i2.push(r),r=i0):r=14===t?ne(99,oq.bind(null,e)):ne(r=function(e){switch(e){case 15:case 14:return 99;case 13:case 12:case 11:case 10:return 98;case 9:case 8:case 7:case 6:case 4:case 5:return 97;case 3:case 2:case 1:return 95;case 0:return 90;default:throw Error(d(358,e))}}(t),oW.bind(null,e)),e.callbackPriority=t,e.callbackNode=r}}function oW(e){if(oI=-1,oO=ok=0,0!=(48&oo))throw Error(d(327));var t=e.callbackNode;if(o4()&&e.callbackNode!==t)return null;var r=tL(e,e===os?ou:0);if(0===r)return null;var i=r,n=oo;oo|=16;var a=oQ();for((os!==e||ou!==i)&&(ow(),oK(e,i));;)try{for(;null!==ol&&!ij();)o0(ol);break}catch(t){o$(e,t)}if(nu(),on.current=a,oo=n,null!==ol?i=0:(os=null,ou=0,i=od),0!=(of&og))oK(e,0);else if(0!==i){if(2===i&&(oo|=64,e.hydrate&&(e.hydrate=!1,iu(e.containerInfo)),0!==(r=tA(e))&&(i=oJ(e,r))),1===i)throw t=op,oK(e,0),oj(e,r),oV(e,i6()),t;switch(e.finishedWork=e.current.alternate,e.finishedLanes=r,i){case 0:case 1:throw Error(d(345));case 2:case 5:o2(e);break;case 3:if(oj(e,r),(0x3c00000&r)===r&&10<(i=ox+500-i6())){if(0!==tL(e,0))break;if(((n=e.suspendedLanes)&r)!==r){oz(),e.pingedLanes|=e.suspendedLanes&n;break}e.timeoutHandle=is(o2.bind(null,e),i);break}o2(e);break;case 4:if(oj(e,r),(4186112&r)===r)break;for(n=-1,i=e.eventTimes;0<r;){var o=31-tN(r);a=1<<o,(o=i[o])>n&&(n=o),r&=~a}if(r=n,10<(r=(120>(r=i6()-r)?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*oi(r/1960))-r)){e.timeoutHandle=is(o2.bind(null,e),r);break}o2(e);break;default:throw Error(d(329))}}return oV(e,i6()),e.callbackNode===t?oW.bind(null,e):null}function oj(e,t){for(t&=~ov,t&=~og,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-tN(t),i=1<<r;e[r]=-1,t&=~i}}function oq(e){if(0!=(48&oo))throw Error(d(327));if(o4(),e===os&&0!=(e.expiredLanes&ou)){var t=ou,r=oJ(e,t);0!=(of&og)&&(t=tL(e,t),r=oJ(e,t))}else t=tL(e,0),r=oJ(e,t);if(0!==e.tag&&2===r&&(oo|=64,e.hydrate&&(e.hydrate=!1,iu(e.containerInfo)),0!==(t=tA(e))&&(r=oJ(e,t))),1===r)throw r=op,oK(e,0),oj(e,t),oV(e,i6()),r;return e.finishedWork=e.current.alternate,e.finishedLanes=t,o2(e),oV(e,i6()),null}function oX(e,t){var r=oo;oo|=1;try{return e(t)}finally{0===(oo=r)&&(ow(),nt())}}function oY(e,t){iA(oh,oc),oc|=t,of|=t}function oZ(){oc=oh.current,iL(oh)}function oK(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(-1!==r&&(e.timeoutHandle=-1,il(r)),null!==ol)for(r=ol.return;null!==r;){var i=r;switch(i.tag){case 1:null!=(i=i.type.childContextTypes)&&ik();break;case 3:nH(),iL(iP),iL(iC),n2();break;case 5:nV(i);break;case 4:nH();break;case 13:case 19:iL(nW);break;case 10:nc(i);break;case 23:case 24:oZ()}r=r.return}os=e,ol=sn(e.current,null),ou=oc=of=t,od=0,op=null,ov=og=om=0}function o$(e,t){for(;;){var r=ol;try{if(nu(),n3.current=aA,n7){for(var i=n6.memoizedState;null!==i;){var n=i.queue;null!==n&&(n.pending=null),i=i.next}n7=!1}if(n5=0,n9=n8=n6=null,ae=!1,oa.current=null,null===r||null===r.return){od=1,op=t,ol=null;break}e:{var a=e,o=r.return,s=r,l=t;if(t=ou,s.flags|=2048,s.firstEffect=s.lastEffect=null,null!==l&&"object"==typeof l&&"function"==typeof l.then){var u,c=l;if(0==(2&s.mode)){var h=s.alternate;h?(s.updateQueue=h.updateQueue,s.memoizedState=h.memoizedState,s.lanes=h.lanes):(s.updateQueue=null,s.memoizedState=null)}var d=0!=(1&nW.current),p=o;do{if(u=13===p.tag){var f=p.memoizedState;if(null!==f)u=null!==f.dehydrated;else{var m=p.memoizedProps;u=void 0!==m.fallback&&(!0!==m.unstable_avoidThisFallback||!d)}}if(u){var g=p.updateQueue;if(null===g){var v=new Set;v.add(c),p.updateQueue=v}else g.add(c);if(0==(2&p.mode)){if(p.flags|=64,s.flags|=16384,s.flags&=-2981,1===s.tag)if(null===s.alternate)s.tag=17;else{var y=nv(-1,1);y.tag=2,ny(s,y)}s.lanes|=1;break e}l=void 0,s=t;var x=a.pingCache;if(null===x?(x=a.pingCache=new a0,l=new Set,x.set(c,l)):(l=x.get(c),void 0===l&&(l=new Set,x.set(c,l))),!l.has(s)){l.add(s);var b=o7.bind(null,a,c,s);c.then(b,b)}p.flags|=4096,p.lanes=t;break e}p=p.return}while(null!==p);l=Error(($(s.type)||"A React component")+" suspended while rendering, but no fallback UI was specified.\n\nAdd a <Suspense fallback=...> component higher in the tree to provide a loading indicator or placeholder to display.")}5!==od&&(od=2),l=aQ(l,s),p=o;do{switch(p.tag){case 3:a=l,p.flags|=4096,t&=-t,p.lanes|=t;var w=a1(p,a,t);nx(p,w);break e;case 1:a=l;var _=p.type,M=p.stateNode;if(0==(64&p.flags)&&("function"==typeof _.getDerivedStateFromError||null!==M&&"function"==typeof M.componentDidCatch&&(null===oS||!oS.has(M)))){p.flags|=4096,t&=-t,p.lanes|=t;var E=a2(p,a,t);nx(p,E);break e}}p=p.return}while(null!==p)}o1(r)}catch(e){t=e,ol===r&&null!==r&&(ol=r=r.return);continue}break}}function oQ(){var e=on.current;return on.current=aA,null===e?aA:e}function oJ(e,t){var r=oo;oo|=16;var i=oQ();for(os===e&&ou===t||oK(e,t);;)try{for(;null!==ol;)o0(ol);break}catch(t){o$(e,t)}if(nu(),oo=r,on.current=i,null!==ol)throw Error(d(261));return os=null,ou=0,od}function o0(e){var t=l(e.alternate,e,oc);e.memoizedProps=e.pendingProps,null===t?o1(e):ol=t,oa.current=null}function o1(e){var t=e;do{var r=t.alternate;if(e=t.return,0==(2048&t.flags)){if(null!==(r=function(e,t,r){var i=t.pendingProps;switch(t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return null;case 1:case 17:return iI(t.type)&&ik(),null;case 3:return nH(),iL(iP),iL(iC),n2(),(i=t.stateNode).pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(null===e||null===e.child)&&(nJ(t)?t.flags|=4:i.hydrate||(t.flags|=256)),a(t),null;case 5:nV(t);var l=nz(nU.current);if(r=t.type,null!==e&&null!=t.stateNode)o(e,t,r,i,l),e.ref!==t.ref&&(t.flags|=128);else{if(!i){if(null===t.stateNode)throw Error(d(166));return null}if(e=nz(nO.current),nJ(t)){i=t.stateNode,r=t.type;var u=t.memoizedProps;switch(i[im]=t,i[ig]=u,r){case"dialog":r1("cancel",i),r1("close",i);break;case"iframe":case"object":case"embed":r1("load",i);break;case"video":case"audio":for(e=0;e<r$.length;e++)r1(r$[e],i);break;case"source":r1("error",i);break;case"img":case"image":case"link":r1("error",i),r1("load",i);break;case"details":r1("toggle",i);break;case"input":en(i,u),r1("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!u.multiple},r1("invalid",i);break;case"textarea":ed(i,u),r1("invalid",i)}for(var h in eA(r,u),e=null,u)u.hasOwnProperty(h)&&(l=u[h],"children"===h?"string"==typeof l?i.textContent!==l&&(e=["children",l]):"number"==typeof l&&i.textContent!==""+l&&(e=["children",""+l]):f.hasOwnProperty(h)&&null!=l&&"onScroll"===h&&r1("scroll",i));switch(r){case"input":ee(i),es(i,u,!0);break;case"textarea":ee(i),ef(i);break;case"select":case"option":break;default:"function"==typeof u.onClick&&(i.onclick=it)}i=e,t.updateQueue=i,null!==i&&(t.flags|=4)}else{switch(h=9===l.nodeType?l:l.ownerDocument,e===em&&(e=eg(r)),e===em?"script"===r?((e=h.createElement("div")).innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):"string"==typeof i.is?e=h.createElement(r,{is:i.is}):(e=h.createElement(r),"select"===r&&(h=e,i.multiple?h.multiple=!0:i.size&&(h.size=i.size))):e=h.createElementNS(e,r),e[im]=t,e[ig]=i,n(e,t,!1,!1),t.stateNode=e,h=eR(r,i),r){case"dialog":r1("cancel",e),r1("close",e),l=i;break;case"iframe":case"object":case"embed":r1("load",e),l=i;break;case"video":case"audio":for(l=0;l<r$.length;l++)r1(r$[l],e);l=i;break;case"source":r1("error",e),l=i;break;case"img":case"image":case"link":r1("error",e),r1("load",e),l=i;break;case"details":r1("toggle",e),l=i;break;case"input":en(e,i),l=ei(e,i),r1("invalid",e);break;case"option":l=eu(e,i);break;case"select":e._wrapperState={wasMultiple:!!i.multiple},l=c({},i,{value:void 0}),r1("invalid",e);break;case"textarea":ed(e,i),l=eh(e,i),r1("invalid",e);break;default:l=i}eA(r,l);var p=l;for(u in p)if(p.hasOwnProperty(u)){var m=p[u];"style"===u?eT(e,m):"dangerouslySetInnerHTML"===u?null!=(m=m?m.__html:void 0)&&ew(e,m):"children"===u?"string"==typeof m?("textarea"!==r||""!==m)&&e_(e,m):"number"==typeof m&&e_(e,""+m):"suppressContentEditableWarning"!==u&&"suppressHydrationWarning"!==u&&"autoFocus"!==u&&(f.hasOwnProperty(u)?null!=m&&"onScroll"===u&&r1("scroll",e):null!=m&&T(e,u,m,h))}switch(r){case"input":ee(e),es(e,i,!1);break;case"textarea":ee(e),ef(e);break;case"option":null!=i.value&&e.setAttribute("value",""+Q(i.value));break;case"select":e.multiple=!!i.multiple,null!=(u=i.value)?ec(e,!!i.multiple,u,!1):null!=i.defaultValue&&ec(e,!!i.multiple,i.defaultValue,!0);break;default:"function"==typeof l.onClick&&(e.onclick=it)}ia(r,i)&&(t.flags|=4)}null!==t.ref&&(t.flags|=128)}return null;case 6:if(e&&null!=t.stateNode)s(e,t,e.memoizedProps,i);else{if("string"!=typeof i&&null===t.stateNode)throw Error(d(166));r=nz(nU.current),nz(nO.current),nJ(t)?(i=t.stateNode,r=t.memoizedProps,i[im]=t,i.nodeValue!==r&&(t.flags|=4)):((i=(9===r.nodeType?r:r.ownerDocument).createTextNode(i))[im]=t,t.stateNode=i)}return null;case 13:if(iL(nW),i=t.memoizedState,0!=(64&t.flags))return t.lanes=r,t;return i=null!==i,r=!1,null===e?void 0!==t.memoizedProps.fallback&&nJ(t):r=null!==e.memoizedState,i&&!r&&0!=(2&t.mode)&&(null===e&&!0!==t.memoizedProps.unstable_avoidThisFallback||0!=(1&nW.current)?0===od&&(od=3):((0===od||3===od)&&(od=4),null===os||0==(0x7ffffff&om)&&0==(0x7ffffff&og)||oj(os,ou))),(i||r)&&(t.flags|=4),null;case 4:return nH(),a(t),null===e&&r3(t.stateNode.containerInfo),null;case 10:return nc(t),null;case 19:if(iL(nW),null===(i=t.memoizedState))return null;if(u=0!=(64&t.flags),null===(h=i.rendering))if(u)a$(i,!1);else{if(0!==od||null!==e&&0!=(64&e.flags))for(e=t.child;null!==e;){if(null!==(h=nj(e))){for(t.flags|=64,a$(i,!1),null!==(u=h.updateQueue)&&(t.updateQueue=u,t.flags|=4),null===i.lastEffect&&(t.firstEffect=null),t.lastEffect=i.lastEffect,i=r,r=t.child;null!==r;)u=r,e=i,u.flags&=2,u.nextEffect=null,u.firstEffect=null,u.lastEffect=null,null===(h=u.alternate)?(u.childLanes=0,u.lanes=e,u.child=null,u.memoizedProps=null,u.memoizedState=null,u.updateQueue=null,u.dependencies=null,u.stateNode=null):(u.childLanes=h.childLanes,u.lanes=h.lanes,u.child=h.child,u.memoizedProps=h.memoizedProps,u.memoizedState=h.memoizedState,u.updateQueue=h.updateQueue,u.type=h.type,e=h.dependencies,u.dependencies=null===e?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return iA(nW,1&nW.current|2),t.child}e=e.sibling}null!==i.tail&&i6()>ob&&(t.flags|=64,u=!0,a$(i,!1),t.lanes=0x2000000)}else{if(!u)if(null!==(e=nj(h))){if(t.flags|=64,u=!0,null!==(r=e.updateQueue)&&(t.updateQueue=r,t.flags|=4),a$(i,!0),null===i.tail&&"hidden"===i.tailMode&&!h.alternate&&!nY)return null!==(t=t.lastEffect=i.lastEffect)&&(t.nextEffect=null),null}else 2*i6()-i.renderingStartTime>ob&&0x40000000!==r&&(t.flags|=64,u=!0,a$(i,!1),t.lanes=0x2000000);i.isBackwards?(h.sibling=t.child,t.child=h):(null!==(r=i.last)?r.sibling=h:t.child=h,i.last=h)}return null!==i.tail?(r=i.tail,i.rendering=r,i.tail=r.sibling,i.lastEffect=t.lastEffect,i.renderingStartTime=i6(),r.sibling=null,t=nW.current,iA(nW,u?1&t|2:1&t),r):null;case 23:case 24:return oZ(),null!==e&&null!==e.memoizedState!=(null!==t.memoizedState)&&"unstable-defer-without-hiding"!==i.mode&&(t.flags|=4),null}throw Error(d(156,t.tag))}(r,t,oc))){ol=r;return}if(24!==(r=t).tag&&23!==r.tag||null===r.memoizedState||0!=(0x40000000&oc)||0==(4&r.mode)){for(var i=0,l=r.child;null!==l;)i|=l.lanes|l.childLanes,l=l.sibling;r.childLanes=i}null!==e&&0==(2048&e.flags)&&(null===e.firstEffect&&(e.firstEffect=t.firstEffect),null!==t.lastEffect&&(null!==e.lastEffect&&(e.lastEffect.nextEffect=t.firstEffect),e.lastEffect=t.lastEffect),1<t.flags&&(null!==e.lastEffect?e.lastEffect.nextEffect=t:e.firstEffect=t,e.lastEffect=t))}else{if(null!==(r=function(e){switch(e.tag){case 1:iI(e.type)&&ik();var t=e.flags;return 4096&t?(e.flags=-4097&t|64,e):null;case 3:if(nH(),iL(iP),iL(iC),n2(),0!=(64&(t=e.flags)))throw Error(d(285));return e.flags=-4097&t|64,e;case 5:return nV(e),null;case 13:return iL(nW),4096&(t=e.flags)?(e.flags=-4097&t|64,e):null;case 19:return iL(nW),null;case 4:return nH(),null;case 10:return nc(e),null;case 23:case 24:return oZ(),null;default:return null}}(t))){r.flags&=2047,ol=r;return}null!==e&&(e.firstEffect=e.lastEffect=null,e.flags|=2048)}if(null!==(t=t.sibling)){ol=t;return}ol=t=e}while(null!==t);0===od&&(od=5)}function o2(e){return i7(99,o3.bind(null,e,i8())),null}function o3(e,t){do o4();while(null!==oL);if(0!=(48&oo))throw Error(d(327));var r=e.finishedWork;if(null===r)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(d(177));e.callbackNode=null;var i=r.lanes|r.childLanes,n=i,a=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;for(var o=e.eventTimes,s=e.expirationTimes;0<a;){var l=31-tN(a),u=1<<l;n[l]=0,o[l]=-1,s[l]=-1,a&=~u}if(null!==oP&&0==(24&i)&&oP.has(e)&&oP.delete(e),e===os&&(ol=os=null,ou=0),1<r.flags?null!==r.lastEffect?(r.lastEffect.nextEffect=r,i=r.firstEffect):i=r:i=r.firstEffect,null!==i){if(n=oo,oo|=32,oa.current=null,ir=tF,rG(o=rH())){if("selectionStart"in o)s={start:o.selectionStart,end:o.selectionEnd};else e:if((u=(s=(s=o.ownerDocument)&&s.defaultView||window).getSelection&&s.getSelection())&&0!==u.rangeCount){s=u.anchorNode,a=u.anchorOffset,l=u.focusNode,u=u.focusOffset;try{s.nodeType,l.nodeType}catch(e){s=null;break e}var c,h=0,p=-1,f=-1,m=0,g=0,v=o,y=null;t:for(;;){for(;v!==s||0!==a&&3!==v.nodeType||(p=h+a),v!==l||0!==u&&3!==v.nodeType||(f=h+u),3===v.nodeType&&(h+=v.nodeValue.length),null!==(c=v.firstChild);)y=v,v=c;for(;;){if(v===o)break t;if(y===s&&++m===a&&(p=h),y===l&&++g===u&&(f=h),null!==(c=v.nextSibling))break;y=(v=y).parentNode}v=c}s=-1===p||-1===f?null:{start:p,end:f}}else s=null;s=s||{start:0,end:0}}else s=null;ii={focusedElem:o,selectionRange:s},tF=!1,oF=null,oU=!1,o_=i;do try{for(;null!==o_;){var x,b,w=o_.alternate;oU||null===oF||(0!=(8&o_.flags)?e1(o_,oF)&&(oU=!0):13===o_.tag&&(x=w,b=o_,null!==x&&(null===(x=x.memoizedState)||null!==x.dehydrated)&&null!==(b=b.memoizedState)&&null===b.dehydrated)&&e1(o_,oF)&&(oU=!0));var _=o_.flags;0!=(256&_)&&function(e,t){switch(t.tag){case 0:case 11:case 15:case 22:case 5:case 6:case 4:case 17:return;case 1:if(256&t.flags&&null!==e){var r=e.memoizedProps,i=e.memoizedState;t=(e=t.stateNode).getSnapshotBeforeUpdate(t.elementType===t.type?r:nn(t.type,r),i),e.__reactInternalSnapshotBeforeUpdate=t}return;case 3:256&t.flags&&iu(t.stateNode.containerInfo);return}throw Error(d(163))}(w,o_),0==(512&_)||oT||(oT=!0,ne(97,function(){return o4(),null})),o_=o_.nextEffect}}catch(e){if(null===o_)throw Error(d(330));o9(o_,e),o_=o_.nextEffect}while(null!==o_);oF=null,o_=i;do try{for(o=e;null!==o_;){var M=o_.flags;if(16&M&&e_(o_.stateNode,""),128&M){var E=o_.alternate;if(null!==E){var S=E.ref;null!==S&&("function"==typeof S?S(null):S.current=null)}}switch(1038&M){case 2:a7(o_),o_.flags&=-3;break;case 6:a7(o_),o_.flags&=-3,ot(o_.alternate,o_);break;case 1024:o_.flags&=-1025;break;case 1028:o_.flags&=-1025,ot(o_.alternate,o_);break;case 4:ot(o_.alternate,o_);break;case 8:s=o_,oe(o,s);var T=s.alternate;a8(s),null!==T&&a8(T)}o_=o_.nextEffect}}catch(e){if(null===o_)throw Error(d(330));o9(o_,e),o_=o_.nextEffect}while(null!==o_);if(S=ii,E=rH(),M=S.focusedElem,o=S.selectionRange,E!==M&&M&&M.ownerDocument&&function e(t,r){return!!t&&!!r&&(t===r||(!t||3!==t.nodeType)&&(r&&3===r.nodeType?e(t,r.parentNode):"contains"in t?t.contains(r):!!t.compareDocumentPosition&&!!(16&t.compareDocumentPosition(r))))}(M.ownerDocument.documentElement,M)){for(null!==o&&rG(M)&&(E=o.start,void 0===(S=o.end)&&(S=E),("selectionStart"in M)?(M.selectionStart=E,M.selectionEnd=Math.min(S,M.value.length)):(S=(E=M.ownerDocument||document)&&E.defaultView||window).getSelection&&(S=S.getSelection(),s=M.textContent.length,T=Math.min(o.start,s),o=void 0===o.end?T:Math.min(o.end,s),!S.extend&&T>o&&(s=o,o=T,T=s),s=rB(M,T),a=rB(M,o),s&&a&&(1!==S.rangeCount||S.anchorNode!==s.node||S.anchorOffset!==s.offset||S.focusNode!==a.node||S.focusOffset!==a.offset)&&((E=E.createRange()).setStart(s.node,s.offset),S.removeAllRanges(),T>o?(S.addRange(E),S.extend(a.node,a.offset)):(E.setEnd(a.node,a.offset),S.addRange(E))))),E=[],S=M;S=S.parentNode;)1===S.nodeType&&E.push({element:S,left:S.scrollLeft,top:S.scrollTop});for("function"==typeof M.focus&&M.focus(),M=0;M<E.length;M++)(S=E[M]).element.scrollLeft=S.left,S.element.scrollTop=S.top}tF=!!ir,ii=ir=null,e.current=r,o_=i;do try{for(M=e;null!==o_;){var L=o_.flags;if(36&L&&function(e,t,r){switch(r.tag){case 0:case 11:case 15:case 22:if(null!==(t=null!==(t=r.updateQueue)?t.lastEffect:null)){e=t=t.next;do{if(3==(3&e.tag)){var i=e.create;e.destroy=i()}e=e.next}while(e!==t)}if(null!==(t=null!==(t=r.updateQueue)?t.lastEffect:null)){e=t=t.next;do{var n,a,o=e;i=o.next,0!=(4&(o=o.tag))&&0!=(1&o)&&(o5(r,e),n=r,a=e,oR.push(a,n),oT||(oT=!0,ne(97,function(){return o4(),null}))),e=i}while(e!==t)}return;case 1:e=r.stateNode,4&r.flags&&(null===t?e.componentDidMount():(i=r.elementType===r.type?t.memoizedProps:nn(r.type,t.memoizedProps),e.componentDidUpdate(i,t.memoizedState,e.__reactInternalSnapshotBeforeUpdate))),null!==(t=r.updateQueue)&&nw(r,t,e);return;case 3:if(null!==(t=r.updateQueue)){if(e=null,null!==r.child)switch(r.child.tag){case 5:case 1:e=r.child.stateNode}nw(r,t,e)}return;case 5:e=r.stateNode,null===t&&4&r.flags&&ia(r.type,r.memoizedProps)&&e.focus();return;case 6:case 4:case 12:case 19:case 17:case 20:case 21:case 23:case 24:return;case 13:null===r.memoizedState&&null!==(r=r.alternate)&&null!==(r=r.memoizedState)&&null!==(r=r.dehydrated)&&td(r);return}throw Error(d(163))}(M,o_.alternate,o_),128&L){E=void 0;var A=o_.ref;if(null!==A){var R=o_.stateNode;o_.tag,E=R,"function"==typeof A?A(E):A.current=E}}o_=o_.nextEffect}}catch(e){if(null===o_)throw Error(d(330));o9(o_,e),o_=o_.nextEffect}while(null!==o_);o_=null,i1(),oo=n}else e.current=r;if(oT)oT=!1,oL=e,oA=t;else for(o_=i;null!==o_;)t=o_.nextEffect,o_.nextEffect=null,8&o_.flags&&((L=o_).sibling=null,L.stateNode=null),o_=t;if(0===(i=e.pendingLanes)&&(oS=null),1===i?e===oD?oN++:(oN=0,oD=e):oN=0,r=r.stateNode,iH&&"function"==typeof iH.onCommitFiberRoot)try{iH.onCommitFiberRoot(iB,r,void 0,64==(64&r.current.flags))}catch(e){}if(oV(e,i6()),oM)throw oM=!1,e=oE,oE=null,e;return 0!=(8&oo)||nt(),null}function o4(){if(90!==oA){var e=97<oA?97:oA;return oA=90,i7(e,o6)}return!1}function o5(e,t){oC.push(t,e),oT||(oT=!0,ne(97,function(){return o4(),null}))}function o6(){if(null===oL)return!1;var e=oL;if(oL=null,0!=(48&oo))throw Error(d(331));var t=oo;oo|=32;var r=oC;oC=[];for(var i=0;i<r.length;i+=2){var n=r[i],a=r[i+1],o=n.destroy;if(n.destroy=void 0,"function"==typeof o)try{o()}catch(e){if(null===a)throw Error(d(330));o9(a,e)}}for(i=0,r=oR,oR=[];i<r.length;i+=2){n=r[i],a=r[i+1];try{var s=n.create;n.destroy=s()}catch(e){if(null===a)throw Error(d(330));o9(a,e)}}for(s=e.current.firstEffect;null!==s;)e=s.nextEffect,s.nextEffect=null,8&s.flags&&(s.sibling=null,s.stateNode=null),s=e;return oo=t,nt(),!0}function o8(e,t,r){t=a1(e,t=aQ(r,t),1),ny(e,t),t=oz(),null!==(e=oG(e,1))&&(tP(e,1,t),oV(e,t))}function o9(e,t){if(3===e.tag)o8(e,e,t);else for(var r=e.return;null!==r;){if(3===r.tag){o8(r,e,t);break}if(1===r.tag){var i=r.stateNode;if("function"==typeof r.type.getDerivedStateFromError||"function"==typeof i.componentDidCatch&&(null===oS||!oS.has(i))){var n=a2(r,e=aQ(t,e),1);if(ny(r,n),n=oz(),null!==(r=oG(r,1)))tP(r,1,n),oV(r,n);else if("function"==typeof i.componentDidCatch&&(null===oS||!oS.has(i)))try{i.componentDidCatch(t,e)}catch(e){}break}}r=r.return}}function o7(e,t,r){var i=e.pingCache;null!==i&&i.delete(t),t=oz(),e.pingedLanes|=e.suspendedLanes&r,os===e&&(ou&r)===r&&(4===od||3===od&&(0x3c00000&ou)===ou&&500>i6()-ox?oK(e,0):ov|=r),oV(e,t)}function se(e,t){var r,i=e.stateNode;null!==i&&i.delete(t),0==(t=0)&&(0==(2&(t=e.mode))?t=1:0==(4&t)?t=99===i8()?1:2:(0===ok&&(ok=of),0==(t=(r=0x3c00000&~ok)&-r)&&(t=4194304))),i=oz(),null!==(e=oG(e,t))&&(tP(e,t,i),oV(e,i))}function st(e,t,r,i){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.flags=0,this.lastEffect=this.firstEffect=this.nextEffect=null,this.childLanes=this.lanes=0,this.alternate=null}function sr(e,t,r,i){return new st(e,t,r,i)}function si(e){return!(!(e=e.prototype)||!e.isReactComponent)}function sn(e,t){var r=e.alternate;return null===r?((r=sr(e.tag,t,e.key,e.mode)).elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.nextEffect=null,r.firstEffect=null,r.lastEffect=null),r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=null===t?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function sa(e,t,r,i,n,a){var o=2;if(i=e,"function"==typeof e)si(e)&&(o=1);else if("string"==typeof e)o=5;else e:switch(e){case C:return so(r.children,n,a,t);case G:o=8,n|=16;break;case P:o=8,n|=1;break;case N:return(e=sr(12,r,t,8|n)).elementType=N,e.type=N,e.lanes=a,e;case O:return(e=sr(13,r,t,n)).type=O,e.elementType=O,e.lanes=a,e;case F:return(e=sr(19,r,t,n)).elementType=F,e.lanes=a,e;case V:return ss(r,n,a,t);case W:return(e=sr(24,r,t,n)).elementType=W,e.lanes=a,e;default:if("object"==typeof e&&null!==e)switch(e.$$typeof){case D:o=10;break e;case I:o=9;break e;case k:o=11;break e;case U:o=14;break e;case z:o=16,i=null;break e;case B:o=22;break e}throw Error(d(130,null==e?e:typeof e,""))}return(t=sr(o,r,t,n)).elementType=e,t.type=i,t.lanes=a,t}function so(e,t,r,i){return(e=sr(7,e,i,t)).lanes=r,e}function ss(e,t,r,i){return(e=sr(23,e,i,t)).elementType=V,e.lanes=r,e}function sl(e,t,r){return(e=sr(6,e,null,t)).lanes=r,e}function su(e,t,r){return(t=sr(4,null!==e.children?e.children:[],e.key,t)).lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function sc(e,t,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.pendingContext=this.context=null,this.hydrate=r,this.callbackNode=null,this.callbackPriority=0,this.eventTimes=tC(0),this.expirationTimes=tC(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=tC(0),this.mutableSourceEagerHydrationData=null}function sh(e,t,r,i){var n=t.current,a=oz(),o=oB(n);e:if(r){r=r._reactInternals;t:{if(eQ(r)!==r||1!==r.tag)throw Error(d(170));var s=r;do{switch(s.tag){case 3:s=s.stateNode.context;break t;case 1:if(iI(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break t}}s=s.return}while(null!==s);throw Error(d(171))}if(1===r.tag){var l=r.type;if(iI(l)){r=iF(r,l,s);break e}}r=s}else r=iR;return null===t.context?t.context=r:t.pendingContext=r,(t=nv(a,o)).payload={element:e},null!==(i=void 0===i?null:i)&&(t.callback=i),ny(n,t),oH(n,o,a),o}function sd(e){return(e=e.current).child?(e.child.tag,e.child.stateNode):null}function sp(e,t){if(null!==(e=e.memoizedState)&&null!==e.dehydrated){var r=e.retryLane;e.retryLane=0!==r&&r<t?r:t}}function sf(e,t){sp(e,t),(e=e.alternate)&&sp(e,t)}function sm(e,t,r){var i=null!=r&&null!=r.hydrationOptions&&r.hydrationOptions.mutableSources||null;if(r=new sc(e,t,null!=r&&!0===r.hydrate),t=sr(3,null,null,2===t?7:3*(1===t)),r.current=t,t.stateNode=r,nm(t),e[iv]=r.current,r3(8===e.nodeType?e.parentNode:e),i)for(e=0;e<i.length;e++){var n=(t=i[e])._getVersion;n=n(t._source),null==r.mutableSourceEagerHydrationData?r.mutableSourceEagerHydrationData=[t,n]:r.mutableSourceEagerHydrationData.push(t,n)}this._internalRoot=r}function sg(e){return!(!e||1!==e.nodeType&&9!==e.nodeType&&11!==e.nodeType&&(8!==e.nodeType||" react-mount-point-unstable "!==e.nodeValue))}l=function(e,t,r){var i=t.lanes;if(null!==e)if(e.memoizedProps!==t.pendingProps||iP.current)aD=!0;else if(0!=(r&i))aD=0!=(16384&e.flags);else{switch(aD=!1,t.tag){case 3:aV(t),n0();break;case 5:nG(t);break;case 1:iI(t.type)&&iU(t);break;case 4:nB(t,t.stateNode.containerInfo);break;case 10:i=t.memoizedProps.value;var n=t.type._context;iA(na,n._currentValue),n._currentValue=i;break;case 13:if(null!==t.memoizedState){if(0!=(r&t.child.childLanes))return aj(e,t,r);return iA(nW,1&nW.current),null!==(t=aK(e,t,r))?t.sibling:null}iA(nW,1&nW.current);break;case 19:if(i=0!=(r&t.childLanes),0!=(64&e.flags)){if(i)return aZ(e,t,r);t.flags|=64}if(null!==(n=t.memoizedState)&&(n.rendering=null,n.tail=null,n.lastEffect=null),iA(nW,nW.current),!i)return null;break;case 23:case 24:return t.lanes=0,aU(e,t,r)}return aK(e,t,r)}else aD=!1;switch(t.lanes=0,t.tag){case 2:if(i=t.type,null!==e&&(e.alternate=null,t.alternate=null,t.flags|=2),e=t.pendingProps,n=iD(t,iC.current),nd(t,r),n=ai(null,t,i,e,n,r),t.flags|=1,"object"==typeof n&&null!==n&&"function"==typeof n.render&&void 0===n.$$typeof){if(t.tag=1,t.memoizedState=null,t.updateQueue=null,iI(i)){var a=!0;iU(t)}else a=!1;t.memoizedState=null!==n.state&&void 0!==n.state?n.state:null,nm(t);var o=i.getDerivedStateFromProps;"function"==typeof o&&nM(t,i,o,e),n.updater=nE,t.stateNode=n,n._reactInternals=t,nA(t,i,e,r),t=aG(null,t,i,!0,a,r)}else t.tag=0,aI(null,t,n,r),t=t.child;return t;case 16:n=t.elementType;e:{switch(null!==e&&(e.alternate=null,t.alternate=null,t.flags|=2),e=t.pendingProps,n=(a=n._init)(n._payload),t.type=n,a=t.tag=function(e){if("function"==typeof e)return+!!si(e);if(null!=e){if((e=e.$$typeof)===k)return 11;if(e===U)return 14}return 2}(n),e=nn(n,e),a){case 0:t=aB(null,t,n,e,r);break e;case 1:t=aH(null,t,n,e,r);break e;case 11:t=ak(null,t,n,e,r);break e;case 14:t=aO(null,t,n,nn(n.type,e),i,r);break e}throw Error(d(306,n,""))}return t;case 0:return i=t.type,n=t.pendingProps,n=t.elementType===i?n:nn(i,n),aB(e,t,i,n,r);case 1:return i=t.type,n=t.pendingProps,n=t.elementType===i?n:nn(i,n),aH(e,t,i,n,r);case 3:if(aV(t),i=t.updateQueue,null===e||null===i)throw Error(d(282));if(i=t.pendingProps,n=null!==(n=t.memoizedState)?n.element:null,ng(e,t),nb(t,i,null,r),(i=t.memoizedState.element)===n)n0(),t=aK(e,t,r);else{if((a=(n=t.stateNode).hydrate)&&(nX=ic(t.stateNode.containerInfo.firstChild),nq=t,a=nY=!0),a){if(null!=(e=n.mutableSourceEagerHydrationData))for(n=0;n<e.length;n+=2)(a=e[n])._workInProgressVersionPrimary=e[n+1],n1.push(a);for(r=nI(t,null,i,r),t.child=r;r;)r.flags=-3&r.flags|1024,r=r.sibling}else aI(e,t,i,r),n0();t=t.child}return t;case 5:return nG(t),null===e&&n$(t),i=t.type,n=t.pendingProps,a=null!==e?e.memoizedProps:null,o=n.children,io(i,n)?o=null:null!==a&&io(i,a)&&(t.flags|=16),az(e,t),aI(e,t,o,r),t.child;case 6:return null===e&&n$(t),null;case 13:return aj(e,t,r);case 4:return nB(t,t.stateNode.containerInfo),i=t.pendingProps,null===e?t.child=nD(t,null,i,r):aI(e,t,i,r),t.child;case 11:return i=t.type,n=t.pendingProps,n=t.elementType===i?n:nn(i,n),ak(e,t,i,n,r);case 7:return aI(e,t,t.pendingProps,r),t.child;case 8:case 12:return aI(e,t,t.pendingProps.children,r),t.child;case 10:e:{i=t.type._context,n=t.pendingProps,o=t.memoizedProps,a=n.value;var s=t.type._context;if(iA(na,s._currentValue),s._currentValue=a,null!==o)if(0==(a=rO(s=o.value,a)?0:("function"==typeof i._calculateChangedBits?i._calculateChangedBits(s,a):0x3fffffff)|0)){if(o.children===n.children&&!iP.current){t=aK(e,t,r);break e}}else for(null!==(s=t.child)&&(s.return=t);null!==s;){var l=s.dependencies;if(null!==l){o=s.child;for(var u=l.firstContext;null!==u;){if(u.context===i&&0!=(u.observedBits&a)){1===s.tag&&((u=nv(-1,r&-r)).tag=2,ny(s,u)),s.lanes|=r,null!==(u=s.alternate)&&(u.lanes|=r),nh(s.return,r),l.lanes|=r;break}u=u.next}}else o=10===s.tag&&s.type===t.type?null:s.child;if(null!==o)o.return=s;else for(o=s;null!==o;){if(o===t){o=null;break}if(null!==(s=o.sibling)){s.return=o.return,o=s;break}o=o.return}s=o}aI(e,t,n.children,r),t=t.child}return t;case 9:return n=t.type,i=(a=t.pendingProps).children,nd(t,r),i=i(n=np(n,a.unstable_observedBits)),t.flags|=1,aI(e,t,i,r),t.child;case 14:return a=nn(n=t.type,t.pendingProps),a=nn(n.type,a),aO(e,t,n,a,i,r);case 15:return aF(e,t,t.type,t.pendingProps,i,r);case 17:return i=t.type,n=t.pendingProps,n=t.elementType===i?n:nn(i,n),null!==e&&(e.alternate=null,t.alternate=null,t.flags|=2),t.tag=1,iI(i)?(e=!0,iU(t)):e=!1,nd(t,r),nT(t,i,n),nA(t,i,n,r),aG(null,t,i,!0,e,r);case 19:return aZ(e,t,r);case 23:case 24:return aU(e,t,r)}throw Error(d(156,t.tag))},sm.prototype.render=function(e){sh(e,this._internalRoot,null,null)},sm.prototype.unmount=function(){var e=this._internalRoot,t=e.containerInfo;sh(null,e,null,function(){t[iv]=null})};e2=function(e){13===e.tag&&(oH(e,4,oz()),sf(e,4))},e3=function(e){13===e.tag&&(oH(e,0x4000000,oz()),sf(e,0x4000000))},e4=function(e){if(13===e.tag){var t=oz(),r=oB(e);oH(e,r,t),sf(e,r)}},e5=function(e,t){return t()},eP=function(e,t,r){switch(t){case"input":if(eo(e,r),t=r.name,"radio"===r.type&&null!=t){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var i=r[t];if(i!==e&&i.form===e.form){var n=i_(i);if(!n)throw Error(d(90));et(i),eo(i,n)}}}break;case"textarea":ep(e,r);break;case"select":null!=(t=r.value)&&ec(e,!!r.multiple,t,!1)}},ek=oX,eO=function(e,t,r,i,n){var a=oo;oo|=4;try{return i7(98,e.bind(null,t,r,i,n))}finally{0===(oo=a)&&(ow(),nt())}},eF=function(){0==(49&oo)&&(function(){if(null!==oP){var e=oP;oP=null,e.forEach(function(e){e.expiredLanes|=24&e.pendingLanes,oV(e,i6())})}nt()}(),o4())},eU=function(e,t){var r=oo;oo|=2;try{return e(t)}finally{0===(oo=r)&&(ow(),nt())}};var sv={findFiberByHostInstance:ix,bundleType:0,version:"17.0.2",rendererPackageName:"react-dom"},sy={bundleType:sv.bundleType,version:sv.version,rendererPackageName:sv.rendererPackageName,rendererConfig:sv.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:L.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return null===(e=function(e){if(!(e=function(e){var t=e.alternate;if(!t){if(null===(t=eQ(e)))throw Error(d(188));return t!==e?null:e}for(var r=e,i=t;;){var n=r.return;if(null===n)break;var a=n.alternate;if(null===a){if(null!==(i=n.return)){r=i;continue}break}if(n.child===a.child){for(a=n.child;a;){if(a===r)return e0(n),e;if(a===i)return e0(n),t;a=a.sibling}throw Error(d(188))}if(r.return!==i.return)r=n,i=a;else{for(var o=!1,s=n.child;s;){if(s===r){o=!0,r=n,i=a;break}if(s===i){o=!0,i=n,r=a;break}s=s.sibling}if(!o){for(s=a.child;s;){if(s===r){o=!0,r=a,i=n;break}if(s===i){o=!0,i=a,r=n;break}s=s.sibling}if(!o)throw Error(d(189))}}if(r.alternate!==i)throw Error(d(190))}if(3!==r.tag)throw Error(d(188));return r.stateNode.current===r?e:t}(e)))return null;for(var t=e;;){if(5===t.tag||6===t.tag)return t;if(t.child)t.child.return=t,t=t.child;else{if(t===e)break;for(;!t.sibling;){if(!t.return||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}}return null}(e))?null:e.stateNode},findFiberByHostInstance:sv.findFiberByHostInstance||function(){return null},findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null};if("undefined"!=typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var sx=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sx.isDisabled&&sx.supportsFiber)try{iB=sx.inject(sy),iH=sx}catch(e){}}t.render=function(e,t,r){if(!sg(t))throw Error(d(200));return function(e,t,r,i,n){var a=r._reactRootContainer;if(a){var o=a._internalRoot;if("function"==typeof n){var s=n;n=function(){var e=sd(o);s.call(e)}}sh(t,o,null,n)}else{if(o=(a=r._reactRootContainer=function(e,t){if(t||(t=!(!(t=e?9===e.nodeType?e.documentElement:e.firstChild:null)||1!==t.nodeType||!t.hasAttribute("data-reactroot"))),!t)for(var r;r=e.lastChild;)e.removeChild(r);return new sm(e,0,t?{hydrate:!0}:void 0)}(r,i))._internalRoot,"function"==typeof n){var l=n;n=function(){var e=sd(o);l.call(e)}}!function(e,t){var r=oo;oo&=-2,oo|=8;try{return e(void 0)}finally{0===(oo=r)&&(ow(),nt())}}(function(){sh(t,o,null,n)})}return sd(o)}(null,e,t,!1,r)},t.unstable_batchedUpdates=oX},961(e,t,r){"use strict";!function e(){if("undefined"!=typeof __REACT_DEVTOOLS_GLOBAL_HOOK__&&"function"==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(e){console.error(e)}}(),e.exports=r(551)},20(e,t,r){"use strict";r(228);var i=r(540),n=60103;if(t.Fragment=60107,"function"==typeof Symbol&&Symbol.for){var a=Symbol.for;n=a("react.element"),t.Fragment=a("react.fragment")}var o=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,s=Object.prototype.hasOwnProperty,l={key:!0,ref:!0,__self:!0,__source:!0};function u(e,t,r){var i,a={},u=null,c=null;for(i in void 0!==r&&(u=""+r),void 0!==t.key&&(u=""+t.key),void 0!==t.ref&&(c=t.ref),t)s.call(t,i)&&!l.hasOwnProperty(i)&&(a[i]=t[i]);if(e&&e.defaultProps)for(i in t=e.defaultProps)void 0===a[i]&&(a[i]=t[i]);return{$$typeof:n,type:e,key:u,ref:c,props:a,_owner:o.current}}t.jsx=u,t.jsxs=u},287(e,t,r){"use strict";var i=r(228),n=60103,a=60106;t.Fragment=60107,t.StrictMode=60108,t.Profiler=60114;var o=60109,s=60110,l=60112;t.Suspense=60113;var u=60115,c=60116;if("function"==typeof Symbol&&Symbol.for){var h=Symbol.for;n=h("react.element"),a=h("react.portal"),t.Fragment=h("react.fragment"),t.StrictMode=h("react.strict_mode"),t.Profiler=h("react.profiler"),o=h("react.provider"),s=h("react.context"),l=h("react.forward_ref"),t.Suspense=h("react.suspense"),u=h("react.memo"),c=h("react.lazy")}var d="function"==typeof Symbol&&Symbol.iterator;function p(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var f={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m={};function g(e,t,r){this.props=e,this.context=t,this.refs=m,this.updater=r||f}function v(){}function y(e,t,r){this.props=e,this.context=t,this.refs=m,this.updater=r||f}g.prototype.isReactComponent={},g.prototype.setState=function(e,t){if("object"!=typeof e&&"function"!=typeof e&&null!=e)throw Error(p(85));this.updater.enqueueSetState(this,e,t,"setState")},g.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")},v.prototype=g.prototype;var x=y.prototype=new v;x.constructor=y,i(x,g.prototype),x.isPureReactComponent=!0;var b={current:null},w=Object.prototype.hasOwnProperty,_={key:!0,ref:!0,__self:!0,__source:!0};function M(e,t,r){var i,a={},o=null,s=null;if(null!=t)for(i in void 0!==t.ref&&(s=t.ref),void 0!==t.key&&(o=""+t.key),t)w.call(t,i)&&!_.hasOwnProperty(i)&&(a[i]=t[i]);var l=arguments.length-2;if(1===l)a.children=r;else if(1<l){for(var u=Array(l),c=0;c<l;c++)u[c]=arguments[c+2];a.children=u}if(e&&e.defaultProps)for(i in l=e.defaultProps)void 0===a[i]&&(a[i]=l[i]);return{$$typeof:n,type:e,key:o,ref:s,props:a,_owner:b.current}}function E(e){return"object"==typeof e&&null!==e&&e.$$typeof===n}var S=/\/+/g;function T(e,t){var r,i;return"object"==typeof e&&null!==e&&null!=e.key?(r=""+e.key,i={"=":"=0",":":"=2"},"$"+r.replace(/[=:]/g,function(e){return i[e]})):t.toString(36)}function L(e,t,r){if(null==e)return e;var i=[],o=0;return!function e(t,r,i,o,s){var l,u,c,h=typeof t;("undefined"===h||"boolean"===h)&&(t=null);var f=!1;if(null===t)f=!0;else switch(h){case"string":case"number":f=!0;break;case"object":switch(t.$$typeof){case n:case a:f=!0}}if(f)return s=s(f=t),t=""===o?"."+T(f,0):o,Array.isArray(s)?(i="",null!=t&&(i=t.replace(S,"$&/")+"/"),e(s,r,i,"",function(e){return e})):null!=s&&(E(s)&&(l=s,u=i+(!s.key||f&&f.key===s.key?"":(""+s.key).replace(S,"$&/")+"/")+t,s={$$typeof:n,type:l.type,key:u,ref:l.ref,props:l.props,_owner:l._owner}),r.push(s)),1;if(f=0,o=""===o?".":o+":",Array.isArray(t))for(var m=0;m<t.length;m++){var g=o+T(h=t[m],m);f+=e(h,r,i,g,s)}else if("function"==typeof(g=null===(c=t)||"object"!=typeof c?null:"function"==typeof(c=d&&c[d]||c["@@iterator"])?c:null))for(t=g.call(t),m=0;!(h=t.next()).done;)g=o+T(h=h.value,m++),f+=e(h,r,i,g,s);else if("object"===h)throw Error(p(31,"[object Object]"==(r=""+t)?"object with keys {"+Object.keys(t).join(", ")+"}":r));return f}(e,i,"","",function(e){return t.call(r,e,o++)}),i}function A(e){if(-1===e._status){var t=e._result;t=t(),e._status=0,e._result=t,t.then(function(t){0===e._status&&(t=t.default,e._status=1,e._result=t)},function(t){0===e._status&&(e._status=2,e._result=t)})}if(1===e._status)return e._result;throw e._result}var R={current:null};function C(){var e=R.current;if(null===e)throw Error(p(321));return e}t.Children={map:L,forEach:function(e,t,r){L(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return L(e,function(){t++}),t},toArray:function(e){return L(e,function(e){return e})||[]},only:function(e){if(!E(e))throw Error(p(143));return e}},t.Component=g,t.PureComponent=y,t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED={ReactCurrentDispatcher:R,ReactCurrentBatchConfig:{transition:0},ReactCurrentOwner:b,IsSomeRendererActing:{current:!1},assign:i},t.cloneElement=function(e,t,r){if(null==e)throw Error(p(267,e));var a=i({},e.props),o=e.key,s=e.ref,l=e._owner;if(null!=t){if(void 0!==t.ref&&(s=t.ref,l=b.current),void 0!==t.key&&(o=""+t.key),e.type&&e.type.defaultProps)var u=e.type.defaultProps;for(c in t)w.call(t,c)&&!_.hasOwnProperty(c)&&(a[c]=void 0===t[c]&&void 0!==u?u[c]:t[c])}var c=arguments.length-2;if(1===c)a.children=r;else if(1<c){u=Array(c);for(var h=0;h<c;h++)u[h]=arguments[h+2];a.children=u}return{$$typeof:n,type:e.type,key:o,ref:s,props:a,_owner:l}},t.createContext=function(e,t){return void 0===t&&(t=null),(e={$$typeof:s,_calculateChangedBits:t,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null}).Provider={$$typeof:o,_context:e},e.Consumer=e},t.createElement=M,t.createFactory=function(e){var t=M.bind(null,e);return t.type=e,t},t.createRef=function(){return{current:null}},t.forwardRef=function(e){return{$$typeof:l,render:e}},t.isValidElement=E,t.lazy=function(e){return{$$typeof:c,_payload:{_status:-1,_result:e},_init:A}},t.memo=function(e,t){return{$$typeof:u,type:e,compare:void 0===t?null:t}},t.useCallback=function(e,t){return C().useCallback(e,t)},t.useContext=function(e,t){return C().useContext(e,t)},t.useDebugValue=function(){},t.useEffect=function(e,t){return C().useEffect(e,t)},t.useImperativeHandle=function(e,t,r){return C().useImperativeHandle(e,t,r)},t.useLayoutEffect=function(e,t){return C().useLayoutEffect(e,t)},t.useMemo=function(e,t){return C().useMemo(e,t)},t.useReducer=function(e,t,r){return C().useReducer(e,t,r)},t.useRef=function(e){return C().useRef(e)},t.useState=function(e){return C().useState(e)},t.version="17.0.2"},540(e,t,r){"use strict";e.exports=r(287)},848(e,t,r){"use strict";e.exports=r(20)},463(e,t){"use strict";if("object"==typeof performance&&"function"==typeof performance.now){var r,i,n,a,o=performance;t.unstable_now=function(){return o.now()}}else{var s=Date,l=s.now();t.unstable_now=function(){return s.now()-l}}if("undefined"==typeof window||"function"!=typeof MessageChannel){var u=null,c=null,h=function(){if(null!==u)try{var e=t.unstable_now();u(!0,e),u=null}catch(e){throw setTimeout(h,0),e}};r=function(e){null!==u?setTimeout(r,0,e):(u=e,setTimeout(h,0))},i=function(e,t){c=setTimeout(e,t)},n=function(){clearTimeout(c)},t.unstable_shouldYield=function(){return!1},a=t.unstable_forceFrameRate=function(){}}else{var d=window.setTimeout,p=window.clearTimeout;if("undefined"!=typeof console){var f=window.cancelAnimationFrame;"function"!=typeof window.requestAnimationFrame&&console.error("This browser doesn't support requestAnimationFrame. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"),"function"!=typeof f&&console.error("This browser doesn't support cancelAnimationFrame. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills")}var m=!1,g=null,v=-1,y=5,x=0;t.unstable_shouldYield=function(){return t.unstable_now()>=x},a=function(){},t.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):y=0<e?Math.floor(1e3/e):5};var b=new MessageChannel,w=b.port2;b.port1.onmessage=function(){if(null!==g){var e=t.unstable_now();x=e+y;try{g(!0,e)?w.postMessage(null):(m=!1,g=null)}catch(e){throw w.postMessage(null),e}}else m=!1},r=function(e){g=e,m||(m=!0,w.postMessage(null))},i=function(e,r){v=d(function(){e(t.unstable_now())},r)},n=function(){p(v),v=-1}}function _(e,t){var r=e.length;for(e.push(t);;){var i=r-1>>>1,n=e[i];if(void 0!==n&&0<S(n,t))e[i]=t,e[r]=n,r=i;else break}}function M(e){return void 0===(e=e[0])?null:e}function E(e){var t=e[0];if(void 0!==t){var r=e.pop();if(r!==t){e[0]=r;for(var i=0,n=e.length;i<n;){var a=2*(i+1)-1,o=e[a],s=a+1,l=e[s];if(void 0!==o&&0>S(o,r))void 0!==l&&0>S(l,o)?(e[i]=l,e[s]=r,i=s):(e[i]=o,e[a]=r,i=a);else if(void 0!==l&&0>S(l,r))e[i]=l,e[s]=r,i=s;else break}}return t}return null}function S(e,t){var r=e.sortIndex-t.sortIndex;return 0!==r?r:e.id-t.id}var T=[],L=[],A=1,R=null,C=3,P=!1,N=!1,D=!1;function I(e){for(var t=M(L);null!==t;){if(null===t.callback)E(L);else if(t.startTime<=e)E(L),t.sortIndex=t.expirationTime,_(T,t);else break;t=M(L)}}function k(e){if(D=!1,I(e),!N)if(null!==M(T))N=!0,r(O);else{var t=M(L);null!==t&&i(k,t.startTime-e)}}function O(e,r){N=!1,D&&(D=!1,n()),P=!0;var a=C;try{for(I(r),R=M(T);null!==R&&(!(R.expirationTime>r)||e&&!t.unstable_shouldYield());){var o=R.callback;if("function"==typeof o){R.callback=null,C=R.priorityLevel;var s=o(R.expirationTime<=r);r=t.unstable_now(),"function"==typeof s?R.callback=s:R===M(T)&&E(T),I(r)}else E(T);R=M(T)}if(null!==R)var l=!0;else{var u=M(L);null!==u&&i(k,u.startTime-r),l=!1}return l}finally{R=null,C=a,P=!1}}var F=a;t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(e){e.callback=null},t.unstable_continueExecution=function(){N||P||(N=!0,r(O))},t.unstable_getCurrentPriorityLevel=function(){return C},t.unstable_getFirstCallbackNode=function(){return M(T)},t.unstable_next=function(e){switch(C){case 1:case 2:case 3:var t=3;break;default:t=C}var r=C;C=t;try{return e()}finally{C=r}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=F,t.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var r=C;C=e;try{return t()}finally{C=r}},t.unstable_scheduleCallback=function(e,a,o){var s=t.unstable_now();switch(o="object"==typeof o&&null!==o&&"number"==typeof(o=o.delay)&&0<o?s+o:s,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=0x3fffffff;break;case 4:l=1e4;break;default:l=5e3}return l=o+l,e={id:A++,callback:a,priorityLevel:e,startTime:o,expirationTime:l,sortIndex:-1},o>s?(e.sortIndex=o,_(L,e),null===M(T)&&e===M(L)&&(D?n():D=!0,i(k,o-s))):(e.sortIndex=l,_(T,e),N||P||(N=!0,r(O))),e},t.unstable_wrapCallback=function(e){var t=C;return function(){var r=C;C=t;try{return e.apply(this,arguments)}finally{C=r}}}},982(e,t,r){"use strict";e.exports=r(463)},72(e,t,r){"use strict";var i,n,a,o=(n={},function(e){if(void 0===n[e]){var t=document.querySelector(e);if(window.HTMLIFrameElement&&t instanceof window.HTMLIFrameElement)try{t=t.contentDocument.head}catch(e){t=null}n[e]=t}return n[e]}),s=[];function l(e){for(var t=-1,r=0;r<s.length;r++)if(s[r].identifier===e){t=r;break}return t}function u(e,t){for(var r={},i=[],n=0;n<e.length;n++){var a=e[n],o=t.base?a[0]+t.base:a[0],u=r[o]||0,h="".concat(o," ").concat(u);r[o]=u+1;var g=l(h),v={css:a[1],media:a[2],sourceMap:a[3]};-1!==g?(s[g].references++,s[g].updater(v)):s.push({identifier:h,updater:function(e,t){if(t.singleton){var r,i,n,a=m++;i=d.bind(null,r=f||(f=c(t)),a,!1),n=d.bind(null,r,a,!0)}else i=p.bind(null,r=c(t),t),n=function(){var e;null===(e=r).parentNode||e.parentNode.removeChild(e)};return i(e),function(t){t?(t.css!==e.css||t.media!==e.media||t.sourceMap!==e.sourceMap)&&i(e=t):n()}}(v,t),references:1}),i.push(h)}return i}function c(e){var t=document.createElement("style"),i=e.attributes||{};if(void 0===i.nonce){var n=r.nc;n&&(i.nonce=n)}if(Object.keys(i).forEach(function(e){t.setAttribute(e,i[e])}),"function"==typeof e.insert)e.insert(t);else{var a=o(e.insert||"head");if(!a)throw Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");a.appendChild(t)}return t}var h=(a=[],function(e,t){return a[e]=t,a.filter(Boolean).join("\n")});function d(e,t,r,i){var n=r?"":i.media?"@media ".concat(i.media," {").concat(i.css,"}"):i.css;if(e.styleSheet)e.styleSheet.cssText=h(t,n);else{var a=document.createTextNode(n),o=e.childNodes;o[t]&&e.removeChild(o[t]),o.length?e.insertBefore(a,o[t]):e.appendChild(a)}}function p(e,t,r){var i=r.css,n=r.media,a=r.sourceMap;if(n?e.setAttribute("media",n):e.removeAttribute("media"),a&&"undefined"!=typeof btoa&&(i+="\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(a))))," */")),e.styleSheet)e.styleSheet.cssText=i;else{for(;e.firstChild;)e.removeChild(e.firstChild);e.appendChild(document.createTextNode(i))}}var f=null,m=0;e.exports=function(e,t){(t=t||{}).singleton||"boolean"==typeof t.singleton||(t.singleton=(void 0===i&&(i=!!(window&&document&&document.all&&!window.atob)),i));var r=u(e=e||[],t);return function(e){if(e=e||[],"[object Array]"===Object.prototype.toString.call(e)){for(var i=0;i<r.length;i++){var n=l(r[i]);s[n].references--}for(var a=u(e,t),o=0;o<r.length;o++){var c=l(r[o]);0===s[c].references&&(s[c].updater(),s.splice(c,1))}r=a}}}},957(e){"use strict";e.exports=function(e,t,r,i){var n,a=self||window;try{try{try{n=new a.Blob([e])}catch(t){(n=new(a.BlobBuilder||a.WebKitBlobBuilder||a.MozBlobBuilder||a.MSBlobBuilder)).append(e),n=n.getBlob()}var o=a.URL||a.webkitURL,s=o.createObjectURL(n),l=new a[t](s,r);return o.revokeObjectURL(s),l}catch(i){return new a[t]("data:application/javascript,".concat(encodeURIComponent(e)),r)}}catch(e){if(!i)throw Error("Inline worker is not supported");return new a[t](i,r)}}},99(e){e.exports='<svg width="282.977" height="80.224" viewBox="0 0 265.29 75.212" xmlns="http://www.w3.org/2000/svg"><path d="M39.495 51.313q0 12.06-3.763 17.117-3.763 5.01-9.842 5.01-6.947 0-11.144-6.773v5.892H1.769V1.772h12.977v24.307q4.197-6.82 11.144-6.82 6.079 0 9.842 5.057 3.763 5.056 3.763 17.163zm-12.93-1.763v-6.355q0-7.33-1.543-10.252-1.496-2.922-4.342-2.922-4.342 0-5.934 5.937v20.875q1.64 5.937 5.934 5.937 2.846 0 4.342-2.968 1.544-2.97 1.544-10.252zm57.904-1.67H59.672v5.8q0 4.545 1.448 6.818 1.495 2.273 5.065 2.273 5.162 0 8.25-4.917l9.696 6.402Q77.86 73.44 65.655 73.44q-8.395 0-13.654-5.102-5.258-5.103-5.258-17.118v-9.88q0-12.014 5.258-17.117 5.259-5.15 13.654-5.15 8.345 0 13.556 5.104 5.258 5.102 5.258 17.163zm-12.832-7.978v-1.948q0-4.453-1.448-6.773-1.447-2.365-4.534-2.365t-4.583 2.365q-1.448 2.32-1.448 6.773v1.948zM130.5 72.558h-12.928V38.974q0-5.38-1.544-7.144-1.496-1.809-4.342-1.809-4.824 0-5.982 6.355v36.182h-12.93v-52.51h12.93v6.03q4.245-6.819 11.192-6.819 6.079 0 9.842 4.36 3.763 4.36 3.763 15.355zm44.607 0H162.13v-6.03q-3.715 6.912-10.758 6.912-5.741 0-9.89-4.407-4.1-4.407-4.1-11.087 0-7.886 5.161-12.525 5.162-4.638 15.1-4.638h4.487v-5.66q0-5.38-5.982-5.38-5.79 0-8.635 5.89l-9.311-7.282q6.85-9.278 17.994-9.278 8.829 0 13.846 4.314 5.066 4.314 5.066 12.757zM162.13 56.416v-7.7h-4.487q-3.763 0-5.596 1.994-1.785 1.948-1.785 5.428 0 6.262 5.5 6.262 5.74 0 6.368-5.984zm57.644 7.422q-6.272 9.602-17.947 9.602-8.828 0-14.135-5.52-5.258-5.566-5.258-16.7v-9.88q0-11.132 5.258-16.7 5.307-5.566 14.135-5.566 11.675 0 17.947 9.695l-9.745 6.402q-3.28-5.428-8.201-5.428-3.57 0-5.018 2.552-1.399 2.55-1.399 8.813v10.808q0 5.428 1.4 8.165 1.447 2.736 5.017 2.736 4.438 0 7.284-5.844zm43.749-12.571q0 12.014-5.258 17.117-5.21 5.056-13.556 5.056t-13.604-5.056q-5.259-5.103-5.259-17.117V41.34q0-12.06 5.259-17.163 5.258-5.103 13.604-5.103t13.556 5.103q5.258 5.103 5.258 17.163zm-12.929.139v-9.927q0-7.143-1.399-9.416-1.399-2.32-4.486-2.32-3.088 0-4.535 2.32-1.4 2.273-1.4 9.416v9.927q0 6.772 1.4 9.092 1.447 2.273 4.535 2.273 3.087 0 4.486-2.273 1.4-2.32 1.4-9.092z" fill="#fff" aria-label="benaco"/></svg>'}},t={};function r(i){var n=t[i];if(void 0!==n)return n.exports;var a=t[i]={id:i,exports:{}};return e[i](a,a.exports,r),a.exports}r.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return r.d(t,{a:t}),t},r.d=(e,t)=>{for(var i in t)r.o(t,i)&&!r.o(e,i)&&Object.defineProperty(e,i,{enumerable:!0,get:t[i]})},r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),r.nc=void 0,r.rv=()=>"1.6.8",r.ruid="bundler=rspack@1.6.8",(()=>{"use strict";let e;var t=r(848),i=r(72),n=r.n(i),a=r(155),o={};o.insert="head",o.singleton=!1,n()(a.A,o),a.A.locals;var s=r(540),l=r(961),u=r(99),c=r.n(u);let h=s.memo(function(){return(0,t.jsx)("a",{className:"colmap-review-logo",href:"https://benaco.com/",target:"_blank",rel:"noopener",title:"benaco.com",draggable:!1,children:(0,t.jsx)("img",{src:"data:image/svg+xml;charset=UTF-8,"+c().replace(/#/g,"%23"),alt:"Benaco",draggable:!1})})}),d="https://elastic.fortepan.hu/elasticsearch_index_fortepandrupalmain_hd64t_media/_search",p=new URL(d).origin;function f(e,t){return`https://fortepan.download/file/fortepan-eu/${t}/fortepan_${e}.jpg`}let m=new Map;function g(e){let t=/(?:^|\/)fortepan_(\d+)\.[a-z]+$/i.exec(e);return null!==t?Number(t[1]):null}function v(e){let t=Array.isArray(e)?e[0]:e,r="string"==typeof t?Number(t):t;return"number"==typeof r&&Number.isInteger(r)&&r>0?r:null}async function y(e){let t=new URL(d);if(t.searchParams.set("q",`mid:${e}`),t.searchParams.set("_source","mid,year"),t.searchParams.set("size","20"),t.origin!==p)throw Error("Refusing to fetch a non-Fortepan URL");let r=await fetch(t.toString(),{method:"GET",credentials:"omit",redirect:"error",headers:{Authorization:"Basic cmVhZGVyOnIzYWRtMzEwMjRyZWFk"}});if(!r.ok)throw Error(`Fortepan metadata request failed: HTTP ${r.status}`);let i=await r.json(),n=null;for(let t of i.hits?.hits??[]){let r=t._source;if(void 0===r||v(r.mid)!==e)continue;let i=v(r.year);null!==i&&(null===n||i<n)&&(n=i)}return n}function x(e,t){let[r,i,n,a]=e,o=2*(n*t[2]-a*t[1]),s=2*(a*t[0]-i*t[2]),l=2*(i*t[1]-n*t[0]);return[t[0]+r*o+n*l-a*s,t[1]+r*s+a*o-i*l,t[2]+r*l+i*s-n*o]}function b(e){let t=Math.hypot(e[0],e[1],e[2],e[3]),r=e[0]/t,i=e[1]/t,n=e[2]/t,a=e[3]/t;return[1-2*(n*n+a*a),2*(i*n-r*a),2*(i*a+r*n),2*(i*n+r*a),1-2*(i*i+a*a),2*(n*a-r*i),2*(i*a-r*n),2*(n*a+r*i),1-2*(i*i+n*n)]}function w(e){let[t,r,i,n]=e.rotation,a=x([t,-r,-i,-n],e.translation);return[-a[0],-a[1],-a[2]]}function _(e,t){let[r,i,n,a]=e.rotation;return x([r,-i,-n,-a],t)}function M(e){if(0===e.length)return NaN;let t=Float64Array.from(e).sort(),r=Math.floor(t.length/2);return t.length%2==1?t[r]:(t[r-1]+t[r])/2}let E=1/298.257223563*(2-1/298.257223563);function S(e,t){return[e[0]*t[0]+e[1]*t[1]+e[2]*t[2],e[3]*t[0]+e[4]*t[1]+e[5]*t[2],e[6]*t[0]+e[7]*t[1]+e[8]*t[2]]}function T(e){return[e[0],e[3],e[6],e[1],e[4],e[7],e[2],e[5],e[8]]}let L=[];for(let e=0;e<256;e++)L[e]=(e<16?"0":"")+e.toString(16);let A=1234567,R={DEG2RAD:Math.PI/180,RAD2DEG:180/Math.PI,generateUUID:function(){let e=0xffffffff*Math.random()|0,t=0xffffffff*Math.random()|0,r=0xffffffff*Math.random()|0,i=0xffffffff*Math.random()|0;return(L[255&e]+L[e>>8&255]+L[e>>16&255]+L[e>>24&255]+"-"+L[255&t]+L[t>>8&255]+"-"+L[t>>16&15|64]+L[t>>24&255]+"-"+L[63&r|128]+L[r>>8&255]+"-"+L[r>>16&255]+L[r>>24&255]+L[255&i]+L[i>>8&255]+L[i>>16&255]+L[i>>24&255]).toUpperCase()},clamp:function(e,t,r){return Math.max(t,Math.min(r,e))},euclideanModulo:function(e,t){return(e%t+t)%t},mapLinear:function(e,t,r,i,n){return i+(e-t)*(n-i)/(r-t)},inverseLerp:function(e,t,r){return e!==t?(r-e)/(t-e):0},lerp:function(e,t,r){return(1-r)*e+r*t},damp:function(e,t,r,i){return R.lerp(e,t,1-Math.exp(-r*i))},pingpong:function(e,t=1){return t-Math.abs(R.euclideanModulo(e,2*t)-t)},smoothstep:function(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t))*e*(3-2*e)},smootherstep:function(e,t,r){return e<=t?0:e>=r?1:(e=(e-t)/(r-t))*e*e*(e*(6*e-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){return void 0!==e&&(A=e%0x7fffffff),((A=16807*A%0x7fffffff)-1)/0x7ffffffe},degToRad:function(e){return e*R.DEG2RAD},radToDeg:function(e){return e*R.RAD2DEG},isPowerOfTwo:function(e){return(e&e-1)==0&&0!==e},ceilPowerOfTwo:function(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))},floorPowerOfTwo:function(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))},setQuaternionFromProperEuler:function(e,t,r,i,n){let a=Math.cos,o=Math.sin,s=a(r/2),l=o(r/2),u=a((t+i)/2),c=o((t+i)/2),h=a((t-i)/2),d=o((t-i)/2),p=a((i-t)/2),f=o((i-t)/2);switch(n){case"XYX":e.set(s*c,l*h,l*d,s*u);break;case"YZY":e.set(l*d,s*c,l*h,s*u);break;case"ZXZ":e.set(l*h,l*d,s*c,s*u);break;case"XZX":e.set(s*c,l*f,l*p,s*u);break;case"YXY":e.set(l*p,s*c,l*f,s*u);break;case"ZYZ":e.set(l*f,l*p,s*c,s*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}};class C{constructor(e=0,t=0,r=0,i=1){this._x=e,this._y=t,this._z=r,this._w=i}static slerp(e,t,r,i){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),r.slerpQuaternions(e,t,i)}static slerpFlat(e,t,r,i,n,a,o){let s=r[i+0],l=r[i+1],u=r[i+2],c=r[i+3],h=n[a+0],d=n[a+1],p=n[a+2],f=n[a+3];if(0===o){e[t+0]=s,e[t+1]=l,e[t+2]=u,e[t+3]=c;return}if(1===o){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=f;return}if(c!==f||s!==h||l!==d||u!==p){let e=1-o,t=s*h+l*d+u*p+c*f,r=t>=0?1:-1,i=1-t*t;if(i>Number.EPSILON){let n=Math.sqrt(i),a=Math.atan2(n,t*r);e=Math.sin(e*a)/n,o=Math.sin(o*a)/n}let n=o*r;if(s=s*e+h*n,l=l*e+d*n,u=u*e+p*n,c=c*e+f*n,e===1-o){let e=1/Math.sqrt(s*s+l*l+u*u+c*c);s*=e,l*=e,u*=e,c*=e}}e[t]=s,e[t+1]=l,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,r,i,n,a){let o=r[i],s=r[i+1],l=r[i+2],u=r[i+3],c=n[a],h=n[a+1],d=n[a+2],p=n[a+3];return e[t]=o*p+u*c+s*d-l*h,e[t+1]=s*p+u*h+l*c-o*d,e[t+2]=l*p+u*d+o*h-s*c,e[t+3]=u*p-o*c-s*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){if(!(e&&e.isEuler))throw Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");let r=e._x,i=e._y,n=e._z,a=e._order,o=Math.cos,s=Math.sin,l=o(r/2),u=o(i/2),c=o(n/2),h=s(r/2),d=s(i/2),p=s(n/2);switch(a){case"XYZ":this._x=h*u*c+l*d*p,this._y=l*d*c-h*u*p,this._z=l*u*p+h*d*c,this._w=l*u*c-h*d*p;break;case"YXZ":this._x=h*u*c+l*d*p,this._y=l*d*c-h*u*p,this._z=l*u*p-h*d*c,this._w=l*u*c+h*d*p;break;case"ZXY":this._x=h*u*c-l*d*p,this._y=l*d*c+h*u*p,this._z=l*u*p+h*d*c,this._w=l*u*c-h*d*p;break;case"ZYX":this._x=h*u*c-l*d*p,this._y=l*d*c+h*u*p,this._z=l*u*p-h*d*c,this._w=l*u*c+h*d*p;break;case"YZX":this._x=h*u*c+l*d*p,this._y=l*d*c+h*u*p,this._z=l*u*p-h*d*c,this._w=l*u*c-h*d*p;break;case"XZY":this._x=h*u*c-l*d*p,this._y=l*d*c-h*u*p,this._z=l*u*p+h*d*c,this._w=l*u*c+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return!1!==t&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],n=t[8],a=t[1],o=t[5],s=t[9],l=t[2],u=t[6],c=t[10],h=r+o+c;if(h>0){let e=.5/Math.sqrt(h+1);this._w=.25/e,this._x=(u-s)*e,this._y=(n-l)*e,this._z=(a-i)*e}else if(r>o&&r>c){let e=2*Math.sqrt(1+r-o-c);this._w=(u-s)/e,this._x=.25*e,this._y=(i+a)/e,this._z=(n+l)/e}else if(o>c){let e=2*Math.sqrt(1+o-r-c);this._w=(n-l)/e,this._x=(i+a)/e,this._y=.25*e,this._z=(s+u)/e}else{let e=2*Math.sqrt(1+c-r-o);this._w=(a-i)/e,this._x=(n+l)/e,this._y=(s+u)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=r,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R.clamp(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(0===r)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return 0===e?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e,t){return void 0!==t?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(e,t)):this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,n=e._z,a=e._w,o=t._x,s=t._y,l=t._z,u=t._w;return this._x=r*u+a*o+i*l-n*s,this._y=i*u+a*s+n*o-r*l,this._z=n*u+a*l+r*s-i*o,this._w=a*u-r*o-i*s-n*l,this._onChangeCallback(),this}slerp(e,t){if(0===t)return this;if(1===t)return this.copy(e);let r=this._x,i=this._y,n=this._z,a=this._w,o=a*e._w+r*e._x+i*e._y+n*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=r,this._y=i,this._z=n,this;let s=1-o*o;if(s<=Number.EPSILON){let e=1-t;return this._w=e*a+t*this._w,this._x=e*r+t*this._x,this._y=e*i+t*this._y,this._z=e*n+t*this._z,this.normalize(),this._onChangeCallback(),this}let l=Math.sqrt(s),u=Math.atan2(l,o),c=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*c+this._w*h,this._x=r*c+this._x*h,this._y=i*c+this._y*h,this._z=n*c+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,r){this.copy(e).slerp(t,r)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}C.prototype.isQuaternion=!0;class P{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return void 0===r&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e,t){return void 0!==t?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e,t){return void 0!==t?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e,t){return void 0!==t?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(e,t)):(this.x*=e.x,this.y*=e.y,this.z*=e.z,this)}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return e&&e.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(D.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(D.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,r=this.y,i=this.z,n=e.elements;return this.x=n[0]*t+n[3]*r+n[6]*i,this.y=n[1]*t+n[4]*r+n[7]*i,this.z=n[2]*t+n[5]*r+n[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,n=e.elements,a=1/(n[3]*t+n[7]*r+n[11]*i+n[15]);return this.x=(n[0]*t+n[4]*r+n[8]*i+n[12])*a,this.y=(n[1]*t+n[5]*r+n[9]*i+n[13])*a,this.z=(n[2]*t+n[6]*r+n[10]*i+n[14])*a,this}applyQuaternion(e){let t=this.x,r=this.y,i=this.z,n=e.x,a=e.y,o=e.z,s=e.w,l=s*t+a*i-o*r,u=s*r+o*t-n*i,c=s*i+n*r-a*t,h=-n*t-a*r-o*i;return this.x=l*s+-(h*n)+-(u*o)- -(c*a),this.y=u*s+-(h*a)+-(c*n)- -(l*o),this.z=c*s+-(h*o)+-(l*a)- -(u*n),this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,r=this.y,i=this.z,n=e.elements;return this.x=n[0]*t+n[4]*r+n[8]*i,this.y=n[1]*t+n[5]*r+n[9]*i,this.z=n[2]*t+n[6]*r+n[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e,t){return void 0!==t?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(e,t)):this.crossVectors(this,e)}crossVectors(e,t){let r=e.x,i=e.y,n=e.z,a=t.x,o=t.y,s=t.z;return this.x=i*s-n*o,this.y=n*a-r*s,this.z=r*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(0===t)return this.set(0,0,0);let r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return N.copy(this).projectOnVector(e),this.sub(N)}reflect(e){return this.sub(N.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(0===t)return Math.PI/2;let r=this.dot(e)/t;return Math.acos(R.clamp(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y,i=this.z-e.z;return t*t+r*r+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){let i=Math.sin(t)*e;return this.x=i*Math.sin(r),this.y=Math.cos(t)*e,this.z=i*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t,r){return void 0!==r&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}}P.prototype.isVector3=!0;let N=new P,D=new C;class I{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e,t){return void 0!==t?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this)}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e,t){return void 0!==t?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this)}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,r=this.y,i=e.elements;return this.x=i[0]*t+i[3]*r+i[6],this.y=i[1]*t+i[4]*r+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t,r){return void 0!==r&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let r=Math.cos(t),i=Math.sin(t),n=this.x-e.x,a=this.y-e.y;return this.x=n*r-a*i+e.x,this.y=n*i+a*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}}I.prototype.isVector2=!0;let k=new I;class O{constructor(e=new I(Infinity,Infinity),t=new I(-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=k.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=Infinity,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return void 0===e&&(console.warn("THREE.Box2: .getCenter() target is now required"),e=new I),this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return void 0===e&&(console.warn("THREE.Box2: .getSize() target is now required"),e=new I),this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return!(e.x<this.min.x)&&!(e.x>this.max.x)&&!(e.y<this.min.y)&&!(e.y>this.max.y)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return void 0===t&&(console.warn("THREE.Box2: .getParameter() target is now required"),t=new I),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return!(e.max.x<this.min.x)&&!(e.min.x>this.max.x)&&!(e.max.y<this.min.y)&&!(e.min.y>this.max.y)}clampPoint(e,t){return void 0===t&&(console.warn("THREE.Box2: .clampPoint() target is now required"),t=new I),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return k.copy(e).clamp(this.min,this.max).sub(e).length()}intersect(e){return this.min.max(e.min),this.max.min(e.max),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}O.prototype.isBox2=!0;class F{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(e,t,r,i,n,a,o,s,l,u,c,h,d,p,f,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=r,g[12]=i,g[1]=n,g[5]=a,g[9]=o,g[13]=s,g[2]=l,g[6]=u,g[10]=c,g[14]=h,g[3]=d,g[7]=p,g[11]=f,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new F().fromArray(this.elements)}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){let t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,r=e.elements,i=1/U.setFromMatrixColumn(e,0).length(),n=1/U.setFromMatrixColumn(e,1).length(),a=1/U.setFromMatrixColumn(e,2).length();return t[0]=r[0]*i,t[1]=r[1]*i,t[2]=r[2]*i,t[3]=0,t[4]=r[4]*n,t[5]=r[5]*n,t[6]=r[6]*n,t[7]=0,t[8]=r[8]*a,t[9]=r[9]*a,t[10]=r[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){e&&e.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");let t=this.elements,r=e.x,i=e.y,n=e.z,a=Math.cos(r),o=Math.sin(r),s=Math.cos(i),l=Math.sin(i),u=Math.cos(n),c=Math.sin(n);if("XYZ"===e.order){let e=a*u,r=a*c,i=o*u,n=o*c;t[0]=s*u,t[4]=-s*c,t[8]=l,t[1]=r+i*l,t[5]=e-n*l,t[9]=-o*s,t[2]=n-e*l,t[6]=i+r*l,t[10]=a*s}else if("YXZ"===e.order){let e=s*u,r=s*c,i=l*u,n=l*c;t[0]=e+n*o,t[4]=i*o-r,t[8]=a*l,t[1]=a*c,t[5]=a*u,t[9]=-o,t[2]=r*o-i,t[6]=n+e*o,t[10]=a*s}else if("ZXY"===e.order){let e=s*u,r=s*c,i=l*u,n=l*c;t[0]=e-n*o,t[4]=-a*c,t[8]=i+r*o,t[1]=r+i*o,t[5]=a*u,t[9]=n-e*o,t[2]=-a*l,t[6]=o,t[10]=a*s}else if("ZYX"===e.order){let e=a*u,r=a*c,i=o*u,n=o*c;t[0]=s*u,t[4]=i*l-r,t[8]=e*l+n,t[1]=s*c,t[5]=n*l+e,t[9]=r*l-i,t[2]=-l,t[6]=o*s,t[10]=a*s}else if("YZX"===e.order){let e=a*s,r=a*l,i=o*s,n=o*l;t[0]=s*u,t[4]=n-e*c,t[8]=i*c+r,t[1]=c,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=r*c+i,t[10]=e-n*c}else if("XZY"===e.order){let e=a*s,r=a*l,i=o*s,n=o*l;t[0]=s*u,t[4]=-c,t[8]=l*u,t[1]=e*c+n,t[5]=a*u,t[9]=r*c-i,t[2]=i*c-r,t[6]=o*u,t[10]=n*c+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B,e,H)}lookAt(e,t,r){let i=this.elements;return W.subVectors(e,t),0===W.lengthSq()&&(W.z=1),W.normalize(),G.crossVectors(r,W),0===G.lengthSq()&&(1===Math.abs(r.z)?W.x+=1e-4:W.z+=1e-4,W.normalize(),G.crossVectors(r,W)),G.normalize(),V.crossVectors(W,G),i[0]=G.x,i[4]=V.x,i[8]=W.x,i[1]=G.y,i[5]=V.y,i[9]=W.y,i[2]=G.z,i[6]=V.z,i[10]=W.z,this}multiply(e,t){return void 0!==t?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(e,t)):this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,i=t.elements,n=this.elements,a=r[0],o=r[4],s=r[8],l=r[12],u=r[1],c=r[5],h=r[9],d=r[13],p=r[2],f=r[6],m=r[10],g=r[14],v=r[3],y=r[7],x=r[11],b=r[15],w=i[0],_=i[4],M=i[8],E=i[12],S=i[1],T=i[5],L=i[9],A=i[13],R=i[2],C=i[6],P=i[10],N=i[14],D=i[3],I=i[7],k=i[11],O=i[15];return n[0]=a*w+o*S+s*R+l*D,n[4]=a*_+o*T+s*C+l*I,n[8]=a*M+o*L+s*P+l*k,n[12]=a*E+o*A+s*N+l*O,n[1]=u*w+c*S+h*R+d*D,n[5]=u*_+c*T+h*C+d*I,n[9]=u*M+c*L+h*P+d*k,n[13]=u*E+c*A+h*N+d*O,n[2]=p*w+f*S+m*R+g*D,n[6]=p*_+f*T+m*C+g*I,n[10]=p*M+f*L+m*P+g*k,n[14]=p*E+f*A+m*N+g*O,n[3]=v*w+y*S+x*R+b*D,n[7]=v*_+y*T+x*C+b*I,n[11]=v*M+y*L+x*P+b*k,n[15]=v*E+y*A+x*N+b*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[4],i=e[8],n=e[12],a=e[1],o=e[5],s=e[9],l=e[13],u=e[2],c=e[6],h=e[10],d=e[14];return e[3]*(n*s*c-i*l*c-n*o*h+r*l*h+i*o*d-r*s*d)+e[7]*(t*s*d-t*l*h+n*a*h-i*a*d+i*l*u-n*s*u)+e[11]*(t*l*c-t*o*d-n*a*c+r*a*d+n*o*u-r*l*u)+e[15]*(-i*o*u-t*s*c+t*o*h+i*a*c-r*a*h+r*s*u)}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(e,t,r){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=r),this}invert(){let e=this.elements,t=e[0],r=e[1],i=e[2],n=e[3],a=e[4],o=e[5],s=e[6],l=e[7],u=e[8],c=e[9],h=e[10],d=e[11],p=e[12],f=e[13],m=e[14],g=e[15],v=c*m*l-f*h*l+f*s*d-o*m*d-c*s*g+o*h*g,y=p*h*l-u*m*l-p*s*d+a*m*d+u*s*g-a*h*g,x=u*f*l-p*c*l+p*o*d-a*f*d-u*o*g+a*c*g,b=p*c*s-u*f*s-p*o*h+a*f*h+u*o*m-a*c*m,w=t*v+r*y+i*x+n*b;if(0===w)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/w;return e[0]=v*_,e[1]=(f*h*n-c*m*n-f*i*d+r*m*d+c*i*g-r*h*g)*_,e[2]=(o*m*n-f*s*n+f*i*l-r*m*l-o*i*g+r*s*g)*_,e[3]=(c*s*n-o*h*n-c*i*l+r*h*l+o*i*d-r*s*d)*_,e[4]=y*_,e[5]=(u*m*n-p*h*n+p*i*d-t*m*d-u*i*g+t*h*g)*_,e[6]=(p*s*n-a*m*n-p*i*l+t*m*l+a*i*g-t*s*g)*_,e[7]=(a*h*n-u*s*n+u*i*l-t*h*l-a*i*d+t*s*d)*_,e[8]=x*_,e[9]=(p*c*n-u*f*n-p*r*d+t*f*d+u*r*g-t*c*g)*_,e[10]=(a*f*n-p*o*n+p*r*l-t*f*l-a*r*g+t*o*g)*_,e[11]=(u*o*n-a*c*n-u*r*l+t*c*l+a*r*d-t*o*d)*_,e[12]=b*_,e[13]=(u*f*i-p*c*i+p*r*h-t*f*h-u*r*m+t*c*m)*_,e[14]=(p*o*i-a*f*i-p*r*s+t*f*s+a*r*m-t*o*m)*_,e[15]=(a*c*i-u*o*i+u*r*s-t*c*s-a*r*h+t*o*h)*_,this}scale(e){let t=this.elements,r=e.x,i=e.y,n=e.z;return t[0]*=r,t[4]*=i,t[8]*=n,t[1]*=r,t[5]*=i,t[9]*=n,t[2]*=r,t[6]*=i,t[10]*=n,t[3]*=r,t[7]*=i,t[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements;return Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]))}makeTranslation(e,t,r){return this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let r=Math.cos(t),i=Math.sin(t),n=1-r,a=e.x,o=e.y,s=e.z,l=n*a,u=n*o;return this.set(l*a+r,l*o-i*s,l*s+i*o,0,l*o+i*s,u*o+r,u*s-i*a,0,l*s-i*o,u*s+i*a,n*s*s+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r){return this.set(1,t,r,0,e,1,r,0,e,t,1,0,0,0,0,1),this}compose(e,t,r){let i=this.elements,n=t._x,a=t._y,o=t._z,s=t._w,l=n+n,u=a+a,c=o+o,h=n*l,d=n*u,p=n*c,f=a*u,m=a*c,g=o*c,v=s*l,y=s*u,x=s*c,b=r.x,w=r.y,_=r.z;return i[0]=(1-(f+g))*b,i[1]=(d+x)*b,i[2]=(p-y)*b,i[3]=0,i[4]=(d-x)*w,i[5]=(1-(h+g))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(p+y)*_,i[9]=(m-v)*_,i[10]=(1-(h+f))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,r){let i=this.elements,n=U.set(i[0],i[1],i[2]).length(),a=U.set(i[4],i[5],i[6]).length(),o=U.set(i[8],i[9],i[10]).length();0>this.determinant()&&(n=-n),e.x=i[12],e.y=i[13],e.z=i[14],z.copy(this);let s=1/n,l=1/a,u=1/o;return z.elements[0]*=s,z.elements[1]*=s,z.elements[2]*=s,z.elements[4]*=l,z.elements[5]*=l,z.elements[6]*=l,z.elements[8]*=u,z.elements[9]*=u,z.elements[10]*=u,t.setFromRotationMatrix(z),r.x=n,r.y=a,r.z=o,this}makePerspective(e,t,r,i,n,a){void 0===a&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");let o=this.elements;return o[0]=2*n/(t-e),o[4]=0,o[8]=(t+e)/(t-e),o[12]=0,o[1]=0,o[5]=2*n/(r-i),o[9]=(r+i)/(r-i),o[13]=0,o[2]=0,o[6]=0,o[10]=-(a+n)/(a-n),o[14]=-2*a*n/(a-n),o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,r,i,n,a){let o=this.elements,s=1/(t-e),l=1/(r-i),u=1/(a-n);return o[0]=2*s,o[4]=0,o[8]=0,o[12]=-((t+e)*s),o[1]=0,o[5]=2*l,o[9]=0,o[13]=-((r+i)*l),o[2]=0,o[6]=0,o[10]=-2*u,o[14]=-((a+n)*u),o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,r=e.elements;for(let e=0;e<16;e++)if(t[e]!==r[e])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}F.prototype.isMatrix4=!0;let U=new P,z=new F,B=new P(0,0,0),H=new P(1,1,1),G=new P,V=new P,W=new P,j=[0,2,3,8,9,12,14];function q(e,t,r){let i=e*e+t*t,n=i,a=1;for(let e of r)a+=e*n,n*=i;return[e*a,t*a]}function X(e,t,r){return r?[e[0]*t[0]+e[1],e[0]*t[1]+e[2]]:[e[0]*t[0]+e[2],e[1]*t[1]+e[3]]}function Y(e,t){let[r,i,n]=t,a=e.params,o=e.modelId;if(17===o){let e=Math.hypot(r,n);if(e+Math.abs(i)<Number.EPSILON)return null;let t=Math.atan2(-i,e);return[(Math.atan2(r,n)/(2*Math.PI)+.5)*a[0],(.5-t/Math.PI)*a[1]]}if(n<Number.EPSILON)return null;if(12===o||13===o){let e=n*n-4*(r*r+i*i)*a[12===o?3:4];if(e<0)return null;let t=2/(n+Math.sqrt(e));return 12===o?[a[0]*t*r+a[1],a[0]*t*i+a[2]]:[a[0]*t*r+a[2],a[1]*t*i+a[3]]}if(16===o){let e=a[5]*(r*r+i*i)+n*n;if(e<0)return null;let t=a[4]*Math.sqrt(e)+(1-a[4])*n;return t<Number.EPSILON?null:[a[0]*r/t+a[2],a[1]*i/t+a[3]]}if(0===o)return X(a,[r/n,i/n],!0);if(1===o)return X(a,[r/n,i/n],!1);if(7===o){let e,t=r/n,o=i/n,s=t*t+o*o,l=a[4],u=l*l;if(u<1e-4)e=u*s/3-u/12+1;else if(s<1e-4){let t=Math.tan(l/2);e=-2*t*(4*s*t*t-3)/(3*l)}else e=Math.atan(2*Math.sqrt(s)*Math.tan(l/2))/(Math.sqrt(s)*l);return X(a,[e*t,e*o],!1)}let s=[5,8,9,10,11,14,15].includes(o)?function(e,t){let r=Math.hypot(e,t);if(r<=Number.EPSILON)return[e,t];let i=Math.atan(r)/r;return[e*i,t*i]}(r/n,i/n):[r/n,i/n];switch(o){case 2:case 8:s=q(s[0],s[1],[a[3]]);break;case 3:case 9:s=q(s[0],s[1],a.slice(3,5));break;case 4:s=function(e,t,r){let[i=0,n=0,a=0,o=0]=r,s=e*e,l=t*t,u=e*t,c=s+l,h=1+i*c+n*c*c;return[e*h+2*a*u+o*(c+2*s),t*h+2*o*u+a*(c+2*l)]}(s[0],s[1],a.slice(4));break;case 5:s=q(s[0],s[1],a.slice(4,8));break;case 6:s=function(e,t,r){let[i=0,n=0,a=0,o=0,s=0,l=0,u=0,c=0]=r,h=e*e,d=t*t,p=e*t,f=h+d,m=f*f,g=m*f,v=(1+i*f+n*m+s*g)/(1+l*f+u*m+c*g);return[e*v+2*a*p+o*(f+2*h),t*v+2*o*p+a*(f+2*d)]}(s[0],s[1],a.slice(4));break;case 10:s=function(e,t,r){let[i=0,n=0,a=0,o=0,s=0,l=0,u=0,c=0]=r,h=e*e,d=t*t,p=e*t,f=h+d,m=f*f,g=1+i*f+n*m+s*m*f+l*m*m;return[e*g+2*a*p+o*(f+2*h)+u*f,t*g+2*o*p+a*(f+2*d)+c*f]}(s[0],s[1],a.slice(4));break;case 11:s=function(e,t,r){let i=e*e+t*t,n=i,a=1;for(let e=0;e<6;++e)a+=(r[e]??0)*n,n*=i;let o=e*a,s=t*a,l=o*o,u=s*s,c=o*s,h=l+u,d=h*h,p=r[6]??0,f=r[7]??0;return[o+2*f*c+p*(h+2*l)+(r[8]??0)*h+(r[9]??0)*d,s+2*p*c+f*(h+2*u)+(r[10]??0)*h+(r[11]??0)*d]}(s[0],s[1],a.slice(4))}return X(a,s,[0,2,3,8,9,14].includes(o))}let Z={2:["k"],3:["k1","k2"],4:["k1","k2","p1","p2"],5:["k1","k2","k3","k4"],6:["k1","k2","p1","p2","k3","k4","k5","k6"],7:["omega"],8:["k"],9:["k1","k2"],10:["k1","k2","p1","p2","k3","k4","sx1","sy1"],11:["k0","k1","k2","k3","k4","k5","p0","p1","s0","s1","s2","s3"],12:["k"],13:["k"],16:["alpha","beta"]};function K(e,t,r){let i=(t-e.cx)/e.fx,n=(r-e.cy)/e.fy,[a,o,s,l]=e.radialNumerator,[u,c,h]=e.radialDenominator,[d,p]=e.tangential,f=i,m=n;for(let e=0;e<30;++e){let e=f*f+m*m,t=e*e,r=(1+a*e+o*t+s*t*e+l*t*t)/(1+u*e+c*t+h*t*e),g=2*d*f*m+p*(e+2*f*f),v=2*p*f*m+d*(e+2*m*m);f=(i-g)/r,m=(n-v)/r}if(!Number.isFinite(f)||!Number.isFinite(m))return null;if(e.fisheye){let e=Math.hypot(f,m);if(e>=Math.PI/2)return null;if(e>1e-12){let t=Math.tan(e)/e;f*=t,m*=t}}return[f,m]}function $(e){let t=e.params,r=function(e){let t=e.params,r=17===e.modelId,i=[5,8,9,10,11,14,15,16].includes(e.modelId);if(r)return{fx:NaN,fy:NaN,cx:e.width/2,cy:e.height/2,distortion:[],horizontalFovDeg:360,verticalFovDeg:180,isFisheye:i,isEquirectangular:r};let n=j.includes(e.modelId),a=t[0],o=n?t[0]:t[1],s=n?t[1]:t[2],l=n?t[2]:t[3],u=n?3:4,c=(Z[e.modelId]??[]).map((e,r)=>({name:e,value:t[u+r]??NaN})),h=180/Math.PI;return{fx:a,fy:o,cx:s,cy:l,distortion:c,horizontalFovDeg:2*Math.atan(e.width/(2*a))*h,verticalFovDeg:2*Math.atan(e.height/(2*o))*h,isFisheye:i,isEquirectangular:r}}(e),i={fx:r.fx,fy:r.fy,cx:r.cx,cy:r.cy,fisheye:!1,radialNumerator:[0,0,0,0],radialDenominator:[0,0,0],tangential:[0,0],gpuProjectionIsExact:!0};switch(e.modelId){case 0:case 1:break;case 2:i.radialNumerator=[t[3],0,0,0];break;case 3:i.radialNumerator=[t[3],t[4],0,0];break;case 4:i.radialNumerator=[t[4],t[5],0,0],i.tangential=[t[6],t[7]];break;case 5:i.fisheye=!0,i.radialNumerator=[t[4],t[5],t[6],t[7]];break;case 6:i.radialNumerator=[t[4],t[5],t[8],0],i.radialDenominator=[t[9],t[10],t[11]],i.tangential=[t[6],t[7]];break;case 8:i.fisheye=!0,i.radialNumerator=[t[3],0,0,0];break;case 9:i.fisheye=!0,i.radialNumerator=[t[3],t[4],0,0];break;case 14:case 15:i.fisheye=!0;break;default:i.gpuProjectionIsExact=!1,r.isEquirectangular&&(i.fx=e.width/(2*Math.PI),i.fy=i.fx)}return i}let Q="fortepan-3d-poses/2";function J(e){let t,r,i,n,a,o,s,l,u,c,h=new Set(e.stereo),d=[],p=[],f=0;e.mid.forEach((t,r)=>{var i,n,a;let o,s,l,u,c,m,g,v;f+=t;let y=h.has(f)?e.width[r]/2:e.width[r],b=e.height[r],w=e.focal[r];d.push({id:r,modelId:1,width:y,height:b,params:[w,w+e.focalDifference[r],y/2+e.centerX[r],b/2+e.centerY[r]]});let _=(i=e.heading[r]/100,n=e.pitch[r]/100,a=e.roll[r]/100,o=R.degToRad(i),s=R.degToRad(n),l=R.degToRad(a),u=new P(Math.sin(o)*Math.cos(s),Math.cos(o)*Math.cos(s),Math.sin(s)),c=new P(Math.cos(o),-Math.sin(o),0),m=new P().crossVectors(u,c),g=c.clone().multiplyScalar(Math.cos(l)).addScaledVector(m,Math.sin(l)),v=new P().crossVectors(u,g),new C().setFromRotationMatrix(new F().makeBasis(g,v,u))).invert(),M=[_.w,_.x,_.y,_.z],E=x(M,[e.east[r]/100,e.north[r]/100,e.up[r]/100]);p.push({id:r,cameraId:r,frameId:r,rigId:0,name:`fortepan_${f}.jpg`,camFromWorld:{rotation:M,translation:[-E[0],-E[1],-E[2]]},points2DXy:new Float64Array(0),points2DPointIndex:new Int32Array(0)})});let m={count:0,xyz:new Float64Array(0),colors:new Uint8Array(0),errors:new Float32Array(0),trackOffsets:new Uint32Array(1),trackImageIndices:new Uint32Array(0)},{latitude:g,longitude:v,height:y}=e.reference;return{prepared:{...function(e,t,r=!0){let i,{images:n,points:a}=e,o=new Map;for(let t of e.cameras)o.set(t.id,t);let s=n.map(e=>w(e.camFromWorld));i=s.length>0?[0,1,2].map(e=>M(s.map(t=>t[e]))):a.count>0?[0,1,2].map(e=>{let t=new Float64Array(a.count);for(let r=0;r<a.count;++r)t[r]=a.xyz[3*r+e];return M(t)}):[0,0,0],t("Preparing point buffers");let l=new Float32Array(3*a.count),u=new Float32Array(a.count);for(let e=0;e<a.count;++e)l[3*e]=a.xyz[3*e]-i[0],l[3*e+1]=a.xyz[3*e+1]-i[1],l[3*e+2]=a.xyz[3*e+2]-i[2],u[e]=a.trackOffsets[e+1]-a.trackOffsets[e];t("Computing reprojection errors and covisibility");let c=new Uint32Array(n.length),h=[],d=[],p=n.map((e,r)=>{let i=o.get(e.cameraId),s=b(e.camFromWorld.rotation),l=e.camFromWorld.translation,u=[],p=[],f=[],m=0,g=0,v=e.points2DPointIndex;for(let t=0;t<v.length;++t){let n=v[t];if(n<0)continue;++g;let o=a.xyz[3*n],d=a.xyz[3*n+1],y=a.xyz[3*n+2],x=[s[0]*o+s[1]*d+s[2]*y+l[0],s[3]*o+s[4]*d+s[5]*y+l[1],s[6]*o+s[7]*d+s[8]*y+l[2]];p.push(x[2]),x[2]<=0&&++m;let b=Y(i,x),w=null!==b?Math.hypot(b[0]-e.points2DXy[2*t],b[1]-e.points2DXy[2*t+1]):NaN;Number.isFinite(w)&&u.push(w);let _=a.trackOffsets[n],M=a.trackOffsets[n+1];f.push(M-_);for(let e=_;e<M;++e){let t=a.trackImageIndices[e];t!==r&&(0===c[t]&&h.push(t),++c[t])}}let y=h.map(e=>({imageIndex:e,sharedPoints:c[e]}));for(let e of(y.sort((e,t)=>t.sharedPoints-e.sharedPoints),d.push(new Set(h)),h))c[e]=0;h.length=0;let x=0,w=0;for(let e of u)x+=e,w=Math.max(w,e);return(r+1)%500==0&&t(`Computing reprojection errors and covisibility (${r+1} / ${n.length} images)`),{numKeypoints:v.length,numObservations:g,meanReprojectionError:u.length>0?x/u.length:NaN,medianReprojectionError:M(u),maxReprojectionError:u.length>0?w:NaN,medianDepth:M(p),numBehindCamera:m,medianTrackLength:M(f),numCovisibleImages:y.length,topCovisible:y.slice(0,10),spatialNeighbors:null,spatialNeighborsSharingPoints:null}}),f=[];if(r&&n.length>1&&n.length<=2e4){t("Computing spatial neighbors");let r=Math.min(5,n.length-1);for(let t=0;t<n.length;++t){let i=[],a=s[t];for(let o=0;o<n.length;++o){if(o===t||e.modernRigFormat&&n[o].frameId===n[t].frameId)continue;let l=s[o],u=Math.hypot(a[0]-l[0],a[1]-l[1],a[2]-l[2]);if(!(u<.001)&&(i.length<r||u<i[i.length-1].distance)){let e=i.length;for(;e>0&&i[e-1].distance>u;)--e;i.splice(e,0,{index:o,distance:u}),i.length>r&&i.pop()}}i.length>0&&f.push(i[0].distance),p[t].spatialNeighbors=i.map(e=>e.index),p[t].spatialNeighborsSharingPoints=i.filter(e=>d[t].has(e.index)).length}}let m=M(f);if(!Number.isFinite(m)||m<=0){let e=0;for(let t=0;t<l.length;t+=291)e=Math.max(e,Math.abs(l[t]),Math.abs(l[t+1]),Math.abs(l[t+2]));m=e>0?e/20:1}return{reconstruction:e,stats:p,origin:i,localPositions:l,trackLengths:u,up:function(e){let t,r=[0,0,0];for(let t of e.images){let e=_(t.camFromWorld,[0,-1,0]);r[0]+=e[0],r[1]+=e[1],r[2]+=e[2]}let i=(t=Math.hypot(r[0],r[1],r[2]))>0?[r[0]/t,r[1]/t,r[2]/t]:[0,0,0];return 0===i[0]&&0===i[1]&&0===i[2]?[0,0,1]:i}(e),typicalCameraSpacing:m}}({cameras:d,images:p,points:m,modernRigFormat:!1},()=>{},!1),origin:[0,0,0],up:[0,0,1]},geo:{referenceEcef:(t=g*Math.PI/180,r=v*Math.PI/180,[((n=6378137/Math.sqrt(1-E*(i=Math.sin(t))*i))+y)*Math.cos(t)*Math.cos(r),(n+y)*Math.cos(t)*Math.sin(r),(n*(1-E)+y)*i]),enuFromEcefRotation:(a=g*Math.PI/180,o=v*Math.PI/180,s=Math.sin(a),l=Math.cos(a),[-(u=Math.sin(o)),c=Math.cos(o),0,-s*c,-s*u,l,l*c,l*u,s]),scale:1,rotation:[1,0,0,0,1,0,0,0,1],translation:[0,0,0]},stereo:h,obstructions:e.mid.map((t,r)=>{let i=(e.clip?.[r]??0)/10;return i>0?{distance:i,heightAboveGround:(e.heightAboveGround?.[r]??0)/10}:null})}}let ee="colmap-review-hosted";function et(e,t){let r=e.poses?.previewUrl;return void 0===r?null:ea(r.replace("{folder}",String(t%100).padStart(2,"0")).replace("{id}",String(t)),window.location.href).toString()}function er(){let e=new URLSearchParams(window.location.search).get("ui");return"page"===e||"compact"===e?e:"full"}function ei(){return"full"===new URLSearchParams(window.location.search).get("detail")}function en(e,t){window.parent!==window&&window.parent.postMessage({type:"colmap-review",event:e,fraction:t},window.location.origin)}function ea(e,t){let r=new URL(e,t);if(r.origin!==window.location.origin)throw Error(`Refusing to load from another origin: ${r.origin}`);return r}async function eo(e,t){let r=await fetch(e.toString(),{method:"GET",redirect:"error",signal:t});if(!r.ok)throw Error(`HTTP ${r.status} for ${e.pathname}`);return r}async function es(e,t,r){let i=await eo(e,t);if(null===i.body)return i.blob();let n=i.body.getReader(),a=[];for(;;){let{done:e,value:t}=await n.read();if(e||void 0===t)return new Blob(a);a.push(t),r(t.byteLength)}}async function el(e){let t=new Uint8Array(await e.slice(0,2).arrayBuffer());return 31!==t[0]||139!==t[1]?e:new Blob([await new Response(e.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()])}async function eu(e,t,r){let i=0,n=await es(ea(e.url,window.location.href),t,t=>{r(Math.min(1,(i+=t)/e.bytes))});return ec(e,function(e,t){let r=JSON.parse(e);if(r.format!==Q)throw Error(`Unsupported format of the photo positions: ${r.format}`);let{latitude:i,longitude:n,height:a}=r.reference;if(null!==t&&(t.latitude!==i||t.longitude!==n||t.height!==a))throw Error("The configured reference differs from the one of the photo positions");return J(r)}(await (await el(n)).text(),e.map?.reference??null))}function ec(e,{prepared:t,geo:r,stereo:i,obstructions:n}){return{scene:{files:new Map,isPreview:!1,photoUrls:new Map,groupIds:new Map,view:e.view,geo:{...r,heightOffset:e.tilesHeightOffset},thumbnails:null,stereo:i,obstructions:n},prepared:t}}async function eh(e,t,r,i,n){let a=ea(e.scenesUrl,window.location.href),o=ea(`${encodeURIComponent(t)}/manifest.json`,a),s=await (await eo(o,i)).json();if("hiwi-colmap-viewer/1"!==s.format)throw Error(`Unsupported scene format ${s.format}`);let l=r?s.preview??null:null,u=null!==l?l.bytes:s.bytes.model,c=0,h=await Promise.all(Object.entries(null!==l?l.files:s.files).map(async([e,t])=>{let r=await es(ea(t,o),i,e=>{n(Math.min(1,(c+=e)/Math.max(1,u)))});return[e,new File([await el(r)],e)]})),d=new Map,p=new Map;for(let[,e,t,r]of s.images)null!==t&&d.set(e,ea(t,o).toString()),null!==r&&p.set(e,r);let f=s.thumbnails??null;return{files:new Map(h),isPreview:null!==l,photoUrls:d,groupIds:p,view:s.view??null,geo:s.geo??null,thumbnails:null!==f?{urls:f.sheets.map(e=>ea(e,o).toString()),cellsPerSide:f.cells_per_side,cells:new Map(s.images.flatMap(([,e,t],r)=>null!==t?[[e,r]]:[]))}:null,stereo:null,obstructions:[]}}function ed(e,t){if(null===e)return t;let r=t=>e.position[t]-e.target[t];return 2*Math.hypot(r(0),r(1),r(2))*Math.tan(e.fov*Math.PI/360)*.03}var ep=r(957),ef=r.n(ep);function em(){return ef()('(()=>{"use strict";let t=[3,4,4,5,8,8,12,5,4,5,12,16,4,5,3,4,6,2];function e(t,e,r){let n=t*t+e*e,i=n,a=1;for(let t of r)a+=t*i,i*=n;return[t*a,e*a]}function r(t,e,r){return r?[t[0]*e[0]+t[1],t[0]*e[1]+t[2]]:[t[0]*e[0]+t[2],t[1]*e[1]+t[3]]}function n(t,e){let[r,n,i,a]=t,o=2*(i*e[2]-a*e[1]),s=2*(a*e[0]-n*e[2]),l=2*(n*e[1]-i*e[0]);return[e[0]+r*o+i*l-a*s,e[1]+r*s+a*o-n*l,e[2]+r*l+n*s-i*o]}function i(t){if(0===t.length)return NaN;let e=Float64Array.from(t).sort(),r=Math.floor(e.length/2);return e.length%2==1?e[r]:(e[r-1]+e[r])/2}class a{label;view;offset=0;constructor(t,e){this.label=e,this.view=new DataView(t)}require(t){if(t<0||this.offset+t>this.view.byteLength)throw Error(`${this.label} is truncated at byte ${this.offset}`)}u8(){return this.require(1),this.view.getUint8(this.offset++)}i32(){this.require(4);let t=this.view.getInt32(this.offset,!0);return this.offset+=4,t}u32(){this.require(4);let t=this.view.getUint32(this.offset,!0);return this.offset+=4,t}u64(){this.require(8);let t=this.view.getUint32(this.offset,!0),e=this.view.getUint32(this.offset+4,!0);if(this.offset+=8,0xffffffff===t&&0xffffffff===e)return -1;if(e>=2097152)throw Error(`${this.label} contains an integer that is too large at byte ${this.offset-8}`);return 0x100000000*e+t}f64(){this.require(8);let t=this.view.getFloat64(this.offset,!0);return this.offset+=8,t}skip(t){this.require(t),this.offset+=t}count(t,e){let r=this.u64();if(r<0||r>Math.floor(this.remaining/e))throw Error(`${this.label} has an invalid ${t}`);return r}string(){let t=this.offset;for(;0!==this.u8(););let e=new Uint8Array(this.view.buffer,this.view.byteOffset+t,this.offset-t-1);return new TextDecoder("utf-8",{fatal:!0}).decode(e)}get remaining(){return this.view.byteLength-this.offset}}function o(t,e){return`${t}:${e}`}function s(t){let e={rotation:[t.f64(),t.f64(),t.f64(),t.f64()],translation:[t.f64(),t.f64(),t.f64()]};if(![...e.rotation,...e.translation].every(Number.isFinite))throw Error("Reconstruction contains a non-finite pose");return e}async function l(e){for(let t of["cameras.bin","images.bin","points3D.bin"])if(!e.has(t))throw Error(`Missing ${t}`);let r=e.get("rigs.bin"),i=e.get("frames.bin");if(void 0===r!=(void 0===i))throw Error("Modern reconstructions require both rigs.bin and frames.bin");let[l,f,u,h,c]=await Promise.all([e.get("cameras.bin").arrayBuffer(),e.get("images.bin").arrayBuffer(),e.get("points3D.bin").arrayBuffer(),void 0!==r?r.arrayBuffer():Promise.resolve(null),void 0!==i?i.arrayBuffer():Promise.resolve(null)]),g=null!==h?function(t){let e=new a(t,"rigs.bin"),r=e.count("rig count",8),n=new Map;for(let t=0;t<r;++t){let t=e.u32(),r=e.u32();if(r>e.remaining/8)throw Error("rigs.bin has an invalid sensor count");let i=new Map;r>0&&i.set(o(e.i32(),e.u32()),{rotation:[1,0,0,0],translation:[0,0,0]});for(let t=1;t<r;++t){let t=o(e.i32(),e.u32());i.set(t,0!==e.u8()?s(e):null)}n.set(t,{id:t,sensors:i})}if(0!==e.remaining)throw Error("rigs.bin contains trailing data");return n}(h):null,m=null!==c?function(t){let e=new a(t,"frames.bin"),r=e.count("frame count",68),n=new Map;for(let t=0;t<r;++t){let t=e.u32(),r=e.u32(),i=s(e),a=e.u32();if(a>e.remaining/16)throw Error("frames.bin has an invalid data count");let l=Array.from({length:a},()=>({sensor:o(e.i32(),e.u32()),dataId:e.u64()}));n.set(t,{id:t,rigId:r,rigFromWorld:i,data:l})}if(0!==e.remaining)throw Error("frames.bin contains trailing data");return n}(c):null,d=null!==g&&null!==m&&(g.size>0||m.size>0),p=function(e){let r=new a(e,"cameras.bin"),n=r.count("camera count",24),i=[];for(let e=0;e<n;++e){let e=r.u32(),n=r.i32(),a=t[n];if(void 0===a)throw Error(`Unsupported camera model id ${n}`);let o=r.u64(),s=r.u64(),l=Array.from({length:a},()=>r.f64());if(o<=0||s<=0||!l.every(Number.isFinite))throw Error(`Camera ${e} has invalid parameters`);i.push({id:e,modelId:n,width:o,height:s,params:l})}if(0!==r.remaining)throw Error("cameras.bin contains trailing data");return i}(l),b=new Set(p.map(t=>t.id)),w=function(t,e,r){let i=new a(t,"images.bin"),l=i.count("image count",72),f=[],u=new Map;if(null!==r)for(let t of r.values())for(let e of t.data)e.sensor.startsWith("0:")&&u.set(e.dataId,t);for(let t=0;t<l;++t){let t=i.u32(),a=s(i),l=i.u32(),h=i.string(),c=i.count("point2D count",24),g=new Float64Array(2*c),m=new Float64Array(c);for(let t=0;t<c;++t){let e=i.f64(),r=i.f64();g[2*t]=e,g[2*t+1]=r,m[t]=i.u64()}let d=a,p=t,b=l;if(null!==e&&null!==r){let r=u.get(t);if(void 0===r)throw Error(`No frame contains image ${t}`);let i=e.get(r.rigId);if(void 0===i)throw Error(`Frame ${r.id} references missing rig ${r.rigId}`);let a=i.sensors.get(o(0,l));if(void 0===a)throw Error(`Rig ${i.id} does not contain camera ${l}`);if(null===a)throw Error(`Rig ${i.id} has no pose for camera ${l}`);d=function(t,e){var r,i;let a=n(t.rotation,e.translation);return{rotation:(r=t.rotation,i=e.rotation,[r[0]*i[0]-r[1]*i[1]-r[2]*i[2]-r[3]*i[3],r[0]*i[1]+r[1]*i[0]+r[2]*i[3]-r[3]*i[2],r[0]*i[2]-r[1]*i[3]+r[2]*i[0]+r[3]*i[1],r[0]*i[3]+r[1]*i[2]-r[2]*i[1]+r[3]*i[0]]),translation:[a[0]+t.translation[0],a[1]+t.translation[1],a[2]+t.translation[2]]}}(a,r.rigFromWorld),p=r.id,b=i.id}f.push({image:{id:t,cameraId:l,frameId:p,rigId:b,name:h,camFromWorld:d,points2DXy:g,points2DPointIndex:new Int32Array(c).fill(-1)},point3DIds:m})}if(0!==i.remaining)throw Error("images.bin contains trailing data");return f}(f,d?g:null,d?m:null);for(let{image:t}of w)if(!b.has(t.cameraId))throw Error(`Image ${t.id} references missing camera ${t.cameraId}`);w.sort((t,e)=>t.image.name.localeCompare(e.image.name,void 0,{numeric:!0}));let y=new Map;w.forEach(({image:t},e)=>y.set(t.id,e));let{points:v,pointIndexById:M}=function(t,e){let r=new a(t,"points3D.bin"),n=r.count("point3D count",51),i=0;for(let t=0;t<n;++t){r.skip(43);let t=r.count("track length",8);i+=t,r.skip(8*t)}if(0!==r.remaining)throw Error("points3D.bin contains trailing data");let o={count:n,xyz:new Float64Array(3*n),colors:new Uint8Array(3*n),errors:new Float32Array(n),trackOffsets:new Uint32Array(n+1),trackImageIndices:new Uint32Array(i)},s=new Map,l=new a(t,"points3D.bin");l.count("point3D count",51);let f=0;for(let t=0;t<n;++t){let r=l.u64();if(s.has(r))throw Error(`points3D.bin contains duplicate point id ${r}`);s.set(r,t);let n=l.f64(),i=l.f64(),a=l.f64();o.xyz[3*t]=n,o.xyz[3*t+1]=i,o.xyz[3*t+2]=a,o.colors[3*t]=l.u8(),o.colors[3*t+1]=l.u8(),o.colors[3*t+2]=l.u8();let u=l.f64();if(![n,i,a,u].every(Number.isFinite))throw Error(`Point ${r} contains non-finite values`);o.errors[t]=u;let h=l.count("track length",8);for(let t=0;t<h;++t){let t=l.u32();l.u32();let r=e.get(t);void 0!==r&&(o.trackImageIndices[f++]=r)}o.trackOffsets[t+1]=f}return f!==i&&(o.trackImageIndices=o.trackImageIndices.slice(0,f)),{points:o,pointIndexById:s}}(u,y);for(let{image:t,point3DIds:e}of w)for(let r=0;r<e.length;++r){let n=e[r];-1!==n&&(t.points2DPointIndex[r]=M.get(n)??-1)}return{cameras:p,images:w.map(({image:t})=>t),points:v,modernRigFormat:d}}addEventListener("message",async t=>{let a=t.data;if("parse"===a.type)try{let t=t=>postMessage({type:"progress",message:t});t("Parsing binary model");let o=new Map(Object.entries(a.files)),s=await l(o),f=function(t,a,o=!0){let s,{images:l,points:f}=t,u=new Map;for(let e of t.cameras)u.set(e.id,e);let h=l.map(t=>(function(t){let[e,r,i,a]=t.rotation,o=n([e,-r,-i,-a],t.translation);return[-o[0],-o[1],-o[2]]})(t.camFromWorld));s=h.length>0?[0,1,2].map(t=>i(h.map(e=>e[t]))):f.count>0?[0,1,2].map(t=>{let e=new Float64Array(f.count);for(let r=0;r<f.count;++r)e[r]=f.xyz[3*r+t];return i(e)}):[0,0,0],a("Preparing point buffers");let c=new Float32Array(3*f.count),g=new Float32Array(f.count);for(let t=0;t<f.count;++t)c[3*t]=f.xyz[3*t]-s[0],c[3*t+1]=f.xyz[3*t+1]-s[1],c[3*t+2]=f.xyz[3*t+2]-s[2],g[t]=f.trackOffsets[t+1]-f.trackOffsets[t];a("Computing reprojection errors and covisibility");let m=new Uint32Array(l.length),d=[],p=[],b=l.map((t,n)=>{var o;let s,h,c,g,b,w=u.get(t.cameraId),y=(s=Math.hypot((o=t.camFromWorld.rotation)[0],o[1],o[2],o[3]),h=o[0]/s,c=o[1]/s,g=o[2]/s,b=o[3]/s,[1-2*(g*g+b*b),2*(c*g-h*b),2*(c*b+h*g),2*(c*g+h*b),1-2*(c*c+b*b),2*(g*b-h*c),2*(c*b-h*g),2*(g*b+h*c),1-2*(c*c+g*g)]),v=t.camFromWorld.translation,M=[],I=[],E=[],x=0,k=0,N=t.points2DPointIndex;for(let i=0;i<N.length;++i){let a=N[i];if(a<0)continue;++k;let o=f.xyz[3*a],s=f.xyz[3*a+1],l=f.xyz[3*a+2],u=[y[0]*o+y[1]*s+y[2]*l+v[0],y[3]*o+y[4]*s+y[5]*l+v[1],y[6]*o+y[7]*s+y[8]*l+v[2]];I.push(u[2]),u[2]<=0&&++x;let h=function(t,n){let[i,a,o]=n,s=t.params,l=t.modelId;if(17===l){let t=Math.hypot(i,o);if(t+Math.abs(a)<Number.EPSILON)return null;let e=Math.atan2(-a,t);return[(Math.atan2(i,o)/(2*Math.PI)+.5)*s[0],(.5-e/Math.PI)*s[1]]}if(o<Number.EPSILON)return null;if(12===l||13===l){let t=o*o-4*(i*i+a*a)*s[12===l?3:4];if(t<0)return null;let e=2/(o+Math.sqrt(t));return 12===l?[s[0]*e*i+s[1],s[0]*e*a+s[2]]:[s[0]*e*i+s[2],s[1]*e*a+s[3]]}if(16===l){let t=s[5]*(i*i+a*a)+o*o;if(t<0)return null;let e=s[4]*Math.sqrt(t)+(1-s[4])*o;return e<Number.EPSILON?null:[s[0]*i/e+s[2],s[1]*a/e+s[3]]}if(0===l)return r(s,[i/o,a/o],!0);if(1===l)return r(s,[i/o,a/o],!1);if(7===l){let t,e=i/o,n=a/o,l=e*e+n*n,f=s[4],u=f*f;if(u<1e-4)t=u*l/3-u/12+1;else if(l<1e-4){let e=Math.tan(f/2);t=-2*e*(4*l*e*e-3)/(3*f)}else t=Math.atan(2*Math.sqrt(l)*Math.tan(f/2))/(Math.sqrt(l)*f);return r(s,[t*e,t*n],!1)}let f=[5,8,9,10,11,14,15].includes(l)?function(t,e){let r=Math.hypot(t,e);if(r<=Number.EPSILON)return[t,e];let n=Math.atan(r)/r;return[t*n,e*n]}(i/o,a/o):[i/o,a/o];switch(l){case 2:case 8:f=e(f[0],f[1],[s[3]]);break;case 3:case 9:f=e(f[0],f[1],s.slice(3,5));break;case 4:f=function(t,e,r){let[n=0,i=0,a=0,o=0]=r,s=t*t,l=e*e,f=t*e,u=s+l,h=1+n*u+i*u*u;return[t*h+2*a*f+o*(u+2*s),e*h+2*o*f+a*(u+2*l)]}(f[0],f[1],s.slice(4));break;case 5:f=e(f[0],f[1],s.slice(4,8));break;case 6:f=function(t,e,r){let[n=0,i=0,a=0,o=0,s=0,l=0,f=0,u=0]=r,h=t*t,c=e*e,g=t*e,m=h+c,d=m*m,p=d*m,b=(1+n*m+i*d+s*p)/(1+l*m+f*d+u*p);return[t*b+2*a*g+o*(m+2*h),e*b+2*o*g+a*(m+2*c)]}(f[0],f[1],s.slice(4));break;case 10:f=function(t,e,r){let[n=0,i=0,a=0,o=0,s=0,l=0,f=0,u=0]=r,h=t*t,c=e*e,g=t*e,m=h+c,d=m*m,p=1+n*m+i*d+s*d*m+l*d*d;return[t*p+2*a*g+o*(m+2*h)+f*m,e*p+2*o*g+a*(m+2*c)+u*m]}(f[0],f[1],s.slice(4));break;case 11:f=function(t,e,r){let n=t*t+e*e,i=n,a=1;for(let t=0;t<6;++t)a+=(r[t]??0)*i,i*=n;let o=t*a,s=e*a,l=o*o,f=s*s,u=o*s,h=l+f,c=h*h,g=r[6]??0,m=r[7]??0;return[o+2*m*u+g*(h+2*l)+(r[8]??0)*h+(r[9]??0)*c,s+2*g*u+m*(h+2*f)+(r[10]??0)*h+(r[11]??0)*c]}(f[0],f[1],s.slice(4))}return r(s,f,[0,2,3,8,9,14].includes(l))}(w,u),c=null!==h?Math.hypot(h[0]-t.points2DXy[2*i],h[1]-t.points2DXy[2*i+1]):NaN;Number.isFinite(c)&&M.push(c);let g=f.trackOffsets[a],p=f.trackOffsets[a+1];E.push(p-g);for(let t=g;t<p;++t){let e=f.trackImageIndices[t];e!==n&&(0===m[e]&&d.push(e),++m[e])}}let $=d.map(t=>({imageIndex:t,sharedPoints:m[t]}));for(let t of($.sort((t,e)=>e.sharedPoints-t.sharedPoints),p.push(new Set(d)),d))m[t]=0;d.length=0;let P=0,F=0;for(let t of M)P+=t,F=Math.max(F,t);return(n+1)%500==0&&a(`Computing reprojection errors and covisibility (${n+1} / ${l.length} images)`),{numKeypoints:N.length,numObservations:k,meanReprojectionError:M.length>0?P/M.length:NaN,medianReprojectionError:i(M),maxReprojectionError:M.length>0?F:NaN,medianDepth:i(I),numBehindCamera:x,medianTrackLength:i(E),numCovisibleImages:$.length,topCovisible:$.slice(0,10),spatialNeighbors:null,spatialNeighborsSharingPoints:null}}),w=[];if(o&&l.length>1&&l.length<=2e4){a("Computing spatial neighbors");let e=Math.min(5,l.length-1);for(let r=0;r<l.length;++r){let n=[],i=h[r];for(let a=0;a<l.length;++a){if(a===r||t.modernRigFormat&&l[a].frameId===l[r].frameId)continue;let o=h[a],s=Math.hypot(i[0]-o[0],i[1]-o[1],i[2]-o[2]);if(!(s<.001)&&(n.length<e||s<n[n.length-1].distance)){let t=n.length;for(;t>0&&n[t-1].distance>s;)--t;n.splice(t,0,{index:a,distance:s}),n.length>e&&n.pop()}}n.length>0&&w.push(n[0].distance),b[r].spatialNeighbors=n.map(t=>t.index),b[r].spatialNeighborsSharingPoints=n.filter(t=>p[r].has(t.index)).length}}let y=i(w);if(!Number.isFinite(y)||y<=0){let t=0;for(let e=0;e<c.length;e+=291)t=Math.max(t,Math.abs(c[e]),Math.abs(c[e+1]),Math.abs(c[e+2]));y=t>0?t/20:1}return{reconstruction:t,stats:b,origin:s,localPositions:c,trackLengths:g,up:function(t){let e,r=[0,0,0];for(let e of t.images){let t=function(t,e){let[r,i,a,o]=t.rotation;return n([r,-i,-a,-o],e)}(e.camFromWorld,[0,-1,0]);r[0]+=t[0],r[1]+=t[1],r[2]+=t[2]}let i=(e=Math.hypot(r[0],r[1],r[2]))>0?[r[0]/e,r[1]/e,r[2]/e]:[0,0,0];return 0===i[0]&&0===i[1]&&0===i[2]?[0,0,1]:i}(t),typicalCameraSpacing:y}}(s,t);postMessage({type:"done",result:f},function(t){let{points:e,images:r}=t.reconstruction,n=[e.xyz.buffer,e.colors.buffer,e.errors.buffer,e.trackOffsets.buffer,e.trackImageIndices.buffer,t.localPositions.buffer,t.trackLengths.buffer];for(let t of r)n.push(t.points2DXy.buffer,t.points2DPointIndex.buffer);return n}(f))}catch(t){postMessage({type:"error",message:t instanceof Error?t.message:String(t)})}})})();',"Worker",void 0,void 0)}function eg(e){s.useEffect(()=>{let t=new AbortController,r={signal:t.signal,capture:!0,passive:!0};return window.addEventListener("pointerdown",()=>window.focus(),r),e&&window.addEventListener("wheel",()=>{document.hasFocus()||window.focus()},r),()=>t.abort()},[e])}function ev(e,t,r){let i=s.useMemo(()=>{if(null===t)return null;let e=null;return(r,i)=>{let{order:n,positions:a}=(()=>{if(null===e){let{scene:r,prepared:i}=t,n=null!==r.geo?20/r.geo.scale:5*i.typicalCameraSpacing,a=function(e,t){let{images:r}=e.reconstruction,i=new P(...e.up).normalize(),n=new P(+(.9>Math.abs(i.x)),.9>Math.abs(i.x)?0:1,0).projectOnPlane(i).normalize(),a=new P().crossVectors(i,n),o=new Float32Array(6*r.length),s=new O,l=r.map(({camFromWorld:r},i)=>{let l=w(r),u=_(r,[0,0,1]);for(let r=0;r<3;++r)o[6*i+r]=l[r]-e.origin[r],o[6*i+3+r]=u[r]*t;let c=new P(...l),h=new I(c.dot(n),c.dot(a));return s.expandByPoint(h),h}),u=s.getSize(new I),c=65535/Math.max(u.x,u.y,1e-9),h=l.map(e=>(function(e,t){let r=0;for(let i=32768;i>=1;i/=2){let n=(e&i)!=0,a=(t&i)!=0;r=4*r+(n?a?2:3:+!!a),a||(n&&(e=65535-e,t=65535-t),[e,t]=[t,e])}return r})(Math.floor((e.x-s.min.x)*c),Math.floor((e.y-s.min.y)*c))),d=Uint32Array.from(r.keys()).sort((e,t)=>h[e]!==h[t]?h[e]-h[t]:e-t);return!function(e,t){let r=(e,r)=>{let i=0;for(let n=0;n<6;++n){let a=t[6*e+n]-t[6*r+n];i+=a*a}return Math.sqrt(i)};for(let t=0;t<4;++t){let t=!1;for(let i=0;i+3<e.length;++i){let n=r(e[i],e[i+1]);for(let a=i+2;a<=i+50&&a+1<e.length;++a){let o=r(e[i],e[a]);!(o>=n+r(e[a],e[a+1]))&&o+r(e[i+1],e[a+1])<(n+r(e[a],e[a+1]))*(1-1e-6)&&(e.subarray(i+1,a+1).reverse(),n=o,t=!0)}}if(!t)return}}(d,o),d}(i,n),o=new Uint32Array(a.length);a.forEach((e,t)=>{o[e]=t}),e={order:a,positions:o}}return e})();return n[(a[r]+i+n.length)%n.length]}},[t]);s.useEffect(()=>{if(null===i||null===t||0===t.prepared.reconstruction.images.length)return;let e=window.setTimeout(()=>i(0,1),4e3);return()=>window.clearTimeout(e)},[i,t]);let n=s.useCallback(t=>{let n=e.current?.imageToStepFrom()??null;null!==i&&null!==n&&r(n.isSelected?i(n.index,t):n.index)},[e,i,r]),a=s.useCallback(e=>null!==i?[i(e,1),i(e,-1)]:[],[i]);return s.useEffect(()=>{let e=e=>{let t=e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement,r="."===e.key||"ArrowRight"===e.key?1:","===e.key||"ArrowLeft"===e.key?-1:null;t||e.ctrlKey||e.metaKey||e.altKey||null===r||(e.preventDefault(),e.repeat||n(r))};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[n]),s.useMemo(()=>({step:n,neighbors:a}),[n,a])}let ey=({delta:e,onStep:r})=>{let i=1===e?"Next photo nearby (. or right arrow)":"Previous photo nearby (, or left arrow)";return(0,t.jsx)("button",{type:"button",className:"colmap-review-hosted-step",title:i,"aria-label":i,onClick:()=>r(e),children:(0,t.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16","aria-hidden":"true",children:(0,t.jsx)("path",{d:1===e?"M5 2 L11 8 L5 14":"M11 2 L5 8 L11 14",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"})})})};function ex(e){let[t,r]=s.useState(null);return s.useEffect(()=>{let t;if(null===e)return;let i=!1;return(void 0===(t=m.get(e))&&(t=y(e),m.set(e,t),t.catch(()=>m.delete(e))),t).then(t=>{i||r({mid:e,year:t})},()=>{}),()=>{i=!0}},[e]),null!==t&&t.mid===e?t.year:null}async function eb(e,t,r,i,n,a){var o;let s=await eh(e,t,r,i,n);return{scene:s,prepared:await (o=s.files,new Promise((e,t)=>{let r=new em;r.addEventListener("message",i=>{let n=i.data;"progress"===n.type?a(n.message):"done"===n.type?(r.terminate(),e(n.result)):(r.terminate(),t(Error(n.message)))}),r.addEventListener("error",e=>{r.terminate(),t(Error(e.message))});let i={};for(let[e,t]of o)i[e]=t;r.postMessage({type:"parse",files:i})}))}}function ew(e,t,r,i){let[n,a]=s.useState({tag:"loading",message:"Loading",fraction:null}),o="full"!==r;s.useEffect(()=>{let r=new AbortController;a({tag:"loading",message:"Loading scene",fraction:0});let n=e=>{r.signal.aborted||a({tag:"loading",message:"Loading scene",fraction:e})};return(async()=>void 0!==e.poses?eu(e.poses,r.signal,n):eb(e,t,o,r.signal,n,e=>{r.signal.aborted||a({tag:"loading",message:e,fraction:null})}))().then(e=>{r.signal.aborted||l.unstable_batchedUpdates(()=>{i(),a({tag:"loaded",loaded:e})})}).catch(e=>{r.signal.aborted||a({tag:"failed",message:e instanceof Error?e.message:String(e)})}),()=>r.abort()},[e,t,o,i]);let u="preview-then-full"===r&&"loaded"===n.tag&&n.loaded.scene.isPreview;return s.useEffect(()=>{if(!u)return;let r=new AbortController;return eb(e,t,!1,r.signal,()=>{},()=>{}).then(e=>{r.signal.aborted||a({tag:"loaded",loaded:e})}).catch(()=>{}),()=>r.abort()},[e,t,u]),n}let e_=({state:e})=>"loaded"===e.tag?null:"failed"===e.tag?(0,t.jsx)("div",{className:"colmap-review-status colmap-review-status-error",children:`Failed to load the scene: ${e.message}`}):(0,t.jsxs)("div",{className:"colmap-review-hosted-loading",children:[(0,t.jsx)("div",{className:"colmap-review-progress-label",children:null!==e.fraction?`${e.message} (${Math.round(100*e.fraction)}%)`:e.message}),(0,t.jsx)("div",{className:"colmap-review-progress-track",children:(0,t.jsx)("div",{className:"colmap-review-progress-bar",style:{width:`${(e.fraction??1)*100}%`}})})]}),eM=({onClick:e})=>(0,t.jsxs)("button",{type:"button",className:"colmap-review-hosted-close",title:"Back to the overview (Esc)",onClick:e,children:[(0,t.jsx)("svg",{viewBox:"0 0 16 16",width:"14",height:"14","aria-hidden":"true",children:(0,t.jsx)("path",{d:"M2 2 L14 14 M14 2 L2 14",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round"})})," ","Close"]}),eE=({position:e,onChange:r,photoLabel:i,behindLabel:n})=>{let a=s.useRef(null),o=s.useRef(null),l=()=>{o.current=null};return(0,t.jsx)("div",{className:"colmap-review-divider",ref:a,children:(0,t.jsxs)("div",{className:"colmap-review-divider-line",style:{left:`clamp(32px, ${100*e}%, calc(100% - 32px))`},children:[e>0?(0,t.jsx)("span",{className:"colmap-review-divider-label colmap-review-divider-label-photo",children:i}):null,e<1?(0,t.jsx)("span",{className:"colmap-review-divider-label colmap-review-divider-label-behind",children:n}):null,(0,t.jsx)("button",{type:"button",className:"colmap-review-divider-handle",role:"slider","aria-label":`Divider between the photo and ${n}`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(100*e),onPointerDown:e=>{let{left:t,width:r}=e.currentTarget.getBoundingClientRect();o.current=e.clientX-(t+r/2),e.currentTarget.setPointerCapture(e.pointerId)},onPointerMove:e=>{let t=a.current;if(null===t||null===o.current)return;let{left:i,width:n}=t.getBoundingClientRect(),s=e.clientX-i-o.current;r(s<=32?0:s>=n-32?1:s/n)},onPointerUp:e=>{l(),e.currentTarget.blur()},onPointerCancel:l,onKeyDown:t=>{let i="ArrowLeft"===t.key?-.05:"ArrowRight"===t.key?.05:null;null!==i&&(t.preventDefault(),t.stopPropagation(),r(Math.min(1,Math.max(0,e+i))))},children:(0,t.jsx)("svg",{viewBox:"0 0 24 24",width:"26",height:"26","aria-hidden":"true",children:(0,t.jsx)("path",{d:"M9 6 L3 12 L9 18 M15 6 L21 12 L15 18",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"})})})]})})};class eS{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(e,t,r,i,n,a,o,s,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=o,u[3]=t,u[4]=n,u[5]=s,u[6]=r,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let r=e.elements,i=t.elements,n=this.elements,a=r[0],o=r[3],s=r[6],l=r[1],u=r[4],c=r[7],h=r[2],d=r[5],p=r[8],f=i[0],m=i[3],g=i[6],v=i[1],y=i[4],x=i[7],b=i[2],w=i[5],_=i[8];return n[0]=a*f+o*v+s*b,n[3]=a*m+o*y+s*w,n[6]=a*g+o*x+s*_,n[1]=l*f+u*v+c*b,n[4]=l*m+u*y+c*w,n[7]=l*g+u*x+c*_,n[2]=h*f+d*v+p*b,n[5]=h*m+d*y+p*w,n[8]=h*g+d*x+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],r=e[1],i=e[2],n=e[3],a=e[4],o=e[5],s=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-r*n*u+r*o*s+i*n*l-i*a*s}invert(){let e=this.elements,t=e[0],r=e[1],i=e[2],n=e[3],a=e[4],o=e[5],s=e[6],l=e[7],u=e[8],c=u*a-o*l,h=o*s-u*n,d=l*n-a*s,p=t*c+r*h+i*d;if(0===p)return this.set(0,0,0,0,0,0,0,0,0);let f=1/p;return e[0]=c*f,e[1]=(i*l-u*r)*f,e[2]=(o*r-i*a)*f,e[3]=h*f,e[4]=(u*t-i*s)*f,e[5]=(i*n-o*t)*f,e[6]=d*f,e[7]=(r*s-l*t)*f,e[8]=(a*t-r*n)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,i,n,a,o){let s=Math.cos(n),l=Math.sin(n);return this.set(r*s,r*l,-r*(s*a+l*o)+a+e,-i*l,i*s,-i*(-l*a+s*o)+o+t,0,0,1),this}scale(e,t){let r=this.elements;return r[0]*=e,r[3]*=e,r[6]*=e,r[1]*=t,r[4]*=t,r[7]*=t,this}rotate(e){let t=Math.cos(e),r=Math.sin(e),i=this.elements,n=i[0],a=i[3],o=i[6],s=i[1],l=i[4],u=i[7];return i[0]=t*n+r*s,i[3]=t*a+r*l,i[6]=t*o+r*u,i[1]=-r*n+t*s,i[4]=-r*a+t*l,i[7]=-r*o+t*u,this}translate(e,t){let r=this.elements;return r[0]+=e*r[2],r[3]+=e*r[5],r[6]+=e*r[8],r[1]+=t*r[2],r[4]+=t*r[5],r[7]+=t*r[8],this}equals(e){let t=this.elements,r=e.elements;for(let e=0;e<9;e++)if(t[e]!==r[e])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){let r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}function eT(){}eS.prototype.isMatrix3=!0,Object.assign(eT.prototype,{addEventListener:function(e,t){void 0===this._listeners&&(this._listeners={});let r=this._listeners;void 0===r[e]&&(r[e]=[]),-1===r[e].indexOf(t)&&r[e].push(t)},hasEventListener:function(e,t){if(void 0===this._listeners)return!1;let r=this._listeners;return void 0!==r[e]&&-1!==r[e].indexOf(t)},removeEventListener:function(e,t){if(void 0===this._listeners)return;let r=this._listeners[e];if(void 0!==r){let e=r.indexOf(t);-1!==e&&r.splice(e,1)}},dispatchEvent:function(e){if(void 0===this._listeners)return;let t=this._listeners[e.type];if(void 0!==t){e.target=this;let r=t.slice(0);for(let t=0,i=r.length;t<i;t++)r[t].call(this,e);e.target=null}}});let eL=new F,eA=new C;class eR{constructor(e=0,t=0,r=0,i=eR.DefaultOrder){this._x=e,this._y=t,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._order=i||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t,r){let i=R.clamp,n=e.elements,a=n[0],o=n[4],s=n[8],l=n[1],u=n[5],c=n[9],h=n[2],d=n[6],p=n[10];switch(t=t||this._order){case"XYZ":this._y=Math.asin(i(s,-1,1)),.9999999>Math.abs(s)?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-i(c,-1,1)),.9999999>Math.abs(c)?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(i(d,-1,1)),.9999999>Math.abs(d)?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-i(h,-1,1)),.9999999>Math.abs(h)?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(i(l,-1,1)),.9999999>Math.abs(l)?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-i(o,-1,1)),.9999999>Math.abs(o)?(this._x=Math.atan2(d,u),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,!1!==r&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return eL.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eL,t,r)}setFromVector3(e,t){return this.set(e.x,e.y,e.z,t||this._order)}reorder(e){return eA.setFromEuler(this),this.setFromQuaternion(eA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],void 0!==e[3]&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}toVector3(e){return e?e.set(this._x,this._y,this._z):new P(this._x,this._y,this._z)}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}}eR.prototype.isEuler=!0,eR.DefaultOrder="XYZ",eR.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];class eC{constructor(){this.mask=1}set(e){this.mask=1<<e}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}}let eP=0,eN=new P,eD=new C,eI=new F,ek=new P,eO=new P,eF=new P,eU=new C,ez=new P(1,0,0),eB=new P(0,1,0),eH=new P(0,0,1),eG={type:"added"},eV={type:"removed"};function eW(){Object.defineProperty(this,"id",{value:eP++}),this.uuid=R.generateUUID(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=eW.DefaultUp.clone();let e=new P,t=new eR,r=new C,i=new P(1,1,1);t._onChange(function(){r.setFromEuler(t,!1)}),r._onChange(function(){t.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new F},normalMatrix:{value:new eS}}),this.matrix=new F,this.matrixWorld=new F,this.matrixAutoUpdate=eW.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new eC,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}eW.DefaultUp=new P(0,1,0),eW.DefaultMatrixAutoUpdate=!0,eW.prototype=Object.assign(Object.create(eT.prototype),{constructor:eW,isObject3D:!0,onBeforeRender:function(){},onAfterRender:function(){},applyMatrix4:function(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)},applyQuaternion:function(e){return this.quaternion.premultiply(e),this},setRotationFromAxisAngle:function(e,t){this.quaternion.setFromAxisAngle(e,t)},setRotationFromEuler:function(e){this.quaternion.setFromEuler(e,!0)},setRotationFromMatrix:function(e){this.quaternion.setFromRotationMatrix(e)},setRotationFromQuaternion:function(e){this.quaternion.copy(e)},rotateOnAxis:function(e,t){return eD.setFromAxisAngle(e,t),this.quaternion.multiply(eD),this},rotateOnWorldAxis:function(e,t){return eD.setFromAxisAngle(e,t),this.quaternion.premultiply(eD),this},rotateX:function(e){return this.rotateOnAxis(ez,e)},rotateY:function(e){return this.rotateOnAxis(eB,e)},rotateZ:function(e){return this.rotateOnAxis(eH,e)},translateOnAxis:function(e,t){return eN.copy(e).applyQuaternion(this.quaternion),this.position.add(eN.multiplyScalar(t)),this},translateX:function(e){return this.translateOnAxis(ez,e)},translateY:function(e){return this.translateOnAxis(eB,e)},translateZ:function(e){return this.translateOnAxis(eH,e)},localToWorld:function(e){return e.applyMatrix4(this.matrixWorld)},worldToLocal:function(e){return e.applyMatrix4(eI.copy(this.matrixWorld).invert())},lookAt:function(e,t,r){e.isVector3?ek.copy(e):ek.set(e,t,r);let i=this.parent;this.updateWorldMatrix(!0,!1),eO.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?eI.lookAt(eO,ek,this.up):eI.lookAt(ek,eO,this.up),this.quaternion.setFromRotationMatrix(eI),i&&(eI.extractRotation(i.matrixWorld),eD.setFromRotationMatrix(eI),this.quaternion.premultiply(eD.invert()))},add:function(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?console.error("THREE.Object3D.add: object can't be added as a child of itself.",e):e&&e.isObject3D?(null!==e.parent&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(eG)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this},remove:function(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return -1!==t&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eV)),this},clear:function(){for(let e=0;e<this.children.length;e++){let t=this.children[e];t.parent=null,t.dispatchEvent(eV)}return this.children.length=0,this},attach:function(e){return this.updateWorldMatrix(!0,!1),eI.copy(this.matrixWorld).invert(),null!==e.parent&&(e.parent.updateWorldMatrix(!0,!1),eI.multiply(e.parent.matrixWorld)),e.applyMatrix4(eI),this.add(e),e.updateWorldMatrix(!1,!0),this},getObjectById:function(e){return this.getObjectByProperty("id",e)},getObjectByName:function(e){return this.getObjectByProperty("name",e)},getObjectByProperty:function(e,t){if(this[e]===t)return this;for(let r=0,i=this.children.length;r<i;r++){let i=this.children[r].getObjectByProperty(e,t);if(void 0!==i)return i}},getWorldPosition:function(e){return void 0===e&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),e=new P),this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)},getWorldQuaternion:function(e){return void 0===e&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),e=new C),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eO,e,eF),e},getWorldScale:function(e){return void 0===e&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),e=new P),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eO,eU,e),e},getWorldDirection:function(e){void 0===e&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),e=new P),this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()},raycast:function(){},traverse:function(e){e(this);let t=this.children;for(let r=0,i=t.length;r<i;r++)t[r].traverse(e)},traverseVisible:function(e){if(!1===this.visible)return;e(this);let t=this.children;for(let r=0,i=t.length;r<i;r++)t[r].traverseVisible(e)},traverseAncestors:function(e){let t=this.parent;null!==t&&(e(t),t.traverseAncestors(e))},updateMatrix:function(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0},updateMatrixWorld:function(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let r=0,i=t.length;r<i;r++)t[r].updateMatrixWorld(e)},updateWorldMatrix:function(e,t){let r=this.parent;if(!0===e&&null!==r&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),null===this.parent?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),!0===t){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0)}},toJSON:function(e){let t=void 0===e||"string"==typeof e,r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},r.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});let i={};function n(t,r){return void 0===t[r.uuid]&&(t[r.uuid]=r.toJSON(e)),r.uuid}if(i.uuid=this.uuid,i.type=this.type,""!==this.name&&(i.name=this.name),!0===this.castShadow&&(i.castShadow=!0),!0===this.receiveShadow&&(i.receiveShadow=!0),!1===this.visible&&(i.visible=!1),!1===this.frustumCulled&&(i.frustumCulled=!1),0!==this.renderOrder&&(i.renderOrder=this.renderOrder),"{}"!==JSON.stringify(this.userData)&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),!1===this.matrixAutoUpdate&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),null!==this.instanceColor&&(i.instanceColor=this.instanceColor.toJSON())),this.isMesh||this.isLine||this.isPoints){i.geometry=n(e.geometries,this.geometry);let t=this.geometry.parameters;if(void 0!==t&&void 0!==t.shapes){let r=t.shapes;if(Array.isArray(r))for(let t=0,i=r.length;t<i;t++){let i=r[t];n(e.shapes,i)}else n(e.shapes,r)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),void 0!==this.skeleton&&(n(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),void 0!==this.material)if(Array.isArray(this.material)){let t=[];for(let r=0,i=this.material.length;r<i;r++)t.push(n(e.materials,this.material[r]));i.material=t}else i.material=n(e.materials,this.material);if(this.children.length>0){i.children=[];for(let t=0;t<this.children.length;t++)i.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let t=0;t<this.animations.length;t++){let r=this.animations[t];i.animations.push(n(e.animations,r))}}if(t){let t=a(e.geometries),i=a(e.materials),n=a(e.textures),o=a(e.images),s=a(e.shapes),l=a(e.skeletons),u=a(e.animations);t.length>0&&(r.geometries=t),i.length>0&&(r.materials=i),n.length>0&&(r.textures=n),o.length>0&&(r.images=o),s.length>0&&(r.shapes=s),l.length>0&&(r.skeletons=l),u.length>0&&(r.animations=u)}return r.object=i,r;function a(e){let t=[];for(let r in e){let i=e[r];delete i.metadata,t.push(i)}return t}},clone:function(e){return new this.constructor().copy(this,e)},copy:function(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),!0===t)for(let t=0;t<e.children.length;t++){let r=e.children[t];this.add(r.clone())}return this}});class ej extends eW{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),null!==e.background&&(this.background=e.background.clone()),null!==e.environment&&(this.environment=e.environment.clone()),null!==e.fog&&(this.fog=e.fog.clone()),null!==e.overrideMaterial&&(this.overrideMaterial=e.overrideMaterial.clone()),this.autoUpdate=e.autoUpdate,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return null!==this.background&&(t.object.background=this.background.toJSON(e)),null!==this.environment&&(t.object.environment=this.environment.toJSON(e)),null!==this.fog&&(t.object.fog=this.fog.toJSON()),t}}function eq(){eW.call(this),this.type="Camera",this.matrixWorldInverse=new F,this.projectionMatrix=new F,this.projectionMatrixInverse=new F}function eX(e=50,t=1,r=.1,i=2e3){eq.call(this),this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}ej.prototype.isScene=!0,eq.prototype=Object.assign(Object.create(eW.prototype),{constructor:eq,isCamera:!0,copy:function(e,t){return eW.prototype.copy.call(this,e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this},getWorldDirection:function(e){void 0===e&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),e=new P),this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()},updateMatrixWorld:function(e){eW.prototype.updateMatrixWorld.call(this,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()},updateWorldMatrix:function(e,t){eW.prototype.updateWorldMatrix.call(this,e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()},clone:function(){return new this.constructor().copy(this)}}),eX.prototype=Object.assign(Object.create(eq.prototype),{constructor:eX,isPerspectiveCamera:!0,copy:function(e,t){return eq.prototype.copy.call(this,e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=null===e.view?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this},setFocalLength:function(e){let t=.5*this.getFilmHeight()/e;this.fov=2*R.RAD2DEG*Math.atan(t),this.updateProjectionMatrix()},getFocalLength:function(){let e=Math.tan(.5*R.DEG2RAD*this.fov);return .5*this.getFilmHeight()/e},getEffectiveFOV:function(){return 2*R.RAD2DEG*Math.atan(Math.tan(.5*R.DEG2RAD*this.fov)/this.zoom)},getFilmWidth:function(){return this.filmGauge*Math.min(this.aspect,1)},getFilmHeight:function(){return this.filmGauge/Math.max(this.aspect,1)},setViewOffset:function(e,t,r,i,n,a){this.aspect=e/t,null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()},clearViewOffset:function(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()},updateProjectionMatrix:function(){let e=this.near,t=e*Math.tan(.5*R.DEG2RAD*this.fov)/this.zoom,r=2*t,i=this.aspect*r,n=-.5*i,a=this.view;if(null!==this.view&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;n+=a.offsetX*i/e,t-=a.offsetY*r/o,i*=a.width/e,r*=a.height/o}let o=this.filmOffset;0!==o&&(n+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+i,t,t-r,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()},toJSON:function(e){let t=eW.prototype.toJSON.call(this,e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,null!==this.view&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}});let eY="300 es",eZ=function(t){let r;if(/^data:/i.test(t.src)||"undefined"==typeof HTMLCanvasElement)return t.src;if(t instanceof HTMLCanvasElement)r=t;else{void 0===e&&(e=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),e.width=t.width,e.height=t.height;let i=e.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),r=e}return r.width>2048||r.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),r.toDataURL("image/jpeg",.6)):r.toDataURL("image/png")},eK=0;class e$ extends eT{constructor(e=e$.DEFAULT_IMAGE,t=e$.DEFAULT_MAPPING,r=1001,i=1001,n=1006,a=1008,o=1023,s=1009,l=1,u=3e3){super(),Object.defineProperty(this,"id",{value:eK++}),this.uuid=R.generateUUID(),this.name="",this.image=e,this.mipmaps=[],this.mapping=t,this.wrapS=r,this.wrapT=i,this.magFilter=n,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=s,this.offset=new I(0,0),this.repeat=new I(1,1),this.center=new I(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new eS,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=u,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.image=e.image,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this}toJSON(e){let t=void 0===e||"string"==typeof e;if(!t&&void 0!==e.textures[this.uuid])return e.textures[this.uuid];let r={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(void 0!==this.image){let i=this.image;if(void 0===i.uuid&&(i.uuid=R.generateUUID()),!t&&void 0===e.images[i.uuid]){let t;if(Array.isArray(i)){t=[];for(let e=0,r=i.length;e<r;e++)i[e].isDataTexture?t.push(eQ(i[e].image)):t.push(eQ(i[e]))}else t=eQ(i);e.images[i.uuid]={uuid:i.uuid,url:t}}r.image=i.uuid}return t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(300!==this.mapping)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:1===Math.abs(Math.floor(e.x)%2)?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:1===Math.abs(Math.floor(e.y)%2)?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){!0===e&&this.version++}}function eQ(e){return"undefined"!=typeof HTMLImageElement&&e instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&e instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&e instanceof ImageBitmap?eZ(e):e.data?{data:Array.prototype.slice.call(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}e$.DEFAULT_IMAGE=void 0,e$.DEFAULT_MAPPING=300,e$.prototype.isTexture=!0;class eJ{constructor(e=0,t=0,r=0,i=1){this.x=e,this.y=t,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,i){return this.x=e,this.y=t,this.z=r,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=void 0!==e.w?e.w:1,this}add(e,t){return void 0!==t?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(e,t)):(this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this)}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e,t){return void 0!==t?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(e,t)):(this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this)}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,r=this.y,i=this.z,n=this.w,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*i+a[12]*n,this.y=a[1]*t+a[5]*r+a[9]*i+a[13]*n,this.z=a[2]*t+a[6]*r+a[10]*i+a[14]*n,this.w=a[3]*t+a[7]*r+a[11]*i+a[15]*n,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,i,n,a=e.elements,o=a[0],s=a[4],l=a[8],u=a[1],c=a[5],h=a[9],d=a[2],p=a[6],f=a[10];if(.01>Math.abs(s-u)&&.01>Math.abs(l-d)&&.01>Math.abs(h-p)){if(.1>Math.abs(s+u)&&.1>Math.abs(l+d)&&.1>Math.abs(h+p)&&.1>Math.abs(o+c+f-3))return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(c+1)/2,m=(f+1)/2,g=(s+u)/4,v=(l+d)/4,y=(h+p)/4;return e>a&&e>m?e<.01?(r=0,i=.707106781,n=.707106781):(i=g/(r=Math.sqrt(e)),n=v/r):a>m?a<.01?(r=.707106781,i=0,n=.707106781):(r=g/(i=Math.sqrt(a)),n=y/i):m<.01?(r=.707106781,i=.707106781,n=0):(r=v/(n=Math.sqrt(m)),i=y/n),this.set(r,i,n,t),this}let m=Math.sqrt((p-h)*(p-h)+(l-d)*(l-d)+(u-s)*(u-s));return .001>Math.abs(m)&&(m=1),this.x=(p-h)/m,this.y=(l-d)/m,this.z=(u-s)/m,this.w=Math.acos((o+c+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t,r){return void 0!==r&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}}eJ.prototype.isVector4=!0;class e0 extends eT{constructor(e,t,r){super(),this.width=e,this.height=t,this.depth=1,this.scissor=new eJ(0,0,e,t),this.scissorTest=!1,this.viewport=new eJ(0,0,e,t),r=r||{},this.texture=new e$(void 0,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.encoding),this.texture.image={},this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=1,this.texture.generateMipmaps=void 0!==r.generateMipmaps&&r.generateMipmaps,this.texture.minFilter=void 0!==r.minFilter?r.minFilter:1006,this.depthBuffer=void 0===r.depthBuffer||r.depthBuffer,this.stencilBuffer=void 0!==r.stencilBuffer&&r.stencilBuffer,this.depthTexture=void 0!==r.depthTexture?r.depthTexture:null}setTexture(e){e.image={width:this.width,height:this.height,depth:this.depth},this.texture=e}setSize(e,t,r=1){(this.width!==e||this.height!==t||this.depth!==r)&&(this.width=e,this.height=t,this.depth=r,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=r,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.depthTexture=e.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}e0.prototype.isWebGLRenderTarget=!0;let e1=0;function e2(){Object.defineProperty(this,"id",{value:e1++}),this.uuid=R.generateUUID(),this.name="",this.type="Material",this.fog=!0,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}function e3(e){let t={};for(let r in e)for(let i in t[r]={},e[r]){let n=e[r][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?t[r][i]=n.clone():Array.isArray(n)?t[r][i]=n.slice():t[r][i]=n}return t}function e4(e){let t={};for(let r=0;r<e.length;r++){let i=e3(e[r]);for(let e in i)t[e]=i[e]}return t}e2.prototype=Object.assign(Object.create(eT.prototype),{constructor:e2,isMaterial:!0,onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(e){if(void 0!==e)for(let t in e){let r=e[t];if(void 0===r){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}if("shading"===t){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=1===r;continue}let i=this[t];if(void 0===i){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(r):i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}},toJSON:function(e){let t=void 0===e||"string"==typeof e;t&&(e={textures:{},images:{}});let r={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};function i(e){let t=[];for(let r in e){let i=e[r];delete i.metadata,t.push(i)}return t}if(r.uuid=this.uuid,r.type=this.type,""!==this.name&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),void 0!==this.roughness&&(r.roughness=this.roughness),void 0!==this.metalness&&(r.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(r.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity&&1!==this.emissiveIntensity&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),void 0!==this.shininess&&(r.shininess=this.shininess),void 0!==this.clearcoat&&(r.clearcoat=this.clearcoat),void 0!==this.clearcoatRoughness&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,r.reflectivity=this.reflectivity,r.refractionRatio=this.refractionRatio,void 0!==this.combine&&(r.combine=this.combine),void 0!==this.envMapIntensity&&(r.envMapIntensity=this.envMapIntensity)),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),void 0!==this.size&&(r.size=this.size),null!==this.shadowSide&&(r.shadowSide=this.shadowSide),void 0!==this.sizeAttenuation&&(r.sizeAttenuation=this.sizeAttenuation),1!==this.blending&&(r.blending=this.blending),0!==this.side&&(r.side=this.side),this.vertexColors&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),!0===this.transparent&&(r.transparent=this.transparent),r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.stencilWrite=this.stencilWrite,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,this.rotation&&0!==this.rotation&&(r.rotation=this.rotation),!0===this.polygonOffset&&(r.polygonOffset=!0),0!==this.polygonOffsetFactor&&(r.polygonOffsetFactor=this.polygonOffsetFactor),0!==this.polygonOffsetUnits&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&1!==this.linewidth&&(r.linewidth=this.linewidth),void 0!==this.dashSize&&(r.dashSize=this.dashSize),void 0!==this.gapSize&&(r.gapSize=this.gapSize),void 0!==this.scale&&(r.scale=this.scale),!0===this.dithering&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),!0===this.alphaToCoverage&&(r.alphaToCoverage=this.alphaToCoverage),!0===this.premultipliedAlpha&&(r.premultipliedAlpha=this.premultipliedAlpha),!0===this.wireframe&&(r.wireframe=this.wireframe),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),"round"!==this.wireframeLinecap&&(r.wireframeLinecap=this.wireframeLinecap),"round"!==this.wireframeLinejoin&&(r.wireframeLinejoin=this.wireframeLinejoin),!0===this.morphTargets&&(r.morphTargets=!0),!0===this.morphNormals&&(r.morphNormals=!0),!0===this.skinning&&(r.skinning=!0),!0===this.flatShading&&(r.flatShading=this.flatShading),!1===this.visible&&(r.visible=!1),!1===this.toneMapped&&(r.toneMapped=!1),"{}"!==JSON.stringify(this.userData)&&(r.userData=this.userData),t){let t=i(e.textures),n=i(e.images);t.length>0&&(r.textures=t),n.length>0&&(r.images=n)}return r},clone:function(){return new this.constructor().copy(this)},copy:function(e){this.name=e.name,this.fog=e.fog,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(null!==t){let e=t.length;r=Array(e);for(let i=0;i!==e;++i)r[i]=t[i].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}}),Object.defineProperty(e2.prototype,"needsUpdate",{set:function(e){!0===e&&this.version++}});let e5=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`,e6=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;function e8(e){e2.call(this),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=e5,this.fragmentShader=e6,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,void 0!==e&&(void 0!==e.attributes&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(e))}e8.prototype=Object.create(e2.prototype),e8.prototype.constructor=e8,e8.prototype.isShaderMaterial=!0,e8.prototype.copy=function(e){return e2.prototype.copy.call(this,e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=e3(e.uniforms),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.lights=e.lights,this.clipping=e.clipping,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this},e8.prototype.toJSON=function(e){let t=e2.prototype.toJSON.call(this,e);for(let r in t.glslVersion=this.glslVersion,t.uniforms={},this.uniforms){let i=this.uniforms[r].value;i&&i.isTexture?t.uniforms[r]={type:"t",value:i.toJSON(e).uuid}:i&&i.isColor?t.uniforms[r]={type:"c",value:i.getHex()}:i&&i.isVector2?t.uniforms[r]={type:"v2",value:i.toArray()}:i&&i.isVector3?t.uniforms[r]={type:"v3",value:i.toArray()}:i&&i.isVector4?t.uniforms[r]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?t.uniforms[r]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?t.uniforms[r]={type:"m4",value:i.toArray()}:t.uniforms[r]={value:i}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;let r={};for(let e in this.extensions)!0===this.extensions[e]&&(r[e]=!0);return Object.keys(r).length>0&&(t.extensions=r),t};class e9{constructor(e=new P(Infinity,Infinity,Infinity),t=new P(-1/0,-1/0,-1/0)){this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=Infinity,r=Infinity,i=Infinity,n=-1/0,a=-1/0,o=-1/0;for(let s=0,l=e.length;s<l;s+=3){let l=e[s],u=e[s+1],c=e[s+2];l<t&&(t=l),u<r&&(r=u),c<i&&(i=c),l>n&&(n=l),u>a&&(a=u),c>o&&(o=c)}return this.min.set(t,r,i),this.max.set(n,a,o),this}setFromBufferAttribute(e){let t=Infinity,r=Infinity,i=Infinity,n=-1/0,a=-1/0,o=-1/0;for(let s=0,l=e.count;s<l;s++){let l=e.getX(s),u=e.getY(s),c=e.getZ(s);l<t&&(t=l),u<r&&(r=u),c<i&&(i=c),l>n&&(n=l),u>a&&(a=u),c>o&&(o=c)}return this.min.set(t,r,i),this.max.set(n,a,o),this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=te.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e){return this.makeEmpty(),this.expandByObject(e)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=Infinity,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return void 0===e&&(console.warn("THREE.Box3: .getCenter() target is now required"),e=new P),this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return void 0===e&&(console.warn("THREE.Box3: .getSize() target is now required"),e=new P),this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e){e.updateWorldMatrix(!1,!1);let t=e.geometry;void 0!==t&&(null===t.boundingBox&&t.computeBoundingBox(),tt.copy(t.boundingBox),tt.applyMatrix4(e.matrixWorld),this.union(tt));let r=e.children;for(let e=0,t=r.length;e<t;e++)this.expandByObject(r[e]);return this}containsPoint(e){return!(e.x<this.min.x)&&!(e.x>this.max.x)&&!(e.y<this.min.y)&&!(e.y>this.max.y)&&!(e.z<this.min.z)&&!(e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return void 0===t&&(console.warn("THREE.Box3: .getParameter() target is now required"),t=new P),t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x)&&!(e.min.x>this.max.x)&&!(e.max.y<this.min.y)&&!(e.min.y>this.max.y)&&!(e.max.z<this.min.z)&&!(e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,te),te.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tl),tu.subVectors(this.max,tl),tr.subVectors(e.a,tl),ti.subVectors(e.b,tl),tn.subVectors(e.c,tl),ta.subVectors(ti,tr),to.subVectors(tn,ti),ts.subVectors(tr,tn);let t=[0,-ta.z,ta.y,0,-to.z,to.y,0,-ts.z,ts.y,ta.z,0,-ta.x,to.z,0,-to.x,ts.z,0,-ts.x,-ta.y,ta.x,0,-to.y,to.x,0,-ts.y,ts.x,0];return!!td(t,tr,ti,tn,tu)&&!!td(t=[1,0,0,0,1,0,0,0,1],tr,ti,tn,tu)&&(tc.crossVectors(ta,to),td(t=[tc.x,tc.y,tc.z],tr,ti,tn,tu))}clampPoint(e,t){return void 0===t&&(console.warn("THREE.Box3: .clampPoint() target is now required"),t=new P),t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return te.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return void 0===e&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(e.center),e.radius=.5*this.getSize(te).length(),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(e7[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),e7[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),e7[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),e7[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),e7[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),e7[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),e7[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),e7[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(e7)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}e9.prototype.isBox3=!0;let e7=[new P,new P,new P,new P,new P,new P,new P,new P],te=new P,tt=new e9,tr=new P,ti=new P,tn=new P,ta=new P,to=new P,ts=new P,tl=new P,tu=new P,tc=new P,th=new P;function td(e,t,r,i,n){for(let a=0,o=e.length-3;a<=o;a+=3){th.fromArray(e,a);let o=n.x*Math.abs(th.x)+n.y*Math.abs(th.y)+n.z*Math.abs(th.z),s=t.dot(th),l=r.dot(th),u=i.dot(th);if(Math.max(-Math.max(s,l,u),Math.min(s,l,u))>o)return!1}return!0}let tp=new e9,tf=new P,tm=new P,tg=new P;class tv{constructor(e=new P,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;void 0!==t?r.copy(t):tp.setFromPoints(e).getCenter(r);let i=0;for(let t=0,n=e.length;t<n;t++)i=Math.max(i,r.distanceToSquared(e[t]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return void 0===t&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),t=new P),t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return(void 0===e&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),e=new e9),this.isEmpty())?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){tg.subVectors(e,this.center);let t=tg.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),r=(e-this.radius)*.5;this.center.add(tg.multiplyScalar(r/e)),this.radius+=r}return this}union(e){return tm.subVectors(e.center,this.center).normalize().multiplyScalar(e.radius),this.expandByPoint(tf.copy(e.center).add(tm)),this.expandByPoint(tf.copy(e.center).sub(tm)),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}let ty=new P,tx=new P,tb=new P,tw=new P,t_=new P,tM=new P,tE=new P;class tS{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return void 0===t&&(console.warn("THREE.Ray: .at() target is now required"),t=new P),t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ty)),this}closestPointToPoint(e,t){void 0===t&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),t=new P),t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(r).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ty.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ty.copy(this.direction).multiplyScalar(t).add(this.origin),ty.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){let n,a,o,s;tx.copy(e).add(t).multiplyScalar(.5),tb.copy(t).sub(e).normalize(),tw.copy(this.origin).sub(tx);let l=.5*e.distanceTo(t),u=-this.direction.dot(tb),c=tw.dot(this.direction),h=-tw.dot(tb),d=tw.lengthSq(),p=Math.abs(1-u*u);if(p>0)if(n=u*h-c,a=u*c-h,s=l*p,n>=0)if(a>=-s)if(a<=s){let e=1/p;n*=e,a*=e,o=n*(n+u*a+2*c)+a*(u*n+a+2*h)+d}else o=-(n=Math.max(0,-(u*(a=l)+c)))*n+a*(a+2*h)+d;else o=-(n=Math.max(0,-(u*(a=-l)+c)))*n+a*(a+2*h)+d;else a<=-s?(a=(n=Math.max(0,-(-u*l+c)))>0?-l:Math.min(Math.max(-l,-h),l),o=-n*n+a*(a+2*h)+d):a<=s?(n=0,o=(a=Math.min(Math.max(-l,-h),l))*(a+2*h)+d):(a=(n=Math.max(0,-(u*l+c)))>0?l:Math.min(Math.max(-l,-h),l),o=-n*n+a*(a+2*h)+d);else a=u>0?-l:l,o=-(n=Math.max(0,-(u*a+c)))*n+a*(a+2*h)+d;return r&&r.copy(this.direction).multiplyScalar(n).add(this.origin),i&&i.copy(tb).multiplyScalar(a).add(tx),o}intersectSphere(e,t){ty.subVectors(e.center,this.origin);let r=ty.dot(this.direction),i=ty.dot(ty)-r*r,n=e.radius*e.radius;if(i>n)return null;let a=Math.sqrt(n-i),o=r-a,s=r+a;return o<0&&s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(0===t)return 0===e.distanceToPoint(this.origin)?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return null===r?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return!!(0===t||e.normal.dot(this.direction)*t<0)}intersectBox(e,t){let r,i,n,a,o,s,l=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,h=this.origin;return(l>=0?(r=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l):(r=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l),u>=0?(n=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(n=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),r>a||n>i||((n>r||r!=r)&&(r=n),(a<i||i!=i)&&(i=a),c>=0?(o=(e.min.z-h.z)*c,s=(e.max.z-h.z)*c):(o=(e.max.z-h.z)*c,s=(e.min.z-h.z)*c),r>s||o>i||((o>r||r!=r)&&(r=o),(s<i||i!=i)&&(i=s),i<0)))?null:this.at(r>=0?r:i,t)}intersectsBox(e){return null!==this.intersectBox(e,ty)}intersectTriangle(e,t,r,i,n){let a;t_.subVectors(t,e),tM.subVectors(r,e),tE.crossVectors(t_,tM);let o=this.direction.dot(tE);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}tw.subVectors(this.origin,e);let s=a*this.direction.dot(tM.crossVectors(tw,tM));if(s<0)return null;let l=a*this.direction.dot(t_.cross(tw));if(l<0||s+l>o)return null;let u=-a*tw.dot(tE);return u<0?null:this.at(u/o,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}let tT=new P,tL=new P,tA=new eS;class tR{constructor(e=new P(1,0,0),t=0){this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=tT.subVectors(r,t).cross(tL.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return void 0===t&&(console.warn("THREE.Plane: .projectPoint() target is now required"),t=new P),t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){void 0===t&&(console.warn("THREE.Plane: .intersectLine() target is now required"),t=new P);let r=e.delta(tT),i=this.normal.dot(r);if(0===i)return 0===this.distanceToPoint(e.start)?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/i;return n<0||n>1?null:t.copy(r).multiplyScalar(n).add(e.start)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return void 0===e&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),e=new P),e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||tA.getNormalMatrix(e),i=this.coplanarPoint(tT).applyMatrix4(e),n=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}tR.prototype.isPlane=!0;let tC=new P,tP=new P,tN=new P,tD=new P,tI=new P,tk=new P,tO=new P,tF=new P,tU=new P,tz=new P;class tB{constructor(e=new P,t=new P,r=new P){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,i){void 0===i&&(console.warn("THREE.Triangle: .getNormal() target is now required"),i=new P),i.subVectors(r,t),tC.subVectors(e,t),i.cross(tC);let n=i.lengthSq();return n>0?i.multiplyScalar(1/Math.sqrt(n)):i.set(0,0,0)}static getBarycoord(e,t,r,i,n){tC.subVectors(i,t),tP.subVectors(r,t),tN.subVectors(e,t);let a=tC.dot(tC),o=tC.dot(tP),s=tC.dot(tN),l=tP.dot(tP),u=tP.dot(tN),c=a*l-o*o;if(void 0===n&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),n=new P),0===c)return n.set(-2,-1,-1);let h=1/c,d=(l*s-o*u)*h,p=(a*u-o*s)*h;return n.set(1-d-p,p,d)}static containsPoint(e,t,r,i){return this.getBarycoord(e,t,r,i,tD),tD.x>=0&&tD.y>=0&&tD.x+tD.y<=1}static getUV(e,t,r,i,n,a,o,s){return this.getBarycoord(e,t,r,i,tD),s.set(0,0),s.addScaledVector(n,tD.x),s.addScaledVector(a,tD.y),s.addScaledVector(o,tD.z),s}static isFrontFacing(e,t,r,i){return tC.subVectors(r,t),tP.subVectors(e,t),0>tC.cross(tP).dot(i)}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,i){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[i]),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tC.subVectors(this.c,this.b),tP.subVectors(this.a,this.b),.5*tC.cross(tP).length()}getMidpoint(e){return void 0===e&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),e=new P),e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tB.getNormal(this.a,this.b,this.c,e)}getPlane(e){return void 0===e&&(console.warn("THREE.Triangle: .getPlane() target is now required"),e=new tR),e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tB.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,r,i,n){return tB.getUV(e,this.a,this.b,this.c,t,r,i,n)}containsPoint(e){return tB.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tB.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let r,i;void 0===t&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),t=new P);let n=this.a,a=this.b,o=this.c;tI.subVectors(a,n),tk.subVectors(o,n),tF.subVectors(e,n);let s=tI.dot(tF),l=tk.dot(tF);if(s<=0&&l<=0)return t.copy(n);tU.subVectors(e,a);let u=tI.dot(tU),c=tk.dot(tU);if(u>=0&&c<=u)return t.copy(a);let h=s*c-u*l;if(h<=0&&s>=0&&u<=0)return r=s/(s-u),t.copy(n).addScaledVector(tI,r);tz.subVectors(e,o);let d=tI.dot(tz),p=tk.dot(tz);if(p>=0&&d<=p)return t.copy(o);let f=d*l-s*p;if(f<=0&&l>=0&&p<=0)return i=l/(l-p),t.copy(n).addScaledVector(tk,i);let m=u*p-d*c;if(m<=0&&c-u>=0&&d-p>=0)return tO.subVectors(o,a),i=(c-u)/(c-u+(d-p)),t.copy(a).addScaledVector(tO,i);let g=1/(m+f+h);return r=f*g,i=h*g,t.copy(n).addScaledVector(tI,r).addScaledVector(tk,i)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}let tH={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},tG={h:0,s:0,l:0},tV={h:0,s:0,l:0};function tW(e,t,r){return(r<0&&(r+=1),r>1&&(r-=1),r<1/6)?e+(t-e)*6*r:r<.5?t:r<2/3?e+(t-e)*6*(2/3-r):e}function tj(e){return e<.04045?.0773993808*e:Math.pow(.9478672986*e+.0521327014,2.4)}function tq(e){return e<.0031308?12.92*e:1.055*Math.pow(e,.41666)-.055}class tX{constructor(e,t,r){if(void 0===t&&void 0===r)return this.set(e);return this.setRGB(e,t,r)}set(e){return e&&e.isColor?this.copy(e):"number"==typeof e?this.setHex(e):"string"==typeof e&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,this}setRGB(e,t,r){return this.r=e,this.g=t,this.b=r,this}setHSL(e,t,r){if(e=R.euclideanModulo(e,1),t=R.clamp(t,0,1),r=R.clamp(r,0,1),0===t)this.r=this.g=this.b=r;else{let i=r<=.5?r*(1+t):r+t-r*t,n=2*r-i;this.r=tW(n,i,e+1/3),this.g=tW(n,i,e),this.b=tW(n,i,e-1/3)}return this}setStyle(e){let t;function r(t){void 0!==t&&1>parseFloat(t)&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}if(t=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let e,i=t[1],n=t[2];switch(i){case"rgb":case"rgba":if(e=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return this.r=Math.min(255,parseInt(e[1],10))/255,this.g=Math.min(255,parseInt(e[2],10))/255,this.b=Math.min(255,parseInt(e[3],10))/255,r(e[4]),this;if(e=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n))return this.r=Math.min(100,parseInt(e[1],10))/100,this.g=Math.min(100,parseInt(e[2],10))/100,this.b=Math.min(100,parseInt(e[3],10))/100,r(e[4]),this;break;case"hsl":case"hsla":if(e=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(n)){let t=parseFloat(e[1])/360,i=parseInt(e[2],10)/100,n=parseInt(e[3],10)/100;return r(e[4]),this.setHSL(t,i,n)}}}else if(t=/^\#([A-Fa-f\d]+)$/.exec(e)){let e=t[1],r=e.length;if(3===r)return this.r=parseInt(e.charAt(0)+e.charAt(0),16)/255,this.g=parseInt(e.charAt(1)+e.charAt(1),16)/255,this.b=parseInt(e.charAt(2)+e.charAt(2),16)/255,this;if(6===r)return this.r=parseInt(e.charAt(0)+e.charAt(1),16)/255,this.g=parseInt(e.charAt(2)+e.charAt(3),16)/255,this.b=parseInt(e.charAt(4)+e.charAt(5),16)/255,this}return e&&e.length>0?this.setColorName(e):this}setColorName(e){let t=tH[e];return void 0!==t?this.setHex(t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copyGammaToLinear(e,t=2){return this.r=Math.pow(e.r,t),this.g=Math.pow(e.g,t),this.b=Math.pow(e.b,t),this}copyLinearToGamma(e,t=2){let r=t>0?1/t:1;return this.r=Math.pow(e.r,r),this.g=Math.pow(e.g,r),this.b=Math.pow(e.b,r),this}convertGammaToLinear(e){return this.copyGammaToLinear(this,e),this}convertLinearToGamma(e){return this.copyLinearToGamma(this,e),this}copySRGBToLinear(e){return this.r=tj(e.r),this.g=tj(e.g),this.b=tj(e.b),this}copyLinearToSRGB(e){return this.r=tq(e.r),this.g=tq(e.g),this.b=tq(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return 255*this.r<<16^255*this.g<<8^255*this.b}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(e){let t,r;void 0===e&&(console.warn("THREE.Color: .getHSL() target is now required"),e={h:0,s:0,l:0});let i=this.r,n=this.g,a=this.b,o=Math.max(i,n,a),s=Math.min(i,n,a),l=(s+o)/2;if(s===o)t=0,r=0;else{let e=o-s;switch(r=l<=.5?e/(o+s):e/(2-o-s),o){case i:t=(n-a)/e+6*(n<a);break;case n:t=(a-i)/e+2;break;case a:t=(i-n)/e+4}t/=6}return e.h=t,e.s=r,e.l=l,e}getStyle(){return"rgb("+(255*this.r|0)+","+(255*this.g|0)+","+(255*this.b|0)+")"}offsetHSL(e,t,r){return this.getHSL(tG),tG.h+=e,tG.s+=t,tG.l+=r,this.setHSL(tG.h,tG.s,tG.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(tG),e.getHSL(tV);let r=R.lerp(tG.h,tV.h,t),i=R.lerp(tG.s,tV.s,t),n=R.lerp(tG.l,tV.l,t);return this.setHSL(r,i,n),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),!0===e.normalized&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}}tX.NAMES=tH,tX.prototype.isColor=!0,tX.prototype.r=1,tX.prototype.g=1,tX.prototype.b=1;class tY extends e2{constructor(e){super(),this.type="MeshBasicMaterial",this.color=new tX(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this}}tY.prototype.isMeshBasicMaterial=!0;let tZ=new P,tK=new I;function t$(e,t,r){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=e,this.itemSize=t,this.count=void 0!==e?e.length/t:0,this.normalized=!0===r,this.usage=35044,this.updateRange={offset:0,count:-1},this.version=0}function tQ(e,t,r){t$.call(this,new Int8Array(e),t,r)}function tJ(e,t,r){t$.call(this,new Uint8Array(e),t,r)}function t0(e,t,r){t$.call(this,new Uint8ClampedArray(e),t,r)}function t1(e,t,r){t$.call(this,new Int16Array(e),t,r)}function t2(e,t,r){t$.call(this,new Uint16Array(e),t,r)}function t3(e,t,r){t$.call(this,new Int32Array(e),t,r)}function t4(e,t,r){t$.call(this,new Uint32Array(e),t,r)}function t5(e,t,r){t$.call(this,new Uint16Array(e),t,r)}function t6(e,t,r){t$.call(this,new Float32Array(e),t,r)}function t8(e,t,r){t$.call(this,new Float64Array(e),t,r)}function t9(e){if(0===e.length)return-1/0;let t=e[0];for(let r=1,i=e.length;r<i;++r)e[r]>t&&(t=e[r]);return t}Object.defineProperty(t$.prototype,"needsUpdate",{set:function(e){!0===e&&this.version++}}),Object.assign(t$.prototype,{isBufferAttribute:!0,onUploadCallback:function(){},setUsage:function(e){return this.usage=e,this},copy:function(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this},copyAt:function(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,n=this.itemSize;i<n;i++)this.array[e+i]=t.array[r+i];return this},copyArray:function(e){return this.array.set(e),this},copyColorsArray:function(e){let t=this.array,r=0;for(let i=0,n=e.length;i<n;i++){let n=e[i];void 0===n&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",i),n=new tX),t[r++]=n.r,t[r++]=n.g,t[r++]=n.b}return this},copyVector2sArray:function(e){let t=this.array,r=0;for(let i=0,n=e.length;i<n;i++){let n=e[i];void 0===n&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",i),n=new I),t[r++]=n.x,t[r++]=n.y}return this},copyVector3sArray:function(e){let t=this.array,r=0;for(let i=0,n=e.length;i<n;i++){let n=e[i];void 0===n&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",i),n=new P),t[r++]=n.x,t[r++]=n.y,t[r++]=n.z}return this},copyVector4sArray:function(e){let t=this.array,r=0;for(let i=0,n=e.length;i<n;i++){let n=e[i];void 0===n&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",i),n=new eJ),t[r++]=n.x,t[r++]=n.y,t[r++]=n.z,t[r++]=n.w}return this},applyMatrix3:function(e){if(2===this.itemSize)for(let t=0,r=this.count;t<r;t++)tK.fromBufferAttribute(this,t),tK.applyMatrix3(e),this.setXY(t,tK.x,tK.y);else if(3===this.itemSize)for(let t=0,r=this.count;t<r;t++)tZ.fromBufferAttribute(this,t),tZ.applyMatrix3(e),this.setXYZ(t,tZ.x,tZ.y,tZ.z);return this},applyMatrix4:function(e){for(let t=0,r=this.count;t<r;t++)tZ.x=this.getX(t),tZ.y=this.getY(t),tZ.z=this.getZ(t),tZ.applyMatrix4(e),this.setXYZ(t,tZ.x,tZ.y,tZ.z);return this},applyNormalMatrix:function(e){for(let t=0,r=this.count;t<r;t++)tZ.x=this.getX(t),tZ.y=this.getY(t),tZ.z=this.getZ(t),tZ.applyNormalMatrix(e),this.setXYZ(t,tZ.x,tZ.y,tZ.z);return this},transformDirection:function(e){for(let t=0,r=this.count;t<r;t++)tZ.x=this.getX(t),tZ.y=this.getY(t),tZ.z=this.getZ(t),tZ.transformDirection(e),this.setXYZ(t,tZ.x,tZ.y,tZ.z);return this},set:function(e,t=0){return this.array.set(e,t),this},getX:function(e){return this.array[e*this.itemSize]},setX:function(e,t){return this.array[e*this.itemSize]=t,this},getY:function(e){return this.array[e*this.itemSize+1]},setY:function(e,t){return this.array[e*this.itemSize+1]=t,this},getZ:function(e){return this.array[e*this.itemSize+2]},setZ:function(e,t){return this.array[e*this.itemSize+2]=t,this},getW:function(e){return this.array[e*this.itemSize+3]},setW:function(e,t){return this.array[e*this.itemSize+3]=t,this},setXY:function(e,t,r){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=r,this},setXYZ:function(e,t,r,i){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this},setXYZW:function(e,t,r,i,n){return e*=this.itemSize,this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=n,this},onUpload:function(e){return this.onUploadCallback=e,this},clone:function(){return new this.constructor(this.array,this.itemSize).copy(this)},toJSON:function(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return""!==this.name&&(e.name=this.name),35044!==this.usage&&(e.usage=this.usage),(0!==this.updateRange.offset||-1!==this.updateRange.count)&&(e.updateRange=this.updateRange),e}}),tQ.prototype=Object.create(t$.prototype),tQ.prototype.constructor=tQ,tJ.prototype=Object.create(t$.prototype),tJ.prototype.constructor=tJ,t0.prototype=Object.create(t$.prototype),t0.prototype.constructor=t0,t1.prototype=Object.create(t$.prototype),t1.prototype.constructor=t1,t2.prototype=Object.create(t$.prototype),t2.prototype.constructor=t2,t3.prototype=Object.create(t$.prototype),t3.prototype.constructor=t3,t4.prototype=Object.create(t$.prototype),t4.prototype.constructor=t4,t5.prototype=Object.create(t$.prototype),t5.prototype.constructor=t5,t5.prototype.isFloat16BufferAttribute=!0,t6.prototype=Object.create(t$.prototype),t6.prototype.constructor=t6,t8.prototype=Object.create(t$.prototype),t8.prototype.constructor=t8;let t7=0,re=new F,rt=new eW,rr=new P,ri=new e9,rn=new e9,ra=new P;function ro(){Object.defineProperty(this,"id",{value:t7++}),this.uuid=R.generateUUID(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}ro.prototype=Object.assign(Object.create(eT.prototype),{constructor:ro,isBufferGeometry:!0,getIndex:function(){return this.index},setIndex:function(e){return Array.isArray(e)?this.index=new(t9(e)>65535?t4:t2)(e,1):this.index=e,this},getAttribute:function(e){return this.attributes[e]},setAttribute:function(e,t){return this.attributes[e]=t,this},deleteAttribute:function(e){return delete this.attributes[e],this},hasAttribute:function(e){return void 0!==this.attributes[e]},addGroup:function(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})},clearGroups:function(){this.groups=[]},setDrawRange:function(e,t){this.drawRange.start=e,this.drawRange.count=t},applyMatrix4:function(e){let t=this.attributes.position;void 0!==t&&(t.applyMatrix4(e),t.needsUpdate=!0);let r=this.attributes.normal;if(void 0!==r){let t=new eS().getNormalMatrix(e);r.applyNormalMatrix(t),r.needsUpdate=!0}let i=this.attributes.tangent;return void 0!==i&&(i.transformDirection(e),i.needsUpdate=!0),null!==this.boundingBox&&this.computeBoundingBox(),null!==this.boundingSphere&&this.computeBoundingSphere(),this},rotateX:function(e){return re.makeRotationX(e),this.applyMatrix4(re),this},rotateY:function(e){return re.makeRotationY(e),this.applyMatrix4(re),this},rotateZ:function(e){return re.makeRotationZ(e),this.applyMatrix4(re),this},translate:function(e,t,r){return re.makeTranslation(e,t,r),this.applyMatrix4(re),this},scale:function(e,t,r){return re.makeScale(e,t,r),this.applyMatrix4(re),this},lookAt:function(e){return rt.lookAt(e),rt.updateMatrix(),this.applyMatrix4(rt.matrix),this},center:function(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this},setFromPoints:function(e){let t=[];for(let r=0,i=e.length;r<i;r++){let i=e[r];t.push(i.x,i.y,i.z||0)}return this.setAttribute("position",new t6(t,3)),this},computeBoundingBox:function(){null===this.boundingBox&&(this.boundingBox=new e9);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(Infinity,Infinity,Infinity));return}if(void 0!==e){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,r=t.length;e<r;e++){let r=t[e];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(ra),ra.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)},computeBoundingSphere:function(){null===this.boundingSphere&&(this.boundingSphere=new tv);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let r=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let e=0,r=t.length;e<r;e++){let r=t[e];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(ri.min,rn.min),ri.expandByPoint(ra),ra.addVectors(ri.max,rn.max),ri.expandByPoint(ra)):(ri.expandByPoint(rn.min),ri.expandByPoint(rn.max))}ri.getCenter(r);let i=0;for(let t=0,n=e.count;t<n;t++)ra.fromBufferAttribute(e,t),i=Math.max(i,r.distanceToSquared(ra));if(t)for(let n=0,a=t.length;n<a;n++){let a=t[n],o=this.morphTargetsRelative;for(let t=0,n=a.count;t<n;t++)ra.fromBufferAttribute(a,t),o&&(rr.fromBufferAttribute(e,t),ra.add(rr)),i=Math.max(i,r.distanceToSquared(ra))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}},computeFaceNormals:function(){},computeTangents:function(){let e=this.index,t=this.attributes;if(null===e||void 0===t.position||void 0===t.normal||void 0===t.uv)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let r=e.array,i=t.position.array,n=t.normal.array,a=t.uv.array,o=i.length/3;void 0===t.tangent&&this.setAttribute("tangent",new t$(new Float32Array(4*o),4));let s=t.tangent.array,l=[],u=[];for(let e=0;e<o;e++)l[e]=new P,u[e]=new P;let c=new P,h=new P,d=new P,p=new I,f=new I,m=new I,g=new P,v=new P,y=this.groups;0===y.length&&(y=[{start:0,count:r.length}]);for(let e=0,t=y.length;e<t;++e){let t=y[e],n=t.start,o=t.count;for(let e=n,t=n+o;e<t;e+=3)!function(e,t,r){c.fromArray(i,3*e),h.fromArray(i,3*t),d.fromArray(i,3*r),p.fromArray(a,2*e),f.fromArray(a,2*t),m.fromArray(a,2*r),h.sub(c),d.sub(c),f.sub(p),m.sub(p);let n=1/(f.x*m.y-m.x*f.y);isFinite(n)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(n),v.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(n),l[e].add(g),l[t].add(g),l[r].add(g),u[e].add(v),u[t].add(v),u[r].add(v))}(r[e+0],r[e+1],r[e+2])}let x=new P,b=new P,w=new P,_=new P;function M(e){w.fromArray(n,3*e),_.copy(w);let t=l[e];x.copy(t),x.sub(w.multiplyScalar(w.dot(t))).normalize(),b.crossVectors(_,t);let r=b.dot(u[e]);s[4*e]=x.x,s[4*e+1]=x.y,s[4*e+2]=x.z,s[4*e+3]=r<0?-1:1}for(let e=0,t=y.length;e<t;++e){let t=y[e],i=t.start,n=t.count;for(let e=i,t=i+n;e<t;e+=3)M(r[e+0]),M(r[e+1]),M(r[e+2])}},computeVertexNormals:function(){let e=this.index,t=this.getAttribute("position");if(void 0!==t){let r=this.getAttribute("normal");if(void 0===r)r=new t$(new Float32Array(3*t.count),3),this.setAttribute("normal",r);else for(let e=0,t=r.count;e<t;e++)r.setXYZ(e,0,0,0);let i=new P,n=new P,a=new P,o=new P,s=new P,l=new P,u=new P,c=new P;if(e)for(let h=0,d=e.count;h<d;h+=3){let d=e.getX(h+0),p=e.getX(h+1),f=e.getX(h+2);i.fromBufferAttribute(t,d),n.fromBufferAttribute(t,p),a.fromBufferAttribute(t,f),u.subVectors(a,n),c.subVectors(i,n),u.cross(c),o.fromBufferAttribute(r,d),s.fromBufferAttribute(r,p),l.fromBufferAttribute(r,f),o.add(u),s.add(u),l.add(u),r.setXYZ(d,o.x,o.y,o.z),r.setXYZ(p,s.x,s.y,s.z),r.setXYZ(f,l.x,l.y,l.z)}else for(let e=0,o=t.count;e<o;e+=3)i.fromBufferAttribute(t,e+0),n.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),u.subVectors(a,n),c.subVectors(i,n),u.cross(c),r.setXYZ(e+0,u.x,u.y,u.z),r.setXYZ(e+1,u.x,u.y,u.z),r.setXYZ(e+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}},merge:function(e,t){if(!(e&&e.isBufferGeometry))return void console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",e);void 0===t&&(t=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));let r=this.attributes;for(let i in r){if(void 0===e.attributes[i])continue;let n=r[i].array,a=e.attributes[i],o=a.array,s=a.itemSize*t,l=Math.min(o.length,n.length-s);for(let e=0,t=s;e<l;e++,t++)n[t]=o[e]}return this},normalizeNormals:function(){let e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)ra.fromBufferAttribute(e,t),ra.normalize(),e.setXYZ(t,ra.x,ra.y,ra.z)},toNonIndexed:function(){function e(e,t){let r=e.array,i=e.itemSize,n=e.normalized,a=new r.constructor(t.length*i),o=0,s=0;for(let e=0,n=t.length;e<n;e++){o=t[e]*i;for(let e=0;e<i;e++)a[s++]=r[o++]}return new t$(a,i,n)}if(null===this.index)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new ro,r=this.index.array,i=this.attributes;for(let n in i){let a=e(i[n],r);t.setAttribute(n,a)}let n=this.morphAttributes;for(let i in n){let a=[],o=n[i];for(let t=0,i=o.length;t<i;t++){let i=e(o[t],r);a.push(i)}t.morphAttributes[i]=a}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let e=0,r=a.length;e<r;e++){let r=a[e];t.addGroup(r.start,r.count,r.materialIndex)}return t},toJSON:function(){let e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,""!==this.name&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),void 0!==this.parameters){let t=this.parameters;for(let r in t)void 0!==t[r]&&(e[r]=t[r]);return e}e.data={attributes:{}};let t=this.index;null!==t&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let r=this.attributes;for(let t in r){let i=r[t];e.data.attributes[t]=i.toJSON(e.data)}let i={},n=!1;for(let t in this.morphAttributes){let r=this.morphAttributes[t],a=[];for(let t=0,i=r.length;t<i;t++){let i=r[t];a.push(i.toJSON(e.data))}a.length>0&&(i[t]=a,n=!0)}n&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return null!==o&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e},clone:function(){return new ro().copy(this)},copy:function(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let r=e.index;null!==r&&this.setIndex(r.clone(t));let i=e.attributes;for(let e in i){let r=i[e];this.setAttribute(e,r.clone(t))}let n=e.morphAttributes;for(let e in n){let r=[],i=n[e];for(let e=0,n=i.length;e<n;e++)r.push(i[e].clone(t));this.morphAttributes[e]=r}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;null!==o&&(this.boundingBox=o.clone());let s=e.boundingSphere;return null!==s&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this},dispose:function(){this.dispatchEvent({type:"dispose"})}});let rs=new F,rl=new tS,ru=new tv,rc=new P,rh=new P,rd=new P,rp=new P,rf=new P,rm=new P,rg=new P,rv=new P,ry=new P,rx=new I,rb=new I,rw=new I,r_=new P,rM=new P;function rE(e=new ro,t=new tY){eW.call(this),this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}function rS(e,t,r,i,n,a,o,s,l,u,c,h){rc.fromBufferAttribute(n,u),rh.fromBufferAttribute(n,c),rd.fromBufferAttribute(n,h);let d=e.morphTargetInfluences;if(t.morphTargets&&a&&d){rg.set(0,0,0),rv.set(0,0,0),ry.set(0,0,0);for(let e=0,t=a.length;e<t;e++){let t=d[e],r=a[e];0!==t&&(rp.fromBufferAttribute(r,u),rf.fromBufferAttribute(r,c),rm.fromBufferAttribute(r,h),o?(rg.addScaledVector(rp,t),rv.addScaledVector(rf,t),ry.addScaledVector(rm,t)):(rg.addScaledVector(rp.sub(rc),t),rv.addScaledVector(rf.sub(rh),t),ry.addScaledVector(rm.sub(rd),t)))}rc.add(rg),rh.add(rv),rd.add(ry)}e.isSkinnedMesh&&t.skinning&&(e.boneTransform(u,rc),e.boneTransform(c,rh),e.boneTransform(h,rd));let p=function(e,t,r,i,n,a,o,s){if(null===(1===t.side?i.intersectTriangle(o,a,n,!0,s):i.intersectTriangle(n,a,o,2!==t.side,s)))return null;rM.copy(s),rM.applyMatrix4(e.matrixWorld);let l=r.ray.origin.distanceTo(rM);return l<r.near||l>r.far?null:{distance:l,point:rM.clone(),object:e}}(e,t,r,i,rc,rh,rd,r_);if(p){s&&(rx.fromBufferAttribute(s,u),rb.fromBufferAttribute(s,c),rw.fromBufferAttribute(s,h),p.uv=tB.getUV(r_,rc,rh,rd,rx,rb,rw,new I)),l&&(rx.fromBufferAttribute(l,u),rb.fromBufferAttribute(l,c),rw.fromBufferAttribute(l,h),p.uv2=tB.getUV(r_,rc,rh,rd,rx,rb,rw,new I));let e={a:u,b:c,c:h,normal:new P,materialIndex:0};tB.getNormal(rc,rh,rd,e.normal),p.face=e}return p}rE.prototype=Object.assign(Object.create(eW.prototype),{constructor:rE,isMesh:!0,copy:function(e){return eW.prototype.copy.call(this,e),void 0!==e.morphTargetInfluences&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),void 0!==e.morphTargetDictionary&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this},updateMorphTargets:function(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,r=Object.keys(t);if(r.length>0){let e=t[r[0]];if(void 0!==e){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,r=e.length;t<r;t++){let r=e[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=t}}}}else{let t=e.morphTargets;void 0!==t&&t.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}},raycast:function(e,t){let r,i=this.geometry,n=this.material,a=this.matrixWorld;if(void 0!==n){if((null===i.boundingSphere&&i.computeBoundingSphere(),ru.copy(i.boundingSphere),ru.applyMatrix4(a),!1!==e.ray.intersectsSphere(ru))&&(rs.copy(a).invert(),rl.copy(e.ray).applyMatrix4(rs),null===i.boundingBox||!1!==rl.intersectsBox(i.boundingBox)))if(i.isBufferGeometry){let a=i.index,o=i.attributes.position,s=i.morphAttributes.position,l=i.morphTargetsRelative,u=i.attributes.uv,c=i.attributes.uv2,h=i.groups,d=i.drawRange;if(null!==a)if(Array.isArray(n))for(let i=0,p=h.length;i<p;i++){let p=h[i],f=n[p.materialIndex],m=Math.max(p.start,d.start),g=Math.min(p.start+p.count,d.start+d.count);for(let i=m;i<g;i+=3)(r=rS(this,f,e,rl,o,s,l,u,c,a.getX(i),a.getX(i+1),a.getX(i+2)))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=p.materialIndex,t.push(r))}else{let i=Math.max(0,d.start),h=Math.min(a.count,d.start+d.count);for(let d=i;d<h;d+=3)(r=rS(this,n,e,rl,o,s,l,u,c,a.getX(d),a.getX(d+1),a.getX(d+2)))&&(r.faceIndex=Math.floor(d/3),t.push(r))}else if(void 0!==o)if(Array.isArray(n))for(let i=0,a=h.length;i<a;i++){let a=h[i],p=n[a.materialIndex],f=Math.max(a.start,d.start),m=Math.min(a.start+a.count,d.start+d.count);for(let i=f;i<m;i+=3)(r=rS(this,p,e,rl,o,s,l,u,c,i,i+1,i+2))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=a.materialIndex,t.push(r))}else{let i=Math.max(0,d.start),a=Math.min(o.count,d.start+d.count);for(let h=i;h<a;h+=3)(r=rS(this,n,e,rl,o,s,l,u,c,h,h+1,h+2))&&(r.faceIndex=Math.floor(h/3),t.push(r))}}else i.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}});class rT extends e${constructor(e,t,r,i,n,a,o,s,l,u,c,h){super(null,a,o,s,l,u,i,n,c,h),this.image={data:e||null,width:t||1,height:r||1},this.magFilter=void 0!==l?l:1003,this.minFilter=void 0!==u?u:1003,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}}rT.prototype.isDataTexture=!0;let rL=new tv,rA=new P;class rR{constructor(e=new tR,t=new tR,r=new tR,i=new tR,n=new tR,a=new tR){this.planes=[e,t,r,i,n,a]}set(e,t,r,i,n,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(r),o[3].copy(i),o[4].copy(n),o[5].copy(a),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e){let t=this.planes,r=e.elements,i=r[0],n=r[1],a=r[2],o=r[3],s=r[4],l=r[5],u=r[6],c=r[7],h=r[8],d=r[9],p=r[10],f=r[11],m=r[12],g=r[13],v=r[14],y=r[15];return t[0].setComponents(o-i,c-s,f-h,y-m).normalize(),t[1].setComponents(o+i,c+s,f+h,y+m).normalize(),t[2].setComponents(o+n,c+l,f+d,y+g).normalize(),t[3].setComponents(o-n,c-l,f-d,y-g).normalize(),t[4].setComponents(o-a,c-u,f-p,y-v).normalize(),t[5].setComponents(o+a,c+u,f+p,y+v).normalize(),this}intersectsObject(e){let t=e.geometry;return null===t.boundingSphere&&t.computeBoundingSphere(),rL.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(rL)}intersectsSprite(e){return rL.center.set(0,0,0),rL.radius=.7071067811865476,rL.applyMatrix4(e.matrixWorld),this.intersectsSphere(rL)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(rA.x=i.normal.x>0?e.max.x:e.min.x,rA.y=i.normal.y>0?e.max.y:e.min.y,rA.z=i.normal.z>0?e.max.z:e.min.z,0>i.distanceToPoint(rA))return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(0>t[r].distanceToPoint(e))return!1;return!0}clone(){return new this.constructor().copy(this)}}function rC(){let e=null,t=!1,r=null,i=null;function n(t,a){r(t,a),i=e.requestAnimationFrame(n)}return{start:function(){!0===t||null!==r&&(i=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(e){r=e},setContext:function(t){e=t}}}function rP(e,t){let r=t.isWebGL2,i=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),i.get(e)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let r=i.get(t);r&&(e.deleteBuffer(r.buffer),i.delete(t))},update:function(t,n){var a,o,s;if(t.isGLBufferAttribute){let e=i.get(t);(!e||e.version<t.version)&&i.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version});return}t.isInterleavedBufferAttribute&&(t=t.data);let l=i.get(t);if(void 0===l){let o,s,l,u;i.set(t,(o=(a=t).array,s=a.usage,l=e.createBuffer(),e.bindBuffer(n,l),e.bufferData(n,o,s),a.onUploadCallback(),u=e.FLOAT,o instanceof Float32Array?u=e.FLOAT:o instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):o instanceof Uint16Array?a.isFloat16BufferAttribute?r?u=e.HALF_FLOAT:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):u=e.UNSIGNED_SHORT:o instanceof Int16Array?u=e.SHORT:o instanceof Uint32Array?u=e.UNSIGNED_INT:o instanceof Int32Array?u=e.INT:o instanceof Int8Array?u=e.BYTE:o instanceof Uint8Array&&(u=e.UNSIGNED_BYTE),{buffer:l,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version}))}else if(l.version<t.version){let i,a;o=l.buffer,i=(s=t).array,a=s.updateRange,e.bindBuffer(n,o),-1===a.count?e.bufferSubData(n,0,i):(r?e.bufferSubData(n,a.offset*i.BYTES_PER_ELEMENT,i,a.offset,a.count):e.bufferSubData(n,a.offset*i.BYTES_PER_ELEMENT,i.subarray(a.offset,a.offset+a.count)),a.count=-1),l.version=t.version}}}}class rN extends ro{constructor(e=1,t=1,r=1,i=1,n=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:i,heightSegments:n,depthSegments:a};const o=this;i=Math.floor(i),n=Math.floor(n);const s=[],l=[],u=[],c=[];let h=0,d=0;function p(e,t,r,i,n,a,p,f,m,g,v){let y=a/m,x=p/g,b=a/2,w=p/2,_=f/2,M=m+1,E=g+1,S=0,T=0,L=new P;for(let a=0;a<E;a++){let o=a*x-w;for(let s=0;s<M;s++){let h=s*y-b;L[e]=h*i,L[t]=o*n,L[r]=_,l.push(L.x,L.y,L.z),L[e]=0,L[t]=0,L[r]=f>0?1:-1,u.push(L.x,L.y,L.z),c.push(s/m),c.push(1-a/g),S+=1}}for(let e=0;e<g;e++)for(let t=0;t<m;t++){let r=h+t+M*e,i=h+t+M*(e+1),n=h+(t+1)+M*(e+1),a=h+(t+1)+M*e;s.push(r,i,a),s.push(i,n,a),T+=6}o.addGroup(d,T,v),d+=T,h+=S}p("z","y","x",-1,-1,r,t,e,a=Math.floor(a),n,0),p("z","y","x",1,-1,r,t,-e,a,n,1),p("x","z","y",1,1,e,r,t,i,a,2),p("x","z","y",1,-1,e,r,-t,i,a,3),p("x","y","z",1,-1,e,t,r,i,n,4),p("x","y","z",-1,-1,e,t,-r,i,n,5),this.setIndex(s),this.setAttribute("position",new t6(l,3)),this.setAttribute("normal",new t6(u,3)),this.setAttribute("uv",new t6(c,2))}}class rD extends ro{constructor(e=1,t=1,r=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:i};const n=e/2,a=t/2,o=Math.floor(r),s=Math.floor(i),l=o+1,u=s+1,c=e/o,h=t/s,d=[],p=[],f=[],m=[];for(let e=0;e<u;e++){const t=e*h-a;for(let r=0;r<l;r++){const i=r*c-n;p.push(i,-t,0),f.push(0,0,1),m.push(r/o),m.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){const r=t+l*e,i=t+l*(e+1),n=t+1+l*(e+1),a=t+1+l*e;d.push(r,i,a),d.push(i,n,a)}this.setIndex(d),this.setAttribute("position",new t6(p,3)),this.setAttribute("normal",new t6(f,3)),this.setAttribute("uv",new t6(m,2))}}let rI={alphamap_fragment:`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vUv ).g;

#endif
`,alphamap_pars_fragment:`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`,alphatest_fragment:`
#ifdef ALPHATEST

	if ( diffuseColor.a < ALPHATEST ) discard;

#endif
`,aomap_fragment:`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;

	reflectedLight.indirectDiffuse *= ambientOcclusion;

	#if defined( USE_ENVMAP ) && defined( STANDARD )

		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );

		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );

	#endif

#endif
`,aomap_pars_fragment:`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`,begin_vertex:`
vec3 transformed = vec3( position );
`,beginnormal_vertex:`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`,bsdfs:`

// Analytical approximation of the DFG LUT, one half of the
// split-sum approximation used in indirect specular lighting.
// via 'environmentBRDF' from "Physically Based Shading on Mobile"
// https://www.unrealengine.com/blog/physically-based-shading-on-mobile - environmentBRDF for GGX on mobile
vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );

	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );

	vec4 r = roughness * c0 + c1;

	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;

	return vec2( -1.04, 1.04 ) * a004 + r.zw;

}

float punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

#if defined ( PHYSICALLY_CORRECT_LIGHTS )

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
	// this is intended to be used on spot and point lights who are represented as luminous intensity
	// but who must be converted to luminous irradiance for surface lighting calculation
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );

	if( cutoffDistance > 0.0 ) {

		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );

	}

	return distanceFalloff;

#else

	if( cutoffDistance > 0.0 && decayExponent > 0.0 ) {

		return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );

	}

	return 1.0;

#endif

}

vec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotLH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );

	return ( 1.0 - specularColor ) * fresnel + specularColor;

} // validated

vec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {

	// See F_Schlick
	float fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );
	vec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;

	return Fr * fresnel + F0;

}


// Microfacet Models for Refraction through Rough Surfaces - equation (34)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney’s reparameterization
float G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {

	// geometry term (normalized) = G(l)⋅G(v) / 4(n⋅l)(n⋅v)
	// also see #12151

	float a2 = pow2( alpha );

	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );

	return 1.0 / ( gl * gv );

} // validated

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );

	// dotNL and dotNV are explicitly swapped. This is not a mistake.
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney’s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// GGX Distribution, Schlick Fresnel, GGX-Smith Visibility
vec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {

	float alpha = pow2( roughness ); // UE4's roughness

	vec3 halfDir = normalize( incidentLight.direction + viewDir );

	float dotNL = saturate( dot( normal, incidentLight.direction ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );

	vec3 F = F_Schlick( specularColor, dotLH );

	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );

	float D = D_GGX( alpha, dotNH );

	return F * ( G * D );

} // validated

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see referece)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

// ref: https://www.unrealengine.com/blog/physically-based-shading-on-mobile - environmentBRDF for GGX on mobile
vec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {

	float dotNV = saturate( dot( normal, viewDir ) );

	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );

	return specularColor * brdf.x + brdf.y;

} // validated

// Fdez-Ag\xfcera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
void BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {

	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );

	vec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	vec3 FssEss = F * brdf.x + brdf.y;

	float Ess = brdf.x + brdf.y;
	float Ems = 1.0 - Ess;

	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

	singleScatter += FssEss;
	multiScatter += Fms * Ems;

}

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
	return 0.25;

}

float D_BlinnPhong( const in float shininess, const in float dotNH ) {

	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );

}

vec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {

	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );

	//float dotNL = saturate( dot( geometry.normal, incidentLight.direction ) );
	//float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );

	vec3 F = F_Schlick( specularColor, dotLH );

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

// source: http://simonstechblog.blogspot.ca/2011/12/microfacet-brdf.html
float GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {
	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );
}

float BlinnExponentToGGXRoughness( const in float blinnExponent ) {
	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );
}

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs#L94
float D_Charlie(float roughness, float NoH) {
	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / roughness;
	float cos2h = NoH * NoH;
	float sin2h = max(1.0 - cos2h, 0.0078125); // 2^(-14/2), so sin2h^2 > 0 in fp16
	return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);
}

// https://github.com/google/filament/blob/master/shaders/src/brdf.fs#L136
float V_Neubelt(float NoV, float NoL) {
	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
	return saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));
}

vec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {

	vec3 N = geometry.normal;
	vec3 V = geometry.viewDir;

	vec3 H = normalize( V + L );
	float dotNH = saturate( dot( N, H ) );

	return specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );

}

#endif
`,bumpmap_pars_fragment:`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// http://api.unrealengine.com/attachments/Engine/Rendering/LightingAndShadows/BumpMappingWithoutTangentSpace/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );

		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// Workaround for Adreno 3XX dFd*( vec3 ) bug. See #9988

		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
		vec3 vN = surf_norm;		// normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`,clipping_planes_fragment:`
#if NUM_CLIPPING_PLANES > 0

	vec4 plane;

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
`,clipping_planes_pars_fragment:`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`,clipping_planes_pars_vertex:`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`,clipping_planes_vertex:`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`,color_fragment:`
#if defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#elif defined( USE_COLOR )

	diffuseColor.rgb *= vColor;

#endif
`,color_pars_fragment:`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR )

	varying vec3 vColor;

#endif
`,color_pars_vertex:`
#if defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )

	varying vec3 vColor;

#endif
`,color_vertex:`
#if defined( USE_COLOR_ALPHA )

	vColor = vec4( 1.0 );

#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )

	vColor = vec3( 1.0 );

#endif

#ifdef USE_COLOR

	vColor *= color;

#endif

#ifdef USE_INSTANCING_COLOR

	vColor.xyz *= instanceColor.xyz;

#endif
`,common:`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement(a) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract(sin(sn) * c);
}

#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }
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

struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef CLEARCOAT
	vec3 clearcoatNormal;
#endif
};

vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

}

vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {

	// dir can be either a direction vector or a normal vector
	// upper-left 3x3 of matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );

}

vec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {

	float distance = dot( planeNormal, point - pointOnPlane );

	return - distance * planeNormal + point;

}

float sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {

	return sign( dot( point - pointOnPlane, planeNormal ) );

}

vec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {

	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;

}

mat3 transposeMat3( const in mat3 m ) {

	mat3 tmp;

	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );

	return tmp;

}

// https://en.wikipedia.org/wiki/Relative_luminance
float linearToRelativeLuminance( const in vec3 color ) {

	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );

	return dot( weights, color.rgb );

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}
`,cube_uv_reflection_fragment:`
#ifdef ENVMAP_TYPE_CUBE_UV

	#define cubeUV_maxMipLevel 8.0
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_maxTileSize 256.0
	#define cubeUV_minTileSize 16.0

	// These shader functions convert between the UV coordinates of a single face of
	// a cubemap, the 0-5 integer index of a cube face, and the direction vector for
	// sampling a textureCube (not generally normalized ).

	float getFace( vec3 direction ) {

		vec3 absDirection = abs( direction );

		float face = - 1.0;

		if ( absDirection.x > absDirection.z ) {

			if ( absDirection.x > absDirection.y )

				face = direction.x > 0.0 ? 0.0 : 3.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		} else {

			if ( absDirection.z > absDirection.y )

				face = direction.z > 0.0 ? 2.0 : 5.0;

			else

				face = direction.y > 0.0 ? 1.0 : 4.0;

		}

		return face;

	}

	// RH coordinate system; PMREM face-indexing convention
	vec2 getUV( vec3 direction, float face ) {

		vec2 uv;

		if ( face == 0.0 ) {

			uv = vec2( direction.z, direction.y ) / abs( direction.x ); // pos x

		} else if ( face == 1.0 ) {

			uv = vec2( - direction.x, - direction.z ) / abs( direction.y ); // pos y

		} else if ( face == 2.0 ) {

			uv = vec2( - direction.x, direction.y ) / abs( direction.z ); // pos z

		} else if ( face == 3.0 ) {

			uv = vec2( - direction.z, direction.y ) / abs( direction.x ); // neg x

		} else if ( face == 4.0 ) {

			uv = vec2( - direction.x, direction.z ) / abs( direction.y ); // neg y

		} else {

			uv = vec2( direction.x, direction.y ) / abs( direction.z ); // neg z

		}

		return 0.5 * ( uv + 1.0 );

	}

	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {

		float face = getFace( direction );

		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );

		mipInt = max( mipInt, cubeUV_minMipLevel );

		float faceSize = exp2( mipInt );

		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );

		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );

		vec2 f = fract( uv );

		uv += 0.5 - f;

		if ( face > 2.0 ) {

			uv.y += faceSize;

			face -= 3.0;

		}

		uv.x += face * faceSize;

		if ( mipInt < cubeUV_maxMipLevel ) {

			uv.y += 2.0 * cubeUV_maxTileSize;

		}

		uv.y += filterInt * 2.0 * cubeUV_minTileSize;

		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );

		uv *= texelSize;

		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;

		uv.x += texelSize;

		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;

		uv.y += texelSize;

		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;

		uv.x -= texelSize;

		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;

		vec3 tm = mix( tl, tr, f.x );

		vec3 bm = mix( bl, br, f.x );

		return mix( tm, bm, f.y );

	}

	// These defines must match with PMREMGenerator

	#define r0 1.0
	#define v0 0.339
	#define m0 - 2.0
	#define r1 0.8
	#define v1 0.276
	#define m1 - 1.0
	#define r4 0.4
	#define v4 0.046
	#define m4 2.0
	#define r5 0.305
	#define v5 0.016
	#define m5 3.0
	#define r6 0.21
	#define v6 0.0038
	#define m6 4.0

	float roughnessToMip( float roughness ) {

		float mip = 0.0;

		if ( roughness >= r1 ) {

			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;

		} else if ( roughness >= r4 ) {

			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;

		} else if ( roughness >= r5 ) {

			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;

		} else if ( roughness >= r6 ) {

			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;

		} else {

			mip = - 2.0 * log2( 1.16 * roughness ); // 1.16 = 1.79^0.25
		}

		return mip;

	}

	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {

		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );

		float mipF = fract( mip );

		float mipInt = floor( mip );

		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );

		if ( mipF == 0.0 ) {

			return vec4( color0, 1.0 );

		} else {

			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );

			return vec4( mix( color0, color1, mipF ), 1.0 );

		}

	}

#endif
`,defaultnormal_vertex:`
vec3 transformedNormal = objectNormal;

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// shear transforms in the instance matrix are not supported

	mat3 m = mat3( instanceMatrix );

	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );

	transformedNormal = m * transformedNormal;

#endif

transformedNormal = normalMatrix * transformedNormal;

#ifdef FLIP_SIDED

	transformedNormal = - transformedNormal;

#endif

#ifdef USE_TANGENT

	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;

	#ifdef FLIP_SIDED

		transformedTangent = - transformedTangent;

	#endif

#endif
`,displacementmap_pars_vertex:`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`,displacementmap_vertex:`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );

#endif
`,emissivemap_fragment:`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vUv );

	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`,emissivemap_pars_fragment:`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`,encodings_fragment:`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`,encodings_pars_fragment:`
// For a discussion of what this is, please read this: http://lousodrome.net/blog/light/2013/05/26/gamma-correct-and-hdr-rendering-in-a-32-bits-buffer/

vec4 LinearToLinear( in vec4 value ) {
	return value;
}

vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );
}

vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );
}

vec4 sRGBToLinear( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

vec4 RGBEToLinear( in vec4 value ) {
	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}

vec4 LinearToRGBE( in vec4 value ) {
	float maxComponent = max( max( value.r, value.g ), value.b );
	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
	// return vec4( value.brg, ( 3.0 + 128.0 ) / 256.0 );
}

// reference: http://iwasbeingirony.blogspot.ca/2010/06/difference-between-rgbm-and-rgbd.html
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * value.a * maxRange, 1.0 );
}

vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );
	M = ceil( M * 255.0 ) / 255.0;
	return vec4( value.rgb / ( M * maxRange ), M );
}

// reference: http://iwasbeingirony.blogspot.ca/2010/06/difference-between-rgbm-and-rgbd.html
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}

vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float D = max( maxRange / maxRGB, 1.0 );
	// NOTE: The implementation with min causes the shader to not compile on
	// a common Alcatel A502DL in Chrome 78/Android 8.1. Some research suggests 
	// that the chipset is Mediatek MT6739 w/ IMG PowerVR GE8100 GPU.
	// D = min( floor( D ) / 255.0, 1.0 );
	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );
	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}

// LogLuv reference: http://graphicrants.blogspot.ca/2009/04/rgbm-color-encoding.html

// M matrix, for encoding
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value ) {
	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;
	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );
	vec4 vResult;
	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
	vResult.w = fract( Le );
	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;
	return vResult;
}

// Inverse M matrix, for decoding
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
	float Le = value.z * 255.0 + value.w;
	vec3 Xp_Y_XYZp;
	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );
	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;
	return vec4( max( vRGB, 0.0 ), 1.0 );
}
`,envmap_fragment:`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vec3 reflectVec = reflect( cameraToFrag, worldNormal );

		#else

			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );

		#endif

	#else

		vec3 reflectVec = vReflect;

	#endif

	#ifdef ENVMAP_TYPE_CUBE

		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );

	#elif defined( ENVMAP_TYPE_CUBE_UV )

		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );

	#else

		vec4 envColor = vec4( 0.0 );

	#endif

	#ifndef ENVMAP_TYPE_CUBE_UV

		envColor = envMapTexelToLinear( envColor );

	#endif

	#ifdef ENVMAP_BLENDING_MULTIPLY

		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_MIX )

		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );

	#elif defined( ENVMAP_BLENDING_ADD )

		outgoingLight += envColor.xyz * specularStrength * reflectivity;

	#endif

#endif
`,envmap_common_pars_fragment:`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;

	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif
`,envmap_pars_fragment:`
#ifdef USE_ENVMAP

	uniform float reflectivity;

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif

#endif
`,envmap_pars_vertex:`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`,envmap_physical_pars_fragment:`
#if defined( USE_ENVMAP )

	#ifdef ENVMAP_MODE_REFRACTION
		uniform float refractionRatio;
	#endif

	vec3 getLightProbeIndirectIrradiance( /*const in SpecularLightProbe specularLightProbe,*/ const in GeometricContext geometry, const in int maxMIPLevel ) {

		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );

		#ifdef ENVMAP_TYPE_CUBE

			vec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );

			// TODO: replace with properly filtered cubemaps and access the irradiance LOD level, be it the last LOD level
			// of a specular cubemap, or just the default level of a specially created irradiance cubemap.

			#ifdef TEXTURE_LOD_EXT

				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );

			#else

				// force the bias high to get the last LOD level as it is the most blurred.
				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );

			#endif

			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;

		#elif defined( ENVMAP_TYPE_CUBE_UV )

			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );

		#else

			vec4 envMapColor = vec4( 0.0 );

		#endif

		return PI * envMapColor.rgb * envMapIntensity;

	}

	// Trowbridge-Reitz distribution to Mip level, following the logic of http://casual-effects.blogspot.ca/2011/08/plausible-environment-lighting-in-two.html
	float getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {

		float maxMIPLevelScalar = float( maxMIPLevel );

		float sigma = PI * roughness * roughness / ( 1.0 + roughness );
		float desiredMIPLevel = maxMIPLevelScalar + log2( sigma );

		// clamp to allowable LOD ranges.
		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );

	}

	vec3 getLightProbeIndirectRadiance( /*const in SpecularLightProbe specularLightProbe,*/ const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {

		#ifdef ENVMAP_MODE_REFLECTION

			vec3 reflectVec = reflect( -viewDir, normal );

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );

		#else

			vec3 reflectVec = refract( -viewDir, normal, refractionRatio );

		#endif

		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );

		float specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );

		#ifdef ENVMAP_TYPE_CUBE

			vec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );

			#ifdef TEXTURE_LOD_EXT

				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );

			#else

				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );

			#endif

			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;

		#elif defined( ENVMAP_TYPE_CUBE_UV )

			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );

		#endif

		return envMapColor.rgb * envMapIntensity;

	}

#endif
`,envmap_vertex:`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vWorldPosition = worldPosition.xyz;

	#else

		vec3 cameraToVertex;

		if ( isOrthographic ) {

			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );

		}

		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );

		#ifdef ENVMAP_MODE_REFLECTION

			vReflect = reflect( cameraToVertex, worldNormal );

		#else

			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );

		#endif

	#endif

#endif
`,fog_vertex:`
#ifdef USE_FOG

	fogDepth = - mvPosition.z;

#endif
`,fog_pars_vertex:`
#ifdef USE_FOG

	varying float fogDepth;

#endif
`,fog_fragment:`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`,fog_pars_fragment:`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float fogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`,gradientmap_pars_fragment:`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return texture2D( gradientMap, coord ).rgb;

	#else

		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );

	#endif

}
`,lightmap_fragment:`
#ifdef USE_LIGHTMAP

	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity; // factor of PI should not be present; included here to prevent breakage

#endif
`,lightmap_pars_fragment:`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`,lights_lambert_vertex:`
vec3 diffuse = vec3( 1.0 );

GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );

GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;

vLightFront = vec3( 0.0 );
vIndirectFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
	vIndirectBack = vec3( 0.0 );
#endif

IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;

vIndirectFront += getAmbientLightIrradiance( ambientLightColor );

vIndirectFront += getLightProbeIrradiance( lightProbe, geometry );

#ifdef DOUBLE_SIDED

	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );

	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );

#endif

#if NUM_POINT_LIGHTS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );

		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;

		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;

		#ifdef DOUBLE_SIDED

			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;

		#endif

	}
	#pragma unroll_loop_end

#endif

#if NUM_SPOT_LIGHTS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );

		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;

		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;

		#ifdef DOUBLE_SIDED

			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;

		#endif
	}
	#pragma unroll_loop_end

#endif

/*
#if NUM_RECT_AREA_LIGHTS > 0

	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		// TODO (abelnation): implement

	}

#endif
*/

#if NUM_DIR_LIGHTS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );

		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;

		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;

		#ifdef DOUBLE_SIDED

			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;

		#endif

	}
	#pragma unroll_loop_end

#endif

#if NUM_HEMI_LIGHTS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );

		#ifdef DOUBLE_SIDED

			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );

		#endif

	}
	#pragma unroll_loop_end

#endif
`,lights_pars_begin:`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];

// get the irradiance (radiance convolved with cosine lobe) at the point 'normal' on the unit sphere
// source: https://graphics.stanford.edu/papers/envmap/envmap.pdf
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {

	// normal is assumed to have unit length

	float x = normal.x, y = normal.y, z = normal.z;

	// band 0
	vec3 result = shCoefficients[ 0 ] * 0.886227;

	// band 1
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;

	// band 2
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );

	return result;

}

vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {

	vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );

	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );

	return irradiance;

}

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	#ifndef PHYSICALLY_CORRECT_LIGHTS

		irradiance *= PI;

	#endif

	return irradiance;

}

#if NUM_DIR_LIGHTS > 0

	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};

	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];

	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {

		directLight.color = directionalLight.color;
		directLight.direction = directionalLight.direction;
		directLight.visible = true;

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

	// directLight is an out parameter as having it as a return value caused compiler errors on some devices
	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {

		vec3 lVector = pointLight.position - geometry.position;
		directLight.direction = normalize( lVector );

		float lightDistance = length( lVector );

		directLight.color = pointLight.color;
		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
		directLight.visible = ( directLight.color != vec3( 0.0 ) );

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

	// directLight is an out parameter as having it as a return value caused compiler errors on some devices
	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {

		vec3 lVector = spotLight.position - geometry.position;
		directLight.direction = normalize( lVector );

		float lightDistance = length( lVector );
		float angleCos = dot( directLight.direction, spotLight.direction );

		if ( angleCos > spotLight.coneCos ) {

			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );

			directLight.color = spotLight.color;
			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );
			directLight.visible = true;

		} else {

			directLight.color = vec3( 0.0 );
			directLight.visible = false;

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

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];

#endif


#if NUM_HEMI_LIGHTS > 0

	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};

	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];

	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {

		float dotNL = dot( geometry.normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;

		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );

		#ifndef PHYSICALLY_CORRECT_LIGHTS

			irradiance *= PI;

		#endif

		return irradiance;

	}

#endif
`,lights_toon_fragment:`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`,lights_toon_pars_fragment:`
varying vec3 vViewPosition;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif


struct ToonMaterial {

	vec3 diffuseColor;

};

void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;

	#ifndef PHYSICALLY_CORRECT_LIGHTS

		irradiance *= PI; // punctual light

	#endif

	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );

}

void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon

#define Material_LightProbeLOD( material )	(0)
`,lights_phong_fragment:`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`,lights_phong_pars_fragment:`
varying vec3 vViewPosition;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif


struct BlinnPhongMaterial {

	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;

};

void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;

	#ifndef PHYSICALLY_CORRECT_LIGHTS

		irradiance *= PI; // punctual light

	#endif

	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );

	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;

}

void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );

}

#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong

#define Material_LightProbeLOD( material )	(0)
`,lights_physical_fragment:`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );

vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

material.specularRoughness = max( roughnessFactor, 0.0525 );// 0.0525 corresponds to the base mip of a 256 cubemap.
material.specularRoughness += geometryRoughness;
material.specularRoughness = min( material.specularRoughness, 1.0 );

#ifdef REFLECTIVITY

	material.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );

#else

	material.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );

#endif

#ifdef CLEARCOAT

	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;

	#ifdef USE_CLEARCOATMAP

		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;

	#endif

	#ifdef USE_CLEARCOAT_ROUGHNESSMAP

		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;

	#endif

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );

#endif

#ifdef USE_SHEEN

	material.sheenColor = sheen;

#endif
`,lights_physical_pars_fragment:`
struct PhysicalMaterial {

	vec3 diffuseColor;
	float specularRoughness;
	vec3 specularColor;

#ifdef CLEARCOAT
	float clearcoat;
	float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	vec3 sheenColor;
#endif

};

#define MAXIMUM_SPECULAR_COEFFICIENT 0.16
#define DEFAULT_SPECULAR_COEFFICIENT 0.04

// Clear coat directional hemishperical reflectance (this approximation should be improved)
float clearcoatDHRApprox( const in float roughness, const in float dotNL ) {

	return DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );

}

#if NUM_RECT_AREA_LIGHTS > 0

	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.specularRoughness;

		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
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

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );

		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );

		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );

	}

#endif

void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );

	vec3 irradiance = dotNL * directLight.color;

	#ifndef PHYSICALLY_CORRECT_LIGHTS

		irradiance *= PI; // punctual light

	#endif

	#ifdef CLEARCOAT

		float ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );

		vec3 ccIrradiance = ccDotNL * directLight.color;

		#ifndef PHYSICALLY_CORRECT_LIGHTS

			ccIrradiance *= PI; // punctual light

		#endif

		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );

		reflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );

	#else

		float clearcoatDHR = 0.0;

	#endif

	#ifdef USE_SHEEN
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(
			material.specularRoughness,
			directLight.direction,
			geometry,
			material.sheenColor
		);
	#else
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);
	#endif

	reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}

void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {

	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );

}

void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {

	#ifdef CLEARCOAT

		float ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );

		reflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );

		float ccDotNL = ccDotNV;
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );

	#else

		float clearcoatDHR = 0.0;

	#endif

	float clearcoatInv = 1.0 - clearcoatDHR;

	// Both indirect specular and indirect diffuse light accumulate here

	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;

	BRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );

	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );

	reflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;

	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;

}

#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}
`,lights_fragment_begin:`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - If you have defined an RE_IndirectSpecular, you need to also provide a Material_LightProbeLOD. <---- ???
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

GeometricContext geometry;

geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

#ifdef CLEARCOAT

	geometry.clearcoatNormal = clearcoatNormal;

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

		getPointDirectLightIrradiance( pointLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotDirectLightIrradiance( spotLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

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

		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	irradiance += getLightProbeIrradiance( lightProbe, geometry );

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`,lights_fragment_maps:`
#if defined( RE_IndirectDiffuse )

	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;

		#ifndef PHYSICALLY_CORRECT_LIGHTS

			lightMapIrradiance *= PI; // factor of PI should not be present; included here to prevent breakage

		#endif

		irradiance += lightMapIrradiance;

	#endif

	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )

		iblIrradiance += getLightProbeIndirectIrradiance( /*lightProbe,*/ geometry, maxMipLevel );

	#endif

#endif

#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )

	radiance += getLightProbeIndirectRadiance( /*specularLightProbe,*/ geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );

	#ifdef CLEARCOAT

		clearcoatRadiance += getLightProbeIndirectRadiance( /*specularLightProbe,*/ geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );

	#endif

#endif
`,lights_fragment_end:`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );

#endif
`,logdepthbuf_fragment:`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`,logdepthbuf_pars_fragment:`
#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`,logdepthbuf_pars_vertex:`
#ifdef USE_LOGDEPTHBUF

	#ifdef USE_LOGDEPTHBUF_EXT

		varying float vFragDepth;
		varying float vIsPerspective;

	#else

		uniform float logDepthBufFC;

	#endif

#endif
`,logdepthbuf_vertex:`
#ifdef USE_LOGDEPTHBUF

	#ifdef USE_LOGDEPTHBUF_EXT

		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

	#else

		if ( isPerspectiveMatrix( projectionMatrix ) ) {

			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;

			gl_Position.z *= gl_Position.w;

		}

	#endif

#endif
`,map_fragment:`
#ifdef USE_MAP

	vec4 texelColor = texture2D( map, vUv );

	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;

#endif
`,map_pars_fragment:`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`,map_particle_fragment:`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;

#endif

#ifdef USE_MAP

	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );

#endif

#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, uv ).g;

#endif
`,map_particle_pars_fragment:`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

	uniform mat3 uvTransform;

#endif

#ifdef USE_MAP

	uniform sampler2D map;

#endif

#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`,metalnessmap_fragment:`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`,metalnessmap_pars_fragment:`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`,morphnormal_vertex:`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];

#endif
`,morphtarget_pars_vertex:`
#ifdef USE_MORPHTARGETS

	uniform float morphTargetBaseInfluence;

	#ifndef USE_MORPHNORMALS

		uniform float morphTargetInfluences[ 8 ];

	#else

		uniform float morphTargetInfluences[ 4 ];

	#endif

#endif
`,morphtarget_vertex:`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;
	transformed += morphTarget0 * morphTargetInfluences[ 0 ];
	transformed += morphTarget1 * morphTargetInfluences[ 1 ];
	transformed += morphTarget2 * morphTargetInfluences[ 2 ];
	transformed += morphTarget3 * morphTargetInfluences[ 3 ];

	#ifndef USE_MORPHNORMALS

		transformed += morphTarget4 * morphTargetInfluences[ 4 ];
		transformed += morphTarget5 * morphTargetInfluences[ 5 ];
		transformed += morphTarget6 * morphTargetInfluences[ 6 ];
		transformed += morphTarget7 * morphTargetInfluences[ 7 ];

	#endif

#endif
`,normal_fragment_begin:`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

#ifdef FLAT_SHADED

	// Workaround for Adreno GPUs not able to do dFdx( vViewPosition )

	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );

#else

	vec3 normal = normalize( vNormal );

	#ifdef DOUBLE_SIDED

		normal = normal * faceDirection;

	#endif

	#ifdef USE_TANGENT

		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );

		#ifdef DOUBLE_SIDED

			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;

		#endif

		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )

			mat3 vTBN = mat3( tangent, bitangent, normal );

		#endif

	#endif

#endif

// non perturbed normal for clearcoat among others

vec3 geometryNormal = normal;

`,normal_fragment_maps:`

#ifdef OBJECTSPACE_NORMALMAP

	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

	#ifdef FLIP_SIDED

		normal = - normal;

	#endif

	#ifdef DOUBLE_SIDED

		normal = normal * faceDirection;

	#endif

	normal = normalize( normalMatrix * normal );

#elif defined( TANGENTSPACE_NORMALMAP )

	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;

	#ifdef USE_TANGENT

		normal = normalize( vTBN * mapN );

	#else

		normal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );

	#endif

#elif defined( USE_BUMPMAP )

	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );

#endif
`,normalmap_pars_fragment:`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef OBJECTSPACE_NORMALMAP

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {

		// Workaround for Adreno 3XX dFd*( vec3 ) bug. See #9988

		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );

		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );

	}

#endif
`,clearcoat_normal_fragment_begin:`
#ifdef CLEARCOAT

	vec3 clearcoatNormal = geometryNormal;

#endif
`,clearcoat_normal_fragment_maps:`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	#ifdef USE_TANGENT

		clearcoatNormal = normalize( vTBN * clearcoatMapN );

	#else

		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );

	#endif

#endif
`,clearcoat_pars_fragment:`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif
`,packing:`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)

const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );

const float ShiftRight8 = 1. / 256.;

vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8; // tidy overflow
	return r * PackUpscale;
}

float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}

vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}

// NOTE: viewZ/eyeZ is < 0 when in front of the camera per OpenGL conventions

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return (( near + viewZ ) * far ) / (( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}
`,premultiplied_alpha_fragment:`
#ifdef PREMULTIPLIED_ALPHA

	// Get get normal blending with premultipled, use with CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation.
	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`,project_vertex:`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`,dithering_fragment:`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`,dithering_pars_fragment:`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift acording to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`,roughnessmap_fragment:`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`,roughnessmap_pars_fragment:`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`,shadowmap_pars_fragment:`
#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];

		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];

		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): create uniforms for area light shadows

	#endif
	*/

	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {

		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );

	}

	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {

		return unpackRGBATo2Half( texture2D( shadow, uv ) );

	}

	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){

		float occlusion = 1.0;

		vec2 distribution = texture2DDistribution( shadow, uv );

		float hard_shadow = step( compare , distribution.x ); // Hard Shadow

		if (hard_shadow != 1.0 ) {

			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance ); // Chebeyshevs inequality
			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 ); // 0.3 reduces light bleed
			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );

		}
		return occlusion;

	}

	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {

		float shadow = 1.0;

		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;

		// if ( something && something ) breaks ATI OpenGL shader compiler
		// if ( all( something, something ) ) using this instead

		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );

		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );

		bool frustumTest = all( frustumTestVec );

		if ( frustumTest ) {

		#if defined( SHADOWMAP_TYPE_PCF )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;

			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;

			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );

		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )

			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;

			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;

			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ), 
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ), 
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ), 
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );

		#elif defined( SHADOWMAP_TYPE_VSM )

			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );

		#else // no percentage-closer filtering:

			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );

		#endif

		}

		return shadow;

	}

	// cubeToUV() maps a 3D direction vector suitable for cube texture mapping to a 2D
	// vector suitable for 2D texture mapping. This code uses the following layout for the
	// 2D texture:
	//
	// xzXZ
	//  y Y
	//
	// Y - Positive y direction
	// y - Negative y direction
	// X - Positive x direction
	// x - Negative x direction
	// Z - Positive z direction
	// z - Negative z direction
	//
	// Source and test bed:
	// https://gist.github.com/tschw/da10c43c467ce8afd0c4

	vec2 cubeToUV( vec3 v, float texelSizeY ) {

		// Number of texels to avoid at the edge of each square

		vec3 absV = abs( v );

		// Intersect unit cube

		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;

		// Apply scale to avoid seams

		// two texels less per square (one texel will do for NEAREST)
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );

		// Unwrap

		// space: -1 ... 1 range for each square
		//
		// #X##		dim    := ( 4 , 2 )
		//  # #		center := ( 1 , 1 )

		vec2 planar = v.xy;

		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;

		if ( absV.z >= almostOne ) {

			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;

		} else if ( absV.x >= almostOne ) {

			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;

		} else if ( absV.y >= almostOne ) {

			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;

		}

		// Transform to UV space

		// scale := 0.5 / dim
		// translate := ( center + 0.5 ) / dim
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );

	}

	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {

		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// dp = normalized distance from light to fragment position
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear ); // need to clamp?
		dp += shadowBias;

		// bd3D = base direction 3D
		vec3 bd3D = normalize( lightToPosition );

		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )

			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;

			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );

		#else // no percentage-closer filtering

			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );

		#endif

	}

#endif
`,shadowmap_pars_vertex:`
#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];

		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};

		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];

		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};

		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`,shadowmap_vertex:`
#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0

		// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;

	#endif

	#if NUM_DIR_LIGHT_SHADOWS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {

		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif
`,shadowmask_pars_fragment:`
float getShadowMask() {

	float shadow = 1.0;

	#ifdef USE_SHADOWMAP

	#if NUM_DIR_LIGHT_SHADOWS > 0

	DirectionalLightShadow directionalLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {

		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_SPOT_LIGHT_SHADOWS > 0

	SpotLightShadow spotLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {

		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	#if NUM_POINT_LIGHT_SHADOWS > 0

	PointLightShadow pointLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {

		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;

	}
	#pragma unroll_loop_end

	#endif

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`,skinbase_vertex:`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`,skinning_pars_vertex:`
#ifdef USE_SKINNING

	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;

	#ifdef BONE_TEXTURE

		uniform highp sampler2D boneTexture;
		uniform int boneTextureSize;

		mat4 getBoneMatrix( const in float i ) {

			float j = i * 4.0;
			float x = mod( j, float( boneTextureSize ) );
			float y = floor( j / float( boneTextureSize ) );

			float dx = 1.0 / float( boneTextureSize );
			float dy = 1.0 / float( boneTextureSize );

			y = dy * ( y + 0.5 );

			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );

			mat4 bone = mat4( v1, v2, v3, v4 );

			return bone;

		}

	#else

		uniform mat4 boneMatrices[ MAX_BONES ];

		mat4 getBoneMatrix( const in float i ) {

			mat4 bone = boneMatrices[ int(i) ];
			return bone;

		}

	#endif

#endif
`,skinning_vertex:`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`,skinnormal_vertex:`
#ifdef USE_SKINNING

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

#endif
`,specularmap_fragment:`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`,specularmap_pars_fragment:`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`,tonemapping_fragment:`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`,tonemapping_pars_fragment:`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return toneMappingExposure * color;

}

// source: https://www.cs.utah.edu/~reinhard/cdrom/
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 OptimizedCineonToneMapping( vec3 color ) {

	// optimized filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

vec3 CustomToneMapping( vec3 color ) { return color; }
`,transmissionmap_fragment:`
#ifdef USE_TRANSMISSIONMAP

	totalTransmission *= texture2D( transmissionMap, vUv ).r;

#endif
`,transmissionmap_pars_fragment:`
#ifdef USE_TRANSMISSIONMAP

	uniform sampler2D transmissionMap;

#endif
`,uv_pars_fragment:`
#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )

	varying vec2 vUv;

#endif
`,uv_pars_vertex:`
#ifdef USE_UV

	#ifdef UVS_VERTEX_ONLY

		vec2 vUv;

	#else

		varying vec2 vUv;

	#endif

	uniform mat3 uvTransform;

#endif
`,uv_vertex:`
#ifdef USE_UV

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

#endif
`,uv2_pars_fragment:`
#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )

	varying vec2 vUv2;

#endif
`,uv2_pars_vertex:`
#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )

	attribute vec2 uv2;
	varying vec2 vUv2;

	uniform mat3 uv2Transform;

#endif
`,uv2_vertex:`
#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )

	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;

#endif
`,worldpos_vertex:`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`,background_frag:`
uniform sampler2D t2D;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	gl_FragColor = mapTexelToLinear( texColor );

	#include <tonemapping_fragment>
	#include <encodings_fragment>

}
`,background_vert:`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,cube_frag:`
#include <envmap_common_pars_fragment>
uniform float opacity;

varying vec3 vWorldDirection;

#include <cube_uv_reflection_fragment>

void main() {

	vec3 vReflect = vWorldDirection;
	#include <envmap_fragment>

	gl_FragColor = envColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <encodings_fragment>

}
`,cube_vert:`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,depth_frag:`
#if DEPTH_PACKING == 3200

	uniform float opacity;

#endif

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

varying vec2 vHighPrecisionZW;

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( 1.0 );

	#if DEPTH_PACKING == 3200

		diffuseColor.a = opacity;

	#endif

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>

	#include <logdepthbuf_fragment>

	// Higher precision equivalent of gl_FragCoord.z. This assumes depthRange has been left to its default values.
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#endif

}
`,depth_vert:`
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
varying vec2 vHighPrecisionZW;

void main() {

	#include <uv_vertex>

	#include <skinbase_vertex>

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

}
`,distanceRGBA_frag:`
#define DISTANCE

uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;

#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <clipping_planes_pars_fragment>

void main () {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( 1.0 );

	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>

	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = packDepthToRGBA( dist );

}
`,distanceRGBA_vert:`
#define DISTANCE

varying vec3 vWorldPosition;

#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	#include <skinbase_vertex>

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

}
`,equirect_frag:`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	vec4 texColor = texture2D( tEquirect, sampleUV );

	gl_FragColor = mapTexelToLinear( texColor );

	#include <tonemapping_fragment>
	#include <encodings_fragment>

}
`,equirect_vert:`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,linedashed_frag:`
uniform vec3 diffuse;
uniform float opacity;

uniform float dashSize;
uniform float totalSize;

varying float vLineDistance;

#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	if ( mod( vLineDistance, totalSize ) > dashSize ) {

		discard;

	}

	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );

	#include <logdepthbuf_fragment>
	#include <color_fragment>

	outgoingLight = diffuseColor.rgb; // simple shader

	gl_FragColor = vec4( outgoingLight, diffuseColor.a );

	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`,linedashed_vert:`
uniform float scale;
attribute float lineDistance;

varying float vLineDistance;

#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	vLineDistance = scale * lineDistance;

	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

}
`,meshbasic_frag:`
uniform vec3 diffuse;
uniform float opacity;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>

	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP
	
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
	#include <aomap_fragment>

	reflectedLight.indirectDiffuse *= diffuseColor.rgb;

	vec3 outgoingLight = reflectedLight.indirectDiffuse;

	#include <envmap_fragment>

	gl_FragColor = vec4( outgoingLight, diffuseColor.a );

	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`,meshbasic_vert:`
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <skinbase_vertex>

	#ifdef USE_ENVMAP

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>

	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>

}
`,meshlambert_frag:`
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

varying vec3 vLightFront;
varying vec3 vIndirectFront;

#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif


#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <emissivemap_fragment>

	// accumulation

	#ifdef DOUBLE_SIDED

		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;

	#else

		reflectedLight.indirectDiffuse += vIndirectFront;

	#endif

	#include <lightmap_fragment>

	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );

	#ifdef DOUBLE_SIDED

		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;

	#else

		reflectedLight.directDiffuse = vLightFront;

	#endif

	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();

	// modulation

	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>

	gl_FragColor = vec4( outgoingLight, diffuseColor.a );

	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}
`,meshlambert_vert:`
#define LAMBERT

varying vec3 vLightFront;
varying vec3 vIndirectFront;

#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif

#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars_begin>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}
`,meshmatcap_frag:`
#define MATCAP

uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;

varying vec3 vViewPosition;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>

#include <fog_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );
		matcapColor = matcapTexelToLinear( matcapColor );

	#else

		vec4 matcapColor = vec4( 1.0 );

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	gl_FragColor = vec4( outgoingLight, diffuseColor.a );

	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`,meshmatcap_vert:`
#define MATCAP

varying vec3 vViewPosition;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>

#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED

		vNormal = normalize( transformedNormal );

	#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>

	vViewPosition = - mvPosition.xyz;

}
`,meshtoon_frag:`
#define TOON

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	gl_FragColor = vec4( outgoingLight, diffuseColor.a );

	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`,meshtoon_vert:`
#define TOON

varying vec3 vViewPosition;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

#ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

#endif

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

}
`,meshphong_frag:`
#define PHONG

uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>

	gl_FragColor = vec4( outgoingLight, diffuseColor.a );

	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`,meshphong_vert:`
#define PHONG

varying vec3 vViewPosition;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

#endif

#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

#ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

#endif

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

}
`,meshphysical_frag:`
#define STANDARD

#ifdef PHYSICAL
	#define REFLECTIVITY
	#define CLEARCOAT
	#define TRANSMISSION
#endif

uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;

#ifdef TRANSMISSION
	uniform float transmission;
#endif

#ifdef REFLECTIVITY
	uniform float reflectivity;
#endif

#ifdef CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif

#ifdef USE_SHEEN
	uniform vec3 sheen;
#endif

varying vec3 vViewPosition;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;

	#ifdef TRANSMISSION
		float totalTransmission = transmission;
	#endif

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <transmissionmap_fragment>

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	// this is a stub for the transmission model
	#ifdef TRANSMISSION
		diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );
	#endif

	gl_FragColor = vec4( outgoingLight, diffuseColor.a );

	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`,meshphysical_vert:`
#define STANDARD

varying vec3 vViewPosition;

#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif

#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

#ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif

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

}
`,normal_frag:`
#define NORMAL

uniform float opacity;

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )

	varying vec3 vViewPosition;

#endif

#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif

#include <packing>
#include <uv_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>

	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );

}
`,normal_vert:`
#define NORMAL

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )

	varying vec3 vViewPosition;

#endif

#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif

#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

#ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

	#endif

#endif

	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>

#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )

	vViewPosition = - mvPosition.xyz;

#endif

}
`,points_frag:`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );

	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>

	outgoingLight = diffuseColor.rgb;

	gl_FragColor = vec4( outgoingLight, diffuseColor.a );

	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`,points_vert:`
uniform float size;
uniform float scale;

#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <color_vertex>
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

}
`,shadow_frag:`
uniform vec3 color;
uniform float opacity;

#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>

void main() {

	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );

	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>

}
`,shadow_vert:`
#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>

void main() {

	#include <begin_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>

	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>

	#include <shadowmap_vertex>
	#include <fog_vertex>

}
`,sprite_frag:`
uniform vec3 diffuse;
uniform float opacity;

#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

void main() {

	#include <clipping_planes_fragment>

	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );

	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>

	outgoingLight = diffuseColor.rgb;

	gl_FragColor = vec4( outgoingLight, diffuseColor.a );

	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>

}
`,sprite_vert:`
uniform float rotation;
uniform vec2 center;

#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

	#include <uv_vertex>

	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );

	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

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

}
`},rk={common:{diffuse:{value:new tX(0xeeeeee)},opacity:{value:1},map:{value:null},uvTransform:{value:new eS},uv2Transform:{value:new eS},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new I(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tX(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tX(0xeeeeee)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new eS}},sprite:{diffuse:{value:new tX(0xeeeeee)},opacity:{value:1},center:{value:new I(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new eS}}},rO={basic:{uniforms:e4([rk.common,rk.specularmap,rk.envmap,rk.aomap,rk.lightmap,rk.fog]),vertexShader:rI.meshbasic_vert,fragmentShader:rI.meshbasic_frag},lambert:{uniforms:e4([rk.common,rk.specularmap,rk.envmap,rk.aomap,rk.lightmap,rk.emissivemap,rk.fog,rk.lights,{emissive:{value:new tX(0)}}]),vertexShader:rI.meshlambert_vert,fragmentShader:rI.meshlambert_frag},phong:{uniforms:e4([rk.common,rk.specularmap,rk.envmap,rk.aomap,rk.lightmap,rk.emissivemap,rk.bumpmap,rk.normalmap,rk.displacementmap,rk.fog,rk.lights,{emissive:{value:new tX(0)},specular:{value:new tX(1118481)},shininess:{value:30}}]),vertexShader:rI.meshphong_vert,fragmentShader:rI.meshphong_frag},standard:{uniforms:e4([rk.common,rk.envmap,rk.aomap,rk.lightmap,rk.emissivemap,rk.bumpmap,rk.normalmap,rk.displacementmap,rk.roughnessmap,rk.metalnessmap,rk.fog,rk.lights,{emissive:{value:new tX(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rI.meshphysical_vert,fragmentShader:rI.meshphysical_frag},toon:{uniforms:e4([rk.common,rk.aomap,rk.lightmap,rk.emissivemap,rk.bumpmap,rk.normalmap,rk.displacementmap,rk.gradientmap,rk.fog,rk.lights,{emissive:{value:new tX(0)}}]),vertexShader:rI.meshtoon_vert,fragmentShader:rI.meshtoon_frag},matcap:{uniforms:e4([rk.common,rk.bumpmap,rk.normalmap,rk.displacementmap,rk.fog,{matcap:{value:null}}]),vertexShader:rI.meshmatcap_vert,fragmentShader:rI.meshmatcap_frag},points:{uniforms:e4([rk.points,rk.fog]),vertexShader:rI.points_vert,fragmentShader:rI.points_frag},dashed:{uniforms:e4([rk.common,rk.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rI.linedashed_vert,fragmentShader:rI.linedashed_frag},depth:{uniforms:e4([rk.common,rk.displacementmap]),vertexShader:rI.depth_vert,fragmentShader:rI.depth_frag},normal:{uniforms:e4([rk.common,rk.bumpmap,rk.normalmap,rk.displacementmap,{opacity:{value:1}}]),vertexShader:rI.normal_vert,fragmentShader:rI.normal_frag},sprite:{uniforms:e4([rk.sprite,rk.fog]),vertexShader:rI.sprite_vert,fragmentShader:rI.sprite_frag},background:{uniforms:{uvTransform:{value:new eS},t2D:{value:null}},vertexShader:rI.background_vert,fragmentShader:rI.background_frag},cube:{uniforms:e4([rk.envmap,{opacity:{value:1}}]),vertexShader:rI.cube_vert,fragmentShader:rI.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rI.equirect_vert,fragmentShader:rI.equirect_frag},distanceRGBA:{uniforms:e4([rk.common,rk.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rI.distanceRGBA_vert,fragmentShader:rI.distanceRGBA_frag},shadow:{uniforms:e4([rk.lights,rk.fog,{color:{value:new tX(0)},opacity:{value:1}}]),vertexShader:rI.shadow_vert,fragmentShader:rI.shadow_frag}};function rF(e,t,r,i,n){let a,o,s=new tX(0),l=0,u=null,c=0,h=null;function d(e,t){r.buffers.color.setClear(e.r,e.g,e.b,t,n)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),d(s,l=t)},getClearAlpha:function(){return l},setClearAlpha:function(e){d(s,l=e)},render:function(r,n,p,f){let m=!0===n.isScene?n.background:null;m&&m.isTexture&&(m=t.get(m));let g=e.xr,v=g.getSession&&g.getSession();v&&"additive"===v.environmentBlendMode&&(m=null),null===m?d(s,l):m&&m.isColor&&(d(m,1),f=!0),(e.autoClear||f)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),m&&(m.isCubeTexture||306===m.mapping)?(void 0===o&&((o=new rE(new rN(1,1,1),new e8({name:"BackgroundCubeMaterial",uniforms:e3(rO.cube.uniforms),vertexShader:rO.cube.vertexShader,fragmentShader:rO.cube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1}))).geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(e,t,r){this.matrixWorld.copyPosition(r.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=m,o.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m._needsFlipEnvMap?-1:1,(u!==m||c!==m.version||h!==e.toneMapping)&&(o.material.needsUpdate=!0,u=m,c=m.version,h=e.toneMapping),r.unshift(o,o.geometry,o.material,0,0,null)):m&&m.isTexture&&(void 0===a&&((a=new rE(new rD(2,2),new e8({name:"BackgroundMaterial",uniforms:e3(rO.background.uniforms),vertexShader:rO.background.vertexShader,fragmentShader:rO.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1}))).geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=m,!0===m.matrixAutoUpdate&&m.updateMatrix(),a.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||c!==m.version||h!==e.toneMapping)&&(a.material.needsUpdate=!0,u=m,c=m.version,h=e.toneMapping),r.unshift(a,a.geometry,a.material,0,0,null))}}}function rU(e,t,r,i){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),a=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||null!==a,s={},l=d(null),u=l;function c(t){return i.isWebGL2?e.bindVertexArray(t):a.bindVertexArrayOES(t)}function h(t){return i.isWebGL2?e.deleteVertexArray(t):a.deleteVertexArrayOES(t)}function d(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(){let e=u.newAttributes;for(let t=0,r=e.length;t<r;t++)e[t]=0}function f(e){m(e,0)}function m(r,n){let a=u.newAttributes,o=u.enabledAttributes,s=u.attributeDivisors;a[r]=1,0===o[r]&&(e.enableVertexAttribArray(r),o[r]=1),s[r]!==n&&((i.isWebGL2?e:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](r,n),s[r]=n)}function g(){let t=u.newAttributes,r=u.enabledAttributes;for(let i=0,n=r.length;i<n;i++)r[i]!==t[i]&&(e.disableVertexAttribArray(i),r[i]=0)}function v(t,r,n,a,o,s){!0===i.isWebGL2&&(n===e.INT||n===e.UNSIGNED_INT)?e.vertexAttribIPointer(t,r,n,o,s):e.vertexAttribPointer(t,r,n,a,o,s)}function y(){x(),u!==l&&c((u=l).object)}function x(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(n,l,h,y,x){let b=!1;if(o){var w,_;let t,r,n,o,p=(w=y,_=h,t=!0===l.wireframe,void 0===(r=s[w.id])&&(r={},s[w.id]=r),void 0===(n=r[_.id])&&(n={},r[_.id]=n),void 0===(o=n[t])&&(o=d(i.isWebGL2?e.createVertexArray():a.createVertexArrayOES()),n[t]=o),o);u!==p&&c((u=p).object),(b=function(e,t){let r=u.attributes,i=e.attributes,n=0;for(let e in i){let t=r[e],a=i[e];if(void 0===t||t.attribute!==a||t.data!==a.data)return!0;n++}return u.attributesNum!==n||u.index!==t}(y,x))&&function(e,t){let r={},i=e.attributes,n=0;for(let e in i){let t=i[e],a={};a.attribute=t,t.data&&(a.data=t.data),r[e]=a,n++}u.attributes=r,u.attributesNum=n,u.index=t}(y,x)}else{let e=!0===l.wireframe;(u.geometry!==y.id||u.program!==h.id||u.wireframe!==e)&&(u.geometry=y.id,u.program=h.id,u.wireframe=e,b=!0)}!0===n.isInstancedMesh&&(b=!0),null!==x&&r.update(x,e.ELEMENT_ARRAY_BUFFER),b&&(function(n,a,o,s){if(!1===i.isWebGL2&&(n.isInstancedMesh||s.isInstancedBufferGeometry)&&null===t.get("ANGLE_instanced_arrays"))return;p();let l=s.attributes,u=o.getAttributes(),c=a.defaultAttributeValues;for(let t in u){let i=u[t];if(i>=0){let a=l[t];if(void 0!==a){let t=a.normalized,n=a.itemSize,o=r.get(a);if(void 0===o)continue;let l=o.buffer,u=o.type,c=o.bytesPerElement;if(a.isInterleavedBufferAttribute){let r=a.data,o=r.stride,h=a.offset;r&&r.isInstancedInterleavedBuffer?(m(i,r.meshPerAttribute),void 0===s._maxInstanceCount&&(s._maxInstanceCount=r.meshPerAttribute*r.count)):f(i),e.bindBuffer(e.ARRAY_BUFFER,l),v(i,n,u,t,o*c,h*c)}else a.isInstancedBufferAttribute?(m(i,a.meshPerAttribute),void 0===s._maxInstanceCount&&(s._maxInstanceCount=a.meshPerAttribute*a.count)):f(i),e.bindBuffer(e.ARRAY_BUFFER,l),v(i,n,u,t,0,0)}else if("instanceMatrix"===t){let t=r.get(n.instanceMatrix);if(void 0===t)continue;let a=t.buffer,o=t.type;m(i+0,1),m(i+1,1),m(i+2,1),m(i+3,1),e.bindBuffer(e.ARRAY_BUFFER,a),e.vertexAttribPointer(i+0,4,o,!1,64,0),e.vertexAttribPointer(i+1,4,o,!1,64,16),e.vertexAttribPointer(i+2,4,o,!1,64,32),e.vertexAttribPointer(i+3,4,o,!1,64,48)}else if("instanceColor"===t){let t=r.get(n.instanceColor);if(void 0===t)continue;let a=t.buffer,o=t.type;m(i,1),e.bindBuffer(e.ARRAY_BUFFER,a),e.vertexAttribPointer(i,3,o,!1,12,0)}else if(void 0!==c){let r=c[t];if(void 0!==r)switch(r.length){case 2:e.vertexAttrib2fv(i,r);break;case 3:e.vertexAttrib3fv(i,r);break;case 4:e.vertexAttrib4fv(i,r);break;default:e.vertexAttrib1fv(i,r)}}}}g()}(n,l,h,y),null!==x&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,r.get(x).buffer))},reset:y,resetDefaultState:x,dispose:function(){for(let e in y(),s){let t=s[e];for(let e in t){let r=t[e];for(let e in r)h(r[e].object),delete r[e];delete t[e]}delete s[e]}},releaseStatesOfGeometry:function(e){if(void 0===s[e.id])return;let t=s[e.id];for(let e in t){let r=t[e];for(let e in r)h(r[e].object),delete r[e];delete t[e]}delete s[e.id]},releaseStatesOfProgram:function(e){for(let t in s){let r=s[t];if(void 0===r[e.id])continue;let i=r[e.id];for(let e in i)h(i[e].object),delete i[e];delete r[e.id]}},initAttributes:p,enableAttribute:f,disableUnusedAttributes:g}}function rz(e,t,r,i){let n,a=i.isWebGL2;this.setMode=function(e){n=e},this.render=function(t,i){e.drawArrays(n,t,i),r.update(i,n,1)},this.renderInstances=function(i,o,s){let l,u;if(0!==s){if(a)l=e,u="drawArraysInstanced";else if(l=t.get("ANGLE_instanced_arrays"),u="drawArraysInstancedANGLE",null===l)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");l[u](n,i,o,s),r.update(o,n,s)}}}function rB(e,t,r){let i;function n(t){if("highp"===t){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";t="mediump"}return"mediump"===t&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a="undefined"!=typeof WebGL2RenderingContext&&e instanceof WebGL2RenderingContext||"undefined"!=typeof WebGL2ComputeRenderingContext&&e instanceof WebGL2ComputeRenderingContext,o=void 0!==r.precision?r.precision:"highp",s=n(o);s!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",s,"instead."),o=s);let l=!0===r.logarithmicDepthBuffer,u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),c=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),f=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),m=e.getParameter(e.MAX_VARYING_VECTORS),g=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=c>0,y=a||t.has("OES_texture_float"),x=a?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:a,getMaxAnisotropy:function(){if(void 0!==i)return i;if(!0===t.has("EXT_texture_filter_anisotropic")){let r=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:o,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:c,maxTextureSize:h,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:f,maxVaryings:m,maxFragmentUniforms:g,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:v&&y,maxSamples:x}}function rH(e){let t=this,r=null,i=0,n=!1,a=!1,o=new tR,s=new eS,l={value:null,needsUpdate:!1};function u(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(e,r,i,n){let a=null!==e?e.length:0,u=null;if(0!==a){if(u=l.value,!0!==n||null===u){let t=i+4*a,n=r.matrixWorldInverse;s.getNormalMatrix(n),(null===u||u.length<t)&&(u=new Float32Array(t));for(let t=0,r=i;t!==a;++t,r+=4)o.copy(e[t]).applyMatrix4(n,s),o.normal.toArray(u,r),u[r+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,u}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t,a){let o=0!==e.length||t||0!==i||n;return n=t,r=c(e,a,0),i=e.length,o},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1,u()},this.setState=function(t,o,s){let h=t.clippingPlanes,d=t.clipIntersection,p=t.clipShadows,f=e.get(t);if(n&&null!==h&&0!==h.length&&(!a||p)){let e=a?0:i,t=4*e,n=f.clippingState||null;l.value=n,n=c(h,o,t,s);for(let e=0;e!==t;++e)n[e]=r[e];f.clippingState=n,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=e}else a?c(null):u()}}rO.physical={uniforms:e4([rO.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new I(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new tX(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:rI.meshphysical_vert,fragmentShader:rI.meshphysical_frag};class rG extends eW{constructor(e,t,r){if(super(),this.type="CubeCamera",!0!==r.isWebGLCubeRenderTarget)return void console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");this.renderTarget=r;const i=new eX(90,1,e,t);i.layers=this.layers,i.up.set(0,-1,0),i.lookAt(new P(1,0,0)),this.add(i);const n=new eX(90,1,e,t);n.layers=this.layers,n.up.set(0,-1,0),n.lookAt(new P(-1,0,0)),this.add(n);const a=new eX(90,1,e,t);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(new P(0,1,0)),this.add(a);const o=new eX(90,1,e,t);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(new P(0,-1,0)),this.add(o);const s=new eX(90,1,e,t);s.layers=this.layers,s.up.set(0,-1,0),s.lookAt(new P(0,0,1)),this.add(s);const l=new eX(90,1,e,t);l.layers=this.layers,l.up.set(0,-1,0),l.lookAt(new P(0,0,-1)),this.add(l)}update(e,t){null===this.parent&&this.updateMatrixWorld();let r=this.renderTarget,[i,n,a,o,s,l]=this.children,u=e.xr.enabled,c=e.getRenderTarget();e.xr.enabled=!1;let h=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0),e.render(t,i),e.setRenderTarget(r,1),e.render(t,n),e.setRenderTarget(r,2),e.render(t,a),e.setRenderTarget(r,3),e.render(t,o),e.setRenderTarget(r,4),e.render(t,s),r.texture.generateMipmaps=h,e.setRenderTarget(r,5),e.render(t,l),e.setRenderTarget(c),e.xr.enabled=u}}class rV extends e${constructor(e,t,r,i,n,a,o,s,l,u){super(e=void 0!==e?e:[],t=void 0!==t?t:301,r,i,n,a,o=void 0!==o?o:1022,s,l,u),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}rV.prototype.isCubeTexture=!0;class rW extends e0{constructor(e,t,r){Number.isInteger(t)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),t=r),super(e,e,t),t=t||{},this.texture=new rV(void 0,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.generateMipmaps=void 0!==t.generateMipmaps&&t.generateMipmaps,this.texture.minFilter=void 0!==t.minFilter?t.minFilter:1006,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.format=1023,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new rN(5,5,5),n=new e8({name:"CubemapFromEquirect",uniforms:e3(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:1,blending:0});n.uniforms.tEquirect.value=t;let a=new rE(i,n),o=t.minFilter;return 1008===t.minFilter&&(t.minFilter=1006),new rG(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,r,i){let n=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,r,i);e.setRenderTarget(n)}}function rj(e){let t=new WeakMap;function r(e,t){return 303===t?e.mapping=301:304===t&&(e.mapping=302),e}function i(e){let r=e.target;r.removeEventListener("dispose",i);let n=t.get(r);void 0!==n&&(t.delete(r),n.dispose())}return{get:function(n){if(n&&n.isTexture){let a=n.mapping;if(303===a||304===a)if(t.has(n))return r(t.get(n).texture,n.mapping);else{let a=n.image;if(!a||!(a.height>0))return null;{let o=e.getRenderTarget(),s=new rW(a.height/2);return s.fromEquirectangularTexture(e,n),t.set(n,s),e.setRenderTarget(o),n.addEventListener("dispose",i),r(s.texture,n.mapping)}}}return n},dispose:function(){t=new WeakMap}}}function rq(e){let t={};function r(r){let i;if(void 0!==t[r])return t[r];switch(r){case"WEBGL_depth_texture":i=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=e.getExtension(r)}return t[r]=i,i}return{has:function(e){return null!==r(e)},init:function(e){e.isWebGL2?r("EXT_color_buffer_float"):(r("WEBGL_depth_texture"),r("OES_texture_float"),r("OES_texture_half_float"),r("OES_texture_half_float_linear"),r("OES_standard_derivatives"),r("OES_element_index_uint"),r("OES_vertex_array_object"),r("ANGLE_instanced_arrays")),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float")},get:function(e){let t=r(e);return null===t&&console.warn("THREE.WebGLRenderer: "+e+" extension not supported."),t}}}function rX(e,t,r,i){let n={},a=new WeakMap;function o(e){let s=e.target;for(let e in null!==s.index&&t.remove(s.index),s.attributes)t.remove(s.attributes[e]);s.removeEventListener("dispose",o),delete n[s.id];let l=a.get(s);l&&(t.remove(l),a.delete(s)),i.releaseStatesOfGeometry(s),!0===s.isInstancedBufferGeometry&&delete s._maxInstanceCount,r.memory.geometries--}function s(e){let r=[],i=e.index,n=e.attributes.position,o=0;if(null!==i){let e=i.array;o=i.version;for(let t=0,i=e.length;t<i;t+=3){let i=e[t+0],n=e[t+1],a=e[t+2];r.push(i,n,n,a,a,i)}}else{let e=n.array;o=n.version;for(let t=0,i=e.length/3-1;t<i;t+=3){let e=t+0,i=t+1,n=t+2;r.push(e,i,i,n,n,e)}}let s=new(t9(r)>65535?t4:t2)(r,1);s.version=o;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return!0===n[t.id]||(t.addEventListener("dispose",o),n[t.id]=!0,r.memory.geometries++),t},update:function(r){let i=r.attributes;for(let r in i)t.update(i[r],e.ARRAY_BUFFER);let n=r.morphAttributes;for(let r in n){let i=n[r];for(let r=0,n=i.length;r<n;r++)t.update(i[r],e.ARRAY_BUFFER)}},getWireframeAttribute:function(e){let t=a.get(e);if(t){let r=e.index;null!==r&&t.version<r.version&&s(e)}else s(e);return a.get(e)}}}function rY(e,t,r,i){let n,a,o,s=i.isWebGL2;this.setMode=function(e){n=e},this.setIndex=function(e){a=e.type,o=e.bytesPerElement},this.render=function(t,i){e.drawElements(n,i,a,t*o),r.update(i,n,1)},this.renderInstances=function(i,l,u){let c,h;if(0!==u){if(s)c=e,h="drawElementsInstanced";else if(c=t.get("ANGLE_instanced_arrays"),h="drawElementsInstancedANGLE",null===c)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](n,l,a,i*o,u),r.update(l,n,u)}}}function rZ(e){let t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(r,i,n){switch(t.calls++,i){case e.TRIANGLES:t.triangles+=r/3*n;break;case e.LINES:t.lines+=r/2*n;break;case e.LINE_STRIP:t.lines+=n*(r-1);break;case e.LINE_LOOP:t.lines+=n*r;break;case e.POINTS:t.points+=n*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function rK(e,t){return e[0]-t[0]}function r$(e,t){return Math.abs(t[1])-Math.abs(e[1])}function rQ(e){let t={},r=new Float32Array(8),i=[];for(let e=0;e<8;e++)i[e]=[e,0];return{update:function(n,a,o,s){let l=n.morphTargetInfluences,u=void 0===l?0:l.length,c=t[a.id];if(void 0===c){c=[];for(let e=0;e<u;e++)c[e]=[e,0];t[a.id]=c}for(let e=0;e<u;e++){let t=c[e];t[0]=e,t[1]=l[e]}c.sort(r$);for(let e=0;e<8;e++)e<u&&c[e][1]?(i[e][0]=c[e][0],i[e][1]=c[e][1]):(i[e][0]=Number.MAX_SAFE_INTEGER,i[e][1]=0);i.sort(rK);let h=o.morphTargets&&a.morphAttributes.position,d=o.morphNormals&&a.morphAttributes.normal,p=0;for(let e=0;e<8;e++){let t=i[e],n=t[0],o=t[1];n!==Number.MAX_SAFE_INTEGER&&o?(h&&a.getAttribute("morphTarget"+e)!==h[n]&&a.setAttribute("morphTarget"+e,h[n]),d&&a.getAttribute("morphNormal"+e)!==d[n]&&a.setAttribute("morphNormal"+e,d[n]),r[e]=o,p+=o):(h&&!0===a.hasAttribute("morphTarget"+e)&&a.deleteAttribute("morphTarget"+e),d&&!0===a.hasAttribute("morphNormal"+e)&&a.deleteAttribute("morphNormal"+e),r[e]=0)}let f=a.morphTargetsRelative?1:1-p;s.getUniforms().setValue(e,"morphTargetBaseInfluence",f),s.getUniforms().setValue(e,"morphTargetInfluences",r)}}}function rJ(e,t,r,i){let n=new WeakMap;function a(e){let t=e.target;t.removeEventListener("dispose",a),r.remove(t.instanceMatrix),null!==t.instanceColor&&r.remove(t.instanceColor)}return{update:function(o){let s=i.render.frame,l=o.geometry,u=t.get(o,l);return n.get(u)!==s&&(t.update(u),n.set(u,s)),o.isInstancedMesh&&(!1===o.hasEventListener("dispose",a)&&o.addEventListener("dispose",a),r.update(o.instanceMatrix,e.ARRAY_BUFFER),null!==o.instanceColor&&r.update(o.instanceColor,e.ARRAY_BUFFER)),u},dispose:function(){n=new WeakMap}}}rW.prototype.isWebGLCubeRenderTarget=!0;class r0 extends e${constructor(e=null,t=1,r=1,i=1){super(null),this.image={data:e,width:t,height:r,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.needsUpdate=!0}}r0.prototype.isDataTexture2DArray=!0;class r1 extends e${constructor(e=null,t=1,r=1,i=1){super(null),this.image={data:e,width:t,height:r,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.needsUpdate=!0}}r1.prototype.isDataTexture3D=!0;let r2=new e$,r3=new r0,r4=new r1,r5=new rV,r6=[],r8=[],r9=new Float32Array(16),r7=new Float32Array(9),ie=new Float32Array(4);function it(e,t,r){let i=e[0];if(i<=0||i>0)return e;let n=t*r,a=r6[n];if(void 0===a&&(a=new Float32Array(n),r6[n]=a),0!==t){i.toArray(a,0);for(let i=1,n=0;i!==t;++i)n+=r,e[i].toArray(a,n)}return a}function ir(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function ii(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function ia(e,t){let r=r8[t];void 0===r&&(r=new Int32Array(t),r8[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function io(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function is(e,t){let r=this.cache;if(void 0!==t.x)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(ir(r,t))return;e.uniform2fv(this.addr,t),ii(r,t)}}function il(e,t){let r=this.cache;if(void 0!==t.x)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(void 0!==t.r)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(ir(r,t))return;e.uniform3fv(this.addr,t),ii(r,t)}}function iu(e,t){let r=this.cache;if(void 0!==t.x)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(ir(r,t))return;e.uniform4fv(this.addr,t),ii(r,t)}}function ic(e,t){let r=this.cache,i=t.elements;if(void 0===i){if(ir(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),ii(r,t)}else{if(ir(r,i))return;ie.set(i),e.uniformMatrix2fv(this.addr,!1,ie),ii(r,i)}}function ih(e,t){let r=this.cache,i=t.elements;if(void 0===i){if(ir(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),ii(r,t)}else{if(ir(r,i))return;r7.set(i),e.uniformMatrix3fv(this.addr,!1,r7),ii(r,i)}}function id(e,t){let r=this.cache,i=t.elements;if(void 0===i){if(ir(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),ii(r,t)}else{if(ir(r,i))return;r9.set(i),e.uniformMatrix4fv(this.addr,!1,r9),ii(r,i)}}function ip(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function im(e,t){let r=this.cache;ir(r,t)||(e.uniform2iv(this.addr,t),ii(r,t))}function ig(e,t){let r=this.cache;ir(r,t)||(e.uniform3iv(this.addr,t),ii(r,t))}function iv(e,t){let r=this.cache;ir(r,t)||(e.uniform4iv(this.addr,t),ii(r,t))}function iy(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function ix(e,t){let r=this.cache;ir(r,t)||(e.uniform2uiv(this.addr,t),ii(r,t))}function ib(e,t){let r=this.cache;ir(r,t)||(e.uniform3uiv(this.addr,t),ii(r,t))}function iw(e,t){let r=this.cache;ir(r,t)||(e.uniform4uiv(this.addr,t),ii(r,t))}function i_(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.safeSetTexture2D(t||r2,n)}function iM(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture3D(t||r4,n)}function iE(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.safeSetTextureCube(t||r5,n)}function iS(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture2DArray(t||r3,n)}function iT(e,t){e.uniform1fv(this.addr,t)}function iL(e,t){let r=it(t,this.size,2);e.uniform2fv(this.addr,r)}function iA(e,t){let r=it(t,this.size,3);e.uniform3fv(this.addr,r)}function iR(e,t){let r=it(t,this.size,4);e.uniform4fv(this.addr,r)}function iC(e,t){let r=it(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function iP(e,t){let r=it(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function iN(e,t){let r=it(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function iD(e,t){e.uniform1iv(this.addr,t)}function iI(e,t){e.uniform2iv(this.addr,t)}function ik(e,t){e.uniform3iv(this.addr,t)}function iO(e,t){e.uniform4iv(this.addr,t)}function iF(e,t){e.uniform1uiv(this.addr,t)}function iU(e,t){e.uniform2uiv(this.addr,t)}function iz(e,t){e.uniform3uiv(this.addr,t)}function iB(e,t){e.uniform4uiv(this.addr,t)}function iH(e,t,r){let i=t.length,n=ia(r,i);e.uniform1iv(this.addr,n);for(let e=0;e!==i;++e)r.safeSetTexture2D(t[e]||r2,n[e])}function iG(e,t,r){let i=t.length,n=ia(r,i);e.uniform1iv(this.addr,n);for(let e=0;e!==i;++e)r.safeSetTextureCube(t[e]||r5,n[e])}function iV(e,t,r){this.id=e,this.addr=r,this.cache=[],this.setValue=function(e){switch(e){case 5126:return io;case 35664:return is;case 35665:return il;case 35666:return iu;case 35674:return ic;case 35675:return ih;case 35676:return id;case 5124:case 35670:return ip;case 35667:case 35671:return im;case 35668:case 35672:return ig;case 35669:case 35673:return iv;case 5125:return iy;case 36294:return ix;case 36295:return ib;case 36296:return iw;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return iE;case 36289:case 36303:case 36311:case 36292:return iS}}(t.type)}function iW(e,t,r){this.id=e,this.addr=r,this.cache=[],this.size=t.size,this.setValue=function(e){switch(e){case 5126:return iT;case 35664:return iL;case 35665:return iA;case 35666:return iR;case 35674:return iC;case 35675:return iP;case 35676:return iN;case 5124:case 35670:return iD;case 35667:case 35671:return iI;case 35668:case 35672:return ik;case 35669:case 35673:return iO;case 5125:return iF;case 36294:return iU;case 36295:return iz;case 36296:return iB;case 35678:case 36198:case 36298:case 36306:case 35682:return iH;case 35680:case 36300:case 36308:case 36293:return iG}}(t.type)}function ij(e){this.id=e,this.seq=[],this.map={}}iW.prototype.updateCache=function(e){let t=this.cache;e instanceof Float32Array&&t.length!==e.length&&(this.cache=new Float32Array(e.length)),ii(t,e)},ij.prototype.setValue=function(e,t,r){let i=this.seq;for(let n=0,a=i.length;n!==a;++n){let a=i[n];a.setValue(e,t[a.id],r)}};let iq=/(\w+)(\])?(\[|\.)?/g;function iX(e,t){e.seq.push(t),e.map[t.id]=t}function iY(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){let r=e.getActiveUniform(t,i),n=e.getUniformLocation(t,r.name);!function(e,t,r){let i=e.name,n=i.length;for(iq.lastIndex=0;;){let a=iq.exec(i),o=iq.lastIndex,s=a[1],l="]"===a[2],u=a[3];if(l&&(s|=0),void 0===u||"["===u&&o+2===n){iX(r,void 0===u?new iV(s,e,t):new iW(s,e,t));break}{let e=r.map[s];void 0===e&&iX(r,e=new ij(s)),r=e}}}(r,n,this)}}function iZ(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}iY.prototype.setValue=function(e,t,r,i){let n=this.map[t];void 0!==n&&n.setValue(e,r,i)},iY.prototype.setOptional=function(e,t,r){let i=t[r];void 0!==i&&this.setValue(e,r,i)},iY.upload=function(e,t,r,i){for(let n=0,a=t.length;n!==a;++n){let a=t[n],o=r[a.id];!1!==o.needsUpdate&&a.setValue(e,o.value,i)}},iY.seqWithValue=function(e,t){let r=[];for(let i=0,n=e.length;i!==n;++i){let n=e[i];n.id in t&&r.push(n)}return r};let iK=0;function i$(e){switch(e){case 3e3:return["Linear","( value )"];case 3001:return["sRGB","( value )"];case 3002:return["RGBE","( value )"];case 3004:return["RGBM","( value, 7.0 )"];case 3005:return["RGBM","( value, 16.0 )"];case 3006:return["RGBD","( value, 256.0 )"];case 3007:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case 3003:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",e),["Linear","( value )"]}}function iQ(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),n=e.getShaderInfoLog(t).trim();return i&&""===n?"":"THREE.WebGLShader: gl.getShaderInfoLog() "+r+"\n"+n+function(e){let t=e.split("\n");for(let e=0;e<t.length;e++)t[e]=e+1+": "+t[e];return t.join("\n")}(e.getShaderSource(t))}function iJ(e,t){let r=i$(t);return"vec4 "+e+"( vec4 value ) { return "+r[0]+"ToLinear"+r[1]+"; }"}function i0(e){return""!==e}function i1(e,t){return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function i2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}let i3=/^[ \t]*#include +<([\w\d./]+)>/gm;function i4(e){return e.replace(i3,i5)}function i5(e,t){let r=rI[t];if(void 0===r)throw Error("Can not resolve #include <"+t+">");return i4(r)}let i6=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,i8=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i9(e){return e.replace(i8,ne).replace(i6,i7)}function i7(e,t,r,i){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),ne(e,t,r,i)}function ne(e,t,r,i){let n="";for(let e=parseInt(t);e<parseInt(r);e++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+e+" ]").replace(/UNROLLED_LOOP_INDEX/g,e);return n}function nt(e){let t="precision "+e.precision+" float;\nprecision "+e.precision+" int;";return"highp"===e.precision?t+="\n#define HIGH_PRECISION":"mediump"===e.precision?t+="\n#define MEDIUM_PRECISION":"lowp"===e.precision&&(t+="\n#define LOW_PRECISION"),t}function nr(e,t,r,i){let n,a,o,s,l,u=e.getContext(),c=r.defines,h=r.vertexShader,d=r.fragmentShader,p=(l="SHADOWMAP_TYPE_BASIC",1===r.shadowMapType?l="SHADOWMAP_TYPE_PCF":2===r.shadowMapType?l="SHADOWMAP_TYPE_PCF_SOFT":3===r.shadowMapType&&(l="SHADOWMAP_TYPE_VSM"),l),f=function(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:case 307:t="ENVMAP_TYPE_CUBE_UV"}return t}(r),m=function(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case 302:case 307:t="ENVMAP_MODE_REFRACTION"}return t}(r),g=function(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD"}return t}(r),v=e.gammaFactor>0?e.gammaFactor:1,y=r.isWebGL2?"":[r.extensionDerivatives||r.envMapCubeUV||r.bumpMap||r.tangentSpaceNormalMap||r.clearcoatNormalMap||r.flatShading||"physical"===r.shaderID?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(i0).join("\n"),x=function(e){let t=[];for(let r in e){let i=e[r];!1!==i&&t.push("#define "+r+" "+i)}return t.join("\n")}(c),b=u.createProgram(),w=r.glslVersion?"#version "+r.glslVersion+"\n":"";if(r.isRawShaderMaterial)(n=[x].filter(i0).join("\n")).length>0&&(n+="\n"),(a=[y,x].filter(i0).join("\n")).length>0&&(a+="\n");else{let e;n=[nt(r),"#define SHADER_NAME "+r.shaderName,x,r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+v,"#define MAX_BONES "+r.maxBones,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+m:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMap&&r.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",r.normalMap&&r.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.displacementMap&&r.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.vertexTangents?"#define USE_TANGENT":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUvs?"#define USE_UV":"",r.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.useVertexTexture?"#define BONE_TEXTURE":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&!1===r.flatShading?"#define USE_MORPHNORMALS":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+p:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.logarithmicDepthBuffer&&r.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif","\n"].filter(i0).join("\n"),a=[y,nt(r),"#define SHADER_NAME "+r.shaderName,x,r.alphaTest?"#define ALPHATEST "+r.alphaTest+(r.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+v,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+f:"",r.envMap?"#define "+m:"",r.envMap?"#define "+g:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMap&&r.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",r.normalMap&&r.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.sheen?"#define USE_SHEEN":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.vertexTangents?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUvs?"#define USE_UV":"",r.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+p:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",r.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",r.logarithmicDepthBuffer&&r.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(r.extensionShaderTextureLOD||r.envMap)&&r.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",0!==r.toneMapping?"#define TONE_MAPPING":"",0!==r.toneMapping?rI.tonemapping_pars_fragment:"",0!==r.toneMapping?function(e,t){let r;switch(t){case 1:r="Linear";break;case 2:r="Reinhard";break;case 3:r="OptimizedCineon";break;case 4:r="ACESFilmic";break;case 5:r="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),r="Linear"}return"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",rI.encodings_pars_fragment,r.map?iJ("mapTexelToLinear",r.mapEncoding):"",r.matcap?iJ("matcapTexelToLinear",r.matcapEncoding):"",r.envMap?iJ("envMapTexelToLinear",r.envMapEncoding):"",r.emissiveMap?iJ("emissiveMapTexelToLinear",r.emissiveMapEncoding):"",r.lightMap?iJ("lightMapTexelToLinear",r.lightMapEncoding):"","vec4 linearToOutputTexel( vec4 value ) { return LinearTo"+(e=i$(r.outputEncoding))[0]+e[1]+"; }",r.depthPacking?"#define DEPTH_PACKING "+r.depthPacking:"","\n"].filter(i0).join("\n")}h=i2(h=i1(h=i4(h),r),r),d=i2(d=i1(d=i4(d),r),r),h=i9(h),d=i9(d),r.isWebGL2&&!0!==r.isRawShaderMaterial&&(w="#version 300 es\n",n="#define attribute in\n#define varying out\n#define texture2D texture\n"+n,a=["#define varying in",r.glslVersion===eY?"":"out highp vec4 pc_fragColor;",r.glslVersion===eY?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth\n#define texture2D texture\n#define textureCube texture\n#define texture2DProj textureProj\n#define texture2DLodEXT textureLod\n#define texture2DProjLodEXT textureProjLod\n#define textureCubeLodEXT textureLod\n#define texture2DGradEXT textureGrad\n#define texture2DProjGradEXT textureProjGrad\n#define textureCubeGradEXT textureGrad"].join("\n")+"\n"+a);let _=w+n+h,M=w+a+d,E=iZ(u,u.VERTEX_SHADER,_),S=iZ(u,u.FRAGMENT_SHADER,M);if(u.attachShader(b,E),u.attachShader(b,S),void 0!==r.index0AttributeName?u.bindAttribLocation(b,0,r.index0AttributeName):!0===r.morphTargets&&u.bindAttribLocation(b,0,"position"),u.linkProgram(b),e.debug.checkShaderErrors){let e=u.getProgramInfoLog(b).trim(),t=u.getShaderInfoLog(E).trim(),r=u.getShaderInfoLog(S).trim(),i=!0,o=!0;if(!1===u.getProgramParameter(b,u.LINK_STATUS)){i=!1;let t=iQ(u,E,"vertex"),r=iQ(u,S,"fragment");console.error("THREE.WebGLProgram: shader error: ",u.getError(),"gl.VALIDATE_STATUS",u.getProgramParameter(b,u.VALIDATE_STATUS),"gl.getProgramInfoLog",e,t,r)}else""!==e?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",e):(""===t||""===r)&&(o=!1);o&&(this.diagnostics={runnable:i,programLog:e,vertexShader:{log:t,prefix:n},fragmentShader:{log:r,prefix:a}})}return u.deleteShader(E),u.deleteShader(S),this.getUniforms=function(){return void 0===o&&(o=new iY(u,b)),o},this.getAttributes=function(){return void 0===s&&(s=function(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let i=e.getActiveAttrib(t,n).name;r[i]=e.getAttribLocation(t,i)}return r}(u,b)),s},this.destroy=function(){i.releaseStatesOfProgram(this),u.deleteProgram(b),this.program=void 0},this.name=r.shaderName,this.id=iK++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=E,this.fragmentShader=S,this}function ni(e,t,r,i,n,a){let o=[],s=i.isWebGL2,l=i.logarithmicDepthBuffer,u=i.floatVertexTextures,c=i.maxVertexUniforms,h=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},f=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function m(e){let t;return e&&e.isTexture?t=e.encoding:e&&e.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),t=e.texture.encoding):t=3e3,t}return{getParameters:function(n,o,f,g,v){let y,x,b=g.fog,w=n.isMeshStandardMaterial?g.environment:null,_=t.get(n.envMap||w),M=p[n.type],E=v.isSkinnedMesh?function(e){let t=e.skeleton.bones;if(u)return 1024;{let e=Math.min(Math.floor((c-20)/4),t.length);return e<t.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+t.length+" bones. This GPU supports "+e+"."),0):e}}(v):0;if(null!==n.precision&&(d=i.getMaxPrecision(n.precision))!==n.precision&&console.warn("THREE.WebGLProgram.getParameters:",n.precision,"not supported, using",d,"instead."),M){let e=rO[M];y=e.vertexShader,x=e.fragmentShader}else y=n.vertexShader,x=n.fragmentShader;let S=e.getRenderTarget();return{isWebGL2:s,shaderID:M,shaderName:n.type,vertexShader:y,fragmentShader:x,defines:n.defines,isRawShaderMaterial:!0===n.isRawShaderMaterial,glslVersion:n.glslVersion,precision:d,instancing:!0===v.isInstancedMesh,instancingColor:!0===v.isInstancedMesh&&null!==v.instanceColor,supportsVertexTextures:h,outputEncoding:null!==S?m(S.texture):e.outputEncoding,map:!!n.map,mapEncoding:m(n.map),matcap:!!n.matcap,matcapEncoding:m(n.matcap),envMap:!!_,envMapMode:_&&_.mapping,envMapEncoding:m(_),envMapCubeUV:!!_&&(306===_.mapping||307===_.mapping),lightMap:!!n.lightMap,lightMapEncoding:m(n.lightMap),aoMap:!!n.aoMap,emissiveMap:!!n.emissiveMap,emissiveMapEncoding:m(n.emissiveMap),bumpMap:!!n.bumpMap,normalMap:!!n.normalMap,objectSpaceNormalMap:1===n.normalMapType,tangentSpaceNormalMap:0===n.normalMapType,clearcoatMap:!!n.clearcoatMap,clearcoatRoughnessMap:!!n.clearcoatRoughnessMap,clearcoatNormalMap:!!n.clearcoatNormalMap,displacementMap:!!n.displacementMap,roughnessMap:!!n.roughnessMap,metalnessMap:!!n.metalnessMap,specularMap:!!n.specularMap,alphaMap:!!n.alphaMap,gradientMap:!!n.gradientMap,sheen:!!n.sheen,transmissionMap:!!n.transmissionMap,combine:n.combine,vertexTangents:n.normalMap&&n.vertexTangents,vertexColors:n.vertexColors,vertexAlphas:!0===n.vertexColors&&v.geometry.attributes.color&&4===v.geometry.attributes.color.itemSize,vertexUvs:!!n.map||!!n.bumpMap||!!n.normalMap||!!n.specularMap||!!n.alphaMap||!!n.emissiveMap||!!n.roughnessMap||!!n.metalnessMap||!!n.clearcoatMap||!!n.clearcoatRoughnessMap||!!n.clearcoatNormalMap||!!n.displacementMap||!!n.transmissionMap,uvsVertexOnly:!(n.map||n.bumpMap||n.normalMap||n.specularMap||n.alphaMap||n.emissiveMap||n.roughnessMap||n.metalnessMap||n.clearcoatNormalMap||n.transmissionMap)&&!!n.displacementMap,fog:!!b,useFog:n.fog,fogExp2:b&&b.isFogExp2,flatShading:!!n.flatShading,sizeAttenuation:n.sizeAttenuation,logarithmicDepthBuffer:l,skinning:n.skinning&&E>0,maxBones:E,useVertexTexture:u,morphTargets:n.morphTargets,morphNormals:n.morphNormals,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:n.dithering,shadowMapEnabled:e.shadowMap.enabled&&f.length>0,shadowMapType:e.shadowMap.type,toneMapping:n.toneMapped?e.toneMapping:0,physicallyCorrectLights:e.physicallyCorrectLights,premultipliedAlpha:n.premultipliedAlpha,alphaTest:n.alphaTest,doubleSided:2===n.side,flipSided:1===n.side,depthPacking:void 0!==n.depthPacking&&n.depthPacking,index0AttributeName:n.index0AttributeName,extensionDerivatives:n.extensions&&n.extensions.derivatives,extensionFragDepth:n.extensions&&n.extensions.fragDepth,extensionDrawBuffers:n.extensions&&n.extensions.drawBuffers,extensionShaderTextureLOD:n.extensions&&n.extensions.shaderTextureLOD,rendererExtensionFragDepth:s||r.has("EXT_frag_depth"),rendererExtensionDrawBuffers:s||r.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:s||r.has("EXT_shader_texture_lod"),customProgramCacheKey:n.customProgramCacheKey()}},getProgramCacheKey:function(t){let r=[];if(t.shaderID?r.push(t.shaderID):(r.push(t.fragmentShader),r.push(t.vertexShader)),void 0!==t.defines)for(let e in t.defines)r.push(e),r.push(t.defines[e]);if(!1===t.isRawShaderMaterial){for(let e=0;e<f.length;e++)r.push(t[f[e]]);r.push(e.outputEncoding),r.push(e.gammaFactor)}return r.push(t.customProgramCacheKey),r.join()},getUniforms:function(e){let t,r=p[e.type];return t=r?e3(rO[r].uniforms):e.uniforms},acquireProgram:function(t,r){let i;for(let e=0,t=o.length;e<t;e++){let t=o[e];if(t.cacheKey===r){i=t,++i.usedTimes;break}}return void 0===i&&(i=new nr(e,r,t,n),o.push(i)),i},releaseProgram:function(e){if(0==--e.usedTimes){let t=o.indexOf(e);o[t]=o[o.length-1],o.pop(),e.destroy()}},programs:o}}function nn(){let e=new WeakMap;return{get:function(t){let r=e.get(t);return void 0===r&&(r={},e.set(t,r)),r},remove:function(t){e.delete(t)},update:function(t,r,i){e.get(t)[r]=i},dispose:function(){e=new WeakMap}}}function na(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;if(e.program!==t.program)return e.program.id-t.program.id;if(e.material.id!==t.material.id)return e.material.id-t.material.id;if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function no(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function ns(e){let t=[],r=0,i=[],n=[],a={id:-1};function o(i,n,o,s,l,u){let c=t[r],h=e.get(o);return void 0===c?(c={id:i.id,object:i,geometry:n,material:o,program:h.program||a,groupOrder:s,renderOrder:i.renderOrder,z:l,group:u},t[r]=c):(c.id=i.id,c.object=i,c.geometry=n,c.material=o,c.program=h.program||a,c.groupOrder=s,c.renderOrder=i.renderOrder,c.z=l,c.group=u),r++,c}return{opaque:i,transparent:n,init:function(){r=0,i.length=0,n.length=0},push:function(e,t,r,a,s,l){let u=o(e,t,r,a,s,l);(!0===r.transparent?n:i).push(u)},unshift:function(e,t,r,a,s,l){let u=o(e,t,r,a,s,l);(!0===r.transparent?n:i).unshift(u)},finish:function(){for(let e=r,i=t.length;e<i;e++){let r=t[e];if(null===r.id)break;r.id=null,r.object=null,r.geometry=null,r.material=null,r.program=null,r.group=null}},sort:function(e,t){i.length>1&&i.sort(e||na),n.length>1&&n.sort(t||no)}}}function nl(e){let t=new WeakMap;return{get:function(r,i){let n;return!1===t.has(r)?(n=new ns(e),t.set(r,[n])):i>=t.get(r).length?(n=new ns(e),t.get(r).push(n)):n=t.get(r)[i],n},dispose:function(){t=new WeakMap}}}function nu(){let e={};return{get:function(t){let r;if(void 0!==e[t.id])return e[t.id];switch(t.type){case"DirectionalLight":r={direction:new P,color:new tX};break;case"SpotLight":r={position:new P,direction:new P,color:new tX,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new P,color:new tX,distance:0,decay:0};break;case"HemisphereLight":r={direction:new P,skyColor:new tX,groundColor:new tX};break;case"RectAreaLight":r={color:new tX,position:new P,halfWidth:new P,halfHeight:new P}}return e[t.id]=r,r}}}let nc=0;function nh(e,t){return!!t.castShadow-!!e.castShadow}function nd(e,t){let r,i=new nu,n=(r={},{get:function(e){let t;if(void 0!==r[e.id])return r[e.id];switch(e.type){case"DirectionalLight":case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new I,shadowCameraNear:1,shadowCameraFar:1e3}}return r[e.id]=t,t}}),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let e=0;e<9;e++)a.probe.push(new P);let o=new P,s=new F,l=new F;return{setup:function(r){let o=0,s=0,l=0;for(let e=0;e<9;e++)a.probe[e].set(0,0,0);let u=0,c=0,h=0,d=0,p=0,f=0,m=0,g=0;r.sort(nh);for(let e=0,t=r.length;e<t;e++){let t=r[e],v=t.color,y=t.intensity,x=t.distance,b=t.shadow&&t.shadow.map?t.shadow.map.texture:null;if(t.isAmbientLight)o+=v.r*y,s+=v.g*y,l+=v.b*y;else if(t.isLightProbe)for(let e=0;e<9;e++)a.probe[e].addScaledVector(t.sh.coefficients[e],y);else if(t.isDirectionalLight){let e=i.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity),t.castShadow){let e=t.shadow,r=n.get(t);r.shadowBias=e.bias,r.shadowNormalBias=e.normalBias,r.shadowRadius=e.radius,r.shadowMapSize=e.mapSize,a.directionalShadow[u]=r,a.directionalShadowMap[u]=b,a.directionalShadowMatrix[u]=t.shadow.matrix,f++}a.directional[u]=e,u++}else if(t.isSpotLight){let e=i.get(t);if(e.position.setFromMatrixPosition(t.matrixWorld),e.color.copy(v).multiplyScalar(y),e.distance=x,e.coneCos=Math.cos(t.angle),e.penumbraCos=Math.cos(t.angle*(1-t.penumbra)),e.decay=t.decay,t.castShadow){let e=t.shadow,r=n.get(t);r.shadowBias=e.bias,r.shadowNormalBias=e.normalBias,r.shadowRadius=e.radius,r.shadowMapSize=e.mapSize,a.spotShadow[h]=r,a.spotShadowMap[h]=b,a.spotShadowMatrix[h]=t.shadow.matrix,g++}a.spot[h]=e,h++}else if(t.isRectAreaLight){let e=i.get(t);e.color.copy(v).multiplyScalar(y),e.halfWidth.set(.5*t.width,0,0),e.halfHeight.set(0,.5*t.height,0),a.rectArea[d]=e,d++}else if(t.isPointLight){let e=i.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity),e.distance=t.distance,e.decay=t.decay,t.castShadow){let e=t.shadow,r=n.get(t);r.shadowBias=e.bias,r.shadowNormalBias=e.normalBias,r.shadowRadius=e.radius,r.shadowMapSize=e.mapSize,r.shadowCameraNear=e.camera.near,r.shadowCameraFar=e.camera.far,a.pointShadow[c]=r,a.pointShadowMap[c]=b,a.pointShadowMatrix[c]=t.shadow.matrix,m++}a.point[c]=e,c++}else if(t.isHemisphereLight){let e=i.get(t);e.skyColor.copy(t.color).multiplyScalar(y),e.groundColor.copy(t.groundColor).multiplyScalar(y),a.hemi[p]=e,p++}}d>0&&(t.isWebGL2||!0===e.has("OES_texture_float_linear")?(a.rectAreaLTC1=rk.LTC_FLOAT_1,a.rectAreaLTC2=rk.LTC_FLOAT_2):!0===e.has("OES_texture_half_float_linear")?(a.rectAreaLTC1=rk.LTC_HALF_1,a.rectAreaLTC2=rk.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),a.ambient[0]=o,a.ambient[1]=s,a.ambient[2]=l;let v=a.hash;(v.directionalLength!==u||v.pointLength!==c||v.spotLength!==h||v.rectAreaLength!==d||v.hemiLength!==p||v.numDirectionalShadows!==f||v.numPointShadows!==m||v.numSpotShadows!==g)&&(a.directional.length=u,a.spot.length=h,a.rectArea.length=d,a.point.length=c,a.hemi.length=p,a.directionalShadow.length=f,a.directionalShadowMap.length=f,a.pointShadow.length=m,a.pointShadowMap.length=m,a.spotShadow.length=g,a.spotShadowMap.length=g,a.directionalShadowMatrix.length=f,a.pointShadowMatrix.length=m,a.spotShadowMatrix.length=g,v.directionalLength=u,v.pointLength=c,v.spotLength=h,v.rectAreaLength=d,v.hemiLength=p,v.numDirectionalShadows=f,v.numPointShadows=m,v.numSpotShadows=g,a.version=nc++)},setupView:function(e,t){let r=0,i=0,n=0,u=0,c=0,h=t.matrixWorldInverse;for(let t=0,d=e.length;t<d;t++){let d=e[t];if(d.isDirectionalLight){let e=a.directional[r];e.direction.setFromMatrixPosition(d.matrixWorld),o.setFromMatrixPosition(d.target.matrixWorld),e.direction.sub(o),e.direction.transformDirection(h),r++}else if(d.isSpotLight){let e=a.spot[n];e.position.setFromMatrixPosition(d.matrixWorld),e.position.applyMatrix4(h),e.direction.setFromMatrixPosition(d.matrixWorld),o.setFromMatrixPosition(d.target.matrixWorld),e.direction.sub(o),e.direction.transformDirection(h),n++}else if(d.isRectAreaLight){let e=a.rectArea[u];e.position.setFromMatrixPosition(d.matrixWorld),e.position.applyMatrix4(h),l.identity(),s.copy(d.matrixWorld),s.premultiply(h),l.extractRotation(s),e.halfWidth.set(.5*d.width,0,0),e.halfHeight.set(0,.5*d.height,0),e.halfWidth.applyMatrix4(l),e.halfHeight.applyMatrix4(l),u++}else if(d.isPointLight){let e=a.point[i];e.position.setFromMatrixPosition(d.matrixWorld),e.position.applyMatrix4(h),i++}else if(d.isHemisphereLight){let e=a.hemi[c];e.direction.setFromMatrixPosition(d.matrixWorld),e.direction.transformDirection(h),e.direction.normalize(),c++}}},state:a}}function np(e,t){let r=new nd(e,t),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:r},setupLights:function(){r.setup(i)},setupLightsView:function(e){r.setupView(i,e)},pushLight:function(e){i.push(e)},pushShadow:function(e){n.push(e)}}}function nf(e,t){let r=new WeakMap;return{get:function(i,n=0){let a;return!1===r.has(i)?(a=new np(e,t),r.set(i,[a])):n>=r.get(i).length?(a=new np(e,t),r.get(i).push(a)):a=r.get(i)[n],a},dispose:function(){r=new WeakMap}}}class nm extends e2{constructor(e){super(),this.type="MeshDepthMaterial",this.depthPacking=3200,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}nm.prototype.isMeshDepthMaterial=!0;class ng extends e2{constructor(e){super(),this.type="MeshDistanceMaterial",this.referencePosition=new P,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}ng.prototype.isMeshDistanceMaterial=!0;let nv=`
uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;

#include <packing>

void main() {

	float mean = 0.0;
	float squared_mean = 0.0;

	// This seems totally useless but it's a crazy work around for a Adreno compiler bug
	float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );

	for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {

		#ifdef HORIZONTAL_PASS

			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;

		#else

			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;

		#endif

	}

	mean = mean * HALF_SAMPLE_RATE;
	squared_mean = squared_mean * HALF_SAMPLE_RATE;

	float std_dev = sqrt( squared_mean - mean * mean );

	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );

}
`,ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`;function nx(e,t,r){let i=new rR,n=new I,a=new I,o=new eJ,s=[],l=[],u={},c=r.maxTextureSize,h={0:1,1:0,2:2},d=new e8({defines:{SAMPLE_RATE:.25,HALF_SAMPLE_RATE:.125},uniforms:{shadow_pass:{value:null},resolution:{value:new I},radius:{value:4}},vertexShader:ny,fragmentShader:nv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new ro;f.setAttribute("position",new t$(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new rE(f,d),g=this;function v(e,t,r){let i=e|t<<1|r<<2,n=s[i];return void 0===n&&(n=new nm({depthPacking:3201,morphTargets:e,skinning:t}),s[i]=n),n}function y(e,t,r){let i=e|t<<1|r<<2,n=l[i];return void 0===n&&(n=new ng({morphTargets:e,skinning:t}),l[i]=n),n}function x(t,r,i,n,a,o,s){let l=null,c=v,d=t.customDepthMaterial;if(!0===n.isPointLight&&(c=y,d=t.customDistanceMaterial),void 0===d){let e=!1;!0===i.morphTargets&&(e=r.morphAttributes&&r.morphAttributes.position&&r.morphAttributes.position.length>0);let n=!1;!0===t.isSkinnedMesh&&(!0===i.skinning?n=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",t)),l=c(e,n,!0===t.isInstancedMesh)}else l=d;if(e.localClippingEnabled&&!0===i.clipShadows&&0!==i.clippingPlanes.length){let e=l.uuid,t=i.uuid,r=u[e];void 0===r&&(r={},u[e]=r);let n=r[t];void 0===n&&(n=l.clone(),r[t]=n),l=n}return l.visible=i.visible,l.wireframe=i.wireframe,3===s?l.side=null!==i.shadowSide?i.shadowSide:i.side:l.side=null!==i.shadowSide?i.shadowSide:h[i.side],l.clipShadows=i.clipShadows,l.clippingPlanes=i.clippingPlanes,l.clipIntersection=i.clipIntersection,l.wireframeLinewidth=i.wireframeLinewidth,l.linewidth=i.linewidth,!0===n.isPointLight&&!0===l.isMeshDistanceMaterial&&(l.referencePosition.setFromMatrixPosition(n.matrixWorld),l.nearDistance=a,l.farDistance=o),l}this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1,this.render=function(r,s,l){if(!1===g.enabled||!1===g.autoUpdate&&!1===g.needsUpdate||0===r.length)return;let u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);for(let u=0,h=r.length;u<h;u++){let h=r[u],f=h.shadow;if(void 0===f){console.warn("THREE.WebGLShadowMap:",h,"has no shadow.");continue}if(!1===f.autoUpdate&&!1===f.needsUpdate)continue;n.copy(f.mapSize);let g=f.getFrameExtents();if(n.multiply(g),a.copy(f.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(a.x=Math.floor(c/g.x),n.x=a.x*g.x,f.mapSize.x=a.x),n.y>c&&(a.y=Math.floor(c/g.y),n.y=a.y*g.y,f.mapSize.y=a.y)),null===f.map&&!f.isPointLightShadow&&3===this.type){let e={minFilter:1006,magFilter:1006,format:1023};f.map=new e0(n.x,n.y,e),f.map.texture.name=h.name+".shadowMap",f.mapPass=new e0(n.x,n.y,e),f.camera.updateProjectionMatrix()}if(null===f.map){let e={minFilter:1003,magFilter:1003,format:1023};f.map=new e0(n.x,n.y,e),f.map.texture.name=h.name+".shadowMap",f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let y=f.getViewportCount();for(let r=0;r<y;r++){let n=f.getViewport(r);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),v.viewport(o),f.updateMatrices(h,r),i=f.getFrustum(),function r(n,a,o,s,l){if(!1===n.visible)return;if(n.layers.test(a.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&3===l)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(o.matrixWorldInverse,n.matrixWorld);let r=t.update(n),i=n.material;if(Array.isArray(i)){let t=r.groups;for(let a=0,u=t.length;a<u;a++){let u=t[a],c=i[u.materialIndex];if(c&&c.visible){let t=x(n,r,c,s,o.near,o.far,l);e.renderBufferDirect(o,null,r,t,n,u)}}}else if(i.visible){let t=x(n,r,i,s,o.near,o.far,l);e.renderBufferDirect(o,null,r,t,n,null)}}let u=n.children;for(let e=0,t=u.length;e<t;e++)r(u[e],a,o,s,l)}(s,l,f.camera,h,this.type)}f.isPointLightShadow||3!==this.type||function(r,i){let n=t.update(m);d.uniforms.shadow_pass.value=r.map.texture,d.uniforms.resolution.value=r.mapSize,d.uniforms.radius.value=r.radius,e.setRenderTarget(r.mapPass),e.clear(),e.renderBufferDirect(i,null,n,d,m,null),p.uniforms.shadow_pass.value=r.mapPass.texture,p.uniforms.resolution.value=r.mapSize,p.uniforms.radius.value=r.radius,e.setRenderTarget(r.map),e.clear(),e.renderBufferDirect(i,null,n,p,m,null)}(f,l),f.needsUpdate=!1}g.needsUpdate=!1,e.setRenderTarget(u,h,f)}}function nb(e,t,r){let i=r.isWebGL2,n=new function(){let t=!1,r=new eJ,i=null,n=new eJ(0,0,0,0);return{setMask:function(r){i===r||t||(e.colorMask(r,r,r,r),i=r)},setLocked:function(e){t=e},setClear:function(t,i,a,o,s){!0===s&&(t*=o,i*=o,a*=o),r.set(t,i,a,o),!1===n.equals(r)&&(e.clearColor(t,i,a,o),n.copy(r))},reset:function(){t=!1,i=null,n.set(-1,0,0,0)}}},a=new function(){let t=!1,r=null,i=null,n=null;return{setTest:function(t){t?I(e.DEPTH_TEST):k(e.DEPTH_TEST)},setMask:function(i){r===i||t||(e.depthMask(i),r=i)},setFunc:function(t){if(i!==t){if(t)switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:default:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL)}else e.depthFunc(e.LEQUAL);i=t}},setLocked:function(e){t=e},setClear:function(t){n!==t&&(e.clearDepth(t),n=t)},reset:function(){t=!1,r=null,i=null,n=null}}},o=new function(){let t=!1,r=null,i=null,n=null,a=null,o=null,s=null,l=null,u=null;return{setTest:function(r){t||(r?I(e.STENCIL_TEST):k(e.STENCIL_TEST))},setMask:function(i){r===i||t||(e.stencilMask(i),r=i)},setFunc:function(t,r,o){(i!==t||n!==r||a!==o)&&(e.stencilFunc(t,r,o),i=t,n=r,a=o)},setOp:function(t,r,i){(o!==t||s!==r||l!==i)&&(e.stencilOp(t,r,i),o=t,s=r,l=i)},setLocked:function(e){t=e},setClear:function(t){u!==t&&(e.clearStencil(t),u=t)},reset:function(){t=!1,r=null,i=null,n=null,a=null,o=null,s=null,l=null,u=null}}},s={},l=null,u={},c=null,h=!1,d=null,p=null,f=null,m=null,g=null,v=null,y=null,x=!1,b=null,w=null,_=null,M=null,E=null,S=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,L=e.getParameter(e.VERSION);-1!==L.indexOf("WebGL")?T=parseFloat(/^WebGL (\d)/.exec(L)[1])>=1:-1!==L.indexOf("OpenGL ES")&&(T=parseFloat(/^OpenGL ES (\d)/.exec(L)[1])>=2);let A=null,R={},C=new eJ(0,0,e.canvas.width,e.canvas.height),P=new eJ(0,0,e.canvas.width,e.canvas.height);function N(t,r,i){let n=new Uint8Array(4),a=e.createTexture();e.bindTexture(t,a),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let t=0;t<i;t++)e.texImage2D(r+t,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,n);return a}let D={};function I(t){!0!==s[t]&&(e.enable(t),s[t]=!0)}function k(t){!1!==s[t]&&(e.disable(t),s[t]=!1)}D[e.TEXTURE_2D]=N(e.TEXTURE_2D,e.TEXTURE_2D,1),D[e.TEXTURE_CUBE_MAP]=N(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),n.setClear(0,0,0,1),a.setClear(1),o.setClear(0),I(e.DEPTH_TEST),a.setFunc(3),z(!1),B(1),I(e.CULL_FACE),U(0);let O={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};if(i)O[103]=e.MIN,O[104]=e.MAX;else{let e=t.get("EXT_blend_minmax");null!==e&&(O[103]=e.MIN_EXT,O[104]=e.MAX_EXT)}let F={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA};function U(t,r,i,n,a,o,s,l){if(0===t){!0===h&&(k(e.BLEND),h=!1);return}if(!1===h&&(I(e.BLEND),h=!0),5!==t){if(t!==d||l!==x){if((100!==p||100!==g)&&(e.blendEquation(e.FUNC_ADD),p=100,g=100),l)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ONE_MINUS_SRC_ALPHA);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFunc(e.ZERO,e.ONE_MINUS_SRC_COLOR);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",t)}f=null,m=null,v=null,y=null,d=t,x=l}return}a=a||r,o=o||i,s=s||n,(r!==p||a!==g)&&(e.blendEquationSeparate(O[r],O[a]),p=r,g=a),(i!==f||n!==m||o!==v||s!==y)&&(e.blendFuncSeparate(F[i],F[n],F[o],F[s]),f=i,m=n,v=o,y=s),d=t,x=null}function z(t){b!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),b=t)}function B(t){0!==t?(I(e.CULL_FACE),t!==w&&(1===t?e.cullFace(e.BACK):2===t?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):k(e.CULL_FACE),w=t}function H(t,r,i){t?(I(e.POLYGON_OFFSET_FILL),(M!==r||E!==i)&&(e.polygonOffset(r,i),M=r,E=i)):k(e.POLYGON_OFFSET_FILL)}function G(t){void 0===t&&(t=e.TEXTURE0+S-1),A!==t&&(e.activeTexture(t),A=t)}return{buffers:{color:n,depth:a,stencil:o},enable:I,disable:k,bindFramebuffer:function(t,r){null===r&&null!==l&&(r=l),u[t]!==r&&(e.bindFramebuffer(t,r),u[t]=r)},bindXRFramebuffer:function(t){t!==l&&(e.bindFramebuffer(e.FRAMEBUFFER,t),l=t)},useProgram:function(t){return c!==t&&(e.useProgram(t),c=t,!0)},setBlending:U,setMaterial:function(t,r){2===t.side?k(e.CULL_FACE):I(e.CULL_FACE);let i=1===t.side;r&&(i=!i),z(i),1===t.blending&&!1===t.transparent?U(0):U(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.premultipliedAlpha),a.setFunc(t.depthFunc),a.setTest(t.depthTest),a.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;o.setTest(s),s&&(o.setMask(t.stencilWriteMask),o.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),o.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),H(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),!0===t.alphaToCoverage?I(e.SAMPLE_ALPHA_TO_COVERAGE):k(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:z,setCullFace:B,setLineWidth:function(t){t!==_&&(T&&e.lineWidth(t),_=t)},setPolygonOffset:H,setScissorTest:function(t){t?I(e.SCISSOR_TEST):k(e.SCISSOR_TEST)},activeTexture:G,bindTexture:function(t,r){null===A&&G();let i=R[A];void 0===i&&(i={type:void 0,texture:void 0},R[A]=i),(i.type!==t||i.texture!==r)&&(e.bindTexture(t,r||D[t]),i.type=t,i.texture=r)},unbindTexture:function(){let t=R[A];void 0!==t&&void 0!==t.type&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error("THREE.WebGLState:",e)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error("THREE.WebGLState:",e)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error("THREE.WebGLState:",e)}},scissor:function(t){!1===C.equals(t)&&(e.scissor(t.x,t.y,t.z,t.w),C.copy(t))},viewport:function(t){!1===P.equals(t)&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),!0===i&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),s={},A=null,R={},l=null,u={},c=null,h=!1,d=null,p=null,f=null,m=null,g=null,v=null,y=null,x=!1,b=null,w=null,_=null,M=null,E=null,C.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),a.reset(),o.reset()}}}function nw(e,t,r,i,n,a,o){let s,l=n.isWebGL2,u=n.maxTextures,c=n.maxCubemapSize,h=n.maxTextureSize,d=n.maxSamples,p=new WeakMap,f=!1;try{f="undefined"!=typeof OffscreenCanvas&&null!==new OffscreenCanvas(1,1).getContext("2d")}catch(e){}function m(e,t){return f?new OffscreenCanvas(e,t):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function g(e,t,r,i){let n=1;if((e.width>i||e.height>i)&&(n=i/Math.max(e.width,e.height)),n<1||!0===t)if("undefined"!=typeof HTMLImageElement&&e instanceof HTMLImageElement||"undefined"!=typeof HTMLCanvasElement&&e instanceof HTMLCanvasElement||"undefined"!=typeof ImageBitmap&&e instanceof ImageBitmap){let i=t?R.floorPowerOfTwo:Math.floor,a=i(n*e.width),o=i(n*e.height);void 0===s&&(s=m(a,o));let l=r?m(a,o):s;return l.width=a,l.height=o,l.getContext("2d").drawImage(e,0,0,a,o),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+e.width+"x"+e.height+") to ("+a+"x"+o+")."),l}else"data"in e&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+e.width+"x"+e.height+").");return e}function v(e){return R.isPowerOfTwo(e.width)&&R.isPowerOfTwo(e.height)}function y(e,t){return e.generateMipmaps&&t&&1003!==e.minFilter&&1006!==e.minFilter}function x(t,r,n,a){e.generateMipmap(t),i.get(r).__maxMipLevel=Math.log2(Math.max(n,a))}function b(r,i,n){if(!1===l)return i;if(null!==r){if(void 0!==e[r])return e[r];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+r+"'")}let a=i;return i===e.RED&&(n===e.FLOAT&&(a=e.R32F),n===e.HALF_FLOAT&&(a=e.R16F),n===e.UNSIGNED_BYTE&&(a=e.R8)),i===e.RGB&&(n===e.FLOAT&&(a=e.RGB32F),n===e.HALF_FLOAT&&(a=e.RGB16F),n===e.UNSIGNED_BYTE&&(a=e.RGB8)),i===e.RGBA&&(n===e.FLOAT&&(a=e.RGBA32F),n===e.HALF_FLOAT&&(a=e.RGBA16F),n===e.UNSIGNED_BYTE&&(a=e.RGBA8)),(a===e.R16F||a===e.R32F||a===e.RGBA16F||a===e.RGBA32F)&&t.get("EXT_color_buffer_float"),a}function w(t){return 1003===t||1004===t||1005===t?e.NEAREST:e.LINEAR}function _(t){var r;let n,a=t.target;a.removeEventListener("dispose",_),r=a,void 0!==(n=i.get(r)).__webglInit&&(e.deleteTexture(n.__webglTexture),i.remove(r)),a.isVideoTexture&&p.delete(a),o.memory.textures--}function M(t){let r=t.target;r.removeEventListener("dispose",M),function(t){let r=t.texture,n=i.get(t),a=i.get(r);if(t){if(void 0!==a.__webglTexture&&e.deleteTexture(a.__webglTexture),t.depthTexture&&t.depthTexture.dispose(),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]),n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer),n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer&&e.deleteRenderbuffer(n.__webglColorRenderbuffer),n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer);i.remove(r),i.remove(t)}}(r),o.memory.textures--}let E=0;function S(t,n){var a;let s,l=i.get(t);if(t.isVideoTexture&&(a=t,s=o.render.frame,p.get(a)!==s&&(p.set(a,s),a.update())),t.version>0&&l.__version!==t.version){let e=t.image;if(void 0===e)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else{if(!1!==e.complete)return void N(l,t,n);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}r.activeTexture(e.TEXTURE0+n),r.bindTexture(e.TEXTURE_2D,l.__webglTexture)}function T(t,n){let o=i.get(t);t.version>0&&o.__version!==t.version?function(t,i,n){let o;if(6!==i.image.length)return;P(t,i),r.activeTexture(e.TEXTURE0+n),r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.NONE);let s=i&&(i.isCompressedTexture||i.image[0].isCompressedTexture),u=i.image[0]&&i.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)s||u?h[e]=u?i.image[e].image:i.image[e]:h[e]=g(i.image[e],!1,!0,c);let d=h[0],p=v(d)||l,f=a.convert(i.format),m=a.convert(i.type),w=b(i.internalFormat,f,m);if(C(e.TEXTURE_CUBE_MAP,i,p),s){for(let t=0;t<6;t++){o=h[t].mipmaps;for(let n=0;n<o.length;n++){let a=o[n];1023!==i.format&&1022!==i.format?null!==f?r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,w,a.width,a.height,0,a.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,w,a.width,a.height,0,f,m,a.data)}}t.__maxMipLevel=o.length-1}else{o=i.mipmaps;for(let t=0;t<6;t++)if(u){r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,w,h[t].width,h[t].height,0,f,m,h[t].data);for(let i=0;i<o.length;i++){let n=o[i].image[t].image;r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i+1,w,n.width,n.height,0,f,m,n.data)}}else{r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,w,f,m,h[t]);for(let i=0;i<o.length;i++){let n=o[i];r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i+1,w,f,m,n.image[t])}}t.__maxMipLevel=o.length}y(i,p)&&x(e.TEXTURE_CUBE_MAP,i,d.width,d.height),t.__version=i.version,i.onUpdate&&i.onUpdate(i)}(o,t,n):(r.activeTexture(e.TEXTURE0+n),r.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture))}let L={1e3:e.REPEAT,1001:e.CLAMP_TO_EDGE,1002:e.MIRRORED_REPEAT},A={1003:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,1006:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,1008:e.LINEAR_MIPMAP_LINEAR};function C(r,a,o){if(o?(e.texParameteri(r,e.TEXTURE_WRAP_S,L[a.wrapS]),e.texParameteri(r,e.TEXTURE_WRAP_T,L[a.wrapT]),(r===e.TEXTURE_3D||r===e.TEXTURE_2D_ARRAY)&&e.texParameteri(r,e.TEXTURE_WRAP_R,L[a.wrapR]),e.texParameteri(r,e.TEXTURE_MAG_FILTER,A[a.magFilter]),e.texParameteri(r,e.TEXTURE_MIN_FILTER,A[a.minFilter])):(e.texParameteri(r,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(r,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(r===e.TEXTURE_3D||r===e.TEXTURE_2D_ARRAY)&&e.texParameteri(r,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(1001!==a.wrapS||1001!==a.wrapT)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),e.texParameteri(r,e.TEXTURE_MAG_FILTER,w(a.magFilter)),e.texParameteri(r,e.TEXTURE_MIN_FILTER,w(a.minFilter)),1003!==a.minFilter&&1006!==a.minFilter&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),!0===t.has("EXT_texture_filter_anisotropic")){let o=t.get("EXT_texture_filter_anisotropic");(1015!==a.type||!1!==t.has("OES_texture_float_linear"))&&(!1!==l||1016!==a.type||!1!==t.has("OES_texture_half_float_linear"))&&(a.anisotropy>1||i.get(a).__currentAnisotropy)&&(e.texParameterf(r,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,n.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy)}}function P(t,r){void 0===t.__webglInit&&(t.__webglInit=!0,r.addEventListener("dispose",_),t.__webglTexture=e.createTexture(),o.memory.textures++)}function N(t,i,n){let o,s=e.TEXTURE_2D;i.isDataTexture2DArray&&(s=e.TEXTURE_2D_ARRAY),i.isDataTexture3D&&(s=e.TEXTURE_3D),P(t,i),r.activeTexture(e.TEXTURE0+n),r.bindTexture(s,t.__webglTexture),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.NONE);let u=!l&&(1001!==i.wrapS||1001!==i.wrapT||1003!==i.minFilter&&1006!==i.minFilter)&&!1===v(i.image),c=g(i.image,u,!1,h),d=v(c)||l,p=a.convert(i.format),f=a.convert(i.type),m=b(i.internalFormat,p,f);C(s,i,d);let w=i.mipmaps;if(i.isDepthTexture)m=e.DEPTH_COMPONENT,l?m=1015===i.type?e.DEPTH_COMPONENT32F:1014===i.type?e.DEPTH_COMPONENT24:1020===i.type?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT16:1015===i.type&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),1026===i.format&&m===e.DEPTH_COMPONENT&&1012!==i.type&&1014!==i.type&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),i.type=1012,f=a.convert(i.type)),1027===i.format&&m===e.DEPTH_COMPONENT&&(m=e.DEPTH_STENCIL,1020!==i.type&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),i.type=1020,f=a.convert(i.type))),r.texImage2D(e.TEXTURE_2D,0,m,c.width,c.height,0,p,f,null);else if(i.isDataTexture)if(w.length>0&&d){for(let t=0,i=w.length;t<i;t++)o=w[t],r.texImage2D(e.TEXTURE_2D,t,m,o.width,o.height,0,p,f,o.data);i.generateMipmaps=!1,t.__maxMipLevel=w.length-1}else r.texImage2D(e.TEXTURE_2D,0,m,c.width,c.height,0,p,f,c.data),t.__maxMipLevel=0;else if(i.isCompressedTexture){for(let t=0,n=w.length;t<n;t++)o=w[t],1023!==i.format&&1022!==i.format?null!==p?r.compressedTexImage2D(e.TEXTURE_2D,t,m,o.width,o.height,0,o.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):r.texImage2D(e.TEXTURE_2D,t,m,o.width,o.height,0,p,f,o.data);t.__maxMipLevel=w.length-1}else if(i.isDataTexture2DArray)r.texImage3D(e.TEXTURE_2D_ARRAY,0,m,c.width,c.height,c.depth,0,p,f,c.data),t.__maxMipLevel=0;else if(i.isDataTexture3D)r.texImage3D(e.TEXTURE_3D,0,m,c.width,c.height,c.depth,0,p,f,c.data),t.__maxMipLevel=0;else if(w.length>0&&d){for(let t=0,i=w.length;t<i;t++)o=w[t],r.texImage2D(e.TEXTURE_2D,t,m,p,f,o);i.generateMipmaps=!1,t.__maxMipLevel=w.length-1}else r.texImage2D(e.TEXTURE_2D,0,m,p,f,c),t.__maxMipLevel=0;y(i,d)&&x(s,i,c.width,c.height),t.__version=i.version,i.onUpdate&&i.onUpdate(i)}function D(t,n,o,s){let l=n.texture,u=a.convert(l.format),c=a.convert(l.type),h=b(l.internalFormat,u,c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?r.texImage3D(s,0,h,n.width,n.height,n.depth,0,u,c,null):r.texImage2D(s,0,h,n.width,n.height,0,u,c,null),r.bindFramebuffer(e.FRAMEBUFFER,t),e.framebufferTexture2D(e.FRAMEBUFFER,o,s,i.get(l).__webglTexture,0),r.bindFramebuffer(e.FRAMEBUFFER,null)}function I(t,r,i){if(e.bindRenderbuffer(e.RENDERBUFFER,t),r.depthBuffer&&!r.stencilBuffer){let n=e.DEPTH_COMPONENT16;if(i){let t=r.depthTexture;t&&t.isDepthTexture&&(1015===t.type?n=e.DEPTH_COMPONENT32F:1014===t.type&&(n=e.DEPTH_COMPONENT24));let i=k(r);e.renderbufferStorageMultisample(e.RENDERBUFFER,i,n,r.width,r.height)}else e.renderbufferStorage(e.RENDERBUFFER,n,r.width,r.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,t)}else if(r.depthBuffer&&r.stencilBuffer){if(i){let t=k(r);e.renderbufferStorageMultisample(e.RENDERBUFFER,t,e.DEPTH24_STENCIL8,r.width,r.height)}else e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,r.width,r.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,t)}else{let t=r.texture,n=a.convert(t.format),o=a.convert(t.type),s=b(t.internalFormat,n,o);if(i){let t=k(r);e.renderbufferStorageMultisample(e.RENDERBUFFER,t,s,r.width,r.height)}else e.renderbufferStorage(e.RENDERBUFFER,s,r.width,r.height)}e.bindRenderbuffer(e.RENDERBUFFER,null)}function k(e){return l&&e.isWebGLMultisampleRenderTarget?Math.min(d,e.samples):0}let O=!1,F=!1;this.allocateTextureUnit=function(){let e=E;return e>=u&&console.warn("THREE.WebGLTextures: Trying to use "+e+" texture units while this GPU supports only "+u),E+=1,e},this.resetTextureUnits=function(){E=0},this.setTexture2D=S,this.setTexture2DArray=function(t,n){let a=i.get(t);t.version>0&&a.__version!==t.version?N(a,t,n):(r.activeTexture(e.TEXTURE0+n),r.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture))},this.setTexture3D=function(t,n){let a=i.get(t);t.version>0&&a.__version!==t.version?N(a,t,n):(r.activeTexture(e.TEXTURE0+n),r.bindTexture(e.TEXTURE_3D,a.__webglTexture))},this.setTextureCube=T,this.setupRenderTarget=function(t){let n=t.texture,s=i.get(t),u=i.get(n);t.addEventListener("dispose",M),u.__webglTexture=e.createTexture(),u.__version=n.version,o.memory.textures++;let c=!0===t.isWebGLCubeRenderTarget,h=!0===t.isWebGLMultisampleRenderTarget,d=n.isDataTexture3D||n.isDataTexture2DArray,p=v(t)||l;if(l&&1022===n.format&&(1015===n.type||1016===n.type)&&(n.format=1023,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),c){s.__webglFramebuffer=[];for(let t=0;t<6;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else if(s.__webglFramebuffer=e.createFramebuffer(),h)if(l){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer);let i=a.convert(n.format),o=a.convert(n.type),l=b(n.internalFormat,i,o),u=k(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),r.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer),e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),I(s.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(c){r.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture),C(e.TEXTURE_CUBE_MAP,n,p);for(let r=0;r<6;r++)D(s.__webglFramebuffer[r],t,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r);y(n,p)&&x(e.TEXTURE_CUBE_MAP,n,t.width,t.height),r.bindTexture(e.TEXTURE_CUBE_MAP,null)}else{let i=e.TEXTURE_2D;d&&(l?i=n.isDataTexture3D?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),r.bindTexture(i,u.__webglTexture),C(i,n,p),D(s.__webglFramebuffer,t,e.COLOR_ATTACHMENT0,i),y(n,p)&&x(e.TEXTURE_2D,n,t.width,t.height),r.bindTexture(e.TEXTURE_2D,null)}t.depthBuffer&&function(t){let n=i.get(t),a=!0===t.isWebGLCubeRenderTarget;if(t.depthTexture){if(a)throw Error("target.depthTexture not supported in Cube render targets");var o=n.__webglFramebuffer;if(t&&t.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(r.bindFramebuffer(e.FRAMEBUFFER,o),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(t.depthTexture).__webglTexture&&t.depthTexture.image.width===t.width&&t.depthTexture.image.height===t.height||(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),S(t.depthTexture,0);let s=i.get(t.depthTexture).__webglTexture;if(1026===t.depthTexture.format)e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,s,0);else if(1027===t.depthTexture.format)e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,s,0);else throw Error("Unknown depthTexture format")}else if(a){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]=e.createRenderbuffer(),I(n.__webglDepthbuffer[i],t,!1)}else r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer=e.createRenderbuffer(),I(n.__webglDepthbuffer,t,!1);r.bindFramebuffer(e.FRAMEBUFFER,null)}(t)},this.updateRenderTargetMipmap=function(t){let n=t.texture;if(y(n,v(t)||l)){let a=t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,o=i.get(n).__webglTexture;r.bindTexture(a,o),x(a,n,t.width,t.height),r.bindTexture(a,null)}},this.updateMultisampleRenderTarget=function(t){if(t.isWebGLMultisampleRenderTarget)if(l){let n=i.get(t);r.bindFramebuffer(e.READ_FRAMEBUFFER,n.__webglMultisampledFramebuffer),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,n.__webglFramebuffer);let a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT;t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&(s|=e.STENCIL_BUFFER_BIT),e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),r.bindFramebuffer(e.FRAMEBUFFER,n.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")},this.safeSetTexture2D=function(e,t){e&&e.isWebGLRenderTarget&&(!1===O&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),O=!0),e=e.texture),S(e,t)},this.safeSetTextureCube=function(e,t){e&&e.isWebGLCubeRenderTarget&&(!1===F&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),F=!0),e=e.texture),T(e,t)}}function n_(e,t,r){let i=r.isWebGL2;return{convert:function(r){let n;if(1009===r)return e.UNSIGNED_BYTE;if(1017===r)return e.UNSIGNED_SHORT_4_4_4_4;if(1018===r)return e.UNSIGNED_SHORT_5_5_5_1;if(1019===r)return e.UNSIGNED_SHORT_5_6_5;if(1010===r)return e.BYTE;if(1011===r)return e.SHORT;if(1012===r)return e.UNSIGNED_SHORT;if(1013===r)return e.INT;if(1014===r)return e.UNSIGNED_INT;if(1015===r)return e.FLOAT;if(1016===r)return i?e.HALF_FLOAT:null!==(n=t.get("OES_texture_half_float"))?n.HALF_FLOAT_OES:null;if(1021===r)return e.ALPHA;if(1022===r)return e.RGB;if(1023===r)return e.RGBA;if(1024===r)return e.LUMINANCE;if(1025===r)return e.LUMINANCE_ALPHA;if(1026===r)return e.DEPTH_COMPONENT;if(1027===r)return e.DEPTH_STENCIL;if(1028===r)return e.RED;if(1029===r)return e.RED_INTEGER;if(1030===r)return e.RG;if(1031===r)return e.RG_INTEGER;if(1032===r)return e.RGB_INTEGER;if(1033===r)return e.RGBA_INTEGER;if(33776===r||33777===r||33778===r||33779===r){if(null===(n=t.get("WEBGL_compressed_texture_s3tc")))return null;if(33776===r)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(33777===r)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(33778===r)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(33779===r)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(35840===r||35841===r||35842===r||35843===r){if(null===(n=t.get("WEBGL_compressed_texture_pvrtc")))return null;if(35840===r)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(35841===r)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(35842===r)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(35843===r)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(36196===r)return null!==(n=t.get("WEBGL_compressed_texture_etc1"))?n.COMPRESSED_RGB_ETC1_WEBGL:null;if((37492===r||37496===r)&&null!==(n=t.get("WEBGL_compressed_texture_etc"))){if(37492===r)return n.COMPRESSED_RGB8_ETC2;if(37496===r)return n.COMPRESSED_RGBA8_ETC2_EAC}return 37808===r||37809===r||37810===r||37811===r||37812===r||37813===r||37814===r||37815===r||37816===r||37817===r||37818===r||37819===r||37820===r||37821===r||37840===r||37841===r||37842===r||37843===r||37844===r||37845===r||37846===r||37847===r||37848===r||37849===r||37850===r||37851===r||37852===r||37853===r?null!==(n=t.get("WEBGL_compressed_texture_astc"))?r:null:36492===r?null!==(n=t.get("EXT_texture_compression_bptc"))?r:null:1020===r?i?e.UNSIGNED_INT_24_8:null!==(n=t.get("WEBGL_depth_texture"))?n.UNSIGNED_INT_24_8_WEBGL:null:void 0}}}class nM extends eX{constructor(e=[]){super(),this.cameras=e}}nM.prototype.isArrayCamera=!0;class nE extends eW{constructor(){super(),this.type="Group"}}function nS(){this._targetRay=null,this._grip=null,this._hand=null}function nT(e,t){let r=this,i=e.state,n=null,a=1,o=null,s="local-floor",l=null,u=[],c=new Map,h=new eX;h.layers.enable(1),h.viewport=new eJ;let d=new eX;d.layers.enable(2),d.viewport=new eJ;let p=[h,d],f=new nM;f.layers.enable(1),f.layers.enable(2);let m=null,g=null;function v(e){let t=c.get(e.inputSource);t&&t.dispatchEvent({type:e.type,data:e.inputSource})}function y(){c.forEach(function(e,t){e.disconnect(t)}),c.clear(),m=null,g=null,i.bindXRFramebuffer(null),e.setRenderTarget(e.getRenderTarget()),E.stop(),r.isPresenting=!1,r.dispatchEvent({type:"sessionend"})}function x(e){let t=n.inputSources;for(let e=0;e<u.length;e++)c.set(t[e],u[e]);for(let t=0;t<e.removed.length;t++){let r=e.removed[t],i=c.get(r);i&&(i.dispatchEvent({type:"disconnected",data:r}),c.delete(r))}for(let t=0;t<e.added.length;t++){let r=e.added[t],i=c.get(r);i&&i.dispatchEvent({type:"connected",data:r})}}this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=u[e];return void 0===t&&(t=new nS,u[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=u[e];return void 0===t&&(t=new nS,u[e]=t),t.getGripSpace()},this.getHand=function(e){let t=u[e];return void 0===t&&(t=new nS,u[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){a=e,!0===r.isPresenting&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(e){s=e,!0===r.isPresenting&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o},this.getSession=function(){return n},this.setSession=async function(e){if(null!==(n=e)){n.addEventListener("select",v),n.addEventListener("selectstart",v),n.addEventListener("selectend",v),n.addEventListener("squeeze",v),n.addEventListener("squeezestart",v),n.addEventListener("squeezeend",v),n.addEventListener("end",y),n.addEventListener("inputsourceschange",x);let e=t.getContextAttributes();!0!==e.xrCompatible&&await t.makeXRCompatible();let i={antialias:e.antialias,alpha:e.alpha,depth:e.depth,stencil:e.stencil,framebufferScaleFactor:a},l=new XRWebGLLayer(n,t,i);n.updateRenderState({baseLayer:l}),o=await n.requestReferenceSpace(s),E.setContext(n),E.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}};let b=new P,w=new P;function _(e,t){null===t?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.getCamera=function(e){f.near=d.near=h.near=e.near,f.far=d.far=h.far=e.far,(m!==f.near||g!==f.far)&&(n.updateRenderState({depthNear:f.near,depthFar:f.far}),m=f.near,g=f.far);let t=e.parent,r=f.cameras;_(f,t);for(let e=0;e<r.length;e++)_(r[e],t);e.matrixWorld.copy(f.matrixWorld),e.matrix.copy(f.matrix),e.matrix.decompose(e.position,e.quaternion,e.scale);let i=e.children;for(let e=0,t=i.length;e<t;e++)i[e].updateMatrixWorld(!0);if(2===r.length){let e,t,r,i,n,a,o,s,l,u,c,p,m;b.setFromMatrixPosition(h.matrixWorld),w.setFromMatrixPosition(d.matrixWorld),e=b.distanceTo(w),t=h.projectionMatrix.elements,r=d.projectionMatrix.elements,i=t[14]/(t[10]-1),n=t[14]/(t[10]+1),a=(t[9]+1)/t[5],o=(t[9]-1)/t[5],s=(t[8]-1)/t[0],c=-((u=e/(-s+(l=(r[8]+1)/r[0])))*s),h.matrixWorld.decompose(f.position,f.quaternion,f.scale),f.translateX(c),f.translateZ(u),f.matrixWorld.compose(f.position,f.quaternion,f.scale),f.matrixWorldInverse.copy(f.matrixWorld).invert(),p=i+u,m=n+u,f.projectionMatrix.makePerspective(i*s-c,i*l+(e-c),a*n/m*p,o*n/m*p,p,m)}else f.projectionMatrix.copy(h.projectionMatrix);return f};let M=null,E=new rC;E.setAnimationLoop(function(e,t){if(null!==(l=t.getViewerPose(o))){let e=l.views,t=n.renderState.baseLayer;i.bindXRFramebuffer(t.framebuffer);let r=!1;e.length!==f.cameras.length&&(f.cameras.length=0,r=!0);for(let i=0;i<e.length;i++){let n=e[i],a=t.getViewport(n),o=p[i];o.matrix.fromArray(n.transform.matrix),o.projectionMatrix.fromArray(n.projectionMatrix),o.viewport.set(a.x,a.y,a.width,a.height),0===i&&f.matrix.copy(o.matrix),!0===r&&f.cameras.push(o)}}let r=n.inputSources;for(let e=0;e<u.length;e++){let i=u[e],n=r[e];i.update(n,t,o)}M&&M(e,t)}),this.setAnimationLoop=function(e){M=e},this.dispose=function(){}}function nL(e){function t(t,r){let i,n;t.opacity.value=r.opacity,r.color&&t.diffuse.value.copy(r.color),r.emissive&&t.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(t.map.value=r.map),r.alphaMap&&(t.alphaMap.value=r.alphaMap),r.specularMap&&(t.specularMap.value=r.specularMap);let a=e.get(r).envMap;if(a){t.envMap.value=a,t.flipEnvMap.value=a.isCubeTexture&&a._needsFlipEnvMap?-1:1,t.reflectivity.value=r.reflectivity,t.refractionRatio.value=r.refractionRatio;let i=e.get(a).__maxMipLevel;void 0!==i&&(t.maxMipLevel.value=i)}r.lightMap&&(t.lightMap.value=r.lightMap,t.lightMapIntensity.value=r.lightMapIntensity),r.aoMap&&(t.aoMap.value=r.aoMap,t.aoMapIntensity.value=r.aoMapIntensity),r.map?i=r.map:r.specularMap?i=r.specularMap:r.displacementMap?i=r.displacementMap:r.normalMap?i=r.normalMap:r.bumpMap?i=r.bumpMap:r.roughnessMap?i=r.roughnessMap:r.metalnessMap?i=r.metalnessMap:r.alphaMap?i=r.alphaMap:r.emissiveMap?i=r.emissiveMap:r.clearcoatMap?i=r.clearcoatMap:r.clearcoatNormalMap?i=r.clearcoatNormalMap:r.clearcoatRoughnessMap&&(i=r.clearcoatRoughnessMap),void 0!==i&&(i.isWebGLRenderTarget&&(i=i.texture),!0===i.matrixAutoUpdate&&i.updateMatrix(),t.uvTransform.value.copy(i.matrix)),r.aoMap?n=r.aoMap:r.lightMap&&(n=r.lightMap),void 0!==n&&(n.isWebGLRenderTarget&&(n=n.texture),!0===n.matrixAutoUpdate&&n.updateMatrix(),t.uv2Transform.value.copy(n.matrix))}function r(t,r){t.roughness.value=r.roughness,t.metalness.value=r.metalness,r.roughnessMap&&(t.roughnessMap.value=r.roughnessMap),r.metalnessMap&&(t.metalnessMap.value=r.metalnessMap),r.emissiveMap&&(t.emissiveMap.value=r.emissiveMap),r.bumpMap&&(t.bumpMap.value=r.bumpMap,t.bumpScale.value=r.bumpScale,1===r.side&&(t.bumpScale.value*=-1)),r.normalMap&&(t.normalMap.value=r.normalMap,t.normalScale.value.copy(r.normalScale),1===r.side&&t.normalScale.value.negate()),r.displacementMap&&(t.displacementMap.value=r.displacementMap,t.displacementScale.value=r.displacementScale,t.displacementBias.value=r.displacementBias),e.get(r).envMap&&(t.envMapIntensity.value=r.envMapIntensity)}return{refreshFogUniforms:function(e,t){e.fogColor.value.copy(t.color),t.isFog?(e.fogNear.value=t.near,e.fogFar.value=t.far):t.isFogExp2&&(e.fogDensity.value=t.density)},refreshMaterialUniforms:function(e,i,n,a){var o,s,l,u,c,h,d,p,f,m,g,v,y,x,b,w,_,M,E,S,T,L,A,R,C,P;let N,D;i.isMeshBasicMaterial?t(e,i):i.isMeshLambertMaterial?(t(e,i),o=e,(s=i).emissiveMap&&(o.emissiveMap.value=s.emissiveMap)):i.isMeshToonMaterial?(t(e,i),l=e,(u=i).gradientMap&&(l.gradientMap.value=u.gradientMap),u.emissiveMap&&(l.emissiveMap.value=u.emissiveMap),u.bumpMap&&(l.bumpMap.value=u.bumpMap,l.bumpScale.value=u.bumpScale,1===u.side&&(l.bumpScale.value*=-1)),u.normalMap&&(l.normalMap.value=u.normalMap,l.normalScale.value.copy(u.normalScale),1===u.side&&l.normalScale.value.negate()),u.displacementMap&&(l.displacementMap.value=u.displacementMap,l.displacementScale.value=u.displacementScale,l.displacementBias.value=u.displacementBias)):i.isMeshPhongMaterial?(t(e,i),c=e,h=i,c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4),h.emissiveMap&&(c.emissiveMap.value=h.emissiveMap),h.bumpMap&&(c.bumpMap.value=h.bumpMap,c.bumpScale.value=h.bumpScale,1===h.side&&(c.bumpScale.value*=-1)),h.normalMap&&(c.normalMap.value=h.normalMap,c.normalScale.value.copy(h.normalScale),1===h.side&&c.normalScale.value.negate()),h.displacementMap&&(c.displacementMap.value=h.displacementMap,c.displacementScale.value=h.displacementScale,c.displacementBias.value=h.displacementBias)):i.isMeshStandardMaterial?(t(e,i),i.isMeshPhysicalMaterial?(r(d=e,p=i),d.reflectivity.value=p.reflectivity,d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.sheen&&d.sheen.value.copy(p.sheen),p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap),p.clearcoatNormalMap&&(d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),d.clearcoatNormalMap.value=p.clearcoatNormalMap,1===p.side&&d.clearcoatNormalScale.value.negate()),d.transmission.value=p.transmission,p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap)):r(e,i)):i.isMeshMatcapMaterial?(t(e,i),f=e,(m=i).matcap&&(f.matcap.value=m.matcap),m.bumpMap&&(f.bumpMap.value=m.bumpMap,f.bumpScale.value=m.bumpScale,1===m.side&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,f.normalScale.value.copy(m.normalScale),1===m.side&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias)):i.isMeshDepthMaterial?(t(e,i),g=e,(v=i).displacementMap&&(g.displacementMap.value=v.displacementMap,g.displacementScale.value=v.displacementScale,g.displacementBias.value=v.displacementBias)):i.isMeshDistanceMaterial?(t(e,i),y=e,(x=i).displacementMap&&(y.displacementMap.value=x.displacementMap,y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),y.referencePosition.value.copy(x.referencePosition),y.nearDistance.value=x.nearDistance,y.farDistance.value=x.farDistance):i.isMeshNormalMaterial?(t(e,i),b=e,(w=i).bumpMap&&(b.bumpMap.value=w.bumpMap,b.bumpScale.value=w.bumpScale,1===w.side&&(b.bumpScale.value*=-1)),w.normalMap&&(b.normalMap.value=w.normalMap,b.normalScale.value.copy(w.normalScale),1===w.side&&b.normalScale.value.negate()),w.displacementMap&&(b.displacementMap.value=w.displacementMap,b.displacementScale.value=w.displacementScale,b.displacementBias.value=w.displacementBias)):i.isLineBasicMaterial?(_=e,M=i,_.diffuse.value.copy(M.color),_.opacity.value=M.opacity,i.isLineDashedMaterial&&(E=e,S=i,E.dashSize.value=S.dashSize,E.totalSize.value=S.dashSize+S.gapSize,E.scale.value=S.scale)):i.isPointsMaterial?(T=e,L=i,A=n,R=a,T.diffuse.value.copy(L.color),T.opacity.value=L.opacity,T.size.value=L.size*A,T.scale.value=.5*R,L.map&&(T.map.value=L.map),L.alphaMap&&(T.alphaMap.value=L.alphaMap),L.map?N=L.map:L.alphaMap&&(N=L.alphaMap),void 0!==N&&(!0===N.matrixAutoUpdate&&N.updateMatrix(),T.uvTransform.value.copy(N.matrix))):i.isSpriteMaterial?(C=e,P=i,C.diffuse.value.copy(P.color),C.opacity.value=P.opacity,C.rotation.value=P.rotation,P.map&&(C.map.value=P.map),P.alphaMap&&(C.alphaMap.value=P.alphaMap),P.map?D=P.map:P.alphaMap&&(D=P.alphaMap),void 0!==D&&(!0===D.matrixAutoUpdate&&D.updateMatrix(),C.uvTransform.value.copy(D.matrix))):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function nA(e){let t,r,i,n,a,o,s,l,u,c,h,d,p,f,m,g,v,y,x,b,w,_,M,E=void 0!==(e=e||{}).canvas?e.canvas:((M=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")).style.display="block",M),S=void 0!==e.context?e.context:null,T=void 0!==e.alpha&&e.alpha,L=void 0===e.depth||e.depth,A=void 0===e.stencil||e.stencil,C=void 0!==e.antialias&&e.antialias,N=void 0===e.premultipliedAlpha||e.premultipliedAlpha,D=void 0!==e.preserveDrawingBuffer&&e.preserveDrawingBuffer,k=void 0!==e.powerPreference?e.powerPreference:"default",O=void 0!==e.failIfMajorPerformanceCaveat&&e.failIfMajorPerformanceCaveat,U=null,z=null,B=[],H=[];this.domElement=E,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=3e3,this.physicallyCorrectLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let G=this,V=!1,W=0,j=0,q=null,X=-1,Y=null,Z=new eJ,K=new eJ,$=null,Q=E.width,J=E.height,ee=1,et=null,er=null,ei=new eJ(0,0,Q,J),en=new eJ(0,0,Q,J),ea=!1,eo=new rR,es=!1,el=!1,eu=new F,ec=new P,eh={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ed(){return null===q?ee:1}let ep=S;function ef(e,t){for(let r=0;r<e.length;r++){let i=e[r],n=E.getContext(i,t);if(null!==n)return n}return null}try{if(E.addEventListener("webglcontextlost",ev,!1),E.addEventListener("webglcontextrestored",ey,!1),null===ep){let e=["webgl2","webgl","experimental-webgl"];if(!0===G.isWebGL1Renderer&&e.shift(),ep=ef(e,{alpha:T,depth:L,stencil:A,antialias:C,premultipliedAlpha:N,preserveDrawingBuffer:D,powerPreference:k,failIfMajorPerformanceCaveat:O}),null===ep)if(ef(e))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}void 0===ep.getShaderPrecisionFormat&&(ep.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(e){throw console.error("THREE.WebGLRenderer: "+e.message),e}function em(){t=new rq(ep),r=new rB(ep,t,e),t.init(r),w=new n_(ep,t,r),i=new nb(ep,t,r),n=new rZ(ep),a=new nn,o=new nw(ep,t,i,a,r,w,n),s=new rj(G),l=new rP(ep,r),_=new rU(ep,t,l,r),u=new rX(ep,l,n,_),c=new rJ(ep,u,l,n),y=new rQ(ep),m=new rH(a),h=new ni(G,s,t,r,_,m),d=new nL(a),p=new nl(a),f=new nf(t,r),v=new rF(G,s,i,c,N),g=new nx(G,c,r),x=new rz(ep,t,n,r),b=new rY(ep,t,n,r),n.programs=h.programs,G.capabilities=r,G.extensions=t,G.properties=a,G.renderLists=p,G.shadowMap=g,G.state=i,G.info=n}em();let eg=new nT(G,ep);function ev(e){e.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function ey(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;let e=n.autoReset,t=g.enabled,r=g.autoUpdate,i=g.needsUpdate,a=g.type;em(),n.autoReset=e,g.enabled=t,g.autoUpdate=r,g.needsUpdate=i,g.type=a}function ex(e){var t,r;let i,n=e.target;n.removeEventListener("dispose",ex),r=t=n,void 0!==(i=a.get(r).programs)&&i.forEach(function(e){h.releaseProgram(e)}),a.remove(t)}this.xr=eg,this.getContext=function(){return ep},this.getContextAttributes=function(){return ep.getContextAttributes()},this.forceContextLoss=function(){let e=t.get("WEBGL_lose_context");e&&e.loseContext()},this.forceContextRestore=function(){let e=t.get("WEBGL_lose_context");e&&e.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(e){void 0!==e&&(ee=e,this.setSize(Q,J,!1))},this.getSize=function(e){return void 0===e&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),e=new I),e.set(Q,J)},this.setSize=function(e,t,r){eg.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Q=e,J=t,E.width=Math.floor(e*ee),E.height=Math.floor(t*ee),!1!==r&&(E.style.width=e+"px",E.style.height=t+"px"),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return void 0===e&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),e=new I),e.set(Q*ee,J*ee).floor()},this.setDrawingBufferSize=function(e,t,r){Q=e,J=t,ee=r,E.width=Math.floor(e*r),E.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.getCurrentViewport=function(e){return void 0===e&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),e=new eJ),e.copy(Z)},this.getViewport=function(e){return e.copy(ei)},this.setViewport=function(e,t,r,n){e.isVector4?ei.set(e.x,e.y,e.z,e.w):ei.set(e,t,r,n),i.viewport(Z.copy(ei).multiplyScalar(ee).floor())},this.getScissor=function(e){return e.copy(en)},this.setScissor=function(e,t,r,n){e.isVector4?en.set(e.x,e.y,e.z,e.w):en.set(e,t,r,n),i.scissor(K.copy(en).multiplyScalar(ee).floor())},this.getScissorTest=function(){return ea},this.setScissorTest=function(e){i.setScissorTest(ea=e)},this.setOpaqueSort=function(e){et=e},this.setTransparentSort=function(e){er=e},this.getClearColor=function(e){return void 0===e&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),e=new tX),e.copy(v.getClearColor())},this.setClearColor=function(){v.setClearColor.apply(v,arguments)},this.getClearAlpha=function(){return v.getClearAlpha()},this.setClearAlpha=function(){v.setClearAlpha.apply(v,arguments)},this.clear=function(e,t,r){let i=0;(void 0===e||e)&&(i|=ep.COLOR_BUFFER_BIT),(void 0===t||t)&&(i|=ep.DEPTH_BUFFER_BIT),(void 0===r||r)&&(i|=ep.STENCIL_BUFFER_BIT),ep.clear(i)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){E.removeEventListener("webglcontextlost",ev,!1),E.removeEventListener("webglcontextrestored",ey,!1),p.dispose(),f.dispose(),a.dispose(),s.dispose(),c.dispose(),_.dispose(),eg.dispose(),eg.removeEventListener("sessionstart",ew),eg.removeEventListener("sessionend",e_),eM.stop()},this.renderBufferImmediate=function(e,t){_.initAttributes();let r=a.get(e);e.hasPositions&&!r.position&&(r.position=ep.createBuffer()),e.hasNormals&&!r.normal&&(r.normal=ep.createBuffer()),e.hasUvs&&!r.uv&&(r.uv=ep.createBuffer()),e.hasColors&&!r.color&&(r.color=ep.createBuffer());let i=t.getAttributes();e.hasPositions&&(ep.bindBuffer(ep.ARRAY_BUFFER,r.position),ep.bufferData(ep.ARRAY_BUFFER,e.positionArray,ep.DYNAMIC_DRAW),_.enableAttribute(i.position),ep.vertexAttribPointer(i.position,3,ep.FLOAT,!1,0,0)),e.hasNormals&&(ep.bindBuffer(ep.ARRAY_BUFFER,r.normal),ep.bufferData(ep.ARRAY_BUFFER,e.normalArray,ep.DYNAMIC_DRAW),_.enableAttribute(i.normal),ep.vertexAttribPointer(i.normal,3,ep.FLOAT,!1,0,0)),e.hasUvs&&(ep.bindBuffer(ep.ARRAY_BUFFER,r.uv),ep.bufferData(ep.ARRAY_BUFFER,e.uvArray,ep.DYNAMIC_DRAW),_.enableAttribute(i.uv),ep.vertexAttribPointer(i.uv,2,ep.FLOAT,!1,0,0)),e.hasColors&&(ep.bindBuffer(ep.ARRAY_BUFFER,r.color),ep.bufferData(ep.ARRAY_BUFFER,e.colorArray,ep.DYNAMIC_DRAW),_.enableAttribute(i.color),ep.vertexAttribPointer(i.color,3,ep.FLOAT,!1,0,0)),_.disableUnusedAttributes(),ep.drawArrays(ep.TRIANGLES,0,e.count),e.count=0},this.renderBufferDirect=function(e,t,r,n,a,o){let s;null===t&&(t=eh);let c=a.isMesh&&0>a.matrixWorld.determinant(),h=eA(e,t,n,a);i.setMaterial(n,c);let d=r.index,p=r.attributes.position;if(null===d){if(void 0===p||0===p.count)return}else if(0===d.count)return;let f=1;!0===n.wireframe&&(d=u.getWireframeAttribute(r),f=2),(n.morphTargets||n.morphNormals)&&y.update(a,r,n,h),_.setup(a,n,h,r,d);let m=x;null!==d&&(s=l.get(d),(m=b).setIndex(s));let g=null!==d?d.count:p.count,v=r.drawRange.start*f,w=r.drawRange.count*f,M=null!==o?o.start*f:0,E=null!==o?o.count*f:1/0,S=Math.max(v,M),T=Math.max(0,Math.min(g,v+w,M+E)-1-S+1);if(0!==T){if(a.isMesh)!0===n.wireframe?(i.setLineWidth(n.wireframeLinewidth*ed()),m.setMode(ep.LINES)):m.setMode(ep.TRIANGLES);else if(a.isLine){let e=n.linewidth;void 0===e&&(e=1),i.setLineWidth(e*ed()),a.isLineSegments?m.setMode(ep.LINES):a.isLineLoop?m.setMode(ep.LINE_LOOP):m.setMode(ep.LINE_STRIP)}else a.isPoints?m.setMode(ep.POINTS):a.isSprite&&m.setMode(ep.TRIANGLES);if(a.isInstancedMesh)m.renderInstances(S,T,a.count);else if(r.isInstancedBufferGeometry){let e=Math.min(r.instanceCount,r._maxInstanceCount);m.renderInstances(S,T,e)}else m.render(S,T)}},this.compile=function(e,t){(z=f.get(e)).init(),e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(z.pushLight(e),e.castShadow&&z.pushShadow(e))}),z.setupLights(),e.traverse(function(t){let r=t.material;if(r)if(Array.isArray(r))for(let i=0;i<r.length;i++)eT(r[i],e,t);else eT(r,e,t)})};let eb=null;function ew(){eM.stop()}function e_(){eM.start()}let eM=new rC;function eE(e,t,r){let n=!0===t.isScene?t.overrideMaterial:null;for(let a=0,o=e.length;a<o;a++){let o=e[a],s=o.object,l=o.geometry,u=null===n?o.material:n,c=o.group;if(r.isArrayCamera){let e=r.cameras;for(let r=0,n=e.length;r<n;r++){let n=e[r];s.layers.test(n.layers)&&(i.viewport(Z.copy(n.viewport)),z.setupLightsView(n),eS(s,t,n,l,u,c))}}else eS(s,t,r,l,u,c)}}function eS(e,t,r,n,a,o){if(e.onBeforeRender(G,t,r,n,a,o),e.modelViewMatrix.multiplyMatrices(r.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),e.isImmediateRenderObject){let n=eA(r,t,a,e);i.setMaterial(a),_.reset(),e.render(function(e){G.renderBufferImmediate(e,n)})}else G.renderBufferDirect(r,t,n,a,e,o);e.onAfterRender(G,t,r,n,a,o)}function eT(e,t,r){var i;!0!==t.isScene&&(t=eh);let n=a.get(e),o=z.state.lights,l=z.state.shadowsArray,u=o.state.version,c=h.getParameters(e,o.state,l,t,r),d=h.getProgramCacheKey(c),p=n.programs;n.environment=e.isMeshStandardMaterial?t.environment:null,n.fog=t.fog,n.envMap=s.get(e.envMap||n.environment),void 0===p&&(e.addEventListener("dispose",ex),n.programs=p=new Map);let f=p.get(d);if(void 0!==f){if(n.currentProgram===f&&n.lightsStateVersion===u)return eL(e,c),f}else c.uniforms=h.getUniforms(e),e.onBeforeCompile(c,G),f=h.acquireProgram(c,d),p.set(d,f),n.uniforms=c.uniforms;let g=n.uniforms;(e.isShaderMaterial||e.isRawShaderMaterial)&&!0!==e.clipping||(g.clippingPlanes=m.uniform),eL(e,c),n.needsLights=(i=e).isMeshLambertMaterial||i.isMeshToonMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isShadowMaterial||i.isShaderMaterial&&!0===i.lights,n.lightsStateVersion=u,n.needsLights&&(g.ambientLightColor.value=o.state.ambient,g.lightProbe.value=o.state.probe,g.directionalLights.value=o.state.directional,g.directionalLightShadows.value=o.state.directionalShadow,g.spotLights.value=o.state.spot,g.spotLightShadows.value=o.state.spotShadow,g.rectAreaLights.value=o.state.rectArea,g.ltc_1.value=o.state.rectAreaLTC1,g.ltc_2.value=o.state.rectAreaLTC2,g.pointLights.value=o.state.point,g.pointLightShadows.value=o.state.pointShadow,g.hemisphereLights.value=o.state.hemi,g.directionalShadowMap.value=o.state.directionalShadowMap,g.directionalShadowMatrix.value=o.state.directionalShadowMatrix,g.spotShadowMap.value=o.state.spotShadowMap,g.spotShadowMatrix.value=o.state.spotShadowMatrix,g.pointShadowMap.value=o.state.pointShadowMap,g.pointShadowMatrix.value=o.state.pointShadowMatrix);let v=f.getUniforms(),y=iY.seqWithValue(v.seq,g);return n.currentProgram=f,n.uniformsList=y,f}function eL(e,t){let r=a.get(e);r.outputEncoding=t.outputEncoding,r.instancing=t.instancing,r.numClippingPlanes=t.numClippingPlanes,r.numIntersection=t.numClipIntersection,r.vertexAlphas=t.vertexAlphas}function eA(e,t,n,l){var u,c;!0!==t.isScene&&(t=eh),o.resetTextureUnits();let h=t.fog,p=n.isMeshStandardMaterial?t.environment:null,f=null===q?G.outputEncoding:q.texture.encoding,g=s.get(n.envMap||p),v=!0===n.vertexColors&&l.geometry.attributes.color&&4===l.geometry.attributes.color.itemSize,y=a.get(n),x=z.state.lights;if(!0===es&&(!0===el||e!==Y)){let t=e===Y&&n.id===X;m.setState(n,e,t)}let b=!1;n.version===y.__version?y.needsLights&&y.lightsStateVersion!==x.state.version||y.outputEncoding!==f||l.isInstancedMesh&&!1===y.instancing?b=!0:l.isInstancedMesh||!0!==y.instancing?y.envMap!==g||n.fog&&y.fog!==h||void 0!==y.numClippingPlanes&&(y.numClippingPlanes!==m.numPlanes||y.numIntersection!==m.numIntersection)?b=!0:y.vertexAlphas!==v&&(b=!0):b=!0:(b=!0,y.__version=n.version);let w=y.currentProgram;!0===b&&(w=eT(n,t,l));let _=!1,M=!1,E=!1,S=w.getUniforms(),T=y.uniforms;if(i.useProgram(w.program)&&(_=!0,M=!0,E=!0),n.id!==X&&(X=n.id,M=!0),_||Y!==e){if(S.setValue(ep,"projectionMatrix",e.projectionMatrix),r.logarithmicDepthBuffer&&S.setValue(ep,"logDepthBufFC",2/(Math.log(e.far+1)/Math.LN2)),Y!==e&&(Y=e,M=!0,E=!0),n.isShaderMaterial||n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshStandardMaterial||n.envMap){let t=S.map.cameraPosition;void 0!==t&&t.setValue(ep,ec.setFromMatrixPosition(e.matrixWorld))}(n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshLambertMaterial||n.isMeshBasicMaterial||n.isMeshStandardMaterial||n.isShaderMaterial)&&S.setValue(ep,"isOrthographic",!0===e.isOrthographicCamera),(n.isMeshPhongMaterial||n.isMeshToonMaterial||n.isMeshLambertMaterial||n.isMeshBasicMaterial||n.isMeshStandardMaterial||n.isShaderMaterial||n.isShadowMaterial||n.skinning)&&S.setValue(ep,"viewMatrix",e.matrixWorldInverse)}if(n.skinning){S.setOptional(ep,l,"bindMatrix"),S.setOptional(ep,l,"bindMatrixInverse");let e=l.skeleton;if(e){let t=e.bones;if(r.floatVertexTextures){if(null===e.boneTexture){let r=Math.sqrt(4*t.length),i=new Float32Array((r=Math.max(r=R.ceilPowerOfTwo(r),4))*r*4);i.set(e.boneMatrices);let n=new rT(i,r,r,1023,1015);e.boneMatrices=i,e.boneTexture=n,e.boneTextureSize=r}S.setValue(ep,"boneTexture",e.boneTexture,o),S.setValue(ep,"boneTextureSize",e.boneTextureSize)}else S.setOptional(ep,e,"boneMatrices")}}return(M||y.receiveShadow!==l.receiveShadow)&&(y.receiveShadow=l.receiveShadow,S.setValue(ep,"receiveShadow",l.receiveShadow)),M&&(S.setValue(ep,"toneMappingExposure",G.toneMappingExposure),y.needsLights&&(u=T,c=E,u.ambientLightColor.needsUpdate=c,u.lightProbe.needsUpdate=c,u.directionalLights.needsUpdate=c,u.directionalLightShadows.needsUpdate=c,u.pointLights.needsUpdate=c,u.pointLightShadows.needsUpdate=c,u.spotLights.needsUpdate=c,u.spotLightShadows.needsUpdate=c,u.rectAreaLights.needsUpdate=c,u.hemisphereLights.needsUpdate=c),h&&n.fog&&d.refreshFogUniforms(T,h),d.refreshMaterialUniforms(T,n,ee,J),iY.upload(ep,y.uniformsList,T,o)),n.isShaderMaterial&&!0===n.uniformsNeedUpdate&&(iY.upload(ep,y.uniformsList,T,o),n.uniformsNeedUpdate=!1),n.isSpriteMaterial&&S.setValue(ep,"center",l.center),S.setValue(ep,"modelViewMatrix",l.modelViewMatrix),S.setValue(ep,"normalMatrix",l.normalMatrix),S.setValue(ep,"modelMatrix",l.matrixWorld),w}eM.setAnimationLoop(function(e){eb&&eb(e)}),"undefined"!=typeof window&&eM.setContext(window),this.setAnimationLoop=function(e){eb=e,eg.setAnimationLoop(e),null===e?eM.stop():eM.start()},eg.addEventListener("sessionstart",ew),eg.addEventListener("sessionend",e_),this.render=function(e,t){let r,a;if(void 0!==arguments[2]&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),r=arguments[2]),void 0!==arguments[3]&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),a=arguments[3]),void 0!==t&&!0!==t.isCamera)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(!0===V)return;!0===e.autoUpdate&&e.updateMatrixWorld(),null===t.parent&&t.updateMatrixWorld(),!0===eg.enabled&&!0===eg.isPresenting&&(t=eg.getCamera(t)),!0===e.isScene&&e.onBeforeRender(G,e,t,r||q),(z=f.get(e,H.length)).init(),H.push(z),eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),eo.setFromProjectionMatrix(eu),el=this.localClippingEnabled,es=m.init(this.clippingPlanes,el,t),(U=p.get(e,B.length)).init(),B.push(U),function e(t,r,i,a){if(!1===t.visible)return;if(t.layers.test(r.layers)){if(t.isGroup)i=t.renderOrder;else if(t.isLOD)!0===t.autoUpdate&&t.update(r);else if(t.isLight)z.pushLight(t),t.castShadow&&z.pushShadow(t);else if(t.isSprite){if(!t.frustumCulled||eo.intersectsSprite(t)){a&&ec.setFromMatrixPosition(t.matrixWorld).applyMatrix4(eu);let e=c.update(t),r=t.material;r.visible&&U.push(t,e,r,i,ec.z,null)}}else if(t.isImmediateRenderObject)a&&ec.setFromMatrixPosition(t.matrixWorld).applyMatrix4(eu),U.push(t,null,t.material,i,ec.z,null);else if((t.isMesh||t.isLine||t.isPoints)&&(t.isSkinnedMesh&&t.skeleton.frame!==n.render.frame&&(t.skeleton.update(),t.skeleton.frame=n.render.frame),!t.frustumCulled||eo.intersectsObject(t))){a&&ec.setFromMatrixPosition(t.matrixWorld).applyMatrix4(eu);let e=c.update(t),r=t.material;if(Array.isArray(r)){let n=e.groups;for(let a=0,o=n.length;a<o;a++){let o=n[a],s=r[o.materialIndex];s&&s.visible&&U.push(t,e,s,i,ec.z,o)}}else r.visible&&U.push(t,e,r,i,ec.z,null)}}let o=t.children;for(let t=0,n=o.length;t<n;t++)e(o[t],r,i,a)}(e,t,0,G.sortObjects),U.finish(),!0===G.sortObjects&&U.sort(et,er),!0===es&&m.beginShadows();let s=z.state.shadowsArray;g.render(s,e,t),z.setupLights(),z.setupLightsView(t),!0===es&&m.endShadows(),!0===this.info.autoReset&&this.info.reset(),void 0!==r&&this.setRenderTarget(r),v.render(U,e,t,a);let l=U.opaque,u=U.transparent;l.length>0&&eE(l,e,t),u.length>0&&eE(u,e,t),null!==q&&(o.updateRenderTargetMipmap(q),o.updateMultisampleRenderTarget(q)),!0===e.isScene&&e.onAfterRender(G,e,t),i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),i.setPolygonOffset(!1),_.resetDefaultState(),X=-1,Y=null,H.pop(),z=H.length>0?H[H.length-1]:null,B.pop(),U=B.length>0?B[B.length-1]:null},this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return q},this.setRenderTarget=function(e,t=0,r=0){q=e,W=t,j=r,e&&void 0===a.get(e).__webglFramebuffer&&o.setupRenderTarget(e);let n=null,s=!1,l=!1;if(e){let r=e.texture;(r.isDataTexture3D||r.isDataTexture2DArray)&&(l=!0);let i=a.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(n=i[t],s=!0):n=e.isWebGLMultisampleRenderTarget?a.get(e).__webglMultisampledFramebuffer:i,Z.copy(e.viewport),K.copy(e.scissor),$=e.scissorTest}else Z.copy(ei).multiplyScalar(ee).floor(),K.copy(en).multiplyScalar(ee).floor(),$=ea;if(i.bindFramebuffer(ep.FRAMEBUFFER,n),i.viewport(Z),i.scissor(K),i.setScissorTest($),s){let i=a.get(e.texture);ep.framebufferTexture2D(ep.FRAMEBUFFER,ep.COLOR_ATTACHMENT0,ep.TEXTURE_CUBE_MAP_POSITIVE_X+t,i.__webglTexture,r)}else if(l){let i=a.get(e.texture);ep.framebufferTextureLayer(ep.FRAMEBUFFER,ep.COLOR_ATTACHMENT0,i.__webglTexture,r||0,t||0)}},this.readRenderTargetPixels=function(e,n,o,s,l,u,c){if(!(e&&e.isWebGLRenderTarget))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let h=a.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&void 0!==c&&(h=h[c]),h){i.bindFramebuffer(ep.FRAMEBUFFER,h);try{let i=e.texture,a=i.format,c=i.type;if(1023!==a&&w.convert(a)!==ep.getParameter(ep.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let h=1016===c&&(t.has("EXT_color_buffer_half_float")||r.isWebGL2&&t.has("EXT_color_buffer_float"));if(1009!==c&&w.convert(c)!==ep.getParameter(ep.IMPLEMENTATION_COLOR_READ_TYPE)&&!(1015===c&&(r.isWebGL2||t.has("OES_texture_float")||t.has("WEBGL_color_buffer_float")))&&!h)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ep.checkFramebufferStatus(ep.FRAMEBUFFER)===ep.FRAMEBUFFER_COMPLETE?n>=0&&n<=e.width-s&&o>=0&&o<=e.height-l&&ep.readPixels(n,o,s,l,w.convert(a),w.convert(c),u):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{let e=null!==q?a.get(q).__webglFramebuffer:null;i.bindFramebuffer(ep.FRAMEBUFFER,e)}}},this.copyFramebufferToTexture=function(e,t,r=0){let n=Math.pow(2,-r),a=Math.floor(t.image.width*n),s=Math.floor(t.image.height*n),l=w.convert(t.format);o.setTexture2D(t,0),ep.copyTexImage2D(ep.TEXTURE_2D,r,l,e.x,e.y,a,s,0),i.unbindTexture()},this.copyTextureToTexture=function(e,t,r,n=0){let a=t.image.width,s=t.image.height,l=w.convert(r.format),u=w.convert(r.type);o.setTexture2D(r,0),ep.pixelStorei(ep.UNPACK_FLIP_Y_WEBGL,r.flipY),ep.pixelStorei(ep.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),ep.pixelStorei(ep.UNPACK_ALIGNMENT,r.unpackAlignment),t.isDataTexture?ep.texSubImage2D(ep.TEXTURE_2D,n,e.x,e.y,a,s,l,u,t.image.data):t.isCompressedTexture?ep.compressedTexSubImage2D(ep.TEXTURE_2D,n,e.x,e.y,t.mipmaps[0].width,t.mipmaps[0].height,l,t.mipmaps[0].data):ep.texSubImage2D(ep.TEXTURE_2D,n,e.x,e.y,l,u,t.image),0===n&&r.generateMipmaps&&ep.generateMipmap(ep.TEXTURE_2D),i.unbindTexture()},this.copyTextureToTexture3D=function(e,t,r,n,a=0){let s;if(G.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let{width:l,height:u,data:c}=r.image,h=w.convert(n.format),d=w.convert(n.type);if(n.isDataTexture3D)o.setTexture3D(n,0),s=ep.TEXTURE_3D;else{if(!n.isDataTexture2DArray)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");o.setTexture2DArray(n,0),s=ep.TEXTURE_2D_ARRAY}ep.pixelStorei(ep.UNPACK_FLIP_Y_WEBGL,n.flipY),ep.pixelStorei(ep.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),ep.pixelStorei(ep.UNPACK_ALIGNMENT,n.unpackAlignment);let p=ep.getParameter(ep.UNPACK_ROW_LENGTH),f=ep.getParameter(ep.UNPACK_IMAGE_HEIGHT),m=ep.getParameter(ep.UNPACK_SKIP_PIXELS),g=ep.getParameter(ep.UNPACK_SKIP_ROWS),v=ep.getParameter(ep.UNPACK_SKIP_IMAGES);ep.pixelStorei(ep.UNPACK_ROW_LENGTH,l),ep.pixelStorei(ep.UNPACK_IMAGE_HEIGHT,u),ep.pixelStorei(ep.UNPACK_SKIP_PIXELS,e.min.x),ep.pixelStorei(ep.UNPACK_SKIP_ROWS,e.min.y),ep.pixelStorei(ep.UNPACK_SKIP_IMAGES,e.min.z),ep.texSubImage3D(s,a,t.x,t.y,t.z,e.max.x-e.min.x+1,e.max.y-e.min.y+1,e.max.z-e.min.z+1,h,d,c),ep.pixelStorei(ep.UNPACK_ROW_LENGTH,p),ep.pixelStorei(ep.UNPACK_IMAGE_HEIGHT,f),ep.pixelStorei(ep.UNPACK_SKIP_PIXELS,m),ep.pixelStorei(ep.UNPACK_SKIP_ROWS,g),ep.pixelStorei(ep.UNPACK_SKIP_IMAGES,v),0===a&&n.generateMipmaps&&ep.generateMipmap(s),i.unbindTexture()},this.initTexture=function(e){o.setTexture2D(e,0),i.unbindTexture()},this.resetState=function(){W=0,j=0,q=null,i.reset(),_.reset()},"undefined"!=typeof __THREE_DEVTOOLS__&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}nE.prototype.isGroup=!0,Object.assign(nS.prototype,{constructor:nS,getHandSpace:function(){return null===this._hand&&(this._hand=new nE,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand},getTargetRaySpace:function(){return null===this._targetRay&&(this._targetRay=new nE,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1),this._targetRay},getGripSpace:function(){return null===this._grip&&(this._grip=new nE,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1),this._grip},dispatchEvent:function(e){return null!==this._targetRay&&this._targetRay.dispatchEvent(e),null!==this._grip&&this._grip.dispatchEvent(e),null!==this._hand&&this._hand.dispatchEvent(e),this},disconnect:function(e){return this.dispatchEvent({type:"disconnected",data:e}),null!==this._targetRay&&(this._targetRay.visible=!1),null!==this._grip&&(this._grip.visible=!1),null!==this._hand&&(this._hand.visible=!1),this},update:function(e,t,r){let i=null,n=null,a=null,o=this._targetRay,s=this._grip,l=this._hand;if(e&&"visible-blurred"!==t.session.visibilityState)if(null!==o&&null!==(i=t.getPose(e.targetRaySpace,r))&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale)),l&&e.hand){for(let i of(a=!0,e.hand.values())){let e=t.getJointPose(i,r);if(void 0===l.joints[i.jointName]){let e=new nE;e.matrixAutoUpdate=!1,e.visible=!1,l.joints[i.jointName]=e,l.add(e)}let n=l.joints[i.jointName];null!==e&&(n.matrix.fromArray(e.transform.matrix),n.matrix.decompose(n.position,n.rotation,n.scale),n.jointRadius=e.radius),n.visible=null!==e}let i=l.joints["index-finger-tip"],n=l.joints["thumb-tip"],o=i.position.distanceTo(n.position);l.inputState.pinching&&o>.025?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&o<=.015&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else null!==s&&e.gripSpace&&null!==(n=t.getPose(e.gripSpace,r))&&(s.matrix.fromArray(n.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale));return null!==o&&(o.visible=null!==i),null!==s&&(s.visible=null!==n),null!==l&&(l.visible=null!==a),this}}),Object.assign(nT.prototype,eT.prototype);class nR extends e2{constructor(e){super(),this.type="PointsMaterial",this.color=new tX(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.morphTargets=e.morphTargets,this}}nR.prototype.isPointsMaterial=!0;let nC=new F,nP=new tS,nN=new tv,nD=new P;function nI(e=new ro,t=new nR){eW.call(this),this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}function nk(e,t,r,i,n,a,o){let s=nP.distanceSqToPoint(e);if(s<r){let r=new P;nP.closestPointToPoint(e,r),r.applyMatrix4(i);let l=n.ray.origin.distanceTo(r);if(l<n.near||l>n.far)return;a.push({distance:l,distanceToRay:Math.sqrt(s),point:r,index:t,face:null,object:o})}}nI.prototype=Object.assign(Object.create(eW.prototype),{constructor:nI,isPoints:!0,copy:function(e){return eW.prototype.copy.call(this,e),this.material=e.material,this.geometry=e.geometry,this},raycast:function(e,t){let r=this.geometry,i=this.matrixWorld,n=e.params.Points.threshold,a=r.drawRange;if(null===r.boundingSphere&&r.computeBoundingSphere(),nN.copy(r.boundingSphere),nN.applyMatrix4(i),nN.radius+=n,!1===e.ray.intersectsSphere(nN))return;nC.copy(i).invert(),nP.copy(e.ray).applyMatrix4(nC);let o=n/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o;if(r.isBufferGeometry){let n=r.index,o=r.attributes.position;if(null!==n){let r=Math.max(0,a.start),l=Math.min(n.count,a.start+a.count);for(let a=r;a<l;a++){let r=n.getX(a);nD.fromBufferAttribute(o,r),nk(nD,r,s,i,e,t,this)}}else{let r=Math.max(0,a.start),n=Math.min(o.count,a.start+a.count);for(let a=r;a<n;a++)nD.fromBufferAttribute(o,a),nk(nD,a,s,i,e,t,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")},updateMorphTargets:function(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,r=Object.keys(t);if(r.length>0){let e=t[r[0]];if(void 0!==e){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,r=e.length;t<r;t++){let r=e[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=t}}}}else{let t=e.morphTargets;void 0!==t&&t.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}});class nO extends e2{constructor(e){super(),this.type="LineBasicMaterial",this.color=new tX(0xffffff),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.morphTargets=e.morphTargets,this}}nO.prototype.isLineBasicMaterial=!0;let nF=new P,nU=new P,nz=new F,nB=new tS,nH=new tv;function nG(e=new ro,t=new nO){eW.call(this),this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}nG.prototype=Object.assign(Object.create(eW.prototype),{constructor:nG,isLine:!0,copy:function(e){return eW.prototype.copy.call(this,e),this.material=e.material,this.geometry=e.geometry,this},computeLineDistances:function(){let e=this.geometry;if(e.isBufferGeometry)if(null===e.index){let t=e.attributes.position,r=[0];for(let e=1,i=t.count;e<i;e++)nF.fromBufferAttribute(t,e-1),nU.fromBufferAttribute(t,e),r[e]=r[e-1],r[e]+=nF.distanceTo(nU);e.setAttribute("lineDistance",new t6(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this},raycast:function(e,t){let r=this.geometry,i=this.matrixWorld,n=e.params.Line.threshold,a=r.drawRange;if(null===r.boundingSphere&&r.computeBoundingSphere(),nH.copy(r.boundingSphere),nH.applyMatrix4(i),nH.radius+=n,!1===e.ray.intersectsSphere(nH))return;nz.copy(i).invert(),nB.copy(e.ray).applyMatrix4(nz);let o=n/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,l=new P,u=new P,c=new P,h=new P,d=this.isLineSegments?2:1;if(r.isBufferGeometry){let i=r.index,n=r.attributes.position;if(null!==i){let r=Math.max(0,a.start),o=Math.min(i.count,a.start+a.count);for(let a=r,p=o-1;a<p;a+=d){let r=i.getX(a),o=i.getX(a+1);if(l.fromBufferAttribute(n,r),u.fromBufferAttribute(n,o),nB.distanceSqToSegment(l,u,h,c)>s)continue;h.applyMatrix4(this.matrixWorld);let d=e.ray.origin.distanceTo(h);d<e.near||d>e.far||t.push({distance:d,point:c.clone().applyMatrix4(this.matrixWorld),index:a,face:null,faceIndex:null,object:this})}}else{let r=Math.max(0,a.start),i=Math.min(n.count,a.start+a.count);for(let a=r,o=i-1;a<o;a+=d){if(l.fromBufferAttribute(n,a),u.fromBufferAttribute(n,a+1),nB.distanceSqToSegment(l,u,h,c)>s)continue;h.applyMatrix4(this.matrixWorld);let r=e.ray.origin.distanceTo(h);r<e.near||r>e.far||t.push({distance:r,point:c.clone().applyMatrix4(this.matrixWorld),index:a,face:null,faceIndex:null,object:this})}}}else r.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")},updateMorphTargets:function(){let e=this.geometry;if(e.isBufferGeometry){let t=e.morphAttributes,r=Object.keys(t);if(r.length>0){let e=t[r[0]];if(void 0!==e){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let t=0,r=e.length;t<r;t++){let r=e[t].name||String(t);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=t}}}}else{let t=e.morphTargets;void 0!==t&&t.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}});let nV=new P,nW=new P;function nj(e,t){nG.call(this,e,t),this.type="LineSegments"}nj.prototype=Object.assign(Object.create(nG.prototype),{constructor:nj,isLineSegments:!0,computeLineDistances:function(){let e=this.geometry;if(e.isBufferGeometry)if(null===e.index){let t=e.attributes.position,r=[];for(let e=0,i=t.count;e<i;e+=2)nV.fromBufferAttribute(t,e),nW.fromBufferAttribute(t,e+1),r[e]=0===e?0:r[e-1],r[e+1]=r[e]+nV.distanceTo(nW);e.setAttribute("lineDistance",new t6(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else e.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}});let nq={enabled:!1,files:{},add:function(e,t){!1!==this.enabled&&(this.files[e]=t)},get:function(e){if(!1!==this.enabled)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function nX(e,t,r){let i,n=this,a=!1,o=0,s=0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(e){s++,!1===a&&void 0!==n.onStart&&n.onStart(e,o,s),a=!0},this.itemEnd=function(e){o++,void 0!==n.onProgress&&n.onProgress(e,o,s),o===s&&(a=!1,void 0!==n.onLoad&&n.onLoad())},this.itemError=function(e){void 0!==n.onError&&n.onError(e)},this.resolveURL=function(e){return i?i(e):e},this.setURLModifier=function(e){return i=e,this},this.addHandler=function(e,t){return l.push(e,t),this},this.removeHandler=function(e){let t=l.indexOf(e);return -1!==t&&l.splice(t,2),this},this.getHandler=function(e){for(let t=0,r=l.length;t<r;t+=2){let r=l[t],i=l[t+1];if(r.global&&(r.lastIndex=0),r.test(e))return i}return null}}let nY=new nX;function nZ(e){this.manager=void 0!==e?e:nY,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}Object.assign(nZ.prototype,{load:function(){},loadAsync:function(e,t){let r=this;return new Promise(function(i,n){r.load(e,i,t,n)})},parse:function(){},setCrossOrigin:function(e){return this.crossOrigin=e,this},setWithCredentials:function(e){return this.withCredentials=e,this},setPath:function(e){return this.path=e,this},setResourcePath:function(e){return this.resourcePath=e,this},setRequestHeader:function(e){return this.requestHeader=e,this}});class nK extends nZ{constructor(e){super(e)}load(e,t,r,i){void 0!==this.path&&(e=this.path+e),e=this.manager.resolveURL(e);let n=this,a=nq.get(e);if(void 0!==a)return n.manager.itemStart(e),setTimeout(function(){t&&t(a),n.manager.itemEnd(e)},0),a;let o=document.createElementNS("http://www.w3.org/1999/xhtml","img");function s(){o.removeEventListener("load",s,!1),o.removeEventListener("error",l,!1),nq.add(e,this),t&&t(this),n.manager.itemEnd(e)}function l(t){o.removeEventListener("load",s,!1),o.removeEventListener("error",l,!1),i&&i(t),n.manager.itemError(e),n.manager.itemEnd(e)}return o.addEventListener("load",s,!1),o.addEventListener("error",l,!1),"data:"!==e.substr(0,5)&&void 0!==this.crossOrigin&&(o.crossOrigin=this.crossOrigin),n.manager.itemStart(e),o.src=e,o}}function n$(e){nZ.call(this,e)}function nQ(e,t,r=0,i=1/0){this.ray=new tS(e,t),this.near=r,this.far=i,this.camera=null,this.layers=new eC,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}},Object.defineProperties(this.params,{PointCloud:{get:function(){return console.warn("THREE.Raycaster: params.PointCloud has been renamed to params.Points."),this.Points}}})}function nJ(e,t){return e.distance-t.distance}function n0(e,t,r,i){if(e.layers.test(t.layers)&&e.raycast(t,r),!0===i){let i=e.children;for(let e=0,n=i.length;e<n;e++)n0(i[e],t,r,!0)}}n$.prototype=Object.assign(Object.create(nZ.prototype),{constructor:n$,load:function(e,t,r,i){let n=new e$,a=new nK(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(r){n.image=r,n.format=e.search(/\.jpe?g($|\?)/i)>0||0===e.search(/^data\:image\/jpeg/)?1022:1023,n.needsUpdate=!0,void 0!==t&&t(n)},r,i),n}}),Object.assign(nQ.prototype,{set:function(e,t){this.ray.set(e,t)},setFromCamera:function(e,t){t&&t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t&&t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)},intersectObject:function(e,t=!1,r=[]){return n0(e,this,r,t),r.sort(nJ),r},intersectObjects:function(e,t=!1,r=[]){for(let i=0,n=e.length;i<n;i++)n0(e[i],this,r,t);return r.sort(nJ),r}});class n1{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),0===this.radius?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(R.clamp(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}var n2=function(e,t){void 0===t&&console.warn('THREE.OrbitControls: The second parameter "domElement" is now mandatory.'),t===document&&console.error('THREE.OrbitControls: "document" should not be used as the target "domElement". Please use "renderer.domElement" instead.'),this.object=e,this.domElement=t,this.enabled=!0,this.target=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:0,MIDDLE:1,RIGHT:2},this.touches={ONE:0,TWO:2},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return y.phi},this.getAzimuthalAngle=function(){return y.theta},this.listenToKeyEvents=function(e){e.addEventListener("keydown",ee),this._domElementKeyEvents=e},this.saveState=function(){h.target0.copy(h.target),h.position0.copy(h.object.position),h.zoom0=h.object.zoom},this.reset=function(){h.target.copy(h.target0),h.object.position.copy(h.position0),h.object.zoom=h.zoom0,h.object.updateProjectionMatrix(),h.dispatchEvent(d),h.update(),g=m.NONE},this.update=(r=new P,n=(i=new C().setFromUnitVectors(e.up,new P(0,1,0))).clone().invert(),a=new P,o=new C,s=2*Math.PI,function(){var e=h.object.position;r.copy(e).sub(h.target),r.applyQuaternion(i),y.setFromVector3(r),h.autoRotate&&g===m.NONE&&O(2*Math.PI/60/60*h.autoRotateSpeed),h.enableDamping?(y.theta+=x.theta*h.dampingFactor,y.phi+=x.phi*h.dampingFactor):(y.theta+=x.theta,y.phi+=x.phi);var t=h.minAzimuthAngle,l=h.maxAzimuthAngle;return isFinite(t)&&isFinite(l)&&(t<-Math.PI?t+=s:t>Math.PI&&(t-=s),l<-Math.PI?l+=s:l>Math.PI&&(l-=s),t<=l?y.theta=Math.max(t,Math.min(l,y.theta)):y.theta=y.theta>(t+l)/2?Math.max(t,y.theta):Math.min(l,y.theta)),y.phi=Math.max(h.minPolarAngle,Math.min(h.maxPolarAngle,y.phi)),y.makeSafe(),y.radius*=b,y.radius=Math.max(h.minDistance,Math.min(h.maxDistance,y.radius)),!0===h.enableDamping?h.target.addScaledVector(w,h.dampingFactor):h.target.add(w),r.setFromSpherical(y),r.applyQuaternion(n),e.copy(h.target).add(r),h.object.lookAt(h.target),!0===h.enableDamping?(x.theta*=1-h.dampingFactor,x.phi*=1-h.dampingFactor,w.multiplyScalar(1-h.dampingFactor)):(x.set(0,0,0),w.set(0,0,0)),b=1,!!(_||a.distanceToSquared(h.object.position)>v||8*(1-o.dot(h.object.quaternion))>v)&&(h.dispatchEvent(d),a.copy(h.object.position),o.copy(h.object.quaternion),_=!1,!0)}),this.dispose=function(){h.domElement.removeEventListener("contextmenu",en),h.domElement.removeEventListener("pointerdown",K),h.domElement.removeEventListener("wheel",J),h.domElement.removeEventListener("touchstart",et),h.domElement.removeEventListener("touchend",ei),h.domElement.removeEventListener("touchmove",er),h.domElement.ownerDocument.removeEventListener("pointermove",$),h.domElement.ownerDocument.removeEventListener("pointerup",Q),null!==h._domElementKeyEvents&&h._domElementKeyEvents.removeEventListener("keydown",ee)};var r,i,n,a,o,s,l,u,c,h=this,d={type:"change"},p={type:"start"},f={type:"end"},m={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},g=m.NONE,v=1e-6,y=new n1,x=new n1,b=1,w=new P,_=!1,M=new I,E=new I,S=new I,T=new I,L=new I,A=new I,R=new I,N=new I,D=new I;function k(){return Math.pow(.95,h.zoomSpeed)}function O(e){x.theta-=e}var F=(l=new P,function(e,t){l.setFromMatrixColumn(t,0),l.multiplyScalar(-e),w.add(l)}),U=(u=new P,function(e,t){!0===h.screenSpacePanning?u.setFromMatrixColumn(t,1):(u.setFromMatrixColumn(t,0),u.crossVectors(h.object.up,u)),u.multiplyScalar(e),w.add(u)}),z=(c=new P,function(e,t){var r=h.domElement;if(h.object.isPerspectiveCamera){var i=h.object.position;c.copy(i).sub(h.target);var n=c.length();F(2*e*(n*=Math.tan(h.object.fov/2*Math.PI/180))/r.clientHeight,h.object.matrix),U(2*t*n/r.clientHeight,h.object.matrix)}else h.object.isOrthographicCamera?(F(e*(h.object.right-h.object.left)/h.object.zoom/r.clientWidth,h.object.matrix),U(t*(h.object.top-h.object.bottom)/h.object.zoom/r.clientHeight,h.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),h.enablePan=!1)});function B(e){h.object.isPerspectiveCamera?b/=e:h.object.isOrthographicCamera?(h.object.zoom=Math.max(h.minZoom,Math.min(h.maxZoom,h.object.zoom*e)),h.object.updateProjectionMatrix(),_=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),h.enableZoom=!1)}function H(e){h.object.isPerspectiveCamera?b*=e:h.object.isOrthographicCamera?(h.object.zoom=Math.max(h.minZoom,Math.min(h.maxZoom,h.object.zoom/e)),h.object.updateProjectionMatrix(),_=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),h.enableZoom=!1)}function G(e){M.set(e.clientX,e.clientY)}function V(e){T.set(e.clientX,e.clientY)}function W(e){if(1==e.touches.length)M.set(e.touches[0].pageX,e.touches[0].pageY);else{var t=.5*(e.touches[0].pageX+e.touches[1].pageX),r=.5*(e.touches[0].pageY+e.touches[1].pageY);M.set(t,r)}}function j(e){if(1==e.touches.length)T.set(e.touches[0].pageX,e.touches[0].pageY);else{var t=.5*(e.touches[0].pageX+e.touches[1].pageX),r=.5*(e.touches[0].pageY+e.touches[1].pageY);T.set(t,r)}}function q(e){var t=e.touches[0].pageX-e.touches[1].pageX,r=e.touches[0].pageY-e.touches[1].pageY,i=Math.sqrt(t*t+r*r);R.set(0,i)}function X(e){if(1==e.touches.length)E.set(e.touches[0].pageX,e.touches[0].pageY);else{var t,r=.5*(e.touches[0].pageX+e.touches[1].pageX),i=.5*(e.touches[0].pageY+e.touches[1].pageY);E.set(r,i)}S.subVectors(E,M).multiplyScalar(h.rotateSpeed);var n=h.domElement;O(2*Math.PI*S.x/n.clientHeight),t=2*Math.PI*S.y/n.clientHeight,x.phi-=t,M.copy(E)}function Y(e){if(1==e.touches.length)L.set(e.touches[0].pageX,e.touches[0].pageY);else{var t=.5*(e.touches[0].pageX+e.touches[1].pageX),r=.5*(e.touches[0].pageY+e.touches[1].pageY);L.set(t,r)}A.subVectors(L,T).multiplyScalar(h.panSpeed),z(A.x,A.y),T.copy(L)}function Z(e){var t=e.touches[0].pageX-e.touches[1].pageX,r=e.touches[0].pageY-e.touches[1].pageY,i=Math.sqrt(t*t+r*r);N.set(0,i),D.set(0,Math.pow(N.y/R.y,h.zoomSpeed)),B(D.y),R.copy(N)}function K(e){if(!1!==h.enabled)switch(e.pointerType){case"mouse":case"pen":!function(e){var t;switch(e.preventDefault(),h.domElement.focus?h.domElement.focus():window.focus(),e.button){case 0:t=h.mouseButtons.LEFT;break;case 1:t=h.mouseButtons.MIDDLE;break;case 2:t=h.mouseButtons.RIGHT;break;default:t=-1}switch(t){case 1:if(!1===h.enableZoom)return;R.set(e.clientX,e.clientY),g=m.DOLLY;break;case 0:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===h.enablePan)return;V(e),g=m.PAN}else{if(!1===h.enableRotate)return;G(e),g=m.ROTATE}break;case 2:if(e.ctrlKey||e.metaKey||e.shiftKey){if(!1===h.enableRotate)return;G(e),g=m.ROTATE}else{if(!1===h.enablePan)return;V(e),g=m.PAN}break;default:g=m.NONE}g!==m.NONE&&(h.domElement.ownerDocument.addEventListener("pointermove",$),h.domElement.ownerDocument.addEventListener("pointerup",Q),h.dispatchEvent(p))}(e)}}function $(e){if(!1!==h.enabled)switch(e.pointerType){case"mouse":case"pen":!function(e){var t,r;if(!1!==h.enabled)switch(e.preventDefault(),g){case m.ROTATE:if(!1===h.enableRotate)return;E.set(e.clientX,e.clientY),S.subVectors(E,M).multiplyScalar(h.rotateSpeed),t=h.domElement,O(2*Math.PI*S.x/t.clientHeight),r=2*Math.PI*S.y/t.clientHeight,x.phi-=r,M.copy(E),h.update();break;case m.DOLLY:if(!1===h.enableZoom)return;N.set(e.clientX,e.clientY),D.subVectors(N,R),D.y>0?B(k()):D.y<0&&H(k()),R.copy(N),h.update();break;case m.PAN:if(!1===h.enablePan)return;L.set(e.clientX,e.clientY),A.subVectors(L,T).multiplyScalar(h.panSpeed),z(A.x,A.y),T.copy(L),h.update()}}(e)}}function Q(e){switch(e.pointerType){case"mouse":case"pen":h.domElement.ownerDocument.removeEventListener("pointermove",$),h.domElement.ownerDocument.removeEventListener("pointerup",Q),!1!==h.enabled&&(h.dispatchEvent(f),g=m.NONE)}}function J(e){!1!==h.enabled&&!1!==h.enableZoom&&(g===m.NONE||g===m.ROTATE)&&(e.preventDefault(),h.dispatchEvent(p),e.deltaY<0?H(k()):e.deltaY>0&&B(k()),h.update(),h.dispatchEvent(f))}function ee(e){if(!1!==h.enabled&&!1!==h.enablePan){var t=!1;switch(e.code){case h.keys.UP:z(0,h.keyPanSpeed),t=!0;break;case h.keys.BOTTOM:z(0,-h.keyPanSpeed),t=!0;break;case h.keys.LEFT:z(h.keyPanSpeed,0),t=!0;break;case h.keys.RIGHT:z(-h.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),h.update())}}function et(e){if(!1!==h.enabled){switch(e.preventDefault(),e.touches.length){case 1:switch(h.touches.ONE){case 0:if(!1===h.enableRotate)return;W(e),g=m.TOUCH_ROTATE;break;case 1:if(!1===h.enablePan)return;j(e),g=m.TOUCH_PAN;break;default:g=m.NONE}break;case 2:switch(h.touches.TWO){case 2:if(!1===h.enableZoom&&!1===h.enablePan)return;h.enableZoom&&q(e),h.enablePan&&j(e),g=m.TOUCH_DOLLY_PAN;break;case 3:if(!1===h.enableZoom&&!1===h.enableRotate)return;h.enableZoom&&q(e),h.enableRotate&&W(e),g=m.TOUCH_DOLLY_ROTATE;break;default:g=m.NONE}break;default:g=m.NONE}g!==m.NONE&&h.dispatchEvent(p)}}function er(e){if(!1!==h.enabled)switch(e.preventDefault(),g){case m.TOUCH_ROTATE:if(!1===h.enableRotate)return;X(e),h.update();break;case m.TOUCH_PAN:if(!1===h.enablePan)return;Y(e),h.update();break;case m.TOUCH_DOLLY_PAN:if(!1===h.enableZoom&&!1===h.enablePan)return;h.enableZoom&&Z(e),h.enablePan&&Y(e),h.update();break;case m.TOUCH_DOLLY_ROTATE:if(!1===h.enableZoom&&!1===h.enableRotate)return;h.enableZoom&&Z(e),h.enableRotate&&X(e),h.update();break;default:g=m.NONE}}function ei(e){!1!==h.enabled&&(h.dispatchEvent(f),g=m.NONE)}function en(e){!1!==h.enabled&&e.preventDefault()}h.domElement.addEventListener("contextmenu",en),h.domElement.addEventListener("pointerdown",K),h.domElement.addEventListener("wheel",J),h.domElement.addEventListener("touchstart",et),h.domElement.addEventListener("touchend",ei),h.domElement.addEventListener("touchmove",er),this.update()};n2.prototype=Object.create(eT.prototype),n2.prototype.constructor=n2;var n3=function(e,t){n2.call(this,e,t),this.screenSpacePanning=!1,this.mouseButtons.LEFT=2,this.mouseButtons.RIGHT=0,this.touches.ONE=1,this.touches.TWO=3};n3.prototype=Object.create(eT.prototype),n3.prototype.constructor=n3;let n4={};function n5(e){nZ.call(this,e)}n5.prototype=Object.assign(Object.create(nZ.prototype),{constructor:n5,load:function(e,t,r,i){let n;void 0===e&&(e=""),void 0!==this.path&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,o=nq.get(e);if(void 0!==o)return a.manager.itemStart(e),setTimeout(function(){t&&t(o),a.manager.itemEnd(e)},0),o;if(void 0!==n4[e])return void n4[e].push({onLoad:t,onProgress:r,onError:i});let s=e.match(/^data:(.*?)(;base64)?,(.*)$/);if(s){let r=s[1],n=!!s[2],o=s[3];o=decodeURIComponent(o),n&&(o=atob(o));try{let i,n=(this.responseType||"").toLowerCase();switch(n){case"arraybuffer":case"blob":let s=new Uint8Array(o.length);for(let e=0;e<o.length;e++)s[e]=o.charCodeAt(e);i="blob"===n?new Blob([s.buffer],{type:r}):s.buffer;break;case"document":i=new DOMParser().parseFromString(o,r);break;case"json":i=JSON.parse(o);break;default:i=o}setTimeout(function(){t&&t(i),a.manager.itemEnd(e)},0)}catch(t){setTimeout(function(){i&&i(t),a.manager.itemError(e),a.manager.itemEnd(e)},0)}}else{for(let o in n4[e]=[],n4[e].push({onLoad:t,onProgress:r,onError:i}),(n=new XMLHttpRequest).open("GET",e,!0),n.addEventListener("load",function(t){let r=this.response,i=n4[e];if(delete n4[e],200===this.status||0===this.status){0===this.status&&console.warn("THREE.FileLoader: HTTP Status 0 received."),nq.add(e,r);for(let e=0,t=i.length;e<t;e++){let t=i[e];t.onLoad&&t.onLoad(r)}a.manager.itemEnd(e)}else{for(let e=0,r=i.length;e<r;e++){let r=i[e];r.onError&&r.onError(t)}a.manager.itemError(e),a.manager.itemEnd(e)}},!1),n.addEventListener("progress",function(t){let r=n4[e];for(let e=0,i=r.length;e<i;e++){let i=r[e];i.onProgress&&i.onProgress(t)}},!1),n.addEventListener("error",function(t){let r=n4[e];delete n4[e];for(let e=0,i=r.length;e<i;e++){let i=r[e];i.onError&&i.onError(t)}a.manager.itemError(e),a.manager.itemEnd(e)},!1),n.addEventListener("abort",function(t){let r=n4[e];delete n4[e];for(let e=0,i=r.length;e<i;e++){let i=r[e];i.onError&&i.onError(t)}a.manager.itemError(e),a.manager.itemEnd(e)},!1),void 0!==this.responseType&&(n.responseType=this.responseType),void 0!==this.withCredentials&&(n.withCredentials=this.withCredentials),n.overrideMimeType&&n.overrideMimeType(void 0!==this.mimeType?this.mimeType:"text/plain"),this.requestHeader)n.setRequestHeader(o,this.requestHeader[o]);n.send(null)}return a.manager.itemStart(e),n},setResponseType:function(e){return this.responseType=e,this},setMimeType:function(e){return this.mimeType=e,this}});var n6=function(e){nZ.call(this,e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}};n6.prototype=Object.assign(Object.create(nZ.prototype),{constructor:n6,setDecoderPath:function(e){return this.decoderPath=e,this},setDecoderConfig:function(e){return this.decoderConfig=e,this},setWorkerLimit:function(e){return this.workerLimit=e,this},setVerbosity:function(){console.warn("THREE.DRACOLoader: The .setVerbosity() method has been removed.")},setDrawMode:function(){console.warn("THREE.DRACOLoader: The .setDrawMode() method has been removed.")},setSkipDequantization:function(){console.warn("THREE.DRACOLoader: The .setSkipDequantization() method has been removed.")},load:function(e,t,r,i){var n=new n5(this.manager);n.setPath(this.path),n.setResponseType("arraybuffer"),n.setRequestHeader(this.requestHeader),n.setWithCredentials(this.withCredentials),n.load(e,e=>{var r={attributeIDs:this.defaultAttributeIDs,attributeTypes:this.defaultAttributeTypes,useUniqueIDs:!1};this.decodeGeometry(e,r).then(t).catch(i)},r,i)},decodeDracoFile:function(e,t,r,i){var n={attributeIDs:r||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!r};this.decodeGeometry(e,n).then(t)},decodeGeometry:function(e,t){for(var r in t.attributeTypes){var i,n=t.attributeTypes[r];void 0!==n.BYTES_PER_ELEMENT&&(t.attributeTypes[r]=n.name)}var a=JSON.stringify(t);if(n6.taskCache.has(e)){var o=n6.taskCache.get(e);if(o.key===a)return o.promise;if(0===e.byteLength)throw Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}var s=this.workerNextTaskID++,l=e.byteLength,u=this._getWorker(s,l).then(r=>(i=r,new Promise((r,n)=>{i._callbacks[s]={resolve:r,reject:n},i.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(e=>this._createGeometry(e.geometry));return u.catch(()=>!0).then(()=>{i&&s&&this._releaseTask(i,s)}),n6.taskCache.set(e,{key:a,promise:u}),u},_createGeometry:function(e){var t=new ro;e.index&&t.setIndex(new t$(e.index.array,1));for(var r=0;r<e.attributes.length;r++){var i=e.attributes[r],n=i.name,a=i.array,o=i.itemSize;t.setAttribute(n,new t$(a,o))}return t},_loadLibrary:function(e,t){var r=new n5(this.manager);return r.setPath(this.decoderPath),r.setResponseType(t),r.setWithCredentials(this.withCredentials),new Promise((t,i)=>{r.load(e,t,void 0,i)})},preload:function(){return this._initDecoder(),this},_initDecoder:function(){if(this.decoderPending)return this.decoderPending;var e="object"!=typeof WebAssembly||"js"===this.decoderConfig.type,t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(t=>{var r=t[0];e||(this.decoderConfig.wasmBinary=t[1]);var i=n6.DRACOWorker.toString(),n=["/* draco decoder */",r,"\n/* worker */",i.substring(i.indexOf("{")+1,i.lastIndexOf("}"))].join("\n");this.workerSourceURL=URL.createObjectURL(new Blob([n]))}),this.decoderPending},_getWorker:function(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){var r=new Worker(this.workerSourceURL);r._callbacks={},r._taskCosts={},r._taskLoad=0,r.postMessage({type:"init",decoderConfig:this.decoderConfig}),r.onmessage=function(e){var t=e.data;switch(t.type){case"decode":r._callbacks[t.id].resolve(t);break;case"error":r._callbacks[t.id].reject(t);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+t.type+'"')}},this.workerPool.push(r)}else this.workerPool.sort(function(e,t){return e._taskLoad>t._taskLoad?-1:1});var r=this.workerPool[this.workerPool.length-1];return r._taskCosts[e]=t,r._taskLoad+=t,r})},_releaseTask:function(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]},debug:function(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))},dispose:function(){for(var e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this}}),n6.DRACOWorker=function(){var e,t;onmessage=function(r){var i=r.data;switch(i.type){case"init":e=i.decoderConfig,t=new Promise(function(t){e.onModuleLoaded=function(e){t({draco:e})},DracoDecoderModule(e)});break;case"decode":var n=i.buffer,a=i.taskConfig;t.then(e=>{var t=e.draco,r=new t.Decoder,o=new t.DecoderBuffer;o.Init(new Int8Array(n),n.byteLength);try{var s=function(e,t,r,i){var n,a,o,s,l,u,c,h=i.attributeIDs,d=i.attributeTypes,p=t.GetEncodedGeometryType(r);if(p===e.TRIANGULAR_MESH)g=new e.Mesh,v=t.DecodeBufferToMesh(r,g);else if(p===e.POINT_CLOUD)g=new e.PointCloud,v=t.DecodeBufferToPointCloud(r,g);else throw Error("THREE.DRACOLoader: Unexpected geometry type.");if(!v.ok()||0===g.ptr)throw Error("THREE.DRACOLoader: Decoding failed: "+v.error_msg());var f={index:null,attributes:[]};for(var m in h){var g,v,y,x,b=self[d[m]];if(i.useUniqueIDs)x=h[m],y=t.GetAttributeByUniqueId(g,x);else{if(-1===(x=t.GetAttributeId(g,e[h[m]])))continue;y=t.GetAttribute(g,x)}f.attributes.push(function(e,t,r,i,n,a){var o=a.num_components(),s=r.num_points()*o,l=s*n.BYTES_PER_ELEMENT,u=function(e,t){switch(t){case Float32Array:return e.DT_FLOAT32;case Int8Array:return e.DT_INT8;case Int16Array:return e.DT_INT16;case Int32Array:return e.DT_INT32;case Uint8Array:return e.DT_UINT8;case Uint16Array:return e.DT_UINT16;case Uint32Array:return e.DT_UINT32}}(e,n),c=e._malloc(l);t.GetAttributeDataArrayForAllPoints(r,a,u,l,c);var h=new n(e.HEAPF32.buffer,c,s).slice();return e._free(c),{name:i,array:h,itemSize:o}}(e,t,g,m,b,y))}return p===e.TRIANGULAR_MESH&&(n=e,a=t,o=g,s=3*o.num_faces(),l=4*s,u=n._malloc(l),a.GetTrianglesUInt32Array(o,l,u),c=new Uint32Array(n.HEAPF32.buffer,u,s).slice(),n._free(u),f.index={array:c,itemSize:1}),e.destroy(g),f}(t,r,o,a),l=s.attributes.map(e=>e.array.buffer);s.index&&l.push(s.index.array.buffer),self.postMessage({type:"decode",id:i.id,geometry:s},l)}catch(e){console.error(e),self.postMessage({type:"error",id:i.id,error:e.message})}finally{t.destroy(o),t.destroy(r)}})}}},n6.taskCache=new WeakMap,n6.setDecoderPath=function(){console.warn("THREE.DRACOLoader: The .setDecoderPath() method has been removed. Use instance methods.")},n6.setDecoderConfig=function(){console.warn("THREE.DRACOLoader: The .setDecoderConfig() method has been removed. Use instance methods.")},n6.releaseDecoderModule=function(){console.warn("THREE.DRACOLoader: The .releaseDecoderModule() method has been removed. Use instance methods.")},n6.getDecoderModule=function(){console.warn("THREE.DRACOLoader: The .getDecoderModule() method has been removed. Use instance methods.")};let n8=function(e){if("undefined"!=typeof TextDecoder)return new TextDecoder().decode(e);let t="";for(let r=0,i=e.length;r<i;r++)t+=String.fromCharCode(e[r]);try{return decodeURIComponent(escape(t))}catch(e){return t}},n9=function(e){let t=e.lastIndexOf("/");return -1===t?"./":e.substr(0,t+1)};class n7 extends eW{constructor(e,t=1){super(),this.type="Light",this.color=new tX(e),this.intensity=t}copy(e){return super.copy(e),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,void 0!==this.groundColor&&(t.object.groundColor=this.groundColor.getHex()),void 0!==this.distance&&(t.object.distance=this.distance),void 0!==this.angle&&(t.object.angle=this.angle),void 0!==this.decay&&(t.object.decay=this.decay),void 0!==this.penumbra&&(t.object.penumbra=this.penumbra),void 0!==this.shadow&&(t.object.shadow=this.shadow.toJSON()),t}}n7.prototype.isLight=!0;let ae=new F,at=new P,ar=new P;class ai{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new I(512,512),this.map=null,this.mapPass=null,this.matrix=new F,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rR,this._frameExtents=new I(1,1),this._viewportCount=1,this._viewports=[new eJ(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;at.setFromMatrixPosition(e.matrixWorld),t.position.copy(at),ar.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ar),t.updateMatrixWorld(),ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ae),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(t.projectionMatrix),r.multiply(t.matrixWorldInverse)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return 0!==this.bias&&(e.bias=this.bias),0!==this.normalBias&&(e.normalBias=this.normalBias),1!==this.radius&&(e.radius=this.radius),(512!==this.mapSize.x||512!==this.mapSize.y)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class an extends eq{constructor(e=-1,t=1,r=1,i=-1,n=.1,a=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=null===e.view?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,n,a){null===this.view&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){null!==this.view&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,n=r-e,a=r+e,o=i+t,s=i-t;if(null!==this.view&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=e*this.view.offsetX,a=n+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(n,a,o,s,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=eW.prototype.toJSON.call(this,e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,null!==this.view&&(t.object.view=Object.assign({},this.view)),t}}an.prototype.isOrthographicCamera=!0;class aa extends ai{constructor(){super(new an(-5,5,5,-5,.5,500))}}aa.prototype.isDirectionalLightShadow=!0;class ao extends n7{constructor(e,t){super(e,t),this.type="DirectionalLight",this.position.copy(eW.DefaultUp),this.updateMatrix(),this.target=new eW,this.shadow=new aa}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}ao.prototype.isDirectionalLight=!0;let as=new F,al=new P,au=new P;class ac extends ai{constructor(){super(new eX(90,1,.5,500)),this._frameExtents=new I(4,2),this._viewportCount=6,this._viewports=[new eJ(2,1,1,1),new eJ(0,1,1,1),new eJ(3,1,1,1),new eJ(1,1,1,1),new eJ(3,0,1,1),new eJ(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let r=this.camera,i=this.matrix,n=e.distance||r.far;n!==r.far&&(r.far=n,r.updateProjectionMatrix()),al.setFromMatrixPosition(e.matrixWorld),r.position.copy(al),au.copy(r.position),au.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(au),r.updateMatrixWorld(),i.makeTranslation(-al.x,-al.y,-al.z),as.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(as)}}ac.prototype.isPointLightShadow=!0;class ah extends n7{constructor(e,t,r=0,i=1){super(e,t),this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new ac}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}copy(e){return super.copy(e),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}ah.prototype.isPointLight=!0;class ad extends ai{constructor(){super(new eX(50,1,.5,500)),this.focus=1}updateMatrices(e){let t=this.camera,r=2*R.RAD2DEG*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,n=e.distance||t.far;(r!==t.fov||i!==t.aspect||n!==t.far)&&(t.fov=r,t.aspect=i,t.far=n,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}ad.prototype.isSpotLightShadow=!0;class ap extends n7{constructor(e,t,r=0,i=Math.PI/3,n=0,a=1){super(e,t),this.type="SpotLight",this.position.copy(eW.DefaultUp),this.updateMatrix(),this.target=new eW,this.distance=r,this.angle=i,this.penumbra=n,this.decay=a,this.shadow=new ad}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}copy(e){return super.copy(e),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}function af(e){e2.call(this),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new tX(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tX(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new I(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(e)}function am(e){af.call(this),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new I(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(e){this.reflectivity=R.clamp(2.5*(e-1)/(e+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(e)}function ag(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=void 0!==i?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r}function av(e){"undefined"==typeof createImageBitmap&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),"undefined"==typeof fetch&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),nZ.call(this,e),this.options={premultiplyAlpha:"none"}}function ay(e,t){this.array=e,this.stride=t,this.count=void 0!==e?e.length/t:0,this.usage=35044,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=R.generateUUID()}ap.prototype.isSpotLight=!0,af.prototype=Object.create(e2.prototype),af.prototype.constructor=af,af.prototype.isMeshStandardMaterial=!0,af.prototype.copy=function(e){return e2.prototype.copy.call(this,e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.skinning=e.skinning,this.morphTargets=e.morphTargets,this.morphNormals=e.morphNormals,this.flatShading=e.flatShading,this.vertexTangents=e.vertexTangents,this},am.prototype=Object.create(af.prototype),am.prototype.constructor=am,am.prototype.isMeshPhysicalMaterial=!0,am.prototype.copy=function(e){return af.prototype.copy.call(this,e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.reflectivity=e.reflectivity,e.sheen?this.sheen=(this.sheen||new tX).copy(e.sheen):this.sheen=null,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this},Object.assign(ag.prototype,{evaluate:function(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],n=t[r-1];r:{i:{let a;n:{a:if(!(e<i)){for(let a=r+2;;){if(void 0===i){if(e<n)break a;return r=t.length,this._cachedIndex=r,this.afterEnd_(r-1,e,n)}if(r===a)break;if(n=i,e<(i=t[++r]))break i}a=t.length;break n}if(!(e>=n)){let o=t[1];e<o&&(r=2,n=o);for(let a=r-2;;){if(void 0===n)return this._cachedIndex=0,this.beforeStart_(0,e,i);if(r===a)break;if(i=n,e>=(n=t[--r-1]))break i}a=r,r=0;break n}break r}for(;r<a;){let i=r+a>>>1;e<t[i]?a=i:r=i+1}if(i=t[r],void 0===(n=t[r-1]))return this._cachedIndex=0,this.beforeStart_(0,e,i);if(void 0===i)return r=t.length,this._cachedIndex=r,this.afterEnd_(r-1,n,e)}this._cachedIndex=r,this.intervalChanged_(r,n,i)}return this.interpolate_(r,n,e,i)},settings:null,DefaultSettings_:{},getSettings_:function(){return this.settings||this.DefaultSettings_},copySampleValue_:function(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,n=e*i;for(let e=0;e!==i;++e)t[e]=r[n+e];return t},interpolate_:function(){throw Error("call to abstract method")},intervalChanged_:function(){}}),Object.assign(ag.prototype,{beforeStart_:ag.prototype.copySampleValue_,afterEnd_:ag.prototype.copySampleValue_}),av.prototype=Object.assign(Object.create(nZ.prototype),{constructor:av,isImageBitmapLoader:!0,setOptions:function(e){return this.options=e,this},load:function(e,t,r,i){void 0===e&&(e=""),void 0!==this.path&&(e=this.path+e),e=this.manager.resolveURL(e);let n=this,a=nq.get(e);if(void 0!==a)return n.manager.itemStart(e),setTimeout(function(){t&&t(a),n.manager.itemEnd(e)},0),a;let o={};o.credentials="anonymous"===this.crossOrigin?"same-origin":"include",o.headers=this.requestHeader,fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign(n.options,{colorSpaceConversion:"none"}))}).then(function(r){nq.add(e,r),t&&t(r),n.manager.itemEnd(e)}).catch(function(t){i&&i(t),n.manager.itemError(e),n.manager.itemEnd(e)}),n.manager.itemStart(e)}}),Object.defineProperty(ay.prototype,"needsUpdate",{set:function(e){!0===e&&this.version++}}),Object.assign(ay.prototype,{isInterleavedBuffer:!0,onUploadCallback:function(){},setUsage:function(e){return this.usage=e,this},copy:function(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this},copyAt:function(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,n=this.stride;i<n;i++)this.array[e+i]=t.array[r+i];return this},set:function(e,t=0){return this.array.set(e,t),this},clone:function(e){void 0===e.arrayBuffers&&(e.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=R.generateUUID()),void 0===e.arrayBuffers[this.array.buffer._uuid]&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new ay(new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),this.stride);return t.setUsage(this.usage),t},onUpload:function(e){return this.onUploadCallback=e,this},toJSON:function(e){return void 0===e.arrayBuffers&&(e.arrayBuffers={}),void 0===this.array.buffer._uuid&&(this.array.buffer._uuid=R.generateUUID()),void 0===e.arrayBuffers[this.array.buffer._uuid]&&(e.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}});let ax=new P;function ab(e,t,r,i){this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=!0===i}Object.defineProperties(ab.prototype,{count:{get:function(){return this.data.count}},array:{get:function(){return this.data.array}},needsUpdate:{set:function(e){this.data.needsUpdate=e}}}),Object.assign(ab.prototype,{isInterleavedBufferAttribute:!0,applyMatrix4:function(e){for(let t=0,r=this.data.count;t<r;t++)ax.x=this.getX(t),ax.y=this.getY(t),ax.z=this.getZ(t),ax.applyMatrix4(e),this.setXYZ(t,ax.x,ax.y,ax.z);return this},applyNormalMatrix:function(e){for(let t=0,r=this.count;t<r;t++)ax.x=this.getX(t),ax.y=this.getY(t),ax.z=this.getZ(t),ax.applyNormalMatrix(e),this.setXYZ(t,ax.x,ax.y,ax.z);return this},transformDirection:function(e){for(let t=0,r=this.count;t<r;t++)ax.x=this.getX(t),ax.y=this.getY(t),ax.z=this.getZ(t),ax.transformDirection(e),this.setXYZ(t,ax.x,ax.y,ax.z);return this},setX:function(e,t){return this.data.array[e*this.data.stride+this.offset]=t,this},setY:function(e,t){return this.data.array[e*this.data.stride+this.offset+1]=t,this},setZ:function(e,t){return this.data.array[e*this.data.stride+this.offset+2]=t,this},setW:function(e,t){return this.data.array[e*this.data.stride+this.offset+3]=t,this},getX:function(e){return this.data.array[e*this.data.stride+this.offset]},getY:function(e){return this.data.array[e*this.data.stride+this.offset+1]},getZ:function(e){return this.data.array[e*this.data.stride+this.offset+2]},getW:function(e){return this.data.array[e*this.data.stride+this.offset+3]},setXY:function(e,t,r){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=r,this},setXYZ:function(e,t,r,i){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=i,this},setXYZW:function(e,t,r,i,n){return e=e*this.data.stride+this.offset,this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=i,this.data.array[e+3]=n,this},clone:function(e){if(void 0!==e)return void 0===e.interleavedBuffers&&(e.interleavedBuffers={}),void 0===e.interleavedBuffers[this.data.uuid]&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ab(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized);{console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let r=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[r+t])}return new t$(new this.array.constructor(e),this.itemSize,this.normalized)}},toJSON:function(e){if(void 0!==e)return void 0===e.interleavedBuffers&&(e.interleavedBuffers={}),void 0===e.interleavedBuffers[this.data.uuid]&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized};{console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");let e=[];for(let t=0;t<this.count;t++){let r=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[r+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}}});class aw extends e${constructor(e,t,r,i,n,a,o,s,l){super(e,t,r,i,n,a,o,s,l),this.needsUpdate=!0}}aw.prototype.isCanvasTexture=!0;let a_="\\[\\]\\.:\\/",aM=RegExp("["+a_+"]","g"),aE="[^"+a_+"]",aS="[^"+a_.replace("\\.","")+"]",aT=RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",aE)+/(WCOD+)?/.source.replace("WCOD",aS)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",aE)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",aE)+"$"),aL=["material","materials","bones"];function aA(e,t,r){let i=r||aR.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}function aR(e,t,r){this.path=t,this.parsedPath=r||aR.parseTrackName(t),this.node=aR.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e}Object.assign(aA.prototype,{getValue:function(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];void 0!==i&&i.getValue(e,t)},setValue:function(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=r.length;i!==n;++i)r[i].setValue(e,t)},bind:function(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()},unbind:function(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}}),Object.assign(aR,{Composite:aA,create:function(e,t,r){return e&&e.isAnimationObjectGroup?new aR.Composite(e,t,r):new aR(e,t,r)},sanitizeNodeName:function(e){return e.replace(/\s/g,"_").replace(aM,"")},parseTrackName:function(e){let t=aT.exec(e);if(!t)throw Error("PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=r.nodeName&&r.nodeName.lastIndexOf(".");if(void 0!==i&&-1!==i){let e=r.nodeName.substring(i+1);-1!==aL.indexOf(e)&&(r.nodeName=r.nodeName.substring(0,i),r.objectName=e)}if(null===r.propertyName||0===r.propertyName.length)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return r},findNode:function(e,t){if(!t||""===t||"."===t||-1===t||t===e.name||t===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(t);if(void 0!==r)return r}if(e.children){let r=function(e){for(let i=0;i<e.length;i++){let n=e[i];if(n.name===t||n.uuid===t)return n;let a=r(n.children);if(a)return a}return null},i=r(e.children);if(i)return i}return null}}),Object.assign(aR.prototype,{_getValue_unavailable:function(){},_setValue_unavailable:function(){},BindingType:{Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Versioning:{None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},GetterByBindingType:[function(e,t){e[t]=this.node[this.propertyName]},function(e,t){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)e[t++]=r[i]},function(e,t){e[t]=this.resolvedProperty[this.propertyIndex]},function(e,t){this.resolvedProperty.toArray(e,t)}],SetterByBindingTypeAndVersioning:[[function(e,t){this.targetObject[this.propertyName]=e[t]},function(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0},function(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}],[function(e,t){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)r[i]=e[t++]},function(e,t){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)r[i]=e[t++];this.targetObject.needsUpdate=!0},function(e,t){let r=this.resolvedProperty;for(let i=0,n=r.length;i!==n;++i)r[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}],[function(e,t){this.resolvedProperty[this.propertyIndex]=e[t]},function(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0},function(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}],[function(e,t){this.resolvedProperty.fromArray(e,t)},function(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0},function(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}]],getValue:function(e,t){this.bind(),this.getValue(e,t)},setValue:function(e,t){this.bind(),this.setValue(e,t)},bind:function(){let e=this.node,t=this.parsedPath,r=t.objectName,i=t.propertyName,n=t.propertyIndex;if(e||(e=aR.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");if(r){let i=t.objectIndex;switch(r){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let t=0;t<e.length;t++)if(e[t].name===i){i=t;break}break;default:if(void 0===e[r])return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[r]}if(void 0!==i){if(void 0===e[i])return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[i]}}let a=e[i];if(void 0===a)return void console.error("THREE.PropertyBinding: Trying to update property for track: "+t.nodeName+"."+i+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,void 0!==e.needsUpdate?o=this.Versioning.NeedsUpdate:void 0!==e.matrixWorldNeedsUpdate&&(o=this.Versioning.MatrixWorldNeedsUpdate);let s=this.BindingType.Direct;if(void 0!==n){if("morphTargetInfluences"===i){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.isBufferGeometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);void 0!==e.morphTargetDictionary[n]&&(n=e.morphTargetDictionary[n])}s=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=n}else void 0!==a.fromArray&&void 0!==a.toArray?(s=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(s=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[s],this.setValue=this.SetterByBindingTypeAndVersioning[s][o]},unbind:function(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}),Object.assign(aR.prototype,{_getValue_unbound:aR.prototype.getValue,_setValue_unbound:aR.prototype.setValue});let aC=new P,aP=new eJ,aN=new eJ,aD=new P,aI=new F;function ak(e,t){rE.call(this,e,t),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new F,this.bindMatrixInverse=new F}ak.prototype=Object.assign(Object.create(rE.prototype),{constructor:ak,isSkinnedMesh:!0,copy:function(e){return rE.prototype.copy.call(this,e),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this},bind:function(e,t){this.skeleton=e,void 0===t&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()},pose:function(){this.skeleton.pose()},normalizeSkinWeights:function(){let e=new eJ,t=this.geometry.attributes.skinWeight;for(let r=0,i=t.count;r<i;r++){e.x=t.getX(r),e.y=t.getY(r),e.z=t.getZ(r),e.w=t.getW(r);let i=1/e.manhattanLength();i!==1/0?e.multiplyScalar(i):e.set(1,0,0,0),t.setXYZW(r,e.x,e.y,e.z,e.w)}},updateMatrixWorld:function(e){rE.prototype.updateMatrixWorld.call(this,e),"attached"===this.bindMode?this.bindMatrixInverse.copy(this.matrixWorld).invert():"detached"===this.bindMode?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)},boneTransform:function(e,t){let r=this.skeleton,i=this.geometry;aP.fromBufferAttribute(i.attributes.skinIndex,e),aN.fromBufferAttribute(i.attributes.skinWeight,e),aC.fromBufferAttribute(i.attributes.position,e).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let e=0;e<4;e++){let i=aN.getComponent(e);if(0!==i){let n=aP.getComponent(e);aI.multiplyMatrices(r.bones[n].matrixWorld,r.boneInverses[n]),t.addScaledVector(aD.copy(aC).applyMatrix4(aI),i)}}return t.applyMatrix4(this.bindMatrixInverse)}});class aO extends nG{constructor(e,t){super(e,t),this.type="LineLoop"}}function aF(e,t,r,i){ag.call(this,e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0}function aU(e,t,r,i){ag.call(this,e,t,r,i)}function az(e,t,r,i){ag.call(this,e,t,r,i)}aO.prototype.isLineLoop=!0,aF.prototype=Object.assign(Object.create(ag.prototype),{constructor:aF,DefaultSettings_:{endingStart:2400,endingEnd:2400},intervalChanged_:function(e,t,r){let i=this.parameterPositions,n=e-2,a=e+1,o=i[n],s=i[a];if(void 0===o)switch(this.getSettings_().endingStart){case 2401:n=e,o=2*t-r;break;case 2402:n=i.length-2,o=t+i[n]-i[n+1];break;default:n=e,o=r}if(void 0===s)switch(this.getSettings_().endingEnd){case 2401:a=e,s=2*r-t;break;case 2402:a=1,s=r+i[1]-i[0];break;default:a=e-1,s=t}let l=(r-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(s-r),this._offsetPrev=n*u,this._offsetNext=a*u},interpolate_:function(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,u=this._offsetPrev,c=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(r-t)/(i-t),f=p*p,m=f*p,g=-h*m+2*h*f-h*p,v=(1+h)*m+(-1.5-2*h)*f+(-.5+h)*p+1,y=(-1-d)*m+(1.5+d)*f+.5*p,x=d*m-d*f;for(let e=0;e!==o;++e)n[e]=g*a[u+e]+v*a[l+e]+y*a[s+e]+x*a[c+e];return n}}),aU.prototype=Object.assign(Object.create(ag.prototype),{constructor:aU,interpolate_:function(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,l=s-o,u=(r-t)/(i-t),c=1-u;for(let e=0;e!==o;++e)n[e]=a[l+e]*c+a[s+e]*u;return n}}),az.prototype=Object.assign(Object.create(ag.prototype),{constructor:az,interpolate_:function(e){return this.copySampleValue_(e-1)}});let aB={arraySlice:function(e,t,r){return aB.isTypedArray(e)?new e.constructor(e.subarray(t,void 0!==r?r:e.length)):e.slice(t,r)},convertArray:function(e,t,r){return e&&(r||e.constructor!==t)?"number"==typeof t.BYTES_PER_ELEMENT?new t(e):Array.prototype.slice.call(e):e},isTypedArray:function(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)},getKeyframeOrder:function(e){let t=e.length,r=Array(t);for(let e=0;e!==t;++e)r[e]=e;return r.sort(function(t,r){return e[t]-e[r]}),r},sortedArray:function(e,t,r){let i=e.length,n=new e.constructor(i);for(let a=0,o=0;o!==i;++a){let i=r[a]*t;for(let r=0;r!==t;++r)n[o++]=e[i+r]}return n},flattenJSON:function(e,t,r,i){let n=1,a=e[0];for(;void 0!==a&&void 0===a[i];)a=e[n++];if(void 0===a)return;let o=a[i];if(void 0!==o)if(Array.isArray(o))do void 0!==(o=a[i])&&(t.push(a.time),r.push.apply(r,o)),a=e[n++];while(void 0!==a);else if(void 0!==o.toArray)do void 0!==(o=a[i])&&(t.push(a.time),o.toArray(r,r.length)),a=e[n++];while(void 0!==a);else do void 0!==(o=a[i])&&(t.push(a.time),r.push(o)),a=e[n++];while(void 0!==a)},subclip:function(e,t,r,i,n=30){let a=e.clone();a.name=t;let o=[];for(let e=0;e<a.tracks.length;++e){let t=a.tracks[e],s=t.getValueSize(),l=[],u=[];for(let e=0;e<t.times.length;++e){let a=t.times[e]*n;if(!(a<r)&&!(a>=i)){l.push(t.times[e]);for(let r=0;r<s;++r)u.push(t.values[e*s+r])}}0!==l.length&&(t.times=aB.convertArray(l,t.times.constructor),t.values=aB.convertArray(u,t.values.constructor),o.push(t))}a.tracks=o;let s=1/0;for(let e=0;e<a.tracks.length;++e)s>a.tracks[e].times[0]&&(s=a.tracks[e].times[0]);for(let e=0;e<a.tracks.length;++e)a.tracks[e].shift(-1*s);return a.resetDuration(),a},makeClipAdditive:function(e,t=0,r=e,i=30){i<=0&&(i=30);let n=r.tracks.length,a=t/i;for(let t=0;t<n;++t){let i,n=r.tracks[t],o=n.ValueTypeName;if("bool"===o||"string"===o)continue;let s=e.tracks.find(function(e){return e.name===n.name&&e.ValueTypeName===o});if(void 0===s)continue;let l=0,u=n.getValueSize();n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(l=u/3);let c=0,h=s.getValueSize();s.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(c=h/3);let d=n.times.length-1;if(a<=n.times[0]){let e=l,t=u-l;i=aB.arraySlice(n.values,e,t)}else if(a>=n.times[d]){let e=d*u+l,t=e+u-l;i=aB.arraySlice(n.values,e,t)}else{let e=n.createInterpolant(),t=l,r=u-l;e.evaluate(a),i=aB.arraySlice(e.resultBuffer,t,r)}"quaternion"===o&&new C().fromArray(i).normalize().conjugate().toArray(i);let p=s.times.length;for(let e=0;e<p;++e){let t=e*h+c;if("quaternion"===o)C.multiplyQuaternionsFlat(s.values,t,i,0,s.values,t);else{let e=h-2*c;for(let r=0;r<e;++r)s.values[t+r]-=i[r]}}}return e.blendMode=2501,e}};class aH{constructor(e,t,r,i){if(void 0===e)throw Error("THREE.KeyframeTrack: track name is undefined");if(void 0===t||0===t.length)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aB.convertArray(t,this.TimeBufferType),this.values=aB.convertArray(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t,r=e.constructor;if(r.toJSON!==this.toJSON)t=r.toJSON(e);else{t={name:e.name,times:aB.convertArray(e.times,Array),values:aB.convertArray(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(t.interpolation=r)}return t.type=e.ValueTypeName,t}InterpolantFactoryMethodDiscrete(e){return new az(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new aU(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new aF(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth}if(void 0===t){let t="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(void 0===this.createInterpolant)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return console.warn("THREE.KeyframeTrack:",t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(0!==e){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e}return this}scale(e){if(1!==e){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e}return this}trim(e,t){let r=this.times,i=r.length,n=0,a=i-1;for(;n!==i&&r[n]<e;)++n;for(;-1!==a&&r[a]>t;)--a;if(++a,0!==n||a!==i){n>=a&&(n=(a=Math.max(a,1))-1);let e=this.getValueSize();this.times=aB.arraySlice(r,n,a),this.values=aB.arraySlice(this.values,n*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,n=r.length;0===n&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let t=0;t!==n;t++){let i=r[t];if("number"==typeof i&&isNaN(i)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,t,i),e=!1;break}if(null!==a&&a>i){console.error("THREE.KeyframeTrack: Out of order keys.",this,t,i,a),e=!1;break}a=i}if(void 0!==i&&aB.isTypedArray(i))for(let t=0,r=i.length;t!==r;++t){let r=i[t];if(isNaN(r)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,t,r),e=!1;break}}return e}optimize(){let e=aB.arraySlice(this.times),t=aB.arraySlice(this.values),r=this.getValueSize(),i=2302===this.getInterpolation(),n=e.length-1,a=1;for(let o=1;o<n;++o){let n=!1,s=e[o];if(s!==e[o+1]&&(1!==o||s!==e[0]))if(i)n=!0;else{let e=o*r,i=e-r,a=e+r;for(let o=0;o!==r;++o){let r=t[e+o];if(r!==t[i+o]||r!==t[a+o]){n=!0;break}}}if(n){if(o!==a){e[a]=e[o];let i=o*r,n=a*r;for(let e=0;e!==r;++e)t[n+e]=t[i+e]}++a}}if(n>0){e[a]=e[n];for(let e=n*r,i=a*r,o=0;o!==r;++o)t[i+o]=t[e+o];++a}return a!==e.length?(this.times=aB.arraySlice(e,0,a),this.values=aB.arraySlice(t,0,a*r)):(this.times=e,this.values=t),this}clone(){let e=aB.arraySlice(this.times,0),t=aB.arraySlice(this.values,0),r=new this.constructor(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}aH.prototype.TimeBufferType=Float32Array,aH.prototype.ValueBufferType=Float32Array,aH.prototype.DefaultInterpolation=2301;class aG extends aH{}function aV(e,t,r,i){ag.call(this,e,t,r,i)}aG.prototype.ValueTypeName="number",aV.prototype=Object.assign(Object.create(ag.prototype),{constructor:aV,interpolate_:function(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(r-t)/(i-t),l=e*o;for(let e=l+o;l!==e;l+=4)C.slerpFlat(n,0,a,l-o,a,l,s);return n}});class aW extends aH{InterpolantFactoryMethodLinear(e){return new aV(this.times,this.values,this.getValueSize(),e)}}aW.prototype.ValueTypeName="quaternion",aW.prototype.DefaultInterpolation=2301,aW.prototype.InterpolantFactoryMethodSmooth=void 0;class aj extends aH{}aj.prototype.ValueTypeName="vector";class aq extends aH{}aq.prototype.ValueTypeName="bool",aq.prototype.ValueBufferType=Array,aq.prototype.DefaultInterpolation=2300,aq.prototype.InterpolantFactoryMethodLinear=void 0,aq.prototype.InterpolantFactoryMethodSmooth=void 0;class aX extends aH{}aX.prototype.ValueTypeName="color";class aY extends aH{}aY.prototype.ValueTypeName="string",aY.prototype.ValueBufferType=Array,aY.prototype.DefaultInterpolation=2300,aY.prototype.InterpolantFactoryMethodLinear=void 0,aY.prototype.InterpolantFactoryMethodSmooth=void 0;class aZ{constructor(e,t=-1,r,i=2500){this.name=e,this.tracks=r,this.duration=t,this.blendMode=i,this.uuid=R.generateUUID(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],r=e.tracks,i=1/(e.fps||1);for(let e=0,n=r.length;e!==n;++e)t.push((function(e){if(void 0===e.type)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=function(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return aG;case"vector":case"vector2":case"vector3":case"vector4":return aj;case"color":return aX;case"quaternion":return aW;case"bool":case"boolean":return aq;case"string":return aY}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}(e.type);if(void 0===e.times){let t=[],r=[];aB.flattenJSON(e.keys,t,r,"value"),e.times=t,e.values=r}return void 0!==t.parse?t.parse(e):new t(e.name,e.times,e.values,e.interpolation)})(r[e]).scale(i));let n=new this(e.name,e.duration,t,e.blendMode);return n.uuid=e.uuid,n}static toJSON(e){let t=[],r=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let e=0,i=r.length;e!==i;++e)t.push(aH.toJSON(r[e]));return i}static CreateFromMorphTargetSequence(e,t,r,i){let n=t.length,a=[];for(let e=0;e<n;e++){let o=[],s=[];o.push((e+n-1)%n,e,(e+1)%n),s.push(0,1,0);let l=aB.getKeyframeOrder(o);o=aB.sortedArray(o,1,l),s=aB.sortedArray(s,1,l),i||0!==o[0]||(o.push(n),s.push(s[0])),a.push(new aG(".morphTargetInfluences["+t[e].name+"]",o,s).scale(1/r))}return new this(e,-1,a)}static findByName(e,t){let r=e;Array.isArray(e)||(r=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<r.length;e++)if(r[e].name===t)return r[e];return null}static CreateClipsFromMorphTargetSequences(e,t,r){let i={},n=/^([\w-]*?)([\d]+)$/;for(let t=0,r=e.length;t<r;t++){let r=e[t],a=r.name.match(n);if(a&&a.length>1){let e=a[1],t=i[e];t||(i[e]=t=[]),t.push(r)}}let a=[];for(let e in i)a.push(this.CreateFromMorphTargetSequence(e,i[e],t,r));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let r=function(e,t,r,i,n){if(0!==r.length){let a=[],o=[];aB.flattenJSON(r,a,o,i),0!==a.length&&n.push(new e(t,a,o))}},i=[],n=e.name||"default",a=e.fps||30,o=e.blendMode,s=e.length||-1,l=e.hierarchy||[];for(let e=0;e<l.length;e++){let n=l[e].keys;if(n&&0!==n.length)if(n[0].morphTargets){let e,t={};for(e=0;e<n.length;e++)if(n[e].morphTargets)for(let r=0;r<n[e].morphTargets.length;r++)t[n[e].morphTargets[r]]=-1;for(let r in t){let t=[],a=[];for(let i=0;i!==n[e].morphTargets.length;++i){let i=n[e];t.push(i.time),a.push(+(i.morphTarget===r))}i.push(new aG(".morphTargetInfluence["+r+"]",t,a))}s=t.length*(a||1)}else{let a=".bones["+t[e].name+"]";r(aj,a+".position",n,"pos",i),r(aW,a+".quaternion",n,"rot",i),r(aj,a+".scale",n,"scl",i)}}return 0===i.length?null:new this(n,s,i,o)}resetDuration(){let e=this.tracks,t=0;for(let r=0,i=e.length;r!==i;++r){let e=this.tracks[r];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function aK(){eW.call(this),this.type="Bone"}aK.prototype=Object.assign(Object.create(eW.prototype),{constructor:aK,isBone:!0});let a$=new F,aQ=new F;class aJ{constructor(e=[],t=[]){this.uuid=R.generateUUID(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.boneTextureSize=0,this.frame=-1,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),0===t.length)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new F)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new F;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,r=this.boneMatrices,i=this.boneTexture;for(let i=0,n=e.length;i<n;i++){let n=e[i]?e[i].matrixWorld:aQ;a$.multiplyMatrices(n,t[i]),a$.toArray(r,16*i)}null!==i&&(i.needsUpdate=!0)}clone(){return new aJ(this.bones,this.boneInverses)}getBoneByName(e){for(let t=0,r=this.bones.length;t<r;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){null!==this.boneTexture&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let r=0,i=e.bones.length;r<i;r++){let i=e.bones[r],n=t[i];void 0===n&&(console.warn("THREE.Skeleton: No bone found with UUID:",i),n=new aK),this.bones.push(n),this.boneInverses.push(new F().fromArray(e.boneInverses[r]))}return this.init(),this}toJSON(){let e={metadata:{version:4.5,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,r=this.boneInverses;for(let i=0,n=t.length;i<n;i++){let n=t[i];e.bones.push(n.uuid);let a=r[i];e.boneInverses.push(a.toArray())}return e}}var a0=function(){function e(e){nZ.call(this,e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new a(e)}),this.register(function(e){return new s(e)}),this.register(function(e){return new l(e)}),this.register(function(e){return new o(e)}),this.register(function(e){return new i(e)}),this.register(function(e){return new u(e)})}function t(){var e={};return{get:function(t){return e[t]},add:function(t,r){e[t]=r},remove:function(t){delete e[t]},removeAll:function(){e={}}}}e.prototype=Object.assign(Object.create(nZ.prototype),{constructor:e,load:function(e,t,r,i){var n,a=this;n=""!==this.resourcePath?this.resourcePath:""!==this.path?this.path:n9(e),this.manager.itemStart(e);var o=function(t){i?i(t):console.error(t),a.manager.itemError(e),a.manager.itemEnd(e)},s=new n5(this.manager);s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(r){try{a.parse(r,n,function(r){t(r),a.manager.itemEnd(e)},o)}catch(e){o(e)}},r,o)},setDRACOLoader:function(e){return this.dracoLoader=e,this},setDDSLoader:function(){throw Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')},setKTX2Loader:function(e){return this.ktx2Loader=e,this},setMeshoptDecoder:function(e){return this.meshoptDecoder=e,this},register:function(e){return -1===this.pluginCallbacks.indexOf(e)&&this.pluginCallbacks.push(e),this},unregister:function(e){return -1!==this.pluginCallbacks.indexOf(e)&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this},parse:function(e,t,i,a){var o,s={},l={};if("string"==typeof e)o=e;else if(n8(new Uint8Array(e,0,4))===c){try{s[r.KHR_BINARY_GLTF]=new h(e)}catch(e){a&&a(e);return}o=s[r.KHR_BINARY_GLTF].content}else o=n8(new Uint8Array(e));var u=JSON.parse(o);if(void 0===u.asset||u.asset.version[0]<2){a&&a(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}var f=new C(u,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});f.fileLoader.setRequestHeader(this.requestHeader);for(var v=0;v<this.pluginCallbacks.length;v++){var y=this.pluginCallbacks[v](f);l[y.name]=y,s[y.name]=!0}if(u.extensionsUsed)for(var v=0;v<u.extensionsUsed.length;++v){var x=u.extensionsUsed[v],b=u.extensionsRequired||[];switch(x){case r.KHR_MATERIALS_UNLIT:s[x]=new n;break;case r.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS:s[x]=new m;break;case r.KHR_DRACO_MESH_COMPRESSION:s[x]=new d(u,this.dracoLoader);break;case r.KHR_TEXTURE_TRANSFORM:s[x]=new p;break;case r.KHR_MESH_QUANTIZATION:s[x]=new g;break;default:b.indexOf(x)>=0&&void 0===l[x]&&console.warn('THREE.GLTFLoader: Unknown extension "'+x+'".')}}f.setExtensions(s),f.setPlugins(l),f.parse(i,a)}});var r={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS:"KHR_materials_pbrSpecularGlossiness",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression"};function i(e){this.parser=e,this.name=r.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}function n(){this.name=r.KHR_MATERIALS_UNLIT}function a(e){this.parser=e,this.name=r.KHR_MATERIALS_CLEARCOAT}function o(e){this.parser=e,this.name=r.KHR_MATERIALS_TRANSMISSION}function s(e){this.parser=e,this.name=r.KHR_TEXTURE_BASISU}function l(e){this.parser=e,this.name=r.EXT_TEXTURE_WEBP,this.isSupported=null}function u(e){this.name=r.EXT_MESHOPT_COMPRESSION,this.parser=e}i.prototype._markDefs=function(){for(var e=this.parser,t=this.parser.json.nodes||[],r=0,i=t.length;r<i;r++){var n=t[r];n.extensions&&n.extensions[this.name]&&void 0!==n.extensions[this.name].light&&e._addNodeRef(this.cache,n.extensions[this.name].light)}},i.prototype._loadLight=function(e){var t,r=this.parser,i="light:"+e,n=r.cache.get(i);if(n)return n;var a=r.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],s=new tX(0xffffff);void 0!==o.color&&s.fromArray(o.color);var l=void 0!==o.range?o.range:0;switch(o.type){case"directional":(t=new ao(s)).target.position.set(0,0,-1),t.add(t.target);break;case"point":(t=new ah(s)).distance=l;break;case"spot":(t=new ap(s)).distance=l,o.spot=o.spot||{},o.spot.innerConeAngle=void 0!==o.spot.innerConeAngle?o.spot.innerConeAngle:0,o.spot.outerConeAngle=void 0!==o.spot.outerConeAngle?o.spot.outerConeAngle:Math.PI/4,t.angle=o.spot.outerConeAngle,t.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,t.target.position.set(0,0,-1),t.add(t.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return t.position.set(0,0,0),t.decay=2,void 0!==o.intensity&&(t.intensity=o.intensity),t.name=r.createUniqueName(o.name||"light_"+e),n=Promise.resolve(t),r.cache.add(i,n),n},i.prototype.createNodeAttachment=function(e){var t=this,r=this.parser,i=r.json.nodes[e],n=(i.extensions&&i.extensions[this.name]||{}).light;return void 0===n?null:this._loadLight(n).then(function(e){return r._getNodeRef(t.cache,n,e)})},n.prototype.getMaterialType=function(){return tY},n.prototype.extendParams=function(e,t,r){var i=[];e.color=new tX(1,1,1),e.opacity=1;var n=t.pbrMetallicRoughness;if(n){if(Array.isArray(n.baseColorFactor)){var a=n.baseColorFactor;e.color.fromArray(a),e.opacity=a[3]}void 0!==n.baseColorTexture&&i.push(r.assignTexture(e,"map",n.baseColorTexture))}return Promise.all(i)},a.prototype.getMaterialType=function(e){var t=this.parser.json.materials[e];return t.extensions&&t.extensions[this.name]?am:null},a.prototype.extendMaterialParams=function(e,t){var r=this.parser,i=r.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();var n=[],a=i.extensions[this.name];if(void 0!==a.clearcoatFactor&&(t.clearcoat=a.clearcoatFactor),void 0!==a.clearcoatTexture&&n.push(r.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),void 0!==a.clearcoatRoughnessFactor&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),void 0!==a.clearcoatRoughnessTexture&&n.push(r.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),void 0!==a.clearcoatNormalTexture&&(n.push(r.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),void 0!==a.clearcoatNormalTexture.scale)){var o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new I(o,-o)}return Promise.all(n)},o.prototype.getMaterialType=function(e){var t=this.parser.json.materials[e];return t.extensions&&t.extensions[this.name]?am:null},o.prototype.extendMaterialParams=function(e,t){var r=this.parser,i=r.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();var n=[],a=i.extensions[this.name];return void 0!==a.transmissionFactor&&(t.transmission=a.transmissionFactor),void 0!==a.transmissionTexture&&n.push(r.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(n)},s.prototype.loadTexture=function(e){var t=this.parser,r=t.json,i=r.textures[e];if(!i.extensions||!i.extensions[this.name])return null;var n=i.extensions[this.name],a=r.images[n.source],o=t.options.ktx2Loader;if(!o)if(!(r.extensionsRequired&&r.extensionsRequired.indexOf(this.name)>=0))return null;else throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return t.loadTextureImage(e,a,o)},l.prototype.loadTexture=function(e){var t=this.name,r=this.parser,i=r.json,n=i.textures[e];if(!n.extensions||!n.extensions[t])return null;var a=n.extensions[t],o=i.images[a.source],s=r.textureLoader;if(o.uri){var l=r.options.manager.getHandler(o.uri);null!==l&&(s=l)}return this.detectSupport().then(function(n){if(n)return r.loadTextureImage(e,o,s);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return r.loadTexture(e)})},l.prototype.detectSupport=function(){return this.isSupported||(this.isSupported=new Promise(function(e){var t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(1===t.height)}})),this.isSupported},u.prototype.loadBufferView=function(e){var t=this.parser.json,r=t.bufferViews[e];if(!r.extensions||!r.extensions[this.name])return null;var i=r.extensions[this.name],n=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported)if(!(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0))return null;else throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return Promise.all([n,a.ready]).then(function(e){var t=i.byteOffset||0,r=i.byteLength||0,n=i.count,o=i.byteStride,s=new ArrayBuffer(n*o),l=new Uint8Array(e[0],t,r);return a.decodeGltfBuffer(new Uint8Array(s),n,o,l,i.mode,i.filter),s})};var c="glTF";function h(e){this.name=r.KHR_BINARY_GLTF,this.content=null,this.body=null;var t=new DataView(e,0,12);if(this.header={magic:n8(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==c)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");for(var i=this.header.length-12,n=new DataView(e,12),a=0;a<i;){var o=n.getUint32(a,!0);a+=4;var s=n.getUint32(a,!0);if(a+=4,0x4e4f534a===s){var l=new Uint8Array(e,12+a,o);this.content=n8(l)}else if(5130562===s){var u=12+a;this.body=e.slice(u,u+o)}a+=o}if(null===this.content)throw Error("THREE.GLTFLoader: JSON content not found.")}function d(e,t){if(!t)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=r.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}function p(){this.name=r.KHR_TEXTURE_TRANSFORM}function f(e){af.call(this),this.isGLTFSpecularGlossinessMaterial=!0;var t={specular:{value:new tX().setHex(0xffffff)},glossiness:{value:1},specularMap:{value:null},glossinessMap:{value:null}};this._extraUniforms=t,this.onBeforeCompile=function(e){for(var r in t)e.uniforms[r]=t[r];e.fragmentShader=e.fragmentShader.replace("uniform float roughness;","uniform vec3 specular;").replace("uniform float metalness;","uniform float glossiness;").replace("#include <roughnessmap_pars_fragment>","#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif").replace("#include <metalnessmap_pars_fragment>","#ifdef USE_GLOSSINESSMAP\n	uniform sampler2D glossinessMap;\n#endif").replace("#include <roughnessmap_fragment>","vec3 specularFactor = specular;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vUv );\n	texelSpecular = sRGBToLinear( texelSpecular );\n	// reads channel RGB, compatible with a glTF Specular-Glossiness (RGBA) texture\n	specularFactor *= texelSpecular.rgb;\n#endif").replace("#include <metalnessmap_fragment>","float glossinessFactor = glossiness;\n#ifdef USE_GLOSSINESSMAP\n	vec4 texelGlossiness = texture2D( glossinessMap, vUv );\n	// reads channel A, compatible with a glTF Specular-Glossiness (RGBA) texture\n	glossinessFactor *= texelGlossiness.a;\n#endif").replace("#include <lights_physical_fragment>","PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1. - max( specularFactor.r, max( specularFactor.g, specularFactor.b ) ) );\nvec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.specularRoughness = max( 1.0 - glossinessFactor, 0.0525 ); // 0.0525 corresponds to the base mip of a 256 cubemap.\nmaterial.specularRoughness += geometryRoughness;\nmaterial.specularRoughness = min( material.specularRoughness, 1.0 );\nmaterial.specularColor = specularFactor;")},Object.defineProperties(this,{specular:{get:function(){return t.specular.value},set:function(e){t.specular.value=e}},specularMap:{get:function(){return t.specularMap.value},set:function(e){t.specularMap.value=e,e?this.defines.USE_SPECULARMAP="":delete this.defines.USE_SPECULARMAP}},glossiness:{get:function(){return t.glossiness.value},set:function(e){t.glossiness.value=e}},glossinessMap:{get:function(){return t.glossinessMap.value},set:function(e){t.glossinessMap.value=e,e?(this.defines.USE_GLOSSINESSMAP="",this.defines.USE_UV=""):(delete this.defines.USE_GLOSSINESSMAP,delete this.defines.USE_UV)}}}),delete this.metalness,delete this.roughness,delete this.metalnessMap,delete this.roughnessMap,this.setValues(e)}function m(){return{name:r.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS,specularGlossinessParams:["color","map","lightMap","lightMapIntensity","aoMap","aoMapIntensity","emissive","emissiveIntensity","emissiveMap","bumpMap","bumpScale","normalMap","normalMapType","displacementMap","displacementScale","displacementBias","specularMap","specular","glossinessMap","glossiness","alphaMap","envMap","envMapIntensity","refractionRatio"],getMaterialType:function(){return f},extendParams:function(e,t,r){var i=t.extensions[this.name];e.color=new tX(1,1,1),e.opacity=1;var n=[];if(Array.isArray(i.diffuseFactor)){var a=i.diffuseFactor;e.color.fromArray(a),e.opacity=a[3]}if(void 0!==i.diffuseTexture&&n.push(r.assignTexture(e,"map",i.diffuseTexture)),e.emissive=new tX(0,0,0),e.glossiness=void 0!==i.glossinessFactor?i.glossinessFactor:1,e.specular=new tX(1,1,1),Array.isArray(i.specularFactor)&&e.specular.fromArray(i.specularFactor),void 0!==i.specularGlossinessTexture){var o=i.specularGlossinessTexture;n.push(r.assignTexture(e,"glossinessMap",o)),n.push(r.assignTexture(e,"specularMap",o))}return Promise.all(n)},createMaterial:function(e){var t=new f(e);return t.fog=!0,t.color=e.color,t.map=void 0===e.map?null:e.map,t.lightMap=null,t.lightMapIntensity=1,t.aoMap=void 0===e.aoMap?null:e.aoMap,t.aoMapIntensity=1,t.emissive=e.emissive,t.emissiveIntensity=1,t.emissiveMap=void 0===e.emissiveMap?null:e.emissiveMap,t.bumpMap=void 0===e.bumpMap?null:e.bumpMap,t.bumpScale=1,t.normalMap=void 0===e.normalMap?null:e.normalMap,t.normalMapType=0,e.normalScale&&(t.normalScale=e.normalScale),t.displacementMap=null,t.displacementScale=1,t.displacementBias=0,t.specularMap=void 0===e.specularMap?null:e.specularMap,t.specular=e.specular,t.glossinessMap=void 0===e.glossinessMap?null:e.glossinessMap,t.glossiness=e.glossiness,t.alphaMap=null,t.envMap=void 0===e.envMap?null:e.envMap,t.envMapIntensity=1,t.refractionRatio=.98,t}}}function g(){this.name=r.KHR_MESH_QUANTIZATION}function v(e,t,r,i){ag.call(this,e,t,r,i)}d.prototype.decodePrimitive=function(e,t){var r=this.json,i=this.dracoLoader,n=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},l={};for(var u in a){var c=_[u]||u.toLowerCase();o[c]=a[u]}for(u in e.attributes){var c=_[u]||u.toLowerCase();if(void 0!==a[u]){var h=r.accessors[e.attributes[u]],d=y[h.componentType];l[c]=d,s[c]=!0===h.normalized}}return t.getDependency("bufferView",n).then(function(e){return new Promise(function(t){i.decodeDracoFile(e,function(e){for(var r in e.attributes){var i=e.attributes[r],n=s[r];void 0!==n&&(i.normalized=n)}t(e)},o,l)})})},p.prototype.extendTexture=function(e,t){return e=e.clone(),void 0!==t.offset&&e.offset.fromArray(t.offset),void 0!==t.rotation&&(e.rotation=t.rotation),void 0!==t.scale&&e.repeat.fromArray(t.scale),void 0!==t.texCoord&&console.warn('THREE.GLTFLoader: Custom UV sets in "'+this.name+'" extension not yet supported.'),e.needsUpdate=!0,e},f.prototype=Object.create(af.prototype),f.prototype.constructor=f,f.prototype.copy=function(e){return af.prototype.copy.call(this,e),this.specularMap=e.specularMap,this.specular.copy(e.specular),this.glossinessMap=e.glossinessMap,this.glossiness=e.glossiness,delete this.metalness,delete this.roughness,delete this.metalnessMap,delete this.roughnessMap,this},v.prototype=Object.create(ag.prototype),v.prototype.constructor=v,v.prototype.copySampleValue_=function(e){for(var t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,n=e*i*3+i,a=0;a!==i;a++)t[a]=r[n+a];return t},v.prototype.beforeStart_=v.prototype.copySampleValue_,v.prototype.afterEnd_=v.prototype.copySampleValue_,v.prototype.interpolate_=function(e,t,r,i){for(var n=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=2*o,l=3*o,u=i-t,c=(r-t)/u,h=c*c,d=h*c,p=e*l,f=p-l,m=-2*d+3*h,g=d-h,v=1-m,y=g-h+c,x=0;x!==o;x++){var b=a[f+x+o],w=a[f+x+s]*u,_=a[p+x+o],M=a[p+x]*u;n[x]=v*b+y*w+m*_+g*M}return n};var y={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},x={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},b={33071:1001,33648:1002,10497:1e3},w={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv2",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},M={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},E={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300};function S(e,t){return"string"!=typeof e||""===e?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e))?e:t+e}function T(e,t,r){for(var i in r.extensions)void 0===e[i]&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=r.extensions[i])}function L(e,t){void 0!==t.extras&&("object"==typeof t.extras?Object.assign(e.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function A(e){for(var t="",r=Object.keys(e).sort(),i=0,n=r.length;i<n;i++)t+=r[i]+":"+e[r[i]]+";";return t}function C(e,r){this.json=e||{},this.extensions={},this.plugins={},this.options=r||{},this.cache=new t,this.associations=new Map,this.primitiveCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.nodeNamesUsed={},"undefined"!=typeof createImageBitmap&&!1===/Firefox/.test(navigator.userAgent)?this.textureLoader=new av(this.options.manager):this.textureLoader=new n$(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new n5(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),"use-credentials"===this.options.crossOrigin&&this.fileLoader.setWithCredentials(!0)}function N(e,t,r){var i=t.attributes,n=[];for(var a in i){var o=_[a]||a.toLowerCase();o in e.attributes||n.push(function(t,i){return r.getDependency("accessor",t).then(function(t){e.setAttribute(i,t)})}(i[a],o))}if(void 0!==t.indices&&!e.index){var s=r.getDependency("accessor",t.indices).then(function(t){e.setIndex(t)});n.push(s)}return L(e,t),!function(e,t,r){var i=t.attributes,n=new e9;if(void 0!==i.POSITION){var a=r.json.accessors[i.POSITION],o=a.min,s=a.max;if(void 0===o||void 0===s)return console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");n.set(new P(o[0],o[1],o[2]),new P(s[0],s[1],s[2]));var l=t.targets;if(void 0!==l){for(var u=new P,c=new P,h=0,d=l.length;h<d;h++){var p=l[h];if(void 0!==p.POSITION){var a=r.json.accessors[p.POSITION],o=a.min,s=a.max;void 0!==o&&void 0!==s?(c.setX(Math.max(Math.abs(o[0]),Math.abs(s[0]))),c.setY(Math.max(Math.abs(o[1]),Math.abs(s[1]))),c.setZ(Math.max(Math.abs(o[2]),Math.abs(s[2]))),u.max(c)):console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(u)}e.boundingBox=n;var f=new tv;n.getCenter(f.center),f.radius=n.min.distanceTo(n.max)/2,e.boundingSphere=f}}(e,t,r),Promise.all(n).then(function(){return void 0!==t.targets?function(e,t,r){for(var i=!1,n=!1,a=0,o=t.length;a<o;a++){var s=t[a];if(void 0!==s.POSITION&&(i=!0),void 0!==s.NORMAL&&(n=!0),i&&n)break}if(!i&&!n)return Promise.resolve(e);for(var l=[],u=[],a=0,o=t.length;a<o;a++){var s=t[a];if(i){var c=void 0!==s.POSITION?r.getDependency("accessor",s.POSITION):e.attributes.position;l.push(c)}if(n){var c=void 0!==s.NORMAL?r.getDependency("accessor",s.NORMAL):e.attributes.normal;u.push(c)}}return Promise.all([Promise.all(l),Promise.all(u)]).then(function(t){var r=t[0],a=t[1];return i&&(e.morphAttributes.position=r),n&&(e.morphAttributes.normal=a),e.morphTargetsRelative=!0,e})}(e,t.targets,r):e})}function D(e,t){var r=e.getIndex();if(null===r){var i=[],n=e.getAttribute("position");if(void 0===n)return console.error("THREE.GLTFLoader.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e;for(var a=0;a<n.count;a++)i.push(a);e.setIndex(i),r=e.getIndex()}var o=r.count-2,s=[];if(2===t)for(var a=1;a<=o;a++)s.push(r.getX(0)),s.push(r.getX(a)),s.push(r.getX(a+1));else for(var a=0;a<o;a++)a%2==0?(s.push(r.getX(a)),s.push(r.getX(a+1)),s.push(r.getX(a+2))):(s.push(r.getX(a+2)),s.push(r.getX(a+1)),s.push(r.getX(a)));s.length/3!==o&&console.error("THREE.GLTFLoader.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");var l=e.clone();return l.setIndex(s),l}return C.prototype.setExtensions=function(e){this.extensions=e},C.prototype.setPlugins=function(e){this.plugins=e},C.prototype.parse=function(e,t){var r=this,i=this.json,n=this.extensions;this.cache.removeAll(),this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([r.getDependencies("scene"),r.getDependencies("animation"),r.getDependencies("camera")])}).then(function(t){var a={scene:t[0][i.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:i.asset,parser:r,userData:{}};T(n,a,i),L(a,i),Promise.all(r._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){e(a)})}).catch(t)},C.prototype._markDefs=function(){for(var e=this.json.nodes||[],t=this.json.skins||[],r=this.json.meshes||[],i=0,n=t.length;i<n;i++)for(var a=t[i].joints,o=0,s=a.length;o<s;o++)e[a[o]].isBone=!0;for(var l=0,u=e.length;l<u;l++){var c=e[l];void 0!==c.mesh&&(this._addNodeRef(this.meshCache,c.mesh),void 0!==c.skin&&(r[c.mesh].isSkinnedMesh=!0)),void 0!==c.camera&&this._addNodeRef(this.cameraCache,c.camera)}},C.prototype._addNodeRef=function(e,t){void 0!==t&&(void 0===e.refs[t]&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)},C.prototype._getNodeRef=function(e,t,r){if(e.refs[t]<=1)return r;var i=r.clone();return i.name+="_instance_"+e.uses[t]++,i},C.prototype._invokeOne=function(e){var t=Object.values(this.plugins);t.push(this);for(var r=0;r<t.length;r++){var i=e(t[r]);if(i)return i}},C.prototype._invokeAll=function(e){var t=Object.values(this.plugins);t.unshift(this);for(var r=[],i=0;i<t.length;i++){var n=e(t[i]);n&&r.push(n)}return r},C.prototype.getDependency=function(e,t){var r=e+":"+t,i=this.cache.get(r);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this.loadNode(t);break;case"mesh":i=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this.loadAnimation(t);break;case"camera":i=this.loadCamera(t);break;default:throw Error("Unknown type: "+e)}this.cache.add(r,i)}return i},C.prototype.getDependencies=function(e){var t=this.cache.get(e);if(!t){var r=this;t=Promise.all((this.json[e+("mesh"===e?"es":"s")]||[]).map(function(t,i){return r.getDependency(e,i)})),this.cache.add(e,t)}return t},C.prototype.loadBuffer=function(e){var t=this.json.buffers[e],i=this.fileLoader;if(t.type&&"arraybuffer"!==t.type)throw Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(void 0===t.uri&&0===e)return Promise.resolve(this.extensions[r.KHR_BINARY_GLTF].body);var n=this.options;return new Promise(function(e,r){i.load(S(t.uri,n.path),e,void 0,function(){r(Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})},C.prototype.loadBufferView=function(e){var t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(e){var r=t.byteLength||0,i=t.byteOffset||0;return e.slice(i,i+r)})},C.prototype.loadAccessor=function(e){var t=this,r=this.json,i=this.json.accessors[e];if(void 0===i.bufferView&&void 0===i.sparse)return Promise.resolve(null);var n=[];return void 0!==i.bufferView?n.push(this.getDependency("bufferView",i.bufferView)):n.push(null),void 0!==i.sparse&&(n.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),n.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(n).then(function(e){var n,a=e[0],o=w[i.type],s=y[i.componentType],l=s.BYTES_PER_ELEMENT,u=l*o,c=i.byteOffset||0,h=void 0!==i.bufferView?r.bufferViews[i.bufferView].byteStride:void 0,d=!0===i.normalized;if(h&&h!==u){var p=Math.floor(c/h),f="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,m=t.cache.get(f);m||(m=new ay(new s(a,p*h,i.count*h/l),h/l),t.cache.add(f,m)),n=new ab(m,o,c%h/l,d)}else n=new t$(null===a?new s(i.count*o):new s(a,c,i.count*o),o,d);if(void 0!==i.sparse){var g=w.SCALAR,v=y[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,_=new v(e[1],x,i.sparse.count*g),M=new s(e[2],b,i.sparse.count*o);null!==a&&(n=new t$(n.array.slice(),n.itemSize,n.normalized));for(var E=0,S=_.length;E<S;E++){var T=_[E];if(n.setX(T,M[E*o]),o>=2&&n.setY(T,M[E*o+1]),o>=3&&n.setZ(T,M[E*o+2]),o>=4&&n.setW(T,M[E*o+3]),o>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return n})},C.prototype.loadTexture=function(e){var t=this.json,r=this.options,i=t.textures[e],n=t.images[i.source],a=this.textureLoader;if(n.uri){var o=r.manager.getHandler(n.uri);null!==o&&(a=o)}return this.loadTextureImage(e,n,a)},C.prototype.loadTextureImage=function(e,t,r){var i=this,n=this.json,a=this.options,o=n.textures[e],s=self.URL||self.webkitURL,l=t.uri,u=!1,c=!0;if("image/jpeg"===t.mimeType&&(c=!1),void 0!==t.bufferView)l=i.getDependency("bufferView",t.bufferView).then(function(e){if("image/png"===t.mimeType){var r=new DataView(e,25,1).getUint8(0,!1);c=6===r||4===r||3===r}u=!0;var i=new Blob([e],{type:t.mimeType});return l=s.createObjectURL(i)});else if(void 0===t.uri)throw Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");return Promise.resolve(l).then(function(e){return new Promise(function(t,i){var n=t;!0===r.isImageBitmapLoader&&(n=function(e){t(new aw(e))}),r.load(S(e,a.path),n,void 0,i)})}).then(function(t){!0===u&&s.revokeObjectURL(l),t.flipY=!1,o.name&&(t.name=o.name),c||(t.format=1022);var r=(n.samplers||{})[o.sampler]||{};return t.magFilter=x[r.magFilter]||1006,t.minFilter=x[r.minFilter]||1008,t.wrapS=b[r.wrapS]||1e3,t.wrapT=b[r.wrapT]||1e3,i.associations.set(t,{type:"textures",index:e}),t})},C.prototype.assignTexture=function(e,t,i){var n=this;return this.getDependency("texture",i.index).then(function(a){if(void 0!==i.texCoord&&0!=i.texCoord&&("aoMap"!==t||1!=i.texCoord)&&console.warn("THREE.GLTFLoader: Custom UV set "+i.texCoord+" for texture "+t+" not yet supported."),n.extensions[r.KHR_TEXTURE_TRANSFORM]){var o=void 0!==i.extensions?i.extensions[r.KHR_TEXTURE_TRANSFORM]:void 0;if(o){var s=n.associations.get(a);a=n.extensions[r.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),n.associations.set(a,s)}}e[t]=a})},C.prototype.assignFinalMaterial=function(e){var t=e.geometry,r=e.material,i=void 0!==t.attributes.tangent,n=void 0!==t.attributes.color,a=void 0===t.attributes.normal,o=!0===e.isSkinnedMesh,s=Object.keys(t.morphAttributes).length>0,l=s&&void 0!==t.morphAttributes.normal;if(e.isPoints){var u="PointsMaterial:"+r.uuid,c=this.cache.get(u);c||(c=new nR,e2.prototype.copy.call(c,r),c.color.copy(r.color),c.map=r.map,c.sizeAttenuation=!1,this.cache.add(u,c)),r=c}else if(e.isLine){var u="LineBasicMaterial:"+r.uuid,h=this.cache.get(u);h||(h=new nO,e2.prototype.copy.call(h,r),h.color.copy(r.color),this.cache.add(u,h)),r=h}if(i||n||a||o||s){var u="ClonedMaterial:"+r.uuid+":";r.isGLTFSpecularGlossinessMaterial&&(u+="specular-glossiness:"),o&&(u+="skinning:"),i&&(u+="vertex-tangents:"),n&&(u+="vertex-colors:"),a&&(u+="flat-shading:"),s&&(u+="morph-targets:"),l&&(u+="morph-normals:");var d=this.cache.get(u);d||(d=r.clone(),o&&(d.skinning=!0),n&&(d.vertexColors=!0),a&&(d.flatShading=!0),s&&(d.morphTargets=!0),l&&(d.morphNormals=!0),i&&(d.vertexTangents=!0,d.normalScale&&(d.normalScale.y*=-1),d.clearcoatNormalScale&&(d.clearcoatNormalScale.y*=-1)),this.cache.add(u,d),this.associations.set(d,this.associations.get(r))),r=d}r.aoMap&&void 0===t.attributes.uv2&&void 0!==t.attributes.uv&&t.setAttribute("uv2",t.attributes.uv),e.material=r},C.prototype.getMaterialType=function(){return af},C.prototype.loadMaterial=function(e){var t,i=this,n=this.json,a=this.extensions,o=n.materials[e],s={},l=o.extensions||{},u=[];if(l[r.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS]){var c=a[r.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS];t=c.getMaterialType(),u.push(c.extendParams(s,o,i))}else if(l[r.KHR_MATERIALS_UNLIT]){var h=a[r.KHR_MATERIALS_UNLIT];t=h.getMaterialType(),u.push(h.extendParams(s,o,i))}else{var d=o.pbrMetallicRoughness||{};if(s.color=new tX(1,1,1),s.opacity=1,Array.isArray(d.baseColorFactor)){var p=d.baseColorFactor;s.color.fromArray(p),s.opacity=p[3]}void 0!==d.baseColorTexture&&u.push(i.assignTexture(s,"map",d.baseColorTexture)),s.metalness=void 0!==d.metallicFactor?d.metallicFactor:1,s.roughness=void 0!==d.roughnessFactor?d.roughnessFactor:1,void 0!==d.metallicRoughnessTexture&&(u.push(i.assignTexture(s,"metalnessMap",d.metallicRoughnessTexture)),u.push(i.assignTexture(s,"roughnessMap",d.metallicRoughnessTexture))),t=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,s)})))}!0===o.doubleSided&&(s.side=2);var m=o.alphaMode||"OPAQUE";return"BLEND"===m?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,"MASK"===m&&(s.alphaTest=void 0!==o.alphaCutoff?o.alphaCutoff:.5)),void 0!==o.normalTexture&&t!==tY&&(u.push(i.assignTexture(s,"normalMap",o.normalTexture)),s.normalScale=new I(1,-1),void 0!==o.normalTexture.scale&&s.normalScale.set(o.normalTexture.scale,-o.normalTexture.scale)),void 0!==o.occlusionTexture&&t!==tY&&(u.push(i.assignTexture(s,"aoMap",o.occlusionTexture)),void 0!==o.occlusionTexture.strength&&(s.aoMapIntensity=o.occlusionTexture.strength)),void 0!==o.emissiveFactor&&t!==tY&&(s.emissive=new tX().fromArray(o.emissiveFactor)),void 0!==o.emissiveTexture&&t!==tY&&u.push(i.assignTexture(s,"emissiveMap",o.emissiveTexture)),Promise.all(u).then(function(){var n;return n=t===f?a[r.KHR_MATERIALS_PBR_SPECULAR_GLOSSINESS].createMaterial(s):new t(s),o.name&&(n.name=o.name),n.map&&(n.map.encoding=3001),n.emissiveMap&&(n.emissiveMap.encoding=3001),L(n,o),i.associations.set(n,{type:"materials",index:e}),o.extensions&&T(a,n,o),n})},C.prototype.createUniqueName=function(e){for(var t=aR.sanitizeNodeName(e||""),r=t,i=1;this.nodeNamesUsed[r];++i)r=t+"_"+i;return this.nodeNamesUsed[r]=!0,r},C.prototype.loadGeometries=function(e){for(var t=this,i=this.extensions,n=this.primitiveCache,a=[],o=0,s=e.length;o<s;o++){var l,u=e[o],c=function(e){var t=e.extensions&&e.extensions[r.KHR_DRACO_MESH_COMPRESSION];return t?"draco:"+t.bufferView+":"+t.indices+":"+A(t.attributes):e.indices+":"+A(e.attributes)+":"+e.mode}(u),h=n[c];h?a.push(h.promise):(l=u.extensions&&u.extensions[r.KHR_DRACO_MESH_COMPRESSION]?function(e){return i[r.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(r){return N(r,e,t)})}(u):N(new ro,u,t),n[c]={primitive:u,promise:l},a.push(l))}return Promise.all(a)},C.prototype.loadMesh=function(e){for(var t=this,r=this.json,i=this.extensions,n=r.meshes[e],a=n.primitives,o=[],s=0,l=a.length;s<l;s++){var u,c=void 0===a[s].material?(void 0===(u=this.cache).DefaultMaterial&&(u.DefaultMaterial=new af({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),u.DefaultMaterial):this.getDependency("material",a[s].material);o.push(c)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(r){for(var o=r.slice(0,r.length-1),s=r[r.length-1],l=[],u=0,c=s.length;u<c;u++){var h,d=s[u],p=a[u],f=o[u];if(4===p.mode||5===p.mode||6===p.mode||void 0===p.mode)!0!==(h=!0===n.isSkinnedMesh?new ak(d,f):new rE(d,f)).isSkinnedMesh||h.geometry.attributes.skinWeight.normalized||h.normalizeSkinWeights(),5===p.mode?h.geometry=D(h.geometry,1):6===p.mode&&(h.geometry=D(h.geometry,2));else if(1===p.mode)h=new nj(d,f);else if(3===p.mode)h=new nG(d,f);else if(2===p.mode)h=new aO(d,f);else if(0===p.mode)h=new nI(d,f);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(h.geometry.morphAttributes).length>0&&function(e,t){if(e.updateMorphTargets(),void 0!==t.weights)for(var r=0,i=t.weights.length;r<i;r++)e.morphTargetInfluences[r]=t.weights[r];if(t.extras&&Array.isArray(t.extras.targetNames)){var n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(var r=0,i=n.length;r<i;r++)e.morphTargetDictionary[n[r]]=r}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}(h,n),h.name=t.createUniqueName(n.name||"mesh_"+e),L(h,n),p.extensions&&T(i,h,p),t.assignFinalMaterial(h),l.push(h)}if(1===l.length)return l[0];for(var m=new nE,u=0,c=l.length;u<c;u++)m.add(l[u]);return m})},C.prototype.loadCamera=function(e){var t,r=this.json.cameras[e],i=r[r.type];return i?("perspective"===r.type?t=new eX(R.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):"orthographic"===r.type&&(t=new an(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),r.name&&(t.name=this.createUniqueName(r.name)),L(t,r),Promise.resolve(t)):void console.warn("THREE.GLTFLoader: Missing camera parameters.")},C.prototype.loadSkin=function(e){var t=this.json.skins[e],r={joints:t.joints};return void 0===t.inverseBindMatrices?Promise.resolve(r):this.getDependency("accessor",t.inverseBindMatrices).then(function(e){return r.inverseBindMatrices=e,r})},C.prototype.loadAnimation=function(e){for(var t=this.json.animations[e],r=[],i=[],n=[],a=[],o=[],s=0,l=t.channels.length;s<l;s++){var u=t.channels[s],c=t.samplers[u.sampler],h=u.target,d=void 0!==h.node?h.node:h.id,p=void 0!==t.parameters?t.parameters[c.input]:c.input,f=void 0!==t.parameters?t.parameters[c.output]:c.output;r.push(this.getDependency("node",d)),i.push(this.getDependency("accessor",p)),n.push(this.getDependency("accessor",f)),a.push(c),o.push(h)}return Promise.all([Promise.all(r),Promise.all(i),Promise.all(n),Promise.all(a),Promise.all(o)]).then(function(r){for(var i=r[0],n=r[1],a=r[2],o=r[3],s=r[4],l=[],u=0,c=i.length;u<c;u++){var h=i[u],d=n[u],p=a[u],f=o[u],m=s[u];if(void 0!==h){switch(h.updateMatrix(),h.matrixAutoUpdate=!0,M[m.path]){case M.weights:w=aG;break;case M.rotation:w=aW;break;case M.position:case M.scale:default:w=aj}var g=h.name?h.name:h.uuid,y=void 0!==f.interpolation?E[f.interpolation]:2301,x=[];M[m.path]===M.weights?h.traverse(function(e){!0===e.isMesh&&e.morphTargetInfluences&&x.push(e.name?e.name:e.uuid)}):x.push(g);var b=p.array;if(p.normalized){if(b.constructor===Int8Array)_=1/127;else if(b.constructor===Uint8Array)_=1/255;else if(b.constructor==Int16Array)_=1/32767;else if(b.constructor===Uint16Array)_=1/65535;else throw Error("THREE.GLTFLoader: Unsupported output accessor component type.");for(var w,_,S=new Float32Array(b.length),T=0,L=b.length;T<L;T++)S[T]=b[T]*_;b=S}for(var T=0,L=x.length;T<L;T++){var A=new w(x[T]+"."+M[m.path],d.array,b,y);"CUBICSPLINE"===f.interpolation&&(A.createInterpolant=function(e){return new v(this.times,this.values,this.getValueSize()/3,e)},A.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0),l.push(A)}}}return new aZ(t.name?t.name:"animation_"+e,void 0,l)})},C.prototype.loadNode=function(e){var t,r=this.json,i=this.extensions,n=this,a=r.nodes[e],o=a.name?n.createUniqueName(a.name):"";return(t=[],void 0!==a.mesh&&t.push(n.getDependency("mesh",a.mesh).then(function(e){var t=n._getNodeRef(n.meshCache,a.mesh,e);return void 0!==a.weights&&t.traverse(function(e){if(e.isMesh)for(var t=0,r=a.weights.length;t<r;t++)e.morphTargetInfluences[t]=a.weights[t]}),t})),void 0!==a.camera&&t.push(n.getDependency("camera",a.camera).then(function(e){return n._getNodeRef(n.cameraCache,a.camera,e)})),n._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){t.push(e)}),Promise.all(t)).then(function(t){var r;if((r=!0===a.isBone?new aK:t.length>1?new nE:1===t.length?t[0]:new eW)!==t[0])for(var s=0,l=t.length;s<l;s++)r.add(t[s]);if(a.name&&(r.userData.name=a.name,r.name=o),L(r,a),a.extensions&&T(i,r,a),void 0!==a.matrix){var u=new F;u.fromArray(a.matrix),r.applyMatrix4(u)}else void 0!==a.translation&&r.position.fromArray(a.translation),void 0!==a.rotation&&r.quaternion.fromArray(a.rotation),void 0!==a.scale&&r.scale.fromArray(a.scale);return n.associations.set(r,{type:"nodes",index:e}),r})},C.prototype.loadScene=function(e){var t=this.json,r=this.extensions,i=this.json.scenes[e],n=new nE;i.name&&(n.name=this.createUniqueName(i.name)),L(n,i),i.extensions&&T(r,n,i);for(var a=i.nodes||[],o=[],s=0,l=a.length;s<l;s++)o.push(function e(t,r,i,n){var a=i.nodes[t];return n.getDependency("node",t).then(function(e){var t;return void 0===a.skin?e:n.getDependency("skin",a.skin).then(function(e){t=e;for(var r=[],i=0,a=t.joints.length;i<a;i++)r.push(n.getDependency("node",t.joints[i]));return Promise.all(r)}).then(function(r){return e.traverse(function(e){if(e.isMesh){for(var i=[],n=[],a=0,o=r.length;a<o;a++){var s=r[a];if(s){i.push(s);var l=new F;void 0!==t.inverseBindMatrices&&l.fromArray(t.inverseBindMatrices.array,16*a),n.push(l)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[a])}e.bind(new aJ(i,n),e.matrixWorld)}}),e})}).then(function(t){r.add(t);var o=[];if(a.children)for(var s=a.children,l=0,u=s.length;l<u;l++){var c=s[l];o.push(e(c,t,i,n))}return Promise.all(o)})}(a[s],n,t,this));return Promise.all(o).then(function(){return n})},e}();let a1="https://tile.googleapis.com/v1/3dtiles/root.json",a2=new URL(a1).origin;function a3(e){return"https:"!==e.protocol||e.origin!==a2?Promise.reject(Error(`Refusing to fetch non-Google-tiles URL ${e.origin}${e.pathname}`)):fetch(e.toString(),{method:"GET",credentials:"omit",redirect:"error"})}let a4="benaco-colmap-review:google-3d-tiles-root-requests",a5=0,a6=new Map;class a8 extends Error{status;constructor(e,t){super(`HTTP ${e} for ${t}`),this.status=e}}class a9 extends Error{}class a7{apiKey;stats;policy;session=null;sessionFetchedAt=0;renewals=new Map;constructor(e,t,r){this.apiKey=e,this.stats=t,this.policy=r}canDownload(){return this.stats.networkRequests<this.policy().requestBudget}async root(){return{json:JSON.parse(await this.fetchRoot()),url:new URL(a1)}}async fetchRoot(){let e,t=a6.get(this.apiKey);if(void 0===t){this.stats.rootRequests+=1;let e=Date.now()-26784e5,r=[...(function(){try{let e=JSON.parse(window.localStorage.getItem(a4)??"[]");return Array.isArray(e)?e.filter(e=>"number"==typeof e):[]}catch{return[]}})().filter(t=>t>e),Date.now()];try{window.localStorage.setItem(a4,JSON.stringify(r))}catch{}t=(async()=>{let e=new URL(a1);e.searchParams.set("key",this.apiKey);let t=await a3(e);if(!t.ok){this.stats.failures+=1;let e=await t.text().catch(()=>"");throw Error(`Root tileset request failed: HTTP ${t.status} ${e.slice(0,300)}`)}return await t.text()})().finally(()=>{a6.delete(this.apiKey)}),a6.set(this.apiKey,t)}let r=await t;return this.session=null!==(e=/[?&]session=([^&"\\]+)/.exec(r))?e[1]:null,this.sessionFetchedAt=Date.now(),r}async ensureSession(){null===this.session&&await this.fetchRoot()}async renewSession(e,t){if(this.session!==e)return!0;let r=null!==e?this.renewals.get(e):void 0;if(void 0!==r)return await r;let i=Date.now()-this.sessionFetchedAt;if(!(/session|expired/i.test(t)||i>36e5)||a5>=3)return!1;a5+=1;let n=this.fetchRoot().then(()=>!0,()=>!1);return null!==e&&this.renewals.set(e,n),await n}async request(e){await this.ensureSession();let t=this.session,r=new URL(e.toString());return r.searchParams.set("key",this.apiKey),null!==t&&r.searchParams.set("session",t),this.stats.networkRequests+=1,{response:await a3(r),token:t}}async download(e){let t=await this.request(e),r=t.response.status;if(400!==r&&401!==r&&403!==r)return t.response;let i=await t.response.clone().text().catch(()=>"");return await this.renewSession(t.token,i)?(await this.request(e)).response:t.response}async fetchBuffer(e){if(!this.canDownload())throw this.stats.skipped+=1,new a9("Tile request budget used up");let t=await this.download(e);if(!t.ok)throw this.stats.failures+=1,new a8(t.status,`${e.origin}${e.pathname}`);return await t.arrayBuffer()}}function oe(e,t,r,i){let n=r.clone();void 0!==e.transform&&16===e.transform.length&&n.multiply(new F().fromArray(e.transform));let{center:a,radius:o}=function(e,t){let r=t.getMaxScaleOnAxis();if(e?.box!==void 0&&12===e.box.length){let i=e.box;return{center:new P(i[0],i[1],i[2]).applyMatrix4(t),radius:Math.sqrt(i[3]*i[3]+i[4]*i[4]+i[5]*i[5]+i[6]*i[6]+i[7]*i[7]+i[8]*i[8]+i[9]*i[9]+i[10]*i[10]+i[11]*i[11])*r}}if(e?.sphere!==void 0&&4===e.sphere.length){let i=e.sphere;return{center:new P(i[0],i[1],i[2]).applyMatrix4(t),radius:i[3]*r}}if(e?.region!==void 0&&6===e.region.length){let[t,r,i,n,a,o]=e.region,s=[];for(let e of[t,i,(t+i)/2])for(let t of[r,n,(r+n)/2])for(let r of[a,o]){let i=6378137/Math.sqrt(1-.00669437999014*Math.sin(t)**2);s.push(new P((i+r)*Math.cos(t)*Math.cos(e),(i+r)*Math.cos(t)*Math.sin(e),(.99330562000986*i+r)*Math.sin(t)))}let l=s.reduce((e,t)=>e.add(t),new P).multiplyScalar(1/s.length),u=Math.max(...s.map(e=>e.distanceTo(l)));return{center:l,radius:u}}return{center:new P,radius:1/0}}(e.boundingVolume,n),s=e.content?.uri??e.content?.url,l=null,u=null;void 0!==s&&(l=new URL(s,t),u=/\.json$/i.test(l.pathname)?"tileset":"glb");let c=e.geometricError??i;return{geometricError:c,center:a,radius:o,transform:n,contentUrl:l,contentKind:u,children:(e.children??[]).map(e=>oe(e,t,n,c)),state:"unloaded",object:null,copyright:null,lastUsedFrame:-1,priority:0,numFailures:0,retryAt:1/0}}let ot=new F().makeRotationX(Math.PI/2);function or(e){e.traverse(e=>{for(let t of(void 0!==e.geometry&&e.geometry.dispose(),Array.isArray(e.material)?e.material:[e.material]))void 0!==t&&(t.map?.dispose(),t.dispose())})}class oi{onChange;obstructionUniforms={obstructionCenter:{value:new P},obstructionForward:{value:new P},obstructionUp:{value:new P},obstructionDistance:{value:0},obstructionHeight:{value:0},obstructionMeter:{value:1}};stats={rootRequests:0,networkRequests:0,failures:0,skipped:0,loadedTiles:0,loadingTiles:0,queuedTiles:0,batchDone:0,renderedTiles:0};attribution="";error=null;maxScreenSpaceError=64;group=new nE;gltfLoader;dracoLoader;policy={requestBudget:300};fetcher=null;root=null;placement=null;ecefFromLocal=new F;frame=0;queue=[];loaded=new Set;generation=0;rootLoadingFor=null;opacity=1;constructor(e){this.onChange=e,this.group.matrixAutoUpdate=!1,this.dracoLoader=new n6,this.dracoLoader.setDecoderPath("draco-gltf/");const t=new nX;t.setURLModifier(e=>/^(blob|data):/i.test(e)?e:(this.error=`Blocked external glTF resource ${e}`,"data:,")),this.gltfLoader=new a0(t),this.gltfLoader.setDRACOLoader(this.dracoLoader)}dispose(){this.reset(),this.dracoLoader.dispose()}reset(){for(let e of(this.generation+=1,this.loaded))null!==e.object&&(this.group.remove(e.object),or(e.object),e.object=null);this.loaded.clear(),this.queue.length=0,this.root=null,this.stats.loadedTiles=0,this.stats.loadingTiles=0,this.stats.queuedTiles=0,this.stats.batchDone=0,this.stats.renderedTiles=0,this.attribution=""}setApiKey(e){this.reset(),this.error=null,this.fetcher=null!==e?new a7(e,this.stats,()=>this.policy):null,null!==this.fetcher&&this.loadRoot(),this.onChange()}setNetworkPolicy(e){let t=this.stats.networkRequests<this.policy.requestBudget;this.policy={...e},!t&&this.stats.networkRequests<e.requestBudget&&this.retrySkipped(),this.onChange()}retrySkipped(){let e=t=>{"skipped"===t.state&&(t.state="unloaded"),t.children.forEach(e)};null!==this.root&&e(this.root)}async loadRoot(){let e=this.fetcher,t=this.generation;if(null!==e&&this.rootLoadingFor!==e){this.rootLoadingFor=e;try{let{json:r,url:i}=await e.root();if(t!==this.generation)return;let n=r.root;if(void 0===n)throw Error("Root tileset has no root tile");this.root=oe(n,i,new F,1/0),this.error=null}catch(e){this.error=e instanceof Error?e.message:String(e)}finally{this.rootLoadingFor===e&&(this.rootLoadingFor=null)}this.onChange()}}setPlacement(e){if(this.placement=e,null!==e){let t=e.localFromEcef;this.group.matrix.set(t[0],t[1],t[2],t[3],t[4],t[5],t[6],t[7],t[8],t[9],t[10],t[11],t[12],t[13],t[14],t[15]),this.group.matrixWorldNeedsUpdate=!0,this.group.updateMatrixWorld(!0),this.ecefFromLocal.copy(this.group.matrix).invert()}this.onChange()}setObstructions(e){let t=this.obstructionUniforms;t.obstructionDistance.value=e?.distance??0,null!==e&&(t.obstructionCenter.value.copy(e.center),t.obstructionForward.value.copy(e.forward),t.obstructionUp.value.copy(e.up),t.obstructionHeight.value=e.heightAboveGround,t.obstructionMeter.value=this.localUnitsPerMeter)}setOpacity(e){for(let t of(this.opacity=e,this.loaded))null!==t.object&&this.applyOpacity(t.object)}applyOpacity(e){e.traverse(e=>{let t=e.material;void 0!==t&&(t.opacity=this.opacity,t.transparent=this.opacity<1)})}get active(){return null!==this.fetcher&&null!==this.placement}get localUnitsPerMeter(){return null!==this.placement?this.group.matrix.getMaxScaleOnAxis():1}update(e,t){if(!this.active||null===this.root)return this.group.visible=!1,!1;this.group.visible=!0,e.updateMatrixWorld(!0),this.frame+=1;let r=new rR().setFromProjectionMatrix(new F().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),i=new P().setFromMatrixPosition(e.matrixWorld).applyMatrix4(this.ecefFromLocal),n=this.group.matrix.getMaxScaleOnAxis(),a=this.placement,o=new P(...a.regionCenterEcef),s=[],l=new tv,u=e=>{if(!Number.isFinite(e.radius))return!0;if(e.center.distanceTo(o)>e.radius+a.regionRadius)return!1;let t=1.25*e.radius+20;return i.distanceTo(e.center)<=t||(l.center.copy(e.center).applyMatrix4(this.group.matrix),l.radius=t*n,r.intersectsSphere(l))},c=(e,t)=>{if(t>this.maxScreenSpaceError)return t;let r=Math.max(0,i.distanceTo(e.center)-e.radius);return this.maxScreenSpaceError/(1+r/100)},h=performance.now(),d=(e,t)=>{e.lastUsedFrame=this.frame,"unloaded"===e.state&&(e.state="queued",this.queue.push(e)),e.priority=c(e,t)},p=e=>("failed"===e.state&&h>=e.retryAt&&(e.state="unloaded"),"failed"===e.state||"skipped"===e.state),f=e=>{if(!u(e))return!0;e.lastUsedFrame=this.frame;let r=(e=>{if(!Number.isFinite(e.geometricError)||!Number.isFinite(e.radius))return 1/0;let r=Math.max(.001,i.distanceTo(e.center)-e.radius);return e.geometricError*t/r})(e);if("tileset"===e.contentKind){if("loaded"!==e.state)return p(e)||d(e,r),!1;let t=!0;for(let r of e.children)t=f(r)&&t;return t}let n="glb"===e.contentKind;if(r>this.maxScreenSpaceError&&e.children.length>0){let t=s.length,i=!0;for(let t of e.children)i=f(t)&&i;return!!i||(n&&"loaded"===e.state?(s.length=t,s.push(e),!0):(n&&!p(e)&&d(e,r),!1))}return!n||("loaded"===e.state?(s.push(e),!0):(p(e)||d(e,r),!1))};f(this.root);let m=new Set(s),g=new Map;for(let e of this.loaded)null!==e.object&&(e.object.visible=m.has(e));for(let e of s)for(let t of(e.copyright??"").split(";")){let e=t.trim();""!==e&&g.set(e,(g.get(e)??0)+1)}return this.attribution=[...g.entries()].sort((e,t)=>t[1]-e[1]).map(([e])=>e).join("; "),this.stats.renderedTiles=s.length,this.pumpQueue(),this.evict(),s.length>0}pumpQueue(){for(let e=this.queue.length-1;e>=0;--e)this.queue[e].lastUsedFrame<this.frame-1&&(this.queue[e].state="unloaded",this.queue.splice(e,1));for(this.queue.sort((e,t)=>t.priority-e.priority);this.stats.loadingTiles<12&&this.queue.length>0;)this.load(this.queue.shift());this.stats.queuedTiles=this.queue.length,0===this.queue.length&&0===this.stats.loadingTiles&&(this.stats.batchDone=0)}async load(e){let t=this.fetcher,r=this.generation;if(null!==t&&null!==e.contentUrl){e.state="loading",this.stats.loadingTiles+=1;try{let i=await t.fetchBuffer(e.contentUrl);if(r!==this.generation)return;if("tileset"===e.contentKind){let t=JSON.parse(new TextDecoder().decode(i));void 0!==t.root&&(e.children=[oe(t.root,e.contentUrl,e.transform,e.geometricError)])}else{let t=await new Promise((e,t)=>{this.gltfLoader.parse(i,"",t=>e(t),e=>t(e))});if(r!==this.generation)return void or(t.scene);t.scene.traverse(e=>{if(e.frustumCulled=!1,!0===e.isMesh){var t;let r=e.material;null!==r.map&&(r.map.encoding=3e3,r.map.needsUpdate=!0);let i=new tY({map:r.map,color:null!==r.map?0xffffff:r.color,side:0});t=this.obstructionUniforms,i.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vLocalPosition;`).replace("#include <project_vertex>",`#include <project_vertex>
        vLocalPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vLocalPosition;
        uniform vec3 obstructionCenter;
        uniform vec3 obstructionForward;
        uniform vec3 obstructionUp;
        uniform float obstructionDistance;
        uniform float obstructionHeight;
        uniform float obstructionMeter;`).replace("void main() {",`void main() {
        if (obstructionDistance > 0.0) {
          vec3 offset = vLocalPosition - obstructionCenter;
          vec3 normal = normalize(cross(dFdx(vLocalPosition), dFdy(vLocalPosition)));
          float height = dot(offset, obstructionUp) + obstructionHeight;
          float range = length(offset - dot(offset, obstructionUp) * obstructionUp);
          bool isLevel = abs(dot(normal, obstructionUp)) > 0.800;
          float groundHeight = 1.600 * obstructionMeter + (isLevel ? (0.060 * range) : 0.0);
          float eyeLevel = max(0.700 * obstructionMeter, obstructionHeight);
          groundHeight = min(groundHeight, 0.700 * eyeLevel + 0.100 * range);
          if ((dot(offset, obstructionForward) < obstructionDistance) && (height > groundHeight)) {
            discard;
          }
        }`)},e.material=i,r.dispose()}});let n=new nE;n.matrixAutoUpdate=!1,n.matrix.multiplyMatrices(e.transform,ot),n.add(t.scene),n.visible=!1,this.applyOpacity(n),this.group.add(n),n.updateMatrixWorld(!0),e.object=n,e.copyright=t.asset.copyright??null,this.loaded.add(e),this.stats.loadedTiles=this.loaded.size}e.state="loaded"}catch(t){if(r!==this.generation)return;if(t instanceof a9){e.state="skipped";return}if(e.state="failed",e.numFailures+=1,e.numFailures<5){let t=2e3*2**(e.numFailures-1);e.retryAt=performance.now()+t,window.setTimeout(this.onChange,t+50)}else e.retryAt=1/0;this.error=t instanceof Error?t.message:String(t)}finally{r===this.generation&&(this.stats.loadingTiles-=1,this.stats.batchDone+=1),this.onChange()}}}evict(){if(this.loaded.size<=400)return;let e=[...this.loaded].filter(e=>e.lastUsedFrame<this.frame);for(let t of(e.sort((e,t)=>e.lastUsedFrame-t.lastUsedFrame),e.slice(0,this.loaded.size-400)))null!==t.object&&(this.group.remove(t.object),or(t.object),t.object=null),t.state="unloaded",this.loaded.delete(t);this.stats.loadedTiles=this.loaded.size}raycastShown(e){if(!this.group.visible)return null;let t=null;for(let r of this.loaded)if(null!==r.object&&r.object.visible)for(let i of e.intersectObject(r.object,!0))(null===t||i.distance<t.distance)&&(t=i);return null!==t?t.point.clone():null}raycastAll(e,t){let r=new nQ(e,t.clone().normalize()),i=[];for(let e of this.loaded){if(null===e.object)continue;let t=e.object.visible;for(let t of(e.object.visible=!0,r.intersectObject(e.object,!0)))i.push({distance:t.distance,geometricError:e.geometricError});e.object.visible=t}return i.sort((e,t)=>e.distance-t.distance),i}}let on=function(e,t,r){let i,n,a,o,s,l,u;r=r||2;let c=t&&t.length,h=c?t[0]*r:e.length,d=oa(e,0,h,r,!0),p=[];if(!d||d.next===d.prev)return p;if(c&&(d=function(e,t,r,i){let n,a,o,s,l,u=[];for(n=0,a=t.length;n<a;n++)o=t[n]*i,s=n<a-1?t[n+1]*i:e.length,(l=oa(e,o,s,i,!1))===l.next&&(l.steiner=!0),u.push(function(e){let t=e,r=e;do(t.x<r.x||t.x===r.x&&t.y<r.y)&&(r=t),t=t.next;while(t!==e);return r}(l));for(u.sort(os),n=0;n<u.length;n++)(function(e,t){if(t=function(e,t){let r=t,i=e.x,n=e.y,a=-1/0,o;do{if(n<=r.y&&n>=r.next.y&&r.next.y!==r.y){let e=r.x+(n-r.y)*(r.next.x-r.x)/(r.next.y-r.y);if(e<=i&&e>a){if(a=e,e===i){if(n===r.y)return r;if(n===r.next.y)return r.next}o=r.x<r.next.x?r:r.next}}r=r.next}while(r!==t);if(!o)return null;if(i===a)return o;let s=o,l=o.x,u=o.y,c=1/0,h;r=o;do{var d,p;i>=r.x&&r.x>=l&&i!==r.x&&ou(n<u?i:a,n,l,u,n<u?a:i,n,r.x,r.y)&&(h=Math.abs(n-r.y)/(i-r.x),om(r,e)&&(h<c||h===c&&(r.x>o.x||r.x===o.x&&(d=o,p=r,0>oc(d.prev,d,p.prev)&&0>oc(p.next,d,d.next))))&&(o=r,c=h)),r=r.next}while(r!==s);return o}(e,t)){let r=og(t,e);oo(t,t.next),oo(r,r.next)}})(u[n],r),r=oo(r,r.next);return r}(e,t,d,r)),e.length>80*r){i=a=e[0],n=o=e[1];for(let t=r;t<h;t+=r)s=e[t],l=e[t+1],s<i&&(i=s),l<n&&(n=l),s>a&&(a=s),l>o&&(o=l);u=0!==(u=Math.max(a-i,o-n))?1/u:0}return function e(t,r,i,n,a,o,s){if(!t)return;!s&&o&&function(e,t,r,i){let n=e;do null===n.z&&(n.z=ol(n.x,n.y,t,r,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==e);n.prevZ.nextZ=null,n.prevZ=null,function(e){let t,r,i,n,a,o,s,l,u=1;do{for(r=e,e=null,a=null,o=0;r;){for(o++,i=r,s=0,t=0;t<u&&(s++,i=i.nextZ);t++);for(l=u;s>0||l>0&&i;)0!==s&&(0===l||!i||r.z<=i.z)?(n=r,r=r.nextZ,s--):(n=i,i=i.nextZ,l--),a?a.nextZ=n:e=n,n.prevZ=a,a=n;r=i}a.nextZ=null,u*=2}while(o>1)}(n)}(t,n,a,o);let l=t,u,c;for(;t.prev!==t.next;){if(u=t.prev,c=t.next,o?function(e,t,r,i){let n=e.prev,a=e.next;if(oc(n,e,a)>=0)return!1;let o=n.x<e.x?n.x<a.x?n.x:a.x:e.x<a.x?e.x:a.x,s=n.y<e.y?n.y<a.y?n.y:a.y:e.y<a.y?e.y:a.y,l=n.x>e.x?n.x>a.x?n.x:a.x:e.x>a.x?e.x:a.x,u=n.y>e.y?n.y>a.y?n.y:a.y:e.y>a.y?e.y:a.y,c=ol(o,s,t,r,i),h=ol(l,u,t,r,i),d=e.prevZ,p=e.nextZ;for(;d&&d.z>=c&&p&&p.z<=h;){if(d!==e.prev&&d!==e.next&&ou(n.x,n.y,e.x,e.y,a.x,a.y,d.x,d.y)&&oc(d.prev,d,d.next)>=0||(d=d.prevZ,p!==e.prev&&p!==e.next&&ou(n.x,n.y,e.x,e.y,a.x,a.y,p.x,p.y)&&oc(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;d&&d.z>=c;){if(d!==e.prev&&d!==e.next&&ou(n.x,n.y,e.x,e.y,a.x,a.y,d.x,d.y)&&oc(d.prev,d,d.next)>=0)return!1;d=d.prevZ}for(;p&&p.z<=h;){if(p!==e.prev&&p!==e.next&&ou(n.x,n.y,e.x,e.y,a.x,a.y,p.x,p.y)&&oc(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}(t,n,a,o):function(e){let t=e.prev,r=e.next;if(oc(t,e,r)>=0)return!1;let i=e.next.next;for(;i!==e.prev;){if(ou(t.x,t.y,e.x,e.y,r.x,r.y,i.x,i.y)&&oc(i.prev,i,i.next)>=0)return!1;i=i.next}return!0}(t)){r.push(u.i/i),r.push(t.i/i),r.push(c.i/i),oy(t),t=c.next,l=c.next;continue}if((t=c)===l){s?1===s?e(t=function(e,t,r){let i=e;do{let n=i.prev,a=i.next.next;!oh(n,a)&&od(n,i,i.next,a)&&om(n,a)&&om(a,n)&&(t.push(n.i/r),t.push(i.i/r),t.push(a.i/r),oy(i),oy(i.next),i=e=a),i=i.next}while(i!==e);return oo(i)}(oo(t),r,i),r,i,n,a,o,2):2===s&&function(t,r,i,n,a,o){let s=t;do{let t=s.next.next;for(;t!==s.prev;){var l,u;if(s.i!==t.i&&(l=s,u=t,l.next.i!==u.i&&l.prev.i!==u.i&&!function(e,t){let r=e;do{if(r.i!==e.i&&r.next.i!==e.i&&r.i!==t.i&&r.next.i!==t.i&&od(r,r.next,e,t))return!0;r=r.next}while(r!==e);return!1}(l,u)&&(om(l,u)&&om(u,l)&&function(e,t){let r=e,i=!1,n=(e.x+t.x)/2,a=(e.y+t.y)/2;do r.y>a!=r.next.y>a&&r.next.y!==r.y&&n<(r.next.x-r.x)*(a-r.y)/(r.next.y-r.y)+r.x&&(i=!i),r=r.next;while(r!==e);return i}(l,u)&&(oc(l.prev,l,u.prev)||oc(l,u.prev,u))||oh(l,u)&&oc(l.prev,l,l.next)>0&&oc(u.prev,u,u.next)>0))){let l=og(s,t);s=oo(s,s.next),l=oo(l,l.next),e(s,r,i,n,a,o),e(l,r,i,n,a,o);return}t=t.next}s=s.next}while(s!==t)}(t,r,i,n,a,o):e(oo(t),r,i,n,a,o,1);break}}}(d,p,r,i,n,u),p};function oa(e,t,r,i,n){let a,o;if(n===function(e,t,r,i){let n=0;for(let a=t,o=r-i;a<r;a+=i)n+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return n}(e,t,r,i)>0)for(a=t;a<r;a+=i)o=ov(a,e[a],e[a+1],o);else for(a=r-i;a>=t;a-=i)o=ov(a,e[a],e[a+1],o);return o&&oh(o,o.next)&&(oy(o),o=o.next),o}function oo(e,t){if(!e)return e;t||(t=e);let r=e,i;do if(i=!1,!r.steiner&&(oh(r,r.next)||0===oc(r.prev,r,r.next))){if(oy(r),(r=t=r.prev)===r.next)break;i=!0}else r=r.next;while(i||r!==t);return t}function os(e,t){return e.x-t.x}function ol(e,t,r,i,n){return(e=((e=((e=((e=((e=32767*(e-r)*n)|e<<8)&0xff00ff)|e<<4)&0xf0f0f0f)|e<<2)&0x33333333)|e<<1)&0x55555555)|(t=((t=((t=((t=((t=32767*(t-i)*n)|t<<8)&0xff00ff)|t<<4)&0xf0f0f0f)|t<<2)&0x33333333)|t<<1)&0x55555555)<<1}function ou(e,t,r,i,n,a,o,s){return(n-o)*(t-s)-(e-o)*(a-s)>=0&&(e-o)*(i-s)-(r-o)*(t-s)>=0&&(r-o)*(a-s)-(n-o)*(i-s)>=0}function oc(e,t,r){return(t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y)}function oh(e,t){return e.x===t.x&&e.y===t.y}function od(e,t,r,i){let n=of(oc(e,t,r)),a=of(oc(e,t,i)),o=of(oc(r,i,e)),s=of(oc(r,i,t));return!!(n!==a&&o!==s||0===n&&op(e,r,t)||0===a&&op(e,i,t)||0===o&&op(r,e,i)||0===s&&op(r,t,i))}function op(e,t,r){return t.x<=Math.max(e.x,r.x)&&t.x>=Math.min(e.x,r.x)&&t.y<=Math.max(e.y,r.y)&&t.y>=Math.min(e.y,r.y)}function of(e){return e>0?1:e<0?-1:0}function om(e,t){return 0>oc(e.prev,e,e.next)?oc(e,t,e.next)>=0&&oc(e,e.prev,t)>=0:0>oc(e,t,e.prev)||0>oc(e,e.next,t)}function og(e,t){let r=new ox(e.i,e.x,e.y),i=new ox(t.i,t.x,t.y),n=e.next,a=t.prev;return e.next=t,t.prev=e,r.next=n,n.prev=r,i.next=r,r.prev=i,a.next=i,i.prev=a,i}function ov(e,t,r,i){let n=new ox(e,t,r);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function oy(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ox(e,t,r){this.i=e,this.x=t,this.y=r,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}let ob={area:function(e){let t=e.length,r=0;for(let i=t-1,n=0;n<t;i=n++)r+=e[i].x*e[n].y-e[n].x*e[i].y;return .5*r},isClockWise:function(e){return 0>ob.area(e)},triangulateShape:function(e,t){let r=[],i=[],n=[];ow(e),o_(r,e);let a=e.length;t.forEach(ow);for(let e=0;e<t.length;e++)i.push(a),a+=t[e].length,o_(r,t[e]);let o=on(r,i);for(let e=0;e<o.length;e+=3)n.push(o.slice(e,e+3));return n}};function ow(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function o_(e,t){for(let r=0;r<t.length;r++)e.push(t[r].x),e.push(t[r].y)}function oM(e){switch(e.tag){case"empty":return[];case"point":return[e.point];case"line":return[e.start,e.end];case"polyline":case"polygon":return e.points}}function oE(e){let t=new P;for(let r of e)t.add(r);return t.normalize()}function oS(e,t){let r=new P(1,0,0);Math.abs(r.dot(t))>.9&&r.set(0,1,0),r.addScaledVector(t,-r.dot(t)).normalize();let i=new P().crossVectors(t,r),n=e[0];return e.map(e=>{let t=e.clone().sub(n);return new I(t.dot(r),t.dot(i))})}function oT(e){return oS(e,oE(e))}function oL(e,t,r){let i="horizontal"===t?oT(e):null,n=[],a=r?e.length:e.length-1;for(let t=0;t<a;++t){let r=(t+1)%e.length;n.push(null!==i?i[t].distanceTo(i[r]):e[t].distanceTo(e[r]))}return n}function oA(e,t){if("horizontal"===t||e.length<3)return oT(e);let r=new tR().setFromCoplanarPoints(e[0],e[1],e[2]).normal;return!Number.isFinite(r.x)||.5>r.lengthSq()?oT(e):oS(e,r)}function oR(e,t,r){return Math.sign((t.y-e.y)*(r.x-t.x)-(t.x-e.x)*(r.y-t.y))}function oC(e,t){return"polyline"===e.tag&&(3===e.points.length||!function(e){let t=e.length;for(let r=0;r<t;++r){let i=e[r],n=e[(r+1)%t];for(let a=r+1;a<t;++a){let r=e[a],o=e[(a+1)%t];if(!(i.equals(r)||i.equals(o)||n.equals(r)||n.equals(o))&&oR(i,n,r)!==oR(i,n,o)&&oR(r,o,i)!==oR(r,o,n))return!0}}return!1}(oA(e.points,t)))}function oP(e,t){let r=oM(e),i="polygon"===e.tag,n=r.length>=2?oL(r,t,i):[];return{tag:e.tag,numPoints:r.length,lengthMeters:n.reduce((e,t)=>e+t,0),heightDifferenceMeters:r.length>=2&&!i?r[r.length-1].clone().sub(r[0]).dot(oE(r)):NaN,areaSquareMeters:i?Math.abs(ob.area(oA(r,t))):NaN,canClose:oC(e,t)}}function oN(e){return e<10?`${e.toFixed(2)} m`:e<1e3?`${e.toFixed(1)} m`:`${(e/1e3).toFixed(3)} km`}function oD(e){return`${e>=0?"+":"−"}${oN(Math.abs(e))}`}let oI=new Map([["KeyW",{right:0,forward:1}],["KeyS",{right:0,forward:-1}],["KeyA",{right:-1,forward:0}],["KeyD",{right:1,forward:0}]]);class ok{held=new Set;fast=!1;velocity={right:0,forward:0};lastTime=null;constructor(e){window.addEventListener("keydown",e=>{this.fast=e.shiftKey,!(e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||e.target instanceof HTMLTextAreaElement)&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&oI.has(e.code)&&(this.held.add(e.code),e.preventDefault())},{signal:e}),window.addEventListener("keyup",e=>{this.fast=e.shiftKey,this.held.delete(e.code),"Meta"===e.key&&this.held.clear()},{signal:e}),window.addEventListener("blur",()=>this.held.clear(),{signal:e})}stop(){this.velocity={right:0,forward:0},this.lastTime=null}step(e){let t=null!==this.lastTime?Math.min(.1,(e-this.lastTime)/1e3):0;this.lastTime=e;let r=0,i=0;for(let e of this.held){let t=oI.get(e);r+=t.right,i+=t.forward}let n=(this.fast?3:1)/Math.max(1,Math.hypot(r,i)),a=1-Math.exp(-t/.1);return(this.velocity.right+=(r*n-this.velocity.right)*a,this.velocity.forward+=(i*n-this.velocity.forward)*a,0===r&&0===i&&.01>Math.hypot(this.velocity.right,this.velocity.forward))?(this.velocity={right:0,forward:0},null):{right:this.velocity.right*t,forward:this.velocity.forward*t}}}class oO{camera;surface;unitsPerMeter;ground=null;groundSample=null;lastGroundSample=-1/0;lastSamplePosition=new P(1/0,0,0);pendingZoom=0;anchor=null;lastTime=null;constructor(e,t,r){this.camera=e,this.surface=t,this.unitsPerMeter=r}up(){return this.camera.up.clone().normalize()}height(e){let t=this.up(),r=this.ground??t.dot(e);return Math.max(10*this.unitsPerMeter,t.dot(this.camera.position)-r)}viewDistance(e){return 2.5*this.height(e)}sampleGround(e){let{position:t}=this.camera,r=this.up(),i=null!==this.groundSample&&r.dot(t)-this.groundSample<100*this.unitsPerMeter;if(e-this.lastGroundSample<(i?50:250)||t.equals(this.lastSamplePosition))return;this.lastGroundSample=e,this.lastSamplePosition.copy(t);let n=t.clone().addScaledVector(r,3*this.unitsPerMeter),a=this.surface.raycastAll(n,r.clone().negate());if(0===a.length)return;let o=a.reduce((e,t)=>t.geometricError<e.geometricError?t:e),s=r.dot(n)-o.distance;this.groundSample=s,this.ground=null!==this.ground?this.ground+.3*(s-this.ground):s}pointAt(e,t){let r=new nQ;this.camera.updateMatrixWorld(!0),r.setFromCamera(e,this.camera);let i=r.ray.direction.clone(),n=this.surface.raycastShown(r);if(null!==n)return{point:n,ray:i};let a=this.height(t),o=-i.dot(this.up());return{point:this.camera.position.clone().addScaledVector(i,o>.05?a/o:2.5*a),ray:i}}handleWheel(e,t,r){let i=e.deltaY*(1===e.deltaMode?33:1)*(e.ctrlKey?5:1),n=-(.002*R.clamp(i,-300,300));return n<0&&this.isAtMaxHeight(r)?(this.pendingZoom=0,!1):(this.pendingZoom=(this.pendingZoom*n<0?0:this.pendingZoom)+n,(null===this.anchor||this.anchor.cursor.distanceTo(t)>.02)&&(this.anchor={cursor:t.clone(),...this.pointAt(t,r)}),!0)}isAtMaxHeight(e){return this.height(e)>=5643*this.unitsPerMeter}stopZoom(){this.pendingZoom=0,this.anchor=null}step(e,t){let{target:r}=t,i=null!==this.lastTime?Math.min(.1,(e-this.lastTime)/1e3):0;if(this.lastTime=e,this.sampleGround(e),null===this.anchor)return!1;let n=.002>Math.abs(this.pendingZoom),a=n?this.pendingZoom:this.pendingZoom*(1-Math.exp(-i/.06));this.pendingZoom-=a;let{position:o}=this.camera,s=new P(0,0,-1).applyQuaternion(this.camera.quaternion),{point:l,ray:u}=this.anchor,c=25*this.unitsPerMeter,h=l.clone().sub(o),d=h.dot(u)>0,p=d?Math.max(c,h.length()):c,f=d&&h.length()>c?h.normalize():u,m=p*(1-Math.exp(-a)),g=this.up(),v=f.dot(g)*m,y=5700*this.unitsPerMeter-this.height(r);if(v>Math.max(0,y)&&(m*=Math.max(0,y)/v,this.pendingZoom=0),o.addScaledVector(f,m),a>0&&null!==this.groundSample){let e=this.groundSample+2*this.unitsPerMeter-g.dot(o);e>0&&e<2*c&&o.addScaledVector(g,e)}t.minDistance=0,t.maxDistance=1/0;let x=d?Math.max(c,o.distanceTo(l)):c;return r.copy(o).addScaledVector(s,x),n&&this.stopZoom(),!0}moveTargetToSurface(e){let{target:t}=e,{point:r}=this.pointAt(new I(0,0),t),{position:i}=this.camera,n=new P(0,0,-1).applyQuaternion(this.camera.quaternion),a=Math.max(25*this.unitsPerMeter,2*this.viewDistance(t)),o=R.clamp(i.distanceTo(r),8*this.unitsPerMeter,a),s=5700*this.unitsPerMeter/this.height(t);t.copy(i).addScaledVector(n,o),e.minDistance=5*this.unitsPerMeter,e.maxDistance=o*Math.max(1,s)}}class oF{element=document.createElement("div");onError=null;frame=document.createElement("div");photo=null;constructor(){this.element.className="colmap-review-remote-photo",this.element.append(this.frame),this.hide()}get active(){return null!==this.photo}get url(){return this.photo?.url}setPhoto(e){if(e?.url===this.photo?.url)return;for(let t of(this.photo=e,Array.from(this.frame.querySelectorAll("img"))))t.removeAttribute("src");if(this.frame.replaceChildren(),null===e)return;let t=0,r=r=>{let i=document.createElement("img");return i.alt="",i.draggable=!1,i.decoding="async",i.style.width=e.leftHalf?"200%":"100%",i.addEventListener("error",()=>{i.remove(),2==++t&&this.photo===e&&this.onError?.()}),i.src=r,this.frame.append(i),i},i=r(e.previewUrl),n=()=>{if(this.photo!==e)return;let t=r(e.url);t.style.visibility="hidden",t.addEventListener("load",()=>{t.style.visibility="",i.remove()})};e.sameServer?(i.addEventListener("load",n),i.addEventListener("error",n)):n()}hide(){this.element.style.visibility="hidden"}show(e,t,r,i,n){let a=new F().set(r.width/2,0,0,r.width/2,0,-r.height/2,0,r.height/2,0,0,0,0,0,0,0,1).multiply(t);a.elements[8]=0,a.elements[9]=0,a.elements[10]=1,a.elements[11]=0;let o=new eJ(e.width/2,e.height/2,0,1).applyMatrix4(a);if(!(o.w>0))return void this.hide();let s=a.elements.map((e,t)=>t>=8&&t<12?e:e/o.w),{style:l}=this.frame;l.width=`${e.width}px`,l.height=`${e.height}px`,l.transform=`matrix3d(${s.map(e=>e.toFixed(12)).join(",")})`,this.element.style.clipPath=`inset(0 ${(1-n)*100}% 0 0)`,this.element.style.opacity=String(i),this.element.style.visibility="visible"}}let oU={pointSize:2,minTrackLength:2,maxError:4,colorMode:"rgb",showFrusta:!0,showPanoCameras:!1,frustumSize:4,frustumLineOpacity:1,frustumPlaneOpacity:.6,photoOpacity:1,pointOpacity:.8,showResiduals:!0,showKeypoints:!1,showPhotoBorder:!0,fadeOccluded:!0,occlusionTolerance:.15,tilesNearClip:.25},oz={rgb:0,depth:1,observed:2},oB=Math.tan(60*Math.PI/180),oH=Math.tan(50*Math.PI/180),oG="#82adf2",oV="#4686ec",oW=`
  attribute vec3 pointColor;
  attribute float trackLength;
  attribute float pointError;
  attribute float observed;
  uniform float pointSize;
  uniform float minTrackLength;
  uniform float maxError;
  uniform int colorMode;
  uniform float referenceDepth;
  varying vec3 vColor;
  varying float vObserved;

  bool pointFilteredOut() {
    return (trackLength < minTrackLength) || (pointError > maxError);
  }

  vec3 depthColor(float depth) {
    float t = clamp(0.5 + 0.35 * log2(max(depth, 1e-9) / referenceDepth), 0.0, 1.0);
    return clamp(vec3(1.5 - abs(4.0 * t - 3.0), 1.5 - abs(4.0 * t - 2.0), 1.5 - abs(4.0 * t - 1.0)), 0.0, 1.0);
  }

  void setColor(float depth) {
    vObserved = observed;
    if (colorMode == 1) {
      vColor = depthColor(depth);
    } else if (colorMode == 2) {
      vColor = (observed > 0.5) ? vec3(0.1, 1.0, 0.2) : pointColor * 0.35;
    } else {
      vColor = pointColor;
    }
  }
`,oj=`
  ${oW}
  void main() {
    if (pointFilteredOut()) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    setColor(-mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = pointSize * ((observed > 0.5) ? 1.5 : 1.0);
  }
`,oq=`
  ${oW}
  uniform vec2 nearFar;
  varying float vFade;
  varying float vDepth01;
  #ifdef OCCLUSION_PASS
  uniform float occlusionPointSize;
  #else
  uniform sampler2D occlusionDepth;
  uniform bool fadeOccluded;
  uniform float occlusionLogTolerance;
  uniform float occludedOpacity;
  #endif

  void main() {
    vFade = 1.0;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float z = -mvPosition.z;
    if (pointFilteredOut() || (z < nearFar.x)) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    vec4 clip = projectionMatrix * mvPosition;
    vec2 ndc = clip.xy / clip.w;
    float depth01 = clamp((log(z) - log(nearFar.x)) / (log(nearFar.y) - log(nearFar.x)), 0.0, 1.0);
    vDepth01 = depth01;
    setColor(z);
    gl_Position = vec4(ndc, clamp(clip.z / clip.w, -1.0, 1.0), 1.0);
  #ifdef OCCLUSION_PASS
    if (observed < 0.5) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    gl_PointSize = occlusionPointSize;
  #else
    gl_PointSize = pointSize * ((observed > 0.5) ? 1.5 : 1.0);
    if (fadeOccluded && (observed < 0.5)) {
      vec4 packed = texture2D(occlusionDepth, ndc * 0.5 + 0.5);
      if (packed.a > 0.5) {
        float observedDepth01 = packed.r + packed.g / 255.0;
        if (depth01 > observedDepth01 + occlusionLogTolerance) {
          vFade = occludedOpacity;
        }
      }
    }
  #endif
  }
`,oX=`
  uniform float opacity;
  varying vec3 vColor;
  varying float vFade;
  varying float vDepth01;
  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    if (dot(c, c) > 0.25) {
      discard;
    }
  #ifdef OCCLUSION_PASS
    float high = floor(vDepth01 * 255.0) / 255.0;
    gl_FragColor = vec4(high, fract(vDepth01 * 255.0), 0.0, 1.0);
  #else
    gl_FragColor = vec4(vColor, opacity * vFade);
  #endif
  }
`,oY=`
  varying vec3 vLocal;
  void main() {
    vLocal = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,oZ=`
  uniform sampler2D photo;
  uniform float opacity;
  uniform mat3 camRotation;
  uniform vec3 camTranslation;
  uniform vec4 focalPrincipal; // fx, fy, cx, cy
  uniform bool fisheye;
  uniform vec4 radialNumerator;
  uniform vec3 radialDenominator;
  uniform vec2 tangential;
  uniform vec2 imageSize;
  varying vec3 vLocal;

  void main() {
    vec3 pCam = camRotation * vLocal + camTranslation;
    if (pCam.z <= 0.0) {
      discard;
    }
    vec2 xy = pCam.xy / pCam.z;
    if (fisheye) {
      float r = length(xy);
      if (r > 1e-9) {
        xy *= atan(r) / r;
      }
    }
    float r2 = dot(xy, xy);
    float r4 = r2 * r2;
    float r6 = r4 * r2;
    float factor =
      (1.0 + radialNumerator.x * r2 + radialNumerator.y * r4 + radialNumerator.z * r6 + radialNumerator.w * r4 * r4) /
      (1.0 + radialDenominator.x * r2 + radialDenominator.y * r4 + radialDenominator.z * r6);
    vec2 distorted = vec2(
      xy.x * factor + 2.0 * tangential.x * xy.x * xy.y + tangential.y * (r2 + 2.0 * xy.x * xy.x),
      xy.y * factor + 2.0 * tangential.y * xy.x * xy.y + tangential.x * (r2 + 2.0 * xy.y * xy.y)
    );
    vec2 uv = (focalPrincipal.xy * distorted + focalPrincipal.zw) / imageSize;
    if ((factor <= 0.0) || (uv.x < 0.0) || (uv.x > 1.0) || (uv.y < 0.0) || (uv.y > 1.0)) {
      discard;
    }
    vec3 color = texture2D(photo, vec2(uv.x, 1.0 - uv.y)).rgb;
    gl_FragColor = vec4(color, opacity);
  }
`,oK=`
  uniform float opacity;
  varying vec3 vColor;
  varying float vObserved;
  void main() {
    vec2 c = gl_PointCoord - vec2(0.5);
    if (dot(c, c) > 0.25) {
      discard;
    }
    gl_FragColor = vec4(vColor, opacity);
  }
`;function o$(){return{pointSize:{value:2},minTrackLength:{value:2},maxError:{value:4},colorMode:{value:0},referenceDepth:{value:1},opacity:{value:1}}}let oQ=[0,1,2,0,2,3];class oJ{onSelectImage=null;onEnterCameraView=null;onLeaveCameraView=null;onPhotoStatus=null;onTilesChange=null;onMeasureChange=null;measuring=!1;measureGeometry={tag:"empty"};distanceMode="euclidean";measureHover=null;tiles;tilesVisible=!0;tilesOpacity=1;tilesOccludePoints=!0;tilesScene=new ej;cameraViewCamera=new eX;photoTexture=null;photoDivider=null;photoBehindPoints=!1;obstructions=null;stage;canvas;photo;remotePhoto=new oF;overlay;renderer;scene=new ej;overviewCamera=new eX(60,1,.01,1e3);controls;keyboardNavigation=null;sharedWheel=null;mapNavigation=null;overviewUniforms=o$();cameraUniforms;overviewMaterial;cameraMaterial;occlusionMaterial;occlusionTarget=new e0(1,1,{minFilter:1003,magFilter:1003,format:1023,type:1009,depthBuffer:!0});points=null;observedAttribute=null;frusta=null;frustumPlanes=null;selectedFrustum=null;frustumColors={lines:[],planes:[]};pickable=null;frustumRays=null;frustumGrowth=null;frustumScale={value:1};prepared=null;camerasById=new Map;selectedIndex=null;previouslyObserved=[];residuals=null;mode="overview";thumbnails=null;thumbnailPlanes=null;settings={...oU};initialView=null;sceneRadius=1;look={yaw:0,pitch:0,roll:0,zoom:1,imageIndex:null};needsRender=!0;animationFrame=0;resizeObserver;abort=new AbortController;pointerDown=null;touches=new Map;lastTap=null;lastPick=null;lastLookWheelAt=-1/0;modeChangedAt=0;lastHoverPickTime=0;centerAnimation=null;compassFrame=null;compass;compassNeedle;compassHeadingDeg=null;compassRotateAnimation=null;contextMenu;contextMenuPoint=null;transition=null;transitionCamera=new eX;lastView={matrix:new F,projection:new F,valid:!1};lastViewMode="overview";photoWorldScene=new ej;photoUniforms={photo:{value:null},opacity:{value:1},camRotation:{value:new eS},camTranslation:{value:new P},focalPrincipal:{value:new eJ(1,1,0,0)},fisheye:{value:!1},radialNumerator:{value:new eJ},radialDenominator:{value:new P},tangential:{value:new I},imageSize:{value:new I(1,1)}};photoWorldMaterial=new e8({uniforms:this.photoUniforms,vertexShader:oY,fragmentShader:oZ,transparent:!0,depthTest:!1,depthWrite:!1,side:2});photoWorldMesh=new rE(new ro,this.photoWorldMaterial);constructor(e){this.stage=document.createElement("div"),this.stage.className="colmap-review-stage",this.photo=document.createElement("img"),this.photo.decoding="async",this.canvas=document.createElement("canvas"),this.canvas.className="colmap-review-canvas",this.overlay=document.createElement("canvas"),this.overlay.className="colmap-review-overlay",this.contextMenu=document.createElement("div"),this.contextMenu.className="colmap-review-context-menu",this.contextMenu.hidden=!0,this.compass=document.createElement("div"),this.compass.className="colmap-review-compass",this.compass.title="Click to face north",this.compassNeedle=document.createElement("div"),this.compassNeedle.className="colmap-review-compass-needle",this.compassNeedle.innerHTML='<svg viewBox="0 0 100 100" width="100%" height="100%"><polygon class="colmap-review-compass-north" points="50,6 60,50 50,42 40,50" /><polygon class="colmap-review-compass-south" points="50,94 60,50 50,58 40,50" /></svg>';const t=document.createElement("div");t.className="colmap-review-compass-label",this.compass.append(this.compassNeedle,t),this.compass.addEventListener("click",e=>{e.stopPropagation(),this.faceCompassNorth()}),this.stage.append(this.canvas,this.remotePhoto.element,this.overlay,this.contextMenu,this.compass),this.remotePhoto.onError=()=>this.onPhotoStatus?.("The photo could not be loaded"),e.append(this.stage),this.tiles=new oi(()=>{this.requestRender(),this.onTilesChange?.()}),this.tilesScene.add(this.tiles.group),this.cameraViewCamera.matrixAutoUpdate=!1,this.transitionCamera.matrixAutoUpdate=!1;const r=this.photoWorldMesh.geometry;r.setAttribute("position",new t$(new Float32Array(12),3)),r.setIndex([0,1,2,0,2,3]),this.photoWorldMesh.frustumCulled=!1,this.photoWorldScene.add(this.photoWorldMesh),this.renderer=new nA({canvas:this.canvas,antialias:!0,alpha:!0}),this.renderer.setPixelRatio(window.devicePixelRatio),this.renderer.setClearColor(0,0),this.renderer.autoClear=!1,this.overviewMaterial=new e8({uniforms:this.overviewUniforms,vertexShader:oj,fragmentShader:oK,transparent:!1}),this.cameraUniforms={...o$(),nearFar:{value:new I(.01,1e3)},occlusionPointSize:{value:4},occlusionDepth:{value:this.occlusionTarget.texture},fadeOccluded:{value:!0},occlusionLogTolerance:{value:0},occludedOpacity:{value:.08}},this.cameraMaterial=new e8({uniforms:this.cameraUniforms,vertexShader:oq,fragmentShader:oX,transparent:!0}),this.occlusionMaterial=new e8({uniforms:this.cameraUniforms,vertexShader:oq,fragmentShader:oX,defines:{OCCLUSION_PASS:""},transparent:!1}),this.controls=this.createControls();const i=this.abort.signal;this.canvas.addEventListener("pointerdown",e=>this.handlePointerDown(e),{signal:i}),this.canvas.addEventListener("pointermove",e=>this.handlePointerMove(e),{signal:i}),this.canvas.addEventListener("pointerup",e=>this.handlePointerUp(e),{signal:i}),this.canvas.addEventListener("pointercancel",e=>{this.touches.delete(e.pointerId),this.pointerDown=null},{signal:i}),this.canvas.addEventListener("dblclick",e=>this.handleDoubleClick(e),{signal:i}),this.canvas.addEventListener("wheel",e=>this.handleWheel(e),{signal:i,passive:!1,capture:!0}),this.canvas.addEventListener("pointerdown",()=>{null!==this.mapNavigation&&"overview"===this.mode&&null===this.transition&&(this.mapNavigation.stopZoom(),this.mapNavigation.moveTargetToSurface(this.controls),this.controls.update())},{signal:i,capture:!0}),document.addEventListener("pointerdown",e=>{this.contextMenu.hidden||e.target instanceof Node&&this.contextMenu.contains(e.target)||this.hideContextMenu()},{signal:i,capture:!0}),document.addEventListener("wheel",()=>this.hideContextMenu(),{signal:i,capture:!0,passive:!0}),document.addEventListener("keydown",e=>{"Escape"!==e.key||this.contextMenu.hidden||(e.stopPropagation(),this.hideContextMenu())},{signal:i,capture:!0}),this.photo.addEventListener("load",()=>{this.updatePhotoTexture(),this.checkPhoto(),this.requestRender()},{signal:i}),this.photo.addEventListener("error",()=>{null!==this.photo.getAttribute("src")&&this.onPhotoStatus?.("Failed to load the photo (unsupported format?)")},{signal:i}),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.stage),this.resize(),this.loop()}createControls(){let e=new n2(this.overviewCamera,this.canvas);return e.enableDamping=!1,this.configureControls(e),e.addEventListener("change",()=>this.requestRender()),e}dispose(){cancelAnimationFrame(this.animationFrame),this.abort.abort(),this.resizeObserver.disconnect(),this.controls.dispose(),this.clearSceneObjects(),this.disposeThumbnails(),this.overviewMaterial.dispose(),this.cameraMaterial.dispose(),this.occlusionMaterial.dispose(),this.occlusionTarget.dispose(),this.photoTexture?.dispose(),this.photoWorldMaterial.dispose(),this.photoWorldMesh.geometry.dispose(),this.renderer.dispose(),this.tiles.dispose(),this.stage.remove()}setTilesDisplay(e,t,r){this.tilesVisible=e,this.tilesOpacity=t,this.tilesOccludePoints=r,this.tiles.setOpacity(t),this.requestRender()}updatePhotoTexture(){if(this.photoTexture?.dispose(),this.photoTexture=null,null===this.photo.getAttribute("src")||!this.photo.complete||0===this.photo.naturalWidth)return;let e=this.renderer.capabilities.maxTextureSize,t=this.photo,r=Math.max(this.photo.naturalWidth,this.photo.naturalHeight);if(r>e){let i=e/r,n=document.createElement("canvas");n.width=Math.floor(this.photo.naturalWidth*i),n.height=Math.floor(this.photo.naturalHeight*i),n.getContext("2d").drawImage(this.photo,0,0,n.width,n.height),t=n}let i=new e$(t);i.generateMipmaps=!1,i.minFilter=1006,i.magFilter=1006,i.needsUpdate=!0,this.photoTexture=i}clearSceneObjects(){null!==this.points&&(this.scene.remove(this.points),this.points.geometry.dispose()),this.removeFrusta(),this.removeSelectedFrustum(),this.points=null,this.observedAttribute=null}removeObject(e){this.scene.remove(e),e.traverse(e=>{void 0!==e.geometry&&e.geometry.dispose(),void 0!==e.material&&e.material.dispose()})}removeFrusta(){null!==this.frusta&&(this.removeObject(this.frusta),this.frusta=null),null!==this.frustumPlanes&&(this.removeObject(this.frustumPlanes),this.frustumPlanes=null),null!==this.thumbnailPlanes&&(this.removeObject(this.thumbnailPlanes),this.thumbnailPlanes=null)}removeSelectedFrustum(){null!==this.selectedFrustum&&(this.removeObject(this.selectedFrustum),this.selectedFrustum=null)}setReconstruction(e,t=null,r=!1){this.clearSceneObjects(),this.prepared=e,this.initialView=t,this.disposeThumbnails(),this.lastPick=null,this.pickable=null,this.selectedIndex=null,this.previouslyObserved=[],this.residuals=null,this.camerasById=new Map(e.reconstruction.cameras.map(e=>[e.id,e]));let{points:i}=e.reconstruction,n=this.createPointsGeometry(e);this.points=new nI(n,this.overviewMaterial),this.points.frustumCulled=!1,this.scene.add(this.points);let a=i.count>0?n.boundingSphere?.radius??1:e.reconstruction.images.reduce((e,t,r)=>Math.max(e,this.localCenter(r).length()),0);(this.sceneRadius=Math.max(a,10*e.typicalCameraSpacing,1e-6),this.overviewUniforms.referenceDepth.value=this.sceneRadius/2,this.computeFrustumRays(),this.frustumColors={lines:e.reconstruction.images.map(()=>"#cc1a00"),planes:e.reconstruction.images.map(()=>"#ff1a00")},this.rebuildFrusta(),r)?this.requestRender():(this.overviewCamera.up.set(...t?.up??e.up).normalize(),this.controls.dispose(),this.controls=this.createControls(),this.resetView())}replacePoints(e){null!==this.points&&(this.prepared=e,this.points.geometry.dispose(),this.points.geometry=this.createPointsGeometry(e),this.previouslyObserved=[],this.updateObserved(),this.computeResiduals(),this.requestRender())}createPointsGeometry(e){let{points:t}=e.reconstruction,r=new ro;return r.setAttribute("position",new t$(e.localPositions,3)),r.setAttribute("pointColor",new t$(t.colors,3,!0)),r.setAttribute("trackLength",new t$(e.trackLengths,1)),r.setAttribute("pointError",new t$(t.errors,1)),this.observedAttribute=new t$(new Uint8Array(t.count),1,!0),this.observedAttribute.setUsage(35048),r.setAttribute("observed",this.observedAttribute),r.computeBoundingSphere(),r}setSettings(e){let t=e.frustumSize!==this.settings.frustumSize||e.frustumLineOpacity!==this.settings.frustumLineOpacity||e.frustumPlaneOpacity!==this.settings.frustumPlaneOpacity||e.showFrusta!==this.settings.showFrusta||e.showPanoCameras!==this.settings.showPanoCameras;this.settings={...e},t&&this.rebuildFrusta(),this.requestRender()}setPickable(e){this.pickable=e,this.rebuildFrusta(),this.requestRender()}frustumHidden(e){return!this.settings.showPanoCameras&&null!==this.pickable&&!1===this.pickable[e]}setFrustumColors(e){this.frustumColors=e,this.updateFrustumColors(),this.requestRender()}setMode(e){e!==this.mode&&(this.mode=e,this.modeChangedAt=performance.now(),this.look.imageIndex=null,this.pointerDown=null,this.touches.clear(),this.lastTap=null,this.hideContextMenu(),this.canvas.style.cursor=this.measuring?"crosshair":"",this.stage.classList.toggle("colmap-review-stage-camera","camera"===e),this.startTransition(e,1e3,[.65,.95]),this.requestRender())}startTransition(e,t,r){let i=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;this.transition=this.lastView.valid&&null!==this.prepared&&!i?{to:e,startTime:null,durationMs:t,photoFadeIn:r,showFrusta:"camera"!==this.lastViewMode,fromMatrix:this.lastView.matrix.clone(),fromProjection:this.lastView.projection.clone()}:null,this.controls.enabled="overview"===this.mode&&null===this.transition}endTransition(){this.transition=null,this.controls.enabled="overview"===this.mode}setSelectedImage(e,t){if(null===this.prepared)return;e!==this.selectedIndex&&(this.selectedIndex=e,"camera"===this.mode&&null!==e&&this.transition?.startTime!==null&&this.startTransition("camera",500,[.5,.9]),this.updateObserved(),this.computeResiduals(),this.updateSelectedFrustum(),this.updateFrustumColors(),null!==e&&this.centerOverviewOn(this.localCenter(e)));let r="string"==typeof t?null:t,i="string"==typeof t?t:null;this.remotePhoto.setPhoto(r),null!==r?(this.photo.removeAttribute("src"),this.updatePhotoTexture(),this.onPhotoStatus?.(null)):null===i?(this.photo.removeAttribute("src"),this.updatePhotoTexture(),this.onPhotoStatus?.(null===e?null:"Photo not found in the opened folders")):this.photo.getAttribute("src")!==i&&(this.onPhotoStatus?.(null),this.photoTexture?.dispose(),this.photoTexture=null,this.photo.src=i),this.requestRender()}overviewView(){if(null===this.prepared)return null;let e=new P(...this.prepared.origin);return{position:this.overviewCamera.position.clone().add(e).toArray(),target:this.controls.target.clone().add(e).toArray(),up:this.overviewCamera.up.toArray(),fov:this.overviewCamera.fov}}imageToStepFrom(){if(null===this.prepared)return null;let e=this.overviewCamera;e.updateMatrixWorld(!0);let t=new rR().setFromProjectionMatrix(new F().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));if(null!==this.selectedIndex&&("camera"===this.mode||t.containsPoint(this.localCenter(this.selectedIndex))))return{index:this.selectedIndex,isSelected:!0};let r=null,i=1/0;return this.prepared.reconstruction.images.forEach((t,n)=>{if(this.frustumHidden(n))return;let a=this.localCenter(n).applyMatrix4(e.matrixWorldInverse),o=Math.hypot(a.x,a.y)+(a.z<0?-.2*a.z:10*a.z);o<i&&(i=o,r=n)}),null!==r?{index:r,isSelected:!1}:null}resetView(){let e=this.prepared;if(null===e)return;if("camera"===this.mode)return void this.realignCameraView();if(this.centerAnimation=null,this.overviewCamera.near=1e-4*this.sceneRadius,this.overviewCamera.far=100*this.sceneRadius,null!==this.initialView){let{position:t,target:r,fov:i}=this.initialView,n=new P(...e.origin);this.overviewCamera.fov=i,this.overviewCamera.updateProjectionMatrix(),this.overviewCamera.position.set(...t).sub(n),this.controls.target.set(...r).sub(n),null!==this.sharedWheel&&(this.controls.maxDistance=3*this.overviewCamera.position.distanceTo(this.controls.target)),this.controls.update(),this.requestRender();return}let t=new P(...e.up),r=new P(1,0,0);Math.abs(r.dot(t))>.9&&r.set(0,1,0),r.addScaledVector(t,-r.dot(t)).normalize();let i=1.2*this.sceneRadius;this.overviewCamera.position.copy(r.multiplyScalar(i)).addScaledVector(t,.8*i),this.overviewCamera.fov=60,this.overviewCamera.updateProjectionMatrix(),this.controls.target.set(0,0,0),this.controls.update(),this.requestRender()}centerOverviewOn(e,t){let r=this.overviewCamera.position.distanceTo(this.controls.target);this.centerAnimation={from:this.controls.target.clone(),to:e.clone(),fromDistance:r,toDistance:t??r,startTime:performance.now(),keepPosition:!1,orbit:null},this.requestRender()}setRotationCenter(e){1e-6>e.distanceTo(this.overviewCamera.position)||(this.centerAnimation={from:this.controls.target.clone(),to:e.clone(),fromDistance:0,toDistance:0,startTime:performance.now(),keepPosition:!0,orbit:null},this.requestRender())}orbitOverview(e,t){this.centerAnimation={from:this.controls.target.clone(),to:this.controls.target.clone(),fromDistance:0,toDistance:0,startTime:performance.now(),keepPosition:!0,orbit:{axis:e.clone(),angle:t,fromPosition:this.overviewCamera.position.clone()}},this.requestRender()}stepCenterAnimation(){let e=this.centerAnimation;if(null===e)return;let t=Math.min(1,(performance.now()-e.startTime)/300),r=t*(2-t);if(null!==e.orbit){let t=e.orbit.fromPosition.clone().sub(e.from);t.applyAxisAngle(e.orbit.axis,e.orbit.angle*r),this.overviewCamera.position.copy(e.from).add(t)}else if(e.keepPosition)this.controls.target.copy(e.from).lerp(e.to,r);else{let t=this.overviewCamera.position.clone().sub(this.controls.target).normalize(),i=e.fromDistance+(e.toDistance-e.fromDistance)*r;this.controls.target.copy(e.from).lerp(e.to,r),this.overviewCamera.position.copy(this.controls.target).addScaledVector(t,i)}this.controls.update(),t>=1&&(this.centerAnimation=null),this.requestRender()}focusSelected(){let e=this.prepared,t=this.selectedIndex;if(null===e||null===t)return;let r=Math.max(10*this.settings.frustumSize,3*e.typicalCameraSpacing);this.centerOverviewOn(this.localCenter(t),Number.isFinite(r)&&r>0?r:void 0)}localCenter(e){let t=this.prepared,r=w(t.reconstruction.images[e].camFromWorld);return new P(r[0]-t.origin[0],r[1]-t.origin[1],r[2]-t.origin[2])}computeFrustumRays(){let{images:e}=this.prepared.reconstruction,t=new Float32Array(3*e.length),r=new Float32Array(12*e.length);e.forEach((e,i)=>{let n=this.camerasById.get(e.cameraId),a=$(n);this.localCenter(i).toArray(t,3*i),[[0,0],[n.width,0],[n.width,n.height],[0,n.height]].forEach(([t,n],o)=>{let s=R.clamp((t-a.cx)/a.fx,-2,2),l=R.clamp((n-a.cy)/a.fy,-2,2);r.set(_(e.camFromWorld,[s,l,1]),12*i+3*o)})}),this.frustumRays={centers:t,directions:r}}frustumPoints(e,t){let{centers:r,directions:i}=this.frustumRays,n=new P().fromArray(r,3*e),a=[0,1,2,3].map(r=>new P().fromArray(i,12*e+3*r).multiplyScalar(t).add(n));return{center:n,corners:a}}writeFrustum(e,t,r,i,n){let{centers:a,directions:o}=this.frustumRays,s=(e,t,r)=>{for(let s=0;s<3;++s){let l=null!==r?o[12*i+3*r+s]:0;e[t+s]=a[3*i+s]+l*n}};for(let t=0;t<4;++t){let i=48*r+12*t;s(e,i,null),s(e,i+3,t),s(e,i+6,t),s(e,i+9,(t+1)%4)}oQ.forEach((e,i)=>s(t,18*r+3*i,e))}setFrustumGrowth(e){this.frustumGrowth=e,this.requestRender()}updateFrustumScale(){let e=2*this.overviewDistance()*Math.tan(this.overviewCamera.fov*Math.PI/360);this.frustumScale.value=null!==this.frustumGrowth?this.frustumGrowth(e):1}setFrustumCenters(e,t,r){let{centers:i}=this.frustumRays,n=new Float32Array(t.length*r*3);for(let e=0;e<t.length;++e){let a=i.subarray(3*t[e],3*t[e]+3);for(let t=0;t<r;++t)n.set(a,(e*r+t)*3)}e.setAttribute("frustumCenter",new t$(n,3))}withFrustumScale(e){return e.onBeforeCompile=e=>{e.uniforms.frustumScale=this.frustumScale,e.vertexShader=`attribute vec3 frustumCenter;
uniform float frustumScale;
${e.vertexShader}`.replace("#include <begin_vertex>","vec3 transformed = frustumCenter + (position - frustumCenter) * frustumScale;")},e}static planeMaterial(e){return new tY({transparent:!0,opacity:.6,side:2,depthWrite:!1,...e})}rebuildFrusta(){let e=this.prepared;if(this.removeFrusta(),null===e||!this.settings.showFrusta)return void this.updateSelectedFrustum();let t=e.reconstruction.images.length,r=new Float32Array(48*t),i=new Float32Array(18*t);for(let e=0;e<t;++e)this.writeFrustum(r,i,e,e,this.frustumHidden(e)?0:this.settings.frustumSize);let n=new ro;n.setAttribute("position",new t$(r,3)),n.setAttribute("color",new t6(new Float32Array(r.length),3));let a=Uint32Array.from({length:t},(e,t)=>t);if(this.setFrustumCenters(n,a,16),this.frusta=new nj(n,this.withFrustumScale(new nO({vertexColors:!0,...this.settings.frustumLineOpacity<1?{transparent:!0,opacity:this.settings.frustumLineOpacity,depthWrite:!1}:{}}))),this.frusta.frustumCulled=!1,this.scene.add(this.frusta),null!==this.thumbnails)this.thumbnailPlanes=this.buildThumbnailPlanes(this.thumbnails,i),this.scene.add(this.thumbnailPlanes);else{let e=new ro;e.setAttribute("position",new t$(i,3)),e.setAttribute("color",new t6(new Float32Array(i.length),3)),this.setFrustumCenters(e,a,6),this.frustumPlanes=new rE(e,this.withFrustumScale(oJ.planeMaterial({vertexColors:!0,opacity:this.settings.frustumPlaneOpacity}))),this.frustumPlanes.frustumCulled=!1,this.frustumPlanes.renderOrder=1,this.scene.add(this.frustumPlanes)}this.updateFrustumColors(),this.updateSelectedFrustum()}setThumbnails(e){if(this.disposeThumbnails(),null!==e){let t={sheets:e,textures:e.urls.map(()=>null)};this.thumbnails=t,e.urls.forEach((e,r)=>{new n$().load(e,e=>{this.thumbnails!==t?e.dispose():(e.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),t.textures[r]=e,this.rebuildFrusta(),this.requestRender())})})}this.rebuildFrusta(),this.requestRender()}disposeThumbnails(){for(let e of this.thumbnails?.textures??[])e?.dispose();this.thumbnails=null}buildThumbnailPlanes({sheets:e,textures:t},r){let{cellsPerSide:i,cells:n}=e,a=i*i,o=t.map(()=>[]),s=t.map(()=>[]);n.forEach((e,t)=>{if(null===e)return;let n=Math.floor(e/a),l=e%i,u=Math.floor(e%a/i);for(let e=18*t;e<(t+1)*18;++e)o[n].push(r[e]);let c=[[0,0],[1,0],[1,1],[0,1]];for(let e of oQ){let[t,r]=c[e];s[n].push((l+t)/i,1-(u+r)/i)}});let l=new nE;return t.forEach((e,t)=>{let r=new ro;r.setAttribute("position",new t6(o[t],3)),r.setAttribute("uv",new t6(s[t],2));let i=new rE(r,new tY({map:e,color:null!==e?0xffffff:5593439,side:2}));i.frustumCulled=!1,l.add(i)}),l}static fillColors(e,t,r){let i=e.array,n=new tX;for(let e=0;e<t.length;++e){n.set(t[e]);for(let t=0;t<r;++t){let a=(e*r+t)*3;i[a]=n.r,i[a+1]=n.g,i[a+2]=n.b}}e.needsUpdate=!0}updateFrustumColors(){null!==this.frusta&&oJ.fillColors(this.frusta.geometry.getAttribute("color"),this.frustumColors.lines,16),null!==this.frustumPlanes&&oJ.fillColors(this.frustumPlanes.geometry.getAttribute("color"),this.frustumColors.planes,6)}updateSelectedFrustum(){if(this.removeSelectedFrustum(),null===this.prepared||null===this.selectedIndex)return;let e=new Float32Array(48),t=new Float32Array(18);this.writeFrustum(e,t,0,this.selectedIndex,this.selectedFrustumSize());let r=new ro;r.setAttribute("position",new t$(e,3));let i=new ro;i.setAttribute("position",new t$(t,3)),this.setFrustumCenters(r,[this.selectedIndex],16),this.setFrustumCenters(i,[this.selectedIndex],6);let n=new nj(r,this.withFrustumScale(new nO({color:this.frustumColors.selected??0xcc00cc}))),a=new rE(i,this.withFrustumScale(oJ.planeMaterial({color:this.frustumColors.selected??0xff00ff})));n.frustumCulled=!1,a.frustumCulled=!1,n.renderOrder=2,a.renderOrder=2,this.selectedFrustum=new nE,this.selectedFrustum.add(n),null===this.thumbnails&&this.selectedFrustum.add(a),this.scene.add(this.selectedFrustum)}selectedFrustumSize(){return this.settings.frustumSize*(null!==this.thumbnails?1:1.5)}updateObserved(){let e=this.observedAttribute,t=this.prepared;if(null===e||null===t)return;let r=e.array;for(let e of this.previouslyObserved)r[e]=0;if(this.previouslyObserved=[],null!==this.selectedIndex){let e=t.reconstruction.images[this.selectedIndex].points2DPointIndex;for(let t=0;t<e.length;++t){let i=e[t];i>=0&&(r[i]=255,this.previouslyObserved.push(i))}}e.needsUpdate=!0}computeResiduals(){let e=this.prepared;if(null===e||null===this.selectedIndex){this.residuals=null;return}let t=e.reconstruction.images[this.selectedIndex],r=this.camerasById.get(t.cameraId),i=b(t.camFromWorld.rotation),n=t.camFromWorld.translation,a=e.reconstruction.points.xyz,o=[],s=[],l=t.points2DPointIndex;for(let e=0;e<l.length;++e){let u=t.points2DXy[2*e],c=t.points2DXy[2*e+1];if(!Number.isFinite(u)||!Number.isFinite(c))continue;let h=l[e];if(h<0){s.push(u,c);continue}let d=a[3*h],p=a[3*h+1],f=a[3*h+2],m=Y(r,[i[0]*d+i[1]*p+i[2]*f+n[0],i[3]*d+i[4]*p+i[5]*f+n[1],i[6]*d+i[7]*p+i[8]*f+n[2]]);null!==m&&o.push(u,c,m[0],m[1],Math.hypot(m[0]-u,m[1]-c))}let u=$(r),c=(e,t,r)=>{let i=new Float64Array(e.length/t*r);for(let n=0,a=0;n<e.length;n+=t)for(let t=0;t<r;t+=2,a+=2){let r=K(u,e[n+t],e[n+t+1]);i[a]=null!==r?r[0]:NaN,i[a+1]=null!==r?r[1]:NaN}return i};this.residuals={triangulated:Float64Array.from(o),untriangulated:Float64Array.from(s),triangulatedRays:c(o,5,4),untriangulatedRays:c(s,2,2)}}checkPhoto(){let e=this.prepared;if(null===e||null===this.selectedIndex)return;let t=this.camerasById.get(e.reconstruction.images[this.selectedIndex].cameraId),r=this.photo.naturalWidth,i=this.photo.naturalHeight;if(r===t.width&&i===t.height)return void this.onPhotoStatus?.(null);let n=r/i,a=t.width/t.height;Math.abs(n-1/a)<.5*Math.abs(n-a)?this.onPhotoStatus?.(`Photo is ${r}x${i} but the camera is ${t.width}x${t.height}: orientation mismatch, overlay is invalid`):this.onPhotoStatus?.(`Photo is ${r}x${i}, camera is ${t.width}x${t.height}; photo is stretched to camera size`)}selectedCamera(){let e=this.prepared;return null===e||null===this.selectedIndex?null:this.camerasById.get(e.reconstruction.images[this.selectedIndex].cameraId)??null}imageToStage(){let e=this.selectedCamera();if(null===e)return null;let t=this.stage.clientWidth,r=this.stage.clientHeight,i=.98*Math.min(t/e.width,r/e.height);return{offsetX:(t-e.width*i)/2,offsetY:(r-e.height*i)/2,scale:i}}resize(){let e=Math.max(1,this.stage.clientWidth),t=Math.max(1,this.stage.clientHeight);this.renderer.setSize(e,t,!1),this.overviewCamera.aspect=e/t,this.overviewCamera.updateProjectionMatrix();let r=window.devicePixelRatio;this.overlay.width=Math.round(e*r),this.overlay.height=Math.round(t*r),this.occlusionTarget.setSize(Math.max(1,Math.ceil(e*r/4)),Math.max(1,Math.ceil(t*r/4))),this.requestRender()}requestRender(){this.needsRender=!0}enableKeyboardNavigation(){this.keyboardNavigation??=new ok(this.abort.signal)}shareWheelWithPage(e){let t={isActive:!1};this.sharedWheel=t;let{signal:r}=this.abort;document.addEventListener("pointerdown",()=>{t.isActive=!0},{signal:r,capture:!0}),document.documentElement.addEventListener("pointerleave",e=>{"mouse"===e.pointerType&&(t.isActive=!1,i=null)},{signal:r});let i=null;"move"===e&&(document.addEventListener("pointermove",e=>{"mouse"===e.pointerType&&(i??={x:e.screenX,y:e.screenY},Math.hypot(e.screenX-i.x,e.screenY-i.y)>12&&(t.isActive=!0))},{signal:r,capture:!0}),document.addEventListener("wheel",e=>{t.isActive||(i={x:e.screenX,y:e.screenY})},{signal:r,capture:!0,passive:!0}))}isWheelForPage(e){if(null===this.sharedWheel)return!1;let t="overview"===this.mode&&null===this.transition&&e.deltaY>0&&this.overviewCamera.position.distanceTo(this.controls.target)>=.99*this.controls.maxDistance;return!this.sharedWheel.isActive||t}setMapNavigation(e){this.mapNavigation=null!==e?new oO(this.overviewCamera,this.tiles,e):null,this.configureControls(this.controls),this.requestRender()}configureControls(e){e.screenSpacePanning=null===this.mapNavigation,e.maxPolarAngle=null!==this.mapNavigation?.495*Math.PI:Math.PI}overviewDistance(){return this.mapNavigation?.viewDistance(this.controls.target)??this.overviewCamera.position.distanceTo(this.controls.target)}stepMapNavigation(){if(null!==this.mapNavigation&&null!==this.prepared){if("overview"!==this.mode||null!==this.transition)return void this.mapNavigation.stopZoom();this.mapNavigation.step(performance.now(),this.controls)&&(this.controls.update(),this.requestRender())}}stepKeyboardNavigation(){if(null===this.keyboardNavigation)return;if("overview"!==this.mode||null!==this.transition||null===this.prepared)return void this.keyboardNavigation.stop();let e=this.keyboardNavigation.step(performance.now());if(null===e)return;this.centerAnimation=null;let t=this.overviewCamera,r=t.up.clone().normalize(),i=new P(1,0,0).applyQuaternion(t.quaternion);i.addScaledVector(r,-i.dot(r)).normalize();let n=r.clone().cross(i),a=.6*this.overviewDistance(),o=i.multiplyScalar(e.right*a).addScaledVector(n,e.forward*a);t.position.add(o),this.controls.target.add(o),this.controls.update(),this.requestRender()}loop(){this.animationFrame=requestAnimationFrame(()=>this.loop()),this.stepCenterAnimation(),this.stepMapNavigation(),this.stepKeyboardNavigation(),this.needsRender&&(this.needsRender=!1,this.render())}render(){let e=window.devicePixelRatio,t=this.overlay.getContext("2d");t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,this.overlay.width,this.overlay.height);let r=this.measuring||"camera"===this.mode&&null===this.transition;for(let t of(this.overlay.style.visibility=r?"visible":"hidden",[this.overviewUniforms,this.cameraUniforms]))t.pointSize.value=this.settings.pointSize*e,t.minTrackLength.value=this.settings.minTrackLength,t.maxError.value=this.settings.maxError,t.colorMode.value=oz[this.settings.colorMode];if(this.remotePhoto.hide(),this.renderer.setRenderTarget(null),this.renderer.clear(!0,!0,!0),null!==this.transition&&this.renderTransition(this.transition)){this.drawMeasurement(t,e,this.transitionCamera),this.updateCompass();return}let i="camera"===this.mode?this.imageToStage():null;"camera"===this.mode&&null!==i&&null!==this.points?(this.renderCameraMode(i,t,e),this.drawMeasurement(t,e,this.cameraViewCamera)):(this.overviewCamera.updateMatrixWorld(!0),this.recordView(this.overviewCamera.matrixWorld,this.overviewCamera.projectionMatrix,"overview"),this.updateFrustumScale(),this.renderPerspective(this.overviewCamera,0),this.drawMeasurement(t,e,this.overviewCamera)),this.updateCompass()}setMeasuring(e){this.measuring=e,this.measureHover=null,this.canvas.style.cursor=e?"crosshair":"",this.notifyMeasure()}setMeasureDistanceMode(e){this.distanceMode=e,this.notifyMeasure()}measureUndo(){this.measureGeometry=function(e){switch(e.tag){case"empty":return e;case"point":return{tag:"empty"};case"line":return{tag:"point",point:e.start};case"polyline":return e.points.length>3?{tag:"polyline",points:e.points.slice(0,-1)}:{tag:"line",start:e.points[0],end:e.points[1]};case"polygon":return{tag:"polyline",points:e.points}}}(this.measureGeometry),this.notifyMeasure()}measureClear(){this.measureGeometry={tag:"empty"},this.notifyMeasure()}notifyMeasure(){this.onMeasureChange?.(oP(this.measureGeometry,this.distanceMode)),this.requestRender()}shownCamera(){return null!==this.transition?this.transitionCamera:"camera"===this.mode&&null!==this.selectedIndex?this.cameraViewCamera:this.overviewCamera}setCompassFrame(e){this.compassFrame=e,this.compass.classList.toggle("colmap-review-compass-fallback",null===e||!e.geographic),this.compass.title=null!==e&&e.geographic?"Click to face north":"No geo-registration: the needle follows the model's own +X axis. Click to face it.",this.requestRender()}effectiveCompassFrame(){if(null!==this.compassFrame)return this.compassFrame;let e=this.prepared;if(null===e)return null;let t=new P(...e.up),r=new P(1,0,0);Math.abs(r.dot(t))>.9&&r.set(0,1,0);let i=r.clone().addScaledVector(t,-r.dot(t)).normalize();return{north:[i.x,i.y,i.z],up:[t.x,t.y,t.z],geographic:!1}}updateCompass(){let e=this.effectiveCompassFrame(),t=this.compass.querySelector(".colmap-review-compass-label");if(null===e){this.compass.hidden=!0;return}this.compass.hidden=!1;let r="overview"===this.mode;this.compass.classList.toggle("colmap-review-compass-clickable",r),null!==t&&(t.textContent=e.geographic?"N":"X");let i=new P(...e.up).normalize(),n=new P(...e.north).normalize(),a=n.clone().cross(i).normalize(),o=this.shownCamera(),s=new C;o.matrixWorld.decompose(new P,s,new P);let l=new P(0,0,-1).applyQuaternion(s);Math.abs(l.dot(i))>Math.cos(R.degToRad(10))&&(l=new P(0,1,0).applyQuaternion(s));let u=l.clone().addScaledVector(i,-l.dot(i));if(1e-12>u.lengthSq())return;let c=Math.atan2(u.dot(a),u.dot(n)),h=R.radToDeg(c);if(null===this.compassHeadingDeg||Math.abs(h-this.compassHeadingDeg)>.1){this.compassHeadingDeg=h,this.compassNeedle.style.transform=`rotate(${-h}deg)`;let t=r?e.geographic?"Click to face north":"Click to face the model's +X axis":"";this.compass.title=`${t}${""!==t?" ":""}(currently ${Math.round((h%360+360)%360)}\xb0)`}}faceCompassNorth(){if(null!==this.transition||"overview"!==this.mode)return;let e=this.effectiveCompassFrame();if(null===e)return;let t=new P(...e.up).normalize(),r=this.overviewCamera.position.clone().sub(this.controls.target),i=r.clone().addScaledVector(t,-r.dot(t));if(1e-12>i.lengthSq())return;let n=new P(...e.north).normalize().clone().negate(),a=Math.atan2(i.clone().cross(n).dot(t),i.dot(n));Number.isFinite(a)&&Math.abs(a)>1e-6&&this.orbitOverview(t,a)}ecefToStage(e,t){let r=e.clone().applyMatrix4(this.tiles.group.matrix).applyMatrix4(t.matrixWorldInverse);if(r.z>=-1e-6)return null;let i=r.applyMatrix4(t.projectionMatrix);return new I((i.x+1)/2*this.stage.clientWidth,(1-i.y)/2*this.stage.clientHeight)}nearClosingPoint(e,t){if(!oP(this.measureGeometry,this.distanceMode).canClose)return!1;let r=this.ecefToStage(oM(this.measureGeometry)[0],this.shownCamera());return null!==r&&15>=Math.hypot(r.x-e,r.y-t)}measureClick(e,t){if(this.nearClosingPoint(e,t)){var r,i;this.measureGeometry=(r=this.measureGeometry,i=this.distanceMode,"polyline"===r.tag&&oC(r,i)?{tag:"polygon",points:r.points}:r),this.notifyMeasure();return}let n=this.measurePickLocal(e,t);if(null===n)return;let a=this.tiles.active?n.applyMatrix4(this.tiles.group.matrix.clone().invert()):n;this.measureGeometry=function(e,t){switch(e.tag){case"empty":return{tag:"point",point:t};case"point":return{tag:"line",start:e.point,end:t};case"line":return{tag:"polyline",points:[e.start,e.end,t]};case"polyline":return{tag:"polyline",points:[...e.points,t]};case"polygon":return e}}(this.measureGeometry,a),this.notifyMeasure()}measurePickLocal(e,t){let r=this.raycastTiles(e,t);return null!==r?r:this.pickPoint(e,t)}raycastTiles(e,t){if(!this.tiles.active)return null;let r=this.shownCamera(),i=new nQ;return i.setFromCamera(new I(e/Math.max(1,this.stage.clientWidth)*2-1,1-t/Math.max(1,this.stage.clientHeight)*2),r),i.near=r===this.cameraViewCamera?r.near:0,this.tiles.raycastShown(i)}pickPoint(e,t){let r=this.prepared?.localPositions;if(void 0===r||null===this.points)return null;let i=this.shownCamera(),n=this.stage.clientWidth,a=this.stage.clientHeight,o=new P,s=144,l=1/0,u=null;for(let c=0;c<r.length;c+=3){if(o.set(r[c],r[c+1],r[c+2]).project(i),o.z<-1||o.z>1)continue;let h=(o.x+1)/2*n,d=(1-o.y)/2*a,p=(h-e)*(h-e)+(d-t)*(d-t);p<=s&&o.z<l&&(s=p,l=o.z,u=new P(r[c],r[c+1],r[c+2]))}return u}showContextMenu(e,t){this.contextMenuPoint=this.tilesVisible?this.raycastTiles(e,t):null;let r=this.contextMenu;r.replaceChildren();let i=(e,t,i,n)=>{let a=document.createElement("div");a.className=t?"colmap-review-menu-entry":"colmap-review-menu-entry colmap-review-menu-entry-disabled",a.textContent=e,a.title=i,a.addEventListener("click",e=>{e.preventDefault(),t&&n(),this.hideContextMenu()}),r.append(a)},n=this.contextMenuPoint;i("Set center of rotation",null!==n,null!==n?"":"No 3D tile surface under the cursor",()=>{null!==n&&this.setRotationCenter(n)}),r.append(document.createElement("hr")),i("Close",!0,"",()=>{}),r.addEventListener("contextmenu",e=>e.preventDefault(),{once:!0}),r.hidden=!1;let a=r.offsetWidth,o=r.offsetHeight;r.style.left=`${e+a>this.stage.clientWidth?Math.max(0,e-a):e}px`,r.style.top=`${t+o>this.stage.clientHeight?Math.max(0,t-o):t}px`}hideContextMenu(){this.contextMenu.hidden=!0,this.contextMenuPoint=null}drawMeasurement(e,t,r){var i;if(!this.measuring||!this.tiles.active||"empty"===this.measureGeometry.tag)return;let n="polygon"===this.measureGeometry.tag,a=function(e,t){let r=oM(e);if("polygon"!==e.tag||"euclidean"!==t)return r;let i=new tR().setFromCoplanarPoints(r[0],r[1],r[2]);return!Number.isFinite(i.normal.x)||.5>i.normal.lengthSq()?r:r.map(e=>i.projectPoint(e,new P))}(this.measureGeometry,this.distanceMode),o=a.map(e=>this.ecefToStage(e,r)),s=a.length>=2?oL(oM(this.measureGeometry),this.distanceMode,n):[],l=a.length>=2?function(e,t){let r=oE(e),i=[],n=t?e.length:e.length-1;for(let t=0;t<n;++t)i.push(e[(t+1)%e.length].clone().sub(e[t]).dot(r));return i}(oM(this.measureGeometry),n):[];e.setTransform(t,0,0,t,0,0);let u=[];if("line"===this.measureGeometry.tag){let t,{start:i,end:n}=this.measureGeometry,a=this.ecefToStage((t=oE([i,n]),n.clone().addScaledVector(t,-n.clone().sub(i).dot(t))),r),[s,c]=o;if(null!==a&&null!==s&&null!==c){e.save(),e.setLineDash([6,4]),e.strokeStyle=oG,e.lineWidth=1.5,e.beginPath(),e.moveTo(s.x,s.y),e.lineTo(a.x,a.y),e.lineTo(c.x,c.y),e.stroke(),e.restore();let t=oL([i,n],"horizontal",!1)[0];u.push({x:(s.x+a.x)/2,y:(s.y+a.y)/2,text:`↔ ${oN(t)}`,background:"rgba(20, 20, 20, 0.6)"}),u.push({x:(a.x+c.x)/2,y:(a.y+c.y)/2,text:`↕ ${oD(l[0])}`,background:"rgba(20, 20, 20, 0.6)"})}}n&&o.every(e=>null!==e)&&(e.fillStyle="rgba(130, 173, 242, 0.3)",e.beginPath(),o.forEach((t,r)=>0===r?e.moveTo(t.x,t.y):e.lineTo(t.x,t.y)),e.closePath(),e.fill()),e.strokeStyle=oG,e.lineWidth=2;let c=n?o.length:o.length-1,h="line"!==this.measureGeometry.tag;for(let t=0;t<c;++t){let r=o[t],i=o[(t+1)%o.length];if(null===r||null===i)continue;e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(i.x,i.y),e.stroke();let n=h&&Math.abs(l[t])>=.005?`  ↕ ${oD(l[t])}`:"";u.push({x:(r.x+i.x)/2,y:(r.y+i.y)/2,text:oN(s[t])+n,background:"rgba(20, 20, 20, 0.75)"})}let d=null!==this.measureHover&&this.nearClosingPoint(this.measureHover.x,this.measureHover.y);if(o.forEach((t,r)=>{if(null===t)return;let i=0===r&&d;e.fillStyle=i?oV:oG,e.beginPath(),e.arc(t.x,t.y,i?8:5,0,2*Math.PI),e.fill()}),n){let e=o.filter(e=>null!==e);if(e.length>0){let t=e.reduce((e,t)=>e.add(t),new I).divideScalar(e.length),r=oP(this.measureGeometry,this.distanceMode);u.push({x:t.x,y:t.y,text:(i=r.areaSquareMeters)<1e4?`${i.toFixed(1)} m\xb2`:`${(i/1e4).toFixed(3)} ha`,background:oV})}}for(let t of(e.font="12px sans-serif",e.textAlign="center",e.textBaseline="middle",u)){let r=e.measureText(t.text).width+10;e.fillStyle=t.background,e.fillRect(t.x-r/2,t.y-10,r,20),e.fillStyle="#ffffff",e.fillText(t.text,t.x,t.y)}e.textAlign="start",e.textBaseline="alphabetic"}recordView(e,t,r){this.lastViewMode=r,this.lastView.matrix.copy(e),this.lastView.projection.copy(t),this.lastView.valid=!0}renderPerspective(e,t,r=!0){for(let e of(null!==this.points&&(this.points.material=this.overviewMaterial),[this.frusta,this.frustumPlanes,this.thumbnailPlanes,this.selectedFrustum]))null!==e&&(e.visible=r&&t<=0);let i=this.stage.clientHeight/2*e.projectionMatrix.elements[5];this.renderTiles(e,i),this.renderPhoto(e,t),this.tilesOccludePoints||this.renderer.clearDepth(),this.renderer.render(this.scene,e)}renderPhoto(e,t){let r,i=this.prepared,n=this.selectedIndex;if(t<=0||null===this.photoTexture&&!this.remotePhoto.active||null===i||null===n)return;let a=i.reconstruction.images[n],o=this.camerasById.get(a.cameraId);if(void 0===o)return;if(this.remotePhoto.active)return void this.showRemotePhoto(e,n,o,t);let s=$(o),l=b(a.camFromWorld.rotation),u=a.camFromWorld.translation,c=i.origin,h=this.photoUniforms;h.photo.value=this.photoTexture,h.opacity.value=t,h.camRotation.value=((r=new eS).set(l[0],l[1],l[2],l[3],l[4],l[5],l[6],l[7],l[8]),r),h.camTranslation.value.set(l[0]*c[0]+l[1]*c[1]+l[2]*c[2]+u[0],l[3]*c[0]+l[4]*c[1]+l[5]*c[2]+u[1],l[6]*c[0]+l[7]*c[1]+l[8]*c[2]+u[2]),h.focalPrincipal.value.set(s.fx,s.fy,s.cx,s.cy),h.fisheye.value=s.fisheye,h.radialNumerator.value.set(...s.radialNumerator),h.radialDenominator.value.set(...s.radialDenominator),h.tangential.value.set(...s.tangential),h.imageSize.value.set(o.width,o.height);let d=i.stats[n].medianDepth,p=Number.isFinite(d)&&d>0?d:5*i.typicalCameraSpacing,f=R.clamp(p,2*e.near,e.far/2),m=-s.cx/s.fx,g=(o.width-s.cx)/s.fx,v=-s.cy/s.fy,y=(o.height-s.cy)/s.fy,x=(m+g)/2,w=(v+y)/2,M=(g-m)/2*1.5,E=(y-v)/2*1.5,S=this.localCenter(n),T=this.photoWorldMesh.geometry.getAttribute("position");[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([e,t],r)=>{let i=_(a.camFromWorld,[(x+e*M)*f,(w+t*E)*f,f]);T.setXYZ(r,S.x+i[0],S.y+i[1],S.z+i[2])}),T.needsUpdate=!0;let L=this.photoBehindPoints?1:this.photoDivider??1;this.renderBetween(0,L,()=>this.renderer.render(this.photoWorldScene,e))}showRemotePhoto(e,t,r,i){let{fx:n,fy:a,cx:o,cy:s}=$(r),l=new F().set(1/n,0,0,-o/n,0,-1/a,0,s/a,0,0,1,-1,0,0,0,1),u=this.imageCameraMatrix(t,new F).multiply(l).premultiply(new F().copy(e.matrixWorld).invert()).premultiply(e.projectionMatrix),c={width:this.stage.clientWidth,height:this.stage.clientHeight};this.remotePhoto.show(r,u,c,i,this.photoDivider??1)}transitionTarget(e){if("overview"===e)return this.overviewCamera.updateMatrixWorld(!0),{matrix:this.overviewCamera.matrixWorld.clone(),projection:this.overviewCamera.projectionMatrix.clone()};let t=this.selectedIndex,r=this.selectedCamera(),i=this.imageToStage();return null===t||null===r||null===i||null===this.points?null:{matrix:this.imageCameraMatrix(t,new F),projection:this.pinholeProjection(i,$(r),this.overviewCamera.near,this.overviewCamera.far,new F)}}renderTransition(e){let t=performance.now();null===e.startTime&&(e.startTime=t);let r=R.clamp((t-e.startTime)/e.durationMs,0,1),i=this.transitionTarget(e.to);if(null===i||r>=1)return this.endTransition(),!1;let n=(1-Math.cos(Math.PI*r))/2,a=new P,o=new C,s=new P,l=new C,u=new P;e.fromMatrix.decompose(a,o,u),i.matrix.decompose(s,l,u);let c=this.transitionCamera;c.matrix.compose(a.lerp(s,n),o.slerp(l,n),new P(1,1,1)),c.updateMatrixWorld(!0);let h=e.fromProjection.elements,d=i.projection.elements;c.projectionMatrix.fromArray(h.map((e,t)=>e+(d[t]-e)*n)),c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),this.recordView(c.matrixWorld,c.projectionMatrix,e.showFrusta?"overview":"camera");let p=(e,t)=>R.clamp((r-e)/(t-e),0,1),f=this.settings.photoOpacity*("camera"===e.to?p(e.photoFadeIn[0],e.photoFadeIn[1]):1-p(0,.3));return this.renderPerspective(c,f,e.showFrusta),this.requestRender(),!0}renderTiles(e,t){if(!this.tilesVisible||!this.tiles.active||this.tilesOpacity<=0){this.tiles.group.visible=!1;return}this.tiles.update(e,t)&&this.renderer.render(this.tilesScene,e)}ensureLook(){let e=this.selectedIndex;if(null===e||this.look.imageIndex===e)return;let t=new P,r=new P,i=new C;this.imageCameraMatrix(e,new F).decompose(t,i,r),this.setLookFromQuaternion(i),this.look.zoom=1,this.look.imageIndex=e}lookFrame(){let e=new P(...this.prepared.up).normalize(),t=.9>Math.abs(e.x)?new P(1,0,0):new P(0,1,0);t.addScaledVector(e,-t.dot(e)).normalize();let r=new P().crossVectors(e,t);return{up:e,e1:t,e2:r}}directionAngles(e){let{up:t,e1:r,e2:i}=this.lookFrame(),n=e.clone().normalize();return{yaw:Math.atan2(n.dot(i),n.dot(r)),pitch:Math.asin(R.clamp(n.dot(t),-1,1))}}lookAxes(e,t){let r=this.lookFrame(),i=new P().addScaledVector(r.e1,Math.cos(t)*Math.cos(e)).addScaledVector(r.e2,Math.cos(t)*Math.sin(e)).addScaledVector(r.up,Math.sin(t)),n=new P().addScaledVector(r.e1,Math.sin(e)).addScaledVector(r.e2,-Math.cos(e)),a=new P().crossVectors(n,i);return{forward:i,right:n,up:a}}setLookFromQuaternion(e){let t=new P(0,0,-1).applyQuaternion(e),r=new P(1,0,0).applyQuaternion(e),{yaw:i,pitch:n}=this.directionAngles(t),a=this.lookAxes(i,n);this.look.yaw=i,this.look.pitch=n,this.look.roll=Math.atan2(r.dot(a.up),r.dot(a.right))}lookQuaternion(){let{forward:e,right:t,up:r}=this.lookAxes(this.look.yaw,this.look.pitch),i=Math.cos(this.look.roll),n=Math.sin(this.look.roll),a=t.clone().multiplyScalar(i).addScaledVector(r,n),o=r.clone().multiplyScalar(i).addScaledVector(t,-n),s=new F().makeBasis(a,o,e.negate());return new C().setFromRotationMatrix(s)}setLookAngles(e,t){let r=R.degToRad(89);this.look.yaw=Math.atan2(Math.sin(e),Math.cos(e)),this.look.pitch=R.clamp(t,-r,r)}realignCameraView(){"camera"===this.mode&&null!==this.selectedIndex&&(this.startTransition("camera",500,[-1,0]),this.look.imageIndex=null,this.requestRender())}cameraViewProjection(e,t,r,i,n){this.pinholeProjection(e,t,r,i,n);let a=n.elements;for(let e of[0,5,8,9])a[e]*=this.look.zoom;return n}updateCameraViewCamera(e,t){this.ensureLook();let r=this.cameraViewCamera;r.matrix.compose(this.localCenter(this.selectedIndex),this.lookQuaternion(),new P(1,1,1)),r.updateMatrixWorld(!0);let i=this.tiles.localUnitsPerMeter;r.near=Math.max(.05,this.settings.tilesNearClip)*i,r.far=2e4*i,this.cameraViewProjection(e,t,r.near,r.far,r.projectionMatrix),r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}renderCameraMode(e,t,r){let i=this.prepared,n=this.selectedIndex,a=i.reconstruction.images[n],o=this.camerasById.get(a.cameraId),s=$(o),l=this.cameraUniforms,u=i.stats[n].medianDepth,c=Number.isFinite(u)&&u>0?u:5*i.typicalCameraSpacing;for(let e of(l.referenceDepth.value=c,l.nearFar.value.set(.001*c,Math.max(1e3*c,10*this.sceneRadius)),l.opacity.value=this.settings.pointOpacity,[this.frusta,this.frustumPlanes,this.thumbnailPlanes,this.selectedFrustum]))null!==e&&(e.visible=!1);this.updateCameraViewCamera(e,s);let h=this.cameraViewCamera;this.recordView(h.matrixWorld,this.cameraViewProjection(e,s,this.overviewCamera.near,this.overviewCamera.far,new F),"camera");let d=Math.log(l.nearFar.value.y)-Math.log(l.nearFar.value.x);l.fadeOccluded.value=this.settings.fadeOccluded,l.occlusionLogTolerance.value=Math.log(1+this.settings.occlusionTolerance)/d,this.settings.fadeOccluded&&(this.points.material=this.occlusionMaterial,this.renderer.setRenderTarget(this.occlusionTarget),this.renderer.clear(!0,!0,!0),this.renderer.render(this.scene,h),this.renderer.setRenderTarget(null)),this.tiles.setObstructions(this.obstructions&&{...this.obstructions,center:this.localCenter(n),forward:new P(..._(a.camFromWorld,[0,0,1])),up:new P(...i.up).normalize()}),this.renderTiles(h,this.stage.clientHeight/2*h.projectionMatrix.elements[5]/Math.max(1,this.look.zoom)),this.tiles.setObstructions(null),this.renderPhoto(h,this.settings.photoOpacity),this.tilesOccludePoints||this.renderer.clearDepth(),this.points.material=this.cameraMaterial,this.renderBetween(this.photoDivider??0,1,()=>this.renderer.render(this.scene,h)),this.drawOverlay(t,r,o,s)}imageCameraMatrix(e,t){let r=this.prepared,i=r.reconstruction.images[e],n=b(i.camFromWorld.rotation),a=w(i.camFromWorld),o=r.origin;return t.set(n[0],-n[3],-n[6],a[0]-o[0],n[1],-n[4],-n[7],a[1]-o[1],n[2],-n[5],-n[8],a[2]-o[2],0,0,0,1)}pinholeProjection(e,t,r,i,n){let a=this.stage.clientWidth,o=this.stage.clientHeight,s=e.scale;return n.set(2*s*t.fx/a,0,-(2*(e.offsetX+s*t.cx)/a-1),0,0,2*s*t.fy/o,-(1-2*(e.offsetY+s*t.cy)/o),0,0,0,-(i+r)/(i-r),-2*i*r/(i-r),0,0,-1,0)}normalizedToStage(){let e=this.prepared,t=e.reconstruction.images[this.selectedIndex],r=b(t.camFromWorld.rotation),i=w(t.camFromWorld),n=e.origin,a=new F().set(r[0],r[3],r[6],i[0]-n[0],r[1],r[4],r[7],i[1]-n[1],r[2],r[5],r[8],i[2]-n[2],0,0,0,1),o=this.cameraViewCamera,s=o.projectionMatrix.clone().multiply(o.matrixWorldInverse).multiply(a).elements,l=this.stage.clientWidth,u=this.stage.clientHeight;return(e,t)=>{let r=s[3]*e+s[7]*t+s[11]+s[15];return r>1e-12?{x:((s[0]*e+s[4]*t+s[8]+s[12])/r+1)/2*l,y:(1-(s[1]*e+s[5]*t+s[9]+s[13])/r)/2*u}:null}}drawOverlay(e,t,r,i){e.setTransform(t,0,0,t,0,0);let n=this.normalizedToStage(),a=(e,t)=>{let r=K(i,e,t);return null===r?null:n(r[0],r[1])};e.strokeStyle="rgba(255, 255, 255, 0.6)",e.lineWidth=1,e.beginPath();let o=[];for(let e=0;e<32;++e)o.push([r.width*e/32,0]);for(let e=0;e<32;++e)o.push([r.width,r.height*e/32]);for(let e=0;e<32;++e)o.push([r.width*(1-e/32),r.height]);for(let e=0;e<=32;++e)o.push([0,r.height*(1-e/32)]);let s=!1;for(let[t,r]of o){let i=a(t,r);null===i?s=!1:s?e.lineTo(i.x,i.y):(e.moveTo(i.x,i.y),s=!0)}this.settings.showPhotoBorder&&e.stroke();let l=this.residuals;if(null!==l){if(this.settings.showKeypoints){e.fillStyle="rgba(200, 200, 200, 0.7)";let t=l.untriangulatedRays;for(let r=0;r<t.length;r+=2){let i=n(t[r],t[r+1]);null!==i&&e.fillRect(i.x-1,i.y-1,2,2)}}if(this.settings.showResiduals){let t=l.triangulated,r=l.triangulatedRays;e.lineWidth=1.5;for(let i=0,a=0;i<t.length;i+=5,a+=4){let o=n(r[a],r[a+1]),s=n(r[a+2],r[a+3]);if(null!==o&&null!==s){var u;e.strokeStyle=(u=t[i+4])<1?"rgba(46, 204, 113, 0.9)":u<3?"rgba(241, 196, 15, 0.9)":"rgba(231, 76, 60, 0.95)",e.beginPath(),e.moveTo(o.x,o.y),e.lineTo(s.x,s.y),e.stroke(),e.beginPath(),e.arc(o.x,o.y,2.5,0,2*Math.PI),e.stroke()}}}}}setObstructions(e){this.obstructions=e,this.requestRender()}setPhotoDivider(e,t=!1){this.photoDivider=e,this.photoBehindPoints=t,this.requestRender()}renderBetween(e,t,r){let i=this.stage.clientWidth,n=Math.round(e*i),a=Math.round(t*i);a<=n||(this.renderer.setScissor(n,0,a-n,this.stage.clientHeight),this.renderer.setScissorTest(!0),r(),this.renderer.setScissorTest(!1))}viewRay(e,t){let r=this.cameraViewCamera,i=new P(e/Math.max(1,this.stage.clientWidth)*2-1,1-t/Math.max(1,this.stage.clientHeight)*2,.5),n=new P().setFromMatrixPosition(r.matrixWorld);return i.unproject(r).sub(n).normalize()}rotateLook(e,t){let r=this.directionAngles(e),i=this.directionAngles(t),n=Math.max(Math.abs(r.pitch),Math.abs(i.pitch))<R.degToRad(85)?Math.atan2(Math.sin(i.yaw-r.yaw),Math.cos(i.yaw-r.yaw)):0;this.setLookAngles(this.look.yaw+n,this.look.pitch+(i.pitch-r.pitch))}eventPosition(e){let t=this.canvas.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}handlePointerDown(e){if(null!==this.transition)return;let t=document.activeElement;t instanceof HTMLElement&&t!==document.body&&t.blur();let{x:r,y:i}=this.eventPosition(e);if("camera"===this.mode&&"touch"===e.pointerType&&(this.touches.set(e.pointerId,{x:r,y:i}),this.touches.size>1)){this.pointerDown=null;return}let n="camera"===this.mode&&this.syncCameraView()?{yaw:this.look.yaw,pitch:this.look.pitch}:null;this.pointerDown={x:r,y:i,look:n},"camera"===this.mode&&this.canvas.setPointerCapture(e.pointerId)}syncCameraView(){let e=this.selectedCamera(),t=this.imageToStage();return"camera"===this.mode&&null!==e&&null!==t&&(this.updateCameraViewCamera(t,$(e)),!0)}handlePointerMove(e){if(null!==this.transition)return;let{x:t,y:r}=this.eventPosition(e);if(this.measuring&&0===e.buttons){this.measureHover={x:t,y:r},this.requestRender();return}if("overview"===this.mode){if(0===e.buttons){let e=performance.now();e-this.lastHoverPickTime>50&&(this.lastHoverPickTime=e,this.canvas.style.cursor=null!==this.pickCamera(t,r)?"pointer":"")}return}if(this.touches.has(e.pointerId)){let i=[...this.touches.values()];if(this.touches.set(e.pointerId,{x:t,y:r}),2===this.touches.size){let e=[...this.touches.values()],t=e=>Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);this.zoomLook((e[0].x+e[1].x)/2,(e[0].y+e[1].y)/2,t(e)/Math.max(1,t(i)));return}}let i=this.pointerDown;if(null===i||null===i.look||!this.syncCameraView())return;let n=2/(Math.max(1,this.stage.clientHeight)*this.cameraViewCamera.projectionMatrix.elements[5]),a=t-i.x,o=r-i.y,s=Math.cos(this.look.roll),l=Math.sin(this.look.roll);this.setLookAngles(i.look.yaw+(a*s+o*l)*n,i.look.pitch-(a*l-o*s)*n),this.requestRender()}handlePointerUp(e){this.touches.delete(e.pointerId);let t=this.pointerDown;if(this.pointerDown=null,null===t||null!==this.transition)return;let{x:r,y:i}=this.eventPosition(e),n="touch"===e.pointerType,a=Math.hypot(r-t.x,i-t.y)<(n?12:4);if(2===e.button){a&&"overview"===this.mode&&this.showContextMenu(r,i);return}if(0===e.button){if(this.measuring){a&&this.measureClick(r,i);return}if("camera"===this.mode){a&&(n&&this.isDoubleTap(r,i)||!this.isOnPhoto(r,i))&&this.leaveCameraView();return}if(a){let e=this.recentPick(r,i);if(null!==e){n&&this.onEnterCameraView?.(e);return}let t=this.pickCamera(r,i,12*!!n);this.lastPick=null!==t?{imageIndex:t,x:r,y:i,time:performance.now()}:null,null!==t&&this.onSelectImage?.(t)}}}handleDoubleClick(e){if(null!==this.transition||this.measuring)return;if("camera"===this.mode)return void(null!==this.onLeaveCameraView?this.leaveCameraView():this.realignCameraView());let{x:t,y:r}=this.eventPosition(e),i=this.recentPick(t,r)??this.pickCamera(t,r);null!==i&&this.onEnterCameraView?.(i)}handleWheel(e){if(this.isWheelForPage(e))return void e.stopImmediatePropagation();if("camera"===this.mode){let t=performance.now();if(t-this.lastLookWheelAt>250&&null===this.transition&&null!==this.onLeaveCameraView&&e.deltaY>0&&this.isZoomedOutCompletely())return;this.lastLookWheelAt=t}("camera"===this.mode||null!==this.transition)&&e.preventDefault();let{x:t,y:r}=this.eventPosition(e);if("camera"!==this.mode){if(null!==this.mapNavigation&&null===this.transition){e.stopImmediatePropagation();let i=new I(t/Math.max(1,this.stage.clientWidth)*2-1,1-r/Math.max(1,this.stage.clientHeight)*2);this.mapNavigation.handleWheel(e,i,this.controls.target)&&(e.preventDefault(),this.centerAnimation=null)}return}this.zoomLook(t,r,Math.exp(-e.deltaY*(1===e.deltaMode?.05:.0015)))}leaveCameraView(){"camera"===this.mode&&performance.now()-this.modeChangedAt>400&&this.onLeaveCameraView?.()}recentPick(e,t){let r=this.lastPick;return null!==r&&performance.now()-r.time<400&&24>Math.hypot(e-r.x,t-r.y)?r.imageIndex:null}isDoubleTap(e,t){let r=this.lastTap,i=performance.now();return this.lastTap={x:e,y:t,time:i},null!==r&&i-r.time<400&&24>Math.hypot(e-r.x,t-r.y)}isOnPhoto(e,t){let r=this.selectedCamera();if(null===r||null===this.prepared||null===this.selectedIndex||!this.syncCameraView())return!1;let{camFromWorld:i}=this.prepared.reconstruction.images[this.selectedIndex],n=this.viewRay(e,t),a=b(i.rotation),o=Y(r,[a[0]*n.x+a[1]*n.y+a[2]*n.z,a[3]*n.x+a[4]*n.y+a[5]*n.z,a[6]*n.x+a[7]*n.y+a[8]*n.z]);return null!==o&&o[0]>=0&&o[0]<=r.width&&o[1]>=0&&o[1]<=r.height}minLookZoom(){let e=this.cameraViewCamera.projectionMatrix.elements,{zoom:t}=this.look,r=Math.max(t/(e[0]*oB),t/(e[5]*oH));return R.clamp(r,.15,.6)}isZoomedOutCompletely(){return this.syncCameraView()&&this.look.zoom<=1.001*this.minLookZoom()}zoomLook(e,t,r){if(null!==this.transition||!this.syncCameraView())return;let i=this.viewRay(e,t);this.look.zoom=R.clamp(this.look.zoom*r,this.minLookZoom(),50),this.syncCameraView(),this.rotateLook(this.viewRay(e,t),i),this.requestRender()}pickCamera(e,t,r=0){let i=this.prepared;if(null===i)return null;let n=this.stage.clientWidth,a=this.stage.clientHeight,o=new P,s=e=>(o.copy(e).project(this.overviewCamera),o.z<-1||o.z>1)?null:{x:(o.x+1)/2*n,y:(1-o.y)/2*a,depth:o.z},l=5+r,u=10+r,c=null,h=r=>{if(null===c){let r=this.tilesVisible&&this.tilesOccludePoints?this.raycastTiles(e,t):null;c=null!==r?r.project(this.overviewCamera).z:1/0}return r>c},{centers:d}=this.frustumRays,p=new F().multiplyMatrices(this.overviewCamera.projectionMatrix,this.overviewCamera.matrixWorldInverse).elements,f=a/2*this.overviewCamera.projectionMatrix.elements[5],m=(r,i)=>{let[o,s,l]=[d[3*r],d[3*r+1],d[3*r+2]],c=p[3]*o+p[7]*s+p[11]*l+p[15],h=3*i;return c<=2*h?c<-h:Math.hypot(((p[0]*o+p[4]*s+p[8]*l+p[12])/c+1)/2*n-e,(1-(p[1]*o+p[5]*s+p[9]*l+p[13])/c)/2*a-t)>4*h/c*f+u},g=null,v=1/0;for(let r=0;r<i.reconstruction.images.length;++r){if(null!==this.pickable&&!1===this.pickable[r])continue;let i=(r===this.selectedIndex?this.selectedFrustumSize():this.settings.frustumSize)*this.frustumScale.value;if(m(r,i))continue;let{center:n,corners:a}=this.frustumPoints(r,i),o=s(n),c=a.map(s),d=null;if(null!==o&&Math.hypot(o.x-e,o.y-t)<=u&&(d=o.depth),c.every(e=>null!==e)){let r=Math.min(...c.map(e=>e.depth)),i=function(e,t,r){let i=!1;for(let n=0,a=r.length-1;n<r.length;a=n++){let o=r[n],s=r[a];o.y>t!=s.y>t&&e<(s.x-o.x)*(t-o.y)/(s.y-o.y)+o.x&&(i=!i)}return i}(e,t,c);for(let r=0;r<4&&!i;++r)(i=o0(e,t,c[r],c[(r+1)%4])<=l)||null===o||(i=o0(e,t,o,c[r])<=l);i&&(d=Math.min(d??1/0,r))}null!==d&&d<v&&!h(d)&&(v=d,g=r)}return g}}function o0(e,t,r,i){let n=i.x-r.x,a=i.y-r.y,o=n*n+a*a,s=o>0?R.clamp(((e-r.x)*n+(t-r.y)*a)/o,0,1):0;return Math.hypot(e-(r.x+s*n),t-(r.y+s*a))}let o1={attribution:"",error:null,loading:!1,initialFraction:0};function o2(e){let{scene:t,prepared:r}=e;return null!==t.geo?{scene:t,prepared:{...r,up:S(T(t.geo.rotation),[0,0,1])}}:e}let o3=window.matchMedia("(pointer: fine)").matches,o4={...oU,showResiduals:!1,showPhotoBorder:!1,pointOpacity:1,pointSize:1.2},o5={pointSize:.7},o6={pointSize:1},o8=function(){let e=document.getElementById(ee);if(null===e)throw Error(`The page has no configuration element #${ee}`);return JSON.parse(e.textContent??"")}();l.render("fortepan3d"===o8.app?(0,t.jsx)(({config:e})=>{let r=s.useRef(null),i=s.useRef(null),[n,a]=s.useState(null),[o,l]=s.useState("overview"),[u,c]=s.useState(1),[d,p]=s.useState(null),m=s.useCallback(()=>{a(null),l("overview")},[]),v=ew(e,e.defaultScene,"full",m),y=s.useMemo(()=>"loaded"===v.tag?o2(v.loaded):null,[v]),x=s.useMemo(()=>{var t,r,i;let n,a=void 0!==e.poses&&void 0!==(t=e.poses).map?ec(t,(r=t.map.reference,i=t.map.radius,{...n=J({format:Q,reference:r,mid:[],east:[],north:[],up:[],heading:[],pitch:[],roll:[],focal:[],focalDifference:[],centerX:[],centerY:[],width:[],height:[],stereo:[]}),prepared:{...n.prepared,typicalCameraSpacing:i/10}})):null;return null!==a?o2(a):null},[e]),b=y??x;eg(!0),s.useEffect(()=>{let e=new oJ(r.current);i.current=e,e.enableKeyboardNavigation();let t=e=>{a(e),l("camera")};return e.onSelectImage=t,e.onEnterCameraView=t,e.onLeaveCameraView=()=>l("overview"),e.onPhotoStatus=p,()=>{e.dispose(),i.current=null}},[]);let _=s.useRef(null);s.useEffect(()=>{var e;let t=i.current,r=_.current;if(_.current=b,null===t||null===b)return;let{scene:n,prepared:a}=b,{images:o}=a.reconstruction,{geo:s,thumbnails:l,view:u}=n,c=null!==s?(null!==l?4:2)/s.scale:ed(u,a.typicalCameraSpacing);t.setSettings({...oU,showResiduals:!1,showPhotoBorder:!1,frustumSize:c}),t.setFrustumGrowth(null!==s&&null===l?(e=s.scale,t=>Math.max(1,t*e/150)**.5):null),t.setMapNavigation(null!==s?1/s.scale:null),t.setReconstruction(a,u,null!==r&&r===x),null!==l&&t.setThumbnails({urls:l.urls,cellsPerSide:l.cellsPerSide,cells:o.map(e=>l.cells.get(e.name)??null)})},[b,x]);let[M,E]=s.useState(()=>window.parent===window||"wait"!==new URLSearchParams(window.location.search).get("start"));s.useEffect(()=>{var e;let t;if(M)return;let r=(e=()=>E(!0),t=t=>{let r=t.data;t.origin===window.location.origin&&t.source===window.parent&&r?.type==="colmap-review"&&"start"===r.event&&e()},window.addEventListener("message",t),()=>window.removeEventListener("message",t));return en("waiting"),r},[M]);let L=function(e,t,r,i){let[n,a]=s.useState(o1),o=r.tiles,l=r.poses?.map?.radius??0,u=i?.scene.geo??null,c=null!==u&&void 0!==o&&""!==o.apiKey;return s.useEffect(()=>{let r=e.current;if(null===r||null===i||null===u||void 0===o||!c)return;let n=null,s=null,h=()=>{n??=window.setTimeout(()=>{var e;n=null;let{attribution:i,error:o,stats:l}=r.tiles,u=l.loadingTiles+l.queuedTiles;s=0===u&&l.renderedTiles>0?s??performance.now():null;let c=null!==o||null!==s&&performance.now()-s>=800;0!==u||c||h();let d=l.loadedTiles/Math.max(60+(null!==(e=t.current)?e.clientWidth*e.clientHeight:0)/6e3,l.loadedTiles+u+1);a(e=>({attribution:i,error:o,loading:u>0,initialFraction:c?1:Math.max(e.initialFraction,d)}))},200)};return r.onTilesChange=h,r.tiles.maxScreenSpaceError=o.maxScreenSpaceError,r.tiles.setNetworkPolicy({requestBudget:1/0}),r.tiles.setPlacement(function(e,t,r,i=0){let{scale:n,rotation:a,translation:o,referenceEcef:s,enuFromEcefRotation:l}=t,u=e.origin,c=S(a,u),h=S(T(l),[n*c[0]+o[0],n*c[1]+o[1],n*c[2]+o[2]]),d=0;for(let t of e.reconstruction.images){let e=w(t.camFromWorld);d=Math.max(d,Math.hypot(e[0]-u[0],e[1]-u[1],e[2]-u[2]))}return{localFromEcef:function(e,t,r){let{scale:i,rotation:n,translation:a,enuFromEcefRotation:o,referenceEcef:s}=e,l=T(n),u=(function(e,t){let r=Array(9).fill(0);for(let i=0;i<3;++i)for(let n=0;n<3;++n)for(let a=0;a<3;++a)r[3*i+n]+=e[3*i+a]*t[3*a+n];return r})(l,o).map(e=>e/i),c=S(o,s),h=S(l,[-c[0]-a[0],-c[1]-a[1],-c[2]+r-a[2]]).map(e=>e/i);return[u[0],u[1],u[2],h[0]-t[0],u[3],u[4],u[5],h[1]-t[1],u[6],u[7],u[8],h[2]-t[2],0,0,0,1]}(t,u,r),regionCenterEcef:[s[0]+h[0],s[1]+h[1],s[2]+h[2]],regionRadius:Math.max(i,d*n)+60}}(i.prepared,u,u.heightOffset,l)),r.setTilesDisplay(!0,1,!0),r.tiles.setApiKey(o.apiKey),()=>{r.onTilesChange=null,r.tiles.setApiKey(null),null!==n&&window.clearTimeout(n),a(o1)}},[e,t,o,l,i,u,c]),c?n:null}(i,r,e,M?x??y:null),A="loading"!==v.tag?1:Math.min(.99,v.fraction??0),R=L?.initialFraction??+("loading"!==v.tag),C=1===A&&1===R?1:.1*A+.9*R;s.useEffect(()=>{M&&en(C<1?"progress":"ready",C)},[M,C]),s.useEffect(()=>{let e=new AbortController,t=()=>en("used");for(let r of["pointerdown","wheel","keydown"])window.addEventListener(r,t,{signal:e.signal,capture:!0,passive:!0,once:!0});return()=>e.abort()},[]),s.useEffect(()=>{i.current?.setPhotoDivider(u)},[u]),s.useEffect(()=>{i.current?.setMode(o)},[o]);let P=null!==y&&null!==n?y.prepared.reconstruction.images[n].name:null,N=null!==P?g(P):null,D=s.useMemo(()=>{if(null===y||null===P)return null;let{stereo:t,photoUrls:r}=y.scene;if(null===t||null===N)return r.get(P)??null;let i=et(e,N);return{previewUrl:i??f(N,480),sameServer:null===i,url:f(N,1600),leftHalf:t.has(N)}},[e,y,P,N]);s.useEffect(()=>{i.current?.setSelectedImage(n,D)},[y,n,D]),s.useEffect(()=>{let e=null!==y&&null!==n?y.scene.obstructions[n]??null:null,t=y?.scene.geo?.scale??1;i.current?.setObstructions(null!==e?{distance:e.distance/t,heightAboveGround:e.heightAboveGround/t}:null)},[y,n]);let I=ex(N),{step:k,neighbors:O}=ev(i,y,s.useCallback(e=>{a(e),l("camera")},[]));return s.useEffect(()=>{if(null===y||null===y.scene.stereo||null===n||"camera"!==o)return;let{images:t}=y.prepared.reconstruction,r=window.setTimeout(()=>{for(let r of O(n)){let i=g(t[r].name);null!==i&&(new Image().src=et(e,i)??f(i,480))}},e.poses?.previewUrl!==void 0?200:1500);return()=>window.clearTimeout(r)},[e,y,n,o,O]),s.useEffect(()=>{"camera"===o&&c(1)},[o]),s.useEffect(()=>{let e=e=>{"Escape"===e.key&&l("overview")};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[]),(0,t.jsx)("div",{className:"colmap-review colmap-review-hosted colmap-review-fortepan3d",children:(0,t.jsxs)("main",{className:"colmap-review-main",children:[(0,t.jsx)("div",{className:"colmap-review-stage-host",ref:r}),(0,t.jsx)(h,{}),null!==y&&1===C&&"overview"===o&&null===n?(0,t.jsx)("div",{className:"colmap-review-nav",children:(0,t.jsx)("span",{children:o3?"Click a photo to step into it, or move with W A S D":"Tap a photo to step into it"})}):null,"camera"===o?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(eM,{onClick:()=>l("overview")}),null!==L?(0,t.jsx)(eE,{position:u,onChange:c,photoLabel:null!==I?String(I):"Then",behindLabel:"Today"}):null,null!==N?(0,t.jsxs)("div",{className:"colmap-review-nav",children:[(0,t.jsx)(ey,{delta:-1,onStep:k}),(0,t.jsx)("a",{href:`https://fortepan.hu/en/photos/?id=${N}`,target:"_blank",rel:"noopener noreferrer",children:`Fortepan ${N}`}),(0,t.jsx)(ey,{delta:1,onStep:k})]}):null]}):null,null!==L?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("div",{className:"colmap-review-attribution",children:""!==L.attribution?`Google | ${L.attribution}`:"Google"}),C<1?(0,t.jsxs)("div",{className:"colmap-review-progress",children:[(0,t.jsx)("div",{className:"colmap-review-progress-label",children:`Loading the 3D map (${Math.round(100*C)}%)`}),(0,t.jsx)("div",{className:"colmap-review-progress-track",children:(0,t.jsx)("div",{className:"colmap-review-progress-bar",style:{width:`${100*C}%`}})})]}):L.loading?(0,t.jsx)("div",{className:"colmap-review-fortepan3d-tiles-loading"}):null,null!==L.error?(0,t.jsx)("div",{className:"colmap-review-status colmap-review-status-error",children:"The 3D map could not be loaded"}):null]}):null,"camera"===o&&null!==P&&null!==d?(0,t.jsx)("div",{className:"colmap-review-status colmap-review-status-error",children:d}):null,"failed"===v.tag||null===L?(0,t.jsx)(e_,{state:v}):null]})})},{config:o8}):(0,t.jsx)(({config:e})=>{let r=s.useRef(null),i=s.useRef(null),n=s.useMemo(er,[]),[a,o]=s.useState(()=>{let t;return t=new URLSearchParams(window.location.search).get("scene"),e.scenes.some(e=>e.slug===t)?t:e.defaultScene}),[l,u]=s.useState(null),[c,d]=s.useState("overview"),[p,f]=s.useState(1),m=s.useCallback(()=>{u(null),d("overview")},[]),[v,y]=s.useState(ei),x=ew(e,a,"compact"!==n?"full":v?"preview-then-full":"preview",m);eg("compact"!==n),s.useEffect(()=>{let e=new AbortController;return window.addEventListener("pointerdown",()=>{y(!0),en("used")},{signal:e.signal,capture:!0,once:!0}),()=>e.abort()},[]),s.useEffect(()=>{let e=new oJ(r.current);return i.current=e,e.enableKeyboardNavigation(),e.shareWheelWithPage("compact"===n?"press":"move"),e.onSelectImage=u,e.onEnterCameraView=e=>{u(e),d("camera")},e.onLeaveCameraView=()=>d("overview"),()=>{e.dispose(),i.current=null}},[n]);let b="loading"===x.tag?x.fraction??1:null,w="failed"===x.tag&&"compact"!==n;s.useEffect(()=>{null!==b?en("progress",b):w&&en("ready")},[b,w]);let _="loaded"===x.tag?x.loaded:null,M=_?.prepared.reconstruction.images??[],E=null!==l?M[l]?.name??null:null,S=null!==E?_?.scene.photoUrls.get(E)??null:null,T=null!==E?g(E):null,L=ex(T),A=s.useRef(null);s.useEffect(()=>{let t=A.current;if(A.current=_,null===_)return;let{scene:r,prepared:n}=_;if(null!==t&&t.scene.isPreview&&!r.isPreview)return void i.current?.replacePoints(n);let a=new Map(e.groups.map(e=>[e.id,e.color])),o=n.reconstruction.images.map(e=>a.get(r.groupIds.get(e.name)??"")??"#8b939c");i.current?.setReconstruction(n,r.view),i.current?.setFrustumColors({lines:o,planes:o}),window.requestAnimationFrame(()=>en("ready"))},[e,_]),s.useEffect(()=>{null!==_&&i.current?.setSettings({...o4,..."compact"===n?o5:{},..._.scene.isPreview&&"overview"===c?o6:{},frustumSize:ed(_.scene.view,_.prepared.typicalCameraSpacing)})},[_,n,c]),s.useEffect(()=>{i.current?.setPhotoDivider(p,!0)},[p]),s.useEffect(()=>{"camera"===c&&f(1)},[c]),s.useEffect(()=>{i.current?.setMode(c)},[c]),s.useEffect(()=>{i.current?.setSelectedImage(l,S)},[l,S]);let{step:R}=ev(i,_,u);s.useEffect(()=>{let e=e=>{"Escape"===e.key&&d("overview")};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[]);let C=s.useMemo(()=>{let t=new Set(_?.scene.groupIds.values()??[]);return e.groups.filter(e=>t.has(e.id))},[e,_]),P=null!==T?`Fortepan ${T}`:E;return(0,t.jsx)("div",{className:`colmap-review colmap-review-hosted colmap-review-hosted-${n}`,children:(0,t.jsxs)("main",{className:"colmap-review-main",children:[(0,t.jsx)("div",{className:"colmap-review-stage-host",ref:r}),"compact"!==n?(0,t.jsx)(h,{}):null,(0,t.jsxs)("div",{className:"colmap-review-hosted-top",children:["overview"===c&&"full"===n?(0,t.jsx)("select",{"aria-label":"Scene",value:a,onChange:e=>o(e.target.value),children:e.scenes.map(e=>(0,t.jsx)("option",{value:e.slug,children:e.name},e.slug))}):null,null!==_&&"compact"!==n?(0,t.jsx)("button",{type:"button",onClick:()=>i.current?.resetView(),children:"Reset view"}):null]}),"camera"===c?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(eE,{position:p,onChange:f,photoLabel:null!==L?String(L):"Photo",behindLabel:"3D points"}),(0,t.jsx)(eM,{onClick:()=>d("overview")})]}):null,null!==_&&"overview"===c&&"compact"!==n?(0,t.jsx)("div",{className:"colmap-review-hosted-legend",children:C.map(e=>(0,t.jsxs)("span",{children:[(0,t.jsx)("span",{className:"colmap-review-dot",style:{background:e.color}})," ",e.name]},e.id))}):null,"overview"===c&&null!==S?(0,t.jsxs)("button",{type:"button",className:"colmap-review-hosted-preview",title:"Look through this camera",onClick:()=>d("camera"),children:[(0,t.jsx)("img",{src:S,alt:P??""}),"compact"!==n?(0,t.jsx)("span",{children:"Look through this camera"}):null]}):null,null!==_?(0,t.jsxs)("div",{className:"colmap-review-nav",children:[(0,t.jsx)(ey,{delta:-1,onStep:R}),(0,t.jsx)("span",{children:null===l?"compact"===n?"Click a camera":"Click a camera to see its photo":null!==T?(0,t.jsx)("a",{href:`https://fortepan.hu/en/photos/?id=${T}`,target:"_blank",rel:"noopener noreferrer",children:P}):P}),(0,t.jsx)(ey,{delta:1,onStep:R})]}):null,(0,t.jsx)(e_,{state:x})]})})},{config:o8}),document.getElementById("colmap-review-root"))})()})();