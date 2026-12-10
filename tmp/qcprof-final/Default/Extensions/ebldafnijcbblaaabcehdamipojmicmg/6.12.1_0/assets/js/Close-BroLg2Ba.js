import{R as e,V as t,W as n,jt as r,s as i}from"./vendor-vue-DWPVDMYX.js";import{E as a,S as o,T as s,l as c,m as l,o as u,x as d}from"./light-DpwAPC3D.js";import{c as f}from"./_initCloneObject-uuoz1Z1Q.js";import{u as p}from"./base-CjiMRxAO.js";function m(e,t,n){var r=e.length;return n=n===void 0?r:n,!t&&n>=r?e:p(e,t,n)}var h=RegExp(`[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]`);function g(e){return h.test(e)}function _(e){return e.split(``)}var v=`\\ud800-\\udfff`,y=`\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff`,b=`\\ufe0e\\ufe0f`,x=`[`+v+`]`,S=`[`+y+`]`,C=`\\ud83c[\\udffb-\\udfff]`,w=`(?:`+S+`|`+C+`)`,T=`[^`+v+`]`,E=`(?:\\ud83c[\\udde6-\\uddff]){2}`,D=`[\\ud800-\\udbff][\\udc00-\\udfff]`,O=`\\u200d`,k=w+`?`,A=`[`+b+`]?`,j=`(?:`+O+`(?:`+[T,E,D].join(`|`)+`)`+A+k+`)*`,M=A+k+j,N=`(?:`+[T+S+`?`,S,E,D,x].join(`|`)+`)`,P=RegExp(C+`(?=`+C+`)|`+N+M,`g`);function F(e){return e.match(P)||[]}function I(e){return g(e)?F(e):_(e)}function L(e){return function(t){t=f(t);var n=g(t)?I(t):void 0,r=n?n[0]:t.charAt(0),i=n?m(n,1).join(``):t.slice(1);return r[e]()+i}}var R=L(`toUpperCase`);i();function z(r,i){let a=e({render(){return i()}});return e({name:R(r),setup(){let e=n(l,null)?.mergedIconsRef;return()=>{let n=e?.value?.[r];return n?n():t(a,null)}}})}i();var B=z(`close`,()=>t(`svg`,{viewBox:`0 0 12 12`,version:`1.1`,xmlns:`http://www.w3.org/2000/svg`,"aria-hidden":!0},t(`g`,{stroke:`none`,"stroke-width":`1`,fill:`none`,"fill-rule":`evenodd`},t(`g`,{fill:`currentColor`,"fill-rule":`nonzero`},t(`path`,{d:`M2.08859116,2.2156945 L2.14644661,2.14644661 C2.32001296,1.97288026 2.58943736,1.95359511 2.7843055,2.08859116 L2.85355339,2.14644661 L6,5.293 L9.14644661,2.14644661 C9.34170876,1.95118446 9.65829124,1.95118446 9.85355339,2.14644661 C10.0488155,2.34170876 10.0488155,2.65829124 9.85355339,2.85355339 L6.707,6 L9.85355339,9.14644661 C10.0271197,9.32001296 10.0464049,9.58943736 9.91140884,9.7843055 L9.85355339,9.85355339 C9.67998704,10.0271197 9.41056264,10.0464049 9.2156945,9.91140884 L9.14644661,9.85355339 L6,6.707 L2.85355339,9.85355339 C2.65829124,10.0488155 2.34170876,10.0488155 2.14644661,9.85355339 C1.95118446,9.65829124 1.95118446,9.34170876 2.14644661,9.14644661 L5.293,6 L2.14644661,2.85355339 C1.97288026,2.67998704 1.95359511,2.41056264 2.08859116,2.2156945 L2.14644661,2.14644661 L2.08859116,2.2156945 Z`}))))),V=o(`base-close`,`
 display: flex;
 align-items: center;
 justify-content: center;
 cursor: pointer;
 background-color: transparent;
 color: var(--n-close-icon-color);
 border-radius: var(--n-close-border-radius);
 height: var(--n-close-size);
 width: var(--n-close-size);
 font-size: var(--n-close-icon-size);
 outline: none;
 border: none;
 position: relative;
 padding: 0;
`,[s(`absolute`,`
 height: var(--n-close-icon-size);
 width: var(--n-close-icon-size);
 `),d(`&::before`,`
 content: "";
 position: absolute;
 width: var(--n-close-size);
 height: var(--n-close-size);
 left: 50%;
 top: 50%;
 transform: translateY(-50%) translateX(-50%);
 transition: inherit;
 border-radius: inherit;
 `),a(`disabled`,[d(`&:hover`,`
 color: var(--n-close-icon-color-hover);
 `),d(`&:hover::before`,`
 background-color: var(--n-close-color-hover);
 `),d(`&:focus::before`,`
 background-color: var(--n-close-color-hover);
 `),d(`&:active`,`
 color: var(--n-close-icon-color-pressed);
 `),d(`&:active::before`,`
 background-color: var(--n-close-color-pressed);
 `)]),s(`disabled`,`
 cursor: not-allowed;
 color: var(--n-close-icon-color-disabled);
 background-color: transparent;
 `),s(`round`,[d(`&::before`,`
 border-radius: 50%;
 `)])]);i();var H=e({name:`BaseClose`,props:{isButtonTag:{type:Boolean,default:!0},clsPrefix:{type:String,required:!0},disabled:{type:Boolean,default:void 0},focusable:{type:Boolean,default:!0},round:Boolean,onClick:Function,absolute:Boolean},setup(e){return c(`-base-close`,V,r(e,`clsPrefix`)),()=>{let{clsPrefix:n,disabled:r,absolute:i,round:a,isButtonTag:o}=e;return t(o?`button`:`div`,{type:o?`button`:void 0,tabindex:r||!e.focusable?-1:0,"aria-disabled":r,"aria-label":`close`,role:o?void 0:`button`,disabled:r,class:[`${n}-base-close`,i&&`${n}-base-close--absolute`,r&&`${n}-base-close--disabled`,a&&`${n}-base-close--round`],onMousedown:t=>{e.focusable||t.preventDefault()},onClick:e.onClick},t(u,{clsPrefix:n},{default:()=>t(B,null)}))}}});export{z as n,H as t};