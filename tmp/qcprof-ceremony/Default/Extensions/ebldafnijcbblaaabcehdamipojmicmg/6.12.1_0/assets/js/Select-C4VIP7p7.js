import{Dt as e,O as t,R as n,S as r,V as i,et as a,ht as o,it as s,jt as c,l,mt as u,ot as d,q as f,s as p,v as m,vt as h}from"./vendor-vue-DWPVDMYX.js";import{a as g,c as _,i as v,o as y,s as b,t as x}from"./use-adjusted-to-CqjcwzWd.js";import{t as S}from"./happens-in-D4nrdV77.js";import{f as C,m as w,o as T}from"./Scrollbar-C2_Btqoz.js";import{D as E,E as D,F as ee,P as O,S as k,T as A,c as j,d as M,f as te,h as N,p as P,w as F,x as I,y as L}from"./light-DpwAPC3D.js";import{g as R}from"./keep-JWqMRowY.js";import{s as ne,t as z}from"./Popover-CfjSih8o.js";import{a as B,o as V}from"./resolve-slot-che0Bk1I.js";import{t as re}from"./use-merged-state-B3IceA5s.js";import{t as H}from"./Close-BroLg2Ba.js";import{a as ie,i as U,n as ae,r as oe,s as W,t as G}from"./utils-C6YpYhkC.js";import{t as se}from"./color-to-class-G4jmrDIg.js";import{n as ce}from"./event-DLQ7I3I8.js";import{t as le}from"./use-form-item-iyXDxg2p.js";import{t as ue}from"./use-locale-DQjgvFQx.js";import{t as K}from"./Suffix-CInyqvGK.js";import{t as de}from"./create-BdIDv8ea.js";import{t as fe}from"./fade-in-scale-up.cssr-CEGm8PaS.js";import{a as pe,r as me,t as he}from"./light-DeVS3cqb.js";p();var q=`v-hidden`,ge=g(`[v-hidden]`,{display:`none!important`}),J=n({name:`Overflow`,props:{getCounter:Function,getTail:Function,updateCounter:Function,onUpdateCount:Function,onUpdateOverflow:Function},setup(t,{slots:n}){let r=e(null),i=e(null);function o(e){let{value:a}=r,{getCounter:o,getTail:s}=t,c;if(c=o===void 0?i.value:o(),!a||!c)return;c.hasAttribute(q)&&c.removeAttribute(q);let{children:l}=a;if(e.showAllItemsBeforeCalculate)for(let e of l)e.hasAttribute(q)&&e.removeAttribute(q);let u=a.offsetWidth,d=[],f=n.tail?s?.():null,p=f?f.offsetWidth:0,m=!1,h=a.children.length-+!!n.tail;for(let e=0;e<h-1;++e){if(e<0)continue;let n=l[e];if(m){n.hasAttribute(q)||n.setAttribute(q,``);continue}else n.hasAttribute(q)&&n.removeAttribute(q);let r=n.offsetWidth;if(p+=r,d[e]=r,p>u){let{updateCounter:n}=t;for(let r=e;r>=0;--r){let i=h-1-r;n===void 0?c.textContent=`${i}`:n(i);let a=c.offsetWidth;if(p-=d[r],p+a<=u||r===0){m=!0,e=r-1,f&&(e===-1?(f.style.maxWidth=`${u-a}px`,f.style.boxSizing=`border-box`):f.style.maxWidth=``);let{onUpdateCount:n}=t;n&&n(i);break}}}}let{onUpdateOverflow:g}=t;m?g!==void 0&&g(!0):(g!==void 0&&g(!1),c.setAttribute(q,``))}let s=O();return ge.mount({id:`vueuc/overflow`,head:!0,anchorMetaName:y,ssr:s}),a(()=>o({showAllItemsBeforeCalculate:!1})),{selfRef:r,counterRef:i,sync:o}},render(){let{$slots:e}=this;return f(()=>this.sync({showAllItemsBeforeCalculate:!1})),i(`div`,{class:`v-overflow`,ref:`selfRef`},[d(e,`default`),e.counter?e.counter():i(`span`,{style:{display:`inline-block`},ref:`counterRef`}),e.tail?e.tail():null])}});function Y(e){switch(typeof e){case`string`:return e||void 0;case`number`:return String(e);default:return}}var X={color:Object,type:{type:String,default:`default`},round:Boolean,size:String,closable:Boolean,disabled:{type:Boolean,default:void 0}},Z=k(`tag`,`
 --n-close-margin: var(--n-close-margin-top) var(--n-close-margin-right) var(--n-close-margin-bottom) var(--n-close-margin-left);
 white-space: nowrap;
 position: relative;
 box-sizing: border-box;
 cursor: default;
 display: inline-flex;
 align-items: center;
 flex-wrap: nowrap;
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 color: var(--n-text-color);
 background-color: var(--n-color);
 transition: 
 border-color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 line-height: 1;
 height: var(--n-height);
 font-size: var(--n-font-size);
`,[A(`strong`,`
 font-weight: var(--n-font-weight-strong);
 `),F(`border`,`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border-radius: inherit;
 border: var(--n-border);
 transition: border-color .3s var(--n-bezier);
 `),F(`icon`,`
 display: flex;
 margin: 0 4px 0 0;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 font-size: var(--n-avatar-size-override);
 `),F(`avatar`,`
 display: flex;
 margin: 0 6px 0 0;
 `),F(`close`,`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),A(`round`,`
 padding: 0 calc(var(--n-height) / 3);
 border-radius: calc(var(--n-height) / 2);
 `,[F(`icon`,`
 margin: 0 4px 0 calc((var(--n-height) - 8px) / -2);
 `),F(`avatar`,`
 margin: 0 6px 0 calc((var(--n-height) - 8px) / -2);
 `),A(`closable`,`
 padding: 0 calc(var(--n-height) / 4) 0 calc(var(--n-height) / 3);
 `)]),A(`icon, avatar`,[A(`round`,`
 padding: 0 calc(var(--n-height) / 3) 0 calc(var(--n-height) / 2);
 `)]),A(`disabled`,`
 cursor: not-allowed !important;
 opacity: var(--n-opacity-disabled);
 `),A(`checkable`,`
 cursor: pointer;
 box-shadow: none;
 color: var(--n-text-color-checkable);
 background-color: var(--n-color-checkable);
 `,[D(`disabled`,[I(`&:hover`,`background-color: var(--n-color-hover-checkable);`,[D(`checked`,`color: var(--n-text-color-hover-checkable);`)]),I(`&:active`,`background-color: var(--n-color-pressed-checkable);`,[D(`checked`,`color: var(--n-text-color-pressed-checkable);`)])]),A(`checked`,`
 color: var(--n-text-color-checked);
 background-color: var(--n-color-checked);
 `,[D(`disabled`,[I(`&:hover`,`background-color: var(--n-color-checked-hover);`),I(`&:active`,`background-color: var(--n-color-checked-pressed);`)])])])]);p();var Q=Object.assign(Object.assign(Object.assign({},j.props),X),{bordered:{type:Boolean,default:void 0},checked:Boolean,checkable:Boolean,strong:Boolean,triggerClickOnClose:Boolean,onClose:[Array,Function],onMouseenter:Function,onMouseleave:Function,"onUpdate:checked":Function,onUpdateChecked:Function,internalCloseFocusable:{type:Boolean,default:!0},internalCloseIsButtonTag:{type:Boolean,default:!0},onCheckedChange:Function}),$=L(`n-tag`),_e=n({name:`Tag`,props:Q,slots:Object,setup(n){let r=e(null),{mergedBorderedRef:i,mergedClsPrefixRef:a,inlineThemeDisabled:o,mergedRtlRef:l,mergedComponentPropsRef:u}=P(n),d=t(()=>n.size||u?.value?.Tag?.size||`medium`),f=j(`Tag`,`-tag`,Z,pe,n,a);s($,{roundRef:c(n,`round`)});function p(){if(!n.disabled&&n.checkable){let{checked:e,onCheckedChange:t,onUpdateChecked:r,"onUpdate:checked":i}=n;r&&r(!e),i&&i(!e),t&&t(!e)}}function m(e){if(n.triggerClickOnClose||e.stopPropagation(),!n.disabled){let{onClose:t}=n;t&&V(t,e)}}let h={setTextContent(e){let{value:t}=r;t&&(t.textContent=e)}},g=M(`Tag`,l,a),_=t(()=>{let{type:e,color:{color:t,textColor:r}={}}=n,a=d.value,{common:{cubicBezierEaseInOut:o},self:{padding:s,closeMargin:c,borderRadius:l,opacityDisabled:u,textColorCheckable:p,textColorHoverCheckable:m,textColorPressedCheckable:h,textColorChecked:g,colorCheckable:_,colorHoverCheckable:v,colorPressedCheckable:y,colorChecked:b,colorCheckedHover:x,colorCheckedPressed:S,closeBorderRadius:w,fontWeightStrong:T,[E(`colorBordered`,e)]:D,[E(`closeSize`,a)]:ee,[E(`closeIconSize`,a)]:O,[E(`fontSize`,a)]:k,[E(`height`,a)]:A,[E(`color`,e)]:j,[E(`textColor`,e)]:M,[E(`border`,e)]:te,[E(`closeIconColor`,e)]:N,[E(`closeIconColorHover`,e)]:P,[E(`closeIconColorPressed`,e)]:F,[E(`closeColorHover`,e)]:I,[E(`closeColorPressed`,e)]:L}}=f.value,R=C(c);return{"--n-font-weight-strong":T,"--n-avatar-size-override":`calc(${A} - 8px)`,"--n-bezier":o,"--n-border-radius":l,"--n-border":te,"--n-close-icon-size":O,"--n-close-color-pressed":L,"--n-close-color-hover":I,"--n-close-border-radius":w,"--n-close-icon-color":N,"--n-close-icon-color-hover":P,"--n-close-icon-color-pressed":F,"--n-close-icon-color-disabled":N,"--n-close-margin-top":R.top,"--n-close-margin-right":R.right,"--n-close-margin-bottom":R.bottom,"--n-close-margin-left":R.left,"--n-close-size":ee,"--n-color":t||(i.value?D:j),"--n-color-checkable":_,"--n-color-checked":b,"--n-color-checked-hover":x,"--n-color-checked-pressed":S,"--n-color-hover-checkable":v,"--n-color-pressed-checkable":y,"--n-font-size":k,"--n-height":A,"--n-opacity-disabled":u,"--n-padding":s,"--n-text-color":r||M,"--n-text-color-checkable":p,"--n-text-color-checked":g,"--n-text-color-hover-checkable":m,"--n-text-color-pressed-checkable":h}}),v=o?te(`tag`,t(()=>{let e=``,{type:t,color:{color:r,textColor:a}={}}=n;return e+=t[0],e+=d.value[0],r&&(e+=`a${se(r)}`),a&&(e+=`b${se(a)}`),i.value&&(e+=`c`),e}),_,n):void 0;return Object.assign(Object.assign({},h),{rtlEnabled:g,mergedClsPrefix:a,contentRef:r,mergedBordered:i,handleClick:p,handleCloseClick:m,cssVars:o?void 0:_,themeClass:v?.themeClass,onRender:v?.onRender})},render(){var e;let{mergedClsPrefix:t,rtlEnabled:n,closable:r,color:{borderColor:a}={},round:o,onRender:s,$slots:c}=this;s?.();let l=B(c.avatar,e=>e&&i(`div`,{class:`${t}-tag__avatar`},e)),u=B(c.icon,e=>e&&i(`div`,{class:`${t}-tag__icon`},e));return i(`div`,{class:[`${t}-tag`,this.themeClass,{[`${t}-tag--rtl`]:n,[`${t}-tag--strong`]:this.strong,[`${t}-tag--disabled`]:this.disabled,[`${t}-tag--checkable`]:this.checkable,[`${t}-tag--checked`]:this.checkable&&this.checked,[`${t}-tag--round`]:o,[`${t}-tag--avatar`]:l,[`${t}-tag--icon`]:u,[`${t}-tag--closable`]:r}],style:this.cssVars,onClick:this.handleClick,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},u||l,i(`span`,{class:`${t}-tag__content`,ref:`contentRef`},(e=this.$slots).default?.call(e)),!this.checkable&&r?i(H,{clsPrefix:t,class:`${t}-tag__close`,disabled:this.disabled,onClick:this.handleCloseClick,focusable:this.internalCloseFocusable,round:o,isButtonTag:this.internalCloseIsButtonTag,absolute:!0}):null,!this.checkable&&this.mergedBordered?i(`div`,{class:`${t}-tag__border`,style:{borderColor:a}}):null)}}),ve=I([k(`base-selection`,`
 --n-padding-single: var(--n-padding-single-top) var(--n-padding-single-right) var(--n-padding-single-bottom) var(--n-padding-single-left);
 --n-padding-multiple: var(--n-padding-multiple-top) var(--n-padding-multiple-right) var(--n-padding-multiple-bottom) var(--n-padding-multiple-left);
 position: relative;
 z-index: auto;
 box-shadow: none;
 width: 100%;
 max-width: 100%;
 display: inline-block;
 vertical-align: bottom;
 border-radius: var(--n-border-radius);
 min-height: var(--n-height);
 line-height: 1.5;
 font-size: var(--n-font-size);
 `,[k(`base-loading`,`
 color: var(--n-loading-color);
 `),k(`base-selection-tags`,`min-height: var(--n-height);`),F(`border, state-border`,`
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 pointer-events: none;
 border: var(--n-border);
 border-radius: inherit;
 transition:
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `),F(`state-border`,`
 z-index: 1;
 border-color: #0000;
 `),k(`base-suffix`,`
 cursor: pointer;
 position: absolute;
 top: 50%;
 transform: translateY(-50%);
 right: 10px;
 `,[F(`arrow`,`
 font-size: var(--n-arrow-size);
 color: var(--n-arrow-color);
 transition: color .3s var(--n-bezier);
 `)]),k(`base-selection-overlay`,`
 display: flex;
 align-items: center;
 white-space: nowrap;
 pointer-events: none;
 position: absolute;
 top: 0;
 right: 0;
 bottom: 0;
 left: 0;
 padding: var(--n-padding-single);
 transition: color .3s var(--n-bezier);
 `,[F(`wrapper`,`
 flex-basis: 0;
 flex-grow: 1;
 overflow: hidden;
 text-overflow: ellipsis;
 `)]),k(`base-selection-placeholder`,`
 color: var(--n-placeholder-color);
 `,[F(`inner`,`
 max-width: 100%;
 overflow: hidden;
 `)]),k(`base-selection-tags`,`
 cursor: pointer;
 outline: none;
 box-sizing: border-box;
 position: relative;
 z-index: auto;
 display: flex;
 padding: var(--n-padding-multiple);
 flex-wrap: wrap;
 align-items: center;
 width: 100%;
 vertical-align: bottom;
 background-color: var(--n-color);
 border-radius: inherit;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),k(`base-selection-label`,`
 height: var(--n-height);
 display: inline-flex;
 width: 100%;
 vertical-align: bottom;
 cursor: pointer;
 outline: none;
 z-index: auto;
 box-sizing: border-box;
 position: relative;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 border-radius: inherit;
 background-color: var(--n-color);
 align-items: center;
 `,[k(`base-selection-input`,`
 font-size: inherit;
 line-height: inherit;
 outline: none;
 cursor: pointer;
 box-sizing: border-box;
 border:none;
 width: 100%;
 padding: var(--n-padding-single);
 background-color: #0000;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 caret-color: var(--n-caret-color);
 `,[F(`content`,`
 text-overflow: ellipsis;
 overflow: hidden;
 white-space: nowrap; 
 `)]),F(`render-label`,`
 color: var(--n-text-color);
 `)]),D(`disabled`,[I(`&:hover`,[F(`state-border`,`
 box-shadow: var(--n-box-shadow-hover);
 border: var(--n-border-hover);
 `)]),A(`focus`,[F(`state-border`,`
 box-shadow: var(--n-box-shadow-focus);
 border: var(--n-border-focus);
 `)]),A(`active`,[F(`state-border`,`
 box-shadow: var(--n-box-shadow-active);
 border: var(--n-border-active);
 `),k(`base-selection-label`,`background-color: var(--n-color-active);`),k(`base-selection-tags`,`background-color: var(--n-color-active);`)])]),A(`disabled`,`cursor: not-allowed;`,[F(`arrow`,`
 color: var(--n-arrow-color-disabled);
 `),k(`base-selection-label`,`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `,[k(`base-selection-input`,`
 cursor: not-allowed;
 color: var(--n-text-color-disabled);
 `),F(`render-label`,`
 color: var(--n-text-color-disabled);
 `)]),k(`base-selection-tags`,`
 cursor: not-allowed;
 background-color: var(--n-color-disabled);
 `),k(`base-selection-placeholder`,`
 cursor: not-allowed;
 color: var(--n-placeholder-color-disabled);
 `)]),k(`base-selection-input-tag`,`
 height: calc(var(--n-height) - 6px);
 line-height: calc(var(--n-height) - 6px);
 outline: none;
 display: none;
 position: relative;
 margin-bottom: 3px;
 max-width: 100%;
 vertical-align: bottom;
 `,[F(`input`,`
 font-size: inherit;
 font-family: inherit;
 min-width: 1px;
 padding: 0;
 background-color: #0000;
 outline: none;
 border: none;
 max-width: 100%;
 overflow: hidden;
 width: 1em;
 line-height: inherit;
 cursor: pointer;
 color: var(--n-text-color);
 caret-color: var(--n-caret-color);
 `),F(`mirror`,`
 position: absolute;
 left: 0;
 top: 0;
 white-space: pre;
 visibility: hidden;
 user-select: none;
 -webkit-user-select: none;
 opacity: 0;
 `)]),[`warning`,`error`].map(e=>A(`${e}-status`,[F(`state-border`,`border: var(--n-border-${e});`),D(`disabled`,[I(`&:hover`,[F(`state-border`,`
 box-shadow: var(--n-box-shadow-hover-${e});
 border: var(--n-border-hover-${e});
 `)]),A(`active`,[F(`state-border`,`
 box-shadow: var(--n-box-shadow-active-${e});
 border: var(--n-border-active-${e});
 `),k(`base-selection-label`,`background-color: var(--n-color-active-${e});`),k(`base-selection-tags`,`background-color: var(--n-color-active-${e});`)]),A(`focus`,[F(`state-border`,`
 box-shadow: var(--n-box-shadow-focus-${e});
 border: var(--n-border-focus-${e});
 `)])])]))]),k(`base-selection-popover`,`
 margin-bottom: -3px;
 display: flex;
 flex-wrap: wrap;
 margin-right: -8px;
 `),k(`base-selection-tag-wrapper`,`
 max-width: 100%;
 display: inline-flex;
 padding: 0 7px 3px 0;
 `,[I(`&:last-child`,`padding-right: 0;`),k(`tag`,`
 font-size: 14px;
 max-width: 100%;
 `,[F(`content`,`
 line-height: 1.25;
 text-overflow: ellipsis;
 overflow: hidden;
 `)])])]);p();var ye=n({name:`InternalSelection`,props:Object.assign(Object.assign({},j.props),{clsPrefix:{type:String,required:!0},bordered:{type:Boolean,default:void 0},active:Boolean,pattern:{type:String,default:``},placeholder:String,selectedOption:{type:Object,default:null},selectedOptions:{type:Array,default:null},labelField:{type:String,default:`label`},valueField:{type:String,default:`value`},multiple:Boolean,filterable:Boolean,clearable:Boolean,disabled:Boolean,size:{type:String,default:`medium`},loading:Boolean,autofocus:Boolean,showArrow:{type:Boolean,default:!0},inputProps:Object,focused:Boolean,renderTag:Function,onKeydown:Function,onClick:Function,onBlur:Function,onFocus:Function,onDeleteOption:Function,maxTagCount:[String,Number],ellipsisTagPopoverProps:Object,onClear:Function,onPatternInput:Function,onPatternFocus:Function,onPatternBlur:Function,renderLabel:Function,status:String,inlineThemeDisabled:Boolean,ignoreComposition:{type:Boolean,default:!0},onResize:Function}),setup(n){let{mergedClsPrefixRef:r,mergedRtlRef:i}=P(n),s=M(`InternalSelection`,i,r),l=e(null),d=e(null),p=e(null),m=e(null),h=e(null),g=e(null),_=e(null),v=e(null),y=e(null),b=e(null),x=e(!1),S=e(!1),w=e(!1),T=j(`InternalSelection`,`-internal-selection`,ve,me,n,c(n,`clsPrefix`)),D=t(()=>n.clearable&&!n.disabled&&(w.value||n.active)),ee=t(()=>n.selectedOption?n.renderTag?n.renderTag({option:n.selectedOption,handleClose:()=>{}}):n.renderLabel?n.renderLabel(n.selectedOption,!0):N(n.selectedOption[n.labelField],n.selectedOption,!0):n.placeholder),O=t(()=>{let e=n.selectedOption;if(e)return e[n.labelField]}),k=t(()=>n.multiple?!!(Array.isArray(n.selectedOptions)&&n.selectedOptions.length):n.selectedOption!==null);function A(){var e;let{value:t}=l;if(t){let{value:r}=d;r&&(r.style.width=`${t.offsetWidth}px`,n.maxTagCount!==`responsive`&&((e=y.value)==null||e.sync({showAllItemsBeforeCalculate:!1})))}}function F(){let{value:e}=b;e&&(e.style.display=`none`)}function I(){let{value:e}=b;e&&(e.style.display=`inline-block`)}u(c(n,`active`),e=>{e||F()}),u(c(n,`pattern`),()=>{n.multiple&&f(A)});function L(e){let{onFocus:t}=n;t&&t(e)}function R(e){let{onBlur:t}=n;t&&t(e)}function ne(e){let{onDeleteOption:t}=n;t&&t(e)}function z(e){let{onClear:t}=n;t&&t(e)}function B(e){let{onPatternInput:t}=n;t&&t(e)}function V(e){(!e.relatedTarget||!p.value?.contains(e.relatedTarget))&&L(e)}function re(e){p.value?.contains(e.relatedTarget)||R(e)}function H(e){z(e)}function ie(){w.value=!0}function U(){w.value=!1}function ae(e){!n.active||!n.filterable||e.target!==d.value&&e.preventDefault()}function oe(e){ne(e)}let G=e(!1);function se(e){if(e.key===`Backspace`&&!G.value&&!n.pattern.length){let{selectedOptions:e}=n;e?.length&&oe(e[e.length-1])}}let ce=null;function le(e){let{value:t}=l;t&&(t.textContent=e.target.value,A()),n.ignoreComposition&&G.value?ce=e:B(e)}function ue(){G.value=!0}function K(){G.value=!1,n.ignoreComposition&&B(ce),ce=null}function de(e){var t;S.value=!0,(t=n.onPatternFocus)==null||t.call(n,e)}function fe(e){var t;S.value=!1,(t=n.onPatternBlur)==null||t.call(n,e)}function pe(){var e,t;if(n.filterable)S.value=!1,(e=g.value)==null||e.blur(),(t=d.value)==null||t.blur();else if(n.multiple){let{value:e}=m;e?.blur()}else{let{value:e}=h;e?.blur()}}function he(){var e,t,r;n.filterable?(S.value=!1,(e=g.value)==null||e.focus()):n.multiple?(t=m.value)==null||t.focus():(r=h.value)==null||r.focus()}function q(){let{value:e}=d;e&&(I(),e.focus())}function ge(){let{value:e}=d;e&&e.blur()}function J(e){let{value:t}=_;t&&t.setTextContent(`+${e}`)}function Y(){let{value:e}=v;return e}function X(){return d.value}let Z=null;function Q(){Z!==null&&window.clearTimeout(Z)}function $(){n.active||(Q(),Z=window.setTimeout(()=>{k.value&&(x.value=!0)},100))}function _e(){Q()}function ye(e){e||(Q(),x.value=!1)}u(k,e=>{e||(x.value=!1)}),a(()=>{o(()=>{let e=g.value;e&&(n.disabled?e.removeAttribute(`tabindex`):e.tabIndex=S.value?-1:0)})}),W(p,n.onResize);let{inlineThemeDisabled:be}=n,xe=t(()=>{let{size:e}=n,{common:{cubicBezierEaseInOut:t},self:{fontWeight:r,borderRadius:i,color:a,placeholderColor:o,textColor:s,paddingSingle:c,paddingMultiple:l,caretColor:u,colorDisabled:d,textColorDisabled:f,placeholderColorDisabled:p,colorActive:m,boxShadowFocus:h,boxShadowActive:g,boxShadowHover:_,border:v,borderFocus:y,borderHover:b,borderActive:x,arrowColor:S,arrowColorDisabled:w,loadingColor:D,colorActiveWarning:ee,boxShadowFocusWarning:O,boxShadowActiveWarning:k,boxShadowHoverWarning:A,borderWarning:j,borderFocusWarning:M,borderHoverWarning:te,borderActiveWarning:N,colorActiveError:P,boxShadowFocusError:F,boxShadowActiveError:I,boxShadowHoverError:L,borderError:R,borderFocusError:ne,borderHoverError:z,borderActiveError:B,clearColor:V,clearColorHover:re,clearColorPressed:H,clearSize:ie,arrowSize:U,[E(`height`,e)]:ae,[E(`fontSize`,e)]:oe}}=T.value,W=C(c),G=C(l);return{"--n-bezier":t,"--n-border":v,"--n-border-active":x,"--n-border-focus":y,"--n-border-hover":b,"--n-border-radius":i,"--n-box-shadow-active":g,"--n-box-shadow-focus":h,"--n-box-shadow-hover":_,"--n-caret-color":u,"--n-color":a,"--n-color-active":m,"--n-color-disabled":d,"--n-font-size":oe,"--n-height":ae,"--n-padding-single-top":W.top,"--n-padding-multiple-top":G.top,"--n-padding-single-right":W.right,"--n-padding-multiple-right":G.right,"--n-padding-single-left":W.left,"--n-padding-multiple-left":G.left,"--n-padding-single-bottom":W.bottom,"--n-padding-multiple-bottom":G.bottom,"--n-placeholder-color":o,"--n-placeholder-color-disabled":p,"--n-text-color":s,"--n-text-color-disabled":f,"--n-arrow-color":S,"--n-arrow-color-disabled":w,"--n-loading-color":D,"--n-color-active-warning":ee,"--n-box-shadow-focus-warning":O,"--n-box-shadow-active-warning":k,"--n-box-shadow-hover-warning":A,"--n-border-warning":j,"--n-border-focus-warning":M,"--n-border-hover-warning":te,"--n-border-active-warning":N,"--n-color-active-error":P,"--n-box-shadow-focus-error":F,"--n-box-shadow-active-error":I,"--n-box-shadow-hover-error":L,"--n-border-error":R,"--n-border-focus-error":ne,"--n-border-hover-error":z,"--n-border-active-error":B,"--n-clear-size":ie,"--n-clear-color":V,"--n-clear-color-hover":re,"--n-clear-color-pressed":H,"--n-arrow-size":U,"--n-font-weight":r}}),Se=be?te(`internal-selection`,t(()=>n.size[0]),xe,n):void 0;return{mergedTheme:T,mergedClearable:D,mergedClsPrefix:r,rtlEnabled:s,patternInputFocused:S,filterablePlaceholder:ee,label:O,selected:k,showTagsPanel:x,isComposing:G,counterRef:_,counterWrapperRef:v,patternInputMirrorRef:l,patternInputRef:d,selfRef:p,multipleElRef:m,singleElRef:h,patternInputWrapperRef:g,overflowRef:y,inputTagElRef:b,handleMouseDown:ae,handleFocusin:V,handleClear:H,handleMouseEnter:ie,handleMouseLeave:U,handleDeleteOption:oe,handlePatternKeyDown:se,handlePatternInputInput:le,handlePatternInputBlur:fe,handlePatternInputFocus:de,handleMouseEnterCounter:$,handleMouseLeaveCounter:_e,handleFocusout:re,handleCompositionEnd:K,handleCompositionStart:ue,onPopoverUpdateShow:ye,focus:he,focusInput:q,blur:pe,blurInput:ge,updateCounter:J,getCounter:Y,getTail:X,renderLabel:n.renderLabel,cssVars:be?void 0:xe,themeClass:Se?.themeClass,onRender:Se?.onRender}},render(){let{status:e,multiple:t,size:n,disabled:a,filterable:o,maxTagCount:s,bordered:c,clsPrefix:l,ellipsisTagPopoverProps:u,onRender:d,renderTag:f,renderLabel:p}=this;d?.();let m=s===`responsive`,h=typeof s==`number`,g=m||h,_=i(T,null,{default:()=>i(K,{clsPrefix:l,loading:this.loading,showArrow:this.showArrow,showClear:this.mergedClearable&&this.selected,onClear:this.handleClear},{default:()=>{var e;return(e=this.$slots).arrow?.call(e)}})}),v;if(t){let{labelField:e}=this,t=t=>i(`div`,{class:`${l}-base-selection-tag-wrapper`,key:t.value},f?f({option:t,handleClose:()=>{this.handleDeleteOption(t)}}):i(_e,{size:n,closable:!t.disabled,disabled:a,onClose:()=>{this.handleDeleteOption(t)},internalCloseIsButtonTag:!1,internalCloseFocusable:!1},{default:()=>p?p(t,!0):N(t[e],t,!0)})),c=()=>(h?this.selectedOptions.slice(0,s):this.selectedOptions).map(t),d=o?i(`div`,{class:`${l}-base-selection-input-tag`,ref:`inputTagElRef`,key:`__input-tag__`},i(`input`,Object.assign({},this.inputProps,{ref:`patternInputRef`,tabindex:-1,disabled:a,value:this.pattern,autofocus:this.autofocus,class:`${l}-base-selection-input-tag__input`,onBlur:this.handlePatternInputBlur,onFocus:this.handlePatternInputFocus,onKeydown:this.handlePatternKeyDown,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd})),i(`span`,{ref:`patternInputMirrorRef`,class:`${l}-base-selection-input-tag__mirror`},this.pattern)):null,y=m?()=>i(`div`,{class:`${l}-base-selection-tag-wrapper`,ref:`counterWrapperRef`},i(_e,{size:n,ref:`counterRef`,onMouseenter:this.handleMouseEnterCounter,onMouseleave:this.handleMouseLeaveCounter,disabled:a})):void 0,b;if(h){let e=this.selectedOptions.length-s;e>0&&(b=i(`div`,{class:`${l}-base-selection-tag-wrapper`,key:`__counter__`},i(_e,{size:n,ref:`counterRef`,onMouseenter:this.handleMouseEnterCounter,disabled:a},{default:()=>`+${e}`})))}let x=m?o?i(J,{ref:`overflowRef`,updateCounter:this.updateCounter,getCounter:this.getCounter,getTail:this.getTail,style:{width:`100%`,display:`flex`,overflow:`hidden`}},{default:c,counter:y,tail:()=>d}):i(J,{ref:`overflowRef`,updateCounter:this.updateCounter,getCounter:this.getCounter,style:{width:`100%`,display:`flex`,overflow:`hidden`}},{default:c,counter:y}):h&&b?c().concat(b):c(),S=g?()=>i(`div`,{class:`${l}-base-selection-popover`},m?c():this.selectedOptions.map(t)):void 0,C=g?Object.assign({show:this.showTagsPanel,trigger:`hover`,overlap:!0,placement:`top`,width:`trigger`,onUpdateShow:this.onPopoverUpdateShow,theme:this.mergedTheme.peers.Popover,themeOverrides:this.mergedTheme.peerOverrides.Popover},u):null,w=!this.selected&&(!this.active||!this.pattern&&!this.isComposing)?i(`div`,{class:`${l}-base-selection-placeholder ${l}-base-selection-overlay`},i(`div`,{class:`${l}-base-selection-placeholder__inner`},this.placeholder)):null,T=o?i(`div`,{ref:`patternInputWrapperRef`,class:`${l}-base-selection-tags`},x,m?null:d,_):i(`div`,{ref:`multipleElRef`,class:`${l}-base-selection-tags`,tabindex:a?void 0:0},x,_);v=i(r,null,g?i(z,Object.assign({},C,{scrollable:!0,style:`max-height: calc(var(--v-target-height) * 6.6);`}),{trigger:()=>T,default:S}):T,w)}else if(o){let e=this.pattern||this.isComposing,t=this.active?!e:!this.selected,n=this.active?!1:this.selected;v=i(`div`,{ref:`patternInputWrapperRef`,class:`${l}-base-selection-label`,title:this.patternInputFocused?void 0:Y(this.label)},i(`input`,Object.assign({},this.inputProps,{ref:`patternInputRef`,class:`${l}-base-selection-input`,value:this.active?this.pattern:``,placeholder:``,readonly:a,disabled:a,tabindex:-1,autofocus:this.autofocus,onFocus:this.handlePatternInputFocus,onBlur:this.handlePatternInputBlur,onInput:this.handlePatternInputInput,onCompositionstart:this.handleCompositionStart,onCompositionend:this.handleCompositionEnd})),n?i(`div`,{class:`${l}-base-selection-label__render-label ${l}-base-selection-overlay`,key:`input`},i(`div`,{class:`${l}-base-selection-overlay__wrapper`},f?f({option:this.selectedOption,handleClose:()=>{}}):p?p(this.selectedOption,!0):N(this.label,this.selectedOption,!0))):null,t?i(`div`,{class:`${l}-base-selection-placeholder ${l}-base-selection-overlay`,key:`placeholder`},i(`div`,{class:`${l}-base-selection-overlay__wrapper`},this.filterablePlaceholder)):null,_)}else v=i(`div`,{ref:`singleElRef`,class:`${l}-base-selection-label`,tabindex:this.disabled?void 0:0},this.label===void 0?i(`div`,{class:`${l}-base-selection-placeholder ${l}-base-selection-overlay`,key:`placeholder`},i(`div`,{class:`${l}-base-selection-placeholder__inner`},this.placeholder)):i(`div`,{class:`${l}-base-selection-input`,title:Y(this.label),key:`input`},i(`div`,{class:`${l}-base-selection-input__content`},f?f({option:this.selectedOption,handleClose:()=>{}}):p?p(this.selectedOption,!0):N(this.label,this.selectedOption,!0))),_);return i(`div`,{ref:`selfRef`,class:[`${l}-base-selection`,this.rtlEnabled&&`${l}-base-selection--rtl`,this.themeClass,e&&`${l}-base-selection--${e}-status`,{[`${l}-base-selection--active`]:this.active,[`${l}-base-selection--selected`]:this.selected||this.active&&this.pattern,[`${l}-base-selection--disabled`]:this.disabled,[`${l}-base-selection--multiple`]:this.multiple,[`${l}-base-selection--focus`]:this.focused}],style:this.cssVars,onClick:this.onClick,onMouseenter:this.handleMouseEnter,onMouseleave:this.handleMouseLeave,onKeydown:this.onKeydown,onFocusin:this.handleFocusin,onFocusout:this.handleFocusout,onMousedown:this.handleMouseDown},v,c?i(`div`,{class:`${l}-base-selection__border`}):null,c?i(`div`,{class:`${l}-base-selection__state-border`}):null)}}),be=I([k(`select`,`
 z-index: auto;
 outline: none;
 width: 100%;
 position: relative;
 font-weight: var(--n-font-weight);
 `),k(`select-menu`,`
 margin: 4px 0;
 box-shadow: var(--n-menu-box-shadow);
 `,[fe({originalTransition:`background-color .3s var(--n-bezier), box-shadow .3s var(--n-bezier)`})])]);p();var xe=n({name:`Select`,props:Object.assign(Object.assign({},j.props),{to:x.propTo,bordered:{type:Boolean,default:void 0},clearable:Boolean,clearCreatedOptionsOnClear:{type:Boolean,default:!0},clearFilterAfterSelect:{type:Boolean,default:!0},options:{type:Array,default:()=>[]},defaultValue:{type:[String,Number,Array],default:null},keyboard:{type:Boolean,default:!0},value:[String,Number,Array],placeholder:String,menuProps:Object,multiple:Boolean,size:String,menuSize:{type:String},filterable:Boolean,disabled:{type:Boolean,default:void 0},remote:Boolean,loading:Boolean,filter:Function,placement:{type:String,default:`bottom-start`},widthMode:{type:String,default:`trigger`},tag:Boolean,onCreate:Function,fallbackOption:{type:[Function,Boolean],default:void 0},show:{type:Boolean,default:void 0},showArrow:{type:Boolean,default:!0},maxTagCount:[Number,String],ellipsisTagPopoverProps:Object,consistentMenuWidth:{type:Boolean,default:!0},virtualScroll:{type:Boolean,default:!0},labelField:{type:String,default:`label`},valueField:{type:String,default:`value`},childrenField:{type:String,default:`children`},renderLabel:Function,renderOption:Function,renderTag:Function,"onUpdate:value":[Function,Array],inputProps:Object,nodeProps:Function,ignoreComposition:{type:Boolean,default:!0},showOnFocus:Boolean,onUpdateValue:[Function,Array],onBlur:[Function,Array],onClear:[Function,Array],onFocus:[Function,Array],onScroll:[Function,Array],onSearch:[Function,Array],onUpdateShow:[Function,Array],"onUpdate:show":[Function,Array],displayDirective:{type:String,default:`show`},resetMenuOnOptionsChange:{type:Boolean,default:!0},status:String,showCheckmark:{type:Boolean,default:!0},scrollbarProps:Object,onChange:[Function,Array],items:Array}),slots:Object,setup(n){let{mergedClsPrefixRef:r,mergedBorderedRef:i,namespaceRef:a,inlineThemeDisabled:o,mergedComponentPropsRef:s}=P(n),l=j(`Select`,`-select`,be,he,n,r),d=e(n.defaultValue),f=re(c(n,`value`),d),p=e(!1),m=e(``),h=ne(n,[`items`,`options`]),g=e([]),_=e([]),v=t(()=>_.value.concat(g.value).concat(h.value)),y=t(()=>{let{filter:e}=n;if(e)return e;let{labelField:t,valueField:r}=n;return(e,n)=>{if(!n)return!1;let i=n[t];if(typeof i==`string`)return U(e,i);let a=n[r];return typeof a==`string`?U(e,a):typeof a==`number`?U(e,String(a)):!1}}),b=t(()=>{if(n.remote)return h.value;{let{value:e}=v,{value:t}=m;return!t.length||!n.filterable?e:oe(e,y.value,t,n.childrenField)}}),C=t(()=>{let{valueField:e,childrenField:t}=n,r=G(e,t);return de(b.value,r)}),T=t(()=>ae(v.value,n.valueField,n.childrenField)),E=e(!1),D=re(c(n,`show`),E),O=e(null),k=e(null),A=e(null),{localeRef:M}=ue(`Select`),N=t(()=>n.placeholder??M.value.placeholder),F=[],I=e(new Map),L=t(()=>{let{fallbackOption:e}=n;if(e===void 0){let{labelField:e,valueField:t}=n;return n=>({[e]:String(n),[t]:n})}return e===!1?!1:t=>Object.assign(e(t),{value:t})});function R(e){let t=n.remote,{value:r}=I,{value:i}=T,{value:a}=L,o=[];return e.forEach(e=>{if(i.has(e))o.push(i.get(e));else if(t&&r.has(e))o.push(r.get(e));else if(a){let t=a(e);t&&o.push(t)}}),o}let z=t(()=>{if(n.multiple){let{value:e}=f;return Array.isArray(e)?R(e):[]}return null}),B=t(()=>{let{value:e}=f;return!n.multiple&&!Array.isArray(e)?e===null?null:R([e])[0]||null:null}),H=le(n,{mergedSize:e=>{let{size:t}=n;if(t)return t;let{mergedSize:r}=e||{};return r?.value?r.value:s?.value?.Select?.size||`medium`}}),{mergedSizeRef:ie,mergedDisabledRef:W,mergedStatusRef:se}=H;function K(e,t){let{onChange:r,"onUpdate:value":i,onUpdateValue:a}=n,{nTriggerFormChange:o,nTriggerFormInput:s}=H;r&&V(r,e,t),a&&V(a,e,t),i&&V(i,e,t),d.value=e,o(),s()}function fe(e){let{onBlur:t}=n,{nTriggerFormBlur:r}=H;t&&V(t,e),r()}function pe(){let{onClear:e}=n;e&&V(e)}function me(e){let{onFocus:t,showOnFocus:r}=n,{nTriggerFormFocus:i}=H;t&&V(t,e),i(),r&&X()}function q(e){let{onSearch:t}=n;t&&V(t,e)}function ge(e){let{onScroll:t}=n;t&&V(t,e)}function J(){var e;let{remote:t,multiple:r}=n;if(t){let{value:t}=I;if(r){let{valueField:r}=n;(e=z.value)==null||e.forEach(e=>{t.set(e[r],e)})}else{let e=B.value;e&&t.set(e[n.valueField],e)}}}function Y(e){let{onUpdateShow:t,"onUpdate:show":r}=n;t&&V(t,e),r&&V(r,e),E.value=e}function X(){W.value||(Y(!0),E.value=!0,n.filterable&&Le())}function Z(){Y(!1)}function Q(){m.value=``,_.value=F}let $=e(!1);function _e(){n.filterable&&($.value=!0)}function ve(){n.filterable&&($.value=!1,D.value||Q())}function ye(){W.value||(D.value?n.filterable?Le():Z():X())}function xe(e){(A.value?.selfRef)?.contains(e.relatedTarget)||(p.value=!1,fe(e),Z())}function Se(e){me(e),p.value=!0}function Ce(){p.value=!0}function we(e){O.value?.$el.contains(e.relatedTarget)||(p.value=!1,fe(e),Z())}function Te(){var e;(e=O.value)==null||e.focus(),Z()}function Ee(e){D.value&&(O.value?.$el.contains(w(e))||Z())}function De(e){if(!Array.isArray(e))return[];if(L.value)return Array.from(e);{let{remote:t}=n,{value:r}=T;if(t){let{value:t}=I;return e.filter(e=>r.has(e)||t.has(e))}else return e.filter(e=>r.has(e))}}function Oe(e){ke(e.rawNode)}function ke(e){if(W.value)return;let{tag:t,remote:r,clearFilterAfterSelect:i,valueField:a}=n;if(t&&!r){let{value:e}=_,t=e[0]||null;if(t){let e=g.value;e.length?e.push(t):g.value=[t],_.value=F}}if(r&&I.value.set(e[a],e),n.multiple){let n=De(f.value),o=n.findIndex(t=>t===e[a]);if(~o){if(n.splice(o,1),t&&!r){let t=Ae(e[a]);~t&&(g.value.splice(t,1),i&&(m.value=``))}}else n.push(e[a]),i&&(m.value=``);K(n,R(n))}else{if(t&&!r){let t=Ae(e[a]);~t?g.value=[g.value[t]]:g.value=F}Ie(),Z(),K(e[a],e)}}function Ae(e){return g.value.findIndex(t=>t[n.valueField]===e)}function je(e){D.value||X();let{value:t}=e.target;m.value=t;let{tag:r,remote:i}=n;if(q(t),r&&!i){if(!t){_.value=F;return}let{onCreate:e}=n,r=e?e(t):{[n.labelField]:t,[n.valueField]:t},{valueField:i,labelField:a}=n;h.value.some(e=>e[i]===r[i]||e[a]===r[a])||g.value.some(e=>e[i]===r[i]||e[a]===r[a])?_.value=F:_.value=[r]}}function Me(e){e.stopPropagation();let{multiple:t,tag:r,remote:i,clearCreatedOptionsOnClear:a}=n;!t&&n.filterable&&Z(),r&&!i&&a&&(g.value=F),pe(),t?K([],[]):K(null,null)}function Ne(e){!S(e,`action`)&&!S(e,`empty`)&&!S(e,`header`)&&e.preventDefault()}function Pe(e){ge(e)}function Fe(e){var t,r,i;if(!n.keyboard){e.preventDefault();return}switch(e.key){case` `:if(n.filterable)break;e.preventDefault();case`Enter`:if(!O.value?.isComposing){if(D.value){let e=A.value?.getPendingTmNode();e?Oe(e):n.filterable||(Z(),Ie())}else if(X(),n.tag&&$.value){let e=_.value[0];if(e){let t=e[n.valueField],{value:r}=f;n.multiple&&Array.isArray(r)&&r.includes(t)||ke(e)}}}e.preventDefault();break;case`ArrowUp`:if(e.preventDefault(),n.loading)return;D.value&&((t=A.value)==null||t.prev());break;case`ArrowDown`:if(e.preventDefault(),n.loading)return;D.value?(r=A.value)==null||r.next():X();break;case`Escape`:D.value&&(ce(e),Z()),(i=O.value)==null||i.focus();break}}function Ie(){var e;(e=O.value)==null||e.focus()}function Le(){var e;(e=O.value)==null||e.focusInput()}function Re(){var e;D.value&&((e=k.value)==null||e.syncPosition())}J(),u(c(n,`options`),J);let ze={focus:()=>{var e;(e=O.value)==null||e.focus()},focusInput:()=>{var e;(e=O.value)==null||e.focusInput()},blur:()=>{var e;(e=O.value)==null||e.blur()},blurInput:()=>{var e;(e=O.value)==null||e.blurInput()}},Be=t(()=>{let{self:{menuBoxShadow:e}}=l.value;return{"--n-menu-box-shadow":e}}),Ve=o?te(`select`,void 0,Be,n):void 0;return Object.assign(Object.assign({},ze),{mergedStatus:se,mergedClsPrefix:r,mergedBordered:i,namespace:a,treeMate:C,isMounted:ee(),triggerRef:O,menuRef:A,pattern:m,uncontrolledShow:E,mergedShow:D,adjustedTo:x(n),uncontrolledValue:d,mergedValue:f,followerRef:k,localizedPlaceholder:N,selectedOption:B,selectedOptions:z,mergedSize:ie,mergedDisabled:W,focused:p,activeWithoutMenuOpen:$,inlineThemeDisabled:o,onTriggerInputFocus:_e,onTriggerInputBlur:ve,handleTriggerOrMenuResize:Re,handleMenuFocus:Ce,handleMenuBlur:we,handleMenuTabOut:Te,handleTriggerClick:ye,handleToggle:Oe,handleDeleteOption:ke,handlePatternInput:je,handleClear:Me,handleTriggerBlur:xe,handleTriggerFocus:Se,handleKeydown:Fe,handleMenuAfterLeave:Q,handleMenuClickOutside:Ee,handleMenuScroll:Pe,handleMenuKeydown:Fe,handleMenuMousedown:Ne,mergedTheme:l,cssVars:o?void 0:Be,themeClass:Ve?.themeClass,onRender:Ve?.onRender})},render(){return i(`div`,{class:`${this.mergedClsPrefix}-select`},i(_,null,{default:()=>[i(b,null,{default:()=>i(ye,{ref:`triggerRef`,inlineThemeDisabled:this.inlineThemeDisabled,status:this.mergedStatus,inputProps:this.inputProps,clsPrefix:this.mergedClsPrefix,showArrow:this.showArrow,maxTagCount:this.maxTagCount,ellipsisTagPopoverProps:this.ellipsisTagPopoverProps,bordered:this.mergedBordered,active:this.activeWithoutMenuOpen||this.mergedShow,pattern:this.pattern,placeholder:this.localizedPlaceholder,selectedOption:this.selectedOption,selectedOptions:this.selectedOptions,multiple:this.multiple,renderTag:this.renderTag,renderLabel:this.renderLabel,filterable:this.filterable,clearable:this.clearable,disabled:this.mergedDisabled,size:this.mergedSize,theme:this.mergedTheme.peers.InternalSelection,labelField:this.labelField,valueField:this.valueField,themeOverrides:this.mergedTheme.peerOverrides.InternalSelection,loading:this.loading,focused:this.focused,onClick:this.handleTriggerClick,onDeleteOption:this.handleDeleteOption,onPatternInput:this.handlePatternInput,onClear:this.handleClear,onBlur:this.handleTriggerBlur,onFocus:this.handleTriggerFocus,onKeydown:this.handleKeydown,onPatternBlur:this.onTriggerInputBlur,onPatternFocus:this.onTriggerInputFocus,onResize:this.handleTriggerOrMenuResize,ignoreComposition:this.ignoreComposition},{arrow:()=>{var e;return[(e=this.$slots).arrow?.call(e)]}})}),i(v,{ref:`followerRef`,show:this.mergedShow,to:this.adjustedTo,teleportDisabled:this.adjustedTo===x.tdkey,containerClass:this.namespace,width:this.consistentMenuWidth?`target`:void 0,minWidth:`target`,placement:this.placement},{default:()=>i(l,{name:`fade-in-scale-up-transition`,appear:this.isMounted,onAfterLeave:this.handleMenuAfterLeave},{default:()=>{var e;return this.mergedShow||this.displayDirective===`show`?((e=this.onRender)==null||e.call(this),h(i(ie,Object.assign({},this.menuProps,{ref:`menuRef`,onResize:this.handleTriggerOrMenuResize,inlineThemeDisabled:this.inlineThemeDisabled,virtualScroll:this.consistentMenuWidth&&this.virtualScroll,class:[`${this.mergedClsPrefix}-select-menu`,this.themeClass,this.menuProps?.class],clsPrefix:this.mergedClsPrefix,focusable:!0,labelField:this.labelField,valueField:this.valueField,autoPending:!0,nodeProps:this.nodeProps,theme:this.mergedTheme.peers.InternalSelectMenu,themeOverrides:this.mergedTheme.peerOverrides.InternalSelectMenu,treeMate:this.treeMate,multiple:this.multiple,size:this.menuSize,renderOption:this.renderOption,renderLabel:this.renderLabel,value:this.mergedValue,style:[this.menuProps?.style,this.cssVars],onToggle:this.handleToggle,onScroll:this.handleMenuScroll,onFocus:this.handleMenuFocus,onBlur:this.handleMenuBlur,onKeydown:this.handleMenuKeydown,onTabOut:this.handleMenuTabOut,onMousedown:this.handleMenuMousedown,show:this.mergedShow,showCheckmark:this.showCheckmark,resetMenuOnOptionsChange:this.resetMenuOnOptionsChange,scrollbarProps:this.scrollbarProps}),{empty:()=>{var e;return[(e=this.$slots).empty?.call(e)]},header:()=>{var e;return[(e=this.$slots).header?.call(e)]},action:()=>{var e;return[(e=this.$slots).action?.call(e)]}}),this.displayDirective===`show`?[[m,this.mergedShow],[R,this.handleMenuClickOutside,void 0,{capture:!0}]]:[[R,this.handleMenuClickOutside,void 0,{capture:!0}]])):null}})})]}))}});export{xe as t};