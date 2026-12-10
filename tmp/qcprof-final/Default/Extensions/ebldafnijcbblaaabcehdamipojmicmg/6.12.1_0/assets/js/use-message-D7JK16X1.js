import{Dt as e,O as t,R as n,S as r,T as i,Tt as a,V as o,W as s,et as c,it as l,s as u}from"./vendor-vue-DWPVDMYX.js";import{D as d,I as f,S as p,T as m,_ as h,a as g,c as _,d as v,f as y,h as b,i as x,n as S,o as C,p as w,t as T,u as E,w as D,x as O,y as k}from"./light-DpwAPC3D.js";import{t as A}from"./Close-BroLg2Ba.js";import{t as j}from"./omit-C4pE9leG.js";import{a as M,i as N,n as P,r as F,t as I}from"./FadeInExpandTransition-DUztAVJM.js";u();var{cubicBezierEaseInOut:L,cubicBezierEaseOut:R,cubicBezierEaseIn:z}=E;function B({overflow:e=`hidden`,duration:t=`.3s`,originalTransition:n=``,leavingDelay:r=`0s`,foldPadding:i=!1,enterToProps:a=void 0,leaveToProps:o=void 0,reverse:s=!1}={}){let c=s?`leave`:`enter`,l=s?`enter`:`leave`;return[O(`&.fade-in-height-expand-transition-${l}-from,
 &.fade-in-height-expand-transition-${c}-to`,Object.assign(Object.assign({},a),{opacity:1})),O(`&.fade-in-height-expand-transition-${l}-to,
 &.fade-in-height-expand-transition-${c}-from`,Object.assign(Object.assign({},o),{opacity:0,marginTop:`0 !important`,marginBottom:`0 !important`,paddingTop:i?`0 !important`:void 0,paddingBottom:i?`0 !important`:void 0})),O(`&.fade-in-height-expand-transition-${l}-active`,`
 overflow: ${e};
 transition:
 max-height ${t} ${L} ${r},
 opacity ${t} ${R} ${r},
 margin-top ${t} ${L} ${r},
 margin-bottom ${t} ${L} ${r},
 padding-top ${t} ${L} ${r},
 padding-bottom ${t} ${L} ${r}
 ${n?`,${n}`:``}
 `),O(`&.fade-in-height-expand-transition-${c}-active`,`
 overflow: ${e};
 transition:
 max-height ${t} ${L},
 opacity ${t} ${z},
 margin-top ${t} ${L},
 margin-bottom ${t} ${L},
 padding-top ${t} ${L},
 padding-bottom ${t} ${L}
 ${n?`,${n}`:``}
 `)]}var V=k(`n-message-api`),H=k(`n-message-provider`),U={margin:`0 0 8px 0`,padding:`10px 20px`,maxWidth:`720px`,minWidth:`420px`,iconMargin:`0 10px 0 0`,closeMargin:`0 0 0 10px`,closeSize:`20px`,closeIconSize:`16px`,iconSize:`20px`,fontSize:`14px`};function W(e){let{textColor2:t,closeIconColor:n,closeIconColorHover:r,closeIconColorPressed:i,infoColor:a,successColor:o,errorColor:s,warningColor:c,popoverColor:l,boxShadow2:u,primaryColor:d,lineHeight:f,borderRadius:p,closeColorHover:m,closeColorPressed:h}=e;return Object.assign(Object.assign({},U),{closeBorderRadius:p,textColor:t,textColorInfo:t,textColorSuccess:t,textColorError:t,textColorWarning:t,textColorLoading:t,color:l,colorInfo:l,colorSuccess:l,colorError:l,colorWarning:l,colorLoading:l,boxShadow:u,boxShadowInfo:u,boxShadowSuccess:u,boxShadowError:u,boxShadowWarning:u,boxShadowLoading:u,iconColor:t,iconColorInfo:a,iconColorSuccess:o,iconColorWarning:c,iconColorError:s,iconColorLoading:d,closeColorHover:m,closeColorPressed:h,closeIconColor:n,closeIconColorHover:r,closeIconColorPressed:i,closeColorHoverInfo:m,closeColorPressedInfo:h,closeIconColorInfo:n,closeIconColorHoverInfo:r,closeIconColorPressedInfo:i,closeColorHoverSuccess:m,closeColorPressedSuccess:h,closeIconColorSuccess:n,closeIconColorHoverSuccess:r,closeIconColorPressedSuccess:i,closeColorHoverError:m,closeColorPressedError:h,closeIconColorError:n,closeIconColorHoverError:r,closeIconColorPressedError:i,closeColorHoverWarning:m,closeColorPressedWarning:h,closeIconColorWarning:n,closeIconColorHoverWarning:r,closeIconColorPressedWarning:i,closeColorHoverLoading:m,closeColorPressedLoading:h,closeIconColorLoading:n,closeIconColorHoverLoading:r,closeIconColorPressedLoading:i,loadingColor:d,lineHeight:f,borderRadius:p,border:`0`})}var G={name:`Message`,common:T,self:W},K={icon:Function,type:{type:String,default:`info`},content:[String,Number,Function],showIcon:{type:Boolean,default:!0},closable:Boolean,keepAliveOnHover:Boolean,spinProps:Object,onClose:Function,onMouseenter:Function,onMouseleave:Function},q=O([p(`message-wrapper`,`
 margin: var(--n-margin);
 z-index: 0;
 transform-origin: top center;
 display: flex;
 `,[B({overflow:`visible`,originalTransition:`transform .3s var(--n-bezier)`,enterToProps:{transform:`scale(1)`},leaveToProps:{transform:`scale(0.85)`}})]),p(`message`,`
 box-sizing: border-box;
 display: flex;
 align-items: center;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 transform .3s var(--n-bezier),
 margin-bottom .3s var(--n-bezier);
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 border: var(--n-border);
 flex-wrap: nowrap;
 overflow: hidden;
 max-width: var(--n-max-width);
 color: var(--n-text-color);
 background-color: var(--n-color);
 box-shadow: var(--n-box-shadow);
 `,[D(`content`,`
 display: inline-block;
 line-height: var(--n-line-height);
 font-size: var(--n-font-size);
 `),D(`icon`,`
 position: relative;
 margin: var(--n-icon-margin);
 height: var(--n-icon-size);
 width: var(--n-icon-size);
 font-size: var(--n-icon-size);
 flex-shrink: 0;
 `,[[`default`,`info`,`success`,`warning`,`error`,`loading`].map(e=>m(`${e}-type`,[O(`> *`,`
 color: var(--n-icon-color-${e});
 transition: color .3s var(--n-bezier);
 `)])),O(`> *`,`
 position: absolute;
 left: 0;
 top: 0;
 right: 0;
 bottom: 0;
 `,[x()])]),D(`close`,`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 flex-shrink: 0;
 `,[O(`&:hover`,`
 color: var(--n-close-icon-color-hover);
 `),O(`&:active`,`
 color: var(--n-close-icon-color-pressed);
 `)])]),p(`message-container`,`
 z-index: 6000;
 position: fixed;
 height: 0;
 overflow: visible;
 display: flex;
 flex-direction: column;
 align-items: center;
 `,[m(`top`,`
 top: 12px;
 left: 0;
 right: 0;
 `),m(`top-left`,`
 top: 12px;
 left: 12px;
 right: 0;
 align-items: flex-start;
 `),m(`top-right`,`
 top: 12px;
 left: 0;
 right: 12px;
 align-items: flex-end;
 `),m(`bottom`,`
 bottom: 4px;
 left: 0;
 right: 0;
 justify-content: flex-end;
 `),m(`bottom-left`,`
 bottom: 4px;
 left: 12px;
 right: 0;
 justify-content: flex-end;
 align-items: flex-start;
 `),m(`bottom-right`,`
 bottom: 4px;
 left: 0;
 right: 12px;
 justify-content: flex-end;
 align-items: flex-end;
 `)])]),J={info:()=>o(N,null),success:()=>o(F,null),warning:()=>o(P,null),error:()=>o(M,null),default:()=>null},Y=n({name:`Message`,props:Object.assign(Object.assign({},K),{render:Function}),setup(e){let{inlineThemeDisabled:n,mergedRtlRef:r}=w(e),{props:i,mergedClsPrefixRef:a}=s(H),o=v(`Message`,r,a),c=_(`Message`,`-message`,q,G,i,a),l=t(()=>{let{type:t}=e,{common:{cubicBezierEaseInOut:n},self:{padding:r,margin:i,maxWidth:a,iconMargin:o,closeMargin:s,closeSize:l,iconSize:u,fontSize:f,lineHeight:p,borderRadius:m,border:h,iconColorInfo:g,iconColorSuccess:_,iconColorWarning:v,iconColorError:y,iconColorLoading:b,closeIconSize:x,closeBorderRadius:S,[d(`textColor`,t)]:C,[d(`boxShadow`,t)]:w,[d(`color`,t)]:T,[d(`closeColorHover`,t)]:E,[d(`closeColorPressed`,t)]:D,[d(`closeIconColor`,t)]:O,[d(`closeIconColorPressed`,t)]:k,[d(`closeIconColorHover`,t)]:A}}=c.value;return{"--n-bezier":n,"--n-margin":i,"--n-padding":r,"--n-max-width":a,"--n-font-size":f,"--n-icon-margin":o,"--n-icon-size":u,"--n-close-icon-size":x,"--n-close-border-radius":S,"--n-close-size":l,"--n-close-margin":s,"--n-text-color":C,"--n-color":T,"--n-box-shadow":w,"--n-icon-color-info":g,"--n-icon-color-success":_,"--n-icon-color-warning":v,"--n-icon-color-error":y,"--n-icon-color-loading":b,"--n-close-color-hover":E,"--n-close-color-pressed":D,"--n-close-icon-color":O,"--n-close-icon-color-pressed":k,"--n-close-icon-color-hover":A,"--n-line-height":p,"--n-border-radius":m,"--n-border":h}}),u=n?y(`message`,t(()=>e.type[0]),l,{}):void 0;return{mergedClsPrefix:a,rtlEnabled:o,messageProviderProps:i,handleClose(){var t;(t=e.onClose)==null||t.call(e)},cssVars:n?void 0:l,themeClass:u?.themeClass,onRender:u?.onRender,placement:i.placement}},render(){let{render:e,type:t,closable:n,content:r,mergedClsPrefix:i,cssVars:a,themeClass:s,onRender:c,icon:l,handleClose:u,showIcon:d}=this;c?.();let f;return o(`div`,{class:[`${i}-message-wrapper`,s],onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave,style:[{alignItems:this.placement.startsWith(`top`)?`flex-start`:`flex-end`},a]},e?e(this.$props):o(`div`,{class:[`${i}-message ${i}-message--${t}-type`,this.rtlEnabled&&`${i}-message--rtl`]},(f=X(l,t,i,this.spinProps))&&d?o(`div`,{class:`${i}-message__icon ${i}-message__icon--${t}-type`},o(g,null,{default:()=>f})):null,o(`div`,{class:`${i}-message__content`},b(r)),n?o(A,{clsPrefix:i,class:`${i}-message__close`,onClick:u,absolute:!0}):null))}});function X(e,t,n,r){if(typeof e==`function`)return e();{let e=t===`loading`?o(S,Object.assign({clsPrefix:n,strokeWidth:24,scale:.85},r)):J[t]();return e?o(C,{clsPrefix:n,key:t},{default:()=>e}):null}}u();var Z=n({name:`MessageEnvironment`,props:Object.assign(Object.assign({},K),{duration:{type:Number,default:3e3},onAfterLeave:Function,onLeave:Function,internalKey:{type:String,required:!0},onInternalAfterLeave:Function,onHide:Function,onAfterHide:Function}),setup(t){let n=null,r=e(!0);c(()=>{i()});function i(){let{duration:e}=t;e&&(n=window.setTimeout(s,e))}function a(e){e.currentTarget===e.target&&n!==null&&(window.clearTimeout(n),n=null)}function o(e){e.currentTarget===e.target&&i()}function s(){let{onHide:e}=t;r.value=!1,n&&(window.clearTimeout(n),n=null),e&&e()}function l(){let{onClose:e}=t;e&&e(),s()}function u(){let{onAfterLeave:e,onInternalAfterLeave:n,onAfterHide:r,internalKey:i}=t;e&&e(),n&&n(i),r&&r()}function d(){s()}return{show:r,hide:s,handleClose:l,handleAfterLeave:u,handleMouseleave:o,handleMouseenter:a,deactivate:d}},render(){return o(I,{appear:!0,onAfterLeave:this.handleAfterLeave,onLeave:this.onLeave},{default:()=>[this.show?o(Y,{content:this.content,type:this.type,icon:this.icon,showIcon:this.showIcon,closable:this.closable,spinProps:this.spinProps,onClose:this.handleClose,onMouseenter:this.keepAliveOnHover?this.handleMouseenter:void 0,onMouseleave:this.keepAliveOnHover?this.handleMouseleave:void 0}):null]})}});u();var Q=n({name:`MessageProvider`,props:Object.assign(Object.assign({},_.props),{to:[String,Object],duration:{type:Number,default:3e3},keepAliveOnHover:Boolean,max:Number,placement:{type:String,default:`top`},closable:Boolean,containerClass:String,containerStyle:[String,Object]}),setup(t){let{mergedClsPrefixRef:n}=w(t),r=e([]),i=e({}),o={create(e,t){return s(e,Object.assign({type:`default`},t))},info(e,t){return s(e,Object.assign(Object.assign({},t),{type:`info`}))},success(e,t){return s(e,Object.assign(Object.assign({},t),{type:`success`}))},warning(e,t){return s(e,Object.assign(Object.assign({},t),{type:`warning`}))},error(e,t){return s(e,Object.assign(Object.assign({},t),{type:`error`}))},loading(e,t){return s(e,Object.assign(Object.assign({},t),{type:`loading`}))},destroyAll:u};l(H,{props:t,mergedClsPrefixRef:n}),l(V,o);function s(e,n){let o=f(),s=a(Object.assign(Object.assign({},n),{content:e,key:o,destroy:()=>{var e;(e=i.value[o])==null||e.hide()}})),{max:c}=t;return c&&r.value.length>=c&&r.value.shift(),r.value.push(s),s}function c(e){r.value.splice(r.value.findIndex(t=>t.key===e),1),delete i.value[e]}function u(){Object.values(i.value).forEach(e=>{e.hide()})}return Object.assign({mergedClsPrefix:n,messageRefs:i,messageList:r,handleAfterLeave:c},o)},render(){var e;return o(r,null,(e=this.$slots).default?.call(e),this.messageList.length?o(i,{to:this.to??`body`},o(`div`,{class:[`${this.mergedClsPrefix}-message-container`,`${this.mergedClsPrefix}-message-container--${this.placement}`,this.containerClass],key:`message-container`,style:this.containerStyle},this.messageList.map(e=>o(Z,Object.assign({ref:t=>{t&&(this.messageRefs[e.key]=t)},internalKey:e.key,onInternalAfterLeave:this.handleAfterLeave},j(e,[`destroy`],void 0),{duration:e.duration===void 0?this.duration:e.duration,keepAliveOnHover:e.keepAliveOnHover===void 0?this.keepAliveOnHover:e.keepAliveOnHover,closable:e.closable===void 0?this.closable:e.closable}))))):null)}});u();function $(){let e=s(V,null);return e===null&&h(`use-message`,"No outer <n-message-provider /> founded. See prerequisite in https://www.naiveui.com/en-US/os-theme/components/message for more details. If you want to use `useMessage` outside setup, please check https://www.naiveui.com/zh-CN/os-theme/components/message#Q-&-A."),e}export{B as a,W as i,Q as n,G as r,$ as t};