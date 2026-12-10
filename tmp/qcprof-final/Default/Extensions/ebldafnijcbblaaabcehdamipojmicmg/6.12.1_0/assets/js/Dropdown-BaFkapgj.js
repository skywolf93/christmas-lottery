import{Dt as e,K as t,O as n,R as r,S as i,V as a,W as o,it as s,jt as c,l,mt as u,s as d}from"./vendor-vue-DWPVDMYX.js";import{c as f,i as p,s as m}from"./use-adjusted-to-CqjcwzWd.js";import{t as h}from"./happens-in-D4nrdV77.js";import{n as g}from"./Scrollbar-C2_Btqoz.js";import{D as _,E as v,S as y,T as b,c as x,f as S,h as C,p as w,v as T,w as E,x as D,y as O}from"./light-DpwAPC3D.js";import{a as k,l as A,o as j,t as M}from"./keep-JWqMRowY.js";import{n as N,o as P,r as F,t as I}from"./Popover-CfjSih8o.js";import{o as L,s as R}from"./resolve-slot-che0Bk1I.js";import{t as z}from"./use-merged-state-B3IceA5s.js";import{t as B}from"./use-keyboard-Caak7Wyr.js";import{t as V}from"./create-ref-setter-CZwbUHKy.js";import{t as H}from"./create-BdIDv8ea.js";import{t as U}from"./fade-in-scale-up.cssr-CEGm8PaS.js";import{r as W,t as G}from"./light-cgZ1bf95.js";d();function ee(t,n,r){if(!n)return t;let i=e(t.value),a=null;return u(t,e=>{a!==null&&window.clearTimeout(a),e===!0?r&&!r.value?i.value=!0:a=window.setTimeout(()=>{i.value=!0},n):i.value=!1}),i}d();var te=r({name:`ChevronRight`,render(){return a(`svg`,{viewBox:`0 0 16 16`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},a(`path`,{d:`M5.64645 3.14645C5.45118 3.34171 5.45118 3.65829 5.64645 3.85355L9.79289 8L5.64645 12.1464C5.45118 12.3417 5.45118 12.6583 5.64645 12.8536C5.84171 13.0488 6.15829 13.0488 6.35355 12.8536L10.8536 8.35355C11.0488 8.15829 11.0488 7.84171 10.8536 7.64645L6.35355 3.14645C6.15829 2.95118 5.84171 2.95118 5.64645 3.14645Z`,fill:`currentColor`}))}}),K=O(`n-dropdown-menu`),q=O(`n-dropdown`),J=O(`n-dropdown-option`);d();var Y=r({name:`DropdownDivider`,props:{clsPrefix:{type:String,required:!0}},render(){return a(`div`,{class:`${this.clsPrefix}-dropdown-divider`})}});d();var ne=r({name:`DropdownGroupHeader`,props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0}},setup(){let{showIconRef:e,hasSubmenuRef:t}=o(K),{renderLabelRef:n,labelFieldRef:r,nodePropsRef:i,renderOptionRef:a}=o(q);return{labelField:r,showIcon:e,hasSubmenu:t,renderLabel:n,nodeProps:i,renderOption:a}},render(){let{clsPrefix:e,hasSubmenu:t,showIcon:n,nodeProps:r,renderLabel:i,renderOption:o}=this,{rawNode:s}=this.tmNode,c=a(`div`,Object.assign({class:`${e}-dropdown-option`},r?.(s)),a(`div`,{class:`${e}-dropdown-option-body ${e}-dropdown-option-body--group`},a(`div`,{"data-dropdown-option":!0,class:[`${e}-dropdown-option-body__prefix`,n&&`${e}-dropdown-option-body__prefix--show-icon`]},C(s.icon)),a(`div`,{class:`${e}-dropdown-option-body__label`,"data-dropdown-option":!0},i?i(s):C(s.title??s[this.labelField])),a(`div`,{class:[`${e}-dropdown-option-body__suffix`,t&&`${e}-dropdown-option-body__suffix--has-submenu`],"data-dropdown-option":!0})));return o?o({node:c,option:s}):c}}),re=y(`icon`,`
 height: 1em;
 width: 1em;
 line-height: 1em;
 text-align: center;
 display: inline-block;
 position: relative;
 fill: currentColor;
`,[b(`color-transition`,{transition:`color .3s var(--n-bezier)`}),b(`depth`,{color:`var(--n-color)`},[D(`svg`,{opacity:`var(--n-opacity)`,transition:`opacity .3s var(--n-bezier)`})]),D(`svg`,{height:`1em`,width:`1em`})]);d();var ie=r({_n_icon__:!0,name:`Icon`,inheritAttrs:!1,props:Object.assign(Object.assign({},x.props),{depth:[String,Number],size:[Number,String],color:String,component:[Object,Function]}),setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:r}=w(e),i=x(`Icon`,`-icon`,re,G,e,t),a=n(()=>{let{depth:t}=e,{common:{cubicBezierEaseInOut:n},self:r}=i.value;if(t!==void 0){let{color:e,[`opacity${t}Depth`]:i}=r;return{"--n-bezier":n,"--n-color":e,"--n-opacity":i}}return{"--n-bezier":n,"--n-color":``,"--n-opacity":``}}),o=r?S(`icon`,n(()=>`${e.depth||`d`}`),a,e):void 0;return{mergedClsPrefix:t,mergedStyle:n(()=>{let{size:t,color:n}=e;return{fontSize:P(t),color:n}}),cssVars:r?void 0:a,themeClass:o?.themeClass,onRender:o?.onRender}},render(){let{$parent:e,depth:n,mergedClsPrefix:r,component:i,onRender:o,themeClass:s}=this;return e?.$options?._n_icon__&&T(`icon`,"don't wrap `n-icon` inside `n-icon`"),o?.(),a(`i`,t(this.$attrs,{role:`img`,class:[`${r}-icon`,s,{[`${r}-icon--depth`]:n,[`${r}-icon--color-transition`]:n!==void 0}],style:[this.cssVars,this.mergedStyle]}),i?a(i):this.$slots)}});function X(e,t){return e.type===`submenu`||e.type===void 0&&e[t]!==void 0}function ae(e){return e.type===`group`}function Z(e){return e.type===`divider`}function oe(e){return e.type===`render`}d();var Q=r({name:`DropdownOption`,props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0},parentKey:{type:[String,Number],default:null},placement:{type:String,default:`right-start`},props:Object,scrollable:Boolean},setup(t){let r=o(q),{hoverKeyRef:i,keyboardKeyRef:a,lastToggledSubmenuKeyRef:c,pendingKeyPathRef:l,activeKeyPathRef:u,animatedRef:d,mergedShowRef:f,renderLabelRef:p,renderIconRef:m,labelFieldRef:g,childrenFieldRef:_,renderOptionRef:v,nodePropsRef:y,menuPropsRef:b}=r,x=o(J,null),S=o(K),C=o(k),w=n(()=>t.tmNode.rawNode),T=n(()=>{let{value:e}=_;return X(t.tmNode.rawNode,e)}),E=n(()=>{let{disabled:e}=t.tmNode;return e}),D=ee(n(()=>{if(!T.value)return!1;let{key:e,disabled:n}=t.tmNode;if(n)return!1;let{value:r}=i,{value:o}=a,{value:s}=c,{value:u}=l;return r===null?o===null?s===null?!1:u.includes(e):u.includes(e)&&u[u.length-1]!==e:u.includes(e)}),300,n(()=>a.value===null&&!d.value)),O=n(()=>!!x?.enteringSubmenuRef.value),A=e(!1);s(J,{enteringSubmenuRef:A});function j(){A.value=!0}function M(){A.value=!1}function N(){let{parentKey:e,tmNode:n}=t;n.disabled||f.value&&(c.value=e,a.value=null,i.value=n.key)}function P(){let{tmNode:e}=t;e.disabled||f.value&&i.value!==e.key&&N()}function F(e){if(t.tmNode.disabled||!f.value)return;let{relatedTarget:n}=e;n&&!h({target:n},`dropdownOption`)&&!h({target:n},`scrollbarRail`)&&(i.value=null)}function I(){let{value:e}=T,{tmNode:n}=t;f.value&&!e&&!n.disabled&&(r.doSelect(n.key,n.rawNode),r.doUpdateShow(!1))}return{labelField:g,renderLabel:p,renderIcon:m,siblingHasIcon:S.showIconRef,siblingHasSubmenu:S.hasSubmenuRef,menuProps:b,popoverBody:C,animated:d,mergedShowSubmenu:n(()=>D.value&&!O.value),rawNode:w,hasSubmenu:T,pending:R(()=>{let{value:e}=l,{key:n}=t.tmNode;return e.includes(n)}),childActive:R(()=>{let{value:e}=u,{key:n}=t.tmNode,r=e.findIndex(e=>n===e);return r===-1?!1:r<e.length-1}),active:R(()=>{let{value:e}=u,{key:n}=t.tmNode,r=e.findIndex(e=>n===e);return r===-1?!1:r===e.length-1}),mergedDisabled:E,renderOption:v,nodeProps:y,handleClick:I,handleMouseMove:P,handleMouseEnter:N,handleMouseLeave:F,handleSubmenuBeforeEnter:j,handleSubmenuAfterEnter:M}},render(){let{animated:e,rawNode:n,mergedShowSubmenu:r,clsPrefix:i,siblingHasIcon:o,siblingHasSubmenu:s,renderLabel:c,renderIcon:u,renderOption:d,nodeProps:h,props:g,scrollable:_}=this,v=null;if(r){let e=this.menuProps?.call(this,n,n.children);v=a($,Object.assign({},e,{clsPrefix:i,scrollable:this.scrollable,tmNodes:this.tmNode.children,parentKey:this.tmNode.key}))}let y={class:[`${i}-dropdown-option-body`,this.pending&&`${i}-dropdown-option-body--pending`,this.active&&`${i}-dropdown-option-body--active`,this.childActive&&`${i}-dropdown-option-body--child-active`,this.mergedDisabled&&`${i}-dropdown-option-body--disabled`],onMousemove:this.handleMouseMove,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onClick:this.handleClick},b=h?.(n),x=a(`div`,Object.assign({class:[`${i}-dropdown-option`,b?.class],"data-dropdown-option":!0},b),a(`div`,t(y,g),[a(`div`,{class:[`${i}-dropdown-option-body__prefix`,o&&`${i}-dropdown-option-body__prefix--show-icon`]},[u?u(n):C(n.icon)]),a(`div`,{"data-dropdown-option":!0,class:`${i}-dropdown-option-body__label`},c?c(n):C(n[this.labelField]??n.title)),a(`div`,{"data-dropdown-option":!0,class:[`${i}-dropdown-option-body__suffix`,s&&`${i}-dropdown-option-body__suffix--has-submenu`]},this.hasSubmenu?a(ie,null,{default:()=>a(te,null)}):null)]),this.hasSubmenu?a(f,null,{default:()=>[a(m,null,{default:()=>a(`div`,{class:`${i}-dropdown-offset-container`},a(p,{show:this.mergedShowSubmenu,placement:this.placement,to:_&&this.popoverBody||void 0,teleportDisabled:!_},{default:()=>a(`div`,{class:`${i}-dropdown-menu-wrapper`},e?a(l,{onBeforeEnter:this.handleSubmenuBeforeEnter,onAfterEnter:this.handleSubmenuAfterEnter,name:`fade-in-scale-up-transition`,appear:!0},{default:()=>v}):v)}))})]}):null);return d?d({node:x,option:n}):x}});d();var se=r({name:`NDropdownGroup`,props:{clsPrefix:{type:String,required:!0},tmNode:{type:Object,required:!0},parentKey:{type:[String,Number],default:null}},render(){let{tmNode:e,parentKey:t,clsPrefix:n}=this,{children:r}=e;return a(i,null,a(ne,{clsPrefix:n,tmNode:e,key:e.key}),r?.map(e=>{let{rawNode:r}=e;return r.show===!1?null:Z(r)?a(Y,{clsPrefix:n,key:e.key}):e.isGroup?(T(`dropdown`,"`group` node is not allowed to be put in `group` node."),null):a(Q,{clsPrefix:n,tmNode:e,parentKey:t,key:e.key})}))}});d();var ce=r({name:`DropdownRenderOption`,props:{tmNode:{type:Object,required:!0}},render(){let{rawNode:{render:e,props:t}}=this.tmNode;return a(`div`,t,[e?.()])}});d();var $=r({name:`DropdownMenu`,props:{scrollable:Boolean,showArrow:Boolean,arrowStyle:[String,Object],clsPrefix:{type:String,required:!0},tmNodes:{type:Array,default:()=>[]},parentKey:{type:[String,Number],default:null}},setup(t){let{renderIconRef:r,childrenFieldRef:i}=o(q);s(K,{showIconRef:n(()=>{let e=r.value;return t.tmNodes.some(t=>{if(t.isGroup)return t.children?.some(({rawNode:t})=>e?e(t):t.icon);let{rawNode:n}=t;return e?e(n):n.icon})}),hasSubmenuRef:n(()=>{let{value:e}=i;return t.tmNodes.some(t=>{if(t.isGroup)return t.children?.some(({rawNode:t})=>X(t,e));let{rawNode:n}=t;return X(n,e)})})});let a=e(null);return s(j,null),s(A,null),s(k,a),{bodyRef:a}},render(){let{parentKey:e,clsPrefix:t,scrollable:n}=this,r=this.tmNodes.map(r=>{let{rawNode:i}=r;return i.show===!1?null:oe(i)?a(ce,{tmNode:r,key:r.key}):Z(i)?a(Y,{clsPrefix:t,key:r.key}):ae(i)?a(se,{clsPrefix:t,tmNode:r,parentKey:e,key:r.key}):a(Q,{clsPrefix:t,tmNode:r,parentKey:e,key:r.key,props:i.props,scrollable:n})});return a(`div`,{class:[`${t}-dropdown-menu`,n&&`${t}-dropdown-menu--scrollable`],ref:`bodyRef`},n?a(g,{contentClass:`${t}-dropdown-menu__content`},{default:()=>r}):r,this.showArrow?F({clsPrefix:t,arrowStyle:this.arrowStyle,arrowClass:void 0,arrowWrapperClass:void 0,arrowWrapperStyle:void 0}):null)}}),le=y(`dropdown-menu`,`
 transform-origin: var(--v-transform-origin);
 background-color: var(--n-color);
 border-radius: var(--n-border-radius);
 box-shadow: var(--n-box-shadow);
 position: relative;
 transition:
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
`,[U(),y(`dropdown-option`,`
 position: relative;
 `,[D(`a`,`
 text-decoration: none;
 color: inherit;
 outline: none;
 `,[D(`&::before`,`
 content: "";
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 `)]),y(`dropdown-option-body`,`
 display: flex;
 cursor: pointer;
 position: relative;
 height: var(--n-option-height);
 line-height: var(--n-option-height);
 font-size: var(--n-font-size);
 color: var(--n-option-text-color);
 transition: color .3s var(--n-bezier);
 `,[D(`&::before`,`
 content: "";
 position: absolute;
 top: 0;
 bottom: 0;
 left: 4px;
 right: 4px;
 transition: background-color .3s var(--n-bezier);
 border-radius: var(--n-border-radius);
 `),v(`disabled`,[b(`pending`,`
 color: var(--n-option-text-color-hover);
 `,[E(`prefix, suffix`,`
 color: var(--n-option-text-color-hover);
 `),D(`&::before`,`background-color: var(--n-option-color-hover);`)]),b(`active`,`
 color: var(--n-option-text-color-active);
 `,[E(`prefix, suffix`,`
 color: var(--n-option-text-color-active);
 `),D(`&::before`,`background-color: var(--n-option-color-active);`)]),b(`child-active`,`
 color: var(--n-option-text-color-child-active);
 `,[E(`prefix, suffix`,`
 color: var(--n-option-text-color-child-active);
 `)])]),b(`disabled`,`
 cursor: not-allowed;
 opacity: var(--n-option-opacity-disabled);
 `),b(`group`,`
 font-size: calc(var(--n-font-size) - 1px);
 color: var(--n-group-header-text-color);
 `,[E(`prefix`,`
 width: calc(var(--n-option-prefix-width) / 2);
 `,[b(`show-icon`,`
 width: calc(var(--n-option-icon-prefix-width) / 2);
 `)])]),E(`prefix`,`
 width: var(--n-option-prefix-width);
 display: flex;
 justify-content: center;
 align-items: center;
 color: var(--n-prefix-color);
 transition: color .3s var(--n-bezier);
 z-index: 1;
 `,[b(`show-icon`,`
 width: var(--n-option-icon-prefix-width);
 `),y(`icon`,`
 font-size: var(--n-option-icon-size);
 `)]),E(`label`,`
 white-space: nowrap;
 flex: 1;
 z-index: 1;
 `),E(`suffix`,`
 box-sizing: border-box;
 flex-grow: 0;
 flex-shrink: 0;
 display: flex;
 justify-content: flex-end;
 align-items: center;
 min-width: var(--n-option-suffix-width);
 padding: 0 8px;
 transition: color .3s var(--n-bezier);
 color: var(--n-suffix-color);
 z-index: 1;
 `,[b(`has-submenu`,`
 width: var(--n-option-icon-suffix-width);
 `),y(`icon`,`
 font-size: var(--n-option-icon-size);
 `)]),y(`dropdown-menu`,`pointer-events: all;`)]),y(`dropdown-offset-container`,`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: -4px;
 bottom: -4px;
 `)]),y(`dropdown-divider`,`
 transition: background-color .3s var(--n-bezier);
 background-color: var(--n-divider-color);
 height: 1px;
 margin: 4px 0;
 `),y(`dropdown-menu-wrapper`,`
 transform-origin: var(--v-transform-origin);
 width: fit-content;
 `),D(`>`,[y(`scrollbar`,`
 height: inherit;
 max-height: inherit;
 `)]),v(`scrollable`,`
 padding: var(--n-padding);
 `),b(`scrollable`,[E(`content`,`
 padding: var(--n-padding);
 `)])]);d();var ue={animated:{type:Boolean,default:!0},keyboard:{type:Boolean,default:!0},size:String,inverted:Boolean,placement:{type:String,default:`bottom`},onSelect:[Function,Array],options:{type:Array,default:()=>[]},menuProps:Function,showArrow:Boolean,renderLabel:Function,renderIcon:Function,renderOption:Function,nodeProps:Function,labelField:{type:String,default:`label`},keyField:{type:String,default:`key`},childrenField:{type:String,default:`children`},value:[String,Number]},de=Object.keys(N),fe=r({name:`Dropdown`,inheritAttrs:!1,props:Object.assign(Object.assign(Object.assign({},N),ue),x.props),setup(t){let r=e(!1),i=z(c(t,`show`),r),a=n(()=>{let{keyField:e,childrenField:n}=t;return H(t.options,{getKey(t){return t[e]},getDisabled(e){return e.disabled===!0},getIgnored(e){return e.type===`divider`||e.type===`render`},getChildren(e){return e[n]}})}),o=n(()=>a.value.treeNodes),l=e(null),d=e(null),f=e(null),p=n(()=>l.value??d.value??f.value??null),m=n(()=>a.value.getPath(p.value).keyPath),h=n(()=>a.value.getPath(t.value).keyPath),g=R(()=>t.keyboard&&i.value);B({keydown:{ArrowUp:{prevent:!0,handler:M},ArrowRight:{prevent:!0,handler:j},ArrowDown:{prevent:!0,handler:N},ArrowLeft:{prevent:!0,handler:A},Enter:{prevent:!0,handler:P},Escape:k}},g);let{mergedClsPrefixRef:v,inlineThemeDisabled:y,mergedComponentPropsRef:b}=w(t),C=n(()=>t.size||b?.value?.Dropdown?.size||`medium`),T=x(`Dropdown`,`-dropdown`,le,W,t,v);s(q,{labelFieldRef:c(t,`labelField`),childrenFieldRef:c(t,`childrenField`),renderLabelRef:c(t,`renderLabel`),renderIconRef:c(t,`renderIcon`),hoverKeyRef:l,keyboardKeyRef:d,lastToggledSubmenuKeyRef:f,pendingKeyPathRef:m,activeKeyPathRef:h,animatedRef:c(t,`animated`),mergedShowRef:i,nodePropsRef:c(t,`nodeProps`),renderOptionRef:c(t,`renderOption`),menuPropsRef:c(t,`menuProps`),doSelect:E,doUpdateShow:D}),u(i,e=>{!t.animated&&!e&&O()});function E(e,n){let{onSelect:r}=t;r&&L(r,e,n)}function D(e){let{"onUpdate:show":n,onUpdateShow:i}=t;n&&L(n,e),i&&L(i,e),r.value=e}function O(){l.value=null,d.value=null,f.value=null}function k(){D(!1)}function A(){I(`left`)}function j(){I(`right`)}function M(){I(`up`)}function N(){I(`down`)}function P(){let e=F();e?.isLeaf&&i.value&&(E(e.key,e.rawNode),D(!1))}function F(){let{value:e}=a,{value:t}=p;return!e||t===null?null:e.getNode(t)??null}function I(e){let{value:t}=p,{value:{getFirstAvailableNode:n}}=a,r=null;if(t===null){let e=n();e!==null&&(r=e.key)}else{let t=F();if(t){let n;switch(e){case`down`:n=t.getNext();break;case`up`:n=t.getPrev();break;case`right`:n=t.getChild();break;case`left`:n=t.getParent();break}n&&(r=n.key)}}r!==null&&(l.value=null,d.value=r)}let V=n(()=>{let{inverted:e}=t,n=C.value,{common:{cubicBezierEaseInOut:r},self:i}=T.value,{padding:a,dividerColor:o,borderRadius:s,optionOpacityDisabled:c,[_(`optionIconSuffixWidth`,n)]:l,[_(`optionSuffixWidth`,n)]:u,[_(`optionIconPrefixWidth`,n)]:d,[_(`optionPrefixWidth`,n)]:f,[_(`fontSize`,n)]:p,[_(`optionHeight`,n)]:m,[_(`optionIconSize`,n)]:h}=i,g={"--n-bezier":r,"--n-font-size":p,"--n-padding":a,"--n-border-radius":s,"--n-option-height":m,"--n-option-prefix-width":f,"--n-option-icon-prefix-width":d,"--n-option-suffix-width":u,"--n-option-icon-suffix-width":l,"--n-option-icon-size":h,"--n-divider-color":o,"--n-option-opacity-disabled":c};return e?(g[`--n-color`]=i.colorInverted,g[`--n-option-color-hover`]=i.optionColorHoverInverted,g[`--n-option-color-active`]=i.optionColorActiveInverted,g[`--n-option-text-color`]=i.optionTextColorInverted,g[`--n-option-text-color-hover`]=i.optionTextColorHoverInverted,g[`--n-option-text-color-active`]=i.optionTextColorActiveInverted,g[`--n-option-text-color-child-active`]=i.optionTextColorChildActiveInverted,g[`--n-prefix-color`]=i.prefixColorInverted,g[`--n-suffix-color`]=i.suffixColorInverted,g[`--n-group-header-text-color`]=i.groupHeaderTextColorInverted):(g[`--n-color`]=i.color,g[`--n-option-color-hover`]=i.optionColorHover,g[`--n-option-color-active`]=i.optionColorActive,g[`--n-option-text-color`]=i.optionTextColor,g[`--n-option-text-color-hover`]=i.optionTextColorHover,g[`--n-option-text-color-active`]=i.optionTextColorActive,g[`--n-option-text-color-child-active`]=i.optionTextColorChildActive,g[`--n-prefix-color`]=i.prefixColor,g[`--n-suffix-color`]=i.suffixColor,g[`--n-group-header-text-color`]=i.groupHeaderTextColor),g}),U=y?S(`dropdown`,n(()=>`${C.value[0]}${t.inverted?`i`:``}`),V,t):void 0;return{mergedClsPrefix:v,mergedTheme:T,mergedSize:C,tmNodes:o,mergedShow:i,handleAfterLeave:()=>{t.animated&&O()},doUpdateShow:D,cssVars:y?void 0:V,themeClass:U?.themeClass,onRender:U?.onRender}},render(){let e=(e,n,r,i,o)=>{var s;let{mergedClsPrefix:c,menuProps:l}=this;(s=this.onRender)==null||s.call(this);let u=l?.(void 0,this.tmNodes.map(e=>e.rawNode))||{},d={ref:V(n),class:[e,`${c}-dropdown`,`${c}-dropdown--${this.mergedSize}-size`,this.themeClass],clsPrefix:c,tmNodes:this.tmNodes,style:[...r,this.cssVars],showArrow:this.showArrow,arrowStyle:this.arrowStyle,scrollable:this.scrollable,onMouseenter:i,onMouseleave:o};return a($,t(this.$attrs,d,u))},{mergedTheme:n}=this,r={show:this.mergedShow,theme:n.peers.Popover,themeOverrides:n.peerOverrides.Popover,internalOnAfterLeave:this.handleAfterLeave,internalRenderBody:e,onUpdateShow:this.doUpdateShow,"onUpdate:show":void 0};return a(I,Object.assign({},M(this.$props,de),r),{trigger:()=>{var e;return(e=this.$slots).default?.call(e)}})}});export{fe as t};