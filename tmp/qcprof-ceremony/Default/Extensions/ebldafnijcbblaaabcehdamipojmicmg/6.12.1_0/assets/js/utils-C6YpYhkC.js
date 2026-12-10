import{Dt as e,O as t,R as n,V as r,W as i,X as a,et as o,it as s,jt as c,l,mt as u,q as d,s as f}from"./vendor-vue-DWPVDMYX.js";import{n as p,r as m}from"./use-adjusted-to-CqjcwzWd.js";import{t as h}from"./happens-in-D4nrdV77.js";import{c as g,d as _,f as v,t as y}from"./Scrollbar-C2_Btqoz.js";import{D as b,E as x,S,T as C,c as w,d as T,f as ee,h as E,n as D,o as O,p as te,w as k,x as A}from"./light-DpwAPC3D.js";import{a as j,r as M,s as N}from"./resolve-slot-che0Bk1I.js";import{n as P,t as F}from"./focus-detector-PukMGWYe.js";import{t as I}from"./Empty-rSTBvQzS.js";import{n as ne}from"./create-BdIDv8ea.js";import{t as re}from"./light-0uzp6MtM.js";import{t as L}from"./fade-in-scale-up.cssr-CEGm8PaS.js";f();function R(e,t){t&&(o(()=>{let{value:n}=e;n&&g.registerHandler(n,t)}),u(e,(e,t)=>{t&&g.unregisterHandler(t)},{deep:!1}),a(()=>{let{value:t}=e;t&&g.unregisterHandler(t)}))}function z(e){let t=e.filter(e=>e!==void 0);if(t.length!==0)return t.length===1?t[0]:t=>{e.forEach(e=>{e&&e(t)})}}f();var B=n({name:`Checkmark`,render(){return r(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 16 16`},r(`g`,{fill:`none`},r(`path`,{d:`M14.046 3.486a.75.75 0 0 1-.032 1.06l-7.93 7.474a.85.85 0 0 1-1.188-.022l-2.68-2.72a.75.75 0 1 1 1.068-1.053l2.234 2.267l7.468-7.038a.75.75 0 0 1 1.06.032z`,fill:`currentColor`})))}});f();var V=n({name:`NBaseSelectGroupHeader`,props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(){let{renderLabelRef:e,renderOptionRef:t,labelFieldRef:n,nodePropsRef:r}=i(m);return{labelField:n,nodeProps:r,renderLabel:e,renderOption:t}},render(){let{clsPrefix:e,renderLabel:t,renderOption:n,nodeProps:i,tmNode:{rawNode:a}}=this,o=i?.(a),s=t?t(a,!1):E(a[this.labelField],a,!1),c=r(`div`,Object.assign({},o,{class:[`${e}-base-select-group-header`,o?.class]}),s);return a.render?a.render({node:c,option:a}):n?n({node:c,option:a,selected:!1}):c}});f();function H(e,t){return r(l,{name:`fade-in-scale-up-transition`},{default:()=>e?r(O,{clsPrefix:t,class:`${t}-base-select-option__check`},{default:()=>r(B)}):null})}var U=n({name:`NBaseSelectOption`,props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(e){let{valueRef:t,pendingTmNodeRef:n,multipleRef:r,valueSetRef:a,renderLabelRef:o,renderOptionRef:s,labelFieldRef:c,valueFieldRef:l,showCheckmarkRef:u,nodePropsRef:d,handleOptionClick:f,handleOptionMouseEnter:p}=i(m),h=N(()=>{let{value:t}=n;return t?e.tmNode.key===t.key:!1});function g(t){let{tmNode:n}=e;n.disabled||f(t,n)}function _(t){let{tmNode:n}=e;n.disabled||p(t,n)}function v(t){let{tmNode:n}=e,{value:r}=h;n.disabled||r||p(t,n)}return{multiple:r,isGrouped:N(()=>{let{tmNode:t}=e,{parent:n}=t;return n&&n.rawNode.type===`group`}),showCheckmark:u,nodeProps:d,isPending:h,isSelected:N(()=>{let{value:n}=t,{value:i}=r;if(n===null)return!1;let o=e.tmNode.rawNode[l.value];if(i){let{value:e}=a;return e.has(o)}else return n===o}),labelField:c,renderLabel:o,renderOption:s,handleMouseMove:v,handleMouseEnter:_,handleClick:g}},render(){let{clsPrefix:e,tmNode:{rawNode:t},isSelected:n,isPending:i,isGrouped:a,showCheckmark:o,nodeProps:s,renderOption:c,renderLabel:l,handleClick:u,handleMouseEnter:d,handleMouseMove:f}=this,p=H(n,e),m=l?[l(t,n),o&&p]:[E(t[this.labelField],t,n),o&&p],h=s?.(t),g=r(`div`,Object.assign({},h,{class:[`${e}-base-select-option`,t.class,h?.class,{[`${e}-base-select-option--disabled`]:t.disabled,[`${e}-base-select-option--selected`]:n,[`${e}-base-select-option--grouped`]:a,[`${e}-base-select-option--pending`]:i,[`${e}-base-select-option--show-checkmark`]:o}],style:[h?.style||``,t.style||``],onClick:z([u,h?.onClick]),onMouseenter:z([d,h?.onMouseenter]),onMousemove:z([f,h?.onMousemove])}),r(`div`,{class:`${e}-base-select-option__content`},m));return t.render?t.render({node:g,option:t,selected:n}):c?c({node:g,option:t,selected:n}):g}}),ie=S(`base-select-menu`,`
 line-height: 1.5;
 outline: none;
 z-index: 0;
 position: relative;
 border-radius: var(--n-border-radius);
 transition:
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 background-color: var(--n-color);
`,[S(`scrollbar`,`
 max-height: var(--n-height);
 `),S(`virtual-list`,`
 max-height: var(--n-height);
 `),S(`base-select-option`,`
 min-height: var(--n-option-height);
 font-size: var(--n-option-font-size);
 display: flex;
 align-items: center;
 `,[k(`content`,`
 z-index: 1;
 white-space: nowrap;
 text-overflow: ellipsis;
 overflow: hidden;
 `)]),S(`base-select-group-header`,`
 min-height: var(--n-option-height);
 font-size: .93em;
 display: flex;
 align-items: center;
 `),S(`base-select-menu-option-wrapper`,`
 position: relative;
 width: 100%;
 `),k(`loading, empty`,`
 display: flex;
 padding: 12px 32px;
 flex: 1;
 justify-content: center;
 `),k(`loading`,`
 color: var(--n-loading-color);
 font-size: var(--n-loading-size);
 `),k(`header`,`
 padding: 8px var(--n-option-padding-left);
 font-size: var(--n-option-font-size);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-action-divider-color);
 color: var(--n-action-text-color);
 `),k(`action`,`
 padding: 8px var(--n-option-padding-left);
 font-size: var(--n-option-font-size);
 transition: 
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 border-top: 1px solid var(--n-action-divider-color);
 color: var(--n-action-text-color);
 `),S(`base-select-group-header`,`
 position: relative;
 cursor: default;
 padding: var(--n-option-padding);
 color: var(--n-group-header-text-color);
 `),S(`base-select-option`,`
 cursor: pointer;
 position: relative;
 padding: var(--n-option-padding);
 transition:
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 box-sizing: border-box;
 color: var(--n-option-text-color);
 opacity: 1;
 `,[C(`show-checkmark`,`
 padding-right: calc(var(--n-option-padding-right) + 20px);
 `),A(`&::before`,`
 content: "";
 position: absolute;
 left: 4px;
 right: 4px;
 top: 0;
 bottom: 0;
 border-radius: var(--n-border-radius);
 transition: background-color .3s var(--n-bezier);
 `),A(`&:active`,`
 color: var(--n-option-text-color-pressed);
 `),C(`grouped`,`
 padding-left: calc(var(--n-option-padding-left) * 1.5);
 `),C(`pending`,[A(`&::before`,`
 background-color: var(--n-option-color-pending);
 `)]),C(`selected`,`
 color: var(--n-option-text-color-active);
 `,[A(`&::before`,`
 background-color: var(--n-option-color-active);
 `),C(`pending`,[A(`&::before`,`
 background-color: var(--n-option-color-active-pending);
 `)])]),C(`disabled`,`
 cursor: not-allowed;
 `,[x(`selected`,`
 color: var(--n-option-text-color-disabled);
 `),C(`selected`,`
 opacity: var(--n-option-opacity-disabled);
 `)]),k(`check`,`
 font-size: 16px;
 position: absolute;
 right: calc(var(--n-option-padding-right) - 4px);
 top: calc(50% - 7px);
 color: var(--n-option-check-color);
 transition: color .3s var(--n-bezier);
 `,[L({enterScale:`0.5`})])])]);f();var W=n({name:`InternalSelectMenu`,props:Object.assign(Object.assign({},w.props),{clsPrefix:{type:String,required:!0},scrollable:{type:Boolean,default:!0},treeMate:{type:Object,required:!0},multiple:Boolean,size:{type:String,default:`medium`},value:{type:[String,Number,Array],default:null},autoPending:Boolean,virtualScroll:{type:Boolean,default:!0},show:{type:Boolean,default:!0},labelField:{type:String,default:`label`},valueField:{type:String,default:`value`},loading:Boolean,focusable:Boolean,renderLabel:Function,renderOption:Function,nodeProps:Function,showCheckmark:{type:Boolean,default:!0},onMousedown:Function,onScroll:Function,onFocus:Function,onBlur:Function,onKeyup:Function,onKeydown:Function,onTabOut:Function,onMouseenter:Function,onMouseleave:Function,onResize:Function,resetMenuOnOptionsChange:{type:Boolean,default:!0},inlineThemeDisabled:Boolean,scrollbarProps:Object,onToggle:Function}),setup(n){let{mergedClsPrefixRef:r,mergedRtlRef:i,mergedComponentPropsRef:l}=te(n),f=T(`InternalSelectMenu`,i,r),g=w(`InternalSelectMenu`,`-internal-select-menu`,ie,re,n,c(n,`clsPrefix`)),y=e(null),x=e(null),S=e(null),C=t(()=>n.treeMate.getFlattenedNodes()),E=t(()=>ne(C.value)),D=e(null);function O(){let{treeMate:e}=n,t=null,{value:r}=n;r===null?t=e.getFirstAvailableNode():(t=n.multiple?e.getNode((r||[])[(r||[]).length-1]):e.getNode(r),(!t||t.disabled)&&(t=e.getFirstAvailableNode())),Y(t||null)}function k(){let{value:e}=D;e&&!n.treeMate.getNode(e.key)&&(D.value=null)}let A;u(()=>n.show,e=>{e?A=u(()=>n.treeMate,()=>{n.resetMenuOnOptionsChange?(n.autoPending?O():k(),d(X)):k()},{immediate:!0}):A?.()},{immediate:!0}),a(()=>{A?.()});let j=t(()=>_(g.value.self[b(`optionHeight`,n.size)])),M=t(()=>v(g.value.self[b(`padding`,n.size)])),N=t(()=>n.multiple&&Array.isArray(n.value)?new Set(n.value):new Set),P=t(()=>{let e=C.value;return e&&e.length===0}),F=t(()=>l?.value?.Select?.renderEmpty);function I(e){let{onToggle:t}=n;t&&t(e)}function L(e){let{onScroll:t}=n;t&&t(e)}function z(e){var t;(t=S.value)==null||t.sync(),L(e)}function B(){var e;(e=S.value)==null||e.sync()}function V(){let{value:e}=D;return e||null}function H(e,t){t.disabled||Y(t,!1)}function U(e,t){t.disabled||I(t)}function W(e){var t;h(e,`action`)||(t=n.onKeyup)==null||t.call(n,e)}function G(e){var t;h(e,`action`)||(t=n.onKeydown)==null||t.call(n,e)}function K(e){var t;(t=n.onMousedown)==null||t.call(n,e),!n.focusable&&e.preventDefault()}function q(){let{value:e}=D;e&&Y(e.getNext({loop:!0}),!0)}function J(){let{value:e}=D;e&&Y(e.getPrev({loop:!0}),!0)}function Y(e,t=!1){D.value=e,t&&X()}function X(){var e,t;let r=D.value;if(!r)return;let i=E.value(r.key);i!==null&&(n.virtualScroll?(e=x.value)==null||e.scrollTo({index:i}):(t=S.value)==null||t.scrollTo({index:i,elSize:j.value}))}function ae(e){var t;y.value?.contains(e.target)&&((t=n.onFocus)==null||t.call(n,e))}function oe(e){var t;y.value?.contains(e.relatedTarget)||(t=n.onBlur)==null||t.call(n,e)}s(m,{handleOptionMouseEnter:H,handleOptionClick:U,valueSetRef:N,pendingTmNodeRef:D,nodePropsRef:c(n,`nodeProps`),showCheckmarkRef:c(n,`showCheckmark`),multipleRef:c(n,`multiple`),valueRef:c(n,`value`),renderLabelRef:c(n,`renderLabel`),renderOptionRef:c(n,`renderOption`),labelFieldRef:c(n,`labelField`),valueFieldRef:c(n,`valueField`)}),s(p,y),o(()=>{let{value:e}=S;e&&e.sync()});let Z=t(()=>{let{size:e}=n,{common:{cubicBezierEaseInOut:t},self:{height:r,borderRadius:i,color:a,groupHeaderTextColor:o,actionDividerColor:s,optionTextColorPressed:c,optionTextColor:l,optionTextColorDisabled:u,optionTextColorActive:d,optionOpacityDisabled:f,optionCheckColor:p,actionTextColor:m,optionColorPending:h,optionColorActive:_,loadingColor:y,loadingSize:x,optionColorActivePending:S,[b(`optionFontSize`,e)]:C,[b(`optionHeight`,e)]:w,[b(`optionPadding`,e)]:T}}=g.value;return{"--n-height":r,"--n-action-divider-color":s,"--n-action-text-color":m,"--n-bezier":t,"--n-border-radius":i,"--n-color":a,"--n-option-font-size":C,"--n-group-header-text-color":o,"--n-option-check-color":p,"--n-option-color-pending":h,"--n-option-color-active":_,"--n-option-color-active-pending":S,"--n-option-height":w,"--n-option-opacity-disabled":f,"--n-option-text-color":l,"--n-option-text-color-active":d,"--n-option-text-color-disabled":u,"--n-option-text-color-pressed":c,"--n-option-padding":T,"--n-option-padding-left":v(T,`left`),"--n-option-padding-right":v(T,`right`),"--n-loading-color":y,"--n-loading-size":x}}),{inlineThemeDisabled:Q}=n,$=Q?ee(`internal-select-menu`,t(()=>n.size[0]),Z,n):void 0,se={selfRef:y,next:q,prev:J,getPendingTmNode:V};return R(y,n.onResize),Object.assign({mergedTheme:g,mergedClsPrefix:r,rtlEnabled:f,virtualListRef:x,scrollbarRef:S,itemSize:j,padding:M,flattenedNodes:C,empty:P,mergedRenderEmpty:F,virtualListContainer(){let{value:e}=x;return e?.listElRef},virtualListContent(){let{value:e}=x;return e?.itemsElRef},doScroll:L,handleFocusin:ae,handleFocusout:oe,handleKeyUp:W,handleKeyDown:G,handleMouseDown:K,handleVirtualListResize:B,handleVirtualListScroll:z,cssVars:Q?void 0:Z,themeClass:$?.themeClass,onRender:$?.onRender},se)},render(){let{$slots:e,virtualScroll:t,clsPrefix:n,mergedTheme:i,themeClass:a,onRender:o}=this;return o?.(),r(`div`,{ref:`selfRef`,tabindex:this.focusable?0:-1,class:[`${n}-base-select-menu`,`${n}-base-select-menu--${this.size}-size`,this.rtlEnabled&&`${n}-base-select-menu--rtl`,a,this.multiple&&`${n}-base-select-menu--multiple`],style:this.cssVars,onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onKeyup:this.handleKeyUp,onKeydown:this.handleKeyDown,onMousedown:this.handleMouseDown,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},j(e.header,e=>e&&r(`div`,{class:`${n}-base-select-menu__header`,"data-header":!0,key:`header`},e)),this.loading?r(`div`,{class:`${n}-base-select-menu__loading`},r(D,{clsPrefix:n,strokeWidth:20})):this.empty?r(`div`,{class:`${n}-base-select-menu__empty`,"data-empty":!0},M(e.empty,()=>[this.mergedRenderEmpty?.call(this)||r(I,{theme:i.peers.Empty,themeOverrides:i.peerOverrides.Empty,size:this.size})])):r(y,Object.assign({ref:`scrollbarRef`,theme:i.peers.Scrollbar,themeOverrides:i.peerOverrides.Scrollbar,scrollable:this.scrollable,container:t?this.virtualListContainer:void 0,content:t?this.virtualListContent:void 0,onScroll:t?void 0:this.doScroll},this.scrollbarProps),{default:()=>t?r(P,{ref:`virtualListRef`,class:`${n}-virtual-list`,items:this.flattenedNodes,itemSize:this.itemSize,showScrollbar:!1,paddingTop:this.padding.top,paddingBottom:this.padding.bottom,onResize:this.handleVirtualListResize,onScroll:this.handleVirtualListScroll,itemResizable:!0},{default:({item:e})=>e.isGroup?r(V,{key:e.key,clsPrefix:n,tmNode:e}):e.ignored?null:r(U,{clsPrefix:n,key:e.key,tmNode:e})}):r(`div`,{class:`${n}-base-select-menu-option-wrapper`,style:{paddingTop:this.padding.top,paddingBottom:this.padding.bottom}},this.flattenedNodes.map(e=>e.isGroup?r(V,{key:e.key,clsPrefix:n,tmNode:e}):r(U,{clsPrefix:n,key:e.key,tmNode:e})))}),j(e.action,e=>e&&[r(`div`,{class:`${n}-base-select-menu__action`,"data-action":!0,key:`action`},e),r(F,{onFocus:this.onTabOut,key:`focus-detector`})]))}});function G(e){return e.type===`group`}function K(e){return e.type===`ignored`}function q(e,t){try{return!!(1+t.toString().toLowerCase().indexOf(e.trim().toLowerCase()))}catch{return!1}}function J(e,t){return{getIsGroup:G,getIgnored:K,getKey(t){return G(t)?t.name||t.key||`key-required`:t[e]},getChildren(e){return e[t]}}}function Y(e,t,n,r){if(!t)return e;function i(e){if(!Array.isArray(e))return[];let a=[];for(let o of e)if(G(o)){let e=i(o[r]);e.length&&a.push(Object.assign({},o,{[r]:e}))}else if(K(o))continue;else t(n,o)&&a.push(o);return a}return i(e)}function X(e,t,n){let r=new Map;return e.forEach(e=>{G(e)?e[n].forEach(e=>{r.set(e[t],e)}):r.set(e[t],e)}),r}export{W as a,q as i,X as n,z as o,Y as r,R as s,J as t};