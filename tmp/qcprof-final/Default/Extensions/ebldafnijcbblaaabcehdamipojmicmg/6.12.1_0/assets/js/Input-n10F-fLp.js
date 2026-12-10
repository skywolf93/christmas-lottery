import{Dt as e,O as t,R as n,S as r,V as i,W as a,et as o,ht as s,it as c,jt as l,mt as u,q as d,s as f,z as ee}from"./vendor-vue-DWPVDMYX.js";import{f as te,l as p,s as m,t as h,u as g}from"./Scrollbar-C2_Btqoz.js";import{D as _,E as v,S as y,T as b,c as x,d as ne,f as re,l as ie,o as S,p as ae,w as C,x as w,y as T}from"./light-DpwAPC3D.js";import{a as E,i as D,o as O,r as k,s as A}from"./resolve-slot-che0Bk1I.js";import{t as oe}from"./use-merged-state-B3IceA5s.js";import{t as se}from"./browser-HKQNNFdm.js";import{t as ce}from"./use-form-item-iyXDxg2p.js";import{t as le}from"./use-locale-DQjgvFQx.js";import{n as j,t as M}from"./Suffix-CInyqvGK.js";import{t as N}from"./Eye-CFWQ31cE.js";import{t as ue}from"./light-mYHq7J0v.js";f();var P=n({name:`EyeOff`,render(){return i(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 512 512`},i(`path`,{d:`M432 448a15.92 15.92 0 0 1-11.31-4.69l-352-352a16 16 0 0 1 22.62-22.62l352 352A16 16 0 0 1 432 448z`,fill:`currentColor`}),i(`path`,{d:`M255.66 384c-41.49 0-81.5-12.28-118.92-36.5c-34.07-22-64.74-53.51-88.7-91v-.08c19.94-28.57 41.78-52.73 65.24-72.21a2 2 0 0 0 .14-2.94L93.5 161.38a2 2 0 0 0-2.71-.12c-24.92 21-48.05 46.76-69.08 76.92a31.92 31.92 0 0 0-.64 35.54c26.41 41.33 60.4 76.14 98.28 100.65C162 402 207.9 416 255.66 416a239.13 239.13 0 0 0 75.8-12.58a2 2 0 0 0 .77-3.31l-21.58-21.58a4 4 0 0 0-3.83-1a204.8 204.8 0 0 1-51.16 6.47z`,fill:`currentColor`}),i(`path`,{d:`M490.84 238.6c-26.46-40.92-60.79-75.68-99.27-100.53C349 110.55 302 96 255.66 96a227.34 227.34 0 0 0-74.89 12.83a2 2 0 0 0-.75 3.31l21.55 21.55a4 4 0 0 0 3.88 1a192.82 192.82 0 0 1 50.21-6.69c40.69 0 80.58 12.43 118.55 37c34.71 22.4 65.74 53.88 89.76 91a.13.13 0 0 1 0 .16a310.72 310.72 0 0 1-64.12 72.73a2 2 0 0 0-.15 2.95l19.9 19.89a2 2 0 0 0 2.7.13a343.49 343.49 0 0 0 68.64-78.48a32.2 32.2 0 0 0-.1-34.78z`,fill:`currentColor`}),i(`path`,{d:`M256 160a95.88 95.88 0 0 0-21.37 2.4a2 2 0 0 0-1 3.38l112.59 112.56a2 2 0 0 0 3.38-1A96 96 0 0 0 256 160z`,fill:`currentColor`}),i(`path`,{d:`M165.78 233.66a2 2 0 0 0-3.38 1a96 96 0 0 0 115 115a2 2 0 0 0 1-3.38z`,fill:`currentColor`}))}}),F=T(`n-input`),de=y(`input`,`
 max-width: 100%;
 cursor: text;
 line-height: 1.5;
 z-index: auto;
 outline: none;
 box-sizing: border-box;
 position: relative;
 display: inline-flex;
 border-radius: var(--n-border-radius);
 background-color: var(--n-color);
 transition: background-color .3s var(--n-bezier);
 font-size: var(--n-font-size);
 font-weight: var(--n-font-weight);
 --n-padding-vertical: calc((var(--n-height) - 1.5 * var(--n-font-size)) / 2);
`,[C(`input, textarea`,`
 overflow: hidden;
 flex-grow: 1;
 position: relative;
 `),C(`input-el, textarea-el, input-mirror, textarea-mirror, separator, placeholder`,`
 box-sizing: border-box;
 font-size: inherit;
 line-height: 1.5;
 font-family: inherit;
 border: none;
 outline: none;
 background-color: #0000;
 text-align: inherit;
 transition:
 -webkit-text-fill-color .3s var(--n-bezier),
 caret-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 text-decoration-color .3s var(--n-bezier);
 `),C(`input-el, textarea-el`,`
 -webkit-appearance: none;
 scrollbar-width: none;
 width: 100%;
 min-width: 0;
 text-decoration-color: var(--n-text-decoration-color);
 color: var(--n-text-color);
 caret-color: var(--n-caret-color);
 background-color: transparent;
 `,[w(`&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb`,`
 width: 0;
 height: 0;
 display: none;
 `),w(`&::placeholder`,`
 color: #0000;
 -webkit-text-fill-color: transparent !important;
 `),w(`&:-webkit-autofill ~`,[C(`placeholder`,`display: none;`)])]),b(`round`,[v(`textarea`,`border-radius: calc(var(--n-height) / 2);`)]),C(`placeholder`,`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 overflow: hidden;
 color: var(--n-placeholder-color);
 `,[w(`span`,`
 width: 100%;
 display: inline-block;
 `)]),b(`textarea`,[C(`placeholder`,`overflow: visible;`)]),v(`autosize`,`width: 100%;`),b(`autosize`,[C(`textarea-el, input-el`,`
 position: absolute;
 top: 0;
 left: 0;
 height: 100%;
 `)]),y(`input-wrapper`,`
 overflow: hidden;
 display: inline-flex;
 flex-grow: 1;
 position: relative;
 padding-left: var(--n-padding-left);
 padding-right: var(--n-padding-right);
 `),C(`input-mirror`,`
 padding: 0;
 height: var(--n-height);
 line-height: var(--n-height);
 overflow: hidden;
 visibility: hidden;
 position: static;
 white-space: pre;
 pointer-events: none;
 `),C(`input-el`,`
 padding: 0;
 height: var(--n-height);
 line-height: var(--n-height);
 `,[w(`&[type=password]::-ms-reveal`,`display: none;`),w(`+`,[C(`placeholder`,`
 display: flex;
 align-items: center; 
 `)])]),v(`textarea`,[C(`placeholder`,`white-space: nowrap;`)]),C(`eye`,`
 display: flex;
 align-items: center;
 justify-content: center;
 transition: color .3s var(--n-bezier);
 `),b(`textarea`,`width: 100%;`,[y(`input-word-count`,`
 position: absolute;
 right: var(--n-padding-right);
 bottom: var(--n-padding-vertical);
 `),b(`resizable`,[y(`input-wrapper`,`
 resize: vertical;
 min-height: var(--n-height);
 `)]),C(`textarea-el, textarea-mirror, placeholder`,`
 height: 100%;
 padding-left: 0;
 padding-right: 0;
 padding-top: var(--n-padding-vertical);
 padding-bottom: var(--n-padding-vertical);
 word-break: break-word;
 display: inline-block;
 vertical-align: bottom;
 box-sizing: border-box;
 line-height: var(--n-line-height-textarea);
 margin: 0;
 resize: none;
 white-space: pre-wrap;
 scroll-padding-block-end: var(--n-padding-vertical);
 `),C(`textarea-mirror`,`
 width: 100%;
 pointer-events: none;
 overflow: hidden;
 visibility: hidden;
 position: static;
 white-space: pre-wrap;
 overflow-wrap: break-word;
 `)]),b(`pair`,[C(`input-el, placeholder`,`text-align: center;`),C(`separator`,`
 display: flex;
 align-items: center;
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 white-space: nowrap;
 `,[y(`icon`,`
 color: var(--n-icon-color);
 `),y(`base-icon`,`
 color: var(--n-icon-color);
 `)])]),b(`disabled`,`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `,[C(`border`,`border: var(--n-border-disabled);`),C(`input-el, textarea-el`,`
 cursor: not-allowed;
 color: var(--n-text-color-disabled);
 text-decoration-color: var(--n-text-color-disabled);
 `),C(`placeholder`,`color: var(--n-placeholder-color-disabled);`),C(`separator`,`color: var(--n-text-color-disabled);`,[y(`icon`,`
 color: var(--n-icon-color-disabled);
 `),y(`base-icon`,`
 color: var(--n-icon-color-disabled);
 `)]),y(`input-word-count`,`
 color: var(--n-count-text-color-disabled);
 `),C(`suffix, prefix`,`color: var(--n-text-color-disabled);`,[y(`icon`,`
 color: var(--n-icon-color-disabled);
 `),y(`internal-icon`,`
 color: var(--n-icon-color-disabled);
 `)])]),v(`disabled`,[C(`eye`,`
 color: var(--n-icon-color);
 cursor: pointer;
 `,[w(`&:hover`,`
 color: var(--n-icon-color-hover);
 `),w(`&:active`,`
 color: var(--n-icon-color-pressed);
 `)]),w(`&:hover`,[C(`state-border`,`border: var(--n-border-hover);`)]),b(`focus`,`background-color: var(--n-color-focus);`,[C(`state-border`,`
 border: var(--n-border-focus);
 box-shadow: var(--n-box-shadow-focus);
 `)])]),C(`border, state-border`,`
 box-sizing: border-box;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 pointer-events: none;
 border-radius: inherit;
 border: var(--n-border);
 transition:
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `),C(`state-border`,`
 border-color: #0000;
 z-index: 1;
 `),C(`prefix`,`margin-right: 4px;`),C(`suffix`,`
 margin-left: 4px;
 `),C(`suffix, prefix`,`
 transition: color .3s var(--n-bezier);
 flex-wrap: nowrap;
 flex-shrink: 0;
 line-height: var(--n-height);
 white-space: nowrap;
 display: inline-flex;
 align-items: center;
 justify-content: center;
 color: var(--n-suffix-text-color);
 `,[y(`base-loading`,`
 font-size: var(--n-icon-size);
 margin: 0 2px;
 color: var(--n-loading-color);
 `),y(`base-clear`,`
 font-size: var(--n-icon-size);
 `,[C(`placeholder`,[y(`base-icon`,`
 transition: color .3s var(--n-bezier);
 color: var(--n-icon-color);
 font-size: var(--n-icon-size);
 `)])]),w(`>`,[y(`icon`,`
 transition: color .3s var(--n-bezier);
 color: var(--n-icon-color);
 font-size: var(--n-icon-size);
 `)]),y(`base-icon`,`
 font-size: var(--n-icon-size);
 `)]),y(`input-word-count`,`
 pointer-events: none;
 line-height: 1.5;
 font-size: .85em;
 color: var(--n-count-text-color);
 transition: color .3s var(--n-bezier);
 margin-left: 4px;
 font-variant: tabular-nums;
 `),[`warning`,`error`].map(e=>b(`${e}-status`,[v(`disabled`,[y(`base-loading`,`
 color: var(--n-loading-color-${e})
 `),C(`input-el, textarea-el`,`
 caret-color: var(--n-caret-color-${e});
 `),C(`state-border`,`
 border: var(--n-border-${e});
 `),w(`&:hover`,[C(`state-border`,`
 border: var(--n-border-hover-${e});
 `)]),w(`&:focus`,`
 background-color: var(--n-color-focus-${e});
 `,[C(`state-border`,`
 box-shadow: var(--n-box-shadow-focus-${e});
 border: var(--n-border-focus-${e});
 `)]),b(`focus`,`
 background-color: var(--n-color-focus-${e});
 `,[C(`state-border`,`
 box-shadow: var(--n-box-shadow-focus-${e});
 border: var(--n-border-focus-${e});
 `)])])]))]),fe=y(`input`,[b(`disabled`,[C(`input-el, textarea-el`,`
 -webkit-text-fill-color: var(--n-text-color-disabled);
 `)])]);f();function I(e){let t=0;for(let n of e)t++;return t}function L(e){return e===``||e==null}function pe(t){let n=e(null);function r(){let{value:e}=t;if(!e?.focus){a();return}let{selectionStart:r,selectionEnd:i,value:o}=e;if(r==null||i==null){a();return}n.value={start:r,end:i,beforeText:o.slice(0,r),afterText:o.slice(i)}}function i(){var e;let{value:r}=n,{value:i}=t;if(!r||!i)return;let{value:a}=i,{start:o,beforeText:s,afterText:c}=r,l=a.length;if(a.endsWith(c))l=a.length-c.length;else if(a.startsWith(s))l=s.length;else{let e=s[o-1],t=a.indexOf(e,o-1);t!==-1&&(l=t+1)}(e=i.setSelectionRange)==null||e.call(i,l,l)}function a(){n.value=null}return u(t,a),{recordCursor:r,restoreCursor:i}}f();var R=n({name:`InputWordCount`,setup(e,{slots:n}){let{mergedValueRef:r,maxlengthRef:o,mergedClsPrefixRef:s,countGraphemesRef:c}=a(F),l=t(()=>{let{value:e}=r;return e===null||Array.isArray(e)?0:(c.value||I)(e)});return()=>{let{value:e}=o,{value:t}=r;return i(`span`,{class:`${s.value}-input-word-count`},D(n.default,{value:t===null||Array.isArray(t)?``:t},()=>[e===void 0?l.value:`${l.value} / ${e}`]))}}});f();var z=n({name:`Input`,props:Object.assign(Object.assign({},x.props),{bordered:{type:Boolean,default:void 0},type:{type:String,default:`text`},placeholder:[Array,String],defaultValue:{type:[String,Array],default:null},value:[String,Array],disabled:{type:Boolean,default:void 0},size:String,rows:{type:[Number,String],default:3},round:Boolean,minlength:[String,Number],maxlength:[String,Number],clearable:Boolean,autosize:{type:[Boolean,Object],default:!1},pair:Boolean,separator:String,readonly:{type:[String,Boolean],default:!1},passivelyActivated:Boolean,showPasswordOn:String,stateful:{type:Boolean,default:!0},autofocus:Boolean,inputProps:Object,resizable:{type:Boolean,default:!0},showCount:Boolean,loading:{type:Boolean,default:void 0},allowInput:Function,renderCount:Function,onMousedown:Function,onKeydown:Function,onKeyup:[Function,Array],onInput:[Function,Array],onFocus:[Function,Array],onBlur:[Function,Array],onClick:[Function,Array],onChange:[Function,Array],onClear:[Function,Array],countGraphemes:Function,status:String,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],textDecoration:[String,Array],attrSize:{type:Number,default:20},onInputBlur:[Function,Array],onInputFocus:[Function,Array],onDeactivate:[Function,Array],onActivate:[Function,Array],onWrapperFocus:[Function,Array],onWrapperBlur:[Function,Array],internalDeactivateOnEnter:Boolean,internalForceFocus:Boolean,internalLoadingBeforeSuffix:{type:Boolean,default:!0},showPasswordToggle:Boolean}),slots:Object,setup(n){let{mergedClsPrefixRef:r,mergedBorderedRef:i,inlineThemeDisabled:a,mergedRtlRef:f,mergedComponentPropsRef:m}=ae(n),h=x(`Input`,`-input`,de,ue,n,r);se&&ie(`-input-safari`,fe,r);let v=e(null),y=e(null),b=e(null),S=e(null),C=e(null),w=e(null),T=e(null),E=pe(T),D=e(null),{localeRef:k}=le(`Input`),j=e(n.defaultValue),M=oe(l(n,`value`),j),N=ce(n,{mergedSize:e=>{let{size:t}=n;if(t)return t;let{mergedSize:r}=e||{};return r?.value?r.value:m?.value?.Input?.size||`medium`}}),{mergedSizeRef:P,mergedDisabledRef:I,mergedStatusRef:R}=N,z=e(!1),B=e(!1),V=e(!1),H=e(!1),U=null,W=t(()=>{let{placeholder:e,pair:t}=n;return t?Array.isArray(e)?e:e===void 0?[``,``]:[e,e]:e===void 0?[k.value.placeholder]:[e]}),me=t(()=>{let{value:e}=V,{value:t}=M,{value:n}=W;return!e&&(L(t)||Array.isArray(t)&&L(t[0]))&&n[0]}),he=t(()=>{let{value:e}=V,{value:t}=M,{value:n}=W;return!e&&n[1]&&(L(t)||Array.isArray(t)&&L(t[1]))}),G=A(()=>n.internalForceFocus||z.value),ge=A(()=>{if(I.value||n.readonly||!n.clearable||!G.value&&!B.value)return!1;let{value:e}=M,{value:t}=G;return n.pair?!!(Array.isArray(e)&&(e[0]||e[1]))&&(B.value||t):!!e&&(B.value||t)}),K=t(()=>{let{showPasswordOn:e}=n;if(e)return e;if(n.showPasswordToggle)return`click`}),q=e(!1),_e=t(()=>{let{textDecoration:e}=n;return e?Array.isArray(e)?e.map(e=>({textDecoration:e})):[{textDecoration:e}]:[``,``]}),ve=e(void 0),ye=()=>{if(n.type===`textarea`){let{autosize:e}=n;if(e&&(ve.value=D.value?.$el?.offsetWidth),!y.value||typeof e==`boolean`)return;let{paddingTop:t,paddingBottom:r,lineHeight:i}=window.getComputedStyle(y.value),a=Number(t.slice(0,-2)),o=Number(r.slice(0,-2)),s=Number(i.slice(0,-2)),{value:c}=b;if(!c)return;if(e.minRows){let t=Math.max(e.minRows,1),n=`${a+o+s*t}px`;c.style.minHeight=n}if(e.maxRows){let t=`${a+o+s*e.maxRows}px`;c.style.maxHeight=t}}},be=t(()=>{let{maxlength:e}=n;return e===void 0?void 0:Number(e)});o(()=>{let{value:e}=M;Array.isArray(e)||$(e)});let xe=ee().proxy;function J(e,t){let{onUpdateValue:r,"onUpdate:value":i,onInput:a}=n,{nTriggerFormInput:o}=N;r&&O(r,e,t),i&&O(i,e,t),a&&O(a,e,t),j.value=e,o()}function Y(e,t){let{onChange:r}=n,{nTriggerFormChange:i}=N;r&&O(r,e,t),j.value=e,i()}function Se(e){let{onBlur:t}=n,{nTriggerFormBlur:r}=N;t&&O(t,e),r()}function Ce(e){let{onFocus:t}=n,{nTriggerFormFocus:r}=N;t&&O(t,e),r()}function we(e){let{onClear:t}=n;t&&O(t,e)}function Te(e){let{onInputBlur:t}=n;t&&O(t,e)}function Ee(e){let{onInputFocus:t}=n;t&&O(t,e)}function De(){let{onDeactivate:e}=n;e&&O(e)}function Oe(){let{onActivate:e}=n;e&&O(e)}function ke(e){let{onClick:t}=n;t&&O(t,e)}function Ae(e){let{onWrapperFocus:t}=n;t&&O(t,e)}function je(e){let{onWrapperBlur:t}=n;t&&O(t,e)}function Me(){V.value=!0}function Ne(e){V.value=!1,e.target===w.value?X(e,1):X(e,0)}function X(e,t=0,r=`input`){let i=e.target.value;if($(i),e instanceof InputEvent&&!e.isComposing&&(V.value=!1),n.type===`textarea`){let{value:e}=D;e&&e.syncUnifiedContainer()}if(U=i,V.value)return;E.recordCursor();let a=Pe(i);if(a)if(!n.pair)r===`input`?J(i,{source:t}):Y(i,{source:t});else{let{value:e}=M;e=Array.isArray(e)?[e[0],e[1]]:[``,``],e[t]=i,r===`input`?J(e,{source:t}):Y(e,{source:t})}xe.$forceUpdate(),a||d(E.restoreCursor)}function Pe(e){let{countGraphemes:t,maxlength:r,minlength:i}=n;if(t){let n;if(r!==void 0&&(n===void 0&&(n=t(e)),n>Number(r))||i!==void 0&&(n===void 0&&(n=t(e)),n<Number(r)))return!1}let{allowInput:a}=n;return typeof a==`function`?a(e):!0}function Fe(e){Te(e),e.relatedTarget===v.value&&De(),e.relatedTarget!==null&&(e.relatedTarget===C.value||e.relatedTarget===w.value||e.relatedTarget===y.value)||(H.value=!1),Z(e,`blur`),T.value=null}function Ie(e,t){Ee(e),z.value=!0,H.value=!0,Oe(),Z(e,`focus`),t===0?T.value=C.value:t===1?T.value=w.value:t===2&&(T.value=y.value)}function Le(e){n.passivelyActivated&&(je(e),Z(e,`blur`))}function Re(e){n.passivelyActivated&&(z.value=!0,Ae(e),Z(e,`focus`))}function Z(e,t){e.relatedTarget!==null&&(e.relatedTarget===C.value||e.relatedTarget===w.value||e.relatedTarget===y.value||e.relatedTarget===v.value)||(t===`focus`?(Ce(e),z.value=!0):t===`blur`&&(Se(e),z.value=!1))}function ze(e,t){X(e,t,`change`)}function Be(e){ke(e)}function Ve(e){we(e),He()}function He(){n.pair?(J([``,``],{source:`clear`}),Y([``,``],{source:`clear`})):(J(``,{source:`clear`}),Y(``,{source:`clear`}))}function Ue(e){let{onMousedown:t}=n;t&&t(e);let{tagName:r}=e.target;if(r!==`INPUT`&&r!==`TEXTAREA`){if(n.resizable){let{value:t}=v;if(t){let{left:n,top:r,width:i,height:a}=t.getBoundingClientRect();if(n+i-14<e.clientX&&e.clientX<n+i&&r+a-14<e.clientY&&e.clientY<r+a)return}}e.preventDefault(),z.value||Ze()}}function We(){var e;B.value=!0,n.type===`textarea`&&((e=D.value)==null||e.handleMouseEnterWrapper())}function Ge(){var e;B.value=!1,n.type===`textarea`&&((e=D.value)==null||e.handleMouseLeaveWrapper())}function Ke(){I.value||K.value===`click`&&(q.value=!q.value)}function qe(e){if(I.value)return;e.preventDefault();let t=e=>{e.preventDefault(),p(`mouseup`,document,t)};if(g(`mouseup`,document,t),K.value!==`mousedown`)return;q.value=!0;let n=()=>{q.value=!1,p(`mouseup`,document,n)};g(`mouseup`,document,n)}function Je(e){n.onKeyup&&O(n.onKeyup,e)}function Ye(e){switch(n.onKeydown&&O(n.onKeydown,e),e.key){case`Escape`:Q();break;case`Enter`:Xe(e);break}}function Xe(e){var t,r;if(n.passivelyActivated){let{value:i}=H;if(i){n.internalDeactivateOnEnter&&Q();return}e.preventDefault(),n.type===`textarea`?(t=y.value)==null||t.focus():(r=C.value)==null||r.focus()}}function Q(){n.passivelyActivated&&(H.value=!1,d(()=>{var e;(e=v.value)==null||e.focus()}))}function Ze(){var e,t,r;I.value||(n.passivelyActivated?(e=v.value)==null||e.focus():((t=y.value)==null||t.focus(),(r=C.value)==null||r.focus()))}function Qe(){v.value?.contains(document.activeElement)&&document.activeElement.blur()}function $e(){var e,t;(e=y.value)==null||e.select(),(t=C.value)==null||t.select()}function et(){I.value||(y.value?y.value.focus():C.value&&C.value.focus())}function tt(){let{value:e}=v;e?.contains(document.activeElement)&&e!==document.activeElement&&Q()}function nt(e){if(n.type===`textarea`){let{value:t}=y;t?.scrollTo(e)}else{let{value:t}=C;t?.scrollTo(e)}}function $(e){let{type:t,pair:r,autosize:i}=n;if(!r&&i)if(t===`textarea`){let{value:t}=b;t&&(t.textContent=`${e??``}\r\n`)}else{let{value:t}=S;t&&(e?t.textContent=e:t.innerHTML=`&nbsp;`)}}function rt(){ye()}let it=e({top:`0`});function at(e){var t;let{scrollTop:n}=e.target;it.value.top=`${-n}px`,(t=D.value)==null||t.syncUnifiedContainer()}let ot=null;s(()=>{let{autosize:e,type:t}=n;e&&t===`textarea`?ot=u(M,e=>{!Array.isArray(e)&&e!==U&&$(e)}):ot?.()});let st=null;s(()=>{n.type===`textarea`?st=u(M,e=>{var t;!Array.isArray(e)&&e!==U&&((t=D.value)==null||t.syncUnifiedContainer())}):st?.()}),c(F,{mergedValueRef:M,maxlengthRef:be,mergedClsPrefixRef:r,countGraphemesRef:l(n,`countGraphemes`)});let ct={wrapperElRef:v,inputElRef:C,textareaElRef:y,isCompositing:V,clear:He,focus:Ze,blur:Qe,select:$e,deactivate:tt,activate:et,scrollTo:nt},lt=ne(`Input`,f,r),ut=t(()=>{let{value:e}=P,{common:{cubicBezierEaseInOut:t},self:{color:n,borderRadius:r,textColor:i,caretColor:a,caretColorError:o,caretColorWarning:s,textDecorationColor:c,border:l,borderDisabled:u,borderHover:d,borderFocus:f,placeholderColor:ee,placeholderColorDisabled:p,lineHeightTextarea:m,colorDisabled:g,colorFocus:v,textColorDisabled:y,boxShadowFocus:b,iconSize:x,colorFocusWarning:ne,boxShadowFocusWarning:re,borderWarning:ie,borderFocusWarning:S,borderHoverWarning:ae,colorFocusError:C,boxShadowFocusError:w,borderError:T,borderFocusError:E,borderHoverError:D,clearSize:O,clearColor:k,clearColorHover:A,clearColorPressed:oe,iconColor:se,iconColorDisabled:ce,suffixTextColor:le,countTextColor:j,countTextColorDisabled:M,iconColorHover:N,iconColorPressed:ue,loadingColor:F,loadingColorError:de,loadingColorWarning:fe,fontWeight:I,[_(`padding`,e)]:L,[_(`fontSize`,e)]:pe,[_(`height`,e)]:R}}=h.value,{left:z,right:B}=te(L);return{"--n-bezier":t,"--n-count-text-color":j,"--n-count-text-color-disabled":M,"--n-color":n,"--n-font-size":pe,"--n-font-weight":I,"--n-border-radius":r,"--n-height":R,"--n-padding-left":z,"--n-padding-right":B,"--n-text-color":i,"--n-caret-color":a,"--n-text-decoration-color":c,"--n-border":l,"--n-border-disabled":u,"--n-border-hover":d,"--n-border-focus":f,"--n-placeholder-color":ee,"--n-placeholder-color-disabled":p,"--n-icon-size":x,"--n-line-height-textarea":m,"--n-color-disabled":g,"--n-color-focus":v,"--n-text-color-disabled":y,"--n-box-shadow-focus":b,"--n-loading-color":F,"--n-caret-color-warning":s,"--n-color-focus-warning":ne,"--n-box-shadow-focus-warning":re,"--n-border-warning":ie,"--n-border-focus-warning":S,"--n-border-hover-warning":ae,"--n-loading-color-warning":fe,"--n-caret-color-error":o,"--n-color-focus-error":C,"--n-box-shadow-focus-error":w,"--n-border-error":T,"--n-border-focus-error":E,"--n-border-hover-error":D,"--n-loading-color-error":de,"--n-clear-color":k,"--n-clear-size":O,"--n-clear-color-hover":A,"--n-clear-color-pressed":oe,"--n-icon-color":se,"--n-icon-color-hover":N,"--n-icon-color-pressed":ue,"--n-icon-color-disabled":ce,"--n-suffix-text-color":le}}),dt=a?re(`input`,t(()=>{let{value:e}=P;return e[0]}),ut,n):void 0;return Object.assign(Object.assign({},ct),{wrapperElRef:v,inputElRef:C,inputMirrorElRef:S,inputEl2Ref:w,textareaElRef:y,textareaMirrorElRef:b,textareaScrollbarInstRef:D,rtlEnabled:lt,uncontrolledValue:j,mergedValue:M,passwordVisible:q,mergedPlaceholder:W,showPlaceholder1:me,showPlaceholder2:he,mergedFocus:G,isComposing:V,activated:H,showClearButton:ge,mergedSize:P,mergedDisabled:I,textDecorationStyle:_e,mergedClsPrefix:r,mergedBordered:i,mergedShowPasswordOn:K,placeholderStyle:it,mergedStatus:R,textAreaScrollContainerWidth:ve,handleTextAreaScroll:at,handleCompositionStart:Me,handleCompositionEnd:Ne,handleInput:X,handleInputBlur:Fe,handleInputFocus:Ie,handleWrapperBlur:Le,handleWrapperFocus:Re,handleMouseEnter:We,handleMouseLeave:Ge,handleMouseDown:Ue,handleChange:ze,handleClick:Be,handleClear:Ve,handlePasswordToggleClick:Ke,handlePasswordToggleMousedown:qe,handleWrapperKeydown:Ye,handleWrapperKeyup:Je,handleTextAreaMirrorResize:rt,getTextareaScrollContainer:()=>y.value,mergedTheme:h,cssVars:a?void 0:ut,themeClass:dt?.themeClass,onRender:dt?.onRender})},render(){let{mergedClsPrefix:e,mergedStatus:t,themeClass:n,type:a,countGraphemes:o,onRender:s}=this,c=this.$slots;return s?.(),i(`div`,{ref:`wrapperElRef`,class:[`${e}-input`,`${e}-input--${this.mergedSize}-size`,n,t&&`${e}-input--${t}-status`,{[`${e}-input--rtl`]:this.rtlEnabled,[`${e}-input--disabled`]:this.mergedDisabled,[`${e}-input--textarea`]:a===`textarea`,[`${e}-input--resizable`]:this.resizable&&!this.autosize,[`${e}-input--autosize`]:this.autosize,[`${e}-input--round`]:this.round&&a!==`textarea`,[`${e}-input--pair`]:this.pair,[`${e}-input--focus`]:this.mergedFocus,[`${e}-input--stateful`]:this.stateful}],style:this.cssVars,tabindex:!this.mergedDisabled&&this.passivelyActivated&&!this.activated?0:void 0,onFocus:this.handleWrapperFocus,onBlur:this.handleWrapperBlur,onClick:this.handleClick,onMousedown:this.handleMouseDown,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd,onKeyup:this.handleWrapperKeyup,onKeydown:this.handleWrapperKeydown},i(`div`,{class:`${e}-input-wrapper`},E(c.prefix,t=>t&&i(`div`,{class:`${e}-input__prefix`},t)),a===`textarea`?i(h,{ref:`textareaScrollbarInstRef`,class:`${e}-input__textarea`,container:this.getTextareaScrollContainer,theme:this.theme?.peers?.Scrollbar,themeOverrides:this.themeOverrides?.peers?.Scrollbar,triggerDisplayManually:!0,useUnifiedContainer:!0,internalHoistYRail:!0},{default:()=>{let{textAreaScrollContainerWidth:t}=this,n={width:this.autosize&&t&&`${t}px`};return i(r,null,i(`textarea`,Object.assign({},this.inputProps,{ref:`textareaElRef`,class:[`${e}-input__textarea-el`,this.inputProps?.class],autofocus:this.autofocus,rows:Number(this.rows),placeholder:this.placeholder,value:this.mergedValue,disabled:this.mergedDisabled,maxlength:o?void 0:this.maxlength,minlength:o?void 0:this.minlength,readonly:this.readonly,tabindex:this.passivelyActivated&&!this.activated?-1:void 0,style:[this.textDecorationStyle[0],this.inputProps?.style,n],onBlur:this.handleInputBlur,onFocus:e=>{this.handleInputFocus(e,2)},onInput:this.handleInput,onChange:this.handleChange,onScroll:this.handleTextAreaScroll})),this.showPlaceholder1?i(`div`,{class:`${e}-input__placeholder`,style:[this.placeholderStyle,n],key:`placeholder`},this.mergedPlaceholder[0]):null,this.autosize?i(m,{onResize:this.handleTextAreaMirrorResize},{default:()=>i(`div`,{ref:`textareaMirrorElRef`,class:`${e}-input__textarea-mirror`,key:`mirror`})}):null)}}):i(`div`,{class:`${e}-input__input`},i(`input`,Object.assign({type:a===`password`&&this.mergedShowPasswordOn&&this.passwordVisible?`text`:a},this.inputProps,{ref:`inputElRef`,class:[`${e}-input__input-el`,this.inputProps?.class],style:[this.textDecorationStyle[0],this.inputProps?.style],tabindex:this.passivelyActivated&&!this.activated?-1:this.inputProps?.tabindex,placeholder:this.mergedPlaceholder[0],disabled:this.mergedDisabled,maxlength:o?void 0:this.maxlength,minlength:o?void 0:this.minlength,value:Array.isArray(this.mergedValue)?this.mergedValue[0]:this.mergedValue,readonly:this.readonly,autofocus:this.autofocus,size:this.attrSize,onBlur:this.handleInputBlur,onFocus:e=>{this.handleInputFocus(e,0)},onInput:e=>{this.handleInput(e,0)},onChange:e=>{this.handleChange(e,0)}})),this.showPlaceholder1?i(`div`,{class:`${e}-input__placeholder`},i(`span`,null,this.mergedPlaceholder[0])):null,this.autosize?i(`div`,{class:`${e}-input__input-mirror`,key:`mirror`,ref:`inputMirrorElRef`},`\xA0`):null),!this.pair&&E(c.suffix,t=>t||this.clearable||this.showCount||this.mergedShowPasswordOn||this.loading!==void 0?i(`div`,{class:`${e}-input__suffix`},[E(c[`clear-icon-placeholder`],t=>(this.clearable||t)&&i(j,{clsPrefix:e,show:this.showClearButton,onClear:this.handleClear},{placeholder:()=>t,icon:()=>{var e;return(e=this.$slots)[`clear-icon`]?.call(e)}})),this.internalLoadingBeforeSuffix?null:t,this.loading===void 0?null:i(M,{clsPrefix:e,loading:this.loading,showArrow:!1,showClear:!1,style:this.cssVars}),this.internalLoadingBeforeSuffix?t:null,this.showCount&&this.type!==`textarea`?i(R,null,{default:e=>{let{renderCount:t}=this;return t?t(e):c.count?.call(c,e)}}):null,this.mergedShowPasswordOn&&this.type===`password`?i(`div`,{class:`${e}-input__eye`,onMousedown:this.handlePasswordToggleMousedown,onClick:this.handlePasswordToggleClick},this.passwordVisible?k(c[`password-visible-icon`],()=>[i(S,{clsPrefix:e},{default:()=>i(N,null)})]):k(c[`password-invisible-icon`],()=>[i(S,{clsPrefix:e},{default:()=>i(P,null)})])):null]):null)),this.pair?i(`span`,{class:`${e}-input__separator`},k(c.separator,()=>[this.separator])):null,this.pair?i(`div`,{class:`${e}-input-wrapper`},i(`div`,{class:`${e}-input__input`},i(`input`,{ref:`inputEl2Ref`,type:this.type,class:`${e}-input__input-el`,tabindex:this.passivelyActivated&&!this.activated?-1:void 0,placeholder:this.mergedPlaceholder[1],disabled:this.mergedDisabled,maxlength:o?void 0:this.maxlength,minlength:o?void 0:this.minlength,value:Array.isArray(this.mergedValue)?this.mergedValue[1]:void 0,readonly:this.readonly,style:this.textDecorationStyle[1],onBlur:this.handleInputBlur,onFocus:e=>{this.handleInputFocus(e,1)},onInput:e=>{this.handleInput(e,1)},onChange:e=>{this.handleChange(e,1)}}),this.showPlaceholder2?i(`div`,{class:`${e}-input__placeholder`},i(`span`,null,this.mergedPlaceholder[1])):null),E(c.suffix,t=>(this.clearable||t)&&i(`div`,{class:`${e}-input__suffix`},[this.clearable&&i(j,{clsPrefix:e,show:this.showClearButton,onClear:this.handleClear},{icon:()=>c[`clear-icon`]?.call(c),placeholder:()=>c[`clear-icon-placeholder`]?.call(c)}),t]))):null,this.mergedBordered?i(`div`,{class:`${e}-input__border`}):null,this.mergedBordered?i(`div`,{class:`${e}-input__state-border`}):null,this.showCount&&a===`textarea`?i(R,null,{default:e=>{let{renderCount:t}=this;return t?t(e):c.count?.call(c,e)}}):null)}});export{z as t};