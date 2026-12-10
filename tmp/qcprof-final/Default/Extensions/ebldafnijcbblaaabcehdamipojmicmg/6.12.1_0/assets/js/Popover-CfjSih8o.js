import{D as e,Dt as t,E as n,K as r,O as i,R as a,S as o,V as s,W as c,X as l,ht as u,it as d,jt as f,l as p,mt as m,s as h,v as g,vt as _}from"./vendor-vue-DWPVDMYX.js";import{c as v,i as y,s as b,t as x}from"./use-adjusted-to-CqjcwzWd.js";import{l as S,m as C,n as ee,r as w,u as T}from"./Scrollbar-C2_Btqoz.js";import{C as E,E as D,F as O,S as k,T as A,c as j,d as te,f as M,p as N,s as P,t as F,w as I,x as L}from"./light-DpwAPC3D.js";import{a as ne,d as re,g as R,h as z,l as ie,n as B,o as ae,t as V}from"./keep-JWqMRowY.js";import{a as H,n as U,o as W,s as G}from"./resolve-slot-che0Bk1I.js";import{t as oe}from"./use-merged-state-B3IceA5s.js";import{t as K}from"./isArrayLike-CndjNLDr.js";import{d as se,u as ce}from"./_overArg-DuPlqiJA.js";import{t as le}from"./_baseIteratee-Cab8b6Zp.js";import{t as ue}from"./_baseForOwn-DbOhF7Zn.js";var q=`@@mmoContext`,de={mounted(e,{value:t}){e[q]={handler:void 0},typeof t==`function`&&(e[q].handler=t,T(`mousemoveoutside`,e,t))},updated(e,{value:t}){let n=e[q];typeof t==`function`?n.handler?n.handler!==t&&(S(`mousemoveoutside`,e,n.handler),n.handler=t,T(`mousemoveoutside`,e,t)):(e[q].handler=t,T(`mousemoveoutside`,e,t)):n.handler&&(S(`mousemoveoutside`,e,n.handler),n.handler=void 0)},unmounted(e){let{handler:t}=e[q];t&&S(`mousemoveoutside`,e,t),e[q].handler=void 0}};h();function fe(e,t){return i(()=>{for(let n of t)if(e[n]!==void 0)return e[n];return e[t[t.length-1]]})}function pe(e,t){return function(n,r){if(n==null)return n;if(!K(n))return e(n,r);for(var i=n.length,a=t?i:-1,o=Object(n);(t?a--:++a<i)&&r(o[a],a,o)!==!1;);return n}}var me=pe(ue);function he(e,t){var n=-1,r=K(e)?Array(e.length):[];return me(e,function(e,i,a){r[++n]=t(e,i,a)}),r}function ge(e,t){return(ce(e)?se:he)(e,le(t,3))}var _e=/^(\d|\.)+$/,ve=/(\d|\.)+/;function J(e,{c:t=1,offset:n=0,attachPx:r=!0}={}){if(typeof e==`number`){let r=(e+n)*t;return r===0?`0`:`${r}px`}else if(typeof e==`string`)if(_e.test(e)){let i=(Number(e)+n)*t;return r?i===0?`0`:`${i}px`:`${i}`}else{let r=ve.exec(e);return r?e.replace(ve,String((Number(r[0])+n)*t)):e}return e}var Y;function ye(){return Y===void 0&&(Y=navigator.userAgent.includes(`Node.js`)||navigator.userAgent.includes(`jsdom`)),Y}var be={space:`6px`,spaceArrow:`10px`,arrowOffset:`10px`,arrowOffsetVertical:`10px`,arrowHeight:`6px`,padding:`8px 14px`};function xe(e){let{boxShadow2:t,popoverColor:n,textColor2:r,borderRadius:i,fontSize:a,dividerColor:o}=e;return Object.assign(Object.assign({},be),{fontSize:a,borderRadius:i,color:n,dividerColor:o,textColor:r,boxShadow:t})}var Se=P({name:`Popover`,common:F,peers:{Scrollbar:w},self:xe}),X={top:`bottom`,bottom:`top`,left:`right`,right:`left`},Z=`var(--n-arrow-height) * 1.414`,Ce=L([k(`popover`,`
 transition:
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 position: relative;
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 box-shadow: var(--n-box-shadow);
 word-break: break-word;
 `,[L(`>`,[k(`scrollbar`,`
 height: inherit;
 max-height: inherit;
 `)]),D(`raw`,`
 background-color: var(--n-color);
 border-radius: var(--n-border-radius);
 `,[D(`scrollable`,[D(`show-header-or-footer`,`padding: var(--n-padding);`)])]),I(`header`,`
 padding: var(--n-padding);
 border-bottom: 1px solid var(--n-divider-color);
 transition: border-color .3s var(--n-bezier);
 `),I(`footer`,`
 padding: var(--n-padding);
 border-top: 1px solid var(--n-divider-color);
 transition: border-color .3s var(--n-bezier);
 `),A(`scrollable, show-header-or-footer`,[I(`content`,`
 padding: var(--n-padding);
 `)])]),k(`popover-shared`,`
 transform-origin: inherit;
 `,[k(`popover-arrow-wrapper`,`
 position: absolute;
 overflow: hidden;
 pointer-events: none;
 `,[k(`popover-arrow`,`
 transition: background-color .3s var(--n-bezier);
 position: absolute;
 display: block;
 width: calc(${Z});
 height: calc(${Z});
 box-shadow: 0 0 8px 0 rgba(0, 0, 0, .12);
 transform: rotate(45deg);
 background-color: var(--n-color);
 pointer-events: all;
 `)]),L(`&.popover-transition-enter-from, &.popover-transition-leave-to`,`
 opacity: 0;
 transform: scale(.85);
 `),L(`&.popover-transition-enter-to, &.popover-transition-leave-from`,`
 transform: scale(1);
 opacity: 1;
 `),L(`&.popover-transition-enter-active`,`
 transition:
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .15s var(--n-bezier-ease-out),
 transform .15s var(--n-bezier-ease-out);
 `),L(`&.popover-transition-leave-active`,`
 transition:
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .15s var(--n-bezier-ease-in),
 transform .15s var(--n-bezier-ease-in);
 `)]),$(`top-start`,`
 top: calc(${Z} / -2);
 left: calc(${Q(`top-start`)} - var(--v-offset-left));
 `),$(`top`,`
 top: calc(${Z} / -2);
 transform: translateX(calc(${Z} / -2)) rotate(45deg);
 left: 50%;
 `),$(`top-end`,`
 top: calc(${Z} / -2);
 right: calc(${Q(`top-end`)} + var(--v-offset-left));
 `),$(`bottom-start`,`
 bottom: calc(${Z} / -2);
 left: calc(${Q(`bottom-start`)} - var(--v-offset-left));
 `),$(`bottom`,`
 bottom: calc(${Z} / -2);
 transform: translateX(calc(${Z} / -2)) rotate(45deg);
 left: 50%;
 `),$(`bottom-end`,`
 bottom: calc(${Z} / -2);
 right: calc(${Q(`bottom-end`)} + var(--v-offset-left));
 `),$(`left-start`,`
 left: calc(${Z} / -2);
 top: calc(${Q(`left-start`)} - var(--v-offset-top));
 `),$(`left`,`
 left: calc(${Z} / -2);
 transform: translateY(calc(${Z} / -2)) rotate(45deg);
 top: 50%;
 `),$(`left-end`,`
 left: calc(${Z} / -2);
 bottom: calc(${Q(`left-end`)} + var(--v-offset-top));
 `),$(`right-start`,`
 right: calc(${Z} / -2);
 top: calc(${Q(`right-start`)} - var(--v-offset-top));
 `),$(`right`,`
 right: calc(${Z} / -2);
 transform: translateY(calc(${Z} / -2)) rotate(45deg);
 top: 50%;
 `),$(`right-end`,`
 right: calc(${Z} / -2);
 bottom: calc(${Q(`right-end`)} + var(--v-offset-top));
 `),...ge({top:[`right-start`,`left-start`],right:[`top-end`,`bottom-end`],bottom:[`right-end`,`left-end`],left:[`top-start`,`bottom-start`]},(e,t)=>{let n=[`right`,`left`].includes(t),r=n?`width`:`height`;return e.map(e=>{let i=e.split(`-`)[1]===`end`,a=`calc((${`var(--v-target-${r}, 0px)`} - ${Z}) / 2)`,o=Q(e);return L(`[v-placement="${e}"] >`,[k(`popover-shared`,[A(`center-arrow`,[k(`popover-arrow`,`${t}: calc(max(${a}, ${o}) ${i?`+`:`-`} var(--v-offset-${n?`left`:`top`}));`)])])])})})]);function Q(e){return[`top`,`bottom`].includes(e.split(`-`)[0])?`var(--n-arrow-offset)`:`var(--n-arrow-offset-vertical)`}function $(e,t){let n=e.split(`-`)[0],r=[`top`,`bottom`].includes(n)?`height: var(--n-space-arrow);`:`width: var(--n-space-arrow);`;return L(`[v-placement="${e}"] >`,[k(`popover-shared`,`
 margin-${X[n]}: var(--n-space);
 `,[A(`show-arrow`,`
 margin-${X[n]}: var(--n-space-arrow);
 `),A(`overlap`,`
 margin: 0;
 `),E(`popover-arrow-wrapper`,`
 right: 0;
 left: 0;
 top: 0;
 bottom: 0;
 ${n}: 100%;
 ${X[n]}: auto;
 ${r}
 `,[k(`popover-arrow`,t)])])])}h();var we=Object.assign(Object.assign({},j.props),{to:x.propTo,show:Boolean,trigger:String,showArrow:Boolean,delay:Number,duration:Number,raw:Boolean,arrowPointToCenter:Boolean,arrowClass:String,arrowStyle:[String,Object],arrowWrapperClass:String,arrowWrapperStyle:[String,Object],displayDirective:String,x:Number,y:Number,flip:Boolean,overlap:Boolean,placement:String,width:[Number,String],keepAliveOnHover:Boolean,scrollable:Boolean,contentClass:String,contentStyle:[Object,String],headerClass:String,headerStyle:[Object,String],footerClass:String,footerStyle:[Object,String],internalDeactivateImmediately:Boolean,animated:Boolean,onClickoutside:Function,internalTrapFocus:Boolean,internalOnAfterLeave:Function,minWidth:Number,maxWidth:Number});function Te({arrowClass:e,arrowStyle:t,arrowWrapperClass:n,arrowWrapperStyle:r,clsPrefix:i}){return s(`div`,{key:`__popover-arrow__`,style:r,class:[`${i}-popover-arrow-wrapper`,n]},s(`div`,{class:[`${i}-popover-arrow`,e],style:t}))}var Ee=a({name:`PopoverBody`,inheritAttrs:!1,props:we,setup(e,{slots:n,attrs:a}){let{namespaceRef:p,mergedClsPrefixRef:h,inlineThemeDisabled:v,mergedRtlRef:y}=N(e),b=j(`Popover`,`-popover`,Ce,Se,e,h),S=te(`Popover`,y,h),w=t(null),T=c(`NPopover`),E=t(null),D=t(e.show),O=t(!1);u(()=>{let{show:t}=e;t&&!ye()&&!e.internalDeactivateImmediately&&(O.value=!0)});let k=i(()=>{let{trigger:t,onClickoutside:n}=e,r=[],{positionManuallyRef:{value:i}}=T;return i||(t===`click`&&!n&&r.push([R,V,void 0,{capture:!0}]),t===`hover`&&r.push([de,B])),n&&r.push([R,V,void 0,{capture:!0}]),(e.displayDirective===`show`||e.animated&&O.value)&&r.push([g,e.show]),r}),A=i(()=>{let{common:{cubicBezierEaseInOut:e,cubicBezierEaseIn:t,cubicBezierEaseOut:n},self:{space:r,spaceArrow:i,padding:a,fontSize:o,textColor:s,dividerColor:c,color:l,boxShadow:u,borderRadius:d,arrowHeight:f,arrowOffset:p,arrowOffsetVertical:m}}=b.value;return{"--n-box-shadow":u,"--n-bezier":e,"--n-bezier-ease-in":t,"--n-bezier-ease-out":n,"--n-font-size":o,"--n-text-color":s,"--n-color":l,"--n-divider-color":c,"--n-border-radius":d,"--n-arrow-height":f,"--n-arrow-offset":p,"--n-arrow-offset-vertical":m,"--n-padding":a,"--n-space":r,"--n-space-arrow":i}}),P=i(()=>{let t=e.width===`trigger`?void 0:J(e.width),n=[];t&&n.push({width:t});let{maxWidth:r,minWidth:i}=e;return r&&n.push({maxWidth:J(r)}),i&&n.push({maxWidth:J(i)}),v||n.push(A.value),n}),F=v?M(`popover`,void 0,A,e):void 0;T.setBodyInstance({syncPosition:I}),l(()=>{T.setBodyInstance(null)}),m(f(e,`show`),t=>{e.animated||(t?D.value=!0:D.value=!1)});function I(){var e;(e=w.value)==null||e.syncPosition()}function L(t){e.trigger===`hover`&&e.keepAliveOnHover&&e.show&&T.handleMouseEnter(t)}function z(t){e.trigger===`hover`&&e.keepAliveOnHover&&T.handleMouseLeave(t)}function B(t){e.trigger===`hover`&&!W().contains(C(t))&&T.handleMouseMoveOutside(t)}function V(t){(e.trigger===`click`&&!W().contains(C(t))||e.onClickoutside)&&T.handleClickOutside(t)}function W(){return T.getTriggerElement()}d(ne,E),d(ie,null),d(ae,null);function G(){if(F?.onRender(),!(e.displayDirective===`show`||e.show||e.animated&&O.value))return null;let t,i=T.internalRenderBodyRef.value,{value:c}=h;if(i)t=i([`${c}-popover-shared`,S?.value&&`${c}-popover--rtl`,F?.themeClass.value,e.overlap&&`${c}-popover-shared--overlap`,e.showArrow&&`${c}-popover-shared--show-arrow`,e.arrowPointToCenter&&`${c}-popover-shared--center-arrow`],E,P.value,L,z);else{let{value:i}=T.extraClassRef,{internalTrapFocus:l}=e,u=!U(n.header)||!U(n.footer),d=()=>{let t=u?s(o,null,H(n.header,t=>t?s(`div`,{class:[`${c}-popover__header`,e.headerClass],style:e.headerStyle},t):null),H(n.default,t=>t?s(`div`,{class:[`${c}-popover__content`,e.contentClass],style:e.contentStyle},n):null),H(n.footer,t=>t?s(`div`,{class:[`${c}-popover__footer`,e.footerClass],style:e.footerStyle},t):null)):e.scrollable?n.default?.call(n):s(`div`,{class:[`${c}-popover__content`,e.contentClass],style:e.contentStyle},n);return[e.scrollable?s(ee,{themeOverrides:b.value.peerOverrides.Scrollbar,theme:b.value.peers.Scrollbar,contentClass:u?void 0:`${c}-popover__content ${e.contentClass??``}`,contentStyle:u?void 0:e.contentStyle},{default:()=>t}):t,e.showArrow?Te({arrowClass:e.arrowClass,arrowStyle:e.arrowStyle,arrowWrapperClass:e.arrowWrapperClass,arrowWrapperStyle:e.arrowWrapperStyle,clsPrefix:c}):null]};t=s(`div`,r({class:[`${c}-popover`,`${c}-popover-shared`,S?.value&&`${c}-popover--rtl`,F?.themeClass.value,i.map(e=>`${c}-${e}`),{[`${c}-popover--scrollable`]:e.scrollable,[`${c}-popover--show-header-or-footer`]:u,[`${c}-popover--raw`]:e.raw,[`${c}-popover-shared--overlap`]:e.overlap,[`${c}-popover-shared--show-arrow`]:e.showArrow,[`${c}-popover-shared--center-arrow`]:e.arrowPointToCenter}],ref:E,style:P.value,onKeydown:T.handleKeydown,onMouseenter:L,onMouseleave:z},a),l?s(re,{active:e.show,autoFocus:!0},{default:d}):d())}return _(t,k.value)}return{displayed:O,namespace:p,isMounted:T.isMountedRef,zIndex:T.zIndexRef,followerRef:w,adjustedTo:x(e),followerEnabled:D,renderContentNode:G}},render(){return s(y,{ref:`followerRef`,zIndex:this.zIndex,show:this.show,enabled:this.followerEnabled,to:this.adjustedTo,x:this.x,y:this.y,flip:this.flip,placement:this.placement,containerClass:this.namespace,overlap:this.overlap,width:this.width===`trigger`?`target`:void 0,teleportDisabled:this.adjustedTo===x.tdkey},{default:()=>this.animated?s(p,{name:`popover-transition`,appear:this.isMounted,onEnter:()=>{this.followerEnabled=!0},onAfterLeave:()=>{var e;(e=this.internalOnAfterLeave)==null||e.call(this),this.followerEnabled=!1,this.displayed=!1}},{default:this.renderContentNode}):this.renderContentNode()})}});h();var De=Object.keys(we),Oe={focus:[`onFocus`,`onBlur`],click:[`onClick`],hover:[`onMouseenter`,`onMouseleave`],manual:[],nested:[`onFocus`,`onBlur`,`onMouseenter`,`onMouseleave`,`onClick`]};function ke(e,t,n){Oe[t].forEach(t=>{e.props?e.props=Object.assign({},e.props):e.props={};let r=e.props[t],i=n[t];r?e.props[t]=(...e)=>{r(...e),i(...e)}:e.props[t]=i})}var Ae={show:{type:Boolean,default:void 0},defaultShow:Boolean,showArrow:{type:Boolean,default:!0},trigger:{type:String,default:`hover`},delay:{type:Number,default:100},duration:{type:Number,default:100},raw:Boolean,placement:{type:String,default:`top`},x:Number,y:Number,arrowPointToCenter:Boolean,disabled:Boolean,getDisabled:Function,displayDirective:{type:String,default:`if`},arrowClass:String,arrowStyle:[String,Object],arrowWrapperClass:String,arrowWrapperStyle:[String,Object],flip:{type:Boolean,default:!0},animated:{type:Boolean,default:!0},width:{type:[Number,String],default:void 0},overlap:Boolean,keepAliveOnHover:{type:Boolean,default:!0},zIndex:Number,to:x.propTo,scrollable:Boolean,contentClass:String,contentStyle:[Object,String],headerClass:String,headerStyle:[Object,String],footerClass:String,footerStyle:[Object,String],onClickoutside:Function,"onUpdate:show":[Function,Array],onUpdateShow:[Function,Array],internalDeactivateImmediately:Boolean,internalSyncTargetWithParent:Boolean,internalInheritedEventHandlers:{type:Array,default:()=>[]},internalTrapFocus:Boolean,internalExtraClass:{type:Array,default:()=>[]},onShow:[Function,Array],onHide:[Function,Array],arrow:{type:Boolean,default:void 0},minWidth:Number,maxWidth:Number},je=a({name:`Popover`,inheritAttrs:!1,props:Object.assign(Object.assign(Object.assign({},j.props),Ae),{internalOnAfterLeave:Function,internalRenderBody:Function}),slots:Object,__popover__:!0,setup(e){let n=O(),r=t(null),a=i(()=>e.show),o=t(e.defaultShow),s=oe(a,o),c=G(()=>e.disabled?!1:s.value),l=()=>{if(e.disabled)return!0;let{getDisabled:t}=e;return!!t?.()},p=()=>l()?!1:s.value,m=fe(e,[`arrow`,`showArrow`]),h=i(()=>e.overlap?!1:m.value),g=null,_=t(null),v=t(null),y=G(()=>e.x!==void 0&&e.y!==void 0);function b(t){let{"onUpdate:show":n,onUpdateShow:r,onShow:i,onHide:a}=e;o.value=t,n&&W(n,t),r&&W(r,t),t&&i&&W(i,!0),t&&a&&W(a,!1)}function x(){g&&g.syncPosition()}function S(){let{value:e}=_;e&&(window.clearTimeout(e),_.value=null)}function C(){let{value:e}=v;e&&(window.clearTimeout(e),v.value=null)}function ee(){let t=l();if(e.trigger===`focus`&&!t){if(p())return;b(!0)}}function w(){let t=l();if(e.trigger===`focus`&&!t){if(!p())return;b(!1)}}function T(){let t=l();if(e.trigger===`hover`&&!t){if(C(),_.value!==null||p())return;let t=()=>{b(!0),_.value=null},{delay:n}=e;n===0?t():_.value=window.setTimeout(t,n)}}function E(){let t=l();if(e.trigger===`hover`&&!t){if(S(),v.value!==null||!p())return;let t=()=>{b(!1),v.value=null},{duration:n}=e;n===0?t():v.value=window.setTimeout(t,n)}}function D(){E()}function k(t){var n;p()&&(e.trigger===`click`&&(S(),C(),b(!1)),(n=e.onClickoutside)==null||n.call(e,t))}function A(){e.trigger===`click`&&!l()&&(S(),C(),b(!p()))}function j(t){e.internalTrapFocus&&t.key===`Escape`&&(S(),C(),b(!1))}function te(e){o.value=e}function M(){return r.value?.targetRef}function N(e){g=e}return d(`NPopover`,{getTriggerElement:M,handleKeydown:j,handleMouseEnter:T,handleMouseLeave:E,handleClickOutside:k,handleMouseMoveOutside:D,setBodyInstance:N,positionManuallyRef:y,isMountedRef:n,zIndexRef:f(e,`zIndex`),extraClassRef:f(e,`internalExtraClass`),internalRenderBodyRef:f(e,`internalRenderBody`)}),u(()=>{s.value&&l()&&b(!1)}),{binderInstRef:r,positionManually:y,mergedShowConsideringDisabledProp:c,uncontrolledShow:o,mergedShowArrow:h,getMergedShow:p,setShow:te,handleClick:A,handleMouseEnter:T,handleMouseLeave:E,handleFocus:ee,handleBlur:w,syncPosition:x}},render(){let{positionManually:t,$slots:r}=this,i,a=!1;if(!t&&(i=B(r,`trigger`),i)){i=e(i),i=i.type===n?s(`span`,[i]):i;let r={onClick:this.handleClick,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onFocus:this.handleFocus,onBlur:this.handleBlur};if(i.type?.__popover__)a=!0,i.props||(i.props={internalSyncTargetWithParent:!0,internalInheritedEventHandlers:[]}),i.props.internalSyncTargetWithParent=!0,i.props.internalInheritedEventHandlers?i.props.internalInheritedEventHandlers=[r,...i.props.internalInheritedEventHandlers]:i.props.internalInheritedEventHandlers=[r];else{let{internalInheritedEventHandlers:e}=this,n=[r,...e];ke(i,e?`nested`:t?`manual`:this.trigger,{onBlur:e=>{n.forEach(t=>{t.onBlur(e)})},onFocus:e=>{n.forEach(t=>{t.onFocus(e)})},onClick:e=>{n.forEach(t=>{t.onClick(e)})},onMouseenter:e=>{n.forEach(t=>{t.onMouseenter(e)})},onMouseleave:e=>{n.forEach(t=>{t.onMouseleave(e)})}})}}return s(v,{ref:`binderInstRef`,syncTarget:!a,syncTargetWithParent:this.internalSyncTargetWithParent},{default:()=>{this.mergedShowConsideringDisabledProp;let e=this.getMergedShow();return[this.internalTrapFocus&&e?_(s(`div`,{style:{position:`fixed`,top:0,right:0,bottom:0,left:0}}),[[z,{enabled:e,zIndex:this.zIndex}]]):null,t?null:s(b,null,{default:()=>i}),s(Ee,V(this.$props,De,Object.assign(Object.assign({},this.$attrs),{showArrow:this.mergedShowArrow,show:e})),{default:()=>{var e;return(e=this.$slots).default?.call(e)},header:()=>{var e;return(e=this.$slots).header?.call(e)},footer:()=>{var e;return(e=this.$slots).footer?.call(e)}})]}})}});export{xe as a,Se as i,Ae as n,J as o,Te as r,fe as s,je as t};