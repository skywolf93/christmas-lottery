import{Dt as e,O as t,R as n,V as r,ht as i,l as a,s as o}from"./vendor-vue-DWPVDMYX.js";import{a as s,p as c}from"./Scrollbar-C2_Btqoz.js";import{D as l,S as u,T as d,c as f,f as p,n as m,p as h,r as g,x as _}from"./light-DpwAPC3D.js";import{s as v}from"./Popover-CfjSih8o.js";import{n as y}from"./light-D43kJG0u.js";o();var b=_([_(`@keyframes spin-rotate`,`
 from {
 transform: rotate(0);
 }
 to {
 transform: rotate(360deg);
 }
 `),u(`spin-container`,`
 position: relative;
 `,[u(`spin-body`,`
 position: absolute;
 top: 50%;
 left: 50%;
 transform: translateX(-50%) translateY(-50%);
 `,[s()])]),u(`spin-body`,`
 display: inline-flex;
 align-items: center;
 justify-content: center;
 flex-direction: column;
 `),u(`spin`,`
 display: inline-flex;
 height: var(--n-size);
 width: var(--n-size);
 font-size: var(--n-size);
 color: var(--n-color);
 `,[d(`rotate`,`
 animation: spin-rotate 2s linear infinite;
 `)]),u(`spin-description`,`
 display: inline-block;
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 margin-top: 8px;
 `),u(`spin-content`,`
 opacity: 1;
 transition: opacity .3s var(--n-bezier);
 pointer-events: all;
 `,[d(`spinning`,`
 user-select: none;
 -webkit-user-select: none;
 pointer-events: none;
 opacity: var(--n-opacity-spinning);
 `)])]),x={small:20,medium:18,large:16},S=n({name:`Spin`,props:Object.assign(Object.assign(Object.assign({},f.props),{contentClass:String,contentStyle:[Object,String],description:String,size:{type:[String,Number],default:`medium`},show:{type:Boolean,default:!0},rotate:{type:Boolean,default:!0},spinning:{type:Boolean,validator:()=>!0,default:void 0},delay:Number}),g),slots:Object,setup(n){let{mergedClsPrefixRef:r,inlineThemeDisabled:a}=h(n),o=f(`Spin`,`-spin`,b,y,n,r),s=t(()=>{let{size:e}=n,{common:{cubicBezierEaseInOut:t},self:r}=o.value,{opacitySpinning:i,color:a,textColor:s}=r;return{"--n-bezier":t,"--n-opacity-spinning":i,"--n-size":typeof e==`number`?c(e):r[l(`size`,e)],"--n-color":a,"--n-text-color":s}}),u=a?p(`spin`,t(()=>{let{size:e}=n;return typeof e==`number`?String(e):e[0]}),s,n):void 0,d=v(n,[`spinning`,`show`]),m=e(!1);return i(e=>{let t;if(d.value){let{delay:r}=n;if(r){t=window.setTimeout(()=>{m.value=!0},r),e(()=>{clearTimeout(t)});return}}m.value=d.value}),{mergedClsPrefix:r,active:m,mergedStrokeWidth:t(()=>{let{strokeWidth:e}=n;if(e!==void 0)return e;let{size:t}=n;return x[typeof t==`number`?`medium`:t]}),cssVars:a?void 0:s,themeClass:u?.themeClass,onRender:u?.onRender}},render(){var e;let{$slots:t,mergedClsPrefix:n,description:i}=this,o=t.icon&&this.rotate,s=(i||t.description)&&r(`div`,{class:`${n}-spin-description`},i||t.description?.call(t)),c=t.icon?r(`div`,{class:[`${n}-spin-body`,this.themeClass]},r(`div`,{class:[`${n}-spin`,o&&`${n}-spin--rotate`],style:t.default?``:this.cssVars},t.icon()),s):r(`div`,{class:[`${n}-spin-body`,this.themeClass]},r(m,{clsPrefix:n,style:t.default?``:this.cssVars,stroke:this.stroke,"stroke-width":this.mergedStrokeWidth,radius:this.radius,scale:this.scale,class:`${n}-spin`}),s);return(e=this.onRender)==null||e.call(this),t.default?r(`div`,{class:[`${n}-spin-container`,this.themeClass],style:this.cssVars},r(`div`,{class:[`${n}-spin-content`,this.active&&`${n}-spin-content--spinning`,this.contentClass],style:this.contentStyle},t),r(a,{name:`fade-in-transition`},{default:()=>this.active?c:null})):c}});export{S as t};