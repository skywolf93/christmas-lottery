import{Dt as e,O as t,R as n,V as r,W as i,X as a,jt as o,q as s,s as c}from"./vendor-vue-DWPVDMYX.js";import{D as l,E as u,L as d,R as f,S as p,T as m,a as h,c as g,d as _,f as v,i as y,l as b,n as x,p as S,u as C,w,x as T,y as E}from"./light-DpwAPC3D.js";import{a as D,n as O,o as k,s as A}from"./resolve-slot-che0Bk1I.js";import{n as j,t as M}from"./browser-HKQNNFdm.js";import{t as N}from"./color-to-class-G4jmrDIg.js";import{t as P}from"./use-form-item-iyXDxg2p.js";import{t as F}from"./FadeInExpandTransition-DUztAVJM.js";import{t as I}from"./light-R7HsENd1.js";c();var{cubicBezierEaseInOut:L}=C;function R({duration:e=`.2s`,delay:t=`.1s`}={}){return[T(`&.fade-in-width-expand-transition-leave-from, &.fade-in-width-expand-transition-enter-to`,{opacity:1}),T(`&.fade-in-width-expand-transition-leave-to, &.fade-in-width-expand-transition-enter-from`,`
 opacity: 0!important;
 margin-left: 0!important;
 margin-right: 0!important;
 `),T(`&.fade-in-width-expand-transition-leave-active`,`
 overflow: hidden;
 transition:
 opacity ${e} ${L},
 max-width ${e} ${L} ${t},
 margin-left ${e} ${L} ${t},
 margin-right ${e} ${L} ${t};
 `),T(`&.fade-in-width-expand-transition-enter-active`,`
 overflow: hidden;
 transition:
 opacity ${e} ${L} ${t},
 max-width ${e} ${L},
 margin-left ${e} ${L},
 margin-right ${e} ${L};
 `)]}var z=p(`base-wave`,`
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border-radius: inherit;
`),B=n({name:`BaseWave`,props:{clsPrefix:{type:String,required:!0}},setup(t){b(`-base-wave`,z,o(t,`clsPrefix`));let n=e(null),r=e(!1),i=null;return a(()=>{i!==null&&window.clearTimeout(i)}),{active:r,selfRef:n,play(){i!==null&&(window.clearTimeout(i),r.value=!1,i=null),s(()=>{var e;(e=n.value)==null||e.offsetHeight,r.value=!0,i=window.setTimeout(()=>{r.value=!1,i=null},1e3)})}}},render(){let{clsPrefix:e}=this;return r(`div`,{ref:`selfRef`,"aria-hidden":!0,class:[`${e}-base-wave`,this.active&&`${e}-base-wave--active`]})}});function V(e){return f(e,[255,255,255,.16])}function H(e){return f(e,[0,0,0,.12])}var U=E(`n-button-group`),W=T([p(`button`,`
 margin: 0;
 font-weight: var(--n-font-weight);
 line-height: 1;
 font-family: inherit;
 padding: var(--n-padding);
 height: var(--n-height);
 font-size: var(--n-font-size);
 border-radius: var(--n-border-radius);
 color: var(--n-text-color);
 background-color: var(--n-color);
 width: var(--n-width);
 white-space: nowrap;
 outline: none;
 position: relative;
 z-index: auto;
 border: none;
 display: inline-flex;
 flex-wrap: nowrap;
 flex-shrink: 0;
 align-items: center;
 justify-content: center;
 user-select: none;
 -webkit-user-select: none;
 text-align: center;
 cursor: pointer;
 text-decoration: none;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[m(`color`,[w(`border`,{borderColor:`var(--n-border-color)`}),m(`disabled`,[w(`border`,{borderColor:`var(--n-border-color-disabled)`})]),u(`disabled`,[T(`&:focus`,[w(`state-border`,{borderColor:`var(--n-border-color-focus)`})]),T(`&:hover`,[w(`state-border`,{borderColor:`var(--n-border-color-hover)`})]),T(`&:active`,[w(`state-border`,{borderColor:`var(--n-border-color-pressed)`})]),m(`pressed`,[w(`state-border`,{borderColor:`var(--n-border-color-pressed)`})])])]),m(`disabled`,{backgroundColor:`var(--n-color-disabled)`,color:`var(--n-text-color-disabled)`},[w(`border`,{border:`var(--n-border-disabled)`})]),u(`disabled`,[T(`&:focus`,{backgroundColor:`var(--n-color-focus)`,color:`var(--n-text-color-focus)`},[w(`state-border`,{border:`var(--n-border-focus)`})]),T(`&:hover`,{backgroundColor:`var(--n-color-hover)`,color:`var(--n-text-color-hover)`},[w(`state-border`,{border:`var(--n-border-hover)`})]),T(`&:active`,{backgroundColor:`var(--n-color-pressed)`,color:`var(--n-text-color-pressed)`},[w(`state-border`,{border:`var(--n-border-pressed)`})]),m(`pressed`,{backgroundColor:`var(--n-color-pressed)`,color:`var(--n-text-color-pressed)`},[w(`state-border`,{border:`var(--n-border-pressed)`})])]),m(`loading`,`cursor: wait;`),p(`base-wave`,`
 pointer-events: none;
 top: 0;
 right: 0;
 bottom: 0;
 left: 0;
 animation-iteration-count: 1;
 animation-duration: var(--n-ripple-duration);
 animation-timing-function: var(--n-bezier-ease-out), var(--n-bezier-ease-out);
 `,[m(`active`,{zIndex:1,animationName:`button-wave-spread, button-wave-opacity`})]),j&&`MozBoxSizing`in document.createElement(`div`).style?T(`&::moz-focus-inner`,{border:0}):null,w(`border, state-border`,`
 position: absolute;
 left: 0;
 top: 0;
 right: 0;
 bottom: 0;
 border-radius: inherit;
 transition: border-color .3s var(--n-bezier);
 pointer-events: none;
 `),w(`border`,`
 border: var(--n-border);
 `),w(`state-border`,`
 border: var(--n-border);
 border-color: #0000;
 z-index: 1;
 `),w(`icon`,`
 margin: var(--n-icon-margin);
 margin-left: 0;
 height: var(--n-icon-size);
 width: var(--n-icon-size);
 max-width: var(--n-icon-size);
 font-size: var(--n-icon-size);
 position: relative;
 flex-shrink: 0;
 `,[p(`icon-slot`,`
 height: var(--n-icon-size);
 width: var(--n-icon-size);
 position: absolute;
 left: 0;
 top: 50%;
 transform: translateY(-50%);
 display: flex;
 align-items: center;
 justify-content: center;
 `,[y({top:`50%`,originalTransform:`translateY(-50%)`})]),R()]),w(`content`,`
 display: flex;
 align-items: center;
 flex-wrap: nowrap;
 min-width: 0;
 `,[T(`~`,[w(`icon`,{margin:`var(--n-icon-margin)`,marginRight:0})])]),m(`block`,`
 display: flex;
 width: 100%;
 `),m(`dashed`,[w(`border, state-border`,{borderStyle:`dashed !important`})]),m(`disabled`,{cursor:`not-allowed`,opacity:`var(--n-opacity-disabled)`})]),T(`@keyframes button-wave-spread`,{from:{boxShadow:`0 0 0.5px 0 var(--n-ripple-color)`},to:{boxShadow:`0 0 0.5px 4.5px var(--n-ripple-color)`}}),T(`@keyframes button-wave-opacity`,{from:{opacity:`var(--n-wave-opacity)`},to:{opacity:0}})]);c();var G=n({name:`Button`,props:Object.assign(Object.assign({},g.props),{color:String,textColor:String,text:Boolean,block:Boolean,loading:Boolean,disabled:Boolean,circle:Boolean,size:String,ghost:Boolean,round:Boolean,secondary:Boolean,tertiary:Boolean,quaternary:Boolean,strong:Boolean,focusable:{type:Boolean,default:!0},keyboard:{type:Boolean,default:!0},tag:{type:String,default:`button`},type:{type:String,default:`default`},dashed:Boolean,renderIcon:Function,iconPlacement:{type:String,default:`left`},attrType:{type:String,default:`button`},bordered:{type:Boolean,default:!0},onClick:[Function,Array],nativeFocusBehavior:{type:Boolean,default:!M},spinProps:Object}),slots:Object,setup(n){let r=e(null),a=e(null),o=e(!1),s=A(()=>!n.quaternary&&!n.tertiary&&!n.secondary&&!n.text&&(!n.color||n.ghost||n.dashed)&&n.bordered),c=i(U,{}),{inlineThemeDisabled:u,mergedClsPrefixRef:f,mergedRtlRef:p,mergedComponentPropsRef:m}=S(n),{mergedSizeRef:h}=P({},{defaultSize:`medium`,mergedSize:e=>{let{size:t}=n;if(t)return t;let{size:r}=c;if(r)return r;let{mergedSize:i}=e||{};return i?i.value:m?.value?.Button?.size||`medium`}}),y=t(()=>n.focusable&&!n.disabled),b=e=>{var t;y.value||e.preventDefault(),!n.nativeFocusBehavior&&(e.preventDefault(),!n.disabled&&y.value&&((t=r.value)==null||t.focus({preventScroll:!0})))},x=e=>{var t;if(!n.disabled&&!n.loading){let{onClick:r}=n;r&&k(r,e),n.text||(t=a.value)==null||t.play()}},C=e=>{switch(e.key){case`Enter`:if(!n.keyboard)return;o.value=!1}},w=e=>{switch(e.key){case`Enter`:if(!n.keyboard||n.loading){e.preventDefault();return}o.value=!0}},T=()=>{o.value=!1},E=g(`Button`,`-button`,W,I,n,f),D=_(`Button`,p,f),O=t(()=>{let{common:{cubicBezierEaseInOut:e,cubicBezierEaseOut:t},self:r}=E.value,{rippleDuration:i,opacityDisabled:a,fontWeight:o,fontWeightStrong:s}=r,c=h.value,{dashed:u,type:f,ghost:p,text:m,color:g,round:_,circle:v,textColor:y,secondary:b,tertiary:x,quaternary:S,strong:C}=n,w={"--n-font-weight":C?s:o},T={"--n-color":`initial`,"--n-color-hover":`initial`,"--n-color-pressed":`initial`,"--n-color-focus":`initial`,"--n-color-disabled":`initial`,"--n-ripple-color":`initial`,"--n-text-color":`initial`,"--n-text-color-hover":`initial`,"--n-text-color-pressed":`initial`,"--n-text-color-focus":`initial`,"--n-text-color-disabled":`initial`},D=f===`tertiary`,O=f==="default",k=D?`default`:f;if(m){let e=y||g;T={"--n-color":`#0000`,"--n-color-hover":`#0000`,"--n-color-pressed":`#0000`,"--n-color-focus":`#0000`,"--n-color-disabled":`#0000`,"--n-ripple-color":`#0000`,"--n-text-color":e||r[l(`textColorText`,k)],"--n-text-color-hover":e?V(e):r[l(`textColorTextHover`,k)],"--n-text-color-pressed":e?H(e):r[l(`textColorTextPressed`,k)],"--n-text-color-focus":e?V(e):r[l(`textColorTextHover`,k)],"--n-text-color-disabled":e||r[l(`textColorTextDisabled`,k)]}}else if(p||u){let e=y||g;T={"--n-color":`#0000`,"--n-color-hover":`#0000`,"--n-color-pressed":`#0000`,"--n-color-focus":`#0000`,"--n-color-disabled":`#0000`,"--n-ripple-color":g||r[l(`rippleColor`,k)],"--n-text-color":e||r[l(`textColorGhost`,k)],"--n-text-color-hover":e?V(e):r[l(`textColorGhostHover`,k)],"--n-text-color-pressed":e?H(e):r[l(`textColorGhostPressed`,k)],"--n-text-color-focus":e?V(e):r[l(`textColorGhostHover`,k)],"--n-text-color-disabled":e||r[l(`textColorGhostDisabled`,k)]}}else if(b){let e=O?r.textColor:D?r.textColorTertiary:r[l(`color`,k)],t=g||e,n=f!=="default"&&f!==`tertiary`;T={"--n-color":n?d(t,{alpha:Number(r.colorOpacitySecondary)}):r.colorSecondary,"--n-color-hover":n?d(t,{alpha:Number(r.colorOpacitySecondaryHover)}):r.colorSecondaryHover,"--n-color-pressed":n?d(t,{alpha:Number(r.colorOpacitySecondaryPressed)}):r.colorSecondaryPressed,"--n-color-focus":n?d(t,{alpha:Number(r.colorOpacitySecondaryHover)}):r.colorSecondaryHover,"--n-color-disabled":r.colorSecondary,"--n-ripple-color":`#0000`,"--n-text-color":t,"--n-text-color-hover":t,"--n-text-color-pressed":t,"--n-text-color-focus":t,"--n-text-color-disabled":t}}else if(x||S){let e=O?r.textColor:D?r.textColorTertiary:r[l(`color`,k)],t=g||e;x?(T[`--n-color`]=r.colorTertiary,T[`--n-color-hover`]=r.colorTertiaryHover,T[`--n-color-pressed`]=r.colorTertiaryPressed,T[`--n-color-focus`]=r.colorSecondaryHover,T[`--n-color-disabled`]=r.colorTertiary):(T[`--n-color`]=r.colorQuaternary,T[`--n-color-hover`]=r.colorQuaternaryHover,T[`--n-color-pressed`]=r.colorQuaternaryPressed,T[`--n-color-focus`]=r.colorQuaternaryHover,T[`--n-color-disabled`]=r.colorQuaternary),T[`--n-ripple-color`]=`#0000`,T[`--n-text-color`]=t,T[`--n-text-color-hover`]=t,T[`--n-text-color-pressed`]=t,T[`--n-text-color-focus`]=t,T[`--n-text-color-disabled`]=t}else T={"--n-color":g||r[l(`color`,k)],"--n-color-hover":g?V(g):r[l(`colorHover`,k)],"--n-color-pressed":g?H(g):r[l(`colorPressed`,k)],"--n-color-focus":g?V(g):r[l(`colorFocus`,k)],"--n-color-disabled":g||r[l(`colorDisabled`,k)],"--n-ripple-color":g||r[l(`rippleColor`,k)],"--n-text-color":y||(g?r.textColorPrimary:D?r.textColorTertiary:r[l(`textColor`,k)]),"--n-text-color-hover":y||(g?r.textColorHoverPrimary:r[l(`textColorHover`,k)]),"--n-text-color-pressed":y||(g?r.textColorPressedPrimary:r[l(`textColorPressed`,k)]),"--n-text-color-focus":y||(g?r.textColorFocusPrimary:r[l(`textColorFocus`,k)]),"--n-text-color-disabled":y||(g?r.textColorDisabledPrimary:r[l(`textColorDisabled`,k)])};let A={"--n-border":`initial`,"--n-border-hover":`initial`,"--n-border-pressed":`initial`,"--n-border-focus":`initial`,"--n-border-disabled":`initial`};A=m?{"--n-border":`none`,"--n-border-hover":`none`,"--n-border-pressed":`none`,"--n-border-focus":`none`,"--n-border-disabled":`none`}:{"--n-border":r[l(`border`,k)],"--n-border-hover":r[l(`borderHover`,k)],"--n-border-pressed":r[l(`borderPressed`,k)],"--n-border-focus":r[l(`borderFocus`,k)],"--n-border-disabled":r[l(`borderDisabled`,k)]};let{[l(`height`,c)]:j,[l(`fontSize`,c)]:M,[l(`padding`,c)]:N,[l(`paddingRound`,c)]:P,[l(`iconSize`,c)]:F,[l(`borderRadius`,c)]:I,[l(`iconMargin`,c)]:L,waveOpacity:R}=r,z={"--n-width":v&&!m?j:`initial`,"--n-height":m?`initial`:j,"--n-font-size":M,"--n-padding":v||m?`initial`:_?P:N,"--n-icon-size":F,"--n-icon-margin":L,"--n-border-radius":m?`initial`:v||_?j:I};return Object.assign(Object.assign(Object.assign(Object.assign({"--n-bezier":e,"--n-bezier-ease-out":t,"--n-ripple-duration":i,"--n-opacity-disabled":a,"--n-wave-opacity":R},w),T),A),z)}),j=u?v(`button`,t(()=>{let e=``,{dashed:t,type:r,ghost:i,text:a,color:o,round:s,circle:c,textColor:l,secondary:u,tertiary:d,quaternary:f,strong:p}=n;t&&(e+=`a`),i&&(e+=`b`),a&&(e+=`c`),s&&(e+=`d`),c&&(e+=`e`),u&&(e+=`f`),d&&(e+=`g`),f&&(e+=`h`),p&&(e+=`i`),o&&(e+=`j${N(o)}`),l&&(e+=`k${N(l)}`);let{value:m}=h;return e+=`l${m[0]}`,e+=`m${r[0]}`,e}),O,n):void 0;return{selfElRef:r,waveElRef:a,mergedClsPrefix:f,mergedFocusable:y,mergedSize:h,showBorder:s,enterPressed:o,rtlEnabled:D,handleMousedown:b,handleKeydown:w,handleBlur:T,handleKeyup:C,handleClick:x,customColorCssVars:t(()=>{let{color:e}=n;if(!e)return null;let t=V(e);return{"--n-border-color":e,"--n-border-color-hover":t,"--n-border-color-pressed":H(e),"--n-border-color-focus":t,"--n-border-color-disabled":e}}),cssVars:u?void 0:O,themeClass:j?.themeClass,onRender:j?.onRender}},render(){let{mergedClsPrefix:e,tag:t,onRender:n}=this;n?.();let i=D(this.$slots.default,t=>t&&r(`span`,{class:`${e}-button__content`},t));return r(t,{ref:`selfElRef`,class:[this.themeClass,`${e}-button`,`${e}-button--${this.type}-type`,`${e}-button--${this.mergedSize}-type`,this.rtlEnabled&&`${e}-button--rtl`,this.disabled&&`${e}-button--disabled`,this.block&&`${e}-button--block`,this.enterPressed&&`${e}-button--pressed`,!this.text&&this.dashed&&`${e}-button--dashed`,this.color&&`${e}-button--color`,this.secondary&&`${e}-button--secondary`,this.loading&&`${e}-button--loading`,this.ghost&&`${e}-button--ghost`],tabindex:this.mergedFocusable?0:-1,type:this.attrType,style:this.cssVars,disabled:this.disabled,onClick:this.handleClick,onBlur:this.handleBlur,onMousedown:this.handleMousedown,onKeyup:this.handleKeyup,onKeydown:this.handleKeydown},this.iconPlacement===`right`&&i,r(F,{width:!0},{default:()=>D(this.$slots.icon,t=>(this.loading||this.renderIcon||t)&&r(`span`,{class:`${e}-button__icon`,style:{margin:O(this.$slots.default)?`0`:``}},r(h,null,{default:()=>this.loading?r(x,Object.assign({clsPrefix:e,key:`loading`,class:`${e}-icon-slot`,strokeWidth:20},this.spinProps)):r(`div`,{key:`icon`,class:`${e}-icon-slot`,role:`none`},this.renderIcon?this.renderIcon():t)})))}),this.iconPlacement===`left`&&i,this.text?null:r(B,{ref:`waveElRef`,clsPrefix:e}),this.showBorder?r(`div`,{"aria-hidden":!0,class:`${e}-button__border`,style:this.customColorCssVars}):null,this.showBorder?r(`div`,{"aria-hidden":!0,class:`${e}-button__state-border`,style:this.customColorCssVars}):null)}}),K=G;export{K as n,U as r,G as t};