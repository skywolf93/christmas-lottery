import{Dt as e,O as t,R as n,V as r,W as i,it as a,jt as o,s}from"./vendor-vue-DWPVDMYX.js";import{u as c}from"./Scrollbar-C2_Btqoz.js";import{D as l,I as u,O as d,S as f,T as p,a as m,c as h,d as g,f as _,i as v,k as y,p as b,w as x,x as S,y as C}from"./light-DpwAPC3D.js";import{a as w,o as T,s as E}from"./resolve-slot-che0Bk1I.js";import{t as D}from"./use-merged-state-B3IceA5s.js";import{t as O}from"./use-form-item-iyXDxg2p.js";import{t as k}from"./light-Dm7WWASH.js";s();var A=C(`n-checkbox-group`);n({name:`CheckboxGroup`,props:{min:Number,max:Number,size:String,value:Array,defaultValue:{type:Array,default:null},disabled:{type:Boolean,default:void 0},"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onChange:[Function,Array]},setup(n){let{mergedClsPrefixRef:r}=b(n),i=O(n),{mergedSizeRef:s,mergedDisabledRef:c}=i,l=e(n.defaultValue),u=D(t(()=>n.value),l),d=t(()=>u.value?.length||0),f=t(()=>Array.isArray(u.value)?new Set(u.value):new Set);function p(e,t){let{nTriggerFormInput:r,nTriggerFormChange:a}=i,{onChange:o,"onUpdate:value":s,onUpdateValue:c}=n;if(Array.isArray(u.value)){let n=Array.from(u.value),i=n.findIndex(e=>e===t);e?~i||(n.push(t),c&&T(c,n,{actionType:`check`,value:t}),s&&T(s,n,{actionType:`check`,value:t}),r(),a(),l.value=n,o&&T(o,n)):~i&&(n.splice(i,1),c&&T(c,n,{actionType:`uncheck`,value:t}),s&&T(s,n,{actionType:`uncheck`,value:t}),o&&T(o,n),l.value=n,r(),a())}else e?(c&&T(c,[t],{actionType:`check`,value:t}),s&&T(s,[t],{actionType:`check`,value:t}),o&&T(o,[t]),l.value=[t],r(),a()):(c&&T(c,[],{actionType:`uncheck`,value:t}),s&&T(s,[],{actionType:`uncheck`,value:t}),o&&T(o,[]),l.value=[],r(),a())}return a(A,{checkedCountRef:d,maxRef:o(n,`max`),minRef:o(n,`min`),valueSetRef:f,disabledRef:c,mergedSizeRef:s,toggleCheckbox:p}),{mergedClsPrefix:r}},render(){return r(`div`,{class:`${this.mergedClsPrefix}-checkbox-group`,role:`group`},this.$slots)}}),s();var j=()=>r(`svg`,{viewBox:`0 0 64 64`,class:`check-icon`},r(`path`,{d:`M50.42,16.76L22.34,39.45l-8.1-11.46c-1.12-1.58-3.3-1.96-4.88-0.84c-1.58,1.12-1.95,3.3-0.84,4.88l10.26,14.51  c0.56,0.79,1.42,1.31,2.38,1.45c0.16,0.02,0.32,0.03,0.48,0.03c0.8,0,1.57-0.27,2.2-0.78l30.99-25.03c1.5-1.21,1.74-3.42,0.52-4.92  C54.13,15.78,51.93,15.55,50.42,16.76z`}));s();var M=()=>r(`svg`,{viewBox:`0 0 100 100`,class:`line-icon`},r(`path`,{d:`M80.2,55.5H21.4c-2.8,0-5.1-2.5-5.1-5.5l0,0c0-3,2.3-5.5,5.1-5.5h58.7c2.8,0,5.1,2.5,5.1,5.5l0,0C85.2,53.1,82.9,55.5,80.2,55.5z`})),N=S([f(`checkbox`,`
 font-size: var(--n-font-size);
 outline: none;
 cursor: pointer;
 display: inline-flex;
 flex-wrap: nowrap;
 align-items: flex-start;
 word-break: break-word;
 line-height: var(--n-size);
 --n-merged-color-table: var(--n-color-table);
 `,[p(`show-label`,`line-height: var(--n-label-line-height);`),S(`&:hover`,[f(`checkbox-box`,[x(`border`,`border: var(--n-border-checked);`)])]),S(`&:focus:not(:active)`,[f(`checkbox-box`,[x(`border`,`
 border: var(--n-border-focus);
 box-shadow: var(--n-box-shadow-focus);
 `)])]),p(`inside-table`,[f(`checkbox-box`,`
 background-color: var(--n-merged-color-table);
 `)]),p(`checked`,[f(`checkbox-box`,`
 background-color: var(--n-color-checked);
 `,[f(`checkbox-icon`,[S(`.check-icon`,`
 opacity: 1;
 transform: scale(1);
 `)])])]),p(`indeterminate`,[f(`checkbox-box`,[f(`checkbox-icon`,[S(`.check-icon`,`
 opacity: 0;
 transform: scale(.5);
 `),S(`.line-icon`,`
 opacity: 1;
 transform: scale(1);
 `)])])]),p(`checked, indeterminate`,[S(`&:focus:not(:active)`,[f(`checkbox-box`,[x(`border`,`
 border: var(--n-border-checked);
 box-shadow: var(--n-box-shadow-focus);
 `)])]),f(`checkbox-box`,`
 background-color: var(--n-color-checked);
 border-left: 0;
 border-top: 0;
 `,[x(`border`,{border:`var(--n-border-checked)`})])]),p(`disabled`,{cursor:`not-allowed`},[p(`checked`,[f(`checkbox-box`,`
 background-color: var(--n-color-disabled-checked);
 `,[x(`border`,{border:`var(--n-border-disabled-checked)`}),f(`checkbox-icon`,[S(`.check-icon, .line-icon`,{fill:`var(--n-check-mark-color-disabled-checked)`})])])]),f(`checkbox-box`,`
 background-color: var(--n-color-disabled);
 `,[x(`border`,`
 border: var(--n-border-disabled);
 `),f(`checkbox-icon`,[S(`.check-icon, .line-icon`,`
 fill: var(--n-check-mark-color-disabled);
 `)])]),x(`label`,`
 color: var(--n-text-color-disabled);
 `)]),f(`checkbox-box-wrapper`,`
 position: relative;
 width: var(--n-size);
 flex-shrink: 0;
 flex-grow: 0;
 user-select: none;
 -webkit-user-select: none;
 `),f(`checkbox-box`,`
 position: absolute;
 left: 0;
 top: 50%;
 transform: translateY(-50%);
 height: var(--n-size);
 width: var(--n-size);
 display: inline-block;
 box-sizing: border-box;
 border-radius: var(--n-border-radius);
 background-color: var(--n-color);
 transition: background-color 0.3s var(--n-bezier);
 `,[x(`border`,`
 transition:
 border-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 border-radius: inherit;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border: var(--n-border);
 `),f(`checkbox-icon`,`
 display: flex;
 align-items: center;
 justify-content: center;
 position: absolute;
 left: 1px;
 right: 1px;
 top: 1px;
 bottom: 1px;
 `,[S(`.check-icon, .line-icon`,`
 width: 100%;
 fill: var(--n-check-mark-color);
 opacity: 0;
 transform: scale(0.5);
 transform-origin: center;
 transition:
 fill 0.3s var(--n-bezier),
 transform 0.3s var(--n-bezier),
 opacity 0.3s var(--n-bezier),
 border-color 0.3s var(--n-bezier);
 `),v({left:`1px`,top:`1px`})])]),x(`label`,`
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 user-select: none;
 -webkit-user-select: none;
 padding: var(--n-label-padding);
 font-weight: var(--n-label-font-weight);
 `,[S(`&:empty`,{display:`none`})])]),d(f(`checkbox`,`
 --n-merged-color-table: var(--n-color-table-modal);
 `)),y(f(`checkbox`,`
 --n-merged-color-table: var(--n-color-table-popover);
 `))]);s();var P=n({name:`Checkbox`,props:Object.assign(Object.assign({},h.props),{size:String,checked:{type:[Boolean,String,Number],default:void 0},defaultChecked:{type:[Boolean,String,Number],default:!1},value:[String,Number],disabled:{type:Boolean,default:void 0},indeterminate:Boolean,label:String,focusable:{type:Boolean,default:!0},checkedValue:{type:[Boolean,String,Number],default:!0},uncheckedValue:{type:[Boolean,String,Number],default:!1},"onUpdate:checked":[Function,Array],onUpdateChecked:[Function,Array],privateInsideTable:Boolean,onChange:[Function,Array]}),setup(n){let r=i(A,null),a=e(null),{mergedClsPrefixRef:s,inlineThemeDisabled:c,mergedRtlRef:d,mergedComponentPropsRef:f}=b(n),p=e(n.defaultChecked),m=D(o(n,`checked`),p),v=E(()=>{if(r){let e=r.valueSetRef.value;return e&&n.value!==void 0?e.has(n.value):!1}else return m.value===n.checkedValue}),y=O(n,{mergedSize(e){let{size:t}=n;if(t!==void 0)return t;if(r){let{value:e}=r.mergedSizeRef;if(e!==void 0)return e}if(e){let{mergedSize:t}=e;if(t!==void 0)return t.value}return f?.value?.Checkbox?.size||`medium`},mergedDisabled(e){let{disabled:t}=n;if(t!==void 0)return t;if(r){if(r.disabledRef.value)return!0;let{maxRef:{value:e},checkedCountRef:t}=r;if(e!==void 0&&t.value>=e&&!v.value)return!0;let{minRef:{value:n}}=r;if(n!==void 0&&t.value<=n&&v.value)return!0}return e?e.disabled.value:!1}}),{mergedDisabledRef:x,mergedSizeRef:S}=y,C=h(`Checkbox`,`-checkbox`,N,k,n,s);function w(e){if(r&&n.value!==void 0)r.toggleCheckbox(!v.value,n.value);else{let{onChange:t,"onUpdate:checked":r,onUpdateChecked:i}=n,{nTriggerFormInput:a,nTriggerFormChange:o}=y,s=v.value?n.uncheckedValue:n.checkedValue;r&&T(r,s,e),i&&T(i,s,e),t&&T(t,s,e),a(),o(),p.value=s}}function j(e){x.value||w(e)}function M(e){if(!x.value)switch(e.key){case` `:case`Enter`:w(e)}}function P(e){switch(e.key){case` `:e.preventDefault()}}let F={focus:()=>{var e;(e=a.value)==null||e.focus()},blur:()=>{var e;(e=a.value)==null||e.blur()}},I=g(`Checkbox`,d,s),L=t(()=>{let{value:e}=S,{common:{cubicBezierEaseInOut:t},self:{borderRadius:n,color:r,colorChecked:i,colorDisabled:a,colorTableHeader:o,colorTableHeaderModal:s,colorTableHeaderPopover:c,checkMarkColor:u,checkMarkColorDisabled:d,border:f,borderFocus:p,borderDisabled:m,borderChecked:h,boxShadowFocus:g,textColor:_,textColorDisabled:v,checkMarkColorDisabledChecked:y,colorDisabledChecked:b,borderDisabledChecked:x,labelPadding:w,labelLineHeight:T,labelFontWeight:E,[l(`fontSize`,e)]:D,[l(`size`,e)]:O}}=C.value;return{"--n-label-line-height":T,"--n-label-font-weight":E,"--n-size":O,"--n-bezier":t,"--n-border-radius":n,"--n-border":f,"--n-border-checked":h,"--n-border-focus":p,"--n-border-disabled":m,"--n-border-disabled-checked":x,"--n-box-shadow-focus":g,"--n-color":r,"--n-color-checked":i,"--n-color-table":o,"--n-color-table-modal":s,"--n-color-table-popover":c,"--n-color-disabled":a,"--n-color-disabled-checked":b,"--n-text-color":_,"--n-text-color-disabled":v,"--n-check-mark-color":u,"--n-check-mark-color-disabled":d,"--n-check-mark-color-disabled-checked":y,"--n-font-size":D,"--n-label-padding":w}}),R=c?_(`checkbox`,t(()=>S.value[0]),L,n):void 0;return Object.assign(y,F,{rtlEnabled:I,selfRef:a,mergedClsPrefix:s,mergedDisabled:x,renderedChecked:v,mergedTheme:C,labelId:u(),handleClick:j,handleKeyUp:M,handleKeyDown:P,cssVars:c?void 0:L,themeClass:R?.themeClass,onRender:R?.onRender})},render(){var e;let{$slots:t,renderedChecked:n,mergedDisabled:i,indeterminate:a,privateInsideTable:o,cssVars:s,labelId:l,label:u,mergedClsPrefix:d,focusable:f,handleKeyUp:p,handleKeyDown:h,handleClick:g}=this;(e=this.onRender)==null||e.call(this);let _=w(t.default,e=>u||e?r(`span`,{class:`${d}-checkbox__label`,id:l},u||e):null);return r(`div`,{ref:`selfRef`,class:[`${d}-checkbox`,this.themeClass,this.rtlEnabled&&`${d}-checkbox--rtl`,n&&`${d}-checkbox--checked`,i&&`${d}-checkbox--disabled`,a&&`${d}-checkbox--indeterminate`,o&&`${d}-checkbox--inside-table`,_&&`${d}-checkbox--show-label`],tabindex:i||!f?void 0:0,role:`checkbox`,"aria-checked":a?`mixed`:n,"aria-labelledby":l,style:s,onKeyup:p,onKeydown:h,onClick:g,onMousedown:()=>{c(`selectstart`,window,e=>{e.preventDefault()},{once:!0})}},r(`div`,{class:`${d}-checkbox-box-wrapper`},`\xA0`,r(`div`,{class:`${d}-checkbox-box`},r(m,null,{default:()=>this.indeterminate?r(`div`,{key:`indeterminate`,class:`${d}-checkbox-icon`},M()):r(`div`,{key:`check`,class:`${d}-checkbox-icon`},j())}),r(`div`,{class:`${d}-checkbox-box__border`}))),_)}});export{P as t};