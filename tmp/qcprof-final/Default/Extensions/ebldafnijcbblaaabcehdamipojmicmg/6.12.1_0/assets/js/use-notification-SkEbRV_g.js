import{Dt as e,O as t,R as n,S as r,T as i,Tt as a,V as o,W as s,et as c,ht as l,it as u,l as d,q as f,s as p}from"./vendor-vue-DWPVDMYX.js";import{f as m,t as h}from"./Scrollbar-C2_Btqoz.js";import{D as g,I as _,S as v,T as y,_ as b,c as x,d as S,f as C,h as w,o as T,p as E,w as D,x as O,y as k}from"./light-DpwAPC3D.js";import{t as A}from"./keep-JWqMRowY.js";import{t as j}from"./Close-BroLg2Ba.js";import{t as M}from"./keysOf-BNt7p-WY.js";import{t as N}from"./omit-C4pE9leG.js";import{a as P,i as F,n as I,r as L}from"./FadeInExpandTransition-DUztAVJM.js";import{t as R}from"./light-Dw9dZ7bM.js";p();var z=k(`n-notification-provider`),B=n({name:`NotificationContainer`,props:{scrollable:{type:Boolean,required:!0},placement:{type:String,required:!0}},setup(){let{mergedThemeRef:t,mergedClsPrefixRef:n,wipTransitionCountRef:r}=s(z),i=e(null);return l(()=>{var e,t;r.value>0?(e=i?.value)==null||e.classList.add(`transitioning`):(t=i?.value)==null||t.classList.remove(`transitioning`)}),{selfRef:i,mergedTheme:t,mergedClsPrefix:n,transitioning:r}},render(){let{$slots:e,scrollable:t,mergedClsPrefix:n,mergedTheme:r,placement:i}=this;return o(`div`,{ref:`selfRef`,class:[`${n}-notification-container`,t&&`${n}-notification-container--scrollable`,`${n}-notification-container--${i}`]},t?o(h,{theme:r.peers.Scrollbar,themeOverrides:r.peerOverrides.Scrollbar,contentStyle:{overflow:`hidden`}},e):e)}});p();var V={info:()=>o(F,null),success:()=>o(L,null),warning:()=>o(I,null),error:()=>o(P,null),default:()=>null},H={closable:{type:Boolean,default:!0},type:{type:String,default:`default`},avatar:Function,title:[String,Function],description:[String,Function],content:[String,Function],meta:[String,Function],action:[String,Function],onClose:{type:Function,required:!0},keepAliveOnHover:Boolean,onMouseenter:Function,onMouseleave:Function},U=M(H),W=n({name:`Notification`,props:H,setup(e){let{mergedClsPrefixRef:n,mergedThemeRef:r,props:i}=s(z),{inlineThemeDisabled:a,mergedRtlRef:o}=E(),c=S(`Notification`,o,n),l=t(()=>{let{type:t}=e,{self:{color:n,textColor:i,closeIconColor:a,closeIconColorHover:o,closeIconColorPressed:s,headerTextColor:c,descriptionTextColor:l,actionTextColor:u,borderRadius:d,headerFontWeight:f,boxShadow:p,lineHeight:h,fontSize:_,closeMargin:v,closeSize:y,width:b,padding:x,closeIconSize:S,closeBorderRadius:C,closeColorHover:w,closeColorPressed:T,titleFontSize:E,metaFontSize:D,descriptionFontSize:O,[g(`iconColor`,t)]:k},common:{cubicBezierEaseOut:A,cubicBezierEaseIn:j,cubicBezierEaseInOut:M}}=r.value,{left:N,right:P,top:F,bottom:I}=m(x);return{"--n-color":n,"--n-font-size":_,"--n-text-color":i,"--n-description-text-color":l,"--n-action-text-color":u,"--n-title-text-color":c,"--n-title-font-weight":f,"--n-bezier":M,"--n-bezier-ease-out":A,"--n-bezier-ease-in":j,"--n-border-radius":d,"--n-box-shadow":p,"--n-close-border-radius":C,"--n-close-color-hover":w,"--n-close-color-pressed":T,"--n-close-icon-color":a,"--n-close-icon-color-hover":o,"--n-close-icon-color-pressed":s,"--n-line-height":h,"--n-icon-color":k,"--n-close-margin":v,"--n-close-size":y,"--n-close-icon-size":S,"--n-width":b,"--n-padding-left":N,"--n-padding-right":P,"--n-padding-top":F,"--n-padding-bottom":I,"--n-title-font-size":E,"--n-meta-font-size":D,"--n-description-font-size":O}}),u=a?C(`notification`,t(()=>e.type[0]),l,i):void 0;return{mergedClsPrefix:n,showAvatar:t(()=>e.avatar||e.type!=="default"),handleCloseClick(){e.onClose()},rtlEnabled:c,cssVars:a?void 0:l,themeClass:u?.themeClass,onRender:u?.onRender}},render(){var e;let{mergedClsPrefix:t}=this;return(e=this.onRender)==null||e.call(this),o(`div`,{class:[`${t}-notification-wrapper`,this.themeClass],onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave,style:this.cssVars},o(`div`,{class:[`${t}-notification`,this.rtlEnabled&&`${t}-notification--rtl`,this.themeClass,{[`${t}-notification--closable`]:this.closable,[`${t}-notification--show-avatar`]:this.showAvatar}],style:this.cssVars},this.showAvatar?o(`div`,{class:`${t}-notification__avatar`},this.avatar?w(this.avatar):this.type==="default"?null:o(T,{clsPrefix:t},{default:()=>V[this.type]()})):null,this.closable?o(j,{clsPrefix:t,class:`${t}-notification__close`,onClick:this.handleCloseClick}):null,o(`div`,{ref:`bodyRef`,class:`${t}-notification-main`},this.title?o(`div`,{class:`${t}-notification-main__header`},w(this.title)):null,this.description?o(`div`,{class:`${t}-notification-main__description`},w(this.description)):null,this.content?o(`pre`,{class:`${t}-notification-main__content`},w(this.content)):null,this.meta||this.action?o(`div`,{class:`${t}-notification-main-footer`},this.meta?o(`div`,{class:`${t}-notification-main-footer__meta`},w(this.meta)):null,this.action?o(`div`,{class:`${t}-notification-main-footer__action`},w(this.action)):null):null)))}});p();var G=Object.assign(Object.assign({},H),{duration:Number,onClose:Function,onLeave:Function,onAfterEnter:Function,onAfterLeave:Function,onHide:Function,onAfterShow:Function,onAfterHide:Function}),K=n({name:`NotificationEnvironment`,props:Object.assign(Object.assign({},G),{internalKey:{type:String,required:!0},onInternalAfterLeave:{type:Function,required:!0}}),setup(t){let{wipTransitionCountRef:n}=s(z),r=e(!0),i=null;function a(){r.value=!1,i&&window.clearTimeout(i)}function o(e){n.value++,f(()=>{e.style.height=`${e.offsetHeight}px`,e.style.maxHeight=`0`,e.style.transition=`none`,e.offsetHeight,e.style.transition=``,e.style.maxHeight=e.style.height})}function l(e){n.value--,e.style.height=``,e.style.maxHeight=``;let{onAfterEnter:r,onAfterShow:i}=t;r&&r(),i&&i()}function u(e){n.value++,e.style.maxHeight=`${e.offsetHeight}px`,e.style.height=`${e.offsetHeight}px`,e.offsetHeight}function d(e){let{onHide:n}=t;n&&n(),e.style.maxHeight=`0`,e.offsetHeight}function p(){n.value--;let{onAfterLeave:e,onInternalAfterLeave:r,onAfterHide:i,internalKey:a}=t;e&&e(),r(a),i&&i()}function m(){let{duration:e}=t;e&&(i=window.setTimeout(a,e))}function h(e){e.currentTarget===e.target&&i!==null&&(window.clearTimeout(i),i=null)}function g(e){e.currentTarget===e.target&&m()}function _(){let{onClose:e}=t;e?Promise.resolve(e()).then(e=>{e!==!1&&a()}):a()}return c(()=>{t.duration&&(i=window.setTimeout(a,t.duration))}),{show:r,hide:a,handleClose:_,handleAfterLeave:p,handleLeave:d,handleBeforeLeave:u,handleAfterEnter:l,handleBeforeEnter:o,handleMouseenter:h,handleMouseleave:g}},render(){return o(d,{name:`notification-transition`,appear:!0,onBeforeEnter:this.handleBeforeEnter,onAfterEnter:this.handleAfterEnter,onBeforeLeave:this.handleBeforeLeave,onLeave:this.handleLeave,onAfterLeave:this.handleAfterLeave},{default:()=>this.show?o(W,Object.assign({},A(this.$props,U),{onClose:this.handleClose,onMouseenter:this.duration&&this.keepAliveOnHover?this.handleMouseenter:void 0,onMouseleave:this.duration&&this.keepAliveOnHover?this.handleMouseleave:void 0})):null})}}),q=O([v(`notification-container`,`
 z-index: 4000;
 position: fixed;
 overflow: visible;
 display: flex;
 flex-direction: column;
 align-items: flex-end;
 `,[O(`>`,[v(`scrollbar`,`
 width: initial;
 overflow: visible;
 height: -moz-fit-content !important;
 height: fit-content !important;
 max-height: 100vh !important;
 `,[O(`>`,[v(`scrollbar-container`,`
 height: -moz-fit-content !important;
 height: fit-content !important;
 max-height: 100vh !important;
 `,[v(`scrollbar-content`,`
 padding-top: 12px;
 padding-bottom: 33px;
 `)])])])]),y(`top, top-right, top-left`,`
 top: 12px;
 `,[O(`&.transitioning >`,[v(`scrollbar`,[O(`>`,[v(`scrollbar-container`,`
 min-height: 100vh !important;
 `)])])])]),y(`bottom, bottom-right, bottom-left`,`
 bottom: 12px;
 `,[O(`>`,[v(`scrollbar`,[O(`>`,[v(`scrollbar-container`,[v(`scrollbar-content`,`
 padding-bottom: 12px;
 `)])])])]),v(`notification-wrapper`,`
 display: flex;
 align-items: flex-end;
 margin-bottom: 0;
 margin-top: 12px;
 `)]),y(`top, bottom`,`
 left: 50%;
 transform: translateX(-50%);
 `,[v(`notification-wrapper`,[O(`&.notification-transition-enter-from, &.notification-transition-leave-to`,`
 transform: scale(0.85);
 `),O(`&.notification-transition-leave-from, &.notification-transition-enter-to`,`
 transform: scale(1);
 `)])]),y(`top`,[v(`notification-wrapper`,`
 transform-origin: top center;
 `)]),y(`bottom`,[v(`notification-wrapper`,`
 transform-origin: bottom center;
 `)]),y(`top-right, bottom-right`,[v(`notification`,`
 margin-left: 28px;
 margin-right: 16px;
 `)]),y(`top-left, bottom-left`,[v(`notification`,`
 margin-left: 16px;
 margin-right: 28px;
 `)]),y(`top-right`,`
 right: 0;
 `,[J(`top-right`)]),y(`top-left`,`
 left: 0;
 `,[J(`top-left`)]),y(`bottom-right`,`
 right: 0;
 `,[J(`bottom-right`)]),y(`bottom-left`,`
 left: 0;
 `,[J(`bottom-left`)]),y(`scrollable`,[y(`top-right`,`
 top: 0;
 `),y(`top-left`,`
 top: 0;
 `),y(`bottom-right`,`
 bottom: 0;
 `),y(`bottom-left`,`
 bottom: 0;
 `)]),v(`notification-wrapper`,`
 margin-bottom: 12px;
 `,[O(`&.notification-transition-enter-from, &.notification-transition-leave-to`,`
 opacity: 0;
 margin-top: 0 !important;
 margin-bottom: 0 !important;
 `),O(`&.notification-transition-leave-from, &.notification-transition-enter-to`,`
 opacity: 1;
 `),O(`&.notification-transition-leave-active`,`
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 transform .3s var(--n-bezier-ease-in),
 max-height .3s var(--n-bezier),
 margin-top .3s linear,
 margin-bottom .3s linear,
 box-shadow .3s var(--n-bezier);
 `),O(`&.notification-transition-enter-active`,`
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 transform .3s var(--n-bezier-ease-out),
 max-height .3s var(--n-bezier),
 margin-top .3s linear,
 margin-bottom .3s linear,
 box-shadow .3s var(--n-bezier);
 `)]),v(`notification`,`
 background-color: var(--n-color);
 color: var(--n-text-color);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 font-family: inherit;
 font-size: var(--n-font-size);
 font-weight: 400;
 position: relative;
 display: flex;
 overflow: hidden;
 flex-shrink: 0;
 padding-left: var(--n-padding-left);
 padding-right: var(--n-padding-right);
 width: var(--n-width);
 max-width: calc(100vw - 16px - 16px);
 border-radius: var(--n-border-radius);
 box-shadow: var(--n-box-shadow);
 box-sizing: border-box;
 opacity: 1;
 `,[D(`avatar`,[v(`icon`,`
 color: var(--n-icon-color);
 `),v(`base-icon`,`
 color: var(--n-icon-color);
 `)]),y(`show-avatar`,[v(`notification-main`,`
 margin-left: 40px;
 width: calc(100% - 40px); 
 `)]),y(`closable`,[v(`notification-main`,[O(`> *:first-child`,`
 padding-right: 20px;
 `)]),D(`close`,`
 position: absolute;
 top: 0;
 right: 0;
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `)]),D(`avatar`,`
 position: absolute;
 top: var(--n-padding-top);
 left: var(--n-padding-left);
 width: 28px;
 height: 28px;
 font-size: 28px;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[v(`icon`,`transition: color .3s var(--n-bezier);`)]),v(`notification-main`,`
 padding-top: var(--n-padding-top);
 padding-bottom: var(--n-padding-bottom);
 box-sizing: border-box;
 display: flex;
 flex-direction: column;
 margin-left: 8px;
 width: calc(100% - 8px);
 `,[v(`notification-main-footer`,`
 display: flex;
 align-items: center;
 justify-content: space-between;
 margin-top: 12px;
 `,[D(`meta`,`
 font-size: var(--n-meta-font-size);
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-description-text-color);
 `),D(`action`,`
 cursor: pointer;
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-action-text-color);
 `)]),D(`header`,`
 font-weight: var(--n-title-font-weight);
 font-size: var(--n-title-font-size);
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-title-text-color);
 `),D(`description`,`
 margin-top: 8px;
 font-size: var(--n-description-font-size);
 white-space: pre-wrap;
 word-wrap: break-word;
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-description-text-color);
 `),D(`content`,`
 line-height: var(--n-line-height);
 margin: 12px 0 0 0;
 font-family: inherit;
 white-space: pre-wrap;
 word-wrap: break-word;
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-text-color);
 `,[O(`&:first-child`,`margin: 0;`)])])])])]);function J(e){return v(`notification-wrapper`,[O(`&.notification-transition-enter-from, &.notification-transition-leave-to`,`
 transform: translate(${e.split(`-`)[1]===`left`?`calc(-100%)`:`calc(100%)`}, 0);
 `),O(`&.notification-transition-leave-from, &.notification-transition-enter-to`,`
 transform: translate(0, 0);
 `)])}p();var Y=k(`n-notification-api`),X=n({name:`NotificationProvider`,props:Object.assign(Object.assign({},x.props),{containerClass:String,containerStyle:[String,Object],to:[String,Object],scrollable:{type:Boolean,default:!0},max:Number,placement:{type:String,default:`top-right`},keepAliveOnHover:Boolean}),setup(t){let{mergedClsPrefixRef:n}=E(t),r=e([]),i={},o=new Set;function s(e){let n=_(),s=()=>{o.add(n),i[n]&&i[n].hide()},c=a(Object.assign(Object.assign({},e),{key:n,destroy:s,hide:s,deactivate:s})),{max:l}=t;if(l&&r.value.length-o.size>=l){let e=!1,t=0;for(let n of r.value){if(!o.has(n.key)){i[n.key]&&(n.destroy(),e=!0);break}t++}e||r.value.splice(t,1)}return r.value.push(c),c}let c=[`info`,`success`,`warning`,`error`].map(e=>t=>s(Object.assign(Object.assign({},t),{type:e})));function l(e){o.delete(e),r.value.splice(r.value.findIndex(t=>t.key===e),1)}let d=x(`Notification`,`-notification`,q,R,t,n),f={create:s,info:c[0],success:c[1],warning:c[2],error:c[3],open:m,destroyAll:h},p=e(0);u(Y,f),u(z,{props:t,mergedClsPrefixRef:n,mergedThemeRef:d,wipTransitionCountRef:p});function m(e){return s(e)}function h(){Object.values(r.value).forEach(e=>{e.hide()})}return Object.assign({mergedClsPrefix:n,notificationList:r,notificationRefs:i,handleAfterLeave:l},f)},render(){var e;let{placement:t}=this;return o(r,null,(e=this.$slots).default?.call(e),this.notificationList.length?o(i,{to:this.to??`body`},o(B,{class:this.containerClass,style:this.containerStyle,scrollable:this.scrollable&&t!==`top`&&t!==`bottom`,placement:t},{default:()=>this.notificationList.map(e=>o(K,Object.assign({ref:t=>{let n=e.key;t===null?delete this.notificationRefs[n]:this.notificationRefs[n]=t}},N(e,[`destroy`,`hide`,`deactivate`]),{internalKey:e.key,onInternalAfterLeave:this.handleAfterLeave,keepAliveOnHover:e.keepAliveOnHover===void 0?this.keepAliveOnHover:e.keepAliveOnHover})))})):null)}});p();function Z(){let e=s(Y,null);return e===null&&b(`use-notification`,"No outer `n-notification-provider` found."),e}export{X as n,Z as t};