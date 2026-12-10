import{Dt as e,O as t,R as n,V as r,X as i,Z as a,jt as o,l as s,mt as c,q as l,s as u}from"./vendor-vue-DWPVDMYX.js";import{c as d,i as f,s as p,t as m}from"./use-adjusted-to-CqjcwzWd.js";import{l as h,u as g}from"./Scrollbar-C2_Btqoz.js";import{F as _,O as v,S as y,T as b,c as x,f as S,k as C,p as w,w as T,x as E}from"./light-DpwAPC3D.js";import{o as D,r as O}from"./resolve-slot-che0Bk1I.js";import{t as ee}from"./use-merged-state-B3IceA5s.js";import{t as te}from"./use-form-item-iyXDxg2p.js";import{t as k}from"./fade-in-scale-up.cssr-CEGm8PaS.js";import{t as ne}from"./light-Bbjxz___.js";u();var re=E([y(`slider`,`
 display: block;
 padding: calc((var(--n-handle-size) - var(--n-rail-height)) / 2) 0;
 position: relative;
 z-index: 0;
 width: 100%;
 cursor: pointer;
 user-select: none;
 -webkit-user-select: none;
 `,[b(`reverse`,[y(`slider-handles`,[y(`slider-handle-wrapper`,`
 transform: translate(50%, -50%);
 `)]),y(`slider-dots`,[y(`slider-dot`,`
 transform: translateX(50%, -50%);
 `)]),b(`vertical`,[y(`slider-handles`,[y(`slider-handle-wrapper`,`
 transform: translate(-50%, -50%);
 `)]),y(`slider-marks`,[y(`slider-mark`,`
 transform: translateY(calc(-50% + var(--n-dot-height) / 2));
 `)]),y(`slider-dots`,[y(`slider-dot`,`
 transform: translateX(-50%) translateY(0);
 `)])])]),b(`vertical`,`
 box-sizing: content-box;
 padding: 0 calc((var(--n-handle-size) - var(--n-rail-height)) / 2);
 width: var(--n-rail-width-vertical);
 height: 100%;
 `,[y(`slider-handles`,`
 top: calc(var(--n-handle-size) / 2);
 right: 0;
 bottom: calc(var(--n-handle-size) / 2);
 left: 0;
 `,[y(`slider-handle-wrapper`,`
 top: unset;
 left: 50%;
 transform: translate(-50%, 50%);
 `)]),y(`slider-rail`,`
 height: 100%;
 `,[T(`fill`,`
 top: unset;
 right: 0;
 bottom: unset;
 left: 0;
 `)]),b(`with-mark`,`
 width: var(--n-rail-width-vertical);
 margin: 0 32px 0 8px;
 `),y(`slider-marks`,`
 top: calc(var(--n-handle-size) / 2);
 right: unset;
 bottom: calc(var(--n-handle-size) / 2);
 left: 22px;
 font-size: var(--n-mark-font-size);
 `,[y(`slider-mark`,`
 transform: translateY(50%);
 white-space: nowrap;
 `)]),y(`slider-dots`,`
 top: calc(var(--n-handle-size) / 2);
 right: unset;
 bottom: calc(var(--n-handle-size) / 2);
 left: 50%;
 `,[y(`slider-dot`,`
 transform: translateX(-50%) translateY(50%);
 `)])]),b(`disabled`,`
 cursor: not-allowed;
 opacity: var(--n-opacity-disabled);
 `,[y(`slider-handle`,`
 cursor: not-allowed;
 `)]),b(`with-mark`,`
 width: 100%;
 margin: 8px 0 32px 0;
 `),E(`&:hover`,[y(`slider-rail`,{backgroundColor:`var(--n-rail-color-hover)`},[T(`fill`,{backgroundColor:`var(--n-fill-color-hover)`})]),y(`slider-handle`,{boxShadow:`var(--n-handle-box-shadow-hover)`})]),b(`active`,[y(`slider-rail`,{backgroundColor:`var(--n-rail-color-hover)`},[T(`fill`,{backgroundColor:`var(--n-fill-color-hover)`})]),y(`slider-handle`,{boxShadow:`var(--n-handle-box-shadow-hover)`})]),y(`slider-marks`,`
 position: absolute;
 top: 18px;
 left: calc(var(--n-handle-size) / 2);
 right: calc(var(--n-handle-size) / 2);
 `,[y(`slider-mark`,`
 position: absolute;
 transform: translateX(-50%);
 white-space: nowrap;
 `)]),y(`slider-rail`,`
 width: 100%;
 position: relative;
 height: var(--n-rail-height);
 background-color: var(--n-rail-color);
 transition: background-color .3s var(--n-bezier);
 border-radius: calc(var(--n-rail-height) / 2);
 `,[T(`fill`,`
 position: absolute;
 top: 0;
 bottom: 0;
 border-radius: calc(var(--n-rail-height) / 2);
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-fill-color);
 `)]),y(`slider-handles`,`
 position: absolute;
 top: 0;
 right: calc(var(--n-handle-size) / 2);
 bottom: 0;
 left: calc(var(--n-handle-size) / 2);
 `,[y(`slider-handle-wrapper`,`
 outline: none;
 position: absolute;
 top: 50%;
 transform: translate(-50%, -50%);
 cursor: pointer;
 display: flex;
 `,[y(`slider-handle`,`
 height: var(--n-handle-size);
 width: var(--n-handle-size);
 border-radius: 50%;
 overflow: hidden;
 transition: box-shadow .2s var(--n-bezier), background-color .3s var(--n-bezier);
 background-color: var(--n-handle-color);
 box-shadow: var(--n-handle-box-shadow);
 `,[E(`&:hover`,`
 box-shadow: var(--n-handle-box-shadow-hover);
 `)]),E(`&:focus`,[y(`slider-handle`,`
 box-shadow: var(--n-handle-box-shadow-focus);
 `,[E(`&:hover`,`
 box-shadow: var(--n-handle-box-shadow-active);
 `)])])])]),y(`slider-dots`,`
 position: absolute;
 top: 50%;
 left: calc(var(--n-handle-size) / 2);
 right: calc(var(--n-handle-size) / 2);
 `,[b(`transition-disabled`,[y(`slider-dot`,`transition: none;`)]),y(`slider-dot`,`
 transition:
 border-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 position: absolute;
 transform: translate(-50%, -50%);
 height: var(--n-dot-height);
 width: var(--n-dot-width);
 border-radius: var(--n-dot-border-radius);
 overflow: hidden;
 box-sizing: border-box;
 border: var(--n-dot-border);
 background-color: var(--n-dot-color);
 `,[b(`active`,`border: var(--n-dot-border-active);`)])])]),y(`slider-handle-indicator`,`
 font-size: var(--n-font-size);
 padding: 6px 10px;
 border-radius: var(--n-indicator-border-radius);
 color: var(--n-indicator-text-color);
 background-color: var(--n-indicator-color);
 box-shadow: var(--n-indicator-box-shadow);
 `,[k()]),y(`slider-handle-indicator`,`
 font-size: var(--n-font-size);
 padding: 6px 10px;
 border-radius: var(--n-indicator-border-radius);
 color: var(--n-indicator-text-color);
 background-color: var(--n-indicator-color);
 box-shadow: var(--n-indicator-box-shadow);
 `,[b(`top`,`
 margin-bottom: 12px;
 `),b(`right`,`
 margin-left: 12px;
 `),b(`bottom`,`
 margin-top: 12px;
 `),b(`left`,`
 margin-right: 12px;
 `),k()]),v(y(`slider`,[y(`slider-dot`,`background-color: var(--n-dot-color-modal);`)])),C(y(`slider`,[y(`slider-dot`,`background-color: var(--n-dot-color-popover);`)]))]);function A(e){return window.TouchEvent&&e instanceof window.TouchEvent}function j(){let e=new Map;return a(()=>{e.clear()}),[e,t=>n=>{e.set(t,n)}]}u();var ie=0,M=n({name:`Slider`,props:Object.assign(Object.assign({},x.props),{to:m.propTo,defaultValue:{type:[Number,Array],default:0},marks:Object,disabled:{type:Boolean,default:void 0},formatTooltip:Function,keyboard:{type:Boolean,default:!0},min:{type:Number,default:0},max:{type:Number,default:100},step:{type:[Number,String],default:1},range:Boolean,value:[Number,Array],placement:String,showTooltip:{type:Boolean,default:void 0},tooltip:{type:Boolean,default:!0},vertical:Boolean,reverse:Boolean,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onDragstart:[Function],onDragend:[Function]}),slots:Object,setup(n){let{mergedClsPrefixRef:r,namespaceRef:a,inlineThemeDisabled:s}=w(n),u=x(`Slider`,`-slider`,re,ne,n,r),d=e(null),[f,p]=j(),[v,y]=j(),b=e(new Set),C=te(n),{mergedDisabledRef:T}=C,E=t(()=>{let{step:e}=n;if(Number(e)<=0||e===`mark`)return 0;let t=e.toString(),r=0;return t.includes(`.`)&&(r=t.length-t.indexOf(`.`)-1),r}),O=e(n.defaultValue),k=ee(o(n,`value`),O),M=t(()=>{let{value:e}=k;return(n.range?e:[e]).map(K)}),N=t(()=>M.value.length>2),ae=t(()=>n.placement===void 0?n.vertical?`right`:`top`:n.placement),P=t(()=>{let{marks:e}=n;return e?Object.keys(e).map(Number.parseFloat):null}),F=e(-1),I=e(-1),L=e(-1),R=e(!1),z=e(!1),B=t(()=>{let{vertical:e,reverse:t}=n;return e?t?`top`:`bottom`:t?`right`:`left`}),oe=t(()=>{if(N.value)return;let e=M.value,t=q(n.range?Math.min(...e):n.min),r=q(n.range?Math.max(...e):e[0]),{value:i}=B;return n.vertical?{[i]:`${t}%`,height:`${r-t}%`}:{[i]:`${t}%`,width:`${r-t}%`}}),se=t(()=>{let e=[],{marks:t}=n;if(t){let r=M.value.slice();r.sort((e,t)=>e-t);let{value:i}=B,{value:a}=N,{range:o}=n,s=a?()=>!1:e=>o?e>=r[0]&&e<=r[r.length-1]:e<=r[0];for(let n of Object.keys(t)){let r=Number(n);e.push({active:s(r),key:r,label:t[n],style:{[i]:`${q(r)}%`}})}}return e});function ce(e,t){let n=q(e),{value:r}=B;return{[r]:`${n}%`,zIndex:+(t===F.value)}}function V(e){return n.showTooltip||L.value===e||F.value===e&&R.value}function le(e){return R.value?!(F.value===e&&I.value===e):!0}function ue(e){var t;~e&&(F.value=e,(t=f.get(e))==null||t.focus())}function de(){v.forEach((e,t)=>{V(t)&&e.syncPosition()})}function H(e){let{"onUpdate:value":t,onUpdateValue:r}=n,{nTriggerFormInput:i,nTriggerFormChange:a}=C;r&&D(r,e),t&&D(t,e),O.value=e,i(),a()}function U(e){let{range:t}=n;if(t){if(Array.isArray(e)){let{value:t}=M;e.join()!==t.join()&&H(e)}}else Array.isArray(e)||M.value[0]!==e&&H(e)}function W(e,t){if(n.range){let n=M.value.slice();n.splice(t,1,e),U(n)}else U(e)}function G(e,t,r){let i=r!==void 0;r||(r=e-t>0?1:-1);let a=P.value||[],{step:o}=n;if(o===`mark`){let n=J(e,a.concat(t),i?r:void 0);return n?n.value:t}if(o<=0)return t;let{value:s}=E,c;if(i){let e=Number((t/o).toFixed(s)),n=Math.floor(e),i=e>n?n:n-1,l=e<n?n:n+1;c=J(t,[Number((i*o).toFixed(s)),Number((l*o).toFixed(s)),...a],r)}else{let t=pe(e);c=J(e,[...a,t])}return c?K(c.value):t}function K(e){return Math.min(n.max,Math.max(n.min,e))}function q(e){let{max:t,min:r}=n;return(e-r)/(t-r)*100}function fe(e){let{max:t,min:r}=n;return r+(t-r)*e}function pe(e){let{step:t,min:r}=n;if(Number(t)<=0||t===`mark`)return e;let i=Math.round((e-r)/t)*t+r;return Number(i.toFixed(E.value))}function J(e,t=P.value,n){if(!t?.length)return null;let r=null,i=-1;for(;++i<t.length;){let a=t[i]-e,o=Math.abs(a);(n===void 0||a*n>0)&&(r===null||o<r.distance)&&(r={index:i,distance:o,value:t[i]})}return r}function Y(e){let t=d.value;if(!t)return;let r=A(e)?e.touches[0]:e,i=t.getBoundingClientRect(),a;return a=n.vertical?(i.bottom-r.clientY)/i.height:(r.clientX-i.left)/i.width,n.reverse&&(a=1-a),fe(a)}function me(e){if(T.value||!n.keyboard)return;let{vertical:t,reverse:r}=n;switch(e.key){case`ArrowUp`:e.preventDefault(),X(t&&r?-1:1);break;case`ArrowRight`:e.preventDefault(),X(!t&&r?-1:1);break;case`ArrowDown`:e.preventDefault(),X(t&&r?1:-1);break;case`ArrowLeft`:e.preventDefault(),X(!t&&r?1:-1);break}}function X(e){let t=F.value;if(t===-1)return;let{step:r}=n,i=M.value[t];W(G(Number(r)<=0||r===`mark`?i:i+r*e,i,e>0?1:-1),t)}function he(e){if(T.value||!A(e)&&e.button!==ie)return;let t=Y(e);if(t===void 0)return;let r=M.value.slice(),i=n.range?J(t,r)?.index??-1:0;i!==-1&&(e.preventDefault(),ue(i),ge(),W(G(t,M.value[i]),i))}function ge(){R.value||(R.value=!0,n.onDragstart&&D(n.onDragstart),g(`touchend`,document,$),g(`mouseup`,document,$),g(`touchmove`,document,Q),g(`mousemove`,document,Q))}function Z(){R.value&&(R.value=!1,n.onDragend&&D(n.onDragend),h(`touchend`,document,$),h(`mouseup`,document,$),h(`touchmove`,document,Q),h(`mousemove`,document,Q))}function Q(e){let{value:t}=F;if(!R.value||t===-1){Z();return}let n=Y(e);n!==void 0&&W(G(n,M.value[t]),t)}function $(){Z()}function _e(e){F.value=e,T.value||(L.value=e)}function ve(e){F.value===e&&(F.value=-1,Z()),L.value===e&&(L.value=-1)}function ye(e){L.value=e}function be(e){L.value===e&&(L.value=-1)}c(F,(e,t)=>void l(()=>I.value=t)),c(k,()=>{if(n.marks){if(z.value)return;z.value=!0,l(()=>{z.value=!1})}l(de)}),i(()=>{Z()});let xe=t(()=>{let{self:{markFontSize:e,railColor:t,railColorHover:n,fillColor:r,fillColorHover:i,handleColor:a,opacityDisabled:o,dotColor:s,dotColorModal:c,handleBoxShadow:l,handleBoxShadowHover:d,handleBoxShadowActive:f,handleBoxShadowFocus:p,dotBorder:m,dotBoxShadow:h,railHeight:g,railWidthVertical:_,handleSize:v,dotHeight:y,dotWidth:b,dotBorderRadius:x,fontSize:S,dotBorderActive:C,dotColorPopover:w},common:{cubicBezierEaseInOut:T}}=u.value;return{"--n-bezier":T,"--n-dot-border":m,"--n-dot-border-active":C,"--n-dot-border-radius":x,"--n-dot-box-shadow":h,"--n-dot-color":s,"--n-dot-color-modal":c,"--n-dot-color-popover":w,"--n-dot-height":y,"--n-dot-width":b,"--n-fill-color":r,"--n-fill-color-hover":i,"--n-font-size":S,"--n-handle-box-shadow":l,"--n-handle-box-shadow-active":f,"--n-handle-box-shadow-focus":p,"--n-handle-box-shadow-hover":d,"--n-handle-color":a,"--n-handle-size":v,"--n-opacity-disabled":o,"--n-rail-color":t,"--n-rail-color-hover":n,"--n-rail-height":g,"--n-rail-width-vertical":_,"--n-mark-font-size":e}}),Se=s?S(`slider`,void 0,xe,n):void 0,Ce=t(()=>{let{self:{fontSize:e,indicatorColor:t,indicatorBoxShadow:n,indicatorTextColor:r,indicatorBorderRadius:i}}=u.value;return{"--n-font-size":e,"--n-indicator-border-radius":i,"--n-indicator-box-shadow":n,"--n-indicator-color":t,"--n-indicator-text-color":r}}),we=s?S(`slider-indicator`,void 0,Ce,n):void 0;return{mergedClsPrefix:r,namespace:a,uncontrolledValue:O,mergedValue:k,mergedDisabled:T,mergedPlacement:ae,isMounted:_(),adjustedTo:m(n),dotTransitionDisabled:z,markInfos:se,isShowTooltip:V,shouldKeepTooltipTransition:le,handleRailRef:d,setHandleRefs:p,setFollowerRefs:y,fillStyle:oe,getHandleStyle:ce,activeIndex:F,arrifiedValues:M,followerEnabledIndexSet:b,handleRailMouseDown:he,handleHandleFocus:_e,handleHandleBlur:ve,handleHandleMouseEnter:ye,handleHandleMouseLeave:be,handleRailKeyDown:me,indicatorCssVars:s?void 0:Ce,indicatorThemeClass:we?.themeClass,indicatorOnRender:we?.onRender,cssVars:s?void 0:xe,themeClass:Se?.themeClass,onRender:Se?.onRender}},render(){var e;let{mergedClsPrefix:t,themeClass:n,formatTooltip:i}=this;return(e=this.onRender)==null||e.call(this),r(`div`,{class:[`${t}-slider`,n,{[`${t}-slider--disabled`]:this.mergedDisabled,[`${t}-slider--active`]:this.activeIndex!==-1,[`${t}-slider--with-mark`]:this.marks,[`${t}-slider--vertical`]:this.vertical,[`${t}-slider--reverse`]:this.reverse}],style:this.cssVars,onKeydown:this.handleRailKeyDown,onMousedown:this.handleRailMouseDown,onTouchstart:this.handleRailMouseDown},r(`div`,{class:`${t}-slider-rail`},r(`div`,{class:`${t}-slider-rail__fill`,style:this.fillStyle}),this.marks?r(`div`,{class:[`${t}-slider-dots`,this.dotTransitionDisabled&&`${t}-slider-dots--transition-disabled`]},this.markInfos.map(e=>r(`div`,{key:e.key,class:[`${t}-slider-dot`,{[`${t}-slider-dot--active`]:e.active}],style:e.style}))):null,r(`div`,{ref:`handleRailRef`,class:`${t}-slider-handles`},this.arrifiedValues.map((e,n)=>{let a=this.isShowTooltip(n);return r(d,null,{default:()=>[r(p,null,{default:()=>r(`div`,{ref:this.setHandleRefs(n),class:`${t}-slider-handle-wrapper`,tabindex:this.mergedDisabled?-1:0,role:`slider`,"aria-valuenow":e,"aria-valuemin":this.min,"aria-valuemax":this.max,"aria-orientation":this.vertical?`vertical`:`horizontal`,"aria-disabled":this.disabled,style:this.getHandleStyle(e,n),onFocus:()=>{this.handleHandleFocus(n)},onBlur:()=>{this.handleHandleBlur(n)},onMouseenter:()=>{this.handleHandleMouseEnter(n)},onMouseleave:()=>{this.handleHandleMouseLeave(n)}},O(this.$slots.thumb,()=>[r(`div`,{class:`${t}-slider-handle`})]))}),this.tooltip&&r(f,{ref:this.setFollowerRefs(n),show:a,to:this.adjustedTo,enabled:this.showTooltip&&!this.range||this.followerEnabledIndexSet.has(n),teleportDisabled:this.adjustedTo===m.tdkey,placement:this.mergedPlacement,containerClass:this.namespace},{default:()=>r(s,{name:`fade-in-scale-up-transition`,appear:this.isMounted,css:this.shouldKeepTooltipTransition(n),onEnter:()=>{this.followerEnabledIndexSet.add(n)},onAfterLeave:()=>{this.followerEnabledIndexSet.delete(n)}},{default:()=>{var n;return a?((n=this.indicatorOnRender)==null||n.call(this),r(`div`,{class:[`${t}-slider-handle-indicator`,this.indicatorThemeClass,`${t}-slider-handle-indicator--${this.mergedPlacement}`],style:this.indicatorCssVars},typeof i==`function`?i(e):e)):null}})})]})})),this.marks?r(`div`,{class:`${t}-slider-marks`},this.markInfos.map(e=>r(`div`,{key:e.key,class:`${t}-slider-mark`,style:e.style},typeof e.label==`function`?e.label():e.label))):null))}});export{M as t};